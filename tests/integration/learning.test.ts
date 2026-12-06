import { beforeAll, afterAll, it, expect, vi } from "vitest";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { eq, and, count } from "drizzle-orm";
import {
  createDatabase,
  user,
  lessons,
  articles,
  lessonProgress,
  bookmarks,
  attempts,
  contentRevisions,
  lessonNotes,
  mutationLimits,
} from "@thinktrace/database";
import { readContent } from "../../packages/content-engine/src/source";
import { syncContent } from "../../packages/content-engine/src/sync";
import { seed } from "../../packages/database/src/seed";
const state = vi.hoisted(() => ({
  id: "learning-integration-a",
  verified: true,
}));
vi.mock("../../apps/web/lib/server/auth", () => ({
  requireCompletedOnboarding: async () => {
    if (!state.verified) throw new Error("Unverified");
    return {
      user: { id: state.id },
      profile: { experienceLevel: "BEGINNER", primaryLanguage: "PYTHON" },
    };
  },
  requireVerifiedUser: async () => ({ id: state.id }),
}));
let connection: ReturnType<typeof createDatabase>;
let service: typeof import("../../apps/web/lib/server/learning");
const corpus = readContent(process.cwd());
const lesson = corpus.entries.find((e) => e.kind === "lesson")!;
const id = lesson.meta.id;
beforeAll(async () => {
  const url = process.env.TEST_DATABASE_URL;
  if (!url || !new URL(url).pathname.endsWith("_test"))
    throw new Error("Isolated test database required");
  process.env.DATABASE_URL = url;
  connection = createDatabase(url);
  await migrate(connection.db, {
    migrationsFolder: "packages/database/migrations",
  });
  await seed(url);
  await syncContent(connection.db, corpus.entries);
  for (const id of ["learning-integration-a", "learning-integration-b"])
    await connection.db
      .insert(user)
      .values({
        id,
        name: "Learning integration",
        email: `${id}@example.test`,
        emailVerified: true,
      })
      .onConflictDoNothing();
  for (const id of ["learning-integration-a", "learning-integration-b"])
    await connection.db
      .delete(mutationLimits)
      .where(eq(mutationLimits.key, `learning:${id}`));
  service = await import("../../apps/web/lib/server/learning");
});
afterAll(async () => {
  for (const id of ["learning-integration-a", "learning-integration-b"])
    await connection.db.delete(user).where(eq(user.id, id));
  await connection.sql.end();
});
it("synchronizes twice without duplicate metadata or revisions", async () => {
  const before = await connection.db
    .select({ n: count() })
    .from(contentRevisions);
  await syncContent(connection.db, corpus.entries);
  await syncContent(connection.db, corpus.entries);
  expect((await connection.db.select({ n: count() }).from(lessons))[0].n).toBe(
    44,
  );
  expect((await connection.db.select({ n: count() }).from(articles))[0].n).toBe(
    22,
  );
  expect(
    await connection.db.select({ n: count() }).from(contentRevisions),
  ).toEqual(before);
});
it("starts concurrently without duplicate progress and blocks premature completion", async () => {
  await Promise.all([
    service.learningMutation({ action: "start", id }),
    service.learningMutation({ action: "start", id }),
  ]);
  expect(
    (
      await connection.db
        .select()
        .from(lessonProgress)
        .where(
          and(
            eq(lessonProgress.userId, state.id),
            eq(lessonProgress.lessonId, id),
          ),
        )
    ).length,
  ).toBe(1);
  await expect(
    service.learningMutation({ action: "complete", id }),
  ).rejects.toMatchObject({ code: "CHECKS_REQUIRED" });
});
it("evaluates attempts on server and makes retried requests idempotent", async () => {
  const q = corpus.questions.find((q) => q.lessonId === id)!;
  const request = {
    action: "attempt",
    id,
    questionId: q.id,
    answer: q.answer,
    requestId: crypto.randomUUID(),
    hintCount: 0,
  };
  const result = await service.learningMutation(request);
  expect(result).toMatchObject({ correct: true });
  await service.learningMutation(request);
  expect(
    (
      await connection.db
        .select()
        .from(attempts)
        .where(eq(attempts.clientRequestId, request.requestId))
    ).length,
  ).toBe(1);
  await expect(
    service.learningMutation({ ...request, answer: "different" }),
  ).rejects.toBeDefined();
});
it("completes only after required checks and preserves completion on start", async () => {
  for (const q of corpus.questions.filter(
    (q) => q.lessonId === id && q.required,
  ))
    await service.learningMutation({
      action: "attempt",
      id,
      questionId: q.id,
      answer: q.answer,
      requestId: crypto.randomUUID(),
      hintCount: 0,
    });
  await Promise.all([
    service.learningMutation({ action: "complete", id }),
    service.learningMutation({ action: "complete", id }),
  ]);
  await service.learningMutation({ action: "start", id });
  const [row] = await connection.db
    .select()
    .from(lessonProgress)
    .where(
      and(eq(lessonProgress.userId, state.id), eq(lessonProgress.lessonId, id)),
    );
  expect(row.status).toBe("COMPLETED");
  expect(row.lastCompletedVersion).toBe(1);
});
it("preserves progress during synchronization and retirement", async () => {
  const before = await connection.db
    .select()
    .from(lessonProgress)
    .where(eq(lessonProgress.userId, state.id));
  await syncContent(
    connection.db,
    corpus.entries.filter((e) => e.meta.id !== id),
  );
  expect(
    (await connection.db.select().from(lessons).where(eq(lessons.id, id)))[0]
      .publicationStatus,
  ).toBe("ARCHIVED");
  expect(
    await connection.db
      .select()
      .from(lessonProgress)
      .where(eq(lessonProgress.userId, state.id)),
  ).toEqual(before);
  await syncContent(connection.db, corpus.entries);
});
it("bookmarks are unique and have exactly one target", async () => {
  await Promise.all([
    service.learningMutation({ action: "bookmark", id, saved: true }),
    service.learningMutation({ action: "bookmark", id, saved: true }),
  ]);
  expect(
    (
      await connection.db
        .select()
        .from(bookmarks)
        .where(and(eq(bookmarks.userId, state.id), eq(bookmarks.lessonId, id)))
    ).length,
  ).toBe(1);
  await expect(
    connection.db.insert(bookmarks).values({ userId: state.id }),
  ).rejects.toThrow();
});
it("notes are plain text, editable and owned by the authenticated user", async () => {
  const saved = (await service.learningMutation({
    action: "note-save",
    id,
    title: "Invariant",
    body: "<script>alert('text')</script>",
    headingId: null,
  })) as { id: string };
  state.id = "learning-integration-b";
  await expect(
    service.learningMutation({
      action: "note-save",
      id,
      noteId: saved.id,
      title: "Other",
      body: "Changed",
      headingId: null,
    }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" });
  await expect(
    service.learningMutation({ action: "note-delete", noteId: saved.id }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" });
  expect((await service.learningSnapshot()).notes).toHaveLength(0);
  state.id = "learning-integration-a";
  await service.learningMutation({
    action: "note-save",
    id,
    noteId: saved.id,
    title: "Updated",
    body: "Prefix invariant",
    headingId: null,
  });
  expect(
    (
      await connection.db
        .select()
        .from(lessonNotes)
        .where(eq(lessonNotes.id, saved.id))
    )[0].body,
  ).toBe("Prefix invariant");
  await service.learningMutation({ action: "note-delete", noteId: saved.id });
});
it("rejects unavailable targets, cross-lesson questions and privileged fields", async () => {
  await expect(
    service.learningMutation({ action: "start", id: "draft-secret" }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" });
  await expect(
    service.learningMutation({ action: "start", id, userId: "someone-else" }),
  ).rejects.toThrow();
  const other = corpus.questions.find((q) => q.lessonId !== id)!;
  await expect(
    service.learningMutation({
      action: "attempt",
      id,
      questionId: other.id,
      answer: other.answer,
      requestId: crypto.randomUUID(),
      hintCount: 0,
    }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" });
  state.verified = false;
  await expect(
    service.learningMutation({ action: "start", id }),
  ).rejects.toThrow(/Unverified/);
  state.verified = true;
});
it("validates reading positions and returns actual recommendations", async () => {
  await expect(
    service.learningMutation({
      action: "position",
      id,
      position: 101,
      headingId: null,
    }),
  ).rejects.toThrow();
  await service.learningMutation({
    action: "position",
    id,
    position: 50,
    headingId: "understanding",
  });
  const state = await service.learningSnapshot();
  expect(state.positions.find((p) => p.lessonId === id)?.scrollPosition).toBe(
    50,
  );
  expect(state.completed).toContain(id);
  expect(state.recommended?.meta.id).not.toBe(id);
});

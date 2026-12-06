import "server-only";
import { z } from "zod";
import {
  database,
  lessonProgress,
  readingPositions,
  attempts,
  bookmarks,
  lessonNotes,
  learningEvents,
  moduleProgress,
} from "@thinktrace/database";
import { and, eq, desc, sql, or } from "drizzle-orm";
import {
  answerSchema,
  evaluate,
  completionAllowed,
} from "@thinktrace/content-engine";
import { requireCompletedOnboarding } from "./auth";
import { AppError, consumeLimit } from "./services";
import {
  findContent,
  questions,
  publishedLessons,
  moduleLessons,
  availableModules,
} from "./content";
const target = z.string().min(1).max(100);
const inputSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), id: target }).strict(),
  z.object({ action: z.literal("complete"), id: target }).strict(),
  z
    .object({
      action: z.literal("position"),
      id: target,
      headingId: z.string().max(100).nullable(),
      position: z.number().int().min(0).max(100),
    })
    .strict(),
  z
    .object({
      action: z.literal("attempt"),
      id: target,
      questionId: target,
      answer: answerSchema,
      requestId: z.uuid(),
      hintCount: z.number().int().min(0).max(5),
    })
    .strict(),
  z
    .object({ action: z.literal("bookmark"), id: target, saved: z.boolean() })
    .strict(),
  z
    .object({
      action: z.literal("note-save"),
      id: target,
      noteId: z.uuid().optional(),
      title: z.string().max(120),
      body: z.string().trim().min(1).max(4000),
      headingId: z.string().max(100).nullable(),
    })
    .strict(),
  z.object({ action: z.literal("note-delete"), noteId: z.uuid() }).strict(),
]);
export async function learningSnapshot() {
  const { user, profile } = await requireCompletedOnboarding();
  const { db } = database();
  const [progress, saved, notes, positions, history] = await Promise.all([
    db
      .select()
      .from(lessonProgress)
      .where(eq(lessonProgress.userId, user.id))
      .orderBy(desc(lessonProgress.lastAccessedAt)),
    db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.userId, user.id))
      .orderBy(desc(bookmarks.createdAt)),
    db
      .select()
      .from(lessonNotes)
      .where(eq(lessonNotes.userId, user.id))
      .orderBy(desc(lessonNotes.updatedAt)),
    db
      .select()
      .from(readingPositions)
      .where(eq(readingPositions.userId, user.id)),
    db
      .select({
        questionId: attempts.questionId,
        questionVersion: attempts.questionVersion,
        isCorrect: attempts.isCorrect,
      })
      .from(attempts)
      .where(and(eq(attempts.userId, user.id), eq(attempts.isCorrect, true))),
  ]);
  const completed = progress
    .filter((p) => p.status === "COMPLETED" && findContent(p.lessonId))
    .map((p) => p.lessonId);
  const recent = progress.find(
    (p) => p.status !== "COMPLETED" && findContent(p.lessonId),
  );
  const currentModule = progress
    .map((p) => findContent(p.lessonId))
    .find((e) => e && "moduleId" in e.meta);
  const inModule =
    currentModule && "moduleId" in currentModule.meta
      ? moduleLessons(currentModule.meta.moduleId).find(
          (l) => !completed.includes(l.meta.id),
        )
      : undefined;
  const level =
    profile.experienceLevel === "ADVANCED"
      ? "level-3"
      : profile.experienceLevel === "INTERMEDIATE"
        ? "level-2"
        : "level-1";
  const suitable = availableModules
    .filter((m) => m.levelId === level)
    .flatMap((m) => moduleLessons(m.id))
    .find((l) => !completed.includes(l.meta.id));
  const recommended =
    (recent && findContent(recent.lessonId)) ||
    inModule ||
    suitable ||
    publishedLessons.find((l) => !completed.includes(l.meta.id));
  return {
    progress,
    saved,
    notes,
    positions,
    history,
    completed,
    recommended,
    recommendationReason: recent
      ? "Continue where you left off."
      : inModule
        ? "Continue your current module."
        : "Suggested from your learning profile; explore any available topic.",
    primaryLanguage: profile.primaryLanguage.toLowerCase(),
  };
}
export async function learningMutation(raw: unknown) {
  const data = inputSchema.parse(raw);
  const { user } = await requireCompletedOnboarding();
  await consumeLimit(`learning:${user.id}`);
  const { db } = database();
  if (data.action === "note-delete") {
    const removed = await db
      .delete(lessonNotes)
      .where(
        and(eq(lessonNotes.id, data.noteId), eq(lessonNotes.userId, user.id)),
      )
      .returning();
    if (!removed.length)
      throw new AppError("NOT_FOUND", "Note not found.", 404);
    return { deleted: true };
  }
  if (data.action === "bookmark" && !data.saved) {
    await db
      .delete(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, user.id),
          or(eq(bookmarks.lessonId, data.id), eq(bookmarks.articleId, data.id)),
        ),
      );
    return { saved: false };
  }
  const entry = findContent(data.id);
  if (!entry) throw new AppError("NOT_FOUND", "Content is unavailable.", 404);
  if (data.action === "bookmark") {
    const column =
      entry.kind === "lesson" ? bookmarks.lessonId : bookmarks.articleId;
    if (data.saved) {
      const rows = await db
        .insert(bookmarks)
        .values({
          userId: user.id,
          lessonId: entry.kind === "lesson" ? data.id : null,
          articleId: entry.kind === "article" ? data.id : null,
        })
        .onConflictDoNothing()
        .returning();
      if (rows.length)
        await db.insert(learningEvents).values({
          userId: user.id,
          eventType: "CONTENT_BOOKMARKED",
          entityId: data.id,
          entityType: entry.kind,
        });
    } else
      await db
        .delete(bookmarks)
        .where(and(eq(bookmarks.userId, user.id), eq(column, data.id)));
    return { saved: data.saved };
  }
  if (entry.kind !== "lesson" || !("moduleId" in entry.meta))
    throw new AppError("INVALID_TARGET", "Choose a lesson.");
  const lessonId = entry.meta.id;
  const moduleId = entry.meta.moduleId;
  if (data.action === "position" || data.action === "note-save") {
    if (data.headingId && !entry.headings.some((h) => h.id === data.headingId))
      throw new AppError("INVALID_HEADING", "Heading not found.");
    if (data.action === "position") {
      const row = {
        userId: user.id,
        lessonId,
        headingId: data.headingId,
        scrollPosition: data.position,
        contentVersion: entry.meta.version,
        updatedAt: new Date(),
      };
      await db
        .insert(readingPositions)
        .values(row)
        .onConflictDoUpdate({
          target: [readingPositions.userId, readingPositions.lessonId],
          set: row,
        });
      return { saved: true };
    }
    const row = {
      title: data.title,
      body: data.body,
      headingId: data.headingId,
      updatedAt: new Date(),
    };
    if (data.noteId) {
      const [note] = await db
        .update(lessonNotes)
        .set(row)
        .where(
          and(
            eq(lessonNotes.id, data.noteId),
            eq(lessonNotes.userId, user.id),
            eq(lessonNotes.lessonId, lessonId),
          ),
        )
        .returning();
      if (!note) throw new AppError("NOT_FOUND", "Note not found.", 404);
      return note;
    }
    return (
      await db
        .insert(lessonNotes)
        .values({ ...row, userId: user.id, lessonId })
        .returning()
    )[0];
  }
  if (data.action === "attempt") {
    const q = questions.find(
      (q) => q.id === data.questionId && q.lessonId === lessonId,
    );
    if (!q) throw new AppError("NOT_FOUND", "Question not found.", 404);
    let correct: boolean;
    try {
      correct = evaluate(q, data.answer);
    } catch {
      throw new AppError("INVALID_ANSWER", "Check the answer format.", 422);
    }
    return db.transaction(async (tx) => {
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${user.id + data.requestId}))`,
      );
      const [old] = await tx
        .select()
        .from(attempts)
        .where(
          and(
            eq(attempts.userId, user.id),
            eq(attempts.clientRequestId, data.requestId),
          ),
        );
      if (
        old &&
        (old.questionId !== q.id ||
          old.questionVersion !== q.version ||
          JSON.stringify(old.submittedAnswer) !== JSON.stringify(data.answer))
      )
        throw new AppError(
          "CONFLICT",
          "Use a new request identifier for a new answer.",
          409,
        );
      if (!old) {
        await tx.insert(attempts).values({
          userId: user.id,
          lessonId,
          questionId: q.id,
          questionVersion: q.version,
          submittedAnswer: data.answer,
          isCorrect: correct,
          hintCount: data.hintCount,
          clientRequestId: data.requestId,
        });
        if (correct)
          await tx.insert(learningEvents).values({
            userId: user.id,
            eventType: "KNOWLEDGE_CHECK_COMPLETED",
            entityType: "lesson",
            entityId: lessonId,
          });
      }
      return {
        correct: old?.isCorrect ?? correct,
        explanation: q.explanation,
        assisted: data.hintCount > 0,
      };
    });
  }
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`select pg_advisory_xact_lock(hashtext(${user.id + moduleId}))`,
    );
    const [old] = await tx
      .select()
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, user.id),
          eq(lessonProgress.lessonId, lessonId),
        ),
      );
    const now = new Date();
    if (data.action === "complete") {
      const passed = await tx
        .select()
        .from(attempts)
        .where(
          and(
            eq(attempts.userId, user.id),
            eq(attempts.lessonId, lessonId),
            eq(attempts.isCorrect, true),
          ),
        );
      if (
        !completionAllowed(
          questions.filter((q) => q.lessonId === lessonId && q.required),
          passed,
        )
      )
        throw new AppError(
          "CHECKS_REQUIRED",
          "Pass all required current-version knowledge checks first.",
          409,
        );
    }
    const complete = data.action === "complete";
    await tx
      .insert(lessonProgress)
      .values({
        userId: user.id,
        lessonId,
        status: complete ? "COMPLETED" : "IN_PROGRESS",
        completedAt: complete ? now : null,
        lastCompletedVersion: complete ? entry.meta.version : null,
      })
      .onConflictDoUpdate({
        target: [lessonProgress.userId, lessonProgress.lessonId],
        set: {
          lastAccessedAt: now,
          updatedAt: now,
          ...(complete
            ? {
                status: "COMPLETED" as const,
                completedAt: old?.completedAt ?? now,
                lastCompletedVersion: entry.meta.version,
              }
            : {}),
        },
      });
    if ((complete && old?.status !== "COMPLETED") || (!complete && !old))
      await tx.insert(learningEvents).values({
        userId: user.id,
        eventType: complete ? "LESSON_COMPLETED" : "LESSON_STARTED",
        entityType: "lesson",
        entityId: lessonId,
      });
    const all = await tx
      .select()
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, user.id),
          eq(lessonProgress.status, "COMPLETED"),
        ),
      );
    const moduleDone = moduleLessons(moduleId).every((l) =>
      all.some((p) => p.lessonId === l.meta.id),
    );
    const [previousModule] = await tx
      .select()
      .from(moduleProgress)
      .where(
        and(
          eq(moduleProgress.userId, user.id),
          eq(moduleProgress.moduleId, moduleId),
        ),
      );
    await tx
      .insert(moduleProgress)
      .values({
        userId: user.id,
        moduleId,
        status: moduleDone ? "COMPLETED" : "IN_PROGRESS",
        startedAt: now,
        completedAt: moduleDone ? now : null,
      })
      .onConflictDoUpdate({
        target: [moduleProgress.userId, moduleProgress.moduleId],
        set: {
          status: moduleDone ? "COMPLETED" : "IN_PROGRESS",
          completedAt: moduleDone ? (previousModule?.completedAt ?? now) : null,
        },
      });
    if (moduleDone && previousModule?.status !== "COMPLETED")
      await tx.insert(learningEvents).values({
        userId: user.id,
        eventType: "MODULE_COMPLETED",
        entityType: "module",
        entityId: moduleId,
      });
    return { completed: complete || old?.status === "COMPLETED" };
  });
}

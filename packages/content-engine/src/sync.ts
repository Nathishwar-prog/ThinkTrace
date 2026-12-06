import {
  lessons,
  articles,
  lessonPrerequisites,
  contentRevisions,
  curriculumModules,
  type createDatabase,
} from "@thinktrace/database";
import { eq, notInArray, sql } from "drizzle-orm";
import { modules } from "@thinktrace/curriculum";
import { type Entry } from "./schema";
export async function syncContent(
  db: ReturnType<typeof createDatabase>["db"],
  entries: Entry[],
) {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(744102)`);
    for (const e of entries) {
      const m = e.meta;
      const common = {
        id: m.id,
        slug: m.slug,
        title: m.title,
        description: m.description,
        displayOrder: m.order,
        contentVersion: m.version,
        publicationStatus: m.status,
        contentHash: e.hash,
        updatedAt: new Date(),
      };
      const table = e.kind === "lesson" ? lessons : articles;
      const [old] = await tx
        .select({
          version: table.contentVersion,
          hash: table.contentHash,
          status: table.publicationStatus,
        })
        .from(table)
        .where(eq(table.id, m.id));
      if (old && m.version < old.version)
        throw new Error(`Version regression: ${m.id}`);
      if (
        old &&
        m.version === old.version &&
        old.hash !== e.hash &&
        m.revisionType !== "editorial"
      )
        throw new Error(`Increment content version: ${m.id}`);
      if (!old || old.hash !== e.hash || old.status !== m.status) {
        if (e.kind === "lesson") {
          const row = {
            ...common,
            moduleId: e.meta.moduleId,
            difficulty: m.difficulty,
            estimatedMinutes: e.meta.estimatedMinutes,
            publishedAt: m.status === "PUBLISHED" ? new Date() : null,
          };
          await tx
            .insert(lessons)
            .values(row)
            .onConflictDoUpdate({ target: lessons.id, set: row });
        } else {
          const row = { ...common, category: e.meta.category };
          await tx
            .insert(articles)
            .values(row)
            .onConflictDoUpdate({ target: articles.id, set: row });
        }
        await tx
          .insert(contentRevisions)
          .values({
            contentType: e.kind,
            stableContentId: m.id,
            version: m.version,
            contentHash: e.hash,
            revisionType: m.revisionType,
          })
          .onConflictDoNothing();
      }
    }
    for (const table of [lessons, articles]) {
      const ids = entries
        .filter((e) => (table === lessons) === (e.kind === "lesson"))
        .map((e) => e.meta.id);
      const retired = await tx
        .update(table)
        .set({ publicationStatus: "ARCHIVED", updatedAt: new Date() })
        .where(
          sql`${ids.length ? notInArray(table.id, ids) : sql`true`} and ${table.publicationStatus}<>'ARCHIVED'`,
        )
        .returning();
      for (const r of retired)
        await tx
          .insert(contentRevisions)
          .values({
            contentType: table === lessons ? "lesson" : "article",
            stableContentId: r.id,
            version: r.contentVersion,
            contentHash: r.contentHash + ":archived",
            revisionType: "retirement",
          })
          .onConflictDoNothing();
    }
    for (const e of entries.filter((e) => e.kind === "lesson")) {
      const existing = await tx
        .select()
        .from(lessonPrerequisites)
        .where(eq(lessonPrerequisites.lessonId, e.meta.id));
      if (
        JSON.stringify(existing.map((p) => p.prerequisiteId).sort()) ===
        JSON.stringify([...e.meta.prerequisites].sort())
      )
        continue;
      await tx
        .delete(lessonPrerequisites)
        .where(eq(lessonPrerequisites.lessonId, e.meta.id));
      if (e.meta.prerequisites.length)
        await tx.insert(lessonPrerequisites).values(
          e.meta.prerequisites.map((id) => ({
            lessonId: e.meta.id,
            prerequisiteId: id,
          })),
        );
    }
    for (const m of modules) {
      const ls = entries.filter(
        (e) => e.kind === "lesson" && e.meta.moduleId === m.id,
      );
      const available =
        ls.length >= 4 && ls.every((e) => e.meta.status === "PUBLISHED");
      const minutes = available
        ? ls.reduce(
            (sum, e) =>
              sum + (e.kind === "lesson" ? e.meta.estimatedMinutes : 0),
            0,
          )
        : null;
      const [oldModule] = await tx
        .select()
        .from(curriculumModules)
        .where(eq(curriculumModules.id, m.id));
      if (
        oldModule?.releaseStatus === (available ? "AVAILABLE" : "PLANNED") &&
        oldModule.estimatedMinutes === minutes
      )
        continue;
      await tx
        .update(curriculumModules)
        .set({
          releaseStatus: available ? "AVAILABLE" : "PLANNED",
          estimatedMinutes: available
            ? ls.reduce(
                (n, e) =>
                  n + (e.kind === "lesson" ? e.meta.estimatedMinutes : 0),
                0,
              )
            : null,
        })
        .where(eq(curriculumModules.id, m.id));
    }
    return {
      lessons: entries.filter((e) => e.kind === "lesson").length,
      articles: entries.filter((e) => e.kind === "article").length,
    };
  });
}

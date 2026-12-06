import {
  pgTable,
  text,
  integer,
  timestamp,
  boolean,
  jsonb,
  check,
  index,
  unique,
  primaryKey,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { user } from "./auth-schema";
import { curriculumModules, progress } from "./schema";
const stamp = (name: string) => timestamp(name, { withTimezone: true });
const times = () => ({
  createdAt: stamp("created_at").notNull().defaultNow(),
  updatedAt: stamp("updated_at").notNull().defaultNow(),
});
const uid = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });
const key = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());
export const publication = pgEnum("publication_status", [
  "DRAFT",
  "REVIEW",
  "PUBLISHED",
  "ARCHIVED",
]);
export const lessons = pgTable(
  "curriculum_lessons",
  {
    id: text("id").primaryKey(),
    moduleId: text("module_id")
      .notNull()
      .references(() => curriculumModules.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    displayOrder: integer("display_order").notNull(),
    difficulty: text("difficulty").notNull(),
    estimatedMinutes: integer("estimated_minutes").notNull(),
    contentVersion: integer("content_version").notNull(),
    publicationStatus: publication("publication_status").notNull(),
    contentHash: text("content_hash").notNull(),
    publishedAt: stamp("published_at"),
    ...times(),
  },
  (t) => [
    unique("lesson_module_slug").on(t.moduleId, t.slug),
    index("lesson_module_status").on(t.moduleId, t.publicationStatus),
    check(
      "lesson_positive",
      sql`${t.estimatedMinutes}>0 and ${t.contentVersion}>0 and ${t.displayOrder}>0`,
    ),
  ],
);
export const lessonPrerequisites = pgTable(
  "lesson_prerequisites",
  {
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
    prerequisiteId: text("prerequisite_lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
  },
  (t) => [
    primaryKey({ columns: [t.lessonId, t.prerequisiteId] }),
    check("lesson_no_self", sql`${t.lessonId}<>${t.prerequisiteId}`),
  ],
);
export const articles = pgTable(
  "documentation_articles",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    displayOrder: integer("display_order").notNull(),
    contentVersion: integer("content_version").notNull(),
    publicationStatus: publication("publication_status").notNull(),
    contentHash: text("content_hash").notNull(),
    ...times(),
  },
  (t) => [check("article_version", sql`${t.contentVersion}>0`)],
);
export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: key(),
    userId: uid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
    status: progress("status").notNull().default("IN_PROGRESS"),
    firstOpenedAt: stamp("first_opened_at").notNull().defaultNow(),
    lastAccessedAt: stamp("last_accessed_at").notNull().defaultNow(),
    completedAt: stamp("completed_at"),
    lastCompletedVersion: integer("last_completed_version"),
    ...times(),
  },
  (t) => [
    unique("progress_user_lesson").on(t.userId, t.lessonId),
    index("progress_recent").on(t.userId, t.lastAccessedAt),
  ],
);
export const readingPositions = pgTable(
  "lesson_reading_positions",
  {
    id: key(),
    userId: uid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
    headingId: text("heading_id"),
    scrollPosition: integer("scroll_position").notNull(),
    contentVersion: integer("content_version").notNull(),
    updatedAt: stamp("updated_at").notNull().defaultNow(),
  },
  (t) => [
    unique("position_user_lesson").on(t.userId, t.lessonId),
    check(
      "position_range",
      sql`${t.scrollPosition} between 0 and 100 and ${t.contentVersion}>0`,
    ),
  ],
);
export const attempts = pgTable(
  "knowledge_check_attempts",
  {
    id: key(),
    userId: uid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
    questionId: text("question_id").notNull(),
    questionVersion: integer("question_version").notNull(),
    submittedAnswer: jsonb("submitted_answer")
      .$type<string | number | string[]>()
      .notNull(),
    isCorrect: boolean("is_correct").notNull(),
    hintCount: integer("hint_count").notNull().default(0),
    clientRequestId: text("client_request_id").notNull(),
    attemptedAt: stamp("attempted_at").notNull().defaultNow(),
  },
  (t) => [
    unique("attempt_idempotency").on(t.userId, t.clientRequestId),
    index("attempt_completion").on(
      t.userId,
      t.lessonId,
      t.questionId,
      t.questionVersion,
    ),
    check(
      "answer_bounded",
      sql`jsonb_typeof(${t.submittedAnswer}) in ('string','number','array') and octet_length(${t.submittedAnswer}::text)<=4096 and ${t.hintCount} between 0 and 5 and ${t.questionVersion}>0`,
    ),
  ],
);
export const bookmarks = pgTable(
  "bookmarks",
  {
    id: key(),
    userId: uid(),
    lessonId: text("lesson_id").references(() => lessons.id, {
      onDelete: "restrict",
    }),
    articleId: text("documentation_article_id").references(() => articles.id, {
      onDelete: "restrict",
    }),
    createdAt: stamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    unique("bookmark_lesson").on(t.userId, t.lessonId),
    unique("bookmark_article").on(t.userId, t.articleId),
    check(
      "bookmark_exact_target",
      sql`(${t.lessonId} is null) <> (${t.articleId} is null)`,
    ),
    index("bookmarks_user_time").on(t.userId, t.createdAt),
  ],
);
export const lessonNotes = pgTable(
  "lesson_notes",
  {
    id: key(),
    userId: uid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "restrict" }),
    title: text("title").notNull().default(""),
    body: text("body").notNull(),
    headingId: text("heading_id"),
    ...times(),
  },
  (t) => [
    index("notes_user_lesson").on(t.userId, t.lessonId),
    check(
      "note_limits",
      sql`length(${t.body}) between 1 and 4000 and length(${t.title})<=120`,
    ),
  ],
);
export const contentRevisions = pgTable(
  "content_revisions",
  {
    id: key(),
    contentType: text("content_type").notNull(),
    stableContentId: text("stable_content_id").notNull(),
    version: integer("version").notNull(),
    contentHash: text("content_hash").notNull(),
    revisionType: text("revision_type").notNull(),
    createdAt: stamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    unique("revision_unique").on(
      t.contentType,
      t.stableContentId,
      t.version,
      t.contentHash,
    ),
    check(
      "revision_type",
      sql`${t.revisionType} in ('editorial','minor','major','retirement') and ${t.version}>0`,
    ),
  ],
);

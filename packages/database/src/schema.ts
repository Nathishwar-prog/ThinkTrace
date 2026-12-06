export * from "./auth-schema";

import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  pgEnum,
  primaryKey,
  index,
  jsonb,
  check,
  unique,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { user } from "./auth-schema";
const times = () => ({
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
export const experience = pgEnum("experience", [
  "BEGINNER",
  "BASIC",
  "INTERMEDIATE",
  "ADVANCED",
]);
export const language = pgEnum("language", [
  "JAVA",
  "PYTHON",
  "CPP",
  "JAVASCRIPT",
]);
export const goal = pgEnum("goal", [
  "LEARN_DSA",
  "PLACEMENT_PREPARATION",
  "TECHNICAL_INTERVIEWS",
  "COMPETITIVE_PROGRAMMING",
  "IMPROVE_PROBLEM_SOLVING",
]);
export const theme = pgEnum("theme", ["LIGHT", "DARK", "SYSTEM"]);
export const motion = pgEnum("motion", ["SYSTEM", "REDUCED"]);
export const release = pgEnum("release", ["PLANNED", "AVAILABLE"]);
export const progress = pgEnum("progress", [
  "NOT_STARTED",
  "IN_PROGRESS",
  "COMPLETED",
]);
export const profiles = pgTable(
  "user_profiles",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .unique()
      .references(() => user.id, { onDelete: "cascade" }),
    username: text("username").unique(),
    bio: text("bio"),
    avatarUrl: text("avatar_url"),
    experienceLevel: experience("experience_level").notNull(),
    primaryLanguage: language("primary_language").notNull(),
    learningGoal: goal("learning_goal").notNull(),
    dailyStudyMinutes: integer("daily_study_minutes").notNull(),
    weeklyStudyDays: integer("weekly_study_days").notNull(),
    timezone: text("timezone").notNull(),
    onboardingCompletedAt: timestamp("onboarding_completed_at", {
      withTimezone: true,
    }),
    ...times(),
  },
  (t) => [
    check(
      "valid_study_minutes",
      sql`${t.dailyStudyMinutes} in (15,30,45,60,90,120)`,
    ),
    check("valid_study_days", sql`${t.weeklyStudyDays} between 3 and 7`),
    check("normalized_username", sql`${t.username} ~ '^[a-z0-9_]{3,30}$'`),
  ],
);
export const preferences = pgTable("user_preferences", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  theme: theme("theme").notNull().default("SYSTEM"),
  reducedMotionPreference: motion("reduced_motion_preference")
    .notNull()
    .default("SYSTEM"),
  sidebarCollapsed: boolean("sidebar_collapsed").notNull().default(false),
  emailLearningUpdates: boolean("email_learning_updates")
    .notNull()
    .default(false),
  ...times(),
});
export const curriculumLevels = pgTable("curriculum_levels", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  displayOrder: integer("display_order").notNull().unique(),
  estimatedMinutes: integer("estimated_minutes"),
  ...times(),
});
export const curriculumModules = pgTable(
  "curriculum_modules",
  {
    id: text("id").primaryKey(),
    levelId: text("level_id")
      .notNull()
      .references(() => curriculumLevels.id, { onDelete: "restrict" }),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    displayOrder: integer("display_order").notNull().unique(),
    difficulty: text("difficulty").notNull(),
    releaseStatus: release("release_status").notNull().default("PLANNED"),
    estimatedMinutes: integer("estimated_minutes"),
    ...times(),
  },
  (t) => [
    index("module_level_idx").on(t.levelId),
    check(
      "module_difficulty",
      sql`${t.difficulty} in ('BEGINNER','INTERMEDIATE','ADVANCED')`,
    ),
  ],
);
export const modulePrerequisites = pgTable(
  "module_prerequisites",
  {
    moduleId: text("module_id")
      .notNull()
      .references(() => curriculumModules.id, { onDelete: "cascade" }),
    prerequisiteModuleId: text("prerequisite_module_id")
      .notNull()
      .references(() => curriculumModules.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.moduleId, t.prerequisiteModuleId] }),
    check(
      "no_self_dependency",
      sql`${t.moduleId} <> ${t.prerequisiteModuleId}`,
    ),
  ],
);
export const moduleProgress = pgTable(
  "user_module_progress",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    moduleId: text("module_id")
      .notNull()
      .references(() => curriculumModules.id, { onDelete: "restrict" }),
    status: progress("status").notNull().default("NOT_STARTED"),
    startedAt: timestamp("started_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    ...times(),
  },
  (t) => [unique("user_module_unique").on(t.userId, t.moduleId)],
);
export const learningEvents = pgTable(
  "learning_events",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    eventType: text("event_type").notNull(),
    entityType: text("entity_type"),
    entityId: text("entity_id"),
    metadata: jsonb("metadata")
      .$type<Record<string, never>>()
      .notNull()
      .default({}),
    occurredAt: timestamp("occurred_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("event_user_time_idx").on(t.userId, t.occurredAt),
    check("event_metadata_empty", sql`${t.metadata} = '{}'::jsonb`),
  ],
);
export const auditLogs = pgTable(
  "audit_logs",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    actorUserId: text("actor_user_id").references(() => user.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id"),
    metadata: jsonb("metadata")
      .$type<Record<string, never>>()
      .notNull()
      .default({}),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("audit_actor_idx").on(t.actorUserId),
    check("audit_metadata_empty", sql`${t.metadata} = '{}'::jsonb`),
  ],
);
export const mutationLimits = pgTable("mutation_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
});

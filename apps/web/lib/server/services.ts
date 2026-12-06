import "server-only";
import {
  database,
  profiles,
  preferences,
  user,
  learningEvents,
  curriculumLevels,
  curriculumModules,
  modulePrerequisites,
  auditLogs,
  mutationLimits,
} from "@thinktrace/database";
import {
  learningSchema,
  profileSchema,
  preferencesSchema,
  paginationSchema,
} from "@thinktrace/shared";
import {
  eq,
  desc,
  asc,
  count,
  and,
  ilike,
  or,
  sql,
  isNotNull,
  isNull,
} from "drizzle-orm";
import { requireAdmin, requireVerifiedUser } from "./auth";
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export async function consumeLimit(id: string) {
  const { db } = database();
  const now = new Date();
  const [limit] = await db
    .insert(mutationLimits)
    .values({ key: id, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: mutationLimits.key,
      set: {
        count: sql`case when ${mutationLimits.windowStart} < now() - interval '1 minute' then 1 else ${mutationLimits.count}+1 end`,
        windowStart: sql`case when ${mutationLimits.windowStart} < now() - interval '1 minute' then now() else ${mutationLimits.windowStart} end`,
      },
    })
    .returning();
  if (limit.count > 30)
    throw new AppError(
      "RATE_LIMITED",
      "Please wait a minute before trying again.",
      429,
    );
}
export async function completeOnboarding(input: unknown) {
  const current = await requireVerifiedUser();
  const data = learningSchema.parse(input);
  await consumeLimit(current.id);
  await database().db.transaction(async (tx) => {
    const inserted = await tx
      .insert(profiles)
      .values({
        ...data,
        userId: current.id,
        onboardingCompletedAt: new Date(),
      })
      .onConflictDoNothing({ target: profiles.userId })
      .returning({ id: profiles.id });
    await tx
      .insert(preferences)
      .values({ userId: current.id })
      .onConflictDoNothing();
    if (inserted.length)
      await tx
        .insert(learningEvents)
        .values({ userId: current.id, eventType: "ONBOARDING_COMPLETED" });
  });
  return { completed: true };
}
export async function getMyData() {
  const current = await requireVerifiedUser();
  const { db } = database();
  const [[profile], [prefs], events] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.userId, current.id)),
    db.select().from(preferences).where(eq(preferences.userId, current.id)),
    db
      .select({
        id: learningEvents.id,
        eventType: learningEvents.eventType,
        occurredAt: learningEvents.occurredAt,
      })
      .from(learningEvents)
      .where(eq(learningEvents.userId, current.id))
      .orderBy(desc(learningEvents.occurredAt))
      .limit(8),
  ]);
  return {
    user: {
      id: current.id,
      name: current.name,
      email: current.email,
      emailVerified: current.emailVerified,
      role: current.role,
    },
    profile,
    preferences: prefs
      ? {
          theme: prefs.theme,
          reducedMotionPreference: prefs.reducedMotionPreference,
          sidebarCollapsed: prefs.sidebarCollapsed,
          emailLearningUpdates: prefs.emailLearningUpdates,
        }
      : {
          theme: "SYSTEM" as const,
          reducedMotionPreference: "SYSTEM" as const,
          sidebarCollapsed: false,
          emailLearningUpdates: false,
        },
    events,
  };
}
export async function updateProfile(input: unknown) {
  const current = await requireVerifiedUser();
  const data = profileSchema.parse(input);
  await consumeLimit(current.id);
  await database().db.transaction(async (tx) => {
    const [found] = await tx
      .select({ id: profiles.id })
      .from(profiles)
      .where(eq(profiles.userId, current.id));
    if (!found)
      throw new AppError(
        "ONBOARDING_REQUIRED",
        "Complete onboarding first.",
        409,
      );
    await tx
      .update(user)
      .set({ name: data.name })
      .where(eq(user.id, current.id));
    await tx
      .update(profiles)
      .set({ username: data.username || null, bio: data.bio })
      .where(eq(profiles.userId, current.id));
    await tx
      .insert(learningEvents)
      .values({ userId: current.id, eventType: "PROFILE_UPDATED" });
  });
  return { saved: true };
}
export async function updateLearning(input: unknown) {
  const current = await requireVerifiedUser();
  const data = learningSchema.parse(input);
  await consumeLimit(current.id);
  await database().db.transaction(async (tx) => {
    const changed = await tx
      .update(profiles)
      .set(data)
      .where(eq(profiles.userId, current.id))
      .returning({ id: profiles.id });
    if (!changed.length)
      throw new AppError(
        "ONBOARDING_REQUIRED",
        "Complete onboarding first.",
        409,
      );
    await tx
      .insert(learningEvents)
      .values({ userId: current.id, eventType: "PREFERENCES_UPDATED" });
  });
  return { saved: true };
}
export async function updatePreferences(input: unknown) {
  const current = await requireVerifiedUser();
  const data = preferencesSchema.parse(input);
  await consumeLimit(current.id);
  await database().db.transaction(async (tx) => {
    await tx
      .insert(preferences)
      .values({ ...data, userId: current.id })
      .onConflictDoUpdate({ target: preferences.userId, set: data });
    await tx
      .insert(learningEvents)
      .values({ userId: current.id, eventType: "PREFERENCES_UPDATED" });
  });
  return { saved: true };
}
export async function getCurriculum() {
  const { db } = database();
  const [levels, modules, deps] = await Promise.all([
    db
      .select({
        id: curriculumLevels.id,
        slug: curriculumLevels.slug,
        title: curriculumLevels.title,
        description: curriculumLevels.description,
        displayOrder: curriculumLevels.displayOrder,
      })
      .from(curriculumLevels)
      .orderBy(asc(curriculumLevels.displayOrder)),
    db
      .select({
        id: curriculumModules.id,
        slug: curriculumModules.slug,
        levelId: curriculumModules.levelId,
        title: curriculumModules.title,
        description: curriculumModules.description,
        displayOrder: curriculumModules.displayOrder,
        difficulty: curriculumModules.difficulty,
        releaseStatus: curriculumModules.releaseStatus,
      })
      .from(curriculumModules)
      .orderBy(asc(curriculumModules.displayOrder)),
    db.select().from(modulePrerequisites),
  ]);
  return {
    levels,
    modules: modules.map((m) => ({
      ...m,
      prerequisites: deps
        .filter((d) => d.moduleId === m.id)
        .map((d) => d.prerequisiteModuleId),
    })),
  };
}
export async function adminStats() {
  await requireAdmin();
  const { db } = database();
  const [[users], [verified], [onboarded], [levels], [modules], [available]] =
    await Promise.all([
      db.select({ value: count() }).from(user),
      db
        .select({ value: count() })
        .from(user)
        .where(eq(user.emailVerified, true)),
      db
        .select({ value: count() })
        .from(profiles)
        .where(isNotNull(profiles.onboardingCompletedAt)),
      db.select({ value: count() }).from(curriculumLevels),
      db.select({ value: count() }).from(curriculumModules),
      db
        .select({ value: count() })
        .from(curriculumModules)
        .where(eq(curriculumModules.releaseStatus, "AVAILABLE")),
    ]);
  return {
    users: users.value,
    verified: verified.value,
    onboarded: onboarded.value,
    levels: levels.value,
    modules: modules.value,
    available: available.value,
  };
}
export async function adminUsers(input: unknown) {
  const actor = await requireAdmin();
  const p = paginationSchema.parse(input);
  const filters = and(
    p.q
      ? or(ilike(user.name, `%${p.q}%`), ilike(user.email, `%${p.q}%`))
      : undefined,
    p.role === "all" ? undefined : eq(user.role, p.role),
    p.verified === "all"
      ? undefined
      : eq(user.emailVerified, p.verified === "yes"),
    p.onboarded === "all"
      ? undefined
      : p.onboarded === "yes"
        ? isNotNull(profiles.onboardingCompletedAt)
        : isNull(profiles.onboardingCompletedAt),
  );
  const { db } = database();
  const [rows, [total]] = await Promise.all([
    db
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt,
        onboardedAt: profiles.onboardingCompletedAt,
      })
      .from(user)
      .leftJoin(profiles, eq(user.id, profiles.userId))
      .where(filters)
      .orderBy(desc(user.createdAt), asc(user.id))
      .limit(20)
      .offset((p.page - 1) * 20),
    db
      .select({ value: count() })
      .from(user)
      .leftJoin(profiles, eq(user.id, profiles.userId))
      .where(filters),
  ]);
  await db.insert(auditLogs).values({
    actorUserId: actor.id,
    action: "USER_DIRECTORY_VIEWED",
    targetType: "user",
  });
  return { rows, total: total.value, page: p.page };
}

import {
  beforeAll,
  afterAll,
  beforeEach,
  describe,
  it,
  expect,
  vi,
} from "vitest";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { eq, count, inArray } from "drizzle-orm";
import {
  createDatabase,
  user,
  profiles,
  preferences,
  learningEvents,
  curriculumModules,
  modulePrerequisites,
} from "@thinktrace/database";
import { seed } from "../../packages/database/src/seed";
vi.mock("server-only", () => ({}));
const state = vi.hoisted(() => ({
  actor: {
    id: "integration-learner",
    name: "Integration Learner",
    email: "integration@example.test",
    emailVerified: true,
    role: "user",
  },
}));
vi.mock("../../apps/web/lib/server/auth", () => ({
  requireVerifiedUser: async () => {
    if (!state.actor.emailVerified) throw new Error("Unverified");
    return state.actor;
  },
  requireAdmin: async () => {
    if (state.actor.role !== "admin") throw new Error("Forbidden");
    return state.actor;
  },
}));
let connection: ReturnType<typeof createDatabase>;
let service: typeof import("../../apps/web/lib/server/services");
beforeAll(async () => {
  const url = process.env.TEST_DATABASE_URL;
  if (!url || !new URL(url).pathname.endsWith("_test"))
    throw new Error("TEST_DATABASE_URL must name an isolated _test database");
  process.env.DATABASE_URL = url;
  connection = createDatabase(url);
  await migrate(connection.db, {
    migrationsFolder: "packages/database/migrations",
  });
  await seed(url);
  service = await import("../../apps/web/lib/server/services");
  await connection.db
    .insert(user)
    .values({
      id: state.actor.id,
      name: state.actor.name,
      email: state.actor.email,
      emailVerified: true,
      role: "user",
    })
    .onConflictDoNothing();
});
afterAll(async () => {
  await connection.db.delete(user).where(eq(user.id, state.actor.id));
  await connection.sql.end();
});
beforeEach(() => {
  state.actor.role = "user";
  state.actor.emailVerified = true;
});
const plan = {
  experienceLevel: "BEGINNER",
  primaryLanguage: "PYTHON",
  learningGoal: "LEARN_DSA",
  dailyStudyMinutes: 30,
  weeklyStudyDays: 5,
  timezone: "UTC",
};
describe("PostgreSQL foundation", () => {
  it("migrations are repeatable", async () => {
    await migrate(connection.db, {
      migrationsFolder: "packages/database/migrations",
    });
    expect(
      (
        await connection.db.select({ value: count() }).from(curriculumModules)
      )[0].value,
    ).toBe(40);
  });
  it("seed is idempotent", async () => {
    await seed(process.env.TEST_DATABASE_URL!);
    await seed(process.env.TEST_DATABASE_URL!);
    expect(
      (
        await connection.db.select({ value: count() }).from(curriculumModules)
      )[0].value,
    ).toBe(40);
  });
  it("concurrent onboarding creates one profile, preferences and event", async () => {
    await Promise.all([
      service.completeOnboarding(plan),
      service.completeOnboarding(plan),
    ]);
    expect(
      await connection.db
        .select()
        .from(profiles)
        .where(eq(profiles.userId, state.actor.id)),
    ).toHaveLength(1);
    expect(
      await connection.db
        .select()
        .from(preferences)
        .where(eq(preferences.userId, state.actor.id)),
    ).toHaveLength(1);
    expect(
      (
        await connection.db
          .select()
          .from(learningEvents)
          .where(eq(learningEvents.userId, state.actor.id))
      ).filter((e) => e.eventType === "ONBOARDING_COMPLETED"),
    ).toHaveLength(1);
  });
  it("invalid onboarding cannot change persisted state", async () => {
    await expect(
      service.completeOnboarding({ ...plan, weeklyStudyDays: 99 }),
    ).rejects.toThrow();
    expect(
      (
        await connection.db
          .select()
          .from(profiles)
          .where(eq(profiles.userId, state.actor.id))
      )[0].weeklyStudyDays,
    ).toBe(5);
  });
  it("persists preferences", async () => {
    await service.updatePreferences({
      theme: "DARK",
      reducedMotionPreference: "REDUCED",
      sidebarCollapsed: true,
      emailLearningUpdates: false,
    });
    expect((await service.getMyData()).preferences.theme).toBe("DARK");
  });
  it("profile changes are owned by the session identity", async () => {
    await expect(
      service.updateProfile({
        name: "Bad",
        username: "bad",
        bio: "",
        userId: "other",
      }),
    ).rejects.toThrow();
    await service.updateProfile({
      name: "Updated Learner",
      username: "Integration_Learner",
      bio: "Learning to reason",
    });
    expect((await service.getMyData()).profile.username).toBe(
      "integration_learner",
    );
  });
  it("enforces unique profile and foreign key constraints", async () => {
    await expect(
      connection.db.insert(profiles).values({
        ...plan,
        experienceLevel: "BEGINNER",
        primaryLanguage: "PYTHON",
        learningGoal: "LEARN_DSA",
        userId: state.actor.id,
      }),
    ).rejects.toThrow();
    await expect(
      connection.db.insert(preferences).values({ userId: "missing-user" }),
    ).rejects.toThrow();
  });
  it("prevents self prerequisites", async () => {
    await expect(
      connection.db
        .insert(modulePrerequisites)
        .values({ moduleId: "module-1", prerequisiteModuleId: "module-1" }),
    ).rejects.toThrow();
  });
  it("rejects unverified mutations and learner admin access", async () => {
    state.actor.emailVerified = false;
    await expect(service.updateLearning(plan)).rejects.toThrow("Unverified");
    state.actor.emailVerified = true;
    await expect(service.adminStats()).rejects.toThrow("Forbidden");
  });
  it("returns complete persisted curriculum metadata", async () => {
    const c = await service.getCurriculum();
    expect(c.levels).toHaveLength(6);
    expect(c.modules).toHaveLength(40);
    expect(
      c.modules.find((m) => m.slug === "binary-search-patterns")?.prerequisites,
    ).toContain("module-13");
  });
  it("uses real aggregate admin counts and safe paginated rows", async () => {
    state.actor.role = "admin";
    const stats = await service.adminStats();
    expect(stats.modules).toBe(40);
    const users = await service.adminUsers({ q: "integration", page: 1 });
    expect(users.rows.length).toBeGreaterThan(0);
    expect(users.rows[0]).not.toHaveProperty("password");
    expect(users.rows[0]).not.toHaveProperty("token");
  });
  it("rolls back a failed multi-write transaction", async () => {
    await expect(
      connection.db.transaction(async (tx) => {
        await tx
          .update(profiles)
          .set({ bio: "must roll back" })
          .where(eq(profiles.userId, state.actor.id));
        await tx.insert(preferences).values({ userId: "missing" });
      }),
    ).rejects.toThrow();
    expect((await service.getMyData()).profile.bio).toBe("Learning to reason");
  });
});

it("paginates the user directory without leaking auth records", async () => {
  state.actor.role = "admin";
  const ids = Array.from({ length: 23 }, () => crypto.randomUUID());
  try {
    await connection.db.insert(user).values(
      ids.map((id) => ({
        id,
        name: "Pagination Fixture",
        email: `${id}@example.test`,
        emailVerified: true,
        role: "user",
      })),
    );
    const first = await service.adminUsers({
      q: "Pagination Fixture",
      page: 1,
    });
    const second = await service.adminUsers({
      q: "Pagination Fixture",
      page: 2,
    });
    expect(first.rows).toHaveLength(20);
    expect(second.rows).toHaveLength(3);
    expect(first.total).toBe(23);
    expect(new Set([...first.rows, ...second.rows].map((u) => u.id)).size).toBe(
      23,
    );
  } finally {
    await connection.db.delete(user).where(inArray(user.id, ids));
  }
});
it("enforces durable mutation rate limits", async () => {
  const key = `limit-${crypto.randomUUID()}`;
  for (let i = 0; i < 30; i++) await service.consumeLimit(key);
  await expect(service.consumeLimit(key)).rejects.toMatchObject({
    code: "RATE_LIMITED",
    status: 429,
  });
});

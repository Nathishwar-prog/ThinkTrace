import { describe, it, expect } from "vitest";
import {
  binarySearchSteps,
  safeRedirect,
  learningSchema,
  profileSchema,
  preferencesSchema,
  registrationSchema,
  recommendedLevel,
  paginationSchema,
} from "@thinktrace/shared";
import { levels, modules, validateCurriculum } from "@thinktrace/curriculum";
const learning = {
  experienceLevel: "BEGINNER",
  primaryLanguage: "PYTHON",
  learningGoal: "LEARN_DSA",
  dailyStudyMinutes: 30,
  weeklyStudyDays: 5,
  timezone: "Asia/Kolkata",
};
describe("binary search", () => {
  it.each([3, 7, 42, 63])("finds %i with valid pointers", (target) => {
    const values = [3, 7, 12, 18, 24, 31, 42, 56, 63];
    const steps = binarySearchSteps(values, target);
    expect(steps.at(-1)?.status).toBe("found");
    expect(values[steps.at(-1)!.mid!]).toBe(target);
    for (const step of steps) {
      expect(step.mid).toBeGreaterThanOrEqual(step.left);
      expect(step.mid).toBeLessThanOrEqual(step.right);
    }
  });
  it("reports absent target", () =>
    expect(binarySearchSteps([1, 3, 5], 2).at(-1)?.status).toBe("not-found"));
  it("handles empty arrays", () =>
    expect(binarySearchSteps([], 1)).toEqual([
      {
        left: 0,
        right: -1,
        mid: null,
        status: "not-found",
        explanation: "The search range is empty. 1 is not in the array.",
      },
    ]));
  it("handles singleton and duplicates", () => {
    expect(binarySearchSteps([4], 4)[0].status).toBe("found");
    expect(binarySearchSteps([4, 4, 4], 4)[0].mid).toBe(1);
  });
  it("rejects unsorted or nonfinite input", () => {
    expect(() => binarySearchSteps([3, 1], 1)).toThrow();
    expect(() => binarySearchSteps([NaN], 1)).toThrow();
  });
});
describe("validation", () => {
  it("accepts a valid learning plan", () =>
    expect(learningSchema.parse(learning)).toEqual(learning));
  it.each([
    { dailyStudyMinutes: 999 },
    { weeklyStudyDays: 8 },
    { timezone: "Not/AZone" },
    { primaryLanguage: "RUST" },
    { role: "admin" },
    { userId: "someone-else" },
  ])("rejects invalid or privileged input %j", (change) =>
    expect(learningSchema.safeParse({ ...learning, ...change }).success).toBe(
      false,
    ),
  );
  it("normalizes usernames", () =>
    expect(
      profileSchema.parse({
        name: "Learner",
        username: "  HELLO_123 ",
        bio: "",
      }).username,
    ).toBe("hello_123"));
  it.each(["a", "has space", "<script>", "a".repeat(31)])(
    "rejects username %s",
    (username) =>
      expect(
        profileSchema.safeParse({ name: "Name", username, bio: "" }).success,
      ).toBe(false),
  );
  it("rejects privileged profile edits", () =>
    expect(
      profileSchema.safeParse({
        name: "Name",
        username: "hello",
        bio: "",
        role: "admin",
      }).success,
    ).toBe(false));
  it("requires matching long passwords", () => {
    expect(
      registrationSchema.safeParse({
        name: "Name",
        email: "a@example.test",
        password: "short",
        confirmPassword: "short",
      }).success,
    ).toBe(false);
    expect(
      registrationSchema.safeParse({
        name: "Name",
        email: "a@example.test",
        password: "very-long-passphrase",
        confirmPassword: "different",
      }).success,
    ).toBe(false);
  });
  it("validates preference enums", () =>
    expect(
      preferencesSchema.safeParse({
        theme: "blue",
        reducedMotionPreference: "SYSTEM",
        sidebarCollapsed: false,
        emailLearningUpdates: false,
      }).success,
    ).toBe(false));
  it.each(["-1", "0", "nope", "100001"])("rejects pagination %s", (page) =>
    expect(paginationSchema.safeParse({ page }).success).toBe(false),
  );
  it("defaults pagination", () =>
    expect(paginationSchema.parse({}).page).toBe(1));
});
describe("navigation and recommendation", () => {
  it.each([
    "https://evil.test",
    "//evil.test",
    "/\\evil.test",
    "/\nevil.test",
    null,
  ])("blocks unsafe redirect %s", (value) =>
    expect(safeRedirect(value)).toBe("/dashboard"),
  );
  it("preserves internal paths", () =>
    expect(safeRedirect("/roadmap?level=level-2")).toBe(
      "/roadmap?level=level-2",
    ));
  it.each([
    ["BEGINNER", 1],
    ["BASIC", 1],
    ["INTERMEDIATE", 2],
    ["ADVANCED", 3],
  ])("recommends %s transparently", (experience, level) =>
    expect(recommendedLevel(String(experience))).toBe(level),
  );
});
describe("curriculum", () => {
  it("contains six levels and forty planned modules", () => {
    expect(levels).toHaveLength(6);
    expect(modules).toHaveLength(40);
    expect(modules.every((m) => m.releaseStatus === "PLANNED")).toBe(true);
    expect(validateCurriculum(modules)).toBe(true);
  });
  it("rejects cycles", () =>
    expect(() =>
      validateCurriculum([{ ...modules[0], prerequisites: [modules[0].id] }]),
    ).toThrow("Cyclic"));
  it("rejects missing references", () =>
    expect(() =>
      validateCurriculum([{ ...modules[0], prerequisites: ["missing"] }]),
    ).toThrow("Missing"));
  it("rejects duplicate dependencies", () =>
    expect(() =>
      validateCurriculum([
        { ...modules[0], prerequisites: [] },
        { ...modules[1], prerequisites: [modules[0].id, modules[0].id] },
      ]),
    ).toThrow("Duplicate"));
});

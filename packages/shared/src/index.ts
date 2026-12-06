import { z } from "zod";
export const languages = ["JAVA", "PYTHON", "CPP", "JAVASCRIPT"] as const;
export const experienceLevels = [
  "BEGINNER",
  "BASIC",
  "INTERMEDIATE",
  "ADVANCED",
] as const;
export const goals = [
  "LEARN_DSA",
  "PLACEMENT_PREPARATION",
  "TECHNICAL_INTERVIEWS",
  "COMPETITIVE_PROGRAMMING",
  "IMPROVE_PROBLEM_SOLVING",
] as const;
export const timezoneSchema = z
  .string()
  .max(100)
  .refine((v) => {
    try {
      new Intl.DateTimeFormat("en", { timeZone: v });
      return true;
    } catch {
      return false;
    }
  }, "Choose a valid IANA timezone");
export const learningSchema = z
  .object({
    experienceLevel: z.enum(experienceLevels),
    primaryLanguage: z.enum(languages),
    learningGoal: z.enum(goals),
    dailyStudyMinutes: z.coerce
      .number()
      .refine(
        (v) => [15, 30, 45, 60, 90, 120].includes(v),
        "Choose a supported study duration",
      ),
    weeklyStudyDays: z.coerce.number().int().min(3).max(7),
    timezone: timezoneSchema,
  })
  .strict();
export const profileSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9_]{3,30}$/, "Use 3–30 letters, numbers or underscores")
      .or(z.literal("")),
    bio: z.string().trim().max(500),
  })
  .strict();
export const preferencesSchema = z
  .object({
    theme: z.enum(["LIGHT", "DARK", "SYSTEM"]),
    reducedMotionPreference: z.enum(["SYSTEM", "REDUCED"]),
    sidebarCollapsed: z.boolean(),
    emailLearningUpdates: z.boolean(),
  })
  .strict();
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(100000).default(1),
  q: z.string().trim().max(100).default(""),
  role: z.enum(["all", "user", "admin"]).default("all"),
  verified: z.enum(["all", "yes", "no"]).default("all"),
  onboarded: z.enum(["all", "yes", "no"]).default("all"),
});
export const registrationSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: z.email(),
    password: z.string().min(12).max(128),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords must match",
  });
export function safeRedirect(value: unknown, fallback = "/dashboard") {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\r\n]/.test(value)
  )
    return fallback;
  try {
    const u = new URL(value, "https://thinktrace.invalid");
    return u.origin === "https://thinktrace.invalid"
      ? u.pathname + u.search + u.hash
      : fallback;
  } catch {
    return fallback;
  }
}
export function recommendedLevel(experience: string) {
  return experience === "ADVANCED" ? 3 : experience === "INTERMEDIATE" ? 2 : 1;
}
export function label(value: string) {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (s) => s.toUpperCase())
    .replace("Cpp", "C++")
    .replace("Javascript", "JavaScript")
    .replace("Dsa", "DSA");
}
export type SearchStep = {
  left: number;
  right: number;
  mid: number | null;
  status: "searching" | "found" | "not-found";
  explanation: string;
};
export function binarySearchSteps(
  values: number[],
  target: number,
): SearchStep[] {
  if (
    !Number.isFinite(target) ||
    values.some((v, i) => !Number.isFinite(v) || (i > 0 && v < values[i - 1]))
  )
    throw new Error("Expected a sorted finite array and target");
  let left = 0,
    right = values.length - 1;
  const steps: SearchStep[] = [];
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const value = values[mid];
    if (value === target) {
      steps.push({
        left,
        right,
        mid,
        status: "found",
        explanation: `${value} equals ${target}. Found at index ${mid}.`,
      });
      return steps;
    }
    steps.push({
      left,
      right,
      mid,
      status: "searching",
      explanation:
        value < target
          ? `${value} < ${target}. Discard the left half, including index ${mid}.`
          : `${value} > ${target}. Discard the right half, including index ${mid}.`,
    });
    if (value < target) left = mid + 1;
    else right = mid - 1;
  }
  steps.push({
    left,
    right,
    mid: null,
    status: "not-found",
    explanation: `The search range is empty. ${target} is not in the array.`,
  });
  return steps;
}

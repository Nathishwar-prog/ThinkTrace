import { z } from "zod";
export const languages = ["java", "python", "cpp", "javascript"] as const;
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const base = z.object({
  id,
  slug: z.string().regex(/^[a-z0-9/-]+$/),
  title: z.string().min(5),
  description: z.string().min(20),
  order: z.number().int().positive(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  version: z.number().int().positive(),
  status: z.enum(["DRAFT", "REVIEW", "PUBLISHED", "ARCHIVED"]),
  revisionType: z.enum(["editorial", "minor", "major"]),
  tags: z.array(z.string().min(1)).min(1),
});
export const lessonSchema = base
  .extend({
    moduleId: id,
    estimatedMinutes: z.number().int().positive(),
    prerequisites: z.array(id),
    objectives: z.array(z.string().min(10)).min(2),
    languages: z.array(z.enum(languages)),
    requiredKnowledgeChecks: z.array(id).min(2),
    documentation: z.array(z.string()).min(1),
    examples: z.array(id),
  })
  .strict();
export const articleSchema = base
  .extend({ category: z.string().min(3), relatedLessons: z.array(id).min(1) })
  .strict();
export const answerSchema = z.union([
  z.string().max(500),
  z.number().finite(),
  z.array(z.string().max(100)).max(20),
]);
export const questionSchema = z
  .object({
    id,
    lessonId: id,
    type: z.enum([
      "single-choice",
      "multiple-selection",
      "true-false",
      "numeric",
      "output",
      "trace",
      "ordering",
      "complexity",
      "pattern",
      "edge-case",
    ]),
    prompt: z.string().min(10),
    options: z
      .array(z.object({ id: z.string(), text: z.string() }).strict())
      .max(20),
    answer: answerSchema,
    explanation: z.string().min(15),
    hints: z.array(z.string()).max(5),
    required: z.boolean(),
    version: z.number().int().positive(),
    tolerance: z.number().nonnegative().default(0),
  })
  .strict();
export type Lesson = z.infer<typeof lessonSchema>;
export type Article = z.infer<typeof articleSchema>;
export type Question = z.infer<typeof questionSchema>;
export type SafeQuestion = Omit<
  Question,
  "answer" | "explanation" | "tolerance"
>;
export type Answer = z.infer<typeof answerSchema>;
export type Entry =
  | {
      kind: "lesson";
      meta: Lesson;
      body: string;
      hash: string;
      headings: { id: string; title: string }[];
    }
  | {
      kind: "article";
      meta: Article;
      body: string;
      hash: string;
      headings: { id: string; title: string }[];
    };
export function safeQuestion(q: Question): SafeQuestion {
  const { answer: _a, explanation: _e, tolerance: _t, ...safe } = q;
  void _a;
  void _e;
  void _t;
  return safe;
}
export function evaluate(q: Question, raw: unknown): boolean {
  const value = answerSchema.parse(raw);
  if (q.type === "numeric") {
    if (
      typeof value !== "number" &&
      (typeof value !== "string" ||
        !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim()))
    )
      throw new Error("Expected a finite decimal number");
    const n = Number(value);
    return Number.isFinite(n) && Math.abs(n - Number(q.answer)) <= q.tolerance;
  }
  if (
    q.type === "multiple-selection" ||
    q.type === "ordering" ||
    q.type === "trace"
  ) {
    if (!Array.isArray(value) || !Array.isArray(q.answer))
      throw new Error("Expected an answer list");
    if (q.type === "multiple-selection") {
      if (
        new Set(value).size !== value.length ||
        value.some((v) => !q.options.some((o) => o.id === v))
      )
        throw new Error("Invalid selection");
      return (
        [...value].sort().join("\u0000") === [...q.answer].sort().join("\u0000")
      );
    }
    return (
      JSON.stringify(value.map((v) => v.trim())) === JSON.stringify(q.answer)
    );
  }
  if (typeof value !== "string") throw new Error("Expected text answer");
  if (q.options.length && !q.options.some((o) => o.id === value))
    throw new Error("Invalid option");
  return value.trim().replace(/\r\n/g, "\n") === q.answer;
}
export function assertAcyclic(
  nodes: { id: string; prerequisites: string[] }[],
) {
  const graph = new Map(nodes.map((n) => [n.id, n.prerequisites]));
  const seen = new Set<string>();
  const active = new Set<string>();
  function visit(id: string) {
    if (active.has(id)) throw new Error(`Prerequisite cycle: ${id}`);
    if (seen.has(id)) return;
    const edges = graph.get(id);
    if (!edges) throw new Error(`Unknown prerequisite: ${id}`);
    active.add(id);
    edges.forEach(visit);
    active.delete(id);
    seen.add(id);
  }
  nodes.forEach((n) => visit(n.id));
}
export function completionAllowed(
  required: Question[],
  attempts: {
    questionId: string;
    questionVersion: number;
    isCorrect: boolean;
  }[],
) {
  return required.every((q) =>
    attempts.some(
      (a) =>
        a.questionId === q.id && a.questionVersion === q.version && a.isCorrect,
    ),
  );
}
export function modulePercentage(ids: string[], completed: string[]) {
  return ids.length
    ? Math.round(
        (100 * ids.filter((id) => completed.includes(id)).length) / ids.length,
      )
    : 0;
}

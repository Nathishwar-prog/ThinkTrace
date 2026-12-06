import { describe, it, expect } from "vitest";
import {
  readContent,
  validateContent,
} from "../../packages/content-engine/src/source";
import {
  lessonSchema,
  articleSchema,
  assertAcyclic,
  evaluate,
  safeQuestion,
  completionAllowed,
  modulePercentage,
  type Question,
} from "@thinktrace/content-engine";
import { createSearch } from "../../packages/content-engine/src/search";
import {
  windowSteps,
  pairSteps,
} from "../../packages/content-engine/src/demos";
const corpus = readContent(process.cwd());
const question = (
  type: Question["type"],
  answer: Question["answer"],
  options: Question["options"] = [],
): Question => ({
  id: "test-q",
  lessonId: "test-lesson",
  type,
  answer,
  options,
  prompt: "Test question prompt",
  explanation: "An explanation of the result",
  hints: [],
  required: true,
  version: 2,
  tolerance: 0,
});
describe("content publication", () => {
  it("validates all 44 lessons, 22 references and diverse checks", () => {
    expect(corpus.entries.filter((e) => e.kind === "lesson")).toHaveLength(44);
    expect(corpus.entries.filter((e) => e.kind === "article")).toHaveLength(22);
    expect(corpus.questions.length).toBeGreaterThanOrEqual(100);
    expect(new Set(corpus.questions.map((q) => q.type)).size).toBe(10);
  });
  it("rejects missing metadata and invalid versions", () => {
    expect(lessonSchema.safeParse({ title: "Only title" }).success).toBe(false);
    expect(
      articleSchema.safeParse({
        ...corpus.entries.find((e) => e.kind === "article")!.meta,
        version: 0,
      }).success,
    ).toBe(false);
  });
  it("rejects duplicate IDs and route collisions", () =>
    expect(() =>
      validateContent([...corpus.entries, corpus.entries[0]], corpus.questions),
    ).toThrow(/Duplicate/));
  it("rejects missing modules", () => {
    const entries = structuredClone(corpus.entries);
    const lesson = entries.find((e) => e.kind === "lesson")!;
    if (lesson.kind === "lesson") lesson.meta.moduleId = "missing";
    expect(() => validateContent(entries, corpus.questions)).toThrow(/module/);
  });
  it("rejects cycles and missing prerequisites", () => {
    expect(() =>
      assertAcyclic([
        { id: "a", prerequisites: ["b"] },
        { id: "b", prerequisites: ["a"] },
      ]),
    ).toThrow(/cycle/);
    expect(() =>
      assertAcyclic([{ id: "a", prerequisites: ["missing"] }]),
    ).toThrow(/Unknown/);
  });
  it("requires referenced checks", () =>
    expect(() => validateContent(corpus.entries, [])).toThrow(/question/));
  it("rejects broken internal links", () => {
    const entries = structuredClone(corpus.entries);
    entries[0].body += "\n[Broken](/learn/missing/topic)";
    expect(() => validateContent(entries, corpus.questions)).toThrow(/Broken/);
  });
  it("indexes published content without draft sources", () => {
    const draft = structuredClone(corpus.entries[0]);
    draft.meta.id = "secret-draft";
    draft.meta.title = "SecretUnpublishedSentinel";
    draft.meta.status = "DRAFT";
    const index = createSearch([...corpus.entries, draft]);
    expect(index.search("SecretUnpublishedSentinel")).toHaveLength(0);
    expect(
      index.search("binary search", { boost: { title: 12 }, prefix: true })[0]
        .title,
    ).toMatch(/Binary/i);
  });
  it("searches complexity, prefixes and typos", () => {
    const index = createSearch(corpus.entries);
    expect(index.search("O(n)").length).toBeGreaterThan(0);
    expect(index.search("binar", { prefix: true }).length).toBeGreaterThan(0);
    expect(index.search("serch", { fuzzy: 0.25 }).length).toBeGreaterThan(0);
  });
});
describe("deterministic evaluation", () => {
  it("normalizes finite decimal numeric answers", () => {
    const q = question("numeric", 3);
    expect(evaluate(q, " 3.0 ")).toBe(true);
    expect(() => evaluate(q, "3e0")).toThrow();
  });
  it("rejects nonnumeric and nonfinite input", () => {
    expect(() => evaluate(question("numeric", 3), "NaN")).toThrow();
    expect(() => evaluate(question("numeric", 3), Infinity)).toThrow();
  });
  it("compares multiselect as sets and rejects duplicates", () => {
    const q = question(
      "multiple-selection",
      ["a", "c"],
      [
        { id: "a", text: "A" },
        { id: "b", text: "B" },
        { id: "c", text: "C" },
      ],
    );
    expect(evaluate(q, ["c", "a"])).toBe(true);
    expect(evaluate(q, ["a"])).toBe(false);
    expect(() => evaluate(q, ["a", "a"])).toThrow();
  });
  it("preserves trace and step order", () => {
    expect(evaluate(question("trace", ["7", "9", "6"]), ["7", "9", "6"])).toBe(
      true,
    );
    expect(evaluate(question("ordering", ["a", "b"]), ["b", "a"])).toBe(false);
  });
  it("does not expose answers or explanations in presentation DTOs", () => {
    expect(safeQuestion(corpus.questions[0])).not.toHaveProperty("answer");
    expect(safeQuestion(corpus.questions[0])).not.toHaveProperty("explanation");
  });
  it("requires a correct attempt at the current version", () => {
    const q = question("numeric", 3);
    expect(
      completionAllowed(
        [q],
        [{ questionId: q.id, questionVersion: 1, isCorrect: true }],
      ),
    ).toBe(false);
    expect(
      completionAllowed(
        [q],
        [{ questionId: q.id, questionVersion: 2, isCorrect: true }],
      ),
    ).toBe(true);
  });
  it("handles empty and partial module progress", () => {
    expect(modulePercentage([], [])).toBe(0);
    expect(modulePercentage(["a", "b"], ["a"])).toBe(50);
  });
});
describe("educational state generators", () => {
  it("computes fixed window transitions including negative sums", () => {
    expect(windowSteps([2, 1, 5, 1, 3, 2], 3).map((s) => s.sum)).toEqual([
      8, 7, 9, 6,
    ]);
    expect(windowSteps([-5, -2, -4], 2).map((s) => s.sum)).toEqual([-7, -6]);
    expect(() => windowSteps([], 1)).toThrow();
  });
  it("generates pointer eliminations from actual sorted input", () => {
    expect(pairSteps([1, 2, 4, 7, 11], 9).at(-1)).toMatchObject({
      left: 1,
      right: 3,
      sum: 9,
    });
    expect(() => pairSteps([3, 1], 4)).toThrow(/Sorted/);
    expect(pairSteps([], 4)).toEqual([]);
  });
});

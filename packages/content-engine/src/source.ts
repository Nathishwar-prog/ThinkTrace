import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { modules } from "@thinktrace/curriculum";
import {
  lessonSchema,
  articleSchema,
  questionSchema,
  assertAcyclic,
  type Entry,
  type Question,
} from "./schema";
export const headingId = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .trim()
    .replace(/ +/g, "-");
export function readContent(root: string) {
  const entries: Entry[] = [];
  const questions: Question[] = [];
  for (const kind of ["lesson", "article"] as const) {
    const folder = resolve(
      root,
      "content",
      kind === "lesson" ? "courses" : "documentation",
    );
    for (const file of readdirSync(folder)
      .filter((f) => f.endsWith(".json"))
      .sort()) {
      const raw = JSON.parse(readFileSync(resolve(folder, file), "utf8"));
      const body = readFileSync(
        resolve(folder, file.replace(/\.json$/, ".mdx")),
        "utf8",
      );
      const hash = createHash("sha256")
        .update(JSON.stringify(raw) + body)
        .digest("hex");
      const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => ({
        id: headingId(m[1]),
        title: m[1],
      }));
      if (kind === "lesson")
        entries.push({
          kind,
          meta: lessonSchema.parse(raw),
          body,
          hash,
          headings,
        });
      else
        entries.push({
          kind,
          meta: articleSchema.parse(raw),
          body,
          hash,
          headings,
        });
    }
  }
  for (const f of readdirSync(resolve(root, "content/knowledge-checks"))
    .filter((f) => f.endsWith(".json"))
    .sort()) {
    const rows: unknown[] = JSON.parse(
      readFileSync(resolve(root, "content/knowledge-checks", f), "utf8"),
    );
    questions.push(...rows.map((q) => questionSchema.parse(q)));
  }
  validateContent(entries, questions);
  return { entries, questions };
}
export function validateContent(entries: Entry[], questions: Question[]) {
  const unique = (values: string[], label: string) => {
    if (new Set(values).size !== values.length)
      throw new Error(`Duplicate ${label}`);
  };
  unique(
    entries.map((e) => e.meta.id),
    "content ID",
  );
  unique(
    questions.map((q) => q.id),
    "question ID",
  );
  unique(
    entries.map(
      (e) =>
        `${e.kind}/${e.kind === "lesson" ? e.meta.moduleId : ""}/${e.meta.slug}`,
    ),
    "route",
  );
  unique(
    entries
      .filter((e) => e.kind === "lesson")
      .map((e) => `${e.meta.moduleId}/${e.meta.order}`),
    "lesson order",
  );
  const lessons = entries.filter((e) => e.kind === "lesson");
  const articles = entries.filter((e) => e.kind === "article");
  assertAcyclic(
    lessons.map((e) => ({
      id: e.meta.id,
      prerequisites: e.meta.prerequisites,
    })),
  );
  const paths = new Set(
    entries.filter((e) => e.meta.status === "PUBLISHED").map(contentPath),
  );
  for (const e of entries) {
    unique(
      e.headings.map((h) => h.id),
      "heading ID",
    );
    if (
      /TODO|TBD|lorem ipsum|coming soon/i.test(e.body) &&
      e.meta.status === "PUBLISHED"
    )
      throw new Error(`Placeholder: ${e.meta.id}`);
    if (e.kind === "lesson") {
      if (!modules.some((m) => m.id === e.meta.moduleId))
        throw new Error(`Unknown module: ${e.meta.moduleId}`);
      for (const qid of e.meta.requiredKnowledgeChecks)
        if (
          !questions.some(
            (q) => q.id === qid && q.lessonId === e.meta.id && q.required,
          )
        )
          throw new Error(`Missing required question: ${qid}`);
      for (const slug of e.meta.documentation)
        if (
          !articles.some(
            (a) =>
              a.meta.slug === slug &&
              (e.meta.status !== "PUBLISHED" || a.meta.status === "PUBLISHED"),
          )
        )
          throw new Error(`Invalid documentation: ${slug}`);
      for (const id of e.meta.prerequisites)
        if (
          e.meta.status === "PUBLISHED" &&
          !lessons.some(
            (l) => l.meta.id === id && l.meta.status === "PUBLISHED",
          )
        )
          throw new Error(`Unpublished prerequisite: ${id}`);
      if (e.meta.status === "PUBLISHED")
        for (const section of [
          "Understanding",
          "Worked example",
          "Correctness",
          "Complexity",
          "Common mistakes",
          "Practice",
          "Summary",
        ])
          if (!e.headings.some((h) => h.title === section))
            throw new Error(`Missing ${section}: ${e.meta.id}`);
    } else
      for (const id of e.meta.relatedLessons)
        if (!lessons.some((l) => l.meta.id === id))
          throw new Error(`Unknown related lesson: ${id}`);
    for (const match of e.body.matchAll(/\]\((\/(?:learn|docs)\/[^)]+)\)/g)) {
      const [path, anchor] = match[1].split("#");
      if (!paths.has(path)) throw new Error(`Broken content link: ${path}`);
      if (
        anchor &&
        !entries
          .find((x) => contentPath(x) === path)
          ?.headings.some((h) => h.id === anchor)
      )
        throw new Error(`Broken heading: ${anchor}`);
    }
  }
  for (const q of questions) {
    if (!lessons.some((l) => l.meta.id === q.lessonId))
      throw new Error(`Question without lesson: ${q.id}`);
    unique(
      q.options.map((o) => o.id),
      "option ID",
    );
    if (q.options.length) {
      const answers = Array.isArray(q.answer) ? q.answer : [String(q.answer)];
      if (answers.some((a) => !q.options.some((o) => o.id === a)))
        throw new Error(`Invalid answer: ${q.id}`);
    }
  }
}
export function contentPath(
  e:
    | Omit<Extract<Entry, { kind: "lesson" }>, "body">
    | Omit<Extract<Entry, { kind: "article" }>, "body">,
) {
  return e.kind === "article"
    ? `/docs/${e.meta.slug}`
    : `/learn/${modules.find((m) => m.id === e.meta.moduleId)?.slug}/${e.meta.slug}`;
}

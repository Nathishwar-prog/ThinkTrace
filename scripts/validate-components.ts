import JSON5 from "json5";
import { z } from "zod";
type Node = {
  type: string;
  name?: string;
  attributes?: {
    type: string;
    name?: string;
    value?: string | { value: string } | null;
  }[];
  children?: Node[];
};
const strings = z.array(z.string());
const panel = z.object({ title: z.string().optional() }).strict();
const specs: Record<string, z.ZodType> = {
  LearningObjectives: z.object({ items: strings }).strict(),
  KeyTakeaways: z.object({ items: strings }).strict(),
  StepByStep: z.object({ items: strings }).strict(),
  DecisionSteps: z.object({ items: strings }).strict(),
  ConceptDefinition: panel,
  PracticeTask: panel,
  CompareApproaches: panel,
  RealWorldExample: panel,
  PatternRecognition: panel,
  RevealSolution: panel,
  Callout: z
    .object({
      kind: z
        .enum(["note", "tip", "important", "warning", "common-mistake"])
        .optional(),
      title: z.string().optional(),
    })
    .strict(),
  CodeExample: z.object({ id: z.string().regex(/^[a-z0-9-]+$/) }).strict(),
  ProgressiveHint: z.object({ hints: strings.min(1).max(5) }).strict(),
  Demo: z
    .object({
      kind: z.enum([
        "index",
        "traversal",
        "frequency",
        "complexity",
        "pointers",
        "window",
      ]),
    })
    .strict(),
  ArrayDiagram: z
    .object({
      values: z.array(z.number()),
      active: z.array(z.number()).optional(),
    })
    .strict(),
  MemoryDiagram: z.object({ values: z.array(z.number()) }).strict(),
  DryRunTable: z.object({ columns: strings, rows: z.array(strings) }).strict(),
  TraceTable: z.object({ columns: strings, rows: z.array(strings) }).strict(),
  ComplexityTable: z.object({ rows: z.array(strings) }).strict(),
  ComplexityComparison: z.object({}).strict(),
  RelatedConcepts: z
    .object({
      links: z.array(
        z.object({ href: z.string().startsWith("/"), title: z.string() }),
      ),
    })
    .strict(),
  KnowledgeCheck: z.object({ id: z.string() }).strict(),
  PredictOutput: z.object({ id: z.string() }).strict(),
};
export default function validateComponents() {
  return (tree: Node) => {
    function visit(node: Node) {
      if (
        node.type === "mdxJsxFlowElement" ||
        node.type === "mdxJsxTextElement"
      ) {
        const name = node.name;
        if (name && /^[A-Z]/.test(name)) {
          const schema = specs[name];
          if (!schema)
            throw new Error(`Unregistered educational component: ${name}`);
          const props: Record<string, unknown> = {};
          for (const a of node.attributes ?? []) {
            if (a.type !== "mdxJsxAttribute" || !a.name)
              throw new Error(
                "Spread props are not permitted in educational content",
              );
            props[a.name] =
              typeof a.value === "object" && a.value
                ? JSON5.parse(a.value.value)
                : (a.value ?? true);
          }
          schema.parse(props);
          if (
            (name === "DryRunTable" || name === "TraceTable") &&
            (props.rows as string[][]).some(
              (r) => r.length !== (props.columns as string[]).length,
            )
          )
            throw new Error("Trace row width mismatch");
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}

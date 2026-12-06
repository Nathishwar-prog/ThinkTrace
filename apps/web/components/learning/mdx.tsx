import { KnowledgeCheck as QuestionWidget } from "./actions";
import { questions } from "@/lib/server/content";
import { safeQuestion } from "@thinktrace/content-engine";
import type { ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import examples from "@/generated/examples.json";
import {
  CodeTabs,
  ProgressiveHint,
  RevealSolution,
  ArrayDiagram,
  Demo,
  DryRunTable,
} from "./educational";
const Panel = ({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) => (
  <section className="teaching-panel">
    {title && <h3>{title}</h3>}
    {children}
  </section>
);
const Items = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);
const Question = ({ id }: { id: string }) => {
  const q = questions.find((q) => q.id === id);
  if (!q) throw new Error(`Unknown question: ${id}`);
  return <QuestionWidget question={safeQuestion(q)} />;
};
export const mdxComponents: MDXComponents = {
  h2: ({ id, children }) => (
    <h2 id={id}>
      {children}
      <a className="heading-link" href={`#${id}`} aria-label={`Link to ${id}`}>
        #
      </a>
    </h2>
  ),
  KnowledgeCheck: Question,
  PredictOutput: Question,
  LearningObjectives: ({ items }: { items: string[] }) => (
    <Panel title="Learning objectives">
      <Items items={items} />
    </Panel>
  ),
  ConceptDefinition: Panel,
  Callout: ({
    kind = "note",
    title,
    children,
  }: {
    kind?: string;
    title?: string;
    children: ReactNode;
  }) => (
    <aside className={`callout callout-${kind}`}>
      <strong>{title ?? kind}</strong>
      {children}
    </aside>
  ),
  CodeTabs,
  CodeExample: ({ id }: { id: string }) => {
    const variants = examples[id as keyof typeof examples];
    if (!variants) throw new Error(`Unknown code example: ${id}`);
    return <CodeTabs variants={variants} />;
  },
  ComplexityTable: ({ rows }: { rows: string[][] }) => (
    <table>
      <thead>
        <tr>
          <th>Operation</th>
          <th>Time</th>
          <th>Auxiliary space</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  ComplexityComparison: () => <Demo kind="complexity" />,
  StepByStep: ({ items }: { items: string[] }) => (
    <ol className="reasoning-steps">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ol>
  ),
  DryRunTable,
  TraceTable: DryRunTable,
  ArrayDiagram,
  MemoryDiagram: ({ values }: { values: number[] }) => (
    <Panel title="Simplified cell model — runtime representations differ">
      <ArrayDiagram values={values} />
    </Panel>
  ),
  RevealSolution,
  ProgressiveHint,
  CompareApproaches: Panel,
  PracticeTask: Panel,
  KeyTakeaways: ({ items }: { items: string[] }) => (
    <Panel title="Key takeaways">
      <Items items={items} />
    </Panel>
  ),
  RealWorldExample: Panel,
  PatternRecognition: Panel,
  DecisionSteps: ({ items }: { items: string[] }) => (
    <ol>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ol>
  ),
  RelatedConcepts: ({
    links,
  }: {
    links: { href: string; title: string }[];
  }) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.title}</a>
        </li>
      ))}
    </ul>
  ),
  Demo,
};

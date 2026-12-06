# Educational components

Components share the existing semantic tokens, keyboard controls and reduced-motion behavior. The server registry is `apps/web/components/learning/mdx.tsx`; interactive controls are in `educational.tsx` and `actions.tsx`.

| Component                                                             | Props and purpose                                                                                                                       |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| LearningObjectives, KeyTakeaways                                      | `items: string[]`; semantic lists of goals or conclusions                                                                               |
| ConceptDefinition                                                     | optional `title`, children; definition panel                                                                                            |
| Callout                                                               | `kind` note/tip/important/warning/common-mistake, optional title, children; text-labeled guidance                                       |
| CodeExample                                                           | stable `id`; server-highlighted four-language fixture                                                                                   |
| CodeTabs                                                              | internal `variants` map of source and trusted highlighted HTML; language selection, copy feedback, wrapping, expansion and line numbers |
| ComplexityTable                                                       | `rows: string[][]`; operation/time/space table                                                                                          |
| ComplexityComparison                                                  | theoretical growth explorer, clearly not runtime measurement                                                                            |
| StepByStep, DecisionSteps                                             | `items: string[]`; ordered reasoning                                                                                                    |
| DryRunTable, TraceTable                                               | `columns: string[]`, `rows: string[][]`; reveal rows with buttons, reset, keyboard support                                              |
| ArrayDiagram                                                          | `values: number[]`, optional active index list; values, indices and text labels                                                         |
| MemoryDiagram                                                         | values; explicitly simplified cell model                                                                                                |
| KnowledgeCheck, PredictOutput                                         | stable question `id`; safe presentation DTO, server evaluation                                                                          |
| RevealSolution                                                        | optional title, children; native keyboard-accessible details disclosure                                                                 |
| ProgressiveHint                                                       | up to five hint strings; reveal one at a time                                                                                           |
| CompareApproaches, PracticeTask, RealWorldExample, PatternRecognition | optional title and children; reusable instructional panels                                                                              |
| RelatedConcepts                                                       | links with internal href/title                                                                                                          |
| Demo                                                                  | kind index/traversal/frequency/complexity/pointers/window; bounded deterministic input-driven state                                     |

Example:

```mdx
<Demo kind="window" />
<ProgressiveHint
  hints={[
    "Identify overlapping values.",
    "Remove the outgoing value before adding the incoming one.",
  ]}
/>
<CodeExample id="fixed-window" />
```

All actions work without animation. State is described in text, not color alone. Demonstrations validate small inputs and never evaluate code. Code defaults to the learner's primary language inside a lesson provider; changing tabs does not alter permanent preferences. Clipboard failures preserve selectable source. Heading anchors are stable and linkable.

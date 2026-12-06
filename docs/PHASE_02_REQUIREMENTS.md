# THINKTRACE — PHASE 02: COMPLETE COURSE AND DOCUMENTATION ENGINE

## 1. Role and responsibilities

Act as a senior full-stack software architect, Next.js specialist, TypeScript engineer, database architect, Data Structures and Algorithms expert, computer science educator, technical documentation specialist, instructional designer, UI/UX engineer, and software quality assurance engineer.

You are responsible for implementing Phase 2 of ThinkTrace, a professional interactive DSA learning and problem-solving platform.

Your task is to build the actual educational foundation of ThinkTrace.

Do not merely generate a plan, scaffold, demonstration, sample lesson, or static documentation website.

Implement the complete course engine, educational content architecture, reusable lesson components, documentation system, interactive exercises, knowledge checks, bookmarks, learning progress, search functionality, database integration, and automated tests.

The application must teach users how to understand concepts, think logically, recognize patterns, approach problems, implement algorithms, and analyze solutions.

Educational correctness is just as important as software correctness.

---

## 2. Existing project context

Product name: ThinkTrace.

Tagline: Learn the logic. Trace the thinking. Master the solution.

Supported programming languages:

- Java.
- Python.
- C++.
- JavaScript.

Supported themes:

- Light.
- Dark.
- System preference.

Existing approved architecture:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Shadcn UI.
- Lucide React.
- Motion for React.
- Turborepo.
- pnpm.
- Neon PostgreSQL.
- Drizzle ORM.
- Better Auth.
- Zod.
- Vitest.
- Playwright.

Phase 1 was responsible for:

- Application architecture.
- Authentication.
- Database configuration.
- User onboarding.
- Learner dashboard.
- Application navigation.
- Curriculum roadmap.
- Profile and settings.
- Admin foundation.
- Design system.
- Security and testing.

Do not unnecessarily replace or redesign working Phase 1 functionality.

Phase 2 must integrate seamlessly with the existing application.

---

## 3. Mandatory pre-implementation audit

Before writing new features:

1. Inspect the complete repository.
2. Read AGENTS.md.
3. Read README.md.
4. Read docs/PRD.md.
5. Read docs/ARCHITECTURE.md.
6. Read docs/CURRICULUM.md.
7. Read docs/DATABASE.md.
8. Read docs/DESIGN_SYSTEM.md.
9. Read docs/PHASE_01_REPORT.md.
10. Read docs/PHASE_01_CHECKLIST.md.
11. Review existing routes, services, components, schemas, and authentication helpers.
12. Inspect the current Git status.
13. Review existing database migrations.
14. Check the actual package versions.
15. Run available Phase 1 verification commands.

Do not assume Phase 1 is complete simply because Phase 2 has been requested.

Identify:

- Missing Phase 1 dependencies.
- Broken authentication or authorization.
- Database integration issues.
- Missing curriculum metadata.
- Incomplete navigation.
- Existing test failures.
- Architectural conflicts.

Fix prerequisite defects necessary for Phase 2 without introducing unrelated changes.

If external infrastructure is unavailable, implement and verify all independent functionality, use local test services where practical, and document the exact blocker.

Create docs/PHASE_02_CHECKLIST.md before beginning implementation.

---

## 4. Phase 2 objectives

Build a reusable educational content system capable of supporting:

- Hundreds of structured DSA lessons.
- Multiple curriculum levels.
- Multiple course modules.
- Lesson prerequisites.
- Interactive explanations.
- Multiple programming languages.
- Programming examples.
- Algorithm pseudocode.
- Mathematical expressions.
- Complexity analysis.
- Knowledge checks.
- Predict-the-output exercises.
- Dry-run exercises.
- Problem-solving worksheets.
- Lesson bookmarks.
- Personal lesson notes.
- Learning progress.
- Documentation search.
- Content versioning.
- Future algorithm visualization integration.
- Future code editor integration.
- Future AI mentor integration.

Do not hardcode every lesson as a separate manually designed application page.

Build reusable content rendering infrastructure.

New lessons should be introduced primarily by adding validated educational content and metadata, rather than rewriting application logic.

---

## 5. Phase 2 scope

### Required deliverables

1. Curriculum content architecture.
2. Course engine.
3. Module and lesson registry.
4. MDX rendering system.
5. Lesson navigation.
6. Interactive educational components.
7. Multilingual code examples.
8. Syntax highlighting.
9. Mathematical equation rendering.
10. Documentation engine.
11. Documentation navigation.
12. Full-text content search.
13. Lesson table of contents.
14. Knowledge checks.
15. Quiz evaluation.
16. Output prediction exercises.
17. Dry-run exercises.
18. Lesson completion rules.
19. Database-backed learning progress.
20. Continue Learning functionality.
21. Bookmarks.
22. Lesson notes.
23. Recommended next lessons.
24. Dashboard integration.
25. Roadmap integration.
26. Content publishing validation.
27. At least 44 complete educational lessons.
28. At least 22 technical documentation articles.
29. At least 100 unique interactive knowledge checks.
30. Administration content overview.
31. Accessibility and responsive layouts.
32. Automated testing.
33. Developer and content-author documentation.
34. Final implementation report.

### Explicit exclusions

Do not implement:

- Full algorithm visualization engine.
- Arbitrary user-code execution.
- Monaco Editor.
- Judge0.
- Full coding problem submission platform.
- Hidden coding test cases.
- Advanced problem-solving training engine.
- AI mentor.
- LLM integration.
- Mastery scoring.
- Spaced repetition algorithms.
- Competitive programming contests.
- Payments.
- Social learning features.
- Full browser-based content management system.

These belong to later phases.

Small deterministic educational demonstrations are permitted.

Never execute arbitrary learner-provided Java, Python, C++, or JavaScript code during Phase 2.

---

## 6. Educational philosophy

The platform must teach users to think rather than memorize.

Every major concept should follow this learning cycle:

1. Understand the concept.
2. Visualize how it works.
3. Identify where it applies.
4. Think through a problem.
5. Construct an algorithm.
6. Implement the solution.
7. Analyze correctness.
8. Analyze complexity.
9. Identify common mistakes.
10. Practice independently.
11. Reflect and revise.

Follow a progression of:

- Worked examples.
- Partially guided exercises.
- Independent conceptual exercises.

Do not immediately reveal complete solutions before the learner has an opportunity to think.

Use progressive explanations and optional hints.

Explain why an algorithm works, not only how it works.

Where appropriate, teach invariants, termination conditions, assumptions, correctness arguments, and trade-offs.

Do not confuse reading a lesson with mastering a skill.

Lesson completion during Phase 2 represents completion of learning activities and knowledge checks, not verified independent coding mastery.

---

## 7. Technology additions

Preserve the Phase 1 technology stack.

Add only the dependencies necessary for Phase 2.

Recommended technologies:

| Requirement              | Technology                                            |
| ------------------------ | ----------------------------------------------------- |
| Interactive content      | MDX                                                   |
| Markdown parsing         | Remark                                                |
| GitHub-flavored Markdown | remark-gfm                                            |
| Heading anchors          | rehype-slug or equivalent                             |
| Code highlighting        | Shiki or a compatible rehype integration              |
| Mathematical expressions | remark-math                                           |
| Mathematical rendering   | rehype-katex                                          |
| Search                   | MiniSearch or an equivalent lightweight search engine |
| Runtime validation       | Zod                                                   |
| Educational animations   | Motion for React                                      |
| Database                 | Existing PostgreSQL and Drizzle                       |
| Testing                  | Existing Vitest and Playwright                        |

Use the current installed Next.js version and compatible dependencies.

Prefer official local MDX integration through @next/mdx where appropriate.

If using @next/mdx with App Router, configure mdx-components.tsx correctly.

Do not introduce an unnecessary CMS, Elasticsearch cluster, vector database, or external search service.

Verify official documentation before implementing library-specific APIs.

Official references:

- https://nextjs.org/docs/app/guides/mdx
- https://mdxjs.com/docs/
- https://shiki.style/
- https://katex.org/docs/
- https://orm.drizzle.team/docs
- https://motion.dev/docs/react

Document the actual dependencies installed and why they were selected.

---

## 8. Architecture

Build a content-driven modular architecture.

Content flow:

Trusted repository content
→ Content metadata validation
→ Content registry
→ Build-time compilation
→ Lesson/documentation rendering
→ Interactive educational components
→ Authenticated application services
→ PostgreSQL learning progress.

Separate the following responsibilities:

### Content layer

Responsible for:

- Educational source files.
- Lesson metadata.
- Documentation metadata.
- Code examples.
- Knowledge check definitions.
- Module definitions.
- Content relationships.

### Content engine

Responsible for:

- Discovering content.
- Validating metadata.
- Resolving content identifiers.
- Building content manifests.
- Generating search indexes.
- Resolving prerequisites.
- Computing navigation.
- Checking publication eligibility.

### Presentation layer

Responsible for:

- Course pages.
- Lesson layouts.
- Documentation pages.
- Code blocks.
- Educational components.
- Search interfaces.
- Progress indicators.

### Learning service layer

Responsible for:

- Lesson progress.
- Knowledge check evaluation.
- Completion validation.
- Bookmarks.
- Lesson notes.
- Recommended next lessons.

### Persistence layer

Responsible for:

- Drizzle schemas.
- Migrations.
- Data access.
- Database transactions.
- User ownership enforcement.

Use server-rendered content where practical.

Use Client Components only for features requiring browser interactivity.

---

## 9. Recommended repository structure

Extend the existing repository rather than replacing its working structure.

```text
thinktrace/
├── apps/
│   └── web/
│       ├── app/
│       │   ├── (learning)/
│       │   │   ├── learn/
│       │   │   │   ├── page.tsx
│       │   │   │   └── [moduleSlug]/
│       │   │   │       ├── page.tsx
│       │   │   │       └── [lessonSlug]/
│       │   │   │           └── page.tsx
│       │   │   ├── docs/
│       │   │   │   ├── page.tsx
│       │   │   │   └── [...slug]/
│       │   │   │       └── page.tsx
│       │   │   ├── bookmarks/
│       │   │   ├── notes/
│       │   │   └── dashboard/
│       │   ├── api/
│       │   │   ├── learning/
│       │   │   ├── search/
│       │   │   ├── bookmarks/
│       │   │   └── notes/
│       │   └── admin/
│       │       └── content/
│       ├── components/
│       │   ├── learning/
│       │   ├── documentation/
│       │   ├── educational/
│       │   ├── code/
│       │   └── search/
│       ├── features/
│       │   ├── courses/
│       │   ├── lessons/
│       │   ├── documentation/
│       │   ├── progress/
│       │   ├── knowledge-checks/
│       │   ├── bookmarks/
│       │   └── notes/
│       └── mdx-components.tsx
├── packages/
│   ├── curriculum/
│   ├── content-engine/
│   ├── database/
│   ├── ui/
│   ├── auth/
│   └── shared/
├── content/
│   ├── courses/
│   ├── documentation/
│   ├── examples/
│   └── knowledge-checks/
├── scripts/
│   ├── validate-content.ts
│   ├── generate-content-manifest.ts
│   └── sync-content.ts
└── docs/
```

Adapt this structure to the existing conventions.

Do not create packages that contain no meaningful functionality.

Ensure the chosen MDX compilation approach can resolve shared content correctly in both local development and the production build.

Avoid unsupported dynamic imports based on arbitrary user-supplied file paths.

Use a generated or explicit content import registry.

---

## 10. Content source of truth

Use trusted, version-controlled repository content for Phase 2.

MDX files and structured metadata must be the canonical source of educational content.

PostgreSQL should store:

- Content identifiers.
- Published content metadata.
- Content versions.
- Relationships required for database operations.
- Learner progress.
- Exercise attempts.
- Bookmarks.
- Personal notes.

Avoid storing duplicate editable copies of complete MDX lesson text in both PostgreSQL and the repository.

Create a deterministic content synchronization process.

Content synchronization must:

1. Read validated metadata.
2. Match content by stable identifiers.
3. Insert new content.
4. Update existing metadata.
5. Preserve learner progress.
6. Update content revisions.
7. Detect removed content.
8. Archive retired content rather than destructively deleting related progress.

Never silently delete learner records because a content file was renamed.

---

## 11. Lesson metadata specification

Define a strongly typed lesson metadata schema.

Example:

```yaml
id: arrays-traversal
slug: array-traversal
moduleId: arrays
title: Array Traversal
description: Learn how to systematically visit array elements.
order: 3
difficulty: beginner
estimatedMinutes: 25
version: 1
status: published

prerequisites:
  - arrays-introduction
  - arrays-memory-layout

objectives:
  - Understand array traversal.
  - Implement forward and backward traversal.
  - Analyze traversal complexity.

languages:
  - java
  - python
  - cpp
  - javascript

tags:
  - arrays
  - traversal
  - iteration

requiredKnowledgeChecks:
  - arrays-traversal-01
  - arrays-traversal-02

documentation:
  - arrays/overview
  - complexity/time-complexity
```

Use stable IDs independent of display titles.

Require:

- Unique lesson IDs.
- Unique slugs within modules.
- Valid module references.
- Valid prerequisite references.
- Positive estimated learning durations.
- Valid content versions.
- Valid publication statuses.
- Valid knowledge check references.
- Valid documentation references.
- Deterministic lesson ordering.

Prevent prerequisite cycles.

Validate metadata at build time and in CI.

Fail content validation when mandatory metadata is missing.

---

## 12. Documentation metadata specification

Define a separate documentation schema.

Example:

```yaml
id: docs-arrays-overview
slug: arrays/overview
title: Arrays
description: A technical reference for array operations.
category: data-structures
order: 1
difficulty: beginner
status: published
version: 1

relatedLessons:
  - arrays-introduction
  - arrays-memory-layout
  - arrays-traversal

tags:
  - arrays
  - indexing
  - contiguous-memory
```

Documentation should function as an independent technical reference.

It must not simply duplicate the course lessons word for word.

Documentation emphasizes:

- Definitions.
- Properties.
- API-style usage.
- Syntax.
- Complexity.
- Implementation references.
- Quick comparisons.
- Common pitfalls.
- Related concepts.

Courses emphasize progressive teaching.

---

## 13. Content publishing lifecycle

Support these content states:

- DRAFT.
- REVIEW.
- PUBLISHED.
- ARCHIVED.

Map these states consistently to the existing curriculum module release statuses.

Only published content may appear in learner navigation, learner search, and ordinary lesson routes.

Draft content must not be exposed through direct URLs, generated search indexes, public client bundles, or ordinary learner APIs.

For Phase 2, unpublished source content can remain excluded from the production content registry.

An admin preview should be introduced only if its server-side authorization and content isolation are implemented correctly.

A module should be marked available only when its required published lessons are complete and navigable.

Do not publish placeholder lessons.

Do not mark the remaining planned curriculum modules as available.

---

## 14. Course engine

Implement the main course experience at /learn.

### Course home page

Display:

- Current learning path.
- Recommended starting point.
- Continue Learning.
- Available modules.
- Planned modules.
- Module difficulty.
- Estimated learning duration.
- Lesson count.
- User progress.
- Learning objectives.
- Relevant prerequisites.

Include filters:

- Curriculum level.
- Difficulty.
- Availability.
- Completion status.
- Search.

Users should be able to explore topics independently.

Do not impose unnecessary linear restrictions.

Provide prerequisite recommendations rather than artificial locks unless a specific learning activity genuinely requires prior completion.

### Module page

Route:

/learn/[moduleSlug]

Required sections:

1. Module title.
2. Module description.
3. Learning outcomes.
4. Estimated study duration.
5. Prerequisites.
6. Module progress.
7. Ordered lesson list.
8. Difficulty indicators.
9. Related documentation.
10. Recommended next module.
11. Start Learning or Resume Learning action.

### Lesson page

Route:

/learn/[moduleSlug]/[lessonSlug]

Render the full lesson from the validated content registry.

Handle invalid, unpublished, archived, or mismatched routes correctly.

Do not display lessons under incorrect module URLs.

---

## 15. Professional lesson workspace

Build a focused educational workspace inspired by high-quality developer documentation and technical learning environments.

### Desktop layout

Use a three-column structure when sufficient screen space is available.

Left column:

- Course navigation.
- Module selector.
- Ordered lessons.
- Completed lesson indicators.
- Current lesson highlighting.
- Module progress.
- Collapsible sections.

Center column:

- Breadcrumb.
- Lesson title.
- Description.
- Learning objectives.
- Main educational content.
- Interactive educational components.
- Code examples.
- Knowledge checks.
- Lesson completion action.
- Previous and next lesson navigation.

Right column:

- On this page table of contents.
- Reading progress.
- Related documentation.
- Bookmark action.
- Optional note-taking panel or trigger.

Recommended widths:

- Lesson navigation: approximately 240–280px.
- Reading column: flexible, with a comfortable maximum reading width.
- Table of contents: approximately 200–240px.

Adapt to the existing application shell.

Avoid displaying redundant application navigation and lesson navigation in a way that compresses the reading area.

### Tablet layout

- Collapsible lesson navigation.
- Optional table-of-contents drawer.
- Full-width readable lesson content.

### Mobile layout

- Single-column lesson content.
- Module navigation drawer.
- Table-of-contents sheet.
- Horizontally scrollable code blocks.
- Accessible previous and next lesson controls.
- Responsive educational diagrams.

Do not hide essential content on mobile.

### Reading experience

Include:

- Stable heading anchors.
- Active heading highlighting.
- Smooth scrolling where appropriate.
- Scroll restoration.
- Reading progress indicator.
- Focus mode.
- Keyboard navigation.
- Adjustable reading font size if implemented consistently.
- Bookmark action.
- Notes action.
- Copyable heading links.

Reading progress must remain distinct from actual lesson completion.

Scrolling to the bottom must not automatically mark the lesson complete.

---

## 16. Standard lesson instructional structure

Every complete lesson should contain the following sections where relevant.

### 1. Introduction

Explain the concept in clear, beginner-friendly language.

### 2. Learning objectives

State what the learner will understand or be able to do.

### 3. Motivation

Explain the problem that the concept solves and why it matters.

### 4. Prerequisite knowledge

Link to relevant existing lessons or identify future learning prerequisites honestly.

### 5. Conceptual explanation

Provide a technically correct explanation.

### 6. Internal working

Explain memory, state, data movement, control flow, or algorithm behavior.

### 7. Visual representation

Use an appropriate diagram, table, or small interactive teaching component.

### 8. Real-world application

Explain practical software engineering use cases.

### 9. Algorithm or procedure

Explain the implementation logic in clear steps.

### 10. Pseudocode

Provide language-independent reasoning.

### 11. Programming implementation

Include Java, Python, C++, and JavaScript for algorithmic examples where relevant.

### 12. Dry run

Trace actual variable values and intermediate states.

### 13. Correctness explanation

Explain why the algorithm works.

Introduce invariants or proof ideas at an appropriate difficulty.

### 14. Complexity analysis

Explain time complexity and auxiliary space complexity.

Distinguish best, average, worst, expected, and amortized cases where applicable.

### 15. When to use

Explain the situations where this technique is appropriate.

### 16. When not to use

Explain assumptions, limitations, and alternative approaches.

### 17. Common mistakes

Include realistic learner errors and explanations.

### 18. Guided problem-solving

Present a representative problem and guide the learner through its reasoning.

### 19. Independent practice

Provide an exercise that the learner can attempt without immediately seeing the answer.

### 20. Knowledge checks

Include interactive conceptual questions, output predictions, or trace exercises.

### 21. Summary

Provide key takeaways.

### 22. Further reading

Link to relevant documentation and subsequent lessons.

Not every foundational theory lesson requires algorithm code in all four languages.

Apply the structure meaningfully rather than generating artificial sections.

Every lesson must be substantive, original, technically correct, and useful.

---

## 17. Teach problem-solving inside every relevant lesson

Introduce a consistent eight-stage reasoning framework.

### Stage 1: Understand the problem

Identify:

- Inputs.
- Outputs.
- Constraints.
- Assumptions.
- Expected behavior.

### Stage 2: Explore examples

Create and manually analyze representative examples.

### Stage 3: Identify edge cases

Consider:

- Empty input.
- Single element.
- Duplicate values.
- Negative numbers.
- Already sorted data.
- Reverse-sorted data.
- Boundary values.

Include only edge cases relevant to the problem.

### Stage 4: Construct a simple solution

Develop a correct straightforward approach first.

### Stage 5: Recognize optimization opportunities

Identify repeated operations, redundant computation, or inefficient data access.

### Stage 6: Select an appropriate pattern

Explain why a particular data structure or algorithm is suitable.

### Stage 7: Implement and analyze

Construct pseudocode, implementation, correctness reasoning, and complexity analysis.

### Stage 8: Reflect

Explain how the learned technique transfers to a different problem.

The complete guided problem-solving platform belongs to Phase 5.

Phase 2 should establish the educational methodology through lesson-level explanations and exercises.

---

## 18. Reusable educational component library

Implement a reusable, accessible educational component system.

Register supported components in the MDX renderer.

### Component 1: LearningObjectives

Displays structured learning outcomes.

### Component 2: ConceptDefinition

Highlights the formal definition and its beginner-friendly explanation.

### Component 3: Callout

Supports:

- Note.
- Tip.
- Important.
- Warning.
- Common mistake.

### Component 4: CodeTabs

Displays implementations in:

- Java.
- Python.
- C++.
- JavaScript.
- Pseudocode where relevant.

### Component 5: ComplexityTable

Displays best, average, and worst-case time complexity where meaningful, along with auxiliary space.

### Component 6: ComplexityComparison

Compares the theoretical growth of two or more algorithms.

### Component 7: StepByStep

Displays ordered algorithm reasoning.

### Component 8: DryRunTable

Displays iteration-by-iteration values and state changes.

### Component 9: ArrayDiagram

Displays array values, indices, highlighted positions, and optional pointer labels.

### Component 10: MemoryDiagram

Displays conceptual memory cells, references, or allocation models.

Clearly distinguish actual language/runtime memory behavior from simplified educational representations.

### Component 11: TraceTable

Displays variables, conditions, and intermediate execution states.

### Component 12: KnowledgeCheck

Displays validated interactive questions.

### Component 13: PredictOutput

Asks the learner to predict the result of a verified code example.

### Component 14: RevealSolution

Allows the learner to reveal a solution deliberately.

### Component 15: ProgressiveHint

Displays hints one at a time.

### Component 16: CompareApproaches

Compares brute force and optimized solutions.

### Component 17: PracticeTask

Displays an independent exercise.

### Component 18: KeyTakeaways

Displays lesson summary points.

### Component 19: RealWorldExample

Presents practical engineering applications.

### Component 20: PatternRecognition

Explains recognition signals, assumptions, and common algorithm-selection mistakes.

### Component 21: DecisionSteps

Displays decision flow using accessible structured diagrams.

### Component 22: RelatedConcepts

Displays valid internal links to related lessons and documentation.

Implement components using existing design tokens and shared UI primitives.

Do not introduce a separate inconsistent educational theme.

Each component must support light and dark modes.

Document component properties and usage examples.

Build tests for important interactive behavior.

---

## 19. Lightweight educational interactivity

Phase 2 should not consist exclusively of static reading.

Implement small input-driven teaching demonstrations where relevant.

Examples:

### Array index explorer

- Display array values and indices.
- Allow the learner to select an index.
- Highlight the selected value.
- Explain valid and invalid index positions.

### Array traversal demonstration

- Display elements.
- Move the current index.
- Show the current value.
- Display operation count.
- Support previous, next, and reset.

### Frequency counter

- Accept a validated small array or string.
- Display values processed so far.
- Update a frequency table.
- Explain how repeated values are counted.

### Complexity growth explorer

- Allow controlled changes to input size.
- Compare representative growth functions.
- Explain that theoretical operation counts are not measured execution time.

### Two-pointer demonstration

- Display sorted input.
- Show left and right pointers.
- Explain each comparison.
- Generate steps from actual input.

### Sliding-window demonstration

- Highlight a fixed-size window.
- Show entering and leaving elements.
- Display window sums.
- Explain incremental updates.

These are lightweight lesson-level components.

Do not build a full reusable playback engine, arbitrary-code tracer, graph animation framework, or advanced simulation system yet.

Those features belong to Phase 3.

Use deterministic, tested reference implementations.

Do not use eval, Function constructors, unsafe script execution, or arbitrary learner code.

---

## 20. Professional code example system

Build a production-quality code documentation component.

### Required features

- Language tabs.
- Syntax highlighting.
- Line numbers.
- Copy-to-clipboard.
- Optional filename.
- Optional line highlighting.
- Code wrapping toggle.
- Horizontal scrolling.
- Expand and collapse long examples.
- Light and dark themes.
- Accessible controls.
- Clear copy feedback.

Use a suitable syntax-highlighting implementation such as Shiki.

Prefer build-time or server-side highlighting to avoid shipping unnecessary syntax grammar bundles to the browser.

The selected language should default to the user's primary programming language where available.

Allow the learner to change the language.

Synchronize the selected language across relevant lesson code blocks without unnecessarily rerendering the entire page.

Do not overwrite the user's permanent primary-language preference when they temporarily inspect another code example.

### Code quality requirements

Every provided code example must:

- Be syntactically correct.
- Use clear variable names.
- Match the explanation.
- Handle stated constraints.
- Avoid unnecessary complexity.
- Produce the documented output.
- Include relevant edge-case handling.
- State complexity accurately.
- Be appropriate for the selected language.

Where a code example is intentionally incomplete, label it as pseudocode, a function fragment, or starter code.

Do not present incomplete fragments as standalone executable programs.

### Cross-language accuracy

Teach meaningful language differences.

Examples:

- Java arrays are fixed-size, while ArrayList is resizable.
- C++ std::array and std::vector serve different purposes.
- Python lists store references to objects and are dynamically resizable.
- JavaScript arrays are dynamic and their internal representation depends on the engine.

Avoid describing all four languages as having identical array memory implementations.

---

## 21. Mathematical expression rendering

Provide support for inline and block mathematical expressions.

Use this for:

- Asymptotic complexity.
- Summations.
- Logarithms.
- Arithmetic series.
- Loop iteration counts.
- Algorithm comparisons.

Examples:

- O(1).
- O(log n).
- O(n).
- O(n log n).
- O(n²).
- O(2ⁿ).

Teach the mathematical reasoning behind algorithm growth.

Example:

The number of unique pairs among n elements is n(n−1)/2.

Explain why this leads to quadratic growth for algorithms that inspect every pair.

Ensure equations render correctly in light and dark themes.

Provide accessible textual explanations for mathematical concepts.

---

## 22. Knowledge check system

Build a reusable, database-integrated knowledge check system.

### Supported question types

1. Single-choice question.
2. Multiple-selection question.
3. True or false.
4. Numeric answer.
5. Output prediction.
6. Trace-table question.
7. Arrange algorithm steps.
8. Complexity identification.
9. Pattern recognition.
10. Edge-case identification.

Support keyboard-accessible alternatives for ordering and selection activities.

Do not require drag-and-drop as the only interaction method.

### Question metadata

Example:

```json
{
  "id": "arrays-traversal-01",
  "lessonId": "arrays-traversal",
  "type": "single-choice",
  "prompt": "What is the time complexity of visiting every array element once?",
  "options": [
    { "id": "a", "text": "O(1)" },
    { "id": "b", "text": "O(log n)" },
    { "id": "c", "text": "O(n)" },
    { "id": "d", "text": "O(n²)" }
  ],
  "correctOptionIds": ["c"],
  "explanation": "Each of the n elements is visited exactly once.",
  "difficulty": "beginner",
  "required": true,
  "version": 1
}
```

The complete answer definition must remain server-side for questions used to validate lesson completion.

Send only safe question presentation data to the client.

### User interaction

- Display the question.
- Allow a learner response.
- Validate the response.
- Display correct or incorrect feedback.
- Explain the reasoning after submission.
- Allow another attempt.
- Preserve attempt history.
- Distinguish assisted attempts where applicable.
- Show completion status.

For practice questions, immediate explanatory feedback is encouraged.

Do not claim these are proctored or secure examinations.

### Evaluation rules

- Use deterministic evaluation.
- Validate question identifiers.
- Validate lesson membership.
- Validate answer formats.
- Evaluate multi-select answers as sets.
- Normalize numeric answers according to documented rules.
- Use explicit tolerances when appropriate.
- Reject malformed input.
- Store question version with attempts.
- Prevent duplicate request processing where possible.

Do not use AI to evaluate Phase 2 knowledge checks.

---

## 23. Progressive hints and independent practice

Implement a reusable hint system for lesson-level exercises.

Suggested levels:

1. Directional hint.
2. Conceptual hint.
3. Algorithmic hint.
4. Pseudocode hint.
5. Full explanation.

Example: Find the maximum element of an array.

Directional hint:

Think about what information you need to remember while traversing the array.

Conceptual hint:

Maintain a variable containing the largest value encountered so far.

Algorithmic hint:

Initialize the maximum using a valid first element and compare each remaining element against it.

Pseudocode hint:

Traverse the remaining elements and update the maximum when a larger value is found.

Full explanation:

Show the implementation, correctness explanation, edge cases, and complexity.

Record relevant hint usage for future educational analytics if appropriate.

Do not present hint usage as a validated mastery metric.

Practice activities should clearly state that real user-code execution arrives in Phase 4.

Allow users to copy starter code and practice in their own environment.

Do not build a fake Run Code button.

---

## 24. Database schema additions

Inspect the existing Drizzle schema before creating tables.

Reuse existing curriculum and user progress structures where possible.

Do not duplicate authentication, user profile, or curriculum tables.

Use the following proposed entities, adapting them to existing naming conventions.

### Table: curriculum_lessons

Fields:

- id.
- stable_content_id.
- module_id.
- slug.
- title.
- description.
- display_order.
- difficulty.
- estimated_minutes.
- content_version.
- publication_status.
- content_hash.
- published_at.
- created_at.
- updated_at.

Constraints:

- Unique stable content identifier.
- Unique module and slug combination.
- Valid foreign key to curriculum module.
- Positive estimated duration.
- Valid publication status.

### Table: lesson_prerequisites

Fields:

- lesson_id.
- prerequisite_lesson_id.
- created_at.

Constraints:

- Composite uniqueness.
- No self-dependencies.
- Valid lesson references.

Validate the complete dependency graph in the content engine.

### Table: documentation_articles

Fields:

- id.
- stable_content_id.
- slug.
- title.
- description.
- category.
- display_order.
- content_version.
- publication_status.
- content_hash.
- created_at.
- updated_at.

### Table: lesson_progress

Fields:

- id.
- user_id.
- lesson_id.
- status.
- first_opened_at.
- last_accessed_at.
- completed_at.
- last_completed_version.
- created_at.
- updated_at.

Statuses:

- NOT_STARTED.
- IN_PROGRESS.
- COMPLETED.

Use a unique user and lesson constraint.

Absence of a progress row may represent NOT_STARTED.

### Table: lesson_reading_positions

Fields:

- id.
- user_id.
- lesson_id.
- heading_id.
- scroll_position.
- content_version.
- updated_at.

Validate reading position values.

Use throttled updates rather than persisting every scroll event.

### Table: knowledge_check_attempts

Fields:

- id.
- user_id.
- lesson_id.
- question_id.
- question_version.
- submitted_answer.
- is_correct.
- hint_count.
- client_request_id.
- attempted_at.

Use constrained JSONB for answer data.

Create an appropriate idempotency constraint.

Do not store arbitrary unrestricted client payloads.

### Table: bookmarks

Fields:

- id.
- user_id.
- lesson_id, nullable.
- documentation_article_id, nullable.
- created_at.

Require exactly one bookmark target.

Prevent duplicate bookmarks for the same user and target.

Use database constraints and appropriate indexes.

### Table: lesson_notes

Fields:

- id.
- user_id.
- lesson_id.
- title, optional.
- body.
- heading_id, optional.
- created_at.
- updated_at.

Treat notes as plain text or safely rendered limited Markdown.

Never compile user notes as MDX.

### Table: content_revisions

Fields:

- id.
- content_type.
- stable_content_id.
- version.
- content_hash.
- revision_type.
- created_at.

Use this table for traceable content synchronization and version management.

A content revision should not automatically remove existing learner progress.

### Database rules

- Use timezone-aware timestamps.
- Create appropriate indexes.
- Preserve existing Phase 1 data.
- Use migrations.
- Use transactions where required.
- Enforce ownership.
- Prevent duplicate progress records.
- Prevent duplicate bookmarks.
- Avoid unnecessary writes.
- Avoid destructive content synchronization.
- Do not apply migrations to production without authorization.

---

## 25. Learning progress engine

Implement database-backed progress tracking.

### Lesson start

When an authenticated learner explicitly starts or opens a published lesson through the learning interface:

- Create or update the relevant progress record.
- Set the lesson to IN_PROGRESS if it has not been completed.
- Update last-accessed metadata.
- Preserve existing completion.

Avoid unsafe state-changing behavior in ordinary GET requests.

Use an authenticated mutation where necessary.

### Reading progress

Track optional reading position separately from completion.

Use heading IDs or a normalized scroll position.

Restore a sensible previous reading location.

If content changes and the saved heading no longer exists, fall back gracefully.

### Lesson completion

A learner can complete a lesson when:

1. The lesson is published.
2. The learner explicitly requests completion.
3. All required current-version knowledge checks have been successfully completed.

Server-side logic must verify completion requirements.

Do not trust an arbitrary client-submitted completed status.

Do not require a minimum artificial reading duration.

Do not rely on scroll position as evidence of understanding.

Do not require a perfect first-attempt score.

Allow retrying required questions.

### Module completion

Calculate module progress using:

Completed published lessons / total required published lessons.

Do not include unpublished draft lessons in the denominator.

A module is completed when all its required published lessons are completed.

Handle modules with zero published lessons without division-by-zero errors.

### Content updates

Distinguish:

- Editorial correction.
- Minor content revision.
- Substantial learning objective change.

Preserve historical completion records.

If a substantial change requires review, indicate that updated material is available rather than silently deleting completion.

Document how the content version policy works.

### Concurrent updates

Handle:

- Multiple browser tabs.
- Duplicate completion requests.
- Repeated knowledge check submissions.
- Retried network requests.
- Stale UI state.

Ensure operations are idempotent where practical.

---

## 26. Continue Learning and recommendation system

Build a deterministic recommendation system.

This is not an AI recommendation engine.

Use the following priority order:

1. Most recently accessed incomplete available lesson.
2. Next incomplete lesson in the user's current module.
3. First suitable available module based on existing onboarding preferences.
4. First available foundational lesson.
5. Curriculum exploration when no content is available.

Display a brief explanation for the recommendation.

Examples:

- Continue where you left off.
- Complete your current Arrays module.
- Start with Complexity Analysis based on your beginner learning profile.

Do not claim these recommendations are based on AI or a validated skill assessment.

Respect completed lessons and publication status.

Do not recommend unavailable modules.

---

## 27. Dashboard integration

Replace Phase 1 learning placeholders with actual Phase 2 data.

### Dashboard metrics

Display:

- Lessons completed.
- Available lessons.
- Modules completed.
- Modules in progress.
- Recent learning activity.
- Current learning module.
- Continue Learning.
- Saved bookmarks.

Calculate all metrics from actual data.

### Overall course progress

Calculate against the published Phase 2 curriculum.

Clearly label the denominator.

Do not calculate a misleading percentage using all 40 planned modules as if they were currently available.

### Recent learning activity

Display genuine events:

- Lesson started.
- Knowledge check completed.
- Lesson completed.
- Module completed.
- Lesson bookmarked.

Avoid recording an event for every minor scroll or UI interaction.

### Future metrics

Keep these unavailable until the relevant phases:

- Problems solved through code execution.
- Algorithmic mastery.
- Revision due.
- AI mentor usage.
- Interview scores.

Never fabricate these values.

---

## 28. Roadmap integration

Connect the Phase 1 curriculum roadmap with the Phase 2 course engine.

Update:

- Module availability.
- Lesson counts.
- Learning duration.
- User progress.
- Completed module state.
- Start Learning links.
- Resume Learning links.
- Related prerequisites.

For published modules, route learners to the actual module page.

For planned modules, show a clear upcoming status.

The roadmap must continue displaying all 40 planned curriculum modules.

Do not delete the future curriculum simply because it has not been implemented.

Show available and upcoming content distinctly.

---

## 29. Documentation engine

Build the technical documentation experience at /docs.

The documentation experience should be comparable in clarity to professional framework documentation.

### Documentation home

Include:

- Search input.
- Documentation categories.
- Featured concepts.
- Recently viewed articles if implemented.
- Related course pathways.
- Quick links.

### Documentation categories

- Getting started.
- Computational thinking.
- Mathematical foundations.
- Complexity analysis.
- Data structures.
- Searching algorithms.
- Sorting algorithms.
- Problem-solving patterns.
- Programming language references.
- Debugging and common mistakes.

Only include categories with actual available documentation, or clearly label planned categories.

### Documentation article layout

Include:

- Left navigation tree.
- Breadcrumb.
- Article title.
- Description.
- Main documentation content.
- Syntax-highlighted code.
- Technical diagrams.
- Complexity tables.
- On this page navigation.
- Related lessons.
- Previous and next articles.
- Bookmark action.

### Documentation content requirements

Each article should explain:

- Definition.
- Core properties.
- Operations.
- Syntax or implementation where applicable.
- Time and space complexity.
- Practical usage.
- Limitations.
- Common mistakes.
- Related concepts.

Support stable URLs and heading anchors.

Make documentation useful for quick revision independently of course progression.

Do not mark lessons completed when a learner merely reads the related documentation.

---

## 30. Global content search

Extend the existing Phase 1 command palette into a real content search system.

### Searchable content

- Published modules.
- Published lessons.
- Documentation articles.
- Lesson headings.
- Documentation headings.
- Tags.
- Relevant descriptions.
- Selected indexed body text.
- Algorithm names.
- Problem-solving pattern names.

### Search features

- Instant results for a small local corpus or appropriately debounced server search.
- Case-insensitive matching.
- Prefix matching.
- Typo tolerance where appropriate.
- Relevance ranking.
- Highlighted search terms.
- Search result categories.
- Keyboard navigation.
- Ctrl+K or Cmd+K.
- Clear search.
- No-results state.
- Mobile search interface.

### Ranking priority

1. Exact title matches.
2. Exact algorithm or concept names.
3. Heading matches.
4. Tag matches.
5. Description matches.
6. Body-text matches.

### Search examples

Searching "binary search" should return the relevant algorithm documentation and lesson.

Searching "O(n)" should find relevant complexity content.

Searching "hash map" should return appropriate hashing lessons and documentation.

### Security and performance

Do not index:

- Draft content.
- Archived content.
- Private lesson notes.
- Other users' data.
- Knowledge check answer keys.
- Authentication information.

Generate a deterministic search index during the content build process.

If the content requires authentication, serve the search index through an appropriately protected mechanism rather than publishing it as an unrestricted public asset.

Avoid loading all educational MDX into the client merely to implement search.

---

## 31. Bookmarks

Implement working lesson and documentation bookmarks.

### Features

- Add bookmark.
- Remove bookmark.
- View saved lessons.
- View saved documentation.
- Search saved items.
- Filter by content type.
- Sort by saved date.
- Navigate to the saved content.

Create the /bookmarks page.

Integrate bookmark actions into lesson and documentation pages.

Persist bookmarks in PostgreSQL.

Use optimistic UI updates only when rollback on failure is handled correctly.

Handle retired content gracefully.

Do not allow one learner to modify another learner's bookmarks.

---

## 32. Personal lesson notes

Implement a lightweight private notebook.

This is not a full Notion-style block editor.

### Required functionality

- Create a note associated with a lesson.
- Edit the note.
- Delete the note with confirmation.
- View lesson-related notes.
- View all personal notes.
- Search note titles or contents.
- Navigate from a note to its associated lesson.
- Save an optional heading anchor.

Use the existing /notes route.

Support plain text or a restricted, safe Markdown subset.

Include:

- Explicit save or reliable autosave.
- Unsaved-change handling.
- Save failure feedback.
- Empty states.
- Loading states.
- Character limits.

Never treat user-generated note content as executable MDX.

Enforce server-side ownership checks for every note operation.

---

## 33. Required Phase 2 curriculum

Implement the following eleven modules, covering the previously approved eight MVP learning groups.

Reuse existing stable module identifiers from Phase 1.

The required initial content target is at least 44 complete lessons.

### Module 1: Computational Thinking

Lesson 1: Introduction to computational thinking.

Lesson 2: Problem decomposition and abstraction.

Lesson 3: Pattern recognition and algorithmic reasoning.

Lesson 4: Transforming problems into logical steps.

Required outcomes:

- Understand computational thinking.
- Break complex problems into smaller tasks.
- Recognize recurring structures.
- Construct a logical procedure.

### Module 2: Programming Essentials for DSA

Lesson 1: Variables, data types, and expressions.

Lesson 2: Conditions and decision-making.

Lesson 3: Loops, iteration, and nested loops.

Lesson 4: Functions, parameters, and return values.

Explain important differences between Java, Python, C++, and JavaScript.

The objective is programming readiness for DSA, not a complete programming-language course.

### Module 3: Complexity Analysis

Lesson 1: Introduction to algorithm efficiency.

Lesson 2: Big O, Big Omega, and Big Theta.

Lesson 3: Analyzing loops, nested loops, and logarithmic growth.

Lesson 4: Space complexity, trade-offs, and complexity comparison.

Teach:

- Input size.
- Counting operations.
- Constant factors.
- Dominant terms.
- Linear growth.
- Logarithmic growth.
- Quadratic growth.
- Best, average, and worst cases.
- Auxiliary space.
- Expected and amortized complexity where appropriate.

### Module 4: Basic Problem-Solving

Lesson 1: Understanding problem statements and constraints.

Lesson 2: Examples, edge cases, and test-case design.

Lesson 3: Pseudocode, dry runs, and debugging.

Lesson 4: Brute-force solutions and optimization strategies.

Teach the eight-stage ThinkTrace problem-solving framework.

### Module 7: Arrays

Lesson 1: Array fundamentals, indexing, and representation.

Lesson 2: Traversal, searching, and aggregating values.

Lesson 3: Insertion, deletion, and dynamic arrays.

Lesson 4: Array problem-solving patterns and optimization.

Required practical examples:

- Sum of elements.
- Maximum and minimum.
- Reverse an array.
- Check whether an array is sorted.
- Find a second-largest distinct value.
- Move selected elements to the end.
- Basic duplicate detection.

Define the input assumptions for each task.

### Module 8: Strings

Lesson 1: String fundamentals and language-specific behavior.

Lesson 2: Traversal, indexing, and string manipulation.

Lesson 3: Character frequencies, palindromes, and anagrams.

Lesson 4: String problem-solving techniques.

Teach:

- Immutability differences.
- Character indexing.
- Concatenation cost.
- Frequency counting.
- Case handling.
- Unicode considerations.

Clearly define ASCII or Unicode assumptions in examples.

### Module 9: Hashing

Lesson 1: Hashing fundamentals and hash functions.

Lesson 2: Hash maps and key-value storage.

Lesson 3: Hash sets, collisions, and frequency counting.

Lesson 4: Hashing-based problem optimization.

Required examples:

- Duplicate detection.
- Frequency counting.
- First unique value.
- Complement lookup.
- Two Sum.

Explain expected constant-time operations, collision behavior, and worst-case limitations.

Do not claim all hash-map operations are guaranteed O(1).

### Module 13: Searching

Lesson 1: Linear search.

Lesson 2: Binary search fundamentals.

Lesson 3: Iterative binary search, boundaries, and termination.

Lesson 4: Search algorithm selection and common mistakes.

Explain:

- Sorted-input assumptions.
- Search-space reduction.
- Midpoint calculation.
- Loop invariants.
- Off-by-one errors.
- First and last occurrence concepts where appropriate.

The advanced Binary Search Patterns module remains planned.

### Module 14: Sorting

Lesson 1: Sorting fundamentals, stability, and in-place operations.

Lesson 2: Bubble sort and selection sort.

Lesson 3: Insertion sort and nearly sorted input.

Lesson 4: Divide-and-conquer sorting with merge sort and an introduction to quicksort.

Provide accurate explanations of:

- Comparisons.
- Swaps.
- Stability.
- Best and worst cases.
- Auxiliary space.
- Recursion.
- Quicksort pivot selection and worst-case behavior.

Because the dedicated Recursion module is planned for a later release, provide sufficient introductory recursion explanations for merge sort and quicksort.

Do not create broken prerequisite links to unavailable lessons.

### Module 15: Two Pointers

Lesson 1: Introduction to the two-pointer technique.

Lesson 2: Opposite-direction pointers.

Lesson 3: Same-direction and read/write pointers.

Lesson 4: Two-pointer problem-solving and pattern recognition.

Required examples:

- Pair sum in a sorted array.
- Array reversal.
- Palindrome checking.
- Removing duplicates from a sorted array.
- Moving zero values.

Explain when two pointers is inappropriate.

### Module 16: Sliding Window

Lesson 1: Introduction to contiguous windows.

Lesson 2: Fixed-size sliding windows.

Lesson 3: Variable-size sliding windows.

Lesson 4: Sliding-window problem-solving patterns and limitations.

Required examples:

- Maximum sum of a fixed-size subarray.
- Rolling sum.
- Longest substring without repeated characters.
- Minimum-length subarray under suitable positive or non-negative input assumptions.

Explain why some variable-window approaches fail when negative values invalidate the required monotonic behavior.

### Curriculum quality rules

The 44 listed lessons represent the minimum content target.

You may split dense topics into additional lessons when it improves learning quality.

Do not merge unrelated topics solely to meet the numerical target.

Do not generate thin placeholder lessons.

Every published lesson should include meaningful explanations, relevant examples, and at least two interactive knowledge checks unless a documented instructional reason justifies otherwise.

The overall content library must include at least 100 unique knowledge checks.

---

## 34. Required technical documentation articles

Create at least the following 22 substantive articles.

### Foundations

1. Computational thinking reference.
2. Algorithm and pseudocode reference.
3. Debugging and dry-run techniques.
4. Edge cases and test-case design.

### Complexity

5. Big O notation.
6. Big Omega and Big Theta.
7. Time complexity analysis.
8. Space complexity analysis.

### Data structures

9. Arrays.
10. Dynamic arrays.
11. Strings.
12. Hash maps.
13. Hash sets.
14. Hashing and collision handling.

### Algorithms

15. Linear search.
16. Binary search.
17. Bubble and selection sort.
18. Insertion sort.
19. Merge sort.
20. Quicksort.

### Patterns

21. Two pointers.
22. Sliding window.

Additional documentation may be introduced for language-specific differences or important prerequisite concepts.

Every article must have:

- Unique identifier.
- Valid route.
- Technical definition.
- Examples.
- Complexity or operational considerations where relevant.
- Related lessons.
- Useful reference information.

Do not generate duplicated course prose simply to reach the article count.

---

## 35. Example of expected lesson quality

Create lesson content with the depth represented by this example.

### Topic: Fixed-size sliding window

Problem:

Given an integer array and a valid window size k, find the maximum sum among all contiguous subarrays of length k.

Example:

Array: [2, 1, 5, 1, 3, 2]

Window size: 3.

Possible windows:

- [2, 1, 5] → 8.
- [1, 5, 1] → 7.
- [5, 1, 3] → 9.
- [1, 3, 2] → 6.

Answer: 9.

### Brute-force approach

Calculate the sum of every possible window independently.

Explain:

- Outer loop selects the starting index.
- Inner loop calculates the window sum.
- Repeated elements are summed unnecessarily.

Complexity:

O((n−k+1)k), commonly expressed as O(nk).

Auxiliary space: O(1).

### Optimization insight

Adjacent windows overlap.

Instead of recalculating every element:

- Subtract the outgoing element.
- Add the incoming element.

### Dry run

| Window  | Outgoing | Incoming | Sum | Maximum |
| ------- | -------- | -------- | --- | ------- |
| [2,1,5] | —        | —        | 8   | 8       |
| [1,5,1] | 2        | 1        | 7   | 8       |
| [5,1,3] | 1        | 3        | 9   | 9       |
| [1,3,2] | 5        | 2        | 6   | 9       |

### Correctness reasoning

Maintain the invariant that the running sum equals the sum of the current k-element window.

Subtracting the outgoing value and adding the incoming value preserves this invariant.

Examining all valid windows ensures the maximum is found.

### Optimized complexity

Time complexity: O(n).

Auxiliary space: O(1).

### Edge cases

- k equals 1.
- k equals the array length.
- All elements are negative.
- Invalid k.
- Empty input.

Explain the chosen input contract.

Do not initialize the maximum to zero when all valid window sums could be negative.

### Implementations

Provide verified Java, Python, C++, and JavaScript implementations.

### Interactive exercise

Ask the learner to predict the next window sum after an outgoing and incoming element are given.

### Knowledge check

Ask why recalculating each window is unnecessary.

### Independent exercise

Ask the learner to derive the minimum fixed-window sum using the same technique.

This instructional depth should be reflected across relevant course lessons.

---

## 36. Content correctness and verification

Educational inaccuracies are critical defects.

Review every lesson for:

- Correct definitions.
- Correct formulas.
- Correct algorithm behavior.
- Correct complexity.
- Correct language syntax.
- Correct code output.
- Correct constraints.
- Meaningful edge cases.
- Appropriate explanations.
- Valid internal links.
- Valid prerequisite references.
- Original educational writing.

Where practical, extract complete reference code examples into testable fixtures.

Run verified repository-authored examples using available development toolchains.

For Java, use the installed JDK where available.

For Python, use the installed Python runtime.

For C++, use an available compiler.

For JavaScript, use the supported Node.js runtime.

Add a documented CI matrix or equivalent test mechanism for representative algorithms in all four languages.

Never execute arbitrary user-provided code for content verification.

If a compiler or runtime is unavailable, clearly report which language examples were not execution-verified.

Do not falsely claim that every example passed.

Do not copy entire lessons or problem banks from commercial educational platforms.

Use original explanations and appropriately attributed references where necessary.

---

## 37. Content validation tooling

Create scripts equivalent to:

```bash
pnpm content:validate
pnpm content:manifest
pnpm content:index
pnpm content:sync
pnpm content:check-examples
```

Integrate the actual scripts into the monorepo.

### Validation checks

- Duplicate identifiers.
- Duplicate slugs.
- Invalid metadata.
- Missing content files.
- Incorrect module references.
- Invalid lesson ordering.
- Invalid prerequisites.
- Dependency cycles.
- Broken internal links.
- Missing required knowledge checks.
- Invalid question answers.
- Missing code-language variants where required.
- Invalid educational component properties.
- Missing required lesson sections.
- Invalid publication states.
- Invalid documentation references.
- Missing content versions.
- Unpublished content accidentally indexed.
- Placeholder educational content.

Use structural checks as quality assistance, not as a substitute for reviewing technical and educational accuracy.

Content validation must run in CI.

Production builds must fail if essential content metadata or MDX compilation is invalid.

---

## 38. API and server services

Use existing application conventions.

Suggested operations:

```text
GET    /api/learning/modules
GET    /api/learning/modules/:moduleSlug
GET    /api/learning/progress

POST   /api/learning/lessons/:lessonId/start
POST   /api/learning/lessons/:lessonId/complete
PATCH  /api/learning/lessons/:lessonId/position

POST   /api/learning/knowledge-checks/:questionId/attempt

GET    /api/search

GET    /api/bookmarks
POST   /api/bookmarks
DELETE /api/bookmarks/:bookmarkId

GET    /api/notes
POST   /api/notes
PATCH  /api/notes/:noteId
DELETE /api/notes/:noteId
```

These are recommended contracts.

Use authenticated Server Actions where they provide a simpler implementation.

Do not introduce redundant API endpoints solely to match this example.

Implement reusable server-side services such as:

- CurriculumService.
- LessonService.
- DocumentationService.
- ProgressService.
- KnowledgeCheckService.
- BookmarkService.
- NotesService.
- ContentSearchService.

Each mutation must:

1. Authenticate the user.
2. Validate inputs.
3. Authorize the requested operation.
4. Confirm target content availability where applicable.
5. Perform the database operation.
6. Return a safe result.
7. Refresh affected application state.

Derive user identity from the authenticated session.

Never trust a client-supplied user ID.

Use the cache invalidation mechanisms supported by the installed Next.js version.

Do not publicly cache personalized learning progress.

---

## 39. Admin content overview

Extend the existing administration foundation.

Create a protected content overview.

Display:

- Number of curriculum modules.
- Published modules.
- Planned modules.
- Published lessons.
- Draft lessons.
- Documentation articles.
- Knowledge check count.
- Supported code languages.
- Content versions.
- Last synchronization status where available.

Provide read-only content inspection.

Include:

- Filter by module.
- Filter by publication status.
- Search content metadata.
- View content relationships.
- View content version.

Do not implement browser-based arbitrary MDX editing in Phase 2.

Content authors should use the documented repository workflow.

Never compile untrusted administrator-submitted or user-submitted JavaScript as MDX.

Protect all administration access using the existing authorization model.

---

## 40. Security requirements

Preserve all Phase 1 security controls.

### MDX security

MDX is executable content at compilation time.

Only compile trusted, reviewed repository content.

Do not compile:

- User notes.
- Arbitrary uploaded files.
- Untrusted remote MDX.
- User-generated expressions.
- Unreviewed database strings.

Do not accept arbitrary MDX source through public endpoints.

Validate educational component references.

Exclude untrusted dynamic imports.

### User data security

Protect:

- Lesson progress.
- Knowledge check attempts.
- Bookmarks.
- Personal notes.

Prevent insecure direct object references.

Always apply user ownership conditions to database queries.

### Knowledge check security

Do not include required question answer keys in ordinary initial client responses.

Validate answer submissions on the server.

Do not allow clients to directly mark answers correct.

Do not present formative knowledge checks as high-stakes secure assessments.

### Search security

Exclude private, unpublished, and unauthorized content.

### Mutation security

Use:

- Authentication.
- Authorization.
- Input validation.
- Request size limits.
- Rate limiting where appropriate.
- Safe error responses.
- Redacted logging.

Do not weaken Phase 1 protections to simplify educational feature implementation.

---

## 41. Accessibility requirements

Maintain the Phase 1 accessibility target.

Educational content must be accessible.

Implement:

- Semantic document headings.
- Accessible navigation landmarks.
- Keyboard-operable code tabs.
- Screen-reader-friendly tables.
- Accessible mathematical explanations.
- Accessible diagrams.
- Clear form labels.
- Visible focus states.
- Reduced-motion support.
- Text explanations for visual demonstrations.
- Proper color contrast.
- Accessible quiz feedback.
- Keyboard alternatives for drag-and-drop activities.
- Accessible search controls.
- Focus restoration after dialogs.

Never communicate algorithm states only through color.

Use labels, values, outlines, text, or icons where appropriate.

Ensure users can understand the lesson even when educational animation is disabled.

---

## 42. Performance requirements

The platform must remain responsive as content expands.

Requirements:

- Compile trusted MDX efficiently.
- Use Server Components where practical.
- Avoid loading all lessons simultaneously.
- Generate lightweight content manifests.
- Avoid shipping complete question answer banks to the client.
- Lazy-load heavy educational components.
- Minimize syntax-highlighting overhead.
- Cache shared published metadata appropriately.
- Protect personalized data from public caching.
- Paginate or limit large content collections.
- Debounce content search where appropriate.
- Throttle reading-position persistence.
- Avoid unnecessary database requests on scroll.
- Avoid layout shifts.
- Avoid excessive animation.
- Ensure reasonable mobile performance.

Use the existing Phase 1 performance targets.

Measure actual behavior where available and report limitations.

---

## 43. User experience states

Every major feature must include appropriate states.

### Course library

- Loading.
- Available modules.
- No matching results.
- Database or content failure.

### Lesson

- Loading.
- Published content.
- Not found.
- Unavailable content.
- Progress update pending.
- Completion success.
- Completion failure.

### Knowledge check

- Unanswered.
- Submitting.
- Correct.
- Incorrect.
- Network error.
- Retrying.
- Already completed.

### Bookmarks

- Empty collection.
- Saved.
- Removed.
- Failed operation.

### Notes

- Empty state.
- Editing.
- Unsaved changes.
- Saving.
- Saved.
- Save failed.

### Search

- Initial state.
- Results.
- No results.
- Loading where relevant.
- Error recovery.

Do not show misleading success notifications before server operations succeed.

---

## 44. Testing strategy

Extend the existing test infrastructure.

### Unit tests

Test:

- Lesson metadata validation.
- Documentation metadata validation.
- Duplicate identifiers.
- Module references.
- Lesson prerequisite graph.
- Dependency cycle detection.
- Navigation ordering.
- Search index generation.
- Search ranking.
- Question evaluation.
- Multiple-selection evaluation.
- Numeric answer normalization.
- Trace question evaluation.
- Lesson completion rules.
- Module progress calculation.
- Recommendation logic.
- Content version handling.
- Bookmark target validation.
- Educational algorithm demonstrations.

### Component tests

Test:

- Code language switching.
- Copy button.
- Callout components.
- Array demonstrations.
- Dry-run interactions.
- Knowledge check controls.
- Progressive hints.
- Solution reveal.
- Course sidebar.
- Table of contents.
- Search navigation.
- Bookmark button.
- Note editor.
- Error and loading states.

### Integration tests

Test:

- Content synchronization.
- Seed idempotency.
- Preservation of existing progress.
- Lesson progress creation.
- Duplicate completion requests.
- Required knowledge check enforcement.
- Module completion calculation.
- Bookmark uniqueness.
- Note ownership.
- Authorization.
- Search publication filtering.
- Invalid content identifiers.
- Content retirement.
- Concurrent progress updates.

### End-to-end tests

Scenario 1: Open Courses from the authenticated sidebar.

Scenario 2: Select an available module and lesson.

Scenario 3: Navigate between lessons.

Scenario 4: Switch code languages.

Scenario 5: Submit an incorrect knowledge check answer.

Scenario 6: Retry and submit the correct answer.

Scenario 7: Attempt lesson completion before satisfying required checks.

Scenario 8: Complete all required checks and complete the lesson.

Scenario 9: Verify dashboard progress updates.

Scenario 10: Reload and verify persisted learning progress.

Scenario 11: Sign out and sign in, then resume learning.

Scenario 12: Search for an algorithm and open the correct documentation.

Scenario 13: Bookmark a lesson and a documentation article.

Scenario 14: Remove a bookmark.

Scenario 15: Create, edit, and delete a personal lesson note.

Scenario 16: Attempt access to another user's note or progress data.

Scenario 17: Attempt access to unpublished content.

Scenario 18: Verify planned curriculum modules remain unavailable.

Scenario 19: Verify light and dark theme compatibility.

Scenario 20: Verify mobile lesson navigation.

Scenario 21: Verify reduced-motion behavior.

Scenario 22: Verify Phase 1 authentication and onboarding regression tests.

### Test rules

Do not execute tests against production infrastructure.

Do not weaken assertions to conceal defects.

Do not introduce authentication bypasses.

Do not remove failing tests to obtain a passing build.

Report actual test results.

---

## 45. Visual quality verification

Start the application and inspect the actual browser-rendered experience.

Capture representative screenshots of:

- Course library.
- Module overview.
- Lesson workspace.
- Java code example.
- Python code example.
- Interactive array demonstration.
- Complexity explorer.
- Knowledge check.
- Documentation home.
- Documentation article.
- Global search.
- Bookmarks.
- Notes.
- Updated learner dashboard.
- Updated curriculum roadmap.
- Admin content overview.

Inspect light and dark themes.

Inspect representative viewport widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Verify:

- Reading width.
- Typography.
- Line spacing.
- Code readability.
- Sidebar behavior.
- Table-of-contents positioning.
- Educational component consistency.
- Theme contrast.
- Mobile navigation.
- Code overflow handling.
- Correct sticky layouts.
- Focus behavior.
- No overlapping elements.
- No unexpected horizontal page scrolling.
- No hydration warnings.
- No avoidable console errors.

Fix identified issues before completing the phase.

Do not consider successful compilation sufficient evidence of UI quality.

---

## 46. Documentation deliverables

Update existing documentation to reflect the actual implementation.

Create or update:

### docs/COURSE_ENGINE.md

Describe:

- Course architecture.
- Module and lesson structure.
- Navigation generation.
- Content registry.
- Learning progression.
- Content publication lifecycle.

### docs/CONTENT_GUIDELINES.md

Describe:

- Lesson writing standards.
- Teaching methodology.
- Content originality.
- Complexity accuracy.
- Code example standards.
- Educational review checklist.

### docs/CONTENT_AUTHORING.md

Provide instructions for:

- Creating a new module.
- Creating a lesson.
- Creating documentation.
- Adding metadata.
- Adding a code example.
- Creating knowledge checks.
- Adding related concepts.
- Validating content.
- Publishing content.
- Synchronizing content.

### docs/MDX_COMPONENTS.md

Document every reusable educational component.

Include:

- Purpose.
- Properties.
- Examples.
- Accessibility considerations.
- Supported content patterns.

### docs/PROGRESS_ENGINE.md

Describe:

- Progress states.
- Lesson completion requirements.
- Module progress.
- Knowledge check persistence.
- Resume behavior.
- Version handling.

### docs/SEARCH.md

Describe:

- Index generation.
- Search ranking.
- Publication filtering.
- Security.
- Performance.

### docs/CONTENT_VERIFICATION.md

Describe:

- Technical content review.
- Code example verification.
- Test fixtures.
- Language runtime requirements.
- Known limitations.

### Existing documents to update

- README.md.
- AGENTS.md.
- docs/PRD.md.
- docs/ARCHITECTURE.md.
- docs/DATABASE.md.
- docs/API.md.
- docs/DESIGN_SYSTEM.md.
- docs/CURRICULUM.md.
- docs/TESTING.md.
- docs/ROADMAP.md.
- docs/DEPLOYMENT.md.
- CHANGELOG.md.

### Phase-specific documentation

- docs/PHASE_02_CHECKLIST.md.
- docs/PHASE_02_REPORT.md.

Document the actual implemented system, not hypothetical future features.

---

## 47. Implementation milestone order

Implement Phase 2 in this sequence.

### Milestone 1: Existing application audit

Verify Phase 1 dependencies, architecture, database, authentication, and tests.

### Milestone 2: Content architecture

Implement content schemas, registry, manifest generation, validation, and publishing rules.

### Milestone 3: Database foundation

Implement migrations, content metadata tables, lesson progress, knowledge check attempts, bookmarks, and notes.

### Milestone 4: MDX rendering

Configure trusted local MDX, syntax highlighting, mathematical expressions, heading anchors, and reusable content components.

### Milestone 5: Course engine

Implement course library, module pages, lesson navigation, and lesson workspace.

### Milestone 6: Educational components

Implement code tabs, dry-run tables, conceptual diagrams, lightweight interactive demonstrations, hints, and practice tasks.

### Milestone 7: Knowledge checks

Implement deterministic evaluation, persistence, feedback, and completion enforcement.

### Milestone 8: Educational content

Author and technically review all required lessons, examples, documentation, and knowledge checks.

Do not postpone educational content until an unspecified future phase.

### Milestone 9: Documentation engine

Implement documentation navigation, article layouts, related content, and bookmarks.

### Milestone 10: Search

Implement indexing, ranking, global search, keyboard navigation, and publication filtering.

### Milestone 11: Learner integration

Implement progress tracking, resume functionality, dashboard updates, roadmap integration, bookmarks, and notes.

### Milestone 12: Administration

Implement the protected content overview.

### Milestone 13: Verification

Run content validation, tests, build checks, accessibility checks, and browser inspection.

### Milestone 14: Documentation and phase completion

Complete all developer documentation and the final implementation report.

Do not move into Phase 3.

---

## 48. Required verification commands

Implement and execute the relevant project commands.

At minimum:

```bash
pnpm content:validate
pnpm content:manifest
pnpm content:index
pnpm content:check-examples
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test:unit
pnpm test:integration
pnpm build
pnpm test:e2e
```

Apply database migrations and synchronize content against an authorized local or test database.

Run the synchronization process twice to verify idempotency.

Ensure the second run does not create duplicate lessons, modules, documentation records, or progress entries.

Update GitHub Actions to include content validation and appropriate example verification.

If a command fails:

1. Inspect the failure.
2. Identify the cause.
3. Fix the implementation.
4. Rerun the affected checks.
5. Record the final result.

Do not use unnecessary ignore rules.

Do not disable TypeScript checking.

Do not claim commands passed unless they were actually executed successfully.

---

## 49. Mandatory Phase 2 acceptance criteria

Phase 2 is complete only when the following requirements are satisfied.

### Content engine

- [ ] Typed lesson metadata exists.
- [ ] Typed documentation metadata exists.
- [ ] Trusted MDX rendering works.
- [ ] Content registry works.
- [ ] Content validation works.
- [ ] Content synchronization is idempotent.
- [ ] Draft content is excluded.
- [ ] Internal links are validated.
- [ ] Content versions are tracked.

### Course system

- [ ] Course library is functional.
- [ ] Module pages are functional.
- [ ] Lesson pages are functional.
- [ ] Lesson navigation works.
- [ ] Previous and next lesson controls work.
- [ ] Table of contents works.
- [ ] Responsive lesson layout works.
- [ ] Focus mode works.

### Educational content

- [ ] Eleven required curriculum modules contain real educational content.
- [ ] At least 44 substantive lessons are published.
- [ ] At least 22 technical documentation articles are published.
- [ ] At least 100 unique interactive knowledge checks exist.
- [ ] Relevant algorithm examples support Java, Python, C++, and JavaScript.
- [ ] Complexity explanations are technically accurate.
- [ ] Code examples are verified or explicitly identified as unverified.
- [ ] Problem-solving reasoning is taught.
- [ ] Common mistakes and edge cases are explained.
- [ ] No published lesson contains placeholder content.

### Educational components

- [ ] Code tabs work.
- [ ] Syntax highlighting works.
- [ ] Code copying works.
- [ ] Mathematical rendering works.
- [ ] Dry-run tables work.
- [ ] Lightweight interactive demonstrations work.
- [ ] Hints work.
- [ ] Solution reveal works.
- [ ] Knowledge checks work.
- [ ] Reduced-motion mode works.

### Progress

- [ ] Lesson progress persists in PostgreSQL.
- [ ] Required knowledge checks are validated server-side.
- [ ] Lesson completion works.
- [ ] Duplicate completion requests are safe.
- [ ] Module progress is accurate.
- [ ] Continue Learning works.
- [ ] Dashboard metrics reflect real progress.
- [ ] Roadmap states are accurate.

### Documentation

- [ ] Documentation navigation works.
- [ ] Documentation article rendering works.
- [ ] Related lesson links work.
- [ ] Heading anchors work.
- [ ] Search works.
- [ ] Draft content is excluded from search.

### Personal learning features

- [ ] Lesson bookmarks work.
- [ ] Documentation bookmarks work.
- [ ] Saved-items page works.
- [ ] Personal lesson notes work.
- [ ] User ownership is enforced.

### Security

- [ ] Untrusted MDX is never compiled.
- [ ] Private user data is protected.
- [ ] Mutations validate authentication.
- [ ] Mutations validate authorization.
- [ ] Required question answers are not exposed before evaluation.
- [ ] Personal data is excluded from shared caches.
- [ ] Existing Phase 1 security controls remain functional.

### Quality

- [ ] Lint passes.
- [ ] Formatting checks pass.
- [ ] TypeScript checks pass.
- [ ] Content validation passes.
- [ ] Production build succeeds.
- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] Required end-to-end tests pass.
- [ ] Browser verification is completed.
- [ ] Accessibility verification is completed.
- [ ] Phase 1 regression tests pass.
- [ ] Critical defects are resolved.

### Documentation

- [ ] Content authoring guide exists.
- [ ] Educational component documentation exists.
- [ ] Course engine documentation exists.
- [ ] Progress engine documentation exists.
- [ ] Search documentation exists.
- [ ] Database documentation is updated.
- [ ] Phase 2 checklist is complete.
- [ ] Phase 2 implementation report exists.

Mark every item using actual evidence.

Use BLOCKED or NOT VERIFIED when verification is impossible.

Never mark incomplete functionality as complete.

---

## 50. Final Phase 2 report

Create docs/PHASE_02_REPORT.md.

Include the following sections.

### Executive summary

Describe the educational engine and functionality implemented.

### Phase 1 verification

Report prerequisite checks and any defects repaired.

### Implemented features

List the actual functionality and verification evidence.

### Content statistics

Report actual counts:

- Published modules.
- Published lessons.
- Draft lessons.
- Documentation articles.
- Knowledge checks.
- Java code examples.
- Python code examples.
- C++ code examples.
- JavaScript code examples.
- Verified code examples.
- Unverified code examples.
- Educational components.

Do not use planned target counts as actual implementation counts.

### Curriculum coverage

Identify available modules and remaining planned modules.

### Architecture

Describe the content engine, application services, and actual implementation decisions.

### Database

Describe added tables, migrations, constraints, and synchronization behavior.

### Routes and operations

List available course, documentation, progress, bookmark, notes, search, and administration routes.

### Test results

Include actual:

- Unit test results.
- Integration test results.
- End-to-end test results.
- Content validation results.
- Example verification results.
- TypeScript result.
- Lint result.
- Build result.
- Accessibility findings.

### UI verification

Provide screenshot paths where available.

### Security review

Explain implemented controls and remaining deployment requirements.

### Known limitations

Describe blocked, deferred, incomplete, or unverified features.

### Phase 3 readiness

Explain how the reusable educational components, content registry, and algorithm examples can integrate with the future visualization engine.

Do not implement Phase 3.

### Final status

Select exactly one:

- PHASE 2 COMPLETE AND VERIFIED.
- PHASE 2 IMPLEMENTED WITH VERIFICATION BLOCKERS.
- PHASE 2 INCOMPLETE.

Select the status based on actual implementation and verification evidence.

---

## 51. Non-negotiable rules

1. Do not replace working Phase 1 functionality unnecessarily.
2. Do not stop after building the MDX renderer.
3. Do not stop after creating one example lesson.
4. Do not generate placeholder educational content.
5. Do not teach incorrect algorithm behavior.
6. Do not provide misleading complexity explanations.
7. Do not create code examples without checking their correctness.
8. Do not generate fake progress.
9. Do not mark lessons completed from scroll position alone.
10. Do not expose private user data.
11. Do not execute untrusted MDX.
12. Do not execute arbitrary learner-submitted code.
13. Do not expose unpublished educational content.
14. Do not introduce a fake code editor.
15. Do not implement an unnecessary AI system.
16. Do not implement the full visualization engine yet.
17. Do not create cartoon-style animations.
18. Do not create a generic blog-like lesson interface.
19. Do not sacrifice readability for decoration.
20. Do not ignore mobile usability.
21. Do not skip automated tests.
22. Do not weaken security or existing validation.
23. Do not perform destructive Git or database operations.
24. Do not deploy to production without authorization.
25. Do not claim unverified features are working.
26. Do not proceed to Phase 3 without user approval.

The quality of educational content is more important than merely achieving numerical content targets.

If the required content library cannot be completed in the available execution environment, preserve the completed work, report the exact remaining lessons and features, and mark Phase 2 incomplete.

Do not fabricate completion.

ThinkTrace must become a platform where learners genuinely understand Data Structures and Algorithms and develop independent problem-solving ability.

Begin by auditing Phase 1.

Then implement the complete Phase 2 Course and Documentation Engine, author the required educational content, integrate all features into the existing ThinkTrace application, execute verification checks, fix discovered defects, and deliver the final implementation report.

BEGIN PHASE 2 IMPLEMENTATION NOW.

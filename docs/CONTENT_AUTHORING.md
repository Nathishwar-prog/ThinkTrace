# Content authoring

1. Reuse a module ID from `packages/curriculum/src/index.ts`. For a genuinely new module, extend its catalog and validated prerequisites, then seed metadata.
2. Add `content/courses/<stable-id>.json` and a same-stem `.mdx`. Required metadata is defined by `lessonSchema`: stable ID, slug, module, title/description, order, difficulty, minutes, version, status, revision type, tags, objectives, prerequisites, languages, question IDs, reference slugs and example IDs.
3. Use the established lesson headings: Understanding, Worked example, Correctness, Complexity, Common mistakes, Practice and Summary. Add algorithm, trace, implementation and further-reading sections where they teach something useful.
4. Put checks in `content/knowledge-checks/<lesson-id>.json`. At least two current-version required checks must be referenced. Keep answer definitions in this server-side source. IDs are independent of wording; increment question version when the accepted answer or assessment changes.
5. Reference executable examples through `<CodeExample id="fixed-window" />`. Each example directory contains `main.java`, `main.py`, `main.cpp`, `main.js` and `expected.txt`. The programs must be complete and produce the same documented output.
6. Add reference articles with `articleSchema` metadata under `content/documentation`. Give them their own concise technical treatment, not a copy of lesson prose. Link related lessons using valid routes.
7. Run `pnpm content:validate`, `pnpm content:manifest`, `pnpm content:index` and `pnpm content:check-examples`. Then run the full test/build gate and inspect the rendered content.
8. Set PUBLISHED only after review. Apply migrations and run `pnpm content:sync` twice against a local/test database. Commit source and migration changes, not generated bundles or secrets.

The component validator accepts literal strings and JSON5 literal expressions (including formatter-added trailing commas) in educational component props; spread props are rejected. Content comes from trusted repository maintainers, but that trust does not excuse malformed props or broken links. Math uses dollar delimiters with real LaTeX braces, not HTML entities. KaTeX error output fails compilation.

Editorial fixes can retain a version with revisionType editorial. Minor or major substantive changes require a version increment. Major learning changes preserve historical completion and show that updated material is available. Never rename stable IDs to implement a title change. Removed sources are archived during sync, preserving learner records.

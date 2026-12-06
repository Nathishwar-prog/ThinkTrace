# Educational writing and review

Explain the problem before naming a pattern. State inputs, outputs, assumptions, mutation behavior and absence handling. Use original examples with actual intermediate values. Start from a correct baseline, identify redundant work, then justify any optimization. Teach the eight stages: contract, examples, edge cases, baseline, repeated work, pattern choice, implementation/proof/analysis, and reflection.

A useful lesson includes a worked example, guided reasoning and an independent transfer task. Hints should progress from direction to the invariant or algorithm, with deliberate solution reveal. Completion measures learning activities, not mastery or a secure examination.

Technical review checks:

- The algorithm satisfies the stated contract, including empty/singleton/duplicate/negative/boundary cases where applicable.
- The invariant is established, preserved and sufficient at termination; the loop or recursion has a decreasing measure.
- Best, worst, expected and amortized costs are distinguished. Auxiliary and output space are separate.
- Hashing is expected constant time only under suitable assumptions. Dynamic-array append is amortized, not always constant. Quicksort retains a quadratic worst case.
- Java, Python, C++ and JavaScript representations are not falsely equated. ASCII examples are labeled; Unicode code units, code points and graphemes are distinguished.
- Every displayed executable fixture compiles/runs with its documented output. Pseudocode is labeled and never offered as an executable program.
- Questions have one deterministic interpretation, meaningful explanations and valid answer formats. Retry is allowed.
- Internal links, headings, prerequisites and publication status are valid. No placeholders are published.

Structural validation assists review but cannot establish educational correctness. Before publishing an expansion, review its reasoning and counterexamples, not just the lesson count.

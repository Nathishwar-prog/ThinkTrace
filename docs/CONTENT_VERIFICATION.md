# Content verification

Current source: eleven published modules, forty-four lessons, twenty-two independent documentation articles and 139 checks across ten supported question types. Twenty executable fixture sets provide eighty complete programs across Java, Python, C++ and JavaScript.

`pnpm content:check-examples` executes only trusted repository fixtures. Python and Node run source directly; C++ compiles with C++17, Wall/Wextra/Werror; Java 21 source-file mode compiles and runs each complete program. A standalone javac executable is not required for source-file mode. Every program's trimmed stdout must match its committed expected.txt. Local verification executed all eighty successfully. This checks the documented fixed inputs; it is not exhaustive proof over all possible inputs. Pure algorithm tests additionally cover negative fixed-window sums, invalid windows, sorted pointer steps and empty inputs.

The content compiler validates schemas, duplicate IDs/routes/orders, references, prerequisite cycles, required checks, answer options, internal links, required lesson headings, publication states and obvious placeholder markers. Educational component props are validated; malformed math output fails compilation. Build-time Shiki highlighting reads all declared language variants, so missing fixtures fail the build.

Technical review covered invariants and termination, hash expectations and collisions, dynamic-array amortization, sorting stability/space/worst cases, sorted search assumptions, ASCII/Unicode boundaries, and the negative-value counterexample to positive-only variable windows. The textual corpus uses original worked examples and independent reference explanations. No commercial lesson bank was copied.

Official API references consulted: MDX compiler documentation, Next.js App Router MDX guide, Shiki installation/dual-theme APIs and KaTeX options. Installed versions are pinned by the pnpm lockfile. Local MDX compilation was selected over runtime evaluation so request parameters can never choose files to compile.

CI installs Java 21 and runs content validation, manifest/index generation and all fixture runtimes before the application quality gate. Never run learner-provided source through this fixture verifier.

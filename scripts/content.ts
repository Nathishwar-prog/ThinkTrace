import validateComponents from "./validate-components";
import { readContent, contentPath } from "@thinktrace/content-engine/source";
import { syncContent } from "@thinktrace/content-engine/sync";
import { database } from "@thinktrace/database";
import { compile } from "@mdx-js/mdx";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import slug from "rehype-slug";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { codeToHtml } from "shiki";
import { createSearch } from "../packages/content-engine/src/search";
const root = process.cwd();
const { entries, questions } = readContent(root);
const command = process.argv[2] ?? "validate";
const published = entries.filter((e) => e.meta.status === "PUBLISHED");
if (command === "sync") {
  try {
    console.log(await syncContent(database().db, entries));
  } finally {
    await database().sql.end();
  }
} else {
  const out = resolve(root, "apps/web/generated");
  mkdirSync(out, { recursive: true });
  const imports: string[] = [];
  const registry: string[] = [];
  for (const [i, e] of published.entries()) {
    const js = String(
      await compile(e.body, {
        outputFormat: "program",
        remarkPlugins: [gfm, math, validateComponents],
        rehypePlugins: [slug, [katex, { trust: false, throwOnError: true }]],
      }),
    );
    if (js.includes("katex-error"))
      throw new Error(`Invalid mathematics: ${e.meta.id}`);
    if (command !== "validate") {
      writeFileSync(resolve(out, `${e.meta.id}.mjs`), js);
      writeFileSync(
        resolve(out, `${e.meta.id}.d.mts`),
        'import type {ComponentType} from "react"; import type {MDXComponents} from "mdx/types"; declare const Content: ComponentType<{components?:MDXComponents}>; export default Content;\n',
      );
      imports.push(`import Content${i} from "./${e.meta.id}.mjs";`);
      registry.push(`${JSON.stringify(e.meta.id)}: Content${i}`);
    }
  }
  if (command !== "validate") {
    writeFileSync(
      resolve(out, "registry.ts"),
      'import "server-only";\n' +
        imports.join("\n") +
        "\nexport const renderers = {" +
        registry.join(",\n") +
        "};\n",
    );
    writeFileSync(
      resolve(out, "manifest.json"),
      JSON.stringify(
        published.map(({ body: _b, ...e }) => {
          void _b;
          return { ...e, path: contentPath(e) };
        }),
        null,
        2,
      ) + "\n",
    );
    writeFileSync(
      resolve(out, "questions.json"),
      JSON.stringify(
        questions.filter((q) =>
          published.some((e) => e.meta.id === q.lessonId),
        ),
        null,
        2,
      ) + "\n",
    );
    writeFileSync(
      resolve(out, "search.json"),
      JSON.stringify(createSearch(published).toJSON()) + "\n",
    );
    const exampleIds = [
      ...new Set(
        published.flatMap((e) => (e.kind === "lesson" ? e.meta.examples : [])),
      ),
    ];
    const examples: Record<
      string,
      Record<string, { code: string; html: string }>
    > = {};
    for (const id of exampleIds) {
      examples[id] = {};
      for (const [lang, ext] of Object.entries({
        java: "java",
        python: "py",
        cpp: "cpp",
        javascript: "js",
      })) {
        const code = readFileSync(
          resolve(root, `content/examples/${id}/main.${ext}`),
          "utf8",
        );
        examples[id][lang] = {
          code,
          html: await codeToHtml(code, {
            lang,
            themes: {
              light: "github-light",
              dark: "github-dark-high-contrast",
            },
            defaultColor: false,
          }),
        };
      }
    }
    writeFileSync(
      resolve(out, "examples.json"),
      JSON.stringify(examples, null, 2) + "\n",
    );
  }
  console.log(
    `Validated and compiled ${published.length} published entries; ${questions.length} questions. Mode: ${command}`,
  );
}

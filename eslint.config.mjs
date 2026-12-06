import next from "@thinktrace/eslint-config";
const config = [
  { settings: { next: { rootDir: "apps/web" } } },
  ...next,
  {
    ignores: [
      "**/.next/**",
      "apps/web/generated/**",
      "content/examples/**",
      "**/node_modules/**",
      "**/.turbo/**",
      "**/next-env.d.ts",
      "**/migrations/meta/**",
      "test-results/**",
      "playwright-report/**",
    ],
  },
];

export default config;

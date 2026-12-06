# Engineering decisions

- **Modular monolith:** one Next.js deployment; source workspace packages avoid duplicated business logic without premature infrastructure.
- **Package manager:** pnpm 11.25.0 pinned; Node 22/24. Lockfile is committed. Build scripts are explicitly allowed only for esbuild and sharp.
- **Next.js 16.5 / React 19.3:** stable registry releases at implementation time; App Router, server components and current routing APIs. Official Next.js installation and Better Auth Next integration documentation were consulted.
- **Better Auth 1.7.29:** generated schema from the same version's CLI; official `@better-auth/drizzle-adapter`, admin plugin and PostgreSQL rate-limit storage. No custom password crypto or conflicting role source.
- **Drizzle 0.45 / postgres-js:** real PostgreSQL, transactions, migration files and constrained JSON. Compatible with local PostgreSQL and pooled Neon runtime URLs.
- **UI:** Tailwind 4, Radix-backed Shadcn-style components, CVA, Lucide and Motion. Native select/radio controls provide predictable accessibility. No future editor, worker, Redis or AI packages.
- **ESLint 9.39.5 compatibility exception:** current eslint-config-next's React/import/a11y plugins declare support through ESLint 9. ESLint 10 produces incompatible peers. Pin the mutually compatible version until upstream plugins support 10; the registry marks 9 deprecated. This is a development tooling maintenance item, not a hidden peer override.
- **Font assets:** self-hosted Geist and JetBrains Mono (OFL), avoiding build-time font network requests.
- **Local verification:** the environment lacked Docker/system PostgreSQL. An external, uncommitted embedded-postgres helper supplied stable PostgreSQL 17.9 binaries, alongside the official Mailpit binary. The helper's npm wrapper carries a beta version; it is not an application dependency or production requirement.
- **CSP:** same-origin resources, no framing/objects, restricted base/form targets. Static Next.js and next-themes hydration currently require inline scripts/styles; stricter nonce-based CSP is a deployment hardening option. Development alone permits eval for tooling.
- **No production deployment:** runtime code is Vercel-compatible, but external Neon, SMTP domain configuration and production monitoring must be configured separately.

Official references consulted: Next.js installation, Better Auth Next.js integration/Drizzle/CLI/email-password/rate-limiting docs, Drizzle PostgreSQL setup, Shadcn monorepo conventions, Motion accessibility, Turborepo task configuration, and Playwright test configuration.

# ThinkTrace

**Learn the logic. Trace the thinking. Master the solution.**

ThinkTrace is a DSA learning platform built around independent reasoning. This workspace implements **Phases 1 and 2: Application Foundation and Course/Documentation Engine**. See [phase status](docs/PHASE_01_REPORT.md) before extending it.

## Available now

- Eleven published course modules, forty-four lessons, twenty-two reference articles, multilingual examples and 139 knowledge checks.
- Saved lesson progress, deterministic recommendations, content search, bookmarks and private notes.

- Responsive public website, light/dark/system themes and interactive binary-search demonstration.
- PostgreSQL-backed registration, email verification, password recovery, persistent sessions and role authorization.
- Five-step onboarding, personal learning plan, real account activity, editable profile and preferences.
- Six curriculum levels, forty planned modules, validated prerequisites, search, filters and details.
- Admin overview, paginated user directory and read-only curriculum preview.

Courses, documentation, knowledge checks, progress, bookmarks and notes are implemented in Phase 2. Full visualizers, code execution, submissions, mastery, revision and AI remain upcoming. See [Phase 2 report](docs/PHASE_02_REPORT.md) for actual verification status.

## Stack and prerequisites

Node.js 22 or 24, **pnpm 11.25.0**, PostgreSQL 17 and SMTP. Optional Docker Compose provides PostgreSQL and Mailpit. Next.js App Router / React / strict TypeScript / Tailwind 4 / Radix-based Shadcn-style components / Motion / Better Auth / Drizzle / Turborepo. See [dependency decisions](docs/DECISIONS.md).

## Run locally

```sh
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
```

Copy `.env.example` to `.env`. Set a unique local database password in `POSTGRES_PASSWORD` and use the same password in the database URLs. Generate `BETTER_AUTH_SECRET` with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. Never reuse development secrets in production.

```sh
docker compose up -d
pnpm db:migrate
pnpm db:seed
pnpm content:manifest
pnpm content:sync
pnpm dev
```

The web scripts load the root `.env` through Node’s `--env-file-if-exists`. Open `http://localhost:3000`; view local email at `http://localhost:8025`. PostgreSQL and Mailpit bind to localhost. The first database initialization also creates `thinktrace_test`. Run `docker compose down` to stop services; named volumes retain data. Never use `down -v` on a database you need.

Without Docker, run native PostgreSQL and Mailpit, create separate `thinktrace` and `thinktrace_test` databases, and set the same environment variables. The verification environment used PostgreSQL 17.9 binaries and Mailpit 1.27.10 without system installation.

## Database and hosted setup

`DATABASE_URL` is the runtime connection. For Neon use the pooled TLS URL; set `DATABASE_URL_DIRECT` to the direct TLS URL for migrations. Do not disable TLS certificate verification. Run migrations as a separate controlled release step, never during request handling. `pnpm db:seed` is idempotent and does not mark planned lessons available. See [database](docs/DATABASE.md) and [deployment](docs/DEPLOYMENT.md).

Configure production SMTP with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SECURE`, `SMTP_FROM_EMAIL`, and optional `SMTP_FROM_NAME`. Port 465 uses `SMTP_SECURE=true`; 587 uses STARTTLS with `false`. Verify sender/domain ownership with your email provider. Local Mailpit uses port 1025 without credentials. Authentication tokens are never printed in normal application logs.

## Administrator initialization

Register and verify an ordinary account first, then run this command from a trusted operator environment:

```sh
pnpm admin:init verified-user@example.com
```

It promotes only the matching verified account and writes an audit event. There is no default administrator, default password, public promotion route or signup role selector.

## Commands

| Command                                | Purpose                                         |
| -------------------------------------- | ----------------------------------------------- |
| `pnpm dev`                             | Development server on port 3000                 |
| `pnpm build` / `pnpm start`            | Production build / server                       |
| `pnpm lint` / `pnpm lint:fix`          | ESLint                                          |
| `pnpm typecheck`                       | Strict checks across packages and tests         |
| `pnpm format` / `pnpm format:check`    | Prettier                                        |
| `pnpm test:unit`                       | Pure-domain and React component tests           |
| `pnpm test:integration`                | Isolated PostgreSQL service/constraint tests    |
| `pnpm test:e2e`                        | Browser journeys against PostgreSQL and Mailpit |
| `pnpm test:coverage`                   | Unit coverage                                   |
| `pnpm db:generate` / `pnpm db:migrate` | Generate / apply migrations                     |
| `pnpm db:seed` / `pnpm db:studio`      | Seed curriculum / database browser              |

Before E2E, build the app and install Playwright Chromium with `pnpm exec playwright install chromium`. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` only to use an existing compatible Chromium. E2E uses the development database and creates synthetic accounts; never point it at production. Integration tests require a database name ending in `_test`. See [testing](docs/TESTING.md).

## Repository layout

`apps/web` contains routes, features, presentation and server services. `packages/ui` shares accessible primitives; `packages/shared` owns validation and pure algorithms; `packages/curriculum` owns seed metadata; `packages/database` owns schema, migrations and connections; `packages/auth` owns authentication and email delivery; `packages/typescript-config` and `packages/eslint-config` share tooling. `tests` contains unit, integration and browser suites. `docs` records architecture, APIs, decisions and verification.

## Troubleshooting

- Missing environment error: create root `.env`, generate the auth secret and configure URLs/SMTP.
- Connection refused: check PostgreSQL/Mailpit health and that ports 5432/1025 are reachable.
- Empty curriculum: run migrations followed by `pnpm db:seed` against the same database as the app.
- No verification email: check Mailpit locally or production SMTP credentials and sender verification.
- Repeated sign-in rejection: verify email and wait for the one-minute auth rate-limit window.
- Migration URL: use a direct connection when the hosted pooler does not support migration operations.

No production deployment is included or authorized by this release.

## Content development

Run `pnpm content:validate`, `pnpm content:manifest`, `pnpm content:index`, `pnpm content:check-examples` and `pnpm content:sync`. Build regenerates the trusted content registry. See [authoring](docs/CONTENT_AUTHORING.md), [course engine](docs/COURSE_ENGINE.md) and [progress](docs/PROGRESS_ENGINE.md). Java 21, Python 3, Node and a C++17 compiler are required to verify all repository examples.

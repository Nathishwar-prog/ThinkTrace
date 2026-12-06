# Verification

Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test:unit`, `pnpm test:integration`, `pnpm build`, then `pnpm test:e2e`.

Unit tests cover binary-search states and boundaries, strict learning/profile/preference/registration validation, redirect safety, recommendations, pagination and curriculum graph integrity. React Testing Library covers password visibility, empty/error recovery, roadmap filtering and module dialogs.

Integration tests use real isolated PostgreSQL. The database name must end with `_test`. They apply migrations, seed repeatedly, test unique/foreign-key/check constraints, concurrent onboarding idempotency, transaction rollback, preference/profile persistence, identity-scoped writes, verified/admin guards, curriculum retrieval and paginated safe admin DTOs. The Next server-only marker is replaced only inside Vitest; production imports retain it. Service authorization uses controlled test identities; browser tests verify the actual session implementation.

Playwright runs production builds with real Better Auth, PostgreSQL and Mailpit. It retrieves actual verification/reset emails, verifies onboarding drafts and persistence, profile/theme/plan edits, signout, password recovery and change, session revocation, authorization, origin/role rejection, admin access, roadmap filters and responsive light/dark rendering. Axe checks use WCAG A/AA tags on key routes. Keyboard Escape closes dialogs. Representative screenshots live in `docs/artifacts`; failure traces and reports are gitignored because they can contain test tokens.

Install Chromium via `pnpm exec playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to a compatible local binary. Use isolated nonproduction databases and email capture; E2E creates synthetic accounts. CI starts PostgreSQL/Mailpit services and runs the same gates. `pnpm test:coverage` generates unit coverage; no coverage percentage is claimed unless measured.

Limitations: desktop Chromium is automated; Firefox/Safari and real assistive-technology audits are not yet certified. Core Web Vitals are targets, not measured production guarantees. Hosted SMTP deliverability and Neon/Vercel behavior require deployment configuration. See the phase report for actual results and counts.

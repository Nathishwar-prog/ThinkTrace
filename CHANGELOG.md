# Changelog

## v0.1.1 — Phase 1 verification patch

- Await sidebar preference persistence before the browser test reloads, fixing a CI timing race.
- Mask the ephemeral CI auth secret and target the configured database in its health check.
- Reverified 45 unit/component, 14 integration, and 11 browser tests, lint, types and production build.

## v0.1.0 — Application Foundation

Released 6 December 2026 after the local Phase 1 completion gate passed.

- Strict TypeScript/pnpm/Turborepo workspace with shared UI, auth, database, curriculum and tooling packages.
- Responsive ThinkTrace marketing, light/dark/system themes and a working binary-search preview.
- PostgreSQL-backed verified accounts, onboarding, profile, learning preferences and session security.
- Six curriculum levels, forty planned modules and searchable/filterable prerequisite details.
- Genuine learner account activity and protected read-only administration.
- Versioned migrations, idempotent seeds, SMTP/Mailpit, CI, documentation and verification screenshots.
- 45 unit/component, 14 database integration and 11 browser tests passed; lint, formatting, types, production build and key-route axe checks passed.

Full learning engines and Phase 2 are not included. Hosted production configuration remains a separate deployment step.

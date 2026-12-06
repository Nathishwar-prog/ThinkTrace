# Architecture

ThinkTrace is a modular monolith. Next.js renders public and protected pages; client components handle forms, animation, theme preference and navigation. Database queries and authorization live in `lib/server`, protected by `server-only`. Auth and database packages are imported exclusively through server modules or trusted scripts.

```mermaid
flowchart LR
  Browser --> Next[Next.js pages / route handlers]
  Next --> Auth[Better Auth + centralized session guards]
  Auth --> Services[Validated application services]
  Services --> DB[(PostgreSQL / Drizzle)]
  Auth --> SMTP[SMTP verification / recovery]
```

Public curriculum and learner roadmap use the same persisted metadata service. Shared TypeScript source packages are transpiled by Next.js. Authentication initializes lazily so builds do not require live database access. No credentials are exposed through public environment variables.

Mutations derive identity from the server session, reject unknown input keys, check origin and rate limits, and perform related writes in transactions. Onboarding uses unique user foreign keys and conflict-safe inserts, so duplicate/concurrent requests create one profile, preferences row and completion event. Profile edits keep the canonical display name in the auth user table. User DTOs omit accounts, hashes and session tokens.

Admin services enforce the role before querying. Counts use SQL aggregates; the directory uses a 20-row page with stable ordering. Directory views and operator promotion create sanitized audit events.

Future extension points: a content engine can consume curriculum identifiers; progress and learning events already have relational foundations. Visualization, execution workers, mastery and AI remain absent until their approved phases. Do not split into microservices without a concrete operational requirement.

## Phase 2 extension

Phase 2 adds a trusted repository content engine, build-time MDX registry and authenticated learning service. See COURSE_ENGINE.md, PROGRESS_ENGINE.md and SEARCH.md. Published content is rendered on the server; only interaction state and safe question DTOs reach Client Components.

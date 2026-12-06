# Database

PostgreSQL 17 uses Drizzle and postgres-js. Runtime connections are lazily opened with a bounded pool (`max: 5`) and prepared statements disabled for pooler compatibility. Use a direct connection for migration operations.

The Better Auth 1.7.29 CLI generated `auth-schema.ts` from the admin plugin and database-backed rate-limiter configuration. Auth tables are `user`, `session`, `account`, `verification`, `rate_limit`. The sole role source is Better Auth's user role: `user` means Learner; `admin` means Admin.

Application tables: `user_profiles`, `user_preferences`, `curriculum_levels`, `curriculum_modules`, `module_prerequisites`, `user_module_progress`, `learning_events`, `audit_logs`, `mutation_limits`. Application timestamps are timezone-aware. Authentication timestamps follow the generated adapter schema.

```mermaid
erDiagram
  user ||--o{ session : owns
  user ||--o{ account : authenticates
  user ||--o| user_profiles : personalizes
  user ||--o| user_preferences : configures
  user ||--o{ user_module_progress : tracks
  user ||--o{ learning_events : records
  user ||--o{ audit_logs : acts
  curriculum_levels ||--o{ curriculum_modules : contains
  curriculum_modules ||--o{ module_prerequisites : depends
  curriculum_modules ||--o{ user_module_progress : measures
```

User IDs are text, matching Better Auth. Profile/preferences user IDs are unique. User deletion cascades to owned application and auth records; audit actors become null. Curriculum relationships restrict unsafe deletion. Module progress has a user/module unique constraint. Prerequisites use a composite key and no-self check; seed graph validation detects cycles, missing IDs and duplicate edges. Study durations, weekly frequency, enum fields and normalized usernames are constrained. Event/audit metadata is constrained to an empty JSON object for Phase 1, preventing unrestricted payload collection.

Indexes cover session/account user lookup, verification identifiers, module levels, user-event chronology and audit actors. Native unique constraints index emails, usernames, slugs and profile ownership.

Run `pnpm db:generate`, review generated SQL, then `pnpm db:migrate`. Never use schema push for production. `pnpm db:seed` is transactional and repeatable; curriculum updates do not automatically publish lessons or overwrite learner records. Test migrations and seed twice against an isolated `_test` database. No API permits writing module progress during Phase 1.

## Regenerate authentication schema

Use the matching library CLI, then review the schema diff and generate a new Drizzle migration:

```sh
pnpm dlx auth@1.7.29 generate --config packages/auth/src/schema-config.ts --adapter drizzle --dialect pg --output packages/database/src/auth-schema.ts --yes
pnpm db:generate
```

Do not replace an applied migration or regenerate against production without reviewing the change.

## Phase 2 extension

Phase 2 migration 0001 adds curriculum_lessons, lesson_prerequisites, documentation_articles, lesson_progress, lesson_reading_positions, knowledge_check_attempts, bookmarks, lesson_notes and content_revisions (23 tables total). Stable text content IDs are primary keys. Unique user/target constraints, positive version/duration checks, bounded answer/note data and an exactly-one bookmark target check are enforced. content:sync is transactional and advisory-locked, preserves progress and archives removals. Canonical MDX is not duplicated in PostgreSQL.

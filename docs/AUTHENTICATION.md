# Authentication and authorization

Better Auth 1.7.29 uses its PostgreSQL Drizzle adapter and admin plugin. Passwords require 12–128 characters and use the library's hashing implementation. Signup does not accept a product role. Email must be verified before sign-in and protected work. Verification and reset links expire after one hour. Verification auto-signs the user in and directs them to onboarding. Sign-in checks completed onboarding through server guards; returning learners go to their dashboard.

SMTP delivery includes HTML and plain text with no token logging. Mailpit captures real local emails for tests. Password recovery responds generically. Invalid, expired and reused links receive recoverable errors. Password reset revokes existing sessions. Change-password supports revoking other sessions. Settings show only safe session identifiers internally and creation/expiration dates in the UI; session tokens never reach the settings component.

Sessions expire after seven days and update after one day. Cookies are HTTP-only and SameSite=Lax; Secure is enabled for HTTPS origins. `BETTER_AUTH_URL` is the trusted canonical origin. Keep Better Auth's CSRF/origin validation enabled. Authentication rate limiting uses PostgreSQL, including stricter sign-in/signup and recovery/resend rules. Application mutations use an atomic PostgreSQL upsert limiter keyed by authenticated user.

Server helpers: `getCurrentSession`, `getCurrentUser`, `requireAuthenticatedUser`, `requireVerifiedUser`, `requireCompletedOnboarding`, `requireAdmin`. Every protected data service checks its own authorization; layouts also gate navigation. Learners cannot update IDs, roles, verified status or ownership through strict Zod inputs.

Administrator setup: register, verify, then `pnpm admin:init email`. This trusted local operator command promotes only that account and records an audit log. Never expose it as a public endpoint, and never commit credentials.

Incomplete onboarding drafts contain only learning preferences in localStorage, keyed by user ID. Authentication tokens/passwords are never stored there. Successful completion removes the draft. Email changes, avatar upload and account deletion are explicitly unavailable in this phase.

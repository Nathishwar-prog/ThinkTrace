# Security

Use private repository security reporting when available; do not post exploitable details or secrets in public issues. No reporting email address is invented.

Authentication uses Better Auth hashing, expiring verified sessions, HTTP-only cookies, trusted origins, email verification and revocable password recovery. PostgreSQL-backed rate limits apply to auth and user mutations. Strict Zod schemas reject privileged fields. Server services enforce user identity and roles. Parameterized Drizzle queries avoid concatenated SQL input. Profile content is rendered as text. External avatar fetching/uploads and arbitrary code execution are absent.

Application mutations require same-origin JSON and bounded input. Health responses reveal no credentials. Normal error logs contain event identifiers rather than SQL/request/token contents. SMTP links never enter normal logs. Test reports/traces are ignored; screenshots contain only synthetic accounts.

Never commit `.env`, live URLs containing passwords, tokens or service keys. Never run integration/E2E tests against production. Administrator initialization is a trusted operator script requiring an existing verified account.

This is not a claim of perfect security. Production still requires HTTPS, verified email delivery, backups, monitoring, abuse controls, cleanup/retention and dependency maintenance. The CSP currently allows inline hydration scripts/styles; review nonce-based hardening before higher-risk content features. Full penetration testing and cross-browser accessibility audits are outside the verified local foundation scope.

# Deployment

Phase 1 is deployable as a Next.js Node application; no production resources are created by the implementation. For Vercel, select `apps/web` in the monorepo, use the pinned pnpm version and Node 22/24, and build with its Next.js build script (or root `pnpm build` with appropriate output configuration). Source workspace packages are transpiled by Next.

Set `NEXT_PUBLIC_APP_URL` and `BETTER_AUTH_URL` to the exact HTTPS canonical origin, a newly generated `BETTER_AUTH_SECRET`, Neon pooled `DATABASE_URL`, direct `DATABASE_URL_DIRECT` for operator migration jobs, and verified transactional SMTP credentials. Never expose private variables with a NEXT_PUBLIC prefix. Production environments must not load test credentials or use Mailpit.

Apply reviewed migrations using the direct connection before switching traffic. Seed curriculum once, and safely rerun when metadata evolves. Never auto-run destructive changes or seed synthetic test accounts in production. Back up and rehearse restoration first.

Production checklist: HTTPS and secure cookies; correct trusted origin; SMTP domain verification/SPF/DKIM/DMARC; least-privilege database roles; backups/restores; pool/concurrency sizing; durable PostgreSQL rate limiter; edge abuse protection; log redaction/retention; secret rotation; dependency updates; error monitoring without request secrets; review CSP inline allowances; test real hosted verification/reset callbacks. Schedule cleanup of expired auth data and mutation limiter rows to bound storage. Set HSTS at the HTTPS hosting edge after confirming all subdomains/redirects.

CI requires no production secrets. It supplies ephemeral local service credentials. Protect the main branch with required CI and review policies as appropriate. Tag `v0.1.0` only after Phase 1 verification, and assign a distinct reviewed release tag for each future authorized phase.

## Phase 2 extension

Phase 2 release order: install frozen dependencies; generate/validate content; run checks and build; apply reviewed migrations through the authorized direct database connection; seed metadata; synchronize content twice; then start the built app. Generated artifacts must match the release source. No production deployment is authorized by the implementation request. Java/Python/C++ are CI author-verification tools, not web request execution services.

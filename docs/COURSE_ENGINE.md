# Course engine

Trusted MDX and sibling JSON metadata live in `content/courses` and `content/documentation`. Stable IDs survive title and filename changes. `packages/content-engine` validates metadata, references, ordering, publication status and prerequisite cycles. `scripts/content.ts` compiles local MDX to ESM with the official MDX compiler; no runtime evaluation, remote MDX, user-code execution or filesystem path derived from a request is used.

The generated registry is an explicit whitelist under `apps/web/generated` (ignored, recreated before build). Only PUBLISHED entries enter it. Draft and archived text, answer keys and private data are excluded from search and learner DTOs. A module is available when its four required initial lessons are published. Other curriculum modules remain planned. Prerequisites guide exploration, never lock access.

`/learn` filters forty modules by level, difficulty, availability, completion and text. `/learn/[module]/[lesson]` validates the complete route, renders the registry entry and supplies safe question DTOs. Module order and lesson order determine navigation. `/docs/[...slug]` provides independent reference pages. The lesson workspace collapses secondary navigation on smaller screens and offers focus mode, reading position, related references and previous/next links.

A Next.js streamed `notFound()` response may have status 200 after headers are committed. Invalid content still renders the not-found view, has no lesson body and includes noindex metadata. APIs return explicit 404 for unavailable targets.

Publication lifecycle: DRAFT → REVIEW → PUBLISHED → ARCHIVED. Run validation, technical review and the full quality gate before changing publication status. Repository review is the editorial workflow; the admin overview is read-only, not a CMS.

# Progress engine

`apps/web/lib/server/learning.ts` centralizes authenticated learning operations. Identity comes from verified, onboarded sessions; client user IDs are rejected. GET operations are read-only. Opening a lesson starts an authenticated POST from the client and preserves any prior completion.

Absence means NOT_STARTED. Opening creates IN_PROGRESS; completion requires an explicit request and a successful attempt for every required current-version question. Answers are evaluated on the server, never inferred from scroll position. Retrying is allowed and attempts retain version, bounded answer, hint count and request ID. Duplicate request IDs with different payloads are rejected.

Transactions and user/module advisory locks serialize completion and module updates. Unique user/lesson constraints prevent duplicate progress. Module completion counts current published lessons only; empty modules report zero, never a division error. Real start/check/completion/bookmark events are persisted without scroll noise.

Reading position is separate: heading, normalized percentage and content version. Updates are throttled to once per fifteen seconds of scrolling. A saved heading is restored only if it still exists; an explicit URL hash takes precedence. Failures are visible and do not claim completion.

Historical completion remains after revisions. A newer lesson version shows an update notice; new completion requests validate current question versions. Synchronization archives retired content rather than deleting progress. Recommendations choose the most recent incomplete published lesson, next incomplete lesson in the current module, a suitable module from the selected experience level, then the first unfinished foundational lesson. They are deterministic suggestions, not AI or skill assessment.

Bookmarks enforce exactly one target and unique user/target pairs. Notes are private plain text with 120-character titles and 4,000-character bodies; saves are explicit, errors preserve edits, navigation warns about unsaved changes, and deletion requires confirmation. Every update/delete is scoped to the owner.

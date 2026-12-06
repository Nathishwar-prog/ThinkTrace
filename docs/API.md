# API

Application JSON responses use `{ "success": true, "data": ... }` or `{ "success": false, "error": { "code": "...", "message": "..." } }`. Better Auth retains its own response format at `/api/auth/*`.

| Endpoint                        | Authorization    | Purpose                                            |
| ------------------------------- | ---------------- | -------------------------------------------------- |
| GET `/api/health`               | Public           | Minimal process health, no infrastructure details  |
| GET `/api/curriculum`           | Public           | Persisted levels/modules with prerequisites        |
| GET `/api/me`                   | Verified session | Safe own-user/profile/preferences/activity DTO     |
| GET `/api/me/preferences`       | Verified session | Own appearance preferences                         |
| PATCH `/api/me/profile`         | Verified session | `name`, `username`, `bio`                          |
| PATCH `/api/me/learning`        | Verified session | Experience, language, goal, study rhythm, timezone |
| PATCH `/api/me/preferences`     | Verified session | Theme, motion, sidebar, future email opt-in        |
| POST `/api/onboarding/complete` | Verified session | Atomic, idempotent profile/preferences creation    |

Mutation requests require JSON and an Origin matching `BETTER_AUTH_URL`. Maximum application payload is 8 KiB. Unknown keys are rejected. User IDs and roles are never accepted. A client cannot complete unavailable modules. Admin pages use protected server services, not redundant public APIs.

Example onboarding/learning body:

```json
{
  "experienceLevel": "BEGINNER",
  "primaryLanguage": "PYTHON",
  "learningGoal": "LEARN_DSA",
  "dailyStudyMinutes": 30,
  "weeklyStudyDays": 5,
  "timezone": "Asia/Kolkata"
}
```

Preference body:

```json
{
  "theme": "SYSTEM",
  "reducedMotionPreference": "SYSTEM",
  "sidebarCollapsed": false,
  "emailLearningUpdates": false
}
```

Errors: 400 invalid JSON, 401 unauthenticated, 403 unverified/invalid origin, 409 conflict/onboarding required, 413 oversized payload, 415 wrong content type, 422 validation, 429 rate limit, 500 safe unexpected error. No stack traces or database errors are returned. Auth endpoints include email signup/signin, signout, get-session, verification/resend, request-password-reset/reset-password, change-password, list-sessions and revoke-other-sessions; use the typed Better Auth client rather than duplicating its protocol.

## Phase 2 extension

Phase 2: GET /api/learning returns the current learner’s progress, bookmarks, notes, positions and recommendation. POST /api/learning accepts a strict discriminated action: start, complete, position, attempt, bookmark, note-save or note-delete. Identity is session-derived, mutation origin/body limits remain enforced, and durable rate limiting applies. GET /api/search?q= returns up to fifteen published results. See learning.ts for exact validated contracts. Content routes and /admin/content enforce existing learner/admin guards.

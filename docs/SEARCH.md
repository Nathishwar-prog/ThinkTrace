# Published content search

MiniSearch is generated at build time from published module/lesson/reference metadata, headings, tags, descriptions and selected body text. The generated index remains server-side and is served through authenticated `/api/search?q=...` results, not an unrestricted public asset.

Ranking weights title 12, headings 7, tags 5, description 3 and body 1; exact title matches are prioritized. Matching is case-insensitive with prefix support and bounded fuzzy matching. Queries are limited to 100 characters and results to fifteen. Private notes, learner records, auth data, drafts, archived sources and answer keys never enter the index.

Ctrl/Cmd+K extends the workspace dialog with content results and existing page/module navigation. Arrow keys navigate result links; Tab and Enter remain available. Mobile uses the same dialog. Documentation has a dedicated search box, empty/results/error states and protection against stale network responses. Shared search responses use no-store through the authenticated API wrapper.

Run `pnpm content:index` to rebuild deterministically; `pnpm build` also regenerates content. Tests cover binary search, O(n), prefixes, typo tolerance and exclusion of a synthetic draft. No external search cluster, vector database or AI service is used.

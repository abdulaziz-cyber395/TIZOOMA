# TIZOOMA — Changelog

## 2026-12-16

- Promoted habit tracking to the primary product: Today, My Habits, Calendar, Statistics and Settings.
- Added authenticated calendar/history and daily, weekly and monthly statistics experiences with honest comparisons.
- Added factual personal milestones derived only from saved, eligible habit sessions.
- Corrected post-auth redirect allowlisting for the current habit routes and password reset.
- Preserved legacy personal-development routes and user records while removing them from primary navigation.
- Updated approved product requirements, information architecture, Today screen specification and decision log.
- Kept habit schema changes additive and owner-scoped through Supabase RLS.
- Reclaimed 497.2 MiB by clearing ignored `.next` output; generated build files were recreated for release validation.
- Set the production build script to use Webpack after the default Turbopack build failed during page-data collection.

## 2026-12-14

- Added a local-first Goals route with create, edit, status, delete and milestone support.
- Connected Active Goals navigation and dashboard summaries to `/goals`.
- Marked Phase 2 Personal Direction complete as a browser-tested local-first prototype.
- Refined the glassmorphic dashboard surfaces and added optimized photographic direction assets.
- Marked Phase 3 Goals complete as a browser-tested local-first prototype.
- Marked Phase 4 Challenges complete as a browser-tested local-first prototype.
- Marked Phase 5 Journal complete as a browser-tested local-first prototype.
- Replaced Inter and Geist UI font usage with Manrope through `next/font/google`.
- Improved dark/light theme contrast, translucent surfaces and consistent navigation.
- Added active route state to desktop and mobile navigation.
- Added authenticated Supabase load/save adapters for Direction, Goals, Challenges and Journal.
- Added server-side authentication guards to private feature pages.
- Verified the live Supabase project through database lint and security/performance advisors.
- Added Supabase browser/server clients and email magic-link authentication.
- Added an RLS-protected private data migration.
- Added server-side Gemini/Groq provider adapters and the `/api/companion` endpoint.
- Added the Companion screen with sign-in gating and explicit context sharing.
- Added a Personal Direction page for a chosen name, personal vision, values and principles.
- Added local-first direction persistence and dashboard summary rendering.
- Added add, edit, reorder and archive controls for values and principles.
- Connected My Direction navigation to `/direction`.
- Established the first authoritative development roadmap and current Phase 1 status.
- Added approved decision and changelog records.
- Removed hard-coded owner, goal, challenge, reflection and development preview content from the dashboard.
- Removed the prototype-only mock dashboard data module.
- Added honest empty-state copy for Personal Direction and Goals.
- Corrected the mobile theme control so it cycles among light, dark and system themes.
- Removed the top-bar “Preview data” label from the dashboard.

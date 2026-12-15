# TIZOOMA — Decision Log

**Last reviewed:** 14 December 2026

## Approved decisions

### 2026-12-14 — Dashboard foundation uses real data rules

The dashboard must not display fabricated owner names, goals, reflections or progress. During the foundation phase, unavailable data must be represented by honest empty states. This decision follows `dashboard-design.md` and `product-requirements.md`.

### 2026-12-14 — Netlify remains the deployment target

Netlify is the approved deployment platform and supersedes the historical Vercel recommendation. Supabase remains the database, authentication and storage provider. This decision follows `application-architecture.md`.

### 2026-12-14 — AI remains deferred

The companion and AI provider integration remain out of the foundation milestone. Core UI must work without AI, and no companion response may be shown as if it were generated or connected.

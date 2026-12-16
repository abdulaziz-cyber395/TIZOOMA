# TIZOOMA — Decision Log

**Last reviewed:** 16 December 2026

## Approved decisions

### 2026-12-16 — Habit tracking becomes the primary product

TIZOOMA's core areas are Today, My Habits, Calendar, Statistics and Settings. Habit tracking now takes priority over the previously proposed personal-development modules. Preserve existing user records and authentication/security foundations; migrations remain additive. Completion comparisons use equivalent elapsed periods and display only when both periods contain planned activity.

### 2026-12-16 — Keep milestones factual and defer reminders and year heatmap

Statistics may surface factual personal milestones derived from saved activity, without badges, rankings or pressure. Scheduled reminders and a year-view heatmap are deferred from the initial production release; the month calendar, weekly review and saved-record statistics remain in scope.

### 2026-12-15 — Earth & Clay identity and dashboard composition

Following browser review, use the official warm sand, cream, charcoal, earth-black and terracotta palette in `design-system.md`, with contrast-adjusted text and restrained corners. Home uses a photo-free welcome surface, honest routine performance and direct links to connected personal-development areas. Hide Next.js's idle development indicator in local pages while leaving build/runtime diagnostics available.

### 2026-12-15 — Habit tracking is a core product capability

TIZOOMA combines practical routine tracking with goals, direction, challenges, development and reflection. Completion rates use completed scheduled sessions divided by planned sessions; partial records are separate, unscheduled and paused days are excluded, and encouragement is based only on recorded data. Timezone-aware daily boundaries and owner-scoped RLS protect the integrity and privacy of tracking data.

### 2026-12-14 — Dashboard foundation uses real data rules

The dashboard must not display fabricated owner names, goals, reflections or progress. During the foundation phase, unavailable data must be represented by honest empty states. This decision follows `dashboard-design.md` and `product-requirements.md`.

### 2026-12-14 — Netlify remains the deployment target

Netlify is the approved deployment platform and supersedes the historical Vercel recommendation. Supabase remains the database, authentication and storage provider. This decision follows `application-architecture.md`.

### 2026-12-14 — AI remains deferred

The companion and AI provider integration remain out of the foundation milestone. Core UI must work without AI, and no companion response may be shown as if it were generated or connected.

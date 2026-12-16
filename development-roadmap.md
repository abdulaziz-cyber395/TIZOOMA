# TIZOOMA — Development Roadmap

**Version:** 1.1
**Status:** Active
**Last reviewed:** 14 December 2026

## Current milestone

**Production release of the primary habit tracker**

Status: **IN PROGRESS — release validation and deployment**

The release scope is Today, My Habits, Calendar, Statistics and Settings, backed by authenticated Supabase persistence and owner-scoped RLS. Flexible schedules, pause/resume, templates, weekly review, streak history, factual milestones and JSON export are included. The owner confirmed production configuration and migrations are ready.

Scheduled reminders and a year-view heatmap are deferred. Achievements remain factual summaries only; badges, rankings and pressure copy are out of scope.

## Phase overview

| Phase | Objective | Status |
|---|---|---|
| 1. Foundation and dashboard | App shell, themes, navigation and Today | Complete |
| 2–6. Personal-development modules | Retained secondary routes and records | Existing |
| 7. Intelligent companion | Optional AI integration | Deferred |
| 8. Habit tracking and insights | Schedules, records, calendar, statistics and export | Complete |
| 9. Testing, security and deployment | Release checks and Netlify production deploy | In progress |

The detailed phase notes below preserve the history of the earlier personal-growth prototype. The current release scope and acceptance criteria are governed by the 16 December 2026 decision log and product requirements.

## Authentication and AI setup

- [x] Add Supabase browser and server clients.
- [x] Add email magic-link sign-in and auth callback.
- [x] Add private-data SQL schema and RLS policies.
- [x] Add a provider-neutral Gemini/Groq server adapter.
- [x] Add server authentication and input validation for the companion.
- [x] Add the Companion UI with explicit context sharing.
- [ ] Apply `20261215000000_initial_private_schema.sql` in the Supabase SQL Editor.
- [ ] Configure Supabase email redirect URLs for local and deployed hosts.
- [ ] Test a real magic-link sign-in.
- [ ] Test Gemini or Groq through an authenticated request.

## Phase 1 tasks

- [x] Initialize Next.js App Router, TypeScript and Tailwind CSS.
- [x] Add the dark-first TIZOOMA palette and light theme variables.
- [x] Add desktop sidebar and mobile bottom navigation.
- [x] Add a responsive dashboard composition.
- [x] Add a persisted dark, light and system theme control.
- [x] Remove fabricated dashboard owner and activity content.
- [ ] Replace placeholder navigation destinations with real application routes.
- [x] Remove prototype-only mock data modules from the dashboard foundation.
- [ ] Add focused foundation tests for theme and responsive navigation behavior.
- [ ] Run lint, TypeScript and production build validation.
- [ ] Complete the visual review at 320 px, 375 px, tablet and desktop widths.
- [ ] Add no-data and image-failure states to the dashboard.

## Acceptance criteria

1. The dashboard shows only real or explicitly unavailable data.
2. Mobile and desktop navigation expose the approved core areas.
3. Dark, light and system themes work and remain readable.
4. 320 px layouts avoid horizontal scrolling and nested scrolling.
5. Keyboard and screen-reader interactions are usable.
6. Missing image assets do not remove panel readability.
7. The foundation passes lint, TypeScript and production build checks.

## Phase 2 tasks

- [x] Create a Personal Direction route.
- [x] Add editable owner name and personal vision fields.
- [x] Add values with edit and archive controls.
- [x] Add principles with edit and archive controls.
- [x] Support reordering active values and principles.
- [x] Save direction data locally and show a saved confirmation.
- [x] Surface the personal vision on the dashboard when available.
- [x] Test create, edit, reorder, archive and reload behavior in a browser.
- [x] Verify desktop and mobile layouts and keyboard access.
- [ ] Configure remote persistence and authenticated private access.

**Status: COMPLETE — local-first prototype**

**Persistence boundary:** Phase 2 currently uses browser local storage because Supabase credentials and authentication are not configured. It must not be represented as completed remote persistence or account-private storage.

## Phase 3 tasks

- [x] Create a Goals route.
- [x] Add goal reason, desired outcome and timeframe fields.
- [x] Add active, paused, completed and archived goal statuses.
- [x] Add and delete goals.
- [x] Add milestone titles and due dates.
- [x] Add milestone completion and browser reload verification.
- [x] Verify desktop and mobile layouts.
- [ ] Configure remote persistence and authenticated private access.

**Status: COMPLETE — local-first prototype**

## Phase 4 tasks

- [x] Create a Challenges route.
- [x] Add challenge context, contributing factors and constraints.
- [x] Add controllable factors and possible responses.
- [x] Add a chosen next step and outcome review.
- [x] Support open, exploring, action planned, reviewing, resolved, ongoing and archived statuses.
- [x] Add browser reload and mobile layout verification.

**Status: COMPLETE — local-first prototype**

## Phase 5 tasks

- [x] Create a Journal route.
- [x] Add free-form journal entries with titles and dates.
- [x] Add optional search and entry editing.
- [x] Add delete and reload behavior.
- [x] Add a weekly reflection with moved forward, difficult, learned and change sections.
- [x] Verify browser save, reload and mobile overflow behavior.

**Status: COMPLETE — local-first prototype**

## Current release validation

- Habit metrics tests, migration/RLS validation and ESLint pass.
- The production Next.js build passes with the bundled Webpack builder.
- Production Supabase environment, Auth redirects and migrations are confirmed by the owner; do not store their values in this document.
- A real authenticated sign-in and database-write smoke test remains dependent on the production account/session.

## Remaining release gate

- Publish the validated release commit to the production `main` branch and verify the resulting Netlify deployment.
- Confirm authenticated sign-in and habit create/check-in against production after deployment.
- Reminders and year-view heatmap remain deferred.

Image source/licence documentation remains a separate asset-maintenance task and is not a blocker for the habit-tracker release.

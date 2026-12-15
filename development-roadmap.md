# TIZOOMA — Development Roadmap

**Version:** 1.1
**Status:** Active
**Last reviewed:** 14 December 2026

## Current milestone

**Phase 2: Personal identity and direction**

Status: **IN PROGRESS**

The application foundation and dashboard are implemented. Phase 2 now provides a local-first Personal Direction screen for a personal vision, values and principles.

## Phase overview

| Phase | Objective | Status |
|---|---|---|
| 1. Foundation and dashboard | App shell, design tokens, navigation, themes and dashboard | Complete |
| 2. Personal identity and direction | Profile, vision, values, principles and direction | Complete |
| 3. Goals and personal projects | Persistent goals, milestones and next actions | Complete |
| 4. Personal challenges | Challenge capture, action planning and review | Complete |
| 5. Journal and reflection | Persistent entries, prompts and weekly review | Complete |
| 6. Learning and development | Skills, plans, practice and evidence | Not started |
| 7. Intelligent companion | Opt-in server-side AI and explicit confirmations | In progress |
| 8. Integration and insights | Cross-feature dashboard and companion context | Not started |
| 9. Testing, security and deployment | End-to-end testing, RLS, accessibility and Netlify release | Not started |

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

## Testing status

**Status: VISUAL AND BACKEND REFINEMENT IN PROGRESS**

- Manrope is installed through `next/font/google`.
- Supabase Auth and private-route guards are implemented.
- Existing Direction, Goals, Challenges and Journal editors include authenticated Supabase load/save adapters.
- Remote Supabase database lint and advisors have been run.
- Production build, lint, TypeScript and migration security validation pass.
- A real authenticated end-to-end sign-in and database write test requires a test account/session.

## Known issues

- Supabase authentication and persistence are not yet configured.
- Most navigation destinations are prototype anchors rather than application routes.
- Supabase and authentication are not configured, so Phase 2 and 3 persistence is local to the browser.
- Image licences and optimization variants are not fully recorded.

## Dependencies and next work

1. Restore Node.js/npm to the development PATH or invoke a known local runtime.
2. Run and resolve lint, TypeScript and build validation.
3. Perform responsive and theme review.
4. Choose whether to implement static foundation routes or begin Supabase-backed Personal Direction first.

# TIZOOMA — Information Architecture

**Version:** 2.0  
**Status:** Approved product navigation  
**Date:** 16 December 2026

## 1. Core areas

| Area | Route | Purpose |
|---|---|---|
| Today | `/` | See the habits scheduled for the current local date and record activity. |
| My Habits | `/habits` | Create, schedule, edit, pause, resume and archive habits. |
| Calendar | `/calendar` | Review dated activity and update historical check-ins. |
| Statistics | `/statistics` | Understand daily, weekly and monthly planned-versus-recorded performance. |
| Settings | `/settings` | Theme, account, privacy and data export. |

## 2. Navigation

- Keep these five destinations visible on every screen.
- Desktop uses a persistent sidebar with Settings separated visually when appropriate and sign-out available.
- Mobile uses a five-item bottom navigation with direct access to Settings; do not hide core areas in a More drawer.
- Mark the current destination visibly and with `aria-current`.
- Retain `/routines` as a compatibility redirect to `/habits`.
- Require an authenticated owner for every private route.

## 3. Habit information model

- A **habit** has a title, optional context and measurement target, schedule, timezone, and lifecycle status.
- A **schedule** is daily, selected weekdays, or a flexible number of sessions per week.
- A **session record** belongs to one habit and one local calendar date, with completed, partial or missed status and optional quantity, duration and note.
- A **pause period** has a start and optional resume date; paused dates are not planned failures.
- A habit can link to retained goal or development records when useful. Links are optional and do not change the core workflow.

## 4. Screen hierarchy

### Today

Page heading and local date → today's scheduled habits → quick complete/partial/missed controls → optional session details → flexible weekly targets and paused habits where relevant.

### My Habits

Create/edit form → active habits and schedules → pause/resume/archive controls → paused and archived habits with their history retained.

### Calendar

Month navigation and activity markers → selected-date summary → that date's scheduled habits and saved records → controls to correct a historical record.

### Statistics

Daily, week-to-date and month-to-date cards → eight-week trend → comparable period changes with calculation and timeframe → empty states where schedules or records are insufficient.

### Settings

Appearance → privacy and timezone explanation → account sign-out → export of current and retained historical records.

## 5. Truth and privacy rules

- Show saved data only. A missing record is not displayed as a saved completion.
- Completion rate means completed planned sessions divided by planned sessions. Report partial and missed separately.
- Flexible weekly targets are measured per eligible week, not as daily schedules.
- Unscheduled and paused dates are excluded from planning and streak continuity.
- Use each habit's saved IANA timezone for local day boundaries.
- Keep notes and private habit details out of general activity feeds and analytics labels.
- Historical direction, goals, journal, challenge, development and companion routes/data may remain available for compatibility, but are no longer primary navigation or dashboard destinations.

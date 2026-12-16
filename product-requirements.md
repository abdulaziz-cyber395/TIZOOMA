# TIZOOMA — Product Requirements

**Version:** 2.0  
**Status:** Approved product direction  
**Date:** 16 December 2026  
**Product type:** Private, single-owner habit-tracking web application

## 1. Product direction

TIZOOMA is a complete, conventional habit tracker with a calm, premium Earth & Clay identity. It helps one authenticated owner create habits, record daily or partial progress, review activity history and make practical adjustments. Performance numbers describe planned activity; they do not measure personal worth.

The five core areas are **Today, My Habits, Calendar, Statistics, and Settings**. Previously developed direction, goal, challenge, learning, journal and companion functionality is secondary to these experiences. Existing records and security protections must be preserved; this product change does not authorize deleting user data or dropping schema.

## 2. Product principles

1. **Honest records:** show only saved activity and identify the timeframe and calculation for every performance metric.
2. **Flexible practice:** support daily, selected-day and flexible weekly-target schedules, plus pause and resume.
3. **Progress without shame:** display streaks only as descriptive history; never add badges, leaderboards, pressure copy or streak-loss warnings.
4. **User control:** people can create, edit, pause, resume, archive and update records; no autonomous changes occur.
5. **Private by default:** require authentication and enforce owner-scoped access through Supabase RLS.
6. **Works without AI:** habit tracking, history and analytics are complete without any AI or paid service.
7. **Mobile-first clarity:** keep daily check-ins quick, touch targets usable and screens free of nested or horizontal scrolling.

## 3. Core requirements

### 3.1 Today

- Show active habits scheduled for today in the owner's saved IANA timezone.
- Record a habit as completed, partial or missed where applicable; weekly-target habits can be recorded as completed or partial on a chosen day.
- Allow optional quantity, duration and note for a check-in.
- Update the existing record for the same habit and local date rather than creating a duplicate.
- Keep rest days, unscheduled days and paused periods out of planned-session failure counts.
- Offer a useful empty state and a direct action to create the first habit.

### 3.2 My Habits

- Create habits with a name, description, optional purpose/category, start date and daily, selected-day or flexible weekly-target schedule.
- Support optional target quantity/unit and duration.
- Edit, pause, resume and archive habits without deleting their history.
- Preserve pause periods so paused days are excluded from planning and streak continuity.
- Keep prior personal-development links optional and non-blocking; existing linked records must not be removed.

### 3.3 Calendar

- Present a navigable month calendar with saved completed, partial and missed records.
- Select a date to review its saved check-ins and update records for habits that were scheduled and active on that date.
- Do not allow future-dated check-ins or count days outside the schedule, before a habit start, after archive, or during pauses.
- Show an explicit empty state when there is no saved activity for a date.

### 3.4 Statistics

- Show daily, week-to-date and month-to-date activity from saved schedules and check-ins.
- Compute completion as completed planned sessions divided by planned sessions; show partial and missed counts separately.
- Count flexible weekly targets against their target per eligible week, not against every weekday.
- Exclude unscheduled and paused dates; use Monday-based weeks and each habit's saved timezone.
- Show weekly and monthly comparisons only when both comparable periods have planned sessions. Compare week-to-date with the same days in the preceding week, and month-to-date with the same dates in the preceding month.
- Describe differences in percentage points and state the timeframe. Do not show synthetic, estimated or sample performance.
- Calculate current and best streaks from scheduled sessions, preserving continuity across unscheduled and paused dates.
- Show factual personal milestones derived from saved sessions, such as first completion, most-practiced habit and longest completed streak; do not use badges, rankings or pressure copy.

### 3.5 Settings

- Provide dark, light and system themes with a considered Earth & Clay palette.
- Explain private storage and timezone behavior; include account sign-out.
- Allow download of a usable JSON export including habits, pause periods, session history and any retained legacy records.
- Do not expose credentials or require paid services.

## 4. Data and security

- Keep Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui; keep Supabase Auth and PostgreSQL as the persistence layer.
- Habit, pause and session migrations are additive. Never drop existing tables or columns or modify production data as part of implementation.
- Enable RLS on each new personal-data table. Policies must require `auth.uid() = owner_id` for reads and writes; linked records must not cross owners.
- Validate values in the database as well as the interface. Use the authenticated user's identity and never accept a client-supplied owner identity as authority.
- Do not expose service-role keys or other secrets to browser code.
- Do not log personal notes unnecessarily. No habit data is sent to AI.
- Preserve the existing authentication flow and historical personal records.

## 5. Experience and design

- Primary navigation is Today, My Habits, Calendar, Statistics and Settings on both desktop and mobile.
- Use desktop sidebar navigation and a five-item mobile bottom bar; Settings remains clearly available.
- Follow the approved Earth & Clay design system: warm sand and cream, charcoal and earth-black, restrained terracotta and selective premium glassmorphism.
- Use accessible semantic structure, keyboard controls, visible focus, reduced-motion support, readable contrast and comfortable touch targets (WCAG 2.2 AA baseline).
- Keep mobile layouts usable from 320 CSS pixels without horizontal scrolling.

## 6. Validation and success

TIZOOMA is usable when an authenticated owner can create and schedule habits, record complete or partial practice, revise records, inspect historical days, pause and resume habits, understand truthful daily/weekly/monthly performance, and export private data on desktop and mobile.

Focused tests cover scheduling boundaries, paused periods, timezones, partial/missed counts, flexible weekly targets and streak continuity. Run the smallest relevant validation for changes and address failures before delivery.

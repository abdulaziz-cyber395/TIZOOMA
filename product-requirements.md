# TIZOOMA — Product Requirements Document

**Version:** 1.0  
**Status:** Initial product baseline  
**Date:** 14 December 2026  
**Product type:** Private personal-growth web application, personal use first

## 1. Purpose

This document converts the product vision into requirements that can guide design, implementation and testing. TIZOOMA is a personal-growth companion: it helps its owner clarify direction, pursue meaningful goals, develop capabilities, work through challenges, reflect and adjust plans.

It is not intended to be a conventional habit tracker, task manager, therapy product, social network or learning-management system.

## 2. Product problem

Many habit trackers reduce progress to repeated check-ins, streaks, completion rates and reminders. These may help with specific routines, but they do not by themselves help someone:

- clarify what matters and why;
- translate an ambition into a realistic path;
- understand the causes and context of an obstacle;
- decide what to do when the original plan stops working;
- develop the knowledge or skill required by a goal;
- learn from experience and adapt future action.

TIZOOMA should connect these activities into one coherent personal workspace.

## 3. Product outcome

The primary outcome is not a high task-completion score. It is improved ability to make intentional decisions and take meaningful next steps toward personally chosen aims.

A successful session may mean the owner clarified a problem, reconsidered an unrealistic goal, captured a useful reflection, learned something important or chose a practical next action. It does not require daily use or a streak.

## 4. Product principles

1. **User agency:** the owner chooses goals, priorities, plans and what to share with the companion.
2. **Understanding before advice:** the system should help define the actual problem before proposing a solution.
3. **Progress over performance theatre:** do not treat streaks, badges or activity counts as the measure of personal worth.
4. **Adaptation over perfection:** support pausing, revising and restarting without shame.
5. **Connected context:** goals, milestones, challenges, learning and reflections should be linkable where useful.
6. **Private by default:** personal content is private and should not be processed by external AI unless the relevant feature is enabled and the data sharing is clear.
7. **Calm usability:** the interface should be simple, mobile-friendly, fast and visually aligned with the approved design system.
8. **Truthful assistance:** AI must communicate uncertainty and must not pretend to know more about the user than the stored, permitted context supports.

## 5. Primary user and usage assumptions

### Initial user

One owner using TIZOOMA for personal development. Do not build public profiles, teams, follower systems, social feeds, public sharing or complex multi-tenant administration into the first release.

### Usage assumptions

- Sessions may be short or long.
- The owner may use a phone more often than a desktop, so mobile experience is first-class.
- Some days may have no activity; the system must not treat absence as failure.
- The owner may want to write freely rather than follow a rigid form.
- AI may be unavailable, disabled or too expensive; the core application must remain useful without it.

## 6. Product capability requirements

### 6.1 Personal direction

The system must allow the owner to record and revise a personal vision, values, principles and areas of life or development that matter to them. These should be editable over time rather than treated as a fixed personality assessment.

**Acceptance criteria:**
- Owner can create and edit a personal direction statement.
- Owner can add, edit, reorder and archive values or guiding principles.
- Owner can view the date a statement was last updated.
- No automated personality label or diagnostic result is presented as fact.

### 6.2 Goals and projects

The system must support meaningful goals with a reason, desired outcome, timeframe, status, milestones and optional next actions.

**Acceptance criteria:**
- Owner can create, read, update, pause, complete and archive a goal.
- A goal can have multiple milestones.
- A milestone can have optional due dates and notes.
- Owner can record a concrete next action.
- Progress must not rely only on streaks or daily activity counts.
- A goal can be revised when circumstances change.

### 6.3 Challenges

The system must provide a structured but non-prescriptive space to examine obstacles and decide what to try next.

**Acceptance criteria:**
- Owner can capture a challenge in their own words.
- The experience can guide the owner through context, contributing factors, constraints, what is controllable, possible responses and a chosen next step.
- Owner can record an outcome and review what was learned.
- Challenge status can be open, exploring, action planned, reviewing, resolved, ongoing or archived.
- The system must not diagnose a mental-health condition or imply that every problem can be solved by productivity techniques.

### 6.4 Personal development and learning

The system must help the owner connect a capability they want to improve with learning and practice.

**Acceptance criteria:**
- Owner can create a development area or skill.
- Owner can record why it matters and what improvement would look like.
- Owner can maintain a simple learning plan and record practice or learning sessions.
- A learning activity can be linked to a goal when useful.
- The first version does not need a full course platform, quiz engine or public content library.

### 6.5 Journal and reflection

The system must provide a private, comfortable place to capture thoughts and review experiences.

**Acceptance criteria:**
- Owner can create, edit, search and delete journal entries.
- Free writing must be supported; prompts are optional.
- Entries may be linked to a goal, challenge or development area.
- Weekly reflection can help review what moved forward, what was difficult, what was learned and what should change.
- Journaling must not be forced daily.
- The application must clearly communicate whether content is stored locally or remotely and whether it is shared with AI.

### 6.6 Personal companion

A future AI companion should help the owner think through a question, clarify a challenge, plan next steps and reflect on progress using relevant context selected under the product's privacy rules.

**Acceptance criteria:**
- AI use is optional and can be disabled.
- Companion requests are processed server-side; API keys are never exposed to the browser.
- The owner can start a conversation without sharing the entire journal or all records.
- Context shared with AI is limited to what is needed and disclosed.
- The companion distinguishes suggestions from facts and signals uncertainty.
- It cannot silently change goals, delete records or make decisions on the owner's behalf.
- Proposed changes require explicit confirmation.
- Conversation and memory controls must be available to the owner.
- The companion is not represented as a therapist, clinician, lawyer or financial adviser.

### 6.7 Dashboard

The dashboard should orient the owner and surface a small number of useful items, not become an analytics wall.

**Acceptance criteria:**
- Shows a personal welcome and current focus where available.
- Provides access to the main product areas.
- Shows a small, selected view of active goals, a relevant challenge or recent reflection only when data exists.
- Provides a quick way to capture a thought or open the companion.
- Does not fabricate progress when there is no data.
- Does not overload the page with charts, streaks or decorative cards.

## 7. Cross-cutting functional requirements

- Theme preference: dark, light or system; persistent between sessions.
- Authentication: private access to the owner's records.
- Data operations: create, view, edit and delete personal records with clear feedback.
- Search: search personal content where practical, with access limited to the owner.
- Export: provide a way to export core personal data in a usable format.
- Backup: maintain a separate backup process for the Supabase Free tier.
- Empty states: explain what a section is for and offer one clear starting action.
- Error states: explain what failed and how to recover without exposing internal details.
- Responsive behaviour: support small phones, larger phones, tablets and desktop.

## 8. Non-functional requirements

### Usability

- Main tasks should be understandable without documentation.
- Forms should be concise and avoid asking for information that is not necessary.
- The owner should be able to pause and return without losing unsaved work where technically feasible.
- Natural vertical scrolling is acceptable when content requires it; nested and horizontal scrolling should be avoided unless justified.

### Accessibility

Target WCAG 2.2 AA as the project baseline. Check contrast, keyboard access, visible focus, labels, headings, text resizing, semantic structure, reduced motion and usable touch targets.

### Performance

- Prioritize mobile loading and interaction responsiveness.
- Keep client-side JavaScript limited to genuinely interactive elements.
- Optimize nature photography and use responsive image sizes.
- Avoid heavy charting or animation libraries unless a confirmed feature needs them.

### Security and privacy

- Enforce access at the database layer using Supabase RLS.
- Protect all server secrets.
- Use least-privilege access.
- Avoid storing unnecessary personal data.
- Back up and test restore procedures.
- Do not log journal text or AI prompts unnecessarily.

### Reliability

- Core features must work without AI.
- Save operations should provide success, failure and retry feedback.
- A network failure must not silently discard entered text.
- The app should explain service interruptions and recovery options.

## 9. Out of scope for the initial release

- Public sign-up and a multi-user social network.
- Community feeds, follower systems, public profiles and leaderboards.
- Streak-first habit tracking and gamified reward economies.
- Clinical mental-health assessment, diagnosis or treatment.
- Financial, medical or legal decision automation.
- Autonomous AI actions on user records.
- A full learning-management system.
- Complex team collaboration.
- Paid subscriptions, billing and marketplace functionality.
- Native iOS/Android apps; responsive web comes first.

## 10. Success criteria

For a personal-use product, success is judged by usefulness in real situations, not vanity metrics.

- Owner can use TIZOOMA to turn an unclear ambition into a goal and next action.
- Owner can work through a challenge and record a considered response.
- Owner can connect learning and practice to a personal goal.
- Owner can revisit reflections and extract useful lessons.
- Owner can find and update information easily on a phone.
- Owner trusts that private records are not exposed to other accounts or unintentionally sent to AI providers.
- Owner can export and restore important data.
- The interface feels calm and desirable to return to without relying on streak pressure.

## 11. Open validation questions

These are not blockers for a first local prototype, but should be resolved before final database and production decisions:

- Which development areas and life domains should be preloaded, if any?
- Should projects be a separate object from goals, or can goals and milestones cover the first use cases?
- What exact sign-in method is most convenient and secure for the owner's usage?
- Which AI provider, if any, offers suitable privacy terms and predictable cost?
- Which data export format is sufficient for journal and structured data?

# TIZOOMA — Personal Challenges

**Document type:** Standalone feature concept and functional specification  
**Version:** 1.0  
**Status:** Feature intent confirmed; detailed interaction and implementation rules are proposals for review  
**Product:** TIZOOMA — Personal Growth Companion  
**Last updated:** 14 December 2026

---

## 1. Purpose of this document

This document defines a Personal Challenges capability for TIZOOMA. It explains what the feature is intended to achieve, how a person can create a challenge, how TIZOOMA may recommend a suitable duration, how progress should work, and what the application needs to store and support.

This is a **separate feature document**. It does not replace or silently amend the Product Requirements, MVP Scope, User Flows, Database Schema, or AI Companion Specification. When those documents are next revised, they can reference this specification.

## 2. Confirmed product intent

The following intent has been established:

1. A person must be able to create a personal challenge around something they want to achieve or improve.
2. The person must be able to choose a duration themselves, such as 30 days.
3. TIZOOMA should also be able to help recommend a suitable duration based on what the person is trying to achieve.
4. A challenge should support meaningful personal development, not just count days or maintain a streak.

The detailed rules below are proposed so that the feature can be reviewed and implemented consistently. They should not be mistaken for decisions about every screen, database field, or AI provider.

## 3. Feature vision

**Personal Challenges turn an intention into a time-bounded, adaptable development experience.**

A person begins with an outcome they want to work towards. They can choose how long to work on it, or ask TIZOOMA to suggest a realistic planning period. TIZOOMA then helps turn that period into practical actions, milestones, check-ins and opportunities to reflect.

A challenge is not a promise that a person will master something within a fixed number of days. It is a structured period for taking action, learning from experience and reviewing progress.

### 3.1 What makes this different from a habit tracker?

A conventional habit tracker is primarily concerned with whether an activity was completed on a particular day. Personal Challenges should be concerned with the wider development process:

- What does the person want to be different by the end?
- Why does this outcome matter to them?
- What is their starting point?
- What actions and practice would move them towards the outcome?
- What obstacles might interrupt progress?
- What evidence would show progress?
- What should change when the original plan does not fit real life?
- What has the person learned at the end?

Daily completion can be recorded when useful, but it must not become the definition of success.

## 4. Examples of challenges

The feature should be flexible enough to support different kinds of personal development. Examples include:

| Challenge | Possible focus | Example evidence of progress |
|---|---|---|
| 30-day communication practice | Organising thoughts and speaking clearly | Several recorded or delivered short talks with reflections |
| Build a reading routine | Reading consistently and understanding material | Reading sessions, notes and a short review of learning |
| Learn networking fundamentals | Developing foundational technical knowledge | Completed topics, practical exercises and explanations in the person's own words |
| Improve public speaking confidence | Gradual, manageable speaking practice | Progressively completing speaking exercises and reflecting on difficulty |
| Develop financial awareness | Understanding and reviewing personal spending | A completed spending review and a realistic budget |
| Complete a personal project | Moving an idea through defined stages | Working milestones, a finished output or a documented change of scope |

These are examples, not guaranteed templates. The person should be able to create a challenge that does not fit a predefined category.

## 5. Two ways to set the challenge duration

### 5.1 Person chooses the duration

The person decides how long the challenge should run. For example:

- 7 days
- 14 days
- 21 days
- 30 days
- 60 days
- 90 days
- A custom number of days or a target end date

The available choices should be flexible. The application should not imply that one duration is universally best.

After the duration is selected, TIZOOMA helps create a plan that fits within the chosen period. If the goal appears too broad for that period, TIZOOMA should explain the trade-off and suggest reducing the scope, extending the duration, or treating the period as an initial phase.

### 5.2 TIZOOMA recommends a duration

The person can ask TIZOOMA to help decide how long the challenge should run.

The recommendation should consider, as far as the person has supplied the information:

1. **Desired outcome:** What exactly does the person hope to accomplish?
2. **Starting point:** What can the person already do or understand?
3. **Scope and difficulty:** Is the outcome a small experiment, a new routine, a skill foundation, or a substantial project?
4. **Available time:** How much time can the person realistically give the challenge?
5. **Frequency:** How often can the person practise or take action?
6. **Constraints:** What work, study, family, health, access or other responsibilities might affect the plan? Only ask for information that is relevant and that the person is comfortable sharing.
7. **Target date:** Is there a real deadline, or can the schedule be flexible?
8. **Definition of progress:** What would count as a meaningful result for this person?

TIZOOMA should then present a proposed duration or a reasonable range, explain the main assumptions, and allow the person to accept or change it.

**The recommendation must be a planning aid, not an authoritative prediction.** TIZOOMA should not claim that a specific number of days will guarantee mastery, lasting behaviour change, confidence, or any other outcome.

### 5.3 Example of a recommendation interaction

**Person:** “I want to become more confident and organised when speaking. How long should I spend on a challenge?”

**TIZOOMA:** “We can build a practical speaking-practice challenge. Before suggesting a duration, I need to understand your current experience and how often you can practise. We can then choose a first development period, review your progress and extend or adjust it if needed.”

After receiving the relevant answers, TIZOOMA might suggest an initial period with a few practice sessions each week, plus review points. It should explain why that schedule was suggested and let the person change it.

## 6. Duration is not the same as daily activity

This distinction is important.

A **30-day challenge** may run for 30 calendar days without requiring an action every day. For example, it may include three practice sessions per week, a weekly reflection and a few rest or flexible days.

The feature should distinguish:

- **Challenge duration:** The overall period from start to planned review/end.
- **Action schedule:** The days or occasions on which the person intends to act.
- **Session length:** The expected time for an individual activity, where relevant.
- **Checkpoints:** Planned moments to review progress and adjust the plan.
- **Rest or flexible days:** Days without a scheduled activity, or time reserved for catch-up.

Do not make every challenge a daily checklist. The schedule should reflect the type of outcome and the person's actual availability.

## 7. Proposed challenge lifecycle

A challenge should move through a clear lifecycle:

1. **Create** — The person describes what they want to achieve or improve.
2. **Clarify** — TIZOOMA helps make the desired outcome specific enough to plan.
3. **Choose duration** — The person selects a period or asks TIZOOMA for a recommendation.
4. **Build the plan** — The challenge is broken into phases, milestones and actions.
5. **Review the plan** — The person checks the workload, schedule and success criteria before starting.
6. **Start** — The plan becomes active and the start date is recorded.
7. **Take action** — The person completes sessions or actions and records progress when useful.
8. **Check in** — At planned checkpoints, the person reflects on progress, difficulty and schedule fit.
9. **Adapt** — The person may revise actions, frequency, scope or end date.
10. **Conclude and reflect** — The person reviews the outcome, evidence, lessons and possible next step.

A challenge may also be paused, cancelled or archived. These are normal management actions, not moral judgements.

## 8. Challenge structure

Each challenge should have the following conceptual parts. The exact database implementation belongs in the database design work.

### 8.1 Challenge overview

- Challenge name
- Desired outcome
- Personal reason or motivation
- Challenge category (optional)
- Starting point or baseline (where useful)
- Start date
- Planned duration and end date
- Whether the duration was person-selected or system-recommended
- Current status
- Definition of meaningful progress or completion

### 8.2 Plan

- Phases or stages
- Milestones
- Actions, exercises or learning tasks
- Planned frequency and estimated effort
- Rest or flexible days, where appropriate
- Resources or materials, if needed
- Potential obstacles and response plans

### 8.3 Progress and reflection

- Completed actions or sessions
- Milestone updates
- Notes or evidence of work
- Short check-ins
- Reflections and lessons
- Difficulties and changes to the plan

### 8.4 Outcome review

- What was achieved?
- What evidence supports that assessment?
- What improved, even if the original outcome was not fully reached?
- What remained difficult?
- Was the duration and workload realistic?
- What should happen next: finish, repeat, extend, redesign, or create a follow-on challenge?

## 9. Progress should measure development, not just attendance

The interface may show days elapsed, actions completed and milestones reached, but these are supporting indicators.

More meaningful progress signals can include:

- A milestone or defined output has been reached.
- The person can demonstrate or explain something they could not do before.
- A practice task has become easier or more consistent.
- The person has completed a project stage.
- The person has identified and addressed a recurring obstacle.
- The person has produced evidence, notes or a reflection showing learning.

The type of evidence depends on the challenge. TIZOOMA should not force every challenge into a percentage or score.

### 9.1 Streaks and missed days

Streaks must not be the central progress measure. Missing a planned session should not automatically mark a challenge as failed or erase progress.

When a session is missed, the person should be able to:

- Leave the plan unchanged and continue at the next session.
- Reschedule the missed action.
- Reduce the workload.
- Use a catch-up or flexible day, if the plan allows it.
- Review whether the original schedule was realistic.

TIZOOMA should respond without guilt-inducing language, shame, or artificial urgency.

## 10. Checkpoints and adaptive planning

A challenge should include review moments appropriate to its duration and complexity. A short challenge may need one midpoint review; a longer challenge may need weekly or phase-based reviews.

A checkpoint can ask:

- What progress have you made?
- What has been harder than expected?
- Does the schedule still fit your life?
- Are the actions helping you move towards the outcome?
- Should anything be reduced, increased, replaced or rescheduled?

The system may recommend a plan adjustment, but the person must remain in control. No AI-generated change should silently alter the person's challenge plan.

### 10.1 Acceptable adjustments

- Change the action frequency.
- Shorten or lengthen a session.
- Break an action into smaller steps.
- Add a rest or catch-up day.
- Change the order of milestones.
- Reduce the scope of the outcome.
- Extend the end date.
- Pause the challenge.
- End the challenge and record what was learned.

Changes should preserve the previous plan and record what changed and when, rather than silently overwriting the history.

## 11. How duration recommendations should work

### 11.1 Start with transparent planning logic

The first version should not pretend to have a scientifically precise duration-prediction model. It should use the person's stated outcome, current ability, available time, action frequency, complexity and deadline to propose a realistic planning period.

A transparent rules-based approach is sufficient for an initial release. AI can help clarify the outcome, draft a plan and explain trade-offs, but recommendations must remain editable and should not be presented as certainty.

### 11.2 Recommendation output

A duration recommendation should include:

- Suggested duration or range
- Proposed start and end dates, if known
- Suggested action frequency
- Estimated effort per session, where meaningful
- Milestones or phases
- Review points
- Assumptions used
- Reasons the duration may need to change
- An option to accept, edit or reject the recommendation

### 11.3 Avoid false precision

TIZOOMA must not present a number such as 21, 30 or 66 days as a universal scientific rule. Research on habit formation reports substantial variation between behaviours and individuals. A short challenge can be useful as an initial practice period, but it must not be described as proof that a habit or skill will be fully established by the end.

### 11.4 Review the recommendation using real experience

After a challenge begins, the person's progress and feedback provide better planning information than the initial estimate alone. Checkpoints should help determine whether the plan is too easy, too demanding, poorly timed or no longer relevant.

Over time, and only with appropriate privacy controls, TIZOOMA may use the person's own challenge history to make future suggestions more relevant. It should not infer sensitive personal characteristics or treat past completion patterns as fixed limits on what the person can achieve.

## 12. Suggested user experience

### 12.1 Entry point

The person should be able to access Personal Challenges from the main workspace. The section may show:

- Active challenges
- Planned or draft challenges
- Recently completed challenges
- A clear action to create a challenge

Do not overcrowd the overview with statistics, badges or decorative widgets.

### 12.2 Create challenge flow

A proposed creation flow:

**Step 1 — Describe the outcome**  
“What would you like to achieve, improve, learn or practise?”

**Step 2 — Clarify the goal**  
Help make the result concrete without forcing the person through a long questionnaire.

**Step 3 — Choose the duration method**  
- “I'll choose the duration.”
- “Help me choose a realistic duration.”

**Step 4 — Set the schedule**  
Capture availability and preferred frequency only when needed. Explain that a challenge does not have to require action every day.

**Step 5 — Review the suggested plan**  
Show the duration, actions, milestones, estimated effort and assumptions. Let the person edit the plan.

**Step 6 — Confirm and start**  
The person confirms the challenge before it becomes active.

### 12.3 Active challenge screen

The active challenge screen should make the following clear without unnecessary clutter:

- What the person is working towards
- The current phase or milestone
- The next useful action
- Planned schedule and next checkpoint
- Progress evidence or recent reflection
- Controls to adjust, pause or finish the challenge

On mobile, present the most useful information first. Avoid nested scrolling and dense dashboard panels.

### 12.4 End-of-challenge review

The review should focus on learning and outcomes, not just whether every scheduled action was completed. The person should be able to record partial progress, changed priorities and useful lessons.

## 13. Challenge statuses

Proposed statuses:

| Status | Meaning |
|---|---|
| Draft | Being created; not yet started |
| Planned | Confirmed and scheduled for a future start |
| Active | Currently underway |
| Paused | Temporarily stopped by the person |
| Completed | The person has concluded the challenge and completed the review |
| Ended early | The person chose to stop before the planned end date |
| Archived | Kept for history but no longer active |

“Completed” should mean the challenge period has been concluded, not necessarily that every original outcome was achieved. The outcome review should separately record the result.

## 14. Privacy, safety and user control

Challenges may reveal personal ambitions, struggles, routines and reflections. Treat this information as private personal data.

Requirements:

- A person should be able to view, edit, pause, export and delete their own challenge information, subject to the application's documented account and retention rules.
- Other users must not be able to access a person's challenges.
- Database access policies must enforce ownership; hiding a screen or button is not sufficient security.
- AI-generated plans or changes must be clearly identified and require user approval before being saved.
- Only send the information required for a specific AI request to an external provider.
- Do not use challenge information for public rankings or social comparison by default.
- Do not use shame, punishment, fear or manipulative notifications to drive engagement.
- For health, mental-health, financial or other high-impact goals, keep the feature within appropriate informational and planning boundaries. It must not present itself as professional diagnosis, treatment or regulated advice.

## 15. Notifications and reminders

Reminders should be optional and controlled by the person.

Possible reminders:

- Upcoming planned session
- Upcoming checkpoint
- A reminder to review an adjusted plan
- End-of-challenge reflection

Avoid repeated reminders, guilt-based wording and notifications that imply the person has failed. Notification frequency should respect the person's preferences and quiet periods.

## 16. Accessibility and mobile requirements

- The creation flow must work on narrow mobile screens.
- Controls must have clear labels and comfortable touch targets.
- Duration and schedule controls must be usable with keyboard and assistive technology.
- Do not communicate status through colour alone.
- Text must remain readable over any photographic or glassmorphic background.
- Users should be able to complete the main challenge actions without horizontal scrolling.
- Progress information should have a text equivalent; visual indicators alone are insufficient.
- Motion should be restrained and respect reduced-motion preferences.

## 17. Acceptance criteria for a first implementation

The feature can be considered ready for an initial release when:

1. A person can create a challenge with a clear desired outcome.
2. A person can choose a custom duration, including 30 days.
3. A person can request a duration recommendation.
4. A recommendation explains its assumptions and can be edited or rejected.
5. A challenge can have a schedule that is not necessarily daily.
6. A challenge can include milestones and planned review points.
7. A person can record progress and reflections.
8. Missing a planned action does not automatically fail the challenge or erase progress.
9. A person can adjust, pause, resume or end a challenge.
10. The end review records outcomes and lessons, including partial progress.
11. Challenge data is protected by authenticated ownership and database access policies.
12. The experience works on mobile and desktop and meets the project's accessibility expectations.

## 18. Suggested data concepts

This section describes conceptual data objects only. It does not approve a final database schema.

| Concept | Purpose |
|---|---|
| Challenge | Main record: owner, outcome, status, dates and duration method |
| Challenge Plan | Current plan and its version |
| Challenge Phase | A stage or period within the plan |
| Milestone | A meaningful point or result to reach |
| Scheduled Action | A planned practice session or task |
| Progress Entry | A record of an action, result or evidence |
| Checkpoint | A planned progress review |
| Reflection | The person's observations and lessons |
| Plan Adjustment | A recorded change to schedule, scope or duration |
| Outcome Review | End-of-challenge assessment and next-step decision |

The database design should later decide whether some of these concepts share tables or require separate records. Plan history should be retained when an active challenge is adjusted.

## 19. Research-informed design principles

The feature should apply behavioural-science findings carefully and avoid turning them into rigid product rules.

### 19.1 Habit development varies

A 2024 systematic review and meta-analysis included 20 studies and 2,601 participants. The small number of studies that directly reported time to habit formation found wide variation, with individual estimates ranging from 4 to 335 days. The review also reported methodological limitations, including high risk of bias in many included studies. This is a reason not to promise that a 21-day or 30-day challenge will automatically create a lasting habit.

**Product implication:** A challenge duration is a useful planning window, not a guaranteed habit-formation timer.

### 19.2 Specific plans can help bridge intention and action

A 2024 meta-analysis examining 642 independent tests of implementation intentions found that specific plans, particularly “if-then” plans, were effective across cognitive, affective and behavioural outcomes in the included research.

**Product implication:** Help people decide what they will do, when they will do it, and what they will do when a predictable obstacle occurs. For example: “If I miss my usual evening practice, I will do a shorter session the next available day.”

### 19.3 Autonomy and competence matter

A 2020 meta-analysis of self-determination-theory interventions found small positive effects on health behaviour and identified autonomous motivation and perceived competence as mediators.

**Product implication:** Let the person choose or edit the duration, explain recommendations, offer achievable steps and show evidence of development. Do not use coercive streaks or punitive feedback.

### 19.4 Evidence is not a guarantee

The research above informs design decisions. It does not prove that this exact feature will work for every person, every goal or every type of challenge. TIZOOMA should evaluate whether people find the feature useful and whether plans fit their lives.

## 20. Success measures for the feature

Do not judge the feature only by the number of challenges started or the percentage of days completed.

Useful measures to consider:

- Percentage of created challenges with a clear outcome and review criteria
- Time from challenge creation to first meaningful action
- Whether the proposed schedule is accepted or needs adjustment
- Checkpoint completion and usefulness ratings
- Frequency and reasons for plan changes
- Percentage of challenges receiving an end review
- Person-reported progress towards the intended outcome
- Whether the person understands what they learned and what to do next
- Whether the experience feels supportive rather than pressuring

For a personal-first product, qualitative feedback and the person's own experience may be more useful initially than a large analytics system.

## 21. Out of scope for the initial version

Unless separately agreed, the first version should not include:

- Public challenge leaderboards or competition
- Social feeds, public challenge sharing or follower systems
- Rewards, points, badges or punitive streak mechanics
- Claims that a fixed number of days guarantees mastery or habit formation
- Automatic AI changes to a person's schedule without confirmation
- Complex predictive models that claim to know the exact time someone needs
- Medical, psychological or financial diagnosis or treatment plans
- A marketplace of paid challenges or coaches

These can be reconsidered only if they serve a clear user need and fit the product's values.

## 22. Open implementation questions

These items require later product or technical decisions:

1. Which challenge creation fields are essential for the first release, and which should be optional or progressive?
2. Should the initial duration recommender use transparent rules only, AI assistance, or a combination?
3. Which reminder channels will be supported in the first release?
4. Should a challenge support a target end date as well as a day-count duration?
5. How should the application display a challenge that is intentionally ongoing or has no fixed end date?
6. What is the minimum useful checkpoint and reflection experience for the MVP?
7. Which data should be included in personal export and deletion workflows?

These questions should be settled before implementation of the corresponding behaviour, not guessed in the code.

## 23. Relationship to other TIZOOMA documents

This feature document should be read alongside:

- `product-vision.md` — the purpose and philosophy of TIZOOMA.
- `product-requirements.md` — platform-wide functional and non-functional requirements.
- `mvp-scope.md` — what belongs in the first release.
- `feature-specifications.md` — cross-feature behaviour and consistency.
- `user-flows.md` — navigation and end-to-end user journeys.
- `information-architecture.md` — where Personal Challenges appears in the product structure.
- `dashboard-design.md` and `screen-specifications.md` — screen-level experience.
- `database-schema.md` — final persisted data model.
- `ai-companion-specification.md` — AI boundaries, context and confirmation rules.
- `authentication-and-security.md` — user ownership, privacy and access control.

If another document conflicts with this feature specification, record the conflict and resolve it through the project's decision process. Do not silently implement contradictory behaviour.

## 24. References

1. Singh, B., Murphy, A., Maher, C. & Smith, A. E. (2024). *Time to Form a Habit: A Systematic Review and Meta-Analysis of Health Behaviour Habit Formation and Its Determinants.* Healthcare, 12(23), 2488. https://doi.org/10.3390/healthcare12232488  
   PubMed: https://pubmed.ncbi.nlm.nih.gov/39685110/  
   Use: Evidence that habit-formation time varies substantially; not a universal duration formula.

2. *The when and how of planning: Meta-analysis of the scope and components of implementation intentions in 642 tests* (2024). European Review of Social Psychology. https://doi.org/10.1080/10463283.2024.2334563  
   Use: Supports including specific action plans and “if-then” obstacle plans.

3. *Self-determination theory interventions for health behavior change: Meta-analysis and meta-analytic structural equation modeling of randomized controlled trials* (2020). https://pubmed.ncbi.nlm.nih.gov/32437175/  
   Use: Supports attention to autonomy and perceived competence; effects reported in the review were small and context-specific.

---

**End of document.**

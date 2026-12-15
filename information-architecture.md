# TIZOOMA — Information Architecture

**Version:** 1.0  
**Status:** Initial navigation and content structure  
**Date:** 14 December 2026

## 1. Purpose

Information architecture defines what areas exist, what belongs in each area and how the owner moves between them. It is separate from visual styling, though it informs the interface.

## 2. Core areas

| Area | Main purpose | Primary content |
|---|---|---|
| Home | Orient and surface what matters now | Current focus, selected goals, recent reflection, quick actions |
| My Direction | Maintain personal direction | Vision, values, principles, development areas |
| Goals | Manage desired outcomes | Goals, milestones, next actions, status |
| Challenges | Understand and respond to obstacles | Challenge notes, contributing factors, options, action and review |
| Development | Build capabilities | Skills, learning plans, practice and evidence |
| Journal | Capture and reflect | Free-form entries, optional prompts, linked records, weekly reviews |
| Companion | Think through goals and challenges with AI when enabled | Conversations, selected context, approved saved insights |
| Settings | Control the application | Theme, profile, privacy, data export, companion settings |

## 3. Navigation model

### Mobile

Use a compact bottom navigation with five primary destinations:

1. Home
2. Goals
3. Journal
4. Companion
5. More

The **More** destination exposes My Direction, Challenges, Development and Settings. The Companion tab may display a disabled or explanatory state until AI is implemented, but it must not pretend the model is connected.

### Desktop

Use a left-side navigation rail/sidebar with the primary destinations and a clearly separated Settings entry. The content area should use available width without turning every view into a dense dashboard.

### Navigation rules

- Keep the same conceptual destinations across mobile and desktop.
- Selected state must be visible without depending on colour alone.
- A page should have a clear title and one primary action.
- Do not add navigation items solely because a feature has a data table.
- Avoid more than one layer of nested navigation for routine tasks.

## 4. Content hierarchy

Use this hierarchy consistently:

- **Personal direction**: overarching vision, values and principles.
- **Goal**: a desired outcome the owner cares about.
- **Milestone**: a meaningful stage toward that goal.
- **Next action**: a specific action the owner can take.
- **Challenge**: an obstacle or difficulty affecting progress or wellbeing.
- **Development area / skill**: a capability the owner wants to build.
- **Learning plan / practice**: how the owner will develop the capability.
- **Journal entry / reflection**: the owner's record of experience and learning.
- **Companion conversation**: an optional assisted thinking process.

The same journal entry may be linked to a goal, challenge or development area. Links should be explicit and should not imply that the records are duplicates.

## 5. Proposed page tree

```text
TIZOOMA
├── Home
├── Goals
│   ├── Goal overview
│   ├── Create / edit goal
│   └── Goal detail
│       ├── Milestones
│       ├── Next actions
│       └── Related reflections
├── Journal
│   ├── Journal overview
│   ├── New entry
│   ├── Entry detail / edit
│   └── Weekly review
├── Companion
│   ├── New conversation
│   ├── Conversation history
│   └── Context / memory controls
└── More
    ├── My Direction
    ├── Challenges
    │   ├── Challenge detail
    │   └── Challenge review
    ├── Development
    │   ├── Skill detail
    │   └── Learning session
    └── Settings
        ├── Appearance
        ├── Privacy and data
        └── Account
```

## 6. Cross-linking

- A goal may link to milestones, next actions, development areas and reflections.
- A challenge may link to a related goal and one or more reflections.
- A development area may link to a learning plan and a goal.
- A journal entry may link to one or more relevant records.
- Companion messages may reference selected records, but should not silently attach them to the conversation.

## 7. Information not shown by default

- Full private journal text on the dashboard.
- All companion conversations in a general activity feed.
- Detailed analytics that have no clear decision value.
- Internal identifiers, database fields or AI prompt metadata.
- Archived records in the default overview.

## 8. Search and filters

Search should help locate content, not become a complex analytics interface. Start with a global search entry point that searches the owner's own records. Provide scoped filters within Goals, Journal and Challenges when useful.

## 9. Future navigation changes

Navigation may change after real use. Any new primary destination should represent a sustained user need, not an implementation module. A technical module does not automatically deserve a navigation tab.

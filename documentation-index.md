# TIZOOMA — Documentation Index

**Version:** 2.0  
**Status:** Current documentation map  
**Last reviewed:** 16 December 2026

## Purpose

This index explains which document governs each part of TIZOOMA, what order to read them in and which decisions are approved, proposed or deferred. It prevents duplicate or conflicting instructions.

## Source-of-truth hierarchy

When documents appear to conflict, use this order:

1. The latest dated decision in `decision-log.md`.
2. The current approved specialist document for that subject.
3. The product requirements and approved scope.
4. Historical proposals, which are useful context but do not override current decisions.

If a conflict is found, do not guess. Record it, resolve it, then update the affected documents in the same change.

## Document map

### 00 — Governance

| Document | Responsibility | Status |
|---|---|---|
| [Root `AGENTS.md`](AGENTS.md) | Coding and documentation instructions for future agents | Existing |
| [Root `documentation-index.md`](documentation-index.md) | Document map and precedence | Existing |
| `README.md` | Project introduction and quick orientation | Planned; not currently present |
| [`decision-log.md`](decision-log.md) | Approved decisions and reasons | Existing |
| [`changelog.md`](changelog.md) | Notable project and documentation changes | Existing |
| `references.md` | Research and official technical sources | Planned; not currently present |

### 01 — Product

| Document | Responsibility | Status |
|---|---|---|
| [`vision.md`](vision.md) | Original motivation and product vision; preserves the historical working title | Existing under the filename `vision.md` |
| `product-vision.md` | Alternate proposed filename for the original vision | Not needed as a separate file; use `vision.md` |
| [`product-requirements.md`](product-requirements.md) | Approved habit-tracking scope, requirements and acceptance criteria | Existing; approved 16 December 2026 |
| `mvp-scope.md` | First-release scope and exclusions | Planned; not currently present |
| `feature-specifications.md` | Behaviour of the main product capabilities | Planned; not currently present |
| `product-research-notes.md` | Evidence informing product principles and limitations | Planned; not currently present |
| [`TIZOOMA-personal-challenges.md`](TIZOOMA-personal-challenges.md) | Personal challenge feature concept and proposed rules | Existing; feature intent confirmed, details proposed |

### 02 — Experience

| Document | Responsibility | Status |
|---|---|---|
| [`information-architecture.md`](information-architecture.md) | Five core destinations and habit content structure | Existing; approved 16 December 2026 |
| `user-flows.md` | End-to-end journeys and edge cases | Planned; not currently present |

### 03 — Design

| Document | Responsibility | Status |
|---|---|---|
| [`design-system.md`](design-system.md) | Themes, palette, type, glass, layout and visual rules | Existing; approved |
| [`image-usage-guidelines.md`](image-usage-guidelines.md) | Photography, image placement, licensing and optimization | Existing; approved |
| [`dashboard-design.md`](dashboard-design.md) | Today screen composition and behavior | Existing; approved 16 December 2026 |
| `screen-specifications.md` | Requirements for each main screen | Planned; not currently present |
| `component-guidelines.md` | Reusable components and states | Planned; not currently present |
| `responsive-design.md` | Mobile-first behaviour and breakpoints | Planned; not currently present |

### 04 — Technical

| Document | Responsibility | Status |
|---|---|---|
| [`technology-stack-proposal.md`](technology-stack-proposal.md) | Original stack exploration | Existing; historical, Vercel hosting recommendation superseded by Netlify |
| [`application-architecture.md`](application-architecture.md) | Approved high-level architecture | Existing; approved |
| `database-schema.md` | Logical data model and proposed SQL structure | Planned; not currently present |
| `authentication-and-security.md` | Identity, permissions, privacy and data protection | Planned; not currently present |
| `ai-companion-specification.md` | AI behaviour, context, safety and provider integration | Planned; not currently present |
| `api-specification.md` | Server actions, route handlers and data access contracts | Planned; not currently present |

### 05 — Delivery

| Document | Responsibility | Status |
|---|---|---|
| `deployment-guide.md` | Local setup and Netlify deployment | Planned; not currently present |
| `testing-strategy.md` | Test levels, quality gates and release checks | Planned; not currently present |
| [`development-roadmap.md`](development-roadmap.md) | Phases and dependencies | Existing |

### Supporting asset documentation

| Document | Responsibility | Status |
|---|---|---|
| `public/images/README.md` | Image asset directory, naming, optimization and source/licence register | Planned; assets are currently in the repository root and no `public/` asset directory exists |

## Recommended reading order

1. `vision.md` for the existing product vision and original working title.
2. Product requirements.
3. MVP scope and feature specifications.
4. Information architecture and user flows.
5. Design system, dashboard design, screen specifications and responsive design.
6. Application architecture and database schema.
7. Security, AI and API specifications.
8. Deployment and testing strategy.
9. Roadmap and decision log.

## Documentation maintenance

- Update the relevant specialist document when a decision changes.
- Add a decision-log entry for changes affecting scope, architecture, privacy, design identity, cost or release criteria.
- Add a changelog entry for significant changes to the project or its documentation.
- Use absolute dates (`YYYY-MM-DD`) for decisions and reviews.
- Review provider pricing, free-tier limits and security guidance before production launch.

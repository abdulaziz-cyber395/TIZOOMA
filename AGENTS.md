# TIZOOMA Project Instructions

## Source of truth

- Read the existing project documentation before implementation work.
- The documentation hierarchy is: dated decisions, the approved specialist document for the subject, product requirements, then historical proposals.
- Do not overwrite, rename, move or delete existing documentation or image assets.
- Do not recreate Markdown documents that already exist.
- Create other documentation only when it is explicitly requested or a required file does not exist.

## Product direction

- TIZOOMA is a private personal-growth companion for direction, goals, challenges, learning, reflection and thoughtful action.
- It is not a habit tracker, streak system, gamified social platform or clinical treatment tool.
- Optimize for understanding, agency, adaptation and useful next steps rather than completion scores.
- Core features must work without AI.
- AI is optional, server-side, privacy-conscious and never authorized to silently change or delete user data.
- Keep the initial product focused on one authenticated owner; do not add public profiles, social feeds, teams or leaderboards.

## Approved architecture

- Use Next.js App Router, React, TypeScript, Tailwind CSS and shadcn/ui.
- Use Supabase PostgreSQL, Auth and Storage only when required.
- Deploy to Netlify. Netlify supersedes the historical Vercel recommendation in `technology-stack-proposal.md`.
- Keep AI provider calls behind server-side code; do not expose API keys in the browser.
- Use server components for secure reads and client components only for required interaction.
- Use SQL migrations and Supabase RLS for private data.
- Store secrets in environment variables and do not commit real credentials.
- Keep the implementation portable and avoid Netlify-specific dependencies where practical.
- Validate server-side authorization and input; never rely on hidden UI controls.

## Coding standards

- Use TypeScript and React/Next.js patterns already established in the project.
- Prefer small, accessible, reusable components over large feature-specific abstractions.
- Keep client components limited to browser interaction, local state and event handling.
- Prefer server components and server-side validation for secure reads and mutations.
- Use existing project helpers and components before adding dependencies.
- Add focused tests for changed behavior; do not test implementation details or language/framework defaults.
- Run the smallest relevant validation command, then expand validation only when required.
- Keep comments concise and use TIZOOMA consistently in names, comments and new documentation.

## Security and privacy

- Require authentication for private application areas.
- Enforce ownership and authorized access with Supabase Row Level Security, including SQL migrations and tested policies.
- Never expose service-role keys, database passwords, AI keys or other secrets in browser code or source control.
- Validate input and authorization on the server even when browser validation exists.
- Keep AI context limited to the specific request and obtain clear approval for external processing.
- Never allow the companion to silently change or delete records; proposed mutations require explicit confirmation.
- Minimize logging of personal journal text, prompts and sensitive request data.
- Provide export and backup controls; do not assume hosted free-tier backups exist.

## Navigation and experience

- Preserve the approved core areas: Home, Goals, Journal, Companion and More.
- On mobile, More contains My Direction, Challenges, Development and Settings.
- On desktop, use a sidebar or rail with Settings clearly separated.
- Build mobile-first, avoid nested or horizontal scrolling, and keep vertical writing areas natural.
- Keep the dashboard compact and useful even with little or no data.
- Show only real saved data; never fabricate progress or reflection content.
- Use empty states with one clear starting action.

## Design system

- Apply the approved nature-inspired, dark-first, refined and calm visual identity.
- Dark palette:
  - Deep graphite `#171E1B`
  - Forest slate `#222D28`
  - Elevated surface `#303C35`
  - Soft sage `#A6C9B1`
  - Primary text `#F0F4EF`
  - Muted text `#A6B4AA`
- Provide a considered light theme, not a simple inversion.
- Use Geist Sans for functional interface text.
- Use restrained glassmorphism only where it improves hierarchy.
- Prefer bento layouts only when they communicate importance; do not add decorative cards.
- Do not use streaks, gamification, generic AI-dashboard effects, neon accents, decorative blobs or motivational filler.
- Meet WCAG 2.2 AA: keyboard access, visible focus, semantic structure, contrast, reduced motion and comfortable touch targets.

## Image assets

- Current assets are located at the repository root. Do not assume the source, licence or optimized status of an asset.
- Available assets:
  - `; oregon dark fog forest aesthetic.jpg`
  - `andy-feliciotti-M-fH8vPEjhA-unsplash.jpg`
  - `jeremy-bishop-G9i_plbfDgk-unsplash.jpg`
  - `second.avif`
- Use images selectively for dashboard welcome, My Direction or reflection areas when a composition needs atmosphere.
- Normally avoid background photography for Goals, Challenges, Development and Settings.
- In implementation, place optimized website copies under `public/images/` and document usage, source, licence and variants.
- Use dark and light overlays or theme-aware assets as needed.
- Preserve focal areas, avoid large mobile downloads and keep content readable if an image fails.

## Change workflow

- Inspect relevant existing documentation and assets before editing.
- Treat the current workspace documents as source-of-truth files.
- Reconcile conflicts rather than silently choosing a proposal over an approved decision.
- Read the approved architecture, product requirements, relevant specialist documents and this file before implementation.
- Do not create or recreate a document that already exists under another name.
- Update the documentation index when a document is added or a reference is corrected.
- Make surgical changes and preserve existing behavior.
- Add or update tests for behavior introduced or changed.
- Run the smallest relevant validation command; do not add unrelated dependencies.
- Update directly related documentation when implementation changes a documented decision.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

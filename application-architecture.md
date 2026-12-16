# TIZOOMA — Application Architecture

**Document status:** Approved baseline  
**Version:** 1.0  
**Decision date:** 16 December 2026 (habit tracking product direction)
**Project type:** Private, personal-use web application  
**Primary constraint:** Free or very low-cost services, with simple deployment and minimal hosting administration.

---

## 1. Purpose of this document

This document records the agreed technical direction for the Personal Growth Companion. It explains how the main technologies fit together, how information moves through the application, how the AI companion will be integrated later, and how the website will be deployed.

This is the technical architecture baseline. Detailed product behaviour, database tables, page designs and implementation choices will be documented separately as we define them.

## 2. Architecture decisions

### Current product scope (approved 2026-12-16)

TIZOOMA is primarily a private, single-owner habit-tracking application. The five product areas are Today, My Habits, Calendar, Statistics and Settings. This supersedes earlier product descriptions in this document; it does not change the approved Next.js, Supabase Auth/PostgreSQL, RLS, GitHub or Netlify architecture. Previously stored personal-development records and their security foundations are retained. Habit tables, pause history and dated session records are additive migrations; production records are not modified by this decision.

The main data flow is authenticated owner → Next.js App Router page → Supabase client using the owner's authenticated session → owner-scoped RLS → habits, pause periods and session records. Completion figures are derived from saved schedules and records; the client is not trusted to select another owner.

The following decisions are approved as the starting architecture:

| Area | Decision | Reason |
|---|---|---|
| Main language | TypeScript | One primary language for most application code. |
| UI framework | React | Builds reusable, interactive interface components. |
| Full-stack framework | Next.js App Router | Combines the website and server-side application logic in one project. |
| Styling | Tailwind CSS | Supports responsive styling without maintaining a large custom CSS system. |
| UI components | shadcn/ui | Provides accessible, customizable components that we own in the codebase. |
| Database | PostgreSQL through Supabase | Relational data fits goals, milestones, activities, challenges and reflections. |
| Authentication | Supabase Auth | Provides account and session management. |
| File storage | Supabase Storage, when needed | Keeps user-uploaded files separate from application hosting. |
| Preferred hosting | Netlify Free | Supports Next.js and provides a straightforward Git-based deployment workflow. |
| Source control | Git and GitHub | Tracks code changes and connects to automatic deployments. |
| AI integration | Server-side, provider-independent integration | Keeps AI credentials private and allows the provider to change later. |

### Hosting decision

**Netlify is the preferred hosting platform.** Vercel remains a possible alternative, but it is not the primary deployment target in this architecture.

The earlier `technology-stack-proposal.md` listed Vercel as the preferred host. This approved architecture supersedes that hosting recommendation and changes the preferred host to Netlify.

### What this does not mean

- We are not building a separate Express.js backend for the initial version.
- We are not introducing several programming languages without a clear need.
- We are not storing the application's main user data on Netlify.
- We are not choosing an AI provider or committing to paid AI usage yet.

## 3. The languages and what they do

| Language / technology | Role in the application |
|---|---|
| TypeScript | Main application language: interface behaviour, validation, application rules and server-side logic. |
| TSX | TypeScript syntax used to describe React interface components. |
| CSS | Browser styling language; Tailwind utility classes generate the styles we use. |
| SQL | Defines PostgreSQL tables, relationships, indexes, database functions and Row Level Security policies. |
| JavaScript | The runtime language produced when TypeScript is compiled. It runs in the browser and supported server runtimes. |

React, Next.js, Tailwind CSS, shadcn/ui, Supabase, Netlify and GitHub are tools or platforms, not additional programming languages.

## 4. High-level application architecture

```mermaid
flowchart TD
    USER[User in a web browser]
    UI[Next.js interface\nReact + TypeScript + Tailwind CSS]
    APP[Next.js application layer\nServer Components, Server Actions, Route Handlers]
    AUTH[Supabase Auth]
    DB[(Supabase PostgreSQL)]
    STORAGE[Supabase Storage\nwhen required]
    AI[External AI provider\nadded in a later phase]
    GIT[GitHub repository]
    HOST[Netlify hosting and deployment]

    USER <--> UI
    UI <--> APP
    APP <--> AUTH
    APP <--> DB
    APP <--> STORAGE
    APP <--> AI
    GIT --> HOST
    HOST --> UI
```

### Main layers

**1. User interface (frontend)**  
The pages, navigation, forms, dashboard, journal editor, goal views and interactive components that appear in the browser. React and TypeScript provide the behaviour; Tailwind CSS and shadcn/ui support the presentation.

**2. Application layer (backend logic)**  
Next.js server-side code handles operations that should not run in the browser, such as checking permissions, validating sensitive changes, coordinating data access and calling the AI provider. This keeps the initial project in one codebase rather than requiring a separately hosted backend.

**3. Data and identity services**  
Supabase provides PostgreSQL for structured information, Auth for user identity and Storage for files if the application needs it. Supabase is separate from Netlify: deploying the website does not move or recreate the database.

**4. Hosting and source control**  
GitHub stores the source code and its history. Netlify builds and hosts the application. Supabase continues to provide the application's database and authentication services.

## 5. How the technologies communicate

### Creating or updating a goal

1. The user fills in a form in the website.
2. A React component collects the form values.
3. The application validates the values. Important validation and permission checks also happen on the server; browser-side validation alone is not a security control.
4. The authenticated request is processed using the appropriate Supabase client.
5. Supabase checks database access policies and stores the permitted information in PostgreSQL.
6. The application returns a success or error result, and the interface updates to show the saved goal.

The Supabase JavaScript client communicates with Supabase's APIs. SQL is used to define and maintain the database structure and policies; ordinary application code does not need to open a raw PostgreSQL connection for every user action.

### Where code should run

- **Server Components:** Prefer for pages that primarily read data and render content securely on the server.
- **Client Components:** Use when the interface needs browser-side interactivity, local state or event handling.
- **Server Actions:** Use for suitable application mutations initiated by the interface.
- **Route Handlers:** Use for HTTP endpoints, webhooks and integrations that need an explicit request/response endpoint.

We should not make every component a Client Component. Use client-side code only when the interaction requires it.

## 6. Authentication and data protection

The application will contain private goals, notes, journal entries, reflections and possibly sensitive personal context. Privacy and access control are core requirements, not optional later enhancements.

The initial security rules are:

1. Require authentication for private application areas.
2. Associate each user's records with that user's authenticated account.
3. Enable and test Supabase Row Level Security (RLS) on every table containing private user data.
4. Write policies so a user can only read, create, update or delete records they are authorized to access.
5. Never expose the Supabase service-role key, database password, AI API key or other server secrets in browser code or a public Git repository.
6. Use public/anon or publishable Supabase credentials only in ways protected by correctly configured RLS.
7. Keep server-only secrets in Netlify environment variables for deployed builds and in a local ignored environment file during development.
8. Do not send a user's entire journal or personal history to an AI service by default. Only send the context needed for the specific request, with clear user-facing expectations and appropriate controls.
9. Provide a way to export or back up important personal data. The free Supabase plan does not include automatic backups, so we must plan a manual backup/export process.

Security policies must be tested with more than one test account before the application is treated as safe for real personal data.

## 7. AI companion integration

AI is part of the product vision, but it should be integrated after the application's core data model and main user flows are working.

The intended AI request flow is:

1. The user asks a question or describes a challenge in the companion interface.
2. The Next.js server verifies the user's session and validates the request.
3. The application retrieves only relevant, permitted context from Supabase—for example, the related goal, current plan or selected reflection.
4. The server sends the user's message and that limited context to the chosen AI provider.
5. The provider returns a response to the server.
6. The server returns the response to the interface. Any proposed change to a goal, plan or record requires the user's approval before it is saved.

**AI provider decision: deferred.** We have not selected a provider, model, pricing plan or retrieval strategy. AI use may create costs even when website hosting and the database remain on free plans.

The AI provider's privacy, retention and data-use terms must be reviewed before sending real journal or personal information to it.

## 8. Proposed code organisation

The following is a starting structure. It can be adjusted as the application takes shape, but files should remain grouped by responsibility.

```text
personal-growth-companion/
├── app/
│   ├── (auth)/                 # Sign-in and account pages
│   ├── (workspace)/            # Private application pages
│   │   ├── dashboard/
│   │   ├── goals/
│   │   ├── challenges/
│   │   ├── journal/
│   │   ├── growth/
│   │   └── companion/
│   └── api/                    # Route Handlers when needed
├── components/
│   ├── ui/                     # Shared interface components
│   ├── dashboard/
│   ├── goals/
│   ├── journal/
│   └── companion/
├── lib/
│   ├── supabase/               # Supabase client utilities
│   ├── ai/                     # AI provider integration (later)
│   ├── validation/             # Shared input validation
│   └── utils/                  # Shared helpers
├── types/                      # Shared TypeScript types
├── supabase/
│   └── migrations/             # Version-controlled SQL migrations
├── public/                     # Static assets
├── .env.example                # Names of required environment variables only
├── .gitignore
├── package.json
└── tsconfig.json
```

This is a proposed organisation, not a requirement to create every folder immediately. Add folders when the corresponding feature is implemented.

## 9. Deployment workflow — keep it simple

The target deployment process is:

1. Develop and test the application locally in VS Code.
2. Commit the changes using Git.
3. Push the changes to the GitHub repository.
4. Connect the GitHub repository to a new Netlify site.
5. Let Netlify detect the Next.js framework and use its Next.js adapter.
6. Add the required environment variables in Netlify's site settings.
7. Deploy. Netlify builds and publishes the application.
8. For future changes, push to the connected branch and let Netlify create a new deployment automatically.

Netlify supports the Next.js App Router and major features such as server rendering, Server Actions and Route Handlers through its maintained OpenNext adapter. The intention is to use the normal Git-connected deployment flow and avoid custom server administration.

### Environments

- **Local:** Development on our computer using local environment variables.
- **Preview:** A temporary deployment for reviewing changes before they reach the live site, where supported by the repository/branch configuration.
- **Production:** The live personal application deployed from the chosen production branch.

We should keep production secrets separate from local and preview secrets.

## 10. Free-tier and cost considerations

Our target is to start at $0 in recurring hosting and database fees. This is a target, not a promise that every feature or level of usage will remain free.

### Netlify Free

As checked on 14 December 2026, Netlify lists a Free plan with 300 usage credits per month and a hard limit. Usage is shared across metered activities such as production deploys, compute, bandwidth and web requests. When the limit is reached, the site can be paused until the next billing cycle; the Free plan does not automatically recharge credits.

This is suitable for beginning a low-traffic personal project, but we should monitor usage and avoid wasteful deployment or compute patterns.

### Supabase Free

As checked on 14 December 2026, Supabase lists a Free plan with, among other limits:

- 500 MB database size per project.
- 1 GB file storage.
- 5 GB egress.
- 50,000 monthly active users included for authentication.
- No automatic backups on the Free plan.
- Free projects may be paused after a week of sufficiently low activity.

The project keeps its data when paused, but it may need to be restored before the application can use it again. A few requests per day may help avoid pausing, but it is not a guarantee.

### Other possible costs

- An AI provider may charge for model requests or usage.
- A custom domain normally costs money to register and renew; the free provider subdomain is sufficient initially.
- Higher database, storage, bandwidth or hosting usage may require a paid plan.

We will check plan limits again before launch and whenever the application grows. Do not add paid services without discussing the cost first.

## 11. Portability and avoiding lock-in

Netlify is the preferred host for simplicity, but the application should not depend unnecessarily on Netlify-specific features.

To make future migration easier:

- Keep the application source in GitHub.
- Use standard Next.js features and avoid host-specific functions unless there is a clear benefit.
- Keep the main data in PostgreSQL through Supabase.
- Store database schema changes as SQL migrations in the repository.
- Keep secrets in environment variables and document their names in `.env.example` without real values.
- Keep AI provider calls behind our own server-side module so the provider can be replaced.
- Maintain an independent data export/backup process.

If we later move from Netlify to Vercel or another Next.js-compatible host, we should be able to redeploy the application and reconnect it to the existing Supabase project by updating environment variables and any hosting-specific configuration.

## 12. Deferred decisions

The following decisions are intentionally not finalized in this document:

- Exact Next.js, React, Node.js and package versions.
- Package manager (npm, pnpm or another option).
- Detailed database schema and table relationships.
- Exact Supabase authentication methods and account recovery experience.
- AI provider, model, prompt strategy and context-retrieval design.
- Whether background jobs or scheduled tasks will be needed.
- Analytics, monitoring and error-reporting services.
- Custom domain selection.
- Detailed visual design and navigation.

These should be decided only when the product requirements make them necessary.

## 13. Approval summary

The approved starting architecture is:

**Next.js (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui + Supabase (PostgreSQL, Auth and optional Storage) + GitHub + Netlify.**

The application will be one Next.js codebase, with server-side logic inside the application and managed data services provided by Supabase. Deployment should be Git-based and require no manual server administration. The AI companion will be added through a server-side, provider-independent integration after the core application foundation is in place.

The defining technical constraint remains: **keep it simple to build, easy to deploy, portable, privacy-conscious and free to operate for as long as the free tiers reasonably support our personal use.**

---

## 14. Official references checked on 14 December 2026

- [Netlify — Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
- [Netlify — Pricing and plans](https://www.netlify.com/pricing/)
- [Netlify — Credit-based pricing plans](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)
- [Supabase — Pricing](https://supabase.com/pricing)
- [Supabase — Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Next.js — App Router](https://nextjs.org/docs/app)
- [Supabase — Next.js guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

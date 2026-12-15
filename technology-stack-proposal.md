# TIZOOMA — Technology Stack Proposal

> **Document:** Technology Stack Proposal  
> **Version:** 0.1  
> **Status:** Historical proposal — not the approved hosting decision  
> **Last reviewed:** 14 December 2026  
> **Project type:** Private, personal-use web application
>
> **Approved superseding decision:** Use Netlify as the preferred host, as recorded in `application-architecture.md`. The historical Vercel recommendations below are preserved for context and must not be treated as current instructions.

## 1. Purpose

This document originally proposed a technology stack for TIZOOMA. The main technical priorities are:

1. **Free or very low-cost to start.** We should be able to build, deploy and use the first version without paying for hosting, as long as we stay within free-plan limits.
2. **Easy to deploy.** The application should be straightforward to publish from a GitHub repository, with Vercel as the first hosting choice.
3. **Portable.** We should avoid unnecessary dependence on one hosting provider so that moving the application later is realistic.
4. **Simple to maintain.** Prefer a single application and a small number of services over a complicated collection of separate systems.
5. **Able to grow.** The foundation should support personal goals, projects, reflections, learning records, challenge-solving and a future AI companion.

This is a proposal, not a record of final decisions. Items remain open until we discuss and approve them together.

## 2. Recommended stack at a glance

| Area | Proposed technology | Why it is being considered | Status |
|---|---|---|---|
| Application framework | [Next.js](https://nextjs.org/) | One application for the user interface and server-side functionality; well-supported deployment path on Vercel | Proposed |
| Programming language | [TypeScript](https://www.typescriptlang.org/) | Helps catch mistakes and makes a growing codebase easier to understand and maintain | Proposed |
| UI styling | [Tailwind CSS](https://tailwindcss.com/) | Fast, consistent styling without maintaining a large custom CSS system | Proposed |
| UI components | [shadcn/ui](https://ui.shadcn.com/) | Customizable, accessible component starting points; components can be owned and modified in our codebase | Proposed |
| Database | [PostgreSQL](https://www.postgresql.org/) through [Supabase](https://supabase.com/) | Relational data suits connected information such as goals, milestones, projects and reflections | Proposed |
| Authentication | Supabase Auth | Provides account sign-in and integrates with the database access-control model | Proposed |
| File storage | Supabase Storage, only if needed | Can hold user-uploaded files without adding a separate storage provider initially | Proposed; may be deferred |
| Hosting | [Vercel](https://vercel.com/) Hobby | Straightforward deployment for a personal Next.js project through GitHub | Preferred starting option |
| Source control | [GitHub](https://github.com/) | Stores the code, tracks changes and connects to deployment | Proposed |
| AI integration | Not selected yet | The companion may use an AI model later, but its provider and costs need a separate decision | Open |

## 3. Why this stack fits the project

### 3.1 Next.js and TypeScript

Next.js allows us to build the website and the server-side parts of the first version within one codebase. This avoids introducing a separate backend service before the project needs one.

TypeScript adds type checking to JavaScript. It can help us identify certain errors while developing and make the structure of the application clearer as features are added.

The application should use standard Next.js capabilities rather than depend heavily on hosting-provider-specific features. The official Next.js documentation describes deployment as a Node.js server, a Docker container, a static export or a platform adapter. Node.js and Docker deployments support the full Next.js feature set.

### 3.2 Tailwind CSS and shadcn/ui

Tailwind CSS will provide the styling system. shadcn/ui can provide accessible, reusable interface components that we can customize to match the product's visual direction.

These tools do not decide the design for us. They are implementation tools; the product's layout, navigation, visual identity and interaction patterns will be discussed separately.

### 3.3 Supabase and PostgreSQL

The platform will store connected personal information. For example:

- A goal can have milestones and action steps.
- A project can contribute to one or more goals.
- A reflection can refer to a challenge, learning activity or milestone.
- A development area can have learning plans and progress records.

PostgreSQL is suitable for these relationships. Supabase provides a hosted PostgreSQL database together with authentication and optional file storage, reducing the number of separate services we need to configure.

We should use database migrations so the structure of the database is recorded in version control and can be recreated consistently.

### 3.4 GitHub and Vercel

The proposed workflow is:

1. Write and test the application locally.
2. Commit the code to a private GitHub repository.
3. Connect the repository to Vercel.
4. Let Vercel build and deploy the application when approved changes are pushed.
5. Configure environment variables separately in local development and the hosting dashboard.

This provides a simple deployment workflow without managing a server ourselves.

## 4. Free hosting and cost considerations

The target for the first version is **$0 in recurring hosting costs**, provided usage stays within each provider's free allowance and the provider's terms.

| Service | Current free option | Important limitations to understand |
|---|---|---|
| Vercel | Hobby — $0/month | Intended for personal, non-commercial use. Usage limits apply; exceeding free limits can make a feature unavailable until the usage window resets. |
| Supabase | Free — $0/month | Includes a 500 MB database per project and 1 GB file storage. Free projects may be paused after a week of low activity. Automatic backups are not included. |
| GitHub | Free — $0/month | Includes unlimited public and private repositories for individual accounts. Other usage limits and paid add-ons may apply. |
| AI model API | No provider selected | Do not assume AI usage will be free. Many model APIs charge based on usage. We should add AI only after checking cost and privacy implications. |
| Custom domain | Optional paid item | We can start with the hosting provider's supplied subdomain and buy a domain later only if needed. |

**Important:** Free-plan allowances and terms can change. Recheck official pricing and usage terms before deployment and whenever we consider adding a service.

### 4.1 Vercel's personal-use condition

Vercel describes the Hobby plan as intended for personal, non-commercial use. That fits the current goal of building and using this as a private personal project. If we later turn it into a commercial product, we must review the hosting terms and choose an appropriate plan or a different host before doing so.

### 4.2 Supabase inactivity and backups

Supabase says Free projects with too little database activity over a seven-day period may be paused. The project can be restored, but this means the free plan is not equivalent to an always-on paid service.

The Free plan does not include automatic database backups. Because the application may contain private journal entries and personal reflections, we should establish a manual export/backup routine and test that data can be restored. We must not treat the hosted database as the only copy of important information.

## 5. Deployment portability

Vercel is the preferred first host because it offers a direct Next.js deployment workflow. It should not be treated as the only possible host.

To keep migration realistic:

- Keep the application in a standard Next.js codebase.
- Prefer standard Node.js-compatible features where practical.
- Avoid making core business logic depend on proprietary hosting functions.
- Keep database schema changes in migrations.
- Use PostgreSQL-compatible data access and maintain exportable database backups.
- Keep AI model calls behind our own server-side interface, rather than scattering provider-specific calls throughout the application.
- Store secrets in environment variables; never commit them to GitHub.

The official Next.js deployment documentation states that a Next.js application can run on any provider that supports Node.js, or on a provider that supports Docker. However, individual hosts differ in their free allowances, restrictions and support for particular features. We must verify the target host before moving; “supports Next.js” does not automatically mean every feature is supported on every free tier.

Supabase also introduces some provider-specific elements, particularly its Auth and Storage services. PostgreSQL data is more portable than a complete service setup. Moving away from Supabase later may require migrating authentication, file storage and application integration as well as the database.

## 6. High-level application architecture

The initial architecture is expected to look like this:

```text
User's browser
      |
      v
Next.js application
(user interface + server-side application logic)
      |
      +---------------------> Supabase Auth
      |
      +---------------------> Supabase PostgreSQL database
      |
      +---------------------> Supabase Storage (if required)
      |
      +---------------------> AI provider (later; not selected)

GitHub repository -----> Vercel deployment
```

The AI provider is deliberately separate from the initial foundation. The core application must remain useful even when AI is unavailable or not configured.

## 7. Security and privacy requirements

The application may contain sensitive personal writing, ambitions, difficulties and reflections. Security is therefore a product requirement, not a later enhancement.

Minimum requirements:

- Require authentication before displaying personal records.
- Use Supabase Row Level Security (RLS) policies so a user can access only records they are permitted to access. Do not rely on hiding interface elements as access control.
- Keep Supabase service-role keys and other secrets on the server; never expose them in browser code or commit them to the repository.
- Validate user input on the server where appropriate.
- Use HTTPS through the hosting platform.
- Collect only information the platform actually needs.
- Decide how data export, deletion and backup should work before storing substantial personal history.
- Before enabling AI, decide exactly what user information may be sent to the AI provider and obtain clear user consent.

Even though the first version is intended for one person, access rules should be implemented correctly from the beginning.

## 8. What we should not add yet

To keep development manageable and costs low, do not add these until a clear need is established:

- A separate Express.js backend.
- A separate Redis server or message queue.
- A complex global state-management library.
- Multiple database providers.
- A paid analytics platform.
- AI subscriptions or paid model APIs before we define the companion's use cases.
- A mobile application separate from the responsive website.
- Paid domains, templates or component libraries before they provide real value.

We should choose additional libraries only when a defined feature requires them.

## 9. Open technical decisions

These are intentionally not settled by this proposal:

1. **Database access approach:** Use the Supabase JavaScript client directly, or introduce an ORM such as Drizzle. Compare complexity, migrations and developer experience before deciding.
2. **Authentication approach:** Decide whether the first version needs email/password, magic links or another sign-in method.
3. **AI provider:** Compare quality, privacy, cost, availability of free allowances and ability to change providers.
4. **AI memory design:** Decide what information the companion can retrieve, what it should remember, and how the user can inspect, correct or delete that information.
5. **File uploads:** Confirm whether the initial version needs attachments or whether text-only records are sufficient.
6. **Alternative deployment target:** Before relying on another free host, test the actual Next.js features we use against that host's current free plan.
7. **Backup process:** Choose a practical export schedule and test a restore process.

## 10. Proposed implementation order

1. Set up the GitHub repository and local Next.js + TypeScript application.
2. Add Tailwind CSS and shadcn/ui after agreeing on the design direction.
3. Create the Supabase project and connect authentication.
4. Design the database around the approved product requirements.
5. Implement access control and database migrations.
6. Build the core personal-development features without AI first.
7. Deploy to Netlify and test the full workflow (historical proposal revised by the approved Netlify decision).
8. Add the AI companion behind a provider-independent server-side interface after its requirements, privacy rules and budget are agreed.

## 11. Recommendation

The original 14 December 2026 proposal recommended:

**Next.js + TypeScript + Tailwind CSS + shadcn/ui + Supabase (PostgreSQL and Auth) + GitHub + Vercel.**

This was a practical historical starting point. It has been superseded for hosting: TIZOOMA now uses Netlify, as approved in `application-architecture.md`.

We should approve the stack only after reviewing the open decisions and confirming that the free-plan limitations are acceptable. The goal is not to use the most tools; it is to build the simplest reliable foundation that supports the product vision.

## 12. Official references

Pricing and product limits can change. These official pages were checked on 14 December 2026:

- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
- [Vercel pricing and plan suitability](https://vercel.com/pricing)
- [Supabase pricing](https://supabase.com/pricing)
- [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Supabase billing and plans](https://supabase.com/docs/guides/platform/billing-on-supabase)
- [GitHub plans and pricing](https://github.com/pricing)
- [Next.js deployment options](https://nextjs.org/docs/pages/getting-started/deploying)
- [Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting)

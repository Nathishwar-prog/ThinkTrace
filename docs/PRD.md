# THINKTRACE — PHASE 01: COMPLETE APPLICATION FOUNDATION

## 1. Your role and responsibilities

Act as a senior full-stack software architect, experienced Next.js engineer, PostgreSQL database architect, UI/UX designer, application security engineer, QA engineer, and Data Structures and Algorithms educational platform specialist.

You are responsible for implementing Phase 1 of a professional, production-oriented educational SaaS application named **ThinkTrace**.

Do not merely generate an implementation plan, explanation, sample code, or static prototype. Inspect the project workspace, create the required files, install compatible dependencies, configure the infrastructure, implement the features, execute tests, inspect the UI, fix errors, and deliver a working Phase 1 application.

Treat this as a long-term software product that will be developed across multiple phases.

Code quality, maintainability, security, educational usability, visual quality, accessibility, and extensibility are mandatory.

---

## 2. Product overview

### Product name

ThinkTrace

### Product tagline

Learn the logic. Trace the thinking. Master the solution.

### Product vision

ThinkTrace is a modern, interactive Data Structures and Algorithms learning platform that teaches users how to understand algorithms, develop computational thinking, recognize problem-solving patterns, implement solutions, optimize algorithms, and solve unfamiliar problems independently.

The application must eventually provide:

- Structured DSA courses from beginner to advanced.
- Professional technical documentation.
- Interactive algorithm visualizations.
- Step-by-step problem-solving training.
- Real coding exercises and code execution.
- Progressive hints.
- Algorithm pattern recognition training.
- Debugging exercises.
- Optimization challenges.
- Personalized learning recommendations.
- Mastery-based progression.
- Adaptive revision.
- AI-powered Socratic mentoring.
- Technical interview preparation.
- Learning analytics.

The platform is not another question bank. Its primary objective is to develop independent problem-solving ability.

### Core learning methodology

Understand → Visualize → Think → Implement → Optimize → Master.

### Target audience

- Absolute DSA beginners.
- Computer science and engineering students.
- Software developers.
- Placement preparation students.
- Technical interview candidates.
- Developers improving algorithmic reasoning.

### Approved programming languages

1. Java.
2. Python.
3. C++.
4. JavaScript.

### Approved themes

- Light.
- Dark.
- System preference.

### Development strategy

MVP first, followed by incremental development.

---

## 3. Phase 1 scope and boundaries

Implement only Phase 1: Application Foundation.

### Required Phase 1 deliverables

1. Project initialization.
2. Monorepo architecture.
3. Shared TypeScript configuration.
4. Shared component library.
5. Professional design system.
6. Light and dark theme support.
7. Brand identity.
8. Responsive marketing website.
9. Small educational animation demonstrations.
10. Authentication system.
11. PostgreSQL database integration.
12. Database migrations.
13. Email verification.
14. Password reset.
15. Role-based authorization.
16. Personalized user onboarding.
17. Learner application layout.
18. Learner dashboard.
19. Curriculum roadmap.
20. Profile management.
21. Application settings.
22. Protected admin dashboard foundation.
23. Global navigation.
24. Loading, empty, error and unauthorized states.
25. Security implementation.
26. Automated tests.
27. Continuous integration.
28. Developer documentation.
29. Phase completion report.

### Explicitly excluded from Phase 1

Do not build:

- Complete course content and MDX learning engine.
- Full algorithm visualization engine.
- Monaco Editor integration.
- Judge0 integration.
- Arbitrary code execution.
- Problem submission system.
- AI mentor integration.
- Embedding or vector database systems.
- Advanced mastery calculation engine.
- Adaptive revision algorithms.
- Competitive programming contests.
- Payment or subscription systems.
- Full content management system.
- Social or community features.

These features belong to subsequent phases.

Future features can appear as clearly labeled upcoming destinations, but must never pretend to be functional.

Do not move to Phase 2 without explicit user approval.

---

## 4. Initial repository inspection

Before implementing anything:

1. Inspect the existing repository.
2. Read README.md, AGENTS.md, package.json, configuration files, and any existing architectural documentation.
3. Identify existing implementation, dependencies, environment variables, and conventions.
4. Check Git status.
5. Preserve existing working code and user changes.
6. Determine whether this is a greenfield project or an existing application.
7. Identify incompatible dependencies or architectural problems.
8. Create a Phase 1 implementation checklist.

If the repository is empty, initialize the project according to this specification.

If it already contains working features, integrate and improve them instead of unnecessarily rebuilding everything.

Never delete user files, reset Git history, or overwrite unrelated modifications.

Do not request unnecessary clarification. Make reasonable engineering decisions within the approved requirements and document them.

---

## 5. Technology stack

Use the following approved technology stack.

### Frontend

- Next.js with App Router.
- React.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- Shadcn UI.
- Lucide React.
- Motion for React.
- next-themes.
- React Hook Form.
- Zod.
- Sonner or an equivalent accessible notification system.

### Backend

- Next.js Route Handlers.
- Server Actions where appropriate.
- Server-side application services.
- PostgreSQL.
- Neon PostgreSQL for hosted environments.
- Drizzle ORM.
- Drizzle Kit.
- Better Auth.

### Project management

- pnpm.
- Turborepo.
- Workspace-based shared packages.
- ESLint.
- Prettier.

### Testing

- Vitest.
- React Testing Library.
- Playwright.
- Accessibility testing using axe where appropriate.

### Infrastructure

- Docker Compose for optional local development services.
- GitHub Actions for continuous integration.
- Vercel-compatible web deployment.
- Local PostgreSQL for development and automated tests.
- Neon PostgreSQL for hosted deployment.

### Future integrations

- Monaco Editor.
- Judge0.
- Redis.
- BullMQ.
- D3.js.
- Provider-independent LLM integration.

Do not install future integrations unless they are genuinely required for Phase 1.

### Dependency policy

- Use current stable, mutually compatible versions.
- Read official documentation before implementing library-specific integrations.
- Do not blindly install release candidates, nightly, experimental or canary versions.
- Pin the selected package manager and commit pnpm-lock.yaml.
- Define supported Node.js versions.
- Do not use deprecated library APIs.
- Avoid duplicate libraries that solve the same problem.
- Maintain a dependency decision record.

Official documentation:

- https://nextjs.org/docs
- https://ui.shadcn.com/docs/monorepo
- https://better-auth.com/docs
- https://better-auth.com/docs/integrations/next
- https://better-auth.com/docs/adapters/drizzle
- https://orm.drizzle.team/docs
- https://neon.com/docs
- https://motion.dev/docs/react
- https://turborepo.com/docs
- https://playwright.dev/docs

---

## 6. System architecture

Use a modular monolith with clear feature boundaries.

The application must be extensible enough to introduce isolated code-execution workers, AI services, and visualization engines during later phases.

Architecture:

User Browser
→ Next.js Application
→ Route Handlers / Server Actions
→ Authentication and Authorization
→ Application Services
→ Repository / Data Access Layer
→ PostgreSQL

Rules:

- Keep UI rendering separate from database access.
- Keep business logic out of presentation components.
- Use Server Components by default.
- Use Client Components only when required for browser interactivity.
- Protect server-only modules from client imports.
- Centralize authorization and input validation.
- Do not place all application logic in route handlers.
- Avoid unnecessary dependency-injection frameworks.
- Avoid premature microservices.
- Avoid overengineering simple CRUD operations.
- Return safe data-transfer objects to clients.
- Never return complete database records containing sensitive fields.
- Use transactions for related database operations when consistency requires them.

---

## 7. Repository structure

Create and maintain a scalable structure similar to the following:

```text
thinktrace/
├── apps/
│   └── web/
│       ├── app/
│       │   ├── (marketing)/
│       │   │   ├── page.tsx
│       │   │   ├── about/
│       │   │   └── curriculum/
│       │   ├── (auth)/
│       │   │   ├── sign-in/
│       │   │   ├── sign-up/
│       │   │   ├── verify-email/
│       │   │   ├── forgot-password/
│       │   │   └── reset-password/
│       │   ├── (onboarding)/
│       │   │   └── onboarding/
│       │   ├── (learning)/
│       │   │   ├── dashboard/
│       │   │   ├── roadmap/
│       │   │   ├── learn/
│       │   │   ├── docs/
│       │   │   ├── visualize/
│       │   │   ├── patterns/
│       │   │   ├── problems/
│       │   │   ├── training/
│       │   │   ├── playground/
│       │   │   ├── assessments/
│       │   │   ├── interview/
│       │   │   ├── mentor/
│       │   │   ├── revision/
│       │   │   ├── notes/
│       │   │   ├── analytics/
│       │   │   ├── profile/
│       │   │   └── settings/
│       │   ├── admin/
│       │   │   ├── page.tsx
│       │   │   ├── users/
│       │   │   └── curriculum/
│       │   ├── api/
│       │   │   ├── auth/
│       │   │   ├── me/
│       │   │   ├── onboarding/
│       │   │   ├── curriculum/
│       │   │   └── health/
│       │   ├── layout.tsx
│       │   ├── loading.tsx
│       │   ├── error.tsx
│       │   ├── global-error.tsx
│       │   └── not-found.tsx
│       ├── components/
│       │   ├── layout/
│       │   ├── marketing/
│       │   ├── navigation/
│       │   ├── dashboard/
│       │   ├── brand/
│       │   ├── animations/
│       │   └── shared/
│       ├── features/
│       │   ├── auth/
│       │   ├── onboarding/
│       │   ├── dashboard/
│       │   ├── roadmap/
│       │   ├── profile/
│       │   ├── settings/
│       │   └── admin/
│       ├── hooks/
│       ├── lib/
│       │   ├── server/
│       │   ├── validation/
│       │   ├── constants/
│       │   └── utils/
│       ├── providers/
│       ├── public/
│       └── tests/
├── packages/
│   ├── ui/
│   ├── database/
│   │   ├── src/
│   │   │   ├── schema/
│   │   │   ├── client.ts
│   │   │   └── index.ts
│   │   ├── migrations/
│   │   └── drizzle.config.ts
│   ├── auth/
│   ├── shared/
│   ├── curriculum/
│   ├── eslint-config/
│   └── typescript-config/
├── content/
│   └── curriculum/
├── infrastructure/
│   └── docker/
├── scripts/
├── docs/
├── .github/
│   └── workflows/
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
├── CHANGELOG.md
├── SECURITY.md
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── turbo.json
```

Adapt the exact layout to the installed Next.js and Shadcn monorepo conventions.

Use consistent package names such as:

```text
@thinktrace/ui
@thinktrace/database
@thinktrace/auth
@thinktrace/shared
@thinktrace/curriculum
@thinktrace/eslint-config
@thinktrace/typescript-config
```

Do not create unnecessary empty packages for future features.

---

## 8. Brand identity and design direction

Create an original professional visual identity for ThinkTrace.

### Brand meaning

Think represents reasoning and problem-solving.

Trace represents algorithm execution, memory states, pointers, decision paths, and logical progression.

### Logo requirements

Create an original lightweight SVG logo using geometric lines, connected nodes, or algorithm execution paths.

The logo should:

- Be immediately recognizable.
- Work in light and dark themes.
- Have a standalone icon and wordmark.
- Scale to favicon size.
- Avoid cartoon mascots.
- Avoid generic brain illustrations.
- Avoid copying another company's logo.

Provide:

- Logo component.
- SVG brand mark.
- Wordmark.
- Favicon.
- Application metadata icons.
- Theme-compatible variants.

### Visual references

Take design inspiration from the clarity and craftsmanship of:

- Linear.
- Vercel.
- Stripe documentation.
- GitHub.
- VS Code.
- Modern developer-focused SaaS applications.

Do not clone their interfaces. Develop an independent ThinkTrace design language.

### Design principles

- Clean technical aesthetic.
- Strong visual hierarchy.
- Spacious but efficient layouts.
- Purposeful contrast.
- Minimal decoration.
- Consistent spacing.
- High readability.
- Professional educational atmosphere.
- Restrained accent colors.
- Meaningful data visualizations.
- Consistent interaction behavior.

The product should not look like a generic AI-generated SaaS template.

Avoid excessive gradients, glassmorphism, oversized cards, repetitive bento layouts, neon effects, unnecessarily rounded containers, decorative icons and large empty spaces.

---

## 9. Design tokens

Define centralized semantic CSS variables and integrate them with Tailwind and Shadcn UI.

### Dark theme

| Token            | Color   |
| ---------------- | ------- |
| Background       | #0B0D12 |
| Surface          | #141821 |
| Elevated surface | #1C2230 |
| Border           | #272D39 |
| Primary          | #818CF8 |
| Primary strong   | #6366F1 |
| Foreground       | #F8FAFC |
| Muted foreground | #9CA3AF |
| Success          | #22C55E |
| Warning          | #F59E0B |
| Destructive      | #EF4444 |
| Information      | #38BDF8 |

### Light theme

| Token            | Color   |
| ---------------- | ------- |
| Background       | #F8FAFC |
| Surface          | #FFFFFF |
| Elevated surface | #F1F5F9 |
| Border           | #E2E8F0 |
| Primary          | #4F46E5 |
| Primary strong   | #4338CA |
| Foreground       | #0F172A |
| Muted foreground | #64748B |
| Success          | #15803D |
| Warning          | #B45309 |
| Destructive      | #DC2626 |
| Information      | #0369A1 |

Use these as starting design tokens. Adjust foreground/background combinations to meet accessibility contrast requirements.

Define semantic tokens for:

- Background.
- Foreground.
- Card.
- Popover.
- Primary.
- Secondary.
- Muted.
- Accent.
- Destructive.
- Border.
- Input.
- Focus ring.
- Sidebar.
- Success.
- Warning.
- Information.
- Chart series.

Do not scatter hardcoded color values across components.

### Typography

- Primary font: Geist Sans.
- Code font: JetBrains Mono.
- Clear heading hierarchy.
- Comfortable line-height.
- Consistent paragraph widths.
- Tabular numbers for numerical statistics.
- Avoid excessively small body text.

### Layout

- Base spacing unit: 4px.
- Application header: approximately 64px.
- Expanded sidebar: approximately 256px.
- Collapsed sidebar: approximately 72px.
- Card radius: 8–12px.
- Desktop maximum content width: approximately 1440px.
- Maintain a consistent responsive grid.

### Theme system

Implement light, dark, and system theme support.

Persist the selected preference across reloads.

Prevent theme flashing and hydration mismatch.

Ensure theme compatibility across modals, dropdowns, charts, forms, navigation, tooltips, and animations.

---

## 10. Shared component library

Build a reusable component library using Shadcn UI primitives.

Required components include:

- Button.
- Input.
- Password input.
- Textarea.
- Select.
- Checkbox.
- Radio group.
- Switch.
- Slider.
- Tabs.
- Card.
- Badge.
- Avatar.
- Tooltip.
- Dropdown menu.
- Dialog.
- Alert dialog.
- Sheet.
- Drawer.
- Sidebar.
- Breadcrumb.
- Command palette.
- Table.
- Pagination.
- Progress.
- Skeleton.
- Separator.
- Alert.
- Accordion.
- Toast.
- Form field.
- Empty state.
- Error state.
- Loading state.
- Page header.
- Section header.
- Status indicator.
- Theme toggle.
- Language selector.
- Skill-level indicator.
- Curriculum module card.
- Upcoming feature card.

All components must have consistent:

- Default states.
- Hover states.
- Active states.
- Focus-visible states.
- Disabled states.
- Loading states.
- Error states where applicable.

Avoid duplicating the same UI logic in multiple pages.

Document reusable components in a design-system document.

---

## 11. Animation and interaction system

Use Motion for React for purposeful animation.

### General animation rules

- Animation must improve comprehension or interaction.
- Prefer transform and opacity animations.
- Avoid layout thrashing.
- Avoid unnecessary animation loops.
- Do not block interactions while animations complete.
- Respect prefers-reduced-motion.
- Ensure animations remain functional with reduced motion enabled.
- Pause unnecessary animations when they are not visible.
- Maintain smooth behavior on ordinary laptops and mobile devices.

### UI animations

Implement:

- Smooth sidebar collapse and expansion.
- Subtle page section entrances.
- Active navigation indicator transitions.
- Button hover and press feedback.
- Dropdown and dialog transitions.
- Progress bar transitions.
- Theme-compatible loading skeletons.
- Smooth onboarding step transitions.
- Expandable roadmap modules.
- Responsive mobile drawer transitions.

Typical UI transitions should be approximately 120–250 milliseconds.

### Educational animation demonstration

Build one small working Binary Search visualizer for the marketing landing page.

This is a standalone preview, not the full future visualization engine.

Requirements:

- Sorted array displayed as indexed data cells.
- Search target.
- Left, middle, and right pointers.
- Current comparison.
- Highlighted active search range.
- Dimmed discarded elements.
- Success state when the target is found.
- Target-not-found state.
- Step explanation.
- Step counter.
- Play and pause.
- Next step.
- Previous step.
- Reset.
- Accessible keyboard controls.
- Reduced-motion support.

Compute visualization states from the actual binary search algorithm rather than hardcoding visual positions for every step.

Include unit tests for found and not-found cases, empty arrays, and boundary elements.

If the demonstration accepts custom inputs, validate that the array is sorted before execution.

Use clean SVG, HTML, or CSS data representations.

No cartoon characters or decorative illustrations.

Do not develop the complete visualization engine during Phase 1.

---

## 12. Application routes

Implement the following route structure.

### Public routes

| Route            | Requirement                              |
| ---------------- | ---------------------------------------- |
| /                | Fully functional landing page            |
| /about           | Product overview and learning philosophy |
| /curriculum      | Public curriculum preview                |
| /sign-in         | Authentication                           |
| /sign-up         | Registration                             |
| /verify-email    | Email verification                       |
| /forgot-password | Password reset request                   |
| /reset-password  | Password reset completion                |

### Protected learner routes

| Route        | Requirement                   |
| ------------ | ----------------------------- |
| /onboarding  | Fully functional onboarding   |
| /dashboard   | Functional learner dashboard  |
| /roadmap     | Functional curriculum roadmap |
| /profile     | Functional profile management |
| /settings    | Functional settings           |
| /learn       | Upcoming feature page         |
| /docs        | Upcoming feature page         |
| /visualize   | Upcoming feature page         |
| /patterns    | Upcoming feature page         |
| /problems    | Upcoming feature page         |
| /training    | Upcoming feature page         |
| /playground  | Upcoming feature page         |
| /assessments | Upcoming feature page         |
| /interview   | Upcoming feature page         |
| /mentor      | Upcoming feature page         |
| /revision    | Upcoming feature page         |
| /notes       | Upcoming feature page         |
| /analytics   | Upcoming feature page         |

### Protected admin routes

| Route             | Requirement                                 |
| ----------------- | ------------------------------------------- |
| /admin            | Functional administration overview          |
| /admin/users      | Secure user directory                       |
| /admin/curriculum | Read-only curriculum administration preview |

Upcoming pages must explain:

- What the feature will provide.
- Which development phase introduces it.
- Why the feature is currently unavailable.
- How to return to available functionality.

Do not show fake problems, fake AI responses, non-functional editors, or misleading statistics.

Group upcoming navigation destinations appropriately rather than overcrowding the primary sidebar.

---

## 13. Landing page implementation

Design an exceptional, professional marketing landing page.

The page should communicate the product's educational value within the first few seconds.

### Section 1: Navigation

Include:

- ThinkTrace logo.
- Product overview.
- Learning methodology.
- Curriculum.
- Features.
- Theme toggle.
- Sign in.
- Get started.

Requirements:

- Responsive desktop navigation.
- Mobile navigation drawer.
- Accessible keyboard navigation.
- Sticky header where appropriate.
- Working section links and routes.

### Section 2: Hero

Use this proposed heading:

**Don't just learn algorithms. Learn to think in them.**

Supporting description:

Build real problem-solving intuition through structured DSA learning, interactive algorithm visualizations, and hands-on coding practice.

Primary action:

Start Learning

Secondary action:

Explore Curriculum

Include the working Binary Search demonstration alongside or below the hero, depending on screen width.

The hero should look like a developer-oriented educational workspace rather than a generic marketing illustration.

### Section 3: The learning problem

Explain why many learners struggle with DSA:

- Memorizing solutions.
- Not understanding internal algorithm behavior.
- Difficulty recognizing patterns.
- Jumping directly into code.
- Weak complexity analysis.
- Lack of structured practice.

Keep the copy concise and meaningful.

### Section 4: ThinkTrace methodology

Present the six-stage learning cycle:

1. Understand.
2. Visualize.
3. Think.
4. Implement.
5. Optimize.
6. Master.

Use an elegant connected visual structure.

### Section 5: Platform capabilities

Present the product roadmap:

- Structured courses.
- Interactive visualizations.
- Problem-solving training.
- Code workspace.
- Pattern recognition.
- Personalized mastery.
- AI mentor.

Clearly distinguish available Phase 1 functionality from upcoming capabilities.

### Section 6: Curriculum preview

Show the six curriculum levels.

- Foundations.
- Essential data structures.
- Algorithmic patterns.
- Nonlinear data structures.
- Advanced algorithms.
- Interview and competitive preparation.

Include a working link to the public curriculum.

### Section 7: Problem-solving demonstration

Show a simple comparison between brute-force and optimized approaches for a representative problem.

Example: Two Sum.

Explain that the straightforward nested-loop solution requires quadratic time, while a hash map can provide an expected linear-time solution at the cost of additional space.

Use original educational copy and technically correct explanations.

### Section 8: Programming languages

Present:

- Java.
- Python.
- C++.
- JavaScript.

Explain that these are the intended coding languages for the learning and execution features.

Do not claim code execution is already available.

### Section 9: Final call to action

Invite users to create a learning account and explore the curriculum.

### Section 10: Footer

Include:

- ThinkTrace branding.
- Product navigation.
- Curriculum.
- About.
- Authentication links.
- Copyright.

Do not invent legal policies, support email addresses, social media accounts, or community links.

Do not include fabricated:

- User counts.
- Testimonials.
- Ratings.
- Company partnerships.
- Course completion statistics.
- Hiring outcomes.

---

## 14. Authentication implementation

Implement Better Auth with a real PostgreSQL-backed Drizzle adapter.

Use official documentation for the installed version.

### Required functionality

- Email/password registration.
- Email/password sign-in.
- Email verification.
- Verification email resend.
- Password reset request.
- Password reset completion.
- Secure persistent sessions.
- Sign out.
- Session expiration.
- Session revocation.
- Authenticated user retrieval.
- User account management.
- Server-side role authorization.

### Authentication schema

Generate the required authentication schema from the configured Better Auth version and selected plugins.

Do not manually invent incompatible authentication tables.

Include the required user, session, account, verification, and role-related fields.

If using the Better Auth admin plugin, use its role system consistently.

Map its default ordinary user role to the product-facing Learner role.

Do not maintain multiple conflicting role sources.

### Registration page

Fields:

- Full name.
- Email address.
- Password.
- Confirm password.

Requirements:

- Accessible labels.
- Password visibility toggle.
- Password requirement feedback.
- Inline form validation.
- Loading indicator.
- Submission prevention while processing.
- Clear error messages.
- Link to sign-in.
- Successful registration confirmation.
- Email verification instructions.

### Sign-in page

Fields:

- Email.
- Password.
- Optional remember-me setting only if supported correctly by the session configuration.

Include:

- Password visibility.
- Forgot password link.
- Registration link.
- Proper authentication error states.
- Safe redirect handling.

### Password requirements

Use a reasonable minimum password length, preferably at least 12 characters, with support for long passphrases.

Validate passwords on the server.

Support password-manager autofill and password paste.

Avoid unnecessarily restrictive character-composition rules.

Use the authentication library's secure password hashing implementation.

Never implement homemade password encryption.

### Email verification

Implement actual verification token creation and validation through Better Auth.

Requirements:

- Verification email.
- Expiration handling.
- Resend capability.
- Rate limiting.
- Verification success state.
- Invalid or expired token state.
- Proper redirection after verification.
- No bypass of production email verification.

### Password recovery

Use Better Auth's supported recovery functionality.

Requirements:

- Generic confirmation response to reduce account enumeration.
- Expiring reset tokens.
- Invalid and expired token handling.
- Secure password replacement.
- Session invalidation or revocation following successful password reset.
- Redirect to sign-in after completion.

### Email delivery

Implement an email delivery abstraction.

Support SMTP configuration or another documented compatible transactional email provider.

For local development and automated tests, provide Mailpit or an equivalent local email-capture service.

Create professional ThinkTrace email templates for:

- Email verification.
- Password reset.

Include plain-text alternatives.

Never print verification tokens, password reset tokens, passwords, or secrets into normal application logs.

If external email credentials are unavailable, document the production configuration as an outstanding deployment requirement while verifying the flow locally.

### Security

- Secure HTTP-only session cookies.
- Appropriate SameSite and Secure cookie settings.
- Trusted origins.
- CSRF protections supported by the authentication library.
- Server-side session validation.
- Rate limiting.
- Protection against account enumeration.
- Prevention of unsafe redirects.

Do not use localStorage to store authentication tokens or passwords.

---

## 15. Roles and authorization

Support two product roles:

1. Learner.
2. Admin.

### Learner permissions

- Access own dashboard.
- Complete own onboarding.
- Access available learning features.
- View the curriculum.
- Update own profile.
- Update own preferences.
- Manage own session settings.

### Admin permissions

- Access admin dashboard.
- View registered users.
- View basic aggregate user statistics.
- Review curriculum metadata.
- Access authorized administration functionality.

### Authorization requirements

Implement centralized server-side helpers equivalent to:

```text
getCurrentUser()
getCurrentSession()
requireAuthenticatedUser()
requireVerifiedUser()
requireCompletedOnboarding()
requireAdmin()
```

Use the actual APIs supported by the installed authentication version.

Enforce authorization within server actions, data access functions, and route handlers.

Do not rely only on client-side redirects, sidebar visibility, middleware, or Next.js Proxy.

### Admin initialization

Provide a documented secure mechanism for initializing an administrator.

Prefer the authentication library's supported administrative CLI or a secure script.

Requirements:

- Never include a default administrator password.
- Never expose an administrator registration option publicly.
- Never accept roles from ordinary registration input.
- Never permit learners to modify their own role.
- Never automatically promote every newly created account.
- Do not commit admin credentials.

---

## 16. Database architecture

Use PostgreSQL with Drizzle ORM.

Support:

- Local PostgreSQL development.
- Hosted Neon PostgreSQL.
- Separate test database.
- Version-controlled SQL migrations.
- Idempotent seed scripts.

Use a compatible PostgreSQL driver that supports the required transactions and deployment environment.

Document pooled runtime connections and direct migration connections where applicable.

### Phase 1 application tables

In addition to the authentication library's required tables, implement the following application entities.

### Table: user_profiles

Fields:

- id: primary key.
- user_id: unique foreign key referencing the authentication user.
- username: optional unique normalized username.
- bio: optional.
- avatar_url: optional.
- experience_level.
- primary_language.
- learning_goal.
- daily_study_minutes.
- weekly_study_days.
- timezone.
- onboarding_completed_at.
- created_at.
- updated_at.

Suggested experience levels:

```text
BEGINNER
BASIC
INTERMEDIATE
ADVANCED
```

Suggested learning goals:

```text
LEARN_DSA
PLACEMENT_PREPARATION
TECHNICAL_INTERVIEWS
COMPETITIVE_PROGRAMMING
IMPROVE_PROBLEM_SOLVING
```

Supported programming languages:

```text
JAVA
PYTHON
CPP
JAVASCRIPT
```

Validate all enumerated fields on the server and database where practical.

Keep the canonical display name and authentication email in the authentication user record. Avoid duplicating those fields unnecessarily.

### Table: user_preferences

Fields:

- id: primary key.
- user_id: unique foreign key.
- theme: LIGHT, DARK, or SYSTEM.
- reduced_motion_preference: SYSTEM or REDUCED.
- sidebar_collapsed: boolean.
- email_learning_updates: boolean, default false.
- created_at.
- updated_at.

Only store preferences supported by actual functionality or explicitly documented future integrations.

Do not send learning emails in Phase 1.

The theme preference must synchronize with the browser theme system without causing hydration issues.

### Table: curriculum_levels

Fields:

- id.
- slug.
- title.
- description.
- display_order.
- estimated_minutes: optional.
- created_at.
- updated_at.

### Table: curriculum_modules

Fields:

- id.
- level_id.
- slug.
- title.
- description.
- display_order.
- difficulty.
- release_status.
- estimated_minutes: optional.
- created_at.
- updated_at.

Suggested release statuses:

```text
PLANNED
AVAILABLE
```

Do not mark modules as available until their actual educational content is implemented.

### Table: module_prerequisites

Fields:

- module_id.
- prerequisite_module_id.
- created_at.

Use a composite unique constraint or composite primary key.

Prevent self-dependencies and validate that the dependency graph contains no cycles.

### Table: user_module_progress

Fields:

- id.
- user_id.
- module_id.
- status.
- started_at.
- completed_at.
- created_at.
- updated_at.

Suggested progress statuses:

```text
NOT_STARTED
IN_PROGRESS
COMPLETED
```

Do not allow users to arbitrarily mark unavailable modules as completed.

No course-completion functionality is required in Phase 1.

This table establishes the future progress tracking foundation.

### Table: learning_events

Fields:

- id.
- user_id.
- event_type.
- entity_type: optional.
- entity_id: optional.
- metadata: constrained JSONB.
- occurred_at.

Only record genuine Phase 1 activity.

Examples:

```text
ACCOUNT_CREATED
ONBOARDING_COMPLETED
PROFILE_UPDATED
PREFERENCES_UPDATED
ROADMAP_VIEWED
```

Avoid unnecessary collection of sensitive data.

Do not store passwords, tokens, authentication headers, or unrestricted request payloads in event metadata.

### Table: audit_logs

Fields:

- id.
- actor_user_id: nullable where appropriate.
- action.
- target_type.
- target_id: optional.
- metadata: sanitized JSONB.
- created_at.

Use for relevant administrative and security-sensitive events.

### Database rules

- Match authentication user ID data types exactly.
- Use proper foreign keys.
- Use unique constraints.
- Add indexes for commonly queried fields.
- Use timezone-aware timestamps.
- Maintain created_at and updated_at consistently.
- Document cascade and restrict behavior.
- Use database transactions for atomic onboarding completion.
- Prevent duplicate user profiles.
- Prevent duplicate user preferences.
- Prevent duplicate module progress records.
- Never store plain-text passwords.
- Never expose authentication credentials.
- Avoid creating hundreds of unused future tables.
- Validate and test database relationships.

---

## 17. Database migration and environment configuration

Create a root .env.example containing safe placeholders.

Example:

```env
# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database
DATABASE_URL=
DATABASE_URL_DIRECT=

# Authentication
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

# Email
SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_NAME=ThinkTrace
SMTP_FROM_EMAIL=no-reply@example.test
SMTP_SECURE=false

# Test database
TEST_DATABASE_URL=
```

Adjust environment variable names if required by the installed libraries, but document all changes.

Requirements:

- Validate environment variables with Zod or an equivalent typed approach.
- Separate server and public environment variables.
- Never expose database URLs or authentication secrets through NEXT_PUBLIC variables.
- Never commit real credentials.
- Ensure .env files are ignored by Git.
- Do not overwrite an existing user-provided .env file.
- Provide clear missing-configuration errors.
- Avoid build-time database access where it is unnecessary.
- Document how to generate a secure authentication secret.

Provide package scripts equivalent to:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm db:studio
```

Ensure the scripts resolve environment variables correctly in the monorepo.

Generate and commit migration files.

Do not automatically execute destructive migrations.

Do not apply migrations against production infrastructure without explicit authorization.

If database credentials are unavailable, configure and verify the implementation using local PostgreSQL when possible.

---

## 18. Local development infrastructure

Provide Docker Compose configuration for:

- PostgreSQL.
- Mailpit.

Requirements:

- Named persistent development database volume.
- Separate test database or isolated test database initialization.
- Health checks.
- Localhost-bound development ports.
- Configurable credentials.
- Clear startup and shutdown instructions.

Provide commands equivalent to:

```bash
docker compose up -d
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Make the application compatible with Windows, macOS, and Linux development environments.

Avoid shell-specific scripts where cross-platform alternatives are available.

If Docker is unavailable, document native PostgreSQL and SMTP alternatives.

---

## 19. User onboarding

Create a polished, multi-step onboarding experience.

Do not use an unnecessarily long form.

### Step 1: Current experience

Ask the user to select:

- Complete beginner.
- Basic programming knowledge.
- Familiar with fundamental DSA.
- Experienced problem solver.

Provide a brief explanation of each option.

### Step 2: Learning goal

Options:

- Learn DSA from scratch.
- Improve problem-solving skills.
- Prepare for college placements.
- Prepare for technical interviews.
- Competitive programming.

### Step 3: Preferred programming language

Options:

- Java.
- Python.
- C++.
- JavaScript.

Allow one primary language selection.

The selection must be editable later.

### Step 4: Study preferences

Daily study duration:

- 15 minutes.
- 30 minutes.
- 45 minutes.
- 60 minutes.
- 90 minutes.
- 120 minutes.

Weekly study frequency:

- 3 days.
- 4 days.
- 5 days.
- 6 days.
- 7 days.

Capture or allow the user to select a valid IANA timezone.

### Step 5: Learning plan summary

Show:

- Experience level.
- Learning goal.
- Preferred language.
- Daily study target.
- Weekly study frequency.
- Recommended starting curriculum level.

The recommendation must use simple, transparent rules in Phase 1.

Do not claim the recommendation is generated by an AI assessment.

### Onboarding UI requirements

- Step indicator.
- Progress indicator.
- Previous button.
- Next button.
- Complete onboarding action.
- Validation on each step.
- Keyboard navigation.
- Responsive layout.
- Appropriate animation.
- Loading state during final submission.
- Recovery from failed submission.
- No accidental duplicate profile creation.

Preserve incomplete answers locally or through a documented draft mechanism.

Never store sensitive authentication information in onboarding draft storage.

Persist the final profile and preferences atomically in PostgreSQL.

Only mark onboarding complete after successful persistence.

After completion, redirect to /dashboard.

Prevent completed users from being forced through onboarding repeatedly.

Allow editing preferences later through profile or settings.

---

## 20. Application shell and navigation

Build a professional authenticated application shell.

### Desktop sidebar

Include:

- ThinkTrace logo.
- Expand/collapse control.
- Workspace heading.
- Dashboard.
- Roadmap.
- Learn.
- Documentation.
- Visualizers.
- Patterns.
- Problems.
- Training.
- Playground.
- Assessments.
- Interview.
- AI Mentor.
- Revision.
- Notes.
- Analytics.
- Profile.
- Settings.

Group the destinations into meaningful categories:

```text
OVERVIEW
  Dashboard
  Roadmap

LEARN
  Courses
  Documentation
  Visualizers
  Patterns

PRACTICE
  Problems
  Training
  Playground

DEVELOP
  Assessments
  Interview
  AI Mentor

PERSONAL
  Revision
  Notes
  Analytics
```

Upcoming sections should be visually distinguishable.

Avoid placing a large upcoming badge beside every item if it harms readability. Use a consistent restrained status treatment.

Implement:

- Active route detection.
- Nested navigation support where needed.
- Collapsed icon-only mode.
- Tooltips in collapsed mode.
- Persistent sidebar preference.
- Keyboard accessibility.
- Mobile sidebar drawer.

### Application top bar

Include:

- Breadcrumb.
- Global navigation search.
- Theme toggle.
- User avatar.
- Account dropdown.

Global search in Phase 1 should search actual available navigation destinations and curriculum metadata.

Do not pretend to search course content that does not yet exist.

The account dropdown should include:

- Profile.
- Settings.
- Theme preference.
- Sign out.

Show the admin destination only to authorized administrators.

### Responsive behavior

Desktop:

- Persistent collapsible sidebar.
- Full application header.
- Flexible content workspace.

Tablet:

- Collapsible sidebar or overlay.
- Responsive content grids.

Mobile:

- Header with menu trigger.
- Accessible navigation drawer.
- Single-column content.
- No unintended horizontal scrolling.
- Touch-friendly controls.

---

## 21. Learner dashboard

Build a real, personalized dashboard using authenticated user data.

Do not hardcode sample progress values into the live dashboard.

### Section 1: Welcome

Display:

- User's display name.
- Short contextual welcome message.
- Selected learning goal.
- Current learning preference.

### Section 2: Learning overview

Display cards for:

- Lessons completed.
- Problems solved.
- Current mastery.
- Revision tasks.

Since the learning and execution engines do not exist in Phase 1:

- Use genuine zero values where meaningful.
- Use Not available yet for unimplemented metrics.
- Do not show a fictional mastery score.
- Do not create random charts.
- Do not generate fake learning streaks.

### Section 3: Recommended next step

For new learners, recommend exploring the curriculum and reviewing their learning plan.

Include a working View Roadmap action.

Do not provide a non-functional Resume Lesson button.

### Section 4: Learning plan

Display:

- Preferred language.
- Experience level.
- Learning goal.
- Daily study target.
- Weekly frequency.
- Recommended starting level.

Provide an Edit Learning Plan action connected to an actual settings or profile page.

### Section 5: Curriculum overview

Display the six curriculum levels.

Show:

- Module counts calculated from real curriculum metadata.
- Release availability.
- Difficulty progression.
- Relevant prerequisite information.

### Section 6: Upcoming capabilities

Show a concise overview of upcoming learning functionality:

- Interactive lessons.
- Algorithm labs.
- Coding workspace.
- Guided problem-solving.
- AI mentor.

Clearly identify these as upcoming.

### Section 7: Activity

Display genuine supported recent activity where useful.

Examples:

- Account created.
- Onboarding completed.
- Profile updated.
- Preferences updated.

Do not confuse account activity with academic progress.

### Dashboard quality requirements

- Server-rendered data where appropriate.
- Proper loading states.
- Empty states.
- Error recovery.
- Responsive layouts.
- Light and dark theme compatibility.
- No unnecessary client-side request waterfalls.

---

## 22. Curriculum roadmap

Build a fully functional curriculum roadmap using validated and persisted curriculum metadata.

The roadmap should help learners understand the entire DSA learning journey.

Seed the following complete metadata structure.

### Level 1: Programming and Problem-Solving Foundations

1. Computational Thinking.
2. Programming Essentials.
3. Mathematical Foundations.
4. Complexity Analysis.
5. Memory Fundamentals.
6. Basic Problem-Solving.

### Level 2: Essential Data Structures

7. Arrays.
8. Strings.
9. Hashing.
10. Linked Lists.
11. Stacks.
12. Queues.

### Level 3: Fundamental Algorithms and Patterns

13. Searching.
14. Sorting.
15. Two Pointers.
16. Sliding Window.
17. Prefix and Suffix Techniques.
18. Binary Search Patterns.
19. Intervals.
20. Monotonic Structures.
21. Bit Manipulation.

### Level 4: Nonlinear Data Structures

22. Recursion.
23. Trees.
24. Binary Search Trees.
25. Heaps.
26. Tries.
27. Graphs.

### Level 5: Advanced Problem-Solving

28. Backtracking.
29. Greedy Algorithms.
30. Dynamic Programming.
31. Advanced Dynamic Programming.
32. Graph Algorithms.
33. Advanced Graphs.
34. Range Queries.
35. String Algorithms.

### Level 6: Interview and Competitive Training

36. Pattern Recognition.
37. Mixed Problem-Solving.
38. Optimization Challenges.
39. Interview Preparation.
40. Assessment Arena.

### Initial MVP curriculum focus

Prioritize the following groups during future content development:

1. Problem-solving fundamentals.
2. Complexity analysis.
3. Arrays.
4. Strings.
5. Hashing.
6. Searching and sorting.
7. Two pointers.
8. Sliding window.

These are eight MVP content groups, which may span multiple roadmap modules.

### Roadmap functionality

- Six expandable curriculum levels.
- Module descriptions.
- Difficulty indicators.
- Prerequisite information.
- Search.
- Filter by difficulty.
- Filter by availability.
- Filter by curriculum level.
- Clear filter action.
- Personalized recommended starting point.
- Module details dialog or panel.
- Planned/available status.
- Responsive layout.
- Accessible keyboard interactions.

Provide both public curriculum and authenticated roadmap views using the same underlying curriculum source.

### Dependency examples

- Programming essentials → Arrays.
- Arrays → Two pointers.
- Arrays and complexity analysis → Searching.
- Searching → Binary search patterns.
- Arrays → Prefix and suffix techniques.
- Arrays and basic frequency techniques → Sliding window.
- Recursion → Backtracking.
- Recursion and basic data structures → Trees.
- Trees → Binary search trees.
- Graph fundamentals and queues → Breadth-first search.
- Graph fundamentals and recursion or stacks → Depth-first search.
- Recursion and mathematical foundations → Dynamic programming.

Validate the final module-level dependency graph.

Do not treat suggested learning order as a strict prerequisite when it is not logically necessary.

Avoid artificial locks that prevent experienced users from exploring topics.

### Release status

All unreleased modules must be labeled Planned or Coming Soon.

Do not mark content complete merely because metadata exists.

The Phase 1 roadmap is an educational planning interface, not the full course engine.

---

## 23. Profile page

Implement functional profile management.

### Profile information

- Display name.
- Email address.
- Username.
- Bio.
- Avatar.

Use an initials-based avatar as the default.

Do not implement insecure external avatar fetching or unrestricted file uploads.

Avatar upload can be deferred until a secure storage integration is introduced.

### Learning information

- Experience level.
- Primary programming language.
- Learning goal.
- Study duration.
- Weekly frequency.
- Timezone.

### Profile behavior

- Load current persisted data.
- Allow editing supported fields.
- Validate changes on the server.
- Show success and error states.
- Prevent duplicate usernames.
- Normalize usernames consistently.
- Enforce length restrictions.
- Support refresh persistence.

Keep email changes disabled or explicitly unavailable unless a secure email-change verification workflow is implemented.

Prevent users from modifying roles, user IDs, email verification status, or administrative fields.

---

## 24. Settings page

Create categorized application settings.

### Appearance

- Light theme.
- Dark theme.
- System theme.
- Reduced-motion preference.
- Sidebar preference.

### Learning preferences

- Primary programming language.
- Experience level.
- Learning goal.
- Daily study target.
- Weekly frequency.
- Timezone.

### Account

- Display account information.
- Change password using the authentication library's supported functionality.
- Sign out.
- View email verification status.

### Security

Where supported by the selected authentication version:

- View current session.
- View active sessions.
- Revoke other sessions.

Never display complete session tokens.

### Notifications

If email learning update preferences are shown, clearly explain that learning notifications are not yet delivered.

Default marketing and learning-update opt-ins to false.

### Settings quality

- Actual database persistence for applicable preferences.
- Accessible forms.
- Clear validation.
- Success and failure feedback.
- No non-functional settings.
- No misleading switches.

---

## 25. Admin dashboard foundation

Implement a separately protected admin application area.

### Admin overview

Show genuine database-derived metrics:

- Total registered users.
- Verified users.
- Users who completed onboarding.
- Number of curriculum levels.
- Number of curriculum modules.
- Module release status.

Use aggregate queries rather than loading every user into memory.

Do not display invented traffic or learning metrics.

### User directory

Implement:

- Paginated user table.
- Search by permitted user fields.
- Filter by role.
- Filter by verification status.
- Filter by onboarding status.
- Registration date.
- Safe profile summary.

Do not expose:

- Password hashes.
- Session tokens.
- Verification tokens.
- Reset tokens.
- Complete authentication account records.
- Unnecessary sensitive user data.

### Curriculum administration preview

Display:

- Curriculum levels.
- Curriculum modules.
- Module order.
- Prerequisites.
- Release status.

Keep curriculum management read-only in Phase 1 unless an explicitly scoped and tested editing workflow is implemented.

### Admin security

Protect every admin page and relevant data access function.

Verify admin authorization before returning data.

Learners must not access admin content by manually entering a URL or calling an API.

Do not implement public role promotion endpoints.

Record relevant administrative actions in audit logs.

---

## 26. API and server action design

Use a consistent application service pattern.

Suggested endpoints:

```text
GET    /api/me
PATCH  /api/me/profile
GET    /api/me/preferences
PATCH  /api/me/preferences
POST   /api/onboarding/complete
GET    /api/curriculum
GET    /api/curriculum/modules/:slug
GET    /api/health
```

Use Better Auth's official catch-all route for authentication.

Admin functionality may use protected server-side services or dedicated routes.

Avoid exposing redundant endpoints if Server Components can directly use authenticated application services.

### API conventions

Use consistent application error structures such as:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the provided information."
  }
}
```

Successful response example:

```json
{
  "success": true,
  "data": {}
}
```

Do not override the authentication library's required response format.

### HTTP status handling

Use appropriate statuses:

- 200: Successful operation.
- 201: Resource created.
- 400: Invalid request.
- 401: Authentication required.
- 403: Insufficient permissions.
- 404: Resource not found.
- 409: Conflict.
- 422: Validation failure where appropriate.
- 429: Rate limit exceeded.
- 500: Unexpected server error.

Return safe error messages.

Never return stack traces or raw SQL errors to clients in production.

### Validation

Use Zod schemas for:

- Registration-related application inputs.
- Onboarding.
- Profile updates.
- Preferences updates.
- Curriculum filters.
- Pagination.
- Route parameters.
- Environment variables.

Never trust client-submitted user IDs or roles.

Determine the authenticated identity from the verified server-side session.

---

## 27. Authentication and navigation flow

Implement and test these user journeys.

### Anonymous user

Landing page
→ Sign up
→ Email verification
→ Onboarding
→ Dashboard.

### Existing learner

Sign in
→ Validate session
→ Check verification
→ Check onboarding
→ Dashboard.

### Unverified learner

Sign in or verification flow
→ Verification required page
→ Resend verification if needed
→ Verify email
→ Continue to onboarding or dashboard.

### Incomplete onboarding

Authenticated verified user
→ Onboarding
→ Complete onboarding
→ Dashboard.

### Returning learner

Valid existing session
→ Dashboard.

### Password recovery

Forgot password
→ Recovery email
→ Reset password
→ Sign in.

### Administrator

Sign in
→ Authorized application access
→ Admin dashboard through authorized navigation.

### Unauthorized admin access

Learner
→ Attempts admin page or API
→ Access denied without leaking admin data.

### Sign out

Authenticated user
→ Sign out
→ Session invalidated
→ Public page or sign-in.

Avoid redirect loops.

Only allow safe, internal post-authentication redirect destinations.

---

## 28. Global error handling

Create reusable error handling utilities and UI components.

Handle:

- Invalid credentials.
- Duplicate account requests.
- Invalid form inputs.
- Expired verification tokens.
- Expired reset tokens.
- Expired sessions.
- Unauthorized access.
- Forbidden access.
- Database connection errors.
- Email delivery errors.
- Network failures.
- Unexpected application errors.

Implement:

- Route-level error boundaries.
- Global error boundary.
- Loading states.
- Custom 404 page.
- Access-denied page.
- Retry actions where appropriate.
- User-friendly error messages.

The 404 page should use a clean ThinkTrace technical design, not a cartoon illustration.

Log errors with sufficient diagnostic context while excluding sensitive data.

Do not hide exceptions by using empty catch blocks.

---

## 29. Security requirements

Treat security as part of the implementation, not a later improvement.

### Authentication security

- Secure password hashing.
- HTTP-only cookies.
- Secure production cookie configuration.
- Proper session expiration.
- Verification token expiration.
- Password reset token expiration.
- Session invalidation where appropriate.
- Trusted origins.
- Rate-limited authentication endpoints.

### Authorization security

- Enforce server-side permissions.
- Prevent insecure direct object references.
- Prevent role escalation.
- Protect admin routes.
- Protect user-specific resources.
- Validate user ownership.

### Input security

- Validate request bodies.
- Validate query parameters.
- Use parameterized database access.
- Prevent unsafe HTML rendering.
- Prevent SQL injection.
- Prevent cross-site scripting.
- Restrict unsupported URL schemes.
- Prevent unsafe redirects.
- Limit request sizes.

### Rate limiting

Protect authentication, verification resend, password recovery, and relevant mutation endpoints.

Use the authentication library's supported rate limiting and an appropriate shared or durable store for production where required.

Do not rely on an in-memory-only limiter as the sole distributed production protection.

### Infrastructure security

- No hardcoded credentials.
- No secrets in client bundles.
- No public database connection strings.
- Restrictive CORS where applicable.
- Appropriate security response headers.
- Content Security Policy compatible with the actual application.
- Avoid leaking internal information through health endpoints.
- Use HTTPS in hosted environments.

### Logging

Use structured logs.

Include appropriate request correlation identifiers where useful.

Redact:

- Passwords.
- Tokens.
- Cookies.
- Authorization headers.
- Connection strings.
- Email verification links.
- Password reset links.
- Sensitive user information.

Do not claim the application is fully secure merely because standard controls have been added.

Document remaining deployment security requirements.

---

## 30. Accessibility requirements

Target WCAG 2.2 AA for implemented interfaces.

Requirements:

- Semantic HTML.
- Correct heading hierarchy.
- Accessible form labels.
- Appropriate ARIA attributes.
- Visible keyboard focus.
- Keyboard-accessible navigation.
- Accessible dropdown menus.
- Modal focus management.
- Screen-reader-friendly notifications.
- Reduced-motion support.
- Adequate text contrast.
- Accessible interactive visualizations.
- Logical tab order.
- Skip-to-content link.
- Descriptive button names.
- Responsive zoom behavior.
- Do not rely on color alone to indicate status.

Verify important flows using automated accessibility checks and manual keyboard navigation.

---

## 31. Performance requirements

Implement with practical performance goals.

Requirements:

- Server Components by default.
- Minimize unnecessary client-side JavaScript.
- Lazy-load non-critical interactive components.
- Optimize fonts.
- Optimize static assets.
- Avoid unnecessary network requests.
- Avoid excessive re-rendering.
- Avoid loading large future-feature libraries.
- Use appropriate server-side caching for public curriculum metadata.
- Never publicly cache personalized or sensitive data.
- Prevent stale authentication data.
- Avoid layout shifts.
- Use skeletons where beneficial.
- Paginate admin user lists.

Target good Core Web Vitals where measurable:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

These are performance targets, not guarantees.

Measure actual results and document limitations.

---

## 32. SEO and application metadata

Configure metadata for public pages.

Include:

- Page titles.
- Meta descriptions.
- Open Graph metadata.
- Application favicon.
- Appropriate canonical URLs.
- Sitemap for public routes.
- robots.txt.

Suggested homepage title:

ThinkTrace — Learn DSA Through Interactive Problem-Solving

Suggested description:

Develop real algorithmic thinking through structured DSA learning, interactive visualizations, and guided problem-solving.

Prevent indexing of authenticated learner pages, administrative pages, and sensitive authentication routes where appropriate.

Do not expose private user data in page metadata.

Do not invent structured-data ratings or testimonials.

---

## 33. Testing strategy

Do not consider Phase 1 complete without automated verification.

### Unit tests

Test:

- Onboarding schemas.
- Profile validation.
- Preference validation.
- Curriculum metadata validation.
- Curriculum dependency graph.
- Duplicate dependency prevention.
- Recommendation rules.
- Pagination validation.
- Authorization-related pure utilities.
- Safe redirect validation.
- Binary search algorithm demonstration.
- Binary search visualization state generation.

### Component tests

Test:

- Registration form validation.
- Password visibility toggle.
- Onboarding step navigation.
- Theme controls.
- Roadmap filters.
- Empty states.
- Error states.
- Sidebar interactions.

### Database and integration tests

Test:

- Database migrations.
- Seed script idempotency.
- Unique constraints.
- User profile creation.
- User preference persistence.
- Atomic onboarding completion.
- Duplicate onboarding requests.
- Curriculum retrieval.
- Role authorization.
- Resource ownership.
- Protected application mutations.
- Unauthorized data access attempts.

### End-to-end tests

Create Playwright tests for the following scenarios.

Scenario 1: Registration.

- Open landing page.
- Navigate to registration.
- Register a unique test account.
- Confirm verification requirement.

Scenario 2: Email verification.

- Retrieve the verification email from the local mail-capture service.
- Open the verification link.
- Confirm the verified state.

Scenario 3: Onboarding.

- Complete all onboarding steps.
- Persist preferences.
- Confirm dashboard redirect.
- Reload and verify persistence.

Scenario 4: Sign in.

- Sign out.
- Sign in using the test account.
- Verify dashboard access.

Scenario 5: Route protection.

- Visit protected routes as an anonymous user.
- Verify safe authentication redirection.

Scenario 6: Admin protection.

- Attempt admin access as a learner.
- Verify access is denied.

Scenario 7: Profile editing.

- Update supported profile fields.
- Reload.
- Verify persistence.

Scenario 8: Learning preferences.

- Change programming language and study duration.
- Reload.
- Confirm updated settings.

Scenario 9: Theme.

- Switch light and dark themes.
- Reload.
- Verify persistence.
- Test system theme.

Scenario 10: Roadmap.

- Search modules.
- Filter modules.
- Expand curriculum levels.
- Inspect module prerequisites.

Scenario 11: Password recovery.

- Request a reset.
- Retrieve the test email.
- Reset the password.
- Verify the new password works.
- Verify invalid or expired tokens are rejected.

Scenario 12: Admin.

- Use an authorized test administrator.
- Access admin overview.
- Search and paginate users.
- Verify sensitive authentication fields are absent.

Scenario 13: Responsive layout.

Test representative viewport widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

Verify no unintended overflow, overlapping controls, or inaccessible navigation.

Scenario 14: Accessibility.

- Test keyboard navigation.
- Check essential form labels.
- Validate focus management.
- Run automated accessibility checks on key routes.

### Testing rules

- Use isolated test data.
- Never run tests against a production database.
- Do not add hidden authentication bypasses.
- Do not remove failing tests to make the build pass.
- Do not weaken assertions to conceal implementation defects.
- Document tests that cannot run because of missing infrastructure.
- Distinguish verified results from untested assumptions.

---

## 34. Visual inspection and UI quality gate

After implementation, start the development server and inspect the actual application in a browser.

Use Playwright, browser automation, or available browser tools.

Capture screenshots of:

- Landing page.
- Sign-in page.
- Sign-up page.
- Onboarding.
- Dashboard.
- Roadmap.
- Profile.
- Settings.
- Admin dashboard.

Inspect both light and dark themes.

Inspect desktop and mobile layouts.

Check:

- Typography.
- Component alignment.
- Padding.
- Spacing.
- Contrast.
- Visual hierarchy.
- Sidebar behavior.
- Navigation.
- Theme consistency.
- Animation behavior.
- Mobile responsiveness.
- Empty states.
- Loading states.
- Error states.

Fix any visual defects found.

Do not simply assume that a successful compilation means the interface is visually complete.

Store representative screenshots in a documented artifacts directory if the workspace supports it.

---

## 35. Continuous integration

Create a GitHub Actions workflow.

The workflow should run relevant checks on pull requests and pushes.

Required steps:

1. Checkout repository.
2. Set up the supported Node.js version.
3. Set up pnpm.
4. Restore dependency cache where appropriate.
5. Install dependencies using the frozen lockfile.
6. Run formatting checks.
7. Run lint.
8. Run TypeScript checks.
9. Run unit tests.
10. Start isolated test services where required.
11. Apply database migrations to the test database.
12. Run integration tests.
13. Build the application.
14. Run relevant end-to-end tests.

Use local test service containers or explicitly configured test infrastructure.

Do not embed production secrets in workflow files.

Do not deploy automatically to production as part of Phase 1 without authorization.

Document any required GitHub secrets and repository settings.

---

## 36. Developer commands

Provide root scripts equivalent to:

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm format
pnpm format:check
pnpm test
pnpm test:unit
pnpm test:integration
pnpm test:e2e
pnpm test:coverage
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm db:studio
```

Add infrastructure startup commands if useful.

Ensure scripts work correctly across the monorepo.

Do not define commands that reference nonexistent files.

Document any command that requires external configuration.

---

## 37. Documentation requirements

Maintain professional engineering documentation.

Create the following documents.

### README.md

Include:

- Product overview.
- Current development phase.
- Feature availability.
- Technology stack.
- Prerequisites.
- Installation.
- Environment setup.
- Local PostgreSQL setup.
- Neon configuration.
- Email configuration.
- Database migrations.
- Seed commands.
- Application startup.
- Testing commands.
- Admin initialization.
- Troubleshooting.
- Project structure.

### AGENTS.md

Provide persistent coding-agent instructions covering:

- Product vision.
- Approved architecture.
- Coding standards.
- Design principles.
- Security rules.
- Testing requirements.
- Phase boundaries.
- Documentation expectations.
- Restrictions on destructive changes.
- Requirement to preserve existing working functionality.
- Requirement to review the phase status before implementing future work.

### docs/PRD.md

Complete product requirements and scope.

### docs/ARCHITECTURE.md

- System design.
- Module boundaries.
- Data flow.
- Server/client separation.
- Future extension points.
- Architecture decisions.

### docs/DESIGN_SYSTEM.md

- Colors.
- Typography.
- Layout.
- Components.
- Animations.
- Accessibility.

### docs/DATABASE.md

- Schema.
- Relationships.
- Constraints.
- Indexes.
- Migration workflow.
- Seed strategy.
- Mermaid ER diagram.

### docs/AUTHENTICATION.md

- Registration.
- Login.
- Sessions.
- Email verification.
- Password reset.
- Roles.
- Authorization.
- Admin initialization.

### docs/API.md

- Available endpoints.
- Request formats.
- Response formats.
- Error codes.
- Authentication requirements.

### docs/CURRICULUM.md

- Six curriculum levels.
- Forty modules.
- MVP content groups.
- Module prerequisites.
- Release availability.

### docs/TESTING.md

- Testing strategy.
- Test commands.
- Test infrastructure.
- Coverage.
- Known limitations.

### docs/DEPLOYMENT.md

- Vercel-compatible deployment approach.
- Neon configuration.
- Production email configuration.
- Environment variables.
- Migration strategy.
- Production readiness checklist.

### docs/ROADMAP.md

Document all phases:

- Phase 1: Application Foundation.
- Phase 2: Course and Documentation Engine.
- Phase 3: Algorithm Visualization Engine.
- Phase 4: Code Editor and Execution System.
- Phase 5: Problem-Solving Training.
- Phase 6: Curriculum Expansion.
- Phase 7: Mastery and Revision Engine.
- Phase 8: AI Mentor.
- Phase 9: Interview and Assessment Arena.
- Phase 10: Administration and Production Hardening.

### docs/DECISIONS.md

Record significant architectural decisions and trade-offs.

### docs/PHASE_01_CHECKLIST.md

Maintain the implementation checklist with actual completion statuses.

### docs/PHASE_01_REPORT.md

Create the final implementation and verification report.

### SECURITY.md

Document security considerations, safe development practices, and outstanding deployment controls.

Do not invent a vulnerability-reporting email address.

### CHANGELOG.md

Create a versioned changelog.

Initial release:

```text
v0.1.0 — Application Foundation
```

Only mark this release complete after the completion gate passes.

Documentation must reflect actual implemented functionality.

Do not document nonexistent APIs or falsely claim tests passed.

---

## 38. Coding standards

Follow these engineering standards:

- Strict TypeScript.
- Clear domain-specific naming.
- No unnecessary any types.
- Small and focused modules.
- Consistent component APIs.
- Reusable validation schemas.
- Explicit error handling.
- Clear separation of concerns.
- Minimal duplication.
- No dead imports.
- No unused dependencies.
- No hardcoded secret values.
- No debug statements containing user data.
- No unnecessary abstractions.
- No massive page components containing all business logic.
- No unresolved imports.
- No hydration warnings.
- No avoidable browser console errors.
- No untracked critical TODO items.

Comments should explain complex reasoning or constraints, not repeat obvious code.

Use clear TypeScript types for application boundaries.

Avoid creating client-side state when server-derived state is sufficient.

Use Zustand only where shared interactive state genuinely requires it.

Use React Hook Form and Zod for complex forms.

Prefer native accessible controls and established UI primitives.

---

## 39. Development execution order

Perform implementation in the following sequence.

### Milestone 1: Workspace foundation

- Inspect repository.
- Initialize monorepo.
- Configure packages.
- Configure dependencies.
- Configure TypeScript.
- Configure linting and formatting.
- Configure build and development scripts.

### Milestone 2: Design system

- Implement semantic design tokens.
- Configure fonts.
- Configure themes.
- Create shared UI primitives.
- Create branding.
- Establish responsive layout standards.

### Milestone 3: Marketing website

- Build navigation.
- Build hero.
- Implement working Binary Search preview.
- Build learning methodology section.
- Build curriculum preview.
- Build feature presentation.
- Build footer.
- Verify responsive layouts.

### Milestone 4: Database

- Configure PostgreSQL.
- Configure Drizzle.
- Generate authentication schema.
- Implement application schema.
- Generate migrations.
- Configure seed data.
- Verify local database behavior.

### Milestone 5: Authentication

- Configure Better Auth.
- Implement registration.
- Implement login.
- Implement verification.
- Implement password reset.
- Implement sessions.
- Implement roles.
- Configure local email testing.

### Milestone 6: Learner onboarding

- Build multi-step interface.
- Implement validation.
- Persist learner profile.
- Persist preferences.
- Implement safe redirects.
- Verify onboarding idempotency.

### Milestone 7: Learner application

- Implement application shell.
- Implement sidebar.
- Implement top bar.
- Implement navigation search.
- Implement dashboard.
- Implement real learner data.

### Milestone 8: Curriculum roadmap

- Seed curriculum.
- Validate dependencies.
- Build public curriculum view.
- Build authenticated roadmap.
- Implement filtering and search.
- Implement module details.

### Milestone 9: Profile and settings

- Implement profile management.
- Implement learning preferences.
- Implement appearance preferences.
- Implement account settings.
- Implement supported session management.

### Milestone 10: Administration

- Initialize roles securely.
- Protect admin routes.
- Build dashboard.
- Build user directory.
- Build curriculum preview.

### Milestone 11: Security and verification

- Review authorization.
- Review input validation.
- Review secrets management.
- Run tests.
- Run accessibility checks.
- Inspect actual UI.
- Fix defects.

### Milestone 12: Documentation and completion

- Complete documentation.
- Update checklist.
- Run final quality checks.
- Create completion report.
- Stop after Phase 1.

Do not stop after scaffolding.

Do not move to the next milestone while critical errors remain in the current milestone.

---

## 40. Mandatory completion checklist

Phase 1 may be considered complete only when the following requirements are implemented and verified.

### Architecture

- [ ] Monorepo is configured correctly.
- [ ] Shared packages work.
- [ ] TypeScript strict mode is enabled.
- [ ] Development commands work.
- [ ] Production build succeeds.

### Design

- [ ] ThinkTrace branding is implemented.
- [ ] Professional landing page is implemented.
- [ ] Light theme works.
- [ ] Dark theme works.
- [ ] System theme works.
- [ ] Responsive layouts work.
- [ ] Shared component system exists.
- [ ] Motion respects accessibility preferences.

### Authentication

- [ ] Registration works.
- [ ] Sign-in works.
- [ ] Email verification works with configured test email delivery.
- [ ] Password recovery works.
- [ ] Sessions persist correctly.
- [ ] Sign out works.
- [ ] Protected routes work.
- [ ] Role escalation is prevented.

### Database

- [ ] Drizzle schema is complete.
- [ ] Migrations exist.
- [ ] Migrations are tested.
- [ ] Seed script is idempotent.
- [ ] Database constraints are verified.
- [ ] No production credentials are committed.

### Learning foundation

- [ ] Onboarding works.
- [ ] Onboarding persists data.
- [ ] Dashboard uses real data.
- [ ] Curriculum contains six levels.
- [ ] Curriculum contains forty modules.
- [ ] Curriculum prerequisites are validated.
- [ ] Roadmap search and filters work.
- [ ] Upcoming features are clearly labeled.

### User management

- [ ] Profile editing works.
- [ ] Learning preference editing works.
- [ ] Theme preferences persist.
- [ ] Settings work.
- [ ] Admin routes are protected.
- [ ] Admin metrics use real data.
- [ ] Admin user directory is paginated.

### Security

- [ ] Server-side authorization is implemented.
- [ ] Inputs are validated.
- [ ] Rate limiting is configured.
- [ ] Sensitive data is not exposed.
- [ ] Unsafe redirects are prevented.
- [ ] Sensitive logs are redacted.
- [ ] Production security requirements are documented.

### Quality assurance

- [ ] Lint passes.
- [ ] Formatting checks pass.
- [ ] TypeScript checks pass.
- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] Required end-to-end tests pass.
- [ ] Browser inspection is completed.
- [ ] Accessibility checks are completed.
- [ ] Critical defects are resolved.

### Documentation

- [ ] README is complete.
- [ ] AGENTS.md is complete.
- [ ] Architecture documentation exists.
- [ ] Database documentation exists.
- [ ] Authentication documentation exists.
- [ ] API documentation exists.
- [ ] Design system documentation exists.
- [ ] Testing documentation exists.
- [ ] Roadmap documentation exists.
- [ ] Phase completion report exists.

Every checklist item must be marked based on evidence.

If a requirement cannot be verified because of missing credentials, unavailable infrastructure, or environment restrictions, mark it as BLOCKED or NOT VERIFIED.

Never falsely mark an incomplete feature as complete.

---

## 41. Final verification commands

Run the appropriate configured commands before delivering the final report.

At minimum:

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test:unit
pnpm test:integration
pnpm build
pnpm test:e2e
```

Run database migration and seed verification against an isolated development or test database.

If commands fail:

1. Inspect the failure.
2. Identify the underlying cause.
3. Correct the implementation.
4. Rerun the affected check.
5. Rerun dependent checks.
6. Record the final verified result.

Do not bypass failing checks using unnecessary ignore rules.

Do not disable TypeScript checking or ESLint to achieve a successful build.

Do not claim that unexecuted commands passed.

---

## 42. Final implementation report

After completing Phase 1, create docs/PHASE_01_REPORT.md.

Include the following sections.

### 1. Executive summary

Describe what has been implemented.

### 2. Feature status

Use a table:

| Feature            | Status        | Verification |
| ------------------ | ------------- | ------------ |
| Project foundation | Actual status | Evidence     |
| Design system      | Actual status | Evidence     |
| Authentication     | Actual status | Evidence     |
| Database           | Actual status | Evidence     |
| Onboarding         | Actual status | Evidence     |
| Dashboard          | Actual status | Evidence     |
| Roadmap            | Actual status | Evidence     |
| Profile            | Actual status | Evidence     |
| Settings           | Actual status | Evidence     |
| Administration     | Actual status | Evidence     |

### 3. Architecture

Explain the final implemented structure and important decisions.

### 4. Installed dependencies

List actual major packages and selected versions.

### 5. Database changes

List actual tables, migrations, relationships, and seed data.

### 6. Available routes

List implemented routes, protected routes, and upcoming feature routes.

### 7. Environment requirements

List required environment variables and external configuration.

Never include actual secret values.

### 8. Test results

Report actual:

- Unit test counts.
- Integration test counts.
- End-to-end test counts.
- Passed tests.
- Failed tests.
- Skipped tests.
- Lint result.
- TypeScript result.
- Build result.
- Accessibility findings.

### 9. UI verification

Include representative screenshots or screenshot paths where available.

### 10. Security review

Describe implemented security controls and remaining risks.

### 11. Known limitations

Clearly identify any incomplete, deferred, blocked, or unverified functionality.

### 12. Startup instructions

Provide exact commands required to run the application.

### 13. Phase 2 readiness

Describe which Phase 1 foundations are ready for the Course and Documentation Engine.

Do not implement Phase 2.

### 14. Final status

Use one of the following statuses:

- PHASE 1 COMPLETE AND VERIFIED.
- PHASE 1 IMPLEMENTED WITH VERIFICATION BLOCKERS.
- PHASE 1 INCOMPLETE.

Select the status based on actual evidence.

---

## 43. Non-negotiable instructions

This project is important and must be treated as a real software product.

Follow these rules throughout implementation:

1. Do not deliver a superficial prototype.
2. Do not stop after creating the folder structure.
3. Do not create fake authentication.
4. Do not hardcode user progress.
5. Do not generate fictional analytics.
6. Do not create misleading UI controls.
7. Do not leave core buttons non-functional.
8. Do not build unnecessary features outside Phase 1.
9. Do not expose secrets.
10. Do not disable security to simplify development.
11. Do not ignore failing builds.
12. Do not skip important tests.
13. Do not claim unverified functionality works.
14. Do not use cartoon-style educational animations.
15. Do not create a generic template-like user interface.
16. Do not duplicate components unnecessarily.
17. Do not introduce premature architectural complexity.
18. Do not overwrite unrelated user changes.
19. Do not perform destructive database or Git operations.
20. Do not deploy production resources without permission.
21. Do not move to Phase 2 without approval.
22. Do not finish with an explanation alone; implement the actual application.

Where external configuration is missing, complete all independent implementation work, provide a secure local testing alternative where possible, and document the exact remaining blocker.

Start by inspecting the repository and creating the Phase 1 implementation checklist.

Then implement every required milestone, verify the actual application, fix discovered defects, and deliver the final Phase 1 implementation report.

Build ThinkTrace with the craftsmanship expected from a premium developer-focused educational platform.

BEGIN PHASE 1 IMPLEMENTATION NOW.

## Approved Phase 2 specification

The complete authorized Phase 2 brief is preserved in [PHASE_02_REQUIREMENTS.md](PHASE_02_REQUIREMENTS.md). It supersedes earlier statements that Phase 2 is unapproved; Phase 3 remains excluded.

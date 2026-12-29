# Multi-Service Platform MVP — Plan

## Top-Level Overview

**Goal:** Build, from scratch, a new multi-service business platform with a public website, an online service catalog, a login-gated service-request flow, and a staff dashboard to process requests. The structure and feature set are inspired by the reference site `https://www.hmultiis.com` (reference only; nothing is being rebuilt or copied).

**Reference observations (from hmultiis.com pages: Home, /services/, /contact/):**
- Pages: Home, About, Services (about 20 services in about 11 categories), News, Contact.
- Languages: FR, EN, SW, LN, KG.
- Visitors must log in before submitting a service request (name, phone, email, exact service name, detailed need, location, urgency).
- Contact channels: phone, email, WhatsApp, Telegram, Signal.
- Payments are confirmed manually. There is a USD/CDF converter.

**Confirmed MVP scope:**
- Public site: Home, About, Services list and detail, News, Contact.
- Languages: French and English at launch; i18n architecture ready for Swahili, Lingala, Kikongo later.
- Service catalog: stored as editable data. Now seeded from the Strategic Plan: 10 departments as categories and 29 derived services (see `docs/decisions.md` section 13.2), to be confirmed by the owner.
- Clients: register and log in with email + password OR phone OTP (SMS/WhatsApp); submit service requests; view "My requests".
- Staff dashboard (inside our own app): request inbox, status changes, assignment, comments, and management of services and news/pages.
- Market: DRC / East Africa; mobile-first, low bandwidth.

**Explicitly out of scope for MVP:** online payments, quotes, per-service tracking modules (construction, property management, logistics, payroll), a currency converter, a separate headless CMS, and SW/LN/KG content.

**Approach and stack (confirmed):**
- Monorepo; Next.js + TypeScript (frontend); NestJS modular monolith (API); PostgreSQL + Redis; Docker; GitHub Actions.
- Hosting: managed and low-ops. Vercel for web; a managed container service (Render, Railway or Fly) for the API; managed Postgres and Redis; Cloudflare in front.
- Scalability principles: stateless API, module boundaries that allow later extraction, async jobs through a queue, config via environment variables, structured logging and error tracking, append-only request history.

**Scope update from the Strategic Plan** (owner document "Plan Strategique de l'entreprise", LK Congo Nexus International SARL; facts recorded in `docs/decisions.md` sections 1, 11 and 13):
- Business: LK CONGO NEXUS INTERNATIONAL SARL, short name LK CNI, tagline "Connecting Opportunities, Delivering Excellence", positioned as an "Integrated Business, Technical & Management Services Provider".
- Two locations: head office in Lubumbashi (Haut-Katanga), agency in Bunia (Ituri). Locations are data, so more can be added later (the plan names Kolwezi, Kinshasa, Goma, Kisangani as possible extensions).
- Ten departments become the top-level catalog categories: Administration & Facility Management; Construction & Property Management; Automotive & Mechanical Services; Consulting & Business Development; General Trading & Procurement; Transport & Logistics; Hospitality & Catering; ICT & Digital Solutions; Payroll & Payment Coordination; Commercial & Representation Services. A new service area compared with the earlier plan: automotive and mechanical services.
- The audience is mostly organizations (mining companies and subcontractors, NGOs, institutions, construction, transport, commercial firms, hotels and restaurants, property owners) plus individuals. The request form gains: client type, organization name, preferred location (Proposed, owner to confirm).
- Regulated activities (guarding and surveillance, money transfer) are allowed only after authorizations. The catalog gets an availability flag; money transfer is not in the seed list; nothing regulated is advertised as available until the owner confirms (Proposed).
- The 2027-2031 roadmap is internal and is not published on the website.
- The MVP boundary is unchanged: no payments, quotes, per-service tracking modules, currency converter or extra languages.

**Priority change: design first.** The owner asked to prioritize design so a prototype exists before the complex work. A design-first phase (D1, D2, D3 and a Design Gate DG) is inserted before sub-task 3. Sub-tasks 3 to 12 are on hold until the owner passes the gate and the plan is updated.

**Workspace state:** sub-tasks 1 and 2 are done. The repository has a pnpm monorepo (`apps/web`, `apps/api`, `packages/shared`), `docs/decisions.md`, and no business code yet. Conventions are in `README.md`.

**Working method:** process the sub-tasks one at a time, in order. After each sub-task, update its Status here, add any context the next sub-task needs, and wait for user approval before continuing.

---

## Sub-Tasks

### 1. Pre-build decisions and assets checklist

**Intent:** Remove blockers before coding by deciding and collecting everything the build depends on.

**Expected Outcomes:**
- A completed checklist (a `docs/decisions.md` file) with every item decided or explicitly deferred.
- Accounts and credentials needed for the build identified.

**Todo List:**
1. Record the business identity: name, logo, brand colors and fonts, tone of voice, legal footer information.
2. Choose and register the domain; decide the email sender domain.
3. Confirm the hosting accounts: Vercel, container platform (Render, Railway or Fly), managed Postgres and Redis, Cloudflare, object storage.
4. Choose providers for transactional email and for SMS/WhatsApp OTP (check coverage and pricing for DRC / East Africa numbers).
5. Decide the error tracking and uptime monitoring tools.
6. Define the staff roles and the number of initial staff accounts.
7. Collect or draft the real service list (names, categories, descriptions, FR and EN). Until then use placeholders.
8. Decide the service-request form fields (reference fields: full name, phone, email, service, detailed need, location, urgency) and which are required.
9. Define the request status lifecycle and the urgency options.
10. Decide which data protection and legal pages are needed (privacy policy, terms, cookie notice) and review applicable local requirements with a qualified advisor.
11. Decide the contact channels to show (phone, email, WhatsApp and so on) and the office address.

**Relevant Context:** Reference site contact form and channel list (`/contact/`), service categories (`/services/`).

**Status:** [x] done

**Context for next sub-task:** Deliverable is `docs/decisions.md` (items 1-11 covered, each marked Decided / Proposed / Open). Nothing in sub-task 2 is blocked: it can use placeholders. Items still **Open** (owner must supply):
- Business and legal name, logo, brand colors, custom font (if any), legal footer details.
- Domain name and TLD; email sender addresses.
- Hosting account creation and billing; choice of container platform and managed Postgres/Redis vendor; object storage vendor.
- Email provider and SMS/WhatsApp OTP provider (candidates and criteria listed; coverage and pricing for DRC / East Africa not yet verified; real-number testing needed).
- Number and identity of initial staff accounts, MFA decision, alert recipients.
- Real service list (FR/EN) and any per-service extra form fields. The 20 services in 11 categories in the file are placeholders.
- Open questions on staff visibility, email for phone-only accounts, reopening/cancelling requests, response-time targets.
- Legal page content, data-retention periods and consent requirements (needs a qualified advisor).
- Contact details (phone, email, WhatsApp, Telegram, Signal), office address, opening hours, social links.

Proposed defaults (owner to confirm) that sub-task 2 and later may rely on: roles client/staff/manager/admin; request statuses Submitted, In review, Awaiting client, In progress, Completed, Declined, Cancelled; urgency Normal/High/Urgent; Sentry for error tracking; essential cookies only.

---

### 2. Repository, tooling and project foundation

**Intent:** Create a clean, reproducible monorepo that every later sub-task builds on.

**Expected Outcomes:**
- Monorepo with a web app, an API app, and a shared package (shared types and validation schemas).
- Local environment started with a single command (Docker for Postgres and Redis).
- Linting, formatting, type-checking, and a test runner configured and passing on an empty baseline.
- README with setup instructions.

**Todo List:**
1. Initialize the monorepo with a workspace manager; create the web, API and shared packages.
2. Configure TypeScript, ESLint, Prettier, and commit hooks.
3. Add Docker Compose for local Postgres and Redis; add an environment variable template and config validation.
4. Scaffold the Next.js app and the NestJS app with health-check endpoints.
5. Choose and configure the ORM and migration tool, and the shared validation library.
6. Set up the unit-test and end-to-end test runners.
7. Write the README and contribution conventions (branching, commits, folder structure).

**Relevant Context:** Stack decisions above; empty workspace.

**Status:** [x] done

**Context for next sub-task:**
- **Decisions file:** all former "Proposed" items in `docs/decisions.md` are now Decided (owner confirmed); "Open" items unchanged. New section 12 records the technical choices.
- **Layout:** pnpm workspace. `apps/web` (Next.js 16, App Router, port 3000), `apps/api` (NestJS 11, port 4000), `packages/shared` (`@msp/shared`, Zod 4, compiled to `dist/` as CommonJS, so it must be built before the apps type-check, test or run; the root scripts do this). Package names are `@msp/web`, `@msp/api`, `@msp/shared`.
- **ORM and migrations:** Drizzle ORM + drizzle-kit (`pg` driver). Schema file `apps/api/src/db/schema.ts` is empty on purpose (sub-task 4 adds tables). Config `apps/api/drizzle.config.ts`; SQL migrations go to `apps/api/drizzle/` (committed). `pnpm db:generate` and `pnpm db:migrate` were run against local Postgres and work (no tables yet). Run the migrate command as the deploy migration step in sub-task 3. No Drizzle client/Nest provider exists yet; add one in sub-task 4 or 5.
- **Commands (repo root):** `pnpm install`, `pnpm infra:up`, `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm db:generate`, `pnpm db:migrate`. CI (sub-task 3) should run: `pnpm install --frozen-lockfile`, `format:check`, `lint`, `typecheck`, `test`, `test:e2e`, `build`.
- **Config:** one root `.env` (copy of `.env.example`, git-ignored) shared by both apps. API variables (Zod-validated in `apps/api/src/config/env.ts`): `PORT`, `DATABASE_URL`, `REDIS_URL`, `CORS_ORIGIN`. Web variable (validated in `apps/web/src/env.ts`): `NEXT_PUBLIC_API_URL`. Compose also reads `POSTGRES_*` and `REDIS_PORT`. Add new variables to `.env.example` and the schema together.
- **Health endpoints:** API `GET /health`, web `GET /api/health`; both return `{status, service, timestamp}` (schema `healthResponseSchema` in `@msp/shared`). They are liveness only (no DB or Redis check yet); use them for the uptime checks. No `/v1` prefix or OpenAPI yet (sub-task 7).
- **Tests:** Jest + ts-jest and a supertest e2e for the API (`apps/api/test`, `*.e2e-spec.ts`; boots without a database today, so DB-backed integration tests are still to be added); Vitest for web and shared. No browser e2e runner yet (belongs with sub-tasks 10-11).
- **Tooling:** ESLint 9 flat config (`eslint.config.mjs`), Prettier, Husky hooks (`pre-commit` lint-staged, `commit-msg` commitlint, Conventional Commits). Prettier ignores `docs/decisions.md` and this plan file. Branch and commit conventions are in `README.md`.
- **Git:** `git init` was done (branch `main`) but nothing is committed yet and there is no remote; the owner or sub-task 3 must create the GitHub repository and make the first commit.
- **Docker:** `docker-compose.yml` (project name `msp`) runs Postgres 17 and Redis 7 with health checks. Locally port 6379 was already taken by another container, so `.env` used `REDIS_PORT=6380` and `REDIS_URL=redis://localhost:6380`; the template keeps the default 6379.
- **Not done on purpose:** no auth, no domain tables, no i18n, no UI beyond a placeholder home page, no CI, no Redis client or queue, no Sentry.

---

## Design-first phase (inserted before sub-task 3)

Added after the owner supplied the Strategic Plan and asked to prioritize design so that a prototype exists before the more complex work. The numbering of sub-tasks 1-12 is unchanged. Sub-tasks D1, D2, D3 and the Design Gate (DG) now run **before** sub-task 3. Sub-tasks 3 to 12 are **on hold** until the owner passes the gate.

The prototype is front-end only: no real backend, database, authentication or notifications. It uses mock data and runs in the existing `apps/web` app, so useful parts carry forward into sub-tasks 8 to 11. The `impeccable` and `emil-design-eng` skills are available for the design work and can be activated by the sub-task agent.

### D1. Design discovery: information architecture and wireframes

**Intent:** Decide what the site contains and how people move through it, before choosing visuals. This keeps the prototype grounded in the owner's business (10 departments, two locations, mostly organizational clients) instead of generic templates.

**Expected Outcomes:**
- `docs/design/ux-brief.md`: audience segments (from the Strategic Plan target clients), their main goals, key messages (positioning and tagline), and content tone.
- A sitemap, with the public pages and the client and staff areas.
- User flows: visitor to service to login to request; client checks "My requests"; staff processes a request.
- Low-fidelity wireframes (mobile first, then desktop) of the key screens: Home, Services list, Department and Service detail, Contact with two locations, Login/Register/OTP, Request form, My requests, Staff inbox and request detail.
- A content inventory listing which content is real (from the Strategic Plan) and which is placeholder.

**Todo List:**
1. Read `docs/decisions.md` (sections 1, 8, 9, 11 and 13) and the Strategic Plan facts recorded there.
2. Write the UX brief: segments, goals, messages, tone, constraints (mobile first, low bandwidth, FR primary and EN, accessibility).
3. Define the sitemap and navigation, including how departments and services are browsed and how the two locations appear.
4. Map the three user flows, including empty, error, slow-connection and regulated-service ("not yet available") states.
5. Produce the wireframes as simple, reviewable artifacts in `docs/design/` (for example static HTML or Markdown plus diagrams); keep them low-fidelity.
6. Build the content inventory and flag items needing owner input.
7. Record open design questions for the owner.

**Relevant Context:** `docs/decisions.md` sections 1, 8, 9, 11, 13; reference site structure (`https://www.hmultiis.com`, used only as a structural reference); `apps/web` placeholder app.

**Status:** [x] done

**Context for next sub-task (D2):**
- **Working defaults recorded** in `docs/decisions.md` (sections 8 and 13, plus a new legend entry) as "Decided as working default (owner, design phase)": the 29-service / 10-department list (guarding and surveillance shown as "subject to authorization, not yet available"; money transfer not included) and the request-form additions client type, organization name, preferred location (Lubumbashi, Bunia, no preference). Other 13.4 questions stay Open; the design treats them as flexible (tagline in English as written; Lubumbashi labelled head office, Bunia agency).
- **Deliverables in `docs/design/`:** `ux-brief.md` (segments, goals, messages, tone, constraints), `sitemap-and-navigation.md` (sitemap, navigation, department/service browsing, two locations), `user-flows.md` (flows A visitor to request, B My requests, C staff processing, D contact; with empty, error, slow, regulated states), `wireframes/index.html` (static, opens in a browser; mobile and desktop frames for W1 Home, W2 Services, W3 Department and Service detail incl. regulated state, W4 Contact with two locations, W5 Login/Register/OTP, W6 Request form and confirmation, W7 My requests, W8 Staff inbox, W9 Staff request detail), `content-inventory.md` (real vs placeholder vs open), `open-questions.md` (19 questions with working defaults).
- **For D2 to respect:** wireframes are grayscale only; no visual decisions were made. Design for FR text length, a visible language switcher, a text wordmark "LK CNI", an availability tag ("subject to authorization") component, status badges with text labels (never color alone), empty/loading/error states, and an optional-image approach (site works with no images). Department 09 is described only as administrative assistance and coordination. The 2027-2031 roadmap is not published.
- **Open design questions for the owner** (full list in `docs/design/open-questions.md`): tagline language; regulated service visibility and wording; department 09 wording (with advisor); location labels; which services at launch; segment landing sections; staff inbox split by location and staff visibility; client reply/cancel rules; internal notes; phone code channel (SMS or WhatsApp); response-time promises; text search on Services; consent checkbox; images available; monitored contact channels. Logo, colors, font, contact details and legal texts remain Open.
- **Not drawn in D1** (described in the sitemap, built simply in D3): News list/article, About, legal pages, services/news management, counts, staff and users management.

---

### D2. Visual direction and design system

**Intent:** Give the owner a concrete look to react to, and make it reusable code so the prototype and the real build share it.

**Expected Outcomes:**
- Two or three visual direction options (palette, typography, imagery style, tone) for the owner to choose from, since logo and brand colors are still Open. The owner picks one, or asks for changes.
- Design tokens (colors, type scale, spacing, radii, shadows, motion) implemented in `apps/web`, easy to swap when the real logo and colors arrive.
- A small component set (buttons, inputs, form fields, cards, navigation, language switcher, status badges, tables, empty/loading/error states) that works with keyboard and screen readers and is light on bandwidth.
- A text wordmark placeholder for "LK CNI" until the logo is supplied.
- Documented performance budget for the web app (page weight, JS size).

**Todo List:**
1. Propose the visual directions with short rationales tied to the brand positioning; present them to the owner and record the choice in `docs/design/`.
2. Implement the tokens in `apps/web` and document how to change them.
3. Implement the component set with FR/EN-length content in mind (French strings are longer) and contrast and focus states that meet accessibility needs.
4. Add a simple internal page that shows all components in one place for review.
5. Define the performance budget and note how it will be checked later (sub-task 8).

**Relevant Context:** D1 outputs; `docs/decisions.md` section 1 (logo, colors, fonts Open; fonts Decided as a light sans-serif or system stack); `apps/web`.

**Status:** [x] done

**Context for next sub-task (D3):**

- **Owner inputs used:** brand colors light blue `#A8D8FF` and deep burgundy `#5C0A24` (**Decided (owner)**; the owner typed `5COA24`, read as the digit 0, **to be confirmed**); no logo yet (text wordmark placeholder); fully responsive, mobile first, light on bandwidth; every question in `docs/design/open-questions.md` accepted at its stated working default. All recorded in `docs/decisions.md` section 1 and `docs/design/open-questions.md`. Because the colors are fixed, one recommended direction was delivered instead of 2 or 3 options, plus one alternative ("Deep header": burgundy header, light-blue footer) that works by changing tokens only.
- **Documents (`docs/design/`):** `visual-direction.md` (direction, color use, derived colors, typography, imagery, tone, computed contrast tables, forbidden combinations, status shapes, how to change tokens), `performance-budget.md` (measured baseline, budget, rules, how it is checked), `screenshots/` (FR at 375, 768 and 1280 px, EN at 375 px, mobile menu open).
- **Tokens:** `apps/web/src/styles/tokens.css`. Re-brand by editing only `--brand-light` and `--brand-deep`; tints, hovers and roles derive from them. Components use roles (`--color-*`, `--tone-*`) and scales (`--text-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--duration-*`) and never raw hex. Breakpoints: `src/styles/breakpoints.ts` (md 48em, lg 64em, xl 80em; mobile first with `min-width`). `src/styles/base.css` (reset, typography, focus, layout helpers: `.container`, `.main`, `.section`, `.grid`, `.grid--2|3`, `.visually-hidden`, `.skip-link`), `src/styles/components.css`. All three are imported in `src/app/layout.tsx`.
- **Contrast guard:** `src/styles/contrast.ts` and `tokens.test.ts` recompute WCAG contrast from `tokens.css` for 33 pairs in both directions, check the documented "must not use" pairs really fail, and reject raw hex or undeclared breakpoints in stylesheets. A bad brand swap fails `pnpm test`.
- **Components (`apps/web/src/components/`):** `Wordmark` (the only place that draws the brand name; replace its body with the logo), `Button` and `ButtonLink` (primary, secondary, ghost, `block`, `loading`), `Fields` (`TextField`, `TextAreaField`, `SelectField`, `CheckboxField`, `RadioGroup`; labels, hints, linked errors, fields required by default and `optionalText` for optional ones), `Card` and `ServiceCard` (one link per card), `Badges` (`StatusBadge` with the 7 statuses, `AvailabilityTag` for "subject to authorization"), `DataTable` (stacked cards on phones, real table from 48em), `States` (`EmptyState`, `LoadingState`, `ErrorState`), `SiteHeader` + `MobileNav` (client component; menu button below 64em, language switcher always visible, optional primary action item), `LanguageSwitcher`, `SiteFooter` (legal slot), `Icon`, `cx`. Components take translated strings as props and know nothing about i18n.
- **Review page:** `/design` (and `/design?lang=en`), `src/app/design/` (`page.tsx`, `copy.ts` with FR and EN labels, `design.css`). Not indexed (`noindex`). Its `copy.ts` and the `?lang=` switch are throwaway: D3 replaces them with real i18n (locale-aware routes, dictionaries, `<html lang>` per locale; the root layout still has `lang="fr"` and `/design` wraps content in a `lang` element).
- **How D3 uses it:** build pages with `SiteHeader` + `SiteFooter` in a layout, `.container`/`.main`/`.section`/`.grid` for layout, `ServiceCard` for departments and services, `StatusBadge` and `DataTable` for My requests and the staff inbox, the field components for the request form, and the state components for empty, loading and error. Pass `LanguageSwitcher` options built from the i18n routes. `StatusBadge` takes the 7 status keys from decisions section 9; `AvailabilityTag` takes `available` or `authorization`. Not built (add simply in D3 if needed): tabs or filters UI, pagination, file upload, dialog/toast, a staff-area shell, a client-area sub-navigation.
- **Decisions and findings:** system font stack, two weights (400, 600), no font download; status never by color alone (label plus shape plus tone); focus ring burgundy on light surfaces and light blue on burgundy; light blue is never used for text, icons or borders on white (1.51:1). Measured: the design system is about 4.6 KB gzip of CSS; the Next.js and React runtime is about 137 KB gzip of JavaScript on an empty page, which is the real floor for the proposed 170 KB JS budget (`performance-budget.md`). The header keeps a menu button on tablets (below 64em) because six items do not fit one row at 768 px; the full company name joins the wordmark in the header from 80em. The mobile menu was checked in a headless browser (opens, Escape closes and returns focus, closed menu is removed from tab order); full screen-reader and real-keyboard testing was not done.
- **Open owner questions:** confirm `#5C0A24`; choose the recommended direction or "Deep header"; logo (and any custom font); photos or illustrations (none assumed); the tagline wording difference noted in `open-questions.md` (English as written is used); the proposed performance budget numbers; plus all earlier open items (contact details, legal footer, domain, providers) unchanged.

---

### D3. Clickable front-end prototype

**Intent:** Let the owner see and touch the product on a real phone before committing to backend work.

**Expected Outcomes:**
- A running prototype in `apps/web`, French and English, mobile first, using mock data only:
  - Public: Home, Services (10 departments and the derived services from `docs/decisions.md` section 13), Service detail with "Request this service", News list and article, About, Contact with two locations.
  - Client: register and login screens (email and phone OTP, simulated), the request form (including client type, organization name, preferred location, urgency, attachment field), confirmation, "My requests" list and detail with status history.
  - Staff: dashboard with inbox filters (status, department, urgency, location), request detail with simulated assign, status change and comment, and a simple services and news management view.
- A regulated service shown in its "not yet available" state.
- Realistic placeholder content in French and English, clearly marked as placeholder where it is not from the Strategic Plan.
- Instructions to run the prototype, and a short list of what is simulated.
- Optional: a hosted preview (only if the owner provides a hosting account); the prototype must not depend on it.

**Todo List:**
1. Create mock data modules for departments, services, requests, news and users, in FR and EN, typed with the shared Zod schemas where they exist.
2. Add i18n for FR and EN and the language switcher.
3. Build the public pages from the D1 wireframes using the D2 components.
4. Build the client flows with simulated login, OTP and request submission (state kept locally; no network calls to the API).
5. Build the staff screens with simulated actions.
6. Check on a narrow viewport and with a throttled connection; check keyboard navigation and contrast.
7. Run lint, type-check, unit tests and build, and fix failures.
8. Write `docs/design/prototype-notes.md`: how to run it, what is simulated, which parts can be reused in sub-tasks 8 to 11, and issues found.

**Relevant Context:** D1 and D2 outputs; `docs/decisions.md` sections 8, 9, 13; `apps/web` (Next.js 16, App Router); `@msp/shared`.

**Status:** [ ] pending

---

### DG. Design review gate (owner decision)

**Intent:** Stop and decide, with the prototype in hand, whether and how to proceed to the complex work.

**Expected Outcomes:**
- The owner has reviewed the prototype (ideally on a real phone on a slow connection) and gives feedback.
- A recorded decision: proceed as planned, proceed with changes, or iterate on the design.
- Sub-tasks 3 to 12 re-scoped or re-ordered as needed, and the plan updated.
- Remaining Open items from `docs/decisions.md` (section 13.4 and the summary) reviewed with the owner, including which services appear at launch.

**Todo List:**
1. Present the prototype and the notes to the owner.
2. Collect feedback and record it in `docs/design/review-notes.md`.
3. Confirm or change the service list, the request form fields and the staff screens.
4. Decide go, change or iterate; update this plan (statuses, scope notes, order of sub-tasks 3 to 12).

**Relevant Context:** D3 prototype notes; `docs/decisions.md` summary.

**Status:** [ ] pending

---


### 3. CI/CD and environments

**Intent:** Ensure every change is checked automatically and can be deployed safely from the start.

**Expected Outcomes:**
- GitHub Actions pipeline running lint, type-check, tests, and build on every pull request.
- Staging and production environments defined, with secrets stored in a secret manager rather than in git.
- Web and API deployable to the chosen managed hosts, with database migrations run as part of deploy.

**Todo List:**
1. Create the CI workflow (lint, type-check, test, build).
2. Provision staging and production services: web, API, Postgres, Redis, object storage.
3. Configure environment variables and secrets per environment.
4. Create the deploy workflows and the migration step; document rollback.
5. Put Cloudflare in front (DNS, TLS, caching rules, basic WAF/rate rules).
6. Add error tracking and uptime checks to staging.

**Relevant Context:** Hosting choice (Vercel, container platform, managed Postgres/Redis, Cloudflare).

**Hold note:** on hold until the Design Gate (DG).

**Status:** [ ] pending

---

### 4. Database schema and domain model

**Intent:** Define the data foundation so the catalog, requests and users can scale without rework.

**Expected Outcomes:**
- Migrations for the core tables, with seed data (placeholder categories and about 20 services in FR and EN).
- Documented entity relationships and conventions.

**Todo List:**
1. Define the entities: User (with roles), Staff assignment, ServiceCategory, Service, translation tables (locale-aware names and descriptions), ServiceRequest, RequestEvent (append-only status and comment history), Attachment, NewsArticle (with translations), Page content if needed.
2. Add a per-service request-form definition (a field schema stored as data) so services can add fields without a deploy; decide how much flexibility the MVP needs.
3. Apply conventions: UUID/ULID public IDs, created/updated timestamps, soft delete where appropriate, locale handling.
4. Add indexes based on the expected queries (inbox filtering by status, service, assignee, date).
5. Write migrations and a seed script; verify migrate-from-empty works.
6. Document the data model in `docs/`.

**Relevant Context:** Reference request fields and the services/categories structure.

**Scope note (Strategic Plan):** on hold until the Design Gate (DG). When resumed, the model must also cover: departments as top-level categories (10), a per-service availability flag (available, or subject to authorization and not yet offered), locations as data (Lubumbashi, Bunia, extensible), and the extra request fields (client type, organization name, preferred location) once the owner confirms them. Seed data comes from `docs/decisions.md` section 13.2, adjusted by the DG outcome.

**Status:** [ ] pending

---

### 5. Authentication and authorization

**Intent:** Let clients and staff sign in securely, with email/password and phone OTP.

**Expected Outcomes:**
- Registration and login by email + password (with email verification) and by phone OTP (SMS/WhatsApp).
- Role-based access (client, staff, manager, admin) enforced in the API.
- Sessions or tokens handled securely; password reset works.

**Todo List:**
1. Decide between a managed auth service and in-house implementation using established libraries (do not hand-roll cryptography).
2. Implement registration, email verification, login, logout, and password reset.
3. Implement phone OTP: request, verify, expiry, resend limits, and abuse protection.
4. Add roles and guards in the API; protect staff routes in the web app.
5. Add rate limiting on auth endpoints; add MFA for admin/staff accounts if included in scope.
6. Cover the flows with automated tests.

**Relevant Context:** The reference site requires login before submitting a request (`returnTo` redirect pattern).

**Status:** [ ] pending

---

### 6. Notifications and background jobs

**Intent:** Send reliable email and OTP/status messages without blocking requests.

**Expected Outcomes:**
- Queue-backed worker using Redis.
- Templated email and SMS/WhatsApp messages in FR and EN.
- Failed deliveries retried and logged.

**Todo List:**
1. Set up the job queue and worker process.
2. Integrate the chosen email and SMS/WhatsApp providers behind an interface so providers can be swapped.
3. Create message templates (verification, OTP, request received, status changed) in FR and EN.
4. Add retry, dead-letter handling, and delivery logging.
5. Notify staff when a new request arrives.

**Relevant Context:** Providers chosen in sub-task 1.

**Status:** [ ] pending

---

### 7. Service catalog and request API

**Intent:** Provide the backend capabilities for the core business flow.

**Expected Outcomes:**
- Public endpoints for categories, services and news (localized).
- Authenticated endpoints to create a request and list or view the client's own requests.
- Staff endpoints for the inbox (filter, search, paginate), assignment, status transitions, comments, and attachments.
- Validated status transitions and an append-only audit trail.
- An OpenAPI specification published for the API.

**Todo List:**
1. Build the catalog and news modules with locale handling and fallbacks.
2. Build the request module: creation with validation, idempotent submission, and a defined status lifecycle.
3. Build the staff request-management endpoints (assign, change status, comment) with permission checks.
4. Add attachment upload through pre-signed object-storage URLs with file type and size limits.
5. Build admin CRUD for categories, services and news.
6. Version the API (`/v1`), add rate limiting, and publish OpenAPI.
7. Write integration tests against a real database.

**Relevant Context:** Schema from sub-task 4; auth from sub-task 5; notifications from sub-task 6.

**Status:** [ ] pending

---

### 8. Frontend foundation and design system

**Intent:** Establish the mobile-first, low-bandwidth, bilingual UI base.

**Expected Outcomes:**
- i18n routing for FR and EN (extensible to more locales) with translation files.
- Design tokens, base components, layout (header, footer, navigation), and an accessible form kit.
- Performance budget defined and checked in CI.

**Todo List:**
1. Configure the i18n library and locale-prefixed routes; set up a language switcher.
2. Define the design tokens from the brand assets (sub-task 1) and build the base components.
3. Build the responsive layout and navigation.
4. Set up the API client, data fetching and form handling with shared validation schemas.
5. Define a performance budget (page weight, JS size) and add Lighthouse CI checks.
6. Set up the SEO basics: metadata, sitemap, robots, structured data.

**Relevant Context:** Shared package from sub-task 2; locales FR and EN.

**Scope note:** on hold until the Design Gate (DG). Design tokens, components, i18n and the performance budget are largely produced in D2 and D3; this sub-task then hardens and productionizes them instead of starting from nothing.

**Status:** [ ] pending

---

### 9. Public website pages

**Intent:** Deliver the public face of the business.

**Expected Outcomes:**
- Home, About, Services list (category filter), Service detail, News list and article, Contact.
- Pages render from catalog and news data, are fast on mobile, and are accessible.
- Each service page has a "Request this service" call to action that prefills the request form.

**Todo List:**
1. Build Home, About and Contact pages.
2. Build the Services list with category filtering, and the Service detail pages.
3. Build the News list and article pages.
4. Add the legal pages (privacy, terms, cookie notice) once content is available.
5. Apply the SEO metadata and structured data per page and locale.
6. Check accessibility and the performance budget.

**Relevant Context:** Reference site page structure; the content decisions from sub-task 1.

**Scope note:** on hold until the Design Gate (DG). The public pages are first built as prototype screens in D3 with mock data; this sub-task connects them to the real API and content and adds the per-location contact details and the "Who we serve" content from `docs/decisions.md` section 13.

**Status:** [ ] pending

---

### 10. Client area: authentication screens and requests

**Intent:** Let clients create and follow their service requests.

**Expected Outcomes:**
- Register, login (email or phone OTP), verification, and password-reset screens.
- Multi-step service request form with validation, an in-progress draft, and attachments.
- "My requests" list and request detail with status history.
- Return-to-page behavior after login.

**Todo List:**
1. Build the auth screens including the OTP flow and error states.
2. Build the request form (service, need, location, urgency, contact details, attachments) with a draft saved locally.
3. Build the request confirmation screen.
4. Build the "My requests" list and the request detail page.
5. Handle poor connectivity: retries, clear error messages, and no duplicate submissions.
6. Add end-to-end tests for register, login and submit-request.

**Relevant Context:** APIs from sub-tasks 5 and 7.

**Scope note:** on hold until the Design Gate (DG). Screens first exist as simulated prototype screens in D3; this sub-task replaces the simulation with the real APIs.

**Status:** [ ] pending

---

### 11. Staff dashboard

**Intent:** Give the team the tools to process requests and manage content.

**Expected Outcomes:**
- Staff-only area with a request inbox (filters by service, status, urgency, assignee; search).
- Request detail with assignment, status change, comments and attachments.
- Management screens for categories, services and news in FR and EN.
- Basic user and staff management for admins.

**Todo List:**
1. Build the dashboard shell with role-based navigation.
2. Build the inbox and the request detail and actions.
3. Build the catalog and news management screens, including translations.
4. Build the staff and user management (admin only).
5. Add a basic counts view (requests by status and service).
6. Add end-to-end tests for the staff flow.

**Relevant Context:** Staff endpoints from sub-task 7.

**Scope note:** on hold until the Design Gate (DG). Screens first exist as simulated prototype screens in D3; this sub-task replaces the simulation with the real APIs. The inbox adds filters by department and location (Proposed).

**Status:** [ ] pending

---

### 12. Security, quality and launch readiness

**Intent:** Make sure the MVP is safe, observable, and recoverable before real users arrive.

**Expected Outcomes:**
- Security checklist completed; dependency scanning enabled.
- Backups configured and a restore tested.
- Monitoring and alerting live; load test results reviewed.
- Launch checklist signed off by the owner.

**Todo List:**
1. Review the OWASP Top 10 items: input validation, authorization checks, CSRF/XSS protection, security headers, and secrets handling.
2. Enable dependency and secret scanning in CI.
3. Configure database backups with point-in-time recovery and test a restore.
4. Set up logs, metrics, error tracking and alerts; run an uptime check on the main flows.
5. Run a load test on the key endpoints and fix the bottlenecks found.
6. Verify the privacy and cookie handling and the legal pages.
7. Run an accessibility and mobile low-bandwidth test pass.
8. Replace the placeholder content with the real content; do a staging dress rehearsal.
9. Prepare the production cutover: DNS, TLS, redirects, rollback plan, and an operations runbook.

**Relevant Context:** Environments from sub-task 3.

**Status:** [ ] pending

---

## Post-MVP backlog (not planned in detail)
- Quotes and online payments (mobile money / aggregator); manual confirmation remains until then.
- Currency converter.
- Swahili, Lingala and Kikongo content.
- Per-service tracking modules (construction milestones, property management, logistics, remote payroll).
- Verified testimonials, analytics and reporting, and a PWA/offline improvement.

## Open items to resolve during the build
- Final brand assets and the real service list (sub-task 1).
- Provider choices for email and SMS/WhatsApp OTP (sub-task 1).
- Legal and regulatory review for any financial-related services before enabling payments or money-transfer features.

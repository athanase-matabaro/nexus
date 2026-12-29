# Pre-Build Decisions and Assets Checklist

Companion to `multiservice-platform-mvp-plan.md`, sub-task 1. It covers Todo List items 1-11.

**State legend**

- **Decided**: fixed by the plan or the confirmed stack. Change it only deliberately.
- **Proposed**: a recommended default awaiting the owner's confirmation. The owner has since confirmed all former Proposed items, so they are now marked Decided; no item is currently Proposed.
- **Decided as working default (owner, design phase)**: confirmed by the owner for the design phase (D1 to D3) only. It is used to design and prototype, and is reviewed again at the Design Gate (DG). Easy to change.
- **Open**: only the owner (or a named third party) can supply it. Nothing is assumed.

**Rule:** no business fact (name, legal numbers, address, phone numbers) is invented in this file. Every such value is **Open**. Items that stay Open are replaced by placeholders in the build and tracked in the summary at the end.

---

## 1. Business identity

| Item | State | Default / value | Who provides |
|---|---|---|---|
| Business (trading) name | **Decided** (source: Strategic Plan) | LK CONGO NEXUS INTERNATIONAL; short form (sigle) **LK CNI** | Owner (supplied) |
| Legal entity name | **Decided** (source: Strategic Plan) | LK Congo Nexus International SARL (Société à Responsabilité Limitée under OHADA law and DRC provisions) | Owner (supplied) |
| Tagline (devise commerciale) | **Decided** (source: Strategic Plan; French version requested by the owner) | EN: "Connecting Opportunities, Delivering Excellence" (as written in the Strategic Plan). FR: "Connecter les opportunités, livrer l’excellence" (translation proposed by the dev team, shown on the French pages; the owner may reword it). The English version appears on English pages | Owner |
| Positioning statement | **Decided** (source: Strategic Plan) | EN: "Integrated Business, Technical & Management Services Provider". FR: "prestataire de solutions intégrées en gestion, commerce, services techniques et accompagnement des entreprises" | Owner (supplied) |
| Logo (SVG master, plus square icon for favicon/social) | **Open** | The owner has no logo yet. The build uses a text wordmark placeholder "LK CNI" (and the full name where space allows), isolated in one component (`apps/web/src/components/Wordmark.tsx`) so a real logo replaces it in one place | Owner or designer |
| Brand colors | **Decided (owner)** | Light blue `#A8D8FF` and deep burgundy `#5C0A24`. The owner typed `5COA24` (letter O); **assumption: the digit 0, so `#5C0A24`**, to be confirmed by the owner. Defined as design tokens in `apps/web/src/styles/tokens.css`, so swapping is one change. Usage and contrast checks: `docs/design/visual-direction.md` | Owner (supplied) |
| Responsive and bandwidth requirement | **Decided (owner)** | The design is fully responsive: mobile first, then tablet and desktop; light on bandwidth (budget in `docs/design/performance-budget.md`) | Owner |
| Fonts | **Decided** | One sans-serif family, or the system font stack, with a limited weight set and subsetting (low-bandwidth target) | Owner confirms; designer if a custom font is wanted |
| Tone of voice | **Decided** | Professional, clear, plain-language; French is the primary voice, English follows | Owner confirms or edits |
| Legal footer information | **Open** | Footer slot is built; content is blank until supplied. The Strategic Plan is a company-creation project and gives no registration numbers (RCCM, national ID, tax number), so none are assumed | Owner (see section 10) |

Legal footer fields the owner must supply (include only what applies): registered company name, legal form, registration number, tax ID, registered address, and a contact for legal notices.

Assets needed before sub-task 8 (design tokens): logo files (color values are now supplied; font choice is the system stack unless the owner asks for a custom font).

**Owner inputs for D2 (visual direction):** brand colors as above; no logo yet (text wordmark placeholder); fully responsive design; all open questions in `docs/design/open-questions.md` are **accepted as the stated working defaults by the owner** (recorded there). These stay reviewable at the Design Gate (DG).

---

## 2. Domain and email sender domain

| Item | State | Default / value | Who provides |
|---|---|---|---|
| Domain name | **Open** | none | Owner chooses the name |
| TLD (for example `.com` or a country-code TLD) | **Open** | none | Owner |
| Registrar / DNS | **Decided** | Register or transfer DNS to Cloudflare, since the stack already puts Cloudflare in front | Owner creates the account |
| Domain ownership | **Decided** | Registered under the business's own account and legal name, not a developer's personal account | Owner |
| Hostnames | **Decided** | `www` (web), `api` (API), `staging` and `api-staging` for staging | Dev team |
| Email sender domain | **Decided** | A dedicated subdomain (for example `mail.<domain>`) for transactional email, to keep it apart from mailbox email | Dev team configures; owner adds DNS records if DNS is not on Cloudflare |
| Email authentication | **Decided** (requirement) | SPF, DKIM and DMARC must be set up and verified before launch | Dev team |
| Sender names / addresses | **Open** | For example a "no-reply" address and a "support" address; exact names depend on the domain | Owner |
| Mailbox for staff and support | **Open** | A mailbox provider is outside the MVP build, but the owner needs one for the contact address | Owner |

---

## 3. Hosting accounts

The stack is **Decided**. The specific vendor within a category is **Decided** or **Open**, as shown. Accounts should be created under a business-owned email address with 2FA on, and the dev team added as members rather than owning the accounts.

| Component | State | Choice | Who provides |
|---|---|---|---|
| Web hosting | **Decided** | Vercel | Owner creates the account and billing; adds the dev team |
| API container platform | **Open** | One of Render, Railway or Fly (plan lists all three) | Dev team recommends after checking the criteria below; owner approves and creates the account |
| Managed PostgreSQL | **Open** | Provided by, or alongside, the container platform, or a dedicated managed provider | Dev team recommends; owner creates the account |
| Managed Redis | **Open** | Same as above | Same |
| CDN / DNS / WAF | **Decided** | Cloudflare | Owner creates the account |
| Object storage (attachments) | **Decided** | An S3-compatible service. Cloudflare R2 is a natural candidate because Cloudflare is already in the stack. Alternatives: any S3-compatible provider | Dev team recommends; owner creates the account |
| Source control and CI | **Decided** | GitHub and GitHub Actions | Owner provides the organization or repository |
| Secret manager | **Decided** (requirement) | Per-environment secrets in the platforms' secret stores or GitHub secrets, never in git | Dev team |
| Environments | **Decided** | `staging` and `production` | Dev team |

**Criteria for choosing the container platform and databases:**

1. Region options and measured latency from DRC / East Africa. Test it; do not assume it.
2. Managed Postgres features: automated backups, point-in-time recovery, and the ability to restore (needed in sub-task 12).
3. Managed Redis suitable for a job queue (persistence settings, eviction policy).
4. Support for a separate worker process, which sub-task 6 needs.
5. Deploy hooks and a migration step that fit GitHub Actions.
6. Cost at low volume and how it grows. Check the vendors' own current pricing pages; none is quoted here.
7. Operational burden (the plan asks for low-ops).

**Credentials the build will need** (all supplied by the owner or by the dev team once the accounts exist): Vercel project access, container platform project and API token, Postgres and Redis connection strings per environment, Cloudflare zone access and API token, object-storage bucket and keys, email provider API key, SMS/WhatsApp provider credentials, error-tracking DSN. None of these go in git.

---

## 4. Providers: transactional email and SMS/WhatsApp OTP

Sub-task 6 integrates providers behind an interface, so the choice is swappable. The choice is still needed early for account setup, sender registration and template approval, which can take time.

### 4a. Transactional email

| State | **Open** (provider), **Decided** (must be behind a swappable interface) |
|---|---|

Candidates to evaluate (not a ranking):

- Resend
- Postmark
- Amazon SES
- Brevo
- Mailgun

Selection criteria:

1. Deliverability to the mailbox providers your clients actually use (test with real addresses).
2. Support for domain authentication (SPF, DKIM, DMARC) on the sender subdomain from section 2.
3. API and SDK quality for Node/TypeScript; webhooks for bounces and complaints.
4. Template or plain HTML support for FR and EN messages.
5. Data-processing terms and data location acceptable to the owner's legal advisor.
6. Cost at expected volume, checked on the vendor's current pricing page.

Who provides: dev team compares and recommends; owner approves and creates the account and billing.

### 4b. SMS / WhatsApp OTP for DRC and East Africa numbers

| State | **Open**. Coverage, delivery quality and pricing for these destinations have **not been verified** here. They must be checked with each provider before choosing. |
|---|---|

Candidates to evaluate (not a ranking):

- Twilio (SMS, and WhatsApp through its API)
- Infobip
- Africa's Talking
- Vonage
- Meta WhatsApp Business Platform (directly or through a business solution provider) for the WhatsApp channel

Selection criteria:

1. **Coverage:** confirmed in writing, or via the provider's current documentation, for DRC numbers and for each East African country the business targets, across the mobile networks real clients use.
2. **Delivery quality:** test with real local SIM cards on those networks, at different times of day, and measure the delivery rate and delay. Do this before committing.
3. **Sender ID rules:** whether an alphanumeric sender is allowed or required to be registered per country, and the lead time for registration.
4. **WhatsApp requirements:** business verification, message template approval for OTP/authentication messages, and how the 24-hour session and template rules affect OTP.
5. **Price per message** by destination and channel, checked on current pricing. Compare cost of SMS against WhatsApp for each country.
6. **Fallback:** can the same provider, or an easy second provider, retry by SMS if WhatsApp delivery fails, and the reverse?
7. **API:** OTP-specific features (verification APIs versus plain send), webhooks for delivery reports, rate limits, sandbox and test numbers.
8. **Compliance:** data handling terms, and any local rules on sending messages, to be reviewed with the legal advisor (section 10).
9. **Abuse and fraud exposure:** controls against SMS pumping (rate limits, country allow-lists, spend caps). These will also be built in sub-task 5.
10. **Support and account setup:** time to get approved, and a contactable support channel.

**Decided approach (owner confirmed):** support both channels through one interface, with the owner choosing the primary channel after the tests above. Until a provider is chosen, local development uses a logging stub that prints OTPs.

Who provides: dev team runs the comparison and the real-number test; owner approves the choice, creates the accounts, completes any business verification and funds the account. Owner supplies a WhatsApp business number if WhatsApp is used.

---

## 5. Error tracking and uptime monitoring

| Item | State | Default | Who provides |
|---|---|---|---|
| Error tracking (web and API) | **Decided** | Sentry, with a project per app and per environment. Any alternative with a Node and Next.js SDK is acceptable | Dev team sets up; owner creates the account or approves a team plan |
| Uptime and health checks | **Decided** | An external uptime service (for example Better Stack or UptimeRobot) checking the web home page and the API health endpoint, plus Cloudflare health features if available | Dev team; owner creates the account |
| Structured logging | **Decided** | Structured JSON logs from the API (plan's scalability principles) | Dev team |
| Alert recipients | **Open** | Names and addresses (email, and optionally WhatsApp/SMS) of who is alerted | Owner |
| Personal data in error reports | **Decided** | Scrub emails, phone numbers and OTPs before sending anything to the error tracker | Dev team |

---

## 6. Staff roles and initial accounts

| Item | State | Default | Who provides |
|---|---|---|---|
| Role set | **Decided** (per sub-task 5) | `client`, `staff`, `manager`, `admin` | none |
| Role permissions | **Decided** | See the table below | Owner confirms |
| Number of initial staff accounts | **Open** | Suggested minimum: 1 admin, 1 manager, and at least 1 staff. The real number is the owner's | Owner |
| Staff names and work emails | **Open** | none | Owner |
| MFA for staff and admin | **Decided** | Required for `admin` and `manager`, recommended for `staff` (confirmed in scope for sub-task 5) | Owner |

Decided permissions:

| Capability | client | staff | manager | admin |
|---|---|---|---|---|
| Create and view own requests | yes | n/a | n/a | n/a |
| View the request inbox | no | yes | yes | yes |
| Comment on requests | own thread, if enabled | yes | yes | yes |
| Change status of a request | no | yes (assigned or unassigned) | yes | yes |
| Assign requests to staff | no | no | yes | yes |
| Manage services, categories, news | no | no | yes | yes |
| Manage staff and users, roles | no | no | no | yes |
| View counts by status and service | no | yes | yes | yes |

Open question for the owner: should staff see all requests or only those assigned to them? The proposal above is that they see all.

---

## 7. Service list (FR / EN placeholders)

> **Superseded by section 13.** The owner's Strategic Plan defines 10 departments and the corporate purpose (objet social). The catalog should be seeded from the section 13 list, not from the generic table below. The table below is kept only for history.

State: **Open**. The real list is supplied by the owner. The table below is **placeholder content only**, used to seed the catalog (sub-task 4) and to test the UI. The count (about 20 services in 11 categories) follows the reference structure in the plan; the names are generic and are **not** a statement of what the business offers. The thematic hints come from the plan's out-of-scope list (construction, property management, logistics, payroll).

The service data is stored as editable data, so it can be replaced without a code change.

| # | Category (FR / EN) | Service (FR / EN) |
|---|---|---|
| 1 | Construction et travaux / Construction and works | Construction de bâtiments / Building construction |
| 2 | Construction et travaux / Construction and works | Rénovation et finitions / Renovation and finishing |
| 3 | Gestion immobilière / Property management | Gestion locative / Rental management |
| 4 | Gestion immobilière / Property management | Entretien des biens / Property maintenance |
| 5 | Logistique et transport / Logistics and transport | Transport de marchandises / Freight transport |
| 6 | Logistique et transport / Logistics and transport | Appui au dédouanement / Customs clearance support |
| 7 | Paie et ressources humaines / Payroll and human resources | Gestion de la paie à distance / Remote payroll administration |
| 8 | Paie et ressources humaines / Payroll and human resources | Appui au recrutement / Recruitment support |
| 9 | Appui administratif / Administrative support | Aide aux démarches administratives / Paperwork and formalities assistance |
| 10 | Appui administratif / Administrative support | Appui à la création d'entreprise / Business registration support |
| 11 | Comptabilité et finances / Accounting and finance | Tenue de comptabilité / Bookkeeping |
| 12 | Comptabilité et finances / Accounting and finance | Appui aux déclarations fiscales / Tax filing support |
| 13 | Conformité et juridique / Compliance and legal | Appui à la conformité / Compliance assistance |
| 14 | Conformité et juridique / Compliance and legal | Orientation juridique / Legal orientation |
| 15 | Informatique et numérique / IT and digital | Création de site web / Website setup |
| 16 | Informatique et numérique / IT and digital | Assistance informatique / IT support |
| 17 | Formation / Training | Formation professionnelle / Professional training |
| 18 | Approvisionnement / Procurement | Achat d'équipements / Equipment sourcing |
| 19 | Approvisionnement / Procurement | Recherche de fournisseurs / Supplier sourcing |
| 20 | Conseil / Consulting | Conseil aux entreprises / Business consulting |

That is 20 services in 11 categories.

For each real service, the owner supplies: category, name FR and EN, short description FR and EN (one or two sentences for the list card), long description FR and EN (for the detail page), optional image, and whether the service needs any extra request-form fields beyond the common ones (section 8).

Note: any finance-related service (accounting, tax, money transfer) is flagged in the plan for a legal and regulatory review before payments or money-transfer features are enabled. The placeholders above involve no payments.

Review of FR/EN text: placeholder translations should be read by a native speaker before any real use.

---

## 8. Service-request form fields

The reference fields are: full name, phone, email, service, detailed need, location, urgency. The visitor must be logged in to submit.

| Field | State | Required | Notes |
|---|---|---|---|
| Full name | **Decided** | Yes | Prefilled from the account; editable on the request |
| Phone | **Decided** | Yes | Prefilled from the account. A phone-OTP account already has a verified number |
| Email | **Decided** | Required, except for phone-only accounts where it is optional | Prefilled from the account. Confirm this exception, since a phone-only client may have no email |
| Service | **Decided** | Yes | A selection from the catalog. Prefilled when the client comes from a service page ("Request this service") |
| Detailed need | **Decided** | Yes | Free text. Minimum and maximum length to be set at build time (suggest a minimum of a few sentences' worth, and a generous maximum) |
| Location | **Decided** | Yes | Free text: city or area, plus country. Whether to use structured country and city lists is a build decision |
| Urgency | **Decided** | Yes, with a default of "Normal" | Options in section 9 |
| Attachments | **Decided** | No | Optional. Allowed file types and a size cap to be set in sub-task 7 |
| Preferred contact channel (phone, WhatsApp, email) | **Decided** (addition to reference) | No | Helps staff reply on the channel the client uses. Drop it if the owner prefers the reference set only |
| Client type (organization or individual) | **Decided as working default (owner, design phase)** (source: Strategic Plan target clients) | Yes | Default: none preselected, the client chooses |
| Organization name | **Decided as working default (owner, design phase)** | Required when the client type is organization; hidden or empty for an individual | Free text |
| Preferred location (Lubumbashi, Bunia, no preference) | **Decided as working default (owner, design phase)** | Yes, default "no preference" | The list comes from location data, so more locations can be added later |
| Consent to data processing | **Open** | Depends on the legal advisor (section 10) | Include a required checkbox only if the advisor confirms it is needed |

Per-service extra fields (sub-task 4, todo 2): the MVP needs flexibility only if the owner's real service list shows services needing extra data. Until then, the common fields apply to every service. State: **Open** pending the real service list.

---

## 9. Request status lifecycle and urgency options

### Status lifecycle

State: **Decided**. History is append-only: every status change and comment becomes an event, and nothing is overwritten.

| Status (FR / EN) | Meaning | Terminal |
|---|---|---|
| Soumise / Submitted | The client has submitted the request; no staff action yet | No |
| En cours d'examen / In review | Staff has opened it and is assessing it | No |
| En attente du client / Awaiting client | Staff needs more information from the client | No |
| En cours de traitement / In progress | Work or follow-up has begun | No |
| Terminée / Completed | The service has been delivered or the request is resolved | Yes |
| Refusée / Declined | Staff cannot or will not take the request | Yes |
| Annulée / Cancelled | The client withdrew the request | Yes |

Allowed transitions (anything not listed is rejected by the API):

- Submitted → In review, Declined, Cancelled
- In review → Awaiting client, In progress, Declined, Cancelled
- Awaiting client → In review, In progress, Cancelled
- In progress → Awaiting client, Completed, Cancelled
- Terminal statuses have no outgoing transitions. If the owner wants reopening, add it as a deliberate rule (Open question).

Payment is not a status. Payments are out of scope for the MVP and are confirmed manually outside the system.

Open questions for the owner: can the client cancel a request after "In review" starts? Should the client see every status, or only a simplified view? Proposed answer: the client may cancel until it is "In progress", and sees the same status names.

### Urgency options

State: **Decided**.

| Value (FR / EN) | Notes |
|---|---|
| Normale / Normal | Default |
| Élevée / High | Prioritized in the inbox |
| Urgente / Urgent | Highlighted in the inbox |

Target response times per urgency are an **Open** business decision. The system will show urgency but does not promise a response time unless the owner defines one.

---

## 10. Data protection and legal pages

| Item | State | Notes |
|---|---|---|
| Privacy policy page | **Decided** (needed) | Content is **Open**; it must reflect the data actually collected: name, phone, email, location, request text, attachments, OTP/message logs, and the processors used (hosting, email, SMS/WhatsApp, error tracking) |
| Terms of use / terms of service page | **Decided** (needed) | Content is **Open** |
| Cookie notice | **Decided** | Needed in some form. The MVP aims to use only essential cookies (session) and no advertising or analytics cookies, which keeps the notice simple. If analytics are added later, revisit consent handling |
| Legal notice / company information | **Open** | See section 1, legal footer |
| Applicable local requirements | **Open** | The owner must have a qualified advisor review the data protection, electronic communications, and consumer rules that apply in DRC and in each other country where clients are located. This file does not state what those rules are |
| Data retention periods | **Open** | For requests, attachments, and OTP/message logs. To be set with the advisor |
| Consent checkbox on the request form and registration | **Open** | Depends on the advisor's advice (section 8) |
| Languages | **Decided** | Each legal page in FR and EN. Which language prevails in a conflict is for the advisor |
| Regulatory review of finance-related services | **Open** | Required by the plan before enabling payments or money-transfer features. Not needed for the MVP as scoped |

Who provides: owner engages the advisor and supplies final texts. Dev team builds the page slots, links them in the footer and at registration, and uses draft text only if clearly marked as a draft that is not final.

---

## 11. Contact channels and office address

| Item | State | Default | Who provides |
|---|---|---|---|
| Phone number(s) | **Open** | Show on the Contact page and footer | Owner |
| Contact email | **Open** | A single public address on the business domain | Owner |
| WhatsApp number | **Decided** (as a channel); number **Open** | Click-to-chat link on the Contact page. May be the same business number used for OTP, or a separate one; this is the owner's decision | Owner |
| Telegram | **Open** | Reference site shows it; show only if the owner wants it and will monitor it | Owner |
| Signal | **Open** | Same as Telegram | Owner |
| Contact form on the Contact page | **Decided** | A simple form (name, email or phone, message), separate from the login-gated service request | Owner confirms |
| Locations | **Decided** (source: Strategic Plan) | Head office (siège social): Lubumbashi, Haut-Katanga province. Agency: Bunia, Ituri province. See section 13 for what each location does | Owner (supplied) |
| Street address of each location | **Open** | none | Owner |
| Opening hours and time zone | **Open** | none | Owner |
| Map | **Decided** | A link to an external map rather than an embedded map, to keep pages light | Owner confirms |
| Social media links | **Open** | Only those the business actually maintains | Owner |

Only channels that someone actively monitors should be shown.

---

## Summary

### Decided

- Stack, hosting categories (Vercel, a managed container service, managed Postgres and Redis, Cloudflare, GitHub Actions), staging and production environments.
- Language set at launch: FR and EN.
- Role set: client, staff, manager, admin.
- Required: email authentication on the sender domain, secrets outside git, structured logging, a swappable provider interface.
- Privacy policy and terms pages are needed.
- Payments, quotes and a currency converter are out of scope.

### Decided: former Proposed items (confirmed by the owner)

Fonts and tone; Cloudflare as registrar/DNS; sender subdomain; object storage as S3-compatible (for example R2); Sentry and an external uptime service; role permission matrix; MFA for staff; request form fields and which are required; status lifecycle and transitions; urgency values; cookie approach (essential only); WhatsApp as a shown channel; contact form; external map link.

### Open (owner must supply)

1. Logo (none yet; text wordmark placeholder in use) and any custom font. Brand colors are now Decided (owner): the owner must confirm that `5COA24` means `#5C0A24`. Business and legal names are Decided from the Strategic Plan; the French form of the tagline is Open.
2. Legal footer details (registration number, tax ID, street addresses). The Strategic Plan does not contain them.
3. Domain name and TLD, and the sender addresses.
4. Account creation and billing for: Vercel, the container platform, managed Postgres and Redis, Cloudflare, object storage, email provider, SMS/WhatsApp provider, error tracking, uptime monitoring.
5. Choice of container platform and managed database provider (dev team recommends).
6. Choice of email provider and SMS/WhatsApp provider, after the real-number tests (dev team recommends).
7. The number and identity of initial staff accounts; alert recipients.
8. Confirmation of the section 13 service list (derived from the Strategic Plan), its FR and EN descriptions, and any per-service extra form fields.
9. Decisions on the open questions in sections 6, 8 and 9 (staff visibility, email for phone-only accounts, reopening and cancelling, response times).
10. Final legal page content, data retention periods, and the advisor's view on consent, after review with a qualified advisor.
11. Phone, email, WhatsApp, Telegram and Signal details; office address; opening hours; social links.

### Items that block a later sub-task

| Needed by | Item |
|---|---|
| Sub-task 3 (CI/CD and environments) | Hosting accounts and platform choice, domain, Cloudflare access |
| Sub-task 5 (auth) | SMS/WhatsApp provider shortlist and test results |
| Sub-task 6 (notifications) | Email and SMS/WhatsApp provider accounts, sender domain, WhatsApp template approval lead time |
| Sub-task 8 (frontend foundation) | Logo, colors, fonts |
| Sub-task 9 (public pages) | Legal page text, contact details, About content |
| Sub-task 12 (launch) | Real services, real content, final legal text, domain cutover |

Work in sub-tasks 2 and 4 is not blocked by Open items, because placeholders cover them.

---

## 12. Technical foundation choices (sub-task 2)

All **Decided** by the dev team during sub-task 2. They are reversible until real code depends on them (sub-task 4 for the ORM).

| Concern | Choice | Why |
|---|---|---|
| Workspace manager | pnpm workspaces (`apps/*`, `packages/*`) | Fast, strict dependency resolution, first-class monorepo filters |
| ORM | **Drizzle ORM** with the `pg` driver | Schema written in TypeScript, queries stay close to SQL, no code-generation step or query engine binary, light for a low-ops deployment |
| Migration tool | **drizzle-kit** (`generate` writes plain SQL files to `apps/api/drizzle/`, `migrate` applies them) | Reviewable SQL migrations that can run as a deploy step in sub-task 3 |
| Shared validation library | **Zod 4**, schemas in `@msp/shared` | One schema gives runtime validation and the TypeScript type; usable in the API and in web forms |
| Unit tests | Jest + ts-jest (API), Vitest (web, shared) | Jest is the Nest default and handles decorator metadata; Vitest is faster for the rest |
| End-to-end tests (API) | Jest + supertest | Boots the real Nest app; integration tests against a real database are added in sub-task 7 |
| Commit hooks | Husky, lint-staged, commitlint (Conventional Commits) | Cheap local checks before CI exists |
| Local services | Docker Compose: Postgres 17, Redis 7 | Matches the managed-service stack; ports configurable through `.env` |

Alternatives considered for the ORM: Prisma (mature, but needs a generated client and engine) and TypeORM (decorator-heavy, weaker typing). Either can be revisited before sub-task 4 starts if the owner or team prefers.

---

## 13. Scope enhancements from the Strategic Plan

Source: the owner's document "Plan Strategique de l'entreprise" (Partie I, LK Congo Nexus International SARL, horizon 2027-2031). Everything below is taken from that document. Where this file draws an implication for the website, it says so and marks it **Proposed** (the owner must confirm). Nothing here changes the stack or the MVP boundary (payments, quotes, per-service tracking modules and extra languages remain out of scope).

**Design-phase update:** the owner confirmed as **Decided as working default (owner, design phase)**: (a) the 29-service / 10-department list in 13.2, with guarding and surveillance shown as "subject to authorization, not yet available" and money transfer not included; (b) the request-form additions client type, organization name and preferred location (Lubumbashi, Bunia, no preference). Where the table rows below still say Proposed for these two points, this paragraph prevails. The other open questions in 13.4 stay **Open**; the design treats them as flexible (see 13.4).

### 13.1 What the document says that affects the build

| Fact in the document | Implication for the platform |
|---|---|
| Two locations: head office in Lubumbashi (general management, finance, contracts, procurement, partnerships, business development); agency in Bunia (local operations, service delivery, logistics, maintenance, property management, client development) | The site presents two locations. The request form lets the client say which location they prefer, with "no preference" as an option (**Decided as working default (owner, design phase)**). The staff inbox can filter by location (**Proposed**) |
| Target clients: mining companies and subcontractors, national and international NGOs, public and private institutions, construction and civil-engineering firms, transport and logistics firms, commercial and industrial firms, hotels and restaurants, property owners and investors, individuals and professionals | The audience is mostly organizations. The request form has a client type (organization or individual) and an organization name (**Decided as working default (owner, design phase)**). The home page and a "Who we serve" section address these segments. The tone stays professional |
| Ten departments under the general management | The ten departments become the top-level catalog categories (see 13.2) |
| Positioning: "Integrated Business, Technical & Management Services Provider" | Headline message of the site: one partner, several integrated services |
| Regulated activities only after approvals: "Les activités réglementées ne pourront être exercées qu'après obtention des autorisations, licences, agréments ou inscriptions exigés". Guarding and surveillance "sous réserve des autorisations requises"; money transfer "uniquement après obtention des agréments ou autorisations requis" | The catalog needs an availability flag per service, for example `available` or `subject to authorization (not yet offered)` (**Decided as working default (owner, design phase)**). Guarding and surveillance is shown as "subject to authorization, not yet available". The website must not advertise a regulated service as available before the owner confirms the authorizations are in place. Money transfer is **not** in the seed list and not shown |
| Payroll and payment coordination is described as administrative assistance and coordination of settlements, not as a financial institution | Describe department 09 in those words only. Wording is **Open** pending the legal advisor (section 10) |
| Development plan: 2027 setup, first clients and contracts; 2028 mechanics, logistics and facility management; 2029 commercial expansion, institutional and mining contracts; 2030 technology and geographic extension; 2031 regional consolidation | The roadmap is an internal strategy, so it is **not** published on the website. It does support building for later growth: more locations (Kolwezi, Kinshasa, Goma, Kisangani and others), more languages, and per-service modules. Locations should therefore be data, not hard-coded |
| The company is described as a creation project | Registration numbers do not exist in the document; legal footer content stays **Open** and may block launch (sub-task 12) |

### 13.2 Catalog structure: 10 departments and derived services (Decided as working default (owner, design phase))

Departments come from the document. The services listed under each are derived from the "objet social" wording. The owner confirmed this list as the working default for the design phase; it can still be edited, merged or reduced at the Design Gate (question 5 in 13.4, which services appear at launch, stays open). All names need native-speaker review. The department English names are as written in the document.

| Dept. | Department (EN, as in the document) | Département (FR) | Proposed services (FR / EN) |
|---|---|---|---|
| 01 | Administration & Facility Management | Administration et gestion des installations | Intendance générale / General stewardship; Gestion et organisation administrative, secrétariat / Administrative management and secretarial support; Bureautique / Office services; Nettoyage général et entretien des bâtiments / General cleaning and building maintenance; Gardiennage et surveillance des biens / Guarding and property surveillance (**subject to authorization, not offered until confirmed**) |
| 02 | Construction & Property Management | Construction et gestion immobilière | Gestion et suivi de projets de construction et de rénovation / Construction and renovation project management and supervision; Gestion, entretien et location de propriétés / Property administration, maintenance and letting; Assistance et conseil immobilier et construction / Real estate and construction advisory |
| 03 | Automotive & Mechanical Services | Services mécaniques et automobiles | Mécanique générale, diagnostic, entretien et maintenance de véhicules / General mechanics, diagnostics, servicing and vehicle maintenance; Fourniture de pièces de rechange, accessoires et consommables / Spare parts, accessories and consumables supply; Assistance et maintenance automobile / Automotive assistance and maintenance |
| 04 | Consulting & Business Development | Consultance et développement des affaires | Consultance, études et accompagnement / Consulting, studies and support; Sous-traitance / Subcontracting; Partenariat d'affaires et mise en relation / Business partnership and introductions; Courtage et commissionnement / Brokerage and commission services |
| 05 | General Trading & Procurement | Commerce général et approvisionnement | Commerce général, import-export et distribution / General trading, import-export and distribution; Approvisionnement et gestion des achats / Procurement and purchasing management |
| 06 | Transport & Logistics | Transport et logistique | Transport de personnes et de biens / Transport of people and goods; Logistique, manutention et entreposage / Logistics, handling and warehousing; Location de véhicules, matériels et équipements / Vehicle, equipment and materials rental |
| 07 | Hospitality & Catering | Accueil et restauration | Service traiteur, restauration et fourniture de repas / Catering and meal supply; Services d'accueil / Hospitality services |
| 08 | ICT & Digital Solutions | Informatique et solutions numériques | Maintenance informatique et support technique / IT maintenance and technical support; Solutions numériques sur mesure / Custom digital solutions; Fourniture de matériel informatique / IT equipment supply |
| 09 | Payroll & Payment Coordination | Paie et coordination des règlements | Assistance administrative à la gestion de la paie / Payroll administration assistance; Coordination administrative des règlements de fournisseurs, partenaires et prestataires éloignés / Administrative coordination of payments to remote suppliers, partners and providers |
| 10 | Commercial & Representation Services | Agence commerciale et représentation | Représentation commerciale / Commercial representation; Mise en relation et soutien administratif aux opérations commerciales / Business introductions and administrative support for commercial operations |

That is 10 categories and 29 proposed services (28 offered, 1 subject to authorization). **Not in the seed list:** money transfer (the document allows it only after approvals) and anything not in the document. If the owner later obtains approvals, the service is added as data and switched on, with no code change.

Note: "Bureautique" appears under both administration (objet social 1) and technology (objet social 8) in the document. It is placed once, under department 01; the owner may move it.

### 13.3 Updates to earlier sections

| Earlier item | Update |
|---|---|
| Section 1, business identity | Names, tagline and positioning are now Decided (see section 1) |
| Section 7, service list | Seed the catalog from 13.2. The generic 20-service table is superseded |
| Section 8, request form | Add: client type (organization or individual; required), organization name (required for an organization, otherwise empty), preferred location (Lubumbashi, Bunia or no preference; default no preference). All **Decided as working default (owner, design phase)**. The existing fields and rules stay |
| Section 11, contact | Two locations, shown separately. Per-location phone, address and opening hours are **Open** |
| Section 6, roles | Staff may be tied to a location. Whether staff see all requests or only those of their location is part of the existing open question on staff visibility |
| Language | FR primary, EN secondary (unchanged). The document is written in French |

### 13.4 Open questions raised by the document

State: **Open**. The design phase handles them as flexible defaults: the tagline is shown in English as written (question 1); both locations are shown, Lubumbashi labelled head office and Bunia labelled agency, as the document describes them (question 4); the regulated service is shown as not yet available (question 2). Each is easy to change.

1. Is the tagline shown in English only, or translated to French?
2. Are guarding/surveillance and any other regulated activity shown on the site now, or hidden until the authorizations are obtained?
3. How should department 09 be worded so that it describes administrative coordination only? The owner and the legal advisor should approve the text.
4. Should the site show both locations equally, or present Lubumbashi as head office and Bunia as the operations agency, as in the document?
5. Which of the 29 proposed services does the owner want at launch?
6. Which target-client segments should have their own landing section in the first version?
7. Should the staff inbox be split by location from the start?

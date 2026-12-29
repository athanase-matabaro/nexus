# UX Brief (D1)

Part of design sub-task D1 of `multiservice-platform-mvp-plan.md`. Sources: `docs/decisions.md` sections 1, 8, 9, 11 and 13 (facts from the owner's Strategic Plan). No visual styling is decided here (that is D2). No business fact is invented: anything not in the Strategic Plan is marked **Placeholder** or **Open**.

Related files: [sitemap-and-navigation.md](sitemap-and-navigation.md), [user-flows.md](user-flows.md), [content-inventory.md](content-inventory.md), [open-questions.md](open-questions.md), [wireframes/index.html](wireframes/index.html).

---

## 1. Purpose

A public website and login-gated service-request platform for **LK CONGO NEXUS INTERNATIONAL SARL (LK CNI)**, positioned as an "Integrated Business, Technical & Management Services Provider". One partner, several integrated services. Clients browse 10 departments and 29 services, sign in, send a service request and follow it. Staff process the requests.

Working defaults confirmed by the owner for the design phase (`docs/decisions.md` sections 8 and 13):

- 10 departments and 29 services (section 13.2).
- Guarding and surveillance shown as "subject to authorization, not yet available". Money transfer is not included and not shown.
- Request form adds client type (organization or individual), organization name, and preferred location (Lubumbashi, Bunia, no preference).

## 2. Audience segments

The audience is mostly **organizations** (decision makers and administrators who act for them), plus individuals. Segments come from the target clients named in the Strategic Plan.

| #   | Segment                                  | Typical person who uses the site                      | Main goal on the site                                                                        |
| --- | ---------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| S1  | Mining companies and subcontractors      | Procurement, logistics or site administration officer | Find transport, supply, facility, vehicle or catering services and send a request for a site |
| S2  | National and international NGOs          | Operations or administration officer                  | Find logistics, vehicles, accommodation or catering, hospitality, administrative support     |
| S3  | Public and private institutions          | Administrative or purchasing officer                  | Check that the company covers a need and ask for service                                     |
| S4  | Construction and civil-engineering firms | Project or site manager                               | Property, construction management and supply services                                        |
| S5  | Transport and logistics firms            | Operations manager                                    | Subcontracting, rental, partnership                                                          |
| S6  | Commercial and industrial firms          | Manager                                               | Trading, procurement, representation, brokerage                                              |
| S7  | Hotels and restaurants                   | Owner or manager                                      | Supply, maintenance, catering, hospitality                                                   |
| S8  | Property owners and investors            | Owner (often an individual)                           | Property administration, maintenance, letting, advisory                                      |
| S9  | Individuals and professionals            | Private person                                        | Simple requests: vehicle, IT, cleaning, catering                                             |
| S10 | Staff of LK CNI (internal)               | Staff, manager, admin                                 | Receive, assign and process requests quickly                                                 |

The segment names are from the Strategic Plan. The "typical person" and "main goal" columns are design assumptions to validate with the owner, not research findings. Segments S1 to S8 are served by the same pages; the request form separates organizations from individuals (client type). Whether any segment gets its own landing section in the first version is an **Open** question (decisions 13.4, question 6). The design keeps a "Who we serve" block on Home that lists segments and can be removed or expanded.

## 3. Goals and key tasks

| Who     | Goal                                                                       | Success looks like                                                                                            |
| ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Visitor | Understand in a few seconds what LK CNI does and whether it covers my need | Finds the right department or service in at most 3 taps from Home                                             |
| Visitor | Trust the company enough to send a request                                 | Clear identity, two locations, contact channels, honest availability                                          |
| Client  | Send a request without friction on a phone                                 | Request form needs a login, prefilled from account and service page, short, saved draft                       |
| Client  | Know what happened to a request                                            | "My requests" shows status and history with dates                                                             |
| Staff   | Process requests fast                                                      | Inbox filters (status, department, urgency, location), one-screen request detail with assign, status, comment |

## 4. Key messages

| Message                                                                                                                                                                                           | Source                                        | Status                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Positioning: "Integrated Business, Technical & Management Services Provider" (FR: prestataire de solutions intégrées en gestion, commerce, services techniques et accompagnement des entreprises) | Strategic Plan, decisions section 1           | Real                                                                                                                               |
| Tagline: "Connecting Opportunities, Delivering Excellence"                                                                                                                                        | Strategic Plan, decisions section 1           | Real. EN as written in the Strategic Plan; FR "Connecter les opportunités, livrer l’excellence" (owner asked for a French version) |
| One partner, ten departments: from administration and construction to transport, IT and commercial representation                                                                                 | Strategic Plan, decisions 13.1 and 13.2       | Real (structure); phrasing is draft                                                                                                |
| Two locations: head office in Lubumbashi, agency in Bunia                                                                                                                                         | Strategic Plan, decisions section 11 and 13.1 | Real. Labels "head office" and "agency" follow the document (working default, easy to change)                                      |
| Regulated activities are offered only after the required authorizations                                                                                                                           | Strategic Plan, decisions 13.1                | Real. Shown honestly as "subject to authorization, not yet available"                                                              |
| Payroll and payment coordination is administrative assistance and coordination                                                                                                                    | Strategic Plan, decisions 13.1                | Real wording. Final text **Open** pending the legal advisor                                                                        |

Not published: the 2027-2031 development roadmap (internal strategy). No claims about clients served, years of experience, certifications, prices, statistics or testimonials: none exist in the source, so none appear.

## 5. Tone of voice

Decided in `docs/decisions.md` section 1: professional, clear, plain language; French is the primary voice, English follows.

Guidelines for the copy:

- Short sentences, active voice, no jargon, no hype. Say what the service is and what the client does next.
- Address organizations and individuals with the same plain register ("vous" in French).
- Be honest about availability: say "pas encore disponible" instead of hiding or teasing a regulated service.
- Department 09 is described only as administrative assistance and coordination. Never as a bank, a financial institution, a payment service or a way to hold or move money.
- Error and empty messages say what happened and what to do next, without blame.

## 6. Constraints

| Constraint                                                       | Design consequence                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mobile first** (DRC / East Africa, phones are the main device) | Wireframes are drawn for a narrow screen first, then desktop. Single-column flows, large touch targets, sticky primary action on forms                                                                                                                                        |
| **Low bandwidth**                                                | Text-first pages, no hero video, few and small images, no carousels, light page weight. Images optional, never required to understand content. External map link rather than embedded map. Draft of the request form is kept locally. Clear loading, retry and "saved" states |
| **FR primary, EN secondary**                                     | FR is the default and the layout is drawn with FR text (longer than EN). Language switcher always visible. Labels in the wireframes are FR with EN where useful. Architecture ready for SW, LN, KG later (not designed now)                                                   |
| **Accessibility**                                                | Semantic headings and landmarks, visible focus, full keyboard use, labels attached to inputs, error text linked to fields, status not shown by color alone, minimum touch target size, readable contrast (values decided in D2)                                               |
| **Unreliable connections**                                       | Never lose typed text: draft saved; no duplicate submission on retry; explicit confirmation screen with a reference                                                                                                                                                           |
| **Trust and compliance**                                         | Legal footer slot, privacy and terms links, essential cookies only (decisions section 10). Contact details only where someone monitors them                                                                                                                                   |
| **MVP boundary**                                                 | No payments, no quotes, no currency converter, no per-service tracking modules, no SW/LN/KG content                                                                                                                                                                           |

## 7. Information principles

1. **Departments first, services second.** Visitors know the kind of need (transport, IT, catering) before they know a service name. Ten departments are the top-level choice; each lists its services.
2. **Same request, one path.** "Request this service" from any service page leads to the same form, with the service prefilled. Login is required before sending, and the visitor returns to where they were.
3. **Honest availability.** Each service has an availability state: available, or subject to authorization (not yet available). The second state keeps the page visible and informative but replaces the request button with a clear message.
4. **Locations are data.** Two locations now; the layout works for more later without redesign.
5. **Staff speed over decoration.** The staff area is a plain, dense, keyboard-friendly work surface.

## 8. Scope of D1

In scope: this brief, the sitemap, user flows, low-fidelity wireframes, content inventory, open questions. Out of scope: colors, typography, imagery style, components and code (D2 and D3), and any backend.

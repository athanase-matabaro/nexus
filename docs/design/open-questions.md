# Open Design Questions for the Owner (D1)

Companion to [ux-brief.md](ux-brief.md). Items marked **Working default** are what the design assumes today; each is easy to change. Questions 1 to 7 repeat or refine `docs/decisions.md` section 13.4 and the earlier open items.

**Owner decision (D2, recorded 2026-12-28): the owner accepted the stated working default of every question below (1 to 19) as an accepted default.** They remain reviewable at the Design Gate (DG), and the "Effect if changed" columns still describe what a change costs. One wording difference to be aware of: question 1's default here says the tagline is shown in French as written, while `docs/decisions.md` section 13.4 says English as written. The tagline text in the Strategic Plan is English ("Connecting Opportunities, Delivering Excellence"), so the design shows it in English in both languages; the French version remains an owner input.

**Owner inputs received in D2** (see `docs/decisions.md` section 1):

| Input          | Value                                                                       | Status                                                                                                                         |
| -------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Brand colors   | Light blue `#A8D8FF`; deep burgundy `#5C0A24`                               | **Decided (owner)**. Assumption to confirm: the owner typed `5COA24` with the letter O, interpreted as the digit 0 (`#5C0A24`) |
| Logo           | None yet                                                                    | Text wordmark placeholder "LK CNI" until supplied                                                                              |
| Responsiveness | Fully responsive, mobile first, then tablet and desktop; light on bandwidth | **Decided (owner)**                                                                                                            |

**New question for the owner (D2):** confirm that the second brand color is `#5C0A24` (deep burgundy) and not another value.

## A. From `docs/decisions.md` section 13.4 (still Open)

| #   | Question                                                                | Working default in the design                                                                       | Effect if changed                                                 |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Is the tagline shown in English only, or translated to French?          | Resolved: French "Connecter les opportunités, livrer l’excellence"; English as written              | Replace one string                                                |
| 2   | Is guarding and surveillance shown now or hidden until authorized?      | Shown as "subject to authorization, not yet available", no request button (owner's working default) | Hide the row, or enable the service when authorized (a data flag) |
| 3   | How is department 09 worded?                                            | Administrative assistance and coordination only; text marked as pending the legal advisor           | Replace one description                                           |
| 4   | Both locations equal, or Lubumbashi as head office and Bunia as agency? | Equal weight; Lubumbashi labelled head office and Bunia labelled agency, as in the document         | Change the two labels                                             |
| 5   | Which of the 29 services are at launch?                                 | All 29 shown (28 available, 1 not yet available)                                                    | Hide services by data                                             |
| 6   | Which client segments get their own landing section?                    | One "Who we serve" block listing the nine segments, no separate pages                               | Add or remove sections                                            |
| 7   | Is the staff inbox split by location from the start?                    | One inbox with a location filter                                                                    | Pre-set the filter or add tabs                                    |

## B. New design questions

| #   | Question                                                                              | Working default                                                                                                             | Why it matters                                     |
| --- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 8   | Can the client reply to staff and cancel from the request detail? Until which status? | Reply shown only in "En attente du client"; cancel offered until "En cours de traitement" (proposal in decisions section 9) | Affects the detail screen and the staff flow       |
| 9   | Does the client see a staff reason when a request is declined?                        | Shown if staff gave one (optional reason)                                                                                   | Affects the staff action form                      |
| 10  | Are there internal staff notes hidden from the client?                                | Yes, comment type "Interne" or "Visible par le client"                                                                      | Affects the comment box and privacy                |
| 11  | Do staff see all requests, or only assigned ones or those of their location?          | All requests                                                                                                                | Affects the inbox and permissions                  |
| 12  | Phone-only accounts with no email: is email truly optional?                           | Optional for phone-only accounts                                                                                            | Affects request form validation and notifications  |
| 13  | Which channel sends the phone code first: SMS or WhatsApp?                            | Screen says "code reçu", channel not named                                                                                  | Affects wording and resend behavior                |
| 14  | Is a promised response time shown anywhere?                                           | Nothing promised                                                                                                            | Affects confirmation and urgency text              |
| 15  | Do you want a text search on the Services page?                                       | Not included; browsing only (29 services)                                                                                   | Adds a search box in D3 if wanted                  |
| 16  | Should the request form ask for consent to data processing?                           | Slot in the wireframe, marked pending the advisor                                                                           | Affects the form and registration                  |
| 17  | Do you have photos or illustrations you want to show?                                 | Optional image slots only; the site works with no images                                                                    | Affects page weight and the visual direction in D2 |
| 18  | Will the "Bureautique" service stay under department 01 or move to ICT (08)?          | Under 01, as in `docs/decisions.md`                                                                                         | Moves one service                                  |
| 19  | Which contact channels are monitored (phone, email, WhatsApp, Telegram, Signal)?      | Phone, email and WhatsApp slots shown as placeholders; Telegram and Signal not shown unless requested                       | Only monitored channels should appear              |

## C. Items that remain owner inputs (not questions of design)

Logo and any custom font (colors were supplied in D2); all contact details, addresses, hours; legal footer and legal pages; department and service descriptions; real news and About text. See [content-inventory.md](content-inventory.md), section 7.

## D. Not decided here

The running prototype and mock data (D3); the Design Gate review (DG). The visual direction, tokens and components are in [visual-direction.md](visual-direction.md) (D2).

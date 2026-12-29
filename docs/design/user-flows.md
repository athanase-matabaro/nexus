# User Flows (D1)

Companion to [ux-brief.md](ux-brief.md) and [sitemap-and-navigation.md](sitemap-and-navigation.md). Statuses and transitions are from `docs/decisions.md` section 9. Screen codes W1 to W9 refer to [wireframes/index.html](wireframes/index.html).

---

## Flow A. Visitor to service to login to request

Goal: a visitor finds a service, signs in, and sends a request without losing what they started.

```mermaid
flowchart TD
  A1[Visitor lands on Home W1] --> A2[Browse departments W2]
  A2 --> A3[Open department and service W3]
  A3 --> A4{Service available?}
  A4 -- No, subject to authorization --> A5[Message: not yet available. Link to Contact W4]
  A4 -- Yes --> A6[Tap Request this service]
  A6 --> A7{Signed in?}
  A7 -- No --> A8[Login or Register W5 with return to request form]
  A8 --> A9{Method}
  A9 -- Email and password --> A10[Verify email if new account]
  A9 -- Phone code --> A11[Enter phone, receive code, enter code]
  A10 --> A12[Request form W6 with service prefilled]
  A11 --> A12
  A7 -- Yes --> A12
  A12 --> A13[Fill: client type, organization, location, need, urgency]
  A13 --> A14[Review and submit]
  A14 --> A15{Submit result}
  A15 -- Success --> A16[Confirmation with reference W6]
  A15 -- Network error --> A17[Error with retry. Draft kept. No duplicate]
  A17 --> A14
  A16 --> A18[Go to My requests W7]
```

Step notes:

| Step     | Behavior                                                                                                                                                                                                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A3 to A6 | The request button is shown only for available services. The service id travels with the visitor                                                                                                                                                                                                                   |
| A8       | The "return to" target is the request form with the same service. After login the visitor lands there, not on Home                                                                                                                                                                                                 |
| A10      | Email accounts verify the email. The verification screen explains what to do and offers resend                                                                                                                                                                                                                     |
| A11      | Phone code: enter number with country code, receive the code (SMS or WhatsApp, owner's choice Open), enter it. Resend after a short wait                                                                                                                                                                           |
| A12      | Name, phone and email are prefilled from the account. A phone-only account has no email; email is optional in that case (decisions section 8)                                                                                                                                                                      |
| A13      | Fields in order: service, client type (organization or individual), organization name (only for organization), preferred location (Lubumbashi, Bunia, no preference), location of the need, detailed need, urgency (Normal, High, Urgent; default Normal), optional attachment, optional preferred contact channel |
| A14      | One summary screen before sending. Draft is stored on the device while typing                                                                                                                                                                                                                                      |
| A17      | Message says the request was not sent, the text is still there, and the user can try again. A resend uses the same submission key so it cannot create two requests                                                                                                                                                 |

### States for Flow A

| State                                         | What the visitor sees                                                                                                                                                                        | What they can do                           |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Empty: a department with no available service | Not expected with the working list (each department has at least one available service). If the owner hides services, the page says that no service is currently listed and links to Contact | Contact the company                        |
| Regulated service ("not yet available")       | Service page keeps the description and a clear notice: guarding and property surveillance require authorizations that are not yet confirmed. No request button                               | Read; go to Contact; browse other services |
| Slow connection                               | Pages show text first. A visible loading state appears after a short wait. Form buttons show "Envoi en cours" and stay disabled until a result                                               | Wait; keep typing; nothing is lost         |
| Offline or request fails                      | Banner "Pas de connexion" or "Envoi impossible". Draft kept on device                                                                                                                        | Retry; copy text; use Contact channels     |
| Validation error                              | Errors listed at the top and next to each field; focus moves to the first error. Organization name is required only when client type is organization                                         | Fix and resubmit                           |
| Wrong login                                   | "Email ou mot de passe incorrect" without saying which one                                                                                                                                   | Retry; reset password; use phone code      |
| Wrong or expired phone code                   | "Code incorrect" or "Code expiré" with a resend button (after a wait)                                                                                                                        | Retry; resend; use another method          |
| Too many attempts                             | Short message with a wait time                                                                                                                                                               | Wait; use another method                   |
| Session expired while filling the form        | Login screen, then back to the form with the draft restored                                                                                                                                  | Sign in again                              |

---

## Flow B. Client checks My requests

Goal: a signed-in client sees what happened to each request.

```mermaid
flowchart TD
  B1[Client signs in] --> B2[My requests W7]
  B2 --> B3{Any requests?}
  B3 -- No --> B4[Empty state: no request yet. Button to browse services]
  B3 -- Yes --> B5[List: reference, service, status, date]
  B5 --> B6[Open request detail W7]
  B6 --> B7[See details and status history]
  B7 --> B8{Status}
  B8 -- Awaiting client --> B9[Banner: staff asked for information. Reply form]
  B8 -- In progress or earlier --> B10[Optional: cancel request]
  B8 -- Completed, Declined or Cancelled --> B11[Read only. Link to make a new request]
  B9 --> B7
  B10 --> B12[Confirm cancel]
  B12 --> B7
```

Notes:

- Statuses shown with the same names as staff (decisions section 9): Soumise, En cours d'examen, En attente du client, En cours de traitement, Terminée, Refusée, Annulée. The text label always appears; color or icon is never the only signal.
- Cancel is offered until the request is In progress (proposed answer in decisions section 9; the cancel and reply rules are Open for the owner).
- Reply to staff comments: shown as a simple text reply on the detail page. Whether the client can comment at all is an Open question in `docs/decisions.md` (section 6: "own thread, if enabled"). The wireframe shows it as optional.
- History is append-only: a list of dated events (submitted, status changes, comments). Staff internal notes are not shown to the client; whether internal notes exist is Open.

### States for Flow B

| State                           | What the client sees                                                                     | Actions              |
| ------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- |
| Empty list                      | "Vous n'avez pas encore de demande" with a button "Voir les services"                    | Browse services      |
| Loading, slow connection        | Skeleton rows or text "Chargement"; after a long wait a retry link                       | Wait; retry          |
| Load error                      | "Impossible de charger vos demandes" with a retry button; no stale data shown as current | Retry                |
| Request not found or not theirs | "Demande introuvable" and link back to the list                                          | Back                 |
| Session expired                 | Login with return to the same page                                                       | Sign in              |
| Declined                        | Status Refusée with the reason text if staff gave one (the reason is optional, Open)     | New request; contact |

---

## Flow C. Staff processes a request

Goal: staff receive a request, take it, ask for information if needed, and finish it, with a full trail.

```mermaid
flowchart TD
  C1[Staff signs in] --> C2[Inbox W8]
  C2 --> C3[Filter by status, department, urgency, location]
  C3 --> C4[Open request W9]
  C4 --> C5[Read: client type, organization, service, need, location, urgency]
  C5 --> C6{Assign?}
  C6 -- Manager or admin --> C7[Assign to staff member]
  C6 -- Staff --> C8[Continue]
  C7 --> C8
  C8 --> C9[Change status to In review]
  C9 --> C10{Enough information?}
  C10 -- No --> C11[Comment and set Awaiting client]
  C11 --> C12[Client replies, back to In review]
  C12 --> C10
  C10 -- Yes --> C13{Can we take it?}
  C13 -- Yes --> C14[In progress]
  C13 -- No --> C15[Declined with reason]
  C14 --> C16[Completed]
  C9 --> C17[Staff adds internal comment at any time]
```

Notes:

- Only allowed transitions are offered as buttons (decisions section 9): Submitted to In review, Declined, Cancelled; In review to Awaiting client, In progress, Declined, Cancelled; Awaiting client to In review, In progress, Cancelled; In progress to Awaiting client, Completed, Cancelled. Terminal statuses show no actions.
- Assign is for manager and admin (decisions section 6). Staff see the assignee read-only.
- Each action adds an event to the history; nothing is overwritten.
- Payment is not a status and not part of this flow; payments are confirmed outside the system.
- The inbox sorts urgent and high requests first (decisions section 9). A location filter is included in the design; whether the inbox is split by location from the start is Open (decisions 13.4, question 7).
- Staff visibility (all requests, or only assigned or own-location) is Open; the design shows all.

### States for Flow C

| State                                            | What staff see                                                                            | Actions                                  |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------- |
| Empty inbox (no requests at all)                 | "Aucune demande pour le moment"                                                           | Wait; check filters are not hiding items |
| Empty after filters                              | "Aucune demande ne correspond aux filtres" with "Effacer les filtres"                     | Clear filters                            |
| Loading or slow connection                       | Loading rows; partial results are not shown as final                                      | Wait; retry                              |
| Load or save error                               | Error banner with retry; the form action stays available so the typed comment is not lost | Retry                                    |
| Conflict: request changed by someone else        | Message "Cette demande a été modifiée" and a reload button                                | Reload, then act again                   |
| Not allowed (for example staff trying to assign) | The control is not shown; a direct attempt shows "Action non autorisée"                   | None                                     |
| Terminal request                                 | Read-only with history                                                                    | None                                     |

---

## Flow D (supporting). Contact without an account

A visitor who only has a question uses the Contact page: choose a location card or the simple form (name, email or phone, message). No login. This is separate from the service request and is also the fallback when a service is not yet available or the connection is poor.

States: form error (inline), send failure (retry, copy text, show channels), success ("Message envoyé"). The form fields follow `docs/decisions.md` section 11. Phone, WhatsApp and email values are placeholders until supplied.

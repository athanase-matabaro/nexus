# Sitemap and Navigation (D1)

Companion to [ux-brief.md](ux-brief.md). Route names are proposals for the prototype (D3), not final URLs. Labels are FR with EN in brackets where useful.

## 1. Sitemap

```mermaid
flowchart TD
  ROOT[Site root with FR default and EN]
  ROOT --> PUB[Public area]
  ROOT --> AUTH[Access screens]
  ROOT --> CLI[Client area - login required]
  ROOT --> STF[Staff area - staff roles only]

  PUB --> HOME[Accueil / Home]
  PUB --> SERV[Services - 10 departments]
  SERV --> DEPT[Department page x10]
  DEPT --> SVC[Service detail x29]
  PUB --> NEWS[Actualites / News]
  NEWS --> ART[Article]
  PUB --> ABOUT[A propos / About]
  PUB --> CONT[Contact - two locations]
  PUB --> LEGAL[Legal pages: Privacy, Terms, Cookies]

  AUTH --> LOGIN[Connexion / Login]
  AUTH --> REG[Inscription / Register]
  AUTH --> OTP[Code OTP / Phone code]
  AUTH --> RESET[Mot de passe oublie / Reset]

  CLI --> FORM[Demande de service / Request form]
  FORM --> CONF[Confirmation]
  CLI --> MYREQ[Mes demandes / My requests]
  MYREQ --> MYDET[Request detail with history]
  CLI --> ACC[Mon compte / Account - minimal]

  STF --> INBOX[Inbox]
  INBOX --> RDET[Request detail]
  STF --> MSVC[Manage services]
  STF --> MNEWS[Manage news]
  STF --> COUNTS[Counts view]
  STF --> MUSERS[Staff and users - admin only]
```

### Page list

| Area   | Page                                              | Purpose                                                                                | Wireframe                              |
| ------ | ------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------- |
| Public | Home                                              | Positioning, tagline, 10 departments, who we serve, two locations, main call to action | W1                                     |
| Public | Services                                          | All 10 departments, each with its services                                             | W2                                     |
| Public | Department page                                   | One department: description (placeholder), its services                                | W3                                     |
| Public | Service detail                                    | One service: description, availability, "Request this service"                         | W3                                     |
| Public | News list and article                             | Updates (placeholder content only)                                                     | secondary, not wireframed              |
| Public | About                                             | Company, positioning, two locations, regulated-activities note                         | secondary, not wireframed              |
| Public | Contact                                           | Two locations, channels, simple contact form                                           | W4                                     |
| Public | Legal pages                                       | Privacy, terms, cookie notice (content Open)                                           | slot only                              |
| Access | Login, Register, OTP, Reset                       | Email and password, or phone code                                                      | W5                                     |
| Client | Request form                                      | The service request, prefilled                                                         | W6                                     |
| Client | Confirmation                                      | Reference number and next step                                                         | W6                                     |
| Client | My requests, request detail                       | List, status, history                                                                  | W7                                     |
| Staff  | Inbox                                             | List with filters                                                                      | W8                                     |
| Staff  | Request detail                                    | Assign, status, comments, history                                                      | W9                                     |
| Staff  | Manage services and news; counts; staff and users | Management views                                                                       | listed only; D3 builds simple versions |

News and About are in the MVP scope but are not in the key-screen list of D1, so they are described here and not drawn.

## 2. Navigation

### 2.1 Public header (mobile)

```
+--------------------------------------+
| LK CNI (wordmark)        FR | EN   [=]|
+--------------------------------------+
```

The menu button opens a full-width list:

1. Services
2. À propos (About)
3. Actualités (News)
4. Contact
5. Connexion (Login) or Mon compte (Account) when signed in
6. Primary button: Demander un service (Request a service)

Rules:

- The language switcher stays outside the menu, always visible.
- "Demander un service" is the one primary action on the site. On a service page it becomes "Demander ce service" (Request this service).
- Only five top-level items, so the menu is short on a phone.

### 2.2 Public header (desktop)

One row: wordmark on the left; Services, À propos, Actualités, Contact; then language switcher, Connexion, and the primary button on the right.

### 2.3 Footer (all public pages)

- Company name (LK CONGO NEXUS INTERNATIONAL SARL) and tagline.
- Two locations, short: Lubumbashi (siège social, head office), Bunia (agence, agency). Contact details are placeholders.
- Links: Services, À propos, Actualités, Contact, Confidentialité (Privacy), Conditions (Terms), Cookies.
- Legal footer slot (registration details Open, blank until supplied).

### 2.4 Client area navigation

A slim bar under the header after login: Mes demandes, Nouvelle demande, Mon compte, Déconnexion. On mobile this is the same menu, with the signed-in items shown.

### 2.5 Staff area navigation

Separate shell with its own header (no public menu). Items by role:

| Item                       | staff | manager | admin |
| -------------------------- | ----- | ------- | ----- |
| Inbox (Boîte de réception) | yes   | yes     | yes   |
| Counts (Chiffres)          | yes   | yes     | yes   |
| Services                   | no    | yes     | yes   |
| News (Actualités)          | no    | yes     | yes   |
| Staff and users            | no    | no      | yes   |

This follows the permission table in `docs/decisions.md` section 6. Staff use mostly desktop, but the inbox and detail must still work on a phone.

## 3. How departments and services are browsed

Ten departments are the first level. Services are the second level.

1. **Home** shows the 10 departments as a compact list (name only, one line each) with a link "Voir tous les services".
2. **Services page** shows each department with its services listed beneath (collapsed on mobile, one open at a time, so the page stays short). Each service row shows its name and, when relevant, an availability tag.
3. **Department page** gives a short description (placeholder) and its services. A department with one service per row keeps the structure the same for all 10.
4. **Service detail** shows the name, department, description (placeholder), availability, and the request button.
5. Breadcrumb on department and service pages: Services > Department > Service.

Why departments first: the Strategic Plan organizes the company in ten departments, and clients know the kind of need first. If the owner later prefers a flat A to Z list, only the Services page changes.

Numbers (from the working default list): 10 departments, 29 services (28 available, 1 subject to authorization). Department sizes: 01 has 5; 02 has 3; 03 has 3; 04 has 4; 05 has 2; 06 has 3; 07 has 2; 08 has 3; 09 has 2; 10 has 2.

Search: not in the first design. With 29 services and 10 departments, browsing is enough; a text filter can be added in D3 if the owner asks.

## 4. How the two locations appear

| Place        | Treatment                                                                                                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home         | A short "Nos implantations" block: Lubumbashi (siège social, head office) and Bunia (agence, agency), same visual weight                                                                                         |
| Contact      | Two location cards, one under the other on mobile and side by side on desktop. Each has: name and role, address (placeholder), phone (placeholder), opening hours (placeholder), external map link (placeholder) |
| About        | Short description of each location's role as in the Strategic Plan (see content inventory)                                                                                                                       |
| Request form | Preferred location choice: Lubumbashi, Bunia, Pas de préférence (no preference). Default is no preference                                                                                                        |
| Footer       | One line per location                                                                                                                                                                                            |
| Staff inbox  | Location filter and a location column (preferred location from the request)                                                                                                                                      |

Locations are data. The design uses a list of location cards, not two hard-coded blocks, so a third location can be added later without a new layout. The labels "siège social" and "agence" are the document's wording and are easy to change (working default, see open questions).

## 5. Availability states in navigation

| State                                       | Where seen                                                                     | Treatment                                                                                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Available                                   | Service rows and detail                                                        | No tag needed; request button is active                                                                                                 |
| Subject to authorization, not yet available | Service rows and detail (guarding and property surveillance, in department 01) | Tag "Sous réserve d'autorisation, pas encore disponible" and no request button on the detail page; an explanation and a link to Contact |

The service stays visible (as in the working default). It never appears as orderable.

## 6. Language handling

- FR is the default. Language switch keeps the visitor on the same page.
- The tagline is shown in French on French pages ("Connecter les opportunités, livrer l’excellence") and as written in the Strategic Plan on English pages ("Connecting Opportunities, Delivering Excellence").
- Departments and services show the French name first in FR mode and the English name in EN mode (names are in `docs/decisions.md` section 13.2).
- The menu and forms must hold longer French text without breaking.

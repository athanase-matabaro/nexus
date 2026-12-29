# Visual Direction and Design System (D2)

Part of design sub-task D2 of `multiservice-platform-mvp-plan.md`. Inputs: the owner's brand colors, `docs/decisions.md` sections 1 and 13, and the D1 documents ([ux-brief.md](ux-brief.md), [open-questions.md](open-questions.md)). Because the brand colors are fixed, this document gives **one recommended direction** built from them, plus a short note on one alternative that works by changing tokens only. Nothing here is a logo: there is none yet.

Code locations: tokens `apps/web/src/styles/tokens.css`; breakpoints `apps/web/src/styles/breakpoints.ts`; base and component styles `apps/web/src/styles/base.css` and `components.css`; components `apps/web/src/components/`; review page `/design` (`apps/web/src/app/design/`). Performance: [performance-budget.md](performance-budget.md).

## 1. Brand inputs

| Input                          | Value     | State                                                                                                                                    |
| ------------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Light blue                     | `#A8D8FF` | **Decided (owner)**                                                                                                                      |
| Deep burgundy                  | `#5C0A24` | **Decided (owner)**, with an **assumption to confirm**: the owner typed `5COA24` (letter O). It is read as the digit 0, giving `#5C0A24` |
| Logo                           | none      | Text wordmark placeholder "LK CNI" in one component, `Wordmark.tsx`                                                                      |
| Responsive, light on bandwidth | required  | **Decided (owner)**                                                                                                                      |

## 2. Recommended direction: "Calm Institutional"

**Rationale.** The audience is mostly organizations (mining, NGOs, institutions, construction) who need to trust a new company quickly. The positioning is "Integrated Business, Technical & Management Services Provider": integrated and dependable, not flashy. A deep burgundy anchors seriousness; a light blue adds openness and keeps the pages airy. White space and plain type do the rest.

### 2.1 How the two colors are used

| Color                   | Where                                                                                                                      | Where never                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Light blue `#A8D8FF`    | Header band; secondary buttons; tinted surfaces (30% mix with white, `#E5F3FF`); highlight on burgundy (footer focus ring) | Text, icons or borders on white (contrast 1.51:1)                                                 |
| Deep burgundy `#5C0A24` | Primary buttons; links; headings accents; text on light blue; focus ring; footer band; wordmark                            | Large background areas in the content area (keeps pages light and calm); text on dark backgrounds |

Rule of thumb: **dark text on light blue, light text on burgundy.** Burgundy text on light blue is also fine (9.14:1). Light blue never carries meaning or text on white.

### 2.2 Derived colors

All derived values come from the two brand colors with `color-mix()` (so a re-brand is one change) or are fixed neutrals and semantic tones.

| Token                   | Value (computed) | Role                                              |
| ----------------------- | ---------------- | ------------------------------------------------- |
| `--brand-light-tint`    | `#E5F3FF`        | Tinted surface, light-blue cards                  |
| `--brand-light-hover`   | `#8AB1D1`        | Hover of light-blue buttons and header links      |
| `--brand-deep-hover`    | `#46081B`        | Hover of burgundy buttons and links               |
| `--brand-deep-tint`     | `#F5F0F2`        | Background of the "brand" tone (in progress)      |
| `--neutral-ink`         | `#1E1418`        | Body text (near-black with a faint burgundy cast) |
| `--neutral-ink-muted`   | `#52474C`        | Secondary text, hints, placeholders               |
| `--neutral-surface`     | `#F4F8FC`        | Off-white section background                      |
| `--neutral-line`        | `#D5DDE5`        | Decorative separators only                        |
| `--neutral-line-strong` | `#6F7A84`        | Input borders (3:1 required for UI components)    |

Semantic tones (each is a text color on a tinted background; the text color is always dark enough for 4.5:1): neutral, info (blue), warning (amber), success (green), danger (red), brand (burgundy tint). Danger red `#8F1D17` is deliberately darker and browner than typical alert red so it stays distinct from, yet harmonious with, the burgundy; errors are never distinguished by color alone (text and icon always accompany them).

### 2.3 Typography

Decided rule: a light sans-serif or the system font stack. Choice: **system font stack**, `system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif`. Zero font download, instant text, native accent support for French, and familiar on the Android phones common in DRC / East Africa. Two weights only: regular 400 (body, "light" feel through generous leading and spacing) and semibold 600 (headings, labels, buttons). Scale (fluid with `clamp()`, 16px body minimum): `sm` 14px, `base` 16px, `lg` 18 to 20px, `xl` 20 to 24px, `2xl` 24 to 32px, `3xl` 30 to 44px. Line height 1.6 for body, 1.2 for headings. Reading width capped at 68 characters. A custom font is possible later by changing `--font-sans`, but would add page weight and is not recommended.

### 2.4 Imagery style

Optional by design: every page works with no image (D1 constraint; owner question 17 default). When photos or illustrations exist: real photographs of the company's own work and people in Lubumbashi and Bunia rather than stock; if none, flat geometric illustrations in a two-color duotone (burgundy and light blue) used sparingly; no hero video, no carousels, no decorative backgrounds. Technical rule: AVIF or WebP, explicit width and height (no layout shift), lazy-loaded below the fold, each under the budget in [performance-budget.md](performance-budget.md). Icons are inline SVG, a few hundred bytes each.

### 2.5 Tone

As decided: professional, clear, plain-language; French first, English second. Visually this means calm surfaces, restrained color (burgundy only where action or identity matters), few shadows, short and quiet motion (120 to 200 ms, ease-out, off under `prefers-reduced-motion`), and honest states (a service "subject to authorization" looks informative, not teased).

### 2.6 Responsive behavior

Mobile first: styles are written for a phone and widened with `min-width` media queries at 48em (tablet, 768px), 64em (desktop, 1024px) and 80em (wide, 1280px). Single column on phones; a stacked-label table on phones that becomes a real table from 48em; the navigation stays behind a menu button (with the language switcher always visible) below 64em, so tablets in portrait keep a one-row header, and is inline from 64em; the full company name joins the wordmark in the header from 80em (it is shown beside the short name in the footer from 48em). Touch targets are at least 44px. Container width is capped at 72rem. The `/design` page shows all components and can be viewed at any width.

## 3. Contrast checks (WCAG 2.x AA)

Computed, not estimated: `apps/web/src/styles/contrast.ts` reads `tokens.css`, resolves every `var()` and `color-mix()` and applies the WCAG relative-luminance formula. The test `tokens.test.ts` fails if any pair below drops under its minimum, so a future brand swap cannot ship unreadable text. Minimums: **4.5:1** for normal text, **3:1** for UI components, borders that identify a control and focus indicators.

### 3.1 Recommended direction

| Use                                            | Foreground | Background | Ratio | Min | Result |
| ---------------------------------------------- | ---------- | ---------- | ----- | --- | ------ |
| Body text on white                             | `#1E1418`  | `#FFFFFF`  | 17.97 | 4.5 | pass   |
| Body text on off-white surface                 | `#1E1418`  | `#F4F8FC`  | 16.84 | 4.5 | pass   |
| Body text on light-blue tint                   | `#1E1418`  | `#E5F3FF`  | 15.94 | 4.5 | pass   |
| Dark text on light blue                        | `#1E1418`  | `#A8D8FF`  | 11.92 | 4.5 | pass   |
| Secondary text on white                        | `#52474C`  | `#FFFFFF`  | 8.88  | 4.5 | pass   |
| Secondary text on surface                      | `#52474C`  | `#F4F8FC`  | 8.32  | 4.5 | pass   |
| Secondary text on tint                         | `#52474C`  | `#E5F3FF`  | 7.88  | 4.5 | pass   |
| Secondary text on light blue                   | `#52474C`  | `#A8D8FF`  | 5.89  | 4.5 | pass   |
| Links on white                                 | `#5C0A24`  | `#FFFFFF`  | 13.78 | 4.5 | pass   |
| Links on surface                               | `#5C0A24`  | `#F4F8FC`  | 12.91 | 4.5 | pass   |
| Links on light-blue tint                       | `#5C0A24`  | `#E5F3FF`  | 12.22 | 4.5 | pass   |
| Link hover on white                            | `#46081B`  | `#FFFFFF`  | 16.04 | 4.5 | pass   |
| Primary button: light text on burgundy         | `#FFFFFF`  | `#5C0A24`  | 13.78 | 4.5 | pass   |
| Primary button hover                           | `#FFFFFF`  | `#46081B`  | 16.04 | 4.5 | pass   |
| Secondary button: burgundy on light blue       | `#5C0A24`  | `#A8D8FF`  | 9.14  | 4.5 | pass   |
| Secondary button hover                         | `#5C0A24`  | `#8AB1D1`  | 6.10  | 4.5 | pass   |
| Header text and links (burgundy on light blue) | `#5C0A24`  | `#A8D8FF`  | 9.14  | 4.5 | pass   |
| Header link hover                              | `#5C0A24`  | `#8AB1D1`  | 6.10  | 4.5 | pass   |
| Footer text and links (light on burgundy)      | `#FFFFFF`  | `#5C0A24`  | 13.78 | 4.5 | pass   |
| Tone neutral                                   | `#3B3036`  | `#ECEDF0`  | 10.79 | 4.5 | pass   |
| Tone info                                      | `#0B3D66`  | `#D3EBFF`  | 9.13  | 4.5 | pass   |
| Tone warning                                   | `#6B3F00`  | `#FFF0CC`  | 7.96  | 4.5 | pass   |
| Tone success                                   | `#14532D`  | `#DDF3E4`  | 7.82  | 4.5 | pass   |
| Tone danger                                    | `#8F1D17`  | `#FDE4E1`  | 7.37  | 4.5 | pass   |
| Tone brand                                     | `#5C0A24`  | `#F5F0F2`  | 12.25 | 4.5 | pass   |
| Field error text on white                      | `#8F1D17`  | `#FFFFFF`  | 8.91  | 4.5 | pass   |
| Input border on white (UI)                     | `#6F7A84`  | `#FFFFFF`  | 4.38  | 3   | pass   |
| Input border on surface (UI)                   | `#6F7A84`  | `#F4F8FC`  | 4.11  | 3   | pass   |
| Focus ring on white (UI)                       | `#5C0A24`  | `#FFFFFF`  | 13.78 | 3   | pass   |
| Focus ring on surface (UI)                     | `#5C0A24`  | `#F4F8FC`  | 12.91 | 3   | pass   |
| Focus ring on light-blue tint (UI)             | `#5C0A24`  | `#E5F3FF`  | 12.22 | 3   | pass   |
| Focus ring in header (burgundy on light blue)  | `#5C0A24`  | `#A8D8FF`  | 9.14  | 3   | pass   |
| Focus ring in footer (light blue on burgundy)  | `#A8D8FF`  | `#5C0A24`  | 9.14  | 3   | pass   |

### 3.2 Combinations that must not be used

| Combination                                           | Ratio | Why                                                                           |
| ----------------------------------------------------- | ----- | ----------------------------------------------------------------------------- |
| Light blue `#A8D8FF` as text, icon or border on white | 1.51  | Below 3:1 even for graphics; use it only as a background                      |
| Light blue as text on off-white `#F4F8FC`             | 1.41  | Same                                                                          |
| Decorative border `#D5DDE5` as an input border        | 1.37  | Controls need a 3:1 border (`#6F7A84`); the light line is for separators only |
| Dark text `#1E1418` on burgundy `#5C0A24`             | 1.30  | Burgundy takes light text only                                                |
| Light blue on its own tint `#E5F3FF`                  | 1.34  | No contrast; never layer them for text or outlines                            |

Also: do not put muted gray text on burgundy, and do not use the tone background colors as text colors. Disabled controls are exempt from contrast rules by WCAG but remain legible in the design (reduced opacity plus a cursor hint, never relied on alone).

### 3.3 Not by color alone: status badges

Every status badge carries **a text label and a distinct shape icon** in addition to its tone, so it is readable in grayscale, for color-blind users and for screen readers (the icon is decorative, `aria-hidden`; the text is the accessible name).

| Status (FR / EN)                       | Tone    | Shape              | Notes                                                         |
| -------------------------------------- | ------- | ------------------ | ------------------------------------------------------------- |
| Soumise / Submitted                    | neutral | hollow circle      | Waiting for staff                                             |
| En cours d'examen / In review          | info    | half-filled circle | Staff assessing                                               |
| En attente du client / Awaiting client | warning | pause bars         | The client must act. Longest FR label: wraps, never truncates |
| En cours de traitement / In progress   | brand   | play triangle      | Work started                                                  |
| Terminée / Completed                   | success | check mark         | Terminal                                                      |
| Refusée / Declined                     | danger  | cross              | Terminal                                                      |
| Annulée / Cancelled                    | neutral | circle with slash  | Terminal; same tone as Submitted, different shape and text    |

The same rule applies to the availability tag ("subject to authorization, not yet available": text plus a lock-style shape), to errors (icon plus text, linked to the field) and to required fields (text "required" or "(facultatif)" for optional ones, not only an asterisk).

## 4. Alternative application (tokens only): "Deep header"

Same two colors, different weight: the header becomes burgundy with white text and the footer becomes light blue with burgundy text. It reads more formal and slightly heavier; the content area is unchanged. It is already defined in `tokens.css` as `[data-direction='deep']` and shown on `/design`. To make it the default, move the seven overrides in that block into `:root`. Checks in this direction (also tested):

| Use                   | Foreground | Background | Ratio | Result |
| --------------------- | ---------- | ---------- | ----- | ------ |
| Header text and links | `#FFFFFF`  | `#5C0A24`  | 13.78 | pass   |
| Header link hover     | `#FFFFFF`  | `#46081B`  | 16.04 | pass   |
| Header focus ring     | `#A8D8FF`  | `#5C0A24`  | 9.14  | pass   |
| Footer text and links | `#5C0A24`  | `#A8D8FF`  | 9.14  | pass   |
| Footer focus ring     | `#5C0A24`  | `#A8D8FF`  | 9.14  | pass   |

All other pairs are unchanged and pass as in 3.1.

## 5. How to change the tokens

1. **Re-brand:** edit `--brand-light` and `--brand-deep` in `apps/web/src/styles/tokens.css` (section 1). Tints, hovers and focus colors follow. Run `pnpm --filter @msp/web test`; the contrast test tells you if the new colors break AA.
2. **Confirm the burgundy:** if the owner meant a different value than `#5C0A24`, change only `--brand-deep`.
3. **Real logo:** replace the body of `apps/web/src/components/Wordmark.tsx` (it keeps the same props); nothing else references the text.
4. **Type, spacing, radii, shadows, motion:** the scales are in the same file; components use roles and scales and never raw hex values (the test enforces no hex in `base.css` and `components.css`).
5. **Breakpoints:** `apps/web/src/styles/breakpoints.ts` lists them; the test fails if a stylesheet uses another width.

## 6. Open points for the owner

- Confirm `#5C0A24` is the intended burgundy (typed as `5COA24`).
- Choose between the recommended direction (light-blue header) and the alternative "Deep header", or ask for changes.
- Logo, when available (SVG plus square icon); any wish for a custom font.
- Photos or illustrations: whether any exist (question 17, accepted default: none required).

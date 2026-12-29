# Performance Budget (D2)

Part of design sub-task D2. The audience is on phones and often on slow or unreliable connections (DRC / East Africa; `docs/design/ux-brief.md` section 6). This is the budget the web app is designed against. It is **Proposed**: the owner has asked for "light on bandwidth" but has not chosen numbers, so these are the dev team's working targets. Revisit them at the Design Gate (DG) once real pages exist.

## 1. Measured baseline (D2, production build)

Measured on `pnpm --filter @msp/web build` and `start`, using gzip sizes of what the server sends (the server does not compress by itself; Vercel and Cloudflare will, usually with Brotli, which is smaller). Modern browsers do not download the `nomodule` polyfill chunk, so it is excluded.

| Page                       | HTML (gzip) | CSS (gzip)                 | JavaScript (gzip) | Images | Fonts               |
| -------------------------- | ----------- | -------------------------- | ----------------- | ------ | ------------------- |
| `/` (placeholder)          | 1.8 KB      | 4.6 KB (shared stylesheet) | 136.8 KB          | none   | none (system stack) |
| `/design` (all components) | 9.7 KB      | 4.6 KB                     | 140.6 KB          | none   | none                |

Findings:

- The design system itself is cheap: about 4.6 KB of CSS for tokens, base and every component, no fonts, no images, icons as inline SVG.
- Almost all weight is the Next.js and React runtime (about 137 KB gzip of JavaScript on an empty page). That floor is the real constraint on the budget below. Keeping most components as server components (only the mobile menu is a client component, about 3 to 4 KB) avoids adding to it.

## 2. Budget (per page, cold load, no cache)

| Item                            | Budget                                            | Notes                                                                                                                          |
| ------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| HTML                            | 30 KB gzip                                        | Lists must paginate or be short (29 services is fine)                                                                          |
| CSS                             | 15 KB gzip total                                  | Now 4.6 KB; split per area (public, client, staff) if it grows                                                                 |
| JavaScript, first load          | 170 KB gzip                                       | Baseline is 137 KB; leaves about 30 KB for all page code. Staff dashboard may exceed it but must not be loaded by public pages |
| Fonts                           | 0 KB                                              | System font stack. A custom font would need its own budget (suggest at most 30 KB, one weight, subset)                         |
| Images                          | at most 100 KB above the fold, at most 60 KB each | AVIF or WebP, explicit width and height, lazy-load below the fold, never required to understand a page                         |
| Total first load without images | 220 KB gzip                                       | HTML + CSS + JS                                                                                                                |
| Requests                        | at most 25 on first load                          |                                                                                                                                |
| Third-party scripts             | none                                              | No analytics or chat widget in the MVP (essential cookies only, `docs/decisions.md` section 10)                                |

Experience targets, on a mid-range Android phone with throttled "Slow 4G" in Lighthouse mobile settings:

| Metric                    | Target                                                                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Largest Contentful Paint  | at most 2.5 s                                                                                                                                      |
| Cumulative Layout Shift   | at most 0.1                                                                                                                                        |
| Interaction to Next Paint | at most 200 ms                                                                                                                                     |
| Lighthouse mobile scores  | Performance at least 90, Accessibility at least 95                                                                                                 |
| Usable without JavaScript | content, links, language switcher and navigation (the menu list shows when scripting is off); forms need JavaScript only where validation needs it |

## 3. Rules that keep the budget

1. Server components by default; `'use client'` only for interaction that needs it, and never on a layout.
2. No new dependency over 10 KB gzip without a note in the pull request.
3. No icon font, no icon library: inline SVG, a few hundred bytes each.
4. Motion is CSS only, short, and off under `prefers-reduced-motion`.
5. Images follow section 2; a page with no image must look finished.
6. Load staff and client-area code only inside those areas (route-level splitting).
7. Never block the first paint on data the user does not need yet; show the loading state from `States.tsx`.

## 4. How it will be checked

- **Now (D2):** the numbers in section 1 were measured by hand from the production build. Re-measure with the same method when D3 pages exist.
- **Sub-task 8:** add Lighthouse CI to the pipeline (sub-task 3 creates CI) with assertions for the targets above (performance and accessibility scores, LCP, CLS, total byte weight, JS size) on the main public pages, on a mobile profile with throttling. Add a bundle-size check on the build output so a regression fails the pull request.
- **Sub-task 12:** a manual run on a real phone and a real slow connection in the DRC / East Africa region, using the launch checklist.

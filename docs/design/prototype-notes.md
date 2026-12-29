# Prototype implementation notes

## Run

From the repository root:

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The `/` route redirects to French; English is available under `/en`.

## Implemented areas

- Public: home, services search/filter, 10 department pages, 29 service pages, news list/article, about, contact, privacy, terms and cookies.
- Authentication: simulated client, staff and manager sign-in entry points.
- Client: protected request form, confirmation, my-requests list/detail, reply and cancellation behavior.
- Staff: request inbox, status filters, request detail, status changes, assignment for manager accounts, and service catalog view.
- State: browser-local demo state, shared across client and staff tabs through `localStorage`.
- Mobile: fixed navigation drawer with Escape, outside-click, route-change and breakpoint close behavior.

## Simulated behavior

No backend, database, authentication provider, mail server or SMS provider is used. Requests, comments, status changes and account sessions exist only in the browser and can be reset by clearing `lkcni-prototype-v1` from local storage.

## Reusable implementation

The locale routes, mock catalog, shared request types, status transitions, design tokens and accessible components are intended to carry into the real Next.js and NestJS implementation.

## Limitations

- Contact details and legal text remain placeholders.
- Contact and registration forms are demonstration-level until sub-task backend work begins.
- Real authentication, OTP delivery, attachment uploads and server persistence are not implemented.
- Images are intentionally omitted in line with the low-bandwidth, optional-image design direction.

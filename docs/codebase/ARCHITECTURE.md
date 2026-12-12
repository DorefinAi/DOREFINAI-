# Architecture

The repository currently has two presentation paths. The primary marketing experience is hand-authored static HTML using `public/site/styles.css` and `public/site/app.js`. Next.js supplies dynamic pages, admin UI, contact/admin APIs, and filesystem persistence.

Contact flow: browser form posts JSON to `/api/contact`; the route validates, rate-limits, rejects submissions that fill the honeypot, forwards valid messages to Web3Forms using the server-only `WEB3FORMS_ACCESS_KEY`, then writes successful messages to JSON. Admin sessions are signed using environment secrets and allow message/content management.

Content in `lib/content.ts` feeds the Next.js pages and admin editor, but does not feed the four static marketing pages. This is an intent/reality divergence because edits in `/admin` cannot update most visible marketing copy.

## Evidence

- `next.config.ts`
- `public/site/contact.html`
- `app/api/contact/route.ts`
- `lib/store.ts`
- `lib/content.ts`


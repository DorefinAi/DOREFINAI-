# Architecture

The repository currently has two presentation paths. The primary marketing experience is hand-authored static HTML using `public/site/styles.css` and `public/site/app.js`. Next.js supplies dynamic pages, admin UI, contact/admin APIs, and filesystem persistence.

Marketing contact flow: the static browser form validates inputs, rejects filled honeypots, and posts JSON directly to Web3Forms `/submit` using its public Access Key. The separate `/api/contact` route is retained for app-side forms; it validates, rate-limits, forwards via `WEB3FORMS_ACCESS_KEY`, then writes successful messages to JSON. Admin sessions are signed using environment secrets and allow message/content management.

Content in `lib/content.ts` feeds the Next.js pages and admin editor, but does not feed the four static marketing pages. This is an intent/reality divergence because edits in `/admin` cannot update most visible marketing copy.

## Evidence

- `next.config.ts`
- `public/site/contact.html`
- `app/api/contact/route.ts`
- `lib/store.ts`
- `lib/content.ts`


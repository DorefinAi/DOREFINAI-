# Structure

- `public/site/`: active static marketing pages, shared CSS, browser JavaScript, product screenshots, and the homepage 3D scene.
- `app/`: root layout, Next.js-rendered about/legal/admin pages, and API routes.
- `components/`: legacy public components, shared site chrome, form, and admin UI.
- `lib/`: content schema, JSON storage, authentication, and HTTP helpers.
- `data/`: runtime JSON storage when created; ignored by git.

The public `/`, `/products`, `/how-it-works`, and `/contact` routes are rewritten to static files. `/about`, `/privacy`, `/terms`, `/admin`, and `/api/*` remain Next.js routes.

## Evidence

- `next.config.ts`
- `public/site/index.html`
- `app/(site)/layout.tsx`
- `README.md`


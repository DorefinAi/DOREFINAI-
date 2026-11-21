# Integrations

- Google Fonts and Phosphor Icons are loaded from public CDNs.
- Three.js is loaded from jsDelivr for the homepage scene.
- LinkedIn, telephone, and email links are the only external business integrations visible in source.
- Runtime persistence is local JSON via `DATA_DIR`; there is no database, CRM, analytics, monitoring, email-delivery service, or queue integration.
- Required secrets are `ADMIN_PASSWORD` and `SESSION_SECRET`.

## Evidence

- `.env.example`
- `public/site/index.html`
- `public/site/scene.js`
- `lib/store.ts`


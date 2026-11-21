# Concerns

- Static marketing pages and editable Next.js content have separate copy sources, so `/admin` does not control the main public pages.
- JSON filesystem storage requires a persistent host and does not suit typical serverless deployment.
- `public/site/styles.css` and the static homepage are high-churn, large files, increasing regression risk.
- CDN-loaded fonts, icons, and Three.js introduce external runtime dependencies.
- There is no automated testing, CI, linting, or monitoring.
- [ASK USER] Should the static marketing pages remain the long-term source of truth, or should they migrate back into the editable Next.js content system?
- [ASK USER] Which business workflows beyond media should the company actively market first? The code only verifies the two media automation products today.

## Evidence

- `next.config.ts`
- `README.md`
- `lib/content.ts`
- `public/site/index.html`
- `git log --stat` (reviewed 2026-11-20)

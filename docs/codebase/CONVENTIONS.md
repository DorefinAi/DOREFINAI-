# Conventions

- TypeScript uses strict checking and the `@/*` root alias.
- React components and files use PascalCase; route folders follow Next.js conventions.
- Static-site CSS uses token variables, BEM-like modifiers such as `card--dark`, and named typography utilities.
- Errors from APIs use JSON helpers; server-side inputs are conformed to a known schema before storage.
- Formatting is manually maintained; no formatter or linter is configured.

## Evidence

- `tsconfig.json`
- `public/site/styles.css`
- `lib/content.ts`
- `lib/http.ts`


# AGENTS.md

## Cursor Cloud specific instructions

RateSorted is a single Next.js 15 (App Router) app — client-side freelance/contractor calculators plus MDX blog posts. There is no backend, database, or auth; all calculators run in the browser.

### Services

Only one service: the Next.js app.

- Dev server: `npm run dev` (Turbopack) on http://localhost:3000
- Lint: `npm run lint`
- Build: `npm run build` (also runs `next-sitemap` via `postbuild`)
- Standard scripts live in `package.json`; setup steps are in `README.md`.

### Notes

- `.env.local` is optional. All env vars are `NEXT_PUBLIC_ADSENSE_*` / `NEXT_PUBLIC_SITE_URL` placeholders; the app runs fine without them (ad slots render as labelled placeholders). Copy from `.env.example` if needed — `.env*` is gitignored.
- The dev-dependency install already covers everything; the update script runs `npm install`.

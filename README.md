# RateSorted

Freelance and contractor money calculators — rates, utilisation, runway, late payment interest, payment fees, and project margin. Every result shows the formula used.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- Client-side calculators (no database)
- MDX blog posts in `content/blog/`
- Google AdSense placeholders via `NEXT_PUBLIC_ADSENSE_*`
- Deployable on Vercel

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for sitemap / metadata |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher id (`ca-pub-…`) |
| `NEXT_PUBLIC_ADSENSE_SLOT_HEADER` | Header ad unit slot |
| `NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE` | In-article ad unit slot |
| `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR` | Footer/sidebar ad unit slot |

Until AdSense is approved, leave the placeholders — the UI shows labelled ad spaces.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Set the env vars above.
4. Deploy. After you have a domain and Search Console impressions, apply for AdSense and paste your `ca-pub` + slot IDs.

Or with the CLI (requires login):

```bash
npx vercel --prod
```

## TODO before going live

- Replace `TODO` markers on About / Contact / Privacy with your real identity and email
- Set `NEXT_PUBLIC_SITE_URL` to your production domain
- Submit `sitemap.xml` to Google Search Console after indexing starts
- Apply for AdSense once the site has real content indexed (not on day one)

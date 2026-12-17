# aximestone.com

The marketing site for Aximest One. A fully static Next.js export: English at `/`, Bangla at `/bn`. The brief is in [BRIEF.md](BRIEF.md).

## Run and build

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint
npm run typecheck
```

## Where things live

| What | File |
|---|---|
| Contact details, prices, trial, shop types, coming-soon features | `site.config.ts` |
| All English copy | `content/en.ts` |
| All Bangla copy | `content/bn.ts` (must have the same shape as `en.ts`; `tsc` fails if a string is missing) |
| Product mockups (one component each, easy to swap for real screenshots) | `components/mockups/` |
| Sections and pages | `components/sections/`, `components/pages.tsx` |
| Routes | `app/(en)/…` and `app/(bn)/bn/…` (two root layouts, so `<html lang>` is right on each) |
| 404 | `app/global-not-found.tsx` (needs `experimental.globalNotFound` with two root layouts) |
| OG image (1200×630) | `app/og.png/route.tsx`, built at build time |

### Common edits

- **A shop type or feature ships:** change its `status` from `"soon"` to `"ready"` in `site.config.ts`. The badge goes away, the tile moves into the ready group, and the FAQ answer updates.
- **Self signup goes live:** set `signupLive: true`. Every CTA becomes "Start free trial", linking to `appUrl + "/signup"`, and "How you start" switches to the signup steps.
- **Prices or trial decided:** fill `priceBDT`, `points` and `trialDays`. A `null` price shows "Ask us".
- **Testimonials:** add entries to `testimonials.items` in both content files, with `permission: true`. Real quotes only.
- **Terms and Privacy:** put their URLs in `legal`. The footer links appear only when they are set.

### Placeholders to fill in `site.config.ts`

- `whatsapp`: `8801XXXXXXXXX` (digits only, used for wa.me links)
- `phone`: `+880 1XXX-XXXXXX`
- `email`: confirm `hello@aximestone.com`
- `address.en` / `address.bn`: empty, so the office block and map link are hidden
- `facebook`: empty, so the Facebook links are hidden
- `trialDays`: `null`, so the trial line is hidden
- `plans[].priceBDT` and `plans[].points`: `null` / empty, so the cards show "Ask us"
- `legal.terms` / `legal.privacy`: empty, so the links are hidden

## Performance budget

Lighthouse mobile 95+ is the budget, for Performance, Accessibility, Best Practices and SEO. This replaces the brief's 80 KB JavaScript line: Next.js and React's own runtime is about 180 KB gzipped, and we don't strip it after the build.

## Deploy (Netlify or Cloudflare Pages)

Connect the GitHub repo. Build command `npm run build`, output folder `out`, Node 20 or newer. Both hosts give each PR a preview URL. Both serve `/clothing` from `clothing.html` and use `404.html` for unknown paths, with no extra config.

## DNS (for Omer; not done by the build)

> **Never change or delete the `app` record (`app.aximestone.com`). That is the live POS that shops use.**

Only touch the root (`aximestone.com`) and `www`:

1. In the host (Netlify: *Domain management*; Cloudflare Pages: *Custom domains*), add `aximestone.com` and `www.aximestone.com`. The host shows the exact records to create.
2. At the DNS provider:
   - **Root `@`:** Netlify: an `A` record to the IP Netlify shows (or `ALIAS`/`ANAME` to `<site>.netlify.app` if the provider supports it). Cloudflare Pages with DNS on Cloudflare: a proxied `CNAME @ → <project>.pages.dev` (Cloudflare flattens it).
   - **`www`:** `CNAME www → <site>.netlify.app` or `<project>.pages.dev`.
3. Delete or replace only the old `@` and `www` records if they conflict. Leave `app` and every other record (MX, TXT and so on) untouched.
4. Wait for the host to issue HTTPS, then set `www` to redirect to the root.

## Fonts

Outfit comes from `next/font/google`. Hind Siliguri (Bengali subset, SIL Open Font License) is self-hosted in `assets/fonts/` so it can use `size-adjust: 108.5%` and the brief's `unicode-range`. It is preloaded on `/bn` pages only (`app/(bn)/bn/layout.tsx`). `assets/og/` holds Outfit TTFs for the OG image.

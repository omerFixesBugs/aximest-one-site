# aximestone.com

The marketing site for Aximest One. A fully static Next.js export: English at `/`, Bangla at `/bn`. The brief is [BRIEF-v3.md](BRIEF-v3.md) ("Noir"; it replaces [BRIEF-v2.md](BRIEF-v2.md) §3–§5, and v2 replaces most of [BRIEF.md](BRIEF.md)). Pages: `/`, `/platform`, `/industries`, `/pricing`, `/contact`, each also under `/bn`. `/clothing` redirects to `/industries#fashion`.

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
| Contact details, prices, trial, modules, industries | `site.config.ts` |
| All English copy | `content/en.ts` |
| All Bangla copy | `content/bn.ts` (must have the same shape as `en.ts`; `tsc` fails if a string is missing) |
| Real app screenshots: sources `assets/app-shots/*.png`, exported by `node scripts/shots.mjs` to `public/shots/` (1x, `@2x`, 800 px) and `lib/shots.json` | `scripts/shots.mjs` |
| Coded mockups, only for early-access modules | `components/mockups.tsx` |
| Scroll-linked sections, mega-menu, filter chips, AI typing (client) | `components/scroll.tsx` |
| Landing sections | `components/landing.tsx`, `components/closing.tsx` |
| Pages | `components/pages.tsx` (platform, pricing, contact), `components/subpages.tsx` (department, industry, how it works, security) |
| Module icons (lucide names used in config) | `components/icons.tsx` |
| Photos (Pexels, self-hosted WebP, 800 and 1600 px wide) | `public/photos/`, credits in `docs/photo-credits.md` |
| Routes | `app/(en)/…` and `app/(bn)/bn/…` (two root layouts, so `<html lang>` is right on each) |
| 404 | `app/global-not-found.tsx` (needs `experimental.globalNotFound` with two root layouts) |
| OG image (1200×630) | `app/og.png/route.tsx`, built at build time |

### Common edits

- **A module or industry ships:** change its `status` from `"early"` to `"live"` in `site.config.ts`. Its "Join early access" link disappears everywhere. (The Ready / Early access tags were removed site-wide on Omer's request, 2026-12-17.) Never write "coming soon": "Early access" is the only wording. When an **industry** goes live, also add its `workflows` and `modules` under `industryPage` in both content files (its page needs them).
- **New module:** add an entry to `modules` (pick a lucide icon and add its import to `components/icons.tsx`). The stats count updates by itself.
- **Plan comparison:** list module ids in `plans[].modules`. Once any plan has modules, `/pricing` shows the comparison table instead of the module list.
- **Self signup goes live:** set `ctaMode: "signup"` in `site.config.ts`. The main button everywhere becomes "Start your {trialDays}-day free trial" with "No card needed" under it, linking to `appUrl/signup?lang=<en|bn>&utm_source=site&utm_campaign=<page id>` (plus `&type=CLOTHING` from the fashion industry page only). "Start a demo" becomes the second button, "How it starts" shows the signup steps, and the pricing cards and FAQ mention the trial. Keep `"demo"` until the app's signup is open.
- **Prices or trial decided:** fill `priceBDT`, `points` and `trialDays`. A `null` price shows "Ask us".
- **Testimonials:** add entries to `testimonials.items` in both content files, with `permission: true`. Real quotes only.
- **Terms and Privacy:** put their URLs in `legal`. The footer links appear only when they are set.

### Light and dark mode

Every colour token in `app/globals.css` is written once as `light-dark(light, dark)`. The visitor's device setting decides; the header switch pins a mode in `localStorage` (`data-theme` on `<html>`). `.paper` sections are always light and `.noir` sections (AI band, final CTA) always dark. The tokens are declared on `.paper` and `.noir` as well, because Chrome resolves `light-dark()` where a variable is declared.

### Placeholders to fill in `site.config.ts`

- `demoUrl`: empty, so the "Start a demo" form (`/demo`) opens WhatsApp with the visitor's details filled in. Set it to the Aximest One app's endpoint and the form posts its fields there instead (`business`, `name`, `phone`, `type`, `outlets`, `email`, `lang`).
- `address.en` / `address.bn`: empty, so the office block and map link are hidden
- `facebook`: empty, so the Facebook links are hidden
- `trialDays`: 15 (only shown when `ctaMode` is `"signup"`)
- `plans[].priceBDT`, `plans[].points` and `plans[].modules`: `null` / empty, so the cards show "Ask us" and `/pricing` lists the modules instead of a comparison table
- `legal.terms` / `legal.privacy`: empty, so the links are hidden

## Performance budget

Lighthouse mobile 85+ on `/` and `/bn` (BRIEF-v3 §5), and 100 for Accessibility and SEO. This replaces the brief's 80 KB JavaScript line: Next.js and React's own runtime is about 180 KB gzipped, and we don't strip it after the build.

## Deploy (Netlify or Cloudflare Pages)

Connect the GitHub repo. Build command `npm run build`, output folder `out`, Node 20 or newer. Both hosts give each PR a preview URL. Both serve `/platform` from `platform.html` and use `404.html` for unknown paths, with no extra config.

## DNS (for Omer; not done by the build)

> **Never change or delete the `app` record (`app.aximestone.com`). That is the live POS that shops use.**

Only touch the root (`aximestone.com`) and `www`:

1. In the host (Netlify: *Domain management*; Cloudflare Pages: *Custom domains*), add `aximestone.com` and `www.aximestone.com`. The host shows the exact records to create.
2. At the DNS provider:
   - **Root `@`:** Netlify: an `A` record to the IP Netlify shows (or `ALIAS`/`ANAME` to `<site>.netlify.app` if the provider supports it). Cloudflare Pages with DNS on Cloudflare: a proxied `CNAME @ → <project>.pages.dev` (Cloudflare flattens it).
   - **`www`:** `CNAME www → <site>.netlify.app` or `<project>.pages.dev`.
3. Delete or replace only the old `@` and `www` records if they conflict. Leave `app` and every other record (MX, TXT and so on) untouched.
4. Wait for the host to issue HTTPS, then set `www` to redirect to the root.

## Motion

`ScrollSection` (`components/scroll.tsx`) uses `motion`'s `useScroll` to write the section's scroll progress to the CSS variable `--p`; CSS does the rest (hero tilt, departments story crossfade, chaos merge, industries gallery). The server HTML is already the designed static state, so `prefers-reduced-motion` and phones (no pinning below 768 px) just ignore `--p`. `components/Enhance.tsx` handles reveals, the card spotlight and Lenis smooth scrolling (loaded when idle, never under reduced motion or on touch screens).

**Sharper screenshots:** drop a 2x export next to the original as `assets/app-shots/<file>@2x.png` and run `node scripts/shots.mjs`; the `@2x` files pick it up with no code change. Shots are never shown wider than their own pixels.

## Fonts

Outfit and Geist Mono (eyebrows, labels, tags) come from `next/font/google`. Hind Siliguri (Bengali subset, SIL Open Font License) is self-hosted in `assets/fonts/` so it can use `size-adjust: 108.5%` and the brief's `unicode-range`. It is preloaded on `/bn` pages only (`app/(bn)/bn/layout.tsx`). `assets/og/` holds Outfit TTFs for the OG image.

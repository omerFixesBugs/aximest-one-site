# Handoff: where this project stands (written 2026-12-22)

Read this first in a new session or on a new machine. Then read `docs/agent-profile.md` (rules and decisions), `README.md` (where things live, common edits, deploy, DNS) and `BRIEF-v3.md` (the current design brief).

## What this is

The marketing website for **Aximest One** (aximestone.com), an all-in-one business platform (POS, inventory, finance, CRM, staff, Shopify/store, AI) for shops in Bangladesh. The product itself is a separate app, live at `app.aximestone.com`; this repo is only the marketing site.

- Fully static Next.js 16 export (`out/`), English at `/`, Bangla at `/bn`. No backend, no database, no auth.
- Owner: Omer. Repo: https://github.com/omerFixesBugs/aximest-one-site (private).
- Contact on the site: phone 01716222093, email aximestone@gmail.com, WhatsApp links.

## History (why there are three briefs)

1. **v1** (`BRIEF.md`, branch `feat/site`): first site. BRIEF.md §2 (what the product does, in detail) and §6 (tech basics) still apply.
2. **v2 "Aurora"** (`BRIEF-v2.md`, branch `feat/site-v2`): redesign with modules and industries. Rejected look (purple gradients, blobs, rainbow icons = "generic AI template"). Its §1 positioning, §2 module list, §6 Bangla, §7 tech still apply.
3. **v3 "Noir"** (`BRIEF-v3.md`, branch `feat/site-v3`): the current design. Deep black, the real product screenshots are the light, one accent (#5B5CF6) used only as light (glows, focus, active line). Paper (light) and dark sections alternate.

After v3 the owner asked for (all done, 2026-12-17):
- Remove every "Ready" / "Early access" tag site-wide (early items keep only a "Join early access" link).
- "Book a demo" became **"Start a demo"**, opening a `/demo` form (business, name, phone, type, outlets, email). With `demoUrl` empty it opens WhatsApp prefilled; later it will post to the main Aximest One app.
- Hero text on the left with a visual on the right (two-column heroes), smoother FAQ, more motion, a **light mode** (header switch).
- Free-trial wiring behind `ctaMode` in `site.config.ts`. Committed as `"demo"`; switch to `"signup"` only when the app's signup is open.
- Styleable dropdowns on the demo form; inputs share one style; wheel-scroll in open lists.
- "Replace the chaos" section: pinned merge that lands the card in view; phone chips spaced out.
- New industries: Electronics & mobile, Sports (cards, pages, mega-menu, footer, mobile menu accordion).
- Bangla font files trimmed (tiny gain; nothing left to win cheaply).
- Lighthouse mobile on all 52 pages: every page Performance 85+, Accessibility/SEO/Best practices 100.

## Current state

- **`main` has everything** (merge commit `5a4f862`, pushed). `feat/site`, `feat/site-v2`, `feat/site-v3` are still on GitHub, fully contained in `main`; safe to delete if wanted.
- Start new work from `main` on a new branch.
- Deployment: README describes Netlify or Cloudflare Pages (build `npm run build`, output `out`). **Unknown** whether a host is connected and whether DNS for aximestone.com points at it yet. Check with Omer.

## Open items (nothing is half-built)

- Placeholders in `site.config.ts` still empty, by design: `demoUrl` (app endpoint for the demo form), `address`, `facebook`, plan prices/points/modules, `legal.terms` / `legal.privacy`. Fill only when Omer gives real values.
- Flip `ctaMode` to `"signup"` when the app's self-signup opens.
- Optional: the slowest pages are the grocery, bakery, wholesale and restaurant industry pages and the Bangla industries index (86-89 performance). Probably hero photos; not investigated.
- Optional: delete the three old branches.

## How the owner likes to work

- Plan first, wait for OK, then build. Short reports in plain words.
- Work alone: no helper/sub-agents (token budget).
- Don't merge or push to `main` unless asked. Give the compare link (no `gh` CLI was installed): `https://github.com/omerFixesBugs/aximest-one-site/compare/main...<branch>?expand=1`.
- Before "done": `npm run build`, `npm run lint`, `npm run typecheck` pass; check 375/768/1366/1920/2560 px and reduced motion; Lighthouse mobile Perf 85+, A11y and SEO 100 (run against `npx serve out`).
- Omer sometimes writes in Banglish (Bangla in Latin letters); reply in English.
- Never touch the `app` DNS record (that's the live POS). Never invent numbers, testimonials, logos or ratings. Never write "coming soon". Every copy change in both `content/en.ts` and `content/bn.ts`.

## New machine setup

```bash
git clone https://github.com/omerFixesBugs/aximest-one-site.git
cd aximest-one-site
npm install          # Node 20+ (last used: Node 24)
npm run dev          # http://localhost:3000
```

Nothing secret is needed: there is no `.env`.

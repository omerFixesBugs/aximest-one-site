# Agent profile: Aximest One marketing site

- **Stage:** L3, public marketing site for a paid product (no user data, no auth, no payments on the site).
- **Flags:** `public ui render` (static export, no backend; the /demo form opens WhatsApp until `demoUrl` is set).
- **Stack:** Next.js 16 static export (`output: "export"`), React 19, Tailwind 4, `motion`, `lenis`, lucide-react.
- **Source dirs:** `app components content lib scripts site.config.ts`.
- **Briefs:** BRIEF-v3.md ("Noir") replaces BRIEF-v2.md §3–§5; v2 §1, §2, §6, §7 and BRIEF.md §2, §6 still apply.

## Commands
- Build: `npm run build` (writes `out/`) · Lint: `npm run lint` · Types: `npm run typecheck`
- Screenshots: `node scripts/shots.mjs` (assets/app-shots → public/shots + lib/shots.json)
- Preview: `npx serve out` (compressed, like the real host; use it for Lighthouse)

## Rules that never bend
- No Ready / Early access tags (removed on Omer's request 2026-12-17); `early` items keep a "Join early access" link. Never "coming soon" or dates.
- No invented numbers, testimonials, logos or ratings. Counts come from `site.config.ts`.
- Every copy change goes in both `content/en.ts` and `content/bn.ts` (same shape, `tsc` enforces it).
- Accent is light only (glows, focus, active line); no gradient fills, gradient text or coloured icon tiles.
- Never upscale a screenshot; cap at native width. Under 768 px nothing pins.
- Gates: Lighthouse mobile Performance 85+, Accessibility and SEO 100; check 375/768/1366/1920/2560 and reduced motion.

## Decisions
- 2026-12-17: v3 session 1 (design system, header/mega-menu, footer, landing, /platform). Session 2: /platform/[dept], /industries/[id] (early industries: honest vision + generic live capabilities only), how-it-works, security; pricing compare on paper. Then: tags removed, "Start a demo" → /demo form, two-column heroes, light mode, contact 01716222093 / aximestone@gmail.com.
- `--fg-3` is #7C8093 (brief's #6B6F80 fails AA); accent text on dark is #9A9BFB.

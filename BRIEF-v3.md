# Aximest One: marketing website brief v3 ("Noir")

## How this brief relates to the others

- **This brief replaces BRIEF-v2.md §3, §4 and §5** (pages, design and sections).
- **Still valid from v2:**
  - §1 positioning: the all-in-one business platform;
  - §2, the module list and **the one rule**: an `early` module always shows the "Early access" tag and never "coming soon";
  - §6 Bangla;
  - §7 tech.
- **Still valid from BRIEF.md:**
  - §2, the detailed list of what the product does (use it for the department pages);
  - §6 tech basics.

**Why v3:** v2 looked like a generic AI template: purple gradients, pastel blobs, rainbow icon tiles and gradient pill buttons. A premium software company shows restraint, the **real product**, and motion that tells a story. References for the taste: linear.app, vercel.com, stripe.com, raycast.com and framer.com. Study how they use darkness, light, type and the real UI, then do our own version. Don't copy their layouts.

## 1. The design idea

**"Noir": the product is the light.** Most of the page is a deep, quiet black. The real Aximest One interface glows out of it. Colour comes only from the product itself and from one accent used as *light*: glows, focus lines and hover beams, never as flat fills. That is why it feels expensive.

### Colour

| Token | Value | Use |
|---|---|---|
| `--ink-0` | `#05060A` | page background (dark sections) |
| `--ink-1` | `#0B0C12` | raised surfaces |
| `--ink-2` | `#12141C` | cards |
| `--line` | `rgba(255,255,255,.08)` | borders; hover `.16` |
| `--fg` | `#F4F4F2` | brand off-white, headings |
| `--fg-2` | `#A1A4B3` | body on dark |
| `--fg-3` | `#6B6F80` | captions |
| `--paper` | `#F4F4F2` | the light sections (brand off-white) |
| `--paper-ink` | `#0D0D0E` | text on paper (brand black) |
| `--accent` | `#5B5CF6` | **only** as light: glows, the focus ring, the active line, the hover beam, small dots |

- **Delete everywhere:**
  - the aurora blobs;
  - the purple gradient backgrounds;
  - the gradient buttons;
  - the pastel or rainbow icon tiles;
  - gradient text.
- **Rhythm:** dark hero → dark story → **paper** (light) modules section → dark industries → paper trust/how-it-works → dark final CTA. Switching between dark and paper sections is what makes the page feel designed.
- **Texture:**
  - a very subtle film grain over dark sections (an SVG noise at 3% opacity, fixed);
  - one soft accent glow behind each product shot (a radial `rgba(91,92,246,.35)` blurred 120 px).

### Type

- **Outfit** stays the brand face, but headlines use **weight 500**:
  - tracking −0.04em, line height 1.0;
  - fluid sizes: hero `clamp(56px, 7.2vw, 128px)`, section titles `clamp(40px, 4.4vw, 76px)`.
- **Geist Mono** (already in the app) for eyebrows, labels, module tags and specs:
  - 12–13 px;
  - uppercase;
  - 0.14em tracking;
  - `--fg-3`.
  It gives the technical premium tone.
- **Body** is 18–20 px on desktop, line height 1.6, `--fg-2` on dark.
- **Headline reveal:** headlines reveal word by word on scroll (mask + translateY, 40 ms stagger).

### Width (fluid, so it fills big monitors)

- **Container:** `width: min(92vw, 1680px)`.
- **Product shots:** `min(94vw, 1800px)`.
- **Type:** scales with `clamp()` as above.
- **Spacing:** sections use `padding-block: clamp(96px, 12vw, 200px)`.
- **Check:** on a 1920 or 2560 px monitor the page must feel full and cinematic, never a narrow column.

### Buttons

- **Primary on dark:**
  - off-white `#F4F4F2` background, black text, **radius 12 px** (not a pill), 52 px high;
  - an inner 1 px top highlight;
  - on hover, it lifts 1 px and an accent glow appears underneath (`0 10px 40px -10px rgba(91,92,246,.7)`).
- **Primary on paper:** black `#0D0D0E` with off-white text, and the same shape.
- **Secondary:** transparent, with a 1 px `--line` border and `--fg` text. On hover the border brightens.
- **Label:** "Book a private demo". The word *private* gives the exclusive feel. A small `→` slides 3 px on hover.

### Icons and module cards

- **Icons:** monochrome lucide at 1.5 stroke, in `--fg`. They sit in a 44 px tile on `--ink-2` with a 1 px border and an inner top highlight. No colours.
- **Cards:**
  - `--ink-1`, a 1 px border, radius 20 px;
  - **spotlight hover:** a radial accent light follows the cursor inside the card and lights up its border (the Linear/Vercel effect, with CSS variables set from mousemove);
  - on paper sections, cards are white with a `rgba(13,13,14,.08)` border and a soft shadow.
- **Early access tag:**
  - Geist Mono, uppercase, "EARLY ACCESS";
  - 1 px accent border, accent text and a tiny pulsing accent dot;
  - **it looks like an invitation, not a warning.**

## 2. Real product, not drawn mockups

Use the **real app screenshots** in `assets/app/` (sent separately: `app-shots/`). Replace the coded mockups wherever a real shot exists:

| File | What it shows |
|---|---|
| `overview-dark.png` | Overview, dark (the hero shot) |
| `overview-light.png` | Overview, light |
| `overview-phone-dark.png` | Overview on a phone, dark |
| `overview-phone-light.png` | Overview on a phone, light |
| `register-dark.png` | The register with a live sale |
| `inventory-light.png` | Inventory |
| `reports-light.png` | Reports |
| `labels-dark.png` | Label printing |

How to show them:

- Show them in a refined frame: a 1 px border, radius 16–20 px, and the accent glow behind.
- No fake browser chrome. If you want chrome, make it minimal: three dim dots.
- **Crops and zooms are powerful.** Show the whole screen once, then zoomed crops of details: the "Sales today" hero card, the payment buttons, a stock row with outlets, a label preview.
- Export WebP at 1x and 2x, with exact `width`/`height` so nothing shifts.

The coded mockups stay **only** for the early-access modules (AI chat, a social post, a store card), and they carry the tag.

## 3. Information architecture: let people understand by browsing

The site must explain a big product. Use a **mega-menu** and real depth:

| Route | Content |
|---|---|
| `/` | Landing (§4) |
| `/platform` | An overview of all departments, then the module directory |
| `/platform/sell` | POS, promotions, labels, offline (early) |
| `/platform/stock` | Inventory, multi-outlet, purchasing |
| `/platform/money` | Finance, reports |
| `/platform/people` | CRM, staff |
| `/platform/grow` | Shopify, store (early), messaging (early), social (early) |
| `/platform/ai` | Assistant, studio, social (all early) |
| `/industries` | All industries |
| `/industries/[id]` | One page per industry (10). Live ones show real workflows; early ones show the vision, with the tag and "Join early access" |
| `/how-it-works` | The journey: demo → setup with our team (Excel import, outlets, staff, counters) → day one → growing |
| `/security` | Roles, PIN on registered counters, the audit trail, data separation per business, daily backups |
| `/pricing` | Kept |
| `/contact` | Kept |

**Each department page has:**

1. A hero with a real shot.
2. A short "what it solves" paragraph.
3. **4–8 detailed feature blocks** (a title, 2–3 sentences, and a zoomed crop or icon). The facts come from BRIEF.md §2, so they are real details: sizes and colours, split payments, the Z-report, transfers by scan, supplier statements, piece pay, and so on.
4. A "how it works" strip of 3 steps.
5. Related modules.
6. The CTA.

**Mega-menu:** a full-width dark panel with six department columns. Each module is listed with its icon, its name and a one-line description. On the right, a featured card ("See Aximest One in 2 minutes → Book a private demo").

## 4. The landing page as a scroll story

1. **Hero** (100 vh, dark):
   - an eyebrow in mono: "AXIMEST ONE · BUSINESS OPERATING SYSTEM";
   - **H1:** "The operating system for your entire business." The words reveal in sequence;
   - the sub-line from v2;
   - two buttons.
   - Below, the **real Overview (dark) shot, huge**, tilted in 3D (`rotateX(24deg)`, perspective 1600 px). As you scroll, it **straightens to flat and scales up** (scroll-linked). A soft accent glow sits under it.
   - Two or three real UI fragments float in at their positions as it flattens: "Sale complete ৳7,420", a stock pill "3 left", "Due received ৳12,000".
2. **Logo-free credibility line** (mono, dim): "17 modules · One login · English & বাংলা · 100% cloud". Under the 17: "including 6 in early access".
3. **Pinned scrollytelling: "One system. Every department."**
   - The section pins for about 6 screens of scroll.
   - **Left:** a list of the six departments (Sell, Stock, Money, People, Grow, AI). The active one is bright with an accent line; the others are dim.
   - **Right:** a sticky product frame whose screen **crossfades** to that department's real shot or mockup as you scroll. Each step shows 3 short benefits and a "Explore Sell →" link.
   - **This is the main "understand the software" moment.**
4. **The module directory** (paper section):
   - "Everything you need. Nothing you don't.";
   - filter chips by department;
   - 17 white cards with spotlight hover;
   - early ones carry the tag.
5. **"Replace the chaos"** (dark):
   - On the left, the six old tools (Khata, Excel, a separate POS, a Facebook page, WhatsApp groups, an accountant's notebook) drift as dim, scattered cards.
   - As you scroll, they **fly together and merge** into one Aximest One card.
   - Scroll-linked; the static version is under reduced motion.
6. **Detail bento** (dark): 6–8 tiles made of **zoomed crops of the real UI**, each with a one-line caption:
   - live profit on the phone;
   - every size and colour;
   - split payments;
   - transfers between branches;
   - the audit trail;
   - offers that apply themselves;
   - barcode labels;
   - Excel import, with our help.
7. **AI** (dark, the single strongest accent glow on the page):
   - "Your business, with an AI team inside.";
   - three cards: Assistant, Social Autopilot, Content Studio, each with its mockup and the EARLY ACCESS tag;
   - the AI chat mockup **types its answer** when the section scrolls into view.
8. **Industries** (dark):
   - a **horizontal scroll gallery**, pinned and scroll-linked;
   - tall photo cards (Pexels; treated in a consistent cinematic grade: slightly desaturated, deep blacks, warm highlights);
   - live ones are labelled "READY"; early ones carry the tag;
   - each card links to `/industries/[id]`.
9. **How it starts** (paper): three large numbered steps, with a photo, linking to `/how-it-works`.
10. **Security** (paper): four icon rows, linking to `/security`.
11. **Testimonials:** hidden until a real entry exists.
12. **Pricing preview** (paper).
13. **FAQ** (paper): two columns on desktop.
14. **Final CTA** (dark, cinematic):
    - **not a flat colour band.** A near-black stage with a huge headline, "Run everything from one place.";
    - the Aximest symbol drawn large as a thin glowing outline, with a slow light beam sweeping across it (CSS mask animation);
    - "Book a private demo" (off-white) and "Talk on WhatsApp" (secondary);
    - small mono text under them: "Private onboarding with our team".

## 5. Motion system

- **Smooth scrolling:** use `lenis` (small), disabled under reduced motion.
- **Animation:** `motion` with `useScroll` and `useTransform` for the pinned and scroll-linked parts: the hero tilt, the scrollytelling, the chaos merge and the horizontal gallery. Lazy-load per section. CSS for the reveals and the spotlight.
- **Easing:** `cubic-bezier(.22,1,.36,1)`, 600–900 ms. Nothing bounces. Nothing spins.
- **Under `prefers-reduced-motion`:** every section has a designed static version.
- **Performance gate:** Lighthouse mobile **85+** Performance, **100** Accessibility and SEO. Premium motion is worth it, but no layout shift.

## 6. Two sessions (token budget)

- **Session 1 (this one):**
  - the design system (tokens, type, buttons, cards, tags, grain, spotlight);
  - the header and mega-menu;
  - the footer;
  - the **full landing page**;
  - `/platform`.
- **Session 2:**
  - the six department pages;
  - `/industries` and the ten industry pages;
  - `/how-it-works`, `/security`, and restyling `/pricing` and `/contact`.

Both sessions cover English and Bangla.

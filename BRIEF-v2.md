# Aximest One: marketing website brief v2 (premium redesign)

This brief **replaces BRIEF.md §1–§5** (positioning, content, design and sections). BRIEF.md §6 (tech) still applies, except where this file changes it in §7. Keep the existing project: Next.js static export, `site.config.ts`, `content/en.ts` / `content/bn.ts`, the `/` and `/bn` routes, SEO and the README. This is a redesign and a rewrite, not a new project.

**Why v2:** v1 read like a technical spec ("made for clothing shops", "runs in your PC's browser") and looked like a basic template. v2 sells a platform. It has to look as premium as Odoo, Zoho One, Shopify or Linear, and better than every local competitor.

## 1. Positioning

**Aximest One is the all-in-one business platform.** A business runs everything from one login:

- selling;
- stock;
- every outlet;
- accounts;
- customers;
- staff;
- marketing;
- online selling;
- AI.

| | |
|---|---|
| **Audience** | Growing businesses anywhere, in shops, chains, brands and distributors, starting in South Asia. English is the default language (`/`); Bangla is at `/bn`. |
| **Don't lead with** | "Bangladeshi", "made for clothing shops", "runs in the browser", "needs internet". These can appear in the FAQ, never in the hero or the section titles. |
| **Tone** | Confident, benefit-first and short. Say what the owner gets (control, time, profit, growth), then how. No technical words in headlines. |
| **Competitors' pattern to beat** | "Run your entire business on one platform", plus an app grid, product shots, industries, a big CTA. Local sites (a2z ERP, DokanE, ERPNext BD) look dated. We win on design, motion and clarity. |

## 2. The platform: modules and the one rule

Every module is an entry in `site.config.ts` with `status: "live" | "early"`.

**The one rule:** an `early` module is never presented as available today.

- Every place it appears (grid, bento, tabs, AI section, FAQ, footer, pricing) shows the **Early access** tag.
- Its button is **"Join early access"**, which opens WhatsApp prefilled with the module's name.
- Its copy describes what the module does. It never says how many use it, and never gives dates.
- **Never write "coming soon", "not yet" or "on our list" anywhere.** "Early access" is the only wording.
- When a module ships, Omer changes `"early"` to `"live"` and the tag disappears.

**Live today:**

| id | Name (en / bn) | One line (en) |
|---|---|---|
| pos | Point of Sale / পয়েন্ট অব সেল | Lightning checkout: barcode, cash, bKash, Nagad, card, split payments and dues. |
| inventory | Inventory / ইনভেন্টরি | Every item, size and colour, with a full history of every change. |
| outlets | Multi-outlet / মাল্টি-আউটলেট | Every branch and warehouse, with transfers by scan and live stock everywhere. |
| purchasing | Purchasing & Suppliers / ক্রয় ও সাপ্লায়ার | Purchase orders, receiving, supplier bills, payments and statements. |
| finance | Accounts & Finance / হিসাব ও ফাইন্যান্স | Cash boxes, banks, wallets, expenses and profit & loss. |
| crm | Customers & CRM / কাস্টমার ও CRM | Customer profiles, dues, reminders and store credit. |
| staff | Staff & Payroll / স্টাফ ও বেতন | Roles, PINs, salaries, advances and piece pay. |
| promotions | Promotions / অফার | Percent off, buy X get Y, bundles and gifts, applied automatically. |
| analytics | Reports & Analytics / রিপোর্ট | Sales, profit, dues and stock at a glance, exported to Excel. |
| labels | Barcodes & Labels / বারকোড ও লেবেল | Print barcode labels for every item. |
| shopify | Shopify Connector / Shopify সংযোগ | Bring your Shopify products in. |

**Early access:**

| id | Name (en / bn) | One line (en) |
|---|---|---|
| social | Social Autopilot / সোশ্যাল অটোপাইলট | Upload a product once. Aximest One writes the post and publishes it to Facebook and Instagram on your schedule. |
| studio | AI Content Studio / AI কনটেন্ট স্টুডিও | Captions, product descriptions and fun posts built from today's trending topics. |
| assistant | AI Business Assistant / AI বিজনেস অ্যাসিস্ট্যান্ট | Ask anything about your business, in English or Bangla, and get the answer from your own numbers. |
| store | Online Store / অনলাইন স্টোর | Your own online shop, synced with your stock and orders. |
| messaging | SMS & WhatsApp / SMS ও WhatsApp | Receipts, due reminders and campaigns, sent automatically. |
| offline | Offline Mode / অফলাইন মোড | Keep selling when the internet drops; everything syncs when it's back. |

**Industries**, also in config with a `live` or `early` status:

| Live | Early access |
|---|---|
| Fashion & apparel | Restaurants & cafés |
| Footwear | Grocery & supershops |
| Bags & accessories | Pharmacy |
| Gifts & lifestyle | Beauty & cosmetics |
| | Bakery & sweets |
| | Wholesale & distribution |

**Still never invent:**

- customer counts or other numbers about customers;
- awards;
- client logos;
- testimonials;
- ratings;
- uptime figures;
- partner logos (bKash, Facebook and the like are written as text, not logos, because we are not their partner).

Platform facts that are true and can be used as stats:

| Stat | Wording |
|---|---|
| Number of modules | "17 modules" (count them from config) |
| One login | "1 login" |
| Languages | "2 languages" |
| Installs | "0 installs" |

## 3. Pages

All pages exist in English at `/…` and in Bangla at `/bn/…`.

| Route | What |
|---|---|
| `/` | Landing (§5) |
| `/platform` | Every module: a big app grid, then one section per module group (Sell, Stock, Money, People, Grow, AI) |
| `/industries` | A photo card per industry, then a short section for each |
| `/pricing` | Plans from config ("Ask us" while prices are null), a module comparison table, the billing FAQ |
| `/contact` | WhatsApp, phone, email, address and a map link |
| `/clothing` | Redirect to `/industries#fashion` (a static redirect page with a meta refresh is fine) |

- **Header:**
  - the logo (lockup + "One");
  - the links Platform (with a mega-menu listing the module groups and their icons), Industries, Pricing and Contact;
  - the language switch;
  - Sign in;
  - the primary CTA.
- **Footer:** four columns (Platform modules, Industries, Company, Contact) and a newsletter-style "Get product updates" WhatsApp link. No form.

## 4. Design: "Aurora"

Premium, airy and alive. Think of the Linear, Stripe and Framer marketing sites, in Aximest's indigo.

### Width and grid

- **The content container is 1280 px, with 1440 px for product visuals and full-bleed sections**, and 24 / 40 / 64 px side padding at mobile, tablet and desktop.
- **The hero and three other bands are full-bleed edge to edge.** On a 1920 px screen nothing may look like a narrow column.

### Colour

- Keep the Frost tokens from BRIEF.md §4 as the base, and add:
  - `--grad-primary: linear-gradient(135deg, #5B5CF6 0%, #8B5CF6 55%, #C084FC 100%)`;
  - `--grad-aurora`: 3–4 large blurred radial blobs (`#5B5CF6`, `#8B5CF6`, `#5EEAD4`, `#F0ABFC`, at 20–35% opacity) that drift slowly. Animate them with transform only, 20–30 s loops, and draw them once as a CSS background. No canvas and no `backdrop-filter`.
- **Dark sections:** the AI section and the final CTA use `#07080F` with the aurora at a low opacity, and a fine 1 px grid pattern at 4% opacity.
- **Module icons:** each module gets a rounded-square icon tile (squircle, 56 px, radius 16) with its own pastel gradient, and a white or ink lucide icon. Use the six category colours plus four extra: `#FDE68A`, `#A5F3FC`, `#FBCFE8` and `#C7D2FE`. Together they make an Odoo-style colourful app grid.

### Type

- Outfit and Hind Siliguri, as in v1. Headlines are bigger:

| Role | Desktop | Mobile | Weight | Tracking |
|---|---|---|---|---|
| Hero headline | 96 px | 48 px | 400 (not 300) | −0.05em |
| Section title | 56–64 px | 36 px | 400 | |

- Put the key phrase of a headline in a gradient (`--grad-primary` with `background-clip: text`), for example "your entire business".
- Use eyebrow labels above section titles: 13 px, uppercase, 0.12em tracking, accent colour.

### Buttons

**Replace the black pill with the dot.**

- **Primary:** a solid `--grad-primary` pill, 56 px high, white text, a `→` that slides 4 px on hover, an inner top highlight and a soft indigo glow (`0 12px 32px -12px rgba(91,92,246,.6)`).
- **Secondary:** a white glass pill with a 1 px border, ink text and a ▶ or → icon.
- **On dark bands:** a white pill with ink text, plus a gradient-border ghost button.

### Imagery

- **Use real photography**, mixed with product visuals:
  - shop owners;
  - cashiers at counters;
  - boutique and café interiors;
  - warehouses;
  - people on phones.
  Prefer South Asian and Southeast Asian people and shops.
- **Licence:** take photos from Unsplash or Pexels. Both licences allow free commercial use. Keep a credit list in `docs/photo-credits.md`.
- **Files:** download them, crop them, export WebP in 2 sizes, and self-host them. No hotlinking.
- **Treatment:**
  - radius 28–32 px;
  - a subtle brand gradient overlay at the bottom where text sits over a photo;
  - floating product cards over photos (for example "Sale complete ৳7,420" over a cashier photo).
- **Never use a stock photo as a "customer"** with a name or a quote.

### Product visuals

- Rebuild the coded mockups bigger and richer:
  - a full **dashboard in a browser frame** (sidebar-less, the app's pill nav, Overview with a hero card, a sales chart, outlets and low stock);
  - the **register**;
  - a **phone**;
  - the **variant matrix**;
  - a **transfer card**.
- **Add three mockups for early modules, each carrying the Early access tag:**
  - a Facebook-style post card generated by AI;
  - an AI chat panel ("How much profit did Dhanmondi make this week?" → an answer with a mini chart);
  - an online-store product card.
- Make every mockup crisp and big, with real-looking sample data (generic names).

### Motion

You may now use `motion` (Framer Motion). Lazy-load it per section.

- **Hero:**
  - the aurora drifts;
  - the dashboard rises in;
  - 3–4 floating cards ("Sale complete ৳7,420", "3 left · reorder?", "Due received ৳12,000", "AI: Today's best seller is…" with the tag) bob gently, with a light parallax on mouse move on desktop.
- **Scroll:** sections reveal with a stagger, and the stat numbers count up.
- **Industries:** a slow marquee row of photo chips.
- **Feature tabs:** a crossfade with a layout animation on the active pill.
- **Respect `prefers-reduced-motion`:** everything static.

## 5. Landing page, top to bottom

The copy below is a draft. Write the rest in the same voice, in English and Bangla.

1. **Hero** (full-bleed aurora):
   - **Announcement pill:** "✦ Early access: Social Autopilot, posts that write themselves →" / "✦ আর্লি অ্যাক্সেস: সোশ্যাল অটোপাইলট — পোস্ট নিজেই লেখে →".
   - **H1:** "Run your **entire business** from one place." / "আপনার **পুরো ব্যবসা**, এক জায়গা থেকে।"
   - **Sub:** "Sales, stock, accounts, customers and staff, every branch, one beautiful platform. Know your profit live, from anywhere." / "বিক্রি, স্টক, হিসাব, কাস্টমার আর স্টাফ — সব আউটলেট, এক প্ল্যাটফর্মে। যেখানেই থাকুন, লাভ দেখুন লাইভ।"
   - **CTAs:** "Book a free demo" (primary, opens WhatsApp) and "Explore the platform" (secondary, goes to `/platform`).
   - **Visual:** the big dashboard plus the floating cards.
   - **Under the CTAs, small:** "Free setup with our team · English & বাংলা · Works on any device".
2. **Stats band:** 17 modules · 1 login · 2 languages · 0 installs. Big numbers count up.
3. **"One platform. Every part of your business."** An app grid of all 17 module tiles, grouped by colour. Hovering lifts a tile and shows its one-liner. Early tiles carry the tag. A link: "See the whole platform →".
4. **Replace the chaos:**
   - On the left, a messy cluster of tool chips: Khata, Excel, calculator, separate POS, Facebook page, WhatsApp groups, accountant's notebook.
   - An animated arrow.
   - On the right, one Aximest One card.
   - **Title:** "Six tools, one platform." / "ছয়টা আলাদা জিনিস, একটা প্ল্যাটফর্ম।"
5. **Interactive tabs:** Sell · Stock · Money · Customers · Grow · AI.
   - Each tab has a big mockup, three bullet benefits and a link.
   - The Grow and AI tabs show the early modules with the tag.
6. **Bento grid**, 6–8 tiles of mixed sizes with photos and mini-mockups:
   - Owner's live profit on the phone;
   - every size and colour;
   - transfers between branches;
   - dues that collect themselves (reminders);
   - staff under control (roles, PIN, audit trail);
   - offers that apply themselves;
   - Excel import in minutes;
   - barcode labels.
7. **AI band** (dark, aurora):
   - **Title:** "Your business, with an AI team inside." / "আপনার ব্যবসায় এখন AI টিম।"
   - Three cards: AI Business Assistant, Social Autopilot and AI Content Studio, each with a mockup and the **Early access** tag.
   - A "Join early access" CTA.
8. **Industries:**
   - **Title:** "Built for how you sell."
   - A photo card per industry. Live ones say "Ready", early ones carry the tag and "Join early access".
   - A marquee of smaller chips below.
9. **Trust and security:**
   - roles and permissions;
   - cashier PIN only on your registered counters;
   - an audit trail for voids, discounts and price changes;
   - each business's data kept separate;
   - daily backups;
   - cloud: open it anywhere.
   Show them as icon rows on a clean light band.
10. **How it starts:** 1 Book a demo → 2 We set it up with you (products from your Excel, outlets, staff) → 3 Start selling. Add a small photo of a person setting up a counter.
11. **Testimonials** (hidden until a real entry with `permission: true` exists).
12. **Pricing preview** from config, with a "Compare plans →" link.
13. **FAQ:** the v1 questions, plus "Can I use it outside Bangladesh?" with the answer "Talk to us: we're onboarding businesses abroad with our team." The internet question becomes "Does it work offline?", answered "Offline Mode is in early access; today it runs online, and a phone hotspot works as a backup."
14. **Final CTA** (full-bleed gradient band): "Ready to run everything from one place?" with the demo button and the WhatsApp number.

## 6. Bangla

- Natural, punchy marketing Bangla, not a translation.
- Module names may stay in English where they are product names (Social Autopilot, Point of Sale), with a Bangla line under them.
- **Digits:** money and mockup numbers are Latin (৳7,420), as in the app; prose and stats use Bangla digits (১৭টি মডিউল).

## 7. Tech changes from BRIEF.md §6

- **`motion` is allowed**, lazy-loaded per section. lucide-react stays.
- **Images:** use `next/image` with `unoptimized: true` (static export) and pre-sized WebP files. Load the hero image with priority; lazy-load everything else.
- **The performance gate is Lighthouse mobile 90+** on `/` and `/bn` (images and motion are worth a few points), and 100 on Accessibility and SEO.
- **Config** gains:
  - `modules: [{ id, group, status, icon, name: {en,bn}, line: {en,bn} }]`;
  - `industries: [{ id, status, photo, name, line }]`.
  The early-access WhatsApp message is built from the module or industry name.
- Remove `shopTypes` and `features` from v1 config (they are replaced by these two).
- Check `/`, `/bn`, `/platform` and `/industries` at 375, 768, 1366 and 1920 px, light only.

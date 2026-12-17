# Aximest One: marketing website brief

This is the brief for building **aximestone.com**, the public marketing site for Aximest One. Read it in full before you plan.

## 1. Context

**Aximest One** is a cloud POS and back office for Bangladeshi retail shops. It is made by **Aximest**, a software company in Bangladesh.

- **The pitch is every kind of shop.** The site presents Aximest One as the system for all Bangladeshi shops, and every shop type has its place on the site (§5.5b).
  - **Ready today:** retail shops that sell barcoded items, many with sizes and colours. That means clothing and fashion (the first market: 1–3 outlets, thousands of variants), footwear, bags and accessories, and gift and lifestyle shops.
  - **Coming soon:** the other shop types. Each is shown with a **"Coming soon" / "শীঘ্রই আসছে"** badge and an **early-access** button, so those shops can still contact us.
- **Who uses it:**
  - owners, on a phone or laptop, who want to see sales, profit, stock and dues;
  - managers;
  - cashiers on a Windows counter PC, who must learn it in 15 minutes.
- **Where the app lives:** `https://app.aximestone.com`. Sign-in is at `/login`.
  - This site is separate. It is a static marketing site and never talks to the app's database.
- **Status today:**
  - It is in use at a real clothing shop, and new shops are being set up by the Aximest team (demo, then setup together).
  - **Self signup is not live yet.** It is coming, with a free trial. Until then every call to action is **"Book a free demo"**, which opens WhatsApp.
- **Languages:** English and Bangla, both first-class. The app itself works in both.

## 2. What is true (use only these claims)

Every feature claim on the site must come from this list. Do not invent:

- features;
- numbers ("500+ shops", "99.9% uptime");
- awards;
- client logos;
- testimonials or reviews;
- star ratings.

Leave a clearly marked empty slot for real testimonials (see §5.6).

### Counter (register)

- Scan barcodes, or search, to sell.
- Pick a size or colour in one tap.
- Sell by weight or length.
- Line discounts and whole-sale discounts. A manager approves with a PIN when the discount is above the cashier's limit.
- Payments:
  - cash with change;
  - **bKash, Nagad** and card, recorded with the TrxID or last 4 digits (recorded, not charged through the app);
  - split payment across methods;
  - leaving a due on a customer's account.
- Hold and recall sales.
- Returns and exchanges, refunds and store credit.
- Keyboard shortcuts.
- Shifts:
  - open the shift;
  - pay in and pay out;
  - close the shift with a cash count and a Z-report.
- The owner can correct a closed shift.
- 80 mm thermal receipt printing, with the shop's logo, VAT BIN and footer.

### Products

- Products with sizes and colours (variants).
- Two-level categories.
- Photos.
- Import products and opening stock from **Excel or CSV**.
- **Barcode label printing.**
- Automatic offers:
  - percent off;
  - buy X get Y;
  - bundles;
  - free gift.
- Connect a **Shopify** store and import its products.

### Stock

- Stock per outlet and warehouse.
- Stock history for every change.
- Adjustments and write-offs (damaged, lost, stolen).
- Stock counts.
- **Transfers between outlets**: send, receive by scan, request and distribute.
- Receiving goods from suppliers with costs.
- Purchase orders with advances.
- Low-stock warnings.

### People and money

- Customers with **dues (বাকি)**, payments received, reminders and store credit.
- Suppliers with bills, payments, returns and statements.
- Expenses with categories.
- Money accounts: cash boxes, banks, wallets, and money moved between them.
- Owners' money.
- Staff pay, advances, piece pay and deductions.

### Owner's view

- **Overview**:
  - today's sales;
  - profit;
  - dues;
  - what is running low.
- Reports:
  - sales;
  - returns and discounts;
  - customer dues;
  - profit and loss;
  - supplier dues.
- **Export to Excel.**
- Works on a phone.

### Control and safety

- Roles: owner, manager, cashier and online staff, each with its own permissions.
- Cashiers sign in with a PIN, only on a PC the owner has registered as a counter.
- Auto-lock.
- Sensitive actions are logged: voids, discounts above the limit, price changes, stock adjustments, refunds and user changes.
- Each shop's data is kept separate from every other shop's.
- Cloud hosting in Mumbai, with daily backups.

### Practical

- Runs in the browser (Chrome) on the Windows PC a shop already has. Nothing to install.
- **Needs internet.** A phone hotspot works as a backup.
- Hardware that works with it:
  - a USB barcode scanner;
  - an 80 mm thermal receipt printer (one with auto-cut is recommended);
  - a barcode label printer.

### Coming soon (show them, always with the badge)

The site shows the whole product, including what is still being built. Everything in this list is shown:

- with a **"Coming soon" / "শীঘ্রই আসছে"** badge;
- in a muted style (the dashed border and the faint fill from §4);
- with no dates.

Never present any of it as available today. In features, in the FAQ or in the copy, wording such as "works offline" or "restaurants use it" is not allowed. Bangladesh's Consumer Rights Protection Act 2009, section 44, punishes false advertising, and a shop that buys for a missing feature asks for its money back.

**Features coming soon:**

- Offline selling (keeps selling when the internet drops).
- SMS and WhatsApp receipts.
- Online payment of the subscription.
- The in-app AI assistant.
- NBR EFD/VAT device integration.
- Self signup with a free trial.

**Shop types coming soon (early access):**

- Restaurants and cafés.
- Grocery and superstores.
- Pharmacies.
- Cosmetics and beauty.
- Bakery and sweets.
- Wholesale.

All of these are lists in `site.config.ts` (§6), each with a `status: "ready" | "soon"`. When a module ships, Omer changes one word: the badge disappears and the item moves into the ready group. No code changes.

## 3. Pages and structure

Build a single long landing page, plus a few small pages. All of them exist in English at `/` and in Bangla at `/bn`.

| Route (en) | Route (bn) | What |
|---|---|---|
| `/` | `/bn` | Landing page (§5) |
| `/pricing` | `/bn/pricing` | Plans (§5.8 in more detail) and FAQ about billing |
| `/clothing` | `/bn/clothing` | "Built for clothing shops": a deeper page for the first vertical |
| `/contact` | `/bn/contact` | WhatsApp, phone, email, office address, a map link |
| `/404` | | Friendly not-found page with links home |

The header has:

- the logo;
- Features (anchor on `/`);
- Shops (the anchor `#shops`);
- Clothing shops;
- Pricing;
- FAQ (anchor);
- the language switch **EN | বাং**, which keeps the same page;
- **Sign in**, a quiet link to `https://app.aximestone.com/login`;
- the primary CTA.

The footer has:

- the logo and a one-line description;
- links to the pages;
- contact details;
- Facebook;
- "© Aximest".

Terms and Privacy links appear only when `site.config.ts` has their URLs. The legal text is coming from a lawyer, so do not write any.

## 4. Design concept: "Frost, in the open"

The site should feel like the app, so a shop owner recognises the product after signing up. The base is the app's **Frost** light theme, with the Aximest brand mark on top.

The look is soft tinted glass, big light-weight numbers, pill shapes and colour-blocked tiles. It should be premium and calm, like a well-made fintech app, never a generic SaaS template. If a section looks like a default Tailwind or shadcn landing page, it is wrong.

### Brand

- **Logo:** in `brand/`.
  - On light backgrounds use `aximest-lockup-black.png`; on dark backgrounds use `aximest-lockup-white.png`.
  - The symbol on its own (`aximest-symbol-*.svg`) is for the favicon and small spaces.
  - Keep clear space around the logo equal to the symbol's width.
  - Minimum size: the lockup 120 px wide, the symbol 16 px tall.
- **The product name** "Aximest One" is set in **Outfit 500**, in normal case. It is not the Jura logo font.
  - Jura (all caps, letter-spacing 0.36em) is used only inside the logo files. Never set headings in Jura.
- **Brand colours:**

| Colour | Value |
|---|---|
| Black | `#0D0D0E` |
| Off-white | `#F4F4F2` |
| Product accent (Frost indigo) | `#5B5CF6` |

### Colour tokens (CSS variables, from the app's Frost theme)

```
--bg:            #E9EDF7;
--bg-image:      linear-gradient(140deg, #EAF3F1 0%, #E7ECF7 42%, #ECE8F7 100%);
--surface:       rgba(255,255,255,.62);   /* glass cards */
--surface-strong:rgba(255,255,255,.72);
--border:        rgba(255,255,255,.9);
--solid:         #FFFFFF;
--muted:         #F1F3F8;
--divider:       #E7EAF1;
--fg:            #111218;
--fg-2:          #4D5262;
--fg-3:          #626778;
--accent:        #5B5CF6;  --on-accent: #FFFFFF;
--accent-text:   #3F3FD9;
--accent-soft:   #E6E6FE;
--ink:           #111218;  --on-ink: #FFFFFF;   /* dark CTA pill */
/* category colours (text on them = --fg) */
--lime: #D8F5A2; --sky: #C3DCF6; --lavender: #CFC9EC;
--rose: #F6BFC4; --butter: #F5E3A6; --mint: #AEE3D3;
/* status pills: text / soft bg / dot */
--ok-text: #0F6B4A;   --ok-soft: #E3F6EE;   --ok-dot: #3DBE8B;
--warn-text: #8A4B00; --warn-soft: #FDEBD3; --warn-dot: #F5A524;
--bad-text: #B42318;  --bad-soft: #FDE2E1;  --bad-dot: #E5484D;
--shadow: 0 1px 2px rgb(30 34 60 / .04), 0 16px 34px -24px rgb(30 34 60 / .3);
```

There is one dark band: the final CTA section. Use the app's Frost dark colours there:

```
--dark-bg:     #0C0D14;
--dark-glow:   radial-gradient(900px 560px at 86% -12%, rgba(91,92,246,.26), transparent 62%);
--dark-fg:     #F1F2F7;
--dark-fg-2:   #A6AABB;
--dark-surface:rgba(255,255,255,.05);
--dark-border: rgba(255,255,255,.09);
```

Every text and background pair must pass WCAG AA: 4.5:1 for normal text, 3:1 for text 24 px and larger.

### Typography

- **Latin: Outfit**, weights 300, 400, 500 and 600 only (`next/font/google`).
- **Bangla: Hind Siliguri**, 400, 500 and 600, via `next/font/google`.
  - Restrict it with `unicode-range` to the Bengali block (U+0980–09FF, U+0964–0965, U+200C–200D, U+25CC).
  - Use `size-adjust: 108.5%`, so Bangla renders slightly larger.
  - Bangla never renders below 13 px.
  - `৳` is a Bangla code point. Next to big light digits, set it at 0.86em.
- Big numbers and headlines use **weight 300** with tight tracking:

| Role | Size | Weight | Tracking | Line height |
|---|---|---|---|---|
| Hero headline (desktop) | 64–72 px | 300 | −0.045em | 1.02 |
| Hero headline (mobile) | 40–44 px | 300 | −0.045em | 1.02 |
| Section title | 40–46 px | 300 | −0.04em | |
| Hero numbers in mockups | 44–54 px | 300 | −0.05em | |
| Body | 17–18 px | 400 | | 1.6 |
| Buttons and labels | | 500 | | |

- Never use weight 700 or heavier.
- Bangla headlines are a little smaller, with line height 1.2, because Bangla runs about 30% longer. Every layout must survive that.
- Money is written the Bangladeshi way: `৳1,25,000` (lakh grouping), with tabular figures.

### Shape and signature elements

1. **Pill everything.** Buttons, nav, chips and badges use `border-radius: 999px`. Cards use 24–30 px radius, and tiles 22 px.
2. **Signature CTA:**
   - a dark ink pill with the label on the left;
   - on the right, an accent circle (`#5B5CF6`) with a ↗ arrow;
   - height 56–64 px;
   - on hover the circle rotates 45° and the pill lifts 2 px.
3. **Pill nav:** a centred, translucent white pill in the header. The active item is a filled ink pill. The header becomes solid white, with a hairline border, after scrolling 24 px.
4. **Arrow circle:** a 30 px outlined circle with ↗, in the top-right corner of clickable cards.
5. **Hero card:** an accent-filled card with 2–3 faint concentric circles in the bottom-right corner.
6. **Colour-blocked tiles:** feature tiles use the six category colours, in the style of the app's category tiles.
7. **Status pills:** a soft background, a dot and text: "12 in stock", "3 left", "Due ৳1,200".
8. **Big light numbers** are the heroes of every product visual.
9. **The "coming soon" style:**
   - a 1.5 px dashed border in `rgba(17,18,24,.18)`;
   - a fill of `rgba(255,255,255,.35)`;
   - the icon and title in `--fg-2`;
   - a small accent-soft pill badge reading "Coming soon" / "শীঘ্রই আসছে", in `--accent-soft` with `--accent-text`.
   It should look inviting, like a reserved seat, not greyed out or broken.

### Product visuals

Build the product shots as **coded HTML/CSS mockups** in the app's style, not screenshots:

- **The register:**
  - a product grid with colour tiles;
  - the "Current sale" panel with 3 lines (shirt M/Blue, panjabi L, jeans 32);
  - a total of `৳7,420`;
  - a Charge pill with ↗.
- **The owner's Overview on a phone frame:**
  - "Today's sales ৳84,250" in a hero card with concentric circles;
  - a target-ticks bar ("70% of ৳1,20,000");
  - two status pills.
- **The variant matrix:** sizes S–XXL against 3 colours, with stock numbers and one "Sold out" pill.
- **A transfer card:** "Dhanmondi → Mirpur, 24 items, In transit".

Use invented, clearly generic sample data:

- generic product names;
- shop names like "Sample Fashion";
- round taka amounts.

Never use a real shop's name or data. Make the mockups `aria-hidden` and add a short text alternative next to them. Later, Omer may swap in real screenshots from the demo business. Keep each mockup in its own component, so the swap is easy.

### Layout and motion

- Content max width is 1200 px. Section padding is 120 px vertical on desktop and 72 px on mobile.
- The page background uses `--bg-image` across the full page. Sections float on it as glass cards (`--surface`, a 1 px white border and `--shadow`). Do not use `backdrop-filter` blur: it is heavy on cheap PCs and phones.
- **Motion:**
  - elements fade and rise 12 px when they scroll into view (IntersectionObserver, 400 ms, ease-out, a 60 ms stagger);
  - in the hero, the register total counts up once;
  - no parallax, no autoplay video, no carousels;
  - respect `prefers-reduced-motion`.
- **Mobile first.** Check at 375, 768, 1366 and 1920 px. Tap targets are at least 44 px.

## 5. Landing page sections (in this order)

Copy is drafted below in English and Bangla. Omer will review the Bangla.

- Keep all copy in `content/en.ts` and `content/bn.ts`.
- No text is hard-coded in components.
- The Bangla is natural shop-owner Bangla, not a word-for-word translation.
- Product and button names stay in English inside Bangla text where the app shows them in English (Overview, Charge).

### 5.1 Hero

- **EN headline:** "Your whole shop. One screen."
- **EN sub:** "Aximest One is the point of sale and back office made in Bangladesh for Bangladeshi shops. Sell at the counter, keep every item in stock across your outlets, and see today's profit from your phone."
- **BN headline:** "পুরো দোকান, এক স্ক্রিনে।"
- **BN sub:** "Aximest One — বাংলাদেশে তৈরি, বাংলাদেশের দোকানের জন্য POS আর হিসাবের সফটওয়্যার। কাউন্টারে বিক্রি, সব আউটলেটের স্টক, আর ফোনেই আজকের লাভ।"
- **Buttons:**
  - primary **"Book a free demo" / "ফ্রি ডেমো দেখুন"**, which opens WhatsApp with a prefilled message;
  - secondary **"See features" / "কী কী আছে দেখুন"**, which scrolls to Features.
- **Visual:** the register mockup, with the phone Overview mockup overlapping its lower-right corner.

### 5.2 Fact strip (true facts only)

Four pills in a row:

| English | Bangla |
|---|---|
| Made in Bangladesh | বাংলাদেশে তৈরি |
| Bangla & English | বাংলা ও ইংরেজি |
| Cash · bKash · Nagad · Card | ক্যাশ · বিকাশ · নগদ · কার্ড |
| Runs on your PC's browser | আপনার পিসির ব্রাউজারেই চলে |

### 5.3 The problem

- **EN:** "Khata, calculator and guesswork?"
  - Three short cards: stock you can't trust; dues you forget; profit you only learn at month end.
- **BN:** "খাতা, ক্যালকুলেটর আর আন্দাজ?"
  - স্টকের হিসাব মেলে না; বাকি মনে থাকে না; লাভ জানেন মাস শেষে।

### 5.4 Features (anchor `#features`)

Six colour-blocked tiles, one category colour each. Each tile has an icon (lucide), a title, two lines of text and a small mockup or number.

1. **Fast counter sales** (lime): "Scan, pick the size, take cash, bKash, Nagad or card, and print the receipt. Cashiers learn it in minutes."
2. **Stock across outlets** (sky): "Every shop and warehouse, every size and colour. Transfers by scan, counts and a history for every change."
3. **Dues and suppliers** (lavender): "Customer বাকি, payments, reminders and store credit. Supplier bills, payments and statements."
4. **Owner's Overview** (rose): "Today's sales, profit, dues and what's running low, on your phone."
5. **Labels, offers and Excel import** (butter): "Bring products in from Excel, print barcode labels, run buy-X-get-Y and bundle offers."
6. **Your staff, under control** (mint): "Owner, manager and cashier roles. Cashier PINs only on your counter PCs. Discounts above the limit need a manager. Sensitive actions are logged."

Write the Bangla for each in the same spirit. For example, tile 1: "দ্রুত বিক্রি — স্ক্যান করুন, সাইজ বাছুন, ক্যাশ-বিকাশ-নগদ-কার্ডে টাকা নিন, রসিদ প্রিন্ট করুন। ক্যাশিয়ার কয়েক মিনিটেই শিখে নেন।"

### 5.5 Built for clothing shops

- A split section: the variant-matrix mockup on one side, a checklist on the other, and a link to `/clothing`.
- **Checklist:**
  - sizes and colours;
  - exchanges in one step;
  - seasonal products archived, not deleted;
  - labels with size and price;
  - Shopify import.
- **BN title:** "কাপড়ের দোকানের জন্যই বানানো"

### 5.5b For every kind of shop (anchor `#shops`)

- **Title:** "One system for every kind of shop" / "সব ধরনের দোকানের জন্য একটাই সফটওয়্যার".
- **A grid of tiles**, one per shop type from `site.config.ts`. Each tile has a lucide icon, a name, a one-line description and a status.
  - **Ready** tiles use the solid category colours. Their badge is "Ready" / "চালু আছে", and clicking one goes to the demo button.
  - **Soon** tiles are muted, with a dashed border and the "Coming soon" / "শীঘ্রই আসছে" badge. Their button is **"Get early access" / "আগে পেতে যোগাযোগ করুন"**, which opens WhatsApp with a prefilled message naming the shop type, for example "I run a restaurant and want early access to Aximest One."
- **The last tile:** "Don't see your shop? Talk to us" / "আপনার দোকানের ধরন নেই? কথা বলুন".
- **Order:** ready types first, then soon types.

### 5.5c What's coming (a slim row, before Pricing)

- **Title:** "Coming soon to Aximest One" / "শীঘ্রই আসছে".
- One pill per feature from the coming-soon list: offline selling, SMS and WhatsApp receipts, the AI assistant, online payment and NBR EFD. Each pill has an icon and the badge.
- **One line under the row:** "Every shop on Aximest One gets these as they arrive. No new software to buy." / "এগুলো এলে Aximest One-এর সব দোকান পাবে — নতুন কিছু কিনতে হবে না।"

### 5.6 Testimonials slot (hidden by default)

- A component that renders only when `content/*.ts` has at least one testimonial entry with `permission: true`.
- It starts empty. Do not write sample quotes.

### 5.7 How you start (3 steps)

1. "Talk to us on WhatsApp" / "WhatsApp-এ কথা বলুন".
2. "We set up your shop with you: products from your Excel, your outlets, your staff" / "আপনার Excel থেকে পণ্য, আউটলেট আর স্টাফ — আমরা সাথে থেকে সেটআপ করে দিই".
3. "Start selling" / "বিক্রি শুরু করুন".

When `signupLive` is true (see §6), the steps change to: sign up → the setup wizard → start selling.

### 5.8 Pricing preview (anchor `#pricing`)

- Two plan cards, **Starter** and **Growth**, plus a "Bigger brand? Talk to us" strip.
- Names, prices, limits and the trial length come from `site.config.ts`.
- **Prices are not decided yet.** When a price is `null`, the card shows **"Ask us" / "দাম জানতে যোগাযোগ করুন"** with the demo button. Do not invent prices or plan limits.
- When `trialDays` is set, show "{n}-day free trial" / "{n} দিন ফ্রি ট্রায়াল"; when it is null, hide the line.

### 5.9 FAQ (anchor `#faq`)

An accordion. Use native `<details>`, so it works without JS.

| Question | Answer |
|---|---|
| Does it work without internet? | It needs internet today; a phone hotspot works as a backup. Offline selling is coming soon. |
| What hardware do I need? | The Windows PC you have with Chrome, a USB barcode scanner, an 80 mm receipt printer (auto-cut recommended), and a label printer if you print barcodes. |
| Can I use it on my phone? | Yes. Owners and managers use the back office on a phone. The counter runs on a PC. |
| Is it in Bangla? | Yes. Every user can choose Bangla or English. |
| Is my data safe? | Each shop's data is kept separate, on cloud servers in Mumbai, with daily backups. Cashiers can only sign in on PCs you register. |
| Can I bring my products from Excel? | Yes. Products and opening stock import from Excel or CSV, and we help with the first import. |
| Do you take bKash payments for me? | You take the payment as usual. Aximest One records bKash, Nagad and card payments with their TrxID or card digits, so the day's money adds up. |
| Which shops is it for? | Ready today for clothing, footwear, bags and accessories, and gift shops. Restaurants, grocery, pharmacies, cosmetics, bakeries and wholesale are coming soon. Ask us for early access. (Build this answer from the `shopTypes` list, so it stays true when a status changes.) |

Write the Bangla versions too.

### 5.10 Final CTA (the dark band)

- **EN:** "See it with your own products." Then the Book a free demo button and the WhatsApp number in text.
- **BN:** "নিজের পণ্য দিয়েই দেখে নিন।"

## 6. Technical requirements

- **Stack:**
  - Next.js (latest, App Router) with `output: "export"`: a fully static site, no server, no database;
  - TypeScript strict;
  - Tailwind CSS v4;
  - lucide-react icons.
- No other UI library, no animation library, no carousel or slider library.
- **One config file**, `site.config.ts`:

```ts
export const site = {
  url: "https://aximestone.com",
  appUrl: "https://app.aximestone.com",
  signInPath: "/login",
  signupLive: false,            // true → CTAs become "Start free trial" → appUrl + "/signup"
  whatsapp: "8801XXXXXXXXX",    // Omer fills in; used for wa.me links
  whatsappMessage: { en: "Hi, I'd like a demo of Aximest One.", bn: "আসসালামু আলাইকুম, Aximest One-এর ডেমো দেখতে চাই।" },
  phone: "+880 1XXX-XXXXXX",
  email: "hello@aximestone.com",  // Omer confirms
  address: { en: "", bn: "" },
  facebook: "",
  trialDays: null as number | null,
  plans: [
    { id: "starter", name: "Starter", priceBDT: null as number | null, period: "month", points: { en: [], bn: [] } },
    { id: "growth",  name: "Growth",  priceBDT: null as number | null, period: "month", points: { en: [], bn: [] } },
  ],
  legal: { terms: "", privacy: "" },  // empty → links hidden
  // "ready" = available today; "soon" = shown with the Coming soon badge + early access.
  // Omer flips one word when a module ships.
  shopTypes: [
    { id: "clothing",    status: "ready", name: { en: "Clothing & fashion",    bn: "কাপড় ও ফ্যাশন" } },
    { id: "footwear",    status: "ready", name: { en: "Footwear",              bn: "জুতা" } },
    { id: "accessories", status: "ready", name: { en: "Bags & accessories",    bn: "ব্যাগ ও এক্সেসরিজ" } },
    { id: "gifts",       status: "ready", name: { en: "Gift & lifestyle",      bn: "গিফট ও লাইফস্টাইল" } },
    { id: "restaurant",  status: "soon",  name: { en: "Restaurants & cafés",   bn: "রেস্টুরেন্ট ও ক্যাফে" } },
    { id: "grocery",     status: "soon",  name: { en: "Grocery & superstores", bn: "মুদি ও সুপারশপ" } },
    { id: "pharmacy",    status: "soon",  name: { en: "Pharmacies",            bn: "ফার্মেসি" } },
    { id: "cosmetics",   status: "soon",  name: { en: "Cosmetics & beauty",    bn: "কসমেটিকস" } },
    { id: "bakery",      status: "soon",  name: { en: "Bakery & sweets",       bn: "বেকারি ও মিষ্টি" } },
    { id: "wholesale",   status: "soon",  name: { en: "Wholesale",             bn: "পাইকারি" } },
  ],
  features: [
    { id: "offline",  status: "soon", name: { en: "Offline selling",           bn: "ইন্টারনেট ছাড়াই বিক্রি" } },
    { id: "receipts", status: "soon", name: { en: "SMS & WhatsApp receipts",   bn: "SMS ও WhatsApp রসিদ" } },
    { id: "ai",       status: "soon", name: { en: "AI assistant",              bn: "AI সহকারী" } },
    { id: "payment",  status: "soon", name: { en: "Online payment",            bn: "অনলাইনে পেমেন্ট" } },
    { id: "efd",      status: "soon", name: { en: "NBR EFD integration",       bn: "NBR EFD সংযোগ" } },
  ],
};
```

- **i18n:** an `[locale]`-free setup is fine. Use the `/` routes for English and the `/bn` routes for Bangla, with shared components and `content/en.ts` and `content/bn.ts`.
  - Set `<html lang>` per page.
  - The language switch keeps the current page.
- **SEO:**
  - a title and description per page and language;
  - `alternates` and hreflang (en, bn, x-default);
  - canonical URLs;
  - `sitemap.xml` and `robots.txt`;
  - Open Graph and Twitter cards with a 1200×630 OG image built from the brand (logo, headline and accent);
  - JSON-LD `Organization` (Aximest) and `SoftwareApplication` (Aximest One, applicationCategory BusinessApplication, operatingSystem "Web"), **with no ratings or reviews**.
- **Performance:**
  - Lighthouse mobile 95+ for Performance, Accessibility, Best Practices and SEO;
  - no layout shift;
  - fonts through `next/font`;
  - images as WebP or SVG;
  - total JavaScript on the landing page under 80 KB gzipped.
- **Analytics:** none by default. If Omer asks later, use a cookieless one (for example Cloudflare Web Analytics), so no cookie banner is needed.
- **No forms that collect personal data** in this version. Contact is through WhatsApp, phone and email links.
- **Favicon and app icons** come from `brand/icon-192.png`, `brand/icon-512.png` and `brand/aximest-symbol-black.svg`.
- **Deploy:** the static `out/` folder goes to Netlify or Cloudflare Pages, connected to the GitHub repo, with a preview for every PR.
  - When you connect the domain, **only change the records for `aximestone.com` (the root) and `www`.**
  - **Never change or delete the `app` record** (`app.aximestone.com`). That is the live POS that shops use.
  - Write the DNS steps in the README for Omer, but don't do them yourself.

## 7. How to work

1. **Plan first.** Show the file structure, the component list, and one screenshot-free description of each section. Wait for Omer's OK.
2. Build in small commits on a branch. Open a PR against `main`. Don't merge it; Omer merges.
3. Before saying done:
   - `npm run build` passes;
   - `npm run lint` and `tsc --noEmit` pass;
   - you take screenshots of `/` and `/bn` at 375 and 1366 px, and check every section and the language switch;
   - Lighthouse mobile on the built site, with the scores in the report.
4. **Report, short:**
   - what was built;
   - the screenshots;
   - the Lighthouse scores;
   - every placeholder Omer must fill in `site.config.ts`;
   - every Bangla line you were unsure about.

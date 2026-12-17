// All English copy (v2). Module and industry names and one-liners live in site.config.ts.
// Rules: early modules/industries are never presented as available today, and the only
// wording for them is "Early access". No invented numbers, testimonials, logos or ratings.
// bn.ts must have exactly the same shape (enforced by the Content type).

export type Testimonial = { quote: string; name: string; shop: string; permission: boolean };

const en = {
  meta: {
    home: {
      title: "Aximest One: run your entire business from one place",
      description:
        "Sales, stock, accounts, customers and staff across every branch, on one platform. Know your profit live, from anywhere.",
    },
    platform: {
      title: "The platform | Aximest One",
      description: "Point of sale, inventory, multi-outlet, accounts, CRM, staff and more, in one login.",
    },
    industries: {
      title: "Industries | Aximest One",
      description: "Aximest One for fashion, footwear, bags and gift businesses, with early access for more industries.",
    },
    pricing: {
      title: "Pricing | Aximest One",
      description: "Aximest One plans. Ask us for the price for your business.",
    },
    contact: {
      title: "Contact | Aximest One",
      description: "Talk to the Aximest One team on WhatsApp, by phone or by email.",
    },
    clothing: { title: "Fashion & apparel | Aximest One", description: "This page has moved to Industries." },
    notFound: { title: "Page not found | Aximest One", description: "This page does not exist." },
  },
  a11y: {
    skip: "Skip to content",
    menu: "Menu",
    mainNav: "Main",
    switchTo: "বাংলায় দেখুন",
    mockupNote: "Illustration with sample data.",
  },
  nav: { platform: "Platform", industries: "Industries", pricing: "Pricing", contact: "Contact", signIn: "Sign in" },
  groups: {
    sell: { name: "Sell", line: "Checkout, offers and labels" },
    stock: { name: "Stock", line: "Inventory, outlets and suppliers" },
    money: { name: "Money", line: "Accounts, profit and reports" },
    people: { name: "People", line: "Customers and staff" },
    grow: { name: "Grow", line: "Online selling and marketing" },
    ai: { name: "AI", line: "Answers and content, by AI" },
  } as Record<string, { name: string; line: string }>,
  cta: {
    demo: "Book a free demo",
    trial: "Start free trial",
    explore: "Explore the platform",
    joinEarly: "Join early access",
    seePlatform: "See the whole platform",
    seeIndustries: "See all industries",
    compare: "Compare plans",
    learnMore: "Learn more",
  },
  tag: { early: "Early access", ready: "Ready" },
  earlyMessage: "Hi, I'd like to join early access for {name} on Aximest One.",
  industryMessage: "Hi, my business type is {name}. I'd like early access to Aximest One.",

  hero: {
    announcement: "Early access: Social Autopilot, posts that write themselves",
    titleA: "Run your ",
    titleGrad: "entire business",
    titleB: " from one place.",
    sub: "Sales, stock, accounts, customers and staff, every branch, one beautiful platform. Know your profit live, from anywhere.",
    small: ["Setup with our team", "English & বাংলা", "Phone, tablet or PC"],
    floats: {
      sale: "Sale complete",
      low: "3 left · reorder?",
      due: "Due received",
      ai: "AI: today's best seller is the Cotton Panjabi.",
    },
    mockAlt:
      "The Aximest One Overview in a browser: today's sales of ৳84,250, a weekly sales chart, sales by outlet and low-stock items.",
  },
  stats: {
    label: "Aximest One in numbers",
    modules: "modules",
    modulesNote: "including {n} in early access",
    login: "login",
    languages: "languages",
    installs: "installs",
  },
  apps: {
    eyebrow: "The platform",
    title: "One platform. Every part of your business.",
    sub: "Pick up what you need today. Everything works together, with one login.",
  },
  chaos: {
    eyebrow: "Replace the chaos",
    title: "Six tools, one platform.",
    sub: "Stop copying numbers between notebooks, spreadsheets and chats. Everything lands in one place, and adds up.",
    chips: ["Khata", "Excel sheets", "A separate POS", "Facebook page", "WhatsApp groups", "Accountant's notebook"],
    card: "Every sale, item, taka and customer, in one login.",
  },
  tabs: {
    eyebrow: "How it works",
    title: "Everything your business does, in one flow.",
    items: {
      sell: {
        label: "Sell",
        title: "A checkout your team learns fast.",
        points: [
          "Scan, pick the size, take cash, bKash, Nagad or card, and split a payment",
          "Hold and recall sales, returns, exchanges and store credit",
          "Offers apply themselves; discounts above the limit need a manager's PIN",
        ],
      },
      stock: {
        label: "Stock",
        title: "Know what you have, everywhere.",
        points: [
          "Every size and colour, in every outlet and warehouse",
          "Transfers between branches: send, then receive by scan",
          "Counts, write-offs and a history for every change",
        ],
      },
      money: {
        label: "Money",
        title: "Profit you can see today, not at month end.",
        points: [
          "Cash boxes, banks and wallets, and money moved between them",
          "Expenses, supplier bills and profit & loss",
          "Reports for sales, dues and stock, exported to Excel",
        ],
      },
      customers: {
        label: "Customers",
        title: "Every customer, every due, remembered.",
        points: [
          "Customer profiles with dues (বাকি), payments and store credit",
          "Reminders for what's owed, so nothing slips",
          "Roles and PINs for your staff, with salaries and advances",
        ],
      },
      grow: {
        label: "Grow",
        title: "Sell beyond the counter.",
        points: [
          "Bring your Shopify products in today",
          "Online Store, synced with your stock",
          "SMS & WhatsApp receipts, reminders and campaigns",
        ],
        pointModules: ["shopify", "store", "messaging"],
      },
      ai: {
        label: "AI",
        title: "Ask your business a question.",
        points: [
          "AI Business Assistant answers from your own numbers",
          "Ask in English or Bangla",
          "AI Content Studio writes captions and product descriptions",
        ],
        pointModules: ["assistant", "assistant", "studio"],
      },
    } as Record<string, { label: string; title: string; points: string[]; pointModules?: string[] }>,
  },
  bento: {
    eyebrow: "Built for the real day",
    title: "The details that save your day.",
    tiles: {
      profit: { title: "Your live profit, on your phone", text: "Today's sales, profit and dues, from anywhere." },
      sizes: { title: "Every size and colour", text: "One product, every variant, with its own stock." },
      transfers: { title: "Transfers between branches", text: "Send from one outlet, receive by scan at the other." },
      dues: { title: "Dues you never forget", text: "Every customer's বাকি, with reminders in the app.", early: "Automatic SMS & WhatsApp reminders" },
      staff: { title: "Staff under control", text: "Roles, cashier PINs and an audit trail of sensitive actions." },
      offers: { title: "Offers that apply themselves", text: "Percent off, buy X get Y, bundles and gifts." },
      excel: { title: "Excel import, with our help", text: "Bring products and opening stock in from Excel or CSV." },
      labels: { title: "Barcode labels", text: "Print a label with size and price for every item." },
    },
  },
  ai: {
    eyebrow: "AI, inside",
    titleA: "Your business, with an ",
    titleGrad: "AI team",
    titleB: " inside.",
    sub: "These modules are in early access. Join now and shape them with us.",
  },
  industries: {
    eyebrow: "Industries",
    title: "Built for how you sell.",
    sub: "Ready today for retail that sells barcoded items in sizes and colours. More industries in early access.",
  },
  trust: {
    eyebrow: "Trust & security",
    title: "Your business, under lock and key.",
    items: [
      { title: "Roles and permissions", text: "Owner, manager, cashier and online staff each see only what they should." },
      { title: "Counter-only PINs", text: "Cashiers sign in with a PIN, only on the counters you register." },
      { title: "Audit trail", text: "Voids, discounts, price changes, stock edits and refunds are logged." },
      { title: "Your data, kept separate", text: "Each business's data is kept apart from every other." },
      { title: "Daily backups", text: "Your data is backed up every day." },
      { title: "Open it anywhere", text: "It runs in the cloud: check your business from wherever you are." },
    ],
  },
  start: {
    eyebrow: "Getting started",
    title: "Up and running, with our team.",
    steps: [
      { title: "Book a demo", text: "Talk to us on WhatsApp. We show you Aximest One with your kind of products." },
      { title: "We set it up with you", text: "Products from your Excel, your outlets and your staff." },
      { title: "Start selling", text: "Your team sells; you watch the numbers live." },
    ],
    stepsSignup: [
      { title: "Sign up", text: "Create your business account." },
      { title: "Set up with the wizard", text: "Products, outlets and staff, step by step." },
      { title: "Start selling", text: "Your team sells; you watch the numbers live." },
    ],
    photoAlt: "A shop owner setting up products on a laptop.",
  },
  testimonials: {
    title: "From businesses using Aximest One",
    // Add real quotes only, with the business's permission (permission: true).
    items: [] as Testimonial[],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Plans that grow with you.",
    sub: "Prices are in taka, per month.",
    ask: "Ask us",
    askNote: "Prices are being finalised. Ask us for the price for your business.",
    per: { month: "/month" } as Record<string, string>,
    trial: "{n}-day free trial",
    bigger: { title: "Many branches or a brand?", text: "Talk to us about a plan for you." },
  },
  pricingPage: {
    titleA: "Simple plans for ",
    titleGrad: "growing businesses",
    titleB: ".",
    sub: "Setup is done with our team.",
    tableTitle: "Compare plans",
    included: "Included",
    notIncluded: "Not included",
    modulesTitle: "Everything on the platform",
    modulesNote: "Which modules come with each plan is being finalised. Ask us and we'll put together the right plan for you.",
    faqTitle: "Billing questions",
    faq: {
      priceQ: "How much does it cost?",
      priceAskA: "Ask us on WhatsApp and we'll tell you the price for your business.",
      priceSetA: "See the plans above. Prices are per month, in taka.",
      trialQ: "Is there a free trial?",
      trialSetA: "Yes. You get a {n}-day free trial.",
      trialEarlyA: "Self signup with a free trial is in early access. Today, book a free demo and we'll show you Aximest One with your own products.",
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions owners ask.",
    items: [
      {
        q: "Does it work offline?",
        a: "Offline Mode is in early access; today it runs online, and a phone hotspot works as a backup.",
      },
      {
        q: "What hardware do I need?",
        a: "The Windows PC you have with Chrome, a USB barcode scanner, an 80 mm receipt printer (auto-cut recommended), and a label printer if you print barcodes.",
      },
      {
        q: "Can I use it on my phone?",
        a: "Yes. Owners and managers use the back office on a phone. The counter runs on a PC.",
      },
      { q: "Which languages does it speak?", a: "English and Bangla. Every user can choose." },
      {
        q: "Is my data safe?",
        a: "Each business's data is kept separate, on cloud servers in Mumbai, with daily backups. Cashiers can only sign in on PCs you register.",
      },
      {
        q: "Can I bring my products from Excel?",
        a: "Yes. Products and opening stock import from Excel or CSV, and we help with the first import.",
      },
      {
        q: "Do you take bKash payments for me?",
        a: "You take the payment as usual. Aximest One records bKash, Nagad and card payments with their TrxID or card digits, so the day's money adds up.",
      },
      {
        q: "Can I use it outside Bangladesh?",
        a: "Talk to us: we're onboarding businesses abroad with our team.",
      },
    ],
    industriesQ: "Which businesses is it for?",
    industriesLive: "Ready today for {list}.",
    industriesEarly: "In early access: {list}. Join early access and we'll be in touch.",
  },
  final: {
    title: "Ready to run everything from one place?",
    whatsapp: "WhatsApp",
  },
  footer: {
    line: "The all-in-one business platform.",
    platform: "Platform",
    industries: "Industries",
    company: "Company",
    contact: "Contact",
    home: "Home",
    updatesTitle: "Get product updates",
    updatesText: "New modules and early access news, on WhatsApp.",
    updatesMessage: "Hi, please send me Aximest One product updates.",
    terms: "Terms",
    privacy: "Privacy",
    copyright: "© Aximest",
  },
  contactPage: {
    title: "Talk to us",
    sub: "The quickest way is WhatsApp. We'll set up a demo with your own products.",
    whatsapp: "WhatsApp",
    phone: "Phone",
    email: "Email",
    address: "Office",
    map: "Open in Google Maps",
    facebook: "Facebook",
  },
  platformPage: {
    eyebrow: "The platform",
    titleA: "Every module your business needs, ",
    titleGrad: "one login",
    titleB: ".",
    sub: "Start with what you need. Add the rest as you grow. It all shares the same products, customers and numbers.",
    cashierAlt: "A salesman at a shop counter.",
    warehouseAlt: "Workers in a warehouse aisle.",
  },
  industriesPage: {
    eyebrow: "Industries",
    titleA: "Built for ",
    titleGrad: "how you sell",
    titleB: ".",
    sub: "Ready today for fashion, footwear, bags and gifts. More industries are in early access.",
    livePoints: {
      fashion: ["Sizes and colours for every product", "Exchanges at the counter", "Seasonal products archived, not deleted", "Labels with size and price"],
      footwear: ["Every size of every pair", "Barcode labels and scanning", "Transfers between branches"],
      bags: ["Barcoded stock across outlets", "Bundles and gift offers", "Supplier bills and purchase orders"],
      gifts: ["Many small items, by barcode", "Buy X get Y and gift offers", "Shopify products imported"],
    } as Record<string, string[]>,
    earlyText: "Join early access and tell us how your business sells.",
  },
  redirect: { text: "This page has moved.", link: "Go to Fashion & apparel" },
  notFound: {
    title: "This page doesn't exist.",
    text: "The link may be old, or the address mistyped.",
    home: "Go to the home page",
  },
  mock: {
    shop: "Sample Fashion",
    url: "app.aximestone.com",
    nav: ["Overview", "Sell", "Stock", "Money", "People"],
    dash: {
      title: "Overview",
      todaySales: "Today's sales",
      profit: "Profit",
      dues: "Dues",
      orders: "Orders",
      chart: "Sales this week",
      days: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
      outlets: "By outlet",
      outletNames: ["Dhanmondi", "Mirpur", "Uttara"],
      low: "Running low",
      lowItems: [
        { name: "Cotton shirt · M", left: "3 left" },
        { name: "Denim jeans · 32", left: "2 left" },
      ],
    },
    register: {
      search: "Scan or search",
      products: [
        { name: "Cotton shirt", price: 1650 },
        { name: "Panjabi", price: 3250 },
        { name: "Denim jeans", price: 2520 },
        { name: "Polo tee", price: 950 },
        { name: "Kurti", price: 1800 },
        { name: "Chino pants", price: 2200 },
      ],
      current: "Current sale",
      lines: [
        { name: "Cotton shirt", variant: "M · Blue", price: 1650 },
        { name: "Panjabi", variant: "L", price: 3250 },
        { name: "Denim jeans", variant: "32", price: 2520 },
      ],
      total: "Total",
      charge: "Charge",
    },
    phone: {
      title: "Overview",
      todaySales: "Today's sales",
      target: "70% of ৳1,20,000",
      pills: ["3 left", "Due ৳1,200"],
    },
    customers: {
      title: "Customers",
      due: "Due",
      list: [
        { name: "Rahim Traders", due: 12000 },
        { name: "Nusrat J.", due: 3400 },
        { name: "Karim & Sons", due: 1200 },
      ],
      remind: "Remind",
    },
    matrix: { product: "Cotton shirt", size: "Size", colours: ["Blue", "White", "Black"], soldOut: "Sold out" },
    transfer: { title: "Transfer", route: "Dhanmondi → Mirpur", items: "24 items", status: "In transit" },
    chat: {
      title: "AI Business Assistant",
      q: "How much profit did Dhanmondi make this week?",
      a: "Dhanmondi made ৳1,48,200 profit this week, ৳16,300 more than last week. Panjabis sold best.",
      placeholder: "Ask anything…",
    },
    social: {
      page: "Sample Fashion",
      time: "Scheduled · Fri 7:00 PM",
      caption: "New Eid panjabi collection ✨ Sizes M to XXL, in store and online.",
      actions: ["Like", "Comment", "Share"],
      by: "Written by AI",
    },
    studio: {
      title: "AI Content Studio",
      trends: ["Rainy day", "Weekend sale", "Eid"],
      caption: "Rain outside, colour inside: new cotton kurtis are in. 🌧️",
      button: "Generate",
    },
    store: {
      product: "Cotton Panjabi",
      price: 3250,
      sizes: ["M", "L", "XL"],
      stock: "14 in stock · synced",
      add: "Add to cart",
    },
    chaosCard: "Aximest One",
  },
};

export type Content = typeof en;
export default en;

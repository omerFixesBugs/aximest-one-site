// All English copy (v3). Module and industry names and one-liners live in site.config.ts.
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
    how: { title: "How it works | Aximest One", description: "From a private demo to your first day of selling, with our team. What you need, and how setup works." },
    security: { title: "Security | Aximest One", description: "Roles, PINs on registered counters, an audit trail, separate data and daily backups." },
    notFound: { title: "Page not found | Aximest One", description: "This page does not exist." },
  },
  a11y: {
    skip: "Skip to content",
    menu: "Menu",
    mainNav: "Main",
    switchTo: "বাংলায় দেখুন",
    mockupNote: "Illustration with sample data.",
    filter: "Filter modules by department",
    openMenu: "Platform menu",
  },
  nav: { platform: "Platform", industries: "Industries", pricing: "Pricing", contact: "Contact", signIn: "Sign in", howItWorks: "How it works", security: "Security" },
  mega: {
    overview: "Platform overview",
    all: "All {n} modules",
    featEyebrow: "Private demo",
    featTitle: "See Aximest One in 2 minutes",
    featText: "We show you the whole platform with your kind of products.",
  },
  groups: {
    sell: { name: "Sell", line: "Checkout, offers and labels" },
    stock: { name: "Stock", line: "Inventory, outlets and suppliers" },
    money: { name: "Money", line: "Accounts, profit and reports" },
    people: { name: "People", line: "Customers and staff" },
    grow: { name: "Grow", line: "Online selling and marketing" },
    ai: { name: "AI", line: "Answers and content, by AI" },
  } as Record<string, { name: string; line: string }>,
  cta: {
    demo: "Book a private demo",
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
    eyebrow: "Aximest One · Business operating system",
    title: "The operating system for your entire business.",
    sub: "Sales, stock, accounts, customers and staff, every branch, one beautiful platform. Know your profit live, from anywhere.",
    floats: { sale: "Sale complete", low: "3 left", lowItem: "Cotton shirt · M", due: "Due received" },
    shotAlt:
      "The Aximest One Overview in dark mode: sales today ৳5,150, profit for the day ৳2,990.70, sales over the last 7 days, how the money came in, top products and items running low.",
  },
  cred: {
    label: "Aximest One at a glance",
    modules: "modules",
    early: "including {n} in early access",
    login: "One login",
    langs: "English & বাংলা",
    cloud: "100% cloud",
  },
  directory: {
    eyebrow: "All modules",
    title: "Everything you need. Nothing you don't.",
    sub: "Pick up what you need today. Everything works together, with one login.",
    all: "All",
  },
  chaos: {
    eyebrow: "Replace the chaos",
    title: "Six tools, one platform.",
    sub: "Stop copying numbers between notebooks, spreadsheets and chats. Everything lands in one place, and adds up.",
    chips: ["Khata", "Excel sheets", "A separate POS", "Facebook page", "WhatsApp groups", "Accountant's notebook"],
    card: "Every sale, item, taka and customer, in one login.",
  },
  story: {
    eyebrow: "The platform",
    title: "One system. Every department.",
    explore: "Explore {name}",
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
      people: {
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
      profit: { title: "Live profit, on your phone", text: "Today's sales, profit and dues, from anywhere." },
      sizes: { title: "Every size and colour", text: "One product, every variant, with its own stock." },
      payments: { title: "Split payments", text: "Cash, bKash, Nagad and card, in one sale." },
      transfers: { title: "Transfers between branches", text: "Send from one outlet, receive by scan at the other." },
      audit: { title: "An audit trail", text: "Voids, discounts, price changes and refunds, logged with who and when." },
      offers: { title: "Offers that apply themselves", text: "Percent off, buy X get Y, bundles and gifts." },
      excel: { title: "Excel import, with our help", text: "Bring products and opening stock in from Excel or CSV." },
      labels: { title: "Barcode labels", text: "Name, size or colour and price, on a label printer or an A4 sheet." },
    },
  },
  ai: {
    eyebrow: "AI, inside",
    title: "Your business, with an AI team inside.",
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
      { title: "Your data, separate and backed up", text: "Each business's data is kept apart from every other, and backed up every day." },
    ],
    more: "How we keep it safe",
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
    more: "How it works",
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
    title: "Run everything from one place.",
    whatsapp: "Talk on WhatsApp",
    note: "Private onboarding with our team",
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
    title: "Every department of your business, on one platform.",
    sub: "Start with what you need. Add the rest as you grow. It all shares the same products, customers and numbers.",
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
  dept: {
    modules: "{n} modules",
    solvesTitle: "What it solves",
    detailTitle: "In detail",
    stepsTitle: "How it works",
    modulesTitle: "Modules in {name}",
    relatedTitle: "Works together with",
    items: {
      sell: {
        solves:
          "A slow counter loses sales, and a till that doesn't add up loses money. Sell is the checkout your team learns in a day: every item by barcode, every payment method, and a cash count that closes the day cleanly.",
        features: [
          { title: "Scan, tap, sold", text: "Scan a barcode or search, then pick the size or colour in one tap. Sell by weight or length too, and use keyboard shortcuts for speed." },
          { title: "Every way to pay", text: "Cash with change, bKash, Nagad and card, recorded with the TrxID or the last 4 digits. Split one sale across methods, or leave a due on the customer's account." },
          { title: "Hold, return, exchange", text: "Hold a sale and recall it later. Returns, exchanges, refunds and store credit, right at the counter." },
          { title: "Discounts under control", text: "Line and whole-sale discounts. Above the cashier's limit, a manager approves with a PIN." },
          { title: "Offers that apply themselves", text: "Percent off, buy X get Y, bundles and free gifts, applied automatically at checkout." },
          { title: "Shifts and the Z-report", text: "Open the shift, pay in and pay out, then close with a cash count and a Z-report. The owner can correct a closed shift." },
          { title: "Receipts and barcode labels", text: "80 mm receipts with your logo, VAT BIN and footer. Labels with name, size or colour and price, on a label printer or an A4 sheet." },
          { title: "Offline Mode", text: "Keep selling when the internet drops; everything syncs when it's back." },
        ],
        steps: [
          { title: "Scan or search", text: "Add items by barcode or by name, with the size or colour in one tap." },
          { title: "Take the payment", text: "Any method, or several at once. Dues go to the customer's account." },
          { title: "Close the shift", text: "Count the cash and print the Z-report. The day adds up." },
        ],
      },
      stock: {
        solves:
          "When stock lives in notebooks, you find out it's gone when a customer asks for it. Stock keeps every size and colour, in every outlet and warehouse, live, with a history for every change.",
        features: [
          { title: "Every size and colour", text: "Products with sizes and colours, two-level categories and photos. Every variant has its own stock and barcode." },
          { title: "Stock in every outlet", text: "On hand, reserved, available and in transit, per outlet and warehouse." },
          { title: "Transfers by scan", text: "Send stock to another branch and receive it by scan. Outlets can request stock, and you can distribute it." },
          { title: "Know what's running low", text: "Low-stock warnings on the Overview, so you restock or transfer in time." },
          { title: "Counts and write-offs", text: "Stock counts, adjustments and write-offs for damaged, lost or stolen goods, each one in the item's history." },
          { title: "Purchase orders and receiving", text: "Purchase orders with advances, and goods received from suppliers with their costs." },
          { title: "Suppliers, settled", text: "Supplier bills, payments, returns and statements, so you always know what you owe." },
          { title: "Excel import, with our help", text: "Bring products and opening stock in from Excel or CSV. We help with the first import." },
        ],
        steps: [
          { title: "Import your products", text: "From Excel or CSV, with our team, sizes and colours included." },
          { title: "Set up outlets and warehouses", text: "Opening stock goes where it really is." },
          { title: "Move stock by scan", text: "Send, receive and count, and the history writes itself." },
        ],
      },
      money: {
        solves:
          "Most owners learn their profit at the end of the month, if at all. Money shows it today: what came in, how it was paid, what went out, and what's left.",
        features: [
          { title: "Today's profit, live", text: "Today's sales, profit and margin on the Overview, on your phone, wherever you are." },
          { title: "How the money came in", text: "Cash, card, bKash and what's still due, for every day and every outlet." },
          { title: "Cash boxes, banks and wallets", text: "Every money account, and money moved between them. Owners' money too." },
          { title: "Expenses with categories", text: "Record every expense in its category, so the profit is the real profit." },
          { title: "Reports that answer", text: "Sales, returns and discounts, customer dues, profit and loss, and supplier dues, by day, product, category, payment, cashier and outlet." },
          { title: "Export to Excel", text: "Every report exports to Excel, ready for your accountant." },
        ],
        steps: [
          { title: "Set up your money accounts", text: "Cash boxes, bank accounts and wallets." },
          { title: "Record as you go", text: "Sales come from the counter; add expenses and bills as they happen." },
          { title: "Read the numbers", text: "Profit, dues and reports, any day, exported to Excel." },
        ],
      },
      people: {
        solves:
          "Dues forgotten in a notebook and staff with too much access cost more than anyone notices. People keeps every customer's বাকি remembered and gives each person on your team only what they need.",
        features: [
          { title: "Dues (বাকি), remembered", text: "Every customer's dues, payments received and reminders, in their profile." },
          { title: "Store credit", text: "Refunds can become store credit that the customer spends next time." },
          { title: "Roles and permissions", text: "Owner, manager, cashier and online staff each see and do only what they should." },
          { title: "PINs on registered counters", text: "Cashiers sign in with a PIN, only on PCs you have registered as counters. Auto-lock does the rest." },
          { title: "Staff pay, done right", text: "Salaries, advances, piece pay and deductions." },
          { title: "Who sold what, and an audit trail", text: "Sales by cashier, and a log of voids, discounts above the limit, price changes, refunds and user changes." },
        ],
        steps: [
          { title: "Add your team", text: "Give each person a role and a PIN." },
          { title: "Register your counters", text: "Cashiers can only sign in on the PCs you choose." },
          { title: "Keep customers close", text: "Dues, reminders and store credit, in every customer's profile." },
        ],
      },
      grow: {
        solves:
          "Your customers are online too. Grow connects the counter to the places they shop and scroll: Shopify today, with your own online store, messaging and social posting in early access.",
        features: [] as { title: string; text: string }[],
        steps: [
          { title: "Connect Shopify", text: "Link your Shopify store to Aximest One." },
          { title: "Import its products", text: "Your Shopify products come into Aximest One." },
          { title: "Join early access for the rest", text: "Online Store, SMS & WhatsApp and Social Autopilot, shaped with you." },
        ],
      },
      ai: {
        solves:
          "You shouldn't need a report to answer a simple question, or an agency to post every day. The AI modules are in early access: they answer from your own numbers and write your content.",
        features: [] as { title: string; text: string }[],
        steps: [
          { title: "Join early access", text: "Tell us on WhatsApp which module you want." },
          { title: "Try it with our team", text: "We set it up with your business and listen." },
          { title: "Shape what ships", text: "Your feedback decides what it does next." },
        ],
      },
    } as Record<string, { solves: string; features: { title: string; text: string }[]; steps: { title: string; text: string }[] }>,
  },
  industryPage: {
    workflowsTitle: "How it works for you",
    modulesTitle: "The modules you'll use",
    earlyTitle: "Built with businesses like yours",
    earlyText: "We're building Aximest One for {name} together with owners. Join early access, tell us how you sell, and shape what ships.",
    todayTitle: "What already works for you today",
    today: [
      "Stock in every outlet and warehouse, with a history for every change",
      "Quick checkout with cash, bKash, Nagad and card, and customer dues",
      "Staff roles and PINs on registered counters",
      "Profit, reports and Excel export, on your phone",
    ],
    todayExtra: {
      restaurant: "Offers that apply themselves: percent off, bundles and free gifts",
      grocery: "Sell by weight or length at the counter",
      pharmacy: "Stock counts, write-offs and low-stock warnings",
      beauty: "Bundles, buy X get Y and free gifts, applied automatically",
      bakery: "Sell by weight at the counter",
      wholesale: "Purchase orders with advances, and supplier statements",
    } as Record<string, string>,
    others: "Other industries",
    workflows: {
      fashion: [
        { title: "Sizes and colours", text: "One product, every size and colour, each with its own stock and barcode." },
        { title: "Exchanges at the counter", text: "Returns, exchanges and store credit, without a notebook." },
        { title: "Labels with size and price", text: "Print barcode labels for a new delivery in one go." },
        { title: "Seasons, archived", text: "Last season's products are archived, not deleted, with their history kept." },
      ],
      footwear: [
        { title: "Every size of every pair", text: "Each size is its own variant, with its own stock and barcode." },
        { title: "Scan to sell", text: "A USB barcode scanner and labels make the counter fast and accurate." },
        { title: "Transfers between branches", text: "The size a customer wants is in another branch? Send it, and receive it by scan." },
        { title: "Counts that match", text: "Stock counts and write-offs keep the numbers honest." },
      ],
      bags: [
        { title: "Barcoded stock across outlets", text: "Every bag and accessory, by barcode, in every outlet." },
        { title: "Bundles and gift offers", text: "Bundles, buy X get Y and free gifts apply themselves at checkout." },
        { title: "Suppliers and purchase orders", text: "Purchase orders with advances, receiving with costs, and supplier statements." },
      ],
      gifts: [
        { title: "Many small items, by barcode", text: "Hundreds of small products, each with a label, sold in seconds." },
        { title: "Gift offers", text: "Buy X get Y and free gifts, applied automatically." },
        { title: "Shopify products imported", text: "Already selling on Shopify? Bring those products in." },
      ],
    } as Record<string, { title: string; text: string }[]>,
    modules: {
      fashion: ["pos", "inventory", "labels", "promotions", "outlets", "crm"],
      footwear: ["pos", "inventory", "labels", "outlets"],
      bags: ["inventory", "outlets", "promotions", "purchasing"],
      gifts: ["pos", "promotions", "labels", "shopify"],
    } as Record<string, string[]>,
  },
  howPage: {
    eyebrow: "How it works",
    title: "From first call to every day, with our team.",
    sub: "No software to install and no setup alone. We take you from a private demo to your first day of selling, then grow with you.",
    stages: [
      { title: "A private demo", text: "Talk to us on WhatsApp. We show you Aximest One with your kind of products, in English or Bangla.", points: ["Your products, not a sample", "Questions answered by people who set it up"] },
      { title: "Setup, with our team", text: "We set it up with you, so day one starts with your real stock.", points: ["Products and opening stock from your Excel", "Your outlets and warehouses", "Your staff, roles and PINs", "Your counters, registered"] },
      { title: "Day one", text: "Your cashiers sell at the counter. You watch the numbers live on your phone.", points: ["Scan, pay any way, print the receipt", "Close the shift with a cash count and a Z-report"] },
      { title: "Growing", text: "Add outlets, move stock between them and switch on offers as you grow.", points: ["More outlets and warehouses", "Shopify products imported", "Early-access modules as you join them"] },
    ],
    needTitle: "What you need",
    need: [
      { title: "A Windows PC with Chrome", text: "The one you have. Nothing to install." },
      { title: "A USB barcode scanner", text: "For a fast counter." },
      { title: "An 80 mm receipt printer", text: "One with auto-cut is recommended." },
      { title: "A label printer", text: "If you print barcode labels." },
      { title: "Internet", text: "A phone hotspot works as a backup." },
    ],
  },
  securityPage: {
    eyebrow: "Security",
    title: "Your business, under lock and key.",
    sub: "Control over who does what, a record of every sensitive action, and your data kept separate and backed up.",
    items: [
      { title: "Roles and permissions", text: "Owner, manager, cashier and online staff each have their own permissions, and see only what they should." },
      { title: "PINs on registered counters", text: "Cashiers sign in with a PIN, and only on PCs the owner has registered as counters." },
      { title: "Auto-lock", text: "An unattended screen locks itself." },
      { title: "Your data, kept separate", text: "Each business's data is kept apart from every other business's." },
      { title: "Daily backups", text: "Cloud hosting in Mumbai, backed up every day." },
      { title: "Manager approval", text: "Discounts above a cashier's limit need a manager's PIN." },
    ],
    auditTitle: "An audit trail of sensitive actions",
    auditText: "Every one of these is logged, with who did it and when:",
    audit: ["Voids", "Discounts above the limit", "Price changes", "Stock adjustments", "Refunds", "User changes"],
  },
  redirect: { text: "This page has moved.", link: "Go to Fashion & apparel" },
  notFound: {
    title: "This page doesn't exist.",
    text: "The link may be old, or the address mistyped.",
    home: "Go to the home page",
  },
  mock: {
    shop: "Sample Fashion",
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

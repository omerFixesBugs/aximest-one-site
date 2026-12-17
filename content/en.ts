// All English copy. Every claim here must come from BRIEF.md §2.
// bn.ts must have exactly the same shape (enforced by the Content type).

export type Testimonial = { quote: string; name: string; shop: string; permission: boolean };

const en = {
  meta: {
    home: {
      title: "Aximest One: POS and back office for Bangladeshi shops",
      description:
        "Sell at the counter, keep stock across outlets, track dues and see today's profit on your phone. Made in Bangladesh, in Bangla and English.",
    },
    pricing: {
      title: "Pricing | Aximest One",
      description: "Aximest One plans for Bangladeshi shops. Ask us for the price for your shop.",
    },
    clothing: {
      title: "Built for clothing shops | Aximest One",
      description:
        "Sizes and colours, barcode labels, exchanges at the counter and stock across outlets: Aximest One for clothing and fashion shops.",
    },
    contact: {
      title: "Contact | Aximest One",
      description: "Talk to the Aximest One team on WhatsApp, by phone or by email.",
    },
    notFound: { title: "Page not found | Aximest One", description: "This page does not exist." },
  },
  a11y: {
    skip: "Skip to content",
    menu: "Menu",
    mainNav: "Main",
    switchTo: "বাংলায় দেখুন",
    mockupNote: "Illustration with sample data.",
  },
  nav: {
    features: "Features",
    shops: "Shops",
    clothing: "Clothing shops",
    pricing: "Pricing",
    faq: "FAQ",
    signIn: "Sign in",
  },
  cta: {
    demo: "Book a free demo",
    trial: "Start free trial",
    seeFeatures: "See features",
    earlyAccess: "Get early access",
    talk: "Talk to us",
  },
  badge: { soon: "Coming soon", ready: "Ready" },

  hero: {
    title: "Your whole shop. One screen.",
    sub: "Aximest One is the point of sale and back office made in Bangladesh for Bangladeshi shops. Sell at the counter, keep every item in stock across your outlets, and see today's profit from your phone.",
    mockAlt:
      "The Aximest One register with a sale of three clothing items totalling ৳7,420, and the owner's Overview on a phone showing today's sales.",
  },
  facts: ["Made in Bangladesh", "Bangla & English", "Cash · bKash · Nagad · Card", "Runs on your PC's browser"],
  problem: {
    title: "Khata, calculator and guesswork?",
    cards: [
      { title: "Stock you can't trust", text: "The register says one thing, the shelf says another." },
      { title: "Dues you forget", text: "Who owes what is in a notebook, or in nobody's head." },
      { title: "Profit at month end", text: "You only find out how the month went when it's over." },
    ],
  },
  features: {
    title: "Everything the shop runs on",
    sub: "From the counter to the owner's phone, in one system.",
    tiles: [
      {
        title: "Fast counter sales",
        text: "Scan, pick the size, take cash, bKash, Nagad or card, and print the receipt. Built so a new cashier learns it fast.",
        chip: "Charge ↗",
      },
      {
        title: "Stock across outlets",
        text: "Every shop and warehouse, every size and colour. Transfers by scan, counts and a history for every change.",
        chip: "Dhanmondi → Mirpur",
      },
      {
        title: "Dues and suppliers",
        text: "Customer বাকি, payments, reminders and store credit. Supplier bills, payments and statements.",
        chip: "Due ৳1,200",
      },
      {
        title: "Owner's Overview",
        text: "Today's sales, profit, dues and what's running low, on your phone.",
        chip: "Today",
      },
      {
        title: "Labels, offers and Excel import",
        text: "Bring products in from Excel, print barcode labels, run buy-X-get-Y and bundle offers.",
        chip: "Buy 2 get 1",
      },
      {
        title: "Your staff, under control",
        text: "Owner, manager and cashier roles. Cashier PINs only on your counter PCs. Discounts above the limit need a manager. Sensitive actions are logged.",
        chip: "Manager PIN",
      },
    ],
  },
  clothing: {
    title: "Built for clothing shops",
    sub: "Sizes, colours, barcodes and exchanges: the everyday work of a clothing shop, made simple.",
    points: [
      "Sizes and colours for every product",
      "Exchanges at the counter",
      "Seasonal products archived, not deleted",
      "Labels with size and price",
      "Shopify import",
    ],
    link: "More for clothing shops",
    mockAlt: "A stock table for one shirt: sizes S to XXL in blue, white and black, with one size sold out.",
  },
  shops: {
    title: "One system for every kind of shop",
    sub: "Ready today for shops that sell barcoded items in sizes and colours. More shop types are on the way.",
    desc: {
      clothing: "Clothing, fashion and panjabi shops.",
      footwear: "Shoe shops, every size of every pair.",
      accessories: "Bags, belts, watches and accessories.",
      gifts: "Gift, home and lifestyle shops.",
      restaurant: "Restaurants, cafés and takeaway counters.",
      grocery: "From the corner shop to the superstore.",
      pharmacy: "Pharmacies and medicine shops.",
      cosmetics: "Cosmetics, skincare and beauty shops.",
      bakery: "Bakeries, sweet shops and confectioners.",
      wholesale: "Wholesalers and distributors.",
    } as Record<string, string>,
    other: { title: "Don't see your shop?", text: "Talk to us" },
    earlyMessage: "Hi, my shop type is {shop}. I'd like early access to Aximest One.",
  },
  coming: {
    title: "Coming soon to Aximest One",
    line: "Every shop on Aximest One gets these as they arrive. No new software to buy.",
  },
  testimonials: {
    title: "From shops using Aximest One",
    // Add real quotes only, with the shop's permission (permission: true).
    items: [] as Testimonial[],
  },
  start: {
    title: "How you start",
    steps: [
      "Talk to us on WhatsApp",
      "We set up your shop with you: products from your Excel, your outlets, your staff",
      "Start selling",
    ],
    stepsSignup: [
      "Sign up",
      "Set up your shop with the setup wizard",
      "Start selling",
    ],
  },
  pricing: {
    title: "Simple plans",
    sub: "Prices are in taka, per month.",
    ask: "Ask us",
    askNote: "Prices are being finalised. Ask us for the price for your shop.",
    per: { month: "/month" } as Record<string, string>,
    trial: "{n}-day free trial",
    bigger: { title: "Bigger brand?", text: "Many outlets or special needs? Talk to us." },
    seeAll: "See pricing",
  },
  pricingPage: {
    title: "Pricing",
    sub: "Plans for every stage of your shop.",
    faqTitle: "Billing questions",
    faq: {
      priceQ: "How much does it cost?",
      priceAskA: "Ask us on WhatsApp and we'll tell you the price for your shop.",
      priceSetA: "See the plans above. Prices are per month, in taka.",
      trialQ: "Is there a free trial?",
      trialSetA: "Yes. You get a {n}-day free trial.",
      trialSoonA: "Self signup with a free trial is coming soon. Until then, book a free demo and we'll show you Aximest One with your own products.",
      onlineQ: "Can I pay the subscription online?",
      onlineSoonA: "Not yet. Online payment of the subscription is coming soon.",
      onlineReadyA: "Yes, you can pay the subscription online.",
    },
  },
  faq: {
    title: "Questions shop owners ask",
    items: [
      {
        q: "Does it work without internet?",
        a: "It needs internet today; a phone hotspot works as a backup. Offline selling is coming soon.",
      },
      {
        q: "What hardware do I need?",
        a: "The Windows PC you have with Chrome, a USB barcode scanner, an 80 mm receipt printer (auto-cut recommended), and a label printer if you print barcodes.",
      },
      {
        q: "Can I use it on my phone?",
        a: "Yes. Owners and managers use the back office on a phone. The counter runs on a PC.",
      },
      { q: "Is it in Bangla?", a: "Yes. Every user can choose Bangla or English." },
      {
        q: "Is my data safe?",
        a: "Each shop's data is kept separate, on cloud servers in Mumbai, with daily backups. Cashiers can only sign in on PCs you register.",
      },
      {
        q: "Can I bring my products from Excel?",
        a: "Yes. Products and opening stock import from Excel or CSV, and we help with the first import.",
      },
      {
        q: "Do you take bKash payments for me?",
        a: "You take the payment as usual. Aximest One records bKash, Nagad and card payments with their TrxID or card digits, so the day's money adds up.",
      },
    ],
    shopsQ: "Which shops is it for?",
    shopsReady: "Ready today for {list}.",
    shopsSoon: "{list}: coming soon. Ask us for early access.",
  },
  final: {
    title: "See it with your own products.",
    whatsapp: "WhatsApp",
  },
  footer: {
    line: "Point of sale and back office for Bangladeshi shops.",
    pages: "Pages",
    contact: "Contact",
    home: "Home",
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
  clothingPage: {
    title: "Built for clothing shops",
    sub: "Clothing and fashion shops were Aximest One's first market. Here is what it does for them, day to day.",
    sections: [
      {
        title: "Every size and colour, one product",
        points: [
          "Products with sizes and colours, in two-level categories, with photos",
          "Pick a size or colour in one tap at the counter",
          "Barcode labels with size and price",
          "Import products and opening stock from Excel or CSV",
          "Connect a Shopify store and import its products",
        ],
      },
      {
        title: "Counter days, sale days, Eid days",
        points: [
          "Scan to sell, hold and recall sales",
          "Exchanges at the counter, refunds and store credit",
          "Automatic offers: percent off, buy X get Y, bundles, free gift",
          "A manager PIN for discounts above the cashier's limit",
          "Cash, bKash, Nagad and card, and split payments",
        ],
      },
      {
        title: "Stock across your outlets",
        points: [
          "Stock per outlet and warehouse, with a history for every change",
          "Transfers between outlets: send, receive by scan, request and distribute",
          "Stock counts, adjustments and write-offs",
          "Seasonal products archived, not deleted",
          "Low-stock warnings",
        ],
      },
    ],
    transferAlt: "A transfer card: 24 items in transit from Dhanmondi to Mirpur.",
  },
  notFound: {
    title: "This page doesn't exist.",
    text: "The link may be old, or the address mistyped.",
    home: "Go to the home page",
  },
  mock: {
    shop: "Sample Fashion",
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
    matrix: {
      product: "Cotton shirt",
      size: "Size",
      colours: ["Blue", "White", "Black"],
      soldOut: "Sold out",
    },
    transfer: {
      title: "Transfer",
      route: "Dhanmondi → Mirpur",
      items: "24 items",
      status: "In transit",
    },
  },
};

export type Content = typeof en;
export default en;

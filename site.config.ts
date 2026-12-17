// Every contact detail, price, the trial, modules and industries live here.
// Placeholders (XXX, empty strings, null) are for Omer to fill in; see README.

export const site = {
  url: "https://aximestone.com",
  appUrl: "https://app.aximestone.com",
  signInPath: "/login",
  // The "Start a demo" form posts its fields (business, name, phone, type, outlets, email, lang)
  // here. Empty → the form opens WhatsApp with the details filled in.
  demoUrl: "",
  // "demo": the main button is "Start a demo" (/demo). "signup": it becomes the free trial
  // (appUrl + /signup) with "No card needed" under it, and the demo moves to the second button.
  // Keep "demo" until the app's signup is open: the site must not link to /signup before then.
  ctaMode: "demo" as "demo" | "signup",
  whatsapp: "8801716222093",    // used for wa.me links
  whatsappMessage: { en: "Hi, I'd like a demo of Aximest One.", bn: "আসসালামু আলাইকুম, Aximest One-এর ডেমো দেখতে চাই।" },
  phone: "+880 1716-222093",
  email: "aximestone@gmail.com",
  address: { en: "", bn: "" },
  facebook: "",
  trialDays: 15,
  plans: [
    // modules: ids from `modules` below included in the plan. Empty → the comparison table is hidden.
    { id: "starter", name: "Starter", priceBDT: null as number | null, period: "month", points: { en: [] as string[], bn: [] as string[] }, modules: [] as string[] },
    { id: "growth",  name: "Growth",  priceBDT: null as number | null, period: "month", points: { en: [] as string[], bn: [] as string[] }, modules: [] as string[] },
  ],
  legal: { terms: "", privacy: "" },  // empty → links hidden
  // "live" = available today. "early" = gets a "Join early access" link (no tag is shown).
  // Omer flips one word when a module or industry ships.
  // icon: a lucide-react icon name (mapped in components/icons.tsx).
  modules: [
    // Sell
    { id: "pos",        group: "sell",  status: "live",  icon: "ScanBarcode",
      name: { en: "Point of Sale", bn: "পয়েন্ট অব সেল" },
      line: { en: "Lightning checkout: barcode, cash, bKash, Nagad, card, split payments and dues.", bn: "ঝটপট বিক্রি: বারকোড, ক্যাশ, বিকাশ, নগদ, কার্ড, ভাগ করে পেমেন্ট আর বাকি।" } },
    { id: "promotions", group: "sell",  status: "live",  icon: "BadgePercent",
      name: { en: "Promotions", bn: "অফার" },
      line: { en: "Percent off, buy X get Y, bundles and gifts, applied automatically.", bn: "পার্সেন্ট ছাড়, একটা কিনলে একটা ফ্রি, বান্ডেল আর গিফট — নিজে থেকেই লাগে।" } },
    { id: "labels",     group: "sell",  status: "live",  icon: "Barcode",
      name: { en: "Barcodes & Labels", bn: "বারকোড ও লেবেল" },
      line: { en: "Print barcode labels for every item.", bn: "প্রতিটি পণ্যের বারকোড লেবেল প্রিন্ট করুন।" } },
    { id: "offline",    group: "sell",  status: "early", icon: "WifiOff",
      name: { en: "Offline Mode", bn: "অফলাইন মোড" },
      line: { en: "Keep selling when the internet drops; everything syncs when it's back.", bn: "ইন্টারনেট গেলেও বিক্রি চলবে; ফিরলে সব নিজে থেকে মিলে যাবে।" } },
    // Stock
    { id: "inventory",  group: "stock", status: "live",  icon: "Boxes",
      name: { en: "Inventory", bn: "ইনভেন্টরি" },
      line: { en: "Every item, size and colour, with a full history of every change.", bn: "প্রতিটি পণ্য, সাইজ আর কালার — প্রতিটি পরিবর্তনের পুরো হিসাবসহ।" } },
    { id: "outlets",    group: "stock", status: "live",  icon: "Store",
      name: { en: "Multi-outlet", bn: "মাল্টি-আউটলেট" },
      line: { en: "Every branch and warehouse, with transfers by scan and live stock everywhere.", bn: "সব শাখা আর গুদাম — স্ক্যানে ট্রান্সফার, সবখানে লাইভ স্টক।" } },
    { id: "purchasing", group: "stock", status: "live",  icon: "Truck",
      name: { en: "Purchasing & Suppliers", bn: "ক্রয় ও সাপ্লায়ার" },
      line: { en: "Purchase orders, receiving, supplier bills, payments and statements.", bn: "পারচেজ অর্ডার, মাল গ্রহণ, সাপ্লায়ারের বিল, পেমেন্ট আর স্টেটমেন্ট।" } },
    // Money
    { id: "finance",    group: "money", status: "live",  icon: "Wallet",
      name: { en: "Accounts & Finance", bn: "হিসাব ও ফাইন্যান্স" },
      line: { en: "Cash boxes, banks, wallets, expenses and profit & loss.", bn: "ক্যাশ বাক্স, ব্যাংক, ওয়ালেট, খরচ আর লাভ-ক্ষতি।" } },
    { id: "analytics",  group: "money", status: "live",  icon: "ChartLine",
      name: { en: "Reports & Analytics", bn: "রিপোর্ট" },
      line: { en: "Sales, profit, dues and stock at a glance, exported to Excel.", bn: "বিক্রি, লাভ, বাকি আর স্টক এক নজরে — Excel-এ এক্সপোর্ট।" } },
    // People
    { id: "crm",        group: "people", status: "live", icon: "Users",
      name: { en: "Customers & CRM", bn: "কাস্টমার ও CRM" },
      line: { en: "Customer profiles, dues, reminders and store credit.", bn: "কাস্টমারের প্রোফাইল, বাকি, রিমাইন্ডার আর স্টোর ক্রেডিট।" } },
    { id: "staff",      group: "people", status: "live", icon: "IdCard",
      name: { en: "Staff & Payroll", bn: "স্টাফ ও বেতন" },
      line: { en: "Roles, PINs, salaries, advances and piece pay.", bn: "রোল, PIN, বেতন, অগ্রিম আর পিস রেটে মজুরি।" } },
    // Grow
    { id: "shopify",    group: "grow",  status: "live",  icon: "ShoppingBag",
      name: { en: "Shopify Connector", bn: "Shopify সংযোগ" },
      line: { en: "Bring your Shopify products in.", bn: "আপনার Shopify-এর পণ্য তুলে আনুন।" } },
    { id: "store",      group: "grow",  status: "early", icon: "Globe",
      name: { en: "Online Store", bn: "অনলাইন স্টোর" },
      line: { en: "Your own online shop, synced with your stock and orders.", bn: "নিজের অনলাইন শপ — স্টক আর অর্ডারের সাথে মিলিয়ে।" } },
    { id: "messaging",  group: "grow",  status: "early", icon: "MessageSquareText",
      name: { en: "SMS & WhatsApp", bn: "SMS ও WhatsApp" },
      line: { en: "Receipts, due reminders and campaigns, sent automatically.", bn: "রসিদ, বাকির রিমাইন্ডার আর ক্যাম্পেইন — নিজে থেকেই চলে যায়।" } },
    { id: "social",     group: "grow",  status: "early", icon: "Megaphone",
      name: { en: "Social Autopilot", bn: "সোশ্যাল অটোপাইলট" },
      line: { en: "Upload a product once. Aximest One writes the post and publishes it to Facebook and Instagram on your schedule.", bn: "পণ্য একবার আপলোড করুন। Aximest One পোস্ট লিখে আপনার সময়মতো Facebook আর Instagram-এ দিয়ে দেয়।" } },
    // AI
    { id: "assistant",  group: "ai",    status: "early", icon: "Bot",
      name: { en: "AI Business Assistant", bn: "AI বিজনেস অ্যাসিস্ট্যান্ট" },
      line: { en: "Ask anything about your business, in English or Bangla, and get the answer from your own numbers.", bn: "ব্যবসা নিয়ে যা খুশি জিজ্ঞেস করুন, বাংলায় বা ইংরেজিতে — উত্তর আসবে আপনার নিজের হিসাব থেকে।" } },
    { id: "studio",     group: "ai",    status: "early", icon: "WandSparkles",
      name: { en: "AI Content Studio", bn: "AI কনটেন্ট স্টুডিও" },
      line: { en: "Captions, product descriptions and fun posts built from today's trending topics.", bn: "ক্যাপশন, পণ্যের বর্ণনা আর মজার পোস্ট — আজকের ট্রেন্ড থেকে।" } },
  ] as Module[],
  industries: [
    { id: "fashion",     status: "live",  photo: "fashion",   name: { en: "Fashion & apparel",        bn: "ফ্যাশন ও পোশাক" },
      line: { en: "Thousands of sizes and colours, labels and exchanges at the counter.", bn: "হাজারো সাইজ আর কালার, লেবেল আর কাউন্টারেই এক্সচেঞ্জ।" } },
    { id: "footwear",    status: "live",  photo: "footwear",  name: { en: "Footwear",                 bn: "জুতা" },
      line: { en: "Every size of every pair, by barcode, in every branch.", bn: "প্রতিটি জোড়ার প্রতিটি সাইজ, বারকোডে, প্রতিটি শাখায়।" } },
    { id: "bags",        status: "live",  photo: "bags",      name: { en: "Bags & accessories",       bn: "ব্যাগ ও এক্সেসরিজ" },
      line: { en: "Barcoded stock, offers and bundles across your outlets.", bn: "বারকোডে স্টক, অফার আর বান্ডেল — সব আউটলেটে।" } },
    { id: "gifts",       status: "live",  photo: "gifts",     name: { en: "Gifts & lifestyle",        bn: "গিফট ও লাইফস্টাইল" },
      line: { en: "Many small items, gift offers and quick checkout.", bn: "অনেক ছোট পণ্য, গিফট অফার আর ঝটপট বিক্রি।" } },
    { id: "electronics", status: "live",  photo: "electronics", name: { en: "Electronics & mobile",  bn: "ইলেকট্রনিক্স ও মোবাইল" },
      line: { en: "Every model by storage, RAM and colour, in stock in every outlet.", bn: "প্রতিটি মডেল স্টোরেজ, RAM আর কালার ধরে — প্রতিটি আউটলেটের স্টকে।" },
      // Shown on this industry's page only, with a "Join early access" link.
      planned: [
        { id: "serials", group: "stock", status: "early", icon: "Smartphone",
          name: { en: "IMEI & serial tracking, and warranty", bn: "IMEI ও সিরিয়াল ট্র্যাকিং, আর ওয়ারেন্টি" },
          line: { en: "Every handset by its IMEI or serial number, with its warranty kept on record.", bn: "প্রতিটি হ্যান্ডসেট তার IMEI বা সিরিয়াল নম্বরে, ওয়ারেন্টিসহ রেকর্ডে।" } },
      ] },
    { id: "sports",      status: "live",  photo: "sports",    name: { en: "Sports",                   bn: "স্পোর্টস" },
      line: { en: "Jerseys by size, boots by size and colour, and all your gear.", bn: "সাইজ ধরে জার্সি, সাইজ আর কালার ধরে বুট, আর সব গিয়ার।" } },
    { id: "restaurant",  status: "early", photo: "cafe",      name: { en: "Restaurants & cafés",      bn: "রেস্টুরেন্ট ও ক্যাফে" },
      line: { en: "For dine-in, takeaway and café counters.", bn: "ডাইন-ইন, টেকঅ্যাওয়ে আর ক্যাফে কাউন্টারের জন্য।" } },
    { id: "grocery",     status: "early", photo: "grocery",   name: { en: "Grocery & supershops",     bn: "মুদি ও সুপারশপ" },
      line: { en: "From the corner shop to the supershop.", bn: "পাড়ার মুদি দোকান থেকে সুপারশপ।" } },
    { id: "pharmacy",    status: "early", photo: "pharmacy",  name: { en: "Pharmacy",                 bn: "ফার্মেসি" },
      line: { en: "For pharmacies and medicine shops.", bn: "ফার্মেসি আর ওষুধের দোকানের জন্য।" } },
    { id: "beauty",      status: "early", photo: "cosmetics", name: { en: "Beauty & cosmetics",       bn: "বিউটি ও কসমেটিকস" },
      line: { en: "For cosmetics, skincare and beauty shops.", bn: "কসমেটিকস, স্কিনকেয়ার আর বিউটি শপের জন্য।" } },
    { id: "bakery",      status: "early", photo: "sweets",    name: { en: "Bakery & sweets",          bn: "বেকারি ও মিষ্টি" },
      line: { en: "For bakeries, sweet shops and confectioners.", bn: "বেকারি, মিষ্টির দোকান আর কনফেকশনারির জন্য।" } },
    { id: "wholesale",   status: "early", photo: "wholesale", name: { en: "Wholesale & distribution", bn: "পাইকারি ও ডিস্ট্রিবিউশন" },
      line: { en: "For wholesalers and distributors.", bn: "পাইকার আর ডিস্ট্রিবিউটরদের জন্য।" } },
  ] as Industry[],
};

export type Status = "live" | "early";
export type Group = "sell" | "stock" | "money" | "people" | "grow" | "ai";
type L = { en: string; bn: string };
export type Module = { id: string; group: Group; status: Status; icon: string; name: L; line: L };
export type Industry = { id: string; status: Status; photo: string; name: L; line: L; planned?: Module[] };

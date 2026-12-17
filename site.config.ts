// Every contact detail, price, the trial, shop types and coming-soon features live here.
// Placeholders (XXX, empty strings, null) are for Omer to fill in; see README.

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
    { id: "starter", name: "Starter", priceBDT: null as number | null, period: "month", points: { en: [] as string[], bn: [] as string[] } },
    { id: "growth",  name: "Growth",  priceBDT: null as number | null, period: "month", points: { en: [] as string[], bn: [] as string[] } },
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
  ] as { id: string; status: "ready" | "soon"; name: { en: string; bn: string } }[],
  features: [
    { id: "offline",  status: "soon", name: { en: "Offline selling",           bn: "ইন্টারনেট ছাড়াই বিক্রি" } },
    { id: "receipts", status: "soon", name: { en: "SMS & WhatsApp receipts",   bn: "SMS ও WhatsApp রসিদ" } },
    { id: "ai",       status: "soon", name: { en: "AI assistant",              bn: "AI সহকারী" } },
    { id: "payment",  status: "soon", name: { en: "Online payment",            bn: "অনলাইনে পেমেন্ট" } },
    { id: "efd",      status: "soon", name: { en: "NBR EFD integration",       bn: "NBR EFD সংযোগ" } },
  ] as { id: string; status: "ready" | "soon"; name: { en: string; bn: string } }[],
};

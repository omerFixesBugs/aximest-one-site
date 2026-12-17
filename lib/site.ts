import type { Metadata } from "next";
import en, { type Content } from "@/content/en";
import bn from "@/content/bn";
import { site } from "@/site.config";

export type Locale = "en" | "bn";
export type PageKey = "home" | "platform" | "industries" | "pricing" | "contact" | "clothing";

export const content = (l: Locale): Content => (l === "bn" ? bn : en);

const slug: Record<PageKey, string> = {
  home: "",
  platform: "/platform",
  industries: "/industries",
  pricing: "/pricing",
  contact: "/contact",
  clothing: "/clothing",
};

/** Path for a page in a locale: ("bn","pricing") → "/bn/pricing", ("en","home") → "/". */
export function path(l: Locale, page: PageKey, hash = "") {
  const p = (l === "bn" ? "/bn" : "") + slug[page];
  return (p || "/") + hash;
}

/** Session-2 routes (department, industry, how-it-works, security pages): ("bn","/platform/sell") → "/bn/platform/sell". */
export const to = (l: Locale, p: string) => (l === "bn" ? "/bn" : "") + p;

/** ৳ + en-IN lakh grouping: 125000 → "৳1,25,000". */
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");

/** Plain counts in copy: Bangla digits on /bn (৭), Latin on /. Money and mockups stay Latin (use taka). */
export const num = (l: Locale, n: number) => n.toLocaleString(l === "bn" ? "bn-BD" : "en-US");

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** The primary CTA: WhatsApp demo today, signup when signupLive flips. */
export function primaryCta(l: Locale) {
  const c = content(l);
  return site.signupLive
    ? { label: c.cta.trial, href: site.appUrl + "/signup" }
    : { label: c.cta.demo, href: waLink(site.whatsappMessage[l]) };
}

/** "Join early access" WhatsApp link, prefilled with the module's name. */
export const earlyLink = (l: Locale, name: string) => waLink(fill(content(l).earlyMessage, { name }));
export const industryLink = (l: Locale, name: string) => waLink(fill(content(l).industryMessage, { name }));

export const signInUrl = site.appUrl + site.signInPath;

export const isExternal = (href: string) => /^https?:/.test(href);

export function pageMeta(l: Locale, page: PageKey): Metadata {
  const m = content(l).meta[page];
  const url = path(l, page);
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { en: path("en", page), bn: path("bn", page), "x-default": path("en", page) },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: "Aximest One",
      locale: l === "bn" ? "bn_BD" : "en_US",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aximest One" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.png"] },
  };
}

import type { Metadata } from "next";
import en, { type Content } from "@/content/en";
import bn from "@/content/bn";
import { site } from "@/site.config";

export type Locale = "en" | "bn";
export type PageKey = "home" | "platform" | "industries" | "pricing" | "contact" | "clothing" | "how" | "security" | "demo";

export const content = (l: Locale): Content => (l === "bn" ? bn : en);

const slug: Record<PageKey, string> = {
  home: "",
  platform: "/platform",
  industries: "/industries",
  pricing: "/pricing",
  contact: "/contact",
  clothing: "/clothing",
  how: "/how-it-works",
  security: "/security",
  demo: "/demo",
};

/** Path for a page in a locale: ("bn","pricing") → "/bn/pricing", ("en","home") → "/". */
export function path(l: Locale, page: PageKey, hash = "") {
  const p = (l === "bn" ? "/bn" : "") + slug[page];
  return (p || "/") + hash;
}

/** Any path in a locale: ("bn","/platform/sell") → "/bn/platform/sell". */
export const to = (l: Locale, p: string) => (l === "bn" ? "/bn" : "") + p;

/** ৳ + en-IN lakh grouping: 125000 → "৳1,25,000". */
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");

/** Plain counts in copy: Bangla digits on /bn (৭), Latin on /. Money and mockups stay Latin (use taka). */
export const num = (l: Locale, n: number) => n.toLocaleString(l === "bn" ? "bn-BD" : "en-US");

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Page id for utm_campaign: "home", "pricing", "how-it-works", "platform-sell", "industries-fashion"… */
export const pageId = (page: PageKey, here?: string) => (here ?? slug[page]).slice(1).replace(/\//g, "-") || "home";

type Link = { label: string; href: string };

/**
 * The main button, by site.ctaMode. "demo": Start a demo. "signup": the free trial, with
 * "No card needed" (`note`) and the demo as the second button (`demo`).
 */
export function primaryCta(l: Locale, pid: string): Link & { note?: string; demo?: Link } {
  const c = content(l);
  const demo = { label: c.cta.demo, href: path(l, "demo") };
  if (site.ctaMode !== "signup") return demo;
  const q = new URLSearchParams({ lang: l, utm_source: "site", utm_campaign: pid });
  if (pid === "industries-fashion") q.set("type", "CLOTHING");
  return { label: fill(c.cta.trial, { n: num(l, site.trialDays) }), href: `${site.appUrl}/signup?${q}`, note: c.cta.noCard, demo };
}

/** "Join early access" WhatsApp link, prefilled with the module's name. */
export const earlyLink = (l: Locale, name: string) => waLink(fill(content(l).earlyMessage, { name }));
export const industryLink = (l: Locale, name: string) => waLink(fill(content(l).industryMessage, { name }));

export const signInUrl = site.appUrl + site.signInPath;

export const isExternal = (href: string) => /^https?:/.test(href);

export function pageMeta(l: Locale, page: PageKey): Metadata {
  const m = content(l).meta[page];
  return meta(l, slug[page] || "/", m.title, m.description);
}

/** Metadata for any page: p is the English path ("/platform/sell"); the Bangla one is derived. */
export function meta(l: Locale, p: string, title: string, description: string): Metadata {
  const en = p;
  const bn = p === "/" ? "/bn" : "/bn" + p;
  const url = l === "bn" ? bn : en;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en, bn, "x-default": en },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Aximest One",
      locale: l === "bn" ? "bn_BD" : "en_US",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aximest One" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

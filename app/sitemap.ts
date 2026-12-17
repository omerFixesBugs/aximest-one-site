import type { MetadataRoute } from "next";
import { groups } from "@/components/Header";
import { path, to, type PageKey } from "@/lib/site";
import { site } from "@/site.config";

export const dynamic = "force-static";

const pages: PageKey[] = ["home", "platform", "industries", "how", "security", "pricing", "contact", "demo"];
const paths = [
  ...pages.map((p) => path("en", p)),
  ...groups.map((g) => "/platform/" + g),
  ...site.industries.map((x) => "/industries/" + x.id),
];

export default function sitemap(): MetadataRoute.Sitemap {
  // p is the English path; to("bn", "/") would be "/bn/", so home is special-cased.
  const bn = (p: string) => (p === "/" ? path("bn", "home") : to("bn", p));
  return paths.flatMap((p) =>
    [p, bn(p)].map((u) => ({
      url: site.url + u,
      alternates: { languages: { en: site.url + p, bn: site.url + bn(p) } },
    })),
  );
}

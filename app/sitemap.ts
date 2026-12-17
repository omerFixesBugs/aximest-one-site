import type { MetadataRoute } from "next";
import { path, type PageKey } from "@/lib/site";
import { site } from "@/site.config";

export const dynamic = "force-static";

const pages: PageKey[] = ["home", "platform", "industries", "pricing", "contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((p) =>
    (["en", "bn"] as const).map((l) => ({
      url: site.url + path(l, p),
      alternates: { languages: { en: site.url + path("en", p), bn: site.url + path("bn", p) } },
    })),
  );
}

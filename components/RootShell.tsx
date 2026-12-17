import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { site } from "@/site.config";
import Enhance from "./Enhance";

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: [
      { url: "/brand/aximest-symbol-black.svg", type: "image/svg+xml" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/icon-192.png",
  },
};

// No ratings or reviews, on purpose (BRIEF §6).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": site.url + "/#org",
      name: "Aximest",
      url: site.url,
      logo: site.url + "/brand/icon-512.png",
      ...(site.facebook ? { sameAs: [site.facebook] } : {}),
    },
    {
      "@type": "SoftwareApplication",
      name: "Aximest One",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: site.url,
      inLanguage: ["en", "bn"],
      publisher: { "@id": site.url + "/#org" },
    },
  ],
};

export default function RootShell({ locale, fonts, children }: { locale: "en" | "bn"; fonts: string; children: ReactNode }) {
  return (
    <html lang={locale} className={fonts} suppressHydrationWarning>
      <body>
        {/* Runs before content paints, so reveal-hidden state never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t)d.dataset.theme=t}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Enhance />
      </body>
    </html>
  );
}

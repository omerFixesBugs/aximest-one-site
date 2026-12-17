import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import en from "@/content/en";
import bn from "@/content/bn";
import { Logo } from "@/components/ui";
import { hind, outfit } from "@/lib/fonts";

// Two root layouts ((en) and (bn)) → the 404 is global-not-found (experimental.globalNotFound).
// One page for both languages, since a static host serves a single 404.html.
export const metadata: Metadata = { title: en.meta.notFound.title, description: en.meta.notFound.description };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${outfit.variable} ${hind.variable}`}>
      <body>
        <main className="wrap grid min-h-screen place-items-center py-16">
          <div className="glass w-full max-w-xl p-8 text-center md:p-12">
            <Link href="/" className="inline-block" aria-label="Aximest One">
              <Logo />
            </Link>
            <p className="num mt-10 text-[96px] leading-none text-accent-text">404</p>
            <h1 className="mt-6 text-[30px] leading-tight font-light tracking-[-0.03em]">{en.notFound.title}</h1>
            <p className="mt-2 text-fg-2">{en.notFound.text}</p>
            <p lang="bn" className="mt-6 text-[22px] leading-snug font-light">{bn.notFound.title}</p>
            <p lang="bn" className="mt-1 text-fg-2">{bn.notFound.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-quiet">{en.notFound.home}</Link>
              <Link href="/bn" lang="bn" className="btn-quiet">{bn.notFound.home}</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

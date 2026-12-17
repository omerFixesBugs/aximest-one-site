import { Bot, CreditCard, Receipt, MessageSquareText, Sparkles, WifiOff, type LucideIcon } from "lucide-react";
import type { Content } from "@/content/en";
import { content, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { Reveal, SoonBadge } from "../ui";

const icons: Record<string, LucideIcon> = {
  offline: WifiOff, receipts: MessageSquareText, ai: Bot, payment: CreditCard, efd: Receipt,
};

// 5.5c What's coming. Only "soon" features; disappears when everything has shipped.
export default function Coming({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const soon = site.features.filter((f) => f.status === "soon");
  if (!soon.length) return null;
  return (
    <section className="wrap pb-6" aria-labelledby="coming-title">
      <div className="glass p-7 md:p-10">
        <h2 id="coming-title" className="text-[26px] leading-tight font-light tracking-[-0.03em] md:text-[30px]">
          {c.coming.title}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {soon.map((f, i) => {
            const Icon = icons[f.id] ?? Sparkles;
            return (
              <Reveal as="li" i={i} key={f.id} className="soon pill py-2 pr-2 pl-4 text-[15px] font-medium">
                <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                {f.name[l]}
                <SoonBadge>{c.badge.soon}</SoonBadge>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-6 text-fg-2">{c.coming.line}</p>
      </div>
    </section>
  );
}

// 5.6 Testimonials: renders only when a real quote with permission exists.
export function Testimonials({ c }: { c: Content }) {
  const items = c.testimonials.items.filter((t) => t.permission);
  if (!items.length) return null;
  return (
    <section className="wrap section" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="section-title mb-10">
        {c.testimonials.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="article" i={i} key={t.name} className="glass p-7">
            <blockquote className="text-[19px] leading-relaxed">“{t.quote}”</blockquote>
            <p className="mt-5 font-medium">{t.name}</p>
            <p className="text-fg-3">{t.shop}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

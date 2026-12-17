import { Check, MessageCircle, Plus } from "lucide-react";
import { content, fill, num, path, primaryCta, taka, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { Button, LinkArrow, Reveal, SectionHead, Words } from "./ui";

/* 11. Testimonials: hidden until a real entry with permission exists */
export function Testimonials({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const items = c.testimonials.items.filter((t) => t.permission);
  if (!items.length) return null;
  return (
    <section className="wrap section !pt-0" aria-labelledby="quotes-title">
      <SectionHead id="quotes-title" title={c.testimonials.title} />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="li" i={i} key={t.name} className="card p-7">
            <blockquote className="text-[19px] leading-relaxed">“{t.quote}”</blockquote>
            <p className="mt-5 text-fg-2">
              {t.name}, {t.shop}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* 12. Pricing: plan cards from config; null price → "Ask us". The second plan is the dark one. */
export function PlanCards({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {site.plans.map((p, i) => {
          const hi = i === 1;
          return (
            <Reveal i={i} key={p.id} className={hi ? "rounded-[20px] bg-ink-1 text-[#f4f4f2] [--fg:#f4f4f2] [--fg-2:#a1a4b3] [--fg-3:#7c8093] [--line:rgb(255_255_255/0.1)]" : "card"}>
              <div className={`flex h-full flex-col p-8 md:p-10 ${hi ? "glow" : ""}`}>
                <h3 className="mono">{p.name}</h3>
                {p.priceBDT === null ? (
                  <>
                    <p className="mt-6 text-[clamp(36px,3.4vw,52px)] leading-none font-medium tracking-[-0.03em]">{c.pricing.ask}</p>
                    <p className="mt-3 text-fg-2">{c.pricing.askNote}</p>
                  </>
                ) : (
                  <p className="mt-6">
                    <span className="num text-[56px] leading-none">{taka(p.priceBDT)}</span>
                    <span className="text-fg-2">{c.pricing.per[p.period] ?? ""}</span>
                  </p>
                )}
                {site.trialDays !== null && <p className="mono mt-4">{fill(c.pricing.trial, { n: num(l, site.trialDays) })}</p>}
                {p.points[l].length > 0 && (
                  <ul className="mt-6 space-y-2">
                    {p.points[l].map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <Check size={18} strokeWidth={1.5} className="mt-1 shrink-0" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-10">
                  {hi ? (
                    // The dark card sits on paper, so its button is the dark-section (off-white) one.
                    <a href={cta.href} target="_blank" rel="noopener noreferrer" className="btn bg-[#f4f4f2] text-[#0d0d0e] shadow-[inset_0_1px_0_#fff] hover:-translate-y-px hover:shadow-[inset_0_1px_0_#fff,0_10px_40px_-10px_rgb(91_92_246/0.7)]">
                      {cta.label}
                    </a>
                  ) : (
                    <Button href={cta.href}>{cta.label}</Button>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <a
        href={waLink(site.whatsappMessage[l])}
        target="_blank"
        rel="noopener noreferrer"
        className="card spot mt-4 flex items-center justify-between gap-4 py-4 pr-4 pl-7"
      >
        <span>
          <span className="font-medium">{c.pricing.bigger.title}</span> <span className="text-fg-2">{c.pricing.bigger.text}</span>
        </span>
        <span className="tile">
          <MessageCircle size={19} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </a>
    </>
  );
}

export function PricingPreview({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section id="pricing" className="wrap section !pt-0" aria-labelledby="pricing-title">
      <SectionHead id="pricing-title" eyebrow={c.pricing.eyebrow} title={c.pricing.title} sub={site.plans.some((p) => p.priceBDT !== null) ? c.pricing.sub : undefined} />
      <PlanCards locale={l} />
      <div className="mt-6">
        <LinkArrow href={path(l, "pricing")}>{c.cta.compare}</LinkArrow>
      </div>
    </section>
  );
}

/* 13. FAQ: two columns on desktop */
export type QA = { q: string; a: string };

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((x) => (
        <details key={x.q} className="faq">
          <summary className="flex min-h-[76px] items-center justify-between gap-6 py-5 text-[19px] leading-snug font-medium">
            {x.q}
            <span className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-[var(--line)]" aria-hidden="true">
              <Plus size={17} strokeWidth={1.5} />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 text-fg-2">{x.a}</p>
        </details>
      ))}
    </div>
  );
}

/** "Which businesses?" answer, built from config so it stays true. */
export function industriesAnswer(l: Locale) {
  const c = content(l);
  const list = (s: "live" | "early") =>
    new Intl.ListFormat(l, { type: "conjunction" }).format(site.industries.filter((x) => x.status === s).map((x) => x.name[l]));
  return [list("live") && fill(c.faq.industriesLive, { list: list("live") }), list("early") && fill(c.faq.industriesEarly, { list: list("early") })]
    .filter(Boolean)
    .join(" ");
}

export function Faq({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const items = [...c.faq.items, { q: c.faq.industriesQ, a: industriesAnswer(l) }];
  const half = Math.ceil(items.length / 2);
  return (
    <section id="faq" className="wrap section !pt-0" aria-labelledby="faq-title">
      <SectionHead id="faq-title" eyebrow={c.faq.eyebrow} title={c.faq.title} />
      <div className="grid gap-x-16 lg:grid-cols-2 [&>div+div]:-mt-px lg:[&>div+div]:mt-0">
        <FaqList items={items.slice(0, half)} />
        <FaqList items={items.slice(half)} />
      </div>
    </section>
  );
}

/* 14. Final CTA: a near-black stage, the symbol as a thin glowing outline with a slow beam */
export function FinalCta({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <section id="demo" className="relative isolate overflow-hidden bg-ink-0 py-[clamp(120px,16vw,280px)]" aria-labelledby="final-title">
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 aspect-[78/90] h-[min(120vw,1100px)] -translate-x-1/2 -translate-y-1/2 md:left-[72%]">
        <div className="absolute inset-[-10%] bg-[radial-gradient(closest-side,rgb(91_92_246/0.22),transparent)]" />
        <svg viewBox="2 4 78 90" className="absolute inset-0 h-full w-full opacity-40">
          <polygon points="50,50 30,8 6,90 50,50 76,26 62,75" fill="none" stroke="#9a9bfb" strokeWidth=".25" strokeLinejoin="round" />
        </svg>
        <div className="absolute inset-0 [filter:drop-shadow(0_0_10px_rgb(124_125_255/0.9))]">
          <div className="symbol-beam" />
        </div>
      </div>
      <div className="wrap">
        <h2 id="final-title" className="h-hero max-w-[12ch]">
          <Words text={c.final.title} />
        </h2>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={waLink(site.whatsappMessage[l])} variant="secondary" icon={<MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />}>
            {c.final.whatsapp}
          </Button>
        </div>
        <p className="mono mt-6">{c.final.note}</p>
      </div>
    </section>
  );
}

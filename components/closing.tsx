import { Check, Cloud, DatabaseBackup, History, KeyRound, Lock, MessageCircle, Plus, ShieldCheck } from "lucide-react";
import { content, fill, num, path, primaryCta, taka, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { waDisplay } from "./Footer";
import { Aurora, Button, LinkArrow, Photo, Reveal, SectionHead } from "./ui";

/* 9. Trust and security: icon rows on a clean light band */
const trustIcons = [ShieldCheck, KeyRound, History, Lock, DatabaseBackup, Cloud];
export function Trust({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section className="bg-white" aria-labelledby="trust-title">
      <div className="wrap section">
        <SectionHead id="trust-title" eyebrow={c.trust.eyebrow} title={c.trust.title} />
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {c.trust.items.map((x, i) => {
            const Icon = trustIcons[i];
            return (
              <Reveal as="li" i={i % 3} key={x.title} className="flex gap-5">
                <span className="squircle squircle-sm t-indigo">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <h3 className="text-[19px] font-medium">{x.title}</h3>
                  <p className="mt-1.5 text-[16px] text-fg-2">{x.text}</p>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 10. How it starts */
export function HowToStart({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const steps = site.signupLive ? c.start.stepsSignup : c.start.steps;
  return (
    <section className="wrap section" aria-labelledby="start-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="photo aspect-[4/3]">
          <Photo name="setup" alt={c.start.photoAlt} sizes="(min-width:1024px) 600px, 100vw" className="absolute inset-0" />
        </Reveal>
        <div>
          <SectionHead id="start-title" eyebrow={c.start.eyebrow} title={c.start.title} className="!mb-10" />
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <Reveal as="li" i={i} key={s.title} className="card flex gap-5 p-6">
                <span className="num grad-text text-[44px] leading-none">{num(l, i + 1)}</span>
                <span>
                  <span className="block text-[19px] font-medium">{s.title}</span>
                  <span className="mt-1 block text-[16px] text-fg-2">{s.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 11. Testimonials: only real entries with permission */
export function Testimonials({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const items = c.testimonials.items.filter((t) => t.permission);
  if (!items.length) return null;
  return (
    <section className="wrap section" aria-labelledby="quotes-title">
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

/* 12. Pricing: plan cards from config; null price → "Ask us" */
export function PlanCards({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {site.plans.map((p, i) => {
          const hi = i === 1;
          return (
            <Reveal
              i={i}
              key={p.id}
              className={`relative flex flex-col overflow-hidden rounded-[28px] p-8 md:p-10 ${hi ? "text-white shadow-[0_30px_60px_-30px_rgba(91,92,246,0.7)]" : "card"}`}
            >
              {hi && <span className="absolute inset-0 -z-0" style={{ background: "linear-gradient(135deg,#4338ca,#6d28d9 55%,#7e22ce)" }} aria-hidden="true" />}
              <div className="relative flex flex-1 flex-col">
                <h3 className="text-[22px] font-medium">{p.name}</h3>
                {p.priceBDT === null ? (
                  <>
                    <p className="h-section mt-6 !text-[44px]">{c.pricing.ask}</p>
                    <p className={`mt-2 ${hi ? "text-white/90" : "text-fg-2"}`}>{c.pricing.askNote}</p>
                  </>
                ) : (
                  <p className="mt-6">
                    <span className="num text-[56px] leading-none">{taka(p.priceBDT)}</span>
                    <span className={hi ? "text-white/90" : "text-fg-2"}>{c.pricing.per[p.period] ?? ""}</span>
                  </p>
                )}
                {site.trialDays !== null && (
                  <p className="mt-4">
                    <span className={`rounded-full px-3 py-1 text-[14px] font-medium ${hi ? "bg-white/15" : "bg-accent-soft text-accent-text"}`}>
                      {fill(c.pricing.trial, { n: num(l, site.trialDays) })}
                    </span>
                  </p>
                )}
                {p.points[l].length > 0 && (
                  <ul className="mt-6 space-y-2">
                    {p.points[l].map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <Check size={18} strokeWidth={2} className="mt-1 shrink-0" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-8">
                  <Button href={cta.href} variant={hi ? "white" : "primary"}>
                    {cta.label}
                  </Button>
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
        className="card mt-5 flex items-center justify-between gap-4 !rounded-full py-3 pr-3 pl-7 hover:shadow-[var(--shadow-lg)]"
      >
        <span>
          <span className="font-medium">{c.pricing.bigger.title}</span> <span className="text-fg-2">{c.pricing.bigger.text}</span>
        </span>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white" style={{ background: "var(--grad-button)" }}>
          <MessageCircle size={19} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </a>
    </>
  );
}

export function PricingPreview({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <SectionHead
        id="pricing-title"
        eyebrow={c.pricing.eyebrow}
        title={c.pricing.title}
        sub={site.plans.some((p) => p.priceBDT !== null) ? c.pricing.sub : undefined}
      />
      <PlanCards locale={l} />
      <div className="mt-6">
        <LinkArrow href={path(l, "pricing")}>{c.cta.compare}</LinkArrow>
      </div>
    </section>
  );
}

/* 13. FAQ */
export type QA = { q: string; a: string };

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="card divide-y divide-divider px-6 md:px-10">
      {items.map((x) => (
        <details key={x.q} className="faq">
          <summary className="flex min-h-[76px] items-center justify-between gap-6 py-4 text-[19px] font-medium">
            {x.q}
            <span className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted" aria-hidden="true">
              <Plus size={18} strokeWidth={1.75} />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-fg-2">{x.a}</p>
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
  return (
    <section id="faq" className="wrap section" aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHead id="faq-title" eyebrow={c.faq.eyebrow} title={c.faq.title} />
        <FaqList items={[...c.faq.items, { q: c.faq.industriesQ, a: industriesAnswer(l) }]} />
      </div>
    </section>
  );
}

/* 14. Final CTA: full-bleed gradient band */
export function FinalCta({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <section id="demo" className="grad-band" aria-labelledby="final-title">
      <Aurora soft />
      <div className="wrap relative py-24 text-center md:py-32">
        <h2 id="final-title" className="h-section mx-auto max-w-[18ch]">
          {c.final.title}
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={cta.href} variant="white">
            {cta.label}
          </Button>
          <Button href={waLink(site.whatsappMessage[l])} variant="ghost" icon={<MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />}>
            <span>
              {c.final.whatsapp} <span className="tnum">{waDisplay}</span>
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}

import { Check } from "lucide-react";
import { content, fill, primaryCta, taka, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { ArrowCircle, Cta, Reveal } from "../ui";

// Plan cards + "Bigger brand?" strip; used on the landing page and /pricing.
// Names, prices, points and the trial all come from site.config.ts. null price → "Ask us".
export function PlanCards({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {site.plans.map((p, i) => (
          <Reveal i={i} key={p.id} className={`flex flex-col p-8 md:p-10 ${i === 1 ? "hero-card rounded-[28px]" : "glass"}`}>
            <h3 className="text-[22px] font-medium">{p.name}</h3>
            {p.priceBDT === null ? (
              <>
                <p className="mt-6 text-[40px] leading-tight font-light tracking-[-0.04em] md:text-[46px]">{c.pricing.ask}</p>
                <p className={`mt-2 ${i === 1 ? "text-white/90" : "text-fg-2"}`}>{c.pricing.askNote}</p>
              </>
            ) : (
              <p className="mt-6">
                <span className="num text-[54px] leading-none">{taka(p.priceBDT)}</span>
                <span className={i === 1 ? "text-white/90" : "text-fg-2"}>{c.pricing.per[p.period] ?? ""}</span>
              </p>
            )}
            {site.trialDays !== null && (
              <p className="mt-4">
                <span className="badge-soon">{fill(c.pricing.trial, { n: site.trialDays })}</span>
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
              <Cta href={cta.href}>{cta.label}</Cta>
            </div>
          </Reveal>
        ))}
      </div>
      <a
        href={waLink(site.whatsappMessage[l])}
        target="_blank"
        rel="noopener noreferrer"
        className="glass mt-4 flex items-center justify-between gap-4 !rounded-full py-3 pr-3 pl-7"
      >
        <span>
          <span className="font-medium">{c.pricing.bigger.title}</span> <span className="text-fg-2">{c.pricing.bigger.text}</span>
        </span>
        <ArrowCircle />
      </a>
    </>
  );
}

export default function PricingPreview({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <div className="mb-10 max-w-2xl md:mb-14">
        <h2 id="pricing-title" className="section-title">
          {c.pricing.title}
        </h2>
        {site.plans.some((p) => p.priceBDT !== null) && <p className="mt-4 text-fg-2">{c.pricing.sub}</p>}
      </div>
      <PlanCards locale={l} />
    </section>
  );
}

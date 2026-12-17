import { Plus } from "lucide-react";
import { content, fill, num, primaryCta, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { waDisplay } from "../Footer";
import { Cta, Reveal } from "../ui";

// 5.7 How you start
export function HowToStart({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const steps = site.signupLive ? c.start.stepsSignup : c.start.steps;
  return (
    <section className="wrap section" aria-labelledby="start-title">
      <h2 id="start-title" className="section-title mb-10 md:mb-14">
        {c.start.title}
      </h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" i={i} key={s} className="glass flex flex-col p-7">
            <span className="num text-[54px] leading-none text-accent-text">{num(l, i + 1)}</span>
            <span className="mt-6 text-[19px] leading-snug">{s}</span>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export type QA = { q: string; a: string };

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="glass divide-y divide-divider px-6 md:px-10">
      {items.map((x) => (
        <details key={x.q} className="faq group">
          <summary className="flex min-h-[72px] items-center justify-between gap-6 py-4 text-[19px]">
            {x.q}
            <span className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--muted)]" aria-hidden="true">
              <Plus size={18} strokeWidth={1.75} />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-fg-2">{x.a}</p>
        </details>
      ))}
    </div>
  );
}

// 5.9 FAQ. The "which shops" answer is built from site.shopTypes so it stays true.
export function Faq({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const list = (status: "ready" | "soon") =>
    new Intl.ListFormat(l, { type: "conjunction" }).format(site.shopTypes.filter((s) => s.status === status).map((s) => s.name[l]));
  const shopsA = [list("ready") && fill(c.faq.shopsReady, { list: list("ready") }), list("soon") && fill(c.faq.shopsSoon, { list: list("soon") })]
    .filter(Boolean)
    .join(" ");
  return (
    <section id="faq" className="wrap section" aria-labelledby="faq-title">
      <h2 id="faq-title" className="section-title mb-10 md:mb-14">
        {c.faq.title}
      </h2>
      <FaqList items={[...c.faq.items, { q: c.faq.shopsQ, a: shopsA }]} />
    </section>
  );
}

// 5.10 The one dark band
export function FinalCta({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <section id="demo" className="wrap pb-16 lg:pb-24" aria-labelledby="final-title">
      <div className="dark rounded-[30px] px-7 py-16 text-center md:py-24">
        <h2 id="final-title" className="section-title mx-auto max-w-[16ch] text-dark-fg">
          {c.final.title}
        </h2>
        <div className="mt-10 flex justify-center">
          <Cta href={cta.href} onDark>
            {cta.label}
          </Cta>
        </div>
        <p className="mt-6 text-dark-fg-2">
          {c.final.whatsapp}{" "}
          <a href={waLink(site.whatsappMessage[l])} className="tnum inline-flex min-h-11 items-center text-dark-fg underline underline-offset-4" target="_blank" rel="noopener noreferrer">
            {waDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}

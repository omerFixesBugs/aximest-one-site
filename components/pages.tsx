import { Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { content, fill, num, primaryCta, waLink, type Locale, type PageKey } from "@/lib/site";
import { site } from "@/site.config";
import Footer, { telHref, waDisplay } from "./Footer";
import Header from "./Header";
import TransferCard from "./mockups/TransferCard";
import VariantMatrix from "./mockups/VariantMatrix";
import ClothingSplit from "./sections/ClothingSplit";
import { FaqList, FinalCta, Faq, HowToStart } from "./sections/Closing";
import Coming, { Testimonials } from "./sections/Coming";
import Features from "./sections/Features";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import PricingPreview, { PlanCards } from "./sections/Pricing";
import Shops from "./sections/Shops";
import { Cta, Reveal } from "./ui";

function Frame({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} page={page} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="wrap pt-10 pb-12 md:pt-16 md:pb-16">
      <h1 className="display max-w-[16ch]">{title}</h1>
      <p className="mt-6 max-w-2xl text-fg-2 md:text-[19px]">{sub}</p>
    </div>
  );
}

export function Landing({ locale: l }: { locale: Locale }) {
  return (
    <Frame locale={l} page="home">
      <Hero locale={l} />
      <Intro locale={l} />
      <Features locale={l} />
      <ClothingSplit locale={l} />
      <Shops locale={l} />
      <Coming locale={l} />
      <Testimonials c={content(l)} />
      <HowToStart locale={l} />
      <PricingPreview locale={l} />
      <Faq locale={l} />
      <FinalCta locale={l} />
    </Frame>
  );
}

export function PricingPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const f = c.pricingPage.faq;
  const anyNull = site.plans.some((p) => p.priceBDT === null);
  const payment = site.features.find((x) => x.id === "payment");
  const faq = [
    { q: f.priceQ, a: anyNull ? f.priceAskA : f.priceSetA },
    { q: f.trialQ, a: site.trialDays !== null ? fill(f.trialSetA, { n: num(l, site.trialDays) }) : f.trialSoonA },
    { q: f.onlineQ, a: payment?.status === "ready" ? f.onlineReadyA : f.onlineSoonA },
  ];
  return (
    <Frame locale={l} page="pricing">
      <PageHead title={c.pricingPage.title} sub={c.pricingPage.sub} />
      <section className="wrap pb-16" aria-label={c.pricingPage.title}>
        <PlanCards locale={l} />
      </section>
      <section className="wrap section !pt-8" aria-labelledby="billing-title">
        <h2 id="billing-title" className="section-title mb-10">
          {c.pricingPage.faqTitle}
        </h2>
        <FaqList items={faq} />
      </section>
      <FinalCta locale={l} />
    </Frame>
  );
}

export function ClothingPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.clothingPage;
  const colours = ["bg-lime", "bg-sky", "bg-lavender"];
  return (
    <Frame locale={l} page="clothing">
      <PageHead title={p.title} sub={p.sub} />
      <section className="wrap pb-16" aria-label={c.clothing.mockAlt}>
        <figure className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <VariantMatrix m={c.mock} />
          <TransferCard m={c.mock} />
          <figcaption className="sr-only">
            {c.clothing.mockAlt} {p.transferAlt}
          </figcaption>
        </figure>
      </section>
      <section className="wrap section !pt-8">
        <div className="grid gap-4 lg:grid-cols-3">
          {p.sections.map((s, i) => (
            <Reveal as="article" i={i} key={s.title} className={`tile p-7 md:p-8 ${colours[i]}`}>
              <h2 className="text-[26px] leading-tight font-light tracking-[-0.03em]">{s.title}</h2>
              <ul className="mt-6 space-y-3 text-[16px] text-[#2a2d38]">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <Check size={18} strokeWidth={2} className="mt-1 shrink-0" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta locale={l} />
    </Frame>
  );
}

export function ContactPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.contactPage;
  const cta = primaryCta(l);
  const address = site.address[l];
  const rows = [
    { icon: MessageCircle, label: p.whatsapp, value: waDisplay, href: waLink(site.whatsappMessage[l]), ext: true },
    { icon: Phone, label: p.phone, value: site.phone, href: telHref(site.phone) },
    { icon: Mail, label: p.email, value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <Frame locale={l} page="contact">
      <PageHead title={p.title} sub={p.sub} />
      <section className="wrap pb-24" aria-label={p.title}>
        <div className="grid gap-4 md:grid-cols-3">
          {rows.map(({ icon: Icon, ...r }, i) => (
            <Reveal i={i} key={r.label}>
              <a
                href={r.href}
                {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass flex h-full flex-col gap-6 p-7"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--accent-soft)] text-accent-text">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-fg-3">{r.label}</span>
                  <span className="tnum text-[20px] break-all">{r.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        {(address || site.facebook) && (
          <div className="glass mt-4 flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between">
            {address && (
              <p className="flex gap-3">
                <MapPin size={22} strokeWidth={1.75} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />
                <span>
                  <span className="block text-fg-3">{p.address}</span>
                  {address}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.en || address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex min-h-11 items-center font-medium text-accent-text underline underline-offset-4"
                  >
                    {p.map}
                  </a>
                </span>
              </p>
            )}
            {site.facebook && (
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                {p.facebook}
              </a>
            )}
          </div>
        )}
        <div className="mt-10">
          <Cta href={cta.href}>{cta.label}</Cta>
        </div>
      </section>
    </Frame>
  );
}


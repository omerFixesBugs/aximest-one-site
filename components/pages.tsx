import { CheckCircle2, CircleCheck, Mail, MapPin, MessageCircle, Phone as PhoneIcon } from "lucide-react";
import type { ReactNode } from "react";
import { content, fill, industryLink, num, path, primaryCta, waLink, type Locale, type PageKey } from "@/lib/site";
import { site, type Group } from "@/site.config";
import { FaqList, FinalCta, Faq, HowToStart, PlanCards, PricingPreview, Testimonials, Trust } from "./closing";
import Footer, { telHref, waDisplay } from "./Footer";
import Header, { groups } from "./Header";
import { ModuleIcon } from "./icons";
import { AiBand, AppGrid, Apps, Bento, Chaos, FeatureTabs, Hero, Industries, IndustryGrid, Stats } from "./landing";
import { AiChat, CustomersCard, Dashboard, SocialPost, StoreCard, Studio, TransferCard, VariantMatrix } from "./mockups";
import { Aurora, Button, EarlyJoin, EarlyTag, GradTitle, LinkArrow, Photo, Reveal, Taka } from "./ui";

function Frame({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} page={page} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

/** Inner-page hero: soft aurora, eyebrow, gradient title, sub, CTA. */
function PageHero({ l, eyebrow, title, sub, cta = true }: { l: Locale; eyebrow?: string; title: ReactNode; sub: string; cta?: boolean }) {
  const p = primaryCta(l);
  return (
    <section className="relative isolate -mt-[76px] overflow-hidden pt-[140px] pb-16 md:pt-[180px] md:pb-24">
      <Aurora soft />
      <div className="wrap relative">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="h-hero max-w-[18ch] !text-[clamp(44px,6vw,80px)]">{title}</h1>
        <p className="lead mt-7 max-w-2xl">{sub}</p>
        {cta && (
          <div className="mt-10">
            <Button href={p.href}>{p.label}</Button>
          </div>
        )}
      </div>
    </section>
  );
}

export function Landing({ locale: l }: { locale: Locale }) {
  return (
    <Frame locale={l} page="home">
      <Hero locale={l} />
      <Stats locale={l} />
      <Apps locale={l} />
      <Chaos locale={l} />
      <FeatureTabs locale={l} />
      <Bento locale={l} />
      <AiBand locale={l} />
      <Industries locale={l} />
      <Trust locale={l} />
      <HowToStart locale={l} />
      <Testimonials locale={l} />
      <PricingPreview locale={l} />
      <Faq locale={l} />
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /platform: app grid, then one band per group */
function GroupVisual({ g, l }: { g: Group; l: Locale }) {
  const c = content(l);
  const m = c.mock;
  switch (g) {
    case "sell":
      return (
        <div className="photo relative aspect-[4/3]">
          <Photo name="cashier" alt={c.platformPage.cashierAlt} sizes="(min-width:1024px) 640px, 100vw" className="absolute inset-0" />
          <div aria-hidden="true" className="card absolute bottom-5 left-5 flex items-center gap-3 px-4 py-3 text-[14px]">
            <CircleCheck size={22} className="text-[var(--ok-dot)]" />
            <span>
              <span className="block text-fg-3">{c.hero.floats.sale}</span>
              <span className="text-[20px] leading-none">
                <Taka n={7420} />
              </span>
            </span>
          </div>
        </div>
      );
    case "stock":
      return (
        <div className="space-y-4">
          <div className="photo relative aspect-[16/9]">
            <Photo name="warehouse" alt={c.platformPage.warehouseAlt} sizes="(min-width:1024px) 640px, 100vw" className="absolute inset-0" />
          </div>
          <TransferCard m={m} />
        </div>
      );
    case "money":
      return <Dashboard m={m} />;
    case "people":
      return (
        <div className="space-y-4">
          <CustomersCard m={m} />
          <VariantMatrix m={m} compact />
        </div>
      );
    case "grow":
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <StoreCard m={m} l={l} />
          <SocialPost m={m} l={l} />
        </div>
      );
    case "ai":
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <AiChat m={m} l={l} />
          <Studio m={m} l={l} />
        </div>
      );
  }
}

export function PlatformPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.platformPage;
  return (
    <Frame locale={l} page="platform">
      <PageHero l={l} eyebrow={p.eyebrow} title={<GradTitle a={p.titleA} grad={p.titleGrad} b={p.titleB} />} sub={p.sub} />
      <section className="wrap pb-24" aria-label={p.eyebrow}>
        <AppGrid locale={l} seeAll={false} />
      </section>
      {groups.map((g, gi) => {
        const mods = site.modules.filter((m) => m.group === g);
        return (
          <section key={g} id={g} className={gi % 2 === 0 ? "bg-white" : ""} aria-labelledby={`${g}-title`}>
            <div className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={gi % 2 ? "lg:order-2" : ""}>
                <p className="eyebrow mb-4">{c.groups[g].name}</p>
                <h2 id={`${g}-title`} className="h-section">
                  {c.groups[g].line}
                </h2>
                <ul className="mt-10 space-y-6">
                  {mods.map((m, i) => (
                    <Reveal as="li" i={i} key={m.id} className="flex gap-4">
                      <span className={`squircle t-${m.tint}`}>
                        <ModuleIcon name={m.icon} />
                      </span>
                      <div>
                        <h3 className="flex flex-wrap items-center gap-2 text-[20px] font-medium">
                          {m.name[l]}
                          {m.status === "early" && <EarlyTag l={l} />}
                        </h3>
                        <p className="mt-1 text-fg-2">{m.line[l]}</p>
                        <EarlyJoin l={l} m={m} className="text-[16px]" />
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
              <figure className={gi % 2 ? "lg:order-1" : ""}>
                <GroupVisual g={g} l={l} />
                <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
              </figure>
            </div>
          </section>
        );
      })}
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /industries: photo cards, then a short section per industry */
export function IndustriesPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.industriesPage;
  const cta = primaryCta(l);
  const live = site.industries.filter((x) => x.status === "live");
  const early = site.industries.filter((x) => x.status === "early");
  return (
    <Frame locale={l} page="industries">
      <PageHero l={l} eyebrow={p.eyebrow} title={<GradTitle a={p.titleA} grad={p.titleGrad} b={p.titleB} />} sub={p.sub} />
      <section className="wrap pb-24" aria-label={p.eyebrow}>
        <IndustryGrid locale={l} />
      </section>
      {live.map((x, i) => (
        <section key={x.id} id={x.id} className={i % 2 === 0 ? "bg-white" : ""} aria-labelledby={`${x.id}-title`}>
          <div className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={`photo aspect-[4/3] ${i % 2 ? "lg:order-2" : ""}`}>
              <Photo name={x.photo} alt="" sizes="(min-width:1024px) 640px, 100vw" className="absolute inset-0" />
            </Reveal>
            <div>
              <span className="ready-tag">{c.tag.ready}</span>
              <h2 id={`${x.id}-title`} className="h-section mt-5">
                {x.name[l]}
              </h2>
              <p className="lead mt-4">{x.line[l]}</p>
              <ul className="mt-8 space-y-3">
                {(p.livePoints[x.id] ?? []).map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <CheckCircle2 size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href={cta.href}>{cta.label}</Button>
              </div>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap section" aria-labelledby="early-title">
        <div className="mb-12 max-w-3xl">
          <EarlyTag l={l} />
          <h2 id="early-title" className="h-section mt-5">
            {c.tag.early}
          </h2>
          <p className="lead mt-4">{p.earlyText}</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {early.map((x, i) => (
            <Reveal as="li" i={i % 3} key={x.id} id={x.id} className="card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Photo name={x.photo} alt="" sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="flex flex-wrap items-center gap-2 text-[20px] font-medium">
                  {x.name[l]}
                  <EarlyTag l={l} />
                </h3>
                <p className="mt-2 text-fg-2">{x.line[l]}</p>
                <LinkArrow href={industryLink(l, x.name[l])} className="mt-auto pt-3">
                  {c.cta.joinEarly}
                </LinkArrow>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /pricing */
export function PricingPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const pp = c.pricingPage;
  const f = pp.faq;
  const anyNull = site.plans.some((p) => p.priceBDT === null);
  const faq = [
    { q: f.priceQ, a: anyNull ? f.priceAskA : f.priceSetA },
    { q: f.trialQ, a: site.trialDays !== null ? fill(f.trialSetA, { n: num(l, site.trialDays) }) : f.trialEarlyA },
  ];
  const hasTable = site.plans.some((p) => p.modules.length > 0);
  return (
    <Frame locale={l} page="pricing">
      <PageHero l={l} title={<GradTitle a={pp.titleA} grad={pp.titleGrad} b={pp.titleB} />} sub={pp.sub} cta={false} />
      <section className="wrap pb-16" aria-label={c.pricing.title}>
        <PlanCards locale={l} />
      </section>
      <section className="wrap section !pt-12" aria-labelledby="compare-title">
        <h2 id="compare-title" className="h-section mb-4">
          {hasTable ? pp.tableTitle : pp.modulesTitle}
        </h2>
        {hasTable ? (
          <div className="card mt-10 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[16px]">
              <thead>
                <tr className="border-b border-divider">
                  <th scope="col" className="p-5 font-medium" />
                  {site.plans.map((p) => (
                    <th key={p.id} scope="col" className="p-5 font-medium">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {site.modules.map((m) => (
                  <tr key={m.id} className="border-b border-divider last:border-0">
                    <th scope="row" className="p-5 font-normal">
                      <span className="flex flex-wrap items-center gap-2">
                        {m.name[l]}
                        {m.status === "early" && <EarlyTag l={l} />}
                      </span>
                    </th>
                    {site.plans.map((p) => (
                      <td key={p.id} className="p-5">
                        {p.modules.includes(m.id) ? (
                          <CheckCircle2 size={20} className="text-accent" aria-label={pp.included} />
                        ) : (
                          <span className="text-fg-3" aria-label={pp.notIncluded}>
                            —
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <>
            <p className="lead mb-10 max-w-2xl">{pp.modulesNote}</p>
            <AppGrid locale={l} seeAll={false} />
          </>
        )}
      </section>
      <section className="wrap section !pt-8" aria-labelledby="billing-title">
        <h2 id="billing-title" className="h-section mb-10">
          {pp.faqTitle}
        </h2>
        <FaqList items={faq} />
      </section>
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /contact */
export function ContactPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.contactPage;
  const address = site.address[l];
  const rows = [
    { icon: MessageCircle, label: p.whatsapp, value: waDisplay, href: waLink(site.whatsappMessage[l]), ext: true, tint: "t-mint" },
    { icon: PhoneIcon, label: p.phone, value: site.phone, href: telHref(site.phone), tint: "t-sky" },
    { icon: Mail, label: p.email, value: site.email, href: `mailto:${site.email}`, tint: "t-lavender" },
  ];
  return (
    <Frame locale={l} page="contact">
      <PageHero l={l} title={p.title} sub={p.sub} cta={false} />
      <section className="wrap pb-24" aria-label={p.title}>
        <div className="grid gap-4 md:grid-cols-3">
          {rows.map(({ icon: Icon, ...r }, i) => (
            <Reveal i={i} key={r.label}>
              <a
                href={r.href}
                {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mod-tile card flex h-full flex-col gap-6 p-7"
              >
                <span className={`squircle ${r.tint}`}>
                  <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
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
          <div className="card mt-4 flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between">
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
              <Button href={site.facebook} variant="secondary">
                {p.facebook}
              </Button>
            )}
          </div>
        )}
      </section>
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /clothing → /industries#fashion (static host: meta refresh + link) */
export function RedirectPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const to = path(l, "industries", "#fashion");
  return (
    <Frame locale={l} page="clothing">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <section className="wrap grid min-h-[50vh] place-items-center py-24 text-center">
        <div>
          <h1 className="h-section">{c.redirect.text}</h1>
          <div className="mt-8">
            <LinkArrow href={to}>{c.redirect.link}</LinkArrow>
          </div>
        </div>
      </section>
    </Frame>
  );
}

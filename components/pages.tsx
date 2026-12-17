import { CheckCircle2, Mail, MapPin, MessageCircle, Phone as PhoneIcon } from "lucide-react";
import type { ReactNode } from "react";
import { content, fill, num, primaryCta, to, waLink, type Locale, type PageKey } from "@/lib/site";
import { site } from "@/site.config";
import { FaqList, FinalCta, Faq, PlanCards, PricingPreview, Testimonials } from "./closing";
import Footer, { telHref, waDisplay } from "./Footer";
import Header, { deptHref, groups } from "./Header";
import { Ai, Bento, Chaos, Cred, DeptPoints, DeptVisual, Hero, HowToStart, Industries, ModuleDirectory, Security, Story } from "./landing";
import { Button, EarlyJoin, EarlyTag, Icon, LinkArrow, ModuleCard, Reveal, Words } from "./ui";

export function Frame({ locale, page, here, children }: { locale: Locale; page: PageKey; here?: string; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} page={page} here={here} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

/** Inner-page hero: mono eyebrow, big title revealed by word, lead, CTA. */
export function PageHero({ l, eyebrow, title, sub, cta = true, children }: { l: Locale; eyebrow?: ReactNode; title: string; sub: string; cta?: boolean; children?: ReactNode }) {
  const p = primaryCta(l);
  return (
    <section className="relative overflow-hidden pt-[clamp(72px,10vw,160px)] pb-[clamp(64px,8vw,128px)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[30%] left-1/2 aspect-[2/1] w-[min(140vw,1600px)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(91_92_246/0.16),transparent)]" />
      <div className="wrap relative">
        {eyebrow && <div className="mono rise mb-7">{eyebrow}</div>}
        <h1 className="h-page max-w-[18ch]">
          <Words text={title} load />
        </h1>
        <p className="lead mt-8 max-w-2xl">{sub}</p>
        {cta && (
          <div className="rise mt-10 flex flex-wrap gap-3">
            <Button href={p.href}>{p.label}</Button>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* The landing page: the scroll story, in the order of BRIEF-v3 §4 */
export function Landing({ locale: l }: { locale: Locale }) {
  return (
    <Frame locale={l} page="home">
      <Hero locale={l} />
      <Cred locale={l} />
      <Story locale={l} />
      <ModuleDirectory locale={l} />
      <Chaos locale={l} />
      <Bento locale={l} />
      <Ai locale={l} />
      <Industries locale={l} />
      <div className="paper">
        <HowToStart locale={l} />
        <Security locale={l} />
        <Testimonials locale={l} />
        <PricingPreview locale={l} />
        <Faq locale={l} />
      </div>
      <FinalCta locale={l} />
    </Frame>
  );
}

/* /platform: every department, then the module directory */
export function PlatformPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.platformPage;
  return (
    <Frame locale={l} page="platform">
      <PageHero l={l} eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      <nav aria-label={p.eyebrow} className="wrap border-y border-[var(--line)]">
        <ul className="flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {groups.map((g) => (
            <li key={g}>
              <a href={"#" + g} className="nav-link whitespace-nowrap">
                {c.groups[g].name}
              </a>
            </li>
          ))}
          <li>
            <a href="#modules" className="nav-link whitespace-nowrap">
              {fill(c.mega.all, { n: num(l, site.modules.length) })}
            </a>
          </li>
        </ul>
      </nav>
      {groups.map((g, gi) => {
        const mods = site.modules.filter((m) => m.group === g);
        return (
          <section key={g} id={g} className="section border-b border-[var(--line)] last-of-type:border-0" aria-labelledby={`${g}-title`}>
            <div className={`wrap grid items-center gap-14 lg:gap-20 ${gi % 2 ? "lg:grid-cols-[1.4fr_0.9fr]" : "lg:grid-cols-[0.9fr_1.4fr]"}`}>
              <div className={gi % 2 ? "lg:order-2" : ""}>
                <p className="mono mb-6">
                  {num(l, gi + 1).padStart(2, l === "bn" ? "০" : "0")} · {c.groups[g].name}
                </p>
                <h2 id={`${g}-title`} className="h-section">
                  <Words text={c.story.items[g].title} />
                </h2>
                <DeptPoints g={g} l={l} className="mt-8 text-fg-2" />
                <ul className="mt-10 space-y-4 border-t border-[var(--line)] pt-8">
                  {mods.map((m) => (
                    <li key={m.id} className="flex gap-4">
                      <Icon name={m.icon} />
                      <div>
                        <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[18px] font-medium">
                          {m.name[l]}
                          {m.status === "early" && <EarlyTag l={l} />}
                        </h3>
                        <p className="mt-1 text-[16px] text-fg-2">{m.line[l]}</p>
                        <EarlyJoin l={l} m={m} className="text-[15px]" />
                      </div>
                    </li>
                  ))}
                </ul>
                <LinkArrow href={deptHref(l, g)} className="mt-8">
                  {fill(c.story.explore, { name: c.groups[g].name })}
                </LinkArrow>
              </div>
              <div className={`glow flex justify-center ${gi % 2 ? "lg:order-1" : ""}`}>
                <DeptVisual g={g} l={l} />
              </div>
            </div>
          </section>
        );
      })}
      <ModuleDirectory locale={l} />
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
      <PageHero l={l} title={pp.titleA + pp.titleGrad + pp.titleB} sub={pp.sub} cta={false} />
      <section className="wrap pb-16" aria-label={c.pricing.title}>
        <PlanCards locale={l} />
      </section>
      <section className="paper section" aria-labelledby="compare-title">
        <div className="wrap">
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
                          <CheckCircle2 size={20} className="text-accent-text" aria-label={pp.included} />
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
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {site.modules.map((m, i) => (
                <ModuleCard key={m.id} l={l} m={m} i={i} />
              ))}
            </ul>
          </>
        )}
        </div>
      </section>
      <section className="wrap section" aria-labelledby="billing-title">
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
    { icon: MessageCircle, label: p.whatsapp, value: waDisplay, href: waLink(site.whatsappMessage[l]), ext: true },
    { icon: PhoneIcon, label: p.phone, value: site.phone, href: telHref(site.phone) },
    { icon: Mail, label: p.email, value: site.email, href: `mailto:${site.email}` },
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
                className="card spot flex h-full flex-col gap-6 p-7"
              >
                <span className="tile">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="mono block">{r.label}</span>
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
                <MapPin size={22} strokeWidth={1.75} className="mt-1 shrink-0 text-fg-2" aria-hidden="true" />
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
  const dest = to(l, "/industries/fashion");
  return (
    <Frame locale={l} page="clothing">
      <meta httpEquiv="refresh" content={`0; url=${dest}`} />
      <section className="wrap grid min-h-[50vh] place-items-center py-24 text-center">
        <div>
          <h1 className="h-section">{c.redirect.text}</h1>
          <div className="mt-8">
            <LinkArrow href={dest}>{c.redirect.link}</LinkArrow>
          </div>
        </div>
      </section>
    </Frame>
  );
}

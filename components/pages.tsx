import { CheckCircle2, Mail, MapPin, MessageCircle, Phone as PhoneIcon } from "lucide-react";
import type { ReactNode } from "react";
import { content, fill, industryLink, num, path, primaryCta, waLink, type Locale, type PageKey } from "@/lib/site";
import { site } from "@/site.config";
import { FaqList, FinalCta, Faq, PlanCards, PricingPreview, Testimonials } from "./closing";
import Footer, { telHref, waDisplay } from "./Footer";
import Header, { deptHref, groups } from "./Header";
import { Ai, Bento, Chaos, Cred, DeptPoints, DeptVisual, Hero, HowToStart, Industries, ModuleDirectory, Security, Story } from "./landing";
import { Button, EarlyJoin, EarlyTag, Icon, LinkArrow, ModuleCard, Photo, ReadyTag, Reveal, Words } from "./ui";

function Frame({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} page={page} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

/** Inner-page hero: mono eyebrow, big title revealed by word, lead, CTA. */
function PageHero({ l, eyebrow, title, sub, cta = true }: { l: Locale; eyebrow?: string; title: string; sub: string; cta?: boolean }) {
  const p = primaryCta(l);
  return (
    <section className="relative overflow-hidden pt-[clamp(72px,10vw,160px)] pb-[clamp(64px,8vw,128px)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[30%] left-1/2 aspect-[2/1] w-[min(140vw,1600px)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(91_92_246/0.16),transparent)]" />
      <div className="wrap relative">
        {eyebrow && <p className="mono rise mb-7">{eyebrow}</p>}
        <h1 className="h-page max-w-[18ch]">
          <Words text={title} load />
        </h1>
        <p className="lead mt-8 max-w-2xl">{sub}</p>
        {cta && (
          <div className="rise mt-10">
            <Button href={p.href}>{p.label}</Button>
          </div>
        )}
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

/* /industries: photo cards, then a short section per industry */
export function IndustriesPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.industriesPage;
  const cta = primaryCta(l);
  const live = site.industries.filter((x) => x.status === "live");
  const early = site.industries.filter((x) => x.status === "early");
  return (
    <Frame locale={l} page="industries">
      <PageHero l={l} eyebrow={p.eyebrow} title={p.titleA + p.titleGrad + p.titleB} sub={p.sub} />
      {live.map((x, i) => (
        <section key={x.id} id={x.id} className={i % 2 === 0 ? "paper" : ""} aria-labelledby={`${x.id}-title`}>
          <div className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={`relative aspect-[4/3] overflow-hidden rounded-[20px] ${i % 2 ? "lg:order-2" : ""}`}>
              <Photo name={x.photo} alt="" sizes="(min-width:1024px) 640px, 100vw" className="graded absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <div>
              <ReadyTag l={l} />
              <h2 id={`${x.id}-title`} className="h-section mt-5">
                {x.name[l]}
              </h2>
              <p className="lead mt-4">{x.line[l]}</p>
              <ul className="mt-8 space-y-3">
                {(p.livePoints[x.id] ?? []).map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <CheckCircle2 size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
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
                <Photo name={x.photo} alt="" sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw" className="graded absolute inset-0 h-full w-full object-cover" />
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
      <PageHero l={l} title={pp.titleA + pp.titleGrad + pp.titleB} sub={pp.sub} cta={false} />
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

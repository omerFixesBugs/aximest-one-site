import { CheckCircle2, Mail, MapPin, MessageCircle, Phone as PhoneIcon, ArrowRight, FileSpreadsheet, Monitor, Store, Users } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { content, fill, num, pageId, to, waLink, type Locale, type PageKey } from "@/lib/site";
import { site } from "@/site.config";
import { FaqList, FinalCta, Faq, PlanCards, PricingPreview, Testimonials } from "./closing";
import Footer, { telHref, waDisplay } from "./Footer";
import Header, { deptHref, groups } from "./Header";
import { Ai, Bento, Chaos, Cred, DeptPoints, DeptVisual, Hero, HowToStart, Industries, ModuleDirectory, Security, Story } from "./landing";
import { Button, Ctas, EarlyJoin, Icon, LinkArrow, ModuleCard, Shot, Words } from "./ui";

export function Frame({ locale, page, here, children }: { locale: Locale; page: PageKey; here?: string; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} page={page} here={here} />
      <main id="main">{children}</main>
      <Footer locale={locale} pid={pageId(page, here)} />
    </>
  );
}

/** Inner-page hero: text on the left, `aside` (a shot, photo, panel or form) on the right; stacked on phones. */
export function PageHero({
  l, pid, eyebrow, title, sub, cta = true, children, aside,
}: { l: Locale; pid: string; eyebrow?: ReactNode; title: string; sub: string; cta?: boolean; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="page-hero relative overflow-hidden pt-[clamp(56px,8vw,128px)] pb-[clamp(64px,8vw,128px)]">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute -top-[30%] left-1/2 aspect-[2/1] w-[min(140vw,1600px)] -translate-x-1/2" />
      <div className={`wrap relative ${aside ? "grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 xl:gap-24" : ""}`}>
        <div className="min-w-0">
          {eyebrow && <div className="mono rise mb-7">{eyebrow}</div>}
          <h1 className={`h-page ${aside ? "h-page-split" : "max-w-[18ch]"}`}>
            <Words text={title} load />
          </h1>
          <p className="lead mt-8 max-w-2xl">{sub}</p>
          {cta && <Ctas l={l} pid={pid} className="rise mt-10" />}
          {children}
        </div>
        {aside && <div className="rise hero-aside relative min-w-0">{aside}</div>}
      </div>
    </section>
  );
}

/** A plain panel for heroes without a screen to show: a title and rows with icons. */
export function HeroPanel({ title, rows }: { title: string; rows: { icon: ReactNode; text: string; sub?: string }[] }) {
  return (
    <div className="card hero-panel overflow-hidden p-2">
      <p className="mono px-5 pt-4 pb-3">{title}</p>
      <ul className="grid gap-1.5">
        {rows.map((r, i) => (
          <li key={r.text} className="hero-panel-row flex items-center gap-4 rounded-[14px] bg-[var(--ink-0)] p-4" style={{ "--i": i } as CSSProperties}>
            <span className="tile tile-sm shrink-0">{r.icon}</span>
            <span className="min-w-0">
              <span className="block text-[16.5px] leading-snug font-medium">{r.text}</span>
              {r.sub && <span className="mt-0.5 block text-[14.5px] text-fg-2">{r.sub}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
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
      <FinalCta locale={l} pid="home" />
    </Frame>
  );
}

/* /platform: every department, then the module directory */
export function PlatformPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.platformPage;
  return (
    <Frame locale={l} page="platform">
      <PageHero l={l} pid="platform" eyebrow={p.eyebrow} title={p.title} sub={p.sub} aside={<Shot name="overview-dark" alt={c.hero.shotAlt} priority dots className="hero-bleed" />} />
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
      <FinalCta locale={l} pid="platform" />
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
    { q: f.trialQ, a: site.ctaMode === "signup" ? fill(f.trialSetA, { n: num(l, site.trialDays) }) : f.trialEarlyA },
  ];
  const hasTable = site.plans.some((p) => p.modules.length > 0);
  return (
    <Frame locale={l} page="pricing">
      <PageHero
        l={l}
        pid="pricing"
        title={pp.titleA + pp.titleGrad + pp.titleB}
        sub={pp.sub}
        cta={false}
        aside={
          <HeroPanel
            title={c.howPage.stages[1].title}
            rows={c.howPage.stages[1].points.map((t, i) => ({ icon: setupIcons[i], text: t }))}
          />
        }
      />
      <section className="wrap pb-16" aria-label={c.pricing.title}>
        <PlanCards locale={l} pid="pricing" h="h2" />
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
      <FinalCta locale={l} pid="pricing" />
    </Frame>
  );
}

const ic = (I: typeof Store) => <I size={16} strokeWidth={1.6} aria-hidden="true" />;
const setupIcons = [ic(FileSpreadsheet), ic(Store), ic(Users), ic(Monitor)];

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
      <PageHero
        l={l}
        pid="contact"
        title={p.title}
        sub={p.sub}
        cta={false}
        aside={
          <ul className="grid gap-3">
            {rows.map(({ icon: Ic, ...r }) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card spot lift flex items-center gap-5 p-5 md:p-6"
                >
                  <span className="tile shrink-0">
                    <Ic size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="mono block">{r.label}</span>
                    <span className="tnum block text-[20px] break-all">{r.value}</span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.5} className="arr ml-auto shrink-0 text-fg-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        }
      />
      <section className="wrap pb-24 empty:hidden">
        {(address || site.facebook) && (
          <div className="card flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between">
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
      <FinalCta locale={l} pid="contact" />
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

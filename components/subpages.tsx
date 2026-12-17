import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Globe,
  BadgePercent,
  Barcode,
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Database,
  FileSpreadsheet,
  FileText,
  History,
  IdCard,
  KeyRound,
  Landmark,
  Lock,
  Monitor,
  Printer,
  Receipt,
  ScanBarcode,
  ShieldCheck,
  Truck,
  UserCog,
  Wallet,
  WifiOff,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { content, fill, industryLink, meta, num, path, type Locale } from "@/lib/site";
import { site, type Group } from "@/site.config";
import { FinalCta } from "./closing";
import { DemoForm } from "./DemoForm";
import { deptHref } from "./Header";
import { AiChat, SocialPost, StoreCard, Studio } from "./mockups";
import { Frame, HeroPanel, PageHero } from "./pages";
import { ModuleIcon } from "./icons";
import { Button, EarlyJoin, Icon, IndustryCard, LinkArrow, ModuleCard, Photo, Reveal, Shot } from "./ui";
import shots from "@/lib/shots.json";

type ShotName = keyof typeof shots;
/** What illustrates a feature block: a crop of the real app, a tagged mockup, or an icon. `mod` marks the block as that module's. */
type Visual = {
  shot?: ShotName;
  mock?: "store" | "social" | "chat" | "studio";
  icon?: LucideIcon;
  mod?: string;
};

// Aligned by index with content(l).dept.items[g].features. Grow and AI are built from their modules.
const visuals: Record<Group, Visual[]> = {
  sell: [
    { shot: "crop-register-grid" },
    { shot: "crop-payments" },
    { shot: "crop-cart" },
    { icon: KeyRound },
    { icon: BadgePercent },
    { icon: Receipt },
    { shot: "crop-label-settings" },
    { icon: WifiOff, mod: "offline" },
  ],
  stock: [
    { shot: "crop-variants" },
    { shot: "crop-stock-row" },
    { shot: "crop-inventory-stats" },
    { shot: "crop-running-low" },
    { icon: ClipboardCheck },
    { icon: Truck },
    { icon: FileText },
    { icon: FileSpreadsheet },
  ],
  money: [
    { shot: "crop-profit" },
    { shot: "crop-money-in" },
    { icon: Landmark },
    { icon: Receipt },
    { shot: "crop-reports-tabs" },
    { shot: "crop-reports-summary" },
  ],
  people: [{ shot: "crop-owed" }, { icon: Wallet }, { icon: UserCog }, { icon: KeyRound }, { icon: IdCard }, { shot: "crop-people" }],
  grow: [{ mod: "shopify" }, { mod: "store", mock: "store" }, { mod: "messaging" }, { mod: "social", mock: "social" }],
  ai: [
    { mod: "assistant", mock: "chat" },
    { mod: "studio", mock: "studio" },
  ],
};
const related: Record<Group, Group[]> = {
  sell: ["stock", "money", "people"],
  stock: ["sell", "money"],
  money: ["sell", "people"],
  people: ["sell", "money"],
  grow: ["sell", "stock", "ai"],
  ai: ["money", "grow"],
};
const heroShot: Partial<Record<Group, ShotName>> = {
  sell: "register",
  stock: "inventory",
  money: "reports",
  people: "overview-light",
};

const mod = (id: string) => site.modules.find((m) => m.id === id)!;
const two = (l: Locale, n: number) => num(l, n).padStart(2, l === "bn" ? "০" : "0");

function Mock({ k, l }: { k: NonNullable<Visual["mock"]>; l: Locale }) {
  const c = content(l);
  const m = c.mock;
  const el = {
    store: <StoreCard m={m} />,
    social: <SocialPost m={m} />,
    chat: <AiChat m={m} />,
    studio: <Studio m={m} />,
  }[k];
  return (
    <figure className="w-full max-w-[440px]">
      {el}
      <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
    </figure>
  );
}

/** Numbered steps in three columns. */
function Steps({ l, title, steps }: { l: Locale; title: string; steps: { title: string; text: string }[] }) {
  return (
    <section className="paper section" aria-labelledby="steps-title">
      <div className="wrap">
        <h2 id="steps-title" className="h-section mb-12">
          {title}
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" i={i} key={s.title} className="bg-[var(--card)] p-7 md:p-9">
              <span className="num block text-[clamp(44px,4vw,64px)] leading-none font-medium text-fg-3">{two(l, i + 1)}</span>
              <span className="mt-8 block text-[21px] leading-snug font-medium tracking-[-0.02em]">{s.title}</span>
              <span className="mt-2 block text-fg-2">{s.text}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* /platform/[dept] */
export function DepartmentPage({ locale: l, g }: { locale: Locale; g: Group }) {
  const c = content(l);
  const d = c.dept;
  const it = d.items[g];
  const mods = site.modules.filter((m) => m.group === g);
  const name = c.groups[g].name;
  // Grow and AI have no feature copy: each module is a block.
  const blocks = (it.features.length ? it.features : mods.map((m) => ({ title: m.name[l], text: m.line[l] }))).map((f, i) => ({
    ...f,
    v: visuals[g][i] ?? {},
  }));
  const rows = blocks.filter((b) => b.v.shot || b.v.mock);
  const tiles = blocks.filter((b) => !b.v.shot && !b.v.mock);
  const hero = heroShot[g];

  return (
    <Frame locale={l} page="platform" here={"/platform/" + g}>
      <PageHero
        l={l}
        pid={"platform-" + g}
        eyebrow={`${name} · ${fill(d.modules, { n: num(l, mods.length) })}`}
        title={c.story.items[g].title}
        sub={c.groups[g].line}
        aside={
          hero ? (
            <Shot name={hero} alt={`${name}: ${c.story.items[g].title}`} priority dots className="hero-bleed" />
          ) : (
            // Grow and AI: their mockups are in the detail rows; the hero lists the modules.
            <HeroPanel
              title={fill(d.modulesTitle, { name })}
              rows={mods.map((m) => ({ icon: <ModuleIcon name={m.icon} size={16} />, text: m.name[l], sub: m.line[l] }))}
            />
          )
        }
      />

      <section className="wrap section !pt-8" aria-labelledby="solves-title">
        <div className="grid gap-8 border-t border-[var(--line)] pt-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="solves-title" className="mono">
            {d.solvesTitle}
          </h2>
          <Reveal>
            <p className="text-[clamp(22px,2.4vw,34px)] leading-[1.3] tracking-[-0.02em]">{it.solves}</p>
          </Reveal>
        </div>
      </section>

      <section className="wrap section !pt-0" aria-labelledby="detail-title">
        <h2 id="detail-title" className="h-section mb-12">
          {d.detailTitle}
        </h2>
        <div className="space-y-4">
          {rows.map((b, i) => {
            const wide = b.v.shot && shots[b.v.shot].w / shots[b.v.shot].h > 3;
            return (
              <Reveal
                key={b.title}
                className={`card grid items-center gap-8 overflow-hidden p-6 md:p-10 ${wide ? "" : "lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"}`}
              >
                <Feature l={l} b={b} className={!wide && i % 2 ? "lg:order-2" : ""} />
                <div className="flex justify-center">{b.v.shot ? <Shot name={b.v.shot} alt="" className="w-full" /> : <Mock k={b.v.mock!} l={l} />}</div>
              </Reveal>
            );
          })}
        </div>
        {tiles.length > 0 && (
          <ul className={`mt-4 grid gap-4 sm:grid-cols-2 ${tiles.length === 2 ? "" : tiles.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {tiles.map((b, i) => {
              const Ic = b.v.icon ?? null;
              return (
                <Reveal as="li" i={i} key={b.title} className="card spot flex flex-col gap-6 p-6 md:p-7">
                  {Ic ? (
                    <span className="tile">
                      <Ic size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  ) : (
                    b.v.mod && <Icon name={mod(b.v.mod).icon} />
                  )}
                  <Feature l={l} b={b} />
                </Reveal>
              );
            })}
          </ul>
        )}
      </section>

      <Steps l={l} title={d.stepsTitle} steps={it.steps} />

      {it.features.length > 0 && (
        <section className="wrap section" aria-labelledby="mods-title">
          <h2 id="mods-title" className="h-section mb-12">
            {fill(d.modulesTitle, { name })}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mods.map((m, i) => (
              <ModuleCard key={m.id} l={l} m={m} i={i} />
            ))}
          </ul>
        </section>
      )}

      <section className={`wrap section ${it.features.length ? "!pt-0" : ""}`} aria-labelledby="rel-title">
        <h2 id="rel-title" className="mono mb-6">
          {d.relatedTitle}
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {related[g].map((r, i) => (
            <Reveal as="li" i={i} key={r}>
              <a href={deptHref(l, r)} className="card spot group flex h-full flex-col gap-3 p-7">
                <span className="mono">{c.groups[r].name}</span>
                <span className="text-[21px] leading-snug font-medium tracking-[-0.02em]">{c.story.items[r].title}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[15px] font-medium text-accent-text">
                  {fill(c.story.explore, { name: c.groups[r].name })}
                  <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta locale={l} pid={"platform-" + g} />
    </Frame>
  );
}

/** Title, text, and the Early access tag + join link when the block belongs to an early module. */
function Feature({ l, b, className = "" }: { l: Locale; b: { title: string; text: string; v: Visual }; className?: string }) {
  const m = b.v.mod ? mod(b.v.mod) : null;
  return (
    <div className={className}>
      <h3 className="h-card">{b.title}</h3>
      <p className="mt-3 text-fg-2">{b.text}</p>
      {m && <EarlyJoin l={l} m={m} className="mt-4 text-[15px]" />}
    </div>
  );
}

/* /industries */
export function IndustriesPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.industriesPage;
  return (
    <Frame locale={l} page="industries">
      <PageHero
        l={l}
        pid="industries"
        eyebrow={p.eyebrow}
        title={p.titleA + p.titleGrad + p.titleB}
        sub={p.sub}
        aside={
          <div className="photo-stack relative mx-auto aspect-[5/4] w-full max-w-[620px]" aria-hidden="true">
            {site.industries.slice(0, 3).map((x, i) => (
              <div key={x.id} className="photo-stack-item absolute overflow-hidden rounded-[20px] border border-[var(--line)]" data-i={i}>
                <Photo name={x.photo} alt="" priority={i === 0} sizes="(min-width: 1024px) 30vw, 60vw" className="graded h-full w-full object-cover" />
              </div>
            ))}
          </div>
        }
      />
      <section className="wrap pb-[clamp(64px,8vw,120px)]" aria-label={p.eyebrow}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.industries.map((x, i) => (
            <Reveal as="li" i={i % 4} key={x.id}>
              <IndustryCard l={l} x={x} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw" />
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta locale={l} pid="industries" />
    </Frame>
  );
}

/* /industries/[id] */
export function IndustryPage({ locale: l, id }: { locale: Locale; id: string }) {
  const c = content(l);
  const p = c.industryPage;
  const x = site.industries.find((i) => i.id === id)!;
  const name = x.name[l];
  const isEarly = x.status === "early";
  const others = site.industries
    .filter((i) => i.id !== id && i.status === "live")
    .concat(site.industries.filter((i) => i.id !== id && i.status === "early"))
    .slice(0, 4);
  const cards = isEarly ? [] : [...p.modules[id].map(mod), ...(x.planned ?? [])];
  const today = isEarly ? [...p.today, ...(p.todayExtra[id] ? [p.todayExtra[id]] : [])] : [];

  return (
    <Frame locale={l} page="industries" here={"/industries/" + id}>
      <PageHero
        l={l}
        pid={"industries-" + id}
        eyebrow={c.industriesPage.eyebrow}
        title={name}
        sub={isEarly ? fill(p.earlyText, { name }) : x.line[l]}
        cta={!isEarly}
        aside={
          <div className="zoom relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--line)] lg:aspect-[4/4.2]">
            <Photo name={x.photo} alt="" priority sizes="(min-width: 1024px) 50vw, 92vw" className="graded absolute inset-0 h-full w-full object-cover" />
          </div>
        }
      >
        {isEarly && (
          <div className="rise mt-10">
            <Button href={industryLink(l, name)}>{c.cta.joinEarly}</Button>
          </div>
        )}
      </PageHero>

      {isEarly ? (
        <section className="wrap section !pt-0" aria-labelledby="today-title">
          <div className="grid gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <p className="mono mb-5">{p.earlyTitle}</p>
              <h2 id="today-title" className="h-section">
                {p.todayTitle}
              </h2>
            </div>
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {today.map((t, i) => (
                <Reveal as="li" i={i} key={t} className="flex gap-4 py-5 text-[18px]">
                  <CheckCircle2 size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                  {t}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <>
          <section className="wrap section !pt-0" aria-labelledby="flow-title">
            <h2 id="flow-title" className="h-section mb-12">
              {p.workflowsTitle}
            </h2>
            <ol className={`grid gap-4 sm:grid-cols-2 ${p.workflows[id].length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {p.workflows[id].map((w, i) => (
                <Reveal as="li" i={i} key={w.title} className="card flex flex-col gap-8 p-6 md:p-7">
                  <span className="num text-[40px] leading-none font-medium text-fg-3">{two(l, i + 1)}</span>
                  <span>
                    <span className="block text-[20px] leading-snug font-medium tracking-[-0.02em]">{w.title}</span>
                    <span className="mt-2 block text-fg-2">{w.text}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </section>
          <section className="paper section" aria-labelledby="imods-title">
            <div className="wrap">
              <h2 id="imods-title" className="h-section mb-12">
                {p.modulesTitle}
              </h2>
              <ul className={`grid gap-4 sm:grid-cols-2 ${cards.length % 4 === 0 && cards.length % 3 !== 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {cards.map((m, i) => (
                  <ModuleCard key={m.id} l={l} m={m} i={i} />
                ))}
              </ul>
              <LinkArrow href={path(l, "platform")} className="mt-8">
                {c.cta.seePlatform}
              </LinkArrow>
            </div>
          </section>
        </>
      )}

      <section className="wrap section" aria-labelledby="others-title">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="others-title" className="h-section">
            {p.others}
          </h2>
          <LinkArrow href={path(l, "industries")}>{c.cta.seeIndustries}</LinkArrow>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o, i) => (
            <Reveal as="li" i={i} key={o.id}>
              <IndustryCard l={l} x={o} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw" />
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta locale={l} pid={"industries-" + id} />
    </Frame>
  );
}

/* /how-it-works */
const needIcons: LucideIcon[] = [Monitor, ScanBarcode, Printer, Barcode, Wifi];

export function HowItWorksPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.howPage;
  return (
    <Frame locale={l} page="how">
      <PageHero
        l={l}
        pid="how-it-works"
        eyebrow={p.eyebrow}
        title={p.title}
        sub={p.sub}
        aside={
          <div className="zoom relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--line)] lg:aspect-[4/4.2]">
            <Photo
              name="setup"
              alt={c.start.photoAlt}
              priority
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="graded absolute inset-0 h-full w-full object-cover"
            />
          </div>
        }
      />
      <section className="wrap section !pt-0" aria-label={p.eyebrow}>
        <ol className="border-t border-[var(--line)]">
          {p.stages.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid gap-6 border-b border-[var(--line)] py-12 md:grid-cols-[120px_1fr_1fr] md:gap-10 md:py-16">
              <span className="num text-[clamp(48px,5vw,80px)] leading-none font-medium text-fg-3">{two(l, i + 1)}</span>
              <div>
                <h2 className="h-card !text-[clamp(24px,2.4vw,34px)]">{s.title}</h2>
                <p className="mt-3 max-w-md text-fg-2">{s.text}</p>
              </div>
              <ul className="space-y-3 md:pt-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <CheckCircle2 size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="paper section" aria-labelledby="need-title">
        <div className="wrap">
          <h2 id="need-title" className="h-section mb-12">
            {p.needTitle}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {p.need.map((n, i) => {
              const Ic = needIcons[i] ?? Monitor;
              return (
                <Reveal as="li" i={i} key={n.title} className="card flex flex-col gap-6 p-6">
                  <span className="tile">
                    <Ic size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[18px] leading-snug font-medium">{n.title}</span>
                    <span className="mt-1.5 block text-[15.5px] text-fg-2">{n.text}</span>
                  </span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
      <FinalCta locale={l} pid="how-it-works" />
    </Frame>
  );
}

/* /security */
const secIcons: LucideIcon[] = [UserCog, KeyRound, Lock, Database, CloudUpload, ShieldCheck];
const roleIcons = [Crown, BadgeCheck, ScanBarcode, Globe].map((I, i) => <I key={i} size={16} strokeWidth={1.6} aria-hidden="true" />);

export function SecurityPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.securityPage;
  return (
    <Frame locale={l} page="security">
      <PageHero
        l={l}
        pid="security"
        eyebrow={p.eyebrow}
        title={p.title}
        sub={p.sub}
        aside={<HeroPanel title={p.rolesTitle} rows={p.roles.map((r, i) => ({ icon: roleIcons[i], text: r.name, sub: r.text }))} />}
      />
      <section className="wrap section !pt-0" aria-label={p.eyebrow}>
        {/* An editorial list, not a wall of cards: icon, title and text on one ruled line each */}
        <ul className="grid border-t border-[var(--line)] md:grid-cols-2 md:gap-x-16">
          {p.items.map((it, i) => {
            const Ic = secIcons[i] ?? ShieldCheck;
            return (
              <Reveal as="li" i={i % 2} key={it.title} className="flex gap-5 border-b border-[var(--line)] py-8">
                <span className="tile">
                  <Ic size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[21px] leading-snug font-medium tracking-[-0.02em]">{it.title}</span>
                  <span className="mt-1.5 block max-w-[46ch] text-fg-2">{it.text}</span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </section>
      <section className="paper section" aria-labelledby="audit-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <span className="tile mb-8">
              <History size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 id="audit-title" className="h-section">
              {p.auditTitle}
            </h2>
            <p className="lead mt-5">{p.auditText}</p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
            {p.audit.map((a, i) => (
              <Reveal as="li" i={i % 2} key={a} className="flex items-center gap-4 bg-[var(--card)] p-6 text-[18px]">
                <History size={17} strokeWidth={1.5} className="shrink-0 text-accent-text" aria-hidden="true" />
                {a}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta locale={l} pid="security" />
    </Frame>
  );
}

/** First sentences of s that fit a meta description. */
const short = (s: string) => s.split(/(?<=[.।])\s+/).reduce((a, x) => (a && (a + " " + x).length > 160 ? a : a ? a + " " + x : x), "");

export const deptMeta = (l: Locale, g: Group) => {
  const c = content(l);
  return meta(l, "/platform/" + g, `${c.groups[g].name}: ${c.story.items[g].title} | Aximest One`, short(c.dept.items[g].solves));
};
export const industryMeta = (l: Locale, id: string) => {
  const c = content(l);
  const x = site.industries.find((i) => i.id === id)!;
  const d = x.status === "early" ? fill(c.industryPage.earlyText, { name: x.name[l] }) : x.line[l];
  return meta(l, "/industries/" + id, `${x.name[l]} | Aximest One`, short(d));
};

/* /demo: the "Start a demo" form */
export function DemoPage({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const p = c.demoPage;
  return (
    <Frame locale={l} page="demo">
      <PageHero
        l={l}
        pid="demo"
        eyebrow={p.eyebrow}
        title={p.title}
        sub={p.sub}
        cta={false}
        aside={<DemoForm t={p} types={site.industries.map((x) => x.name[l])} action={site.demoUrl} whatsapp={site.whatsapp} lang={l} />}
      >
        <ul className="rise mt-10 space-y-3">
          {p.points.map((t) => (
            <li key={t} className="flex gap-3 text-[17px]">
              <CheckCircle2 size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>
    </Frame>
  );
}

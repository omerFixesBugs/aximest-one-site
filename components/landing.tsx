import {
  ArrowRight, BadgePercent, Barcode, CheckCircle2, CircleCheck, FileSpreadsheet, History, KeyRound, ShieldCheck, Sparkles, TriangleAlert, Wallet,
} from "lucide-react";
import type { CSSProperties } from "react";
import { content, earlyLink, fill, industryLink, num, path, primaryCta, taka, type Locale } from "@/lib/site";
import { site, type Group, type Industry } from "@/site.config";
import { groups } from "./Header";
import { ModuleIcon } from "./icons";
import {
  AiChat, CustomersCard, Dashboard, Phone, Register, SocialPost, StoreCard, Studio, TransferCard, VariantMatrix,
} from "./mockups";
import Tabs from "./Tabs";
import {
  Aurora, Button, EarlyTag, GradTitle, LinkArrow, ModuleTile, Photo, Reveal, SectionHead, Taka,
} from "./ui";

const earlyCount = site.modules.filter((m) => m.status === "early").length;
const mod = (id: string) => site.modules.find((m) => m.id === id)!;

/* 1. Hero: full-bleed aurora, headline, dashboard with floating cards */
export function Hero({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const h = c.hero;
  const cta = primaryCta(l);
  const float = (depth: number, delay: string) => ({ "--depth": `${depth}px`, "--delay": delay }) as CSSProperties;
  return (
    <section data-parallax className="relative isolate -mt-[76px] overflow-hidden pt-[124px] pb-16 md:pt-[148px] md:pb-24" aria-labelledby="hero-title">
      <Aurora />
      <div className="wrap relative text-center">
        <a href={path(l, "platform", "#grow")} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-[24px] border border-white bg-white/70 py-1.5 pr-4 pl-1.5 text-[14px] shadow-[var(--shadow)] hover:bg-white">
          <span className="early-tag shrink-0">{c.tag.early}</span>
          <span className="text-left text-fg-2">{h.announcement.replace(/^[^:]+:\s*/, "")}</span>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" className="shrink-0" />
        </a>
        <h1 id="hero-title" className="h-hero mx-auto mt-8 max-w-[11.5em]">
          <GradTitle a={h.titleA} grad={h.titleGrad} b={h.titleB} />
        </h1>
        <p className="lead mx-auto mt-7 max-w-2xl">{h.sub}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={path(l, "platform")} variant="secondary">
            {c.cta.explore}
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[15px] text-fg-2">
          {h.small.map((s) => (
            <li key={s} className="flex items-center gap-1.5">
              <CheckCircle2 size={16} strokeWidth={2} className="text-accent" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <figure className="wrap-wide relative mt-14 md:mt-20">
        <div className="rise relative mx-auto max-w-[1180px]">
          <Dashboard m={c.mock} />
          <div aria-hidden="true">
            <div className="float-card -top-8 -left-2 hidden md:block xl:-left-16" style={float(14, "0s")}>
              <div className="card flex items-center gap-3 px-4 py-3 text-[14px]">
                <CircleCheck size={22} className="text-[var(--ok-dot)]" />
                <span>
                  <span className="block text-fg-3">{h.floats.sale}</span>
                  <span className="text-[20px] leading-none"><Taka n={7420} /></span>
                </span>
              </div>
            </div>
            <div className="float-card top-[38%] -right-2 hidden md:block xl:-right-14" style={float(-18, "1.2s")}>
              <div className="card flex items-center gap-3 px-4 py-3 text-[14px]">
                <TriangleAlert size={20} className="text-[var(--warn-dot)]" />
                {h.floats.low}
              </div>
            </div>
            <div className="float-card -bottom-6 left-[6%] hidden lg:block" style={float(10, "2.1s")}>
              <div className="card flex items-center gap-3 px-4 py-3 text-[14px]">
                <Wallet size={20} className="text-accent" />
                <span>
                  {h.floats.due} <span className="tnum font-medium">{taka(12000)}</span>
                </span>
              </div>
            </div>
            <div className="float-card -top-10 right-[8%] hidden lg:block" style={float(-12, "0.6s")}>
              <div className="card max-w-[300px] px-4 py-3 text-[14px]">
                <span className="mb-1.5 flex items-center gap-2">
                  <Sparkles size={15} className="text-[#7c3aed]" />
                  <EarlyTag l={l} />
                </span>
                {h.floats.ai}
              </div>
            </div>
          </div>
        </div>
        <figcaption className="sr-only">
          {h.mockAlt} {c.a11y.mockupNote}
        </figcaption>
      </figure>
    </section>
  );
}

/* 2. Stats band */
export function Stats({ locale: l }: { locale: Locale }) {
  const s = content(l).stats;
  const items = [
    { n: site.modules.length, label: s.modules, note: fill(s.modulesNote, { n: num(l, earlyCount) }) },
    { n: 1, label: s.login },
    { n: 2, label: s.languages },
    { n: 0, label: s.installs },
  ];
  return (
    <section aria-label={s.label} className="border-y border-divider bg-white">
      <ul className="wrap-wide grid grid-cols-2 lg:grid-cols-4">
        {items.map((x, i) => (
          <Reveal as="li" i={i} key={x.label} className={`px-2 py-10 text-center md:py-14 ${i % 2 ? "border-l border-divider" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-divider lg:border-t-0" : ""}`}>
            <span className="block">
              <span className="num grad-text text-[56px] leading-none md:text-[80px]" data-count={x.n}>
                {num(l, x.n)}
              </span>
              <span className="text-[20px] md:text-[24px]">
                {l === "bn" && x.label.startsWith("টি") ? "" : " "}
                {x.label}
              </span>
            </span>
            {x.note && <span className="mt-2 block text-[15px] text-fg-3">{x.note}</span>}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* 3. App grid */
export function AppGrid({ locale: l, seeAll = true }: { locale: Locale; seeAll?: boolean }) {
  const c = content(l);
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {site.modules.map((m, i) => (
        <ModuleTile key={m.id} l={l} m={m} i={i % 6} />
      ))}
      {seeAll && (
        <Reveal as="li" i={5}>
          <a href={path(l, "platform")} className="mod-tile flex h-full min-h-[120px] items-center justify-between gap-4 rounded-[28px] p-6 text-[19px] font-medium text-white" style={{ background: "var(--grad-button)" }}>
            {c.cta.seePlatform}
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/20">
              <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      )}
    </ul>
  );
}

export function Apps({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section id="platform" className="wrap section" aria-labelledby="apps-title">
      <SectionHead id="apps-title" eyebrow={c.apps.eyebrow} title={c.apps.title} sub={c.apps.sub} />
      <AppGrid locale={l} />
    </section>
  );
}

/* 4. Replace the chaos */
const chipPos = [
  "rotate-[-6deg]", "rotate-[4deg] translate-y-3", "rotate-[-2deg] -translate-y-1", "rotate-[7deg] translate-y-2", "rotate-[-5deg]", "rotate-[3deg] -translate-y-2",
];
export function Chaos({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="chaos-title">
      <div className="wrap section">
        <SectionHead id="chaos-title" eyebrow={c.chaos.eyebrow} title={c.chaos.title} sub={c.chaos.sub} center />
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal className="flex flex-wrap justify-center gap-3 lg:justify-end">
            {c.chaos.chips.map((x, i) => (
              <span key={x} className={`rounded-[14px] border border-dashed border-[rgba(17,18,24,0.2)] bg-[#f6f7fb] px-4 py-3 text-[16px] text-fg-2 ${chipPos[i]}`}>
                {x}
              </span>
            ))}
          </Reveal>
          <div className="flow-arrow mx-auto grid h-14 w-14 rotate-90 place-items-center rounded-full text-white lg:rotate-0" style={{ background: "var(--grad-button)" }} aria-hidden="true">
            <ArrowRight size={24} strokeWidth={2} />
          </div>
          <Reveal i={2} className="card mx-auto w-full max-w-md p-7">
            <p className="flex items-center gap-2 text-[20px] font-medium">
              <span className="h-3 w-3 rounded-full" style={{ background: "var(--grad-primary)" }} />
              {c.mock.chaosCard}
            </p>
            <div className="mt-5 grid grid-cols-6 gap-2">
              {site.modules.filter((m) => m.status === "live").map((m) => (
                <span key={m.id} className={`squircle !h-10 !w-full !rounded-[12px] t-${m.tint}`} aria-hidden="true">
                  <ModuleIcon name={m.icon} size={18} />
                </span>
              ))}
            </div>
            <p className="mt-5 text-fg-2">{c.chaos.card}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 5. Interactive tabs */
const tabGroup: Record<string, Group> = { sell: "sell", stock: "stock", money: "money", customers: "people", grow: "grow", ai: "ai" };

function ProfitCard({ l }: { l: Locale }) {
  const m = content(l).mock;
  return (
    <div aria-hidden="true" className="card p-5 text-[14px]">
      <span className="font-medium">{m.dash.profit}</span>
      <div className="mt-1 text-[40px] leading-none">
        <Taka n={21380} />
      </div>
      <div className="mt-4 flex h-24 items-end gap-2">
        {[40, 55, 47, 68, 62, 80, 74].map((v, i) => (
          <span key={i} className="flex-1 rounded-t-[6px]" style={{ height: `${v}%`, background: i === 5 ? "var(--grad-button)" : "#e3e4fd" }} />
        ))}
      </div>
    </div>
  );
}

function TabVisual({ k, l }: { k: string; l: Locale }) {
  const m = content(l).mock;
  switch (k) {
    case "sell":
      return <Register m={m} />;
    case "stock":
      return (
        <div className="space-y-4">
          <VariantMatrix m={m} />
          <TransferCard m={m} />
        </div>
      );
    case "money":
      return (
        <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
          <Phone m={m} className="mx-auto" />
          <ProfitCard l={l} />
        </div>
      );
    case "customers":
      return <CustomersCard m={m} />;
    case "grow":
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <StoreCard m={m} l={l} />
          <SocialPost m={m} l={l} />
        </div>
      );
    default:
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <AiChat m={m} l={l} />
          <Studio m={m} l={l} />
        </div>
      );
  }
}

export function FeatureTabs({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const entries = Object.entries(c.tabs.items);
  return (
    <section className="wrap-wide section" aria-labelledby="tabs-title">
      <SectionHead id="tabs-title" eyebrow={c.tabs.eyebrow} title={c.tabs.title} center />
      <Tabs labels={entries.map(([, t]) => t.label)} label={c.tabs.title}>
        {entries.map(([k, t]) => {
          const earlyMods = (t.pointModules ?? []).map(mod).filter((m) => m.status === "early");
          return (
            <div key={k} className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
              <div>
                <h3 className="h-section !text-[clamp(30px,3.4vw,44px)]">{t.title}</h3>
                <ul className="mt-8 space-y-4">
                  {t.points.map((p, i) => {
                    const pm = t.pointModules?.[i];
                    return (
                      <li key={p} className="flex gap-3">
                        <CheckCircle2 size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        <span>
                          {p}
                          {pm && mod(pm).status === "early" && (
                            <>
                              {" "}
                              <EarlyTag l={l} />
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex flex-wrap gap-x-6">
                  <LinkArrow href={path(l, "platform", "#" + tabGroup[k])}>
                    {c.cta.learnMore}
                    <span className="sr-only">: {t.label}</span>
                  </LinkArrow>
                  {earlyMods.length > 0 && (
                    <LinkArrow href={earlyLink(l, [...new Set(earlyMods.map((m) => m.name[l]))].join(", "))}>{c.cta.joinEarly}</LinkArrow>
                  )}
                </div>
              </div>
              <figure>
                <TabVisual k={k} l={l} />
                <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
              </figure>
            </div>
          );
        })}
      </Tabs>
    </section>
  );
}

/* 6. Bento */
export function Bento({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const t = c.bento.tiles;
  const msg = mod("messaging");
  const head = (x: { title: string; text: string }) => (
    <>
      <h3 className="h-card">{x.title}</h3>
      <p className="mt-2 text-[15px] text-fg-2">{x.text}</p>
    </>
  );
  return (
    <section className="wrap section" aria-labelledby="bento-title">
      <SectionHead id="bento-title" eyebrow={c.bento.eyebrow} title={c.bento.title} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Reveal className="photo photo-shade min-h-[420px] md:row-span-2 lg:col-span-2">
          <Photo name="owner-phone" alt="" sizes="(min-width:1024px) 640px, 100vw" className="absolute inset-0" />
          <Phone m={c.mock} className="absolute top-8 right-6 z-[1] hidden scale-90 sm:block" />
          <div className="absolute inset-x-0 bottom-0 z-[1] p-7 text-white">
            <h3 className="h-card">{t.profit.title}</h3>
            <p className="mt-2 max-w-sm text-[15px] text-white/90">{t.profit.text}</p>
          </div>
        </Reveal>
        <Reveal i={1} className="card flex flex-col gap-5 p-7 lg:col-span-2">
          <div>{head(t.sizes)}</div>
          <VariantMatrix m={c.mock} compact />
        </Reveal>
        <Reveal i={2} className="card flex flex-col justify-between gap-5 p-7">
          <div>{head(t.transfers)}</div>
          <TransferCard m={c.mock} />
        </Reveal>
        <Reveal i={3} className="card flex flex-col gap-4 p-7">
          <div>{head(t.dues)}</div>
          <p className="mt-auto flex flex-col items-start gap-2 rounded-[18px] bg-[#f6f3ff] p-4 text-[15px]">
            {msg.status === "early" && <EarlyTag l={l} />}
            {t.dues.early}
          </p>
        </Reveal>
        <Reveal i={0} className="card flex flex-col gap-5 p-7">
          <div className="flex gap-2" aria-hidden="true">
            {[ShieldCheck, KeyRound, History].map((I, i) => (
              <span key={i} className={`squircle squircle-sm ${["t-rose", "t-pink", "t-lavender"][i]}`}>
                <I size={19} strokeWidth={1.75} />
              </span>
            ))}
          </div>
          <div>{head(t.staff)}</div>
        </Reveal>
        <Reveal i={1} className="card flex flex-col gap-5 p-7">
          <div className="flex flex-wrap gap-2" aria-hidden="true">
            <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-[14px] font-medium text-[#92400e]">−10%</span>
            <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-[14px] font-medium text-[#92400e]">2 + 1</span>
            <BadgePercent size={26} strokeWidth={1.75} className="text-[#d97706]" />
          </div>
          <div>{head(t.offers)}</div>
        </Reveal>
        <Reveal i={2} className="card flex flex-col gap-5 p-7">
          <span className="squircle squircle-sm t-mint" aria-hidden="true">
            <FileSpreadsheet size={19} strokeWidth={1.75} />
          </span>
          <div>{head(t.excel)}</div>
        </Reveal>
        <Reveal i={3} className="card flex flex-col gap-5 p-7">
          <div aria-hidden="true" className="w-fit rounded-[10px] border border-divider bg-white px-3 py-2 text-[12px] shadow-sm">
            <span className="block font-medium">{c.mock.matrix.product} · M</span>
            <Barcode size={84} strokeWidth={1.25} className="-my-2" />
            <span className="tnum block">{taka(1650)}</span>
          </div>
          <div>{head(t.labels)}</div>
        </Reveal>
      </div>
    </section>
  );
}

/* 7. AI band (dark) */
export function AiBand({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const ids = ["assistant", "social", "studio"] as const;
  const mods = ids.map(mod);
  const visual = { assistant: AiChat, social: SocialPost, studio: Studio };
  return (
    <section className="dark-band" aria-labelledby="ai-title">
      <Aurora soft />
      <div className="wrap section">
        <SectionHead id="ai-title" eyebrow={c.ai.eyebrow} title={<GradTitle a={c.ai.titleA} grad={c.ai.titleGrad} b={c.ai.titleB} />} sub={c.ai.sub} center className="[&_.lead]:text-dark-fg-2" />
        <div className="grid gap-5 lg:grid-cols-3">
          {mods.map((m, i) => {
            const V = visual[m.id as (typeof ids)[number]];
            return (
              <Reveal as="article" i={i} key={m.id} className="card-dark flex flex-col p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className={`squircle squircle-sm t-${m.tint}`}>
                    <ModuleIcon name={m.icon} size={20} />
                  </span>
                  <h3 className="text-[19px] font-medium">{m.name[l]}</h3>
                  {m.status === "early" && <span className="ml-auto"><EarlyTag l={l} /></span>}
                </div>
                <p className="mt-3 text-[15px] text-dark-fg-2">{m.line[l]}</p>
                <div className="mt-6 mb-6">
                  <V m={c.mock} l={l} dark />
                </div>
                {m.status === "early" && (
                  <a href={earlyLink(l, m.name[l])} target="_blank" rel="noopener noreferrer" className="link-arrow mt-auto !text-white">
                    {c.cta.joinEarly}
                    <ArrowRight className="arr" size={17} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button href={earlyLink(l, mods.map((m) => m.name[l]).join(", "))} variant="white">
            {c.cta.joinEarly}
          </Button>
          <Button href={path(l, "platform", "#ai")} variant="ghost">
            {c.cta.seePlatform}
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 8. Industries */
export function IndustryCard({ l, x, i, big }: { l: Locale; x: Industry; i: number; big?: boolean }) {
  const c = content(l);
  const early = x.status === "early";
  const href = early ? industryLink(l, x.name[l]) : path(l, "industries", "#" + x.id);
  return (
    <Reveal as="li" i={i % 4}>
      <a
        href={href}
        {...(early ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`photo photo-shade group block ${big ? "aspect-[4/5]" : "aspect-[4/3]"}`}
      >
        <Photo name={x.photo} alt="" sizes={big ? "(min-width:1024px) 300px, (min-width:768px) 45vw, 100vw" : "(min-width:1024px) 400px, (min-width:768px) 45vw, 100vw"} className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]" />
        <span className="absolute top-4 left-4 z-[1]">{early ? <EarlyTag l={l} /> : <span className="ready-tag">{c.tag.ready}</span>}</span>
        <span className="absolute inset-x-0 bottom-0 z-[1] p-5 text-white md:p-6">
          <span className="block text-[22px] leading-tight">{x.name[l]}</span>
          <span className="mt-1 block text-[15px] text-white/85">{x.line[l]}</span>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium">
            {early ? c.cta.joinEarly : c.cta.learnMore}
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </span>
        </span>
      </a>
    </Reveal>
  );
}

export function IndustryGrid({ locale: l }: { locale: Locale }) {
  const live = site.industries.filter((x) => x.status === "live");
  const early = site.industries.filter((x) => x.status === "early");
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {live.map((x, i) => (
          <IndustryCard key={x.id} l={l} x={x} i={i} big />
        ))}
      </ul>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {early.map((x, i) => (
          <IndustryCard key={x.id} l={l} x={x} i={i} />
        ))}
      </ul>
    </>
  );
}

export function Industries({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const chips = site.industries.map((x) => (
    <span key={x.id} className="flex shrink-0 items-center gap-3 rounded-full border border-divider bg-white py-1.5 pr-5 pl-1.5 text-[15px]">
      <Photo name={x.photo} alt="" sizes="40px" className="h-9 w-9 rounded-full object-cover" />
      {x.name[l]}
      {x.status === "early" && <EarlyTag l={l} />}
    </span>
  ));
  return (
    <section id="industries" className="section" aria-labelledby="ind-title">
      <div className="wrap">
        <SectionHead id="ind-title" eyebrow={c.industries.eyebrow} title={c.industries.title} sub={c.industries.sub} />
        <IndustryGrid locale={l} />
        <div className="mt-6">
          <LinkArrow href={path(l, "industries")}>{c.cta.seeIndustries}</LinkArrow>
        </div>
      </div>
      <div className="marquee mt-12" aria-hidden="true">
        <div className="marquee-track">
          {chips}
          {chips}
        </div>
      </div>
    </section>
  );
}

export { groups };

import {
  ArrowDown, ArrowRight, BadgePercent, CircleCheck, FileSpreadsheet, History, KeyRound, Lock, ShieldCheck, Wallet,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { content, fill, num, path, primaryCta, to, type Locale } from "@/lib/site";
import { site, type Group } from "@/site.config";
import { deptHref, groups } from "./Header";
import { AiChat, SocialPost, StoreCard, Studio } from "./mockups";
import { FilterChips, ScrollSection } from "./scroll";
import { Button, EarlyJoin, EarlyTag, Icon, LinkArrow, ModuleCard, Photo, ReadyTag, Reveal, SectionHead, Shot, Words } from "./ui";

const mod = (id: string) => site.modules.find((m) => m.id === id)!;
const isEarly = (id?: string) => !!id && mod(id).status === "early";

/* 1. Hero: the real Overview, tilted, straightening and growing as you scroll */
export function Hero({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  const frag = (style: CSSProperties, children: ReactNode, cls = "") => (
    <div className={`frag ${cls}`} style={style} aria-hidden="true">
      <div className="card flex items-center gap-3 px-3.5 py-2.5 text-[13px] shadow-[0_24px_60px_-20px_rgb(0_0_0/0.9)] md:px-4 md:py-3 md:text-[15px]">{children}</div>
    </div>
  );
  return (
    <ScrollSection
      offset={["start start", "end start"]}
      range={[0, 0.5]}
      aria-labelledby="hero-title"
      className="-mt-[var(--header-h)] overflow-x-clip pt-[calc(var(--header-h)+clamp(56px,10vh,128px))]"
    >
      <div className="wrap text-center">
        <p className="mono rise">{c.hero.eyebrow}</p>
        <h1 id="hero-title" className="h-hero mx-auto mt-7 max-w-[16ch]">
          <Words text={c.hero.title} load />
        </h1>
        <p className="lead mx-auto mt-8 max-w-[40rem]">{c.hero.sub}</p>
        <div className="rise mt-10 flex flex-wrap justify-center gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={path(l, "platform")} variant="secondary">
            {c.cta.explore}
          </Button>
        </div>
      </div>
      <div className="hero-stage wrap-shot mt-14 pb-[clamp(64px,10vw,160px)] md:mt-20">
        <div className="hero-shot glow relative mx-auto max-w-[1368px]">
          <Shot name="overview-dark" alt={c.hero.shotAlt} priority dots sizes="(min-width: 1452px) 1366px, 94vw" />
          {frag(
            { left: "-2%", top: "22%" },
            <>
              <CircleCheck size={20} strokeWidth={1.5} className="text-accent-text" />
              <span>
                <span className="block text-fg-3">{c.hero.floats.sale}</span>
                <span className="num text-[18px] md:text-[22px]">৳7,420</span>
              </span>
            </>,
          )}
          {frag(
            { right: "-2%", top: "48%" },
            <>
              <span>{c.hero.floats.lowItem}</span>
              <span className="tag tag-ready !normal-case">{c.hero.floats.low}</span>
            </>,
          )}
          {frag(
            { left: "8%", top: "74%" },
            <>
              <Wallet size={18} strokeWidth={1.5} className="text-fg-2" />
              <span>
                <span className="block text-fg-3">{c.hero.floats.due}</span>
                <span className="num text-[18px] md:text-[22px]">৳12,000</span>
              </span>
            </>,
            "hidden sm:block",
          )}
        </div>
      </div>
    </ScrollSection>
  );
}

/* 2. Credibility line: no logos, no invented numbers, counts come from config */
export function Cred({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const early = site.modules.filter((m) => m.status === "early").length;
  const sep = l === "en" ? " " : "";
  const items = [c.cred.login, c.cred.langs, c.cred.cloud];
  return (
    <section aria-label={c.cred.label} className="wrap border-y border-[var(--line)] py-8 md:py-10">
      <ul className="mono flex flex-wrap items-start justify-center gap-x-6 gap-y-5 text-center md:gap-x-14">
        <li>
          <span className="text-[var(--fg)]">
            {num(l, site.modules.length)}
            {sep}
            {c.cred.modules}
          </span>
          <span className="mt-1 block text-[11px] normal-case tracking-[0.04em]">{fill(c.cred.early, { n: num(l, early) })}</span>
        </li>
        {items.map((x) => (
          <li key={x} className="flex items-center gap-6 md:gap-14">
            <span className="h-1 w-1 rounded-full bg-[var(--fg-3)]" aria-hidden="true" />
            <span className="text-[var(--fg)]">{x}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Each department's visual: a real shot, or a tagged mockup for early modules. */
export function DeptVisual({ g, l }: { g: Group; l: Locale }) {
  const c = content(l);
  const m = c.mock;
  const alt = `${c.groups[g].name}: ${c.story.items[g].title}`;
  switch (g) {
    case "sell":
      return <Shot name="register" alt={alt} className="w-full" />;
    case "stock":
      return <Shot name="inventory" alt={alt} className="w-full" />;
    case "money":
      return <Shot name="reports" alt={alt} className="w-full" />;
    case "people":
      return <Shot name="crop-people" alt={alt} className="w-full" />;
    case "grow":
      return (
        <figure className="grid w-full max-w-[760px] items-start gap-4 sm:grid-cols-2">
          <StoreCard m={m} l={l} />
          <SocialPost m={m} l={l} />
          <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
        </figure>
      );
    case "ai":
      return (
        <figure className="w-full max-w-[460px]">
          <AiChat m={m} l={l} />
          <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
        </figure>
      );
  }
}

/** The three benefits of a department, with the Early access tag on points that belong to an early module. */
export function DeptPoints({ g, l, className = "" }: { g: Group; l: Locale; className?: string }) {
  const it = content(l).story.items[g];
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {it.points.map((p, i) => (
        <li key={p} className="flex gap-3">
          <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>
            {p} {isEarly(it.pointModules?.[i]) && <EarlyTag l={l} />}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* 3. Pinned scrollytelling: one system, every department */
export function Story({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const s = c.story;
  return (
    <section aria-labelledby="story-title" className="pt-[clamp(96px,12vw,200px)]">
      <div className="wrap">
        <SectionHead id="story-title" eyebrow={s.eyebrow} title={s.title} className="!mb-10 md:!mb-12" />
      </div>
      <ScrollSection offset={["start start", "end end"]} steps={groups.length} className="story" style={{ "--steps": groups.length } as CSSProperties}>
        <div className="story-pin wrap">
          <ol>
            {groups.map((g, i) => (
              <li key={g} data-i={i} data-active={i === 0 || undefined} className="story-item relative">
                <h3 className="text-[clamp(26px,2.2vw,38px)] leading-tight font-medium tracking-[-0.03em]">{c.groups[g].name}</h3>
                <div className="story-body">
                  <div>
                    <p className="mt-3 text-[19px] leading-snug text-[var(--fg)] md:text-[20px]">{s.items[g].title}</p>
                    <DeptPoints g={g} l={l} className="mt-4 text-[16px] text-fg-2" />
                    <LinkArrow href={deptHref(l, g)} className="mt-2 text-[16px]">
                      {fill(s.explore, { name: c.groups[g].name })}
                    </LinkArrow>
                  </div>
                </div>
                <div className="story-item-shot glow">
                  <DeptVisual g={g} l={l} />
                </div>
              </li>
            ))}
          </ol>
          <div className="story-frame glow" aria-hidden="true">
            {groups.map((g, i) => (
              <div key={g} data-i={i} data-active={i === 0 || undefined}>
                <DeptVisual g={g} l={l} />
              </div>
            ))}
          </div>
        </div>
      </ScrollSection>
    </section>
  );
}

/* 4. Module directory (paper): filter by department, spotlight cards, early ones tagged */
export function ModuleDirectory({ locale: l, head = true }: { locale: Locale; head?: boolean }) {
  const c = content(l);
  const d = c.directory;
  return (
    <section id="modules" className="paper section" aria-labelledby={head ? "dir-title" : undefined} aria-label={head ? undefined : d.eyebrow}>
      <div className="wrap">
        {head && <SectionHead id="dir-title" eyebrow={d.eyebrow} title={d.title} sub={d.sub} />}
        <FilterChips label={c.a11y.filter} all={d.all} groups={groups.map((g) => ({ id: g, name: c.groups[g].name }))} target="module-list" />
        <ul id="module-list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {site.modules.map((m, i) => (
            <ModuleCard key={m.id} l={l} m={m} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
/* 5. Replace the chaos: six old tools fly together into one card */
export function Chaos({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <ScrollSection offset={["start 30%", "end 70%"]} className="section overflow-x-clip" aria-labelledby="chaos-title">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <SectionHead id="chaos-title" eyebrow={c.chaos.eyebrow} title={c.chaos.title} sub={c.chaos.sub} className="!mb-0" />
        <div className="chaos-stage" aria-hidden="true">
          {c.chaos.chips.map((t) => (
            <div key={t} className="chaos-tool">
              <span className="card px-4 py-3 text-[15px] whitespace-nowrap text-fg-2 md:px-5 md:text-[16px]">{t}</span>
            </div>
          ))}
          <div className="chaos-one w-[min(86%,340px)]">
            <div className="card glow p-6 shadow-[0_40px_100px_-30px_rgb(91_92_246/0.55)]">
              <div className="flex items-center gap-3">
                <span className="tile">
                  <svg viewBox="2 4 78 90" width="20" height="23" aria-hidden="true">
                    <polygon points="50,50 30,8 6,90 50,50 76,26 62,75" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[20px] font-medium">{c.mock.chaosCard}</span>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-fg-2">{c.chaos.card}</p>
            </div>
          </div>
          <span className="chaos-arrow absolute top-[66%] left-1/2 -translate-x-1/2 text-fg-3 md:top-1/2 md:left-[54%] md:-translate-y-1/2">
            <ArrowDown size={28} strokeWidth={1.25} className="md:hidden" />
            <ArrowRight size={28} strokeWidth={1.25} className="hidden md:block" />
          </span>
        </div>
      </div>
    </ScrollSection>
  );
}

/* 6. Detail bento: zoomed crops of the real UI */
export function Bento({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const t = c.bento.tiles;
  const tile = (k: keyof typeof t, cls: string, visual: ReactNode, i: number) => (
    <Reveal as="li" i={i % 3} className={`card spot flex flex-col overflow-hidden ${cls}`}>
      <div className="p-6 md:p-7">
        <h3 className="h-card">{t[k].title}</h3>
        <p className="mt-2 text-[15.5px] text-fg-2">{t[k].text}</p>
      </div>
      <div className="mt-auto">{visual}</div>
    </Reveal>
  );
  const crop = (name: Parameters<typeof Shot>[0]["name"], cls = "") => (
    <div className={`px-6 pb-6 md:px-7 md:pb-7 ${cls}`}>
      <Shot name={name} alt="" className="w-full !rounded-[12px]" sizes="(min-width: 1024px) 40vw, 90vw" />
    </div>
  );
  const big = (Ic: typeof History) => (
    <div className="px-6 pb-7 md:px-7">
      <span className="tile !h-16 !w-16 !rounded-[16px]">
        <Ic size={28} strokeWidth={1.25} aria-hidden="true" />
      </span>
    </div>
  );
  return (
    <section className="section !pt-0" aria-labelledby="bento-title">
      <div className="wrap">
        <SectionHead id="bento-title" eyebrow={c.bento.eyebrow} title={c.bento.title} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tile("profit", "lg:row-span-2", <div className="flex h-[340px] justify-center overflow-hidden px-6 sm:h-[420px] lg:h-auto lg:max-h-[640px] md:px-10"><Shot name="phone" alt="" className="w-full max-w-[300px] self-start !rounded-b-none" sizes="300px" /></div>, 0)}
          {tile("sizes", "sm:col-span-2", crop("crop-variants"), 1)}
          {tile("payments", "lg:row-span-2", crop("crop-payments"), 2)}
          {tile("audit", "", big(History), 3)}
          {tile("offers", "", big(BadgePercent), 4)}
          {tile("transfers", "sm:col-span-2", crop("crop-stock-row"), 5)}
          {tile("labels", "", crop("crop-label-settings", "max-h-[300px] overflow-hidden"), 6)}
          {tile("excel", "", big(FileSpreadsheet), 7)}
        </ul>
      </div>
    </section>
  );
}

/* 7. AI: the strongest glow on the page; every card is early access */
export function Ai({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const m = c.mock;
  const cards: { id: string; visual: ReactNode }[] = [
    { id: "assistant", visual: <AiChat m={m} l={l} typing /> },
    { id: "social", visual: <SocialPost m={m} l={l} /> },
    { id: "studio", visual: <Studio m={m} l={l} /> },
  ];
  return (
    <section className="section relative overflow-hidden" aria-labelledby="ai-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[55%] left-1/2 aspect-[2/1] w-[min(140vw,1800px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(91_92_246/0.38),rgb(91_92_246/0.1)_55%,transparent)]"
      />
      <div className="wrap relative">
        <SectionHead id="ai-title" eyebrow={c.ai.eyebrow} title={c.ai.title} sub={c.ai.sub} center />
        <ul className="grid gap-5 lg:grid-cols-3">
          {cards.map(({ id, visual }, i) => {
            const x = mod(id);
            return (
              <Reveal as="li" i={i} key={id} className="card spot flex flex-col gap-6 !bg-[rgb(11_12_18/0.8)] p-6 backdrop-blur md:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Icon name={x.icon} />
                    <EarlyTag l={l} />
                  </div>
                  <h3 className="h-card mt-5">{x.name[l]}</h3>
                  <p className="mt-2 text-[15.5px] text-fg-2">{x.line[l]}</p>
                </div>
                <figure className="mt-auto">
                  {visual}
                  <figcaption className="sr-only">{c.a11y.mockupNote}</figcaption>
                </figure>
                <EarlyJoin l={l} m={x} className="text-[15px]" />
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 8. Industries: pinned horizontal gallery (swipe on phones, grid under reduced motion) */
export function Industries({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <ScrollSection offset={["start start", "end end"]} className="gallery" aria-labelledby="ind-title">
      <div className="gallery-pin py-[clamp(72px,8vw,120px)] md:py-0">
        <div className="wrap mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mono mb-6">{c.industries.eyebrow}</p>
            <h2 id="ind-title" className="h-section">
              <Words text={c.industries.title} />
            </h2>
            <p className="lead mt-5 max-w-2xl">{c.industries.sub}</p>
          </div>
          <LinkArrow href={path(l, "industries")} className="shrink-0">
            {c.cta.seeIndustries}
          </LinkArrow>
        </div>
        <ul className="gallery-track">
          {site.industries.map((x) => (
            <li key={x.id} className="gallery-card">
              <a href={to(l, "/industries/" + x.id)} className="card spot group block overflow-hidden">
                <div className="ph relative aspect-[3/4] overflow-hidden rounded-[19px]">
                  <Photo
                    name={x.photo}
                    alt=""
                    sizes="(min-width: 768px) 400px, 76vw"
                    className="graded absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_6_10/0.1)_30%,rgb(5_6_10/0.92))]" aria-hidden="true" />
                  <span className="absolute top-4 left-4 [&_.tag]:bg-black/60 [&_.tag]:backdrop-blur">{x.status === "early" ? <EarlyTag l={l} /> : <ReadyTag l={l} />}</span>
                  <span className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <span className="block text-[22px] leading-tight font-medium tracking-[-0.02em] text-[#f4f4f2]">{x.name[l]}</span>
                    <span className="mt-1.5 block text-[15px] leading-snug text-[#c9cbd6]">{x.line[l]}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#f4f4f2]">
                      {x.status === "early" ? c.cta.joinEarly : c.cta.learnMore}
                      <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </ScrollSection>
  );
}

/* 9. How it starts (paper): three large numbered steps with a photo */
export function HowToStart({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const steps = site.signupLive ? c.start.stepsSignup : c.start.steps;
  return (
    <section className="section" aria-labelledby="start-title">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[20px] lg:aspect-[4/4.6]">
          <Photo name="setup" alt={c.start.photoAlt} sizes="(min-width: 1024px) 45vw, 92vw" className="graded absolute inset-0 h-full w-full object-cover" />
        </Reveal>
        <div>
          <SectionHead id="start-title" eyebrow={c.start.eyebrow} title={c.start.title} className="!mb-12" />
          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {steps.map((s, i) => (
              <Reveal as="li" i={i} key={s.title} className="grid grid-cols-[auto_1fr] items-baseline gap-6 py-8 md:gap-10">
                <span className="num text-[clamp(48px,5vw,88px)] leading-none font-medium text-fg-3">{num(l, i + 1).padStart(2, l === "bn" ? "০" : "0")}</span>
                <span>
                  <span className="block text-[22px] leading-snug font-medium tracking-[-0.02em]">{s.title}</span>
                  <span className="mt-1.5 block text-fg-2">{s.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <LinkArrow href={to(l, "/how-it-works")} className="mt-6">
            {c.start.more}
          </LinkArrow>
        </div>
      </div>
    </section>
  );
}

/* 10. Security (paper): four icon rows */
const trustIcons = [ShieldCheck, KeyRound, History, Lock];
export function Security({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section className="section !pt-0" aria-labelledby="trust-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-24">
        <div>
          <SectionHead id="trust-title" eyebrow={c.trust.eyebrow} title={c.trust.title} className="!mb-8" />
          <LinkArrow href={to(l, "/security")}>{c.trust.more}</LinkArrow>
        </div>
        <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {c.trust.items.map((x, i) => {
            const Ic = trustIcons[i];
            return (
              <Reveal as="li" i={i} key={x.title} className="flex gap-5 py-7 md:gap-7">
                <span className="tile">
                  <Ic size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <h3 className="text-[20px] font-medium tracking-[-0.01em]">{x.title}</h3>
                  <p className="mt-1.5 text-fg-2">{x.text}</p>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

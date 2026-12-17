import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { content, earlyLink, isExternal, primaryCta, to, type Locale } from "@/lib/site";
import shots from "@/lib/shots.json";
import type { Industry, Module } from "@/site.config";
import { ModuleIcon } from "./icons";

type Variant = "primary" | "secondary";
const ext = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Button({
  href, children, variant = "primary", small, icon, className = "",
}: { href: string; children: ReactNode; variant?: Variant; small?: boolean; icon?: ReactNode; className?: string }) {
  return (
    <a href={href} className={`btn btn-${variant} ${small ? "btn-sm" : ""} ${className}`} {...ext(href)}>
      {children}
      {icon ?? <ArrowRight className="arr" size={small ? 15 : 17} strokeWidth={1.75} aria-hidden="true" />}
    </a>
  );
}

/**
 * The main button (+ "No card needed" in signup mode) and a second button. `alt` is the page's
 * own second button; in signup mode the demo takes that place unless `keepAlt`.
 */
export function Ctas({
  l, pid, alt, keepAlt, center, className = "",
}: { l: Locale; pid: string; alt?: { label: string; href: string; icon?: ReactNode }; keepAlt?: boolean; center?: boolean; className?: string }) {
  const p = primaryCta(l, pid);
  const second: { label: string; href: string; icon?: ReactNode } | undefined = keepAlt ? alt : (p.demo ?? alt);
  return (
    <div className={className}>
      <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        <Button href={p.href}>{p.label}</Button>
        {second && (
          <Button href={second.href} variant="secondary" icon={second.icon}>
            {second.label}
          </Button>
        )}
      </div>
      {p.note && <p className="mt-3 text-[14.5px] text-fg-3">{p.note}</p>}
    </div>
  );
}

export function LinkArrow({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`link-arrow ${className}`} {...ext(href)}>
      {children}
      <ArrowRight className="arr" size={16} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}


/** "Join early access" link for an early module; nothing for a live one. */
export function EarlyJoin({ l, m, className = "" }: { l: Locale; m: Pick<Module, "status" | "name">; className?: string }) {
  if (m.status !== "early") return null;
  return (
    <LinkArrow href={earlyLink(l, m.name[l])} className={className}>
      {content(l).cta.joinEarly}
    </LinkArrow>
  );
}

/** White lockup on dark, black on light (CSS picks one: .on-dark / .on-light). */
export function Logo() {
  return (
    <>
      <Image src="/brand/aximest-lockup-white-480.webp" alt="Aximest" width={124} height={34} priority className="on-dark" />
      <Image src="/brand/aximest-lockup-black-480.webp" alt="Aximest" width={124} height={34} className="on-light" />
    </>
  );
}

export const Icon = ({ name, small }: { name: string; small?: boolean }) => (
  <span className={`tile ${small ? "tile-sm" : ""}`}>
    <ModuleIcon name={name} size={small ? 15 : 20} />
  </span>
);

/** Fade-and-rise on scroll; i = stagger index. Enhance.tsx adds "in". */
export function Reveal({
  as: Tag = "div", i = 0, className = "", children, id, group,
}: { as?: "div" | "li" | "section" | "article"; i?: number; className?: string; children: ReactNode; id?: string; group?: string }) {
  return (
    <Tag id={id} data-group={group} className={`reveal ${className}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Headline split into masked words; revealed on scroll (or on load with `load`). */
export function Words({ text, load }: { text: string; load?: boolean }) {
  return (
    <span className={load ? "words-load" : "words"}>
      {text.split(" ").map((w, i, a) => (
        <span key={i}>
          <span className="w">
            <span style={{ "--i": i } as CSSProperties}>{w}</span>
          </span>
          {i < a.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

export function SectionHead({
  eyebrow, title, sub, id, center, className = "",
}: { eyebrow?: string; title: string; sub?: string; id: string; center?: boolean; className?: string }) {
  return (
    <div className={`mb-14 max-w-4xl md:mb-20 ${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <p className="mono mb-6">{eyebrow}</p>}
      <h2 id={id} className="h-section">
        <Words text={title} />
      </h2>
      {sub && <p className={`lead mt-6 max-w-2xl ${center ? "mx-auto" : ""}`}>{sub}</p>}
    </div>
  );
}

type ShotName = keyof typeof shots;

/** A real app screenshot (public/shots, from scripts/shots.mjs): 1x + @2x, exact size, capped at its own width. */
export function Shot({
  name, alt, sizes, priority, dots, className = "", imgClass = "",
}: { name: ShotName; alt: string; sizes?: string; priority?: boolean; dots?: boolean; className?: string; imgClass?: string }) {
  const { w, h } = shots[name];
  return (
    <div className={`shot ${className}`} style={{ maxWidth: w + 2 }}>
      {dots && (
        <div className="shot-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain srcset is all we need */}
      <img
        src={`/shots/${name}.webp`}
        srcSet={`${w > 800 ? `/shots/${name}-800.webp 800w, ` : ""}/shots/${name}.webp ${w}w, /shots/${name}@2x.webp ${w * 2}w`}
        sizes={sizes ?? `(min-width: ${w}px) ${w}px, 94vw`}
        width={w}
        height={h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={imgClass}
      />
    </div>
  );
}

/** Self-hosted WebP in two widths (public/photos/<name>-800|1600.webp), 4:3. */
export function Photo({
  name, alt, sizes, priority, className = "",
}: { name: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: plain srcset is all we need
    <img
      src={`/photos/${name}-800.webp`}
      srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      width={800}
      height={600}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}

/** Module card for the directory: monochrome icon, name, one line, join link. Spotlight on hover. */
export function ModuleCard({ l, m, i = 0 }: { l: Locale; m: Module; i?: number }) {
  return (
    <Reveal as="li" i={i % 4} group={m.group} className="card spot flex flex-col gap-5 p-6 md:p-7">
      <Icon name={m.icon} />
      <div className="flex flex-1 flex-col">
        <h3 className="text-[19px] leading-snug font-medium">{m.name[l]}</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-fg-2">{m.line[l]}</p>
        <EarlyJoin l={l} m={m} className="mt-auto pt-3 text-[15px]" />
      </div>
    </Reveal>
  );
}

/** Photo card for an industry: tag, name, line, and where it leads. */
export function IndustryCard({ l, x, sizes = "(min-width: 768px) 400px, 76vw", aspect = "aspect-[3/4]" }: { l: Locale; x: Industry; sizes?: string; aspect?: string }) {
  const c = content(l);
  return (
    <a href={to(l, "/industries/" + x.id)} className="card spot group block overflow-hidden">
      <div className={`ph relative ${aspect} overflow-hidden rounded-[19px]`}>
        <Photo
          name={x.photo}
          alt=""
          sizes={sizes}
          className="graded absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_6_10/0.1)_30%,rgb(5_6_10/0.92))]" aria-hidden="true" />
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
  );
}

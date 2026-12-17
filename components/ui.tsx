import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { content, earlyLink, isExternal, type Locale } from "@/lib/site";
import shots from "@/lib/shots.json";
import type { Module } from "@/site.config";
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

export function LinkArrow({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`link-arrow ${className}`} {...ext(href)}>
      {children}
      <ArrowRight className="arr" size={16} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}

export const EarlyTag = ({ l }: { l: Locale }) => <span className="tag tag-early">{content(l).tag.early}</span>;
export const ReadyTag = ({ l }: { l: Locale }) => <span className="tag tag-ready">{content(l).tag.ready}</span>;

/** "Join early access" link for an early module; nothing for a live one. */
export function EarlyJoin({ l, m, className = "" }: { l: Locale; m: Pick<Module, "status" | "name">; className?: string }) {
  if (m.status !== "early") return null;
  return (
    <LinkArrow href={earlyLink(l, m.name[l])} className={className}>
      {content(l).cta.joinEarly}
    </LinkArrow>
  );
}

export function Logo() {
  return <Image src="/brand/aximest-lockup-white-480.webp" alt="Aximest" width={124} height={34} priority />;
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

/** Module card for the directory: monochrome icon, name, one line, tag + join link. Spotlight on hover. */
export function ModuleCard({ l, m, i = 0 }: { l: Locale; m: Module; i?: number }) {
  return (
    <Reveal as="li" i={i % 4} group={m.group} className="card spot flex flex-col gap-5 p-6 md:p-7">
      <div className="flex items-start justify-between gap-3">
        <Icon name={m.icon} />
        {m.status === "early" && <EarlyTag l={l} />}
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="text-[19px] leading-snug font-medium">{m.name[l]}</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-fg-2">{m.line[l]}</p>
        <EarlyJoin l={l} m={m} className="mt-auto pt-3 text-[15px]" />
      </div>
    </Reveal>
  );
}

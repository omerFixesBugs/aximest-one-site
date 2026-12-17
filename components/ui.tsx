import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { content, earlyLink, isExternal, type Locale } from "@/lib/site";
import type { Module } from "@/site.config";
import { ModuleIcon } from "./icons";

type Variant = "primary" | "secondary" | "white" | "ghost";

export function Button({
  href, children, variant = "primary", small, icon, className = "",
}: { href: string; children: ReactNode; variant?: Variant; small?: boolean; icon?: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`btn btn-${variant} ${small ? "btn-sm" : ""} ${className}`}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {icon ?? <ArrowRight className="arr" size={small ? 16 : 18} strokeWidth={2} aria-hidden="true" />}
    </a>
  );
}

export function LinkArrow({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`link-arrow ${className}`} {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      <ArrowRight className="arr" size={17} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

export const EarlyTag = ({ l }: { l: Locale }) => <span className="early-tag">{content(l).tag.early}</span>;

/** Tag + "Join early access" link for an early module; nothing for a live one. */
export function EarlyJoin({ l, m, className = "" }: { l: Locale; m: Pick<Module, "status" | "name">; className?: string }) {
  if (m.status !== "early") return null;
  return (
    <LinkArrow href={earlyLink(l, m.name[l])} className={className}>
      {content(l).cta.joinEarly}
    </LinkArrow>
  );
}

/** Headline with one gradient phrase: A <grad>B</grad> C. */
export const GradTitle = ({ a, grad, b }: { a: string; grad: string; b: string }) => (
  <>
    {a}
    <span className="grad-text">{grad}</span>
    {b}
  </>
);

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Image src={`/brand/aximest-lockup-${dark ? "white" : "black"}-480.webp`} alt="Aximest" width={132} height={36} priority />
  );
}

export function Taka({ n, count }: { n: number; count?: boolean }) {
  const s = n.toLocaleString("en-IN");
  return (
    <span className="num whitespace-nowrap">
      <span className="tk">৳</span>
      {count ? (
        <span data-count={n} className="inline-block text-left" style={{ minWidth: `${s.length}ch` }}>
          {s}
        </span>
      ) : (
        s
      )}
    </span>
  );
}

/** Fade-and-rise on scroll; i = stagger index. Enhance.tsx adds "in". */
export function Reveal({
  as: Tag = "div", i = 0, className = "", children, id,
}: { as?: "div" | "li" | "section" | "article"; i?: number; className?: string; children: ReactNode; id?: string }) {
  return (
    <Tag id={id} className={`reveal ${className}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function SectionHead({
  eyebrow, title, sub, id, center, className = "",
}: { eyebrow?: string; title: ReactNode; sub?: string; id: string; center?: boolean; className?: string }) {
  return (
    <div className={`mb-12 max-w-3xl md:mb-16 ${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="h-section">
        {title}
      </h2>
      {sub && <p className="lead mt-5">{sub}</p>}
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

export const Aurora = ({ soft }: { soft?: boolean }) => (
  <div className={`aurora ${soft ? "aurora-soft" : ""}`} aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </div>
);

/** App-grid tile: squircle icon, name, one-liner, Early access tag + join link. */
export function ModuleTile({ l, m, i = 0 }: { l: Locale; m: Module; i?: number }) {
  return (
    <Reveal as="li" i={i} className="mod-tile card flex gap-4 p-5 md:p-6">
      <span className={`squircle t-${m.tint}`}>
        <ModuleIcon name={m.icon} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[18px] leading-snug font-medium">
          {m.name[l]}
          {m.status === "early" && <EarlyTag l={l} />}
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">{m.line[l]}</p>
        <EarlyJoin l={l} m={m} className="mt-1 text-[15px]" />
      </div>
    </Reveal>
  );
}

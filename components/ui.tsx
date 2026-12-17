import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { isExternal } from "@/lib/site";

export function Cta({ href, children, small, onDark }: { href: string; children: ReactNode; small?: boolean; onDark?: boolean }) {
  const ext = isExternal(href);
  return (
    <a
      href={href}
      className={`cta ${onDark ? "cta-on-dark" : ""} ${small ? "!min-h-12 !py-1 !pl-5 text-[15px]" : ""}`}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className={small ? "cta-circle !h-9 !w-9" : "cta-circle"} aria-hidden="true">
        <ArrowUpRight size={small ? 18 : 22} strokeWidth={1.75} />
      </span>
    </a>
  );
}

export const ArrowCircle = () => (
  <span className="arrow-circle" aria-hidden="true">
    <ArrowUpRight size={16} strokeWidth={1.75} />
  </span>
);

export const SoonBadge = ({ children }: { children: ReactNode }) => <span className="badge-soon">{children}</span>;

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Image
      src={`/brand/aximest-lockup-${dark ? "white" : "black"}-480.webp`}
      alt="Aximest"
      width={132}
      height={36}
      priority
    />
  );
}

/** ৳ at 0.86em next to big light digits; digits in en-IN grouping. */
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

/** Fade-and-rise on scroll; i = stagger index (60 ms each). Enhance.tsx adds the "in" class. */
export function Reveal({
  as: Tag = "div",
  i = 0,
  className = "",
  children,
}: {
  as?: "div" | "li" | "section" | "article";
  i?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`reveal ${className}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function SectionHead({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {sub && <p className="mt-4 text-fg-2">{sub}</p>}
    </div>
  );
}

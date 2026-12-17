"use client";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * A section that exposes its scroll progress as the CSS variable --p (0 → 1), mapped from `range`.
 * All the visual work (tilt, crossfade, merge, horizontal track) is CSS reading --p, so the server
 * HTML is already the designed static state and reduced motion / phones just ignore --p in CSS.
 * With `steps`, children marked data-i get data-active for the current step.
 */
export function ScrollSection({
  offset, range = [0, 1], steps, className, style, children, ...rest
}: {
  offset: Offset; range?: [number, number]; steps?: number; className?: string; style?: CSSProperties; children: ReactNode;
  "aria-labelledby"?: string; id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const step = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const el = ref.current;
    if (!el) return;
    const p = Math.min(1, Math.max(0, (v - range[0]) / (range[1] - range[0])));
    el.style.setProperty("--p", p.toFixed(4));
    if (!steps) return;
    const s = Math.min(steps - 1, Math.floor(p * steps));
    if (s === step.current) return;
    step.current = s;
    el.querySelectorAll<HTMLElement>("[data-i]").forEach((x) => x.toggleAttribute("data-active", x.dataset.i === String(s)));
  });
  return (
    <section ref={ref} className={`relative ${className ?? ""}`} style={style} {...rest}>
      {children}
    </section>
  );
}

/** Department chips for the module directory: sets data-filter on the list; CSS hides the rest. */
export function FilterChips({ label, all, groups, target }: { label: string; all: string; groups: { id: string; name: string }[]; target: string }) {
  const [cur, setCur] = useState("");
  const pick = (g: string) => {
    setCur(g);
    const list = document.getElementById(target);
    if (!list) return;
    if (g) list.dataset.filter = g;
    else delete list.dataset.filter;
    // Cards revealed on scroll: make the newly shown ones visible straight away.
    list.querySelectorAll(".reveal").forEach((x) => x.classList.add("in"));
  };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {[{ id: "", name: all }, ...groups].map((g) => (
        <button key={g.id || "all"} type="button" className="chip" aria-pressed={cur === g.id} onClick={() => pick(g.id)}>
          {g.name}
        </button>
      ))}
    </div>
  );
}

/** Types `text` out once it scrolls into view. Server HTML and reduced motion show it whole; the ghost copy keeps the height. */
export function TypeOnView({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return setN((x) => (x === null ? 0 : x));
        io.disconnect();
        let i = 0;
        setN(0);
        timer = window.setInterval(() => {
          i += 2;
          setN(Math.min(i, text.length));
          if (i >= text.length) clearInterval(timer);
        }, 28);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [text]);
  const typing = n !== null && n < text.length;
  return (
    <span ref={ref} className="relative block">
      <span className="invisible">{text}</span>
      <span className="absolute inset-0">
        {n === null ? text : text.slice(0, n)}
        {typing && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-accent-text" />}
      </span>
    </span>
  );
}

/** Platform mega-menu: opens on hover (mouse), click or keyboard; Esc and outside click close it. */
export function Mega({ label, menuLabel, current, children }: { label: string; menuLabel: string; current?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  const hover = (v: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(v), v ? 60 : 160);
  };
  return (
    <div
      ref={ref}
      data-open={open || undefined}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button type="button" className="nav-link" data-current={current || undefined} aria-expanded={open} aria-controls="mega-panel" onClick={() => setOpen((o) => !o)}>
        {label}
        <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <div id="mega-panel" className="mega-panel" role="region" aria-label={menuLabel}>
        {children}
      </div>
    </div>
  );
}

/** Light/dark switch. With no saved choice the device decides; a click pins the other mode (saved). */
export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const r = document.documentElement;
    const now = r.dataset.theme ?? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = now === "light" ? "dark" : "light";
    r.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="nav-link theme-toggle !w-10 !justify-center !px-0">
      <Sun size={17} strokeWidth={1.6} className="on-dark" aria-hidden="true" />
      <Moon size={17} strokeWidth={1.6} className="on-light" aria-hidden="true" />
    </button>
  );
}

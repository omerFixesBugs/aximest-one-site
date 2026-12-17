"use client";
import { LazyMotion, m, MotionConfig } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

const features = () => import("./motion-features").then((r) => r.default);

// Accessible tabs; all panels are server-rendered, inactive ones are [hidden].
// The active pill slides between tabs (motion layoutId); panels fade in with CSS.
export default function Tabs({ labels, label, children }: { labels: string[]; label: string; children: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (active + d + labels.length) % labels.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">
        <div role="tablist" aria-label={label} onKeyDown={onKey} className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-[rgba(17,18,24,0.08)] bg-white p-1.5 shadow-[var(--shadow)]">
          {labels.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-p${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative min-h-11 shrink-0 rounded-full px-4 text-[15px] font-medium transition-colors md:px-6 ${i === active ? "text-white" : "text-fg-2 hover:text-fg"}`}
            >
              {i === active && (
                <m.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full" style={{ background: "var(--grad-button)" }} transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        {children.map((panel, i) => (
          <div key={i} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== active} className="tab-panel mt-10 md:mt-14">
            {panel}
          </div>
        ))}
      </MotionConfig>
    </LazyMotion>
  );
}

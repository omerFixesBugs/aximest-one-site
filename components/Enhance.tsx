"use client";
import { useEffect } from "react";

// Vanilla enhancements: solid header after 24px, reveal on scroll (blocks and headline words),
// the card spotlight, and Lenis smooth scrolling (loaded when idle; never under reduced motion).
export default function Enhance() {
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => header?.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal, .words").forEach((el) => io.observe(el));

    // Spotlight: the light follows the pointer inside .spot cards.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    let lenis: { destroy(): void } | undefined;
    let idle = 0;
    if (matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) {
      const start = () =>
        import("lenis").then(({ default: Lenis }) => {
          // prevent: an open dropdown list scrolls itself (Lenis would otherwise swallow the wheel).
          lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12, prevent: (node) => node.closest("select") !== null });
        });
      idle = typeof requestIdleCallback === "function" ? requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1500);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      io.disconnect();
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      lenis?.destroy();
    };
  }, []);
  return null;
}

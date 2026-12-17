"use client";
import { useEffect } from "react";

// Vanilla enhancements: solid header after 24px, scroll reveal, count-up, hero mouse parallax.
// Everything here is skipped or static under prefers-reduced-motion.
export default function Enhance() {
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => header?.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const locale = document.documentElement.lang === "bn" || document.querySelector("[lang=bn] main") ? "bn-BD" : "en-IN";
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const fmt = el.dataset.latin !== undefined ? "en-IN" : locale;
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round(to * (1 - (1 - p) ** 3)).toLocaleString(fmt);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          if (!still) e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    // Count-ups outside a .reveal (hero register total) run straight away.
    if (!still) document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => !el.closest(".reveal") && countUp(el));

    // Hero parallax: --mx/--my in -1..1, desktop pointers only.
    const hero = document.querySelector<HTMLElement>("[data-parallax]");
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        hero?.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
        hero?.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    const parallax = hero && !still && matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    if (parallax) hero.addEventListener("pointermove", onMove);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (parallax) hero.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);
  return null;
}

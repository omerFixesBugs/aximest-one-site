import { Banknote, Calculator, Globe, Languages, MapPin, NotebookPen, TrendingDown } from "lucide-react";
import { content, type Locale } from "@/lib/site";
import { Reveal } from "../ui";

const factIcons = [MapPin, Languages, Banknote, Globe];
const problemIcons = [NotebookPen, Calculator, TrendingDown];

// 5.2 fact strip + 5.3 the problem
export default function Intro({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <>
      <section className="wrap" aria-label={c.facts.join(", ")}>
        <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
          {c.facts.map((f, i) => {
            const Icon = factIcons[i];
            return (
              <Reveal as="li" i={i} key={f} className="pill glass !rounded-full px-4 py-2.5 text-[15px] font-medium">
                <Icon size={17} strokeWidth={1.75} className="text-accent-text" aria-hidden="true" />
                {f}
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="problem-title">
        <h2 id="problem-title" className="section-title mb-10 max-w-2xl md:mb-14">
          {c.problem.title}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {c.problem.cards.map((x, i) => {
            const Icon = problemIcons[i];
            return (
              <Reveal i={i} key={x.title} className="glass p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--bad-soft)] text-[var(--bad-text)]">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[22px] leading-snug font-normal">{x.title}</h3>
                <p className="mt-2 text-fg-2">{x.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

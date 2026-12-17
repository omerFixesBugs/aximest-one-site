import { Check } from "lucide-react";
import { content, path, type Locale } from "@/lib/site";
import VariantMatrix from "../mockups/VariantMatrix";
import { ArrowCircle, Reveal } from "../ui";

export default function ClothingSplit({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section className="wrap section" aria-labelledby="clothing-title">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <figure>
            <VariantMatrix m={c.mock} />
            <figcaption className="sr-only">{c.clothing.mockAlt}</figcaption>
          </figure>
        </Reveal>
        <div className="order-1 lg:order-2">
          <h2 id="clothing-title" className="section-title">
            {c.clothing.title}
          </h2>
          <p className="mt-4 text-fg-2">{c.clothing.sub}</p>
          <ul className="mt-8 space-y-3">
            {c.clothing.points.map((p, i) => (
              <Reveal as="li" i={i} key={p} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--ok-soft)] text-[var(--ok-text)]">
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                </span>
                {p}
              </Reveal>
            ))}
          </ul>
          <a href={path(l, "clothing")} className="glass mt-9 inline-flex min-h-14 items-center gap-4 !rounded-full py-2 pr-2 pl-6 font-medium">
            {c.clothing.link}
            <ArrowCircle />
          </a>
        </div>
      </div>
    </section>
  );
}

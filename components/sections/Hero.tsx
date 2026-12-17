import { content, path, primaryCta, type Locale } from "@/lib/site";
import PhoneOverview from "../mockups/PhoneOverview";
import Register from "../mockups/Register";
import { Cta } from "../ui";

export default function Hero({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const cta = primaryCta(l);
  return (
    <section className="wrap pt-10 pb-16 md:pt-16 lg:pb-24" aria-labelledby="hero-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-10">
        <div>
          <h1 id="hero-title" className="display max-w-[11ch]">
            {c.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-fg-2 md:text-[19px]">{c.hero.sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Cta href={cta.href}>{cta.label}</Cta>
            <a href={path(l, "home", "#features")} className="btn-quiet">
              {c.cta.seeFeatures}
            </a>
          </div>
        </div>
        <figure className="relative pb-24 sm:pb-16 lg:pr-10">
          <Register m={c.mock} />
          <div className="absolute right-0 bottom-0 sm:-right-2 lg:-right-4 lg:-bottom-10">
            <PhoneOverview m={c.mock} />
          </div>
          <figcaption className="sr-only">{c.hero.mockAlt}</figcaption>
        </figure>
      </div>
    </section>
  );
}

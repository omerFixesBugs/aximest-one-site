import { HandCoins, LayoutDashboard, ScanBarcode, ShieldCheck, Tags, Warehouse } from "lucide-react";
import { content, type Locale } from "@/lib/site";
import { Reveal, SectionHead, Taka } from "../ui";

const tiles = [
  { icon: ScanBarcode, bg: "bg-lime" },
  { icon: Warehouse, bg: "bg-sky" },
  { icon: HandCoins, bg: "bg-lavender" },
  { icon: LayoutDashboard, bg: "bg-rose" },
  { icon: Tags, bg: "bg-butter" },
  { icon: ShieldCheck, bg: "bg-mint" },
];

export default function Features({ locale: l }: { locale: Locale }) {
  const c = content(l);
  return (
    <section id="features" className="wrap section" aria-labelledby="features-title">
      <SectionHead id="features-title" title={c.features.title} sub={c.features.sub} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.features.tiles.map((t, i) => {
          const { icon: Icon, bg } = tiles[i];
          return (
            <Reveal i={i % 3} key={t.title} className={`tile flex min-h-[300px] flex-col p-7 ${bg}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/70">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                {i === 3 ? (
                  <span className="text-right">
                    <span className="block text-[13px]">{t.chip}</span>
                    <span className="text-[34px] leading-none">
                      <Taka n={84250} />
                    </span>
                  </span>
                ) : (
                  <span className="pill bg-white/75 px-3 py-1 text-[13px] font-medium" aria-hidden="true">
                    {t.chip}
                  </span>
                )}
              </div>
              <h3 className="mt-auto pt-10 text-[24px] leading-tight font-normal tracking-[-0.02em]">{t.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#2a2d38]">{t.text}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

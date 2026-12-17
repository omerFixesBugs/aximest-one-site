import {
  Boxes, CakeSlice, Footprints, Gift, MessageCircle, Pill, Shirt, ShoppingBag, ShoppingBasket, Sparkles, Store, UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { content, fill, path, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { ArrowCircle, Reveal, SectionHead, SoonBadge } from "../ui";

const icons: Record<string, LucideIcon> = {
  clothing: Shirt, footwear: Footprints, accessories: ShoppingBag, gifts: Gift,
  restaurant: UtensilsCrossed, grocery: ShoppingBasket, pharmacy: Pill, cosmetics: Sparkles, bakery: CakeSlice, wholesale: Boxes,
};
const colours = ["bg-lime", "bg-sky", "bg-lavender", "bg-rose", "bg-butter", "bg-mint"];

export default function Shops({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const ready = site.shopTypes.filter((s) => s.status === "ready");
  const soon = site.shopTypes.filter((s) => s.status === "soon");
  const ext = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section id="shops" className="wrap section" aria-labelledby="shops-title">
      <SectionHead id="shops-title" title={c.shops.title} sub={c.shops.sub} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ready.map((s, i) => {
          const Icon = icons[s.id] ?? Store;
          return (
            <Reveal as="li" i={i % 4} key={s.id}>
              <a href={path(l, "home", "#demo")} className={`tile flex h-full min-h-[184px] flex-col p-5 ${colours[i % colours.length]}`}>
                <span className="flex items-start justify-between">
                  <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  <ArrowCircle />
                </span>
                <span className="mt-auto pt-6 text-[20px] leading-tight">{s.name[l]}</span>
                <span className="mt-1 text-[15px] text-[#2a2d38]">{c.shops.desc[s.id]}</span>
                <span className="status status-ok mt-3 self-start">{c.badge.ready}</span>
              </a>
            </Reveal>
          );
        })}
        {soon.map((s, i) => {
          const Icon = icons[s.id] ?? Store;
          return (
            <Reveal as="li" i={i % 4} key={s.id} className="tile soon flex min-h-[184px] flex-col p-5">
              <span className="flex items-start justify-between gap-2">
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                <SoonBadge>{c.badge.soon}</SoonBadge>
              </span>
              <span className="mt-auto pt-6 text-[20px] leading-tight">{s.name[l]}</span>
              <span className="mt-1 text-[15px]">{c.shops.desc[s.id]}</span>
              <a
                href={waLink(fill(c.shops.earlyMessage, { shop: s.name[l] }))}
                {...ext}
                className="mt-3 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-[var(--accent-soft)] px-4 text-[15px] font-medium text-accent-text hover:bg-white"
              >
                {c.cta.earlyAccess}
              </a>
            </Reveal>
          );
        })}
        <Reveal as="li">
          <a href={waLink(site.whatsappMessage[l])} {...ext} className="glass tile flex h-full min-h-[184px] flex-col p-5">
            <span className="flex items-start justify-between">
              <MessageCircle size={24} strokeWidth={1.75} aria-hidden="true" />
              <ArrowCircle />
            </span>
            <span className="mt-auto pt-6 text-[20px] leading-tight">{c.shops.other.title}</span>
            <span className="mt-1 text-[15px] font-medium text-accent-text">{c.shops.other.text}</span>
          </a>
        </Reveal>
      </ul>
    </section>
  );
}

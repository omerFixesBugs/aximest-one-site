import { ArrowUpRight, ScanBarcode } from "lucide-react";
import type { Content } from "@/content/en";
import { taka } from "@/lib/site";
import { Taka } from "../ui";

const tileColours = ["bg-lime", "bg-sky", "bg-lavender", "bg-rose", "bg-butter", "bg-mint"];

// Coded mockup of the register. Swap for a real screenshot later: replace this component only.
export default function Register({ m }: { m: Content["mock"] }) {
  const total = m.register.lines.reduce((s, x) => s + x.price, 0);
  return (
    <div aria-hidden="true" className="glass grid gap-4 p-3 text-[13px] sm:grid-cols-[1fr_1.35fr] sm:p-4">
      <div className="flex flex-col rounded-[22px] bg-solid p-4">
        <span className="mb-2 font-medium">{m.register.current}</span>
        <ul className="divide-y divide-divider">
          {m.register.lines.map((x) => (
            <li key={x.name} className="flex justify-between gap-2 py-2">
              <span>
                {x.name}
                <span className="block text-fg-3">{x.variant}</span>
              </span>
              <span className="tnum">{taka(x.price)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-3">
          <span className="text-fg-3">{m.register.total}</span>
          <div className="text-[44px] leading-none md:text-[50px]">
            <Taka n={total} count />
          </div>
          <span className="pill mt-4 w-full justify-between bg-ink py-1.5 pr-1.5 pl-5 text-[15px] font-medium text-white">
            {m.register.charge}
            <span className="cta-circle !h-9 !w-9">
              <ArrowUpRight size={18} strokeWidth={1.75} />
            </span>
          </span>
        </div>
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between gap-2 px-1">
          <span className="font-medium">{m.shop}</span>
          <span className="pill bg-solid px-3 py-1.5 text-fg-3">
            <ScanBarcode size={15} strokeWidth={1.75} />
            {m.register.search}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {m.register.products.map((p, i) => (
            <div key={p.name} className={`tile flex aspect-[1/0.9] flex-col justify-between p-3 ${tileColours[i]}`}>
              <span className="leading-tight font-medium">{p.name}</span>
              <span className="tnum">{taka(p.price)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

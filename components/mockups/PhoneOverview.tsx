import type { Content } from "@/content/en";
import { Taka } from "../ui";

// Owner's Overview on a phone frame. 70% of the target: 7 of 10 ticks filled.
export default function PhoneOverview({ m }: { m: Content["mock"] }) {
  return (
    <div aria-hidden="true" className="w-[210px] rounded-[34px] bg-ink p-2 shadow-[0_30px_60px_-30px_rgb(17_18_24/0.6)]">
      <div className="rounded-[28px] bg-[#F1F3F8] p-3 text-[13px]">
        <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#d5d8e2]" />
        <span className="px-1 font-medium">{m.phone.title}</span>
        <div className="hero-card mt-2 rounded-[22px] p-4">
          <span className="opacity-90">{m.phone.todaySales}</span>
          <div className="mt-1 text-[34px] leading-none">
            <Taka n={84250} />
          </div>
        </div>
        <div className="mt-3 rounded-[18px] bg-solid p-3">
          <div className="flex gap-1">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={`h-5 flex-1 rounded-full ${i < 7 ? "bg-accent" : "bg-divider"}`} />
            ))}
          </div>
          <span className="tnum mt-2 block text-fg-2">{m.phone.target}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="status status-warn">{m.phone.pills[0]}</span>
          <span className="status status-bad">{m.phone.pills[1]}</span>
        </div>
      </div>
    </div>
  );
}

import { Truck } from "lucide-react";
import type { Content } from "@/content/en";

export default function TransferCard({ m }: { m: Content["mock"] }) {
  return (
    <div aria-hidden="true" className="glass flex max-w-sm items-center gap-4 p-5">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky">
        <Truck size={22} strokeWidth={1.75} />
      </span>
      <div className="min-w-0 flex-1">
        <span className="text-[13px] text-fg-3">{m.transfer.title}</span>
        <p className="text-[20px] leading-tight font-light tracking-tight">{m.transfer.route}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="tnum text-[14px] text-fg-2">{m.transfer.items}</span>
          <span className="status status-warn">{m.transfer.status}</span>
        </div>
      </div>
    </div>
  );
}

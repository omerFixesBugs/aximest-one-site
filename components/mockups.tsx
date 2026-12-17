import { Heart, MessageCircle, Search, Send, Share2, ShoppingCart, Sparkles } from "lucide-react";
import type { Content } from "@/content/en";
import { taka, type Locale } from "@/lib/site";
import { TypeOnView } from "./scroll";
import { EarlyTag, Photo } from "./ui";

// Coded visuals, only for the early-access modules (BRIEF-v3 §2); real screenshots everywhere else.
// Each carries the Early access tag. Sample data, generic names; aria-hidden (the figure describes it).
type M = Content["mock"];
const panel = "rounded-[18px] border border-white/10 bg-ink-2 p-4 text-[14px] text-[#f4f4f2] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]";

/** AI Business Assistant: the answer types itself in when it scrolls into view (`typing`). */
export function AiChat({ m, l, typing }: { m: M; l: Locale; typing?: boolean }) {
  return (
    <div aria-hidden="true" className={panel}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-medium">
          <Sparkles size={15} strokeWidth={1.5} className="text-accent-text" />
          {m.chat.title}
        </span>
        <EarlyTag l={l} />
      </div>
      <p className="ml-auto w-fit max-w-[85%] rounded-[14px] rounded-br-[4px] bg-white/[0.08] px-3.5 py-2">{m.chat.q}</p>
      <div className="mt-2 max-w-[92%] rounded-[14px] rounded-bl-[4px] border border-[rgb(91_92_246/0.35)] bg-[rgb(91_92_246/0.1)] px-3.5 py-3">
        {typing ? <TypeOnView text={m.chat.a} /> : <p>{m.chat.a}</p>}
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {[38, 52, 44, 61, 58, 72, 80].map((v, i) => (
            <span key={i} className="flex-1 rounded-[3px]" style={{ height: `${v}%`, background: i === 6 ? "#9a9bfb" : "rgb(255 255 255 / .14)" }} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[12px] border border-white/10 px-4 py-2.5 text-[#a1a4b3]">
        {m.chat.placeholder}
        <Send size={15} strokeWidth={1.5} />
      </div>
    </div>
  );
}

/** Social Autopilot post. */
export function SocialPost({ m, l }: { m: M; l: Locale }) {
  return (
    <div aria-hidden="true" className={panel}>
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[13px] font-medium">SF</span>
        <span className="flex-1 leading-tight">
          <span className="block font-medium">{m.social.page}</span>
          <span className="text-[12px] text-[#a1a4b3]">{m.social.time}</span>
        </span>
        <EarlyTag l={l} />
      </div>
      <p className="mt-3">{m.social.caption}</p>
      <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-[12px] border border-white/10 bg-[#0e0f16]">
        <Photo name="fashion" alt="" sizes="420px" className="graded absolute inset-0 h-full w-full object-cover opacity-80" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[8px] bg-black/60 px-2.5 py-1 text-[12px] backdrop-blur">
          <Sparkles size={12} strokeWidth={1.5} />
          {m.social.by}
        </span>
      </div>
      <div className="mt-3 flex justify-around text-[13px] text-[#a1a4b3]">
        {[Heart, MessageCircle, Share2].map((Icon, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <Icon size={14} strokeWidth={1.5} />
            {m.social.actions[i]}
          </span>
        ))}
      </div>
    </div>
  );
}

/** AI Content Studio. */
export function Studio({ m, l }: { m: M; l: Locale }) {
  return (
    <div aria-hidden="true" className={panel}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-medium">{m.studio.title}</span>
        <EarlyTag l={l} />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {m.studio.trends.map((t, i) => (
          <span key={t} className={`rounded-[8px] border px-2.5 py-1 text-[13px] ${i === 0 ? "border-[rgb(91_92_246/0.7)] text-accent-text" : "border-white/10 text-[#a1a4b3]"}`}>
            # {t}
          </span>
        ))}
      </div>
      <p className="mt-3 rounded-[12px] bg-white/[0.05] p-3">{m.studio.caption}</p>
      <span className="mt-3 inline-flex items-center gap-2 rounded-[10px] bg-[#f4f4f2] px-4 py-2 font-medium text-[#0d0d0e]">
        <Sparkles size={14} strokeWidth={1.5} />
        {m.studio.button}
      </span>
    </div>
  );
}

/** Online Store product card. */
export function StoreCard({ m, l }: { m: M; l: Locale }) {
  return (
    <div aria-hidden="true" className={`${panel} !p-0 overflow-hidden`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-[#a1a4b3]">
        <Search size={14} strokeWidth={1.5} />
        <span className="flex-1">{m.shop}</span>
        <EarlyTag l={l} />
      </div>
      <div className="grid grid-cols-[110px_1fr] gap-4 p-4">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[12px]">
          <Photo name="bags" alt="" sizes="110px" className="graded absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col">
          <span className="font-medium">{m.store.product}</span>
          <span className="tnum mt-1 text-[20px]">{taka(m.store.price)}</span>
          <span className="mt-2 flex gap-1.5">
            {m.store.sizes.map((s, i) => (
              <span key={s} className={`grid h-8 w-9 place-items-center rounded-[8px] border text-[13px] ${i === 1 ? "border-[#f4f4f2]" : "border-white/10"}`}>
                {s}
              </span>
            ))}
          </span>
          <span className="mt-2 text-[12px] text-[#a1a4b3]">{m.store.stock}</span>
          <span className="mt-auto flex items-center justify-center gap-2 rounded-[10px] bg-[#f4f4f2] py-2 text-[#0d0d0e]">
            <ShoppingCart size={14} strokeWidth={1.5} />
            {m.store.add}
          </span>
        </div>
      </div>
    </div>
  );
}

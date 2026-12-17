import { ArrowUpRight, Bell, Heart, MessageCircle, ScanBarcode, Search, Send, Share2, ShoppingCart, Sparkles, Truck } from "lucide-react";
import type { Content } from "@/content/en";
import { taka, type Locale } from "@/lib/site";
import { EarlyTag, Taka } from "./ui";

// Coded product visuals with sample data (generic names). All aria-hidden: the
// surrounding figure carries the description. Money and mockup digits stay Latin.
type M = Content["mock"];

const week = [52, 61, 48, 70, 66, 84, 78];
const outlets = [46, 31, 23];

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden rounded-[22px] border border-white bg-white/80 shadow-[var(--shadow-lg)] md:rounded-[28px] ${className}`}>
      <div className="flex items-center gap-3 border-b border-divider bg-white px-4 py-3">
        <span className="flex gap-1.5">
          <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <i className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[12px] text-fg-3">{url}</span>
        <span className="w-12" />
      </div>
      {children}
    </div>
  );
}

export function Dashboard({ m }: { m: M }) {
  const d = m.dash;
  const max = Math.max(...week);
  return (
    <BrowserFrame url={m.url}>
      <div className="bg-[#f6f7fb] p-3 text-[13px] sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <nav className="flex gap-1 overflow-hidden rounded-full bg-white p-1 shadow-sm">
            {m.nav.map((n, i) => (
              <span key={n} className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-ink text-white" : "text-fg-2"} ${i > 2 ? "hidden sm:inline" : ""}`}>
                {n}
              </span>
            ))}
          </nav>
          <span className="flex items-center gap-2">
            <span className="hidden rounded-full bg-white px-3 py-1.5 text-fg-3 shadow-sm md:inline">{m.shop}</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white shadow-sm">
              <Bell size={15} strokeWidth={1.75} />
            </span>
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-[1.25fr_1fr]">
          <div className="relative overflow-hidden rounded-[20px] p-5 text-white" style={{ background: "var(--grad-button)" }}>
            <span className="opacity-90">{d.todaySales}</span>
            <div className="mt-1 text-[40px] leading-none md:text-[52px]">
              <Taka n={84250} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                [d.profit, taka(21380)],
                [d.dues, taka(12400)],
                [d.orders, "46"],
              ].map(([k, v]) => (
                <span key={k} className="rounded-[14px] bg-white/15 px-3 py-2">
                  <span className="block text-[12px] opacity-85">{k}</span>
                  <span className="tnum text-[15px] font-medium">{v}</span>
                </span>
              ))}
            </div>
            <span className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-white/15" />
            <span className="absolute -top-6 -right-6 h-28 w-28 rounded-full border border-white/15" />
          </div>
          <div className="rounded-[20px] bg-white p-5">
            <div className="flex justify-between">
              <span className="font-medium">{d.chart}</span>
              <span className="status status-ok">+12%</span>
            </div>
            <div className="mt-4 flex h-[120px] items-end gap-2">
              {week.map((v, i) => (
                <span key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <span
                    className="w-full rounded-t-[8px] rounded-b-[3px]"
                    style={{ height: `${(v / max) * 96}px`, background: i === 5 ? "var(--grad-button)" : "#e3e4fd" }}
                  />
                  <span className="text-[11px] text-fg-3">{d.days[i]}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[20px] bg-white p-5">
            <span className="font-medium">{d.outlets}</span>
            <ul className="mt-3 space-y-3">
              {d.outletNames.map((o, i) => (
                <li key={o}>
                  <div className="flex justify-between">
                    <span>{o}</span>
                    <span className="tnum text-fg-2">{outlets[i]}%</span>
                  </div>
                  <span className="mt-1 block h-2 rounded-full bg-muted">
                    <span className="block h-2 rounded-full" style={{ width: `${outlets[i] * 2}%`, background: ["#5b5cf6", "#8b5cf6", "#5eead4"][i] }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] bg-white p-5">
            <span className="font-medium">{d.low}</span>
            <ul className="mt-3 divide-y divide-divider">
              {d.lowItems.map((x) => (
                <li key={x.name} className="flex items-center justify-between gap-2 py-2.5">
                  <span>{x.name}</span>
                  <span className="status status-warn">{x.left}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

const tileColours = ["t-lime", "t-sky", "t-lavender", "t-rose", "t-butter", "t-mint"];

export function Register({ m }: { m: M }) {
  const total = m.register.lines.reduce((s, x) => s + x.price, 0);
  return (
    <BrowserFrame url={m.url}>
      <div className="grid gap-3 bg-[#f6f7fb] p-3 text-[13px] sm:grid-cols-[1.35fr_1fr] sm:p-4">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <span className="font-medium">{m.shop}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-fg-3">
              <ScanBarcode size={15} strokeWidth={1.75} />
              {m.register.search}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {m.register.products.map((p, i) => (
              <div key={p.name} className={`flex aspect-[1/0.85] flex-col justify-between rounded-[16px] p-3 ${tileColours[i]}`}>
                <span className="leading-tight font-medium">{p.name}</span>
                <span className="tnum">{taka(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col rounded-[18px] bg-white p-4">
          <span className="mb-1 font-medium">{m.register.current}</span>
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
            <div className="text-[40px] leading-none">
              <Taka n={total} />
            </div>
            <span className="mt-3 flex items-center justify-between rounded-full py-1.5 pr-1.5 pl-5 text-[15px] font-medium text-white" style={{ background: "var(--grad-button)" }}>
              {m.register.charge}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-accent">
                <ArrowUpRight size={17} strokeWidth={2} />
              </span>
            </span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function Phone({ m, className = "" }: { m: M; className?: string }) {
  return (
    <div aria-hidden="true" className={`w-[230px] rounded-[38px] border-[7px] border-ink bg-[#f6f7fb] p-3 text-[12px] shadow-[var(--shadow-lg)] ${className}`}>
      <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-ink" />
      <span className="px-1 font-medium">{m.phone.title}</span>
      <div className="mt-2 rounded-[18px] p-4 text-white" style={{ background: "var(--grad-button)" }}>
        <span className="opacity-90">{m.phone.todaySales}</span>
        <div className="text-[30px] leading-tight">
          <Taka n={84250} />
        </div>
        <span className="mt-2 block h-1.5 rounded-full bg-white/25">
          <span className="block h-1.5 w-[70%] rounded-full bg-white" />
        </span>
        <span className="tnum mt-1.5 block text-[11px] opacity-90">{m.phone.target}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="status status-warn">{m.phone.pills[0]}</span>
        <span className="status status-ok">{m.phone.pills[1]}</span>
      </div>
      <div className="mt-2 flex h-16 items-end gap-1 rounded-[14px] bg-white p-2.5">
        {week.map((v, i) => (
          <span key={i} className="flex-1 rounded-[3px]" style={{ height: `${v * 0.55}%`, background: i === 5 ? "#7c4deb" : "#e3e4fd" }} />
        ))}
      </div>
    </div>
  );
}

const sizes = ["S", "M", "L", "XL", "XXL"];
const stock = [
  [8, 14, 12, 6, 3],
  [5, 11, 9, 0, 2],
  [10, 16, 13, 7, 4],
];
const dots = ["#5B7FD6", "#FFFFFF", "#111218"];

export function VariantMatrix({ m, compact }: { m: M; compact?: boolean }) {
  return (
    <div aria-hidden="true" className={`card text-[13px] ${compact ? "p-3" : "p-4 sm:p-5"}`}>
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-medium">{m.matrix.product}</span>
        <span className="text-fg-3">{m.shop}</span>
      </div>
      <div className="overflow-hidden rounded-[16px] bg-[#f6f7fb]">
        <div className="grid grid-cols-[1.4fr_repeat(5,1fr)] gap-1 border-b border-divider px-3 py-2 text-fg-3">
          <span>{m.matrix.size}</span>
          {sizes.map((s) => (
            <span key={s} className="text-center">
              {s}
            </span>
          ))}
        </div>
        {stock.map((row, r) => (
          <div key={r} className="grid grid-cols-[1.4fr_repeat(5,1fr)] items-center gap-1 border-b border-divider px-3 py-2.5 last:border-0">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-[#d5d8e2]" style={{ background: dots[r] }} />
              {m.matrix.colours[r]}
            </span>
            {row.map((n, c) =>
              n === 0 ? (
                <span key={c} className="text-center text-[11px] leading-tight font-medium text-[var(--bad-text)]">
                  {m.matrix.soldOut}
                </span>
              ) : (
                <span key={c} className={`num text-center text-[18px] ${n <= 3 ? "text-[var(--warn-text)]" : ""}`}>
                  {n}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TransferCard({ m }: { m: M }) {
  return (
    <div aria-hidden="true" className="card flex items-center gap-4 p-4 text-[14px]">
      <span className="squircle squircle-sm t-cyan">
        <Truck size={19} strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{m.transfer.title} · {m.transfer.items}</span>
        <span className="block text-fg-3">{m.transfer.route}</span>
        <span className="status status-warn mt-1.5">{m.transfer.status}</span>
      </span>
    </div>
  );
}

export function CustomersCard({ m }: { m: M }) {
  return (
    <div aria-hidden="true" className="card p-4 text-[14px]">
      <span className="font-medium">{m.customers.title}</span>
      <ul className="mt-2 divide-y divide-divider">
        {m.customers.list.map((x) => (
          <li key={x.name} className="flex items-center gap-3 py-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-soft text-[13px] font-medium text-accent-text">{x.name[0]}</span>
            <span className="flex-1">
              {x.name}
              <span className="tnum block text-[13px] text-fg-3">
                {m.customers.due} {taka(x.due)}
              </span>
            </span>
            <span className="rounded-full border border-divider px-3 py-1 text-[13px]">{m.customers.remind}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** AI Business Assistant chat (early). */
export function AiChat({ m, l, dark }: { m: M; l: Locale; dark?: boolean }) {
  return (
    <div aria-hidden="true" className={`rounded-[22px] p-4 text-[14px] ${dark ? "border border-white/10 bg-white/[0.06] text-dark-fg" : "card"}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-medium">
          <Sparkles size={16} strokeWidth={1.75} className="text-[#a78bfa]" />
          {m.chat.title}
        </span>
        <EarlyTag l={l} />
      </div>
      <p className={`ml-auto w-fit max-w-[85%] rounded-[16px] rounded-br-[4px] px-3.5 py-2 ${dark ? "bg-white/10" : "bg-muted"}`}>{m.chat.q}</p>
      <div className={`mt-2 max-w-[92%] rounded-[16px] rounded-bl-[4px] px-3.5 py-3 ${dark ? "bg-[#5b5cf6]/20" : "bg-accent-soft"}`}>
        <p>{m.chat.a}</p>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {[38, 52, 44, 61, 58, 72, 80].map((v, i) => (
            <span key={i} className="flex-1 rounded-[3px]" style={{ height: `${v}%`, background: i === 6 ? "#a78bfa" : dark ? "rgb(255 255 255 / .18)" : "#c7c8fb" }} />
          ))}
        </div>
      </div>
      <div className={`mt-3 flex items-center justify-between rounded-full px-4 py-2 ${dark ? "bg-white/[0.06] text-dark-fg-2" : "bg-muted text-fg-3"}`}>
        {m.chat.placeholder}
        <Send size={15} strokeWidth={1.75} />
      </div>
    </div>
  );
}

/** Social Autopilot post (early). */
export function SocialPost({ m, l, dark }: { m: M; l: Locale; dark?: boolean }) {
  return (
    <div aria-hidden="true" className={`rounded-[22px] p-4 text-[14px] ${dark ? "border border-white/10 bg-white/[0.06] text-dark-fg" : "card"}`}>
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1877f2] text-[13px] font-medium text-white">SF</span>
        <span className="flex-1 leading-tight">
          <span className="block font-medium">{m.social.page}</span>
          <span className={`text-[12px] ${dark ? "text-dark-fg-2" : "text-fg-3"}`}>{m.social.time}</span>
        </span>
        <EarlyTag l={l} />
      </div>
      <p className="mt-3">{m.social.caption}</p>
      <div className="mt-3 grid aspect-[16/9] place-items-center overflow-hidden rounded-[14px]" style={{ background: "linear-gradient(135deg,#fde68a,#fbcfe8 50%,#c7d2fe)" }}>
        <span className="rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium text-ink">
          <Sparkles size={12} className="mr-1 inline" />
          {m.social.by}
        </span>
      </div>
      <div className={`mt-3 flex justify-around text-[13px] ${dark ? "text-dark-fg-2" : "text-fg-3"}`}>
        {[Heart, MessageCircle, Share2].map((Icon, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <Icon size={14} strokeWidth={1.75} />
            {m.social.actions[i]}
          </span>
        ))}
      </div>
    </div>
  );
}

/** AI Content Studio (early). */
export function Studio({ m, l, dark }: { m: M; l: Locale; dark?: boolean }) {
  return (
    <div aria-hidden="true" className={`rounded-[22px] p-4 text-[14px] ${dark ? "border border-white/10 bg-white/[0.06] text-dark-fg" : "card"}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-medium">{m.studio.title}</span>
        <EarlyTag l={l} />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {m.studio.trends.map((t, i) => (
          <span key={t} className={`rounded-full px-3 py-1 text-[13px] ${i === 0 ? "bg-[#7c4deb] text-white" : dark ? "bg-white/10" : "bg-muted"}`}>
            # {t}
          </span>
        ))}
      </div>
      <p className={`mt-3 rounded-[14px] p-3 ${dark ? "bg-white/[0.06]" : "bg-muted"}`}>{m.studio.caption}</p>
      <span className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-white" style={{ background: "var(--grad-button)" }}>
        <Sparkles size={14} />
        {m.studio.button}
      </span>
    </div>
  );
}

/** Online Store product card (early). */
export function StoreCard({ m, l }: { m: M; l: Locale }) {
  return (
    <div aria-hidden="true" className="card overflow-hidden text-[14px]">
      <div className="flex items-center gap-2 border-b border-divider px-4 py-2.5 text-fg-3">
        <Search size={14} strokeWidth={1.75} />
        <span className="flex-1">{m.shop}</span>
        <EarlyTag l={l} />
      </div>
      <div className="grid grid-cols-[110px_1fr] gap-4 p-4">
        <div className="aspect-[3/4] rounded-[14px]" style={{ background: "linear-gradient(160deg,#e0e7ff,#c4b5fd)" }} />
        <div className="flex flex-col">
          <span className="font-medium">{m.store.product}</span>
          <span className="tnum mt-1 text-[20px]">{taka(m.store.price)}</span>
          <span className="mt-2 flex gap-1.5">
            {m.store.sizes.map((s, i) => (
              <span key={s} className={`grid h-8 w-9 place-items-center rounded-[10px] border text-[13px] ${i === 1 ? "border-ink" : "border-divider"}`}>
                {s}
              </span>
            ))}
          </span>
          <span className="mt-2 text-[12px] text-[var(--ok-text)]">{m.store.stock}</span>
          <span className="mt-auto flex items-center justify-center gap-2 rounded-full bg-ink py-2 text-white">
            <ShoppingCart size={14} />
            {m.store.add}
          </span>
        </div>
      </div>
    </div>
  );
}

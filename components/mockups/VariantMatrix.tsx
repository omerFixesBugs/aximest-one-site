import type { Content } from "@/content/en";

const sizes = ["S", "M", "L", "XL", "XXL"];
// Sample stock: rows = colours, cols = sizes. 0 = sold out.
const stock = [
  [8, 14, 12, 6, 3],
  [5, 11, 9, 0, 2],
  [10, 16, 13, 7, 4],
];
const dots = ["#5B7FD6", "#FFFFFF", "#111218"];

export default function VariantMatrix({ m }: { m: Content["mock"] }) {
  return (
    <div aria-hidden="true" className="glass p-4 text-[14px] sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-medium">{m.matrix.product}</span>
        <span className="text-fg-3">{m.shop}</span>
      </div>
      <div className="overflow-hidden rounded-[18px] bg-solid">
        <div className="grid grid-cols-[1.3fr_repeat(5,1fr)] items-center gap-1 border-b border-divider px-3 py-2 text-fg-3">
          <span>{m.matrix.size}</span>
          {sizes.map((s) => (
            <span key={s} className="text-center">
              {s}
            </span>
          ))}
        </div>
        {stock.map((row, r) => (
          <div key={r} className="grid grid-cols-[1.3fr_repeat(5,1fr)] items-center gap-1 border-b border-divider px-3 py-3 last:border-0">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-[#d5d8e2]" style={{ background: dots[r] }} />
              {m.matrix.colours[r]}
            </span>
            {row.map((n, c) =>
              n === 0 ? (
                <span key={c} className="text-center">
                  <span className="rounded-full bg-[var(--bad-soft)] px-1.5 py-0.5 text-[13px] font-medium whitespace-nowrap text-[var(--bad-text)]">
                    {m.matrix.soldOut}
                  </span>
                </span>
              ) : (
                <span key={c} className={`num text-center text-[22px] ${n <= 3 ? "text-[var(--warn-text)]" : ""}`}>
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

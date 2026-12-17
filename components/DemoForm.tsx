"use client";

import type { FormEvent } from "react";

type T = {
  formTitle: string; business: string; name: string; phone: string; type: string; typeOther: string;
  outlets: string; outletOptions: string[]; email: string; choose: string; submit: string; note: string; message: string;
};

const field = "h-12 w-full rounded-[12px] border border-[var(--line-2)] bg-[var(--ink-0)] px-4 text-[16px] text-fg transition-colors hover:border-[var(--fg-3)] focus:border-accent focus:shadow-[0_0_0_4px_rgb(91_92_246/0.15)] focus:outline-none";

/**
 * "Start a demo". With `action` (site.demoUrl) the form posts to the app;
 * without it, it opens WhatsApp with the details filled in.
 */
export function DemoForm({ t, types, action, whatsapp, lang }: { t: T; types: string[]; action: string; whatsapp: string; lang: string }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    if (action) return;
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const rows = (["business", "name", "phone", "type", "outlets", "email"] as const)
      .map((k) => [t[k], String(d.get(k) ?? "").trim()])
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    location.assign(`https://wa.me/${whatsapp}?text=${encodeURIComponent([t.message, "", ...rows].join("\n"))}`);
  }

  const label = "mb-2 block text-[14.5px] font-medium";
  return (
    <form action={action || undefined} method="post" onSubmit={submit} className="card relative p-6 md:p-8">
      <h2 className="h-card mb-6">{t.formTitle}</h2>
      <input type="hidden" name="lang" value={lang} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={label}>{t.business}</span>
          <input name="business" required autoComplete="organization" className={field} />
        </label>
        <label>
          <span className={label}>{t.name}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label>
          <span className={label}>{t.phone}</span>
          <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" pattern="[0-9+\-\s]{10,16}" className={field} />
        </label>
        <label>
          <span className={label}>{t.type}</span>
          <select name="type" required defaultValue="" className={field}>
            <option value="" disabled>
              {t.choose}
            </option>
            {[...types, t.typeOther].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>{t.outlets}</span>
          <select name="outlets" required defaultValue="" className={field}>
            <option value="" disabled>
              {t.choose}
            </option>
            {t.outletOptions.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={label}>{t.email}</span>
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary mt-7 w-full justify-center">
        {t.submit}
      </button>
      <p className="mt-4 text-center text-[14.5px] text-fg-3">{t.note}</p>
    </form>
  );
}

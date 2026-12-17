import { content, path, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { Logo } from "./ui";

export const telHref = (phone: string) => "tel:" + phone.replace(/[^+\d]/g, "");
export const waDisplay = "+" + site.whatsapp;

export default function Footer({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const pages = [
    { label: c.footer.home, href: path(l, "home") },
    { label: c.nav.clothing, href: path(l, "clothing") },
    { label: c.nav.pricing, href: path(l, "pricing") },
    { label: c.footer.contact, href: path(l, "contact") },
  ];
  const linkCls = "inline-flex min-h-11 items-center text-fg-2 hover:text-fg";
  return (
    <footer className="wrap pb-10">
      <div className="glass grid gap-10 p-8 md:grid-cols-[1.4fr_1fr_1fr] md:p-12">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-fg-2">{c.footer.line}</p>
        </div>
        <div>
          <h2 className="mb-2 text-[15px] font-medium">{c.footer.pages}</h2>
          <ul>
            {pages.map((p) => (
              <li key={p.href}>
                <a href={p.href} className={linkCls}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-[15px] font-medium">{c.footer.contact}</h2>
          <ul>
            <li>
              <a href={waLink(site.whatsappMessage[l])} className={`${linkCls} tnum`} target="_blank" rel="noopener noreferrer">
                WhatsApp {waDisplay}
              </a>
            </li>
            <li>
              <a href={telHref(site.phone)} className={`${linkCls} tnum`}>
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={linkCls}>
                {site.email}
              </a>
            </li>
            {site.facebook && (
              <li>
                <a href={site.facebook} className={linkCls} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-divider pt-6 text-[15px] text-fg-3 md:col-span-3">
          <span>{c.footer.copyright}</span>
          {site.legal.terms && (
            <a href={site.legal.terms} className={linkCls}>
              {c.footer.terms}
            </a>
          )}
          {site.legal.privacy && (
            <a href={site.legal.privacy} className={linkCls}>
              {c.footer.privacy}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

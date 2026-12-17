import { MessageCircle } from "lucide-react";
import { content, path, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { EarlyTag, Logo } from "./ui";

export const telHref = (phone: string) => "tel:" + phone.replace(/[^+\d]/g, "");
export const waDisplay = "+" + site.whatsapp;

export default function Footer({ locale: l }: { locale: Locale }) {
  const c = content(l);
  const linkCls =
    "inline-flex min-h-10 items-center gap-2 text-[15px] text-fg-2 hover:text-fg";
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  const col = (
    title: string,
    items: { label: string; href: string; early?: boolean; ext?: boolean }[],
  ) => (
    <div>
      <h2 className="mb-3 text-[15px] font-medium">{title}</h2>
      <ul>
        {items.map((x) => (
          <li key={x.label}>
            <a href={x.href} className={linkCls} {...(x.ext ? ext : {})}>
              {x.label}
              {x.early && <EarlyTag l={l} />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="border-t border-divider bg-white">
      <div className="wrap-wide py-16 md:py-20">
        <div className="grid gap-12">
          <div className="flex flex-col gap-x-16 md:flex-row md:items-end md:justify-between">
            <div>
              <Logo />
              <p className="mt-5 max-w-xs text-fg-2">{c.footer.line}</p>
              <a
                href={waLink(c.footer.updatesMessage)}
                {...ext}
                className="card mt-8 flex max-w-md items-center gap-4 p-5 hover:shadow-[var(--shadow-lg)]"
              >
                <span className="squircle squircle-sm t-mint">
                  <MessageCircle
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span>
                  <span className="block font-medium">
                    {c.footer.updatesTitle}
                  </span>
                  <span className="block text-[15px] text-fg-2">
                    {c.footer.updatesText}
                  </span>
                </span>
              </a>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.7fr_1fr]">
            {col(
              c.footer.platform,
              site.modules.map((m) => ({
                label: m.name[l],
                href: path(l, "platform", "#" + m.group),
                early: m.status === "early",
              })),
            )}
            {col(
              c.footer.industries,
              site.industries.map((x) => ({
                label: x.name[l],
                href: path(l, "industries", "#" + x.id),
                early: x.status === "early",
              })),
            )}
            {col(c.footer.company, [
              { label: c.footer.home, href: path(l, "home") },
              { label: c.nav.platform, href: path(l, "platform") },
              { label: c.nav.pricing, href: path(l, "pricing") },
              { label: c.nav.contact, href: path(l, "contact") },
            ])}
            {col(c.footer.contact, [
              {
                label: `WhatsApp ${waDisplay}`,
                href: waLink(site.whatsappMessage[l]),
                ext: true,
              },
              { label: site.phone, href: telHref(site.phone) },
              { label: site.email, href: `mailto:${site.email}` },
              ...(site.facebook
                ? [{ label: "Facebook", href: site.facebook, ext: true }]
                : []),
            ])}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-divider pt-6 text-[15px] text-fg-3">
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

import { content, path, to, waLink, type Locale } from "@/lib/site";
import { site } from "@/site.config";
import { deptHref, groups } from "./Header";
import { Ctas, Logo } from "./ui";

export const telHref = (phone: string) => "tel:" + phone.replace(/[^+\d]/g, "");
// WhatsApp and phone are the same number.
export const waDisplay = site.phone;
// Phone numbers never break across lines (non-breaking space and hyphen).
const keep = (s: string) => s.replace(/ /g, "\u00a0").replace(/-/g, "\u2011");

const ext = { target: "_blank", rel: "noopener noreferrer" };
const linkCls = "inline-flex min-h-9 flex-wrap items-center gap-x-2 gap-y-1 py-0.5 text-[15px] text-fg-2 transition-colors hover:text-[var(--fg)]";

export default function Footer({ locale: l, pid }: { locale: Locale; pid: string }) {
  const c = content(l);
  const col = (title: string, items: { label: string; href: string; early?: boolean; ext?: boolean }[], key?: string) => (
    <div key={key ?? title}>
      <h2 className="mono mb-4">{title}</h2>
      <ul>
        {items.map((x) => (
          <li key={x.label}>
            <a href={x.href} className={linkCls} {...(x.ext ? ext : {})}>
              {x.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="border-t border-[var(--line)] bg-ink-0">
      <div className="wrap pt-20 pb-10 md:pt-28">
        <div className="flex flex-col gap-10 border-b border-[var(--line)] pb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-[22px] leading-snug tracking-[-0.02em]">{c.footer.line}</p>
          </div>
          <Ctas l={l} pid={pid} alt={{ label: c.footer.updatesTitle, href: waLink(c.footer.updatesMessage) }} keepAlt />
        </div>

        <div className="grid gap-x-8 gap-y-12 pt-16 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[repeat(7,1fr)_1.1fr_1.2fr]">
          {groups.map((g) =>
            col(
              c.groups[g].name,
              site.modules.filter((m) => m.group === g).map((m) => ({ label: m.name[l], href: deptHref(l, g), early: m.status === "early" })),
              g,
            ),
          )}
          {col(c.nav.industries, [
            ...site.industries.filter((x) => x.status === "live").map((x) => ({ label: x.name[l], href: to(l, "/industries/" + x.id) })),
            { label: c.cta.seeIndustries, href: path(l, "industries") },
          ])}
          {col(c.footer.company, [
            { label: c.nav.platform, href: path(l, "platform") },
            { label: c.nav.industries, href: path(l, "industries") },
            { label: c.nav.howItWorks, href: to(l, "/how-it-works") },
            { label: c.nav.security, href: to(l, "/security") },
            { label: c.nav.pricing, href: path(l, "pricing") },
          ])}
          {col(c.footer.contact, [
            { label: `WhatsApp\u00a0${keep(waDisplay)}`, href: waLink(site.whatsappMessage[l]), ext: true },
            { label: keep(site.phone), href: telHref(site.phone) },
            { label: site.email, href: `mailto:${site.email}` },
            ...(site.facebook ? [{ label: "Facebook", href: site.facebook, ext: true }] : []),
          ])}
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-fg-3">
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

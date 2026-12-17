import { Menu, Plus, X } from "lucide-react";
import { content, fill, num, pageId, path, primaryCta, signInUrl, to, type Locale, type PageKey } from "@/lib/site";
import { site, type Group } from "@/site.config";
import { Mega, ThemeToggle } from "./scroll";
import { Button, Icon, Logo } from "./ui";

export const groups: Group[] = ["sell", "stock", "money", "people", "grow", "ai"];
export const deptHref = (l: Locale, g: Group) => to(l, "/platform/" + g);

export default function Header({ locale: l, page, here }: { locale: Locale; page: PageKey; here?: string }) {
  const c = content(l);
  const cta = primaryCta(l, pageId(page, here));
  const links = [
    { key: "industries", label: c.nav.industries, href: path(l, "industries") },
    { key: "how", label: c.nav.howItWorks, href: to(l, "/how-it-works") },
    { key: "pricing", label: c.nav.pricing, href: path(l, "pricing") },
    { key: "contact", label: c.nav.contact, href: path(l, "contact") },
  ];
  const cur = (k: string) => (page === k ? "page" : undefined);
  const mods = (g: Group) => site.modules.filter((m) => m.group === g);

  return (
    <header className="site-header">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-10 focus:rounded-[10px] focus:bg-[var(--fg)] focus:px-4 focus:py-2 focus:text-[var(--ink-0)]"
      >
        {c.a11y.skip}
      </a>
      <div className="wrap flex h-full items-center gap-1">
        <a href={path(l, "home")} className="mr-auto flex shrink-0 items-center gap-2.5 py-2 lg:mr-4 xl:mr-8" aria-label="Aximest One">
          <Logo />
          <span className="h-4 w-px bg-[var(--line-2)]" aria-hidden="true" />
          <span className="text-[14px] font-medium" aria-hidden="true">
            One
          </span>
        </a>

        <nav aria-label={c.a11y.mainNav} className="mr-auto hidden items-center lg:flex">
          <Mega label={c.nav.platform} menuLabel={c.a11y.openMenu} current={page === "platform"}>
            <div className="wrap grid grid-cols-[1fr_300px] gap-10 py-10 xl:grid-cols-[1fr_340px]">
              <div className="grid grid-cols-3 gap-x-10 gap-y-10 min-[1800px]:grid-cols-6 min-[1800px]:gap-x-6">
                {groups.map((g) => (
                  <div key={g}>
                    <a
                      href={deptHref(l, g)}
                      className="mono block hover:text-[var(--fg)] aria-[current=page]:text-[var(--fg)]"
                      aria-current={here === "/platform/" + g ? "page" : undefined}
                    >
                      {c.groups[g].name}
                    </a>
                    <ul className="mt-4 space-y-1">
                      {mods(g).map((m) => (
                        <li key={m.id}>
                          <a href={deptHref(l, g)} className="-mx-2 flex gap-3 rounded-[10px] p-2 transition-colors hover:bg-[var(--hover-bg)]">
                            <Icon name={m.icon} small />
                            <span className="min-w-0">
                              <span className="block text-[14.5px] leading-snug font-medium">{m.name[l]}</span>
                              <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-fg-3">{m.line[l]}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <div className="card glow flex flex-1 flex-col justify-end overflow-hidden p-6">
                  <p className="mono">{c.mega.featEyebrow}</p>
                  <p className="mt-3 text-[22px] leading-tight font-medium tracking-[-0.02em]">{c.mega.featTitle}</p>
                  <p className="mt-2 text-[15px] text-fg-2">{c.mega.featText}</p>
                  <Button href={cta.href} small className="mt-6 self-start">
                    {cta.label}
                  </Button>
                  {cta.note && <p className="mt-2 text-[13.5px] text-fg-3">{cta.note}</p>}
                </div>
                <div>
                  <a href={path(l, "industries")} className="mono hover:text-[var(--fg)]">
                    {c.nav.industries}
                  </a>
                  <ul className="mt-2">
                    {site.industries
                      .filter((x) => x.status === "live")
                      .map((x) => (
                        <li key={x.id}>
                          <a
                            href={to(l, "/industries/" + x.id)}
                            className="-mx-2 block rounded-[8px] px-2 py-1.5 text-[14.5px] transition-colors hover:bg-[var(--hover-bg)] aria-[current=page]:text-accent-text"
                            aria-current={here === "/industries/" + x.id ? "page" : undefined}
                          >
                            {x.name[l]}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
                <a href={path(l, "platform")} className="link-arrow text-[15px]">
                  {c.mega.overview} · {fill(c.mega.all, { n: num(l, site.modules.length) })}
                </a>
              </div>
            </div>
          </Mega>
          {links.map((x) => (
            <a key={x.key} href={x.href} className="nav-link" aria-current={cur(x.key)}>
              {x.label}
            </a>
          ))}
        </nav>

        <ThemeToggle label={c.a11y.theme} />
        <LangSwitch locale={l} page={page} here={here} />
        <a href={signInUrl} className="nav-link hidden lg:inline-flex">
          {c.nav.signIn}
        </a>
        <span className="ml-2 hidden lg:block">
          <Button href={cta.href} small>
            {cta.label}
          </Button>
        </span>

        {/* Phones and tablets: a full-screen sheet with one accordion per department */}
        <details className="menu group/menu lg:hidden">
          <summary className="grid h-11 w-11 place-items-center rounded-[10px] border border-[var(--line-2)]" aria-label={c.a11y.menu}>
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" className="group-open/menu:hidden" />
            <X size={20} strokeWidth={1.5} aria-hidden="true" className="hidden group-open/menu:block" />
          </summary>
          <div className="menu-sheet">
            <nav aria-label={c.a11y.mainNav} className="wrap py-6">
              <a
                href={path(l, "platform")}
                className="flex min-h-14 items-center border-b border-[var(--line)] text-[20px] font-medium"
                aria-current={cur("platform")}
              >
                {c.nav.platform}
              </a>
              {groups.map((g) => (
                <details key={g} className="acc border-b border-[var(--line)]">
                  <summary className="flex min-h-14 items-center justify-between text-[17px] text-fg-2">
                    {c.groups[g].name}
                    <Plus size={18} strokeWidth={1.5} className="faq-icon" aria-hidden="true" />
                  </summary>
                  <ul className="pb-4">
                    {mods(g).map((m) => (
                      <li key={m.id}>
                        <a href={deptHref(l, g)} className="flex min-h-12 items-center gap-3 py-1.5">
                          <Icon name={m.icon} small />
                          <span className="text-[16px]">{m.name[l]}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <details className="acc border-b border-[var(--line)]">
                <summary className="flex min-h-14 items-center justify-between text-[20px] font-medium">
                  {c.nav.industries}
                  <Plus size={18} strokeWidth={1.5} className="faq-icon" aria-hidden="true" />
                </summary>
                <ul className="pb-4">
                  {site.industries
                    .filter((x) => x.status === "live")
                    .map((x) => (
                      <li key={x.id}>
                        <a
                          href={to(l, "/industries/" + x.id)}
                          className="flex min-h-12 items-center text-[16px]"
                          aria-current={here === "/industries/" + x.id ? "page" : undefined}
                        >
                          {x.name[l]}
                        </a>
                      </li>
                    ))}
                  <li>
                    <a href={path(l, "industries")} className="link-arrow min-h-12 text-[16px]" aria-current={page === "industries" && !here ? "page" : undefined}>
                      {c.cta.seeIndustries}
                    </a>
                  </li>
                </ul>
              </details>
              {links
                .filter((x) => x.key !== "industries")
                .map((x) => (
                  <a
                    key={x.key}
                    href={x.href}
                    className="flex min-h-14 items-center border-b border-[var(--line)] text-[20px] font-medium"
                    aria-current={cur(x.key)}
                  >
                    {x.label}
                  </a>
                ))}
              <a href={signInUrl} className="flex min-h-14 items-center text-[17px] text-fg-2">
                {c.nav.signIn}
              </a>
              <Button href={cta.href} className="mt-6 w-full">
                {cta.label}
              </Button>
              {cta.note && <p className="mt-3 text-center text-[14.5px] text-fg-3">{cta.note}</p>}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}

function LangSwitch({ locale, page, here }: { locale: Locale; page: PageKey; here?: string }) {
  const item = (l: Locale, label: string) => (
    <a
      href={here ? to(l, here) : path(l, page)}
      hrefLang={l}
      lang={l}
      aria-current={l === locale ? "true" : undefined}
      className={`inline-flex h-8 min-w-10 items-center justify-center rounded-[8px] px-2.5 text-[13px] font-medium transition-colors ${
        l === locale ? "bg-[var(--line-2)] text-[var(--fg)]" : "text-fg-3 hover:text-[var(--fg)]"
      }`}
    >
      {label}
    </a>
  );
  return (
    <div className="mr-1 flex shrink-0 rounded-[10px] border border-[var(--line)] p-0.5" aria-label={content(locale).a11y.switchTo} role="group">
      {item("en", "EN")}
      {item("bn", "বাং")}
    </div>
  );
}

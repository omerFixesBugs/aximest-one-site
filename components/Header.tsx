import { ChevronDown, Menu } from "lucide-react";
import { content, path, primaryCta, signInUrl, type Locale, type PageKey } from "@/lib/site";
import { site, type Group } from "@/site.config";
import { ModuleIcon } from "./icons";
import { Button, EarlyTag, Logo } from "./ui";

export const groups: Group[] = ["sell", "stock", "money", "people", "grow", "ai"];

export default function Header({ locale: l, page }: { locale: Locale; page: PageKey }) {
  const c = content(l);
  const cta = primaryCta(l);
  const links = [
    { key: "industries", label: c.nav.industries, href: path(l, "industries") },
    { key: "pricing", label: c.nav.pricing, href: path(l, "pricing") },
    { key: "contact", label: c.nav.contact, href: path(l, "contact") },
  ];
  const cur = (k: string) => (page === k ? "page" : undefined);

  return (
    <header className="site-header sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-solid focus:px-4 focus:py-2">
        {c.a11y.skip}
      </a>
      <div className="wrap-wide flex h-[76px] items-center gap-2">
        <a href={path(l, "home")} className="mr-auto flex shrink-0 items-center py-2 lg:mr-6" aria-label="Aximest One">
          <Logo />
          {/* The lockup PNG has ~7px of side padding, so the divider needs no left margin. */}
          <span className="h-[18px] w-px bg-[rgba(17,18,24,0.22)]" aria-hidden="true" />
          <span className="product-name" aria-hidden="true">
            One
          </span>
        </a>

        <nav aria-label={c.a11y.mainNav} className="mr-auto hidden items-center gap-0.5 lg:flex">
          <div className="mega">
            <a href={path(l, "platform")} className="nav-link" aria-current={cur("platform")}>
              {c.nav.platform}
              <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <div className="mega-panel">
              <div className="card grid grid-cols-3 gap-x-6 gap-y-5 p-6 shadow-[var(--shadow-lg)]">
                {groups.map((g) => (
                  <div key={g}>
                    <a href={path(l, "platform", "#" + g)} className="text-[13px] font-medium tracking-[0.08em] text-fg-3 uppercase hover:text-accent-text">
                      {c.groups[g].name}
                    </a>
                    <ul className="mt-2 space-y-1">
                      {site.modules
                        .filter((m) => m.group === g)
                        .map((m) => (
                          <li key={m.id}>
                            <a href={path(l, "platform", "#" + g)} className="flex min-h-9 items-center gap-2.5 rounded-lg text-[14px] leading-tight hover:text-accent-text">
                              <span className={`squircle !h-7 !w-7 !rounded-[8px] t-${m.tint}`}>
                                <ModuleIcon name={m.icon} size={15} />
                              </span>
                              <span>
                                {m.name[l]}
                                {m.status === "early" && (
                                  <span className="mt-0.5 block">
                                    <EarlyTag l={l} />
                                  </span>
                                )}
                              </span>
                            </a>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {links.map((x) => (
            <a key={x.key} href={x.href} className="nav-link" aria-current={cur(x.key)}>
              {x.label}
            </a>
          ))}
        </nav>

        <LangSwitch locale={l} page={page} />
        <a href={signInUrl} className="hidden min-h-11 items-center px-3 text-[15px] font-medium text-fg-2 hover:text-fg lg:inline-flex">
          {c.nav.signIn}
        </a>
        <span className="hidden lg:block">
          <Button href={cta.href} small>
            {cta.label}
          </Button>
        </span>

        <details className="menu relative lg:hidden">
          <summary className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(17,18,24,0.12)] bg-white" aria-label={c.a11y.menu}>
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          </summary>
          <div className="card absolute right-0 top-14 flex w-[min(86vw,340px)] flex-col gap-1 p-3 shadow-[var(--shadow-lg)]">
            <nav aria-label={c.a11y.mainNav} className="flex flex-col">
              <a href={path(l, "platform")} className="nav-link" aria-current={cur("platform")}>
                {c.nav.platform}
              </a>
              {links.map((x) => (
                <a key={x.key} href={x.href} className="nav-link" aria-current={cur(x.key)}>
                  {x.label}
                </a>
              ))}
              <a href={signInUrl} className="nav-link text-fg-2">
                {c.nav.signIn}
              </a>
            </nav>
            <Button href={cta.href} small className="mt-2 w-full">
              {cta.label}
            </Button>
          </div>
        </details>
      </div>
    </header>
  );
}

function LangSwitch({ locale, page }: { locale: Locale; page: PageKey }) {
  const item = (l: Locale, label: string) => (
    <a
      href={path(l, page)}
      hrefLang={l}
      lang={l}
      aria-current={l === locale ? "true" : undefined}
      className={`inline-flex h-10 min-w-11 items-center justify-center rounded-full px-3 text-[14px] font-medium ${
        l === locale ? "bg-ink text-white" : "text-fg-2 hover:text-fg"
      }`}
    >
      {label}
    </a>
  );
  return (
    <div className="flex shrink-0 rounded-full border border-[rgba(17,18,24,0.1)] bg-white/70 p-0.5" aria-label={content(locale).a11y.switchTo} role="group">
      {item("en", "EN")}
      {item("bn", "বাং")}
    </div>
  );
}

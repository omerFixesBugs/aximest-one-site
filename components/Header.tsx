import { Menu } from "lucide-react";
import { content, path, primaryCta, signInUrl, type Locale, type PageKey } from "@/lib/site";
import { Cta, Logo } from "./ui";

export default function Header({ locale: l, page }: { locale: Locale; page: PageKey }) {
  const c = content(l);
  const cta = primaryCta(l);
  const links = [
    { label: c.nav.features, href: path(l, "home", "#features") },
    { label: c.nav.shops, href: path(l, "home", "#shops") },
    { label: c.nav.clothing, href: path(l, "clothing"), current: page === "clothing" },
    { label: c.nav.pricing, href: path(l, "pricing"), current: page === "pricing" },
    { label: c.nav.faq, href: path(l, "home", "#faq") },
  ];
  const navLinks = links.map((x) => (
    <a key={x.href} href={x.href} className="nav-link" aria-current={x.current ? "page" : undefined}>
      {x.label}
    </a>
  ));

  return (
    <header className="site-header sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-solid focus:px-4 focus:py-2">
        {c.a11y.skip}
      </a>
      <div className="wrap flex h-[76px] items-center gap-3">
        <a href={path(l, "home")} className="mr-auto flex shrink-0 items-center py-2 xl:mr-0" aria-label="Aximest One">
          <Logo />
          {/* The lockup PNG has ~7px of side padding, so the divider needs no left margin. */}
          <span className="h-[18px] w-px bg-[rgba(17,18,24,0.22)]" aria-hidden="true" />
          <span className="product-name" aria-hidden="true">
            One
          </span>
        </a>

        <nav aria-label={c.a11y.mainNav} className="nav-pill pill mx-auto hidden gap-0.5 p-1 xl:flex">
          {navLinks}
        </nav>

        <LangSwitch locale={l} page={page} />
        <a href={signInUrl} className="hidden min-h-11 items-center px-2 text-[15px] font-medium text-fg-2 hover:text-fg xl:inline-flex">
          {c.nav.signIn}
        </a>
        <span className="hidden xl:block">
          <Cta href={cta.href} small>
            {cta.label}
          </Cta>
        </span>

        <details className="menu relative xl:hidden">
          <summary className="pill nav-pill h-11 w-11 justify-center" aria-label={c.a11y.menu}>
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          </summary>
          <div className="glass absolute right-0 top-14 flex w-[min(84vw,320px)] flex-col gap-1 !bg-solid p-3">
            <nav aria-label={c.a11y.mainNav} className="flex flex-col">
              {navLinks}
            </nav>
            <a href={signInUrl} className="nav-link text-fg-2">
              {c.nav.signIn}
            </a>
            <div className="mt-2">
              <Cta href={cta.href} small>
                {cta.label}
              </Cta>
            </div>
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
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-[14px] font-medium ${
        l === locale ? "bg-ink text-white" : "text-fg-2 hover:text-fg"
      }`}
    >
      {label}
    </a>
  );
  return (
    <div className="nav-pill pill shrink-0 gap-0 p-0.5" aria-label={content(locale).a11y.switchTo} role="group">
      {item("en", "EN")}
      {item("bn", "বাং")}
    </div>
  );
}

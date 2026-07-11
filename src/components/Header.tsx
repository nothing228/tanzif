import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext";
import type { LocaleKey } from "../i18n/translations";
import { useTheme } from "../hooks/useTheme";
import { IconMoon, IconSun, Logo } from "./icons";
import "./Header.scss";

const LANGS: { key: LocaleKey; label: string }[] = [
  { key: "uz", label: "Oʻz" },
  { key: "oz", label: "Ўз" },
  { key: "ru", label: "Ру" },
];

export function Header() {
  const { t, lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#calc", label: t.nav.calc },
    { href: "#tracking", label: t.nav.process },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#business", label: t.nav.business },
    { href: "#club", label: t.nav.club },
    { href: "#knowledge", label: t.nav.knowledge },
  ];

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#top" className="header__brand" aria-label="TANZIF">
          <Logo size={36} />
          <span className="header__name">TANZIF</span>
        </a>

        <nav className={`header__nav ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="header__theme"
            onClick={toggle}
            aria-label={t.nav.theme}
            title={t.nav.theme}
          >
            {theme === "dark" ? <IconSun size={17} /> : <IconMoon size={17} />}
          </button>
          <div className="header__langs" role="group" aria-label="Til / Язык">
            {LANGS.map((l) => (
              <button
                key={l.key}
                className={lang === l.key ? "is-active" : ""}
                onClick={() => setLang(l.key)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <a href="#calc" className="btn btn--primary header__cta">
            {t.nav.order}
          </a>
          <button
            className={`header__burger ${open ? "is-open" : ""}`}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

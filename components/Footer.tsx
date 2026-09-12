"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col gap-6 border-t border-line px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <p className="font-body text-sm text-steel">
        © {year} Рауан Абулханов. {t.footer.line}
      </p>
      <nav className="flex gap-6">
        <a href="#top" data-magnetic className="font-body text-sm text-paper/70 hover:text-paper">
          {locale === "ru" ? "наверх" : "top"}
        </a>
        <a href="#about" data-magnetic className="font-body text-sm text-paper/70 hover:text-paper">
          {t.nav.about}
        </a>
        <a href="#works" data-magnetic className="font-body text-sm text-paper/70 hover:text-paper">
          {t.nav.works}
        </a>
        <a href="#contact" data-magnetic className="font-body text-sm text-paper/70 hover:text-paper">
          {t.nav.contact}
        </a>
      </nav>
    </footer>
  );
}

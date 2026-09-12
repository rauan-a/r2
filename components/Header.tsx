"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Header() {
  const { t, locale, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#works", label: t.nav.works },
    { href: "#contact", label: t.nav.contact }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-5 mix-blend-difference sm:px-10">
      <a href="#top" data-magnetic className="font-display text-sm text-paper">
        рауан абулханов
      </a>

      <nav className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            data-magnetic
            className="font-body text-sm text-paper/80 transition-colors duration-300 hover:text-paper"
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://youtube.com/@norwiie"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="font-body text-sm text-paper/80 transition-colors duration-300 hover:text-paper"
        >
          youtube
        </a>
        <button
          type="button"
          onClick={toggleLocale}
          data-magnetic
          className="font-body text-sm text-paper"
          aria-label="toggle language"
        >
          {locale === "ru" ? "en" : "ru"}
        </button>
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-magnetic
        className="relative z-[110] flex h-9 w-9 flex-col items-center justify-center gap-[6px] md:hidden"
        aria-label={open ? t.nav.close : t.nav.menu}
        aria-expanded={open}
      >
        <motion.span
          className="block h-px w-6 bg-paper"
          animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
          transition={{ duration: 0.25 }}
        />
        <motion.span
          className="block h-px w-6 bg-paper"
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="block h-px w-6 bg-paper"
          animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
          transition={{ duration: 0.25 }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.83, 0, 0.17, 1] }}
            className="fixed inset-0 z-[105] flex flex-col justify-center gap-8 bg-ink px-8 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-clamp3 text-paper"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://youtube.com/@norwiie"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="font-display text-clamp3 text-paper"
            >
              youtube
            </a>
            <button
              type="button"
              onClick={() => {
                toggleLocale();
                setOpen(false);
              }}
              className="mt-4 w-fit font-body text-lg text-volt"
            >
              {locale === "ru" ? "switch to english" : "переключить на русский"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

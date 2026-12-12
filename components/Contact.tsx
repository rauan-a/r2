"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="px-6 py-28 sm:px-10 sm:py-36">
      <div className="mb-16 max-w-2xl">
        <h2 className="font-display text-clamp2 text-paper">{t.contact.heading}</h2>
        <p className="mt-6 font-body text-lg text-steel">{t.contact.intro}</p>
      </div>

      <div className="flex flex-col gap-6 border-t border-line pt-10">
        <a
          href="https://wa.me/77783464653"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="group flex items-center justify-between border-b border-line pb-6 transition-colors duration-300"
        >
          <span className="font-display text-clamp1 leading-none text-paper transition-colors duration-300 group-hover:text-volt">
            Whatsapp
          </span>
          <span className="hidden font-body text-lg text-steel sm:block">{t.contact.telegram}</span>
        </a>

        <a
          href="https://www.instagram.com/rauan.web"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="group flex items-center justify-between border-b border-line pb-6 transition-colors duration-300"
        >
          <span className="font-display text-clamp1 leading-none text-paper transition-colors duration-300 group-hover:text-volt">
            Instagram
          </span>
          <span className="hidden font-body text-lg text-steel sm:block">{t.contact.youtube}</span>
        </a>
      </div>
    </section>
  );
}

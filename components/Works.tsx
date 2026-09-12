"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects } from "@/lib/i18n/translations";

const gradients = [
  "linear-gradient(135deg, #f2c200 0%, #0a0a0a 70%)",
  "linear-gradient(135deg, #8a93a6 0%, #0a0a0a 70%)",
  "linear-gradient(135deg, #f2efe7 0%, #141312 65%)",
  "linear-gradient(135deg, #f2c200 0%, #8a93a6 55%, #0a0a0a 100%)"
];

export default function Works() {
  const { t, locale } = useLanguage();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="works" className="px-6 py-28 sm:px-10 sm:py-36">
      <div className="mb-16 max-w-2xl">
        <h2 className="font-display text-clamp2 text-paper">{t.works.heading}</h2>
        <p className="mt-6 font-body text-lg text-steel">{t.works.intro}</p>
      </div>

      <div className="border-t border-line">
        {projects.map((project, i) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group relative flex items-center justify-between gap-6 border-b border-line py-8 sm:py-10"
          >
            <div className="flex items-baseline gap-4 sm:gap-8">
              <span className="font-body text-sm text-steel">{`0${i + 1}`}</span>
              <span className="font-display text-clamp3 text-paper transition-transform duration-500 ease-smooth group-hover:translate-x-3 group-hover:text-volt">
                {project.name}
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span className="hidden font-body text-sm text-steel sm:block">
                {locale === "ru" ? project.tagRu : project.tagEn}
              </span>
              <span className="font-body text-sm text-paper/70 transition-colors duration-300 group-hover:text-paper">
                {t.works.open}
              </span>
            </div>

            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                hovered === i
                  ? { opacity: 1, scale: 1, rotate: 0 }
                  : { opacity: 0, scale: 0.85, rotate: -6 }
              }
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ background: gradients[i % gradients.length] }}
              className="pointer-events-none absolute right-0 top-1/2 hidden h-40 w-64 -translate-y-1/2 items-end p-4 sm:flex"
            >
              <span className="font-display text-sm text-ink/70">{project.url.replace("https://", "")}</span>
            </motion.div>
          </a>
        ))}
      </div>
    </section>
  );
}

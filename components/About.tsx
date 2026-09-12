"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const spans = ["col-span-6 sm:col-span-3", "col-span-6 sm:col-span-3", "col-span-6 sm:col-span-2", "col-span-6 sm:col-span-2", "col-span-6 sm:col-span-2", "col-span-6 sm:col-span-4", "col-span-6 sm:col-span-2", "col-span-6 sm:col-span-3", "col-span-6 sm:col-span-3"];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="px-6 py-28 sm:px-10 sm:py-36">
      <div className="mb-16 max-w-2xl">
        <h2 className="font-display text-clamp2 text-paper">{t.about.heading}</h2>
        <p className="mt-6 font-body text-lg text-steel">{t.about.intro}</p>
      </div>

      <div className="grid grid-cols-6 border-t border-l border-line">
        {t.about.facts.map((fact, i) => (
          <motion.div
            key={fact.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: "easeOut" }}
            className={`${spans[i]} border-b border-r border-line p-6 transition-colors duration-300 hover:bg-surface sm:p-8`}
          >
            <h3 className="font-display text-xl text-volt sm:text-2xl">{fact.title}</h3>
            <p className="mt-3 font-body text-base text-paper/80">{fact.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Marquee from "./Marquee";

export default function Hero() {
  const { t } = useLanguage();
  const [glitching, setGlitching] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 280);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
    >
      <div className="flex flex-1 flex-col justify-center px-6 sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mb-4 font-body text-lg text-steel"
        >
          {t.hero.role}
        </motion.p>

        <h1
          ref={wrapRef}
          className={`glitch-wrap font-display text-clamp1 leading-[0.92] tracking-tight text-paper ${
            glitching ? "glitch-active" : ""
          }`}
        >
          Рауан
          <br />
          Абулханов
          <span className="glitch-layer glitch-layer-cyan text-cyan-400" aria-hidden="true">
            Рауан
            <br />
            Абулханов
          </span>
          <span className="glitch-layer glitch-layer-magenta text-pink-500" aria-hidden="true">
            Рауан
            <br />
            Абулханов
          </span>
        </h1>
      </div>

      <div className="-mx-6 -rotate-1 border-y border-line bg-volt py-4 sm:-mx-10">
        <Marquee items={t.hero.marquee} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="pointer-events-none absolute bottom-24 right-6 hidden font-body text-sm text-steel sm:block sm:right-10"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          {t.hero.scroll}
        </motion.span>
      </motion.div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const { locale } = useLanguage();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setProgress(100);
      setDone(true);
      return;
    }

    let raf: number;
    let start: number | null = null;
    const durationMs = 1400;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(step);

    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (done) {
      document.body.style.overflow = "";
    }
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.7, ease: [0.83, 0, 0.17, 1] }
          }}
        >
          <div className="font-display text-clamp2 tabular-nums text-paper">
            {progress.toString().padStart(2, "0")}
            <span className="text-volt">%</span>
          </div>
          <div className="mt-6 h-px w-40 overflow-hidden bg-line sm:w-56">
            <motion.div
              className="h-full bg-volt"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <p className="mt-6 font-body text-sm text-steel">
            {locale === "ru" ? "рауан абулханов" : "rauan abulkhanov"}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

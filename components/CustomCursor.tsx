"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || prefersReducedMotion) {
      return;
    }

    document.body.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let scale = 1;
    let targetScale = 1;
    let hasMoved = false;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        // Snap to the real position on the very first event instead of easing
        // in from the screen center, and reveal the dot only once we know
        // where the pointer actually is.
        x = targetX;
        y = targetY;
        hasMoved = true;
        dot.style.opacity = "1";
      }
      const hovered = (e.target as HTMLElement)?.closest?.("[data-magnetic]");
      targetScale = hovered ? 2.4 : 1;
    };

    window.addEventListener("mousemove", onMove);

    let rafId: number;
    const tick = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      scale += (targetScale - scale) * 0.2;
      dot.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}

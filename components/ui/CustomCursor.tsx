"use client";

import { useEffect, useRef } from "react";

/**
 * Curseur custom discret : un point qui suit le pointeur + un anneau qui
 * traîne légèrement (lerp). Actif uniquement sur desktop (pointer: fine)
 * et si l'utilisateur n'a pas demandé un mouvement réduit.
 * Aucune mise à jour d'état React : tout passe par rAF + style.transform.
 * La boucle s'arrête d'elle-même quand l'anneau a convergé (main thread
 * idle pointeur immobile) et se réveille au prochain mouvement.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("cursor-active");
    let x = -100;
    let y = -100;
    let ringX = -100;
    let ringY = -100;
    let hovering = false;
    let lastHover: boolean | null = null;
    let rafId = 0;
    let running = false;

    const tick = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      dot.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      const scale = hovering ? 1.6 : 1;
      ring.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0) scale(${scale})`;
      if (hovering !== lastHover) {
        lastHover = hovering;
        ring.style.borderColor = hovering
          ? "rgba(138, 120, 255, 0.75)"
          : "rgba(242, 239, 247, 0.4)";
      }
      // Anneau arrivé à destination : on coupe la boucle jusqu'au prochain move
      if (Math.abs(x - ringX) < 0.3 && Math.abs(y - ringY) < 0.3) {
        running = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as Element | null;
      hovering = !!target?.closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("cursor-active");
    };
  }, []);

  return (
    <div aria-hidden="true" className="hidden [@media(pointer:fine)]:block">
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] size-1.5 rounded-full bg-ink"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] size-[34px] rounded-full border transition-[border-color] duration-300"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
    </div>
  );
}

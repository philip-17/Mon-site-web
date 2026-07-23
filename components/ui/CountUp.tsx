"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

type CountUpProps = {
  /** Valeur finale */
  to: number;
  /** Suffixe affiché après le nombre (ex. "+") */
  suffix?: string;
  className?: string;
};

const format = (value: number, suffix: string) =>
  Math.round(value).toLocaleString("fr-FR") + suffix;

/**
 * Compteur animé façon keynote, déclenché à l'entrée dans le viewport.
 * La valeur finale est rendue côté serveur (SEO, no-JS, mouvement réduit) ;
 * l'animation 0 → valeur ne se met en place qu'après montage.
 */
export function CountUp({ to, suffix = "", className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Le compteur ne part que quand le chiffre est bien visible (25 % au-dessus
  // du bord bas) : on voit réellement la montée 0 → valeur
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });

  // Avant l'entrée dans le viewport : on repart de zéro (hors mouvement réduit)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!inView) el.textContent = format(0, suffix);
  }, [inView, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        el.textContent = format(value, suffix);
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <>
      {/* Les technologies d'assistance lisent toujours la valeur finale,
          jamais « 0 » ni une valeur intermédiaire de l'animation */}
      <span className="sr-only">{format(to, suffix)}</span>
      <span ref={ref} aria-hidden="true" className={className}>
        {format(to, suffix)}
      </span>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * Variante hydration-safe de useReducedMotion : renvoie false au SSR ET au
 * premier rendu client (donc aucun mismatch d'hydratation), puis la vraie
 * préférence après montage. À utiliser partout où la valeur influence le
 * rendu (styles, ranges de useTransform) ; dans un simple event handler,
 * lire matchMedia directement suffit.
 */
export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

const LenisContext = createContext<Lenis | null>(null);

/** Accès à l'instance Lenis (navigation ancrée, etc.). Null si smooth scroll désactivé. */
export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Pas de smooth scroll si l'utilisateur préfère un mouvement réduit
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Lenis intercepte toute ancre same-page (dont le skip-link) avec le
      // même offset que la nav, au lieu de laisser le saut natif être annulé
      // par l'animation en cours.
      anchors: { offset: -40 },
    });

    let rafId: number;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    // L'instance Lenis ne peut exister qu'après le montage (window requis) ;
    // ce setState unique publie l'instance dans le contexte.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {/* reducedMotion="user" : Framer neutralise les animations de transform
          pour les utilisateurs en mouvement réduit, sans changer le DOM. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}

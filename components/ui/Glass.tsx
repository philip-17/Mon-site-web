"use client";

import { useRef, type ReactNode } from "react";

type GlassProps = {
  children: ReactNode;
  className?: string;
  /** Sans backdrop-filter : pour les panneaux posés sur fond uni, où le
      flou est indiscernable mais coûte à chaque frame de scroll. */
  flat?: boolean;
};

/**
 * Panneau liquid glass avec glow qui suit la souris.
 * Le style visuel vit dans globals.css (.glass / .glass-flat / .glass-spot) ;
 * ici on ne fait que poser --mx / --my au pointer move (écriture directe,
 * pas d'état React).
 */
export function Glass({ children, className = "", flat = false }: GlassProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`${flat ? "glass-flat" : "glass"} glass-spot ${className}`}
    >
      {children}
    </div>
  );
}

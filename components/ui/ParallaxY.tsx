"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type ParallaxYProps = {
  children: ReactNode;
  /** Translation (px) quand l'élément entre / sort du viewport */
  from?: number;
  to?: number;
  className?: string;
};

/** Parallax vertical léger piloté par le scroll (transform uniquement). */
export function ParallaxY({
  children,
  from = 48,
  to = -48,
  className,
}: ParallaxYProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // En mouvement réduit, le range devient constant après montage : l'élément
  // reste simplement en place.
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [from, to]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

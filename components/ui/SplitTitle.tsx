"use client";

import { motion } from "framer-motion";

type SplitTitleProps = {
  text: string;
  className?: string;
  /** Délai avant le début de la cascade (secondes) */
  delay?: number;
  /** true : anime au montage ; false : anime à l'entrée dans le viewport */
  onMount?: boolean;
};

/**
 * Titre révélé lettre par lettre : chaque caractère monte depuis un masque.
 * - Les lettres sont regroupées par mot insécable : la ligne ne casse
 *   qu'entre les mots, jamais au milieu d'un mot.
 * - Les lecteurs d'écran lisent le texte d'un bloc (span sr-only), la
 *   structure animée est aria-hidden.
 * - Mouvement réduit : MotionConfig (reducedMotion="user") neutralise les
 *   transforms, le titre apparaît donc directement en place.
 */
export function SplitTitle({
  text,
  className,
  delay = 0,
  onMount = false,
}: SplitTitleProps) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.045, delayChildren: delay },
    },
  };

  const letter = {
    hidden: { y: "110%", rotate: 4 },
    visible: {
      y: "0%",
      rotate: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      {...(onMount
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            // Même logique que Reveal : la cascade démarre une fois le titre
            // bien entré dans l'écran, pas au ras du bord bas
            viewport: { once: true, margin: "0px 0px -15% 0px" },
          })}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, ci) => (
                <span
                  key={ci}
                  className="inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    variants={letter}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </motion.span>
  );
}

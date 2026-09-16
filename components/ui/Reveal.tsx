"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Délai en secondes (pour les cascades) */
  delay?: number;
  /** Décalage vertical de départ en px */
  y?: number;
  /** true : anime au montage ; false : anime à l'entrée dans le viewport */
  onMount?: boolean;
  className?: string;
};

/**
 * Révélation au scroll : fondu + translation, une seule fois.
 * Le mouvement réduit est géré globalement par MotionConfig
 * (reducedMotion="user") : la translation est neutralisée, le DOM ne
 * change pas, donc aucun risque de mismatch d'hydratation.
 *
 * `onMount` est indispensable pour tout contenu déjà visible au chargement :
 * la marge de déclenchement exclut les ~18 % bas du viewport, donc un bloc
 * qui s'y trouve dès l'arrivée ne franchit jamais le seuil et resterait
 * invisible. Même logique que le prop du même nom sur <SplitTitle>.
 */
export function Reveal({
  children,
  delay = 0,
  y = 44,
  onMount = false,
  className,
}: RevealProps) {
  const cible = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(onMount
        ? { animate: cible }
        : {
            whileInView: cible,
            // Déclenche quand l'élément a franchi ~18 % au-dessus du bord
            // bas : l'animation se joue sous les yeux, pas collée au bord
            viewport: { once: true, margin: "0px 0px -18% 0px" },
          })}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

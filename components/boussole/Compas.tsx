"use client";

import { motion } from "framer-motion";
import { AXES, type Scores } from "@/lib/boussole";

const SIZE = 300;
const CENTER = SIZE / 2;
/** Demi-longueur d'un axe dans le repère SVG : 100 points de score = 116 px. */
const HALF = 116;

const [ECO, SOC] = AXES;

/** Repères intermédiaires, en pourcentage de la demi-longueur. */
const TICKS = [0.25, 0.5, 0.75, 1];

type CompasProps = {
  scores: Scores;
  /** Retarde l'apparition du point, le temps que le panneau soit en place. */
  delay?: number;
};

/**
 * Plan économique × sociétal. Les deux autres axes (nation, écologie) sont
 * rendus par des jauges : les projeter ici obligerait à aplatir quatre
 * dimensions sur deux, et le graphique mentirait sur la position réelle.
 */
export function Compas({ scores, delay = 0 }: CompasProps) {
  const x = CENTER + (scores.eco / 100) * HALF;
  const y = CENTER - (scores.soc / 100) * HALF;

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="w-full max-w-[360px]"
      role="img"
      aria-label={`Position sur le plan économique et sociétal : ${scores.eco} sur 100 vers « ${
        scores.eco < 0 ? ECO.left : ECO.right
      } », ${scores.soc} sur 100 vers « ${
        scores.soc < 0 ? SOC.left : SOC.right
      } ».`}
    >
      {/* Quadrants : quatre aplats très faibles, juste assez pour que l'œil
          lise un plan découpé plutôt qu'une simple croix. */}
      {[
        [CENTER - HALF, CENTER - HALF],
        [CENTER, CENTER - HALF],
        [CENTER - HALF, CENTER],
        [CENTER, CENTER],
      ].map(([qx, qy], i) => (
        <rect
          key={i}
          x={qx}
          y={qy}
          width={HALF}
          height={HALF}
          className="fill-white/[0.022]"
        />
      ))}

      {/* Grille */}
      <g className="stroke-white/[0.07]" strokeWidth={1}>
        {TICKS.map((t) => (
          <g key={t}>
            <line
              x1={CENTER - HALF}
              x2={CENTER + HALF}
              y1={CENTER - HALF * t}
              y2={CENTER - HALF * t}
            />
            <line
              x1={CENTER - HALF}
              x2={CENTER + HALF}
              y1={CENTER + HALF * t}
              y2={CENTER + HALF * t}
            />
            <line
              y1={CENTER - HALF}
              y2={CENTER + HALF}
              x1={CENTER - HALF * t}
              x2={CENTER - HALF * t}
            />
            <line
              y1={CENTER - HALF}
              y2={CENTER + HALF}
              x1={CENTER + HALF * t}
              x2={CENTER + HALF * t}
            />
          </g>
        ))}
      </g>

      {/* Axes centraux */}
      <g className="stroke-white/25" strokeWidth={1}>
        <line
          x1={CENTER - HALF}
          x2={CENTER + HALF}
          y1={CENTER}
          y2={CENTER}
        />
        <line
          y1={CENTER - HALF}
          y2={CENTER + HALF}
          x1={CENTER}
          x2={CENTER}
        />
      </g>

      {/* Libellés des pôles */}
      <g className="fill-faint font-mono text-[9px] tracking-widest uppercase">
        <text x={CENTER} y={16} textAnchor="middle">
          {SOC.right}
        </text>
        <text x={CENTER} y={SIZE - 6} textAnchor="middle">
          {SOC.left}
        </text>
        <text
          x={14}
          y={CENTER}
          textAnchor="middle"
          transform={`rotate(-90 14 ${CENTER})`}
        >
          {ECO.left}
        </text>
        <text
          x={SIZE - 12}
          y={CENTER}
          textAnchor="middle"
          transform={`rotate(90 ${SIZE - 12} ${CENTER})`}
        >
          {ECO.right}
        </text>
      </g>

      {/* Halo puis point : deux cercles concentriques, le halo respire. */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay }}
      >
        <motion.circle
          cx={CENTER}
          cy={CENTER}
          r={20}
          className="fill-accent/20"
          initial={{ cx: CENTER, cy: CENTER, scale: 0.4 }}
          animate={{ cx: x, cy: y, scale: 1 }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
        <motion.circle
          r={6}
          className="fill-accent"
          initial={{ cx: CENTER, cy: CENTER }}
          animate={{ cx: x, cy: y }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.g>
    </svg>
  );
}

"use client";

import { motion } from "framer-motion";
import { AXES, QUESTIONS } from "@/lib/boussole";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
        className="mb-5 font-mono text-xs tracking-widest text-muted md:text-sm"
      >
        <span className="text-accent">{"//"}</span> test politique · france
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
        className="font-display text-[clamp(3rem,11vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-tight text-ink"
      >
        La bouss<span className="text-accent">o</span>le
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.22, ease: EASE }}
        className="mt-7 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl"
      >
        {/* {" "} explicite : JSX avale l'espace qui suit une expression en
            tête de ligne, et « 28questions » se collerait. */}
        {QUESTIONS.length}{" "}
        questions sur l&apos;économie, la société, la nation et le climat. À la
        fin, ta position sur chaque axe et la famille politique française dont
        tu es le plus proche.
      </motion.p>

      {/* Les quatre axes mesurés : on annonce la couleur avant de commencer */}
      <motion.ul
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease: EASE }}
        className="mt-10 grid gap-3 sm:grid-cols-2"
      >
        {AXES.map((axis) => (
          <li
            key={axis.id}
            className="rounded-2xl border border-line bg-white/[0.03] px-5 py-4"
          >
            <p className="font-display text-sm font-bold tracking-tight text-ink">
              {axis.label}
            </p>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-faint">
              {axis.left} ↔ {axis.right}
            </p>
          </li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.42, ease: EASE }}
        className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4"
      >
        <button
          type="button"
          onClick={onStart}
          className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-medium text-[#0a0b10] transition-colors duration-300 hover:bg-accent-soft active:scale-[0.98]"
        >
          Commencer le test
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </button>
        <p className="font-mono text-xs text-faint">
          ~4 minutes · rien n&apos;est enregistré
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-14 max-w-[52ch] border-l border-line pl-5 text-sm leading-relaxed text-faint"
      >
        Ce test est un jeu, pas un verdict. Il simplifie forcément des
        convictions qui sont toujours plus nuancées, et aucune des familles
        décrites n&apos;est présentée comme meilleure qu&apos;une autre.
      </motion.p>
    </motion.div>
  );
}

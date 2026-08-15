"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Compas } from "@/components/boussole/Compas";
import {
  AXES,
  computeScores,
  describeAxis,
  rankFamilies,
  summarize,
  type Axis,
} from "@/lib/boussole";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Jauge d'un axe : remplissage depuis le centre vers le pôle atteint. */
function Jauge({
  axis,
  score,
  delay,
}: {
  axis: Axis;
  score: number;
  delay: number;
}) {
  // Le score -100..100 devient une position 0..100 % sur la piste ; le
  // remplissage part toujours du centre, d'où le min() sur l'origine.
  const half = Math.abs(score) / 2;
  const start = Math.min(50, 50 + score / 2);

  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <p className="shrink-0 font-display text-sm font-bold tracking-tight text-ink">
          {axis.label}
        </p>
        <p className="text-right font-mono text-[11px] leading-snug text-muted">
          {describeAxis(axis, score)}
        </p>
      </div>

      <div className="relative mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        {/* Repère central, sous le remplissage */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/20"
        />
        <motion.div
          className="absolute inset-y-0 rounded-full bg-accent"
          style={{ left: `${start}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${half}%` }}
          transition={{ duration: 1, delay, ease: EASE }}
        />
      </div>

      <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-faint">
        <span>{axis.left}</span>
        <span>{axis.right}</span>
      </div>
    </li>
  );
}

export function Resultat({
  answers,
  onRestart,
}: {
  answers: readonly (number | null)[];
  onRestart: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const { scores, ranking } = useMemo(() => {
    const computed = computeScores(answers);
    return { scores: computed, ranking: rankFamilies(computed) };
  }, [answers]);

  const [best, ...others] = ranking;

  const copy = async () => {
    const url = window.location.href;
    const text = `Boussole politique — mon résultat : ${best.family.name} (${best.affinity} % d'affinité).\n${summarize(scores)}\nFais le test : ${url}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé, permission
      // refusée) : on ne bloque pas, le bouton reste simplement inerte.
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="w-full"
    >
      <p className="mb-5 font-mono text-xs tracking-widest text-muted md:text-sm">
        <span className="text-accent">{"//"}</span> ton résultat
      </p>

      <h1 className="font-display text-[clamp(2.25rem,7vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
        {best.family.name}
      </h1>
      <p className="mt-4 max-w-[42ch] text-lg text-muted md:text-xl">
        {best.family.tagline}
      </p>

      <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs text-ink">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        {/* Espace insécable avant le % : typographie française, et au passage
            JSX ne peut plus l'avaler. */}
        {best.affinity}&nbsp;% d&apos;affinité
      </p>

      {/* Compas + jauges */}
      <div className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,360px)_1fr] md:gap-14">
        <div className="flex justify-center md:justify-start">
          <Compas scores={scores} delay={0.25} />
        </div>

        <ul className="flex flex-col gap-7">
          {AXES.map((axis, i) => (
            <Jauge
              key={axis.id}
              axis={axis}
              score={scores[axis.id]}
              delay={0.35 + i * 0.1}
            />
          ))}
        </ul>
      </div>

      {/* Portrait du courant */}
      <div className="mt-14 rounded-3xl border border-line bg-white/[0.03] p-7 md:p-10">
        <p className="text-base leading-relaxed text-muted md:text-lg">
          {best.family.description}
        </p>

        <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
          {best.family.traits.map((trait) => (
            <li key={trait} className="flex gap-3 text-sm text-muted">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {trait}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-line pt-6 font-mono text-xs leading-relaxed text-faint">
          <span className="text-accent">{"//"}</span> repères — {best.family.reperes}
        </p>
      </div>

      {/* Les courants suivants : le résultat n'est jamais binaire */}
      <div className="mt-12">
        <h2 className="font-mono text-xs tracking-widest text-muted">
          <span className="text-accent">{"//"}</span> tes autres proximités
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {others.slice(0, 3).map((match, i) => (
            <li
              key={match.family.slug}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] px-5 py-4"
            >
              <span className="font-mono text-[11px] text-faint">
                {String(i + 2).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-ink">
                  {match.family.name}
                </span>
                <span className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.span
                    className="block h-full rounded-full bg-white/30"
                    initial={{ width: 0 }}
                    animate={{ width: `${match.affinity}%` }}
                    transition={{ duration: 0.9, delay: 0.5 + i * 0.1, ease: EASE }}
                  />
                </span>
              </span>
              <span className="font-mono text-xs text-muted">
                {match.affinity}&nbsp;%
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-12 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 font-medium text-[#0a0b10] transition-colors duration-300 hover:bg-accent-soft active:scale-[0.98]"
        >
          Refaire le test
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-3.5 text-ink transition-colors duration-300 hover:border-white/30 active:scale-[0.98]"
        >
          {copied ? "Copié !" : "Copier mon résultat"}
        </button>
        <Link
          href="/"
          className="font-mono text-xs text-faint transition-colors duration-200 hover:text-ink"
        >
          ← retour au site
        </Link>
      </div>

      <p className="mt-14 max-w-[54ch] border-l border-line pl-5 text-sm leading-relaxed text-faint">
        Rappel : ce test reste un jeu. Quatre axes et {answers.length} questions
        ne résument personne, et les familles décrites ici sont des repères, pas
        des cases. Le meilleur test reste de lire les programmes.
      </p>
    </motion.div>
  );
}

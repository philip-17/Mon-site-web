"use client";

import { motion } from "framer-motion";
import { CHOICES, type Question as QuestionType } from "@/lib/boussole";

type QuestionProps = {
  question: QuestionType;
  index: number;
  total: number;
  /** Réponse déjà donnée si on revient en arrière, sinon null */
  value: number | null;
  onAnswer: (value: number) => void;
  onBack: () => void;
  /** Sens de la navigation, pour que la carte sorte du bon côté */
  direction: 1 | -1;
};

export function Question({
  question,
  index,
  total,
  value,
  onAnswer,
  onBack,
  direction,
}: QuestionProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 40 * direction }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 * direction }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <p className="mb-5 font-mono text-xs tracking-widest text-muted">
        <span className="text-accent">{"//"}</span> {question.theme}
      </p>

      <h2 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl md:text-4xl">
        {question.text}
      </h2>

      {/* radiogroup plutôt que des boutons isolés : un lecteur d'écran annonce
          « 1 sur 5 » et les flèches naviguent nativement dans le groupe. */}
      <div
        role="radiogroup"
        aria-label={`Question ${index + 1} sur ${total}`}
        className="mt-9 flex flex-col gap-2.5"
      >
        {CHOICES.map((choice, i) => {
          const selected = value === choice.value;
          return (
            <button
              key={choice.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onAnswer(choice.value)}
              className={`group flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-200 active:scale-[0.99] ${
                selected
                  ? "border-accent bg-accent/10 text-ink"
                  : "border-line bg-white/[0.03] text-muted hover:border-white/25 hover:bg-white/[0.06] hover:text-ink"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] transition-colors duration-200 ${
                  selected
                    ? "bg-accent text-[#0a0b10]"
                    : "bg-white/[0.06] text-faint group-hover:text-muted"
                }`}
              >
                {i + 1}
              </span>
              <span className="text-base md:text-lg">{choice.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={index === 0}
          className="font-mono text-xs text-faint transition-colors duration-200 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
        >
          ← Retour
        </button>
        <p className="hidden font-mono text-[11px] text-faint sm:block">
          Touches 1 à 5 pour répondre
        </p>
      </div>
    </motion.div>
  );
}

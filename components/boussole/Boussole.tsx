"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Intro } from "@/components/boussole/Intro";
import { Question } from "@/components/boussole/Question";
import { Resultat } from "@/components/boussole/Resultat";
import { useLenis } from "@/components/providers/LenisProvider";
import { CHOICES, QUESTIONS } from "@/lib/boussole";

type Step = "intro" | "quiz" | "result";

/** Laisse voir la réponse sélectionnée avant d'enchaîner. */
const ADVANCE_DELAY = 200;

const emptyAnswers = () => QUESTIONS.map(() => null as number | null);

export function Boussole() {
  const lenis = useLenis();
  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(emptyAnswers);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Une seule transition en vol à la fois : sans ce garde-fou, un double-clic
  // (ou deux touches enchaînées) ferait sauter une question.
  const advanceTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    },
    [],
  );

  const toTop = useCallback(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [lenis]);

  const answer = useCallback(
    (value: number) => {
      if (advanceTimer.current !== null) return;
      setAnswers((prev) => {
        const next = [...prev];
        next[index] = value;
        return next;
      });
      setDirection(1);
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        if (index === QUESTIONS.length - 1) {
          setStep("result");
          toTop();
        } else {
          setIndex(index + 1);
        }
      }, ADVANCE_DELAY);
    },
    [index, toTop],
  );

  const back = useCallback(() => {
    if (advanceTimer.current !== null || index === 0) return;
    setDirection(-1);
    setIndex(index - 1);
  }, [index]);

  // Raccourcis clavier : 1 à 5 pour répondre, flèche gauche pour revenir.
  useEffect(() => {
    if (step !== "quiz") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const rank = Number(e.key);
      if (Number.isInteger(rank) && rank >= 1 && rank <= CHOICES.length) {
        e.preventDefault();
        answer(CHOICES[rank - 1].value);
      } else if (e.key === "ArrowLeft") {
        back();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, answer, back]);

  const start = () => {
    setAnswers(emptyAnswers());
    setIndex(0);
    setDirection(1);
    setStep("quiz");
    toTop();
  };

  const restart = () => {
    setStep("intro");
    setAnswers(emptyAnswers());
    setIndex(0);
    toTop();
  };

  const progress = step === "result" ? 1 : step === "quiz" ? index / QUESTIONS.length : 0;

  return (
    <div className="relative min-h-[100dvh]">
      {/* Halo ember, ancré en haut de page comme sur le hero du site */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
      />

      {/* Barre de progression : purement décorative, l'état chiffré est
          annoncé dans l'en-tête juste en dessous. */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-40 h-0.5 bg-white/[0.06]"
      >
        <motion.div
          className="h-full origin-left bg-accent"
          initial={false}
          animate={{ scaleX: progress }}
          style={{ width: "100%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <header className="mx-auto flex w-full max-w-[720px] items-center justify-between px-5 pt-8 md:px-6">
        <Link
          href="/"
          className="font-display text-lg font-extrabold tracking-tight text-ink"
          aria-label="Retour à l'accueil"
        >
          P<span className="text-accent">.</span>
        </Link>
        <p className="font-mono text-[11px] tracking-widest text-faint">
          {step === "quiz"
            ? `${String(index + 1).padStart(2, "0")} / ${QUESTIONS.length}`
            : "la boussole"}
        </p>
      </header>

      {/* id/tabIndex : cible du skip-link posé par le layout racine */}
      <main
        id="top"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[720px] flex-col justify-center px-5 py-16 outline-none md:px-6 md:py-24"
      >
        <AnimatePresence mode="wait" initial={false}>
          {step === "intro" && <Intro key="intro" onStart={start} />}

          {step === "quiz" && (
            <Question
              key={QUESTIONS[index].id}
              question={QUESTIONS[index]}
              index={index}
              total={QUESTIONS.length}
              value={answers[index]}
              onAnswer={answer}
              onBack={back}
              direction={direction}
            />
          )}

          {step === "result" && (
            <Resultat key="result" answers={answers} onRestart={restart} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

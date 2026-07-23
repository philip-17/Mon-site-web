"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Aurora } from "@/components/ui/Aurora";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLenis } from "@/components/providers/LenisProvider";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { SITE } from "@/lib/data";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const lenis = useLenis();

  // Le hero se transforme en quittant l'écran : fondu, translation, léger
  // zoom out. En mouvement réduit, les ranges deviennent constants (les
  // valeurs initiales sont identiques : pas de mismatch d'hydratation).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.75], reduced ? [1, 1] : [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -120]);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.955]);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector<HTMLElement>("#contact");
    if (lenis) lenis.scrollTo("#contact", { offset: -40 });
    else target?.scrollIntoView();
    history.pushState(null, "", "#contact");
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  };

  // Ease "expo out" partagé avec le reste du site (entrées douces et lentes)
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden"
      aria-label="Introduction"
    >
      <Aurora />

      {/* Vignette : nappes vivantes mais texte toujours lisible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_95%_at_30%_25%,transparent_38%,rgba(14,12,20,0.82)_100%)]"
      />
      {/* Fondu vers le fond : pas de bord net quand le hero sort de l'écran */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-base"
      />

      <motion.div
        style={{ opacity, y, scale }}
        className="relative mx-auto w-full max-w-[1400px] px-5 pb-24 pt-36 md:px-10 md:pb-20 md:pt-40"
      >
        {/* Badge de disponibilité */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-4 py-2 font-mono text-[11px] tracking-wide text-muted backdrop-blur-sm md:text-xs"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          disponible pour un projet
        </motion.div>

        <p className="mb-6 font-mono text-xs tracking-widest text-muted md:text-sm">
          <span className="text-accent">{"//"}</span> {SITE.role.toLowerCase()}
        </p>

        <h1 className="font-display text-[clamp(4rem,16.5vw,15.5rem)] font-extrabold uppercase leading-[0.9] tracking-tight">
          <span className="text-gradient">
            <SplitTitle text={SITE.name} onMount delay={0.25} />
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="max-w-[34ch] text-lg leading-relaxed text-muted md:text-2xl"
          >
            {SITE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
            className="flex items-center gap-6"
          >
            <Magnetic>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-medium text-[var(--base)] shadow-[0_18px_50px_-18px_rgba(138,120,255,0.9)] transition-colors duration-300 hover:bg-accent-soft active:scale-[0.98]"
              >
                Un projet en tête ?
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </Magnetic>
            <span className="font-mono text-xs text-faint">{SITE.handle}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicateur de scroll discret */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-faint">
          SCROLL
        </span>
        <div className="h-10 w-px overflow-hidden bg-line">
          <motion.div
            className="h-4 w-px bg-accent"
            animate={reduced ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

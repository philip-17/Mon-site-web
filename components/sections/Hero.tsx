"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { DotGrid } from "@/components/ui/DotGrid";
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
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -110]);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.96]);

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

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden"
      aria-label="Introduction"
    >
      <DotGrid />

      {/* Vignette : fond vivant mais texte toujours lisible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_20%,transparent_40%,rgba(10,11,16,0.85)_100%)]"
      />
      {/* Halo ember discret, hors champ en bas à droite */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-64 h-[560px] w-[560px] rounded-full bg-accent/10 blur-[140px]"
      />
      {/* Fondu vers le fond : pas de bord net quand le hero sort de l'écran */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-base"
      />

      <motion.div
        style={{ opacity, y, scale }}
        className="relative mx-auto w-full max-w-[1400px] px-5 pb-28 pt-40 md:px-10 md:pb-24"
      >
        <p className="mb-6 font-mono text-xs tracking-widest text-muted md:text-sm">
          <span className="text-accent">{"//"}</span> {SITE.role.toLowerCase()}
        </p>

        <h1 className="font-display text-[clamp(4rem,16.5vw,15.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-ink">
          <SplitTitle text={SITE.name} onMount delay={0.25} />
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[34ch] text-lg leading-relaxed text-muted md:text-2xl"
          >
            {SITE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6"
          >
            <Magnetic>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-medium text-[#0a0b10] transition-colors duration-300 hover:bg-accent-soft active:scale-[0.98]"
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

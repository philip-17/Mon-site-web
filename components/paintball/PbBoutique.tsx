"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PbProductCard } from "@/components/paintball/PbProductCard";
import {
  PB_CATEGORIES,
  PB_PRODUITS,
  type Categorie,
} from "@/lib/paintball-data";

/** Partie 2 — boutique : catalogue filtrable par catégorie. */
export function PbBoutique() {
  const [filtre, setFiltre] = useState<Categorie | "tout">("tout");

  const produits =
    filtre === "tout"
      ? PB_PRODUITS
      : PB_PRODUITS.filter((p) => p.categorie === filtre);

  return (
    <section
      id="boutique"
      aria-labelledby="boutique-titre"
      className="relative scroll-mt-24 overflow-hidden py-24 outline-none md:py-36"
    >
      <div
        aria-hidden="true"
        className="pb-splat left-[-8%] top-[8%] size-[40vw] bg-accent/12"
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              kicker="boutique"
              title="Lanceurs, canons, billes."
              id="boutique-titre"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                Tout le matériel est testé sur nos propres terrains avant
                d’entrer au catalogue. Expédition sous 24 h, retour gratuit
                sous 30 jours, garantie 2 ans sur les lanceurs.
              </p>
            </Reveal>
          </div>

          {/* Filtres — role=tablist : la catégorie active pilote la grille */}
          <Reveal delay={0.15}>
            <div
              role="tablist"
              aria-label="Filtrer par catégorie"
              className="flex flex-wrap gap-2"
            >
              {PB_CATEGORIES.map((cat) => {
                const actif = filtre === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={actif}
                    onClick={() => setFiltre(cat.id)}
                    className={`rounded-full px-4 py-2 font-mono text-[11px] tracking-widest transition-colors duration-300 ${
                      actif
                        ? "bg-accent text-[#0a0b10]"
                        : "border border-line text-muted hover:border-accent/50 hover:text-ink"
                    }`}
                  >
                    {cat.label.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* layout : les cartes glissent à leur nouvelle place au changement de
            filtre plutôt que de sauter. popLayout évite que les sortantes
            poussent les entrantes pendant la transition. */}
        <motion.div
          layout
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {produits.map((produit) => (
              <motion.div
                key={produit.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <PbProductCard produit={produit} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

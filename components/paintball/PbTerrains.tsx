"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { Stars } from "@/components/paintball/Stars";
import { PbCarte } from "@/components/paintball/PbCarte";
import { IMG } from "@/lib/paintball-images";
import { PB_AVIS, PB_TERRAINS } from "@/lib/paintball-data";

/** Partie 3 — carte interactive des terrains et avis des joueurs. */
export function PbTerrains() {
  const [selection, setSelection] = useState(PB_TERRAINS[0].slug);

  const terrain =
    PB_TERRAINS.find((t) => t.slug === selection) ?? PB_TERRAINS[0];
  const avisTerrain = PB_AVIS.filter((a) => a.terrain === terrain.slug);

  return (
    <section
      id="terrains"
      aria-labelledby="terrains-titre"
      className="pb-grid relative scroll-mt-24 overflow-hidden py-24 outline-none md:py-36"
    >
      <div
        aria-hidden="true"
        className="pb-splat right-[-10%] bottom-[10%] size-[42vw] bg-accent/12"
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="max-w-2xl">
          <SectionHeading
            kicker="terrains & avis"
            title="Trouvez votre terrain."
            id="terrains-titre"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Douze terrains partout en France. Cliquez sur un point de la
              carte pour voir le détail du site et ce qu’en disent les joueurs
              qui y sont passés.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Carte */}
          <Reveal className="lg:col-span-7">
            <Glass flat className="h-full rounded-2xl p-5 md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] tracking-widest text-faint">
                  RÉSEAU SPLATT — {PB_TERRAINS.length} SITES
                </p>
                <ul className="flex items-center gap-4 font-mono text-[10px] tracking-wider text-faint">
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-accent" />
                    SÉLECTIONNÉ
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-toxic" />
                    OUVERT 7J/7
                  </li>
                </ul>
              </div>

              <PbCarte
                terrains={PB_TERRAINS}
                selection={selection}
                onSelect={setSelection}
              />

              {/* Repli tactile : la carte reste petite sur mobile, cette liste
                  donne un accès direct à chaque terrain. */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {PB_TERRAINS.map((t) => (
                  <li key={t.slug}>
                    <button
                      type="button"
                      onClick={() => setSelection(t.slug)}
                      aria-pressed={t.slug === selection}
                      className={`rounded-full px-3 py-1.5 font-mono text-[10px] tracking-widest transition-colors duration-300 ${
                        t.slug === selection
                          ? "bg-accent text-[#0a0b10]"
                          : "border border-line text-muted hover:border-accent/50 hover:text-ink"
                      }`}
                    >
                      {t.ville.toUpperCase()}
                    </button>
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>

          {/* Fiche du terrain sélectionné */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <Glass flat className="flex h-full flex-col overflow-hidden rounded-2xl">
              <div className="relative h-40 shrink-0 md:h-48">
                <Image
                  src={IMG.aerien}
                  alt="Vue aérienne d’un complexe de paintball en forêt"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,#0c0d13,rgba(12,13,19,0.25))]"
                />
                <p className="absolute left-5 top-5 rounded-full border border-line bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-widest text-toxic backdrop-blur-sm">
                  {terrain.region.toUpperCase()}
                </p>
              </div>

              {/* mode=wait : la fiche sortante disparaît avant que la nouvelle
                  n'entre, sinon les deux se superposent pendant la bascule. */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={terrain.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-1 flex-col p-6 md:p-8"
                >
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {terrain.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-widest text-faint">
                    {terrain.ville.toUpperCase()}
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <Stars note={terrain.note} />
                    <p className="font-mono text-xs text-ink">
                      {terrain.note.toString().replace(".", ",")}
                      <span className="text-faint"> · {terrain.nbAvis} avis</span>
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {terrain.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                    {[
                      { label: "Surface", value: terrain.surface },
                      { label: "Terrains", value: `${terrain.terrains}` },
                      { label: "Avis", value: `${terrain.nbAvis}` },
                    ].map((item) => (
                      <div key={item.label} className="bg-base px-3 py-3 text-center">
                        <dt className="font-mono text-[9px] uppercase tracking-widest text-faint">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-display text-base font-extrabold text-ink">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {terrain.specialites.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-wider text-muted"
                      >
                        {s.toUpperCase()}
                      </li>
                    ))}
                  </ul>

                  {avisTerrain.length > 0 && (
                    <figure className="mt-6 rounded-xl border-l-2 border-accent bg-white/[0.03] px-4 py-4">
                      <blockquote className="text-sm italic leading-relaxed text-ink/85">
                        « {avisTerrain[0].texte} »
                      </blockquote>
                      <figcaption className="mt-3 flex items-center gap-2 font-mono text-[10px] tracking-wider text-faint">
                        {avisTerrain[0].auteur.toUpperCase()}
                        <span className="size-1 rounded-full bg-faint" />
                        {avisTerrain[0].formule.toUpperCase()}
                      </figcaption>
                    </figure>
                  )}

                  {/* mt-auto sur le conteneur : le bouton reste collé en bas
                      de la fiche même quand le texte au-dessus est court. */}
                  <div className="mt-auto pt-8">
                    <a
                      href="#boutique"
                      className="block rounded-full bg-accent py-3.5 text-center font-mono text-xs font-semibold tracking-widest text-[#0a0b10] transition-transform duration-300 hover:scale-[1.02]"
                    >
                      RÉSERVER À {terrain.ville.toUpperCase()}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

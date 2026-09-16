"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "@/components/providers/LenisProvider";
import { usePanier } from "@/components/paintball/CartProvider";
import { euros } from "@/lib/paintball-data";

const FRAIS_PORT = 7;
const SEUIL_PORT_OFFERT = 150;

/** Panier latéral. Démonstration : aucun paiement n'est branché derrière. */
export function PbCartDrawer() {
  const { lignes, nbArticles, total, ouvert, changerQty, retirer, fermer } =
    usePanier();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);

  // Fermeture au clavier + gel du défilement de la page derrière le panneau
  useEffect(() => {
    if (!ouvert) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    document.addEventListener("keydown", onKeyDown);

    // Lenis pilote le scroll : c'est lui qu'il faut arrêter, pas overflow
    lenis?.stop();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      document.body.style.overflow = overflow;
    };
  }, [ouvert, fermer, lenis]);

  const portOffert = total >= SEUIL_PORT_OFFERT;
  const port = lignes.length === 0 || portOffert ? 0 : FRAIS_PORT;

  return (
    <AnimatePresence>
      {ouvert && (
        <div className="fixed inset-0 z-[90]">
          <motion.button
            type="button"
            aria-label="Fermer le panier"
            onClick={fermer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 size-full cursor-default bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="panier-titre"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-[#0c0d13] outline-none"
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2
                id="panier-titre"
                className="font-display text-lg font-extrabold tracking-tight text-ink"
              >
                Panier
                <span className="ml-2 font-mono text-xs font-normal tracking-widest text-faint">
                  {nbArticles} ARTICLE{nbArticles > 1 ? "S" : ""}
                </span>
              </h2>
              <button
                type="button"
                onClick={fermer}
                className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent/50 hover:text-ink"
                aria-label="Fermer le panier"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M1 1l12 12M13 1L1 13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </header>

            {lignes.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid size-14 place-items-center rounded-full border border-line text-faint">
                  <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M2.5 3h2l1.7 8.5h8.4l1.4-6H6M7.5 16.5a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="text-sm text-muted">
                  Votre panier est vide. Le terrain vous attend quand même.
                </p>
                <button
                  type="button"
                  onClick={fermer}
                  className="rounded-full border border-line px-5 py-2.5 font-mono text-[11px] tracking-widest text-ink transition-colors duration-300 hover:border-accent/60 hover:text-accent"
                >
                  VOIR LE CATALOGUE
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lignes.map(({ produit, qty }) => (
                    <li key={produit.slug} className="flex gap-4 py-5">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-line bg-[#0d0e13]">
                        <Image
                          src={produit.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-sm font-bold text-ink">
                              {produit.name}
                            </h3>
                            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-faint">
                              {produit.type}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => retirer(produit.slug)}
                            className="shrink-0 font-mono text-[10px] tracking-widest text-faint transition-colors duration-300 hover:text-accent"
                          >
                            RETIRER
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-1 rounded-full border border-line">
                            <button
                              type="button"
                              onClick={() => changerQty(produit.slug, -1)}
                              className="grid size-7 place-items-center rounded-full text-muted transition-colors duration-200 hover:text-ink"
                              aria-label={`Retirer un ${produit.name}`}
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center font-mono text-xs text-ink">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => changerQty(produit.slug, 1)}
                              className="grid size-7 place-items-center rounded-full text-muted transition-colors duration-200 hover:text-ink"
                              aria-label={`Ajouter un ${produit.name}`}
                            >
                              +
                            </button>
                          </div>
                          <p className="font-display text-base font-extrabold text-ink">
                            {euros(produit.price * qty)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="border-t border-line px-6 py-5">
                  {!portOffert && (
                    <p className="mb-4 rounded-xl border border-line bg-white/[0.03] px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">
                      Plus que{" "}
                      <span className="text-toxic">
                        {euros(SEUIL_PORT_OFFERT - total)}
                      </span>{" "}
                      pour la livraison offerte.
                    </p>
                  )}

                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted">
                      <dt>Sous-total</dt>
                      <dd>{euros(total)}</dd>
                    </div>
                    <div className="flex justify-between text-muted">
                      <dt>Livraison</dt>
                      <dd className={portOffert ? "text-toxic" : ""}>
                        {portOffert ? "Offerte" : euros(port)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-line pt-3">
                      <dt className="font-mono text-[11px] tracking-widest text-faint">
                        TOTAL
                      </dt>
                      <dd className="font-display text-2xl font-extrabold text-ink">
                        {euros(total + port)}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    className="mt-5 w-full rounded-full bg-accent py-3.5 font-mono text-xs font-semibold tracking-widest text-[#0a0b10] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    PASSER COMMANDE
                  </button>
                  <p className="mt-3 text-center font-mono text-[10px] tracking-wider text-faint">
                    DÉMONSTRATION — AUCUN PAIEMENT N&apos;EST TRAITÉ
                  </p>
                </footer>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

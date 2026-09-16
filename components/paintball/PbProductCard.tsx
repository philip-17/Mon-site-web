"use client";

import Image from "next/image";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePanier } from "@/components/paintball/CartProvider";
import { euros, type Produit } from "@/lib/paintball-data";

/** Carte produit : visuel, deux specs chiffrées, prix et ajout au panier. */
export function PbProductCard({ produit }: { produit: Produit }) {
  const { ajouter } = usePanier();
  const enRupture = produit.stock === 0;

  return (
    <TiltCard maxTilt={4} className="h-full">
      <article className="group glass-flat glass-spot flex h-full flex-col overflow-hidden rounded-2xl">
        <div className="relative aspect-square overflow-hidden bg-[#0d0e13]">
          <Image
            src={produit.image}
            alt={produit.alt}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 90vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
          />
          {produit.badge && (
            <span className="absolute left-3.5 top-3.5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0a0b10]">
              {produit.badge.toUpperCase()}
            </span>
          )}
          {produit.stock <= 10 && !enRupture && (
            <span className="absolute right-3.5 top-3.5 rounded-full border border-line bg-black/60 px-2.5 py-1 font-mono text-[10px] tracking-wider text-toxic backdrop-blur-sm">
              PLUS QUE {produit.stock}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
            {produit.type}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-ink">
            {produit.name}
          </h3>
          <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
            {produit.description}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {produit.specs.map((spec) => (
              <div key={spec.label} className="bg-base px-3 py-2.5">
                <dt className="font-mono text-[9px] uppercase tracking-widest text-faint">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-ink">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* mt-auto : prix et bouton restent alignés d'une carte à l'autre */}
          <div className="mt-auto flex items-end justify-between gap-3 pt-6">
            <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
              {euros(produit.price)}
              {produit.oldPrice && (
                <span className="ml-2 font-sans text-sm font-normal text-faint line-through">
                  {euros(produit.oldPrice)}
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => ajouter(produit.slug)}
              disabled={enRupture}
              className="shrink-0 rounded-full bg-accent px-4 py-2.5 font-mono text-[11px] font-semibold tracking-widest text-[#0a0b10] transition-transform duration-300 hover:scale-[1.05] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-faint"
            >
              {enRupture ? "ÉPUISÉ" : "AJOUTER"}
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

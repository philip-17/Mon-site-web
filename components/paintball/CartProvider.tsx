"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PB_PRODUITS, type Produit } from "@/lib/paintball-data";

export type LignePanier = { produit: Produit; qty: number };

type CartValue = {
  lignes: LignePanier[];
  nbArticles: number;
  total: number;
  ouvert: boolean;
  ajouter: (slug: string) => void;
  changerQty: (slug: string, delta: number) => void;
  retirer: (slug: string) => void;
  ouvrir: () => void;
  fermer: () => void;
};

const CartContext = createContext<CartValue | null>(null);

/** Copie des quantités privée d'une ligne (l'état reste immuable). */
function sansLigne(quantites: Record<string, number>, slug: string) {
  const copie = { ...quantites };
  delete copie[slug];
  return copie;
}

export function usePanier() {
  const value = useContext(CartContext);
  if (!value) throw new Error("usePanier doit être utilisé dans <CartProvider>");
  return value;
}

/**
 * Panier de démonstration, en mémoire.
 *
 * L'état est volontairement une `Map slug → quantité` plutôt qu'une liste de
 * produits : le catalogue reste la seule source de vérité pour les prix et
 * les visuels, et le panier ne peut pas se désynchroniser de lui.
 * Aucune persistance : pas de localStorage, donc pas d'écart entre le rendu
 * serveur et la première frame client.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [quantites, setQuantites] = useState<Record<string, number>>({});
  const [ouvert, setOuvert] = useState(false);

  const ajouter = useCallback((slug: string) => {
    setQuantites((q) => ({ ...q, [slug]: (q[slug] ?? 0) + 1 }));
    setOuvert(true);
  }, []);

  const changerQty = useCallback((slug: string, delta: number) => {
    setQuantites((q) => {
      const suivant = (q[slug] ?? 0) + delta;
      if (suivant <= 0) return sansLigne(q, slug);
      return { ...q, [slug]: suivant };
    });
  }, []);

  const retirer = useCallback((slug: string) => {
    setQuantites((q) => sansLigne(q, slug));
  }, []);

  const value = useMemo<CartValue>(() => {
    const lignes = Object.entries(quantites)
      .map(([slug, qty]) => {
        const produit = PB_PRODUITS.find((p) => p.slug === slug);
        return produit ? { produit, qty } : null;
      })
      .filter((l): l is LignePanier => l !== null);

    return {
      lignes,
      nbArticles: lignes.reduce((n, l) => n + l.qty, 0),
      total: lignes.reduce((n, l) => n + l.produit.price * l.qty, 0),
      ouvert,
      ajouter,
      changerQty,
      retirer,
      ouvrir: () => setOuvert(true),
      fermer: () => setOuvert(false),
    };
  }, [quantites, ouvert, ajouter, changerQty, retirer]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

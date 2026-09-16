import type { Metadata } from "next";
import "./paintball.css";
import { CartProvider } from "@/components/paintball/CartProvider";
import { PbNav } from "@/components/paintball/PbNav";
import { PbCartDrawer } from "@/components/paintball/PbCartDrawer";
import { PbFooter } from "@/components/paintball/PbFooter";

export const metadata: Metadata = {
  title: "SPLATT — Paintball & équipement",
  description:
    "12 terrains de paintball en France, une boutique complète (lanceurs, canons, billes) et les avis des joueurs. Réservation dès 29 € par personne.",
  openGraph: {
    title: "SPLATT — Paintball & équipement",
    description:
      "12 terrains en France, une boutique complète et les avis des joueurs.",
    locale: "fr_FR",
    type: "website",
  },
};

/**
 * Coquille du site paintball : la nav, le panier et le pied de page sont
 * communs à toutes les routes /paintball, seul le contenu change.
 */
export default function PaintballLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <CartProvider>
      <PbNav />
      {/* tabIndex -1 : le skip-link peut poser le focus ici ;
          outline-none neutralise le contour focus global sur ce bloc */}
      <main id="top" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <PbFooter />
      <PbCartDrawer />
    </CartProvider>
  );
}

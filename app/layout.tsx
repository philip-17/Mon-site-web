import type { Metadata } from "next";
import { Bricolage_Grotesque, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Philip — Développeur web & créateur",
  description:
    "Je crée des sites qui marquent et des automatisations impressionnantes. Étudiant, développeur web et créateur de contenu design — @phifou_yt.",
  openGraph: {
    title: "Philip — Développeur web & créateur",
    description:
      "Je crée des sites qui marquent et des automatisations impressionnantes.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${outfit.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        {/* Filet no-JS : framer-motion sérialise les états initiaux cachés
            (opacity:0, translateY) dans le HTML — sans JavaScript, on force
            leur état final pour que tout le contenu reste lisible. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY(110%)"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#top" className="skip-link">
          Aller au contenu
        </a>
        <LenisProvider>{children}</LenisProvider>
        <CustomCursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

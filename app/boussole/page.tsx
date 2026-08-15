import type { Metadata } from "next";
import { Boussole } from "@/components/boussole/Boussole";
import { QUESTIONS } from "@/lib/boussole";

const description = `${QUESTIONS.length} questions sur l'économie, la société, la nation et le climat pour situer vos idées sur la carte politique française. Anonyme, sans inscription.`;

export const metadata: Metadata = {
  title: "La Boussole — où te situes-tu politiquement ?",
  description,
  openGraph: {
    title: "La Boussole — test politique",
    description,
    locale: "fr_FR",
    type: "website",
  },
};

export default function BoussolePage() {
  return <Boussole />;
}

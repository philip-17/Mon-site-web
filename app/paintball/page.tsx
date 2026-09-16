import { PbHero } from "@/components/paintball/PbHero";
import { PbMarquee } from "@/components/paintball/PbMarquee";
import { PbExperience } from "@/components/paintball/PbExperience";
import { PbBoutique } from "@/components/paintball/PbBoutique";
import { PbTerrains } from "@/components/paintball/PbTerrains";
import { PbAvis } from "@/components/paintball/PbAvis";

export default function PaintballPage() {
  return (
    <>
      <PbHero />
      <PbMarquee />
      <PbExperience />
      <PbBoutique />
      <PbTerrains />
      <PbAvis />
    </>
  );
}

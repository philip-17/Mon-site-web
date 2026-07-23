import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/data";

export function About() {
  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-titre"
      className="relative mx-auto w-full max-w-[1400px] px-5 py-28 md:px-10 md:py-44"
    >
      <SectionHeading kicker="à propos" title="Qui je suis" id="a-propos-titre" />

      <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-12 md:gap-14">
        {/* Avatar dans un panneau glass, glow derrière pour révéler la transparence */}
        <Reveal delay={0.1} className="relative md:col-span-5">
          <div
            aria-hidden="true"
            className="absolute -left-16 top-10 -z-10 h-72 w-72 rounded-full bg-accent/15 blur-[110px]"
          />
          <Glass className="overflow-hidden rounded-3xl">
            {/*
              À PERSONNALISER : remplace ce placeholder par ta photo.
              1. Dépose ton image dans  public/avatar.jpg
              2. Remplace tout le <div> ci-dessous par :
                 <Image src="/avatar.jpg" alt="Portrait de Philip" width={880} height={1100} className="aspect-[4/5] w-full object-cover" />
                 (et importe Image depuis "next/image" en haut du fichier)
            */}
            <div className="relative flex aspect-[4/5] w-full items-center justify-center bg-[linear-gradient(160deg,#12141c_0%,#0a0b10_55%,#1a0e08_100%)]">
              <span
                aria-hidden="true"
                className="font-display text-[9rem] font-extrabold text-ink/[0.06] md:text-[12rem]"
              >
                P
              </span>
              <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-widest text-faint">
                {"// photo à venir"}
              </span>
            </div>
          </Glass>
        </Reveal>

        {/* Bio + compétences */}
        <div className="md:col-span-7 md:pt-4">
          <Reveal delay={0.15}>
            <p className="max-w-[58ch] text-lg leading-relaxed text-muted md:text-xl">
              {SITE.bio}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="mt-12 border-t border-line md:mt-16">
              {SITE.skills.map((skill, i) => (
                <li
                  key={skill}
                  className="group flex items-baseline justify-between border-b border-line py-5 transition-colors duration-300 hover:border-ink/20"
                >
                  <span className="text-lg text-ink transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                    {skill}
                  </span>
                  <span className="font-mono text-xs text-faint transition-colors duration-300 group-hover:text-accent">
                    0{i + 1}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

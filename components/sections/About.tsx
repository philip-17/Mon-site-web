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
      {/* Halo iris/rose diffus derrière la section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 -z-10 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[130px]"
      />

      <SectionHeading kicker="à propos" title="Qui je suis" id="a-propos-titre" />

      <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-12 md:gap-16">
        {/* Avatar : anneau dégradé rotatif + panneau glass, flottement doux */}
        <Reveal delay={0.1} className="relative md:col-span-5">
          <div
            aria-hidden="true"
            className="absolute -left-10 top-8 -z-10 h-72 w-72 rounded-full bg-accent-2/15 blur-[110px]"
          />
          <div className="float-slow">
            <div className="avatar-ring rounded-[calc(1.5rem+2px)] p-[2px] shadow-[0_40px_90px_-40px_rgba(138,120,255,0.7)]">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-3xl bg-[linear-gradient(155deg,#1b1626_0%,#0e0c14_52%,#2a1220_100%)]">
                {/*
                  À PERSONNALISER : remplace ce placeholder par ta photo.
                  1. Dépose ton image dans  public/avatar.jpg
                  2. Remplace tout le <span> monogramme ci-dessous par :
                     <Image src="/avatar.jpg" alt="Portrait de Philip" width={880} height={1100} className="h-full w-full object-cover" />
                     (et importe Image depuis "next/image" en haut du fichier)
                */}
                <span
                  aria-hidden="true"
                  className="font-display text-[9rem] font-extrabold leading-none text-ink/[0.07] md:text-[13rem]"
                >
                  P
                </span>
                <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-widest text-faint">
                  {"// photo à venir"}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bio + compétences */}
        <div className="md:col-span-7 md:pt-4">
          <Reveal delay={0.15}>
            <p className="max-w-[56ch] text-xl leading-relaxed text-ink md:text-2xl">
              {SITE.bio}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="mt-10 font-mono text-xs tracking-widest text-faint">
              <span className="text-accent">{"//"}</span> ce que je fais
            </p>
            <ul className="mt-4 border-t border-line">
              {SITE.skills.map((skill, i) => (
                <li
                  key={skill}
                  className="group flex items-baseline justify-between border-b border-line py-5 transition-colors duration-300 hover:border-accent/40"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 shrink-0 translate-y-[-0.2em] rounded-full bg-line transition-colors duration-300 group-hover:bg-accent"
                    />
                    <span className="text-lg text-ink transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                      {skill}
                    </span>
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

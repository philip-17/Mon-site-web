import Image from "next/image";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { CountUp } from "@/components/ui/CountUp";
import { ParallaxY } from "@/components/ui/ParallaxY";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { PROJECTS } from "@/lib/data";

export function Projects() {
  // Un seul projet pour l'instant : présentation grand format façon keynote.
  // Pour en ajouter, pousser une entrée dans PROJECTS (lib/data.ts) et
  // dupliquer le bloc <article> — la carte teaser cède alors sa place.
  const project = PROJECTS[0];

  return (
    <section
      id="projet"
      aria-labelledby="projet-titre"
      className="relative w-full overflow-hidden py-28 md:py-44"
    >
      {/* Glow d'ambiance derrière la vitrine — accent unique du design
          system ; les captures BrevetBoost portent seules les couleurs de
          la marque du projet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[620px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(138,120,255,0.12),rgba(138,120,255,0.05),transparent)] blur-[70px]"
      />

      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <article aria-label={project.name}>
          <Reveal>
            <p className="mb-4 font-mono text-xs tracking-widest text-muted md:text-sm">
              <span className="text-accent">{"//"}</span> projet phare
            </p>
          </Reveal>

          <h2
            id="projet-titre"
            className="font-display text-5xl font-extrabold tracking-tight text-ink md:text-8xl"
          >
            <SplitTitle text={project.name} />
          </h2>

          <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
            <Reveal delay={0.1}>
              <p className="max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl">
                {project.pitch}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="shrink-0 font-mono text-xs text-faint">
                construit avec{" "}
                <span className="text-accent">{project.builtWith}</span>
              </p>
            </Reveal>
          </div>

          {/* Vitrine : mockups navigateur + téléphone dans une carte glass */}
          <Reveal delay={0.15} y={60} className="mt-16 md:mt-24">
            <TiltCard maxTilt={4}>
              <Glass className="rounded-[2rem] p-4 md:rounded-[2.5rem] md:p-8">
                {/* Reflet diagonal sur le verre */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-[linear-gradient(115deg,rgba(255,255,255,0.09)_0%,transparent_28%)]"
                />

                <div className="relative md:pr-[26%]">
                  {/* Mockup navigateur — capture desktop */}
                  <div className="overflow-hidden rounded-2xl border border-line bg-raised shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
                    <div className="flex items-center gap-2 border-b border-line bg-[#0c0d13] px-4 py-3">
                      <span className="size-2.5 rounded-full bg-[#3a3d47]" />
                      <span className="size-2.5 rounded-full bg-[#3a3d47]" />
                      <span className="size-2.5 rounded-full bg-[#3a3d47]" />
                      <span className="ml-3 hidden truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-faint sm:block">
                        brevet-revision-2026.vercel.app
                      </span>
                    </div>
                    <Image
                      src={project.images.desktop}
                      alt={`Page d'accueil de ${project.name} sur ordinateur`}
                      width={2880}
                      height={1800}
                      className="w-full"
                      sizes="(max-width: 768px) 100vw, 900px"
                    />
                  </div>

                  {/* Mockup téléphone — capture mobile, parallax léger */}
                  <ParallaxY
                    from={70}
                    to={-30}
                    className="absolute -right-2 bottom-[-14%] z-20 hidden w-[30%] max-w-[240px] md:block"
                  >
                    <div className="overflow-hidden rounded-[2.2rem] border-[7px] border-[#16181f] bg-[#16181f] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)]">
                      <Image
                        src={project.images.mobile}
                        alt={`${project.name} sur mobile`}
                        width={780}
                        height={1688}
                        className="w-full rounded-[1.6rem]"
                        sizes="240px"
                      />
                    </div>
                  </ParallaxY>
                </div>
              </Glass>
            </TiltCard>
          </Reveal>

          {/* Chiffres clés façon keynote */}
          <div className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-28 md:gap-0">
            {project.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={0.1 + i * 0.12}
                className={
                  i > 0
                    ? "md:border-l md:border-line md:pl-14"
                    : "md:pr-14"
                }
              >
                <p className="font-display text-6xl font-extrabold tracking-tight text-ink md:text-8xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 font-mono text-xs tracking-widest text-muted">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-16 flex flex-col gap-8 md:mt-20 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[44ch] text-base italic leading-relaxed text-muted">
              « {project.socialProof} »
            </p>
            <Magnetic className="shrink-0">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-7 py-4 font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                Voir le site live
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </article>

        {/* Teaser : la place du prochain projet est déjà réservée */}
        <Reveal delay={0.1} className="mt-24 md:mt-36">
          <Glass flat className="rounded-3xl px-8 py-12 md:px-14 md:py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
              <div>
                <p className="mb-3 font-mono text-xs tracking-widest text-faint">
                  <span className="text-accent">{"//"}</span> en cours
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink/60 md:text-4xl">
                  Prochain projet
                </h3>
              </div>
              <p className="flex items-center gap-3 font-mono text-xs text-faint">
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 animate-pulse rounded-full bg-accent"
                />
                en construction
              </p>
            </div>
          </Glass>
        </Reveal>
      </div>
    </section>
  );
}

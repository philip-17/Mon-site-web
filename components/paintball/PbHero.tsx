import Image from "next/image";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { CountUp } from "@/components/ui/CountUp";
import { IMG } from "@/lib/paintball-images";
import { PB_SITE, PB_STATS } from "@/lib/paintball-data";

/** Ouverture plein écran : photo d'action, titre en cascade, chiffres clés. */
export function PbHero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end pb-10 pt-24 md:pb-12">
      {/* Le décor est clippé dans son propre calque, pas par la section :
          sur un écran très bas, le contenu fait grandir le hero au lieu
          d'être rogné. */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Photo de fond : priority car c'est le LCP de la page */}
        <Image
          src={IMG.hero}
          alt="Joueur de paintball en tenue tactique traversant une forêt embrumée"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Un voile global pour la lisibilité, une remontée noire en bas
            pour ancrer le texte. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,#0a0b10_2%,rgba(10,11,16,0.72)_38%,rgba(10,11,16,0.35)_70%,rgba(10,11,16,0.8)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pb-splat left-[-12%] top-[10%] size-[46vw] bg-accent/25"
        />
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <Reveal y={20} onMount>
          <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-black/30 px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-muted backdrop-blur-sm">
            <span className="size-1.5 animate-pulse rounded-full bg-toxic" />
            12 TERRAINS · 7J/7 · DÈS 12 ANS
          </p>
        </Reveal>

        <h1 className="font-display text-[11vw] font-extrabold leading-[0.86] tracking-tighter text-ink sm:text-[10.5vw] lg:text-[8.5vw] xl:text-[8rem]">
          <SplitTitle text="LE TERRAIN" onMount />
          <span className="block">
            <SplitTitle text="NE PARDONNE" onMount delay={0.18} />
          </span>
          <span className="block text-accent">
            <SplitTitle text="RIEN." onMount delay={0.36} />
          </span>
        </h1>

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.1} onMount className="max-w-xl">
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {PB_SITE.pitch}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href="#terrains"
                  className="inline-block rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-semibold tracking-widest text-[#0a0b10] transition-transform duration-300 hover:scale-[1.03]"
                >
                  TROUVER UN TERRAIN
                </a>
              </Magnetic>
              <a
                href="#boutique"
                className="rounded-full border border-line px-7 py-3.5 font-mono text-xs tracking-widest text-ink transition-colors duration-300 hover:border-accent/60 hover:text-accent"
              >
                VOIR LA BOUTIQUE
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2} onMount>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:flex-wrap sm:items-end sm:gap-x-9">
              {PB_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="whitespace-nowrap font-display text-[1.6rem] font-extrabold tracking-tight text-ink md:text-4xl">
                    {stat.count === null ? (
                      <>
                        {stat.display}
                        {stat.suffix}
                      </>
                    ) : (
                      <CountUp to={stat.count} suffix={stat.suffix} onMount />
                    )}
                  </dd>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-faint">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

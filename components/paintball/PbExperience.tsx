import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxY } from "@/components/ui/ParallaxY";
import { Glass } from "@/components/ui/Glass";
import { IMG } from "@/lib/paintball-images";
import { PB_EXPERIENCE, PB_FORMULES } from "@/lib/paintball-data";

/** Partie 1 — présentation : ce qu'on fait, comment, et à quel prix. */
export function PbExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-titre"
      className="pb-grid relative scroll-mt-24 overflow-hidden py-24 outline-none md:py-36"
    >
      <div
        aria-hidden="true"
        className="pb-splat right-[-10%] top-[20%] size-[38vw] bg-toxic/10"
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="max-w-3xl">
          <SectionHeading
            kicker="l’expérience"
            title="Bien plus qu’une partie de billes."
            id="experience-titre"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Un bon terrain de paintball, ce n’est pas une clairière et deux
              palettes. C’est un scénario qui tient debout, des arbitres qui
              connaissent leur métier et du matériel révisé avant chaque
              partie. C’est ce qu’on fait depuis 2009.
            </p>
          </Reveal>
        </div>

        {/* Collage : une grande image et deux plus petites, décalées au scroll */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
          <Reveal className="md:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
              <Image
                src={IMG.squad}
                alt="Équipe de joueurs de paintball à couvert derrière un bunker en bois"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
              />
            </div>
          </Reveal>

          <div className="grid gap-4 md:col-span-5 md:gap-5">
            <ParallaxY from={26} to={-26}>
              <Reveal delay={0.08}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={IMG.burst}
                    alt="Bille de paintball orange éclatant en vol, photographiée au flash"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </ParallaxY>
            <ParallaxY from={-18} to={18}>
              <Reveal delay={0.16}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={IMG.arena}
                    alt="Terrain de speedball éclairé au crépuscule, bunkers gonflables orange"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </ParallaxY>
          </div>
        </div>

        {/* Trois principes, numérotés */}
        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-3">
          {PB_EXPERIENCE.map((item, i) => (
            <li key={item.kicker} className="bg-base">
              <Reveal delay={i * 0.08} className="h-full p-7 md:p-9">
                <p className="font-mono text-xs tracking-widest text-accent">
                  {item.kicker}
                </p>
                <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Formules */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
              Trois façons de jouer.
            </h3>
            <p className="mt-3 max-w-xl text-muted">
              Tarif par personne, matériel complet inclus. Recharge de billes
              disponible sur place à 12 € les 500.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PB_FORMULES.map((f, i) => (
              <Reveal key={f.slug} delay={i * 0.08}>
                <Glass
                  flat
                  className={`flex h-full flex-col rounded-2xl p-7 md:p-8 ${
                    f.featured ? "ring-1 ring-accent/45" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                        {f.name}
                      </h4>
                      <p className="mt-1 font-mono text-[11px] tracking-widest text-faint">
                        {f.duration.toUpperCase()} · {f.billes.toUpperCase()}
                      </p>
                    </div>
                    {f.featured && (
                      <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0a0b10]">
                        POPULAIRE
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {f.pitch}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {f.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm text-ink/85"
                      >
                        <span className="size-1.5 shrink-0 rotate-45 bg-toxic" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* mt-auto : le bas de carte s'aligne quelle que soit la
                      hauteur du texte au-dessus */}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                    <p className="font-display text-4xl font-extrabold tracking-tight text-ink">
                      {f.price}
                      <span className="ml-1 font-mono text-xs font-normal tracking-widest text-faint">
                        /PERS.
                      </span>
                    </p>
                    <a
                      href="#terrains"
                      className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold tracking-widest transition-transform duration-300 hover:scale-[1.04] ${
                        f.featured
                          ? "bg-accent text-[#0a0b10]"
                          : "border border-line text-ink"
                      }`}
                    >
                      RÉSERVER
                    </a>
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

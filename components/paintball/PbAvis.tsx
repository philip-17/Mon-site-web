import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/paintball/Stars";
import { PB_AVIS, PB_TERRAINS } from "@/lib/paintball-data";

/** Moyenne pondérée réelle des notes de tous les terrains du réseau. */
const totalAvis = PB_TERRAINS.reduce((n, t) => n + t.nbAvis, 0);
const moyenne =
  PB_TERRAINS.reduce((n, t) => n + t.note * t.nbAvis, 0) / totalAvis;

/** Rail d'avis. Le défilement horizontal est natif : aucun JS derrière. */
export function PbAvis() {
  return (
    <section
      aria-labelledby="avis-titre"
      className="relative overflow-hidden pb-24 md:pb-36"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-line pt-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="avis-titre"
                className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-5xl"
              >
                Ce qu&apos;en disent les joueurs.
              </h2>
              <p className="mt-3 text-muted">
                Avis collectés après partie, tous terrains confondus.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-line px-5 py-4">
              <p className="font-display text-4xl font-extrabold tracking-tight text-ink">
                {moyenne.toFixed(1).replace(".", ",")}
              </p>
              <div>
                <Stars note={moyenne} />
                <p className="mt-1 font-mono text-[10px] tracking-widest text-faint">
                  {totalAvis.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} AVIS
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Le rail déborde volontairement de la grille : il part du bord gauche
          du contenu et file jusqu'au bord de l'écran. */}
      <Reveal delay={0.1}>
        <ul className="pb-rail mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-10">
          {PB_AVIS.map((avis) => {
            const terrain = PB_TERRAINS.find((t) => t.slug === avis.terrain);
            return (
              <li
                key={avis.id}
                className="w-[86vw] shrink-0 snap-start sm:w-[400px]"
              >
                <figure className="glass-flat flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/15 font-mono text-xs font-bold text-accent">
                      {avis.initiales}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-ink">
                        {avis.auteur}
                      </p>
                      <p className="font-mono text-[10px] tracking-wider text-faint">
                        {avis.date.toUpperCase()}
                      </p>
                    </div>
                    <Stars note={avis.note} className="ml-auto" size={12} />
                  </div>

                  <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink/85">
                    « {avis.texte} »
                  </blockquote>

                  <figcaption className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4 font-mono text-[10px] tracking-wider text-faint">
                    <span className="text-accent">
                      {terrain?.name.toUpperCase()}
                    </span>
                    <span className="size-1 rounded-full bg-faint" />
                    {avis.formule.toUpperCase()}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

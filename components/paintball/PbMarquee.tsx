const MOTS = [
  "SCÉNARIO",
  "SPEEDBALL",
  "CQB",
  "NOCTURNE",
  "WOODLAND",
  "TOURNOI",
  "ANNIVERSAIRE",
  "TEAM BUILDING",
];

/** Bandeau défilant entre deux sections. Purement décoratif. */
export function PbMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative flex overflow-hidden border-y border-line bg-raised py-4"
    >
      {/* Deux copies du contenu : la piste glisse de -50 %, la boucle est
          continue. Le contenu est décoratif, donc masqué aux lecteurs d'écran. */}
      <div className="pb-marquee-track">
        {[0, 1].map((copie) => (
          <div key={copie} className="flex shrink-0 items-center">
            {MOTS.map((mot) => (
              <span key={mot} className="flex items-center">
                <span className="px-7 font-display text-sm font-extrabold tracking-[0.2em] text-ink/70 md:text-base">
                  {mot}
                </span>
                <span className="size-1.5 rotate-45 bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

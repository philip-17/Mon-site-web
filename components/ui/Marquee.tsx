/**
 * Bande de mots-clés qui défile en continu (transition douce entre le hero
 * et la présentation). La piste est dupliquée pour une boucle sans couture ;
 * l'animation vit dans globals.css (.marquee-track) et se fige en
 * prefers-reduced-motion. Purement décoratif → aria-hidden.
 */
export function Marquee({ items }: { items: readonly string[] }) {
  // Deux copies bout à bout : à -50 % de translation, la seconde recouvre
  // exactement la première → boucle sans saut.
  const loop = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="marquee-mask relative overflow-hidden border-y border-line py-6 md:py-8"
    >
      <div className="marquee-track flex w-max items-center gap-8 md:gap-12">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-8 font-display text-xl font-semibold tracking-tight text-ink/70 md:gap-12 md:text-3xl"
          >
            {item}
            <span className="text-accent" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

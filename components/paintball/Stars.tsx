type StarsProps = {
  /** Note sur 5, décimales autorisées (4.6 → 4 pleines + une aux 60 %) */
  note: number;
  className?: string;
  size?: number;
};

const STAR =
  "M10 1.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.88l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85z";

/**
 * Note en étoiles. Le remplissage partiel passe par un clip horizontal, ce
 * qui évite une demi-étoile en dur et reste exact pour n'importe quelle note.
 */
export function Stars({ note, className = "", size = 14 }: StarsProps) {
  const ratio = Math.max(0, Math.min(1, note / 5));
  // Un id par taux de remplissage : deux notes identiques partagent le
  // même clip, ce qui est exactement le résultat voulu.
  const clipId = `stars-clip-${Math.round(ratio * 1000)}`;

  return (
    <span
      className={`inline-flex items-center ${className}`}
      role="img"
      aria-label={`${note.toString().replace(".", ",")} sur 5`}
    >
      <svg
        width={size * 5}
        height={size}
        viewBox="0 0 100 20"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={ratio * 100} height="20" />
          </clipPath>
        </defs>
        {/* Gabarit gris, puis la même rangée dorée révélée au prorata */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={STAR}
            transform={`translate(${i * 20} 0)`}
            className="fill-white/12"
          />
        ))}
        <g clipPath={`url(#${clipId})`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={STAR}
              transform={`translate(${i * 20} 0)`}
              className="fill-accent"
            />
          ))}
        </g>
      </svg>
    </span>
  );
}

"use client";

import { CORSE_PATH, FRANCE_PATH, MAP_VIEWBOX, project } from "@/lib/paintball-map";
import type { Terrain } from "@/lib/paintball-data";

type PbCarteProps = {
  terrains: Terrain[];
  selection: string;
  onSelect: (slug: string) => void;
};

/**
 * Carte de France interactive.
 *
 * Le fond (contours) est un SVG purement décoratif ; les marqueurs, eux, sont
 * de vrais <button> HTML positionnés en pourcentage au-dessus. On récupère
 * ainsi le focus clavier, le survol et les libellés accessibles natifs, sans
 * bricoler l'accessibilité à l'intérieur du SVG.
 */
export function PbCarte({ terrains, selection, onSelect }: PbCarteProps) {
  const { width, height } = MAP_VIEWBOX;

  return (
    <div
      className="relative w-full"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pb-terre" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#171a22" />
            <stop offset="100%" stopColor="#101219" />
          </linearGradient>
        </defs>
        {[FRANCE_PATH, CORSE_PATH].map((d) => (
          <path
            key={d.slice(0, 24)}
            d={d}
            fill="url(#pb-terre)"
            stroke="rgba(255,77,0,0.35)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      <ul className="absolute inset-0">
        {terrains.map((terrain) => {
          const { x, y } = project(terrain.lon, terrain.lat);
          const actif = terrain.slug === selection;

          return (
            <li
              key={terrain.slug}
              // -translate-1/2 : le centre du marqueur tombe pile sur les
              // coordonnées projetées, quelle que soit sa taille
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(x / width) * 100}%`,
                top: `${(y / height) * 100}%`,
              }}
            >
              <button
                type="button"
                onClick={() => onSelect(terrain.slug)}
                aria-pressed={actif}
                className="group relative block"
              >
                <span className="sr-only">
                  {terrain.name}, {terrain.ville} — note {terrain.note.toString().replace(".", ",")} sur 5
                </span>

                <span className="relative grid size-7 place-items-center">
                  {actif && (
                    <span
                      aria-hidden="true"
                      className="pb-ping absolute size-3 rounded-full bg-accent"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative rounded-full ring-2 transition-all duration-300 ${
                      actif
                        ? "size-3.5 bg-accent ring-accent/35"
                        : "size-2.5 bg-toxic ring-transparent group-hover:size-3 group-hover:ring-toxic/30"
                    }`}
                  />
                </span>

                {/* Étiquette : toujours présente pour le terrain actif, au
                    survol/focus pour les autres. */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-[#0c0d13]/95 px-2 py-1 font-mono text-[10px] tracking-wider backdrop-blur-sm transition-opacity duration-200 ${
                    actif
                      ? "text-accent opacity-100"
                      : "text-ink opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {terrain.ville.toUpperCase()}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

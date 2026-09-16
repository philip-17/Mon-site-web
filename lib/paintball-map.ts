/**
 * Carte de France vectorielle maison — contour simplifié + projection.
 *
 * Le contour et les terrains sont décrits en coordonnées géographiques
 * réelles (lon/lat) et passent par la *même* projection : un marqueur posé
 * à ses vraies coordonnées tombe donc forcément au bon endroit, sans aucun
 * calage manuel. La projection est une équirectangulaire corrigée en
 * longitude par cos(latitude de référence) — largement suffisant à
 * l'échelle de la France, et sans dépendance cartographique.
 */

type Coord = readonly [lon: number, lat: number];

/** Latitude/longitude de référence, au centre de l'Hexagone. */
const LON0 = 2.6;
const LAT0 = 46.6;
const SCALE = 100;
const PADDING = 14;

/** Contour métropolitain simplifié, sens horaire depuis Dunkerque. */
const HEXAGONE: Coord[] = [
  [2.38, 51.03], [1.85, 50.96], [1.58, 50.87], [1.61, 50.72], [1.55, 50.2],
  [1.08, 49.93], [0.11, 49.49], [0.23, 49.42], [-0.25, 49.34], [-1.62, 49.64],
  [-1.94, 49.72], [-1.6, 48.84], [-1.51, 48.63], [-2.02, 48.65], [-3.05, 48.78],
  [-3.98, 48.72], [-4.49, 48.39], [-4.74, 48.04], [-4.37, 47.8], [-3.37, 47.75],
  [-3.12, 47.48], [-2.76, 47.54], [-2.2, 47.27], [-2.25, 46.98], [-1.78, 46.5],
  [-1.15, 46.16], [-1.03, 45.62], [-1.17, 44.66], [-1.56, 43.48], [-1.78, 43.35],
  [-0.68, 42.96], [0.59, 42.7], [1.53, 42.5], [3.03, 42.43], [3.05, 43.02],
  [3.7, 43.4], [4.55, 43.38], [5.36, 43.29], [5.93, 43.12], [6.64, 43.27],
  [7.26, 43.7], [7.51, 43.78], [6.65, 44.9], [6.86, 45.83], [6.14, 46.2],
  [6.1, 46.42], [7.59, 47.56], [7.75, 48.58], [8.13, 48.97], [7.07, 49.11],
  [6.17, 49.47], [5.82, 49.55], [4.72, 49.95], [3.97, 50.3], [3.06, 50.63],
];

/** Contour de la Corse, sens horaire depuis le Cap Corse. */
const CORSE: Coord[] = [
  [9.35, 43.0], [9.45, 42.7], [9.55, 42.13], [9.4, 41.86], [9.16, 41.39],
  [8.8, 41.68], [8.74, 41.92], [8.58, 42.26], [8.76, 42.57], [9.05, 42.64],
];

/** Projection brute (unités arbitraires, y vers le bas). */
function raw([lon, lat]: Coord): [number, number] {
  const kx = Math.cos((LAT0 * Math.PI) / 180);
  return [(lon - LON0) * kx * SCALE, -(lat - LAT0) * SCALE];
}

/** Cadrage calculé une fois sur l'ensemble des contours. */
const bounds = [...HEXAGONE, ...CORSE].map(raw).reduce(
  (acc, [x, y]) => ({
    minX: Math.min(acc.minX, x),
    maxX: Math.max(acc.maxX, x),
    minY: Math.min(acc.minY, y),
    maxY: Math.max(acc.maxY, y),
  }),
  { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
);

export const MAP_VIEWBOX = {
  width: bounds.maxX - bounds.minX + PADDING * 2,
  height: bounds.maxY - bounds.minY + PADDING * 2,
};

/** lon/lat → coordonnées dans le viewBox du SVG. */
export function project(lon: number, lat: number): { x: number; y: number } {
  const [x, y] = raw([lon, lat]);
  return { x: x - bounds.minX + PADDING, y: y - bounds.minY + PADDING };
}

function toPath(points: Coord[]): string {
  return (
    points
      .map(([lon, lat], i) => {
        const { x, y } = project(lon, lat);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

export const FRANCE_PATH = toPath(HEXAGONE);
export const CORSE_PATH = toPath(CORSE);

import manifest from "./paintball-assets.json";

export type AssetKey = keyof typeof manifest.files;

/**
 * Résolution des visuels du site paintball.
 *
 * Par défaut les images sont servies depuis le CDN Higgsfield qui les a
 * générées. `npm run fetch:assets` les rapatrie dans `public/paintball/` ;
 * poser `NEXT_PUBLIC_PB_ASSETS=local` bascule alors le site sur ces copies
 * locales (et `next/image` retrouve l'optimisation d'images statiques).
 */
const useLocal = process.env.NEXT_PUBLIC_PB_ASSETS === "local";

export const IMG = Object.fromEntries(
  Object.entries(manifest.files).map(([key, file]) => [
    key,
    useLocal ? `/paintball/${key}.png` : `${manifest.base}/${file}`,
  ]),
) as Record<AssetKey, string>;

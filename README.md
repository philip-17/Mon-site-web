This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Site paintball — `/paintball`

Un second site complet vit dans ce dépôt, à la route `/paintball` : présentation,
boutique et carte interactive des terrains. Le portfolio de la racine n'est pas
affecté.

| Où | Quoi |
| --- | --- |
| `app/paintball/` | Layout (nav + panier + pied de page), page et CSS dédié |
| `components/paintball/` | Sections et composants du site |
| `lib/paintball-data.ts` | **Tout le contenu éditable** : formules, produits, terrains, avis |
| `lib/paintball-map.ts` | Contour de la France et projection lon/lat de la carte |
| `lib/paintball-assets.json` | Manifeste des visuels (générés via Higgsfield) |

### Visuels

Par défaut les images sont servies depuis le CDN qui les a générées, déclaré dans
`images.remotePatterns` de `next.config.ts`. Pour les héberger avec le site :

```bash
npm run fetch:assets                       # télécharge dans public/paintball/
NEXT_PUBLIC_PB_ASSETS=local npm run build  # et bascule le site dessus
```

Une fois en local, `next/image` retrouve l'optimisation d'images statiques et le
build ne dépend plus du réseau.

### Ajouter un terrain sur la carte

Ajoutez une entrée à `PB_TERRAINS` avec ses `lon` / `lat` réels : le marqueur est
projeté automatiquement, il n'y a aucune position à caler à la main.

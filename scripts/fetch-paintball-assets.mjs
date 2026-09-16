#!/usr/bin/env node
/**
 * Rapatrie les visuels du site paintball dans public/paintball/.
 *
 * Par défaut le site pointe sur le CDN qui a généré les images. Après un
 * `npm run fetch:assets`, poser NEXT_PUBLIC_PB_ASSETS=local fait basculer
 * le site sur les copies locales : plus de dépendance réseau au build, et
 * next/image retrouve l'optimisation d'images statiques.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  await readFile(join(root, "lib/paintball-assets.json"), "utf8"),
);

const dest = join(root, "public/paintball");
await mkdir(dest, { recursive: true });

const entrees = Object.entries(manifest.files);
let echecs = 0;

await Promise.all(
  entrees.map(async ([cle, fichier]) => {
    const url = `${manifest.base}/${fichier}`;
    try {
      const reponse = await fetch(url);
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      const buffer = Buffer.from(await reponse.arrayBuffer());
      await writeFile(join(dest, `${cle}.png`), buffer);
      console.log(`✓ ${cle}.png  (${(buffer.length / 1024).toFixed(0)} Ko)`);
    } catch (erreur) {
      echecs += 1;
      console.error(`✗ ${cle}  ${erreur.message}  ${url}`);
    }
  }),
);

console.log(`\n${entrees.length - echecs}/${entrees.length} visuels récupérés.`);
if (echecs > 0) {
  console.error(
    "Certains visuels n'ont pas pu être téléchargés : vérifiez l'accès réseau au CDN.",
  );
  process.exit(1);
}
console.log("Lancez le site avec NEXT_PUBLIC_PB_ASSETS=local pour les utiliser.");

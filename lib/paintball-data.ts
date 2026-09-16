/**
 * Contenu du site paintball — tout ce qui est éditable vit ici.
 * // À PERSONNALISER : prix, terrains et avis se changent depuis ce fichier.
 */

import { IMG } from "@/lib/paintball-images";

export const PB_SITE = {
  name: "SPLATT",
  baseline: "Paintball & équipement",
  tagline: "Le terrain ne pardonne rien.",
  pitch:
    "Depuis 2009, on fait jouer, on équipe et on entraîne les joueurs de paintball partout en France. Terrains scénarisés, matériel affûté, zéro compromis sur la sécurité.",
  email: "contact@splatt.fr",
  phone: "01 86 76 12 40",
} as const;

export const PB_NAV = [
  { href: "#experience", label: "L’expérience" },
  { href: "#boutique", label: "Boutique" },
  { href: "#terrains", label: "Terrains & avis" },
] as const;

export type Stat = {
  /** Valeur animée au scroll, ou null pour un affichage figé (décimales) */
  count: number | null;
  display: string;
  suffix: string;
  label: string;
};

export const PB_STATS: Stat[] = [
  { count: 42000, display: "42 000", suffix: "+", label: "joueurs par an" },
  { count: 12, display: "12", suffix: "", label: "terrains en France" },
  { count: 18, display: "18", suffix: "", label: "scénarios jouables" },
  { count: null, display: "4,8", suffix: "/5", label: "note moyenne" },
];

/* -------------------------------------------------------------------------
   1. L’expérience
------------------------------------------------------------------------- */

export type Formule = {
  slug: string;
  name: string;
  duration: string;
  price: string;
  billes: string;
  pitch: string;
  points: string[];
  featured?: boolean;
};

export const PB_FORMULES: Formule[] = [
  {
    slug: "decouverte",
    name: "Découverte",
    duration: "2 h",
    price: "29 €",
    billes: "200 billes incluses",
    pitch:
      "La première fois. Briefing sécurité complet, matériel fourni, arbitre en permanence sur le terrain.",
    points: ["Dès 12 ans", "Lanceur + masque + plastron", "Arbitre dédié"],
  },
  {
    slug: "scenario",
    name: "Scénario",
    duration: "4 h",
    price: "59 €",
    billes: "600 billes incluses",
    pitch:
      "Une demi-journée dans un scénario écrit : objectifs, respawns, fumigènes et rebondissements.",
    points: ["6 à 40 joueurs", "Fumigènes inclus", "Deux terrains enchaînés"],
    featured: true,
  },
  {
    slug: "competition",
    name: "Compétition",
    duration: "Journée",
    price: "99 €",
    billes: "1 500 billes incluses",
    pitch:
      "Format speedball chronométré, lanceurs électroniques, coaching entre les manches. Pour ceux qui comptent les points.",
    points: ["Lanceur électro HPA", "Coach sur la journée", "Classement live"],
  },
];

export const PB_EXPERIENCE = [
  {
    kicker: "01",
    title: "Un briefing qui compte",
    text: "Quinze minutes avant de toucher un lanceur : règles d’engagement, zones neutres, vérification du matériel. Personne n’entre sur le terrain sans avoir compris.",
  },
  {
    kicker: "02",
    title: "Des terrains écrits",
    text: "Fort en bois, village abandonné, tranchées, speedball gonflable. Chaque terrain a son scénario, ses objectifs et ses points de respawn.",
  },
  {
    kicker: "03",
    title: "Du matériel révisé",
    text: "Chaque lanceur est chronographé sous 300 fps avant la partie. Masques thermiques nettoyés après chaque passage, sans exception.",
  },
];

/* -------------------------------------------------------------------------
   2. Boutique
------------------------------------------------------------------------- */

export type Categorie = "lanceurs" | "canons" | "billes" | "equipement";

export const PB_CATEGORIES: { id: Categorie | "tout"; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "lanceurs", label: "Lanceurs" },
  { id: "canons", label: "Canons" },
  { id: "billes", label: "Billes" },
  { id: "equipement", label: "Équipement" },
];

export type Produit = {
  slug: string;
  name: string;
  categorie: Categorie;
  /** Sous-titre court affiché sous le nom */
  type: string;
  price: number;
  /** Prix barré, si le produit est en promo */
  oldPrice?: number;
  image: string;
  alt: string;
  description: string;
  /** Deux caractéristiques chiffrées mises en avant sur la carte */
  specs: [{ label: string; value: string }, { label: string; value: string }];
  badge?: string;
  stock: number;
};

export const PB_PRODUITS: Produit[] = [
  {
    slug: "vortex-m4-tactical",
    name: "Vortex M4 Tactical",
    categorie: "lanceurs",
    type: "Lanceur milsim",
    price: 389,
    image: IMG.lanceurMilsim,
    alt: "Lanceur de paintball tactique noir mat avec rails et point rouge",
    description:
      "Réplique milsim complète : corps polymère renforcé, rails picatinny sur trois faces et crosse repliable. Le choix par défaut des joueurs de scénario.",
    specs: [
      { label: "Cadence", value: "12 bps" },
      { label: "Poids", value: "2,4 kg" },
    ],
    badge: "Best-seller",
    stock: 24,
  },
  {
    slug: "nova-rs7-electro",
    name: "Nova RS-7 Electro",
    categorie: "lanceurs",
    type: "Lanceur speedball",
    price: 749,
    oldPrice: 849,
    image: IMG.lanceurSpeed,
    alt: "Lanceur de paintball électronique gris anthracite à accents orange",
    description:
      "Corps aluminium anodisé usiné dans la masse, carte électronique quatre modes de tir et culasse silencieuse. Conçu pour la cadence pure.",
    specs: [
      { label: "Cadence", value: "20 bps" },
      { label: "Poids", value: "1,7 kg" },
    ],
    badge: "-100 €",
    stock: 8,
  },
  {
    slug: "ironwood-pump",
    name: "Ironwood Pump Classic",
    categorie: "lanceurs",
    type: "Lanceur à pompe",
    price: 259,
    image: IMG.lanceurPump,
    alt: "Lanceur de paintball à pompe en aluminium poli avec poignée en noyer",
    description:
      "Aluminium poli, poignée et pompe en noyer massif. Un tir à la fois : la discipline la plus exigeante du paintball, et la plus satisfaisante.",
    specs: [
      { label: "Cadence", value: "manuelle" },
      { label: "Poids", value: "1,3 kg" },
    ],
    stock: 11,
  },
  {
    slug: "longshot-dmr12",
    name: "Longshot DMR-12",
    categorie: "lanceurs",
    type: "Lanceur longue portée",
    price: 529,
    image: IMG.lanceurSniper,
    alt: "Lanceur de paintball longue portée vert olive avec lunette et bipied",
    description:
      "Canon de précision rallongé, bipied repliable et lunette montée d’origine. Pensé pour tenir un angle et le tenir longtemps.",
    specs: [
      { label: "Portée utile", value: "45 m" },
      { label: "Poids", value: "3,1 kg" },
    ],
    stock: 6,
  },
  {
    slug: "kit-alu-precision",
    name: "Kit Alu Precision",
    categorie: "canons",
    type: "Trois canons · 12\" / 14\" / 16\"",
    price: 149,
    image: IMG.canonAlu,
    alt: "Trois canons de paintball en aluminium anodisé disposés en éventail",
    description:
      "Trois longueurs, trois alésages, un seul filetage. De quoi accorder le canon au calibre exact de vos billes, quelle que soit la température.",
    specs: [
      { label: "Alésages", value: "0,685–0,693" },
      { label: "Filetage", value: "Autococker" },
    ],
    badge: "Kit",
    stock: 17,
  },
  {
    slug: "carbon-edge-14",
    name: "Carbon Edge 14\"",
    categorie: "canons",
    type: "Canon carbone",
    price: 189,
    image: IMG.canonCarbone,
    alt: "Canon de paintball en fibre de carbone tressée avec embout aluminium",
    description:
      "Tresse carbone sur âme aluminium : 40 % plus léger qu’un canon acier, et nettement plus discret à l’oreille grâce au porting hélicoïdal.",
    specs: [
      { label: "Poids", value: "112 g" },
      { label: "Gain sonore", value: "-6 dB" },
    ],
    badge: "Nouveau",
    stock: 9,
  },
  {
    slug: "billes-blaze-orange",
    name: "Blaze Orange",
    categorie: "billes",
    type: "Carton de 2 000 billes",
    price: 39,
    image: IMG.billesOrange,
    alt: "Billes de paintball orange brillantes s’échappant d’un sac kraft",
    description:
      "La bille de location par excellence : coque épaisse, remplissage très visible, tolérante aux lanceurs mécaniques et aux journées humides.",
    specs: [
      { label: "Calibre", value: "0,68" },
      { label: "Quantité", value: "2 000" },
    ],
    badge: "Best-seller",
    stock: 120,
  },
  {
    slug: "billes-tournament-acid",
    name: "Tournament Acid",
    categorie: "billes",
    type: "Carton de 2 000 billes",
    price: 59,
    image: IMG.billesTournoi,
    alt: "Tas de billes de paintball jaune acide et vert citron",
    description:
      "Coque fine et calibrage serré : la bille casse à coup sûr, même en tir tendu. Réservée aux lanceurs électroniques bien réglés.",
    specs: [
      { label: "Calibre", value: "0,684" },
      { label: "Quantité", value: "2 000" },
    ],
    stock: 64,
  },
  {
    slug: "billes-pearl-pro",
    name: "Pearl Pro",
    categorie: "billes",
    type: "Carton de 2 000 billes",
    price: 79,
    image: IMG.billesPremium,
    alt: "Billes de paintball nacrées blanches et roses dans un tube transparent",
    description:
      "Notre bille de compétition : remplissage nacré ultra couvrant, sphéricité contrôlée lot par lot. Celle qu’on sort les jours de classement.",
    specs: [
      { label: "Calibre", value: "0,682" },
      { label: "Quantité", value: "2 000" },
    ],
    badge: "Premium",
    stock: 28,
  },
  {
    slug: "masque-thermal-v3",
    name: "Thermal Mask V3",
    categorie: "equipement",
    type: "Masque intégral",
    price: 119,
    image: IMG.masque,
    alt: "Masque de paintball noir avec écran thermique iridescent orange",
    description:
      "Écran thermique double vitrage traité anti-buée, champ de vision 270°, mousse triple densité. Le seul équipement sur lequel on ne négocie pas.",
    specs: [
      { label: "Champ", value: "270°" },
      { label: "Norme", value: "EN 166" },
    ],
    badge: "Obligatoire",
    stock: 41,
  },
  {
    slug: "battle-pack-4-1",
    name: "Battle Pack 4+1",
    categorie: "equipement",
    type: "Harnais + 4 pods",
    price: 69,
    image: IMG.pack,
    alt: "Harnais de paintball noir avec quatre pods remplis de billes orange",
    description:
      "Quatre pods de 140 billes maintenus par élastiques à rappel, ceinture néoprène ajustable. 560 billes de réserve sans un bruit en déplacement.",
    specs: [
      { label: "Capacité", value: "560 billes" },
      { label: "Tailles", value: "S → XL" },
    ],
    stock: 33,
  },
  {
    slug: "loader-cyclone-e",
    name: "Loader Cyclone E",
    categorie: "equipement",
    type: "Chargeur électronique",
    price: 99,
    image: IMG.loader,
    alt: "Chargeur de paintball électronique noir à couvercle fumé",
    description:
      "Alimentation forcée par cône rotatif : 25 billes par seconde sans écrasement, détection de bourrage automatique et couvercle à ouverture rapide.",
    specs: [
      { label: "Débit", value: "25 bps" },
      { label: "Capacité", value: "200 billes" },
    ],
    stock: 22,
  },
  {
    slug: "hpa-carbon-11",
    name: "HPA Carbon 1,1 L",
    categorie: "equipement",
    type: "Bouteille air comprimé",
    price: 179,
    image: IMG.bouteille,
    alt: "Bouteille d’air comprimé paintball en fibre de carbone avec manomètre",
    description:
      "Bouteille 300 bars frettée carbone, préréglée à 1 100 psi en sortie. Environ 1 300 tirs par remplissage, et 600 g de moins qu’une bouteille acier.",
    specs: [
      { label: "Pression", value: "300 bars" },
      { label: "Tirs", value: "~1 300" },
    ],
    stock: 14,
  },
];

/* -------------------------------------------------------------------------
   3. Terrains & avis
------------------------------------------------------------------------- */

export type Terrain = {
  slug: string;
  name: string;
  ville: string;
  region: string;
  /** Coordonnées réelles, projetées par lib/paintball-map.ts */
  lon: number;
  lat: number;
  note: number;
  nbAvis: number;
  surface: string;
  terrains: number;
  specialites: string[];
  description: string;
};

export const PB_TERRAINS: Terrain[] = [
  {
    slug: "fontainebleau",
    name: "Bunker Fontainebleau",
    ville: "Fontainebleau",
    region: "Île-de-France",
    lon: 2.7,
    lat: 48.4,
    note: 4.9,
    nbAvis: 1284,
    surface: "9 ha",
    terrains: 6,
    specialites: ["Forêt", "Fort en bois", "Scénario nuit"],
    description:
      "Notre terrain historique, en lisière de forêt domaniale. Six zones enchaînables et un fort en bois sur deux étages qui change de camp une fois par heure.",
  },
  {
    slug: "lille",
    name: "Nord Arena",
    ville: "Lille",
    region: "Hauts-de-France",
    lon: 3.06,
    lat: 50.63,
    note: 4.7,
    nbAvis: 862,
    surface: "4 ha",
    terrains: 4,
    specialites: ["Indoor", "Speedball", "CQB"],
    description:
      "Un ancien entrepôt de 3 000 m² transformé en terrain couvert, plus trois zones extérieures. Il pleut dehors, on joue quand même.",
  },
  {
    slug: "lyon",
    name: "Rhône Combat Zone",
    ville: "Lyon",
    region: "Auvergne-Rhône-Alpes",
    lon: 4.83,
    lat: 45.76,
    note: 4.8,
    nbAvis: 1043,
    surface: "7 ha",
    terrains: 5,
    specialites: ["Village", "Tranchées", "Speedball"],
    description:
      "Un village de dix bâtiments praticables, un réseau de tranchées et un speedball homologué. Le terrain le plus polyvalent du réseau.",
  },
  {
    slug: "marseille",
    name: "Calanques Battle",
    ville: "Marseille",
    region: "Provence-Alpes-Côte d’Azur",
    lon: 5.36,
    lat: 43.29,
    note: 4.6,
    nbAvis: 731,
    surface: "6 ha",
    terrains: 4,
    specialites: ["Garrigue", "Rochers", "Nocturne"],
    description:
      "Relief sec, murets de pierre et pinède. Le dénivelé change complètement la lecture du terrain : on y joue beaucoup plus haut qu’ailleurs.",
  },
  {
    slug: "bordeaux",
    name: "Pins Tactique",
    ville: "Bordeaux",
    region: "Nouvelle-Aquitaine",
    lon: -0.58,
    lat: 44.84,
    note: 4.8,
    nbAvis: 668,
    surface: "11 ha",
    terrains: 5,
    specialites: ["Pinède", "Longue portée", "Scénario"],
    description:
      "Onze hectares de pins maritimes : les lignes de vue sont longues, les angles rares. Le terrain préféré des joueurs de DMR.",
  },
  {
    slug: "toulouse",
    name: "Garonne Warzone",
    ville: "Toulouse",
    region: "Occitanie",
    lon: 1.44,
    lat: 43.6,
    note: 4.7,
    nbAvis: 592,
    surface: "5 ha",
    terrains: 4,
    specialites: ["Containers", "Urbain", "CQB"],
    description:
      "Quarante containers empilés sur trois niveaux. Du combat rapproché permanent, avec des toits praticables pour ceux qui aiment prendre de la hauteur.",
  },
  {
    slug: "nantes",
    name: "Atlantique Ops",
    ville: "Nantes",
    region: "Pays de la Loire",
    lon: -1.55,
    lat: 47.22,
    note: 4.6,
    nbAvis: 517,
    surface: "6 ha",
    terrains: 4,
    specialites: ["Bocage", "Ferme", "Famille"],
    description:
      "Bocage, haies et corps de ferme. Le terrain le plus accessible du réseau : formule anniversaire dès 10 ans et zone spectateurs couverte.",
  },
  {
    slug: "rennes",
    name: "Brocéliande Tactical",
    ville: "Rennes",
    region: "Bretagne",
    lon: -1.68,
    lat: 48.11,
    note: 4.9,
    nbAvis: 704,
    surface: "14 ha",
    terrains: 7,
    specialites: ["Forêt", "Scénario 6 h", "Nocturne"],
    description:
      "Le plus grand du réseau. Sept zones, un scénario de six heures joué un samedi par mois, et des nocturnes à la lampe torche d’octobre à mars.",
  },
  {
    slug: "strasbourg",
    name: "Rhin Fortress",
    ville: "Strasbourg",
    region: "Grand Est",
    lon: 7.75,
    lat: 48.58,
    note: 4.7,
    nbAvis: 449,
    surface: "5 ha",
    terrains: 3,
    specialites: ["Fort militaire", "Souterrains", "CQB"],
    description:
      "Un vrai fort du XIXᵉ siècle avec ses casemates et ses couloirs souterrains. Éclairage d’appoint fourni, et fortement conseillé.",
  },
  {
    slug: "nice",
    name: "Côte d’Azur Ops",
    ville: "Nice",
    region: "Provence-Alpes-Côte d’Azur",
    lon: 7.26,
    lat: 43.7,
    note: 4.5,
    nbAvis: 383,
    surface: "4 ha",
    terrains: 3,
    specialites: ["Collines", "Oliveraie", "Speedball"],
    description:
      "En surplomb de la vallée du Var : trois terrains en terrasses, beaucoup de dénivelé et une oliveraie qui sert de no man’s land.",
  },
  {
    slug: "annecy",
    name: "Alpes Extrême",
    ville: "Annecy",
    region: "Auvergne-Rhône-Alpes",
    lon: 6.13,
    lat: 45.9,
    note: 4.8,
    nbAvis: 412,
    surface: "8 ha",
    terrains: 4,
    specialites: ["Montagne", "Neige l’hiver", "Scénario"],
    description:
      "À 900 m d’altitude. De décembre à mars on joue dans la neige, avec des combinaisons blanches fournies : l’expérience la plus atypique du réseau.",
  },
  {
    slug: "ajaccio",
    name: "Corsica Bunker",
    ville: "Ajaccio",
    region: "Corse",
    lon: 8.74,
    lat: 41.92,
    note: 4.9,
    nbAvis: 216,
    surface: "5 ha",
    terrains: 3,
    specialites: ["Maquis", "Blockhaus", "Vue mer"],
    description:
      "Maquis dense et deux blockhaus en bord de falaise. Petite structure, arbitrage impeccable, et la meilleure vue du réseau depuis la zone de briefing.",
  },
];

export type Avis = {
  id: string;
  auteur: string;
  initiales: string;
  terrain: string;
  note: number;
  date: string;
  texte: string;
  /** Formule jouée, affichée en étiquette */
  formule: string;
};

export const PB_AVIS: Avis[] = [
  {
    id: "a1",
    auteur: "Camille R.",
    initiales: "CR",
    terrain: "fontainebleau",
    note: 5,
    date: "12 août 2026",
    texte:
      "Enterrement de vie de garçon à douze. L’arbitre a tenu le groupe sans jamais casser l’ambiance, et le scénario du fort est vraiment bien écrit. On a repris 400 billes chacun sans réfléchir.",
    formule: "Scénario 4 h",
  },
  {
    id: "a2",
    auteur: "Yanis B.",
    initiales: "YB",
    terrain: "lille",
    note: 5,
    date: "3 août 2026",
    texte:
      "Il pleuvait des cordes, on a joué en indoor toute l’après-midi. Le CQB dans l’entrepôt est nerveux comme jamais. Matériel nickel, masques propres, rien à redire.",
    formule: "Découverte 2 h",
  },
  {
    id: "a3",
    auteur: "Sonia M.",
    initiales: "SM",
    terrain: "rennes",
    note: 5,
    date: "28 juillet 2026",
    texte:
      "Le scénario de six heures vaut le déplacement. Vraie progression, vrais objectifs, et des arbitres qui jouent le jeu jusqu’au bout. Je n’avais jamais vu ça sur un terrain ouvert au public.",
    formule: "Scénario 6 h",
  },
  {
    id: "a4",
    auteur: "Thomas L.",
    initiales: "TL",
    terrain: "bordeaux",
    note: 4,
    date: "21 juillet 2026",
    texte:
      "Terrain magnifique sous les pins, lignes de tir très longues — mon DMR était à la fête. Un point en moins parce qu’il manque un peu d’ombre côté zone de pause en plein été.",
    formule: "Journée compétition",
  },
  {
    id: "a5",
    auteur: "Nadia K.",
    initiales: "NK",
    terrain: "lyon",
    note: 5,
    date: "9 juillet 2026",
    texte:
      "Première fois pour la moitié du groupe, et personne n’a été largué. Briefing clair, protections vérifiées une par une, et on nous a laissés monter en intensité à notre rythme.",
    formule: "Découverte 2 h",
  },
  {
    id: "a6",
    auteur: "Marc D.",
    initiales: "MD",
    terrain: "strasbourg",
    note: 5,
    date: "2 juillet 2026",
    texte:
      "Jouer dans les souterrains d’un vrai fort, ça change tout. Prenez la lampe frontale, sérieusement. Ambiance incroyable, on y retourne en novembre.",
    formule: "Scénario 4 h",
  },
  {
    id: "a7",
    auteur: "Inès P.",
    initiales: "IP",
    terrain: "annecy",
    note: 5,
    date: "18 février 2026",
    texte:
      "Partie dans 30 cm de neige avec les combinaisons blanches fournies. Visuellement c’est irréel, et le froid se fait oublier au bout de dix minutes. Chocolat chaud à la fin, détail qui compte.",
    formule: "Scénario 4 h",
  },
  {
    id: "a8",
    auteur: "Hugo V.",
    initiales: "HV",
    terrain: "toulouse",
    note: 4,
    date: "14 juin 2026",
    texte:
      "Les containers sur trois niveaux, c’est du sport. Très bon terrain pour progresser en CQB. Prévoyez des genouillères, le sol est en gravier.",
    formule: "Journée compétition",
  },
  {
    id: "a9",
    auteur: "Léa F.",
    initiales: "LF",
    terrain: "marseille",
    note: 5,
    date: "30 mai 2026",
    texte:
      "Le dénivelé rend chaque partie différente. On a fini en nocturne avec les fumigènes, c’était le meilleur moment de la journée.",
    formule: "Scénario 4 h",
  },
  {
    id: "a10",
    auteur: "Karim A.",
    initiales: "KA",
    terrain: "ajaccio",
    note: 5,
    date: "11 mai 2026",
    texte:
      "Petite structure mais tout est carré : chronographe systématique avant chaque manche, arbitrage impeccable. Et la vue depuis le briefing, franchement.",
    formule: "Découverte 2 h",
  },
];

/* -------------------------------------------------------------------------
   Formatage
------------------------------------------------------------------------- */

/**
 * Prix en euros, séparateur de milliers insécable.
 * Formatage manuel plutôt que `Intl` : le rendu est identique au bit près
 * côté serveur et côté client, donc aucun risque de mismatch d’hydratation
 * si les deux runtimes n’embarquent pas la même version d’ICU.
 */
export function euros(value: number): string {
  return `${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €`;
}

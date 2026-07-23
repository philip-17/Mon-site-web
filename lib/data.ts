/**
 * Contenu du site — tout ce qui est éditable vit ici.
 * // À PERSONNALISER : c'est le premier fichier à ouvrir pour changer un texte.
 */

export const SITE = {
  name: "Philip",
  handle: "@phifou_yt",
  role: "Étudiant · Développeur web · Créateur de contenu design",
  tagline:
    "Je crée des sites qui marquent et des automatisations impressionnantes.",
  bio: "Étudiant et développeur web, je passe mes journées à transformer des idées en projets concrets. J'utilise Claude tous les jours pour aller plus vite et plus loin : sites, automatisations, design. Ce qui me motive : créer des choses vraiment utiles, pas des démos qui dorment dans un dossier.",
  email: "philipcocis17@gmail.com",
  instagramUrl: "https://www.instagram.com/phifou_yt/",
  skills: [
    "Développement web",
    "Automatisation",
    "Design de contenu",
    "IA au quotidien",
  ],
} as const;

export type Project = {
  slug: string;
  name: string;
  pitch: string;
  builtWith: string;
  socialProof: string;
  url: string;
  stats: { value: number; suffix: string; label: string }[];
  images: { desktop: string; mobile: string; logo: string };
};

/**
 * Projets — un seul pour l'instant, présenté grand format.
 * Pour en ajouter un : pousser un objet ici puis l'afficher dans
 * components/sections/Projects.tsx (la carte teaser cède sa place).
 */
export const PROJECTS: Project[] = [
  {
    slug: "brevet-boost",
    name: "Brevet Boost",
    pitch:
      "Plateforme de révision du brevet — des fiches ultra-condensées et des quiz pour apprendre vite et bien.",
    builtWith: "Claude Code",
    socialProof:
      "Utilisée par toute ma classe pour réviser — et j'ai fait toutes mes propres révisions dessus.",
    url: "https://brevet-revision-2026.vercel.app",
    stats: [
      { value: 4200, suffix: "+", label: "quiz" },
      { value: 100, suffix: "", label: "fiches de révision" },
    ],
    images: {
      desktop: "/projects/brevetboost-desktop.png",
      mobile: "/projects/brevetboost-mobile.png",
      logo: "/projects/brevetboost-logo.svg",
    },
  },
];

/** Posts Instagram intégrés dans la section Réseaux. */
export const INSTAGRAM_POSTS = [
  "https://www.instagram.com/p/DVB5UBHDLR_/",
  "https://www.instagram.com/p/DLU3xxeIc8f/",
  "https://www.instagram.com/p/DUyZKs3DOw9/",
] as const;

/** Ancres de navigation. */
export const NAV_LINKS = [
  { href: "#a-propos", label: "à propos" },
  { href: "#projet", label: "projet" },
  { href: "#reseaux", label: "réseaux" },
  { href: "#contact", label: "contact" },
] as const;

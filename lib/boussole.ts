/**
 * Boussole politique — contenu et calcul.
 * // À PERSONNALISER : questions, familles et coordonnées vivent ici.
 *
 * Modèle : 4 axes indépendants notés de -100 à +100. Chaque réponse pousse
 * l'axe de sa question vers l'un de ses deux pôles, puis le profil obtenu est
 * comparé à des familles politiques françaises repérées par leurs propres
 * coordonnées (distance euclidienne pondérée).
 *
 * Le module est volontairement pur : aucun accès au DOM, aucun aléatoire.
 * L'ordre des questions est fixe — un shuffle rendrait le rendu serveur et le
 * rendu client différents.
 */

export type AxisId = "eco" | "soc" | "sov" | "env";

export type Axis = {
  id: AxisId;
  /** Titre de l'axe sur la page de résultat */
  label: string;
  /** Pôle négatif, atteint à -100 */
  left: string;
  /** Pôle positif, atteint à +100 */
  right: string;
  /** Poids de l'axe dans la recherche de la famille la plus proche */
  weight: number;
};

export const AXES: readonly Axis[] = [
  {
    id: "eco",
    label: "Économie",
    left: "État & partage",
    right: "Marché & initiative",
    weight: 1,
  },
  {
    id: "soc",
    label: "Société",
    left: "Libertés & progrès",
    right: "Ordre & tradition",
    weight: 1,
  },
  {
    id: "sov",
    label: "Nation",
    left: "Europe & ouverture",
    right: "Souveraineté & frontières",
    weight: 0.7,
  },
  {
    id: "env",
    label: "Écologie",
    left: "Croissance d'abord",
    right: "Climat d'abord",
    weight: 0.6,
  },
];

export type Question = {
  id: string;
  axis: AxisId;
  /** Kicker mono affiché au-dessus de la question */
  theme: string;
  text: string;
  /** +1 : « d'accord » pousse vers le pôle droit de l'axe ; -1 : vers le gauche */
  dir: 1 | -1;
  /** Importance relative de la question au sein de son axe */
  weight: number;
};

/**
 * 28 questions, 7 par axe, entrelacées : on ne veut pas enchaîner sept
 * questions d'économie d'affilée, l'alternance des thèmes tient en éveil.
 */
export const QUESTIONS: readonly Question[] = [
  // — Tour 1 —
  {
    id: "eco-1",
    axis: "eco",
    theme: "économie & travail",
    text: "L'État devrait taxer davantage les très grandes fortunes pour financer les services publics.",
    dir: -1,
    weight: 1,
  },
  {
    id: "soc-1",
    axis: "soc",
    theme: "société & libertés",
    text: "La police devrait disposer de moyens et de pouvoirs plus étendus.",
    dir: 1,
    weight: 1,
  },
  {
    id: "sov-1",
    axis: "sov",
    theme: "nation & europe",
    text: "La France devrait pouvoir écarter une règle européenne contraire à ses intérêts.",
    dir: 1,
    weight: 1,
  },
  {
    id: "env-1",
    axis: "env",
    theme: "écologie & climat",
    text: "Il faut imposer aux entreprises de réduire leurs émissions, même si la croissance en pâtit.",
    dir: 1,
    weight: 1,
  },

  // — Tour 2 —
  {
    id: "eco-2",
    axis: "eco",
    theme: "économie & travail",
    text: "Baisser les impôts et les charges des entreprises est le meilleur moyen de créer des emplois.",
    dir: 1,
    weight: 1,
  },
  {
    id: "soc-2",
    axis: "soc",
    theme: "société & libertés",
    text: "La loi doit continuer à étendre les droits des personnes LGBT+.",
    dir: -1,
    weight: 1,
  },
  {
    id: "sov-2",
    axis: "sov",
    theme: "nation & europe",
    text: "L'Union européenne nous rend plus forts face aux États-Unis et à la Chine.",
    dir: -1,
    weight: 1,
  },
  {
    id: "env-2",
    axis: "env",
    theme: "écologie & climat",
    text: "L'écologie impose déjà trop de contraintes à la vie quotidienne des Français.",
    dir: -1,
    weight: 1,
  },

  // — Tour 3 —
  {
    id: "eco-3",
    axis: "eco",
    theme: "économie & travail",
    text: "Les secteurs vitaux — santé, énergie, rail — doivent rester majoritairement publics.",
    dir: -1,
    weight: 1,
  },
  {
    id: "soc-3",
    axis: "soc",
    theme: "société & libertés",
    text: "Les peines de prison devraient être plus lourdes et réellement appliquées.",
    dir: 1,
    weight: 1,
  },
  {
    id: "sov-3",
    axis: "sov",
    theme: "nation & europe",
    text: "La France devrait réduire nettement le nombre de personnes qu'elle accueille chaque année.",
    dir: 1,
    weight: 1,
  },
  {
    id: "env-3",
    axis: "env",
    theme: "écologie & climat",
    text: "Il faudra consommer moins, et pas seulement consommer autrement.",
    dir: 1,
    weight: 1,
  },

  // — Tour 4 —
  {
    id: "eco-4",
    axis: "eco",
    theme: "économie & travail",
    text: "Le SMIC devrait être augmenté nettement, même si cela pèse sur les employeurs.",
    dir: -1,
    weight: 1,
  },
  {
    id: "soc-4",
    axis: "soc",
    theme: "société & libertés",
    text: "La diversité des cultures et des modes de vie est une richesse pour la France.",
    dir: -1,
    weight: 1,
  },
  {
    id: "sov-4",
    axis: "sov",
    theme: "nation & europe",
    text: "Mieux vaut produire en France, même plus cher, qu'importer à bas prix.",
    dir: 1,
    weight: 0.9,
  },
  {
    id: "env-4",
    axis: "env",
    theme: "écologie & climat",
    text: "La priorité doit rester la croissance économique ; l'environnement viendra ensuite.",
    dir: -1,
    weight: 1,
  },

  // — Tour 5 —
  {
    id: "eco-5",
    axis: "eco",
    theme: "économie & travail",
    text: "Il faudrait assouplir le droit du travail pour faciliter les embauches comme les licenciements.",
    dir: 1,
    weight: 1,
  },
  {
    id: "soc-5",
    axis: "soc",
    theme: "société & libertés",
    text: "L'école doit d'abord transmettre l'autorité, le cadre et les savoirs fondamentaux.",
    dir: 1,
    weight: 0.9,
  },
  {
    id: "sov-5",
    axis: "sov",
    theme: "nation & europe",
    text: "Une défense et une diplomatie européennes communes seraient une bonne chose.",
    dir: -1,
    weight: 0.9,
  },
  {
    id: "env-5",
    axis: "env",
    theme: "écologie & climat",
    text: "On devrait supprimer les vols intérieurs quand le train fait le même trajet.",
    dir: 1,
    weight: 0.9,
  },

  // — Tour 6 —
  {
    id: "eco-6",
    axis: "eco",
    theme: "économie & travail",
    text: "Les aides sociales sont d'abord une protection nécessaire, pas un frein au travail.",
    dir: -1,
    weight: 0.9,
  },
  {
    id: "soc-6",
    axis: "soc",
    theme: "société & libertés",
    text: "Le cannabis devrait être légalisé et encadré par l'État.",
    dir: -1,
    weight: 0.8,
  },
  {
    id: "sov-6",
    axis: "sov",
    theme: "nation & europe",
    text: "Les accords de libre-échange profitent globalement au pays.",
    dir: -1,
    weight: 0.8,
  },
  {
    id: "env-6",
    axis: "env",
    theme: "écologie & climat",
    text: "L'agriculture doit sortir des pesticides, quitte à produire un peu moins.",
    dir: 1,
    weight: 0.9,
  },

  // — Tour 7 —
  {
    id: "eco-7",
    axis: "eco",
    theme: "économie & travail",
    text: "Dans la vie, la réussite dépend surtout du travail de chacun, pas de son milieu d'origine.",
    dir: 1,
    weight: 0.8,
  },
  {
    id: "soc-7",
    axis: "soc",
    theme: "société & libertés",
    text: "Il faut développer la vidéosurveillance dans l'espace public.",
    dir: 1,
    weight: 0.8,
  },
  {
    id: "sov-7",
    axis: "sov",
    theme: "nation & europe",
    text: "La France doit garder la maîtrise totale de son budget, sans contrainte extérieure.",
    dir: 1,
    weight: 0.9,
  },
  {
    id: "env-7",
    axis: "env",
    theme: "écologie & climat",
    text: "Le nucléaire est la meilleure réponse pour produire notre électricité.",
    dir: -1,
    weight: 0.7,
  },
];

/** Échelle de Likert. La valeur est le poids brut appliqué à la question. */
export const CHOICES = [
  { value: -2, label: "Pas du tout d'accord", short: "Pas du tout" },
  { value: -1, label: "Plutôt pas d'accord", short: "Plutôt non" },
  { value: 0, label: "Neutre ou sans avis", short: "Neutre" },
  { value: 1, label: "Plutôt d'accord", short: "Plutôt oui" },
  { value: 2, label: "Tout à fait d'accord", short: "Tout à fait" },
] as const;

export type Scores = Record<AxisId, number>;

export type Family = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  traits: readonly string[];
  /** Repère indicatif — les partis les plus proches de ce courant */
  reperes: string;
  coords: Scores;
};

/**
 * Familles politiques françaises. Les coordonnées positionnent chaque courant
 * sur les 4 axes ; elles servent uniquement de points de repère pour trouver
 * le plus proche, pas de jugement sur qui que ce soit.
 */
export const FAMILIES: readonly Family[] = [
  {
    slug: "gauche-rupture",
    name: "La gauche de rupture",
    tagline: "Transformer le système, pas l'aménager",
    description:
      "Tu penses que le modèle économique actuel produit trop d'inégalités pour être simplement corrigé à la marge : il faut le transformer en profondeur. Partage des richesses, services publics étendus, pouvoir repris aux marchés financiers. Sur les questions de société, tu te ranges du côté des libertés individuelles et de l'égalité des droits.",
    traits: [
      "Fiscalité fortement progressive et partage des richesses",
      "Services publics étendus et planification écologique",
      "Libertés individuelles et égalité des droits",
      "Méfiance envers les traités européens et le libre-échange",
    ],
    reperes: "La France insoumise, le NPA, une partie de la gauche communiste.",
    coords: { eco: -85, soc: -50, sov: 20, env: 45 },
  },
  {
    slug: "ecologiste",
    name: "L'écologie politique",
    tagline: "Le climat comme boussole de tout le reste",
    description:
      "Pour toi, la question climatique n'est pas un dossier parmi d'autres : c'est le cadre dans lequel tout le reste doit se penser. Tu associes exigence écologique, justice sociale et société ouverte, et tu vois l'échelon européen comme un levier utile plutôt que comme un obstacle.",
    traits: [
      "Sobriété et sortie des énergies fossiles",
      "Justice sociale indissociable de la transition",
      "Société ouverte et démocratie participative",
      "Europe vue comme le bon niveau d'action",
    ],
    reperes:
      "Les Écologistes (EELV), Génération·s, les courants écologistes de gauche.",
    coords: { eco: -50, soc: -70, sov: -45, env: 90 },
  },
  {
    slug: "social-democratie",
    name: "La gauche de gouvernement",
    tagline: "Corriger le marché sans le renverser",
    description:
      "Tu veux corriger les excès du marché sans le supprimer : un État social solide, des services publics qui tiennent, une redistribution réelle — mais par la réforme et la négociation plutôt que par la rupture. L'Europe est pour toi un cadre à orienter vers plus de social.",
    traits: [
      "État social fort et protection des salariés",
      "Réforme progressive plutôt que rupture",
      "Ouverture sur les questions de société",
      "Europe sociale et coopération internationale",
    ],
    reperes: "Le Parti socialiste, Place publique, la gauche réformiste.",
    coords: { eco: -50, soc: -40, sov: -50, env: 40 },
  },
  {
    slug: "centre-liberal",
    name: "Le centre réformateur",
    tagline: "Ni tout l'État, ni tout le marché",
    description:
      "Tu te méfies des réponses trop tranchées. Tu crois à l'efficacité économique, à l'initiative privée et à la modernisation de l'État, tout en gardant un filet social solide. Sur les questions de société tu es plutôt ouvert sans en faire un combat, et l'Europe relève pour toi de l'évidence.",
    traits: [
      "Économie de marché avec un filet social maintenu",
      "Modernisation de l'État et pragmatisme",
      "Ouverture mesurée sur les sujets de société",
      "Ancrage européen assumé",
    ],
    reperes: "Renaissance, le MoDem, Horizons, l'UDI.",
    coords: { eco: 30, soc: -15, sov: -70, env: 10 },
  },
  {
    slug: "droite-classique",
    name: "La droite classique",
    tagline: "Travail, mérite, autorité, transmission",
    description:
      "Tu crois qu'une société tient debout grâce à des règles claires, à l'autorité et à la responsabilité de chacun. Économiquement, tu fais davantage confiance à l'entreprise qu'à l'État, et tu veux une France influente dans une Europe des nations plutôt que dans une Europe fédérale.",
    traits: [
      "Baisse des impôts et liberté d'entreprendre",
      "Fermeté sur la sécurité et la justice",
      "Attachement aux repères traditionnels",
      "Europe des nations plutôt que fédéralisme",
    ],
    reperes: "Les Républicains, la droite gaulliste et libérale.",
    coords: { eco: 65, soc: 55, sov: 5, env: -25 },
  },
  {
    slug: "droite-nationale",
    name: "La droite nationale",
    tagline: "La nation comme point de départ",
    description:
      "Ton point de départ, c'est la nation : ses frontières, son identité, sa sécurité. Tu attends un État qui protège — y compris économiquement, par le protectionnisme et le soutien aux classes populaires — et tu es critique envers l'immigration et envers la construction européenne telle qu'elle fonctionne aujourd'hui.",
    traits: [
      "Contrôle strict des frontières et de l'immigration",
      "Protectionnisme et préférence pour la production nationale",
      "Priorité donnée à la sécurité et à l'ordre",
      "Reprise de compétences déléguées à l'Union européenne",
    ],
    reperes: "Le Rassemblement national, Reconquête.",
    coords: { eco: -10, soc: 80, sov: 85, env: -30 },
  },
  {
    slug: "souverainisme",
    name: "Le souverainisme républicain",
    tagline: "L'indépendance avant le clivage gauche-droite",
    description:
      "Tu ne te reconnais pas vraiment dans le clivage gauche-droite : ce qui compte pour toi, c'est l'indépendance de la France, la force de l'État et la République laïque. Un État stratège qui protège son industrie et décide chez lui, sans tutelle extérieure — qu'elle vienne de Bruxelles ou des marchés.",
    traits: [
      "Indépendance nationale et refus des tutelles",
      "État stratège et reconquête industrielle",
      "République laïque et unité de la nation",
      "Lecture des sujets au cas par cas, hors des étiquettes",
    ],
    reperes:
      "Debout la France, le gaullisme social, le courant chevènementiste.",
    coords: { eco: -30, soc: 30, sov: 90, env: 0 },
  },
  {
    slug: "libertarien",
    name: "Le libéralisme intégral",
    tagline: "Le moins d'État possible, partout",
    description:
      "Ta boussole, c'est la liberté — et dans tous les domaines à la fois. Moins d'État, moins d'impôts, moins de règles : chacun doit pouvoir mener sa vie et son activité comme il l'entend tant qu'il ne nuit pas aux autres. Un courant très minoritaire en France, mais d'une grande cohérence interne.",
    traits: [
      "État réduit à ses fonctions essentielles",
      "Libertés économiques et individuelles indissociables",
      "Méfiance envers toute forme de contrainte publique",
      "Responsabilité individuelle comme principe premier",
    ],
    reperes:
      "Les courants libertariens et libéraux classiques, peu représentés dans les partis français.",
    coords: { eco: 90, soc: -55, sov: 10, env: -40 },
  },
  {
    slug: "juste-milieu",
    name: "Le juste milieu",
    tagline: "Chaque sujet jugé pour lui-même",
    description:
      "Tu prends les sujets un par un plutôt que par idéologie : d'accord ici, pas d'accord là, sans te ranger derrière une étiquette. C'est une position assumée par une large partie des Français — et c'est aussi ce qui rend les résultats d'élection si difficiles à prévoir.",
    traits: [
      "Position mesurée sur la plupart des sujets",
      "Refus des réponses toutes faites",
      "Sensibilité aux arguments des deux camps",
      "Vote qui se décide sujet par sujet",
    ],
    reperes:
      "Pas de famille dominante : ton positionnement change selon les thèmes.",
    coords: { eco: 0, soc: 0, sov: 0, env: 10 },
  },
];

/**
 * Convertit les réponses (alignées sur QUESTIONS) en score -100..100 par axe.
 * Une question sans réponse compte au dénominateur : ne pas répondre tire donc
 * vers le centre, ce qui est le traitement honnête d'un avis non exprimé.
 */
export function computeScores(answers: readonly (number | null)[]): Scores {
  const total: Scores = { eco: 0, soc: 0, sov: 0, env: 0 };
  const max: Scores = { eco: 0, soc: 0, sov: 0, env: 0 };

  QUESTIONS.forEach((q, i) => {
    max[q.axis] += 2 * q.weight;
    const answer = answers[i];
    if (answer == null) return;
    total[q.axis] += answer * q.dir * q.weight;
  });

  return {
    eco: max.eco ? Math.round((total.eco / max.eco) * 100) : 0,
    soc: max.soc ? Math.round((total.soc / max.soc) * 100) : 0,
    sov: max.sov ? Math.round((total.sov / max.sov) * 100) : 0,
    env: max.env ? Math.round((total.env / max.env) * 100) : 0,
  };
}

/** Distance au-delà de laquelle l'affinité affichée tombe à zéro. */
const DISTANCE_REF = 420;
/**
 * Exposant de décroissance. À 1 la courbe est linéaire et tout se tasse : un
 * profil très marqué affichait encore 71 % d'affinité avec « Le juste milieu ».
 * Au-dessus de 1, l'écart entre la famille trouvée et les suivantes se creuse.
 */
const FALLOFF = 1.5;

export type Match = { family: Family; affinity: number };

/**
 * Classe les familles de la plus proche à la plus lointaine.
 * Distance euclidienne pondérée : les axes économique et sociétal pèsent plus
 * lourd que les deux autres, parce qu'ils structurent davantage le paysage
 * politique français.
 */
export function rankFamilies(scores: Scores): Match[] {
  return FAMILIES.map((family) => {
    const sum = AXES.reduce((acc, axis) => {
      const delta = scores[axis.id] - family.coords[axis.id];
      return acc + axis.weight * delta * delta;
    }, 0);
    const distance = Math.sqrt(sum);
    const affinity = Math.max(
      5,
      Math.round(100 * Math.pow(Math.max(0, 1 - distance / DISTANCE_REF), FALLOFF)),
    );
    return { family, affinity, distance };
  })
    .sort((a, b) => a.distance - b.distance)
    .map(({ family, affinity }) => ({ family, affinity }));
}

/** Intensité d'un score, du centre vers un pôle. */
export function describeAxis(axis: Axis, score: number): string {
  const pole = score < 0 ? axis.left : axis.right;
  const magnitude = Math.abs(score);
  if (magnitude < 12) return "Position équilibrée";
  if (magnitude < 35) return `Légèrement « ${pole} »`;
  if (magnitude < 65) return `Nettement « ${pole} »`;
  return `Très marqué « ${pole} »`;
}

/** Résumé en une phrase, pour le partage et le sous-titre du résultat. */
export function summarize(scores: Scores): string {
  const parts = AXES.map((axis) => {
    const score = scores[axis.id];
    if (Math.abs(score) < 12) return `${axis.label.toLowerCase()} : au centre`;
    const pole = score < 0 ? axis.left : axis.right;
    return `${axis.label.toLowerCase()} : ${pole.toLowerCase()}`;
  });
  return parts.join(" · ");
}

/**
 * Réalisations — projets réels du Groupe Bourasseau.
 * Captures : rendu des sites en production (même commit que le déploiement),
 * page d'accueil, 2400 × 1500 (ordinateur) et 780 px de large (mobile).
 * Aucun résultat, chiffre ou témoignage n'est ajouté.
 */
export type Realisation = {
  slug: string;
  title: string;
  /** ce que fait le site, en une phrase */
  summary: string;
  /** direction artistique, en une phrase */
  direction: string;
  services: string[];
  href: string;
  /** adresse affichée */
  domain: string;
  /** teinte du cadre au survol, prise dans le site lui-même */
  tone: "nuit" | "ivoire" | "bronze";
  image: { src: string; alt: string; width: number; height: number };
  mobile: { src: string; alt: string; width: number; height: number };
};

export const realisations: Realisation[] = [
  {
    slug: "athena",
    title: "Athéna",
    summary:
      "Une expérience consacrée aux agents d'intelligence artificielle, à l'automatisation et aux solutions IA pour les entreprises.",
    direction: "Univers technologique, interactions modernes et figure d'Athéna sculptée en points de lumière.",
    services: ["Direction artistique", "Design d'interface", "Développement", "Animation 3D"],
    href: "https://athena-agents-ia.vercel.app",
    domain: "athena-agents-ia.vercel.app",
    tone: "nuit",
    image: { src: "/realisations/athena.webp", alt: "Page d'accueil du site Athéna : buste d'Athéna en nuage de points lumineux et titre sur fond nuit", width: 2400, height: 1500 },
    mobile: { src: "/realisations/athena-mobile.webp", alt: "Le site Athéna sur téléphone", width: 780, height: 1688 },
  },
  {
    slug: "groupe-bourasseau",
    title: "Groupe Bourasseau",
    summary:
      "Un écosystème numérique qui réunit plusieurs activités indépendantes autour d'une identité commune.",
    direction: "Univers premium, architecture antique, statue d'Atlas sous les verrières et lumière dramatique.",
    services: ["Identité numérique", "Direction artistique", "Architecture du site", "Développement"],
    href: "https://www.groupebourasseau.com",
    domain: "groupebourasseau.com",
    tone: "bronze",
    image: { src: "/realisations/groupe.webp", alt: "Page d'accueil du Groupe Bourasseau : statue d'Atlas portant le globe devant des verrières", width: 2400, height: 1500 },
    mobile: { src: "/realisations/groupe-mobile.webp", alt: "Le site du Groupe Bourasseau sur téléphone", width: 780, height: 1688 },
  },
  {
    slug: "hermes",
    title: "Hermès",
    summary:
      "Un site dédié au référencement naturel, au SEO et au GEO, pensé comme un ouvrage éditorial.",
    direction: "Univers clair et élégant, Hermès peint dans une arche, compositions éditoriales et accents bleu nuit.",
    services: ["Direction artistique", "Rédaction éditoriale", "Développement", "Référencement"],
    href: "https://hermes-omega-eight.vercel.app",
    domain: "hermes-omega-eight.vercel.app",
    tone: "ivoire",
    image: { src: "/realisations/hermes.webp", alt: "Page d'accueil du site Hermès : titre bleu nuit et Hermès en vol peint dans une arche", width: 2400, height: 1500 },
    mobile: { src: "/realisations/hermes-mobile.webp", alt: "Le site Hermès sur téléphone", width: 780, height: 1688 },
  },
];

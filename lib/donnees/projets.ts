import type { Projet } from "@/types/projet"

/*
  Projets affichés sur le site public, repris mot pour mot de
  CONTENU_SOURCE.md (« SÉLECTION DE PROJETS DU PORTFOLIO »), dans l'ordre
  du document. Contributions et domaines sont découpés en listes aux « ; »
  et aux « · » de la source.
  PROVISOIRE : ce fichier sera remplacé par la table Supabase `projets`
  à l'étape 8.
*/
export const projets: Projet[] = [
  {
    slug: "ndajje-digital",
    titre: "Ndajjé Digital",
    categorie: "Projet personnel (projet d'équipe)",
    statut: "En cours",
    resume:
      "Initiative consacrée aux rencontres, à l'apprentissage et au partage d'expériences autour du numérique.",
    contributions: [
      "création de l'identité visuelle",
      "participation à la structuration du projet",
      "communication digitale",
      "préparation des formations",
      "suivi du développement",
    ],
    domaines: ["Communication digitale", "Identité visuelle"],
    ordre: 1,
    publie: true,
  },
  {
    slug: "centre-kinte",
    titre: "Centre KINTÉ",
    categorie: "Expérience professionnelle",
    statut: "Stage en cours",
    role: "Community manager",
    resume:
      "Préparation et structuration de la communication digitale du centre, en phase de pré-lancement.",
    contributions: [
      "structuration de la communication digitale",
      "conception de supports visuels",
      "création du calendrier éditorial",
      "préparation des contenus",
      "accompagnement de la communication pré-lancement",
    ],
    domaines: ["Community management", "Communication digitale"],
    ordre: 2,
    publie: true,
  },
  {
    slug: "wefes",
    titre: "WEFËS",
    categorie: "Projet académique",
    resume:
      "Conception d'une agence créative, autour de la rencontre entre le collectif et l'audace.",
    contributions: [
      "création du concept d'agence",
      "recherche de naming",
      "positionnement",
      "identité visuelle et déclinaison sur différents supports",
      "stratégie de communication",
      "calendrier éditorial",
      "reporting",
      "veille",
    ],
    domaines: ["Stratégie de communication", "Identité visuelle"],
    ordre: 3,
    publie: true,
  },
  {
    slug: "joj-dakar-2026",
    titre: "JOJ Dakar 2026",
    categorie: "Projet académique, non officiel",
    // Mention obligatoire : sans lien avec le comité d'organisation
    mention: "Projet académique, non officiel",
    resume:
      "Proposition d'identité visuelle pour les Jeux Olympiques de la Jeunesse Dakar 2026, réalisée dans un cadre académique.",
    contributions: [
      "recherche et benchmark",
      "concept créatif",
      "identité visuelle",
      "mascotte",
      "charte graphique",
      "déclinaisons sur supports imprimés et digitaux",
      "création de contenu",
    ],
    domaines: ["Identité visuelle", "Création de contenu"],
    ordre: 4,
    publie: true,
  },
  {
    slug: "sengaming",
    titre: "SenGaming",
    categorie: "Projet personnel",
    statut: "En conception",
    resume:
      "Projet de plateforme gaming et eSport destinée à l'écosystème des joueurs au Sénégal.",
    contributions: [
      "réflexion sur le concept",
      "définition des fonctionnalités",
      "cahier des charges",
      "conception UX/UI de la plateforme",
      "création de l'identité visuelle",
    ],
    domaines: ["Conception digitale", "UX/UI"],
    ordre: 5,
    publie: true,
  },
]

// Projets visibles sur le site public, dans l'ordre d'affichage
export function projetsPublies(): Projet[] {
  return projets
    .filter((projet) => projet.publie)
    .sort((a, b) => a.ordre - b.ordre)
}

import type { Profil } from "@/types/profil"

/*
  Profil de l'accueil, textes fournis par Fatou (étape 3, 2 décembre 2026).
  PROVISOIRE : ce fichier sera remplacé par la table Supabase `profil`
  (étape 14 de PLAN_CONSTRUCTION.md).
*/
export const profil: Profil = {
  salutation: "Bonjour, moi c'est",
  prenoms: "FATOU BINTOU",
  nom: "SALL",
  expertise_principale: "Communication digitale & community management",
  domaines_secondaires: [
    "Design et communication visuelle",
    "Gestion de projets digitaux",
    "Audiovisuel et création de contenu",
    "Branding et identité visuelle",
    "UX/UI et conception numérique",
    "Motion design",
    "Vibe coding",
  ],
  accroche:
    "Je relie la stratégie, le contenu et la création pour que chaque marque dise la bonne chose, au bon endroit, avec la bonne image.",
  url_cv: "/cv/CV_Fatou_Bintou_Sall.pdf",
}

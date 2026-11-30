/*
  Projet du portfolio. Les noms suivent les futures colonnes de la table
  Supabase `projets` (snake_case, en français, sans accents).
*/
export type Projet = {
  slug: string
  titre: string
  // Expérience professionnelle, Projet personnel ou Projet académique
  categorie: string
  // Avancement du projet (ex. « En cours »), à ne pas confondre avec `publie`
  statut?: string
  role?: string
  resume: string
  contributions: string[]
  domaines: string[]
  // Mention obligatoire à afficher (ex. projet non officiel)
  mention?: string
  // Ordre d'affichage sur le site
  ordre: number
  // Visible sur le site public (false = masqué)
  publie: boolean
}

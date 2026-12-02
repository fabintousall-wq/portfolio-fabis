/*
  Profil affiché sur l'accueil. Les noms suivent les futures colonnes de
  la table Supabase `profil` (snake_case, en français, sans accents).
*/
export type Profil = {
  // Petite phrase au-dessus du nom (ex. « Bonjour, moi c'est »)
  salutation: string
  prenoms: string
  nom: string
  expertise_principale: string
  // Domaines qui défilent sous l'expertise principale, dans l'ordre d'affichage
  domaines_secondaires: string[]
  accroche: string
  // Chemin du CV en PDF (Supabase Storage à l'étape Supabase)
  url_cv: string
}

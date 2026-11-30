import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

/*
  Titres FABIS (REGLES_DESIGN.md, section 3), en Bricolage Grotesque.
  `niveau` fixe l'apparence ; `as` permet de garder une hiérarchie HTML
  correcte quand l'apparence et le niveau sémantique diffèrent
  (ex. un H2 visuel utilisé comme H3 dans une carte).
*/
const styles = {
  // 40 px → 76 px, graisse 800
  1: "text-titre-1 font-extrabold",
  // 32 px → 48 px, graisse 800
  2: "text-titre-2 font-extrabold",
  // 24 px → 32 px, graisse 600
  3: "text-titre-3 font-semibold",
} as const

type Niveau = keyof typeof styles

type TitreProps = ComponentProps<"h1"> & {
  niveau: Niveau
  as?: "h1" | "h2" | "h3" | "h4" | "p"
}

function Titre({ niveau, as, className, ...props }: TitreProps) {
  const Balise = as ?? (`h${niveau}` as const)
  return (
    <Balise
      // text-balance : répartit les mots pour éviter un mot seul en fin de titre
      className={cn("font-heading text-balance", styles[niveau], className)}
      {...props}
    />
  )
}

export { Titre }
export type { TitreProps }

import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

/*
  Section (REGLES_DESIGN.md, sections 2 et 4).
  - Fond : Crème, Blanc cassé ou Bordeaux.
  - Espacement vertical : 64 px sur mobile, 96 px sur ordinateur.
  Sur fond Bordeaux, le texte passe en Crème et la classe `surface-sombre`
  bascule le contour de focus en Crème (voir globals.css).
*/
const fonds = {
  creme: "bg-creme text-bordeaux",
  "blanc-casse": "bg-blanc-casse text-bordeaux",
  bordeaux: "surface-sombre bg-bordeaux text-creme",
} as const

type FondSection = keyof typeof fonds

type SectionProps = ComponentProps<"section"> & {
  fond?: FondSection
}

function Section({ fond = "creme", className, ...props }: SectionProps) {
  return (
    <section
      data-fond={fond}
      className={cn("py-16 lg:py-24", fonds[fond], className)}
      {...props}
    />
  )
}

export { Section }
export type { FondSection, SectionProps }

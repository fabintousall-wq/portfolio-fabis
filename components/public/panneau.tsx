"use client"

import { useRef, type ReactNode } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { cn } from "@/lib/utils"

/*
  Panneau (DIRECTION_MOUVEMENT.md, section 2 « Chevauchement ») :
  une section aux coins arrondis en haut (36 px) qui remonte de 36 px sur
  la section précédente pour la recouvrir. Pendant qu'il monte, le contenu
  de la section précédente recule légèrement (échelle 0,94, opacité 0,5),
  en suivant exactement le défilement.
  Avec « réduire les animations », le recouvrement reste mais rien ne bouge.
*/
type FondPanneau = "bleu-nuit" | "creme" | "bordeaux"

type PanneauProps = {
  // Ancre utilisée par la navigation (ex. « a-propos »)
  id?: string
  fond: FondPanneau
  className?: string
  children?: ReactNode
}

// Les fonds sombres reçoivent `surface-sombre` : focus visible Crème
const STYLES_FOND: Record<FondPanneau, string> = {
  "bleu-nuit": "surface-sombre bg-bleu-nuit text-creme",
  creme: "bg-creme text-bordeaux",
  bordeaux: "surface-sombre bg-bordeaux text-creme",
}

function Panneau({ id, fond, className, children }: PanneauProps) {
  const panneau = useRef<HTMLElement>(null)
  const reduit = useReduitMouvement()

  useGSAP(
    () => {
      const section = panneau.current
      const precedent = section?.previousElementSibling
      if (reduit || !section || !precedent) return

      // On fait reculer le contenu du panneau précédent, pas son fond :
      // le fond reste en place, sans bord visible pendant l'animation
      const cible =
        precedent.querySelector(":scope > [data-panneau-contenu]") ??
        precedent

      gsap.to(cible, {
        scale: 0.94,
        opacity: 0.5,
        transformOrigin: "50% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom", // le panneau entre par le bas de l'écran
          end: "top 20%", // … jusqu'à ce que son haut atteigne 20 % de l'écran
          scrub: true,
        },
      })
    },
    { dependencies: [reduit], revertOnUpdate: true }
  )

  return (
    <section
      ref={panneau}
      id={id}
      data-fond={fond}
      className={cn(
        // -mt-9 = 36 px : le panneau recouvre le bas de la section précédente.
        // Le premier panneau de la page n'a rien à recouvrir.
        "relative -mt-9 overflow-hidden rounded-t-panneau first:mt-0 first:rounded-t-none",
        STYLES_FOND[fond],
        className
      )}
    >
      <div data-panneau-contenu>{children}</div>
    </section>
  )
}

export { Panneau }
export type { FondPanneau, PanneauProps }

"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

import { enregistrerLenis } from "@/lib/defilement"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"

/*
  Mouvement global du site, monté une seule fois dans app/layout.tsx.
  - Défilement adouci (Lenis), synchronisé avec ScrollTrigger pour que
    les animations liées au défilement suivent exactement la page.
  - Si « réduire les animations » est activé : aucun défilement adouci,
    le défilement natif du navigateur est conservé.
  Ce composant n'affiche rien.
*/
function MouvementGlobal() {
  const reduit = useReduitMouvement()

  useEffect(() => {
    if (reduit) return

    const lenis = new Lenis({ lerp: 0.09 })
    // Rendu disponible pour les liens de navigation (lib/defilement.ts)
    enregistrerLenis(lenis)

    // Chaque déplacement de Lenis met à jour les déclencheurs GSAP
    lenis.on("scroll", ScrollTrigger.update)

    // Lenis avance au rythme du ticker GSAP : une seule boucle d'animation
    const avancer = (temps: number) => lenis.raf(temps * 1000)
    gsap.ticker.add(avancer)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(avancer)
      gsap.ticker.lagSmoothing(500, 33)
      enregistrerLenis(null)
      lenis.destroy()
    }
  }, [reduit])

  return null
}

export { MouvementGlobal }

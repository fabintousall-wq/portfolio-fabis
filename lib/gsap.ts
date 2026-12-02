"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

/*
  Point d'entrée unique de GSAP. Les plugins sont enregistrés ici, au
  chargement du module, et non dans un effet : les effets des composants
  enfants (titres, panneaux) s'exécutent AVANT celui du composant parent
  MouvementGlobal, ScrollTrigger doit donc être prêt dès l'import.
*/
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export { gsap, ScrollTrigger, useGSAP }

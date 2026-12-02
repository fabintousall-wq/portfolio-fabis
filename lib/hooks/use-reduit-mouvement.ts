"use client"

import { useSyncExternalStore } from "react"

/*
  Indique si le visiteur a activé « réduire les animations » dans son
  système (REGLES_DESIGN.md, section 7). La valeur se met à jour en direct
  si la préférence change pendant la visite.
  Côté serveur, on renvoie `false` ; la vraie valeur est lue dès
  l'hydratation, avant que les animations ne démarrent.
*/
const REQUETE = "(prefers-reduced-motion: reduce)"

function sAbonner(rappel: () => void) {
  const media = window.matchMedia(REQUETE)
  media.addEventListener("change", rappel)
  return () => media.removeEventListener("change", rappel)
}

function useReduitMouvement(): boolean {
  return useSyncExternalStore(
    sAbonner,
    () => window.matchMedia(REQUETE).matches,
    () => false
  )
}

export { useReduitMouvement }

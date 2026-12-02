"use client"

import { useCallback, useSyncExternalStore } from "react"

/*
  Suit une requête média CSS (ex. « (pointer: fine) ») et se met à jour
  en direct si elle change pendant la visite.
  Côté serveur, renvoie `false` ; la vraie valeur est lue à l'hydratation.
*/
function useRequeteMedia(requete: string): boolean {
  const sAbonner = useCallback(
    (rappel: () => void) => {
      const media = window.matchMedia(requete)
      media.addEventListener("change", rappel)
      return () => media.removeEventListener("change", rappel)
    },
    [requete]
  )

  return useSyncExternalStore(
    sAbonner,
    () => window.matchMedia(requete).matches,
    () => false
  )
}

export { useRequeteMedia }

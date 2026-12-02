"use client"

import { useRequeteMedia } from "@/lib/hooks/use-requete-media"

/*
  Vrai si le visiteur utilise un pointeur précis (souris, pavé tactile).
  Faux sur les écrans tactiles : pas de curseur fleur ni d'effet magnétique.
*/
function useSourisFine(): boolean {
  return useRequeteMedia("(pointer: fine)")
}

export { useSourisFine }

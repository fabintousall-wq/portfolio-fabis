"use client"

import { useRequeteMedia } from "@/lib/hooks/use-requete-media"

/*
  Indique si le visiteur a activé « réduire les animations » dans son
  système (REGLES_DESIGN.md, section 7). La valeur se met à jour en direct
  si la préférence change pendant la visite.
*/
function useReduitMouvement(): boolean {
  return useRequeteMedia("(prefers-reduced-motion: reduce)")
}

export { useReduitMouvement }

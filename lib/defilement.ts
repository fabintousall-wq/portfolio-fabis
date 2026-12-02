"use client"

import type Lenis from "lenis"

/*
  Défilement vers une section, partagé par l'entête et les boutons.
  - Si le défilement adouci (Lenis) est actif, on l'utilise pour un trajet doux.
  - Sinon (« réduire les animations »), saut direct, sans animation.
  Après le trajet, le focus clavier est placé sur la section visée, comme
  avec un lien d'ancre classique : la touche Tab repart de là.
*/
let lenisActif: Lenis | null = null

function enregistrerLenis(instance: Lenis | null) {
  lenisActif = instance
}

function lenisCourant() {
  return lenisActif
}

function placerFocus(cible: HTMLElement) {
  if (!cible.hasAttribute("tabindex")) cible.setAttribute("tabindex", "-1")
  cible.focus({ preventScroll: true })
}

// `ancre` : « #contact » ou « contact ». Renvoie false si la section n'existe pas.
function defilerVers(ancre: string): boolean {
  const id = ancre.replace(/^#/, "")
  const cible = document.getElementById(id)
  if (!cible) return false

  if (lenisActif) {
    lenisActif.scrollTo(cible, {
      duration: 1.2,
      onComplete: () => placerFocus(cible),
    })
  } else {
    cible.scrollIntoView()
    placerFocus(cible)
  }
  // L'adresse reflète la section, sans ajouter d'entrée à l'historique
  history.replaceState(null, "", `#${id}`)
  return true
}

export { defilerVers, enregistrerLenis, lenisCourant }

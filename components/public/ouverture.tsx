"use client"

import { useRef } from "react"

import { LogoFabis } from "@/components/marque/logo-fabis"
import { gsap, useGSAP } from "@/lib/gsap"
import { ouvertureEnCours, signalerLevee, terminerOuverture } from "@/lib/ouverture"

/*
  Ouverture (maquette docs/maquette/prototype-v3.html, #ouverture ;
  DIRECTION_MOUVEMENT.md, section 5.0) : écran Bleu nuit où les pétales
  de la fleur arrivent de partout, la fleur se pose, les lettres du logo
  montent, puis l'écran se lève vers le haut.
  - Une seule fois par visite, jamais avec « réduire les animations »
    (décidé avant l'affichage, voir lib/ouverture.ts).
  - Bouton « Passer » pour aller directement au site.
  - z-[90] : au-dessus de l'entête et du menu, sous le curseur fleur.
*/
function Ouverture() {
  const ecran = useRef<HTMLDivElement>(null)
  const chronologie = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    () => {
      if (!ecran.current || !ouvertureEnCours()) return

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      chronologie.current = tl

      tl.from("[data-logo='fleur'] > path", {
        x: () => gsap.utils.random(-400, 400),
        y: () => gsap.utils.random(-260, 260),
        rotation: () => gsap.utils.random(-180, 180),
        opacity: 0,
        duration: 1,
        stagger: 0.06,
      })
        // La fleur se pose sur le I (point de rotation : centre de la fleur)
        .from(
          "[data-logo='fleur']",
          { rotation: -120, scale: 2.2, svgOrigin: "899 130", duration: 0.7, ease: "back.out(1.6)" },
          "-=0.35"
        )
        .from(
          "[data-logo='lettres'] > *",
          { yPercent: 120, opacity: 0, duration: 0.55, stagger: 0.05 },
          "-=0.3"
        )
        // L'écran se lève : le Hero commence son entrée au même moment
        .add(signalerLevee, "+=0.25")
        .to(ecran.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.9,
          ease: "expo.inOut",
        }, "<")
        .add(terminerOuverture)
    },
    { scope: ecran }
  )

  function passer() {
    chronologie.current?.progress(1)
    // Par sécurité, si la chronologie n'a pas pu démarrer
    terminerOuverture()
  }

  return (
    <div
      ref={ecran}
      // Masqué par défaut ; affiché seulement si <html data-ouverture>
      className="fixed inset-0 z-[90] hidden place-items-center bg-bleu-nuit text-creme [html[data-ouverture]_&]:grid"
    >
      <LogoFabis titre="" className="w-[min(60vw,520px)] overflow-visible" />
      <button
        type="button"
        onClick={passer}
        className="surface-sombre absolute right-5 bottom-5 inline-flex min-h-12 items-center rounded-[4px] px-4 font-medium underline-offset-4 hover:underline lg:right-12"
      >
        Passer l&apos;animation
      </button>
    </div>
  )
}

export { Ouverture }

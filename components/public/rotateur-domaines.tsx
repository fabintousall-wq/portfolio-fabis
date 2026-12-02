"use client"

import { useEffect, useRef, useState } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { cn } from "@/lib/utils"

/*
  Rotateur des domaines secondaires (maquette : .rotateur) : un cadre en
  verre dépoli où les domaines défilent un par un, toutes les 2,6 s.
  Les lettres sortent vers le haut, puis le domaine suivant entre par le bas.
  - Le défilement se met en pause au survol et quand l'onglet est caché.
  - Lecteurs d'écran : la liste complète est lue une fois (texte masqué),
    le rotateur visuel est ignoré (aria-hidden) ; aria-live désactivé.
  - « Réduire les animations » : aucun défilement, tous les domaines
    sont affichés à la suite, séparés par « · ».
*/
const INTERVALLE = 2600

type RotateurDomainesProps = {
  domaines: string[]
  className?: string
}

function RotateurDomaines({ domaines, className }: RotateurDomainesProps) {
  const reduit = useReduitMouvement()
  const mot = useRef<HTMLSpanElement>(null)
  const [index, setIndex] = useState(0)
  const enPause = useRef(false)
  const premierAffichage = useRef(true)

  // Toutes les 2,6 s : les lettres sortent vers le haut, puis on change de domaine
  useEffect(() => {
    if (reduit || domaines.length < 2) return
    const minuterie = window.setInterval(() => {
      if (enPause.current || document.hidden || !mot.current) return
      gsap.to(mot.current.querySelectorAll("[data-lettre]"), {
        yPercent: -120,
        opacity: 0,
        duration: 0.3,
        stagger: 0.012,
        ease: "power2.in",
        onComplete: () => setIndex((i) => (i + 1) % domaines.length),
      })
    }, INTERVALLE)
    return () => window.clearInterval(minuterie)
  }, [reduit, domaines.length])

  // Le nouveau domaine entre par le bas (pas au tout premier affichage)
  useGSAP(
    () => {
      if (premierAffichage.current) {
        premierAffichage.current = false
        return
      }
      if (reduit || !mot.current) return
      gsap.from(mot.current.querySelectorAll("[data-lettre]"), {
        yPercent: 120,
        opacity: 0,
        duration: 0.5,
        stagger: 0.018,
        ease: "expo.out",
      })
    },
    { dependencies: [index, reduit] }
  )

  const domaine = domaines[index] ?? ""

  return (
    <div
      aria-live="off"
      onPointerEnter={() => (enPause.current = true)}
      onPointerLeave={() => (enPause.current = false)}
      className={cn(
        "flex min-h-12 items-center gap-2.5 overflow-hidden rounded-2xl border border-creme/20 bg-bleu-nuit/55 px-4 text-creme backdrop-blur-md",
        className
      )}
    >
      <span aria-hidden="true" className="font-heading text-lg font-extrabold opacity-70">
        +
      </span>

      {/* Liste complète pour les lecteurs d'écran */}
      <span className="sr-only">Autres domaines : {domaines.join(", ")}.</span>

      {reduit ? (
        <span aria-hidden="true" className="py-3 text-petit font-medium">
          {domaines.join(" · ")}
        </span>
      ) : (
        <span
          ref={mot}
          aria-hidden="true"
          // key : chaque domaine repart de lettres neuves (styles GSAP effacés)
          key={index}
          className="min-w-0 flex-1 whitespace-nowrap text-petit font-medium sm:text-courant"
        >
          {Array.from(domaine).map((lettre, i) =>
            lettre === " " ? (
              " "
            ) : (
              <span key={i} data-lettre className="inline-block">
                {lettre}
              </span>
            )
          )}
        </span>
      )}
    </div>
  )
}

export { RotateurDomaines }

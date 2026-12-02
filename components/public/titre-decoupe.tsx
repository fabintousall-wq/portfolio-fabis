"use client"

import { Fragment, useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { cn } from "@/lib/utils"

/*
  Titre découpé (DIRECTION_MOUVEMENT.md, section 4) : les lettres montent
  une à une depuis un masque quand le titre entre à l'écran.
  - Les lettres sont regroupées par mot, et chaque mot est insécable :
    un mot ne se coupe jamais en deux, même sur mobile.
  - Lecteurs d'écran : le titre complet est donné par aria-label, les
    lettres sont masquées (aria-hidden) pour ne pas être épelées.
  - Avec « réduire les animations », le titre s'affiche normalement.
*/
type TitreDecoupeProps = {
  texte: string
  as?: "h1" | "h2" | "h3"
  // Ex. « relief-clair » ou « relief-fonce » (app/globals.css)
  className?: string
}

function TitreDecoupe({ texte, as: Balise = "h2", className }: TitreDecoupeProps) {
  const titre = useRef<HTMLHeadingElement>(null)
  const reduit = useReduitMouvement()
  const mots = texte.trim().split(/\s+/)

  useGSAP(
    () => {
      if (reduit || !titre.current) return

      gsap.from(titre.current.querySelectorAll("[data-lettre]"), {
        yPercent: 120,
        rotation: 6,
        duration: 1,
        stagger: 0.025,
        ease: "expo.out",
        scrollTrigger: {
          trigger: titre.current,
          start: "top 85%", // quand le haut du titre passe à 85 % de l'écran
        },
      })
    },
    { scope: titre, dependencies: [reduit], revertOnUpdate: true }
  )

  return (
    <Balise
      ref={titre}
      aria-label={texte}
      className={cn("text-titre-affiche font-extrabold", className)}
    >
      {mots.map((mot, index) => (
        <Fragment key={index}>
          {/*
            Masque du mot : il cache les lettres placées sous la ligne.
            Il déborde un peu à gauche, à droite et en bas pour ne pas
            couper le relief (ombre de 6 px) ni les accents.
          */}
          <span
            aria-hidden="true"
            className="inline-block whitespace-nowrap [clip-path:inset(-0.5em_-0.15em_-0.1em_-0.15em)]"
          >
            {Array.from(mot).map((lettre, i) => (
              <span key={i} data-lettre className="inline-block">
                {lettre}
              </span>
            ))}
          </span>
          {index < mots.length - 1 && " "}
        </Fragment>
      ))}
    </Balise>
  )
}

export { TitreDecoupe }
export type { TitreDecoupeProps }

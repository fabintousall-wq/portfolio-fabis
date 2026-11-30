"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

/*
  Apparition douce au défilement (REGLES_DESIGN.md, section 7) :
  fondu et glissement de 8 px en 350 ms quand le bloc entre à l'écran.

  Le contenu n'est jamais caché par défaut : il ne l'est que si JavaScript
  a vérifié que le bloc est encore hors de l'écran. Ainsi, sans JavaScript,
  en arrivant directement sur une ancre ou avec « réduire les animations »,
  le texte s'affiche normalement, sans animation.
*/
type Etat = "affiche" | "en-attente" | "apparu"

function Apparition({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [etat, setEtat] = useState<Etat>("affiche")

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Déjà visible au chargement : on n'anime pas
    if (element.getBoundingClientRect().top < window.innerHeight) return

    setEtat("en-attente")
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setEtat("apparu")
          observateur.disconnect()
        }
      },
      // Dès que le haut du bloc dépasse le bas de l'écran de 10 %,
      // même si le bloc est très haut (mobile)
      { rootMargin: "0px 0px -10% 0px" }
    )
    observateur.observe(element)
    return () => observateur.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        // Tailwind 4 déplace avec la propriété `translate` (et non `transform`)
        "transition-[opacity,translate] duration-[350ms] ease-out motion-reduce:transition-none",
        etat === "en-attente" && "translate-y-2 opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}

export { Apparition }

"use client"

import { useRef, type MouseEvent, type ReactNode } from "react"
import Link from "next/link"

import { FleurFabis } from "@/components/marque/fleur-fabis"
import { defilerVers } from "@/lib/defilement"
import { gsap, useGSAP } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { useSourisFine } from "@/lib/hooks/use-souris-fine"
import { cn } from "@/lib/utils"

/*
  Bouton fleur (maquette docs/maquette/prototype-v3.html, .btn-fleur) :
  une pilule avec un texte et un rond qui contient la fleur FABIS qui tourne.
  - Survol et focus clavier : le fond Rose bordeaux monte depuis le bas,
    le texte passe en Crème, la fleur tourne plus vite.
  - Effet magnétique léger, seulement avec une souris et sans
    « réduire les animations ».
  - Lien (href) ou bouton (type submit / button).
  - Un lien d'ancre (« #contact ») fait défiler en douceur jusqu'à la section.
*/
type FondBouton = "clair" | "fonce"

type BoutonFleurCommun = {
  children: ReactNode
  // Fond SUR LEQUEL le bouton est posé : « fonce » = pilule Crème, « clair » = pilule Bordeaux
  fond?: FondBouton
  className?: string
}

type BoutonFleurLien = BoutonFleurCommun & {
  href: string
  onClick?: (evenement: MouseEvent<HTMLAnchorElement>) => void
}

type BoutonFleurBouton = BoutonFleurCommun & {
  href?: undefined
  type?: "submit" | "button"
  disabled?: boolean
  onClick?: (evenement: MouseEvent<HTMLButtonElement>) => void
}

type BoutonFleurProps = BoutonFleurLien | BoutonFleurBouton

const STYLES_PILULE: Record<FondBouton, string> = {
  fonce: "bg-creme text-bordeaux",
  clair: "bg-bordeaux text-creme",
}

// Le rond : Rose bordeaux sur pilule Crème, Crème sur pilule Bordeaux
// (jamais de Rose bordeaux sur Bordeaux). Au survol, il passe en Crème.
const STYLES_ROND: Record<FondBouton, string> = {
  fonce: "bg-rose-bordeaux text-creme",
  clair: "bg-creme text-rose-bordeaux",
}

const CLASSES_PILULE = cn(
  "group/fleur relative isolate inline-flex min-h-12 items-center gap-3 overflow-hidden whitespace-nowrap rounded-full py-1.5 pr-1.5 pl-6 font-medium",
  "transition-[color] duration-[400ms] ease-out hover:text-creme focus-visible:text-creme",
  // Fond Rose bordeaux qui monte depuis le bas au survol et au focus
  "before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-[inherit] before:bg-rose-bordeaux before:transition-transform before:duration-[400ms] before:ease-out",
  "hover:before:translate-y-0 focus-visible:before:translate-y-0",
  "disabled:cursor-not-allowed disabled:opacity-40"
)

const CLASSES_ROND =
  "grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-[400ms] ease-out group-hover/fleur:bg-creme group-hover/fleur:text-rose-bordeaux group-focus-visible/fleur:bg-creme group-focus-visible/fleur:text-rose-bordeaux"

function BoutonFleur(props: BoutonFleurProps) {
  const { children, fond = "fonce", className } = props
  const element = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  const souris = useSourisFine()
  const reduit = useReduitMouvement()

  // Effet magnétique : le bouton suit légèrement le curseur, puis revient
  useGSAP(
    () => {
      const cible = element.current
      if (!cible || !souris || reduit) return

      const versX = gsap.quickTo(cible, "x", { duration: 0.3, ease: "power3" })
      const versY = gsap.quickTo(cible, "y", { duration: 0.3, ease: "power3" })

      const suivre = (e: PointerEvent) => {
        const zone = cible.getBoundingClientRect()
        versX((e.clientX - zone.left - zone.width / 2) * 0.25)
        versY((e.clientY - zone.top - zone.height / 2) * 0.35)
      }
      const revenir = () => {
        gsap.to(cible, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" })
      }

      cible.addEventListener("pointermove", suivre)
      cible.addEventListener("pointerleave", revenir)
      return () => {
        cible.removeEventListener("pointermove", suivre)
        cible.removeEventListener("pointerleave", revenir)
      }
    },
    { dependencies: [souris, reduit], revertOnUpdate: true }
  )

  const contenu = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className={cn(CLASSES_ROND, STYLES_ROND[fond])}>
        <FleurFabis
          tourne
          className="size-5 group-hover/fleur:[animation-duration:2s] group-focus-visible/fleur:[animation-duration:2s]"
        />
      </span>
    </>
  )
  const classes = cn(CLASSES_PILULE, STYLES_PILULE[fond], className)

  if (props.href !== undefined) {
    const { href, onClick } = props

    const auClic = (evenement: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(evenement)
      // Ancre interne : défilement doux au lieu du saut du navigateur
      if (!evenement.defaultPrevented && href.startsWith("#") && defilerVers(href)) {
        evenement.preventDefault()
      }
    }

    // Page interne du site : navigation Next.js
    if (href.startsWith("/")) {
      return (
        <Link ref={element} href={href} onClick={auClic} className={classes}>
          {contenu}
        </Link>
      )
    }
    return (
      <a ref={element} href={href} onClick={auClic} className={classes}>
        {contenu}
      </a>
    )
  }

  const { type = "button", disabled, onClick } = props
  return (
    <button
      ref={element}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {contenu}
    </button>
  )
}

export { BoutonFleur }
export type { BoutonFleurProps, FondBouton }

"use client"

import { useEffect, useRef, useState } from "react"

import { FleurFabis } from "@/components/marque/fleur-fabis"
import { gsap } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { useSourisFine } from "@/lib/hooks/use-souris-fine"
import { cn } from "@/lib/utils"

/*
  Curseur fleur (maquette docs/maquette/prototype-v3.html : #curseur, .trace ;
  DIRECTION_MOUVEMENT.md, section 8), monté une seule fois dans le layout.
  - Petite fleur FABIS Crème qui suit la souris, halo doux et courte
    traînée lumineuse (6 points qui s'estompent).
  - Tourne en continu ; plus vite, avec un halo plus grand, au survol d'un
    lien, d'un bouton ou d'une carte.
  - Rose bordeaux au-dessus d'un panneau Crème.
  - N'existe qu'avec une souris (pointer: fine) et sans « réduire les
    animations » : sinon, le curseur normal du système reste.
  Le halo est un rond Crème transparent et flouté : aucun dégradé
  (REGLES_DESIGN.md, section 11).
*/

// Éléments qui déclenchent l'état « survol »
const SELECTEUR_SURVOL = "a, button, [role='button'], label, [data-curseur-survol]"
const NOMBRE_TRACES = 6

function CurseurFleur() {
  const souris = useSourisFine()
  const reduit = useReduitMouvement()
  if (!souris || reduit) return null
  return <CurseurActif />
}

function CurseurActif() {
  const curseur = useRef<HTMLDivElement>(null)
  const traces = useRef<(HTMLSpanElement | null)[]>([])
  const [visible, setVisible] = useState(false)
  const [survol, setSurvol] = useState(false)
  const [surClair, setSurClair] = useState(false)

  useEffect(() => {
    const fleur = curseur.current
    if (!fleur) return

    // Masque le curseur du système tant que la fleur est active
    document.documentElement.classList.add("curseur-fleur")

    const versX = gsap.quickTo(fleur, "x", { duration: 0.18, ease: "power3" })
    const versY = gsap.quickTo(fleur, "y", { duration: 0.18, ease: "power3" })

    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const points = Array.from({ length: NOMBRE_TRACES }, () => ({ ...position }))
    // Intensité de la traînée : 1 quand la souris bouge, puis s'estompe
    let mouvement = 0

    const bouger = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      position.x = e.clientX
      position.y = e.clientY
      versX(e.clientX)
      versY(e.clientY)
      mouvement = 1
      setVisible(true)

      const sous = document.elementFromPoint(e.clientX, e.clientY)
      setSurvol(Boolean(sous?.closest(SELECTEUR_SURVOL)))
      // Panneau sous la souris (l'entête n'a pas de fond propre : on regarde dessous)
      const fond = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((el) => el.closest("[data-fond]"))
        ?.closest("[data-fond]")
        ?.getAttribute("data-fond")
      setSurClair(fond === "creme")
    }

    // La souris quitte la fenêtre : la fleur disparaît
    const sortir = () => setVisible(false)

    // Traînée : chaque point rejoint le précédent, de plus en plus petit et pâle
    const animerTraces = () => {
      let cibleX = position.x
      let cibleY = position.y
      mouvement *= 0.92
      points.forEach((point, i) => {
        point.x += (cibleX - point.x) * 0.35
        point.y += (cibleY - point.y) * 0.35
        cibleX = point.x
        cibleY = point.y
        const trace = traces.current[i]
        if (trace) {
          trace.style.transform = `translate(${point.x}px, ${point.y}px) scale(${1 - i * 0.13})`
          trace.style.opacity = String((0.28 - i * 0.04) * mouvement)
        }
      })
    }

    window.addEventListener("pointermove", bouger, { passive: true })
    document.documentElement.addEventListener("pointerleave", sortir)
    gsap.ticker.add(animerTraces)

    return () => {
      document.documentElement.classList.remove("curseur-fleur")
      window.removeEventListener("pointermove", bouger)
      document.documentElement.removeEventListener("pointerleave", sortir)
      gsap.ticker.remove(animerTraces)
      gsap.killTweensOf(fleur)
    }
  }, [])

  return (
    <div aria-hidden="true" className={cn(!visible && "opacity-0")}>
      {Array.from({ length: NOMBRE_TRACES }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            traces.current[i] = el
          }}
          className={cn(
            "pointer-events-none fixed top-0 left-0 z-[95] -m-[5px] size-2.5 rounded-full opacity-0",
            surClair ? "bg-rose-bordeaux" : "bg-creme"
          )}
        />
      ))}

      <div
        ref={curseur}
        className="pointer-events-none fixed top-0 left-0 z-[96] -m-[13px] size-[26px]"
      >
        {/* Halo : rond flouté, plus grand au survol */}
        <span
          className={cn(
            "absolute -inset-3.5 rounded-full blur-md transition-transform duration-300 ease-out",
            surClair ? "bg-rose-bordeaux/20" : "bg-creme/30",
            survol && "scale-[1.9]"
          )}
        />
        <FleurFabis
          tourne
          className={cn(
            "absolute inset-0 size-full transition-colors duration-300",
            survol ? "[animation-duration:1.6s]" : "[animation-duration:6s]",
            surClair ? "text-rose-bordeaux" : "text-creme"
          )}
        />
      </div>
    </div>
  )
}

export { CurseurFleur }

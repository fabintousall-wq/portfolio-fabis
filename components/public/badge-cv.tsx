import { useId } from "react"
import { ArrowDownToLine } from "lucide-react"

import { cn } from "@/lib/utils"

/*
  Badge CV (maquette : .badge-cv) : un rond Rose bordeaux avec une flèche
  de téléchargement, entouré d'un texte circulaire qui tourne lentement.
  - Lien réel vers le PDF, nom accessible « Télécharger mon CV (PDF) ».
  - Au survol et au focus : le rond grandit et passe en Crème, l'anneau
    tourne plus vite. Rotation coupée si « réduire les animations ».
  - Posé sur fond sombre : texte de l'anneau en Crème.
*/
const TEXTE_ANNEAU = "Télécharger mon CV · Découvrir mon parcours · "
// Cercle du texte : rayon 52 dans un carré de 132 → circonférence ≈ 326,7
const CIRCONFERENCE = 2 * Math.PI * 52

type BadgeCvProps = {
  href: string
  className?: string
}

function BadgeCv({ href, className }: BadgeCvProps) {
  const idCercle = useId()

  return (
    <a
      href={href}
      download
      aria-label="Télécharger mon CV (PDF)"
      className={cn(
        "group/cv relative grid size-[100px] shrink-0 place-items-center rounded-full min-[861px]:size-[132px]",
        className
      )}
    >
      {/* Anneau de texte qui tourne */}
      <svg
        viewBox="0 0 132 132"
        aria-hidden="true"
        className="absolute inset-0 size-full animate-tourne [animation-duration:16s] group-hover/cv:[animation-duration:5s] group-focus-visible/cv:[animation-duration:5s] motion-reduce:animate-none"
      >
        <defs>
          <path
            id={idCercle}
            d="M66,66 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-sans text-[10px] font-medium uppercase"
        >
          {/* L'espacement est ajusté pour que le texte fasse exactement un tour */}
          <textPath href={`#${idCercle}`} textLength={CIRCONFERENCE} lengthAdjust="spacing">
            {TEXTE_ANNEAU}
          </textPath>
        </text>
      </svg>

      {/* Rond central avec la flèche de téléchargement */}
      <span
        aria-hidden="true"
        className="grid size-[54px] place-items-center rounded-full bg-rose-bordeaux text-creme transition-[scale,background-color,color] duration-500 ease-out group-hover/cv:scale-[1.12] group-hover/cv:bg-creme group-hover/cv:text-rose-bordeaux group-focus-visible/cv:scale-[1.12] group-focus-visible/cv:bg-creme group-focus-visible/cv:text-rose-bordeaux min-[861px]:size-[70px]"
      >
        <ArrowDownToLine className="size-6 transition-transform duration-500 group-hover/cv:translate-y-0.5" />
      </span>
    </a>
  )
}

export { BadgeCv }

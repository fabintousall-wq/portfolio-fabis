import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Titre } from "@/components/ui/titre"
import { cn } from "@/lib/utils"

/*
  Carte de projet (REGLES_DESIGN.md, sections 5 et 6) :
  visuel 4:3 en premier, puis titre, description courte, technologies et liens.
  Coins arrondis de 6 px, pas d'ombre. Au survol, l'image s'agrandit
  légèrement dans son cadre (désactivé si « réduire les animations »).
*/
type CarteProjetProps = {
  titre: string
  description: string
  technologies: string[]
  // Visuel du projet ; le texte alternatif est obligatoire
  image?: { src: string; alt: string }
  lienDemo?: string
  lienCode?: string
  // À activer quand la carte est posée sur une section Bordeaux
  inverse?: boolean
  className?: string
}

function CarteProjet({
  titre,
  description,
  technologies,
  image,
  lienDemo,
  lienCode,
  inverse = false,
  className,
}: CarteProjetProps) {
  return (
    <article className={cn("group flex flex-col gap-4", className)}>
      {/* Cadre 4:3 : overflow-hidden garde l'agrandissement à l'intérieur */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-blanc-casse">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[250ms] ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
          />
        ) : (
          // Emplacement provisoire tant qu'aucun visuel n'est fourni
          <div
            role="img"
            aria-label={`Visuel à venir pour ${titre}`}
            className="flex h-full items-center justify-center text-petit font-medium text-bordeaux transition-transform duration-[250ms] ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
          >
            Visuel à venir
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Titre niveau={3} as="h3">
          {titre}
        </Titre>
        <p className="max-w-[70ch]">{description}</p>
      </div>

      {technologies.length > 0 && (
        <ul
          aria-label="Technologies utilisées"
          className="flex flex-wrap gap-x-4 text-petit font-medium uppercase"
        >
          {technologies.map((techno) => (
            <li key={techno}>{techno}</li>
          ))}
        </ul>
      )}

      {(lienDemo || lienCode) && (
        <div className="flex flex-wrap gap-x-6">
          {lienDemo && (
            <a
              href={lienDemo}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "texte", inverse })}
            >
              Voir le projet
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          )}
          {lienCode && (
            <a
              href={lienCode}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "texte", inverse })}
            >
              Voir le code
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export { CarteProjet }
export type { CarteProjetProps }

import Image from "next/image"
import { ArrowUpRight, Mail } from "lucide-react"

import { Conteneur } from "@/components/public/conteneur"
import { buttonVariants } from "@/components/ui/button"

/*
  Pied de page (REGLES_DESIGN.md, section 5) : fond Bordeaux, logo Crème,
  liens de contact et réseaux en Crème souligné (jamais en Rose bordeaux),
  mention © FABIS.
  Provisoire : l'e-mail et le lien LinkedIn sont écrits ici en attendant
  l'Admin (tables `profil` et `liens_sociaux`).
*/

const EMAIL = "faabintou.sall@gmail.com"
const LINKEDIN = "https://www.linkedin.com/in/fatou-bintou-sall-561a36385/"

// Le logo fait 959 × 241 unités : on calcule la largeur pour garder ses proportions
const RATIO_LOGO = 959.25 / 241

function PiedDePage() {
  const lien = buttonVariants({ variant: "texte", inverse: true })

  return (
    // surface-sombre : focus visible en Crème (globals.css)
    <footer className="surface-sombre bg-bordeaux py-16 text-creme lg:py-24">
      <Conteneur className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Image
          src="/logo-fabis-creme.svg"
          alt="FABIS"
          width={Math.round(40 * RATIO_LOGO)}
          height={40}
          className="h-8 w-auto lg:h-10"
        />

        <ul aria-label="Contact et réseaux" className="flex flex-col gap-x-8 sm:flex-row">
          <li>
            <a href={`mailto:${EMAIL}`} className={lien}>
              <Mail aria-hidden="true" />
              {EMAIL}
            </a>
          </li>
          <li>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className={lien}
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </li>
        </ul>
      </Conteneur>

      <Conteneur className="mt-8">
        <p className="text-petit">© 2026 FABIS</p>
      </Conteneur>
    </footer>
  )
}

export { PiedDePage }

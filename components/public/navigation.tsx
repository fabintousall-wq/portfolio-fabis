"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"

import { Conteneur } from "@/components/public/conteneur"
import { cn } from "@/lib/utils"

/*
  Navigation du site public (REGLES_DESIGN.md, section 5).
  - Barre fixe en haut, fond Crème, sans ombre, 5 liens maximum.
  - Moins de 1024 px : menu plein écran sur fond Bordeaux.
  Le menu mobile utilise le Dialog de Base UI (déjà fourni avec shadcn/ui) :
  il gère la touche Échap, le blocage du défilement, le focus gardé dans
  le menu et le retour du focus sur le bouton à la fermeture.
*/

const liens = [
  { href: "#a-propos", libelle: "À propos" },
  { href: "#competences", libelle: "Compétences" },
  { href: "#projets", libelle: "Projets" },
  { href: "#parcours", libelle: "Parcours" },
  { href: "#contact", libelle: "Contact" },
] as const

// Le logo fait 959 × 241 unités : on calcule la largeur pour garder ses proportions
const RATIO_LOGO = 959.25 / 241

// Bouton icône de 48 px (zone de toucher confortable)
const boutonIcone =
  "inline-flex size-12 items-center justify-center rounded-[4px] transition-[color] duration-200 ease-out"

function Navigation() {
  const [ouvert, setOuvert] = useState(false)
  // Ancre à rejoindre une fois le menu fermé et le défilement débloqué
  const ancreEnAttente = useRef<string | null>(null)

  function choisirLienMobile(
    evenement: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    evenement.preventDefault()
    ancreEnAttente.current = href
    setOuvert(false)
  }

  function apresChangement(estOuvert: boolean) {
    if (estOuvert || !ancreEnAttente.current) return
    const href = ancreEnAttente.current
    ancreEnAttente.current = null
    document.querySelector(href)?.scrollIntoView()
    history.pushState(null, "", href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-creme text-bordeaux">
      <Conteneur className="flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="inline-flex rounded-[4px]">
          <Image
            src="/logo-fabis-bordeaux.svg"
            alt="FABIS — accueil"
            width={Math.round(32 * RATIO_LOGO)}
            height={32}
            // Chargé tout de suite (visible dès l'arrivée), sans préchargement
            loading="eager"
            className="h-7 w-auto lg:h-8"
          />
        </Link>

        {/* Ordinateur : liens visibles à partir de 1024 px */}
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="inline-flex min-h-12 items-center rounded-[4px] font-medium transition-[color] duration-200 ease-out hover:text-rose-bordeaux"
                >
                  {lien.libelle}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile et tablette : menu plein écran */}
        <Dialog.Root
          open={ouvert}
          onOpenChange={setOuvert}
          onOpenChangeComplete={apresChangement}
        >
          <Dialog.Trigger
            aria-label="Ouvrir le menu"
            className={cn(boutonIcone, "hover:text-rose-bordeaux lg:hidden")}
          >
            <Menu aria-hidden="true" className="size-6" />
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Popup
              className={cn(
                // surface-sombre : focus visible en Crème (globals.css)
                "surface-sombre fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bordeaux text-creme lg:hidden",
                // Fondu de 200 ms, supprimé si « réduire les animations »
                "transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
              )}
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>

              <Conteneur className="flex h-16 shrink-0 items-center justify-between">
                <Image
                  src="/logo-fabis-creme.svg"
                  alt="FABIS"
                  width={Math.round(28 * RATIO_LOGO)}
                  height={28}
                  className="h-7 w-auto"
                />
                <Dialog.Close
                  aria-label="Fermer le menu"
                  className={cn(boutonIcone, "hover:text-blanc-casse")}
                >
                  <X aria-hidden="true" className="size-6" />
                </Dialog.Close>
              </Conteneur>

              <Conteneur className="flex flex-1 flex-col justify-center py-16">
                <nav aria-label="Navigation principale">
                  <ul className="flex flex-col gap-4">
                    {liens.map((lien) => (
                      <li key={lien.href}>
                        <a
                          href={lien.href}
                          onClick={(e) => choisirLienMobile(e, lien.href)}
                          className="inline-flex rounded-[4px] font-heading text-titre-2 font-extrabold underline-offset-8 transition-[color] duration-200 ease-out hover:text-blanc-casse hover:underline"
                        >
                          {lien.libelle}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </Conteneur>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </Conteneur>
    </header>
  )
}

export { Navigation }

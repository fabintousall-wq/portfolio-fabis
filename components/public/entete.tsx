"use client"

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"

import { LogoFabis } from "@/components/marque/logo-fabis"
import { BoutonFleur } from "@/components/public/bouton-fleur"
import { defilerVers, lenisCourant } from "@/lib/defilement"
import { ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/*
  Entête fixe (maquette docs/maquette/prototype-v3.html : header, .menu,
  .pastille, #progression ; DIRECTION_MOUVEMENT.md, section 8).
  - Ordinateur (861 px et plus) : logo, menu en pilule avec une pastille
    Rose bordeaux sous le lien de la section visible, bouton « Me contacter ».
  - Se cache quand on descend, réapparaît quand on remonte (et dès qu'il
    reçoit le focus clavier).
  - Couleurs inversées au-dessus d'un panneau Crème.
  - Fine barre de progression Rose bordeaux en haut de l'écran.
  - Moins de 861 px : logo + bouton « Menu » qui ouvre un panneau plein
    écran Bleu nuit (Dialog de Base UI : Échap, focus piégé dans le
    panneau, défilement de la page bloqué, aria-expanded sur le bouton).
*/
const LIENS = [
  { id: "accueil", libelle: "Accueil" },
  { id: "apropos", libelle: "À propos" },
  { id: "competences", libelle: "Expertises" },
  { id: "projets", libelle: "Projets" },
  { id: "parcours", libelle: "Parcours" },
  { id: "contact", libelle: "Contact" },
] as const

type IdLien = (typeof LIENS)[number]["id"]

// Sections sans lien propre, rattachées à un lien du menu (étapes suivantes)
const RATTACHEMENTS: Record<string, IdLien> = {
  galerie: "accueil",
  demarche: "competences",
  outils: "competences",
}

const EMAIL = "faabintou.sall@gmail.com"

// L'entête reste visible tant qu'on n'a pas dépassé cette hauteur (px)
const SEUIL_MASQUAGE = 140

function idDuMenu(id: string | undefined): IdLien | null {
  if (!id) return null
  if (LIENS.some((lien) => lien.id === id)) return id as IdLien
  return RATTACHEMENTS[id] ?? null
}

function Entete() {
  const entete = useRef<HTMLElement>(null)
  const progression = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLElement>(null)
  const liens = useRef<Partial<Record<IdLien, HTMLAnchorElement | null>>>({})

  const [actif, setActif] = useState<IdLien | null>(null)
  const [cache, setCache] = useState(false)
  const [surClair, setSurClair] = useState(false)
  const [pastille, setPastille] = useState<{ x: number; largeur: number } | null>(null)

  const [menuOuvert, setMenuOuvert] = useState(false)
  // Section à rejoindre une fois le menu mobile fermé
  const ancreEnAttente = useRef<string | null>(null)

  // Lecture de la page à chaque défilement : section visible, fond sous
  // l'entête, sens du défilement et progression
  useGSAP(() => {
    const barre = entete.current
    if (!barre) return

    const analyser = (sens: number, position: number, avancement: number) => {
      if (progression.current) {
        progression.current.style.transform = `scaleX(${avancement})`
      }

      // Section au milieu de l'écran → lien actif
      const auCentre = document.elementFromPoint(
        window.innerWidth / 2,
        window.innerHeight / 2
      )
      const section = auCentre?.closest<HTMLElement>("section[id]")
      const id = idDuMenu(section?.id)
      if (id) setActif(id)

      // Panneau situé sous l'entête (on ignore l'entête lui-même)
      const yEntete = barre.offsetHeight / 2
      const sous = document
        .elementsFromPoint(window.innerWidth / 2, yEntete)
        .find((el) => !barre.contains(el) && el.closest("[data-fond]"))
      setSurClair(sous?.closest("[data-fond]")?.getAttribute("data-fond") === "creme")

      // Descente → caché ; remontée ou haut de page → visible
      if (position < SEUIL_MASQUAGE) setCache(false)
      else if (sens === 1) setCache(true)
      else if (sens === -1) setCache(false)
    }

    const suivi = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (st) => analyser(st.direction, st.scroll(), st.progress),
      onRefresh: (st) => analyser(0, st.scroll(), st.progress),
    })
    analyser(0, suivi.scroll(), suivi.progress)
  })

  // Pastille : placée sous le lien actif, recalculée si la largeur change
  // (chargement des polices, redimensionnement)
  useLayoutEffect(() => {
    const placer = () => {
      const lien = actif ? liens.current[actif] : null
      setPastille(lien ? { x: lien.offsetLeft, largeur: lien.offsetWidth } : null)
    }
    placer()
    const observateur = new ResizeObserver(placer)
    if (menu.current) observateur.observe(menu.current)
    return () => observateur.disconnect()
  }, [actif])

  function allerA(evenement: MouseEvent<HTMLAnchorElement>, id: string) {
    if (defilerVers(id)) evenement.preventDefault()
  }

  function choisirLienMobile(evenement: MouseEvent<HTMLAnchorElement>, id: string) {
    evenement.preventDefault()
    ancreEnAttente.current = id
    setMenuOuvert(false)
  }

  function changerMenu(ouvert: boolean) {
    setMenuOuvert(ouvert)
    // Le défilement adouci est suspendu tant que le panneau est ouvert
    if (ouvert) lenisCourant()?.stop()
  }

  function apresChangementMenu(ouvert: boolean) {
    if (ouvert) return
    lenisCourant()?.start()
    const id = ancreEnAttente.current
    ancreEnAttente.current = null
    if (id) defilerVers(id)
  }

  return (
    <>
      {/* Barre de progression de lecture */}
      <div
        ref={progression}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-rose-bordeaux"
      />

      <header
        ref={entete}
        data-sur-clair={surClair}
        // Un élément de l'entête reçoit le focus clavier : on le montre
        onFocus={() => setCache(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 lg:px-12",
          "min-[861px]:grid min-[861px]:grid-cols-[1fr_auto_1fr]",
          "transition-[translate,color] duration-[400ms] ease-out",
          cache && "-translate-y-[120%]",
          // Couleur du texte selon le fond sous l'entête ; focus visible adapté
          surClair ? "text-bordeaux" : "surface-sombre text-creme"
        )}
      >
        <a
          href="#accueil"
          onClick={(e) => allerA(e, "accueil")}
          aria-label="FABIS, retour à l'accueil"
          className="inline-flex justify-self-start rounded-[4px]"
        >
          <LogoFabis titre="" className="h-6 w-auto min-[1024px]:h-[30px]" />
        </a>

        {/* Ordinateur : menu en pilule */}
        <nav
          ref={menu}
          aria-label="Navigation principale"
          className={cn(
            "relative hidden items-center gap-0.5 rounded-full border p-1.5 backdrop-blur-md min-[861px]:flex",
            "transition-colors duration-[400ms] ease-out",
            surClair
              ? "border-rose-bordeaux/20 bg-blanc-casse/75"
              : "border-creme/20 bg-bleu-nuit/50"
          )}
        >
          {/* Pastille Rose bordeaux qui glisse sous le lien actif */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-y-1.5 left-0 rounded-full bg-rose-bordeaux transition-[translate,width,opacity] duration-[400ms] ease-out",
              !pastille && "opacity-0"
            )}
            style={{
              width: pastille?.largeur ?? 0,
              translate: `${pastille?.x ?? 0}px 0`,
            }}
          />
          {LIENS.map((lien) => (
            <a
              key={lien.id}
              ref={(el) => {
                liens.current[lien.id] = el
              }}
              href={`#${lien.id}`}
              onClick={(e) => allerA(e, lien.id)}
              aria-current={actif === lien.id ? "true" : undefined}
              className={cn(
                "relative z-10 inline-flex min-h-10 items-center rounded-full px-3 text-petit font-medium whitespace-nowrap min-[1024px]:px-4",
                "underline-offset-4 transition-[color] duration-300 ease-out hover:underline",
                // Lien actif : Crème sur la pastille Rose bordeaux
                actif === lien.id && "text-creme hover:no-underline"
              )}
            >
              {lien.libelle}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end">
          <BoutonFleur
            href="#contact"
            fond={surClair ? "clair" : "fonce"}
            className="hidden min-[861px]:inline-flex"
          >
            Me contacter
          </BoutonFleur>

          {/* Mobile et tablette : panneau plein écran */}
          <Dialog.Root
            open={menuOuvert}
            onOpenChange={changerMenu}
            onOpenChangeComplete={apresChangementMenu}
          >
            <Dialog.Trigger
              className={cn(
                "inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-current px-5 font-medium min-[861px]:hidden",
                "transition-[color,background-color] duration-200 ease-out",
                surClair
                  ? "hover:bg-bordeaux hover:text-creme"
                  : "hover:bg-creme hover:text-bordeaux"
              )}
            >
              Menu
              <Menu aria-hidden="true" className="size-5" />
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Popup
                data-fond="bleu-nuit"
                // Le panneau défile seul, sans être capturé par Lenis
                data-lenis-prevent
                className={cn(
                  // surface-sombre : focus visible Crème (globals.css)
                  "surface-sombre fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-bleu-nuit text-creme min-[861px]:hidden",
                  // Fondu de 200 ms, supprimé si « réduire les animations »
                  "transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
                )}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>

                <div className="flex shrink-0 items-center justify-between px-5 py-4">
                  <LogoFabis titre="FABIS" className="h-6 w-auto" />
                  <Dialog.Close className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-current px-5 font-medium transition-[color,background-color] duration-200 ease-out hover:bg-creme hover:text-bordeaux">
                    Fermer
                    <X aria-hidden="true" className="size-5" />
                  </Dialog.Close>
                </div>

                <div className="flex flex-1 flex-col justify-center gap-12 px-5 py-12">
                  <nav aria-label="Navigation principale">
                    <ul className="flex flex-col gap-2">
                      {LIENS.map((lien) => (
                        <li key={lien.id}>
                          <a
                            href={`#${lien.id}`}
                            onClick={(e) => choisirLienMobile(e, lien.id)}
                            aria-current={actif === lien.id ? "true" : undefined}
                            className="inline-flex rounded-[4px] font-heading text-titre-2 font-extrabold underline-offset-8 transition-[color] duration-200 ease-out hover:text-blanc-casse hover:underline"
                          >
                            {lien.libelle}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="flex flex-col items-start gap-6">
                    <BoutonFleur
                      href="#contact"
                      fond="fonce"
                      onClick={(e) => choisirLienMobile(e, "contact")}
                    >
                      Me contacter
                    </BoutonFleur>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="rounded-[4px] underline underline-offset-4 transition-[color] duration-200 ease-out hover:text-blanc-casse"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  )
}

export { Entete }

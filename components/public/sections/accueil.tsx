"use client"

import { useEffect, useRef } from "react"

import { FleurFabis } from "@/components/marque/fleur-fabis"
import { BadgeCv } from "@/components/public/badge-cv"
import { BoutonFleur } from "@/components/public/bouton-fleur"
import { Panneau } from "@/components/public/panneau"
import { RotateurDomaines } from "@/components/public/rotateur-domaines"
import { TitreDecoupe } from "@/components/public/titre-decoupe"
import { profil } from "@/lib/donnees/profil"
import { gsap, useGSAP } from "@/lib/gsap"
import { useReduitMouvement } from "@/lib/hooks/use-reduit-mouvement"
import { apresOuverture } from "@/lib/ouverture"

/*
  Accueil (étape 3 de PLAN_CONSTRUCTION.md ; maquette #accueil ;
  DIRECTION_MOUVEMENT.md, section 5.1).
  - Ordinateur (861 px et plus) : plein écran, composition en Z.
    Salutation et nom en haut, mascotte centrée en bas devant un halo
    néon, expertise en bas à gauche, accroche + boutons en bas à droite.
    Le nom est DERRIÈRE la mascotte : aucun texte ne recouvre le visage.
  - Mobile et tablette : tout en colonne, rien ne se superpose au visage ;
    la section peut dépasser la hauteur de l'écran.
  - Entrée après l'ouverture ; sortie liée au défilement ; inclinaison 3D
    de la mascotte qui suit la souris (souris uniquement).
  - « Réduire les animations » : tout est affiché directement, la vidéo
    reste en pause sur son image fixe (poster).
  Les textes viennent de lib/donnees/profil.ts (future table `profil`).
*/
const ORDI = "(min-width: 861px)"

function Accueil() {
  const racine = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const reduit = useReduitMouvement()

  // Vidéo : lecture seulement sans « réduire les animations », et
  // seulement quand l'accueil est visible (économie de batterie)
  useEffect(() => {
    const lecteur = video.current
    if (!lecteur) return
    if (reduit) {
      lecteur.pause()
      return
    }
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) lecteur.play().catch(() => {})
      else lecteur.pause()
    })
    observateur.observe(lecteur)
    return () => observateur.disconnect()
  }, [reduit])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          anime: "(prefers-reduced-motion: no-preference)",
          ordi: ORDI,
          souris: "(pointer: fine)",
        },
        (contexte) => {
          const { anime, ordi, souris } = contexte.conditions ?? {}
          if (!anime || !racine.current) return

          // Entrée, lancée quand l'écran d'ouverture se lève
          const entree = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
          entree
            .from("[data-salutation]", { y: 20, opacity: 0, duration: 0.6 })
            .from(
              "h1 [data-lettre]",
              { yPercent: 115, rotation: 8, duration: 1.1, stagger: 0.045, ease: "expo.out" },
              "-=0.3"
            )
            .from(
              "[data-fleur-titre]",
              { scale: 0, rotation: -240, duration: 1, ease: "back.out(2)" },
              "-=0.5"
            )
            .from("[data-perso]", { y: 140, opacity: 0, duration: 1.2, ease: "expo.out" }, "-=0.9")
            .from("[data-neon-interieur]", { opacity: 0, scale: 0.6, duration: 1.4 }, "<")
            .from("[data-bas] > *", { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.8")
          const annulerEntree = apresOuverture(() => entree.play())

          // Sortie liée au défilement : le titre monte et pâlit, la mascotte
          // rétrécit et disparaît (effet plus léger sur mobile)
          gsap
            .timeline({
              scrollTrigger: {
                trigger: racine.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            })
            .to("[data-bloc-titre]", { yPercent: ordi ? -60 : -30, opacity: ordi ? 0.2 : 0.3, ease: "none" }, 0)
            .to("[data-scene]", { scale: ordi ? 0.82 : 0.9, yPercent: ordi ? 10 : -8, opacity: ordi ? 0 : 0.25, ease: "none" }, 0)
            .to("[data-neon]", { opacity: 0, ease: "none" }, 0)

          // Profondeur à la souris : la mascotte s'incline vers le curseur,
          // le titre glisse dans le sens opposé
          let retirerSouris = () => {}
          if (souris) {
            const opts = { duration: 0.9, ease: "power3" }
            const tourneY = gsap.quickTo("[data-perso]", "rotationY", opts)
            const tourneX = gsap.quickTo("[data-perso]", "rotationX", opts)
            const decaleX = gsap.quickTo("[data-perso]", "x", opts)
            const titreX = gsap.quickTo("[data-bloc-titre]", "x", { duration: 1.2, ease: "power3" })
            const suivre = (e: PointerEvent) => {
              if (e.pointerType !== "mouse" || window.scrollY > window.innerHeight) return
              const nx = e.clientX / window.innerWidth - 0.5
              const ny = e.clientY / window.innerHeight - 0.5
              tourneY(nx * 12)
              tourneX(-ny * 8)
              decaleX(nx * 24)
              titreX(-nx * 40)
            }
            window.addEventListener("pointermove", suivre)
            retirerSouris = () => window.removeEventListener("pointermove", suivre)
          }

          return () => {
            annulerEntree()
            retirerSouris()
          }
        }
      )
    },
    { scope: racine }
  )

  return (
    <Panneau id="accueil" fond="bleu-nuit">
      <div
        ref={racine}
        // --largeur-scene : largeur de la mascotte sur ordinateur ;
        // --visage : demi-largeur de la zone du visage (20 % de chaque côté du centre, + marge)
        className="relative flex min-h-svh flex-col overflow-hidden pt-24 pb-14 [--largeur-scene:min(72vh,92vw)] [--visage:calc(var(--largeur-scene)*0.2+0.5rem)] min-[861px]:block min-[861px]:h-svh min-[861px]:min-h-[640px] min-[861px]:p-0"
      >
        {/* Halo d'ambiance, en fond uniquement (surface floue, aucun dégradé) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[20vw] -left-[15vw] size-[50vw] rounded-full bg-rose-bordeaux opacity-40 blur-[90px]"
        />

        <p
          data-salutation
          className="relative z-[1] px-5 text-center font-heading font-semibold opacity-85 min-[861px]:absolute min-[861px]:inset-x-0 min-[861px]:top-[calc(7vh+64px)] min-[861px]:text-titre-3"
        >
          {profil.salutation}
        </p>

        <div
          data-bloc-titre
          className="relative z-[1] mt-2 px-4 text-center min-[861px]:absolute min-[861px]:inset-x-0 min-[861px]:top-[calc(7vh+108px)] min-[861px]:mt-0 min-[861px]:whitespace-nowrap"
        >
          <TitreDecoupe
            as="h1"
            texte="Fatou Bintou Sall"
            animation="aucune"
            className="text-titre-nom text-creme"
            segments={[
              { texte: profil.prenoms },
              {
                texte: profil.nom,
                // Nom en contour Crème (texte transparent) ; seul sur sa ligne sous 861 px
                className:
                  "text-transparent [-webkit-text-stroke:1.5px_var(--color-creme)] max-[860px]:block min-[861px]:[-webkit-text-stroke-width:2px]",
              },
            ]}
            suffixe={
              <span
                data-fleur-titre
                aria-hidden="true"
                className="ml-[0.05em] inline-block size-[0.34em] align-[-0.02em]"
              >
                <FleurFabis
                  tourne
                  className="size-full text-rose-bordeaux drop-shadow-[0_0_10px_rgb(248_232_216/0.25)] [animation-duration:12s]"
                />
              </span>
            }
          />
        </div>

        {/* Halo néon derrière la mascotte : ellipses floues, aucun dégradé */}
        <div
          data-neon
          aria-hidden="true"
          className="pointer-events-none absolute top-[30svh] left-1/2 z-[2] h-[60svh] w-[min(100vh,110vw)] -translate-x-1/2 min-[861px]:top-auto min-[861px]:-bottom-[14vh] min-[861px]:h-[78vh]"
        >
          <div data-neon-interieur className="absolute inset-0">
            <div className="absolute top-[20%] left-[18%] h-[76%] w-[64%] rounded-[50%] bg-bordeaux/60 blur-[36px]" />
            <div className="absolute top-[32%] left-[32%] h-[52%] w-[36%] rounded-[50%] bg-rose-bordeaux/90 blur-[36px]" />
          </div>
        </div>

        {/* Mascotte : jamais rognée, jamais recouverte par du texte */}
        <div
          data-scene
          className="relative z-[3] mx-auto -mt-[2vw] aspect-[720/704] w-[min(88vw,460px)] [perspective:1000px] min-[861px]:absolute min-[861px]:inset-x-0 min-[861px]:bottom-0 min-[861px]:mt-0 min-[861px]:w-[var(--largeur-scene)]"
        >
          <div data-perso className="size-full [transform-style:preserve-3d]">
            <video
              ref={video}
              muted
              loop
              playsInline
              preload="metadata"
              poster="/mascotte/mascotte-poster.webp"
              aria-label="Mascotte animée de Fatou Bintou Sall"
              // Fondu vers le bas : un masque de transparence, pas une couleur
              className="block size-full object-contain [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)] min-[861px]:[mask-image:linear-gradient(to_bottom,black_70%,transparent_99%)]"
            >
              <source src="/mascotte/mascotte-accueil.webm" type="video/webm" />
              <source src="/mascotte/mascotte-accueil.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Bas de l'accueil : expertise à gauche, accroche et actions à droite */}
        <div
          data-bas
          className="relative z-[4] -mt-7 flex flex-col gap-6 px-5 min-[861px]:absolute min-[861px]:inset-x-0 min-[861px]:bottom-[calc(2.25rem+clamp(18px,4vh,40px))] min-[861px]:mt-0 min-[861px]:flex-row min-[861px]:items-end min-[861px]:justify-between lg:px-12"
        >
          {/*
            Sur ordinateur, chaque colonne s'arrête avant la zone du visage
            (--visage, calculée sur la largeur de la mascotte) : même sur un
            écran bas, aucun texte ne passe sur le visage.
          */}
          <div className="w-full min-[861px]:w-[min(420px,calc(50vw-var(--visage)-1.25rem))] lg:w-[min(420px,calc(50vw-var(--visage)-3rem))]">
            <p className="mb-3 font-heading text-titre-3 font-extrabold">
              <span className="mb-2 block font-sans text-petit font-medium tracking-[0.14em] uppercase opacity-80">
                Expertise principale
              </span>
              {profil.expertise_principale}
            </p>
            <RotateurDomaines domaines={profil.domaines_secondaires} />
          </div>

          {/*
            Colonne de droite : sous 1280 px, le badge CV passe au-dessus du
            texte (flex-col-reverse) pour laisser assez de largeur à l'accroche.
            L'ordre au clavier reste : bouton, puis badge.
          */}
          <div className="flex items-center justify-between gap-4 min-[861px]:w-[min(480px,calc(50vw-var(--visage)-1.25rem))] min-[861px]:flex-col-reverse min-[861px]:items-end lg:w-[min(480px,calc(50vw-var(--visage)-3rem))] xl:w-auto xl:max-w-[calc(50vw-var(--visage)-3rem)] xl:flex-row xl:gap-6">
            <div className="flex flex-col items-start min-[861px]:items-end">
              <p className="mb-4 max-w-[34ch] min-[861px]:text-right">{profil.accroche}</p>
              <BoutonFleur href="#projets" fond="fonce">
                Voir mes projets
              </BoutonFleur>
            </div>
            <BadgeCv href={profil.url_cv} className="text-creme" />
          </div>
        </div>
      </div>
    </Panneau>
  )
}

export { Accueil }

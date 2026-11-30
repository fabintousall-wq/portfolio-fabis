import { Conteneur } from "@/components/public/conteneur"
import { Section } from "@/components/public/section"
import { buttonVariants } from "@/components/ui/button"
import { Titre } from "@/components/ui/titre"
import { cn } from "@/lib/utils"

/*
  Section Hero (étape 6a) : première section de la page d'accueil.
  Tous les textes sont regroupés ici : ils seront plus tard modifiables
  depuis l'Admin (table `profil`).
*/
const CONTENU_HERO = {
  surtitre: "Fatou Bintou Sall · Dakar",
  // Le caractère « & » est automatiquement affiché en Rose bordeaux
  titre: "Communication digitale & stratégie de contenu",
  accroche:
    "Je construis des stratégies de communication qui rendent les marques visibles, créent du lien avec leurs audiences et valorisent leur identité.",
  complement:
    "Et parce que je conçois aussi mes visuels, la stratégie et l'image avancent ensemble.",
  domaines: [
    "Stratégie de contenu",
    "Community management",
    "Gestion de projets digitaux",
    "Création de contenu",
    "Design graphique",
  ],
  boutonPrincipal: { libelle: "Voir mes projets", href: "#projets" },
  boutonSecondaire: { libelle: "Me contacter", href: "#contact" },
}

// Affiche chaque « & » du titre en Rose bordeaux (contraste 9,1 : 1 sur Crème)
function TitreAvecEsperluette({ texte }: { texte: string }) {
  const morceaux = texte.split("&")
  return morceaux.map((morceau, index) => (
    <span key={index}>
      {morceau}
      {index < morceaux.length - 1 && (
        <span className="text-rose-bordeaux">&amp;</span>
      )}
    </span>
  ))
}

// Apparition douce : fondu et glissement de 8 px en 350 ms, seulement si
// la préférence « réduire les animations » n'est pas activée
const apparition =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:animation-duration-350 motion-safe:ease-out"

function Hero() {
  const contenu = CONTENU_HERO

  return (
    <Section
      fond="creme"
      id="accueil"
      // Presque tout le premier écran, moins la barre fixe (64 px puis 80 px)
      className="flex min-h-[calc(100svh-4rem)] items-center lg:min-h-[calc(100svh-5rem)]"
    >
      <Conteneur
        className={cn("grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8", apparition)}
      >
        <div className="col-span-full flex flex-col gap-4 lg:col-span-11">
          <p className="text-petit font-medium uppercase">{contenu.surtitre}</p>
          <Titre niveau={1}>
            <TitreAvecEsperluette texte={contenu.titre} />
          </Titre>
        </div>

        {/* Accroche, ligne complémentaire et boutons */}
        <div className="col-span-full flex flex-col gap-8 lg:col-span-6">
          <div className="flex flex-col gap-4">
            <p className="max-w-[70ch] font-medium">{contenu.accroche}</p>
            <p className="max-w-[70ch]">{contenu.complement}</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={contenu.boutonPrincipal.href}
              className={cn(buttonVariants({ variant: "principal" }), "w-full sm:w-auto")}
            >
              {contenu.boutonPrincipal.libelle}
            </a>
            <a
              href={contenu.boutonSecondaire.href}
              className={cn(buttonVariants({ variant: "secondaire" }), "w-full sm:w-auto")}
            >
              {contenu.boutonSecondaire.libelle}
            </a>
          </div>
        </div>

        {/* Domaines : étiquettes texte, contour Bordeaux, sans fond */}
        <ul
          aria-label="Domaines"
          className="col-span-full flex flex-wrap content-end gap-2 lg:col-span-5 lg:col-start-8"
        >
          {contenu.domaines.map((domaine) => (
            <li
              key={domaine}
              className="inline-flex min-h-8 items-center rounded-[4px] border-[1.5px] border-bordeaux px-2 text-petit font-medium uppercase"
            >
              {domaine}
            </li>
          ))}
        </ul>
      </Conteneur>
    </Section>
  )
}

export { Hero }

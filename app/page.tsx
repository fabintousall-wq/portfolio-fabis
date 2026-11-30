import { ArrowRight } from "lucide-react"

import { CarteProjet } from "@/components/public/carte-projet"
import { Conteneur } from "@/components/public/conteneur"
import { Navigation } from "@/components/public/navigation"
import { PiedDePage } from "@/components/public/pied-de-page"
import { Section } from "@/components/public/section"
import { APropos } from "@/components/public/sections/a-propos"
import { Competences } from "@/components/public/sections/competences"
import { Hero } from "@/components/public/sections/hero"
import { Button } from "@/components/ui/button"
import { Titre } from "@/components/ui/titre"

/*
  PAGE PROVISOIRE DE DÉMONSTRATION (étape 5a).
  Elle sert uniquement à contrôler les composants de base, sur fond clair
  et sur fond Bordeaux. Tous les contenus sont fictifs et seront remplacés.
*/

// Contenus fictifs, clairement temporaires
const projetsExemple = [
  {
    titre: "Projet exemple 1",
    description:
      "Description courte fictive. Ce texte sera remplacé par le résumé d'un vrai projet.",
    technologies: ["Identité visuelle", "Print"],
    lienDemo: "#",
  },
  {
    titre: "Projet exemple 2",
    description:
      "Description courte fictive, un peu plus longue pour vérifier le retour à la ligne et la longueur maximale de 70 caractères.",
    technologies: ["Direction artistique", "Web"],
    lienDemo: "#",
    lienCode: "#",
  },
  {
    titre: "Projet exemple 3",
    description: "Description courte fictive.",
    technologies: ["Motion design"],
  },
]

// Les 3 variantes du bouton, plus l'état désactivé
function DemoBoutons({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="principal" inverse={inverse}>
        Bouton principal
      </Button>
      <Button variant="secondaire" inverse={inverse}>
        Bouton secondaire
      </Button>
      <Button variant="texte" inverse={inverse}>
        Bouton texte
        <ArrowRight aria-hidden="true" />
      </Button>
      <Button variant="principal" inverse={inverse} disabled>
        Désactivé
      </Button>
    </div>
  )
}

// Démonstration complète d'un fond donné
function DemoComposants({ inverse = false }: { inverse?: boolean }) {
  return (
    <Conteneur className="flex flex-col gap-16">
      <div className="flex flex-col gap-6">
        <Titre niveau={1} as="h2">
          Titre 1 exemple, éditorial et affirmé
        </Titre>
        <Titre niveau={2} as="h3">
          Titre 2 exemple
        </Titre>
        <Titre niveau={3} as="h4">
          Titre 3 exemple
        </Titre>
        <p className="max-w-[70ch]">
          Texte courant fictif en DM Sans, 16 px, hauteur de ligne 1,6. Ce
          paragraphe est limité à 70 caractères par ligne pour rester lisible
          sur grand écran.
        </p>
        <p className="max-w-[70ch] text-petit">Petit texte fictif, 14 px.</p>
      </div>

      <DemoBoutons inverse={inverse} />

      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projetsExemple.map((projet) => (
          <li key={projet.titre}>
            <CarteProjet {...projet} inverse={inverse} />
          </li>
        ))}
      </ul>
    </Conteneur>
  )
}

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Marge haute égale à la hauteur de la barre fixe (64 px puis 80 px) */}
      <main className="pt-16 lg:pt-20">
        <Hero />
        <APropos />
        <Competences />

        <Section fond="creme">
          <Conteneur className="mb-16">
            <p className="text-petit font-medium uppercase">
              Page provisoire · démonstration des composants
            </p>
            {/* H2 : le seul H1 de la page est celui du Hero */}
            <Titre niveau={2} className="mt-4">
              Composants de base FABIS
            </Titre>
          </Conteneur>
          <DemoComposants />
        </Section>

        <Section fond="blanc-casse">
          <Conteneur className="flex flex-col gap-6">
            <Titre niveau={2}>Section sur fond Blanc cassé</Titre>
            <DemoBoutons />
          </Conteneur>
        </Section>

        {/* id provisoire : permet de tester le lien « Projets » du menu */}
        <Section fond="bordeaux" id="projets">
          <Conteneur className="mb-16">
            <Titre niveau={2}>Section sur fond Bordeaux</Titre>
          </Conteneur>
          <DemoComposants inverse />
        </Section>
      </main>

      <PiedDePage />
    </>
  )
}

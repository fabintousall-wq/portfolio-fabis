import { Apparition } from "@/components/public/apparition"
import { CarteProjet } from "@/components/public/carte-projet"
import { Conteneur } from "@/components/public/conteneur"
import { Section } from "@/components/public/section"
import { Titre } from "@/components/ui/titre"
import { projetsPublies } from "@/lib/donnees/projets"

/*
  Section Projets (étape 6d), sur fond Bordeaux : cartes en version
  inversée (Crème, jamais de Rose bordeaux), focus visible Crème.
  Les projets viennent de lib/donnees/projets.ts (provisoire, remplacé
  par Supabase à l'étape 8). Seuls les projets publiés sont affichés.
*/
const CONTENU_PROJETS = {
  titre: "Projets",
}

function Projets() {
  const projets = projetsPublies()

  return (
    <Section fond="bordeaux" id="projets">
      <Conteneur>
        <Apparition className="flex flex-col gap-12 lg:gap-16">
          <Titre niveau={2}>{CONTENU_PROJETS.titre}</Titre>

          {/* 1 colonne sur mobile, 2 sur tablette, 3 sur ordinateur */}
          <ul className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {projets.map((projet) => (
              <li key={projet.slug}>
                <CarteProjet
                  titre={projet.titre}
                  categorie={projet.categorie}
                  statut={projet.statut}
                  mention={projet.mention}
                  description={projet.resume}
                  technologies={projet.domaines}
                  libelleListe="Domaines"
                  lienDetail={`/projets/${projet.slug}`}
                  inverse
                />
              </li>
            ))}
          </ul>
        </Apparition>
      </Conteneur>
    </Section>
  )
}

export { Projets }

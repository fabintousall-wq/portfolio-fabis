import { BoutonFleur } from "@/components/public/bouton-fleur"
import { Conteneur } from "@/components/public/conteneur"
import { Entete } from "@/components/public/entete"
import { Ouverture } from "@/components/public/ouverture"
import { Panneau, type FondPanneau } from "@/components/public/panneau"
import { Accueil } from "@/components/public/sections/accueil"
import { TitreDecoupe } from "@/components/public/titre-decoupe"

/*
  SQUELETTE DE TEST (étapes 1 et 2 de PLAN_CONSTRUCTION.md).
  Étape 3 : le premier panneau de test est remplacé par le vrai accueil.
  Les panneaux portent les ids des futures sections pour tester le menu,
  la pastille, le changement de couleur de l'entête et du curseur.
  Les titres sont des libellés de test, pas des contenus du site : chaque
  panneau sera remplacé par sa vraie section aux étapes suivantes.
*/
const PANNEAUX_TEST: {
  id: string
  fond: FondPanneau
  titre: string
}[] = [
  { id: "apropos", fond: "bordeaux", titre: "Test à propos" },
  { id: "competences", fond: "creme", titre: "Test expertises" },
  { id: "projets", fond: "bleu-nuit", titre: "Test projets" },
  // Mot long pour vérifier qu'un mot n'est jamais coupé, même à 360 px
  { id: "parcours", fond: "creme", titre: "Communication parcours" },
  { id: "contact", fond: "bordeaux", titre: "Test contact" },
]

export default function Home() {
  return (
    <>
      <Ouverture />
      <Entete />
      <main>
        <Accueil />
        {PANNEAUX_TEST.map((panneau, index) => {
          const clair = panneau.fond === "creme"
          return (
            <Panneau key={panneau.id} id={panneau.id} fond={panneau.fond}>
              {/* Hauteur supérieure à l'écran pour bien voir le recouvrement */}
              <Conteneur className="flex min-h-[130svh] flex-col justify-center gap-8 py-24">
                <p className="text-petit font-medium uppercase">
                  Test · panneau {index + 2} sur {PANNEAUX_TEST.length + 1} · #{panneau.id}
                </p>
                <TitreDecoupe
                  texte={panneau.titre}
                  // Le seul H1 de la page est le nom, dans l'accueil
                  as="h2"
                  className={clair ? "relief-fonce" : "relief-clair"}
                />
                {/* Les deux variantes du bouton fleur : lien et bouton */}
                <div className="flex flex-wrap gap-4">
                  <BoutonFleur href="#contact" fond={clair ? "clair" : "fonce"}>
                    Lien vers #contact
                  </BoutonFleur>
                  <BoutonFleur type="button" fond={clair ? "clair" : "fonce"}>
                    Bouton de test
                  </BoutonFleur>
                </div>
              </Conteneur>
            </Panneau>
          )
        })}
      </main>
    </>
  )
}

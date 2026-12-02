import { BoutonFleur } from "@/components/public/bouton-fleur"
import { Conteneur } from "@/components/public/conteneur"
import { Entete } from "@/components/public/entete"
import { Panneau, type FondPanneau } from "@/components/public/panneau"
import { TitreDecoupe } from "@/components/public/titre-decoupe"

/*
  SQUELETTE DE TEST (étapes 1 et 2 de PLAN_CONSTRUCTION.md).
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
  { id: "accueil", fond: "bleu-nuit", titre: "Test accueil" },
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
      <Entete />
      <main>
        {PANNEAUX_TEST.map((panneau, index) => {
          const clair = panneau.fond === "creme"
          return (
            <Panneau key={panneau.id} id={panneau.id} fond={panneau.fond}>
              {/* Hauteur supérieure à l'écran pour bien voir le recouvrement */}
              <Conteneur className="flex min-h-[130svh] flex-col justify-center gap-8 py-24">
                <p className="text-petit font-medium uppercase">
                  Test · panneau {index + 1} sur {PANNEAUX_TEST.length} · #{panneau.id}
                </p>
                <TitreDecoupe
                  texte={panneau.titre}
                  // Un seul H1 par page
                  as={index === 0 ? "h1" : "h2"}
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

import { Conteneur } from "@/components/public/conteneur"
import { Panneau, type FondPanneau } from "@/components/public/panneau"
import { TitreDecoupe } from "@/components/public/titre-decoupe"

/*
  SQUELETTE DE TEST (étape 1 de PLAN_CONSTRUCTION.md, fondations du mouvement).
  4 panneaux vides pour contrôler le recouvrement, le recul de la section
  précédente, les titres découpés et le défilement adouci.
  Les titres sont des libellés de test, pas des contenus du site : chaque
  panneau sera remplacé par sa vraie section aux étapes suivantes.
*/
const PANNEAUX_TEST: {
  id: string
  fond: FondPanneau
  titre: string
  relief: "relief-clair" | "relief-fonce"
}[] = [
  { id: "test-1", fond: "bleu-nuit", titre: "Panneau bleu nuit", relief: "relief-clair" },
  { id: "test-2", fond: "creme", titre: "Panneau crème", relief: "relief-fonce" },
  // Mot long pour vérifier qu'un mot n'est jamais coupé, même à 360 px
  { id: "test-3", fond: "bordeaux", titre: "Communication bordeaux", relief: "relief-clair" },
  { id: "test-4", fond: "bleu-nuit", titre: "Dernier panneau", relief: "relief-clair" },
]

export default function Home() {
  return (
    <main>
      {PANNEAUX_TEST.map((panneau, index) => (
        <Panneau key={panneau.id} id={panneau.id} fond={panneau.fond}>
          {/* Hauteur supérieure à l'écran pour bien voir le recouvrement */}
          <Conteneur className="flex min-h-[130svh] flex-col justify-center py-24">
            <p className="mb-6 text-petit font-medium uppercase">
              Test · panneau {index + 1} sur {PANNEAUX_TEST.length}
            </p>
            <TitreDecoupe
              texte={panneau.titre}
              // Un seul H1 par page
              as={index === 0 ? "h1" : "h2"}
              className={panneau.relief}
            />
          </Conteneur>
        </Panneau>
      ))}
    </main>
  )
}

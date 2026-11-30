import { Apparition } from "@/components/public/apparition"
import { Conteneur } from "@/components/public/conteneur"
import { Section } from "@/components/public/section"
import { Titre } from "@/components/ui/titre"

/*
  Section Compétences (étape 6c), sur fond Crème.
  Contenu repris mot pour mot de CONTENU_SOURCE.md (« MES DOMAINES
  D'INTERVENTION » et « OUTILS ET ENVIRONNEMENT NUMÉRIQUE »).
  Il sera plus tard modifiable depuis l'Admin (table `competences`).
  Aucun niveau, pourcentage, jauge ni logo d'outil.
*/
const CONTENU_COMPETENCES = {
  titre: "Compétences",
  domaines: [
    {
      titre: "Communication digitale et stratégie",
      points: [
        "Réflexion et élaboration de stratégies de communication.",
        "Stratégie de contenu et ligne éditoriale.",
        "Audit de présence digitale.",
        "Planification et organisation de campagnes.",
        "Choix des canaux de communication.",
      ],
    },
    {
      titre: "Community management",
      points: [
        "Gestion et animation des réseaux sociaux.",
        "Modération et animation de communautés.",
        "Création et planification de publications.",
        "Suivi des interactions et analyse des performances.",
      ],
    },
    {
      titre: "Gestion et coordination de projets",
      points: [
        "Compréhension et formalisation des besoins.",
        "Organisation et planification des activités.",
        "Coordination des différentes étapes d'un projet.",
        "Contribution à la conception de produits numériques.",
        "Approche Product Owner et réflexion centrée utilisateur.",
      ],
    },
    {
      titre: "Création de contenu",
      points: [
        "Conception de contenus visuels.",
        "Captation photo et vidéo.",
        "Montage audiovisuel.",
        "Conception de concepts éditoriaux et de formats vidéo.",
      ],
    },
  ],
  complement:
    "Le design graphique constitue une compétence complémentaire qui renforce mon approche de la communication.",
  outils: {
    titre: "Outils et environnement numérique",
    categories: [
      {
        categorie: "Gestion des réseaux sociaux",
        outils: "Meta Business Suite.",
      },
      {
        categorie: "Création graphique",
        outils: "Canva, Adobe Photoshop, Adobe Illustrator, Figma.",
      },
      {
        categorie: "Production audiovisuelle",
        outils: "CapCut, Adobe Premiere Pro, Adobe After Effects, Filmora.",
      },
      {
        categorie: "Collaboration et organisation",
        outils: "Google Workspace.",
      },
    ],
  },
}

// Numéro sur deux chiffres : 1 → « 01 »
const numero = (index: number) => String(index + 1).padStart(2, "0")

function Competences() {
  const contenu = CONTENU_COMPETENCES

  return (
    <Section fond="creme" id="competences">
      <Conteneur>
        <Apparition className="flex flex-col gap-12 lg:gap-16">
          <Titre niveau={2}>{contenu.titre}</Titre>

          <div>
            {/* Domaines : grille 2 × 2 à partir de 768 px, séparés par des filets */}
            <ol className="grid gap-x-8 md:grid-cols-2 lg:gap-x-16">
              {contenu.domaines.map((domaine, index) => (
                <li
                  key={domaine.titre}
                  className="flex flex-col gap-4 border-t border-bordeaux py-8 lg:py-12"
                >
                  {/* Numéro décoratif : la liste numérotée annonce déjà l'ordre */}
                  <span
                    aria-hidden="true"
                    className="font-heading text-titre-2 font-extrabold"
                  >
                    {numero(index)}
                  </span>
                  <Titre niveau={3}>{domaine.titre}</Titre>
                  <ul className="max-w-[70ch] list-disc space-y-2 pl-6">
                    {domaine.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            {/* Design graphique : compétence complémentaire, mise en valeur sobre */}
            <p className="max-w-[70ch] border-t border-bordeaux pt-8 font-medium">
              {contenu.complement}
            </p>
          </div>

          {/* Outils : une ligne par catégorie */}
          <div className="flex flex-col gap-8">
            <Titre niveau={3}>{contenu.outils.titre}</Titre>
            <dl className="border-b border-bordeaux">
              {contenu.outils.categories.map((ligne) => (
                <div
                  key={ligne.categorie}
                  className="grid gap-2 border-t border-bordeaux py-4 md:grid-cols-12 md:gap-8"
                >
                  <dt className="font-medium md:col-span-4">{ligne.categorie}</dt>
                  <dd className="max-w-[70ch] md:col-span-8">{ligne.outils}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Apparition>
      </Conteneur>
    </Section>
  )
}

export { Competences }

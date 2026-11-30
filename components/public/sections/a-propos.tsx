import { Apparition } from "@/components/public/apparition"
import { Conteneur } from "@/components/public/conteneur"
import { Section } from "@/components/public/section"
import { Titre } from "@/components/ui/titre"

/*
  Section À propos (étape 6b), sur fond Bordeaux : texte Crème,
  jamais de Rose bordeaux (contraste 1,4 : 1), focus visible Crème.
  Tous les textes sont regroupés ici : ils seront plus tard modifiables
  depuis l'Admin (table `profil`). Ils sont repris mot pour mot.
*/
const CONTENU_A_PROPOS = {
  titre: "À propos",
  introduction:
    "Je m'appelle Fatou Bintou Sall. J'évolue dans la communication digitale à Dakar, avec un intérêt particulier pour la stratégie de contenu, le community management et la visibilité des marques.",
  paragraphe1:
    "À travers mes expériences et projets, je développe une approche qui associe réflexion stratégique, création de contenu et gestion des réseaux sociaux. J'accorde également une place au design graphique, qui vient renforcer la cohérence et l'identité des communications.",
  paragraphe2: {
    // Début de phrase affiché en graisse medium (500)
    miseEnAvant: "Ma vision :",
    suite:
      "concevoir des communications pertinentes, créer du lien entre les marques et leurs audiences et contribuer à leur développement dans l'environnement numérique.",
  },
  reperes: [
    "Basée à Dakar",
    "Français, wolof, anglais (notions)",
    "Ouverte aux opportunités professionnelles en communication digitale",
  ],
}

function APropos() {
  const contenu = CONTENU_A_PROPOS

  return (
    <Section fond="bordeaux" id="a-propos">
      <Conteneur>
        <Apparition className="grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8">
          <Titre niveau={2} className="col-span-full lg:col-span-4">
            {contenu.titre}
          </Titre>

          <div className="col-span-full flex flex-col gap-8 lg:col-span-7 lg:col-start-6">
            {/* Introduction mise en avant, à la taille du Titre 3 (24 → 32 px) */}
            <p className="max-w-[70ch] font-heading text-titre-3 font-semibold">
              {contenu.introduction}
            </p>
            <div className="flex flex-col gap-4">
              <p className="max-w-[70ch]">{contenu.paragraphe1}</p>
              <p className="max-w-[70ch]">
                <strong className="font-medium">
                  {contenu.paragraphe2.miseEnAvant}
                </strong>{" "}
                {contenu.paragraphe2.suite}
              </p>
            </div>
          </div>

          {/* Repères, séparés du texte par un filet fin Crème */}
          <ul
            aria-label="Repères"
            className="col-span-full mt-8 grid gap-4 border-t border-creme pt-8 md:grid-cols-3 md:gap-8 lg:mt-16"
          >
            {contenu.reperes.map((repere) => (
              <li key={repere} className="max-w-[70ch]">
                {repere}
              </li>
            ))}
          </ul>
        </Apparition>
      </Conteneur>
    </Section>
  )
}

export { APropos }

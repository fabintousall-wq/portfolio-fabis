import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/*
  Bouton FABIS (REGLES_DESIGN.md, section 5), adapté du bouton shadcn/ui.
  - 3 variantes : principal, secondaire, texte.
  - `inverse` : version pour les sections sur fond Bordeaux, où le Bordeaux
    serait invisible et le Rose bordeaux illisible (contraste 1,4 : 1).
  Les effets de survol et de clic sont limités aux boutons actifs (`not-disabled`).
*/
const variantesBouton = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 font-sans text-courant font-medium whitespace-nowrap select-none",
    // 48 px de haut minimum, aussi pour faciliter le toucher sur mobile
    "min-h-12",
    // Transition de 200 ms (plage validée : 180 à 250 ms)
    "transition-[background-color,border-color,color,text-decoration-color,transform] duration-200 ease-out",
    // Au clic : léger enfoncement (supprimé si « réduire les animations » est activé)
    "not-disabled:active:scale-[0.98] motion-reduce:not-disabled:active:scale-100",
    // Désactivé : opacité de 40 % et curseur interdit
    "disabled:cursor-not-allowed disabled:opacity-40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  ],
  {
    variants: {
      variant: {
        // Fond Bordeaux, texte Crème, coins arrondis de 4 px
        principal:
          "rounded-[4px] bg-bordeaux px-6 text-creme not-disabled:hover:bg-rose-bordeaux",
        // Contour Bordeaux de 1,5 px, fond transparent
        secondaire:
          "rounded-[4px] border-[1.5px] border-bordeaux bg-transparent px-6 text-bordeaux not-disabled:hover:border-rose-bordeaux not-disabled:hover:bg-rose-bordeaux not-disabled:hover:text-creme",
        // Lien texte : Rose bordeaux souligné
        texte:
          "rounded-[4px] px-0 text-rose-bordeaux underline decoration-[1.5px] underline-offset-4 not-disabled:hover:text-bordeaux",
      },
      inverse: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Sur fond Bordeaux : le bouton principal s'inverse (fond Crème, texte Bordeaux).
      // Au survol, fond Blanc cassé : le Rose bordeaux serait peu visible sur Bordeaux.
      {
        variant: "principal",
        inverse: true,
        className:
          "bg-creme text-bordeaux not-disabled:hover:bg-blanc-casse not-disabled:hover:text-bordeaux",
      },
      // Sur fond Bordeaux : contour et texte Crème
      {
        variant: "secondaire",
        inverse: true,
        className:
          "border-creme text-creme not-disabled:hover:border-creme not-disabled:hover:bg-creme not-disabled:hover:text-bordeaux",
      },
      // Sur fond Bordeaux : liens en Crème souligné, jamais en Rose bordeaux
      {
        variant: "texte",
        inverse: true,
        className: "text-creme not-disabled:hover:text-blanc-casse",
      },
    ],
    defaultVariants: {
      variant: "principal",
      inverse: false,
    },
  }
)

/*
  Classes du bouton, toujours fusionnées : la version inversée remplace
  réellement les couleurs de base (sinon l'ordre du CSS déciderait).
  À utiliser aussi pour donner l'apparence d'un bouton à un lien <a>.
*/
function buttonVariants(options?: VariantProps<typeof variantesBouton>) {
  return cn(variantesBouton(options))
}

type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof variantesBouton>

function Button({ className, variant, inverse, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(variantesBouton({ variant, inverse }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }

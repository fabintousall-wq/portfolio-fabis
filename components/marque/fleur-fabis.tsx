import { cn } from "@/lib/utils"

/*
  Fleur FABIS : uniquement les pétales du symbole, couleur héritée.
  Tracés repris À L'IDENTIQUE de public/symbole-fabis-bordeaux.svg
  (REGLES_DESIGN.md, section 6 : symbole autorisé comme identifiant
  secondaire, jamais redessiné).
  Option « tourne » : rotation continue lente, supprimée si le visiteur
  a activé « réduire les animations ». Toujours décorative (aria-hidden).
*/
type FleurFabisProps = {
  className?: string
  tourne?: boolean
}

function FleurFabis({ className, tourne = false }: FleurFabisProps) {
  return (
    <svg
      viewBox="134.25 107.50 341.50 338.00"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "block",
        tourne && "animate-tourne motion-reduce:animate-none",
        className
      )}
    >
      <path d="M293.8,274.36c-43.13-15.39-89.14-54.46-92.55-102.85-4.61-65.62,77.25-90.17,96.16-28.25,7.83,25.66-4.82,58.05-5.16,85.07-.17,13.28,2.82,25.76,4.12,38.76.32,3.2,3.96,3.96-2.57,7.27Z" />
      <path d="M338.55,276.04c30.91-18.21,108.14-22.06,130.26,9.73,18.4,26.46-2.25,61.79-33.95,52.18-21.14-6.41-46.16-34.01-66.61-46.72-9.78-6.08-20.84-8.24-29.7-15.18Z" />
      <path d="M321.57,310.62c35.81,7.73,96.45,58.31,91.04,97.48-4.5,32.6-44.47,44.82-61.61,15.66-11.43-19.44-11.1-57.49-17.65-81.19-3.13-11.33-9.93-20.61-11.78-31.96Z" />
      <path d="M323.35,253.36c-5.94-4.4-2.21-4.52-1.35-7.66,9.38-34.18,30.56-75.48,66.05-88.34,27.78-10.07,60.96,18.86,44.74,44.29-19.89,31.17-88.6,17.05-109.43,51.7Z" />
      <path d="M134.33,303.75c3.76-44.94,77.81-13.2,101.16-9.79,12.66,1.85,24.77.1,37.2,2.17-29.43,18.53-56.66,46.19-94.56,44.4-18.13-.85-45.5-16.46-43.8-36.78Z" />
      <path d="M289.84,321.13c9.64,29.63,12.25,84.23-9.14,109.28-31.48,36.85-74.44-1.5-45.54-42.29,15.96-22.53,41.09-41.15,54.68-66.99Z" />
    </svg>
  )
}

export { FleurFabis }

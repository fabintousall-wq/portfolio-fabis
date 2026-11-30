import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

/*
  Conteneur (REGLES_DESIGN.md, section 4) : contenu limité à 1200 px de large,
  centré, avec 20 px de marge latérale sur mobile et 48 px sur ordinateur.
*/
function Conteneur({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-5 lg:px-12", className)}
      {...props}
    />
  )
}

export { Conteneur }

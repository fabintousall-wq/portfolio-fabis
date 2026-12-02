import { createCn } from "cn/config"

/*
  Fusion des classes Tailwind, avec les tailles de texte FABIS déclarées
  (globals.css). Sans cela, `text-titre-1` serait pris pour une couleur et
  effacé par une classe comme `text-creme`.
*/
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "titre-1",
            "titre-2",
            "titre-3",
            "titre-affiche",
            "titre-nom",
            "courant",
            "petit",
          ],
        },
      ],
    },
  },
})

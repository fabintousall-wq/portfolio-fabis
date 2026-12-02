/*
  Coordination de l'animation d'ouverture (une seule fois par visite).
  - Avant le premier affichage, un petit script (app/layout.tsx) ajoute
    l'attribut `data-ouverture` sur <html> si l'ouverture doit être jouée :
    page d'accueil, première fois dans cette visite (sessionStorage),
    sans « réduire les animations ». Le CSS n'affiche l'écran d'ouverture
    que si cet attribut est présent : aucun flash, même avant React.
  - Le Hero attend que l'écran se lève pour lancer sa propre entrée.
  Pas de "use client" : le texte du script est lu par le layout (serveur).
  Les fonctions ne sont appelées que dans le navigateur (effets).
*/
const CLE_SESSION = "fabis-ouverture-vue"
const EVENEMENT_LEVEE = "fabis:ouverture-levee"

// Script exécuté avant l'affichage (voir app/layout.tsx)
const SCRIPT_OUVERTURE = `try{if(location.pathname==="/"&&!sessionStorage.getItem("${CLE_SESSION}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-ouverture","")}}catch(e){}`

let levee = false

function ouvertureEnCours(): boolean {
  return !levee && document.documentElement.hasAttribute("data-ouverture")
}

// Appelle `rappel` dès que l'écran d'ouverture se lève (ou tout de suite s'il n'y en a pas)
function apresOuverture(rappel: () => void): () => void {
  if (!ouvertureEnCours()) {
    rappel()
    return () => {}
  }
  window.addEventListener(EVENEMENT_LEVEE, rappel, { once: true })
  return () => window.removeEventListener(EVENEMENT_LEVEE, rappel)
}

// L'écran commence à se lever : le Hero peut entrer en scène
function signalerLevee() {
  if (levee) return
  levee = true
  try {
    sessionStorage.setItem(CLE_SESSION, "1")
  } catch {
    // Stockage indisponible (navigation privée stricte) : sans conséquence
  }
  window.dispatchEvent(new Event(EVENEMENT_LEVEE))
}

// L'écran a fini de se lever : il disparaît définitivement
function terminerOuverture() {
  signalerLevee()
  document.documentElement.removeAttribute("data-ouverture")
}

export {
  SCRIPT_OUVERTURE,
  apresOuverture,
  ouvertureEnCours,
  signalerLevee,
  terminerOuverture,
}

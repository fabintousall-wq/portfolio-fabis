# PLAN_CONSTRUCTION.md — Portfolio FABIS

> Statut : **VALIDÉ par Fatou le 2 décembre 2026**
> Ce plan fixe l'ordre de construction du portfolio. Il complète REGLES_DESIGN.md, REGLES_PROJET.md, CONTENU_SOURCE.md et DIRECTION_MOUVEMENT.md.
> Méthode : une étape par prompt, validation de Fatou, puis un commit après chaque étape validée.

---

## Référence de rendu

**[docs/maquette/prototype-v3.html](docs/maquette/prototype-v3.html)** est une **référence de rendu**, pas un code à copier.
Le site est **reconstruit** sous forme de composants Next.js + TypeScript + Tailwind, dans le respect des fichiers de règles.

---

## Phase A — Site public, reconstruit d'après la maquette

1. **Fondations** : GSAP + ScrollTrigger, panneaux qui se recouvrent, polices, couleurs, prise en compte de `prefers-reduced-motion`.
2. **Entête + curseur fleur.**
3. **Accueil.**
4. **Galerie + À propos.**
5. **Expertises + démarche.**
6. **Outils.**
7. **Projets + page `/projets/[slug]`.**
8. **Parcours + contact + pied de page.**
9. **Contrôle responsive** (360, 390, 820 et 1440 px) **et accessibilité.**

## Phase B — Supabase et Admin

10. **Schéma de base de données + règles RLS**, y compris les ajouts du coach.
11. **Connexion Admin.**
12. **Modules du PDF.**
13. **Modules du coach** : ressources, certifications, mode maintenance, badge de statut.
14. **Site public branché sur Supabase.**

## Phase C — Livraison

- Sécurité.
- Lighthouse.
- Mise en ligne sur Vercel.
- README.
- Journal des prompts (10 meilleurs prompts + 5 échecs analysés).

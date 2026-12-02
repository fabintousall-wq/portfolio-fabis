# JOURNAL DE PROMPTS — Portfolio FABIS

> Outil de vibe coding : Claude Code (application de bureau Claude, onglet Code)
> Livrable demandé : mes 10 meilleurs prompts et 5 échecs analysés.
> Pour chaque étape importante : prompt initial · résultat · problème · prompt amélioré · résultat final · vérification.

---

## Entrée 1 — Vérifier que les fichiers de règles sont chargés

- **Étape du projet :** étape 3, mise en place
- **Date :** 30 novembre 2026
- **Type :** échec analysé, puis réussite

**Prompt initial :**
```
Lis CLAUDE.md et résume en 5 points les règles que tu dois respecter pour ce projet. Ne crée et ne modifie aucun fichier.
```

**Résultat obtenu :** Claude Code répond qu'il n'existe aucun fichier CLAUDE.md dans le projet.

**Problème rencontré :** la session était ouverte dans un autre dossier (« AFRISTORY CLAUDE TEST »), et non dans le dossier du portfolio. Point positif : l'IA n'a rien inventé. Elle a signalé l'absence du fichier et n'a créé aucun fichier.

**Correction :** j'ai ouvert une nouvelle session dans le bon dossier (« Portfolio Fatou Bintou Sall ») et j'ai renvoyé le même prompt, sans le modifier.

**Résultat final :** Claude Code résume les règles en 5 points. Il cite les 5 couleurs officielles, les polices Bricolage Grotesque et DM Sans, les arrondis (4 px et 6 px), les règles de sécurité et la règle « une tâche à la fois ».

**Vérification :** le résumé reprend des informations qui se trouvent uniquement dans REGLES_DESIGN.md et REGLES_PROJET.md. Cela prouve que CLAUDE.md importe bien les deux fichiers de règles à chaque session.

**Ce que j'en retiens :** avant de prompter, je vérifie toujours le dossier de travail (affiché en haut à droite, sous « Environnement »). Un bon prompt ne sert à rien s'il ne reçoit pas le bon contexte.

---

## Entrée 2 — Initialiser le projet (étape 4)

- **Étape du projet :** étape 4, initialisation
- **Date :** 30 novembre 2026
- **Type :** prompt réussi du premier coup

**Prompt :** structuré selon la section 9 du cahier des charges (contexte, règles, objectif, contraintes, critères de réussite, interdits). Il demande d'initialiser Next.js + TypeScript + Tailwind + shadcn/ui, de configurer exactement les 5 couleurs FABIS et les 3 couleurs d'état, et de charger les deux polices, sans créer de page ni faire de commit.

**Résultat obtenu :** Next.js 16 et Tailwind 4 sont installés. Les couleurs sont configurées dans app/globals.css et toutes les couleurs par défaut de Tailwind sont supprimées. Les polices Bricolage Grotesque (600, 800) et DM Sans (400, 500) sont chargées dans app/layout.tsx. La compilation réussit.

**Problème anticipé et géré :** create-next-app refuse un dossier déjà rempli. Comme le prompt l'exigeait, l'IA a généré le projet dans un dossier temporaire, puis l'a copié sans écraser mes fichiers .md.

**Vérification :**
- J'ai relu les codes couleurs dans app/globals.css : ils correspondent exactement à REGLES_DESIGN.md.
- J'ai contrôlé les dépendances de package.json. Le paquet au nom inhabituel « cn » vient du dépôt officiel de shadcn-ui : ce n'est pas une bibliothèque inventée.
- J'ai affiché la page sur http://localhost:3000.

**Points restants signalés par l'IA :** la page d'exemple de Next.js contient encore deux gris hors palette, et le bouton shadcn d'exemple fait 32 px de haut au lieu de 48 px. Les deux seront traités à l'étape 5.

**Ce que j'en retiens :** préciser les interdits (« ne crée aucune page », « ne fais aucun commit ») garde l'IA dans le périmètre demandé.

---

## Entrée 3 — Composants de base avec la méthode CREATE (étape 5a)

- **Étape du projet :** étape 5, structure et composants de base
- **Date :** 30 novembre 2026
- **Type :** l'un de mes meilleurs prompts (méthode CREATE imposée par le cahier des charges)

**Prompt :** structuré en CREATE :
- [C] rôle : développeur front-end spécialisé en design systems ;
- [R] demande : bouton en 3 variantes avec version inversée, titres, conteneur, section, carte de projet, et une page provisoire de démonstration ;
- [E] exemples de valeurs tirées de REGLES_DESIGN.md ;
- [A] ajustements : adapter le bouton shadcn existant, contenus fictifs, préférence « réduire les animations » ;
- [T] format : TypeScript commenté en français, sans commit ;
- [E] extras : lister les valeurs avant de coder, expliquer les tests, interdits.

**Résultat obtenu :** 5 composants et une page de démonstration. Avant de coder, l'IA a listé les valeurs qu'elle appliquait. Elle a mesuré le rendu dans le navigateur sur mobile (375 px) et sur ordinateur (1280 px).

**Problème rencontré, détecté par l'IA elle-même :** sur fond Bordeaux, les liens des cartes s'affichaient en Rose bordeaux, ce que REGLES_DESIGN.md interdit (contraste de 1,4 : 1). La cause était un conflit entre classes CSS. L'IA l'a corrigé pendant sa propre vérification.

**Problème repéré à ma relecture :** au survol, le bouton inversé passait en Rose bordeaux sur fond Bordeaux, presque invisible.

**Prompt amélioré :** « Sur fond Bordeaux, au survol, le bouton principal inversé doit passer en fond Blanc cassé avec texte Bordeaux. Ne modifie rien d'autre. »

**Vérification :** captures sur ordinateur et en mode mobile (F12, barre d'outils des appareils) : les boutons ont des coins de 4 px, les titres sont en Bricolage Grotesque, les cartes s'affichent sur une seule colonne en mobile.

**Ce que j'en retiens :** les fichiers de règles servent aussi de grille de contrôle, à l'IA comme à moi. Une règle écrite (« jamais de Rose bordeaux sur Bordeaux ») permet de détecter une erreur qu'on n'aurait pas forcément vue.

---

## Entrée 4 — Étape 5b : navigation et pied de page (30 novembre 2026)

- **Outil :** Claude Code
- **Type :** l'un de mes meilleurs prompts (structure du cahier des charges, section 9)

**Préparation :** mes 12 logos SVG d'origine avaient tous un fond plein, et certains utilisaient du noir pur, interdit par REGLES_DESIGN.md. Les versions utilisées sur le site ont été obtenues en retirant uniquement le rectangle de fond et en recadrant la zone vide autour du logo. Les tracés et les couleurs sont restés identiques. Les versions en noir ont été écartées.

**Prompt :** structuré en 6 parties : contexte, règles à lire, objectif (navigation fixe, 5 liens, menu mobile plein écran sur Bordeaux, pied de page Bordeaux avec logo Crème, e-mail et LinkedIn), contraintes (couleurs des règles, jamais de Rose sur Bordeaux, clavier, 180–250 ms, réduire les animations), critères d'acceptation (logo net, menu fermable de 3 façons, focus visible, console vide, build sans erreur) et interdits (ne pas toucher l'étape 5a, pas de sections, aucune bibliothèque, pas de commit avant validation).

**Résultat obtenu :** navigation et pied de page conformes. Pour le menu mobile, l'IA a réutilisé le composant Dialog déjà installé avec shadcn/ui, qui gère Échap, le blocage du défilement et le focus, plutôt que de tout recoder.

**Problèmes détectés par l'IA pendant ses tests :**
- dans le menu, le contour de focus clignotait en Rose pendant 200 ms avant de devenir Crème : la transition animait aussi la couleur du contour. Corrigé en limitant la transition à la couleur du texte ;
- un avertissement de préchargement du logo dans la console. Corrigé.

**Limite signalée par l'IA :** Lucide ne contient plus d'icônes de marques. Le lien LinkedIn est donc écrit en toutes lettres avec une flèche, ce qui respecte la règle « une seule bibliothèque d'icônes ».

**Vérification :** contrôle du code (couleurs, icônes, aucune bibliothèque ajoutée) et test dans le navigateur, en mode ordinateur et en mode mobile 375 px : menu opaque sur Bordeaux, fermeture avec Échap, console sans erreur. Commit 3a4a849.

**Ce que j'en retiens :** des critères d'acceptation précis (« se ferme de 3 façons », « console vide ») permettent à l'IA de se tester elle-même et de trouver des défauts invisibles à l'œil, comme un clignotement de 200 ms.

---

## Entrée 5 — Étape 6a : section Hero (30 novembre 2026)

- **Outil :** Claude Code
- **Type :** échec analysé (une vérification de l'IA s'est révélée fausse) et repositionnement

**Contexte :** avant d'écrire le prompt, j'ai corrigé mon positionnement. Mon métier principal est la communication digitale ; le design graphique est une compétence complémentaire. Le Hero devait le refléter.

**Prompt :** structure en 6 parties. Contenu exact imposé (titre « Communication digitale & stratégie de contenu », accroche, ligne complémentaire sur le design, 5 domaines dans mon ordre de priorité). Contraintes : un seul H1, aucune image, ne rien inventer (aucun chiffre, aucune référence client). Critères : titre sans débordement à 375 et 1280 px, clavier, contraste AA, build.

**Résultat obtenu :** Hero typographique conforme. Les textes sont regroupés dans une constante pour être reliés à l'Admin plus tard. Le « & » est en Rose bordeaux, détecté automatiquement.

**Problème découvert :** en testant le bouton « Voir mes projets », l'IA a constaté que la section passait sous la barre de navigation fixe. Or, à l'étape 5b, elle avait affirmé que ce comportement fonctionnait. Cause : le serveur de développement servait une ancienne version du CSS, si bien que le test précédent ne vérifiait pas réellement la règle.

**Correction :** la règle de décalage a été réécrite en CSS simple, puis vérifiée après redémarrage du serveur : 64 px en mobile, 80 px sur ordinateur.

**Limite signalée par l'IA :** sur un très petit écran (320 px, ancien iPhone SE), le mot « Communication » dépasse de la page. Confirmé lors de ma vérification. Décision à prendre, car la corriger demande une exception aux tailles de REGLES_DESIGN.md.

**Vérification :** contrôle du code et test dans le navigateur à 1280, 375 et 320 px. Commit 958c21b.

**Ce que j'en retiens :** une vérification affirmée par l'IA n'est pas une preuve. Un test doit être refait dans de bonnes conditions (serveur redémarré, page rechargée), et chaque nouvelle étape peut révéler un défaut de la précédente.

---

## Entrée 6 — Étape 6b : section À propos (30 novembre 2026)

- **Outil :** Claude Code
- **Type :** l'un de mes meilleurs prompts (contenu imposé mot pour mot, règles éditoriales inscrites dans les fichiers de règles)

**Préparation :** j'ai refusé le texte proposé et rédigé le mien, centré sur la communication digitale. J'ai ensuite inscrit mes règles éditoriales dans REGLES_PROJET.md (fil conducteur communication digitale, graphisme complémentaire, aucune invention, exclusion d'un projet) et créé CONTENU_SOURCE.md, source unique de tous les textes du site.

**Prompt :** structure en 6 parties, avec la consigne « contenu à reprendre MOT POUR MOT, ne rien ajouter » et la demande de relire la nouvelle rubrique éditoriale.

**Résultat obtenu :** section fond Bordeaux, texte Crème, mise en page éditoriale en deux colonnes sur ordinateur. Le texte affiché est identique, mot pour mot, à celui fourni (vérifié dans le navigateur). L'IA a aussi créé un composant d'apparition au défilement, réutilisable pour les sections suivantes.

**Problèmes détectés par l'IA pendant ses tests :** le glissement ne s'animait pas (la transition visait la mauvaise propriété CSS pour Tailwind 4), et sur mobile l'apparition se déclenchait trop tard, laissant un grand vide. Elle a aussi constaté qu'un défilement simulé par script ne déclenchait pas l'apparition, et a refait le test avec un vrai défilement.

**Vérification :** texte comparé mot pour mot, rendu contrôlé à 1280 px et en mobile. Commit a560902.

**Ce que j'en retiens :** c'est moi qui définis l'identité et le contenu ; l'IA met en forme. Inscrire ces décisions dans les fichiers de règles évite de les répéter à chaque prompt.

---

## Entrée 7 — Étape 6d : section Projets (30 novembre 2026)

- **Outil :** Claude Code
- **Type :** l'un de mes meilleurs prompts (source unique de contenu + modification de composant expliquée avant d'être faite)

**Préparation :** j'ai défini moi-même la sélection définitive de 5 projets, leur catégorie (expérience professionnelle, projet personnel, projet académique) et leur statut réel (en cours, stage en cours, en conception). Six autres projets sont masqués. Les fiches ont été rédigées dans CONTENU_SOURCE.md à partir de mes indications, sans ajout. Pour JOJ Dakar 2026, la mention « Projet académique, non officiel » est obligatoire, afin de ne pas laisser croire à une commande du comité d'organisation.

**Prompt :** structure en 6 parties. Points clés : fichier de données séparé qui suit la future table Supabase ; textes repris mot pour mot ; consigne « si le composant CarteProjet doit changer, explique la modification minimale AVANT de la faire » ; aucun projet présenté comme lancé.

**Résultat obtenu :** 5 cartes sur fond Bordeaux, avec catégorie et statut. L'IA a d'abord expliqué pourquoi la carte devait évoluer (pas d'emplacement pour la catégorie, liens uniquement externes, libellé d'accessibilité inadapté), puis n'a ajouté que des options facultatives. Elle a vérifié automatiquement 56 textes par rapport à la source.

**Problème anticipé par l'IA :** la table projets prévue dans REGLES_PROJET.md ne contient pas les colonnes catégorie, rôle, résumé, contributions, domaines et mention. À corriger à l'étape 8 (schéma de base de données).

**Vérification :** textes des 5 cartes comparés à CONTENU_SOURCE.md, rendu contrôlé à 1280 px. Commit 6ea9bfb.

**Ce que j'en retiens :** demander à l'IA d'expliquer une modification avant de la faire me permet de garder le contrôle sur les composants déjà validés.

---

## Entrée 8 — Prototype construit avant le cadrage (2 décembre 2026)

- **Outil :** Claude Code
- **Type :** échec analysé

**Ce qui s'est passé :** plusieurs versions du prototype ont été rejetées. Le rendu faisait « PowerPoint », le visage de la mascotte était coupé, et le logo et la typographie avaient été oubliés.

**Cause :** on a construit l'interface avant d'avoir fixé la direction et les références.

**Correction :** j'ai d'abord fixé la direction dans DIRECTION_MOUVEMENT.md (références, mouvement, mise en scène de chaque section), puis j'ai validé une maquette de référence, docs/maquette/prototype-v3.html. J'ai ensuite fixé l'ordre de construction dans PLAN_CONSTRUCTION.md. Ces trois documents ont été validés le 2 décembre 2026.

**Ce que j'en retiens :** cadrer d'abord (références, mouvement, contenus), prototyper ensuite, coder enfin.

# DIRECTION_MOUVEMENT.md — Portfolio FABIS

> Statut : **VALIDÉ par Fatou le 2 décembre 2026**
> Maquette de référence : [docs/maquette/prototype-v3.html](docs/maquette/prototype-v3.html) (référence de rendu, à reconstruire en composants, pas à copier).
> Référence d'expérience : vidéo « Hi, I'm Hanna » (portfolio à personnage 3D animé).
> Ce document complète REGLES_DESIGN.md (identité), REGLES_PROJET.md (règles) et CONTENU_SOURCE.md (textes).
> Il ne modifie ni l'identité, ni les contenus, ni le logo, ni la mascotte : il décrit **la mise en scène et le mouvement**.

---

## 1. Intention

FABIS est un **univers digital continu**, pas une suite de diapositives.
Le visiteur ne « passe pas d'écran en écran » : il descend dans un espace où les sections **glissent les unes sur les autres**, où le texte **se révèle au rythme du défilement**, et où une **mascotte vivante** l'accompagne.

### Ce que l'on retient de la référence
1. **Un titre fort par section**, très gras, très grand, et peu de texte autour.
2. **Une seule couleur d'accent** pour les numéros, les boutons et les éléments actifs : le **rose bordeaux**.
3. **Des panneaux qui se recouvrent** (coins arrondis en haut, qui glissent par-dessus la section précédente) : c'est la source principale de l'immersion.
4. **Une révélation progressive** : on découvre le contenu, on ne le subit pas d'un bloc.
5. **Des visuels de projets omniprésents**, avant même la section Projets.
6. **Un personnage vivant** dès l'accueil.

### Ce que l'on refuse
- Des sections pleine hauteur qui « s'enclenchent » comme des diapositives.
- Des grilles de cartes alignées sans hiérarchie.
- Des animations décoratives qui n'apportent rien à la lecture.
- Un gabarit de portfolio générique.

---

## 2. Principes de continuité (anti-diaporama)

| Principe | Application |
|---|---|
| **Chevauchement** | Chaque section commence **sous** la précédente et la recouvre en montant (panneau à coins arrondis de 36 px en haut, ombre de contact légère). Jamais de coupure nette entre deux fonds. |
| **Pas d'accrochage** | Aucun défilement par « pages ». Défilement libre et fluide (voir § 9, défilement adouci). |
| **Fil visuel** | Les mêmes éléments reviennent : la fleur FABIS (pétales du logo), le rose bordeaux, la mascotte. Le visiteur reconnaît le même univers du début à la fin. |
| **Transitions liées au défilement** | Les changements (couleur de fond, taille du titre, position de la mascotte) suivent la molette en continu (« scrub »), au lieu de se déclencher d'un coup. |
| **Profondeur constante** | Trois plans partout : lumière de fond, contenu, premier plan (mascotte, objets). Chaque plan bouge à une vitesse différente. |

---

## 3. Langage visuel

### Typographie
- **Titres de section** : Bricolage Grotesque 800, très grands (clamp 56 → 180 px), interligne 0,9, légèrement resserrés (−2 %).
- **Effet de relief** sur les titres de section : une **extrusion douce** obtenue par plusieurs ombres de texte décalées en bordeaux (rendu « 3D » comme les titres « SERVICES » et « PROJECT » de la référence), jamais sur le texte courant.
- **Titre de l'accueil** : plein, crème, sur toute la largeur, la mascotte passe **devant**.
- **Texte courant** : DM Sans 16–18 px, 70 caractères maximum par ligne, beaucoup d'espace autour.
- **Mots clés** : dans les textes révélés, certains mots passent du crème au rose bordeaux au moment où ils apparaissent.

### Contrastes et espace
- Alternance **sombre / clair** : bleu nuit → crème → bleu nuit → crème → bordeaux profond.
- Une zone d'attention par écran : le reste est calme (beaucoup de vide, alignements stricts).
- Lecture en **Z** sur l'accueil (logo → menu → titre → mascotte → phrase → bouton), en **F** dans les sections de contenu.

### Lumière
- Halos flous bordeaux et rose sur bleu nuit, **uniquement en fond**, qui respirent lentement (8 à 12 s).
- **Néon** derrière la mascotte : une lueur rose sur le contour des épaules et des cheveux.

---

## 4. Direction de mouvement (grammaire commune)

| Élément | Mouvement | Durée / courbe |
|---|---|---|
| Titres de section | Les lettres montent depuis un masque, une par une | 0,9 s, décalage 0,03 s par lettre, courbe expo.out |
| Paragraphes | Ligne par ligne, depuis un masque | 0,8 s, décalage 0,08 s par ligne, power3.out |
| Numéros 01, 02… | Compteur qui défile jusqu'à sa valeur, en rose bordeaux | 0,6 s |
| Images | Apparition par un masque qui s'ouvre + léger zoom arrière (1,15 → 1) | 1,1 s, expo.out |
| Boutons | Magnétiques : ils suivent légèrement le curseur | retour élastique 0,6 s |
| Panneaux | Montent par-dessus la section précédente, liés au défilement | scrub 0,6 |
| Fond | La couleur glisse d'une section à l'autre, liée au défilement | scrub |

**Règle d'or** : une animation sert toujours à **guider la lecture** (ordre d'apparition = ordre d'importance). Au-delà de 3 éléments qui bougent en même temps dans un écran, on en retire.

---

## 5. Mise en scène section par section

### 0. Ouverture (1,5 s maximum, une fois par visite)
- Les 6 pétales du logo arrivent, s'assemblent en fleur, le mot FABIS apparaît, puis le rideau monte et révèle l'accueil.
- Bouton « Passer » ; supprimée si « réduire les animations » est activé.

### 1. Accueil
- **Composition** : menu discret en haut ; titre géant **« MOI, C'EST FATOU »** sur toute la largeur ; **la mascotte animée au centre, devant le titre**, en buste complet, **jamais rognée** (marge autour des épaules et de la chevelure) ; en bas à gauche, « Communication digitale & stratégie de contenu, à Dakar » ; en bas à droite, bouton « Me contacter ».
- **Entrée** : les lettres du titre montent, la mascotte apparaît par un fondu avec une légère montée, puis la phrase et le bouton.
- **Souris** : la mascotte s'incline très légèrement vers le curseur (± 6°), le titre glisse dans le sens opposé (effet de profondeur).
- **Défilement** : le titre remonte plus lentement que la page, la mascotte réduit légèrement et s'efface pendant que la section suivante monte par-dessus.

### 2. Bande de réalisations
- Deux rangées de visuels de projets qui défilent en sens inverse, **légèrement inclinées en perspective** puis qui se redressent en entrant à l'écran.
- La vitesse augmente avec la vitesse de défilement. Au survol, la rangée ralentit et l'image survolée se met en avant.

### 3. À propos (bleu nuit)
- Titre « À propos » avec relief ; texte révélé ligne par ligne, mots clés qui passent au rose.
- **Mascotte « montre du doigt »** qui entre par le côté et pointe vers le texte, avec un léger flottement.
- Quelques **pétales de la fleur FABIS** flottent en arrière-plan, à des profondeurs différentes (parallaxe).
- Repères en pastilles ; bouton « Télécharger mon CV » magnétique.

### 4. Ce que je fais (panneau crème qui recouvre)
- Titre avec relief en bordeaux.
- Liste **01 à 04** : grands numéros rose bordeaux ; chaque domaine apparaît l'un après l'autre.
- **Au survol ou au clic, un domaine s'ouvre** et révèle ses points (les autres restent fermés) : on garde la page légère et on invite à explorer.
- Ta méthode en 3 temps : *comprendre le besoin → construire la stratégie → donner forme*, présentée comme un fil qui se dessine au défilement.
- **Outils** : pastilles qui défilent lentement en bandeau ; au survol, une pastille s'agrandit.

### 5. Projets (panneau bleu nuit qui recouvre)
- **Mascotte au bureau** en introduction de la section.
- **Cartes qui s'empilent** : chaque projet se fixe à l'écran, puis le suivant monte par-dessus pendant que le précédent recule légèrement (réduction et assombrissement).
- Carte : grand numéro rose, catégorie et statut, nom, résumé, 2 ou 3 visuels qui s'ouvrent par un masque, bouton « Voir le projet ».
- Au survol d'un visuel, le curseur devient une bulle « Voir ».

### 6. Parcours (panneau crème)
- Une ligne verticale se dessine avec le défilement ; chaque expérience ou formation apparaît quand la ligne l'atteint.
- Les dates restent fixées à gauche pendant la lecture.

### 7. Contact (bordeaux profond)
- Titre géant « On en parle ? » qui se compose lettre par lettre.
- **Mascotte qui salue** (vidéo ou image avec un léger balancement).
- Formulaire épuré : les libellés montent au moment de la saisie ; message de confirmation animé.

### Page 404
- Mascotte surprise, titre « Oups », bouton de retour à l'accueil.

---

## 6. La mascotte

Ressources existantes (ne pas recréer) : visages (sourire, surprise, clin d'œil, regards), poses (bureau, salut, montre du doigt), et la **future vidéo animée** générée par Fatou.

| Moment | Ressource | Comportement |
|---|---|---|
| Accueil | **Vidéo animée en boucle** | Lecture en boucle silencieuse ; inclinaison légère vers le curseur ; lueur néon derrière |
| À propos | Pose « montre du doigt » | Entrée latérale, flottement lent (± 6 px, 4 s) |
| Projets | Pose « bureau » | Apparition au début de la section, parallaxe légère |
| Contact | Pose « salut » (ou vidéo) | Balancement de la main ou lecture du clip au moment où la section apparaît |
| 404 | Visage « surprise » | Apparition avec un petit rebond |

Règles :
- **Jamais rognée** : toujours une marge autour de la tête et des épaules.
- **Une seule mascotte visible à la fois.**
- Mouvements subtils : elle vit, elle ne fait pas le spectacle.

### Spécifications de la vidéo
- Buste complet avec marge, fond **vert uni (#00FF00)** pour le détourage, 1080 × 1080 ou 1080 × 1350, 24 ou 30 images par seconde, 5 à 8 s, **boucle parfaite** (dernière image = première).
- Livraison sur le site : WebM avec transparence (Chrome, Firefox, Edge) + MP4 compatible Safari, image de repli (poster) pour le chargement et pour « réduire les animations ».

---

## 7. Profondeur et 3D

- **Trois plans** dans chaque section : lumière de fond (lent), contenu (normal), premier plan (rapide).
- **Perspective CSS** sur la bande de réalisations et les cartes de projets (inclinaison qui se redresse).
- **Inclinaison au survol** des visuels de projets (± 5°), avec reflet lumineux qui suit la souris.
- **Relief typographique** sur les titres de section.
- Pas de moteur 3D lourd : tout est obtenu en CSS 3D et GSAP, pour rester rapide.

---

## 8. Navigation et curseur

- Menu fixe discret, qui se masque quand on descend et réapparaît quand on remonte.
- Indicateur de progression : une fine ligne rose en haut de l'écran.
- **Curseur personnalisé** (ordinateur uniquement) : un point crème qui grossit sur les éléments cliquables et affiche un mot (« Voir », « Écrire »).
- Les liens du menu font défiler doucement jusqu'à la section.
- Sur mobile : mêmes contenus, animations allégées (pas de curseur, pas d'empilement si gênant).

---

## 9. Choix techniques (sur le projet Next.js existant)

| Besoin | Outil | Statut |
|---|---|---|
| Animations et minutage | **GSAP** + `@gsap/react` | Validé par Fatou |
| Animations au défilement | **ScrollTrigger** (inclus dans GSAP) | Validé |
| Découpage des textes en lettres et lignes | **SplitText** (inclus dans GSAP, gratuit) | Inclus dans GSAP |
| Défilement adouci | **Lenis** | **À valider par Fatou** (nouvelle bibliothèque) |
| Vidéo de la mascotte | Balise vidéo native (WebM + MP4) | Aucun ajout |

---

## 10. Accessibilité et performance (non négociable)

- « Réduire les animations » : tout s'affiche directement, la vidéo est remplacée par son image fixe.
- Contrastes WCAG AA ; navigation entièrement possible au clavier ; focus visible.
- Vidéos chargées seulement quand nécessaire ; images en WebP ; objectif **Lighthouse ≥ 90**.
- Seules les propriétés légères sont animées (transformations et opacité).

---

## 11. Reconstruction du site

- **On repart d'une page vierge**, dans le **même projet et le même dépôt GitHub** : l'historique des commits reste visible pour le jury, et le changement de direction est expliqué dans le journal.
- On conserve : REGLES_DESIGN.md, REGLES_PROJET.md, CONTENU_SOURCE.md, ce document, les logos, la mascotte, la configuration (Next.js, Tailwind, polices, couleurs).
- On construit **une section à la fois**, dans l'ordre : ouverture → accueil → bande de réalisations → À propos → Compétences → Projets → Parcours → Contact → 404, avec validation de Fatou et un commit après chaque étape.

## 12. Ce qu'il manque pour commencer

1. La **vidéo animée** de la mascotte (indispensable pour l'accueil).
2. Les **visuels des projets** (indispensables pour la bande et les cartes).
3. Le **CV en PDF**.
4. La réponse sur **Lenis** (défilement adouci).

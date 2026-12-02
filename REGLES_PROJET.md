# REGLES_PROJET.md

> Portfolio FABIS · Règles techniques
> **Statut : BROUILLON v0, à valider par Fatou.**
> Règle pour l'IA : lis ce fichier ET REGLES_DESIGN.md avant chaque tâche. En cas de doute, demande avant d'agir.

---

## 1. Stack technique retenue

Stack recommandée par le cahier des charges, sans modification :

| Domaine | Technologie |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Style | Tailwind CSS, configuré uniquement avec les valeurs de REGLES_DESIGN.md |
| Composants | shadcn/ui |
| Icônes | Lucide (`lucide-react`), seule bibliothèque autorisée |
| Animations | GSAP + ScrollTrigger (`gsap`, `@gsap/react`) **[accord de Fatou, 2 décembre 2026]** |
| Défilement adouci | Lenis (`lenis`) **[accord de Fatou, 2 décembre 2026]** |
| Base de données | Supabase (PostgreSQL) |
| Authentification | Supabase Auth (un seul compte administrateur) |
| Stockage de fichiers | Supabase Storage (photos, images de projets, CV en PDF) |
| Connexion à Supabase | `@supabase/ssr` (session par cookies, compatible App Router) |
| Validation des données | Zod, côté formulaire ET côté serveur **[PROPOSITION]** |
| Versionnement | Git + GitHub |
| Hébergement | Vercel |
| Outil de vibe coding | Claude Code |

**Aucune autre bibliothèque ne doit être ajoutée sans l'accord explicite de Fatou.**

## 2. Structure des dossiers **[PROPOSITION]**

```
/
├── CLAUDE.md               ← lu automatiquement par Claude Code
├── REGLES_DESIGN.md
├── REGLES_PROJET.md
├── README.md
├── JOURNAL_PROMPTS.md
├── app/
│   ├── (public)/           ← pages visibles par tous
│   │   ├── page.tsx        ← accueil (Hero, À propos, Compétences, Projets, Parcours, Contact)
│   │   └── projets/[slug]/ ← page de détail d'un projet
│   ├── admin/
│   │   ├── login/          ← page de connexion
│   │   └── (protege)/      ← toutes les pages admin, protégées
│   └── not-found.tsx       ← page 404 personnalisée
├── components/
│   ├── ui/                 ← composants shadcn/ui
│   ├── public/             ← sections du site public
│   └── admin/              ← modules de l'admin
├── lib/
│   ├── supabase/           ← clients Supabase (navigateur, serveur)
│   └── validations/        ← schémas Zod
├── types/                  ← types TypeScript
└── supabase/
    └── migrations/         ← scripts SQL des tables et des règles RLS
```

## 3. Conventions de code **[PROPOSITION]**

- **Fichiers et dossiers :** en minuscules avec tirets (`carte-projet.tsx`).
- **Composants React :** en PascalCase (`CarteProjet`).
- **Tables et colonnes de la base :** en français, sans accents, en snake_case (`liens_sociaux`, `date_debut`), comme dans le cahier des charges.
- **Commentaires :** en français, courts, pour expliquer le « pourquoi ».
- **Messages de commit :** en français, au format `type: description`. Exemples : `feat: section Hero`, `fix: validation du formulaire de contact`, `docs: README`.
- **Un commit après chaque étape validée.**

## 4. Règles de sécurité

1. **Aucun secret dans le code, sur GitHub ni dans un prompt.**
   - Les clés vont dans `.env.local` en local et dans les réglages Vercel en ligne.
   - `.env.local` figure dans `.gitignore`.
   - La clé `service_role` de Supabase n'est jamais utilisée dans le code envoyé au navigateur.
2. **L'accès à l'Admin est protégé :**
   - toute adresse `/admin` (sauf `/admin/login`) redirige vers la connexion si l'administrateur n'est pas connecté ;
   - la vérification se fait côté serveur, pas seulement dans l'interface.
3. **Les règles de sécurité par ligne (RLS) sont activées sur TOUTES les tables :**
   - le public lit uniquement le contenu publié ;
   - seul l'administrateur connecté crée, modifie ou supprime ;
   - le public peut seulement *ajouter* un message de contact, jamais lire les messages.
4. **Les saisies sont validées côté formulaire ET côté serveur** (Zod).
5. **Les images envoyées sont limitées :** JPG, PNG ou WebP uniquement, 2 Mo maximum par fichier **[PROPOSITION]**. Le CV est accepté en PDF uniquement, 5 Mo maximum **[PROPOSITION]**.
6. **Le formulaire de contact est protégé contre le spam :** champ piège invisible (honeypot) et limite de fréquence d'envoi **[PROPOSITION]**.
7. **Les messages d'erreur sont neutres :** aucune information technique (requête SQL, nom de table, trace d'erreur) n'est affichée.
8. **Les données personnelles réelles sont uniquement celles de Fatou.**

## 5. Modèle de données et règles de gestion du contenu

Tables (d'après le cahier des charges, section 7) :

| Table | Contenu |
|---|---|
| `profil` | nom, titre, accroche, photo, texte « à propos », e-mail, WhatsApp, URL du CV |
| `competences` | nom, catégorie, niveau, icône, ordre d'affichage |
| `projets` | titre, slug, description courte, description longue, images, technologies, lien démo, lien code, statut publié/masqué, ordre |
| `experiences` | intitulé, organisation, dates, description, type (expérience ou formation) |
| `liens_sociaux` | réseau, URL, ordre |
| `messages` | nom, e-mail, message, date, statut lu/non lu |
| `apparence` | couleur d'accent (parmi celles autorisées), thème clair/sombre |
| `seo` | titre du site, description, image de partage |

Règles de gestion (obligatoires) :

- Seul l'administrateur connecté peut créer, modifier ou supprimer du contenu.
- Le public peut lire uniquement ce qui est publié.
- Un projet masqué n'apparaît jamais sur le site public, y compris par son adresse directe.
- Toute suppression demande une confirmation.
- Les champs obligatoires sont validés côté formulaire et côté serveur.
- **Tout contenu visible sur le site public doit être modifiable depuis l'Admin, sans toucher au code.**

### Fonctionnalités Admin ajoutées par le coach **[OBLIGATOIRE, consigne du 2 décembre 2026]**

Ces fonctionnalités s'ajoutent au cahier des charges du PDF. Elles sont obligatoires.

1. **Gestion personnelle des cours et ressources**
   - Uploader ses propres supports de cours, documents et fichiers pédagogiques.
   - Ajouter des ressources externes sous forme de liens (YouTube, articles, tutoriels, plateformes de formation, etc.).
   - Organiser les ressources par module, thématique et compétence.
   - Consulter, modifier et supprimer ses ressources depuis l'Admin.
2. **Mode maintenance** : l'activer ou le désactiver depuis l'Admin.
3. **Badge de statut sur le profil** : en poste, en stage, disponible, ou disponible en freelance.
4. **Gestion des certifications et attestations**
   - Ajouter des certifications obtenues.
   - Uploader les attestations et certificats.
   - Ajouter un lien de vérification (champ facultatif).
   - Indiquer la date d'obtention.
   - Choisir les certifications affichées sur le portfolio.

Tables et stockage **[PROPOSITION, à valider avant de coder]** :

| Table | Contenu |
|---|---|
| `ressources` | titre, type (fichier ou lien), URL du fichier (Supabase Storage) ou lien externe, module, thématique, compétence, description, date |
| `certifications` | intitulé, organisme, date d'obtention, URL de l'attestation (Supabase Storage), lien de vérification (facultatif), affichée sur le portfolio (oui/non), ordre |
| `parametres_site` | mode maintenance (oui/non), message de maintenance |
| `profil` (ajout) | statut : `en_poste`, `en_stage`, `disponible`, `disponible_freelance` |

Règles associées :
- Les fichiers sont stockés dans Supabase Storage ; types et tailles de fichiers limités et vérifiés côté serveur.
- Les ressources sont privées (visibles seulement dans l'Admin) sauf décision contraire de Fatou.
- En mode maintenance, le site public affiche une page de maintenance ; l'Admin et `/admin/login` restent accessibles.
- Seules les certifications marquées « affichée » apparaissent sur le site public.

### Positionnement et règles éditoriales **[VALIDÉ le 30 novembre 2026]**

- **Fil conducteur :** la communication digitale (stratégie de contenu, community management, gestion et animation des réseaux sociaux, création de contenu) est le métier principal présenté dans tout le portfolio.
- **Graphisme :** le design graphique est présenté comme une compétence complémentaire. Il apparaît dans les compétences et les réalisations, sans jamais prendre le dessus sur la communication digitale.
- **Aucune invention :** ne jamais inventer de missions, de responsabilités, de résultats, de chiffres, de dates ou de références clients. Seuls les textes fournis par Fatou sont utilisés.
- **Source unique du contenu :** CONTENU_SOURCE.md, fourni par Fatou. Tout texte du site (parcours, domaines, projets, outils, langues) en est tiré ou validé par Fatou. Les projets académiques ou conceptuels sont toujours présentés comme tels.
- **Exclusion :** Murid Pro Shop ne doit apparaître nulle part (textes, cartes de projets, exemples de réalisations, données de démonstration).

## 6. Règles de travail avec l'IA

- **Un prompt = une tâche.** Ne jamais générer plusieurs sections ou modules à la fois.
- **Avant de coder :** expliquer brièvement ce qui va être modifié.
- **Après chaque tâche :** expliquer ce qui a changé et comment le tester.
- **En cas d'erreur :** diagnostiquer et expliquer la cause AVANT de modifier le code.
- **Toujours rester dans le périmètre demandé.**

## 7. Interdits

L'IA n'a PAS le droit de :

- modifier un autre module ou une autre section que celui demandé ;
- supprimer un fichier, une table ou des données sans confirmation explicite ;
- ajouter une bibliothèque sans accord ;
- écrire une clé, un mot de passe ou un secret dans le code ;
- désactiver les règles RLS, même « temporairement » ;
- contourner une erreur en supprimant une vérification de sécurité ;
- faire un commit ou un push sans que Fatou l'ait demandé ;
- déroger aux règles de REGLES_DESIGN.md.

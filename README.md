# 🎲 AniGame

🌐 **Site : https://jk-asfc.github.io/anigame/**

**La banque de jeux des animateurs/ices de colo.** Des règles prêtes à l'emploi pour les activités et les veillées, classées par catégorie, âge, nombre de joueurs et lieu, plus des jeux et outils jouables directement en ligne.

Le site s'utilise dans le navigateur et s'installe comme une application sur Android, iPhone, iPad, PC et Mac. Il fonctionne ensuite hors connexion, ce qui est pratique en colo quand le réseau ne passe pas.

## Contenu

| Partie | Description |
|---|---|
| 📚 **Banque de jeux** | 278 fiches (jeux et chants), avec recherche et filtres : catégorie, activité ou veillée, intérieur ou extérieur, tranche d'âge (3-6, 6-10, 8-12, 12-14, 14-17 ans), nombre de joueurs, jeux ou chants. Les jeux complexes (loup-garou, murder party, Fort Boyard…) ont des explications détaillées. |
| 🖨️ **Fiches à imprimer ou à partager** | Chaque fiche s'imprime en A4 ou s'enregistre en PDF, s'envoie sur WhatsApp (texte mis en forme) ou s'exporte en image. Le bouton « Imprimer ces fiches » crée un livret avec tous les jeux filtrés. |
| 🎮 **Jeux en ligne** | Tableau des scores (2 à 8 équipes), tirage d'équipes, tireur de lettres et de mots avec chrono, et bientôt le **Burger Quiz**. |
| ➕ **Proposer un jeu** | Formulaire qui génère la fiche à ajouter à la banque. |

Les 13 catégories sont : Brise-glace, Sportif, Grand jeu, Calme & réflexion, Expression & théâtre, Déduction & rôles, Musique, Coopération, Jeu télé, Enquête & escape, Nature & sciences, Manuel & créatif, Petits jeux, petits chants (PJPC).

## Installer l'application

| Appareil | Comment faire |
|---|---|
| **Android** (Chrome) | Ouvrir le site, puis appuyer sur **📲 Installer** en haut, ou passer par le menu ⋮ et **Installer l'application**. |
| **iPhone / iPad** (Safari) | Appuyer sur **Partager ⬆️** puis **Sur l'écran d'accueil**. Le bouton 📲 du site rappelle la marche à suivre. |
| **PC Windows / Linux** (Chrome, Edge) | Cliquer sur l'icône d'installation dans la barre d'adresse, ou sur **📲 Installer l'appli**. |
| **Mac** | Avec Chrome ou Edge : comme sur PC. Avec Safari (macOS 14 et plus) : menu **Fichier** puis **Ajouter au Dock**. |

## Mise en ligne avec GitHub Pages

1. Sur GitHub, ouvrir **Settings → Pages**.
2. Dans **Source**, choisir **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, et enregistrer.
3. Le site est publié après une à deux minutes sur `https://<utilisateur>.github.io/anigame/`.

Il n'y a aucune étape de build : ce sont des fichiers HTML, CSS et JS simples. On peut aussi ouvrir `index.html` directement en local, mais l'installation en appli et le mode hors ligne ne marchent qu'en ligne (HTTPS).

## Structure

```
anigame/
├── index.html              Banque de jeux (recherche + filtres)
├── jeu.html                Fiche d'un jeu (jeu.html?id=…)
├── contribuer.html         Formulaire « Proposer un jeu »
├── data/jeux.js            ⭐ Fiches de jeux de base
├── data/jeux-drive.js      Fiches tirées du Drive LudoVALT (règles réécrites)
├── data/jeux-web.js        Jeux classiques de colo (repérés sur le web)
├── data/jeux-ages.js        Jeux ajoutés pour équilibrer les tranches d'âge
├── data/pjpc.js            Petits jeux, petits chants (jeux sans matériel + chants)
├── data/jeux-details.js    Explications détaillées (rôles, scripts, exemples)
├── imprimer.html           Livret de fiches à imprimer
├── en-ligne/               Jeux et outils jouables
│   ├── scores.html
│   ├── equipes.html
│   ├── tirage.html
│   └── burger-quiz/        Emplacement réservé au Burger Quiz
├── assets/
│   ├── style.css           Styles responsive (téléphone → vidéoprojecteur)
│   ├── app.js              Logique commune
│   ├── pwa.js              Installation en application
│   └── icons/
├── manifest.webmanifest    Déclaration de l'appli
└── sw.js                   Mode hors ligne
```

## Base de données (Supabase, offre gratuite)

Le site est relié à une base Supabase (projet `anigame`, hébergé à Paris). Le fichier `data/jeux.js` sert de copie de secours quand il n'y a pas de réseau.

| Table | Rôle | Ce que le public peut faire |
|---|---|---|
| `jeux` | La banque de jeux | Lire les jeux publiés |
| `propositions` | Jeux envoyés depuis « Proposer un jeu » | Envoyer, sans pouvoir relire |
| `salles` | Scores et tirages d'équipes partagés par code | Lire et écrire une salle seulement s'il connaît son code (fonctions `lire_salle` / `sauver_salle`) |

Pour **valider un jeu proposé** :

1. Ouvrir le projet sur supabase.com, puis **Table Editor → propositions** pour relire le jeu.
2. Dans **SQL Editor**, lancer `select publier_proposition('<id de la proposition>');`. Le jeu apparaît aussitôt sur le site.
3. Pour refuser un jeu : `update propositions set statut = 'refuse' where id = '<id>';`

Pour **modifier ou masquer un jeu**, passer par **Table Editor → jeux** (colonne `publie` à `false` pour le masquer).

> ⚠️ L'offre gratuite met le projet en pause après 7 jours sans aucune visite. On le réveille d'un clic depuis le tableau de bord Supabase.

## Ajouter un jeu

Voir [CONTRIBUTING.md](CONTRIBUTING.md) et le modèle [docs/modele-jeu.md](docs/modele-jeu.md).

> ⚠️ Après chaque modification du site, augmenter `VERSION` dans `sw.js` (`anigame-v1` → `anigame-v2`…) pour que les applis installées récupèrent la mise à jour.

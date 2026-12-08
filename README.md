# 🎲 AniGame

🌐 **Site : https://jk-asfc.github.io/anigame/**

**La banque de jeux des animateurs de colo.** Des règles prêtes à l'emploi pour les activités et les veillées, classées par catégorie, âge, nombre de joueurs et lieu, plus des jeux et outils jouables directement en ligne.

Le site s'utilise dans le navigateur et s'installe comme une application sur Android, iPhone, iPad, PC et Mac. Il fonctionne ensuite hors connexion, ce qui est pratique en colo quand le réseau ne passe pas.

## Contenu

| Partie | Description |
|---|---|
| 📚 **Banque de jeux** | 35 fiches de jeux, avec recherche et filtres (catégorie, activité/veillée, intérieur/extérieur, âge, nombre de joueurs). Chaque fiche s'imprime. |
| 🎮 **Jeux en ligne** | Tableau des scores (2 à 8 équipes), tirage d'équipes, tireur de lettres et de mots avec chrono, et bientôt le **Burger Quiz**. |
| ➕ **Proposer un jeu** | Formulaire qui génère la fiche à ajouter à la banque. |

Les 9 catégories sont : Brise-glace, Sportif, Grand jeu, Calme & réflexion, Expression & théâtre, Déduction & rôles, Musique, Coopération, Jeu télé.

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
├── data/jeux.js            ⭐ Toutes les fiches de jeux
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

## Ajouter un jeu

Voir [CONTRIBUTING.md](CONTRIBUTING.md) et le modèle [docs/modele-jeu.md](docs/modele-jeu.md).

> ⚠️ Après chaque modification du site, augmenter `VERSION` dans `sw.js` (`anigame-v1` → `anigame-v2`…) pour que les applis installées récupèrent la mise à jour.

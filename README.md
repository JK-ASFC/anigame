# 🎲 AniGame

🌐 **Site : https://jk-asfc.github.io/anigame/**

**La banque de jeux des animateurs/ices de colo.** Des règles prêtes à l'emploi pour les activités et les veillées, classées par catégorie, âge, nombre de joueurs et lieu, plus des jeux et outils jouables directement en ligne.

Le site s'utilise dans le navigateur et s'installe comme une application sur Android, iPhone, iPad, PC et Mac. Il fonctionne ensuite hors connexion, ce qui est pratique en colo quand le réseau ne passe pas.

## Contenu

| Partie | Description |
|---|---|
| 📚 **Banque de jeux** | 278 fiches (jeux et chants), avec recherche et filtres : catégorie, activité ou veillée, intérieur ou extérieur, tranche d'âge (3-6, 6-10, 8-12, 12-14, 14-17 ans), nombre de joueurs, jeux ou chants. Les jeux complexes (loup-garou, murder party, Fort Boyard…) ont des explications détaillées. |
| 🖨️ **Fiches à imprimer ou à partager** | Chaque fiche s'imprime en A4 ou s'enregistre en PDF, s'envoie sur WhatsApp (texte mis en forme) ou s'exporte en image. Le bouton « Imprimer ces fiches » crée un livret avec tous les jeux filtrés. |
| 🎲 **Jeux de société** | Les règles de 228 jeux de société expliquées simplement, rangées par familles (cartes, dés, plateau, stratégie, ambiance, bluff, coopératifs, rapidité, adresse, petits, papier-crayon). |
| 🎮 **Jeux en ligne** | Tableau des scores (2 à 8 équipes), tirage d'équipes, tireur de lettres et de mots avec chrono, et le **Burger Quiz** (buzzers sur téléphone). |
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

## Thèmes

Le bouton 🎨 en haut de chaque page ouvre le choix du thème (33 thèmes, plus les modes « jour ou nuit », « saisons » et « au hasard »). Le choix est gardé sur l'appareil. Pour en ajouter un : une ligne dans `assets/themes.js`, puis `node outils/verifier-themes.js` pour contrôler la lisibilité.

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
├── data/grands-jeux-complets.js  Cinq grands jeux complets (fiches)
├── data/kits.js            Histoire, rôles, cartes, indices et points de ces grands jeux (`kit.html`)
├── data/moments.js         Attente, premier jour, calme, ados, saisons ; quantités des recettes (`RECETTES`)
├── data/chants-tempo.js    Rythme et gestes pour « Paroles en grand »
├── assets/fiche-plus.js    Sous chaque fiche : adapter, consignes en images, recette, paroles en grand
├── kit.html, moments.html  Kits à imprimer, et « Quel jeu, à quel moment ? »
├── data/jeux-details.js    Explications détaillées (rôles, scripts, exemples)
├── imprimer.html           Livret de fiches à imprimer
├── colo/                   Ma colo : outils de terrain (d'après Cap Séjour)
│   ├── colo.js             Les 23 outils de Cap Séjour, le tableau de bord et le menu
│   ├── outils-plus.js      Les 22 outils ajoutés (un bloc « outil(…) » chacun)
│   ├── coffre.js           Code d'ouverture, chiffrement, partage, fusion, effacement (chargé en premier)
│   ├── outils-equipe.js    Partager, Maintenant, Importer les enfants
│   ├── outils-sejour.js    Photos, téléphones, courriers, journal, messages, relais, inspection, diplômes, évacuation, carte, crise
│   ├── outils-jeux.js      Chasse au trésor, fil d'histoire, jeux selon la malle, liste de courses
│   ├── qr.js               QR codes (qrcode-generator 1.4.4, licence MIT)
│   ├── donnees.js          Listes et textes des outils
│   └── colo.css            Styles, limités à #colo, qui suivent le thème choisi
├── en-ligne/               Jeux et outils jouables
│   ├── scores.html
│   ├── equipes.html
│   ├── tirage.html
│   └── burger-quiz/        Page d'accueil du Burger Quiz (le jeu vit dans le dépôt JK-ASFC/burger-quiz)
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

## Comptes et modification des fiches

| Rôle | Ce qu'il ou elle peut faire |
|---|---|
| Visiteur/euse | Consulter, imprimer, partager, jouer, proposer un jeu, **demander un compte** (page 👤 Compte) |
| En attente | Compte créé, en attente de validation : mêmes droits qu'un visiteur |
| ✏️ Éditeur/ice | **Modifier** n'importe quelle fiche et **créer** de nouvelles fiches |
| 👑 Admin | Tout, plus **supprimer et restaurer** des fiches, **valider ou refuser** les comptes, changer les rôles, redéfinir un mot de passe, **publier ou refuser** les jeux proposés |

- Les droits sont vérifiés par la base (règles RLS), pas seulement par l'affichage.
- Chaque modification est archivée dans `jeux_historique` : on peut toujours revenir en arrière.
- Une fiche supprimée est seulement masquée et se restaure depuis l'espace admin.
- Pas d'e-mail de confirmation : la demande crée un compte en attente, que l'admin valide sur le site.
- Mot de passe oublié : un·e admin en définit un nouveau (bouton 🔑), la personne le change ensuite dans son compte.

**Nommer un premier admin** (une seule fois) : créer son compte sur la page Compte, puis dans Supabase → SQL Editor :
`update profils set role = 'admin' where email = 'ton@email.fr';`

## Ajouter un jeu

Voir [CONTRIBUTING.md](CONTRIBUTING.md) et le modèle [docs/modele-jeu.md](docs/modele-jeu.md).

> ⚠️ Après chaque modification du site, augmenter `VERSION` dans `sw.js` (`anigame-v1` → `anigame-v2`…) pour que les applis installées récupèrent la mise à jour.


## ⚙️ Fonctionnement technique (à lire avant de modifier les données)

- **Les fiches** sont écrites dans `data/*.js`. Le site charge des paquets compacts, regroupés dans `data/dist/`.
  Après une modification, lancer `node outils/construire.js` (la GitHub Action « Construire les données » le fait aussi toute seule à chaque envoi sur `main`).
- **Base toujours active** : l'Action « Base active et sauvegarde » interroge Supabase deux fois par semaine (sinon un projet gratuit se met en pause)
  et enregistre une copie des fiches de la base dans la branche `sauvegardes` (les 26 dernières sont gardées).
- **Médias** : les éditeurs/ices ajoutent images, sons et vidéos (50 Mo maximum par fichier, images compressées automatiquement) ou des liens YouTube.
  Les fichiers sont dans l'espace de stockage Supabase `medias` (1 Go gratuit) : pour les longues vidéos, préférer YouTube.
- **Schémas de terrain** : `assets/schemas.js` (attribués automatiquement aux jeux connus, ou choisis dans l'éditeur).

## Ma colo : les outils de terrain

59 outils pour animateurs/ices et directeurs/ices, classés en cinq familles et filtrables par rôle.

- **Données** : gardées dans le navigateur, sous les clés `anigame:colo:…`, ou chiffrées sous `anigame:coffre:…` dès qu'un code d'ouverture est posé. Un outil passe toujours par `api.store`, jamais par `localStorage`.
- **Partage** (`colo/coffre.js`, schéma `base/colo-partage.sql`) : les données sont chiffrées sur le téléphone (AES-GCM 256) avant l'envoi. La base ne reçoit ni le code ni la clé. Trois accès : animation, assistant/e sanitaire, direction. La liste `SEAUX` dit quel rôle reçoit quelle clé ; une nouvelle donnée non listée reste sur l'appareil.
  - Deux saisies en même temps sont fusionnées (`fusion`), y compris après un moment hors ligne.
  - Remplacer un code coupe l'accès au serveur et vide les téléphones reliés avec l'ancien, à leur prochaine connexion. Une copie déjà lue ou photographiée ne peut pas être reprise.
  - Chaque séjour a une date d'effacement (120 jours au plus), appliquée par la base et par chaque téléphone.
- **Effacement** : « Effacer les données du séjour » garde seulement les clés de la liste `GARDE` (rien de nominatif).
- **Vers le Burger Quiz** : le bouton « Envoyer au Burger Quiz » des groupes écrit `bq_macolo` (même origine, prénoms seulement) puis ouvre l'admin du quiz, qui propose l'import et efface la clé. Sans import, « Ma colo » l'efface après 24 heures : `{"v":1,"at":1766743200000,"groupes":[{"id":"abc","nom":"Les Bleus","age":8,"enfants":["Prénom A"]}]}`.
- **Ajouter un outil** : copier un bloc `outil(id, famille, icône, rôles, titre, description, { init, rendu })` dans `colo/outils-plus.js`. Il apparaît seul dans le menu, l'accueil et la recherche.
- **Règles chiffrées** (taux, baignade, températures) : à revérifier chaque année. Sources citées sous chaque outil.

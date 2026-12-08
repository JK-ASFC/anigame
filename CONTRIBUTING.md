# Contribuer à AniGame

Merci de partager tes jeux ! Il y a trois façons de le faire.

## 1. Le plus simple : le formulaire du site

Va sur **➕ Proposer un jeu**, remplis la fiche, copie le bloc généré, puis ouvre une *issue* GitHub en le collant dedans.

## 2. Directement sur GitHub (sans rien installer)

1. Ouvre `data/jeux.js` sur GitHub et clique sur ✏️ **Edit**.
2. Colle ta fiche (générée par le formulaire ou copiée depuis [docs/modele-jeu.md](docs/modele-jeu.md)) dans la bonne section de catégorie.
3. Vérifie les virgules : chaque fiche se termine par `},`.
4. **Commit changes** → propose une *pull request*.

## 3. En local

```bash
git clone https://github.com/<utilisateur>/anigame.git
cd anigame
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Règles pour une bonne fiche

- Le **déroulement** se fait en étapes courtes : une action par ligne.
- La partie **sécurité** est obligatoire dès qu'il y a de la course, du contact, de la nourriture, la nuit ou un déplacement hors du centre.
- Les règles sont **écrites avec tes propres mots**. On ne copie pas de livres ou de sites protégés.
- L'`id` est unique, en minuscules et avec des tirets (`chasse-au-tresor`).
- Les âges et le nombre de joueurs doivent rester réalistes : ils servent aux filtres.

## Ajouter un jeu jouable en ligne

Crée un dossier `en-ligne/<nom-du-jeu>/` avec un `index.html` autonome. Utilise des chemins relatifs, reprends l'en-tête des autres pages et ajoute ses fichiers dans la liste `FICHIERS` de `sw.js`. Ajoute ensuite une carte dans `en-ligne/index.html`.

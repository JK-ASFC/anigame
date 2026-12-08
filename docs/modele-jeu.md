# Modèle de fiche de jeu

Copie ce bloc dans `data/jeux.js`, dans la section de la bonne catégorie.

```js
  {
    id: "nom-du-jeu",              // unique, minuscules, tirets
    nom: "Nom du jeu",
    categorie: "sportif",          // brise-glace | sportif | grand-jeu | calme | expression | deduction | musique | cooperation | jeu-tele | enquete | nature | creatif | pjpc
    moment: "activite",            // activite | veillee | les-deux
    lieu: "exterieur",             // interieur | exterieur | les-deux
    age: [8, 14],                  // âge min, âge max
    joueurs: [10, 30],             // joueurs min, max
    duree: 30,                     // en minutes (0 = dure tout le séjour)
    energie: "intense",            // calme | moyen | intense
    materiel: ["Un ballon", "Des plots"],
    but: "Une phrase qui résume l'objectif.",
    deroulement: [
      "Étape 1.",
      "Étape 2.",
      "Étape 3."
    ],
    variantes: ["Une variante."],
    conseils: ["Un conseil d'animateur/ice."],
    securite: "Points de vigilance (ou \"\" si rien).",
    source: "D'où vient l'idée (facultatif)"
  },
```

## Chant (catégorie PJPC)

Ajouter `type: "chant"` et un champ `paroles` (une ligne par entrée, `""` pour sauter une ligne entre deux couplets).
Seulement des chansons traditionnelles du domaine public ou écrites par l'équipe : pas de chansons protégées.

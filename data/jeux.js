/*
 * Banque de jeux AniGame
 * ----------------------
 * Chaque jeu est un objet. Pour en ajouter un, copie le modèle de docs/modele-jeu.md
 * et colle-le dans la liste ci-dessous (attention aux virgules).
 *
 * Valeurs possibles :
 *  categorie : brise-glace | sportif | grand-jeu | calme | expression | deduction | musique | cooperation | jeu-tele | enquete | nature | creatif
 *  moment    : activite | veillee | les-deux
 *  lieu      : interieur | exterieur | les-deux
 *  energie   : calme | moyen | intense
 */
window.JEUX = [
  // ───────────── BRISE-GLACE ─────────────
  {
    id: "toile-araignee",
    nom: "La toile d'araignée",
    categorie: "brise-glace",
    moment: "activite",
    lieu: "les-deux",
    age: [6, 17],
    joueurs: [8, 25],
    duree: 15,
    energie: "calme",
    materiel: ["Une pelote de laine"],
    but: "Apprendre les prénoms et une info sur chacun dès le premier jour.",
    deroulement: [
      "Tout le monde s'assoit en cercle. L'animateur/ice tient la pelote et garde le bout du fil.",
      "Il dit son prénom et une info sur lui (plat préféré, passion…), puis lance la pelote à quelqu'un en gardant le fil.",
      "Celui qui reçoit fait pareil, garde le fil tendu et relance. Une toile se forme.",
      "Quand tout le monde a parlé, on défait la toile à l'envers : chacun renvoie la pelote à celui qui la lui a lancée en redisant son prénom et son info."
    ],
    variantes: ["Imposer un thème d'info (« ce que j'attends de la colo »).", "Pour les grands : le dernier doit redire tous les prénoms."],
    conseils: ["Faire la toile le premier jour, avant le premier repas.", "Garder la photo de la toile pour la vidéo de fin."],
    securite: ""
  },
  {
    id: "bingo-humain",
    nom: "Le bingo humain",
    categorie: "brise-glace",
    moment: "activite",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [10, 60],
    duree: 20,
    energie: "moyen",
    materiel: ["Une grille 4×4 ou 5×5 imprimée par joueur", "Des stylos"],
    but: "Remplir sa grille en trouvant une personne différente pour chaque case.",
    deroulement: [
      "Chaque case contient une affirmation : « a déjà pris l'avion », « a un animal », « sait jongler »…",
      "Les joueurs circulent et posent des questions. Quand quelqu'un correspond, il signe la case.",
      "Une même personne ne peut signer qu'une seule case par grille.",
      "Le premier qui complète une ligne crie « Bingo ! ». On continue jusqu'à la grille pleine."
    ],
    variantes: ["Mettre des cases « défi » : chanter avec la personne, faire un check spécial."],
    conseils: ["Prévoir des affirmations faciles et d'autres rares pour obliger à parler à tout le monde.", "Faire un débrief : « qui a appris un truc surprenant ? »."],
    securite: "Éviter les affirmations sur la famille, l'argent ou le physique."
  },
  {
    id: "deux-verites-un-mensonge",
    nom: "Deux vérités, un mensonge",
    categorie: "brise-glace",
    moment: "les-deux",
    lieu: "les-deux",
    age: [9, 17],
    joueurs: [5, 20],
    duree: 20,
    energie: "calme",
    materiel: [],
    but: "Deviner lequel des trois faits annoncés est faux.",
    deroulement: [
      "À tour de rôle, un joueur annonce trois affirmations sur lui : deux vraies et une fausse.",
      "Les autres votent (main levée) pour celle qu'ils pensent fausse.",
      "Le joueur révèle le mensonge. Il gagne un point par personne trompée."
    ],
    variantes: ["En équipes : chaque équipe prépare un « menteur » commun."],
    conseils: ["Laisser 2 minutes de préparation avant de commencer."],
    securite: ""
  },
  {
    id: "zip-zap-boing",
    nom: "Zip Zap Boing",
    categorie: "brise-glace",
    moment: "les-deux",
    lieu: "les-deux",
    age: [7, 17],
    joueurs: [8, 30],
    duree: 10,
    energie: "moyen",
    materiel: [],
    but: "Faire circuler une énergie dans le cercle sans se tromper. Idéal pour réveiller un groupe.",
    deroulement: [
      "Debout en cercle. « Zip » : on passe l'énergie au voisin en tendant les mains vers lui.",
      "« Zap » : on l'envoie à quelqu'un en face, en le pointant des deux mains.",
      "« Boing » : on la renvoie à celui qui vient de l'envoyer, mains en bouclier.",
      "Celui qui hésite ou se trompe sort et devient « perturbateur » : il essaie de faire rire depuis l'extérieur."
    ],
    variantes: ["Ajouter « Wizz » (inverser le sens) ou un mot inventé par le groupe."],
    conseils: ["Démarrer lentement puis accélérer. Parfait en début de veillée."],
    securite: ""
  },

  // ───────────── SPORTIFS ─────────────
  {
    id: "poule-renard-vipere",
    nom: "Poule – Renard – Vipère",
    categorie: "sportif",
    moment: "activite",
    lieu: "exterieur",
    age: [7, 15],
    joueurs: [12, 45],
    duree: 30,
    energie: "intense",
    materiel: ["3 jeux de foulards ou chasubles de couleurs différentes", "Plots pour délimiter 3 camps et 3 prisons"],
    but: "Faire prisonniers tous les joueurs des autres équipes.",
    deroulement: [
      "Trois équipes : Poules, Renards, Vipères. Chacune a un camp et une prison.",
      "Les poules attrapent les vipères, les vipères attrapent les renards, les renards attrapent les poules.",
      "Un joueur touché part dans la prison de l'équipe qui l'a attrapé.",
      "Pour libérer un coéquipier, il faut toucher sa main dans la prison adverse sans se faire prendre.",
      "Une équipe qui n'a plus de joueurs libres a perdu. La partie se joue en temps limité."
    ],
    variantes: ["Ajouter un « chasseur » neutre (l'animateur/ice) qui peut attraper tout le monde."],
    conseils: ["Faire répéter le cycle « qui mange qui » avant de lancer.", "Grand terrain avec limites bien visibles."],
    securite: "Toucher = toucher, pas pousser. Vérifier qu'il n'y a ni trou ni racine."
  },
  {
    id: "balle-prisonniers",
    nom: "Balle aux prisonniers",
    categorie: "sportif",
    moment: "activite",
    lieu: "les-deux",
    age: [7, 17],
    joueurs: [10, 30],
    duree: 25,
    energie: "intense",
    materiel: ["Un ballon mousse", "Plots ou craie"],
    but: "Éliminer tous les joueurs adverses en les touchant avec le ballon.",
    deroulement: [
      "Terrain coupé en deux camps, avec une zone « prison » derrière chaque camp.",
      "On lance le ballon sur les adversaires. Un joueur touché sans rattraper la balle va dans la prison derrière le camp adverse.",
      "Les prisonniers peuvent toujours toucher des adversaires depuis la prison. S'ils en touchent un, ils reviennent en jeu.",
      "L'équipe qui n'a plus de joueurs dans son camp a perdu."
    ],
    variantes: ["Plusieurs ballons pour les grands groupes.", "Un « roi » par équipe : s'il est touché, l'équipe perd."],
    conseils: ["Ballon mousse uniquement."],
    securite: "Pas de tir à la tête : un tir à la tête ne compte pas et le lanceur va en prison."
  },
  {
    id: "beret",
    nom: "Le béret",
    categorie: "sportif",
    moment: "activite",
    lieu: "les-deux",
    age: [6, 15],
    joueurs: [10, 30],
    duree: 20,
    energie: "intense",
    materiel: ["Un foulard (le béret)"],
    but: "Rapporter le béret dans son camp sans se faire toucher.",
    deroulement: [
      "Deux équipes alignées face à face, chaque joueur a un numéro (les mêmes numéros dans chaque équipe).",
      "Le béret est posé au centre. L'animateur/ice annonce un numéro.",
      "Les deux joueurs qui ont ce numéro courent. Celui qui prend le béret doit revenir dans son camp sans être touché.",
      "Point pour celui qui rapporte le béret, ou pour celui qui touche le porteur."
    ],
    variantes: ["Annoncer des calculs (« 3 + 4 ») ou plusieurs numéros à la fois."],
    conseils: ["Équilibrer les numéros par âge et par vitesse."],
    securite: "Interdit de plonger sur le béret."
  },
  {
    id: "epervier",
    nom: "L'épervier",
    categorie: "sportif",
    moment: "activite",
    lieu: "exterieur",
    age: [6, 14],
    joueurs: [10, 40],
    duree: 20,
    energie: "intense",
    materiel: ["Plots pour 2 lignes de refuge"],
    but: "Traverser le terrain sans être attrapé par les éperviers.",
    deroulement: [
      "Un joueur (l'épervier) se place au milieu, les autres derrière une ligne.",
      "Au cri « Épervier ! », tout le monde traverse vers l'autre ligne.",
      "Ceux qui sont touchés deviennent éperviers à leur tour.",
      "Le dernier joueur libre gagne et commence la partie suivante."
    ],
    variantes: ["Éperviers qui se donnent la main (chaîne)."],
    conseils: [],
    securite: "Terrain dégagé, pas de mur au bout des lignes."
  },
  {
    id: "drapeau",
    nom: "La capture du drapeau",
    categorie: "sportif",
    moment: "activite",
    lieu: "exterieur",
    age: [8, 17],
    joueurs: [12, 40],
    duree: 45,
    energie: "intense",
    materiel: ["2 drapeaux ou foulards", "Chasubles de 2 couleurs", "Plots"],
    but: "Ramener le drapeau adverse dans son camp.",
    deroulement: [
      "Deux camps, chacun avec un drapeau visible et une prison.",
      "Un joueur touché dans le camp adverse va en prison. Un coéquipier peut le libérer en lui touchant la main.",
      "Celui qui porte le drapeau et se fait toucher le repose sur place.",
      "Victoire quand une équipe ramène le drapeau dans son camp."
    ],
    variantes: ["En forêt, à plus grande échelle : grand jeu de 1 h 30 avec cartes."],
    conseils: ["Chaque équipe se fait une stratégie 5 minutes avant (défenseurs / attaquants)."],
    securite: "Délimiter clairement la zone et prévoir un signal de fin (sifflet)."
  },
  {
    id: "gamelle",
    nom: "La gamelle",
    categorie: "sportif",
    moment: "les-deux",
    lieu: "exterieur",
    age: [7, 17],
    joueurs: [6, 25],
    duree: 30,
    energie: "intense",
    materiel: ["Une boîte de conserve vide ou une bouteille"],
    but: "Cache-cache où les cachés peuvent libérer tout le monde en tapant dans la gamelle.",
    deroulement: [
      "Un joueur shoote dans la gamelle. Le chercheur doit la remettre à sa place pendant que les autres se cachent.",
      "Quand il voit un joueur, il crie son nom et sa cachette puis tape sur la gamelle : ce joueur est prisonnier.",
      "Un joueur libre qui shoote dans la gamelle libère tous les prisonniers. Le chercheur doit la replacer.",
      "Quand tout le monde est prisonnier, le premier pris devient chercheur."
    ],
    variantes: ["À la tombée de la nuit avec des lampes frontales (veillée)."],
    conseils: [],
    securite: "Définir une zone de jeu stricte, surtout le soir. Compter les enfants à la fin."
  },
  {
    id: "un-deux-trois-soleil",
    nom: "1, 2, 3 soleil",
    categorie: "sportif",
    moment: "activite",
    lieu: "les-deux",
    age: [5, 12],
    joueurs: [5, 30],
    duree: 15,
    energie: "moyen",
    materiel: [],
    but: "Toucher le meneur sans être vu en mouvement.",
    deroulement: [
      "Le meneur est contre un mur, dos aux joueurs placés à 20 m.",
      "Il dit « 1, 2, 3 soleil » puis se retourne. Les joueurs avancent pendant la phrase et doivent être immobiles quand il se retourne.",
      "Un joueur qui bouge retourne au départ.",
      "Le premier qui touche le meneur prend sa place."
    ],
    variantes: ["« Statues » : le meneur impose une position (animal, métier) à prendre en s'arrêtant."],
    conseils: [],
    securite: ""
  },

  // ───────────── GRANDS JEUX ─────────────
  {
    id: "chasse-tresor",
    nom: "Chasse au trésor",
    categorie: "grand-jeu",
    moment: "activite",
    lieu: "les-deux",
    age: [6, 17],
    joueurs: [8, 60],
    duree: 90,
    energie: "moyen",
    materiel: ["Énigmes imprimées", "Un trésor (bonbons, médailles, accès à une activité spéciale)", "Enveloppes", "Une carte du centre"],
    but: "Résoudre une suite d'énigmes qui mènent au trésor.",
    deroulement: [
      "Créer une histoire (pirate, enquête, voyage dans le temps) et un parcours de 6 à 10 étapes.",
      "Chaque étape donne une énigme, une épreuve ou un code qui révèle le lieu suivant.",
      "Les équipes (4 à 6 joueurs) partent avec un décalage ou sur des parcours dans un ordre différent pour ne pas se suivre.",
      "La dernière étape donne la combinaison du coffre."
    ],
    variantes: ["Version nocturne à la lampe (veillée).", "Code final composé d'un chiffre gagné par équipe : toutes les équipes doivent coopérer."],
    conseils: ["Tester le parcours en entier avant.", "Avoir des indices de secours si une équipe bloque plus de 10 min."],
    securite: "Un animateur/ice référent par zone, horaires de retour fixés."
  },
  {
    id: "douaniers-contrebandiers",
    nom: "Douaniers – Contrebandiers",
    categorie: "grand-jeu",
    moment: "activite",
    lieu: "exterieur",
    age: [8, 17],
    joueurs: [16, 60],
    duree: 75,
    energie: "intense",
    materiel: ["Cartes « marchandises » de valeurs différentes", "Chasubles pour les douaniers", "Une banque (table)"],
    but: "Les contrebandiers font passer un maximum de marchandises ; les douaniers les interceptent.",
    deroulement: [
      "Les contrebandiers récupèrent des marchandises (cartes) dans leur base, de l'autre côté de la zone des douaniers.",
      "Ils doivent les amener à la banque. Un douanier qui touche un contrebandier peut fouiller une main : s'il trouve la carte, il la confisque.",
      "Les cartes ont des valeurs (ou, argent, épices…). On compte les points à la fin de la manche.",
      "On inverse les rôles et on compare les scores."
    ],
    variantes: ["Ajouter un « marché noir » où les valeurs changent toutes les 10 minutes."],
    conseils: ["Cartes petites pour pouvoir les cacher dans la main ou la chaussette."],
    securite: "Fouille = montrer ses mains ouvertes, jamais de fouille au corps."
  },
  {
    id: "rallye-photo",
    nom: "Rallye photo",
    categorie: "grand-jeu",
    moment: "activite",
    lieu: "exterieur",
    age: [11, 17],
    joueurs: [9, 40],
    duree: 120,
    energie: "moyen",
    materiel: ["Un téléphone ou appareil photo par équipe", "Liste des défis", "Carte de la zone"],
    but: "Réaliser un maximum de défis photo/vidéo dans un temps limité.",
    deroulement: [
      "Équipes de 3 ou 4 avec une liste de défis rangés par thèmes (Pékin Express, Touriste, Influenceur, Nature…).",
      "Chaque défi rapporte des points selon sa difficulté. Bonus pour la créativité.",
      "Retour obligatoire à l'heure fixée (pénalité par minute de retard).",
      "Projection des meilleures photos en veillée et remise des prix."
    ],
    variantes: ["Défis « secrets » envoyés par SMS pendant le jeu."],
    conseils: ["Les photos font une excellente matière pour la vidéo souvenir."],
    securite: "Règles : respect de l'environnement et du public, aucun défi risqué, demander l'autorisation avant de photographier quelqu'un. Encadrement adapté à l'âge et au lieu."
  },
  {
    id: "loup-garou-grandeur-nature",
    nom: "Le village maudit (loup-garou grandeur nature)",
    categorie: "grand-jeu",
    moment: "les-deux",
    lieu: "exterieur",
    age: [11, 17],
    joueurs: [15, 50],
    duree: 120,
    energie: "moyen",
    materiel: ["Cartes rôles", "Épreuves à faire valider par les animateurs/ices", "Un lieu de conseil"],
    but: "Version géante du loup-garou mêlant épreuves physiques et bluff.",
    deroulement: [
      "Chaque joueur reçoit un rôle secret (villageois, loup, voyante…).",
      "Phase « jour » (30 min) : les équipes de villageois font des épreuves qui donnent des indices sur l'identité des loups.",
      "Les loups, eux, ont des missions secrètes à réaliser sans se faire repérer.",
      "Conseil du village : débat puis vote pour éliminer un suspect. On alterne phases et conseils."
    ],
    variantes: [],
    conseils: ["Bien connaître le loup-garou classique avant de se lancer."],
    securite: ""
  },

  // ───────────── CALMES & RÉFLEXION ─────────────
  {
    id: "petit-bac",
    nom: "Le petit bac géant",
    categorie: "calme",
    moment: "les-deux",
    lieu: "interieur",
    age: [8, 17],
    joueurs: [4, 40],
    duree: 30,
    energie: "calme",
    materiel: ["Feuilles et stylos", "Le tireur de lettres AniGame (en ligne)"],
    but: "Trouver un mot par catégorie commençant par la lettre tirée.",
    deroulement: [
      "On choisit 6 à 8 catégories (prénom, pays, animal, métier, objet, marque, chanteur…).",
      "On tire une lettre. Tout le monde remplit sa ligne le plus vite possible.",
      "Le premier qui a fini crie « Stop » : les autres ont 5 secondes pour finir.",
      "10 points par mot unique, 5 si quelqu'un a le même, 0 si vide ou faux."
    ],
    variantes: ["Par équipes sur grand tableau.", "Catégories rigolotes : « excuse pour ne pas ranger sa chambre »."],
    conseils: ["Le site AniGame a un tireur de lettres dans « Jeux en ligne »."],
    securite: ""
  },
  {
    id: "qui-suis-je",
    nom: "Qui suis-je ? (post-it)",
    categorie: "calme",
    moment: "les-deux",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [4, 20],
    duree: 30,
    energie: "calme",
    materiel: ["Post-it", "Stylos"],
    but: "Deviner le personnage écrit sur son front.",
    deroulement: [
      "Chaque joueur écrit un personnage (réel ou fictif) et le colle sur le front de son voisin sans qu'il le voie.",
      "À tour de rôle, chacun pose une question fermée (réponse oui/non). Tant qu'on a « oui », on continue.",
      "Au premier « non », on passe au suivant.",
      "Le dernier à trouver a un petit gage."
    ],
    variantes: ["Thème imposé : animaux, métiers, animateurs/ices de la colo !"],
    conseils: [],
    securite: ""
  },
  {
    id: "jeu-dictionnaire",
    nom: "Le jeu du dictionnaire",
    categorie: "calme",
    moment: "veillee",
    lieu: "interieur",
    age: [11, 17],
    joueurs: [4, 20],
    duree: 40,
    energie: "calme",
    materiel: ["Un dictionnaire", "Papiers et stylos"],
    but: "Inventer de fausses définitions crédibles et retrouver la vraie.",
    deroulement: [
      "Le meneur choisit un mot rare dans le dictionnaire et l'annonce.",
      "Chaque joueur écrit une fausse définition. Le meneur écrit la vraie.",
      "Il lit toutes les définitions mélangées. Chacun vote pour celle qu'il pense vraie.",
      "1 point si on trouve la vraie, 1 point par vote reçu pour sa fausse définition."
    ],
    variantes: [],
    conseils: ["Choisir des mots vraiment improbables (« ostrogoth », « callipyge », « procrastiner » marchent bien)."],
    securite: ""
  },
  {
    id: "times-up",
    nom: "Time's Up maison",
    categorie: "calme",
    moment: "veillee",
    lieu: "interieur",
    age: [10, 17],
    joueurs: [6, 30],
    duree: 45,
    energie: "moyen",
    materiel: ["Petits papiers", "Un chapeau", "Un chrono (le générateur de mots AniGame peut aussi servir)"],
    but: "Faire deviner un maximum de mots à son équipe en 3 manches de plus en plus dures.",
    deroulement: [
      "Chacun écrit 3 à 5 noms (personnages, objets…) sur des papiers. On mélange dans un chapeau.",
      "Manche 1 : on peut tout dire sauf le mot. 30 secondes par joueur, l'équipe adverse prend la suite.",
      "Manche 2 : avec les mêmes papiers, un seul mot autorisé.",
      "Manche 3 : uniquement en mime. Les mots se répètent, donc on s'appuie sur les souvenirs des manches précédentes."
    ],
    variantes: ["Manche 4 : avec un bruit uniquement."],
    conseils: ["Énorme succès en veillée chez les ados."],
    securite: ""
  },

  // ───────────── EXPRESSION & THÉÂTRE ─────────────
  {
    id: "catch-impro",
    nom: "Le catch d'impro",
    categorie: "expression",
    moment: "veillee",
    lieu: "interieur",
    age: [10, 17],
    joueurs: [6, 40],
    duree: 60,
    energie: "moyen",
    materiel: ["Cartes thèmes", "Un sifflet (arbitre)", "Cartons de vote ou applaudimètre"],
    but: "Deux équipes s'affrontent en scènes improvisées sur des thèmes tirés au sort.",
    deroulement: [
      "L'arbitre tire un thème, un nombre de joueurs et une catégorie (« à la manière d'un film d'horreur », « en chanté »…).",
      "Les équipes ont 20 secondes de concertation puis jouent 2 à 3 minutes.",
      "Le public vote pour la meilleure équipe à chaque scène.",
      "L'arbitre peut donner des fautes : refus d'une proposition, cabotinage…"
    ],
    variantes: ["Scènes mixtes (une équipe démarre, l'autre doit continuer)."],
    conseils: ["Faire 10 minutes d'échauffement (Zip Zap Boing, « oui et… ») avant."],
    securite: "Ne forcer personne à monter sur scène : rôles de public, arbitre et jury possibles."
  },
  {
    id: "mime-en-chaine",
    nom: "Le mime en chaîne",
    categorie: "expression",
    moment: "veillee",
    lieu: "interieur",
    age: [8, 17],
    joueurs: [6, 20],
    duree: 20,
    energie: "moyen",
    materiel: [],
    but: "Faire passer un mime de joueur en joueur et voir à quel point il se déforme.",
    deroulement: [
      "5 ou 6 joueurs sortent. Le public donne une action au premier (« laver un éléphant »).",
      "Le 2ᵉ entre, regarde le mime du premier sans le son, puis le refait pour le 3ᵉ, etc.",
      "Le dernier dit ce qu'il pense avoir mimé. Fous rires garantis."
    ],
    variantes: [],
    conseils: ["Choisir des actions avec plusieurs étapes."],
    securite: ""
  },
  {
    id: "tableaux-vivants",
    nom: "Tableaux vivants",
    categorie: "expression",
    moment: "les-deux",
    lieu: "les-deux",
    age: [6, 17],
    joueurs: [8, 40],
    duree: 25,
    energie: "calme",
    materiel: [],
    but: "Représenter une scène en restant figés pour la faire deviner.",
    deroulement: [
      "Chaque équipe tire un titre de film, une expression ou un événement.",
      "Elle a 2 minutes pour composer une scène immobile avec tous ses membres.",
      "Les autres équipes doivent deviner. Points pour l'équipe qui trouve et pour celle qui a fait deviner."
    ],
    variantes: ["« Avant / après » : deux tableaux qui racontent une histoire."],
    conseils: ["Prendre une photo de chaque tableau pour la vidéo de fin."],
    securite: ""
  },

  // ───────────── DÉDUCTION & RÔLES ─────────────
  {
    id: "loup-garou",
    nom: "Le loup-garou",
    categorie: "deduction",
    moment: "veillee",
    lieu: "interieur",
    age: [9, 17],
    joueurs: [8, 25],
    duree: 45,
    energie: "calme",
    materiel: ["Cartes rôles (ou papiers)"],
    but: "Les villageois doivent éliminer les loups ; les loups doivent éliminer les villageois.",
    deroulement: [
      "Le meneur distribue les rôles secrets : environ 1 loup pour 4 joueurs, 1 voyante, 1 sorcière, le reste villageois.",
      "Nuit : tout le monde ferme les yeux. Les loups se réveillent et désignent une victime. La voyante découvre le rôle d'un joueur. La sorcière peut sauver ou empoisonner.",
      "Jour : le meneur annonce la victime. Le village débat puis vote pour éliminer un suspect, qui révèle son rôle.",
      "Victoire des villageois quand tous les loups sont éliminés, des loups quand ils sont aussi nombreux que les villageois."
    ],
    variantes: ["Ajouter chasseur, Cupidon, petite fille…"],
    conseils: ["Le meneur met l'ambiance : voix grave, lumières tamisées, histoire du village."],
    securite: "Les éliminés restent avec le groupe comme spectateurs silencieux."
  },
  {
    id: "assassin-clin-oeil",
    nom: "L'assassin au clin d'œil",
    categorie: "deduction",
    moment: "les-deux",
    lieu: "interieur",
    age: [8, 17],
    joueurs: [8, 30],
    duree: 20,
    energie: "calme",
    materiel: ["Petits papiers (un marqué « assassin », un « détective »)"],
    but: "L'assassin tue d'un clin d'œil ; le détective doit le démasquer.",
    deroulement: [
      "On tire les rôles en secret. Le détective se fait connaître ; l'assassin reste caché.",
      "Tout le monde est assis en cercle et se regarde. L'assassin tue en faisant un clin d'œil discret.",
      "La victime attend 3 secondes puis « meurt » de façon théâtrale.",
      "Le détective a 3 essais pour désigner l'assassin."
    ],
    variantes: ["Sans détective : n'importe qui peut accuser, mais une erreur l'élimine."],
    conseils: [],
    securite: ""
  },
  {
    id: "murder-party",
    nom: "Murder party",
    categorie: "deduction",
    moment: "veillee",
    lieu: "interieur",
    age: [12, 17],
    joueurs: [8, 30],
    duree: 120,
    energie: "moyen",
    materiel: ["Fiches personnages", "Indices", "Déguisements (facultatif)"],
    but: "Résoudre un meurtre fictif en jouant chacun un personnage qui a ses propres secrets.",
    deroulement: [
      "Chaque participant reçoit une fiche personnage (identité, secrets, objectifs) quelques heures avant.",
      "Les animateurs/ices mettent en scène la découverte du « crime ».",
      "Phases d'enquête : interrogatoires, échanges d'indices, révélations à heure fixe.",
      "À la fin, chacun écrit son accusation. Révélation finale par les animateurs/ices."
    ],
    variantes: ["Version en équipes d'enquêteurs face aux suspects joués par les animateurs/ices (plus simple)."],
    conseils: ["Préparer un scénario cohérent : un coupable, un mobile, des fausses pistes, et des indices pour chaque personnage."],
    securite: "Thème « meurtre » fictif et sans détail gore, adapté à l'âge."
  },
  {
    id: "killer",
    nom: "Le Killer",
    categorie: "deduction",
    moment: "les-deux",
    lieu: "les-deux",
    age: [12, 17],
    joueurs: [10, 60],
    duree: 0,
    energie: "calme",
    materiel: ["Une carte mission par joueur"],
    but: "Jeu qui dure tout le séjour : éliminer sa cible en lui faisant faire une action précise.",
    deroulement: [
      "Chaque joueur reçoit en secret une cible (un autre joueur) et une mission (« lui faire dire le mot banane », « lui faire porter ta casquette »).",
      "Si la cible fait l'action, elle est éliminée et donne sa propre carte (cible + mission) au tueur.",
      "Le cercle se resserre jusqu'au dernier joueur restant.",
      "Annonce des éliminations au repas du soir."
    ],
    variantes: ["Inclure les animateurs/ices."],
    conseils: ["Interdire le jeu pendant les temps calmes et la nuit."],
    securite: "Missions inoffensives uniquement : pas de contact, de nourriture, ni d'objet personnel sans accord."
  },

  // ───────────── MUSIQUE ─────────────
  {
    id: "blind-test",
    nom: "Blind test",
    categorie: "musique",
    moment: "veillee",
    lieu: "interieur",
    age: [8, 17],
    joueurs: [6, 60],
    duree: 45,
    energie: "moyen",
    materiel: ["Enceinte", "Playlist préparée", "Le tableau des scores AniGame"],
    but: "Trouver le titre et l'artiste le plus vite possible.",
    deroulement: [
      "Équipes de 4 à 6 avec un buzzer (ou un objet à frapper, ou un cri d'équipe).",
      "L'animateur/ice lance un extrait. La première équipe qui buzze répond.",
      "1 point pour le titre, 1 pour l'artiste. Mauvaise réponse : l'équipe passe son tour sur cet extrait.",
      "Varier les manches : génériques de dessins animés, années 2000, hits du moment, musiques de pub."
    ],
    variantes: ["Manche « intro instrumentale » ou « chanté a cappella par un animateur/ice »."],
    conseils: ["Préparer la playlist hors ligne : le réseau est souvent mauvais en colo."],
    securite: ""
  },
  {
    id: "chanson-mot",
    nom: "La chanson du mot",
    categorie: "musique",
    moment: "veillee",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [6, 40],
    duree: 20,
    energie: "moyen",
    materiel: [],
    but: "Chanter un extrait de chanson qui contient le mot annoncé.",
    deroulement: [
      "L'animateur/ice donne un mot (« amour », « soleil », « nuit »).",
      "Les équipes, à tour de rôle, doivent chanter au moins une phrase contenant ce mot.",
      "Une équipe qui sèche plus de 10 secondes ou qui répète une chanson déjà chantée perd la manche."
    ],
    variantes: [],
    conseils: ["Le générateur de mots AniGame peut tirer des mots au hasard."],
    securite: ""
  },
  {
    id: "chaises-musicales-coop",
    nom: "Chaises musicales coopératives",
    categorie: "musique",
    moment: "activite",
    lieu: "interieur",
    age: [5, 12],
    joueurs: [8, 25],
    duree: 15,
    energie: "moyen",
    materiel: ["Chaises (ou cerceaux)", "Musique"],
    but: "Version où personne n'est éliminé : tout le monde doit trouver une place, même s'il reste peu de chaises.",
    deroulement: [
      "On tourne autour des chaises en musique. À l'arrêt, tout le monde doit avoir les pieds décollés du sol (sur une chaise ou porté par un copain).",
      "On retire une chaise à chaque tour.",
      "Le groupe gagne s'il réussit avec un nombre minimal de chaises."
    ],
    variantes: ["Version classique avec élimination pour les plus grands."],
    conseils: [],
    securite: "Interdit de monter debout sur les chaises. Chaises stables."
  },

  // ───────────── COOPÉRATION ─────────────
  {
    id: "noeud-humain",
    nom: "Le nœud humain",
    categorie: "cooperation",
    moment: "activite",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [6, 14],
    duree: 15,
    energie: "calme",
    materiel: [],
    but: "Se démêler pour reformer un cercle sans lâcher les mains.",
    deroulement: [
      "Le groupe en cercle serré, yeux fermés, tend les mains au centre et attrape deux mains au hasard (pas celles du voisin direct ni deux fois la même personne).",
      "On ouvre les yeux : il faut se démêler en enjambant et passant dessous, sans se lâcher.",
      "On obtient un ou plusieurs cercles."
    ],
    variantes: ["Interdire de parler pour les plus grands."],
    conseils: ["Débrief : « qui a pris le rôle de chef ? comment on s'est organisé ? »."],
    securite: "On peut faire pivoter les mains dans les prises pour ne pas tordre les poignets."
  },
  {
    id: "riviere-crocodiles",
    nom: "La rivière aux crocodiles",
    categorie: "cooperation",
    moment: "activite",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [6, 15],
    duree: 25,
    energie: "moyen",
    materiel: ["Feuilles de papier ou tapis (les pierres)", "2 cordes pour les rives"],
    but: "Faire traverser tout le groupe d'une rive à l'autre en marchant uniquement sur les « pierres ».",
    deroulement: [
      "La rivière fait 8 à 10 m. Le groupe a moins de pierres que de joueurs.",
      "Une pierre sans pied dessus est mangée par le crocodile (l'animateur/ice la retire).",
      "Si quelqu'un touche l'eau, tout le groupe recommence.",
      "Victoire quand tout le monde est sur l'autre rive."
    ],
    variantes: ["Un joueur aveugle, un autre muet."],
    conseils: [],
    securite: ""
  },
  {
    id: "egg-drop",
    nom: "Sauvez l'œuf",
    categorie: "cooperation",
    moment: "activite",
    lieu: "les-deux",
    age: [9, 17],
    joueurs: [6, 40],
    duree: 60,
    energie: "calme",
    materiel: ["Un œuf cru par équipe", "Pailles, ficelle, scotch, papier, sacs plastiques (même quantité par équipe)"],
    but: "Construire une protection pour que l'œuf survive à une chute.",
    deroulement: [
      "Chaque équipe reçoit le même matériel et 30 minutes de construction.",
      "On lâche les œufs d'une hauteur (balcon, échelle) devant tout le monde.",
      "Les équipes dont l'œuf survit passent au tour suivant, plus haut."
    ],
    variantes: ["Ajouter une note pour le design et le nom de l'engin."],
    conseils: [],
    securite: "Lâcher depuis un endroit sécurisé, par un animateur/ice."
  },

  // ───────────── JEUX TÉLÉ (VEILLÉES) ─────────────
  {
    id: "burger-quiz",
    nom: "Burger Quiz",
    categorie: "jeu-tele",
    moment: "veillee",
    lieu: "interieur",
    age: [11, 17],
    joueurs: [6, 60],
    duree: 75,
    energie: "moyen",
    materiel: ["Vidéoprojecteur ou écran", "Buzzers ou objets sonores", "Un ordinateur pour l'appli Burger Quiz (facultatif)"],
    but: "Deux équipes, Ketchup et Mayo, s'affrontent sur des manches de questions décalées.",
    deroulement: [
      "Nuggets : questions à choix multiple, une série par équipe.",
      "Sel ou Poivre : pour chaque proposition, répondre « sel », « poivre » ou « les deux ».",
      "Menus : l'équipe choisit un thème parmi trois et répond à une série de questions.",
      "Addition : questions rapides en temps limité.",
      "Burger de la mort : un joueur écoute 10 questions à la suite sans répondre, puis doit donner les 10 réponses dans l'ordre. Une erreur et tout est perdu."
    ],
    variantes: ["Ajouter un « Ketchup bonus » pour l'équipe qui se fait le plus remarquer."],
    conseils: ["L'animateur/ice présentateur est essentiel : il doit faire le show."],
    securite: ""
  },
  {
    id: "fort-boyard",
    nom: "Fort Boyard de la colo",
    categorie: "jeu-tele",
    moment: "les-deux",
    lieu: "les-deux",
    age: [8, 17],
    joueurs: [10, 60],
    duree: 120,
    energie: "intense",
    materiel: ["Une salle par épreuve", "Clés (cartons)", "Indices pour le mot code", "Un trésor (boyards en chocolat)"],
    but: "Gagner des clés lors d'épreuves, récolter des indices, puis trouver le mot code pour libérer le trésor.",
    deroulement: [
      "Chaque animateur/ice tient une salle-épreuve (adresse, réflexion, dégoût, énigme du Père Fouras).",
      "Les équipes passent dans les salles : épreuve réussie = une clé. Temps limité par salle.",
      "Phase des indices : avec leurs clés, les équipes jouent pour gagner des indices.",
      "Salle du trésor : l'équipe trouve le mot code à partir des indices."
    ],
    variantes: ["Prisonniers : un joueur qui échoue reste en « cellule » jusqu'à être libéré par une autre épreuve."],
    conseils: ["Prévoir des épreuves de dégoût consenties et des alternatives."],
    securite: "Aucune épreuve de dégoût imposée : toujours une alternative. Attention aux allergies alimentaires."
  },
  {
    id: "proces",
    nom: "Le procès",
    categorie: "jeu-tele",
    moment: "veillee",
    lieu: "interieur",
    age: [12, 17],
    joueurs: [10, 40],
    duree: 60,
    energie: "calme",
    materiel: ["Un dossier d'affaire absurde", "Une robe de juge (drap)", "Un marteau"],
    but: "Juger une affaire absurde (« le Père Noël accusé de travail des lutins », « Le Loup contre le Petit Chaperon rouge »).",
    deroulement: [
      "On répartit les rôles : juge, accusé, avocats de la défense et de l'accusation, témoins, jury.",
      "30 min de préparation : chaque groupe prépare ses arguments et ses témoins.",
      "Audience : plaidoiries, interrogatoires, contre-interrogatoires.",
      "Le jury délibère et rend le verdict ; le juge prononce une peine farfelue."
    ],
    variantes: [],
    conseils: ["Excellent pour travailler l'argumentation chez les ados."],
    securite: "Ne jamais mettre en procès un vrai participant ou un fait réel de la colo."
  }
];

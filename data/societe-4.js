/* Jeux de société, quatrième lot : jeux de cartes et de pions traditionnels, jeux papier-crayon et grands succès modernes.
   Règles résumées avec les mots d'AniGame ; pour un point de détail, la règle de la boîte fait foi. */
(function () {
  const S = "Règles résumées pour AniGame", T = "Jeu traditionnel, règles rédigées pour AniGame", B = ["La boîte du jeu"];
  // identifiant, nom, famille, âge, joueurs, durée, but, mise en place, tour, fin, conseils, matériel (si jeu traditionnel)
  const s = (id, nom, f, age, j, d, but, mise, tour, fin, cs, mat) => window.JEUX.push({
    id: "soc-" + id, nom, categorie: "societe", famille: f, moment: "les-deux", lieu: "interieur", age: [age, 99], joueurs: j, duree: d,
    energie: f === "rapidite" || f === "ambiance" ? "moyen" : "calme", materiel: mat || B, but, deroulement: tour, variantes: [], conseils: cs || [], securite: "", source: mat ? T : S,
    sections: [{ titre: "🧰 Mise en place", items: mise }, { titre: "🏁 Fin de partie", items: fin }]
  });
  const C52 = ["Un jeu de 52 cartes"], C32 = ["Un jeu de 32 cartes"], PC = ["Feuilles", "Crayons"];

  // ═════════════ CARTES TRADITIONNELLES ═════════════
  s("gin-rami", "Le gin rami", "cartes", 9, [2, 2], 20, "Former des suites et des groupes, et garder le moins de points possible en main.",
    ["10 cartes chacun. Le reste forme la pioche ; la première carte est retournée à côté."],
    ["À son tour, on prend la carte de la pioche ou celle de la défausse, puis on en rejette une.", "On cherche à former des groupes (3 ou 4 cartes de même valeur) et des suites (3 cartes ou plus qui se suivent, de la même couleur ♥♠♦♣).", "Les cartes hors combinaison comptent contre soi : figures 10, as 1, les autres leur valeur.", "Dès qu'on a 10 points ou moins hors combinaison, on peut « frapper » : on pose son jeu. À 0 point, c'est un « gin »."],
    ["L'adversaire pose ses combinaisons et peut compléter celles du frappeur. Le frappeur marque la différence de points ; un gin rapporte 25 points de bonus.", "Si l'adversaire a autant ou moins de points que le frappeur, c'est lui qui marque la différence, plus 25 points.", "Premier à 100 points."], ["Ranger ses cartes par combinaison dès la distribution aide beaucoup les débutants."], C52);
  s("canasta", "La canasta", "cartes", 10, [4, 4], 60, "À deux contre deux, réunir des séries de 7 cartes identiques : les canastas.",
    ["Deux jeux de 52 cartes et 4 jokers mélangés. Partenaires face à face, 11 cartes chacun.", "Les jokers et les 2 remplacent n'importe quelle carte. Un 3 rouge se pose aussitôt devant soi (bonus de 100 points) et se remplace."],
    ["On pioche une carte (ou on ramasse toute la défausse si on peut utiliser sa carte du dessus), puis on défausse.", "On pose des groupes d'au moins 3 cartes de même valeur, avec au plus 3 jokers ou 2 par groupe. Les deux partenaires complètent les mêmes groupes.", "Le premier dépôt d'une équipe doit valoir au moins 50 points (90 à partir de 1 500 points, 120 à partir de 3 000)."],
    ["Il faut au moins une canasta pour poser sa dernière carte et finir la manche.", "Canasta pure : 500 points. Avec jokers : 300. On ajoute la valeur des cartes posées et on retire celles restées en main.", "Première équipe à 5 000 points."], ["Valeur des cartes : joker 50, as et 2 = 20, du roi au 8 = 10, du 7 au 4 = 5."], ["Deux jeux de 52 cartes avec jokers"]);
  s("ascenseur", "L'ascenseur", "cartes", 9, [3, 7], 40, "Annoncer exactement le nombre de plis qu'on va gagner.",
    ["Première manche : 1 carte chacun. Deuxième : 2 cartes, et ainsi de suite, puis on redescend jusqu'à 1.", "Après la distribution, on retourne une carte : sa couleur est l'atout."],
    ["Chacun annonce à son tour combien de plis il pense faire. Le donneur parle en dernier et n'a pas le droit de faire tomber le total juste : il y aura toujours un déçu.", "On joue les plis : il faut fournir la couleur demandée ; sinon, on joue ce qu'on veut, atout compris."],
    ["Contrat exact : 10 points, plus 1 point par pli (certains groupes comptent 2 par pli : à fixer avant). Contrat raté : 0.", "Le plus haut total gagne."], ["Parfait pour apprendre les jeux de plis : les manches à 1 ou 2 cartes sont faciles et drôles."], C52);
  s("coinche", "La coinche (belote contrée)", "cartes", 11, [4, 4], 45, "La belote avec de vraies enchères : on annonce le nombre de points qu'on s'engage à faire.",
    ["Deux équipes de deux, partenaires face à face, 8 cartes chacun."],
    ["Chacun annonce un nombre de points et une couleur d'atout (« 80 cœur »), monte sur l'annonce d'avant de 10 en 10, ou passe.", "Un adversaire peut « coincher » : il parie que le contrat va échouer, les points sont doublés. Le preneur peut « surcoincher » : ils sont quadruplés.", "On joue comme à la belote : fournir, couper si on ne peut pas, monter à l'atout."],
    ["Contrat réussi : l'équipe marque. Raté : l'autre équipe marque 160 points plus le contrat.", "On joue jusqu'à 1 000 ou 2 000 points, à décider au départ."], ["À proposer aux ados qui maîtrisent déjà la belote.", "Le décompte change d'une région à l'autre : se mettre d'accord avant de commencer."], C32);
  s("manille", "La manille", "cartes", 9, [4, 4], 30, "À deux contre deux, gagner les plis qui contiennent les 10 et les as.",
    ["Partenaires face à face, 8 cartes chacun. La dernière carte distribuée est retournée : sa couleur est l'atout."],
    ["Ordre des cartes, de la plus forte à la plus faible : 10 (la « manille »), as (le « manillon »), roi, dame, valet, 9, 8, 7.", "On doit fournir la couleur demandée et monter si on peut. Si on n'a pas la couleur, on coupe à l'atout, sauf si son partenaire est maître.", "Le plus fort atout, ou sinon la plus forte carte de la couleur demandée, remporte le pli."],
    ["10 = 5 points, as = 4, roi = 3, dame = 2, valet = 1, et 1 point par pli : 68 points en tout.", "L'équipe qui dépasse 34 marque la différence. On joue en 100 points."], [], C32);
  s("scopa", "La scopa", "cartes", 7, [2, 4], 30, "Capturer les cartes de la table en faisant des additions.",
    ["Un jeu de 40 cartes : un jeu de 52 sans les 8, les 9 et les 10. Valet = 8, dame = 9, roi = 10.", "3 cartes chacun, 4 cartes visibles sur la table. On redonne 3 cartes quand les mains sont vides."],
    ["On joue une carte. Elle capture une carte de même valeur, ou plusieurs cartes dont la somme fait sa valeur (un 7 prend un 4 et un 3).", "S'il existe une carte de même valeur, on est obligé de prendre celle-là.", "Si rien n'est possible, la carte reste sur la table.", "Prendre toutes les cartes de la table, c'est une « scopa » (un coup de balai) : 1 point."],
    ["À la fin de la donne, 1 point pour : le plus de cartes, le plus de carreaux, le 7 de carreau, et le plus de 7 (version simple de la « primiera »).", "Premier à 11 points."], ["Excellent pour travailler le calcul mental sans en avoir l'air."], ["Un jeu de 52 cartes (ou un jeu italien)"]);
  s("briscola", "La briscola", "cartes", 8, [2, 4], 20, "Gagner les plis les plus riches en points.",
    ["Un jeu de 40 cartes (52 cartes sans les 8, 9 et 10). 3 cartes chacun.", "La carte suivante est retournée sous la pioche : sa couleur est l'atout, la « briscola »."],
    ["On joue une carte chacun, sans obligation de fournir la couleur.", "Le pli va au plus fort atout, ou sinon à la plus forte carte de la couleur jouée en premier.", "Ordre : as, 3, roi, dame, valet, 7, 6, 5, 4, 2.", "Après chaque pli, chacun repioche une carte, le gagnant d'abord."],
    ["As = 11 points, 3 = 10, roi = 4, dame = 3, valet = 2, les autres 0. Il y a 120 points : 61 suffisent pour gagner."], ["À 3 joueurs, retirer un 2. À 4, jouer en équipes de deux."], ["Un jeu de 52 cartes (ou un jeu italien)"]);
  s("la-peche", "La pêche (Go Fish)", "cartes", 5, [2, 5], 15, "Réunir le plus de familles de 4 cartes identiques en les demandant aux autres.",
    ["7 cartes chacun à 2 ou 3 joueurs, 5 cartes à 4 ou 5. Le reste est étalé face cachée : c'est l'étang."],
    ["On demande une valeur à un joueur précis : « Zoé, as-tu des 8 ? » Il faut avoir soi-même au moins un 8.", "Si elle en a, elle les donne tous et on rejoue.", "Sinon elle dit « Pioche ! » : on prend une carte dans l'étang. Si c'est la valeur demandée, on la montre et on rejoue.", "Quatre cartes de même valeur : on les pose devant soi."],
    ["Quand toutes les familles sont posées, celui qui en a le plus gagne."], ["Pour les petits : poser les cartes sur un porte-cartes (une brosse à ongles renversée marche très bien)."], C52);
  s("dutch", "Le dutch", "cartes", 8, [2, 6], 20, "Avoir le moins de points possible dans ses 4 cartes cachées.",
    ["4 cartes face cachée devant chacun, en carré. Chacun regarde en secret 2 de ses cartes, une seule fois."],
    ["On pioche une carte. On l'échange contre une de ses cartes (l'ancienne part à la défausse), ou on la défausse directement.", "Dès qu'une carte est défaussée, tout joueur qui pense avoir la même valeur devant lui peut la jeter dessus. S'il se trompe, il la reprend et en pioche une de plus.", "Cartes à pouvoir quand on les défausse. Dame : regarder une de ses cartes. Valet : échanger deux cartes sans les regarder."],
    ["Quand on pense avoir le plus petit total, on dit « Dutch ! » : chacun des autres joue encore un tour, puis on retourne tout.", "Roi rouge 0, as 1, figures 10, les autres leur valeur. Le plus petit total gagne."], ["Les pouvoirs changent d'un groupe à l'autre : les annoncer avant de commencer."], C52);
  s("regicide", "Régicide", "coop", 10, [1, 4], 30, "Battre ensemble les 12 figures du jeu, du valet au roi.",
    ["Empiler les figures : 4 valets dessus, puis 4 dames, puis 4 rois dessous. On révèle la première.", "Les autres cartes forment la taverne. Main maximum : 8 cartes seul, 7 à deux, 6 à trois, 5 à quatre."],
    ["Jouer une carte : sa valeur est la force de l'attaque. Sa couleur donne un pouvoir. ♥ remet des cartes de la défausse sous la taverne, ♦ fait piocher, ♣ double les dégâts, ♠ réduit l'attaque de l'ennemi.", "Un ennemi est insensible au pouvoir de sa propre couleur.", "Valet : 20 points de vie, attaque 10. Dame : 30 et 15. Roi : 40 et 20.", "S'il n'est pas battu, l'ennemi attaque : on défausse des cartes dont le total couvre son attaque."],
    ["Les 12 ennemis battus : victoire. Un joueur qui ne peut pas payer l'attaque ou jouer : défaite pour tous."], ["Interdit de parler du contenu de sa main.", "Un as peut accompagner une autre carte pour cumuler les deux pouvoirs."], C52);
  s("bridge-mini", "Le mini-bridge", "cartes", 10, [4, 4], 30, "Découvrir le bridge sans les enchères : gagner le nombre de plis annoncé.",
    ["Partenaires face à face, 13 cartes chacun. Chacun annonce ses points d'honneur : as 4, roi 3, dame 2, valet 1.", "L'équipe qui a le plus de points joue le contrat ; celui des deux qui en a le plus est le « déclarant »."],
    ["Son partenaire, « le mort », étale ses cartes sur la table. Le déclarant choisit un atout (ou sans atout) et un objectif de plis.", "Le joueur à sa gauche attaque. Le déclarant joue ses cartes et celles du mort.", "On fournit la couleur demandée ; sinon, on joue ce qu'on veut."],
    ["Chaque pli au-delà de 6 rapporte des points si l'objectif est atteint ; sinon, 50 points à l'autre équipe par pli manquant."], ["Fixer un barème simple au départ : 20 points par pli réussi."], C52);
  s("barbu-simple", "Le barbu (version courte)", "cartes", 10, [4, 4], 40, "Survivre à cinq manches où il ne faut surtout pas prendre certaines cartes.",
    ["32 cartes, 8 par joueur. À chaque manche, une règle différente. Pas d'atout."],
    ["On fournit toujours la couleur demandée ; la plus forte carte de cette couleur prend le pli.", "Manche 1, « sans plis » : −1 point par pli pris.", "Manche 2, « sans cœurs » : −1 par cœur.", "Manche 3, « sans dames » : −2 par dame.", "Manche 4, « sans barbu » : −8 pour qui prend le roi de cœur.", "Manche 5, « salade » : tout compte à la fois !"],
    ["Le total le moins négatif gagne."], ["La salade renverse souvent le classement : ne pas abandonner."], C32);
  s("koi-koi", "Le koi-koi (hanafuda)", "cartes", 9, [2, 2], 25, "Composer des combinaisons avec les cartes à fleurs japonaises.",
    ["48 cartes : 12 mois de 4 cartes, un mois = une fleur. 8 cartes chacun, 8 visibles au centre."],
    ["On joue une carte de sa main : si une carte du centre montre la même fleur, on prend les deux. Sinon elle reste au centre.", "On retourne ensuite la première carte de la pioche et on fait pareil.", "Dès qu'on a une combinaison (3 lumières, 5 animaux, 5 rubans, 10 plaines…), on choisit : arrêter et marquer, ou crier « Koi-koi ! » et continuer pour gagner plus."],
    ["Après « Koi-koi », si l'adversaire réussit une combinaison avant nous, c'est lui qui marque.", "Le plus de points après 6 ou 12 manches."], ["Chaque jeu est vendu avec un tableau des combinaisons : le laisser sur la table."], ["Un jeu de cartes hanafuda"]);
  s("patience-horloge", "L'horloge (patience)", "cartes", 6, [1, 1], 10, "Retourner toutes les cartes avant l'arrivée du quatrième roi.",
    ["Faire 13 tas de 4 cartes face cachée : 12 en cercle comme les heures d'une horloge, et 1 au centre."],
    ["Retourner la première carte du tas central. La glisser face visible sous le tas de son heure (as = 1 h, valet = 11 h, dame = 12 h, roi = centre).", "Retourner la première carte de ce tas, et continuer ainsi."],
    ["Quand le quatrième roi apparaît, c'est fini. Si toutes les autres cartes sont retournées, c'est gagné !"], ["C'est du pur hasard : idéal pour un temps calme, à compter en nombre de cartes restantes."], C52);
  s("vingt-quatre", "Le jeu du 24", "cartes", 9, [2, 8], 15, "Trouver un calcul qui donne 24 avec quatre cartes.",
    ["Garder les cartes de l'as (1) au 10. Retourner 4 cartes au centre."],
    ["Avec les quatre nombres, chacun utilisé une seule fois, et + − × ÷, il faut obtenir 24.", "Exemple avec 8, 3, 6 et 2 : 3 × 6 + 8 − 2 = 24.", "Le premier qui a trouvé tape sur la table et explique. Juste : il gagne les 4 cartes."],
    ["Quand le paquet est vide, le plus de cartes gagne. Si personne ne trouve en 2 minutes, on change les cartes."], ["Certains tirages sont impossibles : ce n'est pas grave, on passe."], C52);
  s("trois-treize", "Le 3-13 (rami progressif)", "cartes", 8, [2, 5], 40, "Finir chaque manche avec le moins de points, avec une carte de plus à chaque fois.",
    ["Manche 1 : 3 cartes chacun et les 3 sont jokers. Manche 2 : 4 cartes et les 4 sont jokers… jusqu'à 13 cartes et les rois jokers."],
    ["On pioche une carte (pioche ou défausse), puis on en défausse une.", "On forme des groupes (3 cartes de même valeur ou plus) et des suites de même couleur (3 ou plus).", "Quand toutes ses cartes sont combinées, on les pose en défaussant la dernière. Les autres ont un dernier tour."],
    ["On compte les cartes non combinées : as 1, figures 10, les autres leur valeur.", "Après 11 manches, le plus petit total gagne."], ["À 4 ou 5 joueurs, mélanger deux jeux."], C52);

  // ═════════════ CARTES MODERNES ═════════════
  s("wizard", "Wizard", "cartes", 10, [3, 6], 45, "Prédire exactement le nombre de plis qu'on va remporter.",
    ["60 cartes : 4 couleurs de 1 à 13, 4 Magiciens et 4 Bouffons. Une carte chacun à la première manche, puis une de plus à chaque manche.", "On retourne une carte : elle donne l'atout."],
    ["Chacun annonce combien de plis il va faire.", "On fournit la couleur demandée si on peut. Un Magicien ou un Bouffon peut se jouer à tout moment.", "Le premier Magicien joué gagne le pli. Un Bouffon perd toujours."],
    ["Prédiction juste : 20 points, plus 10 par pli. Fausse : −10 par pli d'écart.", "La partie s'arrête quand toutes les cartes ont été distribuées en une manche."]);
  s("skull-king", "Skull King", "cartes", 8, [2, 6], 30, "Annoncer le bon nombre de plis dans un duel de pirates.",
    ["10 manches : 1 carte à la première, 10 à la dernière."],
    ["Tous ensemble, on tape du poing trois fois (« Yo, ho, ho ! ») et on montre avec ses doigts le nombre de plis qu'on parie.", "On joue les plis en fournissant la couleur. Le drapeau noir est l'atout.", "Les cartes spéciales se jouent quand on veut : le Pirate bat toutes les couleurs, le Skull King bat les pirates, la Sirène bat le Skull King mais perd contre un pirate, le drapeau blanc perd toujours."],
    ["Pari juste : 20 points par pli. Raté : −10 par pli d'écart. Pari à zéro : 10 points × numéro de la manche, gagnés ou perdus.", "Meilleur total après 10 manches."], ["Si un Pirate, une Sirène et le Skull King sont dans le même pli, c'est la Sirène qui gagne."]);
  s("the-game", "The Game", "coop", 8, [1, 5], 20, "Poser ensemble les 98 cartes sur quatre piles.",
    ["Quatre piles : deux montent à partir de 1, deux descendent à partir de 100. Cartes de 2 à 99.", "Main : 8 cartes seul, 7 à deux, 6 de trois à cinq joueurs."],
    ["À son tour, on pose au moins 2 cartes, sur une ou plusieurs piles, puis on repioche. (1 seule quand la pioche est vide.)", "Sur une pile montante, chaque carte doit être plus grande ; sur une descendante, plus petite.", "La marche arrière : on peut reculer d'exactement 10. Sur un 57 montant, un 47 est permis !", "On peut parler, mais jamais citer un nombre précis : « Ne touche pas à cette pile ! » est autorisé."],
    ["Si un joueur ne peut pas poser le minimum, c'est fini. 10 cartes restantes ou moins : excellent. Zéro : victoire totale."]);
  s("non-merci", "Non merci !", "cartes", 8, [3, 7], 20, "Récupérer le moins de points possible, en payant pour refuser les cartes.",
    ["Cartes de 3 à 35 ; on en retire 9 au hasard sans les regarder. 11 jetons chacun (9 à six joueurs, 7 à sept)."],
    ["On retourne une carte. À son tour : on la prend avec tous les jetons posés dessus, ou on dit « Non merci ! » et on pose un de ses jetons.", "Celui qui prend la carte retourne la suivante et commence.", "Plus de jeton ? On est obligé de prendre."],
    ["On additionne ses cartes. Dans une suite (24, 25, 26), seule la plus petite compte. Chaque jeton enlève 1 point.", "Le plus petit total gagne."]);
  s("cites-perdues", "Les Cités perdues", "cartes", 10, [2, 2], 30, "Financer des expéditions rentables dans cinq cités.",
    ["8 cartes chacun. Cinq couleurs, de 2 à 10, et 3 cartes pari par couleur."],
    ["On joue une carte : dans sa colonne de la couleur (toujours de plus en plus grande), ou à la défausse de cette couleur.", "Puis on pioche : la pioche, ou le dessus d'une défausse.", "Les cartes pari se posent avant les nombres : elles multiplient le résultat par 2, 3 ou 4."],
    ["La manche s'arrête à la dernière carte de la pioche. Chaque expédition commencée part de −20 : on ajoute ses cartes, puis on multiplie par les paris.", "8 cartes ou plus dans une expédition : +20. Meilleur total en 3 manches."], ["Le piège classique : lancer trop d'expéditions. Deux ou trois suffisent."]);
  s("schotten-totten", "Schotten Totten", "cartes", 8, [2, 2], 20, "Conquérir les bornes de la frontière avec des combinaisons de 3 cartes.",
    ["9 bornes alignées entre les deux joueurs. Cartes de 1 à 9 en six couleurs, 6 en main."],
    ["On pose une carte de son côté devant une borne (3 au maximum), puis on repioche.", "La meilleure combinaison prend la borne : suite de même couleur, puis trois cartes identiques, puis trois cartes de même couleur, puis suite, puis la plus grande somme.", "On peut revendiquer une borne dès qu'on prouve, avec les cartes visibles, que l'adversaire ne peut plus faire mieux."],
    ["Le premier avec 5 bornes, ou 3 bornes côte à côte, gagne."]);
  s("coloretto", "Coloretto", "cartes", 8, [2, 5], 30, "Collectionner des cartes en se concentrant sur trois couleurs seulement.",
    ["Autant de rangées que de joueurs au centre."],
    ["À son tour, au choix : piocher une carte et la poser dans une rangée (3 cartes au maximum), ou prendre une rangée entière et quitter la manche.", "Quand tout le monde a pris une rangée, on recommence.", "Les cartes +2 valent 2 points, les jokers prennent la couleur de son choix."],
    ["On compte trois couleurs en positif, toutes les autres en négatif : 1 carte = 1 point, 2 = 3, 3 = 6, 4 = 10, 5 = 15, 6 et plus = 21.", "Le meilleur total gagne."]);
  s("red7", "Red7", "cartes", 9, [2, 4], 15, "Être en tête à la fin de son tour… en changeant la règle s'il le faut.",
    ["7 cartes en main et 1 devant soi. Cartes de 1 à 7 en sept couleurs. La règle de départ est rouge."],
    ["À son tour : ajouter une carte devant soi, changer la règle en posant une carte au centre, ou faire les deux.", "À la fin de son tour, on doit être le meilleur selon la règle en cours ; sinon, on est éliminé.", "Rouge : la plus haute carte. Orange : le plus de cartes d'un même nombre. Jaune : d'une même couleur. Vert : le plus de cartes paires. Bleu : le plus de couleurs. Indigo : la plus longue suite. Violet : le plus de cartes sous 4."],
    ["Le dernier joueur en lice gagne la manche."], ["Égalité : c'est la plus haute carte qui départage, puis la couleur, le rouge étant le plus fort."]);
  s("parade", "Parade", "cartes", 8, [2, 6], 30, "Faire défiler les personnages sans les récupérer.",
    ["5 cartes en main, 6 cartes alignées : la parade. Cartes de 0 à 10 en six couleurs."],
    ["On ajoute une carte au bout de la parade. Sa valeur indique combien de cartes, en partant de la fin, sont en sécurité (sans compter celle qu'on vient de poser).", "Parmi les cartes restantes, on récupère celles de la même couleur et celles de valeur inférieure ou égale. On les garde devant soi.", "On repioche une carte."],
    ["Fin quand un joueur a les six couleurs ou quand la pioche est vide : encore un tour sans piocher, puis chacun garde 2 cartes de sa main, qui s'ajoutent devant lui.", "On additionne ses cartes. Pour chaque couleur où l'on a la majorité, chaque carte ne vaut que 1. Le plus petit total gagne."]);
  s("scout", "Scout", "cartes", 9, [2, 5], 20, "Poser des combinaisons de plus en plus fortes sans jamais ranger sa main.",
    ["Chaque carte a deux valeurs, une en haut et une en bas. On prend sa main sans changer l'ordre ; on peut seulement la retourner entièrement, une fois, au départ."],
    ["Montrer : poser une ou plusieurs cartes voisines dans sa main, de même valeur ou qui se suivent, plus fortes que celles de la table. On gagne celles qu'on bat (1 point chacune).", "Plus de cartes bat moins de cartes ; à égalité, des cartes identiques battent une suite, puis la plus haute valeur gagne.", "Recruter : prendre une carte à un bout de la combinaison de la table et la glisser où l'on veut dans sa main. Son propriétaire gagne 1 jeton.", "Une fois par manche, on peut recruter puis montrer dans le même tour."],
    ["La manche finit quand un joueur n'a plus de cartes, ou quand tous les autres ont recruté à la suite. Chaque carte en main enlève 1 point.", "Une manche par joueur."]);
  s("sel-et-papier", "Sea Salt & Paper", "cartes", 8, [2, 4], 30, "Réunir des cartes de la mer et choisir le bon moment pour arrêter.",
    ["Deux défausses visibles et une pioche. Personne n'a de carte au départ."],
    ["Piocher 2 cartes, en garder 1 et défausser l'autre, ou prendre le dessus d'une défausse.", "On peut poser des paires pour leur effet : deux crabes, fouiller une défausse ; deux bateaux, rejouer ; deux poissons, piocher ; requin et nageur, voler une carte.", "Avec 7 points ou plus, on peut dire « Stop » (tout le monde compte aussitôt) ou « Dernière chance » (les autres ont encore un tour, et on parie qu'on restera en tête)."],
    ["Premier à 40 points à deux joueurs, 35 à trois, 30 à quatre. Réunir les 4 sirènes fait gagner immédiatement."]);
  s("papayoo", "Papayoo", "cartes", 7, [3, 8], 30, "Ne pas ramasser les Payoos, ni surtout le terrible Papayoo.",
    ["60 cartes : quatre couleurs de 1 à 10 et les Payoos de 1 à 20. Tout est distribué.", "Chacun passe des cartes à son voisin (5 à 3 ou 4 joueurs, 4 à cinq, 3 au-delà). Puis on lance le dé : il désigne le 7 de la couleur qui devient le Papayoo."],
    ["On fournit la couleur demandée si on peut ; sinon, on se débarrasse de ce qu'on veut.", "La plus forte carte de la couleur demandée ramasse le pli."],
    ["Les Payoos valent leur nombre en pénalité, le Papayoo 40. Il y a 250 points à éviter par manche.", "Le plus petit total après le nombre de manches décidé."]);
  s("munchkin", "Munchkin", "cartes", 10, [3, 6], 60, "Être le premier au niveau 10 en battant des monstres… et en gênant ses amis.",
    ["4 cartes Donjon et 4 cartes Trésor chacun. Tout le monde commence au niveau 1."],
    ["Ouvrir une porte : on retourne une carte Donjon. Un monstre ? On compare : son niveau plus ses équipements doit dépasser celui du monstre.", "On peut demander de l'aide (contre une part du trésor), et les autres peuvent renforcer le monstre.", "Victoire : on monte d'un niveau et on pioche des trésors. Sinon, on lance le dé pour fuir : 5 ou 6 réussit ; raté, l'incident arrive.", "Pas de monstre ? On peut en jouer un de sa main, ou piocher une seconde carte Donjon en secret."],
    ["Le niveau 10 se gagne obligatoirement en battant un monstre."], ["Beaucoup de coups bas : à réserver à un groupe qui aime ça.", "Fixer une limite de temps, les fins de partie peuvent durer."]);
  s("virus", "Virus !", "cartes", 8, [2, 6], 20, "Réunir le premier un corps complet avec 4 organes sains.",
    ["3 cartes chacun."],
    ["À son tour, on joue une carte ou on en défausse jusqu'à 3, puis on complète sa main à 3.", "Organe : se pose devant soi, un seul de chaque couleur.", "Virus : infecte un organe de sa couleur chez un autre. Un deuxième virus le détruit.", "Médicament : soigne un virus de sa couleur, ou protège un organe. Un second médicament l'immunise pour toujours.", "Les cartes traitement volent, échangent ou contaminent."],
    ["Quatre organes de couleurs différentes sans virus : gagné immédiatement."]);
  s("star-realms", "Star Realms", "cartes", 11, [2, 2], 25, "Construire sa flotte et faire tomber les 50 points d'autorité adverses.",
    ["Chacun a le même petit paquet de 10 cartes et 50 points d'autorité. 5 cartes à acheter au centre.", "Le premier joueur ne pioche que 3 cartes au premier tour, puis 5."],
    ["On joue toute sa main : elle donne du commerce (acheter), du combat (attaquer) et de l'autorité (se soigner).", "Les cartes achetées vont dans sa défausse et reviendront au prochain mélange.", "Jouer deux cartes de la même faction déclenche des bonus « allié ».", "Les bases restent en jeu ; un avant-poste doit être détruit avant d'attaquer le joueur."],
    ["Le premier qui fait tomber l'autre à 0 gagne."]);
  s("phase-10", "Phase 10", "cartes", 7, [2, 6], 60, "Réussir dix combinaisons dans l'ordre, une par manche au mieux.",
    ["10 cartes chacun. Cartes de 1 à 12 en quatre couleurs, jokers et cartes « Passe »."],
    ["On pioche (pioche ou défausse), on pose sa phase si on l'a complète, puis on défausse.", "Phases : 1) deux groupes de 3 ; 2) un groupe de 3 et une suite de 4 ; 3) un groupe de 4 et une suite de 4 ; 4) suite de 7 ; 5) suite de 8 ; 6) suite de 9 ; 7) deux groupes de 4 ; 8) 7 cartes de même couleur ; 9) un groupe de 5 et une paire ; 10) un groupe de 5 et un groupe de 3.", "Après avoir posé sa phase, on complète celles des autres pour se débarrasser de ses cartes."],
    ["La manche finit quand un joueur n'a plus de cartes. Ceux qui ont réussi leur phase passent à la suivante, les autres recommencent la même.", "Le premier qui réussit la phase 10 gagne ; en cas d'égalité, celui qui a le moins de points en main cumulés."]);
  s("color-addict", "Color Addict", "rapidite", 7, [2, 6], 15, "Se débarrasser de toutes ses cartes en jouant sur les mots et les couleurs.",
    ["Tout le paquet est distribué. Chacun prend 3 cartes en main. Une carte au centre."],
    ["Chaque carte porte un nom de couleur écrit dans une autre couleur : le mot « ROUGE » écrit en bleu.", "Tous ensemble, sans attendre son tour : on pose une carte si son mot ou sa couleur correspond au mot ou à la couleur de la carte du dessus.", "On annonce à voix haute ce qu'on joue, puis on repioche dans sa pile."],
    ["Le premier qui n'a plus de cartes gagne."], ["Excellent pour faire bafouiller les adultes. À éviter avec un enfant daltonien, ou jouer seulement sur les mots."]);
  s("salade-de-cafards", "Salade de cafards", "rapidite", 6, [2, 6], 15, "Annoncer le bon légume… sauf quand c'est interdit.",
    ["On distribue toutes les cartes : poivrons, laitues, tomates, choux-fleurs et cafards."],
    ["On retourne vite sa carte au centre en disant un légume.", "Deux interdits : dire le même légume que la carte qu'on pose si elle est identique à la précédente, et répéter le mot dit par le joueur d'avant. Dans ces cas, on ment : on annonce un autre légume.", "Carte cafard : le légume montré devient interdit, plus personne ne peut dire son nom.", "Une erreur, une hésitation, un « euh » : on ramasse le tas."],
    ["Le premier sans carte gagne."], ["Commencer sans les cafards le temps d'une partie."]);
  s("similo", "Similo", "coop", 7, [2, 8], 10, "Faire deviner un personnage secret parmi 12 en montrant d'autres personnages.",
    ["12 personnages en grille. Le meneur en connaît un en secret et a 5 cartes en main."],
    ["Le meneur pose une carte de sa main : droite, elle ressemble au personnage secret ; couchée, elle est différente.", "L'équipe discute et élimine des personnages : 1 au premier tour, puis 2, puis 3, puis 4, puis 1.", "Le meneur ne dit rien et garde un visage neutre."],
    ["S'il reste le bon personnage à la fin, tout le monde gagne. S'il est éliminé, c'est perdu."], ["Demander « qu'est-ce qui les rapproche ? » : le chapeau, l'âge, le caractère, l'époque…"]);

  // ═════════════ DÉS ═════════════
  s("mexicain", "Le menteur à deux dés (Mia)", "des", 9, [3, 8], 20, "Annoncer plus fort que le joueur d'avant, en disant vrai ou en bluffant.",
    ["5 vies chacun (des jetons ou les doigts d'une main)."],
    ["On lance les 2 dés sous le gobelet et on regarde seul. On lit le plus grand chiffre en premier : 4 et 6 = 64.", "Du plus faible au plus fort : 31, 32, 41… jusqu'à 65, puis les doubles de 11 à 66, puis 21, le meilleur, appelé « Mia ».", "On annonce un résultat plus fort que le précédent, vrai ou faux, et on passe le gobelet sans le soulever.", "Le suivant y croit (il relance et annonce plus fort) ou soulève le gobelet."],
    ["Si l'annonce était fausse, le menteur perd une vie. Si elle était vraie, c'est celui qui a douté. Le dernier en vie gagne."], [], ["2 dés", "1 gobelet opaque"]);
  s("tres-fute", "Très futé !", "des", 8, [1, 4], 30, "Remplir au mieux cinq zones de couleur avec les dés.",
    ["Une fiche et un stylo chacun, 6 dés de couleurs différentes. Le dé blanc sert de joker."],
    ["Le joueur actif lance les 6 dés, en choisit un et le note dans la zone de sa couleur. Tous les dés de valeur inférieure sont écartés sur le plateau.", "Il relance les dés restants, jusqu'à trois fois.", "Ensuite, chacun des autres choisit un dé parmi ceux écartés.", "Remplir certaines cases donne des bonus : relancer, dé supplémentaire, case gratuite."],
    ["Après 6 manches à 1 ou 2 joueurs, 5 à trois, 4 à quatre, on additionne les cinq zones et les renards (chacun vaut le score de sa plus mauvaise zone)."]);
  s("zombie-dice", "Zombie Dice", "des", 10, [2, 8], 15, "Croquer 13 cerveaux avant les autres.",
    ["13 dés dans le gobelet : verts (faciles), jaunes, rouges (dangereux)."],
    ["On prend 3 dés sans regarder et on les lance. Cerveau : mangé. Traces de pas : la victime fuit, on relancera ce dé. Explosion : aïe.", "On peut s'arrêter et marquer 1 point par cerveau, ou reprendre des dés pour en avoir 3 et relancer.", "Trois explosions : on perd tous les cerveaux du tour."],
    ["Quand un joueur atteint 13 cerveaux, on finit le tour de table. Le plus haut total gagne."]);
  s("dice-forge", "Dice Forge", "des", 10, [2, 4], 45, "Améliorer ses dés en changeant leurs faces pour gagner la faveur des dieux.",
    ["Deux dés chacun, aux faces démontables."],
    ["À chaque tour, tout le monde lance ses dés et gagne de l'or, des éclats de soleil, de lune ou des points.", "Le joueur actif dépense son or pour acheter de nouvelles faces qu'il clipse sur ses dés, ou ses éclats pour obtenir des cartes exploit.", "Il peut payer 2 éclats de soleil pour une seconde action."],
    ["Après 9 manches (10 à trois joueurs), le plus de points gagne."], ["Changer les faces fascine : prévoir un plateau pour ne pas perdre les pièces."]);
  s("horloge-des-des", "L'horloge aux dés", "des", 5, [2, 6], 15, "Obtenir dans l'ordre tous les nombres de 1 à 12.",
    ["Chacun écrit les nombres de 1 à 12 en cercle, comme une horloge."],
    ["On lance 2 dés. On cherche d'abord 1, puis 2, puis 3… Un nombre s'obtient avec un dé ou avec la somme des deux.", "Un même lancer peut valider plusieurs nombres : 1 et 2 donnent 1, 2 et 3 !", "On barre et on passe les dés."],
    ["Le premier à midi (12) gagne."], ["Pour les petits, c'est un entraînement à l'addition qui passe tout seul."], ["2 dés", "Feuille et crayon"]);
  s("boston", "Boston (trois dés)", "des", 6, [2, 10], 10, "Faire le plus gros total en gardant un dé à chaque lancer.",
    ["Rien à préparer : on se passe les dés."],
    ["On lance 3 dés et on garde le plus grand.", "On relance les 2 autres et on garde encore le plus grand.", "On lance le dernier. On additionne les trois."],
    ["Le plus gros total gagne la manche (1 point). On joue en 5 points."], ["Règle éclair : idéale en file d'attente ou avant le repas."], ["3 dés"]);
  s("de-mort", "Le dé mort", "des", 7, [2, 8], 15, "Marquer le plus de points avant que tous ses dés soient « morts ».",
    ["5 dés, une feuille de score."],
    ["On lance les 5 dés. S'il n'y a ni 2 ni 5, on marque la somme et on relance tout.", "Chaque 2 ou 5 « tue » le dé : on l'écarte, et ce lancer ne rapporte rien.", "On continue avec les dés restants jusqu'à ce qu'ils soient tous morts."],
    ["On note son total, puis on passe les dés. Le meilleur score gagne."], [], ["5 dés", "Feuille et crayon"]);
  s("chiffre-maudit", "Le chiffre maudit", "des", 6, [3, 20], 10, "Rester le dernier en jeu en évitant son nombre interdit.",
    ["Chacun choisit un nombre maudit : 6, 7, 8 ou 9. Plusieurs joueurs peuvent avoir le même."],
    ["À tour de rôle, on lance 2 dés.", "Si la somme est son propre nombre maudit, on est éliminé."],
    ["Le dernier joueur gagne et choisit le premier au tour suivant."], ["Demander quel nombre est le plus dangereux : c'est le 7, avec 6 façons de le faire sur 36. Une vraie leçon de probabilités."], ["2 dés"]);

  // ═════════════ PIONS ET PLATEAUX ═════════════
  s("renard-et-poules", "Le renard et les poules", "plateau", 7, [2, 2], 20, "Le renard mange les poules ; les poules essaient de l'enfermer.",
    ["Plateau en croix de 33 cases (un plateau de solitaire convient). 13 poules d'un côté, le renard au centre."],
    ["Les poules avancent d'une case, tout droit ou sur le côté, jamais en arrière.", "Le renard bouge d'une case dans toutes les directions. Il mange une poule en sautant par-dessus si la case derrière est libre, et peut enchaîner."],
    ["Les poules gagnent si le renard ne peut plus bouger. Le renard gagne s'il reste trop peu de poules pour l'enfermer (moins de 6)."], ["Échanger les rôles après chaque partie."], ["Un plateau en croix (ou dessiné)", "13 pions et 1 pion différent"]);
  s("gomoku", "Le gomoku (cinq à la suite)", "plateau", 6, [2, 2], 15, "Aligner exactement 5 pions.",
    ["Une grande grille, 15 × 15 ou un plateau de go. Des pions noirs et des blancs."],
    ["Noir commence. Chacun pose un pion sur une intersection libre ; les pions ne bougent plus.", "On aligne à l'horizontale, à la verticale ou en diagonale."],
    ["Le premier qui aligne 5 pions gagne."], ["Si on laisse à l'autre 3 pions alignés avec les deux bouts libres, il est souvent trop tard : bloquer dès 3 !", "Se joue aussi sur papier quadrillé."], ["Un plateau de go ou du papier quadrillé", "Des pions de deux couleurs"]);
  s("pente", "Pente", "plateau", 7, [2, 2], 20, "Aligner 5 pierres ou capturer 5 paires.",
    ["Grille de 19 × 19, pierres de deux couleurs."],
    ["On pose une pierre à chaque tour.", "Capture : si on encadre exactement deux pierres adverses alignées entre deux des siennes, on les retire du plateau.", "Placer soi-même ses pierres entre deux adverses n'est pas une capture."],
    ["5 pierres alignées, ou 5 paires capturées (10 pierres) : gagné."]);
  s("hex", "Hex", "plateau", 8, [2, 2], 20, "Relier ses deux bords du plateau par une chaîne de pions.",
    ["Un losange de 11 × 11 hexagones. Chaque joueur a deux bords opposés à sa couleur."],
    ["À tour de rôle, on pose un pion sur n'importe quelle case libre. Il ne bouge plus.", "Règle du gâteau : après le premier coup, le second joueur peut choisir d'échanger les couleurs."],
    ["Le premier qui relie ses deux bords gagne. Une égalité est impossible !"], ["Une grille imprimée et deux feutres suffisent."], ["Une grille d'hexagones imprimée", "Deux feutres ou des pions"]);
  s("hnefatafl", "Le tablut (échecs vikings)", "plateau", 9, [2, 2], 30, "Le roi doit s'enfuir ; les attaquants doivent le capturer.",
    ["Plateau 9 × 9. Le roi au centre avec 8 défenseurs, 16 attaquants sur les bords."],
    ["Les attaquants commencent. Toutes les pièces se déplacent en ligne droite, d'autant de cases qu'on veut, comme une tour aux échecs.", "On capture un pion en le prenant en sandwich entre deux des siens.", "Le roi est capturé quand il est entouré des quatre côtés. Personne d'autre que lui ne peut s'arrêter sur la case centrale."],
    ["Le roi gagne s'il atteint un bord du plateau. Les attaquants gagnent s'ils le capturent."], ["Jouer deux parties en changeant de camp."], ["Un plateau 9 × 9 dessiné", "16 + 8 pions et un roi"]);
  s("jeu-royal-ur", "Le jeu royal d'Ur", "plateau", 7, [2, 2], 25, "Faire sortir ses 7 pions le premier sur un parcours vieux de 4 500 ans.",
    ["Plateau de 20 cases : chacun a son côté, et 8 cases communes au milieu. 7 pions chacun."],
    ["On lance 4 dés à deux résultats (des pièces de monnaie : pile = 1, face = 0) et on avance un pion de ce total.", "On ne peut pas avoir deux pions sur la même case. Sur les cases communes, tomber sur un adversaire le renvoie au départ.", "Les cases à rosette font rejouer ; celle du milieu protège aussi de la capture.", "Il faut un nombre exact pour sortir."],
    ["Le premier qui a sorti ses 7 pions gagne."], ["On connaît la règle grâce à une tablette d'argile babylonienne : bonne histoire à raconter en ouverture."], ["Un plateau dessiné", "14 pions", "4 pièces de monnaie"]);
  s("alquerque", "L'alquerque", "plateau", 7, [2, 2], 20, "Prendre tous les pions adverses sur l'ancêtre du jeu de dames.",
    ["Grille de 5 × 5 points reliés par des lignes droites et diagonales. 12 pions chacun, le point central vide."],
    ["On avance un pion vers un point voisin libre, en suivant les lignes.", "On prend en sautant par-dessus un pion adverse si le point derrière est libre. On peut enchaîner les prises.", "La prise est obligatoire."],
    ["Celui qui a pris tous les pions, ou qui bloque l'adversaire, gagne."], [], ["Un plateau dessiné", "24 pions de deux couleurs"]);
  s("bagh-chal", "Le bagh-chal (tigres et chèvres)", "plateau", 7, [2, 2], 25, "Quatre tigres contre vingt chèvres, venu du Népal.",
    ["Même grille que l'alquerque. Les 4 tigres sont aux coins, les 20 chèvres hors du plateau."],
    ["Les chèvres commencent : une chèvre posée par tour. Elles ne bougent pas tant que les 20 ne sont pas toutes placées.", "Les tigres avancent d'un point le long des lignes, ou mangent une chèvre en sautant par-dessus."],
    ["Les tigres gagnent en mangeant 5 chèvres. Les chèvres gagnent si aucun tigre ne peut plus bouger."], ["Conseil aux chèvres : rester groupées et occuper les bords."], ["Un plateau dessiné", "4 + 20 pions"]);
  s("solitaire-billes", "Le solitaire à billes", "plateau", 6, [1, 1], 15, "Ne laisser qu'une seule bille sur le plateau.",
    ["Un plateau en croix de 33 trous, une bille dans chaque trou sauf celui du centre."],
    ["Une bille saute par-dessus une voisine, en ligne droite, vers un trou vide juste derrière.", "On retire la bille sautée. Pas de diagonale."],
    ["Quand plus rien ne peut sauter, on compte : 1 bille, champion ; 2 ou 3, très bien ; 4 ou 5, bien. Une seule bille au centre, c'est parfait."], ["Afficher le record de la semaine à côté du plateau."], ["Un plateau de solitaire (ou des boîtes d'œufs)", "32 billes"]);
  s("halma", "Le halma", "plateau", 7, [2, 4], 30, "Traverser le plateau et occuper le coin d'en face.",
    ["Plateau de 16 × 16 cases. Les pions sont regroupés dans un coin : 19 à deux joueurs, 13 à quatre."],
    ["On déplace un pion d'une case dans n'importe quelle direction, ou on saute par-dessus un pion (à soi ou non).", "Les sauts s'enchaînent dans tous les sens. Aucun pion n'est pris."],
    ["Le premier qui a placé tous ses pions dans le coin opposé gagne."], ["Bâtir des « échelles » de pions pour traverser d'un seul coup."], ["Un plateau 16 × 16", "Des pions de couleurs différentes"]);
  s("shogi-petit", "Dōbutsu shōgi (petit shogi des animaux)", "plateau", 5, [2, 2], 10, "Capturer le lion adverse sur un plateau de 12 cases.",
    ["Plateau de 3 × 4. Chacun a un lion au milieu, un éléphant, une girafe et un poussin devant le lion."],
    ["Les points sur les pièces montrent leurs déplacements, toujours d'une case : lion partout, girafe tout droit, éléphant en diagonale, poussin en avant.", "Une pièce capturée change de camp : on peut la reposer sur une case libre à la place d'un déplacement.", "Un poussin arrivé au bout devient une poule."],
    ["On gagne en prenant le lion, ou en amenant son lion sur la dernière rangée sans qu'il puisse être pris."], ["Une excellente porte d'entrée vers les échecs.", "Facile à fabriquer en carton."]);
  s("quoridor", "Quoridor", "plateau", 8, [2, 4], 20, "Atteindre le premier le bord opposé, en construisant des murs pour ralentir l'autre.",
    ["Plateau 9 × 9. 10 barrières chacun à deux joueurs, 5 à quatre."],
    ["À son tour : avancer son pion d'une case (pas en diagonale), ou poser une barrière longue de 2 cases.", "Interdit d'enfermer complètement un joueur : il doit toujours rester un passage.", "Si les pions se font face, on peut sauter par-dessus l'autre."],
    ["Le premier sur la ligne d'en face gagne."], ["Garder des barrières pour la fin : c'est là qu'elles font le plus mal."]);
  s("pylos", "Pylos", "plateau", 8, [2, 2], 15, "Poser la dernière bille en haut de la pyramide.",
    ["Socle de 4 × 4 trous, 15 billes chacun."],
    ["Poser une bille de sa réserve sur un emplacement libre, ou sur un carré de 4 billes déjà posées.", "Ou monter une de ses billes d'un étage, si elle ne soutient rien : on économise une bille.", "Quand on forme un carré de 4 billes de sa couleur, on en récupère 1 ou 2."],
    ["Celui qui pose la bille du sommet gagne. L'idée est d'économiser ses billes."]);
  s("katamino", "Katamino", "plateau", 4, [1, 2], 10, "Remplir exactement la zone avec les pièces de bois.",
    ["On place la réglette sur un nombre de 3 à 12 : c'est la taille du défi. On prend autant de pièces que ce nombre, selon le livret."],
    ["On tourne et on retourne les pièces pour remplir la zone, sans trou ni dépassement.", "À deux : chacun choisit ses pièces à tour de rôle et le premier qui remplit son côté gagne."],
    ["Le défi est réussi quand tout est rempli. On passe au nombre suivant."], ["Les réglages 3 à 5 conviennent dès 4 ans, 8 et plus occupent longtemps les adultes."]);
  s("tsuro", "Tsuro", "plateau", 7, [2, 8], 15, "Rester le dernier sur le plateau en traçant des chemins.",
    ["3 tuiles en main, son pion sur une marque du bord."],
    ["On pose une tuile devant son pion et on avance jusqu'au bout du chemin. Les autres pions touchés avancent aussi.", "On repioche une tuile.", "Un pion qui sort du plateau, ou qui en croise un autre, est éliminé."],
    ["Le dernier en jeu gagne."], ["Une règle en 30 secondes et jusqu'à 8 joueurs : à garder sous la main."]);
  s("onitama", "Onitama", "plateau", 8, [2, 2], 15, "Capturer le maître adverse ou prendre son temple.",
    ["Plateau 5 × 5 : un maître et 4 élèves chacun. On tire 5 cartes mouvement : 2 par joueur, 1 au centre."],
    ["On choisit une de ses 2 cartes et on déplace une pièce comme elle l'indique.", "On échange ensuite cette carte avec celle du centre : l'adversaire l'aura bientôt !", "Arriver sur une pièce adverse la capture."],
    ["On gagne en capturant le maître, ou en amenant son maître sur le temple adverse."]);
  s("rush-hour", "Rush Hour", "plateau", 6, [1, 4], 15, "Faire sortir la voiture rouge de l'embouteillage.",
    ["On place les voitures et les camions comme sur la carte défi."],
    ["Les véhicules glissent en avant ou en arrière, jamais sur le côté.", "On cherche à libérer la voie jusqu'à la sortie."],
    ["La voiture rouge est sortie : défi réussi. À plusieurs, on compte les coups et on garde le meilleur."], ["Quatre niveaux de difficulté : laisser chacun choisir le sien."]);
  s("camel-up", "Camel Up", "plateau", 8, [3, 8], 30, "Parier sur la course de chameaux la plus imprévisible du désert.",
    ["5 chameaux sur la piste, les dés dans la pyramide."],
    ["À son tour, une seule action : prendre un pari sur le vainqueur de l'étape, poser sa tuile (oasis +1 ou mirage −1) sur la piste, secouer la pyramide pour faire avancer un chameau, ou parier sur le gagnant ou le dernier de la course.", "Les chameaux s'empilent : celui du dessous porte tous les autres. Celui du dessus est devant !", "Quand les 5 dés sont sortis, l'étape est finie et on paie les paris."],
    ["Quand un chameau franchit la ligne, on règle les paris finaux. Le plus riche gagne."], ["L'ambiance monte vite : encourager les cris de soutien !"]);
  s("destins", "Destins, le jeu de la vie", "plateau", 8, [2, 6], 60, "Traverser les étapes d'une vie et finir le plus riche.",
    ["Une voiture et un pion chacun, de l'argent de départ. On choisit : études ou travail tout de suite."],
    ["On fait tourner la roue et on avance. Chaque case raconte un événement : métier, maison, enfants, surprises.", "Aux cases « Stop », on s'arrête pour faire un choix.", "Les jours de paie, on touche son salaire."],
    ["Quand tout le monde est à la retraite, on vend sa maison et on compte. Le plus riche gagne."], ["Les éditions varient : garder la règle de la boîte à portée de main.", "L'occasion de discuter : la réussite, est-ce seulement l'argent ?"]);
  s("la-bonne-paye", "La Bonne Paye", "plateau", 8, [2, 6], 45, "Gérer son budget mois après mois et finir avec le plus d'argent.",
    ["Le plateau représente un mois. On choisit combien de mois on joue."],
    ["On lance le dé et on avance de jour en jour : courrier (factures, publicités), bonnes affaires à acheter puis à revendre, loterie…", "Arrivé au dernier jour, on touche sa paie et on règle ses factures.", "Pas assez d'argent ? On emprunte à la banque, avec des intérêts."],
    ["Quand tout le monde a fini le dernier mois, on rembourse ses emprunts. Le plus riche gagne."], ["Un bon support pour parler de budget avec les 9-13 ans."]);
  s("tokaido", "Tokaido", "plateau", 8, [2, 5], 45, "Vivre le plus beau voyage à pied entre Kyoto et Edo.",
    ["Chacun a un voyageur avec un pouvoir et quelques pièces."],
    ["C'est toujours le voyageur le plus en retard qui joue. Il avance où il veut sur une case libre, sans revenir en arrière.", "Chaque étape offre quelque chose : souvenirs, panoramas à compléter, sources chaudes, rencontres, temples.", "Tout le monde s'arrête à chaque auberge pour manger, si on peut payer."],
    ["À la dernière auberge, on compte les points d'expérience et les bonus."], ["Aller vite donne le choix, aller lentement donne plus d'étapes : c'est tout le jeu."]);
  s("heroquest", "HeroQuest", "coop", 9, [2, 5], 90, "Quatre héros explorent un donjon mené par un maître du jeu.",
    ["Un joueur est Zargon, le maître du donjon ; les autres sont barbare, nain, elfe et magicien."],
    ["À son tour, un héros se déplace (2 dés) et fait une action : attaquer, lancer un sort, chercher un trésor, des pièges ou des portes secrètes.", "Combat : l'attaquant lance ses dés et compte les crânes, le défenseur compte ses boucliers.", "Zargon révèle les pièces au fur et à mesure, puis joue ses monstres."],
    ["La quête est réussie quand l'objectif est rempli et que les héros ressortent. On garde son équipement pour la suivante."], ["Un ou une animateur/ice en Zargon fait une super veillée en feuilleton."]);

  // ═════════════ STRATÉGIE MODERNE ═════════════
  s("sept-merveilles-duel", "7 Wonders Duel", "strategie", 10, [2, 2], 30, "Bâtir une civilisation plus forte que celle de son unique rival.",
    ["Chacun choisit 4 merveilles. Les cartes de l'âge sont disposées en pyramide, certaines cachées."],
    ["On prend une carte accessible (que rien ne recouvre) et on la construit, on la vend, ou on s'en sert pour bâtir une merveille.", "Une ressource qu'on ne produit pas s'achète : 2 pièces, plus 1 par symbole identique chez l'adversaire.", "Le militaire pousse un pion vers la capitale adverse. Deux symboles scientifiques identiques donnent un jeton progrès."],
    ["Victoire immédiate si le pion militaire atteint la capitale, ou avec 6 symboles scientifiques différents. Sinon, on compte les points après 3 âges."]);
  s("queendomino", "Queendomino", "strategie", 8, [2, 4], 35, "Kingdomino en plus riche : on ajoute des bâtiments, des chevaliers et une reine.",
    ["Même principe que Kingdomino : un château de départ et un royaume de 5 × 5."],
    ["On choisit un domino, on pose le précédent dans son royaume : un côté au moins doit correspondre.", "Un chevalier posé sur un terrain rapporte des impôts.", "Sur les zones rouges, on achète des bâtiments qui donnent tours, chevaliers, couronnes ou points.", "Avoir le plus de tours attire la reine : bâtiments moins chers, et une couronne de plus à la fin."],
    ["Chaque domaine vaut son nombre de cases × ses couronnes. On ajoute les bâtiments et l'argent."]);
  s("century-epices", "Century : La Route des épices", "strategie", 8, [2, 5], 40, "Échanger des épices pour honorer les commandes les plus rentables.",
    ["Quelques cubes de curcuma (jaune) et 2 cartes de départ. Les épices, de la moins à la plus précieuse : jaune, rouge, vert, marron."],
    ["Une action par tour : jouer une carte (gagner, améliorer ou échanger des cubes), acheter une carte marchand, se reposer (reprendre toutes ses cartes), ou honorer une commande.", "10 cubes au maximum dans sa caravane."],
    ["Dès qu'un joueur a 5 commandes (6 à deux ou trois), on finit le tour. Points des commandes, pièces et cubes non jaunes."]);
  s("istanbul", "Istanbul", "strategie", 10, [2, 5], 50, "Récolter le premier 5 rubis dans le bazar.",
    ["16 tuiles lieu en carré. Chacun a un marchand et une pile d'assistants."],
    ["On déplace son marchand de 1 ou 2 lieux. On y laisse un assistant, ou on y reprend un assistant déjà déposé, pour faire l'action.", "On remplit sa brouette de marchandises, on les vend au marché, on achète ou on mérite des rubis.", "Sans assistant disponible, le tour s'arrête : il faut penser à les récupérer."],
    ["Dès qu'un joueur a 5 rubis (6 à deux joueurs), on finit le tour de table."], ["Prévoir une boucle de 4 ou 5 lieux qu'on parcourt en ramassant ses assistants."]);
  s("age-de-pierre", "L'Âge de pierre", "strategie", 10, [2, 4], 75, "Faire grandir sa tribu : nourriture, outils et huttes.",
    ["5 ouvriers et 12 nourritures chacun."],
    ["À tour de rôle, on place ses ouvriers : chasse, bois, argile, pierre, or, champs, outils, ou à deux dans la hutte pour agrandir la famille.", "Puis on fait ses actions : on lance un dé par ouvrier et on divise le total (chasse 2, bois 3, argile 4, pierre 5, or 6). Les outils ajoutent au total.", "Avec les ressources, on achète des huttes et des cartes civilisation.", "À la fin, il faut nourrir tout le monde."],
    ["Quand une pile de huttes est vide ou que les cartes manquent, on compte les cartes et les bonus."], ["Se parle par grognements toute la partie : ambiance garantie."]);
  s("sagrada", "Sagrada", "strategie", 9, [1, 4], 35, "Composer un vitrail avec des dés de couleur.",
    ["Chacun choisit un modèle de vitrail de 20 cases, et a un objectif secret."],
    ["Le premier joueur lance les dés (2 par joueur, plus 1). On en choisit un chacun, puis un second en sens inverse.", "On le pose à côté d'un dé déjà posé, même en diagonale. Jamais deux dés voisins de même couleur ou de même valeur côte à côte.", "Les cartes outil, payées en jetons, permettent de tricher un peu."],
    ["Après 10 manches : objectifs communs, objectif secret, jetons restants, moins 1 point par case vide."], ["Très beau et très calme : bon choix pour une fin de veillée."]);
  s("charlatans-belcastel", "Les Charlatans de Belcastel", "strategie", 10, [2, 4], 45, "Préparer la meilleure potion sans faire exploser son chaudron.",
    ["Un sac d'ingrédients et un chaudron chacun."],
    ["Tous en même temps, on tire des jetons de son sac et on les place le long de la spirale : un jeton de valeur 3 avance de 3 cases.", "On s'arrête quand on veut. Si le total des baies blanches dépasse 7, la potion explose !", "Pas d'explosion : on marque des points et on achète de nouveaux ingrédients. Explosion : on choisit l'un des deux.", "Les ingrédients de couleur ont des pouvoirs."],
    ["Après 9 manches, le plus de points gagne."], ["Les joueurs en retard partent avec un coup de pouce : personne n'est largué."]);
  s("photosynthesis", "Photosynthesis", "strategie", 8, [2, 4], 50, "Faire pousser ses arbres au soleil et les récolter au bon moment.",
    ["Plateau forêt rond, chacun pose 2 petits arbres au bord."],
    ["Le soleil tourne autour du plateau. Un arbre éclairé rapporte des points de lumière : 1, 2 ou 3 selon sa taille. Un arbre fait de l'ombre derrière lui sur une distance égale à sa taille.", "Avec la lumière, on achète des graines et des arbres, on plante, on fait grandir.", "Récolter un grand arbre rapporte des points : plus il est au centre, plus il vaut."],
    ["Après 3 tours complets du soleil, le plus de points gagne."], ["Le décor en carton plaît beaucoup, et on comprend l'ombre et la lumière en jouant."]);
  s("calico", "Calico", "strategie", 10, [1, 4], 40, "Coudre un patchwork qui attire les chats.",
    ["Plateau d'hexagones avec 3 objectifs, 2 tuiles en main."],
    ["On pose une tuile sur son plateau, puis on en prend une nouvelle au centre.", "Trois tuiles voisines de même couleur : on gagne un bouton. Une forme de tuiles au bon motif : un chat s'installe.", "Les tuiles objectif demandent un arrangement précis autour d'elles."],
    ["Quand les plateaux sont pleins : objectifs, chats et boutons. Le meilleur total gagne."], ["Tout mignon, mais un vrai casse-tête."]);
  s("tiny-towns", "Tiny Towns", "strategie", 9, [1, 6], 45, "Construire une ville sur 16 cases avec des ressources qu'on ne choisit pas toujours.",
    ["Plateau 4 × 4 chacun. 7 cartes bâtiment communes au centre."],
    ["À tour de rôle, un joueur annonce une ressource (bois, blé, brique, verre, pierre). Tout le monde en place une sur une case libre.", "Quand la forme et les couleurs d'un bâtiment sont réunies, on retire les cubes et on pose le bâtiment sur l'une de ces cases.", "Quand on ne peut plus rien poser, on a fini."],
    ["On compte les bâtiments selon leurs cartes, et −1 par case vide."], ["Tout le monde joue en même temps, donc pas d'attente."]);
  s("potion-explosion", "Potion Explosion", "strategie", 8, [2, 4], 45, "Récolter des billes en provoquant des réactions en chaîne.",
    ["Le distributeur de billes au centre, 2 potions à préparer chacun."],
    ["On prend une bille. Si les deux billes qui se cognent alors sont de la même couleur, on les prend aussi, et ainsi de suite.", "On place les billes dans ses potions. On garde 3 billes au maximum en réserve.", "Une potion terminée se boit une fois pour son pouvoir."],
    ["Trois potions identiques, ou cinq différentes, donnent un jeton. Quand les jetons sont épuisés, on compte les points."]);
  s("gizmos", "Gizmos", "strategie", 10, [2, 4], 45, "Construire une machine dont chaque pièce déclenche les autres.",
    ["Un distributeur de billes d'énergie en quatre couleurs."],
    ["Une action par tour : prendre une bille, archiver un plan, construire un gizmo (en payant ses billes) ou fouiller la pioche.", "Chaque gizmo ajoute un effet : « quand tu prends une bille rouge, pioches-en une autre ». Les effets s'enchaînent !"],
    ["Fin quand un joueur a 4 gizmos de niveau 3 ou 16 gizmos. Le plus de points gagne."]);
  s("isle-of-skye", "Isle of Skye", "strategie", 9, [2, 5], 50, "Bâtir son royaume de tuiles en fixant soi-même leurs prix.",
    ["Un château chacun. 4 règles de score tirées au hasard."],
    ["Chacun pioche 3 tuiles. En secret, on en condamne une et on fixe le prix des deux autres avec son propre argent.", "À tour de rôle, on peut acheter une tuile chez un autre au prix affiché. Ce que personne n'achète, on le garde en payant son propre prix.", "On ajoute ses tuiles à son royaume, comme à Carcassonne."],
    ["Après 6 manches (5 à cinq joueurs), les règles de score s'appliquent. Le plus de points gagne."]);
  s("imhotep", "Imhotep", "strategie", 10, [2, 4], 40, "Livrer ses pierres aux bons monuments, sur des bateaux qu'on partage.",
    ["Des cubes de sa couleur et 4 bateaux par manche."],
    ["Une action : prendre 3 pierres à la carrière, placer une pierre sur un bateau, faire partir un bateau vers un site, ou jouer une carte.", "N'importe qui peut faire partir n'importe quel bateau, dès qu'il a assez de pierres. Rarement là où on voulait !", "Chaque site compte les points à sa façon : pyramide, temple, obélisques, tombeau, marché."],
    ["Après 6 manches, le plus de points gagne."]);
  s("cartographers", "Cartographers", "papier", 10, [1, 10], 40, "Dessiner la carte du royaume la mieux organisée.",
    ["Une feuille et un crayon chacun. 4 décrets donnent les règles de score."],
    ["On retourne une carte : elle montre une forme et un ou deux types de terrain. Tout le monde la dessine sur sa carte.", "Quand un monstre apparaît, on passe sa feuille au voisin, qui le dessine à l'endroit le plus gênant !", "Entourer une montagne donne une pièce."],
    ["Quatre saisons : à la fin de chacune, on compte deux décrets. Le meilleur total gagne."], ["Se joue à autant qu'on a de feuilles : parfait pour un grand groupe."]);
  s("nmbr-9", "NMBR 9", "strategie", 8, [1, 4], 20, "Empiler des chiffres : plus c'est haut, plus ça rapporte.",
    ["20 cartes : deux fois les chiffres de 0 à 9."],
    ["On retourne une carte. Tout le monde prend ce chiffre en carton et le pose.", "Au sol, il doit toucher une autre pièce par un côté. En hauteur, il doit reposer entièrement, sans trou dessous, sur au moins deux pièces."],
    ["Au bout de 20 cartes, chaque chiffre vaut sa valeur × son étage. Le sol est l'étage 0 !"], ["Astuce : poser les petits chiffres en bas."]);
  s("living-forest", "Living Forest", "strategie", 10, [2, 4], 45, "Sauver la forêt sacrée avec l'aide des animaux gardiens.",
    ["Chacun est un esprit de la nature, avec le même paquet d'animaux."],
    ["Tous en même temps, on révèle des cartes une à une et on s'arrête quand on veut. Trois animaux solitaires : on s'arrête de force et on perd une action.", "Avec les éléments récoltés, on fait 2 actions différentes : planter un arbre, éteindre des feux, attirer des animaux, avancer sur le cercle, récolter des fleurs.", "Les feux non éteints attaquent la forêt."],
    ["On gagne en réunissant 12 arbres différents, 12 fleurs sacrées ou 12 feux éteints."]);
  s("castle-combo", "Castle Combo", "strategie", 10, [2, 5], 25, "Remplir un carré de 9 personnages qui s'entraident.",
    ["15 pièces et 2 clés chacun. Deux rangées de cartes : le château et le village."],
    ["On achète un personnage de la rangée où se trouve le messager, et on le pose à côté des autres dans son carré de 3 × 3.", "Il donne aussitôt de l'or ou des clés, et des points à la fin selon ses voisins.", "Une clé permet de déplacer le messager ou de changer les cartes. Sans argent, on prend une carte face cachée et on reçoit 6 pièces et 2 clés."],
    ["Quand chacun a 9 cartes, on compte. Le plus de points gagne."]);
  s("alhambra", "Alhambra", "strategie", 8, [2, 6], 50, "Bâtir le plus beau palais de Grenade.",
    ["Une fontaine de départ et des cartes monnaie en quatre couleurs. 4 bâtiments au marché, un par monnaie."],
    ["Une action : prendre de l'argent (une carte, ou plusieurs si le total ne dépasse pas 5), acheter un bâtiment, ou réaménager son palais.", "Payer le compte exact permet de rejouer !", "Les bâtiments doivent rester accessibles à pied depuis la fontaine, sans traverser de mur."],
    ["Trois décomptes : majorité dans chaque couleur, et longueur de la plus grande muraille."]);
  s("heat", "Heat", "strategie", 10, [1, 6], 60, "Gagner une course automobile en gérant la surchauffe du moteur.",
    ["Un paquet de cartes vitesse chacun et une réserve de cartes Chaleur."],
    ["Tous en même temps, on choisit sa vitesse : 1re = 1 carte, 2e = 2… jusqu'à la 4e. On monte ou descend d'une vitesse à la fois (deux en payant une Chaleur).", "On avance du total des cartes. Le dernier de la course peut recevoir un coup d'accélérateur.", "Dans un virage, chaque point au-dessus de la limite coûte une carte Chaleur. S'il n'y en a plus : tête-à-queue !", "Aspiration : en finissant derrière ou à côté d'une voiture, on avance de 2 cases."],
    ["Le premier à franchir la ligne après le nombre de tours prévu gagne ; si plusieurs passent, le plus loin."]);
  s("clank", "Clank !", "strategie", 12, [2, 4], 60, "Voler le trésor du dragon sans faire de bruit.",
    ["Un paquet de cartes identique chacun, son pion à l'entrée du donjon."],
    ["On joue ses 5 cartes : compétence (acheter), épées (combattre), bottes (se déplacer).", "Certaines cartes font « Clank ! » : on met un cube de sa couleur dans la zone de bruit.", "Quand le dragon attaque, on met ces cubes dans le sac et on en tire : si c'est sa couleur, on est blessé.", "On prend un artefact au fond, puis on remonte."],
    ["Il faut ressortir vivant avec un artefact. Le plus de points de trésor gagne."], ["Descendre moins profond et sortir vite est une vraie stratégie."]);
  s("abyss", "Abyss", "strategie", 12, [2, 4], 45, "Prendre le pouvoir dans un royaume sous-marin.",
    ["Quelques perles chacun. Une rangée de seigneurs à recruter."],
    ["Une action : explorer les profondeurs (on retourne des alliés, les autres peuvent les acheter en perles avant nous), prendre une pile du conseil, ou recruter un seigneur avec ses alliés.", "Les seigneurs ont des pouvoirs. Trois clés donnent un lieu, qui rapporte des points mais recouvre les pouvoirs des seigneurs utilisés."],
    ["Fin quand un joueur a 7 seigneurs ou qu'il n'y en a plus à recruter. Seigneurs, lieux, alliés et monstres."]);
  s("cinq-tribus", "Five Tribes", "strategie", 13, [2, 4], 70, "Déplacer les tribus comme à l'awalé pour contrôler le sultanat.",
    ["30 tuiles avec 3 meeples de couleur chacune."],
    ["On prend tous les meeples d'une tuile et on les sème un par un sur les tuiles voisines. Le dernier doit rejoindre au moins un meeple de sa couleur : on ramasse tous ceux de cette couleur.", "Chaque couleur a son effet : vizirs, sages, marchands, bâtisseurs, assassins.", "Si la tuile est vide, on y pose un chameau : elle est à nous."],
    ["Fin quand un joueur a posé tous ses chameaux ou qu'aucun mouvement n'est possible. On additionne tout."], ["L'ordre du tour se décide aux enchères : bien l'expliquer avant."]);
  s("ruines-arnak", "Les Ruines perdues de Narak", "strategie", 12, [1, 4], 100, "Explorer une île oubliée avec deux archéologues.",
    ["Un petit paquet de cartes chacun, 2 archéologues, 5 manches."],
    ["Une action principale par tour : envoyer un archéologue fouiller un site, en découvrir un nouveau, vaincre un gardien, acheter une carte, jouer une carte, ou avancer sur la piste de recherche.", "On passe quand on n'a plus rien à faire. Un gardien non vaincu sur son site donne une carte Peur."],
    ["Après 5 manches : recherche, temple, idoles, gardiens, cartes, moins les cartes Peur."], ["Pour ados déjà habitués aux jeux de société."]);

  // ═════════════ AMBIANCE ═════════════
  s("hitster", "Hitster", "ambiance", 12, [2, 10], 30, "Placer des chansons dans l'ordre des années.",
    ["Un téléphone pour lancer la musique, une carte de départ devant chaque équipe."],
    ["On scanne une carte : la chanson démarre, sans titre ni date.", "On place la carte dans sa ligne du temps : avant, entre ou après les autres.", "On retourne : l'année est bonne, on garde la carte ; sinon, elle est perdue.", "Donner le titre et l'artiste rapporte un jeton, qui sert à passer une chanson ou à contester un adversaire."],
    ["La première équipe avec 10 cartes gagne."], ["Mélanger les âges dans chaque équipe.", "Il faut une connexion et une application de musique : vérifier avant la veillée."]);
  s("poesie-neandertal", "Poésie pour Néandertaliens", "ambiance", 8, [2, 8], 20, "Faire deviner des mots en ne parlant qu'avec des mots d'une syllabe.",
    ["Deux équipes, un sablier et une massue gonflable."],
    ["On fait deviner un mot à son équipe : « Toi met ça au pied quand froid » pour chaussette… à condition que chaque mot n'ait qu'une syllabe !", "Un adversaire surveille : au moindre mot trop long, il tape doucement avec la massue, et on perd le point.", "Mot simple trouvé : 1 point. Expression complète : 3 points."],
    ["Après le même nombre de tours chacun, le plus de points gagne."], ["Se joue sans la boîte : des mots sur des papiers et une chaussette roulée suffisent."]);
  s("contrario", "Contrario", "ambiance", 10, [2, 12], 30, "Retrouver des expressions connues à partir de leur contraire.",
    ["On forme deux équipes et on pioche une carte."],
    ["Un joueur lit l'expression à l'envers : « La nuit la plus courte », par exemple, pour « Le jour le plus long ».", "Tout le monde cherche le titre, le proverbe ou l'expression d'origine.", "Des indices aident si personne ne trouve."],
    ["Le premier qui a gagné le nombre de cartes prévu l'emporte."], ["Après quelques cartes, demander aux enfants d'en inventer : c'est souvent le meilleur moment."]);
  s("tic-tac-boum", "Tic Tac Boum", "ambiance", 8, [2, 12], 20, "Trouver un mot avec la syllabe imposée avant que la bombe explose.",
    ["Une bombe à minuterie cachée, des cartes syllabe et un dé."],
    ["On lance le dé : la syllabe ne doit pas être au début, ne pas être à la fin, ou peut être n'importe où.", "On déclenche la bombe. Chacun dit un mot qui contient la syllabe, puis passe la bombe.", "Pas de mot déjà dit, pas de nom propre."],
    ["Boum ! Celui qui a la bombe prend la carte. Après 13 cartes, celui qui en a le moins gagne."], ["Sans la boîte : une minuterie de cuisine dans une chaussette."]);
  s("speech", "Speech", "ambiance", 8, [3, 12], 30, "Raconter une histoire avec des images qu'on découvre en parlant.",
    ["Un paquet de cartes illustrées et un sablier."],
    ["On retourne une carte et on commence une histoire. On retourne la suivante quand on veut : elle doit entrer dans le récit.", "Variantes de la boîte : convaincre, vendre un objet, faire deviner…", "Le groupe vote ou note l'histoire."],
    ["Le joueur ou l'équipe qui a le plus de cartes gagne, ou on joue juste pour le plaisir."], ["Très bon échauffement avant une veillée contes ou de l'impro."]);
  s("fun-facts", "Fun Facts", "ambiance", 8, [4, 8], 30, "Deviner ensemble où chacun se situe par rapport aux autres.",
    ["Une flèche effaçable et un feutre chacun."],
    ["Une question se répond par un nombre : « À quel point aimes-tu le karaoké, de 0 à 100 ? » Chacun écrit en secret.", "À tour de rôle, on place sa flèche face cachée entre celles des autres, là où on pense être.", "On retourne : les flèches doivent être dans l'ordre croissant. On retire les mal placées."],
    ["Après 8 questions, on compte ensemble les flèches bien placées."], ["Idéal en début de séjour : on apprend plein de choses sur les autres sans gêne."]);
  s("hues-and-cues", "Hues and Cues", "ambiance", 10, [3, 10], 30, "Faire trouver une nuance précise parmi 480 couleurs.",
    ["Un grand plateau de couleurs, des pions."],
    ["Le meneur choisit en secret une couleur sur sa carte et donne un indice d'un seul mot : « Océan ».", "Chacun pose un pion sur la case à laquelle il pense.", "Le meneur donne un second indice, deux mots au plus. Chacun pose un second pion."],
    ["Case exacte : 3 points, juste à côté : 2, un peu plus loin : 1. Le meneur gagne des points selon les pions bien placés."], ["Peu adapté aux enfants daltoniens : prévoir un autre jeu ou jouer en binôme."]);
  s("feelinks", "Feelinks", "ambiance", 8, [3, 8], 25, "Deviner les émotions de son partenaire.",
    ["Des cartes situation et des cartes émotion."],
    ["On lit une situation : « On t'organise une fête surprise. » On choisit collectivement 8 émotions possibles.", "Chacun vote en secret pour celle qu'il ressentirait, puis parie sur celle de son partenaire.", "On révèle et on en parle si on veut."],
    ["Un point par bonne prédiction. Après le nombre de tours prévu, le meilleur duo gagne."], ["Un très bon outil pour parler des émotions. Personne n'est obligé d'expliquer son choix."]);
  s("detective-club", "Detective Club", "ambiance", 8, [4, 8], 40, "Trouver qui, parmi les joueurs, ne connaît pas le mot secret.",
    ["6 cartes illustrées en main et un carnet chacun."],
    ["L'informateur écrit un mot dans tous les carnets sauf un : le conspirateur a une page blanche.", "L'informateur pose une image en lien avec le mot, puis chacun fait pareil, deux fois. Le conspirateur improvise.", "On révèle le mot. Chacun explique ses images… puis on vote."],
    ["Trouver le conspirateur : 3 points. S'il n'a pas plus d'une voix contre lui, il gagne 5 points et l'informateur 4."]);
  s("cardline", "Cardline Animaux", "ambiance", 7, [2, 8], 15, "Classer des animaux par taille, poids ou durée de vie.",
    ["4 cartes chacun, côté question. Une carte révélée au centre. On choisit le critère."],
    ["On place une carte dans la ligne : « le castor est plus lourd que le renard, mais plus léger que le loup ».", "On retourne : juste, elle reste ; faux, on la défausse et on en repioche une."],
    ["Le premier qui n'a plus de cartes gagne."], ["Se fabrique facilement avec les pays, les sportifs ou les monuments."]);
  s("smart10", "Smart10", "ambiance", 10, [2, 8], 30, "Répondre à une question qui a dix bonnes réponses… et savoir s'arrêter.",
    ["Un boîtier avec une question et 10 propositions autour."],
    ["Le boîtier passe de main en main. On choisit une proposition et on répond, puis on soulève le bouchon pour vérifier.", "Juste : on garde le bouchon et on passe le boîtier. Faux : on perd les bouchons de la manche et on sort.", "On peut aussi dire « stop » et garder ses points."],
    ["Quand tout le monde est sorti, 1 point par bouchon. Premier à 30 points."]);
  s("trapwords", "Trapwords", "ambiance", 8, [4, 8], 40, "Faire deviner un mot sans tomber dans les pièges de l'autre équipe.",
    ["Deux équipes dans un donjon. Chacune prépare une liste de mots interdits pour l'autre."],
    ["Chaque équipe voit le mot adverse et note en secret les mots pièges auxquels elle pense.", "Un joueur fait deviner son mot sans connaître les pièges. S'il en prononce un, c'est perdu !", "L'équipe a 5 essais et une limite de temps."],
    ["Mot trouvé : on avance dans le donjon. La première équipe qui bat le monstre final gagne."], ["Se joue sans la boîte : un mot, 5 pièges notés sur un papier, un chrono."]);
  s("mot-malin", "Mot Malin", "coop", 7, [2, 6], 15, "Relier deux mots avec un seul indice, tous ensemble.",
    ["Une grille : des mots en haut (A, B, C…) et à gauche (1, 2, 3…). Chacun a une carte coordonnée."],
    ["Tous en même temps, sans tour, on cherche un mot qui relie les deux mots de sa case. B3 = « plage » et « nuit » → « étoile » (de mer) ?", "On annonce son indice. Les autres doivent s'accorder sur une case.", "Juste : on pose la carte dans la grille. On repioche dans tous les cas."],
    ["Quand le temps ou les cartes sont finis, on compte les cases remplies ensemble."], ["Se fait sans matériel : 4 mots en colonne, 4 en ligne au tableau."]);

  // ═════════════ BLUFF ═════════════
  s("bang", "Bang !", "bluff", 10, [4, 7], 40, "Shérif, adjoints, hors-la-loi et renégat s'affrontent sans savoir qui est qui.",
    ["Un rôle secret chacun ; seul le shérif se montre. Un personnage avec un pouvoir et des points de vie."],
    ["On pioche 2 cartes, on en joue autant qu'on veut (un seul « Bang ! » par tour), puis on garde en main autant de cartes que de points de vie.", "On vise un joueur à portée : au départ, seulement ses voisins. Une meilleure arme porte plus loin.", "La cible joue « Raté ! » ou perd un point de vie. La bière soigne."],
    ["Shérif et adjoints : éliminer les hors-la-loi et le renégat. Hors-la-loi : éliminer le shérif. Renégat : rester le dernier, shérif compris."], ["Les joueurs éliminés attendent : préférer 5 joueurs."]);
  s("intrus-dessin", "Le faux artiste", "bluff", 8, [5, 10], 20, "Un dessin à plusieurs mains… et un artiste qui ne sait pas ce qu'on dessine.",
    ["Un meneur écrit un mot sur des papiers, sauf sur un qui reçoit une croix. Il annonce la catégorie à voix haute."],
    ["À tour de rôle, chacun ajoute un seul trait au dessin commun, avec sa couleur. On fait deux tours de table.", "L'intrus improvise en regardant les autres. Les vrais artistes doivent montrer qu'ils savent… sans trop en dire.", "Tout le monde vote en même temps."],
    ["Intrus non démasqué : il gagne avec le meneur. Démasqué, il peut encore gagner en devinant le mot. Sinon, les artistes gagnent."], ["Choisir des mots ni trop faciles ni trop précis : « vélo », « pieuvre », « château »."], ["Une grande feuille", "Un feutre de couleur différente par joueur", "Des petits papiers"]);
  s("cameleon", "Le Caméléon", "bluff", 8, [3, 8], 15, "Démasquer celui qui ne connaît pas le mot secret.",
    ["Une grille de 16 mots sur un thème. Des dés désignent le mot. Une carte dit à l'un des joueurs : « Tu es le caméléon »."],
    ["Chacun dit un seul mot en lien avec le mot secret. Trop précis, on aide le caméléon ; trop vague, on devient suspect.", "On débat, puis on pointe un suspect tous ensemble."],
    ["Mauvais suspect : le caméléon gagne. Bon suspect : il a une chance de deviner le mot pour s'en sortir."], ["Facile à faire soi-même avec une grille au tableau."]);
  s("two-rooms", "Deux pièces et une bombe", "bluff", 11, [10, 30], 20, "Les rouges veulent réunir la bombe et le président ; les bleus veulent les séparer.",
    ["Deux salles. Chacun reçoit une carte : équipe rouge ou bleue. Un joueur rouge est la bombe, un bleu est le président.", "On répartit les joueurs au hasard dans les deux salles."],
    ["Trois manches de 3, 2 puis 1 minute. On discute, on montre sa carte à quelqu'un si on veut, on bluffe.", "Chaque salle choisit un chef. À la fin de la manche, chaque chef envoie des otages dans l'autre salle (2 ou 3, puis moins).", "Les salles ne communiquent pas entre elles."],
    ["À la fin, la bombe et le président sont dans la même pièce : les rouges gagnent. Sinon, les bleus."], ["Remplacer la bombe par un « virus » ou un « clown » si le thème gêne.", "Un des meilleurs jeux de rôles cachés pour un groupe de 20 ados."], ["Des cartes rouges et bleues", "Un chronomètre", "Deux espaces séparés"]);
  s("obscurio", "Obscurio", "bluff", 10, [2, 8], 45, "S'échapper d'une bibliothèque magique guidés par des images… et trompés par un traître.",
    ["Un grimoire distribue les indices. Un joueur est en secret le traître."],
    ["Le grimoire montre deux détails d'images avec ses papillons pour désigner la bonne porte.", "Le traître choisit en secret d'autres portes pour semer le doute.", "L'équipe discute avant la fin du sablier et chacun choisit une porte. Une erreur coûte un cristal."],
    ["6 bonnes portes et on s'échappe. Plus de cristaux : on accuse le traître, puis il gagne s'il reste caché."]);

  // ═════════════ COOPÉRATIFS ═════════════
  s("horrified", "Horrified", "coop", 10, [1, 5], 60, "Protéger un village attaqué par des monstres célèbres.",
    ["On choisit 2 monstres ou plus selon la difficulté. Chacun a un héros avec un pouvoir."],
    ["On dépense ses actions : se déplacer, ramasser des objets, guider un villageois, partager, avancer la mission contre un monstre, puis le vaincre.", "Chaque monstre a sa propre énigme à résoudre avant de pouvoir être battu.", "Une carte Monstre est ensuite jouée : elle pose des objets et déplace les monstres."],
    ["Tous les monstres battus : victoire. Trop de terreur ou plus de cartes Monstre : défaite."]);
  s("castle-panic", "Castle Panic", "coop", 8, [1, 6], 45, "Défendre ensemble un château contre des vagues de monstres.",
    ["6 tours et 6 murs au centre. Des monstres arrivent de la forêt."],
    ["On pioche, on peut défausser une carte pour en changer, échanger une carte avec un ami, puis jouer ses cartes pour frapper.", "Une carte « archer rouge » touche un monstre dans la zone rouge, à l'anneau des archers.", "Les monstres avancent d'un anneau vers le château, puis on en tire 2 nouveaux."],
    ["Plus aucun monstre : on a gagné s'il reste au moins une tour."], ["Simple et très parlant : bon premier jeu coopératif après 7 ans."]);
  s("andor", "Andor", "coop", 10, [2, 4], 75, "Vivre une aventure fantastique en plusieurs légendes.",
    ["Chacun incarne un héros. Une légende se joue avec des cartes qui racontent l'histoire et posent les objectifs."],
    ["Une journée compte 7 heures. Chaque case parcourue ou chaque combat coûte une heure ; les heures en plus coûtent de la volonté.", "En combat, on lance ses dés et on ajoute sa force. À plusieurs, on additionne.", "À l'aube, les créatures avancent vers le château. Chaque créature battue fait avancer l'histoire… donc le temps !"],
    ["On gagne si l'objectif est rempli avant la dernière lettre de la légende."], ["La première légende sert de tutoriel : on apprend en jouant.", "Ne pas battre tous les monstres : c'est le piège."]);
  s("dorfromantik", "Dorfromantik", "coop", 8, [1, 6], 45, "Assembler un paysage paisible tous ensemble.",
    ["Des tuiles hexagonales et des missions."],
    ["À tour de rôle, on pose une tuile n'importe où contre les autres. Seules les rivières et les voies ferrées doivent se raccorder.", "Les missions demandent, par exemple, une forêt de 6 cases exactement.", "On discute librement de la meilleure place."],
    ["Quand les tuiles sont finies, on additionne missions, plus longue rivière et plus longue voie. On débloque des surprises d'une partie à l'autre."], ["Aucune pression, pas de perdant : parfait pour un temps calme."]);
  s("kites", "Kites", "coop", 8, [2, 6], 10, "Faire voler tous les cerfs-volants sans laisser tomber un seul sablier.",
    ["6 sabliers de couleurs et de durées différentes. Des cartes en main."],
    ["On joue une carte et on retourne le ou les sabliers des couleurs indiquées. On repioche.", "On se parle sans arrêt : « Le vert va tomber ! »", "Le sablier blanc se retourne avec les cartes d'une seule couleur."],
    ["On gagne si toutes les cartes sont jouées avant qu'un sablier soit vide."], ["Une vraie montée d'adrénaline en 5 minutes."]);
  s("donjon-5-minutes", "5-Minute Dungeon", "coop", 8, [2, 5], 15, "Traverser un donjon et battre le boss en 5 minutes chrono.",
    ["Chacun choisit un héros et son paquet. Un chronomètre de 5 minutes."],
    ["On retourne un obstacle : il demande des symboles (épée, bouclier, parchemin…). Tout le monde pose des cartes en même temps, sans attendre.", "Dès que les symboles sont réunis, on passe au suivant.", "Chaque héros a un pouvoir en défaussant 3 cartes."],
    ["Boss battu avant la fin du temps : victoire et boss suivant. Temps écoulé ou plus de cartes : défaite."], ["Ça crie beaucoup : prévoir une salle à l'écart."]);
  s("spirit-island", "Spirit Island", "coop", 14, [1, 4], 120, "Des esprits de la nature défendent leur île contre des envahisseurs.",
    ["Chacun choisit un esprit au style unique et pose sa présence sur l'île."],
    ["Les esprits gagnent en puissance, puis choisissent des pouvoirs rapides ou lents.", "Les envahisseurs explorent, construisent puis ravagent, toujours dans cet ordre prévisible.", "Détruire des villes et provoquer la peur rend la victoire plus facile."],
    ["Victoire selon le niveau de peur atteint. Défaite si l'île est trop abîmée, si un esprit disparaît ou si les cartes manquent."], ["Pour ados experts."]);
  s("cartaventura", "Cartaventura", "coop", 10, [1, 6], 60, "Vivre un récit historique dont on choisit la suite.",
    ["Une boîte de cartes numérotées à ne pas mélanger."],
    ["On lit la première carte à voix haute. Elle fait révéler d'autres cartes : lieux, personnages, objets.", "Le groupe choisit où aller et quoi faire ; on avance dans l'histoire.", "Chaque choix ferme et ouvre des chemins."],
    ["L'histoire a plusieurs fins. On note celle qu'on a trouvée et on recommence pour voir les autres."], ["Excellente veillée calme avec 6 à 8 ados : faire tourner le lecteur."]);
  s("chronicles-of-crime", "Chronicles of Crime", "coop", 12, [1, 4], 75, "Enquêter sur des affaires avec un téléphone comme scanner.",
    ["Un téléphone avec l'application, un plateau de preuves, des lieux et des personnages."],
    ["On scanne un lieu, un suspect ou un indice : l'application répond.", "Sur une scène de crime, un joueur regarde autour de lui avec le téléphone et décrit ; les autres cherchent les cartes indice.", "Chaque action prend du temps dans l'enquête."],
    ["Quand on pense savoir, on répond aux questions : qui, comment, pourquoi. L'application donne le score."], ["Lire le résumé de l'affaire avant : certaines sont dures pour des moins de 14 ans."]);
  s("les-poilus", "Les Poilus", "coop", 10, [2, 5], 30, "Rester unis entre amis pendant la Grande Guerre.",
    ["Chacun est un soldat, avec un porte-bonheur. Deux piles : la paix et le monument."],
    ["À son tour, on joue une carte menace (nuit, pluie, neige, masque, obus, sifflet), on se retire, ou on dit un discours pour aider.", "Trois symboles identiques visibles : la mission échoue.", "En se retirant, on soutient en secret un voisin ; le plus soutenu récupère son porte-bonheur."],
    ["Victoire si les mains et la pile de la paix sont vides. Défaite si le monument apparaît."], ["Un jeu émouvant sur l'amitié, sans combat. À accompagner d'un temps d'échange, dès 11-12 ans."]);
  s("burgle-bros", "Burgle Bros", "coop", 12, [1, 4], 75, "Réussir le casse parfait dans un immeuble bien gardé.",
    ["2 ou 3 étages de 16 tuiles cachées, un garde par étage, 3 jetons de discrétion chacun."],
    ["4 actions : regarder une salle voisine, s'y déplacer, préparer le coffre, tenter de l'ouvrir aux dés.", "Le garde de l'étage avance ensuite vers sa destination ; croiser un garde coûte une discrétion.", "Les alarmes attirent les gardes."],
    ["Ouvrir tous les coffres et s'enfuir par le toit : gagné. Un joueur sans discrétion repéré : perdu."]);

  // ═════════════ ADRESSE ═════════════
  s("kapla", "Les défis Kapla", "adresse", 4, [1, 12], 30, "Construire avec des planchettes toutes identiques, sans colle.",
    ["Un gros tas de planchettes au centre."],
    ["Tour la plus haute en 5 minutes.", "Pont le plus long entre deux chaises.", "Copier un modèle montré 30 secondes, puis caché.", "Chacun son tour, poser une planchette sur la construction commune sans la faire tomber."],
    ["On admire, on photographie… et on compte 3, 2, 1 avant de tout faire tomber."], ["Trois façons de poser : à plat, sur le chant, debout. Montrer les trois.", "On ne détruit jamais la construction d'un autre."], ["Des planchettes de construction"]);
  s("villa-paletti", "Villa Paletti", "adresse", 8, [2, 4], 30, "Bâtir toujours plus haut en retirant les colonnes du dessous.",
    ["Un socle, des colonnes de sa couleur, des planchers."],
    ["On retire une de ses colonnes d'un étage inférieur et on la pose tout en haut.", "Quand on ne peut plus rien prendre sans risque, on propose d'ajouter un plancher.", "Un crochet aide à attraper les pièces au milieu."],
    ["Quand tout s'écroule, celui qui avait le sceau (le plus de points au sommet) gagne, sauf si c'est lui qui a tout fait tomber."]);
  s("catch-the-moon", "Catch the Moon", "adresse", 8, [2, 6], 20, "Grimper vers la lune en empilant de petites échelles.",
    ["Un socle nuage et deux échelles plantées."],
    ["On lance le dé : l'échelle doit toucher une seule échelle, en toucher exactement deux, ou devenir la plus haute.", "On la pose d'une seule main, sans déplacer les autres.", "Une échelle tombe ou la consigne est ratée : on prend une larme de lune."],
    ["Quand les échelles ou les larmes sont épuisées, celui qui a le moins de larmes gagne."], ["Le résultat est superbe : penser à la photo."]);
  s("riff-raff", "Riff Raff", "adresse", 8, [2, 4], 25, "Charger un bateau qui tangue pour de vrai.",
    ["Un bateau en bois posé sur un contrepoids, 8 objets et des cartes chacun."],
    ["Chacun choisit une carte en secret : elle donne l'ordre du tour et l'endroit où poser (pont, mât, vergue).", "On pose un objet. Si des objets tombent, on peut les rattraper au vol ; ceux qu'on ne rattrape pas, on les garde."],
    ["Le premier qui a posé tous ses objets gagne."]);
  s("tokyo-highway", "Tokyo Highway", "adresse", 8, [2, 4], 40, "Construire une autoroute qui passe au-dessus et au-dessous des autres.",
    ["Des piliers, des routes en bois, 10 petites voitures chacun."],
    ["On construit un pilier (un étage plus haut ou plus bas que le précédent), puis on y pose une route.", "Si la route passe la première au-dessus ou au-dessous d'une route adverse, on y pose une voiture.", "Si on fait tomber des pièces adverses, on répare et on donne de ses piliers."],
    ["Le premier qui a posé toutes ses voitures gagne."], ["Une pince à épiler aide pour les voitures."]);
  s("baby-foot", "Le baby-foot en tournoi", "adresse", 6, [2, 16], 30, "Organiser un vrai tournoi de baby-foot qui fait jouer tout le monde.",
    ["Tirer les équipes au hasard, afficher un tableau de matchs."],
    ["Match en 5 buts, ou 3 minutes au chrono.", "Pas de « roulette » (faire tourner les barres de plus d'un tour) ni de secousse de la table.", "Un but marqué directement par le demi ne compte pas ; une « gamelle » (la balle ressort du but) se décide avant : 1 but ou −1 à l'adversaire.", "Au premier but, les deux partenaires échangent leurs places."],
    ["Phase de poules puis finale. Les perdants jouent une consolante : personne n'est éliminé au premier match."], ["Équipes mixtes grand et petit : bien plus équilibré."], ["Un baby-foot", "Un tableau de tournoi"]);
  s("billard-hollandais", "Le billard hollandais", "adresse", 5, [1, 8], 15, "Glisser ses palets dans les quatre couloirs.",
    ["Une longue planche avec 4 portes numérotées 2, 3, 4 et 1. 30 palets."],
    ["On fait glisser les 30 palets un par un vers les portes.", "On récupère ceux qui ne sont pas rentrés et on relance : trois passages en tout."],
    ["Un palet dans chaque porte = 20 points. Les autres valent le nombre de leur porte.", "Meilleur total sur 3 passages."], ["La clé est de remplir les quatre portes de façon égale."], ["Une table de billard hollandais"]);
  s("jeu-de-ficelle", "Le jeu de la ficelle", "adresse", 6, [1, 20], 20, "Créer des figures avec une boucle de ficelle.",
    ["Une ficelle de 1,60 m nouée en boucle par personne."],
    ["Apprendre d'abord la position de départ : la boucle derrière les pouces et les petits doigts, puis chaque index va chercher la ficelle dans la paume d'en face.", "Figures à deux : le « berceau du chat ». L'un tient la figure, l'autre la prend en pinçant les croix et en passant dessous.", "Quand on sait, on se passe la figure le plus longtemps possible."],
    ["Défi final : la plus longue série d'échanges à deux sans emmêler."], ["Apprendre soi-même deux figures avant : le berceau du chat et la tour Eiffel.", "Une corde douce, assez épaisse, est plus facile pour les petits."], ["De la ficelle douce"]);

  // ═════════════ RAPIDITÉ ═════════════
  s("happy-salmon", "Happy Salmon", "rapidite", 6, [3, 8], 5, "Trouver vite un partenaire pour faire le même geste.",
    ["Un paquet de 12 cartes chacun, tous debout, sans chaise."],
    ["Tout le monde retourne sa première carte et crie son action : « High five ! », « Check ! », « On échange ! », « Saumon ! »", "Dès que deux joueurs crient la même chose, ils font le geste ensemble et défaussent leur carte.", "Personne ne répond ? On met la carte sous le paquet et on tire la suivante."],
    ["Le premier sans carte crie « Fini ! »."], ["Très bruyant et très court : un réveil parfait.", "Version silencieuse : seulement les gestes."]);
  s("grabolo", "Grabolo", "rapidite", 5, [2, 6], 10, "Attraper avant les autres la bonne tuile.",
    ["Toutes les tuiles étalées face visible."],
    ["On lance 2 dés : l'un donne la forme ou l'animal, l'autre la couleur.", "Tout le monde cherche en même temps et pose la main sur la bonne tuile. On garde la tuile si c'est juste."],
    ["Quand il reste peu de tuiles, le plus gros tas gagne."], ["Pour équilibrer : les grands jouent avec une seule main derrière le dos."]);
  s("gobbit", "Gobb'it", "rapidite", 7, [2, 8], 15, "Croquer les proies et protéger ses cartes.",
    ["Tout le paquet distribué, face cachée devant soi."],
    ["Chacun retourne une carte à son tour. La mouche se fait croquer par le caméléon, l'araignée mange la mouche, et ainsi de suite.", "Quand sa carte peut croquer celle d'un autre, on tape vite sur sa pile pour la gagner. L'autre protège sa pile avec sa main.", "Erreur : on perd sa pile visible."],
    ["Celui qui a le plus de cartes à la fin gagne. Les éliminés deviennent des fantômes qui peuvent encore frapper."]);
  s("pit", "Pit", "rapidite", 8, [3, 8], 20, "Réunir une série complète en échangeant des cartes à la criée.",
    ["Autant de séries de 9 cartes que de joueurs, mélangées et distribuées."],
    ["Au signal, tout le monde échange en même temps. On annonce seulement le nombre de cartes : « Deux ! Deux ! Deux ! »", "On échange toujours autant de cartes que l'on reçoit, et elles doivent être identiques entre elles.", "Dès qu'on a 9 cartes de la même marchandise, on tape au centre (ou sur la sonnette)."],
    ["On marque la valeur de la série. Premier à 500 points."], ["Se fabrique avec un jeu de cartes : des carrés de même valeur, un par joueur."]);
  s("perfection", "Perfection", "rapidite", 4, [1, 4], 5, "Replacer toutes les formes avant que le plateau saute.",
    ["On mélange les pièces à côté du plateau et on remonte la minuterie."],
    ["Au départ, on place chaque forme dans son trou le plus vite possible.", "Quand on a fini, on arrête la minuterie."],
    ["Si le temps s'écoule, tout saute en l'air ! On garde son meilleur temps."], ["Commencer avec la moitié des pièces pour les 4-5 ans."]);

  // ═════════════ PETITS ═════════════
  s("premier-verger", "Mon premier verger", "petits", 2, [1, 4], 10, "Récolter les fruits tous ensemble avant le corbeau.",
    ["16 fruits en bois sur les arbres, le corbeau au début du chemin."],
    ["On lance le dé de couleurs et on met le fruit de cette couleur dans le panier.", "Le panier : on choisit le fruit qu'on veut. Le corbeau : il avance d'une case."],
    ["Tous les fruits cueillis avant l'arrivée du corbeau : tout le monde gagne."], ["Dès 2 ans : nommer les couleurs et les fruits en jouant."]);
  s("sos-ouistiti", "S.O.S. Ouistiti", "petits", 5, [2, 4], 15, "Retirer les bâtons sans faire tomber les singes.",
    ["On enfile les bâtons dans l'arbre et on verse les singes par le haut."],
    ["On lance le dé et on retire un bâton de cette couleur, le plus délicatement possible.", "Les singes qui tombent sont pour soi."],
    ["Quand tous les singes sont tombés, celui qui en a le moins gagne."]);
  s("crocodile-dentiste", "Croc'dentiste", "petits", 4, [2, 6], 5, "Appuyer sur les dents du crocodile sans le réveiller.",
    ["On ouvre la gueule du crocodile."],
    ["Chacun son tour, on appuie sur une dent.", "Une des dents, jamais la même, referme la gueule : clac !"],
    ["Celui qui se fait croquer a perdu… ou gagne un gage rigolo."], ["Ne pas jouer avec un enfant qui a vraiment peur : lui confier le rôle du dentiste qui compte les dents."]);
  s("bataflash", "Bata-Waf (bataille des petits)", "petits", 3, [2, 4], 10, "Une bataille où c'est le plus grand chien qui gagne.",
    ["Des cartes avec des chiens de 6 tailles. On distribue tout."],
    ["Chacun retourne sa première carte. Le plus grand chien remporte les cartes.", "Même taille : bataille ! On pose une carte cachée, puis une visible."],
    ["Celui qui a toutes les cartes, ou le plus au bout de 10 minutes, gagne."], ["On compare des tailles, pas des chiffres : parfait dès 3 ans. À fabriquer avec ses propres dessins !"]);
  s("piratatak", "Piratatak", "petits", 5, [2, 4], 15, "Assembler les 6 morceaux de son bateau avant l'attaque des pirates.",
    ["Un paquet de cartes : morceaux de bateau, pièces d'or, canons et pirates."],
    ["On retourne des cartes une à une. On peut s'arrêter et garder ce qu'on a retourné.", "Un pirate arrive : on perd tout ce qu'on a retourné ce tour-ci, sauf si on défausse un canon.", "Trois pièces d'or permettent d'acheter un morceau manquant."],
    ["Le premier qui a son bateau complet gagne."], ["Un premier « stop ou encore » pour apprendre à résister à la tentation."]);
  s("woolfy", "Le loup et les cochons (coopératif)", "petits", 4, [1, 5], 15, "Construire la maison de briques et rentrer avant le loup.",
    ["Un parcours dessiné de 20 cases, une maison en 6 briques, le loup au départ."],
    ["On lance le dé. De 1 à 4 : un cochon avance et gagne une brique s'il s'arrête sur une case dorée. 5 : on choisit quel cochon avance de 2. 6 : le loup avance de 3.", "On décide ensemble qui on fait bouger."],
    ["Tous les cochons rentrés et la maison finie avant le loup : gagné."], ["Se fabrique en 15 minutes avec des feutres et des bouchons : le faire décorer par les enfants."], ["Un parcours dessiné", "Un dé", "Des bouchons", "Des cubes"]);
  s("candy", "Trouve-couleurs", "petits", 4, [2, 8], 10, "Repérer le premier le bonbon demandé.",
    ["Des bonbons en papier de toutes les combinaisons de couleurs, étalés sur une nappe."],
    ["On lance 3 dés de couleur : ils décrivent un seul bonbon (papier gauche, centre, papier droit).", "Le premier qui pose le doigt dessus le garde."],
    ["Le premier avec 6 bonbons gagne."], ["Fabrication : 3 couleurs de feutres suffisent pour 27 bonbons différents."], ["Bonbons en papier coloriés", "3 dés de couleur"]);
  s("karuba-junior", "La chasse au trésor des tuiles", "petits", 4, [1, 4], 15, "Relier les explorateurs à leur trésor avant les pirates (coopératif).",
    ["Des explorateurs, des trésors et une pile de cartes chemin."],
    ["On retourne une carte chemin et on choisit ensemble où la poser pour prolonger la route.", "Certaines cartes sont des tigres, des impasses ou des bateaux de pirates qui avancent."],
    ["Tous les explorateurs reliés à un trésor avant l'arrivée des pirates : gagné."], ["Inspiré du principe des jeux de chemins pour enfants ; se fabrique avec des carrés de carton."], ["Des carrés de carton dessinés", "Des figurines"]);

  // ═════════════ PAPIER-CRAYON ═════════════
  s("sim", "Sim, le triangle interdit", "papier", 8, [2, 2], 5, "Ne jamais former un triangle de sa propre couleur.",
    ["Dessiner 6 points en hexagone. Une couleur chacun."],
    ["À tour de rôle, on relie deux points avec sa couleur.", "Seuls comptent les triangles dont les trois sommets sont des points de départ."],
    ["Celui qui trace un triangle de sa couleur a perdu. Il y a toujours un perdant : aucune égalité possible !"], [], PC);
  s("sos", "SOS", "papier", 6, [2, 4], 10, "Former le plus de fois le mot SOS.",
    ["Une grille vide, 6 × 6 ou plus."],
    ["On écrit un S ou un O dans une case libre.", "Si cela forme SOS en ligne, en colonne ou en diagonale, on l'entoure, on marque 1 point et on rejoue."],
    ["Grille pleine : le plus de points gagne."], [], PC);
  s("domino-papier", "Les dominos croisés", "papier", 6, [2, 2], 10, "Être le dernier à pouvoir poser son domino.",
    ["Une grille de 6 × 6. L'un joue vertical, l'autre horizontal."],
    ["Chacun colorie deux cases voisines libres, toujours dans son sens.", "On ne peut pas toucher une case déjà coloriée."],
    ["Celui qui ne peut plus jouer a perdu."], ["Se garder des emplacements que l'autre ne peut pas utiliser."], PC);
  s("labyrinthe-cache", "Le labyrinthe caché", "papier", 7, [2, 2], 15, "Traverser à l'aveugle le labyrinthe dessiné par l'autre.",
    ["Chacun trace en secret, sur une grille de 6 × 6, une entrée, une sortie et 12 murs. La sortie doit rester accessible."],
    ["On annonce un déplacement : « à droite ». L'autre répond « libre » ou « mur ».", "Si c'est libre, on continue. Si c'est un mur, on le note sur sa grille vide et c'est à l'autre."],
    ["Le premier sorti gagne."], [], PC);
  s("fantome-mots", "Le mot fantôme", "papier", 9, [2, 8], 15, "Ajouter une lettre sans jamais terminer un mot.",
    ["Rien à préparer : on peut même jouer à l'oral."],
    ["Le premier dit une lettre. Chacun en ajoute une, en pensant toujours à un vrai mot.", "Qui termine un mot de 4 lettres ou plus perd la manche.", "On peut douter : « À quel mot penses-tu ? » Si le joueur n'en a pas, il perd ; sinon, c'est celui qui a douté."],
    ["À chaque défaite, on gagne une lettre de FANTÔME. Le mot complet, on est éliminé."], ["Un dictionnaire pour trancher."], PC);
  s("carre-de-mots", "Le carré de lettres", "papier", 9, [2, 10], 20, "Placer 25 lettres imposées pour former le plus de mots.",
    ["Une grille vide de 5 × 5 chacun, à cacher aux autres."],
    ["À tour de rôle, chacun annonce une lettre. Tout le monde l'écrit aussitôt dans la case de son choix, sans jamais la déplacer.", "On continue jusqu'à remplir les 25 cases."],
    ["On compte les mots de 2 lettres et plus, en ligne et en colonne : autant de points que de lettres, 10 points pour un mot de 5 lettres.", "Le meilleur total gagne."], ["Calme et prenant, sans limite de joueurs : idéal en car ou en refuge."], PC);
  s("bete-aux-des", "La bête aux dés", "papier", 4, [2, 8], 10, "Dessiner le premier un insecte complet selon les dés.",
    ["Une feuille chacun et un dé."],
    ["On lance le dé : 6 = le corps, 5 = la tête, 4 = une aile (il en faut 2), 3 = une patte (6), 2 = une antenne (2), 1 = un œil (2).", "Il faut d'abord un 6 pour le corps, puis la tête avant les yeux et les antennes.", "Si le chiffre sert, on dessine et on rejoue."],
    ["Le premier insecte complet gagne. On vote aussi pour le plus drôle !"], ["À inventer avec d'autres dessins : un robot, un bonhomme de neige, un monstre."], ["Feuilles", "Crayons", "Un dé"]);
  s("nonogramme", "Le dessin codé (nonogramme)", "papier", 8, [1, 30], 20, "Retrouver une image cachée grâce aux nombres.",
    ["Distribuer une grille de 5 × 5 ou 10 × 10, avec des nombres au bout de chaque ligne et colonne."],
    ["« 3 1 » veut dire : un groupe de 3 cases noires, au moins une case blanche, puis 1 case noire.", "On noircit ce dont on est sûr, on met une croix dans les cases forcément blanches.", "On croise lignes et colonnes jusqu'à voir l'image."],
    ["L'image apparaît. Défi suivant : dessiner sa propre image et fabriquer la grille pour un copain."], ["Commencer ensemble au tableau avec une grille de 5 × 5."], ["Grilles imprimées", "Crayons et gommes"]);
  s("bataille-de-points", "Les points et les chemins", "papier", 7, [2, 2], 10, "Relier haut et bas, ou gauche et droite, avant l'autre.",
    ["Deux grilles de points décalées, une par couleur."],
    ["Chacun relie deux points voisins de sa couleur.", "On n'a pas le droit de croiser un trait adverse."],
    ["Le premier qui trace un chemin continu d'un bord à l'autre gagne."], ["Il y a toujours un gagnant, comme à Hex."], PC);
  s("nombres-croises", "Le compte à cinq cases", "papier", 8, [2, 30], 10, "Fabriquer le plus grand nombre possible avec des chiffres tirés au sort.",
    ["Chacun trace 5 cases côte à côte, et une case poubelle."],
    ["On tire un chiffre (dé à 10 faces ou papiers de 0 à 9). Chacun l'écrit aussitôt dans une case, ou à la poubelle.", "On tire 6 chiffres en tout. Impossible de changer d'avis."],
    ["Le plus grand nombre gagne 1 point. Variante : le plus petit, ou le plus proche de 50 000."], ["Se joue avec tout le groupe en même temps, sans attente."], ["Feuilles", "Crayons", "Papiers numérotés de 0 à 9"]);
})();

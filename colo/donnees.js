/* =========================================================
   Ma colo : données des outils (reprises de Cap Séjour)
   ========================================================= */

const SEJ = (window.SEJ = {});

/* =========================================================
   Sur le séjour : données des outils du directeur
   ========================================================= */

/* Groupe d'exemple pour essayer les outils : [prénom, sexe, âge, allergies, régimes] */
SEJ.demoKids = [
  [`Lina`, `F`, 9], [`Noah`, `G`, 10], [`Inès`, `F`, 10, [`Arachides`, `Fruits à coque`], [`PAI`]], [`Tom`, `G`, 8, [`Lait`]],
  [`Léa`, `F`, 9], [`Hugo`, `G`, 11], [`Jade`, `F`, 8], [`Lucas`, `G`, 9], [`Chloé`, `F`, 11], [`Nathan`, `G`, 7],
  [`Manon`, `F`, 7], [`Sacha`, `G`, 10], [`Emma`, `F`, 10], [`Adam`, `G`, 8, [`Gluten`]], [`Zoé`, `F`, 9, [], [`Végétarien`]],
  [`Gabriel`, `G`, 11], [`Louise`, `F`, 8], [`Yanis`, `G`, 9, [], [`Sans porc`]], [`Alice`, `F`, 6], [`Mathis`, `G`, 6],
  [`Rose`, `F`, 12], [`Ethan`, `G`, 12], [`Nina`, `F`, 7], [`Paul`, `G`, 7],
];

/* Les 14 allergènes à déclaration obligatoire (règlement UE n° 1169/2011, annexe II) */
SEJ.allergens = [`Gluten`, `Crustacés`, `Œufs`, `Poissons`, `Arachides`, `Soja`, `Lait`, `Fruits à coque`, `Céleri`, `Moutarde`, `Sésame`, `Sulfites`, `Lupin`, `Mollusques`];

/* Durées de sommeil recommandées (American Academy of Sleep Medicine, 2016) */
SEJ.sleep = {
  '35': { lo: 10, hi: 13, label: `3 à 5 ans`, nap: true },
  '612': { lo: 9, hi: 12, label: `6 à 12 ans`, nap: false },
  '1317': { lo: 8, hi: 10, label: `13 à 17 ans`, nap: false },
};

/* Situations de crise : ok = 2 (bon réflexe), 1 (acceptable), 0 (à éviter) */
SEJ.crises = [
  {
    id: `disparition`, icon: `compass`, title: `Un enfant manque à l'appel`, sub: `Retour de plage, 24 enfants, 4 animateurs`,
    steps: [
      { time: `17 h 40`, text: `Au moment de remonter dans le car après la plage, l'appel donne 23 enfants sur 24 : Noah manque. Un animateur pense l'avoir vu près des douches il y a dix minutes.`, o: [
        { t: `Tu fais monter le groupe dans le car avec deux animateurs qui refont l'appel, et tu organises la recherche avec les autres adultes, chacun sur une zone précise.`, ok: 2, e: `Le groupe d'abord : on le met en sécurité et on le recompte. Les adultes disponibles cherchent ensuite méthodiquement, en partant du dernier endroit où Noah a été vu.` },
        { t: `Tout le monde part chercher Noah, enfants compris, pour couvrir plus de terrain.`, ok: 0, e: `Disperser le groupe, c'est risquer de perdre d'autres enfants. Les mineurs ne participent jamais aux recherches.` },
        { t: `Tu attends au car une demi-heure : il va sûrement revenir tout seul.`, ok: 0, e: `Chaque minute compte. On ne parie jamais sur un retour spontané.` },
        { t: `Tu appelles tout de suite ses parents.`, ok: 0, e: `La famille sera informée, mais pas en premier : elle ne peut pas aider à retrouver Noah dans l'immédiat. D'abord sécuriser le groupe et chercher.` },
      ]},
      { time: `17 h 50`, text: `Douches, poste de secours, buvette : Noah reste introuvable. Le poste de secours n'a rien remarqué.`, o: [
        { t: `Tu appelles le 17 (ou le 112) en donnant un signalement précis : âge, tenue, taille, dernier lieu où il a été vu. Tu préviens aussi le poste de secours de la plage.`, ok: 2, e: `Une recherche courte et ciblée sans résultat suffit pour alerter : les forces de l'ordre et les secours peuvent élargir les recherches. Un signalement précis leur fait gagner du temps.` },
        { t: `Tu continues de chercher seul encore une heure avant d'alerter qui que ce soit.`, ok: 0, e: `Attendre retarde les moyens de recherche. Alerter n'est jamais un aveu d'échec.` },
        { t: `Tu ramènes le groupe au centre et tu reviendras chercher après le dîner.`, ok: 0, e: `On ne quitte pas les lieux sans avoir alerté et organisé la suite avec les secours.` },
      ]},
      { time: `18 h 05`, text: `Les gendarmes arrivent. Pendant que les recherches s'organisent…`, o: [
        { t: `Tu informes l'organisateur et la famille, tu restes joignable, tu notes l'heure de chaque fait et tu prépares l'information du SDJES.`, ok: 2, e: `Une disparition est une situation présentant des risques graves : l'organisateur informe sans délai le préfet (SDJES, art. R227-11 du CASF). Une main courante précise sera précieuse.` },
        { t: `Tu n'en parles à personne tant qu'il n'est pas retrouvé, pour ne pas affoler.`, ok: 0, e: `Le silence te met en faute et prive l'organisateur et la famille d'informations indispensables.` },
        { t: `Tu publies un message sur le blog du séjour pour demander de l'aide aux familles.`, ok: 0, e: `Jamais de communication publique : elle passe par l'organisateur, et la famille de Noah doit être informée directement.` },
      ]},
    ],
    memo: [`Mettre le groupe en sécurité et le recompter`, `Chercher vite et méthodiquement, sans les enfants`, `Alerter le 17 ou le 112 sans attendre`, `Informer l'organisateur, la famille et le SDJES (R227-11)`, `Tout noter : heures, faits, interlocuteurs`],
  },
  {
    id: `chute`, icon: `aid`, title: `Une chute en randonnée`, sub: `Suspicion de fracture, 12 enfants, 3 adultes`,
    steps: [
      { time: `10 h 20`, text: `En pleine randonnée, Inès (10 ans) glisse sur un rocher. Elle se tient le poignet, qui paraît déformé, et pleure de douleur.`, o: [
        { t: `Tu la rassures, tu immobilises le bras dans la position où il se trouve, et tu ne lui donnes ni à boire ni à manger.`, ok: 2, e: `On n'essaie jamais de remettre un membre en place. Rester à jeun est utile si une intervention est nécessaire.` },
        { t: `Tu remets doucement le poignet droit pour la soulager.`, ok: 0, e: `Manipuler une fracture peut aggraver les lésions (vaisseaux, nerfs). On immobilise sans réaligner.` },
        { t: `Tu lui donnes un antidouleur de la trousse.`, ok: 0, e: `Pas de médicament sans prescription ou protocole écrit. Le 15 te dira quoi faire.` },
      ]},
      { time: `10 h 25`, text: `Le reste du groupe attend, inquiet. Vous êtes trois adultes.`, o: [
        { t: `Tu appelles le 15 (ou le 112 si le réseau est faible), tu décris la situation et le lieu, puis tu suis les consignes. Un adulte reste avec Inès, les deux autres s'occupent du groupe.`, ok: 2, e: `Le médecin régulateur décide des secours adaptés. Le groupe reste encadré et occupé, à l'écart.` },
        { t: `Tu laisses le groupe à un seul adulte et tu redescends avec le troisième en portant Inès.`, ok: 0, e: `Transporter un blessé sans avis médical est risqué, et le groupe se retrouve sous-encadré.` },
        { t: `Vous terminez la randonnée : vous verrez au retour.`, ok: 0, e: `Une suspicion de fracture nécessite un avis médical rapide.` },
      ]},
      { time: `19 h 00`, text: `Inès a été conduite aux urgences, le poignet est fracturé. Le soir même…`, o: [
        { t: `Tu préviens sa famille et l'organisateur, tu notes l'accident au registre de soins, l'organisateur informe le SDJES, et vous faites la déclaration d'accident à l'assurance.`, ok: 2, e: `Un accident grave doit être signalé sans délai au préfet (SDJES, R227-11), et les responsables légaux informés.` },
        { t: `Tu attends le résultat des radios pour décider s'il faut prévenir la famille.`, ok: 0, e: `La famille est prévenue dès qu'un enfant est blessé ou conduit aux urgences.` },
        { t: `Tu préviens la famille mais pas le SDJES : ce n'est qu'une fracture.`, ok: 0, e: `Une fracture est un accident grave au sens de R227-11 : l'information est obligatoire.` },
      ]},
    ],
    memo: [`Protéger, rassurer, immobiliser sans réaligner`, `Rien à boire ni à manger, pas de médicament sans prescription`, `Appeler le 15 ou le 112 et suivre les consignes`, `Garder le groupe encadré`, `Famille, organisateur, SDJES, registre, assurance`],
  },
  {
    id: `fievre`, icon: `thermo`, title: `De la fièvre en pleine nuit`, sub: `2 h du matin, un enfant de 8 ans`,
    steps: [
      { time: `2 h 10`, text: `Un animateur te réveille : Tom (8 ans) est brûlant et a vomi deux fois. Sa fiche sanitaire ne signale rien de particulier.`, o: [
        { t: `Tu vas le voir, tu prends sa température, tu observes son état (réveil, comportement, taches sur la peau, raideur de la nuque) et tu l'installes au calme, à l'écart, avec un adulte.`, ok: 2, e: `Évaluer d'abord : des taches qui ne s'effacent pas à la pression, une raideur de la nuque, une somnolence inhabituelle ou une gêne pour respirer imposent d'appeler le 15 immédiatement.` },
        { t: `Tu lui donnes du paracétamol de la pharmacie du séjour.`, ok: 0, e: `Uniquement sur ordonnance ou protocole écrit. Sinon, c'est le 15 qui te conseillera.` },
        { t: `Tu le laisses dormir dans sa chambre : vous verrez demain matin.`, ok: 0, e: `Un enfant fiévreux qui vomit doit être surveillé, à l'écart des autres.` },
      ]},
      { time: `2 h 20`, text: `Tom a 39,5 °C. Il est fatigué mais répond normalement, sans taches sur la peau.`, o: [
        { t: `Tu appelles le 15 : le médecin régulateur te dit quoi faire (surveillance, médecin de garde ou urgences). Tu notes l'heure et ses consignes.`, ok: 2, e: `La nuit, le 15 conseille et oriente. Tu n'as pas à décider seul.` },
        { t: `Tu attends le matin pour appeler le médecin du village.`, ok: 1, e: `Possible si l'état est rassurant, mais avec cette fièvre et des vomissements chez un enfant, un avis du 15 dès maintenant est plus sûr.` },
        { t: `Tu cherches ses symptômes sur internet.`, ok: 0, e: `Internet ne remplace pas un avis médical.` },
      ]},
      { time: `8 h 00`, text: `Le régulateur a conseillé une surveillance et une consultation dans la journée. Au matin…`, o: [
        { t: `Tu préviens la famille, tu notes tout au registre de soins (heures, températures, appel au 15, consignes), tu organises la consultation et tu surveilles l'apparition d'autres cas.`, ok: 2, e: `Traçabilité, information des parents et vigilance collective : plusieurs cas peuvent révéler une épidémie (gastro-entérite) et imposer des mesures d'hygiène.` },
        { t: `Tu ne préviens pas la famille pour ne pas l'inquiéter.`, ok: 0, e: `Les parents doivent être informés de l'état de santé de leur enfant.` },
        { t: `Tu le renvoies en activité dès qu'il va un peu mieux.`, ok: 0, e: `Repos et surveillance jusqu'à l'avis médical.` },
      ]},
    ],
    memo: [`Évaluer l'état et isoler l'enfant au calme`, `Signes de gravité : appeler le 15 immédiatement`, `Pas de médicament sans prescription ou protocole écrit`, `Tout noter au registre de soins`, `Informer la famille et surveiller les autres enfants`],
  },
  {
    id: `alcool`, icon: `shield`, title: `Un animateur a bu`, sub: `Pendant la veillée`,
    steps: [
      { time: `21 h 15`, text: `Pendant la veillée, Maxime, animateur, revient d'une pause dehors : il sent l'alcool et parle fort devant les enfants.`, o: [
        { t: `Tu le retires discrètement de l'animation, tu le fais remplacer et tu lui parles à l'écart, calmement.`, ok: 2, e: `La sécurité des enfants d'abord, sans scène devant eux.` },
        { t: `Tu le reprends devant les enfants pour que ce soit clair pour tout le monde.`, ok: 0, e: `Une confrontation en public humilie, envenime la situation et inquiète les enfants.` },
        { t: `Tu le laisses finir la veillée, vous en parlerez demain.`, ok: 0, e: `Un adulte alcoolisé ne peut pas encadrer des mineurs.` },
      ]},
      { time: `21 h 25`, text: `À l'écart, il reconnaît avoir bu deux bières « pour décompresser ».`, o: [
        { t: `Tu rappelles le cadre (règlement intérieur, interdiction de l'alcool pendant le service, responsabilité envers les mineurs) et tu poses les conséquences : plus d'encadrement ce soir, entretien demain.`, ok: 2, e: `Un cadre clair, une réponse immédiate et proportionnée, puis un temps d'échange à froid.` },
        { t: `Tu lui dis que ce n'est pas grave tant que ça ne se reproduit pas.`, ok: 0, e: `Banaliser fragilise le cadre pour toute l'équipe.` },
        { t: `Tu le renvoies chez lui sur-le-champ, avec sa voiture.`, ok: 0, e: `Jamais au volant après avoir bu. Et une éventuelle sanction se décide avec l'organisateur, son employeur.` },
      ]},
      { time: `Le lendemain`, text: `Maxime est en forme ce matin. Que fais-tu de l'incident ?`, o: [
        { t: `Tu mènes un entretien formel, tu en rends compte par écrit à l'organisateur, qui décide des suites, et tu ajustes le planning.`, ok: 2, e: `Le directeur pose le cadre et alerte ; le pouvoir disciplinaire appartient à l'employeur.` },
        { t: `Tu en parles en réunion d'équipe en le citant, pour faire un exemple.`, ok: 1, e: `Rappeler la règle à toute l'équipe est utile, mais sans exposer un collègue.` },
        { t: `Tu oublies l'incident : il a bien travaillé ce matin.`, ok: 0, e: `Sans suite, la règle perd son sens et ta responsabilité reste engagée.` },
      ]},
    ],
    memo: [`Retirer l'animateur de l'encadrement, discrètement`, `Recadrer à l'écart, sans humilier`, `Jamais de conduite après avoir bu`, `Entretien formel et compte rendu écrit à l'organisateur`, `Rappeler la règle à l'équipe sans désigner personne`],
  },
  {
    id: `confidence`, icon: `heart`, title: `Une confidence inquiétante`, sub: `Un enfant révèle des violences`,
    steps: [
      { time: `15 h 30`, text: `Pendant un temps calme, Léa (9 ans) te confie qu'à la maison, un adulte la frappe quand elle désobéit.`, o: [
        { t: `Tu l'écoutes calmement, sans l'interroger ni mettre sa parole en doute. Tu la remercies et tu lui expliques que tu vas en parler à des personnes qui peuvent l'aider.`, ok: 2, e: `Accueillir la parole, rassurer, et être honnête sur la suite.` },
        { t: `Tu lui promets de garder le secret pour qu'elle continue à te faire confiance.`, ok: 0, e: `Ne jamais promettre le secret : tu as l'obligation de transmettre pour la protéger.` },
        { t: `Tu lui poses beaucoup de questions précises pour savoir exactement ce qui s'est passé.`, ok: 0, e: `Ce n'est pas ton rôle d'enquêter : des questions orientées peuvent fragiliser sa parole.` },
      ]},
      { time: `15 h 45`, text: `La conversation est terminée, Léa a rejoint son groupe.`, o: [
        { t: `Tu notes tout de suite ses mots exacts, la date, l'heure et le contexte, sans interprétation.`, ok: 2, e: `Un écrit fidèle et daté est essentiel pour les professionnels qui prendront le relais.` },
        { t: `Tu appelles ses parents pour avoir leur version.`, ok: 0, e: `Ne jamais contacter la famille dans ce cas : cela peut mettre l'enfant en danger.` },
        { t: `Tu préviens toute l'équipe pour que chacun la surveille.`, ok: 0, e: `L'information est partagée avec les seules personnes qui en ont besoin.` },
      ]},
      { time: `16 h 00`, text: `Et maintenant ?`, o: [
        { t: `Tu transmets une information préoccupante à la cellule départementale (CRIP), selon la procédure de l'organisateur. En cas de danger grave et immédiat, tu saisis le procureur ou tu appelles le 17. Le 119 peut te conseiller.`, ok: 2, e: `La CRIP évalue la situation ; le procureur intervient en cas de danger grave. Le 119 (Allô Enfance en Danger) répond 24 h/24.` },
        { t: `Tu attends la fin du séjour pour voir si elle en reparle.`, ok: 0, e: `Attendre peut laisser un enfant en danger. On transmet sans délai.` },
        { t: `Tu lui demandes de répéter son récit devant l'équipe.`, ok: 0, e: `Faire répéter un enfant est éprouvant et peut altérer sa parole.` },
      ]},
    ],
    memo: [`Écouter sans juger ni enquêter`, `Ne jamais promettre le secret`, `Noter les mots exacts, la date et l'heure`, `Ne pas contacter la famille`, `Transmettre à la CRIP, au procureur si danger grave ; 119 pour conseil`],
  },
  {
    id: `canicule`, icon: `sprout`, title: `Vigilance canicule`, sub: `Alerte orange sur trois jours`,
    steps: [
      { time: `La veille`, text: `Météo-France annonce une vigilance canicule orange pour les trois prochains jours. Une grande randonnée est prévue demain après-midi.`, o: [
        { t: `Tu adaptes le programme : activités physiques tôt le matin ou en soirée, activités calmes à l'ombre ou à l'intérieur aux heures les plus chaudes.`, ok: 2, e: `On décale l'effort et on protège les enfants aux heures chaudes, sans tout annuler.` },
        { t: `Tu maintiens la randonnée en prévoyant plus d'eau.`, ok: 0, e: `Boire ne suffit pas : un effort prolongé en pleine chaleur expose au coup de chaleur.` },
        { t: `Tu annules toutes les activités pendant trois jours.`, ok: 1, e: `Trop radical : mieux vaut adapter les horaires et le type d'activités.` },
      ]},
      { time: `20 h 00`, text: `Dans les chambres sous les toits, il fait 31 °C le soir.`, o: [
        { t: `Tu fais aérer la nuit et tôt le matin, fermer volets et fenêtres le jour, et tu installes les enfants dans les pièces les plus fraîches si possible.`, ok: 2, e: `Garder la fraîcheur de la nuit, se protéger du soleil le jour.` },
        { t: `Tu laisses tout ouvert en journée pour faire circuler l'air.`, ok: 0, e: `En journée, l'air extérieur est plus chaud : on ferme.` },
        { t: `Tu fais dormir tout le monde dehors, sans organisation particulière.`, ok: 0, e: `Tout changement de couchage doit garder la sécurité, la surveillance de nuit et la séparation filles / garçons.` },
      ]},
      { time: `17 h 30`, text: `Hugo (11 ans) a mal à la tête. Il est rouge et très fatigué.`, o: [
        { t: `Tu le mets au frais et au repos, tu le fais boire et tu le rafraîchis. S'il a de la fièvre, s'il est confus ou si son état ne s'améliore pas vite, tu appelles le 15.`, ok: 2, e: `Ce sont des signes possibles de coup de chaleur : refroidir, hydrater, surveiller, et demander un avis médical au moindre doute.` },
        { t: `Tu lui donnes un soda bien sucré et il retourne jouer.`, ok: 0, e: `Il lui faut de l'eau, du repos et de la fraîcheur, pas un retour à l'effort.` },
        { t: `Tu attends le dîner pour voir comment il évolue.`, ok: 0, e: `Ces signes doivent être pris en charge tout de suite.` },
      ]},
    ],
    memo: [`Suivre la vigilance Météo-France`, `Décaler les activités physiques, ombre et calme aux heures chaudes`, `Eau à volonté, chapeaux, crème solaire`, `Fermer le jour, aérer la nuit`, `Coup de chaleur : fraîcheur, eau, repos, 15 au moindre doute`],
  },
];


/* =========================================================
   Activités et planning
   ========================================================= */

/* Catégories d'activités : [libellé, couleur, intense ?] */
SEJ.actCats = {
  jeu: [`Jeu`, `#48e0a0`, false],
  sport: [`Sport`, `#3f8cff`, true],
  grand: [`Grand jeu`, `#ff9248`, true],
  manuel: [`Manuel`, `#a98bff`, false],
  nature: [`Nature`, `#2fbf71`, false],
  expression: [`Expression`, `#ff5c8a`, false],
  baignade: [`Baignade`, `#2ed3d6`, true],
  sortie: [`Sortie`, `#d6a46b`, true],
  calme: [`Temps calme`, `#93a9c9`, false],
  veillee: [`Veillée`, `#ffd23f`, false],
  projet: [`Projet des enfants`, `#ff8fd8`, false],
};
SEJ.slots = [`Matin`, `Après-midi`, `Veillée`];

/* Planning d'exemple : activités puis cases [jour, créneau, index d'activité] */
SEJ.demoPlan = {
  lib: [
    [`Jeux de présentation`, `jeu`], [`Installation et visite`, `calme`], [`Veillée « On fait connaissance »`, `veillee`],
    [`Grand jeu des pirates`, `grand`], [`Atelier bracelets`, `manuel`], [`Baignade au lac`, `baignade`],
    [`Randonnée et pique-nique`, `sortie`], [`Olympiades`, `sport`], [`Land art`, `nature`],
    [`Théâtre d'impro`, `expression`], [`Temps libre et courrier`, `calme`], [`Veillée contes`, `veillee`],
    [`Casino`, `veillee`], [`Conseil des enfants`, `projet`], [`Ateliers au choix`, `projet`],
    [`Préparation du spectacle`, `expression`], [`Spectacle et boum`, `veillee`], [`Rangement et bilan`, `calme`],
  ],
  cells: [
    [0, 0, 1], [0, 1, 0], [0, 2, 2],
    [1, 0, 13], [1, 0, 4], [1, 1, 3], [1, 2, 11],
    [2, 0, 8], [2, 1, 5], [2, 2, 9],
    [3, 0, 6], [3, 1, 6], [3, 2, 10],
    [4, 0, 14], [4, 1, 7], [4, 2, 12],
    [5, 0, 15], [5, 1, 5], [5, 1, 4], [5, 2, 16],
    [6, 0, 17], [6, 1, 10],
  ],
};

/* Banque d'idées : n nom, c catégorie, a âges [min, max], l lieu (int, ext, both), e énergie 1-3, d durée (min), m matériel, t principe, s conseil */
SEJ.ideas = [
  { n: `Poules, renards, vipères`, c: `grand`, a: [7, 12], l: `ext`, e: 3, d: 45, m: `Foulards de 3 couleurs, plots`, t: `Trois équipes : chacune chasse une équipe et fuit la troisième. Les prisonniers sont délivrés quand un coéquipier les touche.`, s: `Délimite clairement le terrain et fixe un signal d'arrêt.` },
  { n: `Le béret`, c: `jeu`, a: [6, 12], l: `both`, e: 3, d: 20, m: `Un foulard`, t: `Deux équipes numérotées face à face. À l'appel d'un numéro, les deux joueurs tentent de ramener le foulard dans leur camp sans être touchés.`, s: `Équilibre les numéros par âge et par gabarit.` },
  { n: `Douaniers et contrebandiers`, c: `grand`, a: [8, 14], l: `ext`, e: 3, d: 90, m: `Cartes « marchandises », foulards, plots`, t: `Les contrebandiers font passer des marchandises à travers une zone gardée par les douaniers. Chaque marchandise livrée rapporte des points.`, s: `Interdis les placages : un simple toucher suffit.` },
  { n: `Chasse au trésor à énigmes`, c: `grand`, a: [6, 12], l: `ext`, e: 2, d: 90, m: `Énigmes, enveloppes, un trésor`, t: `Chaque énigme résolue mène à la cachette suivante, jusqu'au trésor final.`, s: `Fais tester le parcours par un collègue avant le jeu.` },
  { n: `Rallye photo`, c: `grand`, a: [9, 17], l: `ext`, e: 2, d: 120, m: `Liste de défis photo, appareils`, t: `Par équipes, réaliser une liste de photos insolites ou de défis dans un périmètre donné.`, s: `Un adulte par équipe ou un périmètre fermé selon l'âge.` },
  { n: `Jeu de l'oie géant`, c: `grand`, a: [6, 11], l: `ext`, e: 2, d: 90, m: `Cases au sol, gros dé, épreuves`, t: `Un plateau géant tracé au sol : chaque case est une épreuve sportive, artistique ou de réflexion.`, s: `Alterne les épreuves physiques et calmes.` },
  { n: `Enquête géante`, c: `veillee`, a: [9, 17], l: `int`, e: 1, d: 120, m: `Personnages, indices, salles`, t: `Un mystère à résoudre : les enfants interrogent des personnages joués par les animateurs et recoupent les indices.`, s: `Prévois un indice « coup de pouce » si les équipes bloquent.` },
  { n: `Loup-garou`, c: `veillee`, a: [9, 17], l: `int`, e: 1, d: 45, m: `Cartes de rôles`, t: `Jeu de rôles caché : le village doit démasquer les loups-garous avant d'être dévoré.`, s: `Un animateur meneur de jeu ; veille à ce que personne ne soit exclu trop tôt.` },
  { n: `Casino`, c: `veillee`, a: [8, 17], l: `int`, e: 1, d: 90, m: `Jetons, tables de jeux, déguisements`, t: `Les animateurs tiennent des tables de jeux d'adresse et de hasard ; on mise des jetons (jamais d'argent).`, s: `Termine par une vente aux enchères de petits lots.` },
  { n: `Blind test`, c: `veillee`, a: [8, 17], l: `int`, e: 2, d: 60, m: `Enceinte, playlist, buzzers`, t: `Par équipes, reconnaître génériques, chansons et bruitages.`, s: `Varie les époques pour que tout le monde ait sa chance.` },
  { n: `Veillée contes`, c: `veillee`, a: [3, 10], l: `both`, e: 1, d: 45, m: `Lampes, tapis, un livre ou un conte appris`, t: `Une ambiance tamisée, un conteur, et des histoires à écouter ou à inventer ensemble.`, s: `Pas de feu sans autorisation : préfère des lampes ou des bougies LED.` },
  { n: `Sardines`, c: `jeu`, a: [6, 12], l: `both`, e: 2, d: 30, m: `Aucun`, t: `Un cache-cache à l'envers : un seul se cache, et ceux qui le trouvent se cachent avec lui.`, s: `Délimite les zones autorisées et compte les enfants à la fin.` },
  { n: `Ninja`, c: `jeu`, a: [8, 17], l: `both`, e: 2, d: 15, m: `Aucun`, t: `En cercle, chacun tente de toucher la main d'un voisin en un seul geste, puis se fige.`, s: `Parfait pour patienter avant un repas.` },
  { n: `Olympiades`, c: `sport`, a: [6, 14], l: `ext`, e: 3, d: 180, m: `Plots, cerceaux, cordes, chronos`, t: `Des ateliers sportifs et loufoques tournent par équipes : lancer, relais, adresse, course en sac.`, s: `Eau et ombre à chaque atelier ; évite les heures chaudes.` },
  { n: `Course d'orientation`, c: `nature`, a: [9, 17], l: `ext`, e: 2, d: 120, m: `Cartes, balises, poinçons`, t: `Trouver des balises à l'aide d'une carte, par équipes.`, s: `Périmètre connu, horaire de retour fixé, et un sifflet par équipe.` },
  { n: `Land art`, c: `nature`, a: [5, 17], l: `ext`, e: 1, d: 60, m: `Éléments naturels, appareil photo`, t: `Créer des œuvres éphémères avec feuilles, pierres et branches ramassées sur place.`, s: `On ne cueille pas : on ramasse ce qui est déjà tombé.` },
  { n: `Construction de cabanes`, c: `nature`, a: [6, 12], l: `ext`, e: 2, d: 120, m: `Branches, ficelle, bâches`, t: `Par petits groupes, imaginer et construire une cabane en forêt.`, s: `Vérifie le terrain (branches mortes en hauteur) avant de commencer.` },
  { n: `Attrape-rêves`, c: `manuel`, a: [7, 12], l: `int`, e: 1, d: 60, m: `Cercles, laine, perles, plumes`, t: `Tisser une toile dans un cercle et la décorer.`, s: `Prépare des modèles à plusieurs niveaux de difficulté.` },
  { n: `Bracelets brésiliens`, c: `manuel`, a: [8, 17], l: `both`, e: 1, d: 45, m: `Fils de couleur, épingles, scotch`, t: `Apprendre les nœuds de base et créer des motifs.`, s: `Idéal pour les temps calmes et les trajets.` },
  { n: `Tie and dye`, c: `manuel`, a: [6, 17], l: `ext`, e: 1, d: 90, m: `T-shirts blancs, élastiques, teintures, gants`, t: `Plier, nouer et teindre des t-shirts pour créer des motifs uniques.`, s: `Gants et tabliers ; teintures adaptées aux enfants.` },
  { n: `Fresque collective`, c: `expression`, a: [4, 17], l: `both`, e: 1, d: 120, m: `Grand papier, peintures, pinceaux`, t: `Une grande fresque sur le thème du séjour, à laquelle chacun contribue.`, s: `Laisse-la affichée : elle valorise le groupe tout le séjour.` },
  { n: `Théâtre d'impro`, c: `expression`, a: [9, 17], l: `int`, e: 2, d: 60, m: `Cartes de thèmes`, t: `Échauffements puis courtes scènes improvisées à partir de thèmes tirés au sort.`, s: `Personne n'est obligé de monter sur scène.` },
  { n: `Spectacle de fin de séjour`, c: `expression`, a: [6, 17], l: `both`, e: 2, d: 180, m: `Déguisements, musique, décors`, t: `Les enfants choisissent et préparent leurs numéros sur plusieurs séances, puis les présentent.`, s: `Un projet porté par les enfants, l'adulte accompagne.` },
  { n: `Journal du séjour`, c: `projet`, a: [9, 17], l: `int`, e: 1, d: 60, m: `Ordinateur ou papier, appareil photo`, t: `Une équipe de reporters raconte le séjour en articles, interviews et photos.`, s: `Respecte le droit à l'image : seulement les enfants autorisés.` },
  { n: `Conseil des enfants`, c: `projet`, a: [6, 17], l: `int`, e: 1, d: 30, m: `Boîte à idées, tableau`, t: `Un temps régulier où les enfants proposent, votent et décident d'une partie du programme.`, s: `Ce qui est décidé doit vraiment se faire.` },
  { n: `Jeux de Kim`, c: `jeu`, a: [4, 10], l: `int`, e: 1, d: 30, m: `Objets variés, bandeaux, aliments`, t: `Mémoriser, toucher, sentir ou goûter pour reconnaître des objets, les yeux bandés ou non.`, s: `Kim goût : vérifie les allergies avant.` },
  { n: `Jeux de parachute`, c: `jeu`, a: [3, 8], l: `both`, e: 2, d: 30, m: `Parachute de jeu, balles`, t: `Faire voler des balles, changer de place sous la toile, créer des vagues ensemble.`, s: `Parfait pour souder un groupe de petits.` },
  { n: `Défis coopératifs`, c: `jeu`, a: [8, 17], l: `ext`, e: 2, d: 60, m: `Cordes, planches, bandeaux`, t: `Des épreuves où l'équipe ne réussit que si tout le monde coopère : nœud humain, passage de rivière…`, s: `Prends le temps d'un retour en fin de jeu.` },
  { n: `Balade sensorielle`, c: `nature`, a: [3, 10], l: `ext`, e: 1, d: 45, m: `Bandeaux, parcours pieds nus`, t: `Découvrir la nature autrement : toucher, sentir, écouter, marcher pieds nus sur différents sols.`, s: `Inspecte le parcours avant (pas de verre ni d'épines).` },
  { n: `Observation des étoiles`, c: `nature`, a: [8, 17], l: `ext`, e: 1, d: 60, m: `Carte du ciel, lampes rouges, couvertures`, t: `Allongés dans l'herbe, repérer les constellations et raconter leurs légendes.`, s: `Comptage avant et après, et un coin à l'écart de toute route.` },
  { n: `Pêche aux petites bêtes`, c: `nature`, a: [5, 12], l: `ext`, e: 1, d: 90, m: `Épuisettes, bacs, boîtes loupe, guide`, t: `Observer les petites bêtes d'une mare ou d'un ruisseau, puis les relâcher.`, s: `Bord sécurisé, pas de baignade, un adulte au bord de l'eau.` },
  { n: `Balle au camp`, c: `sport`, a: [7, 14], l: `ext`, e: 3, d: 45, m: `Ballon mou, plots`, t: `Deux camps : éliminer les adversaires en les touchant avec le ballon, les éliminés rejoignent le « cimetière ».`, s: `Ballon mou, pas de tir à la tête.` },
  { n: `Ultimate`, c: `sport`, a: [10, 17], l: `ext`, e: 3, d: 60, m: `Frisbee, plots`, t: `Sport collectif sans contact : marquer en attrapant le disque dans la zone adverse.`, s: `Un sport fair-play : les joueurs arbitrent eux-mêmes.` },
  { n: `Atelier pâtisserie`, c: `manuel`, a: [6, 17], l: `int`, e: 1, d: 90, m: `Ingrédients, ustensiles, tabliers`, t: `Réaliser un goûter ou un gâteau en petits groupes.`, s: `Hygiène des mains, allergies vérifiées, accord de la cuisine.` },
  { n: `Jeux de société géants`, c: `jeu`, a: [6, 12], l: `both`, e: 1, d: 60, m: `Plateaux fabriqués, gros pions`, t: `Des classiques revisités en grand format, joués par équipes.`, s: `Les enfants peuvent en fabriquer un pendant un atelier manuel.` },
  { n: `Ventriglisse`, c: `sport`, a: [6, 14], l: `ext`, e: 3, d: 45, m: `Grande bâche, eau, savon noir`, t: `Une bâche savonnée sur une pente douce : on glisse !`, s: `Terrain sans cailloux, pente faible, un adulte en bout de bâche.` },
  { n: `Jeu des mimes et des mots`, c: `veillee`, a: [8, 17], l: `int`, e: 1, d: 45, m: `Papiers, sablier`, t: `Faire deviner des mots à son équipe en les décrivant, puis en un seul mot, puis en mime.`, s: `Prépare des mots adaptés à l'âge.` },
  { n: `Relais d'eau`, c: `jeu`, a: [6, 14], l: `ext`, e: 3, d: 45, m: `Éponges, seaux, gobelets troués`, t: `Par équipes, transporter de l'eau d'un seau à l'autre avec des moyens farfelus.`, s: `Idéal quand il fait chaud, sur un terrain herbeux.` },
];

/* Fiche sortie : ce qu'il faut emporter et vérifier */
SEJ.sortieCheck = [
  `Trousse de premiers secours complète`,
  `Copies des fiches sanitaires, PAI et traitements avec leurs ordonnances`,
  `Liste des enfants pour l'appel au départ, à chaque étape et au retour`,
  `Téléphone chargé et numéros utiles (organisateur, directeur, lieu de la sortie)`,
  `Eau en quantité, goûter, pique-nique si besoin`,
  `Casquettes, crème solaire, vêtements de pluie selon la météo`,
  `Réservations, billets et moyen de paiement`,
  `Gilets haute visibilité pour les déplacements au bord des routes`,
  `Sacs poubelle et mouchoirs`,
];

/* =========================================================
   Équipe, groupes, infirmerie, gestion
   ========================================================= */

/* Équipe d'exemple (numéros de la tranche réservée aux œuvres de fiction) */
SEJ.demoTeam = [
  { n: `Camille Martin`, role: `adj`, tel: `06 39 98 00 01`, q: [`BAFA`, `PSC1`, `Permis B`], urg: `Hélène Martin (mère)`, urgTel: `06 39 98 00 11` },
  { n: `Yassine Benali`, role: `anim`, tel: `06 39 98 00 02`, q: [`BAFA`, `Surveillant de baignade`], urg: `Karim Benali (frère)`, urgTel: `06 39 98 00 12` },
  { n: `Julie Roux`, role: `as`, tel: `06 39 98 00 03`, q: [`BAFA`, `PSC1`], urg: `Marc Roux (père)`, urgTel: `06 39 98 00 13` },
  { n: `Théo Lambert`, role: `stag`, tel: `06 39 98 00 04`, q: [`Stagiaire BAFA`, `PSC1`], urg: `Anne Lambert (mère)`, urgTel: `06 39 98 00 14` },
  { n: `Sarah Nguyen`, role: `anim`, tel: `06 39 98 00 05`, q: [`BAFA`, `Permis B`], urg: `Linh Nguyen (sœur)`, urgTel: `06 39 98 00 15` },
  { n: `Paul Girard`, role: `cuis`, tel: `06 39 98 00 06`, q: [], urg: ``, urgTel: `` },
];

/* Rôles : [libellé, couleur, compte dans l'encadrement ?] */
SEJ.roles = {
  dir: [`Direction`, `#ff5c8a`, false],
  adj: [`Adjoint/e`, `#ff9248`, true],
  anim: [`Animateur/ice`, `#2ed3d6`, true],
  stag: [`Stagiaire BAFA`, `#a98bff`, true],
  as: [`Assistant/e sanitaire`, `#48e0a0`, true],
  sb: [`Surveillant/e de baignade`, `#3f8cff`, true],
  cuis: [`Cuisine`, `#ffd23f`, false],
  tech: [`Entretien et technique`, `#93a9c9`, false],
  chauf: [`Chauffeur`, `#d6a46b`, false],
  interv: [`Intervenant/e`, `#e7a6ff`, false],
};
SEJ.quals = [`BAFD`, `BAFA`, `Stagiaire BAFA`, `Diplôme équivalent`, `PSC1`, `Surveillant de baignade`, `BNSSA`, `Diplôme sportif`, `Permis B`, `Permis D`];

/* Numéros utiles proposés par défaut (à compléter) */
SEJ.numPresets = [`Organisateur (astreinte)`, `SDJES du département`, `Gestionnaire du centre`, `Médecin le plus proche`, `Pharmacie de garde`, `Hôpital / urgences`, `Centre antipoison`, `Gendarmerie ou police locale`, `Transporteur`, `Taxi`];
SEJ.emergency = [[`15`, `SAMU`], [`18`, `Pompiers`], [`17`, `Police / gendarmerie`], [`112`, `Urgences (UE)`], [`114`, `Urgences par SMS`], [`119`, `Enfance en danger`]];

/* Groupes d'activité : thèmes de séjour et groupes proposés [nom, emoji, effectif max] */
SEJ.groupThemes = [
  { id: `ski`, n: `Ski et snowboard`, e: `🎿`, groups: [[`Ski débutant`, `⛷️`, 8], [`Ski intermédiaire`, `⛷️`, 10], [`Ski confirmé`, `⛷️`, 10], [`Snowboard débutant`, `🏂`, 8], [`Snowboard confirmé`, `🏂`, 8], [`Raquettes et luge`, `🛷`, 12]] },
  { id: `mer`, n: `Mer et glisse`, e: `🏄`, groups: [[`Surf débutant`, `🏄`, 8], [`Surf confirmé`, `🏄`, 8], [`Voile`, `⛵`, 8], [`Kayak et paddle`, `🛶`, 10], [`Snorkeling`, `🤿`, 8], [`Pêche à pied`, `🦀`, 12]] },
  { id: `cheval`, n: `Équitation`, e: `🐴`, groups: [[`Débutants`, `🐴`, 8], [`Galop 1 et 2`, `🐎`, 8], [`Galop 3 et plus`, `🐎`, 8], [`Soins aux poneys`, `🪮`, 10]] },
  { id: `multi`, n: `Multisport`, e: `🧗`, groups: [[`Escalade`, `🧗`, 8], [`VTT`, `🚵`, 10], [`Tir à l'arc`, `🏹`, 10], [`Course d'orientation`, `🧭`, 12], [`Canoë`, `🛶`, 10]] },
  { id: `arts`, n: `Arts et expression`, e: `🎭`, groups: [[`Théâtre`, `🎭`, 12], [`Musique`, `🎸`, 10], [`Danse`, `💃`, 12], [`Arts plastiques`, `🎨`, 12], [`Vidéo et photo`, `🎬`, 8]] },
  { id: `vie`, n: `Groupes de vie`, e: `🌺`, groups: [[`Les Tortues`, `🐢`, 8], [`Les Dauphins`, `🐬`, 8], [`Les Requins`, `🦈`, 8], [`Les Perroquets`, `🦜`, 8]] },
  { id: `transport`, n: `Transport`, e: `🚌`, groups: [[`Car 1`, `🚌`, 50], [`Car 2`, `🚌`, 50], [`Minibus`, `🚐`, 8]] },
  { id: `vide`, n: `Personnalisé`, e: `✨`, groups: [] },
];
SEJ.groupColors = [`#2ed3d6`, `#ff5c8a`, `#ffd23f`, `#3f8cff`, `#ff9248`, `#48e0a0`, `#a98bff`, `#e7a6ff`];

/* Infirmerie */
SEJ.moments = [`Matin`, `Midi`, `Goûter`, `Soir`, `Coucher`];
SEJ.motifs = [`Égratignure`, `Maux de tête`, `Mal au ventre`, `Piqûre d'insecte`, `Coup de soleil`, `Saignement de nez`, `Fièvre`, `Mal de dents`, `Ampoule`, `Chute`];
SEJ.suites = [`Aucune`, `Surveillance`, `Parents informés`, `Médecin consulté`, `Appel au 15`, `Urgences`];

/* Cahier de bord */
SEJ.logCats = { info: [`Info`, `#2ed3d6`], sante: [`Santé`, `#48e0a0`], incident: [`Incident`, `#ff6b81`], famille: [`Famille`, `#ffd23f`], equipe: [`Équipe`, `#a98bff`], activite: [`Activité`, `#ff9248`], securite: [`Sécurité`, `#3f8cff`] };

/* Caisse */
SEJ.caisseCats = [`Alimentation`, `Activités`, `Transport`, `Hébergement`, `Pharmacie`, `Matériel`, `Communication`, `Divers`];

/* Message aux familles */
SEJ.meteo = [[`☀️`, `Grand soleil`, `un grand soleil nous a accompagnés toute la journée`], [`⛅`, `Nuageux`, `le ciel était un peu nuageux, mais l'énergie était au rendez-vous`], [`🌧️`, `Pluie`, `la pluie s'est invitée, ce qui ne nous a pas empêchés de bien nous amuser`], [`❄️`, `Neige`, `la neige était au rendez-vous`], [`🌬️`, `Vent`, `le vent a soufflé fort aujourd'hui`], [`🌡️`, `Chaleur`, `il a fait très chaud : nous avons adapté le rythme et beaucoup bu`]];
SEJ.moods = [[`Joyeuse`, `L'ambiance était joyeuse et pleine de rires.`], [`Sportive`, `Une journée sportive : tout le monde s'est bien dépensé !`], [`Calme`, `Une journée plus calme, pour reprendre des forces.`], [`Festive`, `Une journée sous le signe de la fête !`], [`Créative`, `Les enfants ont débordé d'imagination.`], [`Aventureuse`, `Une vraie journée d'aventure !`]];

/* Réunion d'équipe */
SEJ.odj = [`Bilan de la journée`, `Programme de demain`, `Point santé`, `Point enfants`, `Organisation et logistique`, `Vie d'équipe`, `Accompagnement des stagiaires`, `Sécurité`];

/* Services des enfants */
SEJ.tasks = [`Mettre la table`, `Débarrasser`, `Essuyer les tables`, `Balayer le réfectoire`, `Vaisselle`, `Poubelles et tri`, `Rangement du matériel`, `Préparer le goûter`];

/* Mallette du directeur, par phase */
SEJ.mallette = [
  { phase: `Avant le départ`, groups: [
    { t: `Administratif`, items: [
      `Récépissé de déclaration du séjour (TAM) et fiche complémentaire à jour`,
      `Projet éducatif de l'organisateur et projet pédagogique du séjour`,
      `Liste des enfants et de l'équipe, avec les contacts des familles`,
      `Copies des diplômes et qualifications de l'équipe`,
      `Contrats d'engagement éducatif signés`,
      `Attestation d'assurance responsabilité civile de l'organisateur`,
      `Autorisations parentales (sorties, transport, droit à l'image)`,
      `Séjour à l'étranger : autorisations de sortie du territoire, pièces d'identité, cartes européennes d'assurance maladie`,
    ]},
    { t: `Santé`, items: [
      `Fiches sanitaires de liaison de chaque enfant`,
      `PAI et traitements, avec les ordonnances`,
      `Registre des soins`,
      `Trousses de premiers secours complètes, dont une pour chaque sortie`,
    ]},
    { t: `Organisation`, items: [
      `Planning des activités et tableau de service`,
      `Réservations des activités et des transports confirmées`,
      `Qualifications vérifiées pour les activités spécifiques (baignade, activités physiques)`,
      `Budget prévisionnel, caisse et carnet de reçus`,
      `Téléphone du séjour, chargeur et batterie de secours`,
      `Numéro d'astreinte de l'organisateur et coordonnées du SDJES`,
    ]},
  ]},
  { phase: `À l'arrivée`, groups: [
    { t: `Les lieux`, items: [
      `Visite des locaux avec l'équipe et repérage des issues de secours`,
      `Exercice d'évacuation dans les premiers jours`,
      `Vérification des chambres, des couchages et des sanitaires`,
      `Pharmacie rangée sous clé, registre des soins accessible`,
    ]},
    { t: `Les enfants`, items: [
      `Traitements, ordonnances et argent de poche récupérés et notés`,
      `Règles de vie présentées et construites avec les enfants`,
      `Allergies et régimes transmis à la cuisine`,
      `Familles informées de la bonne arrivée, selon le dispositif de l'organisateur`,
    ]},
    { t: `L'équipe`, items: [
      `Réunion de lancement : rôles, référents, planning des repos`,
      `Numéros d'urgence, plannings et menus affichés`,
      `Organisation de la surveillance de nuit définie`,
    ]},
  ]},
  { phase: `Fin du séjour`, groups: [
    { t: `Les enfants`, items: [
      `Argent de poche restitué, avec signature`,
      `Traitements et ordonnances rendus aux familles`,
      `Informations de santé importantes transmises aux familles`,
      `Objets trouvés regroupés et inventoriés`,
    ]},
    { t: `Les lieux et la gestion`, items: [
      `État des lieux des locaux et du matériel`,
      `Bilan financier et justificatifs remis à l'organisateur`,
      `Registre des soins et cahier de bord transmis à l'organisateur`,
    ]},
    { t: `Le bilan`, items: [
      `Bilan avec l'équipe`,
      `Évaluations et validations des stagiaires BAFA`,
      `Bilan du séjour rédigé pour l'organisateur`,
    ]},
  ]},
];

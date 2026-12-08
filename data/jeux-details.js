/*
 * Explications détaillées pour les jeux qui en ont besoin.
 * Chaque section : { titre, texte?, items?: [...] }. Dans un item, « Mot : explication » met le mot en gras.
 */
(function () {
  const D = {
    // ═════════════ LOUP-GAROU ═════════════
    "loup-garou": {
      duree: 60,
      deroulement: [
        "Mise en place : tout le monde s'assoit en cercle. Le ou la meneur/euse (un animateur/ice au début) distribue une carte rôle face cachée à chaque joueur. Chacun regarde sa carte en secret et la garde cachée.",
        "Première nuit : le ou la meneur/euse dit « Le village s'endort » : tout le monde ferme les yeux et baisse la tête. Il ou elle appelle ensuite les rôles un par un, dans l'ordre de la nuit (voir plus bas). Chaque rôle appelé ouvre les yeux, agit en silence avec des gestes, puis se rendort.",
        "Les loups-garous se réveillent ensemble, se reconnaissent et désignent du doigt, d'un commun accord, une victime. Ils se rendorment.",
        "Lever du jour : « Le village se réveille ». Le ou la meneur/euse annonce qui a été dévoré cette nuit. La victime retourne sa carte : son rôle est révélé et elle est éliminée.",
        "Débat : les villageois discutent pour trouver les loups. Chacun peut accuser, se défendre, bluffer. Les loups, eux, font semblant d'être des villageois.",
        "Vote : au signal, chacun pointe du doigt la personne qu'il veut éliminer. La personne qui a le plus de voix est éliminée et montre sa carte. En cas d'égalité, on revote entre les ex æquo, ou personne n'est éliminé.",
        "On enchaîne nuit et jour jusqu'à la victoire d'un camp."
      ],
      sections: [
        { titre: "🏆 Qui gagne ?", items: [
          "Les villageois : quand tous les loups-garous sont éliminés.",
          "Les loups-garous : quand ils sont aussi nombreux que les villageois encore en vie.",
          "Les amoureux (si Cupidon les relie en étant de camps différents) : s'ils sont les deux derniers survivants."
        ] },
        { titre: "🃏 Les rôles de base", items: [
          "Loup-garou : chaque nuit, avec les autres loups, il choisit une victime. Le jour, il se fait passer pour un villageois. Il ne peut pas dévorer un autre loup.",
          "Simple villageois : aucun pouvoir, juste son flair et sa voix pendant les débats. C'est le rôle le plus nombreux.",
          "Voyante : chaque nuit, elle désigne un joueur et le ou la meneur/euse lui montre discrètement sa carte. Elle doit aider le village sans se faire repérer par les loups.",
          "Sorcière : elle a deux potions pour toute la partie. La potion de vie sauve la victime des loups (le ou la meneur/euse lui montre qui a été attaqué). La potion de mort élimine le joueur de son choix. Elle peut utiliser les deux la même nuit.",
          "Chasseur : quand il est éliminé (la nuit ou par le vote), il désigne immédiatement un joueur qui est éliminé avec lui.",
          "Cupidon : la première nuit seulement, il désigne deux joueurs qui deviennent amoureux (le ou la meneur/euse les touche, ils ouvrent les yeux et se reconnaissent). Si l'un meurt, l'autre meurt de chagrin.",
          "Petite fille : pendant le tour des loups, elle peut entrouvrir les yeux pour les espionner. Si les loups la voient, ils peuvent la choisir comme victime.",
          "Salvateur : chaque nuit, il protège un joueur (lui-même compris) contre les loups, mais jamais deux nuits de suite la même personne."
        ] },
        { titre: "🌙 Ordre d'appel la nuit", items: [
          "1re nuit seulement : Cupidon, puis les amoureux se reconnaissent.",
          "Salvateur : il choisit qui protéger.",
          "Voyante : elle découvre une carte.",
          "Loups-garous : ils choisissent leur victime.",
          "Petite fille : elle espionne pendant le tour des loups.",
          "Sorcière : on lui montre la victime, elle décide d'utiliser ou non ses potions."
        ] },
        { titre: "👥 Combien de loups ?", items: [
          "8 joueurs : 2 loups, 1 voyante, 1 sorcière, 4 villageois.",
          "10 à 12 joueurs : 2 ou 3 loups, voyante, sorcière, chasseur, le reste villageois.",
          "13 à 18 joueurs : 3 ou 4 loups, voyante, sorcière, chasseur, Cupidon, petite fille, salvateur, le reste villageois.",
          "Plus de 18 : on fait deux villages, chacun avec son ou sa meneur/euse."
        ] },
        { titre: "🎙️ Le script du ou de la meneur/euse", items: [
          "« La nuit tombe sur le village de Thiercevallée. Tout le monde s'endort… » (on laisse un silence, les yeux se ferment)",
          "« Cupidon se réveille et désigne deux amoureux… Cupidon se rendort. »",
          "« La voyante se réveille et désigne la personne dont elle veut connaître le secret… La voyante se rendort. »",
          "« Les loups-garous se réveillent, se reconnaissent et choisissent leur victime… Les loups se rendorment. »",
          "« La sorcière se réveille. Voici la victime de cette nuit. Veut-elle la sauver ? Veut-elle utiliser sa potion de mort ?… La sorcière se rendort. »",
          "« Le soleil se lève sur le village… Tout le monde se réveille… sauf une personne : cette nuit, les loups ont dévoré… »"
        ] },
        { titre: "⚠️ Règles d'or à annoncer", items: [
          "On ne montre jamais sa carte, même pour se défendre.",
          "Les éliminés ne parlent plus et ne font aucun signe : ils deviennent spectateurs et gardent le silence.",
          "Pendant la nuit, on garde la tête baissée et on ne fait pas de bruit (pas de frottement de mains pour faire croire qu'on est loup).",
          "On ne jure pas « sur la tête de sa mère » : tout le monde a le droit de bluffer, c'est le jeu.",
          "On accuse le personnage, pas la personne : rien de méchant ou de personnel."
        ] },
        { titre: "💡 Astuces pour bien l'animer", items: [
          "Pour une première partie : seulement loups, voyante, sorcière et villageois.",
          "Annoncer les nuits avec une voix grave, une lumière tamisée, une musique d'ambiance.",
          "Donner une petite histoire à chaque mort : « on a retrouvé ses chaussons au bord du puits… »",
          "Limiter le débat à 3 à 5 minutes avec un sablier pour garder le rythme.",
          "Faire tourner le rôle de meneur/euse : les ados adorent le tenir après 2 ou 3 parties.",
          "Pour les éliminés trop tôt : leur confier une mission (aider le ou la meneur/euse, observer qui bluffe) ou enchaîner vite une nouvelle partie."
        ] }
      ]
    },

    // ═════════════ VILLAGE MAUDIT ═════════════
    "loup-garou-grandeur-nature": {
      sections: [
        { titre: "🗺️ Organisation de la journée", items: [
          "Matin : distribution des rôles en secret, présentation de l'histoire du village.",
          "Phases « jour » de 30 min : épreuves par équipes de villageois (énigmes, adresse, course) qui rapportent des indices sur l'identité des loups.",
          "Conseils du village (toutes les heures) : débat de 10 min, puis vote. L'éliminé révèle sa carte.",
          "Missions des loups : réaliser des actions discrètes validées par un animateur/ice (voler un objet, faire dire un mot, placer un indice trompeur).",
          "Fin : soit tous les loups sont démasqués, soit les loups ont réussi toutes leurs missions."
        ] },
        { titre: "🔎 Exemples d'indices", items: [
          "« Un des loups porte du bleu aujourd'hui. »",
          "« Un des loups a le prénom qui commence par une voyelle. »",
          "« Les loups ne sont pas dans la même chambre. »"
        ] }
      ]
    },

    // ═════════════ MURDER PARTY ═════════════
    "murder-party": {
      sections: [
        { titre: "🗓️ Préparation (2 à 3 jours avant)", items: [
          "Choisir un univers : manoir anglais, cirque, paquebot, festival de cinéma, école de magie inventée.",
          "Écrire le crime : qui est la victime, qui est le coupable, comment, avec quoi, pourquoi.",
          "Créer autant de personnages que de joueurs, chacun avec : une identité, un lien avec la victime, un secret, un objectif personnel, ce qu'il sait sur les autres.",
          "Préparer les indices : lettres, objets, fausse arme en carton, ticket, photo, et les heures où ils seront révélés.",
          "Distribuer les fiches personnages la veille pour que chacun prépare son costume."
        ] },
        { titre: "⏱️ Déroulement type (2 h)", items: [
          "0 h 00 : accueil des invités en costume, chacun se présente avec son personnage.",
          "0 h 15 : découverte du « crime » mise en scène par l'équipe.",
          "0 h 20 à 1 h 30 : enquête libre. Les joueurs interrogent, négocient, échangent des informations. Toutes les 20 min, un nouvel indice est révélé.",
          "1 h 30 : chaque joueur écrit son accusation (coupable, arme, mobile).",
          "1 h 45 : révélation finale théâtrale et remise des prix (meilleur détective, meilleur costume, meilleur menteur/euse)."
        ] },
        { titre: "💡 Conseils", items: [
          "Chaque personnage doit avoir une raison d'être suspect : personne ne doit s'ennuyer.",
          "Le coupable sait qu'il est coupable : il a le droit de mentir.",
          "Prévoir un « maître du jeu » qui répond aux questions sur les règles et relance les joueurs perdus.",
          "Pour les 10-12 ans : préférer un vol de bijou ou une disparition plutôt qu'un meurtre."
        ] }
      ]
    },

    // ═════════════ KILLER ═════════════
    "killer": {
      sections: [
        { titre: "📜 Règles complètes", items: [
          "Mise en place : écrire sur des cartes le nom de chaque joueur et une mission. Mélanger et distribuer pour former une boucle (A vise B, B vise C… le dernier vise A). Personne ne doit se viser lui-même.",
          "Élimination : la cible est éliminée seulement si elle fait l'action de la mission à la demande ou à cause du tueur (prendre l'objet qu'il tend, dire le mot…).",
          "Récupération : la victime donne sa carte au tueur, qui récupère sa cible et sa mission.",
          "Annonce : chaque élimination est déclarée à l'équipe d'animation (heure, mission), qui l'annonce au repas.",
          "Fin : le dernier joueur en vie gagne. On peut aussi récompenser l'élimination la plus créative."
        ] },
        { titre: "🎯 Exemples de missions", items: [
          "Lui faire dire « banane ».",
          "Lui faire tenir ton verre pendant 3 secondes.",
          "Lui faire faire un high five.",
          "Lui faire chanter une chanson avec toi.",
          "Lui faire écrire son prénom sur une feuille.",
          "Lui faire porter ta casquette."
        ] },
        { titre: "🚫 Zones et moments interdits", items: [
          "Pas de jeu pendant les repas, les temps calmes, la nuit et les activités à risque (baignade, escalade).",
          "Pas de missions avec contact physique, nourriture ou objet personnel de valeur.",
          "Les animateurs/ices peuvent jouer, mais ne peuvent pas utiliser leur autorité pour éliminer."
        ] }
      ]
    },

    // ═════════════ FORT BOYARD ═════════════
    "fort-boyard": {
      sections: [
        { titre: "🗝️ Organisation", items: [
          "Une salle (ou un espace) par épreuve, tenue par un animateur/ice qui chronomètre et valide.",
          "Équipes de 4 à 6 avec une feuille de route qui fixe l'ordre des salles.",
          "Chaque salle dure 3 à 5 minutes. Épreuve réussie = 1 clé.",
          "Phase des indices : chaque clé permet de jouer une épreuve d'indice (énigme, jeu d'adresse en duel contre un animateur/ice).",
          "Salle du trésor : l'équipe a 3 minutes pour trouver le mot code à partir de ses indices. Si elle trouve, elle gagne les boyards (chocolats)."
        ] },
        { titre: "🎪 Idées d'épreuves", items: [
          "Adresse : faire tenir une tour de gobelets, lancer des balles dans des seaux, sortir des objets d'un bac de gelée avec une pince.",
          "Réflexion : énigme du vieux sage, puzzle chronométré, jeu de mémoire.",
          "Courage (toujours au choix) : sortir un objet d'une boîte mystère (spaghettis, gelée), parcours les yeux bandés guidé par l'équipe.",
          "Physique : parcours d'obstacles, ramper sous une toile, traverser sur des briques.",
          "Duel : pierre-feuille-ciseaux géant, bras de fer chinois, jeu de rapidité contre un animateur/ice."
        ] },
        { titre: "📝 Exemple d'indices pour le mot « soleil »", items: ["Chaud", "Lumière", "Été", "Étoile", "Lunettes"] }
      ]
    },

    // ═════════════ BURGER QUIZ ═════════════
    "burger-quiz": {
      sections: [
        { titre: "🍔 Les manches en détail", items: [
          "Nuggets : chaque équipe répond à 6 questions à choix multiples, chacune son tour. 1 point par bonne réponse.",
          "Sel ou poivre : l'animateur/ice annonce deux catégories (« sel » = un animal, « poivre » = un fromage). Il lit des mots rapides ; il faut répondre « sel », « poivre » ou « les deux ». Une erreur fait perdre la main.",
          "Menus : trois thèmes au choix (un sérieux, un rigolo, un bizarre). L'équipe choisit et répond à 5 questions en rafale.",
          "Addition : 1 minute de questions rapides pour chaque équipe, sans passer.",
          "Burger de la mort : un joueur de l'équipe en tête écoute 10 questions à la suite sans répondre, puis doit donner les 10 réponses dans l'ordre. Réussite = victoire, une erreur = tout est perdu."
        ] },
        { titre: "🎬 Mise en scène", items: [
          "Deux équipes face à face : Ketchup (rouge) et Mayo (jaune), avec buzzers ou objets sonores.",
          "L'animateur/ice présentateur/ice fait le show : vannes, fausses règles, bonus absurdes.",
          "Scores affichés en grand avec le tableau des scores AniGame.",
          "Prévoir 10 % de questions vraiment absurdes : c'est l'esprit du jeu."
        ] }
      ]
    },

    // ═════════════ ESCAPE GAME ═════════════
    "escape-game-maison": {
      sections: [
        { titre: "🧩 Types d'énigmes faciles à fabriquer", items: [
          "Cadenas à chiffres : le code est caché dans une image, une addition, un calendrier.",
          "Message codé : code César (A=D), alphabet à symboles, message à lire dans un miroir.",
          "Puzzle : une carte découpée révèle un mot au dos.",
          "Lumière noire : un indice écrit au feutre invisible.",
          "Fouille : un objet caché dans la salle (sous une chaise, dans un livre).",
          "Association : relier des couleurs à des chiffres pour obtenir un code.",
          "Coopération : deux moitiés d'un message dans deux pièces différentes."
        ] },
        { titre: "🗺️ Construire le scénario", items: [
          "Partir de la fin : quel est le dernier cadenas, que contient le coffre final ?",
          "Écrire la chaîne à l'envers : chaque énigme donne la clé de la précédente.",
          "Prévoir 6 à 10 énigmes pour 45 minutes.",
          "Mettre des énigmes en parallèle pour que tout le monde ait quelque chose à faire.",
          "Préparer une feuille de réinitialisation pour remettre la salle en place entre deux équipes."
        ] }
      ]
    },

    // ═════════════ CHASSE AU TRÉSOR ═════════════
    "chasse-tresor": {
      sections: [
        { titre: "🧭 Idées d'étapes", items: [
          "Rébus : un dessin qui donne le nom du lieu suivant.",
          "Photo mystère : un détail en gros plan d'un endroit du centre.",
          "Charade ou devinette.",
          "Épreuve sportive : réussir 5 paniers pour obtenir l'indice.",
          "Message codé à déchiffrer avec une grille.",
          "Carte au trésor découpée en morceaux à rassembler."
        ] }
      ]
    },

    // ═════════════ ENQUÊTE POLICIÈRE ═════════════
    "enquete-policiere": {
      sections: [
        { titre: "🕵️ Fiche scénario à remplir", items: [
          "Le délit : quoi, où, quand (heure précise).",
          "Les suspects (4 à 6) : nom, métier, lien avec la victime, alibi, secret, déguisement.",
          "Le coupable : comment il a fait, pourquoi, quelle erreur l'a trahi.",
          "Les indices vrais (5 à 8) et les fausses pistes (3 ou 4).",
          "Le parcours des équipes : dans quel ordre elles rencontrent les suspects."
        ] },
        { titre: "🔬 Ateliers d'enquête possibles", items: [
          "Relevé d'empreintes au cacao en poudre et scotch.",
          "Comparaison d'écritures.",
          "Analyse de « traces » (chaussures dans la boue, cheveux, fibres de tissu).",
          "Reconstitution d'une lettre déchirée.",
          "Interrogatoire avec questions limitées (3 questions par suspect)."
        ] }
      ]
    },

    // ═════════════ CATCH D'IMPRO ═════════════
    "catch-impro": {
      sections: [
        { titre: "🎭 Catégories d'impro", items: [
          "Libre : aucune contrainte.",
          "Chantée : toute la scène en chanson.",
          "Muette : sans un mot.",
          "À la manière de : un film d'horreur, un documentaire animalier, un dessin animé, un journal télé.",
          "Rimée : toutes les répliques doivent rimer.",
          "Alphabet : chaque réplique commence par la lettre suivante de l'alphabet.",
          "Ralenti / accéléré : l'arbitre change la vitesse pendant la scène."
        ] },
        { titre: "🚩 Les fautes sifflées par l'arbitre", items: [
          "Refus de jeu : ne pas accepter une proposition d'un partenaire.",
          "Cabotinage : faire rire au détriment de l'histoire.",
          "Hors thème : la scène ne respecte pas le thème ou la catégorie.",
          "Confusion : personne ne comprend qui est qui.",
          "Trois fautes = un point pour l'équipe adverse."
        ] }
      ]
    },

    // ═════════════ TIME'S UP ═════════════
    "times-up": {
      sections: [
        { titre: "📌 Règles précises", items: [
          "Chaque équipe a 30 secondes par tour. Le joueur qui fait deviner pioche, l'équipe propose autant de réponses qu'elle veut.",
          "On peut passer un mot, mais il retourne dans le chapeau.",
          "Un mot trouvé est gardé par l'équipe : 1 point.",
          "La manche se termine quand le chapeau est vide ; on recompte et on remet tous les papiers pour la manche suivante.",
          "Manche 1 : tout dire sauf le mot, sans « ça commence par… ».",
          "Manche 2 : un seul mot autorisé, pas de geste.",
          "Manche 3 : uniquement des mimes et des bruitages."
        ] }
      ]
    },

    // ═════════════ DOUANIERS ═════════════
    "douaniers-contrebandiers": {
      sections: [
        { titre: "💰 Valeur des marchandises", items: [
          "Épices (carte jaune) : 1 point, nombreuses.",
          "Soie (carte bleue) : 3 points.",
          "Argent (carte grise) : 5 points.",
          "Or (carte dorée) : 10 points, très rares.",
          "Diamant (1 seule carte) : 25 points."
        ] }
      ]
    },

    // ═════════════ POULE RENARD VIPÈRE ═════════════
    "poule-renard-vipere": {
      sections: [
        { titre: "🔁 Qui attrape qui ?", items: [
          "Poules : attrapent les vipères, se font attraper par les renards.",
          "Renards : attrapent les poules, se font attraper par les vipères.",
          "Vipères : attrapent les renards, se font attraper par les poules.",
          "Astuce pour retenir : la poule picore la vipère, la vipère mord le renard, le renard mange la poule."
        ] }
      ]
    },

    // ═════════════ BLIND TEST ═════════════
    "blind-test": {
      sections: [
        { titre: "🎶 Idées de manches", items: [
          "Génériques de dessins animés.",
          "Les tubes de l'été.",
          "Musiques de films sans paroles.",
          "Chansons des années de naissance des animateurs/ices.",
          "Intro de 3 secondes seulement.",
          "Chanson fredonnée par un animateur/ice sans les paroles."
        ] }
      ]
    },

    // ═════════════ RALLYE PHOTO ═════════════
    "rallye-photo": {
      sections: [
        { titre: "📸 Exemples de défis par thème", items: [
          "Aventure : photo de l'équipe en pyramide, avec un panneau du village, le reflet de l'équipe dans l'eau.",
          "Touriste : reproduire une carte postale, la pose classique devant le monument.",
          "Influenceur/euse : une vidéo « unboxing » d'une pomme de pin, une publicité pour la colo.",
          "Montagne : un objet naturel en forme de cœur, un sommet entre deux doigts.",
          "Bonus : une photo prise avec un habitant qui accepte (et qui a donné son accord)."
        ] }
      ]
    }
  };

  window.JEUX.forEach(j => { if (D[j.id]) Object.assign(j, D[j.id]); });
  window.DETAILS_JEUX = D;
})();

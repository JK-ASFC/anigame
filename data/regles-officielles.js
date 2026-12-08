/*
 * Liens vers les règles officielles (PDF des éditeurs ou des fédérations).
 * AniGame n'en recopie pas le texte : les fiches résument avec leurs propres mots et renvoient ici pour la règle complète.
 */
(function () {
  const U = "https://undecent.fr/n0c-storage/rules/";
  const BR = "Banque de règles Undécent (undecent.fr)";
  const u = (chemin, note) => ({ url: U + chemin, source: BR + (note ? " · " + note : "") });
  window.REGLES_OFFICIELLES = {
    "soc-six-qui-prend": u("0/6-qui-prend-30-ans.pdf", "édition 30 ans"), "soc-seven-wonders": u("0/7-wonders.pdf"),
    "soc-azul": u("a/azul.pdf"), "soc-blokus": u("b/blokus.pdf"), "soc-bazar-bizarre": u("b/bazar-bizarre-ultime.pdf", "édition Ultime"),
    "soc-cascadia": u("c/cascadia.pdf"), "soc-codenames": u("c/codenames.pdf"), "soc-codenames-duo": u("c/codenames-duo.pdf"),
    "soc-concept": u("c/concept.pdf"), "soc-croque-carotte": u("c/croque-carotte.pdf"), "soc-diamant": u("d/diamant.pdf"),
    "soc-dixit": u("d/dixit.pdf"), "soc-dominion": u("d/dominion.pdf"), "soc-hanabi": u("h/hanabi.pdf"), "soc-hive": u("h/hive.pdf"),
    "soc-imagine": u("i/imagine.pdf"), "soc-jaipur": u("j/jaipur.pdf"), "soc-kaleidos": u("k/kaleidos.pdf"),
    "soc-king-of-tokyo": u("k/king-of-tokyo.pdf"), "soc-kingdomino": u("k/kingdomino.pdf"), "soc-ile-interdite": u("i/ile-interdite.pdf"),
    "soc-desert-interdit": u("d/desert-interdit.pdf"), "soc-poker-cafards": u("l/le-poker-des-cafards.pdf"), "soc-love-letter": u("l/love-letter.pdf"),
    "soc-le-lynx": u("l/lynx.pdf"), "soc-mascarade": u("m/mascarade.pdf"), "soc-micro-macro": u("m/micromacro-crime-city.pdf"),
    "soc-mr-jack": u("m/mr-jack.pdf"), "soc-mysterium": u("m/mysterium.pdf"), "soc-pandemie": u("p/pandemic.pdf"),
    "soc-patchwork": u("p/patchwork.pdf"), "soc-shadow-hunters": u("s/shadow-hunters.pdf"), "soc-skull": u("s/skull.pdf"),
    "soc-sky-team": u("s/sky-team.pdf"), "soc-small-world": u("s/small-world.pdf"), "soc-splendor": u("s/splendor.pdf"),
    "soc-sushi-go": u("s/sushi-go.pdf"), "soc-taco-chat": u("t/tacochat.pdf"), "soc-takenoko": u("t/takenoko.pdf"),
    "soc-equipage": u("t/the-crew.pdf"), "soc-the-mind": u("t/the-mind.pdf"), "soc-times-up-officiel": u("t/times-up.pdf"),
    "soc-top-ten": u("t/top-ten.pdf"), "soc-turing-machine": u("t/turing-machine.pdf"), "soc-twin-it": u("t/twin-it.pdf"),
    "soc-ubongo": u("u/ubongo.pdf"), "soc-unanimo": u("u/unanimo.pdf"), "soc-unlock": u("u/unlock-escape-adventures.pdf"),
    "soc-zombie-kidz": u("z/zombie-kidz-evolution.pdf", "édition Evolution"), "soc-qwirkle": u("q/qwirkle-edition-2022.pdf", "édition 2022"),
    "soc-saboteur": u("s/saboteur-20-ans.pdf", "édition 20 ans"), "soc-avalon": u("r/resistance.pdf", "The Resistance"),
    "soc-carcassonne": { url: "https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2023/01/HIGCARCHI01FR_Rules_FR-LOW.pdf", source: "Règle officielle de l'éditeur (Asmodee / Hans im Glück)" },
    "soc-aventuriers-du-rail": { url: "https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2024/07/7221N_TICKET2RIDEV2_RULES_FR_20250507_WEB.pdf", source: "Règle officielle de l'éditeur (Days of Wonder)" },
    "soc-catan": { url: "https://cdn.1j1ju.com/medias/6c/8a/cc-les-colons-de-catane-regle.pdf", source: "Règle de l'éditeur, hébergée par 1jour-1jeu" },
    "soc-tarot": { url: "https://fftarot.fr/assets/documents/ReglementFFT_DonnesLibres.pdf", source: "Règlement officiel de la Fédération française de tarot" },
    "soc-echecs": { url: "https://mail.fqechecs.qc.ca/pj/documents/48846/20260116/ReglesFIDEsiteFQE.pdf", source: "Lois des échecs de la FIDE (traduction de la Fédération québécoise des échecs)" },
    "soc-go": { url: "https://marsan.jeudego.org/_pdf/regleGo.pdf", source: "Règle française du jeu de go (Fédération française de go)" },
    "soc-scrabble": { url: "https://fisf.net/documents/R%C3%A8glement_international_du%20Scrabble_classique.pdf", source: "Règlement international du Scrabble classique (FISF)" },
    "soc-mille-bornes": { url: "https://assets.jumboplay.com/1130300292_manual.pdf", source: "Règle officielle de l'éditeur (Dujardin)" },
    "soc-skyjo": { url: "https://cdn.shopify.com/s/files/1/0354/4137/7413/files/skyjo-regle-du-jeu.pdf", source: "Règle de l'éditeur (Magilano)" },
    "soc-dobble": { url: "https://images-fr-cdn.asmodee.com/eu-central-1/filer_public/92/3b/923b1bbc-0f39-466c-836f-9e33d911c291/dobb01fr_rules_lr.pdf", source: "Règle officielle de l'éditeur (Asmodee)" },
    "soc-cluedo": { url: "https://instructions.hasbro.com/fr-fr/instruction/clue-board-game-mystery-games-for-2-6-players-family-games-for-kids-ages-8-and-up", source: "Instructions officielles (Hasbro)" }
  };
})();

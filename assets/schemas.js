/* Schémas de terrain (SVG) pour les jeux qui se comprennent mieux avec un plan */
(function () {
  const W = 400, H = 250;
  const ROUGE = "#ff4d4d", BLEU = "#2f8df5", JAUNE = "#ffd02b", BLANC = "#fff";
  const fond = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="18" fill="#6fbf5c" stroke="#2b2f3a" stroke-width="4"/>`;
  const rect = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 4}" fill="${o.fill || "none"}" stroke="${o.stroke || BLANC}" stroke-width="${o.sw || 3}" ${o.dash ? 'stroke-dasharray="8 6"' : ""}/>`;
  const ligne = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || BLANC}" stroke-width="${o.sw || 3}" ${o.dash ? 'stroke-dasharray="8 6"' : ""} ${o.fleche ? 'marker-end="url(#fl)"' : ""}/>`;
  const rond = (x, y, r, c, t = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#2b2f3a" stroke-width="2"/>${t ? `<text x="${x}" y="${y + 4}" font-size="11" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>` : ""}`;
  const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 13}" font-weight="800" text-anchor="${o.anchor || "middle"}" fill="${o.fill || "#fff"}" stroke="#2b2f3a" stroke-width="3" paint-order="stroke">${t}</text>`;
  const joueurs = (pts, c) => pts.map(([x, y]) => rond(x, y, 8, c)).join("");
  const grille = (x0, y0, w, h, n, m) => { const r = []; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) r.push([x0 + (w / (n + 1)) * (i + 1), y0 + (h / (m + 1)) * (k + 1)]); return r; };
  const defs = `<defs><marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>`;
  const svg = c => `<svg viewBox="0 0 ${W} ${H}" role="img" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">${defs}${fond}${c}</svg>`;

  const T = {
    prisonnier: () => ({ svg: svg(
      rect(20, 20, 360, 210) + ligne(200, 20, 200, 230) + rect(20, 20, 50, 210, { dash: 1 }) + rect(330, 20, 50, 210, { dash: 1 }) +
      joueurs(grille(70, 20, 130, 210, 2, 3), ROUGE) + joueurs(grille(200, 20, 130, 210, 2, 3), BLEU) +
      joueurs([[45, 125]], BLEU) + joueurs([[355, 125]], ROUGE) + txt(45, 45, "Prison", { size: 11 }) + txt(355, 45, "Prison", { size: 11 }) + rond(200, 125, 7, JAUNE)),
      legende: ["Chaque équipe a son camp et sa prison derrière le camp adverse.", "Un joueur touché va dans la prison derrière l'équipe adverse ; il peut se délivrer en touchant un adversaire depuis la prison."] }),
    baseball: () => ({ svg: svg(
      `<path d="M200 220 L320 130 L200 40 L80 130 Z" fill="none" stroke="#fff" stroke-width="3"/>` +
      rect(192, 212, 16, 16, { fill: BLANC }) + rect(312, 122, 16, 16, { fill: BLANC }) + rect(192, 32, 16, 16, { fill: BLANC }) + rect(72, 122, 16, 16, { fill: BLANC }) +
      txt(200, 245, "Départ / arrivée", { size: 11 }) + txt(345, 112, "Base 1", { size: 11 }) + txt(200, 26, "Base 2", { size: 11 }) + txt(55, 112, "Base 3", { size: 11 }) +
      rond(200, 140, 8, BLEU) + txt(200, 165, "Four / lanceur", { size: 11 }) + rond(200, 200, 8, ROUGE) + joueurs([[290, 70], [110, 70], [340, 200], [60, 200]], BLEU) +
      ligne(215, 210, 300, 145, { fleche: 1 }) + ligne(305, 120, 220, 55, { fleche: 1 }) + ligne(180, 55, 95, 120, { fleche: 1 }) + ligne(95, 145, 180, 210, { fleche: 1 })),
      legende: ["🔴 Le frappeur tape puis court de base en base dans le sens des flèches.", "🔵 Les défenseurs ramènent le ballon au four : un coureur entre deux bases est éliminé."] }),
    quatreCarres: () => ({ svg: svg(
      rect(100, 25, 200, 200) + ligne(200, 25, 200, 225) + ligne(100, 125, 300, 125) +
      txt(150, 80, "1") + txt(250, 80, "2") + txt(250, 180, "3") + txt(150, 180, "👑 4") + joueurs([[150, 105], [250, 105], [250, 205], [150, 205]], BLEU) +
      joueurs([[40, 60], [40, 90], [40, 120]], ROUGE) + txt(40, 150, "File", { size: 11 }) + rond(200, 125, 7, JAUNE)),
      legende: ["Un joueur par case ; la case 4 est celle du roi, qui sert.", "Qui rate sort : les autres montent d'une case et le premier de la file entre en case 1."] }),
    buts: () => ({ svg: svg(
      rect(20, 20, 360, 210) + ligne(200, 20, 200, 230) + `<circle cx="200" cy="125" r="28" fill="none" stroke="#fff" stroke-width="3"/>` +
      rect(4, 90, 22, 70, { fill: BLANC }) + rect(374, 90, 22, 70, { fill: BLANC }) +
      joueurs([[70, 70], [70, 180], [130, 125], [170, 60], [170, 190]], ROUGE) + joueurs([[330, 70], [330, 180], [270, 125], [230, 60], [230, 190]], BLEU) + rond(200, 125, 7, JAUNE) +
      ligne(140, 125, 360, 125, { dash: 1, fleche: 1 })),
      legende: ["Deux camps, un but de chaque côté.", "On marque en amenant le ballon (ou l'objet) dans le but adverse."] }),
    drapeau: () => ({ svg: svg(
      rect(20, 20, 360, 210) + ligne(200, 20, 200, 230, { dash: 1 }) +
      `<path d="M50 105 v40 M50 105 l22 8 -22 8" stroke="#2b2f3a" stroke-width="3" fill="${ROUGE}"/>` + `<path d="M350 105 v40 M350 105 l22 8 -22 8" stroke="#2b2f3a" stroke-width="3" fill="${BLEU}"/>` +
      rect(30, 175, 60, 45, { dash: 1 }) + rect(310, 175, 60, 45, { dash: 1 }) + txt(60, 168, "Prison", { size: 11 }) + txt(340, 168, "Prison", { size: 11 }) +
      joueurs([[110, 60], [150, 120], [120, 190], [180, 80]], ROUGE) + joueurs([[290, 60], [250, 120], [280, 190], [220, 170]], BLEU) +
      ligne(185, 85, 330, 120, { fleche: 1 })),
      legende: ["Chaque équipe protège son drapeau dans son camp.", "Touché chez l'adversaire = prison ; un coéquipier libre peut délivrer en touchant la main du prisonnier."] }),
    traversee: () => ({ svg: svg(
      rect(20, 20, 60, 210, { fill: "rgba(255,255,255,.18)" }) + rect(320, 20, 60, 210, { fill: "rgba(255,255,255,.18)" }) + rect(20, 20, 360, 210) +
      txt(50, 245, "Refuge", { size: 11 }) + txt(350, 245, "Refuge", { size: 11 }) +
      joueurs([[50, 50], [50, 90], [50, 130], [50, 170], [50, 210]], BLEU) + joueurs([[200, 90], [200, 160]], ROUGE) + txt(200, 130, "Chasseurs", { size: 11 }) +
      ligne(65, 70, 310, 70, { fleche: 1, dash: 1 }) + ligne(65, 190, 310, 190, { fleche: 1, dash: 1 })),
      legende: ["🔵 Les joueurs traversent d'un refuge à l'autre au signal.", "🔴 Les chasseurs au centre attrapent ceux qui traversent ; les attrapés deviennent chasseurs."] }),
    beret: () => ({ svg: svg(
      ligne(40, 40, 360, 40) + ligne(40, 210, 360, 210) + rond(200, 125, 10, JAUNE) + txt(200, 110, "Béret", { size: 11 }) +
      [1, 2, 3, 4, 5].map((n, i) => rond(80 + i * 60, 40, 11, ROUGE, n) + rond(320 - i * 60, 210, 11, BLEU, n)).join("") +
      ligne(200, 55, 200, 110, { fleche: 1, dash: 1 }) + ligne(200, 195, 200, 140, { fleche: 1, dash: 1 })),
      legende: ["Deux équipes face à face, numérotées dans l'ordre inverse.", "Le meneur appelle un numéro : les deux joueurs foncent prendre le béret et le ramener dans leur camp sans être touchés."] }),
    couloir: () => ({ svg: svg(
      rect(20, 80, 360, 90, { fill: "rgba(255,255,255,.15)" }) + txt(200, 130, "Couloir") +
      joueurs([[60, 50], [130, 50], [200, 50], [270, 50], [340, 50]], ROUGE) + joueurs([[60, 200], [130, 200], [200, 200], [270, 200], [340, 200]], ROUGE) +
      joueurs([[40, 125]], BLEU) + ligne(55, 150, 370, 150, { fleche: 1, dash: 1 })),
      legende: ["🔴 Les lanceurs sont de chaque côté du couloir.", "🔵 Le coureur traverse le couloir sans se faire toucher."] }),
    capitaine: () => ({ svg: svg(
      rect(40, 20, 320, 210) + ligne(200, 20, 200, 230) + `<circle cx="20" cy="125" r="16" fill="none" stroke="#fff" stroke-width="3"/><circle cx="380" cy="125" r="16" fill="none" stroke="#fff" stroke-width="3"/>` +
      rond(380, 125, 8, ROUGE) + rond(20, 125, 8, BLEU) + txt(370, 160, "Capitaine", { size: 11, anchor: "end" }) + txt(30, 160, "Capitaine", { size: 11, anchor: "start" }) +
      joueurs(grille(40, 20, 160, 210, 2, 3), ROUGE) + joueurs(grille(200, 20, 160, 210, 2, 3), BLEU) + ligne(255, 80, 365, 118, { fleche: 1, dash: 1 })),
      legende: ["Chaque capitaine est dans un cercle derrière l'équipe adverse.", "On marque quand son capitaine attrape une passe."] }),
    relais: () => ({ svg: svg(
      ligne(40, 20, 40, 230) + txt(40, 245, "Départ", { size: 11 }) +
      [60, 125, 190].map(y => joueurs([[20, y]], [ROUGE, BLEU, JAUNE][y % 3]) + `<path d="M${330} ${y - 12} l12 24 h-24z" fill="${JAUNE}" stroke="#2b2f3a" stroke-width="2"/>` + ligne(55, y - 6, 315, y - 6, { fleche: 1, dash: 1 }) + ligne(315, y + 8, 55, y + 8, { fleche: 1, dash: 1 })).join("") +
      txt(330, 245, "Plot", { size: 11 })),
      legende: ["Les équipes sont en file derrière la ligne de départ.", "Chacun fait l'aller-retour jusqu'au plot, puis tape dans la main du suivant."] }),
    morpion: () => ({ svg: svg(
      ligne(40, 20, 40, 230) + txt(40, 245, "Départ", { size: 11 }) + joueurs([[20, 80]], ROUGE) + joueurs([[20, 170]], BLEU) +
      [0, 1, 2].map(i => [0, 1, 2].map(k => `<circle cx="${270 + i * 45}" cy="${80 + k * 45}" r="18" fill="none" stroke="#fff" stroke-width="3"/>`).join("")).join("") +
      ligne(55, 80, 240, 100, { fleche: 1, dash: 1 }) + ligne(55, 170, 240, 150, { fleche: 1, dash: 1 })),
      legende: ["Une grille de 9 cerceaux au bout du terrain.", "Chacun à son tour court poser (puis déplacer) un foulard pour aligner 3 foulards de sa couleur."] }),
    cercle: () => ({ svg: svg(
      `<circle cx="200" cy="125" r="90" fill="none" stroke="#fff" stroke-width="3"/>` + rect(190, 108, 20, 30, { fill: JAUNE, stroke: "#2b2f3a", sw: 2 }) + joueurs([[200, 160]], BLEU) +
      joueurs(Array.from({ length: 10 }, (_, i) => [200 + 105 * Math.cos(i * Math.PI / 5), 125 + 105 * Math.sin(i * Math.PI / 5)]), ROUGE)),
      legende: ["🔴 Les joueurs autour du cercle.", "🔵 Le gardien protège l'objet au centre (quille, boîte)."] }),
    deuxLignes: () => ({ svg: svg(
      ligne(200, 20, 200, 230) + rect(20, 20, 40, 210, { fill: "rgba(255,255,255,.18)" }) + rect(340, 20, 40, 210, { fill: "rgba(255,255,255,.18)" }) +
      joueurs([[180, 50], [180, 100], [180, 150], [180, 200]], ROUGE) + joueurs([[220, 50], [220, 100], [220, 150], [220, 200]], BLEU) +
      txt(40, 245, "Refuge", { size: 11 }) + txt(360, 245, "Refuge", { size: 11 }) + ligne(170, 125, 70, 125, { fleche: 1, dash: 1 }) + ligne(230, 125, 330, 125, { fleche: 1, dash: 1 })),
      legende: ["Deux équipes dos à dos ou face à face au centre.", "Selon le mot annoncé, une équipe fuit vers son refuge et l'autre la poursuit."] }),
    quatreCoins: () => ({ svg: svg(
      rect(40, 30, 320, 190) + [[40, 30], [360, 30], [360, 220], [40, 220]].map(([x, y]) => rond(x, y, 12, BLEU)).join("") + rond(200, 125, 12, ROUGE) + txt(200, 155, "Au centre", { size: 11 }) +
      ligne(55, 38, 345, 38, { fleche: 1, dash: 1 })),
      legende: ["🔵 Quatre joueurs dans les coins échangent leur place.", "🔴 Celui du centre essaie de prendre un coin libre pendant l'échange."] }),
    deuxCamps: () => ({ svg: svg(
      rect(20, 20, 360, 210) + ligne(200, 20, 200, 230, { sw: 5 }) + joueurs(grille(20, 20, 180, 210, 2, 3), ROUGE) + joueurs(grille(200, 20, 180, 210, 2, 3), BLEU) +
      Array.from({ length: 10 }, (_, i) => rond(40 + (i * 37) % 320, 40 + (i * 53) % 170, 5, JAUNE)).join("")),
      legende: ["Deux camps séparés par une ligne.", "Au signal, on renvoie les balles dans le camp adverse ; au sifflet, le camp le plus vide gagne."] }),
    triangle: () => ({ svg: svg(
      `<path d="M200 35 L350 215 L50 215 Z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>` +
      rond(200, 35, 14, JAUNE, "🐔") + rond(350, 215, 14, ROUGE, "🦊") + rond(50, 215, 14, BLEU, "🐍") +
      ligne(215, 55, 330, 195, { fleche: 1 }) + ligne(330, 215, 70, 215, { fleche: 1 }) + ligne(60, 195, 185, 55, { fleche: 1 })),
      legende: ["Trois camps : les poules, les renards, les vipères.", "Les poules attrapent les vipères, les vipères les renards, les renards les poules (sens des flèches)."] }),
    corde: () => ({ svg: svg(
      ligne(200, 40, 200, 210, { sw: 5 }) + ligne(40, 125, 360, 125, { stroke: "#c8a060", sw: 7 }) + rond(200, 125, 7, ROUGE) +
      joueurs([[70, 125], [110, 125], [150, 125]], ROUGE) + joueurs([[250, 125], [290, 125], [330, 125]], BLEU) + ligne(140, 170, 60, 170, { fleche: 1 }) + ligne(260, 170, 340, 170, { fleche: 1 })),
      legende: ["Le foulard au milieu de la corde est au-dessus de la ligne au départ.", "L'équipe qui fait passer le foulard de son côté de la ligne gagne."] })
  };

  /* Grands jeux : bases, zones et lieux nommés */
  const lieu = (x, y, ico, nom, c = "#3d4663") => rect(x - 26, y - 20, 52, 40, { fill: c, stroke: "#2b2f3a", rx: 10 }) + `<text x="${x}" y="${y + 8}" font-size="22" text-anchor="middle">${ico}</text>` + txt(x, y + 35, nom, { size: 11 });
  const plan = (dessin, legende) => () => ({ svg: svg(dessin), legende });
  const bois = (x, y, w, h) => rect(x, y, w, h, { fill: "#3f8f45", stroke: "#2b2f3a", rx: 16 });
  const va = (a, b, c, d) => ligne(a, b, c, d, { fleche: 1, dash: 1 });
  Object.assign(T, {
    tresor: plan(lieu(60, 60, "⛺", "Départ") + lieu(200, 50, "1️⃣", "Étape 1") + lieu(335, 70, "2️⃣", "Étape 2") + lieu(325, 185, "3️⃣", "Étape 3") + lieu(200, 185, "4️⃣", "Étape 4") + lieu(65, 185, "💰", "Trésor", "#a06a12") + va(92, 58, 168, 52) + va(232, 54, 303, 66) + va(334, 118, 328, 158) + va(293, 185, 234, 185) + va(168, 185, 98, 185), ["Chaque étape donne l'indice de la suivante. Un adulte reste visible au centre.", "Pour plusieurs équipes : même parcours, mais chacune commence à une étape différente."]),
    contrebande: plan(bois(130, 20, 140, 205) + ligne(130, 20, 130, 225, { dash: 1 }) + ligne(270, 20, 270, 225, { dash: 1 }) + lieu(60, 120, "📦", "Dépôt", "#2f8df5") + lieu(340, 120, "🏪", "Livraison", "#2f8df5") + joueurs([[165, 60], [235, 90], [175, 150], [230, 195]], ROUGE) + txt(200, 128, "Zone surveillée", { size: 12 }) + va(92, 80, 308, 80) + va(92, 175, 308, 175), ["🔵 Les passeurs portent un objet du dépôt à la livraison.", "🔴 Les gardes fouillent seulement dans la zone surveillée, jamais dans les 5 mètres autour des camps."]),
    cachettes: plan(lieu(50, 120, "⛺", "Camp", ROUGE) + lieu(350, 120, "⛺", "Camp", BLEU) + bois(110, 30, 55, 60) + bois(235, 30, 55, 60) + bois(110, 160, 55, 60) + bois(235, 160, 55, 60) + rond(200, 125, 13, JAUNE) + txt(200, 155, "Arbitre", { size: 11 }) + joueurs([[95, 70], [180, 60], [180, 195]], ROUGE) + joueurs([[305, 70], [220, 105], [305, 190]], BLEU), ["Deux camps, et des cachettes réparties sur tout le terrain.", "On annonce le numéro lu à l'arbitre. Qui est éliminé repasse par son camp."]),
    pistes: plan(lieu(200, 120, "🏁", "Base", "#a06a12") + lieu(65, 55, "🧭", "Balise 1") + lieu(335, 55, "🧭", "Balise 2") + lieu(65, 190, "🧭", "Balise 3") + lieu(335, 190, "🧭", "Balise 4") + va(168, 105, 98, 70) + va(232, 105, 302, 70) + va(168, 138, 98, 178) + va(232, 138, 302, 178), ["Départ en étoile : on revient à la base après chaque balise pour faire valider.", "Une équipe part toutes les 2 minutes, avec un adulte ou un point de contrôle à portée."]),
    tribus: plan([[60, 55, "🦅", "Aigles", ROUGE], [340, 55, "🐺", "Loups", BLEU], [60, 190, "🐢", "Tortues", "#2f8f5b"], [340, 190, "🦊", "Renards", "#d9780f"]].map(a => lieu(...a)).join("") + `<circle cx="200" cy="122" r="48" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="3"/>` + txt(200, 118, "Épreuves", { size: 14 }) + txt(200, 136, "et conseil", { size: 12 }) + va(90, 75, 152, 102) + va(310, 75, 248, 102) + va(90, 175, 152, 145) + va(310, 175, 248, 145), ["Chaque tribu a son camp dans un coin.", "Les épreuves et le conseil se tiennent au centre, terrain neutre où personne n'est pris."]),
    ateliers: plan([[70, 55, "1️⃣"], [200, 45, "2️⃣"], [330, 55, "3️⃣"], [330, 185, "4️⃣"], [200, 195, "5️⃣"], [70, 185, "6️⃣"]].map(([x, y, i]) => lieu(x, y, i, "Stand")).join("") + txt(200, 125, "Accueil et points", { size: 13 }) + va(104, 52, 166, 46) + va(234, 46, 296, 52) + va(330, 108, 330, 158) + va(296, 188, 234, 194) + va(166, 194, 104, 188) + va(70, 158, 70, 100), ["Une équipe par stand, un animateur ou une animatrice par stand.", "Au signal, tout le monde tourne dans le sens des flèches."]),
    naval: plan(ligne(200, 15, 200, 235, { sw: 6 }) + txt(200, 32, "Drap tendu", { size: 11 }) + [0, 1, 2, 3, 4].map(i => ligne(25 + i * 38, 45, 25 + i * 38, 225, { sw: 1.5 }) + ligne(223 + i * 38, 45, 223 + i * 38, 225, { sw: 1.5 }) + ligne(25, 45 + i * 45, 177, 45 + i * 45, { sw: 1.5 }) + ligne(223, 45 + i * 45, 375, 45 + i * 45, { sw: 1.5 })).join("") + joueurs([[44, 67], [82, 67], [120, 157], [120, 202]], ROUGE) + joueurs([[242, 112], [318, 67], [318, 112], [356, 202]], BLEU), ["Chaque camp a une grille au sol. Les bateaux sont des enfants placés dans les cases. Qui est touché s'assoit.", "Le drap cache la flotte adverse. On annonce une case : A1, B3."]),
    casino: plan(lieu(200, 45, "🏦", "Banque", "#a06a12") + [[65, 90, "🎲", "Dés"], [335, 90, "🃏", "Cartes"], [65, 185, "🎯", "Adresse"], [200, 180, "🎡", "Roue"], [335, 185, "❓", "Quiz"]].map(a => lieu(...a)).join("") + txt(200, 122, "Allée libre", { size: 12 }), ["La banque distribue les jetons : même somme pour tout le monde au départ.", "Une file par table, allée centrale dégagée, sortie toujours libre."]),
    oie: plan([[50, 50], [110, 50], [170, 50], [230, 50], [290, 50], [350, 50], [350, 115], [290, 115], [230, 115], [170, 115], [110, 115], [50, 115], [50, 185], [110, 185], [170, 185], [230, 185], [290, 185], [350, 185]].map(([x, y], i) => rect(x - 24, y - 22, 48, 44, { fill: ["#ff7a59", "#2f8df5", "#9a63ff"][i % 3], stroke: "#2b2f3a" }) + txt(x, y + 5, i === 17 ? "🏁" : i + 1)).join(""), ["Les cases sont des cerceaux ou des feuilles posées au sol.", "Un pion par équipe : un enfant avance, les autres font l'épreuve de la case."]),
    chateaux: plan(lieu(60, 120, "🏰", "Château", ROUGE) + lieu(340, 120, "🐉", "Antre", "#2f8f5b") + bois(150, 25, 100, 70) + bois(150, 155, 100, 70) + joueurs([[110, 70], [120, 175], [130, 122]], ROUGE) + joueurs([[290, 70], [280, 175], [270, 122]], BLEU) + va(145, 115, 300, 115) + va(255, 135, 100, 135), ["Deux camps, avec un trésor à prendre chez l'autre.", "Les fourrés au milieu servent à se cacher. Les 3 mètres autour des camps sont interdits aux défenseurs."]),
    bergerie: plan(rect(20, 80, 62, 90, { fill: "#a06a12" }) + txt(51, 128, "Bergerie", { size: 11 }) + rect(325, 60, 55, 130, { dash: 1 }) + txt(352, 50, "Départ", { size: 11 }) + joueurs([[350, 85], [350, 125], [350, 165], [260, 45], [255, 205]], BLEU) + joueurs([[200, 75], [160, 125], [205, 175]], ROUGE) + va(315, 80, 90, 95) + va(315, 170, 90, 155), ["🔵 Les agneaux partent d'un bout du terrain et rejoignent la bergerie, où ils sont à l'abri.", "🔴 Les loups gardent le milieu. Un agneau touché repart au départ."]),
    casse: plan(rect(130, 60, 140, 130, { fill: "#3d4663", stroke: JAUNE }) + `<text x="200" y="130" font-size="34" text-anchor="middle">💎</text>` + txt(200, 165, "Coffre", { size: 12 }) + joueurs([[150, 45], [285, 95], [250, 205], [115, 150]], BLEU) + joueurs([[40, 50], [40, 120], [40, 200], [360, 60], [360, 190]], ROUGE) + va(55, 120, 120, 120) + va(345, 70, 280, 80), ["🔵 Les gardes tournent autour du coffre, sans jamais s'arrêter devant.", "🔴 Les voleurs repartent de leur cachette quand ils sont vus."]),
    mines: plan(lieu(55, 60, "⛺", "Camp A", ROUGE) + lieu(55, 180, "⛺", "Camp B", BLEU) + lieu(345, 120, "🏦", "Comptoir", "#a06a12") + bois(130, 25, 150, 200) + Array.from({ length: 14 }, (_, i) => rond(145 + (i * 53) % 121, 42 + (i * 37) % 167, 5, JAUNE)).join("") + va(88, 65, 130, 90) + va(282, 120, 312, 120), ["🟡 Les pépites sont dispersées dans la zone du milieu.", "On les vend au comptoir, sans se faire prendre par les bandits en route."]),
    iles: plan(rect(12, 12, 376, 226, { fill: "#2f8df5", stroke: "none", rx: 14 }) + [[70, 60, "🏴‍☠️", "Île 1"], [200, 50, "🌴", "Île 2"], [330, 65, "🌋", "Île 3"], [120, 175, "🦜", "Île 4"], [285, 180, "💰", "Île du trésor"]].map(([x, y, i, n]) => `<ellipse cx="${x}" cy="${y}" rx="46" ry="28" fill="#e9c98a" stroke="#2b2f3a" stroke-width="2"/><text x="${x}" y="${y + 8}" font-size="22" text-anchor="middle">${i}</text>` + txt(x, y + 43, n, { size: 11 })).join(""), ["Chaque île est une zone tracée au sol, avec son épreuve et son animateur ou animatrice.", "Entre les îles c'est la mer : on s'y déplace en équipe, en se tenant."]),
    elements: plan([[20, 20, "🔥", "Feu", "#e2542f"], [205, 20, "💧", "Eau", "#2f8df5"], [20, 130, "🌱", "Terre", "#8a5a2b"], [205, 130, "💨", "Air", "#8d9bb5"]].map(([x, y, i, n, c]) => rect(x, y, 175, 100, { fill: c }) + `<text x="${x + 88}" y="${y + 52}" font-size="32" text-anchor="middle">${i}</text>` + txt(x + 88, y + 80, n)).join("") + rond(200, 125, 20, JAUNE), ["Le terrain est coupé en quatre royaumes, avec un gardien ou une gardienne dans chacun.", "🟡 Au centre, la zone neutre où l'on réunit ce que l'on a gagné."]),
    survie: plan(lieu(60, 190, "🏕️", "Abri", "#2f8f5b") + lieu(340, 55, "🚁", "Sauvetage", "#a06a12") + bois(120, 30, 170, 70) + bois(130, 145, 190, 75) + [[150, 60, "🔋"], [250, 65, "💊"], [180, 185, "🔧"], [285, 185, "🗺️"]].map(([x, y, i]) => `<text x="${x}" y="${y + 6}" font-size="22" text-anchor="middle">${i}</text>`).join("") + joueurs([[210, 120], [110, 120]], ROUGE) + va(90, 170, 310, 85), ["🏕️ Dans l'abri, personne ne peut être pris.", "On ramène les objets un par un, puis toute l'équipe rejoint le sauvetage."]),
    phare: plan(lieu(200, 120, "🔦", "Phare", "#a06a12") + `<path d="M225 112 L385 45 L385 130 Z" fill="rgba(255,208,43,.45)"/>` + ["45 45", "45 200", "330 205", "120 30"].map(p => { const [x, y] = p.split(" ").map(Number); return rond(x, y, 8, BLEU); }).join("") + va(58, 52, 160, 105) + va(58, 192, 160, 140) + ligne(20, 225, 380, 225, { dash: 1 }) + txt(200, 218, "Limite marquée", { size: 11 }), ["🔵 Les bateaux partent du bord. Pris dans le faisceau, on ne bouge plus.", "Terrain repéré de jour, sans trou ni racine, limites marquées avec des lumières."]),
    chasse: plan(rect(20, 20, 360, 210, { dash: 1 }) + lieu(65, 125, "⛓️", "Prison", "#a06a12") + bois(150, 40, 80, 60) + bois(270, 140, 90, 65) + joueurs([[130, 170], [215, 130], [250, 60], [190, 200]], BLEU) + joueurs([[330, 70], [250, 180]], ROUGE) + txt(200, 245, "Limites visibles", { size: 11 }), ["🔴 Les chasseurs partent après les fugitifs, et prennent les foulards.", "🔵 Un fugitif libre délivre les autres en touchant la prison. Un signal sonore rappelle tout le monde."]),
    marche: plan([[55, 50], [130, 50], [270, 50], [345, 50], [55, 190], [130, 190], [270, 190], [345, 190]].map(([x, y], i) => lieu(x, y, ["🧺", "🪵", "🐟", "🧵", "🍎", "⚒️", "🏺", "💎"][i], "Étal")).join("") + txt(200, 115, "Place du marché", { size: 14 }) + joueurs([[165, 135], [200, 145], [235, 135], [200, 80]], BLEU), ["Un marchand ou une marchande par étal, avec ses prix affichés.", "Les équipes circulent et négocient sur la place. Personne ne passe derrière les étals."]),
    musee: plan(rect(25, 25, 350, 200, { fill: "#4a4f70" }) + [[80, 70], [160, 70], [240, 70], [320, 70], [80, 165], [160, 165], [240, 165]].map(([x, y]) => `<text x="${x}" y="${y + 8}" font-size="26" text-anchor="middle">🗿</text>`).join("") + rond(200, 118, 9, ROUGE) + va(212, 118, 330, 118) + txt(320, 170, "Sortie", { size: 12 }) + txt(200, 215, "Sens de la visite", { size: 11 }), ["🔴 Les visiteurs avancent dans l'allée centrale, par petits groupes, avec une lampe.", "Une statue éclairée se réveille et donne son indice ou son défi."]),
    territoires: plan([0, 1, 2, 3].map(i => [0, 1, 2].map(k => rect(24 + i * 88, 22 + k * 69, 84, 65, { fill: [ROUGE, BLEU, "#3d4663"][(i + k * 2) % 3], stroke: "#2b2f3a" }) + `<text x="${66 + i * 88}" y="${62 + k * 69}" font-size="20" text-anchor="middle">🚩</text>`).join("")).join(""), ["Chaque case est un territoire avec sa balise : on y met la couleur de son équipe.", "On relève les couleurs toutes les 15 minutes."]),
    stratego: plan(ligne(20, 125, 380, 125, { dash: 1 }) + lieu(200, 45, "🚩", "Drapeau ou code", ROUGE) + lieu(200, 190, "🚩", "Drapeau ou code", BLEU) + [[60, 60, 1], [120, 85, 3], [280, 85, 5], [340, 60, 8]].map(([x, y, n]) => rond(x, y, 13, ROUGE, n)).join("") + [[60, 185, 2], [120, 160, 4], [280, 160, 6], [340, 185, 9]].map(([x, y, n]) => rond(x, y, 13, BLEU, n)).join(""), ["Chacun porte une carte secrète. On se touche, on compare : la plus forte gagne.", "Qui perd rend sa carte et va en chercher une autre à sa base."]),
    evasion: plan(rect(25, 60, 110, 130, { fill: "#4a4f70" }) + txt(80, 50, "Prison", { size: 12 }) + [0, 1, 2, 3].map(i => ligne(45 + i * 23, 60, 45 + i * 23, 190)).join("") + lieu(200, 55, "🗝️", "Clé 1") + lieu(200, 185, "🗝️", "Clé 2") + lieu(335, 120, "🚪", "Liberté", "#2f8f5b") + joueurs([[165, 120], [270, 80], [270, 165]], ROUGE) + va(140, 100, 172, 70) + va(140, 150, 172, 175) + va(232, 65, 305, 105) + va(232, 175, 305, 135), ["Il faut réunir les clés avant de franchir la porte.", "🔴 Les gardiens patrouillent, mais n'attendent jamais à côté d'une clé."]),
    ciel: plan(rect(12, 12, 376, 226, { fill: "#1d2444", stroke: "none", rx: 14 }) + [[60, 50], [120, 30], [250, 45], [330, 35], [300, 80], [180, 65], [90, 90]].map(([x, y]) => `<text x="${x}" y="${y}" font-size="16" text-anchor="middle">⭐</text>`).join("") + `<path d="M40 210 C120 130 200 230 350 140" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 7"/>` + txt(45, 232, "Départ", { size: 11 }) + lieu(340, 125, "👀", "Arrêt", "#a06a12") + joueurs([[80, 178], [100, 174], [120, 172], [140, 172]], BLEU), ["On marche en file, un adulte devant et un adulte derrière.", "Arrêt loin des lampes : on éteint tout et on attend dix minutes que les yeux s'habituent."])
  });

  const PAR_JEU = {
    prisonnier: ["balle-prisonniers"], baseball: ["la-theque", "balle-brulee", "kickball"], quatreCarres: ["quatre-carres"],
    buts: ["trollball", "quadball", "flag-rugby", "hockey-serpillere", "ultimate", "passe-a-dix"], drapeau: ["drapeau", "delivrance"],
    traversee: ["epervier", "british-bulldog", "riviere-crocodiles", "filet-pecheur-sardine"], beret: ["beret"],
    couloir: ["ballon-couloir"], capitaine: ["balle-au-capitaine"], relais: ["relais-eponges", "relais-deguises", "course-en-sac", "jambes-liees", "course-brouette", "ballon-dos-a-dos", "grimace-relais"],
    morpion: ["relais-morpion"], cercle: ["defense-chateau"], deuxLignes: ["chamois-chameaux"], quatreCoins: ["quatre-coins"],
    deuxCamps: ["balles-brulantes", "sponge-ball"], triangle: ["poule-renard-vipere"], corde: ["tir-a-la-corde"],
    tresor: ["chasse-tresor", "chasse-objets-loufoques", "chasse-au-yeti", "voyageurs-du-temps"], pistes: ["rallye-photo", "rallye-orientation", "rallye-urbain", "defis-photo-ados", "bingo-urbain", "troc-patate"],
    contrebande: ["douaniers-contrebandiers"], cachettes: ["jeu-des-numeros"], tribus: ["aventure-des-tribus"], ateliers: ["jeux-inter-equipes", "kermesse", "tour-du-monde-epreuves", "conquete-espace", "le-crash", "loup-garou-grandeur-nature"], naval: ["bataille-navale-humaine"], casino: ["soiree-casino"], oie: ["jeu-de-l-oie-geant"],
    chateaux: ["chevaliers-dragons", "bataille-mousse", "nocturne-lumineuse"], bergerie: ["loups-agneaux"], casse: ["casse-du-siecle", "homme-en-noir"], mines: ["ruee-vers-or"], iles: ["ile-des-pirates"], elements: ["quatre-elements"], survie: ["zombieland"], phare: ["le-phare"],
    chasse: ["chasse-a-l-homme"], marche: ["roi-des-marchands"], musee: ["nuit-au-musee"], territoires: ["conquete-territoires"], stratego: ["stratego-geant", "espions-drapeau"], evasion: ["evasion-prison"], ciel: ["marche-aux-etoiles"]
  };
  const SCHEMA = {}; Object.entries(PAR_JEU).forEach(([t, ids]) => ids.forEach(id => SCHEMA[id] = t));
  window.SCHEMA_JEU = j => { const t = j.schema || SCHEMA[j.id]; return T[t] ? T[t]() : null; };
  window.SCHEMAS_TYPES = Object.keys(T);
  window.schemaHTML = j => {
    const t = j.schema || SCHEMA[j.id]; if (!t || !T[t]) return "";
    const s = T[t]();
    return `<section class="bloc schema"><h2>🗺️ Le terrain</h2><figure>${s.svg}<figcaption><ul>${s.legende.map(l => `<li>${l}</li>`).join("")}</ul></figcaption></figure></section>`;
  };
})();

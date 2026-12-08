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

  const PAR_JEU = {
    prisonnier: ["balle-prisonniers"], baseball: ["la-theque", "balle-brulee", "kickball"], quatreCarres: ["quatre-carres"],
    buts: ["trollball", "quadball", "flag-rugby", "hockey-serpillere", "ultimate", "passe-a-dix"], drapeau: ["drapeau", "delivrance"],
    traversee: ["epervier", "british-bulldog", "riviere-crocodiles", "filet-pecheur-sardine", "douaniers-contrebandiers"], beret: ["beret"],
    couloir: ["ballon-couloir"], capitaine: ["balle-au-capitaine"], relais: ["relais-eponges", "relais-deguises", "course-en-sac", "jambes-liees", "course-brouette", "ballon-dos-a-dos", "grimace-relais"],
    morpion: ["relais-morpion"], cercle: ["defense-chateau"], deuxLignes: ["chamois-chameaux"], quatreCoins: ["quatre-coins"],
    deuxCamps: ["balles-brulantes", "sponge-ball"], triangle: ["poule-renard-vipere"], corde: ["tir-a-la-corde"]
  };
  const SCHEMA = {}; Object.entries(PAR_JEU).forEach(([t, ids]) => ids.forEach(id => SCHEMA[id] = t));
  window.SCHEMAS_TYPES = Object.keys(T);
  window.schemaHTML = j => {
    const t = j.schema || SCHEMA[j.id]; if (!t || !T[t]) return "";
    const s = T[t]();
    return `<section class="bloc schema"><h2>🗺️ Le terrain</h2><figure>${s.svg}<figcaption><ul>${s.legende.map(l => `<li>${l}</li>`).join("")}</ul></figcaption></figure></section>`;
  };
})();

/* AniGame – thèmes au choix. Chargé dans l'en-tête de chaque page pour appliquer le thème avant l'affichage.
 * Le choix est gardé sur l'appareil (site, appli installée et jeux sur téléphone).
 * Ajouter un thème = ajouter une ligne dans T, puis lancer `node outils/verifier-themes.js` (lisibilité). */
(function () {
  // nom, emoji, groupe | fond, fond2 (en-tête), texte, doux | carte, encre, gris, champ, puce | accent, surAccent, accentTexte, lien | halos | motif | police
  const T = {
    "cour":      ["Cour de récré", "🖍️", "Ambiances"],
    "plage":     ["Plage", "🏖️", "Ambiances", "#fdf0d5 #ffe3a8 #123c4a #3f5f6b", "#ffffff #123c4a #50666f #f3fafb #e3f3f5", "#00a3b4 #04262b #00616d #00707d", "#7fd8e6 #ffd98a #ffb88a", "🏖️🐚⛱️🦀🌊"],
    "ocean":     ["Fond de l'océan", "🐙", "Ambiances", "#052c43 #03202f #e8f8ff #a5cfe0", "#0c4160 #eefaff #b4d6e4 #09334c #14567c", "#3fe0d0 #03202f #3fe0d0 #6fe6ff", "#0f7fae #15a39a #2a4fa8", "🐙🐠🫧🪸🐋"],
    "foret":     ["Forêt", "🌲", "Ambiances", "#17301f #0f2216 #f1f6e6 #b9cdb2", "#fbf8ec #22331f #586650 #ffffff #e6ecd6", "#a4d65e #14240f #b7e573 #2f6b2c", "#3f7f3a #6b8f2f #2d5f5a", "🌲🍄🦊🌿🐿️"],
    "jungle":    ["Jungle", "🦜", "Ambiances", "#06382f #04271f #f0fff4 #a9d8c4", "#0d4c3f #f0fff4 #b9e0d0 #0a3c32 #14604f", "#ffb627 #2b1a00 #ffc650 #ffd166", "#0f8f5f #c2410c #0e7490", "🦜🌴🐍🐒🌺"],
    "montagne":  ["Haute montagne", "🏔️", "Ambiances", "#e8f0f7 #d3e2ef #1c2f45 #475d75", "#ffffff #1c2f45 #55687d #f3f7fb #e4edf5", "#cc3a32 #ffffff #a72b25 #1f5f99", "#b5d3ee #ffffff #cbd5f0", "🏔️❄️🎿🦌🧗"],
    "savane":    ["Savane", "🦁", "Ambiances", "#f6dfae #eec679 #43230a #6d4420", "#fff9ec #43230a #75563a #ffffff #f7e6c4", "#c4501b #ffffff #96370c #9a3c0f", "#f3a64a #e9d27a #e07a3f", "🦁🦒🐘🌾🦓"],
    "feu":       ["Feu de camp", "🔥", "Ambiances", "#241410 #190d0a #ffeedd #dcb9a0", "#38211a #ffeedd #dfbfa8 #2c1913 #4d2e24", "#ff8b2b #2a1000 #ffa552 #ffb167", "#8a2f10 #a85a12 #5a1f2e", "🔥🏕️🪵🌙🍡"],
    "espace":    ["Espace", "🚀", "Ambiances", "#0b0a2a #07061c #eeecff #b3aee0", "#1a1850 #f0efff #bdb8ea #13113d #2a2770", "#8f7bff #0a0524 #b3a5ff #a9c4ff", "#4b2bbd #12509c #8b1e84", "🚀🪐⭐👽🌙"],
    "pirates":   ["Pirates", "🏴‍☠️", "Univers", "#1f2a33 #141c23 #f6ecd4 #c7bda3", "#f3e3bd #33240f #674f2c #fff6dd #e5d09c", "#d9a429 #251700 #ecc05a #8a2f16", "#7a4b1c #27566b #5a2020", "🏴‍☠️🦜⚓🗺️💰"],
    "chevaliers":["Chevaliers", "🏰", "Univers", "#2b2438 #1e1928 #f3eefb #c3b8d6", "#f7f3e9 #2e2440 #61567a #ffffff #e7dff0", "#c93a4b #ffffff #ff96a1 #7b2d6b", "#5a3d91 #8f2f45 #3a4f86", "🏰🛡️⚔️🐉👑"],
    "pyramides": ["Pyramides", "🐫", "Univers", "#0f3a4d #0a2a38 #fff3d6 #cfc7a6", "#fbeecb #2f2611 #655838 #fffaf0 #efdba2", "#f0b429 #2a1c00 #f6c453 #0c6170", "#c98a1b #137a8a #a3541c", "🐫🏺👁️🌴☀️"],
    "dinosaures":["Dinosaures", "🦕", "Univers", "#e3efc9 #cbdf9f #26351a #4d5f39", "#fffef6 #26351a #586847 #ffffff #e6efd0", "#e2682a #2a0f00 #97380a #3f6b1c", "#a8cf6c #f3cf8a #8fc7a0", "🦕🦖🥚🌋🦴"],
    "cirque":    ["Cirque", "🎪", "Univers", "#8f1524 #6d0d19 #fff4e0 #f6cfc4", "#fff8ea #4a0d16 #7a4148 #ffffff #fbe6c8", "#ffc72c #3b1500 #ffd45e #a8182a", "#c42a3a #d9792b #7a1230", "🎪🤹🎈🎠🤡"],
    "magie":     ["École de magie", "🔮", "Univers", "#231436 #180d26 #f6ecff #c9b3dd", "#3a2356 #f8f0ff #d2bfe5 #2e1a46 #523478", "#e7b84b #251400 #f0c96c #ffd98a", "#6d2fa8 #274c8f #8a2b6b", "🔮🪄🦉📜✨"],
    "detective": ["Détective", "🕵️", "Univers", "#25262b #18191d #f2efe6 #bdb8aa", "#f4eedd #26241e #5f5a4c #fffdf6 #e4dabd", "#d8c26a #221c05 #e6d489 #7a3b12", "#57502f #3a4a5a #54362a", "🕵️🔍👣🗝️📎"],
    "cinema":    ["Soirée ciné", "🎬", "Univers", "#130c0e #0a0607 #fbeeea #cdb1ab", "#241619 #fdf1ee #d3bab4 #1b1012 #3a2227", "#e5b13a #221400 #edc261 #ffc78a", "#7d1420 #5c3a10 #3a1030", "🎬🍿🎥🎟️⭐"],
    "arcade":    ["Salle d'arcade", "🕹️", "Univers", "#0d0221 #080115 #f4f0ff #b8a9e0", "#1b0b3b #f6f2ff #c5b8ea #13062d #2d1660", "#39ff9c #021a0e #39ff9c #6fd3ff", "#d1169a #2a3df0 #00a3a3", "🕹️👾🎮🏆💥", "Press Start 2P"],
    "retro":     ["Années 80", "📼", "Univers", "#2a1248 #1c0a33 #fff0fb #d3b4e3", "#fff3fb #3a1652 #74508a #ffffff #f5dcf1", "#ff5fa8 #33001a #ff8fc3 #7b26b0", "#ff2e88 #ff9a3c #4f46e5", "📼🕺🪩🎧🛼", "Righteous"],
    "stade":     ["Grand stade", "⚽", "Univers", "#0f5c33 #0a4526 #f3fff7 #bfe3cc", "#ffffff #10301d #4b6455 #f2f8f4 #dff0e5", "#ffffff #0f4a2a #ffffff #0c6b39", "#1f8f50 #2aa05c #0a6b52", "⚽🏀🏐🥇🏉"],
    "bonbons":   ["Bonbons", "🍬", "Couleurs", "#ffe3ef #ffc6de #57193a #7b3f5d", "#ffffff #57193a #7f5069 #fff6fa #ffe6f1", "#cf2a71 #ffffff #a81558 #b01b62", "#ffb3d1 #c9e8ff #fff0a8", "🍬🍭🧁🍩🍓"],
    "nuages":    ["Dans les nuages", "☁️", "Couleurs", "#dcecfb #c1dcf6 #1d3557 #46608a", "#ffffff #1d3557 #536a8c #f4f9ff #e3effb", "#ffd23f #2b2000 #1c5a9e #1f62ad", "#ffffff #b6d6f7 #ffe7c2", "☁️🎈🪁🐦🌈"],
    "citron":    ["Citronnade", "🍋", "Couleurs", "#fff6b8 #ffe766 #3a3800 #5b5818", "#ffffff #34330c #5f5d33 #fffdf0 #f6f2c4", "#4f9d2f #071c00 #2f6a14 #2f6a14", "#ffe14d #c9ec8a #ffffff", "🍋🍹🌼🐝🌿"],
    "lagon":     ["Menthe glacée", "🍦", "Couleurs", "#d8f5ea #b4e9d6 #0f3d33 #396459", "#ffffff #0f3d33 #4c6b63 #f3fcf8 #dcf3ea", "#ff7a66 #330a00 #a8321f #0d6e5a", "#a5ead1 #ffd9cf #c3e6ff", "🍦🍉🥝🌱💧"],
    "lavande":   ["Lavande", "🪻", "Couleurs", "#ebe4fa #d6c8f3 #2f2150 #594a7e", "#ffffff #2f2150 #62558a #f8f5fe #ebe4f8", "#7a4fd0 #ffffff #5c31b3 #5c31b3", "#cdb9f5 #f8cfe6 #cfe0ff", "🪻🦋🐝🌸💜"],
    "minuit":    ["Nuit noire", "🌑", "Couleurs", "#000000 #000000 #f2f2f2 #b0b0b0", "#141414 #f2f2f2 #b8b8b8 #1e1e1e #2a2a2a", "#ffd02b #1a1a1a #ffd02b #8fc4ff", "#141414 #101010 #181818", ""],
    "printemps": ["Printemps", "🌷", "Saisons et fêtes", "#e9f7dc #cdebb0 #24401a #4a6540", "#ffffff #24401a #55694c #f6fbf1 #e4f3d8", "#e64f8a #2b0012 #a81e58 #2f7022", "#ffd0e2 #c4ecab #fff3b0", "🌷🐣🦋🌼🐞"],
    "ete":       ["Grand soleil", "☀️", "Saisons et fêtes", "#ffcf4d #ffb92e #42240a #5f3a14", "#fffdf5 #42240a #70502f #ffffff #ffefc4", "#d63524 #ffffff #9c1f0f #a63a0a", "#ff9e45 #ffe88a #ff8a6b", "☀️🍉🕶️🌻🍦"],
    "automne":   ["Automne", "🍂", "Saisons et fêtes", "#4a2413 #35180b #ffeeda #e4bf9f", "#fff6e8 #42200f #75503a #ffffff #f7e1c4", "#f08a24 #2b1200 #f9a552 #9c3d0c", "#a84a14 #7a5a12 #7a2020", "🍂🍁🌰🎃🦔"],
    "halloween": ["Halloween", "🎃", "Saisons et fêtes", "#1a0f24 #110818 #fbeeff #c8b1d6", "#2b1a3a #fbeeff #d0bbdd #21122e #412858", "#ff7a1a #260d00 #ff9b52 #b6f04a", "#6a1f8f #b34700 #2f5a12", "🎃👻🦇🕷️🕸️", "Creepster"],
    "noel":      ["Noël", "🎄", "Saisons et fêtes", "#0e3b2a #092a1d #fff8ec #bed6c8", "#fffaf2 #15382a #51695d #ffffff #e6efe4", "#d62f3c #ffffff #ffa3a6 #a81c28", "#1b6b4a #8f1f2a #b8892b", "🎄🎁⛄🦌🔔"],
    "contraste": ["Contraste fort", "🔲", "Confort de lecture", "#000000 #000000 #ffffff #ffffff", "#ffffff #000000 #1a1a1a #ffffff #e8e8e8", "#ffe600 #000000 #ffe600 #0033aa", "#000000 #000000 #000000", ""],
    "confort":   ["Lecture confort", "📖", "Confort de lecture", "#f5ecd9 #eadcbf #2a2a2a #4d4a44", "#fffaf0 #2a2a2a #55524b #fffdf8 #efe5d0", "#2b6e8f #ffffff #1b5674 #1b5674", "#f5ecd9 #f5ecd9 #f5ecd9", "", "Atkinson Hyperlegible"]
  };
  const CLE = "anigame:theme", AUTO = { "auto": ["Jour ou nuit, comme l'appareil", "🌗"], "saison": ["Suit les saisons et les fêtes", "📅"] };
  const D = document.documentElement;
  const lire = () => { try { const v = localStorage.getItem(CLE); return v && (T[v] || AUTO[v]) ? v : "cour"; } catch (e) { return "cour"; } };
  const nuit = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : { matches: false };

  function saison(d = new Date()) {
    const m = d.getMonth() + 1, j = d.getDate(), n = m * 100 + j;
    if (n >= 1201 || n <= 106) return "noel";
    if (n >= 1015 && n <= 1102) return "halloween";
    if (n < 320) return "montagne";
    if (n < 621) return "printemps";
    if (n < 922) return "ete";
    return "automne";
  }
  const reel = c => c === "auto" ? (nuit.matches ? "cour" : "nuages") : c === "saison" ? saison() : c;

  function couleurs(id) {
    const t = T[id]; if (!t[3]) return null;
    const [fond, fond2, texte, doux] = t[3].split(" "), [carte, encre, gris, champ, puce] = t[4].split(" ");
    const [accent, surAccent, accentTexte, lien] = t[5].split(" "), h = t[6].split(" ");
    return { fond, fond2, texte, doux, carte, encre, gris, champ, puce, accent, surAccent, accentTexte, lien, h };
  }
  function motif(emojis) {
    if (!emojis) return "none";
    const l = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("fr", { granularity: "grapheme" }).segment(emojis)].map(s => s.segment) : Array.from(emojis);
    const P = [[50, 90, -12], [300, 60, 10], [420, 250, -8], [170, 250, 14], [70, 420, 8], [300, 430, -14], [470, 460, 12]];
    const s = `<svg xmlns='http://www.w3.org/2000/svg' width='520' height='520'><g opacity='.13' font-size='46'>${P.map((p, i) => `<text x='${p[0]}' y='${p[1]}' transform='rotate(${p[2]} ${p[0]} ${p[1]})'>${l[i % l.length]}</text>`).join("")}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  }
  const NOMS = ["--sol", "--sol-fonce", "--craie", "--craie-dim", "--papier", "--ink", "--muted", "--champ", "--puce", "--accent", "--sur-accent", "--accent-texte", "--lien", "--halo1", "--halo2", "--halo3", "--dessins", "--ligne-cahier", "--marge-cahier", "--title", "--fond", "--texte", "--doux", "--carte", "--carte2"];

  function appliquer(choix) {
    const id = reel(choix), c = couleurs(id), S = D.style;
    NOMS.forEach(n => S.removeProperty(n));
    D.dataset.theme = id;
    if (c) {
      const v = { "--sol": c.fond, "--sol-fonce": c.fond2, "--craie": c.texte, "--craie-dim": c.doux, "--papier": c.carte, "--ink": c.encre, "--muted": c.gris, "--champ": c.champ, "--puce": c.puce,
        "--accent": c.accent, "--sur-accent": c.surAccent, "--accent-texte": c.accentTexte, "--lien": c.lien, "--halo1": c.h[0], "--halo2": c.h[1], "--halo3": c.h[2], "--dessins": motif(T[id][7]),
        "--ligne-cahier": `color-mix(in srgb, ${c.lien} 14%, ${c.carte})`, "--marge-cahier": `color-mix(in srgb, ${c.accent} 55%, ${c.carte})`,
        "--fond": c.fond, "--texte": c.texte, "--doux": c.doux, "--carte": `color-mix(in srgb, ${c.fond} 91%, ${c.texte})`, "--carte2": `color-mix(in srgb, ${c.fond} 84%, ${c.texte})` };
      for (const k in v) S.setProperty(k, v[k]);
      const police = T[id][8];
      if (police) {
        S.setProperty("--title", `"${police}", "Fredoka", "Nunito", system-ui, sans-serif`);
        const idf = "police-" + id;
        if (!document.getElementById(idf)) { const l = document.createElement("link"); l.id = idf; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + police.replace(/ /g, "+") + (id === "confort" ? ":wght@400;700" : "") + "&display=swap"; document.head.appendChild(l); }
      }
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.content = c ? c.fond2 : "#141826");
  }
  function choisir(id) { try { localStorage.setItem(CLE, id); } catch (e) { } appliquer(id); }

  appliquer(lire());
  if (nuit.addEventListener) nuit.addEventListener("change", () => { if (lire() === "auto") appliquer("auto"); });
  window.addEventListener("storage", e => { if (e.key === CLE) appliquer(lire()); });

  /* ── Fenêtre de choix ── */
  function vignette(id) {
    const c = couleurs(id) || { fond: "#1b2030", texte: "#f7f4ea", carte: "#ffffff", encre: "#2b2f3a", accent: "#ffd02b" };
    return `<span class="th-vue" aria-hidden="true" style="background:${c.fond}"><i style="background:${c.accent}"></i><b style="background:${c.carte}"><u style="background:${c.encre}"></u><u style="background:${c.accent}"></u></b><em>${T[id][1]}</em></span>`;
  }
  function ouvrir() {
    let d = document.getElementById("dlgThemes");
    if (!d) {
      d = document.createElement("dialog"); d.id = "dlgThemes"; d.className = "themes"; d.setAttribute("aria-labelledby", "thTitre");
      const G = {}; Object.keys(T).forEach(id => (G[T[id][2]] = G[T[id][2]] || []).push(id));
      const b = (id, vue, nom) => `<button type="button" class="th" data-th="${id}">${vue}<span>${nom}</span></button>`;
      d.innerHTML = `<div class="th-tete"><h2 id="thTitre">🎨 Choisis ton thème</h2><button type="button" class="th-fermer" aria-label="Fermer">✕</button></div>
        <div class="th-corps"><h3>Automatique</h3><div class="th-auto">${Object.keys(AUTO).map(id => b(id, `<em>${AUTO[id][1]}</em>`, AUTO[id][0])).join("")}${b("hasard", "<em>🎲</em>", "Au hasard")}</div>
        ${Object.keys(G).map(g => `<h3>${g}</h3><div class="th-grille">${G[g].map(id => b(id, vignette(id), T[id][0])).join("")}</div>`).join("")}</div>`;
      document.body.appendChild(d);
      d.addEventListener("click", e => {
        if (e.target === d || e.target.closest(".th-fermer")) return d.close();
        const x = e.target.closest("[data-th]"); if (!x) return;
        const k = Object.keys(T).filter(i => i !== D.dataset.theme);
        choisir(x.dataset.th === "hasard" ? k[Math.floor(Math.random() * k.length)] : x.dataset.th); marquer(d);
      });
    }
    marquer(d); d.showModal();
  }
  function marquer(d) { const a = lire(); d.querySelectorAll("[data-th]").forEach(b => b.setAttribute("aria-pressed", b.dataset.th === a)); }

  document.addEventListener("DOMContentLoaded", () => {
    appliquer(lire());
    const zone = document.querySelector(".site-header .wrap") || document.querySelector(".barre"); if (!zone) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn-theme"; b.innerHTML = "🎨"; b.title = "Changer de thème"; b.setAttribute("aria-label", "Changer de thème"); b.onclick = ouvrir;
    zone.appendChild(b);
  });

  window.Themes = { T, couleurs, choisir, ouvrir, lire, saison };
})();

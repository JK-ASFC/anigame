const C = window.CONTENUS;
const HASARD = "🎲 Au hasard";
let cfg = { imp: 1, cat: HASARD, indice: true }, joueurs = [];

function accueil() {
  const ed = Tel.editeurJoueurs(3);
  Tel.ecran(`
    <div class="carte vive"><h2>🕵️ Trouvez l'imposteur</h2><p>Tout le monde reçoit le même mot secret… sauf l'imposteur, qui doit faire semblant de savoir. Chacun dit un mot à son tour, puis on vote !</p></div>
    ${ed.html}
    ${Tel.compteur("nbImp", "🕵️ Imposteurs", cfg.imp, 1, 3)}
    <div class="champ"><span>🗂️ Thème</span>${Tel.puces("cats", [HASARD, ...Object.keys(C.mots)], cfg.cat)}</div>
    <label class="puce" style="display:flex;gap:.6rem;align-items:center"><input type="checkbox" id="indice" ${cfg.indice ? "checked" : ""}> L'imposteur connaît le thème (plus facile)</label>
    <button class="b xl" id="go">C'est parti !</button>`);
  Tel.lierCompteurs((id, v) => cfg.imp = v);
  Tel.lierPuces("cats", v => cfg.cat = v);
  Tel.$("#indice").onchange = e => cfg.indice = e.target.checked;
  Tel.$("#go").onclick = () => {
    const j = ed.lire(); if (!j) return;
    if (cfg.imp >= j.length / 2) return alert("Trop d'imposteurs pour ce nombre de joueurs !");
    joueurs = j; Tel.ecranAllume(); partie();
  };
}

function partie() {
  const cat = cfg.cat === HASARD ? Tel.hasard(Object.keys(C.mots)) : cfg.cat;
  const mot = Tel.hasard(C.mots[cat]);
  const imps = new Set(Tel.melanger(joueurs.map((_, i) => i)).slice(0, cfg.imp));
  let i = 0;
  const tour = () => {
    Tel.ecran(`<div class="pousse"><p class="doux">Passe le téléphone à</p><div class="grand">${Tel.esc(joueurs[i])}</div><p class="doux">Les autres, on ne regarde pas 👀</p></div>
      <button class="b xl" id="voir">👆 Voir mon mot</button>`);
    Tel.$("#voir").onclick = () => {
      Tel.vibrer(40);
      const estImp = imps.has(i);
      Tel.ecran(`<div class="pousse secret">
        ${estImp ? `<div class="carte vive centre" style="--c:#ff4d4d;width:100%"><div class="moyen">🕵️ Tu es l'IMPOSTEUR</div>
          <p>${cfg.indice ? `Le thème est : <b>${Tel.esc(cat)}</b>` : "Tu ne connais pas le mot…"}<br>Écoute bien les autres et bluffe !</p></div>`
        : `<p class="doux">Ton mot secret</p><div class="grand">${Tel.esc(mot)}</div><p class="doux">Thème : ${Tel.esc(cat)}</p>`}
        </div><button class="b xl gris" id="cacher">🙈 J'ai retenu, je cache</button>`);
      Tel.$("#cacher").onclick = () => { i++; i < joueurs.length ? tour() : debat(); };
    };
  };
  const debat = () => {
    const premier = Tel.hasard(joueurs);
    Tel.ecran(`<div class="carte"><h2>🗣️ À vous de jouer</h2>
      <p><b>${Tel.esc(premier)}</b> commence. Chacun dit <b>un seul mot</b> en lien avec le mot secret, à tour de rôle. Pas trop facile (sinon l'imposteur devine), pas trop vague (sinon on vous soupçonne) !</p>
      <p class="doux">Après 2 tours, débattez puis votez en pointant du doigt au signal.</p></div>
      <div class="anneau" id="ann" style="--p:1"><div id="t">3:00</div></div>
      <div class="ligne"><button class="b bleu" id="chrono">⏱️ Débat 3 min</button><button class="b violet" id="vote">🗳️ Vote 3-2-1</button></div>
      <button class="b xl" id="sol">🔎 Révéler la solution</button>`);
    let ch = null;
    Tel.$("#chrono").onclick = () => {
      ch && ch.stop();
      ch = Tel.chrono(180, r => { Tel.$("#t").textContent = Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0"); Tel.$("#ann").style.setProperty("--p", r / 180); if (r <= 5 && r > 0) Tel.son("tic"); },
        () => { Tel.son("buzz"); Tel.vibrer([200, 100, 200]); });
    };
    Tel.$("#vote").onclick = () => { ch && ch.stop(); const z = document.createElement("div"); Tel.ecran("");
      Tel.troisDeuxUn(Tel.$("#jeu"), () => { Tel.ecran(`<div class="pousse"><div class="grand">👉 Pointez !</div><p class="doux">Celui ou celle qui a le plus de doigts pointés dévoile son rôle.</p></div><button class="b xl" id="sol">🔎 Révéler la solution</button>`); Tel.$("#sol").onclick = solution; }, "👉"); };
    Tel.$("#sol").onclick = () => { ch && ch.stop(); solution(); };
  };
  const solution = () => {
    Tel.son("victoire");
    Tel.ecran(`<div class="pousse"><p class="doux">Le mot était</p><div class="grand">${Tel.esc(mot)}</div>
      <div class="carte vive centre" style="--c:#ff4d4d;width:100%"><p>${imps.size > 1 ? "Les imposteurs étaient" : "L'imposteur était"}</p><div class="moyen">🕵️ ${[...imps].map(k => Tel.esc(joueurs[k])).join(", ")}</div></div>
      <p class="doux centre">L'imposteur démasqué peut encore gagner s'il devine le mot !</p></div>
      <div class="ligne"><button class="b gris" id="reg">⚙️ Réglages</button><button class="b" id="encore">🔁 Rejouer</button></div>`);
    Tel.$("#reg").onclick = accueil; Tel.$("#encore").onclick = partie;
  };
  tour();
}
accueil();

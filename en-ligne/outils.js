/* Outils d'animation sur téléphone : une page, plusieurs outils (outil.html?o=minuteur) */
const $ = s => document.querySelector(s);
let AC = null;
const audio = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; } catch (e) { return null; } };
function note(f, d = .2, type = "sine", vol = .3, t = 0, glisse) {
  const c = audio(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, t0); if (glisse) o.frequency.exponentialRampToValueAtTime(glisse, t0 + d);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + d + .05);
}
function bruit(d = 1, freq = 1000, type = "lowpass", vol = .4) {
  const c = audio(); if (!c) return null;
  const buf = c.createBuffer(1, c.sampleRate * d, c.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = buf; f.type = type; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(c.destination); return { s, f, g, c };
}
const sonnerie = () => { for (let i = 0; i < 6; i++) { note(880, .15, "square", .25, i * .3); note(660, .15, "square", .25, i * .3 + .15); } Tel.vibrer([300, 100, 300, 100, 600]); };
const fmt = s => { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, "0")}`; };
const plein = () => { try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); } catch (e) { } };
let nettoyer = () => { };

const OUTILS = {
  minuteur: { t: "⏲️ Minuteur", c: "#ff8c2b", d: "Compte à rebours avec sonnerie, pour les activités et les temps calmes.", f() {
    let total = 300, reste = 300, id = null;
    const aff = () => Tel.ecran(`<div class="pousse"><div class="anneau" id="ann" style="--p:${reste / total}"><div id="t" class="grand">${fmt(reste)}</div></div></div>
      <div class="puces" style="justify-content:center">${[1, 2, 3, 5, 10, 15, 20, 30].map(m => `<button class="puce" data-m="${m}">${m} min</button>`).join("")}</div>
      <div class="ligne"><button class="b gris" id="moins">−30 s</button><button class="b gris" id="plus">+30 s</button></div>
      <div class="ligne"><button class="b gris" id="raz">↺</button><button class="b xl" id="go">${id ? "⏸ Pause" : "▶️ Démarrer"}</button></div>`);
    const lier = () => {
      document.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { stop(); total = reste = b.dataset.m * 60; aff(); lier(); });
      $("#moins").onclick = () => { reste = Math.max(10, reste - 30); total = Math.max(total, reste); maj(); };
      $("#plus").onclick = () => { reste += 30; total = Math.max(total, reste); maj(); };
      $("#raz").onclick = () => { stop(); reste = total; aff(); lier(); };
      $("#go").onclick = () => { if (id) { stop(); $("#go").textContent = "▶️ Reprendre"; } else { Tel.ecranAllume(); audio(); let fin = Date.now() + reste * 1000; id = setInterval(() => { reste = (fin - Date.now()) / 1000; maj(); if (reste <= 0) { stop(); reste = 0; maj(); sonnerie(); } }, 200); $("#go").textContent = "⏸ Pause"; } };
    };
    const maj = () => { const t = $("#t"); if (t) { t.textContent = fmt(reste); $("#ann").style.setProperty("--p", Math.max(0, reste / total)); } };
    const stop = () => { clearInterval(id); id = null; };
    nettoyer = stop; aff(); lier();
  } },
  chrono: { t: "⏱️ Chronomètre à tours", c: "#33c26b", d: "Chrono précis avec temps intermédiaires : relais, courses, défis.", f() {
    let t0 = 0, cumul = 0, id = null, tours = [];
    Tel.ecran(`<div class="pousse"><div class="grand" id="t">0:00.0</div></div><ul class="liste-resultats" id="tours"></ul>
      <div class="ligne"><button class="b gris" id="tour">🏁 Tour</button><button class="b xl" id="go">▶️ Départ</button></div><button class="b gris" id="raz">↺ Remettre à zéro</button>`);
    const ecoule = () => cumul + (id ? performance.now() - t0 : 0);
    const f = ms => { const s = ms / 1000; return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}.${Math.floor(ms % 1000 / 100)}`; };
    const boucle = () => { if (!id) return; $("#t").textContent = f(ecoule()); id = requestAnimationFrame(boucle); };
    $("#go").onclick = () => { audio(); if (id) { cancelAnimationFrame(id); cumul = ecoule(); id = null; $("#go").textContent = "▶️ Reprendre"; } else { Tel.ecranAllume(); t0 = performance.now(); id = requestAnimationFrame(boucle); note(880, .1); $("#go").textContent = "⏸ Stop"; } };
    $("#tour").onclick = () => { if (!id) return; const e = ecoule(); tours.unshift(e); note(1200, .08); $("#tours").innerHTML = tours.map((x, i) => `<li><span>Tour ${tours.length - i}</span><span>${f(x)}${tours[i + 1] !== undefined ? ` (+${f(x - tours[i + 1])})` : ""}</span></li>`).join(""); };
    $("#raz").onclick = () => { cancelAnimationFrame(id); id = null; cumul = 0; tours = []; $("#t").textContent = "0:00.0"; $("#tours").innerHTML = ""; $("#go").textContent = "▶️ Départ"; };
    nettoyer = () => cancelAnimationFrame(id);
  } },
  sablier: { t: "⏳ Sablier visuel", c: "#ffd02b", d: "Un grand disque qui fond : les petits voient le temps qui passe.", f() {
    let id = null;
    Tel.ecran(`<p class="doux centre">Choisis une durée</p><div class="puces" style="justify-content:center">${[1, 2, 3, 5, 10, 15].map(m => `<button class="puce" data-m="${m}">${m} min</button>`).join("")}</div>
      <div class="pousse"><div id="disque" style="width:min(80vw,340px);aspect-ratio:1;border-radius:50%;background:conic-gradient(#ffd02b 360deg,var(--carte2) 0)"></div><div class="moyen" id="t"></div></div>`);
    document.querySelectorAll("[data-m]").forEach(b => b.onclick = () => {
      clearInterval(id); audio(); Tel.ecranAllume(); const total = b.dataset.m * 60000, fin = Date.now() + total;
      id = setInterval(() => { const r = Math.max(0, fin - Date.now()), deg = r / total * 360, coul = r / total > .5 ? "#33c26b" : r / total > .2 ? "#ffd02b" : "#ff4d4d";
        $("#disque").style.background = `conic-gradient(${coul} ${deg}deg,var(--carte2) 0)`; $("#t").textContent = fmt(r / 1000);
        if (r <= 0) { clearInterval(id); $("#t").textContent = "C'est fini ! 🎉"; sonnerie(); } }, 250);
    });
    nettoyer = () => clearInterval(id);
  } },
  de: { t: "🎲 Dés", c: "#ff4d4d", d: "De 1 à 6 dés, avec le total. Secoue ou touche pour lancer.", f() {
    const F = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]; let n = 2;
    Tel.ecran(`${Tel.compteur("nb", "🎲 Nombre de dés", 2, 1, 6)}<div class="pousse"><div id="des" style="font-size:clamp(4rem,22vw,8rem);line-height:1;text-align:center;word-break:break-all"></div><div class="moyen" id="tot"></div></div><button class="b xl" id="go">🎲 Lancer</button>`);
    Tel.lierCompteurs((id, v) => n = v);
    const lancer = () => { let k = 0; const anim = setInterval(() => { const v = Array.from({ length: n }, () => Math.floor(Math.random() * 6)); $("#des").textContent = v.map(x => F[x]).join(" "); note(300 + Math.random() * 400, .04, "square", .1);
      if (++k > 8) { clearInterval(anim); $("#tot").textContent = n > 1 ? "Total : " + v.reduce((a, x) => a + x + 1, 0) : ""; Tel.vibrer(60); } }, 60); };
    $("#go").onclick = lancer; $("#des").onclick = lancer; lancer();
  } },
  "pile-face": { t: "🪙 Pile ou face", c: "#c9a227", d: "Pour décider qui commence, en un geste.", f() {
    Tel.ecran(`<div class="pousse"><div id="piece" style="width:min(60vw,240px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe58a,#c9a227);display:grid;place-items:center;font:700 3rem var(--title);color:#5a4500;box-shadow:0 10px 30px rgba(0,0,0,.4);transition:transform .9s cubic-bezier(.2,.8,.2,1)">?</div><div class="moyen" id="r"></div></div><button class="b xl" id="go">🪙 Lancer</button>`);
    let tours = 0;
    $("#go").onclick = () => { const pile = Math.random() < .5; tours += 5 + (pile ? 0 : .5); $("#piece").style.transform = `rotateY(${tours * 360}deg)`; $("#piece").textContent = ""; note(1500, .05);
      setTimeout(() => { $("#piece").textContent = pile ? "PILE" : "FACE"; $("#r").textContent = pile ? "Pile !" : "Face !"; note(1200, .2, "triangle"); Tel.vibrer(80); }, 900); };
  } },
  nombre: { t: "🔢 Nombre au hasard", c: "#2f8df5", d: "Tire un nombre entre deux bornes : numéro de chambre, de joueur, de question…", f() {
    Tel.ecran(`${Tel.compteur("min", "Minimum", 1, 0, 999)}${Tel.compteur("max", "Maximum", 20, 1, 9999)}<label class="champ"><span>Sans remise (chaque nombre ne sort qu'une fois)</span><input type="checkbox" id="sr" style="width:1.6rem;height:1.6rem"></label>
      <div class="pousse"><div class="grand" id="r" style="font-size:clamp(4rem,30vw,9rem)">?</div><p class="doux" id="sortis"></p></div><button class="b xl" id="go">🔢 Tirer</button>`);
    let sortis = [];
    document.querySelectorAll("[data-cpt]").forEach(b => b.addEventListener("click", () => sortis = []));
    Tel.lierCompteurs(() => { sortis = []; });
    $("#go").onclick = () => { const a = +$("#min").textContent, b = Math.max(a, +$("#max").textContent);
      let dispo = []; for (let i = a; i <= b; i++) if (!$("#sr").checked || !sortis.includes(i)) dispo.push(i);
      if (!dispo.length) { $("#r").textContent = "✔︎"; $("#sortis").textContent = "Tous les nombres sont sortis."; return; }
      const v = Tel.hasard(dispo); sortis.push(v); $("#r").textContent = v; note(700, .15, "triangle"); Tel.vibrer(40); $("#sortis").textContent = $("#sr").checked ? "Déjà sortis : " + sortis.join(", ") : ""; };
  } },
  ordre: { t: "🔀 Ordre de passage", c: "#9a63ff", d: "Colle les prénoms, obtiens un ordre de passage au hasard.", f() {
    const ed = Tel.editeurJoueurs(2);
    Tel.ecran(`${ed.html}<button class="b xl" id="go">🔀 Mélanger</button><ol class="liste-resultats" id="l" style="list-style:decimal inside"></ol>`);
    $("#go").onclick = () => { const j = ed.lire(); if (!j) return; note(600, .1); $("#l").innerHTML = Tel.melanger(j).map((n, i) => `<li><span><b>${i + 1}.</b> ${Tel.esc(n)}</span></li>`).join(""); };
  } },
  roles: { t: "🃏 Distributeur de rôles", c: "#ff6fb1", d: "Fais passer le téléphone : chacun découvre son rôle secret (loup-garou, killer, undercover…).", f() {
    Tel.ecran(`<div class="carte"><p>Écris les rôles, un par ligne, avec le nombre si besoin : <b>Loup-garou x2</b>. Les places restantes deviennent le dernier rôle de la liste.</p></div>
      <label class="champ"><span>🎭 Rôles</span><textarea id="r" rows="5">Loup-garou x2
Voyante
Sorcière
Chasseur
Villageois</textarea></label>${Tel.compteur("nb", "👥 Joueurs", 8, 3, 40)}<button class="b xl" id="go">🃏 Distribuer</button>`);
    Tel.lierCompteurs(() => { });
    $("#go").onclick = () => {
      const n = +$("#nb").textContent, lignes = $("#r").value.split("\n").map(s => s.trim()).filter(Boolean);
      if (!lignes.length) return;
      let roles = []; lignes.forEach(l => { const m = l.match(/^(.*?)\s*[x×*]\s*(\d+)$/i); const nom = m ? m[1] : l, k = m ? +m[2] : 1; for (let i = 0; i < k; i++) roles.push(nom); });
      const dernier = roles[roles.length - 1]; while (roles.length < n) roles.push(dernier); roles = Tel.melanger(roles.slice(0, n));
      let i = 0;
      const suivant = () => {
        if (i >= n) { Tel.ecran(`<div class="pousse"><div style="font-size:4rem">✅</div><div class="moyen">Tous les rôles sont distribués !</div><p class="doux centre">Le ou la meneur/euse peut voir le récapitulatif, en cachette.</p></div>
          <button class="b gris" id="recap">👁 Récapitulatif (meneur/euse)</button><ul class="liste-resultats" id="lr" hidden>${roles.map((r, k) => `<li><span>Joueur ${k + 1}</span><span>${Tel.esc(r)}</span></li>`).join("")}</ul>`); $("#recap").onclick = () => $("#lr").hidden = !$("#lr").hidden; return; }
        Tel.ecran(`<div class="pousse"><p class="doux">Joueur ou joueuse</p><div class="grand">${i + 1} / ${n}</div><p class="doux centre">Prends le téléphone, puis maintiens le doigt sur la carte pour voir ton rôle.</p>
          <div class="carte vive centre secret" id="c" style="width:100%;min-height:8rem;display:grid;place-items:center;touch-action:none"><div class="moyen" id="txt">👆 Maintiens ici</div></div></div><button class="b xl" id="ok" disabled>J'ai vu, je passe →</button>`);
        const montrer = e => { e.preventDefault(); $("#txt").textContent = roles[i]; $("#ok").disabled = false; Tel.vibrer(30); }, cacher = () => $("#txt").textContent = "👆 Maintiens ici";
        $("#c").addEventListener("pointerdown", montrer); $("#c").addEventListener("pointerup", cacher); $("#c").addEventListener("pointerleave", cacher); $("#c").addEventListener("pointercancel", cacher);
        $("#ok").onclick = () => { i++; suivant(); };
      };
      suivant();
    };
  } },
  compteur: { t: "🧮 Compteur de têtes", c: "#33c26b", d: "Compte les enfants à la montée du bus ou au retour de sortie, sans se tromper.", f() {
    let n = 0;
    Tel.ecran(`${Tel.compteur("att", "🎯 Nombre attendu", 20, 1, 200)}<button id="plus" style="flex:1;min-height:45vh;border:0;border-radius:28px;background:#33c26b;color:#06260f;font:700 clamp(5rem,30vw,10rem) var(--title);touch-action:manipulation">0</button>
      <p class="doux centre" id="msg">Touche la zone verte pour chaque enfant</p><div class="ligne"><button class="b gris" id="moins">−1</button><button class="b gris" id="raz">↺ Zéro</button></div>`);
    Tel.lierCompteurs(() => maj());
    const maj = () => { const a = +$("#att").textContent; $("#plus").textContent = n; $("#plus").style.background = n === a ? "#5ccfff" : n > a ? "#ff4d4d" : "#33c26b";
      $("#msg").textContent = n === a ? "✅ Tout le monde est là !" : n > a ? `⚠️ ${n - a} de trop : recompte !` : `Encore ${a - n}`; };
    $("#plus").onclick = () => { n++; note(n === +$("#att").textContent ? 1320 : 880, .08); Tel.vibrer(n === +$("#att").textContent ? [100, 50, 300] : 25); maj(); };
    $("#moins").onclick = () => { n = Math.max(0, n - 1); maj(); }; $("#raz").onclick = () => { n = 0; maj(); }; maj();
  } },
  sonometre: { t: "🔊 Sonomètre", c: "#5ccfff", d: "Mesure le bruit du groupe : l'aiguille passe au rouge quand ça crie trop.", f() {
    let flux = null, raf = null;
    Tel.ecran(`<div class="pousse"><div id="jauge" style="width:100%;height:min(55vh,420px);border-radius:28px;background:var(--carte2);position:relative;overflow:hidden">
      <div id="niv" style="position:absolute;left:0;right:0;bottom:0;height:0;background:#33c26b;transition:height .1s"></div><div id="emo" style="position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(4rem,25vw,8rem)">🤫</div></div>
      <p class="doux centre" id="msg">Autorise le micro pour commencer. Rien n'est enregistré.</p></div>${Tel.compteur("seuil", "🔴 Seuil d'alerte", 70, 30, 95)}<button class="b xl" id="go">🎙️ Démarrer</button>`);
    Tel.lierCompteurs(() => { });
    $("#go").onclick = async () => {
      try {
        flux = await navigator.mediaDevices.getUserMedia({ audio: true }); const c = audio(), src = c.createMediaStreamSource(flux), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an);
        const d = new Uint8Array(an.fftSize); Tel.ecranAllume(); $("#go").remove(); let lisse = 0, alerte = 0;
        const boucle = () => { an.getByteTimeDomainData(d); let s = 0; for (const v of d) s += (v - 128) ** 2; const rms = Math.sqrt(s / d.length); const pct = Math.min(100, rms * 2.2);
          lisse = lisse * .85 + pct * .15; const seuil = +$("#seuil").textContent;
          $("#niv").style.height = lisse + "%"; $("#niv").style.background = lisse > seuil ? "#ff4d4d" : lisse > seuil * .7 ? "#ffd02b" : "#33c26b";
          $("#emo").textContent = lisse > seuil ? "🙉" : lisse > seuil * .7 ? "😐" : "🤫"; $("#msg").textContent = lisse > seuil ? "Trop de bruit !" : "Ça va, on s'entend !";
          if (lisse > seuil && Date.now() - alerte > 2500) { alerte = Date.now(); Tel.vibrer(200); }
          raf = requestAnimationFrame(boucle); };
        boucle();
      } catch (e) { $("#msg").textContent = "Le micro n'est pas accessible : vérifie l'autorisation dans les réglages du navigateur."; }
    };
    nettoyer = () => { cancelAnimationFrame(raf); flux && flux.getTracks().forEach(t => t.stop()); };
  } },
  feu: { t: "🚦 Feu tricolore", c: "#ff4d4d", d: "Rouge, orange, vert en plein écran : 1, 2, 3 soleil, courses, signaux de jeu.", f() {
    const C = [["#ff4d4d", "STOP"], ["#ff9a3c", "ATTENTION"], ["#33c26b", "GO !"]]; let i = 0;
    Tel.ecran(`<button id="f" style="flex:1;min-height:70vh;border:0;border-radius:28px;font:700 clamp(3rem,16vw,7rem) var(--title);color:#fff;touch-action:manipulation"></button>
      <div class="ligne">${C.map((c, k) => `<button class="b" data-k="${k}" style="--b:${c[0]};color:#fff">${c[1]}</button>`).join("")}</div>`);
    const aff = () => { $("#f").style.background = C[i][0]; $("#f").textContent = C[i][1]; note([220, 440, 880][i], .15, "square", .2); Tel.vibrer(40); };
    $("#f").onclick = () => { i = (i + 1) % 3; aff(); }; document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { i = +b.dataset.k; aff(); }); aff();
  } },
  bruitages: { t: "📢 Bruitages", c: "#ff9a3c", d: "Sifflet, gong, buzzer, roulement de tambour… pour rythmer les jeux et les veillées.", f() {
    const S = {
      "📯 Sifflet": () => { note(2800, .5, "sine", .25, 0); note(2900, .5, "sine", .2, 0); for (let i = 0; i < 10; i++) note(2800 + (i % 2) * 150, .05, "sine", .15, i * .05); },
      "🔔 Gong": () => { note(110, 3, "sine", .5); note(220, 2.5, "sine", .25); note(331, 2, "sine", .15); },
      "❌ Buzzer": () => note(140, .7, "sawtooth", .35),
      "✅ Bonne réponse": () => { note(660, .12, "triangle", .3); note(990, .25, "triangle", .3, .12); },
      "🥁 Roulement": () => { for (let i = 0; i < 40; i++) { const b = bruit(.05, 600, "bandpass", .5); b && b.s.start(b.c.currentTime + i * .05); } const f = bruit(.4, 300, "lowpass", .9); f && f.s.start(f.c.currentTime + 2.05); },
      "🏆 Victoire": () => [523, 659, 784, 1047].forEach((f, i) => note(f, .3, "triangle", .3, i * .15)),
      "😢 Perdu": () => [392, 370, 349, 330].forEach((f, i) => note(f, .4, "sawtooth", .2, i * .35)),
      "📣 Klaxon": () => { note(400, .5, "square", .3); note(500, .5, "square", .2); },
      "🚀 Décollage": () => note(100, 1.5, "sawtooth", .25, 0, 1500),
      "👻 Fantôme": () => { note(300, 1.5, "sine", .3, 0, 600); note(600, 1.5, "sine", .2, 1.3, 250); },
      "🎵 Ding-dong": () => { note(784, .6, "sine", .35); note(622, .8, "sine", .35, .5); },
      "⏰ Réveil": () => sonnerie()
    };
    Tel.ecran(`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:.7rem">${Object.keys(S).map(k => `<button class="b" style="min-height:5.5rem;font-size:1.15rem" data-s="${k}">${k}</button>`).join("")}</div>
      <p class="doux centre">Monte le volume du téléphone, ou branche-le sur une enceinte Bluetooth.</p>`);
    document.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { audio(); S[b.dataset.s](); Tel.vibrer(30); });
  } },
  ambiances: { t: "🌧️ Ambiances sonores", c: "#2f8df5", d: "Pluie, vent, vagues, feu de camp : un fond sonore pour les contes et les temps calmes.", f() {
    let actif = null, extra = null;
    const A = {
      "🌧️ Pluie": () => bruit(4, 3000, "highpass", .25), "🌬️ Vent": () => bruit(4, 400, "lowpass", .6), "🌊 Vagues": () => bruit(4, 700, "lowpass", .5),
      "🔥 Feu de camp": () => bruit(4, 1200, "bandpass", .3), "🌌 Nuit calme": () => bruit(4, 250, "lowpass", .3)
    };
    Tel.ecran(`<div style="display:grid;gap:.7rem">${Object.keys(A).map(k => `<button class="b" style="min-height:4.5rem" data-a="${k}">${k}</button>`).join("")}</div>
      <button class="b gris xl" id="stop">⏹ Silence</button><p class="doux centre">L'écran peut rester allumé : le son tourne en boucle.</p>`);
    const stop = () => { try { actif && actif.s.stop(); } catch (e) { } clearInterval(extra); actif = null; };
    document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      stop(); audio(); const k = b.dataset.a; actif = A[k](); if (!actif) return; actif.s.loop = true; actif.s.start(); Tel.ecranAllume();
      const c = actif.c, t = () => c.currentTime;
      if (k.includes("Vagues")) extra = setInterval(() => { actif.g.gain.setTargetAtTime(.1 + Math.random() * .6, t(), 1.2); }, 2500);
      if (k.includes("Vent")) extra = setInterval(() => { actif.f.frequency.setTargetAtTime(200 + Math.random() * 700, t(), .8); }, 1500);
      if (k.includes("Feu")) extra = setInterval(() => { for (let i = 0; i < 3; i++) if (Math.random() < .5) { const cr = bruit(.03, 3000, "highpass", .6); cr && cr.s.start(t() + Math.random() * .3); } }, 300);
      if (k.includes("Nuit")) extra = setInterval(() => { if (Math.random() < .6) for (let i = 0; i < 3; i++) note(4200, .04, "sine", .05, i * .08); }, 900);
      document.querySelectorAll("[data-a]").forEach(x => x.style.outline = x === b ? "3px solid #fff" : "");
    });
    $("#stop").onclick = () => { stop(); document.querySelectorAll("[data-a]").forEach(x => x.style.outline = ""); };
    nettoyer = stop;
  } },
  metronome: { t: "🥁 Métronome", c: "#a6e05a", d: "Garde le rythme pour une chorégraphie, une batucada ou un chant.", f() {
    let id = null, bpm = 100, n = 0;
    Tel.ecran(`<div class="pousse"><div id="bat" style="width:min(50vw,200px);aspect-ratio:1;border-radius:50%;background:var(--carte2);transition:background .05s"></div><div class="grand" id="v">100</div><p class="doux">battements par minute</p></div>
      <input type="range" id="r" min="40" max="208" value="100" style="width:100%"><div class="ligne"><button class="b gris" id="tap">👆 Tape le tempo</button><button class="b xl" id="go">▶️ Démarrer</button></div>`);
    const lancer = () => { clearInterval(id); id = setInterval(() => { const fort = n++ % 4 === 0; note(fort ? 1600 : 1000, .05, "square", .3); $("#bat").style.background = fort ? "#a6e05a" : "#5a7a30"; setTimeout(() => { const b = $("#bat"); if (b) b.style.background = "var(--carte2)"; }, 90); }, 60000 / bpm); };
    $("#r").oninput = () => { bpm = +$("#r").value; $("#v").textContent = bpm; if (id) lancer(); };
    $("#go").onclick = () => { audio(); if (id) { clearInterval(id); id = null; $("#go").textContent = "▶️ Démarrer"; } else { n = 0; lancer(); $("#go").textContent = "⏸ Stop"; } };
    let taps = []; $("#tap").onclick = () => { const t = Date.now(); taps = taps.filter(x => t - x < 3000); taps.push(t); if (taps.length > 1) { bpm = Math.round(60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1))); bpm = Math.min(208, Math.max(40, bpm)); $("#r").value = bpm; $("#v").textContent = bpm; if (id) lancer(); } };
    nettoyer = () => clearInterval(id);
  } },
  panneau: { t: "🪧 Panneau géant", c: "#ffd02b", d: "Écris un message, il s'affiche en énorme : consignes, scores, « silence ! », bus n° 2…", f() {
    const COUL = [["#ffd02b", "#111"], ["#ff4d4d", "#fff"], ["#33c26b", "#fff"], ["#2f8df5", "#fff"], ["#111", "#fff"], ["#fff", "#111"]]; let ci = 0;
    Tel.ecran(`<label class="champ"><span>✏️ Message</span><input id="m" value="SILENCE 🤫" style="font-size:1.3rem;padding:.8rem;border-radius:14px;border:0"></label>
      <div class="puces">${COUL.map((c, i) => `<button class="puce" data-i="${i}" style="background:${c[0]};color:${c[1]}">Aa</button>`).join("")}</div>
      <label class="champ"><span><input type="checkbox" id="def"> Faire défiler le texte</span></label><button class="b xl" id="go">🪧 Afficher en grand</button>`);
    document.querySelectorAll("[data-i]").forEach(b => b.onclick = () => ci = +b.dataset.i);
    $("#go").onclick = () => {
      const t = $("#m").value || "AniGame", c = COUL[ci], def = $("#def").checked;
      const z = document.createElement("div");
      z.style.cssText = `position:fixed;inset:0;z-index:99;background:${c[0]};color:${c[1]};display:flex;align-items:center;justify-content:${def ? "flex-start" : "center"};overflow:hidden;font:700 ${def ? "40vh" : `min(${Math.max(8, 70 / Math.max(1, t.length / 2))}vw, 40vh)`} var(--title);text-align:center;line-height:1;padding:4vw;word-break:break-word`;
      z.innerHTML = def ? `<span style="white-space:nowrap;display:inline-block;animation:defile ${Math.max(6, t.length * .6)}s linear infinite;padding-left:100vw">${Tel.esc(t)}</span>` : Tel.esc(t);
      if (!document.getElementById("kdef")) { const s = document.createElement("style"); s.id = "kdef"; s.textContent = "@keyframes defile{to{transform:translateX(-100%)}}"; document.head.appendChild(s); }
      z.onclick = () => { z.remove(); try { document.exitFullscreen && document.fullscreenElement && document.exitFullscreen(); } catch (e) { } };
      document.body.appendChild(z); plein(); Tel.ecranAllume();
    };
  } },
  lampe: { t: "🔦 Lampe & écran couleur", c: "#f1efe8", d: "Écran plein blanc pour éclairer, ou coloré pour les signaux et la boum (sans flash).", f() {
    const C = ["#ffffff", "#ff4d4d", "#ffd02b", "#33c26b", "#2f8df5", "#9a63ff", "#ff6fb1", "#ff9a3c"];
    Tel.ecran(`<p class="doux centre">Touche une couleur : l'écran devient cette couleur. Touche à nouveau l'écran pour revenir.</p>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem">${C.map(c => `<button data-c="${c}" style="aspect-ratio:1;border-radius:20px;border:3px solid rgba(255,255,255,.2);background:${c}"></button>`).join("")}</div>
      <label class="champ"><span><input type="checkbox" id="arc"> 🌈 Couleurs qui changent doucement (boum)</span></label><p class="doux centre">💡 Pense à monter la luminosité au maximum.</p>`);
    let id = null;
    document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
      const z = document.createElement("div"); z.style.cssText = `position:fixed;inset:0;z-index:99;background:${b.dataset.c};transition:background 1.5s`;
      if ($("#arc").checked) { let k = 0; id = setInterval(() => z.style.background = C[++k % C.length], 1600); }
      z.onclick = () => { clearInterval(id); z.remove(); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { } };
      document.body.appendChild(z); plein(); Tel.ecranAllume();
    });
    nettoyer = () => clearInterval(id);
  } }
};
window.OUTILS = OUTILS;

const cle = new URLSearchParams(location.search).get("o");
const O = OUTILS[cle];
if (O) {
  document.title = O.t + " – AniGame"; $("#titre").textContent = O.t; document.body.style.setProperty("--c", O.c);
  O.f(); window.addEventListener("pagehide", () => nettoyer());
} else {
  Tel.ecran(`<div class="carte vive"><h2>🧰 Outils</h2><p>Choisis un outil :</p></div>${Object.entries(OUTILS).map(([k, o]) => `<a class="b gris" href="?o=${k}" style="text-decoration:none;text-align:left">${o.t}</a>`).join("")}`);
}

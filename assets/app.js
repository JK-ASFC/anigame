/* AniGame – fonctions communes (aucune dépendance, marche aussi en ouvrant les fichiers en local) */

const CATEGORIES = {
  "brise-glace": { nom: "Brise-glace", emoji: "🧊" },
  "sportif": { nom: "Sportif", emoji: "🏃" },
  "grand-jeu": { nom: "Grand jeu", emoji: "🗺️" },
  "calme": { nom: "Calme & réflexion", emoji: "🧠" },
  "expression": { nom: "Expression & théâtre", emoji: "🎭" },
  "deduction": { nom: "Déduction & rôles", emoji: "🕵️" },
  "musique": { nom: "Musique", emoji: "🎵" },
  "cooperation": { nom: "Coopération", emoji: "🤝" },
  "jeu-tele": { nom: "Jeu télé", emoji: "📺" },
  "enquete": { nom: "Enquête & escape", emoji: "🔍" },
  "nature": { nom: "Nature & sciences", emoji: "🌿" },
  "creatif": { nom: "Manuel & créatif", emoji: "✂️" }
};
const MOMENTS = { "activite": "Activité", "veillee": "Veillée", "les-deux": "Activité & veillée" };
const LIEUX = { "interieur": "Intérieur", "exterieur": "Extérieur", "les-deux": "Intérieur & extérieur" };
const ENERGIES = { "calme": "😌 Calme", "moyen": "🙂 Moyen", "intense": "🔥 Intense" };

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function dureeTxt(min) {
  if (!min) return "Tout le séjour";
  if (min < 60) return min + " min";
  const h = Math.floor(min / 60), m = min % 60;
  return h + " h" + (m ? " " + String(m).padStart(2, "0") : "");
}
function ageTxt(a) { return a[0] + "–" + a[1] + " ans"; }
function joueursTxt(j) { return j[0] + "–" + j[1] + " joueurs"; }
function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

/* ---------- Page d'accueil : banque filtrable ---------- */
function initBanque() {
  let jeux = window.JEUX || [];
  const $ = id => document.getElementById(id);
  const state = { q: "", cat: "", moment: "", lieu: "", age: "", joueurs: "" };

  // Chips de catégories
  const chips = $("cats");
  const mk = (val, label) => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.dataset.val = val; b.textContent = label; if (val) b.dataset.cat = val;
    b.setAttribute("aria-pressed", val === "" ? "true" : "false");
    b.onclick = () => {
      state.cat = val;
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.val === val));
      save(); render();
    };
    chips.appendChild(b);
  };
  mk("", "Toutes");
  Object.entries(CATEGORIES).forEach(([k, v]) => mk(k, v.emoji + " " + v.nom));

  // Restaurer les filtres depuis l'URL
  const p = new URLSearchParams(location.search);
  Object.keys(state).forEach(k => { if (p.get(k)) state[k] = p.get(k); });
  $("q").value = state.q; $("moment").value = state.moment; $("lieu").value = state.lieu;
  $("age").value = state.age; $("joueurs").value = state.joueurs;
  chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.val === state.cat));

  ["q", "moment", "lieu", "age", "joueurs"].forEach(id =>
    $(id).addEventListener("input", e => { state[id] = e.target.value.trim(); save(); render(); }));
  $("reset").onclick = () => { location.search = ""; };

  function save() {
    const u = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => v && u.set(k, v));
    history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
  }

  function match(j) {
    if (state.cat && j.categorie !== state.cat) return false;
    if (state.moment && !(j.moment === state.moment || j.moment === "les-deux")) return false;
    if (state.lieu && !(j.lieu === state.lieu || j.lieu === "les-deux")) return false;
    if (state.age) { const a = +state.age; if (a < j.age[0] || a > j.age[1]) return false; }
    if (state.joueurs) { const n = +state.joueurs; if (n < j.joueurs[0] || n > j.joueurs[1]) return false; }
    if (state.q) {
      const hay = sansAccent([j.nom, j.but, ...(j.materiel || []), CATEGORIES[j.categorie]?.nom].join(" "));
      if (!sansAccent(state.q).split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }

  function render() {
    const list = jeux.filter(match).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    $("count").textContent = list.length + (list.length > 1 ? " jeux" : " jeu");
    $("results").innerHTML = list.length ? list.map(j => `
      <a class="card" data-cat="${esc(j.categorie)}" href="jeu.html?id=${encodeURIComponent(j.id)}">
        <div class="card-top">
          <span class="bubble" aria-hidden="true">${CATEGORIES[j.categorie]?.emoji || "🎲"}</span>
          <span class="cat">${esc(CATEGORIES[j.categorie]?.nom || j.categorie)}</span>
        </div>
        <h3>${esc(j.nom)}</h3>
        <p>${esc(j.but)}</p>
        <div class="tags">
          <span class="tag m-${esc(j.moment)}">${j.moment === "veillee" ? "🌙" : j.moment === "activite" ? "☀️" : "☀️🌙"} ${esc(MOMENTS[j.moment])}</span>
          <span class="tag">🎂 ${esc(ageTxt(j.age))}</span>
          <span class="tag">👥 ${esc(joueursTxt(j.joueurs))}</span>
          <span class="tag">⏱ ${esc(dureeTxt(j.duree))}</span>
        </div>
      </a>`).join("") : `<p class="empty">Oups, aucun jeu ne correspond !<br>Essaie d'enlever un filtre.</p>`;
  }
  render();
  const majCompteur = () => { const n = document.getElementById("nbJeux"); if (n) n.textContent = "🎲 " + jeux.length + " jeux"; };
  majCompteur();
  if (window.DB) DB.jeux().then(liste => {
    jeux = fusionnerJeux(jeux, liste); window.JEUX = jeux; render(); majCompteur();
  }).catch(() => { /* hors ligne : on garde la liste intégrée */ });
  const imp = document.getElementById("imprimerTout");
  if (imp) imp.onclick = () => { location.href = "imprimer.html" + location.search; };
}

/* La base complète la liste intégrée ; les explications détaillées restent toujours appliquées */
function fusionnerJeux(locaux, base) {
  const parId = new Map(locaux.map(x => [x.id, x]));
  base.forEach(x => parId.set(x.id, Object.assign({}, parId.get(x.id) || {}, x)));
  const D = window.DETAILS_JEUX || {};
  return [...parId.values()].map(x => D[x.id] ? Object.assign(x, D[x.id]) : x);
}
function filtrerDepuisURL(jeux) {
  const p = new URLSearchParams(location.search);
  const ids = p.get("ids");
  if (ids) { const l = ids.split(","); return jeux.filter(j => l.includes(j.id)); }
  return jeux.filter(j => {
    if (p.get("cat") && j.categorie !== p.get("cat")) return false;
    if (p.get("moment") && !(j.moment === p.get("moment") || j.moment === "les-deux")) return false;
    if (p.get("lieu") && !(j.lieu === p.get("lieu") || j.lieu === "les-deux")) return false;
    if (p.get("age")) { const a = +p.get("age"); if (a < j.age[0] || a > j.age[1]) return false; }
    if (p.get("joueurs")) { const n = +p.get("joueurs"); if (n < j.joueurs[0] || n > j.joueurs[1]) return false; }
    if (p.get("q")) {
      const hay = sansAccent([j.nom, j.but, ...(j.materiel || [])].join(" "));
      if (!sansAccent(p.get("q")).split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
}

/* ---------- Rendu d'une fiche (écran, impression, image) ---------- */
function itemHTML(x) {
  const s = esc(x), i = s.indexOf(" : ");
  return i > 0 && i < 60 ? `<b>${s.slice(0, i)}</b> : ${s.slice(i + 3)}` : s;
}
function ficheHTML(j, base = "") {
  const cat = CATEGORIES[j.categorie] || { nom: j.categorie, emoji: "🎲" };
  const list = (arr, tag = "ul") => arr && arr.length ? `<${tag}>${arr.map(x => `<li>${itemHTML(x)}</li>`).join("")}</${tag}>` : "";
  const sections = (j.sections || []).map(s => `
    <section class="bloc">
      <h2>${esc(s.titre)}</h2>
      ${s.texte ? `<p>${esc(s.texte)}</p>` : ""}
      ${list(s.items)}
    </section>`).join("");
  return `
    <div class="fiche-top">
      <span class="bubble" aria-hidden="true">${cat.emoji}</span>
      <div><span class="cat">${esc(cat.nom)}</span><h1>${esc(j.nom)}</h1></div>
    </div>
    <p class="lead">${esc(j.but)}</p>
    <div class="facts">
      <div class="fact"><b>Moment</b>${j.moment === "veillee" ? "🌙" : j.moment === "activite" ? "☀️" : "☀️🌙"} ${esc(MOMENTS[j.moment])}</div>
      <div class="fact"><b>Lieu</b>${j.lieu === "exterieur" ? "🌳" : j.lieu === "interieur" ? "🏠" : "🏠🌳"} ${esc(LIEUX[j.lieu])}</div>
      <div class="fact"><b>Âge</b>🎂 ${esc(ageTxt(j.age))}</div>
      <div class="fact"><b>Joueurs</b>👥 ${esc(joueursTxt(j.joueurs))}</div>
      <div class="fact"><b>Durée</b>⏱ ${esc(dureeTxt(j.duree))}</div>
      <div class="fact"><b>Énergie</b>${esc(ENERGIES[j.energie])}</div>
    </div>
    <section class="bloc"><h2>🎒 Matériel</h2>${j.materiel && j.materiel.length ? list(j.materiel) : "<p>Aucun matériel.</p>"}</section>
    <section class="bloc"><h2>📋 Déroulement</h2>${list(j.deroulement, "ol")}</section>
    ${sections}
    ${j.variantes && j.variantes.length ? `<section class="bloc"><h2>🔀 Variantes</h2>${list(j.variantes)}</section>` : ""}
    ${j.conseils && j.conseils.length ? `<section class="bloc"><h2>💡 Conseils d'anim'</h2>${list(j.conseils)}</section>` : ""}
    ${j.securite ? `<section class="bloc"><h2>🛟 Sécurité</h2><p class="securite">${esc(j.securite)}</p></section>` : ""}
    ${j.source ? `<p class="source">📚 ${esc(j.source)}</p>` : ""}
    <p class="pied-fiche">AniGame · la banque de jeux des animateurs/ices · jk-asfc.github.io/anigame</p>`;
}

/* Texte formaté pour WhatsApp (*gras*, _italique_) */
function texteWhatsApp(j) {
  const cat = CATEGORIES[j.categorie] || { nom: j.categorie, emoji: "🎲" };
  const L = [];
  L.push(`${cat.emoji} *${j.nom.toUpperCase()}*`);
  L.push(`_${j.but}_`, "");
  L.push(`${j.moment === "veillee" ? "🌙" : "☀️"} ${MOMENTS[j.moment]} · ${j.lieu === "exterieur" ? "🌳" : "🏠"} ${LIEUX[j.lieu]}`);
  L.push(`🎂 ${ageTxt(j.age)} · 👥 ${joueursTxt(j.joueurs)} · ⏱ ${dureeTxt(j.duree)}`, "");
  if (j.materiel && j.materiel.length) { L.push("🎒 *Matériel*"); j.materiel.forEach(m => L.push("• " + m)); L.push(""); }
  L.push("📋 *Déroulement*"); j.deroulement.forEach((d, i) => L.push(`${i + 1}. ${d}`)); L.push("");
  (j.sections || []).forEach(s => { L.push(`*${s.titre}*`); if (s.texte) L.push(s.texte); (s.items || []).forEach(x => L.push("• " + x)); L.push(""); });
  if (j.variantes && j.variantes.length) { L.push("🔀 *Variantes*"); j.variantes.forEach(v => L.push("• " + v)); L.push(""); }
  if (j.conseils && j.conseils.length) { L.push("💡 *Conseils*"); j.conseils.forEach(v => L.push("• " + v)); L.push(""); }
  if (j.securite) { L.push("🛟 *Sécurité*", j.securite, ""); }
  L.push("👉 Fiche complète : " + location.origin + location.pathname.replace(/[^/]*$/, "") + "jeu.html?id=" + j.id);
  return L.join("\n");
}

/* Image PNG de la fiche, prête à envoyer */
async function imageFiche(j) {
  if (!window.html2canvas) {
    await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
  }
  const box = document.createElement("article");
  box.className = "fiche export"; box.dataset.cat = j.categorie; box.innerHTML = ficheHTML(j);
  document.body.appendChild(box);
  try {
    const canvas = await html2canvas(box, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
    const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
    const fichier = new File([blob], "AniGame - " + j.nom.replace(/[^\p{L}\p{N} _-]/gu, "") + ".png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
      await navigator.share({ files: [fichier], title: j.nom, text: "Fiche AniGame : " + j.nom });
    } else {
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fichier.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
  } finally { box.remove(); }
}

/* ---------- Fiche d'un jeu ---------- */
async function initFiche() {
  const id = new URLSearchParams(location.search).get("id");
  let j = (window.JEUX || []).find(x => x.id === id) || null;
  if (window.DB) { try { const b = await DB.jeu(id); if (b) j = fusionnerJeux(j ? [j] : [], [b])[0]; } catch (e) { } }
  const el = document.getElementById("fiche");
  if (!j) { el.innerHTML = `<p class="empty">Jeu introuvable. <a href="index.html">Retour à la banque</a></p>`; return; }
  document.title = j.nom + " – AniGame";
  el.dataset.cat = j.categorie;
  el.innerHTML = ficheHTML(j) + `
    <div class="actions">
      <a class="btn secondary" href="index.html">← Tous les jeux</a>
      ${j.id === "burger-quiz" ? `<a class="btn" href="en-ligne/burger-quiz/">🍔 Jouer en ligne</a>` : ""}
      <button class="btn" id="btnImprimer" type="button">🖨️ Imprimer / PDF</button>
      <a class="btn whatsapp" id="btnWA" target="_blank" rel="noopener">💬 Envoyer sur WhatsApp</a>
      <button class="btn secondary" id="btnImage" type="button">🖼️ Image de la fiche</button>
    </div>`;
  document.getElementById("btnImprimer").onclick = () => window.print();
  document.getElementById("btnWA").href = "https://wa.me/?text=" + encodeURIComponent(texteWhatsApp(j));
  const bi = document.getElementById("btnImage");
  bi.onclick = async () => {
    bi.disabled = true; const t = bi.textContent; bi.textContent = "Création de l'image…";
    try { await imageFiche(j); } catch (e) { alert("Impossible de créer l'image (connexion ?). Utilise « Imprimer / PDF » à la place."); }
    bi.disabled = false; bi.textContent = t;
  };
}

/* ---------- Livret : plusieurs fiches à imprimer ---------- */
function initLivret() {
  let jeux = window.JEUX || [];
  const zone = document.getElementById("livret"), info = document.getElementById("infoLivret");
  const afficher = () => {
    const liste = filtrerDepuisURL(jeux);
    info.textContent = liste.length + (liste.length > 1 ? " fiches" : " fiche") + " · une fiche par page";
    zone.innerHTML = liste.map(j => `<article class="fiche" data-cat="${esc(j.categorie)}">${ficheHTML(j)}</article>`).join("");
  };
  afficher();
  if (window.DB) DB.jeux().then(b => { jeux = fusionnerJeux(jeux, b); afficher(); }).catch(() => { });
  document.getElementById("go").onclick = () => window.print();
}

/* ---------- Utilitaire : chrono ---------- */
function bip() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination); o.frequency.value = 880; g.gain.value = .2;
    o.start(); o.stop(ctx.currentTime + .5);
  } catch (e) { /* pas de son, tant pis */ }
}
function melanger(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
  return a;
}
function stockLire(k, def) { try { const v = localStorage.getItem("anigame:" + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function stockEcrire(k, v) { try { localStorage.setItem("anigame:" + k, JSON.stringify(v)); } catch (e) { } }

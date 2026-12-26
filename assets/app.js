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
  "creatif": { nom: "Manuel & créatif", emoji: "✂️" },
  "pjpc": { nom: "Petits jeux, petits chants", emoji: "🎶" },
  "contes": { nom: "Contes & veillées", emoji: "📖" },
  "societe": { nom: "Jeu de société", emoji: "🎲" }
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
const TRANCHES = { "3-6": [3, 6], "6-10": [6, 10], "8-12": [8, 12], "12-14": [12, 14], "14-17": [14, 17] };
function ageOK(j, v) {
  if (!v) return true;
  const t = TRANCHES[v] || [+v, +v];
  return j.age[0] <= t[1] && j.age[1] >= t[0];
}
function typeOK(j, v) { if (!v) return true; return v === "chant" ? j.type === "chant" : j.type !== "chant"; }
function ageTxt(a) { return a[0] + "–" + a[1] + " ans"; }
function joueursTxt(j) { return j[0] + "–" + j[1] + " joueurs"; }
function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

/* ---------- Page d'accueil : banque rangée par catégories déroulantes ---------- */
const ORDRE_CATEGORIES = ["pjpc", "contes", "brise-glace", "sportif", "cooperation", "grand-jeu", "enquete", "deduction", "expression", "musique", "calme", "jeu-tele", "nature", "creatif"];

function carteHTML(j, groupe) {
  const g = groupe || { emoji: CATEGORIES[j.categorie]?.emoji || "🎲", nom: CATEGORIES[j.categorie]?.nom || j.categorie };
  const altText = j.nom ? `Carte pour ${j.nom}` : "Carte de jeu";
  return `
      <a class="card" data-cat="${esc(j.categorie)}" href="jeu.html?id=${encodeURIComponent(j.id)}" aria-label="${altText}">
        <div class="card-top">
          <span class="bubble" aria-hidden="true">${g.emoji}</span>
          <span class="cat">${esc(g.nom)}</span>
        </div>
        <h3>${esc(j.nom)}</h3>
        <p>${esc(j.but)}</p>
        <div class="tags">
          ${j.type === "chant" ? `<span class="tag m-chant">🎤 Chant</span>` : j.type === "conte" ? `<span class="tag m-chant">📖 Conte</span>` : ""}
          ${j.inclusion && j.inclusion.length ? `<span class="tag m-inclusif" title="Adaptable : ${esc(j.inclusion.map(e => (window.ETIQUETTES_INCLUSION || {})[e]?.nom || e).join(", "))}">♿ Inclusif</span>` : ""}
          ${j.categorie === "societe" ? "" : `<span class="tag m-${esc(j.moment)}">${j.moment === "veillee" ? "🌙" : j.moment === "activite" ? "☀️" : "☀️🌙"} ${esc(MOMENTS[j.moment])}</span>`}
          <span class="tag">🎂 ${esc(ageTxt(j.age))}</span>
          <span class="tag">👥 ${esc(joueursTxt(j.joueurs))}</span>
          <span class="tag">⏱ ${esc(dureeTxt(j.duree))}</span>
        </div>
      </a>`;
}

/* opts : { inclure(j), groupeDe(j), groupes: [{ cle, emoji, nom }] } */
function initBanque(opts = {}) {
  const inclure = opts.inclure || (j => j.categorie !== "societe");
  const groupeDe = opts.groupeDe || (j => j.categorie);
  const groupes = opts.groupes || ORDRE_CATEGORIES.filter(k => CATEGORIES[k]).map(k => ({ cle: k, ...CATEGORIES[k] }));
  let jeux = (window.JEUX || []).filter(inclure);
  const $ = id => document.getElementById(id);
  const state = { q: "", cat: "", moment: "", lieu: "", age: "", joueurs: "", type: "", rapide: "" };
  const ouverts = new Set();

  // Puces de raccourci vers une catégorie
  const chips = $("cats");
  const mk = (val, label) => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.dataset.val = val; b.textContent = label; if (val && CATEGORIES[val]) b.dataset.cat = val;
    b.onclick = () => {
      state.cat = state.cat === val ? "" : val;
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.val === state.cat));
      const s = document.getElementById("catSel"); if (s) s.value = state.cat;
      save(); render();
      if (state.cat) document.getElementById("groupe-" + state.cat)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    chips.appendChild(b);
  };
  mk("", "Toutes");
  groupes.forEach(g => mk(g.cle, g.emoji + " " + g.nom));

  // Sur téléphone : les catégories en menu déroulant (les puces prennent trop de place)
  const zoneSel = document.createElement("label");
  zoneSel.className = "cat-mobile";
  zoneSel.innerHTML = `<span>📂 Catégorie</span><select id="catSel"><option value="">Toutes les catégories (${jeux.filter(inclure).length})</option>${groupes.map(g => `<option value="${esc(g.cle)}">${g.emoji} ${esc(g.nom)} (${jeux.filter(j => inclure(j) && groupeDe(j) === g.cle).length})</option>`).join("")}</select>`;
  chips.after(zoneSel);

  // Filtres rapides (cumulables)
  const RAPIDES = opts.rapides === false ? {} : {
    "sans-materiel": ["🙌 Sans matériel", j => !(j.materiel || []).filter(m => !/^(rien|aucun|aucun matériel|rien du tout)\b/i.test(m)).length],
    "court": ["⏱️ Moins de 10 min", j => (j.duree || 99) <= 10],
    "pluie": ["🌧️ Il pleut", j => j.lieu !== "exterieur"],
    "grand-groupe": ["👥 Grand groupe (25+)", j => (j.joueurs || [0, 0])[1] >= 25],
    "petits": ["🧸 Pour les 3-6 ans", j => ageOK(j, "3-6")],
    "inclusif": ["♿ Inclusif", j => !!(j.inclusion && j.inclusion.length)],
    "attente": ["⏳ En attendant", j => (j.usages || []).includes("attente")],
    "premier-jour": ["👋 Premier jour", j => (j.usages || []).includes("premier-jour")],
    "calme": ["🌙 Retour au calme", j => (j.usages || []).some(u => u.startsWith("calme-"))],
    "ados": ["😎 Pour les ados", j => (j.usages || []).includes("ados")]
  };
  const actifs = () => state.rapide ? state.rapide.split(",").filter(k => RAPIDES[k]) : [];
  let zoneRap = null;
  if (Object.keys(RAPIDES).length) {
    zoneRap = document.createElement("div");
    zoneRap.className = "rapides"; zoneRap.setAttribute("role", "group"); zoneRap.setAttribute("aria-label", "Filtres rapides");
    zoneRap.innerHTML = `<span class="rapides-titre">⚡ Filtres rapides</span>` + Object.entries(RAPIDES).map(([k, [l]]) => `<button type="button" class="rapide" data-r="${k}" aria-pressed="false">${l}</button>`).join("");
    zoneSel.after(zoneRap);
    zoneRap.querySelectorAll(".rapide").forEach(b => b.onclick = () => {
      const s = new Set(actifs()); s.has(b.dataset.r) ? s.delete(b.dataset.r) : s.add(b.dataset.r);
      state.rapide = [...s].join(","); majRapides(); save(); render();
    });
  }
  const majRapides = () => zoneRap && zoneRap.querySelectorAll(".rapide").forEach(b => b.setAttribute("aria-pressed", actifs().includes(b.dataset.r)));
  const sel = zoneSel.querySelector("select");
  sel.onchange = () => {
    state.cat = sel.value;
    chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.val === state.cat));
    save(); render();
    if (state.cat) document.getElementById("groupe-" + state.cat)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const p = new URLSearchParams(location.search);
  Object.keys(state).forEach(k => { if (p.get(k)) state[k] = p.get(k); });
  ["q", "moment", "lieu", "age", "joueurs", "type"].forEach(id => { if ($(id)) $(id).value = state[id]; });
  chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.val === state.cat));
  sel.value = state.cat; majRapides();
  ["q", "moment", "lieu", "age", "joueurs", "type"].filter(id => $(id)).forEach(id =>
    $(id).addEventListener("input", e => { state[id] = e.target.value.trim(); save(); render(); }));
  $("reset").onclick = () => { location.search = ""; };
  const tout = $("toutOuvrir");
  if (tout) tout.onclick = () => {
    const fermer = document.querySelectorAll("#results details[open]").length > 0;
    document.querySelectorAll("#results details").forEach(d => { d.open = !fermer; fermer ? ouverts.delete(d.dataset.cle) : ouverts.add(d.dataset.cle); });
    tout.textContent = fermer ? "📂 Tout déplier" : "📁 Tout replier";
  };

  function save() {
    const u = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => v && u.set(k, v));
    history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
  }

  function match(j) {
    if (state.cat && groupeDe(j) !== state.cat) return false;
    for (const k of actifs()) if (!RAPIDES[k][1](j)) return false;
    if (state.moment && !(j.moment === state.moment || j.moment === "les-deux")) return false;
    if (state.lieu && !(j.lieu === state.lieu || j.lieu === "les-deux")) return false;
    if (!ageOK(j, state.age)) return false;
    if (!typeOK(j, state.type)) return false;
    if (state.joueurs) { const n = +state.joueurs; if (n < j.joueurs[0] || n > j.joueurs[1]) return false; }
    if (state.q) {
      const hay = sansAccent([j.nom, j.but, ...(j.materiel || []), CATEGORIES[j.categorie]?.nom, j.famille || ""].join(" "));
      if (!sansAccent(state.q).split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }

  function render() {
    const list = jeux.filter(match).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    const filtre = !!(state.q || state.cat || state.moment || state.lieu || state.age || state.joueurs || state.type || state.rapide);
    $("count").textContent = list.length + (list.length > 1 ? " jeux" : " jeu");
    if (!list.length) { $("results").innerHTML = `<p class="empty">Oups, aucun jeu ne correspond !<br>Essaie d'enlever un filtre.</p>`; return; }
    const connus = new Set(groupes.map(g => g.cle));
    const html = [...groupes, { cle: "__autres", emoji: "📦", nom: "Autres" }].map(g => {
      const l = list.filter(j => g.cle === "__autres" ? !connus.has(groupeDe(j)) : groupeDe(j) === g.cle);
      if (!l.length) return "";
      const ouvert = filtre || ouverts.has(g.cle);
      return `<details class="groupe" id="groupe-${esc(g.cle)}" data-cle="${esc(g.cle)}" data-cat="${esc(g.cle)}" ${ouvert ? "open" : ""}>
        <summary><span class="g-emoji">${g.emoji}</span><span class="g-nom">${esc(g.nom)}</span><span class="g-nb">${l.length}</span></summary>
        <div class="grid">${ouvert ? l.map(j => carteHTML(j, opts.groupes ? g : null)).join("") : ""}</div>
      </details>`;
    }).join("");
    $("results").innerHTML = html;
    /* les cartes d'une catégorie fermée ne sont créées qu'à l'ouverture : la page s'affiche bien plus vite */
    $("results").querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => {
      if (!d.open) return ouverts.delete(d.dataset.cle);
      ouverts.add(d.dataset.cle);
      const grille = d.querySelector(".grid");
      if (!grille.children.length) {
        const g = [...groupes, { cle: "__autres" }].find(x => x.cle === d.dataset.cle);
        grille.innerHTML = list.filter(j => d.dataset.cle === "__autres" ? !connus.has(groupeDe(j)) : groupeDe(j) === d.dataset.cle).map(j => carteHTML(j, opts.groupes ? g : null)).join("");
      }
    }));
  }
  render();
  const majCompteur = () => {
    const n = document.getElementById("nbJeux"); if (n) n.textContent = "🎲 " + jeux.length + " jeux";
    document.querySelectorAll("#age option[value]").forEach(o => { if (o.value && TRANCHES[o.value]) o.textContent = o.dataset.label + " (" + jeux.filter(x => ageOK(x, o.value)).length + ")"; });
  };
  majCompteur();
  if (window.DB) DB.jeux().then(liste => {
    jeux = fusionnerJeux(jeux, liste).filter(inclure); render(); majCompteur();
  }).catch(() => { /* hors ligne : on garde la liste intégrée */ });
  const imp = document.getElementById("imprimerTout");
  if (imp) imp.onclick = () => { const u = new URLSearchParams(location.search); if (opts.groupes) u.set("soc", "1"); location.href = "imprimer.html?" + u; };
}

/* La base complète la liste intégrée ; les explications détaillées restent toujours appliquées */
/* Fusion liste intégrée + base :
 *  - fiche modifiée sur le site (edite) : la version de la base remplace celle du site ;
 *  - fiche supprimée : elle disparaît ;
 *  - sinon la version intégrée (plus complète) reste, la base n'ajoute que les fiches nouvelles. */
function fusionnerJeux(locaux, base, garderSupprimes) {
  const parId = new Map(locaux.map(x => [x.id, x]));
  const D = window.DETAILS_JEUX || {};
  base.forEach(x => {
    const local = parId.get(x.id);
    const propre = Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined));
    if (x.edite && local) for (const k of ["histoire", "inclusion", "adaptations", "dire", "faq"]) if (propre[k] == null && local[k] != null) propre[k] = local[k];
    if (x.edite || !local) parId.set(x.id, x.edite ? propre : (D[x.id] ? Object.assign(propre, D[x.id]) : propre));
    if (x.supprime) { if (garderSupprimes) parId.set(x.id, Object.assign({}, local || {}, propre)); else parId.delete(x.id); }
  });
  return [...parId.values()];
}
function filtrerDepuisURL(jeux) {
  const p = new URLSearchParams(location.search);
  const ids = p.get("ids");
  if (ids) { const l = ids.split(","); return jeux.filter(j => l.includes(j.id)); }
  const soc = p.get("soc") === "1";
  return jeux.filter(j => {
    if (soc !== (j.categorie === "societe")) return false;
    if (p.get("cat") && (soc ? j.famille : j.categorie) !== p.get("cat")) return false;
    if (p.get("moment") && !(j.moment === p.get("moment") || j.moment === "les-deux")) return false;
    if (p.get("lieu") && !(j.lieu === p.get("lieu") || j.lieu === "les-deux")) return false;
    if (!ageOK(j, p.get("age"))) return false;
    if (!typeOK(j, p.get("type"))) return false;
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
/* Médias : images, audios, vidéos et liens YouTube */
function idYoutube(u) {
  const m = String(u || "").match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}
function mediasHTML(j) {
  const M = (j.medias || []).filter(m => m && m.url);
  if (!M.length) return "";
  const titre = m => m.titre ? `<figcaption>${esc(m.titre)}</figcaption>` : "";
  const un = m => {
    if (m.type === "youtube") { const id = idYoutube(m.url); return id ? `<figure class="media media-yt"><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(m.titre || "Vidéo YouTube")}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>${titre(m)}</figure>` : ""; }
    if (m.type === "image") return `<figure class="media media-img"><a href="${esc(m.url)}" target="_blank" rel="noopener"><img src="${esc(m.url)}" alt="${esc(m.titre || "Image du jeu : " + j.nom)}" loading="lazy"></a>${titre(m)}</figure>`;
    if (m.type === "audio") return `<figure class="media media-audio">${titre(m) || `<figcaption>🎧 Audio</figcaption>`}<audio controls preload="none" src="${esc(m.url)}"></audio></figure>`;
    if (m.type === "video") return `<figure class="media media-video"><video controls preload="metadata" playsinline src="${esc(m.url)}"></video>${titre(m)}</figure>`;
    return "";
  };
  return `<section class="bloc medias"><h2>🎬 Images, sons et vidéos</h2><div class="medias-grille">${M.map(un).join("")}</div></section>`;
}

function inclusionHTML(j) {
  if (!j.inclusion || !j.inclusion.length) return "";
  const E = window.ETIQUETTES_INCLUSION || {};
  return `<section class="bloc inclusion"><h2>♿ Jouer avec tout le monde</h2>
      <div class="etiquettes-inc">${j.inclusion.map(e => `<span class="etiquette-inc">${E[e] ? E[e].emoji + " " + esc(E[e].nom) : esc(e)}</span>`).join("")}</div>
      ${j.adaptations && j.adaptations.length ? `<ul>${j.adaptations.map(a => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
      <p class="petit">Des pistes de départ : on adapte toujours avec l'enfant, sa famille et l'équipe.</p></section>`;
}

function ficheHTML(j, base = "") {
  let cat = CATEGORIES[j.categorie] || { nom: j.categorie, emoji: "🎲" };
  if (j.categorie === "societe") { const f = (window.FAMILLES_SOCIETE || []).find(x => x.cle === j.famille); if (f) cat = { nom: "Jeu de société · " + f.nom, emoji: f.emoji }; }
  const list = (arr, tag = "ul") => arr && arr.length ? `<${tag}>${arr.map(x => `<li>${itemHTML(x)}</li>`).join("")}</${tag}>` : "";
  const sectionsAvant = j.categorie === "societe" ? (j.sections || []).filter(s => /Mise en place/.test(s.titre)) : [];
  const sectionsApres = (j.sections || []).filter(s => !sectionsAvant.includes(s));
  const rendreSection = s => `
    <section class="bloc">
      <h2>${esc(s.titre)}</h2>
      ${s.texte ? `<p>${esc(s.texte)}</p>` : ""}
      ${list(s.items)}
    </section>`;
  const sections = sectionsApres.map(rendreSection).join("");
  return `
    <div class="fiche-top">
      <span class="bubble" aria-hidden="true">${cat.emoji}</span>
      <div><span class="cat">${esc(cat.nom)}</span><h1>${esc(j.nom)}</h1></div>
    </div>
    <p class="lead">${esc(j.but)}</p>
    ${j.dire ? `<section class="a-dire"><b>🗣️ À dire au groupe</b><p>${esc(j.dire)}</p></section>` : ""}
    <div class="facts">
      ${j.categorie === "societe" ? "" : `<div class="fact"><b>Moment</b>${j.moment === "veillee" ? "🌙" : j.moment === "activite" ? "☀️" : "☀️🌙"} ${esc(MOMENTS[j.moment])}</div>`}
      ${j.categorie === "societe" ? "" : `<div class="fact"><b>Lieu</b>${j.lieu === "exterieur" ? "🌳" : j.lieu === "interieur" ? "🏠" : "🏠🌳"} ${esc(LIEUX[j.lieu])}</div>`}
      <div class="fact"><b>Âge</b>🎂 ${esc(ageTxt(j.age))}</div>
      <div class="fact"><b>Joueurs</b>👥 ${esc(joueursTxt(j.joueurs))}</div>
      <div class="fact"><b>Durée</b>⏱ ${esc(dureeTxt(j.duree))}</div>
      <div class="fact"><b>Énergie</b>${esc(ENERGIES[j.energie])}</div>
    </div>
    ${(j.type === "chant" || j.type === "conte") && !(j.materiel && j.materiel.length) ? "" : `<section class="bloc"><h2>🎒 Matériel</h2>${j.materiel && j.materiel.length ? list(j.materiel) : "<p>Aucun matériel.</p>"}</section>`}
    ${j.paroles ? `<section class="bloc"><h2>🎤 Paroles</h2><div class="paroles">${j.paroles.map(l => l ? `<p>${esc(l)}</p>` : `<p class="saut"></p>`).join("")}</div></section>` : ""}
    ${j.histoire ? `<section class="bloc histoire"><h2>📖 L'histoire</h2>${j.histoire.map(p => `<p>${esc(p)}</p>`).join("")}</section>` : ""}
    ${j.regle && j.regle.url ? `<a class="regle-officielle" href="${esc(j.regle.url)}" target="_blank" rel="noopener"><span>📄</span><span><b>Règle officielle complète</b><small>${esc(j.regle.source || "Document de l'éditeur")}</small></span></a>` : ""}
    ${sectionsAvant.map(rendreSection).join("")}
    <section class="bloc"><h2>${j.type === "chant" ? "🙌 Comment l'animer" : j.type === "conte" ? "🎙️ Comment le raconter" : j.categorie === "societe" ? "🎯 Comment jouer" : "📋 Déroulement"}</h2>${list(j.deroulement, "ol")}</section>
    ${window.schemaHTML ? schemaHTML(j) : ""}
    ${mediasHTML(j)}
    ${sections}
    ${j.faq && j.faq.length ? `<section class="bloc faq"><h2>❓ Et si… ?</h2><dl>${j.faq.map(([q, r]) => `<div><dt>${esc(q)}</dt><dd>${esc(r)}</dd></div>`).join("")}</dl></section>` : ""}
    ${inclusionHTML(j)}
    ${j.variantes && j.variantes.length ? `<section class="bloc"><h2>🔀 Variantes</h2>${list(j.variantes)}</section>` : ""}
    ${j.conseils && j.conseils.length ? `<section class="bloc"><h2>💡 Conseils d'anim'</h2>${list(j.conseils)}</section>` : ""}
    ${j.securite ? `<section class="bloc"><h2>🛟 Sécurité</h2><p class="securite">${esc(j.securite)}</p></section>` : ""}
    ${j.source ? `<p class="source">📚 ${esc(j.source)}${j.categorie === "societe" ? " · Résumé écrit par AniGame : pour un point de détail, la règle officielle de la boîte fait foi." : ""}</p>` : ""}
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
  if (j.dire) L.push("🗣️ *À dire au groupe*", j.dire, "");
  if (j.materiel && j.materiel.length) { L.push("🎒 *Matériel*"); j.materiel.forEach(m => L.push("• " + m)); L.push(""); }
  if (j.histoire) { L.push("📖 *L'histoire*"); j.histoire.forEach(p => L.push(p, "")); }
  if (j.paroles) { L.push("🎤 *Paroles*"); j.paroles.forEach(l => L.push(l ? "_" + l + "_" : "")); L.push(""); }
  L.push(j.type === "chant" ? "🙌 *Comment l'animer*" : j.type === "conte" ? "🎙️ *Comment le raconter*" : "📋 *Déroulement*"); j.deroulement.forEach((d, i) => L.push(`${i + 1}. ${d}`)); L.push("");
  (j.sections || []).forEach(s => { L.push(`*${s.titre}*`); if (s.texte) L.push(s.texte); (s.items || []).forEach(x => L.push("• " + x)); L.push(""); });
  if (j.faq && j.faq.length) { L.push("❓ *Et si… ?*"); j.faq.forEach(([q, r]) => L.push(`• _${q}_ ${r}`)); L.push(""); }
  if (j.inclusion && j.inclusion.length) { const E = window.ETIQUETTES_INCLUSION || {}; L.push("♿ *Jouer avec tout le monde* : " + j.inclusion.map(e => E[e] ? E[e].emoji + " " + E[e].nom : e).join(" · ")); (j.adaptations || []).forEach(a => L.push("• " + a)); L.push(""); }
  if (j.variantes && j.variantes.length) { L.push("🔀 *Variantes*"); j.variantes.forEach(v => L.push("• " + v)); L.push(""); }
  if (j.conseils && j.conseils.length) { L.push("💡 *Conseils*"); j.conseils.forEach(v => L.push("• " + v)); L.push(""); }
  if (j.securite) { L.push("🛟 *Sécurité*", j.securite, ""); }
  if (j.regle && j.regle.url) { L.push("📄 *Règle officielle* : " + j.regle.url, ""); }
  if (j.medias && j.medias.length) { L.push("🎬 *Médias*"); j.medias.forEach(m => L.push("• " + (m.titre ? m.titre + " : " : "") + m.url)); L.push(""); }
  L.push("👉 Fiche complète : " + location.origin + location.pathname.replace(/[^/]*$/, "") + "jeu.html?id=" + j.id);
  return L.join("\n");
}

/* Image PNG de la fiche, dessinée directement (sans outil externe, marche hors ligne) */
const COULEURS_CAT = { "brise-glace": "#5ccfff", "sportif": "#ff5b5b", "grand-jeu": "#33c26b", "calme": "#8fb3ff", "expression": "#ff6fb1",
  "deduction": "#a77bff", "musique": "#ff9a3c", "cooperation": "#a6e05a", "jeu-tele": "#ffd02b", "enquete": "#c08bff", "nature": "#7cc96b", "creatif": "#ff8fa3", "pjpc": "#f9a8d4", "contes": "#e0b46b", "societe": "#4fd1c5" };

async function dessinerFiche(j) {
  try { await document.fonts.ready; } catch (e) { }
  const W = 1080, M = 64, LARG = W - 2 * M;
  const coul = COULEURS_CAT[j.categorie] || "#ffd02b";
  const cat = CATEGORIES[j.categorie] || { nom: j.categorie, emoji: "🎲" };
  const F = (taille, gras, titre) => `${gras ? "700" : "400"} ${taille}px ${titre ? '"Fredoka", ' : ""}"Nunito", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  const ops = []; let y = 0;
  const mesure = document.createElement("canvas").getContext("2d");

  // Découpe un texte en lignes (avec « Mot : » en gras si présent)
  function lignes(texte, taille, largeur, grasDebut) {
    let morceaux = [{ t: texte, g: false }];
    const i = texte.indexOf(" : ");
    if (grasDebut && i > 0 && i < 60) morceaux = [{ t: texte.slice(0, i), g: true }, { t: " : " + texte.slice(i + 3), g: false }];
    const mots = [];
    morceaux.forEach(m => m.t.split(/(\s+)/).forEach(w => { if (w) mots.push({ t: w, g: m.g }); }));
    const res = []; let ligne = [], lx = 0;
    mots.forEach(w => {
      mesure.font = F(taille, w.g); const lw = mesure.measureText(w.t).width;
      if (lx + lw > largeur && ligne.length && w.t.trim()) { res.push(ligne); ligne = []; lx = 0; }
      if (!ligne.length && !w.t.trim()) return;
      ligne.push({ ...w, x: lx }); lx += lw;
    });
    if (ligne.length) res.push(ligne);
    return res;
  }
  function paragraphe(texte, x, taille, couleur, largeur, grasDebut, interligne = 1.42) {
    lignes(texte, taille, largeur, grasDebut).forEach(l => {
      y += taille * interligne;
      l.forEach(w => ops.push({ type: "txt", t: w.t, x: x + w.x, y, font: F(taille, w.g), c: couleur }));
    });
  }
  function titreSection(t) {
    y += 30;
    ops.push({ type: "txt", t, x: M, y: y + 34, font: F(34, true, true), c: "#2b2f3a" });
    y += 46;
    ops.push({ type: "rect", x: M, y, w: LARG, h: 5, c: coul, r: 3 });
    y += 6;
  }
  function liste(items, numerotee) {
    items.forEach((it, n) => {
      const debut = y + 10;
      paragraphe(it, M + 58, 27, "#2b2f3a", LARG - 58, true);
      if (numerotee) {
        ops.push({ type: "rect", x: M, y: debut + 6, w: 40, h: 40, c: "#3a4656", r: 6 });
        ops.push({ type: "txt", t: String(n + 1), x: M + 20, y: debut + 36, font: F(24, true), c: "#fff", align: "center" });
      } else {
        ops.push({ type: "rond", x: M + 18, y: debut + 26, r: 9, c: coul });
      }
      y += 10;
    });
  }

  // En-tête
  const yTitreDebut = 150;
  y = yTitreDebut;
  const lt = lignes(j.nom, 58, LARG - 150, false);
  const hautTete = Math.max(230, 110 + lt.length * 70);
  ops.push({ type: "rect", x: 0, y: 0, w: W, h: hautTete, c: coul });
  ops.push({ type: "rond", x: M + 56, y: 110, r: 56, c: "#ffffff" });
  ops.push({ type: "txt", t: cat.emoji, x: M + 56, y: 132, font: "60px sans-serif", c: "#000", align: "center" });
  ops.push({ type: "txt", t: cat.nom.toUpperCase(), x: M + 140, y: 84, font: F(26, true), c: "#2b2f3a" });
  y = 84;
  lt.forEach(l => { y += 70; l.forEach(w => ops.push({ type: "txt", t: w.t, x: M + 140 + w.x, y, font: F(58, true, true), c: "#2b2f3a" })); });
  y = hautTete + 10;

  paragraphe(j.but, M, 31, "#4a4f5c", LARG, false);
  y += 24;

  // Pastilles d'infos
  const infos = [
    (j.moment === "veillee" ? "🌙 " : "☀️ ") + MOMENTS[j.moment], (j.lieu === "exterieur" ? "🌳 " : "🏠 ") + LIEUX[j.lieu],
    "🎂 " + ageTxt(j.age), "👥 " + joueursTxt(j.joueurs), "⏱ " + dureeTxt(j.duree), ENERGIES[j.energie]];
  let px = M;
  infos.forEach(t => {
    mesure.font = F(25, true); const w = mesure.measureText(t).width + 36;
    if (px + w > W - M) { px = M; y += 62; }
    ops.push({ type: "rect", x: px, y, w, h: 50, c: "#f1ede0", r: 25, bord: "#2b2f3a" });
    ops.push({ type: "txt", t, x: px + 18, y: y + 34, font: F(25, true), c: "#2b2f3a" });
    px += w + 12;
  });
  y += 56;

  if (j.materiel && j.materiel.length) { titreSection("🎒 Matériel"); liste(j.materiel); }
  if (j.paroles) {
    titreSection("🎤 Paroles"); y += 8;
    j.paroles.forEach(l => { if (!l) { y += 18; return; } paragraphe(l, M + 24, 29, "#2b2f3a", LARG - 48, false, 1.38); });
    y += 10;
  }
  titreSection(j.type === "chant" ? "🙌 Comment l'animer" : "📋 Déroulement"); liste(j.deroulement, true);
  (j.sections || []).forEach(s => { titreSection(s.titre); if (s.texte) paragraphe(s.texte, M, 27, "#2b2f3a", LARG); if (s.items) liste(s.items); });
  if (j.faq && j.faq.length) { titreSection("❓ Et si… ?"); liste(j.faq.map(([q, r]) => q + " " + r)); }
  if (j.variantes && j.variantes.length) { titreSection("🔀 Variantes"); liste(j.variantes); }
  if (j.conseils && j.conseils.length) { titreSection("💡 Conseils d'anim'"); liste(j.conseils); }
  if (j.securite) {
    titreSection("🛟 Sécurité");
    const d = y + 14; const avant = ops.length;
    y += 14; paragraphe("⚠️ " + j.securite, M + 24, 27, "#2b2f3a", LARG - 48);
    ops.splice(avant, 0, { type: "rect", x: M, y: d, w: LARG, h: y - d + 22, c: "#fff3c4", r: 14, bord: "#ff8c2b" });
    y += 22;
  }
  y += 40;
  ops.push({ type: "rect", x: M, y, w: LARG, h: 2, c: "#dddddd" });
  y += 46;
  ops.push({ type: "txt", t: "AniGame · la banque de jeux des animateurs/ices · jk-asfc.github.io/anigame", x: W / 2, y, font: F(22, false), c: "#888888", align: "center" });
  const H = Math.ceil(y + 40);

  // Rendu
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";
  ops.forEach(o => {
    if (o.type === "rect") {
      ctx.fillStyle = o.c; ctx.beginPath();
      if (ctx.roundRect && o.r) ctx.roundRect(o.x, o.y, o.w, o.h, o.r); else ctx.rect(o.x, o.y, o.w, o.h);
      ctx.fill(); if (o.bord) { ctx.lineWidth = 3; ctx.strokeStyle = o.bord; ctx.stroke(); }
    } else if (o.type === "rond") {
      ctx.fillStyle = o.c; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.font = o.font; ctx.fillStyle = o.c; ctx.textAlign = o.align || "left"; ctx.fillText(o.t, o.x, o.y);
    }
  });
  return canvas;
}

async function imageFiche(j) {
  const canvas = await dessinerFiche(j);
  const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
  const nom = "AniGame - " + j.nom.replace(/[^\p{L}\p{N} _-]/gu, "").trim() + ".png";
  const fichier = new File([blob], nom, { type: "image/png" });
  const url = URL.createObjectURL(blob);

  // Aperçu : le partage se fait au clic (le navigateur l'exige)
  const fond = document.createElement("div");
  fond.className = "apercu-image";
  fond.innerHTML = `
    <div class="apercu-boite">
      <img src="${url}" alt="Aperçu de la fiche ${esc(j.nom)}">
      <div class="row">
        ${navigator.canShare && navigator.canShare({ files: [fichier] }) ? `<button class="btn whatsapp" type="button" data-a="partager">📤 Partager l'image</button>` : ""}
        <a class="btn secondary" href="${url}" download="${esc(nom)}">⬇️ Télécharger</a>
        <button class="btn secondary" type="button" data-a="fermer">✖ Fermer</button>
      </div>
    </div>`;
  document.body.appendChild(fond);
  const fermer = () => { fond.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); };
  fond.addEventListener("click", async e => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (e.target === fond || a === "fermer") return fermer();
    if (a === "partager") {
      try { await navigator.share({ files: [fichier], title: j.nom }); } catch (err) { /* partage annulé */ }
    }
  });
}

/* ---------- Fiche d'un jeu ---------- */
async function initFiche() {
  const id = new URLSearchParams(location.search).get("id");
  let j = (window.JEUX || []).find(x => x.id === id) || null;
  if (window.DB) { try { const b = await DB.jeu(id); if (b) j = fusionnerJeux(j ? [j] : [], [b], true)[0]; } catch (e) { } }
  const el = document.getElementById("fiche");
  if (j && j.supprime) {
    const p = window.Auth ? await Auth.init() : null;
    el.innerHTML = `<p class="empty" style="color:var(--ink)">🗑️ Cette fiche a été supprimée.</p>
      <div class="actions">${p && Auth.estAdmin() ? `<button class="btn" id="restaurer">♻️ Restaurer la fiche</button>` : ""}<a class="btn secondary" href="index.html">← Tous les jeux</a></div>`;
    const r = document.getElementById("restaurer");
    if (r) r.onclick = async () => { await Auth.restaurerJeu(j.id); location.reload(); };
    return;
  }
  if (!j) { el.innerHTML = `<p class="empty">Jeu introuvable. <a href="index.html">Retour à la banque</a></p>`; return; }
  document.title = j.nom + " – AniGame";
  el.dataset.cat = j.categorie;
  el.innerHTML = ficheHTML(j) + `
    <div class="actions">
      <a class="btn secondary" href="index.html">← Tous les jeux</a>
      ${j.jouer ? `<a class="btn" href="${esc(j.jouer.url)}">${esc(j.jouer.nom)}</a>` : ""}
      ${j.id === "burger-quiz" ? `<a class="btn" href="en-ligne/burger-quiz/">🍔 Jouer en ligne</a>` : ""}
      <button class="btn" id="btnImprimer" type="button">🖨️ Imprimer / PDF</button>
      <a class="btn whatsapp" id="btnWA" target="_blank" rel="noopener">💬 Envoyer sur WhatsApp</a>
      <button class="btn secondary" id="btnImage" type="button">🖼️ Image de la fiche</button>
      <button class="btn secondary" id="btnColo" type="button">🏕️ Dans mon planning</button>
    </div>`;
  if (window.fichePlus) fichePlus(j, el);
  document.getElementById("btnColo").onclick = e => {
    // ajoute le jeu à la liste d'activités du planning de « Ma colo » (gardé sur l'appareil)
    try {
      const cle = "anigame:colo:plan", plan = JSON.parse(localStorage.getItem(cle) || "null") || { days: 7, start: "", lib: [], cells: {} };
      const cat = { sportif: "sport", "grand-jeu": "grand", calme: "calme", expression: "expression", nature: "nature", creatif: "manuel", contes: "veillee", musique: "expression" }[j.categorie] || (j.moment === "veillee" ? "veillee" : "jeu");
      if (!plan.lib.some(a => a.n === j.nom.slice(0, 40))) plan.lib.push({ id: Date.now().toString(36), n: j.nom.slice(0, 40), c: cat });
      localStorage.setItem(cle, JSON.stringify(plan));
      const l = document.createElement("a"); l.className = "btn"; l.href = "colo/#planning"; l.textContent = "✅ Ajouté : ouvrir le planning"; e.target.replaceWith(l);
    } catch (x) { e.target.textContent = "Stockage bloqué sur cet appareil"; }
  };
  document.getElementById("btnImprimer").onclick = () => window.print();
  if (window.Auth) Auth.init().then(p => {
    if (!p || !Auth.estEditeur()) return;
    const zone = el.querySelector(".actions");
    const b = document.createElement("a"); b.className = "btn"; b.style.setProperty("--b", "#9a63ff"); b.href = "editeur.html?id=" + encodeURIComponent(j.id); b.textContent = "✏️ Modifier la fiche";
    zone.prepend(b);
    if (Auth.estAdmin()) {
      const s = document.createElement("button"); s.className = "btn"; s.type = "button"; s.textContent = "🗑️ Supprimer";
      s.onclick = async () => {
        if (!confirm("Supprimer la fiche « " + j.nom + " » ? Elle pourra être restaurée depuis l'espace admin.")) return;
        try { await Auth.supprimerJeu(j); location.href = "index.html"; } catch (e) { alert(e.message); }
      };
      zone.appendChild(s);
    }
  });
  const textePartage = texteWhatsApp(j);
  document.getElementById("btnWA").href = "https://wa.me/?text=" + encodeURIComponent(textePartage);
  const bi = document.getElementById("btnImage");
  bi.onclick = async () => {
    bi.disabled = true; const t = bi.textContent; bi.textContent = "Création de l'image…";
    try { await imageFiche(j); } catch (e) { alert("Impossible de créer l'image sur cet appareil. Utilise « Imprimer / PDF » à la place."); }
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

/* Éditeur de fiche (éditeurs/ices et admins) */
const $e = id => document.getElementById(id);
const lignes = v => v.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const versTexte = a => (a || []).join("\n");

async function initEditeur() {
  const z = $e("editeur");
  const p = await Auth.init().catch(() => null);
  if (!p || !Auth.estEditeur()) {
    z.innerHTML = `<section class="panel"><h2>🔒 Réservé aux éditeurs/ices</h2><p>Pour modifier les fiches, il faut un compte validé.</p>
      <div class="row"><a class="btn" href="compte.html">👤 Se connecter ou demander un compte</a></div></section>`;
    return;
  }
  const id = new URLSearchParams(location.search).get("id");
  let j = null;
  if (id) {
    j = (window.JEUX || []).find(x => x.id === id) || null;
    try { const b = await DB.jeu(id); if (b) j = fusionnerJeux(j ? [j] : [], [b], true)[0]; } catch (e) { }
    if (!j) { z.innerHTML = `<p class="empty">Fiche introuvable.</p>`; return; }
  }
  j = j || { id: "", nom: "", categorie: "brise-glace", moment: "activite", lieu: "les-deux", age: [6, 12], joueurs: [6, 30], duree: 20, energie: "moyen",
    materiel: [], but: "", deroulement: [], variantes: [], conseils: [], securite: "", type: "jeu", sections: [], paroles: [] };
  document.title = (id ? "Modifier : " + j.nom : "Nouvelle fiche") + " – AniGame";
  const opt = (obj, val) => Object.entries(obj).map(([k, v]) => `<option value="${k}" ${k === val ? "selected" : ""}>${typeof v === "string" ? v : v.emoji + " " + v.nom}</option>`).join("");

  z.innerHTML = `
    <form class="panel" id="f" style="display:grid;gap:.9rem">
      <h2>${id ? "✏️ Modifier la fiche" : "➕ Nouvelle fiche"}</h2>
      <label>Nom du jeu<input type="text" id="nom" required value="${esc(j.nom)}"></label>
      <div class="row">
        <label>Catégorie<select id="categorie">${opt(CATEGORIES, j.categorie)}</select></label>
        <label id="zFamille">Famille<select id="famille">${(window.FAMILLES_SOCIETE || []).map(f => `<option value="${f.cle}" ${f.cle === j.famille ? "selected" : ""}>${f.emoji} ${f.nom}</option>`).join("")}</select></label>
        <label>Type<select id="type"><option value="jeu" ${j.type !== "chant" ? "selected" : ""}>Jeu</option><option value="chant" ${j.type === "chant" ? "selected" : ""}>🎤 Chant</option></select></label>
        <label>Moment<select id="moment">${opt(MOMENTS, j.moment)}</select></label>
        <label>Lieu<select id="lieu">${opt(LIEUX, j.lieu)}</select></label>
        <label>Énergie<select id="energie">${opt(ENERGIES, j.energie)}</select></label>
      </div>
      <div class="row">
        <label>Âge min<input type="number" id="ageMin" min="1" max="25" value="${j.age[0]}"></label>
        <label>Âge max<input type="number" id="ageMax" min="1" max="25" value="${j.age[1]}"></label>
        <label>Joueurs min<input type="number" id="jMin" min="1" value="${j.joueurs[0]}"></label>
        <label>Joueurs max<input type="number" id="jMax" min="1" value="${j.joueurs[1]}"></label>
        <label>Durée (min, 0 = tout le séjour)<input type="number" id="duree" min="0" value="${j.duree}"></label>
      </div>
      <label>But du jeu (une phrase)<input type="text" id="but" required value="${esc(j.but)}"></label>
      <label>Matériel <span class="count">(un par ligne)</span><textarea id="materiel">${esc(versTexte(j.materiel))}</textarea></label>
      <label>Déroulement <span class="count">(une étape par ligne)</span><textarea id="deroulement" required style="min-height:200px">${esc(versTexte(j.deroulement))}</textarea></label>
      <label id="zParoles">Paroles <span class="count">(une ligne par vers, ligne vide entre deux couplets ; uniquement des chants libres de droits)</span><textarea id="paroles" style="min-height:200px">${esc((j.paroles || []).join("\n"))}</textarea></label>
      <div><b>Sections détaillées</b> <span class="count">(rôles, script, exemples… « Mot : explication » met le mot en gras)</span>
        <div id="sections" style="display:grid;gap:.7rem;margin-top:.5rem"></div>
        <button class="btn secondary" type="button" id="ajSection" style="margin-top:.6rem">➕ Ajouter une section</button></div>
      <label>Variantes <span class="count">(une par ligne)</span><textarea id="variantes">${esc(versTexte(j.variantes))}</textarea></label>
      <label>Conseils d'anim' <span class="count">(un par ligne)</span><textarea id="conseils">${esc(versTexte(j.conseils))}</textarea></label>
      <label>Sécurité<textarea id="securite" style="min-height:70px">${esc(j.securite || "")}</textarea></label>
      <label>Source <span class="count">(d'où vient l'idée, facultatif)</span><input type="text" id="source" value="${esc(j.source || "")}"></label>
      <div class="row"><button class="btn big" type="submit">💾 Enregistrer</button><a class="btn secondary" href="${id ? "jeu.html?id=" + encodeURIComponent(id) : "index.html"}">Annuler</a></div>
      <p class="count" id="err" style="color:var(--rouge)"></p>
    </form>`;

  const zs = $e("sections");
  const ajouter = (s = { titre: "", items: [] }) => {
    const d = document.createElement("div"); d.className = "section-edit";
    d.innerHTML = `<div class="row"><input type="text" class="sTitre" placeholder="Titre (ex. 🃏 Les rôles)" value="${esc(s.titre)}" style="flex:1">
      <button class="btn secondary" type="button" title="Retirer">✖</button></div>
      <textarea class="sItems" placeholder="Une ligne par élément">${esc(versTexte(s.items || (s.texte ? [s.texte] : [])))}</textarea>`;
    d.querySelector("button").onclick = () => d.remove();
    zs.appendChild(d);
  };
  (j.sections || []).forEach(ajouter);
  $e("ajSection").onclick = () => ajouter();
  const majType = () => $e("zParoles").style.display = $e("type").value === "chant" || $e("paroles").value.trim() ? "" : "none";
  $e("type").onchange = majType; majType();
  const majFam = () => $e("zFamille").style.display = $e("categorie").value === "societe" ? "" : "none";
  $e("categorie").onchange = majFam; majFam();

  $e("f").onsubmit = async e => {
    e.preventDefault(); $e("err").textContent = "";
    const slug = s => sansAccent(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
    const nouveau = {
      id: id || slug($e("nom").value),
      nom: $e("nom").value.trim(), categorie: $e("categorie").value, famille: $e("categorie").value === "societe" ? $e("famille").value : null, type: $e("type").value, moment: $e("moment").value, lieu: $e("lieu").value,
      energie: $e("energie").value, age: [+$e("ageMin").value, +$e("ageMax").value], joueurs: [+$e("jMin").value, +$e("jMax").value], duree: +$e("duree").value,
      but: $e("but").value.trim(), materiel: lignes($e("materiel").value), deroulement: lignes($e("deroulement").value),
      variantes: lignes($e("variantes").value), conseils: lignes($e("conseils").value), securite: $e("securite").value.trim(), source: $e("source").value.trim(),
      paroles: $e("paroles").value.trim() ? $e("paroles").value.replace(/\s+$/, "").split(/\r?\n/).map(s => s.trim()) : [],
      sections: [...zs.querySelectorAll(".section-edit")].map(d => ({ titre: d.querySelector(".sTitre").value.trim(), items: lignes(d.querySelector(".sItems").value) })).filter(s => s.titre && s.items.length)
    };
    if (nouveau.id.length < 2) return $e("err").textContent = "Donne un nom au jeu.";
    if (nouveau.age[0] > nouveau.age[1] || nouveau.joueurs[0] > nouveau.joueurs[1]) return $e("err").textContent = "Vérifie les âges et le nombre de joueurs (min ≤ max).";
    if (!id && (window.JEUX || []).some(x => x.id === nouveau.id)) nouveau.id += "-" + Math.random().toString(36).slice(2, 5);
    const b = e.target.querySelector("[type=submit]"); b.disabled = true; b.textContent = "Enregistrement…";
    try { await Auth.sauverJeu(nouveau); location.href = "jeu.html?id=" + encodeURIComponent(nouveau.id); }
    catch (er) { $e("err").textContent = er.message; b.disabled = false; b.textContent = "💾 Enregistrer"; }
  };
}
initEditeur();

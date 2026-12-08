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
        <label>Type<select id="type"><option value="jeu" ${!["chant", "conte"].includes(j.type) ? "selected" : ""}>Jeu</option><option value="chant" ${j.type === "chant" ? "selected" : ""}>🎤 Chant</option><option value="conte" ${j.type === "conte" ? "selected" : ""}>📖 Conte</option></select></label>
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
      <div class="zone-medias"><b>🎬 Images, sons et vidéos</b> <span class="count">(photos du terrain, musique du jeu, vidéo d'explication… 50 Mo maximum par fichier)</span>
        <div id="listeMedias" class="liste-medias"></div>
        <div class="row" style="flex-wrap:wrap;gap:.5rem;margin-top:.5rem">
          <label class="btn secondary" style="cursor:pointer">📷 Ajouter des fichiers<input type="file" id="fichiers" accept="image/*,audio/*,video/*" multiple hidden></label>
        </div>
        <div class="row" style="gap:.5rem;margin-top:.5rem"><input type="url" id="lienYt" placeholder="Coller un lien YouTube (https://youtu.be/…)" style="flex:1;min-width:0"><button class="btn secondary" type="button" id="ajYt">▶️ Ajouter</button></div>
        <p class="count" id="etatMedias"></p>
      </div>
      <label>Schéma du terrain <span class="count">(facultatif)</span><select id="schema"><option value="">Automatique / aucun</option>${(window.SCHEMAS_TYPES || []).map(s => `<option value="${s}" ${j.schema === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      <label>Variantes <span class="count">(une par ligne)</span><textarea id="variantes">${esc(versTexte(j.variantes))}</textarea></label>
      <label>Conseils d'anim' <span class="count">(un par ligne)</span><textarea id="conseils">${esc(versTexte(j.conseils))}</textarea></label>
      <label>Sécurité<textarea id="securite" style="min-height:70px">${esc(j.securite || "")}</textarea></label>
      <label>Lien vers la règle officielle <span class="count">(PDF de l'éditeur ou d'une fédération, facultatif)</span><input type="url" id="regleUrl" placeholder="https://…" value="${esc((j.regle && j.regle.url) || "")}"></label>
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

  // Médias
  let medias = (j.medias || []).slice(); const aSupprimer = [];
  const ico = { image: "🖼️", audio: "🎧", video: "🎞️", youtube: "▶️" };
  const majMedias = () => {
    $e("listeMedias").innerHTML = medias.length ? medias.map((m, i) => `<div class="media-edit">
      ${m.type === "image" ? `<img src="${esc(m.url)}" alt="">` : `<span class="media-ico">${ico[m.type] || "📎"}</span>`}
      <input type="text" value="${esc(m.titre || "")}" placeholder="Légende (facultatif)" data-t="${i}">
      <button type="button" class="btn secondary" data-h="${i}" title="Monter">⬆️</button><button type="button" class="btn secondary" data-x="${i}" title="Retirer">🗑️</button></div>`).join("") : `<p class="count">Aucun média pour l'instant.</p>`;
    $e("listeMedias").querySelectorAll("[data-t]").forEach(x => x.oninput = () => medias[+x.dataset.t].titre = x.value);
    $e("listeMedias").querySelectorAll("[data-x]").forEach(x => x.onclick = () => { const m = medias.splice(+x.dataset.x, 1)[0]; if (m.chemin) aSupprimer.push(m.chemin); majMedias(); });
    $e("listeMedias").querySelectorAll("[data-h]").forEach(x => x.onclick = () => { const i = +x.dataset.h; if (i) { [medias[i - 1], medias[i]] = [medias[i], medias[i - 1]]; majMedias(); } });
  };
  majMedias();
  const idJeu = () => id || sansAccent($e("nom").value || "nouveau").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "nouveau";
  $e("fichiers").onchange = async ev => {
    const fs = [...ev.target.files]; ev.target.value = "";
    for (const [k, f] of fs.entries()) {
      $e("etatMedias").textContent = `⏳ Envoi ${k + 1}/${fs.length} : ${f.name}…`;
      try { medias.push(await Auth.envoyerMedia(f, idJeu())); majMedias(); }
      catch (er) { $e("etatMedias").textContent = "⚠️ " + f.name + " : " + er.message; return; }
    }
    $e("etatMedias").textContent = "✅ Envoyé ! Pense à enregistrer la fiche.";
  };
  $e("ajYt").onclick = () => {
    const u = $e("lienYt").value.trim();
    if (!idYoutube(u)) return $e("etatMedias").textContent = "⚠️ Ce lien n'est pas un lien YouTube valide.";
    medias.push({ type: "youtube", url: u, titre: "" }); $e("lienYt").value = ""; $e("etatMedias").textContent = "✅ Vidéo ajoutée. Pense à enregistrer la fiche."; majMedias();
  };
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
      medias, schema: $e("schema").value || null,
      regle: $e("regleUrl").value.trim() ? { url: $e("regleUrl").value.trim(), source: (j.regle && j.regle.url === $e("regleUrl").value.trim() && j.regle.source) || "Règle officielle" } : null,
      sections: [...zs.querySelectorAll(".section-edit")].map(d => ({ titre: d.querySelector(".sTitre").value.trim(), items: lignes(d.querySelector(".sItems").value) })).filter(s => s.titre && s.items.length)
    };
    if (nouveau.id.length < 2) return $e("err").textContent = "Donne un nom au jeu.";
    if (nouveau.age[0] > nouveau.age[1] || nouveau.joueurs[0] > nouveau.joueurs[1]) return $e("err").textContent = "Vérifie les âges et le nombre de joueurs (min ≤ max).";
    if (!id && (window.JEUX || []).some(x => x.id === nouveau.id)) nouveau.id += "-" + Math.random().toString(36).slice(2, 5);
    const b = e.target.querySelector("[type=submit]"); b.disabled = true; b.textContent = "Enregistrement…";
    try { await Auth.sauverJeu(nouveau); await Auth.supprimerMedias(aSupprimer).catch(() => { }); location.href = "jeu.html?id=" + encodeURIComponent(nouveau.id); }
    catch (er) { $e("err").textContent = er.message; b.disabled = false; b.textContent = "💾 Enregistrer"; }
  };
}
initEditeur();

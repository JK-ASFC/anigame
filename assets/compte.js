/* Page Compte : connexion, demande de compte, espace éditeur/ice et admin */
const $c = id => document.getElementById(id);
const ROLES = { en_attente: "⏳ En attente de validation", editeur: "✏️ Éditeur/ice", admin: "👑 Admin" };

async function afficher() {
  const z = $c("compte");
  z.innerHTML = `<p class="count" style="color:var(--craie-dim)">Chargement…</p>`;
  let p = null;
  try { p = await Auth.init(); } catch (e) { z.innerHTML = `<div class="panel"><p>😕 Connexion impossible (pas de réseau ?).</p></div>`; return; }
  if (!p) return accueilVisiteur(z);
  z.innerHTML = `
    <section class="panel">
      <h2>👋 Bonjour ${esc(p.prenom)}</h2>
      <p><b>Statut :</b> ${ROLES[p.role] || p.role}<br><span class="count">${esc(p.email)}</span></p>
      ${p.role === "en_attente" ? `<p>Ta demande a bien été reçue. Un·e admin doit la valider pour que tu puisses modifier les fiches. En attendant, tu peux utiliser tout le site et <a href="contribuer.html">proposer des jeux</a>.</p>` : ""}
      ${Auth.estEditeur() ? `<p>Tu peux modifier n'importe quelle fiche : ouvre un jeu et appuie sur <b>✏️ Modifier la fiche</b>.</p>
        <div class="row"><a class="btn" href="editeur.html">➕ Créer une nouvelle fiche</a></div>` : ""}
      <details style="margin-top:1rem"><summary>🔑 Changer mon mot de passe</summary>
        <div class="row" style="margin-top:.6rem"><input type="password" id="nouveauMdp" placeholder="Nouveau mot de passe (8 caractères min.)" autocomplete="new-password" style="flex:1">
        <button class="btn secondary" id="majMdp" type="button">Enregistrer</button></div></details>
      <div class="row" style="margin-top:1rem"><button class="btn secondary" id="deco" type="button">🚪 Se déconnecter</button></div>
    </section>
    <div id="admin"></div>`;
  $c("deco").onclick = async () => { await Auth.deconnexion(); afficher(); };
  $c("majMdp").onclick = async () => {
    const m = $c("nouveauMdp").value; if (m.length < 8) return alert("8 caractères minimum.");
    try { await Auth.changerMotDePasse(m); alert("Mot de passe modifié ✅"); $c("nouveauMdp").value = ""; } catch (e) { alert(e.message); }
  };
  if (Auth.estAdmin()) espaceAdmin($c("admin"));
}

function accueilVisiteur(z) {
  z.innerHTML = `
    <section class="panel">
      <h2>🔐 Se connecter</h2>
      <form id="fConnexion" style="display:grid;gap:.7rem">
        <label>E-mail<input type="email" id="cEmail" required autocomplete="email"></label>
        <label>Mot de passe<input type="password" id="cMdp" required autocomplete="current-password"></label>
        <div class="row"><button class="btn" type="submit">Se connecter</button></div>
        <p class="count" id="cErr" style="color:var(--rouge)"></p>
      </form>
    </section>
    <section class="panel">
      <h2>🙋 Demander un compte</h2>
      <p>Tout le monde peut consulter le site. Pour <b>modifier les fiches</b>, il faut un compte validé par un·e admin.</p>
      <form id="fDemande" style="display:grid;gap:.7rem">
        <label>Prénom<input type="text" id="dPrenom" required maxlength="40" autocomplete="given-name"></label>
        <label>E-mail<input type="email" id="dEmail" required autocomplete="email"></label>
        <label>Mot de passe (8 caractères minimum)<input type="password" id="dMdp" required minlength="8" autocomplete="new-password"></label>
        <label>Pourquoi veux-tu un compte ? (facultatif)<textarea id="dMsg" maxlength="500" style="min-height:80px" placeholder="Ex. : animatrice à la colo de Saint-Lary, je voudrais compléter les fiches de veillée"></textarea></label>
        <div class="row"><button class="btn" type="submit">📨 Envoyer ma demande</button></div>
        <p class="count" id="dErr" style="color:var(--rouge)"></p>
      </form>
    </section>`;
  $c("fConnexion").onsubmit = async e => {
    e.preventDefault(); $c("cErr").textContent = "";
    try { await Auth.connexion($c("cEmail").value, $c("cMdp").value); afficher(); } catch (er) { $c("cErr").textContent = er.message; }
  };
  $c("fDemande").onsubmit = async e => {
    e.preventDefault(); $c("dErr").textContent = "";
    const b = e.target.querySelector("button"); b.disabled = true; b.textContent = "Envoi…";
    try {
      await Auth.demanderCompte({ prenom: $c("dPrenom").value, email: $c("dEmail").value, motdepasse: $c("dMdp").value, message: $c("dMsg").value });
      await Auth.connexion($c("dEmail").value, $c("dMdp").value);
      afficher();
    } catch (er) { $c("dErr").textContent = er.message; b.disabled = false; b.textContent = "📨 Envoyer ma demande"; }
  };
}

/* ───────── Espace admin ───────── */
async function espaceAdmin(z) {
  z.innerHTML = `
    <section class="panel"><h2>👑 Demandes de compte</h2><div id="aDemandes">Chargement…</div></section>
    <section class="panel"><h2>📮 Jeux proposés</h2><div id="aProps">Chargement…</div></section>
    <section class="panel"><h2>👥 Membres</h2><div id="aMembres">Chargement…</div></section>
    <section class="panel"><h2>🗑️ Fiches supprimées</h2><div id="aSuppr">Chargement…</div></section>
    <section class="panel"><h2>🕒 Dernières modifications</h2><div id="aModifs">Chargement…</div></section>`;
  const date = s => new Date(s).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const vide = t => `<p class="count">${t}</p>`;
  const action = async (fn, ok) => { try { await fn(); ok && ok(); } catch (e) { alert(e.message); } };

  // Comptes
  const comptes = await Auth.comptes().catch(() => []);
  const attente = comptes.filter(c => c.role === "en_attente"), membres = comptes.filter(c => c.role !== "en_attente");
  $c("aDemandes").innerHTML = attente.length ? attente.map(c => `
    <div class="ligne-admin"><div><b>${esc(c.prenom)}</b> · <span class="count">${esc(c.email)} · ${date(c.created_at)}</span>${c.message ? `<br><i>« ${esc(c.message)} »</i>` : ""}</div>
      <div class="row"><button class="btn" data-ok="${c.id}" type="button">✅ Accepter</button><button class="btn secondary" data-non="${c.id}" type="button">❌ Refuser</button></div></div>`).join("") : vide("Aucune demande en attente.");
  z.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => action(() => Auth.changerRole(b.dataset.ok, "editeur"), () => espaceAdmin(z)));
  z.querySelectorAll("[data-non]").forEach(b => b.onclick = () => confirm("Refuser et supprimer cette demande ?") && action(() => Auth.actionCompte("supprimer", b.dataset.non), () => espaceAdmin(z)));

  const moi = Auth.profil.id;
  $c("aMembres").innerHTML = membres.map(c => `
    <div class="ligne-admin"><div><b>${esc(c.prenom)}</b> · ${ROLES[c.role]}<br><span class="count">${esc(c.email)}</span></div>
      ${c.id === moi ? `<span class="count">(toi)</span>` : `<div class="row">
        <select data-role="${c.id}"><option value="editeur" ${c.role === "editeur" ? "selected" : ""}>✏️ Éditeur/ice</option><option value="admin" ${c.role === "admin" ? "selected" : ""}>👑 Admin</option><option value="en_attente">⏳ Retirer les droits</option></select>
        <button class="btn secondary" data-mdp="${c.id}" type="button">🔑</button><button class="btn secondary" data-del="${c.id}" type="button">🗑️</button></div>`}</div>`).join("") || vide("Aucun membre.");
  z.querySelectorAll("[data-role]").forEach(s => s.onchange = () => action(() => Auth.changerRole(s.dataset.role, s.value), () => espaceAdmin(z)));
  z.querySelectorAll("[data-mdp]").forEach(b => b.onclick = () => {
    const m = prompt("Nouveau mot de passe pour ce compte (8 caractères min.). Communique-le à la personne, elle pourra le changer ensuite :");
    if (m) action(() => Auth.actionCompte("mot-de-passe", b.dataset.mdp, m), () => alert("Mot de passe modifié ✅"));
  });
  z.querySelectorAll("[data-del]").forEach(b => b.onclick = () => confirm("Supprimer définitivement ce compte ?") && action(() => Auth.actionCompte("supprimer", b.dataset.del), () => espaceAdmin(z)));

  // Propositions
  const props = await Auth.propositions().catch(() => []);
  $c("aProps").innerHTML = props.length ? props.map(p => `
    <details class="ligne-admin" style="display:block"><summary><b>${esc(p.jeu.nom || "Sans nom")}</b> · <span class="count">${esc(p.auteur || "anonyme")} · ${date(p.created_at)}</span></summary>
      <p><b>But :</b> ${esc(p.jeu.but || "")}</p><ol>${(p.jeu.deroulement || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <div class="row"><button class="btn" data-pub="${p.id}" type="button">✅ Publier</button><button class="btn secondary" data-ref="${p.id}" type="button">❌ Refuser</button></div></details>`).join("") : vide("Aucune proposition en attente.");
  z.querySelectorAll("[data-pub]").forEach(b => b.onclick = () => action(() => Auth.publierProposition(b.dataset.pub), () => espaceAdmin(z)));
  z.querySelectorAll("[data-ref]").forEach(b => b.onclick = () => action(() => Auth.refuserProposition(b.dataset.ref), () => espaceAdmin(z)));

  // Fiches supprimées
  const sup = await Auth.fichesSupprimees().catch(() => []);
  $c("aSuppr").innerHTML = sup.length ? sup.map(s => `<div class="ligne-admin"><div><b>${esc(s.nom)}</b> · <span class="count">${date(s.updated_at)}</span></div><button class="btn" data-res="${esc(s.id)}" type="button">♻️ Restaurer</button></div>`).join("") : vide("Aucune fiche supprimée.");
  z.querySelectorAll("[data-res]").forEach(b => b.onclick = () => action(() => Auth.restaurerJeu(b.dataset.res), () => espaceAdmin(z)));

  const modifs = await Auth.dernieresModifs();
  $c("aModifs").innerHTML = modifs.length ? modifs.map(m => `<div class="ligne-admin"><div><a href="jeu.html?id=${encodeURIComponent(m.id)}">${esc(m.nom)}</a>${m.supprime ? " (supprimée)" : ""}</div><span class="count">${date(m.updated_at)}</span></div>`).join("") : vide("Aucune modification pour l'instant.");
}

afficher();

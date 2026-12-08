/* AniGame – liaison avec la base de données Supabase.
 * La clé ci-dessous est une clé « publishable » : elle est faite pour être publique.
 * Les règles de sécurité (RLS) de la base limitent ce qu'elle permet :
 *  - lire les jeux publiés,
 *  - envoyer une proposition de jeu (sans pouvoir relire celles des autres),
 *  - lire / enregistrer une salle de scores ou d'équipes uniquement si on connaît son code.
 */
const DB = window.DB = (() => {
  const URL = "https://jshqgbkbtneovvbxpofe.supabase.co";
  const KEY = "sb_publishable_Bis0LUhCOSne_MPWlo7V3A_uXcsAJax";
  const H = { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" };

  async function req(path, opts = {}) {
    const r = await fetch(URL + "/rest/v1/" + path, { ...opts, headers: { ...H, ...(opts.headers || {}) } });
    if (!r.ok) {
      let msg = "Erreur " + r.status;
      try { const j = await r.json(); msg = j.message || msg; } catch (e) { }
      throw new Error(msg);
    }
    return r.status === 204 ? null : r.json();
  }

  /* Format base → format du site */
  const versSite = j => ({
    id: j.id, nom: j.nom, categorie: j.categorie, moment: j.moment, lieu: j.lieu,
    age: [j.age_min, j.age_max], joueurs: [j.joueurs_min, j.joueurs_max], duree: j.duree, energie: j.energie,
    materiel: j.materiel || [], but: j.but, deroulement: j.deroulement || [], variantes: j.variantes || [],
    conseils: j.conseils || [], securite: j.securite || "",
    type: j.type || "jeu", famille: j.famille || undefined, sections: j.sections || undefined, paroles: j.paroles || undefined, source: j.source || undefined,
    medias: j.medias && j.medias.length ? j.medias : undefined, schema: j.schema || undefined, regle: j.regle_url ? { url: j.regle_url, source: j.regle_source || "" } : undefined,
    edite: !!j.edite, supprime: !!j.supprime || j.publie === false, updated_at: j.updated_at
  });

  /* Code de salle : 6 caractères faciles à dicter (sans 0/O, 1/I) */
  function nouveauCode() {
    const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const v = crypto.getRandomValues(new Uint32Array(6));
    return Array.from(v, x => a[x % a.length]).join("");
  }

  /* Temps réel (synchronisation entre téléphones / vidéoprojecteur) */
  let client = null;
  async function realtime() {
    if (client) return client;
    if (!window.supabase) {
      await new Promise((ok, ko) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
        s.onload = ok; s.onerror = ko; document.head.appendChild(s);
      });
    }
    client = window.supabase.createClient(URL, KEY, { auth: { persistSession: false } });
    return client;
  }

  return {
    /* Banque de jeux */
    async jeux() {
      const rows = await req("jeux?select=*&order=nom.asc");
      return rows.map(versSite);
    },
    async jeu(id) {
      const rows = await req("jeux?select=*&id=eq." + encodeURIComponent(id));
      return rows[0] ? versSite(rows[0]) : null;
    },
    /* Propositions */
    async proposer(jeu, auteur) {
      await req("propositions", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ jeu, auteur: auteur || null }) });
    },
    /* Salles partagées */
    nouveauCode,
    client: realtime,
    async lireSalle(code) { return req("rpc/lire_salle", { method: "POST", body: JSON.stringify({ p_code: code }) }); },
    async sauverSalle(code, type, data) { return req("rpc/sauver_salle", { method: "POST", body: JSON.stringify({ p_code: code, p_type: type, p_data: data }) }); },
    /* Écoute les changements d'une salle ; renvoie une fonction pour envoyer les siens */
    async ecouter(code, quandChange, quandStatut) {
      try {
        const c = await realtime();
        const ch = c.channel("salle-" + code, { config: { broadcast: { self: false } } });
        ch.on("broadcast", { event: "maj" }, m => quandChange(m.payload));
        ch.subscribe(s => quandStatut && quandStatut(s === "SUBSCRIBED" ? "live" : s === "CHANNEL_ERROR" || s === "TIMED_OUT" ? "off" : "…"));
        return data => ch.send({ type: "broadcast", event: "maj", payload: data });
      } catch (e) {
        quandStatut && quandStatut("off");
        return () => { };
      }
    }
  };
})();

/* Outil commun pour les pages « salle » (scores, équipes) */
async function brancherSalle({ type, lire, appliquer, zone }) {
  const params = new URLSearchParams(location.search);
  let code = (params.get("salle") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) {
    code = stockLire("salle-" + type, "") || DB.nouveauCode();
    params.set("salle", code); history.replaceState(null, "", "?" + params);
  }
  stockEcrire("salle-" + type, code);
  const lien = location.origin + location.pathname + "?salle=" + code;

  zone.innerHTML = `
    <div class="salle">
      <div><b>Salle</b> <span class="code-salle">${code}</span> <span class="etat" id="etat">connexion…</span></div>
      <div class="row">
        <button class="btn secondary" type="button" id="partager">🔗 Partager</button>
        <button class="btn secondary" type="button" id="rejoindre">🚪 Rejoindre une salle</button>
        <button class="btn secondary" type="button" id="nouvelle">✨ Nouvelle salle</button>
      </div>
      <p class="aide">Ouvre ce code sur un autre téléphone ou sur le vidéoprojecteur : tout se met à jour en direct.</p>
    </div>`;
  const etat = document.getElementById("etat");
  const statut = s => { etat.textContent = s === "live" ? "🟢 en direct" : s === "off" ? "🟠 hors ligne" : s === "save" ? "💾 enregistré" : "connexion…"; };

  document.getElementById("partager").onclick = async () => {
    try { if (navigator.share) await navigator.share({ title: "AniGame – salle " + code, url: lien }); else { await navigator.clipboard.writeText(lien); alert("Lien copié :\n" + lien); } }
    catch (e) { prompt("Copie ce lien :", lien); }
  };
  document.getElementById("rejoindre").onclick = () => {
    const c = (prompt("Code de la salle (6 caractères) :") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (c.length === 6) location.search = "?salle=" + c;
  };
  document.getElementById("nouvelle").onclick = () => {
    if (confirm("Créer une nouvelle salle vide ?")) { stockEcrire("salle-" + type, ""); location.search = "?salle=" + DB.nouveauCode(); }
  };

  // Chargement initial depuis la base
  try {
    const s = await DB.lireSalle(code);
    if (s && s.data && s.type === type) appliquer(s.data);
    else await DB.sauverSalle(code, type, lire());
    statut("…");
  } catch (e) { statut("off"); }

  const envoyerLive = await DB.ecouter(code, data => appliquer(data), statut);

  // Sauvegarde (regroupée) + diffusion en direct
  let t = null;
  return function sauver() {
    const data = lire();
    envoyerLive(data);
    clearTimeout(t);
    t = setTimeout(async () => {
      try { await DB.sauverSalle(code, type, data); statut("save"); setTimeout(() => statut("live"), 1200); }
      catch (e) { statut("off"); }
    }, 400);
  };
}

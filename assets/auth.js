/* AniGame – comptes (Supabase Auth) et écriture des fiches.
 * Rôles : en_attente (compte demandé), editeur (modifie et crée des fiches), admin (tout, y compris supprimer et valider les comptes).
 * Les droits sont vérifiés par la base elle-même (règles RLS) : ce fichier ne fait qu'afficher les bons boutons.
 */
const Auth = window.Auth = (() => {
  const URL = "https://jshqgbkbtneovvbxpofe.supabase.co";
  const KEY = "sb_publishable_Bis0LUhCOSne_MPWlo7V3A_uXcsAJax";
  let client = null, profil = null, pret = null;

  async function charger() {
    if (client) return client;
    if (!window.supabase) {
      await new Promise((ok, ko) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
        s.onload = ok; s.onerror = ko; document.head.appendChild(s);
      });
    }
    client = window.supabase.createClient(URL, KEY, { auth: { persistSession: true, storageKey: "anigame-auth", autoRefreshToken: true } });
    return client;
  }

  async function lireProfil() {
    const c = await charger();
    const { data: s } = await c.auth.getSession();
    if (!s.session) { profil = null; return null; }
    const { data } = await c.from("profils").select("id, prenom, email, role").eq("id", s.session.user.id).maybeSingle();
    profil = data || { id: s.session.user.id, prenom: s.session.user.email, email: s.session.user.email, role: "en_attente" };
    return profil;
  }

  /* Appelée une fois par page : renvoie le profil (ou null) */
  function init() { if (!pret) pret = lireProfil().catch(() => null); return pret; }

  const erreur = e => { throw new Error(e?.message || String(e)); };
  const versBase = j => ({
    id: j.id, nom: j.nom, categorie: j.categorie, moment: j.moment, lieu: j.lieu,
    age_min: j.age[0], age_max: j.age[1], joueurs_min: j.joueurs[0], joueurs_max: j.joueurs[1], duree: j.duree || 0, energie: j.energie,
    materiel: j.materiel || [], but: j.but, deroulement: j.deroulement || [], variantes: j.variantes || [], conseils: j.conseils || [],
    securite: j.securite || "", type: j.type || "jeu", famille: j.famille || null, sections: j.sections && j.sections.length ? j.sections : null,
    paroles: j.paroles && j.paroles.length ? j.paroles : null, source: j.source || null, medias: j.medias || [], schema: j.schema || null, regle_url: j.regle && j.regle.url || null, regle_source: j.regle && j.regle.source || null, edite: true, supprime: false, publie: true
  });

  /* Images : redimensionnées (1600 px max) et compressées avant l'envoi pour économiser la place */
  async function compresser(f) {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 400 * 1024) return f;
    try {
      const img = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const b = await new Promise(r => c.toBlob(r, "image/jpeg", .82));
      return b && b.size < f.size ? new File([b], f.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : f;
    } catch (e) { return f; }
  }
  const nomFichier = s => (s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "") || "media").slice(-60);

  return {
    init,
    MAX_MEDIA: 50 * 1024 * 1024,
    async envoyerMedia(f, jeuId) {
      const fichier = await compresser(f);
      if (fichier.size > 50 * 1024 * 1024) throw new Error("Fichier trop lourd (50 Mo maximum). Pour une vidéo, mets-la plutôt sur YouTube et colle le lien.");
      const chemin = `${jeuId}/${Date.now()}-${nomFichier(fichier.name)}`;
      const c = await charger(); const { error } = await c.storage.from("medias").upload(chemin, fichier, { contentType: fichier.type, upsert: false });
      if (error) erreur(error);
      const type = fichier.type.startsWith("image/") ? "image" : fichier.type.startsWith("audio/") ? "audio" : "video";
      return { type, url: c.storage.from("medias").getPublicUrl(chemin).data.publicUrl, chemin, titre: f.name.replace(/\.\w+$/, "") };
    },
    async supprimerMedias(chemins) { if (chemins.length) await (await charger()).storage.from("medias").remove(chemins); },
    get profil() { return profil; },
    estEditeur: () => !!profil && (profil.role === "editeur" || profil.role === "admin"),
    estAdmin: () => !!profil && profil.role === "admin",

    async connexion(email, motdepasse) {
      const c = await charger();
      const { error } = await c.auth.signInWithPassword({ email: email.trim().toLowerCase(), password: motdepasse });
      if (error) throw new Error(/invalid/i.test(error.message) ? "E-mail ou mot de passe incorrect" : error.message);
      pret = null; return init();
    },
    async deconnexion() { const c = await charger(); await c.auth.signOut(); profil = null; pret = null; },
    async changerMotDePasse(mdp) { const c = await charger(); const { error } = await c.auth.updateUser({ password: mdp }); if (error) erreur(error); },

    async demanderCompte(d) {
      const r = await fetch(URL + "/functions/v1/demande-compte", {
        method: "POST", headers: { "Content-Type": "application/json", apikey: KEY, Authorization: "Bearer " + KEY }, body: JSON.stringify(d)
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erreur || "Erreur " + r.status);
      return j;
    },

    /* ─── Fiches ─── */
    async sauverJeu(j) {
      const c = await charger();
      const { error } = await c.from("jeux").upsert(versBase(j), { onConflict: "id" });
      if (error) erreur(error.code === "42501" ? { message: "Tu n'as pas les droits pour modifier les fiches." } : error);
    },
    async supprimerJeu(j) {
      const c = await charger();
      // La fiche est gardée en base (masquée) pour pouvoir la restaurer
      const ligne = { ...versBase(j), supprime: true, publie: false };
      const { error } = await c.from("jeux").upsert(ligne, { onConflict: "id" });
      if (error) erreur(error.code === "42501" ? { message: "Seul un admin peut supprimer une fiche." } : error);
    },
    async restaurerJeu(id) {
      const c = await charger();
      const { error } = await c.from("jeux").update({ supprime: false, publie: true }).eq("id", id);
      if (error) erreur(error);
    },
    async fichesSupprimees() {
      const c = await charger();
      const { data, error } = await c.from("jeux").select("id, nom, updated_at").eq("supprime", true).order("updated_at", { ascending: false });
      if (error) erreur(error); return data;
    },
    async dernieresModifs() {
      const c = await charger();
      const { data } = await c.from("jeux").select("id, nom, updated_at, supprime").eq("edite", true).order("updated_at", { ascending: false }).limit(15);
      return data || [];
    },

    /* ─── Admin : comptes ─── */
    async comptes() {
      const c = await charger();
      const { data, error } = await c.from("profils").select("*").order("created_at", { ascending: false });
      if (error) erreur(error); return data;
    },
    async changerRole(id, role) {
      const c = await charger();
      const { error } = await c.from("profils").update({ role }).eq("id", id);
      if (error) erreur(error);
    },
    async actionCompte(action, id, motdepasse) {
      const c = await charger();
      const { data, error } = await c.functions.invoke("admin-comptes", { body: { action, id, motdepasse } });
      if (error) { let m = error.message; try { m = (await error.context.json()).erreur || m; } catch (e) { } erreur({ message: m }); }
      return data;
    },

    /* ─── Admin : propositions ─── */
    async propositions() {
      const c = await charger();
      const { data, error } = await c.from("propositions").select("*").eq("statut", "en_attente").order("created_at", { ascending: true });
      if (error) erreur(error); return data;
    },
    async publierProposition(id) {
      const c = await charger();
      const { data, error } = await c.rpc("publier_proposition", { p_id: id });
      if (error) erreur(error); return data;
    },
    async refuserProposition(id) {
      const c = await charger();
      const { error } = await c.from("propositions").update({ statut: "refuse" }).eq("id", id);
      if (error) erreur(error);
    }
  };
})();

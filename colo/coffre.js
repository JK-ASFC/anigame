/* AniGame, Ma colo : le coffre. Se charge avant les outils.
   1. Code d'ouverture (facultatif seul, obligatoire dès qu'un séjour est partagé) : les saisies sont chiffrées sur l'appareil.
   2. Partage entre les téléphones de l'équipe : tout est chiffré ici avant l'envoi, la base ne voit que du texte illisible.
   3. Fusion des saisies faites en même temps, et effacement à distance en fin de séjour.
   Schéma de la base : base/colo-partage.sql. */
(() => {
  'use strict';
  const P = 'anigame:colo:', PC = 'anigame:coffre:', META = 'anigame:coffre-cle', SESSION = 'anigame:coffre-session', ESSAIS = 'anigame:coffre-essais';
  const API = 'https://jshqgbkbtneovvbxpofe.supabase.co/rest/v1/rpc/', CLE_API = 'sb_publishable_Bis0LUhCOSne_MPWlo7V3A_uXcsAJax';
  const VEILLE = 10 * 60e3; // le code est redemandé après 10 minutes hors de la page
  const LIBRES = ['plan', 'role', 'crise', 'accueil']; // aucune donnée personnelle : jamais chiffrées sur l'appareil
  /* Qui voit quoi quand le séjour est partagé : c = toute l'équipe, s = direction et assistant/e sanitaire, d = direction */
  const SEAUX = {
    c: ['sejour', 'kids', 'team', 'nums', 'plan', 'appel', 'rooms', 'groupes', 'svc', 'services', 'suivi', 'suivi-colonnes', 'transmissions', 'perdus', 'trousseau', 'trousseau-modele', 'sortie', 'fiches', 'rondes', 'avis', 'familles', 'temperatures', 'materiel', 'lieux', 'horaires', 'photos', 'telephones', 'nouvelles', 'journal', 'evacuations', 'carte', 'chasse', 'courses'],
    s: ['trait', 'traitlog', 'soins', 'incident', 'incident-etapes', 'dossiers', 'dossiers-colonnes'],
    d: ['cahier', 'caisse', 'argent', 'reunion', 'reunions', 'mallette2', 'stagiaires', 'objectifs', 'bilan', 'relais', 'inspection', 'diplomes'],
  };
  /* Gardé quand on efface les données des enfants : rien de nominatif */
  const GARDE = ['plan', 'role', 'crise', 'accueil', 'sejour', 'fiches', 'materiel', 'mallette2', 'suivi-colonnes', 'dossiers-colonnes', 'trousseau-modele', 'objectifs', 'services', 'horaires', 'relais', 'inspection', 'carte', 'evacuations', 'chasse', 'courses'];

  /* ---------- Chiffrement ---------- */
  const te = new TextEncoder(), td = new TextDecoder(), S = window.crypto && window.crypto.subtle;
  const b64 = (u) => { let s = ''; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s); };
  const deb64 = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  const hasard = (n) => crypto.getRandomValues(new Uint8Array(n));
  const cleAes = (brut) => S.importKey('raw', brut, 'AES-GCM', false, ['encrypt', 'decrypt']);
  async function chiffrer(cle, texte, nom) { const iv = hasard(12); const c = new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(nom) }, cle, te.encode(texte))); const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o); }
  async function dechiffrer(cle, s, nom) { const o = deb64(s); return td.decode(await S.decrypt({ name: 'AES-GCM', iv: o.slice(0, 12), additionalData: te.encode(nom) }, cle, o.slice(12))); }
  async function cleDuCode(code, sel, tours) { const k = await S.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveKey']); return S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: tours }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
  const sha = async (t) => new Uint8Array(await S.digest('SHA-256', te.encode(t)));
  const hexa = (u) => Array.from(u, (x) => x.toString(16).padStart(2, '0')).join('');

  /* ---------- Lecture et écriture ---------- */
  const lireLS = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  let maitre = null, mem = null, file = Promise.resolve();
  const toast = (m) => (window.COLO_TOAST ? window.COLO_TOAST(m) : console.warn(m));
  const prive = (k) => !!mem && !LIBRES.includes(k);
  const brut = (k) => (prive(k) ? (mem.has(k) ? mem.get(k) : null) : lireLS(P + k));
  const range = (k, s) => { file = file.then(async () => localStorage.setItem(PC + k, await chiffrer(maitre, s, k))).catch(() => toast('Stockage plein ou bloqué : cette saisie ne sera pas gardée.')); return file; };
  function poser(k, s) {
    if (prive(k)) { mem.set(k, s); return range(k, s); }
    try { localStorage.setItem(P + k, s); } catch (e) { toast('Stockage plein ou bloqué : cette saisie ne sera pas gardée. Fais une sauvegarde.'); }
    return Promise.resolve();
  }
  function oter(k) { if (mem) mem.delete(k); file = file.then(() => { localStorage.removeItem(PC + k); localStorage.removeItem(P + k); }); try { localStorage.removeItem(P + k); localStorage.removeItem(PC + k); } catch (e) { /* bloqué */ } }
  const cles = () => { const l = new Set(mem ? mem.keys() : []); for (const k of Object.keys(localStorage)) if (k.startsWith(P) && (!mem || LIBRES.includes(k.slice(P.length)))) l.add(k.slice(P.length)); return [...l]; };
  const interne = (k) => k === 'partage' || k.startsWith('b:');

  /* ---------- Fusion à trois : b = version commune, m = la mienne, l = l'autre ---------- */
  const J = JSON.stringify, objet = (x) => x && typeof x === 'object' && !Array.isArray(x);
  function fusion(b, m, l) {
    if (J(m) === J(l)) return m; if (J(b) === J(m)) return l; if (J(b) === J(l)) return m;
    if (Array.isArray(m) && Array.isArray(l)) return listes(Array.isArray(b) ? b : [], m, l);
    if (objet(m) && objet(l)) {
      const o = {}; b = objet(b) ? b : {};
      for (const k of new Set([...Object.keys(m), ...Object.keys(l)])) {
        if (k in m && k in l) o[k] = fusion(b[k], m[k], l[k]);
        else { const x = k in m ? m[k] : l[k]; if (!(k in b) || J(b[k]) !== J(x)) o[k] = x; } // effacé d'un côté et inchangé de l'autre : on efface
      }
      return o;
    }
    return m;
  }
  function listes(b, m, l) {
    const id = (x) => (objet(x) && x.id != null ? 'i' + x.id : 'v' + J(x)), table = (a) => new Map(a.map((x) => [id(x), x]));
    const B = table(b), M = table(m), L = table(l), r = [];
    for (const x of m) { const k = id(x); if (L.has(k)) r.push(fusion(B.get(k), x, L.get(k))); else if (!B.has(k) || J(B.get(k)) !== J(x)) r.push(x); }
    const commun = l.findIndex((x) => M.has(id(x))), debut = [];
    l.forEach((x, i) => { const k = id(x); if (M.has(k) || (B.has(k) && J(B.get(k)) === J(x))) return; (i < commun ? debut : r).push(x); });
    return [...debut, ...r];
  }
  const de = (s) => { try { return s == null ? undefined : JSON.parse(s); } catch (e) { return undefined; } };

  /* Chaque outil a son magasin : s'il écrit une version ancienne, elle est fusionnée avec ce qui est arrivé entre-temps */
  function magasin() {
    const vu = {};
    return {
      get(k, d) { const s = brut(k); vu[k] = s; const v = de(s); return v == null ? d : v; },
      set(k, v) {
        const s = J(v), ici = brut(k); let o = s;
        if (ici != null && k in vu && ici !== vu[k]) o = J(fusion(de(vu[k]), v, de(ici)));
        vu[k] = s; poser(k, o); prevoir(k);
      },
    };
  }

  /* ---------- Code d'ouverture ---------- */
  const meta = () => de(lireLS(META));
  const gardeSession = (brutCle) => { try { sessionStorage.setItem(SESSION, J({ k: b64(brutCle), t: Date.now() })); } catch (e) { /* redemandera le code */ } };
  async function ouvrir(brutCle) {
    maitre = await cleAes(brutCle); mem = new Map();
    for (const k of Object.keys(localStorage)) if (k.startsWith(PC)) { const n = k.slice(PC.length); try { mem.set(n, await dechiffrer(maitre, localStorage.getItem(k), n)); } catch (e) { console.warn('Illisible :', n); } }
  }
  async function deverrouiller(code) {
    const m = meta(), k = await cleDuCode(code, deb64(m.sel), m.tours); let brutCle;
    try { brutCle = deb64(await dechiffrer(k, m.cle, 'maitre')); } catch (e) { return false; }
    await ouvrir(brutCle); gardeSession(brutCle); return true;
  }
  async function definirCode(code) { // premier code, ou changement de code
    if (!S) throw new Error('Ce navigateur ne sait pas chiffrer : ouvre AniGame en https avec un navigateur à jour.');
    let brutCle; const s = de(sessionStorage.getItem(SESSION));
    if (mem) { if (!s) throw new Error('Rouvre la page puis réessaie.'); brutCle = deb64(s.k); } else brutCle = hasard(32);
    const sel = hasard(16), tours = 600000, k = await cleDuCode(code, sel, tours);
    const m = J({ v: 1, sel: b64(sel), tours, cle: await chiffrer(k, b64(brutCle), 'maitre') });
    if (!mem) {
      const cle = await cleAes(brutCle), clair = cles().filter((x) => !LIBRES.includes(x)), M = new Map(clair.map((x) => [x, lireLS(P + x)]));
      for (const [x, v] of M) localStorage.setItem(PC + x, await chiffrer(cle, v, x));
      localStorage.setItem(META, m); maitre = cle; mem = M; clair.forEach((x) => localStorage.removeItem(P + x));
    } else localStorage.setItem(META, m);
    gardeSession(brutCle);
  }
  async function retirerCode() {
    if (lien()) throw new Error('Le code est obligatoire tant que le séjour est partagé.');
    await file; const M = mem; for (const [k, v] of M) localStorage.setItem(P + k, v);
    for (const k of M.keys()) localStorage.removeItem(PC + k);
    localStorage.removeItem(META); sessionStorage.removeItem(SESSION); mem = null; maitre = null;
  }
  const verrouiller = async () => { await file; sessionStorage.removeItem(SESSION); location.reload(); };

  /* ---------- Partage ---------- */
  const LETTRES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const nouveauCode = () => Array.from(hasard(20), (x) => LETTRES[x % 32]).join('');
  const netCode = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const joliCode = (c) => c.replace(/(.{4})(?=.)/g, '$1-');
  let cacheLien; const lien = () => { const s = brut('partage'); if (!cacheLien || cacheLien.s !== s) cacheLien = { s, v: de(s) || null }; return cacheLien.v; };
  const poserLien = (l) => poser('partage', J(l));
  const seauDe = (k) => Object.keys(SEAUX).find((s) => SEAUX[s].includes(k));
  const droits = (r) => (r === 'd' ? ['c', 's', 'd'] : r === 's' ? ['c', 's'] : ['c']);
  async function rpc(nom, corps) {
    const r = await fetch(API + nom, { method: 'POST', headers: { apikey: CLE_API, Authorization: 'Bearer ' + CLE_API, 'Content-Type': 'application/json' }, body: J(corps) });
    if (!r.ok) { let m = ''; try { m = (await r.json()).message; } catch (e) { /* pas de détail */ } const e = new Error(r.status === 404 ? 'Le partage n\'est pas encore activé sur le serveur.' : m || 'Erreur ' + r.status); e.serveur = true; throw e; }
    return r.status === 204 ? null : r.json();
  }
  const jetonDe = async (code) => hexa(await sha('anigame-jeton:' + code));
  const clePorte = async (code) => cleAes(await sha('anigame-cle:' + code));
  async function acces(role, code, C) { const o = {}; droits(role).forEach((s) => { o[s] = C[s]; }); return { hash: hexa(await sha(await jetonDe(code))), cles: await chiffrer(await clePorte(code), J(o), 'cles') }; }

  async function creer(expire) {
    if (!mem) throw new Error('Choisis d\'abord un code d\'ouverture.');
    const C = {}, codes = {}, A = {}; ['c', 's', 'd'].forEach((s) => { C[s] = b64(hasard(32)); });
    for (const r of ['d', 's', 'a']) { codes[r] = nouveauCode(); A[r] = await acces(r, codes[r], C); }
    await rpc('colo_creer', { p_expire: expire, p_acces: A });
    await poserLien({ jeton: await jetonDe(codes.d), role: 'd', cles: C, codes, expire, rev: 0, docs: {}, le: 0 });
    return synchroniser();
  }
  async function rejoindre(code) {
    code = netCode(code); if (code.length !== 20) throw new Error('Le code compte 20 lettres et chiffres.');
    if (!mem) throw new Error('Choisis d\'abord un code d\'ouverture.');
    const jeton = await jetonDe(code), r = await rpc('colo_lire', { p_jeton: jeton, p_depuis: 0 });
    if (r.absent) throw new Error(r.motif === 'efface' ? 'Ce séjour a été effacé.' : r.motif === 'code' ? 'Ce code a été remplacé : demande le nouveau.' : 'Aucun séjour avec ce code : vérifie-le.');
    const C = JSON.parse(await dechiffrer(await clePorte(code), r.cles, 'cles'));
    Object.values(SEAUX).flat().forEach(oter);
    const l = { jeton, role: r.role, cles: C, expire: r.expire, rev: 0, docs: {}, le: 0 }; if (r.role === 'd') l.codes = { d: code };
    await poserLien(l); await synchroniser(); await file; return r.role;
  }
  let enCours = null, encore = false, etat = { ok: null, msg: '' };
  const dire = (ok, msg = '') => { etat = { ok, msg }; window.dispatchEvent(new CustomEvent('colo:etat')); };
  function synchroniser() {
    if (enCours) { encore = true; return enCours; }
    enCours = (async () => { let n = 0; do { encore = false; await tour(); } while (encore && ++n < 6); })()
      .catch((e) => { dire(false, e.serveur ? e.message : 'Hors ligne : tout partira au retour du réseau.'); if (!lien() || !lien().le) throw e; })
      .finally(() => { enCours = null; });
    return enCours;
  }
  async function tour() {
    let l = lien(); if (!l) return;
    const K = {}; for (const s of Object.keys(l.cles)) K[s] = await cleAes(deb64(l.cles[s]));
    const r = await rpc('colo_lire', { p_jeton: l.jeton, p_depuis: l.rev });
    if (r.absent) return partir(r.motif);
    const change = [];
    for (const d of r.docs) {
      if (!SEAUX[d.seau] || !SEAUX[d.seau].includes(d.cle) || !K[d.seau]) continue; // clé inconnue de cette version
      const loin = await dechiffrer(K[d.seau], d.contenu, d.cle), ici = brut(d.cle), base = brut('b:' + d.cle);
      const o = ici == null ? loin : J(fusion(de(base), de(ici), de(loin)));
      if (o !== ici) { poser(d.cle, o); change.push(d.cle); }
      poser('b:' + d.cle, loin); l.docs[d.cle] = d.rev;
    }
    l.rev = r.rev; l.expire = r.expire; l.role = r.role; l.le = Date.now(); await poserLien(l);
    if (change.length) window.dispatchEvent(new CustomEvent('colo:distant', { detail: change }));
    for (const s of droits(l.role)) for (const k of SEAUX[s]) {
      const v = brut(k); if (v == null || v === brut('b:' + k)) continue;
      const w = await rpc('colo_ecrire', { p_jeton: l.jeton, p_cle: k, p_seau: s, p_rev: l.docs[k] || 0, p_contenu: await chiffrer(K[s], v, k) });
      if (w.absent || w.conflit) { encore = true; break; }
      poser('b:' + k, v); l.docs[k] = w.rev; if (w.rev === l.rev + 1) l.rev = w.rev; await poserLien(l);
    }
    dire(true);
  }
  let minuteur = null;
  const prevoir = (k) => { if (!lien() || !seauDe(k)) return; clearTimeout(minuteur); minuteur = setTimeout(() => synchroniser().catch(() => {}), 1500); };
  const enAttente = () => { const l = lien(); return l ? droits(l.role).flatMap((s) => SEAUX[s]).filter((k) => brut(k) != null && brut(k) !== brut('b:' + k)).length : 0; };
  /* Le séjour n'existe plus pour ce téléphone : effacé, ou code remplacé */
  async function partir(motif) {
    if (motif !== 'efface' && motif !== 'code') { dire(false, 'Séjour introuvable sur le serveur. Tes données restent sur cet appareil : préviens la direction.'); return; }
    await vider(); try { sessionStorage.setItem('anigame:coffre-mot', motif === 'efface' ? 'La direction a effacé le séjour : les données ont été retirées de ce téléphone.' : 'Le code de l\'équipe a changé : demande le nouveau à la direction pour revenir.'); } catch (e) { /* sans message */ }
    location.hash = ''; location.reload();
  }
  async function direction(action, param = {}) { const l = lien(), r = await rpc('colo_direction', { p_jeton: l.jeton, p_action: action, p_param: param }); if (r.absent) throw new Error('Séjour introuvable.'); return r; }
  async function changerCode(role) { const l = lien(), code = nouveauCode(); await direction('code', { role, ...(await acces(role, code, l.cles)) }); l.codes = { ...(l.codes || {}), [role]: code }; await poserLien(l); return code; }
  async function changerDate(expire) { await direction('date', { expire }); const l = lien(); l.expire = expire; await poserLien(l); }
  async function quitter() { await vider(); }

  /* Efface enfants, équipe et santé de cet appareil. Garde planning, fiches et modèles. */
  async function vider(tout = false) {
    await file; const grp = de(brut('groupes')), rooms = de(brut('rooms'));
    cles().filter((k) => tout || !GARDE.includes(k)).forEach(oter); await file;
    if (!tout && grp && grp.sets) { grp.sets.forEach((s) => { s.place = {}; }); poser('groupes', J(grp)); }
    if (!tout && rooms && rooms.rooms) { rooms.place = {}; poser('rooms', J(rooms)); }
    localStorage.removeItem('bq_macolo');
    if (tout) { localStorage.removeItem(META); sessionStorage.removeItem(SESSION); }
    await file;
  }
  async function effacerSejour() { if (lien()) await direction('effacer'); await vider(); }

  const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  window.COFFRE = { magasin, brut, poser, cles: () => cles().filter((k) => !interne(k)), oter, fusion, protege: () => !!mem, definirCode, retirerCode, verrouiller, verifier: async (c) => { const m = meta(); try { await dechiffrer(await cleDuCode(c, deb64(m.sel), m.tours), m.cle, 'maitre'); return true; } catch (e) { return false; } },
    lien, creer, rejoindre, synchroniser, enAttente, changerCode, changerDate, quitter, effacerSejour, vider, etat: () => etat, joliCode, netCode, jour, SEAUX, droits, fini: () => file };

  /* ---------- Démarrage ---------- */
  const moi = document.currentScript, outils = (moi.dataset.outils || '').split(' ').filter(Boolean);
  function lancer() {
    outils.forEach((f) => { const s = document.createElement('script'); s.src = f; s.async = false; document.body.appendChild(s); });
    document.documentElement.classList.remove('coffre-ferme');
    if (mem) { const b = document.getElementById('fermerCoffre'); if (b) { b.hidden = false; b.onclick = verrouiller; } }
    let cache = 0; const vivant = () => { const s = de(sessionStorage.getItem(SESSION)); if (s) { s.t = Date.now(); sessionStorage.setItem(SESSION, J(s)); } };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cache = Date.now(); if (mem) vivant(); if (lien()) synchroniser().catch(() => {}); }
      else { if (mem && cache && Date.now() - cache > VEILLE) return verrouiller(); if (lien()) synchroniser().catch(() => {}); }
    });
    window.addEventListener('pagehide', () => { if (mem) vivant(); });
    window.addEventListener('online', () => { if (lien()) synchroniser().catch(() => {}); });
    setInterval(() => { if (document.hidden) return; if (mem) vivant(); if (lien()) synchroniser().catch(() => {}); }, 15000);
    /* un autre onglet a écrit */
    window.addEventListener('storage', async (e) => {
      if (!e.key) return; if (e.key === META) return location.reload();
      if (mem && e.key.startsWith(PC)) { const k = e.key.slice(PC.length); if (e.newValue == null) mem.delete(k); else try { mem.set(k, await dechiffrer(maitre, e.newValue, k)); } catch (x) { return; } if (!interne(k)) window.dispatchEvent(new CustomEvent('colo:distant', { detail: [k] })); }
      else if (!mem && e.key.startsWith(P)) window.dispatchEvent(new CustomEvent('colo:distant', { detail: [e.key.slice(P.length)] }));
    });
    if (lien()) synchroniser().catch(() => {});
  }
  function ecranCode() {
    document.documentElement.classList.add('coffre-ferme');
    const z = document.createElement('div'); z.className = 'coffre';
    z.innerHTML = `<form class="coffre-boite" autocomplete="off"><span class="coffre-ico" aria-hidden="true">🔒</span><h1>Ma colo est fermée</h1><label for="coffreCode">Ton code d'ouverture</label><input id="coffreCode" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required><p class="coffre-err" role="alert"></p><button class="btn" type="submit">Ouvrir</button>
      <p class="coffre-tel"><a href="tel:112">112</a><a href="tel:15">15</a><a href="tel:18">18</a><a href="tel:119">119</a></p><button type="button" class="coffre-lien" id="coffreOubli">Code oublié ?</button></form>`;
    document.body.appendChild(z);
    const i = z.querySelector('input'), err = z.querySelector('.coffre-err'), b = z.querySelector('button[type=submit]'); i.focus();
    const attente = () => { const e = de(lireLS(ESSAIS)) || { n: 0, j: 0 }; return Math.ceil((e.j - Date.now()) / 1000); };
    z.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault(); const w = attente(); if (w > 0) { err.textContent = `Trop d'essais : attends ${w} secondes.`; return; }
      b.disabled = true; err.textContent = 'Ouverture…';
      const ok = await deverrouiller(i.value.trim()); b.disabled = false;
      if (ok) { localStorage.removeItem(ESSAIS); z.remove(); return apresOuverture(); }
      const e = de(lireLS(ESSAIS)) || { n: 0, j: 0 }; e.n++; if (e.n >= 5) e.j = Date.now() + Math.min(3600, 30 * 2 ** (e.n - 5)) * 1000; localStorage.setItem(ESSAIS, J(e));
      err.textContent = e.n >= 5 ? `Code faux. Prochain essai dans ${attente()} secondes.` : 'Code faux.'; i.value = ''; i.focus();
    };
    z.querySelector('#coffreOubli').onclick = async () => {
      if (!confirm('Sans le code, les données de cet appareil sont illisibles. Si le séjour est partagé, tu peux tout retrouver en le rejoignant à nouveau avec le code de l\'équipe.\n\nEffacer cet appareil et recommencer ?') || !confirm('Dernière vérification : effacer définitivement les données de « Ma colo » sur cet appareil ?')) return;
      Object.keys(localStorage).filter((k) => k.startsWith(PC) || k.startsWith(P)).forEach((k) => localStorage.removeItem(k)); [META, ESSAIS, 'bq_macolo'].forEach((k) => localStorage.removeItem(k)); location.reload();
    };
  }
  async function apresOuverture() {
    const l = lien(); if (l && l.expire && l.expire < jour()) { await vider(); sessionStorage.setItem('anigame:coffre-mot', 'La date d\'effacement est passée : les données du séjour ont été retirées de ce téléphone.'); }
    lancer();
  }
  (async () => {
    if (!meta()) return lancer();
    const s = de(sessionStorage.getItem(SESSION));
    if (s && Date.now() - s.t < VEILLE) { try { await ouvrir(deb64(s.k)); gardeSession(deb64(s.k)); return apresOuverture(); } catch (e) { /* on redemande le code */ } }
    ecranCode();
  })();
})();

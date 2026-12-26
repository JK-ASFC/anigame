/* AniGame, Ma colo : la vie du séjour et sa direction (photos, téléphones des ados, familles, journal, relais, inspection, sécurité). */
(() => {
  'use strict';
  const { outil, c, li, btn, vide, opts, heure } = window.COLO_AIDES;
  const RAPPELS = (window.COLO_RAPPELS = window.COLO_RAPPELS || []); // lignes ajoutées à l'écran « Maintenant » : [classe, texte, outil]
  const JOUR = 864e5;
  /* prénoms d'enfants présents dans un texte : à éviter dans ce qui part aux familles ou reste après le séjour */
  const nommes = (A, t) => { const n = ` ${A.norm(t).replace(/[^a-z0-9]+/g, ' ')} `; return A.kids().filter((k) => { const p = A.norm(A.firstName(k.n)).replace(/[^a-z0-9]+/g, ' ').trim(); return p.length > 2 && n.includes(` ${p} `); }).map((k) => A.firstName(k.n)); };
  const jourLong = (A, iso) => A.parseDay(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  /* ================= PHOTOS ================= */
  const sansPhoto = (A) => { const e = A.lire('photos', {}); return A.kids().filter((k) => e[k.id] !== 'oui'); };
  outil('photos', 'sejour', 'shield', 'asd', 'Autorisations photo', 'Qui ne doit pas être pris en photo, à relire avant chaque sortie.', {
    init(p, A) {
      const S = A.store, esc = A.esc; let e = S.get('photos', {}); const ET = [['oui', 'Oui'], ['non', 'Non']];
      p.innerHTML = `<div class="px">${c('Pas de photo de ces enfants', '<div id="phN" class="ph-non"></div><div class="px-b">' + btn('phC', 'Copier la liste', 'ghost') + btn('phI', 'Imprimer', 'ghost') + '</div><p class="tiny">Sans réponse notée, un enfant est compté comme « non ».</p>')}
        ${c('Les réponses des familles', '<div id="phL"></div><div class="px-b"><button type="button" class="link-btn" id="phT">Noter « oui » pour tous ceux sans réponse</button></div>')}</div>`;
      this.maj = () => {
        const n = sansPhoto(A), K = A.kids();
        A.$('#phN').innerHTML = !K.length ? vide('Ajoute d\'abord les enfants dans « Mon groupe ».') : n.length ? n.map((k) => `<span>${esc(k.n)}${e[k.id] ? '' : ' <small>sans réponse</small>'}</span>`).join('') : '<p>Toutes les familles ont dit oui.</p>';
        A.$('#phL').innerHTML = K.map((k) => `<div class="li-choix"><b>${esc(k.n)}</b><span>${ET.map(([v, t]) => `<button type="button" class="px-x" data-k="${k.id}" data-v="${v}" aria-pressed="${e[k.id] === v}">${t}</button>`).join('')}</span></div>`).join('');
      };
      const s = () => { S.set('photos', e); this.maj(); };
      p.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (!b) return; if (e[b.dataset.k] === b.dataset.v) delete e[b.dataset.k]; else e[b.dataset.k] = b.dataset.v; s(); });
      A.$('#phT').onclick = () => { const l = A.kids().filter((k) => !e[k.id]); if (!l.length) return A.toast('Tout est déjà noté'); if (confirm(`As-tu bien lu l'autorisation signée de ces ${l.length} enfants ?`)) { l.forEach((k) => { e[k.id] = 'oui'; }); s(); } };
      A.$('#phC').onclick = async () => A.toast(await A.copyText('Pas de photo de : ' + (sansPhoto(A).map((k) => k.n).join(', ') || 'personne')) ? 'Copié' : 'Copie impossible');
      A.$('#phI').onclick = () => A.printPage('Pas de photo', `<h1>Pas de photo</h1><p class="muted">Réservé à l'équipe, ne pas afficher.</p><ul class="box">${sansPhoto(A).map((k) => `<li>${esc(k.n)}</li>`).join('')}</ul>`);
    },
    rendu() { this.maj(); } });
  RAPPELS.push((A) => { const n = A.kids().length ? sansPhoto(A).length : 0; return n ? [['', `${A.plural(n, 'enfant')} à ne pas prendre en photo`, 'photos']] : []; });

  /* ================= TÉLÉPHONES DES ADOS ================= */
  const T0 = { min: 11, h: [['18:00', '19:00']], e: {} };
  const enPlage = (A, d) => d.h.some(([a, b]) => A.hhmm() >= a && A.hhmm() < b);
  outil('telephones', 'quotidien', 'phone', 'ad', 'Téléphones des ados', 'Dépôt, restitution et horaires : sache qui a encore son téléphone.', {
    init(p, A) {
      const S = A.store, esc = A.esc; let d = S.get('telephones', T0);
      p.innerHTML = `<div class="px"><div id="tlE"></div><div class="px-2">${c('Le tour des téléphones', '<div class="px-b">' + btn('tlD', 'Tout est déposé', 'ghost') + btn('tlR', 'Tout est rendu', 'ghost') + '</div><div id="tlL"></div>')}${c('Les règles', '<label>À partir de<input type="number" id="tlM" min="3" max="17"></label><p><b>Heures où ils ont leur téléphone</b></p><div id="tlH"></div><button type="button" class="link-btn" id="tlP">Ajouter une plage</button>' + li(['Une pochette par enfant, avec son nom, dans un meuble fermé à clé.', 'Annonce les horaires aux ados et aux familles dès le premier jour.', 'Prévois une solution pour un appel important en dehors des heures.', 'Pas de téléphone dans les chambres la nuit ni dans les douches.']))}</div></div>`;
      const ados = () => A.kids().filter((k) => k.a >= d.min), s = () => { S.set('telephones', d); this.maj(); };
      this.maj = () => {
        const l = ados(), x = (k) => d.e[k.id] || {}, dep = l.filter((k) => x(k).s === 'd'), dehors = l.filter((k) => x(k).s === 'r'), ok = enPlage(A, d);
        A.$('#tlE').innerHTML = `<p class="${!ok && dehors.length ? 'px-alerte' : 'px-note'}">${ok ? 'C\'est l\'heure des téléphones.' : 'Hors des heures.'} ${A.plural(dep.length, 'téléphone')} dans la caisse, ${dehors.length} chez les ados.${!ok && dehors.length ? ` À récupérer : ${dehors.map((k) => esc(k.n)).join(', ')}.` : ''}</p>`;
        A.$('#tlL').innerHTML = l.map((k) => `<div class="li-choix"><b>${esc(k.n)}<small>${x(k).t ? `${x(k).s === 'd' ? 'déposé' : x(k).s === 'r' ? 'rendu' : 'pas de téléphone'} ${heure(x(k).t)}` : 'rien de noté'}</small></b><span>${[['d', 'Déposé'], ['r', 'Rendu'], ['n', 'N\'en a pas']].map(([v, t]) => `<button type="button" class="px-x" data-k="${k.id}" data-v="${v}" aria-pressed="${x(k).s === v}">${t}</button>`).join('')}</span></div>`).join('') || vide('Aucun enfant de cet âge dans le groupe.');
        A.$('#tlM').value = d.min; A.$('#tlH').innerHTML = d.h.map(([a, b], i) => `<div class="ma-h" style="grid-template-columns:1fr 1fr auto"><input type="time" value="${a}" data-h="${i}" data-j="0" aria-label="Début"><input type="time" value="${b}" data-h="${i}" data-j="1" aria-label="Fin"><button type="button" class="px-x" data-x="${i}" aria-label="Retirer">✕</button></div>`).join('');
      };
      const met = (id, v) => { d.e[id] = { s: v, t: Date.now() }; }, tout = (v) => { ados().filter((k) => (d.e[k.id] || {}).s !== 'n').forEach((k) => met(k.id, v)); s(); };
      A.$('#tlD').onclick = () => tout('d'); A.$('#tlR').onclick = () => tout('r'); A.$('#tlP').onclick = () => { d.h = [...d.h, ['12:30', '13:30']]; s(); };
      p.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { met(b.dataset.k, b.dataset.v); s(); } else if (b.dataset.x) { d.h = d.h.filter((_, i) => i !== +b.dataset.x); s(); } });
      p.addEventListener('change', (e) => { const t = e.target; if (t.id === 'tlM') { d.min = A.clamp(+t.value || 11, 3, 17); s(); } else if (t.dataset.h && t.value) { d.h = d.h.map((x, i) => (i === +t.dataset.h ? x.map((y, j) => (j === +t.dataset.j ? t.value : y)) : x)); s(); } });
    },
    rendu() { this.maj(); } });
  RAPPELS.push((A) => { const d = A.lire('telephones', T0), n = A.kids().filter((k) => (d.e[k.id] || {}).s === 'r').length; return n && !enPlage(A, d) ? [['mal', `${A.plural(n, 'téléphone')} à récupérer`, 'telephones']] : []; });

  /* ================= COURRIERS ET APPELS ================= */
  outil('nouvelles', 'gestion', 'message', 'ad', 'Courriers et appels', 'Qui a écrit, reçu ou appelé : aucun enfant oublié.', {
    init(p, A) {
      const S = A.store, esc = A.esc, K = [['envoi', '✉️ A écrit'], ['recu', '📬 A reçu'], ['appel', '📞 A appelé'], ['famille', '☎️ Famille jointe par l\'équipe']]; let l = S.get('nouvelles', []);
      p.innerHTML = `<div class="px"><div class="px-2">${c('Noter', `<label>Enfant<select id="noK"></select></label><label>Quoi<select id="noT">${opts(K)}</select></label><label>Détail (facultatif)<input type="text" id="noN" maxlength="80" placeholder="Ex. carte à sa grand-mère"></label><div class="px-b">${btn('noA', 'Noter')}<button type="button" class="link-btn" id="noTous">Tout le groupe a écrit aujourd'hui</button></div>`)}${c('À ne pas oublier', '<div id="noO"></div>')}</div>${c('Par enfant', '<div id="noL"></div>')}</div>`;
      const s = () => { S.set('nouvelles', l); this.maj(); }, de = (k) => l.filter((x) => x.k === k.id).sort((a, b) => b.t - a.t);
      this.maj = () => {
        const G = A.kids(), v = A.$('#noK').value; A.$('#noK').innerHTML = opts(G.map((k) => [k.id, esc(k.n)]), v);
        const debut = A.sej().start ? +A.parseDay(A.sej().start) : 0, jours = Math.max(0, Math.floor((Date.now() - debut) / JOUR));
        const pasEcrit = G.filter((k) => !de(k).some((x) => x.k0 === 'envoi' || x.k0 === 'appel')), pasRecu = G.filter((k) => !de(k).some((x) => x.k0 === 'recu' || x.k0 === 'appel'));
        A.$('#noO').innerHTML = !G.length ? vide('Le groupe est vide.') : `<p><b>N'ont pas encore donné de nouvelles :</b> ${pasEcrit.map((k) => esc(k.n)).join(', ') || 'personne'}</p><p><b>N'ont rien reçu :</b> ${pasRecu.map((k) => esc(k.n)).join(', ') || 'personne'}</p>${debut && jours >= 3 && pasRecu.length ? '<p class="px-note">Un enfant sans courrier le voit quand les autres ouvrent le leur : un petit mot de l\'équipe, ou un signe discret à la famille, change sa journée.</p>' : ''}`;
        A.$('#noL').innerHTML = G.map((k) => { const x = de(k); return `<details><summary>${esc(k.n)} <small>${x.length ? `${x.length} noté${x.length > 1 ? 's' : ''}, dernier ${heure(x[0].t)}` : 'rien de noté'}</small></summary><ul class="px-li">${x.map((y) => `<li><span>${(K.find((z) => z[0] === y.k0) || K[0])[1]}${y.n ? ' : ' + esc(y.n) : ''}<small>${heure(y.t)}</small></span><button type="button" class="px-x" data-x="${y.id}" aria-label="Supprimer">✕</button></li>`).join('')}</ul></details>`; }).join('');
      };
      const aj = (k, k0, n = '') => l.push({ id: A.uid(), k, k0, n, t: Date.now() });
      A.$('#noA').onclick = () => { const k = A.$('#noK').value; if (!k) return A.toast('Choisis un enfant'); aj(k, A.$('#noT').value, A.$('#noN').value.trim()); A.$('#noN').value = ''; s(); A.toast('Noté'); };
      A.$('#noTous').onclick = () => { if (!A.kids().length || !confirm('Noter « a écrit » pour tous les enfants ?')) return; A.kids().forEach((k) => aj(k.id, 'envoi', 'courrier du groupe')); s(); };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (b) { l = l.filter((x) => x.id !== b.dataset.x); s(); } });
    },
    rendu() { this.maj(); } });

  /* ================= JOURNAL DU SÉJOUR ================= */
  outil('journal', 'gestion', 'book', 'ad', 'Journal du séjour', 'Une page par jour, à imprimer pour les familles, sans donnée privée.', {
    init(p, A) {
      const S = A.store, esc = A.esc; let d = S.get('journal', {}), j = A.isoDay(new Date()); const s0 = A.sej(); if (s0.start && s0.end && (j < s0.start || j > s0.end)) j = s0.start;
      const Q = [['t', 'Titre du jour', 'Ex. Le jour où on a dompté les vagues', 1], ['m', 'Ce qu\'on a fait', 'Raconte la journée en quelques phrases.', 5], ['r', 'Le grand moment', 'Ce dont tout le monde parlait au dîner.', 2], ['p', 'Paroles d\'enfants', 'Une phrase par ligne, sans prénom.', 3], ['g', 'Au menu', 'Ex. crêpes préparées par les grands', 1]];
      p.innerHTML = `<div class="px-2">${c('La page du jour', `<label>Jour<input type="date" id="joJ" value="${j}"></label>${Q.map(([k, t, h, n]) => `<label>${t}${n > 1 ? `<textarea data-q="${k}" rows="${n}" placeholder="${h}"></textarea>` : `<input type="text" data-q="${k}" placeholder="${h}">`}</label>`).join('')}<div class="px-b"><button type="button" class="link-btn" id="joP">Partir du planning du jour</button></div><p class="px-alerte" id="joA" hidden></p><p class="tiny">Enregistré au fur et à mesure.</p>`)}
        <div class="px">${c('Les pages écrites', '<ul class="px-li" id="joL"></ul>')}${c('Imprimer', `<label class="ligne"><input type="checkbox" id="joC" checked> Laisser un cadre par jour pour coller une photo ou un dessin</label>${btn('joI', 'Imprimer le journal')}<p class="tiny">Avant de coller une photo, vérifie « <a href="#photos">Autorisations photo</a> ».</p>`)}</div></div>`;
      const pages = () => Object.keys(d).filter((k) => Q.some(([q]) => (d[k][q] || '').trim())).sort(), tout = (x) => Q.map(([q]) => x[q] || '').join(' ');
      const alerte = () => { const n = nommes(A, tout(d[j] || {})), z = A.$('#joA'); z.hidden = !n.length; z.textContent = `Prénom d'enfant dans cette page : ${n.join(', ')}. Remplace par « un grand », « une équipe »…`; };
      this.maj = () => { Q.forEach(([q]) => { const z = p.querySelector(`[data-q=${q}]`); if (z !== document.activeElement) z.value = (d[j] || {})[q] || ''; }); A.$('#joL').innerHTML = pages().map((k) => `<li><span>${esc(d[k].t || 'Sans titre')}<small>${jourLong(A, k)}</small></span><button type="button" class="px-x" data-o="${k}">Ouvrir</button></li>`).join('') || vide('Aucune page pour l\'instant.'); alerte(); };
      p.addEventListener('input', (e) => { const q = e.target.dataset.q; if (!q) return; d[j] = { ...(d[j] || {}), [q]: e.target.value }; S.set('journal', d); alerte(); });
      A.$('#joJ').onchange = (e) => { if (e.target.value) { j = e.target.value; this.maj(); } };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (b) { j = b.dataset.o; A.$('#joJ').value = j; this.maj(); window.scrollTo(0, 0); } });
      A.$('#joP').onclick = () => { const P = A.plan(), st = P.start || A.sej().start; if (!st) return A.toast('Indique d\'abord les dates du séjour'); const n = Math.round((A.parseDay(j) - A.parseDay(st)) / JOUR), T = A.D.slots.map((t, i) => { const a = (P.cells[`${n}-${i}`] || []).map((id) => (P.lib.find((x) => x.id === id) || {}).n).filter(Boolean); return a.length ? `${t} : ${a.join(', ')}.` : ''; }).filter(Boolean); if (!T.length) return A.toast('Rien au planning ce jour-là'); d[j] = { ...(d[j] || {}), m: [(d[j] || {}).m, T.join('\n')].filter(Boolean).join('\n') }; S.set('journal', d); this.maj(); };
      A.$('#joI').onclick = () => {
        const P = pages(); if (!P.length) return A.toast('Écris d\'abord une page'); const n = [...new Set(P.flatMap((k) => nommes(A, tout(d[k]))))];
        if (n.length && !confirm(`Des prénoms d'enfants apparaissent (${n.join(', ')}). Ce journal part chez toutes les familles : imprimer quand même ?`)) return;
        const br = (t) => esc(t).replace(/\n/g, '<br>'), cad = A.$('#joC').checked;
        A.printPage('Journal du séjour', `<div class="sign"><h1>${esc(A.sej().name || 'Notre séjour')}</h1><p style="font-size:22px">${esc(A.sej().place || '')}</p><div style="border:3px dashed #b9a77f;border-radius:16px;height:420px;margin:30px auto;max-width:560px"></div><p>Le journal de la colo</p></div>${P.map((k) => { const x = d[k]; return `<div style="page-break-after:always"><p class="muted">${jourLong(A, k)}</p><h1>${esc(x.t || 'Une belle journée')}</h1>${x.m ? `<p style="font-size:16px">${br(x.m)}</p>` : ''}${x.r ? `<h2>Le grand moment</h2><p style="font-size:16px">${br(x.r)}</p>` : ''}${x.p ? `<h2>Paroles d'enfants</h2>${x.p.split('\n').filter((y) => y.trim()).map((y) => `<p style="font-size:17px;font-style:italic">« ${esc(y.replace(/[«»"]/g, '').trim())} »</p>`).join('')}` : ''}${x.g ? `<h2>Au menu</h2><p>${esc(x.g)}</p>` : ''}${cad ? '<div style="border:2px dashed #b9a77f;border-radius:12px;height:300px;margin-top:20px"></div>' : ''}</div>`; }).join('')}`);
      };
    },
    rendu() { this.maj(); } });

  /* ================= MODÈLES DE MESSAGES ================= */
  const MOD = [
    ['arrivee', 'Bien arrivés', [['h', 'Heure d\'arrivée', '15 h 30'], ['x', 'Un détail sur le trajet', 'le voyage s\'est bien passé']], (v, s) => `Bonjour,\nLe groupe est bien arrivé${s.place ? ' à ' + s.place : ''} à ${v.h}, et ${v.x}. Les enfants découvrent leurs chambres et le centre.\nProchaines nouvelles : demain soir.`],
    ['retard', 'Retard au retour', [['h', 'Nouvelle heure prévue', '18 h 15'], ['l', 'Lieu de rendez-vous', 'le parking de la gare'], ['x', 'Raison', 'des bouchons sur la route']], (v) => `Bonjour,\nNous aurons du retard à cause de ${v.x}. Les enfants vont bien. Arrivée prévue à ${v.h}, toujours au même endroit : ${v.l}.\nNous vous écrivons à nouveau si l'heure change.`],
    ['programme', 'Changement de programme', [['a', 'Activité annulée ou déplacée', 'la sortie voile'], ['x', 'Raison', 'du vent annoncé'], ['b', 'À la place', 'un grand jeu en forêt']], (v) => `Bonjour,\nPetit changement : ${v.a} n'aura pas lieu comme prévu, à cause de ${v.x}. À la place, nous faisons ${v.b}.`],
    ['tel', 'Pourquoi votre enfant n\'appelle pas', [['h', 'Horaires des téléphones', 'de 18 h à 19 h']], (v) => `Bonjour,\nLes téléphones sont rendus ${v.h}. Pas de nouvelles veut souvent dire que la journée est bien remplie. En cas de souci, c'est nous qui vous appelons.`],
    ['chaleur', 'Forte chaleur', [], () => 'Bonjour,\nIl fait très chaud. Nous avons adapté les journées : activités calmes et à l\'ombre l\'après-midi, eau à volonté, chapeau et crème solaire. Les enfants vont bien.'],
    ['courrier', 'Adresse pour le courrier', [['l', 'Adresse complète', 'Centre, rue, code postal, ville'], ['d', 'Dernier jour pour poster', 'mercredi']], (v) => `Bonjour,\nLes enfants adorent recevoir du courrier. Écrivez à :\nPrénom et nom de l'enfant\n${v.l}\nPostez au plus tard ${v.d} pour que la lettre arrive avant le départ.`],
    ['malade', 'Plusieurs enfants malades', [['x', 'Ce qui se passe', 'plusieurs enfants ont mal au ventre depuis cette nuit'], ['f', 'Ce que vous faites', 'un médecin les a vus et ils se reposent']], (v) => `Bonjour,\nNous préférons vous le dire nous-mêmes : ${v.x}. ${v.f.charAt(0).toUpperCase() + v.f.slice(1)}. Les familles des enfants concernés ont été appelées une par une. Si vous n'avez pas eu d'appel, votre enfant va bien.`],
    ['retour', 'Le retour, demain', [['h', 'Heure', '17 h'], ['l', 'Lieu', 'la gare, sortie nord']], (v) => `Bonjour,\nRetour demain à ${v.h}, ${v.l}. Venez avec une pièce d'identité. Si une autre personne vient chercher votre enfant, envoyez-nous son nom avant ce soir : sans accord écrit, nous ne pourrons pas lui confier votre enfant.`],
    ['fin', 'Merci et objets oubliés', [['x', 'Où récupérer les objets', 'au bureau de l\'association'], ['d', 'Jusqu\'au', '30 septembre']], (v) => `Bonjour,\nMerci de votre confiance. Quelques vêtements sont restés au centre : vous pouvez les récupérer ${v.x} jusqu'au ${v.d}.`],
  ];
  outil('modeles', 'gestion', 'mail', 'd', 'Messages prêts', 'Bien arrivés, retard, programme changé : complète, relis, envoie.', {
    init(p, A) {
      let m = MOD[0]; const esc = A.esc;
      p.innerHTML = `<div class="px-2">${c('Quel message ?', `<label>Modèle<select id="moM">${opts(MOD.map((x) => [x[0], x[1]]))}</select></label><div id="moC" class="px"></div><label>Signature<input type="text" id="moS" placeholder="Ex. Camille, directrice du séjour" maxlength="60"></label>`)}${c('À relire avant d\'envoyer', '<textarea id="moT" rows="11"></textarea><p class="px-alerte" id="moA" hidden></p><div class="px-b">' + btn('moP', 'Partager') + btn('moK', 'Copier', 'ghost') + '</div><p class="tiny">Un accident ou une maladie se dit au téléphone, famille par famille, avant tout message de groupe.</p>')}</div>`;
      const T = A.$('#moT'), al = () => { const n = nommes(A, T.value), z = A.$('#moA'); z.hidden = !n.length; z.textContent = `Prénom d'enfant dans un message de groupe : ${n.join(', ')}.`; };
      const f = () => { const v = {}; m[2].forEach(([k, , d]) => { v[k] = p.querySelector(`[data-m=${k}]`).value.trim() || d; }); T.value = m[3](v, A.sej()) + (A.$('#moS').value.trim() ? '\n' + A.$('#moS').value.trim() : ''); al(); };
      const ch = () => { m = MOD.find((x) => x[0] === A.$('#moM').value); A.$('#moC').innerHTML = m[2].map(([k, t, d]) => `<label>${t}<input type="text" data-m="${k}" placeholder="${esc(d)}"></label>`).join(''); f(); };
      A.$('#moM').onchange = ch; p.addEventListener('input', (e) => { if (e.target.dataset.m || e.target.id === 'moS') f(); else if (e.target === T) al(); });
      const pret = () => !/Centre, rue, code postal/.test(T.value) || !A.toast('Complète l\'adresse avant d\'envoyer');
      A.$('#moK').onclick = async () => { if (pret()) A.toast(await A.copyText(T.value) ? 'Copié' : 'Copie impossible'); };
      A.$('#moP').onclick = async () => { if (!pret()) return; if (navigator.share) navigator.share({ text: T.value }).catch(() => {}); else A.toast(await A.copyText(T.value) ? 'Copié : colle-le où tu veux' : 'Copie impossible'); };
      ch();
    } });

  /* ================= RELAIS ENTRE SÉJOURS ================= */
  outil('relais', 'gestion', 'suitcase', 'd', 'Relais du séjour', 'Ce que l\'équipe suivante doit savoir du lieu : gardé après l\'effacement.', {
    init(p, A) {
      const S = A.store, esc = A.esc, Q = [['bien', 'Ce qui a marché', 'Jeux, horaires, organisation à garder'], ['revoir', 'Ce qu\'il faut changer', 'Ce qui a coincé, et votre idée pour la suite'], ['lieu', 'Le lieu et ses pièges', 'Clés, eau chaude, alarme, voisins, zones sans réseau'], ['contacts', 'Les contacts utiles', 'Boulangerie, transporteur, médecin, base de loisirs'], ['stock', 'Matériel laissé et à racheter', 'Où c\'est rangé, ce qui est cassé'], ['sorties', 'Bonnes adresses de sortie', 'Prix, âge, à réserver combien de temps avant']];
      let d = S.get('relais', {});
      p.innerHTML = `<div class="px"><p class="px-note">Cette fiche reste quand tu effaces les données des enfants : n'y mets aucun nom d'enfant ni détail de santé.</p><p class="px-alerte" id="reA" hidden></p><div class="px-2">${Q.map(([k, t, h]) => c(t, `<textarea data-r="${k}" rows="5" placeholder="${h}" aria-label="${t}">${esc(d[k] || '')}</textarea>`)).join('')}</div><div class="px-b">${btn('reI', 'Imprimer')}${btn('reK', 'Copier', 'ghost')}</div></div>`;
      const al = () => { const n = nommes(A, Object.values(d).join(' ')), z = A.$('#reA'); z.hidden = !n.length; z.textContent = `Prénom d'enfant à retirer : ${n.join(', ')} (ignore si c'est un adulte).`; return n; };
      p.addEventListener('input', (e) => { const k = e.target.dataset.r; if (k) { d[k] = e.target.value; S.set('relais', d); al(); } });
      const titre = () => `Relais : ${A.sej().place || 'le centre'}${A.sej().name ? ', ' + A.sej().name : ''}`;
      A.$('#reI').onclick = () => A.printPage('Relais du séjour', `<h1>${esc(titre())}</h1>${Q.filter(([k]) => d[k]).map(([k, t]) => `<h2>${t}</h2><p>${esc(d[k]).replace(/\n/g, '<br>')}</p>`).join('') || '<p>Rien de noté.</p>'}`);
      A.$('#reK').onclick = async () => A.toast(await A.copyText(titre() + '\n\n' + Q.filter(([k]) => d[k]).map(([k, t]) => t.toUpperCase() + '\n' + d[k]).join('\n\n')) ? 'Copié' : 'Copie impossible');
      al();
    } });

  /* ================= VISITE D'INSPECTION ================= */
  const PIECES = [
    ['Déclaration et projet', ['Récépissé de déclaration du séjour', 'Liste de l\'équipe, conforme à la déclaration', 'Projet éducatif de l\'organisateur', 'Projet pédagogique, écrit avec l\'équipe', 'Attestation d\'assurance en responsabilité civile', 'Planning des activités']],
    ['Équipe', ['Diplômes, ou attestations de stage pour les stagiaires', 'Justificatifs de vaccination de l\'équipe', 'Contrats de travail', 'Planning de service et repos', 'Attestation de secourisme de l\'assistant/e sanitaire']],
    ['Enfants', ['Registre de présence du jour', 'Fiches sanitaires et vaccins', 'Ordonnances et médicaments, au nom de l\'enfant et sous clé', 'Registre des soins', 'Autorisations des familles']],
    ['Locaux et sécurité', ['Registre de sécurité du bâtiment', 'Dernier avis de la commission de sécurité', 'Plan d\'évacuation et consignes incendie affichés', 'Exercice d\'évacuation noté', 'Numéros d\'urgence affichés']],
    ['Repas', ['Menus affichés, avec les allergènes', 'Relevés de température', 'Étiquettes et dates des produits']],
    ['Selon les activités', ['Diplômes et cartes professionnelles des prestataires sportifs', 'Tests d\'aisance dans l\'eau', 'Permis de conduire et papiers des véhicules', 'Autorisation de camper et liste des étapes']],
  ];
  outil('inspection', 'gestion', 'clipboard', 'd', 'Prêt pour une visite', 'Le dossier à présenter si un contrôle passe au centre.', {
    init(p, A) {
      const S = A.store, esc = A.esc, E = [['ok', 'À jour'], ['non', 'Manque'], ['so', 'Pas concerné']]; let d = S.get('inspection', {});
      p.innerHTML = `<div class="px"><div class="px-c" id="isH"></div><div id="isL" class="px"></div><div class="px-b">${btn('isI', 'Imprimer la liste')}<a class="link-btn" href="#diplomes">Diplômes et vaccins</a><a class="link-btn" href="#evacuation">Exercices d'évacuation</a></div><p class="tiny">Liste établie à partir de documents d'académies et du code de l'action sociale (articles R227-1 et suivants). Ton département peut demander d'autres pièces : vérifie avec ton organisateur.</p></div>`;
      const cle = (t) => A.norm(t).replace(/[^a-z0-9]+/g, '-').slice(0, 40), app = () => {
        const eq = A.team(), o = {};
        if (eq.length) o[cle('Liste de l\'équipe, conforme à la déclaration')] = `${A.plural(eq.length, 'personne')} dans « Mon équipe »`;
        const ev = A.lire('evacuations', []); o[cle('Exercice d\'évacuation noté')] = ev.length ? `dernier : ${heure(ev[ev.length - 1].t)}` : 'aucun dans l\'appli';
        const so = A.lire('soins', []); o[cle('Registre des soins')] = `${A.plural(so.length, 'ligne')} dans « Infirmerie »`; const ap = A.appel().log[0]; o[cle('Registre de présence du jour')] = ap ? `dernier appel : ${ap.t}` : 'aucun appel dans l\'appli';
        const te = A.lire('temperatures', []); o[cle('Relevés de température')] = `${A.plural(te.length, 'relevé')} dans l'appli`; return o;
      };
      this.maj = () => {
        const T = PIECES.flatMap((x) => x[1]), v = (t) => (d[cle(t)] || {}).e, ok = T.filter((t) => v(t) === 'ok').length, so = T.filter((t) => v(t) === 'so').length, man = T.filter((t) => v(t) === 'non'), I = app();
        A.$('#isH').innerHTML = `<p><span class="px-gros">${ok}</span> <b>pièces à jour sur ${T.length - so}</b></p>${man.length ? `<p class="px-alerte">Il manque : ${man.join(', ')}.</p>` : ''}`;
        A.$('#isL').innerHTML = PIECES.map(([n, l]) => c(n, l.map((t) => { const k = cle(t), x = d[k] || {}; return `<div class="li-choix"><b>${t}${I[k] ? `<small>${esc(I[k])}</small>` : ''}<input type="text" data-o="${k}" value="${esc(x.o || '')}" maxlength="60" placeholder="Où est-ce rangé ?" aria-label="Où est rangé : ${esc(t)}"></b><span>${E.map(([y, z]) => `<button type="button" class="px-x" data-k="${k}" data-v="${y}" aria-pressed="${x.e === y}">${z}</button>`).join('')}</span></div>`; }).join(''))).join('');
      };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; d[k] = { ...(d[k] || {}), e: (d[k] || {}).e === b.dataset.v ? '' : b.dataset.v }; S.set('inspection', d); this.maj(); });
      p.addEventListener('change', (e) => { const k = e.target.dataset.o; if (k) { d[k] = { ...(d[k] || {}), o: e.target.value.trim() }; S.set('inspection', d); } });
      A.$('#isI').onclick = () => A.printPage('Dossier du séjour', `<h1>Dossier du séjour</h1><p class="muted">${esc(A.sej().name || '')} ${esc(A.sej().place || '')}, le ${A.fmtDate(new Date())}</p>${PIECES.map(([n, l]) => `<h2>${n}</h2><table>${l.map((t) => { const x = d[cle(t)] || {}; return `<tr><td>${t}</td><td>${(E.find((y) => y[0] === x.e) || ['', '☐'])[1]}</td><td>${esc(x.o || '')}</td></tr>`; }).join('')}</table>`).join('')}`);
    },
    rendu() { this.maj(); } });

  /* ================= DIPLÔMES ET VACCINS ================= */
  const TYPES = ['BAFA', 'BAFD', 'Stage BAFA en cours', 'Autre diplôme d\'animation', 'PSC1 ou équivalent', 'Surveillant/e de baignade', 'BNSSA', 'Permis de conduire', 'Vaccin DTP (diphtérie, tétanos, polio)', 'Carte professionnelle (sport)', 'Contrat signé'];
  const etatPiece = (A, x) => { const j = A.isoDay(new Date()), f = A.sej().end || j; if (!x.vu) return ['mal', 'original à voir']; if (x.fin && x.fin < j) return ['mal', 'expiré']; if (x.fin && x.fin < f) return ['mal', 'expire pendant le séjour']; if (x.fin && A.parseDay(x.fin) - Date.now() < 60 * JOUR) return ['', 'expire bientôt']; return ['bon', 'en règle']; };
  const alertesDip = (A) => { const l = A.lire('diplomes', []), r = []; A.team().forEach((m) => { const x = l.filter((y) => y.m === m.id); if (!x.some((y) => /DTP/.test(y.t))) r.push(`${A.firstName(m.n)} : justificatif de vaccination DTP à demander`); x.forEach((y) => { const [k, t] = etatPiece(A, y); if (k === 'mal') r.push(`${A.firstName(m.n)} : ${y.t}, ${t}`); }); m.q.filter((q) => /BAF|Surveillant|BNSSA|PSC1|Permis/.test(q)).forEach((q) => { const c0 = A.norm(q).slice(0, 5); if (!x.some((y) => A.norm(y.t).includes(c0) || (/stag/.test(A.norm(q)) && /stage/i.test(y.t)))) r.push(`${A.firstName(m.n)} : ${q} annoncé, justificatif à voir`); }); }); return r; };
  outil('diplomes', 'gestion', 'sprout', 'd', 'Diplômes et vaccins', 'Ce que l\'équipe doit présenter, ce qui expire, ce qui manque.', {
    init(p, A) {
      const S = A.store, esc = A.esc; let l = S.get('diplomes', []);
      p.innerHTML = `<div class="px"><div class="px-2">${c('Ajouter un justificatif', `<label>Personne<select id="diM"></select></label><label>Document<select id="diT">${opts(TYPES)}</select></label><label>Valable jusqu'au (si date de fin)<input type="date" id="diF"></label><label class="ligne"><input type="checkbox" id="diV"> J'ai vu l'original</label>${btn('diA', 'Ajouter')}<p class="tiny">N'enregistre pas de photo du carnet de santé : note seulement que tu l'as vu.</p>`)}${c('À régler', '<ul class="px-li" id="diR"></ul>')}</div>${c('Par personne', '<div id="diL"></div>')}<p class="tiny">Toute personne qui participe à l'accueil fournit, avant de commencer, un document montrant qu'elle est à jour des vaccinations obligatoires (article R227-8 du code de l'action sociale). En cas de doute sur un vaccin ou un rappel, demande à un médecin.</p></div>`;
      const s = () => { S.set('diplomes', l); this.maj(); };
      this.maj = () => {
        const eq = A.team(), v = A.$('#diM').value; A.$('#diM').innerHTML = opts(eq.map((m) => [m.id, esc(m.n)]), v) || '<option value="">Équipe vide</option>'; const al = alertesDip(A);
        A.$('#diR').innerHTML = al.map((t) => `<li class="mal"><span>${esc(t)}</span></li>`).join('') || (eq.length ? '<li class="bon"><span>Tout est en règle</span></li>' : vide('Remplis d\'abord « Mon équipe ».'));
        A.$('#diL').innerHTML = eq.map((m) => `<h4 style="margin:12px 0 6px">${esc(m.n)}</h4><ul class="px-li">${l.filter((x) => x.m === m.id).map((x) => { const [k, t] = etatPiece(A, x); return `<li class="${k}"><span>${esc(x.t)}<small>${t}${x.fin ? `, jusqu'au ${x.fin.split('-').reverse().join('/')}` : ''}</small></span>${x.vu ? '' : `<button type="button" class="px-x" data-v="${x.id}">Vu</button>`}<button type="button" class="px-x" data-x="${x.id}" aria-label="Supprimer">✕</button></li>`; }).join('') || vide('Rien de noté.')}</ul>`).join('');
      };
      A.$('#diA').onclick = () => { const m = A.$('#diM').value; if (!m) return A.toast('Ajoute d\'abord l\'équipe'); l.push({ id: A.uid(), m, t: A.$('#diT').value, fin: A.$('#diF').value, vu: A.$('#diV').checked }); A.$('#diF').value = ''; A.$('#diV').checked = false; s(); };
      p.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) { l = l.map((x) => (x.id === b.dataset.v ? { ...x, vu: true } : x)); s(); } else if (b.dataset.x) { l = l.filter((x) => x.id !== b.dataset.x); s(); } });
    },
    rendu() { this.maj(); } });
  RAPPELS.push((A) => { if (A.role() !== 'd' || !A.team().length) return []; const n = alertesDip(A).length; return n ? [['', `${A.plural(n, 'justificatif')} de l'équipe à vérifier`, 'diplomes']] : []; });

  /* ================= EXERCICES D'ÉVACUATION ================= */
  outil('evacuation', 'sante', 'alert', 'ad', 'Exercice d\'évacuation', 'Chronomètre, enfants comptés, remarques, et la feuille pour le registre.', {
    init(p, A) {
      const S = A.store, esc = A.esc, $ = A.$; let l = S.get('evacuations', []), t0 = 0, iv = null, fin = 0;
      const mmss = (s) => `${Math.floor(s / 60)} min ${A.pad(s % 60)} s`;
      p.innerHTML = `<div class="px"><div class="px-2">${c('1. Chronomètre', `<div class="px-gros" id="evT" role="timer">0:00</div>${btn('evG', 'Alarme : démarrer')}<p class="tiny">Arrête quand le dernier groupe est compté au point de rassemblement.</p>`)}
        ${c('2. Résultat', `<div class="px-l"><label>Enfants attendus<input type="number" id="evN" min="0"></label><label>Enfants comptés<input type="number" id="evC" min="0"></label></div><div class="px-l"><label>Adultes comptés<input type="number" id="evA" min="0"></label><label>Type<select id="evY">${opts(['De jour, prévenu', 'De jour, surprise', 'De nuit', 'Alarme réelle'])}</select></label></div><label>Point de rassemblement<input type="text" id="evP" maxlength="60"></label><label>Remarques<textarea id="evR" rows="3" placeholder="Porte bloquée, alarme pas entendue au 2e étage, enfant resté aux toilettes…"></textarea></label>${btn('evS', 'Enregistrer')}`)}</div>
        <div class="px-2">${c('Avant', li(['Préviens la direction, le gestionnaire du lieu et l\'équipe de nuit.', 'Montre aux enfants le chemin, le signal et le point de rassemblement, de jour.', 'Un adulte ouvre, un adulte ferme la marche et vérifie toilettes et douches.', 'Repère qui a besoin d\'aide : fauteuil, plâtre, petits, sommeil lourd, peur du bruit.', 'Sors avec la liste d\'appel, la trousse et un téléphone.']))}${c('Pendant et après', li(['On laisse ses affaires, on marche, on se tient au mur.', 'Portes et fenêtres fermées, personne dans l\'ascenseur.', 'Compte par groupe, puis le total. Personne ne rentre avant le feu vert.', 'Félicite, laisse parler ceux qui ont eu peur.', 'Reporte l\'exercice au registre de sécurité du bâtiment.']))}</div>
        ${c('Exercices faits', `<ul class="px-li" id="evL"></ul><div class="px-b">${btn('evI', 'Imprimer pour le registre', 'ghost')}</div>`)}
        <p class="tiny">Fais un exercice tout au début du séjour, et refais-le si un nouveau groupe arrive. Demande au gestionnaire du lieu ce que prévoit son registre de sécurité.</p></div>`;
      const g = $('#evG');
      this.maj = () => { if (!$('#evN').value) $('#evN').value = A.kids().length || ''; $('#evL').innerHTML = l.slice().reverse().map((x) => `<li class="${x.c === x.n ? 'bon' : 'mal'}"><span>${heure(x.t)}, ${mmss(x.s)}<small>${esc(x.y)}, ${x.c} enfants comptés sur ${x.n}${x.r ? '. ' + esc(x.r) : ''}</small></span><button type="button" class="px-x" data-x="${x.id}" aria-label="Supprimer">✕</button></li>`).join('') || vide('Aucun exercice noté.'); };
      g.onclick = () => { if (!t0) { t0 = Date.now(); fin = 0; g.firstChild.textContent = 'Tout le monde est compté : arrêter'; clearInterval(iv); iv = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), z = $('#evT'); if (!z) return clearInterval(iv); z.textContent = `${Math.floor(s / 60)}:${A.pad(s % 60)}`; }, 250); } else { fin = Math.floor((Date.now() - t0) / 1000); t0 = 0; clearInterval(iv); g.firstChild.textContent = 'Recommencer'; $('#evC').focus(); } };
      $('#evS').onclick = () => { if (!fin) return A.toast('Lance et arrête d\'abord le chronomètre'); if ($('#evC').value === '') return A.toast('Note le nombre d\'enfants comptés'); const x = { id: A.uid(), t: Date.now(), s: fin, n: +$('#evN').value || 0, c: +$('#evC').value, a: +$('#evA').value || 0, y: $('#evY').value, p: $('#evP').value.trim(), r: $('#evR').value.trim() }; l.push(x); S.set('evacuations', l); fin = 0; $('#evR').value = $('#evC').value = ''; $('#evT').textContent = '0:00'; g.firstChild.textContent = 'Alarme : démarrer'; this.maj(); A.toast(x.c === x.n ? 'Exercice enregistré' : 'Le compte n\'est pas bon : cherche pourquoi avant de rentrer'); };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (b && confirm('Supprimer cet exercice ?')) { l = l.filter((x) => x.id !== b.dataset.x); S.set('evacuations', l); this.maj(); } });
      $('#evI').onclick = () => { if (!l.length) return A.toast('Aucun exercice à imprimer'); A.printPage('Exercices d\'évacuation', `<h1>Exercices d'évacuation</h1><p class="muted">${esc(A.sej().name || '')} ${esc(A.sej().place || '')}</p><table><tr><th>Date</th><th>Type</th><th>Durée</th><th>Enfants</th><th>Adultes</th><th>Rassemblement</th><th>Remarques</th></tr>${l.map((x) => `<tr><td>${heure(x.t)}</td><td>${esc(x.y)}</td><td>${mmss(x.s)}</td><td>${x.c} / ${x.n}</td><td>${x.a || ''}</td><td>${esc(x.p)}</td><td>${esc(x.r)}</td></tr>`).join('')}</table><p>Signature :</p>`); };
    },
    rendu() { this.maj(); } });
  RAPPELS.push((A) => (A.role() !== 'a' && A.sejJ() >= 1 && A.sejJ() <= A.sejDays() && !A.lire('evacuations', []).length ? [['mal', 'Aucun exercice d\'évacuation noté', 'evacuation']] : []));

  /* ================= CARTE DU CENTRE ================= */
  const SYM = [['🚩', 'Rassemblement'], ['🧯', 'Extincteur'], ['🚰', 'Point d\'eau'], ['🚻', 'Toilettes'], ['🏥', 'Infirmerie'], ['🍽️', 'Réfectoire'], ['🛏️', 'Chambres'], ['🎨', 'Salle d\'activité'], ['⚽', 'Terrain'], ['🔥', 'Feu de camp'], ['🌳', 'Forêt'], ['🏊', 'Baignade'], ['🚪', 'Sortie'], ['🚗', 'Parking'], ['⚠️', 'Danger'], ['☎️', 'Téléphone, réseau']];
  const TRAITS = [['limite', 'Limite à ne pas passer', '#c4203f'], ['chemin', 'Chemin', '#8a6d3b'], ['bat', 'Bâtiment', '#445068'], ['eau', 'Eau', '#2b7fc4']];
  outil('carte', 'sejour', 'map', 'ad', 'Carte du centre', 'Dessine les limites, les points d\'eau, les extincteurs et le rassemblement.', {
    init(p, A) {
      const S = A.store, esc = A.esc, $ = A.$, W = 800, H = 600; let d = S.get('carte', { o: [], f: '' }), mode = 's:0', cours = null, sel = null, glisse = null;
      p.innerHTML = `<div class="px"><p class="px-note" id="caA" aria-live="polite"></p><div class="ca-outils" id="caO" role="group" aria-label="Outils de dessin"></div><div class="ca-zone"><svg id="caS" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte du centre"></svg></div>
        <div class="px-b">${btn('caFin', 'Terminer le tracé')}<button type="button" class="link-btn" id="caU">Annuler le dernier</button><button type="button" class="link-btn" id="caD">Supprimer l'élément choisi</button><button type="button" class="link-btn" id="caN">Nommer l'élément choisi</button></div>
        <div class="px-2">${c('Légende', '<div id="caL"></div>')}${c('Fond et impression', `<label>Photo d'un plan affiché, pour dessiner dessus<input type="file" id="caF" accept="image/*"></label><div class="px-b">${btn('caI', 'Imprimer la carte')}<button type="button" class="link-btn" id="caX">Retirer la photo</button><button type="button" class="link-btn" id="caZ">Effacer la carte</button></div><p class="tiny">La carte reste après l'effacement du séjour : elle servira la prochaine fois.</p>`)}</div></div>`;
      const chemin = (o) => o.p.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('') + (o.k === 'bat' || o.k === 'eau' ? 'Z' : ''), coul = (k) => (TRAITS.find((t) => t[0] === k) || TRAITS[0])[2];
      const dess = (o, s) => (o.p ? `<g data-id="${o.id}"${s ? ' class="ca-sel"' : ''}><path d="${chemin(o)}" fill="${o.k === 'bat' || o.k === 'eau' ? coul(o.k) + '44' : 'none'}" stroke="${coul(o.k)}" stroke-width="${o.k === 'chemin' ? 9 : 6}" stroke-linejoin="round" stroke-linecap="round"${o.k === 'limite' ? ' stroke-dasharray="16 12"' : ''}/>${o.n ? `<text x="${o.p.reduce((a, b) => a + b[0], 0) / o.p.length}" y="${o.p.reduce((a, b) => a + b[1], 0) / o.p.length}" text-anchor="middle" font-size="22" font-weight="700" fill="#1f2937" stroke="#fff" stroke-width="5" paint-order="stroke">${esc(o.n)}</text>` : ''}</g>` : `<g data-id="${o.id}"${s ? ' class="ca-sel"' : ''}><circle cx="${o.x}" cy="${o.y}" r="25" fill="#fff" stroke="#1f2937" stroke-width="2"/><text x="${o.x}" y="${o.y + 11}" text-anchor="middle" font-size="30">${SYM[o.s][0]}</text>${o.n ? `<text x="${o.x}" y="${o.y + 47}" text-anchor="middle" font-size="19" font-weight="700" fill="#1f2937" stroke="#fff" stroke-width="5" paint-order="stroke">${esc(o.n)}</text>` : ''}</g>`);
      const dedans = (avecSel) => `<rect width="${W}" height="${H}" fill="#f3f7ea"/>${d.f ? `<image href="${d.f}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" opacity=".55"/>` : ''}` + d.o.slice().sort((a, b) => !!b.p - !!a.p).map((o) => dess(o, avecSel && o.id === sel)).join('');
      const legende = () => { const u = [...new Set(d.o.filter((o) => !o.p).map((o) => o.s))], t = TRAITS.filter(([k]) => d.o.some((o) => o.k === k)); return u.map((s) => `<span>${SYM[s][0]} ${SYM[s][1]}</span>`).join('') + t.map(([, n, col]) => `<span><i style="background:${col}"></i> ${n}</span>`).join(''); };
      const sauve = () => { S.set('carte', d); this.maj(); };
      this.maj = () => {
        $('#caO').innerHTML = `<button type="button" class="px-x" data-m="main" aria-pressed="${mode === 'main'}">✋ Choisir, déplacer</button>` + TRAITS.map(([k, n, col]) => `<button type="button" class="px-x" data-m="t:${k}" aria-pressed="${mode === 't:' + k}"><i style="background:${col}"></i> ${n}</button>`).join('') + SYM.map(([e, n], i) => `<button type="button" class="px-x" data-m="s:${i}" aria-pressed="${mode === 's:' + i}">${e} ${n}</button>`).join('');
        $('#caS').innerHTML = dedans(true) + (cours ? dess(cours) + cours.p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${coul(cours.k)}"/>`).join('') : '');
        $('#caL').innerHTML = `<div class="ca-leg">${legende() || vide('La carte est vide.')}</div>`; $('#caFin').hidden = !cours; $('#caD').hidden = $('#caN').hidden = !sel;
        $('#caA').textContent = mode === 'main' ? 'Touche un élément pour le choisir. Fais glisser un symbole pour le déplacer.' : mode[0] === 's' ? `Touche la carte pour poser : ${SYM[+mode.slice(2)][1].toLowerCase()}.` : 'Touche la carte point par point, puis « Terminer le tracé ».';
      };
      const pt = (e) => { const r = $('#caS').getBoundingClientRect(); return [Math.round(A.clamp((e.clientX - r.left) / r.width * W, 0, W)), Math.round(A.clamp((e.clientY - r.top) / r.height * H, 0, H))]; };
      const termine = () => { if (cours && cours.p.length > 1) { const { ...o } = cours; d.o.push(o); sel = o.id; cours = null; sauve(); } else { cours = null; this.maj(); } };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { if (cours) termine(); mode = b.dataset.m; sel = null; this.maj(); } });
      $('#caS').addEventListener('pointerdown', (e) => {
        const q = pt(e);
        if (mode === 'main') { const g = e.target.closest('[data-id]'); sel = g ? g.dataset.id : null; const o = d.o.find((x) => x.id === sel); if (o && !o.p) { glisse = o; $('#caS').setPointerCapture(e.pointerId); } this.maj(); }
        else if (mode[0] === 's') { const o = { id: A.uid(), s: +mode.slice(2), x: q[0], y: q[1], n: '' }; d.o.push(o); sel = o.id; sauve(); }
        else { cours = cours || { id: A.uid(), k: mode.slice(2), p: [], n: '' }; cours.p.push(q); this.maj(); }
      });
      $('#caS').addEventListener('pointermove', (e) => { if (!glisse) return; [glisse.x, glisse.y] = pt(e); this.maj(); }); $('#caS').addEventListener('pointerup', () => { if (glisse) { glisse = null; sauve(); } });
      $('#caFin').onclick = termine; $('#caU').onclick = () => { if (cours) { cours.p.pop(); if (!cours.p.length) cours = null; this.maj(); } else { d.o.pop(); sel = null; sauve(); } };
      $('#caD').onclick = () => { d.o = d.o.filter((o) => o.id !== sel); sel = null; sauve(); }; $('#caN').onclick = () => { const o = d.o.find((x) => x.id === sel); if (!o) return; const n = prompt('Nom affiché sur la carte :', o.n || ''); if (n != null) { o.n = n.trim().slice(0, 30); sauve(); } };
      $('#caZ').onclick = () => { if (confirm('Effacer toute la carte ?')) { d = { o: [], f: '' }; sel = cours = null; sauve(); } }; $('#caX').onclick = () => { d.f = ''; sauve(); };
      $('#caF').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { const b = await createImageBitmap(f), r = Math.min(1, 1000 / Math.max(b.width, b.height)), k = document.createElement('canvas'); k.width = b.width * r; k.height = b.height * r; k.getContext('2d').drawImage(b, 0, 0, k.width, k.height); d.f = k.toDataURL('image/jpeg', .6); sauve(); } catch (x) { A.toast('Image illisible'); } e.target.value = ''; };
      $('#caI').onclick = () => { if (!d.o.length) return A.toast('La carte est vide'); A.printPage('Carte du centre', `<h1>${esc(A.sej().place || 'Le centre')}</h1><svg viewBox="0 0 ${W} ${H}" style="width:100%;border:2px solid #b9a77f;border-radius:10px">${dedans(false)}</svg><div style="columns:2;font-size:17px;margin-top:12px">${legende().replace(/<span>/g, '<p style="margin:4px 0">').replace(/<\/span>/g, '</p>').replace(/<i style="/g, '<i style="display:inline-block;width:26px;height:6px;vertical-align:middle;')}</div>`); };
    },
    rendu() { this.maj(); } });

  /* ================= RÉUNION DE CRISE ================= */
  const SC = [
    { t: 'Orage pendant le bivouac', s: '14 ados et 3 adultes dorment sous tente à 40 minutes du centre.', e: [
      ['22 h 10', 'L\'équipe du bivouac appelle : éclairs au loin, vent qui se lève. Le téléphone a 20 % de batterie.', ['Qui décide, et sur quels critères ?', 'On rentre, on s\'abrite, on attend ?', 'Qui reste joignable toute la nuit ?'], ['Un abri en dur ou un véhicule passe avant le confort et le matériel.', 'Une seule personne décide. L\'autre garde la ligne et note les heures.', 'On économise la batterie : un point toutes les 10 minutes, pas plus.']],
      ['22 h 40', 'L\'orage est à moins de 3 km. Un ado panique et refuse de sortir de sa tente. Le minibus n\'a que 8 places.', ['Qui part d\'abord ? Avec quel adulte ?', 'Qui reste avec celui qui panique ?', 'Comment compter à chaque étape ?'], ['On compte avant de partir, à la montée et à l\'arrivée, avec la même liste.', 'Aucun groupe de jeunes ne reste sans adulte entre deux trajets.', 'On quitte les tentes : ce n\'est pas un abri contre la foudre.']],
      ['23 h 30', 'Tout le monde est rentré, trempé. Une mère, prévenue par un message de son fils, appelle, très inquiète.', ['Que lui dit-on, et qui le dit ?', 'Prévient-on les autres familles ce soir ?', 'Que fait-on pour les ados avant de dormir ?'], ['On donne des faits : tout le monde est au centre, compté, au chaud.', 'Un message commun et court évite les rumeurs.', 'Vêtements secs, boisson chaude, un temps pour parler, puis on note tout au cahier.']]] },
    { t: 'Mal de ventre au réfectoire', s: '60 enfants, repas pris à midi au centre.', e: [
      ['16 h 00', 'Trois enfants vomissent en une heure. Un quatrième se plaint du ventre.', ['Qui s\'occupe des malades, qui garde le groupe ?', 'Qui appelle-t-on ?', 'Que garde-t-on du repas ?'], ['Appel au 15 pour un avis dès que plusieurs enfants sont touchés.', 'On isole les malades avec un adulte, on fait boire par petites gorgées selon l\'avis médical.', 'On garde les restes au froid, avec le menu et les étiquettes. On ne jette rien.']],
      ['17 h 15', 'Ils sont maintenant neuf, et une animatrice aussi. Le dîner est prévu à 19 h.', ['Que sert-on ce soir ?', 'Qui remplace l\'animatrice ?', 'Quelles autorités prévenir ?'], ['Plusieurs cas semblables après un repas : l\'organisateur prévient l\'ARS et les services de l\'État.', 'On ne sert plus rien de la cuisine avant l\'avis des services.', 'On tient une liste : nom, heure, signes, ce qui a été mangé.']],
      ['18 h 30', 'Des enfants ont écrit à leurs parents. Un journaliste local appelle le centre.', ['Qui répond à la presse ?', 'Que dit-on aux familles, et dans quel ordre ?'], ['Seul l\'organisateur parle à la presse.', 'On appelle d\'abord les familles des malades, puis on écrit aux autres.', 'Jamais de nom, jamais de cause supposée.']]] },
    { t: 'Une parole grave', s: 'Une enfant de 10 ans se confie à un animateur au moment du coucher.', e: [
      ['21 h 15', 'Elle dit qu\'un adulte de sa famille lui fait du mal. Elle demande à l\'animateur de garder le secret.', ['Que répond l\'animateur ?', 'Qui doit savoir ce soir, et qui ne doit pas ?'], ['On croit, on écoute, on remercie. On ne promet pas le secret.', 'On ne fait pas d\'interrogatoire : pas de questions qui suggèrent une réponse.', 'On note ses mots exacts. La direction est prévenue tout de suite, personne d\'autre.']],
      ['21 h 45', 'La directrice est prévenue. Le retour chez les parents est dans quatre jours.', ['Qui appelle-t-on pour un conseil ?', 'Prévient-on la famille ?', 'Qui reste auprès d\'elle ?'], ['Le 119 répond jour et nuit et conseille aussi les professionnels.', 'On n\'alerte pas la famille si l\'un de ses membres est mis en cause : on suit les consignes du 119 et des autorités.', 'Danger immédiat : 17 ou 112.']],
      ['Le lendemain', 'L\'animateur est bouleversé. D\'autres enfants posent des questions.', ['Comment soutenir l\'animateur ?', 'Que dit-on aux enfants ?', 'Quelles traces garder, et où ?'], ['Un temps d\'écoute avec la direction, et un relais s\'il en a besoin.', 'Aux enfants : on ne raconte pas ce qui appartient à quelqu\'un.', 'L\'écrit part aux autorités par la direction. Aucune copie dans un groupe de messages.']]] },
    { t: 'Accident pendant une sortie', s: 'Un groupe de 24 à vélo, 3 adultes, sur une voie verte.', e: [
      ['10 h 50', 'Chute à cinq vélos. Une enfant se tient le bras, un autre a perdu connaissance quelques secondes et répond maintenant.', ['Dans quel ordre agit-on ?', 'Qui fait quoi parmi les 3 adultes ?', 'Que dit-on au 15 ?'], ['Protéger la zone, puis alerter, puis secourir.', 'Un adulte aux blessés, un à l\'alerte, un au groupe, à l\'écart.', 'Une perte de connaissance, même courte, se dit au 15 dès le début de l\'appel.']],
      ['11 h 20', 'Les secours emmènent les deux enfants. Il reste 22 enfants choqués et 18 km à faire.', ['Qui part avec les blessés ?', 'Comment rentre le groupe ?', 'Combien d\'adultes faut-il ?'], ['Un adulte accompagne les enfants, avec leurs fiches sanitaires.', 'On fait venir un renfort et un transport : on ne repart pas à vélo.', 'On recompte le groupe après le départ des secours.']],
      ['12 h 30', 'L\'hôpital garde un enfant en observation. Sa famille ne répond pas.', ['Qui rappelle, et quand ?', 'Qui déclare l\'accident, à qui ?', 'Que fait le groupe cet après-midi ?'], ['On rappelle à intervalles notés, puis les autres contacts de la fiche.', 'L\'organisateur déclare un accident grave aux services de l\'État et à son assurance.', 'Un après-midi calme, avec un temps pour raconter ou dessiner.']]] },
    { t: 'La moitié de l\'équipe est malade', s: 'Séjour de 48 enfants, 6 animateurs et animatrices.', e: [
      ['7 h 00', 'Trois personnes ont de la fièvre. Une grande sortie est prévue à 9 h, le car est réservé.', ['Le taux d\'encadrement tient-il ?', 'Maintient-on la sortie ?', 'Qui peut venir en renfort ?'], ['On compte d\'abord : enfants, adultes valides, diplômes.', 'Sous le taux, on ne part pas. Annuler vaut mieux qu\'improviser.', 'L\'organisateur cherche un renfort. Toute personne qui encadre doit être déclarée.']],
      ['10 h 00', 'Deux enfants ont de la fièvre à leur tour. Les autres s\'ennuient et sont déçus.', ['Où installe-t-on les malades ?', 'Quel programme avec trois adultes ?'], ['Une pièce à part, un adulte désigné, un avis médical.', 'De grands ateliers dans un seul lieu demandent moins d\'adultes que des petits groupes dispersés.', 'On dit la vérité aux enfants : la sortie est reportée, voici pourquoi.']],
      ['20 h 00', 'Le renfort arrive demain midi. Il faut tenir la nuit.', ['Qui dort où ?', 'Qui réveille-t-on en cas de souci ?', 'Que faut-il écrire ce soir ?'], ['On organise des tours pour que chacun dorme.', 'Un numéro d\'astreinte est affiché, téléphone allumé.', 'Cahier de bord, traitements donnés, transmissions pour le renfort.']]] },
  ];
  outil('reunion-crise', 'sante', 'team', 'ad', 'Simuler une crise en équipe', 'Un cas inventé, des étapes chronométrées, et l\'équipe décide ensemble.', {
    init(p, A) {
      const esc = A.esc, RO = ['Décide', 'Téléphone', 'Garde le groupe', 'S\'occupe de l\'enfant ou des enfants concernés', 'Note les heures et les décisions', 'Observe et fera le bilan']; let s = null, i = 0, roles = [], notes = [], vu = false, fin = 0, iv = null;
      const choix = () => { clearInterval(iv); s = null; p.innerHTML = `<div class="px">${c('Comment ça marche', li(['Réunis l\'équipe autour du téléphone, 20 à 30 minutes.', 'Chacun reçoit un rôle. Lis chaque étape à voix haute.', 'L\'équipe décide avant la fin du temps, puis compare avec les repères.', 'Tout est inventé. Évite un cas trop proche de ce qu\'un membre de l\'équipe a vécu.']))}<div class="px-2">${SC.map((x, j) => c(x.t, `<p>${x.s}</p><button type="button" class="kbtn kbtn-ghost" data-s="${j}"><span>Jouer ce cas</span></button>`)).join('')}</div></div>`; };
      const etape = () => {
        const [h, t, q, r] = s.e[i]; clearInterval(iv); vu = false; fin = Date.now() + 5 * 6e4;
        p.innerHTML = `<div class="px"><div class="px-b"><b>${esc(s.t)}</b><span>Étape ${i + 1} sur ${s.e.length}</span><button type="button" class="link-btn" data-stop>Arrêter</button></div><details class="px-c"${i ? '' : ' open'}><summary><b>Les rôles</b></summary><ul class="px-li">${roles.map(([a, b]) => `<li><span><b>${esc(a)}</b><small>${esc(b)}</small></span></li>`).join('')}</ul></details>
          <div class="px-2">${c(h, `<p style="font-size:1.2rem;font-weight:700">${t}</p><div class="px-gros" id="rcT" role="timer">5:00</div>`)}${c('À décider ensemble', li(q) + `<label>Vos décisions<textarea id="rcN" rows="4">${esc(notes[i] || '')}</textarea></label><button type="button" class="kbtn kbtn-primary" data-rep><span>Voir les repères</span></button><div id="rcR"></div>`)}</div></div>`;
        iv = setInterval(() => { const z = p.querySelector('#rcT'); if (!z) return clearInterval(iv); const x = Math.max(0, Math.ceil((fin - Date.now()) / 1000)); z.textContent = x ? `${Math.floor(x / 60)}:${A.pad(x % 60)}` : 'Décidez !'; if (!x) { clearInterval(iv); if (navigator.vibrate) navigator.vibrate(300); } }, 500);
      };
      const bilan = () => { clearInterval(iv); p.innerHTML = `<div class="px">${c('Le bilan', '<p>Un tour de table, une phrase par personne :</p>' + li(['Qu\'est-ce qu\'on a bien fait ?', 'Où a-t-on perdu du temps ?', 'Quel numéro, quelle clé ou quel document nous aurait manqué en vrai ?', 'Qu\'est-ce qu\'on change dès demain ?']) + '<label>Ce qu\'on change<textarea id="rcB" rows="4"></textarea></label><div class="px-b">' + btn('rcI', 'Imprimer le compte rendu') + '<button type="button" class="link-btn" data-stop>Autre cas</button><a class="link-btn" href="#crise">S\'entraîner seul/e</a></div>')}</div>`;
        const cas = s, no = notes.slice(); p.querySelector('#rcI').onclick = () => A.printPage('Simulation de crise', `<h1>Simulation : ${esc(cas.t)}</h1><p class="muted">Exercice sur un cas inventé, le ${A.fmtDate(new Date())}</p>${cas.e.map((x, j) => `<h2>${x[0]}</h2><p>${x[1]}</p><p><b>Décisions :</b> ${esc(no[j] || 'non notées')}</p><p><b>Repères :</b></p><ul>${x[3].map((y) => `<li>${y}</li>`).join('')}</ul>`).join('')}<h2>Ce qu'on change</h2><p>${esc(p.querySelector('#rcB').value) || '…'}</p>`); };
      p.addEventListener('input', (e) => { if (e.target.id === 'rcN') notes[i] = e.target.value; });
      p.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.s) { s = SC[+b.dataset.s]; i = 0; notes = []; const eq = A.shuffle(A.team().map((m) => A.firstName(m.n))); roles = RO.map((r, j) => [r, eq.length ? eq[j % eq.length] : 'à choisir dans l\'équipe']); etape(); }
        else if ('stop' in b.dataset) choix();
        else if ('rep' in b.dataset) { if (!vu) { vu = true; clearInterval(iv); p.querySelector('#rcR').innerHTML = `<div class="px-note"><b>Repères</b>${li(s.e[i][3])}</div>`; b.firstChild.textContent = i < s.e.length - 1 ? 'Étape suivante' : 'Faire le bilan'; } else if (++i < s.e.length) { etape(); p.scrollIntoView(); } else bilan(); }
      });
      choix();
    } });
})();

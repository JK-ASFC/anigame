/* AniGame, Ma colo : travailler à plusieurs.
   Partager avec l'équipe (codes, rôles, effacement), l'écran « Maintenant » et l'import d'une liste d'enfants. */
(() => {
  'use strict';
  const { outil, c, li, btn, vide, opts, heure } = window.COLO_AIDES, CO = window.COFFRE;
  const NOMS = { d: 'Direction', s: 'Assistant/e sanitaire', a: 'Animation' };
  const plus = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return CO.jour(d); };

  /* ================= PARTAGER ================= */
  outil('partage', 'sejour', 'team', 'asd', 'Partager avec l\'équipe', 'Le même séjour sur tous les téléphones, avec un accès différent selon le rôle.', {
    init(p, A) {
      const $ = (s) => p.querySelector(s), esc = A.esc, self = this;
      const lienDe = (code) => `${location.origin}${location.pathname}#rejoindre=${code}`;
      const essai = async (b, f) => { b.disabled = true; try { await f(); } catch (e) { A.toast(e.serveur || !(e instanceof TypeError) ? e.message : 'Pas de réseau : réessaie quand tu es connecté'); } b.disabled = false; };
      const blocCode = () => c('🔒 Code d\'ouverture', CO.protege()
        ? '<p>Un code ferme « Ma colo » sur cet appareil. Il est redemandé après 10 minutes hors de la page. Le bouton 🔒 en haut ferme tout de suite.</p><details><summary>Changer ou retirer le code</summary><label>Code actuel<input type="password" id="paV" inputmode="numeric" maxlength="12" autocomplete="off"></label><label>Nouveau code (6 caractères ou plus)<input type="password" id="paN" inputmode="numeric" maxlength="12" autocomplete="new-password"></label><div class="px-b">' + btn('paCh', 'Changer le code', 'ghost') + (CO.lien() ? '' : '<button type="button" class="link-btn" id="paRe">Retirer le code</button>') + '</div></details>'
        : `<p>Protège les fiches des enfants et la santé : sans le code, les données de cet appareil sont illisibles.</p><div class="px-l"><label>Choisis un code (6 caractères ou plus)<input type="password" id="paN" inputmode="numeric" maxlength="12" autocomplete="new-password"></label><label>Répète le code<input type="password" id="paN2" inputmode="numeric" maxlength="12" autocomplete="new-password"></label></div><p class="px-note">Personne ne peut retrouver ce code à ta place. Note-le dans un endroit sûr.</p>${btn('paOk', 'Poser le code')}`);
      const qui = c('Qui voit quoi', `<div class="px-t"><table><thead><tr><th></th><th>Animation</th><th>Sanitaire</th><th>Direction</th></tr></thead><tbody>${[['Enfants, allergies, groupes, chambres, appel', 1, 1, 1], ['Planning, sorties, suivi du jour, transmissions', 1, 1, 1], ['Traitements, registre des soins, dossiers', 0, 1, 1], ['Cahier de bord, caisse, réunions, stagiaires', 0, 0, 1]].map(([t, ...v]) => `<tr><td>${t}</td>${v.map((x) => `<td>${x ? '✓' : '—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="tiny">Les allergies restent visibles par toute l'équipe : c'est nécessaire à table et en sortie. Un accident noté par un animateur ou une animatrice reste sur son téléphone : il faut le transmettre à la direction.</p>`);
      const qr = (t) => { try { const q = window.qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 3, scalable: true }); } catch (e) { return ''; } };
      const carteCode = (l, r) => (l.codes && l.codes[r] ? `<div class="pa-code"><h4>${NOMS[r]}</h4><details><summary>Afficher le code et le QR</summary><div class="pa-qr">${qr(lienDe(l.codes[r]))}</div><p class="pa-lettres">${CO.joliCode(l.codes[r])}</p><div class="px-b"><button type="button" class="kbtn kbtn-ghost" data-env="${r}"><span>Envoyer le lien</span></button>${r === 'd' ? '' : `<button type="button" class="link-btn" data-neuf="${r}">Remplacer ce code</button>`}</div></details></div>` : '');
      this.dessine = () => {
        const l = CO.lien(), e = CO.etat(), s = A.sej();
        if (!l) {
          const max = plus(110), prop = s.end && s.end >= CO.jour() ? (() => { const d = A.addDays(A.parseDay(s.end), 15); return CO.jour(d) > max ? max : CO.jour(d); })() : plus(30);
          p.innerHTML = `<div class="px">${window.COLO_CODE ? '<p class="px-note">Tu as ouvert une invitation. Pose d\'abord ton code d\'ouverture si ce n\'est pas fait, puis appuie sur « Rejoindre ».</p>' : ''}<div class="px-2">${blocCode()}
            <div class="px">${c('Rejoindre un séjour', `<label>Code de l'équipe<input type="text" id="paJ" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" value="${esc(window.COLO_CODE ? CO.joliCode(CO.netCode(window.COLO_CODE)) : '')}"></label><p class="tiny">Le séjour de l'équipe remplace celui de cet appareil.</p>${btn('paJo', 'Rejoindre')}`)}
            ${c('Partager mon séjour', `<p>Tu deviens la direction du séjour. Tu reçois trois codes à donner : direction, assistant/e sanitaire, animation.</p><label>Effacer tout automatiquement le<input type="date" id="paD" value="${prop}" min="${plus(1)}" max="${plus(119)}"></label>${btn('paCr', 'Partager ce séjour')}`)}</div></div>${qui}
            ${c('Comment c\'est protégé', li(['Tout est chiffré sur ton téléphone avant de partir. Le serveur garde un texte illisible et n\'a pas la clé.', 'Le code de l\'équipe est la clé : ne l\'affiche pas au mur et ne le mets pas dans un groupe où il y a des parents.', 'À la date choisie, le serveur efface tout, et chaque téléphone se vide à sa prochaine ouverture.', 'Demande l\'accord de ton organisateur avant d\'y mettre des données de santé : c\'est lui qui en est responsable.']))}</div>`;
        } else {
          const n = CO.enAttente();
          p.innerHTML = `<div class="px"><div class="px-2">${c('Séjour partagé', `<p><b>${esc(s.name || 'Mon séjour')}</b>, accès <b>${NOMS[l.role]}</b></p><p>${e.ok === false ? '🟠 ' + esc(e.msg) : n ? `🟠 ${A.plural(n, 'élément')} à envoyer` : '🟢 À jour'}${l.le ? ` <small>(dernier échange ${heure(l.le)})</small>` : ''}</p><p>Effacement automatique le <b>${A.fmtDate(A.parseDay(l.expire))}</b>.</p><div class="px-b">${btn('paSy', 'Actualiser maintenant', 'ghost')}${l.role === 'd' ? '' : '<button type="button" class="link-btn" id="paQ">Quitter le séjour sur ce téléphone</button>'}</div>`)}${blocCode()}</div>
            ${l.role === 'd' ? c('Inviter l\'équipe', `<div class="pa-codes">${['a', 's', 'd'].map((r) => carteCode(l, r)).join('')}</div>${l.codes && l.codes.a ? '' : '<p class="px-note">Les autres codes sont sur le téléphone qui a créé le séjour. Tu peux en créer de nouveaux : les anciens ne marcheront plus.</p><div class="px-b"><button type="button" class="kbtn kbtn-ghost" data-neuf="a"><span>Nouveau code animation</span></button><button type="button" class="kbtn kbtn-ghost" data-neuf="s"><span>Nouveau code sanitaire</span></button></div>'}<p class="tiny">Téléphone perdu ou départ d'un membre : remplace le code de son rôle. Les téléphones qui utilisaient l'ancien code se vident dès qu'ils ont du réseau.</p>`) + `<div class="px-2">${c('Date d\'effacement', `<label>Effacer tout le<input type="date" id="paD" value="${l.expire}" min="${plus(0)}" max="${plus(119)}"></label>${btn('paDa', 'Changer la date', 'ghost')}`)}${c('Fin du séjour', '<p>Imprime le registre des soins, le cahier et les comptes, puis efface tout, partout.</p><a class="kbtn kbtn-ko" href="#donnees">Effacer le séjour</a>')}</div>` : ''}${qui}</div>`;
        }
      };
      p.onclick = async (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        const bon = () => { const v = $('#paN').value.trim(); if (v.length < 6) { A.toast('Au moins 6 caractères'); return ''; } if (/^(.)\1+$/.test(v) || '0123456789'.includes(v) || '9876543210'.includes(v)) { A.toast('Trop facile à deviner'); return ''; } return v; };
        if (b.id === 'paOk') { const v = bon(); if (!v) return; if (v !== $('#paN2').value.trim()) return A.toast('Les deux codes sont différents'); return essai(b, async () => { await CO.definirCode(v); A.toast('Code posé : tes données sont chiffrées'); location.reload(); }); }
        if (b.id === 'paCh') { const v = bon(); if (!v) return; return essai(b, async () => { if (!await CO.verifier($('#paV').value.trim())) throw new Error('Code actuel faux'); await CO.definirCode(v); A.toast('Code changé'); self.dessine(); }); }
        if (b.id === 'paRe') return essai(b, async () => { if (!await CO.verifier($('#paV').value.trim())) throw new Error('Code actuel faux'); await CO.retirerCode(); location.reload(); });
        if (b.id === 'paCr') return essai(b, async () => { const d = $('#paD').value; if (!d) throw new Error('Choisis une date d\'effacement'); if (!CO.protege()) throw new Error('Pose d\'abord un code d\'ouverture'); await CO.creer(d); A.toast('Séjour partagé'); location.reload(); });
        if (b.id === 'paJo') return essai(b, async () => {
          if (!CO.protege()) throw new Error('Pose d\'abord un code d\'ouverture');
          if (A.kids().length && !confirm('Les enfants, l\'équipe et la santé déjà saisis sur cet appareil seront remplacés par ceux de l\'équipe. Continuer ?')) return;
          await CO.rejoindre($('#paJ').value); window.COLO_CODE = ''; location.hash = ''; location.reload();
        });
        if (b.id === 'paSy') return essai(b, async () => { await CO.synchroniser(); self.dessine(); });
        if (b.id === 'paQ') { if (confirm('Quitter le séjour et effacer ses données de ce téléphone ? Le reste de l\'équipe garde tout.')) { await CO.quitter(); location.hash = ''; location.reload(); } return; }
        if (b.id === 'paDa') return essai(b, async () => { await CO.changerDate($('#paD').value); A.toast('Date changée'); self.dessine(); });
        if (b.dataset.neuf) { if (!confirm(`Remplacer le code « ${NOMS[b.dataset.neuf]} » ? Les téléphones qui l'utilisent devront entrer le nouveau.`)) return; return essai(b, async () => { await CO.changerCode(b.dataset.neuf); A.toast('Nouveau code prêt'); self.dessine(); }); }
        if (b.dataset.env) { const l = CO.lien(), u = lienDe(l.codes[b.dataset.env]), t = `Rejoins « ${A.sej().name || 'notre séjour'} » sur AniGame (${NOMS[b.dataset.env]}). Garde ce lien pour toi : ${u}`; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else A.toast(await A.copyText(t) ? 'Invitation copiée' : 'Copie impossible'); }
      };
    },
    rendu() { this.dessine(); } });

  /* ================= MAINTENANT ================= */
  const HORAIRES = [['07:30', 'Réveil échelonné'], ['08:00', 'Petit déjeuner'], ['09:30', 'Activités du matin'], ['12:00', 'Repas'], ['13:00', 'Temps calme'], ['14:30', 'Activités de l\'après-midi'], ['16:30', 'Goûter'], ['17:30', 'Douches et temps libre'], ['19:00', 'Repas'], ['20:30', 'Veillée'], ['21:45', 'Coucher']];
  const LIEUX = ['Salle d\'activité', 'Réfectoire', 'Dehors, près du centre', 'Terrain de sport', 'Chambres', 'Infirmerie', 'Piscine', 'En sortie'];
  const PERIME = 6 * 36e5;
  let horloge = null;
  outil('maintenant', 'quotidien', 'clock', 'asd', 'Maintenant', 'Où est chaque groupe, qui est de service, et ce qui vient ensuite.', {
    init(p, A) {
      const S = A.store, esc = A.esc, $ = (s) => p.querySelector(s); let ouvert = '';
      let ou = S.get('lieux', { g: {} }), hor = S.get('horaires', null);
      const min = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; }, hs = () => (hor || HORAIRES.map(([h, t]) => ({ id: h, h, t }))).slice().sort((a, b) => a.h.localeCompare(b.h));
      const groupes = () => { const g = A.grp(), s = g.sets.find((x) => x.id === g.cur) || g.sets[0]; const l = s ? s.groups.map((x) => ({ k: `${s.id}|${x.id}`, n: `${x.e} ${x.n}`, nb: A.kids().filter((k) => s.place[k.id] === x.id).length, ref: x.ref || [] })).filter((x) => x.nb) : []; return l.length ? l : [{ k: 'tous', n: '🏕️ Tout le groupe', nb: A.kids().length, ref: [] }]; };
      p.innerHTML = '<div class="px"><div class="ma-haut"><span class="px-gros" id="maH" role="timer"></span><div id="maS"></div></div><div class="ma-g" id="maG"></div><div class="px-2"><div class="px-c"><h3>De service</h3><div id="maQ"></div></div><div class="px-c"><h3>À ne pas oublier</h3><ul class="px-li" id="maF"></ul></div></div><details class="px-c"><summary><b>Horaires de la journée</b></summary><div id="maL"></div></details></div>';
      const carte = (g) => {
        const x = ou.g[g.k], vieux = x && Date.now() - x.t > PERIME, noms = x ? (x.qui || []).map((i) => A.memberById(i)).filter(Boolean).map((m) => esc(A.firstName(m.n))) : [];
        if (ouvert === g.k) {
          const pt = A.planToday(), act = pt ? pt.acts.join(' + ').split(' + ').filter((y) => y && y !== '—') : [], v = x || { ou: '', quoi: '', qui: g.ref, fin: '' };
          return `<form class="px-c ma-carte" data-form="${g.k}"><h3>${esc(g.n)}</h3><label>Où<input name="ou" list="maOu" value="${esc(v.ou)}" maxlength="50" required></label><label>Quoi<input name="quoi" list="maQuoi" value="${esc(v.quoi)}" maxlength="60"></label><label>Jusqu'à<input name="fin" type="time" value="${esc(v.fin || '')}"></label><fieldset class="ma-qui"><legend>Avec</legend>${A.team().map((m) => `<label><input type="checkbox" name="qui" value="${m.id}"${(v.qui || []).includes(m.id) ? ' checked' : ''}> ${esc(A.firstName(m.n))}</label>`).join('') || '<small>Ajoute l\'équipe dans « Mon équipe ».</small>'}</fieldset><div class="px-b"><button class="kbtn kbtn-primary" type="submit"><span>Enregistrer</span></button><button type="button" class="link-btn" data-annule>Annuler</button></div>
            <datalist id="maOu">${[...new Set([...Object.values(ou.g).map((y) => y.ou), ...LIEUX])].map((y) => `<option value="${esc(y)}">`).join('')}</datalist><datalist id="maQuoi">${act.map((y) => `<option value="${esc(y)}">`).join('')}</datalist></form>`;
        }
        const tard = x && !vieux && x.fin && min(A.hhmm()) > min(x.fin);
        return `<button type="button" class="px-c ma-carte${tard ? ' tard' : ''}${!x || vieux ? ' vide' : ''}" data-ouvre="${g.k}"><span class="ma-n">${esc(g.n)} <small>${A.plural(g.nb, 'enfant')}</small></span>${x && !vieux ? `<b>${esc(x.ou)}</b><span>${esc(x.quoi || '')}</span><small>${noms.length ? 'avec ' + noms.join(', ') : 'encadrement non noté'}${x.fin ? `, jusqu'à ${esc(x.fin)}${tard ? ' (dépassé)' : ''}` : ''}</small><small>noté ${heure(x.t)}</small>` : '<b>Où est ce groupe ?</b><small>Touche pour le noter</small>'}</button>`;
      };
      this.dessine = () => {
        const l = hs(), m = min(A.hhmm()); let i = -1; l.forEach((x, j) => { if (min(x.h) <= m) i = j; });
        const pt = A.planToday(), suiv = l[i + 1], act = (t) => { if (!pt) return ''; const s = /matin/i.test(t) ? 0 : /apr[èe]s-midi/i.test(t) ? 1 : /veill/i.test(t) ? 2 : -1; return s >= 0 && pt.acts[s] && pt.acts[s] !== '—' ? ` : ${pt.acts[s]}` : ''; };
        $('#maH').textContent = A.hhmm();
        $('#maS').innerHTML = `${i >= 0 ? `<p><b>${esc(l[i].t + act(l[i].t))}</b> depuis ${l[i].h}</p>` : '<p><b>La nuit</b></p>'}<p>Ensuite : ${suiv ? `<b>${esc(suiv.t + act(suiv.t))}</b> à ${suiv.h}, dans ${min(suiv.h) - m} min` : '<b>la nuit</b>'}</p>`;
        if (!ouvert || !$('#maG form')) $('#maG').innerHTML = groupes().map(carte).join('');
        const j = A.sejJ() - 1, eq = A.team(), svc = A.svc(), dans = j >= 0 && j < (svc.days || 0), off = dans ? eq.filter((x) => A.offOf(x.id).includes(j)) : [], nuit = dans ? eq.filter((x) => A.nightOf(x.id).includes(j)) : [], tel = (x) => (A.telHref(x.tel) ? `<a class="link-btn" href="${esc(A.telHref(x.tel))}">${esc(A.firstName(x.n))}</a>` : esc(A.firstName(x.n)));
        $('#maQ').innerHTML = eq.length ? `<p><b>Présents :</b> ${eq.filter((x) => !off.includes(x)).map(tel).join(', ') || 'personne'}</p>${off.length ? `<p><b>En repos :</b> ${off.map((x) => esc(A.firstName(x.n))).join(', ')}</p>` : ''}<p><b>De garde cette nuit :</b> ${nuit.length ? nuit.map(tel).join(', ') : 'personne de noté'}</p>` : vide('Ajoute les fiches dans « Mon équipe ».');
        const f = [], due = A.trDue(), tr = A.lire('transmissions', []).filter((x) => !x.f), der = A.appel().log[0];
        if (due.total > due.done) f.push(['mal', `${A.plural(due.total - due.done, 'prise')} de traitement à donner aujourd'hui`, 'infirmerie']);
        tr.filter((x) => x.p === 'Urgent').forEach((x) => f.push(['mal', x.x, 'transmissions']));
        const reste = tr.filter((x) => x.p !== 'Urgent').length; if (reste) f.push(['', `${A.plural(reste, 'transmission')} à lire`, 'transmissions']);
        f.push([der && der.ok ? 'bon' : '', der ? `Dernier appel : ${der.c} / ${der.n}, ${der.t}` : 'Aucun appel enregistré', 'appel']);
        (window.COLO_RAPPELS || []).forEach((g) => { try { g(A).forEach((x) => f.push(x)); } catch (e) { console.warn(e); } });
        $('#maF').innerHTML = f.map(([k, t, o]) => `<li class="${k}"><span>${esc(t)}</span><a class="link-btn" href="#${o}">Ouvrir</a></li>`).join('');
        if (!$('#maL').contains(document.activeElement)) $('#maL').innerHTML = l.map((x) => `<div class="ma-h"><input type="time" value="${x.h}" data-hh="${esc(x.id)}" aria-label="Heure"><input type="text" value="${esc(x.t)}" data-ht="${esc(x.id)}" maxlength="50" aria-label="Moment"><button type="button" class="px-x" data-hx="${esc(x.id)}" aria-label="Retirer">✕</button></div>`).join('') + '<button type="button" class="link-btn" data-plus>Ajouter un moment</button>';
      };
      p.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.ouvre) { ouvert = b.dataset.ouvre; $('#maG').innerHTML = groupes().map(carte).join(''); $('#maG [name=ou]').focus(); }
        else if ('annule' in b.dataset) { ouvert = ''; this.dessine(); $('#maG').innerHTML = groupes().map(carte).join(''); }
        else if (b.dataset.hx) { hor = hs().filter((x) => x.id !== b.dataset.hx); S.set('horaires', hor); this.dessine(); }
        else if ('plus' in b.dataset) { hor = [...hs(), { id: A.uid(), h: '10:00', t: 'Nouveau moment' }]; S.set('horaires', hor); this.dessine(); }
      });
      p.addEventListener('change', (e) => { const d = e.target.dataset, id = d.hh || d.ht; if (!id) return; hor = hs().map((x) => (x.id === id ? { ...x, [d.hh ? 'h' : 't']: e.target.value || x.h } : x)); S.set('horaires', hor); e.target.blur(); this.dessine(); });
      p.addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.target); ou.g[e.target.dataset.form] = { ou: f.get('ou').trim(), quoi: f.get('quoi').trim(), fin: f.get('fin'), qui: f.getAll('qui'), t: Date.now() }; S.set('lieux', ou); ouvert = ''; $('#maG').innerHTML = ''; this.dessine(); A.toast('Position notée'); });
      clearInterval(horloge); horloge = setInterval(() => { if (p.isConnected && p.parentNode.classList.contains('active') && !document.hidden) this.dessine(); }, 20000);
    },
    rendu() { this.dessine(); } });

  /* ================= IMPORT D'UNE LISTE ================= */
  /* Lit un .xlsx sans bibliothèque : c'est un zip de fichiers XML */
  async function lireXlsx(buf) {
    const v = new DataView(buf), u = new Uint8Array(buf), td = new TextDecoder(); let f = buf.byteLength - 22;
    while (f >= 0 && v.getUint32(f, true) !== 0x06054b50) f--;
    if (f < 0) throw new Error('Ce fichier n\'est pas un classeur Excel récent (.xlsx).');
    const F = {}; let o = v.getUint32(f + 16, true);
    for (let i = v.getUint16(f + 10, true); i > 0; i--) { const n = v.getUint16(o + 28, true); F[td.decode(u.subarray(o + 46, o + 46 + n))] = { m: v.getUint16(o + 10, true), t: v.getUint32(o + 20, true), d: v.getUint32(o + 42, true) }; o += 46 + n + v.getUint16(o + 30, true) + v.getUint16(o + 32, true); }
    const texte = async (n) => { const e = F[n]; if (!e) return null; const s = e.d + 30 + v.getUint16(e.d + 26, true) + v.getUint16(e.d + 28, true), z = u.subarray(s, s + e.t); if (!e.m) return td.decode(z); return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); };
    const xml = (t) => new DOMParser().parseFromString(t, 'application/xml'), tous = (n, x) => Array.from(n.getElementsByTagNameNS('*', x)), dit = (n) => tous(n, 't').filter((t) => t.parentNode.localName !== 'rPh').map((t) => t.textContent).join('');
    const ss = await texte('xl/sharedStrings.xml'), mots = ss ? tous(xml(ss), 'si').map(dit) : [];
    const cl = xml(await texte('xl/workbook.xml')), rel = xml(await texte('xl/_rels/workbook.xml.rels')), d1904 = tous(cl, 'workbookPr').some((x) => /^(1|true)$/.test(x.getAttribute('date1904')));
    const R = Object.fromEntries(tous(rel, 'Relationship').map((r) => [r.getAttribute('Id'), r.getAttribute('Target')])), feuilles = [];
    for (const s of tous(cl, 'sheet')) {
      const id = s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id'), ch = R[id] || '', t = await texte(ch.startsWith('/') ? ch.slice(1) : 'xl/' + ch); if (!t) continue;
      const lignes = tous(xml(t), 'row').map((r) => { const l = []; let k = 0; tous(r, 'c').forEach((q) => { const ref = /^[A-Z]+/.exec(q.getAttribute('r') || ''); if (ref) k = [...ref[0]].reduce((a, x) => a * 26 + x.charCodeAt(0) - 64, 0) - 1; const ty = q.getAttribute('t'), val = tous(q, 'v')[0]; l[k++] = ty === 's' && val ? mots[+val.textContent] || '' : ty === 'inlineStr' ? dit(q) : val ? val.textContent : ''; }); return Array.from(l, (x) => String(x == null ? '' : x).trim()); }).filter((l) => l.some(Boolean));
      if (lignes.length) feuilles.push({ n: s.getAttribute('name'), l: lignes, d: d1904 ? 1462 : 0 });
    }
    return feuilles;
  }
  function lireCsv(t) {
    t = t.replace(/^﻿/, ''); const un = t.split(/\r?\n/)[0], sep = ['\t', ';', ','].sort((a, b) => un.split(b).length - un.split(a).length)[0], L = [[]]; let q = false, x = '';
    for (let i = 0; i < t.length; i++) { const k = t[i]; if (q) { if (k === '"') { if (t[i + 1] === '"') { x += '"'; i++; } else q = false; } else x += k; } else if (k === '"' && !x) q = true; else if (k === sep) { L[L.length - 1].push(x.trim()); x = ''; } else if (k === '\n') { L[L.length - 1].push(x.trim()); x = ''; L.push([]); } else if (k !== '\r') x += k; }
    L[L.length - 1].push(x.trim()); return [{ n: 'Liste', l: L.filter((l) => l.some(Boolean)), d: 0 }];
  }
  const CHAMPS = [['', 'Ignorer'], ['prenom', 'Prénom'], ['nom', 'Nom'], ['sexe', 'Sexe'], ['naiss', 'Date de naissance'], ['age', 'Âge'], ['al', 'Allergies'], ['dt', 'Régime'], ['pai', 'PAI']];
  outil('import', 'sejour', 'people', 'd', 'Importer les enfants', 'Prends la liste de l\'organisateur en Excel ou CSV et choisis les colonnes.', {
    init(p, A) {
      const $ = (s) => p.querySelector(s), esc = A.esc, N = A.norm; let F = [], fi = 0, tete = 0, col = [], res = [];
      p.innerHTML = `<div class="px">${c('1. Choisis le fichier', `<input type="file" id="imF" accept=".xlsx,.csv,.txt,.tsv" aria-label="Fichier Excel ou CSV"><p class="tiny">Le fichier est lu sur cet appareil. Un ancien .xls ou un fichier Numbers : enregistre-le d'abord en .xlsx ou .csv.</p>`)}<div id="imZ"></div></div>`;
      const devine = (t) => { t = N(t); return /prenom/.test(t) ? 'prenom' : /naiss|ne\(?e?\)? ?le|ddn/.test(t) ? 'naiss' : /^nom|nom de famille|^enfant/.test(t) ? 'nom' : /sexe|genre|civil/.test(t) ? 'sexe' : /^age/.test(t) ? 'age' : /allerg/.test(t) ? 'al' : /regime|aliment|repas/.test(t) ? 'dt' : /\bpai\b/.test(t) ? 'pai' : ''; };
      const date = (s) => {
        s = String(s || '').trim(); let m;
        if ((m = /^(\d{1,2})[/.\- ](\d{1,2})[/.\- ](\d{4}|\d{2})/.exec(s))) return `${m[3].length === 2 ? '20' + m[3] : m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        if ((m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s))) return m[0];
        if (/^\d{5}(\.\d+)?$/.test(s)) return new Date(Math.round((+s + F[fi].d - 25569) * 864e5)).toISOString().slice(0, 10);
        return '';
      };
      const non = (s) => /^(|non|aucune?s?|ras|neant|0|n|-|\/|pas d.*)$/.test(N(s).trim());
      const AL = A.D.allergens, SYN = { Gluten: 'gluten|ble\\b|coeliaque', 'Crustacés': 'crustace|crevette|crabe', 'Œufs': 'oeuf|œuf', Poissons: 'poisson', Arachides: 'arachide|cacahu', Soja: 'soja', Lait: 'lait|lactose|laitier', 'Fruits à coque': 'coque|noix|noisette|amande|pistache|cajou', 'Céleri': 'celeri', Moutarde: 'moutarde', 'Sésame': 'sesame', Sulfites: 'sulfite', Lupin: 'lupin', Mollusques: 'mollusque|moule|huitre' };
      function calcule() {
        const deja = new Set(A.kids().map((k) => N(k.n))), nomme = $('#imN').value;
        res = F[fi].l.slice(tete + 1).map((l) => {
          const g = (k) => col.map((x, i) => (x === k ? l[i] || '' : '')).filter(Boolean).join(', '), av = [];
          let pr = g('prenom'), nom = g('nom'); if (!pr && nom) { const m = nom.split(/\s+/); pr = m.length > 1 && m[0] === m[0].toUpperCase() ? m[m.length - 1] : m[0]; if (m.length > 1) nom = m[0] === pr ? m.slice(1).join(' ') : m[0]; else nom = ''; } if (!pr) return null;
          const n = (nomme === 'p' || !nom ? pr : nomme === 'i' ? `${pr} ${nom[0].toUpperCase()}.` : `${pr} ${nom}`).slice(0, 40);
          const b = date(g('naiss')), age = parseInt(g('age'), 10); if (g('naiss') && !b) av.push('date illisible'); if (!b && !age) av.push('âge à compléter');
          const sx = N(g('sexe')), s = /^(g|m|h|1)/.test(sx) && !/^(mme|mlle)/.test(sx) ? 'G' : /^(f|mme|mlle|2)/.test(sx) ? 'F' : ''; if (!s) av.push('sexe à vérifier');
          const at = g('al'), dt = [], al = []; if (!non(at)) { Object.entries(SYN).forEach(([k, r]) => { if (new RegExp(r).test(N(at)) && AL.includes(k)) al.push(k); }); dt.push(`Allergie notée : ${at}`.slice(0, 80)); av.push('allergie à relire'); }
          const rt = g('dt'), r = N(rt); if (/porc|halal|musulman|casher/.test(r)) dt.push('Sans porc'); if (/veg|sans viande/.test(r)) dt.push('Végétarien'); if (!non(rt) && !/porc|halal|musulman|casher|veg|sans viande|^normal|^classique|^standard/.test(r)) dt.push(rt.slice(0, 40));
          if (g('pai') && !non(g('pai'))) dt.push('PAI');
          return { n, s: s || 'F', a: b ? 0 : age || 9, b, al, dt, av, dbl: deja.has(N(n)) };
        }).filter(Boolean);
        $('#imR').innerHTML = `<p><b>${A.plural(res.filter((x) => !x.dbl).length, 'enfant')}</b> à ajouter${res.some((x) => x.dbl) ? `, ${res.filter((x) => x.dbl).length} déjà dans le groupe (ignorés)` : ''}.</p><div class="px-t"><table><thead><tr><th>Enfant</th><th>Sexe</th><th>Naissance ou âge</th><th>Besoins</th><th>À vérifier</th></tr></thead><tbody>${res.slice(0, 200).map((x) => `<tr${x.dbl ? ' style="opacity:.5"' : ''}><td>${esc(x.n)}</td><td>${x.s}</td><td>${x.b ? x.b.split('-').reverse().join('/') : x.a + ' ans'}</td><td>${esc([...x.al, ...x.dt].join(', '))}</td><td>${esc(x.dbl ? 'déjà présent' : x.av.join(', '))}</td></tr>`).join('')}</tbody></table></div><p class="px-note">Relis chaque allergie avec la fiche sanitaire : le texte du tableau est gardé tel quel, et seules les allergies reconnues servent à l'outil des repas.</p>${btn('imGo', 'Ajouter à Mon groupe')}`;
      }
      const choix = () => {
        const f = F[fi]; tete = Math.max(0, f.l.slice(0, 12).findIndex((l) => l.filter((x) => devine(x)).length >= 2)); col = Array.from({ length: Math.max(...f.l.map((l) => l.length)) }, (_, i) => devine(f.l[tete][i] || ''));
        $('#imZ').innerHTML = `<div class="px">${c('2. Vérifie les colonnes', `${F.length > 1 ? `<label>Feuille<select id="imS">${opts(F.map((x, i) => [String(i), esc(x.n)]), String(fi))}</select></label>` : ''}<div class="px-l">${col.map((x, i) => `<label>${esc(f.l[tete][i] || 'Colonne ' + (i + 1))}<select data-col="${i}">${opts(CHAMPS, x)}</select><small>${esc((f.l[tete + 1] || [])[i] || '')}</small></label>`).join('')}</div><label>Afficher les enfants avec<select id="imN">${opts([['i', 'Prénom et initiale du nom'], ['p', 'Prénom seul'], ['c', 'Prénom et nom']])}</select></label>`)}${c('3. Relis puis ajoute', '<div id="imR"></div>')}</div>`; calcule();
      };
      $('#imF').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { const b = await f.arrayBuffer(); if (/\.xls$/i.test(f.name)) throw new Error('Ancien format .xls : enregistre-le en .xlsx.'); if (/\.xlsx$/i.test(f.name)) F = await lireXlsx(b); else { let t = new TextDecoder('utf-8').decode(b); if (t.includes('�')) t = new TextDecoder('windows-1252').decode(b); F = lireCsv(t); } if (!F.length) throw new Error('Le fichier est vide.'); fi = 0; choix(); } catch (x) { $('#imZ').innerHTML = ''; A.toast(x instanceof TypeError || !x.message ? 'Fichier illisible' : x.message); } };
      p.addEventListener('change', (e) => { if (e.target.dataset.col) { col[e.target.dataset.col] = e.target.value; calcule(); } else if (e.target.id === 'imN') calcule(); else if (e.target.id === 'imS') { fi = +e.target.value; choix(); } });
      p.addEventListener('click', (e) => { if (!e.target.closest('#imGo')) return; const l = res.filter((x) => !x.dbl); if (!l.length) return A.toast('Aucun nouvel enfant'); A.ajouterEnfants(l); $('#imZ').innerHTML = ''; $('#imF').value = ''; A.toast(`${A.plural(l.length, 'enfant')} dans le groupe`); A.go('groupe'); });
    } });
})();

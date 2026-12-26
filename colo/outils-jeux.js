/* AniGame, Ma colo : préparer les jeux (chasse au trésor, fil d'histoire, jeux selon la malle, liste de courses). */
(() => {
  'use strict';
  const { outil, c, btn, vide, opts, nb } = window.COLO_AIDES;
  const JEUX = () => (window.JEUX || []).filter((j) => j.categorie !== 'societe');
  const lienJeu = (A, j) => `<a href="../jeu.html?id=${encodeURIComponent(j.id)}">${A.esc(j.nom)}</a>`;
  const SYM = ['', '', 'Point d\'eau', 'Toilettes', 'Infirmerie', 'Réfectoire', 'Chambres', 'Salle d\'activité', 'Terrain', 'Feu de camp', 'Forêt', '', 'Sortie'];

  /* ================= CHASSE AU TRÉSOR ================= */
  const INDICES = [
    [/refectoire|cantine|cuisine|salle a manger/, ['Ici, les fourchettes font plus de bruit que les oiseaux.', 'On y entre le ventre vide et on en sort en souriant.']],
    [/toilette|wc|sanitaire/, ['Tout le monde y va, personne n\'y joue. La chasse la plus utile du centre s\'y trouve déjà.', 'On frappe avant d\'entrer, et l\'eau y fait un grand tourbillon.']],
    [/infirmerie/, ['Les genoux écorchés connaissent ce chemin par cœur.', 'Ici, les pansements attendent sagement.']],
    [/chambre|dortoir|tente/, ['L\'endroit où l\'on ferme les yeux pour voyager.', 'Des oreillers y attendent la nuit.']],
    [/terrain|stade|city|but/, ['On y court après un ballon qui ne s\'excuse jamais.', 'Les lignes y sont droites, les courses beaucoup moins.']],
    [/foret|bois|arbre|chene|sapin/, ['Mes habitants ont des feuilles mais n\'écrivent jamais.', 'Lève la tête : le plafond y bouge avec le vent.']],
    [/eau|fontaine|robinet|lavabo/, ['Ta gourde me dit merci plusieurs fois par jour.', 'Je coule sans jamais me blesser.']],
    [/feu/, ['Le soir, on y chante en cercle, et les étincelles montent.', 'Des pierres en rond gardent un souvenir de chaleur.']],
    [/parking|sortie|portail|entree/, ['C\'est ici que le séjour a commencé.', 'On y dit bonjour le premier jour et au revoir le dernier.']],
    [/salle|activite|atelier/, ['Les idées y entrent en vrac et en ressortent en couleurs.', 'Colle, papier et rires : tu as déjà deviné.']],
    [/escalier/, ['Je monte et je descends sans bouger.', 'Compte mes marches, tu gagneras du temps.']],
    [/bibli|livre|lecture/, ['Ici, les histoires dorment debout, serrées les unes contre les autres.', 'Mille voyages sans quitter sa chaise.']],
    [/balancoire|jeux|toboggan/, ['Ici, on descend en une seconde ce que l\'on a grimpé en dix.', 'Les pieds y quittent le sol, mais jamais longtemps.']],
    [/banc|table/, ['J\'ai des pieds et je ne marche pas. Assieds-toi, tu m\'as trouvé.', 'Je porte tout le monde sans me plaindre.']]
  ];
  const EPREUVES = ['Faites une statue avec toute l\'équipe pendant 10 secondes.', 'Inventez un cri de victoire, à chuchoter.', 'Trouvez cinq objets ronds sans bouger de place.', 'Rangez-vous par prénom, de A à Z, sans parler.', 'Chantez un couplet en vous bouchant le nez.', 'Citez dix animaux en vingt secondes.', 'Mimez un film : un adulte doit le deviner.', 'Traversez la zone reliés par la manche.', 'Formez la première lettre du nom de la colo avec vos corps.', 'Dites un compliment à la personne à votre droite.'];
  const THEMES = { pirate: ['Le trésor du capitaine Sans-Chaussette', 'Le vieux capitaine a caché son coffre avant de prendre la mer. Il a laissé des messages dans tout le centre. Suivez-les dans l\'ordre, et ne faites confiance à aucune mouette.'], enquete: ['Le dossier numéro 27', 'Une mallette a disparu cette nuit. L\'agent chargé de l\'enquête a semé des messages codés avant de prendre l\'avion. À vous de finir son travail.'], foret: ['Le secret des petits gardiens', 'Les gardiens de la forêt ont laissé un cadeau pour ceux qui savent observer. Marchez doucement, écoutez bien : ils vous regardent peut-être.'], espace: ['Le signal venu de Zorg', 'Un vaisseau a perdu son moteur au-dessus du centre. Ses morceaux de message sont tombés un peu partout. Retrouvez-les pour aider l\'équipage à rentrer.'], libre: ['La grande chasse au trésor', 'Un trésor est caché dans le centre. Chaque lieu connaît le suivant. Ouvrez les yeux, restez ensemble.'] };
  const indice = (A, lieu, n) => { const t = A.norm(lieu), l = (INDICES.find(([r]) => r.test(t)) || [])[1]; return l ? l[n % l.length] : `Remets les lettres dans l'ordre : ${lieu.split(/(\s+|')/).map((m) => { const u = m.toUpperCase(); if (u.length < 4) return u; let k = u; for (let i = 0; i < 9 && k === u; i++) k = A.shuffle([...u]).join(''); return k; }).join('')}`; };

  outil('chasse', 'activites', 'map', 'ad', 'Chasse au trésor', 'Un parcours prêt à imprimer, avec les vrais lieux de ton centre.', {
    init(p, A) {
      const S = A.store, esc = A.esc, $ = A.$; let d = S.get('chasse', { lieux: [], theme: 'pirate', eq: 3, code: '', par: null });
      p.innerHTML = `<div class="px"><div class="px-2">${c('Les lieux de ton centre', `<div class="px-l"><label>Ajouter un lieu<input type="text" id="chN" maxlength="40" placeholder="Le grand chêne"></label>${btn('chA', 'Ajouter', 'ghost')}</div><button type="button" class="link-btn" id="chC">Reprendre les lieux de ma carte</button><ul class="px-li" id="chL"></ul><p class="tiny">Le dernier lieu cache le trésor. Entre 4 et 10 lieux, tous dans les limites et visibles d'un adulte.</p>`)}
        ${c('Réglages', `<label>Histoire<select id="chT">${opts([['pirate', 'Pirates'], ['enquete', 'Enquête'], ['foret', 'Forêt'], ['espace', 'Espace'], ['libre', 'Sans thème']])}</select></label><label>Nombre d'équipes<input type="number" id="chE" min="1" max="8"></label><label>Mot du coffre (facultatif)<input type="text" id="chM" maxlength="12" placeholder="SOLEIL"></label><p class="tiny">Chaque étape donne une lettre du mot. Il faut au moins autant d'étapes que de lettres.</p>${btn('chG', 'Créer le parcours')}`)}</div><div id="chR" aria-live="polite"></div></div>`;
      const s = () => S.set('chasse', d);
      const liste = () => { $('#chL').innerHTML = d.lieux.map((l, i) => `<li><span>${i === d.lieux.length - 1 && i ? '💰 ' : ''}${esc(l)}</span><button type="button" class="px-x" data-h="${i}" aria-label="Monter ${esc(l)}">↑</button><button type="button" class="px-x" data-r="${i}" aria-label="Retirer ${esc(l)}">✕</button></li>`).join('') || vide('Ajoute les lieux que les enfants connaissent.'); };
      const ajoute = (n) => { const t = n.trim(); if (!t || d.lieux.some((x) => A.norm(x) === A.norm(t))) return 0; d.lieux.push(t); return 1; };
      /* chaque équipe fait les mêmes étapes en commençant à un endroit différent, puis finit au trésor */
      const parcours = () => { const E = d.par.et, n = E.length; return Array.from({ length: d.eq }, (_, q) => Array.from({ length: n }, (_, i) => E[(i + Math.floor(q * n / d.eq)) % n])); };
      const rendre = () => {
        if (!d.par) { $('#chR').innerHTML = ''; return; } const P = parcours(), [t, h] = THEMES[d.theme];
        $('#chR').innerHTML = c(t, `<p class="px-note">${esc(h)}</p>${P.map((l, q) => `<h3>Équipe ${q + 1}</h3><ol>${l.map((e) => `<li><b>${esc(e.l)}</b>${e.k ? `, lettre ${esc(e.k)}` : ''}</li>`).join('')}<li><b>💰 ${esc(d.par.tresor)}</b></li></ol>`).join('')}<div class="px-b">${btn('chI', 'Imprimer les messages')}${btn('chS', 'Imprimer la fiche secrète', 'ghost')}</div><p class="tiny">Les messages d'une équipe portent son numéro. Pose-les avant d'appeler les enfants, et ramasse-les à la fin.</p>`);
        $('#chI').onclick = () => A.printPage(t, P.map((l, q) => { const suite = [...l.slice(1), { l: d.par.tresor, x: d.par.xt }], carte = (tete, txt, ep, k) => `<div class="box" style="break-inside:avoid;border:2px dashed #555;border-radius:12px;padding:14px;margin:0 0 12px"><p><b>Équipe ${q + 1}</b> · ${tete}</p>${ep ? `<p>Épreuve : ${esc(ep)}</p>` : ''}<p style="font-size:1.25em"><b>${esc(txt)}</b></p>${k ? `<p>Ta lettre : <b style="font-size:1.6em">${esc(k)}</b></p>` : ''}</div>`; return `<h1>${esc(t)}</h1>${q ? '' : `<p>${esc(h)}</p>`}${carte('message de départ', l[0].x, '', '')}${l.map((e, i) => carte(`à poser ici : ${esc(e.l)} <small>(découpe cette ligne)</small>`, suite[i].x, e.e, e.k)).join('')}`; }).join('<div style="break-after:page"></div>'));
        $('#chS').onclick = () => A.printPage('Fiche secrète', `<h1>${esc(t)}, fiche de l'équipe d'animation</h1>${d.par.mot ? `<p>Mot du coffre : <b>${esc(d.par.mot)}</b></p>` : ''}<table><tr><th>Ordre</th>${P.map((_, q) => `<th>Équipe ${q + 1}</th>`).join('')}</tr>${P[0].map((_, i) => `<tr><td>${i + 1}</td>${P.map((l) => `<td>${esc(l[i].l)}${l[i].k ? ` (${esc(l[i].k)})` : ''}</td>`).join('')}</tr>`).join('')}<tr><td>Fin</td>${P.map(() => `<td>${esc(d.par.tresor)}</td>`).join('')}</tr></table><ul class="box"><li>☐ Messages posés</li><li>☐ Limites montrées</li><li>☐ Un adulte par équipe ou par zone</li><li>☐ Enfants comptés au départ</li><li>☐ Enfants comptés à l'arrivée</li><li>☐ Messages ramassés</li></ul>`);
      };
      $('#chA').onclick = () => { if (ajoute($('#chN').value)) { $('#chN').value = ''; s(); liste(); } $('#chN').focus(); };
      $('#chN').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#chA').click(); } };
      $('#chC').onclick = () => { let n = 0; (S.get('carte', { o: [] }).o || []).forEach((o) => { if (o.p ? o.k === 'bat' && o.n : SYM[o.s]) n += ajoute(o.n || SYM[o.s]); }); s(); liste(); A.toast(n ? `${A.plural(n, 'lieu', 'lieux')} repris` : 'Aucun lieu nouveau sur ta carte'); };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-h],[data-r]'); if (!b) return; if (b.dataset.r) d.lieux.splice(+b.dataset.r, 1); else { const i = +b.dataset.h; if (i) [d.lieux[i - 1], d.lieux[i]] = [d.lieux[i], d.lieux[i - 1]]; } s(); liste(); });
      $('#chG').onclick = () => {
        const mot = $('#chM').value.trim().toUpperCase().replace(/[^\p{L}]/gu, ''); d.theme = $('#chT').value; d.eq = A.clamp(nb($('#chE').value) || 1, 1, 8); d.code = mot;
        if (d.lieux.length < 4) return A.toast('Il faut au moins 4 lieux'); const E = d.lieux.slice(0, -1);
        if (mot.length > E.length) return A.toast(`Mot trop long : ${E.length} lettres au plus`); if (d.eq > E.length) { d.eq = E.length; $('#chE').value = d.eq; A.toast(`${d.eq} équipes au plus avec ces lieux`); }
        const ep = A.shuffle(EPREUVES), let_ = A.shuffle([...mot].concat(Array(E.length - mot.length).fill('')));
        d.par = { et: E.map((l, i) => ({ l, x: indice(A, l, i), e: ep[i % ep.length], k: let_[i] })), tresor: d.lieux[d.lieux.length - 1], xt: indice(A, d.lieux[d.lieux.length - 1], 1), mot }; s(); rendre();
      };
      this.maj = () => { d = S.get('chasse', d); $('#chT').value = d.theme; $('#chE').value = d.eq; $('#chM').value = d.code || ''; liste(); rendre(); };
    },
    rendu() { this.maj(); } });

  /* ================= FIL D'HISTOIRE ================= */
  const FILS = {
    pirate: { n: 'Pirates', debut: 'Au réveil, une bouteille attend devant la porte. Dedans, un message mouillé : « Capitaine {h} a besoin d\'un équipage avant ce soir. Son trésor est en danger. »', liens: ['Pour monter à bord, il faut prouver sa valeur', 'Le vent se lève et le bateau dévie de sa route', 'Une île apparaît, avec des habitants bien curieux', 'La nuit tombe sur la mer, le trésor est tout proche'], fin: 'Le coffre s\'ouvre. Il contient un seul mot, écrit de la main du capitaine : « Ensemble ». {h} vous nomme équipage d\'honneur.', roles: ['l\'équipage', 'la vigie', 'le perroquet'] },
    espace: { n: 'Espace', debut: 'Un bip résonne pendant le petit-déjeuner. {h}, pilote d\'un vaisseau en panne, demande de l\'aide. Il lui manque de l\'énergie pour rentrer avant la nuit.', liens: ['Première recharge : il faut des astronautes en forme', 'Une pluie d\'étoiles brouille les radios', 'Une planète inconnue propose un échange', 'Le moteur chauffe, il ne manque plus qu\'une étincelle'], fin: 'Le vaisseau décolle dans un silence parfait. {h} laisse un dernier message : « Quand vous verrez une étoile clignoter, ce sera moi. »', roles: ['les astronautes', 'la tour de contrôle', 'les Zorgiens'] },
    enquete: { n: 'Enquête', debut: 'Ce matin, tous les réveils indiquent la même heure. {h}, détective à la retraite, ouvre son carnet : « Quelqu\'un a volé une heure à cette journée. »', liens: ['Un premier témoin accepte de parler, mais à une condition', 'Une fausse piste mène tout le monde du mauvais côté', 'Un indice est caché là où personne ne regarde', 'Le ou la coupable se trouve parmi nous'], fin: 'L\'heure volée est retrouvée : le ou la coupable voulait seulement que la journée dure plus longtemps. {h} referme son carnet en souriant.', roles: ['les détectives', 'le témoin', 'la personne suspecte'] },
    magie: { n: 'Magie', debut: 'Pendant la nuit, les couleurs du livre de {h} se sont effacées. Chaque aventure vécue aujourd\'hui en rendra une.', liens: ['La première couleur se cache dans le courage', 'Un sort de travers a tout mélangé', 'Une créature garde la page du milieu', 'Il ne manque qu\'une couleur, la plus discrète'], fin: 'Le livre brille à nouveau. Sur la dernière page, une phrase vient d\'apparaître : « Et c\'est grâce à vous ». {h} le referme doucement.', roles: ['les apprentis', 'le grimoire', 'la créature'] },
    temps: { n: 'Voyage dans le temps', debut: 'L\'horloge du réfectoire tourne à l\'envers. {h} arrive du futur, tout essoufflé : « Si l\'on ne répare pas la journée, il n\'y aura jamais de demain ! »', liens: ['Première époque : tout y est à inventer', 'L\'horloge saute, nous voici ailleurs', 'Ici, personne ne connaît nos règles', 'Dernier saut avant de rentrer'], fin: 'L\'horloge repart dans le bon sens. {h} peut rentrer dans le futur et promet de garder une place pour chacun.', roles: ['les voyageurs', 'le gardien du temps', 'les gens d\'autrefois'] }
  };
  outil('histoire', 'activites', 'book', 'ad', 'Fil d\'histoire', 'Une seule histoire qui relie les jeux de la journée.', {
    init(p, A) {
      const esc = A.esc, $ = A.$; let H = null;
      p.innerHTML = `<div class="px">${c('Les jeux de la journée', `<label>Un jeu par ligne, dans l'ordre<textarea id="hiJ" rows="5" placeholder="Béret&#10;Land art&#10;Chasse au trésor"></textarea></label><button type="button" class="link-btn" id="hiP">Reprendre le planning d'aujourd'hui</button><div class="px-l"><label>Univers<select id="hiU">${opts(Object.entries(FILS).map(([k, v]) => [k, v.n]))}</select></label><label>Nom du personnage<input type="text" id="hiN" maxlength="30" value="Barnabé"></label></div>${btn('hiG', 'Écrire l\'histoire')}`)}<div id="hiR" aria-live="polite"></div></div>`;
      $('#hiP').onclick = () => { const t = A.planToday(), l = t ? [...new Set(t.acts.map((a) => a.n || a.name || (a.a && a.a.n)).filter(Boolean))] : []; if (!l.length) return A.toast('Rien au planning pour aujourd\'hui'); $('#hiJ').value = l.join('\n'); };
      const texte = () => [H.titre, '', H.debut, '', ...H.et.flatMap((e, i) => [`${i + 1}. ${e.j}`, e.t, '']), H.fin].join('\n');
      $('#hiG').onclick = () => {
        const L = $('#hiJ').value.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 8), F = FILS[$('#hiU').value], h = $('#hiN').value.trim() || 'Barnabé'; if (!L.length) return A.toast('Écris au moins un jeu');
        const place = (i) => (L.length === 1 ? 0 : Math.round(i * (F.liens.length - 1) / (L.length - 1)));
        const autres = ['Rien n\'est encore gagné', 'Un nouveau message arrive', 'Le chemin continue', 'Il faut unir ses forces']; let dern = -1;
        H = { titre: `${F.n} : l'histoire de ${h}`, debut: F.debut.replaceAll('{h}', h), fin: F.fin.replaceAll('{h}', h), et: L.map((n, i) => { const k = place(i), t = k === dern ? autres[i % 4] : F.liens[k]; dern = k; const j = JEUX().find((x) => A.norm(x.nom) === A.norm(n)); return { j: n, id: j && j.id, t: `${t}. ${h} regarde ${F.roles[i % F.roles.length]} et annonce : « Il nous faut réussir “${n}” pour continuer. »${j ? ` Votre mission : ${j.but.charAt(0).toLowerCase()}${j.but.slice(1)}` : ''} À la fin, remets au groupe ${i === L.length - 1 ? 'le dernier morceau' : `le morceau ${i + 1} sur ${L.length}`} du message.` }; }) };
        $('#hiR').innerHTML = c(esc(H.titre), `<label>Au réveil ou au petit-déjeuner<textarea rows="4" data-hi="debut">${esc(H.debut)}</textarea></label>${H.et.map((e, i) => `<label>${i + 1}. ${esc(e.j)}<textarea rows="4" data-hi="${i}">${esc(e.t)}</textarea></label>${e.id ? `<a class="tiny" href="../jeu.html?id=${encodeURIComponent(e.id)}">Lire la fiche du jeu</a>` : ''}`).join('')}<label>Pour finir, à la veillée<textarea rows="4" data-hi="fin">${esc(H.fin)}</textarea></label><p class="tiny">Change les phrases à ton goût avant d'imprimer. Écris le mot « Ensemble » sur une feuille et découpe-la en ${L.length} : c'est le message à reconstituer.</p><div class="px-b">${btn('hiC', 'Copier', 'ghost')}${btn('hiI', 'Imprimer')}</div>`);
        $('#hiC').onclick = async () => A.toast(await A.copyText(texte()) ? 'Histoire copiée' : 'Copie impossible');
        $('#hiI').onclick = () => A.printPage(H.titre, `<h1>${esc(H.titre)}</h1><p>${esc(H.debut)}</p>${H.et.map((e, i) => `<h2>${i + 1}. ${esc(e.j)}</h2><p>${esc(e.t)}</p>`).join('')}<h2>Fin</h2><p>${esc(H.fin)}</p>`);
      };
      p.addEventListener('input', (e) => { const k = e.target.dataset.hi; if (k == null || !H) return; if (k === 'debut' || k === 'fin') H[k] = e.target.value; else H.et[+k].t = e.target.value; });
    } });

  /* ================= RAPPROCHER LE MATÉRIEL D'UNE FICHE ET LE STOCK ================= */
  const VIDES = new Set('de des du la le les un une et ou en par pour au aux avec sans plus peu petit petite grand grande gros grosse joueur joueuse equipe enfant personne quelques bien epais mousse geant couleur couleurs facultatif adulte'.split(' '));
  const FAMILLE = [[/^(ballon|balle)s?$/, 'ballon'], [/^(plot|cone|coupelle|base)s?$/, 'plot'], [/^(foulard|bandeau|bandeaux|chasuble|dossard)s?$/, 'foulard'], [/^(chrono|chronometre|minuteur|sablier)s?$/, 'chrono'], [/^(crayon|stylo|feutre)s?$/, 'crayon'], [/^(feuille|papier)s?$/, 'papier'], [/^(corde|cordage)s?$/, 'corde'], [/^(enceinte|musique)s?$/, 'musique'], [/^(lampe|lanterne|torche)s?$/, 'lampe'], [/^(scotch|adhesif|ruban)s?$/, 'scotch']];
  const mots = (A, t) => { const n = A.norm(t); if (/baudruche/.test(n)) return ['baudruche']; return n.replace(/\([^)]*\)/g, ' ').split(/[^a-z]+/).filter((m) => m.length > 2 && !VIDES.has(m)).map((m) => (FAMILLE.find(([r]) => r.test(m)) || [])[1] || m.replace(/(s|x)$/, '')); };
  const RIEN = /^(rien|aucun|eau$|de l'eau|un telephone|une connexion|le tableau des scores)/;
  /* le premier mot utile est dans la malle, ou au moins la moitié des mots */
  const couvre = (l, stock) => stock.has(l[0]) || l.filter((x) => stock.has(x)).length * 2 >= l.length;
  const manque = (A, j, stock) => (j.materiel || []).filter((m) => !RIEN.test(A.norm(m))).filter((m) => { const l = mots(A, m); return l.length && !couvre(l, stock); });
  const stockDe = (A) => { const l = A.store.get('materiel', []).filter((x) => x.q > 0 && !x.p); return { l, m: new Set(l.flatMap((x) => mots(A, x.n))) }; };

  outil('dispo', 'activites', 'grid', 'asd', 'Jeux avec ma malle', 'Les jeux faisables avec le matériel vraiment présent.', {
    init(p, A) {
      const esc = A.esc, $ = A.$;
      p.innerHTML = `<div class="px">${c('', `<p id="dzS"></p><div class="px-l"><label>Âge<select id="dzA">${opts([['0', 'Tous'], ['4', '3 à 5 ans'], ['7', '6 à 8 ans'], ['10', '9 à 11 ans'], ['13', '12 à 14 ans'], ['16', '15 à 17 ans']])}</select></label><label>Lieu<select id="dzL">${opts([['', 'Peu importe'], ['interieur', 'Dedans'], ['exterieur', 'Dehors']])}</select></label><label>Nombre d'enfants<input type="number" id="dzN" min="0" max="200"></label></div>`)}<div id="dzR" aria-live="polite"></div></div>`;
      this.maj = () => {
        const st = stockDe(A), a = +$('#dzA').value, l = $('#dzL').value, n = nb($('#dzN').value);
        $('#dzS').innerHTML = st.l.length ? `Dans ta malle : ${A.plural(st.l.length, 'article')} disponibles. Ce qui est prêté ou épuisé ne compte pas.` : 'Ta malle est vide. Remplis « Matériel et pharmacie » (une liste toute prête existe) et reviens ici.';
        const J = JEUX().filter((j) => !['contes', 'pjpc'].includes(j.categorie) && !j.recette && !/^atelier cuisine/i.test(j.nom) && (j.materiel || []).length && (!a || (j.age[0] <= a && j.age[1] >= a)) && (!l || j.lieu === l || j.lieu === 'les-deux') && (!n || (j.joueurs[0] <= n && j.joueurs[1] >= n)));
        const G = [[], [], []]; J.forEach((j) => { const m = manque(A, j, st.m); if (m.length < 3) G[m.length].push([j, m]); });
        const bloc = (t, L, ouvert) => `<details class="px-c"${ouvert ? ' open' : ''}><summary><b>${t} : ${L.length}</b></summary><ul class="px-li">${L.sort((x, y) => x[0].nom.localeCompare(y[0].nom, 'fr')).slice(0, 80).map(([j, m]) => `<li><span>${lienJeu(A, j)}<small>${m.length ? `Il manque : ${esc(m.join(', '))}` : esc(j.materiel.join(', '))}</small></span></li>`).join('') || '<li>Aucun</li>'}</ul></details>`;
        $('#dzR').innerHTML = st.l.length ? bloc('✅ Tout est là', G[0], true) + bloc('🟠 Il manque une chose', G[1]) + bloc('🔴 Il manque deux choses', G[2]) + '<p class="tiny">Le rapprochement se fait sur les mots : relis la fiche, surtout pour les quantités. Les jeux sans matériel sont dans « J\'ai 5 minutes ».</p>' : '';
      };
      ['#dzA', '#dzL', '#dzN'].forEach((x) => { $(x).oninput = this.maj; });
    },
    rendu() { this.maj(); } });

  /* ================= LISTE DE COURSES ================= */
  const ACHAT = /^(\d+(?:[.,]\d+)?)\s*(?:(g|kg|ml|cl|l|litres?|c\. à soupe|c\. à café|boîtes?|sachets?|paquets?)\s+(?:de |d'|d’)?)?(.+)$/i;
  const REUTILISE = /ballon(?! de baudruche)|balle|plot|foulard|chasuble|corde|chrono|sifflet|enceinte|musique|lampe|cerceau|parachute|tapis|banc|saladier|moule|casserole|poele|mixeur|four|loupe|table|deguisement|bassine|dictionnaire|couverture|telephone|tableau/;
  outil('courses', 'gestion', 'coin', 'ad', 'Liste de courses', 'Selon les activités, le nombre d\'enfants et ce que tu as déjà.', {
    init(p, A) {
      const S = A.store, esc = A.esc, $ = A.$; let d = S.get('courses', { j: [], n: 0, a: {}, x: [] });
      p.innerHTML = `<div class="px"><div class="px-2">${c('Les activités', `<label>Ajouter un jeu ou une recette<input type="text" id="czN" list="czD" placeholder="Atelier cuisine : les crêpes"></label><datalist id="czD"></datalist>${btn('czA', 'Ajouter', 'ghost')}<ul class="px-li" id="czJ"></ul><label>Nombre d'enfants<input type="number" id="czE" min="1" max="200"></label>`)}${c('Autre chose', `<div class="px-l"><label>Article à ajouter<input type="text" id="czX" maxlength="60"></label>${btn('czY', 'Ajouter', 'ghost')}</div><p class="tiny">Les quantités sont exactes pour les recettes. Pour les jeux, la fiche ne dit pas toujours combien : vérifie.</p>`)}</div><div id="czR" aria-live="polite"></div></div>`;
      $('#czD').innerHTML = JEUX().filter((j) => (j.materiel || []).length).map((j) => `<option value="${esc(j.nom)}">`).join('');
      const s = () => { S.set('courses', d); this.maj(); }, N = () => d.n || A.kids().length || 12;
      const fmt = (q, u) => { if (!q) return ''; if (u === 'g' || u === 'ml') { const r = Math.ceil(q / 5) * 5; return r >= 1000 ? `${(Math.ceil(r / 50) / 20).toLocaleString('fr-FR')} ${u === 'g' ? 'kg' : 'l'}` : `${r} ${u}`; } return `${Math.ceil(q)}${u ? ` ${u}` : ''}`; };
      const calcul = () => {
        const M = new Map(), st = stockDe(A), put = (nom, q, u, qui, rec) => { const k = A.norm(nom) + '|' + (u || ''), v = M.get(k) || { k, nom, q: 0, u: u || '', qui: new Set(), rec }; v.q += q || 0; v.qui.add(qui); M.set(k, v); };
        d.j.forEach((id) => { const j = JEUX().find((x) => x.id === id); if (!j) return; if (j.recette) j.recette.ingredients.forEach(([q, u, n]) => put(n, q * N() / j.recette.pour, u, j.nom, true)); else (j.materiel || []).filter((m) => !RIEN.test(A.norm(m))).forEach((m) => { const r = ACHAT.exec(m); if (r && r[3]) put(r[3], parseFloat(r[1].replace(',', '.')), r[2], j.nom); else put(m, 0, '', j.nom); }); });
        d.x.forEach((n) => put(n, 0, '', 'Ajouté à la main'));
        const acheter = [], emprunter = [], ok = []; M.forEach((v) => { const w = mots(A, v.nom), t = v.rec ? st.l.find((x) => A.norm(x.n) === A.norm(v.nom)) : w.length > 0 && couvre(w, st.m); (d.a[v.k] || t ? ok : !v.rec && REUTILISE.test(A.norm(v.nom)) ? emprunter : acheter).push(v); }); return { acheter, emprunter, ok };
      };
      const ligne = (v, fait) => `<li class="${fait ? 'bon' : ''}"><span>${esc(v.nom)}<small>${esc([...v.qui].join(', '))}</small></span><b>${fmt(v.q, v.u)}</b><button type="button" class="px-x" data-ok="${esc(v.k)}" aria-pressed="${!!d.a[v.k]}">${d.a[v.k] ? 'Remettre' : fait ? 'Dans la malle' : 'Je l\'ai'}</button></li>`;
      this.maj = () => {
        d = S.get('courses', d); if (document.activeElement !== $('#czE')) $('#czE').value = N();
        $('#czJ').innerHTML = d.j.map((id) => { const j = JEUX().find((x) => x.id === id); return j ? `<li><span>${lienJeu(A, j)}</span><button type="button" class="px-x" data-sup="${esc(id)}" aria-label="Retirer ${esc(j.nom)}">✕</button></li>` : ''; }).join('');
        const R = calcul(); $('#czR').innerHTML = d.j.length || d.x.length ? c(`À acheter pour ${A.plural(N(), 'enfant')}`, `<ul class="px-li">${R.acheter.map((v) => ligne(v)).join('') || '<li>Rien à acheter.</li>'}</ul><div class="px-b">${btn('czC', 'Copier', 'ghost')}${btn('czI', 'Imprimer')}<button type="button" class="link-btn" id="czV">Vider la liste</button></div>`) + (R.emprunter.length ? c('Réutilisable : à chercher au centre avant d\'acheter', `<ul class="px-li">${R.emprunter.map((v) => ligne(v)).join('')}</ul>`) : '') + (R.ok.length ? c('Déjà là', `<ul class="px-li">${R.ok.map((v) => ligne(v, true)).join('')}</ul>`) : '') : vide('Ajoute une activité pour commencer.');
        if (!$('#czC')) return; const L = R.acheter.map((v) => `${fmt(v.q, v.u)} ${v.nom}`.trim());
        $('#czC').onclick = async () => A.toast(await A.copyText('À acheter\n' + L.map((x) => '- ' + x).join('\n')) ? 'Liste copiée' : 'Copie impossible');
        $('#czI').onclick = () => A.printPage('Liste de courses', `<h1>Liste de courses, ${A.plural(N(), 'enfant')}</h1><ul class="box">${L.map((x) => `<li>☐ ${esc(x)}</li>`).join('')}</ul>${R.emprunter.length ? `<h2>À chercher au centre</h2><ul class="box">${R.emprunter.map((v) => `<li>☐ ${esc(`${fmt(v.q, v.u)} ${v.nom}`.trim())}</li>`).join('')}</ul>` : ''}`);
        $('#czV').onclick = () => { if (confirm('Vider la liste ?')) { d = { j: [], n: d.n, a: {}, x: [] }; s(); } };
      };
      $('#czA').onclick = () => { const v = A.norm($('#czN').value.trim()); if (!v) return; const j = JEUX().find((x) => A.norm(x.nom) === v) || JEUX().find((x) => (x.materiel || []).length && A.norm(x.nom).includes(v)); if (!j) return A.toast('Activité introuvable'); if (!d.j.includes(j.id)) d.j.push(j.id); $('#czN').value = ''; s(); };
      $('#czY').onclick = () => { const v = $('#czX').value.trim(); if (v && !d.x.includes(v)) { d.x.push(v); $('#czX').value = ''; s(); } };
      $('#czE').onchange = () => { d.n = A.clamp(nb($('#czE').value) || 1, 1, 200); s(); };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-ok],[data-sup]'); if (!b) return; if (b.dataset.sup) d.j = d.j.filter((x) => x !== b.dataset.sup); else if (d.a[b.dataset.ok]) delete d.a[b.dataset.ok]; else if (b.textContent !== 'Dans la malle') d.a[b.dataset.ok] = 1; else return; s(); });
    },
    rendu() { this.maj(); } });
})();

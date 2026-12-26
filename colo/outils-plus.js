/* AniGame, Ma colo : outils de terrain ajoutés à ceux de Cap Séjour.
   Chaque outil : { id, cat, ic, t, d, r } + init(panneau, api) une seule fois + rendu(panneau, api) à chaque ouverture.
   r : 'a' animateur/ice, 'd' directeur/ice. Tout passe par api.store (coffre.js) : jamais localStorage en direct. */
(() => {
  'use strict';
  const O = (window.COLO_PLUS = []);
  const outil = (id, cat, ic, r, t, d, f) => O.push({ id, cat, ic, r, t, d, ...f });
  const c = (titre, corps) => `<div class="px-c">${titre ? `<h3>${titre}</h3>` : ''}${corps}</div>`;
  const li = (a) => `<ul class="puces">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const ol = (a) => `<ol class="etapes">${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  const btn = (id, t, k = 'primary') => `<button type="button" class="kbtn kbtn-${k}" id="${id}"><span>${t}</span></button>`;
  const vide = (t) => `<p class="kid-empty">${t}</p>`;
  const opts = (l, sel) => l.map((x) => { const [v, t] = Array.isArray(x) ? x : [x, x]; return `<option value="${v}"${v === sel ? ' selected' : ''}>${t}</option>`; }).join('');
  const heure = (t) => { const d = new Date(t); return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const nb = (v) => Math.max(0, Math.round(+v || 0));
  window.COLO_AIDES = { outil, c, li, ol, btn, vide, opts, heure, nb }; // pour les autres fichiers d'outils

  /* ================= SÉCURITÉ ================= */
  outil('urgence', 'sante', 'phone', 'ad', 'Urgence', 'Les numéros à toucher et le message d\'alerte prêt à lire au téléphone.', {
    init(p, A) {
      const tel = (n, t, k = '') => `<a class="${k}" href="tel:${n.replace(/ /g, '')}"><b>${n}</b>${t}</a>`;
      p.innerHTML = `<div class="px">
        ${c('Appeler', `<div class="px-tel">${tel('112', 'Toute urgence')}${tel('15', 'SAMU : malaise, blessure')}${tel('18', 'Pompiers : feu, accident')}${tel('17', 'Police : disparition, danger')}<a href="sms:114"><b>114</b>Par SMS, si tu ne peux pas parler</a></div>
          <div class="px-tel">${tel('119', 'Enfance en danger', 'doux')}${tel('3018', 'Harcèlement, violences en ligne', 'doux')}${tel('116 000', 'Enfants disparus', 'doux')}${tel('3114', 'Prévention du suicide', 'doux')}</div>
          <p class="px-alerte">Dans l'ordre : protège le groupe, alerte, puis secours. Ne raccroche jamais avant qu'on te le dise.</p>`)}
        <div class="px-2">
          ${c('Message d\'alerte', `<p class="tiny">Remplis si tu as 10 secondes, sinon appelle tout de suite et réponds aux questions.</p>
            <label>Ce qui se passe<input type="text" id="ugQuoi" placeholder="Ex. chute d'un muret, ne se réveille pas"></label>
            <label>Où exactement<input type="text" id="ugOu" placeholder="Adresse, accès, étage, repère"></label>
            <div class="px-l"><label>Nombre de victimes<input type="number" id="ugNb" min="1" value="1"></label><label>Âge<input type="number" id="ugAge" min="0" max="99" placeholder="ans"></label></div>
            <label>Son état<select id="ugEtat">${opts(['elle parle et répond', 'elle est consciente mais réagit mal', 'elle ne répond pas et respire', 'elle ne répond pas et ne respire pas', 'elle saigne beaucoup'])}</select></label>
            <label>Déjà fait<input type="text" id="ugFait" placeholder="Ex. mise sur le côté, compression"></label>
            <div class="px-b">${btn('ugGps', '📍 Ma position', 'ghost')}${btn('ugCopie', 'Copier', 'ghost')}</div>`)}
          <div class="px">${c('À lire au téléphone', '<pre class="px-txt" id="ugTxt"></pre>')}
          ${c('Une fois les secours en route', li(['Envoie quelqu\'un guider les secours à l\'entrée.', 'Éloigne et occupe le reste du groupe, avec un adulte.', 'Préviens la direction, qui prévient l\'organisateur et la famille.', 'Sors la fiche sanitaire de l\'enfant pour les secours.', 'Note les heures et les faits.']) + '<div class="px-b"><a class="kbtn kbtn-ghost" href="#incident">Déclarer un accident</a><a class="kbtn kbtn-ghost" href="#secours">Gestes réflexes</a></div>')}</div>
        </div>
        <div id="ugLocal"></div></div>`;
      const g = (i) => A.$('#' + i).value.trim(); let gps = '';
      this.texte = () => {
        const s = A.sej();
        return [`Bonjour, ${s.name ? `séjour « ${s.name} »` : 'je suis en colonie de vacances'}, je vous appelle pour un enfant en danger.`,
          `Lieu : ${g('ugOu') || s.place || '(dis l\'adresse exacte)'}.${gps ? ` Position GPS : ${gps}.` : ''}`,
          `Ce qui se passe : ${g('ugQuoi') || '(décris en une phrase)'}.`,
          `${nb(g('ugNb')) || 1} victime(s)${g('ugAge') ? `, ${g('ugAge')} ans` : ''}. État : ${g('ugEtat')}.`,
          g('ugFait') ? `Déjà fait : ${g('ugFait')}.` : '', 'Mon numéro : (dis le numéro du téléphone que tu utilises).'].filter(Boolean).join('\n');
      };
      const maj = () => { A.$('#ugTxt').textContent = this.texte(); }; this.maj = maj;
      p.addEventListener('input', maj);
      A.$('#ugCopie').onclick = async () => A.toast(await A.copyText(this.texte()) ? 'Message copié' : 'Copie impossible');
      A.$('#ugGps').onclick = () => {
        if (!navigator.geolocation) return A.toast('Position indisponible sur cet appareil');
        A.toast('Recherche de ta position…');
        navigator.geolocation.getCurrentPosition((x) => { gps = `${x.coords.latitude.toFixed(5)}, ${x.coords.longitude.toFixed(5)} (à ${Math.round(x.coords.accuracy)} m près)`; maj(); }, () => A.toast('Position refusée ou introuvable'), { enableHighAccuracy: true, timeout: 15000 });
      };
    },
    rendu(p, A) {
      this.maj();
      const l = A.team().filter((m) => A.telHref(m.tel));
      A.$('#ugLocal').innerHTML = c('Mon équipe et mes contacts', (l.length ? `<div class="px-tel">${l.map((m) => `<a class="doux" href="${A.esc(A.telHref(m.tel))}"><b style="font-size:1.15rem">${A.esc(m.n)}</b>${A.esc(A.telFmt(m.tel))}</a>`).join('')}</div>` : vide('Aucun téléphone enregistré.')) + '<div class="px-b"><a class="link-btn" href="#equipe">Gérer l\'équipe et les numéros utiles</a><a class="link-btn" href="https://centres-antipoison.net" target="_blank" rel="noopener">Trouver le centre antipoison</a></div>');
    } });

  const GESTES = [
    ['🫁', 'Il s\'étouffe (plus de 1 an)', 'Il ne peut plus parler, tousser ni respirer.', ['S\'il tousse ou parle : encourage-le à tousser, ne tape pas, surveille.', 'Sinon, penche-le en avant et donne de 1 à 5 claques fortes entre les omoplates.', 'Si rien ne sort : 1 à 5 compressions au creux de l\'estomac, vers toi et vers le haut.', 'Alterne les deux jusqu\'à ce qu\'il respire. Fais appeler le 15 ou le 112.', 'S\'il perd connaissance : pose-le au sol, appelle et commence les compressions sur la poitrine.'], 'Après des compressions au ventre, un avis médical est toujours nécessaire.'],
    ['🛌', 'Il ne répond pas, mais respire', 'Yeux fermés, aucune réaction, le ventre se soulève.', ['Parle-lui, prends-lui la main : « Tu m\'entends ? Serre ma main. »', 'Allonge-le sur le dos, bascule doucement la tête en arrière, vérifie qu\'il respire pendant 10 secondes.', 'S\'il respire : tourne-le sur le côté, bouche vers le sol.', 'Fais appeler le 15 ou le 112, couvre-le.', 'Contrôle sa respiration sans arrêt jusqu\'aux secours.'], 'Après une chute ou un choc violent, suis les consignes du 15 avant de le bouger.'],
    ['❤️', 'Il ne répond pas et ne respire pas', 'Pas de souffle, ou des bruits rares et anormaux.', ['Fais appeler le 15 ou le 112 et chercher un défibrillateur.', 'Mets le haut-parleur : on te guidera.', 'Chez l\'enfant, si tu as appris à le faire, commence par 5 insufflations.', 'Appuie fort au centre de la poitrine, 100 à 120 fois par minute : 30 compressions, puis 2 insufflations si tu sais faire. Sinon, compressions seules sans t\'arrêter.', 'Allume le défibrillateur dès son arrivée et suis la voix.'], 'Ne t\'arrête que lorsque les secours prennent le relais ou qu\'il respire normalement.'],
    ['🩸', 'Il saigne beaucoup', 'Le sang coule sans s\'arrêter ou imbibe vite un tissu.', ['Appuie directement sur la plaie, avec un tissu propre et une protection pour ta main.', 'Allonge-le. Fais appeler le 15 ou le 112.', 'Garde la pression, ou remplace-la par un pansement serré.', 'Si le saignement d\'un bras ou d\'une jambe ne s\'arrête pas : garrot, si tu es formé/e, en notant l\'heure.'], 'Ne retire jamais un objet planté dans la plaie.'],
    ['🔥', 'Brûlure', 'Eau chaude, réchaud, soleil, barbecue.', ['Refroidis tout de suite sous une eau tempérée (15 à 25 °C) qui ruisselle, au moins 15 minutes.', 'Retire les vêtements qui ne collent pas, et les bijoux.', 'Protège avec un pansement stérile ou un linge propre.'], 'Appelle le 15 si la brûlure dépasse la moitié de la paume de l\'enfant, a une cloque large, une peau blanche ou noire, ou touche le visage, les mains, les articulations ou les parties génitales. Ni glace, ni corps gras.'],
    ['🐝', 'Allergie grave', 'Gonflement du visage ou de la gorge, gêne pour respirer, plaques étendues, malaise.', ['Appelle le 15 ou le 112 immédiatement.', 'L\'enfant a un PAI : applique-le, utilise son stylo d\'adrénaline comme prévu.', 'Assieds-le s\'il respire mal, allonge-le s\'il se sent partir.', 'Reste avec lui, même s\'il va mieux : la réaction peut revenir.'], 'Repère dès le premier jour où sont les stylos, et emporte-les à chaque sortie.'],
    ['😮‍💨', 'Crise d\'asthme', 'Sifflement, phrases hachées, angoisse.', ['Assieds-le, desserre ses vêtements, parle calmement.', 'Aide-le à prendre son propre traitement, selon son PAI ou son ordonnance.', 'Appelle le 15 si c\'est sa première crise, s\'il ne peut plus parler, si ses lèvres bleuissent ou si le traitement n\'agit pas vite.'], 'Ne prête jamais l\'inhalateur d\'un autre enfant sans avis du 15.'],
    ['🥵', 'Coup de chaleur', 'Très chaud, mal de tête, vomissements, somnolence, propos confus.', ['Mets-le au frais, à l\'ombre, au repos.', 'Déshabille-le, mouille sa peau et évente-le.', 'S\'il est bien réveillé, fais-le boire par petites gorgées.', 'Appelle le 15 s\'il est confus, somnolent, brûlant, s\'il vomit, ou s\'il ne va pas vite mieux.'], 'Un enfant confus ou qui perd connaissance : 15 tout de suite, et rien à boire.'],
    ['⚡', 'Convulsions', 'Il tombe, devient raide, ses membres tremblent.', ['Écarte les objets, glisse un tissu sous sa tête.', 'Ne le retiens pas et ne mets rien dans sa bouche.', 'Note l\'heure de début. Appelle le 15, sauf si son PAI prévoit autre chose.', 'Quand les secousses cessent, mets-le sur le côté et surveille sa respiration.'], 'Éloigne le groupe pour respecter l\'enfant.'],
    ['🦴', 'Chute, choc, entorse, fracture', 'Douleur vive, gonflement, déformation.', ['Ne fais pas bouger la partie douloureuse et n\'essaie pas de la remettre en place.', 'Pour un petit choc : froid enveloppé dans un linge, jamais directement sur la peau.', 'Douleur au dos, au cou, ou choc à la tête avec vomissements, somnolence ou malaise : ne le bouge pas et appelle le 15.'], 'Un choc à la tête se surveille au moins 24 heures. Préviens l\'équipe de nuit.'],
    ['🌊', 'Noyade', 'Il coule, ne bouge plus, ou tousse après avoir bu la tasse.', ['Donne l\'alerte au surveillant/e, fais sortir tout le monde de l\'eau et compte.', 'Sors-le de l\'eau sans te mettre en danger : lance une bouée ou une perche.', 'S\'il ne respire pas : 15 ou 112, 5 insufflations si tu sais faire, puis compressions.', 'S\'il respire : sur le côté, au chaud.'], 'Même s\'il va bien ensuite, demande un avis au 15.'],
    ['👃', 'Saignement de nez', 'Sans choc violent.', ['Assieds-le, tête penchée en avant.', 'Fais-le se moucher, puis pincer ses narines 10 minutes sans relâcher.'], 'Avis médical si cela dure, si cela recommence, ou après un choc sur la tête.'],
    ['🕷️', 'Tique', 'Un petit point noir accroché à la peau.', ['Retire-la vite avec un tire-tique, en tournant sans tirer, au plus près de la peau.', 'Désinfecte après le retrait, jamais avant.', 'Note la date et l\'endroit, et transmets à la famille : la zone se surveille un mois.'], 'Une plaque rouge qui s\'étend ou de la fièvre : médecin.'],
    ['🩹', 'Petite plaie, ampoule', 'Écorchure ou coupure peu profonde.', ['Lave-toi les mains, mets des gants.', 'Nettoie à l\'eau et au savon, puis protège avec un pansement.', 'Inscris le soin au registre.'], 'Morsure, plaie profonde, près de l\'œil ou qui rougit et gonfle : avis médical.'],
    ['☠️', 'Produit avalé', 'Médicament, produit ménager, plante, baie.', ['Appelle le 15 ou un centre antipoison avec l\'emballage ou la plante en main.', 'Ne le fais pas vomir et ne lui donne rien à boire.', 'Note le produit, la quantité et l\'heure.'], 'S\'il est somnolent ou respire mal : 15 ou 112 immédiatement.'],
  ];
  outil('secours', 'sante', 'aid', 'ad', 'Gestes réflexes', '15 fiches courtes à ouvrir dans l\'instant, même sans réseau.', {
    init(p, A) {
      p.innerHTML = `<div class="px"><p class="px-alerte">Danger immédiat : appelle le <a href="tel:15"><u>15</u></a> ou le <a href="tel:112"><u>112</u></a>, on te guidera. <a href="#urgence"><u>Ouvrir Urgence</u></a></p>
        ${c('', `<input type="search" id="gsQ" placeholder="Chercher : brûlure, tique, asthme…" aria-label="Chercher un geste">` + GESTES.map((g, i) => `<details data-g="${i}"><summary>${g[0]} ${g[1]}</summary><p><b>Tu vois :</b> ${g[2]}</p>${ol(g[3])}<p class="px-note">${g[4]}</p></details>`).join(''))}
        ${c('À garder en tête', li(['Aucun médicament sans ordonnance ou consigne du 15, même un antidouleur.', 'Tout soin se note au registre, avec l\'heure et ton nom.', 'Ces fiches sont un aide-mémoire. Elles ne remplacent pas une formation aux premiers secours (PSC) ni l\'avis du 15.']) + '<a class="link-btn" href="#infirmerie">Ouvrir l\'infirmerie</a>')}</div>`;
      A.$('#gsQ').oninput = (e) => { const q = A.norm(e.target.value); A.$$('details', p).forEach((d) => { d.hidden = !A.norm(d.textContent).includes(q); }); };
    } });

  /* Pointage répété */
  let tic = null;
  outil('comptage', 'sante', 'checks', 'ad', 'Compter régulièrement', 'Un rappel toutes les 5 à 30 minutes pour recompter : plage, forêt, parc, musée.', {
    init(p, A) {
      let s = A.store.get('comptage', { n: 0, min: 10, on: false, next: 0, log: [] });
      if (!s.n) s.n = A.kids().length || 12;
      const sauve = () => A.store.set('comptage', s);
      p.innerHTML = `<div class="px px-2">${c('Réglage', `<div class="px-l"><label>Enfants à compter<input type="number" id="cpN" min="1" max="300"></label><label>Rappel toutes les<select id="cpM">${opts([[5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [30, '30 min']], s.min)}</select></label></div>
        <div class="px-b">${btn('cpGo', 'Démarrer')}${btn('cpPrep', 'Avertir 2 min avant de partir', 'ghost')}</div><div class="px-gros" id="cpT" role="timer">--:--</div><p class="tiny">Garde l'écran allumé et la page ouverte : le téléphone peut couper le son en veille.</p>`)}
        ${c('Mon comptage', `<div class="px-b" style="justify-content:center"><button type="button" class="px-x" id="cpMoins" aria-label="Retirer un">−1</button><span class="px-gros" id="cpC">0</span><button type="button" class="px-x" id="cpPlus" aria-label="Ajouter un" style="min-width:110px;min-height:84px;font-size:2rem">+1</button></div><div class="px-b">${btn('cpOk', 'Valider ce comptage')}<button type="button" class="link-btn" id="cpZ">Remettre à zéro</button></div><ul class="px-li" id="cpLog"></ul>`)}</div>`;
      let k = 0, wl = null, cx = null;
      A.$('#cpN').value = s.n;
      const son = () => { try { cx = cx || new (window.AudioContext || window.webkitAudioContext)(); [0, .3, .6].forEach((d) => { const o = cx.createOscillator(), g = cx.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g); g.connect(cx.destination); o.start(cx.currentTime + d); o.stop(cx.currentTime + d + .18); }); } catch (e) { /* pas de son */ } if (navigator.vibrate) navigator.vibrate([300, 150, 300]); };
      const dessine = () => {
        A.$('#cpC').textContent = `${k}/${s.n}`; A.$('#cpGo').firstChild.textContent = s.on ? 'Arrêter' : 'Démarrer';
        A.$('#cpLog').innerHTML = s.log.slice(-8).reverse().map((l) => `<li class="${l.c === l.n ? 'bon' : 'mal'}"><span>${heure(l.t)}</span><b>${l.c} / ${l.n}</b></li>`).join('');
      };
      const seconde = () => {
        if (!s.on) { A.$('#cpT').textContent = '--:--'; return; }
        const r = Math.ceil((s.next - Date.now()) / 1000);
        A.$('#cpT').textContent = r > 0 ? `${A.pad(Math.floor(r / 60))}:${A.pad(r % 60)}` : 'Compte !';
        if (r <= 0 && r % 15 === 0) { son(); A.toast('C\'est le moment de recompter le groupe'); }
      };
      clearInterval(tic); tic = setInterval(seconde, 1000);
      A.$('#cpN').onchange = (e) => { s.n = Math.max(1, nb(e.target.value)); sauve(); dessine(); };
      A.$('#cpM').onchange = (e) => { s.min = +e.target.value; if (s.on) s.next = Date.now() + s.min * 6e4; sauve(); };
      A.$('#cpGo').onclick = async () => { s.on = !s.on; s.next = Date.now() + s.min * 6e4; son(); sauve(); dessine(); seconde(); try { if (s.on && navigator.wakeLock) wl = await navigator.wakeLock.request('screen'); else if (wl) wl.release(); } catch (e) { /* facultatif */ } };
      A.$('#cpPrep').onclick = () => { s.on = true; s.next = Date.now() + 12e4; son(); sauve(); dessine(); seconde(); A.toast('Départ dans 2 minutes : préviens les enfants'); };
      A.$('#cpPlus').onclick = () => { k++; if (navigator.vibrate) navigator.vibrate(20); dessine(); };
      A.$('#cpMoins').onclick = () => { k = Math.max(0, k - 1); dessine(); }; A.$('#cpZ').onclick = () => { k = 0; dessine(); };
      A.$('#cpOk').onclick = () => {
        if (!k) return A.toast('Compte d\'abord les enfants');
        s.log.push({ t: Date.now(), c: k, n: s.n }); s.log = s.log.slice(-60); if (s.on) s.next = Date.now() + s.min * 6e4;
        A.toast(k === s.n ? 'Le compte est bon' : k < s.n ? `Il manque ${s.n - k} : recompte, puis lance les recherches` : 'Trop d\'enfants : recompte');
        k = 0; sauve(); dessine(); seconde();
      };
      dessine(); seconde();
    } });

  outil('baignade', 'sante', 'shield', 'ad', 'Baignade', 'Combien d\'animateurs/ices dans l\'eau, et tout ce qu\'on vérifie avant.', {
    init(p, A) {
      const V = ['Lieu autorisé, drapeau et météo vérifiés', 'Responsable de la baignade désigné/e et qualifié/e', 'Je me suis présenté/e au poste de secours ou au surveillant/e', 'Zone délimitée et montrée aux enfants', 'Signal de sortie de l\'eau appris', 'Binômes formés : chacun surveille son copain ou sa copine', 'Non-nageurs repérés (bonnet ou bracelet)', 'Trousse de secours et téléphone sur le bord', 'Crème solaire, chapeau et eau', 'Enfants comptés à l\'entrée, pendant et à la sortie'];
      p.innerHTML = `<div class="px"><div class="px-2">${c('Qui va dans l\'eau en même temps ?', `<div class="px-l"><label>Moins de 6 ans<input type="number" id="bgP" min="0" value="0"></label><label>6 ans et plus<input type="number" id="bgG" min="0" value="16"></label></div><div id="bgR" aria-live="polite"></div>`)}
        ${c('Avant d\'entrer dans l\'eau', `<div id="bgV">${V.map((v, i) => `<label class="check-item" style="display:flex"><input type="checkbox" data-v="${i}"><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span>${v}</span></label>`).join('')}</div><button type="button" class="link-btn" id="bgZ">Nouvelle baignade</button>`)}</div>
        ${c('Les règles', li(['Un/une responsable qualifié/e surveille toute la baignade. Il ou elle ne compte pas dans les nombres ci-dessus.', 'Moins de 6 ans : 1 animateur/ice dans l\'eau pour 5 enfants, 20 enfants dans l\'eau au maximum.', '6 ans et plus : 1 animateur/ice pour 8 enfants, 40 dans l\'eau au maximum.', 'Hors baignade aménagée, la zone est marquée : bouées reliées par un filin pour les moins de 12 ans, balises au-delà.', 'Dès 12 ans, en piscine surveillée, des groupes de 8 au plus peuvent se baigner sans animateur/ice sur place, avec l\'accord du surveillant/e et un accord préparé avec les jeunes.']) + '<p class="tiny">Source : arrêté du 25 avril 2012 (art. R227-13 du code de l\'action sociale). Vérifie le texte en vigueur et les consignes de ton organisateur.</p><a class="link-btn" href="#comptage">Lancer le rappel de comptage</a>')}</div>`;
      const maj = () => {
        const a = nb(A.$('#bgP').value), b = nb(A.$('#bgG').value), t = Math.ceil(a / 5) + Math.ceil(b / 8), w = [];
        if (a > 20) w.push(`Trop de moins de 6 ans : fais ${Math.ceil(a / 20)} passages de 20 au plus.`);
        if (b > 40) w.push(`Trop d'enfants : fais ${Math.ceil(b / 40)} passages de 40 au plus.`);
        if (a && b) w.push('Âges mélangés : garde les plus jeunes dans une zone à part.');
        A.$('#bgR').innerHTML = `<p><span class="px-gros">${t}</span> <b>${t > 1 ? 'animateurs/ices' : 'animateur/ice'}</b>, plus le ou la responsable de baignade</p>${w.map((x) => `<p class="px-alerte" style="margin-top:8px">${x}</p>`).join('')}`;
      };
      p.addEventListener('input', maj); A.$('#bgZ').onclick = () => A.$$('#bgV input').forEach((x) => { x.checked = false; }); maj();
    } });

  outil('meteo', 'sante', 'compass', 'ad', 'Orage et chaleur', 'Mesure la distance de l\'orage et retrouve quoi faire.', {
    init(p, A) {
      p.innerHTML = `<div class="px"><div class="px-2">${c('L\'orage est à combien ?', `<p>Touche quand tu vois l'éclair, puis quand tu entends le tonnerre.</p>${btn('orB', '⚡ Je vois l\'éclair')}<div class="px-gros" id="orS">0 s</div><p id="orR" aria-live="polite"></p>`)}
        ${c('Dehors avec un groupe', li(['Moins de 30 secondes entre éclair et tonnerre : tout le monde à l\'abri, tout de suite.', 'Abri : un bâtiment en dur, ou un véhicule fermé.', 'Jamais sous un arbre isolé, sous un auvent, près de l\'eau, d\'une clôture ou d\'un poteau. Sors de la tente.', 'Rien autour ? Accroupis, pieds joints, à distance les uns des autres, loin des crêtes.', 'Attends 30 minutes après le dernier coup de tonnerre.']))}</div>
        <div class="px-2">${c('Forte chaleur', li(['Un verre d\'eau toutes les 20 à 30 minutes, sans attendre la soif.', 'Chapeau, vêtements légers, ombre. Crème solaire toutes les 2 heures et après chaque bain.', 'Pas de jeu qui court entre 11 h et 17 h : passe aux jeux calmes, aux ateliers ou aux jeux d\'eau.', 'Volets fermés le jour, fenêtres ouvertes la nuit.', 'Les plus petits et les enfants malades sont surveillés de plus près.']) + '<div class="px-b"><a class="link-btn" href="#secours">Reconnaître un coup de chaleur</a><a class="link-btn" href="#idees">Trouver un jeu calme</a></div>')}
        ${c('Avant chaque sortie', '<p>Regarde la vigilance du département et note la décision au cahier.</p><a class="kbtn kbtn-ghost" href="https://vigilance.meteofrance.fr" target="_blank" rel="noopener">Vigilance Météo-France</a>' + li(['Orange : reporte ou change de lieu.', 'Rouge : personne ne sort, suis les consignes de la préfecture.', 'Vent fort : pas de forêt, pas de barnum, pas de tente.']))}</div></div>`;
      let t0 = 0, iv = null; const b = A.$('#orB');
      b.onclick = () => {
        if (!t0) { t0 = Date.now(); b.firstChild.textContent = '🔊 J\'entends le tonnerre'; A.$('#orR').textContent = ''; iv = setInterval(() => { const s = (Date.now() - t0) / 1000; A.$('#orS').textContent = s.toFixed(1) + ' s'; if (s > 90) fin(s); }, 100); } else fin((Date.now() - t0) / 1000);
      };
      const fin = (s) => { clearInterval(iv); t0 = 0; b.firstChild.textContent = '⚡ Je vois l\'éclair'; A.$('#orS').textContent = s.toFixed(1) + ' s'; A.$('#orR').innerHTML = `<b>Environ ${(s / 3).toFixed(1).replace('.', ',')} km.</b> ${s < 30 ? 'À l\'abri maintenant.' : 'Il peut se rapprocher vite : prépare le retour et mesure encore.'}`; };
    } });

  const INC = { inNom: 'Personne concernée', inAge: 'Âge', inDate: 'Date et heure', inLieu: 'Lieu précis', inAct: 'Activité en cours', inEnc: 'Encadrement présent', inFaits: 'Les faits', inEtat: 'Blessures ou état constaté', inSoins: 'Gestes et soins, heures, secours', inTem: 'Témoins', inFam: 'Famille prévenue (qui, quand)', inQui: 'Rédigé par' };
  outil('incident', 'sante', 'alert', 'ad', 'Déclarer un accident', 'Note les faits à chaud et sache qui prévenir, dans quel ordre.', {
    init(p, A) {
      let s = A.store.get('incident', {}), E = A.store.get('incident-etapes', []);
      const ET = ['Enfant pris en charge, groupe en sécurité', 'Direction prévenue', 'Organisateur prévenu', 'Famille prévenue par téléphone', 'Accident grave ou risque grave : SDJES informé sans délai par l\'organisateur ou la direction', 'Assurance : déclaration dans le délai du contrat', 'Salarié/e blessé/e : déclaration d\'accident du travail sous 48 heures', 'Registre des soins et cahier de bord remplis', 'Certificat médical conservé'];
      const long = ['inFaits', 'inEtat', 'inSoins'];
      p.innerHTML = `<div class="px-2">${c('Les faits', Object.entries(INC).map(([k, t]) => `<label>${t}${long.includes(k) ? `<textarea id="${k}" rows="3"></textarea>` : `<input type="${k === 'inDate' ? 'datetime-local' : 'text'}" id="${k}">`}</label>`).join('') + `<p class="tiny">Écris ce que tu as vu et entendu, sans supposer ni accuser.</p><div class="px-b">${btn('inImp', 'Imprimer')}${btn('inCah', 'Ajouter au cahier', 'ghost')}<button type="button" class="link-btn" id="inZ">Nouvelle déclaration</button></div>`)}
        <div class="px">${c('Qui prévenir', `<div id="inE">${ET.map((x, i) => `<label class="check-item" style="display:flex"><input type="checkbox" data-e="${i}"${E.includes(i) ? ' checked' : ''}><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span>${x}</span></label>`).join('')}</div>`)}
        ${c('Ce qui se signale sans délai', li(['Décès, accident avec hospitalisation ou séquelles possibles, accident de plusieurs enfants.', 'Disparition, incendie, intoxication, intervention de la police ou des pompiers.', 'Violences, agression, ou tout danger pour la santé et la sécurité physique ou morale.']) + '<p class="tiny">Article R227-11 du code de l\'action sociale et des familles. Demande au SDJES du département son formulaire de déclaration d\'événement grave.</p><p class="px-alerte">Un enfant se confie sur des violences : écoute, ne promets pas le secret, n\'enquête pas, préviens la direction. Le <a href="tel:119"><u>119</u></a> conseille jour et nuit.</p>')}</div></div>`;
      const lire = () => { Object.keys(INC).forEach((k) => { s[k] = A.$('#' + k).value; }); A.store.set('incident', s); };
      Object.keys(INC).forEach((k) => { A.$('#' + k).value = s[k] || ''; });
      p.addEventListener('change', (e) => { if (e.target.dataset.e != null) { E = A.$$('#inE input').filter((x) => x.checked).map((x) => +x.dataset.e); A.store.set('incident-etapes', E); } else lire(); });
      const plein = () => Object.entries(INC).filter(([k]) => (s[k] || '').trim());
      A.$('#inImp').onclick = () => { lire(); A.printPage('Déclaration d\'accident', `<h1>Compte rendu d'accident</h1><div class="meta"><span>${A.esc(A.sej().name || 'Séjour')}</span><span>${A.esc(A.sej().orga || '')}</span></div><table>${Object.entries(INC).map(([k, t]) => `<tr><th style="width:30%">${t}</th><td style="white-space:pre-wrap">${A.esc((s[k] || '').replace('T', ' à ')) || '&nbsp;'}</td></tr>`).join('')}</table><p style="margin-top:40px">Date et signature :</p>`); };
      A.$('#inCah').onclick = () => { lire(); if (!s.inFaits) return A.toast('Décris d\'abord les faits'); A.note('ACCIDENT\n' + plein().map(([k, t]) => `${t} : ${s[k].replace('T', ' ')}`).join('\n'), 'incident', true); A.toast('Ajouté au cahier de bord'); };
      A.$('#inZ').onclick = () => { if (!confirm('Vider cette déclaration ? Pense à l\'imprimer ou à l\'ajouter au cahier avant.')) return; s = {}; E = []; A.store.set('incident', s); A.store.set('incident-etapes', E); Object.keys(INC).forEach((k) => { A.$('#' + k).value = ''; }); A.$$('#inE input').forEach((x) => { x.checked = false; }); };
    } });

  const FROID = [['Viande hachée', -5, 2], ['Poisson frais', -2, 2], ['Plat préparé à l\'avance, froid', 0, 3], ['Volaille, produits très périssables', 0, 4], ['Yaourts, beurre, œufs frais entamés', 0, 8], ['Surgelés, glaces', -40, -18], ['Plat chaud en attente ou au service', 63, 100], ['Réfrigérateur (contrôle du jour)', 0, 4]];
  outil('haccp', 'sante', 'thermo', 'ad', 'Températures des repas', 'Contrôle le frigo, la glacière et le plat chaud, et garde le relevé.', {
    init(p, A) {
      let l = A.store.get('temperatures', []);
      p.innerHTML = `<div class="px-2">${c('Nouveau relevé', `<label>Produit<select id="tpQ">${FROID.map((f, i) => `<option value="${i}">${f[0]}</option>`).join('')}</select></label><label>Température mesurée (°C)<input type="number" step="0.1" id="tpV" inputmode="decimal"></label><p id="tpR" aria-live="polite"></p>${btn('tpAdd', 'Enregistrer le relevé')}`)}
        ${c('Relevés', '<ul class="px-li" id="tpL"></ul><div class="px-b">' + btn('tpImp', 'Imprimer', 'ghost') + '<button type="button" class="link-btn" id="tpZ">Tout effacer</button></div>')}</div>
        <div class="px" style="margin-top:14px">${c('Pique-nique, camp et cuisine avec les enfants', li(['Glacière avec pains de glace, thermomètre dedans, à l\'ombre. Viande et mayonnaise : à éviter en randonnée.', 'Mains lavées avant de cuisiner, avant le repas et après les toilettes.', 'Viande hachée, volaille et œufs : bien cuits à cœur, jamais rosés pour les enfants.', 'Hors du froid : 2 heures au maximum, et moins s\'il fait chaud.', 'Repas préparés sur place : garde un plat témoin de 80 à 100 g pendant 5 jours au froid.', 'Allergies affichées en cuisine, ustensiles séparés.']) + '<p class="tiny">Repères : arrêté du 21 décembre 2009 et mémentos départementaux des accueils de mineurs. L\'étiquette du fabricant passe avant si elle est plus stricte.</p>')}</div>`;
      const etat = (i, v) => { const f = FROID[i]; return v >= f[1] && v <= f[2]; }, lim = (i) => (FROID[i][1] === 63 ? 'au moins 63 °C' : `${FROID[i][2]} °C au plus`);
      const liste = () => { A.$('#tpL').innerHTML = l.slice(-20).reverse().map((x) => `<li class="${etat(x.i, x.v) ? 'bon' : 'mal'}"><span>${FROID[x.i][0]}<small>${heure(x.t)}</small></span><b>${String(x.v).replace('.', ',')} °C</b></li>`).join('') || vide('Aucun relevé.'); };
      const maj = () => { const i = +A.$('#tpQ').value, r = A.$('#tpV').value; A.$('#tpR').innerHTML = r === '' ? `Attendu : <b>${lim(i)}</b>` : etat(i, +r) ? `<b>Correct</b> (${lim(i)})` : `<span class="px-alerte" style="display:block">Hors limite : ${lim(i)}. Ne sers pas en cas de doute, et préviens la cuisine ou la direction.</span>`; };
      p.addEventListener('input', maj);
      A.$('#tpAdd').onclick = () => { const r = A.$('#tpV').value; if (r === '') return A.toast('Indique la température'); l.push({ t: Date.now(), i: +A.$('#tpQ').value, v: +r }); l = l.slice(-300); A.store.set('temperatures', l); A.$('#tpV').value = ''; maj(); liste(); };
      A.$('#tpZ').onclick = () => { if (l.length && confirm('Effacer tous les relevés ?')) { l = []; A.store.set('temperatures', l); liste(); } };
      A.$('#tpImp').onclick = () => A.printPage('Relevé des températures', `<h1>Relevé des températures</h1><table><tr><th>Date</th><th>Produit</th><th>Attendu</th><th>Mesuré</th><th>Conforme</th></tr>${l.map((x) => `<tr><td>${heure(x.t)}</td><td>${FROID[x.i][0]}</td><td>${lim(x.i)}</td><td>${x.v} °C</td><td>${etat(x.i, x.v) ? 'Oui' : 'NON'}</td></tr>`).join('')}</table>`);
      maj(); liste();
    } });

  /* ================= QUOTIDIEN ================= */
  /* grille enfants × cases, commune au suivi du jour et aux documents */
  function grille(cle, defaut, parJour, titre) {
    return {
      init(p, A) {
        let cols = A.store.get(cle + '-colonnes', defaut), jour = A.isoDay(new Date());
        const lire = () => A.store.get(cle, {});
        p.innerHTML = `<div class="px">${c('', `<div class="px-l">${parJour ? `<label>Jour<input type="date" data-j value="${jour}"></label>` : ''}<label>Ajouter une colonne<input type="text" data-n maxlength="24" placeholder="${parJour ? 'Ex. brossage des dents' : 'Ex. test d\'aisance'}"></label><button type="button" class="kbtn kbtn-ghost" data-plus><span>Ajouter</span></button><button type="button" class="kbtn kbtn-ghost" data-imp><span>Imprimer</span></button></div><p class="tiny">Touche une case pour la cocher, un titre de colonne pour tout cocher ou retirer la colonne.</p><div data-zone></div>`)}</div>`;
        const etat = () => { const d = lire(); return parJour ? (d[jour] || {}) : d; };
        const ecrire = (e) => { let d = lire(); if (parJour) { d[jour] = e; const k = Object.keys(d).sort(); while (k.length > 31) delete d[k.shift()]; } else d = e; A.store.set(cle, d); };
        this.dessine = () => {
          const K = A.kids(), e = etat();
          A.$('[data-zone]', p).innerHTML = K.length ? `<div class="px-t"><table><thead><tr><th>${titre}</th>${cols.map((x, i) => `<th><button type="button" class="link-btn" data-col="${i}">${A.esc(x)}</button><br>${K.filter((k) => (e[k.id] || []).includes(x)).length}/${K.length}</th>`).join('')}</tr></thead><tbody>${K.map((k) => `<tr><td>${A.esc(k.n)}</td>${cols.map((x, i) => { const on = (e[k.id] || []).includes(x); return `<td><button type="button" class="px-case" data-k="${k.id}" data-c="${i}" aria-pressed="${on}" aria-label="${A.esc(k.n)}, ${A.esc(x)}">${on ? '✓' : ''}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : vide('Ajoute d\'abord les enfants dans « Mon groupe ».') + '<a class="kbtn kbtn-primary" href="#groupe">Ouvrir Mon groupe</a>';
        };
        p.addEventListener('change', (ev) => { if (ev.target.matches('[data-j]') && ev.target.value) { jour = ev.target.value; this.dessine(); } });
        p.addEventListener('click', (ev) => {
          const b = ev.target.closest('button'); if (!b) return; const e = etat();
          if (b.dataset.k) { const x = cols[b.dataset.c], a = e[b.dataset.k] || []; e[b.dataset.k] = a.includes(x) ? a.filter((y) => y !== x) : [...a, x]; ecrire(e); const s = A.$('.px-t', p), g = s.scrollLeft; this.dessine(); A.$('.px-t', p).scrollLeft = g; }
          else if (b.dataset.col != null) {
            const x = cols[b.dataset.col], K = A.kids(), tous = K.every((k) => (e[k.id] || []).includes(x));
            if (!tous) K.forEach((k) => { const a = e[k.id] || []; if (!a.includes(x)) e[k.id] = [...a, x]; });
            else if (confirm(`Tout est coché. Retirer la colonne « ${x} » ?`)) { cols = cols.filter((y) => y !== x); A.store.set(cle + '-colonnes', cols); }
            ecrire(e); this.dessine();
          } else if (b.hasAttribute('data-plus')) { const i = A.$('[data-n]', p), v = i.value.trim(); if (v && !cols.includes(v)) { cols = [...cols, v]; A.store.set(cle + '-colonnes', cols); i.value = ''; this.dessine(); } }
          else if (b.hasAttribute('data-imp')) A.printPage(titre, `<h1>${titre}</h1>${parJour ? `<p>${A.fmtDate(A.parseDay(jour))}</p>` : ''}<table><tr><th></th>${cols.map((x) => `<th>${A.esc(x)}</th>`).join('')}</tr>${A.kids().map((k) => `<tr><td>${A.esc(k.n)}</td>${cols.map((x) => `<td>${(e[k.id] || []).includes(x) ? '✓' : '☐'}</td>`).join('')}</tr>`).join('')}</table>`);
        });
      },
      rendu() { this.dessine(); } };
  }
  outil('suivi', 'quotidien', 'checks', 'a', 'Suivi du jour', 'Douche, crème, gourde, casquette, courrier… une case par enfant.', grille('suivi', ['Douche', 'Dents', 'Crème solaire', 'Gourde', 'Casquette', 'A mangé'], true, 'Suivi du jour'));
  outil('dossiers', 'sejour', 'clipboard', 'd', 'Documents reçus', 'Fiches sanitaires, autorisations, ordonnances : vois tout de suite ce qui manque.', grille('dossiers', ['Fiche sanitaire', 'Autorisation de soins', 'Droit à l\'image', 'Vaccins', 'Test d\'aisance', 'Contacts à jour'], false, 'Documents reçus'));

  outil('transmissions', 'quotidien', 'message', 'ad', 'Transmissions', 'Ce que l\'équipe suivante doit savoir, à cocher une fois lu.', {
    init(p, A) {
      let l = A.store.get('transmissions', []); const P = ['À savoir', 'À faire', 'Urgent'];
      p.innerHTML = `<div class="px-2">${c('Laisser une info', `<label>Message<textarea id="trT" rows="3" placeholder="Ex. Lina a mal dormi, sieste possible. Ballons à regonfler."></textarea></label><div class="px-l"><label>Type<select id="trP">${opts(P)}</select></label><label>Pour<input type="text" id="trQ" placeholder="Ex. équipe du soir"></label><label>De<input type="text" id="trD" placeholder="Ton prénom"></label></div>${btn('trA', 'Ajouter')}`)}${c('En cours', `<ul class="px-li" id="trL"></ul><div class="px-b">${btn('trC', 'Copier pour l\'équipe', 'ghost')}<button type="button" class="link-btn" id="trZ">Effacer celles qui sont lues</button></div>`)}</div>`;
      const s = () => { A.store.set('transmissions', l); d(); };
      const tri = () => l.slice().sort((a, b) => a.f - b.f || P.indexOf(b.p) - P.indexOf(a.p) || b.t - a.t);
      const d = () => { A.$('#trL').innerHTML = tri().map((x) => `<li class="${x.p === 'Urgent' ? 'mal' : ''} ${x.f ? 'fait' : ''}"><span>${A.esc(x.x)}<small>${x.p}${x.q ? `, pour ${A.esc(x.q)}` : ''}${x.d ? `, de ${A.esc(x.d)}` : ''}, ${heure(x.t)}</small></span><button type="button" class="px-x" data-i="${x.id}" aria-pressed="${!!x.f}">${x.f ? '✓ Lu' : 'Lu'}</button></li>`).join('') || vide('Rien à transmettre.'); };
      A.$('#trA').onclick = () => { const x = A.$('#trT').value.trim(); if (!x) return A.toast('Écris ton message'); l.push({ id: A.uid(), t: Date.now(), x, p: A.$('#trP').value, q: A.$('#trQ').value.trim(), d: A.$('#trD').value.trim(), f: 0 }); A.$('#trT').value = ''; s(); };
      A.$('#trL').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { const x = l.find((y) => y.id === b.dataset.i); x.f = x.f ? 0 : 1; s(); } };
      A.$('#trZ').onclick = () => { l = l.filter((x) => !x.f); s(); };
      A.$('#trC').onclick = async () => { const o = tri().filter((x) => !x.f); if (!o.length) return A.toast('Rien à copier'); A.toast(await A.copyText('Transmissions\n' + o.map((x) => `- ${x.p === 'À savoir' ? '' : x.p.toUpperCase() + ' : '}${x.x}${x.q ? ` (pour ${x.q})` : ''}`).join('\n')) ? 'Copié' : 'Copie impossible'); };
      d();
    } });

  outil('ronde', 'quotidien', 'bed', 'ad', 'Coucher et nuit', 'Le rituel du soir, les rondes et les réveils de la nuit.', {
    init(p, A) {
      let l = A.store.get('rondes', []);
      const R = ['Toilettes, dents, pyjama', 'Traitements du soir donnés', 'Doudous, lampes et gourdes prêts', 'Un mot à chacun, enfants inquiets repérés', 'Histoire ou musique calme', 'Sorties de secours dégagées, couloir éclairé', 'Chacun sait qui réveiller la nuit, et où', 'Enfants comptés dans leur lit'];
      const T = ['Ronde : tout est calme', 'Cauchemar', 'Mal du pays', 'Malade', 'Lit à changer', 'Bruit', 'Autre'];
      p.innerHTML = `<div class="px-2">${c('Le coucher', `<div id="rdR">${R.map((v) => `<label class="check-item" style="display:flex"><input type="checkbox"><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span>${v}</span></label>`).join('')}</div><button type="button" class="link-btn" id="rdRz">Remettre à zéro</button><div class="px-b"><a class="kbtn kbtn-ghost" href="../index.html">Trouver un conte ou une comptine</a></div>`)}
        <div class="px">${c('Cette nuit', `<div class="px-l"><label>Quoi<select id="rdT">${opts(T)}</select></label><label>Enfant ou chambre<input type="text" id="rdQ" list="rdK"><datalist id="rdK"></datalist></label></div><label>Détail<input type="text" id="rdX" placeholder="Ex. rassuré, rendormi en 10 min"></label>${btn('rdA', 'Noter avec l\'heure')}<ul class="px-li" id="rdL"></ul><button type="button" class="link-btn" id="rdC">Envoyer la nuit au cahier de bord</button>`)}
        ${c('Bons réflexes', li(['Lit mouillé : change les draps discrètement, sans témoin ni remarque, et préviens seulement qui doit savoir.', 'Mal du pays : écoute, propose une mission pour demain, évite l\'appel aux parents en pleine nuit.', 'Fièvre, douleur ou vomissements : assistant/e sanitaire, puis 15 si tu as un doute.', 'Reste visible et à deux adultes joignables. Porte entrouverte quand tu parles à un enfant.']))}</div></div>`;
      const d = () => { A.$('#rdL').innerHTML = l.slice(-15).reverse().map((x) => `<li class="${x.k === T[0] ? 'bon' : ''}"><span>${A.esc(x.k)}${x.q ? ` : ${A.esc(x.q)}` : ''}<small>${heure(x.t)}${x.x ? ', ' + A.esc(x.x) : ''}</small></span><button type="button" class="px-x" data-i="${x.id}" aria-label="Supprimer">✕</button></li>`).join(''); }; this.k = () => { A.$('#rdK').innerHTML = A.kids().map((k) => `<option value="${A.esc(k.n)}">`).join(''); };
      A.$('#rdA').onclick = () => { l.push({ id: A.uid(), t: Date.now(), k: A.$('#rdT').value, q: A.$('#rdQ').value.trim(), x: A.$('#rdX').value.trim() }); l = l.slice(-200); A.store.set('rondes', l); A.$('#rdQ').value = A.$('#rdX').value = ''; d(); };
      A.$('#rdL').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { l = l.filter((x) => x.id !== b.dataset.i); A.store.set('rondes', l); d(); } };
      A.$('#rdC').onclick = () => { const n = l.filter((x) => Date.now() - x.t < 432e5); if (!n.length) return A.toast('Rien de noté depuis 12 heures'); A.note('NUIT\n' + n.map((x) => `${heure(x.t)} ${x.k}${x.q ? ' : ' + x.q : ''}${x.x ? ' (' + x.x + ')' : ''}`).join('\n'), 'info'); A.toast('Ajouté au cahier'); };
      A.$('#rdRz').onclick = () => A.$$('#rdR input').forEach((x) => { x.checked = false; });
      d();
    },
    rendu() { this.k(); } });

  outil('perdus', 'quotidien', 'compass', 'ad', 'Objets trouvés', 'Note l\'objet et l\'endroit, retrouve à qui il est, imprime l\'affiche.', {
    init(p, A) {
      let l = A.store.get('perdus', []);
      p.innerHTML = `<div class="px-2">${c('Un objet trouvé', `<label>Objet<input type="text" id="obN" placeholder="Ex. sweat bleu, taille 10 ans"></label><div class="px-l"><label>Trouvé où<input type="text" id="obO"></label><label>À qui, si tu sais<input type="text" id="obQ"></label></div>${btn('obA', 'Ajouter')}`)}${c('La caisse des objets', `<ul class="px-li" id="obL"></ul>${btn('obI', 'Imprimer l\'affiche', 'ghost')}`)}</div>`;
      const s = () => { A.store.set('perdus', l); d(); }, d = () => { A.$('#obL').innerHTML = l.slice().sort((a, b) => a.r - b.r || b.t - a.t).map((x) => `<li class="${x.r ? 'fait' : ''}"><span>${A.esc(x.n)}<small>${[x.o && A.esc(x.o), x.q && 'à ' + A.esc(x.q), heure(x.t)].filter(Boolean).join(', ')}</small></span><button type="button" class="px-x" data-i="${x.id}" aria-pressed="${!!x.r}">${x.r ? '✓ Rendu' : 'Rendu'}</button><button type="button" class="px-x" data-x="${x.id}" aria-label="Supprimer">✕</button></li>`).join('') || vide('Rien pour l\'instant.'); };
      A.$('#obA').onclick = () => { const n = A.$('#obN').value.trim(); if (!n) return A.toast('Décris l\'objet'); l.push({ id: A.uid(), t: Date.now(), n, o: A.$('#obO').value.trim(), q: A.$('#obQ').value.trim(), r: 0 }); ['#obN', '#obO', '#obQ'].forEach((i) => { A.$(i).value = ''; }); s(); };
      A.$('#obL').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { const x = l.find((y) => y.id === b.dataset.i); x.r = x.r ? 0 : 1; } else l = l.filter((y) => y.id !== b.dataset.x); s(); };
      A.$('#obI').onclick = () => { const o = l.filter((x) => !x.r); if (!o.length) return A.toast('Aucun objet en attente'); A.printPage('Objets trouvés', `<h1>Objets trouvés : c'est à toi ?</h1><table><tr><th>Objet</th><th>Trouvé</th></tr>${o.map((x) => `<tr><td style="font-size:18px">${A.esc(x.n)}</td><td>${A.esc(x.o)}</td></tr>`).join('')}</table>`); };
      d();
    } });

  outil('trousseau', 'quotidien', 'suitcase', 'a', 'Valises', 'L\'inventaire à l\'arrivée et au départ, enfant par enfant.', {
    init(p, A) {
      const D0 = [['Culottes ou slips', 8], ['Chaussettes (paires)', 8], ['T-shirts', 8], ['Pulls', 2], ['Pantalons', 2], ['Shorts', 3], ['Pyjama', 2], ['Maillot de bain', 1], ['Serviettes', 2], ['Trousse de toilette', 1], ['Vêtement de pluie', 1], ['Chaussures (paires)', 2], ['Casquette', 1], ['Gourde', 1], ['Duvet ou draps', 1], ['Doudou', 1]];
      let M = A.store.get('trousseau-modele', D0), I = A.store.get('trousseau', {}), qui = '';
      p.innerHTML = `<div class="px">${c('', `<div class="px-l"><label>Enfant<select id="vaK"></select></label>${btn('vaI', 'Imprimer cette fiche', 'ghost')}${btn('vaL', 'Imprimer la liste vide', 'ghost')}</div><div id="vaT"></div><div class="px-l"><label>Ajouter un article au modèle<input type="text" id="vaN"></label><button type="button" class="kbtn kbtn-ghost" id="vaP"><span>Ajouter</span></button></div>`)}</div>`;
      const d = () => {
        const K = A.kids(); if (!K.some((k) => k.id === qui)) qui = K.length ? K[0].id : '';
        A.$('#vaK').innerHTML = K.map((k) => `<option value="${k.id}"${k.id === qui ? ' selected' : ''}>${A.esc(k.n)}</option>`).join('');
        const f = I[qui] || {};
        A.$('#vaT').innerHTML = qui ? `<div class="px-t"><table><thead><tr><th>Article</th><th>Conseillé</th><th>Arrivée</th><th>Départ</th></tr></thead><tbody>${M.map(([n, q]) => { const v = f[n] || ['', '']; return `<tr><td>${A.esc(n)}</td><td>${q || ''}</td>${[0, 1].map((i) => `<td><input type="number" min="0" inputmode="numeric" style="width:74px" data-n="${A.esc(n)}" data-i="${i}" value="${v[i]}" aria-label="${A.esc(n)}, ${i ? 'départ' : 'arrivée'}"></td>`).join('')}</tr>`; }).join('')}</tbody></table></div><p id="vaM"></p>` : vide('Ajoute d\'abord les enfants dans « Mon groupe ».');
        manque();
      };
      const manque = () => { const f = I[qui] || {}, m = Object.entries(f).filter(([, v]) => v[0] !== '' && v[1] !== '' && +v[1] < +v[0]); const z = A.$('#vaM'); if (z) z.innerHTML = m.length ? `<span class="px-alerte" style="display:block">À retrouver : ${m.map(([n, v]) => `${A.esc(n)} (${v[0] - v[1]})`).join(', ')}</span>` : ''; };
      this.maj = d;
      A.$('#vaK').onchange = (e) => { qui = e.target.value; d(); };
      A.$('#vaT').oninput = (e) => { const x = e.target; if (!x.dataset.n) return; const f = (I[qui] = I[qui] || {}), v = (f[x.dataset.n] = f[x.dataset.n] || ['', '']); v[x.dataset.i] = x.value; A.store.set('trousseau', I); manque(); };
      A.$('#vaP').onclick = () => { const n = A.$('#vaN').value.trim(); if (n && !M.some((m) => m[0] === n)) { M = [...M, [n, '']]; A.store.set('trousseau-modele', M); A.$('#vaN').value = ''; d(); } };
      const imp = (n, f) => A.printPage('Inventaire de valise', `<h1>Valise de ${n || '…………………'}</h1><table><tr><th>Article</th><th>Conseillé</th><th>Arrivée</th><th>Départ</th></tr>${M.map(([a, q]) => `<tr><td>${A.esc(a)}</td><td>${q || ''}</td><td>${(f[a] || [''])[0]}</td><td>${(f[a] || ['', ''])[1]}</td></tr>`).join('')}</table>`);
      A.$('#vaI').onclick = () => { const k = A.kids().find((x) => x.id === qui); if (k) imp(A.esc(k.n), I[qui] || {}); }; A.$('#vaL').onclick = () => imp('', {});
    },
    rendu() { this.maj(); } });

  /* ================= ACTIVITÉS ================= */
  outil('cinqmin', 'activites', 'timer', 'a', 'J\'ai 5 minutes', 'Un jeu sans matériel, tout de suite : file d\'attente, car, avant le repas.', {
    init(p, A) {
      const J = (window.JEUX || []).filter((g) => (!g.materiel || !g.materiel.length || /^(aucun|rien)/i.test(g.materiel[0])) && g.categorie !== 'pjpc' && g.categorie !== 'contes');
      const RIT = ['Je baisse la voix et je continue en chuchotant : le silence suit.', 'Rythme frappé dans les mains, que le groupe répète.', '« Si tu m\'entends, touche ton nez… touche tes genoux… »', 'Compte à rebours sur les doigts, sans un mot : à zéro, tout le monde est assis.', 'Une phrase en deux moitiés : tu dis le début, le groupe crie la fin.', 'La statue : au signal, chacun se fige dans une pose.', 'Le bras levé : chacun lève le bras et se tait quand il le voit.', 'La pluie : frotter les mains, claquer les doigts, taper les cuisses, puis tout ralentir jusqu\'au silence.'];
      p.innerHTML = `<div class="px-2">${c('Un jeu sans matériel', `<div class="px-l"><label>Âge<select id="cqA">${opts([['0', 'Tous'], ['4', '3 à 5 ans'], ['7', '6 à 8 ans'], ['10', '9 à 11 ans'], ['13', '12 à 14 ans'], ['16', '15 à 17 ans']])}</select></label><label>Durée<select id="cqD">${opts([['10', '10 min au plus'], ['15', '15 min au plus'], ['99', 'Peu importe']])}</select></label><label>Ambiance<select id="cqE">${opts([['', 'Peu importe'], ['calme', 'Calme'], ['moyen', 'Un peu vif'], ['intense', 'Se défouler']])}</select></label></div>${btn('cqB', '🎲 Un jeu, vite !')}<div id="cqR" aria-live="polite"></div>`)}
        ${c('Ramener le calme', `<p id="cqS" style="font-size:1.15rem;font-weight:800"></p>${btn('cqN', 'Une autre idée', 'ghost')}`)}</div>`;
      let dern = '';
      A.$('#cqB').onclick = () => {
        const a = +A.$('#cqA').value, d = +A.$('#cqD').value, e = A.$('#cqE').value;
        const l = J.filter((g) => (!a || (g.age[0] <= a && g.age[1] >= a)) && (g.duree || 10) <= d && (!e || g.energie === e)), r = A.shuffle(l).find((g) => g.id !== dern) || l[0];
        if (!r) { A.$('#cqR').innerHTML = vide('Aucun jeu avec ces réglages : élargis la durée ou l\'ambiance.'); return; }
        dern = r.id;
        A.$('#cqR').innerHTML = `<div class="px-note"><h3>${A.esc(r.nom)}</h3><p style="margin:6px 0">${A.esc(r.but || '')}</p><p class="tiny">${r.age[0]} à ${r.age[1]} ans, ${r.duree || 10} min, ${l.length} jeux possibles</p></div><a class="kbtn kbtn-ghost" style="margin-top:10px" href="../jeu.html?id=${encodeURIComponent(r.id)}">Lire la règle</a>`;
      };
      const n = () => { A.$('#cqS').textContent = A.shuffle(RIT).find((x) => x !== A.$('#cqS').textContent); }; A.$('#cqN').onclick = n; n();
    } });

  outil('avis', 'activites', 'heart', 'ad', 'La parole aux enfants', 'Un vote en smileys, téléphone posé sur la table, et le bilan du jour.', {
    init(p, A) {
      const S = [['😍', 'Génial'], ['🙂', 'Bien'], ['😐', 'Bof'], ['🙁', 'Pas bien'], ['😢', 'Triste']];
      let l = A.store.get('avis', []); let q = '';
      p.innerHTML = `<div class="px">${c('', `<label>La question<input type="text" id="avQ" list="avP" value="Comment s'est passée ta journée ?"><datalist id="avP">${['Comment s\'est passée ta journée ?', 'Tu as aimé la veillée ?', 'Tu as bien mangé ?', 'Comment tu te sens dans le groupe ?', 'On refait cette activité ?'].map((x) => `<option value="${x}">`).join('')}</datalist></label><div class="px-smile">${S.map((s, i) => `<button type="button" data-s="${i}">${s[0]}<small>${s[1]}</small></button>`).join('')}</div><p id="avM" aria-live="polite" style="min-height:1.5em;font-weight:800"></p>`)}${c('Résultats', '<div id="avR"></div><button type="button" class="link-btn" id="avZ">Effacer tous les votes</button><p class="tiny">Le vote est anonyme. Si un enfant se dit triste, prends un temps avec le groupe, sans chercher qui a voté.</p>')}</div>`;
      const jour = () => A.isoDay(new Date());
      const d = () => { l = l.slice(-60); A.$('#avR').innerHTML = l.length ? l.slice(-8).reverse().map((x) => { const t = x.v.reduce((a, b) => a + b, 0); return `<p style="margin:0 0 12px"><b>${A.esc(x.q)}</b> <small>${A.shortDate(A.parseDay(x.j))}, ${A.plural(t, 'vote')}</small><br>${S.map((s, i) => `${s[0]} ${x.v[i]}`).join(' &nbsp; ')}</p>`; }).join('') : vide('Aucun vote.'); };
      p.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b || b.disabled) return; q = A.$('#avQ').value.trim() || 'Vote'; let x = l.find((y) => y.j === jour() && y.q === q); if (!x) l.push(x = { j: jour(), q, v: [0, 0, 0, 0, 0] }); x.v[b.dataset.s]++; A.store.set('avis', l); d(); A.$('#avM').textContent = 'Merci ! Au suivant.'; const B = A.$$('[data-s]', p); B.forEach((y) => { y.disabled = true; }); setTimeout(() => { B.forEach((y) => { y.disabled = false; }); A.$('#avM').textContent = ''; }, 900); });
      A.$('#avZ').onclick = () => { if (l.length && confirm('Effacer tous les votes ?')) { l = []; A.store.set('avis', l); d(); } };
      d();
    } });

  /* ================= SÉJOUR ET GESTION ================= */
  const TX = [['sejour', 'Séjour de vacances (avec nuits)', 8, 12], ['extra', 'Centre de loisirs, vacances et week-ends', 8, 12], ['peri', 'Périscolaire sans PEDT, 5 h de suite au plus', 10, 14], ['peri5', 'Périscolaire sans PEDT, plus de 5 h', 8, 12], ['pedt', 'Périscolaire avec PEDT, 5 h de suite au plus', 14, 18], ['pedt5', 'Périscolaire avec PEDT, plus de 5 h', 10, 14]];
  outil('taux', 'sejour', 'people', 'd', 'Taux d\'encadrement', 'Combien de personnes en animation, et avec quels diplômes.', {
    init(p, A) {
      const K = A.kids();
      p.innerHTML = `<div class="px"><div class="px-2">${c('Mon accueil', `<label>Type<select id="txT">${TX.map((t) => `<option value="${t[0]}">${t[1]}</option>`).join('')}</select></label><div class="px-l"><label>Moins de 6 ans<input type="number" id="txP" min="0" value="${K.filter((k) => k.a < 6).length}"></label><label>6 ans et plus<input type="number" id="txG" min="0" value="${K.length ? K.filter((k) => k.a >= 6).length : 24}"></label></div>`)}${c('Il te faut au minimum', '<div id="txR" aria-live="polite"></div>')}</div>
        ${c('À savoir', li(['Au moins la moitié de l\'équipe a le BAFA ou un diplôme équivalent.', 'Au plus 20 % sans diplôme ni formation en cours. Dans une équipe de 3 ou 4, une seule personne au plus.', 'Le reste peut être stagiaire BAFA.', 'En séjour, deux personnes au moins, même pour un petit groupe.', 'La direction ne compte dans le taux que pour les petits effectifs : vérifie ton cas.', 'Vélo, randonnée, baignade, activités sportives : des règles en plus s\'appliquent.', 'Garde une marge pour les repos, les malades et les rendez-vous médicaux.']) + '<p class="tiny">Repères : articles R227-12 à R227-19 du code de l\'action sociale et des familles. Vérifie le texte en vigueur auprès du SDJES.</p><div class="px-b"><a class="link-btn" href="#service">Tableau de service</a><a class="link-btn" href="#baignade">Baignade</a></div>')}</div>`;
      const maj = () => {
        const t = TX.find((x) => x[0] === A.$('#txT').value), a = nb(A.$('#txP').value), b = nb(A.$('#txG').value);
        let n = Math.ceil(a / t[2] + b / t[3] - 1e-9); if (t[0] === 'sejour' && a + b) n = Math.max(2, n);
        const q = Math.ceil(n / 2), s = n === 3 || n === 4 ? 1 : Math.floor(n * .2);
        A.$('#txR').innerHTML = `<p><span class="px-gros">${n}</span> <b>en animation</b></p>${li([`${q} diplômé/e${q > 1 ? 's' : ''} BAFA ou équivalent au moins`, `${s} sans diplôme au plus`, `Moins de 6 ans : 1 pour ${t[2]}`, `6 ans et plus : 1 pour ${t[3]}`])}`;
      };
      p.addEventListener('input', maj); maj();
    } });

  const PORT = [['Pain', 30, 40, 75], ['Crudités (tomate, concombre)', 60, 80, 110], ['Salade de pâtes ou de riz en entrée', 60, 80, 125], ['Viande ou poisson', 50, 70, 110], ['Steak haché', 50, 70, 100], ['Saucisse (pièces de 50 g, crues)', 1, 2, 2.5, 'u'], ['Œufs durs', .5, 1, 1.5, 'u'], ['Pâtes, riz, légumes secs (cuits)', 120, 170, 225], ['Purée', 150, 200, 250], ['Légumes cuits', 100, 100, 150], ['Fromage', 18, 25, 30], ['Yaourts', 1, 1, 1, 'u'], ['Fruits (pièces)', 1, 1, 1, 'u'], ['Compote', 100, 100, 125]];
  outil('quantites', 'gestion', 'clipboard', 'd', 'Quantités pour un repas', 'Du nombre de convives à la liste de courses.', {
    init(p, A) {
      const K = A.kids(), f = (a, b) => K.filter((k) => k.a >= a && k.a <= b).length;
      p.innerHTML = `<div class="px"><div class="px-2">${c('Qui mange ?', `<div class="px-l"><label>3 à 5 ans<input type="number" id="qtA" min="0" value="${f(0, 5)}"></label><label>6 à 11 ans<input type="number" id="qtB" min="0" value="${K.length ? f(6, 11) : 24}"></label><label>12 ans et plus, adultes<input type="number" id="qtC" min="0" value="${f(12, 99) + (A.team().length || 4)}"></label><label>Marge<select id="qtM">${opts([[1, 'Aucune'], [1.05, '5 %'], [1.1, '10 %']], 1.05)}</select></label></div>`)}${c('Au menu', `<div class="al-chips" id="qtQ">${PORT.map((x, i) => `<button type="button" data-i="${i}" class="${[0, 1, 3, 7, 12].includes(i) ? 'on' : ''}">${x[0]}</button>`).join('')}</div>`)}</div>
        ${c('À prévoir', `<div class="px-t"><table><thead><tr><th>Aliment</th><th>Quantité prête à manger</th></tr></thead><tbody id="qtR"></tbody></table></div><div class="px-b">${btn('qtCo', 'Copier la liste', 'ghost')}</div>${li(['Pâtes et riz crus : compte à peu près le tiers du poids cuit.', 'Viande et poisson : achète environ 20 % de plus, ils réduisent à la cuisson.', 'Eau : un litre et demi par personne et par jour, davantage par forte chaleur.'])}<p class="tiny">Portions d'après les grammages indicatifs du GEMRCN pour la restauration collective. Adapte à l'appétit du groupe et aux régimes.</p>`)}</div>`;
      let t = '';
      const maj = () => {
        const n = ['A', 'B', 'C'].map((x) => nb(A.$('#qt' + x).value)), m = +A.$('#qtM').value;
        const r = A.$$('#qtQ .on').map((b) => { const x = PORT[b.dataset.i], q = (n[0] * x[1] + n[1] * x[2] + n[2] * x[3]) * m; return [x[0], x[4] ? `${Math.ceil(q)}` : q >= 1000 ? `${(Math.ceil(q / 100) / 10).toString().replace('.', ',')} kg` : `${Math.ceil(q / 10) * 10} g`]; });
        A.$('#qtR').innerHTML = r.map((x) => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join(''); t = `Repas pour ${n[0] + n[1] + n[2]} personnes\n` + r.map((x) => `- ${x[0]} : ${x[1]}`).join('\n');
      };
      p.addEventListener('input', maj); A.$('#qtQ').onclick = (e) => { const b = e.target.closest('button'); if (b) { b.classList.toggle('on'); maj(); } };
      A.$('#qtCo').onclick = async () => A.toast(await A.copyText(t) ? 'Liste copiée' : 'Copie impossible'); maj();
    } });

  const KIT = { 'Trousse de secours': [['Compresses stériles', 20], ['Pansements', 30], ['Bandes', 4], ['Sparadrap', 2], ['Antiseptique', 2], ['Gants jetables', 20], ['Couverture de survie', 2], ['Ciseaux', 1], ['Pince à échardes', 1], ['Tire-tique', 2], ['Poche de froid', 4], ['Sérum physiologique', 20], ['Thermomètre', 1], ['Sacs poubelle', 5], ['Registre des soins', 1]], 'Malle de jeux': [['Ballons', 6], ['Plots', 30], ['Foulards', 30], ['Chasubles', 20], ['Cordes', 4], ['Sifflets', 4], ['Frisbees', 3], ['Craies', 20], ['Chronomètre', 2], ['Pompe à ballons', 1]], 'Atelier créatif': [['Feuilles', 200], ['Feutres (lots)', 10], ['Ciseaux enfants', 15], ['Colle', 15], ['Peinture', 6], ['Pinceaux', 20], ['Scotch', 5], ['Laine', 5]] };
  outil('materiel', 'gestion', 'grid', 'ad', 'Matériel et pharmacie', 'Ce qu\'il reste, qui l\'a emprunté, ce qu\'il faut racheter.', {
    init(p, A) {
      let l = A.store.get('materiel', []);
      p.innerHTML = `<div class="px"><div class="px-2">${c('Ajouter', `<div class="px-l"><label>Article<input type="text" id="maN"></label><label>Quantité<input type="number" id="maQ" min="0" value="1"></label><label>Racheter sous<input type="number" id="maS" min="0" value="0"></label></div>${btn('maA', 'Ajouter')}`)}${c('Listes toutes prêtes', `<div class="px-b">${Object.keys(KIT).map((k) => `<button type="button" class="px-x" data-kit="${k}">${k}</button>`).join('')}</div><p class="tiny">Ajuste ensuite les quantités à ton stock réel.</p>`)}</div>${c('Mon stock', `<input type="search" id="maR" placeholder="Chercher dans le stock" aria-label="Chercher dans le stock"><ul class="px-li" id="maL"></ul><div class="px-b">${btn('maC', 'Copier la liste d\'achats', 'ghost')}${btn('maI', 'Imprimer l\'inventaire', 'ghost')}<button type="button" class="link-btn" id="maZ">Tout effacer</button></div>`)}</div>`;
      const d = () => { const q = A.norm(A.$('#maR').value); A.$('#maL').innerHTML = l.filter((x) => A.norm(x.n + ' ' + (x.p || '')).includes(q)).sort((a, b) => a.n.localeCompare(b.n, 'fr')).map((x) => `<li class="${x.q <= x.s ? 'mal' : 'bon'}"><span>${A.esc(x.n)}<small>${x.q <= x.s ? 'À racheter' : ''}${x.p ? `${x.q <= x.s ? ', ' : ''}emprunté par ${A.esc(x.p)}` : ''}</small></span><button type="button" class="px-x" data-a="moins" data-i="${x.id}" aria-label="Retirer un ${A.esc(x.n)}">−</button><b>${x.q}</b><button type="button" class="px-x" data-a="plus" data-i="${x.id}" aria-label="Ajouter un ${A.esc(x.n)}">+</button><button type="button" class="px-x" data-a="pret" data-i="${x.id}" aria-pressed="${!!x.p}">${x.p ? 'Rendu' : 'Prêter'}</button><button type="button" class="px-x" data-a="x" data-i="${x.id}" aria-label="Supprimer">✕</button></li>`).join('') || vide('Stock vide : ajoute un article ou une liste toute prête.'); };
      const s = () => { A.store.set('materiel', l); d(); };
      A.$('#maA').onclick = () => { const n = A.$('#maN').value.trim(); if (!n) return A.toast('Nomme l\'article'); l.push({ id: A.uid(), n, q: nb(A.$('#maQ').value), s: nb(A.$('#maS').value), p: '' }); A.$('#maN').value = ''; s(); };
      A.$('#maR').oninput = d;
      p.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.kit) { let n = 0; KIT[b.dataset.kit].forEach(([t, q]) => { if (!l.some((x) => x.n === t)) { l.push({ id: A.uid(), n: t, q, s: Math.floor(q / 4), p: '' }); n++; } }); s(); A.toast(`${n} articles ajoutés`); }
        else if (b.dataset.a) { const x = l.find((y) => y.id === b.dataset.i); if (b.dataset.a === 'plus') x.q++; else if (b.dataset.a === 'moins') x.q = Math.max(0, x.q - 1); else if (b.dataset.a === 'x') { if (!confirm(`Supprimer « ${x.n} » ?`)) return; l = l.filter((y) => y !== x); } else x.p = x.p ? '' : (prompt('Prêté à qui ?') || '').trim(); s(); }
      });
      A.$('#maC').onclick = async () => { const r = l.filter((x) => x.q <= x.s); if (!r.length) return A.toast('Rien à racheter'); A.toast(await A.copyText('À racheter\n' + r.map((x) => `- ${x.n} (reste ${x.q})`).join('\n')) ? 'Liste copiée' : 'Copie impossible'); };
      A.$('#maI').onclick = () => A.printPage('Inventaire', `<h1>Inventaire du matériel</h1><table><tr><th>Article</th><th>Quantité</th><th>Prêté à</th><th>Vérifié</th></tr>${l.map((x) => `<tr><td>${A.esc(x.n)}</td><td>${x.q}</td><td>${A.esc(x.p)}</td><td>☐</td></tr>`).join('')}</table>`);
      A.$('#maZ').onclick = () => { if (l.length && confirm('Effacer tout le stock ?')) { l = []; s(); } }; d();
    } });

  const CRI = ['Veille à la sécurité physique, morale et affective', 'Construit une relation juste avec chaque enfant', 'Anime la vie quotidienne (repas, lever, coucher)', 'Prépare, mène et range ses activités', 'Aide les enfants à mener leurs propres projets', 'Fait vivre le projet pédagogique', 'Travaille en équipe et communique', 'Accueille les remarques et progresse', 'Est ponctuel/le, fiable et respecte le cadre'], NIV = ['Non vu', 'À travailler', 'En progrès', 'Acquis'];
  outil('stagiaires', 'gestion', 'sprout', 'd', 'Suivi des stagiaires BAFA', 'Trois points d\'étape, critère par critère, et une trace à remettre.', {
    init(p, A) {
      let S = A.store.get('stagiaires', {}), qui = '', et = '0'; const ET = ['Début', 'Mi-séjour', 'Bilan final'];
      p.innerHTML = `<div class="px">${c('', `<div class="px-l"><label>Stagiaire<select id="stK"></select></label><label>Étape<select id="stE">${ET.map((e, i) => `<option value="${i}">${e}</option>`).join('')}</select></label><label>Ajouter un/une stagiaire<input type="text" id="stN"></label><button type="button" class="kbtn kbtn-ghost" id="stA"><span>Ajouter</span></button></div>`)}<div id="stZ"></div>${c('Mener l\'entretien', li(['Choisis un lieu calme, prévois 20 à 30 minutes, préviens la veille.', 'Commence par son auto-évaluation, puis compare vos deux regards.', 'Appuie-toi sur des faits datés, jamais sur la personne.', 'Fixe un ou deux objectifs précis, avec l\'aide prévue, avant le prochain point.', 'Un avis défavorable ne doit jamais être une surprise : il se dit tôt et s\'écrit avec des faits.']))}</div>`;
      const noms = () => [...new Set([...A.team().filter((m) => (m.q || []).includes('Stagiaire BAFA')).map((m) => m.n), ...Object.keys(S)])];
      const F = () => { S[qui] = S[qui] || {}; return (S[qui][et] = S[qui][et] || { n: {}, f: '', o: '' }); };
      const d = () => {
        const N = noms(); if (!N.includes(qui)) qui = N[0] || '';
        A.$('#stK').innerHTML = N.map((n) => `<option${n === qui ? ' selected' : ''}>${A.esc(n)}</option>`).join('');
        if (!qui) { A.$('#stZ').innerHTML = c('', vide('Ajoute un prénom, ou coche « Stagiaire BAFA » dans Mon équipe.')); return; }
        const f = F();
        A.$('#stZ').innerHTML = c(A.esc(qui) + ', ' + ET[et].toLowerCase(), CRI.map((x, i) => `<label>${x}<select data-c="${i}">${NIV.map((n, j) => `<option value="${j}"${(f.n[i] || 0) == j ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`).join('') + `<label>Faits observés et points forts<textarea data-f="f" rows="3">${A.esc(f.f)}</textarea></label><label>Objectifs jusqu'au prochain point<textarea data-f="o" rows="2">${A.esc(f.o)}</textarea></label>${btn('stI', 'Imprimer le suivi')}`);
      };
      this.maj = d;
      A.$('#stK').onchange = (e) => { qui = e.target.value; d(); }; A.$('#stE').onchange = (e) => { et = e.target.value; d(); };
      A.$('#stA').onclick = () => { const n = A.$('#stN').value.trim(); if (n) { qui = n; F(); A.store.set('stagiaires', S); A.$('#stN').value = ''; d(); } };
      A.$('#stZ').addEventListener('change', (e) => { const f = F(), x = e.target; if (x.dataset.c != null) f.n[x.dataset.c] = +x.value; else if (x.dataset.f) f[x.dataset.f] = x.value; A.store.set('stagiaires', S); });
      A.$('#stZ').addEventListener('click', (e) => { if (!e.target.closest('#stI')) return; const s = S[qui]; A.printPage('Suivi de stagiaire', `<h1>Suivi de ${A.esc(qui)}</h1><p class="muted">${A.esc(A.sej().name || '')}</p><table><tr><th>Critère</th>${ET.map((x) => `<th>${x}</th>`).join('')}</tr>${CRI.map((x, i) => `<tr><td>${x}</td>${[0, 1, 2].map((k) => `<td>${s[k] ? NIV[s[k].n[i] || 0] : ''}</td>`).join('')}</tr>`).join('')}</table>${[0, 1, 2].filter((k) => s[k] && (s[k].f || s[k].o)).map((k) => `<h2>${ET[k]}</h2><p style="white-space:pre-wrap">${A.esc(s[k].f)}</p><p><b>Objectifs :</b> ${A.esc(s[k].o)}</p>`).join('')}<p style="margin-top:40px">Signatures :</p>`); });
    },
    rendu() { this.maj(); } });

  outil('conflit', 'gestion', 'message', 'ad', 'Gérer un conflit', 'Entre enfants ou dans l\'équipe : les étapes, et une phrase qui ne blesse pas.', {
    init(p, A) {
      p.innerHTML = `<div class="px"><div class="px-2">${c('Entre deux enfants', ol(['<b>Sépare et calme.</b> Chacun souffle, boit un verre d\'eau. Pas de jugement devant les autres.', '<b>Écoute chacun son tour</b>, une minute, sans être coupé : « Qu\'est-ce qui s\'est passé pour toi ? »', '<b>Fais reformuler</b> : « Qu\'est-ce que l\'autre a ressenti ? »', '<b>Laisse-les chercher</b> deux ou trois solutions avant de proposer la tienne.', '<b>Réparation</b> utile et liée à l\'acte : aider, remettre en état, refaire équipe.', '<b>Reviens les voir</b> le soir et le lendemain.']) + '<div class="px-note">Jamais de punition collective, humiliante, physique, ni de privation de repas ou de sommeil.</div>')}
        ${c('La phrase juste', `<label>Ce que j'ai vu ou entendu (un fait)<input type="text" id="coO" placeholder="Ex. la salle n'était pas rangée hier soir"></label><div class="px-l"><label>Je me sens<select id="coS">${opts(['', 'fatigué/e', 'inquiet/ète', 'agacé/e', 'triste', 'déçu/e', 'débordé/e', 'mal à l\'aise', 'soulagé/e', 'content/e'])}</select></label><label>J'ai besoin<select id="coB">${opts(['', 'de respect', 'de calme', 'de soutien', 'de clarté', 'de confiance', 'de sécurité', 'd\'équité', 'd\'être écouté/e', 'de repos', 'de coopération'])}</select></label></div><label>Est-ce que tu serais d'accord pour<input type="text" id="coD" placeholder="Ex. ranger avec moi ce soir avant la réunion"></label><pre class="px-txt" id="coR"></pre><ul class="px-li" id="coW"></ul>${btn('coC', 'Copier', 'ghost')}`)}</div>
        ${c('Harcèlement, mise à l\'écart répétée', li(['Répété, à plusieurs contre un, souvent caché : ce n\'est plus une dispute, pas de médiation face à face.', 'Protège d\'abord l\'enfant visé, entends chacun séparément, note les faits.', 'Préviens la direction le jour même, puis les familles. Conseil : <a href="tel:3018"><u>3018</u></a>, ou <a href="tel:119"><u>119</u></a> en cas de danger.']))}</div>`;
      const v = (i) => A.$('#' + i).value.trim().replace(/[.,;]+$/, ''); let t = '';
      const maj = () => {
        const o = v('coO'), s = v('coS'), b = v('coB'), d = v('coD'), w = [];
        t = [o && `Quand ${/^(la|le|les|l'|tu|il|elle|on|je|j'|vous|nous|un|une)\b/i.test(o) ? 'je vois que ' : ''}${o.charAt(0).toLowerCase() + o.slice(1)}${s || b ? ',' : ''}`, s && `je me sens ${s}${b ? '' : '.'}`, b && `${s ? 'parce que ' : ''}j'ai besoin ${b}.`, d && `Est-ce que tu serais d'accord pour ${d} ?`].filter(Boolean).join(' ');
        if (/\b(toujours|jamais|encore|sans arrêt|tout le temps)\b/i.test(o)) w.push('« Toujours » et « jamais » braquent : décris une seule fois précise.');
        if (/\b(nul|paresseu|fainéant|égoïste|irresponsable|feignant)/i.test(o)) w.push('C\'est un jugement sur la personne : décris plutôt ce qui s\'est passé.');
        A.$('#coR').textContent = t || 'Ta phrase s\'écrit ici.'; A.$('#coW').innerHTML = w.map((x) => `<li class="mal"><span>${x}</span></li>`).join('');
      };
      p.addEventListener('input', maj); A.$('#coC').onclick = async () => t && A.toast(await A.copyText(t) ? 'Copié' : 'Copie impossible'); maj();
    } });

  outil('objectifs', 'gestion', 'pen', 'd', 'Objectifs et bilan', 'Pose tes objectifs au début, note-les à la fin : le bilan est à moitié écrit.', {
    init(p, A) {
      let l = A.store.get('objectifs', []), B = A.store.get('bilan', {}); const N = ['Pas encore évalué', 'Non atteint', 'En partie', 'Atteint'];
      const Q = { bi1: 'Ce qui a bien marché', bi2: 'Ce qui a coincé', bi3: 'Vie quotidienne, repas, hébergement', bi4: 'Équipe', bi5: 'Ce qu\'en disent les enfants', bi6: 'À garder ou à changer la prochaine fois' };
      p.innerHTML = `<div class="px"><div class="px-2">${c('Un objectif', `<label>Les enfants seront capables de<input type="text" id="ojT" placeholder="Ex. choisir et organiser une activité par groupe"></label><label>Je le verrai quand<input type="text" id="ojC" placeholder="Ex. chaque groupe a mené un projet avant jeudi"></label><label>Mes moyens<input type="text" id="ojM" placeholder="Ex. un temps d'enfants chaque matin"></label>${btn('ojA', 'Ajouter')}<p class="tiny">Un bon objectif se voit et se compte. « Favoriser l'autonomie » devient « chaque enfant range seul ses affaires le matin ».</p>`)}${c('Mes objectifs', '<ul class="px-li" id="ojL"></ul>')}</div>${c('Le bilan', Object.entries(Q).map(([k, t]) => `<label>${t}<textarea id="${k}" rows="2">${A.esc(B[k] || '')}</textarea></label>`).join('') + btn('biI', 'Imprimer le bilan'))}</div>`;
      const s = () => { A.store.set('objectifs', l); d(); }, d = () => { A.$('#ojL').innerHTML = l.map((x) => `<li class="${x.n === 3 ? 'bon' : x.n === 1 ? 'mal' : ''}"><span>${A.esc(x.t)}<small>${x.c ? 'Vu quand : ' + A.esc(x.c) : ''}${x.m ? '<br>Moyens : ' + A.esc(x.m) : ''}</small></span><select data-i="${x.id}" aria-label="Résultat" style="width:auto">${N.map((n, i) => `<option value="${i}"${x.n === i ? ' selected' : ''}>${n}</option>`).join('')}</select><button type="button" class="px-x" data-x="${x.id}" aria-label="Supprimer">✕</button></li>`).join('') || vide('Aucun objectif.'); };
      A.$('#ojA').onclick = () => { const t = A.$('#ojT').value.trim(); if (!t) return A.toast('Écris ton objectif'); l.push({ id: A.uid(), t, c: A.$('#ojC').value.trim(), m: A.$('#ojM').value.trim(), n: 0 }); ['#ojT', '#ojC', '#ojM'].forEach((i) => { A.$(i).value = ''; }); s(); };
      A.$('#ojL').onchange = (e) => { if (e.target.dataset.i) { l.find((x) => x.id === e.target.dataset.i).n = +e.target.value; s(); } };
      A.$('#ojL').onclick = (e) => { const b = e.target.closest('[data-x]'); if (b && confirm('Supprimer cet objectif ?')) { l = l.filter((x) => x.id !== b.dataset.x); s(); } };
      p.addEventListener('change', (e) => { if (Q[e.target.id]) { B[e.target.id] = e.target.value; A.store.set('bilan', B); } });
      A.$('#biI').onclick = () => { const S = A.sej(); A.printPage('Bilan du séjour', `<h1>Bilan : ${A.esc(S.name || 'séjour')}</h1><div class="meta"><span>${A.esc(S.place || '')}</span><span>${A.kids().length} enfants</span><span>${A.team().length} dans l'équipe</span></div><h2>Objectifs</h2><table><tr><th>Objectif</th><th>Critère</th><th>Moyens</th><th>Résultat</th></tr>${l.map((x) => `<tr><td>${A.esc(x.t)}</td><td>${A.esc(x.c)}</td><td>${A.esc(x.m)}</td><td>${N[x.n]}</td></tr>`).join('')}</table>${Object.entries(Q).map(([k, t]) => `<h2>${t}</h2><p style="white-space:pre-wrap">${A.esc(B[k] || '')}</p>`).join('')}`); };
      d();
    } });

  outil('donnees', 'sejour', 'shield', 'ad', 'Sauvegarde et effacement', 'Change de téléphone, garde une copie, efface tout à la fin.', {
    init(p, A) {
      const CO = window.COFFRE;
      p.innerHTML = `<div class="px-2">${c('Sauvegarder', '<p>Le fichier contient toutes tes saisies, y compris la santé des enfants. Garde-le pour toi et supprime-le à la fin du séjour.</p>' + btn('doS', 'Télécharger la sauvegarde') + '<p id="doI" class="tiny"></p>')}${c('Restaurer', '<p>Choisis un fichier de sauvegarde. Il remplace ce qui est sur cet appareil.</p><input type="file" id="doF" accept=".json,application/json" aria-label="Fichier de sauvegarde">')}
        ${c('Fin du séjour : tout effacer', '<p>Imprime d\'abord ce que l\'organisateur doit garder : registre des soins, cahier de bord, comptes.</p>' + btn('doE', 'Effacer les données du séjour', 'ko') + '<p class="tiny">Retire enfants, équipe, santé, cahier et caisse. Garde le planning, les fiches et le matériel pour la prochaine fois.</p><button type="button" class="link-btn" id="doX">Tout effacer, même le planning et le code</button>')}${c('Où sont mes données ?', li(['Sur cet appareil. Si le séjour est partagé, aussi sur le serveur d\'AniGame, mais chiffrées : personne ne peut les lire sans le code de l\'équipe.', 'Pour travailler à plusieurs, ouvre « Partager avec l\'équipe ».', 'Vider l\'historique du navigateur les efface aussi : sauvegarde chaque soir.', 'Mets un code sur ton téléphone.']))}</div>`;
      this.i = () => { const d = A.store.get('derniere-sauvegarde', 0); A.$('#doI').textContent = d ? `Dernière sauvegarde : ${heure(d)}` : 'Aucune sauvegarde faite depuis cet appareil.'; };
      A.$('#doS').onclick = () => { A.store.set('derniere-sauvegarde', Date.now()); const o = {}; CO.cles().forEach((k) => { o[k] = CO.brut(k); }); A.download(`anigame-colo-${A.isoDay(new Date())}.json`, JSON.stringify({ app: 'anigame-colo', v: 1, date: new Date().toISOString(), donnees: o }), 'application/json'); this.i(); };
      A.$('#doF').onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return; let o = null;
        try { o = JSON.parse(await f.text()); } catch (x) { /* fichier illisible */ }
        const ok = o && o.app === 'anigame-colo' && o.donnees && Object.values(o.donnees).every((v) => { try { JSON.parse(v); return typeof v === 'string'; } catch (x) { return false; } });
        e.target.value = '';
        if (!ok) return A.toast('Ce fichier n\'est pas une sauvegarde AniGame');
        if (CO.lien()) return A.toast('Quitte d\'abord le partage : la sauvegarde remplacerait le travail de toute l\'équipe');
        if (!confirm(`Remplacer les données de cet appareil par la sauvegarde du ${new Date(o.date).toLocaleDateString('fr-FR')} ?`)) return;
        CO.cles().forEach(CO.oter); await CO.fini(); Object.entries(o.donnees).forEach(([k, v]) => { if (/^[a-z0-9-]{1,40}$/.test(k) && k !== 'partage') CO.poser(k, v); }); await CO.fini(); location.hash = ''; location.reload();
      };
      A.$('#doE').onclick = async () => {
        const l = CO.lien(), dir = l && l.role === 'd';
        if (!confirm(dir ? 'Effacer le séjour partagé pour TOUTE l\'équipe : sur le serveur, sur cet appareil, et sur chaque téléphone relié dès qu\'il aura du réseau ?' : 'Effacer enfants, équipe, santé, cahier et caisse de cet appareil ? Le planning, les fiches et le matériel restent.') || !confirm('Dernière vérification : as-tu imprimé ce que l\'organisateur doit garder (registre des soins, cahier, comptes) ?')) return;
        try { if (dir) await CO.effacerSejour(); else await CO.vider(); } catch (e) { return A.toast('Effacement impossible pour l\'instant : ' + (e.serveur ? e.message : 'pas de réseau')); }
        location.hash = ''; location.reload();
      };
      A.$('#doX').onclick = async () => { if (CO.lien() && CO.lien().role === 'd') return A.toast('Le séjour est partagé : efface d\'abord les données du séjour, sinon elles resteraient sur le serveur'); if (!confirm('Effacer définitivement enfants, équipe, santé, caisse, cahier et planning de cet appareil ?') || !confirm('Dernière vérification : as-tu imprimé ou sauvegardé ce qui doit être gardé ?')) return; await CO.vider(true); location.hash = ''; location.reload(); };
    },
    rendu() { this.i(); } });
})();

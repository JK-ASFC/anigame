/* AniGame : outils sous chaque fiche.
   Adapter ce jeu, consignes en images et en plusieurs langues, quantités et allergènes des recettes, paroles en grand. */
(() => {
  "use strict";
  const e = s => esc(s), norme = s => sansAccent(String(s || "").toLowerCase());
  const texte = j => norme([j.nom, j.but, ...(j.deroulement || [])].join(" "));

  /* ═════════ Adapter ce jeu ═════════ */
  const court = j => j.energie === "intense" || /\b(cour|poursui|attrap|sprint|fuit|fuir)/.test(texte(j));
  const ballon = j => /ballon|balle|lancer/.test(texte(j)) && !/ballon de baudruche/.test(texte(j));
  const ADAPT = {
    espace: ["📐 Moins d'espace", j => [court(j) && "On marche au lieu de courir : pas chassés, talon contre pointe, ou à cloche-pied.", court(j) && "Fais jouer deux petits groupes à tour de rôle : ceux qui attendent arbitrent et encouragent.", ballon(j) && "Remplace le ballon par une balle en mousse ou un ballon de baudruche, et interdis les lancers au-dessus des épaules.", "Divise la durée d'une manche par deux et joue plus de manches.", "Pousse les tables, marque une limite au scotch à 1 mètre des murs."]],
    plus: ["👥 Plus d'enfants que prévu", (j, n) => { const m = (j.joueurs || [0, 20])[1], g = n && n > m ? Math.ceil(n / m) : 2; return [`Fais ${g} jeux en parallèle${n ? ` d'environ ${Math.ceil(n / g)} enfants` : ""}, chacun avec un animateur ou une animatrice.`, "Garde le même signal de départ et de fin pour tous les terrains.", "Ajoute des rôles utiles : arbitre, compteur de points, reporter, responsable du matériel.", j.materiel && j.materiel.length && "Prépare le matériel en double avant d'appeler les enfants.", "Organise un tournoi : les gagnants montent d'un terrain, les autres descendent. Personne n'est éliminé."]; }],
    moins: ["🙋 Peu d'enfants", () => ["Les animateurs et animatrices jouent aussi, pour compléter les équipes.", "Réduis le terrain et le nombre d'objets de moitié.", "Remplace les équipes par un défi commun : battre son propre record.", "Si quelqu'un est éliminé, il revient dès le prochain tour."]],
    petits: ["🧸 Des plus petits", j => ["Une seule règle à la fois : joue une manche, puis ajoute la suivante.", "Montre au lieu d'expliquer : deux adultes font un exemple.", "Raconte une histoire : on devient des lapins, des pirates, des robots.", court(j) && "Raccourcis les distances et ajoute des refuges où l'on ne peut pas être pris.", "Pas d'élimination, 10 minutes au plus."]],
    grands: ["😎 Des ados", () => ["Laisse-les changer une règle à chaque manche.", "Ajoute un enjeu qui fait rire : le gagnant choisit la musique du repas.", "Confie-leur l'arbitrage ou l'animation d'une manche.", "Ajoute une contrainte : silence, main faible, binômes reliés par un foulard."]],
    fauteuil: ["♿ Un enfant en fauteuil", j => ["Demande-lui d'abord comment il ou elle veut jouer : il connaît ses capacités mieux que toi.", "Choisis un sol dur et plat. Retire cailloux, cordes et tapis du passage.", court(j) && "Tout le monde joue avec la même contrainte : on se déplace en marchant, ou à deux.", court(j) && "Toucher le fauteuil compte comme toucher le joueur, mais jamais par derrière ni en le poussant.", ballon(j) && "Un rebond est permis avant d'attraper, et le ballon est léger.", "On ne pousse pas son fauteuil sans son accord. Un rôle à part « pour l'occuper » n'est pas une adaptation."]],
    voit: ["👁️ Un enfant qui voit mal", j => ["Fais le tour du terrain avec lui ou elle avant de commencer.", "Prends des objets de couleur vive, qui tranchent avec le sol.", ballon(j) && "Mets un sac plastique bien fermé autour du ballon, ou un grelot : on l'entend arriver.", "Remplace les signaux à la main par des signaux sonores, et dis les prénoms à voix haute.", "Joue en binôme, en se tenant par un foulard."]],
    entend: ["👂 Un enfant qui entend mal", () => ["Parle face à lui ou elle, en pleine lumière, sans crier.", "Double chaque signal sonore : bras levés, foulard agité, lampe.", "Montre un exemple et garde les consignes en images sous les yeux.", "Donne le signal de fin d'une seule façon, apprise avant de jouer."]],
    calme: ["🌀 Groupe trop agité", j => ["Commence par deux minutes pour se défouler, puis explique assis en rond.", "Annonce la durée et montre le chrono.", "Fais des manches de 3 minutes, avec un retour assis entre chaque.", court(j) && "Ajoute une règle de silence : qui parle repart de la ligne de départ.", "Prévois un coin calme où l'on peut souffler sans être puni."]],
    pluie: ["🌧️ Il pleut", j => [j.lieu === "exterieur" ? "Ce jeu est prévu dehors : passe sous un préau ou dans une salle vide." : "Ce jeu se joue déjà à l'intérieur.", court(j) && "À l'intérieur, on ne court pas : pas chassés ou marche rapide.", "Vérifie que le sol n'est pas mouillé et que tout le monde a des chaussures qui tiennent.", "Orage : personne ne reste dehors, même pour finir la partie."]],
    chaud: ["☀️ Il fait très chaud", j => ["Joue avant 11 h ou après 17 h, à l'ombre, avec chapeau et gourde.", court(j) && "Fais des manches de 2 minutes, puis boire et souffler.", court(j) && "Remplace la course par la marche, ou ajoute de l'eau : éponge, verre à transporter.", "Un enfant rouge, qui a mal à la tête ou qui ne va pas bien s'arrête et se met au frais avec un adulte."]],
    rien: ["🎒 Pas de matériel", j => [...(j.materiel || []).slice(0, 6).map(m => { const n = norme(m), r = [[/ballon|balle/, "une boule de chaussettes"], [/plot|cone|cerceau/, "des pulls, des chaussures ou un trait au sol"], [/foulard|chasuble/, "une manche retroussée ou un trait de couleur sur la main"], [/chrono|minuteur|sablier/, "une chanson chantée en entier"], [/crayon|papier|feuille|feutre/, "des réponses à l'oral, chacun sa mémoire"], [/corde|ficelle/, "des vêtements noués, ou une ligne au sol"], [/enceinte|musique/, "un chanteur ou des mains qui tapent"], [/sifflet/, "un cri de ralliement choisi par le groupe"], [/carte/, "des mots chuchotés à l'oreille"]].find(([x]) => x.test(n)); return r ? `${m} : prends ${r[1]}.` : ""; }), !(j.materiel || []).length && "Ce jeu se joue déjà sans matériel."]]
  };
  function adapterHTML(j) {
    return `<section class="bloc plus-bloc" id="adapter"><details><summary><h2>🔧 Adapter ce jeu</h2></summary>
      <p>Coche ce qui a changé. Tu peux en choisir plusieurs.</p>
      <div class="plus-choix">${Object.entries(ADAPT).map(([k, [n]]) => `<button type="button" class="rapide" data-ad="${k}" aria-pressed="false">${n}</button>`).join("")}</div>
      <label class="plus-nb">Nombre d'enfants aujourd'hui <input type="number" min="1" max="200" id="adN" inputmode="numeric"></label>
      <div id="adR" aria-live="polite"></div></details></section>`;
  }
  function brancherAdapter(j, z) {
    const ch = new Set(), R = z.querySelector("#adR"), N = z.querySelector("#adN");
    const maj = () => { const n = +N.value || 0, s = new Set(ch); if (n > (j.joueurs || [0, 999])[1]) s.add("plus"); if (n && n < (j.joueurs || [0])[0]) s.add("moins"); R.innerHTML = [...s].map(k => `<h3>${ADAPT[k][0]}</h3><ul>${ADAPT[k][1](j, n).filter(Boolean).map(t => `<li>${e(t)}</li>`).join("")}</ul>`).join(""); };
    z.querySelectorAll("[data-ad]").forEach(b => b.onclick = () => { const k = b.dataset.ad; ch.has(k) ? ch.delete(k) : ch.add(k); b.setAttribute("aria-pressed", ch.has(k)); maj(); });
    N.oninput = maj;
  }

  /* ═════════ Consignes en images ═════════ */
  const LANGUES = ["Français", "Anglais", "Espagnol", "Allemand", "Italien", "Portugais", "Ukrainien", "Arabe"];
  const PICTOS = [
    ["👂", /ecout|entend|meneur|annonce|lit |raconte|signal/, ["Écoute", "Listen", "Escucha", "Hör zu", "Ascolta", "Ouve", "Слухай", "استمع"]],
    ["🏃", /\bcour(t|s|ir|ent|se)|poursui|fuit|fuir|sprint|s'enfui/, ["Cours", "Run", "Corre", "Lauf", "Corri", "Corre", "Біжи", "اركض"]],
    ["🚶", /march|avanc|se deplac/, ["Marche", "Walk", "Camina", "Geh", "Cammina", "Anda", "Іди", "امشِ"]],
    ["➡️", /travers|rejoi|jusqu'a|de l'autre cote|passe(r|nt)? /, ["Va de l'autre côté", "Go across", "Cruza", "Geh hinüber", "Attraversa", "Atravessa", "Перейди", "اعبر"]],
    ["🗿", /statue|fige|immobil|ne bouge|s'arret|glace/, ["Ne bouge plus", "Freeze", "No te muevas", "Nicht bewegen", "Non muoverti", "Não te mexas", "Не рухайся", "لا تتحرك"]],
    ["✋", /touch|attrap|captur/, ["Touche ou attrape", "Touch or catch", "Toca o atrapa", "Berühren oder fangen", "Tocca o prendi", "Toca ou apanha", "Торкнись або спіймай", "المس أو أمسك"]],
    ["🤾", /\blanc|\btire|envoi/, ["Lance", "Throw", "Lanza", "Wirf", "Lancia", "Atira", "Кидай", "ارمِ"]],
    ["🙈", /\bcach|yeux fermes|yeux bandes|ferme les yeux/, ["Cache-toi ou ferme les yeux", "Hide or close your eyes", "Escóndete o cierra los ojos", "Versteck dich oder mach die Augen zu", "Nasconditi o chiudi gli occhi", "Esconde-te ou fecha os olhos", "Сховайся або заплющ очі", "اختبئ أو أغمض عينيك"]],
    ["🔍", /cherch|trouv|devin|indice/, ["Cherche", "Search", "Busca", "Such", "Cerca", "Procura", "Шукай", "ابحث"]],
    ["🟥🟦", /equipe|camp\b|camps/, ["En équipes", "In teams", "En equipos", "In Teams", "A squadre", "Em equipas", "У командах", "في فرق"]],
    ["👯", /par deux|binome|deux par deux|partenaire/, ["Par deux", "In pairs", "En parejas", "Zu zweit", "A coppie", "Aos pares", "Парами", "كل اثنين معًا"]],
    ["⭕", /en cercle|en rond|ronde/, ["En cercle", "In a circle", "En círculo", "Im Kreis", "In cerchio", "Em círculo", "У колі", "في دائرة"]],
    ["🪑", /\bassis|s'asse|allong/, ["Assieds-toi", "Sit down", "Siéntate", "Setz dich", "Siediti", "Senta-te", "Сядь", "اجلس"]],
    ["🤫", /silence|sans parler|sans bruit|muet|chuchot/, ["Silence", "Quiet", "Silencio", "Leise", "Silenzio", "Silêncio", "Тихо", "هدوء"]],
    ["🔄", /tour de role|chacun son tour|tour suivant|a son tour|echang|relais/, ["Chacun son tour", "Take turns", "Por turnos", "Abwechselnd", "A turno", "À vez", "По черзі", "بالدور"]],
    ["✏️", /dessin|ecri|crayon|colori/, ["Dessine ou écris", "Draw or write", "Dibuja o escribe", "Male oder schreib", "Disegna o scrivi", "Desenha ou escreve", "Малюй або пиши", "ارسم أو اكتب"]],
    ["🎶", /chant|musique|danse|rythme/, ["Chante ou danse", "Sing or dance", "Canta o baila", "Sing oder tanz", "Canta o balla", "Canta ou dança", "Співай або танцюй", "غنِّ أو ارقص"]],
    ["🎭", /mime|imit|role|personnage/, ["Imite", "Act it out", "Imita", "Mach nach", "Imita", "Imita", "Показуй жестами", "قلّد"]],
    ["🏆", /gagn|point|vainqueur|remport/, ["Gagne des points", "Score points", "Gana puntos", "Sammle Punkte", "Fai punti", "Ganha pontos", "Здобувай бали", "اكسب نقاطًا"]]
  ];
  const TOUJOURS = [["🛑", ["Stop au signal", "Stop at the signal", "Para con la señal", "Stopp beim Signal", "Fermati al segnale", "Para ao sinal", "Стоп за сигналом", "توقف عند الإشارة"]], ["🙋", ["Demande de l'aide", "Ask for help", "Pide ayuda", "Bitte um Hilfe", "Chiedi aiuto", "Pede ajuda", "Попроси допомоги", "اطلب المساعدة"]]];
  const picto = t => PICTOS.filter(([, r]) => r.test(norme(t))).slice(0, 3);
  function imagesHTML(j) {
    const D = j.deroulement || []; if (!D.length || j.type === "conte") return "";
    return `<section class="bloc plus-bloc" id="images"><details><summary><h2>🖼️ Consignes en images</h2></summary>
      <p>Pour un enfant qui ne lit pas ou qui parle une autre langue. Montre les cartes une par une, et fais le geste.</p>
      <label class="plus-nb">Deuxième langue <select id="imLg">${LANGUES.slice(1).map((l, i) => `<option value="${i + 1}">${l}</option>`).join("")}</select></label>
      <div id="imR"></div><button type="button" class="btn secondary" id="imP">🖨️ Imprimer les cartes</button>
      <p class="petit">Images choisies automatiquement à partir de la règle : retire celles qui ne vont pas en les touchant. Mots simples, à vérifier avec une personne qui parle la langue si tu peux.</p></details></section>`;
  }
  function brancherImages(j, z) {
    const vus = new Set(), cartes = []; (j.deroulement || []).forEach(t => picto(t).forEach(p => { if (!vus.has(p[0])) { vus.add(p[0]); cartes.push([p[0], p[2]]); } })); cartes.push(...TOUJOURS);
    const R = z.querySelector("#imR"), S = z.querySelector("#imLg"), off = new Set();
    const une = ([i, m], n) => `<span class="pic-i" aria-hidden="true">${i}</span><b>${n}. ${e(m[0])}</b><span lang="${["fr", "en", "es", "de", "it", "pt", "uk", "ar"][+S.value]}" ${+S.value === 7 ? 'dir="rtl"' : ""}>${e(m[+S.value])}</span>`;
    const dess = () => { R.innerHTML = `<div class="pics">${cartes.map((c, i) => off.has(i) ? "" : [c, i]).filter(Boolean).map(([c, i], n) => `<button type="button" class="pic" data-i="${i}" aria-label="Retirer ${e(c[1][0])}">${une(c, n + 1)}</button>`).join("")}</div>${off.size ? '<button type="button" class="rapide" id="imT">Tout remettre</button>' : ""}`; const t = R.querySelector("#imT"); if (t) t.onclick = () => { off.clear(); dess(); }; R.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { off.add(+b.dataset.i); dess(); }); };
    S.onchange = dess; dess();
    z.querySelector("#imP").onclick = () => imprimer(j.nom, `<h1>${e(j.nom)}</h1><div class="g">${cartes.filter((_, i) => !off.has(i)).map((c, n) => `<div class="c">${une(c, n + 1)}</div>`).join("")}</div>`, ".g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.c{border:3px solid #333;border-radius:16px;padding:14px;text-align:center;display:grid;gap:6px;break-inside:avoid;font-size:18px}.pic-i{font-size:64px;line-height:1.2}");
  }

  /* ═════════ Recettes : quantités et allergènes ═════════ */
  const ALG = [["Gluten", /farine(?! de (riz|mais))|petits?.beurre|speculoos|biscuit|\bpain\b|brioche|pates?\b|semoule|avoine|galette|wrap|tortilla|boudoir|cookie|levain/], ["Lait", /\blait\b(?! de coco)|beurre(?! de cacahuete)|creme|fromage|mascarpone|yaourt|mozzarella|chocolat|parmesan/], ["Œufs", /\boeufs?\b|œufs?\b/], ["Fruits à coque", /noix(?! de coco)|amande|noisette|pistache|cajou|pate a tartiner|praline/], ["Arachides", /cacahuete|arachide/], ["Soja", /soja|chocolat|pate a tartiner/], ["Sésame", /sesame|tahin|houmous/], ["Moutarde", /moutarde/], ["Poissons", /thon|saumon|poisson/], ["Céleri", /celeri/]];
  const allergenes = j => { const t = norme((j.materiel || []).join(" | ").replace(/œ/g, "oe")).replace(/petits?.beurre/g, "biscuit"); const l = new Set((j.recette || {}).allergenes || []); ALG.forEach(([n, r]) => r.test(t) && l.add(n)); return [...l]; };
  window.estCuisine = j => !!j.recette || /atelier cuisine/i.test(j.nom) || ["citronnade", "concours-cuisine"].includes(j.id);
  const qte = (q, u) => { if (/^(g|ml)$/.test(u) && q >= 1000) return `${(Math.round(q / 50) / 20).toLocaleString("fr-FR")} ${u === "g" ? "kg" : "l"}`; const r = /^(g|ml)$/.test(u) ? Math.ceil(q / 5) * 5 : Math.ceil(q * 2) / 2; return `${r.toLocaleString("fr-FR")}${u ? " " + u : ""}`; };
  function recetteHTML(j) {
    if (!window.estCuisine(j)) return ""; const al = allergenes(j);
    return `<section class="bloc plus-bloc" id="recette"><h2>🍽️ Pour ton groupe</h2>${j.recette ? `<label class="plus-nb">Nombre d'enfants <input type="number" id="rcQ" min="1" max="200" value="${j.recette.pour}"></label><div id="rcL"></div>` : ""}
      <p class="securite"><b>Allergènes repérés :</b> ${al.length ? al.map(e).join(", ") : "aucun repéré"}. Cette liste vient des ingrédients : lis chaque étiquette (traces comprises) et compare avec les fiches sanitaires avant d'ouvrir les paquets.</p></section>`;
  }
  function brancherRecette(j, z) { const q = z.querySelector("#rcQ"); if (!q) return; const m = () => { const n = Math.max(1, +q.value || 1), f = n / j.recette.pour; z.querySelector("#rcL").innerHTML = `<ul>${j.recette.ingredients.map(([v, u, t]) => `<li><b>${v ? qte(v * f, u) : ""}</b> ${e(t)}</li>`).join("")}</ul><p>Prévois ${Math.max(1, Math.ceil(n / 6))} ${n > 6 ? "tables" : "table"} de 6 au plus, avec un adulte pour deux tables, et un adulte réservé au four ou aux couteaux.</p>`; }; q.oninput = m; m(); }

  /* ═════════ Paroles en grand ═════════ */
  const chantHTML = j => j.paroles ? `<section class="bloc plus-bloc"><button type="button" class="btn" id="kaGo">🎤 Paroles en grand</button><p class="petit">Le texte défile, avec le rythme. Idéal sur un vidéoprojecteur.</p></section>` : "";
  const TEMPO = window.CHANTS_TEMPO || {};
  function karaoke(j) {
    const P = j.paroles, G = (TEMPO[j.id] || {}).g || {}; let bpm = (TEMPO[j.id] || {}).t || 100, i = 0, marche = false, bat = 0, son = false, cx = null, min = null, tps = (TEMPO[j.id] || {}).b || 8;
    const z = document.createElement("div"); z.className = "karaoke"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Paroles de " + j.nom);
    z.innerHTML = `<div class="ka-haut"><b>${e(j.nom)}</b><button type="button" data-k="fermer">✖ Fermer</button></div><div class="ka-pas" aria-hidden="true">${"<i></i>".repeat(4)}</div><div class="ka-txt" tabindex="0">${P.map((l, n) => l ? `<p data-n="${n}">${e(l)}${G[n] ? `<small>${e(G[n])}</small>` : ""}</p>` : '<p class="vide"></p>').join("")}</div>
      <details class="ka-gestes"><summary>Gestes et consignes</summary><ul>${(j.deroulement || []).map(d => `<li>${e(d)}</li>`).join("")}</ul></details>
      <div class="ka-bas"><button type="button" data-k="go">▶ Lancer</button><button type="button" data-k="moins">Plus lent</button><span id="kaB"></span><button type="button" data-k="plus">Plus vite</button><button type="button" data-k="son" aria-pressed="false">🔈 Battement</button><button type="button" data-k="debut">⏮ Début</button></div>`;
    document.body.appendChild(z); document.body.style.overflow = "hidden"; const T = z.querySelector(".ka-txt"), L = [...T.querySelectorAll("p[data-n]")];
    const voir = () => { L.forEach((p, n) => p.classList.toggle("on", n === i)); const p = L[i]; if (p) T.scrollTo({ top: p.offsetTop - T.clientHeight / 2 + p.offsetHeight / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); z.querySelector("#kaB").textContent = bpm + " par minute"; };
    const tic = () => { z.querySelectorAll(".ka-pas i").forEach((x, n) => x.classList.toggle("on", n === bat % 4)); if (son) try { cx = cx || new (window.AudioContext || window.webkitAudioContext)(); const o = cx.createOscillator(), g = cx.createGain(); o.frequency.value = bat % 4 ? 660 : 990; g.gain.setValueAtTime(.2, cx.currentTime); g.gain.exponentialRampToValueAtTime(.001, cx.currentTime + .08); o.connect(g).connect(cx.destination); o.start(); o.stop(cx.currentTime + .09); } catch (x) { /* pas de son */ } if (bat && bat % tps === 0) { if (++i >= L.length) { i = L.length - 1; return arret(); } voir(); } bat++; };
    const depart = () => { marche = true; clearInterval(min); tic(); min = setInterval(tic, 60000 / bpm); z.querySelector("[data-k=go]").textContent = "⏸ Pause"; }, arret = () => { marche = false; clearInterval(min); z.querySelector("[data-k=go]").textContent = "▶ Lancer"; };
    const regle = d => { bpm = Math.min(200, Math.max(40, bpm + d)); if (marche) { clearInterval(min); min = setInterval(tic, 60000 / bpm); } voir(); }, fermer = () => { arret(); if (cx) cx.close(); document.removeEventListener("keydown", cl); document.body.style.overflow = ""; z.remove(); };
    const cl = ev => { if (ev.key === "Escape") fermer(); else if (ev.key === "ArrowDown") { ev.preventDefault(); i = Math.min(L.length - 1, i + 1); bat = 1; voir(); } else if (ev.key === "ArrowUp") { ev.preventDefault(); i = Math.max(0, i - 1); bat = 1; voir(); } };
    document.addEventListener("keydown", cl);
    z.onclick = ev => { const p = ev.target.closest("p[data-n]"), k = (ev.target.closest("[data-k]") || { dataset: {} }).dataset.k; if (p) { i = L.indexOf(p); bat = 1; voir(); } if (k === "fermer") fermer(); if (k === "go") marche ? arret() : (i >= L.length - 1 && (i = 0, bat = 0, voir()), depart()); if (k === "plus") regle(5); if (k === "moins") regle(-5); if (k === "debut") { i = 0; bat = 0; voir(); } if (k === "son") { son = !son; ev.target.closest("[data-k]").setAttribute("aria-pressed", son); } };
    voir(); z.querySelector("[data-k=go]").focus();
  }

  function imprimer(titre, html, css = "") {
    let f = document.getElementById("cadreImpression"); if (f) f.remove(); f = document.createElement("iframe"); f.id = "cadreImpression"; f.title = "Impression"; f.style.cssText = "position:fixed;left:-9999px;width:800px;height:1100px;border:0"; document.body.appendChild(f);
    const w = f.contentWindow; w.document.open(); w.document.write(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>${e(titre)}</title><style>*{box-sizing:border-box}body{font-family:Nunito,"Segoe UI",Arial,sans-serif;color:#222;padding:12px}@page{margin:12mm}${css}</style><body>${html}</body></html>`); w.document.close(); setTimeout(() => { w.focus(); w.print(); }, 400);
  }
  window.imprimerHTML = imprimer;

  window.fichePlus = (j, el) => {
    if (j.categorie === "societe") return;
    const z = document.createElement("div"); z.className = "fiche-plus";
    z.innerHTML = chantHTML(j) + recetteHTML(j) + (j.categorie === "grand-jeu" || (window.KITS || {})[j.id] ? `<section class="bloc plus-bloc"><a class="btn" href="kit.html?id=${encodeURIComponent(j.id)}">📦 Kit à imprimer</a><p class="petit">Badges, cartes, plan, feuille de points et diplômes.</p></section>` : "") + (["chant", "conte"].includes(j.type) ? "" : adapterHTML(j)) + imagesHTML(j);
    el.querySelector(".actions").before(z);
    if (z.querySelector("#adR")) brancherAdapter(j, z); if (z.querySelector("#imR")) brancherImages(j, z); brancherRecette(j, z); const k = z.querySelector("#kaGo"); if (k) k.onclick = () => karaoke(j);
  };
})();

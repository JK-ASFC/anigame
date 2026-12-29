/* Buzzer multi-téléphones : un écran « animateur/ice », chaque joueur/euse buzze avec son téléphone.
   Les messages passent en temps réel par la base Supabase (canal de diffusion, rien n'est stocké). */
const COULEURS = ["#ff4d4d", "#ffd02b", "#33c26b", "#2f8df5", "#ff6fb1", "#9a63ff", "#ff8c2b", "#5ccfff"];
const params = new URLSearchParams(location.search);

async function canal(code) {
  const c = await DB.client();
  return c.channel("buzzer-" + code, { config: { broadcast: { self: true } } });
}

function accueil() {
  const code = (params.get("salle") || "").toUpperCase();
  /* arrivé par le QR code ou le lien : « Je joue » d'abord, le code est déjà rempli */
  const boutonAnim = `<button class="b xl violet" id="anim">🎤 Je suis l'animateur/ice</button>`;
  Tel.ecran(`
    <div class="carte vive"><h2>🔴 Le buzzer</h2><p>Un téléphone sert d'écran pour l'animateur/ice, chaque joueur/euse buzze avec le sien. Parfait pour un quiz, un blind test ou un Burger Quiz !</p></div>
    ${code ? "" : boutonAnim}
    <div class="carte"><h2>🙋 Je joue</h2>
      <label class="champ"><span>Code de la salle</span><input type="text" id="code" maxlength="6" value="${Tel.esc(code)}" placeholder="ABC123" style="text-transform:uppercase;letter-spacing:.2em;font-size:1.4rem;text-align:center"></label>
      <label class="champ" style="margin-top:.7rem"><span>Ton prénom ou ton équipe</span><input type="text" id="nom" maxlength="20" placeholder="Ketchup"></label>
      <div class="champ" style="margin-top:.7rem"><span>Ta couleur</span><div class="puces" id="coul">${COULEURS.map((c, i) => `<button type="button" class="puce" data-c="${c}" aria-pressed="${i === 0}" style="width:2.6rem;height:2.6rem;background:${c};border-color:${i === 0 ? "#fff" : "transparent"}"></button>`).join("")}</div></div>
      <button class="b xl" id="rejoindre" style="margin-top:1rem">Rejoindre</button></div>
    ${code ? boutonAnim : ""}`);
  let couleur = COULEURS[0];
  document.querySelectorAll("#coul .puce").forEach(b => b.onclick = () => { couleur = b.dataset.c; document.querySelectorAll("#coul .puce").forEach(x => x.style.borderColor = x === b ? "#fff" : "transparent"); });
  Tel.$("#anim").onclick = animateur;
  Tel.$("#rejoindre").onclick = () => {
    const c = Tel.$("#code").value.toUpperCase().replace(/[^A-Z0-9]/g, ""), n = Tel.$("#nom").value.trim();
    if (c.length !== 6) return alert("Le code fait 6 caractères.");
    if (!n) return alert("Indique ton prénom ou ton équipe.");
    joueur(c, n, couleur);
  };
}

/* QR code du lien de la salle (vide si le générateur n'est pas chargé) */
function qrSalle(lien) {
  try { const q = qrcode(0, "M"); q.addData(lien); q.make(); return q.createSvgTag({ cellSize: 4, margin: 16, scalable: true }); } catch (e) { return ""; }
}

async function animateur() {
  const code = DB.nouveauCode();
  const lien = location.origin + location.pathname + "?salle=" + code;
  let ordre = [], ouvert = true;
  Tel.ecranAllume();
  Tel.ecran(`<div class="carte centre"><p class="doux" style="margin:0">Code de la salle</p>
      <div class="grand" style="letter-spacing:.15em">${code}</div>
      <div id="qr" role="img" aria-label="QR code de la salle" style="width:min(56vw,230px);margin:.5rem auto;background:#fff;border-radius:14px;overflow:hidden;line-height:0">${qrSalle(lien)}</div>
      <p class="doux" style="margin:.2rem 0 0">Les joueurs/euses scannent le QR code, ou ouvrent <b>Jeux en ligne → Buzzer</b> et tapent ce code</p>
      <button class="b gris" id="partager" style="margin-top:.7rem">🔗 Partager le lien</button></div>
    <div id="etat" class="centre doux">Connexion…</div>
    <ol class="liste-resultats" id="ordre"></ol>
    <button class="b xl" id="reset">🔄 Nouvelle question</button>`);
  Tel.$("#partager").onclick = async () => { try { await navigator.share({ title: "Buzzer AniGame", url: lien }); } catch (e) { try { await navigator.clipboard.writeText(lien); alert("Lien copié !"); } catch (_) { prompt("Lien :", lien); } } };
  const ch = await canal(code).catch(() => null);
  if (!ch) { Tel.$("#etat").textContent = "🟠 Pas de connexion internet : le buzzer a besoin du réseau."; return; }
  const diffuser = () => ch.send({ type: "broadcast", event: "etat", payload: { ordre, ouvert } });
  const afficher = () => {
    Tel.$("#ordre").innerHTML = ordre.map((b, i) => `<li style="border-left:10px solid ${b.couleur};${i === 0 ? "font-size:1.5rem;background:#2b3148" : ""}"><span>${i === 0 ? "🥇 " : (i + 1) + ". "}${Tel.esc(b.nom)}</span><span class="doux">${i === 0 ? "" : "+" + ((b.t - ordre[0].t) / 1000).toFixed(2) + " s"}</span></li>`).join("")
      || `<li class="doux" style="justify-content:center">En attente d'un buzz…</li>`;
  };
  afficher();
  ch.on("broadcast", { event: "buzz" }, ({ payload }) => {
    if (!ouvert || ordre.some(b => b.id === payload.id)) return;
    ordre.push({ ...payload, t: Date.now() });
    if (ordre.length === 1) { Tel.son("buzz"); Tel.vibrer(300); document.body.style.setProperty("--c", payload.couleur); }
    afficher(); diffuser();
  });
  ch.on("broadcast", { event: "bonjour" }, () => diffuser());
  ch.subscribe(s => { Tel.$("#etat").textContent = s === "SUBSCRIBED" ? "🟢 Salle ouverte, les buzzers sont actifs" : s === "CHANNEL_ERROR" || s === "TIMED_OUT" ? "🟠 Connexion perdue…" : "Connexion…"; if (s === "SUBSCRIBED") diffuser(); });
  Tel.$("#reset").onclick = () => { ordre = []; ouvert = true; document.body.style.removeProperty("--c"); afficher(); diffuser(); Tel.son("bip"); };
}

async function joueur(code, nom, couleur) {
  const id = Math.random().toString(36).slice(2);
  document.body.style.setProperty("--c", couleur);
  Tel.ecranAllume();
  Tel.ecran(`<div class="centre"><div class="moyen">${Tel.esc(nom)}</div><p class="doux" id="etat">Connexion à la salle ${code}…</p></div>
    <div class="pousse"><button id="buzz" aria-label="Buzzer" style="width:min(78vw,340px);aspect-ratio:1;border-radius:50%;border:0;background:radial-gradient(circle at 35% 30%, #fff8 0 8%, transparent 30%), ${couleur};
      box-shadow:0 16px 0 color-mix(in srgb, ${couleur} 55%, #000), 0 24px 40px rgba(0,0,0,.5);font-family:var(--title);font-size:2.6rem;font-weight:700;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.3);transition:transform .06s,box-shadow .06s">BUZZ !</button></div>
    <div id="info" class="carte centre"><div class="moyen" style="font-size:1.3rem">Prêt·e !</div></div>`);
  const btn = Tel.$("#buzz");
  let ch = null, bloque = false;
  try { ch = await canal(code); } catch (e) { Tel.$("#etat").textContent = "🟠 Pas de connexion internet"; return; }
  ch.on("broadcast", { event: "etat" }, ({ payload }) => {
    const rang = payload.ordre.findIndex(b => b.id === id);
    const premier = payload.ordre[0];
    if (!payload.ordre.length) { bloque = false; btn.disabled = false; btn.style.opacity = 1; Tel.$("#info").innerHTML = `<div class="moyen" style="font-size:1.3rem">Prêt·e !</div>`; return; }
    if (rang === 0) { Tel.$("#info").innerHTML = `<div class="grand">🥇 1er !</div><p>À toi de répondre !</p>`; Tel.son("victoire"); Tel.vibrer([200, 80, 200]); }
    else if (rang > 0) Tel.$("#info").innerHTML = `<div class="moyen">${rang + 1}e</div><p class="doux">${Tel.esc(premier.nom)} a été plus rapide</p>`;
    else Tel.$("#info").innerHTML = `<div class="moyen" style="font-size:1.3rem">⏱️ ${Tel.esc(premier.nom)} a buzzé</div>`;
  });
  ch.subscribe(s => {
    Tel.$("#etat").textContent = s === "SUBSCRIBED" ? "🟢 Connecté·e à la salle " + code : s === "CHANNEL_ERROR" || s === "TIMED_OUT" ? "🟠 Connexion perdue…" : "Connexion…";
    if (s === "SUBSCRIBED") ch.send({ type: "broadcast", event: "bonjour", payload: {} });
  });
  const appuyer = e => {
    e.preventDefault(); if (bloque) return;
    bloque = true; btn.style.transform = "translateY(12px)"; btn.style.boxShadow = `0 4px 0 color-mix(in srgb, ${couleur} 55%, #000)`;
    Tel.son("buzz"); Tel.vibrer(120);
    ch.send({ type: "broadcast", event: "buzz", payload: { id, nom, couleur } });
    setTimeout(() => { btn.style.transform = ""; btn.style.boxShadow = ""; btn.style.opacity = .5; }, 150);
  };
  btn.addEventListener("pointerdown", appuyer);
}
accueil();

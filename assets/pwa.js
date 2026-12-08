/* AniGame – installation en application (PWA)
 * Android / PC / Mac (Chrome, Edge) : bouton « Installer l'appli ».
 * iPhone / iPad (Safari) : affiche comment ajouter à l'écran d'accueil.
 */
(function () {
  const racine = document.currentScript.src.replace(/assets\/pwa\.js.*$/, "");

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register(racine + "sw.js", { scope: racine, updateViaCache: "none" })
      .then(reg => { reg.update(); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update(); }); })
      .catch(() => { });
    /* Quand une nouvelle version du site est installée, on recharge une fois pour l'afficher tout de suite */
    let recharge = false;
    const avaitControleur = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (avaitControleur && !recharge) { recharge = true; location.reload(); } });
  }

  const dejaInstallee = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (dejaInstallee) { document.documentElement.classList.add("app"); return; }

  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let evenement = null;

  function bouton() {
    let b = document.getElementById("installer");
    if (b) return b;
    b = document.createElement("button");
    b.id = "installer"; b.type = "button"; b.className = "install-btn";
    b.innerHTML = "📲 <span>Installer l'appli</span>";
    (document.querySelector(".site-header .wrap") || document.body).appendChild(b);
    return b;
  }

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); evenement = e;
    bouton().onclick = async () => {
      evenement.prompt();
      await evenement.userChoice;
      evenement = null;
      document.getElementById("installer")?.remove();
    };
  });
  window.addEventListener("appinstalled", () => document.getElementById("installer")?.remove());

  if (ios) {
    const fermer = () => document.getElementById("aide-ios")?.remove();
    bouton().onclick = () => {
      if (document.getElementById("aide-ios")) return fermer();
      const d = document.createElement("div");
      d.id = "aide-ios"; d.className = "ios-help"; d.setAttribute("role", "dialog");
      d.innerHTML = `<b>Installer AniGame sur iPhone / iPad</b>
        <ol><li>Ouvre ce site dans <b>Safari</b>.</li>
        <li>Appuie sur <b>Partager</b> <span aria-hidden="true">⬆️</span> en bas de l'écran.</li>
        <li>Choisis <b>« Sur l'écran d'accueil »</b>, puis <b>Ajouter</b>.</li></ol>
        <button class="btn" type="button">Compris</button>`;
      d.querySelector("button").onclick = fermer;
      document.body.appendChild(d);
    };
  }
})();

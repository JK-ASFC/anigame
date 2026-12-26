/* Service worker AniGame : rend le site utilisable hors ligne une fois installé.
 * Pense à augmenter VERSION à chaque mise à jour du site pour forcer le rafraîchissement. */
const VERSION = "anigame-v25";
const FICHIERS = [
  "./data/dist/fiches.js",
  "./data/dist/liste-jeux.js",
  "./data/dist/liste-societe.js",
  "./assets/schemas.js",
  "./",
  "./index.html",
  "./colo/",
  "./colo/index.html",
  "./colo/colo.css",
  "./colo/donnees.js",
  "./colo/outils-plus.js",
  "./colo/colo.js",
  "./colo/coffre.js",
  "./colo/qr.js",
  "./colo/outils-equipe.js",
  "./colo/outils-sejour.js",
  "./jeu.html",
  "./kit.html",
  "./moments.html",
  "./assets/moments.js",
  "./colo/outils-jeux.js",
  "./assets/kit.js",
  "./assets/fiche-plus.js",
  "./data/kits.js",
  "./data/chants-tempo.js",
  "./contribuer.html",
  "./compte.html",
  "./editeur.html",
  "./assets/auth.js",
  "./assets/compte.js",
  "./assets/editeur.js",
  "./manifest.webmanifest",
  "./assets/style.css",
  "./assets/app.js",
  "./assets/pwa.js",
  "./assets/db.js",
  "./assets/tel.js",
  "./assets/tel.css",
  "./assets/themes.js",
  "./data/contenus-tel.js",
  "./en-ligne/tel/imposteur.html",
  "./en-ligne/tel/imposteur.js",
  "./en-ligne/tel/front.html",
  "./en-ligne/tel/front.js",
  "./en-ligne/tel/bombe.html",
  "./en-ligne/tel/bombe.js",
  "./en-ligne/tel/cinq-secondes.html",
  "./en-ligne/tel/cinq-secondes.js",
  "./en-ligne/tel/tu-preferes.html",
  "./en-ligne/tel/tu-preferes.js",
  "./en-ligne/tel/qui-pourrait.html",
  "./en-ligne/tel/qui-pourrait.js",
  "./en-ligne/tel/roue.html",
  "./en-ligne/tel/roue.js",
  "./en-ligne/tel/buzzer.html",
  "./en-ligne/tel/buzzer.js",
  "./en-ligne/tel/doigt.html",
  "./en-ligne/tel/doigt.js",
  "./en-ligne/tel/dessin.html",
  "./en-ligne/tel/dessin.js",
  "./en-ligne/tel/synchro.html",
  "./en-ligne/tel/synchro.js",
  "./en-ligne/tel/mots-interdits.html",
  "./en-ligne/tel/mots-interdits.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./data/cartes-tel.js",
  "./en-ligne/outil.html",
  "./en-ligne/outils.js",
  "./en-ligne/tel/cartes.html",
  "./en-ligne/tel/cartes.js",
  "./en-ligne/tel/reflexes.html",
  "./en-ligne/tel/reflexes.js",
  "./en-ligne/tel/code-secret.html",
  "./en-ligne/tel/code-secret.js",
  "./societe.html",
  "./imprimer.html",
  "./en-ligne/",
  "./en-ligne/index.html",
  "./en-ligne/scores.html",
  "./en-ligne/equipes.html",
  "./en-ligne/tirage.html",
  "./en-ligne/burger-quiz/",
  "./en-ligne/burger-quiz/index.html"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Réseau d'abord (pour avoir les nouveaux jeux), cache si hors ligne. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(rep => {
        const copie = rep.clone();
        caches.open(VERSION).then(c => c.put(e.request, copie));
        return rep;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

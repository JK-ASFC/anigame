/* Service worker AniGame : rend le site utilisable hors ligne une fois installé.
 * Pense à augmenter VERSION à chaque mise à jour du site pour forcer le rafraîchissement. */
const VERSION = "anigame-v7";
const FICHIERS = [
  "./",
  "./index.html",
  "./jeu.html",
  "./contribuer.html",
  "./manifest.webmanifest",
  "./assets/style.css",
  "./assets/app.js",
  "./assets/pwa.js",
  "./assets/db.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./data/jeux.js",
  "./data/jeux-drive.js",
  "./data/jeux-web.js",
  "./data/jeux-details.js",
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
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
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
    fetch(e.request)
      .then(rep => {
        const copie = rep.clone();
        caches.open(VERSION).then(c => c.put(e.request, copie));
        return rep;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

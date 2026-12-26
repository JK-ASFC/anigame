/* Page « Quel jeu, à quel moment ? » : attente, premier jour, retour au calme, nature par saison, ados, cuisine. */
(() => {
  "use strict";
  const J = window.JEUX || [], el = document.getElementById("moments"), a = u => j => (j.usages || []).includes(u), m = new Date().getMonth();
  const SAISON = m < 2 || m === 11 ? "hiver" : m < 5 ? "printemps" : m < 8 ? "ete" : "automne";
  const DISPO = [
    ["attente", "⏳ En attendant", "Presque rien à préparer, on reste sur place.", [["car", "🚌 Car"], ["restaurant", "🍽️ Restaurant"], ["file", "🚶 File d'attente"], ["gare", "🚉 Gare"], ["soin", "🏥 Salle médicale"]], (j, k) => a("attente")(j) && (j.lieux || []).includes(k), "car"],
    ["jour1", "👋 Le premier jour", "Se connaître, découvrir le lieu, passer une bonne première nuit.", null, a("premier-jour")],
    ["calme", "🌙 Retour au calme", "Choisis la durée que tu as devant toi.", [["3", "3 minutes"], ["10", "10 minutes"], ["20", "20 minutes"]], (j, k) => a("calme-" + k)(j), "10"],
    ["nature", "🌿 Nature et saisons", "Traces, étoiles, arbres et petites bêtes, selon la saison.", [["printemps", "🌱 Printemps"], ["ete", "☀️ Été"], ["automne", "🍂 Automne"], ["hiver", "❄️ Hiver"]], (j, k) => (j.saisons || []).includes(k), SAISON],
    ["ados", "😎 14 à 17 ans", "Plus de choix laissés au groupe, des projets, des débats, des soirées.", null, a("ados")],
    ["cuisine", "🍳 Ateliers cuisine", "Les quantités se calculent sur la fiche, selon le nombre d'enfants. Les allergènes y sont listés.", null, j => !!j.recette]
  ];
  const choix = Object.fromEntries(DISPO.map(d => [d[0], d[5]]));
  const h = location.hash.slice(1).split("-"); if (choix[h[0]] && DISPO.find(d => d[0] === h[0])[3].some(([k]) => k === h[1])) choix[h[0]] = h[1];
  const liste = d => { const L = J.filter(j => d[4](j, choix[d[0]])).sort((x, y) => x.nom.localeCompare(y.nom, "fr")); return L.map(j => `<li><a href="jeu.html?id=${encodeURIComponent(j.id)}"><b>${esc(j.nom)}</b><span>${esc(j.but)}</span><small>${j.age[0]} à ${j.age[1]} ans · ${j.duree} min${(j.materiel || []).length ? "" : " · sans matériel"}</small></a></li>`).join(""); };
  el.innerHTML = `<h1>🧭 Quel jeu, à quel moment ?</h1><nav class="raccourcis" aria-label="Moments">${DISPO.map(d => `<a class="btn secondary" href="#${d[0]}">${d[1]}</a>`).join("")}</nav>` + DISPO.map(d => `<section class="mo" id="${d[0]}"><h2>${d[1]}</h2><p>${d[2]}</p>${d[3] ? `<div class="plus-choix" role="group" aria-label="Choix">${d[3].map(([k, n]) => `<button type="button" class="rapide" data-d="${d[0]}" data-k="${k}" aria-pressed="${choix[d[0]] === k}">${n}</button>`).join("")}</div>` : ""}<ul class="mo-l" aria-live="polite">${liste(d)}</ul></section>`).join("");
  el.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; const d = DISPO.find(x => x[0] === b.dataset.d); choix[d[0]] = b.dataset.k; const s = document.getElementById(d[0]); s.querySelectorAll("[data-k]").forEach(x => x.setAttribute("aria-pressed", x === b)); s.querySelector(".mo-l").innerHTML = liste(d); });
  if (h[0] && document.getElementById(h[0])) document.getElementById(h[0]).scrollIntoView();
})();

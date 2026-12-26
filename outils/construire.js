#!/usr/bin/env node
/*
 * Regroupe les fichiers de data/ en paquets compacts pour un chargement rapide sur téléphone.
 *   node outils/construire.js
 * À relancer après chaque modification d'un fichier de data/ (une GitHub Action le fait aussi automatiquement).
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const racine = path.join(__dirname, "..");
const SOURCES = ["jeux", "jeux-drive", "jeux-web", "jeux-ages", "pjpc", "jeux-complements", "jeux-nextanim", "jeux-animation-2", "grands-jeux-complets", "moments", "contes", "comptines", "societe", "societe-2", "societe-3", "societe-4", "jeux-details", "regles-officielles", "inclusion", "explications"];
const ctx = { window: { JEUX: [] } }; vm.createContext(ctx);
for (const f of SOURCES) vm.runInContext(fs.readFileSync(path.join(racine, "data", f + ".js"), "utf8"), ctx, { filename: f + ".js" });
const W = ctx.window, J = W.JEUX;
// liens vers les règles officielles
for (const [id, r] of Object.entries(W.REGLES_OFFICIELLES || {})) { const j = J.find(x => x.id === id); if (!j) throw new Error("Règle officielle pour un jeu inconnu : " + id); j.regle = r; }
// étiquettes « inclusif » : choisies à la main, et d'office pour les contes (écoute assise, sans contact)
for (const [id, inc] of Object.entries(W.INCLUSION || {})) {
  const j = J.find(x => x.id === id); if (!j) throw new Error("Étiquette inclusion pour un jeu inconnu : " + id);
  for (const e of inc.e) if (!W.ETIQUETTES_INCLUSION[e]) throw new Error("Étiquette inconnue : " + e);
  j.inclusion = inc.e; j.adaptations = inc.a;
}
for (const j of J) if (j.type === "conte" && !j.inclusion) { j.inclusion = ["fauteuil", "malvoyant", "sans-contact", "calme"]; j.adaptations = ["Pour un enfant sourd ou malentendant : raconter face à lui, en pleine lumière, avec des gestes ou des images, ou en duo avec un ou une interprète en LSF.", "Pour un public très jeune ou qui a du mal à rester concentré : raccourcir, montrer un objet pour chaque personnage."]; }

// phrases à dire et questions fréquentes
for (const [id, x] of Object.entries(W.EXPLICATIONS || {})) {
  const j = J.find(y => y.id === id); if (!j) throw new Error("Explication pour un jeu inconnu : " + id);
  if (x.der) j.deroulement = x.der;
  if (x.dire) j.dire = x.dire;
  if (x.si) j.faq = x.si;
}

// moments d'utilisation, saisons et quantités des recettes (data/moments.js)
const fiche = (id, ou) => { const j = J.find(x => x.id === id); if (!j) throw new Error(`Fiche inconnue dans ${ou} : ${id}`); return j; };
for (const [u, l] of Object.entries(W.MOMENTS.usages)) for (const id of Array.isArray(l) ? l : Object.keys(l)) { const j = fiche(id, "moments"); (j.usages = j.usages || []).includes(u) || j.usages.push(u); if (!Array.isArray(l)) j.lieux = l[id]; }
for (const [id, l] of Object.entries(W.MOMENTS.saisons)) fiche(id, "saisons").saisons = l;
for (const [id, r] of Object.entries(W.RECETTES)) fiche(id, "recettes").recette = r;

// contrôle : identifiants uniques et champs obligatoires
const vus = new Set();
for (const j of J) {
  if (vus.has(j.id)) throw new Error("Identifiant en double : " + j.id);
  vus.add(j.id);
  for (const k of ["nom", "categorie", "age", "joueurs", "but", "deroulement"]) if (j[k] == null) throw new Error(`Champ « ${k} » manquant : ${j.id}`);
}

const LEGER = ["id", "nom", "categorie", "famille", "moment", "lieu", "age", "joueurs", "duree", "energie", "but", "materiel", "type", "inclusion", "explications", "usages", "lieux", "saisons", "recette"];
const leger = j => Object.fromEntries(LEGER.filter(k => j[k] !== undefined && j[k] !== "").map(k => [k, j[k]]));
const ecrire = (nom, contenu) => { fs.writeFileSync(path.join(racine, "data/dist", nom), contenu); console.log(nom.padEnd(22), (Buffer.byteLength(contenu) / 1024).toFixed(0) + " Ko"); };
const js = o => JSON.stringify(o);

ecrire("fiches.js", `window.JEUX=${js(J)};window.DETAILS_JEUX=${js(W.DETAILS_JEUX || {})};window.FAMILLES_SOCIETE=${js(W.FAMILLES_SOCIETE)};window.ETIQUETTES_INCLUSION=${js(W.ETIQUETTES_INCLUSION)};`);
ecrire("liste-jeux.js", `window.JEUX=${js(J.filter(j => j.categorie !== "societe").map(leger))};window.DETAILS_JEUX=${js(Object.fromEntries(Object.keys(W.DETAILS_JEUX || {}).map(k => [k, {}])))};window.ETIQUETTES_INCLUSION=${js(W.ETIQUETTES_INCLUSION)};`);
ecrire("liste-societe.js", `window.JEUX=${js(J.filter(j => j.categorie === "societe").map(leger))};window.FAMILLES_SOCIETE=${js(W.FAMILLES_SOCIETE)};`);
console.log(J.length + " fiches");

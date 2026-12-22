/* Vérifie que chaque thème reste lisible (contraste WCAG AA : 4,5 pour le texte). Usage : node outils/verifier-themes.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const el = { style: { setProperty() { }, removeProperty() { } }, dataset: {} };
const ctx = { window: { addEventListener() { } }, document: { documentElement: el, querySelectorAll: () => [], addEventListener() { }, getElementById: () => 1, createElement: () => ({}), head: { appendChild() { } } }, localStorage: { getItem: () => null }, encodeURIComponent, Intl, Date };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, "../assets/themes.js"), "utf8"), ctx);
const { T, couleurs } = ctx.window.Themes;
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
let ko = 0;
for (const id in T) {
  const c = couleurs(id); if (!c) continue;
  for (const k in c) if (k !== "h" && !/^#[0-9a-f]{6}$/i.test(c[k] || "")) { console.log("✗", id, k, c[k]); ko++; }
  const P = [["texte", "fond"], ["texte", "fond2"], ["doux", "fond"], ["accentTexte", "fond"], ["accentTexte", "fond2"], ["encre", "carte"], ["gris", "carte"], ["lien", "carte"], ["encre", "champ"], ["encre", "puce"], ["gris", "champ"], ["surAccent", "accent"]];
  for (const [a, b] of P) { const r = ratio(c[a], c[b]); if (r < 4.5) { console.log("✗", id, a, "sur", b, r.toFixed(2)); ko++; } }
}
console.log(Object.keys(T).length + " thèmes, " + ko + " problème(s) de lisibilité"); process.exit(ko ? 1 : 0);

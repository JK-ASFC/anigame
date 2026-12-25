/* =========================================================
   AniGame, Ma colo : les outils de terrain (d'après Cap Séjour, de JK).
   Les outils ajoutés sont dans outils-plus.js.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Outils de base ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const D = window.SEJ;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const euro2 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const euro0 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const fmtDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const shortDate = (d) => d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  const store = window.COFFRE.magasin(); // chiffré si un code est posé, fusionné si le séjour est partagé
  const root = document.documentElement;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => String(n).padStart(2, '0');
  const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const today0 = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const hhmm = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const csv = (rows) => '﻿' + rows.map((r) => r.map((c) => `"${String(c == null ? '' : c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const nowLabel = () => { const d = new Date(); return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) + ' · ' + hhmm(d); };
  const plural = (n, s, p) => `${n} ${n > 1 ? (p || s + 's') : s}`;
  const checksHtml = (list) => list.map(([c, m], i) => `<li class="${c}" style="animation-delay:${i * 50}ms">${m}</li>`).join('');
  const initial = (n) => esc(String(n).charAt(0).toUpperCase());
  const initials = (n) => esc(String(n).trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join(''));
  const linesOf = (s) => String(s || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  async function copyText(txt) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(txt); return true; } } catch (e) { /* repli ci-dessous */ }
    const t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok;
  }
  // compatibilité avec les blocs repris de l'ancienne version
  const R = {}; const sejRender = R, actRender = R; const sejSec = document, actSec = document; const kidHooks = [];
  const goAct = (n) => go(n);

  /* ---------- Icônes ---------- */
  const ICONS = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.1c2.9.4 5 2.8 5 5.9"/>',
    team: '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6M1.5 19c0-2.3 1.6-4.2 3.8-4.6M22.5 19c0-2.3-1.6-4.2-3.8-4.6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    checks: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12.5l3 3 6-7"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    broom: '<path d="M19 3l-7 7"/><path d="M12 10c-3 0-6 2-7 5l-2 6 6-2c3-1 5-4 5-7z"/><path d="M8 15l-2 4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7M5.6 5.6l5 5M13.4 13.4l5 5M18.4 5.6l-5 5M10.6 13.4l-5 5"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    aid: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V4.5h6V7M12 10.5v6M9 13.5h6"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5zM4 19.5A2 2 0 0 0 6 21h14v-4"/><path d="M9 7h7M9 11h5"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/><path d="M6 6l9-3 2 3"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.7-2.7-3-6-3"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 13l2 2 4-4.5"/>',
    suitcase: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    thermo: '<path d="M14 14.76V4.5a2 2 0 0 0-4 0v10.26a4 4 0 1 0 4 0z"/><path d="M12 9v8"/>',
    shield: '<path d="M12 3l8 3v6c0 4.6-3.4 8.4-8 9-4.6-.6-8-4.4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.4-9.4C1.3 7.7 3.5 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.4 0 5.6 3.2 4.3 6.6-1.9 4.8-9.4 9.4-9.4 9.4z"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13C12 8 8.5 5 3.5 5c0 5 3.5 8 8.5 8z"/><path d="M12 15c0-4.2 3-7 7.5-7 0 4.2-3 7-7.5 7z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M7 17L17 7M8 7h9v9"/>',
    pen: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    sms: '<path d="M4 5h16v11H9l-5 4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.doc}</svg>`;

  /* ---------- Toast & confettis (pétales) ---------- */
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<span>${esc(msg)}</span>`;
    $('#toasts').appendChild(t); setTimeout(() => t.remove(), 3100);
  }
  const confetti = (() => {
    const cv = $('#confetti'), ctx = cv.getContext('2d');
    let parts = [], raf = null;
    const colors = ['#ff5c8a', '#ff9248', '#ffd23f', '#2ed3d6', '#3f8cff', '#48e0a0', '#a98bff', '#ffffff'];
    function frame() {
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.16; p.vx *= 0.99; p.x += p.vx + Math.sin(p.life / 9) * 0.6; p.y += p.vy; p.rot += p.vr; p.life--;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = clamp(p.life / 60, 0, 1); ctx.fillStyle = p.c;
        if (p.sh === 0) { for (let k = 0; k < 5; k++) { ctx.rotate((Math.PI * 2) / 5); ctx.beginPath(); ctx.ellipse(0, -p.w * 0.55, p.w * 0.32, p.w * 0.55, 0, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, 0, p.w * 0.18, 0, Math.PI * 2); ctx.fill(); }
        else if (p.sh === 1) { ctx.beginPath(); ctx.ellipse(0, 0, p.w * 0.9, p.w * 0.38 * Math.abs(Math.cos(p.rot * 2)) + 0.6, 0, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2 * Math.abs(Math.cos(p.rot * 2))); }
        ctx.restore();
      });
      parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
      if (parts.length) raf = requestAnimationFrame(frame); else { ctx.clearRect(0, 0, innerWidth, innerHeight); raf = null; }
    }
    return function fire(x = innerWidth / 2, y = innerHeight / 3, n = 150) {
      if (reduced) return;
      cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 8;
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5, w: 7 + Math.random() * 7, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25, c: colors[i % colors.length], sh: i % 4 === 0 ? 0 : i % 2, life: 130 + Math.random() * 60 });
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };
  })();

  /* ---------- Curseurs ---------- */
  const setRangeFill = (r) => { if (!r) return; const p = ((r.value - r.min) / (r.max - r.min)) * 100; r.style.setProperty('--p', p + '%'); };
  $$('input[type="range"]').forEach((r) => { setRangeFill(r); r.addEventListener('input', () => setRangeFill(r)); });

  /* ---------- Mon séjour (réglages) ---------- */
  let sej = store.get('sejour', { name: '', place: '', start: '', end: '', theme: 'mer', orga: '' });
  const sejDays = () => (sej.start && sej.end ? Math.round((parseDay(sej.end) - parseDay(sej.start)) / 864e5) + 1 : 0);
  const sejJ = (d = today0()) => (sej.start ? Math.round((d - parseDay(sej.start)) / 864e5) + 1 : 0);

  /* ---------- Téléphones ---------- */
  const telDigits = (t) => String(t || '').replace(/[^\d+]/g, '');
  const telFmt = (t) => { const d = telDigits(t); return /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, '$1 ').trim() : String(t || '').trim(); };
  const telHref = (t) => { let d = telDigits(t); if (/^0\d{9}$/.test(d)) d = '+33' + d.slice(1); return d ? 'tel:' + d : ''; };

  /* ---------- Activités (catégories) ---------- */
  const AC = D.actCats;
  const catOpts = (sel) => Object.keys(AC).map((k) => `<option value="${k}"${k === sel ? ' selected' : ''}>${AC[k][0]}</option>`).join('');

  /* ---------- Mon groupe ---------- */
  const AL = D.allergens, DIETS = ['Sans porc', 'Végétarien', 'PAI'];
  let kids = store.get('kids', []).filter((k) => k && k.id && k.n);
  kids.forEach((k) => { k.al = k.al || []; k.dt = k.dt || []; });
  const kidById = (id) => kids.find((k) => k.id === id);
  const sortedKids = () => kids.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));
  const refDate = () => (sej.start ? parseDay(sej.start) : today0());
  function ageAt(b, at) {
    const [y, m, d] = b.split('-').map(Number);
    let a = at.getFullYear() - y;
    if (at.getMonth() + 1 < m || (at.getMonth() + 1 === m && at.getDate() < d)) a--;
    return a;
  }
  function bdayIn(k, s, e) {
    if (!k.b || !s || !e) return null;
    const [, m, d] = k.b.split('-').map(Number);
    for (let y = s.getFullYear(); y <= e.getFullYear(); y++) { const dt = new Date(y, m - 1, d); if (dt >= s && dt <= e) return dt; }
    return null;
  }
  const bdayInSejour = (k) => (sej.start && sej.end ? bdayIn(k, parseDay(sej.start), parseDay(sej.end)) : null);
  function neededAnims(list = kids) {
    if (!list.length) return 0;
    const u6 = list.filter((k) => k.a < 6).length;
    return Math.max(2, Math.ceil(u6 / 8 + (list.length - u6) / 12));
  }
  const kidNeeds = (k) => [...(k.al || []), ...(k.dt || [])];
  function saveKids() { store.set('kids', kids); renderKids(); kidHooks.forEach((f) => f()); }
  function addKid(n, s, a, b) {
    n = String(n || '').trim().slice(0, 40); if (!n) return false;
    const k = { id: uid(), n, s: s === 'G' ? 'G' : 'F', a: clamp(Math.round(+a || 9), 3, 17), al: [], dt: [] };
    if (b && /^\d{4}-\d{2}-\d{2}$/.test(b)) { k.b = b; k.a = clamp(ageAt(b, refDate()), 3, 17); }
    kids.push(k); return true;
  }
  function renderKids() {
    const n = kids.length, f = kids.filter((k) => k.s === 'F').length;
    const avg = n ? kids.reduce((s, k) => s + k.a, 0) / n : 0;
    $('#kidStats').innerHTML = `
      <div><b>${n}</b><span>${n > 1 ? 'enfants' : 'enfant'}</span></div>
      <div><b>${f}</b><span>${f > 1 ? 'filles' : 'fille'}</span></div>
      <div><b>${n - f}</b><span>${n - f > 1 ? 'garçons' : 'garçon'}</span></div>
      <div><b>${n ? avg.toFixed(1).replace('.', ',') : '—'}</b><span>âge moyen</span></div>
      <div class="hl"><b>${neededAnims() || '—'}</b><span>animateurs min.</span></div>`;
    const bd = sortedKids().map((k) => [k, bdayInSejour(k)]).filter(([, d]) => d).sort((a, b) => a[1] - b[1]);
    $('#kidBdays').innerHTML = bd.length ? `<span class="al-lab">Anniversaires pendant le séjour</span><div class="bd-list">${bd.map(([k, d]) => `<span class="bd">🎂 <b>${esc(k.n)}</b> ${esc(shortDate(d))} · ${ageAt(k.b, d)} ans</span>`).join('')}</div>` : '';
    const q = norm($('#kidSearch').value.trim());
    const list = sortedKids().filter((k) => !q || norm(k.n).includes(q));
    $('#kidList').innerHTML = n ? (list.map((k, i) => {
      const needs = kidNeeds(k), bday = bdayInSejour(k);
      return `<li class="kid ${k.s === 'F' ? 'f' : 'g'}" style="--i:${Math.min(i, 24)}"><span class="kid-av">${initial(k.n)}</span><span class="kid-n">${esc(k.n)}${bday ? ' <i class="kid-bd" title="Anniversaire pendant le séjour">🎂</i>' : ''}<small>${k.s === 'F' ? 'Fille' : 'Garçon'} · ${k.a} ans${needs.length ? ` · <i>${esc(needs.join(', '))}</i>` : ''}</small></span><button class="kid-del" data-id="${k.id}" aria-label="Retirer ${esc(k.n)}">×</button></li>`;
    }).join('') || '<li class="kid-empty">Aucun enfant ne correspond à ta recherche.</li>') : '<li class="kid-empty">Ton groupe est vide. Ajoute des enfants, colle une liste ou charge le groupe d\'exemple pour essayer les outils.</li>';
  }
  $('#kidAddBtn').addEventListener('click', () => {
    const inp = $('#kidName');
    if (!addKid(inp.value, $('#kidSex').value, $('#kidAge').value, $('#kidBirth').value)) { inp.focus(); return; }
    inp.value = ''; $('#kidBirth').value = ''; inp.focus(); saveKids();
  });
  $('#kidName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#kidAddBtn').click(); } });
  $('#kidBirth').addEventListener('change', () => { const b = $('#kidBirth').value; if (b) $('#kidAge').value = clamp(ageAt(b, refDate()), 3, 17); });
  $('#kidSearch').addEventListener('input', renderKids);
  $('#kidPasteBtn').addEventListener('click', () => {
    let c = 0;
    $('#kidPaste').value.split(/\r?\n/).forEach((line) => {
      const p = line.split(/[,;\t]/).map((x) => x.trim());
      if (!p[0] || /^pr[ée]nom$/i.test(p[0])) return;
      const sx = /^(g|m|h)/i.test(p[1] || '') ? 'G' : 'F';
      let a = parseInt(p[2], 10) || 9, b = '';
      const fr = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(p[2] || ''), iso = /^\d{4}-\d{2}-\d{2}$/.test(p[2] || '');
      if (fr) b = `${fr[3]}-${pad(fr[2])}-${pad(fr[1])}`; else if (iso) b = p[2];
      if (addKid(p[0], sx, a, b)) c++;
    });
    if (!c) { toast('Aucune ligne reconnue'); return; }
    $('#kidPaste').value = ''; saveKids(); toast(`${plural(c, 'enfant')} ajouté${c > 1 ? 's' : ''}`);
  });
  $('#kidList').addEventListener('click', (e) => {
    const b = e.target.closest('.kid-del'); if (!b) return;
    const k = kidById(b.dataset.id); if (!k) return;
    if (agBal(k.id) > 0 && !confirm(`${k.n} a encore ${euro2.format(agBal(k.id))} d'argent de poche. Le retirer quand même ?`)) return;
    kids = kids.filter((x) => x.id !== k.id); saveKids();
  });
  /* D'autres saisies de l'équipe sont arrivées : on relit tout ce que cette page garde en mémoire */
  function recharger() {
    sej = store.get('sejour', sej); Object.entries(SJ).forEach(([id, k]) => { if (document.activeElement !== $('#' + id)) $('#' + id).value = sej[k] || (id === 'sjTheme' ? 'mer' : ''); });
    kids = store.get('kids', []).filter((k) => k && k.id && k.n); kids.forEach((k) => { k.al = k.al || []; k.dt = k.dt || []; });
    team = store.get('team', []); team.forEach((m) => { m.q = m.q || []; if (!ROLES[m.role]) m.role = 'anim'; });
    nums = store.get('nums', nums); rs = store.get('rooms', { rooms: [], place: {} }); ag = store.get('argent', { ops: [] }); plan = store.get('plan', plan);
    fiches = store.get('fiches', []); appel = store.get('appel', { p: [], log: [] });
    svc = store.get('svc', { days: 14 }); svc.off = svc.off || {}; svc.night = svc.night || {}; svc.days = svc.days || 14;
    sv = store.get('services', sv); sv.custom = sv.custom || []; grp = store.get('groupes', { sets: [], cur: null }); grp.sets = grp.sets || [];
    trs = store.get('trait', []); trLog = store.get('traitlog', {}); soins = store.get('soins', []); logs = store.get('cahier', []);
    cs = store.get('caisse', cs); mf = store.get('familles', mf); rm = store.get('reunion', rm); rmArch = store.get('reunions', []); mal = new Set(store.get('mallette2', []));
    so = store.get('sortie', so); so.team = so.team || []; so.anims = so.anims || []; so.off = so.off || []; so.chk = so.chk || [];
  }
  function resetLinked() {
    appel = { p: [], log: [] }; store.set('appel', appel);
    rs.place = {}; store.set('rooms', rs);
    ag = { ops: [] }; store.set('argent', ag);
    grp.sets.forEach((s) => { s.place = {}; }); store.set('groupes', grp);
  }
  $('#kidDemo').addEventListener('click', () => {
    if (kids.length && !confirm('Remplacer ton groupe actuel par le groupe d\'exemple ? L\'appel, les chambres, les groupes et l\'argent de poche seront remis à zéro.')) return;
    kids = D.demoKids.map(([n, s, a, al, dt]) => ({ id: uid(), n, s, a, al: (al || []).slice(), dt: (dt || []).slice() }));
    if (sej.start && sej.end) { // deux anniversaires pendant le séjour, pour l'exemple
      const s = parseDay(sej.start);
      [[2, 3], [9, Math.min(5, sejDays() - 1)]].forEach(([i, off]) => { const d = addDays(s, Math.max(0, off)), k = kids[i]; k.b = `${d.getFullYear() - k.a}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; });
    }
    resetLinked(); saveKids(); toast('Groupe d\'exemple chargé : 24 enfants');
  });
  $('#kidClear').addEventListener('click', () => {
    if (!kids.length || !confirm('Effacer tout le groupe ? L\'appel, les chambres, les groupes, les allergies et l\'argent de poche seront aussi remis à zéro.')) return;
    kids = []; resetLinked(); saveKids();
  });
  $('#kidCsv').addEventListener('click', () => {
    if (!kids.length) { toast('Ton groupe est vide'); return; }
    download('enfants-du-sejour.csv', csv([['Prénom', 'Sexe', 'Âge', 'Naissance', 'Allergies', 'Régime / PAI'], ...sortedKids().map((k) => [k.n, k.s === 'F' ? 'F' : 'G', k.a, k.b ? k.b.split('-').reverse().join('/') : '', k.al.join(', '), k.dt.join(', ')])]), 'text/csv;charset=utf-8');
    toast('Liste exportée');
  });
  R.groupe = renderKids;

  /* ---------- Mon équipe ---------- */
  const ROLES = D.roles;
  let team = store.get('team', null);
  if (!Array.isArray(team)) { // reprise de l'ancien tableau de service
    const old = store.get('svc', null);
    team = old && Array.isArray(old.team) ? old.team.map((m) => ({ id: m.id, n: m.n, role: 'anim', tel: '', mail: '', q: [], urg: '', urgTel: '', note: '' })) : [];
    store.set('team', team);
  }
  team.forEach((m) => { m.q = m.q || []; if (!ROLES[m.role]) m.role = 'anim'; });
  const memberById = (id) => team.find((m) => m.id === id);
  const roleOrder = Object.keys(ROLES);
  const sortedTeam = () => team.slice().sort((a, b) => roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role) || a.n.localeCompare(b.n, 'fr'));
  const firstName = (n) => String(n).trim().split(/\s+/)[0];
  const isQualified = (m) => m.q.some((q) => q === 'BAFA' || q === 'BAFD' || q === 'Diplôme équivalent');
  const isSwimSafe = (m) => m.q.some((q) => q === 'Surveillant de baignade' || q === 'BNSSA');
  let nums = store.get('nums', null);
  if (!Array.isArray(nums)) nums = D.numPresets.map((l) => ({ id: uid(), l, t: '', p: true }));
  let tmEdit = null; const tmQSel = new Set();
  $('#tmRole').innerHTML = Object.entries(ROLES).map(([k, r]) => `<option value="${k}"${k === 'anim' ? ' selected' : ''}>${r[0]}</option>`).join('');
  const saveTeam = () => { store.set('team', team); renderTeam(); kidHooks.forEach((f) => f()); };
  function renderTmQ() { $('#tmQ').innerHTML = D.quals.map((q) => `<button type="button" data-q="${esc(q)}" class="${tmQSel.has(q) ? 'on' : ''}">${esc(q)}</button>`).join(''); }
  function teamChecks() {
    const ch = [], anim = team.filter((m) => ROLES[m.role][2]);
    if (!team.length) return [['info', 'Ajoute les membres de ton équipe : leurs fiches servent au tableau de service, aux sorties et aux groupes.']];
    if (anim.length) {
      const qual = anim.filter(isQualified).length, stag = anim.filter((m) => !isQualified(m) && m.q.includes('Stagiaire BAFA')).length, none = anim.length - qual - stag;
      if (qual / anim.length < 0.5) ch.push(['bad', `Seulement ${qual} diplômés/ées (BAFA ou équivalent) sur ${anim.length} personnes d'animation : il en faut au moins la moitié.`]);
      if (none / anim.length > 0.2) ch.push(['bad', `${plural(none, 'personne')} d'animation sans diplôme ni stage BAFA : c'est plus de 20 % de l'équipe.`]);
    }
    const need = neededAnims();
    if (need && anim.length < need) ch.push(['bad', `Il faut au moins ${need} personnes d'animation pour ${plural(kids.length, 'enfant')} : tu en as ${anim.length}.`]);
    const as = team.filter((m) => m.role === 'as');
    if (!as.length) ch.push(['bad', 'Désigne un/une assistant/e sanitaire, chargé/e du suivi sanitaire (PSC1 ou équivalent).']);
    else if (!as.some((m) => m.q.includes('PSC1'))) ch.push(['info', 'L\'assistant/e sanitaire doit être titulaire du PSC1 ou d\'un équivalent : coche-le dans sa fiche.']);
    const swim = Object.values(plan.cells || {}).some((ids) => ids.some((id) => { const a = plan.lib.find((x) => x.id === id); return a && a.c === 'baignade'; }));
    if (swim && !team.some(isSwimSafe)) ch.push(['bad', 'Le planning prévoit de la baignade : il faut un surveillant de baignade qualifié dans l\'équipe, ou une baignade surveillée par un professionnel.']);
    const noTel = team.filter((m) => !telDigits(m.tel)).length, noUrg = team.filter((m) => !m.urg && !m.urgTel).length;
    if (noTel) ch.push(['info', `${plural(noTel, 'membre')} sans numéro de téléphone.`]);
    if (noUrg) ch.push(['info', `${plural(noUrg, 'membre')} sans personne à prévenir en cas d'urgence.`]);
    if (!ch.some((c) => c[0] === 'bad')) ch.unshift(['good', 'Équipe complète : qualifications, assistant/e sanitaire et encadrement sont en place.']);
    return ch;
  }
  function memberCard(m) {
    const r = ROLES[m.role];
    return `<article class="tm-card" style="--c:${r[1]}">
      <header><span class="tm-av">${initials(m.n)}</span><div class="tm-who"><b>${esc(m.n)}</b><span class="tm-role">${r[0]}</span></div>
        <div class="tm-acts"><button data-edit="${m.id}" aria-label="Modifier la fiche de ${esc(m.n)}">${icon('pen')}</button><button data-del="${m.id}" aria-label="Retirer ${esc(m.n)}">×</button></div></header>
      ${m.q.length ? `<div class="tm-q">${m.q.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}
      <div class="tm-contact">${telDigits(m.tel) ? `<a class="tm-tel" href="${telHref(m.tel)}">${icon('phone')}<span>${esc(telFmt(m.tel))}</span></a><a class="tm-sms" href="sms:${esc(telDigits(m.tel))}" aria-label="SMS à ${esc(m.n)}">${icon('sms')}</a>` : '<span class="tm-none">Pas de téléphone</span>'}${m.mail ? `<a class="tm-sms" href="mailto:${esc(m.mail)}" aria-label="E-mail à ${esc(m.n)}">${icon('mail')}</a>` : ''}</div>
      ${m.urg || m.urgTel ? `<div class="tm-urg"><span>À prévenir :</span> ${esc(m.urg)} ${telDigits(m.urgTel) ? `<a href="${telHref(m.urgTel)}">${esc(telFmt(m.urgTel))}</a>` : ''}</div>` : ''}
      ${m.note ? `<p class="tm-note">${esc(m.note)}</p>` : ''}
    </article>`;
  }
  function renderNums() {
    $('#numUrg').innerHTML = D.emergency.map(([n, l]) => `<a class="num-e" href="tel:${n}"><b>${n}</b><span>${esc(l)}</span></a>`).join('');
    $('#numList').innerHTML = nums.map((x) => `<div class="num-row"><span class="num-l">${esc(x.l)}</span><input type="tel" data-num="${x.id}" value="${esc(x.t)}" placeholder="À compléter" maxlength="20" aria-label="Numéro : ${esc(x.l)}">${telDigits(x.t) ? `<a class="num-call" href="${telHref(x.t)}" aria-label="Appeler ${esc(x.l)}">${icon('phone')}</a>` : '<span class="num-call off"></span>'}${x.p ? '' : `<button class="num-del" data-ndel="${x.id}" aria-label="Retirer ${esc(x.l)}">×</button>`}</div>`).join('');
  }
  function renderTeam() {
    const anim = team.filter((m) => ROLES[m.role][2]), qual = anim.filter(isQualified).length;
    $('#tmStats').innerHTML = `<div><b>${team.length}</b><span>membres</span></div><div><b>${anim.length}</b><span>en animation</span></div><div><b>${anim.length ? Math.round((qual / anim.length) * 100) + ' %' : '—'}</b><span>diplômés</span></div><div class="hl"><b>${neededAnims() || '—'}</b><span>animateurs min.</span></div>`;
    $('#tmChecks').innerHTML = checksHtml(teamChecks());
    const q = norm($('#tmSearch').value.trim());
    const list = sortedTeam().filter((m) => !q || norm(m.n + ' ' + ROLES[m.role][0] + ' ' + m.q.join(' ')).includes(q));
    $('#tmCards').innerHTML = team.length ? (list.map(memberCard).join('') || '<p class="kid-empty">Personne ne correspond.</p>') : '<p class="kid-empty">Ton équipe est vide : ajoute la première fiche, ou charge l\'équipe d\'exemple.</p>';
    renderTmQ(); renderNums();
  }
  function tmReset() {
    tmEdit = null; tmQSel.clear();
    ['#tmName', '#tmTel', '#tmMail', '#tmUrg', '#tmUrgTel', '#tmNote'].forEach((s) => { $(s).value = ''; });
    $('#tmRole').value = 'anim'; $('#tmFormTitle').textContent = 'Ajouter un membre';
    $('#tmSave span').textContent = 'Ajouter à l\'équipe'; $('#tmCancel').hidden = true; renderTmQ();
  }
  $('#tmQ').addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (!b) return; tmQSel.has(b.dataset.q) ? tmQSel.delete(b.dataset.q) : tmQSel.add(b.dataset.q); renderTmQ(); });
  $('#tmSave').addEventListener('click', () => {
    const n = $('#tmName').value.trim(); if (!n) { $('#tmName').focus(); toast('Indique au moins un prénom'); return; }
    const data = { n: n.slice(0, 50), role: $('#tmRole').value, tel: $('#tmTel').value.trim(), mail: $('#tmMail').value.trim(), q: [...tmQSel], urg: $('#tmUrg').value.trim(), urgTel: $('#tmUrgTel').value.trim(), note: $('#tmNote').value.trim() };
    if (tmEdit) Object.assign(memberById(tmEdit), data); else team.push({ id: uid(), ...data });
    toast(tmEdit ? 'Fiche mise à jour' : `${firstName(n)} rejoint l'équipe`);
    tmReset(); saveTeam();
  });
  $('#tmCancel').addEventListener('click', tmReset);
  $('#tmSearch').addEventListener('input', renderTeam);
  $('#tmCards').addEventListener('click', (e) => {
    const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
    if (ed) {
      const m = memberById(ed.dataset.edit); tmEdit = m.id; tmQSel.clear(); m.q.forEach((q) => tmQSel.add(q));
      $('#tmName').value = m.n; $('#tmRole').value = m.role; $('#tmTel').value = m.tel; $('#tmMail').value = m.mail || ''; $('#tmUrg').value = m.urg || ''; $('#tmUrgTel').value = m.urgTel || ''; $('#tmNote').value = m.note || '';
      $('#tmFormTitle').textContent = `Modifier la fiche de ${firstName(m.n)}`; $('#tmSave span').textContent = 'Enregistrer'; $('#tmCancel').hidden = false; renderTmQ();
      $('#tmName').focus(); $('#tmFormTitle').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    if (del) {
      const m = memberById(del.dataset.del);
      if (!confirm(`Retirer ${m.n} de l'équipe ?`)) return;
      team = team.filter((x) => x !== m);
      delete svc.off[m.id]; delete svc.night[m.id]; store.set('svc', svc);
      grp.sets.forEach((s) => s.groups.forEach((g) => { g.ref = g.ref.filter((id) => id !== m.id); })); store.set('groupes', grp);
      so.team = so.team.filter((id) => id !== m.id); store.set('sortie', so);
      if (tmEdit === m.id) tmReset();
      saveTeam();
    }
  });
  $('#tmDemo').addEventListener('click', () => {
    if (team.length && !confirm('Remplacer ton équipe par l\'équipe d\'exemple ?')) return;
    team = D.demoTeam.map((m) => ({ id: uid(), mail: '', note: '', ...m, q: m.q.slice() }));
    svc.off = {}; svc.night = {}; store.set('svc', svc); tmReset(); saveTeam(); toast('Équipe d\'exemple chargée');
  });
  $('#numList').addEventListener('change', (e) => { const i = e.target.closest('[data-num]'); if (!i) return; const x = nums.find((n) => n.id === i.dataset.num); x.t = i.value.trim(); store.set('nums', nums); renderNums(); });
  $('#numList').addEventListener('click', (e) => { const d = e.target.closest('[data-ndel]'); if (!d) return; nums = nums.filter((n) => n.id !== d.dataset.ndel); store.set('nums', nums); renderNums(); });
  $('#numAdd').addEventListener('click', () => {
    const l = $('#numLab').value.trim(); if (!l) { $('#numLab').focus(); return; }
    nums.push({ id: uid(), l: l.slice(0, 50), t: $('#numTel').value.trim(), p: false }); store.set('nums', nums);
    $('#numLab').value = ''; $('#numTel').value = ''; renderNums();
  });
  const vesc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
  function vcard(fn, tel, x = {}) {
    const L = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${vesc(fn)}`, `N:;${vesc(fn)};;;`];
    if (x.org) L.push(`ORG:${vesc(x.org)}`);
    if (x.title) L.push(`TITLE:${vesc(x.title)}`);
    if (telDigits(tel)) L.push(`TEL;TYPE=CELL:${telDigits(tel).replace(/^0(\d{9})$/, '+33$1')}`);
    if (x.mail) L.push(`EMAIL:${x.mail}`);
    if (x.note) L.push(`NOTE:${vesc(x.note)}`);
    L.push('END:VCARD'); return L.join('\r\n');
  }
  $('#tmVcf').addEventListener('click', () => {
    const tag = sej.name || 'Séjour';
    const cards = [
      ...sortedTeam().filter((m) => telDigits(m.tel)).map((m) => vcard(`${m.n} · ${tag}`, m.tel, { org: tag, title: ROLES[m.role][0], mail: m.mail, note: m.urg || m.urgTel ? `À prévenir : ${m.urg} ${telFmt(m.urgTel)}` : '' })),
      ...nums.filter((x) => telDigits(x.t)).map((x) => vcard(`${x.l} · ${tag}`, x.t, { org: tag })),
    ];
    if (!cards.length) { toast('Aucun numéro à exporter'); return; }
    download(`contacts-${norm(tag).replace(/[^a-z0-9]+/g, '-')}.vcf`, cards.join('\r\n') + '\r\n', 'text/vcard;charset=utf-8');
    toast(`${plural(cards.length, 'contact')} prêt${cards.length > 1 ? 's' : ''} à importer`);
  });
  $('#tmCsv').addEventListener('click', () => {
    if (!team.length) { toast('Ton équipe est vide'); return; }
    download('equipe-du-sejour.csv', csv([['Nom', 'Rôle', 'Téléphone', 'E-mail', 'Qualifications', 'À prévenir', 'Téléphone à prévenir', 'Notes'], ...sortedTeam().map((m) => [m.n, ROLES[m.role][0], telFmt(m.tel), m.mail, m.q.join(', '), m.urg, telFmt(m.urgTel), m.note])]), 'text/csv;charset=utf-8');
    toast('Équipe exportée');
  });
  function contactsHtml() {
    const useful = nums.filter((x) => telDigits(x.t));
    return `<h2>Numéros d'urgence</h2><p>${D.emergency.map(([n, l]) => `<b>${n}</b> ${esc(l)}`).join(' · ')}</p>${useful.length ? `<h2>Numéros utiles</h2><table>${useful.map((x) => `<tr><td>${esc(x.l)}</td><td><b>${esc(telFmt(x.t))}</b></td></tr>`).join('')}</table>` : ''}`;
  }
  $('#tmPrint').addEventListener('click', () => {
    if (!team.length) { toast('Ton équipe est vide'); return; }
    printPage('Annuaire de l\'équipe', `<h1>Annuaire de l'équipe</h1><p class="muted">${esc(sej.name || 'Séjour')}${sej.place ? ' · ' + esc(sej.place) : ''}</p>
      <table><tr><th>Nom</th><th>Rôle</th><th>Téléphone</th><th>Qualifications</th><th>À prévenir</th></tr>${sortedTeam().map((m) => `<tr><td><b>${esc(m.n)}</b></td><td>${esc(ROLES[m.role][0])}</td><td>${esc(telFmt(m.tel))}</td><td>${esc(m.q.join(', '))}</td><td>${esc(m.urg)} ${esc(telFmt(m.urgTel))}</td></tr>`).join('')}</table>${contactsHtml()}`);
  });
  R.equipe = renderTeam;

  /* ---------- Impression (affiches, plannings, fiches) ---------- */
  const PRINT_CSS = `
    *{box-sizing:border-box} body{font-family:Nunito,"Segoe UI",Arial,sans-serif;color:#2e2211;margin:0;padding:28px;line-height:1.45}
    h1{font-size:40px;margin:0 0 6px} h2{font-size:22px;margin:22px 0 8px;border-bottom:2px solid #c9b48a;padding-bottom:4px} h3{margin:16px 0 6px}
    .sign{page-break-after:always;text-align:center;min-height:90vh} .sign:last-child{page-break-after:auto}
    .sign .plan svg{width:100%;max-width:640px;height:auto;max-height:52vh} .sign ul{list-style:none;padding:0;columns:2;font-size:20px;text-align:left;max-width:640px;margin:18px auto}
    .sign li{padding:4px 0;break-inside:avoid} .sign small{color:#7a6646;font-size:14px}
    table{border-collapse:collapse;width:100%;margin-top:8px} th,td{border:1px solid #b9a77f;padding:6px 8px;vertical-align:top;font-size:12.5px;text-align:left} th{background:#efe3c3}
    .cell span{display:block;padding:2px 6px;margin:2px 0;border-radius:6px;border-left:5px solid var(--c);background:#faf5e6}
    .meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-weight:700;color:#5a4628;margin:6px 0 10px} .muted{color:#7a6646}
    ul.box{list-style:none;padding:0} ul.box li::before{content:"☐ ";font-size:16px}
    .cols{display:grid;grid-template-columns:1fr 1fr;gap:20px} @page{margin:14mm}`;
  function printPage(title, html) {
    let f = document.getElementById('cadreImpression'); if (f) f.remove();
    f = document.createElement('iframe'); f.id = 'cadreImpression'; f.title = 'Impression'; f.style.cssText = 'position:fixed;left:-9999px;top:0;width:800px;height:1100px;border:0';
    document.body.appendChild(f);
    const w = f.contentWindow;
    w.document.open(); w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${PRINT_CSS}</style></head><body>${html}</body></html>`); w.document.close();
    setTimeout(() => { try { w.focus(); w.print(); } catch (e) { toast('Impression impossible sur cet appareil'); } }, 400);
  }


  /* ---------- Plan des chambres (schéma) ---------- */
  const BEDS = { s: { n: 'Lit simple', cap: 1 }, b: { n: 'Lits superposés', cap: 2 }, m: { n: 'Mezzanine', cap: 1 } };
  const FURN = { door: { n: 'Porte', w: 2, h: 1 }, window: { n: 'Fenêtre', w: 3, h: 1 }, ward: { n: 'Armoire', w: 3, h: 1 } };
  const objSize = (o) => { if (o.k) { const d = FURN[o.k]; return o.r ? [d.h, d.w] : [d.w, d.h]; } return o.r ? [4, 2] : [2, 4]; };
  const rectOf = (o) => { const [w, h] = objSize(o); return { x: o.x, y: o.y, w, h, k: o.k }; };
  const overlaps = (a, b, g = 0) => a.x < b.x + b.w + g && a.x + a.w + g > b.x && a.y < b.y + b.h + g && a.y + a.h + g > b.y;
  function findSpot(room, make, gap) {
    const others = [...room.beds, ...room.items].map(rectOf);
    for (const r of [0, 1]) {
      const o = make(r), [w, h] = objSize(o);
      for (let y = 0; y + h <= room.h; y++) for (let x = 0; x + w <= room.w; x++) {
        const c = { x, y, w, h };
        if (!others.some((b) => overlaps(c, b, b.k === 'window' ? 0 : gap))) return Object.assign(o, { x, y });
      }
    }
    return Object.assign(make(0), { x: 0, y: 0 }); // pas de place : le chevauchement sera signalé
  }
  const addBed = (room, t) => { const b = findSpot(room, (r) => ({ id: uid(), t, r }), 1); room.beds.push(b); return b; };
  const addFurn = (room, k) => { const f = findSpot(room, (r) => ({ id: uid(), k, r }), 0); room.items.push(f); return f; };
  function makeRoom(name, wm, hm, ns, nb, nm) {
    const room = { id: uid(), name: String(name || 'Chambre').slice(0, 30), w: clamp(Math.round(wm * 2), 4, 24), h: clamp(Math.round(hm * 2), 4, 24), beds: [], items: [] };
    room.items.push({ id: uid(), k: 'door', x: Math.max(0, Math.floor(room.w / 2) - 1), y: room.h - 1, r: 0 });
    if (room.h >= 6) room.items.push({ id: uid(), k: 'window', x: room.w - 1, y: 1, r: 1 });
    for (let i = 0; i < nb; i++) addBed(room, 'b');
    for (let i = 0; i < nm; i++) addBed(room, 'm');
    for (let i = 0; i < ns; i++) addBed(room, 's');
    return room;
  }
  let rs = store.get('rooms', { rooms: [], place: {} });
  if (!Array.isArray(rs.rooms)) rs = { rooms: [], place: {} };
  if (rs.rooms.some((r) => !Array.isArray(r.beds))) { // ancienne version : un simple nombre de lits
    rs.rooms = rs.rooms.map((r) => (Array.isArray(r.beds) ? r : makeRoom(r.name, Math.max(4, Math.ceil(Math.min(+r.beds || 4, 5) * 1.5) + 0.5), (+r.beds || 4) > 5 ? 6 : 4, +r.beds || 4, 0, 0)));
    rs.place = {};
  }
  let roomCur = null, kidSel = null, objSel = null, justDragged = false;
  const chPanel = $('[data-panel="chambres"]', sejSec);
  const curRoom = () => rs.rooms.find((r) => r.id === roomCur) || rs.rooms[0] || null;
  function kidPlace(k) {
    const p = rs.place[k.id]; if (!p) return null;
    const r = rs.rooms.find((x) => x.id === p.r), b = r && r.beds.find((x) => x.id === p.b);
    return b && p.s < BEDS[b.t].cap ? { r, b, s: p.s } : null;
  }
  const occ = (room, bed, s) => kids.find((k) => { const p = rs.place[k.id]; return p && p.r === room.id && p.b === bed.id && p.s === s; });
  const isUp = (b, s) => b.t === 'm' || (b.t === 'b' && s === 1);
  const slotName = (b, s) => (b.t === 'b' ? `superposé, ${s ? 'haut' : 'bas'}` : b.t === 'm' ? 'mezzanine' : 'lit simple');
  function roomSlots(r) {
    const lo = [], up = [];
    r.beds.forEach((b) => { for (let s = 0; s < BEDS[b.t].cap; s++) (isUp(b, s) ? up : lo).push({ b, s }); });
    return [...lo, ...up];
  }
  function roomInfo(r) {
    const cap = r.beds.reduce((s, b) => s + BEDS[b.t].cap, 0);
    const ins = sortedKids().filter((k) => { const p = kidPlace(k); return p && p.r === r; });
    const issues = [];
    if (new Set(ins.map((k) => k.s)).size > 1 && ins.some((k) => k.a >= 6)) issues.push(['bad', `<b>${esc(r.name)}</b> mélange filles et garçons de plus de 6 ans : ils doivent pouvoir dormir dans des lieux séparés (R227-6).`]);
    ins.forEach((k) => { const p = kidPlace(k); if (k.a < 6 && isUp(p.b, p.s)) issues.push(['bad', `<b>${esc(k.n)}</b> (${k.a} ans) dort en hauteur dans <b>${esc(r.name)}</b> : le couchage en hauteur ne convient pas aux enfants de moins de 6 ans.`]); });
    const objs = [...r.beds, ...r.items].filter((o) => o.k !== 'window'), clash = new Set();
    objs.forEach((a, i) => objs.forEach((b, j) => { if (j > i && overlaps(rectOf(a), rectOf(b))) { clash.add(a.id); clash.add(b.id); } }));
    if (clash.size) issues.push(['info', `Dans <b>${esc(r.name)}</b>, des éléments se chevauchent : déplace-les sur le schéma.`]);
    const ages = ins.map((k) => k.a);
    if (ages.length > 1 && Math.max(...ages) - Math.min(...ages) > 3) issues.push(['info', `<b>${esc(r.name)}</b> : ${Math.max(...ages) - Math.min(...ages)} ans d'écart entre les enfants. Évite les grands écarts d'âge dans une même chambre.`]);
    return { cap, ins, issues, clash };
  }
  const kchip = (k) => `<span class="kchip ${k.s === 'F' ? 'f' : 'g'}${kidSel === k.id ? ' sel' : ''}" draggable="true" tabindex="0" data-kid="${k.id}" title="${k.s === 'F' ? 'Fille' : 'Garçon'}, ${k.a} ans">${esc(k.n)}<small>${k.a}</small></span>`;
  function thumb(r) {
    const s = 5;
    return `<svg class="rp-thumb" viewBox="0 0 ${r.w * s} ${r.h * s}" aria-hidden="true"><rect class="tw" x="1" y="1" width="${r.w * s - 2}" height="${r.h * s - 2}" rx="3"/>${r.beds.map((b) => {
      const R = rectOf(b), full = Array.from({ length: BEDS[b.t].cap }, (_, i) => occ(r, b, i)).every(Boolean);
      return `<rect class="tb t-${b.t}${full ? ' full' : ''}" x="${R.x * s + 1.5}" y="${R.y * s + 1.5}" width="${R.w * s - 3}" height="${R.h * s - 3}" rx="2"/>`;
    }).join('')}</svg>`;
  }
  function selBar(room, o) {
    if (!o) return '<span class="tiny">Astuce : déplace les éléments à la souris ou au doigt. Sélectionne un lit pour changer son type, le tourner ou le retirer (au clavier : flèches, R pour tourner, Suppr pour retirer).</span>';
    if (o.k) return `<b>${FURN[o.k].n}</b><button data-rot>↻ Tourner</button><button class="danger" data-del>Retirer</button>`;
    return `<b>${BEDS[o.t].n}</b><span class="seg">${Object.keys(BEDS).map((t) => `<button data-type="${t}" class="${o.t === t ? 'on' : ''}">${BEDS[t].n}</button>`).join('')}</span><button data-rot>↻ Tourner</button><button class="danger" data-del>Retirer</button>`;
  }
  function stageHtml(r, info) {
    const pos = (o) => { const R = rectOf(o); return `left:${(R.x / r.w) * 100}%;top:${(R.y / r.h) * 100}%;width:${(R.w / r.w) * 100}%;height:${(R.h / r.h) * 100}%`; };
    const slot = (b, s, label) => { const k = occ(r, b, s); return `<div class="slot${k ? ' full' : ''}" data-slot="${s}">${label ? `<i>${label}</i>` : ''}${k ? kchip(k) : '<em>libre</em>'}</div>`; };
    const items = r.items.map((f) => `<div class="furn f-${f.k}${f.r ? ' rot' : ''}${objSel === f.id ? ' sel' : ''}${info.clash.has(f.id) ? ' clash' : ''}" data-obj="${f.id}" tabindex="0" style="${pos(f)}" aria-label="${FURN[f.k].n}"><span>${FURN[f.k].n}</span></div>`).join('');
    const beds = r.beds.map((b) => `<div class="bed t-${b.t}${b.r ? ' rot' : ''}${objSel === b.id ? ' sel' : ''}${info.clash.has(b.id) ? ' clash' : ''}" data-obj="${b.id}" tabindex="0" style="${pos(b)}" aria-label="${BEDS[b.t].n}"><span class="pillow"></span><div class="slots">${b.t === 'b' ? slot(b, 1, 'haut') + slot(b, 0, 'bas') : slot(b, 0, b.t === 'm' ? 'mezzanine' : '')}</div></div>`).join('');
    const sel = r.beds.find((b) => b.id === objSel) || r.items.find((f) => f.id === objSel);
    return `<div class="rp-head"><input class="rp-title" id="roomTitle" value="${esc(r.name)}" maxlength="30" aria-label="Nom de la chambre"><span class="rp-cap">${info.ins.length} / ${info.cap} couchages · ${String(r.w / 2).replace('.', ',')} × ${String(r.h / 2).replace('.', ',')} m</span></div>
      <div class="rp-tools"><button data-add="s">+ Lit simple</button><button data-add="b">+ Superposés</button><button data-add="m">+ Mezzanine</button><button data-add="door">+ Porte</button><button data-add="window">+ Fenêtre</button><button data-add="ward">+ Armoire</button><button class="danger" data-delroom>Supprimer la chambre</button></div>
      <div class="rp-plan-wrap"><div class="rp-plan${kidSel ? ' assign' : ''}" id="roomPlan" style="--gw:${r.w};--gh:${r.h};aspect-ratio:${r.w} / ${r.h};max-width:calc(500px * ${r.w} / ${r.h})">${items}${beds}</div></div>
      <div class="rp-sel">${selBar(r, sel)}</div>`;
  }
  function renderRooms() {
    const list = sortedKids(), room = curRoom();
    roomCur = room ? room.id : null;
    const pool = list.filter((k) => !kidPlace(k));
    $('#roomPool').innerHTML = pool.map(kchip).join('');
    $('#roomPool').classList.toggle('sel-target', !!kidSel);
    $('#poolCount').textContent = list.length ? `${pool.length} / ${list.length}` : '';
    const infos = new Map(rs.rooms.map((r) => [r.id, roomInfo(r)]));
    $('#roomList').innerHTML = rs.rooms.length ? rs.rooms.map((r) => {
      const inf = infos.get(r.id);
      return `<button class="rp-card${r.id === roomCur ? ' on' : ''}${inf.issues.some((i) => i[0] === 'bad') ? ' warn' : ''}" data-room="${r.id}">${thumb(r)}<span><b>${esc(r.name)}</b><small>${inf.ins.length} / ${inf.cap} couchages</small></span></button>`;
    }).join('') : '<p class="kid-empty">Aucune chambre : crée la première ci-dessus, ou charge les chambres d\'exemple.</p>';
    $('#roomStage').innerHTML = room ? stageHtml(room, infos.get(room.id)) : '<div class="rp-empty"><b>Ton plan apparaîtra ici</b><span>Crée une chambre pour dessiner son schéma.</span></div>';
    const checks = [];
    rs.rooms.forEach((r) => checks.push(...infos.get(r.id).issues));
    const cap = rs.rooms.reduce((s, r) => s + infos.get(r.id).cap, 0);
    if (!list.length) checks.unshift(['info', 'Ton groupe est vide : remplis d\'abord « Mon groupe ».']);
    else if (rs.rooms.length) {
      if (cap < list.length) checks.unshift(['bad', `Il manque ${plural(list.length - cap, 'couchage')} : ${plural(cap, 'couchage')} pour ${plural(list.length, 'enfant')}.`]);
      if (pool.length) checks.unshift(['info', `${plural(pool.length, 'enfant')} sans lit.`]);
      else if (!checks.some((c) => c[0] === 'bad')) checks.unshift(['good', 'Chaque enfant a son lit, les chambres respectent la séparation filles / garçons et personne de moins de 6 ans ne dort en hauteur.']);
    }
    $('#roomChecks').innerHTML = checksHtml(checks);
  }
  function saveRooms(focusId) {
    store.set('rooms', rs); renderRooms();
    if (focusId) { const el = $(`[data-obj="${focusId}"]`, chPanel); if (el) el.focus({ preventScroll: true }); }
  }
  function assignKid(kidId, room, bed, s) {
    if (!kidById(kidId)) return;
    const prev = kidById(kidId) && kidPlace(kidById(kidId)) ? { ...rs.place[kidId] } : null;
    const other = occ(room, bed, s);
    rs.place[kidId] = { r: room.id, b: bed.id, s };
    if (other && other.id !== kidId) { if (prev) rs.place[other.id] = prev; else delete rs.place[other.id]; }
    kidSel = null; saveRooms();
  }
  function assignFirstFree(kidId, room) {
    const k = kidById(kidId); if (!k) return;
    const sl = roomSlots(room).find(({ b, s }) => !occ(room, b, s) && (!isUp(b, s) || k.a >= 6));
    if (!sl) { toast(`Plus de couchage libre adapté dans ${room.name}`); return; }
    assignKid(kidId, room, sl.b, sl.s);
  }
  function unplace(kidId) { delete rs.place[kidId]; kidSel = null; saveRooms(); }
  function rotateObj(room, o) {
    o.r = o.r ? 0 : 1;
    const [w, h] = objSize(o);
    o.x = clamp(o.x, 0, room.w - w); o.y = clamp(o.y, 0, room.h - h);
    saveRooms(o.id);
  }
  function deleteObj(room, o) {
    if (o.k) room.items = room.items.filter((x) => x !== o);
    else {
      room.beds = room.beds.filter((x) => x !== o);
      Object.keys(rs.place).forEach((id) => { if (rs.place[id].b === o.id) delete rs.place[id]; });
    }
    objSel = null; saveRooms();
  }
  $('#roomAdd').addEventListener('click', () => {
    const n = $('#roomName').value.trim() || `Chambre ${rs.rooms.length + 1}`;
    const num = (id, d) => { const v = parseFloat(String($(id).value).replace(',', '.')); return isNaN(v) ? d : v; };
    const r = makeRoom(n, clamp(num('#roomW', 6), 2, 12), clamp(num('#roomH', 5), 2, 12), clamp(Math.round(num('#roomS', 0)), 0, 20), clamp(Math.round(num('#roomB', 0)), 0, 10), clamp(Math.round(num('#roomM', 0)), 0, 10));
    rs.rooms.push(r); roomCur = r.id; objSel = null; $('#roomName').value = ''; saveRooms();
    if (roomInfo(r).clash.size) toast('La chambre semble petite pour tous ces lits : ajuste le schéma');
  });
  $('#roomName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#roomAdd').click(); } });
  $('#roomDemo').addEventListener('click', () => {
    if (rs.rooms.length && !confirm('Remplacer tes chambres par les chambres d\'exemple ?')) return;
    rs = { rooms: [makeRoom('Les Hiboux', 6, 5, 2, 2, 0), makeRoom('Les Renards', 6, 5, 2, 2, 0), makeRoom('Les Castors', 6, 5, 0, 3, 0), makeRoom('Les Lucioles', 6.5, 5, 1, 2, 1)], place: {} };
    roomCur = rs.rooms[0].id; objSel = null; saveRooms(); toast('4 chambres d\'exemple créées');
  });
  $('#roomAuto').addEventListener('click', () => {
    if (!kids.length) { toast('Remplis d\'abord « Mon groupe »'); return; }
    if (!rs.rooms.length) { toast('Crée d\'abord des chambres'); return; }
    rs.place = {};
    const groups = ['F', 'G'].map((s) => kids.filter((k) => k.s === s).sort((a, b) => a.a - b.a));
    let g = 0;
    for (const r of rs.rooms) {
      while (g < 2 && !groups[g].length) g++;
      if (g > 1) break;
      for (const { b, s } of roomSlots(r)) {
        const i = groups[g].findIndex((k) => !isUp(b, s) || k.a >= 6);
        if (i >= 0) rs.place[groups[g].splice(i, 1)[0].id] = { r: r.id, b: b.id, s };
      }
    }
    kidSel = null; saveRooms();
    const left = kids.filter((k) => !kidPlace(k)).length;
    toast(left ? `${plural(left, 'enfant')} sans lit : ajoute des couchages` : 'Répartition faite. Ajuste selon les affinités !');
  });
  $('#roomReset').addEventListener('click', () => { rs.place = {}; kidSel = null; saveRooms(); });
  function planSvg(r) {
    const s = 30, W = r.w * s, H = r.h * s;
    const furn = r.items.map((f) => { const R = rectOf(f); const col = f.k === 'window' ? '#9fd3ee' : f.k === 'door' ? '#ffffff' : '#b98a55'; return `<rect x="${R.x * s}" y="${R.y * s}" width="${R.w * s}" height="${R.h * s}" fill="${col}" stroke="#4a2c12" stroke-width="2" ${f.k === 'door' ? 'stroke-dasharray="5 4"' : ''}/><text x="${R.x * s + (R.w * s) / 2}" y="${R.y * s + (R.h * s) / 2 + 4}" font-size="10" text-anchor="middle" fill="#4a2c12"${f.r ? ` transform="rotate(90 ${R.x * s + (R.w * s) / 2} ${R.y * s + (R.h * s) / 2})"` : ''}>${FURN[f.k].n}</text>`; }).join('');
    const beds = r.beds.map((b) => {
      const R = rectOf(b), x = R.x * s, y = R.y * s, w = R.w * s, h = R.h * s, col = { s: '#cfe9a4', b: '#bfe7dc', m: '#f6e2a0' }[b.t];
      const names = Array.from({ length: BEDS[b.t].cap }, (_, i) => { const k = occ(r, b, i); return (b.t === 'b' ? (i ? '↑ ' : '↓ ') : '') + (k ? k.n.slice(0, 11) : '—'); });
      const txt = (b.t === 'b' ? [names[1], names[0]] : names).map((n, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + (i - (a.length - 1) / 2) * 15 + 4}" font-size="12" font-weight="700" text-anchor="middle" fill="#2e2211">${esc(n)}</text>`).join('');
      return `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="6" fill="${col}" stroke="#4a2c12" stroke-width="2" ${b.t === 'b' ? 'stroke-dasharray="0"' : ''}/>${b.t === 'b' ? `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="4" fill="none" stroke="#4a2c12" stroke-width="1"/>` : ''}${txt}`;
    }).join('');
    return `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" xmlns="http://www.w3.org/2000/svg"><rect x="-3" y="-3" width="${W + 6}" height="${H + 6}" fill="#fbf4e2" stroke="#4a2c12" stroke-width="6"/>${furn}${beds}</svg>`;
  }
  $('#roomPrint').addEventListener('click', () => {
    if (!rs.rooms.length) { toast('Crée d\'abord des chambres'); return; }
    const html = rs.rooms.map((r) => {
      const ins = sortedKids().map((k) => [k, kidPlace(k)]).filter(([, p]) => p && p.r === r);
      return `<section class="sign"><h1>${esc(r.name)}</h1><p class="muted">${plural(ins.length, 'enfant')} · ${String(r.w / 2).replace('.', ',')} × ${String(r.h / 2).replace('.', ',')} m</p><div class="plan">${planSvg(r)}</div><ul>${ins.map(([k, p]) => `<li><b>${esc(k.n)}</b> <small>${slotName(p.b, p.s)}</small></li>`).join('') || '<li class="muted">Pas encore d\'enfant</li>'}</ul></section>`;
    }).join('');
    printPage('Affiches de porte', html);
  });
  // sélection, ajout d'éléments, affectation au clic
  chPanel.addEventListener('click', (e) => {
    if (justDragged) { justDragged = false; return; }
    const room = curRoom();
    const card = e.target.closest('.rp-card');
    if (card) {
      const r = rs.rooms.find((x) => x.id === card.dataset.room);
      if (kidSel) assignFirstFree(kidSel, r); else { roomCur = r.id; objSel = null; renderRooms(); }
      return;
    }
    if (!room && !e.target.closest('.kchip')) return;
    const add = e.target.closest('[data-add]');
    if (add) { const t = add.dataset.add; const o = BEDS[t] ? addBed(room, t) : addFurn(room, t); objSel = o.id; saveRooms(o.id); return; }
    if (e.target.closest('[data-delroom]')) {
      if (!confirm(`Supprimer la chambre « ${room.name} » ? Les enfants qui y dorment retourneront dans la liste.`)) return;
      rs.rooms = rs.rooms.filter((x) => x !== room);
      Object.keys(rs.place).forEach((id) => { if (rs.place[id].r === room.id) delete rs.place[id]; });
      roomCur = null; objSel = null; saveRooms(); return;
    }
    const sel = room && (room.beds.find((b) => b.id === objSel) || room.items.find((f) => f.id === objSel));
    const ty = e.target.closest('[data-type]');
    if (ty && sel && !sel.k) {
      sel.t = ty.dataset.type;
      Object.keys(rs.place).forEach((id) => { if (rs.place[id].b === sel.id && rs.place[id].s >= BEDS[sel.t].cap) delete rs.place[id]; });
      saveRooms(sel.id); return;
    }
    if (e.target.closest('[data-rot]') && sel) { rotateObj(room, sel); return; }
    if (e.target.closest('[data-del]') && sel) { deleteObj(room, sel); return; }
    const chip = e.target.closest('.kchip'), slotEl = e.target.closest('.slot'), bedEl = e.target.closest('.bed, .furn');
    if (chip && (!kidSel || kidSel === chip.dataset.kid || !slotEl)) { kidSel = kidSel === chip.dataset.kid ? null : chip.dataset.kid; renderRooms(); return; }
    if (slotEl && kidSel) { const bed = room.beds.find((b) => b.id === bedEl.dataset.obj); assignKid(kidSel, room, bed, +slotEl.dataset.slot); return; }
    if (bedEl) { objSel = bedEl.dataset.obj; renderRooms(); const el = $(`[data-obj="${objSel}"]`, chPanel); if (el) el.focus({ preventScroll: true }); return; }
    if (e.target.closest('#roomPool') && kidSel) { unplace(kidSel); return; }
    if (e.target.closest('#roomPlan') && objSel) { objSel = null; renderRooms(); }
  });
  chPanel.addEventListener('change', (e) => {
    if (e.target.id !== 'roomTitle') return;
    const room = curRoom(); if (!room) return;
    room.name = e.target.value.trim().slice(0, 30) || room.name; saveRooms();
  });
  // déplacement des lits et des meubles sur le schéma
  let drag = null;
  chPanel.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.bed, .furn');
    if (!el || e.target.closest('.kchip') || e.button > 0) return;
    const room = curRoom(), obj = room && (room.beds.find((b) => b.id === el.dataset.obj) || room.items.find((f) => f.id === el.dataset.obj));
    if (!obj) return;
    drag = { el, obj, room, sx: e.clientX, sy: e.clientY, ox: obj.x, oy: obj.y, unit: $('#roomPlan').clientWidth / room.w, moved: false, id: e.pointerId };
  });
  chPanel.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
    if (!drag.moved) { try { drag.el.setPointerCapture(drag.id); } catch (err) { /* pointeur déjà relâché */ } }
    drag.moved = true; drag.el.classList.add('moving');
    const [w, h] = objSize(drag.obj);
    drag.obj.x = clamp(Math.round(drag.ox + (e.clientX - drag.sx) / drag.unit), 0, drag.room.w - w);
    drag.obj.y = clamp(Math.round(drag.oy + (e.clientY - drag.sy) / drag.unit), 0, drag.room.h - h);
    drag.el.style.left = (drag.obj.x / drag.room.w) * 100 + '%';
    drag.el.style.top = (drag.obj.y / drag.room.h) * 100 + '%';
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (d.moved) { justDragged = true; setTimeout(() => { justDragged = false; }, 50); objSel = d.obj.id; saveRooms(d.obj.id); }
  };
  chPanel.addEventListener('pointerup', endDrag);
  chPanel.addEventListener('pointercancel', endDrag);
  chPanel.addEventListener('keydown', (e) => {
    if (e.target.classList.contains('kchip') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.target.click(); return; }
    const el = e.target.closest('.bed, .furn'); if (!el || e.target !== el) return;
    const room = curRoom(), o = room.beds.find((b) => b.id === el.dataset.obj) || room.items.find((f) => f.id === el.dataset.obj);
    if (!o) return;
    const mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (mv) {
      e.preventDefault(); e.stopPropagation();
      const [w, h] = objSize(o); o.x = clamp(o.x + mv[0], 0, room.w - w); o.y = clamp(o.y + mv[1], 0, room.h - h);
      objSel = o.id; saveRooms(o.id);
    } else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); objSel = o.id; rotateObj(room, o); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteObj(room, o); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); objSel = o.id; saveRooms(o.id); }
  });
  // glisser-déposer des enfants
  chPanel.addEventListener('dragstart', (e) => {
    const c = e.target.closest('.kchip'); if (!c) return;
    e.dataTransfer.setData('text/plain', c.dataset.kid); e.dataTransfer.effectAllowed = 'move';
    requestAnimationFrame(() => c.classList.add('dragging'));
  });
  chPanel.addEventListener('dragend', (e) => {
    const c = e.target.closest('.kchip'); if (c) c.classList.remove('dragging');
    $$('.drop-over', chPanel).forEach((x) => x.classList.remove('drop-over'));
  });
  const dropZone = (t) => t.closest('.slot, .room-pool, .rp-card');
  chPanel.addEventListener('dragover', (e) => { const z = dropZone(e.target); if (!z) return; e.preventDefault(); z.classList.add('drop-over'); });
  chPanel.addEventListener('dragleave', (e) => { const z = dropZone(e.target); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drop-over'); });
  chPanel.addEventListener('drop', (e) => {
    const z = dropZone(e.target); if (!z) return;
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain'), room = curRoom();
    if (z.classList.contains('room-pool')) unplace(id);
    else if (z.classList.contains('rp-card')) assignFirstFree(id, rs.rooms.find((x) => x.id === z.dataset.room));
    else { const bed = room.beds.find((b) => b.id === z.closest('.bed').dataset.obj); assignKid(id, room, bed, +z.dataset.slot); }
  });
  sejRender.chambres = renderRooms;

  /* ---------- Journée type ---------- */
  const tmin = (v) => { const [h, m] = String(v || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
  const dur = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`);
  const fwd = (a, b) => ((b - a) % 1440 + 1440) % 1440; // minutes de a à b, en avançant
  const JR_C = 2 * Math.PI * 92;
  function journee() {
    const S = D.sleep[$('#jrAge').value];
    const wake = tmin($('#jrWake').value), sleep = tmin($('#jrSleep').value);
    const br = tmin($('#jrBreak').value), lu = tmin($('#jrLunch').value), sn = tmin($('#jrSnack').value), di = tmin($('#jrDinner').value);
    const nap = +$('#jrNap').value;
    $('#jrNapOut').textContent = nap ? dur(nap) : 'aucun';
    const night = fwd(sleep, wake), total = night + (S.nap ? nap : 0);
    const fb = [];
    if (total < S.lo * 60) fb.push(['bad', `Sommeil : ${dur(total)}${S.nap ? ' (sieste comprise)' : ''}. C'est moins que les ${S.lo} à ${S.hi} h recommandées pour les ${S.label} : avance le coucher ou retarde le lever.`]);
    else if (total > S.hi * 60) fb.push(['bad', `Sommeil : ${dur(total)}. C'est plus que les ${S.lo} à ${S.hi} h recommandées : vérifie que le lever n'est pas trop tardif pour ton programme.`]);
    else fb.push(['good', `Sommeil : ${dur(total)}${S.nap ? ' (sieste comprise)' : ''}, dans les ${S.lo} à ${S.hi} h recommandées pour les ${S.label}.`]);
    const ordered = fwd(wake, br) < fwd(wake, lu) && fwd(wake, lu) < fwd(wake, sn) && fwd(wake, sn) < fwd(wake, di) && fwd(wake, di) < fwd(wake, sleep);
    if (!ordered) fb.push(['bad', 'Vérifie l\'ordre de la journée : lever, petit-déjeuner, déjeuner, goûter, dîner, coucher.']);
    else {
      const a = fwd(wake, br);
      fb.push(a > 60 ? ['bad', `${dur(a)} entre le lever et le petit-déjeuner : un petit-déjeuner plus tôt ou échelonné évite les ventres vides.`] : ['good', 'Petit-déjeuner dans l\'heure qui suit le lever.']);
      const b = fwd(br, lu);
      if (b < 180) fb.push(['bad', `Seulement ${dur(b)} entre le petit-déjeuner et le déjeuner : les enfants n'auront pas faim.`]);
      else if (b > 330) fb.push(['bad', `${dur(b)} entre le petit-déjeuner et le déjeuner : prévois une collation en milieu de matinée.`]);
      if (fwd(lu, sn) < 150 || fwd(sn, di) < 120) fb.push(['bad', 'Le goûter est mal placé : vise le milieu de l\'après-midi, au moins 2 h avant le dîner.']);
      else fb.push(['good', 'Repas bien espacés sur la journée.']);
      const c = fwd(di, sleep);
      fb.push(c < 90 ? ['bad', `${dur(c)} seulement entre le dîner et le coucher : la veillée et le temps calme seront serrés.`] : ['good', `${dur(c)} entre le dîner et le coucher : de quoi vivre une veillée et un vrai retour au calme.`]);
    }
    if (S.nap) fb.push(nap >= 60 ? ['good', 'Une vraie sieste pour les petits : indispensable à cet âge.'] : ['bad', 'Les 3 à 5 ans ont besoin d\'une vraie sieste après le déjeuner (souvent 1 h à 2 h).']);
    else if ($('#jrAge').value === '612') fb.push(nap >= 30 ? ['good', 'Temps calme après le déjeuner : la fatigue s\'accumule vite en séjour.'] : ['bad', 'Prévois un temps calme de 30 à 60 min après le déjeuner : la fatigue s\'accumule vite en séjour.']);
    $('#jrFeedback').innerHTML = checksHtml(fb);
    // horloge
    const arc = (cls, start, len, extra = '') => `<circle class="${cls}" cx="120" cy="120" r="92" stroke-dasharray="${(len / 1440) * JR_C} ${JR_C}" transform="rotate(${(start / 1440) * 360 - 90} 120 120)" ${extra}/>`;
    const pt = (m, r) => { const a = ((m / 1440) * 360 - 90) * Math.PI / 180; return [120 + r * Math.cos(a), 120 + r * Math.sin(a)]; };
    let svg = $('#jrClock').innerHTML ? null : '';
    const meals = [[br, '🥐', 'Petit-déjeuner'], [lu, '🍽️', 'Déjeuner'], [sn, '🍪', 'Goûter'], [di, '🍲', 'Dîner']];
    if (svg === '') {
      svg = `<circle class="jr-day" cx="120" cy="120" r="92"/>` + arc('jr-night', sleep, night) + arc('jr-nap', lu + 45, nap) +
        Array.from({ length: 24 }, (_, h) => { const [x1, y1] = pt(h * 60, 78), [x2, y2] = pt(h * 60, h % 3 ? 74 : 70); return `<line class="jr-tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join('') +
        [0, 3, 6, 9, 12, 15, 18, 21].map((h) => { const [x, y] = pt(h * 60, 60); return `<text class="jr-h" x="${x}" y="${y}">${h}h</text>`; }).join('') +
        meals.map(([m, e, l], i) => { const [x, y] = pt(m, 92); return `<g class="jr-meal" data-i="${i}" transform="translate(${x} ${y})"><circle r="11"/><text y="1">${e}</text><title>${l}</title></g>`; }).join('') +
        `<text class="jr-big" x="120" y="118" id="jrBig"></text><text class="jr-sm" x="120" y="138">de sommeil</text>`;
      $('#jrClock').innerHTML = svg;
    } else {
      const set = (sel, start, len) => { const c = $(sel, $('#jrClock')); c.setAttribute('stroke-dasharray', `${(len / 1440) * JR_C} ${JR_C}`); c.setAttribute('transform', `rotate(${(start / 1440) * 360 - 90} 120 120)`); };
      set('.jr-night', sleep, night); set('.jr-nap', lu + 45, nap);
      meals.forEach(([m], i) => { const [x, y] = pt(m, 92); $(`.jr-meal[data-i="${i}"]`, $('#jrClock')).setAttribute('transform', `translate(${x} ${y})`); });
    }
    $('#jrBig').textContent = dur(total);
    $('#jrBig').classList.toggle('ko', total < S.lo * 60 || total > S.hi * 60);
  }
  ['#jrAge', '#jrWake', '#jrSleep', '#jrBreak', '#jrLunch', '#jrSnack', '#jrDinner', '#jrNap'].forEach((s) => {
    $(s).addEventListener('input', journee); $(s).addEventListener('change', () => {
      journee(); store.set('jr', ['jrAge', 'jrWake', 'jrSleep', 'jrBreak', 'jrLunch', 'jrSnack', 'jrDinner', 'jrNap'].reduce((o, id) => (o[id] = $('#' + id).value, o), {}));
    });
  });
  (() => { const saved = store.get('jr', null); if (saved) Object.keys(saved).forEach((id) => { const el = $('#' + id); if (el && saved[id]) el.value = saved[id]; }); setRangeFill($('#jrNap')); })();
  sejRender.journee = journee;

  /* ---------- Allergènes & régimes ---------- */
  let alMenu = store.get('almenu', { txt: '', al: [] });
  const MENU_EXTRA = ['Porc', 'Viande'];
  function alConflicts(k) {
    const out = k.al.filter((a) => alMenu.al.includes(a));
    if (k.dt.includes('Sans porc') && alMenu.al.includes('Porc')) out.push('Porc');
    if (k.dt.includes('Végétarien') && ['Viande', 'Porc', 'Poissons', 'Crustacés', 'Mollusques'].some((x) => alMenu.al.includes(x))) out.push('Végétarien');
    return out;
  }
  function renderAllergKid() {
    const k = kidById($('#alKid').value);
    $('#alKidAl').innerHTML = AL.map((a) => `<button type="button" data-al="${esc(a)}" class="${k && k.al.includes(a) ? 'on' : ''}"${k ? '' : ' disabled'}>${esc(a)}</button>`).join('');
    $('#alKidDiet').innerHTML = DIETS.map((a) => `<button type="button" data-dt="${esc(a)}" class="${k && k.dt.includes(a) ? 'on' : ''}"${k ? '' : ' disabled'}>${esc(a)}</button>`).join('');
  }
  function renderAlResult() {
    const hits = sortedKids().map((k) => [k, alConflicts(k)]).filter(([, c]) => c.length);
    const pai = hits.some(([k]) => k.dt.includes('PAI'));
    $('#alResult').innerHTML = !alMenu.al.length
      ? '<p class="tiny">Coche ce que contient le repas pour voir quels enfants sont concernés.</p>'
      : hits.length
        ? `<h4>${plural(hits.length, 'enfant')} à qui servir un plat adapté</h4>` + hits.map(([k, c], i) => `<div class="al-hit${k.dt.includes('PAI') ? ' pai' : ''}" style="--i:${i}"><b>${esc(k.n)}</b>${k.dt.includes('PAI') ? '<span class="pai-tag">PAI</span>' : ''}<span>${c.map(esc).join(' · ')}</span></div>`).join('') + (pai ? '<p class="tiny">PAI : applique exactement ce que prévoit le protocole (repas adapté ou panier repas, trousse d\'urgence à portée de main).</p>' : '')
        : `<div class="al-ok">${icon('check')}<span>Aucun enfant concerné par ce repas.</span></div>`;
    const needs = sortedKids().filter((k) => k.al.length || k.dt.length);
    $('#alBoard').innerHTML = needs.length ? `<h4>Fiche pour la cuisine · ${plural(needs.length, 'enfant')} avec un besoin particulier</h4><div class="al-board-list">${needs.map((k) => `<div class="${k.dt.includes('PAI') ? 'pai' : ''}"><b>${esc(k.n)}</b><span>${[...k.al, ...k.dt].map(esc).join(' · ')}</span></div>`).join('')}</div>` : '';
  }
  function renderAllerg() {
    const sel = $('#alKid'), cur = sel.value, list = sortedKids();
    sel.innerHTML = list.length ? list.map((k) => `<option value="${k.id}">${esc(k.n)}${k.al.length || k.dt.length ? ' ●' : ''}</option>`).join('') : '<option value="">Groupe vide</option>';
    if (list.some((k) => k.id === cur)) sel.value = cur;
    $('#alMenu').value = alMenu.txt;
    $('#alMenuAl').innerHTML = [...AL, ...MENU_EXTRA].map((a) => `<button type="button" data-m="${esc(a)}" class="${alMenu.al.includes(a) ? 'on' : ''}${MENU_EXTRA.includes(a) ? ' meat' : ''}">${esc(a)}</button>`).join('');
    renderAllergKid(); renderAlResult();
  }
  $('#alKid').addEventListener('change', renderAllergKid);
  $('[data-panel="allerg"]', sejSec).addEventListener('click', (e) => {
    const b = e.target.closest('button[data-al], button[data-dt], button[data-m]'); if (!b || b.disabled) return;
    if (b.dataset.m) {
      const v = b.dataset.m; alMenu.al = alMenu.al.includes(v) ? alMenu.al.filter((x) => x !== v) : [...alMenu.al, v];
      b.classList.toggle('on'); store.set('almenu', alMenu); renderAlResult(); return;
    }
    const k = kidById($('#alKid').value); if (!k) return;
    const key = b.dataset.al ? 'al' : 'dt', v = b.dataset.al || b.dataset.dt;
    k[key] = k[key].includes(v) ? k[key].filter((x) => x !== v) : [...k[key], v];
    store.set('kids', kids); renderKids(); renderAllerg();
  });
  $('#alMenu').addEventListener('input', () => { alMenu.txt = $('#alMenu').value; store.set('almenu', alMenu); });
  sejRender.allerg = renderAllerg;

  /* ---------- Argent de poche ---------- */
  let ag = store.get('argent', { ops: [] });
  const agBal = (id) => Math.round(ag.ops.filter((o) => o.k === id).reduce((s, o) => s + o.v, 0) * 100) / 100;
  const agDep = (id) => ag.ops.filter((o) => o.k === id && o.v > 0).reduce((s, o) => s + o.v, 0);
  function renderArgent() {
    const sel = $('#agKid'), cur = sel.value, list = sortedKids();
    sel.innerHTML = list.length ? list.map((k) => `<option value="${k.id}">${esc(k.n)} · ${euro2.format(agBal(k.id))}</option>`).join('') : '<option value="">Groupe vide</option>';
    if (list.some((k) => k.id === cur)) sel.value = cur;
    $('#agTotal').textContent = euro2.format(list.reduce((s, k) => s + agBal(k.id), 0));
    $('#agList').innerHTML = list.length ? list.map((k) => {
      const b = agBal(k.id), dep = agDep(k.id);
      return `<button class="ag-row${sel.value === k.id ? ' on' : ''}" data-id="${k.id}"><span class="ag-n">${esc(k.n)}</span><span class="ag-bar"><i style="width:${dep ? clamp((b / dep) * 100, 0, 100) : 0}%"></i></span><b>${euro2.format(b)}</b></button>`;
    }).join('') : '<p class="kid-empty">Remplis « Mon groupe » pour ouvrir les comptes.</p>';
    const ops = ag.ops.filter((o) => o.k === sel.value).slice().reverse();
    $('#agHist').innerHTML = ops.length ? ops.map((o) => `<li class="${o.v > 0 ? 'in' : 'out'}"><span>${esc(o.d)}</span><b>${o.v > 0 ? '+' : '−'} ${euro2.format(Math.abs(o.v))}</b><em>${esc(o.w || (o.v > 0 ? 'Dépôt' : 'Retrait'))}</em><button data-undo="${o.id}" aria-label="Annuler cette opération">×</button></li>`).join('') : '<li class="none">Aucune opération pour cet enfant.</li>';
  }
  function agOp(sign) {
    const k = kidById($('#agKid').value); if (!k) { toast('Remplis d\'abord « Mon groupe »'); return; }
    const v = Math.round((parseFloat(String($('#agAmt').value).replace(',', '.')) || 0) * 100) / 100;
    if (v <= 0) { toast('Indique un montant'); $('#agAmt').focus(); return; }
    if (sign < 0 && v > agBal(k.id) + 1e-9) {
      toast(`Solde insuffisant : ${euro2.format(agBal(k.id))}`);
      const b = $('#agOut'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return;
    }
    ag.ops.push({ id: uid(), k: k.id, v: sign * v, w: $('#agWhy').value.trim().slice(0, 40), d: nowLabel() });
    store.set('argent', ag); $('#agWhy').value = ''; renderArgent();
    toast(`${sign > 0 ? 'Dépôt' : 'Retrait'} de ${euro2.format(v)} pour ${k.n}`);
  }
  $('#agIn').addEventListener('click', () => agOp(1));
  $('#agOut').addEventListener('click', () => agOp(-1));
  $('#agKid').addEventListener('change', renderArgent);
  $('#agList').addEventListener('click', (e) => { const r = e.target.closest('.ag-row'); if (!r) return; $('#agKid').value = r.dataset.id; renderArgent(); });
  $('#agHist').addEventListener('click', (e) => {
    const b = e.target.closest('[data-undo]'); if (!b) return;
    ag.ops = ag.ops.filter((o) => o.id !== b.dataset.undo); store.set('argent', ag); renderArgent();
  });
  $('#agCsv').addEventListener('click', () => {
    if (!ag.ops.length) { toast('Aucune opération à exporter'); return; }
    const num = (v) => v.toFixed(2).replace('.', ',');
    const rows = [['Prénom', 'Date', 'Opération', 'Montant', 'Motif']];
    sortedKids().forEach((k) => ag.ops.filter((o) => o.k === k.id).forEach((o) => rows.push([k.n, o.d, o.v > 0 ? 'Dépôt' : 'Retrait', num(Math.abs(o.v)), o.w || ''])));
    rows.push([], ['Prénom', 'Solde']);
    sortedKids().forEach((k) => rows.push([k.n, num(agBal(k.id))]));
    download('argent-de-poche.csv', '﻿' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
    toast('Comptes exportés');
  });
  $('#agReset').addEventListener('click', () => { if (ag.ops.length && confirm('Remettre tous les comptes à zéro ?')) { ag = { ops: [] }; store.set('argent', ag); renderArgent(); } });
  sejRender.argent = renderArgent;

  /* ---------- Situations de crise ---------- */
  let cr = null;
  const crBest = store.get('crise', {});
  function renderCrisePick() {
    $('#crisePick').innerHTML = D.crises.map((s, i) => `<button class="cr-card" data-i="${i}" style="--i:${i}"><span class="cr-ic">${icon(s.icon)}</span><b>${esc(s.title)}</b><small>${esc(s.sub)}</small><span class="cr-best${crBest[s.id] === s.steps.length * 2 ? ' top' : ''}">${crBest[s.id] != null ? `Meilleur score : ${crBest[s.id]} / ${s.steps.length * 2}` : 'Pas encore joué'}</span></button>`).join('');
  }
  function crStart(i) {
    cr = { s: D.crises[i], i, step: 0, score: 0, answered: false };
    $('#crisePick').hidden = true; $('#criseShell').hidden = false; $('#criseRun').hidden = false; $('#criseEnd').hidden = true;
    $('#criseTitle').textContent = cr.s.title;
    crShow();
    $('#criseShell').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  function crShow() {
    const st = cr.s.steps[cr.step];
    $('#criseDots').innerHTML = cr.s.steps.map((_, i) => `<i class="${i < cr.step ? 'done' : i === cr.step ? 'cur' : ''}"></i>`).join('');
    $('#criseTime').textContent = st.time;
    $('#criseText').textContent = st.text;
    const scene = $('.crise-scene', sejSec); scene.classList.remove('in'); void scene.offsetWidth; scene.classList.add('in');
    $('#criseOpts').innerHTML = shuffle(st.o.map((_, i) => i)).map((oi, j) => `<button class="opt" data-o="${oi}" style="--i:${j}"><span class="l">${'ABCD'[j]}</span>${esc(st.o[oi].t)}</button>`).join('');
    const ex = $('#criseExpl'); ex.classList.remove('show'); ex.innerHTML = '';
    cr.answered = false; $('#criseNext').disabled = true;
    $('#criseNext span').textContent = cr.step === cr.s.steps.length - 1 ? 'Voir le bilan' : 'Suite';
  }
  $('#crisePick').addEventListener('click', (e) => { const c = e.target.closest('.cr-card'); if (c) crStart(+c.dataset.i); });
  $('#criseOpts').addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b || cr.answered) return;
    cr.answered = true;
    const st = cr.s.steps[cr.step], o = st.o[+b.dataset.o];
    cr.score += o.ok;
    $$('.opt', $('#criseOpts')).forEach((x) => { x.disabled = true; if (st.o[+x.dataset.o].ok === 2) x.classList.add('right'); });
    if (o.ok === 1) b.classList.add('mid'); else if (o.ok === 0) b.classList.add('wrong');
    const ex = $('#criseExpl');
    ex.innerHTML = `<b>${o.ok === 2 ? '✔ Bon réflexe.' : o.ok === 1 ? '≈ Acceptable, mais…' : '✘ À éviter.'}</b> ${esc(o.e)}`;
    ex.classList.add('show');
    $('#criseNext').disabled = false; $('#criseNext').focus({ preventScroll: true });
  });
  $('#criseNext').addEventListener('click', () => {
    if (cr.step < cr.s.steps.length - 1) { cr.step++; crShow(); return; }
    const max = cr.s.steps.length * 2;
    if (crBest[cr.s.id] == null || cr.score > crBest[cr.s.id]) { crBest[cr.s.id] = cr.score; store.set('crise', crBest); }
    $('#criseRun').hidden = true; $('#criseEnd').hidden = false;
    $('#criseScore').textContent = `${cr.score} / ${max}`;
    $('#criseMsg').textContent = cr.score === max ? 'Tous les bons réflexes : bravo !' : cr.score >= max - 2 ? 'Bonne gestion, quelques points à affiner.' : 'Relis les bons réflexes et rejoue la situation.';
    $('#criseMemo').innerHTML = cr.s.memo.map((m) => `<li>${esc(m)}</li>`).join('');
    if (cr.score === max) { const r = $('#criseShell').getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 60, 160); }
    renderCrisePick();
  });
  $('#criseAgain').addEventListener('click', () => crStart(cr.i));
  const crPick = () => { $('#criseShell').hidden = true; $('#crisePick').hidden = false; renderCrisePick(); };
  $('#criseOther').addEventListener('click', crPick);
  $('#criseBack').addEventListener('click', crPick);
  renderCrisePick();

  /* ---------- Planning du séjour ---------- */
  let plan = store.get('plan', { days: 7, start: '', lib: [], cells: {} });
  let actSel = null; // { id, from: 'lib' | 'd-s', i }
  const plPanel = $('[data-panel="planning"]', actSec);
  $('#plCat').innerHTML = catOpts('grand');
  const libOf = (id) => plan.lib.find((a) => a.id === id);
  function plDay(d) {
    if (!plan.start) return `<b>J${d + 1}</b>`;
    const [y, m, dd] = plan.start.split('-').map(Number), dt = new Date(y, m - 1, dd + d);
    return `<b>J${d + 1}</b><small>${dt.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}</small>`;
  }
  const actChip = (a, from, i) => `<span class="act-chip${actSel && actSel.id === a.id && actSel.from === from && (from === 'lib' || actSel.i === i) ? ' sel' : ''}" draggable="true" tabindex="0" data-act="${a.id}" data-from="${from}"${from === 'lib' ? '' : ` data-i="${i}"`} style="--c:${AC[a.c][1]}" title="${esc(AC[a.c][0])}">${esc(a.n)}<button class="act-x" aria-label="${from === 'lib' ? 'Supprimer l\'activité' : 'Retirer du créneau'}">×</button></span>`;
  function renderPlan() {
    $('#plDays').value = plan.days; $('#plStart').value = plan.start || '';
    $('#plLib').innerHTML = plan.lib.length ? plan.lib.map((a) => actChip(a, 'lib')).join('') : '<p class="kid-empty">Ajoute tes activités, pioche-les dans la roue à idées, ou charge le planning d\'exemple.</p>';
    const N = plan.days;
    let g = `<div class="pl-corner"></div>` + Array.from({ length: N }, (_, d) => `<div class="pl-day">${plDay(d)}</div>`).join('');
    D.slots.forEach((sl, s) => {
      g += `<div class="pl-slot">${sl}</div>` + Array.from({ length: N }, (_, d) => {
        const key = `${d}-${s}`, ids = (plan.cells[key] || []).filter(libOf);
        return `<div class="pl-cell${actSel ? ' sel-target' : ''}" data-cell="${key}">${ids.map((id, i) => actChip(libOf(id), key, i)).join('')}</div>`;
      }).join('');
    });
    const grid = $('#plGrid'); grid.style.setProperty('--days', N); grid.innerHTML = g;
    // statistiques et contrôles
    const placed = [];
    for (let d = 0; d < N; d++) for (let s = 0; s < 3; s++) (plan.cells[`${d}-${s}`] || []).forEach((id) => { const a = libOf(id); if (a) placed.push({ d, s, a }); });
    const cnt = {}; placed.forEach((p) => { cnt[p.a.c] = (cnt[p.a.c] || 0) + 1; });
    const max = Math.max(1, ...Object.values(cnt));
    $('#plStats').innerHTML = placed.length ? '<h4>Répartition des activités</h4>' + Object.keys(AC).filter((k) => cnt[k]).sort((a, b) => cnt[b] - cnt[a]).map((k) => `<div class="pl-bar" style="--c:${AC[k][1]}"><span>${AC[k][0]}</span><i><b style="width:${(cnt[k] / max) * 100}%"></b></i><em>${cnt[k]}</em></div>`).join('') : '';
    const ch = [], filled = new Set(placed.map((p) => `${p.d}-${p.s}`)).size;
    if (placed.length) {
      ch.push([filled === N * 3 ? 'good' : 'info', `${filled} créneaux remplis sur ${N * 3}.`]);
      const intense = Array.from({ length: N }, (_, d) => placed.filter((p) => p.d === d && p.s < 2 && AC[p.a.c][2]).length >= 2);
      for (let d = 0; d + 2 < N; d++) if (intense[d] && intense[d + 1] && intense[d + 2]) { ch.push(['bad', `J${d + 1} à J${d + 3} : trois journées intenses d'affilée. Prévois une journée plus calme, la fatigue s'accumule vite.`]); break; }
      const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
      if (placed.length >= 6 && cnt[top] / placed.length > 0.4) ch.push(['bad', `Beaucoup d'activités « ${AC[top][0]} » (${Math.round((cnt[top] / placed.length) * 100)} %) : varie les plaisirs (manuel, nature, expression…).`]);
      if (cnt.baignade) ch.push(['info', 'Baignade : vérifie la qualification du surveillant et les règles d\'encadrement (arrêté du 25 avril 2012, fiche baignade de ton SDJES).']);
      if (cnt.sortie) ch.push(['info', 'Pour chaque sortie, prépare la fiche dans l\'onglet « Fiche sortie ».']);
      if (N >= 5 && !cnt.projet) ch.push(['info', 'Aucun temps où les enfants choisissent ou construisent leurs activités : c\'est un levier fort du projet pédagogique.']);
      const noVeil = Array.from({ length: N }, (_, d) => !(plan.cells[`${d}-2`] || []).some(libOf)).filter(Boolean).length;
      if (noVeil > N / 2) ch.push(['info', `${noVeil} soirées sans veillée prévue : même un temps calme avant le coucher aide les enfants à s'endormir.`]);
      if (!ch.some((c) => c[0] === 'bad')) ch.push(['good', 'Planning varié et équilibré.']);
    }
    $('#plChecks').innerHTML = checksHtml(ch);
  }
  function savePlan() { store.set('plan', plan); renderPlan(); }
  function addLib(n, c) {
    n = String(n || '').trim().slice(0, 40); if (!n) return null;
    const ex = plan.lib.find((a) => a.n.toLowerCase() === n.toLowerCase() && a.c === c);
    if (ex) return ex;
    const a = { id: uid(), n, c: AC[c] ? c : 'jeu' }; plan.lib.push(a); return a;
  }
  $('#plSugg').innerHTML = (window.JEUX || []).map((g) => `<option value="${esc(g.nom)}">`).join('');
  $('#plName').addEventListener('change', () => { const it = D.ideas.find((i) => i.n === $('#plName').value.trim()); if (it) $('#plCat').value = it.c; });
  $('#plAdd').addEventListener('click', () => {
    if (!addLib($('#plName').value, $('#plCat').value)) { $('#plName').focus(); return; }
    $('#plName').value = ''; $('#plName').focus(); savePlan();
  });
  $('#plName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#plAdd').click(); } });
  $('#plDays').addEventListener('change', () => { plan.days = clamp(Math.round(+$('#plDays').value || 7), 2, 28); savePlan(); });
  $('#plStart').addEventListener('change', () => { plan.start = $('#plStart').value; savePlan(); });
  $('#plDemo').addEventListener('click', () => {
    if ((plan.lib.length || Object.keys(plan.cells).length) && !confirm('Remplacer ton planning par le planning d\'exemple ?')) return;
    const lib = D.demoPlan.lib.map(([n, c]) => ({ id: uid(), n, c }));
    const cells = {};
    D.demoPlan.cells.forEach(([d, s, i]) => { (cells[`${d}-${s}`] = cells[`${d}-${s}`] || []).push(lib[i].id); });
    plan = { days: 7, start: plan.start || '', lib, cells }; actSel = null; savePlan(); toast('Planning d\'exemple chargé');
  });
  $('#plClear').addEventListener('click', () => { if (Object.keys(plan.cells).length && confirm('Vider toutes les cases du planning ? Tes activités restent dans la liste.')) { plan.cells = {}; savePlan(); } });
  function placeAct(id, from, i, cellKey) {
    if (!libOf(id)) return;
    const arr = (plan.cells[cellKey] = plan.cells[cellKey] || []);
    if (from !== 'lib' && from === cellKey) { actSel = null; renderPlan(); return; }
    if (arr.length >= 4) { toast('4 activités maximum par créneau'); return; }
    if (from !== 'lib' && plan.cells[from]) plan.cells[from].splice(i, 1);
    arr.push(id); actSel = null; savePlan();
  }
  function removeFrom(from, i) { if (plan.cells[from]) { plan.cells[from].splice(i, 1); if (!plan.cells[from].length) delete plan.cells[from]; } actSel = null; savePlan(); }
  plPanel.addEventListener('click', (e) => {
    const x = e.target.closest('.act-x');
    if (x) {
      const c = x.closest('.act-chip');
      if (c.dataset.from === 'lib') {
        const used = Object.values(plan.cells).some((ids) => ids.includes(c.dataset.act));
        if (used && !confirm('Cette activité est placée dans le planning. La supprimer partout ?')) return;
        plan.lib = plan.lib.filter((a) => a.id !== c.dataset.act);
        Object.keys(plan.cells).forEach((k) => { plan.cells[k] = plan.cells[k].filter((id) => id !== c.dataset.act); if (!plan.cells[k].length) delete plan.cells[k]; });
        actSel = null; savePlan();
      } else removeFrom(c.dataset.from, +c.dataset.i);
      return;
    }
    const chip = e.target.closest('.act-chip'), cell = e.target.closest('.pl-cell');
    if (chip && (!actSel || !cell || (actSel.from === chip.dataset.from && actSel.id === chip.dataset.act))) {
      const me = { id: chip.dataset.act, from: chip.dataset.from, i: +chip.dataset.i || 0 };
      actSel = actSel && actSel.id === me.id && actSel.from === me.from && actSel.i === me.i ? null : me;
      renderPlan(); return;
    }
    if (cell && actSel) { placeAct(actSel.id, actSel.from, actSel.i, cell.dataset.cell); return; }
    if (e.target.closest('#plLib') && actSel && actSel.from !== 'lib') removeFrom(actSel.from, actSel.i);
  });
  plPanel.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('act-chip')) { e.preventDefault(); e.target.click(); } });
  plPanel.addEventListener('dragstart', (e) => {
    const c = e.target.closest('.act-chip'); if (!c) return;
    e.dataTransfer.setData('text/plain', JSON.stringify({ id: c.dataset.act, from: c.dataset.from, i: +c.dataset.i || 0 }));
    e.dataTransfer.effectAllowed = 'copyMove'; requestAnimationFrame(() => c.classList.add('dragging'));
  });
  plPanel.addEventListener('dragend', (e) => { const c = e.target.closest('.act-chip'); if (c) c.classList.remove('dragging'); $$('.drop-over', plPanel).forEach((x) => x.classList.remove('drop-over')); });
  plPanel.addEventListener('dragover', (e) => { const z = e.target.closest('.pl-cell, #plLib'); if (!z) return; e.preventDefault(); z.classList.add('drop-over'); });
  plPanel.addEventListener('dragleave', (e) => { const z = e.target.closest('.pl-cell, #plLib'); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drop-over'); });
  plPanel.addEventListener('drop', (e) => {
    const z = e.target.closest('.pl-cell, #plLib'); if (!z) return;
    e.preventDefault(); z.classList.remove('drop-over');
    let p; try { p = JSON.parse(e.dataTransfer.getData('text/plain')); } catch (err) { return; }
    if (z.id === 'plLib') { if (p.from !== 'lib') removeFrom(p.from, p.i); } else placeAct(p.id, p.from, p.i, z.dataset.cell);
  });
  $('#plPrint').addEventListener('click', () => {
    const N = plan.days;
    const head = '<tr><th></th>' + Array.from({ length: N }, (_, d) => `<th>${plDay(d).replace(/<\/?b>|<small>|<\/small>/g, ' ')}</th>`).join('') + '</tr>';
    const rows = D.slots.map((sl, s) => `<tr><th>${sl}</th>` + Array.from({ length: N }, (_, d) => `<td class="cell">${(plan.cells[`${d}-${s}`] || []).filter(libOf).map((id) => { const a = libOf(id); return `<span style="--c:${AC[a.c][1]}">${esc(a.n)}</span>`; }).join('')}</td>`).join('') + '</tr>').join('');
    printPage('Planning du séjour', `<h1>Planning du séjour</h1><p class="muted">${plan.start ? 'À partir du ' + esc(fmtDate(new Date(plan.start + 'T12:00'))) + ' · ' : ''}${N} jours</p><table>${head}${rows}</table>`);
  });
  actRender.planning = renderPlan;

  /* ---------- Roue à idées ---------- */
  const CAT_JEU = { sportif: 'sport', 'grand-jeu': 'grand', calme: 'calme', expression: 'expression', nature: 'nature', creatif: 'manuel', contes: 'veillee', musique: 'expression' };
  (window.JEUX || []).forEach((g) => {
    if (g.categorie === 'pjpc') return;
    const mat = (g.materiel || []).join(', ');
    D.ideas.push({ n: g.nom, c: CAT_JEU[g.categorie] || (g.moment === 'veillee' ? 'veillee' : 'jeu'), a: g.age || [6, 17], l: g.lieu === 'interieur' ? 'int' : g.lieu === 'exterieur' ? 'ext' : 'both', e: g.energie === 'calme' ? 1 : g.energie === 'intense' ? 3 : 2, d: g.duree || 20, m: mat || 'Aucun', t: g.but || '', s: '', id: g.id });
  });
  const lienJeu = (it) => (it && it.id ? `<a class="link-btn" href="../jeu.html?id=${encodeURIComponent(it.id)}">Lire la règle complète</a>` : '');
  $('#idType').innerHTML = '<option value="">Tous les types</option>' + Object.keys(AC).filter((k) => D.ideas.some((i) => i.c === k)).map((k) => `<option value="${k}">${AC[k][0]}</option>`).join('');
  let wheelSet = [], wheelRot = 0, spinning = false, ideaCur = null;
  const ENERGY = ['', 'calme', 'modérée', 'intense'];
  function ideasFiltered() {
    const age = +$('#idAge').value, l = $('#idLieu').value, e = +$('#idNrg').value, c = $('#idType').value;
    return D.ideas.filter((i) => (!age || (age >= i.a[0] && age <= i.a[1]) || (age === 4 && i.a[0] <= 5) || (age === 14 && i.a[1] >= 13)) && (!l || i.l === l || i.l === 'both') && (!e || i.e === e) && (!c || i.c === c));
  }
  function drawWheel() {
    const all = ideasFiltered();
    $('#idCount').textContent = all.length ? `${plural(all.length, 'idée correspond', 'idées correspondent')} à tes critères.` : 'Aucune idée ne correspond : élargis tes critères.';
    wheelSet = shuffle(all).slice(0, 10);
    $('#idMore').innerHTML = shuffle(all).slice(0, 40).map((i) => `<button data-idea="${D.ideas.indexOf(i)}" style="--c:${AC[i.c][1]}">${esc(i.n)}</button>`).join('');
    const n = wheelSet.length, cx = 150, R = 140;
    if (!n) { $('#wheel').innerHTML = `<circle cx="${cx}" cy="${cx}" r="${R}" class="wh-empty"/>`; $('#wheelGo').disabled = true; return; }
    $('#wheelGo').disabled = false;
    const A = 360 / n, pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cx + r * Math.sin(a)]; };
    const segs = wheelSet.map((it, i) => {
      const [x1, y1] = pt(i * A, R), [x2, y2] = pt((i + 1) * A, R), mid = (i + 0.5) * A;
      const d = n === 1 ? `M${cx} ${cx - R}A${R} ${R} 0 1 1 ${cx - 0.01} ${cx - R}Z` : `M${cx} ${cx}L${x1} ${y1}A${R} ${R} 0 ${A > 180 ? 1 : 0} 1 ${x2} ${y2}Z`;
      const label = it.n.length > 17 ? it.n.slice(0, 16) + '…' : it.n;
      return `<path d="${d}" fill="${AC[it.c][1]}" class="wh-seg${i % 2 ? ' alt' : ''}"/><text transform="rotate(${mid} ${cx} ${cx}) translate(${cx} ${cx - R + 16}) rotate(90)" class="wh-t">${esc(label)}</text>`;
    }).join('');
    $('#wheel').innerHTML = `<g id="wheelRotor" style="transform:rotate(${wheelRot}deg)">${segs}<circle cx="${cx}" cy="${cx}" r="${R}" class="wh-rim"/></g><circle cx="${cx}" cy="${cx}" r="28" class="wh-hub"/>`;
  }
  function showIdea(it) {
    ideaCur = it;
    const age = it.a[0] === it.a[1] ? `${it.a[0]} ans` : `${it.a[0]} à ${it.a[1]} ans`;
    $('#idCard').innerHTML = `<div class="id-inner" style="--c:${AC[it.c][1]}"><span class="id-cat">${AC[it.c][0]}</span><h4>${esc(it.n)}</h4>
      <div class="id-tags"><span>${age}</span><span>${it.l === 'int' ? 'Intérieur' : it.l === 'ext' ? 'Dehors' : 'Dedans ou dehors'}</span><span>Énergie ${ENERGY[it.e]}</span><span>${dur(it.d)}</span></div>
      <p>${esc(it.t)}</p><p class="id-m"><b>Matériel :</b> ${esc(it.m)}</p>${it.s ? `<p class="id-s">${esc(it.s)}</p>` : ''}${lienJeu(it)}
      <div class="id-btns"><button class="kbtn kbtn-primary" id="idToPlan"><span>Ajouter au planning</span></button><button class="kbtn kbtn-ghost" id="idToFiche"><span>En faire une fiche</span></button></div></div>`;
  }
  $('#wheelGo').addEventListener('click', () => {
    if (spinning || !wheelSet.length) return;
    const n = wheelSet.length, i = Math.floor(Math.random() * n), A = 360 / n;
    const mid = (i + 0.5) * A + (Math.random() - 0.5) * A * 0.6;
    const target = wheelRot + 360 * 5 + ((((-mid - wheelRot) % 360) + 360) % 360);
    const rotor = $('#wheelRotor');
    if (reduced) { wheelRot = target; rotor.style.transform = `rotate(${target}deg)`; showIdea(wheelSet[i]); return; }
    spinning = true; $('#wheelGo').disabled = true; $('#idCard').innerHTML = '<p class="id-wait">La roue tourne…</p>';
    rotor.style.transition = 'transform 4.4s cubic-bezier(.15,.85,.12,1)';
    requestAnimationFrame(() => { rotor.style.transform = `rotate(${target}deg)`; });
    wheelRot = target;
    setTimeout(() => {
      spinning = false; $('#wheelGo').disabled = false; rotor.style.transition = 'none';
      showIdea(wheelSet[i]);
      const r = $('.wheel-wrap').getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 30, 70);
    }, 4500);
  });
  ['#idAge', '#idLieu', '#idNrg', '#idType'].forEach((s) => $(s).addEventListener('change', () => { if (!spinning) drawWheel(); }));
  $('#idMore').addEventListener('click', (e) => { const b = e.target.closest('[data-idea]'); if (b) showIdea(D.ideas[+b.dataset.idea]); });
  $('#idCard').addEventListener('click', (e) => {
    if (!ideaCur) return;
    if (e.target.closest('#idToPlan')) { addLib(ideaCur.n, ideaCur.c); store.set('plan', plan); toast(`« ${ideaCur.n} » ajouté à tes activités`); }
    if (e.target.closest('#idToFiche')) {
      faSet({ faTitle: ideaCur.n, faType: ideaCur.c, faAge: `${ideaCur.a[0]}-${ideaCur.a[1]} ans`, faNb: '12', faDur: dur(ideaCur.d), faLieu: ideaCur.l === 'int' ? 'Intérieur' : ideaCur.l === 'ext' ? 'Extérieur' : '', faObj: '', faMat: ideaCur.m.split(/,\s*/).join('\n'), faDer: ideaCur.t, faSec: ideaCur.s, faAdapt: '', faEval: '' });
      goAct('fiche'); toast('Fiche préremplie : complète-la !');
    }
  });
  actRender.idees = () => { if (!$('#wheel').innerHTML) drawWheel(); };

  /* ---------- Fiche activité ---------- */
  const FA = ['faTitle', 'faType', 'faAge', 'faNb', 'faDur', 'faLieu', 'faObj', 'faMat', 'faDer', 'faSec', 'faAdapt', 'faEval'];
  $('#faType').innerHTML = catOpts('grand');
  let fiches = store.get('fiches', []);
  const faGet = () => FA.reduce((o, id) => { o[id] = $('#' + id).value; return o; }, {});
  function faSet(o) { FA.forEach((id) => { $('#' + id).value = o[id] != null ? o[id] : id === 'faType' ? 'grand' : id === 'faNb' ? '12' : ''; }); faRender(); }
  function faSheet(f) {
    const sec = (h, body) => (body ? `<section><h5>${h}</h5>${body}</section>` : '');
    const ul = (s, tag = 'ul') => { const l = linesOf(s); return l.length ? `<${tag}>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</${tag}>` : ''; };
    const p = (s) => (String(s || '').trim() ? `<p>${esc(s.trim()).replace(/\n/g, '<br>')}</p>` : '');
    const c = AC[f.faType] || AC.jeu;
    return `<header style="--c:${c[1]}"><span class="fa-cat">${esc(c[0])}</span><h4>${esc(f.faTitle.trim() || 'Titre de l\'activité')}</h4>
      <div class="fa-meta">${f.faAge ? `<span>Âge : ${esc(f.faAge)}</span>` : ''}${f.faNb ? `<span>${esc(f.faNb)} enfants</span>` : ''}${f.faDur ? `<span>Durée : ${esc(f.faDur)}</span>` : ''}${f.faLieu ? `<span>Lieu : ${esc(f.faLieu)}</span>` : ''}</div></header>
      ${sec('Objectif', p(f.faObj))}${sec('Matériel', ul(f.faMat))}${sec('Déroulement', ul(f.faDer, 'ol'))}${sec('Sécurité', p(f.faSec))}${sec('Adaptations', p(f.faAdapt))}${sec('Évaluation', p(f.faEval))}`;
  }
  function faRender() {
    const f = faGet(); store.set('fiche', f);
    const crit = [['Titre', !!f.faTitle.trim()], ['Objectif', f.faObj.trim().length > 10], ['Matériel', linesOf(f.faMat).length > 0], ['Déroulement en 3 étapes', linesOf(f.faDer).length >= 3], ['Sécurité', f.faSec.trim().length > 5], ['Adaptations', f.faAdapt.trim().length > 5], ['Évaluation', f.faEval.trim().length > 5]];
    const pct = Math.round((crit.filter((c) => c[1]).length / crit.length) * 100);
    $('#faMeter').innerHTML = `<div class="fa-score${pct === 100 ? ' full' : ''}"><b>${pct} %</b><span>${pct === 100 ? 'Fiche complète !' : 'de la fiche complétée'}</span></div><div class="fa-crit">${crit.map(([n, v]) => `<span class="${v ? 'on' : ''}">${v ? '✔' : '○'} ${n}</span>`).join('')}</div>`;
    $('#faSheet').innerHTML = faSheet(f);
  }
  function renderFiches() {
    $('#faSaved').innerHTML = fiches.length ? `<span class="al-lab">Mes fiches enregistrées</span>` + fiches.map((f) => `<div class="fa-item" style="--c:${(AC[f.faType] || AC.jeu)[1]}"><button data-load="${f.id}"><b>${esc(f.faTitle || 'Sans titre')}</b><small>${esc((AC[f.faType] || AC.jeu)[0])} · ${esc(f.saved)}</small></button><button class="fa-del" data-delf="${f.id}" aria-label="Supprimer la fiche">×</button></div>`).join('') : '';
  }
  FA.forEach((id) => $('#' + id).addEventListener('input', faRender));
  $('#faType').addEventListener('change', faRender);
  $('#faSave').addEventListener('click', () => {
    const f = faGet(); if (!f.faTitle.trim()) { toast('Donne d\'abord un titre à ta fiche'); $('#faTitle').focus(); return; }
    const ex = fiches.find((x) => x.faTitle.trim().toLowerCase() === f.faTitle.trim().toLowerCase());
    const entry = { ...f, id: ex ? ex.id : uid(), saved: new Date().toLocaleDateString('fr-FR') };
    fiches = [entry, ...fiches.filter((x) => x !== ex)].slice(0, 40);
    store.set('fiches', fiches); renderFiches(); toast(ex ? 'Fiche mise à jour' : 'Fiche enregistrée');
  });
  $('#faNew').addEventListener('click', () => { const f = faGet(); if (FA.some((id) => id !== 'faType' && id !== 'faNb' && f[id].trim()) && !confirm('Effacer la fiche en cours ? (Pense à l\'enregistrer si besoin.)')) return; faSet({}); $('#faTitle').focus(); });
  $('#faSaved').addEventListener('click', (e) => {
    const l = e.target.closest('[data-load]'), d = e.target.closest('[data-delf]');
    if (l) { faSet(fiches.find((f) => f.id === l.dataset.load)); toast('Fiche chargée'); }
    if (d && confirm('Supprimer cette fiche ?')) { fiches = fiches.filter((f) => f.id !== d.dataset.delf); store.set('fiches', fiches); renderFiches(); }
  });
  $('#faPrint').addEventListener('click', () => { const f = faGet(); printPage(f.faTitle || 'Fiche activité', `<div class="fa-print">${faSheet(f).replace(/<header style="[^"]*">/, '<header>')}</div><style>.fa-print h4{font-size:28px;margin:4px 0}.fa-cat{font-weight:900;text-transform:uppercase;font-size:12px;letter-spacing:.08em;color:#7a6646}.fa-meta{display:flex;flex-wrap:wrap;gap:6px 16px;font-weight:700;color:#5a4628}.fa-print h5{font-size:15px;margin:16px 0 4px;text-transform:uppercase;letter-spacing:.06em;color:#4f7a14}</style>`); });
  $('#faTxt').addEventListener('click', () => {
    const f = faGet(), c = AC[f.faType] || AC.jeu;
    const block = (h, s, list) => { const l = list ? linesOf(s) : [String(s || '').trim()].filter(Boolean); return l.length ? `\n${h.toUpperCase()}\n${l.map((x, i) => (list === 'ol' ? `${i + 1}. ` : list ? '- ' : '') + x).join('\n')}\n` : ''; };
    const out = `${(f.faTitle || 'Fiche activité').toUpperCase()}\n${c[0]}${f.faAge ? ' · ' + f.faAge : ''}${f.faNb ? ' · ' + f.faNb + ' enfants' : ''}${f.faDur ? ' · ' + f.faDur : ''}${f.faLieu ? ' · ' + f.faLieu : ''}\n` + block('Objectif', f.faObj) + block('Matériel', f.faMat, 'ul') + block('Déroulement', f.faDer, 'ol') + block('Sécurité', f.faSec) + block('Adaptations', f.faAdapt) + block('Évaluation', f.faEval);
    download(`fiche-${norm(f.faTitle || 'activite').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'activite'}.txt`, out, 'text/plain;charset=utf-8'); toast('Fiche téléchargée');
  });
  faSet(store.get('fiche', {})); renderFiches();

  /* ---------- Équipes ---------- */
  const TEAMS = [['Les Tortues', '#48e0a0'], ['Les Dauphins', '#2ed3d6'], ['Les Ananas', '#ffd23f'], ['Les Requins', '#3f8cff'], ['Les Flamants', '#ff5c8a'], ['Les Perroquets', '#ff9248'], ['Les Raies', '#a98bff'], ['Les Geckos', '#9be36b']];
  let tmOff = new Set(store.get('tmoff', [])), teams = store.get('teams', null);
  function renderTeamPick() {
    const list = sortedKids();
    $('#teamPick').innerHTML = list.length ? list.map((k) => `<button class="so-k ${k.s === 'F' ? 'f' : 'g'}${tmOff.has(k.id) ? ' off' : ''}" data-k="${k.id}" aria-pressed="${!tmOff.has(k.id)}">${esc(k.n)}</button>`).join('') + `<span class="tm-n">${list.length - list.filter((k) => tmOff.has(k.id)).length} participants</span>` : '<p class="kid-empty">Remplis « Mon groupe » pour former des équipes.</p>';
  }
  function renderTeams(order) {
    if (!teams) { $('#teams').innerHTML = ''; return; }
    const kidsOf = (t) => t.ids.map(kidById).filter(Boolean);
    $('#teams').innerHTML = teams.map((t, ti) => {
      const ks = kidsOf(t), f = ks.filter((k) => k.s === 'F').length, avg = ks.length ? ks.reduce((s, k) => s + k.a, 0) / ks.length : 0;
      return `<div class="team" style="--c:${TEAMS[ti][1]};--i:${ti}"><header><b>${TEAMS[ti][0]}</b><span>${ks.length} · ${f} F / ${ks.length - f} G · ${avg.toFixed(1).replace('.', ',')} ans</span></header><div class="team-list" data-t="${ti}">${order ? '' : ks.map((k) => `<span class="kchip ${k.s === 'F' ? 'f' : 'g'}">${esc(k.n)}<small>${k.a}</small></span>`).join('')}</div></div>`;
    }).join('');
    if (order) order.forEach(([ti, id], n) => setTimeout(() => {
      const k = kidById(id), box = $(`.team-list[data-t="${ti}"]`); if (!k || !box) return;
      box.insertAdjacentHTML('beforeend', `<span class="kchip ${k.s === 'F' ? 'f' : 'g'} pop">${esc(k.n)}<small>${k.a}</small></span>`);
    }, reduced ? 0 : 120 + n * 55));
  }
  $('#teamN').addEventListener('input', () => { $('#teamNOut').textContent = $('#teamN').value; });
  $('#teamPick').addEventListener('click', (e) => {
    const b = e.target.closest('.so-k'); if (!b) return;
    tmOff.has(b.dataset.k) ? tmOff.delete(b.dataset.k) : tmOff.add(b.dataset.k);
    store.set('tmoff', [...tmOff]); renderTeamPick();
  });
  $('#teamGo').addEventListener('click', () => {
    const pool = kids.filter((k) => !tmOff.has(k.id)), n = +$('#teamN').value;
    if (pool.length < n) { toast(`Il faut au moins ${n} participants`); return; }
    const res = Array.from({ length: n }, () => ({ ids: [] })), order = [];
    if ($('#teamBal').checked) {
      const seq = ['F', 'G'].flatMap((s) => shuffle(pool.filter((k) => k.s === s)).sort((a, b) => b.a - a.a));
      const sexN = res.map(() => ({ F: 0, G: 0 })), ageSum = res.map(() => 0);
      seq.forEach((k) => {
        const cand = res.map((t, i) => i).sort((a, b) => res[a].ids.length - res[b].ids.length || sexN[a][k.s] - sexN[b][k.s] || ageSum[a] - ageSum[b] || Math.random() - 0.5);
        const ti = cand[0]; res[ti].ids.push(k.id); sexN[ti][k.s]++; ageSum[ti] += k.a; order.push([ti, k.id]);
      });
    } else shuffle(pool).forEach((k, i) => { res[i % n].ids.push(k.id); order.push([i % n, k.id]); });
    teams = res; store.set('teams', teams);
    renderTeams(shuffle(order));
  });
  $('#teamCopy').addEventListener('click', () => {
    if (!teams) { toast('Forme d\'abord les équipes'); return; }
    const txt = teams.map((t, i) => `${TEAMS[i][0]} : ${t.ids.map(kidById).filter(Boolean).map((k) => k.n).join(', ')}`).join('\n');
    const done = () => toast('Équipes copiées');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, () => download('equipes.txt', txt, 'text/plain;charset=utf-8'));
    else { download('equipes.txt', txt, 'text/plain;charset=utf-8'); toast('Équipes téléchargées'); }
  });
  actRender.equipes = () => { renderTeamPick(); renderTeams(); };

  /* ---------- Chrono ---------- */
  const CH_C = 2 * Math.PI * 96;
  const ch = { total: 300, left: 300, run: false, end: 0, timer: null };
  let audioCtx = null;
  $('#chRing').style.strokeDasharray = CH_C;
  function chDraw() {
    const secs = Math.ceil(ch.left - 1e-6), m = Math.floor(secs / 60), s = secs % 60;
    $('#chTime').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    $('#chRing').style.strokeDashoffset = CH_C * (1 - (ch.total ? ch.left / ch.total : 0));
    $('#chBox').classList.toggle('late', ch.run && ch.left <= Math.max(10, ch.total * 0.1));
    $('#chStart span').textContent = ch.run ? 'Pause' : ch.left < ch.total && ch.left > 0 ? 'Reprendre' : 'Démarrer';
    $('#chLabel').textContent = ch.run ? 'en cours' : ch.left <= 0 ? 'terminé !' : ch.left < ch.total ? 'en pause' : 'prêt';
  }
  function beep() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach((t) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'triangle'; o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination);
        const t0 = audioCtx.currentTime + t; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.4, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
        o.start(t0); o.stop(t0 + 0.3);
      });
    } catch (e) { /* audio indisponible */ }
  }
  function chStop() { ch.run = false; clearInterval(ch.timer); }
  function chTick() {
    ch.left = Math.max(0, (ch.end - performance.now()) / 1000);
    if (ch.left <= 0) {
      chStop(); chDraw(); beep();
      const box = $('#chBox'); box.classList.remove('ch-done'); void box.offsetWidth; box.classList.add('ch-done');
      toast('Temps écoulé !'); const r = box.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 60, 90);
      return;
    }
    chDraw();
  }
  function chSet(sec) { chStop(); ch.total = ch.left = clamp(sec, 10, 5940); $('#chBox').classList.remove('ch-done'); chDraw(); }
  $('#chStart').addEventListener('click', () => {
    try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) { /* audio indisponible */ }
    if (ch.run) { chStop(); chDraw(); return; }
    if (ch.left <= 0) ch.left = ch.total;
    ch.run = true; ch.end = performance.now() + ch.left * 1000; $('#chBox').classList.remove('ch-done');
    ch.timer = setInterval(chTick, 200); chDraw();
  });
  $('#chPresets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-min]'); if (!b) return;
    $$('#chPresets button').forEach((x) => x.classList.toggle('on', x === b)); chSet(+b.dataset.min * 60);
  });
  const chAdd = (d) => {
    if (ch.run) { ch.end += d * 1000; ch.total = Math.max(ch.total + d, 10); ch.left = Math.max(0, (ch.end - performance.now()) / 1000); chDraw(); }
    else chSet(Math.max(ch.left, 0) + d);
    $$('#chPresets button').forEach((x) => x.classList.remove('on'));
  };
  $('#chPlus').addEventListener('click', () => chAdd(60));
  $('#chMinus').addEventListener('click', () => { if (ch.left > 70 || ch.run) chAdd(-60); });
  $('#chReset').addEventListener('click', () => chSet(ch.total));
  $('#chFull').addEventListener('click', () => {
    const box = $('#chBox');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => toast('Plein écran indisponible'));
  });
  chDraw();

  /* ---------- Tirage au sort ---------- */
  let drDone = new Set(store.get('drdone', [])), drawing = false;
  $('#drList').value = store.get('drlist', '');
  const drPool = () => { const c = linesOf($('#drList').value); return c.length ? c : sortedKids().map((k) => k.n); };
  function drLeft() {
    const pool = drPool();
    $('#drLeft').textContent = !pool.length ? 'Ajoute des enfants dans « Mon groupe » ou écris une liste.' : $('#drNoRep').checked ? `${pool.filter((n) => !drDone.has(n)).length} / ${pool.length} restant${pool.length > 1 ? 's' : ''} dans le chapeau.` : `${pool.length} noms dans le chapeau.`;
  }
  $('#drList').addEventListener('input', () => { store.set('drlist', $('#drList').value); drLeft(); });
  $('#drNoRep').addEventListener('change', drLeft);
  $('#drReset').addEventListener('click', () => { drDone.clear(); store.set('drdone', []); $('#drName').textContent = '?'; $('#drName').classList.remove('win'); drLeft(); });
  $('#drGo').addEventListener('click', () => {
    if (drawing) return;
    const pool = drPool(); if (!pool.length) { drLeft(); toast('Personne dans le chapeau'); return; }
    let cand = $('#drNoRep').checked ? pool.filter((n) => !drDone.has(n)) : pool;
    if (!cand.length) { drDone.clear(); cand = pool; toast('Tout le monde est passé : on recommence'); }
    const win = cand[Math.floor(Math.random() * cand.length)], el = $('#drName');
    const finish = () => {
      drawing = false; el.textContent = win; el.classList.remove('win'); void el.offsetWidth; el.classList.add('win');
      if ($('#drNoRep').checked) { drDone.add(win); store.set('drdone', [...drDone]); }
      drLeft(); const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 60);
    };
    if (reduced) { finish(); return; }
    drawing = true; el.classList.remove('win');
    let step = 0; const steps = 22;
    const roll = () => {
      el.textContent = pool[Math.floor(Math.random() * pool.length)];
      if (++step < steps) setTimeout(roll, 40 + step * step * 0.6); else finish();
    };
    roll();
  });
  drLeft();

  /* ---------- Appel express ---------- */
  let appel = store.get('appel', { p: [], log: [] });
  let appelWho = 'all';
  function appelList() {
    if (appelWho === 'sortie') { const off = new Set(so.off); return sortedKids().filter((k) => !off.has(k.id)); }
    if (appelWho !== 'all') {
      const [sid, gid] = appelWho.split('|'), set = grp.sets.find((s) => s.id === sid);
      if (set) return sortedKids().filter((k) => set.place[k.id] === gid);
    }
    return sortedKids();
  }
  function appelLabel() { const o = $('#appelWho').selectedOptions[0]; return o ? o.textContent : 'Tout le groupe'; }
  function appelOptions() {
    let o = '<option value="all">Tout le groupe</option>';
    if (kids.length) o += '<option value="sortie">Les enfants de la sortie</option>';
    grp.sets.forEach((s) => { o += `<optgroup label="${esc(s.n)}">${s.groups.map((g) => `<option value="${s.id}|${g.id}">${esc(g.e + ' ' + g.n)}</option>`).join('')}</optgroup>`; });
    $('#appelWho').innerHTML = o;
    if (![...$('#appelWho').options].some((op) => op.value === appelWho)) appelWho = 'all';
    $('#appelWho').value = appelWho;
  }
  function appelCounts() {
    const list = appelList(), pres = new Set(appel.p), n = list.length, c = list.filter((k) => pres.has(k.id)).length;
    $('#appelCount').textContent = `${c} / ${n}`;
    $('#appelState').textContent = !n ? 'personne à appeler' : c === n ? 'tout le monde est là' : `${plural(n - c, 'manquant')}`;
    $('#appelBox').classList.toggle('full', n > 0 && c === n);
    $('#appelFill').style.transform = `scaleX(${n ? c / n : 0})`;
    return { n, c, list };
  }
  function renderAppel() {
    appelOptions();
    const pres = new Set(appel.p), list = appelList();
    $('#appelGrid').innerHTML = list.length ? list.map((k, i) => `<button class="ap ${k.s === 'F' ? 'f' : 'g'}${pres.has(k.id) ? ' on' : ''}" data-id="${k.id}" aria-pressed="${pres.has(k.id)}" style="--i:${Math.min(i, 24)}"><span class="ap-av">${initial(k.n)}</span><span class="ap-n">${esc(k.n)}</span>${kidNeeds(k).includes('PAI') ? '<em class="ap-pai">PAI</em>' : ''}</button>`).join('') : `<p class="kid-empty">${kids.length ? 'Personne dans ce groupe.' : 'Commence par remplir « Mon groupe ».'}</p>`;
    $('#appelLog').innerHTML = appel.log.length ? '<h4>Derniers appels</h4>' + appel.log.slice(0, 8).map((l) => `<div class="${l.ok ? 'ok' : 'ko'}"><b>${esc(l.t)}</b><span>${l.c} / ${l.n}</span><em>${esc(l.w || '')}${l.ok ? ' · complet' : ' · manquait : ' + esc(l.miss)}</em></div>`).join('') : '';
    appelCounts();
  }
  $('#appelWho').addEventListener('change', () => { appelWho = $('#appelWho').value; appel.p = []; store.set('appel', appel); renderAppel(); });
  $('#appelGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.ap'); if (!b) return;
    const id = b.dataset.id, on = !appel.p.includes(id);
    appel.p = on ? [...appel.p, id] : appel.p.filter((x) => x !== id);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); store.set('appel', appel);
    const { n, c } = appelCounts();
    if (on && n && c === n) { const r = $('#appelBox').getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 20, 110); toast('Tout le monde est là !'); }
  });
  $('#appelValid').addEventListener('click', () => {
    const { n, c, list } = appelCounts(); if (!n) return;
    const pres = new Set(appel.p), miss = list.filter((k) => !pres.has(k.id)).map((k) => k.n);
    appel.log.unshift({ t: nowLabel(), n, c, ok: c === n, w: appelLabel(), miss: miss.slice(0, 4).join(', ') + (miss.length > 4 ? '…' : '') });
    appel.log = appel.log.slice(0, 30); appel.p = []; store.set('appel', appel); renderAppel();
    toast(c === n ? 'Appel complet enregistré' : `Appel enregistré : ${plural(n - c, 'manquant')}`);
  });
  $('#appelReset').addEventListener('click', () => { appel.p = []; store.set('appel', appel); renderAppel(); });
  R.appel = renderAppel;

  /* ---------- Tableau de service ---------- */
  let svc = store.get('svc', { days: 14 });
  if (Array.isArray(svc.team)) { const off = {}; svc.team.forEach((m) => { off[m.id] = m.off || []; }); svc = { days: svc.days || 14, off, night: {} }; store.set('svc', svc); }
  svc.off = svc.off || {}; svc.night = svc.night || {}; svc.days = svc.days || 14;
  const svcRows = () => sortedTeam().filter((m) => ROLES[m.role][2] || (svc.dir && m.role === 'dir'));
  const offOf = (id) => svc.off[id] || [], nightOf = (id) => svc.night[id] || [];
  function svcDayHead(d) { if (!sej.start) return `J${d + 1}`; const dt = addDays(parseDay(sej.start), d); return `J${d + 1}<small>${dt.toLocaleDateString('fr-FR', { weekday: 'narrow' })} ${dt.getDate()}</small>`; }
  function svcPresent(d) { return svcRows().filter((m) => !offOf(m.id).includes(d)).length; }
  function svcChecks() {
    const ch = [], N = svc.days, rows = svcRows(), need = neededAnims();
    if (!rows.length) return [['info', 'Ajoute ton équipe dans « Mon équipe » : chaque personne d\'animation aura sa ligne.']];
    rows.forEach((m) => { for (let s = 0; s + 7 <= N; s++) if (!offOf(m.id).some((d) => d >= s && d < s + 7)) { ch.push(['bad', `<b>${esc(firstName(m.n))}</b> n'a pas de repos entre J${s + 1} et J${s + 7} : il faut 24 h consécutives par période de 7 jours.`]); break; } });
    if (need) {
      const low = Array.from({ length: N }, (_, d) => d).filter((d) => svcPresent(d) < need);
      if (low.length) ch.push(['bad', `Taux non tenu ${low.length > 1 ? 'les jours' : 'le jour'} ${low.map((d) => 'J' + (d + 1)).join(', ')} : il faut au moins ${need} personnes d'animation pour ${plural(kids.length, 'enfant')}.`]);
    } else ch.push(['info', 'Remplis « Mon groupe » pour vérifier le taux d\'encadrement chaque jour.']);
    const anyNight = rows.some((m) => nightOf(m.id).length);
    if (anyNight) {
      const noN = Array.from({ length: N }, (_, d) => d).filter((d) => !rows.some((m) => nightOf(m.id).includes(d)));
      if (noN.length) ch.push(['info', `Personne n'est de garde la nuit ${noN.length > 1 ? 'des jours' : 'du jour'} ${noN.slice(0, 8).map((d) => 'J' + (d + 1)).join(', ')}${noN.length > 8 ? '…' : ''}.`]);
      rows.forEach((m) => { const n = nightOf(m.id); if (n.some((d) => offOf(m.id).includes(d + 1) === false && n.includes(d + 1) && n.includes(d + 2))) ch.push(['info', `<b>${esc(firstName(m.n))}</b> enchaîne trois nuits de garde : pense à alterner.`]); });
    }
    if (N < 7) ch.push(['info', 'Séjour de moins de 7 jours : le repos hebdomadaire s\'organise avec l\'organisateur, en plus du repos quotidien.']);
    if (!ch.some((c) => c[0] === 'bad')) ch.unshift(['good', 'Chacun a son repos et le taux d\'encadrement est tenu tous les jours.']);
    return ch;
  }
  function renderSvc() {
    if (!svc.custom && sejDays() >= 3) svc.days = clamp(sejDays(), 3, 28);
    const N = svc.days, need = neededAnims(), rows = svcRows();
    $('#svcDays').value = N; $('#svcDir').checked = !!svc.dir;
    const head = `<thead><tr><th scope="col">Équipe</th>${Array.from({ length: N }, (_, d) => `<th scope="col">${svcDayHead(d)}</th>`).join('')}<th scope="col" class="svc-tot">Repos</th></tr></thead>`;
    const body = rows.length ? rows.map((m) => `<tr><th scope="row" style="--c:${ROLES[m.role][1]}"><span>${esc(firstName(m.n))}</span><small>${esc(ROLES[m.role][0])}</small></th>${Array.from({ length: N }, (_, d) => {
      const st = offOf(m.id).includes(d) ? 'off' : nightOf(m.id).includes(d) ? 'night' : '';
      return `<td><button class="svc-c ${st}" data-m="${m.id}" data-d="${d}" aria-label="${esc(m.n)}, jour ${d + 1} : ${st === 'off' ? 'repos' : st === 'night' ? 'garde de nuit' : 'travail'}">${st === 'off' ? 'R' : st === 'night' ? 'N' : ''}</button></td>`;
    }).join('')}<td class="svc-tot">${offOf(m.id).filter((d) => d < N).length}</td></tr>`).join('') : `<tr><td class="kid-empty" colspan="${N + 2}">Ton équipe est vide : <button class="link-btn" data-go="equipe">ajoute-la dans « Mon équipe »</button>.</td></tr>`;
    const foot = rows.length ? `<tfoot><tr><th scope="row">Présents${need ? `<small>min. ${need}</small>` : ''}</th>${Array.from({ length: N }, (_, d) => { const w = svcPresent(d); return `<td class="${need && w < need ? 'low' : ''}">${w}</td>`; }).join('')}<td class="svc-tot"></td></tr></tfoot>` : '';
    $('#svcTable').innerHTML = head + `<tbody>${body}</tbody>` + foot;
    $('#svcChecks').innerHTML = checksHtml(svcChecks());
  }
  const saveSvc = () => { store.set('svc', svc); renderSvc(); };
  $('#svcDays').addEventListener('change', () => { svc.days = clamp(Math.round(+$('#svcDays').value || 14), 3, 28); svc.custom = true; saveSvc(); });
  $('#svcDir').addEventListener('change', () => { svc.dir = $('#svcDir').checked; saveSvc(); });
  $('#svcTable').addEventListener('click', (e) => {
    const c = e.target.closest('.svc-c'); if (!c) return;
    const id = c.dataset.m, d = +c.dataset.d, off = offOf(id), night = nightOf(id);
    if (off.includes(d)) { svc.off[id] = off.filter((x) => x !== d); svc.night[id] = [...night, d]; }
    else if (night.includes(d)) svc.night[id] = night.filter((x) => x !== d);
    else svc.off[id] = [...off, d].sort((a, b) => a - b);
    saveSvc();
    const again = $(`.svc-c[data-m="${id}"][data-d="${d}"]`); if (again) { again.classList.add('pop'); again.focus(); }
  });
  $('#svcAuto').addEventListener('click', () => {
    const rows = svcRows(), n = rows.length; if (!n) { toast('Ajoute d\'abord ton équipe'); return; }
    const N = svc.days;
    rows.forEach((m, i) => {
      let d = Math.min(1 + Math.floor((i * 5) / n), N - 1);
      const off = [d]; while (d + 7 <= N - 1) { d += 7; off.push(d); }
      svc.off[m.id] = off; svc.night[m.id] = nightOf(m.id).filter((x) => !off.includes(x));
    });
    saveSvc(); toast('Repos proposés : ajuste-les avec ton équipe');
  });
  $('#svcClear').addEventListener('click', () => { if (confirm('Effacer tous les repos et les gardes de nuit ?')) { svc.off = {}; svc.night = {}; saveSvc(); } });
  $('#svcPrint').addEventListener('click', () => {
    const rows = svcRows(), N = svc.days; if (!rows.length) { toast('Ton équipe est vide'); return; }
    printPage('Tableau de service', `<h1>Tableau de service</h1><p class="muted">${esc(sej.name || 'Séjour')} · R = repos, N = garde de nuit</p><table><tr><th>Équipe</th>${Array.from({ length: N }, (_, d) => `<th>${svcDayHead(d).replace(/<small>/, ' ').replace(/<\/small>/, '')}</th>`).join('')}</tr>${rows.map((m) => `<tr><td><b>${esc(m.n)}</b></td>${Array.from({ length: N }, (_, d) => `<td style="text-align:center">${offOf(m.id).includes(d) ? '<b>R</b>' : nightOf(m.id).includes(d) ? 'N' : ''}</td>`).join('')}</tr>`).join('')}<tr><th>Présents</th>${Array.from({ length: N }, (_, d) => `<th>${svcPresent(d)}</th>`).join('')}</tr></table>`);
  });
  R.service = renderSvc;

  /* ---------- Services des enfants ---------- */
  let sv = store.get('services', { tasks: D.tasks.slice(0, 5), custom: [], who: 'tables', tables: 6, days: 7, off: 0 });
  sv.custom = sv.custom || [];
  function svPerformers() {
    if (sv.who === 'tables') return Array.from({ length: sv.tables }, (_, i) => ({ n: `Table ${i + 1}`, c: D.groupColors[i % D.groupColors.length] }));
    if (sv.who === 'equipes' && teams) return teams.map((t, i) => ({ n: TEAMS[i][0], c: TEAMS[i][1] }));
    const set = grp.sets.find((s) => s.id === sv.who);
    if (set && set.groups.length) return set.groups.map((g) => ({ n: `${g.e} ${g.n}`, c: g.col }));
    return Array.from({ length: sv.tables }, (_, i) => ({ n: `Table ${i + 1}`, c: D.groupColors[i % D.groupColors.length] }));
  }
  function svDay(d) { if (!sej.start) return `J${d + 1}`; return `J${d + 1}<small>${esc(shortDate(addDays(parseDay(sej.start), d)))}</small>`; }
  function renderSv() {
    const all = [...D.tasks, ...sv.custom];
    $('#svTasks').innerHTML = all.map((t) => `<button type="button" data-t="${esc(t)}" class="${sv.tasks.includes(t) ? 'on' : ''}">${esc(t)}</button>`).join('');
    let o = '<option value="tables">Des tables numérotées</option>';
    if (teams) o += '<option value="equipes">Les équipes de jeu</option>';
    grp.sets.forEach((s) => { o += `<option value="${s.id}">${esc(s.n)}</option>`; });
    $('#svWho').innerHTML = o;
    if (![...$('#svWho').options].some((x) => x.value === sv.who)) sv.who = 'tables';
    $('#svWho').value = sv.who; $('#svTablesBox').hidden = sv.who !== 'tables';
    $('#svTables').value = sv.tables; $('#svTablesOut').textContent = sv.tables; setRangeFill($('#svTables')); $('#svDays').value = sv.days;
    const P = svPerformers(), T = all.filter((t) => sv.tasks.includes(t));
    if (!T.length) { $('#svTable').innerHTML = '<tr><td class="kid-empty">Choisis au moins une tâche.</td></tr>'; return; }
    $('#svTable').innerHTML = `<thead><tr><th>Tâche</th>${Array.from({ length: sv.days }, (_, d) => `<th>${svDay(d)}</th>`).join('')}</tr></thead><tbody>${T.map((t, ti) => `<tr><th>${esc(t)}</th>${Array.from({ length: sv.days }, (_, d) => { const p = P[(ti + d + sv.off) % P.length]; return `<td><span class="sv-chip" style="--c:${p.c}">${esc(p.n)}</span></td>`; }).join('')}</tr>`).join('')}</tbody>`;
  }
  const saveSv = () => { store.set('services', sv); renderSv(); };
  $('#svTasks').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; const t = b.dataset.t; sv.tasks = sv.tasks.includes(t) ? sv.tasks.filter((x) => x !== t) : [...sv.tasks, t]; saveSv(); });
  $('#svTaskAdd').addEventListener('click', () => { const t = $('#svTaskNew').value.trim(); if (!t) return; if (![...D.tasks, ...sv.custom].includes(t)) sv.custom.push(t.slice(0, 40)); if (!sv.tasks.includes(t)) sv.tasks.push(t); $('#svTaskNew').value = ''; saveSv(); });
  $('#svTaskNew').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#svTaskAdd').click(); } });
  $('#svWho').addEventListener('change', () => { sv.who = $('#svWho').value; saveSv(); });
  $('#svTables').addEventListener('input', () => { sv.tables = +$('#svTables').value; saveSv(); });
  $('#svDays').addEventListener('change', () => { sv.days = clamp(Math.round(+$('#svDays').value || 7), 1, 28); saveSv(); });
  $('#svShuffle').addEventListener('click', () => { sv.off = (sv.off + 1) % 50; saveSv(); });
  $('#svPrint').addEventListener('click', () => {
    const P = svPerformers(), T = [...D.tasks, ...sv.custom].filter((t) => sv.tasks.includes(t));
    if (!T.length) { toast('Choisis au moins une tâche'); return; }
    printPage('Services des enfants', `<h1>Les services</h1><table><tr><th>Tâche</th>${Array.from({ length: sv.days }, (_, d) => `<th>${svDay(d).replace(/<small>/, ' ').replace(/<\/small>/, '')}</th>`).join('')}</tr>${T.map((t, ti) => `<tr><th>${esc(t)}</th>${Array.from({ length: sv.days }, (_, d) => `<td>${esc(P[(ti + d + sv.off) % P.length].n)}</td>`).join('')}</tr>`).join('')}</table>`);
  });
  R.services = renderSv;

  /* ---------- Groupes d'activité ---------- */
  let grp = store.get('groupes', { sets: [], cur: null });
  grp.sets = grp.sets || [];
  let grpKid = null;
  const grpPanel = $('[data-panel="groupes"]');
  const curSet = () => grp.sets.find((s) => s.id === grp.cur) || grp.sets[0] || null;
  function makeSet(themeId) {
    const th = D.groupThemes.find((t) => t.id === themeId) || D.groupThemes[D.groupThemes.length - 1];
    return { id: uid(), n: th.n, theme: th.id, groups: th.groups.map(([n, e, max], i) => ({ id: uid(), n, e, max, ref: [], col: D.groupColors[i % D.groupColors.length] })), place: {} };
  }
  const saveGrp = () => { store.set('groupes', grp); renderGrp(); };
  const grpKids = (set, g) => sortedKids().filter((k) => set.place[k.id] === g.id);
  function grpChecks(set) {
    const ch = [], free = sortedKids().filter((k) => !set.groups.some((g) => g.id === set.place[k.id]));
    if (!kids.length) return [['info', 'Ton groupe est vide : remplis d\'abord « Mon groupe ».']];
    if (!set.groups.length) return [['info', 'Ajoute des groupes à cette répartition.']];
    if (free.length) ch.push(['info', `${plural(free.length, 'enfant')} sans groupe.`]);
    set.groups.forEach((g) => {
      const n = grpKids(set, g).length;
      if (g.max && n > g.max) ch.push(['bad', `<b>${esc(g.n)}</b> : ${n} enfants pour ${g.max} places.`]);
      if (n && !g.ref.length) ch.push(['bad', `<b>${esc(g.n)}</b> n'a pas d'encadrant référent.`]);
    });
    if (!ch.some((c) => c[0] === 'bad') && !free.length) ch.unshift(['good', 'Chaque enfant a son groupe, et chaque groupe a son référent.']);
    return ch;
  }
  function renderGrp() {
    const set = curSet(); grp.cur = set ? set.id : null;
    $('#grpTabs').innerHTML = grp.sets.map((s) => { const th = D.groupThemes.find((t) => t.id === s.theme) || {}; return `<button class="${s.id === grp.cur ? 'on' : ''}" data-set="${s.id}">${th.e || '✨'} ${esc(s.n)}</button>`; }).join('');
    const sugg = D.groupThemes.find((t) => t.id === sej.theme);
    $('#grpThemes').innerHTML = D.groupThemes.map((t) => `<button class="grp-theme${sugg && sugg.id === t.id ? ' sugg' : ''}" data-gtheme="${t.id}"><span class="gt-e">${t.e}</span><b>${esc(t.n)}</b><small>${t.groups.length ? t.groups.map((g) => esc(g[0])).join(' · ') : 'Tu crées tes propres groupes'}</small></button>`).join('');
    if (!set) {
      $('#grpMain').innerHTML = `<div class="rp-empty"><b>Compose tes premiers groupes</b><span>Skieurs et snowboarders, surfeurs, cavaliers, groupes de vie, cars… Choisis un thème pour démarrer.</span>${sugg ? `<button class="kbtn kbtn-primary kbtn-sm" data-gtheme="${sugg.id}"><span>${sugg.e} ${esc(sugg.n)}</span></button>` : ''}</div>`;
      return;
    }
    const free = sortedKids().filter((k) => !set.groups.some((g) => g.id === set.place[k.id]));
    const chip = (k) => `<span class="kchip ${k.s === 'F' ? 'f' : 'g'}${grpKid === k.id ? ' sel' : ''}" draggable="true" tabindex="0" data-kid="${k.id}" title="${k.s === 'F' ? 'Fille' : 'Garçon'}, ${k.a} ans">${esc(k.n)}<small>${k.a}</small></span>`;
    const teamOpts = (g) => `<option value="">+ Référent</option>${sortedTeam().filter((m) => !g.ref.includes(m.id)).map((m) => `<option value="${m.id}">${esc(m.n)}</option>`).join('')}`;
    $('#grpMain').innerHTML = `
      <div class="grp-head"><input class="rp-title" id="grpTitle" value="${esc(set.n)}" maxlength="40" aria-label="Nom de la répartition">
        <div class="rp-tools"><button data-gact="add">+ Groupe</button><button data-gact="equi">Répartir en équilibrant</button><button data-gact="age">Répartir par âge</button><button data-gact="clear">Vider</button><button data-gact="print">Imprimer les fiches</button><button data-gact="burger">Envoyer au Burger Quiz</button><button class="danger" data-gact="del">Supprimer</button></div></div>
      <div class="rp-pool-head"><span class="al-lab">Enfants sans groupe</span><span class="rp-pool-n">${free.length} / ${kids.length}</span></div>
      <div class="room-pool${grpKid ? ' sel-target' : ''}" id="grpPool">${free.map(chip).join('')}</div>
      <div class="grp-cols">${set.groups.map((g) => {
        const ks = grpKids(set, g), over = g.max && ks.length > g.max;
        return `<div class="grp-card${over ? ' over' : ''}${grpKid ? ' sel-target' : ''}" data-g="${g.id}" style="--c:${g.col}">
          <header><span class="grp-e">${g.e}</span><input class="grp-name" data-gname="${g.id}" value="${esc(g.n)}" maxlength="30" aria-label="Nom du groupe"><button class="room-del" data-gdel="${g.id}" aria-label="Supprimer le groupe">×</button></header>
          <div class="grp-meta"><span class="grp-n${over ? ' ko' : ''}">${ks.length}${g.max ? ' / ' + g.max : ''}</span><label>max <input type="number" min="0" max="99" value="${g.max || ''}" data-gmax="${g.id}" aria-label="Effectif maximum"></label></div>
          <div class="grp-refs">${g.ref.map((id) => memberById(id)).filter(Boolean).map((m) => `<span class="grp-ref" style="--rc:${ROLES[m.role][1]}">${esc(firstName(m.n))}${telDigits(m.tel) ? ` <a href="${telHref(m.tel)}" aria-label="Appeler ${esc(m.n)}">${icon('phone')}</a>` : ''}<button data-unref="${g.id}|${m.id}" aria-label="Retirer ${esc(m.n)}">×</button></span>`).join('')}${team.length ? `<select data-ref="${g.id}" aria-label="Ajouter un référent">${teamOpts(g)}</select>` : '<button class="link-btn" data-go="equipe">Ajouter l\'équipe</button>'}</div>
          <div class="grp-drop">${ks.map(chip).join('')}</div>
        </div>`;
      }).join('')}</div>
      <ul class="sej-checks">${checksHtml(grpChecks(set))}</ul>`;
  }
  function grpPlace(kidId, gid) { const set = curSet(); if (!set || !kidById(kidId)) return; if (gid) set.place[kidId] = gid; else delete set.place[kidId]; grpKid = null; saveGrp(); }
  function grpAuto(mode) {
    const set = curSet(); if (!set || !set.groups.length) { toast('Ajoute d\'abord des groupes'); return; }
    if (!kids.length) { toast('Remplis d\'abord « Mon groupe »'); return; }
    set.place = {};
    const cnt = Object.fromEntries(set.groups.map((g) => [g.id, { n: 0, F: 0, G: 0, a: 0 }]));
    const room = (g) => !g.max || cnt[g.id].n < g.max;
    let left = 0;
    if (mode === 'age') {
      const list = kids.slice().sort((a, b) => a.a - b.a || a.n.localeCompare(b.n, 'fr'));
      const per = Math.ceil(list.length / set.groups.length);
      let gi = 0;
      list.forEach((k) => {
        while (gi < set.groups.length && (!room(set.groups[gi]) || cnt[set.groups[gi].id].n >= per)) gi++;
        const g = set.groups[gi] || set.groups.find(room);
        if (!g) { left++; return; }
        set.place[k.id] = g.id; cnt[g.id].n++;
      });
    } else {
      ['F', 'G'].flatMap((s) => shuffle(kids.filter((k) => k.s === s)).sort((a, b) => b.a - a.a)).forEach((k) => {
        const c = set.groups.filter(room).sort((a, b) => cnt[a.id].n / (a.max || 99) - cnt[b.id].n / (b.max || 99) || cnt[a.id][k.s] - cnt[b.id][k.s] || cnt[a.id].a - cnt[b.id].a);
        if (!c.length) { left++; return; }
        const g = c[0]; set.place[k.id] = g.id; cnt[g.id].n++; cnt[g.id][k.s]++; cnt[g.id].a += k.a;
      });
    }
    saveGrp();
    toast(left ? `${plural(left, 'enfant')} sans place : augmente les effectifs ou ajoute un groupe` : 'Groupes formés. Ajuste selon les niveaux !');
  }
  /* Le Burger Quiz (même site) lit cette clé pour former ses équipes : prénoms seuls, valable 24 heures. Format : README */
  function grpBurger() {
    const set = curSet(), l = set ? set.groups.map((g) => [g, grpKids(set, g)]).filter(([, k]) => k.length) : [];
    if (!l.length) { toast('Mets d\'abord des enfants dans les groupes'); return; }
    if (!confirm('Copier les noms des groupes et les prénoms sur cet appareil pour le Burger Quiz ? Ils n\'y seront pas protégés par ton code. Âges et prénoms seulement, rien sur la santé.')) return;
    localStorage.setItem('anigame:partage:groupes', JSON.stringify({ v: 1, le: new Date().toISOString(), ensemble: set.n, groupes: l.map(([g, k]) => ({ nom: g.n, emoji: g.e, age: [Math.min(...k.map((x) => x.a)), Math.max(...k.map((x) => x.a))], prenoms: k.map((x) => firstName(x.n)) })) }));
    toast('Groupes prêts pour le Burger Quiz, sur cet appareil');
  }
  { const v = localStorage.getItem('anigame:partage:groupes'); try { if (v && Date.now() - Date.parse(JSON.parse(v).le) > 864e5) localStorage.removeItem('anigame:partage:groupes'); } catch (e) { localStorage.removeItem('anigame:partage:groupes'); } }
  function grpPrint() {
    const set = curSet(); if (!set) return;
    const useful = nums.filter((x) => telDigits(x.t)).slice(0, 4);
    const html = set.groups.map((g) => {
      const ks = grpKids(set, g), refs = g.ref.map(memberById).filter(Boolean);
      return `<section class="sign" style="text-align:left"><h1>${g.e} ${esc(g.n)}</h1><p class="muted">${esc(set.n)} · ${plural(ks.length, 'enfant')}</p>
        <h2>Référent${refs.length > 1 ? 's' : ''}</h2><p>${refs.map((m) => `<b>${esc(m.n)}</b> ${esc(telFmt(m.tel))}`).join('<br>') || '—'}</p>
        <h2>Enfants</h2><table><tr><th>Prénom</th><th>Âge</th><th>À savoir</th><th>Présent</th></tr>${ks.map((k) => `<tr><td><b>${esc(k.n)}</b></td><td>${k.a}</td><td>${esc(kidNeeds(k).join(', '))}</td><td>☐</td></tr>`).join('')}</table>
        <p class="muted" style="margin-top:14px">Urgences : 15 · 18 · 17 · 112${useful.map((x) => ` · ${esc(x.l)} ${esc(telFmt(x.t))}`).join('')}</p></section>`;
    }).join('');
    printPage(`Fiches de groupe · ${set.n}`, html);
  }
  $('#grpNewBtn').addEventListener('click', () => { $('#grpNew').hidden = !$('#grpNew').hidden; renderGrp(); });
  $('#grpNewCancel').addEventListener('click', () => { $('#grpNew').hidden = true; });
  grpPanel.addEventListener('click', (e) => {
    const th = e.target.closest('[data-gtheme]');
    if (th) { const s = makeSet(th.dataset.gtheme); grp.sets.push(s); grp.cur = s.id; $('#grpNew').hidden = true; saveGrp(); toast(`Répartition « ${s.n} » créée`); return; }
    const tab = e.target.closest('[data-set]');
    if (tab) { grp.cur = tab.dataset.set; grpKid = null; saveGrp(); return; }
    const set = curSet(); if (!set) return;
    const act = e.target.closest('[data-gact]');
    if (act) {
      const a = act.dataset.gact;
      if (a === 'add') { set.groups.push({ id: uid(), n: `Groupe ${set.groups.length + 1}`, e: '✨', max: 10, ref: [], col: D.groupColors[set.groups.length % D.groupColors.length] }); saveGrp(); }
      if (a === 'equi' || a === 'age') grpAuto(a);
      if (a === 'clear') { set.place = {}; saveGrp(); }
      if (a === 'print') grpPrint();
      if (a === 'burger') grpBurger();
      if (a === 'del' && confirm(`Supprimer la répartition « ${set.n} » ?`)) { grp.sets = grp.sets.filter((s) => s !== set); grp.cur = null; saveGrp(); }
      return;
    }
    const gdel = e.target.closest('[data-gdel]');
    if (gdel) { set.groups = set.groups.filter((g) => g.id !== gdel.dataset.gdel); Object.keys(set.place).forEach((k) => { if (set.place[k] === gdel.dataset.gdel) delete set.place[k]; }); saveGrp(); return; }
    const unref = e.target.closest('[data-unref]');
    if (unref) { const [gid, mid] = unref.dataset.unref.split('|'); const g = set.groups.find((x) => x.id === gid); g.ref = g.ref.filter((x) => x !== mid); saveGrp(); return; }
    if (e.target.closest('select, input, a')) return;
    const chip = e.target.closest('.kchip'), zone = e.target.closest('.grp-card, #grpPool');
    if (chip && (!grpKid || grpKid === chip.dataset.kid || zone === $(`.kchip[data-kid="${grpKid}"]`, grpPanel)?.closest('.grp-card, #grpPool'))) { grpKid = grpKid === chip.dataset.kid ? null : chip.dataset.kid; renderGrp(); return; }
    if (zone && grpKid) grpPlace(grpKid, zone.dataset.g || null);
  });
  grpPanel.addEventListener('change', (e) => {
    const set = curSet(); if (!set) return;
    if (e.target.id === 'grpTitle') { set.n = e.target.value.trim().slice(0, 40) || set.n; saveGrp(); }
    const gn = e.target.dataset.gname, gm = e.target.dataset.gmax, rf = e.target.dataset.ref;
    if (gn) { const g = set.groups.find((x) => x.id === gn); g.n = e.target.value.trim().slice(0, 30) || g.n; saveGrp(); }
    if (gm) { const g = set.groups.find((x) => x.id === gm); g.max = clamp(Math.round(+e.target.value || 0), 0, 99); saveGrp(); }
    if (rf && e.target.value) { const g = set.groups.find((x) => x.id === rf); g.ref.push(e.target.value); saveGrp(); }
  });
  grpPanel.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('kchip')) { e.preventDefault(); e.target.click(); } });
  grpPanel.addEventListener('dragstart', (e) => { const c = e.target.closest('.kchip'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.kid); e.dataTransfer.effectAllowed = 'move'; requestAnimationFrame(() => c.classList.add('dragging')); });
  grpPanel.addEventListener('dragend', (e) => { const c = e.target.closest('.kchip'); if (c) c.classList.remove('dragging'); $$('.drop-over', grpPanel).forEach((x) => x.classList.remove('drop-over')); });
  grpPanel.addEventListener('dragover', (e) => { const z = e.target.closest('.grp-card, #grpPool'); if (!z) return; e.preventDefault(); z.classList.add('drop-over'); });
  grpPanel.addEventListener('dragleave', (e) => { const z = e.target.closest('.grp-card, #grpPool'); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drop-over'); });
  grpPanel.addEventListener('drop', (e) => { const z = e.target.closest('.grp-card, #grpPool'); if (!z) return; e.preventDefault(); grpPlace(e.dataTransfer.getData('text/plain'), z.dataset.g || null); });
  R.groupes = renderGrp;

  /* ---------- Infirmerie ---------- */
  let trs = store.get('trait', []), trLog = store.get('traitlog', {}), soins = store.get('soins', []);
  const trWhen = new Set(['Matin']);
  let trDayIso = isoDay(today0()), trBy = store.get('trby', '');
  const kidOpts = () => sortedKids().map((k) => `<option value="${k.id}">${esc(k.n)}${kidNeeds(k).includes('PAI') ? ' (PAI)' : ''}</option>`).join('') || '<option value="">Groupe vide</option>';
  const trActive = (t, iso) => (!t.from || t.from <= iso) && (!t.to || t.to >= iso);
  function trDue(iso = isoDay(today0())) {
    let total = 0, done = 0;
    trs.forEach((t) => { if (!kidById(t.k) || !trActive(t, iso)) return; t.when.forEach((w) => { total++; if (trLog[`${iso}|${t.id}|${w}`]) done++; }); });
    return { total, done };
  }
  function renderInf() {
    const kSel = $('#trKid').value, sSel = $('#sgKid').value;
    $('#trKid').innerHTML = kidOpts(); $('#sgKid').innerHTML = kidOpts();
    if (kidById(kSel)) $('#trKid').value = kSel; if (kidById(sSel)) $('#sgKid').value = sSel;
    $('#trWhen').innerHTML = D.moments.map((m) => `<button type="button" data-w="${m}" class="${trWhen.has(m) ? 'on' : ''}">${m}</button>`).join('');
    if (!$('#trFrom').value) $('#trFrom').value = isoDay(today0());
    $('#trDay').value = trDayIso;
    const day = parseDay(trDayIso), list = trs.filter((t) => kidById(t.k) && trActive(t, trDayIso));
    const { total, done } = trDue(trDayIso);
    $('#trToday').innerHTML = `<div class="tr-head"><b>${esc(day.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}</b>${sejJ(day) > 0 && sejJ(day) <= (sejDays() || 999) ? `<span>J${sejJ(day)}</span>` : ''}<span class="tr-prog ${total && done === total ? 'ok' : ''}">${done} / ${total} prises</span><label>Donné par <input type="text" id="trBy" value="${esc(trBy)}" maxlength="20" placeholder="Initiales"></label></div>` +
      (list.length ? D.moments.map((w) => {
        const rows = list.filter((t) => t.when.includes(w)); if (!rows.length) return '';
        return `<div class="tr-moment"><h5>${w}</h5>${rows.map((t) => { const key = `${trDayIso}|${t.id}|${w}`, lg = trLog[key], k = kidById(t.k);
          return `<label class="tr-row${lg ? ' done' : ''}"><input type="checkbox" data-log="${key}"${lg ? ' checked' : ''}><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span class="tr-txt"><b>${esc(k.n)}</b> ${esc(t.med)}${t.dose ? ' · ' + esc(t.dose) : ''}${t.note ? `<small>${esc(t.note)}</small>` : ''}</span>${t.ord ? '' : '<em class="tr-warn">ordonnance ?</em>'}<span class="tr-by">${lg ? `${esc(lg.by || '')} ${esc(lg.t)}` : ''}</span></label>`; }).join('')}</div>`;
      }).join('') : '<p class="kid-empty">Aucun traitement à donner ce jour-là.</p>');
    $('#trList').innerHTML = trs.filter((t) => kidById(t.k)).length ? trs.filter((t) => kidById(t.k)).map((t) => `<div class="tr-item${trActive(t, isoDay(today0())) ? '' : ' past'}"><b>${esc(kidById(t.k).n)}</b><span>${esc(t.med)}${t.dose ? ' · ' + esc(t.dose) : ''} · ${t.when.join(', ')}</span><small>${t.from ? 'du ' + esc(t.from.split('-').reverse().join('/')) : ''} ${t.to ? 'au ' + esc(t.to.split('-').reverse().join('/')) : ''}</small><button class="tr-ord${t.ord ? ' on' : ''}" data-ord="${t.id}">${t.ord ? 'Ordonnance ✓' : 'Ordonnance ?'}</button><button class="num-del" data-trdel="${t.id}" aria-label="Supprimer le traitement">×</button></div>`).join('') : '<p class="kid-empty">Aucun traitement enregistré.</p>';
    // registre
    $('#sgMotifs').innerHTML = D.motifs.map((m) => `<button type="button" data-m="${esc(m)}">${esc(m)}</button>`).join('');
    if (!$('#sgNext').options.length) $('#sgNext').innerHTML = D.suites.map((s) => `<option>${esc(s)}</option>`).join('');
    if (!$('#sgDate').value) { $('#sgDate').value = isoDay(today0()); $('#sgTime').value = hhmm(); }
    if (!$('#sgBy').value) $('#sgBy').value = trBy;
    const q = norm($('#sgSearch').value.trim());
    const reg = soins.slice().sort((a, b) => (b.d + b.h).localeCompare(a.d + a.h)).filter((s) => !q || norm(`${s.kn} ${s.why} ${s.care} ${s.by}`).includes(q));
    $('#sgList').innerHTML = reg.length ? reg.map((s) => `<div class="sg-item${/15|Urgences|Médecin/.test(s.next) ? ' hot' : ''}"><div class="sg-when"><b>${esc(s.d.split('-').reverse().slice(0, 2).join('/'))}</b><span>${esc(s.h)}</span></div><div class="sg-body"><b>${esc(s.kn)}</b> · ${esc(s.why)}<small>${esc(s.care)}${s.by ? ' · par ' + esc(s.by) : ''}</small></div><span class="sg-next">${esc(s.next)}</span><button class="num-del" data-sgdel="${s.id}" aria-label="Supprimer">×</button></div>`).join('') : '<p class="kid-empty">Le registre est vide.</p>';
  }
  $('#infTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-inf]'); if (!b) return; $$('#infTabs button').forEach((x) => x.classList.toggle('on', x === b)); $$('.inf-pane').forEach((p) => { p.hidden = p.dataset.inf !== b.dataset.inf; }); });
  $('#trWhen').addEventListener('click', (e) => { const b = e.target.closest('[data-w]'); if (!b) return; trWhen.has(b.dataset.w) ? trWhen.delete(b.dataset.w) : trWhen.add(b.dataset.w); b.classList.toggle('on'); });
  $('#trAdd').addEventListener('click', () => {
    const k = kidById($('#trKid').value), med = $('#trMed').value.trim();
    if (!k) { toast('Remplis d\'abord « Mon groupe »'); return; }
    if (!med) { $('#trMed').focus(); toast('Indique le médicament'); return; }
    if (!trWhen.size) { toast('Choisis au moins un moment'); return; }
    trs.push({ id: uid(), k: k.id, med: med.slice(0, 60), dose: $('#trDose').value.trim(), when: D.moments.filter((m) => trWhen.has(m)), from: $('#trFrom').value, to: $('#trTo').value, ord: $('#trOrd').checked, note: $('#trNote').value.trim() });
    store.set('trait', trs); ['#trMed', '#trDose', '#trNote', '#trTo'].forEach((s) => { $(s).value = ''; }); $('#trOrd').checked = false;
    renderInf(); toast(`Traitement ajouté pour ${k.n}`);
  });
  $('#trToday').addEventListener('change', (e) => {
    if (e.target.id === 'trBy') { trBy = e.target.value.trim(); store.set('trby', trBy); return; }
    const key = e.target.dataset.log; if (!key) return;
    if (e.target.checked) trLog[key] = { by: trBy, t: hhmm() }; else delete trLog[key];
    store.set('traitlog', trLog); renderInf();
    const { total, done } = trDue(trDayIso); if (total && done === total) toast('Toutes les prises du jour sont faites');
  });
  $('#trList').addEventListener('click', (e) => {
    const o = e.target.closest('[data-ord]'), d = e.target.closest('[data-trdel]');
    if (o) { const t = trs.find((x) => x.id === o.dataset.ord); t.ord = !t.ord; store.set('trait', trs); renderInf(); }
    if (d && confirm('Supprimer ce traitement ?')) { trs = trs.filter((x) => x.id !== d.dataset.trdel); store.set('trait', trs); renderInf(); }
  });
  $('#trDay').addEventListener('change', () => { if ($('#trDay').value) { trDayIso = $('#trDay').value; renderInf(); } });
  $('#trPrev').addEventListener('click', () => { trDayIso = isoDay(addDays(parseDay(trDayIso), -1)); renderInf(); });
  $('#trNext').addEventListener('click', () => { trDayIso = isoDay(addDays(parseDay(trDayIso), 1)); renderInf(); });
  $('#sgMotifs').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { $('#sgWhy').value = b.dataset.m; $('#sgCare').focus(); } });
  $('#sgAdd').addEventListener('click', () => {
    const k = kidById($('#sgKid').value), why = $('#sgWhy').value.trim();
    if (!k) { toast('Remplis d\'abord « Mon groupe »'); return; }
    if (!why) { $('#sgWhy').focus(); toast('Indique le motif'); return; }
    soins.push({ id: uid(), k: k.id, kn: k.n, d: $('#sgDate').value || isoDay(today0()), h: $('#sgTime').value || hhmm(), why: why.slice(0, 80), care: $('#sgCare').value.trim(), by: $('#sgBy').value.trim(), next: $('#sgNext').value });
    store.set('soins', soins); $('#sgWhy').value = ''; $('#sgCare').value = ''; $('#sgTime').value = hhmm(); renderInf(); toast('Soin noté au registre');
    if (/15|Urgences/.test($('#sgNext').value)) toast('Pense à prévenir la famille, l\'organisateur et, si c\'est grave, le SDJES');
  });
  $('#sgSearch').addEventListener('input', renderInf);
  $('#sgList').addEventListener('click', (e) => { const d = e.target.closest('[data-sgdel]'); if (d && confirm('Supprimer cette ligne du registre ?')) { soins = soins.filter((x) => x.id !== d.dataset.sgdel); store.set('soins', soins); renderInf(); } });
  const sgRows = () => soins.slice().sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h));
  $('#sgCsv').addEventListener('click', () => { if (!soins.length) { toast('Le registre est vide'); return; } download('registre-des-soins.csv', csv([['Date', 'Heure', 'Enfant', 'Motif', 'Soin', 'Par', 'Suite'], ...sgRows().map((s) => [s.d.split('-').reverse().join('/'), s.h, s.kn, s.why, s.care, s.by, s.next])]), 'text/csv;charset=utf-8'); toast('Registre exporté'); });
  $('#sgPrint').addEventListener('click', () => { if (!soins.length) { toast('Le registre est vide'); return; } printPage('Registre des soins', `<h1>Registre des soins</h1><p class="muted">${esc(sej.name || 'Séjour')}</p><table><tr><th>Date</th><th>Heure</th><th>Enfant</th><th>Motif</th><th>Soin apporté</th><th>Par</th><th>Suite</th></tr>${sgRows().map((s) => `<tr><td>${esc(s.d.split('-').reverse().join('/'))}</td><td>${esc(s.h)}</td><td><b>${esc(s.kn)}</b></td><td>${esc(s.why)}</td><td>${esc(s.care)}</td><td>${esc(s.by)}</td><td>${esc(s.next)}</td></tr>`).join('')}</table>`); });
  R.infirmerie = renderInf;

  /* ---------- Cahier de bord ---------- */
  let logs = store.get('cahier', []), lgCat = 'info', lgFilter = '';
  const LC = D.logCats;
  function renderLog() {
    $('#lgCat').innerHTML = Object.entries(LC).map(([k, [n, c]]) => `<button type="button" data-c="${k}" class="${lgCat === k ? 'on' : ''}" style="--cc:${c}">${n}</button>`).join('');
    $('#lgFilter').innerHTML = `<button type="button" data-f="" class="${!lgFilter ? 'on' : ''}">Tout (${logs.length})</button>` + Object.entries(LC).filter(([k]) => logs.some((l) => l.c === k)).map(([k, [n, c]]) => `<button type="button" data-f="${k}" class="${lgFilter === k ? 'on' : ''}" style="--cc:${c}">${n}</button>`).join('') + (logs.some((l) => l.imp) ? `<button type="button" data-f="imp" class="${lgFilter === 'imp' ? 'on' : ''}">★ Important</button>` : '');
    const q = norm($('#lgSearch').value.trim());
    const list = logs.slice().sort((a, b) => b.t - a.t).filter((l) => (!lgFilter || (lgFilter === 'imp' ? l.imp : l.c === lgFilter)) && (!q || norm(l.txt).includes(q)));
    let lastDay = '';
    $('#lgList').innerHTML = list.length ? list.map((l) => {
      const d = new Date(l.t), day = isoDay(d), j = sejJ(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
      const h = day !== lastDay ? `<div class="log-day">${esc(d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}${j > 0 && j <= (sejDays() || 999) ? ` · J${j}` : ''}</div>` : '';
      lastDay = day; const [n, c] = LC[l.c] || LC.info;
      return h + `<article class="log-item${l.imp ? ' imp' : ''}" style="--cc:${c}"><header><span class="log-cat">${n}</span><span class="log-t">${hhmm(d)}</span>${l.imp ? '<span class="log-star">★</span>' : ''}<button class="num-del" data-lgdel="${l.id}" aria-label="Supprimer la note">×</button></header><p>${esc(l.txt)}</p></article>`;
    }).join('') : '<p class="kid-empty">Le cahier est vide pour l\'instant.</p>';
  }
  $('#lgCat').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { lgCat = b.dataset.c; renderLog(); } });
  $('#lgFilter').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) { lgFilter = b.dataset.f; renderLog(); } });
  $('#lgSearch').addEventListener('input', renderLog);
  $('#lgAdd').addEventListener('click', () => {
    const txt = $('#lgTxt').value.trim(); if (!txt) { $('#lgTxt').focus(); return; }
    logs.push({ id: uid(), t: Date.now(), c: lgCat, txt, imp: $('#lgImp').checked }); store.set('cahier', logs);
    $('#lgTxt').value = ''; $('#lgImp').checked = false; renderLog(); toast('Note ajoutée au cahier');
  });
  $('#lgList').addEventListener('click', (e) => { const d = e.target.closest('[data-lgdel]'); if (d && confirm('Supprimer cette note ?')) { logs = logs.filter((l) => l.id !== d.dataset.lgdel); store.set('cahier', logs); renderLog(); } });
  const logText = () => logs.slice().sort((a, b) => a.t - b.t).map((l) => { const d = new Date(l.t); return `[${d.toLocaleDateString('fr-FR')} ${hhmm(d)}] ${LC[l.c] ? LC[l.c][0] : ''}${l.imp ? ' ★' : ''}\n${l.txt}`; }).join('\n\n');
  $('#lgTxtExp').addEventListener('click', () => { if (!logs.length) { toast('Le cahier est vide'); return; } download('cahier-de-bord.txt', `CAHIER DE BORD · ${sej.name || 'Séjour'}\n\n` + logText() + '\n', 'text/plain;charset=utf-8'); toast('Cahier téléchargé'); });
  $('#lgPrint').addEventListener('click', () => { if (!logs.length) { toast('Le cahier est vide'); return; } printPage('Cahier de bord', `<h1>Cahier de bord</h1><p class="muted">${esc(sej.name || 'Séjour')}</p><table><tr><th>Date</th><th>Type</th><th>Note</th></tr>${logs.slice().sort((a, b) => a.t - b.t).map((l) => { const d = new Date(l.t); return `<tr><td>${esc(d.toLocaleDateString('fr-FR'))} ${hhmm(d)}</td><td>${esc(LC[l.c] ? LC[l.c][0] : '')}${l.imp ? ' ★' : ''}</td><td>${esc(l.txt).replace(/\n/g, '<br>')}</td></tr>`; }).join('')}</table>`); });
  R.cahier = renderLog;

  /* ---------- Caisse du séjour ---------- */
  let cs = store.get('caisse', { ops: [], budget: {}, fund: 0 }), csType = 'out';
  $('#csCat').innerHTML = D.caisseCats.map((c) => `<option>${esc(c)}</option>`).join('');
  function csTotals() {
    const out = cs.ops.filter((o) => o.v < 0).reduce((s, o) => s - o.v, 0), inn = cs.ops.filter((o) => o.v > 0).reduce((s, o) => s + o.v, 0);
    const budget = D.caisseCats.reduce((s, c) => s + (+cs.budget[c] || 0), 0);
    const cash = (+cs.fund || 0) + cs.ops.filter((o) => o.mode === 'Espèces').reduce((s, o) => s + o.v, 0);
    return { out, inn, budget, cash };
  }
  function csChecks() {
    const ch = [], T = csTotals();
    D.caisseCats.forEach((c) => { const b = +cs.budget[c] || 0, sp = cs.ops.filter((o) => o.cat === c && o.v < 0).reduce((s, o) => s - o.v, 0); if (b && sp > b) ch.push(['bad', `<b>${esc(c)}</b> : ${euro2.format(sp)} dépensés pour ${euro2.format(b)} prévus.`]); });
    if (T.cash < 0) ch.push(['bad', `Les espèces sont dans le rouge (${euro2.format(T.cash)}) : vérifie le fonds de caisse et les opérations.`]);
    const noJ = cs.ops.filter((o) => !o.j).length; if (noJ) ch.push(['info', `${plural(noJ, 'opération')} sans justificatif : garde chaque ticket pour l'organisateur.`]);
    return ch;
  }
  function renderCs() {
    $$('#csType button').forEach((b) => b.classList.toggle('on', b.dataset.t === csType));
    if (!$('#csDate').value) $('#csDate').value = isoDay(today0());
    $('#csFund').value = cs.fund || '';
    $('#csBudget').innerHTML = D.caisseCats.map((c) => `<label>${esc(c)}<input type="number" min="0" step="10" data-bud="${esc(c)}" value="${cs.budget[c] || ''}"></label>`).join('');
    const T = csTotals();
    $('#csKpis').innerHTML = `<div><span>Dépenses</span><b>${euro2.format(T.out)}</b></div><div><span>Budget prévu</span><b>${T.budget ? euro0.format(T.budget) : '—'}</b></div><div class="${T.budget && T.out > T.budget ? 'ko' : ''}"><span>Reste</span><b>${T.budget ? euro2.format(T.budget - T.out) : '—'}</b></div><div class="${T.cash < 0 ? 'ko' : ''}"><span>Espèces en caisse</span><b>${euro2.format(T.cash)}</b></div>`;
    const used = D.caisseCats.filter((c) => cs.budget[c] || cs.ops.some((o) => o.cat === c));
    $('#csBars').innerHTML = used.map((c) => { const b = +cs.budget[c] || 0, sp = cs.ops.filter((o) => o.cat === c && o.v < 0).reduce((s, o) => s - o.v, 0), p = b ? Math.min(100, (sp / b) * 100) : 100; return `<div class="cs-bar${b && sp > b ? ' over' : ''}"><span>${esc(c)}</span><i><b style="width:${sp ? p : 0}%"></b></i><em>${euro0.format(sp)}${b ? ' / ' + euro0.format(b) : ''}</em></div>`; }).join('');
    $('#csChecks').innerHTML = checksHtml(csChecks());
    $('#csList').innerHTML = cs.ops.length ? cs.ops.slice().sort((a, b) => b.d.localeCompare(a.d) || b.t - a.t).map((o) => `<div class="cs-op ${o.v < 0 ? 'out' : 'in'}"><span class="cs-d">${esc(o.d.split('-').reverse().slice(0, 2).join('/'))}</span><span class="cs-l"><b>${esc(o.l)}</b><small>${esc(o.cat)} · ${esc(o.mode)}${o.j ? ' · justificatif ✓' : ' · sans justificatif'}</small></span><b class="cs-v">${o.v < 0 ? '−' : '+'} ${euro2.format(Math.abs(o.v))}</b><button class="num-del" data-csdel="${o.id}" aria-label="Supprimer">×</button></div>`).join('') : '<p class="kid-empty">Aucune opération pour l\'instant.</p>';
  }
  $('#csType').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { csType = b.dataset.t; renderCs(); } });
  $('#csAdd').addEventListener('click', () => {
    const v = Math.round((parseFloat(String($('#csAmt').value).replace(',', '.')) || 0) * 100) / 100, l = $('#csLab').value.trim();
    if (v <= 0) { $('#csAmt').focus(); toast('Indique un montant'); return; }
    if (!l) { $('#csLab').focus(); toast('Indique un libellé'); return; }
    cs.ops.push({ id: uid(), t: Date.now(), d: $('#csDate').value || isoDay(today0()), l: l.slice(0, 60), cat: $('#csCat').value, mode: $('#csMode').value, j: $('#csJust').checked, v: csType === 'out' ? -v : v });
    store.set('caisse', cs); $('#csAmt').value = ''; $('#csLab').value = ''; renderCs(); toast(`${csType === 'out' ? 'Dépense' : 'Recette'} de ${euro2.format(v)} enregistrée`);
  });
  $('#csBudget').addEventListener('change', (e) => { const c = e.target.dataset.bud; if (!c) return; cs.budget[c] = Math.max(0, +e.target.value || 0); store.set('caisse', cs); renderCs(); });
  $('#csFund').addEventListener('change', () => { cs.fund = Math.max(0, +$('#csFund').value || 0); store.set('caisse', cs); renderCs(); });
  $('#csList').addEventListener('click', (e) => { const d = e.target.closest('[data-csdel]'); if (d && confirm('Supprimer cette opération ?')) { cs.ops = cs.ops.filter((o) => o.id !== d.dataset.csdel); store.set('caisse', cs); renderCs(); } });
  $('#csCsv').addEventListener('click', () => { if (!cs.ops.length) { toast('Aucune opération'); return; } download('caisse-du-sejour.csv', csv([['Date', 'Libellé', 'Poste', 'Paiement', 'Justificatif', 'Montant'], ...cs.ops.slice().sort((a, b) => a.d.localeCompare(b.d)).map((o) => [o.d.split('-').reverse().join('/'), o.l, o.cat, o.mode, o.j ? 'oui' : 'non', o.v.toFixed(2).replace('.', ',')])]), 'text/csv;charset=utf-8'); toast('Caisse exportée'); });
  $('#csReset').addEventListener('click', () => { if (cs.ops.length && confirm('Effacer toutes les opérations de la caisse ?')) { cs.ops = []; store.set('caisse', cs); renderCs(); } });
  R.caisse = renderCs;

  /* ---------- Message aux familles ---------- */
  let mf = store.get('familles', { date: '', fmt: 'blog', meteo: 0, mood: 0, acts: '', high: '', next: '', sign: '' });
  const MF_F = { mfFormat: 'fmt', mfActs: 'acts', mfHigh: 'high', mfNext: 'next', mfSign: 'sign' };
  const planDayActs = (d) => [0, 1, 2].map((s) => (plan.cells[`${d}-${s}`] || []).map((id) => (plan.lib.find((a) => a.id === id) || {}).n).filter(Boolean)).map((x) => x.join(' ou '));
  function mfText() {
    const date = mf.date ? parseDay(mf.date) : today0(), j = sejJ(date), M = D.meteo[mf.meteo] || D.meteo[0], mood = D.moods[mf.mood] || D.moods[0];
    const acts = linesOf(mf.acts).join(', '), sign = mf.sign || 'L\'équipe d\'animation';
    if (mf.fmt === 'sms') {
      return `${M[0]} ${j > 0 ? `J${j}` : 'Aujourd\'hui'}${sej.name ? ' · ' + sej.name : ''} : ${acts || 'une belle journée'}. ${mood[1]} Tout va bien ! ${sign}`;
    }
    return [`Bonjour à toutes et à tous ${M[0]}`, `${j > 0 ? `Jour ${j} de notre séjour` : 'Des nouvelles du séjour'}${sej.place ? ` à ${sej.place}` : ''} : ${M[2]}. ${mood[1]}`, acts ? `Au programme aujourd'hui : ${acts}.` : '', mf.high ? `Le moment fort : ${mf.high.trim()}` : '', mf.next ? `Demain : ${mf.next.trim()}` : '', `À très vite pour la suite des aventures !\n${sign}`].filter(Boolean).join('\n\n');
  }
  function renderMf() {
    $('#mfDate').value = mf.date || isoDay(today0());
    Object.entries(MF_F).forEach(([id, k]) => { if (document.activeElement !== $('#' + id)) $('#' + id).value = mf[k] || (id === 'mfFormat' ? 'blog' : ''); });
    $('#mfMeteo').innerHTML = D.meteo.map(([e, n], i) => `<button type="button" data-me="${i}" class="${mf.meteo === i ? 'on' : ''}">${e} ${n}</button>`).join('');
    $('#mfMood').innerHTML = D.moods.map(([n], i) => `<button type="button" data-mo="${i}" class="${mf.mood === i ? 'on' : ''}">${n}</button>`).join('');
    const txt = mfText(); $('#mfOut').textContent = txt;
    const ch = [], names = kids.filter((k) => new RegExp(`(^|[^\\p{L}])${k.n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'iu').test(txt)).map((k) => k.n);
    if (names.length) ch.push(['bad', `Le message cite ${names.slice(0, 3).map(esc).join(', ')} : évite les prénoms d'enfants dans un message collectif.`]);
    if (mf.fmt === 'sms' && txt.length > 320) ch.push(['info', `Message long pour un SMS (${txt.length} caractères) : raccourcis le programme.`]);
    if (!linesOf(mf.acts).length) ch.push(['info', 'Ajoute le programme du jour, ou reprends-le depuis le planning.']);
    ch.push(['info', 'Photos : ne publie que les enfants dont les familles ont donné leur accord, sur le support prévu par l\'organisateur.']);
    $('#mfChecks').innerHTML = checksHtml(ch);
  }
  const saveMf = () => { store.set('familles', mf); renderMf(); };
  Object.entries(MF_F).forEach(([id, k]) => $('#' + id).addEventListener('input', () => { mf[k] = $('#' + id).value; saveMf(); }));
  $('#mfFormat').addEventListener('change', () => { mf.fmt = $('#mfFormat').value; saveMf(); });
  $('#mfDate').addEventListener('change', () => { mf.date = $('#mfDate').value; saveMf(); });
  $('#mfMeteo').addEventListener('click', (e) => { const b = e.target.closest('[data-me]'); if (b) { mf.meteo = +b.dataset.me; saveMf(); } });
  $('#mfMood').addEventListener('click', (e) => { const b = e.target.closest('[data-mo]'); if (b) { mf.mood = +b.dataset.mo; saveMf(); } });
  $('#mfFromPlan').addEventListener('click', () => {
    const date = mf.date ? parseDay(mf.date) : today0(), start = plan.start ? parseDay(plan.start) : sej.start ? parseDay(sej.start) : null;
    if (!start) { toast('Indique le premier jour du séjour ou du planning'); return; }
    const d = Math.round((date - start) / 864e5), a = [...new Set(planDayActs(d).filter(Boolean))], n = [...new Set(planDayActs(d + 1).filter(Boolean))];
    if (!a.length) { toast('Rien de prévu au planning ce jour-là'); return; }
    mf.acts = a.join('\n'); mf.next = n.length ? n.join(', ') : mf.next; saveMf(); toast('Programme repris du planning');
  });
  $('#mfCopy').addEventListener('click', async () => { toast((await copyText(mfText())) ? 'Message copié : colle-le où tu veux !' : 'Copie impossible : sélectionne le texte à la main'); });
  R.familles = renderMf;

  /* ---------- Réunion d'équipe ---------- */
  const rmBlank = () => ({ date: isoDay(today0()), time: '21:30', who: team.map((m) => m.id), odj: '', notes: '', tasks: [] });
  let rm = store.get('reunion', null) || rmBlank(), rmArch = store.get('reunions', []);
  function rmSheet(r) {
    const who = r.who.map(memberById).filter(Boolean).map((m) => firstName(m.n));
    const d = r.date ? parseDay(r.date) : today0(), j = sejJ(d);
    return `<header><span class="fa-cat" style="--c:#2ed3d6">Réunion d'équipe</span><h4>${esc(d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}${j > 0 ? ` · J${j}` : ''}</h4><div class="fa-meta"><span>${esc(r.time || '')}</span><span>${who.length ? 'Présents : ' + esc(who.join(', ')) : 'Présents à préciser'}</span></div></header>
      ${linesOf(r.odj).length ? `<section><h5>Ordre du jour</h5><ol>${linesOf(r.odj).map((x) => `<li>${esc(x)}</li>`).join('')}</ol></section>` : ''}
      ${r.notes.trim() ? `<section><h5>Notes et décisions</h5><p>${esc(r.notes.trim()).replace(/\n/g, '<br>')}</p></section>` : ''}
      ${r.tasks.length ? `<section><h5>Qui fait quoi</h5><ul>${r.tasks.map((t) => `<li>${t.done ? '✔ ' : ''}<b>${esc(t.what)}</b> · ${esc(t.who ? (memberById(t.who) ? firstName(memberById(t.who).n) : t.who) : 'tous')}${t.when ? ' · ' + esc(t.when) : ''}</li>`).join('')}</ul></section>` : ''}`;
  }
  function renderRm() {
    $('#rmDate').value = rm.date; $('#rmTime').value = rm.time;
    if (document.activeElement !== $('#rmOdj')) $('#rmOdj').value = rm.odj;
    if (document.activeElement !== $('#rmNotes')) $('#rmNotes').value = rm.notes;
    $('#rmWho').innerHTML = team.length ? sortedTeam().map((m) => `<button type="button" data-w="${m.id}" class="${rm.who.includes(m.id) ? 'on' : ''}">${esc(firstName(m.n))}</button>`).join('') : '<button type="button" class="link-btn" data-go="equipe">Ajoute ton équipe</button>';
    $('#rmOdjChips').innerHTML = D.odj.map((x) => `<button type="button" data-o="${esc(x)}">+ ${esc(x)}</button>`).join('');
    $('#rmTaskWho').innerHTML = '<option value="">Tous</option>' + sortedTeam().map((m) => `<option value="${m.id}">${esc(firstName(m.n))}</option>`).join('');
    $('#rmTasks').innerHTML = rm.tasks.map((t, i) => `<li class="${t.done ? 'done' : ''}"><label class="check-item"><input type="checkbox" data-td="${i}"${t.done ? ' checked' : ''}><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span><b>${esc(t.what)}</b> · ${esc(t.who ? (memberById(t.who) ? firstName(memberById(t.who).n) : t.who) : 'tous')}${t.when ? ' · ' + esc(t.when) : ''}</span></label><button class="num-del" data-tdel="${i}" aria-label="Supprimer la tâche">×</button></li>`).join('');
    $('#rmSheet').innerHTML = rmSheet(rm);
    $('#rmArchive').innerHTML = rmArch.length ? '<span class="al-lab">Réunions archivées</span>' + rmArch.map((r) => `<div class="fa-item" style="--c:#2ed3d6"><button data-rload="${r.id}"><b>${esc(parseDay(r.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }))} · ${esc(r.time)}</b><small>${linesOf(r.odj).length} points · ${r.tasks.length} tâches</small></button><button class="fa-del" data-rdel="${r.id}" aria-label="Supprimer">×</button></div>`).join('') : '';
  }
  const saveRm = () => { store.set('reunion', rm); renderRm(); };
  $('#rmDate').addEventListener('change', () => { rm.date = $('#rmDate').value; saveRm(); });
  $('#rmTime').addEventListener('change', () => { rm.time = $('#rmTime').value; saveRm(); });
  $('#rmOdj').addEventListener('input', () => { rm.odj = $('#rmOdj').value; saveRm(); });
  $('#rmNotes').addEventListener('input', () => { rm.notes = $('#rmNotes').value; saveRm(); });
  $('#rmWho').addEventListener('click', (e) => { const b = e.target.closest('[data-w]'); if (!b) return; const id = b.dataset.w; rm.who = rm.who.includes(id) ? rm.who.filter((x) => x !== id) : [...rm.who, id]; saveRm(); });
  $('#rmOdjChips').addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b) return; if (!linesOf(rm.odj).includes(b.dataset.o)) rm.odj = [...linesOf(rm.odj), b.dataset.o].join('\n'); $('#rmOdj').value = rm.odj; saveRm(); });
  $('#rmTaskAdd').addEventListener('click', () => { const w = $('#rmTaskWhat').value.trim(); if (!w) { $('#rmTaskWhat').focus(); return; } rm.tasks.push({ what: w.slice(0, 80), who: $('#rmTaskWho').value, when: $('#rmTaskWhen').value.trim(), done: false }); $('#rmTaskWhat').value = ''; $('#rmTaskWhen').value = ''; saveRm(); });
  $('#rmTaskWhat').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#rmTaskAdd').click(); } });
  $('#rmTasks').addEventListener('change', (e) => { const i = e.target.dataset.td; if (i != null) { rm.tasks[+i].done = e.target.checked; saveRm(); } });
  $('#rmTasks').addEventListener('click', (e) => { const d = e.target.closest('[data-tdel]'); if (d) { rm.tasks.splice(+d.dataset.tdel, 1); saveRm(); } });
  $('#rmSave').addEventListener('click', () => { rmArch = [{ ...JSON.parse(JSON.stringify(rm)), id: uid() }, ...rmArch].slice(0, 40); store.set('reunions', rmArch); renderRm(); toast('Réunion archivée'); });
  $('#rmNew').addEventListener('click', () => { if ((rm.odj || rm.notes || rm.tasks.length) && !confirm('Commencer une nouvelle réunion ? Pense à archiver celle-ci si besoin.')) return; rm = rmBlank(); saveRm(); });
  $('#rmArchive').addEventListener('click', (e) => {
    const l = e.target.closest('[data-rload]'), d = e.target.closest('[data-rdel]');
    if (l) { const r = rmArch.find((x) => x.id === l.dataset.rload); rm = JSON.parse(JSON.stringify(r)); delete rm.id; saveRm(); toast('Réunion chargée'); }
    if (d && confirm('Supprimer cette réunion archivée ?')) { rmArch = rmArch.filter((x) => x.id !== d.dataset.rdel); store.set('reunions', rmArch); renderRm(); }
  });
  $('#rmPrint').addEventListener('click', () => printPage('Compte rendu de réunion', `<div class="fa-print">${rmSheet(rm).replace(/<header[^>]*>/, '<header>')}</div><style>.fa-print h4{font-size:26px;margin:4px 0}.fa-cat{font-weight:900;text-transform:uppercase;font-size:12px;letter-spacing:.08em;color:#2e4a72}.fa-meta{display:flex;flex-wrap:wrap;gap:6px 16px;font-weight:700}.fa-print h5{font-size:15px;margin:16px 0 4px;text-transform:uppercase;color:#0a7f86}</style>`));
  $('#rmTxt').addEventListener('click', () => {
    const tmp = document.createElement('div'); tmp.innerHTML = rmSheet(rm).replace(/<\/(h4|h5|li|p|div|span)>/g, '\n').replace(/<br>/g, '\n');
    download(`reunion-${rm.date}.txt`, tmp.textContent.replace(/\n{3,}/g, '\n\n').trim() + '\n', 'text/plain;charset=utf-8'); toast('Compte rendu téléchargé');
  });
  R.reunion = renderRm;

  /* ---------- Mallette du directeur (par phase) ---------- */
  let mal = new Set(store.get('mallette2', [])), malPhase = 0;
  const malItems = (pi) => D.mallette[pi].groups.flatMap((g, gi) => g.items.map((_, ii) => `${pi}-${gi}-${ii}`));
  const malPct = (pi) => { const it = malItems(pi); return it.length ? Math.round((it.filter((k) => mal.has(k)).length / it.length) * 100) : 0; };
  function renderMal() {
    $('#malPhases').innerHTML = D.mallette.map((p, i) => `<button class="${i === malPhase ? 'on' : ''}" data-ph="${i}">${esc(p.phase)} <small>${malPct(i)} %</small></button>`).join('');
    const P = D.mallette[malPhase];
    $('#malWrap').innerHTML = P.groups.map((g, gi) => `<div class="retro-col"><h4>${esc(g.t)} <span>${g.items.filter((_, ii) => mal.has(`${malPhase}-${gi}-${ii}`)).length} / ${g.items.length}</span></h4>${g.items.map((it, ii) => { const k = `${malPhase}-${gi}-${ii}`; return `<label class="check-item"><input type="checkbox" data-k="${k}"${mal.has(k) ? ' checked' : ''}><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span>${esc(it)}</span></label>`; }).join('')}</div>`).join('');
    const p = malPct(malPhase); $('#malFill').style.transform = `scaleX(${p / 100})`; $('#malPct').textContent = `${p} %`;
  }
  $('#malPhases').addEventListener('click', (e) => { const b = e.target.closest('[data-ph]'); if (b) { malPhase = +b.dataset.ph; renderMal(); } });
  $('#malWrap').addEventListener('change', (e) => {
    const k = e.target.dataset.k; if (!k) return;
    e.target.checked ? mal.add(k) : mal.delete(k); store.set('mallette2', [...mal]);
    const before = malPct(malPhase); renderMal(); if (before === 100) { confetti(); toast(`« ${D.mallette[malPhase].phase} » : tout est prêt !`); }
  });
  $('#malTxt').addEventListener('click', () => {
    const out = 'MALLETTE DU DIRECTEUR\n\n' + D.mallette.map((p, pi) => `== ${p.phase.toUpperCase()} ==\n\n` + p.groups.map((g, gi) => g.t + '\n' + g.items.map((it, ii) => `[${mal.has(`${pi}-${gi}-${ii}`) ? 'x' : ' '}] ${it}`).join('\n')).join('\n\n')).join('\n\n') + '\n';
    download('mallette-du-directeur.txt', out, 'text/plain;charset=utf-8'); toast('Liste téléchargée');
  });
  $('#malReset').addEventListener('click', () => { if (confirm('Tout décocher, pour toutes les phases ?')) { mal.clear(); store.set('mallette2', []); renderMal(); } });
  R.mallette = renderMal;

  /* ---------- Fiche sortie ---------- */
  const SO_F = ['soDest', 'soDate', 'soDep', 'soRet', 'soTrans', 'soAct', 'soAdr'];
  const SO_DEF = { soDep: '09:30', soRet: '17:00', soTrans: 'car' };
  let so = store.get('sortie', { f: {}, bain: false, off: [], anims: [], team: [], chk: [] });
  so.team = so.team || []; so.anims = so.anims || []; so.off = so.off || []; so.chk = so.chk || [];
  SO_F.forEach((id) => { $('#' + id).value = so.f[id] != null ? so.f[id] : SO_DEF[id] || ''; });
  $('#soBain').checked = !!so.bain;
  const soSave = () => store.set('sortie', so);
  const soStaff = () => [...so.team.map(memberById).filter(Boolean).map((m) => ({ n: m.n, tel: m.tel, m })), ...so.anims.map((n) => ({ n, tel: '' }))];
  function renderSortie() {
    const off = new Set(so.off), list = sortedKids(), going = list.filter((k) => !off.has(k.id));
    $('#soKids').innerHTML = list.length ? list.map((k) => `<button class="so-k ${k.s === 'F' ? 'f' : 'g'}${off.has(k.id) ? ' off' : ''}" data-k="${k.id}" aria-pressed="${!off.has(k.id)}">${esc(k.n)}</button>`).join('') : '<p class="kid-empty">Remplis « Mon groupe » pour choisir les enfants.</p>';
    $('#soTeam').innerHTML = team.length ? sortedTeam().map((m) => `<button type="button" data-tm="${m.id}" class="${so.team.includes(m.id) ? 'on' : ''}" style="--cc:${ROLES[m.role][1]}">${esc(firstName(m.n))}</button>`).join('') : '<button type="button" class="link-btn" data-go="equipe">Ajoute ton équipe dans « Mon équipe »</button>';
    $('#soAnims').innerHTML = so.anims.map((n, i) => `<button type="button" class="on" data-a="${i}">${esc(n)} ×</button>`).join('');
    const staff = soStaff(), u6 = going.filter((k) => k.a < 6).length, need = going.length ? Math.ceil(u6 / 8 + (going.length - u6) / 12) : 0, a = staff.length, ok = going.length && a >= need;
    $('#soTaux').innerHTML = `<div class="so-big${going.length ? (ok ? ' ok' : ' ko') : ''}"><b>${a}</b><span>${a > 1 ? 'encadrants' : 'encadrant'}</span></div><div class="so-big"><b>${going.length}</b><span>${going.length > 1 ? 'enfants' : 'enfant'}</span></div><div class="so-big"><b>${need || '—'}</b><span>minimum réglementaire</span></div>`;
    const w = [], tr = $('#soTrans').value;
    if (!going.length) w.push(['info', 'Choisis les enfants qui partent.']);
    else {
      if (a < need) w.push(['bad', `Il manque ${plural(need - a, 'encadrant')} : le taux du séjour s'applique aussi en sortie (1 pour 12 enfants de 6 ans et plus, 1 pour 8 de moins de 6 ans).`]);
      if (a < 2) w.push(['info', 'Prévois au moins deux adultes : l\'un reste avec le groupe si l\'autre doit s\'occuper d\'un enfant.']);
    }
    if (staff.length && !staff.some((s) => telDigits(s.tel))) w.push(['info', 'Aucun encadrant de la sortie n\'a de téléphone renseigné dans « Mon équipe ».']);
    const pai = going.filter((k) => kidNeeds(k).includes('PAI'));
    if (pai.length) w.push(['bad', `PAI : ${pai.map((k) => esc(k.n)).join(', ')}. Emporte les trousses d'urgence et les protocoles.`]);
    if ($('#soBain').checked) w.push([so.team.map(memberById).filter(Boolean).some(isSwimSafe) ? 'info' : 'bad', 'Baignade : surveillant qualifié, zone adaptée et règles d\'encadrement à respecter (arrêté du 25 avril 2012, fiche baignade de ton SDJES).']);
    if (tr === 'pied') w.push(['info', 'À pied : un adulte devant, un derrière, gilets haute visibilité au bord des routes.']);
    if (tr === 'car' || tr === 'minibus') w.push(['info', 'En car ou minibus : ceintures bouclées, et appel à chaque montée et descente.']);
    if (tr === 'ligne') w.push(['info', 'Transport en commun : regroupe le groupe avant chaque montée et descente, et fixe un point de rendez-vous en cas de séparation.']);
    if (tr === 'velo') w.push(['info', 'Vélo : casques, gilets, vélos vérifiés, et règles d\'encadrement de l\'activité à vérifier.']);
    if (going.length && a >= need && a >= 2) w.unshift(['good', 'Encadrement suffisant pour cette sortie.']);
    $('#soWarn').innerHTML = checksHtml(w);
    const chk = new Set(so.chk);
    $('#soCheck').innerHTML = D.sortieCheck.map((t, i) => `<label class="check-item"><input type="checkbox" data-c="${i}"${chk.has(i) ? ' checked' : ''}><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span><span>${esc(t)}</span></label>`).join('');
  }
  const soPanel = $('[data-panel="sortie"]');
  SO_F.forEach((id) => $('#' + id).addEventListener('input', () => { so.f[id] = $('#' + id).value; soSave(); }));
  $('#soTrans').addEventListener('change', () => { so.f.soTrans = $('#soTrans').value; soSave(); renderSortie(); });
  $('#soBain').addEventListener('change', () => { so.bain = $('#soBain').checked; soSave(); renderSortie(); });
  soPanel.addEventListener('click', (e) => {
    const k = e.target.closest('.so-k');
    if (k) { const id = k.dataset.k; so.off = so.off.includes(id) ? so.off.filter((x) => x !== id) : [...so.off, id]; soSave(); renderSortie(); return; }
    const tm = e.target.closest('[data-tm]');
    if (tm) { const id = tm.dataset.tm; so.team = so.team.includes(id) ? so.team.filter((x) => x !== id) : [...so.team, id]; soSave(); renderSortie(); return; }
    const an = e.target.closest('[data-a]');
    if (an) { so.anims.splice(+an.dataset.a, 1); soSave(); renderSortie(); }
  });
  $('#soCheck').addEventListener('change', (e) => { const i = +e.target.dataset.c; so.chk = e.target.checked ? [...so.chk, i] : so.chk.filter((x) => x !== i); soSave(); });
  $('#soAll').addEventListener('click', () => { so.off = []; soSave(); renderSortie(); });
  $('#soNone').addEventListener('click', () => { so.off = kids.map((k) => k.id); soSave(); renderSortie(); });
  $('#soAnimAdd').addEventListener('click', () => { const n = $('#soAnimName').value.trim(); if (!n) { $('#soAnimName').focus(); return; } if (!so.anims.includes(n)) so.anims.push(n.slice(0, 24)); $('#soAnimName').value = ''; soSave(); renderSortie(); });
  $('#soAnimName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#soAnimAdd').click(); } });
  $('#soClear').addEventListener('click', () => {
    if (!confirm('Préparer une nouvelle sortie ? La fiche actuelle sera effacée.')) return;
    so = { f: {}, bain: false, off: [], anims: [], team: [], chk: [] }; soSave();
    SO_F.forEach((id) => { $('#' + id).value = SO_DEF[id] || ''; }); $('#soBain').checked = false; renderSortie();
  });
  $('#soPrint').addEventListener('click', () => {
    const off = new Set(so.off), going = sortedKids().filter((k) => !off.has(k.id)), f = so.f, staff = soStaff();
    const tr = $('#soTrans').selectedOptions[0].textContent;
    printPage('Fiche de sortie', `<h1>Sortie : ${esc(f.soDest || 'destination à préciser')}</h1>
      <div class="meta"><span>${f.soDate ? esc(fmtDate(parseDay(f.soDate))) : 'Date à préciser'}</span><span>Départ ${esc(f.soDep || '—')}</span><span>Retour ${esc(f.soRet || '—')}</span><span>${esc(tr)}</span>${f.soAct ? `<span>${esc(f.soAct)}</span>` : ''}</div>
      ${f.soAdr ? `<p><b>Lieu :</b> ${esc(f.soAdr)}</p>` : ''}${so.bain ? '<p><b>Baignade prévue :</b> surveillant qualifié et règles d\'encadrement vérifiés.</p>' : ''}
      <div class="cols"><div><h2>Encadrants (${staff.length})</h2><table>${staff.map((s) => `<tr><td><b>${esc(s.n)}</b></td><td>${esc(telFmt(s.tel))}</td></tr>`).join('') || '<tr><td>—</td></tr>'}</table>${contactsHtml()}<h2>À emporter</h2><ul class="box">${D.sortieCheck.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div><h2>Enfants (${going.length})</h2><table><tr><th>Prénom</th><th>Âge</th><th>À savoir</th><th>Départ</th><th>Retour</th></tr>${going.map((k) => `<tr><td>${esc(k.n)}</td><td>${k.a}</td><td>${esc(kidNeeds(k).join(', '))}</td><td>☐</td><td>☐</td></tr>`).join('')}</table></div></div>`);
  });
  R.sortie = renderSortie;

  /* =========================================================
     NAVIGATION : outils, menu, tableau de bord
     ========================================================= */
  const CATS = [['sejour', 'Mon séjour', '#ff5c8a'], ['quotidien', 'Au quotidien', '#2ed3d6'], ['activites', 'Activités', '#ff9248'], ['sante', 'Santé et sécurité', '#48e0a0'], ['gestion', 'Gestion et communication', '#a98bff']];
  const CAT = Object.fromEntries(CATS.map(([id, n, c]) => [id, { n, c }]));
  const TOOLS = [
    { id: 'groupe', cat: 'sejour', ic: 'people', t: 'Mon groupe', d: 'Les enfants du séjour : âge, anniversaire, besoins. Tous les outils s\'en servent.' },
    { id: 'equipe', cat: 'sejour', ic: 'team', t: 'Mon équipe', d: 'Les fiches de l\'équipe, les téléphones, les qualifications et les numéros utiles.' },
    { id: 'appel', cat: 'quotidien', ic: 'checks', t: 'Appel express', d: 'Compte les enfants en un clin d\'œil, pour tout le groupe ou par groupe.' },
    { id: 'chambres', cat: 'quotidien', ic: 'bed', t: 'Plan des chambres', d: 'Dessine les chambres, place les lits et les enfants, imprime les affiches de porte.' },
    { id: 'service', cat: 'quotidien', ic: 'calendar', t: 'Tableau de service', d: 'Repos, gardes de nuit et taux d\'encadrement, jour par jour.' },
    { id: 'journee', cat: 'quotidien', ic: 'clock', t: 'Journée type', d: 'Sommeil, repas et temps calmes selon l\'âge des enfants.' },
    { id: 'services', cat: 'quotidien', ic: 'broom', t: 'Services des enfants', d: 'Mettre la table, balayer, débarrasser : la rotation des tâches.' },
    { id: 'planning', cat: 'activites', ic: 'grid', t: 'Planning du séjour', d: 'Matin, après-midi, veillée : construis un programme varié.' },
    { id: 'groupes', cat: 'activites', ic: 'layers', t: 'Groupes d\'activité', d: 'Skieurs, snowboarders, surfeurs, cavaliers, cars… compose tes groupes par thème.' },
    { id: 'idees', cat: 'activites', ic: 'wheel', t: 'Roue à idées', d: 'Toute la banque AniGame dans une roue, filtrée par âge, lieu et énergie.' },
    { id: 'fiche', cat: 'activites', ic: 'doc', t: 'Fiche activité', d: 'Rédige, vérifie et imprime tes fiches d\'activité.' },
    { id: 'sortie', cat: 'activites', ic: 'map', t: 'Fiche sortie', d: 'Encadrement, contacts, liste d\'appel et sac du responsable.' },
    { id: 'equipes', cat: 'activites', ic: 'shuffle', t: 'Équipes de jeu', d: 'Des équipes équilibrées en un clic, pour tous les grands jeux.' },
    { id: 'chrono', cat: 'activites', ic: 'timer', t: 'Chrono et tirage', d: 'Un minuteur plein écran et un tirage au sort animé.' },
    { id: 'infirmerie', cat: 'sante', ic: 'aid', t: 'Infirmerie', d: 'Les traitements du jour, prise par prise, et le registre des soins.' },
    { id: 'allerg', cat: 'sante', ic: 'leaf', t: 'Allergènes et régimes', d: 'Qui ne peut pas manger quoi, repas par repas.' },
    { id: 'crise', cat: 'sante', ic: 'alert', t: 'Situations de crise', d: 'Six mises en situation pour avoir les bons réflexes.' },
    { id: 'cahier', cat: 'gestion', ic: 'book', t: 'Cahier de bord', d: 'La main courante du directeur, horodatée et classée.' },
    { id: 'caisse', cat: 'gestion', ic: 'wallet', t: 'Caisse du séjour', d: 'Dépenses, recettes, espèces et budget par poste.' },
    { id: 'argent', cat: 'gestion', ic: 'coins', t: 'Argent de poche', d: 'La banque des enfants, compte par compte.' },
    { id: 'familles', cat: 'gestion', ic: 'message', t: 'Message aux familles', d: 'Les nouvelles du jour, prêtes à publier ou à envoyer.' },
    { id: 'reunion', cat: 'gestion', ic: 'clipboard', t: 'Réunion d\'équipe', d: 'Ordre du jour, décisions, qui fait quoi.' },
    { id: 'mallette', cat: 'gestion', ic: 'suitcase', t: 'Mallette du directeur', d: 'Avant, à l\'arrivée et à la fin : rien n\'est oublié.' },
  ];
  const ANIM = ['groupe', 'appel', 'services', 'journee', 'groupes', 'idees', 'fiche', 'sortie', 'equipes', 'chrono', 'allerg', 'crise', 'planning'];
  const DIR = ['groupe', 'equipe', 'appel', 'chambres', 'service', 'planning', 'sortie', 'infirmerie', 'allerg', 'crise', 'cahier', 'caisse', 'argent', 'familles', 'reunion', 'mallette'];
  const SANTE = ['groupe', 'equipe', 'appel', 'chambres', 'journee', 'planning', 'sortie', 'infirmerie', 'allerg', 'crise', 'urgence', 'secours', 'comptage', 'baignade', 'meteo', 'incident', 'haccp', 'suivi', 'dossiers', 'transmissions', 'ronde', 'materiel', 'partage', 'donnees'];
  TOOLS.forEach((t) => { t.r = (ANIM.includes(t.id) ? 'a' : '') + (DIR.includes(t.id) ? 'd' : ''); });
  const API = { $, $$, D, esc, store, toast, uid, isoDay, parseDay, addDays, today0, hhmm, pad, nowLabel, plural, printPage, csv, download, copyText, checksHtml, confetti, norm, clamp, shuffle, telHref, telFmt, kidNeeds, firstName, icon, go, contactsHtml, fmtDate, shortDate,
    kids: () => sortedKids(), team: () => sortedTeam(), sej: () => sej, plan: () => plan,
    svc: () => svc, grp: () => grp, appel: () => appel, planToday, trDue, ageAt, kidById, memberById, offOf, nightOf, sejJ, sejDays, role: () => role,
    lire: (k, d) => { try { const v = JSON.parse(window.COFFRE.brut(k)); return v == null ? d : v; } catch (e) { return d; } },
    ajouterEnfants(l) { l.forEach((x) => { if (addKid(x.n, x.s, x.a, x.b)) { const k = kids[kids.length - 1]; k.al = x.al || []; k.dt = x.dt || []; } }); saveKids(); },
    /* cahier de bord ; l'équipe qui n'y a pas accès laisse une transmission à la place */
    note(txt, c = 'info', imp = false) {
      const l = window.COFFRE.lien();
      if (l && l.role !== 'd') { const m = window.COFFRE.magasin(); m.set('transmissions', [...m.get('transmissions', []), { id: uid(), t: Date.now(), x: txt, p: imp ? 'Urgent' : 'À savoir', q: 'direction', d: '', f: 0 }]); return; }
      logs.push({ id: uid(), t: Date.now(), c, txt, imp }); store.set('cahier', logs);
    } };
  (window.COLO_PLUS || []).forEach((o) => {
    const p = document.createElement('div'); p.className = 'tool-panel'; p.dataset.panel = o.id; $('.tool-panels').appendChild(p);
    TOOLS.push(o); let pret = false, A = null, corps = p;
    o.oublier = () => { pret = false; }; // repart d'un panneau neuf, avec les données de l'équipe
    R[o.id] = () => {
      if (!pret) { pret = true; A = { ...API, store: window.COFFRE.magasin() }; p.innerHTML = ''; corps = document.createElement('div'); p.appendChild(corps); if (o.init) o.init(corps, A); }
      if (o.rendu) o.rendu(corps, A);
    };
  });
  TOOLS.forEach((t) => { if (SANTE.includes(t.id) && !t.r.includes('s')) t.r += 's'; });
  const partageRole = () => { const l = window.COFFRE.lien(); return l ? l.role : ''; };
  let role = partageRole() || store.get('role', ''); const duRole = (t) => !role || t.r.includes(role);
  const permis = (t) => !partageRole() || partageRole() === 'd' || t.r.includes(partageRole());
  const TOOL = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
  let current = null;

  const renderSide = () => { $('#side').innerHTML = `<a class="side-home" href="#accueil" data-nav="">${icon('home')}<span>Tableau de bord</span></a>` + CATS.map(([c, n, col]) => `<div class="side-cat" style="--c:${col}"><span class="side-cat-n">${n}</span>${TOOLS.filter((t) => t.cat === c && duRole(t)).map((t) => `<a href="#${t.id}" data-nav="${t.id}">${icon(t.ic)}<span>${t.t}</span></a>`).join('')}</div>`).join(''); };
  renderSide();
  const sideOpen = (open) => { document.body.classList.toggle('side-open', open); $('#menuBtn').setAttribute('aria-expanded', open); };
  $('#menuBtn').addEventListener('click', () => sideOpen(!document.body.classList.contains('side-open')));
  $('#sideBackdrop').addEventListener('click', () => sideOpen(false));

  function go(name) { const h = name ? '#' + name : '#accueil'; if (location.hash === h) route(); else location.hash = h; }
  function route() {
    let h = decodeURIComponent(location.hash.slice(1)); if (h.startsWith('rejoindre=')) { window.COLO_CODE = h.slice(10); history.replaceState(null, '', '#partage'); h = 'partage'; }
    const t = TOOL[h] && permis(TOOL[h]) ? TOOL[h] : null;
    sideOpen(false);
    updateTop();
    $$('#side a').forEach((a) => a.classList.toggle('on', a.dataset.nav === (t ? h : '')));
    if (!t) {
      current = null; $('#viewTool').hidden = true; $('#viewHome').hidden = false;
      document.title = 'Ma colo : les outils de terrain – AniGame';
      renderDash(); return;
    }
    current = h;
    $('#viewHome').hidden = true; $('#viewTool').hidden = false;
    $('#toolHead').innerHTML = `<span class="th-ico" style="--c:${CAT[t.cat].c}">${icon(t.ic)}</span><div><span class="th-cat" style="--c:${CAT[t.cat].c}">${CAT[t.cat].n}</span><h1>${t.t}</h1><p>${t.d}</p></div>`;
    $$('.tool-panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === h));
    if (R[h]) R[h]();
    const v = $('#viewTool'); v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${t.t} – AniGame`;
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });
  kidHooks.push(() => { if (current && current !== 'groupe' && R[current]) R[current](); if (!current) renderDash(); updateTop(); });

  /* ---------- Réglages du séjour ---------- */
  const SJ = { sjName: 'name', sjPlace: 'place', sjStart: 'start', sjEnd: 'end', sjTheme: 'theme', sjOrga: 'orga' };
  $('#sjTheme').innerHTML = D.groupThemes.map((t) => `<option value="${t.id}">${t.e} ${t.id === 'vide' ? 'Autre / multi-activités' : t.n}</option>`).join('');
  Object.entries(SJ).forEach(([id, k]) => { $('#' + id).value = sej[k] || (id === 'sjTheme' ? 'mer' : ''); });
  function updateTop() {
    const j = sejJ(), N = sejDays();
    $('#topSejour').innerHTML = `<b>${esc(sej.name || 'Mon séjour')}</b>${N && j >= 1 && j <= N ? `<span>J${j} / ${N}</span>` : N && j < 1 ? `<span>J−${1 - j}</span>` : ''}`;
  }
  Object.entries(SJ).forEach(([id, k]) => $('#' + id).addEventListener('change', () => {
    sej[k] = $('#' + id).value.trim();
    if (sej.start && sej.end && sej.end < sej.start) { sej.end = sej.start; $('#sjEnd').value = sej.end; }
    store.set('sejour', sej);
    if ((k === 'start' || k === 'end') && sej.start) {
      if (!plan.start) plan.start = sej.start;
      if (sejDays() >= 2 && !Object.keys(plan.cells).length) plan.days = clamp(sejDays(), 2, 28);
      store.set('plan', plan);
    }
    updateTop(); renderDash();
  }));

  /* ---------- Tableau de bord ---------- */
  function planToday() {
    const start = plan.start ? parseDay(plan.start) : sej.start ? parseDay(sej.start) : null;
    if (!start) return null;
    const d = Math.round((today0() - start) / 864e5);
    return d >= 0 && d < plan.days ? { d, acts: planDayActs(d) } : null;
  }
  function dashAlerts() {
    const out = [];
    const push = (tool, list) => list.filter(([c]) => c === 'bad').slice(0, 2).forEach(([, m]) => out.push([tool, m]));
    if (!kids.length) out.push(['groupe', 'Ton groupe est vide : ajoute les enfants pour activer tous les outils.']);
    if (!team.length) out.push(['equipe', 'Ton équipe est vide : ajoute les fiches et les téléphones de chacun.']);
    if (team.length) push('equipe', teamChecks());
    if (team.length && kids.length) push('service', svcChecks());
    rs.rooms.forEach((r) => push('chambres', roomInfo(r).issues));
    if (rs.rooms.length) { const free = kids.filter((k) => !kidPlace(k)).length; if (free) out.push(['chambres', `${plural(free, 'enfant')} sans lit.`]); }
    grp.sets.forEach((s) => push('groupes', grpChecks(s)));
    const noOrd = trs.filter((t) => kidById(t.k) && !t.ord && trActive(t, isoDay(today0()))).length;
    if (noOrd) out.push(['infirmerie', `${plural(noOrd, 'traitement')} en cours sans ordonnance notée.`]);
    push('caisse', csChecks());
    return out;
  }
  const CINQ = { a: ['maintenant', 'appel', 'cinqmin', 'suivi', 'transmissions'], s: ['infirmerie', 'allerg', 'dossiers', 'maintenant', 'transmissions'], d: ['maintenant', 'service', 'planning', 'transmissions', 'cahier'] };
  const mesCinq = () => { const l = (store.get('accueil', {})[role || 'a'] || []).filter((id) => TOOL[id] && permis(TOOL[id])); return l.length ? l : CINQ[role || 'a']; };
  $('#cinqChoix').addEventListener('change', (e) => {
    const l = $$('#cinqChoix input:checked').map((x) => x.value); if (l.length > 5) { e.target.checked = false; toast('Cinq boutons au plus : décoche-en un d\'abord'); return; }
    if (!l.length) return; const garde = mesCinq().filter((x) => l.includes(x)); store.set('accueil', { ...store.get('accueil', {}), [role || 'a']: [...garde, ...l.filter((x) => !garde.includes(x))] }); renderDash();
  });
  $('#cinq').addEventListener('click', (e) => { if (e.target.closest('#cqAl')) { $('#toutVoir').open = true; $('#dashAlerts').scrollIntoView({ block: 'center' }); } });
  function renderDash() {
    updateTop();
    const j = sejJ(), N = sejDays();
    $('#homeTitle').textContent = sej.name || 'Ton séjour, en un coup d\'œil';
    $('#homeSub').textContent = N
      ? (j >= 1 && j <= N ? `Jour ${j} sur ${N}` : j < 1 ? `Départ dans ${plural(1 - j, 'jour')}` : 'Séjour terminé : pense au bilan !') + ` · du ${shortDate(parseDay(sej.start))} au ${shortDate(parseDay(sej.end))}${sej.place ? ' · ' + sej.place : ''}`
      : 'Pointage, sécurité, vie quotidienne, équipe et gestion : tout tient dans ta poche.';
    const f = kids.filter((k) => k.s === 'F').length, anim = team.filter((m) => ROLES[m.role][2]).length;
    const need = neededAnims(), dayIdx = j - 1, pres = svcRows().length ? (dayIdx >= 0 && dayIdx < svc.days ? svcPresent(dayIdx) : svcRows().length) : 0;
    const due = trDue(), T = csTotals(), lastA = appel.log[0];
    const stat = (go, ic, col, big, lab, sub, cls = '') => `<a class="ds ${cls}" href="#${go}" style="--c:${col}"><span class="ds-ic">${icon(ic)}</span><b>${big}</b><span>${lab}</span>${sub ? `<small>${sub}</small>` : ''}</a>`;
    const vide = !kids.length && !team.length; ['#dashStats', '#dashToday', '#dashAlerts'].forEach((x) => { $(x).hidden = vide; }); $('#dashTools').style.order = vide ? 0 : 5; $('#reglages').style.order = N ? 6 : -1;
    $('#dashStats').innerHTML = [
      stat('groupe', 'people', '#ff5c8a', kids.length, 'enfants', kids.length ? `${f} filles · ${kids.length - f} garçons` : 'à ajouter'),
      stat('equipe', 'team', '#2ed3d6', team.length, 'dans l\'équipe', `${anim} en animation`),
      stat('service', 'calendar', '#ff9248', need ? `${pres} / ${need}` : '—', 'encadrants aujourd\'hui', need ? (pres >= need ? 'taux tenu' : 'taux à vérifier') : 'groupe vide', need && pres < need ? 'ko' : need ? 'ok' : ''),
      stat('infirmerie', 'aid', '#48e0a0', due.total ? `${due.done} / ${due.total}` : '0', 'prises du jour', due.total ? (due.done === due.total ? 'tout est fait' : `${due.total - due.done} à donner`) : 'aucun traitement', due.total && due.done < due.total ? 'warn' : ''),
      stat('caisse', 'wallet', '#a98bff', euro0.format(T.out), 'dépensés', T.budget ? `sur ${euro0.format(T.budget)} prévus` : 'budget à saisir'),
      stat('appel', 'checks', '#3f8cff', lastA ? `${lastA.c} / ${lastA.n}` : '—', 'dernier appel', lastA ? esc(lastA.t) : 'pas encore fait'),
    ].join('');
    // aujourd'hui
    const pt = planToday(), offToday = dayIdx >= 0 ? svcRows().filter((m) => offOf(m.id).includes(dayIdx)) : [], nightToday = dayIdx >= 0 ? svcRows().filter((m) => nightOf(m.id).includes(dayIdx)) : [];
    const bdToday = kids.filter((k) => { const b = k.b && k.b.slice(5); return b && b === isoDay(today0()).slice(5); });
    const bdSoon = sortedKids().map((k) => [k, bdayInSejour(k)]).filter(([, d]) => d && d > today0()).sort((a, b) => a[1] - b[1]).slice(0, 3);
    $('#dashToday').innerHTML = `<header><h2>Aujourd'hui</h2><span>${esc(today0().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}${j >= 1 && j <= N ? ` · J${j}` : ''}</span></header>
      <div class="dt-plan">${pt ? D.slots.map((s, i) => `<div class="dt-slot"><span>${s}</span><b>${esc(pt.acts[i] || '—')}</b></div>`).join('') : `<p class="kid-empty">Rien au planning pour aujourd'hui. <button class="link-btn" data-go="planning">Ouvrir le planning</button></p>`}</div>
      <ul class="dt-list">
        ${offToday.length ? `<li>🌴 En repos : <b>${offToday.map((m) => esc(firstName(m.n))).join(', ')}</b></li>` : ''}
        ${nightToday.length ? `<li>🌙 De garde cette nuit : <b>${nightToday.map((m) => esc(firstName(m.n))).join(', ')}</b></li>` : ''}
        ${due.total ? `<li>💊 Traitements : <b>${due.done} / ${due.total}</b> prises faites <button class="link-btn" data-go="infirmerie">voir</button></li>` : ''}
        ${bdToday.length ? `<li>🎂 Joyeux anniversaire à <b>${bdToday.map((k) => esc(k.n)).join(', ')}</b> !</li>` : ''}
        ${bdSoon.length ? `<li>🎈 Prochains anniversaires : ${bdSoon.map(([k, d]) => `<b>${esc(k.n)}</b> ${esc(shortDate(d))}`).join(', ')}</li>` : ''}
      </ul>`;
    const al = dashAlerts();
    $('#dashAlerts').innerHTML = `<header><h2>Points d'attention</h2><span>${al.length ? plural(al.length, 'point') : 'tout va bien'}</span></header>` + (al.length ? `<ul class="da-list">${al.slice(0, 8).map(([tool, m]) => `<li><a href="#${tool}"><span class="da-tool" style="--c:${CAT[TOOL[tool].cat].c}">${TOOL[tool].t}</span><span>${m}</span></a></li>`).join('')}</ul>` : '<p class="da-ok">✅ Aucun point bloquant détecté. Bon séjour !</p>');
    $$('#roles button').forEach((x) => { x.setAttribute('aria-pressed', x.dataset.role === role); x.hidden = !!partageRole() && x.dataset.role !== role; });
    // cinq boutons selon le rôle ; le reste est rangé dessous
    const cinq = mesCinq(), an = dashAlerts().length;
    $('#cinq').innerHTML = cinq.map((id) => TOOL[id]).map((t) => `<a class="cq" href="#${t.id}" style="--c:${CAT[t.cat].c}"><span>${icon(t.ic)}</span><b>${t.t}</b></a>`).join('') + (vide || !an || role === 'a' ? '' : `<button type="button" class="link-btn cq-al" id="cqAl">⚠️ ${plural(an, 'point')} d'attention</button>`);
    $('#cinqChoix').innerHTML = TOOLS.filter((t) => permis(t) && duRole(t)).map((t) => `<label><input type="checkbox" value="${t.id}"${cinq.includes(t.id) ? ' checked' : ''}> ${t.t}</label>`).join('');
    const finie = N && j > N + 3 && kids.length; $('#finSejour').hidden = !finie;
    $('#dashTools').innerHTML = CATS.map(([c, n, col]) => { const l = TOOLS.filter((t) => t.cat === c && duRole(t)); return l.length ? `<section class="dt-cat" style="--c:${col}"><h2>${n}</h2><div class="dt-grid">${l.map((t) => `<a class="tool-card" href="#${t.id}"><span class="tc-ic">${icon(t.ic)}</span><b>${t.t}</b><small>${t.d}</small></a>`).join('')}</div></section>` : ''; }).join('');
  }

  $('#roles').addEventListener('click', (e) => { const b = e.target.closest('[data-role]'); if (!b || partageRole()) return; role = b.dataset.role; store.set('role', role); renderSide(); renderDash(); });

  /* ---------- Recherche (Ctrl + K) ---------- */
  const palette = $('#palette'), pIn = $('#paletteInput'), pList = $('#paletteList');
  let pRes = [], pSel = 0;
  function pRender() {
    const q = norm(pIn.value.trim());
    pRes = TOOLS.filter(permis).filter((t) => !q || norm(`${t.t} ${t.d} ${CAT[t.cat].n}`).includes(q));
    pSel = 0;
    pList.innerHTML = pRes.length ? pRes.map((t, i) => `<li data-i="${i}" class="${i === 0 ? 'on' : ''}" style="--c:${CAT[t.cat].c};--i:${Math.min(i, 12)}"><span class="pi">${icon(t.ic)}</span><div><b>${esc(t.t)}</b><small>${esc(t.d)}</small></div><span class="pt">${CAT[t.cat].n}</span></li>`).join('') : '<li class="none">Aucun outil trouvé</li>';
  }
  function pOpen() { palette.classList.add('open'); palette.setAttribute('aria-hidden', 'false'); pIn.value = ''; pRender(); setTimeout(() => pIn.focus(), 30); }
  function pClose() { palette.classList.remove('open'); palette.setAttribute('aria-hidden', 'true'); }
  function pGo(i) { const t = pRes[i]; if (!t) return; pClose(); go(t.id); }
  pIn.addEventListener('input', pRender);
  pIn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pSel = clamp(pSel + (e.key === 'ArrowDown' ? 1 : -1), 0, pRes.length - 1); $$('li', pList).forEach((l, i) => l.classList.toggle('on', i === pSel)); const on = $('li.on', pList); if (on) on.scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); pGo(pSel); }
  });
  pList.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) pGo(+li.dataset.i); });
  $('#openPalette').addEventListener('click', pOpen);
  $$('[data-pclose]').forEach((b) => b.addEventListener('click', pClose));
  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.classList.contains('open') ? pClose() : pOpen(); return; }
    if (e.key === 'Escape') { if (palette.classList.contains('open')) pClose(); else sideOpen(false); return; }
    if (!typing && e.key === '/') { e.preventDefault(); pOpen(); }
  });

  /* ---------- Séjour partagé : ce qui arrive des autres téléphones ---------- */
  const occupe = () => { const a = document.activeElement; return palette.classList.contains('open') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && $('#main').contains(a)) || $$('.tool-panel.active textarea, .tool-panel.active input[type=text]').some((x) => x.value && x.value !== x.defaultValue && !x.id.startsWith('so') && !x.id.startsWith('fa')); };
  function arrivee() {
    recharger(); (window.COLO_PLUS || []).forEach((o) => { if (o.id !== current && o.oublier) o.oublier(); });
    if (occupe()) { $('#majEquipe').hidden = false; return; } // on ne coupe jamais une saisie en cours
    $('#majEquipe').hidden = true; if (current && TOOL[current].oublier) TOOL[current].oublier();
    if (current) { if (R[current]) R[current](); updateTop(); } else renderDash();
  }
  window.addEventListener('colo:distant', arrivee);
  $('#majEquipe').addEventListener('click', () => { if (document.activeElement) document.activeElement.blur(); $('#majEquipe').hidden = true; recharger(); if (current && TOOL[current].oublier) TOOL[current].oublier(); if (current && R[current]) R[current](); else renderDash(); });
  const voyant = () => { const l = window.COFFRE.lien(), v = $('#voyant'); v.hidden = !l; if (!l) return; const e = window.COFFRE.etat(), n = window.COFFRE.enAttente(); v.textContent = e.ok === false || n ? '🟠' : '🟢'; v.setAttribute('aria-label', e.ok === false ? 'Partage : hors ligne' : n ? 'Partage : envoi en cours' : 'Partage : à jour'); v.title = v.getAttribute('aria-label'); };
  window.addEventListener('colo:etat', voyant); voyant();
  window.COLO_TOAST = toast;
  { const mot = sessionStorage.getItem('anigame:coffre-mot'); if (mot) { sessionStorage.removeItem('anigame:coffre-mot'); setTimeout(() => alert(mot), 300); } }

  /* ---------- Démarrage ---------- */
  if (!plan.start && sej.start) { plan.start = sej.start; store.set('plan', plan); }
  renderKids(); renderTeam();
  route();
})();

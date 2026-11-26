{
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const DATE = '25/11/2026', HOUR = '9:14';

/* ---------- piezas de Windows 11 ---------- */
const ICON = {
  start: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="2" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1" fill="#3fa9f5"/></svg>',
  search: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 15l6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  explorer: '<svg width="26" height="24" viewBox="0 0 26 24"><path d="M1 5a2 2 0 012-2h7l2 2.5h11a2 2 0 012 2V20a2 2 0 01-2 2H3a2 2 0 01-2-2z" fill="#f5b82e"/><path d="M1 9h24v11a2 2 0 01-2 2H3a2 2 0 01-2-2z" fill="#ffd863"/></svg>',
  edge: '<svg width="26" height="26" viewBox="0 0 26 26"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36c3f0"/><stop offset="1" stop-color="#0c59a4"/></linearGradient><linearGradient id="eg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ee08a"/><stop offset="1" stop-color="#1a9e55"/></linearGradient></defs><circle cx="13" cy="13" r="12" fill="url(#eg)"/><path d="M5 17c2 6 13 7 17 1-4 2-9 1-10-3 0-3 4-5 9-4-2-5-10-6-14-2 3-1 6 0 7 2-5 0-9 3-9 6z" fill="url(#eg2)"/></svg>',
  term: '<svg width="26" height="24" viewBox="0 0 26 24"><rect x="1" y="2" width="24" height="20" rx="3" fill="#2b2b2b" stroke="#6b6b6b"/><path d="M6 8l4 4-4 4" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 16h7" stroke="#fff" stroke-width="2"/></svg>',
  word: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="2" width="17" height="20" rx="2" fill="#41a5ee"/><rect x="2" y="6" width="12" height="12" rx="1.5" fill="#185abd"/><text x="8" y="15.5" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Segoe UI">W</text></svg>',
  excel: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="2" width="17" height="20" rx="2" fill="#21a366"/><rect x="2" y="6" width="12" height="12" rx="1.5" fill="#107c41"/><text x="8" y="15.5" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Segoe UI">X</text></svg>',
  note: '<svg width="22" height="24" viewBox="0 0 22 24"><rect x="2" y="2" width="18" height="20" rx="2" fill="#7fd0ff"/><path d="M6 8h10M6 12h10M6 16h7" stroke="#1d4e74" stroke-width="1.6"/></svg>',
  py: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2c-5 0-5 2-5 4v2h5v1H5c-2 0-3 2-3 5s1 5 3 5h2v-3c0-2 2-4 4-4h5c2 0 3-1 3-3V6c0-2-2-4-7-4z" fill="#3a76ab"/><path d="M12 22c5 0 5-2 5-4v-2h-5v-1h7c2 0 3-2 3-5s-1-5-3-5h-2v3c0 2-2 4-4 4H8c-2 0-3 1-3 3v3c0 2 2 4 7 4z" fill="#ffd43b"/></svg>',
};
const task = (active = []) => `<div class="task">${['start', 'search', 'explorer', 'edge', 'term', 'word', 'excel'].map(k => `<div class="ti ${active.includes(k) ? 'act' : ''}" data-ti="${k}" style="position:relative">${ICON[k]}</div>`).join('')}
  <div class="clock">${HOUR}<br>${DATE}</div></div>`;
const desk = (active, inner = '') => `<div class="wall"></div>
  <div class="desk-ico" style="left:22px;top:20px"><div class="g" style="background:linear-gradient(#e8eef6,#b9c6d8)"></div>Papelera de reciclaje</div>
  ${inner}${task(active)}`;
const WIN = (id, x, y, w, h, title, icon, body, cls = '') => `<div class="win ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
  <div class="tb">${ICON[icon] || ''}<div class="tt">${title}</div><div class="wb">&#8212;</div><div class="wb">&#9744;</div><div class="wb">&#10005;</div></div><div class="body">${body}</div></div>`;
const TERM = (id, x, y, w, h, inner, title = 'Windows PowerShell') => `<div class="win dark" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
  <div class="tabs"><div class="tab">${ICON.term.replace('width="26" height="24"', 'width="16" height="15"')} ${title} <span style="opacity:.6;margin-left:10px">✕</span></div><div style="color:#aaa;padding:0 10px 8px">+ ⌄</div><div style="flex:1"></div><div style="color:#ccc;display:flex;gap:28px;padding:0 14px 10px">— ☐ ✕</div></div>
  <div class="body" style="top:40px"><div class="term">${inner}</div></div></div>`;
const PS = '<span class="p">PS C:\\Users\\estudiante&gt; </span>';
const PSF = '<span class="g">(vol3) </span><span class="p">PS C:\\Forense&gt; </span>';
const cmd = (id, prompt = PS) => `<div>${prompt}<span class="c" id="${id}"></span><span class="caret"></span></div>`;
const out = (id, lines, extra = '') => `<div id="${id}" ${extra}>${lines.map(l => `<div>${l === '' ? '&nbsp;' : l}</div>`).join('')}</div>`;
const EXP = (id, x, y, w, h, path, rows, side = ['Inicio', 'Escritorio', 'Descargas', 'Documentos', 'Este equipo', 'Disco local (C:)']) => WIN(id, x, y, w, h, path.split('\\').pop() || path, 'explorer',
  `<div class="exp"><div class="addr">← → ↑ ⟳ <div class="path">${esc(path)}</div><div class="path" style="flex:0 0 220px;color:#888">Buscar</div></div>
  <div class="side">${side.map(s => `<div>${s}</div>`).join('')}</div>
  <div class="main"><div class="hdr"><div>Nombre</div><div>Fecha de modificación</div><div>Tipo</div><div style="text-align:right">Tamaño</div></div>
  ${rows.map((r, k) => `<div class="it" id="${id}-r${k}"><div>${r[3] === 'd' ? '<i class="fold"></i>' : '<i class="filei"></i>'}${esc(r[0])}</div><div>${r[1]}</div><div>${r[2]}</div><div style="text-align:right">${r[4] || ''}</div></div>`).join('')}</div></div>`);
const EDGE = (id, x, y, w, h, url, page, tab = 'Nueva pestaña') => WIN(id, x, y, w, h, tab, 'edge',
  `<div class="edge"><div class="bar1">← → ⟳ <div class="url">🔒 ${esc(url)}</div>⋯</div><div class="page">${page}</div></div>`);
const NOTE = (id, x, y, w, h, title, text) => WIN(id, x, y, w, h, title + ' - Bloc de notas', 'note', `<div class="note-w"><div style="height:34px;display:flex;gap:22px;align-items:center;padding:0 16px;font-size:14px;color:#333;border-bottom:1px solid #eee">Archivo Editar Ver</div><div class="nb" style="height:calc(100% - 34px)">${text}</div></div>`);
const tag = (id, x, y, txt, c = '') => `<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const box = (id, x, y, w, h) => `<div class="hl-box" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden"></div>`;
const answer = (id, k, v, T) => `<div class="card2 ans" id="${id}" style="opacity:0;visibility:hidden"><div class="k">✔ ${k}</div><div class="v">${v}</div></div>`;
const bgCyber = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 30%,#0f2a4a 0%,#06101f 55%,#03070f 100%)"></div>
  <svg style="position:absolute;inset:0" width="1920" height="1080"><defs><pattern id="gr" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="rgba(34,211,238,.07)" stroke-width="1"/></pattern></defs><rect width="1920" height="1080" fill="url(#gr)"/></svg>`;
const chapterCard = (n, title, sub) => `<div class="card2 chcard" id="chc" style="opacity:0;visibility:hidden"><div class="n">${n}</div><div class="ttl" style="font-size:58px;margin:10px 0 12px">${title}</div><div style="font-size:24px;color:#9fb3d6">${sub}</div></div>`;
// muestra una tarjeta de capítulo al inicio de la escena (primeros ~2.2 s) sobre el escritorio
const chapIntro = a => { a.show('#chc', 0, a.S(2.4), 'pop'); a.show('#chdim', 0, a.S(2.4)); };
const CH = (T, n, es, en, ses, sen) => `<div class="dim" id="chdim" style="opacity:0;visibility:hidden;z-index:20"></div><div style="position:absolute;inset:0;z-index:21;pointer-events:none">${chapterCard(n, T(es, en), T(ses, sen))}</div>`;
const gid = s => document.getElementById(s);
const rnd = (i, s) => { const r = Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453; return r - Math.floor(r); };
const DEC = (txt, v, seed) => { const cs = '01ABCDEF#$%&*+=/'; let o = ''; const n = txt.length; for (let i = 0; i < n; i++) { const ch = txt[i]; if (ch === ' ' || v * (n + 8) > i + 8) { o += ch; continue; } o += v <= 0 ? '&nbsp;' : `<span style="color:#22d3ee">${cs[Math.floor(rnd(i, seed) * cs.length)]}</span>`; } return o; };
const HEXR = (n, seed) => { let o = ''; for (let i = 0; i < n; i++) o += '0123456789ABCDEF'[Math.floor(rnd(i, seed) * 16)]; return o; };
const NP = 46;
const IBG = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#0d2a4d 0%,#06101f 55%,#02050c 100%)"></div>
 <div id="igrid" style="position:absolute;left:-600px;right:-600px;top:600px;height:900px;transform:perspective(700px) rotateX(64deg);transform-origin:50% 0;background-image:linear-gradient(rgba(34,211,238,.30) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(34,211,238,.30) 1.5px,transparent 1.5px);background-size:90px 90px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 25%,#000 55%,transparent 90%);mask-image:linear-gradient(to bottom,transparent 0,#000 25%,#000 55%,transparent 90%)"></div>
 <div style="position:absolute;left:0;right:0;top:590px;height:3px;background:linear-gradient(90deg,transparent,#22d3ee,transparent);box-shadow:0 0 30px #22d3ee;opacity:.6"></div>
 ${Array.from({ length: NP }, (_, i) => `<div id="ip${i}" style="position:absolute;left:${Math.round(rnd(i, 3) * 1920)}px;top:0;width:${2 + Math.round(rnd(i, 5) * 3)}px;height:${2 + Math.round(rnd(i, 5) * 3)}px;border-radius:50%;background:${i % 5 ? '#22d3ee' : '#a78bfa'};box-shadow:0 0 8px currentColor;color:#22d3ee"></div>`).join('')}
 <div id="iscan" style="position:absolute;left:0;right:0;height:140px;background:linear-gradient(to bottom,transparent,rgba(34,211,238,.06),transparent)"></div>
 <div style="position:absolute;left:40px;top:34px;width:60px;height:60px;border-left:3px solid #22d3ee;border-top:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;right:40px;top:34px;width:60px;height:60px;border-right:3px solid #22d3ee;border-top:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;left:40px;bottom:34px;width:60px;height:60px;border-left:3px solid #22d3ee;border-bottom:3px solid #22d3ee;opacity:.7"></div>
 <div style="position:absolute;right:40px;bottom:34px;width:60px;height:60px;border-right:3px solid #22d3ee;border-bottom:3px solid #22d3ee;opacity:.7"></div>`;
const HUD = T => `<div style="position:absolute;left:120px;top:52px;font:600 20px JB;letter-spacing:4px;color:#67e8f9">${window.HUDT ? window.HUDT(T) : ''}</div>
 <div style="position:absolute;right:120px;top:50px;font:600 20px JB;letter-spacing:3px;color:#e6eefc;display:flex;gap:12px;align-items:center"><span id="irec" style="width:14px;height:14px;border-radius:50%;background:#ef4444;box-shadow:0 0 14px #ef4444"></span>FORENSIC · <span id="itc">00:00</span></div>`;
const ibg = (a, t0) => {
  a.set('#igrid', 'backgroundPosition', `0 ${(a.p * 45) % 90}px`);
  for (let i = 0; i < NP; i++) { const sp = 30 + rnd(i, 7) * 70, y = (rnd(i, 9) * 1100 - a.p * sp) % 1100; a.set('#ip' + i, 'transform', `translateY(${(y < 0 ? y + 1100 : y).toFixed(1)}px)`); a.set('#ip' + i, 'opacity', (0.25 + 0.6 * Math.abs(Math.sin(a.p * (0.6 + rnd(i, 2)) + i))).toFixed(2)); }
  a.set('#iscan', 'top', `${((a.p * 180) % 1300) - 140}px`);
  a.set('#irec', 'opacity', Math.sin(a.p * 5) > 0 ? '1' : '.25');
  const t = Math.floor(t0 + a.p); const e = gid('itc'); if (e) e.textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
/* iconos vectoriales */
const IC = {
  pc: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><rect x="12" y="16" width="76" height="50" rx="5"/><path d="M40 66v12M60 66v12M28 82h44"/><path d="M24 30h30M24 40h44M24 50h22" stroke="#67e8f9" stroke-width="3" opacity=".7"/></svg>',
  ram: '<svg viewBox="0 0 100 100" width="118" height="118" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="8" y="30" width="84" height="34" rx="3"/><rect x="16" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="36" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="56" y="37" width="14" height="18" fill="#22d3ee" fill-opacity=".25"/><rect x="76" y="37" width="10" height="18" fill="#22d3ee" fill-opacity=".25"/><path d="M14 64v8M22 64v8M30 64v8M38 64v8M46 64v8M62 64v8M70 64v8M78 64v8M86 64v8" stroke="#fbbf24" stroke-width="3"/></svg>',
  seal: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><path d="M50 8l34 12v26c0 22-15 38-34 46C31 84 16 68 16 46V20z"/><path d="M38 38l-4 26M56 38l-4 26M30 46h30M28 56h30" stroke="#67e8f9" stroke-width="3.5"/></svg>',
  chain: '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="5"><rect x="8" y="34" width="46" height="30" rx="15" transform="rotate(-30 31 49)"/><rect x="46" y="36" width="46" height="30" rx="15" transform="rotate(-30 69 51)"/></svg>',
  user: c => `<svg viewBox="0 0 100 100" width="150" height="150" fill="none" stroke="${c}" stroke-width="4"><circle cx="50" cy="34" r="16"/><path d="M18 88c2-20 15-30 32-30s30 10 32 30"/></svg>`,
  power: '<svg viewBox="0 0 100 100" width="260" height="260" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round"><path d="M50 14v34"/><path d="M30 26a32 32 0 1 0 40 0"/></svg>',
  file: '<svg viewBox="0 0 100 100" width="120" height="120" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><path d="M22 8h40l18 18v66H22z"/><path d="M62 8v18h18"/><text x="51" y="70" fill="#67e8f9" stroke="none" font-family="JetBrains Mono,monospace" font-size="17" text-anchor="middle" font-weight="700">.MEM</text></svg>'
};
const NODE = (id, x, y, icon, l1, l2) => `<div id="${id}" style="position:absolute;left:${x - 120}px;top:${y - 120}px;width:240px;text-align:center;opacity:0;visibility:hidden">
  <div class="nd" style="position:relative;width:200px;height:200px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,rgba(34,211,238,.18),rgba(7,14,30,.95) 70%);border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.45),inset 0 0 30px rgba(34,211,238,.25)">${icon}
   <div id="${id}r" style="position:absolute;inset:-14px;border-radius:50%;border:2px dashed rgba(34,211,238,.55)"></div></div>
  <div style="font:700 26px Chakra;color:#fff;margin-top:20px">${l1}</div><div style="font:500 19px Plex;color:#9fb3d6;margin-top:4px">${l2}</div></div>`;

/* ---------- Lab 02 · Parte 2 · Docente ---------- */
window.HUDT = T => `LAB 02 · ${T('PARTE 2 · DOCENTE', 'PART 2 · INSTRUCTOR')}`;
const S = [];
const PCAP = 'LAB02_WIFI_GUILLE_20261123.pcapng';
const H = { md5: '200cf6107ecb3019247ef231dd61e0c0', sha1: 'c7bb6b9ff5ba5af7b9936956a412e3e0bd6bd8d7', sha256: '92f98b97f70b07ee0c86d231599187df6157004ed9db84916599845575417f65' };
const G = (x, y, w, iw, ih) => ({ x, y, w, h: w * ih / iw });
const RR = (g, fx0, fy0, fx1, fy1) => [g.x + fx0 * g.w, g.y + fy0 * g.h, (fx1 - fx0) * g.w, (fy1 - fy0) * g.h];
const MID = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
const IMG = (id, f, g, extra = '') => `<img id="${id}" src="img/${f}.jpg" style="position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;border-radius:8px;box-shadow:0 22px 60px rgba(0,0,0,.5);opacity:0;visibility:hidden;${extra}">`;
const HB = (id, r, c = '') => `<div class="hl-box ${c}" id="${id}" style="left:${r[0] - 6}px;top:${r[1] - 4}px;width:${r[2] + 12}px;height:${r[3] + 8}px;opacity:0;visibility:hidden"></div>`;
const TG = (id, x, y, txt, c = '') => `<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const KICK = (txt, y = 110) => `<div style="position:absolute;left:150px;top:${y}px;font:700 52px Chakra;color:#fff">${txt}</div>`;
const fT = (v, T) => typeof v === 'function' ? v(T) : v;
const CARD = (id, x, y, w, title, body, col = '#22d3ee') => `<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:24px 30px;opacity:0;visibility:hidden;border-color:${col}"><div style="font:700 30px Chakra;color:${col}">${title}</div><div style="font:500 22px/1.45 Plex;color:#e6eefc;margin-top:8px">${body}</div></div>`;
IC.shark = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><circle cx="44" cy="44" r="24"/><path d="M62 62l22 22" stroke-width="7" stroke-linecap="round"/><path d="M30 48l8-10 8 6 8-12" stroke="#67e8f9" stroke-width="3"/></svg>';
IC.wifi = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"><path d="M14 40a52 52 0 0 1 72 0M26 54a34 34 0 0 1 48 0M38 68a16 16 0 0 1 24 0"/><circle cx="50" cy="80" r="5" fill="#22d3ee"/></svg>';
IC.script = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linejoin="round"><rect x="14" y="14" width="72" height="72" rx="8"/><path d="M28 38l12 10-12 10M46 62h24" stroke="#67e8f9"/></svg>';
IC.cloud = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><path d="M28 72h46a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-4 38z"/><path d="M50 66V46M42 54l8-8 8 8" stroke="#67e8f9" stroke-width="3"/></svg>';
IC.chip = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="26" y="26" width="48" height="48" rx="6"/><path d="M36 14v12M50 14v12M64 14v12M36 74v12M50 74v12M64 74v12M14 36h12M14 50h12M14 64h12M74 36h12M74 50h12M74 64h12"/><text x="50" y="56" text-anchor="middle" fill="#67e8f9" stroke="none" font-size="14" font-family="JetBrains Mono,monospace" font-weight="700">NPF</text></svg>';
IC.rec = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#f87171" stroke-width="5"><circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="16" fill="#ef4444" stroke="none"/></svg>';

/* ===== 01-03 · Introducción animada ===== */
const PX = [240, 528, 816, 1104, 1392, 1680], PY = 560;
const INTRO1 = T => `${IBG}${HUD(T)}
 <div id="ta" style="position:absolute;left:0;right:0;top:330px;text-align:center;transform-origin:50% 0">
  <div style="font:600 26px JB;letter-spacing:10px;color:#67e8f9" id="tk">DIGITAL FORENSICS · UNAD</div>
  <div id="tt" style="font:700 132px/1 Chakra;color:#fff;letter-spacing:6px;margin-top:18px;text-shadow:0 0 40px rgba(34,211,238,.55)">&nbsp;</div>
  <div id="tl" style="height:4px;width:900px;margin:26px auto 0;background:linear-gradient(90deg,transparent,#22d3ee,#a78bfa,#22d3ee,transparent);box-shadow:0 0 24px #22d3ee;transform:scaleX(0)"></div>
  <div id="ts" style="font:600 40px Plex;color:#e6eefc;margin-top:26px;opacity:0">${T('Parte 2 · Docente — Captura forense de tráfico de red', 'Part 2 · Instructor — Forensic capture of network traffic')}</div></div>
 <div id="p1" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div class="card2" style="left:260px;top:300px;width:820px;height:420px;padding:0;overflow:hidden;background:#fff;border-color:#22d3ee">
   <div style="height:40px;background:#afffaf;font:500 19px JB;color:#000;display:flex;align-items:center;padding-left:16px">http.request.method == "POST"</div>
   <div id="pl1" style="font:500 17px/30px JB;color:#111;white-space:pre;padding:0 14px"></div>
   <div id="mag" style="position:absolute;left:60px;top:120px;width:130px;height:130px;border-radius:50%;border:5px solid #22d3ee;box-shadow:0 0 30px #22d3ee,inset 0 0 30px rgba(34,211,238,.35);background:rgba(34,211,238,.08)"><div style="position:absolute;right:-46px;bottom:-30px;width:60px;height:12px;background:#22d3ee;transform:rotate(45deg);border-radius:6px"></div></div></div>
  <div style="position:absolute;left:260px;top:740px;font:700 28px Chakra;color:#fff">${T('Parte 1 · El estudiante analiza la captura', 'Part 1 · The student analyzes the capture')}</div>
  <svg style="position:absolute;left:1090px;top:380px" width="200" height="200" viewBox="0 0 200 200"><path id="rarr" d="M10 170 C 60 20, 140 20, 190 110" fill="none" stroke="#a78bfa" stroke-width="6" stroke-dasharray="400" stroke-dashoffset="400" stroke-linecap="round"/></svg>
  <div id="q1" class="card2" style="left:1300px;top:330px;width:440px;padding:30px;opacity:0;visibility:hidden;border-color:#a78bfa;box-shadow:0 0 40px rgba(167,139,250,.35)"><div style="font:700 90px Chakra;color:#a78bfa;line-height:1">?</div><div style="font:700 34px/1.2 Chakra;color:#fff;margin-top:10px">${T('¿Cómo se grabó esta captura?', 'How was this capture recorded?')}</div></div></div>
 <svg id="pipe" style="position:absolute;left:0;top:0;opacity:0" width="1920" height="1080"><path id="pl" d="M${PX[0]} ${PY - 20} L${PX[5]} ${PY - 20}" stroke="#22d3ee" stroke-width="4" stroke-dasharray="1440" stroke-dashoffset="1440" style="filter:drop-shadow(0 0 8px #22d3ee)"/></svg>
 ${[0, 1, 2].map(i => `<div id="pk${i}" style="position:absolute;top:${PY - 29}px;left:0;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 20px #22d3ee,0 0 40px #22d3ee;opacity:0"></div>`).join('')}
 ${[[IC.pc, T('Preparar', 'Prepare'), T('el equipo', 'the computer')], [IC.rec, T('Grabar', 'Record'), T('el tráfico', 'the traffic')], [IC.script, T('Escenario', 'Scenario'), T('del caso', 'of the case')], [IC.seal, T('Sellar', 'Seal'), 'hashes'], [IC.chain, T('Custodiar', 'Custody'), T('cadena', 'chain')], [IC.cloud, T('Publicar', 'Publish'), 'Drive @unad']].map((n, i) => NODE('n' + i, PX[i], PY, n[0].replace(/width="1\d\d" height="1\d\d"/, 'width="86" height="86"'), n[1], n[2])).join('')}
 <div id="ph" style="position:absolute;left:0;right:0;top:200px;text-align:center;font:700 54px Chakra;color:#fff;opacity:0;visibility:hidden">${T('Cómo se preparó la evidencia', 'How the evidence was prepared')}</div>`;
const PROWS = ['42526  17:49:10  192.168.1.10  44.209.237.184  HTTP  GET /basic-auth/…', '42730  17:49:15  192.168.1.10  44.209.237.184  HTTP  POST /post', '42994  17:49:20  192.168.1.10  44.209.237.184  HTTP  GET /image/png', '43010  17:49:20  44.209.237.184  192.168.1.10  HTTP  200 OK (PNG)', '36914  17:48:55  192.168.1.10  200.21.200.10  DNS   neverssl.com', '1005   17:47:16  192.168.1.10  200.21.200.10  DNS   www.unad.edu.co', '1029   17:47:16  192.168.1.10  157.137.230.77 TLS   SNI=www.unad.edu.co', '647    17:47:01  AzureWave…    Askey…          ARP   is at 2c:3b:…', '51     17:46:44  Askey…        Broadcast       ARP   Who has …'];
S.push({ html: INTRO1, frame: a => {
  ibg(a, 0); const c1 = a.c(1), c2 = a.c(2), e2 = a.ce(2), sp = e2 - c2;
  const dv = a.prog(.03, Math.max(.06, a.c(0) + .02)); const tt = gid('tt'); if (tt) tt.innerHTML = DEC(a.T('LABORATORIO 02', 'LAB 02'), dv, Math.floor(a.p * 18));
  a.set('#tl', 'transform', `scaleX(${a.ease(a.c(0), a.c(0) + .06).toFixed(3)})`); a.set('#ts', 'opacity', a.ease(a.c(0) + .03, a.c(0) + .08).toFixed(3)); a.set('#tk', 'opacity', a.ease(0, .04).toFixed(3));
  const out = a.ease(c1 - .03, c1 + .01); a.set('#ta', 'opacity', (1 - out).toFixed(3)); a.set('#ta', 'transform', `scale(${(1 + .25 * out).toFixed(3)})`);
  a.show('#p1', c1, c2, 'up'); const k = Math.floor(a.p * 1.5); const pl = gid('pl1'); if (pl) pl.textContent = PROWS.map((r, i) => PROWS[(i + k) % PROWS.length]).join('\n');
  const mg = a.prog(c1, c2); a.set('#mag', 'transform', `translate(${(Math.sin(mg * 6.3) * 220 + 240).toFixed(0)}px,${(Math.cos(mg * 4) * 60).toFixed(0)}px)`);
  a.set('#rarr', 'strokeDashoffset', (400 * (1 - a.ease(c1 + (c2 - c1) * .5, c1 + (c2 - c1) * .8))).toFixed(0)); a.show('#q1', c1 + (c2 - c1) * .7, c2, 'pop');
  a.show('#ph', c2, null, 'up'); const ks = [.06, .3, .46, .62, .74, .86].map(f => c2 + sp * f);
  a.set('#pipe', 'opacity', a.ease(c2, c2 + .03).toFixed(3)); a.set('#pl', 'strokeDashoffset', (1440 * (1 - a.ease(ks[0], ks[5]))).toFixed(0));
  ks.forEach((kk, i) => { a.show('#n' + i, kk, null, 'pop'); a.set('#n' + i + 'r', 'transform', `rotate(${(a.p * 30 * (i % 2 ? -1 : 1)).toFixed(1)}deg)`); });
  for (let i = 0; i < 3; i++) { const f = ((a.p * .3 + i / 3) % 1); a.set('#pk' + i, 'left', `${(PX[0] + (PX[5] - PX[0]) * f - 9).toFixed(0)}px`); a.set('#pk' + i, 'opacity', a.u > ks[5] ? '1' : '0'); }
} });
const INTRO2 = T => `${IBG}${HUD(T)}
 <div id="who" style="position:absolute;inset:0">
  <div style="position:absolute;left:330px;top:330px;width:300px;text-align:center"><div style="width:240px;height:240px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.4);background:rgba(7,14,30,.9)">${IC.user('#22d3ee')}</div><div style="font:700 34px Chakra;color:#fff;margin-top:18px">${T('Docente', 'Instructor')}</div><div style="font:500 21px Plex;color:#9fb3d6">${T('prepara la evidencia', 'prepares the evidence')}</div></div>
  <div style="position:absolute;left:1290px;top:330px;width:300px;text-align:center"><div style="width:240px;height:240px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #a78bfa;box-shadow:0 0 40px rgba(167,139,250,.4);background:rgba(7,14,30,.9)">${IC.user('#a78bfa')}</div><div style="font:700 34px Chakra;color:#fff;margin-top:18px">${T('Estudiante', 'Student')}</div><div style="font:500 21px Plex;color:#9fb3d6">${T('prepara sus propias capturas', 'prepares their own captures')}</div></div>
  <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path id="bm1" d="M630 450 L840 450" stroke="#22d3ee" stroke-width="4" stroke-dasharray="14 12"/><path id="bm2" d="M1080 450 L1290 450" stroke="#a78bfa" stroke-width="4" stroke-dasharray="14 12"/></svg>
  <div style="position:absolute;left:840px;top:330px;width:240px;height:240px"><div id="cr1" style="position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:#22d3ee;border-bottom-color:#a78bfa"></div><div id="cr2" style="position:absolute;inset:26px;border-radius:50%;border:2px dashed rgba(103,232,249,.6)"></div><div style="position:absolute;inset:0;display:grid;place-items:center">${IC.wifi}</div></div></div>
 <div id="goal" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:360px;top:250px;width:520px;height:520px">
   <svg width="520" height="520" viewBox="0 0 520 520" style="position:absolute;inset:0;transform:rotate(-90deg)"><circle cx="260" cy="260" r="230" stroke="rgba(34,211,238,.15)" stroke-width="14" fill="none"/><circle id="gring" cx="260" cy="260" r="230" stroke="#22d3ee" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="1445" stroke-dashoffset="1445" style="filter:drop-shadow(0 0 12px #22d3ee)"/></svg>
   <div style="position:absolute;inset:0;display:grid;place-items:center">${IC.rec.replace('width="110" height="110"', 'width="240" height="240"')}</div></div>
  <div style="position:absolute;left:990px;top:270px;font:700 50px/1.15 Chakra;color:#fff;width:800px">${T('Grabar tráfico de red', 'Record network traffic')}</div>
  ${[[T('Documentado', 'Documented'), T('cada paso con hora y responsable', 'every step with time and owner')], [T('Sin perder evidencia', 'Without losing evidence'), T('directo al archivo final', 'straight to the final file')], [T('Defendible', 'Defensible'), T('hashes y cadena de custodia', 'hashes and chain of custody')]].map((g, i) => `<div class="card2" id="gk${i}" style="left:990px;top:${400 + i * 130}px;width:720px;padding:20px 28px;display:flex;gap:22px;align-items:center;opacity:0;visibility:hidden"><div style="width:54px;height:54px;border-radius:50%;background:#4ade80;display:grid;place-items:center;font:800 32px Plex;color:#05210f;box-shadow:0 0 20px #4ade80">✓</div><div><div style="font:700 32px Chakra;color:#fff">${g[0]}</div><div style="font:500 21px Plex;color:#9fb3d6">${g[1]}</div></div></div>`).join('')}</div>`;
S.push({ html: INTRO2, frame: a => {
  ibg(a, 24); const c1 = a.c(1), e1 = a.ce(1);
  a.show('#who', 0, c1, 'fade'); a.set('#bm1', 'strokeDashoffset', `${(-a.p * 60).toFixed(0)}`); a.set('#bm2', 'strokeDashoffset', `${(a.p * 60).toFixed(0)}`);
  a.set('#cr1', 'transform', `rotate(${(a.p * 90).toFixed(1)}deg)`); a.set('#cr2', 'transform', `rotate(${(-a.p * 40).toFixed(1)}deg)`);
  a.show('#goal', c1, null, 'pop'); a.set('#gring', 'strokeDashoffset', (1445 * (1 - a.ease(c1, e1))).toFixed(0));
  [.2, .45, .7].forEach((f, i) => a.show('#gk' + i, c1 + (e1 - c1) * f, null, 'left'));
} });
const INTRO3 = T => `${IBG}${HUD(T)}
 <div id="g0" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('1 · Conceptos de captura', '1 · Capture concepts')}</div>
  ${[[IC.chip, 'Npcap', T('controlador', 'driver')], [IC.rec, 'dumpcap', T('graba', 'records')], [IC.file.replace('.MEM', 'PCAPNG').replace('font-size="17"', 'font-size="12"'), '.pcapng', T('archivo', 'file')]].map((n, i) => `<div id="cp${i}" style="position:absolute;left:${380 + i * 460}px;top:330px;width:300px;text-align:center;opacity:0"><div style="width:220px;height:220px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #22d3ee;background:rgba(7,14,30,.9);box-shadow:0 0 40px rgba(34,211,238,.4)">${n[0]}</div><div style="font:700 32px Chakra;color:#fff;margin-top:16px">${n[1]}</div><div style="font:500 22px Plex;color:#9fb3d6">${n[2]}</div></div>`).join('')}
  ${Array.from({ length: 6 }, (_, i) => `<div id="cq${i}" style="position:absolute;top:432px;left:0;width:22px;height:14px;border-radius:4px;background:#22d3ee;box-shadow:0 0 12px #22d3ee"></div>`).join('')}</div>
 <div id="g1" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('2 · Escribir directo en el archivo', '2 · Write straight to the file')}</div>
  <div class="card2" style="left:360px;top:320px;width:1200px;padding:30px"><div style="font:600 22px Plex;color:#9fb3d6">${T('Opciones de captura → Salida → Archivo', 'Capture Options → Output → File')}</div><div style="margin-top:14px;height:60px;border-radius:8px;background:#fff;color:#111;font:500 26px JB;display:flex;align-items:center;padding-left:18px"><span id="pth"></span></div></div>
  <div class="card2" id="tmp" style="left:360px;top:560px;width:560px;padding:24px;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 28px Chakra;color:#f87171">✖ ${T('Archivo temporal', 'Temporary file')}</div><div style="font:500 21px Plex;color:#e6eefc">${T('se borra si Wireshark se cierra', 'deleted if Wireshark closes')}</div></div>
  <div class="card2" id="fin" style="left:1000px;top:560px;width:560px;padding:24px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 28px Chakra;color:#34d399">✔ ${T('Archivo final', 'Final file')}</div><div style="font:500 21px Plex;color:#e6eefc">${T('cada paquete queda en el disco', 'every packet lands on disk')}</div></div></div>
 <div id="g2" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('3 · Escenario · sellado · publicación', '3 · Scenario · sealing · publishing')}</div>
  <div style="position:absolute;left:200px;top:470px;width:1520px;height:4px;background:linear-gradient(90deg,#22d3ee,#a78bfa)"></div>
  ${['17:47:15', '17:47:35', '17:47:50', '17:48:05', '17:48:25', '17:48:40', '17:48:55', '17:49:10', '17:49:15', '17:49:20'].map((t, i) => `<div id="tk${i}" style="position:absolute;left:${200 + i * 168}px;top:${i % 2 ? 500 : 380}px;font:600 20px JB;color:${i > 6 ? '#fbbf24' : '#22d3ee'};opacity:0">${t}</div><div id="td${i}" style="position:absolute;left:${206 + i * 168}px;top:462px;width:20px;height:20px;border-radius:50%;background:${i > 6 ? '#fbbf24' : '#22d3ee'};opacity:0"></div>`).join('')}
  ${[['#', 'SHA-256', '#22d3ee'], ['🔒', T('Solo lectura', 'Read-only'), '#a78bfa'], ['☁', 'Drive @unad', '#34d399']].map((b, i) => `<div class="card2" id="sb${i}" style="left:${360 + i * 420}px;top:650px;width:380px;padding:20px 26px;display:flex;gap:16px;align-items:center;opacity:0;visibility:hidden"><span style="font:700 34px JB;color:${b[2]}">${b[0]}</span><span style="font:600 26px Plex;color:#fff">${b[1]}</span></div>`).join('')}</div>
 <div id="g3" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('4 · Lecciones aprendidas', '4 · Lessons learned')}</div>
  ${[[T('Grabaciones perdidas', 'Lost recordings'), '✖ ×2'], [T('Sin claves TLS', 'No TLS keys'), '🔑✖'], [T('2,4 % perdido', '2.4% dropped'), '📉']].map((l, i) => `<div class="card2" id="ls${i}" style="left:${300 + i * 460}px;top:360px;width:400px;height:300px;padding:30px;text-align:center;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 70px Plex;color:#fbbf24">${l[1]}</div><div style="font:700 30px Chakra;color:#fff;margin-top:20px">${l[0]}</div></div>`).join('')}</div>
 <div id="g4" style="position:absolute;inset:0;opacity:0;visibility:hidden;display:grid;place-items:center"><div id="go" style="font:700 140px Chakra;color:#fff;letter-spacing:8px;text-shadow:0 0 50px #22d3ee">&nbsp;</div></div>
 <div id="flash" style="position:absolute;inset:0;background:#e0faff;opacity:0;pointer-events:none"></div>`;
S.push({ html: INTRO3, frame: a => {
  ibg(a, 39); const c = [0, 1, 2, 3, 4].map(a.c), e4 = a.ce(4);
  a.show('#g0', .01, c[1], 'up'); for (let i = 0; i < 3; i++) a.set('#cp' + i, 'opacity', a.ease(.02 + i * .04, .05 + i * .04).toFixed(2));
  for (let i = 0; i < 6; i++) { const f = (a.p * .35 + i / 6) % 1; a.set('#cq' + i, 'left', `${(530 + 920 * f).toFixed(0)}px`); a.set('#cq' + i, 'opacity', (Math.sin(f * Math.PI) * (a.u > .12 ? 1 : 0)).toFixed(2)); }
  a.show('#g1', c[1], c[2], 'up'); const pt = 'D:\\Evidencias\\' + PCAP; a.text('#pth', pt.slice(0, Math.round(pt.length * a.prog(c[1] + .01, c[1] + (c[2] - c[1]) * .4)))); a.show('#tmp', c[1] + (c[2] - c[1]) * .5, null, 'up'); a.show('#fin', c[1] + (c[2] - c[1]) * .62, null, 'up');
  a.show('#g2', c[2], c[3], 'up'); for (let i = 0; i < 10; i++) { const k = c[2] + .01 + i * (c[3] - c[2]) * .05; a.set('#tk' + i, 'opacity', a.ease(k, k + .01).toFixed(2)); a.set('#td' + i, 'opacity', a.ease(k, k + .01).toFixed(2)); } [.6, .72, .84].forEach((f, i) => a.show('#sb' + i, c[2] + (c[3] - c[2]) * f, null, 'up'));
  a.show('#g3', c[3], c[4], 'up'); for (let i = 0; i < 3; i++) a.show('#ls' + i, c[3] + .02 + i * .03, null, 'pop');
  a.show('#g4', c[4], null, 'fade'); const go = gid('go'); if (go) go.innerHTML = DEC(a.T('COMENCEMOS', "LET'S BEGIN"), a.prog(c[4], e4), Math.floor(a.p * 18)); a.set('#go', 'transform', `scale(${(1 + .15 * a.prog(c[4], 1)).toFixed(3)})`);
  const fl = a.prog(e4 + .005, 1); a.set('#flash', 'opacity', (fl < .5 ? fl * .9 : (1 - fl) * .9).toFixed(3));
} });

/* ===== 04 · Tres piezas ===== */
S.push({ html: T => `${bgCyber}${KICK(T('A · Tres piezas trabajan juntas', 'A · Three pieces work together'), 100)}
  ${[[IC.chip, 'Npcap', T('Controlador: deja leer los paquetes de la tarjeta de red', 'Driver: lets programs read the network card packets')], [IC.rec, 'dumpcap', T('El programa que graba · Wireshark lo usa por debajo', 'The program that records · Wireshark uses it underneath')], [IC.file.replace('.MEM', 'PCAPNG').replace('font-size="17"', 'font-size="12"'), '.pcapng', T('Cada paquete con su hora en nanosegundos + datos de la grabación', 'Each packet with its time in nanoseconds + recording details')]].map((n, i) => `<div class="card2" id="p${i}" style="left:${150 + i * 560}px;top:260px;width:500px;height:440px;padding:30px;text-align:center;opacity:0;visibility:hidden"><div style="height:150px;display:grid;place-items:center">${n[0]}</div><div style="font:700 40px Chakra;color:#22d3ee;margin-top:10px">${n[1]}</div><div style="font:500 24px/1.4 Plex;color:#e6eefc;margin-top:12px">${n[2]}</div></div>`).join('')}
  ${[0, 1].map(i => `<div id="ar${i}" style="position:absolute;left:${660 + i * 560}px;top:460px;font:700 50px Plex;color:#22d3ee;opacity:0">➜</div>`).join('')}
  <div class="card2" id="rec" style="left:710px;top:760px;width:1060px;padding:20px 28px;opacity:0;visibility:hidden"><div style="font:500 22px JB;color:#e6eefc;white-space:pre" id="rl"></div></div>`,
  frame: a => { a.show('#p0', a.c(1), null, 'pop'); a.show('#ar0', a.c(2) - .02); a.show('#p1', a.c(2), null, 'pop'); a.show('#ar1', a.c(3) - .02); a.show('#p2', a.c(3), null, 'pop'); a.show('#rec', a.c(3) + .06, null, 'up');
    const n = Math.floor(a.p * 9) % 1000; a.text('#rl', `#${50100 + (n % 34)}  2026-11-23 17:51:${String(40 + n % 19).padStart(2, '0')}.${String(123456789 + n * 7919).slice(0, 9)}  ${['DNS', 'TLSv1.3', 'QUIC', 'ARP', 'TCP'][n % 5]}`); } });

/* ===== 05 · Qué se graba en Wi-Fi ===== */
S.push({ html: T => `${bgCyber}${KICK(T('¿Qué se graba en una red Wi‑Fi?', 'What is recorded on a Wi‑Fi network?'), 100)}
  <div style="position:absolute;left:820px;top:240px;width:280px;height:280px;border-radius:50%;display:grid;place-items:center;border:2px solid #22d3ee;background:rgba(7,14,30,.9);box-shadow:0 0 40px rgba(34,211,238,.4)">${IC.wifi}</div>
  ${[[300, 300, IC.pc, T('Equipo del docente', 'Instructor computer'), '#34d399', '✔ ' + T('todo lo que entra y sale', 'everything in and out')], [1380, 260, IC.pc, T('Smart TV · parlante', 'Smart TV · speaker'), '#38bdf8', '✔ ' + T('solo sus anuncios', 'only their announcements')], [1380, 560, IC.pc, T('Otro equipo', 'Another computer'), '#f87171', '✖ ' + T('su tráfico privado no', 'not its private traffic')]].map((d, i) => `<div class="card2" id="dv${i}" style="left:${d[0]}px;top:${d[1]}px;width:300px;padding:20px;text-align:center;opacity:0;visibility:hidden;border-color:${d[4]}">${d[2].replace('width="110" height="110"', 'width="80" height="80"')}<div style="font:700 24px Chakra;color:#fff">${d[3]}</div><div style="font:600 20px Plex;color:${d[4]};margin-top:6px">${d[5]}</div></div>`).join('')}
  <div class="card2" id="nf" style="left:300px;top:760px;width:1380px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 30px Chakra;color:#fbbf24">${T('Sin filtro de captura', 'No capture filter')}</div><div style="font:500 23px Plex;color:#e6eefc;margin-top:6px">${T('Lo que se descarta al grabar se pierde para siempre. Se filtra después, al analizar.', 'Whatever is discarded while recording is lost forever. You filter later, when analyzing.')}</div></div>`,
  frame: a => { for (let i = 0; i < 3; i++) a.show('#dv' + i, .04 + i * .08, null, 'pop'); a.show('#nf', a.c(1), null, 'up'); } });

/* ===== 06 · Volatilidad ===== */
const VOL = [['CPU · ' + 'registros', 'CPU · registers', 4], ['RAM', 'RAM', 38], ['Tráfico de red', 'Network traffic', 22, 1], ['Disco', 'Disk', 100]];
S.push({ html: T => `${bgCyber}${KICK(T('Orden de volatilidad · RFC 3227', 'Order of volatility · RFC 3227'), 100)}
  ${VOL.map((v, i) => `<div id="vr${i}" style="position:absolute;left:200px;top:${280 + i * 120}px;width:1500px;display:grid;grid-template-columns:330px 1fr;gap:24px;align-items:center;opacity:0"><span style="font:700 30px Plex;color:${v[3] ? '#fff' : '#cbd5e1'}">${T(v[0], v[1])}</span><div style="height:40px;border-radius:20px;background:rgba(148,163,184,.15);overflow:hidden"><div id="vb${i}" style="height:100%;width:0;border-radius:20px;background:${v[3] ? 'linear-gradient(90deg,#22d3ee,#a78bfa)' : '#475569'};box-shadow:${v[3] ? '0 0 22px #22d3ee' : 'none'}"></div></div></div>`).join('')}
  <div class="card2" id="par" style="left:200px;top:780px;width:1500px;padding:24px 30px;opacity:0;visibility:hidden"><div style="font:700 30px Chakra;color:#22d3ee">${T('En paralelo con la RAM, antes de apagar o aislar el equipo', 'In parallel with RAM, before shutting down or isolating the computer')}</div></div>`,
  frame: a => { VOL.forEach((v, i) => { const k = .03 + i * .06; a.set('#vr' + i, 'opacity', a.ease(k, k + .03).toFixed(2)); a.set('#vb' + i, 'width', `${(v[2] * a.ease(k, k + .06)).toFixed(1)}%`); }); a.set('#vb2', 'opacity', (0.6 + 0.4 * Math.abs(Math.sin(a.p * 3))).toFixed(2)); a.show('#par', a.c(1), null, 'up'); } });

/* ===== 07 · Instalar y reiniciar ===== */
const FG = G(200, 80, 900, 749, 566);
S.push({ html: T => desk(['explorer'], `${IMG('f0', 'paso-02-15-wireshark-completo', FG)}${IMG('f1', 'paso-02-16-finalizar', FG)}${HB('fb', RR(FG, .36, .5, .9, .62), 'bad')}
  <div class="card2" id="ver" style="left:1180px;top:140px;width:620px;padding:24px 30px;opacity:0;visibility:hidden"><div style="font:700 30px Chakra;color:#fff">Wireshark 4.6.10</div><div style="font:600 24px JB;color:#22d3ee;margin-top:6px">Npcap 1.88 → 1.89</div></div>
  ${CARD('rb', 1180, 380, 620, '⟳ ' + T('Reiniciar antes de grabar', 'Restart before recording'), T('Si no se reinicia tras actualizar Npcap, la captura puede fallar.', 'If you do not restart after updating Npcap, the capture can fail.'), '#f87171')}`),
  frame: a => { a.win('#f0', .02, a.c(1)); a.win('#f1', a.c(1)); a.show('#ver', .05, null, 'left'); a.show('#fb', a.c(1) + .04); a.show('#rb', a.c(2), null, 'up'); } });

/* ===== 08 · Reducir tráfico personal ===== */
const OFF = [['✉', 'Correo', 'Email'], ['💬', 'Mensajería', 'Messaging'], ['☁', 'Nube', 'Cloud'], ['♫', 'Música', 'Music']];
S.push({ html: T => `${bgCyber}${KICK(T('B · Reducir el tráfico personal', 'B · Reduce personal traffic'), 100)}
  ${OFF.map((o, i) => `<div class="card2" id="of${i}" style="left:${150 + i * 300}px;top:260px;width:260px;height:220px;padding:24px;text-align:center;opacity:0;visibility:hidden"><div style="font:400 70px Plex">${o[0]}</div><div style="font:700 28px Chakra;color:#fff;margin-top:8px">${T(o[1], o[2])}</div><div id="x${i}" style="position:absolute;left:20px;right:20px;top:105px;height:8px;background:#f87171;border-radius:4px;transform:rotate(-24deg) scaleX(0);box-shadow:0 0 14px #f87171"></div></div>`).join('')}
  ${CARD('pf', 1380, 260, 400, '🌐 ' + T('Perfil aparte', 'Separate profile'), T('Edge con un perfil del laboratorio', 'Edge with a lab profile'))}
  <div class="card2" id="nz" style="left:150px;top:560px;width:1630px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 30px Chakra;color:#fbbf24">${T('Ruido realista de fondo', 'Realistic background noise')}</div><div style="display:flex;gap:6px;align-items:flex-end;height:150px;margin-top:16px">${Array.from({ length: 60 }, (_, i) => `<div id="nb${i}" style="flex:1;background:${i % 7 ? '#475569' : '#fbbf24'};border-radius:3px;height:10%"></div>`).join('')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:12px">${T('Windows Update · telemetría · servicios en segundo plano', 'Windows Update · telemetry · background services')}</div></div>`,
  frame: a => { for (let i = 0; i < 4; i++) { a.show('#of' + i, .03 + i * .03, null, 'pop'); a.set('#x' + i, 'transform', `rotate(-24deg) scaleX(${a.ease(a.c(1) + i * .03, a.c(1) + i * .03 + .04).toFixed(2)})`); } a.show('#pf', a.c(1) + .15, null, 'left');
    a.show('#nz', a.c(2), null, 'up'); for (let i = 0; i < 60; i++) a.set('#nb' + i, 'height', `${(10 + 85 * Math.abs(Math.sin(i * .7 + a.p * 2.2)) * (i % 7 ? .5 : 1)).toFixed(0)}%`); } });

/* ===== 09 · Privacidad ===== */
const META = [['IP pública', 'Public IP'], ['Nombre del equipo', 'Computer name'], ['Smart TV · parlante', 'Smart TV · speaker'], ['Servicios de fondo', 'Background services']];
S.push({ html: T => `${bgCyber}${KICK(T('Advertencia de privacidad', 'Privacy warning'), 100)}
  <div style="position:absolute;left:150px;top:220px;font:700 30px Chakra;color:#fbbf24">👁 ${T('Metadatos visibles', 'Visible metadata')}</div>
  ${META.map((m, i) => `<div class="card2" id="m${i}" style="left:150px;top:${280 + i * 110}px;width:760px;height:90px;padding:0 28px;display:flex;align-items:center;font:600 28px Plex;opacity:0;visibility:hidden;border-color:#fbbf24">${T(m[0], m[1])}</div>`).join('')}
  <div style="position:absolute;left:1010px;top:220px;font:700 30px Chakra;color:#34d399">🔒 ${T('No hay', 'Not present')}</div>
  ${[[T('Contraseñas reales', 'Real passwords')], [T('Contenido personal', 'Personal content')]].map((m, i) => `<div class="card2" id="n${i}" style="left:1010px;top:${280 + i * 110}px;width:760px;height:90px;padding:0 28px;display:flex;align-items:center;font:600 28px Plex;opacity:0;visibility:hidden;border-color:#34d399">✔ ${m[0]} · ${T('viajó cifrado', 'traveled encrypted')}</div>`).join('')}
  ${CARD('sh', 1010, 560, 760, '@unad.edu.co', T('La evidencia se comparte solo con cuentas de la UNAD.', 'The evidence is shared only with UNAD accounts.'), '#a78bfa')}`,
  frame: a => { for (let i = 0; i < 4; i++) a.show('#m' + i, a.c(1) + i * .04, null, 'left'); for (let i = 0; i < 2; i++) a.show('#n' + i, a.c(2) + i * .05, null, 'left'); a.show('#sh', a.c(3), null, 'up'); } });

/* ===== 10 · Opciones: Entrada ===== */
const OG = G(180, 50, 1560, 1424, 757);
S.push({ html: T => desk(['term'], `<div class="card2" id="mn" style="left:600px;top:200px;width:440px;padding:8px 0;background:#fff;color:#222;opacity:0;visibility:hidden"><div style="padding:10px 20px;font:15px 'Segoe UI'" class="">${T('Interfaces…', 'Interfaces…')}</div><div style="padding:10px 20px;font:15px 'Segoe UI';background:#e8eef7">${T('Opciones…', 'Options…')} &nbsp; Ctrl+K</div><div style="padding:10px 20px;font:15px 'Segoe UI'">${T('Iniciar', 'Start')} &nbsp; Ctrl+E</div></div>
  ${IMG('w1', 'w-01-opciones-entrada', OG)}${HB('h0', RR(OG, .04, .345, .97, .375))}${HB('h1', RR(OG, .02, .785, .31, .815))}${HB('h2', RR(OG, .29, .84, .84, .875))}
  ${TG('t0', RR(OG, .37, .3, 0, 0)[0], RR(OG, 0, .3, 0, 0)[1] - 6, T('Wi‑Fi: la de la gráfica con actividad', 'Wi‑Fi: the one with graph activity'), 'g')}${TG('t2', RR(OG, .29, .885, 0, 0)[0], RR(OG, 0, .885, 0, 0)[1] + 6, T('Filtro de captura: vacío', 'Capture filter: empty'), 'v')}`),
  frame: a => { a.show('#mn', .03, a.c(1)); a.cur([[0, 900, 800], [.03, 640, 180, 1], [.08, 700, 245], [a.c(1) - .02, 700, 245, 1], [a.c(1) + .04, ...MID(RR(OG, .06, .345, .2, .375))], [a.c(1) + .08, ...MID(RR(OG, .06, .345, .2, .375)), 1], [.99, 1200, 900]]);
    a.win('#w1', a.c(1)); a.show('#h0', a.c(1) + .07); a.show('#t0', a.c(1) + .1, null, 'up'); a.show('#h1', a.c(1) + .24); a.show('#h2', a.c(1) + .32); a.show('#t2', a.c(1) + .34, null, 'up');
    a.cam([[0, 960, 540, 1], [a.c(1) + .05, 700, 300, 1.5], [a.c(1) + .22, 700, 300, 1.5], [a.c(1) + .26, 700, 700, 1.5], [.99, 700, 700, 1.5]]); } });

/* ===== 11 · Opciones: Salida ===== */
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-02-opciones-salida', OG)}
  <div id="fov" style="position:absolute;left:${RR(OG, .085, .2, .875, .245)[0]}px;top:${RR(OG, .085, .2, .875, .245)[1]}px;width:${RR(OG, .085, .2, .875, .245)[2]}px;height:${RR(OG, .085, .2, .875, .245)[3]}px;background:#fff;border-bottom:2px solid #0067c0;display:flex;align-items:center;padding-left:8px;font:400 ${OG.w * .0118}px 'Segoe UI',Plex;color:#000;opacity:0"><span id="fot"></span><span style="width:2px;height:70%;background:#000"></span></div>
  ${HB('h0', RR(OG, .085, .2, .875, .245))}${HB('h1', RR(OG, .02, .275, .3, .35))}
  <div class="card2" id="warn" style="left:200px;top:620px;width:1520px;padding:26px 34px;opacity:0;visibility:hidden;border-color:#f87171;z-index:9"><div style="font:700 32px Chakra;color:#f87171">⚠ ${T('Sin ruta: archivo temporal', 'No path: temporary file')}</div><div style="display:flex;gap:30px;align-items:center;margin-top:14px"><div id="tf" style="font:600 24px JB;color:#e6eefc;padding:12px 18px;border:2px dashed #f87171;border-radius:8px">%TEMP%\\wireshark_Wi-Fi_….pcapng</div><div style="font:500 24px Plex;color:#e6eefc">${T('Wireshark se cierra → se borra → 2 grabaciones perdidas', 'Wireshark closes → deleted → 2 recordings lost')}</div></div></div>`),
  frame: a => { a.win('#w1', 0); const pt = 'D:\\Evidencias\\LAB02_WIFI_EQUIPO_AAAAMMDD.pcapng'; a.set('#fov', 'opacity', a.u < a.c(0) + .2 ? '1' : '0'); a.text('#fot', pt.slice(0, Math.round(pt.length * a.prog(.04, a.c(0) + .16))));
    a.show('#h0', a.c(0) + .18); a.show('#h1', a.c(1) - .1); a.show('#warn', a.c(2), null, 'up'); a.set('#tf', 'opacity', a.u > a.c(3) ? (1 - a.ease(a.c(3), a.c(3) + .08)).toFixed(2) : '1');
    a.cam([[0, 900, 220, 1.5], [a.c(1) - .12, 900, 220, 1.5], [a.c(1) - .08, 500, 300, 1.6], [a.c(2) - .02, 500, 300, 1.6], [a.c(2) + .02, 960, 540, 1]]); } });

/* ===== 12 · dumpcap ===== */
const DC = '& "C:\\Program Files\\Wireshark\\dumpcap.exe"';
S.push({ html: T => desk(['term'], `${TERM('w1', 70, 60, 1780, 900, cmd('c1') + out('o1', ['1. \\Device\\NPF_{F1BE41C9-B31E-477D-8695-3968892D3F5E} (Wi-Fi)', '2. \\Device\\NPF_Loopback (Adapter for loopback traffic capture)', '…', '']) + cmd('c2') + out('o2', ["Capturing on 'Wi-Fi'", 'File: D:\\Evidencias\\LAB02_WIFI_EQUIPO_AAAAMMDD.pcapng', '<span id="pc">Packets: 0</span>']) + out('o3', ['^C', '']))}
  ${TG('t1', 1200, 150, '-D = ' + T('listar interfaces', 'list interfaces'), 'g')}${TG('t2', 1200, 330, '-i ' + T('interfaz', 'interface') + ' · -w ' + T('archivo', 'file'), 'v')}${TG('t3', 1200, 470, 'Ctrl+C = ' + T('detener', 'stop'), 'bad')}`),
  frame: a => { a.win('#w1', 0); a.type('#c1', DC + ' -D', .03, a.c(1) - .04); a.lines('#o1', a.c(1) - .03, a.c(1)); a.show('#t1', a.c(1) - .02, null, 'up');
    a.type('#c2', DC + ' -i Wi-Fi -w D:\\Evidencias\\LAB02_WIFI_EQUIPO_AAAAMMDD.pcapng', a.c(2), a.c(2) + .2); a.lines('#o2', a.c(2) + .22, a.c(2) + .25); a.show('#t2', a.c(2) + .1, null, 'up');
    a.text('#pc', 'Packets: ' + Math.round(4200 * a.prog(a.c(2) + .25, a.c(3) + .04)).toLocaleString('es-CO')); a.lines('#o3', a.c(3) + .05, a.c(3) + .06); a.show('#t3', a.c(3), null, 'up');
    a.cam([[0, 760, 260, 1.3], [a.c(2) - .02, 760, 260, 1.3], [a.c(2) + .02, 760, 420, 1.25], [.99, 760, 420, 1.25]]); } });

/* ===== 13 · Grabación en vivo ===== */
const LIVE = [['ARP', 'Who has 192.168.1.184? Tell 192.168.1.1', '#fbf4e0'], ['DNS', 'Standard query A edge.microsoft.com', '#dbeefe'], ['TLSv1.3', 'Client Hello (SNI=www.unad.edu.co)', '#ece8ff'], ['QUIC', 'Initial, DCID=…, PADDING, PING, CRYPTO', '#dbeefe'], ['TCP', '443 → 51965 [ACK] Seq=1 Ack=1441', '#e7f7e7'], ['SSDP', 'NOTIFY * HTTP/1.1', '#fbf4e0'], ['DNS', 'Standard query HTTPS www.bing.com', '#dbeefe'], ['TCP', '51977 → 443 [SYN] Seq=0', '#e7f7e7']];
S.push({ html: T => desk(['term'], `<div class="win" id="w1" style="left:80px;top:40px;width:1760px;height:940px;opacity:0;visibility:hidden;background:#fff"><div class="tb"><div class="tt">${T('Capturando de Wi-Fi', 'Capturing from Wi-Fi')}</div><div class="wb">&#8212;</div><div class="wb">&#9744;</div><div class="wb">&#10005;</div></div>
   <div class="body" style="top:44px;font:400 17px 'Segoe UI',Plex;color:#111"><div style="height:36px;background:#afffaf;margin:8px 10px;border-radius:4px;display:flex;align-items:center;padding-left:14px;color:#555">${T('Aplique un filtro de visualización…', 'Apply a display filter…')}</div>
   <div style="display:grid;grid-template-columns:110px 280px 220px 220px 120px 90px 1fr;padding:6px 14px;font-weight:600;border-bottom:1px solid #ddd"><span>No.</span><span>Time</span><span>Source</span><span>Destination</span><span>Protocol</span><span>Length</span><span>Info</span></div>
   <div id="lv" style="position:absolute;left:0;right:0;top:100px;bottom:40px;overflow:hidden"></div>
   <div style="position:absolute;left:0;right:0;bottom:0;height:40px;border-top:1px solid #ddd;display:flex;align-items:center;padding:0 16px;gap:30px;font-size:16px"><span style="color:#ef4444">● ${T('Grabando', 'Recording')}</span><span id="lp">Paquetes: 0</span><span id="lf">D:\\…\\${PCAP} · 0 MB</span></div></div></div>
  <div class="card2" id="ck" style="left:1360px;top:90px;width:420px;padding:20px 26px;opacity:0;visibility:hidden;z-index:9;text-align:center"><div style="font:600 18px Plex;color:#9fb3d6">23/11/2026 · UTC−5</div><div id="clk" style="font:700 54px JB;color:#22d3ee">17:46:41</div></div>`),
  frame: a => { a.win('#w1', 0); a.show('#ck', .02, null, 'pop'); const t = Math.floor(a.p * 4), N = Math.floor(a.p * 158);
    const s = 6401 + Math.floor(a.p * 4); const hh = 17, mm = 46 + Math.floor((41 + a.p * 4) / 60), ss = Math.floor(41 + a.p * 4) % 60; a.text('#clk', `${hh}:${mm}:${String(ss).padStart(2, '0')}`);
    const lv = gid('lv'); if (lv) { let h = ''; for (let i = 0; i < 26; i++) { const n = N + i, r = LIVE[n % 8]; h += `<div style="display:grid;grid-template-columns:110px 280px 220px 220px 120px 90px 1fr;padding:4px 14px;background:${r[2]};border-bottom:1px solid #fff;font-family:Consolas,JB,monospace;font-size:16px"><span>${n + 1}</span><span>2026-11-23 17:46:${String(41 + Math.floor(n / 40)).padStart(2, '0')}</span><span>192.168.1.${n % 3 ? 10 : 1}</span><span>${['200.21.200.10', '157.137.230.77', 'Broadcast', '190.98.161.72'][n % 4]}</span><span>${r[0]}</span><span>${60 + (n * 37) % 1200}</span><span>${r[1]}</span></div>`; } lv.innerHTML = h; }
    a.text('#lp', a.T('Paquetes: ', 'Packets: ') + (N + 26).toLocaleString('es-CO')); a.text('#lf', `D:\\…\\${PCAP} · ${((N + 26) * .0008).toFixed(2)} MB`); } });

/* ===== 14 · El guion ===== */
const BAT = ['@echo off', 'title Laboratorio 02 - Generar el trafico del caso (NO cerrar)', 'rem ==== Solo para construir el laboratorio: los estudiantes NO ejecutan esto ====', 'set "PERFIL=%LAB%\\herramientas\\perfil-edge-lab02"', 'if exist "%PERFIL%" rmdir /s /q "%PERFIL%"', 'mkdir "%PERFIL%"', 'set "SSLKEYLOGFILE=%LAB%\\evidencias_laboratorio\\RED\\claves-tls-LAB02.log"', 'set "REG=%DOC%\\registro-acciones-LAB02.txt"', 'call :marca "Inicio del guion"', 'call :marca "Edge abre https://www.unad.edu.co"', 'start "" "%EDGE%" --user-data-dir="%PERFIL%" --no-first-run https://www.unad.edu.co', 'timeout /t 20 /nobreak >nul', '…', ':marca', 'echo %date% %time%  %~1>> "%REG%"'];
S.push({ html: T => desk(['note'], `${NOTE('w1', 120, 60, 1680, 900, 'GENERAR-trafico-del-caso.bat', BAT.map((l, i) => `<span id="bl${i}">${esc(l)}</span>`).join('\n'))}
  ${TG('t0', 1300, 330, T('Perfil limpio en cada ejecución', 'Clean profile on every run'), 'g')}${TG('t1', 1300, 430, T('Registro = hoja de respuestas', 'Log = answer sheet'), 'v')}`),
  frame: a => { a.win('#w1', 0); a.lines('#w1 .nb', .02, .3); [3, 4, 5].forEach(i => a.cls('#bl' + i, 'hl', a.u > a.c(1) && a.u < a.c(1) + .25)); [7, 8, 13, 14].forEach(i => a.cls('#bl' + i, 'hl', a.u > a.c(1) + .28));
    a.show('#t0', a.c(1) + .02, a.c(1) + .27, 'up'); a.show('#t1', a.c(1) + .3, null, 'up'); a.cam([[0, 960, 540, 1], [a.c(1), 900, 380, 1.3], [.99, 900, 460, 1.3]]); } });

/* ===== 15 · Siete sitios ===== */
const SITES = [['17:47:15', 'https://www.unad.edu.co'], ['17:47:35', 'https://www.bing.com/search?q=como+enviar+archivos+sin+dejar+rastro'], ['17:47:50', 'https://wetransfer.com'], ['17:48:05', 'https://www.eltiempo.com'], ['17:48:25', 'https://www.mintic.gov.co'], ['17:48:40', 'https://github.com'], ['17:48:55', 'http://neverssl.com']];
S.push({ html: T => `${bgCyber}${KICK(T('D · Siete sitios, con pausas de 15 a 20 s', 'D · Seven sites, 15 to 20 s apart'), 100)}
  ${SITES.map((s, i) => `<div class="card2" id="s${i}" style="left:150px;top:${220 + i * 108}px;width:1620px;height:90px;padding:0 28px;display:grid;grid-template-columns:170px 1fr 120px;align-items:center;opacity:0;visibility:hidden;${i === 6 ? 'border-color:#f87171' : ''}"><b style="font:700 28px JB;color:#22d3ee">${s[0]}</b><span style="font:500 24px JB;color:#e6eefc">${s[1]}</span><span style="font:700 22px Plex;color:${i === 6 ? '#f87171' : '#34d399'};text-align:right">${i === 6 ? 'HTTP' : '🔒 HTTPS'}</span></div>`).join('')}`,
  frame: a => { for (let i = 0; i < 7; i++) a.show('#s' + i, a.c(0) + .05 + i * (a.ce(0) - a.c(0) - .08) / 7, null, 'left'); } });

/* ===== 16 · curl ===== */
const CURL = ['curl.exe -s -o NUL -u estudiante.lab02:Clave-Secreta-2026 http://httpbin.org/basic-auth/estudiante.lab02/Clave-Secreta-2026', 'curl.exe -s -o NUL -d "usuario=analista.ventas&clave=Verano2026*&destino=servidor-externo" http://httpbin.org/post', 'curl.exe -s -o "%DOC%\\archivo-descargado-referencia.png" http://httpbin.org/image/png'];
const CMDP = '<span class="p">C:\\…\\laboratorio_02\\scripts&gt; </span>';
S.push({ html: T => desk(['term'], `${TERM('w1', 70, 50, 1780, 450, cmd('c0', CMDP) + '<div>&nbsp;</div>' + cmd('c1', CMDP) + '<div>&nbsp;</div>' + cmd('c2', CMDP), T('Laboratorio 02 - Generar el tráfico del caso', 'Lab 02 - Generate the case traffic'))}
  ${[[T('Autenticación básica', 'Basic authentication'), '17:49:10'], [T('Formulario POST', 'POST form'), '17:49:15'], [T('Descarga PNG', 'PNG download'), '17:49:20']].map((c, i) => `<div class="card2" id="k${i}" style="left:${150 + i * 560}px;top:530px;width:500px;padding:20px 26px;opacity:0;visibility:hidden"><div style="font:700 26px Chakra;color:#22d3ee">${c[0]}</div><div style="font:600 22px JB;color:#e6eefc;margin-top:6px">${c[1]} · httpbin.org</div></div>`).join('')}
  ${CARD('fk', 150, 690, 1620, '⚠ ' + T('Credenciales inventadas', 'Made-up credentials'), T('Nunca grabe ni publique credenciales reales.', 'Never record or publish real credentials.'), '#f87171')}`),
  frame: a => { a.win('#w1', 0); const k = a.c(0), sp = (a.ce(0) - k) / 3; CURL.forEach((c, i) => { a.type('#c' + i, c, k + i * sp, k + (i + .8) * sp); a.show('#k' + i, k + (i + .8) * sp, null, 'up'); }); a.show('#fk', a.c(2), null, 'up');
    a.cam([[0, 960, 300, 1.15], [a.c(1) + .1, 960, 300, 1.15], [a.c(1) + .14, 960, 540, 1]]); } });

/* ===== 17 · Registro de acciones ===== */
const REG = ['Registro de acciones del caso LAB02-2026-001 (hora local UTC-5)', 'lun 23/11/2026 17:47:14,98  Inicio del guion', 'lun 23/11/2026 17:47:15,00  Edge abre https://www.unad.edu.co', 'lun 23/11/2026 17:47:35,12  Edge abre https://www.bing.com/search?q=como+enviar+archivos+sin+dejar+rastro', 'lun 23/11/2026 17:47:50,19  Edge abre https://wetransfer.com', 'lun 23/11/2026 17:48:05,16  Edge abre https://www.eltiempo.com', 'lun 23/11/2026 17:48:25,14  Edge abre https://www.mintic.gov.co', 'lun 23/11/2026 17:48:40,21  Edge abre https://github.com', 'lun 23/11/2026 17:48:55,29  Edge abre http://neverssl.com', 'lun 23/11/2026 17:49:10,15  curl: autenticacion basica HTTP (usuario estudiante.lab02)', 'lun 23/11/2026 17:49:15,15  curl: envio de formulario HTTP POST con credenciales', 'lun 23/11/2026 17:49:20,21  curl: descarga de archivo por HTTP (imagen PNG)', 'lun 23/11/2026 17:49:25,21  Fin del guion'];
S.push({ html: T => desk(['note'], `${NOTE('w1', 120, 80, 1680, 620, 'registro-acciones-LAB02.txt', REG.map((l, i) => `<span id="rl${i}">${esc(l)}</span>`).join('\n'))}
  <div class="card2" id="mt" style="left:300px;top:760px;width:1320px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 30px Chakra;color:#34d399">✔ ${T('Cada hora coincide con la captura', 'Every time matches the capture')}</div><div style="font:500 22px JB;color:#e6eefc;margin-top:8px">17:49:10 Basic → ${T('paq.', 'pkt')} 42526 · 17:49:15 POST → ${T('paq.', 'pkt')} 42730 · 17:49:20 PNG → ${T('paq.', 'pkt')} 42994</div></div>`),
  frame: a => { a.win('#w1', 0); for (let i = 1; i < 13; i++) a.cls('#rl' + i, 'hl', a.u > .05 + i * .035 && a.u < .09 + i * .035); a.show('#mt', a.c(1), null, 'up'); a.cam([[0, 960, 380, 1.15], [a.c(1) - .02, 960, 380, 1.15], [a.c(1) + .02, 960, 540, 1]]); } });

/* ===== 18 · Detener y propiedades ===== */
const PG = G(420, 40, 1080, 1232, 962);
S.push({ html: T => desk(['term'], `${IMG('p0', 'w-03-propiedades', PG)}${HB('p1', RR(PG, .01, .355, .32, .44))}${HB('p2', RR(PG, .01, .87, .32, .905))}${HB('p3', RR(PG, .3, .69, .48, .73), 'bad')}
  ${TG('t3', RR(PG, .48, .69, 0, 0)[0] + 20, RR(PG, 0, .69, 0, 0)[1], T('Limitación', 'Limitation'), 'bad')}`),
  frame: a => { a.win('#p0', 0); a.show('#p1', .05); a.show('#p2', a.c(1)); a.show('#p3', a.c(1) + .12); a.show('#t3', a.c(2), null, 'up');
    a.cam([[0, 760, 420, 1.5], [a.c(1) - .02, 760, 420, 1.5], [a.c(1) + .02, 800, 800, 1.45], [.99, 800, 800, 1.45]]); } });

/* ===== 19 · Hashes ===== */
const PSE = '<span class="p">PS D:\\…\\evidencias_laboratorio\\RED&gt; </span>';
S.push({ html: T => desk(['term'], `${TERM('w1', 70, 50, 1780, 930, cmd('c1', PSE) + out('o1', ['', 'Algorithm       Hash                                                                    Path', 'MD5             ' + H.md5.toUpperCase() + '                                 …\\' + PCAP, '']) + cmd('c2', PSE) + out('o2', ['SHA1            ' + H.sha1.toUpperCase() + '                         …\\' + PCAP, '']) + cmd('c3', PSE) + out('o3', ['SHA256          <span id="hh">' + H.sha256.toUpperCase() + '</span> …\\' + PCAP, '']) + cmd('c4', PSE))}
  ${TG('tw', 900, 640, T('= Hash (SHA256) de Wireshark', '= Wireshark Hash (SHA256)'), 'g')}${TG('tr', 900, 760, 'attrib +r → ' + T('solo lectura', 'read-only'), 'v')}`),
  frame: a => { a.win('#w1', 0); const k = a.c(0), sp = (a.ce(0) - k) / 3;
    ['MD5', 'SHA1', 'SHA256'].forEach((al, i) => { a.type('#c' + (i + 1), 'Get-FileHash .\\' + PCAP + ' -Algorithm ' + al, k + i * sp, k + (i + .6) * sp); a.lines('#o' + (i + 1), k + (i + .7) * sp, k + (i + .8) * sp); });
    a.cls('#hh', 'hl', a.u > a.c(1)); a.show('#tw', a.c(1), null, 'up'); a.type('#c4', 'attrib +r .\\' + PCAP, a.c(2), a.c(2) + .08); a.show('#tr', a.c(2) + .08, null, 'up'); } });

/* ===== 20 · .hashes.txt ===== */
const HTX = ['# Evidencia EV-01 - Caso LAB02-2026-001', '# Archivo: ' + PCAP + ' (39406988 bytes)', '# Captura: Wireshark 4.6.10 (dumpcap) + Npcap 1.89, interfaz Wi-Fi, 23/11/2026 17:46:41 a 17:51:59 (UTC-5)', '# Hashes calculados el 23/11/2026 17:55 (UTC-5)', 'MD5  ' + H.md5 + '  ' + PCAP, 'SHA1  ' + H.sha1 + '  ' + PCAP, 'SHA256  ' + H.sha256 + '  ' + PCAP];
S.push({ html: T => desk(['note'], `${NOTE('w1', 120, 120, 1680, 520, PCAP + '.hashes.txt', HTX.map((l, i) => `<span id="hl${i}">${esc(l)}</span>`).join('\n'))}
  ${CARD('st', 560, 720, 800, '🎓 ' + T('El estudiante compara su cálculo con este archivo', 'The student compares their result with this file'), '', '#a78bfa')}`),
  frame: a => { a.win('#w1', 0); [[1, a.c(0) + .1], [2, a.c(0) + .22], [3, a.c(0) + .36], [4, a.c(0) + .5], [5, a.c(0) + .5], [6, a.c(0) + .5]].forEach(([i, k]) => a.cls('#hl' + i, 'hl', a.u > k && a.u < a.c(1))); a.show('#st', a.c(1), null, 'up'); } });

/* ===== 21 · Cadena de custodia ===== */
const COC = [['Entidad', 'Institution', 'UNAD · ECBTI · Maestría en Ciberseguridad · Digital Forensics 203028123'], ['Actividad', 'Activity', 'Práctica simulada de laboratorio (no judicial)'], ['Responsable', 'Person in charge', 'Ing. Guillermo Otálora Luna'], ['Equipo de origen', 'Source computer', 'Windows 11 Home 25H2 · build 26200 · Intel Core i3-1005G1 · GUILLE'], ['Interfaz y red', 'Interface and network', 'Wi-Fi · \\Device\\NPF_{F1BE41C9-…} · 192.168.1.0/24'], ['Herramienta', 'Tool', 'Wireshark 4.6.10 (dumpcap) + Npcap 1.89 · sin filtro · snaplen 262144'], ['Zona horaria', 'Time zone', '(UTC−05:00) Bogotá'], ['Ubicación', 'Location', 'D:\\…\\evidencias_laboratorio\\RED\\ · copia en Google Drive (@unad.edu.co)']];
S.push({ html: T => `${desk(['word'], WIN('w1', 200, 30, 1520, 980, 'Cadena-de-Custodia-LAB02-2026-001.docx - Word', 'word', `<div class="wd"><div class="pg" style="width:1180px"><h3>${T('Registro de cadena de custodia · Caso LAB02-2026-001', 'Chain of custody record · Case LAB02-2026-001')}</h3>${COC.map((c, i) => `<div class="sec" id="cc${i}" style="display:grid;grid-template-columns:240px 1fr;gap:16px"><b>${T(c[0], c[1])}</b><span>${c[2]}</span></div>`).join('')}</div></div>`))}
  ${TG('nm', 1260, 120, T('Manual FGN · ISO/IEC 27037', 'FGN Manual · ISO/IEC 27037'), 'v')}`,
  frame: a => { a.win('#w1', 0); a.show('#nm', .05, null, 'up'); for (let i = 0; i < 8; i++) { const k = a.c(1) + i * (a.ce(1) - a.c(1)) / 8; a.set('#cc' + i, 'background', a.u > k && a.u < k + .07 ? 'rgba(65,165,238,.22)' : ''); } } });

/* ===== 22 · Registro de eventos ===== */
const EVT = [['23/11 17:46:41 → 17:51:59', 'Grabación de EV-01 · salida directa al archivo', 'EV-01 recording · direct output to file', T0 => T0('50.134 paq. · 1.240 perdidos', '50,134 pkts · 1,240 dropped')], ['23/11 17:55', 'MD5, SHA-1, SHA-256 · .hashes.txt', 'MD5, SHA-1, SHA-256 · .hashes.txt', 'SHA-256 = Wireshark'], ['23/11 18:07', 'Solo lectura (attrib +r)', 'Read-only (attrib +r)', T0 => T0('Atributo R', 'R attribute')], ['23/11', 'Copia a Google Drive · Artefacto_PCAP', 'Copy to Google Drive · Artefacto_PCAP', T0 => T0('hash copia = original', 'copy hash = original')], [T0 => T0('(estudiante)', '(student)'), 'Recepción, verificación y análisis', 'Receipt, verification and analysis', T0 => T0('hash calculado = registrado', 'computed hash = recorded')]];
S.push({ html: T => `${bgCyber}${KICK(T('Registro de eventos', 'Event log'), 100)}
  ${EVT.map((e, i) => `<div class="card2" id="e${i}" style="left:150px;top:${200 + i * 128}px;width:1620px;height:108px;padding:0 30px;display:grid;grid-template-columns:360px 1fr 420px;gap:20px;align-items:center;opacity:0;visibility:hidden;${i === 4 ? 'border-color:#a78bfa' : ''}"><b style="font:700 24px JB;color:#22d3ee">${fT(e[0], T)}</b><span style="font:600 25px Plex;color:#fff">${T(e[1], e[2])}</span><span style="font:500 21px JB;color:#34d399">✔ ${fT(e[3], T)}</span></div>`).join('')}`,
  frame: a => { for (let i = 0; i < 4; i++) a.show('#e' + i, .03 + i * (a.c(1) - .05) / 4, null, 'left'); a.show('#e4', a.c(1), null, 'left'); } });

/* ===== 23 · Publicar en Drive ===== */
S.push({ html: T => desk(['edge'], `${EDGE('w1', 60, 40, 1800, 960, 'drive.google.com/drive/folders/Artefacto_PCAP',
  `<div class="drive"><div class="dl"><div class="new">＋ ${T('Nuevo', 'New')}</div><div style="padding:8px 12px">${T('Mi unidad', 'My Drive')}</div></div>
   <div class="dm"><div class="crumb">${T('Mi unidad', 'My Drive')} › Artefacto_PCAP</div>
   <div class="row2 h"><div>${T('Nombre', 'Name')}</div><div>${T('Modificado', 'Modified')}</div><div>${T('Tamaño', 'Size')}</div></div>
   ${[[PCAP, '39,4 MB'], [PCAP + '.hashes.txt', '527 bytes']].map((r, i) => `<div class="row2" id="dr${i}" style="opacity:0"><div>${i ? '📄' : '🗂'}&nbsp; ${r[0]}</div><div>23 nov 2026</div><div>${r[1]}</div></div>`).join('')}</div></div>`, 'Artefacto_PCAP - Google Drive')}
   <div class="dim" id="dd" style="opacity:0;visibility:hidden;top:40px"></div>
   <div class="dlg" id="sh" style="left:560px;top:260px;width:800px;opacity:0;visibility:hidden"><h4>${T('Compartir «Artefacto_PCAP»', 'Share «Artefacto_PCAP»')}</h4><div style="margin-top:16px;font-weight:600">${T('Acceso general', 'General access')}</div><div style="display:flex;gap:16px;align-items:center;margin-top:10px;padding:12px;border-radius:8px;background:#f1f5f9"><span style="font-size:26px">🏛</span><div style="flex:1"><b>Universidad Nacional Abierta y a Distancia</b><div style="font-size:14px;color:#555">${T('Cualquier persona de este grupo con el vínculo puede ver', 'Anyone in this group with the link can view')}</div></div><b style="color:#0b57d0">${T('Lector', 'Viewer')}</b></div><div class="bt"><span class="pri">${T('Listo', 'Done')}</span></div></div>
   ${CARD('vf', 1180, 700, 640, '✔ ' + T('Copia verificada', 'Copy verified'), T('SHA-256 de la copia descargada = original', 'SHA-256 of the downloaded copy = original'), '#34d399')}`),
  frame: a => { a.win('#w1', 0); a.show('#dr0', .05); a.show('#dr1', .1); a.show('#dd', a.c(0) + .2, a.c(1)); a.show('#sh', a.c(0) + .2, a.c(1), 'pop'); a.show('#vf', a.c(1), null, 'up'); } });

/* ===== 24 · Orden de publicación ===== */
S.push({ html: T => `${bgCyber}${KICK(T('F · Orden de publicación', 'F · Publication order'), 100)}
  <div style="position:absolute;left:200px;top:560px;width:1520px;height:6px;background:linear-gradient(90deg,#22d3ee,#a78bfa);border-radius:3px"></div>
  <div style="position:absolute;left:940px;top:520px;width:6px;height:90px;background:#fbbf24"></div><div style="position:absolute;left:840px;top:630px;width:220px;text-align:center;font:700 24px Chakra;color:#fbbf24">${T('Fecha de entrega', 'Due date')}</div>
  ${CARD('b0', 200, 260, 640, '1 · ' + T('Tutorial del estudiante', 'Student tutorial'), T('Sin respuestas', 'Without answers'))}
  ${CARD('b1', 1080, 260, 640, '2 · ' + T('Versión completa', 'Full version'), T('Con la hoja de respuestas', 'With the answer sheet'), '#a78bfa')}`,
  frame: a => { a.show('#b0', .04, null, 'up'); a.show('#b1', a.c(1), null, 'up'); } });

/* ===== 25-27 · Lecciones ===== */
S.push({ html: T => `${bgCyber}${KICK(T('G · Lección 1: grabaciones perdidas', 'G · Lesson 1: lost recordings'), 100)}
  ${[0, 1].map(i => `<div class="card2" id="cr${i}" style="left:${200 + i * 420}px;top:260px;width:380px;height:240px;padding:24px;text-align:center;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 26px Chakra;color:#fff">Wireshark</div><div style="font:700 90px Plex;color:#f87171;line-height:1.2">✖</div><div style="font:500 20px Plex;color:#e6eefc">${T('se cerró solo', 'closed by itself')} · #${i + 1}</div></div>`).join('')}
  ${CARD('ca', 1080, 260, 640, T('Causa', 'Cause'), T('Sin reiniciar tras actualizar Npcap · captura en archivo temporal', 'No restart after updating Npcap · capture in a temporary file'), '#fbbf24')}
  ${CARD('fx', 200, 600, 1520, '✔ ' + T('Solución', 'Fix'), T('Reiniciar el equipo y escribir la ruta del archivo final en la pestaña Salida', 'Restart the computer and type the final file path on the Output tab'), '#34d399')}`,
  frame: a => { a.show('#cr0', a.c(1) - .04, null, 'pop'); a.show('#cr1', a.c(1) + .02, null, 'pop'); a.show('#ca', a.c(2), null, 'left'); a.show('#fx', a.c(3), null, 'up'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Lecciones 2 y 3: claves TLS y paquetes perdidos', 'Lessons 2 and 3: TLS keys and dropped packets'), 100)}
  ${CARD('k0', 150, 240, 780, '🔑 claves-tls-LAB02.log ✖', T('Edge no tomó la variable SSLKEYLOGFILE del guion. Se aceptó la captura sin descifrado.', 'Edge did not pick up the script\'s SSLKEYLOGFILE variable. The capture was accepted without decryption.'), '#f87171')}
  ${CARD('k1', 150, 520, 780, '✔ ' + T('En el futuro', 'Next time'), T('Herramientas → TLS Keylog Launcher de Wireshark', 'Wireshark Tools → TLS Keylog Launcher'), '#34d399')}
  <div class="card2" id="k2" style="left:1000px;top:240px;width:770px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 30px Chakra;color:#fbbf24">📉 1.240 ${T('perdidos', 'dropped')} · 2,4 %</div><div style="display:flex;gap:5px;align-items:flex-end;height:220px;margin-top:16px">${Array.from({ length: 40 }, (_, i) => `<div style="flex:1;border-radius:3px;background:${[12, 13, 14, 27, 28].includes(i) ? '#f87171' : '#475569'};height:${[12, 13, 14, 27, 28].includes(i) ? 95 : 20 + (i * 37) % 40}%"></div>`).join('')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:12px">${T('Ráfagas de actualizaciones de Windows', 'Bursts of Windows updates')}</div></div>`,
  frame: a => { a.show('#k0', .03, null, 'up'); a.show('#k1', a.c(2), null, 'up'); a.show('#k2', a.c(3), null, 'up'); } });
S.push({ html: T => `${bgCyber}${KICK(T('Lección general', 'General lesson'), 100)}
  ${CARD('s0', 150, 240, 780, '✖ testphp.vulnweb.com', T('Sitios de práctica que no respondían', 'Practice sites that were not responding'), '#f87171')}
  ${CARD('s1', 1000, 240, 770, '✔ httpbin.org · neverssl.com', T('Servicios públicos de prueba que sí respondieron', 'Public test services that did respond'), '#34d399')}
  <div class="card2" id="s2" style="left:150px;top:560px;width:1620px;padding:34px 40px;opacity:0;visibility:hidden;text-align:center"><div style="font:700 44px Chakra;color:#22d3ee">${T('Pruebe todo antes de la grabación definitiva', 'Test everything before the final recording')}</div><div style="font:600 30px Plex;color:#e6eefc;margin-top:12px">${T('y documente cada problema', 'and document every problem')}</div></div>`,
  frame: a => { a.show('#s0', .03, null, 'up'); a.show('#s1', .1, null, 'up'); a.show('#s2', a.c(1), null, 'pop'); } });

/* ===== 28 · Cierre ===== */
const PHOTO = `<div id="pres" class="card2" style="left:1240px;top:200px;width:520px;padding:26px;text-align:center">
  <div style="width:300px;height:300px;margin:0 auto 18px;border-radius:50%;overflow:hidden;border:3px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.45);background:radial-gradient(circle at 50% 35%,#2b4a75,#0b1b33)"><img src="img/foto.jpg" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'"></div>
  <div style="font:700 30px Chakra;color:#fff">Ing. Guillermo Otálora Luna</div>
  <div style="font:500 19px Plex;color:#9fb3d6;margin-top:6px">Digital Forensics · 203028123<br>Maestría en Ciberseguridad · UNAD</div></div>`;
const SUM = [['Grabar sin filtro y directo al archivo', 'Record without filters, straight to file'], ['Generar el escenario con registro de horas', 'Generate the scenario with a time log'], ['Sellar: 3 hashes + solo lectura', 'Seal: 3 hashes + read-only'], ['Cadena de custodia y publicación @unad', 'Chain of custody and @unad publishing'], ['Documentar las lecciones aprendidas', 'Document the lessons learned']];
S.push({ html: T => `${bgCyber}${KICK(T('Laboratorio 02 completo', 'Lab 02 complete'), 100)}
  ${SUM.map((d, i) => `<div class="card2" id="d${i}" style="left:150px;top:${230 + i * 118}px;width:980px;height:96px;display:flex;align-items:center;gap:22px;padding:0 28px;opacity:0"><div style="font:700 38px Chakra;color:#34d399">✔</div><div style="font:600 27px Plex;color:#fff">${T(d[0], d[1])}</div></div>`).join('')}
  <div id="pw" style="opacity:0">${PHOTO}</div>`,
  frame: a => { for (let i = 0; i < 5; i++) a.show('#d' + i, .03 + i * .05, null, 'left'); a.show('#pw', a.c(1), null, 'pop'); } });

/* ===== 29 · Ventana de grabación ===== */
const SC29 = { html: T => `${bgCyber}${KICK(T('La ventana de grabación', 'The recording window'), 100)}
  <div style="position:absolute;left:150px;top:420px;width:1620px;height:70px;border-radius:12px;background:rgba(148,163,184,.15)"></div>
  <div id="cap" style="position:absolute;left:150px;top:420px;width:0;height:70px;border-radius:12px;background:linear-gradient(90deg,#0e7490,#22d3ee);box-shadow:0 0 24px #22d3ee"></div>
  <div id="scn" style="position:absolute;left:${150 + 1620 * 34 / 318}px;top:400px;width:${1620 * 130 / 318}px;height:110px;border:4px solid #fbbf24;border-radius:14px;opacity:0;visibility:hidden"><div style="position:absolute;left:0;right:0;top:-46px;text-align:center;font:700 24px Chakra;color:#fbbf24">${T('Guion del caso', 'Case script')} · 17:47:15 → 17:49:25</div></div>
  <div style="position:absolute;left:150px;top:530px;font:600 26px JB;color:#22d3ee">17:46:41</div><div style="position:absolute;left:1640px;top:530px;font:600 26px JB;color:#22d3ee">17:51:59</div>
  <div class="tag v" id="pre" style="left:150px;top:600px;opacity:0;visibility:hidden">≈ 30 s ${T('antes', 'before')}</div><div class="tag v" id="post" style="left:1250px;top:600px;opacity:0;visibility:hidden">≈ 2,5 min ${T('después · tráfico residual', 'after · residual traffic')}</div>
  <div class="card2" id="hands" style="left:560px;top:700px;width:800px;padding:20px 28px;text-align:center;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 28px Chakra;color:#fbbf24">✋ ${T('No se toca el equipo', 'The computer is not touched')}</div></div>
  <div id="stop" style="position:absolute;left:1700px;top:250px;width:90px;height:90px;border-radius:14px;background:#ef4444;box-shadow:0 0 30px #ef4444;opacity:0;visibility:hidden"><div style="position:absolute;inset:26px;background:#fff;border-radius:4px"></div></div>`,
  frame: a => { a.set('#cap', 'width', `${(1620 * a.ease(.02, a.c(2))).toFixed(0)}px`); a.show('#scn', a.c(0) + .06, null, 'pop'); a.show('#pre', a.c(0) + .1, null, 'up'); a.show('#post', a.c(0) + .2, null, 'up'); a.show('#hands', a.c(1), null, 'up'); a.show('#stop', a.c(2), null, 'pop');
    a.cur([[0, 1500, 800], [a.c(2) + .02, 1745, 295], [a.c(2) + .08, 1745, 295, 1], [.99, 1745, 330]]); } };
/* ===== 30 · Hoja de respuestas ===== */
const KEY = [['P3 · Basic Auth', '42526', '17:49:10'], ['P3 · POST', '42730 · tcp.stream 381', '17:49:15'], ['P4 · PNG', '43010', '17:49:20']];
const SC30 = { html: T => `${bgCyber}${KICK(T('Hoja de respuestas', 'Answer sheet'), 100)}
  ${KEY.map((k, i) => `<div class="card2" id="ky${i}" style="left:150px;top:${230 + i * 120}px;width:1000px;height:100px;padding:0 28px;display:grid;grid-template-columns:300px 1fr 180px;align-items:center;opacity:0;visibility:hidden"><b style="font:700 26px Chakra;color:#22d3ee">${k[0]}</b><span style="font:600 26px JB;color:#fff">${T('paq.', 'pkt')} ${k[1]}</span><span style="font:500 22px JB;color:#9fb3d6">${k[2]}</span></div>`).join('')}
  <div class="card2" id="ref" style="left:150px;top:640px;width:1620px;padding:24px 30px;opacity:0;visibility:hidden"><div style="display:grid;grid-template-columns:1fr 1fr;gap:30px"><div><div style="font:600 20px Plex;color:#9fb3d6">${T('Copia de referencia del guion', 'Script reference copy')} · archivo-descargado-referencia.png</div><div style="font:600 19px JB;color:#e6eefc;margin-top:6px">SHA-256 541a1ef5373be3dc49fc542fd9a65177b664aec01c8d8608f99e6ec95577d8c1</div></div><div><div style="font:600 20px Plex;color:#9fb3d6">${T('Exportada de la captura (paq. 43010)', 'Exported from the capture (pkt 43010)')}</div><div style="font:600 19px JB;color:#e6eefc;margin-top:6px">SHA-256 541a1ef5373be3dc49fc542fd9a65177b664aec01c8d8608f99e6ec95577d8c1</div></div></div><div id="eq" style="font:700 30px Chakra;color:#34d399;margin-top:14px;opacity:0">✔ ${T('Idénticas · 8090 bytes', 'Identical · 8090 bytes')}</div></div>`,
  frame: a => { for (let i = 0; i < 3; i++) a.show('#ky' + i, a.c(1) + i * (a.c(2) - a.c(1)) / 3, null, 'left'); a.show('#ref', a.c(2), null, 'up'); a.set('#eq', 'opacity', a.ease(a.c(2) + .12, a.c(2) + .16).toFixed(2)); } };
/* ===== 31 · Verificación antes de publicar ===== */
const CHK = [['7 ' + 'sitios en DNS / SNI', '7 sites in DNS / SNI'], ['3 peticiones de curl (HTTP)', '3 curl requests (HTTP)'], ['PNG exportado = hash de referencia', 'Exported PNG = reference hash'], ['Propiedades: paquetes perdidos anotados', 'Properties: dropped packets noted']];
const SC31 = { html: T => `${bgCyber}${KICK(T('Antes de publicar: el docente hace el análisis', 'Before publishing: the instructor runs the analysis'), 100)}
  ${CHK.map((c, i) => `<div class="card2" id="ck${i}" style="left:150px;top:${240 + i * 120}px;width:1100px;height:100px;padding:0 28px;display:flex;gap:24px;align-items:center;opacity:0;visibility:hidden"><div id="cb${i}" style="width:50px;height:50px;border-radius:10px;border:3px solid #34d399;display:grid;place-items:center;font:800 32px Plex;color:#34d399"></div><span style="font:600 27px Plex;color:#fff">${T(c[0], c[1])}</span></div>`).join('')}
  <div class="card2" id="rp" style="left:1320px;top:240px;width:450px;padding:28px;opacity:0;visibility:hidden;border-color:#fbbf24;text-align:center"><div style="font:700 60px Plex;color:#fbbf24">⟳</div><div style="font:700 28px Chakra;color:#fff">${T('¿Falta algo?', 'Something missing?')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:6px">${T('Se repite la grabación', 'Repeat the recording')}</div></div>`,
  frame: a => { for (let i = 0; i < 4; i++) { const k = a.c(1) + i * (a.ce(1) - a.c(1)) / 4; a.show('#ck' + i, .03 + i * .03, null, 'left'); a.text('#cb' + i, a.u > k ? '✓' : ''); } a.show('#rp', a.c(2), null, 'pop'); } };
S.splice(13, 0, SC29); S.splice(18, 0, SC30); S.splice(24, 0, SC31);

window.SCENES = S;
}

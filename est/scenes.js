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

/* ---------- Lab 02 · Parte 1 · Estudiante ---------- */
window.HUDT = T => `LAB 02 · ${T('PARTE 1 · ESTUDIANTE', 'PART 1 · STUDENT')}`;
const S = [];
const PCAP = 'LAB02_WIFI_GUILLE_20261123.pcapng';
const SHA = '92f98b97f70b07ee0c86d231599187df6157004ed9db84916599845575417f65';
const PNG256 = '541a1ef5373be3dc49fc542fd9a65177b664aec01c8d8608f99e6ec95577d8c1';
/* imagen ubicada en el escenario: devuelve geometría para recuadros y cámara */
const G = (x, y, w, iw, ih) => ({ x, y, w, h: w * ih / iw });
const RR = (g, fx0, fy0, fx1, fy1) => [g.x + fx0 * g.w, g.y + fy0 * g.h, (fx1 - fx0) * g.w, (fy1 - fy0) * g.h];
const MID = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
const IMG = (id, f, g, extra = '') => `<img id="${id}" src="img/${f}.jpg" style="position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;border-radius:8px;box-shadow:0 22px 60px rgba(0,0,0,.5);opacity:0;visibility:hidden;${extra}">`;
const HB = (id, r, c = '') => `<div class="hl-box ${c}" id="${id}" style="left:${r[0] - 6}px;top:${r[1] - 4}px;width:${r[2] + 12}px;height:${r[3] + 8}px;opacity:0;visibility:hidden"></div>`;
const TG = (id, x, y, txt, c = '') => `<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
/* barra de filtro superpuesta a una captura de Wireshark (1512x797) */
const FBAR = (id, g) => { const r = RR(g, .007, .108, .925, .137); return `<div id="${id}" style="position:absolute;left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;background:#afffaf;display:flex;align-items:center;padding-left:${g.w * .012}px;font:400 ${g.w * .0102}px 'Segoe UI',Plex,sans-serif;color:#000;opacity:0;visibility:hidden;z-index:3"><span id="${id}t"></span><span style="display:inline-block;width:2px;height:70%;background:#000;margin-left:1px"></span></div>`; };
const MASK = (id, r) => `<div id="${id}" style="position:absolute;left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;background:#fff;opacity:0;visibility:hidden;z-index:2"></div>`;
/* escribe un filtro y revela la lista */
const filt = (a, id, mk, txt, t0, t1) => { a.show('#' + id, t0 - .005, t1 + .03); const n = Math.round(txt.length * a.prog(t0, t1)); a.text('#' + id + 't', txt.slice(0, n)); a.show('#' + mk, t0 - .005, t1 + .02); };
const WSG = G(60, 40, 1800, 1512, 797);
const LIST = RR(WSG, 0, .14, 1, .53);
const ANS = (id, x, y, w, title, rows) => `<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#34d399;z-index:8"><div style="font:700 26px Chakra;color:#34d399;margin-bottom:10px">✔ ${title}</div>${rows.map(r => `<div style="display:grid;grid-template-columns:${r.length > 2 ? '190px 1fr 210px' : '230px 1fr'};gap:14px;padding:7px 0;border-top:1px solid rgba(148,163,184,.2);font:500 21px Plex;color:#e6eefc"><b style="color:#9fb3d6;font-weight:600">${r[0]}</b><span style="font-family:JB,monospace;font-size:19px">${r[1]}</span>${r[2] ? `<span style="color:#9fb3d6;font-size:18px">${r[2]}</span>` : ''}</div>`).join('')}</div>`;
const KICK = (txt, y = 110) => `<div style="position:absolute;left:150px;top:${y}px;font:700 52px Chakra;color:#fff">${txt}</div>`;

/* ===== 01-03 · Introducción animada ===== */
const NET = [[330, 'pc'], [960, 'router'], [1590, 'cloud']];
IC.router = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><rect x="14" y="50" width="72" height="26" rx="5"/><path d="M30 50V28M70 50V28" /><path d="M22 22c8-8 16-8 16 0M62 22c8-8 16-8 16 0" stroke="#67e8f9" stroke-width="3"/><circle cx="30" cy="63" r="3" fill="#4ade80"/><circle cx="42" cy="63" r="3" fill="#4ade80"/><circle cx="54" cy="63" r="3" fill="#fbbf24"/></svg>';
IC.cloud = '<svg viewBox="0 0 100 100" width="120" height="120" fill="none" stroke="#22d3ee" stroke-width="4"><path d="M28 72h46a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-4 38z"/><path d="M38 56h24M50 44v24" stroke="#67e8f9" stroke-width="3"/></svg>';
IC.shark = '<svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke="#22d3ee" stroke-width="4"><circle cx="44" cy="44" r="24"/><path d="M62 62l22 22" stroke-width="7" stroke-linecap="round"/><path d="M30 48l8-10 8 6 8-12" stroke="#67e8f9" stroke-width="3"/></svg>';
IC.key = '<svg viewBox="0 0 100 100" width="96" height="96" fill="none" stroke="#fbbf24" stroke-width="5"><circle cx="32" cy="50" r="16"/><path d="M48 50h40M76 50v14M86 50v10"/></svg>';
IC.globe = '<svg viewBox="0 0 100 100" width="96" height="96" fill="none" stroke="#22d3ee" stroke-width="4"><circle cx="50" cy="50" r="34"/><path d="M16 50h68M50 16c14 16 14 52 0 68M50 16c-14 16-14 52 0 68"/></svg>';
IC.doc = '<svg viewBox="0 0 100 100" width="96" height="96" fill="none" stroke="#a78bfa" stroke-width="4" stroke-linejoin="round"><path d="M24 10h36l18 18v62H24z"/><path d="M60 10v18h18M34 52h32M34 64h32M34 76h20"/></svg>';
const INTRO1 = T => `${IBG}${HUD(T)}
 <div id="ta" style="position:absolute;left:0;right:0;top:330px;text-align:center;transform-origin:50% 0">
  <div style="font:600 26px JB;letter-spacing:10px;color:#67e8f9" id="tk">DIGITAL FORENSICS · UNAD</div>
  <div id="tt" style="font:700 132px/1 Chakra;color:#fff;letter-spacing:6px;margin-top:18px;text-shadow:0 0 40px rgba(34,211,238,.55)">&nbsp;</div>
  <div id="tl" style="height:4px;width:900px;margin:26px auto 0;background:linear-gradient(90deg,transparent,#22d3ee,#a78bfa,#22d3ee,transparent);box-shadow:0 0 24px #22d3ee;transform:scaleX(0)"></div>
  <div id="ts" style="font:600 40px Plex;color:#e6eefc;margin-top:26px;opacity:0">${T('Parte 1 · Estudiante — Análisis forense de tráfico de red', 'Part 1 · Student — Forensic analysis of network traffic')}</div></div>
 <div id="net" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path d="M330 400 L1590 400" stroke="#22d3ee" stroke-width="4" opacity=".6"/></svg>
  ${NET.map((n, i) => `<div style="position:absolute;left:${n[0] - 110}px;top:290px;width:220px;height:220px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,rgba(34,211,238,.18),rgba(7,14,30,.95) 70%);border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.45)">${IC[n[1]]}</div><div style="position:absolute;left:${n[0] - 160}px;top:530px;width:320px;text-align:center;font:700 26px Chakra;color:#fff">${[T('Equipo investigado', 'Investigated computer'), T('Router · Wi‑Fi', 'Router · Wi‑Fi'), 'Internet'][i]}</div>`).join('')}
  ${Array.from({ length: 8 }, (_, i) => `<div id="pp${i}" style="position:absolute;top:${i % 2 ? 386 : 404}px;left:0;width:${i % 2 ? 30 : 22}px;height:14px;border-radius:4px;background:${i % 3 ? '#22d3ee' : '#a78bfa'};box-shadow:0 0 14px currentColor;color:#22d3ee"></div>`).join('')}
  <div class="card2" id="rec" style="left:560px;top:640px;width:800px;padding:22px 30px;display:flex;align-items:center;gap:26px;opacity:0;visibility:hidden"><span style="width:22px;height:22px;border-radius:50%;background:#ef4444;box-shadow:0 0 16px #ef4444" id="rdot"></span><div style="flex:1"><div style="font:600 22px JB;color:#67e8f9">${PCAP}</div><div style="font:500 20px Plex;color:#9fb3d6;margin-top:4px">${T('Paquetes grabados', 'Packets recorded')}: <b id="pcnt" style="color:#fff;font-family:JB">0</b> · <span id="ptm" style="font-family:JB">00:00</span></div></div></div></div>
 <div id="qs" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:200px;text-align:center;font:700 54px Chakra;color:#fff">${T('Usted va a reconstruir', 'You will reconstruct')}</div>
  ${[[IC.globe, T('Sitios visitados', 'Sites visited'), T('en orden y con hora', 'in order, with times')], [IC.key, T('Credenciales', 'Credentials'), T('que viajaron sin cifrar', 'sent unencrypted')], [IC.doc, T('Archivo descargado', 'Downloaded file'), T('recuperado y con hash', 'recovered, with hash')]].map((q, i) => `<div class="card2" id="q${i}" style="left:${250 + i * 500}px;top:360px;width:420px;height:400px;padding:34px;text-align:center;opacity:0;visibility:hidden"><div style="height:140px;display:grid;place-items:center">${q[0]}</div><div style="font:700 36px Chakra;color:#fff;margin-top:20px">${q[1]}</div><div style="font:500 24px Plex;color:#9fb3d6;margin-top:10px">${q[2]}</div></div>`).join('')}</div>`;
S.push({ html: INTRO1, frame: a => {
  ibg(a, 0); const c1 = a.c(1), c2 = a.c(2);
  const dv = a.prog(.03, Math.max(.06, a.c(0) + .02)); const tt = gid('tt'); if (tt) tt.innerHTML = DEC(a.T('LABORATORIO 02', 'LAB 02'), dv, Math.floor(a.p * 18));
  a.set('#tl', 'transform', `scaleX(${a.ease(a.c(0), a.c(0) + .06).toFixed(3)})`); a.set('#ts', 'opacity', a.ease(a.c(0) + .03, a.c(0) + .08).toFixed(3)); a.set('#tk', 'opacity', a.ease(0, .04).toFixed(3));
  const out = a.ease(c1 - .03, c1 + .01); a.set('#ta', 'opacity', (1 - out).toFixed(3)); a.set('#ta', 'transform', `scale(${(1 + .25 * out).toFixed(3)})`);
  a.show('#net', c1, c2, 'fade');
  for (let i = 0; i < 8; i++) { const f = (a.p * (.32 + i * .02) + i / 8) % 1, dir = i % 2; a.set('#pp' + i, 'left', `${(dir ? 1590 - 1260 * f : 330 + 1260 * f).toFixed(0)}px`); a.set('#pp' + i, 'opacity', (Math.sin(f * Math.PI)).toFixed(2)); }
  a.show('#rec', c1 + (c2 - c1) * .25, null, 'up'); const rp = a.prog(c1 + (c2 - c1) * .25, c2 - .01);
  a.text('#pcnt', Math.round(50134 * rp).toLocaleString('es-CO')); const sec = Math.round(317 * rp); a.text('#ptm', `0${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`); a.set('#rdot', 'opacity', Math.sin(a.p * 6) > 0 ? '1' : '.3');
  a.show('#qs', c2, null, 'fade'); const sp = a.ce(2) - c2; [.3, .55, .8].forEach((f, i) => a.show('#q' + i, c2 + sp * f, null, 'pop'));
} });
const STEPS5 = [[IC.seal, 'Verificar', 'Verify', 'SHA-256'], [IC.file, 'Abrir', 'Open', 'Wireshark'], [IC.shark, 'Filtrar', 'Filter', 'dns · http · tls'], [IC.key, 'Encontrar', 'Find', T0 => T0('paquete · hora', 'packet · time')], [IC.doc, 'Informe', 'Report', T0 => T0('con evidencia', 'with evidence')]];
const INTRO2 = T => `${IBG}${HUD(T)}
 <div id="hand" style="position:absolute;inset:0">
  <div style="position:absolute;left:300px;top:300px;width:300px;text-align:center"><div style="width:220px;height:220px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #22d3ee;box-shadow:0 0 40px rgba(34,211,238,.4);background:rgba(7,14,30,.9)">${IC.user('#22d3ee')}</div><div style="font:700 32px Chakra;color:#fff;margin-top:16px">${T('Docente', 'Instructor')}</div><div style="font:500 21px Plex;color:#9fb3d6">${T('ya grabó el tráfico', 'already recorded the traffic')}</div></div>
  <div style="position:absolute;left:1320px;top:300px;width:300px;text-align:center"><div style="width:220px;height:220px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:2px solid #a78bfa;box-shadow:0 0 40px rgba(167,139,250,.4);background:rgba(7,14,30,.9)">${IC.user('#a78bfa')}</div><div style="font:700 32px Chakra;color:#fff;margin-top:16px">${T('Usted', 'You')}</div><div style="font:500 21px Plex;color:#9fb3d6">${T('investiga', 'investigate')}</div></div>
  <div id="fly" class="card2" style="left:640px;top:340px;width:250px;padding:18px;text-align:center">${IC.file}<div style="font:600 17px JB;color:#67e8f9;margin-top:6px">.pcapng · 39 MB</div></div></div>
 <div id="flow" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:220px;text-align:center;font:700 52px Chakra;color:#fff">${T('Como un investigador', 'Like an investigator')}</div>
  <svg style="position:absolute;left:0;top:0" width="1920" height="1080"><path id="fl" d="M260 540 L1660 540" stroke="#22d3ee" stroke-width="4" stroke-dasharray="1400" stroke-dashoffset="1400" style="filter:drop-shadow(0 0 8px #22d3ee)"/></svg>
  ${STEPS5.map((s, i) => NODE('st' + i, 260 + i * 350, 560, s[0].replace(/width="\d+" height="\d+"/, 'width="96" height="96"'), T(s[1], s[2]), typeof s[3] === 'function' ? s[3](T) : s[3])).join('')}</div>`;
S.push({ html: INTRO2, frame: a => {
  ibg(a, 21); const c1 = a.c(1), e1 = a.ce(1);
  a.show('#hand', 0, c1); const fx = a.ease(.08, c1 - .06); a.set('#fly', 'transform', `translate(${(fx * 420).toFixed(0)}px,${(-Math.sin(fx * Math.PI) * 80).toFixed(0)}px) rotate(${(fx * 8 - 4).toFixed(1)}deg)`);
  a.show('#flow', c1, null, 'fade'); const sp = e1 - c1; a.set('#fl', 'strokeDashoffset', (1400 * (1 - a.ease(c1 + sp * .1, c1 + sp * .9))).toFixed(0));
  for (let i = 0; i < 5; i++) { a.show('#st' + i, c1 + sp * (.1 + i * .19), null, 'pop'); a.set('#st' + i + 'r', 'transform', `rotate(${(a.p * 30 * (i % 2 ? -1 : 1)).toFixed(1)}deg)`); }
} });
const LAYERS = [['Ethernet', 'MAC', '#38bdf8'], ['IP', T0 => T0('origen → destino', 'source → destination'), '#22d3ee'], ['TCP / UDP', T0 => T0('puertos', 'ports'), '#a78bfa'], [T0 => T0('Datos', 'Data'), 'DNS · HTTP · TLS', '#4ade80']];
const SIXQ = [['P1', 'Equipo', 'Computer'], ['P2', 'Navegación', 'Browsing'], ['P3', 'Credenciales', 'Credentials'], ['P4', 'Archivo', 'File'], ['P5', 'Cifrado', 'Encryption'], ['P6', 'Volumen', 'Volume']];
const fT = (v, T) => typeof v === 'function' ? v(T) : v;
const INTRO3 = T => `${IBG}${HUD(T)}
 <div id="g0" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('1 · Lo mínimo de redes', '1 · Networking basics')}</div>
  ${LAYERS.map((l, i) => `<div id="ly${i}" style="position:absolute;left:${560 + i * 50}px;top:${300 + i * 60}px;width:${800 - i * 100}px;height:${520 - i * 120}px;border:3px solid ${l[2]};border-radius:16px;background:rgba(7,14,30,.75);box-shadow:0 0 30px ${l[2]}55;opacity:0"><div style="padding:10px 18px;font:700 26px Chakra;color:${l[2]}">${fT(l[0], T)} <span style="font:500 20px Plex;color:#9fb3d6">· ${fT(l[1], T)}</span></div></div>`).join('')}</div>
 <div id="g1" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('2 · Verificar e instalar', '2 · Verify and install')}</div>
  <div class="card2" style="left:260px;top:330px;width:640px;padding:28px"><div style="font:600 22px JB;color:#9fb3d6">SHA-256</div><div id="hx" style="font:600 22px/1.5 JB;color:#67e8f9;word-break:break-all;margin-top:8px"></div><div id="hok" style="font:700 34px Chakra;color:#34d399;margin-top:14px;opacity:0">✔ ${T('Coincide', 'It matches')}</div></div>
  <div class="card2" style="left:1020px;top:330px;width:640px;padding:28px"><div style="display:flex;gap:20px;align-items:center">${IC.shark}<div><div style="font:700 32px Chakra;color:#fff">Wireshark 4.6.10</div><div style="font:500 20px Plex;color:#9fb3d6">+ Npcap 1.89</div></div></div><div style="margin-top:24px;height:22px;border-radius:11px;background:rgba(148,163,184,.2);overflow:hidden"><div id="ibar" style="height:100%;width:0;background:linear-gradient(90deg,#22d3ee,#a78bfa)"></div></div></div></div>
 <div id="g2" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('3 · Seis preguntas, seis pruebas', '3 · Six questions, six proofs')}</div>
  ${SIXQ.map((q, i) => `<div class="card2" id="sq${i}" style="left:${330 + (i % 3) * 440}px;top:${300 + Math.floor(i / 3) * 250}px;width:400px;height:210px;padding:26px;opacity:0;visibility:hidden"><div style="font:700 50px Chakra;color:#22d3ee">${q[0]}</div><div style="font:700 32px Chakra;color:#fff;margin-top:8px">${T(q[1], q[2])}</div><div style="font:500 19px JB;color:#9fb3d6;margin-top:10px">${T('filtro · paquete · hora', 'filter · packet · time')}</div></div>`).join('')}</div>
 <div id="g3" style="position:absolute;inset:0;opacity:0;visibility:hidden">
  <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 52px Chakra;color:#fff">${T('4 · El informe', '4 · The report')}</div>
  <div class="card2" style="left:660px;top:280px;width:600px;height:560px;padding:34px;background:#f8fafc;border-color:#a78bfa"><div style="font:700 26px Plex;color:#0f172a">${T('Informe forense · LAB02-2026-001', 'Forensic report · LAB02-2026-001')}</div>${Array.from({ length: 9 }, (_, i) => `<div id="rl${i}" style="height:16px;margin-top:22px;border-radius:8px;background:${i % 3 === 0 ? '#93c5fd' : '#cbd5e1'};width:0"></div>`).join('')}</div></div>
 <div id="g4" style="position:absolute;inset:0;opacity:0;visibility:hidden;display:grid;place-items:center"><div id="go" style="font:700 140px Chakra;color:#fff;letter-spacing:8px;text-shadow:0 0 50px #22d3ee">&nbsp;</div></div>
 <div id="flash" style="position:absolute;inset:0;background:#e0faff;opacity:0;pointer-events:none"></div>`;
S.push({ html: INTRO3, frame: a => {
  ibg(a, 36); const c = [0, 1, 2, 3, 4].map(a.c), e4 = a.ce(4);
  a.show('#g0', .01, c[1], 'up'); for (let i = 0; i < 4; i++) { const k = .02 + i * (c[1] - .04) / 5; a.set('#ly' + i, 'opacity', a.ease(k, k + .03).toFixed(3)); a.set('#ly' + i, 'transform', `translateY(${((1 - a.ease(k, k + .03)) * 30).toFixed(0)}px)`); }
  a.show('#g1', c[1], c[2], 'up'); const hp = a.prog(c[1] + .01, c[1] + (c[2] - c[1]) * .5), hx = gid('hx'); if (hx) hx.textContent = hp < 1 ? HEXR(64, Math.floor(a.p * 14)) : SHA; a.set('#hok', 'opacity', hp >= 1 ? '1' : '0'); a.set('#ibar', 'width', `${(a.prog(c[1] + .02, c[2] - .02) * 100).toFixed(1)}%`);
  a.show('#g2', c[2], c[3], 'up'); for (let i = 0; i < 6; i++) a.show('#sq' + i, c[2] + (c[3] - c[2]) * (.05 + i * .12), null, 'pop');
  a.show('#g3', c[3], c[4], 'up'); for (let i = 0; i < 9; i++) a.set('#rl' + i, 'width', `${(a.ease(c[3] + i * .01, c[3] + i * .01 + .03) * (i % 3 === 0 ? 60 : 95)).toFixed(0)}%`);
  a.show('#g4', c[4], null, 'fade'); const go = gid('go'); if (go) go.innerHTML = DEC(a.T('COMENCEMOS', "LET'S BEGIN"), a.prog(c[4], e4), Math.floor(a.p * 18)); a.set('#go', 'transform', `scale(${(1 + .15 * a.prog(c[4], 1)).toFixed(3)})`);
  const fl = a.prog(e4 + .005, 1); a.set('#flash', 'opacity', (fl < .5 ? fl * .9 : (1 - fl) * .9).toFixed(3));
} });

/* ===== 04 · Paquetes y sobres ===== */
S.push({ html: T => `${bgCyber}${KICK(T('Paquetes: cartas dentro de sobres', 'Packets: letters inside envelopes'), 100)}
  <div id="blk" class="card2" style="left:150px;top:300px;width:520px;height:120px;display:grid;place-items:center;font:700 30px Chakra;color:#fff;background:linear-gradient(90deg,#0e7490,#6d28d9)">${T('Datos completos', 'Complete data')}</div>
  ${Array.from({ length: 6 }, (_, i) => `<div id="pk${i}" class="card2" style="left:${150 + i * 88}px;top:300px;width:80px;height:120px;display:grid;place-items:center;font:700 22px JB;color:#fff;background:${['#0e7490', '#155e75', '#1e40af', '#3730a3', '#5b21b6', '#6d28d9'][i]};opacity:0">#${i + 1}</div>`).join('')}
  ${LAYERS.map((l, i) => `<div id="en${i}" style="position:absolute;left:${880 + i * 60}px;top:${250 + i * 80}px;width:${860 - i * 120}px;height:${640 - i * 160}px;border:3px solid ${l[2]};border-radius:18px;background:rgba(7,14,30,.82);box-shadow:0 0 34px ${l[2]}55;opacity:0"><div style="padding:14px 22px;font:700 30px Chakra;color:${l[2]}">${fT(l[0], T)}</div><div style="position:absolute;right:22px;top:16px;font:600 22px JB;color:#e6eefc">${[T('MAC origen → MAC destino', 'Source MAC → dest MAC'), T('IP origen → IP destino', 'Source IP → dest IP'), T('puerto origen → puerto destino', 'source port → dest port'), 'DNS · HTTP · TLS…'][i]}</div></div>`).join('')}
  <div class="tag g" id="wsk" style="left:880px;top:190px;font-size:24px;opacity:0;visibility:hidden">🔍 ${T('Wireshark abre cada sobre y muestra qué dice', 'Wireshark opens each envelope and shows what it says')}</div>`,
  frame: a => {
    const sp = a.ease(.04, a.c(1) - .02); a.set('#blk', 'opacity', (1 - sp).toFixed(2));
    for (let i = 0; i < 6; i++) { a.set('#pk' + i, 'opacity', sp.toFixed(2)); a.set('#pk' + i, 'transform', `translate(${(sp * i * 12).toFixed(0)}px,${(sp * (i % 2 ? 40 : -10)).toFixed(0)}px)`); }
    for (let i = 0; i < 4; i++) { const k = a.c(i + 1) + (i === 0 ? .0 : 0); const k2 = i === 0 ? a.c(1) : a.c(i + 1); a.set('#en' + i, 'opacity', a.ease(k2, k2 + .03).toFixed(3)); }
    const op = a.ease(a.c(6), a.c(6) + .08); for (let i = 0; i < 4; i++) a.set('#en' + i, 'transform', `translate(${(op * i * 40).toFixed(0)}px,${(op * i * 22).toFixed(0)}px)`);
    a.show('#wsk', a.c(6), null, 'up');
  } });

/* ===== 05 · Direcciones ===== */
const ADDR = [['MAC', 'a4:5e:60:12:34:56', 'Tarjeta de red física · solo red local', 'Physical network card · local network only', 'Número de serie del buzón', 'Mailbox serial number'], ['IP privada', '192.168.1.25', 'El equipo dentro de la casa u oficina', 'The computer inside the home or office', 'Número de apartamento', 'Apartment number', 'Private IP'], ['Puerta de enlace', '192.168.1.1', 'El router: por donde todo sale a internet', 'The router: where everything goes out', 'Portería del edificio', 'Building lobby', 'Gateway'], ['IP pública', T0 => T0('(la del router)', '(the router\'s)'), 'Cómo aparece la red en internet (NAT)', 'How the network shows on the internet (NAT)', 'Dirección del edificio', 'Building address', 'Public IP']];
S.push({ html: T => `${bgCyber}${KICK(T('Las direcciones que debe distinguir', 'The addresses you must tell apart'), 100)}
  ${ADDR.map((d, i) => `<div class="card2" id="ad${i}" style="left:150px;top:${230 + i * 190}px;width:1620px;height:160px;padding:22px 30px;display:grid;grid-template-columns:300px 320px 1fr 340px;gap:24px;align-items:center;opacity:0;visibility:hidden"><div style="font:700 34px Chakra;color:#22d3ee">${T(d[0], d[6] || d[0])}</div><div style="font:600 24px JB;color:#fff">${fT(d[1], T)}</div><div style="font:500 24px Plex;color:#e6eefc">${T(d[2], d[3])}</div><div style="font:500 22px Plex;color:#fbbf24">🏢 ${T(d[4], d[5])}</div></div>`).join('')}`,
  frame: a => { for (let i = 0; i < 4; i++) a.show('#ad' + i, a.c(i + 1) - .01, null, 'left'); } });

/* ===== 06 · Puertos y qué se ve ===== */
const PROT = [['ARP', '—', '✔'], ['DNS', 'UDP 53', '✔'], ['HTTP', 'TCP 80', '✔'], ['HTTPS · TLS', 'TCP 443', '🔒'], ['QUIC', 'UDP 443', '🔒']];
S.push({ html: T => `${bgCyber}${KICK(T('Puertos, protocolos y qué se ve', 'Ports, protocols and what is visible'), 100)}
  ${PROT.map((p, i) => `<div class="card2" id="pr${i}" style="left:150px;top:${230 + i * 92}px;width:620px;height:76px;padding:0 26px;display:grid;grid-template-columns:240px 200px 1fr;align-items:center;opacity:0;visibility:hidden"><b style="font:700 26px Chakra;color:#fff">${p[0]}</b><span style="font:500 22px JB;color:#9fb3d6">${p[1]}</span><span style="font:700 28px Plex;color:${p[2] === '✔' ? '#34d399' : '#fbbf24'};text-align:right">${p[2]}</span></div>`).join('')}
  <div class="card2" id="ch" style="left:860px;top:230px;width:900px;height:300px;padding:26px 30px;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 30px Chakra;color:#f87171">HTTP · ${T('texto plano', 'plain text')}</div><div style="font:500 23px/1.6 JB;color:#e6eefc;margin-top:14px">POST /login HTTP/1.1<br>Host: www.ejemplo.com<br><span style="background:rgba(248,113,113,.3)">usuario=ana&amp;clave=1234</span></div></div>
  <div class="card2" id="cs" style="left:860px;top:560px;width:900px;height:300px;padding:26px 30px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 30px Chakra;color:#34d399">HTTPS · ${T('cifrado', 'encrypted')} 🔒</div><div style="font:500 23px/1.6 JB;color:#64748b;margin-top:14px;word-break:break-all" id="enc"></div><div style="font:600 22px Plex;color:#fbbf24;margin-top:10px">${T('Visible', 'Visible')}: SNI = www.ejemplo.com · IP · ${T('tamaño', 'size')}</div></div>`,
  frame: a => { for (let i = 0; i < 5; i++) a.show('#pr' + i, .02 + i * .04, null, 'left'); a.show('#ch', a.c(2), null, 'up'); a.show('#cs', a.c(3), null, 'up'); a.text('#enc', HEXR(96, Math.floor(a.p * 8)).replace(/(.{4})/g, '$1 ')); } });

/* ===== 07 · Qué pasa al abrir una web ===== */
const SEQ = [['DNS', T0 => T0('¿IP de www.ejemplo.com?', 'IP of www.ejemplo.com?'), 0, 1], ['DNS', '93.184.216.34', 1, 0], ['TCP', 'SYN →  SYN-ACK  → ACK', 0, 2], ['TLS', 'Client Hello · SNI=www.ejemplo.com', 0, 2], ['HTTP', 'GET / · POST', 0, 2]];
S.push({ html: T => `${bgCyber}${KICK(T('¿Qué pasa al abrir una página web?', 'What happens when you open a web page?'), 90)}
  ${[[T('Navegador', 'Browser'), 300], ['DNS', 960], [T('Servidor web', 'Web server'), 1620]].map((n, i) => `<div class="card2" style="left:${n[1] - 150}px;top:200px;width:300px;padding:18px;text-align:center;font:700 28px Chakra">${n[0]}</div><div style="position:absolute;left:${n[1] - 2}px;top:270px;width:4px;height:700px;background:rgba(34,211,238,.25)"></div>`).join('')}
  ${SEQ.map((s, i) => { const X = [300, 960, 1620]; const x0 = X[s[2]], x1 = X[s[3]]; const L = Math.min(x0, x1), W = Math.abs(x1 - x0); return `<div id="sq${i}" style="position:absolute;left:${L}px;top:${330 + i * 125}px;width:${W}px;opacity:0"><div id="sl${i}" style="height:4px;background:${['#38bdf8', '#38bdf8', '#a78bfa', '#fbbf24', '#4ade80'][i]};transform-origin:${x1 > x0 ? 'left' : 'right'};box-shadow:0 0 12px currentColor"></div><div style="position:absolute;${x1 > x0 ? 'right:-12px' : 'left:-12px'};top:-10px;width:0;height:0;border-top:12px solid transparent;border-bottom:12px solid transparent;${x1 > x0 ? 'border-left:18px solid' : 'border-right:18px solid'} ${['#38bdf8', '#38bdf8', '#a78bfa', '#fbbf24', '#4ade80'][i]}"></div><div style="position:absolute;left:0;right:0;top:-46px;text-align:center;font:600 22px JB;color:#e6eefc"><b style="color:${['#38bdf8', '#38bdf8', '#a78bfa', '#fbbf24', '#4ade80'][i]}">${s[0]}</b> · ${fT(s[1], T)}</div></div>`; }).join('')}
  <div class="card2" id="tr" style="left:1100px;top:96px;width:720px;padding:16px 26px;text-align:center;font:600 24px Plex;color:#fbbf24;opacity:0;visibility:hidden">👣 ${T('Rastros: consulta DNS · SNI · IP · hora', 'Traces: DNS query · SNI · IP · time')}</div>`,
  frame: a => { const ks = [a.c(1), a.c(1) + .06, a.c(2), a.c(3), a.c(4)]; ks.forEach((k, i) => { a.set('#sq' + i, 'opacity', a.ease(k, k + .02).toFixed(2)); a.set('#sl' + i, 'transform', `scaleX(${a.ease(k, k + .04).toFixed(3)})`); }); a.show('#tr', a.c(5), null, 'up'); } });

/* ===== 08 · El caso ===== */
S.push({ html: T => `${bgCyber}<div class="kicker" style="position:absolute;left:150px;top:100px">${T('Caso LAB02-2026-001', 'Case LAB02-2026-001')}</div>${KICK(T('Credenciales por un canal inseguro', 'Credentials over an insecure channel'), 140)}
  <div class="card2" id="ev" style="left:150px;top:270px;width:760px;padding:26px 30px;opacity:0;visibility:hidden">${[['EV-01', PCAP], [T('Tamaño', 'Size'), '39.406.988 bytes · 50.134 ' + T('paquetes', 'packets')], [T('Grabación', 'Recording'), '23/11/2026 · 17:46:41 → 17:51:59 (UTC−5)'], [T('Equipo', 'Computer'), T('Portátil Windows 11 · Wi‑Fi', 'Windows 11 laptop · Wi‑Fi')], ['SHA-256', SHA.slice(0, 32) + '…']].map(r => `<div style="display:grid;grid-template-columns:170px 1fr;gap:14px;padding:9px 0;border-top:1px solid rgba(148,163,184,.2);font:500 20px Plex"><b style="color:#9fb3d6">${r[0]}</b><span style="font-family:JB;font-size:18px;color:#e6eefc;word-break:break-all">${r[1]}</span></div>`).join('')}</div>
  ${SIXQ.map((q, i) => `<div class="card2" id="cq${i}" style="left:${980 + (i % 2) * 400}px;top:${270 + Math.floor(i / 2) * 200}px;width:370px;height:170px;padding:22px;opacity:0;visibility:hidden"><div style="font:700 40px Chakra;color:#22d3ee">${q[0]}</div><div style="font:700 28px Chakra;color:#fff;margin-top:6px">${T(q[1], q[2])}</div></div>`).join('')}`,
  frame: a => { a.show('#ev', a.c(1) - .02, null, 'up'); const k = a.c(3), sp = a.ce(3) - k; for (let i = 0; i < 6; i++) a.show('#cq' + i, k + sp * (.1 + i * .14), null, 'pop'); } });

/* ===== 09 · Google Drive ===== */
const DRV = [[PCAP, '23 nov 2026', '39,4 MB'], [PCAP + '.hashes.txt', '23 nov 2026', '527 bytes']];
S.push({ html: T => desk(['edge'], `${EDGE('w1', 60, 40, 1800, 960, 'drive.google.com/drive/folders/Artefacto_PCAP',
  `<div class="drive"><div class="dl"><div class="new">＋ ${T('Nuevo', 'New')}</div><div style="padding:8px 12px">${T('Mi unidad', 'My Drive')}</div><div style="padding:8px 12px">${T('Compartidos conmigo', 'Shared with me')}</div><div style="padding:8px 12px">${T('Recientes', 'Recent')}</div></div>
   <div class="dm"><div class="crumb">${T('Compartidos conmigo', 'Shared with me')} › Artefacto_PCAP</div>
   <div class="row2 h"><div>${T('Nombre', 'Name')}</div><div>${T('Modificado', 'Modified')}</div><div>${T('Tamaño', 'Size')}</div></div>
   ${DRV.map((r, i) => `<div class="row2" id="dr${i}"><div>${i % 2 ? '📄' : '🗂'}&nbsp; ${r[0]}</div><div>${r[1]}</div><div>${r[2]}</div></div>`).join('')}</div></div>`, 'Artefacto_PCAP - Google Drive')}
   <div class="tag v" id="acc" style="left:1320px;top:190px;opacity:0;visibility:hidden">🔒 ${T('Solo cuentas @unad.edu.co', 'Only @unad.edu.co accounts')}</div>
   <div class="ctx" id="cx" style="left:420px;top:250px;opacity:0;visibility:hidden"><div>${T('Abrir con', 'Open with')}</div><div class="on">⬇ ${T('Descargar', 'Download')}</div><div>${T('Cambiar nombre', 'Rename')}</div><div>${T('Compartir', 'Share')}</div></div>
   <div class="dim" id="dd" style="opacity:0;visibility:hidden;top:40px"></div>
   <div class="dlg" id="dg" style="left:610px;top:300px;opacity:0;visibility:hidden"><h4>${T('No se puede analizar este archivo en busca de virus', 'Can\'t scan this file for viruses')}</h4>${T(PCAP + ' (39 MB) es demasiado grande para que Google analice si tiene virus. ¿Desea descargarlo de todos modos?', PCAP + ' (39 MB) is too large for Google to scan for viruses. Do you still want to download it?')}<div class="bt"><span>${T('Cancelar', 'Cancel')}</span><span class="pri">${T('Descargar de todos modos', 'Download anyway')}</span></div></div>
   <div class="dlbar" id="db" style="left:1460px;top:130px;opacity:0;visibility:hidden"><b>${T('Descargas', 'Downloads')}</b><div style="margin-top:8px">${PCAP}</div><div class="pb"><i id="dbp" style="width:0"></i></div><div id="dbt" style="color:#666;font-size:12px;margin-top:4px"></div><div id="db2" style="margin-top:10px;opacity:0">${PCAP}.hashes.txt ✔</div></div>`),
  frame: a => {
    const r1 = a.c(1), dlg = a.c(2), fin = Math.min(.93, a.c(2) + .3);
    a.win('#w1', 0); a.show('#acc', .05, r1, 'up');
    const row = a.u >= fin ? '#dr1' : '#dr0'; a.pin('#cx', row, { side: 'below', dx: 160, pad: -14 });
    a.cur([[0, 1100, 800], [r1, '#dr0', 120, 0, 1], [r1 + .05, '#cx div:nth-child(2)', 0, 0], [r1 + .08, '#cx div:nth-child(2)', 0, 0, 1], [dlg + .06, '#dg .pri', 0, 0], [dlg + .12, '#dg .pri', 0, 0, 1], [fin, '#dr1', 120, 0], [fin + .03, '#dr1', 120, 0, 1], [fin + .05, '#cx div:nth-child(2)', 0, 0], [fin + .06, '#cx div:nth-child(2)', 0, 0, 1], [.99, 900, 700]]);
    a.cls('#dr0', 'sel', a.u >= r1 && a.u < fin); a.cls('#dr1', 'sel', a.u >= fin);
    a.show('#cx', r1 + .005, r1 + .085); if (a.u >= fin) a.show('#cx', fin + .035, fin + .065);
    a.show('#dd', dlg, dlg + .13); a.show('#dg', dlg, dlg + .13, 'pop');
    a.show('#db', dlg + .13); const pr = a.prog(dlg + .13, fin); a.set('#dbp', 'width', (pr * 100) + '%'); a.text('#dbt', (pr * 39.4).toFixed(1).replace('.', ',') + ' MB / 39,4 MB'); a.show('#db2', fin + .07);
    a.cam([[0, 960, 540, 1], [r1 - .03, 760, 400, 1.35], [dlg - .02, 760, 400, 1.35], [dlg + .02, 960, 540, 1.1], [dlg + .14, 1500, 300, 1.6], [fin - .03, 1500, 300, 1.6], [fin, 760, 400, 1.3], [.99, 960, 540, 1]]);
  } });

/* ===== 10 · Carpeta de trabajo ===== */
S.push({ html: T => desk(['term', 'explorer'], `
  ${TERM('w1', 120, 70, 1200, 520, cmd('c1') + out('o1', ['', '    Directorio: C:\\Forense', '', 'Mode          LastWriteTime   Length Name', '----          -------------   ------ ----', 'd-----   25/11/2026  9:14 a. m.        evidencia', 'd-----   25/11/2026  9:14 a. m.        resultados']))}
  ${EXP('w2', 700, 400, 1120, 520, 'C:\\Forense\\evidencia', [[PCAP, '25/11/2026 9:16', 'Wireshark capture file', 'f', '38.484 KB'], [PCAP + '.hashes.txt', '25/11/2026 9:16', T('Documento de texto', 'Text document'), 'f', '1 KB']], ['Inicio', 'Escritorio', 'Descargas', 'Este equipo', '&nbsp;&nbsp;Forense', '&nbsp;&nbsp;&nbsp;&nbsp;evidencia', '&nbsp;&nbsp;&nbsp;&nbsp;resultados'])}
  ${TG('tg1', 1180, 860, T('Los dos archivos, en evidencia', 'Both files, in evidencia'), 'g')}`),
  frame: a => {
    a.win('#w1', 0); a.type('#c1', 'New-Item -ItemType Directory -Force -Path C:\\Forense\\evidencia, C:\\Forense\\resultados', .04, a.c(1) - .1); a.lines('#o1', a.c(1) - .08, a.c(1) - .04);
    a.win('#w2', a.c(1)); a.lines('#w2 .main', a.c(1) + .05, a.c(1) + .15); a.show('#tg1', a.c(1) + .2, null, 'up');
    a.cam([[0, 760, 300, 1.35], [a.c(1) - .04, 760, 300, 1.35], [a.c(1) + .02, 1200, 640, 1.15], [.98, 1200, 640, 1.15]]);
  } });

/* ===== 11 · Hash ===== */
const PSE = '<span class="p">PS C:\\Forense\\evidencia&gt; </span>';
S.push({ html: T => desk(['term'], `${TERM('w1', 70, 50, 1780, 930, cmd('c1') + cmd('c2', PSE) + out('o2', ['', 'Algorithm       Hash                                                                    Path', '---------       ----                                                                    ----', 'SHA256          <span id="h1">' + SHA.toUpperCase() + '</span> C:\\Forense\\evidencia\\LAB02_WIFI…', '']) + cmd('c3', PSE) + out('o3', ['SHA256 hash de .\\' + PCAP + ':', '<span id="h2">' + SHA + '</span>', 'CertUtil: -hashfile comando completado correctamente.', '']) + cmd('c4', PSE))}
  <div class="card2" id="reg" style="left:300px;top:560px;width:1320px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#a78bfa"><div style="font:600 20px Plex;color:#a78bfa">${T('Registrado por el docente (.hashes.txt)', 'Recorded by the instructor (.hashes.txt)')}</div><div style="font:600 24px JB;color:#e6eefc;margin-top:8px">SHA256  ${SHA}</div></div>
  <div class="card2" id="ok" style="left:560px;top:760px;width:800px;padding:22px 30px;text-align:center;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 40px Chakra;color:#34d399">✔ ${T('Coincide · se marca solo lectura', 'It matches · marked read-only')}</div></div>
  <div class="card2" id="bad" style="left:560px;top:760px;width:800px;padding:22px 30px;text-align:center;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 34px Chakra;color:#f87171">✖ ${T('No coincide: no analice y reporte', 'No match: do not analyze, report it')}</div></div>`),
  frame: a => {
    a.win('#w1', 0); const k0 = .03;
    a.type('#c1', 'cd C:\\Forense\\evidencia', k0, k0 + .04);
    a.type('#c2', 'Get-FileHash .\\' + PCAP + ' -Algorithm SHA256', k0 + .05, a.c(1) - .06); a.lines('#o2', a.c(1) - .05, a.c(1) - .03);
    a.type('#c3', 'certutil -hashfile .\\' + PCAP + ' SHA256', a.c(1), a.c(1) + .08); a.lines('#o3', a.c(1) + .09, a.c(1) + .11);
    a.cls('#h1', 'hl', a.u > a.c(1) + .12 && a.u < a.c(2) + .1); a.cls('#h2', 'hl', a.u > a.c(1) + .12 && a.u < a.c(2) + .1);
    a.show('#reg', a.c(2), null, 'up'); a.type('#c4', 'attrib +r .\\' + PCAP, a.c(3), a.c(3) + .06); a.show('#ok', a.c(3) + .02, a.c(4), 'pop'); a.show('#bad', a.c(4), null, 'pop');
    a.cam([[0, 960, 300, 1.25], [a.c(2) - .03, 960, 300, 1.25], [a.c(2) + .02, 960, 560, 1], [.98, 960, 560, 1]]);
  } });

/* ===== 12 · Descargar Wireshark ===== */
const DLG = G(80, 40, 1760, 1920, 1008);
S.push({ html: T => desk(['edge'], `${IMG('w1', 'paso-02-01-descarga-wireshark', DLG)}${HB('b1', RR(DLG, .36, .54, .55, .575))}${TG('t1', RR(DLG, .55, .54, 0, 0)[0] + 20, RR(DLG, .55, .535, 0, 0)[1], T('Instalador de Windows x64', 'Windows x64 installer'), 'g')}
  <img id="w2" src="img/paso-02-02-descarga-completa.jpg" style="position:absolute;left:1180px;top:120px;width:640px;border-radius:8px;box-shadow:0 22px 60px rgba(0,0,0,.5);opacity:0;visibility:hidden">
  ${TG('t2', 1260, 400, 'Wireshark-4.6.10-x64.exe · ~93 MB', 'g')}`),
  frame: a => {
    a.win('#w1', 0); const k = a.c(1); const r = RR(DLG, .36, .54, .55, .575);
    a.show('#b1', k, a.c(2) + .05); a.show('#t1', k + .02, a.c(2) + .05, 'up'); a.cur([[0, 1300, 800], [k, r[0] + 120, r[1] + 14], [a.c(2) - .02, r[0] + 120, r[1] + 14, 1], [.99, r[0] + 160, r[1] + 120]]);
    a.win('#w2', a.c(2)); a.show('#t2', a.c(2) + .04, null, 'up');
    a.cam([[0, 960, 540, 1], [k - .02, ...MID(r), 1.6], [a.c(2) - .03, ...MID(r), 1.6], [a.c(2) + .02, 1400, 300, 1.3], [.99, 1400, 300, 1.3]]);
  } });

/* ===== 13 · Asistente ===== */
const WZ = ['paso-02-03-bienvenida', 'paso-02-04-licencia', 'paso-02-05-componentes', 'paso-02-06-accesos-directos', 'paso-02-07-carpeta'];
const WZG = G(420, 60, 1080, 749, 566);
S.push({ html: T => desk(['explorer'], `${WZ.map((f, i) => IMG('z' + i, f, WZG)).join('')}
  <div class="card2" id="lab" style="left:1540px;top:120px;width:320px;padding:18px 22px;opacity:0;visibility:hidden">${[T('Bienvenida', 'Welcome'), T('Licencia: Noted', 'License: Noted'), T('Componentes', 'Components'), T('Accesos directos', 'Shortcuts'), T('Carpeta', 'Folder')].map((s, i) => `<div id="lb${i}" style="font:600 22px Plex;color:#9fb3d6;padding:6px 0">${i + 1}. ${s}</div>`).join('')}<div class="tag g" style="position:relative;margin-top:14px;display:inline-block">${T('Por defecto', 'Defaults')}</div></div>`),
  frame: a => {
    const k0 = .04, sp = (a.ce(1) - k0) / 5; const nx = RR(WZG, .66, .925, .79, .955);
    for (let i = 0; i < 5; i++) { const t = k0 + i * sp; a.show('#z' + i, t, i < 4 ? t + sp + .01 : null, 'pop'); a.set('#lb' + i, 'color', a.u >= t && a.u < t + sp ? '#22d3ee' : '#9fb3d6'); }
    a.show('#lab', k0, null, 'left');
    const keys = [[0, 960, 900]]; for (let i = 0; i < 5; i++) { const t = k0 + i * sp; keys.push([t + sp * .4, ...MID(nx)], [t + sp * .85, ...MID(nx), 1]); } a.cur(keys);
  } });

/* ===== 14 · Npcap ===== */
const NPG = G(160, 70, 820, 749, 582), NPG2 = G(1000, 70, 820, 749, 582);
S.push({ html: T => desk(['explorer'], `${IMG('n0', 'paso-02-11-npcap-opciones-por-defecto', NPG)}${IMG('n1', 'paso-02-12-npcap-opciones-correctas', NPG2)}
  ${HB('x0', RR(NPG, .07, .34, .62, .44), 'bad')}${HB('x1', RR(NPG, .07, .465, .56, .5), 'bad')}
  ${HB('o0', RR(NPG2, .07, .34, .62, .44))}${HB('o1', RR(NPG2, .07, .465, .56, .5))}
  <div class="card2" id="l0" style="left:160px;top:740px;width:820px;padding:18px 24px;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 28px Chakra;color:#f87171">✖ ${T('Así venía (Npcap anterior)', 'As it came (previous Npcap)')}</div><div style="font:500 20px Plex;color:#e6eefc">${T('Restrict y 802.11 marcados · WinPcap sin marcar', 'Restrict and 802.11 checked · WinPcap unchecked')}</div></div>
  <div class="card2" id="l1" style="left:1000px;top:740px;width:820px;padding:18px 24px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 28px Chakra;color:#34d399">✔ ${T('Así debe quedar', 'This is how it should be')}</div><div style="font:500 20px Plex;color:#e6eefc">☐ Restrict · ☐ 802.11 · ☑ WinPcap API-compatible</div></div>`),
  frame: a => {
    a.win('#n0', .02); a.win('#n1', a.c(2)); a.show('#x0', a.c(2) - .02); a.show('#x1', a.c(2) + .04); a.show('#l0', a.c(3), null, 'up');
    a.show('#o0', a.c(2) + .06); a.show('#o1', a.c(2) + .1); a.show('#l1', a.c(2) + .12, null, 'up');
    a.cam([[0, 570, 380, 1.25], [a.c(2) - .03, 570, 380, 1.25], [a.c(2) + .02, 960, 470, 1], [.99, 960, 470, 1]]);
  } });

/* ===== 15 · Terminar y abrir ===== */
const FG = G(260, 70, 820, 749, 566), WG0 = G(140, 60, 1640, 1512, 797);
S.push({ html: T => desk(['explorer'], `${IMG('f0', 'paso-02-16-finalizar', FG)}${HB('fb', RR(FG, .36, .5, .9, .62))}${TG('ft', 1120, 380, T('Si lo pide: reinicie', 'If asked: restart'), 'v')}
  ${IMG('f1', 'w-00-bienvenida-interfaces', WG0)}${TG('ft2', 1060, 860, T('Interfaces: no se usan · se abre un archivo', 'Interfaces: not used · you open a file'), 'g')}`),
  frame: a => { a.win('#f0', .02, a.c(2)); a.show('#fb', a.c(1), a.c(2)); a.show('#ft', a.c(1) + .02, a.c(2), 'up'); a.win('#f1', a.c(2)); a.show('#ft2', a.c(3), null, 'up');
    a.cur([[0, 900, 900], [a.c(1) - .02, ...MID(RR(FG, .65, .925, .79, .955))], [a.c(2) - .02, ...MID(RR(FG, .65, .925, .79, .955)), 1], [.99, 1200, 900]]); } });

/* ===== 16 · Abrir y tres zonas ===== */
const MG = G(160, 60, 900, 960, 818);
S.push({ html: T => desk(['term'], `${IMG('m0', 'w-11a-menu-exportar-objetos', MG)}${HB('mb', RR(MG, .02, .088, .74, .125))}
  ${IMG('w1', 'w-07a-arp-puerta-enlace', WSG)}
  <div id="z1" style="position:absolute;left:${RR(WSG, 0, .14, 1, .53)[0]}px;top:${RR(WSG, 0, .14, 1, .53)[1]}px;width:${RR(WSG, 0, .14, .97, .53)[2]}px;height:${RR(WSG, 0, .14, 1, .53)[3]}px;border:4px solid #22d3ee;background:rgba(34,211,238,.12);border-radius:8px;opacity:0;visibility:hidden"><div class="tag" style="position:absolute;right:16px;top:12px;font-size:26px">① ${T('Lista de paquetes', 'Packet list')}</div></div>
  <div id="z2" style="position:absolute;left:${RR(WSG, 0, .55, .5, .95)[0]}px;top:${RR(WSG, 0, .55, .5, .95)[1]}px;width:${RR(WSG, 0, .55, .5, .95)[2]}px;height:${RR(WSG, 0, .55, .5, .95)[3]}px;border:4px solid #a78bfa;background:rgba(167,139,250,.12);border-radius:8px;opacity:0;visibility:hidden"><div class="tag v" style="position:absolute;right:16px;bottom:12px;font-size:26px">② ${T('Detalle', 'Details')}</div></div>
  <div id="z3" style="position:absolute;left:${RR(WSG, .503, .55, 1, .95)[0]}px;top:${RR(WSG, .503, .55, 1, .95)[1]}px;width:${RR(WSG, .503, .55, 1, .95)[2]}px;height:${RR(WSG, .503, .55, 1, .95)[3]}px;border:4px solid #fbbf24;background:rgba(251,191,36,.10);border-radius:8px;opacity:0;visibility:hidden"><div class="tag" style="position:absolute;right:16px;bottom:12px;font-size:26px;background:#fbbf24;color:#111">③ Bytes</div></div>
  ${HB('nb', RR(WSG, .0, .14, .09, .53))}${TG('nt', RR(WSG, .09, .3, 0, 0)[0] + 10, RR(WSG, 0, .3, 0, 0)[1], T('No. = la referencia del informe', 'No. = your report reference'), 'g')}`),
  frame: a => {
    a.win('#m0', .02, a.c(1)); a.show('#mb', .06, a.c(1)); a.cur([[0, 400, 600], [.06, ...MID(RR(MG, .05, .088, .3, .125))], [a.c(1) - .04, ...MID(RR(MG, .05, .088, .3, .125)), 1], [a.c(1) + .02, 1300, 900]]);
    a.win('#w1', a.c(1)); a.show('#z1', a.c(2), a.c(5)); a.show('#z2', a.c(3), a.c(5)); a.show('#z3', a.c(4), a.c(5)); a.show('#nb', a.c(5)); a.show('#nt', a.c(5) + .02, null, 'up');
    a.cam([[0, 600, 300, 1.4], [a.c(1) - .02, 600, 300, 1.4], [a.c(1) + .02, 960, 520, 1], [a.c(5), 960, 520, 1], [a.c(5) + .03, 420, 380, 1.6], [.99, 420, 380, 1.6]]);
  } });

/* ===== 17 · Hora del día y propiedades ===== */
const PG = G(420, 40, 1080, 1232, 962);
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-05-filtro-dns', WSG)}
  <div class="ctx" id="vm" style="left:${WSG.x + .14 * WSG.w}px;top:${WSG.y + .07 * WSG.h}px;width:420px;opacity:0;visibility:hidden"><div>${T('Barra de herramientas principal', 'Main Toolbar')}</div><div class="on">${T('Formato de visualización de hora', 'Time Display Format')} ▸</div><div>${T('Resolución de nombres', 'Name Resolution')} ▸</div><div>${T('Acercar', 'Zoom In')}</div></div>
  <div class="ctx" id="vm2" style="left:${WSG.x + .14 * WSG.w + 424}px;top:${WSG.y + .07 * WSG.h + 40}px;width:460px;opacity:0;visibility:hidden"><div class="on">● ${T('Fecha y hora del día', 'Date and Time of Day')} &nbsp; Ctrl+Alt+1</div><div>${T('Hora del día', 'Time of Day')}</div><div>${T('Segundos desde el inicio de la captura', 'Seconds Since Beginning of Capture')}</div><div>${T('Fecha y hora UTC', 'UTC Date and Time of Day')} &nbsp; Ctrl+Alt+7</div></div>
  ${HB('tc', RR(WSG, .09, .14, .255, .53))}
  ${IMG('p0', 'w-03-propiedades', PG)}${HB('p1', RR(PG, .01, .185, .7, .23))}${HB('p2', RR(PG, .01, .355, .32, .44))}${HB('p3', RR(PG, .3, .69, .48, .73), 'bad')}
  ${TG('pt3', RR(PG, .48, .69, 0, 0)[0] + 20, RR(PG, 0, .69, 0, 0)[1], T('1240 perdidos (2,4 %) → Limitaciones', '1240 dropped (2.4%) → Limitations'), 'v')}`),
  frame: a => {
    a.win('#w1', 0, a.c(1)); const k = .05; a.show('#vm', k + .02, a.c(1) - .08); a.show('#vm2', k + .08, a.c(1) - .08); a.show('#tc', a.c(1) - .07, a.c(1));
    a.cur([[0, 900, 700], [k, WSG.x + .14 * WSG.w + 60, WSG.y + .052 * WSG.h, 1], [k + .06, WSG.x + .14 * WSG.w + 200, WSG.y + .07 * WSG.h + 60], [k + .12, WSG.x + .14 * WSG.w + 600, WSG.y + .07 * WSG.h + 60], [a.c(1) - .09, WSG.x + .14 * WSG.w + 600, WSG.y + .07 * WSG.h + 60, 1], [a.c(1) + .02, 1500, 900]]);
    a.win('#p0', a.c(1)); a.show('#p1', a.c(2)); a.show('#p2', a.c(2) + .06); a.show('#p3', a.c(2) + .16); a.show('#pt3', a.c(2) + .18, null, 'up');
    a.cam([[0, 900, 300, 1.3], [a.c(1) - .02, 900, 300, 1.3], [a.c(1) + .02, 960, 540, 1], [a.c(2) + .14, 960, 540, 1], [a.c(2) + .17, ...MID(RR(PG, .2, .69, .7, .73)), 1.5], [.99, ...MID(RR(PG, .2, .69, .7, .73)), 1.5]]);
  } });

/* ===== 18 · La barra de filtro ===== */
const FX = [['dns', T0 => T0('un protocolo', 'a protocol')], ['ip.addr == 192.168.1.10', T0 => T0('campo == valor', 'field == value')], ['dns.qry.name contains "unad"', T0 => T0('contiene un texto', 'contains text')], ['dns.qry.name matches "unad|bing"', T0 => T0('expresión regular: | = o', 'regular expression: | = or')], ['http && !(ip.addr == 10.0.0.1)', T0 => T0('&& y · || o · ! no', '&& and · || or · ! not')]];
S.push({ html: T => `${bgCyber}${KICK(T('El filtro de visualización', 'The display filter'), 100)}
  <div id="bar" style="position:absolute;left:150px;top:220px;width:1620px;height:64px;border-radius:8px;background:#afffaf;display:flex;align-items:center;padding-left:24px;font:500 32px JB;color:#000;box-shadow:0 0 40px rgba(74,222,128,.35)"><span id="bt"></span><span style="width:3px;height:60%;background:#000;margin-left:2px"></span></div>
  <div class="tag g" id="nd" style="left:150px;top:300px;opacity:0;visibility:hidden;font-size:22px">${T('No borra nada: quite el filtro y vuelve todo', 'Deletes nothing: clear the filter and everything returns')}</div>
  ${FX.map((f, i) => `<div class="card2" id="fx${i}" style="left:150px;top:${380 + i * 104}px;width:1100px;height:86px;padding:0 26px;display:grid;grid-template-columns:640px 1fr;align-items:center;opacity:0;visibility:hidden"><span style="font:600 24px JB;color:#4ade80">${f[0].replace(/&/g, '&amp;')}</span><span style="font:500 22px Plex;color:#e6eefc">${fT(f[1], T)}</span></div>`).join('')}
  <div class="ctx" id="rc" style="left:1330px;top:420px;width:420px;opacity:0;visibility:hidden"><div>${T('Expandir subárboles', 'Expand Subtrees')}</div><div class="on">${T('Aplicar como filtro', 'Apply as Filter')} ▸</div><div>${T('Preparar como filtro', 'Prepare as Filter')} ▸</div><div>${T('Copiar', 'Copy')} ▸</div></div>
  <div class="ctx" id="rc2" style="left:1520px;top:470px;width:260px;opacity:0;visibility:hidden"><div class="on">${T('Seleccionado', 'Selected')}</div><div>${T('No seleccionado', 'Not Selected')}</div><div>…${T('y seleccionado', 'and Selected')}</div></div>`,
  frame: a => {
    const ex = ['dns', 'ip.addr == 192.168.1.10', 'dns.qry.name matches "unad|bing"']; const k1 = a.c(1), k3 = a.c(3), sp = (k3 - k1) / 3;
    let txt = ''; for (let i = 0; i < 3; i++) { const t0 = k1 + i * sp; if (a.u >= t0) txt = ex[i].slice(0, Math.round(ex[i].length * a.prog(t0, t0 + sp * .6))); } a.text('#bt', a.u < k1 ? '' : txt);
    a.show('#nd', a.c(2), null, 'up'); for (let i = 0; i < 5; i++) a.show('#fx' + i, k3 + i * .04, null, 'left');
    a.show('#rc', a.c(4), null, 'pop'); a.show('#rc2', a.c(4) + .05, null, 'pop'); a.cur([[0, 1500, 900], [a.c(4) - .02, 1480, 440, 1], [a.c(4) + .04, 1500, 470], [a.c(4) + .08, 1600, 490], [a.c(4) + .11, 1600, 490, 1], [.99, 1600, 520]]);
  } });

/* ===== 19 · P1: ARP del router ===== */
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-07a-arp-puerta-enlace', WSG)}${FBAR('fb', WSG)}${MASK('mk', LIST)}
  ${HB('r0', RR(WSG, .57, .18, .8, .205))}${HB('r1', RR(WSG, .03, .768, .38, .825))}${HB('r2', RR(WSG, .255, .18, .375, .205))}
  ${TG('t1', RR(WSG, .38, .77, 0, 0)[0] + 20, RR(WSG, 0, .77, 0, 0)[1], T('Puerta de enlace: 192.168.1.1 · 80:78:71:0d:e1:f0', 'Gateway: 192.168.1.1 · 80:78:71:0d:e1:f0'), 'g')}
  ${TG('t2', RR(WSG, .255, .21, 0, 0)[0], RR(WSG, 0, .21, 0, 0)[1] + 16, T('OUI → fabricante: Askey', 'OUI → manufacturer: Askey'), 'v')}`),
  frame: a => { a.win('#w1', 0); filt(a, 'fb', 'mk', 'arp', a.c(1) - .1, a.c(1) - .04); a.show('#r0', a.c(1)); a.show('#r1', a.c(2) + .04); a.show('#t1', a.c(2) + .08, null, 'up'); a.show('#r2', a.c(3)); a.show('#t2', a.c(3) + .02, null, 'up');
    a.cam([[0, 600, 200, 1.5], [a.c(1) + .04, 960, 300, 1.2], [a.c(2), 960, 300, 1.2], [a.c(2) + .04, 560, 800, 1.5], [a.c(3) - .02, 560, 800, 1.5], [a.c(3) + .02, 700, 300, 1.4], [.99, 700, 300, 1.4]]); } });

/* ===== 20 · P1: respuesta ARP y DNS ===== */
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-07b-equipo-ip-mac-dns', WSG)}${FBAR('fb', WSG)}${MASK('mk', LIST)}
  ${HB('r0', RR(WSG, .57, .18, .78, .205))}${HB('r1', RR(WSG, .03, .768, .38, .825))}${HB('r2', RR(WSG, .37, .23, .49, .52))}
  ${TG('t2', RR(WSG, .49, .38, 0, 0)[0] + 10, RR(WSG, 0, .38, 0, 0)[1], T('Servidor DNS: 200.21.200.10', 'DNS server: 200.21.200.10'), 'g')}
  ${ANS('an', 1000, 560, 840, T('Respuesta 1 · Identificación', 'Answer 1 · Identification'), [[T('IP del equipo', 'Computer IP'), '192.168.1.10', T('ARP reply · paq. 647', 'ARP reply · pkt 647')], ['MAC', '2c:3b:70:1c:58:57', 'AzureWave'], [T('Puerta de enlace', 'Gateway'), '192.168.1.1', T('ARP · paq. 51', 'ARP · pkt 51')], ['DNS', '200.21.200.10', T('puerto 53', 'port 53')]])}`),
  frame: a => { a.win('#w1', 0); filt(a, 'fb', 'mk', 'arp.src.proto_ipv4 == 192.168.1.10 || (ip.src == 192.168.1.10 && dns)', .02, a.c(1) - .02); a.show('#r0', a.c(1)); a.show('#r1', a.c(1) + .1); a.show('#r2', a.c(2)); a.show('#t2', a.c(2) + .03, null, 'up'); a.show('#an', a.c(3), null, 'pop');
    a.cam([[0, 700, 200, 1.4], [a.c(1) - .02, 700, 200, 1.4], [a.c(1) + .08, 560, 760, 1.4], [a.c(2) - .02, 560, 760, 1.4], [a.c(2) + .02, 900, 420, 1.3], [a.c(3) - .02, 900, 420, 1.3], [a.c(3) + .02, 960, 540, 1]]); } });

/* ===== 21 · P2: consultas DNS y ruido ===== */
const NOISE = ['edge.microsoft.com', 'arc.msn.com', 'www.unad.edu.co', 'www.bing.com', 'unad.skarlet.ai', 'r.bing.com', 'th.bing.com', 'vcf.bing.com', 'edge.microsoft.com', 'arc.msn.com', 'th.bing.com', 'www.bing.com'];
S.push({ html: T => `${bgCyber}${KICK(T('Consultas DNS: el «historial» visto desde la red', 'DNS queries: the «history» seen from the network'), 100)}
  <div id="bar" style="position:absolute;left:150px;top:210px;width:1620px;height:56px;border-radius:8px;background:#afffaf;display:flex;align-items:center;padding-left:22px;font:500 28px JB;color:#000"><span id="bt"></span></div>
  <div class="card2" style="left:150px;top:300px;width:1100px;height:640px;overflow:hidden;padding:0"><div id="rows" style="position:absolute;left:0;right:0;top:0">${Array.from({ length: 40 }, (_, i) => `<div style="display:grid;grid-template-columns:120px 200px 1fr;gap:12px;padding:10px 22px;border-bottom:1px solid rgba(148,163,184,.15);font:500 21px JB;color:${/unad|bing/.test(NOISE[i % 12]) && i % 12 < 4 ? '#fbbf24' : '#9fb3d6'}"><span>${996 + i * 37}</span><span>17:47:${String(15 + Math.floor(i / 2)).padStart(2, '0')}</span><span>Standard query ${['A', 'HTTPS'][i % 2]} ${NOISE[i % 12]}</span></div>`).join('')}</div></div>
  <div class="card2" id="cnt" style="left:1310px;top:300px;width:460px;padding:30px;text-align:center;opacity:0;visibility:hidden"><div style="font:700 80px Chakra;color:#22d3ee" id="cn">0</div><div style="font:600 24px Plex;color:#e6eefc">${T('consultas DNS', 'DNS queries')}</div></div>
  <div class="card2" id="nz" style="left:1310px;top:600px;width:460px;padding:26px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 28px Chakra;color:#fbbf24">${T('Ruido de fondo', 'Background noise')}</div><div style="font:500 21px Plex;color:#e6eefc;margin-top:6px">${T('Windows, el navegador y la publicidad consultan por su cuenta', 'Windows, the browser and ads query on their own')}</div></div>`,
  frame: a => { const tx = 'dns.flags.response == 0'; a.text('#bt', tx.slice(0, Math.round(tx.length * a.prog(a.c(2), a.c(2) + .1)))); a.set('#rows', 'transform', `translateY(${(-a.p * 26 % 900).toFixed(0)}px)`);
    a.show('#cnt', a.c(3), null, 'pop'); a.text('#cn', Math.round(1400 * a.ease(a.c(3), a.c(3) + .12)).toLocaleString('es-CO') + (a.u > a.c(3) + .12 ? '+' : '')); a.show('#nz', a.c(4), null, 'up'); } });

/* ===== 22 · P2: sitios del caso ===== */
const TLS2 = [['17:47:16', 'www.unad.edu.co', '1005'], ['17:47:16', 'www.bing.com', '1007'], ['17:47:50', 'wetransfer.com', ''], ['17:48:05', 'www.eltiempo.com', ''], ['17:48:25', 'www.mintic.gov.co', ''], ['17:48:40', 'github.com', ''], ['17:48:55', 'neverssl.com', '36914'], ['17:49:10', 'httpbin.org', '42505']];
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-05-filtro-dns', WSG)}${FBAR('fb', WSG)}${MASK('mk', LIST)}
  ${HB('r0', RR(WSG, .0, .18, .82, .205))}${HB('r1', RR(WSG, .0, .233, .82, .26))}${HB('r2', RR(WSG, .09, .18, .255, .26))}
  <div id="tlw" style="position:absolute;inset:0;opacity:0;visibility:hidden;z-index:9">${bgCyber}${KICK(T('Respuesta 2 · Sitios en orden (UTC−5)', 'Answer 2 · Sites in order (UTC−5)'), 90)}
   <div style="position:absolute;left:150px;top:560px;width:1620px;height:4px;background:linear-gradient(90deg,#22d3ee,#a78bfa)"></div>
   ${TLS2.map((e, i) => `<div id="ev${i}" style="position:absolute;left:${150 + i * 206}px;top:${i % 2 ? 600 : 300}px;width:200px;opacity:0"><div style="font:700 26px JB;color:#22d3ee">${e[0]}</div><div style="font:600 22px Plex;color:#fff;margin-top:6px;word-break:break-all">${e[1]}</div><div style="font:500 18px JB;color:#9fb3d6">${e[2] ? T('paq. ', 'pkt ') + e[2] : ''}</div></div><div style="position:absolute;left:${160 + i * 206}px;top:550px;width:24px;height:24px;border-radius:50%;background:#22d3ee;box-shadow:0 0 18px #22d3ee"></div>`).join('')}
   <div class="tag g" id="ft" style="left:150px;top:880px;font-size:24px;opacity:0">${T('Use la primera consulta de cada sitio', 'Use the first query for each site')}</div></div>`),
  frame: a => { a.win('#w1', 0); const k1 = a.c(1), tw = k1 + (a.c(2) - k1) * .35; filt(a, 'fb', 'mk', 'dns.flags.response == 0 && dns.qry.name matches "unad|bing|wetransfer|eltiempo|mintic|github|neverssl|httpbin"', .02, k1 - .02); a.show('#r0', k1, tw); a.show('#r1', k1 + .02, tw); a.show('#r2', k1 + .04, tw);
    a.show('#tlw', tw); for (let i = 0; i < 8; i++) a.show('#ev' + i, tw + .02 + i * (a.c(2) - tw) / 9, null, 'up'); a.set('#ft', 'opacity', a.ease(a.c(2), a.c(2) + .03).toFixed(2));
    a.cam([[0, 700, 200, 1.4], [k1 - .03, 700, 200, 1.4], [k1 + .01, 900, 320, 1.3], [tw - .01, 900, 320, 1.3], [tw + .01, 960, 540, 1]]); } });

/* ===== 23 · P5: Client Hello / SNI ===== */
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-06-filtro-sni', WSG)}${FBAR('fb', WSG)}${MASK('mk', LIST)}
  ${HB('r0', RR(WSG, .57, .18, .78, .4))}${HB('r1', RR(WSG, .49, .45, .96, .52), 'v')}
  ${TG('t0', RR(WSG, .78, .24, 0, 0)[0] + 10, RR(WSG, 0, .24, 0, 0)[1], 'SNI = ' + T('nombre del sitio', 'site name'), 'g')}${TG('t1', RR(WSG, .5, .53, 0, 0)[0], RR(WSG, 0, .53, 0, 0)[1] + 10, T('QUIC = HTTPS por UDP · también lleva SNI', 'QUIC = HTTPS over UDP · also carries SNI'), 'v')}`),
  frame: a => { a.win('#w1', 0); filt(a, 'fb', 'mk', 'tls.handshake.type == 1 && tls.handshake.extensions_server_name matches "unad|bing|wetransfer|eltiempo|mintic|github"', .03, a.c(1) - .03); a.show('#r0', a.c(1)); a.show('#t0', a.c(1) + .03, null, 'up'); a.show('#r1', a.c(2)); a.show('#t1', a.c(2) + .03, null, 'up');
    a.cam([[0, 700, 200, 1.4], [a.c(1) - .02, 700, 200, 1.4], [a.c(1) + .02, 1250, 330, 1.45], [a.c(2) - .02, 1250, 330, 1.45], [a.c(2) + .02, 1250, 470, 1.4], [.99, 1250, 470, 1.4]]); } });

/* ===== 24 · P5: qué se puede afirmar ===== */
const CAN = [['Sitio (nombre e IP)', 'Site (name and IP)', 'Qué páginas vio', 'Which pages were viewed'], ['Hora y cuántas veces', 'Time and how many times', 'Qué buscó o escribió', 'What was searched or typed'], ['Cuántos datos intercambió', 'How much data was exchanged', 'Qué archivos subió o bajó', 'Which files moved'], ['Programa, en algunos casos', 'Program, in some cases', 'Si hubo inicio de sesión', 'Whether there was a login']];
S.push({ html: T => `${bgCyber}${KICK(T('HTTPS: qué se puede afirmar y qué no', 'HTTPS: what you can and cannot state'), 100)}
  <div style="position:absolute;left:150px;top:220px;font:700 32px Chakra;color:#34d399">✔ ${T('Se puede afirmar', 'You can state')}</div><div style="position:absolute;left:1000px;top:220px;font:700 32px Chakra;color:#f87171">✖ ${T('No se puede afirmar', 'You cannot state')}</div>
  ${CAN.map((c, i) => `<div class="card2" id="ca${i}" style="left:150px;top:${290 + i * 120}px;width:780px;height:96px;padding:0 26px;display:flex;align-items:center;font:600 26px Plex;opacity:0;visibility:hidden;border-color:#34d399">${T(c[0], c[1])}</div><div class="card2" id="cb${i}" style="left:1000px;top:${290 + i * 120}px;width:780px;height:96px;padding:0 26px;display:flex;align-items:center;font:600 26px Plex;opacity:0;visibility:hidden;border-color:#f87171">🔒 ${T(c[2], c[3])}</div>`).join('')}
  <div class="card2" id="lim" style="left:150px;top:800px;width:1630px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 26px Chakra;color:#fbbf24">⚠ ${T('Limitación: no se entregaron claves de sesión TLS', 'Limitation: no TLS session keys were provided')}</div></div>`,
  frame: a => { for (let i = 0; i < 4; i++) { a.show('#ca' + i, .03 + i * .05, null, 'left'); a.show('#cb' + i, a.c(1) + i * .05, null, 'left'); } a.show('#lim', a.c(2), null, 'up'); } });

/* ===== 25 · P3: Basic Auth ===== */
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-08-basic-auth', WSG)}${FBAR('fb', WSG)}${MASK('mk', LIST)}
  ${HB('r0', RR(WSG, .0, .18, .92, .23))}${HB('r1', RR(WSG, .02, .825, .49, .85))}${HB('r2', RR(WSG, .04, .852, .32, .878), 'v')}
  ${TG('t2', RR(WSG, .32, .852, 0, 0)[0] + 16, RR(WSG, 0, .852, 0, 0)[1] - 6, T('Wireshark ya lo decodificó', 'Wireshark already decoded it'), 'v')}`),
  frame: a => { a.win('#w1', 0); filt(a, 'fb', 'mk', 'http.authorization || http.request.method == "POST"', .03, a.c(1) - .02); a.show('#r0', a.c(1)); a.show('#r1', a.c(2)); a.show('#r2', a.c(2) + .12); a.show('#t2', a.c(2) + .14, null, 'up');
    a.cam([[0, 700, 200, 1.4], [a.c(1) - .02, 700, 200, 1.4], [a.c(1) + .02, 960, 230, 1.3], [a.c(2) - .02, 960, 230, 1.3], [a.c(2) + .03, 600, 830, 1.7], [.99, 600, 830, 1.7]]); } });

/* ===== 26 · Base64 y curl ===== */
const B64 = 'ZXN0dWRpYW50ZS5sYWIwMjpDbGF2ZS1TZWNyZXRhLTIwMjY=';
S.push({ html: T => desk(['term'], `${TERM('w1', 120, 80, 1680, 480, cmd('c1') + out('o1', ['<span id="dec">estudiante.lab02:Clave-Secreta-2026</span>', '']) + cmd('c2'))}
  ${TG('t1', 1000, 300, T('usuario : clave', 'username : password'), 'g')}
  <div class="card2" id="b64" style="left:120px;top:620px;width:800px;padding:26px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 30px Chakra;color:#fbbf24">Base64 ≠ ${T('cifrado', 'encryption')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:8px">${T('Solo cambia la forma de escribir: cualquiera lo revierte.', 'It only changes how it is written: anyone can reverse it.')}</div></div>
  <div class="card2" id="ua" style="left:1000px;top:620px;width:800px;padding:26px 30px;opacity:0;visibility:hidden"><div style="font:600 20px Plex;color:#9fb3d6">User-Agent</div><div style="font:700 40px JB;color:#22d3ee;margin-top:6px">curl/8.22.0</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:8px">${T('No fue el navegador: fue una herramienta de línea de comandos', 'Not the browser: a command-line tool')}</div></div>`),
  frame: a => { a.win('#w1', 0); a.type('#c1', '[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String("' + B64 + '"))', a.c(1), a.c(1) + .16); a.lines('#o1', a.c(1) + .18, a.c(1) + .19); a.cls('#dec', 'hl', a.u > a.c(1) + .2); a.show('#t1', a.c(1) + .2, null, 'up'); a.show('#b64', .04, null, 'up'); a.show('#ua', a.c(2), null, 'up');
    a.cam([[0, 960, 540, 1], [a.c(1), 960, 320, 1.25], [a.c(2) - .02, 960, 320, 1.25], [a.c(2) + .02, 960, 540, 1]]); } });

/* ===== 27 · Seguir secuencia HTTP y Credenciales ===== */
const FS = G(420, 40, 1080, 1232, 962), CR = G(260, 120, 1400, 1424, 738);
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-08-basic-auth', WSG)}
  <div class="ctx" id="rc" style="left:${RR(WSG, .3, .225, 0, 0)[0]}px;top:${RR(WSG, 0, .225, 0, 0)[1]}px;width:330px;opacity:0;visibility:hidden"><div>${T('Marcar/Desmarcar paquete', 'Mark/Unmark Packet')}</div><div>${T('Aplicar como filtro', 'Apply as Filter')} ▸</div><div class="on">${T('Seguir', 'Follow')} ▸</div><div>${T('Copiar', 'Copy')} ▸</div></div>
  <div class="ctx" id="rc2" style="left:${RR(WSG, .3, .225, 0, 0)[0] + 334}px;top:${RR(WSG, 0, .225, 0, 0)[1] + 80}px;width:330px;opacity:0;visibility:hidden"><div>${T('Secuencia TCP', 'TCP Stream')}</div><div>${T('Secuencia UDP', 'UDP Stream')}</div><div class="on">${T('Secuencia HTTP', 'HTTP Stream')} · Ctrl+Alt+Mayús+H</div></div>
  ${IMG('w2', 'w-09-seguir-flujo-http', FS)}${HB('h0', RR(FS, .01, .225, .58, .25), 'bad')}${HB('h1', RR(FS, .01, .7, .32, .727))}
  ${TG('a0', RR(FS, .58, .225, 0, 0)[0] + 16, RR(FS, 0, .225, 0, 0)[1] - 4, T('Rojo: lo que envió el equipo', 'Red: what the computer sent'), 'bad')}${TG('a1', RR(FS, .32, .7, 0, 0)[0] + 16, RR(FS, 0, .7, 0, 0)[1] - 4, T('IP pública del equipo', 'Computer\'s public IP'), 'g')}
  ${IMG('w3', 'w-10-herramientas-credenciales', CR)}${HB('c0', RR(CR, .34, .15, .6, .19))}
  ${ANS('an', 1040, 560, 820, T('Respuesta 3 · Credenciales', 'Answer 3 · Credentials'), [[T('paq. 42526', 'pkt 42526'), 'estudiante.lab02 : Clave-Secreta-2026', 'Basic · 17:49:10'], [T('paq. 42730', 'pkt 42730'), 'analista.ventas · Verano2026*', 'POST · 17:49:15'], [T('Programa', 'Program'), 'curl/8.22.0', 'httpbin.org']])}`),
  frame: a => { a.win('#w1', 0, a.c(1) + .05); const r = RR(WSG, .3, .21, .5, .23); a.show('#rc', .05, a.c(1)); a.show('#rc2', .1, a.c(1));
    a.cur([[0, 900, 700], [.03, r[0] + 40, r[1] + 22, 1], [.08, r[0] + 120, r[1] + 120], [.12, r[0] + 400, r[1] + 130], [.15, r[0] + 450, r[1] + 186], [.2, r[0] + 450, r[1] + 186, 1], [a.c(1) + .04, 1700, 900]]);
    a.win('#w2', a.c(1), a.c(4)); a.show('#h0', a.c(1) + .05, a.c(4)); a.show('#a0', a.c(1) + .07, a.c(4), 'up'); a.show('#h1', a.c(2) + .05, a.c(4)); a.show('#a1', a.c(2) + .07, a.c(4), 'up');
    a.win('#w3', a.c(4)); a.show('#c0', a.c(4) + .04); a.show('#an', a.c(4) + .1, null, 'pop');
    a.cam([[0, 900, 300, 1.3], [a.c(1), 900, 300, 1.3], [a.c(1) + .04, 900, 300, 1.4], [a.c(2), 900, 300, 1.4], [a.c(2) + .04, 760, 720, 1.4], [a.c(4) - .02, 760, 720, 1.4], [a.c(4) + .02, 960, 540, 1]]); } });

/* ===== 28 · P4: Exportar objetos ===== */
const EX = G(380, 50, 1160, 1129, 823);
S.push({ html: T => desk(['term'], `${IMG('m0', 'w-11a-menu-exportar-objetos', MG)}${HB('mb', RR(MG, .0, .7, .76, .74))}${HB('mb2', RR(MG, .76, .785, .99, .82))}
  ${IMG('w1', 'w-11b-exportar-objetos-http', EX)}${HB('f0', RR(EX, .13, .06, .6, .1))}${HB('r0', RR(EX, .015, .26, .98, .3))}
  ${TERM('w2', 160, 640, 1600, 300, cmd('c1') + out('o1', ['', 'Algorithm       Hash                                                                    Path', 'SHA256          ' + PNG256.toUpperCase() + ' …\\imagen.png']))}
  <div class="card2" id="ok" style="left:1100px;top:500px;width:660px;padding:22px 28px;opacity:0;visibility:hidden;border-color:#34d399;z-index:9"><div style="font:700 30px Chakra;color:#34d399">✔ ${T('Igual al original, bit a bit', 'Same as the original, bit by bit')}</div><div style="font:500 20px Plex;color:#e6eefc;margin-top:6px">image/png · 8090 bytes · 100 × 100 px · ${T('paq.', 'pkt')} 43010</div></div>`),
  frame: a => { a.win('#m0', .02, a.c(1) + .05); a.show('#mb', .05, a.c(1) + .05); a.show('#mb2', .09, a.c(1) + .05);
    a.cur([[0, 600, 300], [.05, ...MID(RR(MG, .05, .7, .3, .74))], [.09, ...MID(RR(MG, .78, .785, .9, .82))], [.12, ...MID(RR(MG, .78, .785, .9, .82)), 1], [a.c(1), 1200, 900]]);
    a.win('#w1', a.c(1)); a.show('#f0', a.c(2), a.c(3) + .05); a.show('#r0', a.c(2) + .06);
    a.win('#w2', a.c(3) + .02); a.type('#c1', 'Get-FileHash C:\\Forense\\resultados\\imagen.png -Algorithm SHA256', a.c(3) + .04, a.c(3) + .14); a.lines('#o1', a.c(3) + .15, a.c(3) + .17); a.show('#ok', a.c(4), null, 'pop');
    a.cam([[0, 600, 650, 1.35], [a.c(1) - .02, 600, 650, 1.35], [a.c(1) + .02, 960, 300, 1.3], [a.c(3), 960, 300, 1.3], [a.c(3) + .03, 960, 640, 1], [.99, 960, 640, 1]]); } });

/* ===== 29 · P6: Volumen ===== */
const CV = G(80, 60, 1760, 1568, 628), JH = G(260, 40, 1400, 1495, 811);
S.push({ html: T => desk(['term'], `${IMG('w1', 'w-12-conversaciones-ipv4', CV)}${HB('r0', RR(CV, .175, .175, .42, .22))}${HB('r1', RR(CV, .175, .22, .42, .32), 'v')}
  ${TG('t0', RR(CV, .42, .175, 0, 0)[0] + 16, RR(CV, 0, .175, 0, 0)[1] - 4, T('11 MB · Windows Update', '11 MB · Windows Update'), 'g')}
  ${IMG('w2', 'w-13-jerarquia-protocolos', JH)}${HB('j0', RR(JH, .02, .815, .49, .845))}${HB('j1', RR(JH, .02, .515, .49, .545), 'v')}${HB('j2', RR(JH, .02, .74, .49, .77))}
  <div class="card2" id="ls" style="left:300px;top:820px;width:1320px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#fbbf24;z-index:9"><div style="font:700 30px Chakra;color:#fbbf24">${T('Lo grande no siempre es lo importante', 'Big is not always important')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:6px">${T('Las credenciales: unos cientos de bytes entre 37,7 MB de tráfico', 'The credentials: a few hundred bytes among 37.7 MB of traffic')}</div></div>`),
  frame: a => { a.win('#w1', 0, a.c(3)); a.show('#r0', a.c(2)); a.show('#t0', a.c(2) + .03, a.c(3), 'up'); a.show('#r1', a.c(1) + .04, a.c(2));
    a.win('#w2', a.c(3)); a.show('#j0', a.c(3) + .04); a.show('#j1', a.c(3) + .08); a.show('#j2', a.c(3) + .12); a.show('#ls', a.c(4), null, 'up');
    a.cam([[0, 960, 400, 1], [a.c(1), 960, 400, 1], [a.c(1) + .04, 560, 260, 1.6], [a.c(3) - .02, 560, 260, 1.6], [a.c(3) + .02, 960, 540, 1]]); } });

/* ===== 30 · Informe ===== */
const SECS = ['1. Datos generales', '2. Objeto y alcance', '3. Evidencia recibida', '4. Herramientas', '5. Metodología', '6. Hallazgos', '7. Línea de tiempo', '8. Conclusiones', '9. Limitaciones', '10. Anexos'];
const SECS_EN = ['1. General data', '2. Purpose and scope', '3. Evidence received', '4. Tools', '5. Methodology', '6. Findings', '7. Timeline', '8. Conclusions', '9. Limitations', '10. Annexes'];
S.push({ html: T => `${desk(['word'], WIN('w1', 260, 30, 1400, 980, 'Plantilla-Informe-Forense-LAB02.docx - Word', 'word', `<div class="wd"><div class="pg"><h3>${T('Informe forense · Caso LAB02-2026-001', 'Forensic report · Case LAB02-2026-001')}</h3>${SECS.map((s, i) => `<div class="sec" id="sc${i}">${T(s, SECS_EN[i])}</div>`).join('')}</div></div>`))}
  <div class="card2" id="rule" style="left:1180px;top:640px;width:640px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#22d3ee"><div style="font:700 28px Chakra;color:#22d3ee">${T('Cada afirmación con su evidencia', 'Every statement with its evidence')}</div><div style="font:500 22px JB;color:#e6eefc;margin-top:10px">${T('filtro · paquete · hora · captura', 'filter · packet · time · screenshot')}</div></div>`,
  frame: a => { a.win('#w1', 0); for (let i = 0; i < 10; i++) { const k = a.c(1) + i * (a.c(2) - a.c(1)) / 10; a.set('#sc' + i, 'background', a.u > k && a.u < k + .04 ? 'rgba(65,165,238,.25)' : ''); } a.show('#rule', a.c(2), null, 'pop'); } });

/* ===== 31 · Cierre ===== */
const DONE = [['P1 · 192.168.1.10 · 2c:3b:70:1c:58:57 · DNS 200.21.200.10', 'Q1 · 192.168.1.10 · 2c:3b:70:1c:58:57 · DNS 200.21.200.10'], ['P2 · 8 sitios · 17:47:16 → 17:49:10', 'Q2 · 8 sites · 17:47:16 → 17:49:10'], ['P3 · Basic + POST por HTTP · curl/8.22.0', 'Q3 · Basic + POST over HTTP · curl/8.22.0'], ['P4 · PNG 8090 bytes · SHA-256 541a1ef5…', 'Q4 · PNG 8090 bytes · SHA-256 541a1ef5…'], ['P5 · SNI y DNS sí · contenido no', 'Q5 · SNI and DNS yes · content no'], ['P6 · 11 MB Windows Update · TCP 71 %', 'Q6 · 11 MB Windows Update · TCP 71%']];
S.push({ html: T => `${bgCyber}${KICK(T('Hecho e interpretación, con evidencia', 'Fact and interpretation, with evidence'), 100)}
  ${DONE.map((d, i) => `<div class="card2" id="d${i}" style="left:150px;top:${220 + i * 112}px;width:1120px;height:92px;display:flex;align-items:center;gap:22px;padding:0 28px;opacity:0"><div style="font:700 36px Chakra;color:#34d399">✔</div><div style="font:600 25px Plex;color:#fff">${T(d[0], d[1])}</div></div>`).join('')}
  <div class="card2" id="eq" style="left:1330px;top:240px;width:440px;padding:30px;opacity:0;visibility:hidden;border-color:#fbbf24;text-align:center"><div style="font:700 30px Chakra;color:#fbbf24">${T('El equipo ≠ la persona', 'The computer ≠ the person')}</div><div style="font:500 21px Plex;color:#e6eefc;margin-top:8px">${T('La captura muestra lo que hizo el equipo, no quién estaba frente a él.', 'The capture shows what the computer did, not who was at it.')}</div></div>
  <div class="card2" id="go" style="left:1330px;top:560px;width:440px;padding:36px;opacity:0;visibility:hidden;text-align:center"><div style="font:700 40px Chakra;color:#22d3ee">${T('Su turno', 'Your turn')}</div><div style="font:500 23px Plex;color:#e6eefc;margin-top:12px">${T('Descargue la captura, siga los pasos y construya su informe.', 'Download the capture, follow the steps and build your report.')}</div></div>`,
  frame: a => { for (let i = 0; i < 6; i++) a.show('#d' + i, .03 + i * .05, null, 'left'); a.show('#eq', a.c(1), null, 'pop'); a.show('#go', a.c(2), null, 'pop'); } });

/* ===== escenas para principiantes (v2) ===== */
const BCARD = (id, x, y, w, title, body, col = '#22d3ee') => `<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:24px 30px;opacity:0;visibility:hidden;border-color:${col}"><div style="font:700 30px Chakra;color:${col}">${title}</div>${body ? `<div style="font:500 22px/1.45 Plex;color:#e6eefc;margin-top:8px">${body}</div>` : ''}</div>`;
const EMO = (id, x, y, e, lab, sz = 84, col = '#e6eefc') => `<div id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:220px;margin-left:-110px;text-align:center;opacity:0"><div style="font-size:${sz}px;line-height:1">${e}</div><div style="font:600 22px Plex;color:${col};margin-top:8px">${lab}</div></div>`;
const LINE = (id, x0, y0, x1, y1, col = '#22d3ee') => { const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; return `<div id="${id}" style="position:absolute;left:${x0}px;top:${y0}px;width:${L}px;height:4px;background:${col};box-shadow:0 0 12px ${col};transform-origin:0 50%;transform:rotate(${ang}deg) scaleX(0)" data-ang="${ang}"></div>`; };
const grow = (a, id, k0, k1) => { const el = gid(id); if (el) el.style.transform = `rotate(${el.dataset.ang}deg) scaleX(${a.ease(k0, k1).toFixed(3)})`; };
const op = (a, sel, k, d = .03) => a.set(sel, 'opacity', a.ease(k, k + d).toFixed(2));

/* --- ¿Qué es una red? --- */
const B_NET = { html: T => `${bgCyber}${KICK(T('¿Qué es una red?', 'What is a network?'), 100)}
  <div class="card2" id="house" style="left:150px;top:230px;width:980px;height:640px;opacity:0;visibility:hidden;border-color:#38bdf8"><div style="font:700 26px Chakra;color:#38bdf8">🏠 ${T('Red de la casa (red local)', 'Home network (local network)')}</div></div>
  ${EMO('dv0', 300, 340, '💻', T('Portátil', 'Laptop'))}${EMO('dv1', 300, 520, '📱', T('Celular', 'Phone'))}${EMO('dv2', 300, 700, '📺', T('Televisor', 'TV'))}
  ${LINE('l0', 380, 390, 780, 560)}${LINE('l1', 380, 570, 780, 570)}${LINE('l2', 380, 750, 780, 585)}
  ${EMO('rt', 880, 500, '📶', 'Router', 110, '#fbbf24')}
  ${TG('wf', 470, 800, T('Cable o Wi‑Fi (sin cables)', 'Cable or Wi‑Fi (wireless)'), 'g')}
  ${TG('pt', 760, 690, T('= la portería del edificio', '= the building’s front desk'), 'v')}
  ${LINE('l3', 990, 560, 1360, 560, '#fbbf24')}
  <div class="card2" id="net" style="left:1360px;top:230px;width:420px;height:640px;opacity:0;visibility:hidden;border-color:#a78bfa;text-align:center"><div style="font:700 26px Chakra;color:#a78bfa">🌐 Internet</div><div style="font-size:72px;margin-top:60px;line-height:1.3">🏢 🏬<br>🏫 🏦<br>🏥 🏢</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:30px">${T('La red de todas las redes: una ciudad llena de edificios', 'The network of all networks: a city full of buildings')}</div></div>`,
  frame: a => { a.show('#house', a.c(1) - .02, null, 'up'); for (let i = 0; i < 3; i++) op(a, '#dv' + i, a.c(1) + i * .03);
    op(a, '#rt', a.c(2)); for (let i = 0; i < 3; i++) grow(a, 'l' + i, a.c(2) + .03 + i * .02, a.c(2) + .08 + i * .02); a.show('#wf', a.c(2) + .08, null, 'up');
    a.show('#pt', a.c(3), null, 'pop'); grow(a, 'l3', a.c(3) + .03, a.c(3) + .1); a.show('#net', a.c(4) - .01, null, 'left'); } };

/* --- ¿Qué es grabar el tráfico? (v = 'est' | 'doc') --- */
const B_REC = v => ({ html: T => `${bgCyber}${KICK(v === 'est' ? T('¿Qué es grabar el tráfico?', 'What is recording traffic?') : T('¿Qué es capturar tráfico?', 'What is capturing traffic?'), 100)}
  ${EMO('pc', 330, 330, '💻', T('Computador', 'Computer'), 120)}
  <div id="door" style="position:absolute;left:520px;top:340px;width:16px;height:220px;background:#38bdf8;border-radius:8px;box-shadow:0 0 18px #38bdf8;opacity:0"></div>
  ${EMO('cam', 528, 190, '📹', T('Cámara en la puerta', 'Camera at the door'), 70, '#fbbf24')}
  ${Array.from({ length: 6 }, (_, i) => `<div id="pq${i}" style="position:absolute;left:0;top:${370 + (i % 3) * 45}px;padding:6px 14px;border-radius:8px;font:700 20px JB;color:#fff;background:${['#0e7490', '#1e40af', '#5b21b6'][i % 3]};opacity:0">📦</div>`).join('')}
  <div class="card2" id="log" style="left:1000px;top:230px;width:780px;height:330px;padding:20px 26px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 24px Chakra;color:#fbbf24">📝 ${T('Lo que anota la cámara', 'What the camera writes down')}</div>${['17:47:02.118', '17:47:02.131', '17:47:02.164', '17:47:02.190', '17:47:02.207'].map((t, i) => `<div id="lg${i}" style="font:500 22px JB;color:#e6eefc;margin-top:8px;opacity:0">${T('paquete', 'packet')} ${i + 1} · ${t} · ${i % 2 ? T('entra ⬅', 'in ⬅') : T('sale ➡', 'out ➡')}</div>`).join('')}<div style="font:500 17px Plex;color:#9fb3d6;margin-top:10px">(${T('horas de ejemplo', 'example times')})</div></div>
  <div class="card2" id="fl" style="left:150px;top:640px;width:760px;padding:22px 28px;opacity:0;visibility:hidden"><div style="font-size:54px">🗂</div><div style="font:600 22px JB;color:#67e8f9;margin-top:6px">LAB02_WIFI_GUILLE_20261123.pcapng</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:6px">pcapng = ${T('captura de paquetes', 'packet capture')}</div></div>
  <div class="card2" id="pl" style="left:1000px;top:640px;width:780px;padding:22px 28px;opacity:0;visibility:hidden;border-color:#34d399"><div style="display:flex;gap:22px;align-items:center"><div style="font-size:60px">▶️</div><div><div style="font:700 28px Chakra;color:#34d399">Wireshark</div><div style="font:500 22px Plex;color:#e6eefc">${T('Reproduce la grabación, como un video de paquetes', 'Plays back the recording, like a video of packets')}</div></div></div></div>
  ${TG('fin', 640, 920, v === 'est' ? T('🔒 La grabación no cambia: revísela cuantas veces quiera', '🔒 The recording does not change: review it as often as you like') : T('⚠ Lo que no se graba en el momento, se pierde', '⚠ What is not recorded at the moment is lost'), v === 'est' ? 'g' : 'bad')}`,
  frame: a => { op(a, '#pc', a.c(1) - .02); op(a, '#door', a.c(1)); op(a, '#cam', a.c(1) + .02); a.show('#log', a.c(1) + .04, null, 'up');
    for (let i = 0; i < 6; i++) { const t0 = a.c(1) + .03 + i * .035, p = a.prog(t0, t0 + .09); const x = i % 2 ? 900 - p * 500 : 400 + p * 500; a.set('#pq' + i, 'opacity', p > 0 && p < 1 ? '1' : '0'); a.set('#pq' + i, 'transform', `translateX(${x.toFixed(0)}px)`); }
    for (let i = 0; i < 5; i++) op(a, '#lg' + i, a.c(1) + .07 + i * .035);
    a.show('#fl', a.c(2), null, 'up'); a.show('#pl', a.c(3), null, 'up'); a.show('#fin', a.c(4), null, 'pop'); } });

/* --- cómo leer una fila --- */
const ROWC = [['No.', '1', 90], ['Time', '17:47:02', 170], ['Source', '192.168.1.10', 230], ['Destination', '200.21.200.10', 240], ['Protocol', 'DNS', 140], ['Length', '75', 120], ['Info', 'Standard query A www.unad.edu.co', 560]];
const B_ROW = { html: T => `${bgCyber}${KICK(T('Cómo leer una fila de Wireshark', 'How to read a Wireshark row'), 100)}
  <div id="tbl" style="position:absolute;left:150px;top:240px;width:1620px;border-radius:10px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.5);opacity:0">
   <div style="display:grid;grid-template-columns:${ROWC.map(c => c[2] + 'px').join(' ')};background:#e5e7eb;font:700 22px 'Segoe UI',Plex;color:#111">${ROWC.map((c, i) => `<div id="hc${i}" style="padding:12px 14px;border-right:1px solid #cbd5e1">${c[0]}</div>`).join('')}</div>
   <div style="display:grid;grid-template-columns:${ROWC.map(c => c[2] + 'px').join(' ')};background:#e0f2fe;font:500 22px JB;color:#111">${ROWC.map((c, i) => `<div id="vc${i}" style="padding:14px;border-right:1px solid #cbd5e1;transition:none">${c[1]}</div>`).join('')}</div></div>
  <div style="position:absolute;left:150px;top:350px;font:500 18px Plex;color:#9fb3d6">(${T('fila de ejemplo', 'example row')})</div>
  ${[[T('Número de orden: como el número de página', 'Order number: like a page number'), 0], [T('Hora · quién envía · quién recibe', 'Time · who sends · who receives'), 1], [T('Idioma (protocolo) · tamaño en bytes', 'Language (protocol) · size in bytes'), 2], [T('Resumen: como el asunto de un correo', 'Summary: like an email subject'), 3]].map((x, i) => `<div class="tag ${i === 3 ? 'g' : ''}" id="ex${i}" style="left:${[150, 400, 1000, 1210][i]}px;top:${430 + i * 0}px;opacity:0;visibility:hidden;max-width:520px">${x[0]}</div>`).join('')}
  <div class="card2" id="ph" style="left:150px;top:600px;width:1620px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 26px Chakra;color:#fbbf24">📞 ${T('Se parece al registro de llamadas del celular', 'It looks like your phone’s call log')}</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:14px;font:600 22px Plex;color:#e6eefc">${[['#', '3'], [T('Hora', 'Time'), '9:14'], [T('De', 'From'), T('Mamá', 'Mom')], [T('Para', 'To'), T('Yo', 'Me')], [T('Nota', 'Note'), T('Llamada perdida', 'Missed call')]].map(x => `<div style="padding:12px;border-radius:8px;background:rgba(15,23,42,.7)"><div style="color:#9fb3d6;font-size:18px">${x[0]}</div>${x[1]}</div>`).join('')}</div></div>`,
  frame: a => { a.set('#tbl', 'opacity', a.ease(.02, .06).toFixed(2)); a.show('#ph', a.c(0) + .06, null, 'up');
    const grp = [[0], [1, 2, 3], [4, 5], [6]]; for (let g = 0; g < 4; g++) { const on = a.u >= a.c(g + 1) - .01 && (g === 3 || a.u < a.c(g + 2) - .01); grp[g].forEach(i => { a.set('#vc' + i, 'background', on ? '#fde68a' : 'transparent'); a.set('#hc' + i, 'background', on ? '#fbbf24' : 'transparent'); }); a.show('#ex' + g, a.c(g + 1) - .01, g === 3 ? null : a.c(g + 2) - .01, 'up'); } } };

/* --- ¿Qué es el DNS? --- */
const B_DNS = { html: T => `${bgCyber}${KICK(T('¿Qué es el DNS?', 'What is DNS?'), 100)}
  <div class="card2" id="nm" style="left:150px;top:240px;width:760px;padding:24px 30px;opacity:0;visibility:hidden"><div style="font:600 30px JB;color:#fff">www.unad.edu.co</div><div style="font:500 22px Plex;color:#f87171;margin-top:10px">💻 ${T('El computador no entiende nombres…', 'The computer does not understand names…')}</div><div style="font:600 26px JB;color:#67e8f9;margin-top:10px">${T('…solo números: la IP', '…only numbers: the IP')}</div></div>
  <div class="card2" id="ag" style="left:1010px;top:240px;width:760px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 26px Chakra;color:#fbbf24">📱 ${T('Agenda de contactos', 'Contact list')}</div>${[[T('Mamá', 'Mom'), '300 ··· ····'], [T('Trabajo', 'Work'), '601 ··· ····']].map(x => `<div style="display:flex;justify-content:space-between;font:600 24px Plex;color:#e6eefc;margin-top:12px;padding:10px 14px;border-radius:8px;background:rgba(15,23,42,.7)"><span>👤 ${x[0]}</span><span style="font-family:JB">${x[1]}</span></div>`).join('')}<div style="font:600 24px Plex;color:#34d399;margin-top:14px">DNS = ${T('nombre ➜ número', 'name ➜ number')}</div></div>
  <div id="qq" style="position:absolute;left:150px;top:600px;width:1620px;opacity:0"><div style="display:flex;align-items:center;gap:24px"><div style="font-size:70px">💻</div><div style="flex:1;position:relative;height:60px"><div id="ql" style="position:absolute;top:28px;left:0;right:0;height:4px;background:#38bdf8;box-shadow:0 0 12px #38bdf8;transform-origin:left;transform:scaleX(0)"></div><div style="position:absolute;top:-16px;left:0;right:0;text-align:center;font:600 24px JB;color:#e6eefc">«¿${T('Número de', 'Number of')} www.unad.edu.co?» 👁 ${T('sin cifrar', 'unencrypted')}</div></div><div style="font:700 30px Chakra;color:#38bdf8;padding:16px 24px;border:3px solid #38bdf8;border-radius:12px">DNS</div></div></div>
  <div class="card2" id="hs" style="left:150px;top:760px;width:1620px;padding:20px 30px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 26px Chakra;color:#34d399">📜 ${T('Las consultas DNS = lista de sitios que el equipo quiso visitar', 'DNS queries = list of sites the computer wanted to visit')}</div><div style="font:600 22px JB;color:#e6eefc;margin-top:10px">www.unad.edu.co · www.bing.com · wetransfer.com · www.eltiempo.com · …</div></div>`,
  frame: a => { a.show('#nm', a.c(1) - .02, null, 'up'); a.show('#ag', a.c(2) - .01, null, 'up'); op(a, '#qq', a.c(3)); a.set('#ql', 'transform', `scaleX(${a.ease(a.c(3) + .02, a.c(3) + .1).toFixed(3)})`); a.show('#hs', a.c(4), null, 'up'); } };

/* --- postal o sobre cerrado --- */
const B_LOCK = { html: T => `${bgCyber}${KICK(T('¿Postal o sobre cerrado?', 'Postcard or sealed envelope?'), 100)}
  <div class="card2" id="pc" style="left:150px;top:250px;width:780px;height:430px;padding:28px 32px;opacity:0;visibility:hidden;border-color:#f87171"><div style="font:700 32px Chakra;color:#f87171">HTTP · ${T('tarjeta postal', 'postcard')} 💌</div><div style="margin-top:24px;padding:26px;border-radius:12px;background:#fef3c7;color:#111;font:500 26px/1.6 'Segoe Print','Comic Sans MS',Plex;transform:rotate(-2deg)">${T('Para', 'To')}: www.ejemplo.com<br>${T('usuario', 'user')} = ana<br>${T('clave', 'password')} = 1234</div><div style="font:600 24px Plex;color:#fca5a5;margin-top:24px">👁 ${T('Cualquiera que la tenga la puede leer', 'Anyone holding it can read it')}</div></div>
  <div class="card2" id="en" style="left:990px;top:250px;width:780px;height:430px;padding:28px 32px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 32px Chakra;color:#34d399">HTTPS · ${T('sobre cerrado', 'sealed envelope')} 🔒</div><div style="margin-top:24px;height:200px;border-radius:12px;background:linear-gradient(160deg,#e5e7eb,#cbd5e1);position:relative;color:#111;font:600 24px Plex"><div style="position:absolute;left:24px;top:20px">${T('Para', 'To')}: www.ejemplo.com</div><div style="position:absolute;right:30px;bottom:20px;font-size:70px">🔒</div><svg style="position:absolute;inset:0" width="716" height="200"><path d="M0 0 L358 110 L716 0" fill="none" stroke="#94a3b8" stroke-width="3"/></svg></div><div style="font:600 24px Plex;color:#6ee7b7;margin-top:24px">✔ ${T('Se ve a quién va, pero no lo que dice', 'You see who it is for, but not what it says')}</div></div>
  ${TG('both', 690, 730, T('En este caso hubo de las dos', 'In this case there was some of both'), 'v')}`,
  frame: a => { a.show('#pc', a.c(1) - .02, null, 'left'); a.show('#en', a.c(2) - .02, null, 'left'); a.show('#both', a.c(3), null, 'pop'); } };

/* --- ¿Qué es un guion? (docente) --- */
const RECI = [['🥚', 'Romper los huevos', 'Crack the eggs'], ['🥣', 'Batir 1 minuto', 'Beat for 1 minute'], ['🍳', 'Freír', 'Fry']];
const SCRL = [['Abrir el sitio 1 · anotar la hora', 'Open site 1 · write the time'], ['Esperar 15–20 s', 'Wait 15–20 s'], ['Abrir el sitio 2 · anotar la hora', 'Open site 2 · write the time'], ['…', '…'], ['Peticiones con curl · anotar la hora', 'Requests with curl · write the time']];
const B_SCRIPT = { html: T => `${bgCyber}${KICK(T('¿Qué es un guion?', 'What is a script?'), 100)}
  <div class="card2" id="rc" style="left:150px;top:240px;width:640px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 28px Chakra;color:#fbbf24">📖 ${T('Receta', 'Recipe')}</div>${RECI.map((r, i) => `<div style="font:600 24px Plex;color:#e6eefc;margin-top:14px">${i + 1}. ${r[0]} ${T(r[1], r[2])}</div>`).join('')}</div>
  <div style="position:absolute;left:830px;top:380px;font:700 60px Plex;color:#22d3ee;opacity:0" id="eq">≈</div>
  ${NOTE('np', 940, 230, 840, 470, 'GENERAR-trafico-del-caso.bat', `<div style="font:500 22px/1.8 Consolas,JB,monospace;color:#111">${SCRL.map((l, i) => `<div id="sl${i}" style="opacity:0">${i === 3 ? '…' : (i + 1 > 3 ? i : i + 1) + '. ' + T(l[0], l[1])}</div>`).join('')}<div style="color:#64748b;font-size:17px;margin-top:6px">(${T('representación en palabras sencillas', 'shown in plain words')})</div></div>`)}
  ${TG('dc', 960, 740, T('Archivo punto bat · se ejecuta con doble clic', 'Dot bat file · runs with a double-click'), 'g')}
  <div class="card2" id="lg" style="left:150px;top:640px;width:640px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#34d399"><div style="font:700 26px Chakra;color:#34d399">✔ ${T('Siempre igual · cada paso con su hora', 'Always the same · each step with its time')}</div><div style="font:500 22px JB;color:#e6eefc;margin-top:10px">registro-acciones-LAB02.txt</div></div>`,
  frame: a => { a.show('#rc', a.c(1) - .02, null, 'up'); op(a, '#eq', a.c(1) + .04); a.win('#np', a.c(1) + .05); for (let i = 0; i < 5; i++) op(a, '#sl' + i, a.c(1) + .08 + i * .03); a.show('#dc', a.c(2), null, 'up'); a.show('#lg', a.c(3), null, 'up'); } };

/* --- cadena de custodia (docente) --- */
const HANDS = [['📹', 'Docente graba', 'Instructor records', '23/11 · 17:46'], ['#️⃣', 'Calcula hashes', 'Computes hashes', '23/11 · 17:55'], ['☁️', 'Copia a Drive', 'Copies to Drive', T0 => T0('fecha', 'date')], ['🎓', 'Estudiante recibe', 'Student receives', T0 => T0('fecha', 'date')]];
const B_COC = { html: T => `${bgCyber}${KICK(T('¿Qué es la cadena de custodia?', 'What is the chain of custody?'), 100)}
  <div class="card2" id="pk" style="left:150px;top:230px;width:1620px;padding:22px 30px;opacity:0;visibility:hidden;border-color:#fbbf24"><div style="font:700 26px Chakra;color:#fbbf24">📦 ${T('Como un paquete de mensajería: firma cada vez que cambia de manos', 'Like a courier package: a signature each time it changes hands')}</div><div style="display:flex;gap:16px;margin-top:16px;font:600 22px Plex;color:#e6eefc">${[T('Remitente ✍', 'Sender ✍'), T('Bodega ✍', 'Warehouse ✍'), T('Mensajero ✍', 'Courier ✍'), T('Destinatario ✍', 'Recipient ✍')].map(x => `<div style="flex:1;padding:12px;border-radius:8px;background:rgba(15,23,42,.7);text-align:center">${x}</div>`).join('')}</div></div>
  ${HANDS.map((h, i) => `<div class="card2" id="hd${i}" style="left:${150 + i * 415}px;top:470px;width:380px;height:220px;padding:22px;text-align:center;opacity:0;visibility:hidden"><div style="font-size:60px">${h[0]}</div><div style="font:700 24px Plex;color:#fff;margin-top:8px">${T(h[1], h[2])}</div><div style="font:500 20px JB;color:#9fb3d6;margin-top:6px">${fT(h[3], T)} · ✍</div></div>`).join('')}
  ${BCARD('ok', 150, 760, 1620, '✔ ' + T('Registro + hash = se puede demostrar que no cambió', 'Log + hash = you can prove it did not change'), '', '#34d399')}`,
  frame: a => { a.show('#pk', a.c(1) - .02, null, 'up'); for (let i = 0; i < 4; i++) a.show('#hd' + i, a.c(2) + i * .04, null, 'up'); a.show('#ok', a.c(3), null, 'up'); } };
const B_HASH = { html: T => `${bgCyber}${KICK(T('¿Qué es un hash?', 'What is a hash?'), 100)}
  <div style="position:absolute;left:1500px;top:90px;font-size:120px;opacity:.9" id="fp">🫆</div>
  <div class="card2" id="h0" style="left:150px;top:260px;width:1620px;padding:24px 30px;opacity:0;visibility:hidden"><div style="display:grid;grid-template-columns:420px 80px 1fr;align-items:center"><span style="font:700 30px Plex;color:#fff">«La evidencia no cambia<b style="color:#34d399">.</b>»</span><span style="font:700 40px Plex;color:#22d3ee">➜</span><span id="x0" style="font:600 22px JB;color:#67e8f9;word-break:break-all"></span></div></div>
  <div class="card2" id="h1" style="left:150px;top:460px;width:1620px;padding:24px 30px;opacity:0;visibility:hidden;border-color:#f87171"><div style="display:grid;grid-template-columns:420px 80px 1fr;align-items:center"><span style="font:700 30px Plex;color:#fff">«La evidencia no cambia<b style="color:#f87171">!</b>»</span><span style="font:700 40px Plex;color:#f87171">➜</span><span id="x1" style="font:600 22px JB;color:#fca5a5;word-break:break-all"></span></div></div>
  <div class="tag" id="t64" style="left:150px;top:400px;opacity:0;visibility:hidden">SHA-256 · 64 ${T('caracteres', 'characters')}</div>
  ${BCARD('cc', 150, 690, 1620, '✔ ' + T('Mismo hash = mismo archivo, bit a bit', 'Same hash = same file, bit by bit'), T('Un solo carácter distinto cambia toda la huella.', 'A single different character changes the whole fingerprint.'), '#34d399')}`,
  frame: a => { const H0 = 'db2ab2d5b1ff1f4afc91ad50c5179684453bc5785c9cc7dc1685b3e13d62385a', H1 = '764a17e06dfcae243c71fe9e54d636af96f6c1857179e83c1a17828872935d27';
    a.show('#h0', a.c(2) - .02, null, 'up'); const p0 = a.prog(a.c(2), a.c(2) + .1); a.text('#x0', p0 < 1 ? HEXR(64, Math.floor(a.p * 14)).toLowerCase() : H0); a.show('#t64', a.c(2) + .1, null, 'up');
    a.show('#h1', a.c(3), null, 'up'); const p1 = a.prog(a.c(3) + .02, a.c(3) + .1); a.text('#x1', p1 < 1 ? HEXR(64, Math.floor(a.p * 14) + 5).toLowerCase() : H1); a.show('#cc', a.c(4), null, 'up'); } };
const B_PS = { html: T => desk(['term'], `<div class="card2" id="sm" style="left:120px;top:250px;width:620px;height:600px;padding:24px;background:#f3f4f6;color:#111;opacity:0;visibility:hidden"><div style="border:2px solid #0067c0;border-radius:20px;padding:10px 18px;font:500 20px 'Segoe UI',Plex;background:#fff">🔎 <span id="sq"></span></div><div id="res" style="margin-top:24px;padding:16px;border-radius:8px;background:#dbeafe;display:flex;gap:16px;align-items:center;opacity:0"><span style="font-size:44px">🟦</span><div><b style="font:700 22px Plex">Windows PowerShell</b><div style="color:#555">${T('Aplicación', 'App')}</div></div></div></div>
  ${TERM('w1', 820, 150, 1000, 440, cmd('c1') + out('er', ['<span style="color:#f87171">New-Item : No se encuentra el parámetro…</span>']) + cmd('c2'))}
  ${TG('t1', 840, 640, T('Pegar: clic derecho o Ctrl+V · luego Enter', 'Paste: right-click or Ctrl+V · then Enter'), 'g')}${TG('t2', 840, 720, T('¿Rojo? Revise que copió el comando completo', 'Red? Check you copied the whole command'), 'bad')}
  <div style="position:absolute;left:870px;top:1036px;width:46px;height:40px;border-radius:6px;background:#2563eb;opacity:.9" id="win"></div>`),
  frame: a => { a.show('#sm', a.c(1), a.c(2) + .05, 'up'); a.text('#sq', 'PowerShell'.slice(0, Math.round(10 * a.prog(a.c(1) + .04, a.c(1) + .14)))); a.set('#res', 'opacity', a.ease(a.c(1) + .14, a.c(1) + .17).toFixed(2));
    a.cur([[0, 1300, 900], [a.c(1) - .03, 892, 1056, 1], [a.c(1) + .18, 400, 370], [a.c(1) + .21, 400, 370, 1], [.99, 1300, 520]]);
    a.win('#w1', a.c(2)); a.type('#c1', 'New-Item -ItemType Directory -Path C:\\Forense\\evi', a.c(3), a.c(3) + .06); a.lines('#er', a.c(4), a.c(4) + .02); a.type('#c2', 'New-Item -ItemType Directory -Force -Path C:\\Forense\\evidencia', a.c(4) + .08, a.c(4) + .16); a.show('#t1', a.c(3), null, 'up'); a.show('#t2', a.c(4), null, 'up'); } };

S.splice(3, 0, B_NET); S.splice(8, 0, B_REC('est')); S.splice(11, 0, B_PS); S.splice(13, 0, B_HASH); S.splice(20, 0, B_ROW); S.splice(25, 0, B_DNS); S.splice(28, 0, B_LOCK);
if (S.length !== 38) console.error("scene count", S.length);
window.SCENES = S;
}

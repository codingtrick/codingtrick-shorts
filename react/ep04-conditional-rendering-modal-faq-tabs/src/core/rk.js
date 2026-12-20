// React series helpers (16:9): VS Code-style editor, browser window, terminal, HTML buttons, website mock, cookie cutter.
// All draw immediately with the shared ctx. Content area y 160..900 (watermark top-left, captions y~985).
import { ctx, C, clamp, lerp, eo, eob, rr, circle, line, TAU } from './lib.js';

export const MONO = 'ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace';
const ED = { bg: '#1E1E1E', bar: '#252526', tab: '#1E1E1E', tabOff: '#2D2D2D', gut: '#858585', txt: '#D4D4D4', kw: '#C586C0', fn: '#DCDCAA',
  tag: '#569CD6', comp: '#4EC9B0', str: '#CE9178', attr: '#9CDCFE', pun: '#808080', num: '#B5CEA8', sel: '#FFD43B' };
const KW = /^(function|return|export|default|import|from|const|let)$/;

/** colour tokens of one line of JSX / CSS / shell */
function tokens(s, lang) {
  const out = []; let m; const re = /('[^']*'?|"[^"]*"?|<\/?|\/?>|[A-Za-z_$][\w$.-]*|#[0-9A-Fa-f]+|\d+px|\d+|\s+|.)/g;
  let inTag = false, prev = '';
  while ((m = re.exec(s))) {
    const t = m[0]; let col = ED.txt;
    if (lang === 'sh') col = t === '$' ? ED.comp : ED.txt;
    else if (lang === 'css') {
      if (/^\.[\w-]+/.test(t)) col = ED.fn; else if (/^[\w-]+$/.test(t) && /:/.test(s.slice(m.index + t.length, m.index + t.length + 2))) col = ED.attr;
      else if (/^(#|\d)/.test(t) || /^(white|none|blue)$/.test(t)) col = ED.str; else if (/^[{}:;]$/.test(t)) col = ED.txt;
    } else {
      if (t[0] === "'" || t[0] === '"') col = ED.str;
      else if (t === '<' || t === '</' || t === '>' || t === '/>') { col = ED.pun; inTag = t === '<' || t === '</'; if (t === '>' || t === '/>') inTag = false; }
      else if (prev === '<' || prev === '</') col = /^[A-Z]/.test(t) ? ED.comp : ED.tag;
      else if (inTag && /^[a-zA-Z]/.test(t)) col = ED.attr;
      else if (/^(true|false)$/.test(t)) col = ED.tag;
      else if (KW.test(t)) col = ED.kw;
      else if (/^[A-Za-z_$]/.test(t) && s[m.index + t.length] === '(') col = ED.fn;
      else if (/^\d/.test(t)) col = ED.num;
    }
    if (t.trim()) prev = t;
    out.push([t, col]);
  }
  return out;
}

/**
 * Code editor. lines: [string | { s, p (typed 0..1), h (height 0..1), hl, red, strike, n (line number as in the real file) }]
 * o = { tabs: ['Button.jsx', ...], active: 0, fs, a, lang: 'jsx'|'css'|'sh', cursor: true, title }
 */
export function editor(x, y, w, h, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  const L = lines.map((l) => (typeof l === 'string' ? { s: l } : l));
  ctx.save(); ctx.globalAlpha = a;
  ctx.translate(x + w / 2, y + h / 2); const sc = o.sc ?? 1; ctx.scale(sc, sc); ctx.translate(-(x + w / 2), -(y + h / 2));
  rr(x, y + 10, w, h, 22); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
  rr(x, y, w, h, 22); ctx.fillStyle = ED.bg; ctx.fill();
  ctx.save(); rr(x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = ED.bar; ctx.fillRect(x, y, w, 64);
  // tabs
  let tx = x + 18; const tabs = o.tabs || ['App.jsx'];
  tabs.forEach((t, i) => {
    ctx.font = `600 24px Inter`; const tw = ctx.measureText(t).width + 64, on = i === (o.active || 0);
    ctx.fillStyle = on ? ED.tab : ED.tabOff; ctx.fillRect(tx, y + 10, tw, 54);
    if (on) { ctx.fillStyle = C.yellow; ctx.fillRect(tx, y + 10, tw, 4); }
    circle(tx + 24, y + 38, 7, /css/.test(t) ? '#42A5F5' : /sh|term/i.test(t) ? '#9E9E9E' : '#4FD1E8');
    ctx.fillStyle = on ? '#FFFFFF' : '#9A9A9A'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(t, tx + 40, y + 39); tx += tw + 4;
  });
  // fit font to the longest line
  const maxLen = Math.max(...L.map((l) => l.s.length), 10);
  ctx.font = `500 100px ${MONO}`; const cw100 = ctx.measureText('M').width;
  const nVis = L.reduce((n, l) => n + clamp(l.h ?? 1), 0), gutter = 76;
  const fs = Math.min(o.fs || 32, (w - gutter - 40) / (maxLen * cw100 / 100), (h - 64 - 44) / (Math.max(nVis, 1) * 1.6));
  const lh = fs * 1.6; ctx.font = `500 ${fs}px ${MONO}`; const cw = ctx.measureText('M').width;
  let ly = y + 64 + 22, num = o.start || 1, curX = null, curY = null;
  L.forEach((l) => {
    const hh = clamp(l.h ?? 1); if (hh <= 0) return;
    const rowH = lh * eo(hh), cy = ly + rowH / 2;
    ctx.globalAlpha = a * hh;
    if (l.hl) { ctx.fillStyle = l.red ? 'rgba(214,40,57,0.28)' : 'rgba(255,212,59,0.16)'; ctx.globalAlpha = a * hh * clamp(l.hl); ctx.fillRect(x + 6, ly, w - 12, rowH); ctx.globalAlpha = a * hh;
      ctx.fillStyle = l.red ? C.red : C.yellow; ctx.fillRect(x + 6, ly, 6, rowH); }
    ctx.textBaseline = 'middle'; ctx.textAlign = 'right'; ctx.fillStyle = ED.gut; ctx.font = `500 ${fs * 0.8}px ${MONO}`; if (l.n != null) num = l.n; ctx.fillText(String(num++), x + gutter - 18, cy);
    ctx.textAlign = 'left'; ctx.font = `500 ${fs}px ${MONO}`;
    const p = clamp(l.p ?? 1), n = Math.round(l.s.length * p); let px = x + gutter, used = 0;
    for (const [t, col] of tokens(l.s, o.lang || 'jsx')) {
      if (used >= n) break; const part = t.slice(0, n - used); used += t.length;
      ctx.fillStyle = l.dim ? '#6A6A6A' : col; ctx.fillText(part, px, cy); px += part.length * cw;
    }
    if (l.strike) { ctx.globalAlpha = a * clamp(l.strike); line([[x + gutter - 6, cy], [x + gutter + l.s.length * cw * clamp(l.strike) + 6, cy]], C.red, 5); ctx.globalAlpha = a; }
    if (l.squig) { ctx.globalAlpha = a * clamp(l.squig); const [s0, s1] = l.sq || [0, l.s.length]; const pts = []; for (let k = 0; k <= (s1 - s0) * 3; k++) pts.push([x + gutter + s0 * cw + k * cw / 3, cy + fs * 0.62 + (k % 2 ? 4 : -2)]); line(pts, C.red, 3); ctx.globalAlpha = a; }
    if (p > 0 && p < 1) { curX = px; curY = cy; }
    if (l.cur) { curX = px; curY = cy; }
    ly += rowH;
  });
  if (curX != null && o.cursor !== false) { ctx.globalAlpha = a; ctx.fillStyle = '#AEAFAD'; ctx.fillRect(curX + 2, curY - fs * 0.65, 3, fs * 1.3); }
  ctx.restore();
  rr(x, y, w, h, 22); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}

/** browser window; content(cx, top, w, h) draws the page (white). o = { url, a, sc } */
export function browser(x, y, w, h, content, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; const sc = o.sc ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.scale(sc, sc); ctx.translate(-(x + w / 2), -(y + h / 2));
  rr(x, y + 10, w, h, 22); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
  rr(x, y, w, h, 22); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.save(); rr(x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = '#E8E6E1'; ctx.fillRect(x, y, w, 64);
  [C.red, C.yellow, C.leaf].forEach((c, i) => circle(x + 32 + i * 30, y + 32, 9, c));
  rr(x + 130, y + 14, w - 160, 36, 18); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.font = `600 22px Inter`; ctx.fillStyle = '#555'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(o.url || 'localhost:5173', x + 156, y + 33);
  if (content) content(x + w / 2, y + 64, w, h - 64);
  ctx.restore();
  rr(x, y, w, h, 22); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}

/**
 * an HTML button as the browser draws it. style 0 = default grey HTML button, 1 = styled (blue, white, rounded).
 * Values between morph. o = { col (styled bg), s (scale), a, label, text (0..1 white text), round (0..1), bgk (0..1 bg) }
 */
export function htmlButton(cx, cy, o = {}) {
  const a = o.a ?? 1, sc = o.s ?? 1; if (a <= 0 || sc <= 0) return;
  const bg = clamp(o.bgk ?? o.style ?? 0), tx = clamp(o.text ?? o.style ?? 0), rd = clamp(o.round ?? o.style ?? 0);
  const label = o.label || 'Click me';
  ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.scale(sc, sc);
  const fsz = lerp(30, 34, bg); ctx.font = `${bg > 0.5 ? 800 : 500} ${fsz}px Inter`; const tw = ctx.measureText(label).width;
  const pw = tw + lerp(28, 64, bg), ph = lerp(52, 76, bg), r = lerp(4, 16, rd);
  const col = o.col || C.shirt;
  rr(-pw / 2, -ph / 2, pw, ph, r);
  ctx.fillStyle = mix('#EFEFEF', col, bg); ctx.fill();
  ctx.lineWidth = 2 * (1 - bg); if (bg < 1) { ctx.strokeStyle = '#767676'; ctx.stroke(); }
  ctx.fillStyle = mix('#111111', '#FFFFFF', tx); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 2);
  ctx.restore();
}
function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function mix(c1, c2, t) { const a = hex(c1), b = hex(c2); return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`; }

/** dark terminal panel. lines: [{ s, p, col }] */
export function terminal(x, y, w, h, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; const sc = o.sc ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.scale(sc, sc); ctx.translate(-(x + w / 2), -(y + h / 2));
  rr(x, y + 10, w, h, 22); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
  rr(x, y, w, h, 22); ctx.fillStyle = '#0C0C0C'; ctx.fill();
  ctx.save(); rr(x, y, w, h, 22); ctx.clip(); ctx.fillStyle = '#2B2B2B'; ctx.fillRect(x, y, w, 56);
  [C.red, C.yellow, C.leaf].forEach((c, i) => circle(x + 32 + i * 30, y + 28, 9, c));
  ctx.font = `600 22px Inter`; ctx.fillStyle = '#BBB'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.title || 'Terminal', x + w / 2, y + 29);
  const fs = o.fs || 34; ctx.font = `600 ${fs}px ${MONO}`; ctx.textAlign = 'left'; const cw = ctx.measureText('M').width;
  let ly = y + 56 + 40, cur = null;
  lines.forEach((l) => {
    const p = clamp(l.p ?? 1); if (p <= 0) return;
    const n = Math.round(l.s.length * p), s = l.s.slice(0, n);
    if (l.s.startsWith('$ ')) { ctx.fillStyle = C.leaf; ctx.fillText('$', x + 30, ly); ctx.fillStyle = '#F2F2F2'; ctx.fillText(s.slice(2), x + 30 + cw * 2, ly); }
    else { if (l.bg) { ctx.fillStyle = l.bg; ctx.globalAlpha = a * 0.25; ctx.fillRect(x + 16, ly - fs * 0.8, w - 32, fs * 1.6); ctx.globalAlpha = a; } ctx.fillStyle = l.col || '#BFBFBF'; ctx.fillText(s, x + 30, ly); }
    if (p < 1) cur = [x + 30 + n * cw, ly];
    ly += fs * 1.7;
  });
  if (cur) { ctx.fillStyle = '#F2F2F2'; ctx.fillRect(cur[0] + 2, cur[1] - fs * 0.6, fs * 0.55, fs * 1.2); }
  ctx.restore(); rr(x, y, w, h, 22); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
}

/** a simple shop page: nav bar, 3 product cards with a button each. hi: { nav, card, btn } 0..1 highlight pulses */
export function shopPage(cx, top, w, h, hi = {}, t = 0) {
  const L0 = cx - w / 2;
  ctx.fillStyle = '#F7F7F7'; ctx.fillRect(L0, top, w, h);
  // nav
  ctx.fillStyle = C.navy; ctx.fillRect(L0, top, w, 70);
  ctx.font = '900 30px Inter'; ctx.fillStyle = C.yellow; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('ShopKart', L0 + 30, top + 36);
  ['Home', 'Deals', 'Cart'].forEach((m, i) => { ctx.font = '700 24px Inter'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(m, L0 + w - 330 + i * 105, top + 36); });
  if (hi.nav > 0) outline(L0 + w - 350, top + 10, 330, 52, hi.nav, t);
  const cwid = (w - 120) / 3;
  const items = [['Shoes', C.red], ['Watch', C.shirt], ['Bag', C.leaf]];
  items.forEach(([name, col], i) => {
    const x = L0 + 30 + i * (cwid + 30), y = top + 110, ch = h - 150;
    rr(x, y, cwid, ch, 18); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#DDD'; ctx.stroke();
    rr(x + 20, y + 20, cwid - 40, ch * 0.42, 12); ctx.fillStyle = col; ctx.globalAlpha *= 0.85; ctx.fill(); ctx.globalAlpha /= 0.85;
    ctx.font = '800 30px Inter'; ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.fillText(name, x + cwid / 2, y + ch * 0.42 + 60);
    ctx.font = '600 24px Inter'; ctx.fillStyle = '#777'; ctx.fillText('₹' + [999, 1499, 799][i], x + cwid / 2, y + ch * 0.42 + 100);
    htmlButton(x + cwid / 2, y + ch - 60, { style: 1, label: 'Buy now', s: 0.8 });
    if (hi.card > 0) outline(x - 6, y - 6, cwid + 12, ch + 12, hi.card, t + i * 0.2);
    if (hi.btn > 0) outline(x + cwid / 2 - 90, y + ch - 95, 180, 70, hi.btn, t + i * 0.2);
  });
}
export function outline(x, y, w, h, a, t = 0) {
  ctx.save(); ctx.globalAlpha *= clamp(a); ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 40; rr(x, y, w, h, 14); ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore();
}

/** star-shaped cookie cutter and cookies */
function star(r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.5 : r; ctx.lineTo(Math.cos(ang) * rr2, Math.sin(ang) * rr2); } ctx.closePath(); }
export function cutter(x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  star(110); ctx.lineWidth = 22; ctx.strokeStyle = '#9AA7B4'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}
export function cookie(x, y, s, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  star(100); ctx.fillStyle = '#D9A25F'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke();
  [[-20, -10], [25, 8], [-5, 30], [10, -35]].forEach(([dx, dy]) => circle(dx, dy, 8, '#6B3E1E'));
  ctx.restore();
}
/** component box ("blueprint"): rounded card with a name */
export function compBox(x, y, name, s = 1, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-170, -70, 340, 150, 26); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = `700 46px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ED.comp; ctx.fillText(`<${name} />`, 0, 6);
  ctx.restore();
}
export function arrowTo(x0, y0, x1, y1, p = 1, col = C.ink, wdt = 8) {
  if (p <= 0) return; const ex = lerp(x0, x1, p), ey = lerp(y0, y1, p); line([[x0, y0], [ex, ey]], col, wdt);
  if (p > 0.9) { const ang = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-22, -16); ctx.lineTo(-22, 16); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
}

/** product card as the browser shows it. o = { s, a, border (0..1), btn (0..1), name, price } */
export function productCard(cx, cy, o = {}) {
  const s = o.s ?? 1, a = o.a ?? 1; if (s <= 0 || a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.scale(s, s);
  const bd = clamp(o.border ?? 1);
  rr(-120, -150, 240, 300, lerp(0, 18, bd)); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  if (bd > 0) { ctx.globalAlpha = a * bd; ctx.lineWidth = 4; ctx.strokeStyle = '#D5D5D5'; ctx.stroke(); ctx.globalAlpha = a; }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 40px Inter'; ctx.fillStyle = '#111'; ctx.fillText(o.name || 'Shoes', 0, -80);
  ctx.font = '500 34px Inter'; ctx.fillStyle = '#333'; if (o.price !== '') ctx.fillText('₹' + (o.price ?? 999), 0, -10);
  const b = clamp(o.btn ?? 1); if (b > 0) htmlButton(0, 80, { bgk: 1, text: 0, round: 0, col: '#FFD700', label: 'Add to cart', s: 0.8 * b });
  ctx.restore();
}
export const NAMED = { lightgreen: '#90EE90', salmon: '#FA8072', skyblue: '#87CEEB', gold: '#FFD700' };

// ---------- Episode 2 additions (useState): heart, mouse pointer, counter, like button, whole app page ----------
/** heart shape centred near (x, y). fill = colour or null for an outline-only heart */
export function heart(x, y, s, fill, stroke = C.ink, lw = 6) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y + 8 * s); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -25); ctx.bezierCurveTo(30, -55, 60, -10, 0, 30); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw / s; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore();
}
/** mouse pointer with its tip at (x, y); press 0..1 = click ripple */
export function mouse(x, y, press = 1, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  if (press > 0 && press < 1) { ctx.beginPath(); ctx.arc(x, y, 16 + 46 * eo(press), 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = C.yellow; ctx.globalAlpha = a * (1 - press); ctx.stroke(); ctx.globalAlpha = a; }
  const sc = 1.25 * (press > 0 && press < 0.25 ? 0.88 : 1); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 36); ctx.lineTo(9, 27); ctx.lineTo(16, 42); ctx.lineTo(23, 39); ctx.lineTo(16, 25); ctx.lineTo(28, 25); ctx.closePath();
  ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
const bw = (label) => { ctx.font = '500 30px Inter'; return ctx.measureText(label).width + 28; };
/** the Counter as the browser shows it: <h2>{n}</h2>, then the +1 and Reset buttons. o = { n, s, reset (0..1), plus (0..1), dark (0..1), numA }. Returns button centres. */
export function counterUI(cx, cy, o = {}) {
  const s = o.s ?? 1.6, dk = clamp(o.dark ?? 0), rs = clamp(o.reset ?? 0);
  ctx.save(); ctx.globalAlpha *= o.numA ?? 1; ctx.font = `800 ${72 * s}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = mix('#111111', '#FFFFFF', dk); ctx.fillText(String(o.n ?? 0), cx, cy - 48 * s); ctx.restore();
  const w1 = bw('+1') * s, w2 = bw('Reset') * s, by = cy + 48 * s;
  const x1 = lerp(cx, cx - (w1 + 8 * s + w2) / 2 + w1 / 2, eo(rs)), x2 = x1 + w1 / 2 + 8 * s + w2 / 2;
  if ((o.plus ?? 1) > 0) htmlButton(x1, by, { s: s * eob(clamp(o.plus ?? 1)), label: '+1' });
  if (rs > 0) htmlButton(x2, by, { s: s * eob(rs), label: 'Reset' });
  return { plus: [x1, by], reset: [x2, by] };
}
/** LikeButton as the browser shows it: plain HTML button, heart + Liked/Like, text red or gray. o = { liked (0/1), s, col (override) } */
export function likeButton(cx, cy, o = {}) {
  const s = o.s ?? 1, a = o.a ?? 1; if (s <= 0 || a <= 0) return;
  const lk = (o.liked ?? 0) > 0.5, col = o.col || (lk ? '#FF0000' : '#808080'), label = lk ? 'Liked' : 'Like';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.font = '500 30px Inter'; const tw = ctx.measureText(label).width, pw = tw + 28 + 40, ph = 52;
  rr(-pw / 2, -ph / 2, pw, ph, 4); ctx.fillStyle = '#EFEFEF'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#767676'; ctx.stroke();
  const hx = -pw / 2 + 14 + 15; heart(hx, -2, 0.3, lk ? col : null, col, 3);
  ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, hx + 22, 2);
  ctx.restore();
}
/** the whole App page (centred, scaled): Dark/Light mode button, Counter, LikeButton. o = { dark, n, liked, mode (0..1), s } */
export function appPage(cx, top, w, h, o = {}) {
  const dk = clamp(o.dark ?? 0), s = o.s ?? 1.5, md = clamp(o.mode ?? 1);
  ctx.fillStyle = mix('#FFFFFF', '#222222', dk); ctx.fillRect(cx - w / 2, top, w, h);
  const my = top + h * 0.17, cy = top + h * lerp(0.4, 0.5, md), ly = top + h * lerp(0.75, 0.82, md);
  if (md > 0) htmlButton(cx, my, { s: s * eob(md), label: dk > 0.5 ? 'Light mode' : 'Dark mode' });
  const c = counterUI(cx, cy, { n: o.n ?? 0, s, reset: 1, dark: dk });
  likeButton(cx, ly, { liked: o.liked ?? 0, s });
  return { mode: [cx, my], plus: c.plus, reset: c.reset, like: [cx, ly] };
}
/** toggle switch icon (off = grey/left, on = green/right) */
export function toggle(x, y, s, on, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-80, -40, 160, 80, 40); ctx.fillStyle = mix('#B9B9B9', C.leaf, clamp(on)); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(lerp(-40, 40, eo(clamp(on))), 0, 30, C.white); ctx.beginPath(); ctx.arc(lerp(-40, 40, eo(clamp(on))), 0, 30, 0, TAU); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
}

// ---------- Episode 3 additions (forms): text input, name preview, login form, form page, reload icon, keycap ----------
/** text input as the browser draws it (white, thin grey border). o = { w, text, ph, s, a, focus, caret (0..1), pwd } */
export function inputBox(cx, cy, o = {}) {
  const s = o.s ?? 1, a = o.a ?? 1; if (s <= 0 || a <= 0) return;
  const w = o.w ?? 340, h = 54, txt = o.text ?? '', shown = o.pwd ? '\u2022'.repeat(txt.length) : txt;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
  rr(-w / 2, -h / 2, w, h, 5); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = o.focus ? 4 : 2; ctx.strokeStyle = o.focus ? '#1A73E8' : '#767676'; ctx.stroke();
  ctx.font = '500 30px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  if (shown) { ctx.fillStyle = '#111111'; ctx.fillText(shown, -w / 2 + 14, 2); } else if (o.ph) { ctx.fillStyle = '#757575'; ctx.fillText(o.ph, -w / 2 + 14, 2); }
  if (o.focus && (o.caret ?? 1) > 0) { const tw = shown ? ctx.measureText(shown).width : 0; ctx.fillStyle = '#111111'; ctx.fillRect(-w / 2 + 16 + tw, -17, 2.5, 34); }
  ctx.restore();
}
/** left-aligned heading text of a page */
function pageH(x, y, text, size, col = '#111111') { ctx.save(); ctx.font = `800 ${size}px Inter`; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y); ctx.restore(); }
/** name block (input + greeting). o = { text, ph, hello (string or null), focus, caret } ; returns the input centre */
export function nameBlock(x0, y, s, o = {}) {
  const w = 340, ix = x0 + (w / 2) * s;
  inputBox(ix, y + 27 * s, { s, w, text: o.text ?? '', ph: o.ph ? 'Your name' : '', focus: o.focus, caret: o.caret });
  if (o.hello != null) pageH(x0, y + 105 * s, o.hello, 40 * s);
  return [ix, y + 27 * s];
}
/** login block: [email input][password input][Log in] in one row, error under it. o = { email, pass, ph, err, done, focus: 'email'|'pass', press, btn (0..1) } ; returns centres */
export function loginBlock(x0, y, s, o = {}) {
  if (o.done) { pageH(x0, y + 30 * s, `Welcome, ${o.email}!`, 40 * s); return {}; }
  const wi = 240, g = 8, ph = o.ph ?? true, bwid = 104;
  const ex = x0 + (wi / 2) * s, px = x0 + (wi + g + wi / 2) * s, bx = x0 + (wi + g + wi + g + bwid / 2) * s, cy = y + 27 * s;
  inputBox(ex, cy, { s, w: wi, text: o.email ?? '', ph: ph ? 'Email' : '', focus: o.focus === 'email', caret: o.caret });
  inputBox(px, cy, { s, w: wi, text: o.pass ?? '', ph: ph ? 'Password' : '', pwd: true, focus: o.focus === 'pass', caret: o.caret });
  if ((o.btn ?? 1) > 0) {
    const pr = o.press ?? 0, k = 1 - 0.06 * (pr > 0 && pr < 0.4 ? 1 : 0);
    htmlButton(bx, cy, { s: s * k * (o.btn ?? 1), label: 'Log in' });
  }
  if (o.err) { ctx.save(); ctx.font = `500 ${30 * s}px Inter`; ctx.fillStyle = '#FF0000'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(o.err, x0, y + 92 * s); ctx.restore(); }
  return { email: [ex, cy], pass: [px, cy], btn: [bx, cy] };
}
/** form page: white page with the name block and/or login block. o = { s, name: {...}|null, login: {...}|null } */
export function formPage(cx, top, w, h, o = {}) {
  const s = o.s ?? 1.15; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - w / 2, top, w, h);
  const x0 = cx - w / 2 + 34, out = {};
  const ny = top + (o.ny ?? (o.name && o.login ? 50 : 150)), ly = top + (o.ly ?? (o.name ? 330 : 190));
  if (o.name) out.name = nameBlock(x0, ny, s * 1.1, o.name);
  if (o.login) Object.assign(out, loginBlock(x0, ly, s, o.login));
  return out;
}
/** circular reload arrow */
export function reloadIcon(x, y, s, a = 1, rot = 0) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 40, -0.4, TAU - 1.0); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke();
  const ex = Math.cos(-1.0) * 40, ey = Math.sin(-1.0) * 40; ctx.beginPath(); ctx.moveTo(ex + 22, ey - 4); ctx.lineTo(ex - 6, ey - 24); ctx.lineTo(ex - 14, ey + 14); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); ctx.restore();
}
/** keyboard keycap */
export function keycap(x, y, label, s = 1, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = '800 38px Inter'; const w = ctx.measureText(label).width + 60;
  rr(-w / 2, -34 + 8, w, 76, 14); ctx.fillStyle = '#9AA0A6'; ctx.fill(); rr(-w / 2, -34, w, 76, 14); ctx.fillStyle = '#F4F4F4'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 4); ctx.restore();
}

// ---------- Episode 4 additions (conditional rendering): left-aligned button, modal page, FAQ page, tabs page ----------
/** default grey HTML button, left edge at x0. o = { bold, press, a }. returns { c: centre, w } */
export function btnL(x0, cy, label, s = 1, o = {}) {
  ctx.save(); ctx.font = `${o.bold ? 800 : 500} ${30 * s}px Inter`; const tw = ctx.measureText(label).width + 30 * s, h = 52 * s;
  ctx.globalAlpha *= o.a ?? 1; rr(x0, cy - h / 2, tw, h, 4 * s); ctx.fillStyle = o.press ? '#D4D4D4' : '#EFEFEF'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#767676'; ctx.stroke();
  ctx.fillStyle = '#111111'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, x0 + 15 * s, cy + 2); ctx.restore();
  return { c: [x0 + tw / 2, cy], w: tw };
}
function pText(x, y, text, size, o = {}) { ctx.save(); ctx.font = `${o.bold ? 800 : 500} ${size}px Inter`; ctx.fillStyle = o.col || '#111111'; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y); ctx.restore(); }
/** modal page: an "Open modal" button, and (open 0..1) the dark overlay with a white box and a Close button. o = { s, open, pressOpen, pressClose, nobtn } */
export function modalPage(cx, top, w, h, o = {}) {
  const s = o.s ?? 1.2, x0 = cx - w / 2 + 34, out = {}; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - w / 2, top, w, h);
  pText(x0, top + 44 * s, 'My page', 34 * s, { bold: true });
  pText(x0, top + 100 * s, 'Some text on the page.', 28 * s, { col: '#555555' });
  out.open = btnL(x0, top + 170 * s, 'Open modal', s, { press: o.pressOpen }).c;
  const k = clamp(o.open ?? 0);
  if (k > 0) {
    ctx.save(); ctx.globalAlpha = k * 0.55; ctx.fillStyle = '#000000'; ctx.fillRect(cx - w / 2, top, w, h); ctx.restore();
    const bw = 380 * s, bh = 190 * s, sc = eob(k), by = top + h / 2;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(cx, by); ctx.scale(sc, sc); rr(-bw / 2, -bh / 2, bw, bh, 12 * s); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    pText(0, -bh / 2 + 52 * s, 'Hello from a modal!', 32 * s, { bold: true, align: 'center' });
    if (!o.noclose) out.close = btnL(-40 * s, bh / 2 - 56 * s, 'Close', s, { press: o.pressClose, bold: false }).c; if (out.close) out.close = [cx + (out.close[0]) * sc, by + out.close[1] * sc];
    ctx.restore();
  }
  return out;
}
export const FAQS = [['What is React?', 'A UI library.'], ['Is it free?', 'Yes, open source.'], ['Do I need JSX?', 'It is optional.']];
/** FAQ page. o = { s, openIdx (-1 none), mark (show + / -), press (index), n (how many questions) }; returns button centres */
export function faqPage(cx, top, w, h, o = {}) {
  const s = o.s ?? 1.1, x0 = cx - w / 2 + 34, out = []; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - w / 2, top, w, h);
  let y = top + 60 * s;
  FAQS.slice(0, o.n ?? 3).forEach(([q, a], i) => {
    const op = o.openIdx === i, b = btnL(x0, y, `${o.mark ? (op ? '- ' : '+ ') : ''}${q}`, s, { press: o.press === i }); out.push(b.c); y += 64 * s;
    if (op) { pText(x0, y - 4 * s, a, 30 * s, {}); y += 52 * s; }
    y += 14 * s;
  });
  return out;
}
/** tabs page. o = { s, tab ('home'|'about'|'contact'), bold (true = active tab bold), press (index) }; returns button centres */
export function tabsPage(cx, top, w, h, o = {}) {
  const s = o.s ?? 1.2, x0 = cx - w / 2 + 34, names = ['Home', 'About', 'Contact'], keys = ['home', 'about', 'contact'], out = []; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - w / 2, top, w, h);
  let x = x0;
  names.forEach((n, i) => { const b = btnL(x, top + 70 * s, n, s, { bold: o.bold && o.tab === keys[i], press: o.press === i }); out.push(b.c); x += b.w + 12 * s; });
  const txt = { home: 'Welcome home!', about: 'We teach React.', contact: 'Say hi!' }[o.tab];
  if (txt) pText(x0, top + 170 * s, txt, 38 * s, {});
  return out;
}

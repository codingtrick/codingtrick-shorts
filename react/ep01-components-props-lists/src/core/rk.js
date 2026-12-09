// React series helpers (16:9): VS Code-style editor, browser window, terminal, HTML buttons, website mock, cookie cutter.
// All draw immediately with the shared ctx. Content area y 160..900 (watermark top-left, captions y~985).
import { ctx, C, clamp, lerp, eo, eob, rr, circle, line } from './lib.js';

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
 * Code editor. lines: [string | { s, p (typed 0..1), h (height 0..1), hl, red, strike }]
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
    ctx.textBaseline = 'middle'; ctx.textAlign = 'right'; ctx.fillStyle = ED.gut; ctx.font = `500 ${fs * 0.8}px ${MONO}`; ctx.fillText(String(num++), x + gutter - 18, cy);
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

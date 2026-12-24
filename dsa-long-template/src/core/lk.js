// Long-form (16:9, 1920x1080) helpers for the DSA chapter videos: backgrounds, rows of boxes, code panels, tables, charts.
// Content lives in y 130..900 (watermark top-left, subtitles at y~985). All draw immediately with the shared ctx.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rr, circle, line, TAU } from './lib.js';
import * as K from './kit.js';

export const V = [85, 92, 78, 64, 90];
export const RC = 1170;            // centre of the right-hand content area (presenter on the left)
export const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
export const fade = (lt, a, dur = 0.25) => seg(lt, a, a + dur);
export const slotX = (i, n, gap, cx) => cx + (i - (n - 1) / 2) * gap;

export function bgPaper() { ctx.fillStyle = C.bg; ctx.fillRect(-100, -100, W + 200, H + 200); }
export function bgNavy() {
  ctx.fillStyle = C.navy; ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.07; ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
export function presenter(o = {}) { K.man({ x: 270, y: 560, s: 0.5, ...o }); }

export function txt(text, x, y, size, color = C.ink, o = {}) {
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.w || 900} ${size}px ${o.mono ? 'ui-monospace, Menlo, Consolas, monospace' : 'Inter'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.sc != null) { ctx.translate(x, y); ctx.scale(o.sc, o.sc); x = 0; y = 0; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.18; ctx.strokeStyle = C.ink; ctx.strokeText(text, x, y); }
  ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.restore();
}
export const chip = (text, x, y, size, bg, fg, sc = 1) => K.pill(text, x, y, size, bg, fg, sc);
export function tick(x, y, s = 1, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; circle(x, y, 30 * s, C.leaf);
  line([[x - 13 * s, y + 1 * s], [x - 3 * s, y + 12 * s], [x + 15 * s, y - 11 * s]], C.white, 8 * s); ctx.restore();
}
export function cross(x, y, s = 1, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; circle(x, y, 30 * s, C.red);
  line([[x - 12 * s, y - 12 * s], [x + 12 * s, y + 12 * s]], C.white, 8 * s); line([[x + 12 * s, y - 12 * s], [x - 12 * s, y + 12 * s]], C.white, 8 * s); ctx.restore();
}

/** array row. vals; o = { gap, s, name, mem, idx, addr[], frame, b: [{dx,dy,sc,hi,red,idxA,idxHi,skip,rot,addrA}] , fa } */
export function row(cx, y, vals, o = {}) {
  const n = vals.length, gap = o.gap || 190, s = o.s || 1;
  if (o.frame !== false) K.arrayFrame(y, n, gap, o.name === undefined ? 'marks' : o.name, o.fa ?? 1, cx, o.mem);
  vals.forEach((v, i) => {
    const b = (o.b && o.b[i]) || {}; if (b.skip) return;
    K.box(slotX(i, n, gap, cx) + (b.dx || 0), y + (b.dy || 0), { val: v, s, sc: b.sc ?? 1, hi: b.hi, red: b.red, idx: o.idx ? i : undefined, idxA: b.idxA, idxHi: b.idxHi, mode: o.mem ? 'mem' : 'light', addr: o.addr && o.addr[i], addrA: b.addrA, rot: b.rot });
  });
}

/** dark code panel. lines: strings; o = { w, fs, upto (lines visible, fractional ok), hl (line index or -1), a } */
const KW = /^(for|in|range|if|int|while|def|return|max|total|print|else|new|const|let)$/;
export function code(x, y, lines, o = {}) {
  const fs = o.fs || 38, lh = fs * 1.55, w = o.w || 760, h = lines.length * lh + 78, a = o.a ?? 1;
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  rr(x, y + 8, w, h, 26); ctx.fillStyle = '#06131F'; ctx.fill();
  rr(x, y, w, h, 26); ctx.fillStyle = '#14202F'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  [C.red, C.yellow, C.leaf].forEach((c, i) => circle(x + 36 + i * 32, y + 34, 10, c));
  ctx.font = `700 ${fs}px ui-monospace, Menlo, Consolas, monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const upto = o.upto ?? lines.length;
  lines.forEach((ln, i) => {
    const vis = clamp(upto - i); if (vis <= 0) return;
    const ly = y + 78 + i * lh + lh / 2 - 8;
    if (o.hl === i) { ctx.globalAlpha = a * 0.22; ctx.fillStyle = C.yellow; ctx.fillRect(x + 12, ly - lh / 2, w - 24, lh); ctx.globalAlpha = a; }
    ctx.globalAlpha = a * vis;
    let px = x + 36;
    for (const tok of ln.split(/(\s+|[()\[\]=:+<>,.])/)) {
      if (!tok) continue;
      ctx.fillStyle = KW.test(tok) ? C.cyan : /^\d+$/.test(tok) ? C.yellow : /^[()\[\]=:+<>,.]$/.test(tok) ? '#9FB3C8' : C.white;
      ctx.fillText(tok, px, ly); px += ctx.measureText(tok).width;
    }
  });
  ctx.restore();
}

/** simple time-vs-size chart. kind: 'flat' | 'linear'. p: draw progress 0..1 */
export function chart(x, y, w, h, kind, p, col = C.cyan, label = '') {
  ctx.save();
  rr(x - 30, y - 30, w + 60, h + 100, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  line([[x, y], [x, y + h], [x + w, y + h]], C.ink, 8);
  txt('time', x - 6, y - 8, 30, C.ink, { w: 800, align: 'left' }); txt('input size n', x + w, y + h + 40, 30, C.ink, { w: 800, align: 'right' });
  const pts = []; for (let i = 0; i <= 40 * p; i++) { const u = i / 40; pts.push([x + u * w, kind === 'flat' ? y + h * 0.78 : y + h - u * h * 0.9]); }
  if (pts.length > 1) line(pts, col, 14);
  if (label && p > 0.9) txt(label, x + w * 0.72, kind === 'flat' ? y + h * 0.55 : y + h * 0.3, 70, col === C.cyan ? C.shirt : col, { stroke: false });
  ctx.restore();
}

/** complexity table; rows: [[left, right]], shown: array of 0..1 pop per row */
export function table(x, y, rows, shown, o = {}) {
  const w = o.w || 1300, rh = o.rh || 100;
  rows.forEach(([a, b, col], i) => {
    const s = shown[i]; if (!(s > 0)) return;
    ctx.save(); ctx.translate(x + w / 2, y + i * (rh + 14) + rh / 2); ctx.scale(Math.min(1, 0.7 + 0.3 * s), Math.min(1, 0.7 + 0.3 * s)); ctx.globalAlpha = clamp(s);
    rr(-w / 2, -rh / 2 + 6, w, rh, 26); ctx.fillStyle = '#D9D2C3'; ctx.fill();
    rr(-w / 2, -rh / 2, w, rh, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
    txt(a, -w / 2 + 40, 3, 46, C.ink, { align: 'left', w: 800 });
    rr(w / 2 - 330, -rh / 2 + 14, 300, rh - 28, (rh - 28) / 2); ctx.fillStyle = col || C.leaf; ctx.fill();
    txt(b, w / 2 - 180, 3, 52, C.white, {});
    ctx.restore();
  });
}

/** houses on a street (memory addresses) */
export function house(x, y, s, label, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = o.a ?? 1;
  const body = o.hi ? C.yellow : o.col || C.white;
  rr(-70, -30, 140, 110, 10); ctx.fillStyle = body; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-90, -30); ctx.lineTo(0, -100); ctx.lineTo(90, -30); ctx.closePath(); ctx.fillStyle = o.roof || C.red; ctx.fill(); ctx.stroke();
  rr(-18, 20, 36, 60, 6); ctx.fillStyle = C.ink; ctx.fill();
  if (label) txt(label, 0, 118, 40, o.dark ? C.cyan : C.ink, { w: 800 });
  ctx.restore();
}

/** pointer arrow above a box: label under/over */
export function pointer(x, y, label, col = C.red, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-30, -48); ctx.lineTo(-12, -48); ctx.lineTo(-12, -100); ctx.lineTo(12, -100); ctx.lineTo(12, -48); ctx.lineTo(30, -48); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  if (label) txt(label, 0, -130, 40, C.ink, { w: 900 }); ctx.restore();
}

/** section banner (top centre) shown at the start of a chapter section */
export function banner(num, name, lt) {
  const a = Math.min(fade(lt, 0.05, 0.3), 1 - fade(lt, 3.6, 0.4)); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - eo(fade(lt, 0.05, 0.3))) * -30);
  ctx.font = '900 40px Inter'; const tw = ctx.measureText(name).width, w = tw + 140, L0 = 1000 - w / 2;
  rr(L0, 56, w, 76, 38); ctx.fillStyle = C.ink; ctx.fill();
  circle(L0 + 44, 94, 28, C.yellow); txt(String(num), L0 + 44, 96, 34, C.ink, {});
  txt(name, L0 + 88, 96, 40, C.white, { align: 'left' }); ctx.restore();
}

// ---------- chapter 2 additions (same flat look) ----------
/** list card: white rounded card with a coloured number disc and text */
export function card(text, x, y, n, sc, col = C.shirt, w = 840) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-w / 2, -54, w, 108, 30); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-w / 2, -62, w, 108, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  if (n != null) { circle(-w / 2 + 70, -8, 40, col); txt(String(n), -w / 2 + 70, -5, 46, C.white, {}); }
  txt(text, -w / 2 + (n != null ? 130 : 40), -8, 44, C.ink, { align: 'left', w: 800 }); ctx.restore();
}
/** growth curves: f(u) for u in 0..1 gives height 0..1 (clipped) */
export const CURVE = {
  o1: () => 0.08, log: (u) => 0.08 + 0.2 * Math.log2(1 + 15 * u) / 4, n: (u) => 0.08 + 0.5 * u,
  nlogn: (u) => 0.08 + 0.9 * u * Math.log2(1 + 7 * u) / 3, n2: (u) => 0.08 + 1.3 * u * u, exp: (u) => 0.08 + 1.3 * (Math.pow(2, 8 * u) - 1) / 255,
};
export const CCOL = { o1: C.leaf, log: C.cyan, n: C.yellow, nlogn: C.pink, n2: C.red, exp: '#8B3FBF' };
/** chart frame + growth curves. list: [{ k, col?, label?, p? }] drawn up to progress p (0..1) */
export function curves(x, y, w, h, list, p = 1) {
  ctx.save(); rr(x - 30, y - 30, w + 60, h + 100, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  line([[x, y], [x, y + h], [x + w, y + h]], C.ink, 8);
  txt('steps', x + 4, y - 6, 28, C.ink, { w: 800, align: 'left' }); txt('input size n', x + w, y + h + 40, 28, C.ink, { w: 800, align: 'right' });
  list.forEach((o) => {
    const f = CURVE[o.k], pp = clamp(o.p ?? p), pts = [];
    for (let i = 0; i <= 60 * pp; i++) { const u = i / 60; pts.push([x + u * w, y + h - Math.min(1, f(u)) * h]); }
    if (pts.length > 1) line(pts, o.col || CCOL[o.k], 12);
    if (o.label && pp > 0.97) { const e = pts[pts.length - 1]; txt(o.label, Math.min(e[0] + 10, x + w + 10), Math.max(y + 10, Math.min(e[1] - 30, y + h - 20)), 34, o.col || CCOL[o.k], { stroke: true, align: 'right' }); }
  });
  ctx.restore();
}
/** a labelled horizontal bar: frac of width wmax */
export function bar(x, y, wmax, h, frac, col, label = '') {
  const wv = Math.max(h, wmax * clamp(frac)); rr(x, y - h / 2, wv, h, h / 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  if (label) txt(label, x + wv + 20, y, 40, C.ink, { align: 'left' });
}
/** phone-shaped rectangle for the Shorts mention */
export function phone(x, y, s, label, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a * s, a * s);
  rr(-90, -150, 180, 300, 28); ctx.fillStyle = C.ink; ctx.fill(); rr(-76, -128, 152, 256, 18); ctx.fillStyle = col; ctx.fill();
  ctx.font = '900 34px Inter'; const fs = Math.min(34, 34 * 136 / Math.max(1, ctx.measureText(label).width)); // shrink long labels to fit the screen
  txt('60 s', 0, -50, 52, C.white, {}); txt(label, 0, 30, fs, C.white, {}); ctx.restore();
}
/** book with n pages hint */
export function book(x, y, s, label, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * a, s * a);
  rr(-110, -130, 220, 260, 14); ctx.fillStyle = C.shirt; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-90, -112, 190, 224, 8); ctx.fillStyle = C.white; ctx.fill(); line([[-110, -130], [-110, 130]], C.ink, 14);
  if (label) txt(label, 0, 176, 40, C.ink, { w: 800 }); ctx.restore();
}

// ---------- chapter 3 additions (strings; same flat look) ----------
const BEAD = [C.yellow, C.cyan, C.pink, C.leaf, C.shirt, C.red];
/** necklace: chars on a sagging cord; k = number of beads shown (fractional = pop of the next) */
export function beads(cx, y, chars, k = chars.length, gap = 150) {
  const n = chars.length, x0 = cx - (n - 1) / 2 * gap, sag = (i) => Math.sin((i + 0.5) / n * Math.PI) * 60;
  const pts = []; for (let u = -0.5; u <= n - 0.5; u += 0.1) pts.push([x0 + u * gap, y + Math.sin((u + 0.5) / n * Math.PI) * 60 - 0]);
  line([[x0 - gap * 0.9, y - 90], ...pts, [x0 + (n - 0.1) * gap, y - 90]], C.ink, 6);
  chars.forEach((ch, i) => {
    const sc = clamp(k - i, 0, 1) > 0 ? eob(clamp(k - i)) : 0; if (sc <= 0) return;
    ctx.save(); ctx.translate(x0 + i * gap, y + sag(i) - 0); ctx.scale(sc, sc);
    circle(0, 6, 62, '#D9D2C3'); circle(0, 0, 62, BEAD[i % BEAD.length]); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    txt(ch, 0, 3, 66, i % BEAD.length === 4 || i % BEAD.length === 5 ? C.white : C.ink, {}); ctx.restore();
  });
}
/** flat padlock */
export function lock(x, y, s = 1, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(a);
  ctx.lineWidth = 22; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, -40, 52, Math.PI, 0); ctx.lineTo(52, 0); ctx.moveTo(-52, 0); ctx.lineTo(-52, -40); ctx.stroke();
  rr(-80, -10, 160, 130, 22); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 8; ctx.stroke();
  circle(0, 40, 16, C.ink); rr(-6, 40, 12, 40, 6); ctx.fillStyle = C.ink; ctx.fill(); ctx.restore();
}
/** printed name tag: red band + big name */
export function nameTag(x, y, name, sc = 1, o = {}) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(o.rot || 0);
  rr(-220, -136, 440, 272, 30); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-220, -144, 440, 272, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-220, -144, 440, 84, [30, 30, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.stroke();
  txt('MY NAME IS', 0, -100, 40, C.white, {}); txt(name, 0, 40, 110, C.ink, {}); ctx.restore();
}
/** sheet of paper with k (0..n) scribbled lines */
export function page(x, y, s, k, n = 7, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(a);
  rr(-150, -200, 300, 400, 18); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-150, -208, 300, 400, 18); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  for (let i = 0; i < n; i++) { const f = clamp(k - i); if (f <= 0) break; const wl = (i % 3 === 2 ? 160 : 220) * f; line([[-110, -150 + i * 48], [-110 + wl, -150 + i * 48]], C.shirt, 12); }
  ctx.restore();
}
/** tally sheet. rows: [[letter, count]] ; counts may be fractional-free ints; o = { hi: row index, nums: show numbers 0..1 } */
export function tally(x, y, rows, o = {}) {
  const h = rows.length * 86 + 50, w = o.w || 460; ctx.save(); ctx.translate(x, y); if (o.s) ctx.scale(o.s, o.s);
  rr(-w / 2, -h / 2 + 8, w, h, 26); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-w / 2, -h / 2, w, h, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  rows.forEach(([ch, n], i) => {
    const ry = -h / 2 + 68 + i * 86;
    if (o.hi === i) { rr(-w / 2 + 14, ry - 38, w - 28, 76, 20); ctx.fillStyle = C.yellow; ctx.fill(); }
    circle(-w / 2 + 64, ry, 32, C.ink); txt(ch, -w / 2 + 64, ry + 2, 40, C.white, {});
    for (let m = 0; m < n; m++) line([[-w / 2 + 130 + m * 30, ry - 26], [-w / 2 + 130 + m * 30, ry + 26]], C.ink, 9);
    if (o.nums > 0) txt(String(n), w / 2 - 50, ry + 2, 50, C.shirt, { a: clamp(o.nums) });
  });
  ctx.restore();
}
/** square bracket under boxes from x0 to x1 at y, with a label chip below */
export function bracket(x0, x1, y, col, label, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); line([[x0, y - 22], [x0, y], [x1, y], [x1, y - 22]], col, 10); ctx.restore();
  if (label) chip(label, (x0 + x1) / 2, y + 52, 38, col, col === C.yellow || col === C.cyan ? C.ink : C.white, clamp(a));
}
/** round pause icon (two bars) */
export function pauseIcon(x, y, s = 1, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(a);
  circle(0, 0, 70, C.ink); rr(-30, -36, 22, 72, 8); ctx.fillStyle = C.yellow; ctx.fill(); rr(8, -36, 22, 72, 8); ctx.fill(); ctx.restore();
}
/** flat smiley face (stands in for an emoji) */
export function smiley(x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); circle(x, y, r, C.yellow); ctx.lineWidth = r * 0.12; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(x - r * 0.33, y - r * 0.2, r * 0.12, C.ink); circle(x + r * 0.33, y - r * 0.2, r * 0.12, C.ink);
  ctx.beginPath(); ctx.arc(x, y + r * 0.05, r * 0.5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.lineWidth = r * 0.12; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
}
/** linked-list teaser: value nodes joined by arrows; k = nodes shown (fractional pops the next) */
export function nodes(cx, y, vals, k = vals.length, gap = 300) {
  const n = vals.length, x0 = cx - (n - 1) / 2 * gap;
  vals.forEach((v, i) => {
    const sc = eob(clamp(k - i)); if (sc <= 0) return; const x = x0 + i * gap;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    rr(-100, -56, 200, 120, 22); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-100, -64, 200, 120, 22); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    line([[40, -64], [40, 56]], C.ink, 6); txt(String(v), -30, -2, 60, C.ink, {}); circle(70, -4, 12, C.red); ctx.restore();
    if (i < n - 1 && k - i > 1) { const p = clamp(k - i - 1); line([[x + 70, y - 4], [x + 70 + (gap - 170) * p, y - 4]], C.red, 10);
      if (p > 0.9) { ctx.beginPath(); ctx.moveTo(x + gap - 96, y - 4); ctx.lineTo(x + gap - 124, y - 24); ctx.lineTo(x + gap - 124, y + 16); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); } }
  });
}

// ---------- chapter 4 additions (linked lists; same flat look) ----------
/** linked-list node: value cell + link cell. o = { s, sc, hi, red, mem, nil (slash = points to None), rot } ; 200x120 at s = 1 */
export function node(x, y, val, o = {}) {
  const s = (o.s ?? 1) * (o.sc ?? 1); if (s <= 0) return;
  const mem = o.mem, edge = o.red ? C.red : mem ? C.cyan : C.ink;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rr(-100, -52, 200, 120, 22); ctx.fillStyle = mem ? '#06131F' : o.hi ? '#E0B520' : '#D9D2C3'; ctx.fill();
  rr(-100, -60, 200, 120, 22); ctx.fillStyle = mem ? C.xnavy : o.hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = edge; ctx.stroke();
  line([[36, -60], [36, 60]], edge, 6);
  txt(String(val), -32, 3, String(val).length > 2 ? 50 : 66, mem ? C.white : C.ink, {});
  if (o.nil) line([[52, 34], [84, -34]], C.red, 10); else circle(68, 0, 13, C.red);
  ctx.restore();
}
/** link arrow from (x0,y0) to (x1,y1), drawn to progress p; bend > 0 curves upward */
export function link(x0, y0, x1, y1, p = 1, col = C.red, bend = 0, w = 10) {
  if (p <= 0.02) return;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - bend * 2, at = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1];
  const pts = []; for (let i = 0; i <= 30; i++) pts.push(at((i / 30) * Math.min(1, p)));
  line(pts, col, w);
  const e = at(Math.min(1, p)), b = at(Math.max(0, Math.min(1, p) - 0.08)), an = Math.atan2(e[1] - b[1], e[0] - b[0]);
  ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-30, -22); ctx.lineTo(-30, 22); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
/** a row of linked nodes. o = { gap, s, mem, b: [{sc,hi,red,dx,dy,val,skip,nil}], lp: [link progress or 0], nil (slash on last) } */
export function chain(cx, y, vals, o = {}) {
  const n = vals.length, gap = o.gap || 280, s = o.s || 1, b = o.b || [];
  const pos = vals.map((v, i) => [slotX(i, n, gap, cx) + (b[i]?.dx || 0), y + (b[i]?.dy || 0)]);
  vals.forEach((v, i) => { const q = b[i] || {}; if (q.skip) return; node(pos[i][0], pos[i][1], q.val ?? v, { s, sc: q.sc ?? 1, hi: q.hi, red: q.red, mem: o.mem, nil: q.nil ?? (i === n - 1 && o.nil !== false) }); });
  for (let i = 0; i < n - 1; i++) {
    const a = b[i] || {}, c = b[i + 1] || {}; if (a.skip || c.skip || (a.sc ?? 1) <= 0.5 || (c.sc ?? 1) <= 0.5) continue;
    link(pos[i][0] + 68 * s, pos[i][1], pos[i + 1][0] - 108 * s, pos[i + 1][1], o.lp?.[i] ?? 1);
  }
  return pos;
}
/** labelled pointer: chip + arrow pointing down at (x,y); below = true points up from underneath */
export function ptr(x, y, label, col = C.shirt, sc = 1, below = false) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); if (below) ctx.scale(1, -1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, -36); ctx.lineTo(-10, -36); ctx.lineTo(-10, -70); ctx.lineTo(10, -70); ctx.lineTo(10, -36); ctx.lineTo(26, -36); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
  if (label) K.pill(label, x, y + (below ? 106 : -106) * sc, 36, col, col === C.yellow || col === C.cyan ? C.ink : C.white, sc);
}
/** one flat cinema / chair seat with a number on it */
export function seat(x, y, val, col = C.shirt, sc = 1) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-58, -90, 116, 130, 30); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-68, 26, 136, 46, 18); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  line([[-46, 76], [-46, 110]], C.ink, 14); line([[46, 76], [46, 110]], C.ink, 14);
  if (val != null) txt(String(val), 0, -30, 60, C.white, {});
  ctx.restore();
}

// ---------- chapter 5 additions (stacks and queues; same flat look) ----------
/** open-topped stack container with items; item i sits 90px above item i-1. items: [{v, sc, dy, dx, hi, red, col}] */
export function stack(cx, yb, items, o = {}) {
  const s = o.s ?? 1, cap = o.cap ?? Math.max(4, items.length), w = o.w ?? 300, h = cap * 90 + 20;
  ctx.save(); ctx.translate(cx, yb); ctx.scale(s, s);
  if (o.frame !== false) line([[-w / 2, -h], [-w / 2, 0], [w / 2, 0], [w / 2, -h]], o.mem ? C.cyan : C.ink, 12);
  items.forEach((it, i) => {
    const sc = it.sc ?? 1; if (sc <= 0) return;
    ctx.save(); ctx.translate(it.dx || 0, -52 - i * 90 + (it.dy || 0)); ctx.scale(sc, sc); ctx.globalAlpha *= it.a ?? 1;
    rr(-w / 2 + 22, -36, w - 44, 80, 18); ctx.fillStyle = 'rgba(20,32,47,.18)'; ctx.fill();
    const bg = it.red ? C.red : it.hi ? C.yellow : it.col || C.white;
    rr(-w / 2 + 22, -40, w - 44, 80, 18); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    txt(String(it.v), 0, 3, String(it.v).length > 6 ? 40 : 52, bg === C.red || bg === C.shirt ? C.white : C.ink, { a: ctx.globalAlpha }); ctx.restore();
  });
  ctx.restore();
}
/** flat dinner plate seen from the side */
export function plate(x, y, sc = 1, col = C.white) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.beginPath(); ctx.ellipse(0, 12, 190, 30, 0, 0, TAU); ctx.fillStyle = '#D9D2C3'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 190, 30, 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -2, 120, 16, 0, 0, TAU); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
}
/** simple queueing person: round head + body with a name. 200px tall at s = 1, (x, y) = chest */
export function person(x, y, name, col = C.shirt, sc = 1, o = {}) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha = o.a ?? 1;
  rr(-62, -22, 124, 130, [56, 56, 18, 18]); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(0, -68, 46, '#F2B98F'); ctx.stroke(); circle(-15, -72, 6, C.ink); circle(15, -72, 6, C.ink);
  line([[-14, -50], [0, -44], [14, -50]], C.ink, 6);
  if (name) txt(name, 0, 44, name.length > 4 ? 32 : 40, col === C.yellow || col === C.cyan ? C.ink : C.white, {});
  ctx.restore();
}
/** circular queue drawn as a ring of slots; vals[i] null = empty. o = { front, rear (slot index), fa, ra, hi } */
export function ring(cx, cy, R, vals, o = {}) {
  const n = vals.length, at = (i, r) => [cx + Math.cos(-Math.PI / 2 + i * TAU / n) * r, cy + Math.sin(-Math.PI / 2 + i * TAU / n) * r];
  ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore();
  vals.forEach((v, i) => {
    const [x, y] = at(i, R), sc = o.sc ? o.sc(i) : 1; if (sc <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    circle(0, 0, 60, v == null ? '#E4DED0' : o.hi === i ? C.yellow : C.white); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    if (v != null) txt(String(v), 0, 3, 52, C.ink, {});
    ctx.restore(); const [ix, iy] = at(i, R - 98); txt(String(i), ix, iy, 30, C.ink, { w: 800 });
  });
}

// ---------- chapter 6 additions (hash tables; same flat look) ----------
/** text inside a key/value cell: small key on top, bigger value under it */
function kvText(k, v, a = 1) {
  if (k != null) txt(String(k), 0, -26, 30, C.shirt, { a, w: 900 });
  if (v != null) txt(String(v), 0, k != null ? 18 : 0, String(v).length > 4 ? 40 : 46, C.ink, { a, w: 900 });
}
/** one slot of a hash table. o = { s, sc, hi, red, item: {k, v}, dot (red link dot), idx (show index disc), idxHi, empty (grey) } ; 150x150 at s = 1 */
export function hslot(x, y, i, o = {}) {
  const s = (o.s ?? 1) * (o.sc ?? 1); if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-75, -67, 150, 150, 22); ctx.fillStyle = o.hi ? '#E0B520' : '#D9D2C3'; ctx.fill();
  rr(-75, -75, 150, 150, 22); ctx.fillStyle = o.hi ? C.yellow : o.empty ? '#EFE9DB' : C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = o.red ? C.red : C.ink; ctx.stroke();
  if (o.item) kvText(o.item.k, o.item.v, o.item.a ?? 1);
  if (o.dot) circle(0, 0, 18, C.red);
  if (o.idx !== false) { ctx.save(); ctx.translate(0, 132); circle(0, 0, 40, o.idxHi ? C.yellow : C.ink); txt(String(i), 0, 3, 48, o.idxHi ? C.ink : C.white, {}); ctx.restore(); }
  ctx.restore();
}
/** a key/value card (used in chains and floating keys). 150x110 at s = 1 */
export function kvCard(x, y, k, v, o = {}) {
  const s = (o.s ?? 1) * (o.sc ?? 1); if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = o.a ?? 1;
  rr(-75, -50, 150, 110, 20); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-75, -58, 150, 110, 20); ctx.fillStyle = o.hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = o.red ? C.red : C.ink; ctx.stroke();
  kvText(k, v); ctx.restore();
}
export const HGAP = 165;
/** a hash table: n slots in a dashed frame. items[i] = {k, v, sc, a} | null (open) or array of those (chain: dot + cards below).
 *  o = { gap, s, name, fa, hi: {i: true}, red: {i: true}, idxHi: {i: true}, lp: link progress for chains } */
export function htable(cx, y, n, items = [], o = {}) {
  const gap = o.gap || HGAP, s = o.s || 1;
  if (o.name !== null) K.arrayFrame(y, n, gap, o.name === undefined ? 'pets' : o.name, o.fa ?? 1, cx);
  for (let i = 0; i < n; i++) {
    const x = slotX(i, n, gap, cx), it = items[i], chain = Array.isArray(it);
    hslot(x, y, i, { s, hi: o.hi?.[i], red: o.red?.[i], idxHi: o.idxHi?.[i], item: chain ? null : it, dot: chain && it.length > 0, empty: !it || (chain && !it.length), sc: o.sc ? o.sc(i) : 1 });
    if (chain) it.forEach((c, j) => {
      if ((c.sc ?? 1) <= 0) return;
      const cy = y + 280 + j * 160;
      const from = j === 0 ? y + 176 : cy - 160 + 54;
      link(x, from, x, cy - 60, clamp((c.sc ?? 1) * (o.lp ?? 1)), C.red, 0, 8);
      kvCard(x, cy, c.k, c.v, { sc: c.sc ?? 1, hi: c.hi, red: c.red });
    });
  }
}
/** letter tiles with alphabet numbers. k = how many numbers are shown (fractional pops) ; sum shown when sumA > 0 */
export function letters(cx, y, word, nums, k = nums.length, sumA = 0, sumText = '') {
  const n = word.length, gap = 230, x0 = cx - (n - 1) / 2 * gap;
  [...word].forEach((ch, i) => {
    const x = x0 + i * gap;
    rr(x - 80, y - 92, 160, 184, 28); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(x - 80, y - 100, 160, 184, 28); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    txt(ch, x, y - 38, 96, C.ink, {});
    const a = eob(clamp(k - i)); if (a > 0) { circle(x, y + 36, 38 * a, C.shirt); txt(String(nums[i]), x, y + 38, 44, C.white, { sc: a }); }
    if (i < n - 1) txt('+', x + gap / 2, y, 70, C.ink, { a: clamp(k - i) });
  });
  if (sumA > 0) { const p = eob(clamp(sumA)); chip(sumText, cx, y + 190, 64, C.yellow, C.ink, p); }
}
/** a hash-function machine: key goes in, number comes out. progress p (0..1) lights it up */
export function machine(x, y, sc = 1, p = 1, label = 'HASH FUNCTION') {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-200, -110, 400, 230, 36); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-200, -120, 400, 230, 36); ctx.fillStyle = C.shirt; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-150, -86, 300, 70, 18); ctx.fillStyle = C.navy; ctx.fill();
  txt('hash( )', 0, -50, 46, C.cyan, { mono: true });
  txt(label, 0, 56, label.length > 12 ? 40 : 46, C.white, {});
  circle(-170, 80, 10 + 4 * Math.sin(p * 20), C.yellow); circle(170, 80, 10 + 4 * Math.cos(p * 20), C.yellow);
  ctx.restore();
}
/** school locker row. n doors; open = index of the open door (or -1) ; k = doors shown */
export function lockers(cx, y, n = 6, open = -1, k = n, names = []) {
  const gap = 190, x0 = cx - (n - 1) / 2 * gap;
  for (let i = 0; i < n; i++) {
    const sc = eob(clamp(k - i)); if (sc <= 0) continue; const x = x0 + i * gap, isOpen = open === i;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    rr(-80, -150, 160, 300, 16); ctx.fillStyle = isOpen ? C.navy : C.shirt; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    if (isOpen) { rr(-50, -110, 100, 120, 10); ctx.fillStyle = C.yellow; ctx.fill(); txt('books', 0, -50, 30, C.ink, {}); rr(-84, -146, 36, 292, 8); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke(); }
    else { for (let j = 0; j < 3; j++) line([[-44, -112 + j * 18], [44, -112 + j * 18]], C.ink, 6); circle(46, 20, 11, C.yellow); }
    circle(0, 96, 34, C.white); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); txt(String(i), 0, 98, 42, C.ink, {});
    if (names[i]) txt(names[i], 0, 196, 36, C.ink, {});
    ctx.restore();
  }
}
/** key -> value pair strip. wide pill: key chip (blue) , arrow , value chip (yellow). sc pops */
export function pair(x, y, k, v, sc = 1, o = {}) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-330, -62, 660, 124, 62); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-330, -70, 660, 124, 62); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = o.red ? C.red : C.ink; ctx.stroke();
  rr(-306, -52, 250, 88, 44); ctx.fillStyle = C.shirt; ctx.fill(); txt(String(k), -181, -8, String(k).length > 7 ? 38 : 50, C.white, {});
  line([[-40, -8], [20, -8]], C.ink, 10); ctx.beginPath(); ctx.moveTo(40, -8); ctx.lineTo(10, -28); ctx.lineTo(10, 12); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
  rr(56, -52, 250, 88, 44); ctx.fillStyle = o.vcol || C.yellow; ctx.fill(); txt(String(v), 181, -8, String(v).length > 7 ? 38 : 50, C.ink, {});
  ctx.restore();
}
/** stack of small dots in 7 columns: how many keys per slot (collision picture) */
export function dots(cx, y, counts, col = C.shirt, gap = 120) {
  const n = counts.length;
  counts.forEach((c, i) => { const x = slotX(i, n, gap, cx); rr(x - 40, y + 20, 80, 14, 7); ctx.fillStyle = C.ink; ctx.fill(); for (let j = 0; j < c; j++) { circle(x, y - j * 36, 17, col); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); } });
}
/** fullness gauge 0..1 with an optional limit tick */
export function gauge(x, y, w, f, limit, col = C.leaf) {
  rr(x, y - 30, w, 60, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  const fw = Math.max(0, w * clamp(f)); if (fw > 8) { rr(x + 4, y - 26, Math.max(fw - 8, 52), 52, 26); ctx.fillStyle = f > (limit ?? 2) ? C.red : col; ctx.fill(); }
  if (limit != null) { line([[x + w * limit, y - 52], [x + w * limit, y + 52]], C.ink, 8); }
}

// ---------- chapter 7 additions (recursion; same flat look) ----------
/** nesting doll. (x, y) = waist; 300 px tall at s = 1. o = { col, lift (top half raised, px), a } */
export function doll(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 0) return;
  const col = o.col || C.red, lift = o.lift || 0;
  ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8 / Math.max(0.6, s); ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-78, 0); ctx.bezierCurveTo(-112, 70, -92, 140, -50, 150); ctx.lineTo(50, 150); ctx.bezierCurveTo(92, 140, 112, 70, 78, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  circle(0, 78, 32, C.yellow); ctx.stroke(); circle(0, 78, 11, C.red);
  ctx.save(); ctx.translate(0, -lift);
  ctx.beginPath(); ctx.moveTo(-78, 0); ctx.bezierCurveTo(-96, -92, -70, -152, 0, -154); ctx.bezierCurveTo(70, -152, 96, -92, 78, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -72, 46, 52, 0, 0, TAU); ctx.fillStyle = C.skin; ctx.fill(); ctx.stroke();
  circle(-17, -80, 6, C.ink); circle(17, -80, 6, C.ink); circle(-30, -62, 9, C.pink); circle(30, -62, 9, C.pink);
  ctx.beginPath(); ctx.arc(0, -64, 14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 5; ctx.stroke();
  ctx.restore(); ctx.restore();
}
/** one stack frame / call card. (x, y) = centre. o = { w, h, fs, sc, a, hi, red, done, col, mem, ret (value chip on the right) } */
export function callBox(x, y, label, o = {}) {
  const sc = o.sc ?? 1; if (sc <= 0) return;
  const w = o.w || 480, h = o.h || 84, fs = o.fs || 38;
  const bg = o.red ? C.red : o.hi ? C.yellow : o.done ? C.leaf : o.col || C.white;
  const fg = bg === C.red || bg === C.leaf || bg === C.shirt ? C.white : C.ink;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha = clamp(o.a ?? 1);
  const al = ctx.globalAlpha;
  rr(-w / 2, -h / 2 + 7, w, h, 22); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-w / 2, -h / 2, w, h, 22); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  const hasRet = o.ret != null && o.ret !== '';
  txt(label, hasRet ? -w / 2 + 28 : 0, 3, fs, fg, { align: hasRet ? 'left' : 'center', a: al });
  if (hasRet) { rr(w / 2 - 150, -h / 2 + 12, 130, h - 24, (h - 24) / 2); ctx.fillStyle = C.ink; ctx.fill(); txt('= ' + o.ret, w / 2 - 85, 3, fs * 0.95, C.yellow, { a: al }); }
  ctx.restore();
}
/** nesting dolls row, big to small, left to right. k = dolls shown (fractional pops the next), open = how many have been opened */
export function dollRow(cx, baseY, k = 5, open = 0, o = {}) {
  const sc = [1, 0.78, 0.6, 0.46, 0.34], cols = [C.red, C.shirt, C.leaf, C.pink, C.yellow], gap = o.gap || 235;
  const x0 = cx - 2 * gap;
  sc.forEach((s, i) => {
    const p = eob(clamp(k - i)); if (p <= 0) return;
    doll(x0 + i * gap, baseY - 150 * s * p, s * p, { col: cols[i], lift: i < open ? 70 * s : 0, a: 1 });
  });
}
/** fib(4) call tree. levels shown = lv (0..4, fractional); hi = set of node ids to highlight yellow; tags: node ids shown red/green */
export const FIBT = [ // id, label, x offset, level, parent id
  ['a', 'fib(4)', 0, 0, null], ['b', 'fib(3)', -230, 1, 'a'], ['c', 'fib(2)', 230, 1, 'a'],
  ['d', 'fib(2)', -340, 2, 'b'], ['e', 'fib(1)', -120, 2, 'b'], ['f', 'fib(1)', 120, 2, 'c'], ['g', 'fib(0)', 340, 2, 'c'],
  ['h', 'fib(1)', -440, 3, 'd'], ['i', 'fib(0)', -270, 3, 'd'],
];
export function fibTree(cx, y0, lv, o = {}) {
  const gy = o.gy || 150, pos = {}; FIBT.forEach(([id, , dx, l]) => { pos[id] = [cx + dx, y0 + l * gy, l]; });
  FIBT.forEach(([id, , , l, par]) => { if (!par) return; const p = clamp(lv - l + 1); if (p <= 0) return; const [x1, y1] = pos[par], [x2, y2] = pos[id];
    line([[x1, y1 + 30], [x1 + (x2 - x1) * p, y1 + 30 + (y2 - y1 - 60) * p]], C.ink, 7); });
  FIBT.forEach(([id, label, , l]) => { const p = eob(clamp(lv - l)); if (p <= 0) return;
    callBox(pos[id][0], pos[id][1], label, { w: 150, h: 62, fs: 28, sc: p, hi: o.hi && o.hi.includes(id), red: o.red && o.red.includes(id), done: o.done && o.done.includes(id) }); });
  return pos;
}
/** people waiting in a queue, front (left) to back. n shown; ask = index currently speaking (yellow) */
export function queuePeople(cx, y, n = 4, o = {}) {
  const gap = o.gap || 200, cols = [C.shirt, C.leaf, C.pink, C.red, C.cyan];
  for (let i = 0; i < n; i++) { const p = eob(clamp((o.k ?? n) - i)); if (p <= 0) continue; person(slotX(i, n, gap, cx), y, o.names ? o.names[i] : '', o.hi === i ? C.yellow : cols[i % 5], 0.9 * p); }
}

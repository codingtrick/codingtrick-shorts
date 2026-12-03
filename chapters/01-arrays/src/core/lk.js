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

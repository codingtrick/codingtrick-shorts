// Inside Out engine: the COMPONENT ZOO. Every reusable thing on screen lives here.
// All functions draw immediately with the shared ctx, in 1080x1920 canvas pixels unless a scale is given.
import { ctx, C, W, H, TAU, lerp, clamp, eob, rnd, rr, circle, ell, line, fillAll, bigText } from './lib.js';

// ═════════════════════════ PROPS ═════════════════════════
/** a piece of gum (pill shape). s = scale (1 = 80x52 px) */
export function gum(x, y, s, rot = 0, sx = 1, sy = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sx, s * sy);
  rr(-40, -26, 80, 52, 24); ctx.fillStyle = C.gum; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gumEdge; ctx.stroke();
  ell(-14, -11, 14, 6, C.white, -0.3);
  circle(14, 8, 4, '#E2DCD0'); circle(24, -4, 3, '#E2DCD0'); circle(-4, 10, 3, '#E2DCD0');
  ctx.restore();
}

/** the J-shaped stomach (flat, pink, highlight). s = scale; pulse 0..1 swells it */
function stomachPath() {
  ctx.beginPath(); ctx.moveTo(-30, -110);
  ctx.bezierCurveTo(-30, -40, -120, -20, -100, 50);
  ctx.bezierCurveTo(-80, 120, 40, 120, 90, 60);
  ctx.bezierCurveTo(120, 25, 110, -10, 95, -20);
}
export function stomach(x, y, s, pulse = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  stomachPath(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92 + pulse * 14; ctx.stroke();
  stomachPath(); ctx.strokeStyle = C.pink; ctx.lineWidth = 80 + pulse * 14; ctx.stroke();
  ctx.save(); ctx.translate(-8, -8); stomachPath(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.7; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  ctx.restore();
}
/** the stomach's top opening in local units (where the esophagus joins), for a stomach drawn at (x, y, s) */
export const stomachTop = (x, y, s) => [x - 30 * s, y - 110 * s];

/** flat heart icon. beat 0..1 scales it up */
export function heart(x, y, s, beat = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + beat * 0.12), s * (1 + beat * 0.12));
  const p = () => { ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-150, -20, -90, -130, 0, -60); ctx.bezierCurveTo(90, -130, 150, -20, 0, 70); };
  p(); ctx.fillStyle = C.pinkDark; ctx.fill(); ctx.save(); ctx.translate(-6, -6); ctx.scale(0.92, 0.92); p(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  ell(-48, -52, 22, 12, C.pinkLight, -0.6);
  ctx.restore();
}

/** stopwatch. ang = hand angle in radians */
export function stopwatch(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-40, -330, 80, 60, 14); ctx.fillStyle = C.watch; ctx.fill();
  ctx.save(); ctx.rotate(0.75); rr(-22, -300, 44, 46, 10); ctx.fill(); ctx.restore();
  circle(0, 0, 280, C.watch); circle(0, 0, 240, C.white);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); rr(-6, -226, 12, i % 3 === 0 ? 44 : 26, 6); ctx.fillStyle = C.watch; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.rotate(ang); rr(-9, -200, 18, 220, 9); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 24, C.watch);
  ctx.restore();
}

/** tear-off calendar card: big number + word under it. Card is 600x680 at s = 1 */
export function calendar(x, y, s, big, small, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-300, -340, 600, 680, 46); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-300, -340, 600, 170, [46, 46, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 10; ctx.stroke();
  for (const bx of [-150, 150]) { rr(bx - 18, -390, 36, 100, 18); ctx.fillStyle = C.ink; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '900 330px Inter'; ctx.fillText(big, 0, 170);
  ctx.font = '900 92px Inter'; ctx.letterSpacing = '4px'; ctx.fillText(small, 0, 285); ctx.letterSpacing = '0px';
  ctx.restore();
}

// ═════════════════════════ GRAPHICS ═════════════════════════
/** dark rounded label ("GUM BASE"). sc animates the pop */
export function pill(text, x, y, size, bg = C.ink, fg = C.white, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.6;
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.05);
  ctx.letterSpacing = '0px'; ctx.restore();
}
/** label with a pointer line down to a target point */
export function tag(text, x, y, tx, ty, size = 60, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(sc); line([[x, y], [tx, ty]], C.ink, 8); ctx.restore();
  pill(text, x, y, size, C.ink, C.white, sc);
}
/** the danger X (red, ink outline). a = alpha */
export function redX(x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (const [w, c] of [[96, C.ink], [72, C.red]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-230, -230); ctx.lineTo(230, 230); ctx.moveTo(230, -230); ctx.lineTo(-230, 230); ctx.stroke(); }
  ctx.restore();
}
/** flat red arrow pointing along ang (radians). len in px */
export function arrow(x, y, len, ang = 0, a = 1, col = C.red) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(-len / 2, -28); ctx.lineTo(len / 2 - 110, -28); ctx.lineTo(len / 2 - 110, -80); ctx.lineTo(len / 2, 0);
  ctx.lineTo(len / 2 - 110, 80); ctx.lineTo(len / 2 - 110, 28); ctx.lineTo(-len / 2, 28); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); if (col !== C.red) { ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore();
}
/** red warning triangle with "!" */
export function warning(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -130); ctx.lineTo(140, 110); ctx.lineTo(-140, 110); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = C.red; ctx.stroke(); ctx.fillStyle = C.red; ctx.fill();
  rr(-14, -60, 28, 110, 14); ctx.fillStyle = C.white; ctx.fill(); circle(0, 82, 17, C.white);
  ctx.restore();
}
/** "enzyme" chomper: pink pac-man. open = mouth angle (rad), flip = face left */
export function chomper(x, y, r, open, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, open, TAU - open); ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = C.pinkDark; ctx.stroke(); circle(r * 0.15, -r * 0.5, r * 0.13, C.ink);
  ctx.restore();
}
/** impact burst (yellow rays) */
export function burst(x, y, s, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round'; ctx.lineWidth = 12;
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 30 * s, Math.sin(an) * 30 * s); ctx.lineTo(Math.cos(an) * 80 * s, Math.sin(an) * 80 * s); ctx.stroke(); }
  ctx.restore();
}
/** horizontal speed lines trailing left of (x, y) */
export function speedLines(x, y, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) line([[x - 80 - i * 20, y - 60 + i * 30], [x - 260 - i * 40, y - 60 + i * 30]], C.ink, 10); ctx.restore();
}
/** three "shock" strokes around a point (head reaction) */
export function shockLines(x, y, r, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (const an of [-2.4, -Math.PI / 2, -0.75]) line([[x + Math.cos(an) * r, y + Math.sin(an) * r], [x + Math.cos(an) * (r + 70), y + Math.sin(an) * (r + 70)]], C.ink, 14);
  ctx.restore();
}

// ═════════════════════════ BACKGROUNDS ═════════════════════════
/** (A) real world: a simple room with a window, framed picture, plant and floor */
export function room() {
  fillAll(C.bg);
  ctx.fillStyle = C.floor; ctx.fillRect(-300, 1560, W + 600, 700);
  rr(600, 230, 360, 440, 22); ctx.fillStyle = C.white; ctx.fill();
  rr(622, 252, 316, 396, 12); ctx.fillStyle = C.sky; ctx.fill();
  ell(720, 360, 70, 30, C.white); ell(770, 345, 50, 34, C.white);
  ctx.fillStyle = C.white; ctx.fillRect(772, 252, 14, 396); ctx.fillRect(622, 442, 316, 14);
  rr(110, 330, 200, 150, 10); ctx.fillStyle = C.ink; ctx.fill(); rr(124, 344, 172, 122, 4); ctx.fillStyle = '#F7D88A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(124, 466); ctx.lineTo(190, 390); ctx.lineTo(240, 440); ctx.lineTo(270, 410); ctx.lineTo(296, 466); ctx.fillStyle = '#E0956B'; ctx.fill();
  for (const [x, y, r] of [[130, 1170, -0.5], [170, 1140, 0], [210, 1170, 0.5], [150, 1110, -0.2], [195, 1105, 0.25]]) ell(x, y, 26, 62, C.leaf, r);
  rr(110, 1200, 120, 130, 14); ctx.fillStyle = C.pot; ctx.fill();
}
/** (B) x-ray: navy film with a cyan grid and a sweeping scan line */
export function xray(t) {
  fillAll(C.navy);
  ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.07; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, H + 300); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  const sy = ((t * 700) % (H + 400)) - 200;
  ctx.globalAlpha = 0.1; ctx.fillStyle = C.cyan; ctx.fillRect(-300, sy, W + 600, 70);
  ctx.globalAlpha = 0.25; ctx.fillRect(-300, sy + 66, W + 600, 6); ctx.globalAlpha = 1;
}
/** (C) inside the stomach: wobbling pink wall, folds, acid pool (acid = 0..1 strength), rising bubbles */
export function insideStomach(t, acid = 1) {
  fillAll(C.stomachBg);
  for (let i = 0; i < 7; i++) circle(rnd(i) * W + Math.sin(t + i) * 20, rnd(i + 9) * H + Math.cos(t * 0.8 + i) * 20, 120 + rnd(i + 3) * 140, C.stomachBgDark);
  ctx.beginPath();
  for (let a = 0; a <= TAU + 0.01; a += 0.05) {
    const r = 1 + 0.035 * Math.sin(3 * a + t * 2) + 0.02 * Math.sin(5 * a - t * 3);
    const x = 540 + 480 * r * Math.cos(a), y = 880 + 660 * r * Math.sin(a); a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = C.stomachFold; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const y0 = 360 + i * 120; ctx.beginPath(); for (let x = 80; x <= 1000; x += 20) { const y = y0 + Math.sin(x * 0.012 + t * 1.5 + i) * 26; x === 80 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (acid > 0) {
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1180 + Math.sin(x * 0.015 + t * 3) * 18); ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.55 * acid; ctx.fill(); ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) {
      const ph = (t * 0.6 + rnd(i)) % 1; ctx.globalAlpha = 0.85 * (1 - ph) * acid;
      ctx.beginPath(); ctx.arc(120 + rnd(i + 20) * 840 + Math.sin(t * 3 + i) * 12, 1400 - ph * 700, 10 + rnd(i + 5) * 18, 0, TAU);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// ═════════════════════════ INTESTINE ═════════════════════════
/** serpentine gut path (5 rows) filling the upper screen; returns { pts, at(u) -> [x, y, angle], draw() } */
export function makeGut({ L = 210, R = 870, r = 100, y0 = 320, rows = 5 } = {}) {
  const pts = [];
  for (let y = y0 - 260; y < y0; y += 8) pts.push([L, y]);
  for (let row = 0; row < rows; row++) {
    const y = y0 + row * 2 * r, ltr = row % 2 === 0;
    for (let i = 0; i <= 60; i++) pts.push([ltr ? lerp(L, R, i / 60) : lerp(R, L, i / 60), y]);
    if (row < rows - 1) { const cy = y + r; for (let i = 1; i <= 24; i++) { const k = i / 24, a = ltr ? -Math.PI / 2 + k * Math.PI : -Math.PI / 2 - k * Math.PI; pts.push([(ltr ? R : L) + r * Math.cos(a), cy + r * Math.sin(a)]); } }
  }
  const last = pts[pts.length - 1]; for (let x = last[0]; x < 1250; x += 10) pts.push([x, last[1]]);
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum[cum.length - 1];
  const at = (u) => { const d = clamp(u) * len; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const a = pts[i - 1], b = pts[i], k = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const draw = () => {
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    path(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.25; ctx.lineWidth = 112; ctx.stroke(); ctx.globalAlpha = 1;
    path(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92; ctx.stroke();
    path(); ctx.strokeStyle = C.pink; ctx.lineWidth = 76; ctx.stroke();
    path(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.6; ctx.lineWidth = 22; ctx.stroke(); ctx.globalAlpha = 1;
  };
  return { pts, at, draw };
}
/** a straight gut segment across the screen at y (close-up). Returns nothing; draw blockages on top */
export function gutTube(y, t = 0, width = 300) {
  const tube = () => { ctx.beginPath(); for (let x = -150; x <= 1230; x += 20) { const yy = y + Math.sin(x * 0.006 + t * 0.5) * 20; x === -150 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  ctx.lineCap = 'round';
  tube(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = width + 30; ctx.stroke();
  tube(); ctx.strokeStyle = C.pink; ctx.lineWidth = width; ctx.stroke();
  tube(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.5; ctx.lineWidth = width * 0.2; ctx.stroke(); ctx.globalAlpha = 1;
}

// ═════════════════════════ CHARACTER ═════════════════════════
// One hero: flat man, blue tee, navy pants. Origin = chest centre; at s = 1 he is ~950 px tall (head top -480, feet +620).
// Arm poses are elbow/hand points for the RIGHT arm (the left mirrors). Blend them with armPose(a, b, t).
export const ARM = {
  down: { e: [172, 0], h: [176, 138] },
  mouth: { e: [220, -50], h: [58, -262] },     // hand at the mouth (eating, gasp)
  point: { e: [240, -90], h: [205, -300] },    // index finger up (pass finger: angle)
  wave: { e: [250, -120], h: [300, -330] },
  hip: { e: [250, 20], h: [150, 110] },
};
export const armPose = (a, b, t) => ({ e: [lerp(a.e[0], b.e[0], t), lerp(a.e[1], b.e[1], t)], h: [lerp(a.h[0], b.h[0], t), lerp(a.h[1], b.h[1], t)] });
/** mouth position in the man's local coords (for things going in / out of the mouth) */
export const MOUTH = [0, -272];
/** points along the food path in local coords: mouth -> throat -> stomach top -> inside stomach */
export const FOOD_PATH = [[0, -262], [0, -200], [-4, -80], [-12, 58]];

function arm(side, pose, finger, xr) {
  const sx = side, sh = [140 * sx, -170], e = [pose.e[0] * sx, pose.e[1]], h = [pose.h[0] * sx, pose.h[1]];
  const ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
  if (xr) {
    line([sh, e], C.cyan, 58); line([e, h], C.cyan, 52);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 38, 32, C.cyan); ctx.restore();
    if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-15, -90, 30, 88, 15); ctx.fillStyle = C.cyan; ctx.fill(); rr(-10, -85, 20, 78, 10); ctx.fillStyle = C.xnavy; ctx.fill(); line([[0, -76], [0, -10]], C.cyan, 6); ctx.restore(); }
    line([sh, e], C.xnavy, 48); line([e, h], C.xnavy, 42);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 33, 27, C.xnavy); for (const k of [-12, 0, 12]) line([[-10, k * 0.8], [28, k]], C.cyan, 6); ctx.restore();
    line([sh, e], C.cyan, 13); circle(e[0], e[1], 11, C.cyan);
    const nx = -(h[1] - e[1]), ny = h[0] - e[0], nl = Math.hypot(nx, ny) || 1, ox = nx / nl * 7, oy = ny / nl * 7;
    line([[e[0] + ox, e[1] + oy], [h[0] + ox, h[1] + oy]], C.cyan, 7); line([[e[0] - ox, e[1] - oy], [h[0] - ox, h[1] - oy]], C.cyan, 7);
    return;
  }
  line([sh, e], C.skin, 50); line([e, h], C.skin, 44);
  line([sh, [lerp(sh[0], e[0], 0.55), lerp(sh[1], e[1], 0.55)]], C.shirt, 72);       // short sleeve
  if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-11, -86, 22, 80, 11); ctx.fillStyle = C.skin; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 34, 28, C.skin); ell(-2, -sx * 22, 15, 10, C.skin, -0.5 * sx); ctx.restore();
}
function torsoPath() {
  ctx.beginPath(); ctx.moveTo(-50, -214);
  ctx.bezierCurveTo(-130, -214, -162, -196, -164, -120); ctx.lineTo(-140, 192); ctx.quadraticCurveTo(-138, 210, -120, 210);
  ctx.lineTo(120, 210); ctx.quadraticCurveTo(138, 210, 140, 192); ctx.lineTo(164, -120); ctx.bezierCurveTo(162, -196, 130, -214, 50, -214); ctx.closePath();
}
function skeletonTorso(pulse) {
  ctx.save(); torsoPath(); ctx.clip();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-170, -220, 340, 440);
  for (let y = -192; y < 200; y += 32) { rr(-14, y, 28, 24, 7); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.9; ctx.fill(); }
  ctx.globalAlpha = 1; ctx.strokeStyle = C.cyan; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(sd * 22, -186); ctx.quadraticCurveTo(sd * 80, -202, sd * 146, -180); ctx.stroke();
    for (let i = 0; i < 6; i++) { const y = -150 + i * 37; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(sd * 18, y); ctx.quadraticCurveTo(sd * 152, y - 26, sd * 116, y + 56); ctx.stroke(); }
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(sd * 72, 232, 74, 46, 0, Math.PI, TAU); ctx.stroke();
  }
  line([[0, -205], [-4, -80]], C.pink, 22);
  stomach(20, 10, 0.8, pulse);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.8; torsoPath(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
}
function head(o) {
  ctx.save(); ctx.translate(0, -350);
  ell(0, -34, 116, 94, C.hair);
  for (const sd of [-1, 1]) { ell(sd * 104, 14, 22, 28, C.skin); ell(sd * 106, 14, 10, 15, C.skinShade); }
  ell(0, 12, 102, 112, C.skin);
  // fringe with side part
  ctx.beginPath(); ctx.moveTo(-104, -6); ctx.quadraticCurveTo(-118, -112, -14, -124); ctx.quadraticCurveTo(96, -132, 112, -26);
  ctx.quadraticCurveTo(92, -70, 40, -74); ctx.quadraticCurveTo(-20, -76, -58, -50); ctx.quadraticCurveTo(-86, -34, -104, -6); ctx.closePath();
  ctx.fillStyle = C.hair; ctx.fill(); rr(-106, -40, 18, 46, 8); ctx.fill(); rr(88, -40, 18, 46, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -98); ctx.quadraticCurveTo(0, -118, 62, -96); ctx.strokeStyle = C.hairHi; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  // brows: brow 0..1 raises them; smirk tilts
  const br = (o.brow || 0) * 16, tl = o.smirk ? 1 : 0, fr = o.frown ? 1 : 0;
  ctx.strokeStyle = C.hair; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-66, -26 - br - fr * 6); ctx.quadraticCurveTo(-44, -40 - br - tl * 4, -20, -32 - br + tl * 6 + fr * 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -32 - br - tl * 8 + fr * 12); ctx.quadraticCurveTo(44, -42 - br - tl * 10, 66, -28 - br - tl * 6 - fr * 6); ctx.stroke();
  // eyes: 'n' | 'wide' | 'closed'
  if (o.eyes === 'wide') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 40, 6, 24, 27, 0, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); circle(sd * 40, 8, 12, C.ink); circle(sd * 40 + 4, 3, 4, C.white); }
  } else if (o.eyes === 'closed') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 40, 2, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.stroke(); }
  } else {
    const look = o.look || 0;
    for (const sd of [-1, 1]) { ell(sd * 40 + look * 6, 6, 11, 14, C.ink); circle(sd * 40 + 4 + look * 6, 1, 4, C.white); }
  }
  ctx.beginPath(); ctx.moveTo(4, 26); ctx.quadraticCurveTo(16, 44, 0, 48); ctx.strokeStyle = C.skinShade; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.globalAlpha = 0.3; for (const sd of [-1, 1]) ell(sd * 62, 46, 20, 12, C.pink); ctx.globalAlpha = 1;
  // mouth: 'smile' | 'smirk' | 'chew' | 'o' | 'flat' | 'grin'
  const m = o.mouth || 'smile'; ctx.lineCap = 'round'; ctx.strokeStyle = C.mouth; ctx.lineWidth = 8;
  if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-24, 70); ctx.quadraticCurveTo(0, 90, 24, 70); ctx.stroke(); }
  if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-22, 74); ctx.quadraticCurveTo(8, 88, 32, 64); ctx.stroke(); }
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-20, 76); ctx.lineTo(20, 76); ctx.stroke(); }
  if (m === 'chew') ell(0, 76, 18, 4 + 8 * (o.chew || 0), C.mouth);
  if (m === 'o') { ell(0, 80, 20, 27, C.mouth); ell(0, 96, 13, 8, C.pink); }
  if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-34, 66); ctx.quadraticCurveTo(0, 112, 34, 66); ctx.closePath(); ctx.fillStyle = C.mouth; ctx.fill(); rr(-26, 66, 52, 12, 4); ctx.fillStyle = C.white; ctx.fill(); }
  ctx.restore();
}
/**
 * The hero. o = { x, y, s, arm (pose), finger (rad or null), eyes, mouth, chew, brow, smirk, frown, look (-1..1),
 *   xray (bool: whole body becomes x-ray, head stays normal), pulse (stomach swell 0..1),
 *   holding: [drawFn(x, y)] drawn at the right hand, inside: [x, y, rot] a gum drawn inside the body (local coords) }
 */
export function man(o) {
  const s = o.s || 1, XR = !!o.xray;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  if (XR) {
    for (const x of [-128, 6]) {
      rr(x, 180, 122, 440, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
      const cx = x + 61; line([[cx, 200], [cx, 380]], C.cyan, 16); circle(cx, 400, 20, C.cyan); line([[cx - 9, 420], [cx - 9, 600]], C.cyan, 8); line([[cx + 9, 420], [cx + 9, 600]], C.cyan, 8);
    }
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.xnavy; ctx.fill();
    for (let y = -246; y < -200; y += 22) { rr(-13, y, 26, 16, 6); ctx.fillStyle = C.cyan; ctx.fill(); }
  } else {
    rr(-128, 180, 122, 440, 40); ctx.fillStyle = C.pants; ctx.fill(); rr(6, 180, 122, 440, 40); ctx.fill();
    rr(6, 180, 40, 440, [0, 0, 0, 30]); ctx.fillStyle = C.pantsShade; ctx.fill();
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.skin; ctx.fill();
  }
  arm(-1, o.armL || ARM.down, null, XR);
  if (XR) skeletonTorso(o.pulse || 0);
  else {
    torsoPath(); ctx.fillStyle = C.shirt; ctx.fill();
    ctx.save(); torsoPath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(95, -220); ctx.quadraticCurveTo(70, 0, 100, 220); ctx.lineTo(200, 220); ctx.lineTo(200, -220); ctx.closePath(); ctx.fillStyle = C.shirtShade; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -214, 46, 26, 0, 0, Math.PI); ctx.fillStyle = C.skin; ctx.fill(); ctx.strokeStyle = C.shirtShade; ctx.lineWidth = 12; ctx.stroke();
  }
  head(o);
  const ra = o.arm || ARM.down;
  arm(1, ra, o.finger ?? null, XR);
  if (o.holding) o.holding(ra.h[0] - 34, ra.h[1] - 14);
  if (o.inside) gum(o.inside[0], o.inside[1], 0.5, o.inside[2] || 0);
  ctx.restore();
}
/** follow FOOD_PATH: u 0..1 → [x, y] in the man's local coords */
export function foodAt(u) {
  const P = FOOD_PATH, n = P.length - 1, k = clamp(u) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
  return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)];
}

// ═════════════════════════ ARRAYS (DSA) ═════════════════════════
const MARKS = [85, 92, 78, 64, 90];
export { MARKS };
/** x centre of box i in a row of n boxes, spacing gap, centred at cx */
export const slotX = (i, n = 5, gap = 172, cx = 540) => cx + (i - (n - 1) / 2) * gap;
/**
 * one array cell. o = { val, s, mode: 'light' | 'mem', hi (yellow face), red (red outline), idx (number under it),
 *   idxA (0..1 pop of the index), addr (text above, memory mode), sc (pop scale), rot }
 * 150x150 at s = 1
 */
export function box(x, y, o = {}) {
  const s = (o.s || 1) * (o.sc ?? 1); if (s <= 0) return;
  const mem = o.mode === 'mem';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  // flat "depth": darker slab offset under the face
  rr(-75, -67, 150, 150, 22); ctx.fillStyle = mem ? '#06131F' : (o.hi ? '#E0B520' : '#D9D2C3'); ctx.fill();
  rr(-75, -75, 150, 150, 22); ctx.fillStyle = mem ? C.xnavy : (o.hi ? C.yellow : C.white); ctx.fill();
  ctx.lineWidth = 9; ctx.strokeStyle = o.red ? C.red : mem ? C.cyan : C.ink; ctx.stroke();
  if (!mem) { rr(-58, -60, 50, 14, 7); ctx.fillStyle = o.hi ? '#FFE680' : '#FFFFFF'; ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1; }
  if (o.val != null) {
    ctx.font = `900 ${o.fs ?? (String(o.val).length > 2 ? 56 : 72)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = mem ? C.white : C.ink; ctx.fillText(String(o.val), 0, 4);
  }
  if (o.idx != null && (o.idxA ?? 1) > 0) {
    const a = o.idxA ?? 1; ctx.save(); ctx.translate(0, 132); ctx.scale(a, a);
    circle(0, 0, 40, o.idxHi ? C.yellow : (mem ? C.cyan : C.ink));
    ctx.font = '900 48px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = o.idxHi ? C.ink : (mem ? C.navy : C.white); ctx.fillText(String(o.idx), 0, 3); ctx.restore();
  }
  if (o.addr && (o.addrA ?? 1) > 0) {
    ctx.globalAlpha = o.addrA ?? 1; ctx.font = '800 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = C.cyan; ctx.fillText(o.addr, 0, -112); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
/** the array's frame + name tag ("marks") around a row of n boxes at y */
export function arrayFrame(y, n = 5, gap = 172, name = 'marks', a = 1, cx = 540, mem = false) {
  if (a <= 0) return;
  const w = (n - 1) * gap + 210;
  ctx.save(); ctx.globalAlpha = a;
  rr(cx - w / 2, y - 105, w, 210, 34); ctx.lineWidth = 8; ctx.setLineDash([26, 18]); ctx.strokeStyle = mem ? C.cyan : C.ink; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  if (name) pill(name + '[ ]', cx - w / 2 + 120, y - 105, 42, mem ? C.cyan : C.ink, mem ? C.navy : C.white, a);
}
/** report card with five marks (rows appear with k 0..5) */
export function reportCard(x, y, s, k = 5, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-150, -200, 300, 400, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-150, -200, 300, 80, [24, 24, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText('MARKS', 0, -158);
  for (let i = 0; i < 5; i++) {
    const yy = -88 + i * 60; rr(-118, yy - 8, 130, 16, 8); ctx.fillStyle = '#D9D2C3'; ctx.fill();
    if (i < k) { ctx.font = '900 40px Inter'; ctx.fillStyle = C.ink; ctx.textAlign = 'right'; ctx.fillText(String(MARKS[i]), 120, yy + 2); }
  }
  ctx.restore();
}
/** (D) memory: the x-ray film reused as "inside the computer's memory" — navy, cyan grid of cells */
export function memory(t) {
  xray(t);
}
/** curved jump arrow from (x0,y0) to (x1,y1), drawn up to progress p, colour col */
export function jump(x0, y0, x1, y1, p, col = C.yellow, h = 260) {
  if (p <= 0) return;
  const pt = (u) => [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * h];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, c] of [[30, C.ink], [16, col]]) { ctx.beginPath(); const N = 40; for (let i = 0; i <= N * p; i++) { const q = pt(i / N); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); }
  if (p > 0.97) { const a = pt(1), b = pt(0.95), an = Math.atan2(a[1] - b[1], a[0] - b[0]);
    ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-40, -32); ctx.lineTo(-40, 32); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); }
  ctx.restore();
}
/** question mark bubble */
export function qmark(x, y, s, a = 1) {
  if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  circle(0, 0, 80, C.white); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 110px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.shirt; ctx.fillText('?', 0, 6);
  ctx.restore();
}

// ═════════════════════════ BIG-O KIT (lesson 2) ═════════════════════════
/** paper list of names. n rows, rowH px each. o = { hi: yellow row, scan: red-outlined row, a: alpha, fade: dots at the bottom } Card is 420 wide */
export function nameList(x, y, s, n = 10, o = {}) {
  const rowH = o.rowH || 56, h = 100 + n * rowH, a = o.a ?? 1; if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  rr(-210, -h / 2, 420, h, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-210, -h / 2, 420, 70, [26, 26, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(o.title || 'CLASS LIST', 0, -h / 2 + 37);
  for (let i = 0; i < n; i++) {
    const yy = -h / 2 + 100 + i * rowH + rowH / 2 - 10, on = i === o.hi, sc = i === o.scan;
    if (on || sc) { rr(-190, yy - rowH / 2 + 5, 380, rowH - 10, 14); ctx.fillStyle = on ? C.yellow : 'rgba(214,40,57,0.18)'; ctx.fill(); if (sc) { ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.stroke(); } }
    circle(-150, yy, Math.min(14, rowH * 0.3), on ? C.ink : '#B9B2A3');
    rr(-120, yy - Math.min(8, rowH * 0.2), 120 + ((i * 53) % 90), Math.min(16, rowH * 0.4), 8); ctx.fillStyle = on ? C.ink : '#D9D2C3'; ctx.fill();
  }
  ctx.restore();
}
/** school locker. open 0..1 swings the door. num on the plate. 130x300 at s = 1 */
export function locker(x, y, s, num, open = 0, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-65, -150, 130, 300, 12); ctx.fillStyle = open > 0 ? '#14203A' : C.shirtShade; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  const dw = 120 * (1 - open * 0.85);
  rr(-60, -144, dw, 288, 8); ctx.fillStyle = hi ? C.yellow : C.shirt; ctx.fill(); ctx.stroke();
  if (open < 0.4) {
    for (let i = 0; i < 3; i++) { rr(-40, -118 + i * 16, 80 * (1 - open * 2), 8, 4); ctx.fillStyle = hi ? '#C9A100' : C.shirtShade; ctx.fill(); }
    circle(40 * (1 - open * 2), 20, 9, C.ink);
    rr(-34, -52, 68, 44, 8); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
    ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(num), 0, -29);
  }
  ctx.restore();
}
/** growth chart: axes + curves drawn to progress p. curves = [{ f: u => 0..1, col, p }] (per-curve progress overrides p). Box is w x h centred at x, y */
export function growthChart(x, y, w, h, p, curves, o = {}) {
  const x0 = x - w / 2, y0 = y + h / 2;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  line([[x0, y0 - h - 20], [x0, y0], [x0 + w + 20, y0]], C.ink, 12);
  ctx.fillStyle = C.ink; ctx.font = '900 40px Inter'; ctx.textBaseline = 'middle';
  ctx.textAlign = 'center'; ctx.fillText(o.xl || 'LIST SIZE (n)', x0 + w / 2, y0 + 56);
  ctx.save(); ctx.translate(x0 - 50, y0 - h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.yl || 'WORK', 0, 0); ctx.restore();
  for (const c of curves) {
    const pp = c.p ?? p; if (pp <= 0) continue;
    const pts = []; const N = 60;
    for (let i = 0; i <= N * pp; i++) { const u = i / N; pts.push([x0 + u * w, y0 - Math.min(1.05, c.f(u)) * h]); }
    if (pts.length < 2) continue;
    line(pts, C.ink, 30); line(pts, c.col, 16);
    const e = pts[pts.length - 1]; circle(e[0], e[1], 22, c.col); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(e[0], e[1], 22, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
/** n chips on a circle with a line between every pair (k = how many pairs are drawn, of all) */
export function pairWeb(x, y, r, n, k, col = C.red) {
  const pts = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * TAU / n; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  const pairs = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
  ctx.save(); ctx.lineCap = 'round';
  pairs.slice(0, Math.floor(k)).forEach(([i, j]) => line([pts[i], pts[j]], col, 7));
  ctx.restore();
  pts.forEach(([px, py], i) => { circle(px, py, 44, C.white); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(px, py, 44, 0, TAU); ctx.stroke(); circle(px, py - 8, 12, C.ink); ell(px, py + 18, 22, 11, C.ink); });
  return pairs.length;
}
/** grid of m x m small squares (the n x n work). lit = how many are filled (red) */
export function workGrid(x, y, m, cell, lit, col = C.red) {
  const g = m * cell; ctx.save(); ctx.translate(x - g / 2, y - g / 2);
  for (let r = 0; r < m; r++) for (let c = 0; c < m; c++) { const on = r * m + c < lit; rr(c * cell + 3, r * cell + 3, cell - 6, cell - 6, cell * 0.18); ctx.fillStyle = on ? col : '#D9D2C3'; ctx.fill(); }
  rr(-6, -6, g + 12, g + 12, 14); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}

// ═════════════════════════ INDEX KIT (lesson 3) ═════════════════════════
/** flat ruler from x0, marks 0..n spaced `gap` px. hi = highlighted mark (yellow circle). p 0..1 draws it in */
export function ruler(x0, y, n, gap, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  const w = n * gap + 100;
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - 70, y - 40, (w + 40) * p, 320); ctx.clip();
  rr(x0 - 50, y, w, 190, 22); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  for (let i = 0; i <= n * 4; i++) { const x = x0 + i * gap / 4, big = i % 4 === 0; rr(x - 4, y + 4, 8, big ? 62 : 32, 4); ctx.fillStyle = C.ink; ctx.fill(); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 64px Inter';
  for (let i = 0; i <= n; i++) { const on = i === o.hi; if (on) circle(x0 + i * gap, y + 125, 50, C.yellow); ctx.fillStyle = C.ink; ctx.fillText(String(i), x0 + i * gap, y + 128); }
  ctx.restore();
}
/** flag pole marking the START of something; base at (x, y). s = scale (pole 190 px) */
export function flag(x, y, s, label = 'START') {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-7, -190, 14, 190, 7); ctx.fillStyle = C.ink; ctx.fill();
  ctx.font = '900 34px Inter'; const w = ctx.measureText(label).width + 44;
  ctx.beginPath(); ctx.moveTo(0, -190); ctx.lineTo(w + 20, -190); ctx.lineTo(w - 6, -156); ctx.lineTo(w + 20, -122); ctx.lineTo(0, -122); ctx.closePath();
  ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, 18, -154);
  ctx.restore();
}
/** language card: name header + a mini row of three boxes whose first index is `first`. 860x230 at s = 1 */
export function langCard(x, y, s, name, first, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-430, -115, 860, 230, 34); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 58px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.shirt; ctx.fillText(name, -390, 4);
  for (let i = 0; i < 3; i++) {
    const bx = 0 + i * 140, on = hi && i === 0;
    rr(bx, -88, 118, 100, 16); ctx.fillStyle = on ? C.yellow : C.bg; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    circle(bx + 59, 62, 34, on ? C.yellow : C.ink);
    ctx.font = '900 42px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = on ? C.ink : C.white; ctx.fillText(String(first + i), bx + 59, 65);
  }
  ctx.restore();
}

// ═════════════════════════ INSERT KIT (lesson 4) ═════════════════════════
/** a person sitting (front view). origin = seat point; at s = 1 head top is ~690 px above it, legs 290 below */
export function sitter(x, y, s, shirt = C.shirt, shade = C.shirtShade, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-118, -20, 108, 310, 40); ctx.fillStyle = C.pants; ctx.fill(); rr(10, -20, 108, 310, 40); ctx.fill();
  rr(-128, 255, 124, 50, 24); ctx.fillStyle = C.ink; ctx.fill(); rr(4, 255, 124, 50, 24); ctx.fill();
  ctx.translate(0, -205);
  rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.skin; ctx.fill();
  torsoPath(); ctx.fillStyle = shirt; ctx.fill();
  ctx.save(); torsoPath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(95, -220); ctx.quadraticCurveTo(70, 0, 100, 220); ctx.lineTo(200, 220); ctx.lineTo(200, -220); ctx.closePath(); ctx.fillStyle = shade; ctx.fill(); ctx.restore();
  for (const sd of [-1, 1]) { line([[sd * 130, -150], [sd * 120, 40]], shade, 66); line([[sd * 120, 40], [sd * 60, 165]], C.skin, 44); circle(sd * 60, 168, 30, C.skin); }
  head(o);
  ctx.restore();
}
/** park bench seen from the front: seat top at y, w wide, centred at x */
export function bench(x, y, w) {
  ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink;
  for (const sd of [-1, 1]) { rr(x + sd * (w / 2 - 40) - 14, y - 190, 28, 330, 10); ctx.fillStyle = C.watch; ctx.fill(); }
  rr(x - w / 2, y - 180, w, 50, 18); ctx.fillStyle = C.pot; ctx.fill(); ctx.stroke();
  rr(x - w / 2, y - 105, w, 50, 18); ctx.fill(); ctx.stroke();
  rr(x - w / 2 - 14, y - 8, w + 28, 52, 18); ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** empty (free) array cell: dashed outline, 150x150 at s = 1 */
export function emptySlot(x, y, s = 1, col = C.ink, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-75, -75, 150, 150, 22); if (hi) { ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.setLineDash([20, 15]); ctx.lineWidth = 8; ctx.strokeStyle = col; ctx.stroke();
  ctx.restore();
}

// ═════════════════════════ DELETE KIT (lesson 5) ═════════════════════════
const BOOKS = [[C.shirt, C.shirtShade], [C.pink, C.pinkDark], [C.leaf, '#4A9558'], [C.pot, '#B0603A'], [C.pants, C.pantsShade]];
/** one book standing; (x, y) = bottom centre. 104x300 at s = 1. k = colour index, hi = yellow */
export function book(x, y, s, k = 0, hi = false, rot = 0) {
  if (s <= 0) return;
  const [c, d] = hi ? [C.yellow, '#E0B520'] : BOOKS[k % BOOKS.length];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-52, -300, 104, 300, 12); ctx.fillStyle = c; ctx.fill();
  rr(18, -300, 34, 300, [0, 12, 12, 0]); ctx.fillStyle = d; ctx.fill();
  rr(-52, -300, 104, 300, 12); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  for (const yy of [-262, -56]) { rr(-34, yy, 68, 18, 9); ctx.fillStyle = C.white; ctx.fill(); }
  rr(-28, -200, 56, 100, 10); ctx.fillStyle = C.white; ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
}
/** wooden shelf plank, top at y, w wide, centred at x (two brackets below) */
export function plank(x, y, w) {
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + sd * (w / 2 - 70), y + 40); ctx.lineTo(x + sd * (w / 2 - 70), y + 110); ctx.lineTo(x + sd * (w / 2 - 140), y + 40); ctx.closePath(); ctx.fillStyle = C.watch; ctx.fill(); }
  rr(x - w / 2, y, w, 46, 16); ctx.fillStyle = C.pot; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** "count" card: label on top, big number. 300x230 at s = 1 */
export function countCard(x, y, s, val, hi = false, label = 'count') {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-150, -115, 300, 230, 30); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-150, -115, 300, 76, [30, 30, 0, 0]); ctx.fillStyle = C.ink; ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 46px Inter'; ctx.fillStyle = C.white; ctx.fillText(label, 0, -74);
  { const vs = String(val); ctx.font = '900 120px Inter'; const fw = ctx.measureText(vs).width, fs = Math.min(120, 120 * 260 / fw); ctx.font = `900 ${fs}px Inter`; ctx.fillStyle = C.ink; ctx.fillText(vs, 0, 43); }
  ctx.restore();
}
/** stale (not in use) array cell: a normal box washed out */
export function staleBox(x, y, s, val, idx, a = 1) {
  box(x, y, { val, idx, s });
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 0.62 * a; rr(-82, -82, 164, 262, 22); ctx.fillStyle = C.bg; ctx.fill();
  ctx.globalAlpha = a; rr(-75, -75, 150, 150, 22); ctx.setLineDash([20, 15]); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
}
/** program output card: title bar + values in one column; k rows shown, bad = index drawn in red. 420 wide */
export function printout(x, y, s, vals, k, bad = -1, badA = 0) {
  if (s <= 0) return;
  const rowH = 78, h = 110 + vals.length * rowH;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-210, 0, 420, h, 28); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-210, 0, 420, 78, [28, 28, 0, 0]); ctx.fillStyle = C.ink; ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 42px Inter'; ctx.fillStyle = C.white; ctx.fillText('OUTPUT', 0, 42);
  for (let i = 0; i < Math.min(k, vals.length); i++) {
    const yy = 96 + i * rowH + rowH / 2, on = i === bad && badA > 0;
    if (on) { rr(-180, yy - 36, 360, 72, 16); ctx.fillStyle = C.red; ctx.globalAlpha = badA; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.font = '900 58px Inter'; ctx.fillStyle = on && badA > 0.5 ? C.white : C.ink; ctx.fillText(String(vals[i]), 0, yy + 3);
  }
  ctx.restore();
}

// ═════════════════════════ SEARCH KIT (linear search) ═════════════════════════
/** bunch of keys: ring + two keys. s = 1 is about 150x130 */
export function keys(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const ring = (w, c) => { ctx.beginPath(); ctx.arc(-40, 0, 34, 0, TAU); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); };
  ring(26, C.ink); ring(12, C.yellow);
  for (const a of [-0.28, 0.42]) {
    ctx.save(); ctx.translate(-12, 0); ctx.rotate(a);
    for (const [w, c] of [[30, C.ink], [16, C.yellow]]) line([[4, 0], [88, 0], [88, 24]], c, w);
    for (const [w, c] of [[30, C.ink], [16, C.yellow]]) line([[60, 0], [60, 18]], c, w);
    ctx.restore();
  }
  ctx.restore();
}
/** chest of five drawers, front view. o = { open: [0..1 x5], keysAt: index holding the keys, hi: yellow drawer }.
 *  620 wide x 800 tall at s = 1, centred at x, y; drawer i centre is y + drawerY(i) * s */
export const drawerY = (i) => -300 + i * 150;
export function chest(x, y, s, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const lx of [-270, 220]) { rr(lx, 370, 50, 70, 10); ctx.fillStyle = C.ink; ctx.fill(); }
  rr(-310, -400, 620, 790, 30); ctx.fillStyle = C.pot; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  const front = (cy, col) => { rr(-278, cy - 66, 556, 132, 18); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); rr(-60, cy - 12, 120, 24, 12); ctx.fillStyle = C.ink; ctx.fill(); };
  const idx = [0, 1, 2, 3, 4], isOpen = (i) => ((o.open && o.open[i]) || 0) > 0;
  for (const i of idx) if (!isOpen(i)) front(drawerY(i), o.hi === i ? C.yellow : '#E09468');
  for (const i of idx) if (isOpen(i)) { rr(-278, drawerY(i) - 66, 556, 132, 18); ctx.fillStyle = '#5A2E1D'; ctx.fill(); }
  for (const i of idx) if (isOpen(i)) {                            // pulled-out drawer: drawn over the others, you can see inside
    const u = o.open[i], cy = drawerY(i), grow = 42 * u, d = 118 * u;
    ctx.beginPath(); ctx.moveTo(-278, cy - 60); ctx.lineTo(278, cy - 60); ctx.lineTo(278 + grow, cy - 40 + d); ctx.lineTo(-278 - grow, cy - 40 + d); ctx.closePath();
    ctx.fillStyle = '#FBE7C8'; ctx.fill(); ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.stroke();
    if (o.keysAt === i) keys(0, cy - 40 + d * 0.5, 1.15 * u, -0.08);
    rr(-278 - grow, cy - 40 + d, 556 + 2 * grow, 92, 18); ctx.fillStyle = '#E09468'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    rr(-60, cy - 40 + d + 34, 120, 24, 12); ctx.fillStyle = C.ink; ctx.fill();
  }
  ctx.restore();
}
/** magnifying glass; lens centre at (x, y). s = 1: lens radius 110; rot turns the handle (0 = down-right) */
export function magnifier(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineCap = 'round';
  line([[80, 80], [185, 185]], C.ink, 62); line([[100, 100], [180, 180]], C.shirt, 34);
  ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fillStyle = 'rgba(191,227,242,0.22)'; ctx.fill();
  ctx.lineWidth = 34; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = C.shirt; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 78, 3.5, 4.4); ctx.lineWidth = 12; ctx.strokeStyle = C.white; ctx.stroke();
  ctx.restore();
}
/** "found it" tick on a yellow disc */
export function tick(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 80, C.yellow); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.stroke();
  line([[-38, 4], [-10, 32], [42, -28]], C.ink, 22);
  ctx.restore();
}
/** code card. rows = [{ t, ind, hi: 'y' | 'r' | null, a (0..1) }], centred at x, top at y */
export function codeCard(x, y, w, rows, title = 'CODE', sc = 1) {
  if (sc <= 0) return;
  const rh = 82, h = 100 + rows.length * rh + 24;
  ctx.save(); ctx.translate(x, y + h / 2); ctx.scale(sc, sc); ctx.translate(0, -h / 2);
  rr(-w / 2, 0, w, h, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-w / 2, 0, w, 82, [30, 30, 0, 0]); ctx.fillStyle = C.ink; ctx.fill();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(title, 0, 44);
  rows.forEach((r, i) => {
    const yy = 100 + i * rh;
    if (r.hi && (r.a ?? 1) > 0) { ctx.save(); ctx.globalAlpha = r.a ?? 1; rr(-w / 2 + 18, yy + 4, w - 36, rh - 8, 16); ctx.fillStyle = r.hi === 'y' ? C.yellow : C.red; ctx.fill(); ctx.restore(); }
    ctx.font = '800 46px Inter'; ctx.textAlign = 'left'; ctx.fillStyle = r.hi === 'r' && (r.a ?? 1) > 0.5 ? C.white : C.ink;
    ctx.fillText(r.t, -w / 2 + 50 + (r.ind || 0) * 60, yy + rh / 2 + 2);
  });
  ctx.restore();
}

// ═════════════════════════ GRID KIT (2D arrays) ═════════════════════════
/** 2D array grid centred at (cx, cy), R x Cn cells of size cs. o = { val(r,c), valA(r,c) 0..1, pop(r,c), hi(r,c), red(r,c),
 *  tint(r,c), rowA(r) / colA(c) (0..1 pop of the index circles), rowHi, colHi, mem }. Returns { x0, y0, at(r,c) } */
export function grid2d(cx, cy, R, Cn, cs, o = {}) {
  const x0 = cx - (Cn * cs) / 2, y0 = cy - (R * cs) / 2, at = (r, c) => [x0 + c * cs + cs / 2, y0 + r * cs + cs / 2];
  const text = (t, x, y, size, col) => { ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(String(t), x, y); };
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) {
    const s = o.pop ? o.pop(r, c) : 1; if (s <= 0) continue;
    const hi = o.hi && o.hi(r, c), red = o.red && o.red(r, c), tint = o.tint && o.tint(r, c), h = cs / 2 - 6;
    ctx.save(); ctx.translate(...at(r, c)); ctx.scale(s, s);
    rr(-h, -h + 8, 2 * h, 2 * h, cs * 0.14); ctx.fillStyle = o.mem ? '#06131F' : hi ? '#E0B520' : '#D9D2C3'; ctx.fill();
    rr(-h, -h, 2 * h, 2 * h, cs * 0.14); ctx.fillStyle = hi ? C.yellow : o.mem ? C.xnavy : tint ? '#FFF1B5' : C.white; ctx.fill();
    ctx.lineWidth = red ? 12 : 7; ctx.strokeStyle = red ? C.red : o.mem ? C.cyan : C.ink; ctx.stroke();
    const va = o.valA ? o.valA(r, c) : 1;
    if (o.val && va > 0) { ctx.save(); ctx.scale(va, va); text(o.val(r, c), 0, 3, cs * 0.4, o.mem && !hi ? C.white : C.ink); ctx.restore(); }
    ctx.restore();
  }
  const dot = (n, x, y, a, hi) => { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a, a); circle(0, 0, 36, hi ? C.yellow : C.ink); text(n, 0, 3, 42, hi ? C.ink : C.white); ctx.restore(); };
  if (o.rowA) for (let r = 0; r < R; r++) dot(r, x0 - 48, at(r, 0)[1], o.rowA(r), o.rowHi === r);
  if (o.colA) for (let c = 0; c < Cn; c++) dot(c, at(0, c)[0], y0 - 48, o.colA(c), o.colHi === c);
  return { x0, y0, at };
}
/** cinema seat, front view, centred at (x, y). 150x150 at s = 1 */
export function seat(x, y, s, hi = false) {
  if (s <= 0) return;
  const [c, d] = hi ? [C.yellow, '#E0B520'] : [C.shirt, C.shirtShade];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = C.ink;
  rr(-52, -75, 104, 112, [40, 40, 14, 14]); ctx.fillStyle = c; ctx.fill(); ctx.stroke();
  rr(-58, 18, 116, 44, 18); ctx.fillStyle = d; ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { rr(sd * 60 - 13, -8, 26, 78, 12); ctx.fillStyle = C.pants; ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
/** cinema screen: curved white screen with ink outline, top edge at y */
export function screen(x, y, w, label = 'SCREEN') {
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y + 30); ctx.quadraticCurveTo(x, y - 30, x + w / 2, y + 30); ctx.lineTo(x + w / 2, y + 110); ctx.quadraticCurveTo(x, y + 60, x - w / 2, y + 110); ctx.closePath();
  ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(label, x, y + 42); ctx.restore();
}
/** a long row of n small memory cells centred at (cx, y), spacing gap. o = { val(i), pop(i), hi(i), pos (show position numbers), posHi } */
export function memStrip(cx, y, n, gap, o = {}) {
  const x = (i) => cx + (i - (n - 1) / 2) * gap, w = gap - 6;
  for (let i = 0; i < n; i++) {
    const s = o.pop ? o.pop(i) : 1; if (s <= 0) continue;
    const hi = o.hi && o.hi(i);
    ctx.save(); ctx.translate(x(i), y); ctx.scale(s, s);
    rr(-w / 2, -55, w, 110, 14); ctx.fillStyle = hi ? C.yellow : C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hi ? C.ink : C.white; if (o.val) ctx.fillText(String(o.val(i)), 0, 3);
    if (o.pos) { ctx.font = '800 32px Inter'; ctx.fillStyle = hi ? C.yellow : C.cyan; ctx.fillText(String(i), 0, 92); }
    ctx.restore();
  }
  return x;
}

// ═════════════════════════ GROW KIT (dynamic arrays) ═════════════════════════
/** flat house, front view; (x, y) = bottom centre. w x h = wall size, windows cols x rows. hi = yellow roof */
export function house(x, y, w, h, cols = 2, rows = 1, hi = false, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink;
  ctx.beginPath(); ctx.moveTo(-w / 2 - 40, -h); ctx.lineTo(0, -h - w * 0.36); ctx.lineTo(w / 2 + 40, -h); ctx.closePath(); ctx.fillStyle = hi ? C.yellow : C.pot; ctx.fill(); ctx.stroke();
  rr(-w / 2, -h, w, h, 8); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  const dw = Math.min(90, w * 0.24), dh = 140;
  rr(-dw / 2, -dh, dw, dh, [18, 18, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke(); circle(dw * 0.25, -dh / 2, 8, C.ink);
  const cw = w / cols, rh = (h - dh - 20) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = -w / 2 + cw * (c + 0.5), wy = -h + 20 + rh * (r + 0.5); rr(wx - 38, wy - 38, 76, 76, 12); ctx.fillStyle = C.sky; ctx.fill(); ctx.stroke(); line([[wx, wy - 36], [wx, wy + 36]], C.ink, 6); }
  ctx.restore();
}
/** cardboard moving box; (x, y) = centre. 130x110 at s = 1 */
export function carton(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 7; ctx.strokeStyle = C.ink;
  rr(-65, -55, 130, 110, 10); ctx.fillStyle = C.pot; ctx.fill(); ctx.stroke();
  rr(-65, -55, 130, 30, [10, 10, 0, 0]); ctx.fillStyle = '#E09468'; ctx.fill(); ctx.stroke();
  rr(-14, -52, 28, 62, 4); ctx.fillStyle = '#FBE7C8'; ctx.fill();
  ctx.restore();
}
/** a memory cell already used by something else: navy cell with red hatching. 150x150 at s = 1 */
export function takenCell(x, y, s, hot = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-75, -75, 150, 150, 22); ctx.fillStyle = '#2A1B2B'; ctx.fill();
  ctx.save(); rr(-75, -75, 150, 150, 22); ctx.clip(); for (let k = -200; k < 200; k += 48) line([[k, 90], [k + 180, -90]], C.red, 14); ctx.restore();
  rr(-75, -75, 150, 150, 22); ctx.lineWidth = hot ? 14 : 9; ctx.strokeStyle = C.red; ctx.stroke();
  ctx.restore();
}
/** numbered step card: yellow/white card, number disc on the left, label. w x 170, centred at x, y */
export function stepCard(x, y, w, n, label, hi = false, sc = 1, fs = 62) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-w / 2, -85, w, 170, 34); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.stroke();
  circle(-w / 2 + 95, 0, 52, C.ink); ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.font = '900 62px Inter'; ctx.fillStyle = C.white; ctx.fillText(String(n), -w / 2 + 95, 3);
  ctx.textAlign = 'left'; ctx.font = `900 ${fs}px Inter`; ctx.fillStyle = C.ink; ctx.fillText(label, -w / 2 + 185, 3);
  ctx.restore();
}
/** cost-per-add bar chart: bars rise from baseline y. vals = work per add, k bars shown (fractional), bars over `slowAt` are red */
export function costBars(cx, y, vals, k, unit = 26, gap = 52, slowAt = 1) {
  const x = (i) => cx + (i - (vals.length - 1) / 2) * gap;
  line([[x(0) - 40, y], [x(vals.length - 1) + 40, y]], C.ink, 10);
  vals.forEach((v, i) => { const a = clamp(k - i); if (a <= 0) return; const h = Math.max(8, v * unit * a);
    rr(x(i) - gap * 0.36, y - h - 6, gap * 0.72, h, 8); ctx.fillStyle = v > slowAt ? C.red : C.shirt; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); });
  return x;
}

// ═════════════════════════ CONSTANT TIME KIT (O(1)) ═════════════════════════
const SNACKS = [C.pink, C.pot, C.leaf, C.sky];
/** one snack bag, centred at x, y. 70x84 at s = 1. k = colour index, hi = yellow */
export function snack(x, y, s, k = 0, hi = false, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-35, -42, 70, 84, 14); ctx.fillStyle = hi ? C.yellow : SNACKS[k % 4]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-25, -30, 50, 10, 5); ctx.fillStyle = C.white; ctx.fill(); circle(0, 10, 14, C.white);
  ctx.restore();
}
/** vending machine, centred at x, y; 600x820 at s = 1. o = { rows, cols, hi: [r, c] yellow snack, gone (hide the hi snack),
 *  code: display text, press: lit keypad key index, labels (row letters), drop: 0..1 (hi snack falls into the tray) } */
export function vending(x, y, s, o = {}) {
  if (s <= 0) return;
  const R = o.rows || 3, Cn = o.cols || 4;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink;
  for (const lx of [-255, 205]) { rr(lx, 400, 50, 40, 8); ctx.fillStyle = C.ink; ctx.fill(); }
  rr(-300, -410, 600, 820, 40); ctx.fillStyle = C.shirt; ctx.fill(); ctx.lineWidth = 11; ctx.stroke();
  rr(-270, -378, 370, 600, 22); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.stroke();
  const lab = o.labels ? 52 : 14, cw = (356 - lab) / Cn, ch = 580 / R, k = Math.min(1.15, cw / 84, ch / 120);
  const at = (r, c) => [-270 + lab + cw * (c + 0.5), -368 + ch * (r + 0.5) - 6];
  for (let r = 0; r < R; r++) {
    rr(-262, -368 + ch * (r + 1) - Math.min(18, ch * 0.2), 354, Math.min(12, ch * 0.14), 4); ctx.fillStyle = C.shirtShade; ctx.fill();
    if (o.labels) { ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText('ABCDEFGHIJ'[r], -240, at(r, 0)[1]); }
    for (let c = 0; c < Cn; c++) {
      const hi = o.hi && o.hi[0] === r && o.hi[1] === c; if (hi && ((o.drop || 0) > 0 || o.gone)) continue;
      snack(...at(r, c), k * (hi ? 1.12 : 1), r + c, hi);
    }
  }
  rr(130, -378, 142, 600, 20); ctx.fillStyle = C.shirtShade; ctx.fill(); ctx.lineWidth = 8; ctx.stroke();
  rr(144, -356, 114, 92, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke();
  ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.yellow; ctx.fillText(o.code || '', 201, -308);
  for (let i = 0; i < 8; i++) { const kx = 171 + (i % 2) * 60, ky = -210 + Math.floor(i / 2) * 66; circle(kx, ky, o.press === i ? 30 : 25, o.press === i ? C.yellow : C.white); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(kx, ky, o.press === i ? 30 : 25, 0, TAU); ctx.stroke(); ctx.font = '900 28px Inter'; ctx.fillStyle = C.ink; ctx.fillText(['A', '1', 'B', '2', 'C', '3', 'D', '4'][i], kx, ky + 2); }
  rr(-270, 252, 370, 122, 22); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.stroke();
  if (o.hi && (o.drop || 0) > 0) { const a = at(...o.hi), u = clamp(o.drop); snack(lerp(a[0], -85, u), lerp(a[1], 318, u * u), k * 1.12 * lerp(1, 1.15, u), 0, true, u * 1.45); }
  ctx.restore();
}

// ═════════════════════════ LOGARITHMIC TIME KIT (O(log n)) ═════════════════════════
/**
 * range bar for halving: a rounded bar of width w centred at x, y. The ALIVE part (lo..hi, in 0..total units) is yellow,
 * the thrown-away rest is a washed-out grey. o = { a (alpha), guess (position in 0..total, draws a marker), gl (marker label),
 *   dead (colour of the thrown part), ends: [leftText, rightText] shown under the bar }
 */
export function rangeBar(x, y, w, lo, hi, total = 100, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  const x0 = x - w / 2, fx = (v) => x0 + (v / total) * w;
  ctx.save(); ctx.globalAlpha = a;
  rr(x0, y - 45, w, 90, 24); ctx.fillStyle = o.dead || '#D9D2C3'; ctx.fill();
  ctx.save(); rr(x0, y - 45, w, 90, 24); ctx.clip();
  ctx.fillStyle = C.yellow; ctx.fillRect(fx(lo), y - 45, Math.max(0, fx(hi) - fx(lo)), 90);
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(fx(lo), y - 38, Math.max(0, fx(hi) - fx(lo)), 12);
  ctx.restore();
  rr(x0, y - 45, w, 90, 24); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  if (o.ends) { ctx.font = '900 40px Inter'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText(o.ends[0], x0 + 6, y + 82); ctx.textAlign = 'right'; ctx.fillText(o.ends[1], x0 + w - 6, y + 82); }
  if (o.guess != null) {
    const gx = fx(o.guess);
    line([[gx, y - 64], [gx, y + 64]], C.ink, 12);
    circle(gx, y - 84, 38, C.white); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(gx, y - 84, 38, 0, TAU); ctx.stroke();
    ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(o.gl ?? '?', gx, y - 82);
  }
  ctx.restore();
}

// ═════════════════════════ SPACE KIT (space complexity) ═════════════════════════
/** mixing bowl, front view, rim centre at (x, y). 220x130 at s = 1. hi = yellow */
export function bowl(x, y, s, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.bezierCurveTo(-100, 130, -50, 130, 0, 130); ctx.bezierCurveTo(50, 130, 100, 130, 110, 0); ctx.closePath();
  ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.stroke();
  ell(0, 0, 110, 24, hi ? '#E0B520' : '#D9D2C3'); ctx.beginPath(); ctx.ellipse(0, 0, 110, 24, 0, 0, TAU); ctx.stroke();
  rr(-62, 58, 124, 18, 9); ctx.fillStyle = C.shirt; ctx.fill();
  ctx.restore();
}
/** simple vegetable ingredient: k 0 = tomato, 1 = carrot, 2 = onion. (x, y) = bottom centre */
export function veg(x, y, s, k = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  if (k === 1) {
    for (const r of [-0.5, 0, 0.5]) ell(Math.sin(r) * 40, -178, 14, 38, C.leaf, r);
    ctx.beginPath(); ctx.moveTo(-42, -140); ctx.quadraticCurveTo(0, -165, 42, -140); ctx.lineTo(6, -2); ctx.quadraticCurveTo(0, 6, -6, -2); ctx.closePath(); ctx.fillStyle = C.pot; ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.ellipse(0, -68, 76, 68, 0, 0, TAU); ctx.fillStyle = k === 0 ? C.red : C.pinkLight; ctx.fill(); ctx.stroke();
    ell(-28, -94, 18, 11, C.white, -0.5);
    if (k === 0) for (const r of [-0.9, 0, 0.9]) ell(Math.sin(r) * 22, -138, 9, 24, C.leaf, r); else line([[0, -136], [10, -170]], C.leaf, 14);
  }
  ctx.restore();
}
/** kitchen counter: top edge at y, w wide, centred at x. plain = no door handles (room for a label) */
export function counter(x, y, w, plain = false) {
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink;
  rr(x - w / 2 + 30, y + 40, w - 60, 190, 18); ctx.fillStyle = C.floor; ctx.fill(); ctx.stroke();
  if (!plain) { line([[x, y + 70], [x, y + 200]], C.ink, 8); circle(x - 40, y + 130, 13, C.ink); circle(x + 40, y + 130, 13, C.ink); }
  rr(x - w / 2, y, w, 46, 16); ctx.fillStyle = C.pot; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** one call-stack frame (memory view): cyan outline slab with a label; hi = yellow (the active call). w x 112, centred */
export function stackFrame(x, y, w, label, hi = false, sc = 1, empty = false) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  if (empty) { rr(-w / 2, -56, w, 112, 24); ctx.setLineDash([22, 16]); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.6; ctx.stroke(); ctx.restore(); return; }
  rr(-w / 2, -48, w, 112, 24); ctx.fillStyle = hi ? '#E0B520' : '#06131F'; ctx.fill();
  rr(-w / 2, -56, w, 112, 24); ctx.fillStyle = hi ? C.yellow : C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.font = '900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hi ? C.ink : C.white; ctx.fillText(label, 0, 3);
  ctx.restore();
}

// ═════════════════════════ STRING KIT (what is a string) ═════════════════════════
/** bracelet thread: a gentle sag from (x0, y) to (x1, y), with a knot at each end */
export function thread(x0, x1, y, sag = 40) {
  ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y - sag); ctx.quadraticCurveTo((x0 + x1) / 2, y + sag, x1, y - sag);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 14; ctx.stroke(); ctx.restore();
  circle(x0, y - sag, 18, C.ink); circle(x1, y - sag, 18, C.ink);
}
/** letter bead, centred at (x, y). 170 round at s = 1. hi = yellow */
export function bead(x, y, s, letter, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  circle(0, 8, 85, hi ? '#E0B520' : '#D9D2C3'); circle(0, 0, 85, hi ? C.yellow : C.white);
  ctx.beginPath(); ctx.arc(0, 0, 85, 0, TAU); ctx.stroke();
  ell(-34, -46, 20, 11, hi ? '#FFE680' : '#FFFFFF', -0.6);
  ctx.font = '900 100px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(letter, 0, 6);
  ctx.restore();
}

// ═════════════════════════ POINTER KIT (two pointers) ═════════════════════════
/** pointer marker above a cell: label pill on top, flat triangle pointing down to the cell (tip at y + 70). col = triangle colour */
export function ptr(x, y, label, sc = 1, col = C.yellow, fg = C.ink) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.beginPath(); ctx.moveTo(-46, 8); ctx.lineTo(46, 8); ctx.lineTo(0, 78); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke();
  pill(label, 0, -44, 52, C.ink, col === C.yellow ? C.yellow : C.white, 1);
  ctx.restore();
}

// ═════════════════════════ PALINDROME KIT ═════════════════════════
/** flat hand mirror (oval glass + handle), centred on the glass. s = 1 → glass 220 x 280. a = pop scale */
export function mirror(x, y, s = 1, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round';
  rr(-26, 130, 52, 190, 22); ctx.fillStyle = C.pot; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  ell(0, 8, 125, 155, '#A85E3A'); ell(0, 0, 125, 155, C.pot);
  ctx.beginPath(); ctx.ellipse(0, 0, 125, 155, 0, 0, TAU); ctx.lineWidth = 9; ctx.stroke();
  ell(0, 0, 100, 128, C.sky);
  ctx.beginPath(); ctx.ellipse(0, 0, 100, 128, 0, 0, TAU); ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 100, 128, 0, 0, TAU); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.moveTo(-60, -140); ctx.lineTo(-20, -140); ctx.lineTo(-110, 20); ctx.lineTo(-150, 20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(10, -140); ctx.lineTo(30, -140); ctx.lineTo(-60, 20); ctx.lineTo(-80, 20); ctx.closePath(); ctx.fill();
  ctx.restore(); ctx.restore();
}
/** "match" link under two cells: a flat arc from (x0,y) to (x1,y) bowing down by h, drawn to progress p, with "=" badge in the middle */
export function matchLink(x0, x1, y, p, col = C.yellow, h = 110, sym = '=') {
  if (p <= 0) return;
  jump(x0, y, x1, y, Math.min(1, p), col, -h);
  if (p >= 1) { const mx = (x0 + x1) / 2, my = y + h; circle(mx, my, 40, col); ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(mx, my, 40, 0, TAU); ctx.stroke();
    ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col === C.red ? C.white : C.ink; ctx.fillText(sym, mx, my + 3); ctx.restore(); }
}

// ═════════════════════════ ANAGRAM KIT (frequency table) ═════════════════════════
/** flat letter tile (word-game tile): cream face, darker slab under it, ink outline. 150 at s = 1. hi = yellow */
export function tile(x, y, s, letter, hi = false, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-75, -65, 150, 150, 18); ctx.fillStyle = hi ? '#E0B520' : '#C9B48E'; ctx.fill();
  rr(-75, -75, 150, 150, 18); ctx.fillStyle = hi ? C.yellow : '#F2DFB8'; ctx.fill(); ctx.stroke();
  rr(-56, -58, 46, 12, 6); ctx.fillStyle = '#FFF6E0'; ctx.fill();
  ctx.font = '900 92px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(letter.toUpperCase(), 0, 6);
  ctx.restore();
}
/** frequency table (memory view): one navy cell per letter, cyan letter label above, count inside.
 *  letters[], counts[] (numbers), o = { gap, s, hi(i) yellow cell, pop(i) 0..1, delta: [i, '+1'|'-1', a] floating badge }. Returns x(i) */
export function freqTable(cx, y, letters, counts, o = {}) {
  const gap = o.gap || 150, s = o.s || 0.8, n = letters.length, x = (i) => cx + (i - (n - 1) / 2) * gap;
  letters.forEach((l, i) => {
    const p = o.pop ? o.pop(i) : 1; if (p <= 0) return;
    box(x(i), y, { val: counts[i], s, sc: p, mode: o.hi && o.hi(i) ? 'light' : 'mem', hi: o.hi && o.hi(i) });
    ctx.save(); ctx.globalAlpha = clamp(p); ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = C.cyan; ctx.fillText(l, x(i), y - 112 * s - 10); ctx.restore();
  });
  if (o.delta && o.delta[2] > 0) {
    const [i, txt, a] = o.delta; ctx.save(); ctx.globalAlpha = clamp(a * 2);
    bigText(txt, x(i) + 40, y - 150 - 70 * a, 70, txt[0] === '+' ? C.yellow : C.cyan); ctx.restore();
  }
  return x;
}
/** 26-slot table (a..z) in two rows of 13, memory view. lit(i) 0..1 pops a slot, hi(i) = yellow */
export function slots26(cx, y, cs = 72, o = {}) {
  for (let i = 0; i < 26; i++) {
    const r = Math.floor(i / 13), c = i % 13, x = cx + (c - 6) * cs, yy = y + r * (cs + 56);
    const p = o.lit ? o.lit(i) : 1; if (p <= 0) continue;
    ctx.save(); ctx.translate(x, yy); ctx.scale(p, p);
    rr(-cs / 2 + 5, -cs / 2 + 5, cs - 10, cs - 10, 10); ctx.fillStyle = o.hi && o.hi(i) ? C.yellow : C.xnavy; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.hi && o.hi(i) ? C.ink : C.white; ctx.fillText('0', 0, 2);
    ctx.fillStyle = C.cyan; ctx.font = '800 28px Inter'; ctx.fillText(String.fromCharCode(97 + i), 0, -cs / 2 - 18);
    ctx.restore();
  }
}

// ═════════════════════════ CHARACTER COUNT KIT (frequency table) ═════════════════════════
/** paper tally sheet on a clipboard, centred at (x, y). 560 x 640 at s = 1. letters[] rows, marks[i] = tally strokes
 *  (fractional = the last stroke drawing in), o = { hi(i) yellow row, title } */
export function tallySheet(x, y, s, letters, marks, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  rr(-280, -312, 560, 640, 34); ctx.fillStyle = '#A85E3A'; ctx.fill();
  rr(-280, -320, 560, 640, 34); ctx.fillStyle = C.pot; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-240, -270, 480, 560, 16); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.stroke();
  rr(-90, -345, 180, 70, 18); ctx.fillStyle = '#9AA3AF'; ctx.fill(); ctx.lineWidth = 8; ctx.stroke();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(o.title || 'TALLY', 0, -215);
  const n = letters.length, rh = Math.min(110, 420 / n);
  letters.forEach((l, i) => {
    const yy = -140 + rh * (i + 0.5);
    if (o.hi && o.hi(i)) { rr(-225, yy - rh / 2 + 6, 450, rh - 12, 14); ctx.fillStyle = C.yellow; ctx.fill(); }
    line([[-225, yy + rh / 2], [225, yy + rh / 2]], '#D9D2C3', 4);
    ctx.font = '900 66px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.fillText(l, -170, yy + 3);
    line([[-120, yy - rh / 2 + 14], [-120, yy + rh / 2 - 14]], '#D9D2C3', 4);
    const m = marks[i] || 0;
    for (let k = 0; k < Math.ceil(m); k++) {
      const p = clamp(m - k), g = Math.floor(k / 5), j = k % 5, bx = -80 + g * 150 + j * 26;
      if (j < 4) line([[bx, yy - 32], [bx, lerp(yy - 32, yy + 32, p)]], C.ink, 9);
      else line([[bx - 112, yy + 26], [lerp(bx - 112, bx + 4, p), lerp(yy + 26, yy - 26, p)]], C.ink, 9);
    }
  });
  ctx.restore();
}
/** flat pencil, tip at (x, y), body leaning up-right at rot 0 */
export function pencil(x, y, s = 1, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.6 + rot); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(26, -60); ctx.lineTo(-26, -60); ctx.closePath(); ctx.fillStyle = C.skin; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, -18); ctx.lineTo(-8, -18); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
  rr(-26, -300, 52, 240, 6); ctx.fillStyle = C.yellow; ctx.fill(); ctx.stroke();
  rr(-26, -330, 52, 34, 8); ctx.fillStyle = C.pink; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** key -> value table (a dictionary), centred at cx, top row at y. rows = [[key, value]], o = { keyHi, valHi, pop(i) 0..1, mem } */
export function kvTable(cx, y, rows, o = {}) {
  const cw = 260, rh = 120, x0 = cx - cw;
  const head = (t, x, hi) => { rr(x + 8, y - 70, cw - 16, 84, 22); ctx.fillStyle = hi ? C.yellow : C.ink; ctx.fill(); ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hi ? C.ink : C.white; ctx.fillText(t, x + cw / 2, y - 26); };
  head('KEY', x0, o.keyHi); head('VALUE', cx, o.valHi);
  rows.forEach(([k, v], i) => {
    const p = o.pop ? o.pop(i) : 1; if (p <= 0) return;
    const yy = y + 40 + i * rh + rh / 2;
    box(x0 + cw / 2, yy, { val: k, s: 0.68, sc: p, hi: o.keyHi, mode: o.mem && !o.keyHi ? 'mem' : 'light' });
    box(cx + cw / 2, yy, { val: v, s: 0.68, sc: p, hi: o.valHi, mode: o.mem && !o.valHi ? 'mem' : 'light' });
    if (p >= 1) { ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.mem ? C.cyan : C.ink; ctx.fillText('→', cx, yy + 2); }
  });
}

// ═════════════════════════ SUBSEQUENCE KIT (substring vs subsequence) ═════════════════════════
/** one train car with a letter. (x, y) = body centre; 140 x 110 body at s = 1, wheels below (to y + 78).
 *  o = { hi (yellow body), fade (0..1 washed out), red (red outline) } */
export function trainCar(x, y, s, letter, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 1 - 0.65 * (o.fade || 0);
  ctx.lineWidth = 8; ctx.strokeStyle = o.red ? C.red : C.ink; ctx.lineJoin = 'round';
  rr(-70, -48, 140, 110, 16); ctx.fillStyle = o.hi ? '#E0B520' : C.shirtShade; ctx.fill();
  rr(-70, -58, 140, 110, 16); ctx.fillStyle = o.hi ? C.yellow : C.shirt; ctx.fill(); ctx.stroke();
  rr(-50, -42, 100, 74, 12); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.stroke();
  rr(-60, -70, 120, 18, 9); ctx.fillStyle = C.ink; ctx.fill();
  for (const wx of [-40, 40]) { circle(wx, 62, 22, C.ink); circle(wx, 62, 8, '#D9D2C3'); }
  ctx.font = '900 66px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(letter, 0, -2);
  ctx.restore();
}
/** a train of letter cars on a rail. letters[], o = { gap (165), s, lift(i) → dy, hi(i), fade(i), red(i), linkHi(i) (coupler i↔i+1 yellow),
 *  pop(i) 0..1 scale, rail (bool, default true) }. Couplers join neighbours only while they sit at the same height. Returns x(i) */
export function train(cx, y, letters, o = {}) {
  const s = o.s || 1, gap = (o.gap || 165) * s, n = letters.length, x = (i) => cx + (i - (n - 1) / 2) * gap;
  const dy = (i) => (o.lift ? o.lift(i) : 0), p = (i) => (o.pop ? o.pop(i) : 1);
  if (o.rail !== false) {
    const x0 = x(0) - 110 * s, x1 = x(n - 1) + 110 * s;
    for (let k = x0 + 20; k < x1; k += 46 * s) { rr(k, y + 82 * s, 16 * s, 26 * s, 4); ctx.fillStyle = '#C9B48E'; ctx.fill(); }
    line([[x0, y + 88 * s], [x1, y + 88 * s]], C.ink, 9 * s);
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(dy(i) - dy(i + 1)) > 1 || p(i) < 1 || p(i + 1) < 1) continue;
    const yy = y + dy(i) + 20 * s, hi = o.linkHi && o.linkHi(i);
    line([[x(i) + 60 * s, yy], [x(i + 1) - 60 * s, yy]], C.ink, 22 * s);
    if (hi) line([[x(i) + 60 * s, yy], [x(i + 1) - 60 * s, yy]], C.yellow, 11 * s);
  }
  letters.forEach((l, i) => trainCar(x(i), y + dy(i), s * p(i), l, { hi: o.hi && o.hi(i), fade: o.fade ? o.fade(i) : 0, red: o.red && o.red(i) }));
  return x;
}
/** nested sets: big outer circle (label A at its top rim) with a smaller inner circle (label B) in its lower part.
 *  pa / pb = pop 0..1 of outer / inner. Returns { inner: [x, y, r], outer: [x, y, R] } */
export function nestSets(x, y, R, r, pa, pb, la = 'SUBSEQUENCES', lb = 'SUBSTRINGS') {
  const iy = y + R - r - 40;
  if (pa > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(pa, pa);
    circle(0, 0, R, C.white); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke(); ctx.restore();
    pill(la, x, y - R + 70, 46, C.ink, C.white, pa); }
  if (pb > 0) { ctx.save(); ctx.translate(x, iy); ctx.scale(pb, pb);
    circle(0, 0, r, C.yellow); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.restore();
    pill(lb, x, iy - r + 60, 40, C.ink, C.yellow, pb); }
  return { inner: [x, iy, r], outer: [x, y, R] };
}
/** small word chip ("plan"), flat rounded card. hi = yellow, red = red outline */
export function wordChip(text, x, y, s = 1, hi = false, red = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = '900 60px Inter'; const w = ctx.measureText(text).width + 60;
  rr(-w / 2, -36, w, 84, 20); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-w / 2, -44, w, 84, 20); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = red ? C.red : C.ink; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(text, 0, 0);
  ctx.restore();
}

// ═════════════════════════ IMMUTABLE KIT (lesson 21) ═════════════════════════
/** padlock centred at x, y; about 150x190 at s = 1. open = shackle lifted */
export function padlock(x, y, s, open = false, col = C.yellow) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  const sh = () => { const dy = open ? -34 : 0; ctx.beginPath(); ctx.moveTo(-45, -10 + dy); ctx.lineTo(-45, -45 + dy); ctx.arc(0, -45 + dy, 45, Math.PI, TAU); ctx.lineTo(45, open ? -52 : -10); };
  sh(); ctx.strokeStyle = C.ink; ctx.lineWidth = 34; ctx.stroke(); sh(); ctx.strokeStyle = '#D9D2C3'; ctx.lineWidth = 18; ctx.stroke();
  rr(-75, -20, 150, 120, 24); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(0, 28, 17, C.ink); rr(-7, 30, 14, 40, 6); ctx.fillStyle = C.ink; ctx.fill();
  ctx.restore();
}
/** printed name tag centred at x, y; 500x320 at s = 1 */
export function nameTag(x, y, s, text, rot = 0, hiFirst = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-250, -150, 500, 320, 36); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-250, -160, 500, 320, 36); ctx.fillStyle = C.white; ctx.fill();
  rr(-250, -160, 500, 96, [36, 36, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill();
  rr(-250, -160, 500, 320, 36); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.font = '900 46px Inter'; ctx.fillText('HELLO, MY NAME IS', 0, -109);
  ctx.font = '900 150px Inter'; ctx.fillStyle = C.ink;
  if (hiFirst) { const w = ctx.measureText(text).width, w0 = ctx.measureText(text[0]).width; rr(-w / 2 - 8, -28, w0 + 16, 160, 20); ctx.fillStyle = C.yellow; ctx.fill(); ctx.fillStyle = C.ink; }
  ctx.fillText(text, 0, 55);
  ctx.restore();
}
/** flat pink pencil eraser, centred at x, y */
export function eraser(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-90, -45, 180, 90, 20); ctx.fillStyle = C.pink; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(10, -45, 80, 90, [0, 20, 20, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** a row of letter cells (a string). o = { mem, s, gap, hi(i), red(i), dy(i), a(i), idx } */
export function strRow(cx, y, letters, o = {}) {
  const s = o.s || 1, gap = o.gap || 172 * s;
  letters.forEach((c, i) => {
    const a = o.a ? o.a(i) : 1; if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = Math.min(1, a);
    box(slotX(i, letters.length, gap, cx), y + (o.dy ? o.dy(i) : 0), { val: c, s, mode: o.hi && o.hi(i) ? 'light' : (o.mem ? 'mem' : 'light'), hi: !!(o.hi && o.hi(i)), red: !!(o.red && o.red(i)), idx: o.idx ? i : null });
    ctx.restore();
  });
}

// ═════════════════════════ LINKED LIST KIT (lesson 22) ═════════════════════════
/** linked-list node: value cell (left) + next cell (right). 270x150 at s = 1, centred at x, y.
 *  o = { hi (yellow value), hiNext, red, mem, addr (own address above), sc, nextText (address or 'null') } */
export function llNode(x, y, s, val, o = {}) {
  const k = s * (o.sc ?? 1); if (k <= 0) return;
  const mem = !!o.mem;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rr(-135, -67, 270, 150, 24); ctx.fillStyle = mem ? '#06131F' : '#D9D2C3'; ctx.fill();
  rr(-135, -75, 270, 150, 24); ctx.fillStyle = mem ? C.xnavy : C.white; ctx.fill();
  if (o.hi) { rr(-135, -75, 150, 150, [24, 0, 0, 24]); ctx.fillStyle = C.yellow; ctx.fill(); }
  if (o.hiNext) { rr(15, -75, 120, 150, [0, 24, 24, 0]); ctx.fillStyle = C.yellow; ctx.fill(); }
  rr(-135, -75, 270, 150, 24); ctx.lineWidth = 9; ctx.strokeStyle = o.red ? C.red : mem ? C.cyan : C.ink; ctx.stroke();
  line([[15, -75], [15, 75]], o.red ? C.red : mem ? C.cyan : C.ink, 7);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `900 ${String(val).length > 3 ? 46 : String(val).length > 2 ? 54 : 82}px Inter`; ctx.fillStyle = o.hi || !mem ? C.ink : C.white; ctx.fillText(String(val), -60, 4);
  const nt = o.nextText;
  if (nt != null) { ctx.font = `900 ${String(nt).length > 3 ? 38 : 44}px Inter`; ctx.fillStyle = o.hiNext || !mem ? C.ink : C.cyan; ctx.fillText(String(nt), 75, 4); }
  else circle(75, 0, 18, o.hiNext || !mem ? C.ink : C.cyan);
  if (o.addr) { ctx.font = '800 34px Inter'; ctx.fillStyle = mem ? C.cyan : C.ink; ctx.fillText('at ' + o.addr, 0, -108); }
  ctx.restore();
}
/** point on a quadratic link [p0, control, p1] */
export const linkPoint = ([a, c, b], u) => [
  (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0],
  (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1],
];
/** arrow along a quadratic link, drawn to progress p */
export function llLink(L, p = 1, col = C.yellow, w = 14) {
  if (p <= 0) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = []; for (let i = 0; i <= 40; i++) pts.push(linkPoint(L, p * i / 40));
  line(pts, C.ink, w + 12); line(pts, col, w);
  const e = linkPoint(L, p), b = linkPoint(L, Math.max(0, p - 0.04)), an = Math.atan2(e[1] - b[1], e[0] - b[0]);
  ctx.translate(e[0], e[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-28, -28); ctx.lineTo(-28, 28); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}
/** the walker: a yellow token that hops along links */
export function walker(x, y, s = 1) {
  if (s <= 0) return;
  circle(x, y, 34 * s, C.ink); circle(x, y, 26 * s, C.yellow); circle(x - 8 * s, y - 8 * s, 7 * s, C.white);
}
/** treasure-hunt clue card, 260x180 at s = 1 */
export function clueCard(x, y, s, label, rot = 0, hi = false) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-130, -82, 260, 180, 20); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-130, -90, 260, 180, 20); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(label, 0, -30);
  for (let i = 0; i < 2; i++) { rr(-90, 14 + i * 32, 180 - i * 50, 14, 7); ctx.fillStyle = hi ? C.ink : '#B9B2A3'; ctx.fill(); }
  ctx.restore();
}
/** treasure chest (treasureChest), 260x200 at s = 1 */
export function treasureChest(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-130, -100, 260, 90, [70, 70, 0, 0]); ctx.fillStyle = '#C8734A'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-130, -14, 260, 114, [0, 0, 18, 18]); ctx.fillStyle = '#A95C38'; ctx.fill(); ctx.stroke();
  rr(-130, -26, 260, 28, 8); ctx.fillStyle = C.yellow; ctx.fill(); ctx.stroke();
  rr(-30, -12, 60, 62, 12); ctx.fillStyle = C.yellow; ctx.fill(); ctx.stroke(); circle(0, 14, 10, C.ink);
  ctx.restore();
}

// ═════════════════════════ RACE: split screen + step counters ═════════════════════════
// Rows (local, centre of first item = 0): items 1,2,3, the free slot they shift into, "⋮", 999, 1000, spare / null.
export const RACE_ROWS = [0, 74, 148, 222, 288, 352, 426, 500];
function raceCell(x, y, label, o = {}) {
  const w = o.w || 170;
  rr(x - w / 2, y - 31, w, 62, 16); ctx.fillStyle = o.fill || C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = o.stroke || C.ink; ctx.stroke();
  ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.fg || C.ink; ctx.fillText(String(label), x, y + 3);
}
function raceDots(x, y) { for (const d of [-17, 0, 17]) circle(x, y + d, 6, C.ink); }
/** contiguous array of items 1..1000 + one spare slot. k = item moves done (fraction = the move in progress, last item first).
 *  o.drop 0..1: the NEW item moves into the freed first slot */
export function raceArray(x, y, s, k, o = {}) {
  const R = RACE_ROWS, m = (i) => clamp(k - (1000 - i));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [a, b] of [[R[0], R[3]], [R[5], R[7]]]) { rr(-96, a - 39, 192, b - a + 78, 22); ctx.fillStyle = C.floor; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); }
  for (const i of [0, 1, 2, 3, 5, 6, 7]) { rr(-85, R[i] - 31, 170, 62, 16); ctx.setLineDash([14, 12]); ctx.lineWidth = 4; ctx.strokeStyle = '#B9B2A3'; ctx.stroke(); ctx.setLineDash([]); }
  raceDots(0, R[4]);
  if (k > 3 && k < 997) for (const dx of [-48, 48]) { const yy = R[4] - 16 + ((k * 0.13) % 1) * 18; for (const e of [0, 16]) line([[dx - 15, yy + e - 8], [dx, yy + e + 6], [dx + 15, yy + e - 8]], C.red, 8); }
  const item = (label, y0, mv) => raceCell(0, y0 + 74 * mv, label, { fill: mv > 0 && mv < 1 ? C.yellow : C.white });
  if (k > 2) raceCell(0, lerp(R[4] + 20, R[5], clamp(k - 2)), 998);
  item(1000, R[6], m(1000)); item(999, R[5], m(999)); item(3, R[2], m(3)); item(2, R[1], m(2)); item(1, R[0], m(1));
  const d = o.drop || 0, nx = lerp(-200, 0, d);
  raceCell(nx, R[0], 'NEW', { w: lerp(116, 170, d), fill: C.yellow });
  ctx.restore();
}
/** linked list of the same 1,000 items. a = new node's arrow to the old first node, h = HEAD moving to the new node.
 *  o.lost: HEAD moved first (wrong order): the old chain is cut loose */
export function raceList(x, y, s, a = 0, h = 0, o = {}) {
  const R = RACE_ROWS, lost = o.lost || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.translate(lost * 34, lost * 46); ctx.rotate(lost * 0.05);
  const st = lost > 0 ? C.red : C.ink;
  const down = (y0, y1) => { line([[0, y0 + 30], [0, y1 - 40]], st, 8); ctx.beginPath(); ctx.moveTo(-14, y1 - 46); ctx.lineTo(14, y1 - 46); ctx.lineTo(0, y1 - 31); ctx.closePath(); ctx.fillStyle = st; ctx.fill(); };
  down(R[0], R[1]); down(R[1], R[2]); down(R[2], R[3] + 20); down(R[4] + 12, R[5]); down(R[5], R[6]); down(R[6], R[7]);
  [[1, 0], [2, 1], [3, 2], [999, 5], [1000, 6]].forEach(([v, i]) => raceCell(0, R[i], v, { stroke: st }));
  raceDots(0, (R[3] + R[4]) / 2 + 6);
  raceCell(0, R[7], 'null', { w: 130, fill: C.ink, fg: C.white, stroke: st });
  ctx.restore();
  raceCell(-200, 150, 'NEW', { w: 116, fill: C.yellow });
  llLink([[-168, 119], [-150, 20], [-96, 4]], a, C.yellow, 10);
  const hx = lerp(0, -205, h), hy = lerp(-74, 70, h);
  ptr(hx, hy, 'HEAD', 0.56);
  ctx.restore();
}
/** step counter pill; done adds a tick */
export function stepCounter(x, y, n, o = {}) {
  pill(`STEPS: ${Number(n).toLocaleString('en-US')}`, x, y, o.size || 44, o.bg || C.ink, o.fg || C.white, o.sc ?? 1);
}
/** the whole race: linked list on the left, array on the right, same 1,000 items. o = { title, titleBg, titleFg, k, a, h, win, hiL, hiR, drop, lost } */
export function raceSplit(o = {}) {
  fillAll(C.bg);
  for (const [px, hi] of [[30, o.win], [555, false]]) { rr(px, 355, 495, 874, 40); ctx.fillStyle = hi ? '#FFE9A0' : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); }
  if (o.title) pill(o.title, 540, 285, o.titleSize || 56, o.titleBg || C.ink, o.titleFg || C.white, o.titleSc ?? 1);
  pill('LINKED LIST', 277, 410, 42, o.hiL ? C.yellow : C.ink, o.hiL ? C.ink : C.white);
  pill('ARRAY', 802, 410, 42, o.hiR ? C.yellow : C.ink, o.hiR ? C.ink : C.white);
  ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink;
  ctx.fillText('1,000 ITEMS + 1 NEW', 277, 460); ctx.fillText('1,000 ITEMS + 1 NEW', 802, 460);
  const a = o.a || 0, h = o.h || 0, k = o.k || 0;
  raceList(362, 604, 1, a, h);
  raceArray(890, 604, 1, k, { drop: o.drop || 0 });
  const ls = (a >= 1 ? 1 : 0) + (h >= 1 ? 1 : 0), as = Math.min(1000, Math.floor(k + 1e-6));
  stepCounter(277, 1178, ls, { bg: ls >= 2 ? C.yellow : C.ink, fg: ls >= 2 ? C.ink : C.white });
  stepCounter(802, 1178, as, { bg: as > 2 ? C.red : C.ink });
}

// ═════════════════════════ INSERT-AT-HEAD KIT (lesson 24) ═════════════════════════
/** "null" end block, centred at x, y; 144x104 at sc = 1 */
export function nullBlock(x, y, hi = false, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-72, -52, 144, 104, 22); ctx.fillStyle = hi ? C.yellow : C.ink; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hi ? C.ink : C.white; ctx.fillText('null', 0, 3);
  ctx.restore();
}
/** zig-zag node positions: N = the new node (7), A/B/C = the old list 5 -> 8 -> 2 */
export const ZIG = { N: [290, 640], A: [770, 730], B: [300, 910], C: [760, 1070] };
/** the list 5 -> 8 -> 2 plus a new node 7. o = { mem, n7 (pop 0..1), a7 (7's arrow 0..1), a7col, a7w, head (0 = on 5, 1 = on 7),
 *  headPop, hi: { N, A, B, C }, lost (0..1 old chain drifts away), red (old chain drawn red) } */
export function zigList(o = {}) {
  const P = ZIG, mem = !!o.mem, hi = o.hi || {}, lost = o.lost || 0, red = !!o.red;
  const col = red ? C.red : mem ? C.cyan : C.yellow;
  const nd = (k, v, addr, next, extra = {}) => llNode(P[k][0], P[k][1], 1, v, { mem, hi: !!hi[k], addr: mem ? addr : null, nextText: mem ? next : null, ...extra });
  ctx.save(); ctx.translate(lost * 40, lost * 30);
  llLink([[845, 802], [815, 900], [440, 902]], 1, col);
  llLink([[375, 988], [400, 1078], [622, 1072]], 1, col);
  nd('A', 5, '200', '740', { red }); nd('B', 8, '740', '512', { red }); nd('C', 2, '512', 'null', { red });
  ctx.restore();
  const n7 = o.n7 || 0, a7 = o.a7 || 0;
  if (n7 > 0) {
    nd('N', 7, '360', a7 >= 1 ? '200' : null, { sc: n7 });
    llLink([[365, 718], [440, 790], [618, 738]], a7, o.a7col || col, o.a7w || 14);
  }
  const h = o.head || 0;
  ptr(lerp(P.A[0] - 30, P.N[0] - 30, h), lerp(P.A[1], P.N[1], h) - 218, 'HEAD', o.headPop ?? 1);
}
/** a short horizontal list: first node is the new one (yellow, HEAD above, yellow arrow) */
export function miniList(y, a, vals) {
  if (a <= 0) return;
  const xs = [150, 410, 670, 930];
  vals.forEach((v, i) => llNode(xs[i], y, 0.62, v, { hi: i === 0, sc: a }));
  for (let i = 0; i < 3; i++) llLink([[xs[i] + 47, y], [xs[i] + 100, y], [xs[i + 1] - 90, y]], a, i === 0 ? C.yellow : C.ink, i === 0 ? 14 : 7);
  ptr(xs[0], y - 125, 'HEAD', 0.7 * a);
}

// ═════════════════════════ DELETE-NODE KIT (lesson 25) ═════════════════════════
/** the list 7 -> 3 -> 9, B = the node being removed. */
export const DEL = { A: [225, 800], B: [540, 1030], C: [855, 800] };
/** o = { mem, bp (7's new arrow straight to 9, 0..1), old (alpha of 7 -> 3), red (3 in red), drop (3 drifts down 0..1),
 *  fadeB, fadeA (alpha), head (0 = on 7, 1 = on 3), headPop, hi: { A, B, C } } */
export function delList(o = {}) {
  const P = DEL, mem = !!o.mem, hi = o.hi || {}, bp = o.bp || 0, red = !!o.red;
  const col = mem ? C.cyan : C.ink, drop = (o.drop || 0) * 75, fa = o.fadeA ?? 1, fb = o.fadeB ?? 1;
  const nd = (p, v, addr, next, extra = {}, dy = 0) => llNode(p[0], p[1] + dy, 1, v, { mem, addr: mem ? addr : null, nextText: mem ? next : null, ...extra });
  const old = o.old ?? 1;
  if (old > 0) { ctx.save(); ctx.globalAlpha = old * fa; llLink([[300, 882], [300, 1030], [386, 1030]], 1, col, 12); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = fb;
  llLink([[682, 1030 + drop], [800, 1040 + drop], [800, 896]], 1, red ? C.red : col, 12);
  nd(P.B, 3, '740', '512', { hi: !!hi.B, red }, drop);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = fa; nd(P.A, 7, '200', bp >= 1 ? '512' : '740', { hi: !!hi.A }); ctx.restore();
  nd(P.C, 9, '512', 'null', { hi: !!hi.C });
  llLink([[300, 722], [535, 530], [772, 708]], bp, C.yellow, 16);
  const h = o.head || 0;
  ptr(lerp(165, 470, h), lerp(P.A[1] - (mem ? 255 : 218), P.B[1] - 225, h), 'HEAD', o.headPop ?? 1);
}
/** the student rig with another shirt colour (friends in the analogy) */
export function friend(o, shirt, shade) {
  const a = C.shirt, b = C.shirtShade; C.shirt = shirt; C.shirtShade = shade; man(o); C.shirt = a; C.shirtShade = b;
}

// ═════════════════════════ REVERSE-LIST KIT (lesson 26) ═════════════════════════
/** the list 1 -> 2 -> 3, nodes never move. x centres; old arrows arc ABOVE, turned arrows arc BELOW */
export const REV = { X: [200, 540, 880], Y: 790, S: 0.9 };
/** o = { mem, fwd: [a12, a23] (alpha of the old arrows), fwdRed, back: [p21, p32] (turned arrow 0..1), none1, none3,
 *  hi: [..3], red: [..3], fade: [..3], drop (0..1, nodes 2 and 3 drift down), show: [..3] (pop) } */
export function revList(o = {}) {
  const { X, Y, S } = REV, mem = !!o.mem, fwd = o.fwd || [1, 1], back = o.back || [0, 0];
  const hi = o.hi || [], red = o.red || [], fade = o.fade || [], show = o.show || [];
  const col = mem ? C.cyan : C.ink, dy = (i) => (i > 0 ? (o.drop || 0) * 90 : 0);
  for (let i = 0; i < 2; i++) if (fwd[i] > 0) {
    ctx.save(); ctx.globalAlpha = fwd[i];
    llLink([[X[i] + 67, Y - 74 + dy(i)], [(X[i] + X[i + 1]) / 2 + 6, Y - 205 + (dy(i) + dy(i + 1)) / 2], [X[i + 1] - 54, Y - 76 + dy(i + 1)]], 1, o.fwdRed ? C.red : col, 14);
    ctx.restore();
  }
  for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.globalAlpha = fade[i] ?? 1;
    const none = (i === 0 && o.none1) || (i === 2 && o.none3);
    llNode(X[i], Y + dy(i), S, i + 1, { mem, hi: !!hi[i], red: !!red[i], nextText: none ? 'None' : null, sc: show[i] ?? 1 });
    ctx.restore();
  }
  for (let i = 0; i < 2; i++) if (back[i] > 0)
    llLink([[X[i + 1] + 45, Y + 70], [(X[i + 1] + 45 + X[i] + 104) / 2, Y + 225], [X[i] + 104, Y + 72]], back[i], C.yellow, 16); // lands right of node i's own start, so turned arrows never cross
}
/** variable card (previous / current / next) with its value */
export function varCard(x, y, name, val, o = {}) {
  const sc = o.sc ?? 1; if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-150, -82, 300, 180, 28); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-150, -90, 300, 180, 28); ctx.fillStyle = o.hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink;
  ctx.font = '800 42px Inter'; ctx.fillText(name, 0, -46);
  ctx.font = `900 ${String(val).length > 2 ? 68 : 82}px Inter`; ctx.fillText(String(val), 0, 36);
  ctx.restore();
}

// ═════════════════════════ DOUBLY-LINKED KIT (lesson 27) ═════════════════════════
/** doubly linked node: prev cell | value | next cell. 280x200 at s = 1, centred at x, y.
 *  o = { mem, hi (yellow value), hiPrev, hiNext, red, sc, prevText, nextText } */
export function dllNode(x, y, s, val, o = {}) {
  const k = s * (o.sc ?? 1); if (k <= 0) return;
  const mem = !!o.mem, edge = o.red ? C.red : mem ? C.cyan : C.ink;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rr(-140, -92, 280, 200, 24); ctx.fillStyle = mem ? '#06131F' : '#D9D2C3'; ctx.fill();
  rr(-140, -100, 280, 200, 24); ctx.fillStyle = mem ? C.xnavy : C.white; ctx.fill();
  if (o.hiPrev) { rr(-140, -100, 90, 200, [24, 0, 0, 24]); ctx.fillStyle = C.yellow; ctx.fill(); }
  if (o.hiNext) { rr(50, -100, 90, 200, [0, 24, 24, 0]); ctx.fillStyle = C.yellow; ctx.fill(); }
  if (o.hi) { ctx.fillStyle = C.yellow; ctx.fillRect(-50, -100, 100, 200); }
  rr(-140, -100, 280, 200, 24); ctx.lineWidth = 9; ctx.strokeStyle = edge; ctx.stroke();
  line([[-50, -100], [-50, 100]], edge, 7); line([[50, -100], [50, 100]], edge, 7);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px';
  ctx.font = '900 100px Inter'; ctx.fillStyle = o.hi || !mem ? C.ink : C.white; ctx.fillText(String(val), 0, 4);
  for (const [cx, txt, on] of [[-95, o.prevText, o.hiPrev], [95, o.nextText, o.hiNext]]) {
    const col = on || !mem ? C.ink : C.cyan;
    if (txt != null) { ctx.font = '900 28px Inter'; ctx.fillStyle = col; ctx.fillText(String(txt), cx, 3); }
    else circle(cx, 0, 17, col);
  }
  ctx.restore();
}
export const DLL = { X: [170, 540, 910] };
/** the two curves between nodes: next arcs ABOVE (left to right), prev arcs BELOW (right to left) */
export const dllNext = (i, y) => [[DLL.X[i] + 95, y - 99], [(DLL.X[i] + DLL.X[i + 1]) / 2 + 30, y - 240], [DLL.X[i + 1] - 45, y - 107]];
export const dllPrev = (i, y) => [[DLL.X[i + 1] - 95, y + 99], [(DLL.X[i] + DLL.X[i + 1]) / 2 - 30, y + 240], [DLL.X[i] + 45, y + 107]];
/** the list 7 <-> 3 <-> 9. o = { mem, y, vals, nx: [p, p], pv: [p, p] (arrow draw 0..1), nxCol, pvCol, hi, hiPrev, hiNext, red (arrays),
 *  skipN, skipP (arrows that jump over the middle node, 0..1), skipCol, gone (0..1: middle node drops and fades), show: [..] } */
export function dlList(o = {}) {
  const X = DLL.X, y = o.y ?? 800, mem = !!o.mem, vals = o.vals || [7, 3, 9];
  const nx = o.nx || [1, 1], pv = o.pv || [1, 1], gone = o.gone || 0, show = o.show || [];
  const nc = o.nxCol || (mem ? C.cyan : C.ink), pc = o.pvCol || C.yellow;
  // links out of the removed node fade with it; links INTO it from the neighbours vanish once re-pointed
  const nxA = [1 - clamp((o.skipN || 0) * 3), 1 - gone], pvA = [1 - gone, 1 - clamp((o.skipP || 0) * 3)];
  for (let i = 0; i < 2; i++) {
    if (nx[i] > 0 && nxA[i] > 0) { ctx.save(); ctx.globalAlpha = nxA[i]; llLink(dllNext(i, y), nx[i], (o.nxCols || [])[i] || nc, 13); ctx.restore(); }
    if (pv[i] > 0 && pvA[i] > 0) { ctx.save(); ctx.globalAlpha = pvA[i]; llLink(dllPrev(i, y), pv[i], (o.pvCols || [])[i] || pc, 13); ctx.restore(); }
  }
  for (let i = 0; i < 3; i++) {
    ctx.save(); if (i === 1) ctx.globalAlpha = 1 - 0.6 * gone;
    dllNode(X[i], y + (i === 1 ? 80 * gone : 0), 1, vals[i], { mem, hi: !!(o.hi || [])[i], hiPrev: !!(o.hiPrev || [])[i], hiNext: !!(o.hiNext || [])[i],
      red: !!(o.red || [])[i], sc: show[i] ?? 1, prevText: i === 0 ? 'None' : null, nextText: i === 2 ? 'None' : null });
    ctx.restore();
  }
  llLink([[X[0] + 95, y - 99], [540, y - 450], [X[2] - 45, y - 109]], o.skipN || 0, o.skipCol || C.yellow, 16);
  llLink([[X[2] - 95, y + 99], [540, y + 480], [X[0] + 45, y + 109]], o.skipP || 0, o.skipCol || C.yellow, 16);
}
/** web browser window with big back / forward buttons, centred at x, y; 860x700 */
export function browserCard(x, y, page, o = {}) {
  const sc = o.sc ?? 1; if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-430, -338, 860, 700, 44); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-430, -350, 860, 700, 44); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-430, -350, 860, 190, [44, 44, 0, 0]); ctx.fillStyle = C.pants; ctx.fill(); ctx.stroke();
  for (const [bx, ch, hi] of [[-320, '←', o.back], [-160, '→', o.fwd]]) {
    const r = hi ? 74 : 66;
    circle(bx, -255, r + 9, C.ink); circle(bx, -255, r, hi ? C.yellow : C.white);
    const d = ch === '←' ? -1 : 1;
    line([[bx - 30 * d, -255], [bx + 30 * d, -255]], C.ink, 16); line([[bx + 4 * d, -285], [bx + 34 * d, -255], [bx + 4 * d, -225]], C.ink, 16);
  }
  rr(-50, -300, 440, 90, 45); ctx.fillStyle = C.white; ctx.fill();
  for (let i = 0; i < 2; i++) { rr(-10 + i * 190, -263, i ? 120 : 160, 18, 9); ctx.fillStyle = '#B9B2A3'; ctx.fill(); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px'; ctx.font = '900 150px Inter'; ctx.fillStyle = C.ink; ctx.fillText('PAGE ' + page, 0, -20);
  for (let i = 0; i < 3; i++) { rr(-300, 120 + i * 62, i === 2 ? 380 : 600, 30, 15); ctx.fillStyle = '#D9D2C3'; ctx.fill(); }
  ctx.restore();
}

// ═════════════════════════ CYCLE-DETECTION KIT (lesson 28) ═════════════════════════
/** the list 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> back to 3. Node centres (node scale 0.62). */
export const CYC = { P: [[150, 580], [150, 780], [330, 955], [610, 810], [890, 955], [610, 1100]], S: 0.62 };
export const cycNext = (i) => (i < 5 ? i + 1 : 2);
/** link i -> next(i) as a quadratic curve [p0, control, p1] */
export function cycLink(i) {
  const P = CYC.P, a = P[i], b = P[cycNext(i)], nx = a[0] + 46;
  switch (i) {
    case 0: return [[nx, a[1] + 46], [nx, a[1] + 100], [b[0] + 22, b[1] - 66]];
    case 1: return [[nx, a[1] + 46], [nx, b[1]], [b[0] - 104, b[1]]];
    case 2: return [[nx, a[1] - 46], [nx, b[1]], [b[0] - 104, b[1]]];
    case 3: return [[nx + 40, a[1] + 6], [b[0], a[1] + 6], [b[0], b[1] - 66]];
    case 4: return [[nx, a[1] + 46], [nx, b[1]], [b[0] + 104, b[1]]];
    default: return [[nx, a[1] + 46], [b[0], a[1] + 100], [b[0], b[1] + 66]];
  }
}
/** the list as a picture. o = { show: [pop x6], links: [p x6] (default 1), back: p of the 6 -> 3 link (default 1), hi: [bool x6],
 *  red: [bool x6], backCol, head: pop of the HEAD tag (default 1) } */
export function cycList(o = {}) {
  const P = CYC.P, show = o.show || [], links = o.links || [], hi = o.hi || [], red = o.red || [];
  for (let i = 0; i < 6; i++) {
    const p = i === 5 ? (o.back ?? 1) : (links[i] ?? 1);
    if (p > 0) llLink(cycLink(i), p, i === 5 ? (o.backCol || C.red) : C.ink, 11);
  }
  for (let i = 0; i < 6; i++) llNode(P[i][0], P[i][1], CYC.S, i + 1, { hi: !!hi[i], red: !!red[i], sc: show[i] ?? 1, nextText: null });
  const h = o.head ?? 1;
  if (h > 0) pill('HEAD', P[0][0] + 215, P[0][1], 38, C.ink, C.yellow, h);
}
/** index of the node reached after k steps from the head (k may be fractional: the node we are leaving) */
export function cycIdx(k) { let i = 0; for (let n = 0; n < Math.floor(k + 1e-9); n++) i = cycNext(i); return i; }
/** a runner token above the list. who 's' (slow, white) | 'f' (fast, yellow); k = steps taken (fractional = mid-hop) */
export function cycTok(k, who, o = {}) {
  const P = CYC.P, a = cycIdx(k), n = Math.floor(k + 1e-9), u = k - n, b = cycNext(a);
  const dx = who === 's' ? -40 : 40, dy = -84;
  const e = u < 1e-6 ? 0 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const x = lerp(P[a][0], P[b][0], e) + dx, y = lerp(P[a][1], P[b][1], e) + dy - Math.sin(Math.PI * u) * 40;
  token(x, y, who, o.sc ?? 1);
}
/** the runner badge: slow = white S, fast = yellow F */
export function token(x, y, who, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  circle(0, 5, 36, '#D9D2C3'); circle(0, 0, 36, C.ink); circle(0, 0, 29, who === 's' ? C.white : C.yellow);
  ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(who === 's' ? 'S' : 'F', 0, 3);
  ctx.restore();
}
/** circular running track (oval ring) centred at x, y */
export function track(x, y, rx, ry) {
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.lineWidth = 120; ctx.strokeStyle = '#D9D2C3'; ctx.stroke();
  ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.ellipse(x, y, rx + 60, ry + 60, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, rx - 60, ry - 60, 0, 0, TAU); ctx.stroke(); ctx.restore();
}
/** a straight list of four nodes ending in None, at height y. o = { hi: [bool x4], red: bool (last node) } */
export const SL = { X: [130, 380, 630, 880] };
export function straightList(y, o = {}) {
  const hi = o.hi || [];
  for (let i = 0; i < 3; i++) llLink([[SL.X[i] + 46, y + 6], [SL.X[i] + 140, y + 6], [SL.X[i + 1] - 104, y]], 1, C.ink, 11);
  for (let i = 0; i < 4; i++) llNode(SL.X[i], y, CYC.S, i + 1, { hi: !!hi[i], red: i === 3 && !!o.red, nextText: i === 3 ? 'None' : null });
}

// ═════════════════════════ STACK KIT (lesson 29) ═════════════════════════
/** side view of a flat plate, centred at x, y; 560x100 at s = 1. label = number on the bowl, hi = yellow */
export function plate(x, y, s, label, hi = false, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  ctx.beginPath(); ctx.moveTo(-230, -18); ctx.lineTo(230, -18); ctx.quadraticCurveTo(200, 56, 140, 56); ctx.lineTo(-140, 56); ctx.quadraticCurveTo(-200, 56, -230, -18); ctx.closePath();
  ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.stroke();
  rr(-280, -44, 560, 34, 17); ctx.fillStyle = hi ? '#E0B520' : '#D9D2C3'; ctx.fill(); ctx.stroke();
  if (label != null) { ctx.font = '900 58px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(label), 0, 22); }
  ctx.restore();
}
/** stack container with ONE open end (the top): U-shaped walls, inner width w, from y0 (open top) to y1 (closed floor) */
export function stackTube(x, y0, y1, w = 440, col = C.cyan) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x - w / 2, y1); ctx.lineTo(x + w / 2, y1); ctx.lineTo(x + w / 2, y0);
  ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
}
/** one item inside a stack: w x 130 slab centred at x, y. o = { hi, red, mem, sc, w, fs } */
export function stackItem(x, y, label, o = {}) {
  const sc = o.sc ?? 1; if (sc <= 0) return;
  const w = o.w || 390, mem = !!o.mem && !o.hi;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-w / 2, -57, w, 122, 24); ctx.fillStyle = mem ? '#06131F' : o.hi ? '#E0B520' : '#D9D2C3'; ctx.fill();
  rr(-w / 2, -65, w, 122, 24); ctx.fillStyle = o.hi ? C.yellow : mem ? C.xnavy : C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = o.red ? C.red : mem ? C.cyan : C.ink; ctx.stroke();
  ctx.font = `900 ${o.fs || 72}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = mem ? C.white : C.ink; ctx.fillText(String(label), 0, -1);
  ctx.restore();
}

// ═════════════════════════ ARRAY-STACK KIT (stack push and pop) ═════════════════════════
export const AS = { X: 620, Y: [1045, 901, 757, 613], W: 380 };
/** array used as a stack (memory view), slot 0 at the bottom. vals[i] = value or null (empty slot).
 *  o = { hi: index, ghost: index (old value left behind, dimmed), sc(i), flash: index (red outline) } */
export function arrayStack(vals, o = {}) {
  for (let i = 0; i < 4; i++) {
    const y = AS.Y[i], v = vals[i];
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 48px Inter'; ctx.fillStyle = C.cyan; ctx.fillText(String(i), AS.X + AS.W / 2 + 70, y); ctx.restore();
    if (v == null) {
      ctx.save(); rr(AS.X - AS.W / 2, y - 63, AS.W, 122, 24); ctx.setLineDash([24, 18]); ctx.lineWidth = 7; ctx.strokeStyle = o.flash === i ? C.red : C.cyan; ctx.globalAlpha = 0.65; ctx.stroke(); ctx.restore();
    } else if (o.ghost === i) {
      ctx.save(); ctx.globalAlpha = 0.5; stackItem(AS.X, y, v, { mem: true, w: AS.W }); ctx.restore();
    } else stackItem(AS.X, y, v, { mem: true, hi: o.hi === i, w: AS.W });
  }
}
/** the TOP marker left of the array; k = slot index, may be fractional or -1 (empty stack) */
export function topMark(k, sc = 1) {
  if (sc <= 0) return;
  const y = AS.Y[0] - k * 144;
  ctx.save(); ctx.translate(AS.X - AS.W / 2 - 24, y); ctx.scale(sc, sc); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-64, -56); ctx.lineTo(-64, -24); ctx.lineTo(-220, -24); ctx.lineTo(-220, 24); ctx.lineTo(-64, 24); ctx.lineTo(-64, 56); ctx.closePath();
  ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText('TOP', -137, 2);
  ctx.restore();
}
/** open book with a yellow bookmark ribbon at page position m (0 = left page edge, 1 = right page edge) */
export function openBook(x, y, s, m = 0.5) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = C.ink;
  rr(-430, -210, 860, 440, 36); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { rr(sd < 0 ? -400 : 0, -240, 400, 440, 20); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
    for (let i = 0; i < 6; i++) { rr((sd < 0 ? -350 : 50), -175 + i * 58, i % 3 === 2 ? 210 : 300, 18, 9); ctx.fillStyle = '#C9C2B5'; ctx.fill(); } }
  const bx = lerp(-200, 200, m);
  ctx.beginPath(); ctx.moveTo(bx - 34, -290); ctx.lineTo(bx + 34, -290); ctx.lineTo(bx + 34, 270); ctx.lineTo(bx, 232); ctx.lineTo(bx - 34, 270); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ═════════════════════════ BRACKET-CHECK KIT (balanced brackets with a stack) ═════════════════════════
/** one bracket character in a square tile. o = { hi, ok, bad, dim, sc, w } (memory view) */
export function bracketTile(x, y, ch, o = {}) {
  const sc = o.sc ?? 1; if (sc <= 0) return;
  const w = o.w || 156;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); if (o.dim) ctx.globalAlpha = 0.4;
  rr(-w / 2, -w / 2, w, w, w * 0.18); ctx.fillStyle = o.bad ? C.red : o.hi ? C.yellow : C.xnavy; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = o.ok ? C.leaf : o.bad ? C.white : C.cyan; ctx.stroke();
  ctx.font = `900 ${Math.round(w * 0.62)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.hi && !o.bad ? C.ink : C.white; ctx.fillText(ch, 0, -w * 0.03);
  ctx.restore();
}
/** a row of bracket tiles centred at 540. o = { hi: i, bad: i, ok: [i], dim: [i], gap, w } */
export function bracketRow(y, chars, o = {}) {
  const gap = o.gap || 184;
  chars.forEach((ch, i) => bracketTile(540 + (i - (chars.length - 1) / 2) * gap, y, ch, { hi: o.hi === i, bad: o.bad === i, ok: o.ok?.includes(i), dim: o.dim?.includes(i), w: o.w }));
}
export const BS = { X: 540, Y: [1040, 902, 764], W: 360 };
/** the bracket stack: open-top tube with items bottom-up. o = { hi: i, red: i } */
export function bracketStack(items, o = {}) {
  stackTube(BS.X, 660, 1116, 430);
  items.forEach((ch, i) => stackItem(BS.X, BS.Y[i], ch, { w: BS.W, mem: true, hi: o.hi === i, red: o.red === i, fs: 90 }));
}

// ═════════════════════════ QUEUE KIT (what is a queue) ═════════════════════════
export const Q = { Y: 760, X: [200, 370, 540, 710, 880], W: 150 };
/** horizontal queue tube: two cyan rails, BOTH ends open (join at the right/back, leave at the left/front) */
export function queueTube(y = Q.Y, x0 = 70, x1 = 1010, col = C.cyan) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y - 84); ctx.lineTo(x1, y - 84); ctx.moveTo(x0, y + 84); ctx.lineTo(x1, y + 84);
  ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
}
/** one queue item (memory view tile). o = { hi, red, w, fs, sc, mem } */
export function qTile(x, y, label, o = {}) { stackItem(x, y, label, { w: o.w || Q.W, fs: o.fs || 80, mem: o.mem ?? true, ...o }); }
/** flat chevron pointing left (dir -1) or right (1) */
export function qChevron(x, y, dir = -1, s = 1, col = C.yellow, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.globalAlpha = a; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(-10, -62); ctx.lineTo(-10, -26); ctx.lineTo(-62, -26); ctx.lineTo(-62, 26); ctx.lineTo(-10, 26); ctx.lineTo(-10, 62); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
}
/** a standing person (flat). origin = feet centre; ~300 px tall at s = 1. o = { badge, hi } */
export function qPerson(x, y, s, shirt = C.shirt, shade = C.shirtShade, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  rr(-40, -120, 36, 120, 14); ctx.fillStyle = C.pants; ctx.fill(); rr(4, -120, 36, 120, 14); ctx.fill();
  rr(-46, -10, 44, 18, 9); ctx.fillStyle = C.ink; ctx.fill(); rr(2, -10, 44, 18, 9); ctx.fill();
  rr(-56, -230, 112, 130, 40); ctx.fillStyle = o.hi ? C.yellow : shirt; ctx.fill();
  ctx.save(); rr(-56, -230, 112, 130, 40); ctx.clip(); ctx.fillStyle = o.hi ? '#E0B520' : shade; ctx.fillRect(18, -240, 60, 150); ctx.restore();
  circle(0, -282, 44, C.skin); circle(-14, -286, 6, C.ink); circle(14, -286, 6, C.ink);
  ctx.beginPath(); ctx.arc(0, -276, 18, 0.2, Math.PI - 0.2); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -296, 46, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 16; ctx.strokeStyle = C.hair; ctx.stroke();
  if (o.badge != null) { circle(0, -372, 34, o.hi ? C.yellow : C.white); ctx.beginPath(); ctx.arc(0, -372, 34, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(o.badge), 0, -370); }
  ctx.restore();
}
/** ticket booth (front view), origin = base centre, ~330 px tall at s = 1 */
export function ticketBooth(x, y, s = 1, label = 'TICKETS') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-170, -330, 340, 330, 24); ctx.fillStyle = C.sky; ctx.fill(); ctx.stroke();
  rr(-190, -370, 380, 70, 20); ctx.fillStyle = C.red; ctx.fill(); ctx.stroke();
  rr(-120, -250, 240, 130, 16); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  rr(-190, -118, 380, 26, 12); ctx.fillStyle = '#D9D2C3'; ctx.fill(); ctx.stroke();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(label, 0, -334);
  ctx.restore();
}
/** little ticket card */
export function ticketCard(x, y, s = 1, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = C.ink;
  rr(-60, -36, 120, 72, 12); ctx.fillStyle = C.yellow; ctx.fill(); ctx.stroke();
  ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText('TICKET', 0, 2); ctx.restore();
}
/** office printer, origin = base centre, ~200 px tall at s = 1. out = 0..1 sheet sliding out of the top */
export function printer(x, y, s = 1, out = 0, hi = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-80, -300 - 90 * out, 160, 150, 8); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  rr(-130, -190, 260, 190, 28); ctx.fillStyle = hi ? C.yellow : '#D9D2C3'; ctx.fill(); ctx.stroke();
  rr(-90, -150, 180, 40, 10); ctx.fillStyle = C.ink; ctx.fill(); circle(92, -168, 9, C.leaf);
  ctx.restore();
}

// ═════════════════════════ DEQUE KIT ═════════════════════════
/** side-view bus with a door at BOTH ends (flat). origin = base centre, 760 px wide, ~250 px tall at s = 1.
 *  o = { hiF, hiB } highlights the front (left) / back (right) door in yellow */
export function bus(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-380, -250, 760, 200, 38); ctx.fillStyle = C.sky; ctx.fill(); ctx.stroke();
  rr(-380, -110, 760, 60, 24); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  [-190, -60, 70, 200].forEach((wx) => { rr(wx - 50, -222, 100, 70, 14); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke(); });
  [[-330, o.hiF], [290, o.hiB]].forEach(([dx, hi]) => { rr(dx, -200, 54, 150, 10); ctx.fillStyle = hi ? C.yellow : '#7FB4CC'; ctx.fill(); ctx.stroke(); });
  [-250, 250].forEach((wx) => { circle(wx, -34, 46, C.ink); circle(wx, -34, 20, '#D9D2C3'); });
  ctx.restore();
}

// ═════════════════════════ STACK vs QUEUE RACE KIT ═════════════════════════
const STQ = { GAP: 96, QG: 80 };
const stqE = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
/** race stack of 5 items (1 at the bottom, 5 on top) in a cyan open-top tube. origin = centre of the bottom item.
 *  pops = pops done (the fraction is the pop in progress, top item first). o.goal = index (0-4) of the yellow target item,
 *  which stays visible, lifted out of the tube, once it has been popped. Item ~190 px wide, 96 px pitch at s = 1. */
export function stqStack(x, y, s, pops = 0, o = {}) {
  const G = STQ.GAP, goal = o.goal ?? 4;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  stackTube(0, -4 * G - 70, 56, 230);
  for (let j = 0; j < 5; j++) {
    const r = clamp(pops - (4 - j)), e = stqE(r), isG = j === goal;
    ctx.save(); ctx.globalAlpha = isG ? 1 : 1 - e;
    stackItem(0, -j * G - (o.lift ?? 150) * e, j + 1, { w: 190, sc: 0.74, fs: 64, mem: true, hi: isG || (r > 0 && r < 1) });
    ctx.restore();
  }
  ctx.restore();
}
/** race queue of 5 items (1 at the FRONT = left, 5 at the BACK = right) in a cyan tube open at both ends. origin = tube centre.
 *  q = dequeues done (fraction = the one in progress, front item first); the others slide up. o.goal = yellow target index.
 *  o.labels draws FRONT / BACK pills under the ends. */
export function stqQueue(x, y, s, q = 0, o = {}) {
  const g = STQ.QG, goal = o.goal ?? 4;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.beginPath();
  ctx.moveTo(-215, -62); ctx.lineTo(215, -62); ctx.moveTo(-215, 62); ctx.lineTo(215, 62); ctx.stroke(); ctx.restore();
  for (let j = 0; j < 5; j++) {
    let shift = 0; for (let m = 0; m < j; m++) shift += stqE(clamp(q - m));
    const r = clamp(q - j), e = stqE(r), isG = j === goal;
    ctx.save(); ctx.globalAlpha = isG ? 1 : 1 - e;
    stackItem((j - shift - 2) * g - 55 * e, 140 * e, j + 1, { w: 92, sc: 0.8, fs: 58, mem: true, hi: isG || (r > 0 && r < 1) });
    ctx.restore();
  }
  if (o.labels) { pill('FRONT', -2 * g, -128, 28, C.white, C.ink); pill('BACK', 2 * g, -128, 28, C.white, C.ink); }
  ctx.restore();
}
/** the whole race: STACK on the left, QUEUE on the right, SAME five items. o = { title, titleSize, titleBg, titleFg, titleSc,
 *  pops, q, goal, win: 'L'|'R', hiL, hiR } */
export function stqSplit(o = {}) {
  fillAll(C.bg);
  const win = o.win;
  for (const [px, hi] of [[30, win === 'L'], [555, win === 'R']]) { rr(px, 355, 495, 874, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hi ? 14 : 8; ctx.strokeStyle = hi ? C.yellow : C.ink; ctx.stroke(); }
  if (o.title) pill(o.title, 540, 285, o.titleSize || 56, o.titleBg || C.ink, o.titleFg || C.white, o.titleSc ?? 1);
  pill('STACK', 277, 410, 42, o.hiL ? C.yellow : C.white, C.ink);
  pill('QUEUE', 802, 410, 42, o.hiR ? C.yellow : C.white, C.ink);
  ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white;
  ctx.fillText('SAME 5 ITEMS', 277, 462); ctx.fillText('SAME 5 ITEMS', 802, 462);
  const pops = o.pops || 0, q = o.q || 0, goal = o.goal ?? 4;
  stqStack(277, 1072, 1, pops, { goal, lift: 105 });
  stqQueue(802, 850, 1, q, { goal, labels: true });
  const cnt = (x, n, done, lose) => { const bg = done ? (lose ? C.red : C.yellow) : n > 2 ? C.red : C.white, fg = done ? (lose ? C.white : C.ink) : n > 2 ? C.white : C.ink; pill(`STEPS: ${n}`, x, 1178, 44, bg, fg); };
  const sp = Math.floor(pops + 1e-6), sq = Math.floor(q + 1e-6);
  cnt(277, sp, sp >= goalPops('S', goal), win === 'R'); cnt(802, sq, sq >= goalPops('Q', goal), win === 'L');
}
/** steps needed to hand back item `goal` (0-based): a stack pops from the top, a queue dequeues from the front */
export const goalPops = (who, goal) => (who === 'S' ? 5 - goal : goal + 1);

// ═════════════════════════ HASH-TABLE KIT (what is a hash table) ═════════════════════════
/** 7-slot hash table drawn as an array in memory view. Slot i is centred at HT.X(i), HT.Y. */
export const HT = { X: (i) => 540 + (i - 3) * 142, Y: 900, S: 0.88 };
/** o = { vals: [..7, null = empty], hi: slot index (yellow), red: [slot indexes], dim: (i) => bool, sc: (i) => pop 0..1, y } */
export function hashTable(o = {}) {
  const y = o.y ?? HT.Y;
  for (let i = 0; i < 7; i++) {
    const v = o.vals ? o.vals[i] : null, hi = o.hi === i, sc = o.sc ? o.sc(i) : 1;
    ctx.save(); if (o.dim && o.dim(i)) ctx.globalAlpha = 0.35;
    box(HT.X(i), y, { s: HT.S, mode: hi ? 'light' : 'mem', val: v, fs: v != null && String(v).length > 2 ? 44 : undefined, hi, red: !!(o.red && o.red.includes(i)), idx: i, idxHi: hi, sc });
    ctx.restore();
  }
}

// ═════════════════════════ HASH FUNCTION KIT (what is a hash function) ═════════════════════════
/** flat envelope with a name on it, centred at x, y; 300x200 at s = 1 */
export function envelope(x, y, s, text, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
  rr(-150, -90, 300, 200, 18); ctx.fillStyle = '#C9B48E'; ctx.fill();
  rr(-150, -100, 300, 200, 18); ctx.fillStyle = '#F2DFB8'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-150, -100); ctx.lineTo(0, 0); ctx.lineTo(150, -100); ctx.stroke();
  ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(text, 0, 50);
  ctx.restore();
}
/** the mail sorter machine (white body, blue top band, dark letter slot), 520x190 at s = 1 */
export function sorter(x, y, s = 1, label = 'SORTER') {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  rr(-260, -85, 520, 190, 28); ctx.fillStyle = '#D9D2C3'; ctx.fill();
  rr(-260, -95, 520, 190, 28); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  rr(-260, -95, 520, 70, [28, 28, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill();
  rr(-260, -95, 520, 190, 28); ctx.stroke();
  rr(-150, -70, 300, 20, 10); ctx.fillStyle = C.ink; ctx.fill();
  ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(label, 0, 42);
  ctx.restore();
}
export const binX = (i, n = 4, cx = 540, gap = 230) => cx + (i - (n - 1) / 2) * gap;
/** a row of n open bins centred at y; the number under each. o = { hi: index (yellow), sc: (i) => pop 0..1 } */
export function bins(y, n = 4, o = {}) {
  for (let i = 0; i < n; i++) {
    const sc = o.sc ? o.sc(i) : 1; if (sc <= 0) continue;
    const hi = o.hi === i;
    ctx.save(); ctx.translate(binX(i, n), y); ctx.scale(sc, sc); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-95, -70); ctx.lineTo(95, -70); ctx.lineTo(80, 80); ctx.lineTo(-80, 80); ctx.closePath();
    ctx.fillStyle = hi ? C.yellow : '#C9B48E'; ctx.fill(); ctx.stroke();
    rr(-80, 40, 160, 40, [0, 0, 14, 14]); ctx.fillStyle = hi ? '#E0B520' : '#A8946C'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-80, 80); ctx.lineTo(80, 80); ctx.stroke();
    circle(0, 132, 40, hi ? C.yellow : C.ink); ctx.font = '900 48px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = hi ? C.ink : C.white; ctx.fillText(String(i), 0, 135);
    ctx.restore();
  }
}

// ═════════════════════════ HASH COLLISION KIT (hash collisions) ═════════════════════════
/** chaining layout: the 7-slot table sits high (y = CH.TY) and each slot's chain hangs below it */
export const CH = { TY: 560, Y0: 800, GAP: 120, S: 0.95 };
export const chainY = (j) => CH.Y0 + j * CH.GAP;
/** short vertical arrow from (x, y0) down to (x, y1), drawn to progress p (0..1) */
export function chainArrow(x, y0, y1, p = 1, col = C.cyan) {
  if (p <= 0) return;
  const y = lerp(y0, y1, p);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  line([[x, y0], [x, y - (p > 0.9 ? 18 : 0)]], C.ink, 20); line([[x, y0], [x, y - (p > 0.9 ? 18 : 0)]], col, 10);
  if (p > 0.9) { ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.lineTo(x - 22, y - 26); ctx.lineTo(x + 22, y - 26); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
  ctx.restore();
}
/** the chain under slot i: items = words, k = how many are shown (fractional = last one popping), hi = index lit yellow, red = [indexes] */
export function chainDown(i, items, o = {}) {
  const x = HT.X(i), k = o.k ?? items.length, col = o.col ?? C.cyan;
  for (let j = 0; j < items.length; j++) {
    const a = clamp(k - j); if (a <= 0) continue;
    const sc = o.s ?? CH.S, yy = (n) => (o.y0 ?? CH.Y0) + n * (o.gap ?? CH.GAP), y = yy(j);
    const yTop = j === 0 ? CH.TY + 150 : yy(j - 1) + 44 * sc;
    chainArrow(x, yTop, y - 46 * sc, a, o.hiLink === j ? C.yellow : col);
    wordChip(items[j], x, y, sc * eob(a), o.hi === j, !!(o.red && o.red.includes(j)));
  }
}

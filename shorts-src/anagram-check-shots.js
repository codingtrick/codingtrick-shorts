// ANAGRAM CHECK: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, line } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const LI = ['l', 'i', 's', 't', 'e', 'n'], SI = ['s', 'i', 'l', 'e', 'n', 't'];
const X = (i) => K.slotX(i, 6, 150);
const BS = 0.8;
const MAP = LI.map((c) => SI.indexOf(c)); // position in SILENT of each LISTEN letter
function row(letters, y, o = {}) {
  letters.forEach((v, i) => K.box(o.x ? o.x(i) : X(i), y, { val: v, s: o.s || BS, hi: o.hi?.(i), red: o.red?.(i), sc: o.sc ? o.sc(i) : 1, mode: o.mem && !o.hi?.(i) ? 'mem' : 'light' }));
}
// a match link from LISTEN letter i (top row) to its SILENT twin (bottom row), drawn to p
function link(i, p, y0, y1) {
  if (p <= 0) return;
  const xa = X(i), ya = y0 + 70, xb = X(MAP[i]), yb = y1 - 70, xe = lerp(xa, xb, p), ye = lerp(ya, yb, p);
  line([[xa, ya], [xe, ye]], C.ink, 22); line([[xa, ya], [xe, ye]], C.yellow, 11);
}
// ---- the hook drawing (frame 0 and the last shot share it) ----
const HY0 = 600, HY1 = 960;
function hookDraw(k) { // k = links drawn so far (fractional); 3.5 at frame 0
  paper();
  K.pill('word 1', 160, HY0 - 125, 34, C.ink, C.white);
  K.pill('word 2', 160, HY1 + 125, 34, C.ink, C.white);
  for (let i = 0; i < 6; i++) link(i, clamp(k - i), HY0, HY1);
  row(LI, HY0, { hi: (i) => k - i >= 1 });
  row(SI, HY1, { hi: (j) => k - MAP.indexOf(j) >= 1 });
  K.pill('SAME LETTERS, NEW WORD', 540, 345, 58, C.ink, C.yellow);
}
function bar(y, w, col, a, val) {
  if (a <= 0) return;
  ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  ctx.beginPath(); ctx.roundRect(110, y - 50, Math.max(24, w * a), 100, 24); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  ctx.font = '900 44px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.globalAlpha = clamp(a * 3); ctx.fillText(val, 110, y + 95);
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 0 · hook: listen / silent mid-match, claim on screen from frame 0
  {
    const st = cut(0), an = Wd('anagram', 0) - st, id = Wd('identical', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.05, note: 'frame 0: LISTEN over SILENT, 3.5 of 6 letter links drawn; the rest link up by "identical"',
      draw(lt) {
        hookDraw(3.5 + 2.5 * eio(seg(lt, an - 0.3, id + 0.3)));
        K.tick(950, 780, 0.55 * pop(lt, id + 0.3));
      } });
    cue(st + an - 0.3, 'slide', { dur: 0.8, gain: 0.3 }); cue(st + id + 0.3, 'pop');
  }
  // 1 · letter tiles shuffle
  {
    const st = cut(1), sh = Wd('shuffle', 1) - st, nw = Wd('new', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'student + word-game tiles LISTEN; tiles shuffle along arcs into SILENT; NEW WORD pill',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 960, s: 0.42, arm: K.ARM.point, mouth: lt > nw ? 'grin' : 'smile', eyes: 'n', brow: lt > nw ? 1 : 0.3 });
        const q = eio(seg(lt, sh, sh + 1.1));
        LI.forEach((c, i) => {
          const x = lerp(X(i), X(MAP[i]), q), y = 520 - Math.sin(q * Math.PI) * (110 + 50 * (i % 3));
          K.tile(x, y, 0.8 * pop(lt, 0.03 + i * 0.05), c, lt > nw, Math.sin(q * Math.PI) * (i % 2 ? 0.25 : -0.25));
        });
        if (lt < nw) K.pill('SHUFFLE', 540, 300, 50, C.ink, C.white, pop(lt, sh));
        K.pill('NEW WORD!', 540, 300, 58, C.ink, C.yellow, pop(lt, nw));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.03 + i * 0.05, 'tock', { gain: 0.25 }); cue(st + sh, 'slide', { dur: 1.0, gain: 0.35 }); cue(st + nw, 'sparkle', { dur: 0.5, gain: 0.35 });
  }
  // 2 · same letters, same number of times
  {
    const st = cut(2), le = Wd('letters', 2) - st, nu = Wd('number', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'both words; letters glow on "letters", x1 badges under every letter on "number"',
      draw(lt) {
        paper();
        row(LI, 540, { hi: () => lt > le });
        row(SI, 880, { hi: () => lt > le });
        for (let i = 0; i < 6; i++) {
          const a = pop(lt, nu + i * 0.06);
          K.pill('x1', X(i), 660, 34, C.ink, C.yellow, a); K.pill('x1', X(i), 1000, 34, C.ink, C.yellow, a);
        }
        K.pill('SAME LETTERS', 540, 330, 56, C.ink, C.white, pop(lt, le));
        K.pill('SAME COUNT', 540, 1130, 56, C.ink, C.yellow, pop(lt, nu));
      } });
    cue(st, 'whoosh'); cue(st + le, 'pop'); cue(st + nu, 'pop');
  }
  // 3 · length check: listen vs list → stop
  {
    const st = cut(3), ln = Wd('lengths', 3) - st, sp = Wd('stop', 3) - st;
    const X4 = (i) => K.slotX(i, 4, 150, 390);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.05, note: 'listen (6) vs list (4): length pills on "lengths", red X + STOP on "stop"',
      draw(lt) {
        paper();
        K.pill('QUICK CHECK', 540, 330, 54, C.ink, C.white, pop(lt, 0.05));
        row(LI, 560, { s: 0.7, x: (i) => K.slotX(i, 6, 130, 470) });
        row(['l', 'i', 's', 't'], 820, { s: 0.7, x: (i) => K.slotX(i, 4, 130, 340), red: () => lt > sp });
        K.pill('6', 970, 560, 56, C.ink, C.yellow, pop(lt, ln));
        K.pill('4', 970, 820, 56, C.red, C.white, pop(lt, ln + 0.15));
        if (lt > sp) K.redX(500, 690, lerp(0.9, 0.55, eo(seg(lt, sp, sp + 0.2))), 0.9);
        K.pill('STOP: NOT ANAGRAMS', 540, 1060, 54, C.red, C.white, pop(lt, sp + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + ln, 'pop'); cue(st + ln + 0.15, 'pop'); cue(st + sp, 'slam', { gain: 0.6 });
  }
  // 4 · both six → keep going
  {
    const st = cut(4), sx = Wd('six', 4) - st, go = Wd('going', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.05, note: 'listen and silent, 6 = 6 with tick, KEEP GOING arrow',
      draw(lt) {
        paper();
        row(LI, 520, { s: 0.7, x: (i) => K.slotX(i, 6, 130, 470) }); row(SI, 780, { s: 0.7, x: (i) => K.slotX(i, 6, 130, 470) });
        K.pill('6', 970, 520, 56, C.ink, C.yellow, pop(lt, sx)); K.pill('6', 970, 780, 56, C.ink, C.yellow, pop(lt, sx + 0.1));
        K.pill('6 = 6', 450, 1000, 70, C.ink, C.yellow, pop(lt, sx + 0.3));
        K.tick(720, 1000, 0.5 * pop(lt, sx + 0.5));
        if (lt > go - 0.15) { K.arrow(540, 330, 460 * eo(seg(lt, go - 0.15, go + 0.35)), 0, 1, C.yellow); }
      } });
    cue(st, 'whoosh'); cue(st + sx, 'pop'); cue(st + sx + 0.5, 'pop'); cue(st + go - 0.15, 'zip', { gain: 0.4 });
  }
  // 5 · frequency table: walk listen, +1 each
  const TY = 1030, WY = 650;
  {
    const st = cut(5), fr = Wd('frequency', 5) - st, ls = Wd('listen', 5) - st, end = Le(5) - st;
    const step = (end - ls) / 6;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.04, note: 'memory view: table l i s t e n pops on "frequency"; pointer walks listen, each count 0 -> 1 (+1)',
      draw(lt) {
        K.memory(lt);
        K.pill('FREQUENCY TABLE', 540, 300, 54, C.cyan, C.navy, pop(lt, fr));
        const k = lt < ls ? -1 : Math.min(5, Math.floor((lt - ls) / step));
        row(LI, WY, { mem: true, hi: (i) => i === k, sc: () => pop(lt, 0.05) });
        if (k >= 0) K.ptr(X(k), WY - 190, 'READ', 0.8);
        const cnt = LI.map((c, i) => (i <= k ? 1 : 0));
        K.freqTable(540, TY, LI, cnt, { pop: (i) => pop(lt, fr + i * 0.05), hi: (i) => i === k, delta: k >= 0 ? [k, '+1', seg(lt - ls - k * step, 0, step)] : null });
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop');
    for (let i = 0; i < 6; i++) cue(st + ls + i * step, 'tock', { gain: 0.4 });
  }
  // 6 · walk silent, -1 each
  {
    const st = cut(6), si = Wd('silent', 6) - st, end = Le(6) - st;
    const step = (end - si) / 6;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.04, note: 'memory view: pointer walks silent, matching count 1 -> 0 (-1)',
      draw(lt) {
        K.memory(lt);
        K.pill('SUBTRACT ONE', 540, 300, 54, C.cyan, C.navy, pop(lt, si));
        const k = lt < si ? -1 : Math.min(5, Math.floor((lt - si) / step));
        row(SI, WY, { mem: true, hi: (i) => i === k });
        if (k >= 0) K.ptr(X(k), WY - 190, 'READ', 0.8);
        const cnt = LI.map((c) => (SI.indexOf(c) <= k ? 0 : 1)), slot = k >= 0 ? LI.indexOf(SI[k]) : -1;
        K.freqTable(540, TY, LI, cnt, { hi: (i) => i === slot, delta: k >= 0 ? [slot, '-1', seg(lt - si - k * step, 0, step)] : null });
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + si + i * step, 'tock', { gain: 0.4 });
  }
  // 7 · all zero → anagrams
  {
    const st = cut(7), ze = Wd('zero', 7) - st, an = Wd('anagrams', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.06, note: 'all six counts 0 light yellow on "zero", big tick + ANAGRAMS! on the word',
      draw(lt) {
        K.memory(lt);
        K.freqTable(540, TY, LI, [0, 0, 0, 0, 0, 0], { hi: (i) => lt > ze + i * 0.06 });
        K.pill('ALL ZERO', 540, 760, 66, C.cyan, C.navy, pop(lt, ze));
        K.tick(540, 530, 1.1 * pop(lt, an));
        K.pill('ANAGRAMS!', 540, 300, 64, C.yellow, C.ink, pop(lt, an));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + ze + i * 0.06, 'pop', { gain: 0.25 }); cue(st + an, 'sparkle', { dur: 0.6, gain: 0.4 });
  }
  // 8 · surprise: sorting also works
  const SORTED = ['e', 'i', 'l', 'n', 's', 't'];
  {
    const st = cut(8), so = Wd('sorting', 8) - st, wk = Wd('works', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 700], zoom: 0.05, note: 'student surprised; both words slide into sorted order e i l n s t; ticks on "works"',
      draw(lt) {
        paper();
        const q = eio(seg(lt, so, so + 1.0));
        [[LI, 470], [SI, 680]].forEach(([w, y]) => w.forEach((c, i) => {
          const x = lerp(X(i), X(SORTED.indexOf(c)), q), yy = y - Math.sin(q * Math.PI) * 60 * (i % 2 ? 1 : -1);
          K.box(x, yy, { val: c, s: 0.7, hi: lt > wk });
        }));
        K.pill('SORT BOTH', 540, 300, 54, C.ink, C.white, pop(lt, so));
        K.tick(1005, 470, 0.38 * pop(lt, wk)); K.tick(1005, 680, 0.38 * pop(lt, wk + 0.1));
        K.man({ x: 540, y: 1000, s: 0.4, eyes: 'wide', mouth: 'o', brow: 1, arm: K.ARM.down });
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'boing', { gain: 0.4 }); cue(st + so, 'slide', { dur: 1.0, gain: 0.35 }); cue(st + wk, 'pop');
  }
  // 9 · sort O(n log n) vs count O(n)
  {
    const st = cut(9), so = Wd('sort', 9) - st, co = Wd('counting', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.04, note: 'two bars for 1,000 letters: SORT about 10,000 steps (red), COUNT 1,000 (yellow)',
      draw(lt) {
        paper();
        K.pill('FOR 1,000 LETTERS', 540, 320, 46, C.ink, C.white, pop(lt, 0.05));
        K.pill('SORT: O(n log n)', 330, 470, 46, C.red, C.white, pop(lt, so));
        bar(580, 860, C.red, eo(seg(lt, so, so + 0.9)), '~10,000 steps');
        K.pill('COUNT: O(n)', 270, 790, 46, C.ink, C.yellow, pop(lt, co));
        bar(900, 86, C.yellow, eo(seg(lt, co, co + 0.4)), '1,000 steps');
        K.tick(400, 900, 0.45 * pop(lt, co + 0.5));
      } });
    cue(st, 'whoosh'); cue(st + so, 'slide', { dur: 0.9, gain: 0.35 }); cue(st + co, 'pop'); cue(st + co + 0.5, 'pop');
  }
  // 10 · counting touches each letter once
  {
    const st = cut(10), to = Wd('touches', 10) - st, end = Le(10) - st, step = (end - to) / 6, on = Wd('once', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.05, note: 'pointer sweeps listen once, a small tick under each letter; EACH LETTER ONCE',
      draw(lt) {
        paper();
        const k = lt < to ? -1 : Math.min(5, Math.floor((lt - to) / step));
        row(LI, 640, { hi: (i) => i === k });
        for (let i = 0; i <= k; i++) K.tick(X(i), 790, 0.32);
        if (k >= 0) K.ptr(X(k), 640 - 190, 'READ', 0.8);
        K.pill('EACH LETTER ONCE', 540, 300, 54, C.ink, C.yellow, pop(lt, Math.min(on, to)));
        K.pill('n letters = n steps', 540, 980, 46, C.ink, C.white, pop(lt, on));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + to + i * step, 'tock', { gain: 0.35 });
  }
  // 11 · 26 slots → O(1) space
  {
    const st = cut(11), lo = Wd('lowercase', 11) - st, tw = Wd('twenty', 11) - st, o1 = Wd('one', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.04, note: 'memory view: 26 slots a..z pop in on "twenty-six"; O(1) EXTRA SPACE on "one"',
      draw(lt) {
        K.memory(lt);
        K.pill('LOWERCASE a-z', 540, 300, 54, C.cyan, C.navy, pop(lt, lo));
        K.slots26(540, 560, 72, { lit: (i) => pop(lt, lo + 0.2 + i * 0.04), hi: (i) => lt > o1 && [4, 8, 11, 13, 18, 19].includes(i) });
        K.pill('26 SLOTS', 540, 820, 60, C.ink, C.white, pop(lt, tw));
        K.pill('O(1) EXTRA SPACE', 540, 1020, 60, C.yellow, C.ink, pop(lt, o1));
      } });
    cue(st, 'whoosh'); cue(st + lo, 'pop'); cue(st + lo + 0.2, 'sparkle', { dur: 1.0, gain: 0.3 }); cue(st + tw, 'pop'); cue(st + o1, 'pop');
  }
  // 12 · recap (follow pill shows during this line in y 1120-1235: keep that band clear)
  {
    const st = cut(12), wds = ['length', 'up', 'down', 'zeros'].map((w) => Wd(w, 12) - st);
    const labels = ['SAME LENGTH', 'COUNT UP +1', 'COUNT DOWN -1', 'ALL ZEROS'];
    add({ id: 'S13', at: st, cam: [540, 700], zoom: 0.03, note: 'four step cards pop on their words; band y 1120-1235 kept clear for the follow pill',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 54, C.ink, C.white, pop(lt, 0.05));
        labels.forEach((lb, i) => K.stepCard(540, 460 + i * 185, 820, i + 1, lb, i === 3 && lt > wds[3], pop(lt, wds[i] - 0.1)));
      } });
    cue(st, 'whoosh'); wds.forEach((w) => cue(st + w - 0.1, 'pop'));
  }
  // 13 · loop: the opening drawing exactly (same cam, zoom 0, same claim, frozen at the frame-0 state)
  {
    const st = cut(13);
    add({ id: 'S14', at: st, cam: [540, 780], zoom: 0, note: 'loop shot: redraws frame 0 (LISTEN/SILENT, 3.5 links, claim pill)',
      draw() { hookDraw(3.5); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// PALINDROME CHECK: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const RC = ['r', 'a', 'c', 'e', 'c', 'a', 'r'];
const X = (i) => K.slotX(i, 7, 140);
const RY = 800, PY = 590, BS = 0.8;
// k-th (0-based) word in a line starting with prefix
const Wn = (w, line, k) => { const n = w.toLowerCase(); const hits = T.words.filter((q) => q.line === line && q.w.toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(n)); if (!hits[k]) throw new Error(`word ${w}#${k} not in line ${line}`); return hits[k].s; };
// racecar row. o.hi(i), o.red(i), o.done(i) → small tick under matched cells
function row(o = {}, y = RY, letters = RC, xf = X, s = BS) {
  letters.forEach((v, i) => {
    K.box(xf(i), y, { val: v, s, hi: o.hi?.(i), red: o.red?.(i), sc: o.sc ? o.sc(i) : 1, idx: o.idx ? i : null, idxA: o.idxA?.(i) });
    const d = o.done?.(i) || 0; if (d > 0) K.tick(xf(i), y + 105, 0.32 * d);
  });
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 0 · hook
  {
    const st = cut(0), pa = Wd('palindrome', 0) - st, ch = Wd('check', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'puzzled student, PALINDROME? then HOW TO CHECK',
      draw(lt) {
        paper();
        const hit = lt > pa;
        K.man({ x: 540, y: 1260, s: 1.3, mouth: hit ? 'o' : 'flat', brow: hit ? 1 : 0.5, eyes: hit ? 'wide' : 'n', look: 0.5 });
        K.qmark(880, 720, pop(lt, 0.15));
        K.pill('PALINDROME?', 540, 380, 100, C.ink, C.yellow, pop(lt, pa));
        K.pill('HOW TO CHECK?', 540, 540, 60, C.ink, C.white, pop(lt, ch));
      } });
    cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + pa, 'boing', { gain: 0.5 }); cue(st + ch, 'pop');
  }
  // 1 · mirror: same forwards and backwards
  {
    const st = cut(1), mi = Wd('mirror', 1) - st, fw = Wd('forwards', 1) - st, bw = Wd('backwards', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'hand mirror; FORWARDS row with arrow right, mirrored BACKWARDS row with arrow left',
      draw(lt) {
        paper();
        K.mirror(540, 400, 0.75 * pop(lt, 0.05), -0.12);
        const f = pop(lt, Math.min(fw - 0.2, Wd('palindrome', 1) - st)), b = eio(seg(lt, bw - 0.1, bw + 0.45));
        if (f > 0) { row({ sc: () => f }, 720); if (lt > fw) K.arrow(X(0) - 20, 855, 860 * eo(seg(lt, fw, fw + 0.6)), 0, 1, C.yellow); K.pill('FORWARDS', 230, 610, 40, C.ink, C.white, f); }
        if (b > 0) {
          ctx.save(); ctx.translate(540, 1010); ctx.scale(1, lerp(-1, 1, b)); ctx.translate(-540, -1010);
          row({ hi: () => b >= 1 }, 1010, [...RC].reverse()); ctx.restore();
          if (b >= 1) K.arrow(X(6) + 20, 1135, 860 * eo(seg(lt, bw + 0.45, bw + 1.0)), Math.PI, 1, C.yellow);
          K.pill('BACKWARDS', 850, 610, 40, C.ink, C.yellow, b);
        }
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + fw, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + bw, 'sparkle', { dur: 0.5, gain: 0.35 });
  }
  // 2 · level and noon
  {
    const st = cut(2), lv = Wd('level', 2) - st, nn = Wd('noon', 2) - st, sm = Wd('same', 2) - st;
    const X5 = (i) => K.slotX(i, 5, 140, 480), X4 = (i) => K.slotX(i, 4, 140, 480);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'LEVEL row and NOON row pop in, ticks on "same"',
      draw(lt) {
        paper();
        row({ sc: (i) => pop(lt, 0.05 + i * 0.06), hi: () => lt > sm }, 560, ['l', 'e', 'v', 'e', 'l'], X5);
        row({ sc: (i) => pop(lt, nn - 0.1 + i * 0.06), hi: () => lt > sm }, 900, ['n', 'o', 'o', 'n'], X4);
        K.tick(910, 560, 0.7 * pop(lt, sm));
        K.tick(910, 900, 0.7 * pop(lt, sm + 0.12));
      } });
    cue(st, 'whoosh'); cue(st + lv, 'pop'); cue(st + nn, 'pop'); cue(st + sm, 'pop'); cue(st + sm + 0.12, 'pop');
  }
  // 3 · racecar, seven letters
  {
    const st = cut(3), rc = Wd('racecar', 3) - st, sv = Wd('seven', 3) - st, rw = Wd('row', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.04, note: 'racecar boxes pop in on "racecar", indexes 0..6 on "seven"',
      draw(lt) {
        paper();
        K.arrayFrame(RY, 7, 140, 'word', pop(lt, rw - 0.1), 540);
        row({ sc: (i) => pop(lt, 0.05 + i * 0.07), idx: true, idxA: (i) => pop(lt, sv + i * 0.07) });
        K.pill('7 LETTERS', 540, 1100, 66, C.ink, C.yellow, pop(lt, sv));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 7; i++) cue(st + 0.05 + i * 0.07, 'tock', { gain: 0.3 }); cue(st + sv, 'pop');
  }
  // 4 · pointer on first and last
  {
    const st = cut(4), pt = Wd('pointer', 4) - st, fi = Wd('first', 4) - st, la = Wd('last', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.04, note: 'L drops onto index 0 on "first", R onto 6 on "last"',
      draw(lt) {
        paper();
        row({ hi: (i) => (i === 0 && lt > fi) || (i === 6 && lt > la), idx: true });
        K.ptr(X(0), lerp(380, PY, eob(seg(lt, fi, fi + 0.3))), 'L', pop(lt, fi));
        K.ptr(X(6), lerp(380, PY, eob(seg(lt, la, la + 0.3))), 'R', pop(lt, la));
        K.pill('TWO POINTERS', 540, 340, 60, C.ink, C.white, pop(lt, pt));
      } });
    cue(st, 'whoosh'); cue(st + pt, 'pop'); cue(st + fi, 'thud', { gain: 0.4 }); cue(st + la, 'thud', { gain: 0.4 });
  }
  // 5 · compare r and r, match, step inward
  {
    const st = cut(5), cp = Wd('compare', 5) - st, mt = Wd('match', 5) - st, sp = Wd('step', 5) - st, inw = Wd('inward', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.04, note: 'r,r light up on "compare", "=" link on "match", pointers to 1 and 5 on "step"',
      draw(lt) {
        paper();
        const q = eio(seg(lt, sp, inw + 0.2)), on = lt > cp && q < 0.5;
        row({ hi: (i) => (i === 0 || i === 6) && on || (i === 1 || i === 5) && q >= 0.5, done: (i) => (i === 0 || i === 6) ? (q >= 0.5 ? 1 : 0) : 0 });
        if (q < 0.5) K.matchLink(X(0), X(6), RY + 90, seg(lt, mt - 0.25, mt + 0.15), C.yellow, 150);
        K.ptr(lerp(X(0), X(1), q), PY, 'L', 1);
        K.ptr(lerp(X(6), X(5), q), PY, 'R', 1);
        K.pill('COMPARE', 540, 340, 60, C.ink, C.white, pop(lt, cp));
        K.pill('MATCH!', 540, 1140, 66, C.ink, C.yellow, pop(lt, mt));
      } });
    cue(st, 'whoosh'); cue(st + cp, 'pop'); cue(st + mt + 0.1, 'pop'); cue(st + sp, 'slide', { dur: 0.5, gain: 0.35 });
  }
  // 6 · a=a, c=c
  {
    const st = cut(6), m1 = Wn('match', 6, 0) - st, c0 = Wn('c', 6, 0) - st, m2 = Wn('match', 6, 1) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.04, note: 'a,a match, pointers step to 2,4, c,c match',
      draw(lt) {
        paper();
        const q = eio(seg(lt, m1 + 0.2, c0)), stage2 = q >= 0.5;
        row({ hi: (i) => (!stage2 && (i === 1 || i === 5)) || (stage2 && (i === 2 || i === 4)), done: (i) => (i === 0 || i === 6) || (stage2 && (i === 1 || i === 5)) ? 1 : 0 });
        if (!stage2) K.matchLink(X(1), X(5), RY + 90, seg(lt, m1 - 0.25, m1 + 0.1), C.yellow, 150);
        else K.matchLink(X(2), X(4), RY + 90, seg(lt, m2 - 0.25, m2 + 0.1), C.yellow, 150);
        K.ptr(lerp(X(1), X(2), q), PY, 'L', 1);
        K.ptr(lerp(X(5), X(4), q), PY, 'R', 1);
        K.pill(stage2 ? 'C = C' : 'A = A', 540, 340, 70, C.ink, C.yellow, stage2 ? pop(lt, m2) : pop(lt, m1));
      } });
    cue(st, 'whoosh'); cue(st + m1, 'pop'); cue(st + m1 + 0.2, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + m2, 'pop');
  }
  // 7 · pointers meet at e
  {
    const st = cut(7), mt = Wd('meet', 7) - st, md = Wd('middle', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.05, note: 'L and R slide together over e, e lights on "middle"',
      draw(lt) {
        paper();
        const q = eio(seg(lt, 0.1, mt + 0.2));
        row({ hi: (i) => i === 3 && lt > md, done: (i) => i !== 3 ? 1 : 0, sc: (i) => i === 3 ? 1 + 0.1 * Math.sin(seg(lt, md, md + 0.4) * Math.PI) : 1 });
        K.ptr(lerp(X(2), X(3) - 50, q), PY, 'L', 1);
        K.ptr(lerp(X(4), X(3) + 50, q), PY, 'R', 1);
        K.pill('THEY MEET', 540, 340, 60, C.ink, C.white, pop(lt, mt));
        K.pill('MIDDLE', 540, 1100, 66, C.ink, C.yellow, pop(lt, md));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + mt, 'pop'); cue(st + md, 'pop');
  }
  // 8 · every pair matched → palindrome
  {
    const st = cut(8), ev = Wd('every', 8) - st, pl = Wd('palindrome', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.06, note: 'three match links fan in, big tick + PALINDROME on the word',
      draw(lt) {
        paper();
        row({ hi: () => lt > pl }, 700);
        K.matchLink(X(0), X(6), 790, seg(lt, ev, ev + 0.35), C.yellow, 230);
        K.matchLink(X(1), X(5), 790, seg(lt, ev + 0.2, ev + 0.55), C.yellow, 160);
        K.matchLink(X(2), X(4), 790, seg(lt, ev + 0.4, ev + 0.75), C.yellow, 90);
        K.pill('PALINDROME', 540, 380, 90, C.ink, C.yellow, pop(lt, pl));
        if (lt > pl) K.tick(540, 1130, 0.8 * pop(lt, pl + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + ev, 'pop', { gain: 0.4 }); cue(st + ev + 0.2, 'pop', { gain: 0.4 }); cue(st + ev + 0.4, 'pop', { gain: 0.4 }); cue(st + pl, 'sparkle', { dur: 0.6, gain: 0.4 });
  }
  const RK = ['r', 'o', 'c', 'k', 'e', 't'], X6 = (i) => K.slotX(i, 6, 150);
  // 9 · rocket: r vs t different
  {
    const st = cut(9), rk = Wd('rocket', 9) - st, df = Wd('different', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.04, note: 'rocket row, L on r and R on t, red mismatch on "different"',
      draw(lt) {
        paper();
        row({ sc: (i) => pop(lt, 0.05 + i * 0.06), red: (i) => (i === 0 || i === 5) && lt > df }, RY, RK, X6, 0.85);
        K.ptr(X6(0), PY, 'L', pop(lt, 0.4));
        K.ptr(X6(5), PY, 'R', pop(lt, 0.5));
        if (lt > df - 0.25) K.matchLink(X6(0), X6(5), RY + 90, seg(lt, df - 0.25, df + 0.1), C.red, 150, '≠');
        K.pill('ROCKET', 540, 340, 70, C.ink, C.white, pop(lt, 0.05));
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + df + 0.1, 'slam', { gain: 0.45 });
  }
  // 10 · stop right away, not a palindrome
  {
    const st = cut(10), sp = Wd('stop', 10) - st, nt = Wd('not', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.05, note: 'STOP pill on "stop", red X + NOT A PALINDROME on "not"',
      draw(lt) {
        paper();
        row({ red: (i) => i === 0 || i === 5 }, RY, RK, X6, 0.85);
        K.matchLink(X6(0), X6(5), RY + 90, 1, C.red, 150, '≠');
        K.pill('STOP', 540, 360, 100, C.red, C.white, pop(lt, sp));
        if (lt > nt) K.redX(540, RY, lerp(1.6, 0.8, eo(seg(lt, nt, nt + 0.2))), 0.9);
        K.pill('NOT A PALINDROME', 540, 1130, 56, C.red, C.white, pop(lt, nt));
      } });
    cue(st, 'whoosh'); cue(st + sp, 'thud', { gain: 0.5 }); cue(st + nt + 0.05, 'slam', { gain: 0.45 });
  }
  // 11 · common mistake: capital R vs small r
  {
    const st = cut(11), mk = Wd('mistake', 11) - st, cap = Wd('capital', 11) - st, sm = Wd('small', 11) - st, df = Wd('different', 11) - st, cd = Wd('code', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.05, note: 'big R box and r box, red ≠ between them on "different", IN CODE pill',
      draw(lt) {
        paper();
        K.pill('MISTAKE', 540, 350, 84, C.red, C.white, pop(lt, 0.05));
        K.box(300, 780, { val: 'R', s: 1.4, sc: pop(lt, cap), red: lt > df });
        K.box(780, 780, { val: 'r', s: 1.4, sc: pop(lt, sm), red: lt > df });
        if (lt > df) bigText('≠', 540, 790, 190, C.red, 0, pop(lt, df));
        K.pill('IN CODE', 540, 1120, 58, C.ink, C.white, pop(lt, cd));
      } });
    cue(st, 'whoosh'); cue(st + mk, 'alarm', { dur: 0.4, gain: 0.35 }); cue(st + cap, 'pop'); cue(st + sm, 'pop'); cue(st + df + 0.05, 'slam', { gain: 0.45 });
  }
  // 12 · lowercase first
  {
    const st = cut(12), lw = Wd('lowercase', 12) - st, fs = Wd('fails', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.04, note: 'Racecar row, R flips to r on "lowercase", red FAILS warning on "fails"',
      draw(lt) {
        paper();
        const f = eio(seg(lt, lw, lw + 0.4)), lowered = f >= 0.5;
        const letters = [lowered ? 'r' : 'R', ...RC.slice(1)];
        letters.forEach((v, i) => K.box(X(i), RY, { val: v, s: BS, sc: i === 0 ? Math.max(0.02, Math.abs(1 - 2 * f)) * 1 : 1, hi: i === 0 && lowered, red: i === 0 && !lowered }));
        K.pill('LOWERCASE FIRST', 540, 360, 62, C.ink, C.yellow, pop(lt, lw));
        K.pill('SKIP IT = CHECK FAILS', 540, 1120, 48, C.red, C.white, pop(lt, fs));
      } });
    cue(st, 'whoosh'); cue(st + lw, 'sparkle', { dur: 0.4, gain: 0.35 }); cue(st + fs, 'thud', { gain: 0.4 });
  }
  // 13 · halfway, n over two, three checks
  {
    const st = cut(13), hw = Wd('halfway', 13) - st, ck = Wd('checks', 13) - st, th = Wd('three', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.05, note: 'left half bracket on "halfway", n/2 on "checks", 3 links + 3 CHECKS on "three"',
      draw(lt) {
        paper();
        const hb = pop(lt, hw);
        if (hb > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, hb); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(X(0) - 60, 670); ctx.lineTo(X(0) - 60, 640); ctx.lineTo(X(3), 640); ctx.lineTo(X(3), 670); ctx.stroke(); ctx.restore();
          K.pill('HALFWAY', (X(0) + X(3)) / 2 - 30, 560, 46, C.ink, C.yellow, hb); }
        row({ hi: (i) => i < 3 && lt > hw && lt < th });
        if (lt > ck) bigText('n / 2', 540, 380, 120, C.ink, 0, pop(lt, ck));
        for (let k = 0; k < 3; k++) K.matchLink(X(k), X(6 - k), RY + 90, seg(lt, th - 0.3 + k * 0.15, th + k * 0.15), C.yellow, 170 - k * 50);
        K.pill('3 CHECKS', 540, 1185, 60, C.ink, C.yellow, pop(lt, th + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + hw, 'pop'); cue(st + ck, 'pop'); for (let k = 0; k < 3; k++) cue(st + th + k * 0.15, 'tock', { gain: 0.35 }); cue(st + th + 0.3, 'pop');
  }
  // 14 · O(n) time, O(1) space
  {
    const st = cut(14), tm = Wd('time', 14) - st, n = T.words.find((w) => w.line === 14 && w.w.replace(/[^a-z]/gi, '') === 'n').s - st, on = Wd('one', 14) - st, sp = Wd('space', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.05, note: 'TIME: O(n) big on "n"; SPACE: O(1) on "one" with the two pointer markers',
      draw(lt) {
        paper();
        K.pill('TIME', 540, 360, 56, C.ink, C.white, pop(lt, 0.05));
        if (lt > n) bigText('O(n)', 540, 540, 170, C.yellow, 0, pop(lt, n, 0.3));
        K.pill('EXTRA SPACE', 540, 760, 56, C.ink, C.white, pop(lt, on - 0.1));
        if (lt > on) bigText('O(1)', 540, 930, 150, C.yellow, 0, pop(lt, on, 0.3));
        K.ptr(250, 900, 'L', pop(lt, sp)); K.ptr(830, 900, 'R', pop(lt, sp + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + n, 'slam', { gain: 0.45 }); cue(st + on, 'slam', { gain: 0.45 }); cue(st + sp, 'pop');
  }
  // 15 · recap
  {
    const st = cut(15), tp = Wd('two', 15) - st, cp = Wd('compare', 15) - st, sp = Wd('step', 15) - st, mm = Wd('stop', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], zoom: 0.05, note: 'recap: four step pills on their words',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 360, 66, C.ink, C.white, pop(lt, 0.05));
        K.pill('1  TWO POINTERS', 540, 540, 56, C.ink, lt < cp ? C.yellow : C.white, pop(lt, tp));
        K.pill('2  COMPARE', 540, 700, 56, C.ink, lt > cp && lt < sp ? C.yellow : C.white, pop(lt, cp));
        K.pill('3  STEP INWARD', 540, 860, 56, C.ink, lt > sp && lt < mm ? C.yellow : C.white, pop(lt, sp));
        K.pill('4  STOP ON MISMATCH', 540, 1020, 56, C.red, C.white, pop(lt, mm));
      } });
    cue(st, 'whoosh'); cue(st + tp, 'pop'); cue(st + cp, 'pop'); cue(st + sp, 'pop'); cue(st + mm, 'pop');
  }
  // 16 · loop back
  {
    const st = cut(16), pa = Wd('palindrome', 16) - st, mt = Wd('matches', 16) - st;
    add({ id: 'S17', at: st, cam: [540, 760], note: 'student waves, PALINDROME?, racecar row, MATCHES ITS MIRROR, @codingtrickes',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1180, s: 0.95, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0, 0.35))), mouth: 'smirk', smirk: true, brow: 0.6 });
        K.pill('PALINDROME?', 540, 335, 64, C.ink, C.white, pop(lt, pa));
        RC.forEach((v, i) => K.box(K.slotX(i, 7, 110), 490, { val: v, s: 0.62, sc: pop(lt, mt + i * 0.05), hi: lt > mt + 0.4 }));
        if (lt > mt) bigText('MATCHES ITS MIRROR', 540, 640, 70, C.yellow, 0, pop(lt, mt));
        K.pill('@codingtrickes', 540, 1130, 60, C.ink, C.yellow, pop(lt, mt));
      } });
    cue(st, 'whoosh'); cue(st + pa, 'pop'); cue(st + mt, 'boing', { gain: 0.5 });
  }
  return { shots: S, cues: CUES };
}

// BEST, AVERAGE AND WORST CASE: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr, line, circle } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const V = K.MARKS; // 85 92 78 64 90, the chapter's array

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const row = (y, o = {}) => V.forEach((v, i) => K.box(K.slotX(i), y, { val: v, idx: i, hi: o.hi?.(i), red: o.red?.(i), sc: o.sc ? o.sc(i) : 1 }));

  // 1 · hook
  {
    const st = cut(0), b = Wd('best', 0) - st, a = Wd('average', 0) - st, w = Wd('worst', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'puzzled student, BEST / AVERAGE / WORST pills on the words',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1260, s: 1.35, mouth: lt > w ? 'o' : 'flat', eyes: lt > w ? 'wide' : 'n', brow: lt > w ? 1 : 0.4, look: 0.5 });
        K.qmark(850, 640, pop(lt, 0.15));
        K.pill('BEST?', 260, 420, 64, C.ink, C.yellow, pop(lt, b));
        K.pill('AVERAGE?', 540, 540, 64, C.ink, C.white, pop(lt, a));
        K.pill('WORST?', 820, 420, 64, C.red, C.white, pop(lt, w));
      } });
    cue(st + b, 'pop'); cue(st + a, 'pop'); cue(st + w, 'boing', { gain: 0.5 });
  }
  // 2 · keys in five drawers
  {
    const st = cut(1), k = Wd('keys', 1) - st, d = Wd('five', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], note: 'chest of five drawers, keys on "keys", 5 DRAWERS on "five"',
      draw(lt) {
        paper();
        K.chest(540, 725, 0.8 * (0.9 + 0.1 * pop(lt, 0)), {});
        K.keys(830, 350, 1.5 * pop(lt, k), -0.2);
        K.qmark(240, 380, 0.9 * pop(lt, k + 0.15));
        K.pill('5 DRAWERS', 540, 1140, 60, C.ink, C.yellow, pop(lt, d));
      } });
    cue(st, 'whoosh'); cue(st + k, 'pop'); cue(st + d, 'pop');
  }
  // 3 · first one or the very last
  {
    const st = cut(2), f = Wd('first', 2) - st, la = Wd('last', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], note: 'top drawer opens with keys on "first", bottom drawer on "last"',
      draw(lt) {
        paper();
        const o = [0, 0, 0, 0, 0];
        const last = lt > la - 0.15;
        if (!last) o[0] = eo(seg(lt, f - 0.1, f + 0.2)); else o[4] = eo(seg(lt, la - 0.15, la + 0.15));
        K.chest(540, 740, 0.8, { open: o, keysAt: last ? 4 : 0 });
        if (!last) K.pill('FIRST?', 540, 340, 72, C.ink, C.yellow, pop(lt, f));
        else K.pill('OR LAST?', 540, 340, 72, C.red, C.white, pop(lt, la));
      } });
    cue(st, 'whoosh'); cue(st + f, 'pop'); cue(st + la, 'thud', { gain: 0.5 });
  }
  // 4 · linear search, one box at a time
  {
    const st = cut(3), ls = Wd('linear', 3) - st, one = Wd('one', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], note: 'marks array, LINEAR SEARCH, arrow steps box by box',
      draw(lt) {
        paper();
        const at = lt > one ? Math.min(4, Math.floor((lt - one) / 0.22)) : -1;
        K.pill('LINEAR SEARCH', 540, 450, 72, C.ink, C.yellow, pop(lt, ls));
        K.arrayFrame(800, 5, 172, 'marks', pop(lt, 0.1));
        row(800, { hi: (i) => i === at, sc: (i) => pop(lt, 0.15 + i * 0.07) });
        if (at >= 0) K.arrow(K.slotX(at), 600, 110, Math.PI / 2, 1);
      } });
    cue(st, 'whoosh'); cue(st + ls, 'pop'); for (let i = 0; i < 5; i++) cue(st + one + i * 0.22, 'tock', { gain: 0.4 });
  }
  // 5 · looking for 85: first box, one check
  {
    const st = cut(4), e = Wd('eighty', 4) - st, f = Wd('first', 4) - st, one = Wd('one', 4) - st;
    add({ id: 'S05', at: st, cam: [460, 760], zoom: 0.06, note: 'FIND 85, first box lights, CHECKS 1',
      draw(lt) {
        paper();
        K.pill('FIND 85', 540, 410, 72, C.ink, C.white, pop(lt, e));
        K.arrayFrame(750, 5, 172, 'marks', 1);
        row(750, { hi: (i) => i === 0 && lt > f });
        if (lt > f) { K.arrow(K.slotX(0), 560, 100, Math.PI / 2, 1); K.burst(K.slotX(0), 750, 1.9, clamp(1 - (lt - f) * 2)); }
        K.countCard(540, 1060, pop(lt, 0.2) * 0.95, lt > one ? '1' : '0', lt > one, 'CHECKS');
      } });
    cue(st, 'whoosh'); cue(st + e, 'pop'); cue(st + f, 'thud', { gain: 0.5 }); cue(st + one, 'pop');
  }
  // 6 · best case, luckiest input
  {
    const st = cut(5), b = Wd('best', 5) - st, lu = Wd('luckiest', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], note: 'student grins, BEST CASE, LUCKIEST INPUT',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1170, s: 1.05, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0.1, 0.5))), mouth: 'grin', brow: 0.6 });
        if (lt > b) bigText('BEST CASE', 540, 400, 130, C.yellow, -0.03, pop(lt, b));
        K.tick(210, 700, pop(lt, b + 0.15));
        K.pill('LUCKIEST INPUT', 540, 540, 50, C.ink, C.white, pop(lt, lu));
      } });
    cue(st, 'whoosh'); cue(st + b, 'slam', { gain: 0.5 }); cue(st + lu, 'sparkle', { dur: 0.6, gain: 0.5 });
  }
  // 7 · looking for 90: last, five checks
  {
    const st = cut(6), n = Wd('ninety', 6) - st, la = Wd('last', 6) - st, fv = Wd('five', 6) - st;
    add({ id: 'S07', at: st, cam: [620, 760], zoom: 0.06, note: 'FIND 90, scan walks to the last box, CHECKS 5',
      draw(lt) {
        paper();
        const k = clamp(Math.floor(((lt - 0.2) / Math.max(0.4, fv - 0.2)) * 5), 0, 4), done = lt > fv;
        const at = done ? 4 : k;
        K.pill('FIND 90', 540, 410, 72, C.ink, C.white, pop(lt, n));
        K.arrayFrame(750, 5, 172, 'marks', 1);
        row(750, { hi: (i) => i === at, red: (i) => i < at });
        K.arrow(K.slotX(at), 560, 100, Math.PI / 2, 1);
        K.countCard(540, 1060, 0.95, String(at + 1), done, 'CHECKS');
        if (lt > la) K.pill('LAST BOX', 850, 985, 40, C.ink, C.yellow, pop(lt, la));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * (fv - 0.2) / 5, 'tock', { gain: 0.4 }); cue(st + fv, 'thud', { gain: 0.5 });
  }
  // 8 · missing value: five too, worst case
  {
    const st = cut(7), m = Wd('missing', 7) - st, fv = Wd('five', 7) - st, w = Wd('worst', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], note: 'FIND 70 is not there, all five boxes red, WORST CASE',
      draw(lt) {
        paper();
        K.pill('FIND 70 (MISSING)', 540, 410, 56, C.ink, C.white, pop(lt, m));
        K.arrayFrame(750, 5, 172, 'marks', 1);
        row(750, { red: (i) => lt > m + 0.1 + i * 0.14 });
        K.countCard(540, 1060, 0.95, String(clamp(Math.floor((lt - m - 0.1) / 0.14) + 1, 0, 5)), lt > fv, 'CHECKS');
        if (lt > w) { K.pill('WORST CASE', 540, 535, 76, C.red, C.white, pop(lt, w)); }
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + m + 0.1 + i * 0.14, 'tock', { gain: 0.35 }); cue(st + w, 'alarm', { dur: 0.6, gain: 0.5 });
  }
  // 9 · average case: a typical search
  {
    const st = cut(8), av = Wd('average', 8) - st, ty = Wd('typical', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.08, note: 'three result cards, the middle one TYPICAL',
      draw(lt) {
        paper();
        if (lt > av) bigText('AVERAGE CASE', 540, 430, 106, C.yellow, 0, pop(lt, av));
        const X = [225, 540, 855], lab = ['LUCKY', 'TYPICAL', 'UNLUCKY'], val = ['1', '?', '5'];
        X.forEach((x, i) => K.countCard(x, 790 - (i === 1 ? 40 * pop(lt, ty) : 0), 0.98 * pop(lt, 0.15 + i * 0.1), val[i], i === 1 && lt > ty, lab[i]));
        K.magnifier(540, 1050, 0.75 * pop(lt, ty), -0.1);
      } });
    cue(st, 'whoosh'); cue(st + av, 'pop'); cue(st + ty, 'pop');
  }
  // 10 · every box equally likely: average three
  {
    const st = cut(9), th = Wd('there', 9) - st, ev = Wd('every', 9) - st, three = Wd('three', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.05, note: '1..5 checks per box, equal chances, (1+2+3+4+5)/5 = 3',
      draw(lt) {
        paper();
        K.pill('IF THE VALUE IS THERE', 540, 370, 50, C.ink, C.white, pop(lt, th));
        row(630, { hi: (i) => i === 2 && lt > three });
        V.forEach((v, i) => {
          K.pill('1 IN 5', K.slotX(i), 495, 34, C.ink, C.white, pop(lt, ev + i * 0.08));
          K.pill(String(i + 1), K.slotX(i), 850, 52, i === 2 && lt > three ? C.yellow : C.white, C.ink, pop(lt, ev + 0.5 + i * 0.1));
        });
        K.pill('CHECKS NEEDED', 540, 940, 40, C.ink, C.white, pop(lt, ev + 0.9));
        if (lt > three - 0.5) K.pill('(1+2+3+4+5) ÷ 5', 540, 1030, 50, C.white, C.ink, pop(lt, three - 0.5));
        if (lt > three) bigText('= 3', 540, 1135, 100, C.yellow, 0, pop(lt, three));
      } });
    cue(st, 'whoosh'); cue(st + th, 'pop'); cue(st + ev, 'pop', { gain: 0.5 }); cue(st + three, 'slam', { gain: 0.5 });
  }
  // 11 · common mistake: best case is not a small list
  {
    const st = cut(10), mi = Wd('mistake', 10) - st, no = Wd('not', 10) - st, sm = Wd('small', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 760], note: 'MISTAKE: BEST CASE means small list? red IS NOT on "not"',
      draw(lt) {
        paper();
        K.warning(540, 430, 0.8 * pop(lt, mi));
        K.pill('BEST CASE', 540, 620, 72, C.ink, C.yellow, pop(lt, 0.15));
        if (lt > no) K.pill('IS NOT', 540, 760, 66, C.red, C.white, pop(lt, no)); else K.pill('MEANS?', 540, 760, 54, C.white, C.ink, pop(lt, 0.25));
        [0, 1].forEach((i) => K.box(450 + i * 180, 920, { val: V[i], sc: pop(lt, 0.35 + i * 0.08) }));
        K.pill('SMALL LIST', 540, 1090, 60, C.ink, C.white, pop(lt, sm));
      } });
    cue(st, 'whoosh'); cue(st + mi, 'alarm', { dur: 0.4, gain: 0.5 }); cue(st + no, 'slam', { gain: 0.6 });
  }
  // 12 · a million boxes, first one still one check (memory view)
  {
    const st = cut(11), mil = Wd('million', 11) - st, f = Wd('first', 11) - st, one = Wd('one', 11, 's') - st;
    const chk = Wd('check', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.08, note: 'memory view: long row, first cell yellow, 1 CHECK',
      draw(lt) {
        K.memory(lt);
        K.pill('1,000,000 BOXES', 540, 430, 66, C.cyan, C.navy, pop(lt, mil));
        const n = 7, x = (i) => 140 + i * 133;
        for (let i = 0; i < n; i++) K.box(x(i), 790, { s: 0.76, mode: 'mem', val: i === 0 ? 85 : i === 5 ? '…' : '', sc: pop(lt, 0.08 + i * 0.05) });
        if (lt > f) { K.box(x(0), 790, { s: 0.76, val: 85, hi: true }); K.arrow(x(0), 610, 100, Math.PI / 2, 1); K.burst(x(0), 790, 1.7, clamp(1 - (lt - f) * 2)); }
        K.countCard(540, 1050, pop(lt, f + 0.15), lt > Math.max(f + 0.4, chk - 0.4) ? '1' : '0', lt > Math.max(f + 0.4, chk - 0.4), 'CHECKS');
      } });
    cue(st, 'whoosh'); cue(st + mil, 'pop'); cue(st + f, 'thud', { gain: 0.5 }); cue(st + Math.max(f + 0.4, chk - 0.4), 'pop');
  }
  // 13 · best case O(1)
  {
    const st = cut(12), bg = Wd('big', 12) - st, b = Wd('best', 12) - st, o = Wd('o', 12) - st;
    const oo = Wd('one', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.08, note: 'BIG-O, BEST CASE card, O(1)',
      draw(lt) {
        paper();
        K.pill('BIG-O', 540, 430, 80, C.ink, C.white, pop(lt, bg));
        K.stepCard(540, 700, 780, 1, 'BEST CASE', true, pop(lt, b));
        if (lt > oo - 0.35) bigText('O(1)', 540, 980, 210, C.yellow, 0, pop(lt, oo - 0.35, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + b, 'pop'); cue(st + oo - 0.35, 'slam', { gain: 0.5 });
  }
  // 14 · worst O(n), average O(n): half of n still grows
  {
    const st = cut(13), n = Wd('n', 13) - st, av = Wd('average', 13) - st, h = Wd('half', 13) - st, g = Wd('grows', 13) - st;
    const case2 = (y, label, big, col, fg, sc) => {
      if (sc <= 0) return;
      ctx.save(); ctx.translate(540, y); ctx.scale(sc, sc);
      rr(-400, -85, 800, 170, 34); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
      ctx.textBaseline = 'middle'; ctx.fillStyle = fg; ctx.font = '900 62px Inter'; ctx.textAlign = 'left'; ctx.fillText(label, -350, 3);
      ctx.font = '900 80px Inter'; ctx.textAlign = 'right'; ctx.fillText(big, 350, 3); ctx.restore();
    };
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.05, note: 'WORST O(n) red, AVERAGE O(n); n/2 loses the 1/2',
      draw(lt) {
        paper();
        case2(430, 'WORST', 'O(n)', C.red, C.white, pop(lt, 0.1));
        case2(650, 'AVERAGE', 'O(n)', C.white, C.ink, pop(lt, av));
        if (lt > h) K.pill('ABOUT n ÷ 2 CHECKS', 540, 850, 50, C.ink, C.white, pop(lt, h));
        if (lt > g - 0.3) {
          const p = eio(seg(lt, g - 0.3, g + 0.5));
          line([[240, 1140], [240, 920]], C.ink, 10); line([[240, 1140], [860, 1140]], C.ink, 10);
          line([[240, 1140], [240 + 580 * p, 1140 - 200 * p]], C.ink, 28); line([[240, 1140], [240 + 580 * p, 1140 - 200 * p]], C.red, 14);
          K.pill('n ÷ 2', 380, 960, 42, C.white, C.ink, pop(lt, g - 0.2));
        }
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop'); cue(st + av, 'pop'); cue(st + h, 'pop', { gain: 0.5 }); cue(st + g - 0.3, 'slide', { dur: 0.7, gain: 0.5 });
  }
  // 15 · quote the worst case: a guarantee
  {
    const st = cut(14), w = Wd('worst', 14) - st, g = Wd('guarantee', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], note: 'stopwatch, WORST CASE, NEVER SLOWER + tick on "guarantee"',
      draw(lt) {
        paper();
        K.pill('WORST CASE', 540, 410, 76, C.red, C.white, pop(lt, w));
        K.stopwatch(540, 770, 0.72, eo(seg(lt, 0, 2.2)) * 4.6);
        if (lt > g) { K.pill('NEVER SLOWER THAN THIS', 540, 1120, 50, C.ink, C.yellow, pop(lt, g)); K.tick(830, 940, pop(lt, g + 0.1)); }
      } });
    cue(st, 'whoosh'); cue(st + w, 'pop'); cue(st + g, 'slam', { gain: 0.5 });
  }
  // 16 · recap
  {
    const st = cut(15), a = Wd('lucky', 15) - st, b = Wd('typical', 15) - st, c = Wd('unlucky', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], zoom: 0.07, note: 'three step cards: lucky, typical, unlucky',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 400, 70, C.ink, C.white, pop(lt, 0.1));
        K.stepCard(540, 610, 880, 1, 'LUCKY = BEST', lt < b, pop(lt, a));
        K.stepCard(540, 840, 880, 2, 'TYPICAL = AVG', lt >= b && lt < c, pop(lt, b));
        K.stepCard(540, 1070, 880, 3, 'UNLUCKY = WORST', lt >= c, pop(lt, c));
      } });
    cue(st, 'whoosh'); [a, b, c].forEach((t) => cue(st + t, 'pop'));
  }
  // 17 · loop back: which case are your keys today?
  {
    const st = cut(16), wh = Wd('case', 16) - st, k = Wd('keys', 16) - st;
    add({ id: 'S17', at: st, cam: [540, 760], note: 'student to camera holding keys, @codingtrickes',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1290, s: 1.3, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0, 0.35))), mouth: 'smirk', smirk: true, brow: 0.5, holding: (x, y) => K.keys(x + 50, y, 0.9, -0.3) });
        if (lt > wh) bigText('WHICH CASE?', 540, 420, 118, C.yellow, 0, pop(lt, wh));
        K.pill('@codingtrickes', 540, 1130, 60, C.ink, C.yellow, pop(lt, k));
      } });
    cue(st, 'whoosh'); cue(st + wh, 'boing', { gain: 0.5 }); cue(st + k, 'pop');
  }
  return { shots: S, cues: CUES };
}

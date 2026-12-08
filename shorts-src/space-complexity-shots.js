// SPACE COMPLEXITY: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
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
  const row = (y, o = {}) => V.forEach((v, i) => K.box(K.slotX(i), y, { val: v, mode: o.mem ? 'mem' : 'light', hi: o.hi?.(i), sc: o.sc ? o.sc(i) : 1 }));

  // 1 · hook
  {
    const st = cut(0), sp = Wd('space', 0) - st, co = Wd('complexity', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'puzzled student, SPACE then COMPLEXITY? on the words',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1260, s: 1.3, mouth: 'flat', brow: 0.8, look: 0.5 });
        K.qmark(880, 720, pop(lt, 0.15));
        K.pill('SPACE', 540, 380, 88, C.ink, C.yellow, pop(lt, sp));
        K.pill('COMPLEXITY?', 540, 540, 80, C.ink, C.white, pop(lt, co));
      } });
    cue(st + sp, 'pop'); cue(st + co, 'pop');
  }
  // 2 · cooking: ingredients are the input
  {
    const st = cut(1), ck = Wd('cooking', 1) - st, ing = Wd('ingredients', 1) - st, inp = Wd('input', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], note: 'kitchen counter, ingredients pop on "ingredients", INPUT pill',
      draw(lt) {
        paper();
        K.pill('COOKING', 540, 390, 72, C.ink, C.white, pop(lt, ck));
        K.counter(540, 940, 900);
        [0, 1, 2].forEach((k) => K.veg(300 + k * 240, 940, 1.25 * pop(lt, ing + k * 0.12), k));
        K.pill('INPUT', 540, 560, 72, C.ink, C.yellow, pop(lt, inp));
      } });
    cue(st, 'whoosh'); cue(st + ing, 'pop'); cue(st + ing + 0.25, 'pop', { gain: 0.5 }); cue(st + inp, 'pop');
  }
  // 3 · extra bowls = extra space
  {
    const st = cut(2), ex = Wd('extra', 2) - st, bw = Wd('bowl', 2) - st, sp = Wd('space', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'ingredients stay, extra bowls pop above, EXTRA SPACE',
      draw(lt) {
        paper();
        K.counter(540, 940, 900, true);
        [0, 1, 2].forEach((k) => K.veg(300 + k * 240, 940, 0.9, k));
        K.plank(540, 680, 860);
        [0, 1, 2].forEach((k) => { const a = [ex, bw, bw + 0.35][k]; K.bowl(280 + k * 260, 552, pop(lt, a), true); });
        if (lt > sp) K.pill('EXTRA SPACE', 540, 400, 72, C.ink, C.yellow, pop(lt, sp));
        K.pill('INPUT', 540, 1080, 48, C.ink, C.white, 1);
      } });
    cue(st, 'whoosh'); [ex, bw, bw + 0.35].forEach((a) => cue(st + a, 'thud', { gain: 0.35 })); cue(st + sp, 'pop');
  }
  // 4 · how does extra memory grow with the input (memory view)
  {
    const st = cut(3), how = Wd('how', 3) - st, mem = Wd('memory', 3) - st, gr = Wd('grows', 3) - st, inp = Wd('input', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.05, note: 'memory: input row grows, extra row grows with a ? ',
      draw(lt) {
        K.memory(lt);
        const x = (i) => 150 + i * 130;
        K.pill('INPUT GROWS', 540, 420, 56, C.cyan, C.navy, pop(lt, 0.1));
        for (let i = 0; i < 7; i++) K.box(x(i), 570, { s: 0.74, mode: 'mem', sc: i < 3 ? pop(lt, 0.1 + i * 0.08) : pop(lt, how + (i - 3) * 0.4) });
        K.pill('EXTRA MEMORY?', 540, 820, 60, C.ink, C.yellow, pop(lt, mem));
        for (let i = 0; i < 7; i++) K.emptySlot(x(i), 980, 0.72 * pop(lt, gr + i * 0.14), C.cyan);
        if (lt > inp) K.qmark(540, 980, 0.9 * pop(lt, inp));
      } });
    cue(st, 'whoosh'); cue(st + mem, 'pop'); cue(st + gr, 'slide', { dur: 0.9, gain: 0.45 }); cue(st + inp, 'boing', { gain: 0.4 });
  }
  // 5 · add up five marks with one total
  {
    const st = cut(4), ad = Wd('add', 4) - st, one = Wd('one', 4) - st;
    const sums = [85, 177, 255, 319, 409];
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.05, note: 'marks row, arrow walks, one TOTAL card climbs to 409',
      draw(lt) {
        paper();
        const k = lt > ad ? Math.min(4, Math.floor((lt - ad) / 0.3)) : -1;
        K.arrayFrame(700, 5, 172, 'marks', pop(lt, 0.05));
        row(700, { hi: (i) => i === k, sc: (i) => pop(lt, 0.1 + i * 0.06) });
        if (k >= 0) K.arrow(K.slotX(k), 480, 100, Math.PI / 2, 1);
        K.countCard(540, 1040, 1.1 * pop(lt, 0.2), k < 0 ? '0' : String(sums[k]), lt > one, 'total');
        if (lt > one) K.pill('ONLY ONE', 850, 920, 38, C.ink, C.yellow, pop(lt, one));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + ad + i * 0.3, 'tock', { gain: 0.4 }); cue(st + one, 'pop');
  }
  // 6 · five or five million, still one total
  {
    const st = cut(5), mil = Wd('million', 5) - st, still = Wd('still', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.06, note: '5 marks becomes 5,000,000 marks; total card stays one',
      draw(lt) {
        paper();
        const big = lt > mil - 0.2;
        if (!big) { K.pill('5 MARKS', 540, 430, 72, C.ink, C.white, pop(lt, 0.05)); row(660, {}); }
        else {
          K.pill('5,000,000 MARKS', 540, 430, 68, C.ink, C.white, pop(lt, mil - 0.2));
          for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) K.box(140 + i * 100, 580 + r * 100, { s: 0.55, sc: pop(lt, mil - 0.2 + (i + r) * 0.02) });
        }
        K.countCard(540, 1055, 1.1, '1', lt > still, 'totals');
        if (lt > still) K.pill('STILL JUST ONE', 540, 865, 46, C.ink, C.yellow, pop(lt, still));
      } });
    cue(st, 'whoosh'); cue(st + mil - 0.2, 'slam', { gain: 0.45 }); cue(st + still, 'pop');
  }
  // 7 · O(1) extra space
  {
    const st = cut(6), ex = Wd('extra', 6) - st, o = Wd('o', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'EXTRA SPACE pill, huge O(1) on "O"',
      draw(lt) {
        paper();
        K.pill('EXTRA SPACE', 540, 440, 72, C.ink, C.white, pop(lt, ex));
        K.countCard(540, 1040, 1.05 * pop(lt, 0), '1', true, 'variable');
        if (lt > o) { bigText('O(1)', 540, 720, 250, C.yellow, 0, pop(lt, o, 0.3)); K.tick(850, 1040, pop(lt, o + 0.2)); }
      } });
    cue(st, 'whoosh'); cue(st + ex, 'pop'); cue(st + o, 'slam', { gain: 0.5 });
  }
  // 8 · copy into a new array
  {
    const st = cut(7), cp = Wd('copy', 7) - st, nw = Wd('new', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.05, note: 'marks row on top, copies slide down into a new array',
      draw(lt) {
        paper();
        K.arrayFrame(560, 5, 172, 'marks', 1);
        row(560, {});
        K.arrayFrame(970, 5, 172, 'copy', pop(lt, 0.1));
        V.forEach((v, i) => {
          const p = eio(seg(lt, cp + i * 0.16, cp + 0.3 + i * 0.16));
          if (p <= 0) K.emptySlot(K.slotX(i), 970, pop(lt, 0.15));
          else K.box(K.slotX(i), lerp(560, 970, p), { val: v, hi: true });
        });
        K.pill('NEW ARRAY', 540, 765, 52, C.ink, C.yellow, pop(lt, nw));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + cp + 0.28 + i * 0.16, 'pop', { gain: 0.35 });
  }
  // 9 · five need five, a million need a million: O(n)
  {
    const st = cut(8), nw = Wd('new', 8) - st, m1 = Wd('million', 8) - st, so = Wd('so', 8) - st, o = Wd('o', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.05, note: '5 marks -> 5 new, 1,000,000 -> 1,000,000, O(n)',
      draw(lt) {
        paper();
        const card = (y, a, b, hi, sc) => {
          K.countCard(270, y, 0.95 * sc, a, false, 'marks');
          if (sc > 0) K.arrow(540, y + 10, 210 * sc, 0, 1);
          K.countCard(810, y, 0.95 * sc, b, hi, 'new boxes');
        };
        card(480, '5', '5', lt < m1, pop(lt, 0.1));
        card(760, '1M', '1M', lt >= m1 && lt < o, pop(lt, m1));
        if (lt > o) bigText('O(n)', 540, 1050, 220, C.yellow, 0, pop(lt, o, 0.3));
        else if (lt > so) K.pill('GROWS TOGETHER', 540, 1040, 56, C.ink, C.white, pop(lt, so));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop'); cue(st + m1, 'pop'); cue(st + o, 'slam', { gain: 0.5 });
  }
  // 10 · count only extra memory (memory view)
  {
    const st = cut(9), ex = Wd('extra', 9) - st, not = Wd('not', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.05, note: 'memory: extra row lit yellow COUNTED, input row NOT COUNTED',
      draw(lt) {
        K.memory(lt);
        K.pill('INPUT', 540, 430, 56, C.cyan, C.navy, pop(lt, 0.05));
        row(580, { mem: true });
        if (lt > not) K.pill('NOT COUNTED HERE', 540, 740, 50, C.white, C.ink, pop(lt, not));
        K.pill('EXTRA', 540, 910, 56, C.cyan, C.navy, pop(lt, 0.15));
        V.forEach((v, i) => K.box(K.slotX(i), 1060, { val: v, mode: lt > ex ? 'light' : 'mem', hi: lt > ex }));
        K.tick(960, 910, 0.7 * pop(lt, ex + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + ex, 'pop'); cue(st + not, 'thud', { gain: 0.45 });
  }
  // 11 · surprise: recursion uses memory
  {
    const st = cut(10), su = Wd('surprise', 10) - st, re = Wd('recursion', 10) - st, me = Wd('memory', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.08, note: 'shocked student, warning, RECURSION, USES MEMORY',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1250, s: 1.05, eyes: lt > re ? 'wide' : 'n', mouth: lt > re ? 'o' : 'flat', brow: lt > re ? 1 : 0.3 });
        K.warning(190, 660, 0.7 * pop(lt, su));
        K.pill('RECURSION', 540, 390, 84, C.red, C.white, pop(lt, re));
        K.pill('USES MEMORY', 540, 530, 52, C.ink, C.yellow, pop(lt, me));
      } });
    cue(st, 'whoosh'); cue(st + su, 'alarm', { dur: 0.4, gain: 0.45 }); cue(st + re, 'slam', { gain: 0.5 });
  }
  // 12 · every waiting call sits on a stack (memory view)
  const frames = ['sum(5 marks)', 'sum(4 marks)', 'sum(3 marks)', 'sum(2 marks)', 'sum(1 mark)'];
  const fy = (i) => 1040 - i * 124;
  {
    const st = cut(11), ev = Wd('every', 11) - st, sk = Wd('stack', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: call frames pile up from "every", CALL STACK on "stack"',
      draw(lt) {
        K.memory(lt);
        const n = lt > ev ? Math.min(5, 1 + Math.floor((lt - ev) / 0.34)) : 0;
        for (let i = 0; i < n; i++) K.stackFrame(540, fy(i), 620, frames[i] + (i < n - 1 ? '  waits' : ''), i === n - 1, pop(lt, ev + i * 0.34, 0.2));
        if (lt < sk) K.pill('FUNCTION CALLS', 540, 390, 56, C.white, C.ink, pop(lt, 0.05));
        else K.pill('CALL STACK', 540, 390, 66, C.cyan, C.navy, pop(lt, sk));
        for (let i = n; i < 5; i++) K.stackFrame(540, fy(i), 620, '', false, pop(lt, 0.1 + i * 0.06), true);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + ev + i * 0.34, 'thud', { gain: 0.35 }); cue(st + sk, 'pop');
  }
  // 13 · n calls deep = O(n) space, no new array
  {
    const st = cut(12), deep = Wd('deep', 12) - st, o = Wd('o', 12) - st, wo = Wd('without', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: five frames, n DEEP, O(n) SPACE, NO NEW ARRAY',
      draw(lt) {
        K.memory(lt);
        for (let i = 0; i < 5; i++) K.stackFrame(360, fy(i), 470, frames[i], false);
        K.arrow(680, 790, 500, -Math.PI / 2, pop(lt, deep) > 0 ? 1 : 0);
        K.pill('n DEEP', 850, 790, 48, C.ink, C.white, pop(lt, deep));
        if (lt > o) { bigText('O(n) SPACE', 540, 395, 110, C.yellow, 0, pop(lt, o, 0.3)); }
        K.pill('NO NEW ARRAY', 540, 1160, 46, C.cyan, C.navy, pop(lt, wo));
      } });
    cue(st, 'whoosh'); cue(st + deep, 'pop'); cue(st + o, 'slam', { gain: 0.5 }); cue(st + wo, 'pop');
  }
  // 14 · time: both visit every mark, O(n)
  {
    const st = cut(13), ti = Wd('time', 13) - st, vi = Wd('visit', 13) - st, o = Wd('o', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.04, note: 'ADD UP and COPY rows, scan visits every mark, TIME O(n)',
      draw(lt) {
        paper();
        const k = lt > vi ? Math.min(4, Math.floor((lt - vi) / 0.22)) : -1;
        K.stopwatch(860, 400, 0.34 * pop(lt, ti), lt * 4);
        K.pill('TIME', 450, 400, 76, C.ink, C.white, pop(lt, ti));
        K.pill('ADD UP', 540, 570, 46, C.ink, C.white, pop(lt, 0.2));
        row(690, { hi: (i) => i <= k });
        K.pill('COPY', 540, 850, 46, C.ink, C.white, pop(lt, 0.3));
        row(970, { hi: (i) => i <= k });
        if (lt > o) bigText('BOTH O(n)', 540, 1135, 100, C.yellow, 0, pop(lt, o, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + ti, 'pop'); for (let i = 0; i < 5; i++) cue(st + vi + i * 0.22, 'tock', { gain: 0.4 }); cue(st + o, 'slam', { gain: 0.45 });
  }
  // 15 · recap
  {
    const st = cut(14), ti = Wd('time', 14) - st, sp = Wd('space', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.06, note: 'two step cards: TIME = STEPS, SPACE = EXTRA MEMORY',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 420, 70, C.ink, C.white, pop(lt, 0.1));
        K.stepCard(540, 680, 900, 1, 'TIME = STEPS', lt < sp, pop(lt, ti));
        K.stepCard(540, 940, 900, 2, 'SPACE = MEMORY', lt >= sp, pop(lt, sp));
        if (lt > sp + 0.5) K.pill('THE EXTRA KIND', 540, 1110, 46, C.ink, C.yellow, pop(lt, sp + 0.5));
      } });
    cue(st, 'whoosh'); cue(st + ti, 'pop'); cue(st + sp, 'pop');
  }
  // 16 · loop back: how much room does your code need?
  {
    const st = cut(15), room = Wd('room', 15) - st, code = Wd('code', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], note: 'student to camera holding a bowl, HOW MUCH ROOM?, @codingtrickes',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1270, s: 1.2, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0, 0.35))), mouth: 'smirk', smirk: true, brow: 0.5, holding: (x, y) => K.bowl(x + 45, y - 40, 0.75, true) });
        if (lt > room) bigText('HOW MUCH ROOM?', 540, 420, 92, C.yellow, 0, pop(lt, room));
        K.pill('@codingtrickes', 540, 1130, 60, C.ink, C.yellow, pop(lt, code));
      } });
    cue(st, 'whoosh'); cue(st + room, 'boing', { gain: 0.5 }); cue(st + code, 'pop');
  }
  return { shots: S, cues: CUES };
}

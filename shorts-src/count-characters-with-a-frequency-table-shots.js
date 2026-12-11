// COUNT CHARACTERS WITH A FREQUENCY TABLE: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const WORD = ['h', 'e', 'l', 'l', 'o'], SLOT = [0, 1, 2, 2, 3], KEYS = ['h', 'e', 'l', 'o'];
const X = (i) => K.slotX(i, 5, 160);
const WY = 640, TY = 1010;
const wAt = (line, k) => lineWords(line)[k].s; // k-th spoken word of a line (for one-letter words like "o")

// word row (memory view) + pointer + frequency table, after letters 0..cur have been read.
// frac (0..1) animates the newest +1 on letter cur; cur = -1 → nothing read yet
function countScene(cur, frac, o = {}) {
  const counts = [0, 0, 0, 0], seen = [false, false, false, false];
  for (let i = 0; i <= cur; i++) { counts[SLOT[i]]++; seen[SLOT[i]] = true; }
  WORD.forEach((c, i) => K.box(X(i), WY, { val: c, s: 0.8, mode: i === cur ? 'light' : 'mem', hi: i === cur }));
  if (cur >= 0 && !o.noPtr) K.ptr(X(cur), WY - 175, 'READ', 0.8);
  const slot = cur >= 0 ? SLOT[cur] : -1;
  K.freqTable(540, TY, KEYS, counts, {
    pop: (i) => (o.cellPop ? o.cellPop(i, seen[i]) : seen[i] ? 1 : 0),
    hi: (i) => (o.allHi ? true : i === slot && frac > 0),
    delta: slot >= 0 && frac > 0 && frac < 1 ? [slot, '+1', frac] : null,
  });
}
// ---- the hook drawing (frame 0 and the last shot share it) ----
// k = letters read (fractional). 3.5 at frame 0: pointer on the 2nd l, l count just bumped to 2 (+1 mid-flight)
function hookDraw(k, tm) {
  K.memory(tm);
  const cur = Math.min(4, Math.floor(k)), frac = k >= 5 ? 0 : k - Math.floor(k);
  countScene(cur, frac);
  K.pill('ONE PASS, ALL COUNTS', 540, 300, 58, C.yellow, C.ink);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (t) => t - 0.08;

  // 0 · hook: "hello" mid-count, claim from frame 0; red NESTED LOOPS pill on "loops"; finishes on "pass"
  {
    const st = cut(0), lo = Wd('loops', 0) - st, fr = Wd('frequency', 0) - st, ps = Wd('pass', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.05, note: 'frame 0: hello in memory, pointer on 2nd l, l count 2 (+1); o counted by "pass", tick',
      draw(lt) {
        const k = 3.5 + 1.5 * eio(seg(lt, fr, ps));
        hookDraw(k, lt);
        K.pill('NESTED LOOPS = SLOW', 540, 1175, 46, C.red, C.white, pop(lt, lo) * (lt < fr ? 1 : 1 - seg(lt, fr, fr + 0.2)));
        K.tick(950, TY, 0.55 * pop(lt, ps));
      } });
    cue(st + lo, 'alarm', { dur: 0.6, gain: 0.25 }); cue(st + fr + 0.6, 'tock', { gain: 0.4 }); cue(st + ps, 'pop');
  }
  // 1a · tally sheet analogy
  {
    const st = cut(1), ta = Wd('tally', 1) - st;
    add({ id: 'S02', at: st, cam: [600, 760], zoom: 0.05, note: 'student points at an empty tally sheet (h e l o rows)',
      draw(lt) {
        paper();
        K.man({ x: 290, y: 990, s: 0.42, arm: K.ARM.point, mouth: 'smile', eyes: 'n', brow: 0.4 });
        K.tallySheet(730, 740, 0.72 * pop(lt, Math.max(0.05, ta - 0.2)), KEYS, [0, 0, 0, 0]);
        K.pill('TALLY SHEET', 540, 300, 56, C.ink, C.white, pop(lt, ta));
      } });
    cue(st, 'whoosh'); cue(st + ta - 0.2, 'thud', { gain: 0.4 }); cue(st + ta, 'pop');
  }
  // 1b · one mark per letter seen
  {
    const st = at(Wd('letter', 1)), ad = Wd('add', 1) - st, mk = Wd('mark', 1) - st, th = Wd('that', 1) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'close-up sheet: pencil draws one mark next to h on "add", next to e on "mark"',
      draw(lt) {
        paper();
        const m0 = seg(lt, ad, ad + 0.35), m1 = seg(lt, mk, mk + 0.35);
        K.tallySheet(540, 790, 1, KEYS, [m0, m1, 0, 0], { hi: (i) => (i === 0 && lt > ad && lt < mk) || (i === 1 && lt > mk) });
        const yy = (i) => 790 + (-140 + 105 * (i + 0.5));
        const tip = lt < mk ? [460, lerp(yy(0) - 32, yy(0) + 32, m0)] : [460, lerp(yy(1) - 32, yy(1) + 32, m1)];
        K.pencil(tip[0] + 6, tip[1], 0.8 * pop(lt, Math.max(0.02, ad - 0.3)));
        K.pill('+1 MARK PER LETTER', 540, 300, 54, C.ink, C.yellow, pop(lt, Math.min(th, ad + 0.1)));
      } });
    cue(st, 'whoosh'); cue(st + ad, 'tock', { gain: 0.5 }); cue(st + mk, 'tock', { gain: 0.5 });
  }
  // 2 · the word hello
  {
    const st = cut(2), he = Wd('hello', 2) - st;
    add({ id: 'S04', at: st, cam: [540, 720], zoom: 0.06, note: 'h e l l o boxes pop in with index circles, glow yellow on "hello"',
      draw(lt) {
        paper();
        WORD.forEach((c, i) => K.box(X(i), 680, { val: c, s: 0.8, idx: i, hi: lt > he + i * 0.06, sc: pop(lt, 0.05 + i * 0.07) }));
        K.pill('THE WORD', 540, 420, 54, C.ink, C.white, pop(lt, 0.05));
        K.pill('"hello"', 540, 980, 70, C.yellow, C.ink, pop(lt, he));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.05 + i * 0.07, 'pop', { gain: 0.2 }); cue(st + he, 'pop');
  }
  // 3 · h = 1, e = 1
  {
    const st = cut(3), h = Wd('h', 3) - st, o1 = Wd('one', 3) - st, e = Wd('e', 3) - st, o2 = wAt(3, lineWords(3).length - 1) - st;
    add({ id: 'S05', at: st, cam: [540, 820], zoom: 0.04, note: 'memory view: pointer on h, h cell pops, 0->1 on "one"; then e on "e", 1 on "one"',
      draw(lt) {
        K.memory(lt);
        K.pill('FREQUENCY TABLE', 540, 300, 54, C.cyan, C.navy, pop(lt, 0.05));
        if (lt < e) countScene(lt < o1 ? -1 : 0, seg(lt, o1, o1 + 0.6), { cellPop: (i) => (i === 0 ? pop(lt, h) : 0) });
        else countScene(lt < o2 ? 0 : 1, lt < o2 ? 0 : seg(lt, o2, o2 + 0.6), { cellPop: (i) => (i === 0 ? 1 : i === 1 ? pop(lt, e) : 0) });
        if (lt > h && lt < o1) { K.box(X(0), WY, { val: 'h', s: 0.8, hi: true }); K.ptr(X(0), WY - 175, 'READ', 0.8); }
        if (lt > e && lt < o2) { K.box(X(1), WY, { val: 'e', s: 0.8, hi: true }); K.ptr(X(1), WY - 175, 'READ', 0.8); }
      } });
    cue(st, 'whoosh'); cue(st + h, 'pop'); cue(st + o1, 'tock', { gain: 0.45 }); cue(st + e, 'pop'); cue(st + o2, 'tock', { gain: 0.45 });
  }
  // 4 · l = 1, second l → 2
  {
    const st = cut(4), l1 = Wd('l', 4) - st, sc = Wd('second', 4) - st, tw = Wd('two', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 820], zoom: 0.04, note: 'pointer on first l: l cell pops at 1; pointer to 2nd l on "second"; l becomes 2 on "two"',
      draw(lt) {
        K.memory(lt);
        K.pill('FREQUENCY TABLE', 540, 300, 54, C.cyan, C.navy);
        if (lt < sc) countScene(lt < l1 ? 1 : 2, lt < l1 ? 0 : seg(lt, l1, l1 + 0.6), { cellPop: (i, s) => (i === 2 ? pop(lt, l1) : s ? 1 : 0) });
        else if (lt < tw) { countScene(2, 0, { noPtr: true }); K.box(X(2), WY, { val: 'l', s: 0.8, mode: 'mem' }); K.box(X(3), WY, { val: 'l', s: 0.8, hi: true }); K.ptr(X(3), WY - 175, 'READ', 0.8); }
        else countScene(3, seg(lt, tw, tw + 0.6));
        if (lt > sc && lt < tw) K.pill('AGAIN!', 880, 470, 44, C.yellow, C.ink, pop(lt, sc));
      } });
    cue(st, 'whoosh'); cue(st + l1, 'pop'); cue(st + sc, 'tock', { gain: 0.45 }); cue(st + tw, 'pop');
  }
  // 5 · o = 1, done in one pass
  {
    const st = cut(5), o = Wd('o', 5) - st, dn = Wd('done', 5) - st;
    add({ id: 'S07', at: st, cam: [540, 820], zoom: 0.05, note: 'pointer on o: o cell pops at 1; on "done" all cells light, tick, ONE PASS pill',
      draw(lt) {
        K.memory(lt);
        K.pill(lt < dn ? 'FREQUENCY TABLE' : 'DONE: ONE PASS', 540, 300, 54, lt < dn ? C.cyan : C.yellow, C.navy);
        countScene(lt < o ? 3 : 4, lt < o ? 0 : seg(lt, o, o + 0.6), { cellPop: (i, s) => (i === 3 ? pop(lt, o) : s ? 1 : 0), allHi: lt > dn + 0.2, noPtr: lt > dn });
        K.tick(950, TY, 0.55 * pop(lt, dn));
      } });
    cue(st, 'whoosh'); cue(st + o, 'pop'); cue(st + dn, 'sparkle', { dur: 0.6, gain: 0.4 });
  }
  // 6 · read the finished table
  {
    const st = cut(6), ws = [1, 3, 5, 8].map((k) => wAt(6, k) - st);
    const X4 = (i) => K.slotX(i, 4, 210);
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.05, note: 'big finished table h1 e1 l2 o1; each cell lights yellow on its spoken letter',
      draw(lt) {
        K.memory(lt);
        K.pill('THE TABLE', 540, 300, 54, C.cyan, C.navy, pop(lt, 0.05));
        K.freqTable(540, 760, KEYS, [1, 1, 2, 1], { gap: 210, s: 1.05, hi: (i) => lt > ws[i] - 0.05 });
        K.pill('5 letters read once', 540, 1060, 46, C.cyan, C.navy, pop(lt, ws[3] + 0.2));
      } });
    cue(st, 'whoosh'); ws.forEach((w) => cue(st + w - 0.05, 'pop', { gain: 0.35 }));
  }
  // 7a · Python dictionary
  {
    const st = cut(7), py = Wd('python', 7) - st, tb = Wd('table', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 700], zoom: 0.04, note: 'Python code card (c.get(ch, 0) + 1); the result dict pops on "table"',
      draw(lt) {
        paper();
        K.codeCard(540, 330, 900, [
          { t: 'c = {}' },
          { t: "for ch in 'hello':" },
          { t: 'c[ch] = c.get(ch, 0) + 1', ind: 1, hi: 'y', a: seg(lt, tb - 0.4, tb) },
        ], 'PYTHON', pop(lt, Math.min(py, 0.1)));
        K.pill("{'h': 1, 'e': 1, 'l': 2, 'o': 1}", 540, 900, 50, C.ink, C.yellow, pop(lt, tb));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop'); cue(st + tb, 'pop');
  }
  // 7b · key and value
  {
    const st = at(Wd('letter', 7)), ky = Wd('key', 7) - st, va = Wd('value', 7) - st;
    add({ id: 'S10', at: st, cam: [540, 720], zoom: 0.05, note: 'KEY | VALUE table: key column yellow on "key", value column yellow on "value"',
      draw(lt) {
        paper();
        K.pill('LETTER → COUNT', 540, 300, 54, C.ink, C.white, pop(lt, 0.03));
        K.kvTable(540, 520, [['h', 1], ['e', 1], ['l', 2], ['o', 1]], { keyHi: lt > ky && lt < va, valHi: lt > va, pop: (i) => pop(lt, 0.05 + i * 0.07) });
      } });
    cue(st, 'whoosh'); cue(st + ky, 'pop'); cue(st + va, 'pop');
  }
  // 8a · the mistake: pick a letter
  {
    const st = cut(8), mi = Wd('mistake', 8) - st, pk = Wd('picking', 8) - st;
    add({ id: 'S11', at: st, cam: [540, 720], zoom: 0.05, note: 'red MISTAKE pill; hello row; red PICK pointer lands on h',
      draw(lt) {
        paper();
        K.pill('COMMON MISTAKE', 540, 300, 56, C.red, C.white, pop(lt, Math.min(mi, 0.3)));
        WORD.forEach((c, i) => K.box(X(i), WY, { val: c, s: 0.8, red: i === 0 && lt > pk }));
        if (lt > pk) K.ptr(X(0), WY - 175, 'PICK', 0.8 * pop(lt, pk), C.red, C.white);
        K.man({ x: 540, y: 1000, s: 0.3, arm: K.ARM.down, mouth: 'o', eyes: 'wide', brow: 1 });
      } });
    cue(st, 'whoosh'); cue(st + mi, 'alarm', { dur: 0.5, gain: 0.3 }); cue(st + pk, 'pop');
  }
  // 8b · rescanning the whole word for every letter (5 x 5 = 25 checks)
  {
    const st = at(Wd('rescanning', 8)), end = Le(8) - st + 0.15, step = (end - 0.1) / 25;
    add({ id: 'S12', at: st, cam: [540, 720], zoom: 0.05, note: 'for each picked letter a red scan sweeps all 5 letters; CHECKS counter 1..25',
      draw(lt) {
        paper();
        K.pill('COMMON MISTAKE', 540, 300, 56, C.red, C.white);
        const n = clamp(Math.floor((lt - 0.1) / step) + 1, 0, 25), k = Math.min(4, Math.floor(Math.max(0, n - 1) / 5)), j = n > 0 ? (n - 1) % 5 : -1;
        WORD.forEach((c, i) => K.box(X(i), WY, { val: c, s: 0.8, red: i === k, hi: i === j }));
        K.ptr(X(k), WY - 175, 'PICK', 0.8, C.red, C.white);
        if (j >= 0) K.pill('SCAN', X(j), WY + 140, 36, C.red, C.white);
        K.countCard(540, 1010, 0.8, n, n >= 25, 'checks');
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 25; i += 1) cue(st + 0.1 + i * step, 'tock', { gain: i % 5 === 0 ? 0.35 : 0.15 });
  }
  // 9 · n x n = O(n squared)
  {
    const st = cut(9), le = Wd('letters', 9) - st, ti = Wd('times', 9) - st, sq = Wd('squared', 9) - st;
    add({ id: 'S13', at: st, cam: [540, 720], zoom: 0.05, note: '5x5 work grid fills red; O(n²) pill on "squared"; 1,000 letters -> 1,000,000 checks',
      draw(lt) {
        paper();
        K.pill('n LETTERS', 540, 330, 46, C.ink, C.white, pop(lt, Math.min(le, 0.2)));
        K.pill('× n CHECKS', 905, 680, 40, C.ink, C.white, pop(lt, ti));
        K.workGrid(540, 680, 5, 92, Math.floor(25 * seg(lt, ti, sq)));
        K.pill('O(n²)', 540, 990, 76, C.red, C.white, pop(lt, sq));
        K.pill('1,000 letters = 1,000,000 checks', 540, 1140, 40, C.ink, C.white, pop(lt, sq + 0.4));
      } });
    cue(st, 'whoosh'); cue(st + le, 'pop'); cue(st + ti, 'slide', { dur: sq - ti, gain: 0.3 }); cue(st + sq, 'slam', { gain: 0.5 });
  }
  // 10 · table reads each letter once: O(n)
  {
    const st = cut(10), rd = Wd('reads', 10) - st, on = Wd('once', 10) - st, nn = wAt(10, lineWords(10).length - 2) - st;
    const step = (on + 0.3 - rd) / 5;
    add({ id: 'S14', at: st, cam: [540, 720], zoom: 0.05, note: 'yellow READ pointer sweeps hello once, a tick under each; O(n) TIME on "n"',
      draw(lt) {
        paper();
        K.pill('EACH LETTER ONCE', 540, 300, 54, C.ink, C.yellow, pop(lt, Math.min(rd, 0.3)));
        const k = lt < rd ? -1 : Math.min(4, Math.floor((lt - rd) / step));
        WORD.forEach((c, i) => K.box(X(i), WY, { val: c, s: 0.8, hi: i === k }));
        for (let i = 0; i <= k; i++) K.tick(X(i), WY + 150, 0.3);
        if (k >= 0) K.ptr(X(k), WY - 175, 'READ', 0.8);
        K.pill('O(n) TIME', 540, 1000, 72, C.yellow, C.ink, pop(lt, nn));
        K.pill('1,000 letters = 1,000 steps', 540, 1140, 40, C.ink, C.white, pop(lt, nn + 0.35));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + rd + i * step, 'tock', { gain: 0.35 }); cue(st + nn, 'pop');
  }
  // 11 · lookup O(1) on average
  {
    const st = cut(11), lk = Wd('looking', 11) - st, ct = Wd('count', 11) - st, av = Wd('average', 11) - st;
    const X4 = (i) => K.slotX(i, 4, 190);
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: "how many l?" pill; jump arrow straight to the l cell; 2 lights; O(1) ON AVERAGE',
      draw(lt) {
        K.memory(lt);
        K.pill("COUNT OF 'l'?", 540, 380, 56, C.cyan, C.navy, pop(lt, Math.min(lk, 0.4)));
        K.freqTable(540, 900, KEYS, [1, 1, 2, 1], { gap: 190, s: 0.95, hi: (i) => i === 2 && lt > ct });
        K.jump(540, 450, X4(2) - 50, 745, eo(seg(lt, lk + 0.2, ct)), C.yellow, 120);
        K.pill('O(1) ON AVERAGE', 540, 1130, 58, C.yellow, C.ink, pop(lt, av - 0.3));
      } });
    cue(st, 'whoosh'); cue(st + lk, 'pop'); cue(st + lk + 0.2, 'zip', { gain: 0.35 }); cue(st + ct, 'pop');
  }
  // 12 · recap (follow pill shows during this line in y 1120-1235: keep that band clear)
  {
    const st = cut(12), wds = ['pass', 'letter', 'instant'].map((w) => Wd(w, 12) - st);
    const labels = ['ONE PASS: O(n)', '+1 PER LETTER', 'LOOKUP: O(1)'];
    add({ id: 'S16', at: st, cam: [540, 650], zoom: 0.03, note: 'three step cards pop on their words; band y 1120-1235 kept clear for the follow pill',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 54, C.ink, C.white, pop(lt, 0.05));
        labels.forEach((lb, i) => K.stepCard(540, 480 + i * 195, 820, i + 1, lb, i === 2 && lt > wds[2], pop(lt, wds[i] - 0.1)));
      } });
    cue(st, 'whoosh'); wds.forEach((w) => cue(st + w - 0.1, 'pop'));
  }
  // 13 · loop: the opening drawing exactly (same cam, zoom 0, same claim, frozen at the frame-0 state)
  {
    const st = cut(13);
    add({ id: 'S17', at: st, cam: [540, 780], zoom: 0, note: 'loop shot: redraws frame 0 (hello mid-count, l = 2 with +1, claim pill)',
      draw() { hookDraw(3.5, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

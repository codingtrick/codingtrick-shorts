// WHAT IS A HASH TABLE: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'FOUND IN ONE JUMP';
const X = K.HT.X, Y0 = K.HT.Y;
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');
const CHIP_Y = 620, JUMP_Y0 = 724, JUMP_Y1 = 800;
const base = [null, null, null, null, null, null, null];

/** frame 0 / loop drawing: "cat" is jumping to slot 3 of a table that already holds ant and dog (u = jump progress) */
function hookDraw(u = 0) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 60, C.yellow, C.ink);
  K.hashTable({ vals: ['tiny', null, null, u > 0.92 ? 'meow' : null, null, 'woof', null], hi: u > 0.92 ? 3 : -1 });
  K.wordChip('cat', 200, CHIP_Y, 1, true);
  K.jump(270, JUMP_Y0, X(3), JUMP_Y1, lerp(0.55, 1, u), C.yellow, 150);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const wx = (word, i, n = 0) => { const h = T.words.filter((x) => x.line === i && nrm(x.w) === word)[n]; if (!h) throw new Error(`exact word ${word} missing in line ${i}`); return h.s - cut(i); };
  const abs = (word, i, n = 0) => wx(word, i, n) + cut(i); // absolute film time of an exact word
  const ln = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

  // 0 · hook (frame 0 = cat already mid-jump to slot 3)
  {
    const mi = w('million', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: cat mid-jump into slot 3 of the table',
      draw(lt) {
        hookDraw(eio(seg(lt, 0.3, 1.2)));
        if (lt > mi - 0.1) K.pill('ONE MILLION NAMES', 540, 1130, 48, C.white, C.ink, pop(lt, mi - 0.1));
      } });
    cue(0.3, 'slide', { dur: 0.7, gain: 0.3 }); cue(1.2, 'thud', { gain: 0.3 }); cue(mi - 0.1, 'pop', { gain: 0.3 });
  }
  // 1 · lockers
  {
    const st = cut(1), nm = w('name', 1), wh = w('which', 1), yo = wx('yours', 1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.03, note: 'row of lockers, name tag jumps to the right locker, it opens',
      draw(lt) {
        paper(); head('SCHOOL LOCKERS', lt, C.ink, C.white);
        for (let i = 0; i < 7; i++) K.locker(X(i), 900, 0.78, i, i === 3 ? eio(seg(lt, yo, yo + 0.4)) : 0, i === 3 && lt > wh);
        if (lt > nm) K.nameTag(300, 560, 0.42, 'RIA', 0, false);
        K.jump(380, 640, X(3), 770, eio(seg(lt, wh - 0.1, wh + 0.5)), C.yellow, 120);
        if (lt > yo) K.pill('YOURS', 540, 1110, 56, C.yellow, C.ink, pop(lt, yo));
      } });
    cue(st, 'whoosh'); cue(st + nm, 'pop', { gain: 0.3 }); cue(st + wh, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + yo, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 2 · key and value pairs
  {
    const st = cut(2), ke = w('key', 2), va = w('value', 2), ca = wx('cat', 2), me = wx('meow', 2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.03, note: 'key / value table with one row: cat -> meow',
      draw(lt) {
        paper(); head('KEY + VALUE', lt, C.ink, C.white);
        K.kvTable(540, 600, [['cat', 'meow']], { keyHi: lt > ke && lt < va, valHi: lt > va && lt < ca, pop: () => pop(lt, ca - 0.1) });
        if (lt > ke) K.pill('KEY: WHAT YOU LOOK UP', 540, 1000, 44, C.white, C.ink, pop(lt, ke));
        if (lt > va) K.pill('VALUE: WHAT YOU GET BACK', 540, 1100, 44, C.white, C.ink, pop(lt, va));
      } });
    cue(st, 'whoosh'); cue(st + ke, 'pop', { gain: 0.3 }); cue(st + va, 'pop', { gain: 0.3 }); cue(st + ca - 0.1, 'pop', { gain: 0.3 });
  }
  // 3 · hash function
  {
    const st = cut(3), hf = w('hash', 3), ke = w('key', 3), sl = wx('slot', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'cat chip -> HASH FUNCTION -> slot number 3',
      draw(lt) {
        paper(); head('HASH FUNCTION', lt, C.yellow, C.ink, hf - 0.1, 58);
        K.wordChip('cat', 210, 820, pop(lt, ke), true);
        K.qChevron(380, 820, 1, 0.8, C.yellow, pop(lt, ke));
        K.pill('HASH', 560, 820, 76, C.cyan, C.navy, pop(lt, hf));
        K.qChevron(740, 820, 1, 0.8, C.yellow, pop(lt, sl - 0.2));
        K.box(900, 820, { val: 3, s: 0.9, hi: true, sc: pop(lt, sl) });
        K.pill('SLOT', 900, 960, 44, C.ink, C.white, pop(lt, sl));
      } });
    cue(st, 'whoosh'); cue(st + hf, 'pop', { gain: 0.35 }); cue(st + ke, 'pop', { gain: 0.25 }); cue(st + sl, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 4a · cat adds up to 24
  {
    const st = cut(4), ca = wx('cat', 4), ad = w('adds', 4), tw = w('twenty', 4);
    const dv = abs('divide', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'C=3 A=1 T=20, sum 24',
      draw(lt) {
        paper(); head('ADD THE LETTERS', lt, C.ink, C.white, 0.02, 54);
        [['C', 3], ['A', 1], ['T', 20]].forEach(([l, n], i) => {
          const a = pop(lt, ca + i * 0.12); K.tile(250 + i * 290, 700, 0.9 * a, l, lt > ad && i === 2);
          if (lt > ad + 0.1 * i) K.pill(String(n), 250 + i * 290, 880, 56, C.cyan, C.navy, pop(lt, ad + 0.1 * i));
        });
        if (lt > tw - 0.1) bigText('= 24', 540, 1060, 150, C.yellow, 0, pop(lt, tw - 0.1));
      } });
    cue(st, 'whoosh'); [0, 0.12, 0.24].forEach((o) => cue(st + ca + o, 'pop', { gain: 0.25 })); cue(st + tw - 0.1, 'slam', { gain: 0.2 });
    // 4b · divide by 7, remainder 3
    const s2 = dv - 0.08, se = Wd('seven', 4) - s2, re = Wd('remainder', 4) - s2, th = Wd('three', 4) - s2;
    add({ id: 'S06', at: s2, cam: [540, 800], zoom: 0.02, note: '24 divided by 7 slots: remainder 3 lands on slot 3',
      draw(lt) {
        K.memory(lt); head('24 ÷ 7', lt, C.yellow, C.ink, 0.02, 64);
        K.hashTable({ hi: lt > th ? 3 : -1, sc: (i) => pop(lt, se + i * 0.06) });
        K.pill('CAT = 24', 540, 560, 56, C.white, C.ink, pop(lt, 0.05));
        if (lt > se) K.pill('SEVEN SLOTS: 0 TO 6', 540, 740, 44, C.cyan, C.navy, pop(lt, se));
        if (lt > re) K.pill('REMAINDER: 3', 540, 1130, 56, C.white, C.ink, pop(lt, re));
      } });
    cue(s2, 'whoosh'); cue(s2 + se, 'pop', { gain: 0.3 }); cue(s2 + re, 'pop', { gain: 0.3 }); cue(s2 + th, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 5a · cat goes into slot three
  {
    const st = cut(5), ca = wx('cat', 5), th = wx('three', 5);
    const ant = abs('ant', 5);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.02, note: 'cat chip jumps into slot 3, value meow stored',
      draw(lt) {
        K.memory(lt); head('CAT -> SLOT 3', lt, C.yellow, C.ink, 0.02, 56);
        const u = eio(seg(lt, ca, ca + 0.8));
        K.hashTable({ vals: [null, null, null, u > 0.95 ? 'meow' : null, null, null, null], hi: u > 0.95 ? 3 : -1 });
        K.wordChip('cat', 200, CHIP_Y, pop(lt, 0.05), true);
        K.jump(270, JUMP_Y0, X(3), JUMP_Y1, u, C.yellow, 150);
      } });
    cue(st, 'whoosh'); cue(st + ca, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + ca + 0.8, 'thud', { gain: 0.3 });
    // 5b · ant to 0, dog to 5
    const s2 = ant - 0.08, z = Wd('zero', 5) - s2, fv = Wd('five', 5) - s2, an = Wd('ant', 5) - s2, dg = Wd('dog', 5) - s2;
    add({ id: 'S08', at: s2, cam: [540, 800], zoom: 0.02, note: 'ant -> slot 0 (tiny), dog -> slot 5 (woof)',
      draw(lt) {
        K.memory(lt); head('ANT -> 0, DOG -> 5', lt, C.yellow, C.ink, 0.02, 54);
        const ua = eio(seg(lt, an + 0.1, z + 0.5)), ud = eio(seg(lt, dg, fv + 0.5));
        K.hashTable({ vals: [ua > 0.95 ? 'tiny' : null, null, null, 'meow', null, ud > 0.95 ? 'woof' : null, null], hi: -1 });
        K.wordChip('ant', 114, CHIP_Y, pop(lt, an - 0.1), true); K.jump(114, JUMP_Y0, X(0), JUMP_Y1, ua, C.yellow, 90);
        K.wordChip('dog', 860, CHIP_Y, pop(lt, dg - 0.1), true); K.jump(860, JUMP_Y0, X(5), JUMP_Y1, ud, C.yellow, 90);
      } });
    cue(s2, 'whoosh'); cue(s2 + an + 0.1, 'slide', { dur: 0.5, gain: 0.25 }); cue(s2 + z + 0.5, 'thud', { gain: 0.25 }); cue(s2 + dg, 'slide', { dur: 0.5, gain: 0.25 }); cue(s2 + fv + 0.5, 'thud', { gain: 0.25 });
  }
  // 6 · look up cat
  {
    const st = cut(6), lo = w('look', 6), sa = w('same', 6), th = wx('three', 6), me = wx('meow', 6);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'look up cat: same hash, same slot 3, meow comes out',
      draw(lt) {
        K.memory(lt); head('LOOK UP CAT', lt, C.cyan, C.navy, 0.02, 58);
        K.hashTable({ vals: ['tiny', null, null, 'meow', null, 'woof', null], hi: lt > th ? 3 : -1 });
        K.wordChip('cat', 200, CHIP_Y, pop(lt, lo), true);
        K.jump(270, JUMP_Y0, X(3), JUMP_Y1, eio(seg(lt, sa, th + 0.2)), C.yellow, 150);
        if (lt > sa) K.pill('SAME MATH: SLOT 3', 540, 1130, 48, C.white, C.ink, pop(lt, sa));
        if (lt > me) bigText('MEOW', 540, 1060, 120, C.yellow, 0, pop(lt, me));
      } });
    cue(st, 'whoosh'); cue(st + lo, 'pop', { gain: 0.3 }); cue(st + sa, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + me, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 7 · never checked the others
  {
    const st = cut(7), ne = w('never', 7), ot = w('other', 7), on = wx('one', 7, 0), ju = wx('jump', 7);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.03, note: 'other slots fade out, only slot 3 stays lit: one jump',
      draw(lt) {
        K.memory(lt); head('NO SCANNING', lt, C.yellow, C.ink, 0.02, 58);
        K.hashTable({ vals: ['tiny', null, null, 'meow', null, 'woof', null], hi: 3, dim: (i) => i !== 3 && lt > ot - 0.1 });
        if (lt > ne) K.pill('OTHER SLOTS: SKIPPED', 540, 640, 44, C.cyan, C.navy, pop(lt, ne));
        if (lt > on) K.pill('1 CALCULATION', 320, 1110, 44, C.white, C.ink, pop(lt, on));
        if (lt > ju) K.pill('1 JUMP', 790, 1110, 52, C.yellow, C.ink, pop(lt, ju));
      } });
    cue(st, 'whoosh'); cue(st + ne, 'pop', { gain: 0.3 }); cue(st + on, 'pop', { gain: 0.3 }); cue(st + ju, 'slam', { gain: 0.2 });
  }
  // 8 · O(1) on average
  {
    const st = cut(8), on = w('one', 8), av = w('average', 8), te = wx('ten', 8, 0), mi = wx('million', 8);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: 'O(1): ten items or ten million, both one jump',
      draw(lt) {
        paper(); head('O(1) LOOKUP', lt, C.yellow, C.ink, on - 0.15, 58);
        K.pill('10 ITEMS', 280, 600, 52, C.cyan, C.navy, pop(lt, te)); K.qChevron(540, 600, 1, 0.8, C.yellow, pop(lt, te)); K.pill('1 JUMP', 800, 600, 52, C.yellow, C.ink, pop(lt, te));
        K.pill('10 MILLION', 280, 780, 52, C.cyan, C.navy, pop(lt, mi)); K.qChevron(540, 780, 1, 0.8, C.yellow, pop(lt, mi)); K.pill('1 JUMP', 800, 780, 52, C.yellow, C.ink, pop(lt, mi));
        if (lt > on - 0.15) bigText('O(1)', 540, 1000, 190, C.yellow, 0, pop(lt, on - 0.15));
        if (lt > av) K.pill('ON AVERAGE', 540, 1160, 48, C.white, C.ink, pop(lt, av));
      } });
    cue(st, 'whoosh'); cue(st + on - 0.15, 'slam', { gain: 0.22 }); cue(st + av, 'pop', { gain: 0.3 }); cue(st + te, 'pop', { gain: 0.25 }); cue(st + mi, 'pop', { gain: 0.25 });
  }
  // 9 · Python and Java
  {
    const st = cut(9), py = w('python', 9), ja = w('java', 9), bo = w('both', 9);
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.03, note: 'code card: Python dict and Java HashMap are hash tables',
      draw(lt) {
        paper(); head('USED EVERYWHERE', lt, C.ink, C.white, 0.02, 56);
        K.codeCard(540, 480, 900, [
          { t: 'PYTHON:  dict', hi: lt > py && lt < ja ? 'y' : null },
          { t: 'JAVA:  HashMap', hi: lt > ja && lt < bo ? 'y' : null },
        ], 'HASH TABLES INSIDE', pop(lt, 0.05));
        if (lt > bo) K.pill('SAME IDEA', 540, 960, 56, C.yellow, C.ink, pop(lt, bo));
      } });
    cue(st, 'whoosh'); cue(st + py, 'pop', { gain: 0.3 }); cue(st + ja, 'pop', { gain: 0.3 }); cue(st + bo, 'pop', { gain: 0.3 });
  }
  // 10 · collision
  {
    const st = cut(10), tw = w('two', 10), sh = w('share', 10), co = wx('collision', 10);
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.03, note: 'bee also hashes to slot 5, where dog already sits: collision',
      draw(lt) {
        K.memory(lt); head('SURPRISE', lt, C.red, C.white, 0.02, 60);
        K.hashTable({ vals: ['tiny', null, null, 'meow', null, 'woof', null], red: lt > sh ? [5] : [] });
        K.wordChip('bee', 860, CHIP_Y, pop(lt, tw), true);
        K.jump(860, JUMP_Y0, X(5), JUMP_Y1, eio(seg(lt, sh - 0.2, sh + 0.5)), C.yellow, 90);
        if (lt > tw) K.pill('BEE: 2+5+5 = 12 -> SLOT 5', 540, 1110, 40, C.white, C.ink, pop(lt, tw));
        if (lt > co - 0.1) K.pill('COLLISION', 300, 640, 60, C.red, C.white, pop(lt, co - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + tw, 'pop', { gain: 0.3 }); cue(st + sh, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + co - 0.1, 'alarm', { dur: 0.4, gain: 0.2 });
  }
  // 11 · many collisions -> O(n)
  {
    const st = cut(11), ma = w('many', 11), sl = w('slow', 11), on = wx('n', 11);
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0.03, note: 'every slot crowded: red, stopwatch, O(n)',
      draw(lt) {
        K.memory(lt); head('TOO MANY COLLISIONS', lt, C.red, C.white, 0.02, 48);
        K.hashTable({ vals: ['tiny', 'bee', 'ox', 'meow', 'hen', 'woof', 'pig'], red: lt > ma ? [0, 1, 2, 3, 4, 5, 6] : [] });
        if (lt > sl - 0.1) K.stopwatch(540, 600, 0.3 * pop(lt, sl - 0.1), lt * 3);
        if (lt > on - 0.1) bigText('O(n)', 540, 1100, 170, C.red, 0, pop(lt, on - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + ma, 'alarm', { dur: 0.4, gain: 0.2 }); cue(st + sl - 0.1, 'pop', { gain: 0.3 }); cue(st + on - 0.1, 'slam', { gain: 0.22 });
  }
  // 12 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(12), ha = w('hash', 12), ju = w('jump', 12), fo = w('follow', 12);
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('HASH TABLE', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'HASH THE KEY', lt < ju - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'JUMP TO THE SLOT', lt >= ju - 0.1 && lt < fo - 0.1, pop(lt, ju - 0.15), 56);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + ju - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 13 · loop
  {
    const st = cut(13);
    add({ id: 'S16', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// HASH COLLISIONS: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'TWO KEYS. ONE SLOT.';
const X = K.HT.X;
const FULL = ['pig', 'bee', 'ox', 'cat', 'hen', 'dog', 'ant'];

/** frame 0 / loop drawing: ant sits in slot 0, tan is mid-jump toward the same slot. u = 0 (start) .. 1 (landed, red) */
function hookDraw(u = 0) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 56, C.yellow, C.ink);
  K.hashTable({ vals: ['ant', null, null, null, null, null, null], red: u > 0.95 ? [0] : [] });
  const c = lerp(0.35, 1, u), x0 = X(4), y0 = 560, x1 = X(0), y1 = 700, h = 150;
  K.jump(x0, y0, x1, y1, c, C.yellow, h);
  K.wordChip('tan', lerp(x0, x1, c), lerp(y0, y1, c) - Math.sin(c * Math.PI) * h, 1, true);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);

  // 0 · hook: frame 0 = ant stored in slot 0, tan mid-jump toward the same slot
  {
    const co = w('collision', 0), va = w('vanish', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: ant in slot 0, tan jumping at it; lands red',
      draw(lt) {
        hookDraw(eio(seg(lt, 0.5, 1.6)));
        if (lt > 1.6) K.pill('COLLISION', 540, 1130, 54, C.red, C.white, pop(lt, 1.6));
      } });
    cue(0.5, 'slide', { dur: 1.0, gain: 0.3 }); cue(1.6, 'slam', { gain: 0.25 }); cue(1.7, 'alarm', { dur: 0.4, gain: 0.18 });
  }
  // 1 · two students, one locker
  {
    const st = cut(1), tw = w('two', 1), sa = w('same', 1), lo = w('locker', 1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.03, note: 'two name tags slide toward locker 0',
      draw(lt) {
        paper(); head('SAME LOCKER', lt, C.red, C.white, 0.02, 56);
        K.locker(540, 700, 1.5, 0, 0, lt > sa);
        const a = eio(seg(lt, tw, tw + 0.6)), b = eio(seg(lt, tw + 0.3, tw + 0.9));
        K.nameTag(lerp(-100, 270, a), 1090, 0.5, 'ANT', -0.06 * (1 - a), false);
        K.nameTag(lerp(1180, 810, b), 1090, 0.5, 'TAN', 0.06 * (1 - b), false);
        if (lt > lo) K.pill('LOCKER 0', 540, 1010, 44, C.yellow, C.ink, pop(lt, lo));
      } });
    cue(st, 'whoosh'); cue(st + tw, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + tw + 0.3, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + lo, 'pop', { gain: 0.3 });
  }
  // 2 · seven slots, ant -> slot 0
  {
    const st = cut(2), se = w('seven', 2), an = w('ant', 2), ze = w('zero', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'seven slots appear, ant jumps into slot 0',
      draw(lt) {
        K.memory(lt); head('7 SLOTS: 0 TO 6', lt, C.cyan, C.navy, se - 0.05, 56);
        const j = eio(seg(lt, ze - 0.1, ze + 0.5));
        K.hashTable({ vals: [j > 0.95 ? 'ant' : null, null, null, null, null, null, null], hi: j > 0.95 ? 0 : -1, sc: (i) => pop(lt, se + i * 0.05) });
        if (lt > an - 0.1 && j < 0.95) K.wordChip('ant', lerp(540, X(0), j), lerp(600, 720, j) - Math.sin(j * Math.PI) * 120, pop(lt, an - 0.1), true);
        if (lt > an) K.pill('ANT', 540, 460, 40, C.ink, C.white, 0);
      } });
    cue(st, 'whoosh'); cue(st + se, 'pop', { gain: 0.3 }); cue(st + an - 0.1, 'pop', { gain: 0.3 }); cue(st + ze, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + ze + 0.5, 'thud', { gain: 0.25 });
  }
  // 3a · tan: same letters, same sum 35
  {
    const st = cut(3), le = w('letters', 3), su = w('sum', 3), th = w('thirty', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'T A N tiles, 20 + 1 + 14, = 35',
      draw(lt) {
        paper(); head('TAN', lt, C.ink, C.white, 0.02, 56);
        [['T', 20], ['A', 1], ['N', 14]].forEach(([l, n], i) => {
          const a = pop(lt, 0.15 + i * 0.1);
          K.tile(270 + i * 270, 620, 0.85 * a, l, false);
          if (lt > le) K.pill(String(n), 270 + i * 270, 780, 52, C.cyan, C.navy, pop(lt, le + i * 0.1));
        });
        if (lt > su) K.pill('SAME SUM AS ANT', 540, 930, 44, C.white, C.ink, pop(lt, su));
        if (lt > th - 0.1) bigText('= 35', 540, 1100, 190, C.yellow, 0, pop(lt, th - 0.1));
      } });
    cue(st, 'whoosh'); [0.15, 0.25, 0.35].forEach((o) => cue(st + o, 'pop', { gain: 0.25 })); cue(st + le, 'pop', { gain: 0.3 }); cue(st + su, 'pop', { gain: 0.3 }); cue(st + th - 0.1, 'slam', { gain: 0.22 });
    // 3b · slot zero again: tan lands on the taken slot
    const s2 = Wd('and', 3) - 0.1, ze = Wd('zero', 3) - s2, ag = Wd('again', 3) - s2;
    add({ id: 'S05', at: s2, cam: [540, 800], zoom: 0.03, note: '35 mod 7 = 0: tan jumps to the slot ant holds, red',
      draw(lt) {
        K.memory(lt); head('35 ÷ 7: REMAINDER 0', lt, C.yellow, C.ink, 0.02, 52);
        const j = eio(seg(lt, ze - 0.05, ze + 0.5));
        K.hashTable({ vals: ['ant', null, null, null, null, null, null], red: j > 0.95 ? [0] : [] });
        K.wordChip('tan', lerp(540, X(0), j), lerp(600, 700, j) - Math.sin(j * Math.PI) * 110, 1, true);
        if (lt > ag) K.pill('TAKEN!', 540, 1130, 56, C.red, C.white, pop(lt, ag));
      } });
    cue(s2, 'whoosh'); cue(s2 + ze, 'slide', { dur: 0.5, gain: 0.25 }); cue(s2 + ag, 'alarm', { dur: 0.4, gain: 0.2 });
  }
  // 4 · overwrite: ant erased
  {
    const st = cut(4), wr = w('write', 4), er = w('erased', 4), go = w('good', 4);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.03, note: 'tan overwrites ant in slot 0; ant chip gets a red X',
      draw(lt) {
        K.memory(lt); head('OVERWRITTEN', lt, C.red, C.white, 0.02, 56);
        const d = eio(seg(lt, wr, wr + 0.4));
        K.hashTable({ vals: [d > 0.95 ? 'tan' : 'ant', null, null, null, null, null, null], hi: d > 0.95 ? 0 : -1, red: d > 0.95 ? [] : [0] });
        if (d < 0.95) K.wordChip('tan', X(0), lerp(700, 800, d), 1, true);
        if (lt > er) { K.wordChip('ant', 560, 640, pop(lt, er), false, true); K.redX(640, 615, 0.15 * pop(lt, er + 0.1), 1); }
        if (lt > go) K.pill('ANT IS GONE', 540, 1130, 56, C.red, C.white, pop(lt, go));
      } });
    cue(st, 'whoosh'); cue(st + wr + 0.3, 'thud', { gain: 0.25 }); cue(st + er + 0.1, 'slam', { gain: 0.2 }); cue(st + go, 'alarm', { dur: 0.4, gain: 0.2 });
  }
  // 5 · can't avoid: eight keys, seven slots
  {
    const st = cut(5), av = w('avoid', 5), no = w('no', 5), ei = w('eight', 5), se = w('seven', 5), sh = w('share', 5);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.03, note: 'full 7-slot table, an eighth key has no free slot',
      draw(lt) {
        K.memory(lt); head('CAN WE AVOID IT?', lt, C.white, C.ink, 0.02, 54);
        K.hashTable({ vals: FULL, red: lt > sh ? [0] : [] });
        if (lt > no) K.pill('NO', 540, 450, 70, C.red, C.white, pop(lt, no));
        if (lt > ei) K.pill('8 KEYS', 270, 570, 54, C.yellow, C.ink, pop(lt, ei));
        if (lt > se) K.pill('7 SLOTS', 810, 570, 54, C.cyan, C.navy, pop(lt, se));
        if (lt > ei) { const j = eio(seg(lt, sh - 0.1, sh + 0.5)); K.wordChip('tan', lerp(270, X(0), j), lerp(690, 720, j) - Math.sin(j * Math.PI) * 90, pop(lt, ei), true); }
        if (lt > sh + 0.5) K.pill('TWO SHARE A SLOT', 540, 1130, 48, C.red, C.white, pop(lt, sh + 0.5));
      } });
    cue(st, 'whoosh'); cue(st + no, 'slam', { gain: 0.2 }); cue(st + ei, 'pop', { gain: 0.3 }); cue(st + se, 'pop', { gain: 0.3 }); cue(st + sh - 0.1, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + sh + 0.5, 'alarm', { dur: 0.4, gain: 0.18 });
  }
  // 6 · the fix: a small list in each slot
  {
    const st = cut(6), fx = w('fix', 6), li = w('list', 6), va = w('value', 6);
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.03, note: 'table moves up, slot 0 gets a small list hanging under it',
      draw(lt) {
        K.memory(lt); head('THE FIX', lt, C.yellow, C.ink, fx - 0.1, 60);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null], hi: lt > li ? 0 : -1 });
        K.chainDown(0, ['ant'], { k: lt > li + 0.1 ? 1 : 0 });
        if (lt > li) K.pill('A SMALL LIST', 540, 1030, 52, C.white, C.ink, pop(lt, li));
        if (lt > va) K.pill('NOT ONE VALUE', 540, 1150, 44, C.cyan, C.navy, pop(lt, va));
      } });
    cue(st, 'whoosh'); cue(st + fx - 0.1, 'pop', { gain: 0.3 }); cue(st + li + 0.1, 'pop', { gain: 0.3 }); cue(st + va, 'pop', { gain: 0.25 });
  }
  // 7 · chaining: ant and tan together in slot 0
  {
    const st = cut(7), ch = w('chaining', 7), ta = w('tan', 7), to = w('together', 7);
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.03, note: 'tan links in under ant: a chain of two in slot 0',
      draw(lt) {
        K.memory(lt); head('CHAINING', lt, C.yellow, C.ink, ch - 0.1, 62);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null], hi: 0 });
        K.chainDown(0, ['ant', 'tan'], { k: 1 + seg(lt, ta, ta + 0.4), hi: lt > to ? 1 : -1 });
        if (lt > to) K.pill('BOTH KEPT', 540, 1090, 56, C.yellow, C.ink, pop(lt, to));
      } });
    cue(st, 'whoosh'); cue(st + ch - 0.1, 'pop', { gain: 0.3 }); cue(st + ta, 'slide', { dur: 0.4, gain: 0.25 }); cue(st + ta + 0.4, 'thud', { gain: 0.22 }); cue(st + to, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 8 · find tan: hash, open slot, walk the chain
  {
    const st = cut(8), fi = w('find', 8), ha = w('hash', 8), op = w('open', 8), wa = w('walk', 8), nx = w('chain', 8);
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.03, note: 'hash tan -> slot 0, check ant (no), then tan (yes)',
      draw(lt) {
        K.memory(lt); head('FIND TAN', lt, C.white, C.ink, fi - 0.1, 58);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null], hi: lt > op ? 0 : -1 });
        K.chainDown(0, ['ant', 'tan'], { hi: lt > nx ? 1 : lt > wa ? 0 : -1, hiLink: lt > nx ? 1 : -1 });
        if (lt > ha) K.pill('HASH(TAN) = 0', 700, 880, 40, C.cyan, C.navy, pop(lt, ha));
        if (lt > wa) K.pill('NOT TAN', 520, chainY(0), 40, C.white, C.ink, pop(lt, wa));
        if (lt > nx) { K.pill('FOUND IT', 520, chainY(1), 44, C.yellow, C.ink, pop(lt, nx)); }
      } });
    function chainY(j) { return K.chainY(j); }
    cue(st, 'whoosh'); cue(st + ha, 'pop', { gain: 0.3 }); cue(st + op, 'pop', { gain: 0.3 }); cue(st + wa, 'tock', { gain: 0.3 }); cue(st + nx, 'sparkle', { dur: 0.3, gain: 0.22 });
  }
  // 9 · collisions are normal
  {
    const st = cut(9), no = w('not', 9), nm = w('normal', 9);
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.03, note: 'several short chains in the table; BUG gets a red X, NORMAL lights up',
      draw(lt) {
        K.memory(lt); head('COLLISIONS', lt, C.white, C.ink, 0.02, 58);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null] });
        K.chainDown(0, ['ant', 'tan']); K.chainDown(3, ['cat', 'act']); K.chainDown(5, ['dog']);
        if (lt > no) { K.pill('BUG', 330, 1100, 56, C.white, C.ink, pop(lt, no)); K.redX(420, 1075, 0.15 * pop(lt, no + 0.1), 1); }
        if (lt > nm) K.pill('NORMAL', 760, 1100, 56, C.yellow, C.ink, pop(lt, nm));
      } });
    cue(st, 'whoosh'); cue(st + no, 'pop', { gain: 0.3 }); cue(st + no + 0.1, 'slam', { gain: 0.2 }); cue(st + nm, 'sparkle', { dur: 0.3, gain: 0.22 });
  }
  // 10 · short chains: O(1) on average
  {
    const st = cut(10), sh = w('short', 10), on = w('o', 10), av = w('average', 10);
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.03, note: 'short chains, O(1) on average',
      draw(lt) {
        K.memory(lt); head('SHORT CHAINS', lt, C.yellow, C.ink, sh - 0.1, 58);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null], hi: lt > on ? 3 : -1 });
        K.chainDown(0, ['ant', 'tan']); K.chainDown(2, ['bee']); K.chainDown(4, ['cat']); K.chainDown(6, ['ox']);
        if (lt > on - 0.1) bigText('O(1)', 540, 1060, 180, C.yellow, 0, pop(lt, on - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + on - 0.1, 'slam', { gain: 0.22 }); cue(st + av, 'pop', { gain: 0.3 });
  }
  // 11 · worst case: everything in one slot, O(n)
  {
    const st = cut(11), ev = w('every', 11), on = w('one', 11), sl = w('slows', 11);
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'every key piles into slot 0: one long red chain, O(n)',
      draw(lt) {
        K.memory(lt); head('ALL IN ONE SLOT', lt, C.red, C.white, ev - 0.2, 54);
        K.hashTable({ y: K.CH.TY, vals: [null, null, null, null, null, null, null], red: lt > on ? [0] : [] });
        K.chainDown(0, ['ant', 'tan', 'cat', 'dog', 'bee'], { k: seg(lt, ev, on + 0.6) * 5, s: 0.72, gap: 98, y0: 790, red: lt > on ? [0, 1, 2, 3, 4] : [] });
        if (lt > sl) bigText('O(n)', 720, 930, 190, C.red, 0, pop(lt, sl));
        if (lt > sl) K.pill('SLOW', 720, 1080, 52, C.red, C.white, pop(lt, sl + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + ev, 'slide', { dur: 0.8, gain: 0.25 }); cue(st + sl, 'alarm', { dur: 0.5, gain: 0.2 }); cue(st + sl + 0.05, 'slam', { gain: 0.22 });
  }
  // 12 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(12), tk = w('two', 12), ch = w('chain', 12), fo = w('follow', 12);
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('HASH COLLISION', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'TWO KEYS, ONE SLOT', lt < ch - 0.1, pop(lt, tk - 0.1), 52);
        K.stepCard(540, 710, 900, 2, 'CHAIN KEEPS BOTH', lt >= ch - 0.1 && lt < fo - 0.1, pop(lt, ch - 0.15), 52);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + ch - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 13 · loop: redraw frame 0 exactly
  {
    const st = cut(13);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

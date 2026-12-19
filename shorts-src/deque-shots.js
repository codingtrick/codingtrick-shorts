// DEQUE: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'WORKS AT BOTH ENDS';
const QX = K.Q.X, QY = K.Q.Y;
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');

/** frame 0 / loop drawing: B C D in the tube, A entering at the front (left) and E at the back (right) (u = slide progress) */
function hookDraw(u = 0) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 60, C.yellow, C.ink);
  K.queueTube();
  ['B', 'C', 'D'].forEach((c, i) => K.qTile(QX[i + 1], QY, c));
  K.qTile(lerp(20, QX[0], u), QY, 'A', { hi: true });
  K.qTile(lerp(1060, QX[4], u), QY, 'E', { hi: true });
  K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
  [QX[0], QX[4]].forEach((x) => { K.qChevron(x - 62, 930, 1, 0.6); K.qChevron(x + 62, 930, -1, 0.6); K.pill('IN + OUT', x, 1030, 40, C.ink, C.yellow); });
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const wx = (word, i, n = 0) => { const h = T.words.filter((x) => x.line === i && nrm(x.w) === word)[n]; if (!h) throw new Error(`exact word ${word} missing in line ${i}`); return h.s - cut(i); };
  const ends = () => { K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink); };
  const rowAt = (cs, o = {}) => cs.forEach(([c, i, ex]) => K.qTile(QX[i], QY, c, { ...(o.t || {}), ...(ex || {}) }));
  const PY = 1000;

  // 0 · hook
  {
    const qu = wx('queue', 0, 0), ca = w('cannot', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: A entering at the front, E at the back',
      draw(lt) {
        hookDraw(eio(seg(lt, 0.4, 1.1)));
        if (lt > qu - 0.1) K.pill('QUEUE: IN BACK, OUT FRONT', 540, 1130, 44, C.white, C.ink, pop(lt, qu - 0.1));
        if (lt > ca) K.redX(540, 760, 0.35 * pop(lt, ca), 1);
      } });
    cue(0.4, 'slide', { dur: 0.7, gain: 0.3 }); cue(1.1, 'thud', { gain: 0.3 }); cue(ca, 'slam', { gain: 0.22 });
  }
  // 1 · bus
  {
    const st = cut(1), fr = w('front', 1), ba = wx('back', 1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.03, note: 'bus with a door at the front and at the back',
      draw(lt) {
        paper(); head('A BUS', lt, C.ink, C.white);
        K.bus(540, PY, 1, { hiF: lt > fr, hiB: lt > ba });
        K.pill('FRONT DOOR', 270, PY - 330, 40, C.yellow, C.ink, pop(lt, fr));
        K.pill('BACK DOOR', 810, PY - 330, 40, C.yellow, C.ink, pop(lt, ba));
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop', { gain: 0.35 }); cue(st + ba, 'pop', { gain: 0.35 });
  }
  // 2 · passengers on and off
  {
    const st = cut(2), on = wx('on', 2), off = wx('off', 2), ei = w('either', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'one passenger boards at the front, one leaves by the back',
      draw(lt) {
        paper(); head(lt > ei - 0.1 ? 'EITHER DOOR' : 'ON AND OFF', lt, lt > ei - 0.1 ? C.yellow : C.ink, lt > ei - 0.1 ? C.ink : C.white, lt > ei - 0.1 ? ei - 0.1 : 0.02, 56);
        K.bus(540, PY, 1, { hiF: lt > on, hiB: lt > off });
        const a = eio(seg(lt, on, on + 0.7)), b = eio(seg(lt, off, off + 0.8));
        ctx.save(); ctx.globalAlpha = 1 - clamp((a - 0.6) / 0.4); K.qPerson(lerp(110, 215, a), PY + 10, 0.42, C.shirt, C.shirtShade); ctx.restore();
        ctx.save(); ctx.globalAlpha = clamp(b * 3); K.qPerson(lerp(870, 990, b), PY + 10, 0.42, C.pink, C.pinkDark); ctx.restore();
        K.qChevron(110, PY - 330, 1, 0.7, C.yellow, pop(lt, on)); K.qChevron(970, PY - 330, 1, 0.7, C.yellow, pop(lt, off));
      } });
    cue(st, 'whoosh'); cue(st + on, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + off, 'slide', { dur: 0.6, gain: 0.25 });
  }
  // 3 · name
  {
    const st = cut(3), de = w('deque', 3), db = w('double', 3), dk = wx('deck', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'tube with both ends open; DEQUE = double-ended queue, said deck',
      draw(lt) {
        K.memory(lt); head('DEQUE', lt, C.yellow, C.ink, 0.02, 64);
        K.queueTube(); ends();
        [QX[0], QX[4]].forEach((x) => { K.qChevron(x - 62, 930, 1, 0.6, C.yellow, pop(lt, de)); K.qChevron(x + 62, 930, -1, 0.6, C.yellow, pop(lt, de)); });
        rowAt([['A', 1], ['B', 2], ['C', 3]], {});
        if (lt > db - 0.1) K.pill('DOUBLE-ENDED QUEUE', 540, 1050, 52, C.cyan, C.navy, pop(lt, db - 0.1));
        if (lt > dk) bigText('"DECK"', 540, 1170, 120, C.yellow, 0, pop(lt, dk));
      } });
    cue(st, 'whoosh'); cue(st + de, 'pop', { gain: 0.35 }); cue(st + db - 0.1, 'pop', { gain: 0.3 }); cue(st + dk, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 4 · push A front, E back
  {
    const st = cut(4), tb = wx('b', 4), tc = wx('c', 4), td = wx('d', 4), ta = wx('a', 4), te = wx('e', 4), dur = 0.7;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'B C D, then A pushed in at the front and E at the back',
      draw(lt) {
        K.memory(lt); head(lt > te - 0.1 ? 'PUSH BACK' : lt > ta - 0.1 ? 'PUSH FRONT' : 'START', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends();
        [['B', tb, 1], ['C', tc, 2], ['D', td, 3]].forEach(([c, t, i]) => { const a = pop(lt, t); if (a > 0) K.qTile(QX[i], QY, c, { sc: a }); });
        if (lt > ta) { const u = eo(seg(lt, ta, ta + dur)); K.qTile(lerp(-70, QX[0], u), QY, 'A', { hi: true }); }
        if (lt > te) { const u = eo(seg(lt, te, te + dur)); K.qTile(lerp(1150, QX[4], u), QY, 'E', { hi: true }); }
        K.qChevron(QX[0] - 10, 930, 1, 0.8, C.yellow, pop(lt, ta)); K.qChevron(QX[4] + 10, 930, -1, 0.8, C.yellow, pop(lt, te));
      } });
    cue(st, 'whoosh'); [tb, tc, td].forEach((t) => cue(st + t, 'pop', { gain: 0.25 }));
    [ta, te].forEach((t) => { cue(st + t, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + t + 0.7, 'thud', { gain: 0.3 }); });
  }
  // 5 · pop back (E), pop front (A)
  {
    const st = cut(5), p0 = wx('pop', 5, 0), p1 = wx('pop', 5, 1), le0 = wx('leaves', 5, 0), le1 = wx('leaves', 5, 1);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.02, note: 'E leaves at the back, A leaves at the front',
      draw(lt) {
        K.memory(lt); head(lt > p1 - 0.1 ? 'POP FRONT' : 'POP BACK', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends();
        const o1 = eio(seg(lt, p0 + 0.2, p0 + 0.9)), o2 = eio(seg(lt, p1 + 0.2, p1 + 0.9));
        ctx.save(); ctx.globalAlpha = 1 - 0.9 * o2; K.qTile(lerp(QX[0], -120, o2), QY, 'A', { hi: true }); ctx.restore();
        ['B', 'C', 'D'].forEach((c, i) => K.qTile(QX[i + 1], QY, c));
        ctx.save(); ctx.globalAlpha = 1 - 0.9 * o1; K.qTile(lerp(QX[4], 1200, o1), QY, 'E', { hi: true }); ctx.restore();
        K.qChevron(QX[4] + 10, 930, 1, 0.8, C.yellow, pop(lt, p0)); K.qChevron(QX[0] - 10, 930, -1, 0.8, C.yellow, pop(lt, p1));
        if (lt > le0) K.pill('E LEFT FROM THE BACK', 540, 1080, 44, C.ink, C.yellow, pop(lt, le0));
        if (lt > le1) K.pill('A LEFT FROM THE FRONT', 540, 1170, 44, C.ink, C.yellow, pop(lt, le1));
      } });
    cue(st, 'whoosh'); [p0, p1].forEach((t) => cue(st + t + 0.2, 'zip', { gain: 0.3 }));
  }
  // 6 · four moves
  {
    const st = cut(6), a0 = wx('push', 6, 0), a1 = wx('push', 6, 1), a2 = wx('pop', 6, 0), a3 = wx('pop', 6, 1), fo = w('four', 6);
    const LB = ['PUSH FRONT', 'PUSH BACK', 'POP FRONT', 'POP BACK'], AT = [a0, a1, a2, a3];
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.02, note: 'four step cards, each lights up when spoken',
      draw(lt) {
        paper(); head('FOUR MOVES', lt, C.ink, C.white, fo);
        LB.forEach((l, i) => K.stepCard(540, 520 + i * 170, 900, i + 1, l, lt > AT[i] - 0.05 && (i === 3 || lt < AT[i + 1] - 0.05), pop(lt, 0.05 + i * 0.1), 62));
      } });
    cue(st, 'whoosh'); AT.forEach((t) => cue(st + t, 'pop', { gain: 0.35 }));
  }
  // 7 · O(1)
  {
    const st = cut(7), li = w('linked', 7), ci = w('circular', 7), on = w('one', 7), ho = w('however', 7), ma = w('many', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'linked list or circular array: each move O(1) at any size',
      draw(lt) {
        K.memory(lt); head('EACH MOVE: O(1)', lt, C.yellow, C.ink, on - 0.15, 56);
        K.pill('LINKED LIST', 300, 470, 42, C.white, C.ink, pop(lt, li)); K.pill('CIRCULAR ARRAY', 770, 470, 42, C.white, C.ink, pop(lt, ci));
        K.queueTube(); rowAt([['A', 0, { hi: true }], ['B', 1], ['C', 2], ['D', 3], ['E', 4, { hi: true }]]);
        if (lt > on - 0.15) bigText('O(1)', 540, 1050, 190, C.yellow, 0, pop(lt, on - 0.15));
        if (lt > ho) K.pill('SAME SPEED AT ANY SIZE', 540, 1180, 44, C.white, C.ink, pop(lt, ho));
      } });
    cue(st, 'whoosh'); cue(st + li, 'pop', { gain: 0.3 }); cue(st + ci, 'pop', { gain: 0.3 }); cue(st + on - 0.15, 'slam', { gain: 0.22 }); cue(st + ho, 'pop', { gain: 0.3 });
  }
  // 8 · one end only = stack
  {
    const st = cut(8), us = w('use', 8), st2 = wx('stack', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.02, note: 'only the back end used: push and pop there = a stack',
      draw(lt) {
        K.memory(lt); head('ONE END ONLY', lt, C.cyan, C.navy, 0.02, 58);
        K.queueTube(); ends();
        rowAt([['A', 0], ['B', 1], ['C', 2], ['D', 3]]);
        const u = 0.5 - 0.5 * Math.cos(clamp((lt - us) / 1.6) * Math.PI * 2);
        K.qTile(lerp(1100, QX[4], u), QY, 'E', { hi: true });
        K.redX(QX[0] - 20, 975, 0.3 * pop(lt, us), 1);
        K.qChevron(QX[4] + 10, 930, 1, 0.8, C.yellow, 1); K.qChevron(QX[4] + 10, 990, -1, 0.8, C.yellow, 1);
        if (lt > st2 - 0.1) K.pill('STACK', 540, 1130, 60, C.yellow, C.ink, pop(lt, st2 - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + us + 0.2, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + st2, 'pop', { gain: 0.35 });
  }
  // 9 · back in, front out = queue
  {
    const st = cut(9), jo = w('join', 9), le = w('leave', 9), qu = wx('queue', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.02, note: 'join at the back, leave at the front = a queue',
      draw(lt) {
        K.memory(lt); head('BACK IN, FRONT OUT', lt, C.cyan, C.navy, 0.02, 52);
        K.queueTube(); ends();
        const j = eo(seg(lt, jo, jo + 0.7)), o = eio(seg(lt, le + 0.1, le + 0.8));
        ctx.save(); ctx.globalAlpha = 1 - 0.9 * o; K.qTile(lerp(QX[0], -120, o), QY, 'A', { hi: true }); ctx.restore();
        ['B', 'C', 'D'].forEach((c, i) => K.qTile(QX[i + 1], QY, c));
        K.qTile(lerp(1100, QX[4], j), QY, 'E', { hi: true });
        K.qChevron(QX[4] + 10, 930, -1, 0.8, C.yellow, pop(lt, jo)); K.qChevron(QX[0] - 10, 930, -1, 0.8, C.yellow, pop(lt, le));
        if (lt > qu - 0.1) K.pill('QUEUE', 540, 1130, 60, C.yellow, C.ink, pop(lt, qu - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + jo, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + le + 0.1, 'zip', { gain: 0.3 }); cue(st + qu, 'pop', { gain: 0.35 });
  }
  // 10 · uses
  {
    const st = cut(10), sl = w('sliding', 10), un = w('undo', 10), dq = w('deque', 10);
    const vals = [2, 5, 1, 8, 3, 7], X6 = [215, 345, 475, 605, 735, 865];
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.03, note: 'sliding window over numbers, undo history of edits',
      draw(lt) {
        K.memory(lt); head('WHERE IT IS USED', lt, C.ink, C.white, 0.02, 52);
        K.pill('SLIDING WINDOW', 540, 480, 46, C.cyan, C.navy, pop(lt, sl));
        vals.forEach((v, i) => { const a = pop(lt, sl + 0.05 + i * 0.05); if (a > 0) K.qTile(X6[i], 640, v, { w: 110, fs: 56, sc: a }); });
        const win = eio(0.5 - 0.5 * Math.cos(clamp((lt - sl) / 3.2) * Math.PI * 2));
        if (lt > sl) { ctx.save(); rr(lerp(X6[0], X6[3], win) - 75, 640 - 80, 380, 150, 26); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
        K.pill('UNDO HISTORY', 540, 850, 46, C.cyan, C.navy, pop(lt, un));
        ['EDIT 1', 'EDIT 2', 'EDIT 3'].forEach((e, i) => { const a = pop(lt, un + 0.05 + i * 0.12); if (a > 0) K.qTile(260 + i * 280, 1010, e, { w: 240, fs: 44, sc: a, hi: i === 2 && lt > dq }); });
        if (lt > dq) K.qChevron(540, 1130, -1, 0.7, C.yellow, pop(lt, dq));
      } });
    cue(st, 'whoosh'); cue(st + sl, 'pop', { gain: 0.3 }); cue(st + un, 'pop', { gain: 0.3 });
  }
  // 11 · common mistake: middle is slow in Python
  {
    const st = cut(11), mi = w('mistake', 11), md = wx('middle', 11), sw = wx('slow', 11), fa = wx('fast', 11), X7 = [210, 320, 430, 540, 650, 760, 870];
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.02, note: 'Python deque: middle index slow (red), both ends fast',
      draw(lt) {
        K.memory(lt); head('COMMON MISTAKE', lt, C.red, C.white, 0.02, 58);
        K.pill('PYTHON DEQUE', 540, 420, 44, C.cyan, C.navy, pop(lt, 0.05));
        X7.forEach((x, i) => K.qTile(x, QY, i, { w: 110, fs: 56, red: i === 3 && lt > md, hi: (i === 0 || i === 6) && lt > fa - 0.1 }));
        if (lt > md) K.ptr(X7[3], QY - 190, 'MIDDLE', pop(lt, md), C.red, C.white);
        if (lt > sw) K.pill('MIDDLE: SLOW', 540, 1000, 52, C.red, C.white, pop(lt, sw));
        if (lt > fa - 0.1) K.pill('ENDS: FAST', 540, 1110, 52, C.yellow, C.ink, pop(lt, fa - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + md, 'pop', { gain: 0.3 }); cue(st + sw, 'alarm', { dur: 0.5, gain: 0.2 }); cue(st + fa - 0.1, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 12 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(12), bo = w('both', 12), on = w('one', 12), fo = w('follow', 12);
    add({ id: 'S13', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('DEQUE', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'BOTH ENDS', lt < on - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'O(1) EACH MOVE', lt >= on - 0.1 && lt < fo - 0.1, pop(lt, on - 0.15), 56);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + on - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 13 · loop
  {
    const st = cut(13);
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

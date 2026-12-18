// WHAT IS A QUEUE: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'FIRST IN, FIRST OUT';
const QX = K.Q.X, QY = K.Q.Y;
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');

/** frame 0 / loop drawing: A B C D in line, E joining at the back (u = how far E has slid in) */
function hookDraw(u = 0, nocut = 0) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 60, C.yellow, C.ink);
  K.queueTube();
  ['A', 'B', 'C', 'D'].forEach((c, i) => K.qTile(QX[i], QY, c, { hi: i === 0 }));
  K.qTile(lerp(1075, QX[4], u), QY, 'E', { hi: true });
  K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
  K.qChevron(QX[0], 930, -1, 0.8); K.pill('OUT', QX[0], 1030, 40, C.ink, C.yellow);
  K.qChevron(QX[4], 930, -1, 0.8); K.pill('IN', QX[4], 1030, 40, C.ink, C.yellow);
  if (nocut > 0) { K.redX(540, QY, 0.3 * nocut, 1); K.pill('NO CUTTING', 540, 1130, 54, C.red, C.white, nocut); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const wx = (word, i, n = 0) => { const h = T.words.filter((x) => x.line === i && nrm(x.w) === word)[n]; if (!h) throw new Error(`exact word ${word} missing in line ${i}`); return h.s - cut(i); };
  const row = (items, o = {}) => items.forEach((c, i) => c != null && K.qTile(o.x ? o.x[i] : QX[i], o.y ?? QY, c, { hi: o.hi === i, ...(o.t || {}) }));

  // 0 · hook
  {
    const ne = w('newest', 0), cu = w('cut', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: queue mid-action, E joins at the back',
      draw(lt) {
        hookDraw(eio(seg(lt, 0.4, 1.1)), lt > cu ? 1 : 0);
        if (lt > ne - 0.1 && lt < cu) K.pill('NEWEST ITEM = LAST', 540, 1130, 50, C.white, C.ink, pop(lt, ne - 0.1));
      } });
    cue(0.4, 'slide', { dur: 0.7, gain: 0.3 }); cue(1.1, 'thud', { gain: 0.3 }); cue(cu, 'slam', { gain: 0.25 });
  }
  // person line scene
  const PX = [640, 480, 320, 160], PS = 0.95, PY = 1080;
  const shirts = [[C.shirt, C.shirtShade], [C.pink, C.pinkDark], [C.leaf, '#4A9558'], ['#B58AD6', '#9568B8']];
  const people = (lt, o = {}) => {
    PX.forEach((x, i) => {
      const k = o.served === i ? o.walk : 0;
      K.qPerson(x + (o.shift ? o.shift(i) : 0) + k * 120, PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1, hi: o.hi === i });
    });
  };
  // 1 · ticket counter
  {
    const st = cut(1), pe = w('people', 1), tk = w('ticket', 1);
    add({ id: 'S02', at: st, cam: [540, 820], zoom: 0.03, note: 'four people in line at a ticket booth',
      draw(lt) {
        paper(); head('TICKET LINE', lt, C.ink, C.white);
        K.ticketBooth(880, PY, 0.85);
        [0, 1, 2, 3].forEach((i) => { const a = pop(lt, 0.15 + (pe - 0.15) * 0 + i * 0.22); if (a > 0) { ctx.save(); ctx.translate(PX[i], PY); ctx.scale(a, a); ctx.translate(-PX[i], -PY); K.qPerson(PX[i], PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1 }); ctx.restore(); } });
      } });
    cue(st, 'whoosh'); [0.15, 0.37, 0.59, 0.81].forEach((t) => cue(st + t, 'pop', { gain: 0.25 }));
  }
  // 2 · first served first
  {
    const st = cut(2), fi = w('arrived', 2), sv = w('served', 2);
    add({ id: 'S03', at: st, cam: [540, 820], zoom: 0.03, note: 'person 1 goes to the booth and gets the ticket first',
      draw(lt) {
        paper(); head(lt > sv - 0.1 ? 'FIRST COME, FIRST SERVED' : 'WHO GOES FIRST?', lt, lt > sv - 0.1 ? C.yellow : C.ink, lt > sv - 0.1 ? C.ink : C.white, lt > sv - 0.1 ? sv - 0.1 : 0.02, 52);
        K.ticketBooth(880, PY, 0.85);
        const walk = eio(seg(lt, sv, sv + 0.6));
        people(lt, { hi: lt > fi ? 0 : -1, served: 0, walk: walk * 0.55 });
        if (walk > 0.9) K.ticketCard(880, 925, pop(lt, sv + 0.55), -0.1);
      } });
    cue(st, 'whoosh'); cue(st + fi, 'pop', { gain: 0.3 }); cue(st + sv + 0.6, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 3 · two ends
  {
    const st = cut(3), te = w('two', 3), ba = wx('back', 3), fr = wx('front', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'empty queue tube: BACK then FRONT light up',
      draw(lt) {
        K.memory(lt); head('TWO ENDS', lt, C.cyan, C.navy);
        K.queueTube();
        const bar = (x, a, lbl, ly) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; rr(x - 12, QY - 100, 24, 200, 12); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); K.pill(lbl, x, ly, 46, C.yellow, C.ink, a); };
        bar(1010, pop(lt, ba), 'BACK', 590); bar(70, pop(lt, fr), 'FRONT', 590);
        if (lt > ba) { K.qChevron(870, 930, -1, 0.9, C.yellow, pop(lt, ba)); K.pill('JOIN HERE', 870, 1040, 40, C.white, C.ink, pop(lt, ba + 0.1)); }
        if (lt > fr) { K.qChevron(210, 930, -1, 0.9, C.yellow, pop(lt, fr)); K.pill('LEAVE HERE', 210, 1040, 40, C.white, C.ink, pop(lt, fr + 0.1)); }
      } });
    cue(st, 'whoosh'); cue(st + ba, 'pop', { gain: 0.35 }); cue(st + fr, 'pop', { gain: 0.35 });
  }
  // 4 · enqueue A B C
  {
    const st = cut(4), eq = w('enqueue', 4), ta = wx('a', 4), tb = wx('b', 4), tc = wx('c', 4);
    const at = [ta, tb, tc], dur = 0.75;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'A, B, C slide in from the back and settle toward the front',
      draw(lt) {
        K.memory(lt); head(lt > eq - 0.1 ? 'ENQUEUE = ADD AT BACK' : 'ADD AT THE BACK', lt, C.yellow, C.ink, lt > eq - 0.1 ? eq - 0.1 : 0.02, 52);
        K.queueTube(); K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
        ['A', 'B', 'C'].forEach((c, i) => {
          if (lt < at[i]) return; const u = eo(seg(lt, at[i], at[i] + dur));
          K.qTile(lerp(1090, QX[i], u), QY, c, { hi: u < 1 || i === 2 });
        });
        if (lt > eq) K.qChevron(QX[4], 930, -1, 0.8, C.yellow, pop(lt, eq));
      } });
    cue(st, 'whoosh'); at.forEach((t) => { cue(st + t, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + t + 0.75, 'thud', { gain: 0.3 }); });
  }
  // 5 · dequeue A
  {
    const st = cut(5), dq = w('dequeue', 5), lv = w('leaves', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.02, note: 'A leaves the front, B and C step forward',
      draw(lt) {
        K.memory(lt); head(lt > dq - 0.1 ? 'DEQUEUE = REMOVE FROM FRONT' : 'REMOVE FROM THE FRONT', lt, C.yellow, C.ink, lt > dq - 0.1 ? dq - 0.1 : 0.02, 46);
        K.queueTube(); K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
        const o = eio(seg(lt, dq + 0.15, dq + 0.75)), sh = eio(seg(lt, dq + 0.55, dq + 1.0));
        ctx.save(); ctx.globalAlpha = 1 - o * 0.9; K.qTile(lerp(QX[0], -120, o), QY, 'A', { hi: true }); ctx.restore();
        K.qTile(lerp(QX[1], QX[0], sh), QY, 'B'); K.qTile(lerp(QX[2], QX[1], sh), QY, 'C');
        if (lt > dq) K.qChevron(QX[0], 930, -1, 0.8, C.yellow, pop(lt, dq));
        if (lt > lv) K.pill('A LEFT FIRST', 540, 1130, 52, C.ink, C.yellow, pop(lt, lv));
      } });
    cue(st, 'whoosh'); cue(st + dq + 0.15, 'zip', { gain: 0.3 }); cue(st + dq + 0.9, 'tock', { gain: 0.3 });
  }
  // 6 · same order
  {
    const st = cut(6), tb = wx('b', 6), tc = wx('c', 6), sm = w('same', 6);
    const X3 = [380, 540, 700];
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.03, note: 'joined A B C, left A B C',
      draw(lt) {
        K.memory(lt); head('SAME ORDER', lt, C.cyan, C.navy);
        K.pill('JOINED', 540, 520, 44, C.white, C.ink); row(['A', 'B', 'C'], { x: X3, y: 640, t: { w: 140, fs: 76 } });
        K.pill('LEFT', 540, 830, 44, C.white, C.ink);
        const at = [0.2, tb, tc];
        ['A', 'B', 'C'].forEach((c, i) => { const u = pop(lt, at[i]); if (u > 0) K.qTile(X3[i], 950, c, { w: 140, fs: 76, hi: true, sc: u }); });
        if (lt > sm) K.tick(880, 800, pop(lt, sm));
      } });
    cue(st, 'whoosh'); [0.2, tb, tc].forEach((t) => cue(st + t, 'pop', { gain: 0.35 })); cue(st + sm, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 7 · FIFO
  {
    const st = cut(7), ru = w('rule', 7), ou = w('out', 7), fa = w('fair', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'FIFO label, first in = first out, fair tick',
      draw(lt) {
        K.memory(lt); head(CLAIM, lt, C.yellow, C.ink, 0.02, 54);
        K.queueTube(); row(['A', 'B', 'C', 'D'], { hi: 0 });
        K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[3], 590, 42, C.white, C.ink);
        if (lt > ru) bigText('FIFO', 540, 1050, 200, C.yellow, 0, pop(lt, ru));
        if (lt > ou - 0.1) K.pill('OUT FIRST', QX[0], 880, 40, C.ink, C.yellow, pop(lt, ou - 0.1));
        if (lt > fa) K.tick(900, 1050, pop(lt, fa));
      } });
    cue(st, 'whoosh'); cue(st + ru, 'slam', { gain: 0.25 }); cue(st + fa, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 8 · stack vs queue
  {
    const st = cut(8), op = w('opposite', 8), la = w('last', 8), fi = Wd('first', 8) - cut(8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.02, note: 'stack: C out first. queue: A out first',
      draw(lt) {
        K.memory(lt);
        K.pill('STACK', 270, 470, 50, C.cyan, C.navy, pop(lt, 0.05)); K.pill('QUEUE', 790, 470, 50, C.white, C.ink, pop(lt, op));
        K.stackTube(270, 580, 1090, 300);
        [['A', 1010], ['B', 878], ['C', 746]].forEach(([c, y]) => K.stackItem(270, y, c, { w: 250, mem: true, fs: 76, hi: c === 'C' && lt > la - 0.1 }));
        if (lt > op) {
          const x0 = 565, x1 = 1010; ctx.save(); ctx.beginPath(); [760 - 84, 760 + 84].forEach((y) => { ctx.moveTo(x0, y); ctx.lineTo(x1, y); }); ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
          ['A', 'B', 'C'].forEach((c, i) => K.qTile(660 + i * 150, 760, c, { w: 120, fs: 70, hi: c === 'A' && lt > fi - 0.1 }));
        }
        if (lt > la) K.pill('C OUT FIRST', 270, 1180, 42, C.yellow, C.ink, pop(lt, la));
        if (lt > fi) K.pill('A OUT FIRST', 790, 1000, 42, C.yellow, C.ink, pop(lt, fi));
      } });
    cue(st, 'whoosh'); cue(st + op, 'pop', { gain: 0.35 }); cue(st + la, 'thud', { gain: 0.3 }); cue(st + fi, 'thud', { gain: 0.3 });
  }
  // 9 · peek
  {
    const st = cut(9), pk = w('peek', 9), rm = w('removing', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.03, note: 'magnifier looks at A; nothing is removed',
      draw(lt) {
        K.memory(lt); head(lt > pk - 0.1 ? 'PEEK = LOOK ONLY' : 'PEEK AT THE FRONT', lt, C.yellow, C.ink, 0.02, 54);
        K.queueTube(); K.pill('FRONT', QX[0], 590, 42, C.white, C.ink);
        row(['A', 'B', 'C', 'D'], { hi: lt > pk ? 0 : -1 });
        const m = pop(lt, pk - 0.1); K.magnifier(lerp(560, 150, eo(seg(lt, pk - 0.1, pk + 0.4))), lerp(1000, 760, eo(seg(lt, pk - 0.1, pk + 0.4))), m * 0.9);
        if (lt > rm) K.pill('NOTHING REMOVED', 540, 1130, 50, C.ink, C.white, pop(lt, rm));
      } });
    cue(st, 'whoosh'); cue(st + pk, 'pop', { gain: 0.4 }); cue(st + rm, 'tock', { gain: 0.3 });
  }
  // 10 · printers and servers
  {
    const st = cut(10), pr = w('printers', 10), se = w('servers', 10), wa = w('waiting', 10), sk = w('skipped', 10);
    const X4 = [440, 600, 760, 920];
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: 'print jobs wait in a queue; J1 goes into the printer first',
      draw(lt) {
        K.memory(lt); head(lt > se ? 'WEB SERVER QUEUE' : 'PRINT QUEUE', lt, C.cyan, C.navy, 0.02, 56);
        const go = eio(seg(lt, wa, wa + 0.7));
        K.printer(190, QY + 100, 0.95, eo(seg(lt, wa + 0.5, wa + 1.2)), go > 0.5);
        ctx.save(); ctx.beginPath(); [QY - 84, QY + 84].forEach((y) => { ctx.moveTo(300, y); ctx.lineTo(1010, y); }); ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
        ['J1', 'J2', 'J3', 'J4'].forEach((c, i) => {
          const x = i === 0 ? lerp(X4[0], 190, go) : lerp(X4[i], X4[i - 1], go);
          ctx.save(); if (i === 0) ctx.globalAlpha = 1 - 0.85 * go; K.qTile(x, QY, c, { w: 130, fs: 62, hi: i === 0 }); ctx.restore();
        });
        if (lt > sk) K.pill('NO JOB SKIPPED', 540, 1130, 52, C.yellow, C.ink, pop(lt, sk));
      } });
    cue(st, 'whoosh'); cue(st + wa + 0.2, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + wa + 0.9, 'sparkle', { dur: 0.3, gain: 0.2 }); cue(st + sk, 'pop', { gain: 0.35 });
  }
  // 11 · plain array: remove from front shifts everything
  {
    const st = cut(11), rm = w('removing', 11), sh = w('shifts', 11), ev = w('every', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'array: A removed, B C D E each jump one cell left (4 moves)',
      draw(lt) {
        K.memory(lt); head('COMMON MISTAKE', lt, C.red, C.white);
        K.pill('PLAIN ARRAY', 540, 560, 44, C.cyan, C.navy, pop(lt, 0.05));
        [0, 1, 2, 3, 4].forEach((i) => { ctx.save(); rr(QX[i] - 75, QY - 65, 150, 122, 24); ctx.setLineDash([18, 14]); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.restore(); });
        const out = eio(seg(lt, rm, rm + 0.4));
        ctx.save(); ctx.globalAlpha = 1 - out; K.qTile(QX[0], QY, 'A', { hi: true, sc: 1 - 0.2 * out }); ctx.restore();
        ['B', 'C', 'D', 'E'].forEach((c, k) => { const u = eio(seg(lt, sh + k * 0.22, sh + k * 0.22 + 0.4)); K.qTile(lerp(QX[k + 1], QX[k], u), QY, c, { red: u > 0 && u < 1 }); if (u > 0 && u < 1) K.jump(QX[k + 1], QY - 90, QX[k], QY - 90, u, C.red, 70); });
        if (lt > ev) K.pill('4 MOVES FOR 1 REMOVE', 540, 1000, 50, C.red, C.white, pop(lt, ev));
      } });
    cue(st, 'whoosh'); cue(st + rm, 'pop', { gain: 0.3 }); [0, 1, 2, 3].forEach((k) => cue(st + sh + k * 0.22, 'tock', { gain: 0.3 })); cue(st + ev, 'alarm', { dur: 0.5, gain: 0.2 });
  }
  // 12 · linked list / circular buffer: move a marker instead
  {
    const st = cut(12), lk = w('linked', 12), bo = w('both', 12), on = w('one', 12);
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.03, note: 'nothing shifts: the FRONT marker just moves to B; O(1)',
      draw(lt) {
        K.memory(lt); head(lt > bo - 0.1 ? 'MOVE A MARKER' : 'NO SHIFTING', lt, C.cyan, C.navy, lt > bo - 0.1 ? bo - 0.1 : 0.02, 56);
        row(['A', 'B', 'C', 'D', 'E']);
        const mv = eio(seg(lt, bo - 0.1, bo + 0.4));
        ctx.save(); ctx.globalAlpha = 1 - 0.65 * mv; K.qTile(QX[0], QY, 'A', {}); ctx.restore();
        K.ptr(lerp(QX[0], QX[1], mv), QY - 150, 'FRONT', pop(lt, 0.3));
        if (lt > lk) K.pill('LINKED LIST OR CIRCULAR BUFFER', 540, 950, 38, C.white, C.ink, pop(lt, lk));
        if (lt > on - 0.15) bigText('O(1)', 540, 1090, 170, C.yellow, 0, pop(lt, on - 0.15));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.3 }); cue(st + bo, 'slide', { dur: 0.4, gain: 0.25 }); cue(st + on - 0.15, 'slam', { gain: 0.22 });
  }
  // 13 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), de = w('dequeue', 13), fo = w('follow', 13);
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('WHAT IS A QUEUE', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'ENQUEUE: BACK', lt < de - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'DEQUEUE: FRONT', lt >= de - 0.1 && lt < fo - 0.1, pop(lt, de - 0.15), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + de - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop: the opening drawing exactly
  {
    const st = cut(14);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

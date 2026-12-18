// QUEUE ENQUEUE AND DEQUEUE: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'ADD BACK, REMOVE FRONT';
const QX = K.Q.X, QY = K.Q.Y;
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');

/** frame 0 / loop drawing: the line moves half a slot: A leaves at the front, F joins at the back. p = 0.5 is the frame-0 pose */
function hookDraw(p = 0.5) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 56, C.yellow, C.ink);
  K.queueTube();
  ['A', 'B', 'C', 'D', 'E', 'F'].forEach((c, i) => {
    const x = QX[0] + i * 170 - p * 170;
    const a = clamp(Math.min((x - 30) / 110, (1010 - x) / 110), 0, 1);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; K.qTile(x, QY, c, { hi: i === 1 }); ctx.restore();
  });
  K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
  K.qChevron(QX[0], 930, -1, 0.8); K.pill('DEQUEUE', QX[0], 1030, 38, C.ink, C.yellow);
  K.qChevron(QX[4], 930, -1, 0.8); K.pill('ENQUEUE', QX[4], 1030, 38, C.ink, C.yellow);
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
  const ends = (lt, back = true) => { K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); if (back) K.pill('BACK', QX[4], 590, 42, C.white, C.ink); };

  // 0 · hook: the line is mid-move, A leaving, F joining
  {
    const sa = w('same', 0), en = w('end', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: queue mid-action, A leaves at the front while F joins at the back',
      draw(lt) {
        hookDraw(0.5 + 0.5 * eio(seg(lt, 0.2, 1.1)));
        if (lt > sa - 0.1 && lt < en + 0.8) K.pill('TWO DIFFERENT ENDS', 540, 1130, 48, C.white, C.ink, pop(lt, sa - 0.1));
      } });
    cue(0.2, 'slide', { dur: 0.9, gain: 0.3 }); cue(1.1, 'thud', { gain: 0.3 }); cue(sa - 0.1, 'pop', { gain: 0.3 });
  }
  // 1 · coffee shop line
  const PX = [640, 480, 320, 160], PS = 0.95, PY = 1080;
  const shirts = [[C.shirt, C.shirtShade], [C.pink, C.pinkDark], [C.leaf, '#4A9558'], ['#B58AD6', '#9568B8']];
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 820], zoom: 0.03, note: 'three people wait at a coffee counter',
      draw(lt) {
        paper(); head('COFFEE SHOP LINE', lt, C.ink, C.white, 0.02, 54);
        K.ticketBooth(880, PY, 0.85, 'COFFEE');
        [0, 1, 2].forEach((i) => { const a = pop(lt, 0.15 + i * 0.22); if (a > 0) { ctx.save(); ctx.translate(PX[i], PY); ctx.scale(a, a); ctx.translate(-PX[i], -PY); K.qPerson(PX[i], PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1 }); ctx.restore(); } });
      } });
    cue(st, 'whoosh'); [0.15, 0.37, 0.59].forEach((t) => cue(st + t, 'pop', { gain: 0.25 }));
  }
  // 2 · new people join at the back, the front gets served
  {
    const st = cut(2), jo = w('join', 2), ba = w('back', 2), sv = w('served', 2);
    add({ id: 'S03', at: st, cam: [540, 820], zoom: 0.03, note: 'a 4th person joins at the back; person 1 is served at the front',
      draw(lt) {
        paper(); head(lt > sv - 0.3 ? 'FRONT IS SERVED' : 'NEW PEOPLE JOIN AT THE BACK', lt, lt > sv - 0.3 ? C.yellow : C.ink, lt > sv - 0.3 ? C.ink : C.white, lt > sv - 0.3 ? sv - 0.3 : 0.02, 46);
        K.ticketBooth(880, PY, 0.85, 'COFFEE');
        const wk = eio(seg(lt, jo - 0.1, jo + 0.8)), sw = eio(seg(lt, sv - 0.1, sv + 0.6));
        [0, 1, 2].forEach((i) => K.qPerson(PX[i] + (i === 0 ? sw * 66 : 0), PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1, hi: i === 0 && lt > sv - 0.2 }));
        K.qPerson(lerp(-120, PX[3], wk), PY, PS, shirts[3][0], shirts[3][1], { badge: 4, hi: wk > 0.95 && lt < sv - 0.2 });
        if (lt > ba) K.pill('BACK', PX[3], 1130, 38, C.white, C.ink, pop(lt, ba));
        if (lt > sv - 0.2) K.pill('FRONT', PX[0], 1130, 38, C.white, C.ink, pop(lt, sv - 0.2));
      } });
    cue(st, 'whoosh'); cue(st + jo, 'slide', { dur: 0.7, gain: 0.25 }); cue(st + sv, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 3 · enqueue A B C
  {
    const st = cut(3), eq = w('enqueue', 3), ta = wx('a', 3), tb = wx('b', 3), tc = wx('c', 3);
    const at = [ta, tb, tc], dur = 0.75;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'A, B, C slide in from the back and settle toward the front',
      draw(lt) {
        K.memory(lt); head(lt > eq - 0.1 ? 'ENQUEUE = ADD AT BACK' : 'ADD AT THE BACK', lt, C.yellow, C.ink, lt > eq - 0.1 ? eq - 0.1 : 0.02, 52);
        K.queueTube(); ends(lt);
        ['A', 'B', 'C'].forEach((c, i) => {
          if (lt < at[i]) return; const u = eo(seg(lt, at[i], at[i] + dur));
          K.qTile(lerp(1090, QX[i], u), QY, c, { hi: u < 1 || i === 2 });
        });
        if (lt > eq) K.qChevron(QX[4], 930, -1, 0.8, C.yellow, pop(lt, eq));
      } });
    cue(st, 'whoosh'); at.forEach((t) => { cue(st + t, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + t + 0.75, 'thud', { gain: 0.3 }); });
  }
  // 4 · the line reads A B C, A at the front
  {
    const st = cut(4), fr = wx('front', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.03, note: 'A B C in line, A lights up as the front',
      draw(lt) {
        K.memory(lt); head('LINE: A, B, C', lt, C.cyan, C.navy, 0.02, 58);
        K.queueTube(); ends(lt); row(['A', 'B', 'C'], { hi: lt > fr - 0.1 ? 0 : -1 });
        if (lt > fr - 0.1) { K.qChevron(QX[0], 930, -1, 0.8, C.yellow, pop(lt, fr - 0.1)); K.pill('A = FRONT', QX[0], 1030, 40, C.ink, C.yellow, pop(lt, fr - 0.1)); }
      } });
    cue(st, 'whoosh'); cue(st + fr - 0.1, 'pop', { gain: 0.35 });
  }
  // 5 · dequeue defined
  {
    const st = cut(5), fr = w('front', 5), dq = w('dequeue', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.03, note: 'remove-from-front label; chevron out at the front',
      draw(lt) {
        K.memory(lt); head(lt > dq - 0.1 ? 'DEQUEUE = REMOVE FROM FRONT' : 'REMOVE FROM THE FRONT', lt, C.yellow, C.ink, lt > dq - 0.1 ? dq - 0.1 : 0.02, 44);
        K.queueTube(); ends(lt); row(['A', 'B', 'C'], { hi: 0 });
        if (lt > fr) { K.qChevron(QX[0], 930, -1, 0.8, C.yellow, pop(lt, fr)); K.pill('OUT', QX[0], 1030, 40, C.ink, C.yellow, pop(lt, fr)); }
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop', { gain: 0.3 }); cue(st + dq, 'pop', { gain: 0.35 });
  }
  // 6 · dequeue once: A leaves
  {
    const st = cut(6), lv = w('leaves', 6), ar = w('arrived', 6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.02, note: 'A leaves the front, B and C step forward',
      draw(lt) {
        K.memory(lt); head('DEQUEUE ONCE', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends(lt);
        const o = eio(seg(lt, lv - 0.1, lv + 0.6)), sh = eio(seg(lt, lv + 0.35, lv + 0.85));
        ctx.save(); ctx.globalAlpha = 1 - o * 0.9; K.qTile(lerp(QX[0], -120, o), QY, 'A', { hi: true }); ctx.restore();
        K.qTile(lerp(QX[1], QX[0], sh), QY, 'B'); K.qTile(lerp(QX[2], QX[1], sh), QY, 'C');
        K.qChevron(QX[0], 930, -1, 0.8, C.yellow, 1);
        if (lt > ar) K.pill('A ARRIVED FIRST', 540, 1130, 50, C.ink, C.yellow, pop(lt, ar));
      } });
    cue(st, 'whoosh'); cue(st + lv - 0.1, 'zip', { gain: 0.3 }); cue(st + lv + 0.85, 'tock', { gain: 0.3 }); cue(st + ar, 'pop', { gain: 0.3 });
  }
  // 7 · dequeue again: B leaves
  {
    const st = cut(7), lv = w('leaves', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.02, note: 'B leaves, C steps to the front',
      draw(lt) {
        K.memory(lt); head('DEQUEUE AGAIN', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends(lt);
        const o = eio(seg(lt, lv - 0.1, lv + 0.6)), sh = eio(seg(lt, lv + 0.35, lv + 0.85));
        ctx.save(); ctx.globalAlpha = 1 - o * 0.9; K.qTile(lerp(QX[0], -120, o), QY, 'B', { hi: true }); ctx.restore();
        K.qTile(lerp(QX[1], QX[0], sh), QY, 'C', { hi: sh > 0.95 });
        K.qChevron(QX[0], 930, -1, 0.8, C.yellow, 1);
        if (sh > 0.95) K.pill('C IS THE FRONT NOW', 540, 1130, 48, C.ink, C.white, pop(lt, lv + 0.85));
      } });
    cue(st, 'whoosh'); cue(st + lv - 0.1, 'zip', { gain: 0.3 }); cue(st + lv + 0.85, 'tock', { gain: 0.3 });
  }
  // 8 · peek
  {
    const st = cut(8), pk = w('peek', 8), no = w('nothing', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'magnifier looks at the front; nothing is removed',
      draw(lt) {
        K.memory(lt); head(lt > pk - 0.1 ? 'PEEK = LOOK ONLY' : 'PEEK AT THE FRONT', lt, C.yellow, C.ink, 0.02, 54);
        K.queueTube(); ends(lt); row(['C'], { hi: lt > pk ? 0 : -1 });
        const m = pop(lt, pk - 0.1); K.magnifier(lerp(560, 190, eo(seg(lt, pk - 0.1, pk + 0.4))), lerp(1000, 760, eo(seg(lt, pk - 0.1, pk + 0.4))), m * 0.9);
        if (lt > no) K.pill('NOTHING REMOVED', 540, 1130, 50, C.ink, C.white, pop(lt, no));
      } });
    cue(st, 'whoosh'); cue(st + pk, 'pop', { gain: 0.4 }); cue(st + no, 'tock', { gain: 0.3 });
  }
  // 9 · enqueue D behind C
  {
    const st = cut(9), eq = w('enqueue', 9), be = w('behind', 9), nv = w('never', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.02, note: 'D slides in behind C, never in front',
      draw(lt) {
        K.memory(lt); head('ENQUEUE D', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends(lt); K.qTile(QX[0], QY, 'C');
        const u = eo(seg(lt, eq + 0.1, eq + 0.85));
        K.qTile(lerp(1090, QX[1], u), QY, 'D', { hi: true });
        K.qChevron(QX[4], 930, -1, 0.8, C.yellow, pop(lt, eq));
        if (lt > be) K.pill('D IS BEHIND C', 540, 1130, 50, C.ink, C.yellow, pop(lt, be));
        if (lt > nv) { K.pill('NEVER IN FRONT', 540, 1030, 46, C.red, C.white, pop(lt, nv)); }
      } });
    cue(st, 'whoosh'); cue(st + eq + 0.1, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + eq + 0.85, 'thud', { gain: 0.3 }); cue(st + nv, 'slam', { gain: 0.2 });
  }
  // 10 · underflow
  {
    const st = cut(10), er = w('error', 10), un = w('underflow', 10);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: 'empty queue; dequeue arrow hits nothing: red X, UNDERFLOW',
      draw(lt) {
        K.memory(lt); head(lt > er - 0.1 ? 'DEQUEUE ON EMPTY = ERROR' : 'EMPTY QUEUE', lt, lt > er - 0.1 ? C.red : C.cyan, lt > er - 0.1 ? C.white : C.navy, lt > er - 0.1 ? er - 0.1 : 0.02, 46);
        K.queueTube(); ends(lt);
        K.qChevron(QX[0], 930, -1, 0.8, C.yellow, 1); K.pill('DEQUEUE', QX[0], 1030, 38, C.ink, C.yellow);
        if (lt > er - 0.1) K.redX(540, QY, 0.5 * pop(lt, er - 0.1), 1);
        if (lt > un) K.pill('UNDERFLOW', 540, 1130, 56, C.red, C.white, pop(lt, un));
      } });
    cue(st, 'whoosh'); cue(st + er, 'slam', { gain: 0.22 }); cue(st + un, 'alarm', { dur: 0.5, gain: 0.2 });
  }
  // 11 · overflow
  {
    const st = cut(11), fu = w('full', 11), ov = w('overflows', 11), en = w('enqueue', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'five-slot queue full; one more item bounces off: OVERFLOW',
      draw(lt) {
        K.memory(lt); head('FIXED SIZE: 5 SLOTS', lt, C.cyan, C.navy, 0.02, 50);
        K.queueTube(); ends(lt); row(['A', 'B', 'C', 'D', 'E']);
        if (lt > fu) K.pill('FULL', 540, 960, 46, C.yellow, C.ink, pop(lt, fu));
        if (lt > en - 0.1) {
          const u = eo(seg(lt, en - 0.1, en + 0.5)), b = lt > ov ? eo(seg(lt, ov, ov + 0.3)) : 0;
          K.qTile(lerp(1180, 1012, u) + b * 25, QY, 'F', { red: lt > ov, w: 96, fs: 56 });
        }
        if (lt > ov) { K.pill('OVERFLOW', 540, 1130, 56, C.red, C.white, pop(lt, ov)); }
      } });
    cue(st, 'whoosh'); cue(st + fu, 'pop', { gain: 0.3 }); cue(st + ov, 'slam', { gain: 0.22 }); cue(st + ov + 0.1, 'alarm', { dur: 0.4, gain: 0.18 });
  }
  // 12 · linked list / circular buffer: each move touches one end
  {
    const st = cut(12), lk = w('linked', 12), ci = w('circular', 12), on = w('one', 12);
    const bar = (x, a, lbl, ly) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; rr(x - 12, QY - 100, 24, 200, 12); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); K.pill(lbl, x > 540 ? 840 : 240, ly, 40, C.yellow, C.ink, a); };
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.03, note: 'enqueue touches only the back bar, dequeue only the front bar',
      draw(lt) {
        K.memory(lt); head(lt > on - 0.1 ? 'ONE END EACH' : 'LINKED LIST OR CIRCULAR BUFFER', lt, C.cyan, C.navy, 0.02, lt > on - 0.1 ? 58 : 36);
        K.queueTube(); row(['A', 'B', 'C']);
        bar(1010, pop(lt, lk), 'ENQUEUE', 590); bar(70, pop(lt, ci), 'DEQUEUE', 590);
        if (lt > on) K.pill('NO SHIFTING', 540, 1130, 50, C.ink, C.yellow, pop(lt, on));
      } });
    cue(st, 'whoosh'); cue(st + lk, 'pop', { gain: 0.3 }); cue(st + ci, 'pop', { gain: 0.3 }); cue(st + on, 'tock', { gain: 0.3 });
  }
  // 13 · both O(1)
  {
    const st = cut(13), bo = w('both', 13), ti = w('time', 13);
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.03, note: 'two O(1) cards and a tick',
      draw(lt) {
        paper(); head('FAST', lt, C.yellow, C.ink, 0.02, 60);
        K.stepCard(540, 560, 900, 1, 'ENQUEUE: O(1)', lt < bo, pop(lt, 0.05), 62);
        K.stepCard(540, 770, 900, 2, 'DEQUEUE: O(1)', lt >= bo - 0.1, pop(lt, bo - 0.15), 62);
        if (lt > ti - 0.2) bigText('O(1)', 540, 1060, 190, C.yellow, 0, pop(lt, ti - 0.2));
        if (lt > ti) K.tick(900, 1060, pop(lt, ti));
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop', { gain: 0.3 }); cue(st + bo - 0.15, 'pop', { gain: 0.3 }); cue(st + ti - 0.2, 'slam', { gain: 0.22 }); cue(st + ti, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 14 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(14), de = w('dequeue', 14), fo = w('follow', 14);
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('ENQUEUE AND DEQUEUE', 540, 300, 54, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'ENQUEUE: BACK', lt < de - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'DEQUEUE: FRONT', lt >= de - 0.1 && lt < fo - 0.1, pop(lt, de - 0.15), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + de - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 15 · loop: the opening drawing exactly
  {
    const st = cut(15);
    add({ id: 'S16', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(0.5); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// QUEUE ENQUEUE AND DEQUEUE: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'BACK IN, FRONT OUT';
const QX = K.Q.X, QY = K.Q.Y;
const U0 = 0.4; // E is already sliding in at frame 0
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');

/** frame 0 / loop drawing: A B C D in line, E joining at the back (u = how far E has slid in) */
function hookDraw(u = U0, nomid = 0) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 60, C.yellow, C.ink);
  K.queueTube();
  ['A', 'B', 'C', 'D'].forEach((c, i) => K.qTile(QX[i], QY, c, { hi: i === 0 }));
  K.qTile(lerp(1075, QX[4], u), QY, 'E', { hi: true });
  K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink);
  K.qChevron(QX[0], 930, -1, 0.8); K.pill('OUT', QX[0], 1030, 40, C.ink, C.yellow);
  K.qChevron(QX[4], 930, -1, 0.8); K.pill('IN', QX[4], 1030, 40, C.ink, C.yellow);
  if (nomid > 0) { K.redX(QX[2], QY, 0.3 * nomid, 1); K.pill('NOT THE MIDDLE', 540, 1130, 54, C.red, C.white, nomid); }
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
  const ends = () => { K.pill('FRONT', QX[0], 590, 42, C.white, C.ink); K.pill('BACK', QX[4], 590, 42, C.white, C.ink); };

  // 0 · hook
  {
    const nv = wx('never', 0), mi = w('middle', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: queue mid-action, E joins at the back',
      draw(lt) {
        hookDraw(U0 + (1 - U0) * eio(seg(lt, 0.4, 1.1)), lt > nv - 0.1 ? pop(lt, nv - 0.1) : 0);
      } });
    cue(0.4, 'slide', { dur: 0.7, gain: 0.3 }); cue(1.1, 'thud', { gain: 0.3 }); cue(nv - 0.1, 'slam', { gain: 0.25 });
  }
  // bakery line scene
  const PX = [640, 480, 320, 160], PS = 0.95, PY = 1080;
  const shirts = [[C.shirt, C.shirtShade], [C.pink, C.pinkDark], [C.leaf, '#4A9558'], ['#B58AD6', '#9568B8']];
  const person = (i, x, hi, sc = 1) => { ctx.save(); ctx.translate(x, PY); ctx.scale(sc, sc); ctx.translate(-x, -PY); K.qPerson(x, PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1, hi }); ctx.restore(); };
  // 1 · bakery counter
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 820], zoom: 0.03, note: 'four people in line at a bakery counter',
      draw(lt) {
        paper(); head('BAKERY LINE', lt, C.ink, C.white);
        K.ticketBooth(880, PY, 0.85, 'BAKERY');
        [0, 1, 2, 3].forEach((i) => { const a = pop(lt, 0.15 + i * 0.28); if (a > 0) person(i, PX[i], false, a); });
      } });
    cue(st, 'whoosh'); [0.15, 0.43, 0.71, 0.99].forEach((t) => cue(st + t, 'pop', { gain: 0.25 }));
  }
  // 2 · join at the back = enqueue
  {
    const st = cut(2), jo = w('join', 2), ba = w('back', 2), en = w('enqueue', 2);
    add({ id: 'S03', at: st, cam: [540, 820], zoom: 0.03, note: 'a new customer walks to the back of the line',
      draw(lt) {
        paper(); head(lt > en - 0.1 ? 'ENQUEUE = JOIN AT BACK' : 'NEW CUSTOMER', lt, lt > en - 0.1 ? C.yellow : C.ink, lt > en - 0.1 ? C.ink : C.white, lt > en - 0.1 ? en - 0.1 : 0.02, 50);
        K.ticketBooth(880, PY, 0.85, 'BAKERY');
        [0, 1, 2].forEach((i) => person(i, PX[i], false));
        const u = eio(seg(lt, jo, jo + 0.8));
        if (lt > 0.05) person(3, lerp(-120, PX[3], u), lt > ba, 1);
        if (lt > ba) { K.qChevron(PX[3], 1140, 1, 0.6, C.yellow, pop(lt, ba)); K.pill('BACK', PX[3], 1205, 38, C.white, C.ink, pop(lt, ba + 0.1)); }
      } });
    cue(st, 'whoosh'); cue(st + jo, 'slide', { dur: 0.7, gain: 0.25 }); cue(st + jo + 0.8, 'thud', { gain: 0.3 }); cue(st + en - 0.1, 'pop', { gain: 0.35 });
  }
  // 3 · enqueue A B C
  {
    const st = cut(3), ta = wx('a', 3), tb = wx('b', 3), tc = wx('c', 3);
    const at = [ta, tb, tc], dur = 0.75;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'A, B, C slide in from the back and settle toward the front',
      draw(lt) {
        K.memory(lt); head('ENQUEUE A, B, C', lt, C.yellow, C.ink, 0.02, 56);
        K.queueTube(); ends();
        ['A', 'B', 'C'].forEach((c, i) => {
          if (lt < at[i]) return; const u = eo(seg(lt, at[i], at[i] + dur));
          K.qTile(lerp(1090, QX[i], u), QY, c, { hi: u < 1 || i === 2 });
        });
        K.qChevron(QX[4], 930, -1, 0.8, C.yellow, pop(lt, 0.2));
      } });
    cue(st, 'whoosh'); at.forEach((t) => { cue(st + t, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + t + 0.75, 'thud', { gain: 0.3 }); });
  }
  // 4 · order never changes, nobody jumps ahead
  {
    const st = cut(4), nv = w('never', 4), ju = w('jump', 4), tu = w('turn', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.03, note: 'A B C wait in order 1 2 3; a red jump over the line is blocked',
      draw(lt) {
        K.memory(lt); head(lt > nv - 0.1 ? 'ORDER NEVER CHANGES' : 'WAIT YOUR TURN', lt, lt > nv - 0.1 ? C.yellow : C.cyan, lt > nv - 0.1 ? C.ink : C.navy, lt > nv - 0.1 ? nv - 0.1 : 0.02, 52);
        K.queueTube();
        row(['A', 'B', 'C'], { hi: lt > tu ? 0 : -1 });
        [0, 1, 2].forEach((i) => K.pill(String(i + 1), QX[i], 880, 44, C.white, C.ink, pop(lt, 0.15 + i * 0.2)));
        if (lt > ju) { const p = eio(seg(lt, ju, ju + 0.5)); K.jump(QX[2], QY - 110, QX[0], QY - 110, p, C.red, 150); if (p > 0.95) K.redX(QX[1], QY - 205, 0.32, pop(lt, ju + 0.45)); }
      } });
    cue(st, 'whoosh'); [0.15, 0.35, 0.55].forEach((t) => cue(st + t, 'pop', { gain: 0.25 })); cue(st + ju, 'zip', { gain: 0.25 }); cue(st + ju + 0.5, 'alarm', { dur: 0.4, gain: 0.18 });
  }
  // 5 · front is served = dequeue
  {
    const st = cut(5), fr = w('front', 5), sv = w('served', 5), dq = w('dequeue', 5);
    add({ id: 'S06', at: st, cam: [540, 820], zoom: 0.03, note: 'person 1 at the front walks to the counter and is served first',
      draw(lt) {
        paper(); head(lt > dq - 0.1 ? 'DEQUEUE = LEAVES FRONT' : 'FRONT IS SERVED FIRST', lt, lt > dq - 0.1 ? C.yellow : C.ink, lt > dq - 0.1 ? C.ink : C.white, lt > dq - 0.1 ? dq - 0.1 : 0.02, 48);
        K.ticketBooth(880, PY, 0.85, 'BAKERY');
        const walk = eio(seg(lt, sv, sv + 0.6));
        [0, 1, 2, 3].forEach((i) => { const x = PX[i] + (i === 0 ? walk * 66 : 0); person(i, x, i === 0 && lt > fr, 1); });
        if (walk > 0.9) K.ticketCard(880, 925, pop(lt, sv + 0.55), -0.1);
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop', { gain: 0.3 }); cue(st + sv + 0.6, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 6 · dequeue removes A, B is front
  {
    const st = cut(6), rm = w('removes', 6), tb = wx('b', 6), nx = w('next', 6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.02, note: 'A leaves the front, B and C step forward, B is the new front',
      draw(lt) {
        K.memory(lt); head(lt > rm - 0.1 ? 'DEQUEUE = REMOVE FROM FRONT' : 'DEQUEUE', lt, C.yellow, C.ink, 0.02, 46);
        K.queueTube(); ends();
        const o = eio(seg(lt, rm + 0.1, rm + 0.7)), sh = eio(seg(lt, rm + 0.5, rm + 0.95));
        ctx.save(); ctx.globalAlpha = 1 - o * 0.9; K.qTile(lerp(QX[0], -120, o), QY, 'A', { hi: lt < rm + 0.5 }); ctx.restore();
        K.qTile(lerp(QX[1], QX[0], sh), QY, 'B', { hi: lt > tb }); K.qTile(lerp(QX[2], QX[1], sh), QY, 'C');
        if (lt > rm) K.qChevron(QX[0], 930, -1, 0.8, C.yellow, pop(lt, rm));
        if (lt > tb) K.pill('B IS THE NEW FRONT', 540, 1130, 50, C.ink, C.yellow, pop(lt, tb));
      } });
    cue(st, 'whoosh'); cue(st + rm + 0.1, 'zip', { gain: 0.3 }); cue(st + rm + 0.95, 'tock', { gain: 0.3 }); cue(st + tb, 'pop', { gain: 0.3 });
  }
  // 7 · enqueue D at the back
  {
    const st = cut(7), en = w('enqueue', 7), td = wx('d', 7), bh = w('behind', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.02, note: 'D slides in behind C at the back',
      draw(lt) {
        K.memory(lt); head(lt > en - 0.1 ? 'ENQUEUE = ADD AT BACK' : 'ENQUEUE', lt, C.yellow, C.ink, 0.02, 50);
        K.queueTube(); ends();
        K.qTile(QX[0], QY, 'B'); K.qTile(QX[1], QY, 'C');
        if (lt > td) { const u = eo(seg(lt, td, td + 0.75)); K.qTile(lerp(1090, QX[2], u), QY, 'D', { hi: true }); }
        K.qChevron(QX[4], 930, -1, 0.8, C.yellow, pop(lt, en));
        if (lt > bh) K.pill('BEHIND C', QX[2], 880, 44, C.white, C.ink, pop(lt, bh));
      } });
    cue(st, 'whoosh'); cue(st + td, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + td + 0.75, 'thud', { gain: 0.3 }); cue(st + bh, 'pop', { gain: 0.3 });
  }
  // 8 · never the middle, only two ends
  {
    const st = cut(8), nv = w('never', 8), mi = w('middle', 8), tw = w('two', 8), op = w('open', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'red X on the middle tile; then only the two ends light up',
      draw(lt) {
        K.memory(lt); head(lt > tw - 0.1 ? 'ONLY TWO ENDS' : 'NO PICKING', lt, lt > tw - 0.1 ? C.yellow : C.red, lt > tw - 0.1 ? C.ink : C.white, lt > tw - 0.1 ? tw - 0.1 : 0.02, 56);
        K.queueTube(); ends();
        row(['B', 'C', 'D']);
        if (lt > mi) { K.redX(QX[1], QY, 0.3, pop(lt, mi)); K.pill('NO MIDDLE PICKS', 540, 1130, 52, C.red, C.white, pop(lt, mi + 0.1)); }
        if (lt > tw) { const a = pop(lt, tw); K.qChevron(QX[0], 930, -1, 0.8, C.yellow, a); K.qChevron(QX[4], 930, -1, 0.8, C.yellow, a); K.pill('OUT', QX[0], 1030, 40, C.ink, C.yellow, a); K.pill('IN', QX[4], 1030, 40, C.ink, C.yellow, a); }
      } });
    cue(st, 'whoosh'); cue(st + mi, 'alarm', { dur: 0.4, gain: 0.18 }); cue(st + tw, 'pop', { gain: 0.35 });
  }
  // 9 · underflow
  {
    const st = cut(9), de = w('dequeue', 9), em = w('empty', 9), un = w('underflow', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.03, note: 'empty queue; dequeue attempt; red warning UNDERFLOW',
      draw(lt) {
        K.memory(lt); head(lt > em - 0.1 ? 'EMPTY QUEUE' : 'SURPRISE', lt, lt > em - 0.1 ? C.cyan : C.yellow, C.navy, 0.02, 60);
        K.queueTube(); ends();
        if (lt > de) { const a = pop(lt, de); K.qChevron(QX[0], 930, -1, 0.8, C.yellow, a); K.pill('DEQUEUE', QX[0], 1030, 40, C.ink, C.yellow, a); }
        if (lt > em) K.pill('NOTHING HERE', 540, QY, 54, C.white, C.ink, pop(lt, em));
        if (lt > un - 0.1) { K.warning(540, 985, 0.55 * pop(lt, un - 0.1)); K.pill('UNDERFLOW ERROR', 540, 1130, 56, C.red, C.white, pop(lt, un)); }
      } });
    cue(st, 'whoosh'); cue(st + de, 'pop', { gain: 0.3 }); cue(st + un - 0.1, 'alarm', { dur: 0.5, gain: 0.22 });
  }
  // 10 · check empty first
  {
    const st = cut(10), em = w('empty', 10), ev = w('every', 10);
    add({ id: 'S11', at: st, cam: [540, 780], zoom: 0.03, note: 'code card: if queue is empty, stop; else dequeue',
      draw(lt) {
        paper(); head('CHECK FIRST', lt, C.ink, C.white);
        const a = pop(lt, 0.08);
        K.codeCard(540, 450, 900, [
          { t: 'if queue is empty:', hi: lt > em - 0.1 ? 'y' : 0, a: pop(lt, em - 0.1) },
          { t: 'stop', ind: 1 },
          { t: 'else:' },
          { t: 'dequeue()', ind: 1, hi: lt > ev - 0.1 ? 'y' : 0, a: pop(lt, ev - 0.1) },
        ], 'CODE', a);
        if (lt > ev + 0.3) K.tick(540, 1060, pop(lt, ev + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + em - 0.1, 'pop', { gain: 0.35 }); cue(st + ev - 0.1, 'pop', { gain: 0.3 }); cue(st + ev + 0.3, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 11 · O(1)
  {
    const st = cut(11), lk = w('linked', 11), bo = w('both', 11), on = w('one', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'linked list / circular buffer: both ends O(1)',
      draw(lt) {
        K.memory(lt); head('CONSTANT TIME', lt, C.cyan, C.navy, 0.02, 56);
        K.queueTube(); row(['A', 'B', 'C', 'D']); ends();
        if (lt > lk) K.pill('LINKED LIST OR CIRCULAR BUFFER', 540, 950, 38, C.white, C.ink, pop(lt, lk));
        if (lt > bo) { K.pill('ENQUEUE', QX[4], 1030, 38, C.ink, C.yellow, pop(lt, bo)); K.pill('DEQUEUE', QX[0], 1030, 38, C.ink, C.yellow, pop(lt, bo + 0.1)); }
        if (lt > on - 0.15) bigText('O(1)', 540, 1130, 170, C.yellow, 0, pop(lt, on - 0.15));
      } });
    cue(st, 'whoosh'); cue(st + lk, 'pop', { gain: 0.3 }); cue(st + bo, 'pop', { gain: 0.3 }); cue(st + on - 0.15, 'slam', { gain: 0.22 });
  }
  // 12 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(12), de = w('dequeue', 12), fo = w('follow', 12);
    add({ id: 'S13', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('ENQUEUE AND DEQUEUE', 540, 300, 54, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'ENQUEUE: BACK', lt < de - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'DEQUEUE: FRONT', lt >= de - 0.1 && lt < fo - 0.1, pop(lt, de - 0.15), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + de - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 13 · loop: the opening drawing exactly
  {
    const st = cut(13);
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

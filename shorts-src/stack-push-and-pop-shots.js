// STACK PUSH AND POP: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'POP ERASES NOTHING';
const X = K.AS.X, Y = K.AS.Y;
const FULL = [10, 20, 30, null];

/** frame 0 / loop drawing: a pop mid-way, TOP sliding from 30 down to 20, 30 still in its box */
function hookDraw(k = 1.55, lit = false) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 66, C.yellow, C.ink);
  K.pill('pop()', 540, 480, 56, C.cyan, C.navy);
  K.arrayStack(FULL, { hi: lit ? 2 : -1 });
  K.topMark(k);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 62) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);

  // 0 · hook
  {
    const no = w('nothing', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: TOP sliding down off 30; 30 stays in the box and lights up',
      draw(lt) {
        hookDraw(lerp(1.55, 1, eio(seg(lt, 0.1, 1.1))), lt > no - 0.1);
        if (lt > no) K.pill('STILL HERE', 540, 1180, 56, C.white, C.ink, pop(lt, no));
      } });
    cue(0.1, 'slide', { dur: 0.9, gain: 0.3 }); cue(no, 'pop', { gain: 0.4 });
  }
  // 1 · bookmark
  {
    const st = cut(1), bm = w('bookmark', 1), mv = w('move', 1), pg = w('pages', 1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.03, note: 'open book; the bookmark slides back, the pages stay',
      draw(lt) {
        paper();
        head(lt > pg - 0.1 ? 'PAGES STAY' : 'BOOKMARK', lt, C.ink, C.white, lt > pg - 0.1 ? pg - 0.1 : 0.02);
        K.openBook(540, 700, 1, lerp(0.85, 0.15, eio(seg(lt, mv, mv + 0.8))));
        if (lt > mv && lt < mv + 1.6) K.arrow(540, 1040, 300, Math.PI, 1, C.shirt);
        K.man({ x: 190, y: 1100, s: 0.24, mouth: 'grin', eyes: 'n', brow: lt > bm ? 0.6 : 0.2, arm: K.ARM.point });
      } });
    cue(st, 'whoosh'); cue(st + mv, 'slide', { dur: 0.8, gain: 0.3 });
  }
  // 2 · array + one number
  {
    const st = cut(2), bx = w('boxes', 2), nu = w('number', 2), tp = w('top', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'four empty boxes, then the TOP card',
      draw(lt) {
        K.memory(lt);
        head('ARRAY STACK', lt, C.cyan, C.navy);
        K.arrayStack([null, null, null, null]);
        if (lt > nu) K.varCard(200, 700, 'top', lt > tp ? -1 : '?', { hi: lt > tp, sc: pop(lt, nu) });
        if (lt > tp + 0.2) K.pill('EMPTY', 200, 870, 46, C.white, C.ink, pop(lt, tp + 0.2));
      } });
    cue(st, 'whoosh'); cue(st + nu, 'pop', { gain: 0.35 });
  }
  // 3 · top marks the newest item
  {
    const st = cut(3), rm = w('remembers', 3), ne = w('newest', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'example with two items: TOP points at the newest',
      draw(lt) {
        K.memory(lt);
        head('TOP = A MARKER', lt, C.yellow, C.ink);
        K.arrayStack([7, 4, null, null], { hi: lt > ne ? 1 : -1 });
        K.topMark(1, pop(lt, rm - 0.3));
        if (lt > ne) K.pill('NEWEST', X, Y[2], 52, C.white, C.ink, pop(lt, ne));
      } });
    cue(st, 'whoosh'); cue(st + rm - 0.3, 'pop', { gain: 0.3 }); cue(st + ne, 'pop', { gain: 0.35 });
  }
  // 4 · push step 1: move top up
  {
    const st = cut(4), mv = w('move', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'PUSH step 1: TOP moves from below the array up to slot 0',
      draw(lt) {
        K.memory(lt);
        head('PUSH 10', lt, C.yellow, C.ink);
        K.pill('1. MOVE TOP UP', 540, 480, 56, C.white, C.ink, pop(lt, mv - 0.1));
        K.arrayStack([null, null, null, null]);
        K.topMark(lerp(-0.85, 0, eio(seg(lt, mv, mv + 0.55))));
      } });
    cue(st, 'whoosh'); cue(st + mv, 'slide', { dur: 0.55, gain: 0.3 });
  }
  // 5 · push step 2: write
  {
    const st = cut(5), tn = w('ten', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.02, note: 'PUSH step 2: 10 drops into slot 0',
      draw(lt) {
        K.memory(lt);
        head('PUSH 10', lt, C.yellow, C.ink, 0);
        K.pill('2. WRITE', 540, 480, 56, C.white, C.ink, pop(lt, 0.05));
        const u = seg(lt, tn - 0.2, tn + 0.15);
        K.arrayStack([u >= 1 ? 10 : null, null, null, null], { hi: 0 });
        if (u > 0 && u < 1) K.stackItem(X, lerp(600, Y[0], u * u), 10, { hi: true, w: K.AS.W });
        K.topMark(0);
      } });
    cue(st, 'whoosh'); cue(st + tn + 0.15, 'thud', { gain: 0.35 });
  }
  // 6 · push 20 and 30
  {
    const st = cut(6), tw = w('twenty', 6), th = w('thirty', 6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.02, note: '20 then 30 pushed; TOP climbs each time',
      draw(lt) {
        K.memory(lt);
        head(lt > th - 0.2 ? 'PUSH 30' : 'PUSH 20', lt, C.yellow, C.ink, lt > th - 0.2 ? th - 0.2 : 0.02);
        const a = seg(lt, tw - 0.15, tw + 0.2), b = seg(lt, th - 0.15, th + 0.2);
        const k = eio(seg(lt, tw - 0.35, tw - 0.1)) + eio(seg(lt, th - 0.35, th - 0.1));
        K.arrayStack([10, a >= 1 ? 20 : null, b >= 1 ? 30 : null, null], { hi: b >= 1 ? 2 : a >= 1 ? 1 : 0 });
        if (a > 0 && a < 1) K.stackItem(X, lerp(500, Y[1], a * a), 20, { hi: true, w: K.AS.W });
        if (b > 0 && b < 1) K.stackItem(X, lerp(480, Y[2], b * b), 30, { hi: true, w: K.AS.W });
        K.topMark(k);
      } });
    cue(st, 'whoosh'); cue(st + tw + 0.2, 'thud', { gain: 0.35 }); cue(st + th + 0.2, 'thud', { gain: 0.35 });
  }
  // 7 · pop: read
  {
    const st = cut(7), rd = w('read', 7), th = w('thirty', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.02, note: 'POP step 1: a copy of 30 is read out; the box keeps 30',
      draw(lt) {
        K.memory(lt);
        head('POP', lt, C.yellow, C.ink, 0.02, 70);
        K.pill('1. READ TOP', 540, 450, 56, C.white, C.ink, pop(lt, rd - 0.1));
        K.arrayStack(FULL, { hi: 2 });
        K.topMark(2);
        const u = eo(seg(lt, th - 0.2, th + 0.4));
        if (u > 0) K.stackItem(lerp(X, 200, u), lerp(Y[2], 545, u), 30, { hi: true, w: lerp(K.AS.W, 200, u) });
        if (lt > th + 0.3) K.pill('RETURNED', 200, 650, 42, C.cyan, C.navy, pop(lt, th + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + th - 0.2, 'slide', { dur: 0.6, gain: 0.3 });
  }
  // 8 · pop: move top down
  {
    const st = cut(8), dn = w('down', 8), dz = w('done', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.02, note: 'POP step 2: TOP moves down to 20',
      draw(lt) {
        K.memory(lt);
        head('POP', lt, C.yellow, C.ink, 0, 70);
        K.pill('2. MOVE TOP DOWN', 540, 480, 56, C.white, C.ink, pop(lt, 0.05));
        const u = eio(seg(lt, dn - 0.2, dn + 0.35));
        K.arrayStack(FULL, { hi: u > 0.9 ? 1 : 2 });
        K.topMark(2 - u);
        if (lt > dz) K.tick(910, 760, 0.8 * pop(lt, dz));
      } });
    cue(st, 'whoosh'); cue(st + dn - 0.2, 'slide', { dur: 0.55, gain: 0.3 }); cue(st + dz, 'pop', { gain: 0.35 });
  }
  // 9 · surprise: 30 is still there
  {
    const st = cut(9), sl = w('still', 9), ou = w('outside', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.05, note: '30 is dimmed but still in memory, above TOP',
      draw(lt) {
        K.memory(lt);
        head('SURPRISE', lt, C.red, C.white, 0.02, 70);
        K.arrayStack(FULL, { hi: 1, ghost: 2 });
        K.topMark(1);
        if (lt > sl) { K.stackItem(X, Y[2], 30, { red: true, w: K.AS.W }); K.magnifier(lerp(1200, 975, eo(seg(lt, sl, sl + 0.5))), Y[2] - 10, 0.58); K.pill('STILL IN MEMORY', 540, 480, 56, C.yellow, C.ink, pop(lt, sl)); }
        if (lt > ou) K.pill('NOT IN THE STACK', 540, 1180, 50, C.white, C.ink, pop(lt, ou));
      } });
    cue(st, 'whoosh'); cue(st + sl, 'slam', { gain: 0.25 }); cue(st + ou, 'pop', { gain: 0.3 });
  }
  // 10 · next push overwrites
  {
    const st = cut(10), wr = w('writes', 10), fo = w('forty', 10);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.02, note: 'push 40: TOP moves up, 40 replaces 30',
      draw(lt) {
        K.memory(lt);
        head('PUSH 40', lt, C.yellow, C.ink);
        const k = 1 + eio(seg(lt, wr - 0.3, wr + 0.1)), u = seg(lt, fo - 0.3, fo + 0.1);
        K.arrayStack([10, 20, u >= 1 ? 40 : 30, null], u >= 1 ? { hi: 2 } : { ghost: 2, hi: -1 });
        if (u > 0 && u < 1) K.stackItem(X, lerp(490, Y[2], u * u), 40, { hi: true, w: K.AS.W });
        K.topMark(k);
        if (lt > fo + 0.3) K.pill('30 IS GONE NOW', 540, 480, 52, C.white, C.ink, pop(lt, fo + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + wr - 0.3, 'slide', { dur: 0.45, gain: 0.3 }); cue(st + fo + 0.1, 'thud', { gain: 0.4 });
  }
  // 11 · underflow
  {
    const st = cut(11), em = w('empty', 11), er = w('error', 11), un = w('underflow', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.04, note: 'pop on an empty stack: red X, UNDERFLOW',
      draw(lt) {
        K.memory(lt);
        head(lt > un - 0.1 ? 'UNDERFLOW' : 'WATCH OUT', lt, C.red, C.white, lt > un - 0.1 ? un - 0.1 : 0.02, 70);
        K.pill('pop()', 540, 480, 56, C.cyan, C.navy, pop(lt, 0.2));
        K.arrayStack([null, null, null, null], { flash: lt > er ? 0 : -1 });
        K.topMark(-0.85);
        if (lt > em) K.pill('EMPTY', X, 829, 56, C.white, C.ink, pop(lt, em));
        if (lt > er) K.redX(780, 480, 0.36 * pop(lt, er), 1);
      } });
    cue(st, 'whoosh'); cue(st + er, 'alarm', { dur: 0.9, gain: 0.3 }); cue(st + un, 'slam', { gain: 0.3 });
  }
  // 12 · O(1)
  {
    const st = cut(12), no = w('no', 12), mv = w('moves', 12);
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'O(1): only TOP and one box change; the others do not move',
      draw(lt) {
        K.memory(lt);
        head('PUSH AND POP', lt, C.cyan, C.navy);
        bigText('O(1)', 540, 470, 150, C.yellow, 0, pop(lt, 0.15));
        const u = 0.5 - 0.5 * Math.cos(Math.max(0, lt - 0.3) * 3.2);
        K.arrayStack([10, 20, 30, null], { hi: 2 });
        K.topMark(2 - u * 0.5);
        if (lt > no) K.pill('OTHERS STAY PUT', 540, 1180, 50, C.white, C.ink, pop(lt, no));
      } });
    cue(st, 'whoosh'); cue(st + 0.15, 'slam', { gain: 0.22 }); cue(st + no, 'pop', { gain: 0.3 });
  }
  // 13 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), po = w('pop', 13), fo = w('follow', 13);
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('ARRAY STACK', 540, 300, 64, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'PUSH: TOP UP', lt < po - 0.1, pop(lt, 0.05), 70);
        K.stepCard(540, 710, 900, 2, 'POP: TOP DOWN', lt >= po - 0.1 && lt < fo - 0.1, pop(lt, po - 0.15), 70);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + po - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop: the opening drawing exactly
  {
    const st = cut(14);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

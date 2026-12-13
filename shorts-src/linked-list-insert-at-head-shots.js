// INSERT AT HEAD (linked list): the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);

/** frame 0 / loop drawing: the new node's arrow is half way to the old head */
const HOOK_ARROW = 0.55;
function hookDraw(o, tm) {
  K.memory(tm);
  K.pill('NOTHING HAS TO MOVE', 540, 285, 60, C.yellow, C.ink);
  K.zigList({ mem: true, n7: 1, ...o });
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const P = K.ZIG;

  // 0 · hook: action already running
  {
    const st = cut(0), hd = Wd('head', 0) - st, li = Wd('linked', 0) - st, no = Wd('nothing', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.03, note: 'frame 0: new node 7 linking to 5; HEAD hops to 7; old nodes ticked as not moved',
      draw(lt) {
        const a7 = lerp(HOOK_ARROW, 1, eio(seg(lt, 0, hd)));
        const head = eio(seg(lt, li, li + 0.6));
        hookDraw({ a7, head }, lt);
        [['A', 0], ['B', 0.15], ['C', 0.3]].forEach(([k, d]) => K.tick(P[k][0] + 135, P[k][1] - 70, 0.42 * pop(lt, no + d)));
      } });
    cue(0.05, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + li, 'zip', { gain: 0.3 }); cue(st + no, 'pop', { gain: 0.35 });
  }
  // 1-2 · treasure hunt: a new first clue points at the old one
  {
    const st = cut(1), tr = Wd('treasure', 1) - st, nw = Wd('new', 2) - st, pt = Wd('point', 2) - st, old = Wd('old', 2) - st;
    add({ id: 'S02', at: st, cam: [540, 750], zoom: 0.05, note: 'clue chain to a chest; NEW CLUE appears in front and points at CLUE 1',
      draw(lt) {
        paper();
        K.pill('TREASURE HUNT', 540, 300, 62, C.ink, C.white, pop(lt, 0.02));
        K.clueCard(780, 620, 1.1 * pop(lt, 0.1), 'CLUE 1', 0.05, lt > old);
        K.clueCard(290, 880, 1.1 * pop(lt, 0.2), 'CLUE 2', -0.05, false);
        K.treasureChest(790, 1090, 0.95 * pop(lt, tr));
        K.llLink([[780, 725], [740, 850], [445, 870]], seg(lt, 0.35, 0.75));
        K.llLink([[300, 990], [360, 1140], [640, 1100]], seg(lt, 0.6, 1.0));
        K.clueCard(280, 540, 1.1 * pop(lt, nw), 'NEW CLUE', -0.07, true);
        K.llLink([[430, 500], [540, 430], [632, 566]], seg(lt, pt - 0.1, old), C.yellow, 16);
      } });
    cue(st, 'whoosh'); cue(st + tr, 'sparkle', { dur: 0.4, gain: 0.3 }); cue(st + nw, 'pop'); cue(st + pt, 'slide', { dur: 0.4, gain: 0.35 });
  }
  // 3-4 · the list and its head
  {
    const st = cut(3), fv = Wd('five', 3) - st, eg = Wd('eight', 3) - st, tw = Wd('two', 3) - st, rm = Wd('remembers', 4) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.04, note: 'list 5,8,2 lights up one by one; then the HEAD pill: it only remembers the first node',
      draw(lt) {
        paper();
        const onFirst = lt > rm;
        K.zigList({ head: 0, headPop: pop(lt, 0.05), hi: onFirst ? { A: true } : { A: lt > fv && lt < eg, B: lt > eg && lt < tw, C: lt > tw } });
        K.pill(onFirst ? 'HEAD = THE FIRST NODE' : 'THE LIST', 540, 285, 56, C.ink, C.white, onFirst ? pop(lt, rm) : pop(lt, 0.02));
      } });
    cue(st, 'whoosh'); cue(st + fv, 'pop', { gain: 0.3 }); cue(st + eg, 'pop', { gain: 0.3 }); cue(st + tw, 'pop', { gain: 0.3 }); cue(st + rm, 'tock', { gain: 0.35 });
  }
  // 5 · step 1: new node
  {
    const st = cut(5), sv = Wd('seven', 5) - st, mk = Wd('make', 5) - st, nd = Wd('node', 5) - st;
    add({ id: 'S04', at: st, cam: [540, 750], zoom: 0.05, note: 'STEP 1: node 7 pops in on its own',
      draw(lt) {
        paper();
        K.zigList({ head: 0, n7: pop(lt, mk, 0.3), a7: 0, hi: { N: true } });
        K.pill('STEP 1: NEW NODE', 540, 285, 58, C.yellow, C.ink, pop(lt, 0.02));
        K.pill('7 IN FRONT?', P.N[0], P.N[1], 46, C.ink, C.white, lt < mk ? pop(lt, sv) : 0);
        if (lt > nd) K.burst(P.N[0], P.N[1], 2.6, 1 - seg(lt, nd, nd + 0.45));
      } });
    cue(st, 'whoosh'); cue(st + mk, 'pop'); cue(st + nd, 'thud', { gain: 0.3 });
  }
  // 6 · step 2: point at 5
  {
    const st = cut(6), pt = Wd('point', 6) - st, fv = Wd('five', 6) - st, cur = Wd('current', 6) - st;
    add({ id: 'S05', at: st, cam: [540, 750], zoom: 0.05, note: "STEP 2: 7's arrow draws to 5 on point/five",
      draw(lt) {
        paper();
        K.zigList({ head: 0, n7: 1, a7: eio(seg(lt, pt, fv + 0.1)), a7w: 18, hi: { N: true, A: lt > fv } });
        K.pill('STEP 2: POINT AT 5', 540, 285, 56, C.yellow, C.ink, pop(lt, 0.02));
        if (lt > cur) K.shockLines(P.A[0] - 30, P.A[1] - 210, 110, 1 - seg(lt, cur + 0.4, cur + 0.8));
      } });
    cue(st, 'whoosh'); cue(st + pt, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + fv + 0.1, 'pop');
  }
  // 7 · step 3: move head
  {
    const st = cut(7), mv = Wd('move', 7) - st, nw = Wd('new', 7) - st;
    add({ id: 'S06', at: st, cam: [540, 750], zoom: 0.04, note: 'STEP 3: HEAD slides from 5 to 7',
      draw(lt) {
        paper();
        K.zigList({ head: eio(seg(lt, mv, nw + 0.15)), n7: 1, a7: 1, hi: { N: lt > nw } });
        K.pill('STEP 3: MOVE HEAD', 540, 285, 56, C.yellow, C.ink, pop(lt, 0.02));
      } });
    cue(st, 'whoosh'); cue(st + mv, 'zip', { gain: 0.35 }); cue(st + nw + 0.15, 'thud', { gain: 0.4 });
  }
  // 8-9 · done; nothing moved
  {
    const st = cut(8), sv = Wd('seven', 8) - st, fv = Wd('five', 8) - st, eg = Wd('eight', 8) - st, tw = Wd('two', 8) - st, nv = Wd('never', 9) - st;
    add({ id: 'S07', at: st, cam: [540, 780], zoom: 0.04, note: '7,5,8,2 light in order; then ticks on 5,8,2: they never moved',
      draw(lt) {
        paper();
        K.zigList({ head: 1, n7: 1, a7: 1, hi: lt < nv ? { N: lt > sv, A: lt > fv, B: lt > eg, C: lt > tw } : {} });
        K.pill(lt < nv ? '7 → 5 → 8 → 2' : '5, 8, 2: NOT MOVED', 540, 285, 58, C.ink, C.white, lt < nv ? pop(lt, 0.02) : pop(lt, nv));
        ['A', 'B', 'C'].forEach((k, i) => K.tick(P[k][0] + 135, P[k][1] - 70, 0.48 * pop(lt, nv + i * 0.15)));
      } });
    cue(st, 'whoosh'); cue(st + sv, 'pop', { gain: 0.3 }); cue(st + nv, 'pop'); cue(st + nv + 0.3, 'pop', { gain: 0.3 });
  }
  // 10 · mistake: head first
  {
    const st = cut(10), mi = Wd('mistake', 10) - st, mv = Wd('moving', 10) - st, hd = Wd('head', 10) - st;
    add({ id: 'S08', at: st, cam: [540, 750], zoom: 0.05, note: 'mistake: HEAD jumps to 7 while 7 still has no arrow',
      draw(lt) {
        paper();
        K.zigList({ head: eio(seg(lt, mv, hd + 0.2)), n7: 1, a7: 0, hi: { N: lt > hd } });
        K.pill('MISTAKE: HEAD FIRST', 540, 285, 54, C.red, C.white, pop(lt, Math.min(mi, 0.35)));
        K.warning(600, 500, 0.85 * pop(lt, hd + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + mi, 'pop'); cue(st + mv, 'zip', { gain: 0.3 }); cue(st + hd + 0.2, 'alarm', { dur: 0.5, gain: 0.3 });
  }
  // 11-12 · the old list is lost
  {
    const st = cut(11), no = Wd('nothing', 11) - st, ls = Wd('lost', 11) - st, wy = Wd('way', 12) - st;
    add({ id: 'S09', at: st, cam: [540, 780], zoom: 0.04, note: 'old chain turns red and drifts off; OLD LIST LOST; red X on "no way back"',
      draw(lt) {
        paper();
        K.zigList({ head: 1, n7: 1, a7: 0, lost: eio(seg(lt, no, ls + 0.4)), red: lt > no, hi: { N: true } });
        K.pill(lt < wy - 0.3 ? 'NO ARROW TO 5' : 'NO WAY BACK', 540, 285, 58, C.red, C.white, lt < wy - 0.3 ? pop(lt, no) : pop(lt, wy - 0.3));
        K.pill('OLD LIST: LOST', 770, 540, 44, C.ink, C.white, pop(lt, ls));
        if (lt > wy) K.redX(535, 775, 0.38 * pop(lt, wy), 1);
      } });
    cue(st, 'whoosh'); cue(st + no, 'thud', { gain: 0.3 }); cue(st + ls, 'boing', { gain: 0.3 }); cue(st + wy, 'slam', { gain: 0.35 });
  }
  // 13-14 · array: slide everything
  {
    const st = cut(13), sl = Wd('slide', 13) - st, rm = Wd('room', 13) - st, th = Wd('thousand', 14) - st, mv = Wd('moves', 14) - st;
    add({ id: 'S10', at: st, cam: [540, 750], zoom: 0.04, note: 'array 5 8 2: every box slides right, 7 drops in; then counter to 1,000 moves',
      draw(lt) {
        paper();
        K.pill('AN ARRAY', 540, 285, 62, C.ink, C.white, pop(lt, 0.02));
        K.arrayFrame(660, 4, 220, null, clamp(lt * 5));
        const m = [eio(seg(lt, sl + 0.5, sl + 1.0)), eio(seg(lt, sl + 0.25, sl + 0.75)), eio(seg(lt, sl, sl + 0.5))];
        [5, 8, 2].forEach((v, i) => K.box(K.slotX(i, 4, 220) + 220 * m[i], 660, { val: v, s: 1.15, hi: m[i] > 0 && m[i] < 1 }));
        K.box(K.slotX(0, 4, 220), lerp(450, 660, eo(seg(lt, rm, rm + 0.3))), { val: 7, s: 1.15, hi: true, sc: pop(lt, rm) });
        for (let i = 0; i < 3; i++) K.arrow(K.slotX(i, 4, 220) + 60, 850, 110, 0, lt > sl && lt < th ? clamp((lt - sl) * 5) : 0);
        const n = Math.round(1000 * eio(seg(lt, th, mv + 0.3)));
        K.pill('1,000 ITEMS', 540, 920, 58, C.yellow, C.ink, pop(lt, th));
        K.pill(`MOVES: ${n.toLocaleString('en-US')}`, 540, 1090, 70, C.red, C.white, pop(lt, th + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + sl, 'slide', { dur: 0.9, gain: 0.4 }); cue(st + rm + 0.3, 'thud', { gain: 0.3 }); for (let i = 0; i < 4; i++) cue(st + th + 0.3 * i, 'tock', { gain: 0.28 }); cue(st + mv + 0.3, 'pop');
  }
  // 15 · two arrow changes, any size
  {
    const st = cut(15), tw = Wd('two', 15) - st, th = Wd('three', 15) - st, mi = Wd('million', 15) - st;
    add({ id: 'S11', at: st, cam: [540, 750], zoom: 0.03, note: 'short list and very long list: both change exactly 2 arrows',
      draw(lt) {
        paper();
        K.pill('ARROWS CHANGED: 2', 540, 285, 60, C.yellow, C.ink, pop(lt, Math.min(tw, 0.4)));
        K.pill('3 ITEMS + NEW', 540, 440, 50, C.ink, C.white, pop(lt, th - 0.15));
        K.miniList(660, pop(lt, th - 0.15), [7, 5, 8, 2]);
        K.pill('1,000,000 ITEMS + NEW', 540, 850, 50, C.ink, C.white, pop(lt, mi - 0.35));
        K.miniList(1070, pop(lt, mi - 0.35), [7, 5, '…', 9]);
      } });
    cue(st, 'whoosh'); cue(st + tw, 'pop'); cue(st + th, 'pop', { gain: 0.3 }); cue(st + mi, 'pop', { gain: 0.35 });
  }
  // 16 · O(1)
  {
    const st = cut(16), o1 = Wd('O', 16) - st, ct = Wd('constant', 16) - st;
    add({ id: 'S12', at: st, cam: [540, 700], zoom: 0.06, note: 'big O(1) and a flat work-vs-size line',
      draw(lt) {
        paper();
        bigText('O(1)', 540, 390, 230, C.yellow, 0, pop(lt, Math.min(o1, 0.25)));
        K.growthChart(550, 830, 680, 420, eo(seg(lt, 0.1, ct + 0.4)), [{ f: () => 0.35, col: C.red }]);
        K.pill('CONSTANT TIME', 550, 720, 52, C.ink, C.white, pop(lt, ct));
      } });
    cue(st, 'whoosh'); cue(st + o1, 'slam', { gain: 0.3 }); cue(st + ct, 'pop', { gain: 0.35 });
  }
  // 17 · empty list
  {
    const st = cut(17), em = Wd('empty', 17) - st, nd = Wd('node', 17) - st, nu = Wd('null', 17) - st;
    add({ id: 'S13', at: st, cam: [540, 750], zoom: 0.05, note: 'HEAD points at null; new node points at null and HEAD moves to it',
      draw(lt) {
        paper();
        K.pill('EMPTY LIST', 540, 285, 62, C.ink, C.white, pop(lt, Math.min(em, 0.3)));
        const nodeIn = pop(lt, nd - 0.2, 0.3), h = eio(seg(lt, nu + 0.15, nu + 0.55));
        K.ptr(lerp(790, 330, h), 570, 'HEAD', pop(lt, 0.05));
        K.llNode(390, 760, 1.25, 7, { sc: nodeIn, hi: true, nextText: lt > nu ? 'null' : null });
        K.llLink([[480, 760], [580, 760], [690, 760]], seg(lt, nu - 0.3, nu), C.yellow, 14);
        K.nullBlock(790, 760, lt > nu, 1.2);
      } });
    cue(st, 'whoosh'); cue(st + nd - 0.2, 'pop'); cue(st + nu - 0.3, 'slide', { dur: 0.3, gain: 0.3 }); cue(st + nu + 0.15, 'zip', { gain: 0.3 });
  }
  // 18 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(18), pf = Wd('point', 18) - st, mv = Wd('move', 18) - st;
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'two step cards; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER THE ORDER', 540, 320, 54, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 560, 960, 1, 'POINT NEW AT HEAD', lt < mv, pop(lt, pf), 58);
        if (lt > mv - 0.15) K.arrow(540, 710, 90, Math.PI / 2, 1, C.ink);
        K.stepCard(540, 860, 960, 2, 'THEN MOVE HEAD', lt > mv, pop(lt, mv), 58);
      } });
    cue(st, 'whoosh'); cue(st + pf, 'pop'); cue(st + mv, 'pop');
  }
  // 18b · follow: student waves under the finished list
  {
    const st = Wd('follow', 18) - 0.08;
    add({ id: 'S15', at: st, cam: [540, 650], zoom: 0.03, note: 'finished list + student waves; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.miniList(430, 1, [7, 5, 8, 2]);
        K.man({ x: 540, y: 790, s: 0.38, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh');
  }
  // 19 · loop: the opening drawing exactly
  {
    const st = cut(19);
    add({ id: 'S16', at: st, cam: [540, 760], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw({ a7: HOOK_ARROW, head: 0 }, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

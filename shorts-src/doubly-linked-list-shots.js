// DOUBLY LINKED LIST: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const Y = 800;

/** walker on the backward (prev) arrows: from node i+1 to node i at progress u */
const backHop = (i, u) => { const p = K.linkPoint(K.dllPrev(i, Y), u); K.walker(p[0], p[1], 1.5); };
/** frame 0 / loop drawing: a walker already half way back from 9 to 3 */
function hookDraw(o, tm) {
  K.memory(tm);
  K.pill('IT WALKS BACKWARDS', 540, 400, 72, C.yellow, C.ink);
  K.dlList({ mem: true, y: Y, hi: o.hi || [false, false, true] });
  backHop(o.i ?? 1, o.u ?? 0.45);
  if (!o.noArrow) K.arrow(540, 1140, 560, Math.PI, 1, C.yellow);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const X = K.DLL.X;
  const P = (x, y, label, sc = 1) => K.ptr(x, y, label, 0.95 * sc);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 360, size, bg, fg, pop(lt, a));

  // 0 · hook
  {
    const st = cut(0), bw = Wd('backwards', 0) - st, sg = Wd('singly', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0, note: 'frame 0: walker going backwards 9 -> 3 -> 7',
      draw(lt) {
        const a = seg(lt, 0, bw - 0.1), b = seg(lt, bw + 0.1, sg - 0.2);
        const second = a >= 1 && b > 0;
        hookDraw({ i: second ? 0 : 1, u: second ? eio(b) : lerp(0.45, 1, eio(a)), noArrow: lt > sg - 0.1,
          hi: [second && b >= 1, a >= 1 && b < 1, a < 1] }, lt);
        if (lt > sg - 0.1) K.pill('SINGLY: ONE WAY ONLY', 540, 1140, 56, C.red, C.white, pop(lt, sg - 0.1));
      } });
    cue(0.05, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + bw, 'pop'); cue(st + sg, 'thud', { gain: 0.3 });
  }
  // 1 · browser analogy
  {
    const st = cut(1), bk = Wd('back', 1) - st, bu = Wd('buttons', 1) - st + 0.3;
    add({ id: 'S02', at: st, cam: [540, 750], zoom: 0.04, note: 'browser: back goes to page 2, forward to page 3',
      draw(lt) {
        paper();
        const page = lt < bk + 0.05 ? 3 : lt < bu ? 2 : 3;
        K.browserCard(540, 760, page, { back: lt > bk - 0.05 && lt < bu, fwd: lt >= bu });
      } });
    cue(st, 'whoosh'); cue(st + bk + 0.05, 'pop'); cue(st + bu, 'pop');
  }
  // 2 · one node, three parts
  {
    const st = cut(2), nd = Wd('node', 2) - st, vl = Wd('value', 2) - st, nx = Wd('next', 2) - st, pv = Wd('previous', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'big node: value, next link, previous link light up',
      draw(lt) {
        paper();
        head('ONE NODE', lt);
        K.dllNode(540, 790, 2.7, 3, { sc: pop(lt, 0), hi: lt > vl && lt < nx, hiNext: lt > nx && lt < pv, hiPrev: lt > pv });
        if (lt > vl) K.tag('VALUE', 540, 470, 540, 570, 58, pop(lt, vl));
        if (lt > nx) K.tag('NEXT LINK', 790, 1155, 796, 1020, 52, pop(lt, nx));
        if (lt > pv) K.tag('PREVIOUS', 290, 1155, 284, 1020, 52, pop(lt, pv));
      } });
    cue(st, 'whoosh'); cue(st + vl, 'pop', { gain: 0.35 }); cue(st + nx, 'pop', { gain: 0.35 }); cue(st + pv, 'pop', { gain: 0.35 });
  }
  // 3 · our three nodes
  {
    const st = cut(3), a = Wd('seven', 3) - st, b = Wd('three', 3) - st, c = Wd('nine', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'nodes 7, 3, 9 pop on their names',
      draw(lt) {
        paper();
        head('OUR LIST', lt);
        K.dlList({ y: Y, nx: [0, 0], pv: [0, 0], show: [pop(lt, Math.min(a, 0.1)), pop(lt, b - 0.15), pop(lt, c - 0.15)], hi: [lt > a && lt < b, lt > b && lt < c, lt > c] });
        P(X[0] - 20, 555, 'HEAD', pop(lt, a + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + b - 0.1, 'pop', { gain: 0.3 }); cue(st + c - 0.1, 'pop', { gain: 0.3 });
  }
  // 4 · 7 <-> 3
  {
    const st = cut(4), pt = Wd('points', 4) - st, th = Wd('three', 4) - st, bk = Wd('back', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.03, note: "next arrow 7 -> 3 (top), then prev arrow 3 -> 7 (bottom)",
      draw(lt) {
        paper();
        K.pill(lt < bk - 0.1 ? 'NEXT →' : '← PREVIOUS', 540, 360, 64, lt < bk - 0.1 ? C.ink : C.yellow, lt < bk - 0.1 ? C.white : C.ink, lt < bk - 0.1 ? pop(lt, 0.02) : pop(lt, bk - 0.1));
        const n = eio(seg(lt, pt, th + 0.1)), p = eio(seg(lt, bk - 0.15, bk + 0.35));
        K.dlList({ y: Y, nx: [n, 0], pv: [p, 0], hiNext: [n > 0 && p === 0, false, false], hiPrev: [false, p > 0, false] });
      } });
    cue(st, 'whoosh'); cue(st + pt, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + bk - 0.15, 'slide', { dur: 0.5, gain: 0.35 });
  }
  // 5 · 3 <-> 9
  {
    const st = cut(5), nn = Wd('nine', 5) - st, bt = Wd('both', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.03, note: 'arrows between 3 and 9, both ways',
      draw(lt) {
        paper();
        head('BOTH WAYS', lt, C.yellow, C.ink, Math.min(bt, 0.3));
        const n = eio(seg(lt, nn - 0.1, nn + 0.35)), p = eio(seg(lt, bt - 0.1, bt + 0.4));
        K.dlList({ y: Y, nx: [1, n], pv: [1, p], hi: [false, lt > 0.1, lt > nn] });
      } });
    cue(st, 'whoosh'); cue(st + nn, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + bt, 'pop');
  }
  // 6 · None at both ends
  {
    const st = cut(6), en = Wd('ends', 6) - st, nn = Wd('none', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.04, note: 'the two end cells light: None',
      draw(lt) {
        paper();
        head('THE TWO ENDS', lt);
        K.dlList({ y: Y, hiPrev: [lt > en, false, false], hiNext: [false, false, lt > en] });
        if (lt > nn) { K.tag('None', 130, 1100, 75, 905, 56, pop(lt, nn)); K.tag('None', 950, 1100, 1005, 905, 56, pop(lt, nn)); }
      } });
    cue(st, 'whoosh'); cue(st + en, 'pop', { gain: 0.35 }); cue(st + nn, 'pop');
  }
  // 7 · walk back
  {
    const st = cut(7), nn = Wd('nine', 7) - st, sp = Wd('step', 7) - st, th = Wd('three', 7) - st, th2 = Wd('then', 7) - st, sv = Wd('seven', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.04, note: 'walker steps 9 -> 3 -> 7 along the previous links',
      draw(lt) {
        paper();
        const a = eio(seg(lt, sp, th + 0.2)), b = eio(seg(lt, th2 + 0.1, sv + 0.1));
        head(b >= 1 ? '9 → 3 → 7' : 'STEP BACK', lt, C.yellow, C.ink, b >= 1 ? sv + 0.1 : 0.02, b >= 1 ? 76 : 60);
        K.dlList({ y: Y, hi: [b >= 1, a >= 1 && b === 0, a === 0] });
        if (lt > nn - 0.2) backHop(b > 0 ? 0 : 1, b > 0 ? b : a);
        K.arrow(540, 1140, 500, Math.PI, clamp((lt - sp) * 4), C.yellow);
      } });
    cue(st, 'whoosh'); cue(st + sp, 'slide', { dur: 0.7, gain: 0.4 }); cue(st + th + 0.2, 'tock'); cue(st + th2 + 0.1, 'slide', { dur: 0.7, gain: 0.4 }); cue(st + sv + 0.1, 'tock');
  }
  // 8 · surprise: delete 3 when you hold it
  {
    const st = cut(8), al = Wd('already', 8) - st, th = Wd('three', 8) - st, dl = Wd('deleting', 8) - st, qk = Wd('quick', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.05, note: 'YOU pointer on 3; DELETE 3',
      draw(lt) {
        paper();
        K.pill(lt < dl ? 'SURPRISE' : 'DELETE 3', 540, 360, 68, lt < dl ? C.ink : C.red, C.white, lt < dl ? pop(lt, 0.02) : pop(lt, dl));
        K.dlList({ y: Y, red: [false, lt > dl, false], hi: [false, lt > th && lt < dl, false] });
        P(X[1], 560, 'YOU', pop(lt, al));
        if (lt > qk - 0.1) K.pill('NO SEARCH NEEDED', 540, 1150, 56, C.yellow, C.ink, pop(lt, qk - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + al, 'pop'); cue(st + dl, 'alarm', { dur: 0.6, gain: 0.25 }); cue(st + qk, 'sparkle', { dur: 0.5, gain: 0.3 });
  }
  // 9 · 3 knows both neighbours
  {
    const st = cut(9), sv = Wd('seven', 9) - st, be = Wd('behind', 9) - st, nn = Wd('nine', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.05, note: "3's two link cells light: behind = 7, ahead = 9",
      draw(lt) {
        paper();
        head('3 KNOWS BOTH', lt);
        K.dlList({ y: Y, hiPrev: [false, lt > sv - 0.1, false], hiNext: [false, lt > nn, false], hi: [lt > be, false, lt > nn],
          nxCols: [null, lt > nn ? C.yellow : null] });
        P(X[1], 560, 'YOU');
        if (lt > be) K.pill('BEHIND: 7', 290, 1140, 52, C.yellow, C.ink, pop(lt, be));
        if (lt > nn) K.pill('AHEAD: 9', 800, 1140, 52, C.ink, C.white, pop(lt, nn));
      } });
    cue(st, 'whoosh'); cue(st + be, 'pop'); cue(st + nn, 'pop');
  }
  // 10 · 7.next = 9
  {
    const st = cut(10), sv = Wd('seven', 10) - st, ah = Wd('ahead', 10) - st, nn = Wd('nine', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: "7's next arrow jumps over 3 to 9",
      draw(lt) {
        paper();
        head('1. SEVEN → NINE', lt, C.yellow, C.ink);
        const u = eio(seg(lt, ah - 0.2, nn + 0.1));
        K.dlList({ y: Y, red: [false, true, false], skipN: u, hiNext: [lt > sv, false, false], hi: [false, false, lt > nn] });
      } });
    cue(st, 'whoosh'); cue(st + ah - 0.2, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + nn + 0.1, 'pop');
  }
  // 11 · 9.prev = 7, 3 drops out
  {
    const st = cut(11), nn = Wd('nine', 11) - st, bk = Wd('back', 11) - st, sv = Wd('seven', 11) - st, no = Wd('nothing', 11) - st, th = Wd('three', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: "9's previous arrow jumps back to 7; 3 drops out",
      draw(lt) {
        paper();
        K.pill(lt < no ? '2. NINE → SEVEN' : '3 IS GONE', 540, 360, 60, lt < no ? C.yellow : C.red, lt < no ? C.ink : C.white, lt < no ? pop(lt, 0.02) : pop(lt, no));
        const u = eio(seg(lt, bk - 0.2, sv + 0.1)), g = eio(seg(lt, no, th + 0.2));
        K.dlList({ y: Y, red: [false, true, false], skipN: 1, skipP: u, gone: g, hiPrev: [false, false, lt > nn && lt < no], hi: [lt > sv && lt < no, false, false] });
      } });
    cue(st, 'whoosh'); cue(st + bk - 0.2, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + sv + 0.1, 'pop'); cue(st + no, 'boing', { gain: 0.25 });
  }
  // 12 · O(1) vs O(n)
  {
    const st = cut(12), o1 = Wd('O', 12) - st, fd = Wd('finding', 12) - st, fp = Wd('first', 12) - st, on = Wd('still', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 750], zoom: 0.03, note: 'O(1) to unlink; finding 3 walks from head: O(n)',
      draw(lt) {
        paper();
        K.pill('UNLINK IT', 540, 290, 50, C.ink, C.white, pop(lt, 0.02));
        bigText('O(1)', 540, 450, 200, C.yellow, 0, pop(lt, Math.min(o1, 0.4)));
        if (lt > fd) {
          const u = eio(seg(lt, fp, on));
          K.dlList({ y: 830, hi: [u < 0.5, u >= 0.5, false] });
          const p = K.linkPoint(K.dllNext(0, 830), u); K.walker(p[0], p[1], 1.4);
          K.pill('FIND IT FIRST', 540, 600, 50, C.ink, C.white, pop(lt, fd));
          if (lt > on) bigText('O(n)', 540, 1130, 140, C.red, 0, pop(lt, on));
        }
      } });
    cue(st, 'whoosh'); cue(st + o1, 'slam', { gain: 0.25 }); cue(st + fp, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + on, 'thud', { gain: 0.3 });
  }
  // 13 · cost
  {
    const st = cut(13), ex = Wd('extra', 13) - st, ev = Wd('every', 13) - st, mm = Wd('memory', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0.04, note: 'memory view: the extra previous cell lights in every node',
      draw(lt) {
        K.memory(lt + 3);
        K.pill('THE PRICE', 540, 360, 64, C.white, C.ink, pop(lt, 0.02));
        K.dlList({ mem: true, y: Y, hiPrev: [lt > ex, lt > ex + 0.15, lt > ex + 0.3] });
        K.pill('+1 LINK PER NODE', 540, 520, 54, C.yellow, C.ink, pop(lt, ev));
        if (lt > mm - 0.2) K.pill('MORE MEMORY', 540, 1140, 64, C.red, C.white, pop(lt, mm - 0.2));
      } });
    cue(st, 'whoosh'); cue(st + ex, 'pop', { gain: 0.35 }); cue(st + ex + 0.3, 'pop', { gain: 0.35 }); cue(st + mm - 0.2, 'thud', { gain: 0.3 });
  }
  // 14 · mistake: only the next link updated
  {
    const st = cut(14), mk = Wd('mistake', 14) - st, up = Wd('updating', 14) - st, on = Wd('only', 14) - st, tw = Wd('two', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0.05, note: "mistake: 7 skips to 9 but 9 still points back to 3",
      draw(lt) {
        paper();
        K.pill('COMMON MISTAKE', 540, 360, 62, C.red, C.white, pop(lt, 0.02));
        const u = eio(seg(lt, up, on));
        K.dlList({ y: Y, skipN: u, pvCols: [null, lt > on ? C.red : null], red: [false, false, lt > tw - 0.2] });
        if (lt > on) K.pill('9 STILL POINTS TO 3', 540, 1150, 52, C.red, C.white, pop(lt, on));
        if (lt > tw - 0.2) K.redX(725, 975, 0.22 * pop(lt, tw - 0.2), 1);
      } });
    cue(st, 'whoosh'); cue(st + mk, 'alarm', { dur: 0.7, gain: 0.25 }); cue(st + up, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + tw - 0.2, 'slam', { gain: 0.3 });
  }
  // 15 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(15), li = Wd('links', 15) - st, di = Wd('directions', 15) - st, mm = Wd('memory', 15) - st, fo = Wd('follow', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 640], zoom: 0.02, note: 'three recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('DOUBLY LINKED LIST', 540, 300, 56, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 440, 900, 1, 'TWO LINKS', lt < di - 0.3, pop(lt, Math.min(li, 0.1)), 62);
        K.stepCard(540, 630, 900, 2, 'TWO DIRECTIONS', lt >= di - 0.3 && lt < mm - 0.2, pop(lt, di - 0.3), 62);
        K.stepCard(540, 820, 900, 3, 'MORE MEMORY', lt >= mm - 0.2, pop(lt, mm - 0.2), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 1005, s: 0.19, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + di - 0.3, 'pop'); cue(st + mm - 0.2, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 16 · loop: the opening drawing exactly
  {
    const st = cut(16);
    add({ id: 'S17', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw({}, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

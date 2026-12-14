// REVERSE A LINKED LIST: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);

/** frame 0 / loop drawing: 1 and 2 already turned, 3's arrow half way round */
const HOOK_P = 0.55;
function hookDraw(o, tm) {
  K.memory(tm);
  K.pill('JUST FLIP ARROWS', 540, 360, 70, C.yellow, C.ink);
  K.revList({ mem: true, none1: true, fwd: [0, 0.55], back: [1, HOOK_P], ...o });
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const { X } = K.REV;
  const P = (x, y, label, sc = 1) => K.ptr(x, y, label, 0.95 * sc);
  const PY = 590; // pointer height above the nodes
  const cards = (prev, cur, nxt, o = {}) => {
    K.varCard(200, 1100, 'previous', prev, { hi: o.hp, sc: o.sp ?? 1 });
    K.varCard(540, 1100, 'current', cur, { hi: o.hc, sc: o.sc ?? 1 });
    K.varCard(880, 1100, 'next', nxt, { hi: o.hn, sc: o.sn ?? 1 });
  };
  const step = (t, lt, bg = C.ink, fg = C.white) => K.pill(t, 540, 320, 60, bg, fg, pop(lt, 0.02));

  // 0 · hook
  {
    const st = cut(0), rv = Wd('reverse', 0) - st, mv = Wd('move', 0) - st, nd = Wd('never', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.03, note: "frame 0: arrows turning; 3's arrow completes, nodes stay put",
      draw(lt) {
        const u = eio(seg(lt, rv + 0.3, mv + 0.3));
        hookDraw({ back: [1, lerp(HOOK_P, 1, u)], fwd: [0, lerp(0.55, 0, u)], hi: [false, false, lt > mv + 0.3] }, lt);
        if (lt > nd) K.pill('NODES STAY PUT', 540, 1100, 56, C.cyan, C.navy, pop(lt, nd));
      } });
    cue(0.05, 'slide', { dur: 0.8, gain: 0.35 }); cue(st + mv + 0.3, 'pop'); cue(st + nd, 'thud', { gain: 0.3 });
  }
  // 1-2 · friends in a row, then everyone turns around
  const kid = (x, shirt, shade, turn) => {
    const dir = turn < 0.5 ? 1 : -1, sx = Math.max(0.08, Math.abs(Math.cos(turn * Math.PI)));
    ctx.save(); ctx.translate(x, 700); ctx.scale(sx * dir, 1);
    K.friend({ x: 0, y: 0, s: 0.42, arm: { e: [245, -55], h: [385, -75] }, armL: K.ARM.down, mouth: 'smile', eyes: 'n', brow: 0.3, look: 1 }, shirt, shade);
    ctx.restore();
  };
  const fArrow = (x, ang, a) => { ctx.save(); ctx.translate(x, 438); ctx.scale(0.62, 0.62); K.arrow(0, 0, 250, ang, a, C.yellow); ctx.restore(); };
  const friends = (turns) => { kid(220, C.shirt, C.shirtShade, turns[0]); kid(540, C.pink, C.pinkDark, turns[1]); kid(860, C.leaf, '#4A9558', turns[2]); };
  {
    const st = cut(1), fr = Wd('friends', 1) - st, pt = Wd('pointing', 1) - st, ah = Wd('ahead', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 700], zoom: 0.04, note: 'three friends each pointing at the one ahead',
      draw(lt) {
        paper();
        K.pill('FRIENDS IN A ROW', 540, 320, 60, C.ink, C.white, pop(lt, Math.min(fr, 0.2)));
        friends([0, 0, 0]);
        for (let i = 0; i < 3; i++) fArrow([260, 580, 870][i], 0, clamp((lt - pt - i * 0.12) * 5));
        if (lt > ah) K.pill('POINTING AHEAD →', 540, 1100, 52, C.ink, C.white, pop(lt, ah));
      } });
    cue(st, 'whoosh'); cue(st + pt, 'pop', { gain: 0.3 }); cue(st + ah, 'pop', { gain: 0.3 });
  }
  {
    const st = cut(2), tn = Wd('turns', 2) - st, nb = Wd('nobody', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 700], zoom: 0.03, note: 'all three turn around on their spots, arrows flip',
      draw(lt) {
        paper();
        K.pill(lt < nb ? 'EVERYONE TURNS' : 'SAME PLACES', 540, 320, 60, C.yellow, C.ink, lt < nb ? pop(lt, 0.02) : pop(lt, nb));
        const u = [0, 1, 2].map((i) => eio(seg(lt, tn - 0.2 + i * 0.12, tn + 0.35 + i * 0.12)));
        friends(u);
        for (let i = 0; i < 3; i++) fArrow([230, 540, 850][i], u[i] > 0.5 ? Math.PI : 0, 1);
        for (const x of [220, 540, 860]) K.pill('STAYS', x, 1080, 38, C.ink, C.white, pop(lt, nb + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + tn - 0.2, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + nb, 'thud', { gain: 0.3 });
  }
  // 3 · our list
  {
    const st = cut(3), o1 = Wd('one', 3) - st, t2 = Wd('two', 3) - st, t3 = Wd('three', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 790], zoom: 0.03, note: 'list 1 -> 2 -> 3 lights in order, HEAD on 1',
      draw(lt) {
        paper();
        step('OUR LIST', lt);
        K.revList({ none3: true, hi: [lt > o1 && lt < t2, lt > t2 && lt < t3, lt > t3] });
        P(X[0] - 30, PY, 'HEAD', pop(lt, 0.1));
      } });
    cue(st, 'whoosh'); cue(st + o1, 'pop', { gain: 0.3 }); cue(st + t2, 'pop', { gain: 0.3 }); cue(st + t3, 'pop', { gain: 0.3 });
  }
  // 4 · three names
  {
    const st = cut(4), th = Wd('three', 4) - st, pv = Wd('previous', 4) - st, cr = Wd('current', 4) - st, nx = Wd('next', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 850], zoom: 0.03, note: 'three variable cards pop on their names',
      draw(lt) {
        paper();
        step('KEEP 3 NAMES', lt);
        K.revList({ none3: true });
        cards('?', '?', '?', { sp: pop(lt, pv), sc: pop(lt, cr), sn: pop(lt, nx), hp: lt < cr, hc: lt > cr && lt < nx, hn: lt > nx });
      } });
    cue(st, 'whoosh'); cue(st + pv, 'pop', { gain: 0.35 }); cue(st + cr, 'pop', { gain: 0.35 }); cue(st + nx, 'pop', { gain: 0.35 });
  }
  // 5 · start values
  {
    const st = cut(5), em = Wd('empty', 5) - st, cr = Wd('current', 5) - st, on = Wd('one', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 850], zoom: 0.03, note: 'previous = None, current = 1 (CUR pointer lands on 1)',
      draw(lt) {
        paper();
        step('START', lt);
        K.revList({ none3: true, hi: [lt > on, false, false] });
        cards(lt > em ? 'None' : '?', lt > on ? 1 : '?', '?', { hp: lt > em && lt < cr, hc: lt > cr });
        P(X[0], PY, 'CUR', pop(lt, on));
      } });
    cue(st, 'whoosh'); cue(st + em, 'pop', { gain: 0.35 }); cue(st + on, 'thud', { gain: 0.3 });
  }
  // 6 · step 1: save next
  {
    const st = cut(6), sv = Wd('save', 6) - st, tw = Wd('two', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 850], zoom: 0.03, note: 'next = 2, NEXT pointer on 2',
      draw(lt) {
        paper();
        step('1. SAVE NEXT', lt, C.yellow, C.ink);
        K.revList({ none3: true, hi: [false, lt > tw, false] });
        cards('None', 1, lt > sv + 0.15 ? 2 : '?', { hn: lt > sv });
        P(X[0], PY, 'CUR');
        P(X[1], PY, 'NEXT', pop(lt, sv + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + sv + 0.15, 'pop'); cue(st + tw, 'pop', { gain: 0.3 });
  }
  // 7 · step 2: flip
  {
    const st = cut(7), pt = Wd('point', 7) - st, pv = Wd('previous', 7) - st, nt = Wd('nothing', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 850], zoom: 0.04, note: "1's arrow to 2 goes away; 1 now says None",
      draw(lt) {
        paper();
        step('2. FLIP THE ARROW', lt, C.yellow, C.ink);
        const f = eio(seg(lt, pt, pv));
        K.revList({ none3: true, fwd: [1 - f, 1], none1: lt > pv, hi: [lt > pv, false, false] });
        cards('None', 1, 2, { hp: lt > pv });
        P(X[0], PY, 'CUR'); P(X[1], PY, 'NEXT');
        if (lt > pv) K.burst(X[0] + 67, 790, 1.2, 1 - seg(lt, pv + 0.1, pv + 0.6));
        K.pill('1 → NOTHING', 540, 420, 48, C.ink, C.white, pop(lt, nt));
      } });
    cue(st, 'whoosh'); cue(st + pt, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + pv, 'pop'); cue(st + nt, 'pop', { gain: 0.3 });
  }
  // 8 · step 3: move forward
  {
    const st = cut(8), mv = Wd('move', 8) - st, fw = Wd('forward', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 850], zoom: 0.03, note: 'PREV slides to 1, CUR slides to 2',
      draw(lt) {
        paper();
        step('3. STEP FORWARD', lt, C.yellow, C.ink);
        const u = eio(seg(lt, mv + 0.2, fw + 0.2)), done = lt > fw;
        K.revList({ none3: true, none1: true, fwd: [0, 1], hi: [false, done, false] });
        cards(done ? 1 : 'None', done ? 2 : 1, 2, { hp: done, hc: done });
        P(lerp(X[0], X[1], u), PY, 'CUR');
        P(X[0], PY, 'PREV', pop(lt, fw - 0.15));
      } });
    cue(st, 'whoosh'); cue(st + mv + 0.2, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + fw, 'thud', { gain: 0.3 });
  }
  // 9 · round two: 2 -> 1
  {
    const st = cut(9), tw = Wd('two', 9) - st, tr = Wd('turns', 9) - st, on = Wd('one', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 850], zoom: 0.04, note: "2's arrow swings back to 1",
      draw(lt) {
        paper();
        step('AGAIN: 2 → 1', lt);
        const u = eio(seg(lt, tr, on + 0.1)), mv = eio(seg(lt, on + 0.2, on + 0.55));
        K.revList({ none3: true, none1: true, fwd: [0, 1 - u], back: [u, 0], hi: [false, mv < 0.5, mv >= 0.5] });
        cards(mv < 0.5 ? 1 : 2, mv < 0.5 ? 2 : 3, 3, { hn: lt > tw && u < 1 });
        P(lerp(X[0], X[1], mv), PY, 'PREV'); P(lerp(X[1], X[2], mv), PY, 'CUR');
      } });
    cue(st, 'whoosh'); cue(st + tr, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + on + 0.1, 'pop');
  }
  // 10 · round three: 3 -> 2
  {
    const st = cut(10), th = Wd('three', 10) - st, tr = Wd('turns', 10) - st, tw = Wd('two', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 850], zoom: 0.04, note: "3's arrow swings back to 2; current becomes None",
      draw(lt) {
        paper();
        step('AGAIN: 3 → 2', lt);
        const u = eio(seg(lt, tr, tw + 0.05)), done = lt > tw + 0.1;
        K.revList({ none1: true, none3: false, fwd: [0, 0], back: [1, u], hi: [false, false, true] });
        cards(done ? 3 : 2, done ? 'None' : 3, 'None', { hp: done, hc: done });
        P(done ? X[2] : X[1], PY, 'PREV'); if (!done) P(X[2], PY, 'CUR');
      } });
    cue(st, 'whoosh'); cue(st + tr, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + tw + 0.1, 'pop');
  }
  // 11 · new head
  {
    const st = cut(11), em = Wd('empty', 11) - st, hd = Wd('head', 11) - st, a = Wd('three', 11) - st, b = Wd('two', 11) - st, c = Wd('one', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'HEAD lands on 3; list reads 3, 2, 1',
      draw(lt) {
        paper();
        K.pill(lt < a ? 'CURRENT IS EMPTY' : '3 → 2 → 1', 540, 320, lt < a ? 58 : 76, lt < a ? C.ink : C.yellow, lt < a ? C.white : C.ink, lt < a ? pop(lt, 0.02) : pop(lt, a));
        K.revList({ none1: true, fwd: [0, 0], back: [1, 1], hi: [lt > c, lt > b && lt < c, lt > hd && lt < b] });
        cards(3, 'None', 'None', { hc: lt > em && lt < hd, hp: lt > hd });
        const u = eio(seg(lt, hd - 0.3, hd));
        P(X[2], PY, lt > hd - 0.1 ? 'HEAD' : 'PREV', lt > hd - 0.1 ? pop(lt, hd - 0.1) : 1);
        if (lt > c + 0.1) K.tick(540, 500, 0.7 * pop(lt, c + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + hd, 'pop'); cue(st + a, 'tock'); cue(st + b, 'tock'); cue(st + c, 'tock'); cue(st + c + 0.1, 'sparkle', { dur: 0.5, gain: 0.3 });
  }
  // 12 · mistake
  {
    const st = cut(12), mk = Wd('mistake', 12) - st, fl = Wd('flipping', 12) - st, nx = Wd('next', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.05, note: "mistake: 1's arrow flipped, next never saved",
      draw(lt) {
        paper();
        K.pill('CLASSIC MISTAKE', 540, 320, 62, C.red, C.white, pop(lt, 0.02));
        const u = eio(seg(lt, fl, fl + 0.5));
        K.revList({ none3: true, fwd: [1 - u, 1], fwdRed: true, none1: u >= 1, red: [true, false, false] });
        cards('None', 1, '?', { hn: lt > nx });
        P(X[0], PY, 'CUR');
        if (lt > nx) K.redX(880, 1100, 0.32 * pop(lt, nx), 1);
      } });
    cue(st, 'whoosh'); cue(st + mk, 'alarm', { dur: 0.7, gain: 0.28 }); cue(st + fl, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + nx, 'slam', { gain: 0.3 });
  }
  // 13 · path lost
  {
    const st = cut(13), er = Wd('erases', 13) - st, pa = Wd('path', 13) - st, ot = Wd('other', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 850], zoom: 0.05, note: 'nodes 2 and 3 drift away, unreachable',
      draw(lt) {
        paper();
        K.pill(lt < ot ? 'NO PATH LEFT' : '2 AND 3 ARE LOST', 540, 320, 60, C.red, C.white, lt < ot ? pop(lt, 0.02) : pop(lt, ot));
        const d = eio(seg(lt, pa, ot + 0.3));
        K.revList({ none1: true, none3: true, fwd: [0, 1], fwdRed: true, red: [false, true, true], drop: d, fade: [1, 1 - 0.4 * d, 1 - 0.4 * d] });
        P(X[0] - 30, PY, 'HEAD');
        if (lt > er) K.redX(372, 778, 0.2 * pop(lt, er), 1);
      } });
    cue(st, 'whoosh'); cue(st + er, 'pop'); cue(st + pa, 'slide', { dur: 0.8, gain: 0.35 }); cue(st + ot + 0.2, 'boing', { gain: 0.28 });
  }
  // 14 · O(n)
  {
    const st = cut(14), ea = Wd('each', 14) - st, on = Wd('O', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 750], zoom: 0.04, note: 'walker visits 1, 2, 3 once; big O(n)',
      draw(lt) {
        paper();
        bigText('O(n)', 540, 400, 230, C.yellow, 0, pop(lt, on));
        K.pill('1 VISIT PER NODE', 540, 575, 52, C.ink, C.white, pop(lt, 0.05));
        const u = seg(lt, ea, on) * 2, i = Math.min(1, Math.floor(u)), f = u - i;
        const n = u >= 2 ? 3 : u >= 1 ? 2 : 1;
        K.revList({ none3: true, hi: [n >= 1, n >= 2, n >= 3] });
        K.walker(lerp(X[i], X[i + 1], f) - 54, 925 - Math.sin(f * Math.PI) * 40, 1.2);
        K.pill(`NODES VISITED: ${n}`, 540, 1080, 58, C.yellow, C.ink, pop(lt, ea));
      } });
    cue(st, 'whoosh'); cue(st + ea, 'tock'); cue(st + (ea + on) / 2, 'tock'); cue(st + on, 'slam', { gain: 0.28 });
  }
  // 15 · O(1) space
  {
    const st = cut(15), o1 = Wd('O', 15) - st, sp = Wd('space', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 750], zoom: 0.05, note: 'only the three cards: O(1) extra space',
      draw(lt) {
        paper();
        bigText('O(1)', 540, 480, 250, C.yellow, 0, pop(lt, Math.min(o1, 0.5)));
        K.pill('ONLY 3 EXTRA NAMES', 540, 720, 56, C.ink, C.white, pop(lt, 0.1));
        cards('✓', '✓', '✓');
        K.pill('EVEN FOR 1,000,000 NODES', 540, 900, 46, C.yellow, C.ink, pop(lt, sp));
      } });
    cue(st, 'whoosh'); cue(st + o1, 'slam', { gain: 0.25 }); cue(st + sp, 'pop');
  }
  // 16 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(16), sv = Wd('save', 16) - st, fl = Wd('flip', 16) - st, sp = Wd('step', 16) - st, fo = Wd('follow', 16) - st;
    add({ id: 'S17', at: st, cam: [540, 640], zoom: 0.02, note: 'three step cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REVERSE A LINKED LIST', 540, 300, 54, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 440, 900, 1, 'SAVE NEXT', lt < fl, pop(lt, Math.min(sv, 0.1)), 62);
        K.stepCard(540, 630, 900, 2, 'FLIP THE ARROW', lt >= fl && lt < sp, pop(lt, fl), 62);
        K.stepCard(540, 820, 900, 3, 'STEP FORWARD', lt >= sp, pop(lt, sp), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 1005, s: 0.19, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + fl, 'pop'); cue(st + sp, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 17 · loop: the opening drawing exactly
  {
    const st = cut(17);
    add({ id: 'S18', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw({}, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

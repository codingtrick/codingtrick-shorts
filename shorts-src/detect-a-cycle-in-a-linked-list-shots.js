// DETECT A CYCLE: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'FAST CATCHES SLOW';
const P0 = 0.1; // frame 0: the chase is already under way

/** frame 0 / loop drawing: slow just left node 4, fast is chasing it round the loop */
function hookDraw(p = P0) {
  paper();
  K.pill(CLAIM, 540, 330, 66, C.yellow, C.ink);
  K.cycList({ head: 1 });
  K.cycTok(3 + p, 's'); K.cycTok(2 + 2 * p, 'f');
}
/** the two live readouts (top right, empty area): which node each runner stands on */
function readout(sk, fk, a = 1) {
  K.pill('SLOW: node ' + (K.cycIdx(Math.floor(sk + 0.5)) + 1), 770, 500, 44, C.white, C.ink, a);
  K.pill('FAST: node ' + (K.cycIdx(Math.floor(fk + 0.5)) + 1), 770, 600, 44, C.yellow, C.ink, a);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const hop = (lt, a, dur = 0.55) => eio(seg(lt, a, a + dur)); // 0..1 hop progress starting at time a

  // 0 · hook: the chase is on, and they meet by "cycle"
  {
    const st = cut(0), cy = Wd('cycle', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0, note: 'frame 0: S and F chasing round the loop; FAST CATCHES SLOW; they meet on "cycle"',
      draw(lt) {
        const p = lerp(P0, 1, eio(seg(lt, 0.15, cy)));
        hookDraw(p);
        if (p >= 1) K.burst(K.CYC.P[4][0], K.CYC.P[4][1] - 90, 1.1, clamp(1 - (lt - cy) * 2));
      } });
    cue(0.05, 'slide', { dur: 0.9, gain: 0.3 }); cue(st + cy, 'pop', { gain: 0.4 });
  }
  // 1 · two runners on a circular track
  {
    const st = cut(1), ci = Wd('circular', 1) - st, ru = Wd('runners', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.04, note: 'oval track, slow and fast runner; fast laps slow',
      draw(lt) {
        paper();
        head('TWO RUNNERS', lt);
        K.track(540, 800, 290, 230);
        const a = -Math.PI / 2 + lt * 1.5, pos = (an, r) => [540 + Math.cos(an) * 290, 800 + Math.sin(an) * 230];
        const ps = pos(a), pf = pos(2 * a - Math.PI / 2);
        K.token(ps[0], ps[1], 's', pop(lt, ru - 0.5)); K.token(pf[0], pf[1], 'f', pop(lt, ru - 0.3));
        K.pill('SLOW', 300, 1190, 46, C.white, C.ink, pop(lt, ru)); K.pill('FAST', 780, 1190, 46, C.yellow, C.ink, pop(lt, ru + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + ru - 0.5, 'pop', { gain: 0.3 }); cue(st + ru + 0.1, 'pop', { gain: 0.3 });
  }
  // 2 · a cycle: a node links back to an earlier one
  {
    const st = cut(2), cy = Wd('cycle', 2) - st, bk = Wd('back', 2) - st, ea = Wd('earlier', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'list 1..6; arrow from 6 back to 3 draws in red; node 3 lights',
      draw(lt) {
        paper();
        const b = eio(seg(lt, bk - 0.15, bk + 0.5));
        K.pill(b > 0 ? 'A CYCLE' : 'A PLAIN LIST', 540, 330, 62, b > 0 ? C.red : C.ink, C.white, pop(lt, 0.02));
        K.cycList({ back: b, hi: [false, false, lt > ea, false, false, false], red: [false, false, false, false, false, b > 0.9] });
      } });
    cue(st, 'whoosh'); cue(st + bk - 0.15, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + ea, 'pop', { gain: 0.35 });
  }
  // 3 · walking it never ends
  {
    const st = cut(3), no = Wd('normal', 3) - st, nv = Wd('never', 3) - st, en = Wd('end', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'a walker goes round the loop again and again; NEVER ENDS',
      draw(lt) {
        paper();
        head(lt > nv ? 'NEVER ENDS' : 'WALK IT', lt, lt > nv ? C.red : C.ink, C.white, lt > nv ? nv : 0.02, 64);
        K.cycList({ hi: [false, false, false, false, false, false] });
        const k = Math.max(0, lt - no) * 2.6;
        if (lt > no - 0.2) { K.cycTok(k, 's', { sc: pop(lt, no - 0.2) }); }
      } });
    cue(st, 'whoosh'); cue(st + no, 'slide', { dur: 1.8, gain: 0.3 }); cue(st + nv, 'alarm', { dur: 0.6, gain: 0.25 });
  }
  // 4 · slow one step, fast two
  {
    const st = cut(4), sl = Wd('slow', 4) - st, fa = Wd('fast', 4) - st, bo = Wd('both', 4) - st, sa = Wd('start', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.03, note: 'S hops one node; F hops two; both back to the head',
      draw(lt) {
        paper();
        head('1 STEP VS 2', lt);
        const back = hop(lt, bo - 0.1, 0.5);
        const sk = (lt > sl ? hop(lt, sl + 0.2, 0.55) : 0) * (1 - back);
        const fk = (lt > fa ? 2 * hop(lt, fa + 0.2, 0.9) : 0) * (1 - back);
        K.cycList({ hi: [lt > bo && back > 0.5, false, false, false, false, false] });
        K.cycTok(sk, 's'); K.cycTok(fk, 'f');
        K.pill('SLOW: +1 STEP', 770, 500, 44, C.white, C.ink, pop(lt, sl));
        K.pill('FAST: +2 STEPS', 770, 600, 44, C.yellow, C.ink, pop(lt, fa));
      } });
    cue(st, 'whoosh'); cue(st + sl + 0.2, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + fa + 0.2, 'slide', { dur: 0.8, gain: 0.35 }); cue(st + bo, 'pop', { gain: 0.3 });
  }
  // steps 1..4: state k = (k steps taken), from k-1 to k
  const stepShot = (ln, k, id, first, second, extra) => {
    const st = cut(ln), w1 = Wd(first, ln) - st, w2 = Wd(second, ln) - st;
    add({ id, at: st, cam: [540, 800], zoom: 0.03, note: `step ${k}: runners hop to state ${k}`,
      draw(lt, d) {
        paper();
        const hs = first === 'slow' ? hop(lt, w1 + 0.1, 0.5) : hop(lt, w2 + 0.1, 0.5);
        const hf = first === 'fast' ? hop(lt, w1 + 0.1, 0.8) : hop(lt, w2 + 0.1, 0.8);
        const sk = k - 1 + hs, fk = 2 * (k - 1) + 2 * hf;
        head('STEP ' + k, lt, C.yellow, C.ink);
        K.cycList({ hi: [false, false, false, false, false, false].map((_, i) => i === K.cycIdx(sk) && hs >= 1) });
        K.cycTok(sk, 's'); K.cycTok(fk, 'f');
        readout(sk, fk, pop(lt, 0.1));
        if (extra) extra(lt, sk, fk);
      } });
    cue(st, 'whoosh'); cue(st + w1 + 0.1, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + w2 + 0.1, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + Math.max(w1, w2) + 0.7, 'tock', { gain: 0.3 });
  };
  stepShot(5, 1, 'S06', 'slow', 'fast');
  stepShot(6, 2, 'S07', 'slow', 'fast');
  stepShot(7, 3, 'S08', 'fast', 'slow');
  // 8 · step four: they meet
  {
    const st = cut(8), bo = Wd('both', 8) - st, me = Wd('meet', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.04, note: 'both hop to node 5 and meet: burst',
      draw(lt) {
        paper();
        const h = hop(lt, bo + 0.05, 0.7), sk = 3 + h, fk = 6 + 2 * h;
        head(lt > me ? 'THEY MEET!' : 'STEP 4', lt, C.yellow, C.ink, lt > me ? me : 0.02, 64);
        K.cycList({ hi: [false, false, false, false, h >= 1, false] });
        K.cycTok(sk, 's'); K.cycTok(fk, 'f');
        readout(sk, fk, pop(lt, 0.1));
        if (lt > me) K.burst(K.CYC.P[4][0], K.CYC.P[4][1] - 100, 1.2, clamp(1 - (lt - me) * 1.5));
      } });
    cue(st, 'whoosh'); cue(st + bo + 0.05, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + me, 'sparkle', { dur: 0.5, gain: 0.35 });
  }
  // 9 · meeting means a loop; no cycle: fast falls off the end
  {
    const st = cut(9), lp = Wd('loop', 9) - st, nc = Wd('cycle', 9) - st, fl = Wd('falls', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.03, note: 'meet = loop (ring, both on 5); then a straight list: fast runs off the end into None',
      draw(lt) {
        paper();
        if (lt < nc - 0.15) {
          head('MEET = LOOP', lt, C.yellow, C.ink, 0.02, 64);
          K.cycList({ hi: [false, false, false, false, true, false] });
          K.cycTok(4, 's'); K.cycTok(4, 'f');
        } else {
          const a = pop(lt, nc - 0.15);
          K.pill('NO CYCLE', 540, 330, 64, C.ink, C.white, a);
          K.straightList(800, { red: lt > fl });
          const u = hop(lt, nc + 0.3, 1.0), v = hop(lt, fl - 0.1, 0.6);
          const x = lerp(K.SL.X[1], K.SL.X[3] + 100, u), y = 800 - 84 - Math.sin(Math.PI * Math.min(1, u * 2)) * 30 + v * 420;
          if (v < 1) K.token(x, y, 'f', pop(lt, nc));
          K.pill('FAST RUNS OFF', 540, 1060, 54, C.red, C.white, pop(lt, fl - 0.1));
        }
      } });
    cue(st, 'whoosh'); cue(st + lp, 'pop', { gain: 0.35 }); cue(st + nc - 0.15, 'whoosh', { gain: 0.3 }); cue(st + fl - 0.1, 'zip', { gain: 0.3 }); cue(st + fl + 0.4, 'thud', { gain: 0.25 });
  }
  // 10 · surprise: fast gains a step every turn (gap 2 -> 1 -> 0)
  {
    const st = cut(10), ins = Wd('inside', 10) - st, ga = Wd('gains', 10) - st, tu = Wd('turn', 10) - st, mu = Wd('must', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.04, note: 'GAP 2 -> 1 -> 0 while the runners replay rounds 2..4',
      draw(lt) {
        paper();
        const h1 = hop(lt, ga + 0.05, 0.7), h2 = hop(lt, tu + 0.1, 0.7);
        const r = 2 + h1 + h2, sk = r, fk = 2 * r;
        const gap = h2 >= 1 ? 0 : h1 >= 1 ? 1 : 2;
        head('SURPRISE', lt, C.ink, C.white, 0.02, 60);
        K.cycList({ hi: [false, false, false, false, h2 >= 1, false] });
        K.cycTok(sk, 's'); K.cycTok(fk, 'f');
        K.pill('GAP: ' + gap, 770, 560, 56, gap === 0 ? C.yellow : C.red, gap === 0 ? C.ink : C.white, pop(lt, ins));
        if (lt > mu && h2 >= 1) K.burst(K.CYC.P[4][0], K.CYC.P[4][1] - 100, 1.1, clamp(1 - (lt - mu) * 1.5));
      } });
    cue(st, 'whoosh'); cue(st + ins, 'pop', { gain: 0.3 }); cue(st + ga + 0.05, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + tu + 0.1, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + mu, 'sparkle', { dur: 0.4, gain: 0.3 });
  }
  // 11 · mistake: no end check
  {
    const st = cut(11), mk = Wd('mistake', 11) - st, fg = Wd('forgetting', 11) - st, ck = Wd('check', 11) - st, ju = Wd('jumps', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.04, note: 'straight list, F on the last node, jump into None: red X; then CHECK FOR None FIRST',
      draw(lt) {
        paper();
        K.pill('COMMON MISTAKE', 540, 330, 62, C.red, C.white, pop(lt, 0.02));
        K.straightList(800, { red: lt > fg });
        K.token(K.SL.X[3] + 40, 716, 'f');
        if (lt > fg) K.pill('fast.next = None', 540, 1000, 52, C.red, C.white, pop(lt, fg));
        if (lt > fg + 0.25) K.redX(K.SL.X[3] + 110, 950, 0.32 * pop(lt, fg + 0.25), 1);
        if (lt > ck) K.pill('CHECK THE END FIRST', 540, 1150, 52, C.yellow, C.ink, pop(lt, ck));
      } });
    cue(st, 'whoosh'); cue(st + mk, 'alarm', { dur: 0.6, gain: 0.25 }); cue(st + fg + 0.25, 'slam', { gain: 0.3 }); cue(st + ck, 'pop', { gain: 0.35 });
  }
  // 12 · complexity
  {
    const st = cut(12), ti = Wd('time', 12) - st, sp = Wd('space', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'O(n) time; O(1) space = just two tokens',
      draw(lt) {
        paper();
        K.pill('TIME', 540, 330, 54, C.ink, C.white, pop(lt, 0.02));
        bigText('O(n)', 540, 560, 210, C.yellow, 0, pop(lt, 0.1));
        if (lt > Wd('just', 12) - st - 0.1) {
          K.pill('SPACE', 540, 800, 54, C.ink, C.white, pop(lt, Wd('just', 12) - st - 0.1));
          bigText('O(1)', 540, 1030, 210, C.yellow, 0, pop(lt, sp - 0.3));
          K.token(400, 1170, 's', pop(lt, sp)); K.token(680, 1170, 'f', pop(lt, sp + 0.1));
        }
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop', { gain: 0.3 }); cue(st + sp - 0.3, 'slam', { gain: 0.25 }); cue(st + sp, 'pop', { gain: 0.3 });
  }
  // 13 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), fa = Wd('fast', 13) - st, me = Wd('meet', 13) - st, fo = Wd('follow', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'three recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('DETECT A CYCLE', 540, 300, 56, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 440, 900, 1, 'SLOW: 1 STEP', lt < fa - 0.2, pop(lt, 0.05), 62);
        K.stepCard(540, 630, 900, 2, 'FAST: 2 STEPS', lt >= fa - 0.2 && lt < me - 0.3, pop(lt, fa - 0.2), 62);
        K.stepCard(540, 820, 900, 3, 'MEET = CYCLE', lt >= me - 0.3, pop(lt, me - 0.3), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 1005, s: 0.19, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + fa - 0.2, 'pop'); cue(st + me - 0.3, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop: the opening drawing exactly
  {
    const st = cut(14);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw(P0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

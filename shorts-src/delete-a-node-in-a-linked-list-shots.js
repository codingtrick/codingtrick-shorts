// DELETE A NODE (linked list): the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);

/** frame 0 / loop drawing: 7's new arrow is half way to 9, the old arrow is fading */
const HOOK_BP = 0.55;
function hookDraw(o, tm) {
  K.memory(tm);
  K.pill('ONE ARROW DELETES IT', 540, 300, 60, C.yellow, C.ink);
  K.delList({ mem: true, bp: HOOK_BP, old: 0.65, ...o });
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const P = K.DEL;

  // 0 · hook: the deletion is already happening
  {
    const st = cut(0), ch = Wd('change', 0) - st, ar = Wd('arrow', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.03, note: "frame 0: 7's arrow bending past 3 to 9; lands on 'arrow', 3 turns red and drops out",
      draw(lt) {
        const u = eio(seg(lt, ch - 0.3, ar + 0.1)), out = eio(seg(lt, ar + 0.1, ar + 0.6));
        hookDraw({ bp: lerp(HOOK_BP, 1, u), old: lerp(0.65, 0, u), red: lt > ar + 0.1, drop: out, fadeB: 1 - 0.5 * out }, lt);
      } });
    cue(0.05, 'slide', { dur: 0.6, gain: 0.35 }); cue(st + ar + 0.1, 'pop'); cue(st + ar + 0.45, 'thud', { gain: 0.3 });
  }
  // 1 · friends holding hands, 2 · one steps out
  const POSE = { e: [255, -60], h: [357, 6] };
  const kid = (x, y, shirt, shade, mouth = 'smile') => K.friend({ x, y, s: 0.42, arm: POSE, armL: POSE, mouth, eyes: 'n', brow: 0.3 }, shirt, shade);
  {
    const st = cut(1), fr = Wd('friends', 1) - st, ha = Wd('hands', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 700], zoom: 0.05, note: 'three friends in a line, holding hands (blue student first)',
      draw(lt) {
        paper();
        K.pill('FRIENDS IN A LINE', 540, 300, 60, C.ink, C.white, pop(lt, 0.02));
        kid(240, 650, C.shirt, C.shirtShade, 'grin'); kid(540, 650, C.pink, C.pinkDark); kid(840, 650, C.leaf, '#4A9558');
        if (lt > ha) for (const x of [390, 690]) K.burst(x, 652, 1.1, 1 - seg(lt, ha + 0.25, ha + 0.6));
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop', { gain: 0.3 }); cue(st + ha, 'pop', { gain: 0.35 });
  }
  {
    const st = cut(2), so = Wd('steps', 2) - st, gr = Wd('grabs', 2) - st, hn = Wd('hand', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 750], zoom: 0.03, note: 'middle friend steps out; student moves up and grabs the next hand',
      draw(lt) {
        paper();
        const out = eio(seg(lt, so, so + 0.55)), join = eio(seg(lt, gr - 0.15, hn + 0.1));
        K.pill(lt < gr ? 'ONE STEPS OUT' : 'GRAB THE NEXT HAND', 540, 300, 58, lt < gr ? C.ink : C.yellow, lt < gr ? C.white : C.ink, lt < gr ? pop(lt, 0.02) : pop(lt, gr));
        kid(540, lerp(650, 985, out), C.pink, C.pinkDark);
        kid(lerp(240, 390, join), 650, C.shirt, C.shirtShade, 'grin');
        kid(lerp(840, 690, join), 650, C.leaf, '#4A9558');
        if (lt > hn) K.burst(540, 652, 1.6, 1 - seg(lt, hn + 0.1, hn + 0.55));
      } });
    cue(st, 'whoosh'); cue(st + so, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + hn, 'thud', { gain: 0.3 });
  }
  // 3 · the list
  {
    const st = cut(3), hd = Wd('head', 3) - st, sv = Wd('seven', 3) - st, th = Wd('three', 3) - st, ni = Wd('nine', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.04, note: 'list 7 -> 3 -> 9 lights up in order, HEAD on 7',
      draw(lt) {
        paper();
        K.pill('THE LIST', 540, 300, 60, C.ink, C.white, pop(lt, 0.02));
        K.delList({ headPop: pop(lt, Math.min(hd, 0.5)), hi: { A: lt > sv && lt < th, B: lt > th && lt < ni, C: lt > ni } });
      } });
    cue(st, 'whoosh'); cue(st + sv, 'pop', { gain: 0.3 }); cue(st + th, 'pop', { gain: 0.3 }); cue(st + ni, 'pop', { gain: 0.3 });
  }
  // 4-5 · walk, stop one early
  {
    const st = cut(4), rm = Wd('remove', 4) - st, wk = Wd('walk', 4) - st, sp = Wd('stop', 5) - st, sv = Wd('seven', 5) - st;
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.05, note: 'REMOVE 3; walker goes from HEAD and stops on 7',
      draw(lt) {
        paper();
        const u = eio(seg(lt, wk, wk + 0.8));
        K.pill(lt < sp ? 'REMOVE 3' : 'STOP ONE EARLY', 540, 300, 62, lt < sp ? C.red : C.yellow, lt < sp ? C.white : C.ink, lt < sp ? pop(lt, rm) : pop(lt, sp));
        K.delList({ red: lt > rm, hi: { A: lt > sp } });
        K.walker(165, lerp(690, 915, u), u > 0 ? 1.15 : 0);
        if (lt > sv) K.burst(165, 915, 1.3, 1 - seg(lt, sv, sv + 0.6));
      } });
    cue(st, 'whoosh'); cue(st + rm, 'pop', { gain: 0.35 }); cue(st + wk, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + sp, 'thud', { gain: 0.4 });
  }
  // 6 · the common mistake: on 3 there is no way back
  {
    const st = cut(6), th = Wd('three', 6) - st, no = Wd('no', 6) - st, bk = Wd('back', 6) - st;
    add({ id: 'S06', at: st, cam: [540, 850], zoom: 0.04, note: 'mistake: walker on 3; the arrow back to 7 does not exist (red X)',
      draw(lt) {
        paper();
        K.pill(lt < no ? 'MISTAKE: STOP ON 3' : 'NO ARROW BACK', 540, 300, 58, C.red, C.white, lt < no ? pop(lt, 0.02) : pop(lt, no));
        K.delList({ red: true });
        const u = eio(seg(lt, 0.05, th + 0.15));
        K.walker(lerp(165, 480, u), lerp(915, 1145, u), 1.15);
        const p = seg(lt, no - 0.1, bk);
        if (p > 0) { ctx.save(); ctx.setLineDash([24, 20]); ctx.lineCap = 'round'; ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(440, 940); ctx.quadraticCurveTo(440, 800, lerp(440, 372, p), 800); ctx.stroke(); ctx.restore(); }
        if (lt > bk) K.redX(440, 865, 0.3 * pop(lt, bk), 1);
      } });
    cue(st, 'whoosh'); cue(st + th + 0.1, 'thud', { gain: 0.3 }); cue(st + no, 'alarm', { dur: 0.6, gain: 0.28 }); cue(st + bk, 'slam', { gain: 0.3 });
  }
  // 7 · change the arrow
  {
    const st = cut(7), pt = Wd('point', 7) - st, ni = Wd('nine', 7) - st;
    add({ id: 'S07', at: st, cam: [540, 750], zoom: 0.05, note: "7's arrow draws straight to 9",
      draw(lt) {
        paper();
        const u = eio(seg(lt, pt, ni + 0.05));
        K.pill('7 NOW POINTS AT 9', 540, 300, 58, C.yellow, C.ink, pop(lt, 0.02));
        K.delList({ bp: u, old: 1 - u, hi: { A: true, C: lt > ni } });
      } });
    cue(st, 'whoosh'); cue(st + pt, 'slide', { dur: 0.6, gain: 0.4 }); cue(st + ni + 0.05, 'pop');
  }
  // 8 · done
  {
    const st = cut(8), sv = Wd('seven', 8) - st, ni = Wd('nine', 8) - st;
    add({ id: 'S08', at: st, cam: [540, 750], zoom: 0.04, note: 'done: 7 then 9 light; 3 faded out of the list',
      draw(lt) {
        paper();
        K.pill('DONE: 7 → 9', 540, 300, 66, C.ink, C.white, pop(lt, 0.02));
        K.delList({ bp: 1, old: 0, fadeB: 0.3, drop: eo(seg(lt, 0, 0.4)), hi: { A: lt > sv, C: lt > ni } });
        K.tick(540, 850, 0.8 * pop(lt, ni + 0.2));
      } });
    cue(st, 'whoosh'); cue(st + sv, 'pop', { gain: 0.3 }); cue(st + ni, 'pop', { gain: 0.35 }); cue(st + ni + 0.2, 'sparkle', { dur: 0.4, gain: 0.25 });
  }
  // 9-10 · surprise: not erased, only unreachable
  {
    const st = cut(9), er = Wd('erase', 9) - st, th = Wd('three', 9) - st, dr = Wd('drops', 10) - st, no = Wd('nothing', 10) - st;
    add({ id: 'S09', at: st, cam: [540, 850], zoom: 0.07, note: 'surprise: 3 still there, still pointing at 9; then nothing leads to it and it drops out',
      draw(lt) {
        paper();
        K.pill(lt < no ? '3 IS NOT ERASED' : 'NOTHING LEADS TO 3', 540, 300, 58, C.yellow, C.ink, lt < no ? pop(lt, Math.min(er, 0.4)) : pop(lt, no));
        K.delList({ bp: 1, old: 0, hi: { B: lt > th && lt < dr }, red: lt > dr, drop: eio(seg(lt, dr, dr + 0.6)), fadeB: lt > no ? 0.75 : 1 });
        if (lt > th && lt < dr) K.shockLines(540, 990, 110, 1);
        if (lt > no) K.redX(330, 985, 0.28 * pop(lt, no), 1);
      } });
    cue(st, 'whoosh'); cue(st + er, 'pop'); cue(st + dr, 'boing', { gain: 0.3 }); cue(st + no, 'pop', { gain: 0.35 });
  }
  // 11 · Python vs C
  {
    const st = cut(11), py = Wd('python', 11) - st, cl = Wd('cleans', 11) - st, ic = Wd('c', 11) - st, fr = Wd('free', 11) - st;
    add({ id: 'S10', at: st, cam: [540, 750], zoom: 0.04, note: 'Python card: node 3 sparkles away; C card: free(node); student',
      draw(lt) {
        paper();
        K.pill('WHO CLEANS UP 3?', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.codeCard(300, 430, 440, [{ t: 'automatic', hi: lt > cl ? 'y' : null }], 'PYTHON', pop(lt, Math.min(py, 0.2)));
        K.codeCard(780, 430, 440, [{ t: 'free(node);', hi: lt > fr ? 'y' : null }], 'C', pop(lt, Math.min(ic, 1.4)));
        const gone = seg(lt, cl, cl + 0.6);
        if (gone < 1) { ctx.save(); ctx.globalAlpha = 1 - gone; K.llNode(300, 800, 1, 3, { red: true, sc: 1 - 0.35 * gone }); ctx.restore(); }
        if (lt > cl) K.burst(300, 800, 2, 1 - seg(lt, cl + 0.2, cl + 0.8));
        K.man({ x: 780, y: 940, s: 0.42, arm: lt > fr ? K.ARM.point : K.ARM.down, finger: lt > fr ? 0 : null, mouth: lt > fr ? 'smirk' : 'smile', eyes: 'n', brow: 0.4, look: -0.6 });
      } });
    cue(st, 'whoosh'); cue(st + py, 'pop', { gain: 0.3 }); cue(st + cl, 'sparkle', { dur: 0.6, gain: 0.35 }); cue(st + ic, 'pop', { gain: 0.3 }); cue(st + fr, 'thud', { gain: 0.3 });
  }
  // 12 · nothing else moved (array would)
  {
    const st = cut(12), ni = Wd('nine', 12) - st, mv = Wd('moved', 12) - st, it = Wd('items', 12) - st, ar = Wd('array', 12) - st;
    add({ id: 'S11', at: st, cam: [540, 750], zoom: 0.03, note: 'list: 9 did not move; array: 9 has to slide into the gap',
      draw(lt) {
        paper();
        K.pill('LIST: 9 STAYED PUT', 540, 300, 56, C.yellow, C.ink, pop(lt, Math.min(ni, 0.3)));
        K.llNode(260, 520, 0.9, 7, { hi: false }); K.llNode(800, 520, 0.9, 9, { hi: lt > ni, nextText: 'null' });
        K.llLink([[330, 520], [500, 520], [660, 520]], 1, C.yellow, 14);
        K.tick(935, 420, 0.5 * pop(lt, mv));
        K.pill('ARRAY: ITEMS SLIDE', 540, 730, 56, C.red, C.white, pop(lt, it - 0.2));
        const a = clamp((lt - it + 0.35) * 5);
        if (a > 0) {
          K.arrayFrame(950, 3, 230, null, a);
          const u = eio(seg(lt, ar - 0.1, ar + 0.45));
          K.box(K.slotX(0, 3, 230), 950, { val: 7, s: 1.15 });
          if (u < 0.35) K.box(K.slotX(1, 3, 230), 950, { val: '✕', s: 1.15, red: true });
          K.box(lerp(K.slotX(2, 3, 230), K.slotX(1, 3, 230), u), 950, { val: 9, s: 1.15, hi: u > 0 });
          K.arrow(K.slotX(1.5, 3, 230), 1100, 150, Math.PI, clamp((lt - ar + 0.2) * 5));
        }
      } });
    cue(st, 'whoosh'); cue(st + mv, 'pop'); cue(st + it - 0.2, 'pop', { gain: 0.3 }); cue(st + ar - 0.1, 'slide', { dur: 0.55, gain: 0.4 }); cue(st + ar + 0.45, 'thud', { gain: 0.3 });
  }
  // 13-14 · delete the first node
  {
    const st = cut(13), fi = Wd('first', 13) - st, mv = Wd('move', 13) - st, fw = Wd('forward', 13) - st, dr = Wd('drops', 14) - st;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.04, note: 'HEAD moves from 7 to 3; then 7 drops out of the list',
      draw(lt) {
        paper();
        K.pill(lt < dr ? 'REMOVE THE FIRST?' : '7 IS OUT: 3 → 9', 540, 300, 58, lt < dr ? C.ink : C.yellow, lt < dr ? C.white : C.ink, lt < dr ? pop(lt, 0.02) : pop(lt, dr));
        K.delList({ head: eio(seg(lt, mv, fw + 0.2)), fadeA: 1 - 0.75 * seg(lt, dr, dr + 0.5), hi: { A: lt > fi && lt < mv, B: lt > fw + 0.1 } });
      } });
    cue(st, 'whoosh'); cue(st + fi, 'pop', { gain: 0.3 }); cue(st + mv, 'zip', { gain: 0.35 }); cue(st + dr, 'boing', { gain: 0.28 });
  }
  // 15 · O(1)
  {
    const st = cut(15), ar = Wd('arrow', 15) - st, o1 = Wd('O', 15) - st;
    add({ id: 'S13', at: st, cam: [540, 700], zoom: 0.06, note: 'one arrow changes: big O(1)',
      draw(lt) {
        paper();
        bigText('O(1)', 540, 380, 230, C.yellow, 0, pop(lt, Math.min(o1, 0.6)));
        K.llNode(225, 800, 1, 7, {}); K.llNode(855, 800, 1, 9, { nextText: 'null' });
        K.llLink([[300, 722], [535, 540], [772, 708]], eio(seg(lt, 0.05, ar + 0.35)), C.yellow, 16);
        K.pill('1 ARROW CHANGED', 540, 1030, 60, C.ink, C.white, pop(lt, ar));
      } });
    cue(st, 'whoosh'); cue(st + ar, 'pop'); cue(st + o1, 'slam', { gain: 0.28 });
  }
  // 16 · O(n)
  {
    const st = cut(16), fd = Wd('finding', 16) - st, on = Wd('O', 16) - st;
    add({ id: 'S14', at: st, cam: [540, 700], zoom: 0.03, note: 'long list: walker hops along, counter climbs to 999, big O(n)',
      draw(lt) {
        paper();
        const u = seg(lt, fd, on + 0.35), xs = [150, 410, 670, 930];
        bigText('O(n)', 540, 390, 220, C.red, 0, pop(lt, on));
        K.pill('DELETE THE LAST OF 1,000', 540, 590, 48, C.ink, C.white, pop(lt, 0.02));
        K.miniList(850, 1, [1, '…', 999, 1000]);
        K.pill('REMOVE', 930, 960, 36, C.red, C.white, pop(lt, 0.15));
        const k = u * 2, i = Math.min(1, Math.floor(k)), f = k - i;
        K.walker(lerp(xs[i], xs[i + 1], f) - 22, 935 - Math.sin(f * Math.PI) * 30, 1.1);
        K.pill(`NODES WALKED: ${Math.round(1 + 998 * u)}`, 540, 1075, 58, C.yellow, C.ink, pop(lt, fd));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + fd + i * 0.22, 'tock', { gain: 0.28 }); cue(st + on, 'slam', { gain: 0.28 });
  }
  // 17 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(17), sb = Wd('stop', 17) - st, sk = Wd('skip', 17) - st, fo = Wd('follow', 17) - st;
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.02, note: 'two step cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('DELETE A NODE', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 470, 900, 1, 'STOP BEFORE IT', lt < sk, pop(lt, Math.min(sb, 0.15)), 62);
        K.arrow(540, 615, 112, Math.PI / 2, clamp((lt - sk + 0.15) * 6), C.ink);
        K.stepCard(540, 760, 900, 2, 'SKIP OVER IT', lt > sk, pop(lt, sk), 62);
        if (lt > fo - 0.1) K.man({ x: 540, y: 975, s: 0.23, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + sk, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 18 · loop: the opening drawing exactly
  {
    const st = cut(18);
    add({ id: 'S16', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw({}, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

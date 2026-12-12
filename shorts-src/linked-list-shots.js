// WHAT IS A LINKED LIST: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, line, rr, circle, bigText } from './core/lib.js';
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);

// ---- the scattered list in memory (hook, lines 6-7, loop) ----
const A = [300, 530], B = [760, 790], Cn = [320, 1070];
const AB = [[440, 535], [470, 785], [618, 790]];
const BC = [[835, 868], [840, 1070], [466, 1070]];
const node = (P, val, o) => K.llNode(P[0], P[1], 1, val, { mem: true, ...o });

/** frame 0 / loop drawing: walker mid-hop from 5 to 8 */
function hookDraw(p1, p2, tm) {
  K.memory(tm);
  K.pill('SCATTERED, YET ORDERED', 540, 310, 58, C.yellow, C.ink);
  node(A, 5, { addr: '200', nextText: '740', hi: true });
  node(B, 8, { addr: '740', nextText: '512', hi: p1 >= 1 });
  node(Cn, 2, { addr: '512', nextText: 'null', hi: p2 >= 1 });
  K.llLink(AB, 1, C.cyan); K.llLink(BC, 1, C.cyan);
  if (p1 < 1) K.walker(...K.linkPoint(AB, p1), 1.15);
  else if (p2 < 1) K.walker(...K.linkPoint(BC, p2), 1.15);
}
const HOOK_P = 0.5;

// ---- a tidy left-to-right chain 5 -> 8 -> 2 -> NULL (cream) ----
const XS = [160, 430, 700];
function chain(y, o = {}) {
  [5, 8, 2].forEach((v, i) => {
    const sc = o.sc ? o.sc(i) : 1; if (sc <= 0) return;
    K.llNode(XS[i], y, 0.8, v, { hi: o.hi ? o.hi(i) : false, red: o.red ? o.red(i) : false, sc });
    const x1 = i === 2 ? 842 : XS[i + 1] - 116;
    K.llLink([[XS[i] + 60, y], [(XS[i] + 60 + x1) / 2, y], [x1, y]], o.link ? o.link(i) : 1, C.yellow, 10);
  });
}
function nullBlock(x, y, hi, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rr(-72, -52, 144, 104, 22); ctx.fillStyle = hi ? C.yellow : C.ink; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hi ? C.ink : C.white; ctx.fillText('null', 0, 3);
  ctx.restore();
}
const bigNode = (y, o) => K.llNode(540, y, 2.1, 5, o);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 0 · hook
  {
    const st = cut(0), mem = Wd('memory', 0) - st, ord = Wd('order', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.04, note: 'frame 0: 3 scattered nodes, walker mid-hop 5->8; walker reaches 8 then 2',
      draw(lt) {
        const p1 = HOOK_P + (1 - HOOK_P) * eio(seg(lt, 0, 1.1));
        const p2 = eio(seg(lt, mem - 0.2, ord + 0.1));
        hookDraw(p1, p2, lt);
        if (lt > ord + 0.1) K.burst(Cn[0] - 60, Cn[1], 2.2, 1 - seg(lt, ord + 0.1, ord + 0.6));
      } });
    cue(0.05, 'slide', { dur: 0.9, gain: 0.35 }); cue(st + 1.1, 'pop', { gain: 0.4 }); cue(st + ord + 0.1, 'pop');
  }
  // 1 · treasure hunt
  {
    const st = cut(1), tr = Wd('treasure', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 700], zoom: 0.05, note: 'student holds a clue; TREASURE HUNT pill; chest',
      draw(lt) {
        paper();
        K.pill('TREASURE HUNT', 540, 330, 64, C.ink, C.white, pop(lt, 0.02));
        K.treasureChest(810, 1040, 1.25 * pop(lt, tr, 0.3));
        K.man({ x: 330, y: 900, s: 0.6, arm: K.ARM.point, mouth: 'smile', brow: 0.5, look: 1 });
        K.clueCard(720, 620, 1.15 * pop(lt, 0.1), 'CLUE 1', 0.08, true);
      } });
    cue(st, 'whoosh'); cue(st + tr, 'sparkle', { dur: 0.4, gain: 0.35 });
  }
  // 2 · every clue points to the next
  {
    const st = cut(2), pt = Wd('points', 2) - st, nx = Wd('next', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 750], zoom: 0.04, note: 'three scattered clue cards, arrows chain them to the chest',
      draw(lt) {
        paper();
        K.pill('EACH CLUE POINTS ON', 540, 300, 52, C.ink, C.white, pop(lt, 0.02));
        K.clueCard(270, 520, 1.1 * pop(lt, 0.02), 'CLUE 1', -0.07, true);
        K.clueCard(790, 710, 1.1 * pop(lt, 0.15), 'CLUE 2', 0.06, lt > pt + 0.3);
        K.clueCard(290, 950, 1.1 * pop(lt, 0.3), 'CLUE 3', -0.04, lt > nx + 0.3);
        K.treasureChest(790, 1090, 0.95 * pop(lt, 0.4));
        K.llLink([[425, 500], [760, 430], [780, 590]], seg(lt, pt - 0.25, pt + 0.3));
        K.llLink([[780, 825], [780, 930], [455, 950]], seg(lt, nx - 0.2, nx + 0.3));
        K.llLink([[300, 1065], [400, 1200], [640, 1110]], seg(lt, nx + 0.35, nx + 0.75));
      } });
    cue(st, 'whoosh'); cue(st + pt - 0.2, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + nx - 0.2, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + nx + 0.4, 'pop', { gain: 0.35 });
  }
  // 3 · a node
  {
    const st = cut(3), bx = Wd('box', 3) - st, nd = Wd('node', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 700], zoom: 0.05, note: 'one big node box; NODE pill on "node"; student small',
      draw(lt) {
        paper();
        bigNode(620, { sc: 0.55 + 0.45 * pop(lt, bx - 0.4, 0.35), hi: lt > nd });
        K.pill('NODE', 540, 340, 100, C.yellow, C.ink, pop(lt, nd));
        K.man({ x: 540, y: 990, s: 0.34, arm: K.ARM.point, mouth: lt > nd ? 'grin' : 'smile', eyes: 'n', brow: 0.4 });
      } });
    cue(st, 'whoosh'); cue(st + nd, 'pop');
  }
  // 4 · value + address
  {
    const st = cut(4), vl = Wd('value', 4) - st, ad = Wd('address', 4) - st, nx = Wd('next', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 700], zoom: 0.04, note: 'big node: left cell lights on "value", right cell on "address"; second node appears at that address on "next"',
      draw(lt) {
        paper();
        bigNode(560, { hi: lt > vl && lt < ad, hiNext: lt > ad, nextText: lt > ad ? '740' : null });
        K.tag('VALUE', 300, 330, 414, 470, 56, pop(lt, vl));
        K.tag('NEXT ADDRESS', 720, 330, 700, 470, 48, pop(lt, ad));
        if (lt > nx - 0.1) {
          K.llNode(540, 1040, 1, 8, { sc: pop(lt, nx - 0.1), addr: '740' });
          K.llLink([[700, 720], [800, 900], [690, 1000]], seg(lt, nx, nx + 0.35));
        }
      } });
    cue(st, 'whoosh'); cue(st + vl, 'pop'); cue(st + ad, 'pop'); cue(st + nx, 'slide', { dur: 0.35, gain: 0.3 });
  }
  // 5 · head
  {
    const st = cut(5), hd = Wd('head', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 750], zoom: 0.05, note: 'memory: first node, HEAD marker drops on "head"',
      draw(lt) {
        K.memory(lt);
        K.llNode(540, 760, 1.6, 5, { mem: true, hi: lt > hd, nextText: '740' });
        if (lt > hd - 0.1) K.ptr(445, 510, 'HEAD', 1.5 * pop(lt, hd - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + hd, 'thud', { gain: 0.45 });
  }
  // 6 · head holds five, points to eight
  {
    const st = cut(6), fv = Wd('five', 6) - st, pt = Wd('points', 6) - st, et = Wd('eight', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 700], zoom: 0.04, note: 'memory: 5 lights on "five", arrow draws to 8 on "points"',
      draw(lt) {
        K.memory(lt);
        K.ptr(240, 310, 'HEAD');
        node(A, 5, { nextText: '740', hi: lt > fv, addr: '200' });
        node(B, 8, { sc: pop(lt, pt - 0.3), hi: lt > et, addr: '740' });
        K.llLink(AB, seg(lt, pt - 0.1, et), C.yellow);
      } });
    cue(st, 'whoosh'); cue(st + fv, 'pop', { gain: 0.35 }); cue(st + pt, 'slide', { dur: 0.4, gain: 0.35 }); cue(st + et, 'pop');
  }
  // 7 · eight -> two -> null
  {
    const st = cut(7), tw = Wd('two', 7) - st, no = Wd('nothing', 7) - st, nu = Wd('null', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.04, note: 'arrow 8->2 on "two"; 2\'s next goes to null on "nothing"',
      draw(lt) {
        K.memory(lt);
        node(A, 5, { nextText: '740', addr: '200' }); node(B, 8, { nextText: '512', addr: '740', hi: lt < tw });
        K.llLink(AB, 1, C.cyan);
        K.llLink(BC, seg(lt, 0.1, tw), C.yellow);
        node(Cn, 2, { sc: pop(lt, tw - 0.35), addr: '512', hi: lt > tw, nextText: lt > nu ? 'null' : null });
        if (lt > no - 0.1) { K.llLink([[395, 995], [430, 900], [515, 932]], seg(lt, no - 0.1, nu), C.yellow, 10); nullBlock(600, 940, lt > nu, pop(lt, no)); }
      } });
    cue(st, 'whoosh'); cue(st + tw, 'pop'); cue(st + nu, 'thud', { gain: 0.45 });
  }
  // 8 · null means the chain ends here
  {
    const st = cut(8), nu = Wd('null', 8) - st, en = Wd('ends', 8) - st;
    add({ id: 'S09', at: st, cam: [640, 700], zoom: 0.05, note: 'tidy chain; null highlighted; END OF THE CHAIN pill on "ends"',
      draw(lt) {
        paper();
        chain(700);
        nullBlock(930, 700, true, 1.15 * pop(lt, Math.min(nu, 0.3)));
        K.pill('END OF THE CHAIN', 540, 960, 60, C.ink, C.white, pop(lt, en));
        if (lt > en) K.arrow(930, 850, 150, -Math.PI / 2, clamp((lt - en) * 5));
      } });
    cue(st, 'whoosh'); cue(st + en, 'thud', { gain: 0.4 });
  }
  // 9 · surprise: not side by side
  {
    const st = cut(9), su = Wd('surprise', 9) - st, sd = Wd('side', 9) - st, me = Wd('memory', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 750], zoom: 0.05, note: 'memory full of other data cells; three nodes sit far apart; NOT SIDE BY SIDE pill',
      draw(lt) {
        K.memory(lt);
        const cells = [[640, 500], [850, 500], [190, 815], [400, 815], [700, 1060], [900, 1060]];
        cells.forEach(([x, y], i) => K.takenCell(x, y, 1.05 * pop(lt, 0.15 + i * 0.08)));
        node([290, 500], 5, { hi: true, addr: '200' }); node([760, 780], 8, { hi: true, addr: '740' }); node([300, 1060], 2, { hi: true, addr: '512' });
        K.llLink([[365, 575], [420, 690], [620, 760]], 1); K.llLink([[835, 858], [700, 930], [380, 975]], 1);
        K.pill('NOT SIDE BY SIDE', 540, 290, 62, C.yellow, C.ink, pop(lt, Math.max(su, sd - 0.6)));
        K.pill('RED = OTHER DATA', 750, 1190, 34, C.red, C.white, pop(lt, me - 0.3));
      } });
    cue(st, 'whoosh'); cue(st + su, 'pop'); cue(st + sd, 'boing', { gain: 0.35 });
  }
  // 10 · add at front: only arrows change
  {
    const st = cut(10), ad = Wd('adding', 10) - st, ar = Wd('arrows', 10) - st, no = Wd('nothing', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 750], zoom: 0.04, note: 'new node 7 pops in; its arrow links to 5; HEAD moves to 7 on "arrows"; 0 SHIFTS',
      draw(lt) {
        paper();
        const a = [300, 640], b = [760, 820], c = [300, 1000], d = [760, 460];
        K.llNode(...a, 1, 5); K.llNode(...b, 1, 8); K.llNode(...c, 1, 2);
        K.llLink([[375, 700], [440, 800], [620, 820]], 1); K.llLink([[835, 898], [760, 1010], [445, 1000]], 1);
        K.llNode(...d, 1, 7, { sc: pop(lt, ad), hi: true });
        K.llLink([[835, 535], [700, 650], [448, 640]], seg(lt, ar - 0.5, ar - 0.05), C.yellow, 14);
        const m = eio(seg(lt, ar - 0.05, ar + 0.4));
        K.ptr(lerp(205, 665, m), lerp(640, 460, m) - 155, 'HEAD');
        K.pill('0 ITEMS SHIFTED', 540, 1145, 56, C.ink, C.white, pop(lt, no));
      } });
    cue(st, 'whoosh'); cue(st + ad, 'pop'); cue(st + ar - 0.45, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + ar, 'zip', { gain: 0.3 }); cue(st + no, 'thud', { gain: 0.35 });
  }
  // 11 · array: jump straight
  {
    const st = cut(11), ro = Wd('row', 11) - st, jp = Wd('jump', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 750], zoom: 0.05, note: 'array row 5 8 2; arc jumps to box 2 on "jump"',
      draw(lt) {
        paper();
        K.pill('ARRAY: ONE ROW', 540, 320, 62, C.ink, C.white, pop(lt, 0.02));
        K.arrayFrame(820, 3, 220, null, clamp((lt - 0.05) * 5));
        const p = seg(lt, jp, jp + 0.45);
        [5, 8, 2].forEach((v, i) => K.box(K.slotX(i, 3, 220), 820, { val: v, s: 1.15, idx: i, hi: i === 2 && p >= 1 }));
        K.jump(150, 640, K.slotX(2, 3, 220), 720, eio(p), C.yellow, 200);
        K.pill('1 JUMP', 540, 1130, 56, C.yellow, C.ink, pop(lt, jp + 0.45));
      } });
    cue(st, 'whoosh'); cue(st + jp, 'zip', { gain: 0.45 }); cue(st + jp + 0.45, 'pop');
  }
  // 12 · linked list can't jump
  {
    const st = cut(12), ct = Wd('catch', 12) - st, cn = Wd("can't", 12) - st, th = Wd('third', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 700], zoom: 0.05, note: 'chain; jump arc tries to reach the third node; red X on "can\'t"',
      draw(lt) {
        paper();
        K.pill('THE CATCH', 540, 310, 70, C.red, C.white, pop(lt, Math.min(ct, 0.4)));
        chain(820, { hi: (i) => i === 2 && lt > th }); nullBlock(930, 820, false);
        K.jump(150, 660, 700, 730, eio(seg(lt, cn - 0.5, cn)), C.red, 190);
        if (lt > cn) K.redX(430, 520, 0.4 * pop(lt, cn), 1);
        K.pill('NO DIRECT JUMP', 540, 1070, 54, C.ink, C.white, pop(lt, th));
      } });
    cue(st, 'whoosh'); cue(st + cn - 0.45, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + cn, 'slam', { gain: 0.35 });
  }
  // 13 · start at head, follow every arrow
  {
    const st = cut(13), sta = Wd('start', 13) - st, fo = Wd('follow', 13) - st, ev = Wd('every', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 750], zoom: 0.04, note: 'walker starts at head and hops 5 -> 8 -> 2, step counter 1,2,3',
      draw(lt) {
        paper();
        const h1 = seg(lt, fo, fo + 0.35), h2 = seg(lt, ev + 0.1, ev + 0.45);
        const n = lt < sta ? 0 : h2 >= 1 ? 3 : h1 >= 1 ? 2 : 1;
        K.pill(`NODES VISITED: ${n}`, 540, 360, 62, C.ink, C.white);
        chain(820, { hi: (i) => i < n }); nullBlock(930, 820, false);
        K.ptr(160, 630, 'HEAD', 1.1 * pop(lt, 0.02));
        const wx = h1 < 1 ? lerp(XS[0], XS[1], eio(h1)) : lerp(XS[1], XS[2], eio(h2));
        const wy = 940 - Math.sin(Math.PI * (h1 < 1 ? h1 : h2)) * 60;
        if (lt > sta) K.walker(wx - 48, wy, 1.2);
      } });
    cue(st, 'whoosh'); cue(st + sta, 'pop', { gain: 0.35 }); cue(st + fo + 0.3, 'tock', { gain: 0.4 }); cue(st + ev + 0.4, 'tock', { gain: 0.4 });
  }
  // 14 · long list: O(n)
  {
    const st = cut(14), fi = Wd('finding', 14) - st, lg = Wd('long', 14) - st, on = Wd('O', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 750], zoom: 0.03, note: 'long snake of 16 nodes, walker crawls through all, counter to 16; O(n) on "O of n"',
      draw(lt, d) {
        paper();
        const P = (i) => { const r = Math.floor(i / 4), c = i % 4; return [165 + (r % 2 ? 3 - c : c) * 250, 490 + r * 180]; };
        const u = 15 * seg(lt, fi, d - 0.25), k = Math.floor(u + 1e-6);
        for (let i = 0; i < 15; i++) line([P(i), P(i + 1)], C.ink, 12);
        for (let i = 0; i < 16; i++) {
          const [x, y] = P(i), hit = lt > fi && i <= k;
          rr(x - 68, y - 52, 136, 104, 22); ctx.fillStyle = hit ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
          ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(i + 1), x, y + 3);
        }
        const a = P(Math.min(k, 15)), b = P(Math.min(k + 1, 15));
        if (lt > fi) K.walker(lerp(a[0], b[0], u - k), lerp(a[1], b[1], u - k) - 62, 1);
        K.pill(`STEPS: ${lt > fi ? Math.min(16, k + 1) : 0}`, 540, 320, 62, C.ink, C.white, 1);
        K.pill('n ITEMS → O(n)', 540, 1150, 60, C.red, C.white, pop(lt, on));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + fi + i * 0.4, 'tock', { gain: 0.25 }); cue(st + on, 'slam', { gain: 0.35 });
  }
  // 15 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(15), ea = Wd('each', 15) - st, kn = Wd('knows', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 640], zoom: 0.02, note: 'REMEMBER + three step cards; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 56, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 490, 960, 1, 'NODE = VALUE + NEXT', false, pop(lt, 0.12), 56);
        K.stepCard(540, 700, 960, 2, 'HEAD STARTS THE CHAIN', lt > kn, pop(lt, kn - 0.15), 50);
        K.stepCard(540, 910, 960, 3, 'NO JUMPING: WALK IT', false, pop(lt, kn + 0.5), 52);
      } });
    cue(st, 'whoosh'); cue(st + ea, 'pop'); cue(st + kn, 'pop'); cue(st + kn + 0.5, 'pop', { gain: 0.3 });
  }
  // 15b · follow: student waves under the chain
  {
    const st = Wd('follow', 15) - 0.08;
    add({ id: 'S17', at: st, cam: [540, 650], zoom: 0.03, note: 'chain + student waves; band 1120-1235 clear for the follow pill',
      draw(lt) {
        paper();
        chain(420); nullBlock(930, 420, false);
        K.man({ x: 540, y: 800, s: 0.38, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh');
  }
  // 16 · loop: the opening drawing exactly
  {
    const st = cut(16);
    add({ id: 'S18', at: st, cam: [540, 760], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { hookDraw(HOOK_P, 0, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// STACK vs QUEUE [race]: who hands back the newest item faster? Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rr, bigText } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const comma = (n) => Math.floor(n).toLocaleString('en-US');
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');

/** frame 0 / loop: both already running (a pop and a dequeue in progress), counters 0 */
const HOOK = { title: 'WHICH FINISHES FIRST?', pops: 0.55, q: 0.55, goal: 4 };

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const w = (word, i) => Wd(word, i) - cut(i);
  const wn = (word, i, n = 0) => { const h = T.words.filter((x) => x.line === i && nrm(x.w).startsWith(word))[n]; if (!h) throw new Error(`word ${word}#${n} missing in line ${i}`); return h.s - cut(i); };
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 54, y = 320) => K.pill(t, 540, y, size, bg, fg, pop(lt, a));

  // 0 · hook
  {
    const sk = w('stack', 0), qu = w('queue', 0), ne = w('newest', 0), pk = w('pick', 0);
    add({ id: 'S01', at: 0, cam: [540, 760], zoom: 0, note: 'frame 0: split race, a pop and a dequeue in progress, counters 0',
      draw(lt, d) {
        const u = eio(seg(lt, 0.3, d - 0.2));
        K.stqSplit({ ...HOOK, pops: lerp(0.55, 0.92, u), q: lerp(0.55, 1.3, u), hiL: (lt > sk && lt < qu) || lt > pk, hiR: (lt > qu && lt < ne) || lt > pk });
      } });
    cue(0.05, 'slide', { dur: 0.5, gain: 0.3 }); cue(sk, 'pop', { gain: 0.3 }); cue(qu, 'pop', { gain: 0.3 }); cue(pk, 'pop');
  }
  // 1 · pile of plates
  const PL = (i) => 1030 - i * 66;
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'four plates stack up, numbered 1 to 4',
      draw(lt) {
        paper(); head('STACK: A PILE OF PLATES', lt, C.ink, C.white, 0.02, 50);
        for (let i = 0; i < 4; i++) K.plate(540, PL(i), 0.7 * pop(lt, 0.12 + i * 0.2), i + 1);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.14 + i * 0.2, 'thud', { gain: 0.22 });
  }
  // 2 · add and take from the top
  {
    const st = cut(2), ad = w('add', 2), tk = w('take', 2), tp = w('top', 2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.04, note: 'plate 5 lands on top, then lifts off: only the top moves',
      draw(lt) {
        paper(); head('ONLY THE TOP MOVES', lt, C.yellow, C.ink, 0.02, 50);
        for (let i = 0; i < 4; i++) K.plate(540, PL(i), 0.7, i + 1);
        const down = eio(seg(lt, ad - 0.1, ad + 0.4)), up = eio(seg(lt, tk, tk + 0.5));
        const y = lerp(420, PL(4), down) - up * 330;
        if (lt > ad - 0.1) K.plate(540, y, 0.7, 5, true);
        if (lt > ad - 0.1 && lt < tk) K.arrow(810, 560, 190, Math.PI / 2, 1, C.yellow);
        if (lt > tk) K.arrow(810, 560, 190, -Math.PI / 2, 1, C.yellow);
        if (lt > tp - 0.05) K.pill('TOP', 250, PL(4), 48, C.ink, C.yellow, pop(lt, tp - 0.05));
      } });
    cue(st, 'whoosh'); cue(st + ad + 0.35, 'thud', { gain: 0.4 }); cue(st + tk, 'zip', { gain: 0.35 });
  }
  // person line scene
  const PY = 1080, PS = 0.95, BX = 900;
  const PXS = [670, 530, 390, 250, 110];
  const shirts = [[C.shirt, C.shirtShade], [C.pink, C.pinkDark], [C.leaf, '#4A9558'], ['#B58AD6', '#9568B8'], [C.pot, '#B0603A']];
  // 3 · ticket line
  {
    const st = cut(3), tk = w('ticket', 3);
    add({ id: 'S04', at: st, cam: [540, 820], zoom: 0.03, note: 'four people in a line at a ticket booth',
      draw(lt) {
        paper(); head('QUEUE: A TICKET LINE', lt, C.ink, C.white, 0.02, 50);
        K.ticketBooth(BX, PY, 0.85);
        for (let i = 0; i < 4; i++) { const a = pop(lt, 0.12 + i * 0.2); if (a > 0) { ctx.save(); ctx.translate(PXS[i], PY); ctx.scale(a, a); ctx.translate(-PXS[i], -PY); K.qPerson(PXS[i], PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1, hi: false }); ctx.restore(); } }
      } });
    cue(st, 'whoosh'); [0.12, 0.32, 0.52, 0.72].forEach((t) => cue(st + t, 'pop', { gain: 0.22 }));
  }
  // 4 · join at the back, leave at the front
  {
    const st = cut(4), jn = w('join', 4), bk = w('back', 4), lv = w('leave', 4), fr = w('front', 4);
    add({ id: 'S05', at: st, cam: [540, 820], zoom: 0.03, note: 'person 5 joins at the back; person 1 leaves from the front',
      draw(lt) {
        paper(); head(lt > lv - 0.1 ? 'LEAVE AT THE FRONT' : 'JOIN AT THE BACK', lt, lt > lv - 0.1 ? C.yellow : C.ink, lt > lv - 0.1 ? C.ink : C.white, 0.02, 50);
        K.ticketBooth(BX, PY, 0.85);
        const jin = eo(seg(lt, jn - 0.1, jn + 0.7)), out = eio(seg(lt, lv, lv + 0.7));
        for (let i = 0; i < 4; i++) { const k = i === 0 ? out : 0; ctx.save(); ctx.globalAlpha = 1 - 0.9 * seg(k, 0.5, 1); K.qPerson(PXS[i] + k * 150, PY, PS, shirts[i][0], shirts[i][1], { badge: i + 1 }); ctx.restore(); }
        if (lt > jn - 0.1) K.qPerson(lerp(-110, PXS[4], jin), PY, PS, shirts[4][0], shirts[4][1], { badge: 5, hi: true });
        if (lt > bk) K.pill('BACK', PXS[4], 640, 44, C.white, C.ink, pop(lt, bk));
        if (lt > fr - 0.1) K.pill('FRONT', PXS[0], 640, 44, C.white, C.ink, pop(lt, fr - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + jn, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + lv, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + lv + 0.65, 'pop', { gain: 0.25 });
  }
  // 5 · same five items, go
  {
    const st = cut(5), fv = w('five', 5), nw = w('newest', 5), go = w('go', 5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.03, note: 'race reset: same five items, goal = item 5, counters 0, GO!',
      draw(lt) {
        K.stqSplit({ title: 'GET ITEM 5 OUT', pops: 0, q: 0, goal: 4, hiL: lt > nw, hiR: lt > nw });
        if (lt > go) bigText('GO!', 540, 830, 230, C.yellow, -0.08, pop(lt, go, 0.2));
      } });
    cue(st, 'whoosh'); cue(st + fv, 'pop', { gain: 0.3 }); cue(st + go, 'slam', { gain: 0.35 });
  }
  // 6 · what a step is
  {
    const st = cut(6), zr = w('zero', 6), pp = w('pop', 6), dq = w('dequeue', 6), sp = wn('step', 6, 0);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.03, note: 'both counters at zero; one pop = one step, one dequeue = one step',
      draw(lt) {
        const t = lt > dq - 0.1 ? 'ONE DEQUEUE = 1 STEP' : lt > pp - 0.1 ? 'ONE POP = 1 STEP' : 'BOTH START AT ZERO';
        K.stqSplit({ title: t, titleBg: lt > pp - 0.1 ? C.yellow : C.ink, titleFg: lt > pp - 0.1 ? C.ink : C.white, titleSc: 0.85 + 0.15 * pop(lt, lt > dq - 0.1 ? dq - 0.1 : lt > pp - 0.1 ? pp - 0.1 : 0, 0.25), pops: 0, q: 0, goal: 4, hiL: lt > pp - 0.1 && lt < dq - 0.1, hiR: lt > dq - 0.1 });
      } });
    cue(st, 'whoosh'); cue(st + pp - 0.1, 'pop', { gain: 0.3 }); cue(st + dq - 0.1, 'pop', { gain: 0.3 });
  }
  // 7 · stack pops 5 in one step
  {
    const st = cut(7), ps = w('pops', 7), fv = w('five', 7), one = w('one', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'stack close-up: item 5 pops out, counter STEPS: 1',
      draw(lt) {
        K.memory(lt); head('STACK: POP THE TOP', lt, C.yellow, C.ink, 0.02, 54, 270);
        const p = eio(seg(lt, ps - 0.05, fv + 0.25));
        K.stqStack(380, 1130, 1.3, p, { goal: 4 });
        K.stepCounter(810, 660, p >= 1 ? 1 : 0, { size: 60, bg: p >= 1 ? C.yellow : C.white, fg: C.ink });
        if (p >= 1) { K.tick(810, 860, 1.1 * pop(lt, fv + 0.25)); K.pill('GOT ITEM 5', 810, 1030, 44, C.yellow, C.ink, pop(lt, fv + 0.3)); }
      } });
    cue(st, 'whoosh'); cue(st + ps, 'zip', { gain: 0.35 }); cue(st + fv + 0.28, 'pop');
  }
  // 8 · stack done, queue just starting
  {
    const st = cut(8), dn = w('done', 8), qu = w('queue', 8), gt = w('getting', 8);
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.03, note: 'split: stack finished with 1 step; queue only starting its first dequeue',
      draw(lt, d) {
        K.stqSplit({ title: 'STACK IS DONE', titleSc: 0.85 + 0.15 * pop(lt, dn - 0.1, 0.25), pops: 1, q: lerp(0, 0.45, eio(seg(lt, qu, d - 0.1))), goal: 4, hiL: lt > dn - 0.1 && lt < qu, hiR: lt > qu });
      } });
    cue(st, 'whoosh'); cue(st + dn, 'pop', { gain: 0.35 }); cue(st + qu, 'slide', { dur: 0.5, gain: 0.25 });
  }
  // 9 · queue serves from the front
  {
    const st = cut(9), qu = w('queue', 9), sv = w('serve', 9), fr = w('front', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.03, note: 'queue close-up: serves only from the FRONT',
      draw(lt) {
        K.memory(lt); head('QUEUE: SERVE THE FRONT', lt, C.yellow, C.ink, 0.02, 54, 270);
        K.stqQueue(540, 740, 1.9, 0, { goal: 4, labels: true });
        if (lt > sv - 0.1) { K.qChevron(228, 1010, -1, 0.9, C.yellow, pop(lt, sv - 0.1)); K.pill('OUT', 228, 1130, 42, C.ink, C.yellow, pop(lt, sv)); }
        if (lt > fr) K.pill('GOAL: ITEM 5 IS AT THE BACK', 540, 1000 + 0, 40, C.white, C.ink, pop(lt, fr + 0.3) * 0);
      } });
    cue(st, 'whoosh'); cue(st + sv, 'pop', { gain: 0.3 });
  }
  // 10 · one, two, three, four leave, then five
  {
    const st = cut(10), ws = ['one', 'two', 'three', 'four', 'five'].map((x) => w(x, 10)), spw = w('steps', 10);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: 'queue close-up: items 1-4 leave one by one, then 5; counter climbs to 5',
      draw(lt) {
        K.memory(lt); head('QUEUE: 5 DEQUEUES FOR ITEM 5', lt, C.red, C.white, 0.02, 48, 270);
        let q = 0; ws.forEach((t) => { q += eio(seg(lt, t - 0.12, t + 0.38)); });
        K.stqQueue(540, 700, 1.9, q, { goal: 4, labels: true });
        const n = Math.floor(q + 1e-6);
        K.stepCounter(540, 1040, n, { size: 66, bg: n >= 5 ? C.yellow : n > 2 ? C.red : C.white, fg: n >= 5 ? C.ink : n > 2 ? C.white : C.ink });
        if (n >= 5) K.pill('GOT ITEM 5, FINALLY', 540, 1160, 40, C.yellow, C.ink, pop(lt, spw - 0.05));
      } });
    cue(st, 'whoosh'); ws.forEach((t) => cue(st + t + 0.3, 'tock', { gain: 0.45 }));
  }
  // 11 · stack wins
  {
    const st = cut(11), wn1 = w('wins', 11);
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.05, note: 'STACK WINS: stack 1 step, queue 5 steps',
      draw(lt) {
        K.stqSplit({ title: 'STACK WINS', titleSize: 70, titleBg: C.yellow, titleFg: C.ink, titleSc: 0.8 + 0.2 * pop(lt, 0, 0.3), pops: 1, q: 5, goal: 4, win: 'L', hiL: true });
        K.burst(100, 300, 2.2, 1 - seg(lt, 0.1, 0.9)); K.burst(980, 300, 2.2, 1 - seg(lt, 0.1, 0.9));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slam', { gain: 0.35 }); cue(st + wn1, 'sparkle', { dur: 0.6, gain: 0.55 });
  }
  // 12 · why: newest sits on top, O(1)
  {
    const st = cut(12), hb = w('hands', 12), nw = w('newest', 12), oo = w('o', 12);
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.03, note: 'stack close-up: the newest item is on top, popped in O(1)',
      draw(lt) {
        K.memory(lt); head('NEWEST = ON TOP', lt, C.white, C.ink, 0.02, 54, 270);
        const p = eio(seg(lt, hb, hb + 0.5));
        K.stqStack(380, 1130, 1.3, p, { goal: 4 });
        if (lt > nw) K.pill('NEWEST', 800, 620, 52, C.yellow, C.ink, pop(lt, nw));
        if (lt > oo - 0.1) K.pill('O(1)', 800, 880, 130, C.yellow, C.ink, pop(lt, oo - 0.1, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + hb, 'zip', { gain: 0.35 }); cue(st + oo, 'pop', { gain: 0.4 });
  }
  // 13 · a thousand items, a thousand steps
  {
    const st = cut(13), th = wn('thousand', 13, 0), th2 = wn('thousand', 13, 1);
    add({ id: 'S14', at: st, cam: [540, 700], zoom: 0.04, note: 'scoreboard for 1,000 items: stack 1 step, queue 1,000 steps',
      draw(lt) {
        paper(); head('NEWEST OF 1,000 ITEMS', lt, C.ink, C.white, 0.02, 50, 290);
        const n = lt < th ? 1 : lerp(1, 1000, eo(seg(lt, th2 - 0.2, th2 + 0.7)));
        const card = (y, name, num, bg, fg) => { rr(110, y, 860, 370, 46); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = fg; ctx.font = '900 54px Inter'; ctx.fillText(name, 540, y + 66); ctx.font = '900 210px Inter'; ctx.fillText(num, 540, y + 220); ctx.font = '900 40px Inter'; ctx.fillText('STEPS', 540, y + 335); };
        card(380, 'STACK', '1', C.yellow, C.ink);
        ctx.save(); const k = pop(lt, th - 0.1); if (k > 0) { ctx.translate(540, 975); ctx.scale(k, k); ctx.translate(-540, -975); card(790, 'QUEUE', comma(n), C.red, C.white); } ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + th, 'pop'); cue(st + th2 + 0.5, 'thud', { gain: 0.45 });
  }
  // 14 · oldest item: queue wins
  {
    const st = cut(14), od = w('oldest', 14), wi = w('wins', 14);
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.03, note: 'new race for the OLDEST item: queue 1 step, stack 5 pops',
      draw(lt, d) {
        const q = eio(seg(lt, od - 0.1, od + 0.45)), pops = 5 * seg(lt, od - 0.1, d - 0.15), win = lt > wi - 0.05;
        K.stqSplit({ title: win ? 'QUEUE WINS THIS ONE' : 'NOW GET ITEM 1 OUT', titleSize: win ? 56 : 52, titleBg: win ? C.yellow : C.ink, titleFg: win ? C.ink : C.white, titleSc: win ? 0.85 + 0.15 * pop(lt, wi - 0.05, 0.25) : 1, pops, q, goal: 0, win: win ? 'R' : undefined, hiR: win });
      } });
    cue(st, 'whoosh'); cue(st + od + 0.45, 'pop', { gain: 0.35 }); for (let i = 0; i < 5; i++) cue(st + od + i * 0.4, 'tock', { gain: 0.25 }); cue(st + wi, 'sparkle', { dur: 0.5, gain: 0.45 });
  }
  // 15 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(15), la = w('last', 15), qu = w('queue', 15), fo = w('follow', 15);
    add({ id: 'S16', at: st, cam: [540, 650], zoom: 0.02, note: 'REMEMBER two cards; student waves on "follow"; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 480, 960, 1, 'STACK: LAST IN, FIRST OUT', lt > la - 0.05 && lt < qu, pop(lt, la - 0.15), 44);
        K.stepCard(540, 680, 960, 2, 'QUEUE: FIRST IN, FIRST OUT', lt > qu - 0.05 && lt < fo, pop(lt, qu - 0.15), 44);
        if (lt > fo - 0.1) K.man({ x: 540, y: 920, s: 0.29 * pop(lt, fo - 0.1), arm: K.armPose(K.ARM.wave, K.ARM.point, 0.5 + 0.5 * Math.sin(lt * 7) * 0.4), mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + la, 'pop'); cue(st + qu, 'pop'); cue(st + fo, 'pop', { gain: 0.3 });
  }
  // 16 · loop: the opening drawing exactly
  {
    const st = cut(16);
    add({ id: 'S17', at: st, cam: [540, 760], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { K.stqSplit(HOOK); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

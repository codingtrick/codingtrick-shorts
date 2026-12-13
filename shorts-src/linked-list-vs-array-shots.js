// LINKED LIST vs ARRAY [race]: who adds to the front of 1,000 items faster? Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, line, rr, circle, bigText } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const comma = (n) => Math.floor(n).toLocaleString('en-US');

/** frame 0 / loop: the race just started (moves in progress, both counters at 0) */
const HOOK = { title: 'WHICH FINISHES FIRST?', k: 0.5, a: 0.55, h: 0 };

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 0 · hook
  {
    const st = cut(0), li = Wd('linked', 0) - st, ar = Wd('array', 0) - st, ad = Wd('adds', 0) - st, pk = Wd('pick', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.03, note: 'frame 0: split race, array last item mid-move, list arrow half drawn, counters 0',
      draw(lt) {
        const k = 0.5 + 2.7 * seg(lt, ad - 0.3, pk + 0.6), a = lerp(0.55, 1, eio(seg(lt, ad, ad + 1.1)));
        const pick = lt > pk;
        K.raceSplit({ title: HOOK.title, k, a, h: 0, hiL: pick || (lt > li && lt < ar), hiR: pick || (lt > ar && lt < ad) });
      } });
    cue(0.05, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + ar, 'pop', { gain: 0.35 }); cue(st + ad + 0.3, 'tock', { gain: 0.3 }); cue(st + pk, 'pop');
  }
  // 1-2 · the bench
  {
    const st = cut(1), pe = Wd('people', 1) - st, nc = Wd('newcomer', 2) - st, sl = Wd('slide', 2) - st;
    add({ id: 'S02', at: st, cam: [540, 750], zoom: 0.05, note: 'packed bench; newcomer at the front; everyone slides over',
      draw(lt) {
        paper();
        K.pill('ARRAY: A PACKED BENCH', 540, 310, 54, C.ink, C.white, pop(lt, 0.02));
        K.bench(540, 870, 940);
        const p = eio(seg(lt, sl - 0.6, sl + 0.3));
        const cols = [[C.leaf, '#4A9558'], [C.pot, '#B0603A'], [C.pink, C.pinkDark], [C.pants, C.pantsShade]];
        cols.forEach(([c, sh], i) => K.sitter(240 + i * 150 + 150 * p, 850, 0.5 * pop(lt, 0.05 + i * 0.07), c, sh, { mouth: lt > sl - 0.5 ? 'o' : 'smile', eyes: lt > sl - 0.5 ? 'wide' : 'n' }));
        if (lt > nc - 0.1) K.sitter(lerp(-90, 225, eo(seg(lt, nc - 0.1, sl))), 850, 0.5, C.shirt, C.shirtShade, { mouth: 'grin', brow: 0.6 });
        if (lt > sl - 0.6) for (let i = 0; i < 4; i++) K.arrow(315 + i * 150, 500, 130, 0, clamp((lt - sl + 0.6) * 5));
        K.pill('EVERYONE SLIDES', 540, 1140, 58, C.red, C.white, pop(lt, sl));
      } });
    cue(st, 'whoosh'); cue(st + nc, 'pop'); cue(st + sl - 0.55, 'slide', { dur: 0.8, gain: 0.4 }); cue(st + sl + 0.3, 'thud', { gain: 0.35 });
  }
  // 3 · treasure hunt
  {
    const st = cut(3), tr = Wd('treasure', 3) - st;
    add({ id: 'S03', at: st, cam: [540, 750], zoom: 0.05, note: 'three scattered clue cards chained to the chest',
      draw(lt) {
        paper();
        K.pill('LINKED LIST: TREASURE HUNT', 540, 320, 46, C.ink, C.white, pop(lt, 0.02));
        K.clueCard(280, 560, 1.1 * pop(lt, 0.02), 'CLUE 1', -0.07, true);
        K.clueCard(780, 750, 1.1 * pop(lt, 0.14), 'CLUE 2', 0.06, false);
        K.clueCard(300, 980, 1.1 * pop(lt, 0.26), 'CLUE 3', -0.04, false);
        K.treasureChest(790, 1090, 0.95 * pop(lt, tr - 0.2, 0.3));
        K.llLink([[430, 540], [770, 460], [775, 630]], seg(lt, 0.3, 0.6));
        K.llLink([[775, 865], [770, 990], [465, 980]], seg(lt, 0.55, 0.85));
        K.llLink([[310, 1095], [420, 1210], [640, 1110]], seg(lt, 0.8, 1.1));
      } });
    cue(st, 'whoosh'); cue(st + tr, 'sparkle', { dur: 0.4, gain: 0.3 });
  }
  // 4 · a new first clue
  {
    const st = cut(4), nw = Wd('new', 4) - st, pt = Wd('points', 4) - st, old = Wd('old', 4) - st;
    add({ id: 'S04', at: st, cam: [540, 750], zoom: 0.04, note: 'NEW CLUE drops in front; one arrow to the old first clue; others stay put',
      draw(lt) {
        paper();
        K.clueCard(760, 620, 1.1, 'CLUE 1', 0.05, lt > old);
        K.clueCard(300, 860, 1.1, 'CLUE 2', -0.05);
        K.clueCard(770, 1080, 1.1, 'CLUE 3', 0.04);
        K.llLink([[610, 650], [360, 640], [310, 745]], 1, C.ink, 8);
        K.llLink([[445, 900], [760, 850], [765, 965]], 1, C.ink, 8);
        K.clueCard(280, lerp(120, 450, eob(seg(lt, nw - 0.1, nw + 0.3))), lt > nw - 0.1 ? 1.15 : 0, 'NEW CLUE', -0.04, true);
        K.llLink([[440, 430], [720, 380], [750, 505]], seg(lt, pt - 0.1, pt + 0.35), C.yellow, 16);
        K.pill('OLD CLUES STAY PUT', 500, 320, 46, C.ink, C.white, pop(lt, old));
      } });
    cue(st, 'whoosh'); cue(st + nw + 0.15, 'thud', { gain: 0.35 }); cue(st + pt, 'slide', { dur: 0.4, gain: 0.3 });
  }
  // 5 · go
  {
    const st = cut(5), go = Wd('go', 5) - st, one = Wd('new', 5) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.04, note: 'race reset at 0; SAME INPUT; big GO!',
      draw(lt) {
        K.raceSplit({ title: 'SAME ITEMS, SAME NEW ONE', titleSize: 46, k: 0, a: 0, h: 0, hiL: lt > one, hiR: lt > one });
        if (lt > go) bigText('GO!', 540, 830, 230, C.yellow, -0.08, pop(lt, go, 0.2));
      } });
    cue(st, 'whoosh'); cue(st + go, 'slam', { gain: 0.35 });
  }
  // 6-7 · array close-up: move from the back
  {
    const st = cut(6), sl = Wd('slides', 6) - st, one = Wd('one', 6) - st, bk = Wd('back', 7) - st, ov = Wd('overwritten', 7) - st;
    add({ id: 'S06', at: st, cam: [600, 750], zoom: 0.03, note: 'array close-up: 1000 moves, then 999, then 998 (from the back)',
      draw(lt, d) {
        paper();
        const k = eio(seg(lt, sl - 0.1, sl + 0.7)) + eio(seg(lt, one - 0.1, one + 0.6)) + eio(seg(lt, bk - 0.3, bk + 0.3)) + 36 * seg(lt, ov, d);
        K.raceArray(600, 420, 1.45, k);
        K.stepCounter(540, 300, Math.floor(k + 1e-6), { size: 58, bg: k >= 3 ? C.red : C.ink });
        if (lt > bk - 0.3 && k < 3.99) { K.arrow(850, 1000, 180, -Math.PI / 2, clamp((lt - bk + 0.3) * 4)); }
        K.pill('START AT THE BACK', 250, 620, 34, C.yellow, C.ink, pop(lt, bk));
      } });
    cue(st, 'whoosh'); cue(st + sl + 0.6, 'tock', { gain: 0.45 }); cue(st + one + 0.55, 'tock', { gain: 0.45 }); cue(st + bk + 0.25, 'tock', { gain: 0.45 });
    for (let i = 0; i < 4; i++) cue(st + ov + 0.1 + i * 0.18, 'tock', { gain: 0.25 });
  }
  // 8-9 · list close-up: two pointer changes
  {
    const st = cut(8), pt = Wd('points', 8) - st, hd = Wd('head', 8) - st, mv = Wd('moves', 9) - st, nn = Wd('new', 9) - st;
    add({ id: 'S07', at: st, cam: [540, 750], zoom: 0.03, note: 'list close-up: arrow to old head (step 1), HEAD moves (step 2)',
      draw(lt) {
        paper();
        const a = eio(seg(lt, pt - 0.15, hd + 0.1)), h = eio(seg(lt, mv, nn + 0.25));
        K.raceList(640, 500, 1.35, a, h);
        const n = (a >= 1 ? 1 : 0) + (h >= 1 ? 1 : 0);
        K.stepCounter(540, 300, n, { size: 58, bg: n >= 2 ? C.yellow : C.ink, fg: n >= 2 ? C.ink : C.white });
        K.pill('1. LINK IT', 260, 900, 44, C.ink, C.white, pop(lt, pt));
        K.pill('2. MOVE HEAD', 260, 1010, 44, C.ink, C.white, pop(lt, mv));
        if (h >= 1) K.tick(260, 1140, 0.8 * pop(lt, nn + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + pt, 'slide', { dur: 0.4, gain: 0.35 }); cue(st + hd + 0.1, 'pop'); cue(st + nn + 0.25, 'pop');
  }
  // 10 · wrong order
  {
    const st = cut(10), mh = Wd('move', 10) - st, lose = Wd('lose', 10) - st;
    add({ id: 'S08', at: st, cam: [540, 750], zoom: 0.04, note: 'mistake: HEAD moves first, old chain is cut loose and turns red',
      draw(lt) {
        paper();
        const h = eio(seg(lt, mh, mh + 0.5)), lost = eio(seg(lt, lose - 0.1, lose + 0.5));
        K.raceList(640, 500, 1.35, 0, h, { lost });
        K.pill('WRONG ORDER', 540, 300, 60, C.red, C.white, pop(lt, 0.02));
        K.pill('LIST LOST', 250, 980, 52, C.red, C.white, pop(lt, lose));
        if (lt > lose) K.redX(250, 1130, 0.3 * pop(lt, lose), 1);
      } });
    cue(st, 'whoosh'); cue(st + mh + 0.2, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + lose, 'slam', { gain: 0.4 });
  }
  // 11 · still sliding
  {
    const st = cut(11);
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.04, note: 'split: list done at 2, array counter still climbing',
      draw(lt, d) {
        K.raceSplit({ title: 'ARRAY: STILL SLIDING', titleSize: 52, titleBg: C.red, k: lerp(420, 700, seg(lt, 0, d)) + (lt * 9) % 1 * 0.001, a: 1, h: 1 });
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.15 + i * 0.3, 'tock', { gain: 0.3 });
  }
  // 12 · winner
  {
    const st = cut(12), wn = Wd('wins', 12) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.05, note: 'LINKED LIST WINS, left panel lights up, array still going',
      draw(lt, d) {
        K.raceSplit({ title: 'LINKED LIST WINS', titleSize: 66, titleBg: C.yellow, titleFg: C.ink, titleSc: 0.8 + 0.2 * pop(lt, 0, 0.3), k: lerp(700, 780, seg(lt, 0, d)), a: 1, h: 1, win: true, hiL: true });
        K.burst(100, 300, 2.2, 1 - seg(lt, 0.1, 0.9)); K.burst(980, 300, 2.2, 1 - seg(lt, 0.1, 0.9));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slam', { gain: 0.35 }); cue(st + wn, 'sparkle', { dur: 0.6, gain: 0.55 });
  }
  // 13 · 1,000 vs 2
  {
    const st = cut(13), th = Wd('thousand', 13) - st, tw = Wd('two', 13) - st;
    add({ id: 'S11', at: st, cam: [540, 700], zoom: 0.04, note: 'scoreboard: array reaches 1,000; linked list 2',
      draw(lt) {
        paper();
        const n = lerp(780, 1000, eo(seg(lt, 0, th + 0.45)));
        const card = (y, name, num, bg, fg) => { rr(110, y, 860, 370, 46); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = fg; ctx.font = '900 54px Inter'; ctx.fillText(name, 540, y + 66); ctx.font = '900 210px Inter'; ctx.fillText(num, 540, y + 220); ctx.font = '900 40px Inter'; ctx.fillText('STEPS', 540, y + 335); };
        card(290, 'ARRAY', comma(n), C.red, C.white);
        ctx.save(); const k = pop(lt, tw - 0.25); if (k > 0) { ctx.translate(540, 895); ctx.scale(k, k); ctx.translate(-540, -895); card(710, 'LINKED LIST', '2', C.yellow, C.ink); } ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + th + 0.4, 'thud', { gain: 0.45 }); cue(st + tw, 'pop');
  }
  // 14 · O(n) vs O(1)
  {
    const st = cut(14), on = Wd('O', 14) - st, li = Wd('list', 14) - st;
    add({ id: 'S12', at: st, cam: [540, 750], zoom: 0.03, note: 'chart: array work rises O(n), list stays flat O(1)',
      draw(lt) {
        paper();
        K.pill('ADDING AT THE FRONT', 540, 300, 50, C.ink, C.white, pop(lt, 0.02));
        K.growthChart(570, 760, 740, 560, 1, [{ col: C.red, f: (u) => u, p: eio(seg(lt, 0.1, on + 0.3)) }, { col: C.yellow, f: () => 0.1, p: eio(seg(lt, li - 0.9, li + 0.2)) }], { xl: 'ITEMS IN THE LIST (n)', yl: 'STEPS' });
        K.pill('ARRAY  O(n)', 470, 560, 54, C.red, C.white, pop(lt, on));
        K.pill('LINKED LIST  O(1)', 640, 880, 50, C.yellow, C.ink, pop(lt, li));
      } });
    cue(st, 'whoosh'); cue(st + on, 'pop'); cue(st + li, 'pop');
  }
  // 15 · array jumps
  {
    const st = cut(15), jp = Wd('jumps', 15) - st, fv = Wd('five', 15) - st;
    add({ id: 'S13', at: st, cam: [540, 750], zoom: 0.04, note: 'array row; one jump straight to item 500',
      draw(lt) {
        paper();
        K.pill('GET ITEM 500: ARRAY', 540, 330, 54, C.ink, C.white, pop(lt, 0.02));
        const vals = ['1', '2', '…', '500', '…', '1000'], p = seg(lt, jp, fv + 0.1);
        rr(36, 750, 1008, 200, 34); ctx.fillStyle = C.floor; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
        vals.forEach((v, i) => K.box(K.slotX(i, 6, 164), 850, { val: v, s: 0.95, hi: i === 3 && p >= 1 }));
        K.jump(120, 680, K.slotX(3, 6, 164), 750, eio(p), C.yellow, 210);
        K.pill('1 JUMP', 540, 1100, 70, C.yellow, C.ink, pop(lt, fv + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + jp, 'zip', { gain: 0.45 }); cue(st + fv + 0.15, 'pop');
  }
  // 16 · list walks
  {
    const st = cut(16), wk = Wd('walks', 16) - st;
    add({ id: 'S14', at: st, cam: [540, 750], zoom: 0.03, note: 'linked list walk to item 500: hop counter climbs to 499',
      draw(lt, d) {
        paper();
        const u = seg(lt, 0.25, d - 0.2), hops = Math.round(499 * Math.pow(u, 1.6));
        K.stepCounter(540, 310, hops, { size: 58, bg: C.red });
        const P = [[200, 520], [540, 520], [880, 520], [880, 800], [540, 800], [200, 800], [200, 1080], [540, 1080], [880, 1080]];
        for (let i = 0; i < P.length - 1; i++) line([P[i], P[i + 1]], C.ink, 12);
        const lab = ['1', '2', '3', '…', '…', '…', '498', '499', '500'];
        const q = u * 8, c = Math.floor(q);
        P.forEach(([x, y], i) => { rr(x - 90, y - 60, 180, 120, 24); ctx.fillStyle = i <= q && lt > 0.25 ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
          ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(lab[i], x, y + 3); });
        const a = P[Math.min(c, 8)], b = P[Math.min(c + 1, 8)];
        K.walker(lerp(a[0], b[0], q - c), lerp(a[1], b[1], q - c) - 82, 1.1);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + wk + i * 0.3, 'tock', { gain: 0.3 });
  }
  // 17 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(17), fr = Wd('front', 17) - st, ju = Wd('jumps', 17) - st, fo = Wd('follow', 17) - st;
    add({ id: 'S15', at: st, cam: [540, 650], zoom: 0.02, note: 'REMEMBER two cards; student waves on "follow"; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 480, 960, 1, 'FRONT ADD: LINKED LIST', lt > fr && lt < ju, pop(lt, fr - 0.05), 48);
        K.stepCard(540, 680, 960, 2, 'JUMP TO ITEM: ARRAY', lt > ju && lt < fo, pop(lt, ju - 0.1), 52);
        if (lt > fo - 0.1) K.man({ x: 540, y: 920, s: 0.29 * pop(lt, fo - 0.1), arm: K.armPose(K.ARM.wave, K.ARM.point, 0.5 + 0.5 * Math.sin(lt * 7) * 0.4), mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + fr, 'pop'); cue(st + ju, 'pop'); cue(st + fo, 'pop', { gain: 0.3 });
  }
  // 18 · loop: the opening drawing exactly
  {
    const st = cut(18);
    add({ id: 'S16', at: st, cam: [540, 760], zoom: 0, note: 'loop shot: redraws frame 0',
      draw() { K.raceSplit(HOOK); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// WHAT IS O(log n)? Logarithmic time: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, line } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const BW = 780, BX = 540; // halving bar width / centre

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · hook: puzzled student, LOG TIME? then O(log n)
  {
    const st = cut(0), a = Wd('logarithmic', 0) - st, b = Wd('n', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'student puzzled, LOG TIME? pops on "logarithmic", O(log n) on "n"',
      draw(lt) {
        K.room();
        const hit = lt > a;
        K.man({ x: 540, y: 1200, s: 1.6, arm: K.armPose(K.ARM.down, K.ARM.hip, eio(seg(lt, 0, 0.4))), mouth: hit ? 'o' : 'flat', brow: hit ? 1 : 0.4, eyes: hit ? 'wide' : 'n', look: 0.6 });
        K.qmark(860, 520, pop(lt, 0.15), 1);
        if (hit && lt < b) bigText('LOG TIME?', 540, 340, 140, C.yellow, -0.04, eob(seg(lt, a, a + 0.25)));
        if (lt > b) bigText('O(log n)', 540, 340, 150, C.yellow, 0.03, pop(lt, b, 0.3));
      } });
    cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + a, 'boing', { gain: 0.5 }); cue(st + b, 'pop');
  }
  // 2 · I'm thinking of a number between 1 and 100
  {
    const st = cut(1), num = Wd('number', 1) - st, hun = Wd('hundred', 1) - st;
    add({ id: 'S02', at: st, cam: [640, 760], zoom: 0.08, note: 'student + mystery number box, 1 TO 100 pill on "hundred"',
      draw(lt) {
        paper();
        K.man({ x: 250, y: 1060, s: 1.0, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, 0.1, 0.5))), finger: 0.5, mouth: 'smile', look: 1 });
        K.box(730, 720, { val: '?', sc: pop(lt, num - 0.1) * 2.1 / 1, hi: lt > num });
        if (lt > hun) K.pill('1 TO 100', 730, 380, 70, C.ink, C.yellow, pop(lt, hun));
      } });
    cue(st, 'whoosh'); cue(st + num, 'pop'); cue(st + hun, 'pop');
  }
  // 3 · slow way: guess 1, 2, 3 ... up to a hundred tries
  {
    const st = cut(2), g = [Wd('one', 2), Wd('two', 2), Wd('three', 2)].map((x) => x - st), hun = Wd('hundred', 2) - st;
    const V = [1, 2, 3, '…', 100];
    add({ id: 'S03', at: st, cam: [540, 760], note: 'arrow steps over boxes 1,2,3 on the words, red 100 TRIES on "hundred"',
      draw(lt) {
        paper();
        K.arrayFrame(780, 5, 172, null, 1);
        let at = -1; g.forEach((t, i) => { if (lt > t) at = i; }); if (lt > hun) at = 4;
        V.forEach((v, i) => K.box(K.slotX(i), 780, { val: v, hi: i === at, red: i === at && at === 4 }));
        if (at >= 0) K.arrow(K.slotX(at), 560, 130, Math.PI / 2, 1);
        if (lt > hun) K.pill('UP TO 100 TRIES', 540, 1060, 64, C.red, C.white, pop(lt, hun));
      } });
    cue(st, 'whoosh'); g.forEach((t) => cue(st + t, 'tock', { gain: 0.5 })); cue(st + hun, 'alarm', { dur: 0.5, gain: 0.5 });
  }
  // 4 · guess the middle: fifty
  {
    const st = cut(3), mid = Wd('middle', 3) - st, fif = Wd('fifty', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], note: 'full bar 1..100, marker drops to the middle, GUESS 50',
      draw(lt) {
        paper();
        const d = eob(seg(lt, mid, mid + 0.3));
        K.rangeBar(BX, 760, BW, 0, 100, 100, { ends: ['1', '100'], guess: lt > mid ? 50 : null, gl: lt > fif ? '50' : '?' });
        if (lt > fif) K.pill('GUESS 50', 540, 450, 80, C.ink, C.yellow, pop(lt, fif));
        if (lt > mid && lt < fif + 0.3) K.burst(540, 760, 1.4 * d, clamp(1 - (lt - mid) * 1.2));
      } });
    cue(st, 'whoosh'); cue(st + mid, 'pop'); cue(st + fif, 'thud', { gain: 0.5 });
  }
  // 5 · "higher": throw away the lower half
  {
    const st = cut(4), hi = Wd('higher', 4) - st, th = Wd('throw', 4) - st;
    add({ id: 'S05', at: st, cam: [640, 760], zoom: 0.1, note: 'HIGHER pill, lower half greys out with a red X on "throw"',
      draw(lt) {
        paper();
        const lo = lerp(0, 50, eio(seg(lt, th, th + 0.5)));
        K.rangeBar(BX, 760, BW, lo, 100, 100, { ends: ['1', '100'], guess: 50, gl: '50' });
        if (lt > hi) K.pill('HIGHER!', 760, 450, 80, C.ink, C.yellow, pop(lt, hi));
        if (lt > th) K.redX(BX - BW / 4, 760, lerp(1.0, 0.6, eo(seg(lt, th, th + 0.2))), 1);
        if (lt > th + 0.3) K.pill('51 TO 100 LEFT', 540, 1000, 56, C.ink, C.white, pop(lt, th + 0.3));
      } });
    cue(st, 'whoosh'); cue(st + hi, 'pop'); cue(st + th, 'slam', { gain: 0.5 });
  }
  // 6 · every guess cuts it in half: 100, 50, 25
  {
    const st = cut(5), a = Wd('hundred', 5) - st, b = Wd('fifty', 5) - st, c = Wd('twenty', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'three bars: 100, 50, 25 (÷2 each)',
      draw(lt) {
        paper();
        const Y = [470, 760, 1050];
        K.rangeBar(BX, Y[0], BW, 0, 100, 100, { a: pop(lt, 0.1, 0.2) });
        K.pill('100', 190, Y[0] - 100, 60, C.ink, C.white, pop(lt, a));
        K.rangeBar(BX, Y[1], BW, lerp(0, 50, eio(seg(lt, b, b + 0.4))), 100, 100, { a: pop(lt, b - 0.1, 0.2) });
        K.pill('50', 190, Y[1] - 100, 60, C.ink, C.white, pop(lt, b));
        K.pill('÷ 2', 800, 615, 56, C.ink, C.yellow, pop(lt, b));
        K.rangeBar(BX, Y[2], BW, 50, lerp(100, 75, eio(seg(lt, c, c + 0.4))), 100, { a: pop(lt, c - 0.1, 0.2) });
        K.pill('25', 190, Y[2] - 100, 60, C.ink, C.white, pop(lt, c));
        K.pill('÷ 2', 800, 905, 56, C.ink, C.yellow, pop(lt, c));
      } });
    cue(st, 'whoosh'); [a, b, c].forEach((t) => cue(st + t, 'pop', { gain: 0.6 }));
  }
  // 7 · seven guesses always enough
  {
    const st = cut(6), sev = Wd('seven', 6) - st, en = Wd('always', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 740], zoom: 0.1, note: 'seven dots light up, big 7 on "seven", ALWAYS ENOUGH',
      draw(lt) {
        paper();
        for (let i = 0; i < 7; i++) {
          const x = 540 + (i - 3) * 130, on = pop(lt, 0.15 + i * 0.12, 0.2), last = i === 6;
          if (on > 0) { ctx.save(); ctx.translate(x, 800); ctx.scale(on, on); ctx.beginPath(); ctx.arc(0, 0, 56, 0, 6.2832); ctx.fillStyle = last && lt > sev ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
            ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(i + 1), 0, 3); ctx.restore(); }
        }
        if (lt > sev) bigText('7 GUESSES', 540, 450, 150, C.yellow, 0, pop(lt, sev, 0.3));
        if (lt > en) K.pill('ALWAYS ENOUGH', 540, 1060, 64, C.ink, C.white, pop(lt, en));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 7; i++) cue(st + 0.15 + i * 0.12, 'pop', { gain: 0.3 }); cue(st + sev, 'slam', { gain: 0.5 });
  }
  // 8 · binary search on a sorted list
  {
    const st = cut(7), bin = Wd('binary', 7) - st, hv = Wd('halving', 7) - st, so = Wd('sorted', 7) - st;
    const V = [12, 25, 37, 48, 60];
    add({ id: 'S08', at: st, cam: [540, 760], note: 'sorted row, middle box lights on "halving", BINARY SEARCH pill',
      draw(lt) {
        paper();
        K.arrayFrame(790, 5, 172, 'sorted', pop(lt, so - 0.2));
        V.forEach((v, i) => K.box(K.slotX(i), 790, { val: v, hi: lt > hv && i === 2, idx: i, sc: pop(lt, 0.05 + i * 0.05) }));
        if (lt > hv) K.burst(K.slotX(2), 790, 1.8, clamp(1 - (lt - hv) * 2));
        if (lt > bin) K.pill('BINARY SEARCH', 540, 450, 70, C.ink, C.yellow, pop(lt, bin));
        if (lt > hv) K.arrow(K.slotX(2), 560, 110, Math.PI / 2, clamp((lt - hv) * 5));
      } });
    cue(st, 'whoosh'); cue(st + bin, 'pop'); cue(st + hv, 'thud', { gain: 0.5 });
  }
  // 9 · surprise: a million items, only about twenty checks
  {
    const st = cut(8), mil = Wd('million', 8) - st, tw = Wd('twenty', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 740], zoom: 0.1, note: 'card 1,000,000 ITEMS then card 20 CHECKS (yellow) on "twenty"',
      draw(lt) {
        paper();
        K.pill('THE SURPRISE', 540, 430, 66, C.ink, C.yellow, pop(lt, 0.1));
        K.countCard(290, 740, pop(lt, 0.2, 0.3) * 1.25, lt > mil ? '1,000,000' : '?', false, 'ITEMS');
        K.countCard(790, 740, pop(lt, 0.3, 0.3) * 1.25, lt > tw ? '20' : '?', lt > tw, 'CHECKS');
        if (lt > tw - 0.1) K.arrow(540, 740, 100, 0, clamp((lt - tw + 0.1) * 6));
        if (lt > tw) K.burst(790, 740, 2.4, clamp(1 - (lt - tw) * 2));
      } });
    cue(st, 'whoosh'); cue(st + mil, 'pop'); cue(st + tw, 'slam', { gain: 0.5 });
  }
  // 10 · one by one: up to a million
  {
    const st = cut(9), one = Wd('one', 9) - st, mil = Wd('million', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], note: 'red scan sweeps a long row, stopwatch races, UP TO 1,000,000',
      draw(lt) {
        paper();
        K.stopwatch(540, 470, 0.42, lt * 11);
        const n = 9, x = (i) => K.slotX(i, n, 100);
        const sweep = (lt - one) * 7;
        for (let i = 0; i < n; i++) K.box(x(i), 900, { s: 0.7, val: '', red: lt > one && Math.floor(sweep) % n === i });
        if (lt > one) K.pill('ONE BY ONE', 540, 690, 56, C.ink, C.white, pop(lt, one));
        if (lt > mil) K.pill('UP TO 1,000,000', 540, 1110, 66, C.red, C.white, pop(lt, mil));
      } });
    cue(st, 'whoosh'); cue(st + one, 'tock', { gain: 0.5 }); cue(st + mil, 'alarm', { dur: 0.6, gain: 0.5 });
  }
  // 11 · each check halves: 1,000,000, 500,000, 250,000
  {
    const st = cut(10), a = Wd('million', 10) - st, b = Wd('five', 10) - st, c = Wd('two', 10) - st, d = Wd('on', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 740], zoom: 0.08, note: 'column 1,000,000 → 500,000 → 250,000 → … with ÷2',
      draw(lt) {
        paper();
        const Y = [430, 690, 950];
        K.pill('1,000,000', 540, Y[0], 90, C.ink, C.white, pop(lt, 0.1));
        if (lt > b - 0.1) K.arrow(540, 590, 60, Math.PI / 2, clamp((lt - b + 0.1) * 6));
        K.pill('500,000', 540, Y[1], 90, C.ink, C.white, pop(lt, b));
        if (lt > c - 0.1) K.arrow(540, 850, 60, Math.PI / 2, clamp((lt - c + 0.1) * 6));
        K.pill('250,000', 540, Y[2], 90, C.ink, C.white, pop(lt, c));
        K.pill('÷ 2', 830, 560, 56, C.ink, C.yellow, pop(lt, b)); K.pill('÷ 2', 830, 820, 56, C.ink, C.yellow, pop(lt, c));
        if (lt > d) bigText('. . .', 540, 1130, 110, C.yellow, 0, pop(lt, d));
      } });
    cue(st, 'whoosh'); [a, b, c, d].forEach((t) => cue(st + t, 'pop', { gain: 0.5 }));
  }
  // 12 · double the list, only one more check
  {
    const st = cut(11), dbl = Wd('doubles', 11) - st, one = Wd('one', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], note: '1 MILLION = 20 checks vs 2 MILLION = 21 checks, +1 CHECK on "one"',
      draw(lt) {
        paper();
        K.pill('1 MILLION', 290, 440, 60, C.ink, C.white, pop(lt, 0.1));
        K.countCard(290, 700, pop(lt, 0.1, 0.3) * 1.2, '20', false, 'CHECKS');
        K.pill('2 MILLION', 790, 440, 60, C.ink, C.yellow, pop(lt, dbl));
        K.countCard(790, 700, pop(lt, dbl, 0.3) * 1.2, '21', true, 'CHECKS');
        if (lt > one) bigText('+1 CHECK', 540, 980, 120, C.yellow, 0, pop(lt, one, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop'); cue(st + dbl, 'pop'); cue(st + one, 'slam', { gain: 0.5 });
  }
  // 13 · mistake: list must be sorted first
  {
    const st = cut(12), mis = Wd('mistake', 12) - st, so = Wd('sorted', 12) - st;
    const V = [64, 12, 90, 3, 45], T2 = [3, 1, 4, 0, 2];
    add({ id: 'S13', at: st, cam: [540, 760], note: 'unsorted row with red X on "mistake", slides into order on "sorted" + tick',
      draw(lt) {
        paper();
        const u = eio(seg(lt, so, so + 0.6));
        K.arrayFrame(790, 5, 172, null, 1);
        V.forEach((v, i) => K.box(lerp(K.slotX(i), K.slotX(T2[i]), u), 790 - Math.sin(u * Math.PI) * 60, { val: v, red: lt > mis && u < 1 }));
        if (lt > mis && u < 0.5) { K.pill('NOT SORTED', 540, 450, 70, C.red, C.white, pop(lt, mis)); K.redX(540, 1040, 0.45 * pop(lt, mis + 0.1), 1); }
        if (u >= 1) { K.pill('SORT FIRST', 540, 450, 70, C.ink, C.yellow, pop(lt, so + 0.6)); K.tick(540, 1040, pop(lt, so + 0.65)); }
      } });
    cue(st, 'whoosh'); cue(st + mis, 'slam', { gain: 0.5 }); cue(st + so, 'slide', { dur: 0.6, gain: 0.6 }); cue(st + so + 0.65, 'pop');
  }
  // 14 · remember: halve each step, O(log n)
  {
    const st = cut(13), hv = Wd('halve', 13) - st, ea = Wd('each', 13) - st, lg = Wd('log', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.08, note: 'three bars halving, O(log n) on "log"',
      draw(lt) {
        paper();
        K.rangeBar(BX, 440, BW, 0, 100, 100, { a: pop(lt, 0.1, 0.2) });
        K.rangeBar(BX, 680, BW, 0, lerp(100, 50, eio(seg(lt, hv, hv + 0.4))), 100, { a: pop(lt, hv - 0.1, 0.2) });
        K.rangeBar(BX, 920, BW, 0, lerp(100, 25, eio(seg(lt, ea + 0.3, ea + 0.7))), 100, { a: pop(lt, ea + 0.2, 0.2) });
        K.pill('÷ 2', 830, 560, 52, C.ink, C.yellow, pop(lt, hv)); K.pill('÷ 2', 830, 800, 52, C.ink, C.yellow, pop(lt, ea + 0.3));
        if (lt > lg) bigText('O(log n)', 540, 1130, 130, C.yellow, 0, pop(lt, lg, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + hv, 'pop', { gain: 0.5 }); cue(st + ea + 0.3, 'pop', { gain: 0.5 }); cue(st + lg, 'slam', { gain: 0.5 });
  }
  // 15 · grows very slowly (chart)
  {
    const st = cut(14), sl = Wd('slowly', 14) - st, hg = Wd('huge', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 740], zoom: 0.06, note: 'chart: red O(n) shoots up, yellow O(log n) barely climbs',
      draw(lt) {
        paper();
        const p = eio(seg(lt, 0.15, hg + 0.4));
        K.growthChart(540, 640, 680, 520, 1, [
          { f: (u) => u, col: C.red, p },
          { f: (u) => 0.3 * Math.log(1 + 4 * u) / Math.log(5), col: C.yellow, p },
        ], { xl: 'INPUT SIZE (n)', yl: 'STEPS' });
        K.pill('O(n)', 860, 400, 56, C.red, C.white, pop(lt, 0.8));
        K.pill('O(log n)', 790, 690, 52, C.ink, C.yellow, pop(lt, sl));
      } });
    cue(st, 'whoosh'); cue(st + 0.8, 'pop', { gain: 0.5 }); cue(st + sl, 'pop');
  }
  // 16 · keep halving + handle
  {
    const st = cut(15), hv = Wd('halving', 15) - st, say = Wd('say', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], note: 'student to camera, finger wag, ÷2 burst on "halving", @codingtrickes',
      draw(lt) {
        K.room();
        K.man({ x: 540, y: 1320, s: 1.6, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, 0, 0.4))), finger: lt > 0.35 ? Math.sin(lt * 11) * 0.35 : 0, mouth: lt > hv ? 'grin' : 'smirk', smirk: true, brow: 0.3 });
        if (lt > hv) { K.burst(540, 380, 2.2, 0.5 + 0.5 * Math.sin(lt * 8)); bigText('÷ 2', 540, 380, 220, C.yellow, 0, pop(lt, hv)); }
        K.pill('@codingtrickes', 540, 1120, 64, C.ink, C.yellow, pop(lt, say, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + hv, 'slam', { gain: 0.6 }); cue(st + say, 'pop');
  }
  return { shots: S, cues: CUES };
}

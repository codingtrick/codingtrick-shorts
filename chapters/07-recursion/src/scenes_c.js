// Scenes for lines 54-82: mistakes, uses, pros and cons, two practice challenges, recap, next chapter.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, callBox, fibTree, doll, dollRow, pauseIcon, phone } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const SUM = ['def sum_to(n):', '    if n == 0:', '        return 0', '    return n + sum_to(n - 1)'];
  const POW = ['def power(b, e):', '    if e == 0:', '        return 1', '    return b * power(b, e - 1)'];
  const SX = 1630;
  const frames = (list, cx = SX, yb = 830, gap = 100) => { list.forEach((f, i) => callBox(cx, yb - i * gap, f.label, { w: 470, h: 84, fs: 36, ...f })); };
  const pro = (text, y, a, bad = false) => { if (a <= 0) return; callBox(RC + 40, y, text, { w: 900, h: 100, fs: 40, sc: a, done: !bad, red: bad }); (bad ? cross : tick)(RC - 470, y, 1.1, a); };
  const folder = (x, y, wd, h, label, col, a = 1) => { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a, a);
    rr(-wd / 2, -h / 2 - 34, 200, 60, [20, 20, 0, 0]); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    rr(-wd / 2, -h / 2, wd, h, 24); ctx.fillStyle = col; ctx.fill(); ctx.stroke(); txt(label, -wd / 2 + 30, -h / 2 + 34, 32, C.ink, { w: 900, align: 'left' }); ctx.restore(); };
  const mistake = (n, lt, m) => chip('MISTAKE ' + n, RC, 215, 52, C.red, C.white, pop(lt, m));

  // 54 · mistake 1
  scene(54, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), n = w('never'), c = w('crashes'); cue(m, 'thud', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 1: forgetting the base case', RC, 215, 48, C.red, C.white, pop(lt, m));
      code(610, 300, ['def countdown(n):', '    print(n)', '    countdown(n - 1)'], { w: 900, fs: 42, hl: lt > n ? 2 : -1 });
      chip('never stops', 1700, 560, 38, C.red, C.white, pop(lt, n)); chip('RecursionError', RC, 760, 54, C.red, C.white, pop(lt, c));
    };
  });
  // 55 · mistake 2
  scene(55, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), i = w('instead'), f = w('forever'); cue(m, 'thud', 0.5); cue(f, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 2: not moving toward it', RC, 215, 48, C.red, C.white, pop(lt, m));
      code(590, 300, ['def factorial(n):', '    if n <= 1:', '        return 1', '    return n * factorial(n)'], { w: 900, fs: 40, hl: lt > i ? 3 : -1 });
      chip('same n every time!', RC, 700, 38, C.red, C.white, pop(lt, i)); chip('goes on forever', RC, 810, 46, C.ink, C.white, pop(lt, f));
    };
  });
  // 56 · mistake 3
  scene(56, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), r = w('return', 1), nn = w('none'); cue(m, 'thud', 0.5); cue(nn, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 3: forgetting to return', RC, 215, 48, C.red, C.white, pop(lt, m));
      code(590, 300, SUM.slice(0, 3).concat(['    n + sum_to(n - 1)']), { w: 900, fs: 40, hl: lt > r ? 3 : -1 });
      chip('missing: return', 1700, 640, 38, C.red, C.white, pop(lt, r)); chip('you get None', RC, 800, 54, C.ink, C.yellow, pop(lt, nn));
    };
  });
  // 57 · mistake 4
  scene(57, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), s = w('simple'), c = w('clever'); cue(m, 'thud', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 4: recursion for a simple job', RC, 215, 46, C.red, C.white, pop(lt, m));
      code(610, 300, ['total = 0', 'for i in range(1, n + 1):', '    total = total + i'], { w: 900, fs: 42, a: pop(lt, s) });
      chip('a simple loop is enough', RC, 640, 46, C.leaf, C.white, pop(lt, s)); chip("clever isn't always better", RC, 780, 42, C.ink, C.white, pop(lt, c));
    };
  });
  // 58 · bonus mistake: repeated work
  scene(58, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const b = w('bonus'), c = w('careful'), t = w('twice'); cue(b, 'pop', 0.5); cue(t, 'thud', 0.5);
    return (lt) => {
      fibTree(RC + 70, 330, 4, { gy: 165, red: lt > t ? ['c', 'd'] : [] });
      chip('BONUS: repeated work', RC + 70, 215, 48, C.yellow, C.ink, pop(lt, b));
      chip('two calls to itself?  be careful', RC + 70, 900, 38, C.ink, C.white, pop(lt, c));
    };
  });

  // 59 · folders
  scene(59, { man: pt }, (w, st, cue) => {
    const e = w('everywhere'), x = w('explorer'), i0 = w('inside', 0), i1 = w('inside', 1); cue(e, 'pop', 0.4); cue(i0, 'pop', 0.4); cue(i1, 'pop', 0.4);
    return (lt) => {
      chip('FILE EXPLORER', RC, 215, 50, C.ink, C.white, pop(lt, x));
      folder(RC, 560, 1000, 580, 'Documents', C.yellow, pop(lt, x)); folder(RC, 600, 780, 400, 'Projects', C.cyan, pop(lt, i0)); folder(RC, 650, 540, 220, 'Photos', C.pink, pop(lt, i1));
    };
  });
  // 60 · famous algorithms
  scene(60, { man: pt }, (w, st, cue) => {
    const m = w('merge'), q = w('quick'), b = w('binary'), t = w('trees'); [m, q, b, t].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      chip('FAMOUS RECURSIVE ALGORITHMS', RC, 230, 48, C.ink, C.white, pop(lt, 0.2));
      callBox(RC - 230, 420, 'merge sort', { w: 400, h: 110, fs: 46, col: C.shirt, sc: pop(lt, m) }); callBox(RC + 230, 420, 'quick sort', { w: 400, h: 110, fs: 46, col: C.leaf, sc: pop(lt, q) });
      callBox(RC - 230, 600, 'binary search', { w: 400, h: 110, fs: 44, col: C.pink, sc: pop(lt, b) }); callBox(RC + 230, 600, 'trees and graphs', { w: 400, h: 110, fs: 40, col: C.yellow, sc: pop(lt, t) });
    };
  });
  // 61 · nested data
  scene(61, { man: pt }, (w, st, cue) => {
    const n = w('nested'), m = w('menu'), l = w('lists', 0); cue(n, 'pop', 0.4); cue(l, 'pop', 0.4);
    return (lt) => {
      chip('NESTED DATA', RC, 230, 50, C.ink, C.white, pop(lt, n));
      code(RC - 470, 330, ['data = [1, [2, 3], [4, [5, 6]]]'], { w: 940, fs: 38, a: pop(lt, n) });
      chip('menu with sub-menus', RC, 530, 42, C.shirt, C.white, pop(lt, m)); chip('lists inside lists', RC, 640, 42, C.leaf, C.white, pop(lt, l));
      chip('a function can walk it by calling itself', RC, 760, 40, C.yellow, C.ink, pop(lt, l + 0.8));
    };
  });
  // 62 · natural fit
  scene(62, { man: man({ brow: 1, mouth: 'grin' }) }, (w, st, cue) => {
    const s = w('smaller'), nf = w('natural'); cue(s, 'pop', 0.4); cue(nf, 'sparkle', 0.6);
    return (lt) => {
      dollRow(RC, 830, 5, 4);
      chip('A SMALLER COPY OF ITSELF?', RC, 260, 50, C.shirt, C.white, pop(lt, s)); chip('USE RECURSION', RC, 390, 60, C.leaf, C.white, pop(lt, nf));
    };
  });

  // 63 · advantage: clarity
  scene(63, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('advantage'), s = w('short'), m = w('matches'); cue(s, 'pop', 0.4); cue(m, 'pop', 0.4);
    return (lt) => {
      chip('ADVANTAGES', RC, 215, 52, C.leaf, C.white, pop(lt, a)); pro('Short and clean code', 440, pop(lt, s)); pro('Matches how the problem is described', 620, pop(lt, m));
    };
  });
  // 64 · advantage: trees
  scene(64, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const t = w('trees'), d = w('divide'), l = w('loops'); cue(t, 'pop', 0.4); cue(d, 'pop', 0.4);
    return (lt) => {
      chip('ADVANTAGES', RC, 215, 52, C.leaf, C.white, 1); pro('Trees: much easier to write', 440, pop(lt, t)); pro('Divide and conquer: much easier', 620, pop(lt, d));
      chip('than with loops', RC, 790, 42, C.ink, C.white, pop(lt, l));
    };
  });
  // 65 · disadvantages
  scene(65, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const d = w('downsides'), s = w('stack'), o = w('overflow'), c = w('cost'); [s, o, c].forEach((x) => cue(x, 'thud', 0.4));
    return (lt) => {
      chip('DISADVANTAGES', RC, 215, 52, C.red, C.white, pop(lt, d));
      pro('Every call uses stack memory', 400, pop(lt, s), true); pro('Deep recursion can overflow', 560, pop(lt, o), true); pro('Each call has a small cost', 720, pop(lt, c), true);
    };
  });
  // 66 · verdict
  scene(66, { man: pt }, (w, st, cue) => {
    const r = w('repeat'), n = w('nested'), s = w('simple'); cue(r, 'thud', 0.4); cue(n, 'pop', 0.4); cue(s, 'pop', 0.4);
    return (lt) => {
      chip('DISADVANTAGES', RC, 215, 52, C.red, C.white, 1); pro('Naive versions can repeat work', 360, pop(lt, r), true);
      chip('NESTED PROBLEM: USE RECURSION', RC, 600, 48, C.leaf, C.white, pop(lt, n)); chip('SIMPLE PROBLEM: USE A LOOP', RC, 760, 48, C.shirt, C.white, pop(lt, s));
    };
  });

  // 67 · challenge one
  scene(67, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const c = w('challenge'), f = w('four'), t = w('ten'); cue(c, 'boing', 0.5); cue(t, 'sparkle', 0.5);
    return (lt) => {
      chip('CHALLENGE 1: SUM TO n', RC, 230, 54, C.yellow, C.ink, pop(lt, c));
      row(RC, 520, [1, 2, 3, 4], { gap: 200, frame: false, b: [0, 1, 2, 3].map((i) => ({ sc: pop(lt, f - 0.2 + i * 0.12) })) });
      chip('sum_to(4) = ?', RC - 200, 760, 56, C.ink, C.white, pop(lt, f)); chip('10', RC + 250, 760, 64, C.leaf, C.white, pop(lt, t));
    };
  });
  // 68 · pause
  scene(68, { man: man({ mouth: 'grin', brow: 1 }) }, (w, st, cue) => {
    const p = w('pause'), h = w('hint'), r = w('relate'); cue(p, 'pop', 0.5); cue(h, 'pop', 0.4);
    return (lt) => {
      pauseIcon(RC, 380, 1.7 * pop(lt, p), 1); chip('PAUSE AND TRY IT', RC, 560, 60, C.yellow, C.ink, pop(lt, p));
      chip('base case?', RC, 700, 46, C.leaf, C.white, pop(lt, h)); chip('sum_to(n) vs sum_to(n - 1)?', RC, 800, 42, C.shirt, C.white, pop(lt, r));
    };
  });
  // 69 · answer code
  scene(69, { man: pt }, (w, st, cue) => {
    const b = w('base'), r = w('recursive'); cue(b, 'pop', 0.4); cue(r, 'pop', 0.4);
    return (lt) => {
      chip('THE ANSWER', RC, 215, 50, C.leaf, C.white, pop(lt, 0.2));
      code(630, 290, SUM, { w: 880, fs: 42, upto: 1 + 3 * seg(lt, b - 0.2, r + 1), hl: lt > r ? 3 : lt > b ? 1 : -1 });
      chip('base case', 1740, 520, 34, C.leaf, C.white, pop(lt, b)); chip('recursive case', 1740, 640, 34, C.shirt, C.white, pop(lt, r));
    };
  });
  // 70 · calls go down
  scene(70, { man: pt }, (w, st, cue) => {
    const f4 = w('four', 0), t3 = w('three', 0), t2 = w('two', 0), o1 = w('one', 0), z0 = w('zero', 0); [f4, t3, t2, o1, z0].forEach((x) => cue(x, 'pop', 0.3));
    return (lt) => {
      code(590, 300, SUM, { w: 720, fs: 33, hl: 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      frames([['sum_to(4)', f4], ['sum_to(3)', t3], ['sum_to(2)', t2], ['sum_to(1)', o1], ['sum_to(0)', z0]].map(([label, t], i) => ({ label, sc: pop(lt, t), hi: i === 4 && lt > z0, col: i < 4 ? C.yellow : undefined })));
      chip('4 + sum_to(3)', 960, 780, 40, C.ink, C.white, pop(lt, f4 + 0.3));
    };
  });
  // 71 · answers flow back
  scene(71, { man: man({ brow: 1, mouth: 'grin' }) }, (w, st, cue) => {
    const z = w('zero'), o = w('one'), t = w('three'), s = w('six'), te = w('ten'), tm = w('time'), fr = w('frames'); [z, o, t, s, te].forEach((x) => cue(x, 'pop', 0.3));
    return (lt) => {
      code(590, 300, SUM, { w: 720, fs: 33, hl: 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      const rets = [[te, '10'], [s, '6'], [t, '3'], [o, '1'], [z, '0']];
      frames(['sum_to(4)', 'sum_to(3)', 'sum_to(2)', 'sum_to(1)', 'sum_to(0)'].map((label, i) => ({ label, done: lt > rets[i][0], ret: lt > rets[i][0] ? rets[i][1] : '', hi: false, col: lt > rets[i][0] ? undefined : C.yellow })));
      chip('O(n) time', 940, 760, 44, C.leaf, C.white, pop(lt, tm)); chip('n frames deep', 940, 870, 44, C.shirt, C.white, pop(lt, fr));
    };
  });
  // 72 · challenge two
  scene(72, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const c = w('challenge'), p = w('power'), u = w('using'); cue(c, 'boing', 0.5); cue(u, 'pop', 0.5);
    return (lt) => {
      chip('CHALLENGE 2: POWER', RC, 230, 54, C.yellow, C.ink, pop(lt, c));
      [0, 1, 2].forEach((i) => { callBox(RC - 300 + i * 300, 520, '2', { w: 140, h: 140, fs: 80, sc: pop(lt, p + i * 0.2) }); if (i < 2) txt('×', RC - 150 + i * 300, 520, 70, C.ink, { a: pop(lt, p + i * 0.2 + 0.1) }); });
      chip('power(2, 3) = ?', RC, 740, 58, C.ink, C.white, pop(lt, p)); chip('using recursion', RC, 860, 42, C.shirt, C.white, pop(lt, u));
    };
  });
  // 73 · base case of power
  scene(73, { man: man({ mouth: 'grin', brow: 1 }) }, (w, st, cue) => {
    const p = w('pause'), b = w('base'), z = w('zero'), o = w('one'); cue(p, 'pop', 0.4); cue(o, 'sparkle', 0.5);
    return (lt) => {
      pauseIcon(RC, 330, 1.2 * pop(lt, p), 1);
      chip('BASE CASE', RC, 520, 54, C.leaf, C.white, pop(lt, b)); chip('anything to the power 0 …', RC - 140, 660, 44, C.ink, C.white, pop(lt, z)); chip('= 1', RC + 330, 660, 54, C.yellow, C.ink, pop(lt, o));
    };
  });
  // 74 · recursive case of power
  scene(74, { man: pt }, (w, st, cue) => {
    const o = w('otherwise'), s = w('so'); cue(o, 'pop', 0.4); cue(s, 'pop', 0.5);
    return (lt) => {
      code(630, 280, POW, { w: 1000, fs: 44, hl: lt > o ? 3 : -1 });
      chip('2^3 = 2 × 2^2', RC, 760, 56, C.yellow, C.ink, pop(lt, s));
    };
  });
  // 75 · multiplication down and eight
  scene(75, { man: man({ brow: 1, mouth: 'grin' }) }, (w, st, cue) => {
    const c = w('continues'), e = w('eight'), sp = w('space'), ag = w('again'); cue(e, 'sparkle', 0.6);
    const V = ['2', '2', '2', '1'];
    return (lt) => {
      V.forEach((v, i) => { const x = RC - 380 + i * 210; callBox(x, 480, v, { w: 130, h: 130, fs: 76, sc: pop(lt, c + i * 0.5), col: i === 3 ? C.leaf : C.white }); if (i < 3) txt('×', x + 105, 480, 64, C.ink, { a: pop(lt, c + i * 0.5 + 0.3) }); });
      txt('=', RC + 340, 480, 70, C.ink, { a: pop(lt, e - 0.2) }); callBox(RC + 480, 480, '8', { w: 150, h: 130, fs: 80, hi: true, sc: pop(lt, e) });
      chip('O(n) time', RC - 120, 740, 44, C.leaf, C.white, pop(lt, ag)); chip('O(n) space', RC + 160, 740, 44, C.shirt, C.white, pop(lt, sp));
    };
  });

  // 76-79 · recap cards
  const RECAP = ['A function that calls itself', 'Base case + recursive case', 'Call stack and stack overflow', 'Factorial: n calls. Fib: repeats'], RCOL = [C.shirt, C.leaf, C.red, C.pink];
  const recap = (i, k, key) => scene(76 + i, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w(key); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('RECAP', RC, 215, 50, C.ink, C.white, 1);
      RECAP.forEach((t, j) => { if (j <= k) Q.card(t, RC, 340 + j * 160, j + 1, j === k ? pop(lt, a) : 1, RCOL[j], 940); });
    };
  });
  recap(0, 0, 'recursion'); recap(1, 1, 'every'); recap(2, 2, 'call'); recap(3, 3, 'factorial');
  // 80 · shorts follow
  scene(80, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const s = w('seven'), r = w('recursion'), o = w('overflow'); cue(s, 'pop', 0.6); cue(r, 'pop', 0.5); cue(o, 'pop', 0.5);
    return (lt) => {
      chip('7 SHORTS THIS WEEK', RC, 230, 50, C.ink, C.yellow, pop(lt, 0.2));
      ['What is recursion', 'Base case', 'Factorial', 'Call stack', 'Fibonacci', 'Stack overflow', 'Race'].forEach((t, i) => phone(slotX(i, 7, 190, RC), 520, (i === 0 && lt > r) || (i === 5 && lt > o) ? 1.05 : 0.85, t, [C.shirt, C.leaf, C.red, C.pink][i % 4], pop(lt, 0.3 + i * 0.1)));
      chip('what is recursion', 900, 790, 42, C.shirt, C.white, pop(lt, r)); chip('stack overflow', 1470, 790, 42, C.red, C.white, pop(lt, o));
    };
  });
  // 81 · next: searching
  scene(81, { man: pt }, (w, st, cue) => {
    const n = w('next'), l = w('linear'), b = w('binary'); cue(n, 'pop', 0.6); cue(b, 'sparkle', 0.6);
    return (lt) => {
      chip('NEXT: CHAPTER 8 · SEARCHING', RC, 250, 50, C.ink, C.white, pop(lt, 0.4));
      row(RC, 520, [3, 8, 12, 17, 21, 26, 30], { gap: 160, frame: false, b: [0, 1, 2, 3, 4, 5, 6].map((i) => ({ sc: pop(lt, 0.5 + i * 0.1), hi: lt > b && i === 3 })) });
      chip('linear search', RC - 430, 780, 46, C.shirt, C.white, pop(lt, l)); chip('binary search: much faster', RC + 200, 780, 44, C.leaf, C.white, pop(lt, b));
    };
  });
  // 82 · subscribe
  scene(82, { man: (lt) => ({ arm: M.wave, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'sparkle', 0.7);
    return (lt) => { bigText('SUBSCRIBE', RC, 400, 160, C.yellow, -0.03, pop(lt, a)); chip('@codingtrickes', RC, 620, 64, C.ink, C.white, pop(lt, a + 0.2)); chip('see you in the next lesson', RC, 800, 46, C.shirt, C.white, pop(lt, a + 0.6)); };
  });
}

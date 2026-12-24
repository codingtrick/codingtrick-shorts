// Scenes for lines 26-53: tracing factorial, the call stack, stack overflow, Fibonacci, complexity, loops vs recursion.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, callBox, fibTree, plate, pauseIcon } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const FACT = ['def factorial(n):', '    if n <= 1:', '        return 1', '    return n * factorial(n - 1)'];
  const FIB = ['def fib(n):', '    if n < 2:', '        return n', '    return fib(n-1) + fib(n-2)'];
  const LOOPF = ['def factorial(n):', '    result = 1', '    for i in range(2, n + 1):', '        result = result * i', '    return result'];
  const SX = 1580;
  /** call stack column: list of {label, sc, ret, hi, done, red}; bottom first */
  const frames = (list, cx = SX, yb = 830, gap = 104) => { list.forEach((f, i) => callBox(cx, yb - i * gap + (f.dy || 0), f.label, { w: 470, h: 88, fs: 36, ...f })); };
  const stackBox = (cx, yb, w, h) => { ctx.save(); line([[cx - w / 2, yb - h], [cx - w / 2, yb + 24], [cx + w / 2, yb + 24], [cx + w / 2, yb - h]], C.ink, 12); ctx.restore(); };
  const tbl = (x, y, rows, shown, wd = 1200) => Q.table(x, y, rows, shown, { w: wd, rh: 96 });

  // 26 · trace: call factorial(3)
  scene(26, { man: pt }, (w, st, cue) => {
    const c = w('call'), n = w('needs'); cue(c, 'pop', 0.5); cue(n, 'pop', 0.4);
    return (lt) => {
      chip('TRACE: factorial(3)', 960, 215, 44, C.ink, C.white, pop(lt, 0.2));
      code(590, 290, FACT, { w: 740, fs: 33, hl: lt > n ? 3 : -1 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, pop(lt, 0.4));
      frames([{ label: 'factorial(3)', sc: pop(lt, c), hi: true }]);
      chip('needs 3 × factorial(2)', 960, 720, 40, C.yellow, C.ink, pop(lt, n));
    };
  });
  // 27 · each call waits
  scene(27, { man: man({ mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('wait'), b = w('finish'); cue(a, 'thud', 0.4); cue(b, 'pop', 0.4);
    return (lt) => {
      code(590, 290, FACT, { w: 740, fs: 33, hl: 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      frames([{ label: 'factorial(3)', sc: 1, col: C.yellow }, { label: 'factorial(2)', sc: pop(lt, b), hi: true }]);
      chip('WAITING...', 960, 720, 46, C.red, C.white, pop(lt, a));
    };
  });
  // 28 · call factorial(1): base case
  scene(28, { man: pt }, (w, st, cue) => {
    const c = w('calls'), b = w('base'), r = w('returns'); cue(c, 'pop', 0.4); cue(r, 'sparkle', 0.5);
    return (lt) => {
      code(590, 290, FACT, { w: 740, fs: 33, hl: lt > b ? 2 : 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      frames([{ label: 'factorial(3)', col: C.yellow }, { label: 'factorial(2)', col: C.yellow }, { label: 'factorial(1)', sc: pop(lt, c), hi: lt < r, done: lt >= r, ret: lt >= r ? '1' : '' }]);
      chip('BASE CASE: returns 1', 960, 720, 42, C.leaf, C.white, pop(lt, b));
    };
  });
  // 29 · answers flow back up (2)
  scene(29, { man: pt }, (w, st, cue) => {
    const r = w('returns'), tt = w('two', 1); cue(r, 'sparkle', 0.5);
    return (lt) => {
      code(590, 290, FACT, { w: 740, fs: 33, hl: 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      frames([{ label: 'factorial(3)', col: C.yellow }, { label: 'factorial(2)', done: lt > r, hi: lt <= r, ret: lt > r ? '2' : '' }, { label: 'factorial(1)', sc: 1 - eo(seg(lt, 0.2, 0.7)), done: true, ret: '1' }]);
      chip('answers flow back up', 960, 650, 42, C.shirt, C.white, pop(lt, 0.4));
      chip('2 × 1 = 2', 960, 780, 52, C.yellow, C.ink, pop(lt, r));
    };
  });
  // 30 · factorial(3) = 6
  scene(30, { man: man({ brow: 1, mouth: 'grin' }) }, (w, st, cue) => {
    const r = w('returns'), s = w('six'), wn = w('went'), cm = w('came'); cue(s, 'sparkle', 0.6);
    return (lt) => {
      code(590, 290, FACT, { w: 740, fs: 33, hl: 3 });
      chip('CALL STACK', SX, 215, 40, C.cyan, C.navy, 1);
      frames([{ label: 'factorial(3)', done: lt > s, hi: lt <= s, ret: lt > s ? '6' : '' }, { label: 'factorial(2)', sc: 1 - eo(seg(lt, 0.1, 0.6)), done: true, ret: '2' }]);
      chip('3 × 2 = 6', 960, 700, 54, C.yellow, C.ink, pop(lt, r));
      chip('calls went DOWN', 840, 790, 40, C.red, C.white, pop(lt, wn)); chip('answers came UP', 840, 880, 40, C.leaf, C.white, pop(lt, cm));
    };
  });

  // 31 · the call stack
  scene(31, { man: pt }, (w, st, cue) => {
    const r = w('remember'), s = w('stack'); cue(r, 'pop', 0.4); cue(s, 'sparkle', 0.6);
    return (lt) => {
      chip('THE CALL STACK', RC, 215, 52, C.cyan, C.navy, pop(lt, s));
      stackBox(RC, 800, 520, 500);
      ['factorial(3)', 'factorial(2)', 'factorial(1)'].forEach((t, i) => callBox(RC, 750 - i * 104 - (1 - eob(seg(lt, r + i * 0.4, r + i * 0.4 + 0.4))) * 160, t, { w: 440, h: 88, fs: 38, sc: seg(lt, r + i * 0.4, r + i * 0.4 + 0.1) > 0 ? 1 : 0, hi: i === 2 }));
      chip('remembers every waiting call', RC + 20, 905, 36, C.ink, C.white, pop(lt, r));
    };
  });
  // 32 · stack frame
  scene(32, { man: pt }, (w, st, cue) => {
    const b = w('box'), v = w('value'), rt = w('return'); cue(b, 'pop', 0.4); cue(v, 'pop', 0.4); cue(rt, 'pop', 0.4);
    return (lt) => {
      chip('A STACK FRAME', RC, 215, 50, C.ink, C.white, pop(lt, 0.2));
      const s = pop(lt, b); ctx.save(); ctx.translate(RC, 560); ctx.scale(s, s);
      rr(-380, -230, 760, 460, 36); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-380, -240, 760, 460, 36); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
      rr(-380, -240, 760, 96, [36, 36, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke(); txt('factorial(3)', 0, -190, 56, C.white, {});
      ctx.restore();
      chip('n = 3', RC - 160, 520, 56, C.yellow, C.ink, pop(lt, v)); chip('its own value of n', RC + 150, 520, 36, C.ink, C.white, pop(lt, v + 0.1));
      chip('where to return to', RC, 680, 46, C.shirt, C.white, pop(lt, rt));
    };
  });
  // 33 · push and pop
  scene(33, { man: pt }, (w, st, cue) => {
    const pu = w('pushed'), po = w('popped'), ch = w('chapter'); cue(pu, 'pop', 0.5); cue(po, 'whoosh', 0.5);
    return (lt) => {
      stackBox(RC, 800, 520, 560);
      callBox(RC, 750, 'factorial(3)', { w: 440, h: 88, fs: 38 }); callBox(RC, 646, 'factorial(2)', { w: 440, h: 88, fs: 38 });
      const inP = eo(seg(lt, pu, pu + 0.5)), outP = eo(seg(lt, po, po + 0.5));
      if (lt > pu) callBox(RC, 542 - (1 - inP) * 260 - outP * 260, 'factorial(1)', { w: 440, h: 88, fs: 38, hi: true, a: 1 - outP });
      chip('PUSH', RC + 480, 560, 44, C.leaf, C.white, pop(lt, pu)); chip('POP', RC + 480, 700, 44, C.red, C.white, pop(lt, po));
      chip('same stack as chapter 5', RC - 20, 905, 36, C.ink, C.white, pop(lt, ch));
    };
  });
  // 34 · running vs paused
  scene(34, { man: pt }, (w, st, cue) => {
    const r = w('running'), p = w('paused'), wt = w('waiting'); cue(r, 'pop', 0.5); cue(p, 'pop', 0.5);
    return (lt) => {
      stackBox(RC - 160, 840, 520, 560);
      callBox(RC - 160, 790, 'factorial(3)', { w: 440, h: 88, fs: 38, col: C.yellow }); callBox(RC - 160, 686, 'factorial(2)', { w: 440, h: 88, fs: 38, col: C.yellow });
      callBox(RC - 160, 582, 'factorial(1)', { w: 440, h: 88, fs: 38, hi: lt > r, done: lt > r });
      chip('RUNNING', RC + 250, 582, 40, C.leaf, C.white, pop(lt, r));
      chip('PAUSED', RC + 250, 738, 40, C.red, C.white, pop(lt, p)); chip('waiting for answers', RC + 330, 850, 36, C.ink, C.white, pop(lt, wt));
    };
  });

  // 35 · stack fills up
  scene(35, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const l = w('limited'), k = w('keeps'), f = w('fills'); cue(l, 'pop', 0.4); cue(f, 'thud', 0.5);
    return (lt) => {
      stackBox(RC, 860, 520, 600);
      const n = Math.floor(9.99 * seg(lt, k - 0.5, f + 0.3));
      for (let i = 0; i < n; i++) callBox(RC, 826 - i * 64, 'f(n)', { w: 440, h: 54, fs: 32, red: i === n - 1 && lt > f });
      chip('MEMORY IS LIMITED', 1680, 330, 36, C.ink, C.white, pop(lt, l));
      chip('FULL!', 1680, 480, 56, C.red, C.white, pop(lt, f));
    };
  });
  // 36 · plates topple
  scene(36, { man: pt }, (w, st, cue) => {
    const g = w('growing'), tp = w('topples'); cue(tp, 'thud', 0.6);
    return (lt) => {
      const n = Math.floor(2 + 11 * seg(lt, 0.3, tp)), fall = eio(seg(lt, tp, tp + 0.9));
      for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(RC + fall * (i - 5) * 52, 840 - i * 44 + fall * i * 8); ctx.rotate(fall * (i % 2 ? 1 : -1) * 0.07 * i); plate(0, 0, 0.8); ctx.restore(); }
      chip('A PILE OF PLATES', RC, 215, 50, C.ink, C.white, pop(lt, 0.2));
      chip('TOO TALL!', 720, 420, 54, C.red, C.white, pop(lt, tp));
    };
  });
  // 37 · RecursionError
  scene(37, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const c = w('crashes'), p = w('python'), e = w('recursionerror'); cue(c, 'thud', 0.6);
    return (lt) => {
      chip('STACK OVERFLOW', RC, 260, 64, C.red, C.white, pop(lt, c));
      const a = pop(lt, p); ctx.save(); ctx.translate(RC, 560); ctx.scale(a, a);
      rr(-450, -150, 900, 300, 26); ctx.fillStyle = '#06131F'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
      txt('RecursionError:', -410, -60, 54, C.red, { align: 'left', mono: true }); txt('maximum recursion depth', -410, 20, 44, C.white, { align: 'left', mono: true }); txt('exceeded', -410, 85, 44, C.white, { align: 'left', mono: true }); ctx.restore();
      chip('Python error name', RC, 800, 40, C.yellow, C.ink, pop(lt, e));
    };
  });
  // 38 · ~1000 calls
  scene(38, { man: pt }, (w, st, cue) => {
    const t = w('thousand'), d = w('default'), c = w('correct'); cue(t, 'pop', 0.5); cue(c, 'thud', 0.4);
    return (lt) => {
      bigText('1,000', RC, 360, 190, C.yellow, -0.02, pop(lt, t)); chip('NESTED CALLS BY DEFAULT IN PYTHON', RC, 540, 40, C.ink, C.white, pop(lt, d));
      code(RC - 450, 640, ['import sys', 'print(sys.getrecursionlimit())  # 1000'], { w: 900, fs: 34, a: pop(lt, d) });
      chip('even a correct function can fail', RC, 880, 40, C.red, C.white, pop(lt, c));
    };
  });
  // 39 · debug checklist
  scene(39, { man: pt }, (w, st, cue) => {
    const t = w('two'), b = w('base'), e = w('every'); cue(b, 'pop', 0.4); cue(e, 'pop', 0.4);
    return (lt) => {
      chip('WHEN IT CRASHES, CHECK TWO THINGS', RC, 260, 44, C.ink, C.white, pop(lt, t));
      Q.card('A base case exists', RC + 30, 460, 1, pop(lt, b), C.leaf, 820); tick(RC - 450, 460, 1.2, pop(lt, b + 0.5));
      Q.card('Every call moves closer to it', RC + 30, 680, 2, pop(lt, e), C.shirt, 820); tick(RC - 450, 680, 1.2, pop(lt, e + 0.7));
    };
  });

  // 40 · fibonacci numbers
  scene(40, { man: pt }, (w, st, cue) => {
    const s = w('sum'), z = w('zero'), o1 = w('one', 0), o2 = w('one', 1), tw = w('two', 1), th = w('three'), fv = w('five'), ei = w('eight');
    const T0 = [z, o1, o2, tw, th, fv, ei]; T0.forEach((x) => cue(x, 'pop', 0.3));
    return (lt) => {
      chip('FIBONACCI NUMBERS', RC, 215, 50, C.ink, C.white, pop(lt, 0.2));
      chip('each = the sum of the two before it', RC, 330, 40, C.shirt, C.white, pop(lt, s));
      row(RC, 600, [0, 1, 1, 2, 3, 5, 8], { gap: 175, frame: false, b: T0.map((x, i) => ({ sc: pop(lt, x), hi: lt > th && lt < ei && (i === 4 || i === 5 || i === 3) })) });
      chip('2 + 3 = 5', RC + 175 * 1.5, 800, 40, C.yellow, C.ink, pop(lt, fv));
    };
  });
  // 41 · fib as a function
  scene(41, { man: pt }, (w, st, cue) => {
    const b = w('base'), o = w('otherwise'); cue(b, 'pop', 0.4); cue(o, 'pop', 0.4);
    return (lt) => {
      chip('FIBONACCI AS A FUNCTION', RC, 215, 48, C.ink, C.white, pop(lt, 0.2));
      code(630, 290, FIB, { w: 960, fs: 44, upto: 1 + 3 * seg(lt, 0.2, o + 0.5), hl: lt > o ? 3 : lt > b ? 1 : -1 });
      chip('base cases', 1730, 520, 36, C.leaf, C.white, pop(lt, b)); chip('two calls!', 1730, 700, 38, C.red, C.white, pop(lt, o + 0.8));
    };
  });
  // 42 · two calls = a tree
  scene(42, { man: pt }, (w, st, cue) => {
    const tw = w('twice'), tr = w('tree'), ch = w('chain'); cue(tw, 'pop', 0.4); cue(tr, 'pop', 0.4);
    return (lt) => {
      code(590, 290, FIB, { w: 780, fs: 33, hl: 3 });
      chip('TWO CALLS', 980, 215, 44, C.red, C.white, pop(lt, tw));
      callBox(1610, 330, 'fib(n)', { w: 230, h: 84, fs: 40, sc: pop(lt, tw) });
      callBox(1500, 560, 'fib(n-1)', { w: 200, h: 84, fs: 32, sc: pop(lt, tr), hi: true }); callBox(1730, 560, 'fib(n-2)', { w: 200, h: 84, fs: 32, sc: pop(lt, tr + 0.2), hi: true });
      if (lt > tr) { line([[1580, 375], [1520, 515]], C.ink, 7); line([[1640, 375], [1710, 515]], C.ink, 7); }
      chip('a TREE of calls', 1610, 740, 38, C.shirt, C.white, pop(lt, tr)); chip('not one chain', 1610, 830, 36, C.ink, C.white, pop(lt, ch));
    };
  });
  // 43 · fib(4) tree grows
  scene(43, { man: pt }, (w, st, cue) => {
    const c = w('compute'), th = w('three'), nd = w('needs'), dn = w('down'); cue(c, 'pop', 0.4); cue(th, 'pop', 0.4); cue(nd, 'pop', 0.4); cue(dn, 'pop', 0.4);
    return (lt) => {
      chip('fib(4) CALL TREE', RC + 60, 200, 46, C.ink, C.white, pop(lt, 0.2));
      fibTree(RC + 70, 330, 1 * seg(lt, c, c + 0.3) + seg(lt, th, th + 0.5) + seg(lt, nd, nd + 0.5) + seg(lt, dn, dn + 0.5), { gy: 165 });
    };
  });
  // 44 · repeated work highlighted
  scene(44, { man: man({ brow: 1, mouth: 'o' }) }, (w, st, cue) => {
    const l = w('look'), t = w('twice'), a = w('again'); cue(t, 'thud', 0.5);
    return (lt) => {
      const on = lt > t && Math.floor(lt * 3) % 2 === 0;
      fibTree(RC + 70, 330, 4, { gy: 165, hi: lt > t - 0.2 ? ['c', 'd'] : [] , red: on ? ['c', 'd'] : [] });
      chip('fib(2) is calculated TWICE', RC + 70, 215, 46, C.red, C.white, pop(lt, t));
      chip('same work, again and again', RC + 70, 900, 38, C.ink, C.white, pop(lt, a));
    };
  });
  // 45 · counts of calls
  scene(45, { man: pt }, (w, st, cue) => {
    const f = w('five', 0), a = w('answer'), ft = w('fifteen'), tn = w('ten'), h = w('hundred'); cue(ft, 'thud', 0.5); cue(h, 'thud', 0.5);
    return (lt) => {
      callBox(RC - 230, 380, 'fib(5)', { w: 400, h: 110, fs: 56, sc: pop(lt, f), ret: '5' }); chip('15 calls', RC + 250, 380, 60, C.red, C.white, pop(lt, ft));
      callBox(RC - 230, 640, 'fib(10)', { w: 400, h: 110, fs: 56, sc: pop(lt, tn), ret: '55' }); chip('177 calls', RC + 250, 640, 60, C.red, C.white, pop(lt, h));
      chip('a tiny answer, a lot of work', RC, 840, 42, C.yellow, C.ink, pop(lt, a));
    };
  });

  // 46 · factorial time
  scene(46, { man: pt }, (w, st, cue) => {
    const c = w('count'), cl = w('calls'), t = w('time'); cue(c, 'pop', 0.4); cue(t, 'pop', 0.5);
    return (lt) => {
      chip('COST OF FACTORIAL', RC, 230, 50, C.ink, C.white, pop(lt, c));
      chip('one call per step: n calls', RC, 380, 44, C.shirt, C.white, pop(lt, cl - 0.5));
      tbl(570, 500, [['Time', 'O(n)', C.leaf]], [pop(lt, w('which') - 0.1)]);
    };
  });
  // 47 · factorial space
  scene(47, { man: pt }, (w, st, cue) => {
    const g = w('grows'), s = w('space'), l = w('list'); cue(g, 'pop', 0.4); cue(s, 'pop', 0.5);
    return (lt) => {
      chip('THE STACK GROWS n FRAMES DEEP', RC, 230, 46, C.ink, C.white, pop(lt, g));
      [0, 1, 2, 3].forEach((i) => callBox(RC - 380, 760 - i * 90, i === 3 ? '...' : 'frame ' + (i + 1), { w: 300, h: 72, fs: 34, sc: pop(lt, g + i * 0.3), col: C.cyan }));
      tbl(980, 380, [['Time', 'O(n)', C.leaf], ['Space', 'O(n)', C.shirt]], [1, pop(lt, s)], 880);
      chip('even with no list', 1420, 700, 40, C.yellow, C.ink, pop(lt, l));
    };
  });
  // 48 · naive fib exponential
  scene(48, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const e = w('each'), d = w('doubles'), x = w('exponential'), tw = w('two', 1); cue(d, 'pop', 0.4); cue(x, 'thud', 0.6);
    return (lt) => {
      chip('NAIVE FIBONACCI', RC, 215, 50, C.red, C.white, pop(lt, 0.2));
      ['1', '2', '4', '8', '16'].forEach((v, i) => callBox(RC - 380 + i * 190, 430, v, { w: 140, h: 120, fs: 64, sc: pop(lt, e + i * 0.45), hi: i === 4 }));
      chip('the work doubles every step', RC, 590, 42, C.yellow, C.ink, pop(lt, d));
      chip('O(2^n)  EXPONENTIAL', RC, 760, 62, C.red, C.white, pop(lt, x));
    };
  });
  // 49 · fib(50) billions; memoization later
  scene(49, { man: pt }, (w, st, cue) => {
    const f = w('fifty'), b = w('billions'), m = w('memoization'), s = w('saving'); cue(b, 'thud', 0.6); cue(m, 'sparkle', 0.6);
    return (lt) => {
      chip('fib(50) WITH THIS METHOD', RC, 240, 48, C.ink, C.white, pop(lt, f));
      bigText('BILLIONS', RC, 440, 170, C.red, -0.02, pop(lt, b)); chip('of calls', RC, 580, 50, C.red, C.white, pop(lt, b + 0.3));
      chip('LATER: MEMOIZATION', RC, 740, 54, C.leaf, C.white, pop(lt, m)); chip('save answers, never repeat work', RC, 850, 40, C.ink, C.white, pop(lt, s));
    };
  });

  // 50 · loops vs recursion
  scene(50, { man: pt }, (w, st, cue) => {
    const a = w('anything'), l = w('loop', 1), s = w('safer'); cue(a, 'pop', 0.4); cue(l, 'pop', 0.4);
    return (lt) => {
      callBox(RC - 230, 400, 'RECURSION', { w: 360, h: 110, fs: 44, col: C.shirt, sc: pop(lt, a) }); callBox(RC + 230, 400, 'LOOP', { w: 360, h: 110, fs: 48, col: C.leaf, sc: pop(lt, l) });
      chip('many stack frames', RC - 230, 560, 36, C.red, C.white, pop(lt, a + 0.4)); chip('no extra frames', RC + 230, 560, 36, C.leaf, C.white, pop(lt, l + 0.3));
      chip('OFTEN FASTER AND SAFER', RC + 230, 720, 42, C.yellow, C.ink, pop(lt, s));
    };
  });
  // 51 · naturally recursive problems
  scene(51, { man: pt }, (w, st, cue) => {
    const t = w('trees'), g = w('graphs'), d = w('divide'), m = w('merge'); [t, g, d, m].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      chip('NATURALLY RECURSIVE', RC, 230, 50, C.ink, C.white, pop(lt, 0.2));
      callBox(RC - 230, 400, 'trees', { w: 330, h: 100, fs: 48, col: C.leaf, sc: pop(lt, t) }); callBox(RC + 230, 400, 'graphs', { w: 330, h: 100, fs: 48, col: C.shirt, sc: pop(lt, g) });
      callBox(RC - 230, 560, 'divide and conquer', { w: 440, h: 100, fs: 40, col: C.pink, sc: pop(lt, d) }); callBox(RC + 230, 560, 'merge sort', { w: 330, h: 100, fs: 44, col: C.yellow, sc: pop(lt, m) });
      chip('recursion is much clearer', RC, 760, 46, C.leaf, C.white, pop(lt, m + 0.8));
    };
  });
  // 52 · loop version of factorial
  scene(52, { man: pt }, (w, st, cue) => {
    const s = w('start'), m = w('multiply'), e = w('extra'); cue(s, 'pop', 0.4);
    return (lt) => {
      chip('FACTORIAL AS A LOOP', RC, 215, 50, C.ink, C.white, pop(lt, 0.2));
      code(630, 280, LOOPF, { w: 960, fs: 42, upto: 1 + 4 * seg(lt, 0.2, m + 1), hl: lt > m ? 3 : lt > s ? 1 : -1 });
      chip('no extra frames', 1700, 740, 38, C.leaf, C.white, pop(lt, e));
    };
  });
  // 53 · Python no tail-call optimisation
  scene(53, { man: man({ mouth: 'flat' }) }, (w, st, cue) => {
    const p = w('python'), tl = w('tail'), h = w('huge'), l = w('loop'); cue(tl, 'pop', 0.4); cue(l, 'pop', 0.5);
    return (lt) => {
      chip('PYTHON: NO TAIL-CALL OPTIMIZATION', RC, 300, 44, C.ink, C.white, pop(lt, tl));
      chip('very deep recursion?', RC, 480, 48, C.red, C.white, pop(lt, h));
      chip('USE A LOOP', RC, 680, 70, C.leaf, C.white, pop(lt, l));
    };
  });
}

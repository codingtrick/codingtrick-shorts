// Chapter 2 scenes, lines 30-62: O(log n), other rates, counting rules, best/average/worst, space, mistakes.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card, curves, CCOL, bar } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const RANK = [['O(1)', C.leaf, C.white], ['O(log n)', C.cyan, C.navy], ['O(n)', C.yellow, C.ink], ['O(n log n)', C.pink, C.white], ['O(n²)', C.red, C.white], ['O(2ⁿ)', '#8B3FBF', C.white]];
  const rankChip = (i, x, y, sc) => { chip(RANK[i][0], x, y, 40, RANK[i][1], RANK[i][2], sc); };
  // number line 1..100 with a shaded range [lo, hi]
  const numline = (y, lo, hi, mark) => {
    const x0 = 700, x1 = 1680, X = (v) => x0 + (v - 1) / 99 * (x1 - x0);
    rr(x0 - 20, y - 36, x1 - x0 + 40, 72, 36); ctx.fillStyle = '#D9D2C3'; ctx.fill();
    rr(X(lo) - 20, y - 36, X(hi) - X(lo) + 40, 72, 36); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
    txt('1', x0, y + 70, 36, C.ink, {}); txt('100', x1, y + 70, 36, C.ink, {});
    if (mark != null) { circle(X(mark), y, 26, C.red); txt(String(mark), X(mark), y - 70, 40, C.red, {}); }
  };

  // 30 · guess a number
  scene(30, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('guessing'), b = w('hundred'), c = w('middle'); cue(c, 'pop', 0.5);
    return (lt) => { chip('guess my number: 1 to 100', RC, 300, 52, C.ink, C.white, pop(lt, a)); numline(560, 1, 100, lt > c ? 50 : null); chip('guess the middle: 50', RC, 800, 50, C.ink, C.yellow, pop(lt, c)); };
  });
  // 31 · each answer halves
  scene(31, { man: man() }, (w, st, cue) => {
    const a = w('answer'), b = w('half'); cue(b, 'thud', 0.5);
    return (lt) => { numline(520, lt > b ? 1 : 1, lt > b ? 50 : 100, 50); txt('"too high!"', 1190, 330, 60, C.red, { a: fade(lt, a) }); chip('half is gone', RC, 800, 54, C.ink, C.yellow, pop(lt, b)); if (lt > b) txt('✂', 1450, 520, 90, C.red, { a: 0.0 }); };
  });
  // 32 · 50, 25, 13 ... seven guesses
  scene(32, { man: man({ look: 1 }) }, (w, st, cue) => {
    const t = [w('fifty'), w('twenty'), w('thirteen'), w('seven')]; t.forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      const sz = [100, 50, 25, 13, 7, 4, 2, 1]; sz.forEach((v, i) => { const at = i < 3 ? t[Math.min(i, 2)] - (i === 0 ? 0.6 : 0) : t[2] + (i - 2) * 0.4; if (lt > at) { const s = pop(lt, at, 0.2); ctx.save(); ctx.globalAlpha = clamp(s); bar(700, 280 + i * 78, 900, 50, v / 100, i === 7 ? C.leaf : C.cyan, String(v)); ctx.restore(); } });
      chip('at most 7 guesses', RC, 120 + 30 + 0, 46, C.ink, C.yellow, pop(lt, t[3]));
    };
  });
  // 33 · binary search
  scene(33, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('binary'), b = w('middle'), c = w('half'); cue(b, 'pop', 0.5); cue(c, 'thud', 0.5);
    const V = [3, 8, 12, 17, 21, 30, 38, 45];
    return (lt) => {
      Q.row(RC, 520, V, { gap: 140, s: 0.8, frame: false, name: null, b: V.map((_, i) => ({ hi: lt > b && i === 3, sc: 1, red: lt > c && i < 3 })) });
      V.forEach((_, i) => { if (lt > c && i < 4 && i !== 3) { const x = slotX(i, 8, 140, RC); ctx.save(); ctx.globalAlpha = 0.65 * fade(lt, c, 0.3); rr(x - 60, 460, 120, 120, 18); ctx.fillStyle = '#D9D2C3'; ctx.fill(); ctx.restore(); } });
      chip('BINARY SEARCH', RC, 250, 54, C.ink, C.white, pop(lt, a)); chip('sorted array', RC, 780, 44, C.shirt, C.white, pop(lt, a)); chip('check the middle', RC, 360, 44, C.yellow, C.ink, pop(lt, b));
    };
  });
  // 34 · 1000 -> 10, million -> 20
  scene(34, { man: man() }, (w, st, cue) => {
    const a = w('thousand'), b = w('ten'), c = w('million'), d = w('twenty'); cue(b, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('1,000 items', 800, 330, 48, C.ink, C.white, pop(lt, a)); txt('→', 1050, 330, 80, C.ink, { a: fade(lt, b) }); chip('~10 checks', 1350, 330, 52, C.leaf, C.white, pop(lt, b));
      chip('1,000,000 items', 800, 620, 48, C.ink, C.white, pop(lt, c)); txt('→', 1050, 620, 80, C.ink, { a: fade(lt, d) }); chip('~20 checks', 1350, 620, 52, C.leaf, C.white, pop(lt, d));
    };
  });
  // 35 · halving loop
  scene(35, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('halved'), c = w('think'); cue(c, 'pop', 0.5);
    return (lt) => {
      code(620, 250, ['n = 16', 'while n > 1:', '    n = n // 2'], { w: 640, fs: 42, hl: lt > b ? 2 : -1 });
      [16, 8, 4, 2, 1].forEach((v, i) => { const s = pop(lt, a + i * 0.45); chip(String(v), 1500, 280 + i * 100, 46, i === 4 ? C.leaf : C.cyan, i === 4 ? C.white : C.navy, s); });
      chip('halved each time → think log n', RC, 830, 48, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 36 · n log n
  scene(36, { man: man() }, (w, st, cue) => {
    const a = w('log'), b = w('between'), c = w('merge'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { curves(RC - 380, 270, 640, 420, [{ k: 'n', p: 1, col: '#B7B0A0' }, { k: 'nlogn', p: eio(seg(lt, 0.3, 1.8)) }, { k: 'n2', p: 1, col: '#B7B0A0' }]); chip('O(n log n)', RC + 470, 380, 52, C.pink, C.white, pop(lt, a)); chip('merge sort', RC + 470, 520, 46, C.ink, C.white, pop(lt, c)); chip('between linear and quadratic', RC, 840, 40, C.ink, C.yellow, pop(lt, b)); };
  });
  // 37 · exponential
  scene(37, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('exponential'), b = w('two'); cue(a, 'thud', 0.5);
    return (lt) => { chip('EXPONENTIAL', RC, 250, 54, C.ink, C.white, pop(lt, a)); bigText('O(2ⁿ)', RC, 470, 190, '#B57BE0', 0, pop(lt, b)); [1, 2, 4, 8, 16].forEach((v, i) => chip(String(v), RC - 400 + i * 200, 750, 52, '#8B3FBF', C.white, pop(lt, b + 0.3 + i * 0.3))); };
  });
  // 38 · doubles; subsets
  scene(38, { man: man() }, (w, st, cue) => {
    const a = w('doubles'), b = w('subset'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    const S = ['{ }', '{a}', '{b}', '{c}', '{a,b}', '{a,c}', '{b,c}', '{a,b,c}'];
    return (lt) => { chip('items: a, b, c', RC, 230, 44, C.ink, C.white, pop(lt, a)); S.forEach((s, i) => chip(s, RC - 300 + (i % 4) * 200 + 0, 450 + Math.floor(i / 4) * 170, 40, '#8B3FBF', C.white, pop(lt, b + i * 0.12))); chip('3 items → 8 subsets  (2³)', RC, 810, 48, C.ink, C.yellow, pop(lt, b + 1)); };
  });
  // 39 · thirty items
  scene(39, { man: man({ mouth: 'o', brow: 1, eyes: 'wide' }) }, (w, st, cue) => {
    const a = w('slow'), b = w('thirty'), c = w('billion'); cue(c, 'thud', 0.5);
    return (lt) => { chip('30 items', RC, 330, 64, C.ink, C.white, pop(lt, b)); bigText('1,073,741,824', RC, 560, 130, C.red, -0.02, pop(lt, c)); chip('steps: more than a billion', RC, 780, 50, C.ink, C.yellow, pop(lt, c + 0.4)); };
  });
  // 40/41 · compare table n = 1000
  const TB = [['O(1)', '1 step', C.leaf], ['O(log n)', '~10', C.cyan], ['O(n)', '1,000', C.yellow], ['O(n log n)', '~10,000', C.pink], ['O(n²)', '1,000,000', C.red]];
  const tbl = (shown) => {
    chip('n = 1,000', RC, 190, 44, C.ink, C.white, 1);
    TB.forEach(([a, b, col], i) => { const s = shown[i]; if (!(s > 0)) return; ctx.save(); ctx.translate(RC, 330 + i * 120); ctx.scale(Math.min(1, 0.7 + 0.3 * s), Math.min(1, 0.7 + 0.3 * s)); ctx.globalAlpha = clamp(s);
      rr(-470, -50, 940, 100, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); txt(a, -430, 3, 46, C.ink, { align: 'left', w: 800 });
      rr(70, -38, 380, 76, 38); ctx.fillStyle = col; ctx.fill(); txt(b, 260, 3, 44, col === C.yellow || col === C.cyan ? C.ink : C.white, {}); ctx.restore(); });
  };
  scene(40, { man: man({ look: 1 }) }, (w, st, cue) => {
    const t = [w('step'), w('about')]; t.forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => tbl([pop(lt, t[0]), pop(lt, t[1]), 0, 0, 0]);
  });
  scene(41, { man: man({ look: 1 }) }, (w, st, cue) => {
    const t = [w('one'), w('about'), w('million')]; t.forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => tbl([1, 1, pop(lt, t[0]), pop(lt, t[1]), pop(lt, t[2])]);
  });
  // 42 · ranking
  scene(42, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('fastest'), b = w('slowest'); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('FASTEST', 760, 230, 40, C.leaf, C.white, pop(lt, a)); chip('SLOWEST', 1640, 230, 40, C.red, C.white, pop(lt, b));
      RANK.forEach((_, i) => { const x = 760 + (i % 3) * 360 + 0, y = 430 + Math.floor(i / 3) * 190; ctx.save(); ctx.globalAlpha = fade(lt, a + i * 0.45, 0.2); circle(x - 150, y, 26, C.ink); txt(String(i + 1), x - 150, y + 2, 30, C.white, {}); ctx.restore(); rankChip(i, x + 20, y, pop(lt, a + i * 0.45)); });
    };
  });

  // 43 · three rules
  scene(43, { man: pt }, (w, st, cue) => {
    const a = w('find'), b = w('real'), c = w('three'); cue(c, 'pop', 0.5);
    return (lt) => { chip('HOW TO COUNT STEPS', RC, 230, 52, C.ink, C.yellow, pop(lt, 0.2)); card('Drop the constants', RC, 400, 1, pop(lt, a), C.shirt); card('Keep the biggest term', RC, 560, 2, pop(lt, b), C.leaf); card('Loops: add or multiply', RC, 720, 3, pop(lt, c), C.pink); };
  });
  // 44 · rule one
  scene(44, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('drop'), b = w('three'), c = w('simply'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('RULE 1: DROP THE CONSTANTS', RC, 230, 48, C.ink, C.yellow, pop(lt, a)); code(620, 330, ['for x in items:', '    step_a()', '    step_b()', '    step_c()'], { w: 620, fs: 38, hl: lt > b ? 2 : -1 });
      chip('3n steps', 1500, 440, 54, C.shirt, C.white, pop(lt, b)); txt('→', 1500, 560, 80, C.ink, { a: fade(lt, c) }); chip('O(n)', 1500, 680, 64, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 45 · rule two
  scene(45, { man: man() }, (w, st, cue) => {
    const a = w('biggest'), b = w('plus'), c = w('hardly'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('RULE 2: KEEP THE BIGGEST TERM', RC, 220, 46, C.ink, C.yellow, pop(lt, a));
      chip('n² + n', RC - 330, 420, 70, C.ink, C.white, pop(lt, b)); txt('→', RC, 420, 90, C.ink, { a: fade(lt, c - 0.5) }); chip('O(n²)', RC + 330, 420, 70, C.red, C.white, pop(lt, c - 0.4));
      bar(RC - 450, 640, 900, 56, 1, C.red, ''); bar(RC - 450, 740, 900, 56, 0.1, C.yellow, ''); txt('n²', RC - 500, 640, 40, C.red, {}); txt('n', RC - 490, 740, 40, C.ink, {}); chip('for large n the small part hardly matters', RC, 850, 38, C.ink, C.white, pop(lt, c));
    };
  });
  // 46 · rule three
  scene(46, { man: pt }, (w, st, cue) => {
    const a = w('add'), b = w('multiplies'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('RULE 3', RC, 220, 48, C.ink, C.yellow, pop(lt, 0.2));
      code(600, 330, ['for a in items:', '    ...', 'for b in items:', '    ...'], { w: 520, fs: 32, a: pop(lt, a) }); chip('one after another: ADD', 860, 700, 38, C.leaf, C.white, pop(lt, a));
      code(1200, 330, ['for a in items:', '  for b in items:', '    ...'], { w: 520, fs: 32, a: pop(lt, b - 0.4) }); chip('inside: MULTIPLY', 1460, 700, 38, C.red, C.white, pop(lt, b));
    };
  });
  // 47 · try it
  scene(47, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('one'), b = w('nested'), c = w('total'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(600, 250, ['for a in items:', '    work()', 'for a in items:', '    for b in items:', '        work()'], { w: 640, fs: 36, hl: lt > b ? 3 : lt > a ? 0 : -1 });
      chip('n', 1450, 330, 54, C.shirt, C.white, pop(lt, a)); chip('n × n', 1450, 560, 54, C.red, C.white, pop(lt, b)); chip('n + n²', 1450, 800, 60, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 48 · biggest wins
  scene(48, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('biggest'), b = w('squared'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.5);
    return (lt) => { chip('n + n²', RC - 340, 480, 80, C.ink, C.white, 1); txt('→', RC, 480, 100, C.ink, { a: fade(lt, a) }); bigText('O(n²)', RC + 340, 480, 120, C.red, 0, pop(lt, b)); chip('the biggest term wins', RC, 720, 54, C.ink, C.yellow, pop(lt, a)); tick(RC + 340, 640, 1.2, pop(lt, b)); };
  });

  // 49 · three cases
  scene(49, { man: pt }, (w, st, cue) => {
    const a = w('behave'), b = w('inputs'), c = w('three'); cue(c, 'pop', 0.5);
    return (lt) => { chip('THREE CASES', RC, 240, 54, C.ink, C.yellow, pop(lt, 0.2)); card('Best case', RC, 430, null, pop(lt, a), C.leaf); card('Average case', RC, 590, null, pop(lt, b), C.yellow); card('Worst case', RC, 750, null, pop(lt, c), C.red); };
  });
  const SV = [42, 7, 19, 8, 30, 12];
  const search = (target, hitIdx, stopAt) => (lt, a, b) => {};
  // 50 · best case
  scene(50, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('best'), b = w('first'); cue(b, 'pop', 0.5);
    return (lt) => { Q.row(RC, 520, SV, { gap: 150, s: 0.85, frame: false, name: null, b: SV.map((_, i) => ({ hi: i === 0 && lt > b })) }); pointer(slotX(0, 6, 150, RC), 420, '', C.red, pop(lt, b)); chip('BEST CASE: looking for 42', RC, 250, 50, C.leaf, C.white, pop(lt, a)); chip('found in 1 step', RC, 780, 54, C.ink, C.yellow, pop(lt, b + 0.3)); };
  });
  // 51 · worst case
  scene(51, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('worst'), b = w('last'), c = w('missing'); cue(b, 'pop', 0.5);
    return (lt) => { const k = Math.min(5, Math.floor(Math.max(0, lt - a) / 0.5)); Q.row(RC, 520, SV, { gap: 150, s: 0.85, frame: false, name: null, b: SV.map((_, i) => ({ hi: lt > a && i <= k, red: lt > b && i === 5 })) }); pointer(slotX(k, 6, 150, RC), 420, '', C.red, pop(lt, a)); chip('WORST CASE: looking for 12', RC, 250, 50, C.red, C.white, pop(lt, a)); chip('all n boxes checked', RC, 780, 54, C.ink, C.yellow, pop(lt, c)); };
  });
  // 52 · average case
  scene(52, { man: man() }, (w, st, cue) => {
    const a = w('average'), b = w('half'); cue(b, 'pop', 0.5);
    return (lt) => { const k = Math.min(2, Math.floor(Math.max(0, lt - a) / 0.6)); Q.row(RC, 520, SV, { gap: 150, s: 0.85, frame: false, name: null, b: SV.map((_, i) => ({ hi: lt > a && i <= k })) }); pointer(slotX(k, 6, 150, RC), 420, '', C.red, pop(lt, a)); chip('AVERAGE CASE: typical input', RC, 250, 50, C.yellow, C.ink, pop(lt, a)); chip('about n / 2 checks', RC, 780, 54, C.ink, C.white, pop(lt, b)); };
  });
  // 53 · worst case is a guarantee
  scene(53, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('worst'), b = w('guarantee'), c = w('never'); cue(b, 'pop', 0.5);
    return (lt) => {
      curves(RC - 380, 280, 760, 400, [{ k: 'n', p: 1, col: C.yellow }]); ctx.save(); ctx.setLineDash([20, 14]); line([[RC - 380, 340], [RC + 380, 340]], C.red, 8); ctx.restore();
      chip('worst case = a guarantee', RC, 200, 48, C.ink, C.white, pop(lt, b)); chip('never slower than this line', RC + 20, 800, 48, C.red, C.white, pop(lt, c)); circle(RC + 150, 340, 0, C.red);
    };
  });

  // 54 · space intro (navy)
  scene(54, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('speed'), b = w('space'), c = w('memory'); cue(b, 'pop', 0.5);
    return (lt) => { chip('TIME = speed', RC - 300, 330, 50, C.yellow, C.ink, pop(lt, a)); chip('SPACE = memory', RC + 300, 330, 50, C.cyan, C.navy, pop(lt, b)); Q.row(RC, 640, Array(7).fill(''), { gap: 150, s: 0.7, mem: true, name: 'extra memory', fa: pop(lt, c) }); };
  });
  // 55 · O(1) space
  scene(55, { bg: 'navy', man: man() }, (w, st, cue) => {
    const a = w('counter'), b = w('total'), c = w('one', 0); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 350, [85, 92, 78, 64, 90], { gap: 150, s: 0.75, mem: true, name: 'input', fa: 1 });
      K.box(RC - 160, 700, { mode: 'mem', val: 'i', s: 0.8, sc: pop(lt, a), hi: true }); chip('counter', RC - 160, 800, 38, C.cyan, C.navy, pop(lt, a)); K.box(RC + 160, 700, { mode: 'mem', val: 'sum', s: 0.8, sc: pop(lt, b), hi: true }); chip('total', RC + 160, 800, 38, C.cyan, C.navy, pop(lt, b));
      chip('extra space: O(1)', RC, 570, 50, C.yellow, C.ink, pop(lt, c + 0.3));
    };
  });
  // 56 · O(n) space
  scene(56, { bg: 'navy', man: man() }, (w, st, cue) => {
    const a = w('builds'), b = w('copy'); cue(a, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 340, [85, 92, 78, 64, 90], { gap: 150, s: 0.75, mem: true, name: 'input', fa: 1 }); Q.row(RC, 680, [85, 92, 78, 64, 90], { gap: 150, s: 0.75, mem: true, name: 'copy', fa: pop(lt, a), b: [0, 1, 2, 3, 4].map((i) => ({ sc: pop(lt, a + i * 0.2) })) });
      chip('extra space: O(n)', RC, 520, 50, C.yellow, C.ink, pop(lt, b));
    };
  });

  // 57 · three mistakes
  scene(57, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('three'), b = w('mistakes'); cue(a, 'thud', 0.5);
    return (lt) => { bigText('3 MISTAKES', RC, 400, 180, C.red, -0.02, eob(seg(lt, 0.1, 0.5))); chip('that trip up beginners', RC, 600, 50, C.ink, C.white, pop(lt, b)); };
  });
  // 58 · mistake one
  scene(58, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('exact'), b = w('growth'.slice(0, 3)), c = w('seconds'); cue(a, 'thud', 0.5);
    return (lt) => { chip('MISTAKE 1', RC, 210, 46, C.red, C.white, pop(lt, 0.2)); K.stopwatch(RC - 260, 560, 0.45, 2); K.redX(RC - 260, 560, 0.5, clamp((lt - a) * 3)); chip('exact running time', RC - 260, 840, 40, C.ink, C.white, pop(lt, a)); chip('it shows how the work GROWS', RC + 330, 480, 40, C.leaf, C.white, pop(lt, b)); txt('not seconds', RC + 330, 580, 50, C.ink, { a: fade(lt, c) }); };
  });
  // 59 · mistake two, hidden loop
  scene(59, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('hidden'), b = w('python'), c = w('list'); cue(b, 'pop', 0.5);
    return (lt) => { chip('MISTAKE 2: a hidden loop', RC, 210, 46, C.red, C.white, pop(lt, a)); code(600, 300, ['for x in items:', '    if x in marks:', '        print(x)'], { w: 860, fs: 42, hl: lt > c ? 1 : -1 }); chip('x in list  =  O(n)', RC + 150, 740, 54, C.ink, C.yellow, pop(lt, c)); };
  });
  // 60 · quietly quadratic
  scene(60, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('quietly'), c = w('quadratic'); cue(c, 'thud', 0.5);
    return (lt) => { chip('loop: O(n)', RC - 340, 460, 54, C.shirt, C.white, pop(lt, a)); txt('×', RC - 90, 460, 90, C.ink, { a: fade(lt, b) }); chip('x in list: O(n)', RC + 220, 460, 54, C.shirt, C.white, pop(lt, b)); txt('=', RC, 600, 90, C.ink, { a: fade(lt, c) }); bigText('O(n²)', RC, 760, 140, C.red, 0, pop(lt, c)); };
  });
  // 61 · mistake three, two inputs
  scene(61, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('lists'), b = w('sizes'); cue(b, 'pop', 0.5);
    return (lt) => { chip('MISTAKE 3: mixing up inputs', RC, 210, 46, C.red, C.white, pop(lt, 0.2)); Q.row(RC, 420, ['', '', '', '', ''], { gap: 130, s: 0.6, name: 'list A', frame: true, fa: pop(lt, a) }); Q.row(RC, 700, ['', '', ''], { gap: 130, s: 0.6, name: 'list B', frame: true, fa: pop(lt, a + 0.4) }); chip('size n', RC + 480, 420, 44, C.shirt, C.white, pop(lt, b)); chip('size m', RC + 480, 700, 44, C.pink, C.white, pop(lt, b + 0.4)); };
  });
  // 62 · O(n + m)
  scene(62, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('after'), b = w('plus'), c = w('just'); cue(b, 'pop', 0.5);
    return (lt) => { code(600, 280, ['for a in list_a:   # n', '    ...', 'for b in list_b:   # m', '    ...'], { w: 780, fs: 36 }); chip('O(n + m)', 1580, 420, 64, C.ink, C.yellow, pop(lt, b)); cross(1480, 600, 0.9, pop(lt, c)); txt('not just O(n)', 1680, 600, 36, C.red, { a: fade(lt, c) }); };
  });
}

// Chapter 2 scenes, lines 0-29: intro, why count steps, what Big-O means, O(1), O(n), O(n^2).
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card, curves, CCOL, book } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const f = w('fast');
    return (lt) => {
      bigText('BIG-O', RC, 400, 230, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 2  ·  COMPLETE BEGINNER GUIDE', RC, 590, 38, C.ink, C.white, pop(lt, 0.7));
      chip('HOW FAST IS YOUR CODE?', RC, 730, 44, C.cyan, C.navy, pop(lt, f));
    };
  });
  // 1 · what you will learn (1/2)
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('what'), b = w('growth'), c = w('ten'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { card('What Big-O really means', RC, 330, 1, pop(lt, a)); card('The common growth rates', RC, 500, 2, pop(lt, b), C.leaf); chip('ABOUT 10 MINUTES', RC, 690, 44, C.ink, C.yellow, pop(lt, c)); };
  });
  // 2 · what you will learn (2/2)
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('count'), b = w('best'), c = w('memory'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { card('How to count steps', RC, 330, 3, pop(lt, a), C.red); card('Best and worst case', RC, 500, 4, pop(lt, b), C.leaf); card('Space: how much memory', RC, 670, 5, pop(lt, c), C.pink); };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), b = w("let's"); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 400, 56, C.ink, C.white, pop(lt, a)); bigText("LET'S GO", RC, 620, 190, C.yellow, 0.03, eob(seg(lt, b, b + 0.4))); };
  });

  // 4 · two programs, which is better
  scene(4, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('two'), b = w('better'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.5);
    return (lt) => {
      code(640, 300, ['def program_a():', '    ...'], { w: 440, fs: 34, a: pop(lt, a) }); chip('PROGRAM A', 860, 250, 40, C.shirt, C.white, pop(lt, a));
      code(1260, 300, ['def program_b():', '    ...'], { w: 440, fs: 34, a: pop(lt, a + 0.3) }); chip('PROGRAM B', 1480, 250, 40, C.pink, C.white, pop(lt, a + 0.3));
      chip('same problem', RC, 190, 40, C.ink, C.white, pop(lt, a)); K.qmark(RC, 640, 1.2, pop(lt, b)); chip('which is better?', RC, 800, 54, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 5 · stopwatch depends on the computer
  scene(5, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('stopwatch'), b = w('computer'), c = w('else'); cue(a, 'pop', 0.5); cue(c, 'thud', 0.4);
    return (lt) => {
      K.stopwatch(860, 560, 0.5, lt * 3 * (lt > a ? 1 : 0)); chip('SECONDS ?', 860, 850, 44, C.ink, C.white, pop(lt, a));
      const s = pop(lt, b); chip('fast laptop: 2 s', 1400, 330, 44, C.leaf, C.white, s); chip('old phone: 9 s', 1400, 480, 44, C.red, C.white, pop(lt, b + 0.4));
      chip('same code!', 1400, 680, 52, C.ink, C.yellow, pop(lt, b + 0.8)); if (lt > c) cross(1400, 800, 1.2, pop(lt, c));
    };
  });
  // 6 · count steps, not seconds
  scene(6, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('seconds'), b = w('steps'), c = w('operations'); cue(b, 'pop', 0.5);
    return (lt) => {
      code(640, 250, ['x = 5', 'y = x + 2', 'print(y)'], { w: 640, fs: 44, upto: 3 * fade(lt, b, 1.5) });
      [0, 1, 2].forEach((i) => chip(String(i + 1) + (i ? ' step' : ' step'), 1560, 350 + i * 100 * 1.4 / 1.4 + (i * 0), 40, C.shirt, C.white, pop(lt, c + i * 0.35)));
      chip('COUNT STEPS, NOT SECONDS', RC, 760, 52, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 7 · what happens when the input grows
  scene(7, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('happens'), b = w('bigger'); cue(b, 'boing', 0.5);
    return (lt) => {
      Q.row(RC, 330, ['', '', ''], { gap: 130, s: 0.6, frame: false, name: null });
      const n = lt > b ? 9 : 3; for (let i = 0; i < n; i++) { const s = i < 3 ? 1 : pop(lt, b + (i - 3) * 0.07); K.box(RC - (n - 1) * 62 + i * 124, 560, { s: 0.5, sc: s }); }
      chip('steps = ?', RC, 760, 60, C.ink, C.yellow, pop(lt, a)); K.qmark(RC + 480, 560, 0.8, pop(lt, b));
    };
  });

  // 8 · Big-O definition
  scene(8, { man: pt }, (w, st, cue) => {
    const a = w('grows'), b = w('size'), c = w('n'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      bigText('BIG-O', RC, 270, 150, C.yellow, 0, pop(lt, 0.1)); chip('how the steps GROW', RC, 450, 56, C.ink, C.white, pop(lt, a)); chip('as the input grows', RC, 580, 50, C.shirt, C.white, pop(lt, a + 0.5));
      const k = lt > b ? 5 : 2; Q.row(RC, 780, Array(k).fill(''), { gap: 120, s: 0.5, frame: false, name: null }); chip('n = size of the input', RC, 900 - 20, 40, C.cyan, C.navy, pop(lt, b));
    };
  });
  // 9 · delivery driver
  scene(9, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('one'), b = w('hundred'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.house(760, 430, 0.9, '1 house', { a: pop(lt, 0.2) }); chip('1 minute', 760, 640, 44, C.leaf, C.white, pop(lt, a));
      for (let r = 0; r < 5; r++) for (let q = 0; q < 10; q++) { const s = pop(lt, b + (r * 10 + q) * 0.01, 0.2); ctx.save(); ctx.translate(1200 + q * 52, 330 + r * 52); ctx.scale(s, s); rr(-18, -18, 36, 36, 6); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      chip('100 houses', 1465, 620, 44, C.red, C.white, pop(lt, b)); txt('much longer', 1465, 700, 44, C.ink, { a: fade(lt, b + 0.6) });
    };
  });
  // 10 · depends on the route
  scene(10, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('route'); cue(a, 'pop', 0.5);
    return (lt) => {
      const P = [[700, 700], [900, 380], [1130, 650], [1370, 330], [1600, 640]];
      ctx.save(); ctx.setLineDash([22, 14]); ctx.lineCap = 'round'; line(P, C.red, 10); ctx.restore();
      P.forEach(([x, y], i) => Q.house(x, y - 20, 0.6, '', { a: pop(lt, 0.1 + i * 0.1) }));
      const u = clamp((lt - 0.4) / 3.2) * 4, i = Math.min(3, Math.floor(u)), f = u - i; const px = lerp(P[i][0], P[i + 1][0], f), py = lerp(P[i][1], P[i + 1][1], f) + 100;
      circle(px, py, 24, C.yellow); chip('depends on the route', RC, 220, 48, C.ink, C.white, pop(lt, a));
    };
  });
  // 11 · worst case
  scene(11, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('worst'), b = w('slowest'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5);
    return (lt) => {
      chip('USUALLY = WORST CASE', RC, 320, 56, C.ink, C.white, pop(lt, a)); K.stopwatch(RC, 640, 0.5, lt * 4); chip('the slowest it can ever be', RC, 880, 46, C.red, C.white, pop(lt, b));
    };
  });
  // 12 · the notation
  scene(12, { man: pt }, (w, st, cue) => {
    const a = w('capital'), b = w('formula'), c = w('like'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      txt('O', RC - 270, 470, 260, C.yellow, { a: fade(lt, a, 0.2), sc: 0.8 + 0.2 * pop(lt, a), stroke: true });
      txt('(', RC - 90, 470, 260, C.ink, { a: fade(lt, b, 0.2) }); txt('n', RC + 20, 470, 260, C.shirt, { a: fade(lt, c, 0.2), sc: 0.8 + 0.2 * pop(lt, c), stroke: true }); txt(')', RC + 140, 470, 260, C.ink, { a: fade(lt, b, 0.2) });
      chip('capital O', RC - 270, 680, 40, C.ink, C.white, pop(lt, a)); chip('a formula in brackets', RC + 40, 780, 40, C.shirt, C.white, pop(lt, b)); chip('"O of n"', RC, 240, 54, C.ink, C.yellow, pop(lt, c));
    };
  });

  // 13 · constant intro
  scene(13, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('best'), b = w('constant'); cue(b, 'pop', 0.5);
    return (lt) => { curves(RC - 300, 270, 760, 440, [{ k: 'o1', label: 'O(1)', p: eio(seg(lt, 0.3, 1.8)) }]); chip('CONSTANT TIME', RC + 90, 220, 46, C.ink, C.yellow, pop(lt, b)); bigText('O(1)', RC + 90, 850, 110, C.yellow, 0, pop(lt, w('written'))); };
  });
  // 14 · work does not change
  scene(14, { man: man() }, (w, st, cue) => {
    const a = w('work'), b = w('big'); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 330, ['', '', ''], { gap: 130, s: 0.6, name: null, frame: false }); K.stopwatch(RC + 450, 360, 0.25, 1); chip('1 step', RC + 450, 480, 40, C.shirt, C.white, 1);
      const n = 9; if (lt > b) { for (let i = 0; i < n; i++) K.box(RC - 120 - (n - 1) * 62 + i * 124, 680, { s: 0.5, sc: pop(lt, b + i * 0.06) }); K.stopwatch(RC + 540, 700, 0.25, 1); chip('1 step', RC + 540, 830, 40, C.shirt, C.white, pop(lt, b + 0.5)); }
      chip('work does not change', RC - 100, 190, 48, C.ink, C.white, pop(lt, a));
    };
  });
  // 15 · first page of a book
  scene(15, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('first'), b = w('ten', 0), c = w('thousand'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      book(820, 500, 1, '10 pages', pop(lt, 0.2)); book(1500, 500, 1.3, '10,000 pages', pop(lt, c - 0.5));
      chip('open page 1', 820, 800, 44, C.ink, C.yellow, pop(lt, a)); chip('open page 1', 1500, 850, 44, C.ink, C.yellow, pop(lt, c)); txt('same effort', 1160, 330, 50, C.leaf, { a: fade(lt, c + 0.4) });
    };
  });
  // 16 · code examples
  scene(16, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('marks'), b = w('even'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      code(640, 280, ['x = marks[3]', 'ok = (n % 2 == 0)'], { w: 760, fs: 44, upto: 2 * fade(lt, 0.2, 1), hl: lt > b ? 1 : lt > a ? 0 : -1 });
      chip('1 step', 1560, 380, 46, C.shirt, C.white, pop(lt, a)); chip('1 step', 1560, 500, 46, C.shirt, C.white, pop(lt, b)); chip('= O(1)', RC, 760, 70, C.ink, C.yellow, pop(lt, b + 0.8));
    };
  });
  // 17 · array read is O(1)
  scene(17, { man: man() }, (w, st, cue) => {
    const a = w('index'), b = w('calculates'), c = w('directly'); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 560, [85, 92, 78, 64, 90], { idx: true, gap: 170, b: [0, 1, 2, 3, 4].map((i) => ({ hi: i === 3 && lt > c - 0.3 })) });
      chip('address = start + index × size', RC, 270, 44, C.yellow, C.ink, pop(lt, b)); K.jump(slotX(0, 5, 170, RC), 440, slotX(3, 5, 170, RC), 440, eio(clamp((lt - c) / 0.8)), C.yellow, 150);
      chip('reading = O(1)', RC, 840, 54, C.ink, C.white, pop(lt, a));
    };
  });
  // 18 · ten fixed steps
  scene(18, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('exactly'), b = w('ten'), c = w('still'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('constant ≠ exactly 1 step', RC, 260, 50, C.red, C.white, pop(lt, a));
      for (let i = 0; i < 10; i++) { const s = pop(lt, b + i * 0.05, 0.2); ctx.save(); ctx.translate(RC - 450 + i * 100, 470); ctx.scale(s, s); circle(0, 0, 38, C.shirt); txt(String(i + 1), 0, 2, 38, C.white, {}); ctx.restore(); }
      chip('10 fixed steps', RC, 640, 50, C.ink, C.white, pop(lt, b)); chip('still O(1)', RC, 800, 70, C.ink, C.yellow, pop(lt, c)); tick(RC + 300, 800, 1.2, pop(lt, c));
    };
  });

  // 19 · linear intro
  scene(19, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('linear'), b = w('straight'); cue(a, 'pop', 0.5);
    return (lt) => { curves(RC - 300, 270, 760, 440, [{ k: 'n', label: 'O(n)', p: eio(seg(lt, b - 0.3, b + 1.6)) }]); chip('LINEAR TIME', RC + 90, 220, 46, C.ink, C.yellow, pop(lt, a)); bigText('O(n)', RC + 90, 850, 110, C.yellow, 0, pop(lt, w('written'))); };
  });
  // 20 · names list
  scene(20, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('names'), b = w('twice', 0), c = w('twice', 1); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const nm = ['Ana', 'Ben', 'Cara', 'Dev', 'Eli', 'Fay', 'Gus', 'Hana'];
    return (lt) => {
      const list = (x, n, k) => { rr(x - 130, 230, 260, 50 + n * 62, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); for (let i = 0; i < n; i++) txt(nm[i], x, 280 + i * 62, 40, i === k ? C.red : C.ink, { w: 800 }); };
      list(800, 4, Math.floor(lt * 2) % 4); chip('4 names', 800, 600, 44, C.shirt, C.white, pop(lt, a));
      if (lt > b - 0.3) { ctx.save(); ctx.globalAlpha = fade(lt, b - 0.3, 0.3); list(1300, 8, Math.floor(lt * 3) % 8); ctx.restore(); chip('8 names', 1300, 840, 44, C.red, C.white, pop(lt, b)); }
      chip('×2 names = ×2 reading', RC + 100, 180, 44, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 21 · single loop
  scene(21, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('adding'); cue(b, 'pop', 0.5);
    const V = [85, 92, 78, 64, 90];
    return (lt) => {
      code(600, 240, ['total = 0', 'for m in marks:', '    total += m'], { w: 560, fs: 40, hl: lt > a ? 1 : -1 });
      const k = lt > a ? Math.min(4, Math.floor((lt - a) / 0.5)) : -1; Q.row(1530, 420, V, { gap: 100, s: 0.55, name: null, frame: false, b: V.map((_, i) => ({ hi: i === k })) });
      chip('once per element = O(n)', RC, 760, 54, C.ink, C.yellow, pop(lt, a + 0.5));
    };
  });
  // 22 · linear search
  scene(22, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('linear'), b = w('worst'), c = w('every'); cue(b, 'pop', 0.5);
    const V = [12, 7, 30, 4, 19, 8];
    return (lt) => {
      const k = Math.min(5, Math.floor(Math.max(0, lt - a) / 0.55)); Q.row(RC, 520, V, { gap: 150, s: 0.85, frame: false, name: null, b: V.map((_, i) => ({ hi: lt > a && i <= k && i < 5, red: lt > c && i === 5 })) });
      pointer(slotX(k, 6, 150, RC), 420, '', C.red, pop(lt, a)); chip('LINEAR SEARCH', RC, 230, 50, C.ink, C.white, pop(lt, a)); chip('worst case: check all n boxes', RC, 780, 48, C.red, C.white, pop(lt, b));
    };
  });

  // 23 · quadratic intro
  scene(23, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('quadratic'), b = w('loop'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { curves(RC - 430, 270, 520, 420, [{ k: 'n2', label: 'O(n²)', p: eio(seg(lt, a, a + 2)) }]); chip('QUADRATIC', RC + 400, 300, 46, C.ink, C.yellow, pop(lt, a)); bigText('O(n²)', RC + 400, 420, 100, C.red, 0, pop(lt, w('written') + 0.2)); code(RC + 170, 560, ['for a in items:', '  for b in items:'], { w: 520, fs: 32, a: pop(lt, b) }); };
  });
  // 24 · handshakes
  scene(24, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('ten'), b = w('forty'), c = w('hundred'), d = w('nearly'); cue(b, 'pop', 0.5); cue(d, 'boing', 0.5);
    return (lt) => {
      const N = 10, cx = 880, cy = 520, R = 220; const P = [...Array(N)].map((_, i) => [cx + R * Math.cos(i / N * 6.283 - 1.57), cy + R * Math.sin(i / N * 6.283 - 1.57)]);
      const tot = N * (N - 1) / 2; const k = Math.floor(tot * eio(seg(lt, a, b + 0.5)));
      let c2 = 0; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { if (c2++ < k) line([P[i], P[j]], C.shirt, 4); } ctx.restore();
      P.forEach(([x, y]) => { circle(x, y, 22, C.pink); });
      chip('10 students', 880, 230, 44, C.ink, C.white, pop(lt, a)); chip('45 handshakes', 880, 810, 48, C.shirt, C.white, pop(lt, b));
      if (lt > c) { ctx.save(); ctx.globalAlpha = fade(lt, c, 0.3); chip('100 students', 1500, 400, 44, C.ink, C.white, 1); chip('4,950 handshakes', 1500, 540, 48, C.red, C.white, pop(lt, d)); ctx.restore(); }
    };
  });
  // 25 · nested loops in code
  scene(25, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('inside'), c = w('ten'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(600, 250, ['for i in range(n):', '    for j in range(n):', '        do_something()'], { w: 860, fs: 40, hl: lt > b ? 1 : lt > a ? 0 : -1 });
      chip('n = 10', RC + 120, 700, 52, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 26 · 100 times
  scene(26, { man: man() }, (w, st, cue) => {
    const a = w('inner'), b = w('hundred'); cue(b, 'pop', 0.5);
    return (lt) => {
      const k = Math.floor(100 * eio(seg(lt, a, b + 1.2)));
      for (let r = 0; r < 10; r++) for (let q = 0; q < 10; q++) { const on = r * 10 + q < k; ctx.save(); ctx.translate(RC - 225 + q * 50, 300 + r * 50); rr(-20, -20, 40, 40, 8); ctx.fillStyle = on ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      chip('10 × 10 = 100 steps', RC, 870, 54, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 27 · n = 1000 -> 1,000,000; doubling -> x4
  scene(27, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('thousand'), b = w('million'), c = w('doubling'), d = w('four'); cue(b, 'thud', 0.5); cue(d, 'boing', 0.5);
    return (lt) => {
      chip('n = 1,000', RC - 280, 330, 56, C.cyan, C.navy, pop(lt, a)); txt('→', RC, 330, 90, C.ink, { a: fade(lt, b - 0.3) }); chip('1,000,000 steps', RC + 340, 330, 56, C.red, C.white, pop(lt, b));
      chip('n × 2', RC - 280, 640, 56, C.cyan, C.navy, pop(lt, c)); txt('→', RC, 640, 90, C.ink, { a: fade(lt, d - 0.3) }); chip('work × 4', RC + 340, 640, 56, C.red, C.white, pop(lt, d));
    };
  });
  // 28 · warning sign
  scene(28, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('warning'), b = w('faster'); cue(a, 'thud', 0.5);
    return (lt) => {
      code(640, 300, ['for i in range(n):', '    for j in range(n):'], { w: 700, fs: 40 }); K.warning(1600, 430, 1.1 * pop(lt, a)); chip('nested loops = warning sign', RC + 60, 220, 48, C.red, C.white, pop(lt, a)); chip('is there a faster way?', RC + 60, 760, 52, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 29 · log intro
  scene(29, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('logarithmic'), b = w('slowly'); cue(a, 'pop', 0.5);
    return (lt) => { curves(RC - 300, 270, 760, 440, [{ k: 'log', label: 'O(log n)', p: eio(seg(lt, a, a + 2)) }]); chip('LOGARITHMIC TIME', RC + 90, 220, 46, C.ink, C.yellow, pop(lt, a)); bigText('O(log n)', RC + 90, 850, 100, C.cyan, 0, pop(lt, w('written'))); chip('grows very slowly', RC + 300, 520, 40, C.ink, C.white, pop(lt, b)); };
  });
}

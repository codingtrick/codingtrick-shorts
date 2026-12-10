// Chapter 3 scenes, lines 30-58: reverse, palindrome, frequency table, anagrams, substring vs subsequence.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const srow = (cx, y, str, o = {}) => row(cx, y, (Array.isArray(str) ? str : str.split('')), { gap: o.gap || 170, s: o.s || 0.9, frame: false, name: null, idx: o.idx, b: o.b });
  /** two pointers L (green) and R (red) above boxes i and j of a row of n */
  const ptrs = (i, j, n, gap, cx, y, a = 1) => {
    if (Math.abs(i - j) < 0.01) { pointer(lerp(slotX(0, n, gap, cx), slotX(n - 1, n, gap, cx), i / Math.max(1, n - 1)), y, 'L R', C.yellow, a); return; }
    pointer(lerp(slotX(0, n, gap, cx), slotX(n - 1, n, gap, cx), i / Math.max(1, n - 1)), y, 'L', C.leaf, a);
    pointer(lerp(slotX(0, n, gap, cx), slotX(n - 1, n, gap, cx), j / Math.max(1, n - 1)), y, 'R', C.red, a);
  };

  // 30 · reverse: stressed → desserts
  scene(30, { man: pt }, (w, st, cue) => {
    const a = w('reverse'), b = w('stressed'), c = w('reversed'); cue(b, 'pop', 0.5); cue(c, 'boing', 0.5);
    return (lt) => {
      chip('REVERSE A STRING', RC, 240, 48, C.ink, C.yellow, pop(lt, a));
      srow(RC, 420, 'stressed', { gap: 118, s: 0.68, b: [...Array(8)].map((_, i) => ({ sc: pop(lt, b + i * 0.05) })) });
      txt('↓', RC, 545, 80, C.ink, { a: fade(lt, c - 0.3) });
      srow(RC, 680, 'desserts', { gap: 118, s: 0.68, b: [...Array(8)].map((_, i) => ({ sc: pop(lt, c + i * 0.05), hi: true })) });
    };
  });
  // 31 · two pointers placed
  scene(31, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('first'), b = w('last'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      srow(RC, 600, 'python', { gap: 180, s: 0.85 });
      pointer(slotX(0, 6, 180, RC), 520, 'L', C.leaf, pop(lt, a)); pointer(slotX(5, 6, 180, RC), 520, 'R', C.red, pop(lt, b));
      chip('two pointers', RC, 820, 48, C.ink, C.white, pop(lt, a + 0.3));
    };
  });
  // 32 · swap and move inward
  scene(32, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('swap'), b = w('move'); cue(a, 'whoosh', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const p = eio(clamp((lt - a) / 0.9)), D = slotX(5, 6, 180, RC) - slotX(0, 6, 180, RC), h = Math.sin(p * Math.PI) * 140;
      srow(RC, 600, 'python', { gap: 180, s: 0.85, b: [{ dx: p * D, dy: -h, hi: lt > a }, {}, {}, {}, {}, { dx: -p * D, dy: h, hi: lt > a }] });
      const m = eio(clamp((lt - b) / 0.6)); ptrs(m, 5 - m, 6, 180, RC, 520);
      chip('swap', RC, 240, 50, C.yellow, C.ink, pop(lt, a)); chip('move both inward', RC, 840, 46, C.ink, C.white, pop(lt, b));
    };
  });
  // 33 · cat → tac
  scene(33, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('swap'), b = w('tac'), c = w('meet'), d = w('done'); cue(a, 'whoosh', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      const p = eio(clamp((lt - a) / 0.8)), D = slotX(2, 3, 220, RC) - slotX(0, 3, 220, RC), h = Math.sin(p * Math.PI) * 140;
      srow(RC, 560, 'cat', { gap: 220, s: 1, b: [{ dx: p * D, dy: -h, hi: lt > b }, { hi: lt > c }, { dx: -p * D, dy: h, hi: lt > b }] });
      const m = eio(clamp((lt - c) / 0.5)); ptrs(m, 2 - m, 3, 220, RC, 460);
      chip('"tac"', RC, 820, 60, C.ink, C.yellow, pop(lt, b)); tick(RC + 230, 820, 1.1, pop(lt, d));
    };
  });
  // 34 · do it on a list, then join
  scene(34, { man: man() }, (w, st, cue) => {
    const a = w('meet'), b = w('immutable'), c = w('list'), d = w('join'); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('until the pointers meet', RC, 230, 46, C.ink, C.white, pop(lt, a));
      code(600, 330, ['chars = list(word)', '# swap with two pointers', 'word = "".join(chars)'], { w: 820, fs: 42, hl: lt > d ? 2 : lt > c ? 0 : -1, a: pop(lt, b) });
      chip('strings are immutable → use a list', RC, 800, 44, C.cyan, C.navy, pop(lt, b));
    };
  });
  // 35 · O(n) + slice shortcut
  scene(35, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('once'), b = w('shortcut'), c = w('n', 1); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('each character once → O(n)', RC, 260, 50, C.ink, C.yellow, pop(lt, a));
      code(820, 410, ['rev = word[::-1]'], { w: 700, fs: 56, a: pop(lt, b) }); chip('one-line shortcut', RC, 650, 42, C.shirt, C.white, pop(lt, b + 0.3));
      chip('also O(n)', RC, 800, 54, C.leaf, C.white, pop(lt, c));
    };
  });

  // 36 · palindromes
  scene(36, { man: pt }, (w, st, cue) => {
    const a = w('palindrome'), b = w('level'), c = w('or'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('same forwards and backwards', RC, 240, 46, C.ink, C.white, pop(lt, a));
      srow(RC, 420, 'level', { gap: 150, s: 0.8, b: [...Array(5)].map((_, i) => ({ sc: pop(lt, b + i * 0.06) })) });
      srow(RC, 650, 'racecar', { gap: 130, s: 0.72, b: [...Array(7)].map((_, i) => ({ sc: pop(lt, c + i * 0.06) })) });
      chip('PALINDROMES', RC, 840, 46, C.yellow, C.ink, pop(lt, c + 0.6));
    };
  });
  // 37 · compare ends, move inward
  scene(37, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('pointers'), b = w('compare'), c = w('match'), d = w('move'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      const m = eio(clamp((lt - d) / 0.6));
      srow(RC, 580, 'level', { gap: 190, s: 0.9, b: [...Array(5)].map((_, i) => ({ hi: lt > b && (i === 0 || i === 4) })) });
      ptrs(m, 4 - m, 5, 190, RC, 490, pop(lt, a));
      chip('first = last ?', RC, 230, 50, C.ink, C.white, pop(lt, b)); tick(RC, 820, 1.2, pop(lt, c));
    };
  });
  // 38 · racecar walkthrough
  scene(38, { man: man({ look: 1 }) }, (w, st, cue) => {
    const T = [w('match', 0), w('match', 1), w('match', 2)], m = w('meet'), p = w('palindrome'); T.forEach((x) => cue(x, 'pop', 0.4)); cue(p, 'boing', 0.5);
    return (lt) => {
      let k = 0; T.forEach((x) => { if (lt > x - 0.6) k++; }); const mv = lt > m - 0.3 ? 3 : Math.max(0, k - 1);
      srow(RC, 560, 'racecar', { gap: 150, s: 0.82, b: [...Array(7)].map((_, i) => ({ hi: Math.min(i, 6 - i) < k || (i === 3 && lt > m) })) });
      ptrs(mv, 6 - mv, 7, 150, RC, 480);
      T.forEach((x, i) => tick(slotX(i, 7, 150, RC), 720, 0.8, pop(lt, x)) || tick(slotX(6 - i, 7, 150, RC), 720, 0.8, pop(lt, x)));
      chip("it's a palindrome!", RC, 850, 48, C.leaf, C.white, pop(lt, p));
    };
  });
  // 39 · rocket
  scene(39, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('rocket'), b = w('different'), c = w('stop'), d = w('not'); cue(b, 'thud', 0.5);
    return (lt) => {
      srow(RC, 520, 'rocket', { gap: 175, s: 0.85, b: [...Array(6)].map((_, i) => ({ sc: pop(lt, a + i * 0.05), red: lt > b && (i === 0 || i === 5) })) });
      ptrs(0, 5, 6, 175, RC, 440, pop(lt, a + 0.3)); chip('r ≠ t', RC, 230, 54, C.red, C.white, pop(lt, b));
      chip('stop right away', RC - 230, 760, 44, C.ink, C.white, pop(lt, c)); chip('NOT a palindrome', RC + 260, 760, 44, C.red, C.white, pop(lt, d));
    };
  });
  // 40 · O(n) time, O(1) space
  scene(40, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('time'), b = w('space'), c = w('pointers'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('time: O(n)', RC - 270, 300, 52, C.yellow, C.ink, pop(lt, a)); chip('extra space: O(1)', RC + 240, 300, 52, C.leaf, C.white, pop(lt, b));
      srow(RC, 680, 'level', { gap: 140, s: 0.65 }); ptrs(0, 4, 5, 140, RC, 610, pop(lt, c)); chip('just 2 pointers', RC, 860, 40, C.ink, C.white, pop(lt, c + 0.3));
    };
  });

  // 41 · frequency table intro
  scene(41, { man: pt }, (w, st, cue) => {
    const a = w('often'), b = w('frequency'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      srow(RC - 80, 470, 'hello', { gap: 140, s: 0.75, b: [...Array(5)].map((_, i) => ({ sc: pop(lt, 0.2 + i * 0.06) })) }); K.qmark(RC + 420, 470, 0.8, pop(lt, a));
      chip('how often does each letter appear?', RC, 260, 42, C.ink, C.white, pop(lt, a)); chip('FREQUENCY TABLE', RC, 720, 56, C.yellow, C.ink, pop(lt, b));
    };
  });
  // 42 · tally sheet walk
  scene(42, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('tally'), b = w('walk'), c = w('mark'); cue(a, 'pop', 0.5);
    const WD = 'hello';
    return (lt) => {
      const k = lt > b ? Math.min(5, Math.floor((lt - b) / 0.55) + 1) : 0, cnt = (ch) => WD.slice(0, k).split('').filter((x) => x === ch).length;
      srow(RC, 270, WD, { gap: 120, s: 0.6, b: [...Array(5)].map((_, i) => ({ hi: i === k - 1 })) });
      ctx.save(); ctx.globalAlpha = fade(lt, a); Q.tally(RC, 640, ['h', 'e', 'l', 'o'].map((ch) => [ch, cnt(ch)]), { hi: k ? ['h', 'e', 'l', 'o'].indexOf(WD[k - 1]) : -1 }); ctx.restore();
      chip('+1 mark', RC + 380, 640, 40, C.shirt, C.white, pop(lt, c));
    };
  });
  // 43 · hello counts
  scene(43, { man: pt }, (w, st, cue) => {
    const T = [w('h', 1), w('e'), w('l'), w('o', 2)]; T.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      let k = -1; T.forEach((x, i) => { if (lt > x) k = i; });
      srow(RC, 270, 'hello', { gap: 120, s: 0.6 });
      Q.tally(RC, 640, [['h', 1], ['e', 1], ['l', 2], ['o', 1]], { hi: k, nums: fade(lt, T[0]) });
      chip('l appears twice', RC + 420, 640, 40, C.ink, C.yellow, pop(lt, T[2] + 0.3));
    };
  });
  // 44 · O(1) lookup
  scene(44, { man: man() }, (w, st, cue) => {
    const a = w('built'), b = w('count'), c = w('average'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      Q.tally(850, 540, [['h', 1], ['e', 1], ['l', 2], ['o', 1]], { hi: lt > b ? 2 : -1, nums: 1 });
      chip('count of "l" → 2', 1480, 430, 46, C.ink, C.white, pop(lt, b)); chip('O(1) on average', 1480, 620, 52, C.leaf, C.white, pop(lt, c));
    };
  });
  // 45 · Python dictionary
  scene(45, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('dictionary'), b = w('pass'), c = w('pass') + 0.4; cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(600, 250, ['count = {}', 'for ch in word:', '    count[ch] = count.get(ch, 0) + 1'], { w: 1000, fs: 36, hl: lt > b ? 1 : lt > a ? 0 : -1 });
      chip('dictionary = tally sheet', RC, 640, 46, C.cyan, C.navy, pop(lt, a + 0.3)); chip('one pass → O(n)', RC, 800, 52, C.ink, C.yellow, pop(lt, c));
    };
  });

  // 46 · anagrams
  scene(46, { man: pt }, (w, st, cue) => {
    const a = w('order'), b = w('listen'), c = w('silent'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const top = 'listen', bot = 'silent';
    return (lt) => {
      const p = eio(clamp((lt - c - 0.3) / 0.5));
      if (p > 0) top.split('').forEach((ch, i) => { const j = bot.indexOf(ch); ctx.save(); ctx.globalAlpha = p; line([[slotX(i, 6, 150, RC), 450], [slotX(j, 6, 150, RC), 590]], C.cyan, 8); ctx.restore(); });
      srow(RC, 380, top, { gap: 150, s: 0.72, b: [...Array(6)].map((_, i) => ({ sc: pop(lt, b + i * 0.05) })) });
      srow(RC, 660, bot, { gap: 150, s: 0.72, b: [...Array(6)].map((_, i) => ({ sc: pop(lt, c + i * 0.05) })) });
      chip('same letters, any order', RC, 220, 46, C.ink, C.white, pop(lt, a)); chip('ANAGRAMS', RC, 840, 50, C.yellow, C.ink, pop(lt, c + 0.5));
    };
  });
  // 47 · one of each letter
  scene(47, { man: man({ look: 1 }) }, (w, st, cue) => {
    const T = ['l', 'i', 's', 't', 'e', 'n'].map((ch) => w(ch)); T.forEach((x) => cue(x, 'pop', 0.3));
    return (lt) => {
      srow(RC, 380, 'listen', { gap: 150, s: 0.72, b: [...Array(6)].map((_, i) => ({ hi: lt > T[i] })) });
      'listen'.split('').forEach((ch, i) => chip('×1', slotX(i, 6, 150, RC), 520, 36, C.shirt, C.white, pop(lt, T[i])));
      chip('silent: also one of each', RC, 720, 46, C.ink, C.yellow, pop(lt, T[4] + 0.3));
    };
  });
  // 48 · compare two tables
  scene(48, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('count'), b = w('compare'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    const R = ['e', 'i', 'l', 'n', 's', 't'].map((ch) => [ch, 1]);
    return (lt) => {
      ctx.save(); ctx.globalAlpha = fade(lt, a); Q.tally(870, 560, R, { s: 0.75, w: 380, nums: 1 }); Q.tally(1470, 560, R, { s: 0.75, w: 380, nums: 1 }); ctx.restore();
      chip('listen', 870, 210, 44, C.shirt, C.white, pop(lt, a)); chip('silent', 1470, 210, 44, C.pink, C.white, pop(lt, a + 0.2));
      txt('=', 1170, 560, 120, C.ink, { a: fade(lt, b), stroke: false });
    };
  });
  // 49 · counts match → O(n)
  scene(49, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('matches'), b = w('counting'), c = w('counting'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    const R = ['e', 'i', 'l', 'n', 's', 't'].map((ch) => [ch, 1]);
    return (lt) => {
      Q.tally(870, 520, R, { s: 0.7, w: 380, nums: 1 }); Q.tally(1470, 520, R, { s: 0.7, w: 380, nums: 1 }); tick(1170, 520, 1.4, pop(lt, a));
      chip("they're anagrams", 1170, 210, 46, C.leaf, C.white, pop(lt, a + 0.2)); chip('counting both: O(n)', 1170, 850, 46, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 50 · sort and compare
  scene(50, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('sort'), b = w('compare'), c = w('sorting'); cue(a, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      chip('"listen"', 820, 320, 46, C.shirt, C.white, 1); txt('→', 1080, 320, 70, C.ink, { a: fade(lt, a) }); chip('"eilnst"', 1360, 320, 46, C.yellow, C.ink, pop(lt, a + 0.3));
      chip('"silent"', 820, 480, 46, C.pink, C.white, 1); txt('→', 1080, 480, 70, C.ink, { a: fade(lt, a + 0.2) }); chip('"eilnst"', 1360, 480, 46, C.yellow, C.ink, pop(lt, a + 0.5));
      tick(1620, 400, 1.2, pop(lt, b)); chip('sorting costs O(n log n)', RC, 760, 48, C.red, C.white, pop(lt, c));
    };
  });
  // 51 · lengths differ
  scene(51, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('lengths'), b = w('stop'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5);
    return (lt) => {
      srow(RC - 60, 330, 'cat', { gap: 130, s: 0.7 }); chip('3', RC + 300, 330, 46, C.shirt, C.white, pop(lt, a));
      srow(RC - 60, 540, 'cart', { gap: 130, s: 0.7 }); chip('4', RC + 300, 540, 46, C.pink, C.white, pop(lt, a + 0.2));
      cross(RC + 450, 435, 1.3, pop(lt, a + 0.6)); chip('different lengths → stop at once', RC, 780, 46, C.ink, C.yellow, pop(lt, b));
    };
  });

  // 52 · substring vs subsequence
  scene(52, { man: pt }, (w, st, cue) => {
    const a = w('substring'), b = w('subsequence'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('SUBSTRING', RC, 400, 70, C.shirt, C.white, pop(lt, a)); txt('vs', RC, 530, 60, C.ink, { a: fade(lt, b - 0.2) }); chip('SUBSEQUENCE', RC, 660, 70, C.pink, C.white, pop(lt, b)); };
  });
  // 53 · substring = continuous piece
  scene(53, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('continuous'), b = w('plan', 1), c = w('net'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const G = 160, X = (i) => slotX(i, 6, G, RC);
    return (lt) => {
      chip('a continuous piece', RC, 230, 48, C.shirt, C.white, pop(lt, a));
      srow(RC, 440, 'planet', { gap: G, s: 0.8, b: [...Array(6)].map((_, i) => ({ hi: (lt > b && lt < c && i < 4) || (lt > c && i >= 3) })) });
      Q.bracket(X(0) - 55, X(3) + 55, 560, C.shirt, '"plan"', pop(lt, b)); Q.bracket(X(3) - 55, X(5) + 55, 700, C.pink, '"net"', pop(lt, c));
    };
  });
  // 54 · cat has 6 substrings
  scene(54, { man: pt }, (w, st, cue) => {
    const T = [w('c', 1), w('a', 1), w('t', 2), w('ca', 1), w('at'), w('cat', 1)], s6 = w('six'); T.forEach((x) => cue(x, 'pop', 0.3)); cue(s6, 'boing', 0.5);
    const S = ['c', 'a', 't', 'ca', 'at', 'cat'], P = [[RC - 330, 330], [RC - 110, 330], [RC + 110, 330], [RC - 220, 520], [RC + 20, 520], [RC - 110, 710]];
    return (lt) => {
      S.forEach((s, i) => chip(`"${s}"`, P[i][0], P[i][1], 50, [C.shirt, C.shirt, C.shirt, C.leaf, C.leaf, C.pink][i], C.white, pop(lt, T[i])));
      chip('6 in total', RC + 420, 520, 52, C.ink, C.yellow, pop(lt, s6));
    };
  });
  // 55 · subsequence: pant in planet
  scene(55, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('skip'), T = [w('p', 2), w('a', 1), w('n'), w('t', 1)]; T.forEach((x) => cue(x, 'pop', 0.4));
    const G = 170, X = (i) => slotX(i, 6, G, RC), K4 = [0, 2, 3, 5];
    return (lt) => {
      chip('keeps the order, can SKIP', RC, 230, 48, C.pink, C.white, pop(lt, a));
      srow(RC, 480, 'planet', { gap: G, s: 0.85, b: [...Array(6)].map((_, i) => ({ hi: K4.includes(i) && lt > T[K4.indexOf(i)] })) });
      [1, 4].forEach((i) => chip('skip', X(i), 620, 34, C.ink, C.white, pop(lt, a + 0.3)));
      for (let q = 0; q < 3; q++) K.jump(X(K4[q]), 390, X(K4[q + 1]), 390, eio(clamp((lt - T[q + 1] + 0.2) / 0.4)), C.pink, 70);
      chip('"pant"', RC, 790, 60, C.ink, C.yellow, pop(lt, T[3] + 0.3));
    };
  });
  // 56 · Venn: substrings inside subsequences
  scene(56, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('every'), b = w('not'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const s1 = pop(lt, 0.2), s2 = pop(lt, a);
      ctx.save(); ctx.translate(RC, 520); ctx.scale(s1, s1); circle(0, 0, 330, '#F7D9DE'); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(RC - 60, 590); ctx.scale(s2, s2); circle(0, 0, 160, '#CFE0F7'); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      chip('subsequences', RC, 300, 44, C.pink, C.white, s1); chip('substrings', RC - 60, 590, 40, C.shirt, C.white, s2);
      chip('pant', RC + 210, 420, 36, C.ink, C.white, pop(lt, b)); chip('plan', RC - 60, 680, 34, C.ink, C.white, pop(lt, a + 0.4));
    };
  });
  // 57 · counts: n²/2 vs 2ⁿ
  scene(57, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('squared'), b = w('two'), c = w('much'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.table(RC - 500, 260, [['substrings', '≈ n² / 2', C.shirt], ['subsequences', '2ⁿ', C.red]], [pop(lt, a), pop(lt, b)], { w: 1000, rh: 110 });
      chip('n = 20:   210   vs   1,048,576', RC, 650, 46, C.ink, C.white, pop(lt, c)); chip('2ⁿ grows much faster', RC, 800, 46, C.red, C.white, pop(lt, c + 0.5));
    };
  });
  // 58 · naive search
  scene(58, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('finding'), b = w('every'), c = w('times'); cue(c, 'pop', 0.5);
    const TX = 'bananas', PT = 'nan', G = 125;
    return (lt) => {
      srow(RC, 360, TX, { gap: G, s: 0.7 }); chip('text: n characters', RC, 210, 40, C.ink, C.white, pop(lt, a));
      const pos = Math.min(4, Math.floor(Math.max(0, lt - b + 1.5) / 0.6)), match = pos === 2;
      PT.split('').forEach((ch, i) => K.box(slotX(pos + i, 7, G, RC), 560, { val: ch, s: 0.7, hi: match, sc: pop(lt, a + 0.4) }));
      chip('word: m characters', RC, 700, 40, C.pink, C.white, pop(lt, a + 0.5)); chip('up to O(n × m)', RC, 840, 50, C.red, C.white, pop(lt, c));
    };
  });
}

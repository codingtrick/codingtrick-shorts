// Chapter 3 scenes, lines 59-89: mistakes, real life, pros and cons, two challenges, recap, what's next.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const srow = (cx, y, str, o = {}) => row(cx, y, (Array.isArray(str) ? str : str.split('')), { gap: o.gap || 170, s: o.s || 0.9, frame: false, name: null, idx: o.idx, b: o.b });
  const field = (x, y, wd, text, a = 1, o = {}) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); rr(x - wd / 2, y - 50, wd, 100, 50); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); txt(text, x - wd / 2 + 48, y + 2, o.fs || 40, o.col || C.ink, { align: 'left', w: 800 }); ctx.restore(); };
  const pauseCard = (lt, at) => { Q.pauseIcon(RC - 250, 830, 0.7, pop(lt, at)); chip('PAUSE AND THINK', RC + 60, 830, 46, C.yellow, C.ink, pop(lt, at)); };

  // 59 · four mistakes
  scene(59, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('four'), b = w('beginners'); cue(a, 'thud', 0.5);
    return (lt) => { K.warning(RC, 390, 0.9 * pop(lt, 0.2)); bigText('4 MISTAKES', RC, 640, 140, C.red, -0.02, pop(lt, a)); chip('that trip up beginners', RC, 800, 46, C.ink, C.white, pop(lt, b)); };
  });
  // 60 · mistake 1: past the end
  scene(60, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('end'), b = w('minus'), c = w('equal'), d = w('error'); cue(c, 'pop', 0.5); cue(d, 'thud', 0.5);
    const G = 180, X = (i) => RC - 1.5 * G - 90 + i * G;
    return (lt) => {
      chip('MISTAKE 1: going past the end', RC, 230, 46, C.red, C.white, pop(lt, 0.2));
      ['c', 'o', 'd', 'e'].forEach((ch, i) => K.box(X(i), 460, { val: ch, s: 0.85, idx: i, hi: i === 3 && lt > b && lt < c }));
      const gx = X(4), s = pop(lt, c); if (s > 0) { ctx.save(); ctx.translate(gx, 460); ctx.scale(s * 0.85, s * 0.85); ctx.setLineDash([18, 12]); rr(-75, -75, 150, 150, 22); ctx.lineWidth = 9; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); txt('?', gx, 465, 80, C.red, { a: s }); txt('4', gx, 572, 44, C.red, { a: s }); }
      chip('word[4] → IndexError', RC, 800, 50, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 61 · mistake 2: case
  scene(61, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('case'), b = w('codes'), c = w('apple'), d = w('lowercase'); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 2: forgetting about case', RC, 230, 46, C.red, C.white, pop(lt, a));
      chip('A = 65', RC - 200, 380, 48, C.shirt, C.white, pop(lt, b)); chip('a = 97', RC + 200, 380, 48, C.leaf, C.white, pop(lt, b + 0.2));
      chip('"apple"', RC - 230, 560, 52, C.ink, C.white, pop(lt, c)); txt('≠', RC, 560, 90, C.red, { a: fade(lt, c + 0.3) }); chip('"Apple"', RC + 230, 560, 52, C.ink, C.white, pop(lt, c + 0.3));
      chip('convert with .lower() first', RC, 760, 48, C.leaf, C.white, pop(lt, d));
    };
  });
  // 62 · mistake 3: comparing is O(n)
  scene(62, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('comparing'), b = w('character'), c = w('n'); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 3: "comparing is O(1)"', RC, 230, 46, C.red, C.white, pop(lt, a));
      const k = lt > b ? Math.min(4, Math.floor((lt - b) / 0.45)) : -1;
      srow(RC, 400, 'apple', { gap: 140, s: 0.72, b: [...Array(5)].map((_, i) => ({ hi: i <= k && i < 4, red: k === 4 && i === 4 })) });
      srow(RC, 580, 'apply', { gap: 140, s: 0.72, b: [...Array(5)].map((_, i) => ({ hi: i <= k && i < 4, red: k === 4 && i === 4 })) });
      chip('can be O(n)', RC, 800, 54, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 63 · mistake 4: + in a loop
  scene(63, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('plus'), b = w('join'); cue(a, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 4: + inside a loop', RC, 230, 46, C.red, C.white, pop(lt, 0.2));
      code(640, 330, ['for ch in chars:', '    s = s + ch'], { w: 620, fs: 42, hl: lt > a ? 1 : -1 }); cross(1420, 420, 1.3, pop(lt, a + 0.3));
      chip('use a list + "".join()', RC, 760, 50, C.leaf, C.white, pop(lt, b)); tick(RC + 360, 760, 1.1, pop(lt, b + 0.3));
    };
  });

  // 64 · everywhere
  scene(64, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('search'), b = w('chat'), c = w('web'); [a, b, c].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      field(RC, 300, 760, 'strings in python', pop(lt, a)); ctx.save(); ctx.globalAlpha = pop(lt, a); ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(RC + 300, 296, 22, 0, 7); ctx.stroke(); line([[RC + 316, 312], [RC + 338, 334]], C.ink, 12); ctx.restore();
      const s = pop(lt, b); if (s > 0) { ctx.save(); ctx.translate(RC - 120, 520); ctx.scale(s, s); rr(-200, -60, 400, 120, 40); ctx.fillStyle = C.shirt; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); txt('see you at 6!', 0, 2, 44, C.white, {}); ctx.restore(); }
      field(RC, 730, 760, 'https://example.com', pop(lt, c), { col: C.shirt });
    };
  });
  // 65 · spell check + autocomplete
  scene(65, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('spell'), b = w('autocomplete'), c = w('dictionary'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      field(860, 330, 420, 'helo', pop(lt, a)); if (lt > a + 0.3) { ctx.save(); ctx.globalAlpha = fade(lt, a + 0.3); const pts = []; for (let i = 0; i <= 24; i++) pts.push([712 + i * 5, 362 + Math.sin(i * 1.3) * 5]); line(pts, C.red, 5); ctx.restore(); }
      chip('did you mean "hello"?', 860, 470, 38, C.leaf, C.white, pop(lt, a + 0.6));
      field(1500, 330, 420, 'stri|', pop(lt, b)); ['string', 'strings', 'stripe'].forEach((t, i) => chip(t, 1500, 450 + i * 90, 36, i ? C.white : C.yellow, C.ink, pop(lt, b + 0.3 + i * 0.12)));
      Q.book(1160, 690, 0.75, '', pop(lt, c)); chip('dictionary of words', 1160, 860, 38, C.ink, C.white, pop(lt, c));
    };
  });
  // 66 · code is text
  scene(66, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('code'), b = w('string'); cue(b, 'pop', 0.5);
    return (lt) => {
      code(780, 230, ['print("hi")'], { w: 520, fs: 52, a: pop(lt, a) });
      'print("hi")'.split('').forEach((ch, i) => K.box(RC - 5 * 92 + i * 92, 560, { val: ch, s: 0.55, sc: pop(lt, b + i * 0.05) }));
      chip('your code = one long string', RC, 760, 48, C.ink, C.yellow, pop(lt, b + 0.4));
    };
  });
  // 67 · DNA
  scene(67, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('dna'), b = w('four'), c = w('patterns'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const D = 'ACGTTAGC', COL = { A: C.leaf, C: C.cyan, G: C.yellow, T: C.pink };
    return (lt) => {
      chip('DNA', RC, 240, 54, C.ink, C.white, pop(lt, a));
      D.split('').forEach((ch, i) => { const x = slotX(i, 8, 130, RC), s = pop(lt, b + i * 0.06); if (s <= 0) return; ctx.save(); ctx.translate(x, 470); ctx.scale(s, s); rr(-55, -55, 110, 110, 18); ctx.fillStyle = COL[ch]; ctx.fill(); ctx.lineWidth = lt > c && i >= 4 && i <= 6 ? 12 : 7; ctx.strokeStyle = lt > c && i >= 4 && i <= 6 ? C.red : C.ink; ctx.stroke(); txt(ch, 0, 3, 64, C.ink, {}); ctx.restore(); });
      Q.bracket(slotX(4, 8, 130, RC) - 60, slotX(6, 8, 130, RC) + 60, 570, C.red, 'pattern "TAG"', pop(lt, c));
      chip('4 letters: A C G T', RC, 800, 44, C.ink, C.yellow, pop(lt, b + 0.6));
    };
  });
  // 68 · passwords
  scene(68, { man: man() }, (w, st, cue) => {
    const a = w('passwords'), b = w('length'), c = w('kinds'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      field(RC, 290, 620, '● ● ● ● ● ● ● ●', pop(lt, a), { fs: 36 }); chip('password', RC - 210, 200, 34, C.ink, C.white, pop(lt, a));
      [['at least 8 characters', b], ['has a digit', c], ['has a symbol', c + 0.4]].forEach(([t, at], i) => { card(t, RC + 40, 480 + i * 140, null, pop(lt, at), C.leaf, 640); tick(RC - 340, 472 + i * 140, 0.9, pop(lt, at + 0.2)); });
    };
  });

  // 69 · strengths and weaknesses
  scene(69, { man: pt }, (w, st, cue) => {
    const a = w('strengths'), b = w('weaknesses'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('STRENGTHS', RC - 280, 480, 56, C.leaf, C.white, pop(lt, a)); chip('WEAKNESSES', RC + 280, 480, 56, C.red, C.white, pop(lt, b)); tick(RC - 280, 620, 1.3, pop(lt, a + 0.2)); cross(RC + 280, 620, 1.3, pop(lt, b + 0.2)); };
  });
  // 70 · advantages
  scene(70, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('reading'), b = w('easy'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('ADVANTAGES', RC, 240, 50, C.leaf, C.white, pop(lt, 0.2)); card('Read any character: O(1)', RC, 440, 1, pop(lt, a), C.leaf, 900); card('Easy to read, print and share', RC, 610, 2, pop(lt, b), C.leaf, 900); };
  });
  // 71 · safe
  scene(71, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('safe'), b = w('nothing'); cue(a, 'pop', 0.5);
    return (lt) => { card('Immutable = safe to pass around', RC, 330, 3, pop(lt, a), C.leaf, 900); srow(RC - 120, 590, 'cat', { gap: 160, s: 0.8 }); Q.lock(RC + 260, 590, 0.75, pop(lt, b)); chip('nothing can change it', RC, 820, 44, C.ink, C.yellow, pop(lt, b + 0.3)); };
  });
  // 72 · disadvantages: copies
  scene(72, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('change'), b = w('time'), c = w('memory'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('DISADVANTAGES', RC, 240, 50, C.red, C.white, pop(lt, 0.2)); card('Every change = a new copy', RC, 440, 1, pop(lt, a), C.red, 900);
      K.stopwatch(RC - 200, 700, 0.3, lt * 3); chip('time', RC - 200, 850, 40, C.ink, C.white, pop(lt, b)); chip('memory', RC + 200, 700, 46, C.red, C.white, pop(lt, c));
    };
  });
  // 73 · search / compare / count O(n)
  scene(73, { man: man({ look: 1 }) }, (w, st, cue) => {
    const T = [w('searching'), w('comparing'), w('counting')], d = w('one'); T.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      ['Searching: O(n)', 'Comparing: O(n)', 'Counting: O(n)'].forEach((t, i) => card(t, RC, 300 + i * 160, 2 + i, pop(lt, T[i]), C.red, 820));
      chip('characters checked one by one', RC, 800, 42, C.ink, C.yellow, pop(lt, d));
    };
  });

  // 74 · challenge 1: vowels in education
  scene(74, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('vowels'), b = w('education'), c = w('complexity'), d = w('pause'); cue(b, 'pop', 0.5); cue(d, 'boing', 0.5);
    return (lt) => {
      srow(RC, 430, 'education', { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ sc: pop(lt, b + i * 0.04) })) });
      chip('how many vowels?', RC - 200, 600, 44, C.ink, C.white, pop(lt, a)); chip('time complexity?', RC + 250, 680, 40, C.shirt, C.white, pop(lt, c));
      K.qmark(RC + 470, 590, 0.55, pop(lt, a + 0.3)); pauseCard(lt, d);
    };
  });
  // 75 · answer walk
  scene(75, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('walk'); cue(a, 'pop', 0.4);
    const WD = 'education', V = 'aeiou';
    return (lt) => {
      const k = lt > a ? Math.min(8, Math.floor((lt - a) / 0.5)) : -1, seen = WD.slice(0, k + 1).split('').filter((x) => V.includes(x)).length;
      chip('ANSWER', RC, 230, 46, C.leaf, C.white, pop(lt, 0.2));
      srow(RC, 460, WD, { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ hi: i <= k && V.includes(WD[i]) })) });
      if (k >= 0) pointer(slotX(k, 9, 108, RC), 395, '', C.red, 1);
      chip(`vowels so far: ${Math.max(0, seen)}`, RC, 650, 46, C.ink, C.yellow, pop(lt, a)); chip('a  e  i  o  u', RC, 790, 44, C.cyan, C.navy, pop(lt, w('see')));
    };
  });
  // 76 · five vowels
  scene(76, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const T = [w('e'), w('u'), w('a'), w('i'), w('o')], f = w('five'), IX = [0, 2, 4, 6, 7]; T.forEach((x) => cue(x, 'pop', 0.3)); cue(f, 'boing', 0.5);
    return (lt) => {
      srow(RC, 430, 'education', { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ hi: IX.includes(i) && lt > T[IX.indexOf(i)] })) });
      bigText('5 VOWELS', RC, 680, 130, C.yellow, -0.02, pop(lt, f));
    };
  });
  // 77 · O(n), O(1)
  scene(77, { man: man() }, (w, st, cue) => {
    const a = w('once'), b = w('space'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('time: O(n)', RC, 400, 64, C.yellow, C.ink, pop(lt, a)); chip('extra space: O(1)', RC, 600, 56, C.leaf, C.white, pop(lt, b)); chip('just one counter', RC, 760, 40, C.ink, C.white, pop(lt, b + 0.5)); };
  });
  // 78 · challenge 2: cat in chocolate
  scene(78, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('chocolate'), b = w('substring'), c = w('subsequence'), d = w('pause'); cue(a, 'pop', 0.5); cue(d, 'boing', 0.5);
    return (lt) => {
      srow(RC, 300, 'chocolate', { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ sc: pop(lt, a + i * 0.04) })) });
      chip('"cat" a substring?', RC - 230, 500, 42, C.shirt, C.white, pop(lt, b)); chip('a subsequence?', RC + 270, 600, 42, C.pink, C.white, pop(lt, c));
      K.qmark(RC - 230, 650, 0.5, pop(lt, b + 0.3)); pauseCard(lt, d);
    };
  });
  // 79 · not a substring
  scene(79, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('not'), b = w('side'); cue(a, 'thud', 0.5);
    return (lt) => {
      srow(RC, 400, 'chocolate', { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ red: lt > b && (i === 0 || i === 6 || i === 7) })) });
      chip('NOT a substring', RC - 40, 600, 50, C.red, C.white, pop(lt, a)); cross(RC + 260, 600, 1.1, pop(lt, a + 0.2));
      chip('c, a, t never side by side', RC, 780, 44, C.ink, C.white, pop(lt, b));
    };
  });
  // 80 · but a subsequence
  scene(80, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const T = [w('c'), w('a', 2), w('t', 4)], k = w('kept'), IX = [0, 6, 7]; T.forEach((x) => cue(x, 'pop', 0.4)); cue(k, 'pop', 0.5);
    const X = (i) => slotX(i, 9, 108, RC);
    return (lt) => {
      srow(RC, 470, 'chocolate', { gap: 108, s: 0.62, b: [...Array(9)].map((_, i) => ({ hi: IX.includes(i) && lt > T[IX.indexOf(i)] })) });
      K.jump(X(0), 410, X(6), 410, eio(clamp((lt - T[1] + 0.3) / 0.5)), C.pink, 120); K.jump(X(6), 410, X(7), 410, eio(clamp((lt - T[2] + 0.2) / 0.3)), C.pink, 60);
      chip('it IS a subsequence', RC, 250, 48, C.leaf, C.white, pop(lt, 0.2)); chip('order kept: c → a → t', RC, 720, 46, C.ink, C.yellow, pop(lt, k)); tick(RC + 330, 720, 1, pop(lt, k + 0.2));
    };
  });
  // 81 · two-pointer subsequence check
  scene(81, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('pointer'), c = w('match'); cue(a, 'pop', 0.4); cue(c, 'pop', 0.5);
    const BIG = 'chocolate', SM = 'cat', X = (i) => slotX(i, 9, 108, RC), Y = (j) => slotX(j, 3, 130, RC);
    return (lt) => {
      const i = lt > a ? Math.min(8, Math.floor((lt - a) / 0.45)) : 0; let j = 0; for (let q = 0; q <= i && j < 3; q++) if (BIG[q] === SM[j]) j++;
      srow(RC, 360, BIG, { gap: 108, s: 0.62, b: [...Array(9)].map((_, q) => ({ hi: q === i })) }); pointer(X(i), 300, '', C.red, pop(lt, a));
      srow(RC, 620, SM, { gap: 130, s: 0.72, b: [0, 1, 2].map((q) => ({ hi: q < j })) });
      chip(`matched: ${j} of 3`, RC + 430, 620, 40, C.leaf, C.white, pop(lt, a));
      chip('O(n)', RC, 830, 56, C.ink, C.yellow, pop(lt, c));
    };
  });

  // 82 · recap
  scene(82, { man: pt }, (w, st, cue) => {
    const a = w('recap'), b = w('sequence'), c = w('codes'); cue(b, 'pop', 0.5);
    return (lt) => { bigText('RECAP', RC, 300, 140, C.yellow, -0.02, pop(lt, a)); chip('a sequence of characters', RC, 480, 50, C.ink, C.white, pop(lt, b)); [67, 65, 84].forEach((v, i) => K.box(RC - 200 + i * 200, 680, { val: v, mode: 'mem', s: 0.8, sc: pop(lt, c + i * 0.12) })); };
  });
  // 83 · recap 2
  scene(83, { man: pt }, (w, st, cue) => {
    const a = w('reading'), b = w('immutable'); cue(a, 'pop', 0.4); cue(b, 'pop', 0.4);
    return (lt) => { card('Read by index: O(1)', RC, 360, 1, pop(lt, a), C.shirt, 1000); card('Immutable: a change = new string', RC, 540, 2, pop(lt, b), C.leaf, 1000); };
  });
  // 84 · recap 3
  scene(84, { man: pt }, (w, st, cue) => {
    const a = w('list'), b = w('pointers'); cue(a, 'pop', 0.4); cue(b, 'pop', 0.4);
    return (lt) => { card('Build with a list + join', RC, 360, 3, pop(lt, a), C.pink, 1000); card('Two pointers: reverse, palindrome', RC, 540, 4, pop(lt, b), C.red, 1000); };
  });
  // 85 · recap 4
  scene(85, { man: pt }, (w, st, cue) => {
    const a = w('frequency'), b = w('substring'); cue(a, 'pop', 0.4); cue(b, 'pop', 0.4);
    return (lt) => { card('Frequency table: count, anagrams', RC, 360, 5, pop(lt, a), C.cyan, 1000); card('Substring vs subsequence', RC, 540, 6, pop(lt, b), C.shirt, 1000); };
  });
  // 86 · next: linked lists
  scene(86, { man: man({ mouth: 'grin', arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('next'), b = w('linked'), c = w('chains'); cue(b, 'boing', 0.5);
    return (lt) => {
      chip('NEXT: CHAPTER 4', RC, 230, 50, C.ink, C.white, pop(lt, a)); bigText('LINKED LISTS', RC, 410, 150, C.yellow, -0.02, pop(lt, b));
      Q.nodes(RC, 680, [3, 7, 5], lt > c ? 3 * clamp((lt - c) / 1.5) + 0.01 : 0, 320);
    };
  });
  // 87 · seven shorts
  scene(87, { man: man({ mouth: 'smile' }) }, (w, st, cue) => {
    const a = w('seven'), b = w('idea'); cue(a, 'pop', 0.5);
    const L7 = ['string', 'reverse', 'palindrome', 'anagram', 'count', 'subsequence', 'immutable'], COL = [C.shirt, C.leaf, C.red, C.pink, C.cyan, '#8B3FBF', C.shirt];
    return (lt) => {
      chip('7 SHORTS THIS WEEK', RC, 220, 50, C.ink, C.yellow, pop(lt, a));
      L7.forEach((t, i) => Q.phone(RC - 3 * 175 + i * 175, 560, 0.85, t, COL[i], pop(lt, a + 0.3 + i * 0.15)));
      chip('one for each key idea', RC, 850, 42, C.ink, C.white, pop(lt, b));
    };
  });
  // 88 · palindrome + anagram shorts
  scene(88, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('palindrome'), b = w('anagram'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { Q.phone(RC - 220, 520, 1.15, 'palindrome', C.red, pop(lt, a)); Q.phone(RC + 220, 520, 1.15, 'anagram', C.pink, pop(lt, b)); };
  });
  // 89 · subscribe
  scene(89, { man: (lt) => ({ arm: lt > 0.3 ? M.wave : M.down, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'), b = w('next'); cue(a, 'boing', 0.5);
    return (lt) => { bigText('SUBSCRIBE', RC, 380, 170, C.red, -0.02, eob(seg(lt, a, a + 0.4))); chip('@codingtrickes', RC, 600, 64, C.ink, C.white, pop(lt, a + 0.3)); chip('SEE YOU IN THE NEXT LESSON', RC, 760, 48, C.yellow, C.ink, pop(lt, b)); };
  });
}

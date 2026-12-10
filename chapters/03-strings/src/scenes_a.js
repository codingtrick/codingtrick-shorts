// Chapter 3 scenes, lines 0-29: intro, what a string is, storage, indexing and length, immutability, joining.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  /** a string as a row of character boxes */
  const srow = (cx, y, str, o = {}) => row(cx, y, (Array.isArray(str) ? str : str.split('')), { gap: o.gap || 170, s: o.s || 0.9, frame: false, name: null, idx: o.idx, b: o.b, mem: o.mem, addr: o.addr });

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const a = w('text'), b = w('message'), c = w('interview');
    return (lt) => {
      bigText('STRINGS', RC, 330, 210, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 3  ·  COMPLETE BEGINNER GUIDE', RC, 510, 38, C.ink, C.white, pop(lt, 0.7));
      'HELLO'.split('').forEach((ch, i) => K.box(RC - 280 + i * 140, 680, { val: ch, s: 0.75, sc: pop(lt, a + i * 0.08), hi: lt > b && i === 0 }));
      chip('IN ALMOST EVERY INTERVIEW', RC, 860, 40, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 1 · what you will learn (1/2)
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('what'), b = w('stored'), c = w('ten'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { card('What a string really is', RC, 330, 1, pop(lt, a)); card('How it is stored in memory', RC, 500, 2, pop(lt, b), C.leaf); chip('ABOUT 10 MINUTES', RC, 690, 44, C.ink, C.yellow, pop(lt, c)); };
  });
  // 2 · what you will learn (2/2)
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('operations'), b = w('reversing'), c = w('palindromes'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { card('Key operations and their speed', RC, 330, 3, pop(lt, a), C.red); card('Reverse a string', RC, 500, 4, pop(lt, b), C.leaf); card('Palindromes and anagrams', RC, 670, 5, pop(lt, c), C.pink); };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), b = w("let's"); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 400, 56, C.ink, C.white, pop(lt, a)); bigText("LET'S GO", RC, 620, 190, C.yellow, 0.03, eob(seg(lt, b, b + 0.4))); };
  });

  // 4 · sequence of characters
  scene(4, { man: pt }, (w, st, cue) => {
    const a = w('sequence'), L1 = w('letters'), D = w('digits'), S = w('spaces'), Y = w('symbols'), al = w('all'); [L1, D, S, Y].forEach((x) => cue(x, 'pop', 0.4));
    const CH = ['A', 'b', '7', ' ', '#'], LB = ['letter', 'letter', 'digit', 'space', 'symbol'], AT = [L1, L1 + 0.2, D, S, Y];
    return (lt) => {
      chip('A SEQUENCE OF CHARACTERS', RC, 240, 46, C.ink, C.white, pop(lt, a));
      srow(RC, 470, CH, { gap: 200, b: CH.map((_, i) => ({ sc: pop(lt, a + 0.3 + i * 0.12), hi: lt > AT[i] && lt < AT[i] + 1.2 })) });
      LB.forEach((t, i) => chip(t, slotX(i, 5, 200, RC), 610, 32, C.shirt, C.white, pop(lt, AT[i])));
      chip('all of them are characters', RC, 790, 46, C.ink, C.yellow, pop(lt, al));
    };
  });
  // 5 · necklace of beads
  scene(5, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('necklace'), b = w('bead'), c = w('order'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      Q.beads(RC, 420, 'SMILE'.split(''), lt > a ? 5 * clamp((lt - a) / 1.6) + 0.01 : 0, 160);
      chip('1 bead = 1 character', RC, 680, 44, C.shirt, C.white, pop(lt, b));
      chip('the ORDER spells the word', RC, 820, 46, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 6 · quotes in python
  scene(6, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('quotes'), b = w('cat'), c = w('three'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(760, 230, ['word = "cat"'], { w: 560, fs: 56, a: pop(lt, a) });
      srow(RC, 560, 'cat', { gap: 180, b: [0, 1, 2].map((i) => ({ sc: pop(lt, b + 0.2 + i * 0.12) })) });
      chip('3 characters', RC, 760, 50, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 7 · empty string
  scene(7, { man: man({ brow: 0.4 }) }, (w, st, cue) => {
    const a = w('empty'), b = w('zero'), c = w('valid'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(820, 230, ['empty = ""'], { w: 520, fs: 56, a: pop(lt, a) });
      const s = pop(lt, a + 0.3); if (s > 0) { ctx.save(); ctx.translate(RC, 470); ctx.scale(s * 0.9, s * 0.9); ctx.setLineDash([18, 12]); rr(-75, -75, 150, 150, 22); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      chip('length = 0', RC, 620, 52, C.shirt, C.white, pop(lt, b)); chip('still a valid string', RC - 40, 790, 48, C.ink, C.white, pop(lt, c)); tick(RC + 270, 790, 1.1, pop(lt, c + 0.2));
    };
  });

  // 8 · only numbers
  scene(8, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('numbers'), b = w('character'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('a computer stores only NUMBERS', RC, 250, 46, C.ink, C.white, pop(lt, a));
      K.box(820, 520, { val: 'A', sc: pop(lt, 0.3) }); K.arrow(1170, 520, 300, 0, fade(lt, b - 0.2)); K.box(1520, 520, { val: 65, mode: 'mem', sc: pop(lt, b) });
      chip('every character → a number code', RC, 760, 46, C.cyan, C.navy, pop(lt, b + 0.3));
    };
  });
  // 9 · ASCII
  scene(9, { man: pt }, (w, st, cue) => {
    const a = w('ascii'), b = w('sixty'), c = w('ninety'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('ASCII TABLE', RC, 250, 50, C.ink, C.yellow, pop(lt, a));
      Q.table(RC - 450, 380, [['capital  A', '65', C.shirt], ['small  a', '97', C.leaf]], [pop(lt, b), pop(lt, c)], { w: 900, rh: 110 });
      chip('different codes!', RC, 760, 44, C.red, C.white, pop(lt, c + 0.8));
    };
  });
  // 10 · "Hi" = 72, 105
  scene(10, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('hi'), b = w('seventy'), c = w('hundred'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      srow(RC, 360, 'Hi', { gap: 300, s: 1, b: [0, 1].map((i) => ({ sc: pop(lt, a + i * 0.15) })) });
      txt('↓', slotX(0, 2, 300, RC), 520, 80, C.ink, { a: fade(lt, b - 0.2) }); txt('↓', slotX(1, 2, 300, RC), 520, 80, C.ink, { a: fade(lt, c - 0.2) });
      K.box(slotX(0, 2, 300, RC), 680, { val: 72, mode: 'mem', sc: pop(lt, b) }); K.box(slotX(1, 2, 300, RC), 680, { val: 105, mode: 'mem', sc: pop(lt, c) });
    };
  });
  // 11 · Unicode
  scene(11, { man: pt }, (w, st, cue) => {
    const a = w('unicode'), b = w('language'), c = w('emojis'); cue(a, 'pop', 0.5); cue(c, 'boing', 0.5);
    const CH = ['A', 'é', 'Ж', 'Ω', ''], NUM = ['65', '233', '1046', '937', '128512'];
    return (lt) => {
      chip('UNICODE', RC, 240, 54, C.ink, C.yellow, pop(lt, a));
      CH.forEach((ch, i) => {
        const x = slotX(i, 5, 220, RC), at = i < 4 ? b - 0.6 + i * 0.25 : Math.min(c, b + 1.2); K.box(x, 470, { val: ch || null, s: 0.95, sc: pop(lt, at) });
        if (i === 4) Q.smiley(x, 474, 52 * pop(lt, at), pop(lt, at));
        chip(NUM[i], x, 640, 36, C.cyan, C.navy, pop(lt, at + 0.25));
      });
      chip('a code for almost every character', RC, 800, 44, C.ink, C.white, pop(lt, b + 0.4));
    };
  });
  // 12 · side by side in memory
  scene(12, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('memory'), b = w('array'), c = w('behaves'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      row(RC, 480, [67, 65, 84], { mem: true, gap: 230, name: '', fa: 0, addr: ['100', '101', '102'], b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.15), addrA: fade(lt, a + 0.5) })) });
      ['C', 'A', 'T'].forEach((ch, i) => chip(ch, slotX(i, 3, 230, RC), 660, 44, C.yellow, C.ink, pop(lt, a + 0.3 + i * 0.15)));
      chip('a string ≈ an array of characters', RC, 820, 46, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 13 · C null terminator
  scene(13, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('classic'), b = w('zero'), c = w('stops'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('in classic C', RC, 215, 46, C.ink, C.white, pop(lt, a));
      srow(RC, 520, ['H', 'i', '\\0'], { gap: 220, s: 1, b: [{}, {}, { sc: pop(lt, b), red: true }] });
      pointer(slotX(2, 3, 220, RC), 440, 'end marker', C.red, pop(lt, b + 0.3));
      chip('the text stops here', RC, 780, 46, C.ink, C.yellow, pop(lt, c));
    };
  });

  // 14 · index from zero
  scene(14, { man: pt }, (w, st, cue) => {
    const a = w('index'), b = w('zero'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      srow(RC, 430, 'CODE', { gap: 210, idx: true, b: [0, 1, 2, 3].map((i) => ({ idxA: pop(lt, a + i * 0.15), idxHi: i === 0 && lt > b })) });
      chip('INDEX STARTS AT 0', RC, 760, 54, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 15 · walk the indexes
  scene(15, { man: man({ look: 1 }) }, (w, st, cue) => {
    const T = [w('c', 1), w('o'), w('d'), w('e')]; T.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      let k = -1; T.forEach((x, i) => { if (lt > x) k = i; });
      srow(RC, 520, 'code', { gap: 210, idx: true, b: [0, 1, 2, 3].map((i) => ({ hi: i === k, idxHi: i === k })) });
      if (k >= 0) { pointer(slotX(k, 4, 210, RC), 420, '', C.red, 1); chip(`word[${k}] = "${'code'[k]}"`, RC, 230, 48, C.ink, C.white, 1); }
      chip('last index: 3', RC, 820, 44, C.shirt, C.white, pop(lt, T[3] + 0.4));
    };
  });
  // 16 · O(1) read
  scene(16, { man: man() }, (w, st, cue) => {
    const a = w('o'), b = w('jumps'), c = w('address'); cue(a, 'pop', 0.5); cue(b, 'whoosh', 0.5);
    return (lt) => {
      srow(RC, 560, 'code', { gap: 210, idx: true, b: [0, 1, 2, 3].map((i) => ({ hi: i === 2 && lt > b + 0.7 })) });
      K.jump(slotX(0, 4, 210, RC), 460, slotX(2, 4, 210, RC), 460, eio(clamp((lt - b) / 0.7)), C.yellow, 160);
      chip('reading by index = O(1)', RC, 230, 50, C.ink, C.yellow, pop(lt, a)); chip('straight to the address', RC, 830, 44, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 17 · length
  scene(17, { man: pt }, (w, st, cue) => {
    const a = w('length'), b = w('four'), c = w('three'), d = w('minus'); cue(b, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      srow(RC, 470, 'code', { gap: 210, idx: true, b: [0, 1, 2, 3].map((i) => ({ hi: lt > a && lt < c, idxHi: i === 3 && lt > c })) });
      chip('len("code") = 4', RC, 240, 50, C.ink, C.white, pop(lt, b));
      chip('last index = length − 1', RC, 800, 50, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 18 · negative index
  scene(18, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('end'), b = w('minus'), c = w('last'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      srow(RC, 450, 'code', { gap: 210, b: [0, 1, 2, 3].map((i) => ({ hi: i === 3 && lt > b })) });
      [-4, -3, -2, -1].forEach((v, i) => chip(String(v), slotX(i, 4, 210, RC), 600, 40, i === 3 && lt > b ? C.yellow : C.pink, i === 3 && lt > b ? C.ink : C.white, pop(lt, a + i * 0.12)));
      chip('word[-1] = "e"', RC, 780, 52, C.ink, C.white, pop(lt, c)); chip('count from the end', RC, 240, 44, C.pink, C.white, pop(lt, a));
    };
  });
  // 19 · length: Python O(1) vs C O(n)
  scene(19, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('python'), b = w('one'), c = w('c'), d = w('walking'), e = w('n'); cue(b, 'pop', 0.5); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('PYTHON', 860, 215, 44, C.shirt, C.white, pop(lt, a)); srow(860, 450, 'code', { gap: 95, s: 0.55 }); chip('len: 4 (stored)', 860, 590, 38, C.ink, C.white, pop(lt, a + 0.5)); chip('O(1)', 860, 740, 60, C.leaf, C.white, pop(lt, b));
      chip('C', 1520, 215, 44, C.red, C.white, pop(lt, c));
      ctx.save(); ctx.globalAlpha = fade(lt, c); srow(1520, 450, ['c', 'o', 'd', 'e', '\\0'], { gap: 90, s: 0.52, b: [0, 1, 2, 3, 4].map((i) => ({ hi: lt > d && Math.floor((lt - d) / 0.4) === i })) }); ctx.restore();
      if (lt > d) pointer(slotX(Math.min(4, Math.floor((lt - d) / 0.4)), 5, 90, 1520), 400, '', C.red, 1);
      chip('O(n)', 1520, 740, 60, C.red, C.white, pop(lt, e));
    };
  });

  // 20 · immutable
  scene(20, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('python'), b = w('java'), c = w('immutable'), d = w('changed'); cue(c, 'boing', 0.5);
    return (lt) => {
      chip('Python', RC - 160, 250, 44, C.shirt, C.white, pop(lt, a)); chip('Java', RC + 160, 250, 44, C.red, C.white, pop(lt, b));
      bigText('IMMUTABLE', RC, 430, 140, C.yellow, -0.02, pop(lt, c)); chip("can't be changed after it's made", RC, 600, 44, C.ink, C.white, pop(lt, d));
      Q.lock(RC, 760, 0.9, pop(lt, d + 0.3));
    };
  });
  // 21 · error
  scene(21, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('change'), b = w('error'); cue(b, 'thud', 0.6);
    return (lt) => {
      code(640, 250, ['word = "cat"', 'word[0] = "b"'], { w: 600, fs: 46, hl: lt > a ? 1 : -1 });
      chip('TypeError!', 1560, 400, 48, C.red, C.white, pop(lt, b)); cross(1560, 520, 1.2, pop(lt, b + 0.2));
      srow(RC, 720, 'cat', { gap: 160, s: 0.8, b: [{ red: lt > b }, {}, {}] });
    };
  });
  // 22 · build a new string
  scene(22, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('new'), b = w('b', 2), c = w('which'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(640, 230, ['word = "b" + word[1:]'], { w: 820, fs: 46, a: pop(lt, a) });
      K.box(760, 520, { val: 'b', s: 0.8, hi: true, sc: pop(lt, b) }); txt('+', 880, 520, 90, C.ink, { a: fade(lt, b + 0.2) });
      K.box(1000, 520, { val: 'a', s: 0.8, sc: pop(lt, b + 0.4) }); K.box(1130, 520, { val: 't', s: 0.8, sc: pop(lt, b + 0.5) });
      txt('=', 1260, 520, 90, C.ink, { a: fade(lt, c - 0.2) });
      ['b', 'a', 't'].forEach((ch, i) => K.box(1400 + i * 130, 520, { val: ch, s: 0.8, sc: pop(lt, c + i * 0.1) }));
      chip('a brand NEW string', RC, 760, 48, C.ink, C.yellow, pop(lt, c + 0.4));
    };
  });
  // 23 · name tag
  scene(23, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('tag'), b = w('erase'), c = w('print', 1); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      Q.nameTag(840, 480, 'CAT', pop(lt, a), { rot: -0.04 }); K.redX(840, 480, 0.35, fade(lt, b, 0.2));
      Q.nameTag(1500, 480, 'BAT', pop(lt, c), { rot: 0.04 }); chip('print a new tag', 1500, 760, 44, C.ink, C.yellow, pop(lt, c + 0.2));
      chip("can't erase a letter", 840, 760, 44, C.red, C.white, pop(lt, b));
    };
  });
  // 24 · safe to share
  scene(24, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('safe'), b = w('share'), c = w('nothing'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      srow(RC, 500, 'cat', { gap: 170, s: 0.85 }); Q.lock(RC + 400, 480, 0.6, pop(lt, a));
      ['part A', 'part B', 'part C'].forEach((t, i) => { const x = RC - 380 + i * 380, s = pop(lt, b + i * 0.15); ctx.save(); ctx.globalAlpha = clamp(s); ctx.setLineDash([14, 12]); line([[x, 690], [RC + (i - 1) * 170, 590]], C.ink, 6); ctx.restore(); chip(t, x, 720, 38, C.shirt, C.white, s); });
      chip('safe to share', RC, 250, 50, C.leaf, C.white, pop(lt, a)); chip('nothing can change it', RC, 850, 42, C.ink, C.yellow, pop(lt, c));
    };
  });

  // 25 · concatenation
  scene(25, { man: pt }, (w, st, cue) => {
    const a = w('concatenation'), b = w('hello'), c = w('longer'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('CONCATENATION', RC, 250, 50, C.ink, C.yellow, pop(lt, a));
      chip('"Hello "', 880, 450, 56, C.shirt, C.white, pop(lt, b)); txt('+', RC + 10, 450, 90, C.ink, { a: fade(lt, b + 0.4) }); chip('"world"', 1450, 450, 56, C.pink, C.white, pop(lt, b + 0.6));
      chip('"Hello world"', RC, 680, 66, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 26 · each + copies everything
  scene(26, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('new'), b = w('copies'), c = w('join'); cue(b, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      chip('each + makes a NEW string', RC, 230, 46, C.ink, C.white, pop(lt, a));
      ['a', 'b', 'c'].forEach((ch, i) => K.box(RC - 250 + i * 150, 400, { val: ch, s: 0.7 }));
      ['a', 'b', 'c', 'd'].forEach((ch, i) => { const at = b + i * 0.35; K.box(RC - 250 + i * 150, 640, { val: ch, s: 0.7, sc: pop(lt, at), hi: i === 3 });
        if (i < 3 && lt > at - 0.3 && lt < at + 0.6) K.arrow(RC - 250 + i * 150, 520, 110, Math.PI / 2, 1); });
      chip('O(n) per join', RC + 480, 640, 46, C.red, C.white, pop(lt, c)); chip('copy every character', RC, 830, 42, C.cyan, C.navy, pop(lt, b + 0.4));
    };
  });
  // 27 · rewriting the letter
  scene(27, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('rewriting'), b = w('one'); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.page(860, 520, 1, 7, 7, pop(lt, 0.1)); chip('+ 1 word', 860, 830, 42, C.ink, C.yellow, pop(lt, b));
      K.arrow(1180, 520, 200, 0, fade(lt, a)); Q.page(1480, 520, 1, lt > a ? 8 * clamp((lt - a) / 2.6) : 0, 8, fade(lt, a)); chip('rewrite it all', 1480, 830, 42, C.red, C.white, pop(lt, a + 0.4));
    };
  });
  // 28 · plus in a loop → O(n²)
  scene(28, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('loop'), b = w('longer'), c = w('squared'); cue(c, 'thud', 0.5);
    return (lt) => {
      code(600, 240, ['s = ""', 'for ch in chars:', '    s = s + ch'], { w: 600, fs: 40, hl: lt > a ? 2 : -1 });
      for (let r = 0; r < 6; r++) { const s0 = pop(lt, b + r * 0.25); for (let q = 0; q <= r; q++) { ctx.save(); ctx.translate(1360 + q * 52, 270 + r * 66); ctx.scale(s0, s0); rr(-22, -22, 44, 44, 8); ctx.fillStyle = q === r ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); } }
      chip('copies keep growing', 1500, 700, 40, C.ink, C.white, pop(lt, b)); chip('O(n²)', RC, 820, 64, C.red, C.white, pop(lt, c));
    };
  });
  // 29 · list + join
  scene(29, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('collect'), b = w('join'), c = w('once'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('THE BETTER WAY', RC, 230, 46, C.leaf, C.white, pop(lt, 0.2));
      code(640, 320, ['parts = []', 'parts.append(ch)', 's = "".join(parts)'], { w: 700, fs: 42, hl: lt > b ? 2 : lt > a ? 1 : -1 });
      chip('O(n) in total', RC - 40, 790, 56, C.leaf, C.white, pop(lt, c)); tick(RC + 230, 790, 1.2, pop(lt, c + 0.2));
    };
  });
}

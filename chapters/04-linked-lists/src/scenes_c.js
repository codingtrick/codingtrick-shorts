// Chapter 4 scenes, lines 66-94: mistakes, uses, pros and cons, two challenges, recap.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, code, tick, cross, slotX, card, node, link, chain, ptr } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const think = { mouth: 'flat', brow: 0.7, arm: M.mouth };

  // 66 · mistakes
  scene(66, { man: man({ brow: 0.7 }) }, (w, st, cue) => {
    const a = w('mistakes'); cue(a, 'boing', 0.5);
    return (lt) => { K.warning(RC, 420, 1.3 * pop(lt, 0.2)); chip('3 COMMON MISTAKES', RC, 720, 60, C.red, C.white, pop(lt, a)); };
  });
  // 67 · using None
  scene(67, { man: man({ brow: 0.7, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('using'), b = w('check'), c = w('value'); cue(a, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 1: using a node that is None', RC, 210, 44, C.red, C.white, pop(lt, a));
      code(640, 320, ['current = None', 'print(current.value)'], { w: 640, fs: 44, hl: 1 }); cross(1370, 440, 1.3, pop(lt, a + 0.8)); chip('crash!', 1540, 440, 48, C.ink, C.white, pop(lt, a + 1.0));
      code(640, 620, ['if current is not None:', '    print(current.value)'], { w: 720, fs: 44, a: pop(lt, b) }); tick(1450, 730, 1.5, pop(lt, c));
    };
  });
  // 68 · losing the rest
  scene(68, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('losing'), b = w('changing'), c = w('saved'); cue(b, 'zip', 0.5);
    return (lt) => {
      chip('MISTAKE 2: losing the rest of the list', RC, 230, 44, C.red, C.white, pop(lt, a - 0.3));
      chain(RC, 520, [7, 3, 9, 4], { gap: 300, s: 0.9, lp: [lt > b ? 0 : 1, 1, 1], b: [{}, { red: lt > b }, { red: lt > b }, { red: lt > b }] });
      if (lt > b) { chip('None', RC - 450, 700, 40, C.ink, C.white, 1); link(RC - 389, 520, RC - 420, 660, fade(lt, b, 0.4)); K.qmark(RC - 150, 370, 0.75 * pop(lt, b + 0.5)); }
      chip('save the link BEFORE you change it', RC, 820, 44, C.ink, C.yellow, pop(lt, c - 0.6));
    };
  });
  // 69 · special cases
  scene(69, { man: pt }, (w, st, cue) => {
    const a = w('empty'), b = w('single'), c = w('changing'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('MISTAKE 3: forgetting special cases', RC, 220, 44, C.red, C.white, pop(lt, 0.2));
      card('Empty list: head = None', RC, 380, 1, pop(lt, a)); card('Only one node', RC, 540, 2, pop(lt, b), C.leaf); card('Changing the head', RC, 700, 3, pop(lt, c), C.pink);
    };
  });
  // 70 · draw it
  scene(70, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('draw'), b = w('paper'), c = w('code'); cue(a, 'slide', 0.5);
    return (lt) => {
      chip('GOOD HABIT', RC, 220, 50, C.leaf, C.white, pop(lt, 0.2));
      const s = pop(lt, a - 0.2); if (s > 0) { ctx.save(); ctx.translate(RC, 530); ctx.scale(s, s); rr(-420, -200, 840, 400, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      chain(RC, 530, [7, 3, 9], { gap: 260, s: 0.8, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + 0.3 + i * 0.35) })), lp: [fade(lt, a + 1.0), fade(lt, a + 1.35)] });
      chip('draw boxes and arrows first, then code', RC, 830, 44, C.ink, C.yellow, pop(lt, b));
    };
  });

  /** flat music player card */
  const player = (x, title, sc, hi) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, 500); ctx.scale(sc, sc); rr(-140, -150, 280, 300, 30); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); circle(0, -30, 70, C.shirt); ctx.stroke(); txt('♪', 0, -28, 84, C.white, {}); txt(title, 0, 98, 42, C.ink, {}); ctx.restore(); };
  // 71 · music player
  scene(71, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('music'), b = w('next'), c = w('previous'); cue(b, 'tock'); cue(c, 'tock');
    return (lt) => {
      chip('MUSIC PLAYER', RC, 230, 50, C.ink, C.yellow, pop(lt, a));
      const k = lt > c ? 0 : lt > b ? 2 : 1;
      [0, 1, 2].forEach((i) => player(slotX(i, 3, 430, RC), 'song ' + (i + 1), pop(lt, 0.3 + i * 0.15), i === k));
      for (let i = 0; i < 2; i++) { const x0 = slotX(i, 3, 430, RC); link(x0 + 150, 470, x0 + 272, 470, fade(lt, a)); link(x0 + 280, 530, x0 + 158, 530, fade(lt, a), C.shirt); }
      chip('← previous', 900, 780, 46, C.shirt, C.white, pop(lt, c)); chip('next →', 1440, 780, 46, C.red, C.white, pop(lt, b));
    };
  });
  // 72 · undo history
  scene(72, { man: pt }, (w, st, cue) => {
    const a = w('undo'), b = w('chain'), c = w('after'); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('UNDO HISTORY', RC, 250, 50, C.ink, C.yellow, pop(lt, a));
      ['type', 'bold', 'paste'].forEach((t, i) => { const x = slotX(i, 3, 420, RC); chip(t, x, 520, 58, i === 2 && lt > c ? C.yellow : C.white, C.ink, pop(lt, b + i * 0.2)); if (i < 2) link(x + 265, 520, x + 155, 520, fade(lt, b + 0.4 + i * 0.2)); });
      chip('undo: walk back one step', RC, 760, 44, C.shirt, C.white, pop(lt, c - 0.2));
    };
  });
  // 73 · deque
  scene(73, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('deque'), b = w('blocks'), c = w('ends'); cue(a, 'pop', 0.5); cue(c, 'whoosh', 0.5);
    return (lt) => {
      chip("Python: collections.deque", RC, 240, 48, C.ink, C.white, pop(lt, a));
      [0, 1, 2].forEach((i) => { const x = slotX(i, 3, 370, RC), s = pop(lt, b - 0.4 + i * 0.15); if (s <= 0) return; for (let j = 0; j < 3; j++) K.box(x - 84 + j * 84, 520, { s: 0.52 * s, val: i * 3 + j + 1 }); });
      for (let i = 0; i < 2; i++) { const x0 = slotX(i, 3, 370, RC); link(x0 + 134, 505, x0 + 232, 505, fade(lt, b)); link(x0 + 238, 540, x0 + 140, 540, fade(lt, b), C.shirt); }
      K.arrow(595, 520, 130, 0, fade(lt, c)); K.arrow(1760, 520, 130, Math.PI, fade(lt, c));
      chip('adding at both ends is fast', RC, 830, 46, C.leaf, C.white, pop(lt, c));
    };
  });
  // 74 · linux + hash tables
  scene(74, { man: pt }, (w, st, cue) => {
    const a = w('linux'), b = w('hash'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('LINUX KERNEL', 860, 270, 46, C.ink, C.yellow, pop(lt, a));
      [0, 1, 2].forEach((i) => node(860, 420 + i * 160, ['A', 'B', 'C'][i], { s: 0.85, sc: pop(lt, a + i * 0.2), nil: i === 2 }));
      for (let i = 0; i < 2; i++) link(918, 420 + i * 160, 900, 525 + i * 160, fade(lt, a + 0.4 + i * 0.2), C.red, -10);
      chip('HASH TABLE', 1470, 270, 46, C.ink, C.white, pop(lt, b));
      [0, 1, 2].forEach((i) => { const y = 420 + i * 160, s = pop(lt, b + i * 0.15); K.box(1290, y, { val: i, s: 0.7 * s || 0.001 }); if (s > 0) { node(1500, y, 'kv', { s: 0.6 * s, nil: i !== 0 }); link(1345, y, 1436, y, s); if (i === 0) { node(1690, y, 'kv', { s: 0.6 * s, nil: true }); link(1541, y, 1626, y, s); } } });
    };
  });
  // 75 · when to use
  scene(75, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('linked'), b = w('array'), c = w('compare'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('WHICH ONE SHOULD YOU CHOOSE?', RC, 250, 46, C.ink, C.white, pop(lt, 0.2));
      chain(RC, 450, [7, 3, 9], { gap: 290, s: 0.9, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.12) })) });
      [7, 3, 9].forEach((v, i) => K.box(slotX(i, 3, 140, RC), 680, { val: v, s: 0.85, sc: pop(lt, b + i * 0.12) }));
      chip('vs', 760, 570, 50, C.red, C.white, pop(lt, b)); chip("let's compare", RC, 840, 44, C.ink, C.yellow, pop(lt, c - 0.2));
    };
  });
  // 76 · advantages
  scene(76, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('grows'), b = w('inserting'), c = w('o', 0); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    const o1 = w('one', 0);
    return (lt) => {
      chip('ADVANTAGES', RC, 240, 56, C.leaf, C.white, pop(lt, 0.2));
      card('Grows and shrinks easily', RC, 420, null, pop(lt, a), C.leaf); tick(RC + 500, 415, 1.2, pop(lt, a + 0.2));
      card('Insert / delete at a known spot', RC, 590, null, pop(lt, b), C.leaf); tick(RC + 500, 585, 1.2, pop(lt, b + 0.2));
      chip('O(1)', RC, 800, 64, C.leaf, C.white, pop(lt, o1 - 0.2));
    };
  });
  // 77 · disadvantages
  scene(77, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('jump'), b = w('extra'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('DISADVANTAGES', RC, 240, 56, C.red, C.white, pop(lt, 0.2));
      card('No fast jump by position', RC, 440, null, pop(lt, a - 0.3)); cross(RC + 500, 435, 1.2, pop(lt, a));
      card('Extra memory for links', RC, 620, null, pop(lt, b - 0.3)); cross(RC + 500, 615, 1.2, pop(lt, b));
    };
  });
  // 78 · scattered = slower
  scene(78, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('scattered'), b = w('slower'), c = w('array'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const P = [[720, 290], [1480, 250], [1030, 470], [1700, 450]];
      [7, 3, 9, 4].forEach((v, i) => node(P[i][0], P[i][1], v, { s: 0.75, mem: true, sc: pop(lt, a + i * 0.1), nil: i === 3 }));
      const f = fade(lt, a + 0.5); link(772, 290, 1400, 250, f, C.red, 20); link(1532, 250, 1110, 465, f, C.red, 0); link(1082, 470, 1620, 450, f, C.red, -40);
      [7, 3, 9, 4].forEach((v, i) => K.box(slotX(i, 4, 135, RC), 690, { val: v, mode: 'mem', s: 0.8, sc: pop(lt, c - 0.6 + i * 0.08) }));
      chip('walking a list is often slower', RC, 850, 46, C.yellow, C.ink, pop(lt, b));
    };
  });
  // 79 · rule of thumb
  scene(79, { man: pt }, (w, st, cue) => {
    const a = w('array'), b = w('reading'), c = w('linked'), d = w('ends'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('SIMPLE RULE', RC, 220, 50, C.ink, C.yellow, pop(lt, 0.2));
      card('Fast reading → Array', RC, 420, 1, pop(lt, a), C.shirt, 1000); card('Changes at the ends → Linked list', RC, 620, 2, pop(lt, c), C.leaf, 1000);
      chip('a rule of thumb, not a law', RC, 820, 40, C.cyan, C.navy, pop(lt, d));
    };
  });

  // --- challenge 1
  // 80 · question
  scene(80, { man: think }, (w, st, cue) => {
    const a = w('eight'), b = w('two'), c = w('six'), h = w('head'), del = w('delete'), p = w('pause'); [a, b, c].forEach((x) => cue(x, 'pop', 0.4)); cue(p, 'boing', 0.5);
    return (lt) => {
      chip('CHALLENGE 1', RC, 210, 52, C.ink, C.yellow, pop(lt, 0.2));
      chain(RC, 430, [8, 2, 6], { gap: 300, b: [a, b, c].map((x) => ({ sc: pop(lt, x) })) });
      chip('1. add 1 at the head', RC, 600, 46, C.shirt, C.white, pop(lt, h - 0.6)); chip('2. delete the 2', RC, 710, 46, C.red, C.white, pop(lt, del));
      Q.pauseIcon(820, 840, 0.75, pop(lt, p)); chip('pause and think', RC + 30, 840, 46, C.ink, C.white, pop(lt, p));
    };
  });
  // 81 · add 1
  scene(81, { man: pt }, (w, st, cue) => {
    const a = w('one'), b = w('points'), c = w('head'); cue(a, 'pop', 0.5); cue(b, 'zip', 0.5);
    return (lt) => {
      chip('ANSWER', RC, 220, 52, C.leaf, C.white, pop(lt, 0.15));
      chain(RC, 520, [1, 8, 2, 6], { gap: 300, s: 0.95, b: [{ sc: pop(lt, a), hi: true }, {}, {}, {}], lp: [fade(lt, b), 1, 1] });
      ptr(lt > c ? RC - 450 : RC - 150, 452, 'head', C.shirt, 1);
    };
  });
  // 82 · skip 2
  scene(82, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('skips'), b = w('list'); cue(a, 'zip', 0.6); cue(b, 'sparkle', 0.5);
    return (lt) => {
      chain(RC, 480, [1, 8, 2, 6], { gap: 300, s: 0.95, lp: [1, lt > a ? 0 : 1, 1], b: [{}, {}, { red: lt > a }, {}] });
      ptr(RC - 450, 412, 'head', C.shirt, 1);
      link(RC - 100, 540, RC + 370, 545, fade(lt, a, 0.6), C.leaf, -90, 14);
      chip('1  →  8  →  6', RC, 780, 62, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 83 · cost
  scene(83, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('adding'), b = w('deleting'), c = w('general'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { Q.table(RC - 500, 330, [['Add at the head', 'O(1)', C.leaf], ['Delete: walk to it first', 'O(n)', C.red]], [pop(lt, a), pop(lt, b)], { w: 1000, rh: 140 }); chip('in general', RC, 740, 44, C.ink, C.yellow, pop(lt, c - 0.3)); };
  });
  // --- challenge 2
  const C2 = [10, 20, 30, 40, 50], CX = [650, 910, 1170, 1430, 1690];
  const five = (y, hi = -1) => chain(RC, y, C2, { gap: 260, s: 0.85, b: [0, 1, 2, 3, 4].map((i) => ({ hi: i === hi })) });
  // 84 · question
  scene(84, { man: think }, (w, st, cue) => {
    const T = [w('ten'), w('twenty'), w('thirty'), w('forty'), w('fifty')], m = w('middle'), p = w('pause'); cue(p, 'boing', 0.5);
    return (lt) => {
      chip('CHALLENGE 2', RC, 230, 52, C.ink, C.yellow, pop(lt, 0.15));
      chain(RC, 480, C2, { gap: 260, s: 0.85, b: T.map((x) => ({ sc: pop(lt, x) })) });
      chip('find the middle in ONE pass', RC, 670, 46, C.shirt, C.white, pop(lt, m - 0.3));
      Q.pauseIcon(820, 830, 0.8, pop(lt, p)); chip('pause and think', RC + 30, 830, 46, C.ink, C.white, pop(lt, p));
    };
  });
  // 85 · both start at 10
  scene(85, { man: pt }, (w, st, cue) => {
    const a = w('fast'), b = w('ten'); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('ANSWER: fast and slow pointers', RC, 230, 46, C.leaf, C.white, pop(lt, a));
      five(500, lt > b ? 0 : -1);
      ptr(CX[0], 438, 'slow', C.shirt, pop(lt, b - 0.3)); ptr(CX[0], 562, 'fast', C.red, pop(lt, b - 0.3), true);
    };
  });
  // 86 · moves
  scene(86, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('twenty'), b = w('then'), c = w('fifty'); cue(a, 'tock'); cue(b, 'tock');
    return (lt) => {
      const k1 = eio(clamp((lt - a + 0.3) / 0.6)), k2 = eio(clamp((lt - b - 0.2) / 0.8));
      five(500);
      ptr(lerp(lerp(CX[0], CX[1], k1), CX[2], k2), 438, 'slow', C.shirt, 1); ptr(lerp(lerp(CX[0], CX[2], k1), CX[4], k2), 562, 'fast', C.red, 1, true);
      chip('step 1', 910, 800, 46, C.ink, C.white, pop(lt, a)); chip('step 2', 1430, 800, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 87 · stop
  scene(87, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('stop'), b = w('thirty'), c = w('one'); cue(b, 'sparkle', 0.6);
    return (lt) => {
      chip('fast is at the last node → stop', RC, 230, 44, C.ink, C.white, pop(lt, a - 0.3));
      five(500, lt > b ? 2 : -1);
      ptr(CX[2], 438, 'slow', C.shirt, 1); ptr(CX[4], 562, 'fast', C.red, 1, true);
      chip('middle = 30', RC - 160, 800, 56, C.leaf, C.white, pop(lt, b)); chip('one pass', RC + 250, 800, 48, C.ink, C.yellow, pop(lt, c - 0.3));
    };
  });

  // 88 · recap 1
  scene(88, { man: pt }, (w, st, cue) => {
    const a = w('chain'), b = w('value'), c = w('link'); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('RECAP', RC, 230, 60, C.ink, C.yellow, pop(lt, 0.15));
      chain(RC, 500, [7, 3, 9], { gap: 340, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.15) })), lp: [fade(lt, a + 0.4), fade(lt, a + 0.55)] });
      chip('each node = value + link', RC, 750, 50, C.shirt, C.white, pop(lt, b));
    };
  });
  // 89 · recap 2
  scene(89, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('reading'), b = w('inserting'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('SPEED', RC, 230, 56, C.ink, C.white, pop(lt, 0.15)); Q.table(RC - 610, 350, [['Read / search', 'O(n)', C.red], ['Insert / delete after a known node', 'O(1)', C.leaf]], [pop(lt, a), pop(lt, b)], { w: 1260, rh: 140 }); };
  });
  // 90 · recap 3
  scene(90, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('save'), b = w('none'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { card('Save the next link first', RC, 420, 1, pop(lt, a), C.shirt); card('Always watch for None', RC, 620, 2, pop(lt, b - 0.6), C.red); };
  });
  // 91 · next chapter
  scene(91, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('stacks'), b = w('queues'), c = w('rules'); cue(a, 'pop', 0.6); cue(b, 'pop', 0.6);
    return (lt) => {
      chip('NEXT: CHAPTER 5', RC, 220, 52, C.ink, C.white, pop(lt, 0.3));
      const sa = pop(lt, a); [0, 1, 2].forEach((i) => { if (sa <= 0) return; ctx.save(); ctx.translate(880, 610 - i * 90); ctx.scale(sa, sa); rr(-120, -40, 240, 80, 18); ctx.fillStyle = [C.shirt, C.pink, C.yellow][i]; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); });
      for (let i = 0; i < 3; i++) K.box(1330 + i * 150, 520, { val: i + 1, s: 0.85 * pop(lt, b + i * 0.1) || 0.001 });
      chip('STACKS', 880, 740, 52, C.ink, C.yellow, pop(lt, a)); chip('QUEUES', 1480, 740, 52, C.ink, C.yellow, pop(lt, b));
      chip('which item comes out first?', RC, 850, 40, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 92 · shorts
  scene(92, { man: pt }, (w, st, cue) => {
    const a = w('shorts'); cue(a, 'pop', 0.6);
    return (lt) => {
      chip('7 SHORTS FOR THIS CHAPTER', RC, 250, 50, C.ink, C.yellow, pop(lt, 0.2));
      ['Basics', 'vs Array', 'Insert', 'Delete', 'Reverse', 'Doubly', 'Cycle'].forEach((t, i) => Q.phone(slotX(i, 7, 190, RC), 540, 0.92, t, [C.shirt, C.pink, C.leaf, C.red][i % 4], pop(lt, a - 0.4 + i * 0.1)));
      chip('one for each key idea', RC, 800, 46, C.shirt, C.white, pop(lt, a + 0.6));
    };
  });
  // 93 · name two
  scene(93, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('reversing'), b = w('cycle'); cue(a, 'pop', 0.6); cue(b, 'pop', 0.6);
    return (lt) => {
      Q.phone(900, 480, 1.7, 'Reverse', C.shirt, pop(lt, a)); Q.phone(1440, 480, 1.7, 'Cycle', C.red, pop(lt, b - 0.4));
      chip('reverse a linked list', 900, 810, 40, C.ink, C.white, pop(lt, a)); chip('detect a cycle', 1440, 810, 40, C.ink, C.yellow, pop(lt, b - 0.3));
    };
  });
  // 94 · subscribe
  scene(94, { man: (lt) => ({ arm: M.wave, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'sparkle', 0.7);
    return (lt) => { bigText('SUBSCRIBE', RC, 400, 160, C.yellow, -0.03, pop(lt, a)); chip('@codingtrickes', RC, 620, 64, C.ink, C.white, pop(lt, a + 0.2)); chip('see you in the next lesson', RC, 800, 46, C.shirt, C.white, pop(lt, a + 0.6)); };
  });
}

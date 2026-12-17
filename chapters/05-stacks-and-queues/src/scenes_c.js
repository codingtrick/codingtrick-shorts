// Chapter 5 scenes, lines 69-94: uses, pros and cons, two challenges, recap.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, code, tick, cross, slotX, card, node, link, chain, ptr, stack, person, phone } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const think = { mouth: 'flat', brow: 0.7, arm: M.mouth };
  const fall = (lt, a, h = 240) => -(1 - eo(clamp((lt - a) / 0.45))) * h;
  const COL = [C.shirt, C.red, C.leaf, C.pink];
  /** flat window: title bar + body */
  const win = (x, y, w, h, title, sc = 1) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rr(-w / 2, -h / 2, w, h, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); rr(-w / 2, -h / 2, w, 76, [26, 26, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke(); txt(title, 0, -h / 2 + 40, 38, C.white, {}); ctx.restore(); };
  const sheet = (x, y, label, sc = 1, col = C.white) => { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rr(-70, -95, 140, 190, 14); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); [-40, -10, 20].forEach((dy) => line([[-42, dy], [42, dy]], C.shirt, 9)); txt(label, 0, 62, 34, C.ink, {}); ctx.restore(); };

  // 69 · undo
  scene(69, { man: pt }, (w, st, cue) => {
    const a = w('backwards'), b = w('undo'), c = w('latest'), d = w('undone'); cue(d, 'slide', 0.6);
    return (lt) => {
      chip('STACK: going backwards', RC, 230, 50, C.ink, C.yellow, pop(lt, a));
      const k = eio(clamp((lt - d) / 0.7));
      stack(900, 810, ['type', 'bold', 'paste'].map((v, i) => ({ v, sc: pop(lt, b + i * 0.3), hi: i === 2 && lt > c, dx: i === 2 ? k * 430 : 0, dy: i === 2 ? -k * 120 : 0 })), { cap: 4 });
      chip('UNDO', 1350, 720, 60, C.red, C.white, pop(lt, b)); chip('newest action first', 1500, 850, 40, C.shirt, C.white, pop(lt, c));
    };
  });
  // 70 · editors and games
  scene(70, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('editors'), b = w('games'), c = w('rewind'); cue(b, 'pop', 0.5); cue(c, 'whoosh', 0.5);
    return (lt) => {
      win(860, 500, 500, 420, 'TEXT EDITOR', pop(lt, a - 0.2));
      const n = Math.floor(clamp((lt - a) / 1.6) * 5); if (lt > a) txt('hello'.slice(0, n) + '|', 860, 540, 80, C.ink, { w: 800 });
      win(1500, 500, 500, 420, 'GAME', pop(lt, b - 0.2));
      if (lt > b) { const x = lt > c ? lerp(1640, 1360, eio(clamp((lt - c) / 0.9))) : lerp(1360, 1640, clamp((lt - b) / Math.max(0.6, c - b))); circle(x, 560, 46, C.yellow); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); }
      chip('rewind the last move', 1500, 800, 42, C.red, C.white, pop(lt, c)); chip('every change you type', 860, 800, 42, C.shirt, C.white, pop(lt, a + 0.5));
    };
  });
  // 71 · browser back
  scene(71, { man: pt }, (w, st, cue) => {
    const a = w('back'), b = w('returning'); cue(b, 'whoosh', 0.5);
    return (lt) => {
      win(950, 500, 620, 480, lt > b + 0.2 ? 'page 2' : 'page 3', pop(lt, 0.15));
      txt(lt > b + 0.2 ? '2' : '3', 950, 550, 180, C.ink, { a: fade(lt, 0.3) });
      chip('← BACK', 700, 820, 52, C.red, C.white, pop(lt, a));
      stack(1600, 790, [{ v: 'page 1' }, { v: 'page 2', hi: lt > b }], { cap: 3, w: 320 });
      chip('most recent page first', 1600, 420, 38, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 72 · printer
  scene(72, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('fairness'), b = w('printer'), c = w('arrived'), d = w('press'), e = w('come'); cue(b, 'pop', 0.5); cue(e, 'slide', 0.6);
    return (lt) => {
      chip('QUEUE: fairness', RC, 230, 52, C.ink, C.yellow, pop(lt, a));
      const s = pop(lt, b); if (s > 0) { ctx.save(); ctx.translate(800, 560); ctx.scale(s, s); rr(-150, -80, 300, 190, 24); ctx.fillStyle = C.shirt; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); rr(-100, -140, 200, 80, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke(); circle(100, -30, 14, C.leaf); txt('PRINT', 0, 40, 46, C.white, {}); ctx.restore(); }
      const k = eio(clamp((lt - e) / 0.8));
      ['1st', '2nd', '3rd'].forEach((t, i) => sheet(1160 + i * 220 - (i === 0 ? k * 340 : k * 220), 560, t, pop(lt, b + 0.4 + i * 0.3), i === 0 && lt > d ? C.yellow : C.white));
      chip('printed in the order they arrived', RC, 800, 44, C.shirt, C.white, pop(lt, c - 0.4));
    };
  });
  // 73 · web servers
  scene(73, { man: pt }, (w, st, cue) => {
    const a = w('servers'), b = w('requests'), c = w('free'), d = w('many'), e = w('lost'); cue(c, 'pop', 0.5);
    return (lt) => {
      win(1680, 500, 300, 420, 'WORKER', pop(lt, a)); circle(1680, 540, 70, lt > c ? C.leaf : C.red); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
      for (let i = 0; i < 5; i++) { const t = i < 3 ? b + i * 0.2 : d + (i - 3) * 0.2; chip('request', 1400 - i * 200, 540, 36, i === 0 && lt > c ? C.yellow : C.white, C.ink, pop(lt, t)); }
      chip('wait until a worker is free', RC, 300, 46, C.ink, C.white, pop(lt, c - 0.4)); chip('they wait their turn, nothing gets lost', RC, 800, 44, C.ink, C.yellow, pop(lt, e - 0.8));
    };
  });
  // 74 · BFS DFS
  scene(74, { man: man({ brow: 0.4, look: 1 }) }, (w, st, cue) => {
    const a = w('breadth'), b = w('queue'), c = w('depth'), d = w('stack'), e = w('later'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      const tree = (cx, order, t) => { const P = [[cx, 330], [cx - 130, 480], [cx + 130, 480], [cx - 200, 640], [cx - 60, 640]];
        [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(([i, j]) => line([P[i], P[j]], C.ink, 9));
        P.forEach(([x, y], i) => { const on = lt > t + order.indexOf(i) * 0.4; circle(x, y, 46, on ? C.yellow : C.white); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); if (on) txt(String(order.indexOf(i) + 1), x, y + 3, 44, C.ink, {}); }); };
      if (lt > a - 0.3) tree(900, [0, 1, 2, 3, 4], a); if (lt > c - 0.3) tree(1560, [0, 1, 3, 4, 2], c);
      chip('breadth-first: queue', 900, 760, 44, C.shirt, C.white, pop(lt, b)); chip('depth-first: stack', 1500, 760, 44, C.red, C.white, pop(lt, d));
      chip('coming later in this series', RC, 860, 38, C.ink, C.white, pop(lt, e - 0.4));
    };
  });
  // 75 · pros
  scene(75, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('simple'), b = w('adding'), c = w('one'); cue(c, 'pop', 0.6);
    return (lt) => {
      chip('ADVANTAGES', RC, 240, 56, C.leaf, C.white, pop(lt, 0.2));
      card('Simple and fast', RC, 420, null, pop(lt, a), C.leaf); tick(RC + 500, 415, 1.2, pop(lt, a + 0.2));
      card('Add and remove: one step', RC, 590, null, pop(lt, b), C.leaf); tick(RC + 500, 585, 1.2, pop(lt, b + 0.2));
      chip('O(1)', RC, 800, 64, C.leaf, C.white, pop(lt, c - 0.2));
    };
  });
  // 76 · predictable
  scene(76, { man: pt }, (w, st, cue) => {
    const a = w('rules'), b = w('predictable'), c = w('array'), d = w('linked'); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      card('Strict rules prevent mistakes', RC, 300, null, pop(lt, a), C.leaf); tick(RC + 500, 295, 1.2, pop(lt, b));
      chip('predictable order', RC, 440, 44, C.shirt, C.white, pop(lt, b));
      [7, 3, 9].forEach((v, i) => K.box(720 + i * 110, 650, { val: v, s: 0.65, sc: pop(lt, c + i * 0.1) || 0.001 }));
      chain(1500, 650, [7, 3, 9], { gap: 230, s: 0.65, b: [0, 1, 2].map((i) => ({ sc: pop(lt, d + i * 0.1) })), lp: [fade(lt, d + 0.3), fade(lt, d + 0.4)] });
      chip('build with an array', 830, 790, 40, C.ink, C.white, pop(lt, c)); chip('or a linked list', 1500, 790, 40, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 77 · cons
  scene(77, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('jump'), b = w('going'), c = w('o'); cue(a, 'thud', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('DOWNSIDE', RC, 230, 56, C.red, C.white, pop(lt, 0.2));
      const k = lt > b ? Math.min(2, Math.floor((lt - b) / 0.5)) : -1;
      [1, 2, 3, 4, 5].forEach((v, i) => K.box(slotX(i, 5, 190, RC), 520, { val: v, hi: k >= 0 && i <= k, red: i === 2 && k < 2 && lt > a }));
      chip("can't jump to the middle", RC, 370, 46, C.ink, C.white, pop(lt, a));
      chip('walk item by item: O(n)', RC, 780, 52, C.ink, C.yellow, pop(lt, c - 0.3));
    };
  });
  // 78 · choose
  scene(78, { man: pt }, (w, st, cue) => {
    const a = w('stack'), b = w('newest'), c = w('queue'), d = w('oldest'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('WHICH ONE?', RC, 240, 52, C.ink, C.yellow, pop(lt, 0.2));
      card('Newest item first → Stack', RC, 430, 1, pop(lt, b - 0.4), C.shirt, 1000); card('Oldest item first → Queue', RC, 640, 2, pop(lt, d - 0.4), C.leaf, 1000);
    };
  });
  // 79 · array if any position
  scene(79, { man: man() }, (w, st, cue) => {
    const a = w('position'), b = w('array'); cue(a, 'pop', 0.5); cue(b, 'sparkle', 0.5);
    return (lt) => {
      chip('need ANY position, instantly?', RC, 260, 48, C.ink, C.white, pop(lt, 0.3));
      [7, 3, 9, 4, 6].forEach((v, i) => K.box(slotX(i, 5, 190, RC), 560, { val: v, idx: i, idxA: 1, hi: i === 3 && lt > a }));
      ptr(slotX(3, 5, 190, RC), 480, '', C.red, pop(lt, a)); chip('use an array or list', RC, 820, 52, C.leaf, C.white, pop(lt, b - 0.3));
    };
  });
  // 80 · challenge 1
  scene(80, { man: think }, (w, st, cue) => {
    const a = w('empty'), ops = [w('four'), w('seven'), w('pop'), w('nine'), w('two'), w('pop', 1)]; ops.forEach((x) => cue(x, 'pop', 0.35));
    return (lt) => {
      chip('CHALLENGE 1', RC, 230, 52, C.ink, C.yellow, pop(lt, 0.2));
      stack(860, 800, [], { cap: 4 }); chip('empty', 860, 620, 40, C.ink, C.white, pop(lt, a));
      ['push(4)', 'push(7)', 'pop()', 'push(9)', 'push(2)', 'pop()'].forEach((t, i) => chip(t, i < 3 ? 1280 : 1620, 420 + (i % 3) * 150, 48, t === 'pop()' ? C.red : C.leaf, C.white, pop(lt, ops[i])));
    };
  });
  // 81 · pause
  scene(81, { man: think }, (w, st, cue) => {
    const a = w('left'), p = w('pause'); cue(p, 'boing', 0.5);
    return (lt) => {
      chip('what is left, bottom to top?', RC, 260, 50, C.ink, C.white, pop(lt, a));
      stack(RC, 700, [], { cap: 3 }); K.qmark(RC, 560, 1.1 * pop(lt, a));
      chip('push 4, push 7, pop, push 9, push 2, pop', RC, 765, 40, C.shirt, C.white, pop(lt, 0.2));
      Q.pauseIcon(930, 870, 0.55, pop(lt, p)); chip('pause and think', RC + 30, 870, 40, C.ink, C.yellow, pop(lt, p));
    };
  });
  // 82 · answer 1
  scene(82, { man: pt }, (w, st, cue) => {
    const a = w('four'), b = w('seven'), c = w('removes'); cue(a, 'thud', 0.4); cue(b, 'thud', 0.4); cue(c, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - c) / 0.8));
      chip('ANSWER', RC, 230, 52, C.leaf, C.white, pop(lt, 0.15));
      stack(900, 800, [{ v: 4, sc: lt > a ? 1 : 0, dy: fall(lt, a) }, { v: 7, sc: lt > b ? 1 : 0, dy: k > 0 ? -k * 140 : fall(lt, b), dx: k * 420, red: lt > c }], { cap: 4 });
      chip('pop → 7', 1500, 760, 48, C.red, C.white, pop(lt, c));
    };
  });
  // 83 · 9 and 2
  scene(83, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('nine'), b = w('two'), c = w('removes'); cue(a, 'thud', 0.4); cue(b, 'thud', 0.4); cue(c, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - c) / 0.8));
      stack(900, 800, [{ v: 4 }, { v: 9, sc: lt > a ? 1 : 0, dy: fall(lt, a) }, { v: 2, sc: lt > b ? 1 : 0, dy: k > 0 ? -k * 140 : fall(lt, b), dx: k * 420, red: lt > c }], { cap: 4 });
      chip('pop → 2', 1500, 650, 48, C.red, C.white, pop(lt, c));
    };
  });
  // 84 · result
  scene(84, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('four'), b = w('nine'); cue(b, 'sparkle', 0.6);
    return (lt) => {
      stack(950, 800, [{ v: 4, hi: lt > a }, { v: 9, hi: lt > b }], { cap: 4 });
      chip('bottom: 4', 1420, 748, 48, C.ink, C.white, pop(lt, a)); chip('top: 9', 1420, 640, 48, C.red, C.white, pop(lt, b));
      tick(1420, 420, 2.4, pop(lt, b + 0.3));
    };
  });
  // queue of numbers: order = values left (front) to right
  const nums = (from, to, k, y = 540) => from.forEach((v, i) => { const j = to.indexOf(v), x0 = slotX(i, 3, 260, RC), x1 = slotX(j, 3, 260, RC), moving = i === 0; K.box(lerp(x0, x1, k), y - (moving ? Math.sin(k * Math.PI) * 190 : 0), { val: v, s: 1.25, hi: moving && k > 0 }); });
  // 85 · challenge 2
  scene(85, { man: think }, (w, st, cue) => {
    const T = [w('one', 1), w('two'), w('three')], f = w('front'); T.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      chip('CHALLENGE 2', RC, 230, 52, C.ink, C.yellow, pop(lt, 0.15));
      T.forEach((t, i) => K.box(slotX(i, 3, 260, RC), 540, { val: i + 1, s: 1.25, sc: pop(lt, t) || 0.001 }));
      ptr(slotX(0, 3, 260, RC), 440, 'front', C.red, pop(lt, f));
    };
  });
  // 86 · rotate twice
  scene(86, { man: think }, (w, st, cue) => {
    const a = w('twice'), b = w('dequeue'), c = w('enqueue'), o = w('order'), p = w('pause'); cue(p, 'boing', 0.5);
    return (lt) => {
      chip('do this TWICE', RC, 220, 50, C.ink, C.white, pop(lt, a));
      [1, 2, 3].forEach((v, i) => K.box(slotX(i, 3, 260, RC), 480, { val: v, s: 1.1 }));
      link(slotX(0, 3, 260, RC), 390, slotX(2, 3, 260, RC) + 40, 390, fade(lt, b, 0.8), C.red, 45);
      chip('1. dequeue the front', 880, 650, 40, C.red, C.white, pop(lt, b)); chip('2. enqueue it at the back', 1470, 650, 40, C.leaf, C.white, pop(lt, c));
      chip("what's the order now?", RC, 755, 44, C.shirt, C.white, pop(lt, o)); Q.pauseIcon(930, 862, 0.55, pop(lt, p)); chip('pause and try', RC + 30, 862, 40, C.ink, C.yellow, pop(lt, p));
    };
  });
  // 87 · first turn
  scene(87, { man: pt }, (w, st, cue) => {
    const a = w('first'), b = w('moves'), c = w('two'); cue(b, 'slide', 0.6);
    return (lt) => {
      chip('ANSWER · turn 1', RC, 230, 50, C.leaf, C.white, pop(lt, a));
      nums([1, 2, 3], [2, 3, 1], eio(clamp((lt - b) / 0.9)));
      chip('2, 3, 1', RC, 780, 66, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 88 · second turn
  scene(88, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('second'), b = w('moves'), c = w('three'); cue(b, 'slide', 0.6); cue(c, 'sparkle', 0.5);
    return (lt) => {
      chip('turn 2', RC, 230, 50, C.leaf, C.white, pop(lt, a));
      nums([2, 3, 1], [3, 1, 2], eio(clamp((lt - b) / 0.9)));
      chip('3, 1, 2', RC, 780, 66, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 89 · recap stack
  scene(89, { man: pt }, (w, st, cue) => {
    const a = w('stack'), b = w('last'), c = w('push'); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('RECAP', RC, 230, 60, C.ink, C.yellow, pop(lt, 0.15));
      stack(880, 800, [1, 2, 3, 4].map((v, i) => ({ v, sc: pop(lt, a + i * 0.12), hi: i === 3 && lt > c })), { cap: 4 });
      chip('STACK = LIFO', 1450, 500, 66, C.shirt, C.white, pop(lt, b)); chip('push and pop at the top', 1450, 660, 44, C.ink, C.white, pop(lt, c));
    };
  });
  // 90 · recap queue
  scene(90, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('queue'), b = w('enqueue'), c = w('dequeue'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('QUEUE = FIFO', RC, 240, 66, C.leaf, C.white, pop(lt, a));
      [0, 1, 2, 3].forEach((i) => person(slotX(i, 4, 200, RC), 540, String(i + 1), COL[i], pop(lt, a + i * 0.12)));
      chip('dequeue: front', 870, 780, 46, C.red, C.white, pop(lt, c)); chip('enqueue: back', 1470, 780, 46, C.shirt, C.white, pop(lt, b));
    };
  });
  // 91 · all O(1)
  scene(91, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('four'), b = w('one'); cue(b, 'sparkle', 0.5);
    return (lt) => {
      Q.table(RC - 450, 220, [['push', 'O(1)', C.leaf], ['pop', 'O(1)', C.leaf], ['enqueue', 'O(1)', C.leaf], ['dequeue', 'O(1)', C.leaf]], [0, 1, 2, 3].map((i) => pop(lt, a + i * 0.2)), { w: 900, rh: 110 });
      chip('when built well', RC, 820, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 92 · next: hash tables
  scene(92, { man: pt }, (w, st, cue) => {
    const a = w('hash'), b = w('name'), c = w('instantly'); cue(a, 'pop', 0.6); cue(c, 'zip', 0.6);
    return (lt) => {
      chip('NEXT: CHAPTER 6 · HASH TABLES', RC, 220, 50, C.ink, C.white, pop(lt, 0.4));
      [0, 1, 2, 3].forEach((i) => { const y = 360 + i * 130; K.box(1400, y, { val: i, s: 0.72 * pop(lt, a + i * 0.1) || 0.001 }); if (i === 2 && lt > c) chip('Ben: 42', 1600, y, 40, C.yellow, C.ink, pop(lt, c)); });
      chip('"Ben"', 760, 620, 56, C.shirt, C.white, pop(lt, b)); link(860, 620, 1335, 620, fade(lt, c, 0.4));
      chip('find by name, almost instantly', 900, 830, 44, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 93 · shorts
  scene(93, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('shorts'), b = w('balanced'), c = w('race'); cue(a, 'pop', 0.6); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('7 SHORTS THIS WEEK', RC, 230, 50, C.ink, C.yellow, pop(lt, 0.2));
      ['Stack', 'Push/Pop', 'Brackets', 'Queue', 'En/Dequeue', 'Deque', 'Race'].forEach((t, i) => phone(slotX(i, 7, 190, RC), 520, (i === 2 && lt > b) || (i === 6 && lt > c - 0.4) ? 1.05 : 0.85, t, COL[i % 4], pop(lt, 0.3 + i * 0.1)));
      chip('balanced brackets', 900, 790, 44, C.shirt, C.white, pop(lt, b)); chip('stack vs queue race', 1470, 790, 44, C.red, C.white, pop(lt, c - 0.6));
    };
  });
  // 94 · subscribe
  scene(94, { man: (lt) => ({ arm: M.wave, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'sparkle', 0.7);
    return (lt) => { bigText('SUBSCRIBE', RC, 400, 160, C.yellow, -0.03, pop(lt, a)); chip('@codingtrickes', RC, 620, 64, C.ink, C.white, pop(lt, a + 0.2)); chip('see you in the next lesson', RC, 800, 46, C.shirt, C.white, pop(lt, a + 0.6)); };
  });
}

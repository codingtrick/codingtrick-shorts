// Chapter 4 scenes, lines 32-65: insert, delete, reverse, doubly/circular, fast and slow pointers.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, code, tick, cross, slotX, card, node, link, chain, ptr } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };

  // --- insert at head: new node 5 on the left, list 7 3 9 to the right
  const HX = [700, 1010, 1320, 1630];
  const headList = (y, o = {}) => { [7, 3, 9].forEach((v, i) => node(HX[i + 1], y, v, { s: 0.95, nil: i === 2, hi: o.hi === i })); link(HX[1] + 65, y, HX[2] - 102, y, 1); link(HX[2] + 65, y, HX[3] - 102, y, 1); };

  // 32 · add 5 at the front
  scene(32, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('strength'), b = w('five'), c = w('front'); cue(a, 'sparkle', 0.5); cue(b, 'pop', 0.6);
    return (lt) => {
      chip('THE BIG STRENGTH', RC, 250, 52, C.leaf, C.white, pop(lt, a));
      headList(560); ptr(HX[1], 490, 'head', C.shirt, 1);
      node(HX[0], 760, 5, { s: 0.95, hi: true, sc: pop(lt, b), nil: true });
      chip('add 5 at the front', 1300, 760, 46, C.ink, C.yellow, pop(lt, c - 0.3));
    };
  });
  // 33 · new node points at head
  scene(33, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('create'), b = w('point'); cue(a, 'pop', 0.5); cue(b, 'zip', 0.6);
    return (lt) => {
      chip('STEP 1: point new node at the head', RC, 240, 44, C.ink, C.white, pop(lt, a));
      headList(520); ptr(HX[1], 450, 'head', C.shirt, 1);
      node(HX[0], 750, 5, { s: 0.95, hi: true, sc: pop(lt, a + 0.2), nil: lt < b });
      link(HX[0] + 64, 750, HX[1] - 40, 592, fade(lt, b, 0.6), C.red, 20);
    };
  });
  // 34 · move head
  scene(34, { man: pt }, (w, st, cue) => {
    const a = w('move'), b = w("that's"); cue(a, 'whoosh', 0.6); cue(b, 'sparkle', 0.5);
    return (lt) => {
      chip('STEP 2: move head to the new node', RC, 240, 44, C.ink, C.white, pop(lt, 0.15));
      headList(520); node(HX[0], 750, 5, { s: 0.95, hi: true, nil: false }); link(HX[0] + 64, 750, HX[1] - 40, 592, 1, C.red, 20);
      const k = eio(clamp((lt - a) / 0.8));
      ptr(lerp(HX[1], HX[0], k), lerp(450, 680, k), 'head', C.shirt, 1);
      chip("that's it!", 1400, 750, 56, C.leaf, C.white, pop(lt, b));
    };
  });
  // 35 · two lines of code
  scene(35, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('new'), b = w('head', 1); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('TWO SHORT LINES', RC, 230, 46, C.ink, C.yellow, pop(lt, 0.3));
      code(820, 275, ['new.next = head', 'head = new'], { w: 700, fs: 58, hl: lt > b ? 1 : lt > a ? 0 : -1 });
      chain(RC, 740, [5, 7, 3, 9], { gap: 290, s: 0.9, b: [{ hi: true }, {}, {}, {}] }); ptr(RC - 435, 682, 'head', C.shirt, fade(lt, b));
    };
  });
  // 36 · O(1) whatever size
  scene(36, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('copied'), b = w('three'), c = w('million'), d = w('o', 0); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const o1 = w('one');
    return (lt) => {
      chip('nothing moves, nothing is copied', RC, 250, 46, C.ink, C.white, pop(lt, a - 0.6));
      chip('3 nodes', 860, 450, 54, C.shirt, C.white, pop(lt, b)); chip('3,000,000 nodes', 1470, 450, 54, C.pink, C.white, pop(lt, c));
      chip('same 2 steps', 860, 600, 44, C.cyan, C.navy, pop(lt, b + 0.4)); chip('same 2 steps', 1470, 600, 44, C.cyan, C.navy, pop(lt, c + 0.4));
      chip('O(1)', RC, 800, 80, C.leaf, C.white, pop(lt, o1 - 0.3));
    };
  });

  // --- insert after 3
  const IX = [640, 900, 1160, 1680], NX = 1420;
  const base = (y, hi, links = [1, 1, 1]) => { [5, 7, 3, 9].forEach((v, i) => node(IX[i], y, v, { s: 0.85, hi: hi === i, nil: i === 3 })); if (links[0]) link(IX[0] + 58, y, IX[1] - 92, y, 1); if (links[1]) link(IX[1] + 58, y, IX[2] - 92, y, 1); };

  // 37 · walk to the 3
  scene(37, { man: pt }, (w, st, cue) => {
    const a = w('four'), b = w('walk'), c = w('reach'); cue(a, 'pop', 0.5); cue(c, 'tock');
    return (lt) => {
      chip('insert 4 after the 3', RC, 230, 48, C.ink, C.yellow, pop(lt, a));
      const k = lt > b ? Math.min(2, Math.floor((lt - b) / Math.max(0.3, (c - b) / 2))) : 0;
      base(480, lt > b ? k : -1); link(IX[2] + 58, 480, IX[3] - 92, 480, 1);
      ptr(IX[k], 418, 'current', C.red, pop(lt, b));
      node(NX, 720, 4, { s: 0.85, sc: pop(lt, a), nil: true });
    };
  });
  // 38 · new → 9, then 3 → new
  scene(38, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('nine'), b = w('three'); cue(a, 'zip', 0.6); cue(b, 'zip', 0.6);
    return (lt) => {
      base(480, 2); node(NX, 720, 4, { s: 0.85, hi: true, nil: lt < a });
      const old = 1 - fade(lt, b, 0.3); if (old > 0) { ctx.save(); ctx.globalAlpha = old; link(IX[2] + 58, 480, IX[3] - 92, 480, 1); ctx.restore(); }
      link(NX + 58, 720, IX[3] - 30, 546, fade(lt, a, 0.5), C.red, -20);
      link(IX[2] + 58, 480, NX - 40, 654, fade(lt, b, 0.5), C.red, -20);
      chip('1st: new → 9', 800, 700, 44, C.shirt, C.white, pop(lt, a)); chip('2nd: 3 → new', 800, 820, 44, C.leaf, C.white, pop(lt, b));
    };
  });
  // 39 · order matters
  scene(39, { man: man({ brow: 0.7, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('order'), b = w('change'), c = w('lose'); cue(b, 'zip', 0.5); cue(c, 'thud', 0.6);
    return (lt) => {
      chip('WRONG ORDER', RC, 230, 48, C.red, C.white, pop(lt, a));
      base(480, 2); node(NX, 720, 4, { s: 0.85, nil: true });
      if (lt < b) link(IX[2] + 58, 480, IX[3] - 92, 480, 1); else link(IX[2] + 58, 480, NX - 40, 654, fade(lt, b, 0.5), C.red, -20);
      if (lt > c) { K.qmark(IX[3], 350, 0.85 * pop(lt, c)); node(IX[3], 480, 9, { s: 0.85, red: true, nil: true }); chip('lost!', IX[3], 620, 44, C.red, C.white, pop(lt, c)); }
      chip('save the path first', 850, 800, 46, C.ink, C.yellow, pop(lt, c + 0.6));
    };
  });
  // 40 · result
  scene(40, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const T = [w('five'), w('seven'), w('three'), w('four'), w('nine')], e = w('exactly'); T.forEach((x) => cue(x, 'pop', 0.35)); cue(e, 'sparkle', 0.5);
    return (lt) => {
      chip('walking from the head', RC, 240, 46, C.ink, C.white, pop(lt, 0.2));
      let k = -1; T.forEach((x, i) => { if (lt > x) k = i; });
      chain(RC, 530, [5, 7, 3, 4, 9], { gap: 255, s: 0.85, b: [0, 1, 2, 3, 4].map((i) => ({ hi: i === k || (lt > e && i === 3) })) });
      ptr(RC - 510, 468, 'head', C.shirt, 1);
      chip('5  7  3  4  9', RC, 760, 56, C.ink, C.yellow, pop(lt, e)); tick(RC + 330, 760, 1.2, pop(lt, e + 0.2));
    };
  });
  // 41 · O(1) relink, O(n) find
  scene(41, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('relinking'), b = w('finding'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { Q.table(RC - 500, 320, [['Changing the links', 'O(1)', C.leaf], ['Finding the place', 'O(n)', C.red]], [pop(lt, a), pop(lt, b)], { w: 1000, rh: 140 }); chip('insert in the middle', RC, 200, 40, C.ink, C.white, pop(lt, 0.2)); };
  });
  // 42 · tail pointer
  scene(42, { man: pt }, (w, st, cue) => {
    const a = w('end'), b = w('second'), c = w('tail'); cue(a, 'pop', 0.5); cue(c, 'boing', 0.5);
    return (lt) => {
      chip('adding at the end: walk all the way, O(n)', RC, 230, 42, C.ink, C.white, pop(lt, a));
      chain(RC, 530, [5, 7, 3, 4, 9], { gap: 255, s: 0.85 }); ptr(RC - 510, 468, 'head', C.shirt, 1);
      ptr(RC + 510, 468, 'tail', C.red, pop(lt, c));
      chip('keep a pointer to the last node', RC, 790, 46, C.ink, C.yellow, pop(lt, b));
    };
  });

  // --- delete: 5 7 3 4 9
  const DX = [660, 915, 1170, 1425, 1680];
  const five = (y, o = {}) => { [5, 7, 3, 4, 9].forEach((v, i) => node(DX[i], y, v, { s: 0.85, hi: o.hi === i, red: o.red === i, nil: i === 4 })); [0, 1, 2, 3].forEach((i) => { if ((o.cut || []).includes(i)) return; link(DX[i] + 58, y, DX[i + 1] - 92, y, 1); }); };

  // 43 · go around
  scene(43, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('delete'), b = w('shift'), c = w('around'); cue(a, 'pop', 0.5); cue(c, 'whoosh', 0.6);
    return (lt) => {
      chip('DELETE A NODE', RC, 230, 50, C.ink, C.yellow, pop(lt, a));
      five(540, { red: lt > a ? 2 : -1 });
      link(DX[1], 468, DX[3], 468, fade(lt, c, 0.7), C.leaf, 110, 14);
      chip('nothing shifts, no gap', RC, 720, 44, C.shirt, C.white, pop(lt, b)); chip('just go around it', RC, 840, 46, C.leaf, C.white, pop(lt, c));
    };
  });
  // 44 · stop before it
  scene(44, { man: pt }, (w, st, cue) => {
    const a = w('three'), b = w('before'), c = w('seven'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('remove the 3', RC, 240, 50, C.red, C.white, pop(lt, a));
      five(540, { red: lt > a ? 2 : -1, hi: lt > c ? 1 : -1 });
      ptr(DX[1], 476, 'current', C.shirt, pop(lt, b));
      chip('stop one node BEFORE it', RC, 790, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 45 · 7 → 4
  scene(45, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('point'), b = w('nothing'); cue(a, 'zip', 0.6); cue(b, 'pop', 0.5);
    return (lt) => {
      five(540, { red: 2, hi: 1, cut: lt > a ? [1] : [] });
      link(DX[1] + 40, 478, DX[3] - 40, 472, fade(lt, a, 0.6), C.leaf, 110, 14);
      code(750, 690, ['current.next = current.next.next'], { w: 880, fs: 40, a: pop(lt, a) });
      cross(DX[2], 250, 1, pop(lt, b)); chip('nothing leads to it', DX[2] + 290, 250, 40, C.ink, C.white, pop(lt, b));
    };
  });
  // 46 · memory freed
  scene(46, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('python'), b = w('c'), c = w('yourself'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const f = clamp((lt - a - 0.8) / 1.2);
      chip('PYTHON', 860, 250, 48, C.shirt, C.white, pop(lt, a));
      node(860, 500 - 60 * f, 3, { red: true, sc: 1 - f, rot: f * 0.6, nil: true }); tick(860, 500, 1.6, pop(lt, a + 2.0));
      chip('frees the memory for you', 860, 710, 38, C.ink, C.white, pop(lt, a + 0.6));
      chip('C', 1500, 250, 48, C.red, C.white, pop(lt, b)); node(1500, 500, 3, { red: true, sc: pop(lt, b), nil: true });
      chip('you must call free()', 1500, 710, 38, C.ink, C.yellow, pop(lt, c - 0.5));
    };
  });
  // 47 · walk result
  scene(47, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const T = [w('five'), w('seven'), w('four'), w('nine')], g = w('gone'); T.forEach((x) => cue(x, 'pop', 0.35));
    return (lt) => {
      let k = -1; T.forEach((x, i) => { if (lt > x) k = i; });
      chip('walk the list again', RC, 240, 46, C.ink, C.white, pop(lt, 0.2));
      chain(RC, 520, [5, 7, 4, 9], { gap: 300, s: 0.9, b: [0, 1, 2, 3].map((i) => ({ hi: i === k })) });
      chip('the 3 is gone', RC, 700, 48, C.red, C.white, pop(lt, g - 0.3)); chip('no other value moved', RC, 830, 46, C.ink, C.yellow, pop(lt, g + 0.6));
    };
  });
  // 48 · remove head
  scene(48, { man: pt }, (w, st, cue) => {
    const a = w('head'), b = w('second'), c = w('o', 0); cue(b, 'whoosh', 0.6);
    const o1 = w('one');
    return (lt) => {
      const k = eio(clamp((lt - b + 0.3) / 0.7));
      chain(RC, 530, [5, 7, 4, 9], { gap: 300, s: 0.9, b: [{ red: k > 0.5 }, { hi: k > 0.5 }, {}, {}] });
      ptr(lerp(RC - 450, RC - 150, k), 465, 'head', C.shirt, 1);
      code(890, 625, ['head = head.next'], { w: 560, fs: 46, a: pop(lt, a) }); chip('O(1)', RC, 850, 54, C.leaf, C.white, pop(lt, o1 - 0.2));
    };
  });

  // --- reverse 1 2 3
  const RX = [880, 1220, 1560];
  /** list 1 2 3 where the first k links have been turned around */
  const rev = (y, k, o = {}) => {
    [1, 2, 3].forEach((v, i) => node(RX[i], y, v, { s: 1, hi: o.hi === i, nil: (i === 0 && k >= 1) || (i === 2 && k < 3) }));
    for (let i = 0; i < 2; i++) {
      if (i + 1 < k) link(RX[i + 1] - 60, y + 66, RX[i] + 60, y + 66, 1, C.leaf, -34);
      else if (i >= k) link(RX[i] + 68, y, RX[i + 1] - 108, y, 1);
    }
  };

  // 49 · the question
  scene(49, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('interview'), b = w('reverse'), c = w('arrow'), d = w('last'); cue(a, 'pop', 0.5); cue(c, 'whoosh', 0.6);
    return (lt) => {
      chip('CLASSIC INTERVIEW QUESTION', RC, 230, 44, C.red, C.white, pop(lt, a));
      bigText('REVERSE IT', RC, 390, 110, C.yellow, -0.02, pop(lt, b));
      chain(1220, 610, [1, 2, 3], { gap: 340 });
      
      link(RX[1] - 70, 682, RX[0] + 70, 682, fade(lt, c, 0.6), C.leaf, -60); link(RX[2] - 70, 682, RX[1] + 70, 682, fade(lt, c + 0.4, 0.6), C.leaf, -60);
      chip('last node becomes first', RC, 850, 42, C.ink, C.white, pop(lt, d - 0.3));
    };
  });
  // 50 · three pointers
  scene(50, { man: pt }, (w, st, cue) => {
    const a = w('previous'), b = w('current'), c = w('next'), d = w('start'), n = w('none'), h = w('head'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('previous', 800, 220, 46, C.pink, C.white, pop(lt, a)); chip('current', RC, 220, 46, C.red, C.white, pop(lt, b)); chip('next', 1540, 220, 46, C.shirt, C.white, pop(lt, c));
      rev(560, 0);
      chip('None', 640, 560, 40, C.ink, C.white, pop(lt, n)); ptr(640, 500, 'prev', C.pink, pop(lt, n));
      ptr(RX[0], 488, 'current', C.red, pop(lt, h));
      chip('start: prev = None, current = head', RC, 800, 44, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 51 · save next
  scene(51, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('save'), b = w('lose'); cue(a, 'pop', 0.6);
    return (lt) => {
      chip('STEP 1: save the next node', RC, 240, 46, C.ink, C.white, pop(lt, 0.15));
      rev(560, 0, { hi: 1 }); ptr(RX[0], 488, 'current', C.red, 1); ptr(RX[1], 488, 'next', C.shirt, pop(lt, a));
      chip('so we do not lose it', RC, 800, 46, C.ink, C.yellow, pop(lt, b - 0.5));
    };
  });
  // 52 · turn link, move
  scene(52, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('point'), b = w('move'); cue(a, 'zip', 0.6); cue(b, 'whoosh', 0.5);
    return (lt) => {
      chip(lt < b ? 'STEP 2: point current back to previous' : 'STEP 3: move both forward', RC, 240, 44, C.ink, C.white, pop(lt, 0.15));
      const k = eio(clamp((lt - b) / 0.8));
      rev(560, lt > a + 0.3 ? 1 : 0);
      link(RX[0] - 104, 560, 716, 560, fade(lt, a, 0.3), C.leaf); chip('None', 640, 560, 40, C.ink, C.white, 1);
      ptr(lerp(640, RX[0], k), lerp(500, 488, k), 'prev', C.pink, 1); ptr(lerp(RX[0], RX[1], k), 488, 'current', C.red, 1);
      code(720, 730, ['current.next = prev'], { w: 620, fs: 42, a: pop(lt, a) });
    };
  });
  // 53 · repeat
  scene(53, { man: pt }, (w, st, cue) => {
    const a = w('repeat'), b = w('new'); cue(a, 'pop', 0.5); cue(b, 'sparkle', 0.5);
    return (lt) => {
      chip('repeat until current is None', RC, 240, 46, C.ink, C.white, pop(lt, a));
      const k = 1 + Math.min(2, Math.floor(clamp((lt - a - 0.3) / 1.4) * 2.01));
      rev(560, k); ptr(k >= 3 ? 1750 : RX[k], 488, k >= 3 ? '' : 'current', C.red, 1);
      if (k >= 3) chip('None', 1750, 560, 40, C.ink, C.white, 1);
      ptr(RX[Math.min(2, k - 1)], 650, lt > b ? 'new head' : 'prev', lt > b ? C.shirt : C.pink, 1, true);
    };
  });
  // 54 · trace
  scene(54, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('nothing'), b = w('two', 1), c = w('finally'); [a, b, c].forEach((x) => cue(x, 'zip', 0.5));
    return (lt) => {
      const k = lt > c ? 3 : lt > b ? 2 : lt > a ? 1 : 0;
      chip('try it on 1, 2, 3', RC, 220, 46, C.ink, C.yellow, pop(lt, 0.2));
      rev(450, k, { hi: k - 1 });
      chip('1 → None', 800, 680, 42, C.shirt, C.white, pop(lt, a)); chip('2 → 1', RC, 680, 42, C.shirt, C.white, pop(lt, b)); chip('3 → 2', 1540, 680, 42, C.shirt, C.white, pop(lt, c));
      chip('new list: 3, 2, 1', RC, 820, 50, C.leaf, C.white, pop(lt, c + 0.9));
    };
  });
  // 55 · cost
  scene(55, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('once'), b = w('o', 1), c = w('extra'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('each node is visited once', RC, 250, 48, C.ink, C.white, pop(lt, a - 0.3));
      Q.table(RC - 450, 390, [['Time', 'O(n)', C.red], ['Extra space', 'O(1)', C.leaf]], [pop(lt, b), pop(lt, c)], { w: 900, rh: 140 });
    };
  });

  // 56 · singly
  scene(56, { man: pt }, (w, st, cue) => {
    const a = w('next'), b = w('singly'); cue(b, 'pop', 0.6);
    return (lt) => {
      chain(RC, 520, [7, 3, 9], { gap: 340 });
      chip('each node knows only the next one', RC, 280, 44, C.ink, C.white, pop(lt, a - 0.5));
      chip('SINGLY LINKED LIST', RC, 760, 56, C.ink, C.yellow, pop(lt, b));
    };
  });
  /** doubly linked row */
  const dbl = (y, lt, a, hi = -1) => {
    [7, 3, 9].forEach((v, i) => node(slotX(i, 3, 380, RC), y, v, { s: 1.05, hi: i === hi }));
    for (let i = 0; i < 2; i++) { const x0 = slotX(i, 3, 380, RC), x1 = x0 + 380; link(x0 + 112, y - 24, x1 - 118, y - 24, 1); link(x1 - 110, y + 24, x0 + 120, y + 24, fade(lt, a + i * 0.2, 0.4), C.shirt); }
  };
  // 57 · doubly
  scene(57, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('back'), b = w('forwards'), c = w('backwards'), d = w('doubly'); cue(a, 'zip', 0.6); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('DOUBLY LINKED LIST', RC, 240, 52, C.ink, C.yellow, pop(lt, d));
      dbl(520, lt, a);
      chip('forwards →', 960, 760, 46, C.red, C.white, pop(lt, b)); chip('← backwards', 1400, 760, 46, C.shirt, C.white, pop(lt, c));
    };
  });
  // 58 · browser buttons
  scene(58, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('back'), b = w('forward'), c = w('either'); cue(a, 'tock'); cue(b, 'tock');
    return (lt) => {
      rr(690, 260, 960, 500, 34); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
      rr(690, 260, 960, 110, [34, 34, 0, 0]); ctx.fillStyle = '#D9D2C3'; ctx.fill(); ctx.stroke();
      [['←', 770, a], ['→', 870, b]].forEach(([g, x, at]) => { circle(x, 315, 40, lt > at && lt < at + 1.0 ? C.yellow : C.white); ctx.lineWidth = 6; ctx.stroke(); txt(g, x, 318, 48, C.ink, {}); });
      rr(950, 285, 660, 60, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
      const page = lt > b ? 3 : lt > a ? 1 : 2; txt('page ' + page, RC, 540, 110, C.shirt, {});
      txt('back', 770, 420, 32, C.ink, {}); txt('forward', 890, 420, 32, C.ink, {});
      chip('move either way', RC, 840, 44, C.ink, C.yellow, pop(lt, c - 0.3));
    };
  });
  // 59 · cost of doubly
  scene(59, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('store'), b = w('update'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('THE COST', RC, 250, 50, C.red, C.white, pop(lt, 0.2));
      dbl(500, lt, -1);
      chip('one more link to store', 880, 750, 42, C.ink, C.white, pop(lt, a - 0.4)); chip('more links to update', 1480, 750, 42, C.ink, C.yellow, pop(lt, b - 0.4));
    };
  });
  // 60 · circular
  scene(60, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('circular'), b = w('first'), c = w('playlist'); cue(b, 'whoosh', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('CIRCULAR LINKED LIST', RC, 230, 48, C.ink, C.yellow, pop(lt, a));
      chain(RC, 480, [7, 3, 9], { gap: 360, nil: false, b: [{ hi: lt > c && Math.floor((lt - c) / 0.4) % 3 === 0 }, { hi: lt > c && Math.floor((lt - c) / 0.4) % 3 === 1 }, { hi: lt > c && Math.floor((lt - c) / 0.4) % 3 === 2 }] });
      const x2 = RC + 428, x0 = RC - 360, p = clamp((lt - b) / 0.9);
      if (p > 0) { const pts = [[x2, 480], [x2, 660], [x0, 660], [x0, 550]]; const L = [180, x2 - x0, 110]; let left = p * (L[0] + L[1] + L[2]); const out = [pts[0]]; for (let i = 0; i < 3 && left > 0; i++) { const f = Math.min(1, left / L[i]); out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); left -= L[i]; } line(out, C.red, 10); if (p >= 1) link(x0, 600, x0, 548, 1); }
      chip('like a playlist on repeat', RC, 820, 46, C.shirt, C.white, pop(lt, c));
    };
  });

  // --- fast and slow
  const FX = [650, 910, 1170, 1430, 1690], FV = [1, 2, 3, 4, 5];
  const five2 = (y) => chain(RC, y, FV, { gap: 260, s: 0.85 });
  // 61 · two pointers
  scene(61, { man: pt }, (w, st, cue) => {
    const a = w('two'), b = w('slow'), c = w('fast'); cue(b, 'tock'); cue(c, 'tock');
    return (lt) => {
      chip('FAST AND SLOW POINTERS', RC, 230, 48, C.ink, C.yellow, pop(lt, a));
      five2(520);
      ptr(lerp(FX[0], FX[1], eio(clamp((lt - b - 0.3) / 0.6))), 458, 'slow', C.shirt, pop(lt, a));
      ptr(lerp(FX[0], FX[2], eio(clamp((lt - c - 0.3) / 0.6))), 582, 'fast', C.red, pop(lt, a), true);
      chip('slow: 1 step', 920, 820, 44, C.shirt, C.white, pop(lt, b)); chip('fast: 2 steps', 1420, 820, 44, C.red, C.white, pop(lt, c));
    };
  });
  // 62 · middle
  scene(62, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('reaches'), b = w('middle'); cue(a, 'whoosh', 0.5); cue(b, 'sparkle', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - 0.2) / Math.max(0.8, a)));
      chain(RC, 500, FV, { gap: 260, s: 0.85, b: [{}, {}, { hi: lt > b }, {}, {}] });
      ptr(lerp(FX[1], FX[2], k), 438, 'slow', C.shirt, 1); ptr(lerp(FX[2], FX[4], k), 562, 'fast', C.red, 1, true);
      chip('slow is in the MIDDLE', RC, 260, 50, C.ink, C.yellow, pop(lt, b));
    };
  });
  /** list with a loop back from node 5 to node 3 */
  const LP = [[660, 480], [890, 480], [1140, 480], [1420, 330], [1700, 480], [1420, 660]];
  const loopList = (slow = -1, fast = -1) => {
    LP.forEach((p, i) => node(p[0], p[1], i + 1, { s: 0.75, hi: i === slow && i !== fast, red: i === fast }));
    [[0, 1], [1, 2]].forEach(([i, j]) => link(LP[i][0] + 52, LP[i][1], LP[j][0] - 82, LP[j][1], 1));
    link(LP[2][0] + 52, 470, LP[3][0] - 84, LP[3][1], 1, C.red, 30); link(LP[3][0] + 52, 330, LP[4][0] - 30, 428, 1, C.red, 30);
    link(LP[4][0] + 52, 480, LP[5][0] + 84, 660, 1, C.red, -40); link(LP[5][0] - 82, 660, LP[2][0] + 20, 532, 1, C.red, -20);
    if (slow >= 0) chip('slow', LP[slow][0] - (slow === fast ? 70 : 0), LP[slow][1] - 92, 34, C.shirt, C.white, 1);
    if (fast >= 0) chip('fast', LP[fast][0] + (slow === fast ? 70 : 0), LP[fast][1] - 92, 34, C.red, C.white, 1);
  };
  const ring = [2, 3, 4, 5];
  // 63 · cycle
  scene(63, { man: man({ brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('cycle'), b = w('back'), c = w('never'); cue(a, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      chip('A CYCLE (a loop)', RC, 200, 48, C.red, C.white, pop(lt, a));
      loopList(lt > c ? ring[Math.floor((lt - c) / 0.35) % 4] : -1);
      chip('6 links back to 3', 900, 720, 42, C.ink, C.white, pop(lt, b)); chip('the list never ends', RC, 840, 44, C.ink, C.yellow, pop(lt, c - 0.2));
    };
  });
  // 64 · runners meet
  scene(64, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('runners'), b = w('gaining'), c = w('meets'); cue(c, 'sparkle', 0.6);
    return (lt) => {
      // slow: 1 node per step, fast: 2 nodes per step, both from node 1; they meet at node 5 on step 4
      const path = [0, 1, 2, 3, 4, 5], nxt = (i) => (i === 5 ? 2 : i + 1);
      const step = Math.max(0, Math.min(4, Math.floor((lt - a) / Math.max(0.3, (c - a) / 4))));
      let s = 0, f = 0; for (let k = 0; k < step; k++) { s = nxt(s); f = nxt(nxt(f)); }
      loopList(s, f);
      chip('like two runners on a circular track', RC, 200, 42, C.ink, C.white, pop(lt, a));
      chip('they MEET → there is a loop', RC, 840, 46, C.leaf, C.white, pop(lt, c));
    };
  });
  // 65 · no loop
  scene(65, { man: pt }, (w, st, cue) => {
    const a = w('end'), b = w('o', 1), c = w('space'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - 0.2) / Math.max(0.8, a)));
      five2(420); ptr(lerp(FX[0], FX[4], k), 358, 'fast', C.red, 1); ptr(lerp(FX[0], FX[2], k), 482, 'slow', C.shirt, 1, true);
      chip('no loop: fast reaches the end', RC, 210, 44, C.ink, C.white, pop(lt, a - 0.5));
      Q.table(RC - 450, 660, [['Time', 'O(n)', C.red], ['Extra space', 'O(1)', C.leaf]], [pop(lt, b), pop(lt, c - 0.5)], { w: 900, rh: 100 });
    };
  });
}

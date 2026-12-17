// Chapter 5 scenes, lines 35-68: balanced brackets, queues, enqueue/dequeue, Python deque, circular and priority queues, mistakes.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, code, tick, cross, slotX, card, link, ptr, stack, person, ring } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const fall = (lt, a, h = 240) => -(1 - eo(clamp((lt - a) / 0.45))) * h;
  const COL = [C.shirt, C.red, C.leaf, C.pink];
  const NAMES = ['Ana', 'Ben', 'Cara', 'Dev'];
  /** bracket tiles; hi = index lit, st = per-index 'ok' | 'bad' */
  const tiles = (chs, y, hi = -1, st = {}, shown = chs.map(() => 1)) => chs.forEach((ch, i) => {
    const s = shown[i]; if (!(s > 0)) return; const x = slotX(i, chs.length, 150, RC);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-60, -65, 120, 130, 22); ctx.fillStyle = st[i] === 'ok' ? C.leaf : st[i] === 'bad' ? C.red : i === hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    txt(ch, 0, 0, 84, st[i] ? C.white : C.ink, { w: 800 }); ctx.restore();
  });
  const people = (list, y, hi = -1) => list.forEach((p) => person(p.x, y + (p.dy || 0), p.n, p.c, p.sc ?? 1, { a: p.a }));

  // 35 · interview problem
  scene(35, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('problem'), b = w('closed'), c = w('editors'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('CLASSIC INTERVIEW PROBLEM', RC, 240, 50, C.ink, C.yellow, pop(lt, a));
      tiles(['(', '[', '{', '}', ']', ')'], 500, -1, {}, [0, 1, 2, 3, 4, 5].map((i) => pop(lt, a + 0.4 + i * 0.12)));
      chip('every bracket closed in the right order?', RC, 700, 44, C.shirt, C.white, pop(lt, b)); chip('code editors check this', RC, 840, 40, C.ink, C.white, pop(lt, c - 0.2));
    };
  });
  // 36 · push openings
  scene(36, { man: pt }, (w, st, cue) => {
    const a = w('left'), b = w('opening'), c = w('push'); cue(c, 'thud', 0.5);
    return (lt) => {
      tiles(['(', '[', ']', ')'], 280, lt > b ? 0 : -1);
      link(940, 420, 1400, 420, fade(lt, a));
      stack(900, 830, [{ v: '(', sc: lt > c ? 1 : 0, dy: fall(lt, c), hi: true }], { cap: 3 });
      chip('opening bracket → PUSH', 1490, 650, 48, C.leaf, C.white, pop(lt, b));
    };
  });
  // 37 · pop on closing
  scene(37, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('closing'), b = w('pop'), c = w('round'), d = w('square'), e = w('curly'); cue(b, 'slide', 0.5); [c, d, e].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      chip('closing bracket → POP and compare', RC, 230, 46, C.red, C.white, pop(lt, a));
      [['(', ')', 'round', c], ['[', ']', 'square', d], ['{', '}', 'curly', e]].forEach(([o, cl, name, t], i) => {
        const x = slotX(i, 3, 420, RC), s = pop(lt, t - 0.2); chip(o + '   ' + cl, x, 500, 80, C.white, C.ink, s); chip(name, x, 660, 44, C.shirt, C.white, s); tick(x, 790, 1.2, pop(lt, t + 0.2));
      });
    };
  });
  // 38 · example push two
  scene(38, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('round'), b = w('square'), p1 = w('push'), p2 = w('square', 2); cue(p1, 'thud', 0.4); cue(p2, 'thud', 0.4);
    return (lt) => {
      tiles(['(', '[', ']', ')'], 280, lt > p2 ? 1 : lt > p1 ? 0 : -1);
      stack(900, 830, [{ v: '(', sc: lt > p1 ? 1 : 0, dy: fall(lt, p1) }, { v: '[', sc: lt > p2 ? 1 : 0, dy: fall(lt, p2) }], { cap: 3 });
      chip('push (', 1480, 560, 52, C.leaf, C.white, pop(lt, p1)); chip('push [', 1480, 710, 52, C.leaf, C.white, pop(lt, p2));
    };
  });
  // 39 · matches
  scene(39, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('matches'), p = w('pop'), r = w('round'); cue(p, 'slide', 0.5); cue(r, 'sparkle', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - p) / 0.6)), j = eio(clamp((lt - r - 0.3) / 0.6));
      const s2 = lt > p + 0.3 ? { 1: 'ok', 2: 'ok' } : {}, s4 = lt > r + 0.5 ? { 0: 'ok', 3: 'ok' } : {};
      tiles(['(', '[', ']', ')'], 280, lt > r ? 3 : 2, { ...s2, ...s4 });
      stack(900, 830, [{ v: '(', dx: j * 360, a: 1 - j }, { v: '[', hi: lt > a, dx: k * 360, a: 1 - k }], { cap: 3 });
      chip('[ matches ]', 1500, 560, 52, C.leaf, C.white, pop(lt, a)); chip('( matches )', 1500, 710, 52, C.leaf, C.white, pop(lt, r));
    };
  });
  // 40 · not balanced
  scene(40, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('round'), b = w('square'), c = w('round', 1), t = w('top'), d = w('match'), e = w('balanced'); cue(d, 'thud', 0.6);
    return (lt) => {
      tiles(['(', '[', ')'], 290, lt > c ? 2 : lt > b ? 1 : 0, lt > d ? { 2: 'bad' } : {}, [pop(lt, a), pop(lt, b), pop(lt, c)]);
      stack(900, 830, [{ v: '(', sc: pop(lt, a + 0.2) }, { v: '[', sc: pop(lt, b + 0.2), red: lt > d }], { cap: 3 });
      chip('top is [  but we read )', 1480, 560, 46, C.ink, C.white, pop(lt, t)); cross(1480, 690, 1.6, pop(lt, d)); chip('NOT balanced', 1480, 820, 52, C.red, C.white, pop(lt, e - 0.3));
    };
  });
  // 41 · balanced, O(n)
  scene(41, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('empty'), b = w('balanced'), c = w('o'), d = w('left'); cue(b, 'sparkle', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      tiles(['(', '[', ']', ')'], 280, -1, { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' });
      stack(820, 780, [], { cap: 3 }); chip('empty', 820, 640, 40, C.ink, C.white, pop(lt, a));
      chip('BALANCED', 1420, 490, 66, C.leaf, C.white, pop(lt, b)); chip('one pass: O(n)', 1420, 650, 50, C.ink, C.yellow, pop(lt, c - 0.2));
      chip('something left over = never closed', RC + 80, 850, 40, C.red, C.white, pop(lt, d - 0.3));
    };
  });
  // 42 · queue
  scene(42, { man: pt }, (w, st, cue) => {
    const a = w('second'), b = w('adds'), c = w('removes'), d = w('both'); cue(a, 'pop', 0.6);
    return (lt) => {
      chip('QUEUE', RC, 240, 80, C.ink, C.yellow, pop(lt, a));
      [0, 1, 2].forEach((i) => K.box(slotX(i, 3, 180, RC), 520, { val: ['A', 'B', 'C'][i], sc: pop(lt, a + 0.3 + i * 0.15) }));
      K.arrow(1680, 520, 150, Math.PI, fade(lt, b)); K.arrow(810, 520, 150, Math.PI, fade(lt, c));
      chip('add', 1610, 650, 48, C.leaf, C.white, pop(lt, b)); chip('remove', 730, 650, 48, C.red, C.white, pop(lt, c));
      chip('both ends are busy', RC, 830, 46, C.shirt, C.white, pop(lt, d - 0.2));
    };
  });
  // 43 · front and rear
  scene(43, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('back'), b = w('rear'), c = w('front'); [a, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      [0, 1, 2, 3].forEach((i) => person(slotX(i, 4, 220, RC), 540, '', COL[i], 1.1));
      ptr(slotX(3, 4, 220, RC), 380, lt > b ? 'back / rear' : 'back', C.shirt, pop(lt, a)); ptr(slotX(0, 4, 220, RC), 380, 'front', C.red, pop(lt, c));
      chip('remove here', 840, 780, 42, C.red, C.white, pop(lt, c)); chip('add here', 1500, 780, 42, C.shirt, C.white, pop(lt, a));
    };
  });
  // 44 · FIFO
  scene(44, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('first'), b = w('first', 1), c = w('fifo'); cue(c, 'sparkle', 0.6);
    return (lt) => {
      chip('FIRST IN', 900, 320, 60, C.shirt, C.white, pop(lt, a)); chip('FIRST OUT', 1440, 320, 60, C.red, C.white, pop(lt, b));
      bigText('FIFO', RC, 580, 260, C.yellow, -0.02, pop(lt, c)); chip('the queue rule', RC, 820, 44, C.ink, C.white, pop(lt, c + 0.3));
    };
  });
  // 45 · no cutting
  scene(45, { man: man({ brow: 0.5, look: 1 }) }, (w, st, cue) => {
    const a = w('cut'), b = w('longest'), c = w('next'); cue(a, 'thud', 0.5);
    return (lt) => {
      [0, 1, 2].forEach((i) => person(800 + i * 210, 560, '', lt > b && i === 0 ? C.yellow : COL[i], 1.05));
      const k = eio(clamp((lt - 0.2) / Math.max(0.6, a - 0.2))), back = eio(clamp((lt - a - 0.5) / 0.6));
      person(lerp(1780, 1540, k) + back * 100, 360 + k * 0 , '', C.pink, 0.9);
      cross(1540, 230, 1.4, pop(lt, a)); chip('no cutting in', 1600, 540, 46, C.red, C.white, pop(lt, a));
      chip('waited longest → goes next', 1010, 800, 46, C.ink, C.yellow, pop(lt, b)); K.arrow(800, 360, 120, Math.PI / 2, fade(lt, c));
    };
  });
  // 46 · enqueue
  scene(46, { man: pt }, (w, st, cue) => {
    const e = w('enqueue'), A = w('ana'), B = w('ben'), Cc = w('cara'); [A, B, Cc].forEach((x) => cue(x, 'pop', 0.6));
    return (lt) => {
      chip('ENQUEUE = add at the back', RC, 220, 50, C.leaf, C.white, pop(lt, e - 0.3));
      [A, B, Cc].forEach((t, i) => { if (lt > t) person(lerp(1760, 850 + i * 230, eio(clamp((lt - t) / 0.55))), 540, NAMES[i], COL[i], 1.15); });
      chip('front', 850, 750, 44, C.red, C.white, pop(lt, A + 0.4));
      code(1320, 800, ['enqueue(name)'], { w: 500, fs: 40, a: pop(lt, e) });
    };
  });
  // 47 · dequeue Ana
  scene(47, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('removing'), b = w('dequeue', 1), c = w('ana'), d = w('first', 1); cue(c, 'slide', 0.6);
    return (lt) => {
      chip('DEQUEUE = remove from the front', RC, 220, 48, C.red, C.white, pop(lt, a));
      const k = eio(clamp((lt - c) / 0.8));
      person(850 - k * 210, 540 - k * 60, 'Ana', COL[0], 1.15, { a: 1 - 0.55 * k }); [1, 2].forEach((i) => person(850 + i * 230, 540, NAMES[i], COL[i], 1.15));
      chip('arrived first, leaves first', RC, 800, 48, C.ink, C.yellow, pop(lt, d - 0.3));
    };
  });
  // 48 · Ben at front
  scene(48, { man: man() }, (w, st, cue) => {
    const a = w('ben'), b = w('nothing'); cue(a, 'pop', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - 0.15) / 0.7));
      [1, 2].forEach((i) => person(850 + (i - k) * 230, 540, NAMES[i], COL[i], 1.15));
      ptr(850, 390, 'front', C.red, pop(lt, a)); chip('same order as before', RC, 800, 46, C.ink, C.white, pop(lt, b));
    };
  });
  // 49 · Dev joins
  scene(49, { man: pt }, (w, st, cue) => {
    const a = w('dev'), b = w('back'), c = w('cara'); cue(a, 'pop', 0.6);
    return (lt) => {
      [1, 2].forEach((i) => person(620 + i * 230, 540, NAMES[i], COL[i], 1.15));
      if (lt > a) person(lerp(1760, 1310, eio(clamp((lt - a) / 0.8))), 540, 'Dev', COL[3], 1.15);
      chip('front', 850, 750, 44, C.red, C.white, 1); chip('back', 1310, 750, 44, C.shirt, C.white, pop(lt, b)); chip('behind Cara', 1080, 320, 44, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 50 · Ben leaves
  scene(50, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('ben'), b = w('cara'), c = w('dev'), d = w('order'); cue(a, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - a) / 0.8)), j = eio(clamp((lt - b) / 0.7));
      person(850 - k * 230, 540 - k * 80, 'Ben', COL[1], 1.15, { a: 1 - 0.7 * k });
      person(1080 - j * 230, 540, 'Cara', COL[2], 1.15); person(1310 - j * 230, 540, 'Dev', COL[3], 1.15);
      chip('front', 850, 750, 44, C.red, C.white, pop(lt, b)); chip('Dev follows', 1140, 750, 44, C.shirt, C.white, pop(lt, c));
      chip('the order never gets mixed up', RC, 850, 44, C.ink, C.yellow, pop(lt, d - 0.4));
    };
  });
  // 51 · O(1)
  scene(51, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('design'), b = w('enqueue'), c = w('dequeue'), d = w('one'); cue(d, 'pop', 0.6);
    return (lt) => {
      chip('with a good design', RC, 260, 48, C.ink, C.white, pop(lt, a));
      Q.table(RC - 500, 390, [['enqueue', 'O(1)', C.leaf], ['dequeue', 'O(1)', C.leaf]], [pop(lt, b), pop(lt, c)], { w: 1000, rh: 140 });
      chip('one quick step each', RC, 790, 46, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 52 · list as queue
  scene(52, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('normal'), b = w('append'), c = w('zero'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('a list used as a queue?', RC, 220, 48, C.ink, C.white, pop(lt, a));
      code(700, 340, ['queue = []', 'queue.append("Ana")    # add', 'queue.pop(0)           # remove index 0'], { w: 1120, fs: 42, hl: lt > c ? 2 : lt > b ? 1 : -1, a: pop(lt, 0.3) });
      [0, 1, 2, 3].forEach((i) => K.box(900 + i * 180, 750, { val: NAMES[i][0], s: 0.85, idx: i, idxA: 1, sc: pop(lt, a + i * 0.1) || 0.001 }));
    };
  });
  // 53 · shifting O(n)
  scene(53, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('removing'), b = w('shift'), c = w('o'); cue(a, 'slide', 0.5); cue(b, 'whoosh', 0.5); cue(c, 'thud', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - a) / 0.6)), j = eio(clamp((lt - b) / 0.8));
      if (k < 1) K.box(760, 540 - k * 180, { val: 'A', red: true });
      ['B', 'C', 'D', 'E'].forEach((v, i) => K.box(760 + (i + 1) * 190 - j * 190, 540, { val: v, hi: lt > b && lt < b + 1.4 }));
      [0, 1, 2, 3].forEach((i) => link(970 + i * 190, 410, 850 + i * 190, 410, fade(lt, b), C.red, 25, 8));
      chip('every other item shifts one place', RC, 230, 44, C.ink, C.white, pop(lt, a)); chip('O(n)', RC, 800, 72, C.red, C.white, pop(lt, c));
    };
  });
  // 54 · deque
  scene(54, { man: pt }, (w, st, cue) => {
    const a = w('deque'), b = w('collections'), c = w('deck'), d = w('both'); cue(a, 'sparkle', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      bigText('deque', RC, 320, 170, C.yellow, -0.02, pop(lt, a));
      code(720, 480, ['from collections import deque'], { w: 900, fs: 44, a: pop(lt, b) });
      chip('say it like "deck"', RC, 720, 50, C.ink, C.white, pop(lt, c - 0.3));
      chip('fast at both ends', RC, 850, 46, C.leaf, C.white, pop(lt, d - 0.3));
    };
  });
  // 55 · append / popleft
  scene(55, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('append'), b = w('popleft'); cue(a, 'pop', 0.5); cue(b, 'slide', 0.5);
    return (lt) => {
      code(690, 200, ['from collections import deque', 'queue = deque()', 'queue.append("Ana")   # enqueue', 'queue.append("Ben")', 'queue.popleft()       # dequeue'], { w: 960, fs: 42, hl: lt > b ? 4 : lt > a ? 2 : -1 });
      const k = eio(clamp((lt - b - 0.2) / 0.7));
      person(1000 - k * 250, 725, 'Ana', COL[0], lt > a ? 0.9 : 0.001, { a: 1 - 0.6 * k }); person(1200 - k * 200, 725, 'Ben', COL[1], 0.9 * pop(lt, a + 0.6));
      chip('add at the back', 1570, 700, 42, C.shirt, C.white, pop(lt, a));
    };
  });
  // 56 · both O(1)
  scene(56, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('o'), b = w('long'); cue(a, 'pop', 0.6);
    return (lt) => {
      Q.table(RC - 500, 280, [['append', 'O(1)', C.leaf], ['popleft', 'O(1)', C.leaf]], [pop(lt, 0.2), pop(lt, a - 0.2)], { w: 1000, rh: 140 });
      for (let i = 0; i < 9; i++) person(720 + i * 115, 720, '', COL[i % 4], 0.6 * pop(lt, b + i * 0.06));
      chip('long line? each step stays quick', RC, 850, 42, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 57 · fixed array queue
  scene(57, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('fixed'), b = w('dequeue'), c = w('empty'); cue(b, 'slide', 0.5); cue(c, 'thud', 0.4);
    return (lt) => {
      chip('a queue in a fixed-size array', RC, 250, 46, C.cyan, C.navy, pop(lt, a));
      const gone = lt > b ? (lt > b + 0.8 ? 2 : 1) : 0;
      ['A', 'B', 'C', 'D', 'E'].forEach((v, i) => K.box(slotX(i, 5, 200, RC), 520, { val: i < gone ? '' : v, mode: 'mem' }));
      [0, 1].forEach((i) => { if (i < gone) chip('empty', slotX(i, 5, 200, RC), 660, 36, C.red, C.white, pop(lt, c)); });
      chip('each dequeue leaves a gap at the front', RC, 830, 44, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 58 · front marker
  scene(58, { bg: 'navy', man: pt }, (w, st, cue) => {
    const a = w('front'), b = w('second'), c = w('rear'); cue(a, 'tock'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('no shifting: just move a marker', RC, 230, 46, C.cyan, C.navy, pop(lt, 0.3));
      ['', '', 'C', 'D', ''].forEach((v, i) => K.box(slotX(i, 5, 200, RC), 540, { val: v, mode: 'mem' }));
      const k = eio(clamp((lt - a) / 0.9)); ptr(lerp(slotX(0, 5, 200, RC), slotX(2, 5, 200, RC), k), 455, 'front', C.red, 1);
      ptr(slotX(3, 5, 200, RC), 630, 'rear', C.shirt, pop(lt, b), true);
      chip('next item goes after the rear', RC, 850, 40, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 59 · wraps around
  scene(59, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('passes'), b = w('wraps'), c = w('circular'); cue(b, 'whoosh', 0.6); cue(c, 'pop', 0.6);
    return (lt) => {
      ['', '', 'C', 'D', 'E'].forEach((v, i) => K.box(slotX(i, 5, 200, RC), 500, { val: v, mode: 'mem', hi: i === 0 && lt > b + 0.6 }));
      const k = eio(clamp((lt - b) / 0.9)); ptr(lerp(slotX(4, 5, 200, RC), slotX(0, 5, 200, RC), k), 415, 'rear', C.shirt, pop(lt, a));
      link(slotX(4, 5, 200, RC), 600, slotX(0, 5, 200, RC), 600, fade(lt, b, 0.8), C.yellow, -90);
      chip('CIRCULAR QUEUE', RC, 850, 56, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 60 · five boxes example
  scene(60, { man: pt }, (w, st, cue) => {
    const a = w('five'), b = w('last'), c = w('zero'), d = w('free'); cue(c, 'thud', 0.4);
    return (lt) => {
      chip('5 boxes: indexes 0 to 4', RC, 230, 46, C.ink, C.white, pop(lt, a));
      [0, 1, 2, 3, 4].forEach((i) => K.box(slotX(i, 5, 200, RC), 500, { val: i === 0 ? (lt > c + 0.2 ? 'F' : '') : i === 1 ? '' : 'CDE'[i - 2], idx: i, idxA: 1, hi: (i === 4 && lt > b && lt < c) || (i === 0 && lt > c) }));
      code(850, 700, ['rear = (rear + 1) % 5'], { w: 640, fs: 42, a: pop(lt, c - 0.6) });
      chip('only if that box is free', RC, 865, 36, C.shirt, C.white, pop(lt, d - 0.3));
    };
  });
  // 61 · ring
  scene(61, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('ring'), b = w('merry'), c = w('used'); cue(a, 'whoosh', 0.5); cue(c, 'sparkle', 0.5);
    return (lt) => {
      const vals = [lt > c ? 'F' : null, lt > c + 0.5 ? 'G' : null, 'C', 'D', 'E', null, null, null];
      ring(950, 520, 290, vals, { sc: (i) => pop(lt, 0.2 + i * 0.08) });
      chip('a ring', 1650, 340, 56, C.ink, C.yellow, pop(lt, a)); chip('like a merry-go-round', 1610, 520, 40, C.shirt, C.white, pop(lt, b)); chip('boxes get reused', 1630, 700, 42, C.leaf, C.white, pop(lt, c - 0.2));
    };
  });
  // 62 · double-ended queue
  scene(62, { man: pt }, (w, st, cue) => {
    const a = w('double'), b = w('add'), c = w('front'), d = w('back'); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('DOUBLE-ENDED QUEUE (deque)', RC, 240, 50, C.ink, C.yellow, pop(lt, a));
      [3, 7, 9].forEach((v, i) => K.box(slotX(i, 3, 180, RC), 540, { val: v }));
      const s = fade(lt, b); link(720, 505, 900, 505, s, C.leaf); link(900, 575, 720, 575, s); link(1620, 505, 1440, 505, s, C.leaf); link(1440, 575, 1620, 575, s); chip('add', 760, 440, 36, C.leaf, C.white, pop(lt, b)); chip('remove', 760, 645, 36, C.red, C.white, pop(lt, b)); chip('add', 1580, 440, 36, C.leaf, C.white, pop(lt, b)); chip('remove', 1580, 645, 36, C.red, C.white, pop(lt, b));
      chip('front', 760, 760, 50, C.red, C.white, pop(lt, c)); chip('back', 1580, 760, 50, C.shirt, C.white, pop(lt, d));
    };
  });
  // 63 · priority queue
  scene(63, { man: man({ brow: 0.5, look: 1 }) }, (w, st, cue) => {
    const a = w('priority'), b = w('important'), c = w('urgent'), d = w('emergency'); cue(c, 'alarm', 0.25);
    return (lt) => {
      chip('PRIORITY QUEUE', RC, 230, 56, C.ink, C.yellow, pop(lt, a));
      const k = eio(clamp((lt - c) / 0.9));
      person(900 + k * 230, 560, 'cold', COL[0], 1.1); person(1130 + k * 230, 560, 'cut', COL[2], 1.1);
      person(lerp(1360, 900, k), 560 - Math.sin(k * Math.PI) * 190, 'urgent', C.red, 1.1);
      chip('front', 900, 710, 34, C.ink, C.white, pop(lt, c + 0.9));
      chip('most important leaves first', RC, 780, 46, C.shirt, C.white, pop(lt, b)); chip('like an emergency room', RC, 865, 36, C.red, C.white, pop(lt, d - 0.3));
    };
  });
  // 64 · mistakes
  scene(64, { man: man({ brow: 0.7 }) }, (w, st, cue) => {
    const a = w('mistakes'); cue(a, 'boing', 0.5);
    return (lt) => { K.warning(RC, 420, 1.3 * pop(lt, 0.2)); chip('3 COMMON MISTAKES', RC, 720, 60, C.red, C.white, pop(lt, a)); };
  });
  // 65 · empty
  scene(65, { man: man({ brow: 0.7, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('popping'), b = w('check'), c = w('false'); cue(a, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 1: removing from an empty one', RC, 220, 44, C.red, C.white, pop(lt, a));
      code(640, 330, ['queue = deque()', 'queue.popleft()   # IndexError'], { w: 960, fs: 44, hl: 1 }); cross(1700, 440, 1.4, pop(lt, a + 0.6));
      code(640, 610, ['if queue:            # empty = False', '    queue.popleft()'], { w: 1040, fs: 44, a: pop(lt, b), hl: lt > c ? 0 : -1 }); tick(1780, 720, 1.5, pop(lt, c));
    };
  });
  // 66 · list as busy queue
  scene(66, { man: pt }, (w, st, cue) => {
    const a = w('list'), b = w('front'), c = w('deque'); cue(b, 'thud', 0.4); cue(c, 'sparkle', 0.5);
    return (lt) => {
      chip('MISTAKE 2: a list as a busy queue', RC, 230, 46, C.red, C.white, pop(lt, a - 0.4));
      code(700, 360, ['queue.pop(0)'], { w: 560, fs: 48, a: pop(lt, a) }); chip('slow: O(n)', 1550, 420, 48, C.red, C.white, pop(lt, b));
      code(700, 640, ['queue.popleft()'], { w: 560, fs: 48, a: pop(lt, c - 0.3) }); chip('deque: O(1)', 1550, 700, 48, C.leaf, C.white, pop(lt, c));
    };
  });
  // 67 · mixing ends
  scene(67, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('mixing'), b = w('stack'), c = w('same'), d = w('queue'), e = w('opposite'); cue(c, 'pop', 0.5); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('MISTAKE 3: mixing up the ends', RC, 220, 46, C.red, C.white, pop(lt, a));
      stack(850, 750, [1, 2, 3].map((v) => ({ v })), { cap: 3 }); link(740, 320, 820, 440, fade(lt, b), C.leaf, 20); link(890, 440, 970, 320, fade(lt, b), C.red, 20);
      [1, 2, 3].forEach((v, i) => K.box(1310 + i * 150, 560, { val: v, s: 0.85 }));
      link(1760, 390, 1640, 480, fade(lt, d), C.leaf, 30); link(1300, 480, 1190, 390, fade(lt, d), C.red, 30);
      chip('stack: same end', 850, 840, 44, C.shirt, C.white, pop(lt, c)); chip('queue: opposite ends', 1460, 840, 44, C.leaf, C.white, pop(lt, e));
    };
  });
  // 68 · draw it
  scene(68, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('draw'), b = w('top'), c = w('front'), d = w('code'); cue(a, 'slide', 0.5);
    return (lt) => {
      chip('GOOD HABIT', RC, 220, 50, C.leaf, C.white, pop(lt, 0.2));
      const s = pop(lt, a - 0.2); if (s > 0) { ctx.save(); ctx.translate(RC, 540); ctx.scale(s, s); rr(-560, -230, 1120, 440, 26); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      stack(820, 720, [1, 2, 3].map((v, i) => ({ v, sc: pop(lt, a + 0.3 + i * 0.2) })), { cap: 3, s: 0.85 });
      [1, 2, 3].forEach((v, i) => K.box(1310 + i * 150, 580, { val: v, s: 0.8, sc: pop(lt, a + 0.9 + i * 0.2) || 0.001 }));
      chip('top', 1070, 500, 36, C.red, C.white, pop(lt, b)); chip('front', 1310, 470, 36, C.red, C.white, pop(lt, c)); chip('back', 1610, 470, 36, C.shirt, C.white, pop(lt, c + 0.3));
      chip('draw first, then code', RC, 850, 44, C.ink, C.yellow, pop(lt, d - 0.6));
    };
  });
}

// Chapter 5 scenes, lines 0-34: intro, plates and ticket line, stack, push/pop/peek, Python, call stack.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, code, tick, cross, slotX, card, link, ptr, stack, plate, person } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const fall = (lt, a, h = 260) => -(1 - eo(clamp((lt - a) / 0.45))) * h; // drop in from above
  const PEOPLE = [['Ana', C.shirt], ['Ben', C.red], ['Cara', C.leaf], ['Dev', C.pink]];
  const counter = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-90, -140, 180, 250, 16); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); rr(-70, -110, 140, 90, 12); ctx.fillStyle = C.cyan; ctx.fill(); ctx.stroke(); txt('TICKETS', 0, 40, 34, C.ink, {}); ctx.restore(); };

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const a = w('data'), b = w('who');
    return (lt) => {
      bigText('STACKS & QUEUES', RC, 280, 140, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 5  ·  COMPLETE BEGINNER GUIDE', RC, 430, 38, C.ink, C.white, pop(lt, 0.7));
      stack(840, 790, [1, 2, 3].map((v, i) => ({ v, sc: pop(lt, a + i * 0.2), col: C.yellow })), { cap: 3, s: 0.85 });
      [0, 1, 2].forEach((i) => person(1270 + i * 190, 670, String(i + 1), PEOPLE[i][1], pop(lt, a + 0.3 + i * 0.2)));
      chip('WHO GOES FIRST?', RC, 858, 44, C.cyan, C.navy, pop(lt, b - 0.2));
    };
  });
  // 1 · what you will learn
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('stack'), b = w('queue'), c = w('python'), d = w('ten'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { chip('ABOUT 10 MINUTES', RC, 200, 42, C.ink, C.yellow, pop(lt, d));
      card('What a stack is', RC, 360, 1, pop(lt, a)); card('What a queue is', RC, 530, 2, pop(lt, b), C.leaf); card('Build both in Python', RC, 700, 3, pop(lt, c - 0.4), C.red); };
  });
  // 2
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('computer'), b = w('mistakes'); cue(b, 'boing', 0.4);
    return (lt) => {
      const s = pop(lt, a - 0.3); if (s > 0) { ctx.save(); ctx.translate(860, 500); ctx.scale(s, s); rr(-210, -160, 420, 280, 24); ctx.fillStyle = C.ink; ctx.fill(); rr(-188, -138, 376, 236, 12); ctx.fillStyle = C.cyan; ctx.fill(); line([[0, 120], [0, 180]], C.ink, 30); line([[-110, 185], [110, 185]], C.ink, 22); txt('</>', 0, -20, 100, C.navy, {}); ctx.restore(); }
      K.warning(1500, 470, 0.9 * pop(lt, b));
      chip('used every day', 860, 790, 44, C.shirt, C.white, pop(lt, a)); chip('beginner mistakes', 1500, 790, 44, C.red, C.white, pop(lt, b));
    };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), b = w('two'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 300, 56, C.ink, C.white, pop(lt, a)); for (let i = 0; i < 4; i++) plate(880, 700 - i * 44, pop(lt, b + i * 0.08)); [0, 1, 2].forEach((i) => person(1340 + i * 170, 640, '', PEOPLE[i][1], pop(lt, b + 0.4 + i * 0.1))); chip('two things you know', RC, 850, 44, C.ink, C.yellow, pop(lt, b)); };
  });
  // 4 · plates
  scene(4, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('pile'), b = w('new'), c = w('take'); cue(b, 'thud', 0.4); cue(c, 'slide', 0.5);
    return (lt) => {
      chip('A PILE OF CLEAN PLATES', RC, 230, 46, C.ink, C.white, pop(lt, a));
      for (let i = 0; i < 5; i++) plate(RC, 760 - i * 52, pop(lt, 0.15 + i * 0.1));
      const k = eio(clamp((lt - c) / 0.8));
      if (lt > b) plate(RC + k * 470, 500 + (lt < c ? fall(lt, b, 160) : -k * 60), 1, C.yellow);
      chip('add on top', 710, 420, 40, C.leaf, C.white, pop(lt, b)); chip('take from the top', 1650, 640, 40, C.red, C.white, pop(lt, c));
    };
  });
  // 5 · last in first out (plates)
  scene(5, { man: pt }, (w, st, cue) => {
    const a = w('last'), b = w('first'); cue(a, 'pop', 0.5); cue(b, 'slide', 0.5);
    return (lt) => {
      for (let i = 0; i < 5; i++) plate(RC, 750 - i * 52, 1);
      const k = eio(clamp((lt - b) / 0.8)); plate(RC, 490 - k * 140, 1, C.yellow);
      chip('added LAST', RC - 400, 540, 46, C.shirt, C.white, pop(lt, a)); chip('taken FIRST', RC + 400, 350, 46, C.red, C.white, pop(lt, b));
    };
  });
  // 6 · ticket line
  scene(6, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('line'), b = w('join'), c = w('served'); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('A LINE AT A TICKET COUNTER', RC, 230, 46, C.ink, C.white, pop(lt, a));
      counter(700, 550);
      [0, 1, 2].forEach((i) => person(900 + i * 190, 560, '', PEOPLE[i][1], pop(lt, a + i * 0.12)));
      const k = eio(clamp((lt - b) / 0.8)); if (lt > b) person(lerp(1770, 1470, k), 560, '', PEOPLE[3][1], 1);
      chip('front: served first', 900, 780, 42, C.leaf, C.white, pop(lt, c)); chip('join at the back', 1500, 780, 42, C.shirt, C.white, pop(lt, b));
    };
  });
  // 7 · first come first leaves
  scene(7, { man: pt }, (w, st, cue) => {
    const a = w('whoever'), b = w('leaves'); cue(b, 'slide', 0.5);
    return (lt) => {
      counter(700, 550); const k = eio(clamp((lt - b) / 0.9));
      person(900, 560 - k * 260, '1st', PEOPLE[0][1], 1, { a: 1 - 0.6 * k });
      [1, 2, 3].forEach((i) => person(900 + i * 190 - k * 190, 560, ['', '2nd', '3rd', '4th'][i], PEOPLE[i][1], 1));
      chip('came first → leaves first', RC, 800, 52, C.ink, C.yellow, pop(lt, a));
    };
  });
  // 8 · two structures
  scene(8, { man: man({ mouth: 'grin', arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('stack'), b = w('queue'); cue(a, 'pop', 0.6); cue(b, 'pop', 0.6);
    return (lt) => {
      chip('two rules → two data structures', RC, 230, 48, C.ink, C.white, pop(lt, 0.3));
      stack(860, 700, [1, 2, 3, 4].map((v) => ({ v })), { cap: 4, s: 0.95 * pop(lt, a - 0.2) || 0.001 });
      [0, 1, 2].forEach((i) => person(1320 + i * 190, 560, String(i + 1), PEOPLE[i][1], pop(lt, b + i * 0.1)));
      chip('STACK', 860, 810, 60, C.ink, C.yellow, pop(lt, a)); chip('QUEUE', 1510, 810, 60, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 9 · which end
  scene(9, { man: man() }, (w, st, cue) => {
    const a = w('order'), b = w('end'), c = w('choice'); cue(b, 'whoosh', 0.5);
    return (lt) => {
      chip('both keep items in order', RC, 220, 46, C.ink, C.white, pop(lt, a));
      stack(800, 750, [1, 2, 3, 4].map((v, i) => ({ v, hi: i === 3 && lt > b })), { cap: 4 });
      [1, 2, 3, 4].forEach((v, i) => K.box(1200 + i * 160, 590, { val: v, s: 0.9, hi: i === 0 && lt > b }));
      ptr(800, 380, '', C.red, pop(lt, b)); ptr(1200, 510, '', C.red, pop(lt, b + 0.3));
      chip('newest first', 800, 835, 40, C.shirt, C.white, pop(lt, b)); chip('oldest first', 1440, 835, 40, C.leaf, C.white, pop(lt, b + 0.3));
      chip('one small choice', 1440, 380, 46, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 10 · what is a stack
  scene(10, { man: pt }, (w, st, cue) => {
    const a = w('collection'), b = w('one'), c = w('top'); cue(c, 'pop', 0.6);
    return (lt) => {
      chip('STACK', 1550, 300, 70, C.ink, C.yellow, pop(lt, a));
      stack(1000, 810, ['A', 'B', 'C', 'D'].map((v, i) => ({ v, sc: pop(lt, a + i * 0.2), hi: i === 3 && lt > c })), { cap: 5 });
      link(890, 210, 960, 310, fade(lt, b), C.leaf, 20); link(1040, 310, 1120, 210, fade(lt, b), C.red, 20);
      chip('TOP', 750, 488, 50, C.red, C.white, pop(lt, c)); link(820, 488, 862, 488, fade(lt, c));
      chip('add and remove at ONE end', 1520, 620, 44, C.shirt, C.white, pop(lt, b));
    };
  });
  // 11 · LIFO
  scene(11, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('last'), b = w('first'), c = w('lifo'); cue(c, 'sparkle', 0.6);
    return (lt) => {
      chip('LAST IN', 900, 320, 60, C.shirt, C.white, pop(lt, a)); chip('FIRST OUT', 1440, 320, 60, C.red, C.white, pop(lt, b));
      bigText('LIFO', RC, 580, 260, C.yellow, -0.02, pop(lt, c));
      chip('the stack rule', RC, 820, 44, C.ink, C.white, pop(lt, c + 0.3));
    };
  });
  // 12 · bottom plate
  scene(12, { man: man({ brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('bottom'), b = w('lifting'), c = w('above'); cue(a, 'thud', 0.5); cue(b, 'slide', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - b) / 1.0));
      plate(RC, 760, 1, lt > a ? C.red : C.white);
      for (let i = 1; i < 6; i++) plate(RC, 760 - i * 52 - k * 110, 1);
      chip("can't pull out the bottom one", RC, 200, 44, C.ink, C.white, pop(lt, a));
      chip('bottom', 700, 760, 42, C.red, C.white, pop(lt, a)); K.arrow(1500, 420, 150, -Math.PI / 2, fade(lt, b)); chip('lift these first', 1660, 540, 40, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 13 · only top
  scene(13, { man: pt }, (w, st, cue) => {
    const a = w('top'), b = w('reach'); cue(a, 'pop', 0.5);
    return (lt) => {
      stack(RC, 810, ['A', 'B', 'C', 'D'].map((v, i) => ({ v, hi: i === 3 && lt > a, col: i < 3 && lt > b ? '#B9C2CC' : undefined })), { cap: 5 });
      tick(RC + 230, 488, 1.3, pop(lt, b)); [1, 2, 3].forEach((i) => cross(RC + 230, 488 + i * 90, 1, pop(lt, b + i * 0.15)));
      chip('within reach', 1640, 488, 42, C.leaf, C.white, pop(lt, b)); chip('only the top item', 720, 488, 42, C.ink, C.yellow, pop(lt, a));
    };
  });
  // 14 · remembers most recent
  scene(14, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('limit'), b = w('useful'), c = w('recently'), d = w('often'); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.5);
    return (lt) => {
      chip('a limit...', 800, 250, 48, C.ink, C.white, pop(lt, a)); chip('...that makes it useful', 1400, 250, 48, C.leaf, C.white, pop(lt, b - 0.3));
      stack(940, 800, ['open app', 'type', 'delete'].map((v, i) => ({ v, sc: pop(lt, 0.3 + i * 0.2), hi: i === 2 && lt > c })), { cap: 4, w: 340 });
      chip('the most recent thing', 1560, 578, 46, C.ink, C.yellow, pop(lt, c)); link(1250, 578, 1125, 578, fade(lt, c));
      chip('often exactly what we need', 1530, 720, 40, C.shirt, C.white, pop(lt, d));
    };
  });
  // 15 · operations on empty stack
  scene(15, { man: pt }, (w, st, cue) => {
    const a = w('operations'), b = w('empty'); [0, 0.25, 0.5].forEach((x) => cue(a + x, 'pop', 0.4));
    return (lt) => {
      ['push', 'pop', 'peek'].forEach((t, i) => chip(t, 1550, 360 + i * 150, 64, [C.leaf, C.red, C.shirt][i], C.white, pop(lt, a + i * 0.25)));
      stack(950, 800, [], { cap: 4 }); chip('empty stack', 950, 560, 44, C.ink, C.white, pop(lt, b));
    };
  });
  // 16 · push 10 20 30
  scene(16, { man: man({ look: 1 }) }, (w, st, cue) => {
    const A = w('ten'), B = w('twenty'), Cc = w('thirty'); [A, B, Cc].forEach((x) => cue(x, 'thud', 0.4));
    return (lt) => {
      stack(950, 800, [[10, A], [20, B], [30, Cc]].map(([v, t]) => ({ v, sc: lt > t ? 1 : 0, dy: fall(lt, t) })), { cap: 4 });
      code(1290, 340, ['push(10)', 'push(20)', 'push(30)'], { w: 500, fs: 46, hl: lt > Cc ? 2 : lt > B ? 1 : lt > A ? 0 : -1 });
      chip('PUSH = add on top', RC, 220, 50, C.leaf, C.white, pop(lt, 0.2));
    };
  });
  // 17 · top and bottom
  scene(17, { man: pt }, (w, st, cue) => {
    const a = w('thirty'), b = w('ten'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      stack(950, 800, [10, 20, 30].map((v, i) => ({ v, hi: (i === 2 && lt > a) || (i === 0 && lt > b) })), { cap: 4 });
      chip('TOP', 1420, 568, 52, C.red, C.white, pop(lt, a)); link(1350, 568, 1105, 568, fade(lt, a));
      chip('bottom', 1420, 748, 52, C.ink, C.white, pop(lt, b)); link(1330, 748, 1105, 748, fade(lt, b), C.ink);
    };
  });
  // 18 · pop 30
  scene(18, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('remove'), b = w('once'), c = w('thirty'); cue(b, 'slide', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - b) / 0.8));
      stack(900, 800, [{ v: 10 }, { v: 20 }, { v: 30, hi: true, dx: k * 420, dy: -Math.sin(k * Math.PI / 2) * 150 }], { cap: 4 });
      chip('POP = remove the top and return it', RC, 220, 46, C.red, C.white, pop(lt, a));
      code(1260, 640, ['pop()  # 30'], { w: 500, fs: 46, a: pop(lt, c) });
    };
  });
  // 19 · pop 20, reverse order
  scene(19, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('again'), b = w('twenty'), c = w('reverse'); cue(a, 'slide', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - a) / 0.8));
      stack(850, 800, [{ v: 10 }, { v: 20, hi: true, dx: k * 340, dy: -k * 180 }], { cap: 4 });
      chip('we get 20', 1560, 500, 46, C.leaf, C.white, pop(lt, b));
      chip('in:  10, 20, 30', 1300, 670, 48, C.ink, C.white, pop(lt, c - 0.5)); chip('out: 30, 20, ...', 1300, 800, 48, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 20 · peek
  scene(20, { man: man({ brow: 0.5, look: 1 }) }, (w, st, cue) => {
    const a = w('peek'), b = w('without'), c = w('ten'); cue(a, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('PEEK = look, but do not remove', RC, 220, 48, C.shirt, C.white, pop(lt, a));
      stack(900, 800, [{ v: 10, hi: lt > a + 0.4 }], { cap: 3 });
      const s = pop(lt, a + 0.3); if (s > 0) { ctx.save(); ctx.translate(1300, 600); ctx.scale(s, s); circle(0, 0, 90, C.cyan); ctx.lineWidth = 16; ctx.strokeStyle = C.ink; ctx.stroke(); line([[62, 66], [150, 160]], C.ink, 34); circle(0, 0, 30, C.ink); ctx.restore(); }
      chip('stays on the stack', 900, 450, 40, C.ink, C.white, pop(lt, b)); code(1400, 340, ['peek()  # 10'], { w: 480, fs: 44, a: pop(lt, c) });
    };
  });
  // 21 · push 40
  scene(21, { man: pt }, (w, st, cue) => {
    const a = w('popped'), b = w('only'), c = w('forty'), d = w('top'); cue(c, 'thud', 0.5);
    return (lt) => {
      stack(950, 800, [{ v: 10, hi: lt > b && lt < c }, { v: 40, hi: true, sc: lt > c ? 1 : 0, dy: fall(lt, c) }], { cap: 4 });
      chip('popped: 30, 20', 1480, 320, 48, C.ink, C.white, pop(lt, a)); chip('left: 10', 1480, 480, 48, C.shirt, C.white, pop(lt, b));
      code(1280, 600, ['push(40)'], { w: 400, fs: 46, a: pop(lt, c) }); chip('40 is the new top', 1480, 830, 42, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 22 · O(1)
  scene(22, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('push'), b = w('one'), c = w('size'), d = w('million'); cue(b, 'pop', 0.6); cue(d, 'sparkle', 0.4);
    return (lt) => {
      Q.table(RC - 500, 230, [['push', 'O(1)', C.leaf], ['pop', 'O(1)', C.leaf], ['peek', 'O(1)', C.leaf]], [pop(lt, a), pop(lt, b - 0.5), pop(lt, b)], { w: 1000, rh: 120 });
      chip('the size does not matter', RC, 700, 46, C.ink, C.yellow, pop(lt, c)); chip('10 items or 10,000,000: one quick step', RC, 830, 40, C.shirt, C.white, pop(lt, d - 0.3));
    };
  });
  // 23 · python list is a stack
  scene(23, { man: pt }, (w, st, cue) => {
    const a = w('list'), b = w('end'), c = w('move'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('Python list = ready-made stack', RC, 220, 48, C.ink, C.white, pop(lt, a));
      [10, 20, 30, 40].forEach((v, i) => K.box(850 + i * 190, 500, { val: v, hi: i === 3 && lt > b }));
      ptr(1420, 420, 'top', C.red, pop(lt, b));
      chip('the end of the list is the top', RC, 700, 46, C.ink, C.yellow, pop(lt, b)); chip('other items do not move', RC, 830, 42, C.leaf, C.white, pop(lt, c - 0.2));
    };
  });
  // 24 · append / pop / [-1]
  scene(24, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('append'), b = w('pop', 1), c = w('read'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      code(700, 250, ['stack = []', 'stack.append(10)    # push', 'stack.append(20)    # push', 'top = stack[-1]     # peek', 'stack.pop()         # pop'], { w: 940, fs: 44, hl: lt > c ? 3 : lt > b ? 4 : lt > a ? 1 : -1 });
      chip('append = push', 800, 780, 42, C.leaf, C.white, pop(lt, a)); chip('pop = pop', 1180, 780, 42, C.red, C.white, pop(lt, b)); chip('[-1] = peek', 1540, 780, 42, C.shirt, C.white, pop(lt, c));
    };
  });
  // 25 · amortized
  scene(25, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('move'), b = w('bigger'), c = w('averaged'), d = w('one'); cue(a, 'whoosh', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('when the list is full', RC, 220, 46, C.ink, C.white, pop(lt, 0.3));
      [1, 2, 3, 4].forEach((v, i) => K.box(720 + i * 110, 400, { val: v, s: 0.65 }));
      for (let i = 0; i < 8; i++) K.box(760 + i * 110, 620, { val: i < 4 && lt > a + 0.3 + i * 0.15 ? i + 1 : '', s: 0.65, sc: pop(lt, b - 0.5 + i * 0.05) || 0.001 });
      link(960, 470, 960, 545, fade(lt, a));
      chip('bigger block: copy once, now and then', RC, 750, 40, C.shirt, C.white, pop(lt, b)); chip('on average: O(1)', RC, 858, 46, C.leaf, C.white, pop(lt, c));
    };
  });
  // 26 · underflow
  scene(26, { man: man({ brow: 0.8, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('popping'), b = w('underflow'), c = w('index'); cue(a, 'thud', 0.6); cue(b, 'alarm', 0.3);
    return (lt) => {
      stack(800, 780, [], { cap: 3 }); cross(800, 620, 1.6, pop(lt, a + 0.5));
      code(1090, 270, ['stack = []', 'stack.pop()'], { w: 620, fs: 46, hl: lt > a ? 1 : -1 });
      chip('STACK UNDERFLOW', 1400, 600, 56, C.red, C.white, pop(lt, b)); chip('IndexError', 1400, 750, 46, C.ink, C.yellow, pop(lt, c - 0.2));
    };
  });
  // 27 · check first
  scene(27, { man: pt }, (w, st, cue) => {
    const a = w('before'), b = w('check'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('CHECK FIRST', RC, 240, 56, C.leaf, C.white, pop(lt, a));
      code(690, 360, ['if stack:            # not empty', '    top = stack.pop()'], { w: 960, fs: 46, hl: lt > b ? 0 : -1 });
      tick(RC, 720, 2.2, pop(lt, b + 0.5));
    };
  });
  // 28 · overflow
  scene(28, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('full'), b = w('overflow'); cue(a, 'thud', 0.5); cue(b, 'alarm', 0.3);
    return (lt) => {
      stack(1000, 810, [1, 2, 3, 4].map((v) => ({ v })), { cap: 4 });
      const k = eo(clamp((lt - 0.4) / 0.8)); if (lt > 0.4) stack(1000, 810 - (1 - k) * 180 - 90 * 4, [{ v: 5, red: true }], { frame: false });
      chip('fixed size: 4', 640, 620, 44, C.ink, C.white, pop(lt, a)); chip('STACK OVERFLOW', 1500, 500, 56, C.red, C.white, pop(lt, b));
    };
  });
  // 29 · call stack
  scene(29, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('already'), b = w('call'); cue(b, 'sparkle', 0.5);
    return (lt) => {
      chip('your program already uses a stack', RC, 220, 46, C.cyan, C.navy, pop(lt, a));
      stack(RC, 750, [0, 1, 2].map((i) => ({ v: ['main()', 'work()', 'step()'][i], sc: pop(lt, a + 0.3 + i * 0.25) })), { cap: 4, w: 380, mem: true });
      chip('THE CALL STACK', RC, 840, 56, C.yellow, C.ink, pop(lt, b));
    };
  });
  const funcs = ['def chop():', '    print("chop")', 'def cook():', '    chop()', 'def main():', '    cook()'];
  const calls = (items, lit) => stack(1610, 790, items, { cap: 3, w: 340, mem: true });
  // 30 · main cook chop
  scene(30, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('main'), b = w('cook'), c = w('chop'), d = w('wait'); [a, b, c].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      code(660, 250, funcs, { w: 640, fs: 44, hl: lt > c ? 0 : lt > b ? 2 : lt > a ? 4 : -1 });
      calls([['main()', a], ['cook()', b], ['chop()', c]].map(([v, t]) => ({ v, sc: pop(lt, t), hi: v === 'chop()' })));
      chip('each one waits for the next', 1100, 830, 44, C.yellow, C.ink, pop(lt, d));
    };
  });
  // 31 · frame contents
  scene(31, { bg: 'navy', man: pt }, (w, st, cue) => {
    const a = w('pushed'), b = w('variables'), c = w('place'); cue(a, 'thud', 0.4); cue(b, 'pop', 0.4); cue(c, 'pop', 0.4);
    return (lt) => {
      stack(900, 800, ['main()', 'cook()', 'chop()'].map((v, i) => ({ v, hi: i === 2 && lt > a, sc: pop(lt, 0.15 + i * 0.2) })), { cap: 4, w: 380 , mem: true});
      chip('chop() frame', 1480, 320, 46, C.yellow, C.ink, pop(lt, a)); card('its local variables', 1480, 480, 1, pop(lt, b), C.shirt, 600); card('where to return', 1480, 640, 2, pop(lt, c), C.leaf, 600);
      link(1165, 510, 1100, 570, fade(lt, a), C.cyan);
    };
  });
  // 32 · chop popped
  scene(32, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('popped'), b = w('continues'), c = w('exactly'); cue(a, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - a) / 0.8));
      code(660, 250, funcs, { w: 640, fs: 44, hl: lt > b ? 3 : 1 });
      calls([{ v: 'main()' }, { v: 'cook()', hi: lt > b }, { v: 'chop()', dy: -k * 260, a: 1 - k }]);
      chip('back inside cook()', 1000, 830, 46, C.yellow, C.ink, pop(lt, b)); chip('variables unchanged', 1590, 340, 38, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 33 · cook finishes
  scene(33, { bg: 'navy', man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('cook'), b = w('main'), c = w('last'); cue(a, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - a - 0.3) / 0.8));
      code(660, 250, funcs, { w: 640, fs: 44, hl: lt > b ? 5 : 3 });
      calls([{ v: 'main()', hi: lt > b }, { v: 'cook()', dy: -k * 300, a: 1 - k }]);
      chip('last called → first finished', 1180, 830, 48, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 34 · recursion error
  scene(34, { man: man({ brow: 0.9, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('itself'), b = w('fills'), c = w('recursion'); cue(b, 'alarm', 0.3); cue(c, 'thud', 0.6);
    return (lt) => {
      code(640, 300, ['def loop():', '    loop()'], { w: 540, fs: 48, hl: lt > a ? 1 : -1 });
      const n = Math.floor(clamp((lt - a) / Math.max(1, b - a + 0.6)) * 6);
      stack(1530, 810, Array.from({ length: n }, (_, i) => ({ v: 'loop()', red: lt > b })), { cap: 6, w: 320 });
      chip('never stops calling itself', 910, 640, 42, C.ink, C.white, pop(lt, a)); chip('RecursionError', 910, 780, 56, C.red, C.white, pop(lt, c - 0.2));
    };
  });
}

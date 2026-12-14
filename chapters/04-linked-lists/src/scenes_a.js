// Chapter 4 scenes, lines 0-31: intro, the array problem, what a linked list is, memory, node code, traversal.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, slotX, card, node, link, chain, ptr } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const V = [7, 3, 9];

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const a = w('data'), b = w('interviews');
    return (lt) => {
      bigText('LINKED LISTS', RC, 320, 170, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 4  ·  COMPLETE BEGINNER GUIDE', RC, 490, 38, C.ink, C.white, pop(lt, 0.7));
      chain(RC, 660, V, { gap: 300, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.2) })), lp: [fade(lt, a + 0.4), fade(lt, a + 0.6)] });
      chip('A FAVOURITE IN CODING INTERVIEWS', RC, 840, 40, C.cyan, C.navy, pop(lt, b - 0.4));
    };
  });
  // 1 · what you will learn (1/2)
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('what'), b = w('memory'), c = w('why'), d = w('ten'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { chip('ABOUT 10 MINUTES', RC, 190, 42, C.ink, C.yellow, pop(lt, d));
      card('What a linked list is', RC, 340, 1, pop(lt, a)); card('How it lives in memory', RC, 510, 2, pop(lt, b - 0.3), C.leaf); card('Why programmers still use it', RC, 680, 3, pop(lt, c), C.red); };
  });
  // 2 · what you will learn (2/2)
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('search'), b = w('insert'), c = w('reverse'), d = w('costs'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { card('Search it', RC, 280, 4, pop(lt, a), C.shirt); card('Insert and delete', RC, 440, 5, pop(lt, b), C.leaf); card('Reverse it', RC, 600, 6, pop(lt, c), C.pink); chip('and what each step costs', RC, 790, 46, C.ink, C.yellow, pop(lt, d - 0.3)); };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), b = w('problem'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 360, 56, C.ink, C.white, pop(lt, a)); bigText('ONE STEP', RC, 560, 160, C.yellow, 0.03, eob(seg(lt, a + 0.8, a + 1.2))); chip('first: a problem', RC, 760, 48, C.red, C.white, pop(lt, b - 0.2)); };
  });
  // 4 · array side by side
  scene(4, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('array'), b = w('seats'), c = w('cinema'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('ARRAY: values side by side', RC, 260, 46, C.ink, C.white, pop(lt, a));
      [7, 3, 9, 4, 6].forEach((v, i) => Q.seat(slotX(i, 5, 200, RC), 540, v, C.shirt, pop(lt, a + 0.2 + i * 0.15)));
      chip('like one row of a cinema', RC, 800, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 5 · a friend arrives
  scene(5, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('friend'), b = w('first'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => {
      [7, 3, 9, 4, 6].forEach((v, i) => Q.seat(slotX(i, 5, 200, RC), 600, v, i === 0 && lt > b ? C.red : C.shirt, 1));
      const x = lerp(1680, slotX(0, 5, 200, RC), eio(clamp((lt - a) / Math.max(0.8, b - a))));
      if (lt > a) { circle(x, 330, 62, C.pink); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); circle(x - 20, 318, 8, C.ink); circle(x + 20, 318, 8, C.ink); line([[x - 22, 355], [x, 366], [x + 22, 355]], C.ink, 7); chip('new friend', x, 225, 36, C.pink, C.white, 1); }
      ptr(slotX(0, 5, 200, RC), 500, '', C.red, pop(lt, b));
      chip('wants the FIRST seat', RC, 820, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 6 · everybody shifts
  scene(6, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('stand'), b = w('shift'); cue(b, 'slide', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - b) / 1.0)), up = Math.sin(clamp((lt - a) / 1.6) * Math.PI) * 50;
      for (let i = 0; i < 6; i++) Q.seat(slotX(i, 6, 190, RC), 600, null, '#8FA6C4', 1);
      [7, 3, 9, 4, 6].forEach((v, i) => { const x = slotX(i, 6, 190, RC) + k * 190, y = 470 - up; circle(x, y, 52, C.yellow); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); txt(String(v), x, y + 3, 52, C.ink, {}); });
      if (lt > b + 0.9) { circle(slotX(0, 6, 190, RC), 470, 52, C.pink); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); txt('5', slotX(0, 6, 190, RC), 473, 52, C.ink, {}); }
      chip('everyone moves one place', RC, 260, 46, C.ink, C.white, pop(lt, b)); K.arrow(RC, 820, 500, 0, fade(lt, b));
    };
  });
  // 7 · a million moves
  scene(7, { man: man({ brow: 0.8, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('million'), b = w('moves'), c = w('o'); cue(a, 'pop', 0.5); cue(c, 'thud', 0.6);
    return (lt) => {
      const n = Math.round(1000000 * eo(clamp((lt - a) / Math.max(1, b - a + 0.8))));
      chip('1,000,000 values', RC, 270, 50, C.ink, C.white, pop(lt, a));
      txt(n.toLocaleString('en-US'), RC, 480, 170, C.red, { a: fade(lt, a) }); txt('moves', RC, 610, 60, C.ink, { a: fade(lt, b) });
      chip('O(n)', RC, 790, 72, C.red, C.white, pop(lt, c));
    };
  });
  // 8 · connect instead
  scene(8, { man: man({ mouth: 'grin', arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('linked'), b = w('gives'), c = w('connects'); cue(a, 'pop', 0.5); cue(c, 'zip', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - b) / 1.0));
      chip('THE LINKED LIST IDEA', RC, 230, 46, C.ink, C.yellow, pop(lt, a));
      const P = [[760, 420], [1160, 690], [1570, 450]];
      V.forEach((v, i) => node(lerp(RC - 210 + i * 210, P[i][0], k), lerp(530, P[i][1], k), v, { sc: pop(lt, a + i * 0.15), nil: i === 2 && lt > c + 0.8 }));
      link(P[0][0] + 68, P[0][1], P[1][0] - 108, P[1][1], fade(lt, c, 0.5)); link(P[1][0] + 68, P[1][1], P[2][0] - 108, P[2][1], fade(lt, c + 0.4, 0.5));
      chip('give up the neat row, connect the values', RC, 850, 42, C.shirt, C.white, pop(lt, c));
    };
  });

  // 9 · chain of nodes
  scene(9, { man: pt }, (w, st, cue) => {
    const a = w('chain'), b = w('nodes'), c = w('order'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('A CHAIN OF NODES', RC, 260, 52, C.ink, C.white, pop(lt, a));
      chain(RC, 500, V, { gap: 310, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + 0.2 + i * 0.2), hi: lt > b && lt < b + 1.2 })), lp: [fade(lt, a + 0.8), fade(lt, a + 1.0)] });
      ['1st', '2nd', '3rd'].forEach((t, i) => chip(t, slotX(i, 3, 310, RC), 640, 36, C.cyan, C.navy, pop(lt, c + i * 0.12)));
      chip('in a definite order', RC, 800, 46, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 10 · value + link
  scene(10, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('two'), b = w('value'), c = w('link'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('ONE NODE, TWO THINGS', RC, 190, 46, C.ink, C.white, pop(lt, a));
      node(RC, 540, 7, { s: 2.2, sc: pop(lt, 0.2) });
      ptr(RC - 70, 392, 'value', C.shirt, pop(lt, b)); ptr(RC + 150, 392, 'next', C.red, pop(lt, c));
      chip('your data', RC - 180, 770, 42, C.shirt, C.white, pop(lt, b + 0.3)); chip('where to go next', RC + 210, 770, 42, C.red, C.white, pop(lt, c + 0.3));
    };
  });
  // 11 · treasure hunt
  scene(11, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('treasure'), b = w('prize'), c = w('where'); cue(a, 'sparkle', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('TREASURE HUNT', RC, 230, 50, C.ink, C.yellow, pop(lt, a));
      [0, 1, 2].forEach((i) => {
        const x = slotX(i, 3, 430, RC), y = i === 1 ? 640 : 470, s = pop(lt, a + 0.2 + i * 0.2); if (s <= 0) return;
        ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-120, -100, 240, 200, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
        txt('CLUE ' + (i + 1), 0, -56, 40, C.ink, {}); circle(0, 26, 46, C.yellow); ctx.lineWidth = 7; ctx.stroke(); txt('★', 0, 30, 52, lt > b ? C.red : C.ink, {}); ctx.restore();
      });
      link(RC - 300, 470, RC - 128, 620, fade(lt, c, 0.5), C.red, 40); link(RC + 128, 620, RC + 300, 480, fade(lt, c + 0.5, 0.5), C.red, -20);
      chip('a prize + where to find the next one', RC, 840, 42, C.shirt, C.white, pop(lt, b));
    };
  });
  // 12 · head
  scene(12, { man: pt }, (w, st, cue) => {
    const a = w('head'), b = w('reach'); cue(a, 'pop', 0.6);
    return (lt) => {
      const k = lt > b ? Math.min(2, Math.floor((lt - b) / 0.4)) : -1;
      chain(RC, 530, V, { gap: 320, b: [0, 1, 2].map((i) => ({ hi: k >= 0 ? i <= k : i === 0 && lt > a })) });
      ptr(RC - 320, 455, 'head', C.shirt, pop(lt, a));
      chip('know the head → reach every node', RC, 790, 46, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 13 · example 7 3 9
  scene(13, { man: man({ look: 1 }) }, (w, st, cue) => {
    const A = w('seven'), B = w('three', 1), Cc = w('nine'), H = w('head'), L1 = w('seven', 1), L2 = w('three', 2); cue(H, 'pop', 0.5); cue(L1, 'zip', 0.5); cue(L2, 'zip', 0.5);
    return (lt) => {
      chip('our example list', RC, 230, 46, C.ink, C.white, pop(lt, 0.2));
      chain(RC, 530, V, { gap: 340, nil: false, b: [A, B, Cc].map((x) => ({ sc: pop(lt, x) })), lp: [fade(lt, L1 + 0.3, 0.4), fade(lt, L2 + 0.3, 0.4)] });
      ptr(RC - 340, 455, 'head', C.shirt, pop(lt, H));
      chip('7 → 3 → 9', RC, 790, 60, C.ink, C.yellow, pop(lt, L2 + 0.6));
    };
  });
  // 14 · None
  scene(14, { man: pt }, (w, st, cue) => {
    const a = w('nothing'), b = w('none'), c = w('null'); cue(b, 'pop', 0.6);
    return (lt) => {
      chain(RC - 90, 470, V, { gap: 290, nil: false, b: [{}, {}, { hi: lt > a, nil: lt > a }] });
      ptr(RC - 380, 395, 'head', C.shirt, 1);
      chip('None', RC + 560, 470, 50, C.ink, C.white, pop(lt, b));
      link(RC + 268, 470, RC + 478, 470, fade(lt, a, 0.4));
      chip('Python: None', RC - 300, 750, 46, C.shirt, C.white, pop(lt, b)); chip('other languages: null', RC + 300, 750, 46, C.leaf, C.white, pop(lt, c - 0.3));
    };
  });

  // 15 · not side by side
  scene(15, { bg: 'navy', man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('difference'), b = w('sit'), c = w('next'); cue(a, 'pop', 0.5); cue(b, 'whoosh', 0.5);
    return (lt) => {
      const k = eio(clamp((lt - b + 0.4) / 1.2)), P = [[760, 360], [1530, 500], [1040, 700]];
      chip('the BIG difference', RC, 210, 48, C.yellow, C.ink, pop(lt, a));
      V.forEach((v, i) => node(lerp(RC - 210 + i * 210, P[i][0], k), lerp(520, P[i][1], k), v, { mem: true }));
      if (k > 0.98) { const f = fade(lt, b + 0.9, 0.4); link(828, 360, 1420, 500, f, C.red, 70); link(1598, 500, 1152, 700, f, C.red, -110); }
      chip('nodes can live anywhere', RC, 850, 46, C.cyan, C.navy, pop(lt, c));
    };
  });
  // 16 · street of houses
  scene(16, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('street'), b = w('two'), c = w('nine'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('MEMORY = a long street of houses', RC, 240, 44, C.ink, C.white, pop(lt, a));
      const X = [660, 865, 1070, 1275, 1480, 1700], AD = ['200', '300', '500', '600', '900', '950'];
      line([[570, 676], [1830, 676]], C.ink, 10);
      X.forEach((x, i) => Q.house(x, 600, 0.95 * pop(lt, a + i * 0.08) || 0.001, AD[i], { hi: (i === 0 && lt > b) || (i === 4 && lt > c) }));
      node(660, 390, 7, { s: 0.75, sc: pop(lt, b) }); node(1480, 390, 3, { s: 0.75, sc: pop(lt, c) });
      link(712, 390, 1398, 390, fade(lt, c - 0.3, 0.4), C.red, 45);
      chip('far apart? no problem', RC, 830, 44, C.shirt, C.white, pop(lt, c));
    };
  });
  // 17 · remembers the address
  scene(17, { bg: 'navy', man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('remembers'), b = w('address'), c = w('note'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      node(830, 520, 7, { s: 1.3, mem: true }); node(1520, 520, 3, { s: 1.3, mem: true, nil: false });
      chip('address 200', 830, 670, 38, C.cyan, C.navy, pop(lt, a)); chip('address 900', 1520, 670, 38, C.cyan, C.navy, pop(lt, b));
      link(918, 520, 1380, 520, fade(lt, b, 0.5));
      chip('next = 900', 920, 340, 46, C.yellow, C.ink, pop(lt, b + 0.3));
      chip('like a note: “go to house 900”', RC, 820, 44, C.ink, C.white, pop(lt, c));
    };
  });
  // 18 · grow one at a time
  scene(18, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('grow'), b = w('wherever'), c = w('block'); [a, a + 0.6, a + 1.2].forEach((x) => cue(x, 'pop', 0.45));
    return (lt) => {
      chip('grows one node at a time', RC, 230, 48, C.ink, C.white, pop(lt, a));
      const P = [[730, 450], [1050, 660], [1390, 420], [1700, 640]];
      [7, 3, 9, 4].forEach((v, i) => node(P[i][0], P[i][1], v, { s: 0.95, sc: i === 0 ? 1 : pop(lt, a + (i - 1) * 0.6), nil: i === 3 }));
      for (let i = 0; i < 3; i++) link(P[i][0] + 64, P[i][1], P[i + 1][0] - 104, P[i + 1][1], fade(lt, a + i * 0.6 + 0.2, 0.3));
      chip('no big block reserved first', RC, 830, 46, C.ink, C.yellow, pop(lt, c - 0.6));
    };
  });
  // 19 · the price: memory
  scene(19, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('price'), b = w('extra'), c = w('link'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('THE PRICE', RC, 250, 52, C.red, C.white, pop(lt, a));
      node(RC, 500, 7, { s: 1.9 });
      Q.bracket(RC + 80, RC + 190, 660, C.red, '', pop(lt, b)); chip('extra memory', RC + 300, 718, 38, C.red, C.white, pop(lt, b));
      Q.bracket(RC - 190, RC + 60, 660, C.shirt, '', pop(lt, b + 0.3)); chip('your value', RC - 180, 718, 38, C.shirt, C.white, pop(lt, b + 0.3));
      chip('every node stores a link', RC, 830, 42, C.ink, C.yellow, pop(lt, c - 0.2));
    };
  });

  // 20 · class Node
  scene(20, { man: pt }, (w, st, cue) => {
    const a = w('class'), b = w('value'), c = w('next'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      code(600, 250, ['class Node:', '    def __init__(self, value):', '        self.value = value', '        self.next = None'], { w: 800, fs: 40, hl: lt > c ? 3 : lt > b ? 2 : -1, a: pop(lt, 0.2) });
      node(1630, 440, 7, { s: 1.1, sc: pop(lt, a), nil: true });
      chip('value', 1590, 560, 36, C.shirt, C.white, pop(lt, b)); chip('next', 1710, 320, 36, C.red, C.white, pop(lt, c));
      chip('a node = a tiny class', RC, 800, 46, C.ink, C.yellow, pop(lt, a));
    };
  });
  // 21 · create then connect
  scene(21, { man: man() }, (w, st, cue) => {
    const a = w('create'), b = w('connect'); cue(a, 'pop', 0.5); cue(b, 'zip', 0.5);
    return (lt) => {
      chip('1. create the nodes', 860, 300, 44, C.ink, C.white, pop(lt, a)); chip('2. connect them', 1500, 300, 44, C.shirt, C.white, pop(lt, b));
      chain(RC, 560, V, { gap: 320, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.12), nil: lt < b + 0.3 ? true : i === 2 })), lp: [fade(lt, b), fade(lt, b + 0.2)] });
    };
  });
  // 22 · code: connect 7 3 9
  scene(22, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('three'), b = w("seven's"), c = w("three's"); cue(a, 'pop', 0.5); cue(b, 'zip', 0.5); cue(c, 'zip', 0.5);
    return (lt) => {
      code(690, 200, ['a = Node(7)', 'b = Node(3)', 'c = Node(9)', 'a.next = b', 'b.next = c'], { w: 560, fs: 40, hl: lt > c ? 4 : lt > b ? 3 : -1 });
      chip('head = a', 1560, 380, 44, C.shirt, C.white, pop(lt, c + 0.6));
      chain(RC, 740, V, { gap: 320, b: [0, 1, 2].map((i) => ({ sc: pop(lt, a + i * 0.12), nil: i === 0 ? lt < b : i === 1 ? lt < c : true })), lp: [fade(lt, b), fade(lt, c)] });
    };
  });
  // 23 · lose the head
  scene(23, { man: man({ brow: 0.7, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('head'), b = w('lose'), c = w('whole'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.6);
    return (lt) => {
      ctx.save(); if (lt > c) ctx.globalAlpha = 1 - 0.7 * fade(lt, c, 0.6);
      chain(RC, 540, V, { gap: 320, b: [{ hi: lt < b }, {}, {}] }); ctx.restore();
      if (lt < b) ptr(RC - 320, 465, 'head', C.shirt, pop(lt, a)); else { chip('head = ???', RC - 320, 340, 40, C.red, C.white, 1); K.qmark(RC, 360, 0.8 * pop(lt, b + 0.3)); }
      chip('lose the head → lose the whole list', RC, 800, 46, C.ink, C.yellow, pop(lt, c - 0.3));
    };
  });

  // 24 · traversal
  scene(24, { man: pt }, (w, st, cue) => {
    const a = w('start'), b = w('follow'), c = w('traversal'); cue(a, 'pop', 0.5); cue(c, 'boing', 0.4);
    return (lt) => {
      const k = lt > b ? Math.min(2, Math.floor((lt - b) / 0.6)) : lt > a ? 0 : -1;
      chain(RC, 560, V, { gap: 320, b: [0, 1, 2].map((i) => ({ hi: i === k })) });
      ptr(RC - 320, 485, 'head', C.shirt, pop(lt, a));
      chip('TRAVERSAL', RC, 240, 60, C.ink, C.yellow, pop(lt, c)); chip('follow the links one by one', RC, 790, 46, C.shirt, C.white, pop(lt, b));
    };
  });
  // 25 · current pointer
  scene(25, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('current'), b = w('forward'); cue(a, 'pop', 0.5); cue(b, 'tock'); 
    return (lt) => {
      const x = lerp(RC - 320, RC, eio(clamp((lt - b) / 0.8)));
      chain(RC, 520, V, { gap: 320, b: [{ hi: lt > a && lt < b + 0.4 }, { hi: lt > b + 0.4 }, {}] });
      ptr(x, 445, 'current', C.red, pop(lt, a));
      code(830, 700, ['current = current.next'], { w: 680, fs: 44, a: pop(lt, b) });
    };
  });
  // 26 · reach None
  scene(26, { man: man() }, (w, st, cue) => {
    const a = w('none'), b = w('end'); cue(a, 'pop', 0.6);
    return (lt) => {
      const k = eio(clamp((lt - 0.1) / Math.max(0.5, a - 0.1)));
      chain(RC - 100, 540, V, { gap: 290, nil: false });
      link(RC + 258, 540, RC + 455, 540, 1); chip('None', RC + 540, 540, 46, C.ink, lt > a ? C.yellow : C.white, 1);
      ptr(lerp(RC - 100, RC + 540, k), 455, 'current', C.red, 1);
      chip('current is None → we are at the end', RC, 790, 46, C.ink, C.yellow, pop(lt, b - 0.3));
    };
  });
  // 27 · the loop in code
  scene(27, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('while'), c = w('print'), d = w('step'); [b, c, d].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      code(690, 210, ['current = head', 'while current is not None:', '    print(current.value)', '    current = current.next'], { w: 880, fs: 42, hl: lt > d ? 3 : lt > c ? 2 : lt > b ? 1 : -1, a: pop(lt, a - 0.3) });
      const k = lt > d ? Math.min(2, 1 + Math.floor((lt - d) / 0.5)) : lt > c ? 0 : -1;
      chain(RC, 750, V, { gap: 310, b: [0, 1, 2].map((i) => ({ hi: i === k })) });
    };
  });
  // 28 · O(n) traversal
  scene(28, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('once'), b = w('o', 1); cue(b, 'thud', 0.5);
    return (lt) => {
      chain(RC, 480, V, { gap: 320 });
      [0, 1, 2].forEach((i) => tick(slotX(i, 3, 320, RC), 350, 1.1, pop(lt, a - 0.3 + i * 0.25)));
      chip('every node, visited once', RC, 660, 46, C.ink, C.white, pop(lt, a)); chip('O(n)', RC, 810, 70, C.red, C.white, pop(lt, b));
    };
  });
  // 29 · search for 9
  scene(29, { man: man({ look: 1 }) }, (w, st, cue) => {
    const s = w('seven'), t = w('three'), n = w('nine', 1), f = w('found'); cue(s, 'tock'); cue(t, 'tock'); cue(f, 'sparkle', 0.5);
    return (lt) => {
      chip('search for 9', RC, 240, 52, C.ink, C.yellow, pop(lt, 0.3));
      chain(RC, 530, V, { gap: 320, b: [{ red: lt > s + 0.3 }, { red: lt > t + 0.3 }, { hi: lt > n }] });
      cross(RC - 320, 690, 1.1, pop(lt, s + 0.3)); cross(RC, 690, 1.1, pop(lt, t + 0.3)); tick(RC + 320, 690, 1.3, pop(lt, n));
      const i = lt > n ? 2 : lt > t ? 1 : 0; ptr(slotX(i, 3, 320, RC), 455, '', C.red, pop(lt, s));
      chip('found it!', RC, 830, 46, C.leaf, C.white, pop(lt, f));
    };
  });
  // 30 · no indexes
  scene(30, { man: man({ brow: 0.6, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('indexes'), b = w('hundredth'), c = w('ninety'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('no index to jump to', RC, 250, 50, C.red, C.white, pop(lt, a));
      const P = [650, 860, 1070, 1600]; ['1st', '2nd', '3rd', '100th'].forEach((t, i) => { node(P[i], 520, '●', { s: 0.75, hi: i === 3 && lt > b, nil: i === 3 }); chip(t, P[i], 640, 34, i === 3 ? C.yellow : C.ink, i === 3 ? C.ink : C.white, 1); });
      link(702, 520, 778, 520, 1); link(912, 520, 988, 520, 1); link(1122, 520, 1200, 520, 1); txt('• • •', 1310, 520, 70, C.ink, {}); link(1420, 520, 1518, 520, 1);
      if (lt > b) { const k = clamp((lt - b) / Math.max(1, c - b + 1.0)); ptr(lerp(650, 1600, k), 440, '', C.red, 1); }
      chip('walk past 99 nodes first', RC, 810, 46, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 31 · array O(1) vs list O(n)
  scene(31, { man: pt }, (w, st, cue) => {
    const a = w('array'), b = w('o'), c = w('linked'), d = w('weakness'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5); cue(d, 'thud', 0.5);
    return (lt) => {
      chip('READ POSITION i', RC, 190, 40, C.ink, C.white, pop(lt, 0.2));
      Q.table(RC - 500, 330, [['Array: jump straight there', 'O(1)', C.leaf], ['Linked list: walk there', 'O(n)', C.red]], [pop(lt, a), pop(lt, c)], { w: 1000, rh: 130 });
      chip('its biggest weakness', RC, 770, 52, C.red, C.white, pop(lt, d - 0.3));
    };
  });
}

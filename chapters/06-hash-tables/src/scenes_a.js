// Scenes for lines 0-26: intro, the search problem, what a hash table is, hash function, storing, looking up, collisions.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, chart, tick, cross, pointer, slotX, htable, hslot, kvCard, letters, machine, lockers, pair, link } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const ITEM = { ant: [0, 'ant', 'tiny'], cat: [3, 'cat', 'meow'], dog: [5, 'dog', 'woof'], bee: [6, 'bee', 'buzz'] };
  /** items array for a 7-slot table; fades: {name: alpha} */
  const tb = (names, fades = {}) => { const a = Array(7).fill(null); names.forEach((n) => { const [i, k, v] = ITEM[n]; a[i] = { k, v, a: fades[n] ?? 1 }; }); return a; };
  const TY = 470;

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const f = w('every');
    return (lt) => {
      bigText('HASH TABLES', RC, 400, 170, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 6  ·  COMPLETE BEGINNER GUIDE', RC, 590, 38, C.ink, C.white, pop(lt, 0.7));
      chip('KEYS, VALUES AND FAST LOOKUP', RC, 730, 44, C.cyan, C.navy, pop(lt, f));
    };
  });
  // 1 · learn 1/2
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('what'), b = w('how'), c = w('why'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { Q.card('What a hash table is', RC, 330, 1, pop(lt, a)); Q.card('How a hash function works', RC, 500, 2, pop(lt, b)); Q.card('Why lookups are fast', RC, 670, 3, pop(lt, c)); };
  });
  // 2 · learn 2/2
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('collision'), b = w('two'), c = w('mistakes'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { Q.card('What a collision is', RC, 330, 4, pop(lt, a), C.red); Q.card('Two ways to fix it', RC, 500, 5, pop(lt, b), C.leaf); Q.card('The most common mistakes', RC, 670, 6, pop(lt, c), C.pink); };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), b = w("let's"); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 400, 56, C.ink, C.white, pop(lt, a)); bigText("LET'S GO", RC, 620, 190, C.yellow, 0.03, eob(seg(lt, b, b + 0.4))); };
  });

  // 4 · 5000 contacts
  scene(4, { man: pt }, (w, st, cue) => {
    const a = w('five'), b = w('priya'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.5);
    const N = ['Aarav', 'Bhavna', 'Chirag', 'Divya', 'Priya'];
    return (lt) => {
      chip('5,000 CONTACTS', RC, 200, 50, C.ink, C.white, pop(lt, a));
      N.forEach((n, i) => Q.card(n, RC - 100, 340 + i * 125, null, pop(lt, 0.3 + i * 0.1), i === 4 && lt > b ? C.red : C.shirt, 700));
      chip('her number?', 1650, 840, 44, C.yellow, C.ink, pop(lt, b));
    };
  });
  // 5 · linear scan
  scene(5, { man: man({ mouth: 'flat', look: 1 }) }, (w, st, cue) => {
    const a = w('scan'), b = w('last'), c = w('slower'), l = w('linear'); cue(l, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      const p = seg(lt, a, b), cur = Math.min(4, Math.round(p * 4));
      Q.row(RC, 520, [1, 2, 3, 4, 5], { gap: 200, name: 'contacts', b: [0, 1, 2, 3, 4].map((i) => ({ hi: lt > a && cur === i })) });
      if (lt > a) pointer(RC + (p * 4 - 2) * 200, 420, '', C.red, 1);
      chip('LINEAR SEARCH', RC, 240, 54, C.ink, C.white, pop(lt, l));
      chip('SLOWER AS THE LIST GROWS', RC, 800, 48, C.red, C.white, pop(lt, c));
    };
  });
  // 6 · jump straight there
  scene(6, { man: man({ brow: 1, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('jump'), h = w('hash'); cue(a, 'zip', 0.5); cue(h, 'sparkle', 0.5);
    return (lt) => {
      Q.row(RC, 560, [1, 2, 3, 4, 5], { gap: 200, name: 'contacts', b: [{}, {}, {}, {}, { hi: lt > a + 0.7 }] });
      K.jump(RC - 400, 330, RC + 400, 450, seg(lt, a, a + 0.8), C.yellow, 160);
      chip('PRIYA', RC - 400, 250, 46, C.ink, C.white, pop(lt, a - 0.3));
      chip('HASH TABLE: JUMP STRAIGHT THERE', RC, 830, 48, C.leaf, C.white, pop(lt, h));
    };
  });

  // 7 · key and value pairs
  scene(7, { man: pt }, (w, st, cue) => {
    const k = w('key'), v = w('value'); cue(k, 'pop', 0.5); cue(v, 'pop', 0.5);
    return (lt) => {
      [['cat', 'meow'], ['dog', 'woof'], ['ant', 'tiny']].forEach(([a, b], i) => pair(RC, 360 + i * 170, a, b, pop(lt, 0.3 + i * 0.15)));
      chip('KEY', 989, 215, 48, C.shirt, C.white, pop(lt, k)); chip('VALUE', 1351, 215, 48, C.yellow, C.ink, pop(lt, v));
    };
  });
  // 8 · lockers
  scene(8, { man: man() }, (w, st, cue) => {
    const a = w('lockers'), n = w('name'), o = w('open'), h = w('never'); cue(a, 'pop', 0.5); cue(o, 'boing', 0.5);
    return (lt) => {
      lockers(RC, 500, 6, lt > o ? 3 : -1, 1 + (lt - a) / 0.15, ['', '', '', lt > o ? 'Maya' : '', '', '']);
      chip('Maya  →  locker 3', RC, 240, 54, C.ink, C.white, pop(lt, n));
      chip('no searching the hallway', RC, 840, 46, C.leaf, C.white, pop(lt, h));
    };
  });
  // 9 · dictionary, hash map
  scene(9, { man: pt }, (w, st, cue) => {
    const d = w('dictionary'), m = w('map'), ob = w('object'); cue(d, 'pop', 0.5); cue(m, 'pop', 0.5); cue(ob, 'pop', 0.5);
    return (lt) => {
      code(600, 290, ['pets = {', '    "cat": "meow",', '    "dog": "woof",', '}'], { w: 760, upto: 4 * seg(lt, 0.2, 1.2) });
      chip('Python: dictionary', 1630, 330, 40, C.shirt, C.white, pop(lt, d)); chip('Java: HashMap', 1630, 470, 40, C.leaf, C.white, pop(lt, m)); chip('JavaScript: object', 1630, 610, 40, C.pink, C.white, pop(lt, ob));
    };
  });
  // 10 · inside it is an array
  scene(10, { man: pt }, (w, st, cue) => {
    const a = w('array'), k = w('key'), g = w('goes'); cue(a, 'pop', 0.5); cue(g, 'pop', 0.5);
    return (lt) => {
      htable(RC, 560, 7, tb(['cat'], { cat: lt > g ? 1 : 0 }), { fa: pop(lt, a), name: 'array', sc: (i) => pop(lt, a + i * 0.05) });
      if (lt > k) pointer(slotX(3, 7, Q.HGAP, RC), 470, 'cat', C.shirt, pop(lt, k));
      chip('the key picks the box', RC, 830, 48, C.ink, C.yellow, pop(lt, k + 0.4));
    };
  });

  // 11 · the hash function machine
  scene(11, { man: pt }, (w, st, cue) => {
    const k = w('key'), h = w('hash'), n = w('number'); cue(h, 'pop', 0.5); cue(n, 'sparkle', 0.5);
    return (lt) => {
      chip('"cat"', 740, 470, 64, C.shirt, C.white, pop(lt, k));
      link(840, 470, 950, 470, fade(lt, k + 0.2, 0.3), C.ink, 0, 10);
      machine(1170, 470, pop(lt, h), lt);
      link(1390, 470, 1500, 470, fade(lt, n - 0.2, 0.3), C.ink, 0, 10);
      if (lt > n) { const s = pop(lt, n); ctx.save(); ctx.translate(1640, 470); ctx.scale(s, s); circle(0, 0, 90, C.yellow); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); txt('24', 0, 4, 80, C.ink, {}); ctx.restore(); }
    };
  });
  // 12 · squeeze into the table
  scene(12, { man: pt }, (w, st, cue) => {
    const q = w('squeeze'), s = w('seven'), r = w('remainder'); cue(q, 'pop', 0.5); cue(r, 'sparkle', 0.5);
    const dv = w('dividing');
    return (lt) => {
      if (lt > q) { const sc = pop(lt, q); ctx.save(); ctx.translate(800, 290); ctx.scale(sc, sc); circle(0, 0, 80, C.yellow); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); txt('24', 0, 4, 70, C.ink, {}); ctx.restore(); }
      chip('divide by 7', 1120, 290, 50, C.ink, C.white, pop(lt, dv));
      chip('remainder = 3', 1590, 290, 50, C.leaf, C.white, pop(lt, r));
      htable(RC, 640, 7, [], { fa: pop(lt, s), name: 'table', idxHi: { 3: lt > r }, hi: { 3: lt > r + 0.3 }, sc: (i) => pop(lt, s + i * 0.06) });
    };
  });
  // 13 · letters add up
  scene(13, { man: pt }, (w, st, cue) => {
    const al = w('alphabet'), t3 = w('three'), t1 = w('one'), t20 = w('twenty'), sm = w('twenty', 1); cue(t3, 'pop', 0.4); cue(t1, 'pop', 0.4); cue(t20, 'pop', 0.4); cue(sm, 'sparkle', 0.6);
    return (lt) => {
      const k = seg(lt, t3, t3 + 0.3) + seg(lt, t1, t1 + 0.3) + seg(lt, t20, t20 + 0.3);
      letters(RC, 400, 'cat', [3, 1, 20], k, seg(lt, sm, sm + 0.3), '= 24');
      chip('a = 1   b = 2   c = 3   ...   t = 20', RC, 780, 42, C.ink, C.white, pop(lt, al));
    };
  });
  // 14 · remainder three, slot three
  scene(14, { man: pt }, (w, st, cue) => {
    const r = w('remainder'), g = w('goes'); cue(r, 'sparkle', 0.5); cue(g, 'pop', 0.5);
    return (lt) => {
      chip('24  /  7   →   remainder 3', RC, 260, 62, C.ink, C.white, pop(lt, 0.2));
      htable(RC, 580, 7, tb(['cat'], { cat: lt > g ? 1 : 0 }), { idxHi: { 3: lt > r }, hi: { 3: lt > g } });
      if (lt > g) pointer(slotX(3, 7, Q.HGAP, RC), 480, 'cat', C.shirt, pop(lt, g));
    };
  });
  // 15 · same key, same index
  scene(15, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const r = w('real'), s1 = w('same', 1), s2 = w('same', 2); cue(s1, 'pop', 0.5); cue(s2, 'pop', 0.5);
    return (lt) => {
      chip('REAL ONES MIX KEYS MUCH BETTER', RC, 210, 44, C.ink, C.white, pop(lt, r));
      const P = (y, a) => { pair(RC - 100, y, 'cat', 'slot 3', pop(lt, a), { vcol: C.yellow }); tick(RC + 300, y - 8, 1.3, pop(lt, a + 0.3)); };
      P(430, s1 - 0.6); P(620, s2 - 0.4);
      chip('same key  →  same index, always', RC, 820, 50, C.leaf, C.white, pop(lt, s2));
    };
  });

  // 16 · empty table
  scene(16, { man: pt }, (w, st, cue) => {
    const e = w('empty'), s = w('seven'); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('STORE SOME PETS', RC, 230, 50, C.ink, C.white, pop(lt, 0.2));
      htable(RC, 520, 7, [], { fa: pop(lt, e), sc: (i) => pop(lt, e + i * 0.1) });
      chip('7 slots: 0 to 6', RC, 800, 48, C.shirt, C.white, pop(lt, s));
    };
  });
  // 17 · cat -> slot 3
  scene(17, { man: pt }, (w, st, cue) => {
    const k = w('cat'), m = w('meow'); cue(m, 'pop', 0.5);
    return (lt) => {
      chip('cat  →  slot 3', RC, 240, 60, C.ink, C.white, pop(lt, k));
      htable(RC, 520, 7, tb(['cat'], { cat: pop(lt, m) }), { hi: { 3: lt > m }, idxHi: { 3: lt > k } });
      pointer(slotX(3, 7, Q.HGAP, RC), 420, '', C.shirt, pop(lt, k));
    };
  });
  // 18 · ant -> slot 0
  scene(18, { man: pt }, (w, st, cue) => {
    const k = w('thirty'), r = w('remainder'), g = w('goes'); cue(r, 'sparkle', 0.5); cue(g, 'pop', 0.5);
    return (lt) => {
      chip('ant: 35  →  remainder 0', RC, 240, 56, C.ink, C.white, pop(lt, k));
      htable(RC, 520, 7, tb(['cat', 'ant'], { ant: pop(lt, g) }), { hi: { 0: lt > g }, idxHi: { 0: lt > r }, name: null });
      pointer(slotX(0, 7, Q.HGAP, RC), 420, '', C.shirt, pop(lt, r));
    };
  });
  // 19 · dog -> slot 5
  scene(19, { man: pt }, (w, st, cue) => {
    const k = w('twenty'), r = w('remainder'), g = w('goes'); cue(r, 'sparkle', 0.5); cue(g, 'pop', 0.5);
    return (lt) => {
      chip('dog: 26  →  remainder 5', RC, 240, 56, C.ink, C.white, pop(lt, k));
      htable(RC, 520, 7, tb(['cat', 'ant', 'dog'], { dog: pop(lt, g) }), { hi: { 5: lt > g }, idxHi: { 5: lt > r } });
      pointer(slotX(5, 7, Q.HGAP, RC), 420, '', C.shirt, pop(lt, r));
    };
  });

  // 20 · look up cat
  scene(20, { man: pt }, (w, st, cue) => {
    const k = w('cat'), h = w('hash'), s = w('slot'); cue(h, 'pop', 0.5); cue(s, 'pop', 0.5);
    return (lt) => {
      chip('get("cat")', RC - 330, 240, 52, C.shirt, C.white, pop(lt, k));
      chip('24  →  3', RC + 120, 240, 52, C.ink, C.white, pop(lt, h));
      htable(RC, 540, 7, tb(['cat', 'ant', 'dog']), { idxHi: { 3: lt > s } });
      pointer(slotX(3, 7, Q.HGAP, RC), 440, '', C.red, pop(lt, s));
    };
  });
  // 21 · open slot 3, found meow
  scene(21, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const o = w('open'), f = w('find'), z = w('zero'), fv = w('five'); cue(f, 'sparkle', 0.5); cue(z, 'thud', 0.3); cue(fv, 'thud', 0.3);
    return (lt) => {
      htable(RC, 540, 7, tb(['cat', 'ant', 'dog']), { hi: { 3: lt > o }, name: null });
      chip('meow!', slotX(3, 7, Q.HGAP, RC), 300, 64, C.yellow, C.ink, pop(lt, f));
      cross(slotX(0, 7, Q.HGAP, RC), 400, 1.4, pop(lt, z)); cross(slotX(5, 7, Q.HGAP, RC), 400, 1.4, pop(lt, fv));
      chip('never looked at these', RC, 820, 46, C.red, C.white, pop(lt, z));
    };
  });
  // 22 · one calculation, one jump
  scene(22, { man: pt }, (w, st, cue) => {
    const m = w('magic'), c = w('calculation'), j = w('jump'), t = w('ten'), mil = w('million'); cue(c, 'pop', 0.5); cue(j, 'zip', 0.5); cue(mil, 'boing', 0.5);
    return (lt) => {
      htable(RC, 560, 7, tb(['cat', 'ant', 'dog']), { hi: { 3: lt > j } });
      chip('1 calculation', RC - 330, 250, 48, C.shirt, C.white, pop(lt, c)); chip('1 jump', RC + 100, 250, 48, C.yellow, C.ink, pop(lt, j));
      K.jump(RC - 330, 345, slotX(3, 7, Q.HGAP, RC), 440, seg(lt, j, j + 0.7), C.yellow, 90);
      chip('10 items', RC - 330, 850, 44, C.ink, C.white, pop(lt, t)); chip('10,000,000 items', RC + 200, 850, 44, C.ink, C.white, pop(lt, mil));
      tick(RC - 130, 850, 1, pop(lt, mil + 0.2)); tick(RC + 480, 850, 1, pop(lt, mil + 0.3));
    };
  });
  // 23 · constant time chart
  scene(23, { man: pt }, (w, st, cue) => {
    const a = w('grow'), av = w('average'), c = w('constant'); cue(c, 'sparkle', 0.5);
    return (lt) => {
      chart(800, 280, 700, 380, 'flat', seg(lt, a - 0.5, a + 1.2), C.leaf, lt > c ? 'O(1)' : '');
      chip('ON AVERAGE', RC, 200, 44, C.ink, C.white, pop(lt, av)); chip('constant time', RC, 820, 52, C.leaf, C.white, pop(lt, c));
    };
  });

  // 24 · store bee: slot five again
  scene(24, { man: pt }, (w, st, cue) => {
    const b = w('bee'), t = w('twelve'), f = w('five'); cue(f, 'pop', 0.5);
    return (lt) => {
      chip('bee: 12  →  remainder 5', RC, 240, 56, C.ink, C.white, pop(lt, t));
      htable(RC, 560, 7, tb(['cat', 'ant', 'dog']), { idxHi: { 5: lt > f } });
      kvCard(slotX(5, 7, Q.HGAP, RC), 380, 'bee', 'buzz', { sc: pop(lt, b) });
    };
  });
  // 25 · collision
  scene(25, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const a = w('already'), t = w('two'), c = w('collision'); cue(c, 'thud', 0.7);
    return (lt) => {
      htable(RC, 560, 7, tb(['cat', 'ant', 'dog']), { red: { 5: lt > a } });
      kvCard(slotX(5, 7, Q.HGAP, RC), 380 + Math.sin(lt * 14) * (lt > c ? 6 : 0), 'bee', 'buzz', { red: lt > t });
      cross(slotX(5, 7, Q.HGAP, RC) + 100, 320, 1.2, pop(lt, c));
      chip('COLLISION!', RC - 200, 240, 76, C.red, C.white, pop(lt, c));
    };
  });
  // 26 · endless keys, few slots
  scene(26, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const l = w('limited'), e = w('endless'), s = w('sooner'); cue(l, 'pop', 0.5); cue(e, 'pop', 0.5); cue(s, 'thud', 0.5);
    const KEYS = ['cat', 'dog', 'ant', 'bee', 'fox', 'owl', 'pig', 'cow', 'hen', 'rat', 'bat', 'yak'];
    return (lt) => {
      KEYS.forEach((k, i) => chip(k, slotX(i % 6, 6, 190, RC), 250 + Math.floor(i / 6) * 100, 40, [C.shirt, C.leaf, C.pink, C.red][i % 4], C.white, pop(lt, e + i * 0.12)));
      chip('endless possible keys', RC, 175, 40, C.ink, C.white, pop(lt, e));
      htable(RC, 650, 7, [], { fa: pop(lt, l), sc: () => pop(lt, l), name: '7 slots' });
      if (lt > s) { pointer(slotX(4, 7, Q.HGAP, RC), 550, '', C.red, pop(lt, s)); pointer(slotX(4, 7, Q.HGAP, RC) + 60, 550, '', C.shirt, pop(lt, s + 0.1)); }
    };
  });
}

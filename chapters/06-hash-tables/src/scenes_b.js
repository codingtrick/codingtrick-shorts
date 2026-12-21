// Scenes for lines 27-49: plans for collisions, chaining, open addressing, load factor, complexity, Python.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, chart, tick, cross, pointer, slotX, htable, hslot, kvCard, letters, machine, pair, link, gauge, dots, HGAP } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const ITEM = { ant: [0, 'ant', 'tiny'], cat: [3, 'cat', 'meow'], dog: [5, 'dog', 'woof'], bee: [6, 'bee', 'buzz'] };
  const tb = (names, fades = {}) => { const a = Array(7).fill(null); names.forEach((n) => { const [i, k, v] = ITEM[n]; a[i] = { k, v, a: fades[n] ?? 1 }; }); return a; };
  const SX = (i) => slotX(i, 7, HGAP, RC);
  const D = { k: 'dog', v: 'woof' }, B = { k: 'bee', v: 'buzz' }, CT = { k: 'cat', v: 'meow' }, AN = { k: 'ant', v: 'tiny' };

  // 27 · two plans
  scene(27, { man: pt }, (w, st, cue) => {
    const a = w('two'), b = w('common'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('A PLAN FOR COLLISIONS', RC, 230, 52, C.ink, C.white, pop(lt, 0.2));
      Q.card('Plan 1: chaining', RC, 430, 1, pop(lt, a), C.shirt); Q.card('Plan 2: open addressing', RC, 620, 2, pop(lt, b), C.leaf);
    };
  });
  // 28 · chaining: every slot holds a list
  scene(28, { man: pt }, (w, st, cue) => {
    const c = w('chaining'), s = w('small'), l = w('list'); cue(c, 'pop', 0.5); cue(l, 'pop', 0.5);
    return (lt) => {
      const items = [[AN], [], [], [CT], [], [D], []].map((a) => a.map((x) => ({ ...x, sc: pop(lt, s) })));
      chip('CHAINING', RC, 160, 56, C.shirt, C.white, pop(lt, c));
      htable(RC, 330, 7, items, { name: 'pets', lp: 1 });
      chip('each slot points to a small list', RC, 860, 44, C.ink, C.yellow, pop(lt, l));
    };
  });
  // 29 · bee joins dog's list
  scene(29, { man: pt }, (w, st, cue) => {
    const d = w('dog'), a = w('add'), n = w('now'); cue(a, 'pop', 0.5); cue(n, 'sparkle', 0.5);
    return (lt) => {
      const items = [[AN], [], [], [CT], [], [D, { ...B, sc: pop(lt, a) }], []];
      htable(RC, 330, 7, items, { hi: { 5: lt > n } });
      chip('bee joins the list', SX(5) - 330, 800, 44, C.ink, C.white, pop(lt, a));
    };
  });
  // 30 · lookup in a chain
  scene(30, { man: pt }, (w, st, cue) => {
    const j = w('jump'), wk = w('walk'), f = w('find'); cue(j, 'pop', 0.5); cue(wk, 'thud', 0.4); cue(f, 'sparkle', 0.5);
    return (lt) => {
      const items = [[AN], [], [], [CT], [], [{ ...D, red: lt > wk }, { ...B, hi: lt > f }], []];
      htable(RC, 330, 7, items, { hi: { 5: lt > j && lt < wk } });
      chip('get("bee")', RC + 250, 160, 52, C.shirt, C.white, pop(lt, 0.2));
      cross(SX(5) + 120, 610, 1.1, pop(lt, wk + 0.2)); tick(SX(5) + 120, 770, 1.1, pop(lt, f + 0.2));
      chip('not bee, keep walking', 820, 740, 40, C.red, C.white, pop(lt, wk + 0.2)); chip('found it!', 820, 830, 40, C.leaf, C.white, pop(lt, f + 0.2));
    };
  });
  // 31 · java hashmap, short lists
  scene(31, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const j = w('java'), s = w('short'), sp = w('spread'); cue(j, 'pop', 0.5); cue(sp, 'pop', 0.5);
    return (lt) => {
      const items = [[AN], [{ k: 'owl', v: 'hoot' }], [], [CT], [], [D, B], [{ k: 'yak', v: 'moo' }]];
      htable(RC, 330, 7, items, {});
      chip('Java HashMap uses chaining', RC + 200, 160, 46, C.pink, C.white, pop(lt, j));
      chip('keys spread out  =  short lists', RC - 300, 840, 46, C.leaf, C.white, pop(lt, s));
    };
  });

  // 32 · open addressing
  scene(32, { man: pt }, (w, st, cue) => {
    const o = w('open'), i = w('inside'), t = w('taken'), a = w('another'); cue(o, 'pop', 0.5); cue(t, 'thud', 0.4); cue(a, 'zip', 0.5);
    return (lt) => {
      chip('OPEN ADDRESSING', RC, 200, 56, C.leaf, C.white, pop(lt, o));
      htable(RC, 520, 7, tb(['cat', 'ant', 'dog']), { red: { 5: lt > t }, name: lt > i ? 'inside the array' : 'pets', hi: { 6: lt > a } });
      chip('taken', SX(5), 790, 40, C.red, C.white, pop(lt, t));
      K.jump(SX(5), 400, SX(6), 400, seg(lt, a, a + 0.6), C.yellow, 80);
    };
  });
  // 33 · linear probing
  scene(33, { man: pt }, (w, st, cue) => {
    const l = w('linear'), b = w('bee'), d = w('dog'), s = w('six'); cue(l, 'pop', 0.5); cue(s, 'zip', 0.5);
    return (lt) => {
      const p = eio(seg(lt, s - 0.2, s + 0.5));
      chip('LINEAR PROBING: try the next slot', RC, 200, 48, C.ink, C.white, pop(lt, l));
      htable(RC, 520, 7, tb(['cat', 'ant', 'dog']), { red: { 5: lt > d && lt < s }, hi: { 6: lt > s + 0.4 } });
      kvCard(lerp(SX(5), SX(6), p), 340, 'bee', 'buzz', { sc: pop(lt, b), red: lt > d && lt < s });
      if (lt > d && lt < s) cross(SX(5) + 90, 300, 1, pop(lt, d));
    };
  });
  // 34 · lands in slot six; lookup walks 5 -> 6
  scene(34, { man: pt }, (w, st, cue) => {
    const e = w('empty'), l = w('later'), sa = w('start'), se = w('see'), sp = w('step'), f = w('find', 1); cue(e, 'pop', 0.5); cue(f, 'sparkle', 0.5);
    return (lt) => {
      const landed = lt > e + 0.5;
      chip('get("bee")', RC - 380, 200, 50, C.shirt, C.white, pop(lt, l));
      htable(RC, 520, 7, tb(['cat', 'ant', 'dog', 'bee'], { bee: landed ? 1 : 0 }), { hi: { 6: lt > f }, idxHi: { 5: lt > sa && lt < sp, 6: lt > sp } });
      if (lt > sa && lt < sp) pointer(SX(5), 420, 'start', C.red, pop(lt, sa));
      if (lt > sp) pointer(SX(6), 420, 'step', C.shirt, pop(lt, sp));
      if (lt > se && lt < sp) chip('dog, not bee', SX(5), 800, 40, C.red, C.white, pop(lt, se));
      if (lt > f) tick(SX(6), 800, 1.2, pop(lt, f));
    };
  });
  // 35 · python: smarter probing
  scene(35, { man: pt }, (w, st, cue) => {
    const p = w('python'), sm = w('smarter'), pl = w('plain'); cue(p, 'pop', 0.5); cue(sm, 'pop', 0.5);
    return (lt) => {
      chip("PYTHON'S DICT: open addressing", RC, 200, 46, C.shirt, C.white, pop(lt, p));
      htable(RC, 620, 7, tb(['cat', 'ant', 'dog', 'bee']), { name: null });
      K.jump(SX(5), 540, SX(6), 540, seg(lt, pl, pl + 0.5), C.yellow, 70);
      K.jump(SX(5), 540, SX(1), 540, seg(lt, sm, sm + 0.7), C.cyan, 200);
      chip('plain: +1 step', SX(6) + 20, 330, 38, C.yellow, C.ink, pop(lt, pl)); chip('smarter hops', SX(2), 330, 38, C.cyan, C.navy, pop(lt, sm));
    };
  });

  // 36 · load factor
  scene(36, { man: pt }, (w, st, cue) => {
    const f = w('fuller'), c = w('collisions'), l = w('load'); cue(c, 'thud', 0.5); cue(l, 'pop', 0.5);
    return (lt) => {
      const g = 0.12 + 0.78 * eio(seg(lt, f, f + 3));
      gauge(RC - 450, 520, 900, g, null, g > 0.65 ? C.red : C.leaf);
      txt('empty', RC - 450, 610, 34, C.ink, { align: 'left' }); txt('full', RC + 450, 610, 34, C.ink, { align: 'right' });
      chip('more collisions', RC, 380, 52, C.red, C.white, pop(lt, c));
      chip('load factor  =  items / slots', RC, 240, 56, C.ink, C.yellow, pop(lt, l));
    };
  });
  // 37 · four in seven
  scene(37, { man: pt }, (w, st, cue) => {
    const f = w('four'), p = w('point'); cue(f, 'pop', 0.5); cue(p, 'sparkle', 0.5);
    return (lt) => {
      htable(RC, 400, 7, tb(['cat', 'ant', 'dog', 'bee'], { cat: 1, ant: 1, dog: 1, bee: pop(lt, f) }), {});
      chip('4 items / 7 slots  =  about 0.6', RC, 820, 54, C.ink, C.white, pop(lt, p));
      gauge(RC - 450, 700, 900, 0.57, 0.75);
    };
  });
  // 38 · too high, grow
  scene(38, { man: pt }, (w, st, cue) => {
    const h = w('high'), g = w('grows'), r = w('roughly'); cue(g, 'boing', 0.5); cue(r, 'pop', 0.5);
    return (lt) => {
      const f = 0.45 + 0.45 * eio(seg(lt, h - 1.2, h + 0.4));
      gauge(RC - 450, 520, 900, f, 0.75);
      chip('limit: about 0.7 to 0.75', RC + 100, 400, 44, C.ink, C.white, pop(lt, r));
      chip('TOO FULL  →  GROW THE TABLE', RC, 700, 56, C.red, C.white, pop(lt, g));
    };
  });
  // 39 · rehashing
  scene(39, { man: pt }, (w, st, cue) => {
    const b = w('bigger'), m = w('moving'), r = w('rehashing'); cue(b, 'pop', 0.5); cue(m, 'zip', 0.5); cue(r, 'sparkle', 0.5);
    const OLD = [[0, 'ant', 'tiny'], [3, 'cat', 'meow'], [5, 'dog', 'woof'], [6, 'bee', 'buzz']], NEW = { ant: 5, cat: 4, dog: 6, bee: 2 };
    const oldItems = Array(7).fill(null); OLD.forEach(([i, k, v]) => { oldItems[i] = { k, v }; });
    return (lt) => {
      const ni = Array(10).fill(null); OLD.forEach(([i, k, v]) => { ni[NEW[k]] = { k, v, a: fade(lt, m + 0.5, 0.4) }; });
      htable(RC, 290, 7, oldItems, { gap: 120, s: 0.7, name: null });
      chip('old: 7 slots', 700, 190, 38, C.ink, C.white, 1);
      if (lt > b) htable(RC, 680, 10, ni, { gap: 120, s: 0.7, name: null, sc: (i) => pop(lt, b + i * 0.05) });
      if (lt > b) chip('new: 10 slots', 700, 850, 38, C.leaf, C.white, pop(lt, b));
      OLD.forEach(([i, k], j) => link(slotX(i, 7, 120, RC), 420, slotX(NEW[k], 10, 120, RC), 605, seg(lt, m + j * 0.15, m + 0.6 + j * 0.15), [C.red, C.shirt, C.pink, C.leaf][j], 0, 7));
      chip('REHASHING', 1660, 185, 54, C.yellow, C.ink, pop(lt, r));
    };
  });
  // 40 · rarely O(n), mostly O(1)
  scene(40, { man: pt }, (w, st, cue) => {
    const c = w('costs'), ra = w('rarely'), av = w('average'); cue(c, 'pop', 0.5); cue(ra, 'pop', 0.5);
    return (lt) => {
      const n = 24;
      for (let i = 0; i < n; i++) { const big = i === 8 || i === 16, a = pop(lt, 0.2 + i * 0.07, 0.2); if (a <= 0) continue; const h = big ? 300 : 40, x = RC - 500 + i * 43; rr(x - 14, 760 - h * a, 28, h * a, 8); ctx.fillStyle = big ? C.red : C.leaf; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }
      line([[RC - 540, 770], [RC + 520, 770]], C.ink, 8);
      chip('rehash: O(n)', RC - 250, 330, 46, C.red, C.white, pop(lt, c)); chip('almost every insert: O(1)', RC + 330, 330, 44, C.leaf, C.white, pop(lt, ra));
      chip('average cost stays constant', RC, 850, 44, C.ink, C.yellow, pop(lt, av));
    };
  });

  // 41 · complexity table
  scene(41, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('looking'), b = w('inserting'), c = w('deleting'), av = w('average'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      Q.table(RC - 450, 290, [['lookup', 'O(1)', C.leaf], ['insert', 'O(1)', C.leaf], ['delete', 'O(1)', C.leaf]], [pop(lt, a), pop(lt, b), pop(lt, c)], { w: 900, rh: 110 });
      chip('ON AVERAGE', RC, 200, 48, C.ink, C.white, pop(lt, av));
    };
  });
  // 42 · worst case: one long list
  scene(42, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const wc = w('worst'), s = w('same'), l = w('long'), o = w('operation'); cue(s, 'thud', 0.5); cue(o, 'thud', 0.5);
    return (lt) => {
      htable(RC, 300, 7, [], { name: 'worst case', hi: {}, red: { 3: lt > s } });
      const ks = ['cat', 'dog', 'ant', 'bee', 'fox'];
      const b = ks.map((k, i) => ({ sc: pop(lt, s + i * 0.18) }));
      if (lt > s) Q.chain(RC, 700, ks, { gap: 235, s: 0.8, b, lp: ks.map((k, i) => seg(lt, s + 0.4 + i * 0.18, s + 0.7 + i * 0.18)) });
      if (lt > s) link(SX(3), 480, 760, 640, seg(lt, s, s + 0.4), C.red, 40, 8);
      chip('one long list', RC, 860, 46, C.ink, C.white, pop(lt, l)); chip('O(n)', RC + 520, 860, 60, C.red, C.white, pop(lt, o));
    };
  });
  // 43 · good hash function spreads evenly
  scene(43, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const g = w('good'), e = w('evenly'); cue(g, 'sparkle', 0.5);
    return (lt) => {
      chip('BAD HASH: keys pile up', RC - 120, 215, 44, C.red, C.white, 1);
      const bad = [0, 0, 6, 0, 0, 0, 0].map((n) => Math.round(n * pop(lt, 0.3)));
      dots(RC, 460, bad, C.red, 130);
      chip('GOOD HASH: keys spread out', RC - 100, 560, 44, C.leaf, C.white, pop(lt, g));
      const good = [1, 2, 1, 1, 1, 0, 1].map((n) => Math.round(n * pop(lt, e)));
      dots(RC, 820, good, C.leaf, 130);
      cross(RC + 420, 300, 1.4, pop(lt, 0.6)); tick(RC + 420, 700, 1.4, pop(lt, e));
    };
  });
  // 44 · space O(n)
  scene(44, { man: pt }, (w, st, cue) => {
    const sp = w('space'), e = w('empty'); cue(sp, 'pop', 0.5); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('SPACE: O(n)', RC, 220, 60, C.ink, C.white, pop(lt, sp));
      htable(RC, 520, 7, tb(['cat', 'ant', 'dog', 'bee']), { name: 'pets', red: lt > e ? { 1: true, 2: true, 4: true } : {} });
      chip('empty slots = extra memory', RC, 820, 46, C.red, C.white, pop(lt, e));
    };
  });

  // 45 · Python dict syntax
  scene(45, { man: pt }, (w, st, cue) => {
    const cu = w('curly'), en = w('entry'), k = w('key'), co = w('colon'), v = w('value'); cue(cu, 'pop', 0.5); cue(v, 'pop', 0.5);
    return (lt) => {
      code(600, 290, ['pets = {', '    "cat": "meow",', '    "dog": "woof",', '}'], { w: 760, upto: 4, hl: lt > en ? 1 : lt > cu ? 0 : -1 });
      chip('KEY', 1560, 395, 44, C.shirt, C.white, pop(lt, k)); chip('colon', 1560, 480, 40, C.ink, C.white, pop(lt, co)); chip('VALUE', 1560, 565, 44, C.yellow, C.ink, pop(lt, v));
    };
  });
  // 46 · map cat to meow, dog to woof
  scene(46, { man: pt }, (w, st, cue) => {
    const c = w('cat'), d = w('dog'); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      chip('pets', RC, 230, 54, C.ink, C.white, pop(lt, 0.2));
      pair(RC, 430, 'cat', 'meow', pop(lt, c)); pair(RC, 620, 'dog', 'woof', pop(lt, d));
    };
  });
  // 47 · read, add, change
  scene(47, { man: pt }, (w, st, cue) => {
    const r = w('read'), a = w('add'), c = w('change'), k = w('constant'); cue(r, 'pop', 0.5); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5); cue(k, 'sparkle', 0.5);
    return (lt) => {
      code(600, 250, ['print(pets["cat"])   # meow', 'pets["cow"] = "moo"', 'pets["dog"] = "bark"'], { w: 900, fs: 36, upto: (lt > r ? 1 : 0) + (lt > a ? 1 : 0) + (lt > c ? 1 : 0), hl: lt > c ? 2 : lt > a ? 1 : lt > r ? 0 : -1 });
      chip('read', 1650, 340, 40, C.shirt, C.white, pop(lt, r)); chip('add', 1650, 430, 40, C.leaf, C.white, pop(lt, a)); chip('change', 1650, 520, 40, C.pink, C.white, pop(lt, c));
      chip('each one: O(1) on average', RC, 760, 52, C.ink, C.yellow, pop(lt, k));
    };
  });
  // 48 · in, KeyError, get
  scene(48, { man: pt }, (w, st, cue) => {
    const ch = w('check'), ms = w('missing'), ke = w('keyerror'), g = w('get'); cue(ke, 'thud', 0.5); cue(g, 'sparkle', 0.5);
    return (lt) => {
      code(600, 250, ['"cat" in pets      # True', 'pets["fox"]         # KeyError', 'pets.get("fox")     # None'], { w: 900, fs: 36, upto: (lt > ch ? 1 : 0) + (lt > ms ? 1 : 0) + (lt > g ? 1 : 0), hl: lt > g ? 2 : lt > ms ? 1 : lt > ch ? 0 : -1 });
      chip('KeyError', RC + 250, 640, 60, C.red, C.white, pop(lt, ke)); chip('safe: returns None', RC - 250, 640, 44, C.leaf, C.white, pop(lt, g + 0.3));
    };
  });
  // 49 · sets
  scene(49, { man: pt }, (w, st, cue) => {
    const s = w('set'), k = w('keys'), sn = w('seen'); cue(s, 'pop', 0.5); cue(sn, 'sparkle', 0.5);
    return (lt) => {
      ctx.save(); ctx.globalAlpha = pop(lt, s); ctx.lineWidth = 8; ctx.setLineDash([26, 18]); ctx.strokeStyle = C.ink; rr(RC - 420, 330, 840, 260, 60); ctx.stroke(); ctx.restore();
      chip('set', RC - 300, 330, 44, C.ink, C.white, pop(lt, s));
      ['cat', 'dog', 'ant', 'bee'].forEach((n, i) => chip(n, RC - 270 + i * 180, 470, 46, [C.shirt, C.leaf, C.pink, C.red][i], C.white, pop(lt, k + i * 0.1)));
      chip('keys only, no values', RC, 680, 44, C.ink, C.white, pop(lt, k));
      chip('"have I seen this before?"', RC, 800, 50, C.yellow, C.ink, pop(lt, sn));
    };
  });
}

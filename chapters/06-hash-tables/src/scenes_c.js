// Scenes for lines 50-80: mistakes, uses, pros and cons, two practice challenges, recap, next chapter.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, chart, tick, cross, pointer, slotX, htable, hslot, kvCard, machine, pair, link, HGAP, ptr } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const COL = [C.shirt, C.leaf, C.red, C.pink];
  const ITEM = { ant: [0, 'ant', 'tiny'], cat: [3, 'cat', 'meow'], dog: [5, 'dog', 'woof'], bee: [6, 'bee', 'buzz'] };
  const tb = (names) => { const a = Array(7).fill(null); names.forEach((n) => { const [i, k, v] = ITEM[n]; a[i] = { k, v }; }); return a; };
  const SX = (i) => slotX(i, 7, HGAP, RC);
  const dash = (x, y, w, h, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.lineWidth = 8; ctx.setLineDash([26, 18]); ctx.strokeStyle = C.ink; rr(x, y, w, h, 50); ctx.stroke(); ctx.restore(); };
  const bx = (i, n, gap) => slotX(i, n, gap, RC);

  // 50 · mistake 1: list as a key
  scene(50, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), l = w('lists'), t = w('tuple'); cue(m, 'thud', 0.5); cue(l, 'thud', 0.4); cue(t, 'sparkle', 0.5);
    return (lt) => {
      chip('MISTAKE 1: a changeable key', RC, 210, 50, C.red, C.white, pop(lt, m));
      code(600, 300, ['d = {}', 'd[[1, 2]] = "x"   # TypeError', 'd[(1, 2)] = "x"   # OK'], { w: 860, fs: 36, upto: 1 + seg(lt, l - 0.3, l + 0.5) + seg(lt, t, t + 0.6), hl: lt > t ? 2 : lt > l ? 1 : -1 });
      chip('list: unhashable', 1690, 480, 34, C.red, C.white, pop(lt, l)); chip('tuple: OK', 1690, 600, 36, C.leaf, C.white, pop(lt, t));
    };
  });
  // 51 · mistake 2: not sorted
  scene(51, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const m = w('mistake'), s = w('sorted'), r = w('remembers'), n = w('never'); cue(m, 'thud', 0.5); cue(n, 'thud', 0.4);
    return (lt) => {
      chip('MISTAKE 2: expecting sorted order', RC, 210, 50, C.red, C.white, pop(lt, m));
      chip('inserted in this order:', RC, 380, 42, C.ink, C.white, pop(lt, r));
      ['dog', 'cat', 'ant'].forEach((k, i) => chip(k, RC - 220 + i * 220, 480, 60, COL[i], C.white, pop(lt, r + i * 0.2)));
      chip('sorted would be: ant, cat, dog', RC, 650, 42, C.ink, C.white, pop(lt, s));
      cross(RC + 520, 650, 1.3, pop(lt, n)); chip('never sorts them', RC, 790, 48, C.red, C.white, pop(lt, n));
    };
  });
  // 52 · mistake 3: missing key
  scene(52, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const m = w('mistake'), f = w('fail'), ms = w('missing'), ke = w('keyerror'); cue(m, 'thud', 0.5); cue(ke, 'thud', 0.6);
    return (lt) => {
      chip('MISTAKE 3: a lookup can fail', RC, 210, 50, C.red, C.white, pop(lt, m));
      htable(RC, 560, 7, tb(['cat', 'ant', 'dog']), { red: { 4: lt > ms } });
      kvCard(SX(4), 380, 'fox', '?', { sc: pop(lt, f), red: lt > ms });
      cross(SX(4) + 90, 330, 1.2, pop(lt, ms));
      chip('KeyError', RC, 850, 64, C.red, C.white, pop(lt, ke));
    };
  });
  // 53 · bonus mistake: average, not guaranteed
  scene(53, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const b = w('bonus'), av = w('average'), li = w('linear'), po = w('poor'); cue(b, 'thud', 0.5); cue(li, 'thud', 0.5);
    return (lt) => {
      chip('BONUS MISTAKE', RC - 300, 210, 50, C.red, C.white, pop(lt, b));
      chart(800, 330, 700, 380, 'linear', seg(lt, po, li + 0.8), C.red, lt > li ? 'O(n)' : '');
      chip('O(1) is an average, not a promise', RC, 850, 46, C.ink, C.yellow, pop(lt, av));
    };
  });

  // 54 · languages use them
  scene(54, { man: pt }, (w, st, cue) => {
    const e = w('everywhere'), v = w('variables'), a = w('attributes'); cue(v, 'pop', 0.5); cue(a, 'pop', 0.5);
    return (lt) => {
      chip('HASH TABLES ARE EVERYWHERE', RC, 210, 50, C.ink, C.white, pop(lt, e));
      pair(RC, 400, 'x', '5', pop(lt, v)); pair(RC, 570, 'name', '"Ana"', pop(lt, v + 0.3)); pair(RC, 740, 'user.age', '20', pop(lt, a));
      chip('variables', 1650, 480, 40, C.shirt, C.white, pop(lt, v)); chip('attributes', 1650, 740, 40, C.pink, C.white, pop(lt, a));
    };
  });
  // 55 · caches, counters, usernames
  scene(55, { man: pt }, (w, st, cue) => {
    const a = w('caches'), b = w('count'), c = w('username'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      Q.card('Caches: find saved results', RC, 350, null, pop(lt, a), C.shirt, 900); Q.card('Count visitors per page', RC, 530, null, pop(lt, b), C.leaf, 900); Q.card('Is this username taken?', RC, 710, null, pop(lt, c), C.pink, 900);
      tick(RC + 520, 345, 1, pop(lt, a + 0.4)); tick(RC + 520, 525, 1, pop(lt, b + 0.4)); tick(RC + 520, 705, 1, pop(lt, c + 0.4));
    };
  });
  // 56 · phrases that mean hash table
  scene(56, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('look'), b = w('seen'), p = w('probably'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(p, 'sparkle', 0.6);
    return (lt) => {
      chip('"look it up by name"', 830, 380, 40, C.shirt, C.white, pop(lt, a)); chip('"have I seen this before?"', 830, 560, 40, C.leaf, C.white, pop(lt, b));
      link(1130, 380, 1430, 460, fade(lt, p - 0.2, 0.4), C.ink, 0, 10); link(1130, 560, 1430, 490, fade(lt, p - 0.1, 0.4), C.ink, 0, 10);
      chip('HASH TABLE', 1660, 475, 50, C.yellow, C.ink, pop(lt, p));
    };
  });

  // 57 · speed
  scene(57, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const s = w('speed'), c = w('constant'), h = w('however'); cue(s, 'pop', 0.5); cue(h, 'pop', 0.5);
    return (lt) => {
      chip('ADVANTAGE: SPEED', RC, 200, 52, C.leaf, C.white, pop(lt, s));
      Q.curves(780, 290, 700, 380, [{ k: 'o1', label: 'hash table' }, { k: 'n', label: 'plain list' }], seg(lt, c - 0.5, c + 1.5));
      chip('same speed, however much data', RC, 840, 44, C.ink, C.yellow, pop(lt, h));
    };
  });
  // 58 · flexible keys
  scene(58, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const f = w('flexible'), s = w('strings'), n = w('numbers'), t = w('tuples'); cue(s, 'pop', 0.5); cue(n, 'pop', 0.5); cue(t, 'pop', 0.5);
    return (lt) => {
      chip('FLEXIBLE KEYS', RC, 210, 50, C.shirt, C.white, pop(lt, f));
      pair(RC - 100, 380, '"cat"', 'meow', pop(lt, s)); pair(RC - 100, 560, '42', 'Priya', pop(lt, n)); pair(RC - 100, 740, '(1, 2)', 'home', pop(lt, t));
      chip('string', 1680, 380, 40, C.leaf, C.white, pop(lt, s)); chip('number', 1680, 560, 40, C.pink, C.white, pop(lt, n)); chip('tuple', 1680, 740, 40, C.red, C.white, pop(lt, t));
    };
  });
  // 59 · downsides: memory, order
  scene(59, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const d = w('downsides'), m = w('memory'), s = w('sorted'); cue(d, 'thud', 0.5); cue(s, 'thud', 0.5);
    return (lt) => {
      chip('DOWNSIDES', RC, 200, 50, C.red, C.white, pop(lt, d));
      htable(RC, 450, 7, tb(['cat', 'ant', 'dog', 'bee']), { red: lt > m ? { 1: true, 2: true, 4: true } : {} });
      chip('empty slots use extra memory', RC, 720, 44, C.red, C.white, pop(lt, m));
      chip('keys are not in sorted order', RC - 60, 830, 44, C.ink, C.white, pop(lt, s)); cross(RC + 450, 830, 1.1, pop(lt, s));
    };
  });
  // 60 · worst case and resizing
  scene(60, { man: man({ mouth: 'flat', frown: true }) }, (w, st, cue) => {
    const wc = w('worst'), r = w('resizing'), o = w('occasional'); cue(wc, 'thud', 0.5); cue(r, 'thud', 0.5);
    return (lt) => {
      chip('MANY COLLISIONS  →  slow, O(n)', RC, 360, 54, C.red, C.white, pop(lt, wc));
      ['cat', 'dog', 'ant', 'bee', 'fox'].forEach((k, i) => chip(k, RC - 340 + i * 170, 480, 40, COL[i % 4], C.white, pop(lt, wc + 0.3 + i * 0.1)));
      chip('RESIZING  →  an expensive step now and then', RC, 700, 48, C.pink, C.white, pop(lt, r));
      chip('occasional', RC, 820, 44, C.ink, C.yellow, pop(lt, o));
    };
  });
  // 61 · when to use
  scene(61, { man: pt }, (w, st, cue) => {
    const a = w('lookup'), b = w('counting'), c = w('duplicates'), d = w('sorted'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5); cue(d, 'thud', 0.5);
    return (lt) => {
      Q.card('fast lookup by key', RC - 60, 290, null, pop(lt, a), C.leaf, 880); tick(RC + 440, 285, 1, pop(lt, a + 0.2));
      Q.card('counting things', RC - 60, 450, null, pop(lt, b), C.leaf, 880); tick(RC + 440, 445, 1, pop(lt, b + 0.2));
      Q.card('checking for duplicates', RC - 60, 610, null, pop(lt, c), C.leaf, 880); tick(RC + 440, 605, 1, pop(lt, c + 0.2));
      Q.card('need sorted data? pick another', RC - 60, 790, null, pop(lt, d), C.red, 880); cross(RC + 440, 785, 1, pop(lt, d + 0.2));
    };
  });

  // 62 · challenge one
  scene(62, { man: pt }, (w, st, cue) => {
    const t = w('target'), a = w('add'), n = w('numbers'); cue(t, 'pop', 0.5); cue(a, 'sparkle', 0.5);
    return (lt) => {
      chip('CHALLENGE 1: TWO SUM', RC, 210, 54, C.ink, C.yellow, pop(lt, 0.2));
      Q.row(RC, 470, [2, 7, 11, 15], { gap: 210, name: 'nums', idx: true, b: [{ hi: lt > a }, { hi: lt > a }, {}, {}].map((o, i) => ({ ...o, sc: pop(lt, n + i * 0.25 - 0.3) || 0.001 })) });
      chip('TARGET = 9', RC, 800, 60, C.shirt, C.white, pop(lt, t));
    };
  });
  // 63 · pause
  scene(63, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const p = w('pause'), h = w('hint'), pa = w('partner'); cue(p, 'pop', 0.5); cue(pa, 'pop', 0.5);
    return (lt) => {
      Q.pauseIcon(RC, 380, 1.8, pop(lt, p)); chip('PAUSE AND TRY IT', RC, 590, 56, C.ink, C.white, pop(lt, p + 0.2));
      chip('HINT: what partner does each number need?', RC, 760, 44, C.yellow, C.ink, pop(lt, h));
    };
  });
  // 64 · every pair vs one pass
  scene(64, { man: pt }, (w, st, cue) => {
    const sl = w('slow'), sq = w('squared'), h = w('hash'); cue(sl, 'thud', 0.5); cue(h, 'sparkle', 0.5);
    return (lt) => {
      const y = 600, g = 210;
      Q.row(RC, y, [2, 7, 11, 15], { gap: g, name: null, s: 0.8 });
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const p = seg(lt, sl + (i * 3 + j) * 0.08, sl + 0.5 + (i * 3 + j) * 0.08); if (p <= 0) continue; const x0 = bx(i, 4, g), x1 = bx(j, 4, g), h2 = 60 + (j - i) * 50; ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x0, y - 66); ctx.quadraticCurveTo((x0 + x1) / 2, y - 66 - h2 * 2, x0 + (x1 - x0) * p, y - 66 - Math.sin(p * Math.PI / 2) * 0); ctx.stroke(); ctx.restore(); }
      chip('check every pair: O(n²)', RC, 230, 54, C.red, C.white, pop(lt, sl));
      chip('hash table: one pass, O(n)', RC, 830, 54, C.leaf, C.white, pop(lt, h));
    };
  });
  // 65 · the algorithm
  scene(65, { man: pt }, (w, st, cue) => {
    const e = w('empty'), pa = w('partner'), ifw = w('if'), os = w('otherwise'), s = w('store'); cue(e, 'pop', 0.4); cue(os, 'pop', 0.4);
    return (lt) => {
      const hl = lt > s ? 5 : lt > ifw ? 3 : lt > pa ? 2 : lt > e ? 0 : -1;
      code(600, 230, ['seen = {}', 'for i in range(len(nums)):', '    need = target - nums[i]', '    if need in seen:', '        return [seen[need], i]', '    seen[nums[i]] = i'], { w: 920, fs: 34, upto: 6 * seg(lt, 0.2, 1.6), hl });
      if (lt > e) chip('seen: memory', 1700, 330, 34, C.shirt, C.white, pop(lt, e)); 
      if (lt > pa) chip('need: partner', 1700, 450, 34, C.pink, C.white, pop(lt, pa));
      if (lt > s) chip('store number', 1700, 570, 34, C.leaf, C.white, pop(lt, s));
    };
  });
  // 66 · step at two
  scene(66, { man: pt }, (w, st, cue) => {
    const sv = w('seven'), s = w('store'), z = w('zero'); cue(sv, 'pop', 0.5); cue(s, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 340, [2, 7, 11, 15], { gap: 210, name: 'nums', idx: true, b: [{ hi: true }, {}, {}, {}] });
      ptr(bx(0, 4, 210), 500, 'now', C.red, 1, true);
      chip('need 7  →  not in seen', RC, 700, 50, C.red, C.white, pop(lt, sv));
      chip(lt > s ? 'seen = { 2: 0 }' : 'seen = { }', RC, 830, 56, C.ink, C.yellow, 1);
    };
  });
  // 67 · step at seven, found
  scene(67, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const t = w('two'), z = w('zero'), an = w('answer'); cue(t, 'pop', 0.5); cue(an, 'sparkle', 0.6);
    return (lt) => {
      Q.row(RC, 340, [2, 7, 11, 15], { gap: 210, name: 'nums', idx: true, b: [{ hi: lt > z }, { hi: lt > z }, {}, {}] });
      ptr(bx(1, 4, 210), 500, 'now', C.red, 1, true);
      chip('need 2  →  found in seen at index 0', RC, 700, 46, C.leaf, C.white, pop(lt, t)); tick(RC + 520, 700, 1, pop(lt, t + 0.3));
      chip('answer: indexes 0 and 1', RC, 830, 56, C.yellow, C.ink, pop(lt, an));
    };
  });
  // 68 · complexity of two sum
  scene(68, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const o = w('once'), t = w('total'), e = w('extra'); cue(t, 'pop', 0.5); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('each number visited once', RC, 230, 48, C.ink, C.white, pop(lt, o));
      Q.table(RC - 450, 340, [['total time', 'O(n)', C.leaf], ['extra space', 'O(n)', C.shirt]], [pop(lt, t), pop(lt, e)], { w: 900, rh: 120 });
    };
  });

  // 69 · challenge two
  scene(69, { man: pt }, (w, st, cue) => {
    const l = w('list'), tw = w('twice'); cue(tw, 'sparkle', 0.5);
    return (lt) => {
      chip('CHALLENGE 2: FIRST DUPLICATE', RC, 210, 54, C.ink, C.yellow, pop(lt, 0.2));
      Q.row(RC, 480, [3, 1, 4, 1, 5], { gap: 190, name: 'list', idx: true, b: [{ sc: pop(lt, l) || 0.001 }, { hi: lt > tw, sc: pop(lt, l + 0.2) || 0.001 }, { sc: pop(lt, l + 0.4) || 0.001 }, { hi: lt > tw, sc: pop(lt, l + 0.6) || 0.001 }, { sc: pop(lt, l + 0.8) || 0.001 }] });
      chip('which value appears twice, first?', RC, 820, 46, C.shirt, C.white, pop(lt, tw));
    };
  });
  // 70 · pause, a set remembers
  scene(70, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const p = w('pause'), s = w('set'), sn = w('seen'); cue(p, 'pop', 0.5); cue(s, 'pop', 0.5);
    return (lt) => {
      Q.pauseIcon(RC - 320, 400, 1.5, pop(lt, p)); chip('PAUSE AND THINK', RC - 320, 570, 44, C.ink, C.white, pop(lt, p));
      dash(RC + 40, 270, 600, 330, pop(lt, s)); chip('set', RC + 140, 270, 44, C.ink, C.white, pop(lt, s));
      ['3', '1', '4'].forEach((k, i) => chip(k, RC + 160 + i * 150, 440, 64, COL[i], C.white, pop(lt, sn + i * 0.15)));
      chip('"have I seen it?"', RC + 340, 700, 44, C.yellow, C.ink, pop(lt, sn));
    };
  });
  // 71 · walk the list, add to set
  scene(71, { man: pt }, (w, st, cue) => {
    const t = w('three'), o = w('one'), f = w('four'), a0 = w('add', 0), a1 = w('add', 1), a2 = w('add', 2); cue(a0, 'pop', 0.4); cue(a1, 'pop', 0.4); cue(a2, 'pop', 0.4);
    return (lt) => {
      const cur = lt > f ? 2 : lt > o ? 1 : 0;
      Q.row(RC, 290, [3, 1, 4, 1, 5], { gap: 190, name: 'list', idx: true, b: [0, 1, 2, 3, 4].map((i) => ({ hi: lt > t && cur === i })) });
      ptr(bx(cur, 5, 190), 470, 'now', C.red, pop(lt, t), true);
      dash(RC - 500, 640, 800, 230); chip('set', RC - 420, 640, 44, C.ink, C.white, 1);
      [[a0, '3'], [a1, '1'], [a2, '4']].forEach(([a, k], i) => chip(k, RC - 380 + i * 200, 770, 70, COL[i], C.white, pop(lt, a)));
    };
  });
  // 72 · duplicate found
  scene(72, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const n = w('next'), al = w('already'), d = w('duplicate'), s = w('stop'); cue(al, 'sparkle', 0.5); cue(s, 'thud', 0.4);
    return (lt) => {
      Q.row(RC, 290, [3, 1, 4, 1, 5], { gap: 190, name: 'list', idx: true, b: [{}, {}, {}, { hi: lt > al }, {}] });
      ptr(bx(3, 5, 190), 470, 'now', C.red, pop(lt, n), true);
      dash(RC - 500, 640, 800, 230); chip('set', RC - 420, 640, 44, C.ink, C.white, 1);
      ['3', '1', '4'].forEach((k, i) => { const x = RC - 380 + i * 200; if (i === 1 && lt > al) { ctx.save(); ctx.translate(x, 770); circle(0, 0, 62, C.yellow); ctx.restore(); } chip(k, x, 770, 70, i === 1 && lt > al ? C.yellow : COL[i], i === 1 && lt > al ? C.ink : C.white, 1); });
      chip('duplicate: 1', 1690, 770, 46, C.leaf, C.white, pop(lt, d)); tick(1690, 690, 1, pop(lt, d + 0.2));
    };
  });
  // 73 · complexity of the duplicate check
  scene(73, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const c = w('constant'), wo = w('without'); cue(c, 'pop', 0.5); cue(wo, 'pop', 0.5);
    return (lt) => {
      chip('each check: O(1)', RC, 230, 50, C.ink, C.white, pop(lt, c));
      Q.table(RC - 450, 340, [['with a set', 'O(n)', C.leaf], ['compare every pair', 'O(n²)', C.red]], [pop(lt, c + 0.3), pop(lt, wo)], { w: 900, rh: 120 });
      chip('time and space for the set: O(n)', RC, 700, 44, C.shirt, C.white, pop(lt, c + 0.6));
    };
  });

  // 74 · recap: key/value inside an array
  scene(74, { man: pt }, (w, st, cue) => {
    const r = w('recap'), k = w('key'), a = w('array'); cue(r, 'pop', 0.5);
    return (lt) => {
      chip('RECAP', RC, 200, 60, C.ink, C.yellow, pop(lt, r));
      pair(RC, 360, 'key', 'value', pop(lt, k));
      htable(RC, 640, 7, tb(['cat', 'ant', 'dog', 'bee']), { name: 'array', fa: pop(lt, a), sc: (i) => pop(lt, a + i * 0.06) });
    };
  });
  // 75 · hash function -> index
  scene(75, { man: pt }, (w, st, cue) => {
    const f = w('function'), i = w('index'), j = w('jump'); cue(f, 'pop', 0.5); cue(j, 'zip', 0.5);
    return (lt) => {
      chip('"cat"', 740, 470, 64, C.shirt, C.white, pop(lt, 0.2)); link(840, 470, 950, 470, fade(lt, 0.4, 0.3), C.ink, 0, 10);
      machine(1170, 470, pop(lt, f), lt); link(1390, 470, 1490, 470, fade(lt, i - 0.2, 0.3), C.ink, 0, 10);
      hslot(1640, 470, 3, { s: 0.9, sc: pop(lt, i), hi: lt > j, item: { k: 'cat', v: 'meow' } });
      chip('index = slot 3', 1640, 700, 40, C.ink, C.white, pop(lt, i)); chip('straight to the right slot', RC, 840, 46, C.leaf, C.white, pop(lt, j));
    };
  });
  // 76 · collisions fixed two ways
  scene(76, { man: man() }, (w, st, cue) => {
    const c = w('collision'), ch = w('chaining'), o = w('open'); cue(c, 'thud', 0.5); cue(ch, 'pop', 0.5); cue(o, 'pop', 0.5);
    return (lt) => {
      kvCard(RC - 100, 300, 'dog', 'woof', { sc: pop(lt, 0.3) }); kvCard(RC + 100, 300, 'bee', 'buzz', { sc: pop(lt, 0.5), red: lt > c });
      chip('COLLISION', RC, 450, 62, C.red, C.white, pop(lt, c));
      chip('chaining: a list in the slot', RC - 330, 700, 42, C.shirt, C.white, pop(lt, ch)); chip('open addressing: next free slot', RC + 250, 820, 42, C.leaf, C.white, pop(lt, o));
    };
  });
  // 77 · average vs worst
  scene(77, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('average'), wc = w('worst'); cue(a, 'pop', 0.5); cue(wc, 'thud', 0.5);
    return (lt) => {
      Q.table(RC - 450, 330, [['average case', 'O(1)', C.leaf], ['worst case', 'O(n)', C.red]], [pop(lt, a), pop(lt, wc - 0.5)], { w: 900, rh: 130 });
      chip('lookup, insert and delete', RC, 220, 48, C.ink, C.white, pop(lt, 0.3));
    };
  });
  // 78 · shorts
  scene(78, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const s = w('seven'), f = w('function'), c = w('collisions'); cue(s, 'pop', 0.6); cue(f, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('7 SHORTS THIS WEEK', RC, 230, 50, C.ink, C.yellow, pop(lt, 0.2));
      ['Hash table', 'Hash func', 'Collisions', 'Chaining', 'Two sum', 'Set vs map', 'Race'].forEach((t, i) => phone2(slotX(i, 7, 190, RC), 520, (i === 1 && lt > f) || (i === 2 && lt > c) ? 1.05 : 0.85, t, COL[i % 4], pop(lt, 0.3 + i * 0.1)));
      chip('what a hash function is', 900, 790, 42, C.shirt, C.white, pop(lt, f)); chip('hash collisions', 1470, 790, 42, C.red, C.white, pop(lt, c));
    };
  });
  function phone2(x, y, s, label, col, a) { Q.phone(x, y, s, label, col, a); }
  // 79 · next: recursion
  scene(79, { man: pt }, (w, st, cue) => {
    const r = w('recursion'), f = w('function'), it = w('itself'); cue(r, 'pop', 0.6); cue(it, 'sparkle', 0.6);
    return (lt) => {
      chip('NEXT: CHAPTER 7 · RECURSION', RC, 220, 50, C.ink, C.white, pop(lt, 0.4));
      [520, 420, 320, 220, 120].forEach((s, i) => { const a = pop(lt, f + i * 0.35); if (a <= 0) return; ctx.save(); ctx.translate(RC, 560); ctx.scale(a, a); rr(-s / 2 - 40, -s / 2 - 10, s + 80, s - 10, 36); ctx.fillStyle = [C.shirt, C.leaf, C.pink, C.red, C.yellow][i]; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); });
      chip('a function calls itself', RC, 875, 46, C.yellow, C.ink, pop(lt, it));
    };
  });
  // 80 · subscribe
  scene(80, { man: (lt) => ({ arm: M.wave, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'sparkle', 0.7);
    return (lt) => { bigText('SUBSCRIBE', RC, 400, 160, C.yellow, -0.03, pop(lt, a)); chip('@codingtrickes', RC, 620, 64, C.ink, C.white, pop(lt, a + 0.2)); chip('see you in the next lesson', RC, 800, 46, C.shirt, C.white, pop(lt, a + 0.6)); };
  });
}

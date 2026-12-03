// Scenes for lines 29-53: looping, searching, inserting, deleting, fixed vs dynamic arrays.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneB(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { V, RC, pop, fade, row, txt, chip, code, chart, pointer, tick, cross, slotX } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const G = 175;                                // gap for the 8-slot insert/delete rows
  const R8 = RC - 40, sx = (i) => slotX(i, 8, G, R8);
  const ghost = (i, y = 540, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([14, 12]); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; rr(sx(i) - 75, y - 75, 150, 150, 22); ctx.stroke(); ctx.restore(); };
  const frame8 = (y, name = 'marks') => K.arrayFrame(y, 8, G, name, 1, R8);

  // 29 · visit every element
  scene(29, { man: man() }, (w, st, cue) => {
    const a = w('visit'), b = w('add'); cue(b, 'pop', 0.5);
    return (lt, d) => {
      const p = clamp((lt - a) / (d - a - 0.5)), i = Math.min(4, Math.floor(p * 5)), sums = [85, 177, 255, 319, 409];
      Q.row(RC, 520, V, { idx: true, b: V.map((_, k) => ({ hi: lt > a && k === i })) });
      if (lt > a) pointer(slotX(i, 5, 190, RC), 390, '', C.red, 1);
      chip('total = ' + (lt > a ? sums[i] : 0), RC, 800, 60, C.ink, C.yellow, pop(lt, 0.4));
    };
  });
  // 30 · loop code
  scene(30, {}, (w, st, cue) => {
    const a = w('zero'), b = w('end');
    return (lt, d) => {
      const p = clamp((lt - a) / (b - a)), i = Math.min(4, Math.floor(p * 5));
      code(110, 250, ['total = 0', 'for i in range(5):', '    total += marks[i]'], { w: 820, hl: lt > a ? 2 : 1, upto: 3 * fade(lt, 0.1, 0.6) });
      Q.row(1440, 540, V, { gap: 150, s: 0.8, idx: true, b: V.map((_, k) => ({ hi: lt > a && k === i })) });
      if (lt > a) chip('i = ' + i, slotX(i, 5, 150, 1440), 330, 38, C.red, C.white, 1);
    };
  });
  // 31 · O(n)
  scene(31, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('o', 0), b = w('linear'); cue(b, 'pop', 0.5);
    return (lt) => { chart(RC - 220, 260, 620, 420, 'linear', eio(seg(lt, 0.3, 2.2)), C.red, 'O(n)'); chip('LINEAR TIME', RC + 470, 330, 40, C.ink, C.yellow, pop(lt, b)); bigText('O(n)', RC + 470, 470, 120, C.red, 0, pop(lt, b)); };
  });
  // 32 · find 78
  scene(32, { man: { mouth: 'flat', brow: 0.7, look: 1 } }, (w, st, cue) => {
    const a = w('seventy'), b = w('where'); cue(a, 'pop', 0.5);
    return (lt) => { Q.row(RC, 560, V, { idx: true }); chip('is 78 in here?', RC, 260, 56, C.ink, C.yellow, pop(lt, a)); K.qmark(RC + 480, 380, pop(lt, b), 1); };
  });
  // 33 · linear search
  scene(33, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const t = [w('first'), w('second'), w('third')]; t.forEach((x) => cue(x, 'tock', 0.7));
    return (lt) => {
      const k = lt > t[2] ? 2 : lt > t[1] ? 1 : lt > t[0] ? 0 : -1;
      Q.row(RC, 560, V, { idx: true, b: V.map((_, i) => ({ hi: i === 2 && lt > t[2] + 0.2, red: i < 2 && lt > t[i] + 0.2 })) });
      if (k >= 0) pointer(slotX(k, 5, 190, RC), 410, 'check', C.red, 1);
      [0, 1].forEach((i) => cross(slotX(i, 5, 190, RC), 760, 1, pop(lt, t[i] + 0.25))); tick(slotX(2, 5, 190, RC), 760, 1.2, pop(lt, t[2] + 0.25));
      chip('LINEAR SEARCH', RC, 230, 50, C.ink, C.white, pop(lt, 0.2));
    };
  });
  // 34 · worst case
  scene(34, {}, (w, st, cue) => {
    const a = w('worst'), b = w('all'), c = w("that's"); cue(c, 'pop', 0.5);
    const vals = [85, 92, 78, 64, 90, 71, 56, 88];
    return (lt, d) => {
      const p = clamp((lt - a) / (c - a)), k = Math.min(7, Math.floor(p * 8));
      row(960, 500, vals, { gap: 200, s: 0.95, idx: true, name: 'marks', b: vals.map((_, i) => ({ red: lt > a && i < k })) });
      if (lt > a) pointer(slotX(k, 8, 200, 960), 370, '', C.red, 1);
      chip('looking for 99 …', 960, 230, 50, C.ink, C.white, pop(lt, 0.2)); chip('checked ' + (lt > a ? k + 1 : 0) + ' of n', 960, 790, 52, C.red, C.white, pop(lt, a));
      if (lt > c) bigText('O(n)', 960, 890, 100, C.red, 0, pop(lt, c));
    };
  });
  // 35 · binary search teaser
  scene(35, { man: man() }, (w, st, cue) => {
    const a = w('sorted'), b = w('faster'), c = w('later'); cue(b, 'pop', 0.5);
    const sv = [12, 25, 37, 48, 60, 71, 90];
    return (lt) => {
      Q.row(RC, 520, sv, { gap: 150, s: 0.8, name: 'sorted', b: sv.map((_, i) => ({ hi: i === 3 && lt > b, sc: lt > b && i > 3 ? 0.85 : 1 })) });
      chip('SORTED → BINARY SEARCH', RC, 260, 46, C.ink, C.yellow, pop(lt, a)); chip('O(log n)', RC, 780, 60, C.leaf, C.white, pop(lt, b)); chip('coming in a later lesson', RC, 890, 36, C.shirt, C.white, pop(lt, c));
    };
  });

  // insert animation helpers: boxes 0..4 in an 8-slot row; box k (2..4) shifts right by 1 in order 4,3,2
  const VI = [85, 92, 78, 64, 90];
  const insRow = (lt, shiftP, dropP, startGhost = true) => {
    frame8(540);
    for (let i = 5; i < 8; i++) ghost(i, 540, 0.5);
    VI.forEach((v, i) => {
      let off = 0, hi = false;
      if (i >= 2) { const j = 4 - i, sp = clamp((shiftP - j / 3) * 3); off = eio(sp); hi = sp > 0 && sp < 1; }
      K.box(sx(i + off), 540, { val: v, hi, idx: undefined });
    });
    if (dropP > 0) { const y = lerp(250, 540, eo(clamp(dropP))); K.box(sx(2), y, { val: 70, hi: true, sc: clamp(dropP * 3) }); }
    for (let i = 0; i < 8; i++) txt(String(i), sx(i), 700, 36, C.ink, { a: 0.55 });
  };
  // 36 · insert a new value
  scene(36, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('insert');
    return (lt) => { frame8(560); for (let i = 5; i < 8; i++) ghost(i, 560, 0.5); VI.forEach((v, i) => K.box(sx(i), 560, { val: v })); K.box(R8, 330 + Math.sin(lt * 3) * 10, { val: 70, hi: true, sc: pop(lt, a) }); chip('INSERT  70', R8, 215, 46, C.ink, C.yellow, pop(lt, a)); };
  });
  // 37 · insert at the end
  scene(37, { man: man() }, (w, st, cue) => {
    const a = w('free'), b = w('writes'), c = w('step'); cue(b, 'plop', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      frame8(560); for (let i = 6; i < 8; i++) ghost(i, 560, 0.5); VI.forEach((v, i) => K.box(sx(i), 560, { val: v })); ghost(5, 560, lt < b ? 1 : 0);
      if (lt > a) { ctx.save(); ctx.globalAlpha = 0.9; chip('free box', sx(5), 400, 34, C.leaf, C.white, pop(lt, a)); ctx.restore(); }
      if (lt > b) K.box(sx(5), lerp(300, 560, eo(clamp((lt - b) / 0.35))), { val: 70, hi: true });
      chip('1 step  =  O(1)', RC, 800, 56, C.leaf, C.white, pop(lt, c));
    };
  });
  // 38 · insert in the middle
  scene(38, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('middle'), b = w('index'); cue(a, 'pop', 0.5);
    return (lt) => { frame8(560); for (let i = 5; i < 8; i++) ghost(i, 560, 0.5); VI.forEach((v, i) => K.box(sx(i), 560, { val: v, hi: i === 2 && lt > b, idx: undefined })); for (let i = 0; i < 8; i++) txt(String(i), sx(i), 700, 36, C.ink, { a: 0.55 });
      pointer(sx(2), 400, 'insert 70 here', C.red, pop(lt, a)); };
  });
  // 39 · no empty space
  scene(39, { man: man({ frown: true, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('packed'), b = w('empty'), c = w('room'); cue(b, 'thud', 0.5);
    return (lt) => {
      K.arrayFrame(540, 5, G, 'marks', 1, sx(2));
      VI.forEach((v, i) => K.box(sx(i), 540, { val: v }));
      for (let i = 5; i < 8; i++) K.box(sx(i), 540, { mode: 'mem', sc: pop(lt, b + (i - 5) * 0.1), val: '' });
      chip('other data', sx(6), 400, 36, C.xnavy, C.cyan, pop(lt, b)); chip('NO EMPTY SPACE', RC, 800, 54, C.red, C.white, pop(lt, b)); chip('make room!', RC, 240, 50, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 40 · shift right, last one first
  scene(40, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('shift'), b = w('last'); cue(a, 'slide', 0.5);
    return (lt, d) => { insRow(lt, eio(clamp((lt - a) / (d - a - 0.3))), 0); chip('shift right  →', RC, 230, 50, C.ink, C.yellow, pop(lt, a)); if (lt > b) chip('start from the last', RC, 800, 44, C.ink, C.white, pop(lt, b)); };
  });
  // 41 · place the new value
  scene(41, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('place'); cue(a + 0.2, 'plop', 0.6);
    return (lt) => { insRow(lt, 1, eo(seg(lt, a - 0.1, a + 0.6))); if (lt > a + 0.7) chip('done: 70 is at index 2', RC, 800, 48, C.leaf, C.white, pop(lt, a + 0.7)); };
  });
  // 42 · insert at the start: everything moves
  scene(42, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('start'), b = w('move'), c = w('worst'); cue(b, 'slide', 0.5); cue(c, 'pop', 0.5);
    return (lt, d) => {
      frame8(540); for (let i = 6; i < 8; i++) ghost(i, 540, 0.5); ghost(5, 540, 0.5);
      const p = eio(clamp((lt - b) / 1.3));
      VI.forEach((v, i) => { const q = clamp((p - (4 - i) * 0.12) / 0.5); K.box(sx(i + eio(q)), 540, { val: v, hi: q > 0 && q < 1 }); });
      if (lt > b + 1.2) K.box(sx(0), lerp(280, 540, eo(clamp((lt - b - 1.2) / 0.35))), { val: 70, hi: true });
      chip('insert at index 0', RC, 230, 48, C.ink, C.white, pop(lt, a)); chip('all n elements move', RC, 800, 50, C.red, C.white, pop(lt, b + 0.5)); if (lt > c) bigText('O(n)', RC + 480, 830, 90, C.red, 0, pop(lt, c));
    };
  });

  // delete row helpers (5 boxes in an 8-slot row)
  // 43 · delete intro
  scene(43, { man: man() }, (w, st, cue) => { const a = w('deleting'); return (lt) => { frame8(560); for (let i = 5; i < 8; i++) ghost(i, 560, 0.5); VI.forEach((v, i) => K.box(sx(i), 560, { val: v })); chip('DELETE', RC, 250, 60, C.red, C.white, pop(lt, a)); txt('works the same way, in reverse', RC, 820, 44, C.ink, { a: fade(lt, 1) }); }; });
  // 44 · remove index 2
  scene(44, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('remove'), b = w('hole'); cue(a + 0.2, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      frame8(560); for (let i = 5; i < 8; i++) ghost(i, 560, 0.5);
      VI.forEach((v, i) => { if (i === 2) { if (lt < a + 0.15) K.box(sx(i), 560, { val: v, hi: lt > a }); return; } K.box(sx(i), 560, { val: v }); });
      if (lt > a) { ctx.save(); ctx.globalAlpha = 1 - fade(lt, a + 0.2, 0.4); K.box(sx(2), 560 - 130 * eo(clamp((lt - a) / 0.5)), { val: 78, red: true }); ctx.restore(); }
      ghost(2, 560, lt > a + 0.3 ? 1 : 0); chip('remove index 2', RC, 250, 50, C.red, C.white, pop(lt, a)); chip('a hole!', sx(2), 750, 44, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 45 · shift left
  scene(45, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('shifts'); cue(a, 'slide', 0.5);
    return (lt, d) => {
      frame8(560); for (let i = 4; i < 8; i++) ghost(i, 560, 0.5);
      const p = eio(clamp((lt - a + 0.2) / (d - a - 0.4)));
      [0, 1, 3, 4].forEach((i) => { let off = 0, hi = false; if (i >= 3) { const j = i - 3, sp = clamp((p - j * 0.45) / 0.55); off = -eio(sp); hi = sp > 0 && sp < 1; } K.box(sx(i + off), 560, { val: VI[i], hi }); });
      chip('shift left  ←', RC, 250, 50, C.ink, C.yellow, pop(lt, a - 0.3));
    };
  });
  // 46 · n - 1 moves
  scene(46, { man: man({ frown: true }) }, (w, st, cue) => {
    const a = w('worst'), b = w('minus'), c = w('o', 1); cue(b, 'pop', 0.5);
    return (lt) => { Q.row(RC, 520, [64, 90, 71, 56, 88], { gap: 190, name: null }); for (let i = 0; i < 4; i++) K.jump(slotX(i + 1, 5, 190, RC), 400, slotX(i, 5, 190, RC), 400, clamp((lt - b - i * 0.15) * 2.5), C.red, 70);
      chip('n − 1 moves', RC, 800, 60, C.red, C.white, pop(lt, b)); chip('delete from start or middle   (n elements)', RC, 250, 46, C.ink, C.white, pop(lt, a)); bigText('O(n)', RC + 600, 880, 90, C.red, 0, pop(lt, c)); };
  });
  // 47 · delete the last
  scene(47, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('forget'), b = w('that', 0); cue(a, 'pop', 0.5);
    return (lt) => { frame8(560); for (let i = 4; i < 8; i++) ghost(i, 560, 0.5); [0, 1, 2, 3].forEach((i) => K.box(sx(i), 560, { val: VI[i] }));
      ctx.save(); ctx.globalAlpha = 1 - fade(lt, a, 0.5); K.box(sx(4), 560 - 60 * fade(lt, a, 0.5), { val: 90, red: lt > a - 0.3 }); ctx.restore();
      chip('just forget the last one', RC, 250, 46, C.ink, C.white, pop(lt, a - 0.6)); chip('O(1)', RC, 800, 70, C.leaf, C.white, pop(lt, b + 0.6)); };
  });

  // 48 · fixed size
  scene(48, { }, (w, st, cue) => {
    const a = w('fixed'), b = w('classic'); cue(a, 'pop', 0.5);
    return (lt) => {
      code(110, 260, ['int marks[5];', '', '// size 5, fixed forever'], { w: 780, hl: 0, fs: 38 });
      Q.row(1440, 520, V, { gap: 150, s: 0.8, name: 'size = 5', idx: true });
      chip('FIXED SIZE', 1440, 250, 54, C.red, C.white, pop(lt, a));
    };
  });
  // 49 · neighbours
  scene(49, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('side'), b = w('belong'); cue(b, 'thud', 0.5);
    return (lt) => {
      K.arrayFrame(540, 5, 160, 'marks', 1, 900); V.forEach((v, i) => K.box(slotX(i, 5, 160, 900), 540, { val: v, s: 0.9 }));
      for (let i = 0; i < 3; i++) K.box(1220 + (i + 1) * 160, 540, { mode: 'mem', s: 0.9, sc: pop(lt, a + 0.4 + i * 0.1) });
      chip('other data', 1540, 400, 40, C.xnavy, C.cyan, pop(lt, b)); K.arrow(1120, 700, 200, 0, fade(lt, b)); K.redX(1300, 700, 0.2, fade(lt, b + 0.2)); chip('no room to grow!', 1180, 830, 46, C.red, C.white, pop(lt, b));
    };
  });
  // 50 · what do Python lists etc do
  scene(50, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const a = w('python'), b = w('arraylist'), c = w('vectors'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { chip('Python list', RC, 300, 60, C.shirt, C.white, pop(lt, a)); chip('Java ArrayList', RC, 460, 60, C.red, C.white, pop(lt, b)); chip('C++ vector', RC, 620, 60, C.leaf, C.white, pop(lt, c)); K.qmark(RC + 480, 780, pop(lt, w('room'), 0.3), 1); chip('what happens when full?', RC, 810, 44, C.ink, C.yellow, pop(lt, w('room'))); };
  });
  // 51 · dynamic array
  scene(51, { }, (w, st, cue) => {
    const a = w('dynamic'), b = w('larger'), c = w('double'), d = w('differs'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      txt('full', 400, 190, 46, C.red, { a: fade(lt, a) }); Q.row(960, 330, [85, 92, 78, 64], { gap: 190, s: 0.85, name: 'old block' });
      if (lt > b) { Q.row(960, 700, ['', '', '', '', '', '', '', ''], { gap: 190, s: 0.85, name: 'new block', fa: pop(lt, b) }); K.arrow(960, 520, 160, Math.PI / 2, fade(lt, b)); }
      if (lt > c) chip('≈ 2× bigger', 1560, 520, 50, C.ink, C.yellow, pop(lt, c)); if (lt > d) chip('growth factor varies by language', 960, 880, 38, C.shirt, C.white, pop(lt, d));
    };
  });
  // 52 · copy every element
  scene(52, { }, (w, st, cue) => {
    const a = w('copies'), b = w('frees'); cue(a, 'slide', 0.5);
    return (lt) => {
      const old = [85, 92, 78, 64];
      ctx.save(); ctx.globalAlpha = 1 - fade(lt, b, 0.5); Q.row(960, 330, old, { gap: 190, s: 0.85, name: 'old block' }); ctx.restore();
      Q.row(960, 700, ['', '', '', '', '', '', '', ''], { gap: 190, s: 0.85, name: 'new block' });
      old.forEach((v, i) => { const p = eio(clamp((lt - a - i * 0.35) / 0.5)); if (p > 0) { K.box(slotX(i, 8, 190, 960), 700, { val: v, s: 0.85, sc: p }); } });
      old.forEach((v, i) => { const p = clamp((lt - a - i * 0.35) / 0.5); if (p > 0 && p < 1) K.jump(slotX(i, 4, 190, 960), 330, slotX(i, 8, 190, 960), 700, p, C.yellow, 40); });
      chip('copy each element', 960, 140, 46, C.ink, C.yellow, pop(lt, a - 0.2)); if (lt > b) chip('old block freed', 1500, 330, 42, C.red, C.white, pop(lt, b));
    };
  });
  // 53 · amortized O(1)
  scene(53, { }, (w, st, cue) => {
    const a = w('slow'), b = w('average'), c = w('amortized'); cue(c, 'pop', 0.5);
    const costs = [1, 2, 3, 1, 5, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1];
    return (lt, d) => {
      const n = Math.floor(clamp((lt - 0.4) / (b - 0.8)) * 16);
      rr(260, 200, 1400, 600, 36); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
      line([[330, 260], [330, 740], [1600, 740]], C.ink, 7); txt('cost of each append', 330, 235, 34, C.ink, { w: 800, align: 'left' }); txt('append number →', 1600, 780, 30, C.ink, { w: 800, align: 'right' });
      costs.forEach((cst, i) => { if (i >= n) return; const h = cst * 48, big = cst > 1; rr(360 + i * 78, 740 - h, 56, h, 8); ctx.fillStyle = big ? C.red : C.leaf; ctx.fill(); });
      if (lt > a) chip('rare copy', 960, 330, 36, C.red, C.white, pop(lt, a));
      if (lt > b) { ctx.save(); ctx.setLineDash([22, 14]); line([[340, 700], [1600, 700]], C.shirt, 8); ctx.restore(); chip('average ≈ constant', 1330, 640, 40, C.shirt, C.white, pop(lt, b)); }
      if (lt > c) chip('amortized O(1)', 960, 880, 62, C.ink, C.yellow, pop(lt, c));
    };
  });
}

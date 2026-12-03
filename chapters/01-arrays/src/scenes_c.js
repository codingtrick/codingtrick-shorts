// Scenes for lines 54-86: 2D arrays, mistakes, summary, uses, pros/cons, practice, recap.
import { bigText, rr, circle, line, rnd } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { V, RC, pop, fade, txt, chip, code, tick, cross, pointer, slotX } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const card = (text, x, y, n, sc, col = C.shirt, w = 840) => {
    if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    rr(-w / 2, -54, w, 108, 30); ctx.fillStyle = '#D9D2C3'; ctx.fill(); rr(-w / 2, -62, w, 108, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    if (n != null) { circle(-w / 2 + 70, -8, 40, col); txt(String(n), -w / 2 + 70, -5, 46, C.white, {}); }
    txt(text, -w / 2 + (n != null ? 130 : 40), -8, 44, C.ink, { align: 'left', w: 800 }); ctx.restore();
  };
  // grid of cells (rows x cols); cell size cs; o = { vals(r,c), fill(r,c), hi: [[r,c]], a }
  const grid = (cx, cy, R, Cc, cs, o = {}) => {
    const x0 = cx - (Cc * cs) / 2, y0 = cy - (R * cs) / 2;
    for (let r = 0; r < R; r++) for (let c = 0; c < Cc; c++) {
      const s = o.pop ? o.pop(r, c) : 1; if (s <= 0) continue; const hi = o.hi && o.hi.some(([a, b]) => a === r && b === c);
      ctx.save(); ctx.translate(x0 + c * cs + cs / 2, y0 + r * cs + cs / 2); ctx.scale(s, s);
      rr(-cs / 2 + 3, -cs / 2 + 3, cs - 6, cs - 6, cs * 0.14); ctx.fillStyle = hi ? C.yellow : (o.fill ? o.fill(r, c) : C.white); ctx.fill(); ctx.lineWidth = hi ? 8 : 5; ctx.strokeStyle = C.ink; ctx.stroke();
      if (o.vals) txt(String(o.vals(r, c)), 0, 3, cs * 0.42, C.ink, {}); ctx.restore();
    }
    return { x0, y0, at: (r, c) => [x0 + c * cs + cs / 2, y0 + r * cs + cs / 2] };
  };
  const rowCol = [C.shirt, C.pink, C.leaf];
  const G34 = (r, c) => 10 + r * 4 + c;

  // 54 · 2D array = grid
  scene(54, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('dimension'), b = w('grid'), c = w('chessboard'); cue(b, 'pop', 0.5);
    return (lt) => { grid(RC, 520, 3, 4, 150, { vals: (r, c2) => G34(r, c2), pop: (r, c2) => pop(lt, b + (r * 4 + c2) * 0.05) }); chip('2D ARRAY = GRID', RC, 190, 54, C.ink, C.yellow, pop(lt, b)); chip('like a table or a chessboard', RC, 850, 42, C.shirt, C.white, pop(lt, c)); };
  });
  // 55 · row then column
  scene(55, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('row'), b = w('column'), c = w('two'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const g = grid(RC + 60, 540, 3, 4, 150, { vals: G34, fill: (r, c2) => (lt > a && r === 1 && c2 !== 2 ? '#FFF1B5' : lt > b && c2 === 2 && r !== 1 ? '#FFF1B5' : C.white), hi: lt > b + 0.5 ? [[1, 2]] : [] });
      [0, 1, 2].forEach((r) => circle(g.x0 - 50, g.at(r, 0)[1], 30, lt > a && r === 1 ? C.yellow : C.ink)); [0, 1, 2].forEach((r) => txt(String(r), g.x0 - 50, g.at(r, 0)[1] + 2, 38, lt > a && r === 1 ? C.ink : C.white, {}));
      [0, 1, 2, 3].forEach((c2) => { circle(g.at(0, c2)[0], g.y0 - 50, 30, lt > b && c2 === 2 ? C.yellow : C.ink); txt(String(c2), g.at(0, c2)[0], g.y0 - 48, 38, lt > b && c2 === 2 ? C.ink : C.white, {}); });
      txt('row', g.x0 - 130, 540, 40, C.ink, { a: fade(lt, a) }); txt('column', RC + 60, 230, 40, C.ink, { a: fade(lt, b) });
      if (lt > b + 0.5) chip('grid[1][2]  =  ' + G34(1, 2), RC + 60, 850, 54, C.ink, C.yellow, pop(lt, b + 0.5));
    };
  });
  // 56 · stored as one row, row-major
  scene(56, { }, (w, st, cue) => {
    const a = w('single'), b = w('row-major'), c = w('another'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      const g = grid(520, 430, 3, 4, 130, { vals: G34, fill: (r) => ['#BFD7F5', '#F8C9D2', '#C8E6CD'][r] });
      txt('grid in your head', 520, 205, 44, C.ink, {});
      ctx.save(); ctx.globalAlpha = fade(lt, a, 0.4); K.arrow(1000, 430, 170, 0, 1); ctx.restore();
      for (let i = 0; i < 12; i++) { const r = Math.floor(i / 4), x = 1180 + (i % 6) * 112, y = 330 + Math.floor(i / 6) * 150, s = pop(lt, a + 0.2 + i * 0.05); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-48, -48, 96, 96, 14); ctx.fillStyle = ['#BFD7F5', '#F8C9D2', '#C8E6CD'][r]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); txt(String(10 + i), 0, 3, 38, C.ink, {}); ctx.restore(); }
      txt('memory: one row after another', 1400, 205, 40, C.ink, { a: fade(lt, a, 0.4) });
      if (lt > b) chip('ROW-MAJOR ORDER', 960, 800, 56, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 57 · 2D address formula
  scene(57, { }, (w, st, cue) => {
    const t = [w('address'), w('start'), w('plus', 0), w('columns'), w('plus', 1), w('times', 1)]; t.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      rr(120, 190, 1680, 250, 44); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
      const at = t, FS = 44;
      chip('address', 275, 315, FS, C.ink, C.white, pop(lt, at[0])); txt('=', 455, 315, 70, C.ink, { a: fade(lt, at[0] + 0.1) });
      chip('start', 585, 315, FS, C.cyan, C.navy, pop(lt, at[1])); txt('+', 745, 315, 70, C.ink, { a: fade(lt, at[2] - 0.2) });
      chip('( r ×', 865, 315, FS, C.yellow, C.ink, pop(lt, at[2])); chip('cols', 1055, 315, FS, C.shirt, C.white, pop(lt, at[3]));
      chip('+ c )', 1225, 315, FS, C.yellow, C.ink, pop(lt, at[4])); chip('× size', 1445, 315, FS, C.pink, C.white, pop(lt, at[5]));
      const e = t[5] + 0.9;
      if (lt > e) { txt('example: r = 1, c = 2, cols = 4   →   index  1 × 4 + 2 = 6', 960, 520, 46, C.ink, { a: fade(lt, e) });
        grid(520, 760, 3, 4, 110, { hi: [[1, 2]], vals: G34 }); for (let i = 0; i < 12; i++) { const hi = i === 6; ctx.save(); ctx.translate(1010 + (i % 6) * 100, 700 + Math.floor(i / 6) * 120); ctx.globalAlpha = fade(lt, e, 0.4); rr(-42, -42, 84, 84, 12); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = hi ? 8 : 5; ctx.strokeStyle = C.ink; ctx.stroke(); txt(String(i), 0, 3, 34, C.ink, {}); ctx.restore(); } }
    };
  });
  // 58 · still O(1)
  scene(58, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('one'), b = w('o', 1); cue(b, 'pop', 0.5);
    return (lt) => { const g = grid(RC - 100, 540, 3, 4, 130, { vals: G34, hi: [[2, 1]] }); chip('grid[2][1] = 19', RC - 100, 190, 46, C.ink, C.yellow, pop(lt, a)); bigText('O(1)', RC + 480, 470, 160, C.leaf, 0, pop(lt, b)); chip('any cell, one calculation', RC + 100, 850, 44, C.ink, C.white, pop(lt, a)); };
  });

  // 59 · three mistakes
  scene(59, { man: man({ frown: true, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('three'), b = w('mistakes');
    return (lt) => { K.warning(RC - 410, 200, pop(lt, 0.2) * 0.9); txt('3 common mistakes', RC + 40, 200, 64, C.ink, { a: fade(lt, 0.3) });
      card('Off-by-one error', RC, 410, 1, pop(lt, 0.7), C.red); card('Going out of bounds', RC, 580, 2, pop(lt, 1.3), C.red); card('Mixing types', RC, 750, 3, pop(lt, 1.9), C.red); };
  });
  // 60 · off by one
  scene(60, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('five', 0), b = w('four'), c = w('not'); cue(c, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 1 · OFF-BY-ONE', RC, 200, 48, C.red, C.white, pop(lt, 0.2));
      Q.row(RC, 540, V, { idx: true, b: V.map((_, i) => ({ hi: i === 4 && lt > b, idxHi: i === 4 && lt > b })) });
      chip('last index = 4', slotX(4, 5, 190, RC), 780, 44, C.leaf, C.white, pop(lt, b));
      if (lt > c) { ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 7; ctx.strokeStyle = C.red; rr(slotX(4, 5, 190, RC) + 190 - 75, 465, 150, 150, 22); ctx.stroke(); ctx.restore(); txt('5?', slotX(4, 5, 190, RC) + 190, 540, 80, C.red, {}); cross(slotX(4, 5, 190, RC) + 190, 400, 1.2, pop(lt, c)); }
    };
  });
  // 61 · out of bounds
  scene(61, { }, (w, st, cue) => {
    const a = w('index', 0), b = w('python'), c = w('java'), d = w('c', 0); [b, c, d].forEach((x) => cue(x, 'pop', 0.5)); cue(a, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 2 · OUT OF BOUNDS', 960, 175, 46, C.red, C.white, pop(lt, 0.2));
      Q.row(960 - 150, 400, V, { gap: 170, s: 0.9, idx: true });
      const gx = slotX(4, 5, 170, 960 - 150) + 170; ctx.save(); ctx.globalAlpha = fade(lt, a, 0.3); ctx.setLineDash([14, 12]); ctx.lineWidth = 7; ctx.strokeStyle = C.red; rr(gx - 68, 332, 136, 136, 22); ctx.stroke(); ctx.restore(); txt('5', gx, 400, 72, C.red, { a: fade(lt, a) });
      chip('Python:  IndexError', 960, 640, 46, C.shirt, C.white, pop(lt, b)); chip('Java:  ArrayIndexOutOfBoundsException', 960, 750, 40, C.red, C.white, pop(lt, c)); chip('C:  undefined behavior  (silent, dangerous)', 960, 860, 44, C.ink, C.yellow, pop(lt, d));
    };
  });
  // 62 · one type
  scene(62, { man: man({ frown: true, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('one'), b = w('mix'); cue(b, 'thud', 0.5);
    return (lt) => {
      chip('MISTAKE 3 · MIXED TYPES', RC, 200, 48, C.red, C.white, pop(lt, 0.2));
      Q.row(RC, 540, ['85', 'hi', '42', 'A'], { gap: 200, name: 'marks', b: [{}, { red: lt > b, hi: false }, {}, { red: lt > b }] });
      chip('number', slotX(0, 4, 200, RC), 700, 34, C.leaf, C.white, pop(lt, 0.6)); chip('text', slotX(1, 4, 200, RC), 700, 34, C.red, C.white, pop(lt, b)); chip('number', slotX(2, 4, 200, RC), 700, 34, C.leaf, C.white, pop(lt, 0.6)); chip('text', slotX(3, 4, 200, RC), 700, 34, C.red, C.white, pop(lt, b));
      chip('C and Java: one type per array', RC, 800, 46, C.ink, C.white, pop(lt, a));
    };
  });

  // 63-65 · complexity table, built up over three lines
  const ROWS = [['Read / update by index', 'O(1)', C.leaf], ['Insert / delete at the end', 'O(1)*', C.leaf], ['Insert / delete at start or middle', 'O(n)', C.red], ['Search (unsorted)', 'O(n)', C.red], ['Memory used', 'O(n)', C.shirt]];
  const tableScene = (i, shownFrom, times) => scene(i, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const t = times.map(([word, n]) => w(word, n || 0)); t.forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { const sh = ROWS.map((_, k) => (k < shownFrom ? 1 : k - shownFrom < t.length ? pop(lt, t[k - shownFrom]) : 0)); Q.table(560, 200, ROWS, sh, { w: 1250 }); if (sh[1] > 0) txt('* amortized for dynamic arrays', 1180, 800, 32, C.ink, { w: 700, a: 0.7 }); };
  });
  tableScene(63, 0, [['reading', 0]]);
  tableScene(64, 1, [['end', 0], ['start', 0]]);
  tableScene(65, 3, [['searching', 0], ['memory', 0]]);

  // 66 · pixels
  scene(66, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('pixels'), b = w('colour'); cue(a, 'pop', 0.5);
    const pal = [C.red, C.yellow, C.cyan, C.pink, C.leaf, C.shirt, C.white, C.skin];
    return (lt) => { grid(RC, 520, 6, 8, 96, { fill: (r, c) => pal[Math.floor(rnd(r * 8 + c + 3) * 8)], pop: (r, c) => pop(lt, a + (r * 8 + c) * 0.025, 0.2) }); chip('photo pixels = array', RC, 190, 50, C.ink, C.yellow, pop(lt, a)); chip('one value per colour per pixel', RC, 860, 40, C.shirt, C.white, pop(lt, b)); };
  });
  // 67 · playlist
  scene(67, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('playlist'), b = w('index'), c = w('playing'); cue(b, 'pop', 0.5);
    const songs = ['Morning Run', 'Lo-fi Study', 'Road Trip', 'Chill Mix', 'Focus Beats'];
    return (lt) => { chip('playlist = array of songs', RC, 190, 48, C.ink, C.white, pop(lt, a));
      songs.forEach((s, i) => { const hi = i === 2 && lt > c; const y = 300 + i * 120, sc = pop(lt, a + i * 0.12); if (sc <= 0) return; ctx.save(); ctx.translate(RC, y); ctx.scale(sc, sc); rr(-380, -48, 760, 96, 28); ctx.fillStyle = hi ? C.yellow : C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); circle(-320, 0, 30, C.ink); txt(String(i), -320, 2, 36, C.white, {}); txt(s, -250, 2, 42, C.ink, { align: 'left', w: 800 }); if (hi) { ctx.beginPath(); ctx.moveTo(310, -22); ctx.lineTo(350, 0); ctx.lineTo(310, 22); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); } ctx.restore(); });
      if (lt > b) chip('playing: index 2', RC + 520, 540, 40, C.ink, C.yellow, pop(lt, b)); };
  });
  // 68 · game boards
  scene(68, { }, (w, st, cue) => {
    const a = w('chess'), b = w('tic'), c = w('map'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      if (lt > a) { grid(480, 520, 8, 8, 70, { fill: (r, c2) => ((r + c2) % 2 ? '#8A6A4F' : '#F0E0C8'), pop: () => pop(lt, a) }); chip('chess', 480, 860, 44, C.ink, C.white, pop(lt, a)); }
      if (lt > b) { grid(1000, 520, 3, 3, 130, { pop: () => pop(lt, b), vals: (r, c2) => ['X', 'O', '', 'O', 'X', '', '', '', 'X'][r * 3 + c2] }); chip('tic tac toe', 1000, 860, 44, C.ink, C.white, pop(lt, b)); }
      if (lt > c) { grid(1480, 520, 5, 5, 76, { fill: (r, c2) => [C.leaf, '#8FD19A', C.sky, C.floor][Math.floor(rnd(r * 5 + c2 + 40) * 4)], pop: () => pop(lt, c) }); chip('tile map', 1480, 860, 44, C.ink, C.white, pop(lt, c)); }
      chip('2D arrays power game boards', 960, 175, 50, C.shirt, C.white, pop(lt, 0.2));
    };
  });
  // 69 · built on arrays
  scene(69, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('stacks'), b = w('queues'), c = w('hash'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { Q.row(RC, 760, ['', '', '', '', ''], { name: 'array', s: 0.85, gap: 170 }); chip('stack', RC - 330, 330, 54, C.shirt, C.white, pop(lt, a)); chip('queue', RC, 330, 54, C.red, C.white, pop(lt, b)); chip('hash table', RC + 360, 330, 54, C.leaf, C.white, pop(lt, c));
      [[RC - 330, a], [RC, b], [RC + 360, c]].forEach(([x, t]) => { ctx.save(); ctx.globalAlpha = fade(lt, t + 0.2); K.arrow(x, 520, 150, Math.PI / 2, 1); ctx.restore(); }); chip('built on top of arrays', RC, 190, 48, C.ink, C.yellow, pop(lt, 0.2)); };
  });

  // 70 · weigh good and bad
  scene(70, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('weigh'), b = w('good'), c = w('bad'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { ctx.save(); ctx.translate(RC, 560); ctx.rotate(Math.sin(lt * 2.2) * 0.07 * clamp(1 - (lt - 2) / 2)); rr(-420, -14, 840, 28, 12); ctx.fillStyle = C.ink; ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.moveTo(RC, 560); ctx.lineTo(RC - 60, 760); ctx.lineTo(RC + 60, 760); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
      chip('GOOD', RC - 300, 400, 70, C.leaf, C.white, pop(lt, b)); chip('BAD', RC + 300, 400, 70, C.red, C.white, pop(lt, c)); };
  });
  // 71 · advantage: speed
  scene(71, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('speed'), b = w('calculation'); cue(a, 'pop', 0.5);
    return (lt) => { chip('GOOD', RC - 320, 200, 52, C.leaf, C.white, 1); card('Instant access by index', RC, 360, null, pop(lt, a)); tick(RC + 370, 360, 1.3, pop(lt, a + 0.3));
      Q.row(RC, 640, Array(7).fill(''), { gap: 150, s: 0.7, name: null, frame: false }); K.jump(slotX(0, 7, 150, RC), 560, slotX(5, 7, 150, RC), 560, eio(clamp((lt - b) / 0.8)), C.yellow, 130); };
  });
  // 72 · memory efficient, cache friendly
  scene(72, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('efficient'), b = w('bookkeeping'), c = w('caching'); [a, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { chip('GOOD', RC - 320, 200, 52, C.leaf, C.white, 1); card('Memory efficient', RC, 340, null, pop(lt, a)); tick(RC + 370, 340, 1.3, pop(lt, a + 0.3)); card('No extra bookkeeping per element', RC, 500, null, pop(lt, b)); tick(RC + 370, 500, 1.3, pop(lt, b + 0.3)); card('Elements sit together: cache friendly', RC, 660, null, pop(lt, c)); tick(RC + 370, 660, 1.3, pop(lt, c + 0.3)); };
  });
  // 73 · downsides
  scene(73, { man: man({ frown: true, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('downsides'), b = w('fixed'), c = w('shifting'); [b, c].forEach((x) => cue(x, 'thud', 0.5));
    return (lt) => { chip('BAD', RC - 320, 200, 52, C.red, C.white, pop(lt, a)); card('Classic arrays: fixed size', RC, 380, null, pop(lt, b)); cross(RC + 370, 380, 1.3, pop(lt, b + 0.3)); card('Middle insert / delete: shifting', RC, 560, null, pop(lt, c)); cross(RC + 370, 560, 1.3, pop(lt, c + 0.3)); };
  });
  // 74 · when to use
  scene(74, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('read'), b = w('insert'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { card('Read by position a lot', RC, 330, null, pop(lt, a)); chip('→  USE AN ARRAY', RC, 440, 54, C.leaf, C.white, pop(lt, a + 0.2)); card('Insert / delete constantly', RC, 620, null, pop(lt, b)); chip('→  another structure may fit better', RC, 730, 46, C.shirt, C.white, pop(lt, b + 0.2)); };
  });

  // 75 · reverse challenge
  scene(75, { man: man({ brow: 0.8, look: 1 }) }, (w, st, cue) => {
    const a = w('challenge'), b = w('reverse'), c = w('without'); cue(a, 'pop', 0.5);
    return (lt) => { chip('CHALLENGE', RC, 200, 56, C.ink, C.yellow, pop(lt, a)); Q.row(RC, 520, [1, 2, 3, 4, 5], { idx: true }); chip('reverse it  →  5 4 3 2 1', RC, 760, 52, C.ink, C.white, pop(lt, b)); chip('no second array!', RC, 860, 42, C.red, C.white, pop(lt, c)); K.qmark(RC + 480, 330, pop(lt, b), 1); };
  });
  // 76-77 · two pointers (swap animation over the two lines)
  const swapRow = (lt, s1, s2, L, R, showP = true) => {
    const vals = [1, 2, 3, 4, 5], pos = (i) => slotX(i, 5, 190, RC);
    const cur = vals.slice(); const f1 = clamp(s1), f2 = clamp(s2);
    // swap (0,4) then (1,3)
    const draw = [0, 1, 2, 3, 4].map((i) => ({ v: vals[i], x: pos(i), hi: false }));
    const mv = (a, b, p) => { draw[a].x = lerp(pos(a), pos(b), eio(p)); draw[b].x = lerp(pos(b), pos(a), eio(p)); draw[a].hi = draw[b].hi = p > 0 && p < 1; };
    mv(0, 4, f1); mv(1, 3, f2);
    K.arrayFrame(520, 5, 190, 'marks', 1, RC);
    draw.forEach((d) => K.box(d.x, 520 + (d.hi ? -30 * Math.sin(Math.PI * 0.5) : 0), { val: d.v, hi: d.hi }));
    if (showP) { pointer(pos(L), 400, 'L', C.leaf, 1); pointer(pos(R), 400, 'R', C.red, 1); }
  };
  scene(76, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('two'), b = w('first'), c = w('swap'), d = w('move'); cue(c, 'slide', 0.6);
    return (lt) => { swapRow(lt, (lt - c) / 0.8, 0, lt > d + 0.3 ? 1 : 0, lt > d + 0.3 ? 3 : 4); chip('two pointers', RC, 165, 54, C.ink, C.yellow, pop(lt, a)); chip('swap the ends', RC, 800, 48, C.shirt, C.white, pop(lt, c)); if (lt > d) chip('move inward', RC, 880, 40, C.ink, C.white, pop(lt, d)); };
  });
  scene(77, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('repeat'), b = w('middle'), c = w('time'), d = w('space'); cue(a + 0.2, 'slide', 0.6); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => { swapRow(lt, 1, (lt - a - 0.2) / 0.8, lt > a + 1 ? 2 : 1, lt > a + 1 ? 2 : 3, lt < b); if (lt > b) { pointer(slotX(2, 5, 190, RC), 400, 'L = R', C.yellow, pop(lt, b)); }
      chip('time: O(n)', RC - 230, 800, 50, C.red, C.white, pop(lt, c)); chip('extra space: O(1)', RC + 250, 800, 50, C.leaf, C.white, pop(lt, d)); };
  });
  // 78 · find the max
  scene(78, { man: man({ brow: 0.8, look: 1 }) }, (w, st, cue) => {
    const a = w('challenge'), b = w('highest'); cue(a, 'pop', 0.5);
    return (lt) => { chip('CHALLENGE 2', RC, 200, 56, C.ink, C.yellow, pop(lt, a)); Q.row(RC, 520, V, { idx: true }); chip('which one is the highest?', RC, 780, 50, C.ink, C.white, pop(lt, b)); K.qmark(RC + 470, 330, pop(lt, b), 1); };
  });
  // 79 · code for max
  scene(79, { }, (w, st, cue) => {
    const a = w('variable'), b = w('loop');
    return (lt) => { code(120, 230, ['max = marks[0]', 'for i in range(1, 5):', '    if marks[i] > max:', '        max = marks[i]'], { w: 900, hl: lt > b ? 1 : lt > a ? 0 : -1, upto: 4 * fade(lt, 0.2, 1.2) });
      chip('max', 1450, 300, 56, C.ink, C.yellow, pop(lt, a)); K.box(1450, 480, { val: lt > a ? 85 : '', hi: true, sc: pop(lt, a) }); txt('starts as the first element', 1450, 680, 36, C.ink, { a: fade(lt, a) }); };
  });
  // 80 · walk through the example
  scene(80, { }, (w, st, cue) => {
    const t = [w('eighty', 0), w('ninety', 0), w('seventy'), w('sixty'), w('ninety', 1)]; t.forEach((x) => cue(x, 'tock', 0.7));
    return (lt) => {
      const k = lt > t[4] ? 4 : lt > t[3] ? 3 : lt > t[2] ? 2 : lt > t[1] ? 1 : lt > t[0] ? 0 : -1, mx = k >= 1 ? 92 : k === 0 ? 85 : '';
      Q.row(960, 430, V, { idx: true, b: V.map((_, i) => ({ hi: i === k })) }); if (k >= 0) pointer(slotX(k, 5, 190, 960), 300, 'i', C.red, 1);
      chip('max =', 800, 780, 60, C.ink, C.white, pop(lt, t[0])); K.box(1010, 780, { val: mx, hi: true, s: 0.7, sc: k === 1 && lt < t[1] + 0.4 ? 1 + 0.25 * Math.sin((lt - t[1]) * 8) : 1 });
      if (k >= 1) chip('92 is bigger → update', 1480, 780, 38, C.leaf, C.white, pop(lt, t[1]));
    };
  });
  // 81 · complexity
  scene(81, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('once'), b = w('time'), c = w('space'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt, d) => { const k = Math.min(4, Math.floor(clamp((lt - a) / (b - a)) * 5)); Q.row(RC, 480, V, { idx: true, b: V.map((_, i) => ({ hi: lt > a && i === k })) });
      chip('time: O(n)', RC - 230, 760, 56, C.red, C.white, pop(lt, b)); chip('extra space: O(1)', RC + 270, 760, 56, C.leaf, C.white, pop(lt, c)); };
  });

  // 82-86 · recap
  scene(82, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('same'), b = w('contiguous'); cue(a, 'pop', 0.5);
    return (lt) => { chip('RECAP', RC, 180, 56, C.ink, C.yellow, pop(lt, 0.2)); Q.row(RC, 520, V, { idx: true }); chip('same type', RC - 330, 780, 46, C.shirt, C.white, pop(lt, a)); chip('one row of contiguous memory', RC + 210, 780, 46, C.leaf, C.white, pop(lt, b)); };
  });
  scene(83, { man: man({ arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('zero'), b = w('formula'), c = w('constant'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => { chip('index starts at 0', RC, 230, 54, C.ink, C.yellow, pop(lt, a)); chip('address = start + index × size', RC, 420, 50, C.cyan, C.navy, pop(lt, b)); K.jump(slotX(0, 5, 190, RC), 560, slotX(4, 5, 190, RC), 560, eio(clamp((lt - b) / 0.9)), C.yellow, 130); Q.row(RC, 720, V, { gap: 190, s: 0.75, frame: false, idx: false }); bigText('O(1)', RC + 560, 820, 100, C.leaf, 0, pop(lt, c)); };
  });
  scene(84, { man: man({ mouth: 'smile' }) }, (w, st, cue) => {
    const a = w('fast'), b = w('slow'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5);
    return (lt) => { card('Read / update: FAST', RC, 360, null, pop(lt, a)); tick(RC + 370, 360, 1.3, pop(lt, a + 0.3)); card('Middle insert / delete: SLOW', RC, 560, null, pop(lt, b)); cross(RC + 370, 560, 1.3, pop(lt, b + 0.3)); chip('because elements must shift', RC, 760, 44, C.ink, C.white, pop(lt, w('shift'))); };
  });
  scene(85, { man: man({ arm: M.wave, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('linked'), b = w('insertion'), c = w('access'); cue(a, 'pop', 0.5);
    return (lt) => { chip('NEXT: CHAPTER 2 · LINKED LISTS', RC, 190, 48, C.ink, C.yellow, pop(lt, a));
      for (let i = 0; i < 4; i++) { const x = RC - 450 + i * 300, s = pop(lt, a + 0.2 + i * 0.15); K.box(x, 470, { val: [85, 92, 78, 64][i], sc: s, s: 0.9 }); if (i < 3) { ctx.save(); ctx.globalAlpha = clamp(s); line([[x + 85, 470], [x + 205, 470]], C.red, 12); ctx.beginPath(); ctx.moveTo(x + 225, 470); ctx.lineTo(x + 195, 445); ctx.lineTo(x + 195, 495); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); } }
      chip('easy insertion', RC - 250, 760, 48, C.leaf, C.white, pop(lt, b)); chip('slower access', RC + 250, 760, 48, C.red, C.white, pop(lt, c)); };
  });
  scene(86, { man: man({ arm: M.wave, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'boing', 0.5);
    return (lt) => { const s = pop(lt, a); ctx.save(); ctx.translate(RC, 470); ctx.scale(s, s); rr(-300, -80, 600, 160, 40); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); txt('SUBSCRIBE', -20, 4, 74, C.white, {}); circle(240, 0, 34, C.white); ctx.restore();
      chip('@codingtrickes', RC, 700, 60, C.ink, C.yellow, pop(lt, a + 0.3)); chip('see you in the next lesson', RC, 840, 42, C.shirt, C.white, pop(lt, w('see'))); };
  });
}

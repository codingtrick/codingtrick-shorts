// Scenes for lines 0-28: intro, the problem, memory, indexes, constant-time access.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { V, RC, pop, fade, row, txt, chip, code, chart, house, pointer, tick, cross } = Q;
  const M = K.ARM;
  const card = (text, x, y, n, sc, col = C.shirt) => {
    if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    rr(-420, -54, 840, 108, 30); ctx.fillStyle = '#D9D2C3'; ctx.fill();
    rr(-420, -62, 840, 108, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    circle(-350, -8, 40, col); txt(String(n), -350, -5, 46, C.white, {}); txt(text, -290, -8, 50, C.ink, { align: 'left', w: 800 }); ctx.restore();
  };
  const memStrip = (cx, y, n, gap, s = 0.7, o = {}) => Q.row(cx, y, Array(n).fill(''), { gap, s, mem: true, name: null, ...o });

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const f = w('first');
    return (lt) => {
      bigText('ARRAYS', RC, 400, 230, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 1  ·  COMPLETE BEGINNER GUIDE', RC, 590, 38, C.ink, C.white, pop(lt, 0.7));
      chip('THE FIRST DATA STRUCTURE', RC, 730, 44, C.cyan, C.navy, pop(lt, f));
    };
  });
  // 1 · what you will learn (1/2)
  scene(1, { man: { mouth: 'smile', arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('what'), b = w('memory'), c = w('fast'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { card('What an array is', RC, 330, 1, pop(lt, a)); card('How it sits in memory', RC, 500, 2, pop(lt, b)); card('Why reading is so fast', RC, 670, 3, pop(lt, c)); };
  });
  // 2 · what you will learn (2/2)
  scene(2, { man: { mouth: 'smile', arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('inserting'), b = w('growing'), c = w('mistakes'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { card('Why inserts are slow', RC, 330, 4, pop(lt, a), C.red); card('How arrays can grow', RC, 500, 5, pop(lt, b), C.leaf); card('The most common mistakes', RC, 670, 6, pop(lt, c), C.pink); };
  });
  // 3 · no experience needed
  scene(3, { man: { mouth: 'grin', arm: M.hip } }, (w, st, cue) => {
    const a = w('experience'), b = w("let's"); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => { chip('NO EXPERIENCE NEEDED', RC, 400, 56, C.ink, C.white, pop(lt, a)); bigText("LET'S GO", RC, 620, 190, C.yellow, 0.03, eob(seg(lt, b, b + 0.4))); };
  });

  // 4 · teacher + five marks
  scene(4, { man: (lt) => ({ arm: K.armPose(M.down, M.point, eio(seg(lt, 0.2, 0.7))), finger: 0.5, mouth: 'smile', look: 1 }) }, (w, st, cue) => {
    const t = w('teacher'), f = w('five'); cue(f, 'pop', 0.5);
    return (lt) => {
      chip('YOU: THE TEACHER', 270, 262, 34, C.ink, C.white, pop(lt, t));
      const k = lt > f ? Math.min(5, Math.floor((lt - f) / 0.18) + 1) : 0;
      K.reportCard(RC, 520, lerp(0.7, 1.55, eob(seg(lt, 0, 0.4))), k, 0.03);
      if (lt > f + 1) chip('5 STUDENTS', RC, 190, 46, C.shirt, C.white, pop(lt, f + 1));
    };
  });
  // 5 · five separate variables
  scene(5, { man: { mouth: 'smile', look: 1 } }, (w, st, cue) => {
    const ts = [w('one'), w('two'), w('three'), w('so'), w('so') + 0.2]; ts.forEach((t) => cue(t, 'pop', 0.4));
    const P = [[830, 330, -0.14], [1420, 300, 0.12], [1130, 560, 0.05], [820, 780, 0.16], [1470, 770, -0.1]];
    return (lt) => P.forEach(([x, y, r], i) => { const s = pop(lt, ts[i]); K.box(x, y, { val: V[i], sc: s, rot: r }); chip('mark' + (i + 1), x, y - 122, 34, C.ink, C.white, s); });
  });
  // 6 · what if the class is bigger
  scene(6, { man: { mouth: 'o', brow: 1, eyes: 'wide' } }, (w, st, cue) => {
    const a = w('works'), b = w('fifty'), c = w('thousand'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'boing', 0.5);
    return (lt) => {
      const small = c < lt ? 0.35 : 1;
      ctx.save(); ctx.globalAlpha = small; Q.row(RC, 260, V, { gap: 130, s: 0.6, frame: false }); tick(RC + 420, 260, 1.2, pop(lt, a)); ctx.restore();
      if (lt > b && lt < c) { for (let r = 0; r < 5; r++) for (let q = 0; q < 10; q++) { const s = pop(lt, b + (r * 10 + q) * 0.008, 0.2); ctx.save(); ctx.translate(RC - 330 + q * 74, 470 + r * 74); ctx.scale(s, s); rr(-26, -26, 52, 52, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); } chip('50 students', RC, 740, 46, C.ink, C.white, pop(lt, b)); }
      if (lt >= c) { const p = clamp((lt - c) / 0.9); for (let r = 0; r < 14; r++) for (let q = 0; q < 30; q++) { if ((r * 30 + q) / 420 > p) continue; ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.fillRect(RC - 450 + q * 30, 420 + r * 30, 24, 24); ctx.strokeRect(RC - 450 + q * 30, 420 + r * 30, 24, 24); } chip('5,000 students', RC, 880, 46, C.red, C.white, pop(lt, c)); }
    };
  });
  // 7 · thousands of variable names
  scene(7, { man: { mouth: 'flat', frown: true, brow: 0.3 } }, (w, st, cue) => {
    const a = w('thousands'), b = w('loop'); cue(b, 'thud', 0.5);
    return (lt, d) => {
      code(RC - 380, 190, ['mark1 = 85', 'mark2 = 92', 'mark3 = 78', 'mark4 = 64', '...', 'mark5000 = ??'], { w: 780, upto: 6 * eio(seg(lt, a - 0.4, a + 2.2)) });
      if (lt > b) { K.redX(RC, 520, 1.05, clamp((lt - b) * 4)); chip('no simple loop!', RC, 860, 46, C.red, C.white, pop(lt, b)); }
    };
  });
  // 8 · an array solves this
  scene(8, { man: { mouth: 'grin', arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('solves'), b = w('same'), c = w('single'); cue(a, 'boing', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 540, V, { fa: pop(lt, a), b: V.map((_, i) => ({ sc: pop(lt, a + i * 0.1) })) });
      chip('SAME TYPE: all numbers', RC, 270, 44, C.cyan, C.navy, pop(lt, b));
      chip('ONE NAME: marks', RC, 800, 48, C.ink, C.yellow, pop(lt, c));
    };
  });
  // 9 · one name, many boxes
  scene(9, { man: { mouth: 'smile', arm: M.hip } }, (w, st, cue) => {
    const a = w('name'), b = w('boxes'), c = w('row');
    return (lt, d) => {
      const i = Math.min(4, Math.floor(clamp((lt - b) / (c - b + 0.6)) * 5));
      Q.row(RC, 540, V, { b: V.map((_, k) => ({ hi: lt > b && k === i })) });
      chip('1 name', RC - 380, 270, 44, C.ink, C.white, pop(lt, a)); chip('5 boxes', RC, 270, 44, C.shirt, C.white, pop(lt, b)); chip('1 row', RC + 380, 270, 44, C.leaf, C.white, pop(lt, c));
    };
  });

  // 10 · inside the computer
  scene(10, { bg: 'navy', man: { mouth: 'o', brow: 1, eyes: 'wide' } }, (w, st, cue) => {
    const a = w('inside'); cue(a, 'sparkle', 0.4);
    return (lt) => {
      ctx.save(); ctx.translate(RC, 400); const s = eob(seg(lt, 0.2, 0.6)); ctx.scale(s, s);
      rr(-170, -170, 340, 340, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
      for (let i = -3; i <= 3; i++) { for (const sd of [-1, 1]) { line([[i * 44, sd * 170], [i * 44, sd * 215]], C.cyan, 10); line([[sd * 170, i * 44], [sd * 215, i * 44]], C.cyan, 10); } }
      txt('MEMORY', 0, -8, 70, C.cyan, {}); txt('(RAM)', 0, 64, 44, C.white, {}); ctx.restore();
      Q.row(RC, 800, Array(7).fill(''), { gap: 150, s: 0.55, mem: true, name: null, fa: pop(lt, 1) });
    };
  });
  // 11 · street of houses
  scene(11, {}, (w, st, cue) => {
    const a = w('long'), b = w('numbered'), c = w('address', 0); cue(c, 'pop', 0.5);
    return (lt) => {
      ctx.fillStyle = '#E4DCCB'; ctx.fillRect(0, 700, W, 120);
      for (let i = 0; i < 7; i++) house(340 + i * 232, 500, 1.15, String(1000 + i * 4), { a: pop(lt, 0.2 + i * 0.12), hi: lt > c && i === 2, roof: i % 2 ? C.pink : C.red });
      txt('MEMORY STREET', 960, 140, 80, C.ink, { a: fade(lt, a, 0.4) });
      if (lt > c) { pointer(340 + 2 * 232, 380, '', C.red, pop(lt, c)); chip('ADDRESS', 340 + 2 * 232, 250, 44, C.ink, C.yellow, pop(lt, c)); }
    };
  });
  // 12 · reserved block
  scene(12, {}, (w, st, cue) => {
    const a = w('reserves'), b = w('next'); cue(a, 'pop', 0.5);
    return (lt) => {
      ctx.fillStyle = '#E4DCCB'; ctx.fillRect(0, 700, W, 120);
      for (let i = 0; i < 7; i++) house(340 + i * 232, 500, 1.15, String(1000 + i * 4), { hi: lt > a && i >= 1 && i <= 5, roof: i % 2 ? C.pink : C.red });
      if (lt > a) { ctx.save(); ctx.globalAlpha = clamp((lt - a) * 3); ctx.setLineDash([26, 16]); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; rr(462, 360, 1148, 400, 36); ctx.stroke(); ctx.restore();
        chip('RESERVED FOR  marks[ ]', 1036, 290, 50, C.ink, C.yellow, pop(lt, a)); }
    };
  });
  // 13 · contiguous
  scene(13, { bg: 'navy' }, (w, st, cue) => {
    const a = w('contiguous'), b = w('gaps'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.4);
    return (lt) => {
      Q.row(960, 330, ['', '', '', '', ''], { gap: 190, mem: true, name: 'array', fa: pop(lt, 0.2) }); tick(1500, 330, 1.4, pop(lt, a)); chip('CONTIGUOUS', 960, 160, 46, C.cyan, C.navy, pop(lt, a));
      const xs = [480, 760, 1100, 1300, 1560];
      xs.forEach((x, i) => K.box(x, 700, { mode: 'mem', sc: pop(lt, b + i * 0.06), s: 0.9 }));
      cross(1740, 700, 1.4, pop(lt, b)); chip('NOT CONTIGUOUS: gaps', 960, 860, 40, C.red, C.white, pop(lt, b));
    };
  });
  // 14 · same size
  scene(14, { bg: 'navy' }, (w, st, cue) => {
    const a = w('same'), b = w('amount'); cue(a, 'pop', 0.5);
    return (lt) => {
      Q.row(960, 480, ['', '', '', '', ''], { gap: 200, mem: true, name: 'array of numbers' });
      for (let i = 0; i < 5; i++) { const x = Q.slotX(i, 5, 200, 960), s = pop(lt, b + i * 0.1); ctx.save(); ctx.globalAlpha = clamp(s); line([[x - 75, 650], [x + 75, 650]], C.yellow, 8); line([[x - 75, 635], [x - 75, 665]], C.yellow, 8); line([[x + 75, 635], [x + 75, 665]], C.yellow, 8); ctx.restore(); txt('4 bytes', x, 710, 38, C.yellow, { a: clamp(s) }); }
      chip('every box: same type = same size', 960, 250, 46, C.cyan, C.navy, pop(lt, a));
    };
  });
  // 15 · addresses 1000, 1004, 1008...
  scene(15, { bg: 'navy' }, (w, st, cue) => {
    const t = [w('thousand', 0), w('thousand', 1), w('thousand', 2), w('so'), w('so') + 0.3]; t.forEach((x) => cue(x, 'pop', 0.4)); const f = w('four');
    return (lt) => {
      chip('marks[ ]', 960, 330, 40, C.cyan, C.navy, 1); Q.row(960, 520, ['', '', '', '', ''], { gap: 210, mem: true, name: null, frame: false, b: t.map((x, i) => ({ addrA: pop(lt, x, 0.2) })), addr: [1000, 1004, 1008, 1012, 1016].map(String) });
      for (let i = 0; i < 4; i++) { const s = pop(lt, t[i + 1]); chip('+4', Q.slotX(i, 5, 210, 960) + 105, 340, 36, C.yellow, C.ink, s); }
      chip('each box = 4 bytes', 960, 220, 44, C.ink, C.white, pop(lt, f));
    };
  });

  // 16 · every box has an index
  scene(16, { man: { mouth: 'smile', arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('index'), b = w('tells'); cue(a, 'pop', 0.5);
    return (lt) => { Q.row(RC, 540, V, { idx: true, b: V.map((_, i) => ({ idxA: pop(lt, a + i * 0.12) })) }); chip('INDEX = which box', RC, 260, 50, C.ink, C.yellow, pop(lt, a)); };
  });
  // 17 · index zero
  scene(17, { man: (lt, d) => ({ eyes: lt > 1.5 ? 'wide' : 'n', mouth: lt > 1.5 ? 'o' : 'smile', brow: lt > 1.5 ? 1 : 0.2 }) }, (w, st, cue) => {
    const a = w('surprises'), b = w('zero'), c = w('not'); cue(a, 'boing', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      Q.row(RC, 560, V, { idx: true, b: V.map((_, i) => ({ hi: i === 0 && lt > b, idxHi: i === 0 && lt > b })) });
      chip('FIRST BOX = INDEX 0', RC, 270, 56, C.ink, C.yellow, pop(lt, b)); bigText('0', RC - 380, 800, 160, C.yellow, -0.05, pop(lt, b));
      if (lt > c) { txt('1', RC - 120, 800, 140, C.ink, { a: 0.5 }); cross(RC - 120, 800, 2.4, pop(lt, c)); }
    };
  });
  // 18 · indexes 0 1 2 3 4
  scene(18, { man: { mouth: 'smile', arm: M.hip } }, (w, st, cue) => {
    const t = [w('zero'), w('one'), w('two'), w('three'), w('four')]; t.forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => Q.row(RC, 540, V, { idx: true, b: V.map((_, i) => ({ idxA: pop(lt, t[i]), hi: lt > t[i] && (i === 4 || lt < t[i + 1]) })) });
  });
  // 19 · index is an offset
  scene(19, { man: { mouth: 'flat', brow: 0.6, arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('distance'), b = w('offset'); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(RC, 480, V, { idx: true });
      const x0 = Q.slotX(0, 5, 190, RC) - 105, x3 = Q.slotX(3, 5, 190, RC);
      ctx.save(); ctx.globalAlpha = fade(lt, a, 0.3); line([[x0, 150], [x0, 380]], C.red, 10); chip('START', x0 + 40, 140, 36, C.red, C.white, 1); ctx.restore();
      const p = eio(seg(lt, b - 0.5, b + 0.7)); line([[x0, 720], [lerp(x0, x3, p), 720]], C.red, 12); line([[x0, 700], [x0, 740]], C.red, 10); if (p > 0.95) { line([[x3, 700], [x3, 740]], C.red, 10); }
      chip('offset = distance from the start', RC, 820, 44, C.ink, C.white, pop(lt, b));
    };
  });
  // 20 · steps away
  scene(20, { man: { mouth: 'smile', arm: M.hip } }, (w, st, cue) => {
    const t = [w('zero'), w('one'), w('so', 0)]; cue(t[0], 'pop', 0.4); cue(t[1], 'pop', 0.4); cue(t[2], 'pop', 0.4);
    return (lt) => { Q.row(RC, 480, V, { idx: true, b: V.map((_, i) => ({ hi: lt > t[Math.min(i, 2)] && i < 3 && ((i < 2 && lt < t[i + 1]) || i === 2) })) });
      ['0 steps', '1 step', '2 steps', '3 steps', '4 steps'].forEach((s, i) => chip(s, Q.slotX(i, 5, 190, RC), 760, 34, i < 2 ? C.ink : C.shirt, C.white, pop(lt, i < 2 ? t[i] : t[2] + (i - 2) * 0.25))); };
  });
  // 21 · the formula
  scene(21, {}, (w, st, cue) => {
    const a = w('address'), b = w('start'), c = w('index', 0), d = w('size'); [a, b, c, d].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      rr(190, 280, 1540, 380, 50); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
      chip('address', 400, 470, 76, C.ink, C.white, pop(lt, a)); txt('=', 640, 470, 100, C.ink, { a: fade(lt, a + 0.1) });
      chip('start', 860, 470, 76, C.cyan, C.navy, pop(lt, b)); txt('+', 1060, 470, 100, C.ink, { a: fade(lt, c) });
      chip('index', 1230, 470, 76, C.yellow, C.ink, pop(lt, c)); txt('×', 1420, 470, 100, C.ink, { a: fade(lt, d) });
      chip('size', 1580, 470, 76, C.pink, C.white, pop(lt, d));
      txt('the key formula', 960, 200, 70, C.ink, { a: fade(lt, 0.2) });
    };
  });
  // 22 · worked example
  scene(22, { bg: 'navy' }, (w, st, cue) => {
    const a = w('thousand'), b = w('plus'), c = w('times'), d = w('twelve'); [a, b, c, d].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      const parts = [['1000', C.cyan, a, 340], ['+', C.white, b, 560], ['3', C.yellow, b + 0.1, 680], ['×', C.white, c, 820], ['4', C.pink, c + 0.1, 940], ['=', C.white, d - 0.1, 1100], ['1012', C.leaf, d, 1330]];
      parts.forEach(([t, col, at, x]) => txt(t, x, 230, 130, col, { a: fade(lt, at, 0.15), sc: 0.8 + 0.2 * pop(lt, at) }));
      chip('marks[ ]', 330, 640, 40, C.cyan, C.navy, 1); Q.row(960, 640, ['', '', '', ''], { gap: 250, mem: true, name: null, frame: false, addr: ['1000', '1004', '1008', '1012'], idx: true, b: [0, 1, 2, 3].map((i) => ({ hi: i === 3 && lt > d, idxHi: i === 3 && lt > d })) });
      if (lt > d) K.jump(Q.slotX(0, 4, 250, 960), 540, Q.slotX(3, 4, 250, 960), 540, clamp((lt - d) * 2), C.yellow, 120);
    };
  });

  // 23 · calculates, doesn't search
  scene(23, { bg: 'navy' }, (w, st, cue) => {
    const a = w('search'), b = w('calculates'); cue(a, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      Q.row(960, 640, Array(8).fill(''), { gap: 200, s: 0.9, mem: true, name: 'array', b: [{}, {}, {}, {}, {}, { hi: lt > b + 0.6, red: false }, {}, {}] });
      if (lt > a && lt < b) { ctx.save(); ctx.translate(960, 330); ctx.scale(pop(lt, a), pop(lt, a)); circle(-20, -20, 70, 'rgba(79,209,232,0.25)'); ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(-20, -20, 70, 0, 7); ctx.stroke(); line([[30, 30], [90, 90]], C.cyan, 20); ctx.restore(); K.redX(960, 330, 0.35, 1); }
      if (lt >= b) { chip('address = start + index × size', 960, 280, 52, C.yellow, C.ink, pop(lt, b)); K.jump(960, 360, Q.slotX(5, 8, 200, 960), 560, clamp((lt - b - 0.2) * 1.8), C.yellow, 90); }
    };
  });
  // 24 · one multiplication, one addition
  scene(24, { bg: 'navy' }, (w, st, cue) => {
    const a = w('multiplication'), b = w('addition'), c = w('jumps'); [a, b, c].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('× 1 multiplication', 640, 230, 56, C.pink, C.white, pop(lt, a)); chip('+ 1 addition', 1280, 230, 56, C.cyan, C.navy, pop(lt, b));
      Q.row(960, 620, Array(7).fill(''), { gap: 210, s: 0.95, mem: true, name: 'array', b: [0, 1, 2, 3, 4, 5, 6].map((i) => ({ hi: i === 4 && lt > c + 0.4 })) });
      K.jump(Q.slotX(0, 7, 210, 960), 500, Q.slotX(4, 7, 210, 960), 500, eio(clamp((lt - c) / 0.7)), C.yellow, 190);
    };
  });
  // 25 · same time for 10 or 10 million
  scene(25, {}, (w, st, cue) => {
    const a = w('ten', 0), b = w('million'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      txt('10 elements', 560, 190, 50, C.ink, { a: fade(lt, a, 0.2) }); Q.row(560, 350, Array(6).fill(''), { gap: 110, s: 0.55, frame: false, b: [{}, {}, { hi: lt > a }, {}, {}, {}] }); K.stopwatch(1500, 280, 0.5, 1.2); txt('1 step', 1500, 430, 50, C.shirt, { a: fade(lt, a, 0.2) });
      if (lt > b - 0.2) { const s = fade(lt, b - 0.2, 0.3); ctx.save(); ctx.globalAlpha = s; txt('10,000,000 elements', 560, 600, 50, C.ink, {}); ctx.restore();
        ctx.save(); ctx.globalAlpha = s; for (let i = 0; i < 5; i++) K.box(250 + i * 110, 730, { s: 0.35, hi: i === 3 }); txt('· · ·', 840, 730, 60, C.ink, {}); for (let i = 0; i < 3; i++) K.box(990 + i * 110, 730, { s: 0.35 }); ctx.restore();
        K.stopwatch(1500, 650, 0.5, 1.2); txt('1 step', 1500, 800, 50, C.shirt, { a: s }); chip('SAME TIME', 960, 560, 44, C.leaf, C.white, pop(lt, b + 0.4)); }
    };
  });
  // 26 · O(1)
  scene(26, { man: { mouth: 'grin', arm: M.hip } }, (w, st, cue) => {
    const a = w('big', 0), b = w('constant'); cue(b, 'pop', 0.5);
    return (lt) => { chart(RC - 220, 260, 620, 420, 'flat', eio(seg(lt, 0.2, 1.8)), C.shirt, 'O(1)'); chip('CONSTANT TIME', RC + 470, 330, 40, C.ink, C.yellow, pop(lt, b)); bigText('O(1)', RC + 470, 470, 120, C.yellow, 0, pop(lt, b)); };
  });
  // 27 · update a value
  scene(27, { man: { mouth: 'smile', arm: M.point, finger: 0.4 } }, (w, st, cue) => {
    const a = w('jump'), b = w('replace'); cue(b, 'boing', 0.5);
    return (lt) => {
      Q.row(RC, 560, V.map((v, i) => (i === 2 && lt > b + 0.25 ? 95 : v)), { idx: true, name: null, b: [{}, {}, { hi: lt > a, sc: lt > b && lt < b + 0.5 ? 1 + 0.2 * Math.sin((lt - b) * 12) : 1 }, {}, {}] });
      K.jump(Q.slotX(0, 5, 190, RC), 440, Q.slotX(2, 5, 190, RC), 440, eio(clamp((lt - a) / 0.6)), C.yellow, 160);
      if (lt > b) chip('78  →  95', RC, 800, 54, C.ink, C.yellow, pop(lt, b));
    };
  });
  // 28 · code
  scene(28, {}, (w, st, cue) => {
    const a = w('index', 0), b = w('setting'), c = w('ninety');
    return (lt) => {
      code(110, 270, ['marks = [85, 92, 78, 64, 90]', 'marks[2] = 95', 'print(marks[2])'], { w: 860, fs: 38, hl: lt > b ? 1 : lt > a ? 0 : -1, upto: 1 + fade(lt, 0.3, 0.5) * 2 });
      Q.row(1440, 560, V.map((v, i) => (i === 2 && lt > c ? 95 : v)), { gap: 150, s: 0.8, idx: true, b: [{}, {}, { hi: lt > b }, {}, {}] });
    };
  });
}

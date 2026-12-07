// Chapter 2 scenes, lines 63-87: real life, pros and cons, two challenges, recap, what's next.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneC(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, card, curves, CCOL, bar, phone } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const RANK = [['O(1)', C.leaf, C.white], ['O(log n)', C.cyan, C.navy], ['O(n)', C.yellow, C.ink], ['O(n log n)', C.pink, C.white], ['O(n²)', C.red, C.white], ['O(2ⁿ)', '#8B3FBF', C.white]];
  const star = (lt, k) => { /* nothing */ };

  // 63 · everywhere
  scene(63, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('matter'), b = w('everywhere'); cue(b, 'boing', 0.5);
    return (lt) => { chip('WHERE DOES THIS MATTER?', RC, 330, 54, C.ink, C.white, pop(lt, a)); bigText('EVERYWHERE', RC, 560, 170, C.yellow, -0.02, eob(seg(lt, b, b + 0.5))); };
  });
  // 64 · search engine
  scene(64, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('search'), b = w('huge'), c = w('fraction'); cue(a, 'pop', 0.5);
    return (lt) => {
      ctx.save(); ctx.globalAlpha = fade(lt, a, 0.3); rr(RC - 330, 250, 660, 100, 50); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); txt('big o notation', RC - 280, 300, 40, C.ink, { align: 'left', w: 700 }); circle(RC + 270, 296, 26, 'rgba(0,0,0,0)'); ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(RC + 266, 292, 22, 0, 7); ctx.stroke(); line([[RC + 282, 308], [RC + 304, 330]], C.ink, 12); ctx.restore();
      for (let i = 0; i < 24; i++) { const s = pop(lt, b + i * 0.03, 0.2); ctx.save(); ctx.translate(RC - 330 + (i % 8) * 94, 470 + Math.floor(i / 8) * 110); ctx.scale(s, s); rr(-34, -42, 68, 84, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); line([[-20, -16], [20, -16]], '#B7B0A0', 6); line([[-20, 2], [20, 2]], '#B7B0A0', 6); ctx.restore(); }
      chip('a huge number of pages', RC, 840, 44, C.ink, C.white, pop(lt, b)); chip('< 1 second', RC + 560, 520, 46, C.leaf, C.white, pop(lt, c));
    };
  });
  // 65 · can't be slow
  scene(65, { man: man({ brow: 0.6 }) }, (w, st, cue) => {
    const a = w('rely'), b = w('slow'); cue(b, 'thud', 0.5);
    return (lt) => { K.stopwatch(RC, 560, 0.45, lt * 5); chip('no room for slow code', RC, 880, 48, C.ink, C.yellow, pop(lt, a)); K.redX(RC + 240, 380, 0.22, clamp((lt - b) * 3)); };
  });
  // 66 · interviews
  scene(66, { man: man({ look: 1, mouth: 'smile' }) }, (w, st, cue) => {
    const a = w('interviews'), b = w('complexity'); cue(a, 'pop', 0.5);
    return (lt) => { ctx.save(); ctx.translate(RC, 470); const s = pop(lt, a, 0.3); ctx.scale(s, s); rr(-420, -150, 840, 300, 50); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-300, 150); ctx.lineTo(-340, 230); ctx.lineTo(-210, 150); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke(); ctx.restore(); txt('What is the time', RC, 420, 56, C.ink, { a: fade(lt, a + 0.2) }); txt('complexity?', RC, 510, 70, C.shirt, { a: fade(lt, b) }); chip('JOB INTERVIEW', RC, 220, 46, C.ink, C.yellow, pop(lt, a)); };
  });
  // 67 · pros and cons intro
  scene(67, { man: pt }, (w, st, cue) => {
    const a = w('strengths'), b = w('limits'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('STRENGTHS', RC - 280, 480, 56, C.leaf, C.white, pop(lt, a)); chip('LIMITS', RC + 280, 480, 56, C.red, C.white, pop(lt, b)); tick(RC - 280, 620, 1.3, pop(lt, a + 0.2)); cross(RC + 280, 620, 1.3, pop(lt, b + 0.2)); };
  });
  // 68 · advantage
  scene(68, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('compare'), b = w('same'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('ADVANTAGE', RC, 230, 50, C.leaf, C.white, pop(lt, 0.2)); card('Compare without running code', RC, 430, null, pop(lt, a), C.leaf, 900); card('Same answer on any computer', RC, 600, null, pop(lt, b), C.leaf, 900); tick(RC - 400, 430 + 0, 0, 0); tick(RC + 400, 520, 1.3, pop(lt, b + 0.3)); };
  });
  // 69 · downside: ignores constants
  scene(69, { man: man({ brow: 0.5 }) }, (w, st, cue) => {
    const a = w('ignores'), b = w('tiny'), c = w('beat'); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('DOWNSIDE: constants are ignored', RC, 210, 44, C.red, C.white, pop(lt, a));
      chip('A: 100 × n  →  O(n)', RC - 330, 360, 40, C.shirt, C.white, pop(lt, a)); chip('B: n × n  →  O(n²)', RC + 330, 360, 40, C.red, C.white, pop(lt, a));
      chip('n = 10', RC, 500, 44, C.ink, C.white, pop(lt, b)); txt('A: 1,000 steps', RC - 330, 610, 46, C.ink, { a: fade(lt, b) }); txt('B: 100 steps', RC + 330, 610, 46, C.leaf, { a: fade(lt, b) });
      chip('on tiny inputs B wins!', RC, 760, 52, C.ink, C.yellow, pop(lt, c)); tick(RC + 330, 690, 1, pop(lt, c));
    };
  });
  // 70 · measure
  scene(70, { man: man() }, (w, st, cue) => {
    const a = w('choose'), b = w('measure'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => { chip('1. Big-O: choose the idea', RC, 380, 50, C.shirt, C.white, pop(lt, a)); txt('↓', RC, 500, 90, C.ink, { a: fade(lt, b - 0.4) }); chip('2. measure real code', RC, 640, 50, C.leaf, C.white, pop(lt, b)); K.stopwatch(RC + 560, 700, 0.18, 1); };
  });

  // 71 · challenge 1
  scene(71, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('loop'), b = w('inside'); cue(a, 'pop', 0.5);
    return (lt) => { chip('CHALLENGE 1', RC, 210, 54, C.pink, C.white, pop(lt, 0.2)); code(600, 300, ['for i in range(n):', '    for j in range(n):', '        print("*")'], { w: 860, fs: 42, hl: lt > b ? 1 : lt > a ? 0 : -1 }); K.qmark(1640, 420, 0.9, pop(lt, w('runs'))); };
  });
  // 72 · pause and think
  scene(72, { man: man({ look: 1, brow: 0.5 }) }, (w, st, cue) => {
    const a = w('complexity'), b = w('pause'); cue(b, 'pop', 0.5);
    return (lt) => { chip('Time complexity?', RC, 330, 64, C.ink, C.white, pop(lt, a)); K.qmark(RC, 560, 1.6, pop(lt, a + 0.2)); chip('PAUSE AND THINK', RC, 820, 60, C.ink, C.yellow, pop(lt, b)); const p = fade(lt, b, 3.5); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(RC, 560, 160, -1.57, -1.57 + 6.28 * p); ctx.stroke(); ctx.restore(); };
  });
  // 73 · answer: outer loop
  scene(73, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('answer'), b = w('outer'), c = w('runs', 0); cue(a, 'pop', 0.5);
    return (lt) => { chip('ANSWER', RC, 210, 54, C.leaf, C.white, pop(lt, a)); code(600, 290, ['for i in range(n):', '    for j in range(n):', '        print("*")'], { w: 860, fs: 42, hl: lt > b ? 0 : -1 }); chip('outer loop: n times', RC + 140, 680, 52, C.shirt, C.white, pop(lt, b)); };
  });
  // 74 · n x n
  scene(74, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('inner'), b = w('squared'); cue(b, 'boing', 0.5);
    return (lt) => {
      for (let r = 0; r < 6; r++) for (let q = 0; q < 6; q++) { const s = pop(lt, a + (r * 6 + q) * 0.04, 0.2); ctx.save(); ctx.translate(RC - 330 + q * 64, 330 + r * 64); ctx.scale(s, s); rr(-26, -26, 52, 52, 10); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
      chip('n × n steps', RC + 300, 420, 54, C.ink, C.white, pop(lt, a + 0.5)); bigText('O(n²)', RC + 300, 590, 130, C.red, 0, pop(lt, b)); tick(RC + 300, 760, 1.2, pop(lt, b + 0.2));
    };
  });

  // 75 · challenge 2
  scene(75, { man: man({ look: 1 }) }, (w, st, cue) => {
    const a = w('million'), b = w('forty'), c = w('pause'); cue(a, 'pop', 0.5);
    return (lt) => { chip('CHALLENGE 2', RC, 210, 54, C.pink, C.white, pop(lt, 0.2)); for (let i = 0; i < 20; i++) K.box(RC - 475 + i * 50, 420, { s: 0.28, sc: pop(lt, a + i * 0.02) }); txt('· · ·', RC + 560, 420, 60, C.ink, { a: fade(lt, a + 0.5) }); chip('1,000,000 sorted numbers', RC, 560, 50, C.ink, C.white, pop(lt, a)); chip('is 42 in the list?', RC, 700, 54, C.ink, C.yellow, pop(lt, b)); chip('PAUSE AND THINK', RC, 850, 44, C.red, C.white, pop(lt, c)); };
  });
  // 76 · answer: halving
  scene(76, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('twenty'), b = w('half'), c = w('million'), d = w('five'); cue(a, 'boing', 0.5);
    return (lt) => { chip('ANSWER: about 20 checks', RC, 250, 56, C.leaf, C.white, pop(lt, a)); chip('1,000,000', RC - 320, 520, 56, C.ink, C.white, pop(lt, b)); txt('→', RC - 60, 520, 90, C.ink, { a: fade(lt, d - 0.2) }); chip('500,000', RC + 220, 520, 56, C.cyan, C.navy, pop(lt, d)); txt('÷ 2 each check', RC, 700, 56, C.red, { a: fade(lt, b) }); };
  });
  // 77 · chain
  scene(77, { man: man() }, (w, st, cue) => {
    const a = w('two'), b = w('so'), c = w('one'); cue(a, 'pop', 0.5);
    return (lt) => { [['500,000', 0], ['250,000', 1], ['125,000', 2], ['...', 3], ['2', 4], ['1', 5]].forEach(([t, i]) => { const x = RC - 525 + i * 210, at = i < 2 ? a - 0.2 + i * 0.2 : b + (i - 2) * 0.35, last = i === 5; chip(t, x, 520, 34, last ? C.leaf : C.cyan, last ? C.white : C.navy, pop(lt, at)); }); chip('until 1 box is left', RC, 760, 52, C.ink, C.yellow, pop(lt, c)); };
  });
  // 78 · binary search O(log n)
  scene(78, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('binary'); cue(a, 'pop', 0.5);
    return (lt) => { chip('BINARY SEARCH', RC, 230, 52, C.ink, C.white, pop(lt, a)); curves(RC - 300, 330, 600, 330, [{ k: 'log', label: 'O(log n)', p: eio(seg(lt, a, a + 1.5)) }]); bigText('O(log n)', RC, 810, 100, C.cyan, 0, pop(lt, a + 0.5)); };
  });
  // 79 · vs linear
  scene(79, { man: man() }, (w, st, cue) => {
    const a = w('checking'), b = w('million'), c = w('which'); cue(b, 'thud', 0.5);
    return (lt) => { chip('binary search: ~20 steps', RC - 100, 330, 44, C.leaf, C.white, pop(lt, a - 0.2)); bar(RC - 450, 420, 900, 56, 20 / 1000000 * 40, C.leaf); chip('one by one: up to 1,000,000 steps', RC - 100, 600, 44, C.red, C.white, pop(lt, a)); bar(RC - 450, 690, 900, 56, eio(seg(lt, a, b + 0.8)), C.red); chip('O(n)', RC + 520, 690, 44, C.ink, C.yellow, pop(lt, c)); };
  });

  // 80 · recap
  scene(80, { man: man({ mouth: 'smile' }) }, (w, st, cue) => {
    const a = w('recap'), b = w('grows'); cue(b, 'pop', 0.5);
    return (lt) => { bigText('RECAP', RC, 330, 150, C.yellow, -0.02, pop(lt, a)); chip('Big-O = how the steps GROW', RC, 560, 56, C.ink, C.white, pop(lt, b)); chip('as the input n grows', RC, 700, 50, C.shirt, C.white, pop(lt, b + 0.5)); };
  });
  // 81 · ranking part 1
  scene(81, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('fastest'), b = w('one'), c = w('log'); cue(a, 'pop', 0.5);
    return (lt) => { chip('FASTEST', 760, 240, 40, C.leaf, C.white, pop(lt, a)); [['O(1)', 0, b], ['O(log n)', 1, c], ['O(n)', 2, c + 0.8]].forEach(([t, i, at]) => chip(t, 760 + i * 380, 480, 56, RANK[i][1], RANK[i][2], pop(lt, at))); };
  });
  // 82 · ranking part 2
  scene(82, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('log'), b = w('squared'), c = w('two'); cue(b, 'pop', 0.5);
    return (lt) => { [0, 1, 2].forEach((i) => chip(RANK[i][0], 760 + i * 380, 300, 44, RANK[i][1], RANK[i][2], 1)); [['O(n log n)', 3, a], ['O(n²)', 4, b], ['O(2ⁿ)', 5, c]].forEach(([t, i, at]) => chip(t, 760 + (i - 3) * 380, 560, 56, RANK[i][1], RANK[i][2], pop(lt, at))); chip('SLOWEST →', 1560, 740, 40, C.red, C.white, pop(lt, c)); };
  });
  // 83 · checklist
  scene(83, { man: pt }, (w, st, cue) => {
    const t = [w('drop'), w('keep'), w('add'), w('multiply'), w('best')]; t.forEach((x) => cue(x, 'pop', 0.4));
    const L = ['Drop the constants', 'Keep the biggest term', 'Add loops that follow', 'Multiply nested loops', 'Best · average · worst · space'];
    return (lt) => L.forEach((s, i) => card(s, RC, 270 + i * 135, i + 1, pop(lt, t[i]), [C.shirt, C.leaf, C.pink, C.red, C.cyan][i]));
  });
  // 84 · next chapter
  scene(84, { man: man({ mouth: 'grin', arm: M.point, finger: 0.4 }) }, (w, st, cue) => {
    const a = w('next'), b = w('strings'), c = w('palindromes'); cue(b, 'boing', 0.5);
    return (lt) => { chip('NEXT: CHAPTER 3', RC, 230, 50, C.ink, C.white, pop(lt, a)); bigText('STRINGS', RC, 400, 170, C.yellow, -0.02, pop(lt, b)); 'RACECAR'.split('').forEach((ch, i) => K.box(RC - 390 + i * 130, 700, { val: ch, s: 0.7, sc: pop(lt, b + 0.3 + i * 0.08), hi: i === 3 && lt > c })); };
  });
  // 85 · shorts
  scene(85, { man: man({ mouth: 'smile' }) }, (w, st, cue) => {
    const a = w('shorts'), b = w('one'); cue(a, 'pop', 0.5);
    return (lt) => { [['O(1)', C.leaf], ['O(n)', C.shirt], ['O(n²)', C.red]].forEach(([t, col], i) => Q.phone(RC - 330 + i * 330, 520, 1, t, col, pop(lt, a + i * 0.35))); chip('60-SECOND SHORTS', RC, 220, 50, C.ink, C.yellow, pop(lt, a)); };
  });
  // 86 · more follow
  scene(86, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('follow'), b = w('squared'), c = w('log'); cue(b, 'pop', 0.5);
    return (lt) => { chip('MORE THIS WEEK', RC, 220, 50, C.ink, C.yellow, pop(lt, a)); Q.phone(RC - 200, 520, 1.1, 'O(n²)', C.red, pop(lt, b)); Q.phone(RC + 200, 520, 1.1, 'O(log n)', C.cyan, pop(lt, c)); };
  });
  // 87 · subscribe
  scene(87, { man: (lt) => ({ arm: lt > 0.3 ? M.wave : M.down, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'), b = w('next'); cue(a, 'boing', 0.5);
    return (lt) => { bigText('SUBSCRIBE', RC, 380, 170, C.red, -0.02, eob(seg(lt, a, a + 0.4))); chip('@codingtrickes', RC, 600, 64, C.ink, C.white, pop(lt, a + 0.3)); chip('SEE YOU IN THE NEXT LESSON', RC, 760, 48, C.yellow, C.ink, pop(lt, b)); };
  });
}

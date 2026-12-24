// Scenes for lines 0-25: intro, nesting dolls, what recursion is, base and recursive case, countdown, factorial.
import { bigText, rr, circle, line } from './core/lib.js';

export function sceneA(E) {
  const { scene, ctx, C, W, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, row, txt, chip, code, tick, cross, pointer, slotX, callBox, dollRow, doll, queuePeople } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const COUNT = ['def countdown(n):', '    if n == 0:', '        print("liftoff")', '        return', '    print(n)', '    countdown(n - 1)'];
  const FACT = ['def factorial(n):', '    if n <= 1:', '        return 1', '    return n * factorial(n - 1)'];
  const down = (x, y0, y1, p = 1, col = C.ink) => { if (p <= 0) return; const y = y0 + (y1 - y0) * p; line([[x, y0], [x, y - 6]], col, 9); ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 18, y - 22); ctx.lineTo(x + 18, y - 22); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const term = (x, y, wd, lines, k, col = C.leaf) => { // dark output window
    const h = 70 + lines.length * 62; ctx.save(); rr(x, y, wd, h, 22); ctx.fillStyle = '#06131F'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
    txt('output', x + 26, y + 32, 28, '#9FB3C8', { align: 'left', w: 800 });
    lines.forEach((l, i) => { const a = clamp(k - i); if (a > 0) txt(l, x + 30, y + 92 + i * 62, 42, col, { align: 'left', mono: true, a }); }); ctx.restore(); };

  // 0 · title
  scene(0, { man: (lt) => ({ arm: lt < 1.6 ? M.wave : M.down, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    cue(0.3, 'pop'); const f = w('calling');
    return (lt) => {
      bigText('RECURSION', RC, 400, 170, C.yellow, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('CHAPTER 7  ·  COMPLETE BEGINNER GUIDE', RC, 590, 38, C.ink, C.white, pop(lt, 0.7));
      chip('A FUNCTION THAT CALLS ITSELF', RC, 730, 44, C.cyan, C.navy, pop(lt, f));
    };
  });
  // 1 · learn 1/2
  scene(1, { man: pt }, (w, st, cue) => {
    const a = w('what'), b = w('two'), c = w('call'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { Q.card('What recursion is', RC, 330, 1, pop(lt, a)); Q.card('The two parts it needs', RC, 500, 2, pop(lt, b)); Q.card('How the call stack works', RC, 670, 3, pop(lt, c)); };
  });
  // 2 · learn 2/2
  scene(2, { man: pt }, (w, st, cue) => {
    const a = w('trace'), b = w('stack'), c = w('mistakes'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { Q.card('Factorial and Fibonacci', RC, 330, 4, pop(lt, a), C.leaf); Q.card('What a stack overflow is', RC, 500, 5, pop(lt, b), C.red); Q.card('The most common mistakes', RC, 670, 6, pop(lt, c), C.pink); };
  });
  // 3 · no experience
  scene(3, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('experience'), d = w('dolls'); cue(a, 'pop', 0.5); cue(d, 'boing', 0.4);
    return (lt) => {
      chip('NO EXPERIENCE NEEDED', RC, 300, 56, C.ink, C.white, pop(lt, a));
      dollRow(RC, 830, clamp((lt - d) * 4, 0, 5), 0);
    };
  });

  // 4 · open the biggest doll
  scene(4, { man: pt }, (w, st, cue) => {
    const o = w('open'), s = w('smaller'); cue(o, 'pop', 0.5); cue(s, 'boing', 0.4);
    return (lt) => {
      chip('OPEN THE BIGGEST DOLL', RC, 250, 50, C.ink, C.white, pop(lt, 0.2));
      dollRow(RC, 830, 5, lt > o ? 1 : 0);
      chip('a smaller one inside', RC + 330, 480, 40, C.yellow, C.ink, pop(lt, s));
    };
  });
  // 5 · keep opening until the tiniest
  scene(5, { man: pt }, (w, st, cue) => {
    const k = w('keep'), t = w('tiniest'), n = w('nothing'); cue(t, 'pop', 0.5); cue(n, 'thud', 0.4);
    return (lt) => {
      chip('KEEP OPENING', RC, 250, 50, C.ink, C.white, pop(lt, 0.2));
      dollRow(RC, 830, 5, Math.min(4, 1 + Math.floor(3.99 * seg(lt, k, t))));
      chip('NOTHING INSIDE', RC + 470, 660, 40, C.red, C.white, pop(lt, n));
    };
  });
  // 6 · same problem, smaller
  scene(6, { man: man({ brow: 1 }) }, (w, st, cue) => {
    const s = w('smaller'), h = w('heart'); cue(s, 'pop', 0.5); cue(h, 'sparkle', 0.6);
    return (lt) => {
      dollRow(RC, 830, 5, 4);
      chip('SAME PROBLEM, SMALLER', RC, 270, 52, C.shirt, C.white, pop(lt, s));
      chip('THE HEART OF RECURSION', RC, 400, 48, C.yellow, C.ink, pop(lt, h));
    };
  });
  // 7 · big problem -> smaller copy -> answer
  scene(7, { man: pt }, (w, st, cue) => {
    const a = w('big'), b = w('smaller'), c = w('answer'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      callBox(RC, 300, 'BIG PROBLEM', { w: 620, h: 100, fs: 48, col: C.cyan, sc: pop(lt, a) });
      down(RC, 360, 450, seg(lt, b - 0.3, b + 0.2));
      callBox(RC, 520, 'SMALLER COPY OF IT', { w: 620, h: 100, fs: 44, hi: true, sc: pop(lt, b) });
      down(RC, 580, 670, seg(lt, c - 0.3, c));
      callBox(RC, 740, 'USE ITS ANSWER', { w: 620, h: 100, fs: 48, done: true, sc: pop(lt, c) });
    };
  });
  // 8 · in code: a call to itself
  scene(8, { man: pt }, (w, st, cue) => {
    const c = w('call'), i = w('itself'); cue(c, 'pop', 0.5); cue(i, 'sparkle', 0.6);
    return (lt) => {
      code(640, 330, ['def solve(problem):', '    ...', '    solve(smaller_problem)'], { w: 900, fs: 42, hl: lt > c ? 2 : -1 });
      chip('A FUNCTION THAT CALLS ITSELF', RC, 230, 48, C.ink, C.white, pop(lt, 0.2));
      chip('the call to itself', 1530, 700, 40, C.red, C.white, pop(lt, i));
    };
  });
  // 9 · the queue question
  scene(9, { man: pt }, (w, st, cue) => {
    const q = w('queue'), a = w('ask'), m = w('many'); cue(q, 'pop', 0.5); cue(m, 'boing', 0.5);
    return (lt) => {
      chip('A LONG QUEUE', RC, 240, 50, C.ink, C.white, pop(lt, q));
      queuePeople(RC, 560, 4, { gap: 230, names: ['A', 'B', 'C', 'YOU'], k: clamp((lt - q) * 3 + 0.5, 0, 4), hi: lt > a ? 3 : -1 });
      chip('FRONT', slotX(0, 4, 230, RC), 770, 34, C.leaf, C.white, pop(lt, q + 0.3));
      chip('how many are ahead of me?', RC + 160, 380, 42, C.yellow, C.ink, pop(lt, m));
    };
  });
  // 10 · answers pass back
  scene(10, { man: pt }, (w, st, cue) => {
    const n = w('nobody'), p = w('passes'), l = w('line'); cue(n, 'pop', 0.5); cue(p, 'whoosh', 0.4);
    const ans = ['0 ahead', '1 ahead', '2 ahead', '3 ahead'];
    return (lt) => {
      chip('NOBODY', slotX(0, 4, 230, RC), 360, 40, C.leaf, C.white, pop(lt, n));
      queuePeople(RC, 560, 4, { gap: 230, names: ['A', 'B', 'C', 'YOU'] });
      ans.forEach((t, i) => chip(t, slotX(i, 4, 230, RC), 760, 38, i === 3 ? C.yellow : C.shirt, i === 3 ? C.ink : C.white, pop(lt, i === 0 ? n + 0.3 : p + (i - 1) * 0.55)));
      chip('1 + 1 + 1 = 3', RC, 880, 46, C.ink, C.white, pop(lt, l));
    };
  });

  // 11 · two parts
  scene(11, { man: pt }, (w, st, cue) => {
    const t = w('two'), b = w('base'), r = w('recursive', 1); cue(b, 'pop', 0.5); cue(r, 'pop', 0.5);
    return (lt) => {
      chip('EVERY RECURSIVE FUNCTION NEEDS', RC, 230, 46, C.ink, C.white, pop(lt, t));
      Q.card('Base case', RC, 430, 1, pop(lt, b), C.leaf); Q.card('Recursive case', RC, 640, 2, pop(lt, r), C.shirt);
    };
  });
  // 12 · base case = tiniest doll / first person
  scene(12, { man: pt }, (w, st, cue) => {
    const s = w('smallest'), t = w('tiniest'), f = w('first'); cue(s, 'pop', 0.5); cue(t, 'pop', 0.5); cue(f, 'pop', 0.5);
    return (lt) => {
      chip('BASE CASE: ANSWER RIGHT AWAY', RC, 250, 50, C.leaf, C.white, pop(lt, s));
      doll(RC - 280, 600, 0.75 * pop(lt, t), { col: C.yellow }); chip('tiniest doll', RC - 280, 800, 40, C.ink, C.white, pop(lt, t));
      Q.person(RC + 280, 600, 'A', C.shirt, 1.4 * pop(lt, f)); chip('first in the queue', RC + 280, 800, 40, C.ink, C.white, pop(lt, f));
      chip('no more calls', RC, 880, 40, C.red, C.white, pop(lt, s + 0.6));
    };
  });
  // 13 · recursive case
  scene(13, { man: pt }, (w, st, cue) => {
    const e = w('everything'), s = w('smaller'), c = w('calls'); cue(e, 'pop', 0.5); cue(s, 'pop', 0.5); cue(c, 'zip', 0.5);
    return (lt) => {
      chip('RECURSIVE CASE', RC, 230, 50, C.shirt, C.white, pop(lt, e));
      ['solve(5)', 'solve(4)', 'solve(3)'].forEach((t, i) => { callBox(RC - 120 + i * 90, 400 + i * 170, t, { w: 400, h: 96, fs: 46, sc: pop(lt, s + i * 0.45), hi: i === 2 }); if (i < 2) down(RC - 120 + i * 90, 400 + i * 170 + 52, 400 + i * 170 + 118, seg(lt, s + i * 0.45 + 0.3, s + i * 0.45 + 0.6)); });
      chip('a little smaller each time', RC + 380, 520, 38, C.yellow, C.ink, pop(lt, s + 0.5));
      chip('calls itself again', RC + 380, 700, 38, C.red, C.white, pop(lt, c));
    };
  });
  // 14 · step 1
  scene(14, { man: pt }, (w, st, cue) => {
    const f = w('first'); cue(f, 'pop', 0.5);
    return (lt) => { chip('HOW TO THINK RECURSIVELY', RC, 230, 48, C.ink, C.white, pop(lt, 0.2)); Q.card('Find the smallest version', RC, 450, 1, pop(lt, f), C.leaf); Q.card('answer it directly', RC, 640, 0, 0); };
  });
  // 15 · steps 2 and 3
  scene(15, { man: pt }, (w, st, cue) => {
    const s = w('second'), t = w('third'); cue(s, 'pop', 0.5); cue(t, 'pop', 0.5);
    return (lt) => {
      chip('HOW TO THINK RECURSIVELY', RC, 230, 48, C.ink, C.white, pop(lt, 0.0));
      Q.card('Find the smallest version', RC, 360, 1, 1, C.leaf); Q.card('Trust the smaller answer', RC, 540, 2, pop(lt, s), C.shirt); Q.card('Use it for this one', RC, 720, 3, pop(lt, t), C.pink);
    };
  });
  // 16 · no base case = forever
  scene(16, { man: man({ mouth: 'o', brow: 1 }) }, (w, st, cue) => {
    const f = w('forever'), s = w('stop'); cue(f, 'thud', 0.5); cue(s, 'pop', 0.5);
    return (lt) => {
      for (let i = 0; i < 6; i++) callBox(RC - 100 + (i % 2) * 40, 330 + i * 100, 'solve(' + (9 - i) + ')', { w: 380, h: 80, fs: 40, sc: pop(lt, 0.2 + i * 0.35), a: 1 - i * 0.1 });
      txt('...', RC - 80, 880, 80, C.ink, { a: pop(lt, f) });
      chip('NO BASE CASE = NEVER STOPS', RC, 235, 40, C.red, C.white, pop(lt, f));
      chip('where does this stop?', 1640, 520, 44, C.yellow, C.ink, pop(lt, s));
    };
  });

  // 17 · countdown: def
  scene(17, { man: pt }, (w, st, cue) => {
    const f = w('function'), n = w('number'); cue(f, 'pop', 0.5);
    return (lt) => {
      chip('EXAMPLE: COUNTDOWN', RC, 210, 50, C.ink, C.white, pop(lt, 0.2));
      code(590, 290, COUNT, { w: 860, fs: 40, upto: lt > f ? 1 : 0, hl: lt > f ? 0 : -1 });
      chip('n = the number', 1650, 420, 38, C.yellow, C.ink, pop(lt, n));
    };
  });
  // 18 · base case
  scene(18, { man: pt }, (w, st, cue) => {
    const b = w('base'), p = w('print'), s = w('stop'); cue(b, 'pop', 0.5);
    return (lt) => {
      chip('BASE CASE', RC, 210, 50, C.leaf, C.white, pop(lt, b));
      code(590, 290, COUNT, { w: 860, fs: 40, upto: 1 + 3 * seg(lt, b, s), hl: lt > s ? 3 : lt > p ? 2 : 1 });
      chip('stop here', 1650, 520, 38, C.red, C.white, pop(lt, s));
    };
  });
  // 19 · recursive case
  scene(19, { man: pt }, (w, st, cue) => {
    const r = w('recursive'), c = w('call'); cue(r, 'pop', 0.5); cue(c, 'zip', 0.5);
    return (lt) => {
      chip('RECURSIVE CASE', RC, 210, 50, C.shirt, C.white, pop(lt, r));
      code(590, 290, COUNT, { w: 860, fs: 40, upto: 4 + 2 * seg(lt, r, c), hl: lt > c ? 5 : 4 });
      chip('smaller: n - 1', 1650, 700, 38, C.yellow, C.ink, pop(lt, c));
    };
  });
  // 20 · run it
  scene(20, { man: pt }, (w, st, cue) => {
    const c = w('three', 0), t = w('three', 1), tw = w('two'), o = w('one'), l = w('liftoff'); cue(c, 'pop', 0.5);
    [t, tw, o, l].forEach((x) => cue(x, 'pop', 0.4));
    return (lt) => {
      code(590, 290, COUNT, { w: 700, fs: 34, hl: -1 });
      chip('countdown(3)', 940, 215, 44, C.ink, C.white, pop(lt, c));
      term(1340, 290, 500, ['3', '2', '1', 'liftoff'], lt > t ? 1 + (lt > tw ? 1 : 0) + (lt > o ? 1 : 0) + (lt > l ? 1 : 0) : 0);
    };
  });
  // 21 · each call handles one number
  scene(21, { man: man({ brow: 1 }) }, (w, st, cue) => {
    const e = w('each'), r = w('rest'), t = w('trick'); cue(e, 'pop', 0.5); cue(t, 'sparkle', 0.6);
    return (lt) => {
      [3, 2, 1, 0].forEach((n, i) => { const y = 310 + i * 150, a = pop(lt, e + i * 0.5);
        callBox(RC - 160, y, 'countdown(' + n + ')', { w: 440, h: 92, fs: 42, sc: a, hi: i === 0 });
        chip(n === 0 ? 'prints liftoff' : 'prints ' + n, RC + 230, y, 36, n === 0 ? C.leaf : C.yellow, C.ink, a);
        if (i < 3) down(RC - 160, y + 50, y + 100, seg(lt, r + i * 0.3, r + i * 0.3 + 0.3)); });
      chip('the rest goes to a smaller call', RC + 340, 880, 36, C.shirt, C.white, pop(lt, r));
      chip('THE WHOLE TRICK', RC - 330, 880, 40, C.ink, C.white, pop(lt, t));
    };
  });

  // 22 · factorial definition
  scene(22, { man: pt }, (w, st, cue) => {
    const f = w('five', 0), f2 = w('five', 1), fo = w('four'), th = w('three'), tw = w('two'), on = w('one'), h = w('hundred'); cue(f, 'pop', 0.4);
    [f2, fo, th, tw, on].forEach((x) => cue(x, 'pop', 0.3)); cue(h, 'sparkle', 0.6);
    const T0 = [f2, fo, th, tw, on], V0 = ['5', '4', '3', '2', '1'];
    return (lt) => {
      chip('FACTORIAL:  5!', RC, 230, 54, C.ink, C.white, pop(lt, f));
      V0.forEach((v, i) => { const x = 700 + i * 170; callBox(x, 520, v, { w: 110, h: 110, fs: 60, sc: pop(lt, T0[i]), col: C.white });
        if (i < 4) txt('×', x + 85, 520, 60, C.ink, { a: pop(lt, T0[i + 1]) }); });
      txt('=', 1520, 520, 70, C.ink, { a: pop(lt, h - 0.3) }); callBox(1680, 520, '120', { w: 190, h: 110, fs: 64, hi: true, sc: pop(lt, h) });
    };
  });
  // 23 · 5! = 5 x 4!
  scene(23, { man: pt }, (w, st, cue) => {
    const f = w('five'), fo = w('four'), hd = w('hiding'); cue(f, 'pop', 0.5); cue(fo, 'pop', 0.5); cue(hd, 'sparkle', 0.5);
    return (lt) => {
      callBox(RC - 380, 480, '5!', { w: 190, h: 120, fs: 70, sc: pop(lt, f) }); txt('=', RC - 240, 480, 80, C.ink, { a: pop(lt, f + 0.2) });
      callBox(RC - 110, 480, '5', { w: 150, h: 120, fs: 70, sc: pop(lt, f + 0.3) }); txt('×', RC - 10, 480, 80, C.ink, { a: pop(lt, fo - 0.1) });
      callBox(RC + 190, 480, '4!', { w: 230, h: 120, fs: 70, sc: pop(lt, fo), hi: lt > hd - 0.5 });
      Q.bracket(RC + 80, RC + 300, 580, C.yellow, 'a smaller problem', pop(lt, hd));
      chip('the same kind, hiding inside', RC, 800, 44, C.shirt, C.white, pop(lt, hd + 0.5));
    };
  });
  // 24 · base and recursive case of factorial
  scene(24, { man: pt }, (w, st, cue) => {
    const b = w('base'), r = w('recursive'); cue(b, 'pop', 0.5); cue(r, 'pop', 0.5);
    return (lt) => {
      Q.card('Base: factorial(1) = 1', RC, 400, 1, pop(lt, b), C.leaf, 940); Q.card('Recursive: n × factorial(n - 1)', RC, 650, 2, pop(lt, r), C.shirt, 940);
    };
  });
  // 25 · python code
  scene(25, { man: pt }, (w, st, cue) => {
    const p = w('python'), i = w('if'), o = w('otherwise'); cue(p, 'pop', 0.5);
    return (lt) => {
      chip('FACTORIAL IN PYTHON', RC, 220, 50, C.ink, C.white, pop(lt, 0.2));
      code(630, 300, FACT, { w: 880, fs: 42, upto: 1 + 3 * seg(lt, p, o + 1), hl: lt > o ? 3 : lt > i ? 1 : 0 });
      chip('base case', 1700, 520, 34, C.leaf, C.white, pop(lt, i)); chip('recursive case', 1700, 640, 34, C.shirt, C.white, pop(lt, o));
    };
  });
}

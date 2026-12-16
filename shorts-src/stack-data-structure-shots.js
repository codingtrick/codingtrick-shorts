// WHAT IS A STACK: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, lineWords } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'LAST IN, FIRST OUT';
const PY = (i) => 1100 - i * 112; // plate i = 0..3, bottom to top
const P0 = 0.45; // frame 0: the top plate is already on its way off

/** plate i leaving the pile: u 0 = resting, 1 = gone off to the upper right */
function flying(i, u, hi) {
  const x = lerp(540, 1500, eio(clamp((u - 0.45) / 0.55)));
  const y = lerp(PY(i), 500, eo(clamp(u / 0.7)));
  K.plate(x, y, 1, i + 1, hi, -0.12 * Math.sin(Math.PI * clamp(u)));
}
/** the pile; u = [u of plate 1..4] */
function pile(u, hiBottom = false) {
  K.counter(540, 1158, 860, true);
  for (let i = 0; i < 4; i++) if (u[i] <= 0) K.plate(540, PY(i), 1, i + 1, i === 0 && hiBottom);
  for (let i = 3; i >= 0; i--) if (u[i] > 0 && u[i] < 1) flying(i, u[i], true);
}
/** frame 0 / loop drawing */
function hookDraw(u = [0, 0, 0, P0], hiB = false) {
  paper();
  K.pill(CLAIM, 540, 330, 66, C.yellow, C.ink);
  pile(u, hiB);
  if (u[3] > 0 && u[3] < 0.6) K.arrow(905, 620, 220, -Math.PI / 2, 1);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 62) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const TX = 540, TB = 1170, IY = (i) => 1094 - i * 140; // tube item slots

  // 0 · hook: plates leave from the top, plate 1 comes out last
  {
    const st = cut(0), la = w('last', 0);
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0, note: 'frame 0: top plate lifting off; 4,3,2 leave; plate 1 is last (yellow)',
      draw(lt) {
        const a = seg(lt, 0.1, 0.75), b = seg(lt, 0.7, 1.45), c = seg(lt, 1.35, la - 0.1);
        hookDraw([0, c, b, lerp(P0, 1, a)], lt > la - 0.1);
        if (lt > la) K.burst(540, PY(0) - 100, 1.3, clamp(1 - (lt - la) * 2));
      } });
    cue(0.1, 'slide', { dur: 0.5, gain: 0.3 }); cue(0.8, 'slide', { dur: 0.5, gain: 0.3 }); cue(1.45, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + la, 'pop', { gain: 0.4 });
  }
  // 1 · pile of plates in the kitchen
  {
    const st = cut(1), pl = w('plates', 1), ki = w('kitchen', 1);
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.04, note: 'student next to a plate pile on the kitchen counter',
      draw(lt) {
        paper();
        head('A PILE OF PLATES', lt);
        K.man({ x: 270, y: 850, s: 0.6, mouth: 'grin', eyes: 'n', brow: 0.3, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, pl - 0.3, pl + 0.1))) });
        K.counter(700, 1050, 640);
        for (let i = 0; i < 5; i++) K.plate(720, 1018 - i * 62, 0.62 * pop(lt, 0.05 + i * 0.12), null, i === 4 && lt > pl);
        if (lt > ki) K.pill('KITCHEN', 720, 540, 48, C.ink, C.white, pop(lt, ki));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.1 + i * 0.12, 'tock', { gain: 0.25 });
  }
  // 2 · add on top, take from the top
  {
    const st = cut(2), ne = w('new', 2), tk = w('take', 2), tp = w('too', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'new plate drops on top; then it is taken back off the top',
      draw(lt) {
        paper();
        head(lt < tk - 0.1 ? 'ADD ON TOP' : 'TAKE FROM TOP', lt, C.ink, C.white, lt < tk - 0.1 ? 0.02 : tk - 0.1);
        K.counter(540, 1158, 860, true);
        for (let i = 0; i < 3; i++) K.plate(540, PY(i), 1, i + 1);
        const d = eo(seg(lt, ne - 0.2, ne + 0.3)), up = eio(seg(lt, tk, tk + 0.6));
        const y = lerp(lerp(520, PY(3), d), 560, up);
        K.plate(540, y, 1, 4, true);
        if (lt < tk) K.arrow(905, 760, 220, Math.PI / 2, pop(lt, 0.1) ? 1 : 0, C.shirt);
        else K.arrow(905, 760, 220, -Math.PI / 2, 1);
      } });
    cue(st, 'whoosh'); cue(st + ne + 0.25, 'thud', { gain: 0.35 }); cue(st + tk, 'slide', { dur: 0.6, gain: 0.3 });
  }
  // 3 · a stack: one open end called the top
  {
    const st = cut(3), one = w('one', 3), tp = w('top', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.03, note: 'memory view: U shaped container, open at the top, TOP marker',
      draw(lt, d, t) {
        K.memory(t);
        head('STACK', lt, C.cyan, C.navy, 0.02, 70);
        K.stackTube(TX, 610, TB);
        for (let i = 0; i < 3; i++) K.stackItem(TX, IY(i), '', { mem: true, hi: i === 2 && lt > tp, sc: pop(lt, 0.1 + i * 0.12) });
        if (lt > one) K.pill('OPEN END', 540, 520, 52, C.white, C.ink, pop(lt, one));
        if (lt > tp) { ctx.save(); ctx.translate(880, IY(2)); K.arrow(0, 0, 150, Math.PI, 1, C.yellow); ctx.restore(); K.pill('TOP', 900, IY(2) - 120, 56, C.yellow, C.ink, pop(lt, tp)); }
      } });
    cue(st, 'whoosh'); cue(st + one, 'pop', { gain: 0.35 }); cue(st + tp, 'pop', { gain: 0.4 });
  }
  // 4 · push A, B, C
  {
    const st = cut(4), pu = w('push', 4), wa = w('watch', 4);
    const ex = (v) => lineWords(4).find((q) => q.w.replace(/[^A-Za-z]/g, '') === v).s - st; // exact letter: 'C' must not match 'called'
    const A = ex('A'), B = ex('B'), Cc = ex('C');
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'PUSH: A, B, C drop into the stack one by one on their words',
      draw(lt, d, t) {
        K.memory(t);
        head('PUSH = ADD', lt, C.yellow, C.ink);
        K.stackTube(TX, 610, TB);
        const at = [A, B, Cc];
        ['A', 'B', 'C'].forEach((v, i) => { if (lt < at[i] - 0.15) return; const u = seg(lt, at[i] - 0.15, at[i] + 0.2); K.stackItem(TX, lerp(500, IY(i), u * u), v, { mem: true, hi: lt < (at[i + 1] ?? 99) - 0.15 }); });
      } });
    cue(st, 'whoosh'); for (const x of [A, B, Cc]) cue(st + x + 0.2, 'thud', { gain: 0.35 });
  }
  // 5 · pop: C comes out first
  {
    const st = cut(5), po = w('pop,', 5), co = w('comes', 5), be = w('because', 5), la = w('last', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.02, note: 'POP: C leaves first; C was last in',
      draw(lt, d, t) {
        K.memory(t);
        head('POP = REMOVE', lt, C.yellow, C.ink);
        K.stackTube(TX, 610, TB);
        K.stackItem(TX, IY(0), 'A', { mem: true }); K.stackItem(TX, IY(1), 'B', { mem: true });
        const u = eio(seg(lt, co - 0.1, co + 0.6));
        K.stackItem(lerp(TX, 790, seg(u, 0.5, 1)), lerp(IY(2), 500, seg(u, 0, 0.6)), 'C', { hi: true, w: lerp(390, 240, u) });
        if (lt > co) K.pill('OUT FIRST', 300, 500, 48, C.white, C.ink, pop(lt, co + 0.2));
        if (lt > la) K.pill('IT WENT IN LAST', 540, 1215, 48, C.yellow, C.ink, pop(lt, la));
      } });
    cue(st, 'whoosh'); cue(st + co - 0.1, 'slide', { dur: 0.7, gain: 0.35 }); cue(st + la, 'pop', { gain: 0.35 });
  }
  // 6 · LIFO
  {
    const st = cut(6), la = w('last', 6), fi = w('first', 6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.05, note: 'LAST IN / FIRST OUT / LIFO',
      draw(lt) {
        paper();
        head('THE RULE', lt);
        K.stepCard(540, 510, 820, 1, 'LAST IN', lt >= la - 0.1 && lt < fi - 0.1, pop(lt, 0.08), 74);
        K.stepCard(540, 710, 820, 2, 'FIRST OUT', lt >= fi - 0.1, pop(lt, la), 74);
        bigText('LIFO', 540, 1010, 260, C.yellow, 0, pop(lt, fi + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + la, 'pop'); cue(st + fi + 0.1, 'slam', { gain: 0.25 });
  }
  // 7 · peek
  {
    const st = cut(7), lk = w('look', 7), tp = w('top', 7), wo = w('without', 7), pk = w('peek', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'magnifier on the top item; nothing moves; PEEK',
      draw(lt, d, t) {
        K.memory(t);
        head(lt > pk - 0.1 ? 'PEEK = JUST LOOK' : 'LOOK AT THE TOP', lt, C.yellow, C.ink, lt > pk - 0.1 ? pk - 0.1 : 0.02);
        K.stackTube(TX, 610, TB);
        K.stackItem(TX, IY(0), 'A', { mem: true }); K.stackItem(TX, IY(1), 'B', { mem: true });
        K.stackItem(TX, IY(1) - 140, 'C', { mem: true, hi: lt > tp });
        const u = eo(seg(lt, lk - 0.2, lk + 0.5));
        K.magnifier(lerp(1100, 700, u), lerp(480, IY(2) - 20, u), 0.85);
        if (lt > wo) K.pill('STILL THERE', 540, 560, 48, C.white, C.ink, pop(lt, wo));
      } });
    cue(st, 'whoosh'); cue(st + lk - 0.2, 'slide', { dur: 0.6, gain: 0.3 }); cue(st + pk, 'pop', { gain: 0.4 });
  }
  // 8 · undo
  {
    const st = cut(8), un = w('undo', 8), ne = w('newest', 8), rv = w('reversed', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'edit history as a stack; UNDO pops the newest change',
      draw(lt) {
        paper();
        head('UNDO', lt, C.ink, C.white, un > 0.05 ? un : 0.02, 70);
        K.stackTube(TX, 610, TB, 480, C.ink);
        K.stackItem(TX, IY(0), 'TYPE', { w: 430 }); K.stackItem(TX, IY(1), 'BOLD', { w: 430 });
        const u = eio(seg(lt, rv - 0.1, rv + 0.6));
        K.stackItem(lerp(TX, 1400, seg(u, 0.45, 1)), lerp(IY(2), 520, seg(u, 0, 0.55)), 'PASTE', { w: 430, hi: lt > ne });
        if (lt > ne) K.pill('NEWEST', 920, IY(2), 46, C.yellow, C.ink, u < 0.05 ? pop(lt, ne) : 0);
      } });
    cue(st, 'whoosh'); cue(st + ne, 'pop', { gain: 0.3 }); cue(st + rv - 0.1, 'zip', { gain: 0.35 });
  }
  // 9 · surprise: function calls
  {
    const st = cut(9), pr = w('program', 9), fu = w('function', 9), sk = w('stack', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.04, note: 'call stack: main(), order(), pay() pile up',
      draw(lt, d, t) {
        K.memory(t);
        head('SURPRISE', lt, C.yellow, C.ink, 0.02, 70);
        K.stackTube(TX, 610, TB, 600);
        const at = [pr, fu, sk - 0.1];
        ['main()', 'order()', 'pay()'].forEach((v, i) => { if (lt < at[i] - 0.15) return; const u = seg(lt, at[i] - 0.15, at[i] + 0.2); K.stackFrame(TX, lerp(500, 1095 - i * 135, u * u), 520, v, i === 2); });
        if (lt > fu) K.pill('THE CALL STACK', 540, 510, 50, C.cyan, C.navy, pop(lt, fu));
      } });
    cue(st, 'whoosh'); for (const x of [pr, fu, sk - 0.1]) cue(st + x + 0.2, 'thud', { gain: 0.3 });
  }
  // 10 · stack overflow
  {
    const st = cut(10), dp = w('deep', 10), er = w('error', 10), ov = w('overflow', 10);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.04, note: 'calls keep piling until they spill past the top: STACK OVERFLOW',
      draw(lt, d, t) {
        K.memory(t);
        const red = lt > er - 0.1;
        head(red ? 'STACK OVERFLOW' : 'TOO DEEP', lt, C.red, C.white, red ? er - 0.1 : 0.02, 66);
        K.stackTube(TX, 610, TB, 600, red ? C.red : C.cyan);
        const n = Math.min(6, 1 + Math.floor(Math.max(0, lt) / Math.max(0.2, ov / 6)));
        for (let i = 0; i < n; i++) K.stackFrame(TX, 1095 - i * 122, 520, 'f()', i === n - 1, 1);
        if (lt > ov) K.warning(940, 560, 0.7 * pop(lt, ov));
      } });
    cue(st, 'whoosh'); cue(st + er - 0.1, 'alarm', { dur: 0.9, gain: 0.3 }); cue(st + ov, 'slam', { gain: 0.3 });
  }
  // 11 · mistake: popping an empty stack
  {
    const st = cut(11), po = w('popping', 11), em = w('empty', 11), ck = w('check', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.04, note: 'pop on an empty stack: red X; then check IS IT EMPTY?',
      draw(lt) {
        paper();
        K.pill('COMMON MISTAKE', 540, 330, 62, C.red, C.white, pop(lt, 0.02));
        K.stackTube(TX, 610, TB, 480, C.ink);
        K.pill('pop()', 540, 500, 56, C.ink, C.white, pop(lt, po));
        if (lt > em) bigText('EMPTY', 540, 900, 110, C.white, 0, pop(lt, em));
        if (lt > em + 0.2 && lt < ck - 0.15) K.redX(540, 900, 0.6 * pop(lt, em + 0.2), 1);
        if (lt > ck - 0.15) K.pill('CHECK: IS IT EMPTY?', 540, 700, 46, C.yellow, C.ink, pop(lt, ck - 0.15));
      } });
    cue(st, 'whoosh'); cue(st + po, 'pop', { gain: 0.35 }); cue(st + em + 0.2, 'slam', { gain: 0.3 }); cue(st + ck, 'pop', { gain: 0.35 });
  }
  // 12 · O(1)
  {
    const st = cut(12), tm = w('time', 12), on = w('only', 12), tp = w('top', 12);
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'O(1); only the top item changes',
      draw(lt) {
        paper();
        K.pill('PUSH AND POP', 540, 330, 58, C.ink, C.white, pop(lt, 0.02));
        bigText('O(1)', 540, 520, 200, C.yellow, 0, pop(lt, 0.15));
        K.stackTube(TX, 690, TB, 440, C.ink);
        for (let i = 0; i < 2; i++) K.stackItem(TX, IY(i), '');
        const u = lt > on ? Math.abs(Math.sin((lt - on) * 3)) : 0;
        K.stackItem(TX, IY(2) - u * 40, '', { hi: lt > on });
        if (lt > tp) K.pill('TOP ONLY', 908, IY(2), 44, C.yellow, C.ink, pop(lt, tp));
      } });
    cue(st, 'whoosh'); cue(st + 0.15, 'slam', { gain: 0.22 }); cue(st + on, 'pop', { gain: 0.3 });
  }
  // 13 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), la = w('last', 13), fi = w('first', 13), fo = w('follow', 13);
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('STACK', 540, 300, 64, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 440, 900, 1, 'LAST IN', lt < fi - 0.1, pop(lt, 0.05), 66);
        K.stepCard(540, 630, 900, 2, 'FIRST OUT', lt >= fi - 0.1 && lt < fo - 0.1, pop(lt, fi - 0.1), 66);
        K.stepCard(540, 820, 900, 3, 'ONE OPEN END: TOP', false, pop(lt, fi + 0.6), 56);
        if (lt > fo - 0.1) K.man({ x: 540, y: 1005, s: 0.19, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + fi - 0.1, 'pop'); cue(st + fi + 0.6, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop: the opening drawing exactly
  {
    const st = cut(14);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// HOW TO REVERSE A STRING: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const HELLO = ['h', 'e', 'l', 'l', 'o'];
const X = (i) => K.slotX(i);
// a row of letter boxes; pairs [[a,b],..] swap places with progress p (0..1); base = letters before the swap
function swapRow(y, base, pairs, p, o = {}) {
  const pos = base.map((_, i) => ({ x: X(i), y, v: base[i], i }));
  pairs.forEach(([a, b]) => {
    const arc = Math.sin(p * Math.PI) * (110 + 40 * Math.abs(b - a) / 2);
    pos[a].x = lerp(X(a), X(b), p); pos[a].y = y - arc;
    pos[b].x = lerp(X(b), X(a), p); pos[b].y = y + arc * 0.55;
  });
  pos.forEach((q) => K.box(q.x, q.y, { val: q.v, mode: o.mem ? 'mem' : 'light', hi: o.hi?.(q.i, q.v), red: o.red?.(q.i), sc: o.sc ? o.sc(q.i) : 1, idx: o.idx ? q.i : null, idxA: o.idxA?.(q.i), idxHi: o.idxHi?.(q.i) }));
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const kidX = (i) => X(i) - 0;

  // 0 · hook
  {
    const st = cut(0), rv = Wd('reverse', 0) - st, sg = Wd('string', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'puzzled student, REVERSE? then A STRING on the words',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1260, s: 1.3, mouth: 'flat', brow: 0.8, look: 0.5 });
        K.qmark(890, 720, pop(lt, 0.15));
        K.pill('REVERSE?', 540, 380, 110, C.ink, C.yellow, pop(lt, rv));
        K.pill('A STRING', 540, 545, 64, C.ink, C.white, pop(lt, sg));
      } });
    cue(st + rv, 'pop'); cue(st + sg, 'pop');
  }
  // 1 · five kids on a bench spelling hello
  {
    const st = cut(1), kd = Wd('kids', 1) - st, bn = Wd('bench', 1) - st, he = Wd('hello', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'five kids on a bench, letters h e l l o above them',
      draw(lt) {
        paper();
        K.bench(540, 1010, 1000);
        for (let i = 0; i < 5; i++) K.sitter(kidX(i), 1020, 0.5, C.shirt, C.shirtShade, { mouth: 'smile' });
        for (let i = 0; i < 5; i++) K.box(X(i), 560, { val: HELLO[i], s: 0.95, sc: pop(lt, he - 0.1 + i * 0.1), hi: lt > he + 0.6 });
        K.pill('FIVE KIDS', 540, 350, 66, C.ink, C.white, pop(lt, kd));
        K.pill('ON A BENCH', 540, 1190, 46, C.ink, C.yellow, pop(lt, bn));
      } });
    cue(st, 'whoosh'); cue(st + kd, 'pop'); cue(st + bn, 'pop'); for (let i = 0; i < 5; i++) cue(st + he - 0.1 + i * 0.1, 'tock', { gain: 0.35 });
  }
  // 2 · the two at the ends swap seats
  {
    const st = cut(2), fl = Wd('flip', 2) - st, en = Wd('ends', 2) - st, sw = Wd('swap', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'h and o kids swap seats on "swap"',
      draw(lt) {
        paper();
        K.bench(540, 1010, 1000);
        const p = eio(seg(lt, sw, sw + 0.7)), arc = Math.sin(p * Math.PI);
        for (let i = 1; i < 4; i++) K.sitter(X(i), 1020, 0.5, C.shirt, C.shirtShade, { mouth: 'smile' });
        const L0 = lerp(X(0), X(4), p), R0 = lerp(X(4), X(0), p);
        K.sitter(L0, 1020 - arc * 120, 0.5, C.shirt, C.shirtShade, { mouth: 'o' });
        K.sitter(R0, 1020 - arc * 120, 0.5, C.shirt, C.shirtShade, { mouth: 'o' });
        for (let i = 1; i < 4; i++) K.box(X(i), 560, { val: HELLO[i], s: 0.95 });
        K.box(L0, 560 - arc * 120, { val: 'h', s: 0.95, hi: lt > en });
        K.box(R0, 560 - arc * 120, { val: 'o', s: 0.95, hi: lt > en });
        K.pill('FLIP THE LINE', 540, 350, 60, C.ink, C.white, pop(lt, fl));
        K.pill('ENDS SWAP', 540, 1190, 54, C.ink, C.yellow, pop(lt, en));
      } });
    cue(st, 'whoosh'); cue(st + fl, 'pop'); cue(st + en, 'pop'); cue(st + sw, 'slide', { dur: 0.7, gain: 0.45 });
  }
  // 3 · next pair swaps, toward the middle
  {
    const st = cut(3), nx = Wd('next', 3) - st, tw = Wd('toward', 3) - st, md = Wd('middle', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.05, note: 'o e l l h: the next pair e,l swaps, middle highlighted',
      draw(lt) {
        paper();
        const p = eio(seg(lt, nx, nx + 0.7));
        swapRow(740, ['o', 'e', 'l', 'l', 'h'], [[1, 3]], p, { hi: (i) => (i === 2 && lt > md), red: () => false });
        K.pill('NEXT PAIR', 540, 430, 66, C.ink, C.white, pop(lt, nx));
        if (lt > tw) K.arrow(540, 985, 560 * eo(seg(lt, tw, tw + 0.5)), 0, 1, C.yellow);
        K.pill('TOWARD THE MIDDLE', 540, 1150, 54, C.ink, C.yellow, pop(lt, md - 0.3));
      } });
    cue(st, 'whoosh'); cue(st + nx, 'slide', { dur: 0.7, gain: 0.45 }); cue(st + tw, 'pop'); cue(st + md, 'pop');
  }
  // 4 · two pointers (memory view)
  {
    const st = cut(4), cd = Wd('code', 4) - st, tp = Wd('pointers', 4) - st, jb = Wd('job', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: row of five cells, L and R pointers appear on "pointers"',
      draw(lt) {
        K.memory(lt);
        K.pill('IN CODE', 540, 380, 62, C.cyan, C.navy, pop(lt, cd));
        K.arrayFrame(800, 5, 172, 'word', pop(lt, 0.1), 540, true);
        HELLO.forEach((v, i) => K.box(X(i), 800, { val: v, mode: 'mem', sc: pop(lt, 0.1 + i * 0.06) }));
        K.ptr(X(0), 560, 'L', pop(lt, tp));
        K.ptr(X(4), 560, 'R', pop(lt, tp + 0.2));
        K.pill('TWO POINTERS', 540, 1050, 62, C.cyan, C.navy, pop(lt, tp));
      } });
    cue(st, 'whoosh'); cue(st + cd, 'pop'); cue(st + tp, 'pop'); cue(st + tp + 0.2, 'pop'); cue(st + jb, 'tock', { gain: 0.4 });
  }
  // 5 · left at 0, right at 4
  {
    const st = cut(5), lf = Wd('left', 5) - st, z = Wd('zero', 5) - st, rt = Wd('right', 5) - st, f = Wd('four', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.04, note: 'indexes show; L on 0 at "left", R on 4 at "right"',
      draw(lt) {
        paper();
        K.arrayFrame(790, 5, 172, 'word', 1);
        HELLO.forEach((v, i) => K.box(X(i), 790, { val: v, idx: i, idxA: pop(lt, 0.1 + i * 0.06), hi: (i === 0 && lt > lf) || (i === 4 && lt > rt), idxHi: (i === 0 && lt > z) || (i === 4 && lt > f) }));
        K.ptr(X(0), 540, 'L', pop(lt, lf));
        K.ptr(X(4), 540, 'R', pop(lt, rt));
        K.pill(lt < rt ? 'LEFT = 0' : 'RIGHT = 4', 540, 1100, 66, C.ink, C.yellow, lt < rt ? pop(lt, z) : pop(lt, f));
      } });
    cue(st, 'whoosh'); cue(st + lf, 'pop'); cue(st + z, 'pop'); cue(st + rt, 'pop'); cue(st + f, 'pop');
  }
  // 6 · swap h and o, move both pointers inward
  {
    const st = cut(6), sw = Wd('swap', 6) - st, mv = Wd('move', 6) - st, inw = Wd('inward', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.04, note: 'h and o swap on "swap", pointers slide to 1 and 3 on "move"',
      draw(lt) {
        paper();
        const p = eio(seg(lt, sw, sw + 0.6)), q = eio(seg(lt, mv, inw));
        const done = p >= 1;
        swapRow(790, HELLO, [[0, 4]], p, { hi: (i) => (i === 0 || i === 4) && lt > sw && !(done && q > 0.3) });
        K.ptr(lerp(X(0), X(1), q), 540, 'L', 1);
        K.ptr(lerp(X(4), X(3), q), 540, 'R', 1);
        K.pill('SWAP', 540, 1100, 66, C.ink, C.yellow, pop(lt, sw));
        K.pill('MOVE INWARD', 540, 330, 58, C.ink, C.white, pop(lt, mv));
      } });
    cue(st, 'whoosh'); cue(st + sw, 'slide', { dur: 0.6, gain: 0.45 }); cue(st + mv, 'slide', { dur: 0.5, gain: 0.35 });
  }
  // 7 · swap e and l, reads olleh
  {
    const st = cut(7), sw = Wd('swap', 7) - st, rd = Wd('reads', 7) - st, ol = Wd('olleh', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.04, note: 'e and l swap; row reads OLLEH; pill OLLEH',
      draw(lt) {
        paper();
        const p = eio(seg(lt, sw, sw + 0.6));
        swapRow(790, ['o', 'e', 'l', 'l', 'h'], [[1, 3]], p, { hi: (i) => lt > sw && (i === 1 || i === 3) && p < 1 || lt > ol - 0.05 });
        K.ptr(X(1), 540, 'L', 1);
        K.ptr(X(3), 540, 'R', 1);
        K.pill('SWAP', 540, 330, 58, C.ink, C.white, pop(lt, sw));
        K.pill('OLLEH', 540, 1100, 90, C.ink, C.yellow, pop(lt, ol));
      } });
    cue(st, 'whoosh'); cue(st + sw, 'slide', { dur: 0.6, gain: 0.45 }); cue(st + ol, 'pop'); cue(st + rd, 'tock', { gain: 0.3 });
  }
  // 8 · middle letter has no partner, stays
  {
    const st = cut(8), md = Wd('middle', 8) - st, pt = Wd('partner', 8) - st, sy = Wd('stays', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.04, note: 'middle l lit, NO PARTNER, STAYS',
      draw(lt) {
        paper();
        ['o', 'l', 'l', 'e', 'h'].forEach((v, i) => K.box(X(i), 790, { val: v, hi: i === 2 && lt > md, sc: i === 2 ? 1 + 0.08 * Math.sin(seg(lt, md, md + 0.4) * Math.PI) : 1 }));
        
        K.pill('NO PARTNER', 540, 1060, 62, C.ink, C.white, pop(lt, pt));
        if (lt > sy) K.tick(880, 1060, 0.7 * pop(lt, sy));
        K.ptr(X(2), 540, 'MIDDLE', pop(lt, md));
      } });
    cue(st, 'whoosh'); cue(st + md, 'pop'); cue(st + pt, 'pop'); cue(st + sy, 'pop');
  }
  // 9 · stop when left meets right
  {
    const st = cut(9), sp = Wd('stop', 9) - st, ml = Wd('meets', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.04, note: 'pointers L and R slide together onto the middle cell, STOP',
      draw(lt) {
        paper();
        ['o', 'l', 'l', 'e', 'h'].forEach((v, i) => K.box(X(i), 790, { val: v, hi: i === 2 && lt > ml }));
        const q = eio(seg(lt, 0.1, ml));
        K.ptr(lerp(X(1), X(2) - 62, q), 540, 'L', 1);
        K.ptr(lerp(X(3), X(2) + 62, q), 540, 'R', 1);
        K.pill('STOP', 540, 340, 100, C.ink, C.yellow, pop(lt, sp));
        K.pill('LEFT MEETS RIGHT', 540, 1080, 52, C.ink, C.white, pop(lt, ml));
      } });
    cue(st, 'whoosh'); cue(st + sp, 'thud', { gain: 0.45 }); cue(st + ml, 'pop');
  }
  // 10 · common mistake: swap every pair, twice
  {
    const st = cut(10), mk = Wd('mistake', 10) - st, ep = Wd('every', 10) - st, sw = Wd('swaps', 10) - st, tw = Wd('twice', 10) - st, bk = Wd('back', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.04, note: 'red MISTAKE; hello flips to olleh then back to hello on "twice"',
      draw(lt) {
        paper();
        const p1 = eio(seg(lt, sw - 0.2, sw + 0.45)), p2 = eio(seg(lt, tw - 0.1, tw + 0.5));
        const back = p2 > 0;
        const row = back ? ['o', 'l', 'l', 'e', 'h'] : HELLO;
        swapRow(790, row, [[0, 4], [1, 3]], back ? p2 : p1, { red: () => lt > tw });
        K.pill('MISTAKE', 540, 340, 84, C.red, C.white, pop(lt, mk));
        K.pill('EVERY PAIR', 540, 1060, 54, C.ink, C.white, pop(lt, ep));
        if (lt > tw) K.pill('TWICE = HELLO AGAIN', 540, 1180, 48, C.red, C.white, pop(lt, tw));
      } });
    cue(st, 'whoosh'); cue(st + mk, 'alarm', { dur: 0.4, gain: 0.4 }); cue(st + sw - 0.2, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + tw - 0.1, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + bk, 'thud', { gain: 0.45 });
  }
  // 11 · strings can't change in place (Python, Java, JavaScript)
  {
    const st = cut(11), py = Wd('python', 11) - st, jv = Wd('java', 11) - st, js = Wd('javascript', 11) - st, ch = Wd('change', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.04, note: 'three language pills; locked row gets a red X on "change"',
      draw(lt) {
        paper();
        K.pill('PYTHON', 250, 330, 50, C.ink, C.white, pop(lt, py));
        K.pill('JAVA', 540, 330, 50, C.ink, C.white, pop(lt, jv));
        K.pill('JAVASCRIPT', 830, 330, 40, C.ink, C.white, pop(lt, js));
        HELLO.forEach((v, i) => K.box(X(i), 800, { val: v, red: lt > ch, sc: pop(lt, 0.2 + i * 0.05) }));
        if (lt > ch) K.redX(540, 800, lerp(1.6, 0.85, eo(seg(lt, ch, ch + 0.2))), 1);
        K.pill('CAN\'T CHANGE IN PLACE', 540, 1120, 50, C.red, C.white, pop(lt, ch));
      } });
    cue(st, 'whoosh'); cue(st + py, 'pop', { gain: 0.5 }); cue(st + jv, 'pop', { gain: 0.5 }); cue(st + js, 'pop', { gain: 0.5 }); cue(st + ch + 0.05, 'slam', { gain: 0.5 });
  }
  // 12 · copy to a list, swap there, join back
  {
    const st = cut(12), cp = Wd('copy', 12) - st, sw = Wd('swap', 12) - st, jn = Wd('join', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.04, note: 'three step cards: 1 COPY, 2 SWAP, 3 JOIN, each on its word',
      draw(lt) {
        paper();
        K.stepCard(540, 480, 800, 1, 'COPY TO LIST', lt > cp && lt < sw, pop(lt, cp));
        K.stepCard(540, 730, 800, 2, 'SWAP THERE', lt > sw && lt < jn, pop(lt, sw));
        K.stepCard(540, 980, 800, 3, 'JOIN BACK', lt > jn, pop(lt, jn));
      } });
    cue(st, 'whoosh'); cue(st + cp, 'pop'); cue(st + sw, 'pop'); cue(st + jn, 'pop');
  }
  // 13 · one touch per letter: O(n)
  {
    const st = cut(13), tc = Wd('touched', 13) - st, o = T.words.find((w) => w.line === 13 && w.w === 'O').s - st;
    const x5 = (i) => X(i);
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.04, note: 'each box lights once in turn, then O(n)',
      draw(lt) {
        paper();
        const k = lt > 0.2 ? Math.min(5, Math.floor((lt - 0.2) / ((tc + 0.6 - 0.2) / 5))) : -1;
        K.pill('EACH LETTER ONCE', 540, 380, 60, C.ink, C.white, pop(lt, 0.1));
        ['o', 'l', 'l', 'e', 'h'].forEach((v, i) => K.box(x5(i), 700, { val: v, hi: i === k, s: 0.95 }));
        if (lt > o) bigText('O(n)', 540, 1050, 190, C.yellow, 0, pop(lt, o, 0.3));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * ((tc + 0.4) / 5), 'tock', { gain: 0.35 }); cue(st + o, 'slam', { gain: 0.5 });
  }
  // 14 · recap
  {
    const st = cut(14), en = Wd('ends', 14) - st, inw = Wd('inward', 14) - st, md = Wd('middle', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.06, note: 'recap: three pills on their words',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 400, 70, C.ink, C.white, pop(lt, 0.1));
        K.pill('1  SWAP THE ENDS', 540, 620, 58, C.ink, C.yellow, pop(lt, en));
        K.pill('2  MOVE INWARD', 540, 800, 58, C.ink, C.white, pop(lt, inw));
        K.pill('3  STOP AT MIDDLE', 540, 980, 58, C.ink, C.white, pop(lt, md));
      } });
    cue(st, 'whoosh'); cue(st + en, 'pop'); cue(st + inw, 'pop'); cue(st + md, 'pop');
  }
  // 15 · loop back
  {
    const st = cut(15), rv = Wd('reverse', 15) - st, bo = Wd('both', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], note: 'student waves, REVERSE? then FROM BOTH ENDS, @codingtrickes',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1180, s: 0.95, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0, 0.35))), mouth: 'smirk', smirk: true, brow: 0.6 });
        K.pill('REVERSE A STRING?', 540, 335, 58, C.ink, C.white, pop(lt, rv));
        ['o', 'l', 'l', 'e', 'h'].forEach((v, i) => K.box(X(i), 485, { val: v, s: 0.8, sc: pop(lt, bo + i * 0.06), hi: lt > bo + 0.4 && (i === 0 || i === 4) }));
        if (lt > bo) bigText('FROM BOTH ENDS', 540, 645, 80, C.yellow, 0, pop(lt, bo));
        K.pill('@codingtrickes', 540, 1130, 60, C.ink, C.yellow, pop(lt, bo));
      } });
    cue(st, 'whoosh'); cue(st + rv, 'pop'); cue(st + bo, 'boing', { gain: 0.5 });
  }
  return { shots: S, cues: CUES };
}

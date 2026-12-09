// WHAT IS A STRING: the shot list (with script.json). Inside Out, flat 2D.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const HELLO = ['h', 'e', 'l', 'l', 'o'];
const x6 = (i) => K.slotX(i, 6, 158);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const row = (y, o = {}) => HELLO.forEach((v, i) => K.box(K.slotX(i), y, { val: v, mode: o.mem ? 'mem' : 'light', hi: o.hi?.(i), sc: o.sc ? o.sc(i) : 1, idx: o.idx ? i : null, idxA: o.idxA?.(i), idxHi: o.idxHi?.(i) }));
  // six cells: HELLO + the null terminator
  const row6 = (y, o = {}) => [...HELLO, '\\0'].forEach((v, i) => {
    const sc = o.sc ? o.sc(i) : 1;
    if (i === 5 && o.gone) return;
    K.box(x6(i), y, { val: v, s: 0.94, mode: o.mem ? 'mem' : 'light', hi: o.hi?.(i), sc });
  });

  // 0 · hook
  {
    const st = cut(0), sg = Wd('string', 0) - st, pr = Wd('programming', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'puzzled student, STRING? on the word',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1260, s: 1.3, mouth: 'flat', brow: 0.8, look: 0.5 });
        K.qmark(890, 720, pop(lt, 0.15));
        K.pill('STRING?', 540, 380, 110, C.ink, C.yellow, pop(lt, sg));
        K.pill('IN PROGRAMMING', 540, 545, 56, C.ink, C.white, pop(lt, pr));
      } });
    cue(st + sg, 'pop'); cue(st + pr, 'pop');
  }
  // 1 · name bracelet
  const bx = [300, 540, 780], by = (x) => 760 - 60 * Math.pow((x - 540) / 360, 2) + 12;
  {
    const st = cut(1), br = Wd('bracelet', 1) - st, bd = Wd('beads', 1) - st, th = Wd('thread', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.05, note: 'thread, beads A M Y drop on "beads"',
      draw(lt) {
        paper();
        K.thread(180, 900, 760, 60);
        ['A', 'M', 'Y'].forEach((c, k) => K.bead(bx[k], by(bx[k]), pop(lt, bd - 0.25 + k * 0.18), c));
        K.pill('NAME BRACELET', 540, 430, 66, C.ink, C.white, pop(lt, br));
        K.pill('ONE THREAD', 540, 1060, 56, C.ink, C.yellow, pop(lt, th));
      } });
    cue(st, 'whoosh'); [0, 1, 2].forEach((k) => cue(st + bd - 0.25 + k * 0.18, 'plop', { gain: 0.35 })); cue(st + th, 'pop');
  }
  // 2 · change the order, change the name: AMY -> MAY
  {
    const st = cut(2), ch = Wd('changing', 2) - st, cn = Wd('changes', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.05, note: 'A and M swap places: AMY becomes MAY',
      draw(lt) {
        paper();
        K.thread(180, 900, 760, 60);
        const p = eio(seg(lt, ch, cn));
        const ax = lerp(bx[0], bx[1], p), mx = lerp(bx[1], bx[0], p), arc = Math.sin(p * Math.PI) * 170;
        K.bead(bx[2], by(bx[2]), 1, 'Y');
        K.bead(mx, by(mx) + arc * 0.9, 1, 'M', p > 0 && p < 1);
        K.bead(ax, by(ax) - arc, 1, 'A', p > 0 && p < 1);
        K.pill('NEW ORDER', 540, 430, 66, C.ink, C.white, pop(lt, ch));
        K.pill(p < 0.99 ? 'AMY' : 'MAY', 540, 1060, 80, C.ink, C.yellow, p < 0.99 ? 1 : pop(lt, cn));
      } });
    cue(st, 'whoosh'); cue(st + ch, 'slide', { dur: 0.6, gain: 0.45 }); cue(st + cn, 'pop');
  }
  // 3 · characters kept in order
  {
    const st = cut(3), sg = Wd('string', 3) - st, ch = Wd('characters', 3) - st, or = Wd('order', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.05, note: 'beads become character boxes M A Y, ordered arrow',
      draw(lt) {
        paper();
        K.pill('STRING', 540, 420, 88, C.ink, C.yellow, pop(lt, sg));
        ['M', 'A', 'Y'].forEach((c, k) => K.box(310 + k * 230, 740, { val: c, s: 1.2, sc: pop(lt, 0.1 + k * 0.1), hi: lt > ch + k * 0.25 && lt < ch + (k + 1) * 0.25 }));
        K.pill('CHARACTERS', 540, 580, 52, C.ink, C.white, pop(lt, ch));
        if (lt > or - 0.1) K.arrow(540, 930, 620 * eo(seg(lt, or - 0.1, or + 0.3)), 0, 1);
        K.pill('IN ORDER', 540, 1085, 62, C.ink, C.white, pop(lt, or));
      } });
    cue(st, 'whoosh'); cue(st + ch, 'pop'); cue(st + or, 'slide', { dur: 0.4, gain: 0.4 });
  }
  // 4 · hello as an array of five boxes (memory view)
  {
    const st = cut(4), he = Wd('hello', 4) - st, ar = Wd('array', 4) - st, fv = Wd('five', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: HELLO drops into five cells of an array',
      draw(lt) {
        K.memory(lt);
        bigText('"hello"', 540, 450, 150, C.white, 0, pop(lt, he));
        K.arrayFrame(780, 5, 172, 'word', pop(lt, ar), 540, true);
        HELLO.forEach((v, i) => {
          const a = ar + i * 0.14;
          if (lt < a) K.emptySlot(K.slotX(i), 780, pop(lt, 0.1 + i * 0.05), C.cyan);
          else K.box(K.slotX(i), 780, { val: v, mode: 'mem', sc: pop(lt, a) });
        });
        K.pill('5 BOXES', 540, 1030, 66, C.cyan, C.navy, pop(lt, fv));
      } });
    cue(st, 'whoosh'); cue(st + he, 'pop'); for (let i = 0; i < 5; i++) cue(st + ar + i * 0.14, 'tock', { gain: 0.4 }); cue(st + fv, 'pop');
  }
  // 5 · index zero and index four
  {
    const st = cut(5), h = Wd('h', 5) - st, z = Wd('zero', 5) - st, o = Wd('o', 5) - st, f = Wd('four', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.04, note: 'index circles; h at 0 lights, then o at 4',
      draw(lt) {
        paper();
        K.arrayFrame(720, 5, 172, 'word', 1);
        const second = lt > o - 0.05;
        HELLO.forEach((v, i) => K.box(K.slotX(i), 720, { val: v, hi: second ? i === 4 : (i === 0 && lt > h), idx: i, idxA: pop(lt, 0.1 + i * 0.07), idxHi: second ? (i === 4 && lt > f) : (i === 0 && lt > z) }));
        if (lt > h) K.arrow(K.slotX(second ? 4 : 0), 500, 160, Math.PI / 2, 1);
        if (!second) K.pill('INDEX 0', 540, 1040, 66, C.ink, C.yellow, pop(lt, z));
        else K.pill('INDEX 4', 540, 1040, 66, C.ink, C.yellow, pop(lt, f));
      } });
    cue(st, 'whoosh'); cue(st + z, 'pop'); cue(st + o, 'tock'); cue(st + f, 'pop');
  }
  // 6 · spaces, digits and symbols
  {
    const st = cut(6), sp = Wd('spaces', 6) - st, dg = Wd('digits', 6) - st, sy = Wd('symbols', 6) - st, ch = Wd('characters', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.05, note: 'three boxes: space, 7, ! each on its word',
      draw(lt) {
        paper();
        [[sp, '␣', 'SPACE'], [dg, '7', 'DIGIT'], [sy, '!', 'SYMBOL']].forEach(([a, v, name], k) => {
          const x = 240 + k * 300;
          K.box(x, 680, { val: v, s: 1.35, sc: pop(lt, a), hi: lt > ch });
          K.pill(name, x, 870, 40, C.ink, C.white, pop(lt, a));
        });
        K.pill('ALL CHARACTERS', 540, 440, 64, C.ink, C.yellow, pop(lt, ch));
      } });
    cue(st, 'whoosh'); [sp, dg, sy].forEach((a) => cue(st + a, 'pop', { gain: 0.5 })); cue(st + ch, 'sparkle', { dur: 0.4, gain: 0.4 });
  }
  // 7 · "42" in quotes is text
  {
    const st = cut(7), ft = Wd('forty', 7) - st, qu = Wd('quotes', 7) - st, tx = Wd('text', 7) - st, nm = Wd('not', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.05, note: '42 gets quotes: two character boxes, TEXT not number',
      draw(lt) {
        paper();
        if (lt > ft) bigText(lt > qu ? '"42"' : '42', 540, 470, 220, C.white, 0, lt > qu ? pop(lt, qu) : pop(lt, ft));
        K.box(450, 760, { val: '4', sc: pop(lt, tx - 0.2), hi: lt > tx });
        K.box(630, 760, { val: '2', sc: pop(lt, tx - 0.1), hi: lt > tx });
        K.pill('TEXT (A STRING)', 540, 940, 58, C.ink, C.yellow, pop(lt, tx));
        K.pill('NOT A NUMBER', 540, 1095, 52, C.red, C.white, pop(lt, nm));
      } });
    cue(st, 'whoosh'); cue(st + qu, 'pop'); cue(st + tx, 'pop'); cue(st + nm, 'thud', { gain: 0.45 });
  }
  // 8 · surprise: in C, six boxes
  {
    const st = cut(8), su = Wd('surprise', 8) - st, c = Wd('c', 8) - st, he = Wd('hello', 8) - st, six = Wd('six', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.05, note: 'five boxes, then a sixth mystery box pops on "six"',
      draw(lt) {
        paper();
        K.warning(540, 420, 0.62 * pop(lt, su));
        K.pill('IN CLASSIC C', 540, 590, 56, C.ink, C.white, pop(lt, c));
        HELLO.forEach((v, i) => K.box(x6(i), 810, { val: v, s: 0.94, sc: pop(lt, 0.15 + i * 0.07) }));
        if (lt < six) K.emptySlot(x6(5), 810, 0.94 * pop(lt, he), C.ink);
        else { K.box(x6(5), 810, { val: '?', s: 0.94, hi: true, sc: pop(lt, six) }); K.shockLines(x6(5), 810, 88, 1 - seg(lt, six + 0.2, six + 0.8)); }
        K.pill('6 BOXES!', 540, 1050, 80, C.ink, C.yellow, pop(lt, six));
      } });
    cue(st, 'whoosh'); cue(st + su, 'alarm', { dur: 0.4, gain: 0.4 }); cue(st + six, 'slam', { gain: 0.5 });
  }
  // 9 · hidden null character marks the end (memory view)
  {
    const st = cut(9), nu = Wd('null', 9) - st, en = Wd('end', 9) - st, sp = Wd('stops', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.04, note: 'memory: sixth cell is \\0, END then STOP HERE',
      draw(lt) {
        K.memory(lt);
        K.pill('NULL CHARACTER', 540, 420, 62, C.cyan, C.navy, pop(lt, nu));
        HELLO.forEach((v, i) => K.box(x6(i), 760, { val: v, s: 0.94, mode: 'mem' }));
        if (lt > nu) K.box(x6(5), 760, { val: '\\0', s: 0.94, hi: true, sc: pop(lt, nu) }); else K.emptySlot(x6(5), 760, 0.94, C.cyan);
        if (lt > en) K.arrow(x6(5), 580, 160, Math.PI / 2, 1);
        K.pill('END', x6(5) - 20, 925, 52, C.ink, C.white, pop(lt, en));
        K.pill('STOP HERE', 540, 1085, 66, C.ink, C.yellow, pop(lt, sp));
      } });
    cue(st, 'whoosh'); cue(st + nu, 'pop'); cue(st + en, 'pop'); cue(st + sp, 'thud', { gain: 0.45 });
  }
  // 10 · forget its box: reading runs into other memory
  {
    const st = cut(10), fg = Wd('forget', 10) - st, rd = Wd('read', 10) - st, ot = Wd('other', 10) - st;
    const xs = (i) => 110 + i * 123;
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.03, note: 'memory: no \\0, read pointer runs on into red cells',
      draw(lt) {
        K.memory(lt);
        K.pill('NO \\0 BOX', 540, 440, 66, C.red, C.white, pop(lt, fg));
        const k = lt > rd ? Math.min(7, Math.floor((lt - rd) / 0.17)) : -1;
        HELLO.forEach((v, i) => K.box(xs(i), 760, { val: v, s: 0.72, mode: 'mem', hi: i === k }));
        [5, 6, 7].forEach((i) => K.takenCell(xs(i), 760, 0.72, i <= k));
        if (k >= 0) K.arrow(xs(k), 610, 160, Math.PI / 2, 1);
        K.pill('word', xs(2), 880, 42, C.cyan, C.navy, 1);
        K.pill('OTHER MEMORY', xs(6), 880, 38, C.red, C.white, pop(lt, ot));
        if (lt > ot) K.warning(540, 1070, 0.55 * pop(lt, ot));
      } });
    cue(st, 'whoosh'); cue(st + fg, 'pop'); for (let i = 0; i < 5; i++) cue(st + rd + i * 0.17, 'tock', { gain: 0.35 }); cue(st + ot, 'alarm', { dur: 0.5, gain: 0.45 });
  }
  // 11 · read one letter by index: O(1)
  {
    const st = cut(11), ix = Wd('index', 11) - st, ins = Wd('instant', 11) - st, o = T.words.find((w) => w.line === 11 && w.w === 'O').s - st;
    add({ id: 'S12', at: st, cam: [540, 760], zoom: 0.04, note: 'jump straight to word[1] = e, O(1)',
      draw(lt) {
        paper();
        K.pill('word[1]', 540, 420, 66, C.ink, C.white, pop(lt, 0.15));
        HELLO.forEach((v, i) => K.box(K.slotX(i), 770, { val: v, idx: i, hi: i === 1 && lt > ins, idxHi: i === 1 && lt > ix }));
        K.jump(120, 600, K.slotX(1), 670, eo(seg(lt, ix, ins)), C.yellow, 130);
        K.pill('INSTANT', 700, 570, 52, C.ink, C.yellow, pop(lt, ins));
        if (lt > o) bigText('O(1)', 540, 1070, 170, C.yellow, 0, pop(lt, o, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + ix, 'zip', { gain: 0.5 }); cue(st + ins, 'pop'); cue(st + o, 'slam', { gain: 0.5 });
  }
  // 12 · C finds the length by counting
  {
    const st = cut(12), ln = Wd('length', 12) - st, ct = Wd('counting', 12) - st, mk = Wd('marker', 12) - st;
    const step = (mk - ct) / 5;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.04, note: 'arrow walks the cells, count climbs to 5, stops at \\0',
      draw(lt) {
        paper();
        K.pill('LENGTH?', 540, 420, 70, C.ink, C.white, pop(lt, ln));
        const k = lt > ct ? Math.min(5, Math.floor((lt - ct) / step)) : -1;
        row6(750, { hi: (i) => i === k });
        if (k >= 0) K.arrow(x6(k), 570, 160, Math.PI / 2, 1);
        K.countCard(540, 1035, 1.05 * pop(lt, 0.2), String(clamp(k + 1, 0, 5)), k === 5, 'length');
      } });
    cue(st, 'whoosh'); cue(st + ln, 'pop'); for (let i = 0; i < 6; i++) cue(st + ct + i * step, 'tock', { gain: 0.4 });
  }
  // 13 · longer string, longer wait: O(n)
  {
    const st = cut(13), lg = Wd('longer', 13) - st, tk = Wd('takes', 13) - st, o = Wd('o', 13) - st;
    const text = 'datastructures';
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.04, note: 'long string scanned cell by cell, stopwatch, O(n)',
      draw(lt) {
        paper();
        K.stopwatch(540, 460, 0.44 * pop(lt, tk), lt * 4);
        const k = Math.floor(seg(lt, lg, o) * 14);
        for (let i = 0; i < 15; i++) {
          const x = 190 + (i % 5) * 175, y = 700 + Math.floor(i / 5) * 128;
          K.box(x, y, { val: i < 14 ? text[i] : '\\0', s: 0.7, hi: i === k, sc: pop(lt, 0.05 + i * 0.02) });
        }
        if (lt > o) bigText('O(n)', 540, 1135, 140, C.yellow, 0, pop(lt, o, 0.3));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + lg + i * 0.25, 'tock', { gain: 0.35 }); cue(st + o, 'slam', { gain: 0.5 });
  }
  // 14 · other languages save the length
  {
    const st = cut(14), lg = Wd('languages', 14) - st, sv = Wd('save', 14) - st, sk = Wd('skip', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.04, note: 'saved length card next to the string, NO COUNTING',
      draw(lt) {
        paper();
        K.pill('MANY OTHER LANGUAGES', 540, 410, 52, C.ink, C.white, pop(lt, lg - 0.2));
        K.countCard(540, 650, 1.15 * pop(lt, sv), '5', true, 'length');
        K.pill('SAVED', 850, 560, 44, C.ink, C.yellow, pop(lt, sv + 0.2));
        row(920, { sc: (i) => pop(lt, 0.1 + i * 0.06) });
        K.pill('NO COUNTING', 540, 1090, 60, C.ink, C.white, pop(lt, sk));
        K.tick(870, 1090, 0.7 * pop(lt, sk + 0.15));
      } });
    cue(st, 'whoosh'); cue(st + sv, 'pop'); cue(st + sk, 'pop');
  }
  // 15 · recap
  {
    const st = cut(15), rw = Wd('row', 15) - st, ch = Wd('characters', 15) - st, or = Wd('order', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 760], zoom: 0.06, note: 'recap: a row of characters, in order',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 420, 70, C.ink, C.white, pop(lt, 0.1));
        K.pill('STRING =', 540, 560, 66, C.ink, C.yellow, pop(lt, 0.4));
        K.arrayFrame(790, 5, 172, '', pop(lt, rw));
        row(790, { sc: (i) => pop(lt, rw + i * 0.08), hi: () => lt > ch });
        K.pill('CHARACTERS', 540, 970, 58, C.ink, C.white, pop(lt, ch));
        K.pill('IN ORDER', 540, 1100, 58, C.ink, C.white, pop(lt, or));
      } });
    cue(st, 'whoosh'); cue(st + rw, 'pop'); cue(st + ch, 'pop'); cue(st + or, 'pop');
  }
  // 16 · loop back
  {
    const st = cut(16), ty = Wd('type', 16) - st, nm = Wd('name', 16) - st, re = Wd('really', 16) - st;
    add({ id: 'S17', at: st, cam: [540, 760], note: 'student waves, YOUR NAME beads, REALLY?, @codingtrickes',
      draw(lt) {
        paper();
        K.man({ x: 540, y: 1180, s: 0.95, arm: K.armPose(K.ARM.down, K.ARM.wave, eio(seg(lt, 0, 0.35))), mouth: 'smirk', smirk: true, brow: 0.6 });
        if (lt > ty) K.thread(200, 880, 470, 30);
        ['N', 'A', 'M', 'E'].forEach((c, k) => K.bead(300 + k * 160, 478, 0.72 * pop(lt, nm + k * 0.09), c));
        if (lt > re) bigText('A STRING?', 540, 330, 92, C.yellow, 0, pop(lt, re));
        K.pill('@codingtrickes', 540, 1130, 60, C.ink, C.yellow, pop(lt, ty));
      } });
    cue(st, 'whoosh'); cue(st + nm, 'plop', { gain: 0.4 }); cue(st + re, 'boing', { gain: 0.5 });
  }
  return { shots: S, cues: CUES };
}

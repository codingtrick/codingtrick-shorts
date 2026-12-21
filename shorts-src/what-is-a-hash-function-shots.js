// WHAT IS A HASH FUNCTION: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'SAME KEY, SAME NUMBER';
const X = K.HT.X;
const nrm = (s) => String(s).toLowerCase().replace(/[^a-z0-9']+/g, '');
const ROW1 = 640, ROW2 = 900;

/** one row of the machine: chip -> HASH -> box. u = progress of the run (0 = just started, "?" in the box) */
function runRow(y, chip, val, u, hi = false, s = 1) {
  K.wordChip(chip, 200, y, s, hi);
  K.qChevron(375, y, 1, 0.8 * s, u > 0 && u < 1 ? C.yellow : C.white);
  K.pill('HASH', 560, y, 76 * s, C.cyan, C.navy, 1);
  K.qChevron(745, y, 1, 0.8 * s, u > 0 && u < 1 ? C.yellow : C.white);
  K.box(900, y, { val: u > 0.9 ? val : '?', s: 0.9 * s, hi: hi || u > 0.9 });
}
/** frame 0 / loop drawing: cat already hashed to 3 in the first row, the second run of cat is mid-way (u = progress) */
function hookDraw(u = 0) {
  paper();
  K.pill(CLAIM, 540, 330, 56, C.yellow, C.ink);
  runRow(ROW1, 'cat', 3, 1, true);
  runRow(ROW2, 'cat', 3, u);
  K.jump(200, ROW2 - 70, 560, ROW2 - 100, lerp(0.6, 1, u), C.yellow, 90);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const wx = (word, i, n = 0) => { const h = T.words.filter((x) => x.line === i && nrm(x.w) === word)[n]; if (!h) throw new Error(`exact word ${word} missing in line ${i}`); return h.s - cut(i); };
  const abs = (word, i, n = 0) => wx(word, i, n) + cut(i);

  // 0 · hook: frame 0 = the same key already hashed to 3, the second run of cat is mid-way
  {
    const mi = w('mind', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: cat -> HASH -> 3 done, second run of cat mid-way',
      draw(lt) {
        hookDraw(eio(seg(lt, 0.3, 1.3)));
        if (lt > mi - 0.1) K.pill('NEVER CHANGES', 540, 1130, 48, C.white, C.ink, pop(lt, mi - 0.1));
      } });
    cue(0.3, 'slide', { dur: 0.8, gain: 0.3 }); cue(1.3, 'thud', { gain: 0.3 }); cue(mi - 0.1, 'pop', { gain: 0.3 });
  }
  // 1 · mail sorter
  {
    const st = cut(1), so = w('sorter', 1), na = w('name', 1), pi = w('picks', 1), bi = wx('bin', 1);
    const dest = 2, e = (lt) => eio(seg(lt, na + 0.1, na + 0.7)), j = (lt) => eio(seg(lt, pi, pi + 0.7));
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.03, note: 'envelope RIA goes in the sorter, comes out into bin 2',
      draw(lt) {
        paper(); head('MAIL SORTER', lt, C.ink, C.white);
        K.sorter(540, 640, 1, 'SORTER');
        K.bins(1000, 4, { hi: lt > bi ? dest : -1, sc: (i) => pop(lt, so + i * 0.06) });
        const a = e(lt), b = j(lt);
        if (lt > na && lt < pi) K.envelope(lerp(150, 500, a), lerp(520, 640, a), 0.55 * (1 - 0.4 * a), 'RIA');
        if (lt >= pi) { const u = b, x = lerp(540, K.binX(dest), u), y = lerp(760, 930, u) - Math.sin(u * Math.PI) * 60; K.envelope(x, y, 0.5, 'RIA'); }
      } });
    cue(st, 'whoosh'); cue(st + so, 'pop', { gain: 0.3 }); cue(st + na + 0.1, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + pi, 'slide', { dur: 0.6, gain: 0.25 }); cue(st + bi, 'thud', { gain: 0.25 });
  }
  // 2 · hash function: key in, slot number out
  {
    const st = cut(2), hf = w('hash', 2), ke = wx('key', 2), pk = w('picks', 2), sl = wx('slot', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'cat chip -> HASH FUNCTION -> slot number',
      draw(lt) {
        paper(); head('HASH FUNCTION', lt, C.yellow, C.ink, hf - 0.1, 58);
        K.wordChip('cat', 210, 820, pop(lt, ke - 0.1), true);
        K.pill('KEY', 210, 940, 44, C.ink, C.white, pop(lt, ke));
        K.qChevron(380, 820, 1, 0.8, C.yellow, pop(lt, ke));
        K.pill('HASH', 560, 820, 76, C.cyan, C.navy, pop(lt, hf));
        K.qChevron(740, 820, 1, 0.8, C.yellow, pop(lt, pk));
        K.box(900, 820, { val: 3, s: 0.9, hi: true, sc: pop(lt, sl) });
        K.pill('SLOT NUMBER', 880, 960, 40, C.ink, C.white, pop(lt, sl));
      } });
    cue(st, 'whoosh'); cue(st + hf, 'pop', { gain: 0.35 }); cue(st + ke, 'pop', { gain: 0.25 }); cue(st + sl, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 3 · letters = place in the alphabet
  {
    const st = cut(3), ad = w('add', 3), pl = w('place', 3), al = w('alphabet', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'tiles C A T get their place numbers 3 1 20',
      draw(lt) {
        paper(); head('LETTER = PLACE', lt, C.ink, C.white, 0.02, 56);
        [['C', 3], ['A', 1], ['T', 20]].forEach(([l, n], i) => {
          K.tile(250 + i * 290, 680, 0.9 * pop(lt, ad + i * 0.1), l, lt > pl && i === 2);
          if (lt > pl + 0.12 * i) K.pill(String(n), 250 + i * 290, 860, 56, C.cyan, C.navy, pop(lt, pl + 0.12 * i));
        });
        if (lt > al) K.pill('A=1   B=2   C=3  ...  Z=26', 540, 1060, 44, C.white, C.ink, pop(lt, al));
      } });
    cue(st, 'whoosh'); [0, 0.1, 0.2].forEach((o) => cue(st + ad + o, 'pop', { gain: 0.25 })); cue(st + pl, 'pop', { gain: 0.3 }); cue(st + al, 'pop', { gain: 0.3 });
  }
  // 4 · 3 + 1 + 20 = 24
  {
    const st = cut(4), th = w('three', 4), on = w('one', 4), tw = w('twenty', 4), tf = wx('twentyfour', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: '3 + 1 + 20 builds up, = 24 slams in',
      draw(lt) {
        paper(); head('ADD THEM UP', lt, C.ink, C.white, 0.02, 56);
        K.pill('CAT', 540, 520, 56, C.white, C.ink, pop(lt, 0.03));
        if (lt > th) K.box(190, 760, { val: 3, s: 1, hi: false, sc: pop(lt, th) });
        if (lt > on - 0.12) { bigText('+', 365, 760, 130, C.ink, 0, pop(lt, on - 0.12)); K.box(540, 760, { val: 1, s: 1, sc: pop(lt, on - 0.12) }); }
        if (lt > tw - 0.1) { bigText('+', 715, 760, 130, C.ink, 0, pop(lt, tw - 0.1)); K.box(890, 760, { val: 20, s: 1, sc: pop(lt, tw - 0.1) }); }
        if (lt > tf - 0.1) bigText('= 24', 540, 1020, 200, C.yellow, 0, pop(lt, tf - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + th, 'pop', { gain: 0.3 }); cue(st + on - 0.12, 'pop', { gain: 0.3 }); cue(st + tw - 0.1, 'pop', { gain: 0.3 }); cue(st + tf - 0.1, 'slam', { gain: 0.22 });
  }
  // 5 · divide by 7, remainder 3 -> slot 3
  {
    const st = cut(5), se = w('seven', 5), re = w('remainder', 5), sl = wx('slot', 5), th = wx('three', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.03, note: '24 mod 7 = 3: slot 3 of the table lights up',
      draw(lt) {
        K.memory(lt); head('24 ÷ 7', lt, C.yellow, C.ink, 0.02, 64);
        K.hashTable({ hi: lt > sl ? 3 : -1, sc: (i) => pop(lt, se + i * 0.05) });
        K.pill('SEVEN SLOTS: 0 TO 6', 540, 640, 44, C.cyan, C.navy, pop(lt, se));
        if (lt > re) K.pill('REMAINDER: 3', 540, 1130, 56, C.white, C.ink, pop(lt, re));
        if (lt > th) K.jump(540, 760, K.HT.X(3), 800, eio(seg(lt, th, th + 0.45)), C.yellow, 90);
      } });
    cue(st, 'whoosh'); cue(st + se, 'pop', { gain: 0.3 }); cue(st + re, 'pop', { gain: 0.3 }); cue(st + th, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 6 · run it again: always 3
  {
    const st = cut(6), ag = w('again', 6), sk = w('same', 6), ti = w('time', 6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.03, note: 'three runs of cat, all give 3',
      draw(lt) {
        paper(); head('RUN IT AGAIN', lt, C.ink, C.white, 0.02, 56);
        const rows = [560, 760, 960];
        rows.forEach((y, i) => {
          const a = i === 0 ? 1 : pop(lt, i === 1 ? ag : ag + 0.55);
          if (a <= 0) return;
          ctx.save(); ctx.translate(0, y); ctx.scale(1, 1); ctx.translate(0, -y);
          K.pill('RUN ' + (i + 1), 120, y - 78, 30, C.ink, C.white, a);
          runRow(y, 'cat', 3, 1, lt > sk && i === 0, 0.85 * a);
          ctx.restore();
        });
        if (lt > ti) K.pill('ALWAYS 3', 540, 1130, 56, C.yellow, C.ink, pop(lt, ti));
      } });
    cue(st, 'whoosh'); cue(st + ag, 'pop', { gain: 0.3 }); cue(st + ag + 0.55, 'pop', { gain: 0.3 }); cue(st + ti, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 7 · if it changed its mind: wrong slot, never found
  {
    const st = cut(7), ch = w('changed', 7), lk = w('look', 7), wr = w('wrong', 7), fi = w('find', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'cat stored in slot 3, but the lookup lands in slot 5: red X',
      draw(lt) {
        K.memory(lt); head('NUMBER CHANGED', lt, C.red, C.white, 0.02, 56);
        K.hashTable({ vals: [null, null, null, 'meow', null, null, null], red: lt > wr ? [5] : [] });
        if (lt > ch) K.wordChip('cat', 250, 620, pop(lt, ch), true);
        K.jump(300, 690, K.HT.X(5), 800, eio(seg(lt, lk, lk + 0.5)), C.yellow, 130);
        if (lt > wr) K.pill('WRONG SLOT', 820, 1130, 48, C.red, C.white, pop(lt, wr));
        if (lt > fi) K.redX(K.HT.X(5), 900, 0.4 * pop(lt, fi), 1);
      } });
    cue(st, 'whoosh'); cue(st + ch, 'pop', { gain: 0.3 }); cue(st + lk, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + wr, 'alarm', { dur: 0.4, gain: 0.2 }); cue(st + fi, 'slam', { gain: 0.2 });
  }
  // 8a · the toy has a flaw
  {
    const st = cut(8), fl = w('flaw', 8);
    const an = abs('ant', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'warning sign: the letter-sum toy has a flaw',
      draw(lt) {
        paper(); head('THE TOY HAS A FLAW', lt, C.red, C.white, 0.02, 52);
        K.pill('ADD THE LETTERS', 540, 560, 56, C.ink, C.white, pop(lt, 0.1));
        K.warning(540, 880, 1.6 * pop(lt, fl - 0.2));
      } });
    cue(st, 'whoosh'); cue(st + fl - 0.2, 'alarm', { dur: 0.4, gain: 0.2 });
    // 8b · ant = 35, tan = 35
    const s2 = an - 0.08, a35 = Wd('thirty', 8) - s2, ta = Wd('tan', 8) - s2;
    add({ id: 'S10', at: s2, cam: [540, 800], zoom: 0.02, note: 'ANT = 35 and TAN = 35: same letters, same sum',
      draw(lt) {
        paper(); head('ANT AND TAN', lt, C.ink, C.white, 0.02, 56);
        ['ANT', 'TAN'].forEach((wd, r) => {
          const y = r ? 930 : 640, a = r ? pop(lt, ta - 0.1) : pop(lt, 0.05);
          [...wd].forEach((ch, i) => K.tile(150 + i * 170, y, 0.78 * a, ch, false));
          if (r === 0 ? lt > a35 : lt > ta + 0.25) bigText('= 35', 800, y, 140, C.yellow, 0, pop(lt, r ? ta + 0.25 : a35));
        });
      } });
    cue(s2, 'whoosh'); cue(s2 + a35, 'slam', { gain: 0.2 }); cue(s2 + ta - 0.1, 'pop', { gain: 0.3 }); cue(s2 + ta + 0.25, 'slam', { gain: 0.2 });
  }
  // 9 · same slot zero: collision
  {
    const st = cut(9), su = w('sum', 9), ze = w('zero', 9), co = wx('collision', 9);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.03, note: 'ant sits in slot 0, tan jumps into the same slot: red collision',
      draw(lt) {
        K.memory(lt); head('SAME SLOT', lt, C.red, C.white, 0.02, 60);
        K.hashTable({ vals: ['ant', null, null, null, null, null, null], red: lt > ze + 0.4 ? [0] : [] });
        K.wordChip('tan', 360, 620, pop(lt, su), true);
        K.jump(300, 700, K.HT.X(0), 800, eio(seg(lt, ze - 0.1, ze + 0.5)), C.yellow, 60);
        if (lt > co - 0.1) K.pill('COLLISION', 640, 640, 60, C.red, C.white, pop(lt, co - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + su, 'pop', { gain: 0.3 }); cue(st + ze - 0.1, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + co - 0.1, 'alarm', { dur: 0.4, gain: 0.2 });
  }
  // 10 · weigh each letter by its position
  {
    const st = cut(10), wg = w('weigh', 10), po = w('position', 10), an = wx('ant', 10), ta = wx('tan', 10), ap = w('land', 10) - 0.15;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'weights x1 x2 x3: ANT = 89 -> slot 5, TAN = 64 -> slot 1',
      draw(lt) {
        K.memory(lt); head('WEIGH BY POSITION', lt, C.yellow, C.ink, wg - 0.1, 52);
        K.pill('LETTER x 1, 2, 3', 540, 450, 44, C.cyan, C.navy, pop(lt, po));
        K.wordChip('ant', 830, 600, pop(lt, an - 0.1), true); K.pill('= 89', 830, 700, 44, C.white, C.ink, pop(lt, an));
        K.wordChip('tan', 250, 600, pop(lt, ta - 0.1), true); K.pill('= 64', 250, 700, 44, C.white, C.ink, pop(lt, ta));
        const u1 = eio(seg(lt, ap, ap + 0.4)), u2 = eio(seg(lt, ap + 0.1, ap + 0.5));
        K.hashTable({ vals: [null, u2 > 0.95 ? 'tan' : null, null, null, null, u1 > 0.95 ? 'ant' : null, null], hi: -1 });
        K.jump(830, 760, K.HT.X(5), 800, u1, C.yellow, 40); K.jump(250, 760, K.HT.X(1), 800, u2, C.yellow, 40);
      } });
    cue(st, 'whoosh'); cue(st + po, 'pop', { gain: 0.3 }); cue(st + an, 'pop', { gain: 0.25 }); cue(st + ta, 'pop', { gain: 0.25 }); cue(st + ap, 'slide', { dur: 0.5, gain: 0.25 });
  }
  // 11 · fast, steady, spread out
  {
    const st = cut(11), fa = w('fast', 11), sd = w('steady', 11), ev = w('evenly', 11);
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'three rule cards: FAST, STEADY, SPREAD OUT',
      draw(lt) {
        paper(); head('A GOOD HASH FUNCTION', lt, C.ink, C.white, 0.02, 50);
        K.stepCard(540, 560, 900, 1, 'FAST', lt > fa && lt < sd, pop(lt, fa - 0.1), 64);
        K.stepCard(540, 790, 900, 2, 'STEADY', lt > sd && lt < ev - 0.2, pop(lt, sd - 0.1), 64);
        K.stepCard(540, 1020, 900, 3, 'SPREAD OUT', lt > ev - 0.2, pop(lt, ev - 0.3), 64);
      } });
    cue(st, 'whoosh'); cue(st + fa - 0.1, 'pop', { gain: 0.3 }); cue(st + sd - 0.1, 'pop', { gain: 0.3 }); cue(st + ev - 0.3, 'pop', { gain: 0.3 });
  }
  // 12 · O(1) on average
  {
    const st = cut(12), lo = w('lookups', 12), on = wx('o', 12), av = w('average', 12);
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0.03, note: 'evenly filled table, O(1) on average',
      draw(lt) {
        K.memory(lt); head('LOOKUPS', lt, C.yellow, C.ink, lo - 0.1, 60);
        K.hashTable({ vals: ['pig', 'bee', 'ox', 'cat', 'hen', 'dog', 'ant'], hi: lt > on ? 3 : -1 });
        if (lt > on - 0.1) bigText('O(1)', 540, 560, 200, C.yellow, 0, pop(lt, on - 0.1));
        if (lt > av) K.pill('ON AVERAGE', 540, 1130, 52, C.white, C.ink, pop(lt, av));
      } });
    cue(st, 'whoosh'); cue(st + on - 0.1, 'slam', { gain: 0.22 }); cue(st + av, 'pop', { gain: 0.3 });
  }
  // 13 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), sa = w('same', 13), nu = w('number', 13), fo = w('follow', 13);
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('HASH FUNCTION', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'SAME KEY', lt < nu - 0.1, pop(lt, sa - 0.1), 64);
        K.stepCard(540, 710, 900, 2, 'SAME NUMBER', lt >= nu - 0.1 && lt < fo - 0.1, pop(lt, nu - 0.15), 64);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + nu - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop
  {
    const st = cut(14);
    add({ id: 'S16', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

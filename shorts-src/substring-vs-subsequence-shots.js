// SUBSTRING VS SUBSEQUENCE: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, line } from './core/lib.js';
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const WORD = ['p', 'l', 'a', 'n', 'e', 't'], PICK = [0, 2, 3, 5], PANT = ['p', 'a', 'n', 't'];
const X = (i) => K.slotX(i, 6, 160), RX = (j) => K.slotX(j, 4, 150);
const WY = 620, RY = 980;
const wAt = (line, k) => lineWords(line)[k].s; // k-th spoken word of a line (for one-letter words)
const faded = (a, fn) => { ctx.save(); ctx.globalAlpha = a; fn(); ctx.restore(); };

// planet in memory, picking p a n t with jump arrows over the skipped letters; result row "pant" below.
// k = letters picked (fractional: the arrow to pick j flies while k goes j → j+1)
function pickScene(k, o = {}) {
  const done = Math.floor(k), last = done > 0 ? PICK[done - 1] : -1;
  WORD.forEach((c, i) => {
    const pj = PICK.indexOf(i), picked = pj >= 0 && pj < done, skipped = pj < 0 && i < last;
    const draw = () => K.box(X(i), WY, { val: c, s: 0.8, mode: picked ? 'light' : 'mem', hi: picked });
    if (skipped) { faded(0.35, draw); K.pill('SKIP', X(i), WY + 112, 34, C.ink, C.white); } else draw();
  });
  for (let j = 1; j < 4; j++) if (k >= j) K.jump(X(PICK[j - 1]), WY - 85, X(PICK[j]), WY - 85, clamp(k - j), C.yellow, 110);
  PANT.forEach((c, j) => (j < done ? K.box(RX(j), RY, { val: c, s: 0.7, hi: true, mode: 'light' }) : K.emptySlot(RX(j), RY, 0.7, C.cyan)));
  if (o.tickA) K.tick(RX(3) + 165, RY, 0.5 * o.tickA);
}
// ---- the hook drawing (frame 0 and the last shot share it) ----
function hookDraw(k, tm) {
  K.memory(tm);
  pickScene(k);
  K.pill('PANT IS IN PLANET', 540, 300, 60, C.yellow, C.ink);
}
// substrings of planet in order of length: c-th (1-based) → [start, len]
const SUBS = []; for (let len = 1; len <= 6; len++) for (let s = 0; s + len <= 6; s++) SUBS.push([s, len]);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (t) => t - 0.08;

  // 0 · hook: planet mid-pick (p a n picked, arrow to t in flight), claim from frame 0
  {
    const st = cut(0), ins = Wd('inside', 0) - st, pl = Wd('planet', 0) - st, sb = Wd('substring', 0) - st, sq = Wd('subsequence', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 700], zoom: 0.05, note: 'frame 0: planet in memory, p a n picked, arrow to t flying; t lands on "planet"; red NOT A SUBSTRING, then yellow SUBSEQUENCE',
      draw(lt) {
        hookDraw(3.5 + 0.5 * eio(seg(lt, ins, pl)), lt);
        if (lt > sb && lt < sq) K.pill('NOT A SUBSTRING', 540, 1160, 50, C.red, C.white, pop(lt, sb));
        if (lt > sq) K.pill("IT'S A SUBSEQUENCE", 540, 1160, 50, C.yellow, C.ink, pop(lt, sq));
        K.tick(RX(3) + 165, RY, 0.5 * pop(lt, sq));
      } });
    cue(st + pl, 'pop'); cue(st + sb, 'alarm', { dur: 0.5, gain: 0.25 }); cue(st + sq, 'sparkle', { dur: 0.5, gain: 0.4 });
  }
  // 1 · train analogy
  {
    const st = cut(1), pl = Wd('planet', 1) - st, tr = Wd('train', 1) - st, ca = Wd('cars', 1) - st;
    add({ id: 'S02', at: st, cam: [560, 650], zoom: 0.05, note: 'student points; word chip "planet" turns into a train of 6 letter cars on "train"',
      draw(lt) {
        paper();
        K.man({ x: 190, y: 1000, s: 0.36, arm: K.ARM.point, mouth: 'smile', eyes: 'n', brow: 0.4 });
        if (lt < tr) K.wordChip('planet', 560, 600, 1.3 * pop(lt, Math.min(pl, 0.3)));
        else K.train(560, 600, WORD, { s: 0.78, pop: (i) => pop(lt, tr + i * 0.07), linkHi: () => lt > ca });
        K.pill('A TRAIN OF LETTERS', 540, 330, 56, C.ink, C.white, pop(lt, tr));
      } });
    cue(st, 'whoosh'); cue(st + pl, 'pop'); for (let i = 0; i < 6; i++) cue(st + tr + i * 0.07, 'pop', { gain: 0.2 });
  }
  // 2 · substring: cut out one block
  {
    const st = cut(2), sb = Wd('substring', 2) - st, cu = Wd('cut', 2) - st, bl = Wd('block', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 640], zoom: 0.05, note: 'SUBSTRING pill; dashed cut line between n and e on "cut"; p l a n lifts together, yellow, on "block"',
      draw(lt) {
        paper();
        K.pill('SUBSTRING', 540, 300, 62, C.ink, C.white, pop(lt, Math.min(sb, 0.2)));
        const up = -170 * eob(seg(lt, bl - 0.1, bl + 0.25));
        const x = K.train(540, 680, WORD, { s: 0.85, lift: (i) => (i < 4 ? up : 0), hi: (i) => i < 4 && lt > bl - 0.1 });
        if (lt > cu) { const cx = (x(3) + x(4)) / 2; ctx.save(); ctx.setLineDash([24, 16]); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.globalAlpha = clamp((lt - cu) / 0.2);
          ctx.beginPath(); ctx.moveTo(cx, 470); ctx.lineTo(cx, 830); ctx.stroke(); ctx.restore(); }
        K.pill('ONE BLOCK', (x(0) + x(3)) / 2, 1000, 56, C.yellow, C.ink, pop(lt, bl));
      } });
    cue(st, 'whoosh'); cue(st + cu, 'zip', { gain: 0.35 }); cue(st + bl, 'thud', { gain: 0.45 });
  }
  // 3 · cars still touching: plan, then net
  {
    const st = cut(3), to = Wd('touching', 3) - st, pl = Wd('plan', 3) - st, ne = Wd('net', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 680], zoom: 0.05, note: 'couplers of p-l-a-n glow on "touching"; plan chip + tick; on "net" plan drops, n e t lifts; net chip + tick',
      draw(lt) {
        paper();
        K.pill('SUBSTRING', 540, 300, 62, C.ink, C.white);
        const sw = eio(seg(lt, ne - 0.15, ne + 0.25)), upA = -170 * (1 - sw), upB = -170 * sw;
        const inA = (i) => i < 4, inB = (i) => i >= 3;
        K.train(540, 680, WORD, { s: 0.85,
          lift: (i) => (lt < ne - 0.15 ? (inA(i) ? -170 : 0) : (i === 3 ? Math.min(upA, upB) : inA(i) ? upA : inB(i) ? upB : 0)),
          hi: (i) => (lt < ne ? inA(i) : inB(i)), linkHi: (i) => (lt < ne ? lt > to && i < 3 : i >= 3) });
        K.wordChip('plan', 330, 1010, pop(lt, pl), lt > pl); if (lt > pl) K.tick(330 + 150, 1010, 0.38 * pop(lt, pl + 0.1));
        K.wordChip('net', 760, 1010, pop(lt, ne), lt > ne); if (lt > ne) K.tick(760 + 135, 1010, 0.38 * pop(lt, ne + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + to, 'sparkle', { dur: 0.4, gain: 0.3 }); cue(st + pl, 'pop'); cue(st + ne, 'pop');
  }
  // 4 · subsequence picks cars in order, may skip
  {
    const st = cut(4), sq = Wd('subsequence', 4) - st, pk = Wd('picks', 4) - st, od = Wd('order', 4) - st, sk = Wd('skip', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 680], zoom: 0.05, note: 'SUBSEQUENCE pill; p lifts on "picks"; SAME ORDER arrow on "order"; l fades with SKIP on "skip", a lifts',
      draw(lt) {
        paper();
        K.pill('SUBSEQUENCE', 540, 300, 62, C.yellow, C.ink, pop(lt, Math.min(sq, 0.2)));
        const upP = -170 * eob(seg(lt, pk, pk + 0.3)), upA = -170 * eob(seg(lt, sk + 0.25, sk + 0.55));
        const x = K.train(540, 680, WORD, { s: 0.85, lift: (i) => (i === 0 ? upP : i === 2 ? upA : 0), hi: (i) => (i === 0 && lt > pk) || (i === 2 && lt > sk + 0.25), fade: (i) => (i === 1 ? 0.8 * seg(lt, sk, sk + 0.2) : 0) });
        if (lt > sk) K.pill('SKIP', x(1), 810, 40, C.ink, C.white, pop(lt, sk));
        if (lt > od) { const p = eo(seg(lt, od, od + 0.5)), x0 = x(0) - 40, x1 = x0 + (x(5) - x(0) + 80) * p; line([[x0, 910], [x1 - 20, 910]], C.ink, 12);
          ctx.beginPath(); ctx.moveTo(x1 + 10, 910); ctx.lineTo(x1 - 34, 884); ctx.lineTo(x1 - 34, 936); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); }
        K.pill('SAME ORDER →', 540, 1010, 50, C.ink, C.white, pop(lt, od + 0.2));
      } });
    cue(st, 'whoosh'); cue(st + pk, 'pop'); cue(st + od, 'slide', { dur: 0.5, gain: 0.3 }); cue(st + sk, 'zip', { gain: 0.3 });
  }
  // 5 · p, a, n, t gives pant (memory view, same drawing as the hook)
  {
    const st = cut(5), w = [1, 2, 3, 4].map((k) => wAt(5, k) - st), pa = Wd('pant', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 700], zoom: 0.04, note: 'memory: p picked on "p", arrows fly to a, n, t on their letters; pant row fills; tick on "pant"',
      draw(lt) {
        K.memory(lt);
        let k = 0; if (lt > w[0] - 0.05) k = 1; for (let j = 1; j < 4; j++) if (lt > w[j - 1]) k = Math.max(k, j + seg(lt, w[j - 1], w[j]));
        pickScene(k, { tickA: pop(lt, pa) });
        K.pill('SUBSEQUENCE', 540, 300, 60, C.cyan, C.navy);
        if (lt > pa) K.pill('= pant', 540, 1160, 54, C.yellow, C.ink, pop(lt, pa));
      } });
    cue(st, 'whoosh'); w.forEach((x) => cue(st + x, 'pop', { gain: 0.35 })); cue(st + pa, 'sparkle', { dur: 0.5, gain: 0.4 });
  }
  // 6 · the rule: skip OK, never backwards
  {
    const st = cut(6), sk = Wd('skip', 6) - st, wa = Wd('want', 6) - st, bk = Wd('backwards', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 680], zoom: 0.05, note: 'yellow jumps p→a→n→t over the skipped letters (SKIP OK); on "backwards" a red arrow t→a below, red X, NEVER BACKWARDS',
      draw(lt) {
        paper();
        K.pill('THE ONE RULE', 540, 300, 58, C.ink, C.white, pop(lt, 0.05));
        const k = lt < sk ? 0 : 1 + 3 * seg(lt, sk, wa);
        WORD.forEach((c, i) => K.box(X(i), WY, { val: c, s: 0.8, hi: PICK.indexOf(i) >= 0 && PICK.indexOf(i) < Math.floor(k + 0.001) }));
        for (let j = 1; j < 4; j++) if (k >= j) K.jump(X(PICK[j - 1]), WY - 85, X(PICK[j]), WY - 85, clamp(k - j), C.yellow, 110);
        if (lt < bk) K.pill('SKIPPING = OK', 540, 1010, 54, C.yellow, C.ink, pop(lt, sk + 0.2));
        else {
          const p = eo(seg(lt, bk, bk + 0.35));
          K.jump(X(5), WY + 85, X(2), WY + 85, p, C.red, -120);
          K.redX((X(5) + X(2)) / 2, WY + 205, 0.55 * pop(lt, bk + 0.35), 1);
          K.pill('NEVER BACKWARDS', 540, 1010, 54, C.red, C.white, pop(lt, bk));
        }
      } });
    cue(st, 'whoosh'); cue(st + sk, 'slide', { dur: wa - sk, gain: 0.3 }); cue(st + bk, 'zip', { gain: 0.35 }); cue(st + bk + 0.35, 'slam', { gain: 0.5 });
  }
  // 7 · every substring is a subsequence, not the other way round
  {
    const st = cut(7), sb = Wd('substring', 7) - st, sq = Wd('subsequence', 7) - st, no = Wd('not', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 700], zoom: 0.04, note: 'inner yellow SUBSTRINGS circle with "plan" on "substring"; outer SUBSEQUENCES circle on "subsequence"; "pant" in the outer ring + red NOT A SUBSTRING on "not"',
      draw(lt) {
        paper();
        const pb = pop(lt, Math.min(sb, 0.1)), pa = pop(lt, sq);
        const { inner } = K.nestSets(540, 700, 380, 200, pa, pb);
        K.wordChip('plan', inner[0], inner[1] + 40, pb);
        if (lt > no) { K.wordChip('pant', 540, 540, pop(lt, no), false, true); K.pill('NOT A SUBSTRING', 540, 1160, 46, C.red, C.white, pop(lt, no + 0.15)); }
      } });
    cue(st, 'whoosh'); cue(st + sb, 'pop'); cue(st + sq, 'pop'); cue(st + no, 'alarm', { dur: 0.4, gain: 0.25 });
  }
  // shared counts drawing (memory view): planet + two counters
  const counts = (lt, nSub, nSeq, o = {}) => {
    K.memory(lt);
    WORD.forEach((c, i) => K.box(X(i), 560, { val: c, s: 0.8, mode: o.hi && o.hi(i) ? 'light' : 'mem', hi: o.hi && o.hi(i) }));
    K.pill('SUBSTRINGS', 300, 790, 40, C.cyan, C.navy);
    K.countCard(300, 935, 0.8, nSub, nSub === 21);
    if (o.seqA > 0) { K.pill('SUBSEQUENCES', 780, 790, 40, C.cyan, C.navy, o.seqA); K.countCard(780, 935, 0.8 * o.seqA, nSeq, nSeq === 64); }
  };
  // 8 · 21 substrings (windows light up one by one)
  {
    const st = cut(8), pl = Wd('planet', 8) - st, tw = Wd('twenty', 8) - st, su = Wd('substrings', 8) - st + 0.1;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.04, note: 'SURPRISE pill; every substring window lights in turn, counter 1..21; 6+5+4+3+2+1 = 21',
      draw(lt) {
        const c = lt < pl ? 0 : clamp(Math.floor(21 * seg(lt, pl, su)) + 1, 1, 21);
        const [s0, ln] = c ? SUBS[c - 1] : [0, 0];
        counts(lt, c, 0, { hi: (i) => c > 0 && i >= s0 && i < s0 + ln });
        K.pill('SURPRISE', 540, 300, 58, C.yellow, C.ink, pop(lt, 0.05));
        K.pill('6+5+4+3+2+1 = 21', 300, 1120, 38, C.ink, C.white, pop(lt, tw));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 21; i++) cue(st + pl + (su - pl) * i / 21, 'tock', { gain: 0.12 }); cue(st + su, 'pop');
  }
  // 9a · 64 subsequences (every in/out pattern), counting the empty one
  {
    const st = cut(9), sx = Wd('sixty', 9) - st, sq = Wd('subsequences', 9) - st + 0.2, em = Wd('empty', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 760], zoom: 0.04, note: 'SUBSEQUENCES counter races 1..64, letters light in every in/out pattern; 2^6 = 64, then "incl. empty" note',
      draw(lt) {
        const c = lt < sx ? 0 : clamp(Math.floor(64 * seg(lt, sx, sq)) + 1, 1, 64), m = c >= 64 ? 63 : c - 1;
        counts(lt, 21, c, { seqA: pop(lt, 0.05), hi: (i) => c > 0 && ((m >> (5 - i)) & 1) === 1 });
        K.pill('SURPRISE', 540, 300, 58, C.yellow, C.ink);
        K.pill('6+5+4+3+2+1 = 21', 300, 1120, 38, C.ink, C.white);
        K.pill(lt < em ? '2⁶ = 64' : '64 incl. empty ""', 780, 1120, 38, C.yellow, C.ink, pop(lt, sx));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 16; i++) cue(st + sx + (sq - sx) * i / 16, 'tock', { gain: 0.12 }); cue(st + sq, 'pop'); cue(st + em, 'pop', { gain: 0.3 });
  }
  // 9b · each letter is in or out (×2 each)
  {
    const st = at(Wd('because', 9)), le = Wd('letter', 9) - st, iN = Wd('in', 9) - st, ou = Wd('out', 9) - st;
    add({ id: 'S11', at: st, cam: [540, 700], zoom: 0.05, note: 'IN/OUT switch under every letter flips through patterns; ×2 per letter: 2×2×2×2×2×2 = 64',
      draw(lt) {
        K.memory(lt);
        const m = lt < iN ? 63 : [41, 22, 63, 0, 45][Math.floor((lt - iN) / 0.28) % 5];
        WORD.forEach((c, i) => {
          const on = ((m >> (5 - i)) & 1) === 1;
          const dr = () => K.box(X(i), 560, { val: c, s: 0.8, mode: on ? 'light' : 'mem', hi: on });
          if (on || lt < iN) dr(); else faded(0.4, dr);
          K.pill(lt < iN ? '×2' : on ? 'IN' : 'OUT', X(i), 700, 38, lt < iN ? C.cyan : on ? C.yellow : C.ink, lt < iN ? C.navy : on ? C.ink : C.white, pop(lt, le + i * 0.06));
        });
        K.pill('EACH LETTER: IN OR OUT', 540, 300, 54, C.cyan, C.navy, pop(lt, 0.05));
        K.pill('2×2×2×2×2×2 = 64', 540, 940, 62, C.yellow, C.ink, pop(lt, ou));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + le + i * 0.06, 'pop', { gain: 0.18 }); cue(st + iN, 'tock', { gain: 0.35 }); cue(st + ou, 'pop');
  }
  // 10 · checking: one finger walks planet once
  {
    const st = cut(10), fi = Wd('finger', 10) - st, en = Le(10) - st + 0.05, step = (en - fi) / 6;
    add({ id: 'S12', at: st, cam: [540, 700], zoom: 0.04, note: 'WALK pointer steps over planet once; NEXT pointer on pant moves when letters match (yellow); tick at the end',
      draw(lt) {
        paper();
        K.pill('CHECK: IS pant IN planet?', 540, 300, 50, C.ink, C.white, pop(lt, 0.05));
        const i = lt < fi ? -1 : Math.min(5, Math.floor((lt - fi) / step));
        let j = 0; for (let q = 0; q <= i; q++) if (WORD[q] === PANT[j]) j++;
        WORD.forEach((c, q) => { const m = q <= i && PICK.includes(q), dr = () => K.box(X(q), 620, { val: c, s: 0.8, hi: m });
          if (q <= i && !m) faded(0.4, dr); else dr(); });
        if (i >= 0) K.ptr(X(i), 620 - 175, 'WALK', 0.8);
        K.pill('pant', 150, 970, 40, C.ink, C.white);
        PANT.forEach((c, q) => K.box(RX(q) + 60, 970, { val: c, s: 0.7, hi: q < j }));
        if (j < 4 && i >= 0) K.ptr(RX(j) + 60, 970 - 165, 'NEXT', 0.7, C.cyan, C.navy);
        if (j === 4) K.tick(RX(3) + 230, 970, 0.45 * pop(lt, fi + step * 5 + 0.1));
      } });
    cue(st, 'whoosh'); for (let q = 0; q < 6; q++) cue(st + fi + q * step, PICK.includes(q) ? 'pop' : 'tock', { gain: PICK.includes(q) ? 0.35 : 0.3 });
  }
  // 11 · O(n) time
  {
    const st = cut(11), ta = Wd('takes', 11) - st, nn = wAt(11, 5) - st, ln = Wd('length', 11) - st;
    const step = (nn + 0.1 - ta) / 6;
    add({ id: 'S13', at: st, cam: [540, 700], zoom: 0.05, note: 'yellow sweep over planet once, a tick under each letter; O(n) TIME on "n"; n = 6 letters = 6 steps',
      draw(lt) {
        paper();
        K.pill('ONE PASS', 540, 300, 58, C.ink, C.yellow, pop(lt, 0.05));
        const k = lt < ta ? -1 : Math.min(5, Math.floor((lt - ta) / step));
        WORD.forEach((c, i) => K.box(X(i), 560, { val: c, s: 0.8, hi: i === k }));
        for (let i = 0; i <= k; i++) K.tick(X(i), 720, 0.28);
        K.pill('O(n) TIME', 540, 920, 80, C.yellow, C.ink, pop(lt, nn));
        K.pill('n = 6 letters → about 6 steps', 540, 1090, 40, C.ink, C.white, pop(lt, ln));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + ta + i * step, 'tock', { gain: 0.3 }); cue(st + nn, 'pop'); cue(st + ln, 'pop', { gain: 0.3 });
  }
  // 12a · recap cards (follow pill shows from this line on, y 1120-1235: keep clear)
  {
    const st = cut(12), w = [1, 5, 8].map((k) => wAt(12, k) - st);
    const labels = ['SUBSTRING = NO GAPS', 'SUBSEQUENCE = GAPS OK', 'BOTH KEEP THE ORDER'];
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.03, note: 'REMEMBER + three step cards on "substring", "subsequence", "same"; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 56, C.ink, C.white, pop(lt, 0.05));
        labels.forEach((lb, i) => K.stepCard(540, 490 + i * 200, 960, i + 1, lb, i === 1 && lt > w[1], pop(lt, w[i] - 0.1), 50));
      } });
    cue(st, 'whoosh'); w.forEach((x) => cue(st + x - 0.1, 'pop'));
  }
  // 12b · follow: student waves next to the planet train (p a n t lit)
  {
    const st = at(Wd('follow', 12));
    add({ id: 'S15', at: st, cam: [540, 600], zoom: 0.04, note: 'student waves under the planet train with p a n t lit; band 1120-1235 kept clear for the follow pill',
      draw(lt) {
        paper();
        K.train(540, 430, WORD, { s: 0.75, hi: (i) => PICK.includes(i) });
        K.man({ x: 540, y: 820, s: 0.36, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5, look: 0 });
      } });
    cue(st, 'whoosh');
  }
  // 13 · loop: the opening drawing exactly (same cam, zoom 0, same claim, frozen at the frame-0 state)
  {
    const st = cut(13);
    add({ id: 'S16', at: st, cam: [540, 700], zoom: 0, note: 'loop shot: redraws frame 0 (planet mid-pick, arrow to t in flight, claim pill)',
      draw() { hookDraw(3.5, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

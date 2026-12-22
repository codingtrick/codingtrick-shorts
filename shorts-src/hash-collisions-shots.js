// HASH COLLISIONS: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'TWO KEYS. ONE SLOT';
const X = K.HT.X;
const U0 = 0.5; // frame 0: the key "tan" is half-way through its jump into slot 0

/** the key chip flies from (450, 560) to slot 0, u = 0..1; used by shot 1 and by the loop shot */
function chipAt(u) { return [lerp(450, X(0), u), lerp(560, 800, u) - Math.sin(u * Math.PI) * 140]; }
function hookDraw(u = U0, o = {}) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 56, C.yellow, C.ink);
  K.hashTable({ vals: [o.over ? 'tan' : 'ant', null, null, null, null, null, null], red: o.red ? [0] : [] });
  K.jump(450, 560, X(0), 800, u, C.yellow, 140);
  const [cx, cy] = chipAt(u);
  K.wordChip('tan', cx, cy, 0.85, true, !!o.red);
}

const KEYS = 'ABCDEFGH';
const cell = (i) => [200 + (i % 20) * 34 + 17, 410 + Math.floor(i / 20) * 34 + 17];
const kIdx = (k) => (k === 22 ? (5 * 53 + 17) % 365 : (k * 53 + 17) % 365); // the 23rd key lands on the cell of key 6

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);
  const abs = (word, i) => Wd(word, i);

  // 0 · hook: frame 0 = ant in slot 0, the key "tan" mid-jump into the same slot
  {
    const co = w('collision', 0), ov = w('overwrite', 0), land = 0.9;
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: ant in slot 0, tan mid-jump into slot 0',
      draw(lt) {
        const u = lt < 0.15 ? U0 : lerp(U0, 1, eio(seg(lt, 0.15, land)));
        hookDraw(u, { red: lt > co, over: lt > ov });
        if (lt > co && lt <= ov) K.pill('COLLISION', 540, 1130, 54, C.red, C.white, pop(lt, co));
        if (lt > ov) K.pill('ANT OVERWRITTEN', 540, 1130, 54, C.red, C.white, pop(lt, ov));
      } });
    cue(0.15, 'slide', { dur: 0.75, gain: 0.3 }); cue(land, 'thud', { gain: 0.3 }); cue(co, 'alarm', { dur: 0.4, gain: 0.2 }); cue(ov, 'slam', { gain: 0.2 });
  }
  // 1 · mail sorter drops two letters in one bin
  {
    const st = cut(1), so = w('sorter', 1), dr = w('dropping', 1), tw = w('two', 1), on = w('one', 1);
    const dest = 2;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.03, note: 'envelopes ANT and TAN both drop into bin 2',
      draw(lt) {
        paper(); head('SAME BIN', lt, C.ink, C.white, 0.02, 56);
        K.sorter(540, 600, 0.9, 'SORTER');
        K.bins(1010, 4, { hi: lt > on ? dest : -1, sc: (i) => pop(lt, so + i * 0.06) });
        const drop = (t0, y1, txt) => {
          if (lt < t0) return;
          const u = eio(seg(lt, t0, t0 + 0.6)), x = lerp(540, K.binX(dest), u), y = lerp(720, y1, u) - Math.sin(u * Math.PI) * 50;
          K.envelope(x, y, 0.42, txt);
        };
        drop(dr, 960, 'ANT'); drop(tw, 900, 'TAN');
        if (lt > on) K.pill('TWO IN ONE BIN', 540, 440, 44, C.red, C.white, pop(lt, on));
      } });
    cue(st, 'whoosh'); cue(st + so, 'pop', { gain: 0.3 }); cue(st + dr, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + tw, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + on, 'alarm', { dur: 0.3, gain: 0.15 });
  }
  // 2 · hash table: key in, slot number out
  {
    const st = cut(2), ha = w('hash', 2), ke = w('key', 2), sl = w('slot', 2), ou = w('out', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'ant chip -> HASH -> slot number 0',
      draw(lt) {
        paper(); head('HASH TABLE', lt, C.yellow, C.ink, ha - 0.1, 58);
        K.wordChip('ant', 210, 820, pop(lt, ke - 0.1), true);
        K.pill('KEY', 210, 940, 44, C.ink, C.white, pop(lt, ke));
        K.qChevron(380, 820, 1, 0.8, C.yellow, pop(lt, ke));
        K.pill('HASH', 560, 820, 76, C.cyan, C.navy, pop(lt, ha));
        K.qChevron(740, 820, 1, 0.8, C.yellow, pop(lt, sl));
        K.box(900, 820, { val: 0, s: 0.9, hi: true, sc: pop(lt, ou - 0.3) });
        K.pill('SLOT NUMBER', 880, 960, 40, C.ink, C.white, pop(lt, sl));
      } });
    cue(st, 'whoosh'); cue(st + ha, 'pop', { gain: 0.35 }); cue(st + ke, 'pop', { gain: 0.25 }); cue(st + ou - 0.3, 'sparkle', { dur: 0.3, gain: 0.2 });
  }
  // 3a · seven slots, ant = 35
  const rem = abs('remainder', 3);
  {
    const st = cut(3), se = w('seven', 3), an = w('ant', 3), th = w('thirty', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'empty table of 7 slots, ANT = 35',
      draw(lt) {
        K.memory(lt); head('7 SLOTS', lt, C.yellow, C.ink, 0.02, 62);
        K.hashTable({ sc: (i) => pop(lt, se + i * 0.05) });
        K.wordChip('ant', 300, 600, pop(lt, an - 0.05), true);
        if (lt > th - 0.1) bigText('= 35', 700, 600, 130, C.yellow, 0, pop(lt, th - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + se, 'pop', { gain: 0.3 }); cue(st + an, 'pop', { gain: 0.25 }); cue(st + th - 0.1, 'slam', { gain: 0.2 });
    // 3b · remainder zero, ant goes into slot 0
    const s2 = rem - 0.08, re = rem - s2;
    const zs = T.words.filter((x) => x.line === 3 && x.w.toLowerCase().startsWith('zero'));
    const ze = zs[0].s - s2, sz = zs[zs.length - 1].s - s2;
    add({ id: 'S05', at: s2, cam: [540, 800], zoom: 0.02, note: '35 mod 7 = 0, ant lands in slot 0',
      draw(lt) {
        K.memory(lt); head('35 ÷ 7', lt, C.yellow, C.ink, 0.02, 64);
        K.pill('REMAINDER: 0', 540, 560, 56, C.white, C.ink, pop(lt, re));
        K.hashTable({ vals: [lt > sz + 0.3 ? 'ant' : null, null, null, null, null, null, null], hi: lt > ze ? 0 : -1 });
        K.jump(540, 640, X(0), 800, eio(seg(lt, sz, sz + 0.4)), C.yellow, 90);
      } });
    cue(s2, 'whoosh'); cue(s2 + re, 'pop', { gain: 0.3 }); cue(s2 + sz + 0.3, 'thud', { gain: 0.3 });
  }
  // 4 · tan arrives: same sum, same slot
  {
    const st = cut(4), ta = w('tan', 4), le = w('letters', 4), su = w('sum', 4), ze = w('zero', 4);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.03, note: 'tan = 35 as well, jump arrow aims at slot 0',
      draw(lt) {
        K.memory(lt); head('TAN ARRIVES', lt, C.ink, C.white, 0.02, 56);
        K.hashTable({ vals: ['ant', null, null, null, null, null, null] });
        K.wordChip('tan', 540, 600, pop(lt, ta - 0.05), true);
        if (lt > le) K.pill('SAME LETTERS', 540, 440, 44, C.cyan, C.navy, pop(lt, le));
        if (lt > su) bigText('= 35', 840, 600, 120, C.yellow, 0, pop(lt, su));
        if (lt > ze - 0.3) K.jump(430, 640, X(0), 800, eio(seg(lt, ze - 0.3, ze + 0.2)), C.yellow, 100);
      } });
    cue(st, 'whoosh'); cue(st + ta, 'pop', { gain: 0.3 }); cue(st + le, 'pop', { gain: 0.25 }); cue(st + su, 'slam', { gain: 0.2 }); cue(st + ze - 0.3, 'slide', { dur: 0.5, gain: 0.25 });
  }
  // 5 · slot taken: collision
  {
    const st = cut(5), tk = w('taken', 5), co = w('collision', 5);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.03, note: 'slot 0 red, tan blocked: COLLISION',
      draw(lt) {
        K.memory(lt); head('SLOT 0 IS TAKEN', lt, C.red, C.white, 0.02, 50);
        K.hashTable({ vals: ['ant', null, null, null, null, null, null], red: lt > tk ? [0] : [] });
        K.wordChip('tan', X(0) + 60, 700, 0.85, true, lt > tk);
        if (lt > co - 0.1) K.pill('COLLISION', 540, 500, 76, C.red, C.white, pop(lt, co - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + tk, 'alarm', { dur: 0.4, gain: 0.2 }); cue(st + co - 0.1, 'slam', { gain: 0.22 });
  }
  // 6 · overwritten
  {
    const st = cut(6), pl = w('plan', 6), ov = w('overwrites', 6), go = w('gone', 6);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.03, note: 'tan replaces ant, ant flies away with a red X',
      draw(lt) {
        K.memory(lt); head('NO PLAN', lt, C.red, C.white, pl - 0.1, 58);
        K.hashTable({ vals: [lt > ov ? 'tan' : 'ant', null, null, null, null, null, null], red: lt > ov ? [0] : [] });
        if (lt < ov) K.wordChip('tan', X(0) + 40, 740, 0.8, true);
        if (lt > ov) { const u = eio(seg(lt, ov, ov + 0.7)); ctx.save(); ctx.globalAlpha = 1 - u * 0.5; K.wordChip('ant', lerp(X(0), 700, u), lerp(760, 520, u), 0.8, false, true); ctx.restore(); }
        if (lt > go) K.redX(700, 520, 0.28 * pop(lt, go), 1);
        if (lt > go) K.pill('ANT IS GONE', 540, 1130, 54, C.red, C.white, pop(lt, go));
      } });
    cue(st, 'whoosh'); cue(st + ov, 'slam', { gain: 0.22 }); cue(st + go, 'alarm', { dur: 0.4, gain: 0.2 });
  }
  // 7 · eight keys, seven slots
  {
    const st = cut(7), ei = w('eight', 7), sv = w('seven', 7), mu = w('must', 7), sh = w('share', 7);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.03, note: 'keys A-G fill the 7 slots, H has nowhere to go: shares',
      draw(lt) {
        K.memory(lt); head('8 KEYS, 7 SLOTS', lt, C.yellow, C.ink, 0.02, 54);
        for (let i = 0; i < 8; i++) { const a = pop(lt, ei + i * 0.07); if (i < 7 && lt > sv + i * 0.06) continue; if (i === 7 && lt > mu - 0.1) continue; K.tile(126 + i * 118, 610, 0.55 * a, KEYS[i], i === 7); }
        K.hashTable({ vals: [...KEYS.slice(0, 7)].map((c, i) => (lt > sv + i * 0.06 + 0.2 ? c : null)), sc: (i) => pop(lt, sv + i * 0.03), red: lt > sh ? [3] : [] });
        if (lt > mu - 0.1) K.jump(954, 600, X(3), 800, eio(seg(lt, mu - 0.1, mu + 0.4)), C.yellow, 130);
        if (lt > sh) K.pill('H MUST SHARE', 540, 1130, 54, C.red, C.white, pop(lt, sh));
      } });
    cue(st, 'whoosh'); cue(st + ei, 'pop', { gain: 0.3 }); cue(st + sv, 'slide', { dur: 0.5, gain: 0.2 }); cue(st + mu - 0.1, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + sh, 'alarm', { dur: 0.3, gain: 0.2 });
  }
  // 8a · 365 slots grid
  const tw = abs('twenty', 8);
  {
    const st = cut(8), su = w('surprise', 8), si = w('sixty', 8);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.02, note: '365 empty slots as a grid',
      draw(lt) {
        K.memory(lt); head('SURPRISE', lt, C.yellow, C.ink, su - 0.05, 58);
        const n = Math.round(365 * clamp((lt - (si - 0.3)) / 0.7));
        for (let i = 0; i < n; i++) {
          const [x, y] = cell(i);
          rr(x - 14, y - 14, 28, 28, 6); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.cyan; ctx.stroke();
        }
        if (lt > si) K.pill('365 SLOTS', 540, 1140, 54, C.cyan, C.navy, pop(lt, si));
      } });
    cue(st, 'whoosh'); cue(st + su, 'pop', { gain: 0.3 }); cue(st + si - 0.3, 'sparkle', { dur: 0.7, gain: 0.2 });
    // 8b · 23 random keys, even odds of a clash
    const s2 = tw - 0.08, ev = abs('even', 8) - s2;
    const t23 = Math.max(0.6, ev - 0.15);
    add({ id: 'S11', at: s2, cam: [540, 800], zoom: 0.02, note: '23 random keys light up, the 23rd hits a used slot: even odds',
      draw(lt) {
        K.memory(lt); head('23 RANDOM KEYS', lt, C.ink, C.white, 0.02, 52);
        for (let i = 0; i < 365; i++) { const [x, y] = cell(i); rr(x - 14, y - 14, 28, 28, 6); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.cyan; ctx.stroke(); }
        const k = Math.min(23, Math.floor(23 * clamp((lt - 0.2) / (t23 - 0.2)) + 0.001));
        for (let q = 0; q < k; q++) {
          const [x, y] = cell(kIdx(q)), last = q === 22;
          rr(x - 14, y - 14, 28, 28, 6); ctx.fillStyle = last ? C.red : C.yellow; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke();
        }
        if (k >= 23) { const [x, y] = cell(kIdx(22)); ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(x, y, 30 + 5 * Math.sin(lt * 10), 0, 7); ctx.stroke(); ctx.restore(); }
        if (lt > ev) bigText('50%', 540, 1150, 120, C.yellow, 0, pop(lt, ev));
      } });
    cue(s2, 'whoosh');
    for (let q = 0; q < 23; q += 2) cue(s2 + 0.2 + (q / 23) * (t23 - 0.2), 'tock', { gain: 0.15 });
    cue(s2 + ev, 'slam', { gain: 0.22 });
  }
  // 9 · chaining
  {
    const st = cut(9), pl = w('plan', 9), ch = w('chaining', 9), li = w('list', 9);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.03, note: 'chaining: slot 0 holds a list ant -> tan',
      draw(lt) {
        K.memory(lt); head('CHAINING', lt, C.yellow, C.ink, ch - 0.1, 60);
        K.hashTable({ vals: ['ant', null, null, 'cat', null, null, null], hi: lt > li ? 0 : -1 });
        if (lt > ch) { const a = pop(lt, ch + 0.1); ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(0), 830); ctx.lineTo(X(0) + 20, 770); ctx.stroke(); ctx.restore(); K.wordChip('tan', X(0) + 40, 720, 0.8 * a, true); }
        if (lt > li) K.pill('A SMALL LIST', 540, 520, 54, C.white, C.ink, pop(lt, li));
      } });
    cue(st, 'whoosh'); cue(st + pl, 'pop', { gain: 0.3 }); cue(st + ch + 0.1, 'thud', { gain: 0.25 }); cue(st + li, 'pop', { gain: 0.3 });
  }
  // 10 · open addressing
  {
    const st = cut(10), op = w('open', 10), wa = w('walks', 10), nx = w('next', 10), fr = w('free', 10);
    add({ id: 'S13', at: st, cam: [540, 800], zoom: 0.03, note: 'open addressing: tan steps from slot 0 to slot 1',
      draw(lt) {
        K.memory(lt); head('OPEN ADDRESSING', lt, C.yellow, C.ink, op - 0.1, 52);
        K.hashTable({ vals: ['ant', lt > fr ? 'tan' : null, null, 'cat', null, null, null], hi: lt > fr ? 1 : -1, red: lt > wa && lt < nx ? [0] : [] });
        if (lt < fr) K.wordChip('tan', X(0) + 20, 700, 0.8, true);
        if (lt > wa) K.jump(X(0) + 20, 760, X(1), 800, eio(seg(lt, wa, wa + 0.5)), C.yellow, 90);
        if (lt > nx) K.pill('NEXT FREE SLOT', 540, 520, 54, C.white, C.ink, pop(lt, nx));
      } });
    cue(st, 'whoosh'); cue(st + wa, 'slide', { dur: 0.5, gain: 0.25 }); cue(st + fr, 'thud', { gain: 0.25 });
  }
  // 11 · both keep every key
  {
    const st = cut(11), bo = w('both', 11), sp = w('spread', 11);
    const oh = T.words.find((x) => x.line === 11 && x.w.toLowerCase() === 'o');
    const on = (oh ? oh.s : Wd('lookups', 11)) - st;
    add({ id: 'S14', at: st, cam: [540, 800], zoom: 0.03, note: 'full evenly-spread table, O(1) if keys spread out',
      draw(lt) {
        K.memory(lt); head('NO KEY LOST', lt, C.ink, C.white, bo - 0.1, 56);
        K.hashTable({ vals: ['pig', 'bee', 'ant', 'cat', 'tan', 'dog', 'hen'], hi: lt > on ? 4 : -1 });
        if (lt > on - 0.1) bigText('O(1)', 540, 560, 200, C.yellow, 0, pop(lt, on - 0.1));
        if (lt > sp) K.pill('IF KEYS SPREAD OUT', 540, 1130, 50, C.white, C.ink, pop(lt, sp));
      } });
    cue(st, 'whoosh'); cue(st + bo, 'pop', { gain: 0.3 }); cue(st + on - 0.1, 'slam', { gain: 0.22 }); cue(st + sp, 'pop', { gain: 0.3 });
  }
  // 12 · recap (follow pill on this line: keep y 1120-1235 clear)
  {
    const st = cut(12), tw2 = w('two', 12), on = w('one', 12), fo = w('follow', 12);
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('HASH COLLISION', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'TWO KEYS', lt < on - 0.1, pop(lt, tw2 - 0.1), 64);
        K.stepCard(540, 710, 900, 2, 'ONE SLOT', lt >= on - 0.1 && lt < fo - 0.1, pop(lt, on - 0.15), 64);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + on - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 13 · loop: redraws frame 0 exactly
  {
    const st = cut(13);
    add({ id: 'S16', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(U0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

// IMMUTABLE STRINGS: the shot list (with script.json). Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, line, rr, circle, bigText } from './core/lib.js';
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const faded = (a, fn) => { ctx.save(); ctx.globalAlpha = a; fn(); ctx.restore(); };
const CAT = ['c', 'a', 't'];
const X3 = (i, cx = 540, gap = 220) => K.slotX(i, 3, gap, cx);
const arrowTo = (x0, y0, x1, y1, p = 1, col = C.ink, w = 14) => {
  if (p <= 0) return;
  const ex = lerp(x0, x1, p), ey = lerp(y0, y1, p), a = Math.atan2(y1 - y0, x1 - x0);
  line([[x0, y0], [ex, ey]], col, w);
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(-24, -28); ctx.lineTo(-24, 28); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
};

// ---- the hook drawing (frame 0 and the last shot share it) ----
// "cat" in memory; a yellow "b" tile is dropping onto the c box. p = 0..1 fall, hit = seconds since impact (or -1)
function hookDraw(p, hit, tm) {
  K.memory(tm);
  const hitting = hit >= 0;
  const shake = hitting ? Math.sin(hit * 46) * 18 * Math.max(0, 1 - hit / 0.45) : 0;
  K.pill('THIS EDIT FAILS', 540, 310, 68, C.red, C.white);
  CAT.forEach((c, i) => K.box(X3(i) + (i === 0 ? shake : 0), 880, { val: c, s: 1.2, mode: 'mem', red: i === 0 && hitting, idx: i }));
  // the b tile: falls onto c, then bounces off to the left
  let bx = X3(0), by = lerp(500, 690, p), rot = -0.12;
  if (hitting) { const k = eo(seg(hit, 0, 0.5)); bx = X3(0) - 120 * k; by = 690 - 150 * k; rot = -0.12 - 0.55 * k; }
  if (!hitting) { ctx.save(); ctx.globalAlpha = 0.7; for (const dx of [-55, 0, 55]) line([[bx + dx, by - 190], [bx + dx, by - 110]], C.yellow, 12); ctx.restore(); }
  K.tile(bx, by, 1.05, 'b', true, rot);
  if (hitting) { K.burst(X3(0), 770, 1.6, 1 - seg(hit, 0, 0.5)); K.redX(X3(0) + 78, 790, 0.16 * pop(hit, 0.08), 1); }
}
const HOOK_P = 0.62; // frame 0: the tile is already mid-fall

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const wAt = (i, k) => lineWords(i)[k].s;

  // 0 · hook
  {
    const st = cut(0), imm = Wd('immutable', 0) - st, cant = Wd("can't", 0) - st, one = Wd('one', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 700], zoom: 0.05, note: 'frame 0: cat in memory, b falling onto c; hits and bounces (red X); padlock on "immutable"; IMMUTABLE pill',
      draw(lt) {
        const fall = 0.55;
        const p = HOOK_P + (1 - HOOK_P) * clamp(lt / fall);
        hookDraw(p, lt >= fall ? lt - fall : -1, lt);
        K.padlock(880, 620, 0.85 * pop(lt, imm));
        if (lt > imm) K.pill('IMMUTABLE', 540, 1140, 60, C.yellow, C.ink, pop(lt, imm));
      } });
    cue(0.55, 'slam', { gain: 0.45 }); cue(st + imm, 'pop'); cue(st + cant, 'pop', { gain: 0.3 });
  }
  // 1 · name tag, eraser fails
  {
    const st = cut(1), na = Wd('name', 1) - st, er = Wd('erase', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 650], zoom: 0.05, note: 'printed name tag CAT; eraser scrubs the C on "erase"; C stays; CAN\'T ERASE pill; student looks',
      draw(lt) {
        paper();
        K.pill('PRINTED NAME TAG', 540, 300, 56, C.ink, C.white, pop(lt, 0.05));
        K.nameTag(540, 620, 1.35 * eob(seg(lt, 0, 0.3)), 'CAT', -0.03, lt > er);
        if (lt > er - 0.15) { const k = Math.sin((lt - er) * 17) * 46; K.eraser(385 + k, 730, 0.95, -0.5); }
        if (lt > er + 0.35) K.pill("INK WON'T ERASE", 700, 920, 46, C.red, C.white, pop(lt, er + 0.35));
        K.man({ x: 190, y: 1030, s: 0.28, arm: K.ARM.point, mouth: 'flat', eyes: 'n', brow: 0.2 });
      } });
    cue(st, 'whoosh'); cue(st + na, 'pop'); cue(st + er, 'slide', { dur: 0.6, gain: 0.35 });
  }
  // 2 · print a new tag
  {
    const st = cut(2), pr = Wd('print', 2) - st, nw = Wd('new', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 700], zoom: 0.05, note: 'old tag CAT small on top; new tag BAT slides up on "print"; NEW badge',
      draw(lt) {
        paper();
        K.nameTag(330, 430, 0.7, 'CAT', -0.08);
        K.pill('OLD TAG', 750, 430, 46, C.ink, C.white);
        const k = pop(lt, pr - 0.1, 0.35);
        K.nameTag(540, lerp(960, 870, eo(seg(lt, pr - 0.1, pr + 0.25))), 1.15 * k, 'BAT', 0.04, true);
        K.pill('PRINT A NEW ONE', 540, 1120, 52, C.yellow, C.ink, pop(lt, nw));
      } });
    cue(st, 'whoosh'); cue(st + pr, 'slide', { dur: 0.45, gain: 0.35 }); cue(st + nw, 'pop');
  }
  // 3 · try turning c into b
  {
    const st = cut(3), tu = Wd('turning', 3) - st, cc = Wd('c', 3) - st, bb = Wd('b', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 650], zoom: 0.05, note: 'code card word = "cat", then word[0] = "b" on "into"; cat boxes below with c red-outlined; b above with ? arrow',
      draw(lt) {
        paper();
        K.pill('TRY TO EDIT IT', 540, 300, 56, C.ink, C.white, pop(lt, 0.05));
        K.codeCard(540, 390, 800, [{ t: 'word = "cat"' }, { t: 'word[0] = "b"', hi: 'y', a: seg(lt, bb - 0.35, bb - 0.15) }], 'PYTHON');
        CAT.forEach((c, i) => K.box(X3(i), 1020, { val: c, s: 1.05, hi: i === 0 && lt > cc, idx: i }));
        if (lt > bb - 0.1) { K.tile(X3(0), 800, 0.7 * pop(lt, bb - 0.1), 'b', true); arrowTo(X3(0), 862, X3(0), 915, seg(lt, bb, bb + 0.25)); }
      } });
    cue(st, 'whoosh'); cue(st + tu, 'pop', { gain: 0.3 }); cue(st + bb, 'pop');
  }
  // 4 · TypeError
  {
    const st = cut(4), sp = Wd('stops', 4) - st, ty = Wd('type', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 640], zoom: 0.06, note: 'red TypeError card slams on "stops"; student shocked; cat unchanged',
      draw(lt) {
        paper();
        const k = pop(lt, sp - 0.05);
        CAT.forEach((c, i) => K.box(X3(i), 340, { val: c, s: 0.8, idx: i }));
        if (k > 0) {
          ctx.save(); ctx.translate(540, 645); ctx.scale(k, k);
          rr(-450, -140, 900, 280, 36); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white;
          ctx.font = '900 96px Inter'; ctx.fillText('TypeError', 0, -50);
          ctx.font = '800 40px Inter'; ctx.fillText("'str' object does not support", 0, 42); ctx.fillText('item assignment', 0, 94);
          ctx.restore();
        }
        K.man({ x: 540, y: 1010, s: 0.3, mouth: lt > sp ? 'o' : 'flat', eyes: lt > sp ? 'wide' : 'n', brow: lt > sp ? 1 : 0.2 });
        K.shockLines(540, 915, 40, pop(lt, sp));
      } });
    cue(st, 'whoosh'); cue(st + sp, 'alarm', { dur: 0.5, gain: 0.3 }); cue(st + ty, 'thud', { gain: 0.35 });
  }
  // 5 · Java same, C editable
  {
    const st = cut(5), ja = Wd('java', 5) - st, sm = Wd('same', 5) - st, cl = Wd('c', 5) - st, ed = Wd('edit', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 650], zoom: 0.04, note: 'card PYTHON + JAVA with closed lock on "same"; card C with open lock on "C", c->b on "edit"',
      draw(lt) {
        paper();
        const card = (y, h, hi) => { rr(70, y, 940, h, 40); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = hi ? C.red : C.ink; ctx.stroke(); };
        card(260, 370, false);
        K.pill('PYTHON · JAVA', 390, 340, 48, C.ink, C.white, pop(lt, 0.05));
        CAT.forEach((c, i) => K.box(X3(i, 390, 180), 500, { val: c, s: 0.9 }));
        K.padlock(850, 440, 1.0 * pop(lt, Math.min(sm, ja + 0.2)));
        if (lt > cl - 0.2) {
          const k = pop(lt, cl - 0.2);
          ctx.save(); ctx.translate(540, 900); ctx.scale(k, k); ctx.translate(-540, -900);
          card(700, 370, false);
          K.pill('C (char array)', 390, 780, 48, C.ink, C.white);
          const done = lt > ed + 0.05;
          CAT.forEach((c, i) => K.box(X3(i, 390, 180), 940, { val: i === 0 && done ? 'b' : c, s: 0.9, hi: i === 0 && done }));
          K.padlock(850, 890, 1.0, true, C.white);
          ctx.restore();
        }
        K.pill('CAN EDIT IN PLACE', 540, 1150, 46, C.yellow, C.ink, pop(lt, ed));
      } });
    cue(st, 'whoosh'); cue(st + sm, 'thud', { gain: 0.35 }); cue(st + cl, 'pop'); cue(st + ed, 'pop', { gain: 0.35 });
  }
  // 6 · glue b onto the rest a t
  {
    const st = cut(6), gl = Wd('glue', 6) - st, bb = Wd('b', 6) - st, rest = Wd('rest', 6) - st, aa = lineWords(6).at(-2).s - st;
    add({ id: 'S07', at: st, cam: [540, 640], zoom: 0.05, note: 'code new = "b" + word[1:]; yellow b slides in from left, a t drop from cat on "rest"',
      draw(lt) {
        paper();
        K.codeCard(540, 270, 880, [{ t: 'word = "cat"' }, { t: 'new = "b" + word[1:]', hi: 'y' }], 'PYTHON');
        CAT.forEach((c, i) => faded(i === 0 ? 0.35 : 1, () => K.box(X3(i), 690, { val: c, s: 0.95, idx: i })));
        const bk = eo(seg(lt, gl, gl + 0.4));
        if (lt > gl) K.box(lerp(-100, X3(0), bk), 1030, { val: 'b', s: 0.95, hi: true });
        const dk = eio(seg(lt, rest - 0.15, rest + 0.35));
        if (lt > rest - 0.15) [1, 2].forEach((i) => K.box(X3(i), lerp(690, 1030, dk), { val: CAT[i], s: 0.95, hi: lt > aa }));
        if (lt > bb) K.pill('+', (X3(0) + X3(1)) / 2, 1030, 56, C.ink, C.white, pop(lt, bb));
      } });
    cue(st, 'whoosh'); cue(st + gl, 'slide', { dur: 0.4, gain: 0.3 }); cue(st + rest, 'slide', { dur: 0.45, gain: 0.3 });
  }
  // 7 · new string bat, cat unchanged (memory)
  {
    const st = cut(7), nw = Wd('new', 7) - st, ba = Wd('bat', 7) - st, ca = Wd('cat', 7) - st, un = Wd('unchanged', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 700], zoom: 0.04, note: 'memory: old cat on top, new bat below lands on "new"; OLD: UNCHANGED tick on "cat"',
      draw(lt) {
        K.memory(lt);
        K.pill('word', 190, 400, 48, C.cyan, C.navy);
        K.strRow(650, 400, CAT, { mem: true, s: 0.95, gap: 180, hi: (i) => lt > ca && lt < un + 0.6 });
        K.pill('new', 190, 800, 48, C.cyan, C.navy, pop(lt, nw));
        K.strRow(650, 800, ['b', 'a', 't'], { s: 0.95, gap: 180, a: (i) => seg(lt, nw, nw + 0.2), dy: (i) => (1 - eob(seg(lt, nw, nw + 0.35))) * 160, hi: (i) => i === 0 });
        K.pill('A BRAND NEW STRING', 540, 990, 48, C.yellow, C.ink, pop(lt, ba));
        K.pill('OLD ONE: UNCHANGED', 540, 570, 44, C.ink, C.white, pop(lt, ca));
        K.tick(960, 280, 0.6 * pop(lt, un));
      } });
    cue(st, 'whoosh'); cue(st + nw, 'thud', { gain: 0.4 }); cue(st + un, 'sparkle', { dur: 0.4, gain: 0.35 });
  }
  // 8 · safe to share
  {
    const st = cut(8), sf = Wd('safe', 8) - st, sh = Wd('share', 8) - st, no = Wd('nobody', 8) - st, ch = Wd('change', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 700], zoom: 0.05, note: 'one "cat" with lock in the middle; two students (your code, other code) point at it; a hand b bounces on "change"',
      draw(lt) {
        paper();
        K.pill('SAFE TO SHARE', 540, 300, 64, C.yellow, C.ink, pop(lt, Math.min(sf, 0.4)));
        K.strRow(540, 540, CAT, { s: 0.95, gap: 180 });
        K.padlock(540, 725, 0.75 * pop(lt, sh));
        const a = pop(lt, 0.2);
        K.man({ x: 210, y: 1000, s: 0.3, arm: K.ARM.point, mouth: 'smile', eyes: 'n' });
        K.man({ x: 870, y: 1000, s: 0.3, arm: K.ARM.wave, mouth: lt > ch ? 'o' : 'smile', eyes: lt > ch ? 'wide' : 'n' });
        arrowTo(230, 800, 360, 660, a); arrowTo(850, 800, 720, 660, a);
        K.pill('your code', 210, 1180, 40, C.ink, C.white, a); K.pill('other code', 870, 1180, 40, C.ink, C.white, a);
        if (lt > no) K.pill("NOBODY CAN CHANGE IT", 540, 870, 32, C.red, C.white, pop(lt, no));
      } });
    cue(st, 'whoosh'); cue(st + sh, 'thud', { gain: 0.35 }); cue(st + no, 'pop');
  }
  // 9 · the common mistake: + inside a loop
  {
    const st = cut(9), mi = Wd('mistake', 9) - st, ad = Wd('adding', 9) - st, lo = Wd('loop', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 650], zoom: 0.05, note: 'warning + code card: s = "" / for ch in letters: / s = s + ch (red on "adding")',
      draw(lt) {
        paper();
        K.warning(540, 330, 0.9 * pop(lt, Math.min(mi, 0.5)));
        K.pill('COMMON MISTAKE', 540, 510, 58, C.red, C.white, pop(lt, mi));
        K.codeCard(540, 640, 880, [{ t: 's = ""' }, { t: 'for ch in letters:' }, { t: 's = s + ch', ind: 1, hi: lt > ad ? 'r' : null }], 'PYTHON');
        if (lt > lo) K.pill('AGAIN AND AGAIN ↻', 540, 1130, 48, C.ink, C.white, pop(lt, lo));
      } });
    cue(st, 'whoosh'); cue(st + mi, 'alarm', { dur: 0.45, gain: 0.3 }); cue(st + ad, 'pop'); cue(st + lo, 'pop', { gain: 0.3 });
  }
  // 10 · each plus copies everything
  {
    const st = cut(10), ea = Wd('each', 10) - st, cp = Wd('copy', 10) - st, nw = Wd('new', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 700], zoom: 0.04, note: 'memory: c, co, cod, code rows; each row is a full copy (red arrows) plus one yellow letter',
      draw(lt) {
        K.memory(lt);
        K.pill('EACH + COPIES ALL', 540, 300, 56, C.red, C.white, pop(lt, 0.05));
        const word = ['c', 'o', 'd', 'e'];
        const times = [0.05, ea, cp + 0.15, nw];
        word.forEach((_, r) => {
          if (lt < times[r]) return;
          const y = 470 + r * 205, p = eo(seg(lt, times[r], times[r] + 0.35));
          for (let i = 0; i <= r; i++) {
            const old = i < r, x = 250 + i * 190;
            K.box(x, old ? lerp(y - 205, y, p) : y, { val: word[i], s: 0.82, mode: old ? 'mem' : 'light', hi: !old, red: old, sc: old ? 1 : pop(lt, times[r] + 0.1) });
          }
          K.pill('new', 90, y, 30, C.cyan, C.navy, p);
        });
      } });
    cue(st, 'whoosh'); [ea, cp + 0.15, nw].forEach((x) => cue(st + x, 'slide', { dur: 0.3, gain: 0.3 }));
  }
  // 11 · ten letters -> 55 copies
  {
    const st = cut(11), te = Wd('ten', 11) - st, ff = Wd('fifty', 11) - st, co = Wd('copies', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 720], zoom: 0.04, note: 'staircase of 10 rows (1..10 cells), counter climbs to 55 on "fifty five"',
      draw(lt) {
        paper();
        K.pill('10 LETTERS, ONE + AT A TIME', 540, 290, 46, C.ink, C.white, pop(lt, 0.05));
        const rows = 10 * seg(lt, te, ff + 0.1), n = Math.floor(rows + 1e-6);
        let total = 0;
        for (let r = 0; r < 10; r++) {
          for (let i = 0; i <= r; i++) {
            rr(215 + i * 66, 370 + r * 56, 58, 48, 10); ctx.fillStyle = r < n ? C.red : '#D9D2C3'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke();
          }
          if (r < n) { total += r + 1; ctx.font = '900 34px Inter'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(String(r + 1), 190, 396 + r * 56); }
        }
        K.countCard(540, 1080, 0.95, total, total === 55, 'copies');
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 10; i++) cue(st + te + (ff + 0.1 - te) * (i + 1) / 10, 'tock', { gain: 0.25 }); cue(st + ff + 0.15, 'pop');
  }
  // 12 · n letters -> n squared
  {
    const st = cut(12), nn = Wd('n', 12) - st, wk = Wd('work', 12) - st, sq = Wd('squared', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 700], zoom: 0.05, note: 'growth chart: red curve shoots up on "grows"; O(n²) pill on "squared"',
      draw(lt) {
        paper();
        K.pill('n LETTERS', 540, 300, 58, C.ink, C.white, pop(lt, nn));
        K.growthChart(560, 660, 720, 500, eio(seg(lt, 0.1, sq + 0.1)), [{ f: (u) => u * u, col: C.red }], { xl: 'LETTERS (n)', yl: 'COPIES' });
        K.pill('O(n²)', 540, 1100, 90, C.red, C.white, pop(lt, sq));
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: sq - 0.1, gain: 0.3 }); cue(st + sq, 'slam', { gain: 0.4 });
  }
  // 13 · list + join once
  {
    const st = cut(13), co = Wd('collect', 13) - st, li = Wd('list', 13) - st, jn = Wd('join', 13) - st, on = Wd('just', 13) - st + 0.2;
    add({ id: 'S14', at: st, cam: [540, 650], zoom: 0.04, note: 'letters drop into list slots; on "join" they slide together into one string "code"; O(n) pill',
      draw(lt) {
        paper();
        K.pill('BETTER: LIST, THEN JOIN', 540, 290, 48, C.yellow, C.ink, pop(lt, 0.05));
        K.codeCard(540, 370, 760, [{ t: 'parts = [c, o, d, e]' }, { t: 's = "".join(parts)', hi: lt > jn ? 'y' : null }], 'PYTHON');
        const word = ['c', 'o', 'd', 'e'];
        word.forEach((c, i) => {
          const x = K.slotX(i, 4, 210), a = co + i * 0.12;
          K.emptySlot(x, 790, 0.95, C.ink);
          if (lt > a) K.box(x, lerp(650, 790, eo(seg(lt, a, a + 0.25))), { val: c, s: 0.95, sc: pop(lt, a) });
          if (lt > jn) K.box(lerp(x, K.slotX(i, 4, 146), eio(seg(lt, jn, jn + 0.45))), lerp(790, 1000, eio(seg(lt, jn, jn + 0.45))), { val: c, s: 0.93, hi: true });
        });
        if (lt > on) K.pill('O(n): EACH LETTER COPIED ONCE', 540, 1150, 42, C.ink, C.white, pop(lt, on));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + co + i * 0.12, 'plop', { gain: 0.25 }); cue(st + jn, 'zip', { gain: 0.35 }); cue(st + on, 'pop');
  }
  // 14 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(14), ch = Wd('change', 14) - st, nw = Wd('build', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 640], zoom: 0.03, note: 'REMEMBER + three step cards; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('REMEMBER', 540, 300, 56, C.ink, C.white, pop(lt, 0.05));
        K.stepCard(540, 500, 960, 1, "STRINGS DON'T CHANGE", false, pop(lt, ch - 0.1), 54);
        K.stepCard(540, 710, 960, 2, 'EDIT = BUILD A NEW ONE', lt > nw, pop(lt, nw - 0.1), 50);
        K.stepCard(540, 920, 960, 3, 'MANY PIECES? JOIN ONCE', false, pop(lt, nw + 0.5), 50);
      } });
    cue(st, 'whoosh'); cue(st + ch, 'pop'); cue(st + nw, 'pop'); cue(st + nw + 0.5, 'pop', { gain: 0.3 });
  }
  // 14b · follow: student waves
  {
    const st = Wd('follow', 14) - 0.08;
    add({ id: 'S16', at: st, cam: [540, 600], zoom: 0.04, note: 'student waves under the new string "bat"; band 1120-1235 clear for the follow pill',
      draw(lt) {
        paper();
        K.strRow(540, 420, ['b', 'a', 't'], { s: 0.95, gap: 185, hi: (i) => i === 0 });
        K.man({ x: 540, y: 820, s: 0.36, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh');
  }
  // 15 · loop: the opening drawing exactly (same cam, zoom 0, same claim, frozen at the frame-0 state)
  {
    const st = cut(15);
    add({ id: 'S17', at: st, cam: [540, 700], zoom: 0, note: 'loop shot: redraws frame 0 (cat in memory, b mid-fall, claim pill)',
      draw() { hookDraw(HOOK_P, -1, 0); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

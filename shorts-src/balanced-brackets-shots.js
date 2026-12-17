// BALANCED BRACKETS: the shot list. Inside Out, flat 2D. Hook/loop rules of 10 Dec 2026.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, rr } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import * as K from './core/kit.js';

const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
const CLAIM = 'COUNTS MATCH. BROKEN.';
const BAD = ['(', '[', ')', ']'], GOOD = ['(', '[', ']', ')'];
const X = K.BS.X, Y = K.BS.Y, RY = 510;
const fly = (ch, x0, y0, x1, y1, u, o = {}) => K.stackItem(lerp(x0, x1, u), lerp(y0, y1, u), ch, { w: K.BS.W, hi: true, fs: 90, ...o });
const tileX = (i, n = 4, gap = 184) => 540 + (i - (n - 1) / 2) * gap;

/** frame 0 / loop drawing: checking ([)] mid-way, the ")" dropping onto "[" */
function hookDraw(drop = 0, hit = false) {
  K.memory(0);
  K.pill(CLAIM, 540, 330, 58, C.yellow, C.ink);
  K.bracketRow(RY, BAD, hit ? { bad: 2 } : { hi: 2 });
  K.bracketStack(['(', '['], { red: hit ? 1 : -1 });
  K.stackItem(X, lerp(706, 775, drop), ')', { w: K.BS.W, hi: true, red: hit, fs: 90 });
  if (hit) K.redX(880, 830, 0.3, 1);
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const head = (t, lt, bg = C.ink, fg = C.white, a = 0.02, size = 60) => K.pill(t, 540, 330, size, bg, fg, pop(lt, a));
  const w = (word, i) => Wd(word, i) - cut(i);

  // 0 · hook
  {
    const two = w('two', 0), br = w('broken', 0);
    add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0, note: 'frame 0: mid-check of ([)], ) about to hit [',
      draw(lt) {
        const hit = lt > 1.1;
        hookDraw(eio(seg(lt, 0.4, 1.1)), hit);
        if (lt > two && lt < br - 0.1) K.pill('2 OPENING, 2 CLOSING', 540, 1180, 50, C.white, C.ink, pop(lt, two));
        if (lt > br - 0.1) K.pill('WRONG ORDER', 540, 1180, 54, C.red, C.white, pop(lt, br - 0.1));
      } });
    cue(0.4, 'slide', { dur: 0.7, gain: 0.3 }); cue(1.1, 'slam', { gain: 0.25 });
  }
  // 1 · boxes inside boxes
  {
    const st = cut(1), la = w('last', 1), cl = w('close', 1), fi = w('first', 1);
    const box = (x, y, bw, bh, col, lid) => {
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = C.ink;
      rr(x - bw / 2, y - bh, bw, bh, 18); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
      const ly = lerp(y - bh - 92, y - bh - 20, lid);
      rr(x - bw / 2 - 16, ly, bw + 32, 40, 14); ctx.fillStyle = lid >= 1 ? C.yellow : C.white; ctx.fill(); ctx.stroke(); ctx.restore();
    };
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.02, note: 'three nested boxes; the innermost lid closes first',
      draw(lt) {
        paper(); head(lt > fi - 0.1 ? 'INSIDE CLOSES FIRST' : 'BOXES IN BOXES', lt, C.ink, C.white, lt > fi - 0.1 ? fi - 0.1 : 0.02, 56);
        const s3 = eio(seg(lt, cl - 0.15, cl + 0.25)), s2 = eio(seg(lt, fi + 0.25, fi + 0.6));
        // outer (opened first), middle, inner (opened last)
        box(540, 1140, 800, 640, '#BFE3F2', 0);
        box(540, 1100, 540, 400, '#F29AA7', s2);
        box(540, 1060, 290, 180, '#E8B89A', s3);
        if (lt > la) K.pill('OPENED LAST', 540, 970, 34, C.ink, C.white, pop(lt, la));
      } });
    cue(st, 'whoosh'); cue(st + cl + 0.2, 'thud', { gain: 0.4 }); cue(st + fi + 0.55, 'thud', { gain: 0.3 });
  }
  // 2 · read left to right with a stack
  {
    const st = cut(2), rd = w('read', 2), sk = w('stack', 2);
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.03, note: 'cursor walks the row; empty stack appears',
      draw(lt) {
        K.memory(lt); head('USE A STACK', lt, C.cyan, C.navy);
        const i = lt < rd ? 0 : Math.min(3, Math.floor((lt - rd) / 0.3));
        K.bracketRow(RY, GOOD, { hi: i });
        K.arrow(360, 645, 360, 0, 1, C.yellow);
        K.bracketStack([]);
        if (lt > sk) K.pill('EMPTY STACK', X, 900, 50, C.white, C.ink, pop(lt, sk));
      } });
    cue(st, 'whoosh'); cue(st + sk, 'pop', { gain: 0.35 });
  }
  // 3 · openers get pushed
  {
    const st = cut(3), pu = w('pushed', 3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.02, note: 'the three openers drop into the stack',
      draw(lt) {
        K.memory(lt); head('OPENER = PUSH', lt, C.yellow, C.ink);
        const ch = ['(', '[', '{'];
        const at = [0.25, pu - 0.1, pu + 0.35];
        const done = [], wait = [];
        ch.forEach((c, i) => { if (lt >= at[i] + 0.3) done.push(c); });
        K.bracketRow(RY, ch, { dim: ch.map((_, i) => i).filter((i) => lt >= at[i]), gap: 200 });
        K.bracketStack(done, { hi: done.length - 1 });
        ch.forEach((c, i) => { const u = seg(lt, at[i], at[i] + 0.3); if (u > 0 && u < 1) fly(c, tileX(i, 3, 200), RY, X, Y[i], u * u); });
      } });
    cue(st, 'whoosh'); [0.55, pu + 0.2, pu + 0.65].forEach((t) => cue(st + t, 'thud', { gain: 0.3 }));
  }
  // 4 · push ( then [
  {
    const st = cut(4), ro = w('round', 4), sq = w('square', 4), pu = w('push', 4);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.02, note: 'push ( then [',
      draw(lt) {
        K.memory(lt); head(lt > sq - 0.1 ? 'PUSH [' : 'PUSH (', lt, C.yellow, C.ink, lt > sq - 0.1 ? sq - 0.1 : 0.02, 70);
        const a = seg(lt, ro, ro + 0.35), b = seg(lt, sq, sq + 0.35);
        K.bracketRow(RY, GOOD, { hi: lt > sq - 0.1 ? 1 : 0 });
        K.bracketStack([...(a >= 1 ? ['('] : []), ...(b >= 1 ? ['['] : [])], { hi: b >= 1 ? 1 : 0 });
        if (a > 0 && a < 1) fly('(', tileX(0), RY, X, Y[0], a * a);
        if (b > 0 && b < 1) fly('[', tileX(1), RY, X, Y[1], b * b);
        if (lt > pu) K.pill('2 WAITING', 870, 905, 34, C.white, C.ink, pop(lt, pu));
      } });
    cue(st, 'whoosh'); cue(st + ro + 0.35, 'thud', { gain: 0.35 }); cue(st + sq + 0.35, 'thud', { gain: 0.35 });
  }
  // shared: a closer drops onto the top and both vanish
  const match = (lt, closer, idx, items, at, popAt) => {
    const u = seg(lt, at, at + 0.35), gone = eio(seg(lt, popAt, popAt + 0.35));
    const n = items.length - 1;
    K.bracketRow(RY, GOOD, { hi: idx, ok: GOOD.map((_, i) => i).filter((i) => i <= idx && gone > 0.5) });
    K.bracketStack(gone > 0 ? items.slice(0, n) : items, { hi: n });
    if (gone <= 0) fly(closer, tileX(idx), RY, X, Y[n] - 138, u * u);
    else if (gone < 1) {
      ctx.save(); ctx.globalAlpha = 1 - gone;
      fly(items[n], X, Y[n], X - 420, Y[n] - 60, gone); fly(closer, X, Y[n] - 138, X + 420, Y[n] - 180, gone); ctx.restore();
    }
  };
  // 5 · ] matches [
  {
    const st = cut(5), cl = w('closing', 5), ma = w('matches', 5), po = w('pop', 5);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.02, note: '] meets [ and both pop',
      draw(lt) {
        K.memory(lt); head(lt > po - 0.1 ? 'POP' : 'CLOSER ]', lt, C.yellow, C.ink, lt > po - 0.1 ? po - 0.1 : 0.02, 70);
        match(lt, ']', 2, ['(', '['], cl - 0.2, po);
        if (lt > ma && lt < po + 0.3) K.tick(890, 850, 0.8 * pop(lt, ma));
      } });
    cue(st, 'whoosh'); cue(st + ma, 'pop', { gain: 0.45 }); cue(st + po, 'zip', { gain: 0.3 });
  }
  // 6 · ) matches (
  {
    const st = cut(6), ma = w('matches', 6), po = w('pop', 6);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.02, note: ') meets ( and both pop',
      draw(lt) {
        K.memory(lt); head('POP AGAIN', lt, C.yellow, C.ink);
        match(lt, ')', 3, ['('], 0.15, po);
        if (lt > ma && lt < po + 0.3) K.tick(890, 990, 0.8 * pop(lt, ma));
      } });
    cue(st, 'whoosh'); cue(st + ma, 'pop', { gain: 0.45 }); cue(st + po, 'zip', { gain: 0.3 });
  }
  // 7 · balanced
  {
    const st = cut(7), em = w('empty', 7), ba = w('balanced', 7);
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.04, note: 'empty stack = balanced',
      draw(lt) {
        K.memory(lt); head(lt > ba - 0.1 ? 'BALANCED' : 'STACK EMPTY', lt, lt > ba - 0.1 ? C.yellow : C.cyan, C.ink, lt > ba - 0.1 ? ba - 0.1 : 0.02, 70);
        K.bracketRow(RY, GOOD, { ok: [0, 1, 2, 3] });
        K.bracketStack([]);
        if (lt > em) K.pill('NOTHING LEFT', X, 900, 50, C.white, C.ink, pop(lt, em));
        if (lt > ba) K.tick(890, 900, pop(lt, ba));
      } });
    cue(st, 'whoosh'); cue(st + ba, 'sparkle', { dur: 0.6, gain: 0.3 });
  }
  // 8 · the broken one
  {
    const st = cut(8), ro = w('round', 8), sq = w('square', 8), cl = w('closing', 8);
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.02, note: '([)]: push (, push [, ) arrives',
      draw(lt) {
        K.memory(lt); head('THE BROKEN ONE', lt, C.red, C.white);
        const a = seg(lt, ro, ro + 0.3), b = seg(lt, sq, sq + 0.3), c = seg(lt, cl - 0.45, cl - 0.1);
        K.bracketRow(RY, BAD, { hi: c > 0 ? 2 : b > 0 ? 1 : 0 });
        K.bracketStack([...(a >= 1 ? ['('] : []), ...(b >= 1 ? ['['] : [])], { hi: b >= 1 ? 1 : 0 });
        if (a > 0 && a < 1) fly('(', tileX(0), RY, X, Y[0], a * a);
        if (b > 0 && b < 1) fly('[', tileX(1), RY, X, Y[1], b * b);
        if (c > 0) fly(')', tileX(2), RY, X, 706, c * c);
      } });
    cue(st, 'whoosh'); cue(st + ro + 0.3, 'thud', { gain: 0.3 }); cue(st + sq + 0.3, 'thud', { gain: 0.3 }); cue(st + cl - 0.1, 'pop', { gain: 0.35 });
  }
  // 9 · mismatch
  {
    const st = cut(9), sq = w('square', 9), nr = w('round', 9), sp = w('stop', 9);
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.05, note: ') hits [: stop',
      draw(lt) {
        K.memory(lt); head(lt > sp - 0.1 ? 'NOT BALANCED' : 'MISMATCH', lt, C.red, C.white, lt > sp - 0.1 ? sp - 0.1 : 0.02, 66);
        K.bracketRow(RY, BAD, { bad: 2, dim: lt > sp ? [3] : [] });
        const hit = lt > nr;
        K.bracketStack(['(', '['], { red: hit ? 1 : -1, hi: hit ? -1 : 1 });
        K.stackItem(X, lerp(706, 775, eio(seg(lt, nr - 0.3, nr))), ')', { w: K.BS.W, hi: true, red: hit, fs: 90 });
        if (lt > sq) K.pill('TOP = [', 870, 930, 36, C.white, C.ink, pop(lt, sq));
        if (lt > nr) K.redX(880, 790, 0.3 * pop(lt, nr), 1);
        if (lt > sp) K.pill('STOP HERE', 540, 1180, 54, C.red, C.white, pop(lt, sp));
      } });
    cue(st, 'whoosh'); cue(st + nr, 'slam', { gain: 0.3 }); cue(st + sp, 'alarm', { dur: 0.7, gain: 0.25 });
  }
  // 10 · counting mistake
  {
    const st = cut(10), mi = w('mistake', 10), co = w('counting', 10), ig = w('ignores', 10);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.02, note: 'two counters both say 2, but the order is wrong',
      draw(lt) {
        paper(); head('COMMON MISTAKE', lt, C.red, C.white);
        ctx.save(); rr(80, 420, 920, 190, 40); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
        K.bracketRow(515, BAD, { w: 140, gap: 190, bad: lt > ig ? 2 : -1 });
        const card = (x, label, n) => {
          ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; rr(x - 210, 690, 420, 270, 36); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.font = '900 56px Inter'; ctx.fillText(label, x, 760); ctx.font = '900 130px Inter'; ctx.fillText(String(n), x, 885); ctx.restore();
        };
        const n = lt < co ? 0 : lt < co + 0.3 ? 1 : 2;
        card(300, 'OPENING', n); card(780, 'CLOSING', n);
        if (lt > co + 0.5) K.pill('2 = 2', 540, 1050, 56, C.yellow, C.ink, pop(lt, co + 0.5));
        if (lt > ig) { K.redX(540, 1050, 0.24 * pop(lt, ig), 1); K.pill('ORDER MATTERS', 540, 1180, 54, C.ink, C.white, pop(lt, ig)); }
      } });
    cue(st, 'whoosh'); cue(st + co, 'tock', { gain: 0.4 }); cue(st + co + 0.3, 'tock', { gain: 0.4 }); cue(st + ig, 'slam', { gain: 0.3 });
  }
  // 11 · leftovers
  {
    const st = cut(11), le = w('left', 11), nv = w('never', 11);
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.04, note: 'string ([] ends with ( still in the stack',
      draw(lt) {
        K.memory(lt); head('END OF STRING', lt, C.cyan, C.navy);
        K.bracketRow(RY, ['(', '[', ']'], { gap: 200, ok: [1, 2], bad: lt > nv ? 0 : -1 });
        K.bracketStack(['('], { hi: lt > nv ? -1 : 0, red: lt > nv ? 0 : -1 });
        if (lt > le) K.pill('LEFT OVER', X, 885, 50, C.white, C.ink, pop(lt, le));
        if (lt > nv) K.pill('NEVER CLOSED', 540, 1185, 54, C.red, C.white, pop(lt, nv));
      } });
    cue(st, 'whoosh'); cue(st + nv, 'slam', { gain: 0.25 });
  }
  // 12 · O(n)
  {
    const st = cut(12), on = w('once', 12), oo = w('o', 12);
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.03, note: 'cursor passes each bracket exactly once',
      draw(lt) {
        K.memory(lt); head('ONE PASS', lt, C.cyan, C.navy);
        const chars = ['(', '[', ']', ')', '{', '}'];
        const k = clamp(Math.floor((lt - 0.2) / ((oo - 0.2) / 6)), -1, 5);
        K.bracketRow(560, chars, { gap: 158, w: 138, hi: k < 5 || lt < oo ? k : -1, ok: chars.map((_, i) => i).filter((i) => i < k || lt > oo) });
        K.pill(`READS: ${lt > oo ? 6 : k + 1}`, 540, 760, 56, C.white, C.ink);
        if (lt > oo) bigText('O(n)', 540, 990, 200, C.yellow, 0, pop(lt, oo));
        if (lt > oo + 0.3) K.pill('n = NUMBER OF BRACKETS', 540, 1180, 40, C.white, C.ink, pop(lt, oo + 0.3));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.2 + i * (oo - 0.2) / 6, 'tock', { gain: 0.25 }); cue(st + oo, 'slam', { gain: 0.22 });
  }
  // 13 · recap (follow pill shows on this line: keep y 1120-1235 clear)
  {
    const st = cut(13), cl = w('closers', 13), fo = w('follow', 13);
    add({ id: 'S14', at: st, cam: [540, 640], zoom: 0.02, note: 'recap cards, student waves on follow; band 1120-1235 clear',
      draw(lt) {
        paper();
        K.pill('BALANCED BRACKETS', 540, 300, 58, C.ink, C.white, pop(lt, 0.02));
        K.stepCard(540, 500, 900, 1, 'OPENER: PUSH', lt < cl - 0.1, pop(lt, 0.05), 64);
        K.stepCard(540, 710, 900, 2, 'CLOSER: POP + MATCH', lt >= cl - 0.1 && lt < fo - 0.1, pop(lt, cl - 0.15), 56);
        if (lt > fo - 0.1) K.man({ x: 540, y: 968, s: 0.24, arm: K.ARM.wave, mouth: 'grin', eyes: 'n', brow: 0.5 });
      } });
    cue(st, 'whoosh'); cue(st + cl - 0.1, 'pop'); cue(st + fo, 'pop', { gain: 0.35 });
  }
  // 14 · loop: the opening drawing exactly
  {
    const st = cut(14);
    add({ id: 'S15', at: st, cam: [540, 800], zoom: 0, note: 'loop shot: redraws frame 0', draw() { hookDraw(); } });
    cue(st, 'whoosh');
  }
  return { shots: S, cues: CUES };
}

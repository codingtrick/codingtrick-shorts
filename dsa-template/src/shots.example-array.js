// WHAT IS AN ARRAY?: the shot list (with script.json, the per-video file).
// A shot: { id, at, cam: [cx, cy], zoom, note, draw(lt, d, t) }  · lt = time in shot, d = shot length, t = film time.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const M = K.MARKS;
const paper = () => { ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600); };
const pop = (lt, a, dur = 0.25) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // ── 1 · HOOK: puzzled student, "ARRAY?" ─────────────────────────────────
  {
    const st = cut(0), q = Wd('array', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 760], note: 'student puzzled, ARRAY? pops on "array"',
      draw(lt) {
        K.room();
        const hit = lt > q;
        K.man({ x: 540, y: 1200, s: 1.6, arm: K.armPose(K.ARM.down, K.ARM.hip, eio(seg(lt, 0, 0.4))), mouth: hit ? 'o' : 'flat', brow: hit ? 1 : 0.4, eyes: hit ? 'wide' : 'n', look: 0.6 });
        K.qmark(850, 520, pop(lt, 0.15), 1);
        if (hit) bigText('ARRAY?', 540, 270, 170, C.yellow, -0.05, eob(seg(lt, q, q + 0.25)));
      } });
    cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + q, 'boing', { gain: 0.5 });
  }

  // ── 2 · five students' marks on a report card ───────────────────────────
  {
    const st = cut(1), mk = Wd('marks', 1) - st, five = Wd('five', 1) - st;
    add({ id: 'S02', at: st, cam: [620, 760], zoom: 0.1, note: 'report card, five marks pop in',
      draw(lt) {
        paper();
        K.man({ x: 250, y: 1080, s: 1.0, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, 0.1, 0.5))), finger: 0.5, mouth: 'smile', look: 1 });
        const k = Math.max(0, Math.min(5, Math.floor((lt - mk) / 0.14) + 1));
        K.reportCard(730, 760, lerp(0.6, 1.45, eob(seg(lt, 0, 0.35))), lt > mk ? k : 0, 0.04);
        if (lt > five) K.pill('5 STUDENTS', 730, 380, 54, C.ink, C.white, pop(lt, five));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + mk + i * 0.14, 'pop', { gain: 0.35 }); cue(st + five, 'pop');
  }

  // ── 3 · five separate variables: messy ──────────────────────────────────
  const LOOSE = [[250, 420, -0.18], [800, 380, 0.14], [520, 700, 0.06], [230, 990, 0.2], [830, 960, -0.12]];
  {
    const st = cut(2), messy = Wd('messy', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 700], note: 'five loose variables scattered, tangle on "messy"',
      draw(lt) {
        paper();
        const m = lt > messy ? clamp((lt - messy) * 4) : 0;
        if (m > 0) { ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([20, 16]);
          for (const [a, b] of [[0, 2], [1, 3], [2, 4], [0, 4], [1, 2], [3, 1]]) { ctx.beginPath(); ctx.moveTo(LOOSE[a][0], LOOSE[a][1]); ctx.quadraticCurveTo(540 + (a - b) * 60, 680, LOOSE[b][0], LOOSE[b][1]); ctx.stroke(); }
          ctx.restore(); }
        LOOSE.forEach(([x, y, r], i) => {
          const sc = pop(lt, i * 0.1), sh = m * Math.sin(lt * 40 + i * 2) * 10;
          K.box(x + sh, y + Math.sin(lt * 2 + i) * 10, { val: M[i], sc, rot: r + m * Math.sin(lt * 25 + i) * 0.08 });
          K.pill('mark' + (i + 1), x + sh, y - 120, 34, C.ink, C.white, sc);
        });
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 5; i++) cue(st + 0.1 + i * 0.13, 'pop', { gain: 0.35 }); cue(st + messy, 'boing', { gain: 0.6 });
  }

  // ── 4 · they line up into one row ───────────────────────────────────────
  {
    const st = cut(3), row = Wd('row', 3) - st, go = Math.max(0.3, Wd('values', 3) - st - 0.3);
    add({ id: 'S04', at: st, cam: [540, 760], note: 'loose boxes zip into one row, frame on "row"',
      draw(lt) {
        paper();
        LOOSE.forEach(([x, y, r], i) => {
          const u = eio(seg(lt, go + i * 0.08, row - 0.05 + i * 0.03));
          K.box(lerp(x, K.slotX(i), u), lerp(y, 760, u) - Math.sin(u * Math.PI) * 80, { val: M[i], rot: lerp(r, 0, u) });
        });
        K.arrayFrame(760, 5, 172, 'marks', clamp((lt - row) * 4));
      } });
    cue(st, 'whoosh'); cue(st + go, 'slide', { dur: row - go }); cue(st + row, 'thud');
  }

  // ── 5 · inside memory: cells right next to each other ───────────────────
  {
    const st = cut(4), each = Wd('each', 4) - st, mem = Wd('memory', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 780], zoom: 0.12, note: 'memory view, boxes snap together, addresses',
      draw(lt, d, t) {
        K.memory(t);
        const g = lerp(240, 172, eio(seg(lt, 0.1, each)));
        for (const i of [-1, 5]) { ctx.save(); ctx.globalAlpha = 0.35; rr(K.slotX(i, 5, 172) - 75, 705, 150, 150, 22); ctx.setLineDash([16, 12]); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke(); ctx.restore(); }
        for (let i = 0; i < 5; i++) K.box(K.slotX(i, 5, g), 780, { val: M[i], mode: 'mem', addr: String(1000 + i * 4), addrA: clamp((lt - each - i * 0.1) * 5) });
        K.pill('MEMORY', 540, 430, 60, C.cyan, C.navy, pop(lt, mem));
      } });
    cue(st, 'whoosh'); cue(st + each, 'thud', { gain: 0.6 }); cue(st + mem, 'pop');
  }

  // ── 6 · same type, every box gets an index (still "?") ──────────────────
  {
    const st = cut(5), type = Wd('type', 5) - st, idx = Wd('index', 5) - st - 0.35;
    add({ id: 'S06', at: st, cam: [540, 780], note: 'TYPE: int tag, index circles pop with ?',
      draw(lt) {
        paper();
        K.arrayFrame(760, 5, 172, 'marks', 1);
        for (let i = 0; i < 5; i++) K.box(K.slotX(i), 760, { val: M[i], idx: '?', idxA: pop(lt, idx + i * 0.08) });
        K.pill('TYPE: int', 540, 450, 62, C.shirt, C.white, pop(lt, type));
        if (lt > type) for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = clamp((lt - type - i * 0.05) * 4) * 0.9; ctx.strokeStyle = C.shirt; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, 500); ctx.lineTo(K.slotX(i), 675); ctx.stroke(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + type, 'pop'); for (let i = 0; i < 5; i += 2) cue(st + idx + i * 0.08, 'pop', { gain: 0.35 });
  }

  // ── 7 · surprise: it starts at ZERO, not one ────────────────────────────
  {
    const st = cut(6), zero = Wd('zero', 6) - st, one = Wd('one', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 700], zoom: 0.1, note: 'giant 0 slams on "zero", 1 crossed on "one"',
      draw(lt) {
        paper();
        const shake = lt > zero ? Math.sin(lt * 90) * 16 * Math.max(0, 1 - (lt - zero) * 4) : 0;
        ctx.save(); ctx.translate(shake, 0);
        if (lt < zero) K.qmark(540, 640, lerp(1.4, 2.2, eob(seg(lt, 0, 0.3))));
        else { K.burst(540, 640, 4, clamp(1 - (lt - zero) * 2)); bigText('0', 540, 640, 620, C.yellow, 0, lerp(1.8, 1, eo(seg(lt, zero, zero + 0.2)))); }
        if (lt > one) { bigText('1', 880, 1050, 260, C.white, 0.1, pop(lt, one)); K.redX(880, 1050, 0.4, clamp((lt - one - 0.12) * 6)); }
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + zero, 'slam'); cue(st + one, 'pop'); cue(st + one + 0.15, 'thud', { gain: 0.5 });
  }

  // ── 8 · first at index 0, fifth at index 4 ──────────────────────────────
  {
    const st = cut(7), first = Wd('first', 7) - st, fifth = Wd('fifth', 7) - st, idx = 0.05;
    add({ id: 'S08', at: st, cam: [540, 760], note: 'real indices 0..4, marks[0]=85 and marks[4]=90 labels',
      draw(lt) {
        paper();
        K.arrayFrame(760, 5, 172, null, 1);
        for (let i = 0; i < 5; i++) {
          const h0 = i === 0 && lt > first, h4 = i === 4 && lt > fifth;
          K.box(K.slotX(i), 760, { val: M[i], idx: i, idxA: pop(lt, idx + i * 0.06), hi: h0 || h4, idxHi: h0 || h4 });
        }
        K.tag('marks[0] = 85', 360, 460, K.slotX(0), 680, 54, pop(lt, first));
        K.tag('marks[4] = 90', 720, 1100, K.slotX(4), 935, 54, pop(lt, fifth));
      } });
    cue(st, 'whoosh'); cue(st + first, 'pop'); cue(st + fifth, 'pop');
  }

  // ── 9 · side by side (student points at the row) ────────────────────────
  {
    const st = cut(8), side = Wd('side', 8) - st;
    add({ id: 'S09', at: st, cam: [620, 520], zoom: 0.14, note: 'student points at row, links glow between boxes',
      draw(lt) {
        paper();
        const gx = (i) => K.slotX(i, 5, 135, 610);
        for (let i = 0; i < 5; i++) K.box(gx(i), 380, { val: M[i], s: 0.78 });
        if (lt > side) for (let i = 0; i < 4; i++) { const a = clamp((lt - side - i * 0.08) * 5); K.burst((gx(i) + gx(i + 1)) / 2, 380, 0.5, a * (0.6 + 0.4 * Math.sin(lt * 10))); }
        K.man({ x: 250, y: 1230, s: 1.25, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, 0, 0.4))), finger: 0.7, mouth: 'smile', look: 1, brow: 0.3 });
      } });
    cue(st, 'whoosh'); cue(st + side, 'sparkle', { dur: 0.6 });
  }

  // ── 10 · the computer jumps straight to any box ─────────────────────────
  {
    const st = cut(9), jmp = Wd('jump', 9) - st, math = Wd('math', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 800], note: 'arrow leaps from START straight to box 3',
      draw(lt) {
        paper();
        K.arrayFrame(820, 5, 172, null, 1);
        const p = eo(seg(lt, jmp, jmp + 0.45)), landed = p >= 1;
        for (let i = 0; i < 5; i++) K.box(K.slotX(i), 820, { val: M[i], idx: i, hi: i === 3 && landed, idxHi: i === 3 && landed });
        K.pill('START', 120, 560, 40, C.ink, C.white, 1);
        K.jump(120, 600, K.slotX(3), 715, p, C.yellow, 280);
        if (p > 0 && p < 1) K.speedLines(lerp(120, K.slotX(3), p), 470, 0.6);
        if (lt > math) K.burst(K.slotX(3), 820, 2.2, clamp(1 - (lt - math) * 2.5));
      } });
    cue(st, 'whoosh'); cue(st + jmp, 'zip'); cue(st + jmp + 0.45, 'thud', { gain: 0.6 }); cue(st + math, 'pop');
  }

  // ── 11 · the formula: 1000 + 3 × 4 = 1012 ───────────────────────────────
  {
    const st = cut(10), a = Wd('start', 10) - st, b = Wd('index', 10) - st, c = Wd('size', 10) - st, r = c + 0.12;
    add({ id: 'S11', at: st, cam: [540, 740], note: 'formula builds on start / index / size, = 1012, box 3 lights',
      draw(lt, d, t) {
        K.memory(t);
        const terms = [['1000', 250, a], ['+', 482, b - 0.1], ['3', 580, b], ['×', 690, c - 0.1], ['4', 810, c]];
        for (const [s, x, at] of terms) if (lt > at) bigText(s, x, 520, 130, C.white, 0, pop(lt, at, 0.2));
        K.pill('START', 250, 640, 36, C.cyan, C.navy, pop(lt, a)); K.pill('INDEX', 580, 640, 36, C.cyan, C.navy, pop(lt, b)); K.pill('SIZE', 810, 640, 36, C.cyan, C.navy, pop(lt, c));
        if (lt > r) bigText('= 1012', 540, 790, 150, C.yellow, 0, pop(lt, r));
        for (let i = 0; i < 5; i++) K.box(K.slotX(i, 5, 172), 1060, { val: M[i], s: 0.8, mode: 'mem', addr: String(1000 + i * 4), addrA: 1, red: false });
        if (lt > r) { ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(lt * 12); rr(K.slotX(3) - 72, 988, 144, 144, 20); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + a, 'pop', { gain: 0.5 }); cue(st + b, 'pop', { gain: 0.5 }); cue(st + c, 'pop', { gain: 0.5 }); cue(st + r, 'sparkle', { dur: 0.6 });
  }

  // ── 12 · instant: box 2 or box 2 million, O(1) ──────────────────────────
  {
    const st = cut(11), inst = Wd('instant', 11) - st, two = Wd('two', 11) - st, mil = Wd('million', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 760], note: 'stopwatch barely moves, arrows to box 2 and box 2,000,000, O(1)',
      draw(lt) {
        paper();
        K.stopwatch(540, 400, 0.5, 0.15 + lt * 0.05);
        K.pill('O(1)', 540, 640, 64, C.yellow, C.ink, pop(lt, inst));
        K.box(290, 950, { val: M[2], idx: 2, hi: lt > two + 0.35, idxHi: lt > two + 0.35 });
        K.box(790, 950, { val: 77, hi: lt > mil + 0.35 });
        K.pill('2,000,000', 790, 1090, 40, lt > mil + 0.35 ? C.yellow : C.ink, lt > mil + 0.35 ? C.ink : C.white, 1);
        K.jump(470, 740, 290, 865, eo(seg(lt, two, two + 0.35)), C.yellow, 90);
        K.jump(610, 740, 790, 865, eo(seg(lt, mil, mil + 0.35)), C.yellow, 90);
      } });
    cue(st, 'whoosh'); cue(st + inst, 'pop'); cue(st + two, 'zip', { gain: 0.6 }); cue(st + mil, 'zip', { gain: 0.6 });
  }

  // ── 13 · squeeze a new value into the middle ────────────────────────────
  {
    const st = cut(12), sq = Wd('squeeze', 12) - st, mid = Wd('middle', 12) - st;
    add({ id: 'S13', at: st, cam: [540, 760], note: 'new 70 hovers, tries to squeeze between box 1 and 2',
      draw(lt) {
        paper();
        K.arrayFrame(850, 5, 172, null, 1);
        const pushing = lt > sq;
        for (let i = 0; i < 5; i++) K.box(K.slotX(i) + (pushing && (i === 1 || i === 2) ? (i === 1 ? -1 : 1) * Math.abs(Math.sin(lt * 18)) * 8 : 0), 850, { val: M[i], idx: i, red: pushing && (i === 1 || i === 2) });
        const x = (K.slotX(1) + K.slotX(2)) / 2, y = pushing ? lerp(480, 640, eio(seg(lt, sq, sq + 0.3))) + Math.sin(lt * 18) * 10 : 480 + Math.sin(lt * 4) * 18;
        K.box(x, y, { val: 70, hi: true, sc: pop(lt, 0.05), rot: pushing ? Math.sin(lt * 20) * 0.06 : 0 });
        if (lt > mid) K.arrow(x, 330, 160, Math.PI / 2, clamp((lt - mid) * 5));
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + sq, 'boing', { gain: 0.6 }); cue(st + mid, 'pop', { gain: 0.5 });
  }

  // ── 14 · every box after it shifts one step to make room ────────────────
  {
    const st = cut(13), sh = Wd('shift', 13) - st - 0.2, room = Wd('room', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 780], note: 'boxes 4,3,2 shift right one by one, 70 drops in on "room"',
      draw(lt) {
        paper();
        const G = 150, sx = (i) => K.slotX(i, 6, G);
        ctx.save(); ctx.globalAlpha = 0.5; rr(sx(5) - 64, 786, 128, 128, 18); ctx.setLineDash([14, 10]); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
        const step = Math.max(0.22, (room - sh - 0.3) / 3);
        for (let i = 0; i < 5; i++) {
          const k = i >= 2 ? 4 - i : -1, u = k >= 0 ? eio(seg(lt, sh + k * step, sh + k * step + step * 0.85)) : 0;
          K.box(lerp(sx(i), sx(i + (i >= 2 ? 1 : 0)), u), 850 - Math.sin(u * Math.PI) * 50, { val: M[i], s: 0.85, red: u > 0 && u < 1 });
          if (u > 0 && u < 1) K.arrow(lerp(sx(i), sx(i + 1), u), 700, 110, 0, 1);
        }
        const dropU = eob(seg(lt, room - 0.1, room + 0.25));
        K.box(sx(2), lerp(500, 850, dropU), { val: 70, hi: true, s: 0.85 });
      } });
    const step = Math.max(0.22, (room - sh - 0.3) / 3);
    cue(st, 'whoosh'); for (let k = 0; k < 3; k++) cue(st + sh + k * step,'slide', { dur: step * 0.8, gain: 0.6 }); cue(Wd('room', 13) + 0.15, 'thud');
  }

  // ── 15 · huge array: everything shifts, slow, O(n) ──────────────────────
  {
    const st = cut(14), slow = Wd('slow', 14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0, note: 'pull back to a huge row shifting in a wave, red stopwatch, warning on "slow"',
      draw(lt) {
        paper();
        const z = lerp(1, 0.45, eio(seg(lt, 0, 0.9)));
        ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
        for (let r = 0; r < 3; r++) for (let i = -8; i < 14; i++) {
          const ph = eio(clamp((lt * 2.2 - r * 0.25) % 1 * 1.4));
          K.box(i * 172 - 30 + eio(ph) * 172, 900 + (r - 1) * 210 - Math.sin(ph * Math.PI) * 30, { val: M[((i % 5) + 5) % 5], red: ph > 0 && ph < 1 });
        }
        ctx.restore();
        K.stopwatch(220, 400, 0.4, lt * 9);
        K.pill('O(n)', 770, 400, 80, C.red, C.white, pop(lt, slow - 0.6));
        K.warning(540, 600, pop(lt, slow) * (1 + 0.05 * Math.sin(lt * 9)));
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.6, gain: 0.5 }); cue(st + slow, 'alarm', { dur: cut(15) - st - slow });
  }

  // ── 16 · summary: fast read, slow insert ────────────────────────────────
  {
    const st = cut(15), row = Wd('row', 15) - st, read = Wd('read', 15) - st, re = Wd('rearrange', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 740], note: 'row + FAST READ O(1) pill + SLOW INSERT O(n) pill',
      draw(lt) {
        paper();
        K.arrayFrame(720, 5, 172, 'marks', pop(lt, row));
        for (let i = 0; i < 5; i++) K.box(K.slotX(i), 720, { val: M[i], idx: i, sc: pop(lt, 0.05 + i * 0.06) });
        K.pill('FAST READ  O(1)', 540, 400, 60, C.cyan, C.navy, pop(lt, read));
        K.pill('SLOW INSERT  O(n)', 540, 1060, 60, C.red, C.white, pop(lt, re));
      } });
    cue(st, 'whoosh'); cue(st + read, 'pop'); cue(st + re, 'pop');
  }

  // ── 17 · it all starts at zero + handle ─────────────────────────────────
  {
    const st = cut(16), zero = Wd('zero', 16) - st, hand = Le(16) - st + 0.1;
    add({ id: 'S17', at: st, cam: [540, 760], note: 'student to camera, finger wag, glowing 0, @codingtrickes',
      draw(lt) {
        K.room();
        K.man({ x: 540, y: 1320, s: 1.6, arm: K.armPose(K.ARM.down, K.ARM.point, eio(seg(lt, 0, 0.4))), finger: lt > 0.35 ? Math.sin(lt * 11) * 0.35 : 0, mouth: lt > zero ? 'grin' : 'smirk', smirk: true, brow: 0.3 });
        if (lt > zero) { K.burst(540, 280, 2.6, 0.5 + 0.5 * Math.sin(lt * 8)); bigText('0', 540, 280, 300, C.yellow, 0, pop(lt, zero)); }
        K.pill('@codingtrickes', 540, 1120, 64, C.ink, C.yellow, pop(lt, hand, 0.3));
      } });
    cue(st, 'whoosh'); cue(st + zero, 'slam', { gain: 0.6 }); cue(st + hand, 'pop');
  }

  return { shots: S, cues: CUES };
}

// React in 5 Minutes · Episode 4: Conditional rendering. A modal, an FAQ accordion and tabs. One scene per narration line.
import { bigText, rr, circle, line } from './core/lib.js';
import * as R from './core/rk.js';
import { MODAL, FAQ, TABS } from './code.js';

export function scenes(E) {
  const { scene, ctx, C, clamp, lerp, seg, eo, eio, eob, K, Q } = E;
  const { RC, pop, fade, txt, chip, card, tick, cross } = Q;
  const M = K.ARM;
  const man = (o = {}) => ({ mouth: 'smile', arm: M.hip, ...o });
  const pt = { mouth: 'smile', arm: M.point, finger: 0.4 };
  const EX = 70, EY = 175, EW = 930, EH = 690, BX = 1040, BY = 175, BW = 810, BH = 690;
  const BC = BX + BW / 2;
  const typing = (cue, a, b, g = 0.14) => { for (let t = a; t < b; t += 0.12) cue(t, 'tock', g); };
  const ty = (lt, a, b) => seg(lt, a, b);
  const ed = (lines, o = {}) => R.editor(o.x ?? EX, o.y ?? EY, o.w ?? EW, o.h ?? EH, lines, { fs: 34, ...o });
  const br = (fn, o = {}) => R.browser(o.x ?? BX, o.y ?? 300, o.w ?? BW, o.h ?? 565, fn, o);
  /** rows of a real file: [index, { p (typed), hl, s (text override) }] or plain index; line numbers follow the file */
  const view = (src, rows, o = {}) => ed(rows.map((r) => { const [i, x] = Array.isArray(r) ? r : [r, {}]; const p = x.p ?? 1;
    return { s: x.s ?? src[i], n: i + 1, p, h: x.h ?? clamp(p * 6), hl: x.hl, red: x.red }; }), o);
  const T = (i, p, hl, s) => [i, { p, hl, s }];
  const pointer = (lt, ts, ps, start) => {
    let p = start; for (let i = 0; i < ts.length; i++) { const m = eio(seg(lt, ts[i] - 0.55, ts[i] - 0.05)); if (m <= 0) break; p = [lerp(p[0], ps[i][0], m), lerp(p[1], ps[i][1], m)]; }
    let k = -1; ts.forEach((t, i) => { if (lt >= t) k = i; });
    R.mouse(p[0] + 6, p[1] + 6, k >= 0 ? seg(lt, ts[k], ts[k] + 0.35) : 1);
  };
  const clickCues = (cue, ts) => ts.forEach((t) => cue(t, 'tock', 0.6));
  const arrow = (lt, a, x0, y0, x1, y1, d = 0.35) => R.arrowTo(x0, y0, x1, y1, eo(seg(lt, a, a + d)), C.ink, 7);
  const prog = (a, b) => a.length / b.length;           // typed fraction when a line grows from `a` to `b`

  // row texts used while a line is still growing
  const M17 = '      <button>', M17a = MODAL[17];
  const M24a = '            <button>', M24f = MODAL[24];
  const F19a = '          <button>', F20a = '            {f.q}';

  // ---------------- Intro ----------------
  scene(0, { man: (lt) => ({ arm: lt < 1.8 ? M.wave : M.point, finger: 0.4, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('popup'), b = w('dropdown'), c = w('menu'), d = w('hides'); [a, b, c].forEach((t) => cue(t, 'pop', 0.5)); cue(d, 'boing', 0.4);
    return (lt) => {
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 150, 250, 300, 330, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 640, 36, C.ink, C.white, s); };
      box(RC - 340, pop(lt, a), 'Popup', (x) => { ctx.save(); rr(x - 120, 290, 240, 250, 12); ctx.fillStyle = '#555555'; ctx.fill(); rr(x - 80, 350, 160, 120, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.restore(); R.btnL(x - 34, 440, 'OK', 0.7); });
      box(RC, pop(lt, b), 'Dropdown', (x) => { R.btnL(x - 55, 320, 'Menu', 0.9); [0, 1, 2].forEach((i) => { rr(x - 90, 370 + i * 54, 180, 48, 6); ctx.fillStyle = '#EEEEEE'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#999'; ctx.stroke(); }); });
      box(RC + 340, pop(lt, c), 'Menu', (x) => { [0, 1, 2].forEach((i) => { rr(x - 60, 350 + i * 52, 120, 24, 12); ctx.fillStyle = C.ink; ctx.fill(); }); });
      bigText('SHOW  &  HIDE', RC, 810, 120, C.yellow, -0.02, pop(lt, d));
    };
  });
  scene(1, { man: () => ({ arm: M.point, finger: 0.4, mouth: 'o', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('decide'), b = w('show'), c = w('learn'); cue(a, 'boing', 0.4); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('HOW DOES REACT DECIDE?', RC, 230, 44, C.ink, C.white, pop(lt, 0.2));
      K.qmark(RC, 470, 1.2, pop(lt, a));
      chip('SHOW IT?', RC - 280, 680, 46, C.leaf, C.white, pop(lt, b)); chip('OR HIDE IT?', RC + 280, 680, 46, C.red, C.white, pop(lt, b + 0.3));
      chip('TODAY, WE LEARN IT', RC, 820, 46, C.yellow, C.ink, pop(lt, c));
    };
  });
  scene(2, { man: pt }, (w, st, cue) => {
    const t = w('three'), m = w('modal'), f = w('faq'), tb = w('tabs'); cue(t, 'pop', 0.5); [m, f, tb].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('TODAY YOU BUILD 3 THINGS', RC, 220, 44, C.ink, C.yellow, pop(lt, t));
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 175, 320, 350, 400, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 790, 34, C.ink, C.white, s); };
      box(RC - 400, pop(lt, m), '1  Modal', (x) => { ctx.save(); rr(x - 140, 350, 280, 340, 12); ctx.fillStyle = '#555555'; ctx.fill(); rr(x - 95, 440, 190, 150, 12); ctx.fillStyle = C.white; ctx.fill(); ctx.restore(); R.btnL(x - 40, 550, 'Close', 0.75); });
      box(RC, pop(lt, f), '2  FAQ accordion', (x) => { [0, 1, 2].forEach((i) => { rr(x - 140, 370 + i * 100, 280, 70, 10); ctx.fillStyle = i === 0 ? C.sky : '#EEEEEE'; ctx.fill(); txt(i === 0 ? '- Question' : '+ Question', x, 405 + i * 100, 30, C.ink, { w: 800 }); }); });
      box(RC + 400, pop(lt, tb), '3  Tabs', (x) => { ['A', 'B', 'C'].forEach((l, i) => { rr(x - 140 + i * 95, 370, 90, 60, 10); ctx.fillStyle = i === 1 ? C.yellow : '#EEEEEE'; ctx.fill(); txt(l, x - 95 + i * 95, 400, 30, C.ink, { w: 800 }); }); rr(x - 140, 450, 280, 200, 10); ctx.fillStyle = '#F4F4F4'; ctx.fill(); });
    };
  });
  scene(3, { man: pt }, (w, st, cue) => {
    const a = w('idea'), c = w('conditional'), d = w('rendering'); cue(a, 'pop', 0.5); cue(c, 'slam', 0.5); cue(d, 'sparkle', 0.4);
    return (lt) => {
      chip('ALL THREE USE ONE IDEA', RC, 230, 44, C.ink, C.white, pop(lt, a));
      bigText('CONDITIONAL', RC, 420, 130, C.yellow, -0.03, pop(lt, c)); bigText('RENDERING', RC, 580, 130, C.yellow, -0.03, pop(lt, d));
      chip('show it only IF something is true', RC, 780, 44, C.shirt, C.white, pop(lt, d + 0.4));
    };
  });
  scene(4, { man: () => ({ arm: M.point, finger: 0.3, mouth: 'grin', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('experience'), b = w('episode'), c = w('ready'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('NO EXPERIENCE NEEDED', RC, 360, 52, C.ink, C.white, pop(lt, a));
      chip('watched Episode 3?', RC, 520, 46, C.shirt, C.white, pop(lt, b));
      chip("YOU'RE READY", RC - 30, 680, 50, C.leaf, C.white, pop(lt, c)); tick(RC + 210, 680, 1.1, pop(lt, c + 0.2));
    };
  });
  scene(5, {}, (w, st, cue) => {
    const a = w('same'), b = w('build'); typing(cue, 0.2, 1.1); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => {
      R.terminal(260, 200, 1400, 420, [{ s: '$ npm run dev', p: ty(lt, 0.2, 1.1) }, { s: 'VITE ready', p: lt > 1.3 ? 1 : 0, col: C.leaf }, { s: 'Local: localhost:5173', p: lt > 1.5 ? 1 : 0, col: '#4FD1E8' }], { fs: 44 });
      chip('SAME VITE PROJECT AS BEFORE', 960, 690, 44, C.ink, C.yellow, pop(lt, a));
      bigText("LET'S BUILD IT", 960, 830, 110, C.yellow, 0.02, pop(lt, b));
    };
  });

  // ---------------- Modal ----------------
  scene(6, { man: pt }, (w, st, cue) => {
    const m = w('modal'), o = w('opens'), c = w('click'); cue(m, 'pop', 0.5); cue(o, 'pop', 0.5);
    return (lt) => {
      chip('BUILD 1: A MODAL', RC, 205, 42, C.ink, C.white, pop(lt, 0.2));
      const k = eo(seg(lt, o, o + 0.5)) * (1 - eo(seg(lt, c + 1.2, c + 1.6)));
      R.browser(640, 270, 1060, 560, (cx, top, ww, hh) => R.modalPage(cx, top, ww, hh, { s: 1.45, open: k }), { a: pop(lt, 0.3) });
      chip('opens on a click', RC + 300, 880, 38, C.yellow, C.ink, pop(lt, c));
    };
  });
  scene(7, {}, (w, st, cue) => {
    const a = w('create'), im = w('import'), op = w('called'), fa = w('false'), se = w('setter'); typing(cue, a, se + 0.9);
    return (lt) => {
      view(MODAL, [T(0, ty(lt, im - 0.2, im + 0.9)), T(12, ty(lt, a + 0.3, a + 0.8)), T(13, ty(lt, op, se + 0.9), lt > se + 0.9), T(32, ty(lt, a + 0.3, a + 0.8)), T(34, ty(lt, a + 0.7, a + 1.2))], { tabs: ['Modal.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      br(() => {}, { a: pop(lt, a + 0.4) });
      chip('NEW FILE: Modal.jsx', BC, 255, 40, C.ink, C.white, pop(lt, a + 0.2));
      chip('open = false  (start closed)', BC, 480, 40, C.ink, C.yellow, pop(lt, fa));
      chip('setOpen = the setter', BC, 580, 38, C.pink, C.white, pop(lt, se));
    };
  });
  const MV = () => [0, 12, 13, 15, 16, [17, { s: M17a }], 18, 19, 30, 31, 32];
  scene(8, {}, (w, st, cue) => {
    const r = w('return'), d = w('div'), b = w('button'), s = w('says'); typing(cue, r - 0.2, s + 1.0);
    return (lt) => {
      const rows = [0, 12, 13, T(15, ty(lt, r - 0.2, r + 0.4)), T(16, ty(lt, d - 0.2, d + 0.3)), [17, { s: M17, p: ty(lt, b - 0.2, b + 0.4) }], T(18, ty(lt, s - 0.1, s + 0.8)), T(19, ty(lt, s + 0.6, s + 1.0)), T(30, ty(lt, d + 0.2, d + 0.5)), T(31, ty(lt, r + 0.3, r + 0.6)), 32];
      view(MODAL, rows, { tabs: ['Modal.jsx'], cursor: true });
      br((cx, top, ww, hh) => { if (lt > s) R.modalPage(cx, top, ww, hh, { s: 1.0, open: 0 }); });
      chip('a div, with a button', BC, 255, 40, C.ink, C.white, pop(lt, d));
    };
  });
  scene(9, {}, (w, st, cue) => {
    const c = w('click'), tr = w('true'); typing(cue, c - 0.2, tr + 0.6);
    return (lt) => {
      view(MODAL, [0, 12, 13, 15, 16, [17, { s: lt < c - 0.2 ? M17 : M17a, p: lt < c - 0.2 ? 1 : lerp(prog(M17, M17a), 1, ty(lt, c - 0.2, tr + 0.6)), hl: lt > tr + 0.6 }], 18, 19, 30, 31, 32], { tabs: ['Modal.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.modalPage(cx, top, ww, hh, { s: 1.0, open: 0 }));
      chip('onClick', BC, 255, 52, C.ink, C.yellow, pop(lt, c)); chip('setOpen(true)', BC, 380, 46, C.leaf, C.white, pop(lt, tr));
    };
  });
  scene(10, {}, (w, st, cue) => {
    const c = w('click'), no = w('nothing'), t = w('told'); const ts = [c + 0.15]; clickCues(cue, ts); cue(no, 'thud', 0.5);
    return (lt) => {
      view(MODAL, MV(), { tabs: ['Modal.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.modalPage(cx, top, ww, hh, { s: 1.0, open: 0, pressOpen: lt > ts[0] && lt < ts[0] + 0.3 }); pointer(lt, ts, [pos.open], [cx + 200, top + hh * 0.7]); });
      chip('nothing happens', BC, 800, 46, C.red, C.white, pop(lt, no)); chip('open = true, but nothing to show!', BC, 255, 36, C.ink, C.white, pop(lt, t));
    };
  });
  scene(11, {}, (w, st, cue) => {
    const t = w('trick'), cu = w('curly'), op = w('open'), am = w('ampersands'), po = w('popup'); typing(cue, cu - 0.2, po + 0.5); cue(t, 'pop', 0.5); cue(am, 'pop', 0.5);
    return (lt) => {
      view(MODAL, [0, 12, 13, 15, 16, 17, 18, 19, T(20, ty(lt, cu - 0.2, po + 0.3), lt > po + 0.3), T(29, ty(lt, po, po + 0.5)), 30, 31, 32], { tabs: ['Modal.jsx'], cursor: true });
      chip('THE TRICK', BC, 255, 44, C.ink, C.white, pop(lt, t));
      chip('{ open && popup }', BC, 400, 56, C.ink, C.yellow, pop(lt, cu));
      chip('open', BC - 220, 560, 44, C.shirt, C.white, pop(lt, op)); chip('&&', BC, 560, 52, C.pink, C.white, pop(lt, am)); chip('popup', BC + 200, 560, 44, C.leaf, C.white, pop(lt, po));
    };
  });
  scene(12, { man: pt }, (w, st, cue) => {
    const s = w('sentence'), tr = w('true'), fa = w('false'), no = w('nothing'); cue(tr, 'pop', 0.5); cue(fa, 'pop', 0.5);
    return (lt) => {
      chip('READ IT LIKE A SENTENCE', RC, 215, 42, C.ink, C.white, pop(lt, s));
      chip('open = true', RC - 270, 340, 46, C.leaf, C.white, pop(lt, tr)); chip('open = false', RC + 270, 340, 46, C.red, C.white, pop(lt, fa));
      R.browser(RC - 520, 410, 500, 360, (cx, top, ww, hh) => R.modalPage(cx, top, ww, hh, { s: 0.7, open: 1 }), { a: pop(lt, tr + 0.2) });
      R.browser(RC + 20, 410, 500, 360, (cx, top, ww, hh) => R.modalPage(cx, top, ww, hh, { s: 0.7, open: 0 }), { a: pop(lt, fa + 0.2) });
      chip('SHOW the popup', RC - 270, 840, 40, C.leaf, C.white, pop(lt, tr + 0.5)); chip('show NOTHING', RC + 270, 840, 40, C.red, C.white, pop(lt, no));
    };
  });
  scene(13, {}, (w, st, cue) => {
    const ov = w('overlay'), bx = w('box'), hd = w('heading'), sty = w('styles'), ob = w('objects'); typing(cue, ov, hd + 0.8); cue(sty, 'pop', 0.5);
    return (lt) => {
      if (lt < sty) view(MODAL, [18, 19, 20, T(21, ty(lt, ov - 0.2, ov + 0.6)), T(22, ty(lt, bx - 0.2, bx + 0.5)), T(23, ty(lt, hd - 0.2, hd + 0.8)), T(27, ty(lt, bx + 0.4, bx + 0.7)), T(28, ty(lt, ov + 0.5, ov + 0.8)), 29, 30], { tabs: ['Modal.jsx'], cursor: true });
      else view(MODAL, [2, 3, 4, 5, 6, 7, 8, 9, 10], { tabs: ['Modal.jsx'], cursor: false, a: pop(lt, sty) });
      if (lt < sty) {
        chip('overlay = dark layer', BC, 300, 40, C.navy, C.white, pop(lt, ov)); chip('box = white card', BC, 420, 40, C.ink, C.white, pop(lt, bx)); chip('h3 = heading', BC, 540, 40, C.shirt, C.white, pop(lt, hd));
      } else { chip('STYLES  =  2 small objects', BC, 255, 38, C.ink, C.yellow, pop(lt, sty)); chip('overlay', BC - 150, 800, 42, C.navy, C.white, pop(lt, ob)); chip('box', BC + 150, 800, 42, C.ink, C.white, pop(lt, ob + 0.2)); }
    };
  });
  scene(14, {}, (w, st, cue) => {
    const c = w('click'), ap = w('appears'); const ts = [c + 0.3]; clickCues(cue, ts); cue(ts[0] + 0.25, 'pop', 0.6);
    return (lt) => {
      const k = eo(seg(lt, ts[0] + 0.1, ts[0] + 0.5));
      view(MODAL, [15, 16, 17, 18, 19, T(20, 1, k > 0.5), 21, 22, 23, 27, 28, 29, 30], { tabs: ['Modal.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.modalPage(cx, top, ww, hh, { s: 1.0, open: k, noclose: true, pressOpen: lt > ts[0] && lt < ts[0] + 0.3 }); if (k < 0.1) pointer(lt, ts, [pos.open], [cx + 200, top + hh * 0.7]); });
      chip('THE POPUP APPEARS!', BC, 255, 44, C.leaf, C.white, pop(lt, ap));
    };
  });
  scene(15, {}, (w, st, cue) => {
    const nw = w('way'), cl = w('close'), c = w('click'), fa = w('false'); typing(cue, cl - 0.2, fa + 0.8); cue(nw, 'thud', 0.5);
    return (lt) => {
      const r24 = [24, { s: lt < c - 0.2 ? M24a : M24f, p: lt < c - 0.2 ? ty(lt, cl - 0.2, cl + 0.3) : lerp(prog(M24a, M24f), 1, ty(lt, c - 0.2, fa + 0.8)), hl: lt > fa + 0.8 }];
      view(MODAL, [20, 21, 22, 23, r24, T(25, ty(lt, cl + 0.2, cl + 0.6)), T(26, ty(lt, cl + 0.5, cl + 0.8)), 27, 28, 29], { tabs: ['Modal.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.modalPage(cx, top, ww, hh, { s: 1.0, open: 1, noclose: lt < cl }));
      chip('NO WAY OUT!', BC, 255, 46, C.red, C.white, pop(lt, nw)); chip('setOpen(false)', BC, 800, 44, C.ink, C.yellow, pop(lt, fa));
    };
  });
  scene(16, {}, (w, st, cue) => {
    const c = w('click'), gn = w('gone'), fa = w('false'), pat = w('pattern'); const ts = [c + 0.15]; clickCues(cue, ts); cue(gn, 'sparkle', 0.5);
    return (lt) => {
      const k = 1 - eo(seg(lt, ts[0] + 0.1, ts[0] + 0.45));
      view(MODAL, [20, 24, 25, 26, 29, 30], { tabs: ['Modal.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.modalPage(cx, top, ww, hh, { s: 1.0, open: k, pressClose: lt > ts[0] && lt < ts[0] + 0.3 }); pointer(lt, ts, [pos.close || [cx - 40, top + hh / 2 + 50]], [cx + 250, top + hh * 0.8]); });
      chip('open = false', BC, 255, 44, C.red, C.white, pop(lt, fa)); chip('SAME PATTERN AS ALWAYS', BC, 800, 40, C.ink, C.white, pop(lt, pat));
    };
  });

  // ---------------- FAQ accordion ----------------
  scene(17, { man: pt }, (w, st, cue) => {
    const q = w('question'), an = w('answer'), op = w('opens'); cue(q, 'pop', 0.5); cue(op, 'pop', 0.5);
    return (lt) => {
      chip('BUILD 2: FAQ ACCORDION', RC, 205, 42, C.ink, C.white, pop(lt, 0.2));
      R.browser(640, 270, 1060, 560, (cx, top, ww, hh) => R.faqPage(cx, top, ww, hh, { s: 1.5, mark: true, openIdx: lt > op ? 0 : -1 }), { a: pop(lt, 0.3) });
      chip('click a question, the answer opens', RC + 160, 880, 38, C.yellow, C.ink, pop(lt, op));
    };
  });
  scene(18, {}, (w, st, cue) => {
    const a = w('create'), ar = w('array'), ea = w('each'), an = w('answer'); typing(cue, a, an + 1.0);
    return (lt) => {
      view(FAQ, [T(0, ty(lt, a + 0.2, a + 0.7)), T(2, ty(lt, ar - 0.2, ar + 0.4)), T(3, ty(lt, ea - 0.4, ea + 0.2)), T(4, ty(lt, ea, ea + 0.6)), T(5, ty(lt, ea + 0.5, an + 0.3)), T(6, ty(lt, ar + 0.3, ar + 0.6)), T(8, ty(lt, a + 0.7, a + 1.0)), T(27, ty(lt, a + 0.9, a + 1.2)), T(29, ty(lt, a + 1.0, a + 1.5))], { tabs: ['Faq.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      br(() => {}, { a: pop(lt, a + 0.4) });
      chip('NEW FILE: Faq.jsx', BC, 255, 40, C.ink, C.white, pop(lt, a + 0.2));
      chip('q  =  question', BC, 480, 46, C.shirt, C.white, pop(lt, ea)); chip('a  =  answer', BC, 590, 46, C.pink, C.white, pop(lt, an));
    };
  });
  scene(19, {}, (w, st, cue) => {
    const on = w('only'), nu = w('number'), ix = w('index'), nl = w('null'); typing(cue, ix - 0.5, nl + 0.7); cue(on, 'pop', 0.5); cue(nl, 'pop', 0.5);
    return (lt) => {
      view(FAQ, [0, 8, T(9, ty(lt, ix - 0.5, nl + 0.7), lt > nl + 0.7), 27, 29], { tabs: ['Faq.jsx'], cursor: true });
      chip('ONLY ONE AT A TIME', BC, 255, 42, C.ink, C.white, pop(lt, on));
      ['What is React?', 'Is it free?', 'Do I need JSX?'].forEach((q, i) => { const y = 380 + i * 90; chip(String(i), BC - 260, y, 40, C.shirt, C.white, pop(lt, nu + i * 0.15)); chip(q, BC + 20, y, 34, C.ink, C.white, pop(lt, nu + i * 0.15)); });
      chip('openIndex = null', BC, 740, 46, C.ink, C.yellow, pop(lt, ix)); chip('nothing open', BC, 830, 34, C.red, C.white, pop(lt, nl));
    };
  });
  scene(20, { man: pt }, (w, st, cue) => {
    const nl = w('null'), no = w('nothing'), ye = w('yet'); cue(nl, 'pop', 0.5); cue(no, 'pop', 0.5);
    return (lt) => {
      chip('null  =  "no answer yet"', RC, 260, 50, C.ink, C.yellow, pop(lt, nl));
      R.browser(RC - 380, 340, 760, 420, (cx, top, ww, hh) => R.faqPage(cx, top, ww, hh, { s: 1.2, mark: true, openIdx: -1 }), { a: pop(lt, no) });
      chip('every question is closed', RC, 840, 40, C.leaf, C.white, pop(lt, ye));
    };
  });
  scene(21, {}, (w, st, cue) => {
    const r = w('return'), mp = w('map'), dv = w('div'), ky = w('key'), bt = w('button'); typing(cue, r - 0.2, bt + 1.0);
    return (lt) => {
      view(FAQ, [T(15, ty(lt, r - 0.2, r + 0.3)), T(16, ty(lt, r + 0.2, r + 0.5)), T(17, ty(lt, mp - 0.2, mp + 0.8)), T(18, ty(lt, dv - 0.1, ky + 0.7)), [19, { s: F19a, p: ty(lt, bt - 0.2, bt + 0.4) }], T(20, ty(lt, bt + 0.2, bt + 0.7), false, F20a), T(21, ty(lt, bt + 0.6, bt + 0.9)), T(23, ty(lt, dv, dv + 0.3)), T(24, ty(lt, mp + 0.6, mp + 0.9)), T(25, ty(lt, r + 0.3, r + 0.6)), 26], { tabs: ['Faq.jsx'], cursor: true });
      br((cx, top, ww, hh) => { if (lt > bt) R.faqPage(cx, top, ww, hh, { s: 1.0, mark: false, openIdx: -1 }); });
      chip('map = one row per question', BC, 255, 38, C.ink, C.white, pop(lt, mp)); chip('key = unique id', BC, 800, 38, C.pink, C.white, pop(lt, ky));
    };
  });
  scene(22, {}, (w, st, cue) => {
    const fn = w('function'), tg = w('toggle'), ca = w('calls'), al = w('already'), nl = w('null'), ot = w('otherwise'), nu = w('number'), bt = w('button'), oc = w('click'); typing(cue, fn - 0.2, nu + 0.6); typing(cue, bt, oc + 0.9);
    return (lt) => {
      view(FAQ, [9, T(11, ty(lt, fn - 0.2, tg + 0.4)), T(12, ty(lt, ca, nu + 0.6), lt > al && lt < bt), T(13, ty(lt, fn, fn + 0.3)), 17, 18,
        [19, { s: lt < bt ? F19a : FAQ[19], p: lt < bt ? 1 : lerp(prog(F19a, FAQ[19]), 1, ty(lt, bt, oc + 0.9)), hl: lt > oc + 0.9 }], T(20, 1, false, F20a), 21], { tabs: ['Faq.jsx'], cursor: true });
      chip('toggle(i)', BC, 255, 52, C.ink, C.yellow, pop(lt, tg));
      chip('already open?', BC - 170, 400, 40, C.shirt, C.white, pop(lt, al)); chip('set null', BC + 170, 400, 40, C.red, C.white, pop(lt, nl));
      chip('otherwise', BC - 170, 520, 40, C.shirt, C.white, pop(lt, ot)); chip('set its own number', BC + 130, 520, 40, C.leaf, C.white, pop(lt, nu));
      chip('onClick={() => toggle(i)}', BC, 700, 40, C.pink, C.white, pop(lt, oc));
    };
  });
  scene(23, { man: pt }, (w, st, cue) => {
    const tn = w('ternary'), qm = w('question'), co = w('colon'), cd = w('condition'), th = w('this'), el = w('else'), tt = w('that', 1); [tn, qm, co].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      bigText('TERNARY', RC, 250, 120, C.yellow, -0.03, pop(lt, tn));
      chip('condition', RC - 400, 450, 46, C.shirt, C.white, pop(lt, cd)); chip('?', RC - 200, 450, 56, C.ink, C.yellow, pop(lt, qm));
      chip('this', RC, 450, 46, C.leaf, C.white, pop(lt, th)); chip(':', RC + 170, 450, 56, C.ink, C.yellow, pop(lt, co)); chip('that', RC + 340, 450, 46, C.red, C.white, pop(lt, tt));
      txt('is it true?', RC - 400, 540, 30, C.ink, { w: 700, a: clamp(pop(lt, cd)) }); txt('then this', RC, 540, 30, C.ink, { w: 700, a: clamp(pop(lt, th)) }); txt('or else that', RC + 340, 540, 30, C.ink, { w: 700, a: clamp(pop(lt, el)) });
      chip('openIndex === i ? null : i', RC, 760, 46, C.ink, C.white, pop(lt, tt));
    };
  });
  scene(24, {}, (w, st, cue) => {
    const eq = w('equals'), am = w('ampersands'), pa = w('paragraph'), sh = w('shows'); typing(cue, eq - 0.3, pa + 0.9);
    return (lt) => {
      view(FAQ, [17, 18, 19, 20, 21, T(22, ty(lt, eq - 0.3, pa + 0.9), lt > pa + 0.9), 23, 24], { tabs: ['Faq.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.faqPage(cx, top, ww, hh, { s: 0.95, mark: false, openIdx: lt > sh ? 0 : -1 }), { y: 470, h: 390 });
      chip('openIndex === i  &&  answer', BC, 255, 40, C.ink, C.yellow, pop(lt, am)); chip('only the OPEN one shows', BC, 370, 38, C.leaf, C.white, pop(lt, sh));
    };
  });
  scene(25, { man: pt }, (w, st, cue) => {
    const th = w('three'), co = w('compare'), as = w('assign'); cue(th, 'slam', 0.4); cue(co, 'pop', 0.5); cue(as, 'thud', 0.5);
    return (lt) => {
      bigText('===', RC, 260, 160, C.yellow, 0, pop(lt, th));
      chip('a === b', RC - 280, 480, 56, C.leaf, C.white, pop(lt, co)); chip('COMPARES', RC - 280, 580, 40, C.ink, C.white, pop(lt, co + 0.2)); tick(RC - 80, 480, 1, pop(lt, co + 0.3));
      chip('a = b', RC + 280, 480, 56, C.red, C.white, pop(lt, as)); chip('ASSIGNS', RC + 280, 580, 40, C.ink, C.white, pop(lt, as + 0.2)); cross(RC + 440, 480, 1, pop(lt, as + 0.3));
      chip('use three equals in a condition', RC, 800, 40, C.yellow, C.ink, pop(lt, as + 0.6));
    };
  });
  const faqAt = (lt, ts, idx) => { let o = idx[0]; ts.forEach((t, i) => { if (lt > t + 0.15) o = idx[i + 1]; }); return o; };
  scene(26, {}, (w, st, cue) => {
    const c1 = w('click'), c2 = w('click', 1), cl = w('closes'); const ts = [c1 + 0.15, c2 + 0.15]; clickCues(cue, ts);
    return (lt) => {
      const o = faqAt(lt, ts, [-1, 0, 1]);
      view(FAQ, [11, 12, 13, 19, 22], { tabs: ['Faq.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.faqPage(cx, top, ww, hh, { s: 1.1, mark: false, openIdx: o, press: lt > ts[0] && lt < ts[0] + 0.25 ? 0 : lt > ts[1] && lt < ts[1] + 0.25 ? 1 : -1 }); pointer(lt, ts, [pos[0], pos[1]], [cx + 250, top + hh * 0.8]); });
      chip('only ONE open', BC, 800, 44, C.ink, C.yellow, pop(lt, cl));
    };
  });
  scene(27, {}, (w, st, cue) => {
    const c = w('click'), no = w('nothing'); const ts = [c + 0.1]; clickCues(cue, ts);
    return (lt) => {
      const o = lt > ts[0] + 0.15 ? -1 : 1;
      view(FAQ, [11, 12, 13, 19, 22], { tabs: ['Faq.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.faqPage(cx, top, ww, hh, { s: 1.1, mark: false, openIdx: o, press: lt > ts[0] && lt < ts[0] + 0.25 ? 1 : -1 }); pointer(lt, ts, [pos[1]], [cx + 250, top + hh * 0.8]); });
      chip('openIndex = null', BC, 800, 44, C.red, C.white, pop(lt, no));
    };
  });
  scene(28, {}, (w, st, cue) => {
    const pl = w('plus'), mi = w('minus'), tn = w('ternary'); typing(cue, pl - 0.3, mi + 0.9);
    return (lt) => {
      const r20 = [20, { s: lt < pl - 0.3 ? F20a : FAQ[20], p: lt < pl - 0.3 ? 1 : lerp(prog(F20a, FAQ[20]), 1, ty(lt, pl - 0.3, mi + 0.9)), hl: lt > mi + 0.9 }];
      view(FAQ, [18, 19, r20, 21, 22, 23], { tabs: ['Faq.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.faqPage(cx, top, ww, hh, { s: 1.1, mark: lt > pl - 0.3, openIdx: lt > mi ? 0 : -1 }), { y: 450, h: 410 });
      chip("'+'  when closed", BC - 190, 270, 38, C.ink, C.white, pop(lt, pl)); chip("'-'  when open", BC + 190, 270, 38, C.ink, C.yellow, pop(lt, mi));
      chip('ANOTHER TERNARY', BC, 360, 40, C.pink, C.white, pop(lt, tn));
    };
  });

  // ---------------- Tabs ----------------
  scene(29, { man: pt }, (w, st, cue) => {
    const hm = w('home'), ab = w('about'), ct = w('contact'), ch = w('changes'); [hm, ab, ct].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      chip('BUILD 3: TABS', RC, 205, 42, C.ink, C.white, pop(lt, 0.2));
      const tab = lt > ct ? 'contact' : lt > ab ? 'about' : 'home';
      R.browser(640, 270, 1060, 560, (cx, top, ww, hh) => R.tabsPage(cx, top, ww, hh, { s: 1.5, tab, bold: true }), { a: pop(lt, 0.3) });
      chip('the content changes', RC + 300, 880, 38, C.yellow, C.ink, pop(lt, ch));
    };
  });
  scene(30, {}, (w, st, cue) => {
    const a = w('create'), cl = w('called'), st2 = w('string'), hm = w('home'); typing(cue, a, hm + 0.8);
    return (lt) => {
      view(TABS, [T(0, ty(lt, a + 0.2, a + 0.6)), T(4, ty(lt, a + 0.3, a + 0.8)), T(5, ty(lt, cl - 0.4, hm + 0.8), lt > hm + 0.8), T(27, ty(lt, a + 0.5, a + 0.9)), T(29, ty(lt, a + 0.7, a + 1.2))], { tabs: ['Tabs.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      br(() => {}, { a: pop(lt, a + 0.4) });
      chip('NEW FILE: Tabs.jsx', BC, 255, 40, C.ink, C.white, pop(lt, a + 0.2));
      chip('ONE state: tab', BC, 450, 46, C.ink, C.yellow, pop(lt, cl)); chip("tab  =  'home'", BC, 570, 44, C.leaf, C.white, pop(lt, st2));
    };
  });
  scene(31, {}, (w, st, cue) => {
    const nm = w('names'), ar = w('array'), mp = w('map'), bt = w('button'), ca = w('calls'), ow = w('own'); typing(cue, nm - 0.2, ow + 1.0);
    return (lt) => {
      view(TABS, [T(2, ty(lt, nm - 0.2, ar + 0.6)), 12, T(13, ty(lt, mp - 0.2, mp + 0.5)), T(14, ty(lt, mp + 0.4, mp + 0.8)), T(16, ty(lt, ca - 0.2, ow + 0.4), lt > ow + 0.4), T(17, ty(lt, bt, bt + 0.3)), T(18, ty(lt, ow, ow + 0.5)), T(19, ty(lt, ow + 0.4, ow + 0.8)), T(20, ty(lt, mp + 0.6, mp + 0.9))].map((r, i) => (i === 1 ? [12, { p: ty(lt, mp - 0.2, mp + 0.5) }] : r)), { tabs: ['Tabs.jsx'], cursor: true });
      br((cx, top, ww, hh) => { if (lt > ow) R.tabsPage(cx, top, ww, hh, { s: 1.2, tab: '', bold: false }); });
      chip("TABS = ['home', 'about', 'contact']", BC, 255, 34, C.ink, C.white, pop(lt, ar)); chip('setTab(t)', BC, 800, 46, C.pink, C.white, pop(lt, ca));
    };
  });
  scene(32, {}, (w, st, cue) => {
    const ln = w('lines'), eq = w('equals'), am = w('ampersands'), ab = w('about'), ct = w('contact'); typing(cue, ln, ct + 0.9); cue(am, 'pop', 0.5);
    return (lt) => {
      view(TABS, [10, 11, 20, T(22, ty(lt, ln, am + 1.2), lt > am + 1.2), T(23, ty(lt, ab, ab + 0.7)), T(24, ty(lt, ct - 0.2, ct + 0.7)), 25, 26], { tabs: ['Tabs.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.tabsPage(cx, top, ww, hh, { s: 1.2, tab: 'home', bold: false }), { y: 470, h: 390 });
      chip("tab === 'home'  &&  paragraph", BC, 270, 36, C.ink, C.yellow, pop(lt, eq)); chip('same for about, contact', BC, 370, 34, C.ink, C.white, pop(lt, ab));
    };
  });
  scene(33, { man: pt }, (w, st, cue) => {
    const on = w('only'), tr = w('true'), sh = w('shows'); cue(on, 'pop', 0.5); cue(tr, 'pop', 0.5);
    return (lt) => {
      chip('tab  =  about', RC, 230, 50, C.ink, C.yellow, pop(lt, on));
      [['home', false], ['about', true], ['contact', false]].forEach(([n, ok], i) => { const y = 400 + i * 130; chip(`tab === '${n}'`, RC - 100, y, 44, ok ? C.leaf : '#8A8A8A', C.white, pop(lt, tr + 0.1 + i * 0.25)); (ok ? tick : cross)(RC + 220, y, 1, pop(lt, tr + 0.3 + i * 0.25)); });
      chip('ONE paragraph shows', RC, 820, 44, C.pink, C.white, pop(lt, sh));
    };
  });
  scene(34, {}, (w, st, cue) => {
    const c1 = w('click'), sw = w('swaps'), c2 = w('click', 1); const ts = [c1 + 0.15, c2 + 0.15]; clickCues(cue, ts);
    return (lt) => {
      const tab = lt > ts[1] + 0.15 ? 'contact' : lt > ts[0] + 0.15 ? 'about' : 'home';
      view(TABS, [10, 11, T(22, 1, tab === 'home'), T(23, 1, tab === 'about'), T(24, 1, tab === 'contact'), 25, 26], { tabs: ['Tabs.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.tabsPage(cx, top, ww, hh, { s: 1.3, tab, bold: false, press: lt > ts[0] && lt < ts[0] + 0.25 ? 1 : lt > ts[1] && lt < ts[1] + 0.25 ? 2 : -1 }); pointer(lt, ts, [pos[1], pos[2]], [cx + 250, top + hh * 0.8]); });
      chip('content swaps', BC, 800, 44, C.leaf, C.white, pop(lt, sw));
    };
  });
  scene(35, {}, (w, st, cue) => {
    const ac = w('active'), hp = w('helper'), rt = w('returns'), mt = w('matches'), tn = w('ternary'); typing(cue, hp, mt + 0.9);
    return (lt) => {
      view(TABS, [5, T(6, ty(lt, hp, rt + 0.5)), T(7, ty(lt, rt, mt + 0.9), lt > mt + 0.9), T(8, ty(lt, hp, hp + 0.4)), 14, T(15, ty(lt, mt + 0.4, mt + 1.0)), 16], { tabs: ['Tabs.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.tabsPage(cx, top, ww, hh, { s: 1.0, tab: 'about', bold: lt > mt + 1.0 }), { y: 600, h: 260 });
      chip('bold(t)', BC, 255, 48, C.ink, C.yellow, pop(lt, hp)); chip("tab === t  ?  'bold'  :  'normal'", BC, 360, 36, C.pink, C.white, pop(lt, tn)); chip('active tab = bold', BC, 480, 38, C.ink, C.white, pop(lt, ac));
    };
  });
  scene(36, {}, (w, st, cue) => {
    const bo = w('bold'), kn = w('know'); const ts = [bo + 0.1, kn + 0.1]; clickCues(cue, ts);
    return (lt) => {
      const tab = lt > ts[1] + 0.15 ? 'contact' : lt > ts[0] + 0.15 ? 'about' : 'home';
      view(TABS, [6, 7, 8, 15], { tabs: ['Tabs.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const pos = R.tabsPage(cx, top, ww, hh, { s: 1.4, tab, bold: true, press: lt > ts[0] && lt < ts[0] + 0.25 ? 1 : lt > ts[1] && lt < ts[1] + 0.25 ? 2 : -1 }); pointer(lt, ts, [pos[1], pos[2]], [cx + 250, top + hh * 0.8]); });
      chip('you always know where you are', BC, 800, 38, C.leaf, C.white, pop(lt, kn));
    };
  });
  scene(37, { man: pt }, (w, st, cue) => {
    const wh = w('whole'), sa = w('state'), co = w('conditions'); cue(wh, 'slam', 0.4); cue(sa, 'pop', 0.5); cue(co, 'pop', 0.5);
    return (lt) => {
      bigText('THE WHOLE IDEA', RC, 250, 110, C.yellow, -0.02, pop(lt, wh));
      chip('1  piece of STATE', RC - 20, 450, 52, C.ink, C.white, pop(lt, sa)); chip('+  a few CONDITIONS', RC - 20, 590, 52, C.shirt, C.white, pop(lt, co));
      ['Modal', 'FAQ', 'Tabs'].forEach((s, i) => chip(s, RC - 300 + i * 300, 780, 40, [C.pink, C.leaf, C.cyan][i], i === 2 ? C.navy : C.white, pop(lt, co + 0.4 + i * 0.2)));
    };
  });

  // ---------------- Common mistakes ----------------
  scene(38, { man: man({ arm: M.point, finger: 0.4, brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('four'); cue(a, 'slam', 0.5);
    return (lt) => { K.warning(RC, 400, pop(lt, a) * 1.2); bigText('4 MISTAKES', RC, 680, 150, C.red, -0.03, pop(lt, a + 0.2)); chip('beginners make these', RC, 840, 40, C.ink, C.white, pop(lt, a + 0.5)); };
  });
  const pageNum = (cx, top, ww, hh, text, sub) => { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - ww / 2, top, ww, hh); txt('Cart', cx - ww / 2 + 34 + 40, top + 50, 36, '#111', { w: 700 }); if (text != null) txt(text, cx - ww / 2 + 34 + 12, top + 130, 60, '#111', { w: 700 }); txt(sub, cx, top + hh * 0.82, 28, '#888', { w: 800 }); };
  scene(39, {}, (w, st, cue) => {
    const nu = w('number'), sh = w('shows'), sc = w('screen'), cm = w('compare'), gr = w('greater'); cue(sh, 'thud', 0.5); cue(cm, 'pop', 0.5);
    return (lt) => {
      card('1  && with a number', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '{count && <p>Items</p>}', hl: 1, red: true }], { x: 60, y: 290, w: 840, h: 220, tabs: ['wrong'], fs: 42, cursor: false, a: pop(lt, nu) });
      br((cx, top, ww, hh) => pageNum(cx, top, ww, hh, '0', 'count is 0: a zero shows up'), { x: 60, y: 545, w: 840, h: 330, a: pop(lt, sh - 0.3) });
      cross(850, 385, 1.2, pop(lt, sc));
      ed([{ s: '{count > 0 && <p>Items</p>}', hl: 1 }], { x: 940, y: 290, w: 920, h: 220, tabs: ['right'], fs: 42, cursor: false, a: pop(lt, cm - 0.2) });
      br((cx, top, ww, hh) => pageNum(cx, top, ww, hh, null, 'count is 0: nothing shows'), { x: 960, y: 545, w: 840, h: 330, a: pop(lt, gr) });
      tick(1790, 385, 1.2, pop(lt, gr + 0.3));
    };
  });
  scene(40, {}, (w, st, cue) => {
    const wr = w('writing'), er = w('error'), us = w('use'), tn = w('ternary'); cue(wr, 'thud', 0.5); cue(us, 'pop', 0.5);
    return (lt) => {
      card('2  no  if  inside { }', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '{if (open) <p>Hi</p>}', hl: 1, red: true }], { x: 160, y: 285, w: 1600, h: 170, tabs: ['wrong'], fs: 42, cursor: false, a: pop(lt, wr) }); cross(1710, 370, 1.1, pop(lt, er));
      R.terminal(160, 480, 1600, 150, [{ s: 'SyntaxError: Unexpected token', col: '#F2766B', p: 1 }], { title: 'Console', fs: 38, a: pop(lt, er) });
      ed([{ s: '{open && <p>Hi</p>}', hl: 1 }, { s: '{open ? <p>Hi</p> : <p>Bye</p>}', hl: 1 }], { x: 160, y: 660, w: 1600, h: 220, tabs: ['right'], fs: 38, cursor: false, a: pop(lt, us) }); tick(1710, 770, 1.1, pop(lt, tn));
    };
  });
  scene(41, {}, (w, st, cue) => {
    const on = w('one'), as = w('assigns'), cm = w('compare'); cue(on, 'thud', 0.5); cue(as, 'pop', 0.5);
    return (lt) => {
      card('3  =  is not  ===', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: "{tab = 'home' && <p>Hi</p>}", hl: 1, red: true }], { x: 160, y: 285, w: 1600, h: 170, tabs: ['wrong'], fs: 42, cursor: false, a: pop(lt, on) }); cross(1710, 370, 1.1, pop(lt, as));
      ed([{ s: "{tab === 'home' && <p>Hi</p>}", hl: 1 }], { x: 160, y: 480, w: 1600, h: 170, tabs: ['right'], fs: 42, cursor: false, a: pop(lt, as + 0.6) }); tick(1710, 565, 1.1, pop(lt, cm + 0.2));
      chip('ONE = assigns a value', 560, 780, 42, C.red, C.white, pop(lt, as)); chip('THREE === compares', 1360, 780, 42, C.leaf, C.white, pop(lt, cm));
    };
  });
  scene(42, {}, (w, st, cue) => {
    const fo = w('forgetting'), wa = w('warns'), un = w('unique'); cue(fo, 'thud', 0.5); cue(wa, 'thud', 0.5); cue(un, 'pop', 0.5);
    return (lt) => {
      card('4  key on every item', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '{faqs.map((f) => (' }, { s: '  <div>', hl: 1, red: true }], { x: 60, y: 290, w: 840, h: 230, tabs: ['wrong'], fs: 38, cursor: false, a: pop(lt, fo) }); cross(850, 395, 1.2, pop(lt, wa));
      R.terminal(60, 550, 840, 320, [{ s: 'Warning: Each child in a list', col: '#F2C744', p: 1 }, { s: 'should have a unique "key" prop.', col: '#F2C744', p: 1 }], { title: 'Console', fs: 34, a: pop(lt, wa - 0.2) });
      ed([{ s: '{faqs.map((f) => (' }, { s: '  <div key={f.q}>', hl: 1 }], { x: 960, y: 290, w: 840, h: 230, tabs: ['right'], fs: 38, cursor: false, a: pop(lt, un - 0.3) });
      tick(1760, 395, 1.2, pop(lt, un + 0.3)); chip('no warning', 1380, 700, 44, C.leaf, C.white, pop(lt, un + 0.5));
    };
  });

  // ---------------- Recap ----------------
  scene(43, { man: pt }, (w, st, cue) => {
    const a = w('recap'), c = w('conditional'), cd = w('condition'); cue(c, 'pop', 0.5); cue(cd, 'pop', 0.5);
    return (lt) => { bigText('RECAP', RC, 230, 120, C.yellow, -0.03, pop(lt, a)); card('conditional rendering', RC, 410, 1, pop(lt, c)); card('show it only if TRUE', RC, 570, 2, pop(lt, cd), C.cyan); };
  });
  scene(44, { man: pt }, (w, st, cue) => {
    const am = w('ampersands'), tn = w('ternary'); cue(am, 'pop', 0.5); cue(tn, 'pop', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1); card('conditional rendering', RC, 410, 1, 1); card('show it only if TRUE', RC, 570, 2, 1, C.cyan);
      card('&&  =  show or hide', RC, 730, 3, pop(lt, am), C.shirt); card('ternary  =  pick one of two', RC, 880, 4, pop(lt, tn), C.pink);
    };
  });
  scene(45, { man: pt }, (w, st, cue) => {
    const sa = w('state'), c = w('click'), rd = w('redraws'); cue(sa, 'pop', 0.5); cue(c, 'pop', 0.5); cue(rd, 'sparkle', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1);
      chip('condition lives in STATE', RC, 400, 46, C.ink, C.white, pop(lt, sa)); arrow(lt, c - 0.3, RC, 450, RC, 520, 0.3);
      chip('a CLICK changes it', RC, 570, 46, C.shirt, C.white, pop(lt, c)); arrow(lt, rd - 0.4, RC, 620, RC, 690, 0.3);
      chip('React REDRAWS', RC, 740, 50, C.leaf, C.white, pop(lt, rd));
    };
  });
  scene(46, { man: pt }, (w, st, cue) => {
    const nx = w('next'), nb = w('navbar'), li = w('links'), hb = w('hamburger'), ac = w('active'); [li, hb, ac].forEach((t) => cue(t, 'pop', 0.5)); cue(nb, 'slam', 0.4);
    return (lt) => {
      chip('NEXT EPISODE', RC, 200, 40, C.ink, C.white, pop(lt, nx)); bigText('RESPONSIVE NAVBAR', RC, 330, 100, C.yellow, -0.03, pop(lt, nb));
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 175, 430, 350, 330, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 810, 34, C.ink, C.white, s); };
      box(RC - 400, pop(lt, li), 'Links', (x) => { ['Home', 'About', 'Blog'].forEach((t, i) => txt(t, x, 500 + i * 80, 40, C.shirt, { w: 800 })); });
      box(RC, pop(lt, hb), 'Hamburger menu', (x) => { [0, 1, 2].forEach((i) => { rr(x - 70, 510 + i * 70, 140, 26, 13); ctx.fillStyle = C.ink; ctx.fill(); }); });
      box(RC + 400, pop(lt, ac), 'Active link', (x) => { ['Home', 'About', 'Blog'].forEach((t, i) => { if (i === 1) { rr(x - 90, 470 + i * 80, 180, 56, 12); ctx.fillStyle = C.yellow; ctx.fill(); } txt(t, x, 500 + i * 80, 40, C.ink, { w: 800 }); }); });
    };
  });
  scene(47, { man: (lt) => ({ arm: lt > 1.6 ? M.wave : M.point, finger: 0.4, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'pop', 0.6);
    return (lt) => {
      ctx.save(); const s = pop(lt, a); ctx.translate(RC, 430); ctx.scale(s, s); rr(-280, -80, 560, 160, 80); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      txt('SUBSCRIBE', RC, 434, 74, C.white, { sc: pop(lt, a) });
      chip('@codingtrickes', RC, 640, 50, C.ink, C.yellow, pop(lt, a + 0.4));
      chip('React + DSA, explained simply', RC, 770, 38, C.white, C.ink, pop(lt, a + 0.8));
    };
  });
}

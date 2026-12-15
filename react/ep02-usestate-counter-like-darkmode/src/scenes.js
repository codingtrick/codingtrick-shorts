// React in 5 Minutes · Episode 2: useState. A counter, a like button and a dark mode switch. One scene per narration line.
import { bigText, rr, circle, line } from './core/lib.js';
import * as R from './core/rk.js';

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

  // ---- the code shown (identical to react/ep02-usestate-counter-like-darkmode/code/) ----
  const CNT = ["import { useState } from 'react';", '', 'function Counter() {', '  const [count, setCount] = useState(0);', '', '  return (', '    <div>', '      <h2>{count}</h2>',
    '      <button onClick={() => setCount(count + 1)}>', '        +1', '      </button>', '      <button onClick={() => setCount(0)}>', '        Reset', '      </button>', '    </div>', '  );', '}', '', 'export default Counter;'];
  const LIKE = ["import { useState } from 'react';", '', 'function LikeButton() {', '  const [liked, setLiked] = useState(false);', '', '  return (', '    <button', '      onClick={() => setLiked(!liked)}',
    "      style={{ color: liked ? 'red' : 'gray' }}", '    >', "      {liked ? '♥ Liked' : '♡ Like'}", '    </button>', '  );', '}', '', 'export default LikeButton;'];
  const APP = ["import { useState } from 'react';", "import Counter from './Counter';", "import LikeButton from './LikeButton';", "import './App.css';", '', 'function App() {', '  const [dark, setDark] = useState(false);', '',
    '  return (', "    <div className={dark ? 'app dark' : 'app'}>", '      <button onClick={() => setDark(!dark)}>', "        {dark ? 'Light mode' : 'Dark mode'}", '      </button>', '      <Counter />', '      <LikeButton />', '    </div>', '  );', '}', '', 'export default App;'];
  const CSS = ['.app {', '  min-height: 100vh;', '  padding: 24px;', '}', '', '.dark {', '  background: #222;', '  color: white;', '}'];
  // the "first idea" that does NOT work (shown only in The problem section)
  const NAIVE = ['function Counter() {', '  let count = 0;', '', '  return (', '    <div>', '      <h2>{count}</h2>', '      <button onClick={() => count++}>', '        +1', '      </button>', '    </div>', '  );', '}'];

  const ed = (lines, o = {}) => R.editor(o.x ?? EX, o.y ?? EY, o.w ?? EW, o.h ?? EH, lines, { fs: 34, ...o });
  const br = (fn, o = {}) => R.browser(o.x ?? BX, o.y ?? BY, o.w ?? BW, o.h ?? BH, fn, o);
  /** rows of a real file: [index, { p (typed), hl, red, s (text override) }] or plain index; line numbers follow the file */
  const view = (src, rows, o = {}) => ed(rows.map((r) => { const [i, x] = Array.isArray(r) ? r : [r, {}]; const p = x.p ?? 1;
    return { s: x.s ?? src[i], n: i + 1, p, h: x.h ?? clamp(p * 6), hl: x.hl, red: x.red, cur: x.cur }; }), o);
  const T = (i, p, hl) => [i, { p, hl }];
  /** mouse pointer that glides to each click target, with a ripple on each click */
  const pointer = (lt, ts, ps, start) => {
    let p = start; for (let i = 0; i < ts.length; i++) { const m = eio(seg(lt, ts[i] - 0.55, ts[i] - 0.05)); if (m <= 0) break; p = [lerp(p[0], ps[i][0], m), lerp(p[1], ps[i][1], m)]; }
    let k = -1; ts.forEach((t, i) => { if (lt >= t) k = i; });
    R.mouse(p[0] + 6, p[1] + 6, k >= 0 ? seg(lt, ts[k], ts[k] + 0.35) : 1);
  };
  const nClicks = (lt, ts) => ts.filter((t) => lt > t + 0.04).length;
  const clickCues = (cue, ts) => ts.forEach((t) => cue(t, 'tock', 0.6));

  // ---------------- Intro ----------------
  scene(0, { man: (lt) => ({ arm: lt < 1.8 ? M.wave : M.point, finger: 0.4, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('tap'), b = w('red'), c = w('instantly'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.7); cue(c, 'sparkle', 0.5);
    return (lt) => {
      const s = pop(lt, Math.max(0, a - 0.3)); if (s <= 0) return;
      ctx.save(); ctx.translate(RC, 520); ctx.scale(s, s); ctx.translate(-RC, -520);
      rr(RC - 270, 190, 540, 650, 30); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
      circle(RC - 210, 250, 30, C.pink); txt('codingtrick', RC - 165, 252, 30, C.ink, { align: 'left', w: 800 });
      rr(RC - 240, 300, 480, 380, 16); ctx.fillStyle = C.sky; ctx.fill(); circle(RC + 140, 380, 45, C.yellow);
      ctx.beginPath(); ctx.moveTo(RC - 240, 680); ctx.lineTo(RC - 90, 470); ctx.lineTo(RC + 20, 600); ctx.lineTo(RC + 110, 510); ctx.lineTo(RC + 240, 680); ctx.closePath(); ctx.fillStyle = C.leaf; ctx.fill();
      const on = lt > b; const hs = on ? 0.9 * (1 + 0.35 * Math.sin(Math.PI * seg(lt, b, b + 0.3))) : 0.9;
      R.heart(RC - 200, 740, hs, on ? C.red : null, on ? C.red : C.ink, 7);
      txt(on ? '25 likes' : '24 likes', RC - 140, 745, 34, C.ink, { align: 'left', w: 800 });
      ctx.restore();
      if (!on && lt > a) R.mouse(RC - 190, 745, seg(lt, b - 0.35, b));
      chip('INSTANTLY', RC + 120, 880, 44, C.red, C.white, pop(lt, c));
    };
  });
  scene(1, { man: (lt) => ({ arm: M.point, finger: 0.4, mouth: 'o', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('remember'), b = w('memory'), c = w('state'); cue(a, 'boing', 0.4); cue(b, 'pop', 0.5); cue(c, 'slam', 0.4);
    return (lt) => {
      K.qmark(RC, 300, 0.9, pop(lt, Math.min(a, 0.3)));
      chip('HOW DOES IT REMEMBER?', RC, 450, 44, C.ink, C.white, pop(lt, Math.min(a, 0.3) + 0.3));
      chip('MEMORY', RC, 590, 44, C.cyan, C.navy, pop(lt, b));
      bigText('= STATE', RC, 750, 140, C.yellow, -0.02, pop(lt, c));
    };
  });
  scene(2, { man: pt }, (w, st, cue) => {
    const t = w('three'), c = w('counter'), d = w('like'), e = w('dark'); cue(t, 'pop', 0.5); [c, d, e].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('TODAY YOU BUILD 3 THINGS', RC, 220, 44, C.ink, C.yellow, pop(lt, t));
      const it = (i, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(RC - 420 + i * 290 - 125, 330, 250, 380, 24); ctx.fillStyle = i === 2 ? '#222222' : C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(RC - 420 + i * 290); ctx.restore(); chip(lab, RC - 420 + i * 290, 780, 34, C.ink, C.white, s); };
      it(0, pop(lt, c), '1  Counter', (x) => R.counterUI(x, 520, { n: 3, s: 1.1, reset: 0 }));
      it(1, pop(lt, d), '2  Like', (x) => { R.heart(x, 470, 1.3, C.red, C.ink, 6); R.likeButton(x, 610, { liked: 1, s: 1.05 }); });
      it(2, pop(lt, e), '3  Dark mode', (x) => { R.toggle(x, 470, 1, 1); txt('Light mode', x, 610, 34, C.white, { w: 700 }); });
    };
  });
  scene(3, { man: (lt) => ({ arm: M.point, finger: 0.3, mouth: 'grin', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('experience'), b = w('episode'), c = w('ready'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('NO EXPERIENCE NEEDED', RC, 360, 52, C.ink, C.white, pop(lt, a));
      chip('watched Episode 1?', RC, 520, 46, C.shirt, C.white, pop(lt, b));
      chip("YOU'RE READY", RC - 30, 680, 50, C.leaf, C.white, pop(lt, c)); tick(RC + 210, 680, 1.1, pop(lt, c + 0.2));
    };
  });
  scene(4, {}, (w, st, cue) => {
    const a = w('same'), b = w('build'); typing(cue, 0.2, 1.1); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => {
      R.terminal(260, 200, 1400, 420, [{ s: '$ npm run dev', p: ty(lt, 0.2, 1.1) }, { s: 'VITE ready', p: lt > 1.3 ? 1 : 0, col: C.leaf }, { s: 'Local: localhost:5173', p: lt > 1.5 ? 1 : 0, col: '#4FD1E8' }], { fs: 44 });
      chip('SAME VITE PROJECT AS EPISODE 1', 960, 690, 44, C.ink, C.yellow, pop(lt, a));
      bigText("LET'S BUILD IT", 960, 830, 110, C.yellow, 0.02, pop(lt, b));
    };
  });

  // ---------------- The problem ----------------
  scene(5, { man: pt }, (w, st, cue) => {
    const a = w('counter'), b = w('number'), c = w('button'), d = w('adds'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      chip('GOAL: A COUNTER', RC, 205, 42, C.ink, C.white, pop(lt, a));
      R.browser(640, 270, 1060, 560, (cx, top, ww, hh) => R.counterUI(cx, top + hh / 2, { n: lt > d + 0.4 ? 1 : 0, s: 2, plus: pop(lt, c), numA: clamp(pop(lt, b)), reset: 0 }), { a: pop(lt, a) });
      chip('+1 on every click', RC + 300, 880, 36, C.yellow, C.ink, pop(lt, d));
    };
  });
  const naive = (o = {}) => ed(NAIVE.map((s, i) => ({ s, p: o.p?.[i] ?? 1, h: clamp((o.p?.[i] ?? 1) * 6), hl: o.hl?.includes(i), red: o.red })), { tabs: ['Counter.jsx'], cursor: !!o.cur });
  scene(6, {}, (w, st, cue) => {
    const a = w('normal'), b = w('let'), c = w('click'); typing(cue, b - 0.1, b + 1.1); typing(cue, c - 0.2, c + 1.2);
    return (lt) => {
      naive({ p: { 1: ty(lt, b - 0.1, b + 1.1), 6: ty(lt, c - 0.2, c + 1.0), 7: ty(lt, c + 1.0, c + 1.1), 8: ty(lt, c + 1.1, c + 1.25) }, hl: lt > c + 1.3 ? [1, 6] : lt > b + 1.1 ? [1] : [], cur: true });
      chip('a normal variable', BC, 300, 42, C.ink, C.white, pop(lt, a));
      ed([{ s: 'let count = 0;' }], { x: BX + 80, y: 380, w: BW - 160, h: 150, tabs: ['idea'], fs: 46, cursor: false, a: pop(lt, b + 0.4) });
      ed([{ s: 'count++' }], { x: BX + 80, y: 580, w: BW - 160, h: 150, tabs: ['on click'], fs: 46, cursor: false, a: pop(lt, c + 0.4) });
    };
  });
  scene(7, {}, (w, st, cue) => {
    const a = w('click'), b = w('nothing'), c = w('stays'); const ts = [a, a + 0.45, a + 0.9, b + 0.4]; clickCues(cue, ts); cue(b, 'thud', 0.5);
    return (lt) => {
      naive({ hl: [6] });
      br((cx, top, ww, hh) => { const p = R.counterUI(cx, top + hh * 0.45, { n: 0, s: 2.2, reset: 0 }); pointer(lt, ts, ts.map(() => p.plus), [cx + 250, top + hh * 0.85]); });
      chip('NOTHING HAPPENS', BC, 790, 44, C.red, C.white, pop(lt, b)); cross(BC + 250, 330, 1.2, pop(lt, c));
    };
  });
  scene(8, { man: man({ look: 1, brow: 0.4, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('know'), b = w('variable'), c = w('redraws'); cue(a, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      const v = lt > b ? Math.min(3, 1 + Math.floor((lt - b) / 0.5)) : 0;
      ctx.save(); rr(RC - 470, 330, 340, 260, 26); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      txt('let count', RC - 300, 390, 38, '#4EC9B0', { mono: 1, w: 700 }); txt(String(v), RC - 300, 500, 110, C.yellow, {});
      chip('variable', RC - 300, 640, 34, C.ink, C.white, 1);
      R.arrowTo(RC - 110, 460, RC + 90, 460, eo(seg(lt, a, a + 0.4)), C.ink, 8); cross(RC - 10, 460, 1, pop(lt, a + 0.3));
      R.browser(RC + 110, 330, 370, 300, (cx, top, ww, hh) => txt('0', cx, top + hh / 2, 110, '#111', { w: 800 }));
      chip('screen', RC + 295, 680, 34, C.ink, C.white, 1);
      chip("React doesn't know", RC, 230, 42, C.red, C.white, pop(lt, a));
      chip('NO REDRAW', RC, 820, 50, C.ink, C.yellow, pop(lt, c));
    };
  });
  scene(9, {}, (w, st, cue) => {
    const a = w('runs'), b = w('top'), c = w('back'); cue(a, 'zip', 0.4); cue(c, 'thud', 0.5);
    return (lt) => {
      const k = lt < a ? -1 : Math.min(1, Math.floor(seg(lt, a, c) * 2));
      naive({ hl: k < 0 ? [] : [k], red: lt > c });
      chip('Counter() runs again', BC, 330, 44, C.ink, C.white, pop(lt, a));
      R.arrowTo(BC, 390, BC, 480, eo(seg(lt, b, b + 0.4)), C.ink, 8); chip('from the top', BC + 220, 435, 30, C.yellow, C.ink, pop(lt, b));
      ed([{ s: 'let count = 0;', hl: 1, red: true }], { x: BX + 80, y: 520, w: BW - 160, h: 150, tabs: ['again'], fs: 46, cursor: false, a: pop(lt, c - 0.3) });
      chip('BACK TO ZERO', BC, 760, 50, C.red, C.white, pop(lt, c));
    };
  });

  // ---------------- use State: Counter ----------------
  scene(10, { man: pt }, (w, st, cue) => {
    const a = w('use'), b = w('memory'); cue(a, 'slam', 0.4); cue(b, 'sparkle', 0.5);
    return (lt) => {
      bigText('useState', RC, 320, 170, C.yellow, -0.03, pop(lt, Math.min(a, 0.4)));
      const s = pop(lt, b); if (s > 0) { ctx.save(); ctx.translate(RC, 590); ctx.scale(s, s); rr(-230, -90, 460, 180, 26); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
        txt('count: 3', RC, 592, 64, C.yellow, { mono: 1, w: 700, sc: s }); }
      chip("a component's MEMORY", RC, 790, 44, C.ink, C.white, pop(lt, b + 0.2));
    };
  });
  scene(11, {}, (w, st, cue) => {
    const a = w('create'), b = w('counter'), c = w('import'), d = w('top'); typing(cue, b, b + 0.6); typing(cue, c - 0.2, c + 1.6);
    return (lt) => {
      view(CNT, [T(0, ty(lt, c - 0.2, c + 1.6), lt > c + 1.6), T(1, lt > c ? 1 : 0), T(2, ty(lt, b, b + 0.5)), T(16, ty(lt, b + 0.5, b + 0.6))], { tabs: ['Counter.jsx'], a: pop(lt, a - 0.2) });
      chip('NEW FILE: Counter.jsx', BC, 320, 44, C.ink, C.white, pop(lt, b));
      ed([{ s: 'import { useState }' }, { s: "  from 'react';" }], { x: BX + 60, y: 420, w: BW - 120, h: 220, tabs: ['import'], fs: 44, cursor: false, a: pop(lt, c + 0.3) });
      chip('at the very top', BC, 730, 40, C.yellow, C.ink, pop(lt, d));
    };
  });
  scene(12, {}, (w, st, cue) => {
    const a = w('call'), b = w('starting'), c = w('zero'); typing(cue, a - 0.2, c + 0.2); cue(c + 0.3, 'pop', 0.5);
    return (lt) => {
      view(CNT, [0, 1, 2, T(3, ty(lt, a - 0.2, c + 0.2), lt > c), 16], { tabs: ['Counter.jsx'], cursor: true });
      bigText('useState(0)', BC, 380, 100, C.yellow, -0.02, pop(lt, a));
      chip('starting value', BC, 560, 42, C.ink, C.white, pop(lt, b)); chip('0', BC, 680, 60, C.shirt, C.white, pop(lt, c));
    };
  });
  scene(13, {}, (w, st, cue) => {
    const a = w('two'), b = w('count'), c = w('set'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.6); cue(c, 'pop', 0.6);
    return (lt) => {
      view(CNT, [0, 1, 2, T(3, 1, true), 16], { tabs: ['Counter.jsx'], cursor: false });
      bigText('2 THINGS', BC, 280, 90, C.yellow, -0.02, pop(lt, a));
      chip('count', BC - 190, 440, 52, C.shirt, C.white, pop(lt, b)); chip('the value: 0', BC - 190, 560, 32, C.ink, C.white, pop(lt, b + 0.3));
      chip('setCount', BC + 170, 440, 52, C.pink, C.white, pop(lt, c)); chip('changes it', BC + 170, 560, 32, C.ink, C.white, pop(lt, c + 0.3));
    };
  });
  scene(14, {}, (w, st, cue) => {
    const a = w('square'), b = w('opening'), c = w('items'); cue(a, 'pop', 0.5); cue(b, 'boing', 0.4); cue(c, 'pop', 0.5);
    return (lt) => {
      view(CNT, [0, 1, 2, T(3, 1, true), 16], { tabs: ['Counter.jsx'], cursor: false });
      chip('[ count, setCount ]', BC, 290, 50, C.ink, C.yellow, pop(lt, a));
      const op = eo(seg(lt, b, b + 0.5)), rise = eob(seg(lt, b + 0.2, b + 0.8));
      if (rise > 0) { chip('count', BC - 130, 640 - 170 * rise, 42, C.shirt, C.white, clamp(rise)); chip('setCount', BC + 130, 640 - 200 * rise, 42, C.pink, C.white, clamp(rise)); }
      ctx.save(); rr(BC - 230, 620, 460, 220, 18); ctx.fillStyle = '#C8955A'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
      ctx.translate(BC - 240, 620); ctx.rotate(-1.9 * op); rr(0, -40, 480, 40, 10); ctx.fillStyle = '#B07D45'; ctx.fill(); ctx.stroke(); ctx.restore();
      txt('useState(0)', BC, 760, 40, C.ink, { mono: 1, w: 700 });
    };
  });
  const W2 = (o = {}) => [5, 6, T(7, o.h2 ?? 1, o.hl === 7), T(8, o.b1 ?? 1, o.hl === 8), T(9, o.b1b ?? o.b1 ?? 1), T(10, o.b1c ?? o.b1 ?? 1),
    T(11, o.b2 ?? 1, o.hl === 11), T(12, o.b2b ?? o.b2 ?? 1), T(13, o.b2c ?? o.b2 ?? 1), 14, 15, 16];
  scene(15, {}, (w, st, cue) => {
    const a = w('show'), b = w('heading'), c = w('curly'); typing(cue, a - 0.2, a + 0.4); typing(cue, b - 0.2, c + 0.3); cue(c + 0.4, 'pop', 0.6);
    return (lt) => {
      const r = ty(lt, a - 0.2, a + 0.4);
      view(CNT, [2, T(3, 1), 4, T(5, r), T(6, r), T(7, ty(lt, b - 0.2, c + 0.3), lt > c + 0.3), T(14, r), T(15, r), 16], { tabs: ['Counter.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.counterUI(cx, top + hh * 0.55, { n: 0, s: 2.4, plus: 0, numA: pop(lt, c + 0.4) }));
      chip('{count}', BC, 300, 50, C.ink, C.yellow, pop(lt, c));
    };
  });
  scene(16, {}, (w, st, cue) => {
    const a = w('button'), b = w('click'), c = w('set'), d = w('plus'); typing(cue, a - 0.1, d + 0.4); cue(d + 0.5, 'pop', 0.6);
    return (lt) => {
      view(CNT, W2({ b1: ty(lt, a - 0.1, d + 0.2), b1b: ty(lt, d + 0.2, d + 0.3), b1c: ty(lt, d + 0.3, d + 0.4), b2: 0, hl: lt > b ? 8 : -1 }), { tabs: ['Counter.jsx'], cursor: true });
      br((cx, top, ww, hh) => R.counterUI(cx, top + hh / 2, { n: 0, s: 1.9, plus: pop(lt, d + 0.5) }), { h: 420 });
      ed([{ s: '() => setCount(count + 1)' }], { x: BX, y: 650, w: BW, h: 160, tabs: ['onClick'], fs: 40, cursor: false, a: pop(lt, c) });
    };
  });
  scene(17, {}, (w, st, cue) => {
    const ts = [w('one'), w('two'), w('three')], d = w('works'); clickCues(cue, ts); ts.forEach((t) => cue(t + 0.05, 'pop', 0.4)); cue(d, 'sparkle', 0.5);
    return (lt) => {
      view(CNT, W2({ b2: 0, hl: 8 }), { tabs: ['Counter.jsx'], cursor: false });
      br((cx, top, ww, hh) => { const p = R.counterUI(cx, top + hh * 0.45, { n: nClicks(lt, ts), s: 2.4, reset: 0 }); pointer(lt, ts, ts.map(() => p.plus), [cx + 260, top + hh * 0.9]); });
      chip('IT WORKS!', BC - 30, 800, 46, C.leaf, C.white, pop(lt, d)); tick(BC + 150, 800, 1, pop(lt, d + 0.2));
    };
  });
  scene(18, {}, (w, st, cue) => {
    const a = w('set'), b = w('runs'), c = w('new'), d = w('updates'); [a, b].forEach((t) => cue(t, 'pop', 0.5)); cue(d, 'sparkle', 0.5);
    return (lt) => {
      view(CNT, W2({ b2: 0, hl: lt > b ? 7 : 8 }), { tabs: ['Counter.jsx'], cursor: false });
      chip('setCount(count + 1)', BC, 240, 42, C.pink, C.white, pop(lt, a));
      R.arrowTo(BC, 285, BC, 345, eo(seg(lt, b - 0.3, b)), C.ink, 7);
      chip('Counter() runs again', BC, 390, 42, C.ink, C.white, pop(lt, b));
      chip('count = 4', BC, 490, 38, C.yellow, C.ink, pop(lt, c));
      R.arrowTo(BC, 525, BC, 580, eo(seg(lt, c, c + 0.3)), C.ink, 7);
      br((cx, top, ww, hh) => R.counterUI(cx, top + hh / 2, { n: lt > d ? 4 : 3, s: 1.05, reset: 0 }), { x: BX + 105, y: 590, w: BW - 210, h: 290 });
    };
  });
  scene(19, {}, (w, st, cue) => {
    const a = w('reset'), c = w('zero'), d = w('jumps'); typing(cue, a - 0.2, c + 0.2); cue(c + 0.3, 'pop', 0.5); const ts = [d - 0.2]; clickCues(cue, ts);
    return (lt) => {
      view(CNT, W2({ b2: ty(lt, a - 0.2, c), b2b: ty(lt, c, c + 0.1), b2c: ty(lt, c + 0.1, c + 0.2), hl: lt > c + 0.2 ? 11 : -1 }), { tabs: ['Counter.jsx'], cursor: true });
      br((cx, top, ww, hh) => { const p = R.counterUI(cx, top + hh * 0.45, { n: lt > ts[0] + 0.04 ? 0 : 4, s: 2.2, reset: pop(lt, c + 0.3) }); if (lt > c) pointer(lt, ts, [p.reset], [cx + 260, top + hh * 0.9]); });
      chip('BACK TO 0', BC, 800, 44, C.leaf, C.white, pop(lt, d + 0.2));
    };
  });

  // ---------------- Like button ----------------
  scene(20, { man: pt }, (w, st, cue) => {
    const a = w('like'), b = w('number'), c = w('true'), d = w('false'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      R.likeButton(RC, 260, { s: 2 * pop(lt, a) });
      ctx.save(); ctx.globalAlpha = lt > b + 0.4 ? 0.35 : 1; txt('3', RC - 300, 520, 150, C.ink, { a: clamp(pop(lt, b)) }); chip('NUMBER', RC - 300, 680, 40, C.ink, C.white, pop(lt, b)); ctx.restore();
      cross(RC - 180, 440, 1, pop(lt, b + 0.5));
      chip('true', RC + 120, 470, 50, C.leaf, C.white, pop(lt, c)); chip('false', RC + 330, 470, 50, C.red, C.white, pop(lt, d));
      R.likeButton(RC + 120, 600, { liked: 1, s: 1.3 * pop(lt, c + 0.2) }); R.likeButton(RC + 330, 600, { liked: 0, s: 1.3 * pop(lt, d + 0.2) });
    };
  });
  const LW = (o = {}) => [0, 1, 2, T(3, o.c ?? 1, o.hl === 3), 4, T(5, o.r ?? 1), T(6, o.r ?? 1), T(7, o.o ?? 1, o.hl === 7), T(8, o.st ?? 1, o.hl === 8), T(9, o.r ?? 1), T(10, o.t ?? 1, o.hl === 10), T(11, o.r ?? 1), T(12, o.r ?? 1), 13];
  scene(21, {}, (w, st, cue) => {
    const a = w('create'), b = w('call'), c = w('false'), d = w('liked'), e = w('set'); typing(cue, a, a + 1.4); typing(cue, b, e + 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      view(LIKE, [T(0, ty(lt, a, a + 1.2)), T(1, lt > a ? 1 : 0), T(2, ty(lt, a + 1.2, a + 1.4)), T(3, ty(lt, b, e + 0.6), lt > e + 0.6), T(13, lt > a + 1.4 ? 1 : 0)], { tabs: ['LikeButton.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      chip('NEW FILE: LikeButton.jsx', BC, 300, 40, C.ink, C.white, pop(lt, a));
      chip('useState(false)', BC, 450, 50, C.ink, C.yellow, pop(lt, c));
      chip('liked', BC - 170, 600, 46, C.shirt, C.white, pop(lt, d)); chip('setLiked', BC + 150, 600, 46, C.pink, C.white, pop(lt, e));
    };
  });
  scene(22, {}, (w, st, cue) => {
    const a = w('click'), c = w('not'); typing(cue, a - 0.3, c + 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      const r = ty(lt, a - 0.3, a); view(LIKE, LW({ r, o: ty(lt, a, c + 0.6), st: 0, t: 0, hl: lt > c + 0.6 ? 7 : -1 }), { tabs: ['LikeButton.jsx'], cursor: true });
      chip('onClick', BC, 320, 44, C.ink, C.white, pop(lt, a));
      bigText('!liked', BC, 500, 130, C.yellow, -0.02, pop(lt, c)); chip('= NOT liked', BC, 680, 44, C.ink, C.white, pop(lt, c + 0.3));
    };
  });
  scene(23, {}, (w, st, cue) => {
    const a = w('exclamation'), t1 = w('true'), t2 = w('false', 1); cue(a, 'pop', 0.5); cue(t1, 'zip', 0.4); cue(t2, 'zip', 0.4);
    return (lt) => {
      view(LIKE, LW({ st: 0, t: 0, hl: 7 }), { tabs: ['LikeButton.jsx'], cursor: false });
      bigText('!', BC, 300, 160, C.yellow, 0, pop(lt, a));
      const flip = (y, from, to, t0, c1, c2) => { chip(from, BC - 230, y, 46, c1, C.white, pop(lt, t0)); R.arrowTo(BC - 110, y, BC + 90, y, eo(seg(lt, t0 + 0.3, t0 + 0.7)), C.ink, 8); chip(to, BC + 220, y, 46, c2, C.white, pop(lt, t0 + 0.7)); };
      flip(500, 'true', 'false', t1, C.leaf, C.red); flip(680, 'false', 'true', t2, C.red, C.leaf);
    };
  });
  scene(24, {}, (w, st, cue) => {
    const a = w('ternary'), b = w('full'), d = w('empty'); typing(cue, a - 0.3, a + 1.6); cue(b, 'pop', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      view(LIKE, LW({ st: 0, t: ty(lt, a - 0.3, a + 1.6), hl: lt > a + 1.6 ? 10 : -1 }), { tabs: ['LikeButton.jsx'], cursor: true });
      chip('condition ? yes : no', BC, 260, 38, C.ink, C.yellow, pop(lt, a));
      br((cx, top, ww, hh) => {
        R.likeButton(cx - 190, top + hh * 0.45, { liked: 1, col: '#111111', s: 1.9 * pop(lt, b) }); txt('liked = true', cx - 190, top + hh * 0.7, 30, '#666', { w: 700, a: clamp(pop(lt, b)) });
        R.likeButton(cx + 190, top + hh * 0.45, { liked: 0, col: '#111111', s: 1.9 * pop(lt, d) }); txt('liked = false', cx + 190, top + hh * 0.7, 30, '#666', { w: 700, a: clamp(pop(lt, d)) });
      }, { y: 330, h: 540 });
    };
  });
  scene(25, {}, (w, st, cue) => {
    const a = w('color'), b = w('red'), c = w('gray'); typing(cue, a - 0.3, a + 1.4); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      view(LIKE, LW({ st: ty(lt, a - 0.3, a + 1.4), hl: lt > a + 1.4 ? 8 : -1 }), { tabs: ['LikeButton.jsx'], cursor: true });
      br((cx, top, ww, hh) => {
        R.likeButton(cx - 190, top + hh * 0.45, { liked: 1, col: lt > b ? null : '#111111', s: 1.9 }); txt('liked = true', cx - 190, top + hh * 0.7, 30, '#666', { w: 700 });
        R.likeButton(cx + 190, top + hh * 0.45, { liked: 0, col: lt > c ? null : '#111111', s: 1.9 }); txt('liked = false', cx + 190, top + hh * 0.7, 30, '#666', { w: 700 });
      }, { y: 330, h: 540 });
      chip('RED', BC - 190, 260, 40, C.red, C.white, pop(lt, b)); chip('GRAY', BC + 190, 260, 40, '#808080', C.white, pop(lt, c));
    };
  });
  const appEd0 = (o) => view(APP, [1, T(2, o.imp ?? 1, o.hl === 2), 4, 5, 8, [9, { s: '    <div>' }], 13, T(14, o.tag ?? 1, o.hl === 14), 15, 16, 17], { tabs: ['App.jsx', 'LikeButton.jsx'], cursor: !!o.cur });
  scene(26, {}, (w, st, cue) => {
    const a = w('import'), b = w('click'), c = w('again'); typing(cue, a - 0.2, a + 0.9); const ts = [b, c]; clickCues(cue, ts); cue(b + 0.1, 'pop', 0.6);
    return (lt) => {
      appEd0({ imp: ty(lt, a - 0.2, a + 0.5), tag: ty(lt, a + 0.5, a + 0.9), hl: lt > a + 0.9 ? 14 : -1, cur: lt < a + 1 });
      br((cx, top, ww, hh) => { const liked = nClicks(lt, ts) % 2; const p = R.appPage(cx, top, ww, hh, { mode: 0, n: 0, liked, s: 1.6 }); pointer(lt, ts, [p.like, p.like], [cx + 260, top + hh * 0.95]); });
    };
  });
  scene(27, { man: man({ arm: M.point, finger: 0.4, brow: 0.5 }) }, (w, st, cue) => {
    const a = w('never'), b = w('change'), c = w('redraws'); cue(a, 'thud', 0.4); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.5);
    return (lt) => {
      ed([{ s: "button.style.color = 'red';", strike: seg(lt, a + 0.4, a + 0.9) }], { x: RC - 450, y: 190, w: 900, h: 150, tabs: ['by hand'], fs: 42, cursor: false, a: pop(lt, a) });
      cross(RC + 410, 270, 1.1, pop(lt, a + 0.8));
      chip('liked = true', RC - 270, 560, 46, C.leaf, C.white, pop(lt, b)); chip('STATE', RC - 270, 450, 36, C.ink, C.yellow, pop(lt, b));
      R.arrowTo(RC - 80, 560, RC + 120, 560, eo(seg(lt, c - 0.3, c + 0.1)), C.ink, 8); chip('React', RC + 20, 500, 30, C.cyan, C.navy, pop(lt, c - 0.2));
      R.likeButton(RC + 300, 560, { liked: 1, s: 2 * pop(lt, c) }); chip('UI', RC + 300, 450, 36, C.ink, C.yellow, pop(lt, c));
      chip('change the state, React redraws', RC, 780, 40, C.ink, C.white, pop(lt, c + 0.4));
    };
  });

  // ---------------- Dark mode switch ----------------
  scene(28, { man: pt }, (w, st, cue) => {
    const a = w('big'), b = w('switch'), c = w('whole'); cue(a, 'slam', 0.4); cue(b, 'pop', 0.6); cue(c, 'pop', 0.5);
    return (lt) => {
      bigText('DARK MODE', RC, 290, 150, C.yellow, -0.03, pop(lt, a));
      R.toggle(RC, 520, 1.6, seg(lt, b + 0.2, b + 0.6), pop(lt, b));
      chip('for the WHOLE page', RC, 740, 46, C.ink, C.white, pop(lt, c));
    };
  });
  scene(29, {}, (w, st, cue) => {
    const a = w('state'), b = w('lives'), c = w('dark'), d = w('set'), e = w('false'); typing(cue, a, a + 1.2); typing(cue, c - 0.2, e + 0.3); cue(b, 'pop', 0.5);
    return (lt) => {
      view(APP, [T(0, ty(lt, a, a + 1.2)), 1, 2, 4, 5, T(6, ty(lt, c - 0.2, e + 0.3), lt > e + 0.3), T(7, lt > c - 0.2 ? 1 : 0), 8, [9, { s: '    <div>' }], 13, 14, 15, 16, 17], { tabs: ['App.jsx'], cursor: true });
      chip('state lives in App', BC, 290, 44, C.ink, C.white, pop(lt, b)); chip('whole app', BC, 390, 34, C.yellow, C.ink, pop(lt, b + 0.4));
      chip('dark', BC - 170, 540, 46, C.shirt, C.white, pop(lt, c)); chip('setDark', BC + 150, 540, 46, C.pink, C.white, pop(lt, d));
      chip('starts: false', BC, 680, 42, C.red, C.white, pop(lt, e));
    };
  });
  const appWin = (o = {}) => [5, T(6, 1, o.hl === 6), 7, 8, [9, { s: o.div ?? APP[9], p: o.p9 ?? 1, hl: o.hl === 9 }], T(10, o.b ?? 1, o.hl === 10), T(11, o.b2 ?? o.b ?? 1, o.hl === 11), T(12, o.b3 ?? o.b ?? 1), 13, 14, 15, 16, 17];
  scene(30, {}, (w, st, cue) => {
    const a = w('class'), b = w('true'), c = w('otherwise'); typing(cue, a - 0.3, a + 1.6); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      const typed = lt > a - 0.3;
      view(APP, appWin({ b: 0, div: typed ? APP[9] : '    <div>', p9: typed ? lerp(9 / APP[9].length, 1, ty(lt, a - 0.3, a + 1.6)) : 1, hl: lt > a + 1.6 ? 9 : -1 }), { tabs: ['App.jsx'], cursor: true });
      chip('className', BC, 290, 50, C.ink, C.yellow, pop(lt, a));
      chip('dark = true', BC - 190, 470, 40, C.leaf, C.white, pop(lt, b)); R.arrowTo(BC - 40, 470, BC + 50, 470, eo(seg(lt, b + 0.2, b + 0.5)), C.ink, 7); chip("'app dark'", BC + 190, 470, 40, '#222222', C.white, pop(lt, b + 0.5));
      chip('dark = false', BC - 190, 620, 40, C.red, C.white, pop(lt, c)); R.arrowTo(BC - 30, 620, BC + 70, 620, eo(seg(lt, c + 0.2, c + 0.5)), C.ink, 7); chip("'app'", BC + 190, 620, 40, C.white, C.ink, pop(lt, c + 0.5));
    };
  });
  scene(31, {}, (w, st, cue) => {
    const a = w('css'), b = w('background'), c = w('white'); typing(cue, a - 0.3, a + 0.8); typing(cue, a + 0.8, c + 0.4); cue(b, 'pop', 0.5);
    const per = (c + 0.4 - (a + 0.8)) / 4;
    return (lt) => {
      ed(CSS.map((s, i) => ({ s, p: i < 5 ? ty(lt, a - 0.3 + i * 0.15, a - 0.15 + i * 0.15) : ty(lt, a + 0.8 + (i - 5) * per, a + 0.8 + (i - 4) * per) })), { tabs: ['App.jsx', 'App.css'], active: 1, lang: 'css', fs: 40 });
      br((cx, top, ww, hh) => {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - ww / 2, top, ww / 2, hh); txt('.app', cx - ww / 4, top + hh * 0.4, 50, '#111', { mono: 1, w: 700 }); txt('Text', cx - ww / 4, top + hh * 0.6, 50, '#111', { w: 700 });
        const d = eo(seg(lt, b, b + 0.4)); ctx.fillStyle = R.mix('#FFFFFF', '#222222', d); ctx.fillRect(cx, top, ww / 2, hh);
        const tw = lt > c ? '#FFFFFF' : '#111111'; txt('.dark', cx + ww / 4, top + hh * 0.4, 50, tw, { mono: 1, w: 700 }); txt('Text', cx + ww / 4, top + hh * 0.6, 50, tw, { w: 700 });
      }, { y: 175, h: 560 });
      chip("App.jsx: import './App.css';", BC, 820, 32, C.ink, C.white, pop(lt, a + 0.5));
    };
  });
  scene(32, {}, (w, st, cue) => {
    const a = w('flips'), b = w('like'), c = w('set'), d = w('not'); typing(cue, c - 0.3, d + 0.6); cue(d, 'pop', 0.5);
    return (lt) => {
      view(APP, appWin({ b: ty(lt, c - 0.3, d + 0.5), b2: 0, b3: ty(lt, d + 0.5, d + 0.6), hl: lt > d + 0.5 ? 10 : -1 }), { tabs: ['App.jsx', 'App.css'], cursor: true });
      chip('a button that flips it', BC, 300, 42, C.ink, C.white, pop(lt, a));
      chip('same trick as the like button', BC, 420, 34, C.pink, C.white, pop(lt, b));
      bigText('!dark', BC, 600, 130, C.yellow, -0.02, pop(lt, d));
    };
  });
  scene(33, {}, (w, st, cue) => {
    const a = w('label'), b = w('dark'), c = w('light'); typing(cue, a - 0.3, a + 1.0); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      view(APP, appWin({ b2: ty(lt, a - 0.3, a + 1.0), hl: lt > a + 1 ? 11 : -1 }), { tabs: ['App.jsx', 'App.css'], cursor: true });
      br((cx, top, ww, hh) => {
        ctx.fillStyle = '#222222'; ctx.fillRect(cx, top, ww / 2, hh);
        R.htmlButton(cx - ww / 4, top + hh * 0.42, { label: 'Dark mode', s: 1.4 * pop(lt, b) }); txt('dark = false', cx - ww / 4, top + hh * 0.65, 28, '#666', { w: 700, a: clamp(pop(lt, b)) });
        R.htmlButton(cx + ww / 4, top + hh * 0.42, { label: 'Light mode', s: 1.4 * pop(lt, c) }); txt('dark = true', cx + ww / 4, top + hh * 0.65, 28, '#BBB', { w: 700, a: clamp(pop(lt, c)) });
      }, { y: 330, h: 500 });
    };
  });
  const BIG = { x: 300, y: 175, w: 1320, h: 650 };
  scene(34, {}, (w, st, cue) => {
    const ts = [w('click') - 0.1, w('again') - 0.1]; clickCues(cue, ts); cue(w('dark'), 'zip', 0.5); cue(w('light'), 'zip', 0.5);
    return (lt) => {
      br((cx, top, ww, hh) => { const dk = Math.min(seg(lt, ts[0] + 0.05, ts[0] + 0.3), 1 - seg(lt, ts[1] + 0.05, ts[1] + 0.3)); const p = R.appPage(cx, top, ww, hh, { dark: dk, n: 0, liked: 0, s: 1.4 }); pointer(lt, ts, [p.mode, p.mode], [cx + 400, top + hh * 0.6]); }, BIG);
      chip(lt > ts[1] + 0.1 ? 'LIGHT AGAIN' : 'THE WHOLE PAGE GOES DARK', 960, 880, 40, C.ink, C.yellow, pop(lt, ts[0]));
    };
  });
  scene(35, {}, (w, st, cue) => {
    const a = w('counter'), b = w('like'), c = w('each'); const ts = [a, a + 0.45, b + 0.2]; clickCues(cue, ts); cue(c, 'sparkle', 0.5);
    return (lt) => {
      br((cx, top, ww, hh) => { const k = nClicks(lt, ts); const p = R.appPage(cx, top, ww, hh, { dark: 1, n: Math.min(k, 2), liked: k > 2 ? 1 : 0, s: 1.4 }); pointer(lt, ts, [p.plus, p.plus, p.like], [cx + 400, top + hh * 0.3]); }, BIG);
      chip('each component keeps its own state', 960, 880, 40, C.leaf, C.white, pop(lt, c));
    };
  });

  // ---------------- Common mistakes ----------------
  scene(36, { man: man({ arm: M.point, finger: 0.4, brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('four'); cue(a, 'slam', 0.5);
    return (lt) => { K.warning(RC, 400, pop(lt, a) * 1.2); bigText('4 MISTAKES', RC, 680, 150, C.red, -0.03, pop(lt, a + 0.2)); chip('beginners make these', RC, 840, 40, C.ink, C.white, pop(lt, a + 0.5)); };
  });
  scene(37, {}, (w, st, cue) => {
    const a = w('count'), b = w('update'), d = w('set'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5); cue(d, 'pop', 0.5);
    return (lt) => {
      card('1  Never change state directly', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: 'count = 5;', hl: 1, red: true }], { x: 110, y: 300, w: 800, h: 170, tabs: ['wrong'], fs: 56, cursor: false, a: pop(lt, Math.min(a, 0.8)) });
      br((cx, top, ww, hh) => { txt('0', cx, top + hh * 0.42, 110, '#111', { w: 800 }); txt('screen stays 0', cx, top + hh * 0.8, 32, '#888', { w: 700 }); }, { x: 110, y: 510, w: 800, h: 360, a: pop(lt, b) });
      cross(860, 385, 1.2, pop(lt, b + 0.3));
      ed([{ s: 'setCount(5);', hl: 1 }], { x: 1010, y: 300, w: 800, h: 170, tabs: ['right'], fs: 56, cursor: false, a: pop(lt, d) });
      br((cx, top, ww, hh) => { txt('5', cx, top + hh * 0.42, 110, '#111', { w: 800 }); txt('React redraws', cx, top + hh * 0.8, 32, C.leaf, { w: 800 }); }, { x: 1010, y: 510, w: 800, h: 360, a: pop(lt, d + 0.3) });
      tick(1760, 385, 1.2, pop(lt, d + 0.5));
    };
  });
  scene(38, {}, (w, st, cue) => {
    const a = w('top'), b = w('never'), c = w('loop'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      card('2  useState at the top', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: 'function Counter() {' }, { s: '  const [count, setCount] = useState(0);', hl: 1 }, { s: '  return <h2>{count}</h2>;' }, { s: '}' }], { x: 260, y: 290, w: 1400, h: 290, tabs: ['right'], fs: 38, cursor: false, a: pop(lt, a) });
      tick(1600, 360, 1.2, pop(lt, a + 0.3));
      ed([{ s: 'function Counter() {' }, { s: '  if (open) {', hl: 1, red: true }, { s: '    const [count, setCount] = useState(0);', hl: 1, red: true }, { s: '  }' }], { x: 260, y: 605, w: 1400, h: 290, tabs: ['wrong'], fs: 38, cursor: false, a: pop(lt, b) });
      cross(1600, 675, 1.2, pop(lt, b + 0.3)); chip('or inside a loop', 1440, 830, 34, C.red, C.white, pop(lt, c));
    };
  });
  scene(39, {}, (w, st, cue) => {
    const a = w('function'), b = w('without'), c = w('runs'), d = w('too'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5); cue(d, 'thud', 0.6);
    return (lt) => {
      card('3  Give onClick a function', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '<button onClick={() => setCount(count + 1)}>', hl: 1 }], { x: 160, y: 290, w: 1600, h: 160, tabs: ['right'], fs: 40, cursor: false, a: pop(lt, Math.min(a, 0.6)) }); tick(1710, 370, 1.1, pop(lt, a + 0.3));
      ed([{ s: '<button onClick={setCount(count + 1)}>', hl: 1, red: true, squig: seg(lt, c, c + 0.4), sq: [17, 37] }], { x: 160, y: 480, w: 1600, h: 160, tabs: ['wrong'], fs: 40, cursor: false, a: pop(lt, b) }); cross(1710, 560, 1.1, pop(lt, b + 0.3));
      R.terminal(160, 670, 1600, 200, [{ s: 'Error: Too many re-renders. React limits the', col: '#FF6B6B', p: 1 }, { s: 'number of renders to prevent an infinite loop.', col: '#FF6B6B', p: 1 }], { title: 'Console', fs: 34, a: pop(lt, d) });
    };
  });
  scene(40, {}, (w, st, cue) => {
    const a = w('next'), b = w('log'), c = w('old'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'thud', 0.5);
    return (lt) => {
      card('4  New value on the next render', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: 'function handleClick() {' }, { s: '  setCount(count + 1);' }, { s: '  console.log(count);', hl: lt > b ? 1 : 0 }, { s: '}' }], { x: 110, y: 290, w: 860, h: 330, tabs: ['example'], fs: 40, cursor: false });
      R.terminal(110, 650, 860, 220, [{ s: '0', col: '#F2C744', p: lt > b + 0.4 ? 1 : 0 }], { title: 'Console', fs: 56, a: pop(lt, b) });
      chip('still the OLD value', 540, 790, 36, C.red, C.white, pop(lt, c));
      br((cx, top, ww, hh) => { txt('1', cx, top + hh * 0.45, 140, '#111', { w: 800 }); txt('screen: next render', cx, top + hh * 0.8, 32, C.leaf, { w: 800 }); }, { x: 1030, y: 300, w: 790, h: 570, a: pop(lt, a) });
    };
  });

  // ---------------- Recap ----------------
  scene(41, { man: pt }, (w, st, cue) => {
    const a = w('recap'), b = w('memory'); cue(b, 'pop', 0.5);
    return (lt) => { bigText('RECAP', RC, 230, 120, C.yellow, -0.03, pop(lt, a)); card('useState = a memory', RC, 410, 1, pop(lt, b)); };
  });
  scene(42, { man: pt }, (w, st, cue) => {
    const a = w('value'), c = w('redraws'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1); card('useState = a memory', RC, 410, 1, 1);
      card('[value, setValue]', RC, 570, 2, pop(lt, a), C.cyan); card('set it, React redraws', RC, 730, 3, pop(lt, c), C.leaf);
    };
  });
  scene(43, { man: pt }, (w, st, cue) => {
    const a = w('number'), b = w('true'), c = w('like'), d = w('dark'); [a, b, c, d].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1);
      chip('number', RC - 300, 380, 40, C.shirt, C.white, pop(lt, a)); if (lt > a) R.counterUI(RC - 300, 600, { n: 3, s: 1.3 * pop(lt, a), reset: 1 });
      chip('true / false', RC + 210, 380, 40, C.leaf, C.white, pop(lt, b));
      R.likeButton(RC + 210, 540, { liked: 1, s: 1.6 * pop(lt, c) }); R.toggle(RC + 210, 700, 1, 1, clamp(pop(lt, d)));
    };
  });
  scene(44, { man: pt }, (w, st, cue) => {
    const a = w('next'), b = w('forms'), c = w('input'), d = w('login'), e = w('validation'); cue(b, 'slam', 0.4); [c, d].forEach((t) => cue(t, 'pop', 0.5)); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('NEXT EPISODE', RC, 200, 40, C.ink, C.white, pop(lt, a)); bigText('FORMS', RC, 320, 130, C.yellow, -0.03, pop(lt, Math.min(b, a + 0.5)));
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 220, 420, 440, 330, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 800, 34, C.ink, C.white, s); };
      const input = (x, y, t, wd = 340) => { rr(x - wd / 2, y - 30, wd, 60, 8); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#888'; ctx.stroke(); txt(t, x - wd / 2 + 16, y + 2, 30, '#333', { align: 'left', w: 500 }); };
      box(RC - 250, pop(lt, c), 'Live preview', (x) => { input(x, 500, 'Asha'); txt('Hello, Asha!', x, 640, 44, C.shirt, {}); });
      box(RC + 250, pop(lt, d), 'Login form', (x) => { input(x, 480, 'asha@mail.com'); input(x, 560, '•••'); R.htmlButton(x, 640, { style: 1, label: 'Log in', s: 0.8 }); txt('Password too short', x, 712, 26, C.red, { w: 700, a: clamp(pop(lt, e)) }); });
    };
  });
  scene(45, { man: (lt) => ({ arm: lt > 1.6 ? M.wave : M.point, finger: 0.4, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'pop', 0.6);
    return (lt) => {
      ctx.save(); const s = pop(lt, a); ctx.translate(RC, 430); ctx.scale(s, s); rr(-280, -80, 560, 160, 80); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      txt('SUBSCRIBE', RC, 434, 74, C.white, { sc: pop(lt, a) });
      chip('@codingtrickes', RC, 640, 50, C.ink, C.yellow, pop(lt, a + 0.4));
      chip('React + DSA, explained simply', RC, 770, 38, C.white, C.ink, pop(lt, a + 0.8));
    };
  });
}

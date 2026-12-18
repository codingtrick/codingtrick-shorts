// React in 5 Minutes · Episode 3: Forms. A live input preview and a login form with validation. One scene per narration line.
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
  const keys = (cue, n, t0, per) => { for (let i = 0; i < n; i++) cue(t0 + i * per, 'tock', 0.5); };
  const ty = (lt, a, b) => seg(lt, a, b);
  /** letters of s typed so far (one letter every `per` s, starting at t0) */
  const tx = (s, lt, t0, per = 0.2) => s.slice(0, Math.max(0, Math.min(s.length, Math.floor((lt - t0) / per) + 1)));

  // ---- the code shown (identical to react/ep03-forms-input-login/code/) ----
  const NAME = ["import { useState } from 'react';", '', 'function NameInput() {', "  const [name, setName] = useState('');", '', '  return (', '    <div>', '      <input', '        value={name}',
    '        onChange={(e) => setName(e.target.value)}', '        placeholder="Your name"', '      />', "      <h2>Hello, {name || 'friend'}!</h2>", '    </div>', '  );', '}', '', 'export default NameInput;'];
  const LOGIN = ["import { useState } from 'react';", '', 'function LoginForm() {', "  const [email, setEmail] = useState('');", "  const [password, setPassword] = useState('');", "  const [error, setError] = useState('');",
    '  const [done, setDone] = useState(false);', '', '  function handleSubmit(e) {', '    e.preventDefault();', "    if (!email.includes('@')) {", "      setError('Enter a valid email');", '    } else if (password.length < 6) {',
    "      setError('Password too short');", '    } else {', '      setDone(true);', '    }', '  }', '', '  if (done) {', '    return <h2>Welcome, {email}!</h2>;', '  }', '', '  return (', '    <form onSubmit={handleSubmit}>', '      <input',
    '        value={email}', '        onChange={(e) => setEmail(e.target.value)}', '        placeholder="Email"', '      />', '      <input', '        type="password"', '        value={password}', '        onChange={(e) => setPassword(e.target.value)}',
    '        placeholder="Password"', '      />', '      <button type="submit">Log in</button>', "      {error && <p style={{ color: 'red' }}>{error}</p>}", '    </form>', '  );', '}', '', 'export default LoginForm;'];

  const ed = (lines, o = {}) => R.editor(o.x ?? EX, o.y ?? EY, o.w ?? EW, o.h ?? EH, lines, { fs: 34, ...o });
  const br = (fn, o = {}) => R.browser(o.x ?? BX, o.y ?? BY, o.w ?? BW, o.h ?? BH, fn, o);
  /** rows of a real file: [index, { p (typed), hl, red, s (text override) }] or plain index; line numbers follow the file */
  const view = (src, rows, o = {}) => ed(rows.map((r) => { const [i, x] = Array.isArray(r) ? r : [r, {}]; const p = x.p ?? 1;
    return { s: x.s ?? src[i], n: i + 1, p, h: x.h ?? clamp(p * 6), hl: x.hl, red: x.red, cur: x.cur }; }), o);
  const T = (i, p, hl, s) => [i, { p, hl, s }];
  const pointer = (lt, ts, ps, start) => {
    let p = start; for (let i = 0; i < ts.length; i++) { const m = eio(seg(lt, ts[i] - 0.55, ts[i] - 0.05)); if (m <= 0) break; p = [lerp(p[0], ps[i][0], m), lerp(p[1], ps[i][1], m)]; }
    let k = -1; ts.forEach((t, i) => { if (lt >= t) k = i; });
    R.mouse(p[0] + 6, p[1] + 6, k >= 0 ? seg(lt, ts[k], ts[k] + 0.35) : 1);
  };
  const clickCues = (cue, ts) => ts.forEach((t) => cue(t, 'tock', 0.6));
  const fp = (o) => (cx, top, ww, hh) => R.formPage(cx, top, ww, hh, o);
  const arrow = (lt, a, x0, y0, x1, y1, d = 0.35) => R.arrowTo(x0, y0, x1, y1, eo(seg(lt, a, a + d)), C.ink, 7);

  // ---------------- Intro ----------------
  scene(0, { man: (lt) => ({ arm: lt < 1.8 ? M.wave : M.point, finger: 0.4, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('login'), b = w('signup'), c = w('search'), d = w('input'); [a, b, c].forEach((t) => cue(t, 'pop', 0.5)); cue(d, 'slam', 0.5);
    return (lt) => {
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 150, 250, 300, 330, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 640, 36, C.ink, C.white, s); };
      box(RC - 340, pop(lt, a), 'Login', (x) => { R.inputBox(x, 340, { w: 240, ph: 'Email' }); R.inputBox(x, 420, { w: 240, ph: 'Password', pwd: true }); R.htmlButton(x, 510, { style: 1, label: 'Log in', s: 0.7 }); });
      box(RC, pop(lt, b), 'Signup', (x) => { R.inputBox(x, 320, { w: 240, ph: 'Name' }); R.inputBox(x, 390, { w: 240, ph: 'Email' }); R.inputBox(x, 460, { w: 240, ph: 'Password', pwd: true }); R.htmlButton(x, 530, { style: 1, label: 'Join', s: 0.7 }); });
      box(RC + 340, pop(lt, c), 'Search', (x) => { R.inputBox(x, 410, { w: 240, ph: 'Search...' }); });
      bigText('INPUT', RC, 810, 130, C.yellow, -0.02, pop(lt, d));
    };
  });
  scene(1, { man: (lt) => ({ arm: M.point, finger: 0.4, mouth: 'o', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('know'), b = w('typed'), c = w('solve'); cue(a, 'boing', 0.4); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('HOW DOES REACT KNOW?', RC, 230, 44, C.ink, C.white, pop(lt, 0.2));
      R.inputBox(RC - 300, 480, { s: 1.5, w: 300, text: R_text(lt, b), focus: true });
      arrow(lt, b, RC - 70, 480, RC + 130, 480, 0.3); K.qmark(RC + 260, 480, 0.8, pop(lt, a));
      chip('WHAT DID THEY TYPE?', RC, 650, 44, C.red, C.white, pop(lt, b + 0.1));
      chip("TODAY, WE SOLVE IT", RC, 800, 46, C.yellow, C.ink, pop(lt, c));
    };
    function R_text(lt, b) { return tx('Asha', lt, 0.6, 0.25); }
  });
  scene(2, { man: pt }, (w, st, cue) => {
    const t = w('two'), c = w('live'), d = w('login'), e = w('validation'); cue(t, 'pop', 0.5); [c, d].forEach((x) => cue(x, 'pop', 0.5)); cue(e, 'pop', 0.5);
    return (lt) => {
      chip('TODAY YOU BUILD 2 THINGS', RC, 220, 44, C.ink, C.yellow, pop(lt, t));
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 230, 320, 460, 380, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 780, 36, C.ink, C.white, s); };
      box(RC - 260, pop(lt, c), '1  Live preview', (x) => { R.inputBox(x, 440, { w: 340, text: 'Asha', focus: true, caret: 0 }); txt('Hello, Asha!', x, 580, 46, C.shirt, {}); });
      box(RC + 260, pop(lt, d), '2  Login form', (x) => { R.inputBox(x, 420, { w: 340, ph: 'Email', text: 'asha@mail.com' }); R.inputBox(x, 490, { w: 340, text: 'abc', pwd: true }); R.htmlButton(x, 570, { style: 1, label: 'Log in', s: 0.8 }); txt('Password too short', x, 640, 28, C.red, { w: 700, a: clamp(pop(lt, e)) }); });
    };
  });
  scene(3, { man: pt }, (w, st, cue) => {
    const a = w('patterns'), b = w('almost'), c = w('ever'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.4); cue(c, 'sparkle', 0.5);
    return (lt) => {
      bigText('EVERY APP', RC, 300, 150, C.yellow, -0.03, pop(lt, Math.min(a, 0.5)));
      ['Login', 'Signup', 'Search', 'Comments', 'Checkout'].forEach((s, i) => chip(s, RC + (i % 3 - 1) * 330 - (i > 2 ? -165 : 0), 520 + Math.floor(i / 3) * 130, 44, [C.shirt, C.pink, C.leaf, C.cyan, C.red][i], i === 3 ? C.navy : C.white, pop(lt, a + 0.3 + i * 0.25)));
      chip("you'll use it everywhere", RC, 830, 42, C.ink, C.white, pop(lt, c));
    };
  });
  scene(4, { man: (lt) => ({ arm: M.point, finger: 0.3, mouth: 'grin', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('experience'), b = w('episode'), c = w('ready'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.4);
    return (lt) => {
      chip('NO EXPERIENCE NEEDED', RC, 360, 52, C.ink, C.white, pop(lt, a));
      chip('watched Episode 2?', RC, 520, 46, C.shirt, C.white, pop(lt, b));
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

  // ---------------- Live preview ----------------
  scene(6, { man: pt }, (w, st, cue) => {
    const a = w('type'), b = w('name'), c = w('greeting'); keys(cue, 4, a + 0.3, 0.35); cue(c, 'pop', 0.5);
    return (lt) => {
      const text = tx('Asha', lt, a + 0.3, 0.35);
      chip('GOAL: LIVE PREVIEW', RC, 205, 42, C.ink, C.white, pop(lt, 0.2));
      R.browser(640, 270, 1060, 560, fp({ s: 1.45, name: { text, ph: true, focus: true, hello: text ? `Hello, ${text}!` : null } }), { a: pop(lt, 0.3) });
      chip('changes as you type', RC + 300, 880, 38, C.yellow, C.ink, pop(lt, c));
    };
  });
  const NR = (o = {}) => [T(2, o.f ?? 1), T(5, o.r ?? 1), T(6, o.r ?? 1), [7, { p: o.i ?? 1, s: o.i7, hl: o.hl === 7 }], T(13, o.r ?? 1), T(14, o.r ?? 1), T(15, o.f ?? 1)];
  scene(7, {}, (w, st, cue) => {
    const a = w('create'), b = w('plain'), ph = w('placeholder'), t = w('type'), idea = w('idea'); typing(cue, a, ph + 0.8); keys(cue, 3, t + 0.2, 0.3); cue(idea, 'thud', 0.5);
    return (lt) => {
      const PL = '      <input placeholder="Your name" />';
      view(NAME, [T(2, ty(lt, a + 0.2, a + 0.7)), T(5, ty(lt, a + 0.7, a + 1.0)), T(6, ty(lt, a + 1.0, a + 1.3)), [7, { p: ty(lt, b - 0.2, ph + 0.9), s: PL }], T(13, ty(lt, a + 1.3, a + 1.6)), T(14, ty(lt, a + 1.6, a + 1.8)), T(15, ty(lt, a + 0.7, a + 0.8))], { tabs: ['NameInput.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      br(fp({ s: 1.5, name: { text: tx('hey', lt, t + 0.2, 0.3), ph: true, focus: lt > ph + 0.9, caret: 1 } }), { a: pop(lt, ph + 0.5) });
      chip('NEW FILE: NameInput.jsx', BC, 255, 40, C.ink, C.white, pop(lt, a + 0.2));
      chip('React has NO IDEA', BC, 800, 46, C.red, C.white, pop(lt, idea));
    };
  });
  scene(8, {}, (w, st, cue) => {
    const a = w('memory'), im = w('import'), cl = w('call'), em = w('empty'), pr = w('pair'), se = w('set'); typing(cue, im - 0.2, im + 1.3); typing(cue, cl - 0.2, se + 0.6); cue(a, 'pop', 0.5);
    return (lt) => {
      const PL = '      <input placeholder="Your name" />';
      view(NAME, [T(0, ty(lt, im - 0.2, im + 1.3)), T(2, 1), T(3, ty(lt, cl - 0.2, se + 0.6), lt > se + 0.6), T(5, 1), T(6, 1), [7, { s: PL }], T(13, 1), T(14, 1), T(15, 1)], { tabs: ['NameInput.jsx'], cursor: true });
      chip('a MEMORY for the text', BC, 270, 42, C.ink, C.white, pop(lt, a));
      chip("useState('')", BC, 400, 50, C.ink, C.yellow, pop(lt, em)); chip('empty string', BC, 500, 34, C.red, C.white, pop(lt, em + 0.2));
      chip('name', BC - 170, 640, 46, C.shirt, C.white, pop(lt, pr)); chip('setName', BC + 150, 640, 46, C.pink, C.white, pop(lt, se));
    };
  });
  scene(9, {}, (w, st, cue) => {
    const a = w('connect'), v = w('value'), e = w('equal'), f = w('flowing'); typing(cue, v - 0.2, e + 0.9); cue(f, 'zip', 0.5);
    return (lt) => {
      const r = ty(lt, v - 0.2, e + 0.9);
      view(NAME, [T(2, 1), T(3, 1), T(5, 1), T(6, 1), T(7, 1), T(8, r, lt > e + 0.9), T(10, 1), T(11, 1), T(13, 1), T(14, 1)], { tabs: ['NameInput.jsx'], cursor: true });
      ctx.save(); rr(BC - 330, 250, 290, 120, 22); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      txt('name', BC - 185, 290, 30, '#4EC9B0', { mono: 1, w: 700 }); txt('"Asha"', BC - 185, 335, 40, C.yellow, { mono: 1, w: 700 });
      arrow(lt, f - 0.3, BC - 190, 385, BC - 190, 470, 0.4);
      R.browser(BX + 40, 470, BW - 80, 360, fp({ s: 0.95, ny: 60, name: { text: lt > f ? 'Asha' : '', ph: true, focus: true } }), { a: pop(lt, a) });
      chip('the state flows INTO the box', BC, 880, 38, C.yellow, C.ink, pop(lt, f));
    };
  });
  const NC = (o = {}) => [T(2, 1), T(3, 1), T(5, 1), T(6, 1), T(7, 1), T(8, 1), T(9, o.c ?? 1, o.hl === 9), T(10, 1), T(11, 1), T(13, 1), T(14, 1), T(15, 1)];
  scene(10, {}, (w, st, cue) => {
    const a = w('change'), ev = w('every'), fn = w('function'), e = w('event'); typing(cue, a - 0.2, a + 1.3); keys(cue, 4, ev + 0.4, 0.4); cue(e, 'pop', 0.5);
    return (lt) => {
      const text = tx('Asha', lt, ev + 0.4, 0.4);
      view(NAME, NC({ c: ty(lt, a - 0.2, a + 1.3), hl: lt > a + 1.3 ? 9 : -1 }), { tabs: ['NameInput.jsx'], cursor: true });
      chip('onChange', BC, 255, 52, C.ink, C.yellow, pop(lt, a));
      chip('runs on EVERY letter', BC, 355, 38, C.pink, C.white, pop(lt, ev));
      R.browser(BX + 40, 430, BW - 80, 260, fp({ s: 1.0, ny: 50, name: { text, ph: true, focus: true } }), { a: pop(lt, ev - 0.2) });
      chip(`onChange ran ${text.length}x`, BC - 190, 760, 36, C.leaf, C.white, pop(lt, ev + 0.3)); chip('with an event', BC + 210, 760, 36, C.cyan, C.navy, pop(lt, e));
    };
  });
  scene(11, {}, (w, st, cue) => {
    const o = w('object'), t = w('target'), v = w('value'), x = w('text'); cue(o, 'pop', 0.5); cue(v, 'pop', 0.5); cue(x, 'sparkle', 0.5);
    return (lt) => {
      view(NAME, NC({ hl: 9 }), { tabs: ['NameInput.jsx'], cursor: false });
      ed([{ s: 'e = {' }, { s: "  type: 'change'," }, { s: '  target: <input>,' }, { s: '}' }], { x: BX + 20, y: 250, w: BW - 40, h: 300, tabs: ['the event (simplified)'], fs: 38, cursor: false, a: pop(lt, o) });
      chip('e.target.value', BC, 650, 50, C.ink, C.yellow, pop(lt, v));
      arrow(lt, x - 0.2, BC, 700, BC, 770, 0.3); chip('"Asha"  = the text in the box', BC, 820, 38, C.leaf, C.white, pop(lt, x));
    };
  });
  scene(12, {}, (w, st, cue) => {
    const c = w('call'), l = w('letter'), s = w('state'), r = w('redraws'); [c, l, s].forEach((t) => cue(t, 'pop', 0.5)); cue(r, 'sparkle', 0.5);
    return (lt) => {
      view(NAME, NC({ hl: 9 }), { tabs: ['NameInput.jsx'], cursor: false });
      chip('you type a letter', BC, 250, 40, C.shirt, C.white, pop(lt, l - 0.5)); arrow(lt, l, BC, 295, BC, 360, 0.3);
      chip('setName(e.target.value)', BC, 405, 38, C.pink, C.white, pop(lt, c)); arrow(lt, s - 0.3, BC, 450, BC, 515, 0.3);
      chip('name = "A"', BC, 560, 40, C.yellow, C.ink, pop(lt, s)); arrow(lt, r - 0.4, BC, 605, BC, 670, 0.3);
      chip('React redraws', BC, 715, 44, C.leaf, C.white, pop(lt, r)); R.inputBox(BC - 110, 820, { s: 1.1, w: 200, text: 'A' }); txt('Hello, A!', BC + 120, 822, 40, '#111', { w: 800, a: clamp(pop(lt, r)) });
    };
  });
  const NH = (o = {}) => [5, 6, 7, 8, T(9, 1), 10, 11, T(12, o.h ?? 1, o.hl === 12, o.s12), 13, 14];
  scene(13, {}, (w, st, cue) => {
    const a = w('heading'), h = w('hello'), n = w('name'), c = w('curly'); typing(cue, a - 0.2, c + 0.8); cue(c + 0.9, 'pop', 0.6);
    return (lt) => {
      view(NAME, NH({ h: ty(lt, a - 0.2, c + 0.8), s12: '      <h2>Hello, {name}!</h2>', hl: lt > c + 0.8 ? 12 : -1 }), { tabs: ['NameInput.jsx'], cursor: true });
      br(fp({ s: 1.3, name: { text: '', ph: true, focus: true, hello: lt > c + 0.8 ? 'Hello, !' : null } }));
      chip('{name}', BC, 300, 50, C.ink, C.yellow, pop(lt, c));
    };
  });
  scene(14, {}, (w, st, cue) => {
    const t = w('type'), u = w('updates'), l = w('live'); const t0 = t + 0.5, per = 0.42; keys(cue, 4, t0, per); cue(l, 'sparkle', 0.5);
    return (lt) => {
      const text = tx('Asha', lt, t0, per);
      view(NAME, NH({ s12: '      <h2>Hello, {name}!</h2>', hl: 12 }), { tabs: ['NameInput.jsx'], cursor: false });
      br(fp({ s: 1.3, name: { text, ph: true, focus: true, hello: `Hello, ${text}!` } }));
      chip('LIVE!', BC, 800, 56, C.leaf, C.white, pop(lt, l)); tick(BC + 150, 800, 1, pop(lt, l + 0.2));
    };
  });
  scene(15, { man: pt }, (w, st, cue) => {
    const a = w('type'), b = w('state'), c = w('screen'); [a, b, c].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      chip('SAME CAUSE AND EFFECT', RC, 230, 42, C.ink, C.white, pop(lt, 0.2));
      chip('YOU TYPE', RC - 460, 520, 36, C.shirt, C.white, pop(lt, a)); arrow(lt, b - 0.4, RC - 340, 520, RC - 250, 520, 0.3);
      chip('STATE CHANGES', RC - 10, 520, 36, C.pink, C.white, pop(lt, b)); arrow(lt, c - 0.4, RC + 150, 520, RC + 240, 520, 0.3);
      chip('SCREEN UPDATES', RC + 440, 520, 36, C.leaf, C.white, pop(lt, c));
      chip('just like the like button', RC, 720, 38, C.yellow, C.ink, pop(lt, c + 0.5));
    };
  });
  scene(16, { man: pt }, (w, st, cue) => {
    const a = w('controlled'), b = w('state'), c = w('shows'); cue(a, 'slam', 0.4); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      bigText('CONTROLLED INPUT', RC, 270, 100, C.yellow, -0.02, pop(lt, a));
      const s = pop(lt, b); if (s > 0) { ctx.save(); ctx.translate(RC - 300, 560); ctx.scale(s, s); rr(-180, -110, 360, 220, 26); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
        txt('name', RC - 300, 500, 36, '#4EC9B0', { mono: 1, w: 700, sc: s }); txt('"Asha"', RC - 300, 580, 56, C.yellow, { mono: 1, w: 700, sc: s }); }
      arrow(lt, c - 0.3, RC - 100, 560, RC + 70, 560, 0.3); R.inputBox(RC + 290, 560, { s: 1.2, w: 300, text: 'Asha', a: clamp(pop(lt, c)) });
      chip('React state = the boss', RC - 300, 740, 38, C.ink, C.white, pop(lt, b + 0.3)); chip('input only SHOWS it', RC + 290, 740, 38, C.pink, C.white, pop(lt, c + 0.3));
    };
  });
  scene(17, {}, (w, st, cue) => {
    const t = w('touch'), e = w('empty'), wd = w('word'), f1 = w('friend', 0), f2 = w('friend', 1); typing(cue, wd - 0.2, f2 + 0.3); cue(f2 + 0.4, 'pop', 0.6);
    const FULL = "      <h2>Hello, {name || 'friend'}!</h2>", ORIG = '      <h2>Hello, {name}!</h2>', p0 = '      <h2>Hello, {name'.length / FULL.length;
    return (lt) => {
      const k = ty(lt, wd - 0.2, f2 + 0.3);
      view(NAME, NH({ s12: lt < wd - 0.2 ? ORIG : FULL, h: lt < wd - 0.2 ? 1 : lerp(p0, 1, k), hl: lt > f2 + 0.3 ? 12 : -1 }), { tabs: ['NameInput.jsx'], cursor: true });
      br(fp({ s: 1.3, name: { text: '', ph: true, focus: true, hello: lt > f2 + 0.3 ? 'Hello, friend!' : 'Hello, !' } }));
      chip('name is empty?', BC, 280, 44, C.ink, C.white, pop(lt, e)); chip("|| 'friend'", BC, 790, 50, C.ink, C.yellow, pop(lt, f1));
    };
  });
  scene(18, {}, (w, st, cue) => {
    const c = w('clear'), f = w('friend'), a = w('again'), fo = w('follows'); keys(cue, 4, c, 0.14); keys(cue, 3, a + 0.2, 0.3);
    return (lt) => {
      const del = clamp(Math.floor((lt - c) / 0.14) + 1, 0, 4), text = lt < a + 0.2 ? 'Asha'.slice(0, 4 - del) : tx('Sam', lt, a + 0.2, 0.3);
      view(NAME, NH({ hl: 12 }), { tabs: ['NameInput.jsx'], cursor: false });
      br(fp({ s: 1.3, name: { text, ph: true, focus: true, hello: `Hello, ${text || 'friend'}!` } }));
      chip('it follows you', BC, 800, 46, C.leaf, C.white, pop(lt, fo));
    };
  });

  // ---------------- Login form ----------------
  scene(19, { man: pt }, (w, st, cue) => {
    const a = w('login'), s = w('same'), m = w('fields'); cue(a, 'slam', 0.4); cue(s, 'pop', 0.5); cue(m, 'pop', 0.5);
    return (lt) => {
      bigText('LOGIN FORM', RC, 240, 130, C.yellow, -0.03, pop(lt, Math.min(a, 0.4)));
      R.browser(640, 340, 1060, 380, fp({ s: 1.3, login: { email: 'asha@mail.com', pass: 'secret1', ph: true, btn: 1 } }), { a: pop(lt, a) });
      chip('same trick, more fields', RC, 810, 44, C.ink, C.white, pop(lt, s));
    };
  });
  scene(20, {}, (w, st, cue) => {
    const a = w('create'), th = w('three'), em = w('email'), pa = w('password'), er = w('error'), e2 = w('empty'); typing(cue, a, er + 1.0);
    return (lt) => {
      view(LOGIN, [T(0, ty(lt, a + 0.2, a + 0.8)), T(2, ty(lt, a + 0.8, a + 1.2)), T(3, ty(lt, em - 0.2, em + 0.6)), T(4, ty(lt, pa - 0.2, pa + 0.6)), T(5, ty(lt, er - 0.2, er + 0.7), lt > e2 + 0.3), T(40, ty(lt, a + 0.8, a + 1.2)), T(42, ty(lt, a + 1.2, a + 1.5))], { tabs: ['LoginForm.jsx'], cursor: true, a: pop(lt, Math.max(0, a - 0.2)) });
      chip('NEW FILE: LoginForm.jsx', BC, 255, 40, C.ink, C.white, pop(lt, a + 0.2));
      chip('3 PIECES OF STATE', BC, 370, 46, C.ink, C.yellow, pop(lt, th));
      chip('email', BC, 500, 46, C.shirt, C.white, pop(lt, em)); chip('password', BC, 600, 46, C.pink, C.white, pop(lt, pa)); chip("error  =  ''", BC, 700, 46, C.red, C.white, pop(lt, er));
    };
  });
  scene(21, {}, (w, st, cue) => {
    const f = w('form'), tw = w('two'), v = w('value'), c = w('change'), p = w('placeholder'), x = w('exactly'); typing(cue, f - 0.2, p + 0.9); typing(cue, x - 0.2, x + 1.6);
    return (lt) => {
      view(LOGIN, [T(24, ty(lt, Math.min(f - 0.2, 0.15), Math.min(f - 0.2, 0.15) + 0.5), false, '    <form>'), T(25, ty(lt, tw, tw + 0.3)), T(26, ty(lt, v - 0.2, v + 0.7)), T(27, ty(lt, c - 0.3, c + 0.9)), T(28, ty(lt, p - 0.2, p + 0.7)), T(29, ty(lt, p + 0.6, p + 0.9)),
        T(30, ty(lt, x - 0.2, x + 0.1)), T(32, ty(lt, x + 0.1, x + 0.6)), T(33, ty(lt, x + 0.6, x + 1.2)), T(34, ty(lt, x + 1.2, x + 1.5)), T(35, ty(lt, x + 1.5, x + 1.7)), T(38, ty(lt, f + 0.3, f + 0.6), false, '    </form>')], { tabs: ['LoginForm.jsx'], cursor: true });
      br(fp({ s: 1.0, login: { ph: true, btn: 0, email: '', pass: '' } }), { a: pop(lt, Math.min(tw, 0.6)) });
      chip('two inputs', BC, 780, 44, C.ink, C.yellow, pop(lt, tw));
    };
  });
  scene(22, {}, (w, st, cue) => {
    const s = w('second'), t = w('type'), pa = w('password'), l = w('letters'), d = w('dots'); typing(cue, t - 0.2, pa + 0.8); keys(cue, 6, l + 0.2, 0.2); cue(d, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [24, T(30, 1), T(31, ty(lt, t - 0.2, pa + 0.8), lt > pa + 0.8), T(32, 1), T(33, 1), T(34, 1), T(35, 1), 38].map((r, i) => (i === 0 ? [24, { s: '    <form>' }] : r)), { tabs: ['LoginForm.jsx'], cursor: true });
      br(fp({ s: 1.0, login: { ph: true, btn: 0, email: '', pass: tx('secret', lt, l + 0.2, 0.2), focus: lt > l ? 'pass' : null } }));
      chip('type="password"', BC, 340, 44, C.ink, C.yellow, pop(lt, t)); chip('letters show as DOTS', BC, 780, 40, C.pink, C.white, pop(lt, d));
    };
  });
  scene(23, {}, (w, st, cue) => {
    const b = w('button'), sb = w('submit', 0), c = w('click'), en = w('enter'), s2 = w('submits'); typing(cue, b - 0.2, sb + 0.7); cue(b + 0.8, 'pop', 0.5); cue(en, 'pop', 0.5); cue(s2, 'sparkle', 0.5);
    return (lt) => {
      view(LOGIN, [[24, { s: '    <form>' }], 30, 31, 32, 33, 34, 35, T(36, ty(lt, b - 0.2, sb + 0.7), lt > sb + 0.7), 38].map((r, i) => (i === 0 ? r : r)), { tabs: ['LoginForm.jsx'], cursor: true });
      br(fp({ s: 1.0, login: { ph: true, btn: pop(lt, sb + 0.7), email: '', pass: '' } }), { h: 380 });
      chip('click', BC - 190, 620, 44, C.ink, C.white, pop(lt, c)); chip('or', BC - 70, 620, 34, C.yellow, C.ink, pop(lt, en - 0.3)); R.keycap(BC + 90, 618, 'Enter', 1, clamp(pop(lt, en)));
      chip('= the form SUBMITS', BC, 780, 46, C.leaf, C.white, pop(lt, s2));
    };
  });
  scene(24, {}, (w, st, cue) => {
    const f = w('form'), os = w('submit', 0), fn = w('function'), h = w('handle'); typing(cue, os - 0.3, os + 1.3); typing(cue, fn - 0.2, h + 0.9); cue(h + 1.0, 'pop', 0.5);
    const F1 = '    <form>', F2 = '    <form onSubmit={handleSubmit}>';
    return (lt) => {
      const k = ty(lt, os - 0.3, os + 1.3);
      view(LOGIN, [T(8, ty(lt, fn - 0.2, h + 0.9)), T(17, ty(lt, fn - 0.2, fn - 0.1)), T(24, lt < os - 0.3 ? 1 : lerp(F1.length / F2.length, 1, k), lt > os + 1.3, lt < os - 0.3 ? F1 : F2), T(36, 1), T(38, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      br(fp({ s: 0.9, ly: 40, login: { ph: true, btn: 1, email: '', pass: '' } }), { y: 600, h: 270 });
      chip('onSubmit', BC, 260, 54, C.ink, C.yellow, pop(lt, os)); arrow(lt, fn - 0.2, BC, 305, BC, 380, 0.3); chip('handleSubmit()', BC, 430, 46, C.pink, C.white, pop(lt, h));
      chip('runs when the form submits', BC, 530, 38, C.ink, C.white, pop(lt, h + 0.4));
    };
  });
  scene(25, {}, (w, st, cue) => {
    const fl = w('first'), pd = w('prevent'), wo = w('without'), re = w('reloads'); typing(cue, pd - 0.3, pd + 1.2); cue(wo, 'pop', 0.5); cue(re, 'thud', 0.5);
    return (lt) => {
      view(LOGIN, [T(8, 1), T(9, ty(lt, pd - 0.3, pd + 1.2), lt > pd + 1.2), T(17, 1), T(24, 1), T(38, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      br((cx, top, ww, hh) => { R.formPage(cx, top, ww, hh, { s: 0.9, login: { ph: true, email: lt > re ? '' : 'asha', pass: '', btn: 1 } }); R.reloadIcon(cx, top + hh * 0.82, 1.3 * pop(lt, wo), 1, lt > wo ? (lt - wo) * 7 : 0); }, { y: 290, h: 450 });
      chip('e.preventDefault()', BC, 240, 44, C.ink, C.yellow, pop(lt, pd)); chip('WITHOUT IT: PAGE RELOADS', BC, 800, 40, C.red, C.white, pop(lt, re));
    };
  });
  scene(26, {}, (w, st, cue) => {
    const v = w('validation'), em = w('email'), inc = w('include'), sg = w('sign'), se = w('set'), va = w('valid'); typing(cue, em - 0.2, sg + 0.6); typing(cue, se - 0.1, va + 0.9); cue(sg, 'pop', 0.5); cue(va + 0.9, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [T(8, 1), T(9, 1), T(10, ty(lt, em - 0.2, sg + 0.6), lt > sg + 0.6), T(11, ty(lt, se - 0.1, va + 0.9), lt > va + 0.9), T(16, ty(lt, se - 0.1, se), false, '    }'), T(17, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      chip('VALIDATION = check the input', BC, 255, 40, C.ink, C.white, pop(lt, v));
      chip('email = "asha"', BC, 380, 44, C.shirt, C.white, pop(lt, em)); arrow(lt, inc, BC, 425, BC, 490, 0.3);
      chip('has an @ ?', BC - 30, 540, 44, C.yellow, C.ink, pop(lt, inc)); cross(BC + 190, 540, 1, pop(lt, sg));
      arrow(lt, se, BC, 585, BC, 650, 0.3); chip("error = 'Enter a valid email'", BC, 705, 38, C.red, C.white, pop(lt, se));
    };
  });
  scene(27, {}, (w, st, cue) => {
    const el = w('else'), pa = w('password'), six = w('six'), se = w('set'), sh = w('short', 1); typing(cue, el - 0.2, six + 1.0); typing(cue, se - 0.1, sh + 0.5); cue(six, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [T(8, 1), T(9, 1), T(10, 1), T(11, 1), T(12, ty(lt, el - 0.2, six + 1.0), lt > six + 1.0), T(13, ty(lt, se - 0.1, sh + 0.5), lt > sh + 0.5), T(16, 1), T(17, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      chip('password.length < 6', BC, 280, 46, C.ink, C.yellow, pop(lt, pa));
      chip('"abc"  =  3 letters', BC, 420, 42, C.shirt, C.white, pop(lt, six)); cross(BC + 230, 420, 0.9, pop(lt, six + 0.5));
      chip('SIX or more = OK', BC, 540, 42, C.leaf, C.white, pop(lt, six + 0.8));
      chip("error = 'Password too short'", BC, 700, 38, C.red, C.white, pop(lt, se));
    };
  });
  scene(28, {}, (w, st, cue) => {
    const b = w('below'), sh = w('show'), er = w('error'), us = w('use'), rd = w('red'), pg = w('paragraph'); typing(cue, sh - 0.3, pg + 0.5); cue(us, 'pop', 0.5); cue(rd, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [T(24, 1), T(35, 1), T(36, 1), T(37, ty(lt, sh - 0.3, pg + 0.5), lt > pg + 0.5), T(38, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      chip('&&', BC, 270, 70, C.ink, C.yellow, pop(lt, us)); chip('only when error has text', BC, 370, 36, C.ink, C.white, pop(lt, us + 0.3));
      br(fp({ s: 0.95, login: { ph: true, btn: 1, email: 'asha', pass: '', err: lt > rd ? 'Enter a valid email' : '' } }), { y: 450, h: 400, a: pop(lt, b) });
    };
  });
  scene(29, { man: pt }, (w, st, cue) => {
    const e = w('empty'), f = w('false'), n = w('nothing'); cue(e, 'pop', 0.5); cue(f, 'pop', 0.5); cue(n, 'pop', 0.5);
    return (lt) => {
      ed([{ s: "{error && <p style={{ color: 'red' }}>{error}</p>}", hl: 1 }], { x: 560, y: 205, w: 1300, h: 190, tabs: ['LoginForm.jsx'], fs: 34, cursor: false, a: pop(lt, 0.2) });
      chip("error  =  ''", RC - 380, 520, 46, C.shirt, C.white, pop(lt, e)); arrow(lt, f - 0.4, RC - 200, 520, RC - 100, 520, 0.3);
      chip('false', RC, 520, 46, C.red, C.white, pop(lt, f)); arrow(lt, n - 0.4, RC + 100, 520, RC + 200, 520, 0.3);
      chip('shows nothing', RC + 400, 520, 42, C.ink, C.white, pop(lt, n));
      chip('empty string counts as false', RC, 720, 40, C.yellow, C.ink, pop(lt, f + 0.3));
    };
  });
  const HS = (o = {}) => [T(8, 1), T(9, 1), T(10, 1), T(11, 1, o.hl === 11), T(12, 1), T(13, 1, o.hl === 13), T(16, 1), T(17, 1)];
  scene(30, {}, (w, st, cue) => {
    const t = w('type'), bad = w('bad'), cl = w('click'), en = w('enter'), rd = w('red'); const t0 = t + 0.1, ts = [cl + 0.15]; keys(cue, 4, t0, 0.25); clickCues(cue, ts); cue(ts[0] + 0.15, 'thud', 0.5);
    return (lt) => {
      view(LOGIN, HS({ hl: lt > ts[0] ? 11 : -1 }), { tabs: ['LoginForm.jsx'], cursor: false });
      br((cx, top, ww, hh) => {
        const x0 = cx - ww / 2 + 34, pos = R.loginBlock(x0, top + 190, 1.0, { ph: true, email: tx('asha', lt, t0, 0.25), pass: '', focus: lt < ts[0] ? 'email' : null, press: seg(lt, ts[0], ts[0] + 0.3) > 0 ? 0.2 : 0, err: lt > ts[0] + 0.1 ? 'Enter a valid email' : '' });
        pointer(lt, ts, [pos.btn], [cx + 220, top + hh * 0.85]);
      });
      chip('no @ in the email', BC, 800, 42, C.red, C.white, pop(lt, bad));
    };
  });
  scene(31, {}, (w, st, cue) => {
    const fx = w('fix'), sh = w('short'), now = w('now'), sa = w('says'); const t0 = fx + 0.1, t1 = sh + 0.1, ts = [now + 0.1]; keys(cue, 9, t0, 0.12); keys(cue, 3, t1, 0.2); clickCues(cue, ts); cue(ts[0] + 0.15, 'thud', 0.5);
    return (lt) => {
      view(LOGIN, HS({ hl: lt > ts[0] ? 13 : -1 }), { tabs: ['LoginForm.jsx'], cursor: false });
      br((cx, top, ww, hh) => {
        const x0 = cx - ww / 2 + 34, clicked = lt > ts[0] + 0.1;
        const pos = R.loginBlock(x0, top + 190, 1.0, { ph: true, email: 'asha' + tx('@mail.com', lt, t0, 0.12), pass: tx('abc', lt, t1, 0.2), focus: clicked ? null : lt > t1 ? 'pass' : 'email', err: clicked ? 'Password too short' : 'Enter a valid email' });
        pointer(lt, ts, [pos.btn], [cx + 220, top + hh * 0.85]);
      });
      chip('email fixed, password too short', BC, 800, 38, C.ink, C.yellow, pop(lt, now));
    };
  });
  scene(32, {}, (w, st, cue) => {
    const l = w('last'), fi = w('fine'), mo = w('more'), dn = w('done'), fa = w('false'), se = w('set'), tr = w('true'), brn = w('branch'); typing(cue, mo - 0.1, fa + 0.6); typing(cue, se - 0.1, brn + 0.5); cue(fa, 'pop', 0.5); cue(tr, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [T(6, ty(lt, mo - 0.1, fa + 0.6), lt > fa + 0.6), T(12, 1), T(13, 1), T(14, ty(lt, se - 0.1, se + 0.4)), T(15, ty(lt, se + 0.3, brn + 0.5), lt > brn + 0.5), T(16, 1), T(17, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      chip('ONE LAST CASE: all good', BC, 255, 40, C.ink, C.white, pop(lt, l));
      chip('done = false', BC - 150, 440, 44, C.red, C.white, pop(lt, fa)); chip('start', BC + 160, 440, 34, C.ink, C.white, pop(lt, fa + 0.2));
      arrow(lt, tr - 0.2, BC, 495, BC, 570, 0.3); chip('setDone(true)', BC, 625, 46, C.leaf, C.white, pop(lt, tr));
    };
  });
  scene(33, {}, (w, st, cue) => {
    const ab = w('above'), dn = w('done'), wl = w('welcome'), ins = w('instead'), fm = w('form'); typing(cue, ab - 0.2, wl + 1.0); cue(ins, 'pop', 0.5);
    return (lt) => {
      view(LOGIN, [T(17, 1), T(19, ty(lt, ab - 0.2, dn + 0.5), false), T(20, ty(lt, wl - 0.2, wl + 0.9)), T(21, ty(lt, wl + 0.9, wl + 1.1), lt > wl + 1.1), T(23, 1), T(24, 1)], { tabs: ['LoginForm.jsx'], cursor: true });
      chip('if (done)', BC, 270, 52, C.ink, C.yellow, pop(lt, dn));
      chip('Welcome, ...', BC - 160, 460, 44, C.leaf, C.white, pop(lt, wl)); chip('INSTEAD OF', BC + 130, 460, 32, C.ink, C.white, pop(lt, ins)); chip('the form', BC + 130, 540, 40, C.red, C.white, pop(lt, ins + 0.2));
      R.browser(BX + 105, 620, BW - 210, 230, fp({ s: 0.7, ly: 40, login: { ph: true, email: 'asha@mail.com', pass: '', done: lt > wl + 1.1 } }), { a: pop(lt, wl) });
    };
  });
  scene(34, {}, (w, st, cue) => {
    const va = w('valid'), lg = w('long'), cl = w('click'), gn = w('gone'), wc = w('welcome'); const t0 = lg - 0.2, ts = [cl + 0.1]; keys(cue, 7, t0, 0.14); clickCues(cue, ts); cue(gn, 'sparkle', 0.5);
    return (lt) => {
      view(LOGIN, [T(15, 1, lt > ts[0] && lt < wc), T(17, 1), T(19, 1, false), T(20, 1, lt > wc - 0.3), T(21, 1)], { tabs: ['LoginForm.jsx'], cursor: false });
      br((cx, top, ww, hh) => {
        const x0 = cx - ww / 2 + 34, done = lt > ts[0] + 0.1;
        const pos = R.loginBlock(x0, top + 190, 1.0, { ph: true, email: 'asha@mail.com', pass: tx('secret1', lt, t0, 0.14), focus: lt < ts[0] ? 'pass' : null, done });
        if (!done) pointer(lt, ts, [pos.btn], [cx + 220, top + hh * 0.85]);
      });
      chip('THE FORM IS GONE', BC, 800, 46, C.leaf, C.white, pop(lt, gn)); tick(BC + 320, 800, 1, pop(lt, gn + 0.2));
    };
  });
  scene(35, { man: pt }, (w, st, cue) => {
    const f = w('first'), s = w('showing'), h = w('hiding'); cue(s, 'pop', 0.5); cue(h, 'pop', 0.5);
    return (lt) => {
      chip('YOUR FIRST TASTE OF', RC, 230, 40, C.ink, C.white, pop(lt, f));
      bigText('SHOW  &  HIDE', RC, 380, 130, C.yellow, -0.02, pop(lt, s));
      R.browser(RC - 520, 480, 400, 260, fp({ s: 0.5, ly: 60, login: { ph: true, email: 'asha', pass: '', btn: 1 } }), { a: pop(lt, s) });
      arrow(lt, h, RC - 100, 610, RC + 60, 610, 0.3);
      R.browser(RC + 100, 480, 400, 260, fp({ s: 0.5, ly: 60, login: { ph: true, email: 'asha@mail.com', pass: '', done: true } }), { a: pop(lt, h) });
      chip('more on that soon', RC, 820, 40, C.ink, C.white, pop(lt, h + 0.4));
    };
  });

  // ---------------- Common mistakes ----------------
  scene(36, { man: man({ arm: M.point, finger: 0.4, brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('four'); cue(a, 'slam', 0.5);
    return (lt) => { K.warning(RC, 400, pop(lt, a) * 1.2); bigText('4 MISTAKES', RC, 680, 150, C.red, -0.03, pop(lt, a + 0.2)); chip('beginners make these', RC, 840, 40, C.ink, C.white, pop(lt, a + 0.5)); };
  });
  scene(37, {}, (w, st, cue) => {
    const v = w('value'), c = w('change'), r = w('read'), b = w('both'); cue(v, 'pop', 0.5); cue(r, 'thud', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      card('1  value needs onChange', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '<input value={name} />', hl: 1, red: true }], { x: 60, y: 290, w: 840, h: 220, tabs: ['wrong'], fs: 46, cursor: false, a: pop(lt, v) });
      br((cx, top, ww, hh) => { R.formPage(cx, top, ww, hh, { s: 0.95, ny: 40, name: { text: '', ph: false, focus: true } }); txt("typing does nothing", cx - 200, top + hh * 0.62, 34, '#888', { w: 700 }); }, { x: 60, y: 545, w: 840, h: 330, a: pop(lt, r - 0.3) });
      cross(850, 385, 1.2, pop(lt, r));
      ed([{ s: '<input value={name}' }, { s: '  onChange={(e) => setName(e.target.value)} />', hl: 1 }], { x: 940, y: 290, w: 920, h: 220, tabs: ['right'], fs: 34, cursor: false, a: pop(lt, b - 0.4) });
      br((cx, top, ww, hh) => { R.formPage(cx, top, ww, hh, { s: 0.95, ny: 40, name: { text: 'Asha', ph: false, focus: true, hello: 'Hello, Asha!' } }); txt('you can type', cx - 200, top + hh * 0.7, 34, C.leaf, { w: 800 }); }, { x: 960, y: 545, w: 840, h: 330, a: pop(lt, b) });
      tick(1790, 385, 1.2, pop(lt, b + 0.3));
    };
  });
  scene(38, {}, (w, st, cue) => {
    const f = w('forgetting'), pd = w('prevent'), rl = w('reloads'), gone = w('gone'); cue(f, 'thud', 0.5); cue(rl, 'thud', 0.5); cue(pd, 'pop', 0.5);
    return (lt) => {
      card('2  preventDefault()', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: 'function handleSubmit(e) {' }, { s: "  if (!email.includes('@')) {", hl: 1, red: true }], { x: 60, y: 290, w: 840, h: 230, tabs: ['wrong'], fs: 36, cursor: false, a: pop(lt, f) });
      br((cx, top, ww, hh) => { R.formPage(cx, top, ww, hh, { s: 0.85, ly: 40, login: { ph: true, email: lt > rl + 0.3 ? '' : 'asha', pass: '', btn: 1, err: lt > rl + 0.3 ? '' : 'Enter a valid email' } }); R.reloadIcon(cx, top + hh * 0.62, 1.1 * pop(lt, rl), 1, lt > rl ? (lt - rl) * 7 : 0); }, { x: 60, y: 550, w: 840, h: 330, a: pop(lt, rl - 0.3) });
      cross(850, 395, 1.2, pop(lt, gone));
      ed([{ s: 'function handleSubmit(e) {' }, { s: '  e.preventDefault();', hl: 1 }], { x: 960, y: 290, w: 840, h: 230, tabs: ['right'], fs: 36, cursor: false, a: pop(lt, pd) });
      br((cx, top, ww, hh) => { R.formPage(cx, top, ww, hh, { s: 0.85, ly: 40, login: { ph: true, email: 'asha', pass: '', btn: 1, err: 'Enter a valid email' } }); txt('state stays', cx, top + hh * 0.72, 34, C.leaf, { w: 800 }); }, { x: 960, y: 550, w: 840, h: 330, a: pop(lt, pd + 0.3) });
      tick(1760, 395, 1.2, pop(lt, pd + 0.5));
    };
  });
  scene(39, {}, (w, st, cue) => {
    const th = w('three'), no = w('nothing'), em = w('empty'), ot = w('otherwise'), un = w('uncontrolled'); cue(no, 'thud', 0.5); cue(em, 'pop', 0.5); cue(ot, 'thud', 0.6);
    return (lt) => {
      card('3  start text state with an empty string', 960, 210, null, pop(lt, 0.1), C.red, 1300);
      ed([{ s: 'const [name, setName] = useState();', hl: 1, red: true }], { x: 160, y: 285, w: 1600, h: 170, tabs: ['wrong'], fs: 40, cursor: false, a: pop(lt, Math.min(no - 0.5, 0.6)) }); cross(1710, 370, 1.1, pop(lt, no + 0.3));
      ed([{ s: "const [name, setName] = useState('');", hl: 1 }], { x: 160, y: 475, w: 1600, h: 170, tabs: ['right'], fs: 40, cursor: false, a: pop(lt, em) }); tick(1710, 560, 1.1, pop(lt, em + 0.3));
      R.terminal(160, 670, 1600, 225, [{ s: 'Warning: A component is changing an uncontrolled', col: '#F2C744', p: 1 }, { s: 'input to be controlled.', col: '#F2C744', p: 1 }], { title: 'Console', fs: 34, a: pop(lt, ot) });
    };
  });
  scene(40, {}, (w, st, cue) => {
    const f = w('form'), bt = w('button'), en = w('pressing'), wk = w('works'); cue(f, 'pop', 0.5); cue(bt, 'thud', 0.5); cue(wk, 'sparkle', 0.5);
    return (lt) => {
      card('4  onSubmit goes on the form', 960, 210, null, pop(lt, 0.1), C.red, 1000);
      ed([{ s: '<form onSubmit={handleSubmit}>', hl: 1 }], { x: 160, y: 285, w: 1600, h: 180, tabs: ['right'], fs: 44, cursor: false, a: pop(lt, Math.min(f, 0.6)) }); tick(1710, 375, 1.1, pop(lt, f + 0.3));
      ed([{ s: '<button onSubmit={handleSubmit}>', hl: 1, red: true }], { x: 160, y: 490, w: 1600, h: 180, tabs: ['wrong'], fs: 44, cursor: false, a: pop(lt, bt) }); cross(1710, 580, 1.1, pop(lt, bt + 0.3));
      R.keycap(RC - 250, 760, 'Enter', 1.2, clamp(pop(lt, en))); chip('works too', RC + 20, 760, 46, C.leaf, C.white, pop(lt, wk)); tick(RC + 240, 760, 1, pop(lt, wk + 0.2));
    };
  });

  // ---------------- Recap ----------------
  scene(41, { man: pt }, (w, st, cue) => {
    const a = w('recap'), v = w('value'), c = w('change'); cue(v, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => { bigText('RECAP', RC, 230, 120, C.yellow, -0.03, pop(lt, a)); card('controlled input', RC, 410, 1, pop(lt, a + 0.4)); card('value + onChange', RC, 570, 2, pop(lt, v), C.cyan); };
  });
  scene(42, { man: pt }, (w, st, cue) => {
    const e = w('event'), t = w('target'), p = w('pass'), r = w('redraws'); cue(t, 'pop', 0.5); cue(p, 'pop', 0.5); cue(r, 'pop', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1); card('controlled input', RC, 410, 1, 1); card('value + onChange', RC, 570, 2, 1, C.cyan);
      card('e.target.value = the text', RC, 570 + 0, null, 0); card('set function, React redraws', RC, 730, 3, pop(lt, p), C.leaf);
      chip('e.target.value', RC, 810, 38, C.ink, C.yellow, pop(lt, t));
    };
  });
  scene(43, { man: pt }, (w, st, cue) => {
    const s = w('submit'), p = w('prevent'), c = w('check'), e = w('error'); [s, p, c, e].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1);
      card('onSubmit on the form', RC, 400, 1, pop(lt, s), C.shirt); card('e.preventDefault()', RC, 540, 2, pop(lt, p), C.pink);
      card('check the values', RC, 680, 3, pop(lt, c), C.cyan); card('set an error message', RC, 820, 4, pop(lt, e), C.red);
    };
  });
  scene(44, { man: pt }, (w, st, cue) => {
    const a = w('next'), h = w('hide'), cr = w('conditional'), m = w('modal'), f = w('faq'), t = w('tabs'); cue(h, 'slam', 0.4); [cr, m, f, t].forEach((x) => cue(x, 'pop', 0.5));
    return (lt) => {
      chip('NEXT EPISODE', RC, 200, 40, C.ink, C.white, pop(lt, a)); bigText('SHOW & HIDE', RC, 320, 120, C.yellow, -0.03, pop(lt, Math.min(h, a + 0.5)));
      if (lt < m - 0.1) chip('CONDITIONAL RENDERING', RC, 580, 56, C.ink, C.yellow, pop(lt, cr));
      const box = (x, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(x - 175, 430, 350, 330, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); fn(x); ctx.restore(); chip(lab, x, 810, 34, C.ink, C.white, s); };
      box(RC - 400, pop(lt, m), 'Modal', (x) => { ctx.save(); rr(x - 140, 470, 280, 250, 12); ctx.fillStyle = '#555555'; ctx.fill(); rr(x - 95, 520, 190, 140, 12); ctx.fillStyle = C.white; ctx.fill(); ctx.restore(); R.htmlButton(x, 620, { style: 1, label: 'OK', s: 0.6 }); });
      box(RC, pop(lt, f), 'FAQ accordion', (x) => { [0, 1, 2].forEach((i) => { rr(x - 140, 480 + i * 80, 280, 60, 10); ctx.fillStyle = i === 0 ? C.sky : '#EEEEEE'; ctx.fill(); txt(i === 0 ? '-' : '+', x + 110, 510 + i * 80, 40, C.ink, { w: 800 }); }); });
      box(RC + 400, pop(lt, t), 'Tabs', (x) => { ['A', 'B', 'C'].forEach((l, i) => { rr(x - 140 + i * 95, 480, 90, 56, 10); ctx.fillStyle = i === 1 ? C.yellow : '#EEEEEE'; ctx.fill(); txt(l, x - 95 + i * 95, 510, 30, C.ink, { w: 800 }); }); rr(x - 140, 550, 280, 170, 10); ctx.fillStyle = '#F4F4F4'; ctx.fill(); });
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

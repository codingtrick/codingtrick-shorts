// React in 5 Minutes · Episode 1: components, props, a product card and lists with map. One scene per narration line.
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
  const N = R.NAMED;

  const BTN1 = ['function Button() {', '  return <button>Click me</button>;', '}', '', 'export default Button;'];
  const BTNP = ['function Button({ text, color }) {', '  return (', '    <button style={{ background: color }}>', '      {text}', '    </button>', '  );', '}', '', 'export default Button;'];
  const APP_TOP = ["import Button from './Button';", '', 'function App() {', '  return (', '    <div>'];
  const APP_END = ['    </div>', '  );', '}'];
  const PROPS3 = [['Buy now', 'lightgreen'], ['Cancel', 'salmon'], ['Sign up', 'skyblue']];
  const CARD = ["import Button from './Button';", "import './ProductCard.css';", '', 'function ProductCard({ name, price }) {', '  return (', '    <div className="card">',
    '      <h3>{name}</h3>', '      <p>₹{price}</p>', '      <Button text="Add to cart" color="gold" />', '    </div>', '  );', '}', '', 'export default ProductCard;'];
  const CSS = ['.card {', '  border: 2px solid #ddd;', '  border-radius: 12px;', '  padding: 16px;', '}'];
  const ARR = ["import ProductCard from './ProductCard';", '', 'const products = [', "  { id: 1, name: 'Shoes', price: 999 },", "  { id: 2, name: 'Watch', price: 1499 },", "  { id: 3, name: 'Bag', price: 799 },", '];'];
  const ARR4 = "  { id: 4, name: 'Phone', price: 9999 },";
  const MAP = ['function App() {', '  return (', '    <div>', '      {products.map((p) => (', '        <ProductCard key={p.id}', '          name={p.name} price={p.price} />', '      ))}', '    </div>', '  );', '}'];
  const PRODUCTS = [['Shoes', 999], ['Watch', 1499], ['Bag', 799], ['Phone', 9999]];

  const ed = (lines, o = {}) => R.editor(o.x ?? EX, o.y ?? EY, o.w ?? EW, o.h ?? EH, lines, { fs: 34, ...o });
  const br = (fn, o = {}) => R.browser(o.x ?? BX, o.y ?? BY, o.w ?? BW, o.h ?? BH, fn, o);
  const buttons3 = (lt, o = {}) => (cx, top, ww, hh) => [0, 1, 2].forEach((i) => R.htmlButton(cx, top + hh * (0.22 + i * 0.25), {
    s: 1.5 * (o.pop ? o.pop(i) : 1), ...(o.props ? { bgk: 1, text: 0, round: 0, col: N[PROPS3[i][1]], label: PROPS3[i][0] } : {}) }));
  const cards = (n, o = {}) => (cx, top, ww, hh) => {
    const s = Math.min(1, (ww - 40) / (n * 260)); for (let i = 0; i < n; i++) R.productCard(cx + (i - (n - 1) / 2) * 260 * s, top + hh / 2, { name: PRODUCTS[i][0], price: PRODUCTS[i][1], s: s * (o.pop ? o.pop(i) : 1), border: o.border ?? 1, btn: o.btn ?? 1 });
  };

  // ---------------- Intro ----------------
  scene(0, { man: (lt) => ({ arm: lt < 1.8 ? M.wave : M.hip, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const b = w('pieces'); cue(0.3, 'pop'); [0, 1, 2].forEach((i) => cue(b + i * 0.15, 'pop', 0.4));
    return (lt) => {
      bigText('REACT', RC, 300, 210, C.cyan, -0.03, eob(seg(lt, 0.1, 0.5)));
      chip('IN 5 MINUTES', RC, 470, 46, C.ink, C.white, pop(lt, 0.6));
      [0, 1, 2].forEach((i) => { const s = pop(lt, b + i * 0.15); if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); ctx.translate(RC - 270 + i * 270, 690); ctx.scale(s, s);
        rr(-120, -95, 240, 190, 22); ctx.fillStyle = [C.shirt, C.pink, C.leaf][i]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
        txt(['Navbar', 'Card', 'Button'][i], RC - 270 + i * 270, 695, 40, C.white, { sc: s }); });
    };
  });
  scene(1, { man: (lt) => ({ arm: M.point, finger: 0.4, mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('components'); cue(a, 'boing', 0.5);
    return (lt) => {
      [0, 1, 2].forEach((i) => { ctx.save(); rr(RC - 390 + i * 270, 280, 240, 190, 22); ctx.fillStyle = [C.shirt, C.pink, C.leaf][i]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); txt(['Navbar', 'Card', 'Button'][i], RC - 270 + i * 270, 380, 40, C.white, {}); });
      bigText('COMPONENTS', RC, 640, 150, C.yellow, -0.03, pop(lt, a));
    };
  });
  scene(2, { man: pt }, (w, st, cue) => {
    const t = w('three'), a = w('button'), b = w('card'), c = w('list'); cue(t, 'pop', 0.5); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'sparkle', 0.5);
    return (lt) => {
      chip('TODAY YOU BUILD 3 THINGS', RC, 200, 44, C.ink, C.yellow, pop(lt, t));
      const box = (i, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(RC - 420 + i * 290 - 125, 330, 250, 380, 24); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); fn(RC - 420 + i * 290, s); chip(lab, RC - 420 + i * 290, 770, 34, C.ink, C.white, s); };
      box(0, pop(lt, a), '1  Button', (x, s) => R.htmlButton(x, 520, { style: 1, s: s }));
      box(1, pop(lt, b), '2  Card', (x, s) => R.productCard(x, 520, { s: 0.75 * s }));
      box(2, pop(lt, c), '3  List', (x, s) => [0, 1, 2].forEach((i) => R.productCard(x - 70 + i * 70, 470 + i * 50, { s: 0.42 * s, name: PRODUCTS[i][0], price: PRODUCTS[i][1] })));
    };
  });
  scene(3, { man: (lt) => ({ arm: M.point, finger: 0.3, mouth: 'grin', brow: 0.6 }) }, (w, st, cue) => {
    const a = w('experience'), h = w('html'), b = w('build'); cue(a, 'pop', 0.5); cue(h, 'pop', 0.5); cue(b, 'boing', 0.4);
    return (lt) => {
      if (lt < b - 0.2) { chip('NO EXPERIENCE NEEDED', RC, 400, 52, C.ink, C.white, pop(lt, a)); chip('just a little HTML', RC, 560, 46, C.pink, C.white, pop(lt, h)); }
      else bigText("LET'S BUILD IT", RC, 520, 150, C.yellow, 0.03, eob(seg(lt, b - 0.2, b + 0.2)));
    };
  });

  // ---------------- Setup ----------------
  scene(4, { man: pt }, (w, st, cue) => {
    const a = w('node'); cue(a, 'pop', 0.6);
    return (lt) => {
      ctx.save(); const s = pop(lt, a); ctx.translate(RC, 470); ctx.scale(s, s);
      rr(-300, -170, 600, 340, 26); ctx.fillStyle = C.navy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
      rr(-360, 170, 720, 40, 14); ctx.fillStyle = '#9AA7B4'; ctx.fill(); ctx.stroke();
      txt('Node.js', 0, -20, 90, C.leaf, {}); ctx.restore();
      chip('INSTALLED', RC, 800, 46, C.leaf, C.white, pop(lt, a + 0.5)); tick(RC + 230, 800, 1, pop(lt, a + 0.7));
    };
  });
  scene(5, {}, (w, st, cue) => {
    const a = w('terminal'), b = w('npm'), c = w('react'); typing(cue, b, b + 1.4); cue(c, 'pop', 0.6);
    return (lt) => {
      const on = lt > c - 1.6;
      R.terminal(260, 210, 1400, 640, [
        { s: '$ npm create vite@latest', p: ty(lt, b, b + 1.4) },
        { s: '? Select a framework:', p: on ? 1 : 0, col: '#4FD1E8' },
        { s: '    Vanilla', p: on ? 1 : 0, col: '#888' }, { s: '    Vue', p: on ? 1 : 0, col: '#888' },
        { s: '  > React', p: on ? 1 : 0, col: lt > c ? '#FFD43B' : '#BBB', bg: lt > c ? '#FFD43B' : null },
        { s: '    Svelte', p: on ? 1 : 0, col: '#888' },
      ], { a: pop(lt, Math.max(0, a - 0.3)), fs: 44 });
      chip('PICK REACT', 1350, 650, 44, C.yellow, C.ink, pop(lt, c));
    };
  });
  scene(6, {}, (w, st, cue) => {
    const a = w('install'), b = w('dev'), c = w('browser'); typing(cue, a - 0.5, a + 0.4); typing(cue, b - 0.7, b + 0.2); cue(c, 'pop', 0.6);
    return (lt) => {
      const sh = eio(seg(lt, c - 0.5, c + 0.1));
      R.terminal(lerp(260, 70, sh), 210, lerp(1400, 900, sh), 640, [
        { s: '$ npm install', p: ty(lt, a - 0.5, a + 0.3) }, { s: 'added 200+ packages', p: lt > a + 0.6 ? 1 : 0, col: '#888' },
        { s: '$ npm run dev', p: ty(lt, b - 0.7, b + 0.1) }, { s: 'Local: localhost:5173', p: lt > b + 0.4 ? 1 : 0, col: C.leaf },
      ], { fs: 40 });
      br((cx, top, ww, hh) => { txt('Your React app', cx, top + hh * 0.4, 56, C.ink, {}); txt('is running!', cx, top + hh * 0.56, 56, C.shirt, {}); }, { x: BX + 20, y: BY + 40, w: BW - 20, h: 600, a: pop(lt, c - 0.2), sc: pop(lt, c - 0.2) });
    };
  });

  // ---------------- What is a component ----------------
  const shop = (hi) => (lt) => R.browser(560, 170, 1300, 700, (cx, top, ww, hh) => R.shopPage(cx, top, ww, hh, hi(lt), lt), { url: 'shopkart.com' });
  scene(7, {}, (w, st, cue) => {
    const b = w('same'); cue(b, 'pop', 0.5);
    const d = shop((lt) => ({ btn: fade(lt, b, 0.3) }));
    return (lt) => { Q.presenter({ arm: M.point, finger: 0.4, mouth: 'smile', look: 1 }); d(lt); chip('SAME PIECES', 1210, 905, 40, C.red, C.white, pop(lt, b)); };
  });
  scene(8, {}, (w, st, cue) => {
    const a = w('buttons'), b = w('product'), c = w('menus'), d0 = w('shape'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    const d = shop((lt) => ({ btn: lt > a && lt < b ? 1 : 0, card: lt > b && lt < c ? 1 : 0, nav: lt > c && lt < d0 ? 1 : 0 }));
    return (lt) => {
      Q.presenter({ arm: M.hip, mouth: 'smile', look: 1 }); d(lt);
      chip(lt < b ? 'BUTTONS' : lt < c ? 'CARDS' : lt < d0 ? 'MENUS' : 'SAME SHAPE · DIFFERENT CONTENT', 1210, 905, 42, C.red, C.white, pop(lt, a));
    };
  });
  scene(9, { man: (lt) => man({ look: 1 }) }, (w, st, cue) => {
    const a = w('copy'), b = w('change'), c = w('fix'); for (let i = 0; i < 5; i++) { cue(a + i * 0.3, 'plop', 0.4); cue(c + i * 0.25, 'thud', 0.3); }
    return (lt) => {
      ed([0, 1, 2, 3, 4].map((i) => ({ s: '<button class="btn">Buy now</button>', h: lt > a + i * 0.3 ? eo(seg(lt, a + i * 0.3, a + i * 0.3 + 0.2)) : 0, hl: lt > c + i * 0.25 ? 1 : 0, red: true })), { x: 600, y: 200, w: 1180, h: 600, tabs: ['index.html'] });
      for (let i = 0; i < 5; i++) cross(1720, 315 + i * 54.4, 0.7, pop(lt, c + i * 0.25));
      chip(lt < b ? 'COPY + PASTE' : 'FIX EVERY COPY BY HAND', RC + 30, 870, 44, lt < b ? C.ink : C.red, lt < b ? C.yellow : C.white, pop(lt, a));
    };
  });
  scene(10, { man: pt }, (w, st, cue) => {
    const a = w('once'), b = w('name'), c = w('reuse'); cue(a, 'pop', 0.6); cue(c, 'sparkle', 0.4);
    return (lt) => {
      R.compBox(RC, 310, 'Button', pop(lt, a)); chip('WRITE ONCE', RC, 180, 40, C.ink, C.white, pop(lt, a));
      chip('give it a name', RC + 370, 310, 34, C.yellow, C.ink, pop(lt, b));
      [-1, 0, 1].forEach((d, i) => { const p = seg(lt, c + i * 0.2, c + i * 0.2 + 0.4); R.arrowTo(RC, 400, RC + d * 340, 610, eo(p), C.ink, 7); R.htmlButton(RC + d * 340, 680, { style: 1, s: 1.2 * pop(lt, c + i * 0.2 + 0.3) }); });
      chip('REUSE ANYWHERE', RC, 830, 44, C.leaf, C.white, pop(lt, c + 0.8));
    };
  });
  scene(11, { man: man({ mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('cutter'), b = w('cookies'); cue(a, 'pop', 0.6); for (let i = 0; i < 4; i++) cue(b - 0.6 + i * 0.35, 'plop', 0.5);
    return (lt) => {
      const stamp = (i) => b - 0.6 + i * 0.35;
      let cx = RC - 300, cy = 330; for (let i = 0; i < 4; i++) if (lt > stamp(i) - 0.25) { cx = RC - 300 + i * 200; cy = 330 + 220 * Math.sin(Math.PI * seg(lt, stamp(i) - 0.25, stamp(i) + 0.05)); }
      for (let i = 0; i < 4; i++) R.cookie(RC - 300 + i * 200, 590, 0.8 * pop(lt, stamp(i)));
      R.cutter(cx, cy, 0.8, pop(lt, a));
      chip('ONE CUTTER = ONE COMPONENT', RC, 180, 38, C.ink, C.white, pop(lt, a));
      chip('MANY COOKIES = MANY BUTTONS', RC, 800, 42, C.ink, C.yellow, pop(lt, b));
    };
  });

  // ---------------- Your first component ----------------
  scene(12, { man: pt }, (w, st, cue) => {
    const a = w('component'), b = w('javascript'); cue(b, 'pop', 0.6);
    return (lt) => {
      R.compBox(RC - 270, 470, 'Button', pop(lt, a)); txt('=', RC, 470, 120, C.ink, { a: pop(lt, b) });
      ed([{ s: 'function Button() {' }, { s: '}' }], { x: RC + 50, y: 360, w: 560, h: 230, tabs: ['JS'], a: pop(lt, b), cursor: false });
      chip('JUST A FUNCTION', RC, 760, 52, C.ink, C.yellow, pop(lt, b + 0.3));
    };
  });
  const btnEd = (o) => ed([
    { s: BTN1[0], p: o.l0 ?? 1, hl: o.hl === 0 }, { s: BTN1[1], p: o.l1 ?? 1, h: (o.l1 ?? 1) > 0 ? 1 : 0, hl: o.hl === 1 },
    { s: BTN1[2], p: o.l2 ?? 1, h: (o.l2 ?? 1) > 0 ? 1 : 0 }, { s: '', h: (o.l4 ?? 1) > 0 ? 1 : 0 },
    { s: BTN1[4], p: o.l4 ?? 1, h: (o.l4 ?? 1) > 0 ? 1 : 0, hl: o.hl === 4 }], { tabs: ['Button.jsx'], a: o.a });
  scene(13, {}, (w, st, cue) => {
    const a = w('file'), b = w('function'), c = w('capital'); cue(a, 'pop', 0.6); typing(cue, b, b + 1.5); cue(c, 'pop', 0.6);
    return (lt) => {
      btnEd({ a: pop(lt, a - 0.3), l0: ty(lt, b, b + 1.4), l1: 0, l2: ty(lt, b + 1.4, b + 1.6), l4: 0, hl: lt > c ? 0 : -1 });
      chip('NEW FILE: Button.jsx', BC, 330, 44, C.ink, C.white, pop(lt, a));
      chip('a function = a component', BC, 500, 40, C.cyan, C.navy, pop(lt, b + 1));
      ctx.save(); const s = pop(lt, c); ctx.globalAlpha = clamp(s); bigText('B', BC - 120, 690, 140, C.yellow, 0, s); ctx.restore(); chip('CAPITAL B', BC + 90, 690, 44, C.yellow, C.ink, s);
    };
  });
  scene(14, {}, (w, st, cue) => {
    const a = w('return'), c = w('click'); typing(cue, a, c + 0.9);
    return (lt) => {
      btnEd({ l1: ty(lt, a, c + 0.8), l4: 0, hl: lt > c + 0.8 ? 1 : -1 });
      br((cx, top, ww, hh) => { txt('what shows', cx, top + hh * 0.3, 44, '#999', { w: 700 }); txt('on the screen', cx, top + hh * 0.38, 44, '#999', { w: 700 }); R.htmlButton(cx, top + hh * 0.6, { s: 1.6 * pop(lt, c + 0.6) }); }, { a: pop(lt, a) });
    };
  });
  scene(15, {}, (w, st, cue) => {
    const b = w('called'), c = w('turns'); cue(b, 'pop', 0.6); cue(c, 'zip', 0.5);
    return (lt) => {
      btnEd({ l4: 0, hl: 1 });
      const p = pop(lt, b); chip('JSX', BC, 250, 70, C.cyan, C.navy, p);
      ed([{ s: '<button>Click me</button>' }], { x: BX + 40, y: 320, w: BW - 80, h: 160, tabs: ['JSX'], a: p, cursor: false });
      R.arrowTo(BC, 500, BC, 590, eo(seg(lt, c, c + 0.4)), C.ink, 9);
      chip('REAL HTML', BC - 200, 545, 34, C.yellow, C.ink, pop(lt, c + 0.2));
      br((cx, top, ww, hh) => R.htmlButton(cx, top + hh / 2, { s: 1.3 }), { x: BX + 120, y: 610, w: BW - 240, h: 250, a: pop(lt, c + 0.4) });
    };
  });
  scene(16, {}, (w, st, cue) => {
    const a = w('export'), b = w('other'); typing(cue, a, a + 1.3); cue(b, 'pop', 0.5);
    return (lt) => {
      btnEd({ l4: ty(lt, a, a + 1.3), hl: lt > a + 1.3 ? 4 : -1 });
      chip('export default', BC, 360, 52, C.pink, C.white, pop(lt, a + 0.6));
      chip('so other files can use it', BC, 520, 38, C.ink, C.white, pop(lt, b));
    };
  });

  // ---------------- Use it in your app ----------------
  const APP = (o) => [
    { s: APP_TOP[0], p: o.imp ?? 1, h: (o.imp ?? 1) > 0 ? 1 : 0, hl: o.hl === 'imp' }, { s: '', h: (o.imp ?? 1) > 0 ? 1 : 0 },
    { s: APP_TOP[2] }, { s: APP_TOP[3] }, { s: APP_TOP[4] },
    { s: '      <Button />', p: o.b1 ?? 1, h: (o.b1 ?? 1) > 0 ? 1 : 0, hl: o.hl === 'b' },
    { s: '      <Button />', p: o.b2 ?? 1, h: o.b2 ?? 1, hl: o.hl === 'b' && (o.b2 ?? 1) > 0 },
    { s: '      <Button />', p: o.b3 ?? 1, h: o.b3 ?? 1, hl: o.hl === 'b' && (o.b3 ?? 1) > 0 },
    ...APP_END.map((s) => ({ s }))];
  const appEd = (o) => ed(APP(o), { tabs: ['App.jsx', 'Button.jsx'], a: o.a });
  scene(17, {}, (w, st, cue) => {
    const a = w('app'), b = w('main'); cue(a, 'pop', 0.6);
    return (lt) => { appEd({ imp: 0, b1: 0, b2: 0, b3: 0, a: pop(lt, a - 0.2) }); chip('App.jsx', BC, 400, 60, C.ink, C.white, pop(lt, a)); chip('the MAIN component', BC, 540, 42, C.cyan, C.navy, pop(lt, b)); };
  });
  scene(18, {}, (w, st, cue) => {
    const a = w('import'), b = w('file'); typing(cue, a - 0.2, a + 1.6);
    return (lt) => { appEd({ imp: ty(lt, a - 0.2, a + 1.6), b1: 0, b2: 0, b3: 0, hl: lt > a + 1.6 ? 'imp' : '' }); chip('import', BC, 400, 60, C.pink, C.white, pop(lt, a)); chip("from './Button'", BC, 540, 42, C.ink, C.white, pop(lt, b)); };
  });
  scene(19, {}, (w, st, cue) => {
    const a = w('html'), b = w('capital'), c = w('slash'); typing(cue, a - 0.3, a + 0.6);
    return (lt) => {
      appEd({ b1: ty(lt, a - 0.3, a + 0.6), b2: 0, b3: 0, hl: lt > a + 0.6 ? 'b' : '' });
      ed([{ s: '<Button />' }], { x: BX + 90, y: 300, w: BW - 180, h: 170, tabs: ['like a tag'], fs: 60, cursor: false, a: pop(lt, a) });
      chip('capital B', BX + 250, 570, 40, C.yellow, C.ink, pop(lt, b)); chip('slash at the end', BX + BW - 230, 570, 40, C.yellow, C.ink, pop(lt, c));
    };
  });
  scene(20, {}, (w, st, cue) => {
    const a = w('save'), b = w('there'); cue(b, 'sparkle', 0.5);
    return (lt) => {
      appEd({ b2: 0, b3: 0 }); chip('Ctrl + S', EX + EW / 2, 820, 40, C.ink, C.white, pop(lt, a));
      br((cx, top, ww, hh) => R.htmlButton(cx, top + hh / 2, { s: 2 * pop(lt, b) }));
    };
  });
  scene(21, {}, (w, st, cue) => {
    const a = w('copy'), b = w('three'), c = w('one'); cue(a + 0.5, 'plop', 0.5); cue(a + 0.9, 'plop', 0.5); [1, 2].forEach((i) => cue(b + i * 0.2, 'pop', 0.5));
    return (lt) => {
      appEd({ b2: seg(lt, a + 0.4, a + 0.6), b3: seg(lt, a + 0.8, a + 1.0), hl: lt > a ? 'b' : '' });
      br(buttons3(lt, { pop: (i) => (i === 0 ? 1 : pop(lt, b + i * 0.2)) }));
      chip('3 BUTTONS · 1 COMPONENT', BC, 800, 40, C.leaf, C.white, pop(lt, c));
    };
  });

  // ---------------- Props ----------------
  scene(22, { man: man({ look: 1, brow: 0.4, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('problem'), b = w('same'); cue(a, 'thud', 0.5); cue(b, 'boing', 0.4);
    return (lt) => {
      chip('PROBLEM', RC, 230, 50, C.red, C.white, pop(lt, a));
      [0, 1, 2].forEach((i) => R.htmlButton(RC - 300 + i * 300, 450, { s: 1.4 }));
      chip('ALL SAY "Click me"', RC, 640, 46, C.ink, C.white, pop(lt, b)); K.qmark(RC, 800, 0.7, pop(lt, b + 0.3));
    };
  });
  scene(23, { man: pt }, (w, st, cue) => {
    const a = w('props'), b = w('arguments'); cue(a, 'slam', 0.4); cue(b, 'pop', 0.5);
    return (lt) => {
      bigText('PROPS', RC, 280, 170, C.yellow, -0.03, pop(lt, a));
      ed([{ s: 'greet("Asha")' }, { s: 'greet("Ravi")' }], { x: RC - 480, y: 430, w: 440, h: 230, tabs: ['function'], fs: 40, cursor: false, a: pop(lt, b) });
      ed([{ s: '<Button text="Buy" />' }, { s: '<Button text="Cancel" />' }], { x: RC + 20, y: 430, w: 480, h: 230, tabs: ['component'], fs: 40, cursor: false, a: pop(lt, b + 0.5) });
      chip('props = arguments for components', RC, 760, 40, C.ink, C.white, pop(lt, b + 0.8));
    };
  });
  const btnP = (o) => ed(BTNP.map((s, i) => ({ s, hl: o.hl?.includes(i) })), { tabs: ['Button.jsx'], cursor: false });
  scene(24, {}, (w, st, cue) => {
    const a = w('two'), b = w('text'), c = w('color'); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      ed([{ s: lt > a ? BTNP[0] : BTN1[0], hl: lt > a }, { s: BTN1[1] }, { s: '}' }, { s: '' }, { s: BTN1[4] }], { tabs: ['Button.jsx'], cursor: false });
      chip('{ text, color }', BC, 330, 52, C.ink, C.yellow, pop(lt, a));
      chip('text', BC - 140, 500, 48, C.shirt, C.white, pop(lt, b)); chip('color', BC + 140, 500, 48, C.pink, C.white, pop(lt, c));
    };
  });
  scene(25, {}, (w, st, cue) => {
    const a = w('curly'), b = w('javascript'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      btnP({ hl: lt > a ? [3] : [] });
      bigText('{ text }', BC, 340, 110, C.cyan, 0, pop(lt, a));
      chip('{ } = run this as JavaScript', BC, 520, 40, C.ink, C.white, pop(lt, b));
    };
  });
  scene(26, {}, (w, st, cue) => {
    const a = w('background'), b = w('style'), c = w('double'); cue(a, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      btnP({ hl: lt > a ? [2] : [] });
      chip('background = color', BC, 300, 44, C.pink, C.white, pop(lt, a));
      ed([{ s: 'style={{ background: color }}' }], { x: BX + 20, y: 380, w: BW - 40, h: 160, tabs: ['style'], fs: 40, cursor: false, a: pop(lt, b) });
      chip('outer { } = JavaScript', BC, 620, 36, C.ink, C.white, pop(lt, c)); chip('inner { } = style object', BC, 720, 36, C.cyan, C.navy, pop(lt, c + 0.4));
    };
  });
  scene(27, {}, (w, st, cue) => {
    const a = w('buy'), b = w('cancel'), c = w('sign'); [a, b, c].forEach((t) => typing(cue, t - 0.4, t + 0.5));
    const ts = [a, b, c];
    return (lt) => {
      ed([...APP_TOP.map((s) => ({ s })), ...PROPS3.map(([t, col], i) => ({ s: `      <Button text="${t}" color="${col}" />`, p: ty(lt, ts[i] - 0.4, ts[i] + 0.5), h: lt > ts[i] - 0.45 ? 1 : 0, hl: lt > ts[i] + 0.5 })), ...APP_END.map((s) => ({ s }))], { tabs: ['App.jsx', 'Button.jsx'], fs: 30 });
      br((cx, top, ww, hh) => PROPS3.forEach(([t, col], i) => R.htmlButton(cx, top + hh * (0.22 + i * 0.25), { s: 1.5 * pop(lt, ts[i] + 0.5), bgk: 1, text: 0, round: 0, col: N[col], label: t })));
    };
  });
  scene(28, { man: man({ mouth: 'grin', brow: 0.5 }) }, (w, st, cue) => {
    const a = w('same'), b = w('power'); cue(a, 'pop', 0.5); cue(b, 'sparkle', 0.5);
    return (lt) => {
      R.compBox(RC, 280, 'Button', pop(lt, a));
      PROPS3.forEach(([t, col], i) => { R.arrowTo(RC, 370, RC - 330 + i * 330, 500, eo(seg(lt, a + 0.3, a + 0.7)), C.ink, 6); R.htmlButton(RC - 330 + i * 330, 560, { bgk: 1, text: 0, round: 0, col: N[col], label: t, s: 1.2 * pop(lt, a + 0.5 + i * 0.12) }); });
      bigText('THE POWER OF PROPS', RC, 760, 90, C.yellow, -0.02, pop(lt, b));
    };
  });

  // ---------------- Product card ----------------
  scene(29, { man: pt }, (w, st, cue) => {
    const a = w('bigger'), b = w('card'); cue(b, 'pop', 0.6);
    return (lt) => { chip('SOMETHING BIGGER', RC, 220, 46, C.ink, C.white, pop(lt, a)); R.productCard(RC, 520, { s: 1.5 * pop(lt, b) }); };
  });
  const cardEd = (o) => ed(CARD.map((s, i) => ({ s, p: o.p?.[i] ?? 1, h: (o.p?.[i] ?? 1) > 0 ? 1 : 0, hl: o.hl?.includes(i) })), { tabs: ['ProductCard.jsx', 'ProductCard.css'], fs: 30, cursor: !!o.cur });
  scene(30, {}, (w, st, cue) => {
    const a = w('create'), b = w('name'), c = w('price'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      cardEd({ p: { 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 4: 1 }, hl: lt > b ? [3] : [] });
      chip('ProductCard.jsx', BC, 330, 48, C.ink, C.white, pop(lt, a));
      chip('name', BC - 120, 500, 48, C.shirt, C.white, pop(lt, b)); chip('price', BC + 120, 500, 48, C.pink, C.white, pop(lt, c));
    };
  });
  scene(31, {}, (w, st, cue) => {
    const a = w('div'), b = w('heading'), c = w('price'); typing(cue, a - 0.3, a + 0.4); typing(cue, b - 0.4, b + 0.4); typing(cue, c - 0.3, c + 0.4);
    return (lt) => {
      cardEd({ p: { 5: ty(lt, a - 0.3, a + 0.4), 9: ty(lt, a - 0.3, a + 0.4), 6: ty(lt, b - 0.4, b + 0.4), 7: ty(lt, c - 0.3, c + 0.4), 8: 0 }, cur: true });
      br((cx, top, ww, hh) => R.productCard(cx, top + hh / 2, { s: 1.6, border: 0, btn: 0, name: lt > b ? 'Shoes' : ' ', price: lt > c ? 999 : '' }));
    };
  });
  scene(32, {}, (w, st, cue) => {
    const a = w('button'), b = w('components'); typing(cue, a - 0.3, a + 0.8); cue(b, 'sparkle', 0.5);
    return (lt) => {
      cardEd({ p: { 8: ty(lt, a - 0.3, a + 0.8) }, hl: lt > a + 0.8 ? [8] : [], cur: true });
      br((cx, top, ww, hh) => R.productCard(cx, top + hh * 0.45, { s: 1.6, border: 0, btn: pop(lt, a + 0.8) }));
      chip('component inside a component', BC, 800, 36, C.leaf, C.white, pop(lt, b));
    };
  });
  scene(33, {}, (w, st, cue) => {
    const a = w('css'), b = w('ready'); typing(cue, a, a + 1.2); cue(b, 'sparkle', 0.5);
    return (lt) => {
      ed(CSS.map((s, i) => ({ s, p: i === 0 || i === 4 ? 1 : ty(lt, a + (i - 1) * 0.4, a + i * 0.4) })), { tabs: ['ProductCard.jsx', 'ProductCard.css'], active: 1, lang: 'css', fs: 40 });
      br((cx, top, ww, hh) => R.productCard(cx, top + hh * 0.45, { s: 1.6, border: eo(seg(lt, a + 0.4, a + 1.2)) }));
      chip('CARD READY', BC, 800, 42, C.leaf, C.white, pop(lt, b)); tick(BC + 190, 800, 1, pop(lt, b + 0.2));
    };
  });

  // ---------------- Lists with map ----------------
  scene(34, { man: man({ look: 1, frown: true, mouth: 'flat' }) }, (w, st, cue) => {
    const a = w('many'), b = w('slow'); for (let i = 0; i < 8; i++) cue(a + i * 0.12, 'plop', 0.25); cue(b, 'thud', 0.5);
    return (lt) => {
      for (let i = 0; i < 8; i++) R.productCard(RC - 420 + (i % 4) * 280, 380 + Math.floor(i / 4) * 330, { s: 0.85 * pop(lt, a + i * 0.12), name: PRODUCTS[i % 4][0], price: PRODUCTS[i % 4][1] });
      chip('BY HAND = SLOW', RC, 880, 46, C.red, C.white, pop(lt, b));
    };
  });
  scene(35, {}, (w, st, cue) => {
    const a = w('array'), b = w('id'), c = w('name'), d = w('price'); typing(cue, a, a + 1.8);
    return (lt) => {
      ed(ARR.map((s, i) => ({ s, p: i >= 2 ? ty(lt, a - 0.2 + (i - 2) * 0.35, a + 0.15 + (i - 2) * 0.35) : 1, h: i >= 2 && lt < a - 0.2 + (i - 2) * 0.35 ? 0 : 1 })), { x: 70, w: 1180, tabs: ['App.jsx'], fs: 40 });
      chip('ARRAY', 1560, 300, 56, C.ink, C.yellow, pop(lt, a));
      chip('id', 1560, 460, 46, C.shirt, C.white, pop(lt, b)); chip('name', 1560, 580, 46, C.pink, C.white, pop(lt, c)); chip('price', 1560, 700, 46, C.leaf, C.white, pop(lt, d));
    };
  });
  const mapEd = (o) => ed(MAP.map((s, i) => ({ s, hl: o.hl?.includes(i), p: o.p?.[i] ?? 1, h: (o.p?.[i] ?? 1) > 0 ? 1 : 0 })), { tabs: ['App.jsx'], start: 9, fs: 34, cursor: !!o.cur, ...(o.e || {}) });
  scene(36, {}, (w, st, cue) => {
    const a = w('map'); typing(cue, a - 0.6, a + 0.4);
    return (lt) => {
      mapEd({ p: { 3: ty(lt, a - 0.6, a + 0.4), 4: 0, 5: 0, 6: lt > a + 0.4 ? 1 : 0 }, hl: lt > a + 0.4 ? [3] : [], cur: true });
      bigText('.map()', BC, 420, 150, C.yellow, -0.03, pop(lt, a));
    };
  });
  scene(37, {}, (w, st, cue) => {
    const a = w('goes'), b = w('each'), c = w('returns'); [0, 1, 2].forEach((i) => cue(c + 0.3 + i * 0.35, 'pop', 0.5)); typing(cue, b, c + 0.3);
    return (lt) => {
      mapEd({ p: { 4: ty(lt, b, c + 0.3), 5: ty(lt, b, c + 0.3) }, hl: lt > c ? [4, 5] : [3], cur: true });
      const go = seg(lt, a, b + 0.3); if (go > 0 && go < 1) { const k = Math.min(2, Math.floor(go * 3)); chip(PRODUCTS[k][0], BC, 260, 40, C.ink, C.yellow, 1); }
      br(cards(3, { pop: (i) => pop(lt, c + 0.3 + i * 0.35) }), { y: 330, h: 540 });
    };
  });
  scene(38, {}, (w, st, cue) => {
    const a = w('key'), b = w('track'); cue(a, 'pop', 0.5);
    return (lt) => {
      mapEd({ hl: lt > a ? [4] : [] });
      chip('key={p.id}', BC, 300, 52, C.ink, C.yellow, pop(lt, a));
      [0, 1, 2].forEach((i) => chip('key ' + (i + 1), BC - 250 + i * 250, 470, 38, C.shirt, C.white, pop(lt, b + i * 0.15)));
      chip('React tracks each item', BC, 620, 40, C.ink, C.white, pop(lt, b + 0.5));
    };
  });
  scene(39, {}, (w, st, cue) => {
    const a = w('boom'), b = w('fourth'), c = w('fourth', 1); cue(a, 'sparkle', 0.5); typing(cue, b - 0.2, b + 0.8); cue(c + 0.2, 'pop', 0.6);
    return (lt) => {
      const n4 = lt > b - 0.3;
      ed([...ARR.slice(2, 6).map((s) => ({ s })), { s: ARR4, p: ty(lt, b - 0.2, b + 0.8), h: n4 ? 1 : 0, hl: lt > b + 0.8 }, { s: '];' }], { x: 70, y: 175, w: 1780, h: 330, tabs: ['App.jsx'], start: 3, fs: 30, cursor: n4 });
      br(cards(lt > c + 0.1 ? 4 : 3, { pop: (i) => (i < 3 ? pop(lt, a + i * 0.12) : pop(lt, c + 0.2)) }), { x: 260, y: 530, w: 1400, h: 380 });
    };
  });

  // ---------------- Common mistakes ----------------
  scene(40, { man: man({ arm: M.point, finger: 0.4, brow: 0.6, mouth: 'o' }) }, (w, st, cue) => {
    const a = w('four'); cue(a, 'slam', 0.5);
    return (lt) => { K.warning(RC, 400, pop(lt, a) * 1.2); bigText('4 MISTAKES', RC, 680, 150, C.red, -0.03, pop(lt, a + 0.2)); chip('beginners make these', RC, 840, 40, C.ink, C.white, pop(lt, a + 0.5)); };
  });
  scene(41, {}, (w, st, cue) => {
    const a = w('capital'), b = w('lowercase'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.5);
    return (lt) => {
      card('1  Capital letter first', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '<button />', hl: 1, red: true }], { x: 110, y: 300, w: 800, h: 170, tabs: ['lowercase b'], fs: 60, cursor: false, a: pop(lt, b) });
      br((cx, top, ww, hh) => { R.htmlButton(cx, top + hh / 2 - 20, { s: 1.5, label: ' ' }); txt('plain HTML button', cx, top + hh * 0.8, 34, '#888', { w: 700 }); }, { x: 110, y: 510, w: 800, h: 360, a: pop(lt, b + 0.3) });
      cross(860, 385, 1.2, pop(lt, b + 0.5));
      ed([{ s: '<Button />', hl: 1 }], { x: 1010, y: 300, w: 800, h: 170, tabs: ['capital B'], fs: 60, cursor: false, a: pop(lt, a) });
      br((cx, top, ww, hh) => { R.htmlButton(cx, top + hh / 2 - 20, { style: 1, s: 1.5 }); txt('your component', cx, top + hh * 0.8, 34, C.leaf, { w: 800 }); }, { x: 1010, y: 510, w: 800, h: 360, a: pop(lt, a + 0.3) });
      tick(1760, 385, 1.2, pop(lt, a + 0.5));
    };
  });
  scene(42, {}, (w, st, cue) => {
    const a = w('parent'), b = w('div'), c = w('fragment'); cue(a, 'thud', 0.5); cue(b, 'pop', 0.5); cue(c, 'pop', 0.5);
    return (lt) => {
      card('2  Return ONE parent element', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: 'return (' }, { s: '  <h1>Hi</h1>' }, { s: '  <p>Text</p>' }, { s: ');' }].map((l, i) => ({ ...l, hl: (i === 1 || i === 2) && lt > a, red: true })), { x: 80, y: 290, w: 860, h: 440, tabs: ['wrong'], fs: 44, cursor: false });
      cross(870, 370, 1.3, pop(lt, a));
      const fr = lt > c - 0.2;
      ed([{ s: 'return (' }, { s: fr ? '  <>' : '  <div>', hl: lt > b }, { s: '    <h1>Hi</h1>' }, { s: '    <p>Text</p>' }, { s: fr ? '  </>' : '  </div>', hl: lt > b }, { s: ');' }], { x: 990, y: 290, w: 860, h: 560, tabs: ['right'], fs: 44, cursor: false, a: pop(lt, b - 0.3) });
      tick(1790, 370, 1.3, pop(lt, b)); chip(fr ? '<> </> = fragment' : 'wrap in a <div>', 1420, 900, 40, C.leaf, C.white, pop(lt, b));
    };
  });
  scene(43, {}, (w, st, cue) => {
    const a = w('class'), b = w('class', 1), c = w('reserved'); cue(a, 'pop', 0.5); cue(b, 'thud', 0.4); cue(c, 'pop', 0.5);
    return (lt) => {
      card('3  className, not class', 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '<div className="card">' }], { x: 260, y: 300, w: 1000, h: 170, tabs: ['JSX'], fs: 50, cursor: false, a: pop(lt, a) }); tick(1340, 385, 1.4, pop(lt, a + 0.3));
      ed([{ s: '<div class="card">', strike: seg(lt, b + 0.3, b + 0.8) }], { x: 260, y: 520, w: 1000, h: 170, tabs: ['HTML habit'], fs: 50, cursor: false, a: pop(lt, b) }); cross(1340, 605, 1.4, pop(lt, b + 0.5));
      chip('class = reserved word in JavaScript', 960, 790, 40, C.yellow, C.ink, pop(lt, c));
    };
  });
  scene(44, {}, (w, st, cue) => {
    const a = w('key'), b = w('warning'); cue(b, 'thud', 0.5);
    return (lt) => {
      card("4  Don't forget the key", 960, 210, null, pop(lt, 0.1), C.red, 900);
      ed([{ s: '{products.map((p) => (' }, { s: '  <ProductCard name={p.name} />', hl: lt > a ? 1 : 0, red: true, squig: seg(lt, a, a + 0.4), sq: [2, 13] }, { s: '))}' }], { x: 160, y: 290, w: 1600, h: 300, tabs: ['App.jsx'], fs: 44, cursor: false });
      R.terminal(160, 630, 1600, 250, [{ s: 'Warning: Each child in a list should', col: '#F2C744', p: 1 }, { s: 'have a unique "key" prop.', col: '#F2C744', p: 1 }], { title: 'Console', fs: 40, a: pop(lt, b) });
    };
  });

  // ---------------- Recap ----------------
  scene(45, { man: pt }, (w, st, cue) => {
    const a = w('recap'), b = w('function'), c = w('returns'); cue(b, 'pop', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, pop(lt, a));
      card('Component = function', RC, 410, 1, pop(lt, b)); card('that returns JSX', RC, 570, 2, pop(lt, c), C.cyan);
    };
  });
  scene(46, { man: pt }, (w, st, cue) => {
    const a = w('props'), b = w('map'); cue(a, 'pop', 0.5); cue(b, 'pop', 0.5);
    return (lt) => {
      bigText('RECAP', RC, 230, 120, C.yellow, -0.03, 1);
      card('Props = different data', RC, 410, 3, pop(lt, a), C.leaf); card('map() = array into a list', RC, 570, 4, pop(lt, b), C.pink);
      PROPS3.forEach(([t, col], i) => R.htmlButton(RC - 300 + i * 300, 760, { bgk: 1, text: 0, round: 0, col: N[col], label: t, s: 1.0 * pop(lt, a + 0.4 + i * 0.12) }));
    };
  });
  scene(47, { man: pt }, (w, st, cue) => {
    const a = w('next'), b = w('state'), c = w('counter'), d = w('like'), e = w('dark'); cue(b, 'slam', 0.4); [c, d, e].forEach((t) => cue(t, 'pop', 0.5));
    return (lt) => {
      chip('NEXT EPISODE', RC, 200, 40, C.ink, C.white, pop(lt, a)); bigText('useState', RC, 330, 130, C.yellow, -0.03, pop(lt, b));
      const it = (i, s, lab, fn) => { if (s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(s); rr(RC - 420 + i * 290 - 120, 450, 240, 260, 24); ctx.fillStyle = i === 2 ? C.navy : C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); fn(RC - 420 + i * 290); chip(lab, RC - 420 + i * 290, 770, 34, C.ink, C.white, s); };
      it(0, pop(lt, c), 'Counter', (x) => { txt('7', x, 540, 90, C.ink, {}); R.htmlButton(x, 640, { style: 1, label: '+1', s: 0.9 }); });
      it(1, pop(lt, d), 'Like', (x) => { ctx.save(); ctx.translate(x, 560); ctx.scale(1.4, 1.4); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -25); ctx.bezierCurveTo(30, -55, 60, -10, 0, 30); ctx.fill(); ctx.restore(); txt('24', x, 650, 40, C.ink, {}); });
      it(2, pop(lt, e), 'Dark mode', (x) => { rr(x - 70, 545, 140, 70, 35); ctx.fillStyle = C.leaf; ctx.fill(); circle(x + 35, 580, 28, C.white); txt('ON', x, 660, 36, C.white, {}); });
    };
  });
  scene(48, { man: (lt) => ({ arm: lt > 1.6 ? M.wave : M.point, finger: 0.4, mouth: 'grin' }) }, (w, st, cue) => {
    const a = w('subscribe'); cue(a, 'pop', 0.6);
    return (lt) => {
      ctx.save(); const s = pop(lt, a); ctx.translate(RC, 430); ctx.scale(s, s); rr(-280, -80, 560, 160, 80); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
      txt('SUBSCRIBE', RC, 434, 74, C.white, { sc: pop(lt, a) });
      chip('@codingtrickes', RC, 640, 50, C.ink, C.yellow, pop(lt, a + 0.4));
      chip('React + DSA, explained simply', RC, 770, 38, C.white, C.ink, pop(lt, a + 0.8));
    };
  });
}

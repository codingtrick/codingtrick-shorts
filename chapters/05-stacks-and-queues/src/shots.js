// STACKS AND QUEUES · complete beginner guide (16:9 long form). One scene per narration line; scenes_a/b/c hold the drawings.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as Q from './core/lk.js';
import { sceneA } from './scenes_a.js';
import { sceneB } from './scenes_b.js';
import { sceneC } from './scenes_c.js';

const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');
/** start time of the nth word (0-based) in line i that begins with `word` */
export function Wn(word, i, n = 0) {
  const nn = norm(word), hits = T.words.filter((w) => w.line === i && norm(w.w).startsWith(nn));
  if (!hits[n]) throw new Error(`word "${word}" #${n} not found in line ${i}`);
  return Math.max(0, hits[n].s - 0.25);
}

export function buildShots(script) {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const sections = []; script.lines.forEach((l, i) => { if (l.section) sections.push({ i, name: l.section, num: sections.length + 1 }); });
  /** scene(i, {bg, man, cam, zoom}, build) — build(w, st, cue) returns draw(lt, d, t); w(word, n) = local time of that spoken word */
  const scene = (i, o, build) => {
    const st = i === 0 ? 0 : L(i) - 0.08;
    const w = (word, n = 0) => Wn(word, i, n) - st;
    const sec = sections.find((s) => s.i === i);
    const draw = build(w, st, (t, type, g) => cue(st + t, type, g ? { gain: g } : {}));
    if (i > 0) cue(st, 'whoosh', { gain: 0.35 });
    S.push({ id: 'L' + i, at: st, cam: o.cam || [960, 540], zoom: o.zoom, note: script.lines[i].text.slice(0, 50),
      draw(lt, d, t) {
        (o.bg === 'navy' ? Q.bgNavy : Q.bgPaper)();
        if (o.man) Q.presenter(typeof o.man === 'function' ? o.man(lt, d) : o.man);
        draw(lt, d, t);
        if (sec) Q.banner(sec.num, sec.name, lt);
      } });
  };
  const env = { scene, ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, K, Q, Wn };
  sceneA(env); sceneB(env); sceneC(env);
  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}

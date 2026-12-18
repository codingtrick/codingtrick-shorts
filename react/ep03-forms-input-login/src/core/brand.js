// Channel branding shared by every DSA short: corner watermark (all frames) + end card (last 1.2 s).
// Safe zone: top-left, x 48-440, y 150-215. Never in the caption zone (y 1250-1550), top-right icons or bottom 380 px.
import { ctx, W, H, C, clamp, eo, eob, rr, circle } from './lib.js';
import { T } from './timing.js';

export const BRAND = { name: 'Coding Trick', handle: '@codingtrickes', tag: 'React components in 5 minutes', endLen: 1.2 };

export function drawWatermark() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, -8, -122); ctx.globalAlpha = 0.8; ctx.letterSpacing = '0px'; ctx.textBaseline = 'middle';
  ctx.font = '800 24px Inter'; const w1a = ctx.measureText(BRAND.name).width;
  ctx.font = '700 20px Inter'; const w2a = ctx.measureText(BRAND.handle).width;
  const sc = Math.min(1, (392 - 62 - 14 - 24) / (w1a + w2a)); // shrink text so any handle fits inside x 48-440
  const w1 = w1a * sc, w2 = w2a * sc, f1 = 24 * sc, f2 = 20 * sc;
  const pw = Math.min(392, 62 + w1 + 14 + w2 + 24);
  rr(48, 150, pw, 65, 32); ctx.fillStyle = 'rgba(24,24,28,0.78)'; ctx.fill();
  circle(86, 182, 17, C.yellow);
  ctx.font = '900 20px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.fillText('<>', 86, 183);
  ctx.textAlign = 'left'; ctx.font = `800 ${f1}px Inter`; ctx.fillStyle = '#FFFFFF'; ctx.fillText(BRAND.name, 114, 183);
  ctx.font = `700 ${f2}px Inter`; ctx.fillStyle = C.yellow; ctx.fillText(BRAND.handle, 114 + w1 + 14, 184);
  ctx.restore();
}

export function drawEndCard(t) {
  const st = T.dur - BRAND.endLen; if (t < st) return;
  const a = clamp((t - st) / 0.2), pop = eob(clamp((t - st - 0.1) / 0.3));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1; ctx.translate(960, 440); ctx.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop);
  ctx.font = '900 74px Inter'; const hw = ctx.measureText(BRAND.handle).width + 100, pwid = Math.max(660, hw);
  rr(-pwid / 2, -80, pwid, 160, 80); ctx.fillStyle = C.ink; ctx.fill();
  ctx.font = '900 74px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.yellow; ctx.fillText(BRAND.handle, 0, 4);
  ctx.font = '800 54px Inter'; ctx.fillStyle = C.ink; ctx.fillText(BRAND.tag, 0, 160);
  ctx.restore();
}

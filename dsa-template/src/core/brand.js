// Channel branding shared by every DSA short: corner watermark (all frames) + follow pill during the recap line.
// Safe zone: top-left, x 48-440, y 150-215. Never in the caption zone (y 1250-1550), top-right icons or bottom 380 px.
import { ctx, W, H, C, clamp, eo, eob, rr, circle } from './lib.js';
import { T } from './timing.js';

export const BRAND = { name: 'Coding Trick', handle: '@codingtrickes', tag: 'DSA in order, daily' };

export function drawWatermark() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.62; ctx.letterSpacing = '0px'; ctx.textBaseline = 'middle';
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

// Follow pill (no full-screen end card any more: the last line must loop back to the opening frame).
// Shows during the second-to-last narration line (the recap), slides up into y 1120-1235, above the caption zone.
// Shots must keep that band clear during the recap line. Nothing is drawn over the last line, so the Short loops cleanly.
export function drawEndCard(t) {
  const n = T.lines.length; if (n < 3) return;
  const st = T.lines[n - 2].start, en = T.lines[n - 1].start - 0.05;
  if (t < st || t > en) return;
  const a = Math.min(clamp((t - st) / 0.25), clamp((en - t) / 0.2)), pop = eob(clamp((t - st) / 0.35));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.translate(540, 1178 + 60 * (1 - pop));
  ctx.font = '900 46px Inter'; const w1 = ctx.measureText(BRAND.handle).width;
  ctx.font = '800 34px Inter'; const w2 = ctx.measureText(BRAND.tag).width;
  const pw = Math.min(980, w1 + w2 + 110);
  rr(-pw / 2, -50, pw, 100, 50); ctx.fillStyle = C.ink; ctx.fill();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.font = '900 46px Inter'; ctx.fillStyle = C.yellow; ctx.fillText(BRAND.handle, -pw / 2 + 40, 3);
  ctx.font = '800 34px Inter'; ctx.fillStyle = C.white; ctx.fillText(BRAND.tag, -pw / 2 + 70 + w1, 4);
  ctx.restore();
}

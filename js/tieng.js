// Tiếng động ngắn, tạo bằng code. Tắt sẵn, bật trong Cài đặt. Đang đọc từ hoặc đang nghe micro thì im.
import { busy, beforeTalk } from './speech.js';
/** Đỉnh của tiếng to nhất chỉ khoảng 0,17 trong khi giọng đọc thường lên 0,5 trở lên. */
export const VOLUME = 0.7;
let noise = null;
function hiss(c) {
  if (noise?.sampleRate === c.sampleRate) return noise;
  noise = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noise.getChannelData(0); let s = 7;
  for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; }
  return noise;
}
function fade(c, o, t, peak, attack, len) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len); g.connect(o); return g; }
function tone(c, o, t, f, len, peak, { to = f, attack = 0.004 } = {}) { const s = c.createOscillator(); s.frequency.setValueAtTime(f, t); if (to !== f) s.frequency.exponentialRampToValueAtTime(to, t + len * 0.7); s.connect(fade(c, o, t, peak, attack, len)); s.start(t); s.stop(t + len); }
function paper(c, o, t, len, peak, from, to, q, attack) { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = hiss(c); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len); s.connect(f); f.connect(fade(c, o, t, peak, attack, len)); s.start(t, (from % 97) / 200); s.stop(t + len); }
/** Thanh gỗ, giống đàn t'rưng. */
const wood = (c, o, t, f, peak, len) => { tone(c, o, t, f, len, peak); tone(c, o, t, f * 3.93, len * 0.28, peak * 0.28); tone(c, o, t, f * 9.2, 0.04, peak * 0.12); };
/** Lục lạc nhỏ trên cổ mèo. */
const bell = (c, o, t, f, peak, len) => [[1, 1], [2.41, 0.45], [3.9, 0.25], [5.2, 0.12]].forEach(([k, a], i) => tone(c, o, t, f * k, len * (1 - i * 0.18), peak * a, { attack: 0.002 }));
export const SOUNDS = {
  lat: (c, o, t) => { paper(c, o, t, 0.18, 0.3, 1800, 3600, 0.9, 0.06); wood(c, o, t + 0.15, 330, 0.12, 0.16); },
  dung: (c, o, t) => { bell(c, o, t, 1318, 0.08, 0.3); bell(c, o, t + 0.09, 1760, 0.09, 0.46); },
  sai: (c, o, t) => { paper(c, o, t, 0.16, 0.4, 520, 260, 0.9, 0.01); tone(c, o, t, 150, 0.18, 0.16, { to: 105 }); },
  bam: (c, o, t) => wood(c, o, t, 520, 0.11, 0.09),
  xong: (c, o, t) => [523, 587, 659, 784, 1047].forEach((f, i) => wood(c, o, t + i * 0.13, f, 0.18, i === 4 ? 0.9 : 0.4)),
};
let on = () => false, ctx = null, out = null, rest = 0, played = false;
/** Cắt tiếng đang kêu, vì sắp đọc từ. */
function hush() { out?.disconnect(); out = null; }
beforeTalk(hush);
export function sound(name) {
  if (!on() || busy() || !globalThis.AudioContext) return;
  played = true;
  try {
    ctx ??= new AudioContext(); if (ctx.state !== 'running') ctx.resume();
    hush(); out = ctx.createGain(); out.gain.value = VOLUME; out.connect(ctx.destination); SOUNDS[name](ctx, out, ctx.currentTime + 0.01);
    clearTimeout(rest); rest = setTimeout(() => ctx.suspend(), 3000); // nghỉ cho đỡ tốn pin
  } catch { /* máy không cho phát thì thôi */ }
}
/** Bấm nút nào đã có tiếng riêng (lật, đúng, sai, xong) hoặc bắt đầu đọc từ thì không kêu thêm tiếng bấm. */
export function startSounds(enabled) {
  on = enabled;
  addEventListener('click', () => { played = false; }, true);
  addEventListener('click', e => { if (!played && e.target.closest?.('button, a[href], summary')) sound('bam'); });
}

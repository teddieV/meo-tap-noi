// Nhạc nền, tự tạo bằng thiet-ke/nguon/nhac-nen.py. Tắt sẵn. Chỉ có ở trang chính, truyện và Cài đặt; đang đọc hoặc đang nghe micro thì im.
import { busy, beforeTalk } from './speech.js';
const FILE = 'nhac/dem-lang-giay.mp3', LENGTH = 60 * 60 / 56, VOLUME = 0.5;
export const musicHere = hash => ['', '#', '#/', '#/caidat'].includes(hash) || /^#\/hoc\/[^/]+\/truyen$/.test(hash);
let on = () => false, ctx = null, out = null, loading = null, watch = 0, rest = 0, quiet = true;
const wanted = () => on() && musicHere(location.hash) && !document.hidden;
/** Chuyển độ to dần dần, không cắt ngang. */
const fade = (to, seconds) => { const t = ctx.currentTime; out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(to, t, seconds / 3); };
const load = () => loading ??= fetch(FILE).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(x => ctx.decodeAudioData(x)).then(buffer => {
  const s = ctx.createBufferSource(); s.buffer = buffer; s.loop = true; s.loopEnd = Math.min(LENGTH, buffer.duration); s.connect(out); s.start();
});
const check = () => { const q = busy(); if (q !== quiet) { quiet = q; fade(q ? 0 : VOLUME, q ? 0.1 : 1.5); } };
/** Phát hoặc ngừng cho khớp với cài đặt và màn đang mở. */
export async function music() {
  if (!wanted()) {
    if (watch) { clearInterval(watch); watch = 0; quiet = true; fade(0, 0.4); rest = setTimeout(() => ctx.suspend(), 600); }
    return;
  }
  // Trình duyệt chỉ cho phát sau khi người dùng chạm vào trang
  if (watch || !globalThis.AudioContext || navigator.userActivation?.hasBeenActive === false) return;
  try {
    clearTimeout(rest);
    if (!ctx) { ctx = new AudioContext({ sampleRate: 24000 }); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); }
    ctx.resume(); quiet = true; watch = setInterval(check, 250);
    await load();
  } catch { loading = null; clearInterval(watch); watch = 0; } // mất mạng, chưa có nhạc trong máy: thôi, lần sau thử lại
}
export function startMusic(enabled) {
  on = enabled;
  beforeTalk(() => { if (watch && !quiet) { quiet = true; fade(0, 0.1); } });
  addEventListener('hashchange', music); addEventListener('click', music); document.addEventListener('visibilitychange', music);
}

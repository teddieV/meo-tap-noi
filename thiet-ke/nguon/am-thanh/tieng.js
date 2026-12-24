// 15 tiếng thử, tạo hoàn toàn bằng code nên không có vấn đề bản quyền. Chưa gắn vào app.
// Mỗi tiếng nhận (c: AudioContext, o: đầu ra, t: giờ bắt đầu) và tự tắt.
const noise = c => { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); let s = 7; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; } return b; };
const env = (c, o, t, peak, attack, len) => { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len); g.connect(o); return g; };
function tone(c, o, t, f, len, peak, { type = 'sine', to = f, attack = 0.004 } = {}) { const s = c.createOscillator(); s.type = type; s.frequency.setValueAtTime(f, t); if (to !== f) s.frequency.exponentialRampToValueAtTime(to, t + len * 0.7); s.connect(env(c, o, t, peak, attack, len)); s.start(t); s.stop(t + len); }
function paper(c, o, t, len, peak, from, to, q = 0.8, attack = 0.02) { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len); s.connect(f); f.connect(env(c, o, t, peak, attack, len)); s.start(t, (from % 97) / 200); s.stop(t + len); }
/** Thanh gỗ, giống đàn t'rưng. */
const wood = (c, o, t, f, peak, len = 0.42) => { tone(c, o, t, f, len, peak); tone(c, o, t, f * 3.93, len * 0.28, peak * 0.28); tone(c, o, t, f * 9.2, 0.04, peak * 0.12); };
/** Lục lạc nhỏ trên cổ mèo. */
const bell = (c, o, t, f, peak, len = 0.5) => [[1, 1], [2.41, 0.45], [3.9, 0.25], [5.2, 0.12]].forEach(([k, a], i) => tone(c, o, t, f * k, len * (1 - i * 0.18), peak * a, { attack: 0.002 }));
/** Dây gảy, giống đàn tranh. */
function string(c, o, t, f, peak, len = 0.55) {
  const n = Math.round(c.sampleRate / f), size = Math.ceil(c.sampleRate * len), b = c.createBuffer(1, size, c.sampleRate), d = b.getChannelData(0); let s = 11;
  for (let i = 0; i < size; i++) { if (i < n) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; } else d[i] = 0.497 * (d[i - n] + d[i - n + 1 > i ? i - 1 : i - n + 1]); }
  const x = c.createBufferSource(), low = c.createBiquadFilter(); x.buffer = b; low.type = 'lowpass'; low.frequency.value = 3800; x.connect(low); low.connect(env(c, o, t, peak, 0.002, len)); x.start(t); x.stop(t + len);
}
export const SOUNDS = [
  { id: 'lat', name: 'Lật thẻ', max: 0.6, takes: [
    ['Giấy mỏng lướt nhẹ', (c, o, t) => paper(c, o, t, 0.24, 0.42, 1500, 5200, 0.9, 0.07)],
    ['Bìa cứng lật, có tiếng phẩy', (c, o, t) => { paper(c, o, t, 0.16, 0.36, 2600, 900, 0.8, 0.03); paper(c, o, t + 0.12, 0.12, 0.5, 700, 420, 1.1, 0.006); }],
    ['Giấy lướt rồi chạm bàn gỗ', (c, o, t) => { paper(c, o, t, 0.18, 0.3, 1800, 3600, 0.9, 0.06); wood(c, o, t + 0.15, 330, 0.12, 0.16); }]] },
  { id: 'dung', name: 'Trả lời đúng', max: 0.6, takes: [
    ['Hai thanh gỗ đi lên', (c, o, t) => { wood(c, o, t, 659, 0.2, 0.3); wood(c, o, t + 0.11, 988, 0.2, 0.44); }],
    ['Lục lạc trên cổ mèo', (c, o, t) => { bell(c, o, t, 1318, 0.08, 0.3); bell(c, o, t + 0.09, 1760, 0.09, 0.46); }],
    ['Hai dây đàn tranh', (c, o, t) => { string(c, o, t, 587, 0.34, 0.4); string(c, o, t + 0.1, 880, 0.34, 0.47); }]] },
  { id: 'sai', name: 'Trả lời sai', max: 0.6, takes: [
    ['Một thanh gỗ trầm', (c, o, t) => wood(c, o, t, 262, 0.17, 0.34)],
    ['Hai nốt mềm đi xuống', (c, o, t) => { tone(c, o, t, 392, 0.22, 0.12, { attack: 0.02 }); tone(c, o, t + 0.13, 330, 0.34, 0.12, { attack: 0.02 }); }],
    ['Đặt tờ giấy xuống bàn', (c, o, t) => { paper(c, o, t, 0.16, 0.4, 520, 260, 0.9, 0.01); tone(c, o, t, 150, 0.18, 0.16, { to: 105 }); }]] },
  { id: 'bam', name: 'Bấm nút', max: 0.6, takes: [
    ['Tách gỗ rất ngắn', (c, o, t) => wood(c, o, t, 520, 0.11, 0.09)],
    ['Chạm giấy', (c, o, t) => paper(c, o, t, 0.07, 0.34, 1300, 700, 1, 0.004)],
    ['Giọt nước nhỏ', (c, o, t) => tone(c, o, t, 420, 0.1, 0.12, { to: 860 })]] },
  { id: 'xong', name: 'Xong lượt', max: 2, takes: [
    ['Năm thanh gỗ đi lên', (c, o, t) => [523, 587, 659, 784, 1047].forEach((f, i) => wood(c, o, t + i * 0.13, f, 0.18, i === 4 ? 0.9 : 0.4))],
    ['Vuốt dây đàn tranh', (c, o, t) => [294, 330, 392, 440, 587, 659, 784, 880].forEach((f, i) => string(c, o, t + i * 0.075, f, 0.26, i === 7 ? 1.2 : 0.7))],
    ['Lục lạc và thanh gỗ', (c, o, t) => { [659, 784, 988].forEach((f, i) => wood(c, o, t + i * 0.15, f, 0.15, 0.5)); bell(c, o, t + 0.48, 1318, 0.07, 1); bell(c, o, t + 0.6, 1976, 0.05, 1); }]] },
];

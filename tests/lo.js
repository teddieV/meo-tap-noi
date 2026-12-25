// Máy quét chữ tiếng Việt gần giống từ đang học, dùng cho nghĩa và cho bản dịch câu ví dụ.
const bare = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
function far(a, b) { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] !== b[j - 1])); d = e; } return d[b.length]; }
/** Các chữ trong nghĩa giống từ đang học: rô-bốt cũng tính là robot. */
export function leaks(word, vi) {
  const want = [word.replace(/[^a-z]/gi, ''), ...word.split(/[^a-z]+/i)].map(bare).filter(x => x.length > 2), one = bare(vi).match(/[a-z]+/g) ?? [], joined = bare(vi).replace(/(?<=[a-z])-(?=[a-z])/g, '').match(/[a-z]+/g) ?? [];
  const said = [...joined, ...one.slice(1).map((x, i) => one[i] + x), ...one.slice(2).map((x, i) => one[i] + one[i + 1] + x)];
  return want.flatMap(w => said.filter(t => t === w || t.length > 3 && w.length > 3 && (w.startsWith(t) || t.startsWith(w) || far(t, w) / Math.max(t.length, w.length) <= .34)));
}

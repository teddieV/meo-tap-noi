// Quét mọi thẻ của mọi bậc, chủ đề và bài học: nghĩa không lộ đáp án, cụm từ có đúng một trọng âm chính.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useLevels, allWords } from '../js/bac.js'; import { IPA } from '../js/ipa.js';
useLevels(readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'));
const bare = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
function far(a, b) { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] !== b[j - 1])); d = e; } return d[b.length]; }
// Trùng do ngẫu nhiên (xe tăng, băng nhóm, có ga, thân mật), hoặc tiếng Việt chỉ có đúng một cách gọi (ban công, cà rốt)
const FINE = new Set('tank gang cola thanks balcony carrot'.split(' '));
/** Các chữ trong nghĩa giống từ đang học: rô-bốt cũng tính là robot. */
export function leaks(word, vi) {
  const want = [word.replace(/[^a-z]/gi, ''), ...word.split(/[^a-z]+/i)].map(bare).filter(x => x.length > 2), one = bare(vi).match(/[a-z]+/g) ?? [], joined = bare(vi).replace(/(?<=[a-z])-(?=[a-z])/g, '').match(/[a-z]+/g) ?? [];
  const said = [...joined, ...one.slice(1).map((x, i) => one[i] + x), ...one.slice(2).map((x, i) => one[i] + one[i + 1] + x)];
  return want.flatMap(w => said.filter(t => t === w || t.length > 3 && w.length > 3 && (w.startsWith(t) || t.startsWith(w) || far(t, w) / Math.max(t.length, w.length) <= .34)));
}
test('máy quét bắt được các lỗi cũ', () => { for (const [w, vi] of [['being', 'con người (human being)'], ['belong', 'thuộc về (belong to)'], ['dressed', 'mặc (get dressed)'], ['aluminum', 'nhôm (ở Anh viết aluminium)'], ['public transport', 'phương tiện (public transportation)'], ['virus', 'vi-rút'], ['pop', 'nhạc pop']]) assert.ok(leaks(w, vi).length, w); assert.deepEqual(leaks('cat', 'con mèo'), []); });
test('nghĩa không chứa chính từ đang học hoặc dạng gần giống', () => { const bad = allWords().filter(w => !FINE.has(w.word.toLowerCase()) && leaks(w.word, w.vi).length).map(w => `${w.word}: ${w.vi}`); assert.deepEqual(bad, []); });
test('ghi chú tiếng Anh nằm ở ô riêng, không nằm trong ngoặc của nghĩa', () => {
  const syllable = /^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnpqrstvx])?(uy|oa|oe|ua|ue|uo|ia|ie|ye|uye|ay|ai|ao|au|eo|oi|ui|iu|uu|oai|oay|ieu|yeu|[aeiouy])(ch|nh|ng|[cmnpt])?$/, unit = new Set(['km', 'cm', 'm']);
  for (const w of allWords()) for (const x of w.vi.match(/\([^)]*\)/g) ?? []) { assert.doesNotMatch(x, /đi với [a-z]+\)|quá khứ của [a-z]+/, w.word); for (const t of x.toLowerCase().match(/\p{L}+/gu) ?? []) assert.ok(!/^[a-z]+$/.test(t) || syllable.test(t) || unit.has(t), `${w.word}: ${w.vi}`); }
  const get = x => allWords().find(w => w.id === x); assert.equal(get('bac-belong').vi, 'thuộc về'); assert.match(get('bac-belong').note, /^belong to/); assert.doesNotMatch(get('bac-fellow').vi, /anh chàng/); assert.ok(get('nen-lot').note);
});
test('cụm nhiều từ có đúng một trọng âm chính, từ đơn không có hai', () => {
  for (const w of allWords()) for (const x of (w.ipa || IPA[w.word] || '').split(';')) { const n = (x.split('~')[0].match(/ˈ/g) ?? []).length; assert.ok(x, 'thiếu phiên âm: ' + w.word); assert.ok(/[ -]/.test(w.word) ? n === 1 : n <= 1, `${w.word} /${x}/`); }
});

// Quét mọi thẻ của mọi bậc, chủ đề và bài học: nghĩa không lộ đáp án, cụm từ có đúng một trọng âm chính.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useLevels, allWords } from '../js/bac.js'; import { IPA } from '../js/ipa.js'; import { leaks } from './lo.js';
useLevels(readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'));
// Trùng do ngẫu nhiên (xe tăng, băng nhóm, có ga, thân mật), hoặc tiếng Việt chỉ có đúng một cách gọi (ban công, cà rốt)
const FINE = new Set('tank gang cola thanks balcony carrot'.split(' '));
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

import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useDict } from '../js/dict.js'; import { useLevels } from '../js/bac.js'; import { fromVietnamese, SAYINGS } from '../js/viet-anh.js';
const data = f => readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'); useDict(data('tu-dien.txt')); useLevels(data('tu-theo-bac.txt'));
const top = (q, n = 1) => fromVietnamese(q, n).map(x => x.word);
test('gõ tiếng Việt ra từ tiếng Anh, có dấu hay không dấu', () => {
  for (const [q, en] of [['con mèo', 'cat'], ['con meo', 'cat'], ['mèo', 'cat'], ['  Con  MÈO ', 'cat'], ['con mèo'.normalize('NFD'), 'cat'], ['nhà', 'home'], ['bác sĩ', 'doctor'], ['bac si', 'doctor'], ['máy bay', 'plane'], ['thoi tiet', 'weather'], ['điện thoai', 'phone'], ['xin chao', 'hello'], ['sự lựa chọn', 'choice'], ['phỏng vấn', 'interview'], ['ăn', 'eat'], ['đi', 'go'], ['quả táo', 'apple']]) assert.deepEqual(top(q), [en], q);
  assert.deepEqual(top('hoà bình', 5), top('hòa bình', 5)); assert.ok(top('meo', 3).includes('cat'));
});
test('khớp cả cụm đứng trên, khớp một phần đứng dưới; gõ có dấu thì đúng dấu', () => {
  for (const q of ['con mèo', 'máy bay', 'bac si', 'nước']) { const list = fromVietnamese(q, 60); assert.ok(list[0].whole); const rare = list.map(x => x.rare); assert.ok(!rare.includes(true) || !rare.slice(rare.indexOf(true)).includes(false), 'từ hiếm nằm cuối: ' + q); const all = list.filter(x => !x.rare).map(x => x.whole); assert.ok(!all.slice(all.indexOf(false)).includes(true) || !all.includes(false), q); }
  assert.ok(!top('mèo', 60).includes('trick'), 'mẹo không phải mèo'); assert.ok(!top('ăn', 60).includes('ate'), 'chỉ đưa ra từ gốc');
  for (const q of ['', ' ', 'a', '((', '.*', 'zzzz']) assert.deepEqual(top(q), [], q);
});
test('từ hiếm xuống cuối, cách nói hay gặp ra đúng từ', () => {
  const cats = top('mèo', 60); assert.equal(cats[0], 'cat'); assert.ok(!cats.includes('mistress')); for (const w of ['puss', 'kit']) assert.ok(cats.indexOf(w) > 0 && fromVietnamese('mèo', 60)[cats.indexOf(w)].rare, w);
  assert.deepEqual(top('bạn bè'), ['friend']); assert.deepEqual(top('ban be'), ['friend']);
  for (const [vi, en] of Object.entries(SAYINGS)) assert.equal(top(vi)[0]?.toLowerCase(), en, vi);
});

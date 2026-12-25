import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useDict, nearest, trimQuery, lookup } from '../js/dict.js'; import { useLevels, allWords, KNOWN, byLevel } from '../js/bac.js'; import { SENTENCES } from '../js/cau-vi-du.js';
import { fromVietnamese, frequency } from '../js/viet-anh.js'; import { wordCounts, memory, slippery } from '../js/on-tap.js';
const data = f => readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'); useDict(data('tu-dien.txt')); useLevels(data('tu-theo-bac.txt'), SENTENCES);
const card = (step, lapses = 0, due = '2026-01-01') => ({ step, due, lapses });
test('đếm từ đang học và nhớ lâu: không tính “Biết rồi”, câu ngữ pháp, từ có hai khóa chỉ đếm một', () => {
  assert.deepEqual(wordCounts({}), { learning: 0, long: 0 });
  assert.deepEqual(wordCounts({ 'cd-cong-viec-1': card(0), 'cd-cong-viec-2': card(2), 'cd-an-uong-2': card(3), 'cd-an-uong-3': card(4), 'bac-idea': card(4, 0, KNOWN), 'gioi-thieu-1': card(1) }), { learning: 2, long: 2 });
  assert.deepEqual(wordCounts({ 'cd-cong-viec-3': card(1), [`bac-${allWords().find(w => w.id === 'cd-cong-viec-3').word.toLowerCase()}`]: card(1) }), { learning: 1, long: 0 });
});
test('hay quên là đang học mà đã sai từ hai lần', () => {
  assert.equal(slippery(card(0, 2)), true); assert.equal(slippery(card(0, 1)), false); assert.equal(slippery(card(3, 5)), false); assert.equal(slippery(card(4, 2, KNOWN)), false); assert.equal(memory(card(4, 0, KNOWN)), 'biet');
});
test('gõ sai chính tả thì gợi ý tối đa 3 từ gần nhất', () => {
  const f = frequency(), near = q => nearest(q, f);
  for (const [q, w] of [['recieve', 'receive'], ['tommorow', 'tomorrow'], ['definately', 'definitely'], ['freind', 'friend'], ['adress', 'address'], ['becuase', 'because'], ['wich', 'which'], ['calender', 'calendar'], ['brekfast', 'breakfast']]) { assert.equal(near(q)[0], w, q); assert.ok(near(q).length <= 3); }
  for (const q of ['', 'x', 'xqzwv', 'bus stop', '((((']) assert.deepEqual(near(q), [], q);
});
test('bỏ dấu câu và khoảng trắng thừa ở hai đầu', () => {
  for (const [a, b] of [['order!', 'order'], ['  “bus   stop”, ', 'bus stop'], ["don't", "don't"], ['mè'.normalize('NFD'), 'mè'], ['?!', '']]) assert.equal(trimQuery(a), b);
  assert.equal(lookup(trimQuery('order!')).word, 'order'); assert.equal(lookup('definitely').senses[0].vi, 'chắc chắn, nhất định'); assert.equal(allWords().find(w => w.word === 'definitely').vi, 'chắc chắn, nhất định');
});
test('tra tiếng Việt: từ hay gặp trước, không đưa nghĩa lóng, nghĩa chửi', () => {
  const words = q => fromVietnamese(q, 60).map(x => x.word);
  for (const q of ['con mèo', 'mèo', 'meo']) { assert.equal(words(q)[0], 'cat'); assert.ok(!words(q).includes('mistress'), q); }
  assert.ok(words('tình nhân').includes('mistress')); assert.ok(!words('con gái').some(w => ['slut', 'wren', 'skirt', 'call-girl'].includes(w)));
  for (const [q, w] of [['đồng hồ', 'clock'], ['áo', 'shirt'], ['mua', 'buy'], ['tiệc', 'party'], ['con gái', 'girl']]) assert.equal(words(q)[0], w, q);
  assert.ok(words('xe').indexOf('car') < words('xe').indexOf('rip'), 'gõ xe thì xe đứng trước xé');
});
test('từ nào theo bậc cũng có câu ví dụ', () => { for (const [level, list] of Object.entries(byLevel)) assert.deepEqual(list.filter(w => !w.en).map(w => w.word), [], level); });

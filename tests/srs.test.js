import test from 'node:test'; import assert from 'node:assert/strict';
import { review, pick, addDays } from '../js/srs.js';
test('đúng liên tiếp: 1, 3, 7, 14, 30, 30', () => {
  let c, day = '2026-12-23'; const gaps = [];
  for (let i = 0; i < 6; i++) { c = review(c, true, day); gaps.push((Date.parse(c.due) - Date.parse(day)) / 864e5); day = c.due; }
  assert.deepEqual(gaps, [1, 3, 7, 14, 30, 30]);
});
test('sai quay về 1 ngày', () => {
  const c = review({ step: 3, due: '2026-12-23', lapses: 0 }, false, '2026-12-23');
  assert.deepEqual(c, { step: 0, due: '2026-12-24', lapses: 1 });
});
test('ôn sớm mà đúng thì giữ lịch', () => {
  const c = { step: 2, due: '2027-01-01', lapses: 1 };
  assert.deepEqual(review(c, true, '2026-12-23'), c);
});
test('qua tháng, qua năm', () => assert.equal(addDays('2026-12-31', 1), '2027-01-01'));
test('chọn tối đa 5 câu đến hạn, cũ trước', () => {
  const cards = Object.fromEntries([1,2,3,4,5,6,7].map(n => ['c' + n, { step: 0, due: '2026-12-1' + (9 - n), lapses: 0 }]));
  assert.deepEqual(pick(cards, '2026-12-23'), ['c7','c6','c5','c4','c3']);
});
test('không có thẻ đến hạn: thẻ hay sai dễ được chọn hơn', () => {
  let weak = 0; for (let i = 0; i < 400; i++) if (pick({ a: { step: 2, due: '2027-01-01', lapses: 0 }, b: { step: 0, due: '2027-01-01', lapses: 3 } }, '2026-12-23')[0] === 'b') weak++;
  assert.ok(weak > 260, `${weak}/400`); assert.deepEqual(pick({}, '2026-12-23'), []); // lý thuyết là 320
});
// Lỗi cũ: hết thẻ đến hạn thì lần nào cũng ra đúng 5 thẻ đó.
const later = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['c' + i, { step: 1, due: '2027-01-01', lapses: i % 3 }]));
test('ôn thêm: đi hết các thẻ rồi mới gặp lại thẻ cũ', () => {
  const cards = later(12), seen = new Map(), met = []; let turn = 0;
  for (let round = 0; round < 3; round++) for (const id of pick(cards, '2026-12-23', seen)) { cards[id] = review(cards[id], true, '2026-12-23'); seen.set(id, ++turn); met.push(id); }
  assert.equal(new Set(met.slice(0, 5)).size, 5); assert.equal(new Set(met.slice(0, 10)).size, 10, 'lượt hai lặp thẻ của lượt một'); assert.equal(new Set(met).size, 12);
});
test('ôn thêm: trả lời sai cũng không bị kẹt ở 5 thẻ đó', () => {
  const cards = later(12), seen = new Map(), first = pick(cards, '2026-12-23', seen); first.forEach((id, i) => { cards[id] = review(cards[id], false, '2026-12-23'); seen.set(id, i + 1); });
  assert.deepEqual(pick(cards, '2026-12-23', seen).filter(id => first.includes(id)), []);
});
test('ôn thêm: mở lại app cũng không ra mãi 5 thẻ cũ', () => {
  const met = new Set(); for (let i = 0; i < 60; i++) for (const id of pick(later(12), '2026-12-23')) met.add(id); assert.equal(met.size, 12);
});

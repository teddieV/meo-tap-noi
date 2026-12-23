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
test('không có câu đến hạn thì lấy câu yếu nhất', () => {
  assert.deepEqual(pick({ a: { step: 2, due: '2027-01-01', lapses: 0 }, b: { step: 0, due: '2027-01-01', lapses: 3 } }, '2026-12-23'), ['b', 'a']);
  assert.deepEqual(pick({}, '2026-12-23'), []);
});

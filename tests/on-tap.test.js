import test from 'node:test'; import assert from 'node:assert/strict';
import { dueNow, homeState, nextTime, reviewable, QUESTIONS } from '../js/on-tap.js'; import { WORDS, TASKS } from '../js/course.js'; import { TOPIC_WORDS } from '../js/vocab.js'; import { PHRASES } from '../js/lessons.js'; import { KNOWN } from '../js/bac.js';
const due = { step: 0, due: '2026-12-01', lapses: 0 }, later = { ...due, due: '2027-01-01' };
test('số đến hạn: đếm từ và câu ngữ pháp, bỏ câu luyện nói', () => {
  const cards = { [Object.keys(WORDS)[0]]: due, [Object.keys(TOPIC_WORDS)[0]]: due, 'toi-1': due, 'bac-more': due, 'bac-talk': { ...due, due: KNOWN }, [Object.keys(TASKS)[0]]: due, [Object.keys(TOPIC_WORDS)[1]]: later };
  for (const id of Object.keys(PHRASES)) cards[id] = due;
  assert.deepEqual(dueNow(cards, '2026-12-23'), { words: 4, questions: 1, total: 5 }); assert.equal(Object.keys(reviewable(cards)).some(id => PHRASES[id]), false);
});
test('mọi câu ngữ pháp đều ôn được', () => assert.equal(Object.keys(reviewable(Object.fromEntries(Object.keys(QUESTIONS).map(id => [id, due])))).length, Object.keys(QUESTIONS).length));

test('trang chính: có mục đến hạn, đã ôn xong, người mới', () => {
  const day = '2026-12-23', word = Object.keys(TOPIC_WORDS)[0], talk = Object.keys(PHRASES)[0];
  assert.equal(homeState({}, day), 'moi'); assert.equal(homeState({ [talk]: due }, day), 'moi', 'chỉ có câu luyện nói');
  assert.equal(homeState({ 'bac-talk': { ...due, due: KNOWN } }, day), 'moi', 'mới chỉ lọc từ đã biết');
  assert.equal(homeState({ [word]: due }, day), 'on'); assert.equal(homeState({ [word]: later }, day), 'xong');
});

test('báo ngày ôn lại gần nhất, kể cả qua tháng', () => {
  const c = due => ({ step: 1, due, lapses: 0 }), cards = { a: c('2027-01-01'), b: c('2026-12-31'), d: c('2027-01-29') };
  assert.equal(nextTime(cards, ['a', 'b'], '2026-12-30'), 'ngày mai'); assert.equal(nextTime(cards, ['a', 'd'], '2026-12-29'), 'sau 3 ngày'); assert.equal(nextTime(cards, ['d'], '2026-12-30'), 'sau 30 ngày');
});

import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { sameIds, DIFFERENT, twin, known, slot } from '../js/trung.js'; import { WORDS } from '../js/course.js'; import { TOPIC_WORDS, nextTopic } from '../js/vocab.js'; import { useLevels, levelWord, nextPack } from '../js/bac.js'; import { dueNow, reviewable } from '../js/on-tap.js';
useLevels(readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'));
const c = (due = '2020-01-01') => ({ step: 0, due, lapses: 0 }), all = { ...TOPIC_WORDS, ...WORDS };
test('mọi từ có ở cả hai nơi đều đã được xếp là cùng nghĩa hay khác nghĩa', () => {
  const both = Object.entries(all).filter(([, w]) => levelWord(`bac-${w.word.toLowerCase()}`)).map(([id]) => id).sort(), listed = [...sameIds(), ...DIFFERENT];
  assert.deepEqual([...listed].sort(), both); assert.equal(new Set(listed).size, listed.length); assert.equal(new Set(sameIds().map(twin)).size, sameIds().length, 'mỗi thẻ bậc chỉ ghép với một từ');
});
test('học một nơi tính cả hai nơi', () => {
  assert.equal(twin('cd-cong-viec-5'), 'bac-meeting'); assert.equal(twin('bac-meeting'), 'cd-cong-viec-5'); assert.equal(twin('tu-lua-chon-3'), undefined); assert.equal(twin('bac-last'), undefined);
  for (const cards of [{ 'bac-meeting': c() }, { 'cd-cong-viec-5': c() }]) for (const id of ['bac-meeting', 'cd-cong-viec-5']) { assert.ok(known(cards, id)); assert.equal(slot(cards, id), Object.keys(cards)[0]); }
  assert.ok(!known({}, 'bac-meeting')); assert.equal(slot({}, 'bac-meeting'), 'bac-meeting'); assert.equal(slot({}, 'cd-cong-viec-5'), 'cd-cong-viec-5');
  assert.equal(nextTopic({ 'cd-cong-viec-1': c(), 'bac-meeting': c() }).known, 2);
  assert.equal(nextPack({ 'cd-cong-viec-5': c() }).first, true, 'học ở chủ đề chưa tính là đang học bậc');
});
test('máy đã lưu cả hai khóa: chỉ ôn thẻ có câu ví dụ, không sửa gì trong tiến độ', () => {
  const cards = { 'bac-meeting': c(), 'cd-cong-viec-5': c(), 'bac-last': c(), 'tu-lua-chon-3': c() }, before = JSON.stringify(cards);
  assert.deepEqual(Object.keys(reviewable(cards)), ['cd-cong-viec-5', 'bac-last', 'tu-lua-chon-3']); assert.equal(dueNow(cards).words, 3); assert.equal(slot(cards, 'bac-meeting'), 'cd-cong-viec-5'); assert.equal(JSON.stringify(cards), before);
});
test('hurt: một thẻ, máy đã học cả hai thẻ thì ôn thẻ học nhiều hơn, không sửa tiến độ', () => {
  const k = (step, lapses = 0) => ({ step, due: '2020-01-01', lapses }), T = 'cd-suc-khoe-7', B = 'bac-hurt'; assert.equal(twin(T), B); assert.equal(levelWord(B).vi, TOPIC_WORDS[T].vi);
  for (const [t, b, want] of [[k(3), k(1), T], [k(1), k(3), B], [k(2), k(2), T], [k(0), k(0, 2), B]]) { const cards = { [T]: t, [B]: b }, before = JSON.stringify(cards); for (const id of [T, B]) assert.equal(slot(cards, id), want); assert.deepEqual(Object.keys(reviewable(cards)), [want]); assert.equal(JSON.stringify(cards), before); }
  assert.equal(slot({ [B]: k(1) }, T), B); assert.equal(slot({ [T]: k(1) }, B), T);
});

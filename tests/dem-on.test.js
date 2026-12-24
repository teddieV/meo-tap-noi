// Số từ cần ôn ở trang chính phải bằng số từ lượt ôn thật sự hỏi, và mỗi từ trả lời xong thì số giảm đúng một.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useLevels, levelWord, isPackId, KNOWN } from '../js/bac.js'; import { WORDS } from '../js/course.js'; import { TOPIC_WORDS } from '../js/vocab.js';
import { dueNow, reviewable } from '../js/on-tap.js'; import { answer, sameIds, twin } from '../js/trung.js';
useLevels(readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'));
const day = '2026-12-23', c = (step, due = day, lapses = 0) => ({ step, due, lapses });
const has = id => WORDS[id] ?? TOPIC_WORDS[id] ?? (isPackId(id) ? levelWord(id) : undefined);
test('từ gộp thẻ: trả lời xong thì không bị đếm lại dưới khóa kia', () => {
  for (const a of sameIds()) for (const [x, y] of [[2, 0], [0, 2], [1, 1]]) for (const ok of [true, false]) {
    const cards = { [a]: c(x), [twin(a)]: c(y) }; assert.equal(dueNow(cards, day).total, 1, a);
    answer(cards, Object.keys(reviewable(cards))[0], ok, day); assert.equal(dueNow(cards, day).total, 0, `${a} ${x} ${y} ${ok}`);
  }
});
test('khóa không còn trong danh sách từ thì không đếm', () => {
  const cards = { 'bac-khongco': c(0), 'nen-khongco': c(0), 'bac-time': c(0), 'bac-talk': c(4, KNOWN) };
  assert.equal(dueNow(cards, day).total, Object.keys(cards).filter(id => cards[id].due <= day && has(id)).length); assert.equal(dueNow(cards, day).total, 1);
});

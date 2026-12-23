import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
import { BASE, BASE_PACKS } from '../js/nen-tang.js'; import { ALL, TOTAL, useLevels, setsOf, wordsOf, levelWord, isPackId } from '../js/bac.js';
import { clean } from '../js/store.js'; import { synonymHint, tokens } from '../js/text.js'; import { FIXED } from '../js/ipa.js'; import { reviewable, dueNow } from '../js/on-tap.js';
const LIST = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'); useLevels(LIST);
const get = w => BASE.get('nen-' + w);
test('nhóm nền tảng: 77 từ, bộ 10 tới 13 từ, từ nào cũng đủ nghĩa, phiên âm, câu và bản dịch', () => {
  assert.equal(BASE.size, 77); assert.equal(BASE_PACKS.flat().length, 77); assert.equal(ALL, TOTAL + 77);
  for (const p of BASE_PACKS) assert.ok(p.length >= 10 && p.length <= 13, String(p.length));
  for (const w of BASE.values()) { assert.ok(w.ipa && w.vi && w.exVi, w.word); assert.equal(w.en.match(/\{([^}]+)\}/g)?.length, 1, w.word); assert.deepEqual(tokens(/\{([^}]+)\}/.exec(w.en)[1]), tokens(w.word), w.word); assert.ok(w.vi.split(';').length <= 3); }
});
test('thứ tự: chào hỏi, đại từ, be/have/do, động từ, từ nối, còn lại, a/an/the', () => {
  const at = w => [...BASE.keys()].indexOf('nen-' + w), order = ['hello', 'i', 'be', 'did', 'go', 'lead', 'in', 'downstairs', 'very', 'next', 'a', 'an', 'the'].map(at);
  assert.ok(order.every(i => i >= 0)); assert.deepEqual(order, [...order].sort((a, b) => a - b)); assert.equal(at('the'), 76);
});
test('đúng các từ này chỉ luyện bằng câu có chỗ trống', () => {
  assert.deepEqual([...BASE.values()].filter(w => w.cloze).map(w => w.word).sort(), 'a an the be am is are was were been have has had do does did it that lot in on for about off'.split(' ').sort());
});
test('nghĩa và phiên âm đã chốt', () => {
  assert.equal(get('one').vi, 'một; một cái'); assert.equal(get('been').vi, 'đã, đã từng (đi với have)'); assert.equal(get('had').exVi, 'Hồi đó mình có một căn nhà lớn.');
  assert.equal(get('a').ipa, 'ə;eɪ~nhấn mạnh'); assert.equal(get('an').ipa, 'ən;æn~nhấn mạnh'); assert.equal(get('the').ipa, 'ðə;ði~trước nguyên âm');
  for (const w of BASE.values()) { const f = FIXED[w.word.toLowerCase()]; if (f) assert.ok(w.ipa.split(';').every(x => f.split(';').includes(x)), w.word); }
});
test('nhóm nền tảng đứng đầu A1, bộ cũ giữ nguyên số và thứ tự', () => {
  const sets = setsOf('A1'); assert.deepEqual(sets.slice(0, 8).map(s => s.key), ['nen-1', 'nen-2', 'nen-3', 'nen-4', 'nen-5', 'nen-6', 'nen-7', 'A1-1']);
  assert.equal(setsOf('A2')[0].key, 'A2-1'); assert.equal(wordsOf('A1').length, 921 + 77);
  const order = LIST.trim().split('\n').map(r => r.split('\t').slice(0, 2).join(' ')).join('\n'); assert.equal(createHash('sha256').update(order).digest('hex'), '8ba607ff9ac6a1fecddf3a4750abba5caace51ad4e49c842bd4faff6b397cfa8');
});
test('tiến độ nhóm nền tảng còn nguyên khi tải lại, và có trong lượt ôn', () => {
  const card = { step: 1, due: '2020-01-01', lapses: 2 }, raw = { cards: Object.fromEntries([...BASE.keys(), 'bac-close'].map(id => [id, card])) }, kept = clean(raw).cards;
  assert.equal(Object.keys(kept).length, 78); assert.deepEqual(kept['nen-ok'], card); assert.equal(Object.keys(reviewable(kept)).length, 78); assert.equal(dueNow(kept).words, 78); assert.ok(isPackId('nen-a')); assert.ok(!isPackId('nen-khongco')); assert.equal(levelWord('nen-i').word, 'I');
});
test('từ đồng nghĩa được gõ lại, từ khác nghĩa thì không', () => {
  assert.equal(synonymHint('close', 'shut', get('shut')), 'Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng s');
  for (const [t, w] of [['begin', 'start'], ['Repair', 'fix'], ['choose', 'pick']]) assert.match(synonymHint(t, w, get(w)), /^Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng .$/);
  assert.equal(synonymHint('hello', 'hi', get('hi')), 'Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng h và có 2 chữ cái'); assert.ok(synonymHint('hi', 'Hello', get('hello')));
  assert.ok(synonymHint('shut', 'close', { word: 'close', vi: 'đóng' })); assert.equal(synonymHint('shut', 'close', { word: 'close', vi: 'gần' }), '');
  for (const t of ['shut', 'open', '']) assert.equal(synonymHint(t, 'shut', get('shut')), '');
});
const A1 = new Set(wordsOf('A1').map(w => w.word.toLowerCase()));
test('các từ căn bản gặp được ở A1', () => { for (const w of 'get come see know think give eat need yes no not who how go have do is the a I it'.split(' ')) assert.ok(A1.has(w.toLowerCase()), w); });
// Năm từ này đang nằm ở bậc cao với nghĩa khác, chờ duyệt nhóm Từ nền tảng 2 rồi bỏ chữ todo.
test('sleep, live, leave, talk, more gặp được ở A1', { todo: 'chờ nhóm Từ nền tảng 2' }, () => assert.deepEqual('sleep live leave talk more'.split(' ').filter(w => !A1.has(w)), []));

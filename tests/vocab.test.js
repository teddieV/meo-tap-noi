import test from 'node:test'; import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs'; import { TOPICS, TOPIC_WORDS, nextTopic } from '../js/vocab.js'; import { WORDS } from '../js/course.js'; import { clean, cleanWord, fresh, parseImport, exportText } from '../js/store.js';
test('20 chủ đề, 370 từ, không trùng với bài học', () => {
  assert.equal(TOPICS.length, 20); assert.ok(TOPICS.every((t, i) => t.words.length === (i < 6 ? 15 : 20))); assert.equal(Object.keys(TOPIC_WORDS).length, 370);
  const all = [...Object.values(WORDS), ...Object.values(TOPIC_WORDS)].map(w => w.word); assert.deepEqual(all.filter((w, i) => all.indexOf(w) !== i), []);
});
test('nghĩa trong một chủ đề không trùng nhau', () => { for (const t of TOPICS) assert.equal(new Set(t.words.map(w => w.vi)).size, t.words.length, t.id); });
test('ví dụ chứa đúng từ cần học', () => { for (const w of Object.values(TOPIC_WORDS)) { assert.equal(w.en.match(/\{([^}]+)\}/)?.[1].toLowerCase(), w.word); assert.ok(w.vi && w.exVi); } });
test('từ tự thêm: làm sạch, bỏ từ thiếu', () => {
  assert.deepEqual(cleanWord({ id: 'toi-1', word: ' {give}  up ', vi: 'bỏ cuộc', en: '' }), { id: 'toi-1', word: 'give up', vi: 'bỏ cuộc', en: '' });
  for (const w of [null, {}, { id: 'x', word: 'a', vi: 'b' }, { id: 'toi-1', word: '???', vi: 'b' }, { id: 'toi-1', word: 'a', vi: ' ' }]) assert.equal(cleanWord(w), null);
});
test('xuất nhập giữ từ tự thêm và thẻ ôn, bỏ thẻ mồ côi', () => {
  const s = fresh(); s.own = [{ id: 'toi-1', word: 'cozy', vi: 'ấm cúng', en: 'A cozy room.' }]; s.cards['toi-1'] = { step: 0, due: '2026-12-24', lapses: 0 };
  assert.deepEqual(parseImport(exportText(s)), s); s.cards['toi-9'] = s.cards['toi-1']; assert.equal(clean(s).cards['toi-9'], undefined);
});

test('chủ đề nào cũng có hình giấy và được lưu sẵn để mất mạng vẫn hiện', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const t of TOPICS) { assert.ok(existsSync(new URL(`../hinh/chu-de/${t.id}.webp`, import.meta.url)), t.id); assert.ok(sw.includes(`'hinh/chu-de/${t.id}.webp'`), t.id); }
});
test('chủ đề học tiếp: người mới, đang học dở, học xong một phần, học hết', () => {
  const card = { step: 0, due: '2026-12-24', lapses: 0 }, cards = (id, n) => Object.fromEntries(TOPICS.find(t => t.id === id).words.slice(0, n).map(w => [w.id, card]));
  const of = c => { const x = nextTopic(c); return x && [x.topic.id, x.known, x.left, x.first]; };
  assert.deepEqual(of({}), ['cong-viec', 0, 15, true]);
  assert.deepEqual(of({ 'bac-the': card }), ['cong-viec', 0, 15, true]);
  assert.deepEqual(of({ ...cards('an-uong', 10), ...cards('di-lai', 5) }), ['di-lai', 5, 10, false], 'lấy chủ đề mới học gần nhất');
  assert.deepEqual(of({ ...cards('an-uong', 10), ...cards('di-lai', 15) }), ['an-uong', 10, 5, false], 'chủ đề đã xong thì bỏ qua');
  assert.deepEqual(of(cards('cong-viec', 15)), ['mua-sam', 0, 15, false]);
  assert.equal(of(Object.fromEntries(Object.keys(TOPIC_WORDS).map(id => [id, card]))), null);
});

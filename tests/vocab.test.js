import test from 'node:test'; import assert from 'node:assert/strict';
import { TOPICS, TOPIC_WORDS } from '../js/vocab.js'; import { TOPIC_ART } from '../js/art.js'; import { WORDS } from '../js/course.js'; import { clean, cleanWord, fresh, parseImport, exportText } from '../js/store.js';
test('20 chủ đề, 370 từ, không trùng với bài học', () => {
  assert.equal(TOPICS.length, 20); assert.ok(TOPICS.every((t, i) => t.words.length === (i < 6 ? 15 : 20) && TOPIC_ART[t.id])); assert.equal(Object.keys(TOPIC_WORDS).length, 370);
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

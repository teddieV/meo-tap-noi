import test from 'node:test'; import assert from 'node:assert/strict';
import { COURSE, UNITS, WORDS, TASKS, SOURCES } from '../js/course.js'; import { LESSONS } from '../js/lessons.js'; import { tokens } from '../js/text.js';
const forms = s => (s.match(/\{[^{}]+\}/g) || []);
test('10 bài, 80 từ, 50 câu ngữ pháp', () => {
  assert.equal(COURSE.length, 2); assert.equal(UNITS.length, 10); assert.equal(Object.keys(WORDS).length, 80); assert.equal(Object.keys(TASKS).length, 50);
  assert.equal(new Set(UNITS.map(u => u.id)).size, 10); assert.equal(new Set(Object.values(WORDS).map(w => w.word)).size, 80);
});
for (const u of UNITS) test('bài ' + u.id, () => {
  assert.ok(LESSONS.some(l => l.id === u.talk));
  for (const w of u.words) { assert.ok(forms(w.en).length, w.word); assert.ok(w.vi && w.exVi); }
  // Bài đọc phải dùng lại cả 8 từ, kể cả từ tách đôi như “remind … of”.
  const marks = forms(u.reading.text.join(' ')).join(' ').toLowerCase();
  const past = { go: 'went', give: 'gave', dry: 'dried', come: 'came' };
  for (const w of u.words) assert.ok([w.word.split(' ')[0].slice(0, 3), past[w.word.split(' ')[0]] ?? '#'].some(x => marks.includes(x.toLowerCase())), 'bài đọc thiếu ' + w.word);
  const size = u.reading.text.join(' ').split(/\s+/).length; assert.ok(size >= 95 && size <= 170, 'độ dài ' + size);
  assert.equal(u.dictation.length, 4); assert.equal(u.writing.starters.length, 3);
  for (const t of [...u.grammar.tasks, ...u.reading.questions]) {
    assert.ok(t.why, t.q);
    if (t.options) { assert.equal(t.options.length, 3); assert.equal(new Set(t.options).size, 3); } else assert.ok(t.answers.every(a => tokens(a).length), t.q);
  }
});
test('link ngoài đều là https', () => { for (const [, l] of SOURCES) for (const [, u] of l) assert.equal(new URL(u).protocol, 'https:'); });

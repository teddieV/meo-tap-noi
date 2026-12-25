import test from 'node:test'; import assert from 'node:assert/strict';
import { useLevels, byLevel, levelWord } from '../js/bac.js'; import { SENTENCES } from '../js/cau-vi-du.js'; import { twin, sameIds } from '../js/trung.js'; import { WORDS } from '../js/course.js'; import { TOPIC_WORDS } from '../js/vocab.js';
import { file, ready, batches, check, tooHard, length } from './cau.js';
ready(SENTENCES); const all = batches(SENTENCES), rows = all.flatMap(b => b.rows), find = word => levelWord(`bac-${word.toLowerCase()}`);
for (const b of all) test(`câu ví dụ, đợt ${b.name}`, () => assert.deepEqual(b.name === 'A1 0' ? check(b, find).filter(x => !x.startsWith('khung') && !/câu bắt đầu/.test(x)) : check(b, find), []));
test('mỗi từ một câu, không câu nào trùng nhau', () => { for (const pick of [r => r[0].toLowerCase(), r => r[1].replace(/[{}]/g, '').toLowerCase()]) { const seen = new Set(), twice = rows.map(pick).filter(x => seen.has(x) || !seen.add(x)); assert.deepEqual(twice, []); } });
test('từ cùng nghĩa với chủ đề hay bài học thì dùng lại câu, từ chưa có câu thì vẫn như cũ', () => {
  for (const id of sameIds()) { const w = levelWord(twin(id)); if (w) assert.ok(w.en, twin(id)); }
  assert.equal(levelWord('bac-meeting').en, (TOPIC_WORDS['cd-cong-viec-5'] ?? WORDS['cd-cong-viec-5']).en);
  useLevels(file); assert.equal(levelWord('bac-to').en, '', 'không tải được câu thì thẻ vẫn có'); ready(SENTENCES);
});

import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useLevels, byLevel, levelWord, wordsOf } from '../js/bac.js'; import { SENTENCES } from '../js/cau-vi-du.js'; import { twin, sameIds } from '../js/trung.js'; import { WORDS } from '../js/course.js'; import { TOPIC_WORDS } from '../js/vocab.js';
const file = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'), rows = SENTENCES.trim().split('\n').map(r => r.split('|'));
useLevels(file, SENTENCES);
/** Dạng chia bất quy tắc đang dùng trong câu. Viết thêm câu thì bổ sung ở đây. */
const IRREGULAR = { made: 'make', bought: 'buy', children: 'child', "don't": 'do' };
/** Các dạng gốc có thể có của một chữ. */
export const roots = x => { const w = x.toLowerCase(), out = [w, IRREGULAR[w]]; for (const [end, back] of [['s', ''], ['es', ''], ['ies', 'y'], ['ed', ''], ['ed', 'e'], ['ied', 'y'], ['ing', ''], ['ing', 'e'], ['er', ''], ['er', 'e'], ['est', ''], ['est', 'e'], ['ier', 'y'], ['iest', 'y'], ["'s", '']]) if (w.endsWith(end) && w.length > end.length + 1) { const stem = w.slice(0, -end.length) + back; out.push(stem); if (/(.)\1$/.test(stem)) out.push(stem.slice(0, -1)); } return out.filter(Boolean); };
test('câu ví dụ: đúng một dòng cho một từ có thật, 4 tới 9 chữ, có bản dịch', () => {
  for (const r of rows) { const [word, en, vi] = r; assert.equal(r.length, 3, word); assert.ok(levelWord(`bac-${word.toLowerCase()}`), word); assert.equal(twin(`bac-${word.toLowerCase()}`), undefined, `${word}: dùng lại câu ở chủ đề`);
    const n = en.split(' ').length; assert.ok(n >= 4 && n <= 9, `${word}: ${n} chữ`); assert.match(en, /[.?!]$/); assert.match(vi, /^\p{Lu}.*[.?!]$/u); }
  assert.equal(new Set(rows.map(r => r[0].toLowerCase())).size, rows.length); assert.equal(new Set(rows.map(r => r[1].replace(/[{}]/g, ''))).size, rows.length);
});
test('chỗ trống là đúng từ hoặc dạng chia của nó', () => {
  for (const [word, en] of rows) { const gaps = en.match(/\{[^{}]+\}/g) ?? []; assert.equal(gaps.length, 1, word); assert.ok(roots(gaps[0].slice(1, -1)).includes(word.toLowerCase()), `${word}: ${en}`); }
});
test('chữ khác trong câu không khó hơn bậc của từ', () => {
  const levels = Object.keys(byLevel).sort(), upTo = l => new Set(levels.slice(0, levels.indexOf(l) + 1).flatMap(wordsOf).flatMap(w => w.word.toLowerCase().split(' ')));
  for (const [word, en] of rows) { const easy = upTo(levelWord(`bac-${word.toLowerCase()}`).level); for (const x of en.replace(/\{[^}]+\}/, '').match(/[A-Za-z']+/g)) assert.ok(roots(x).some(r => easy.has(r)), `${word}: “${x}” khó hơn bậc`); }
});
test('từ cùng nghĩa với chủ đề hay bài học thì dùng lại câu, từ chưa có câu thì vẫn như cũ', () => {
  for (const id of sameIds()) { const w = levelWord(twin(id)); if (w) assert.ok(w.en, twin(id)); }
  assert.equal(levelWord('bac-meeting').en, (TOPIC_WORDS['cd-cong-viec-5'] ?? WORDS['cd-cong-viec-5']).en); assert.equal(levelWord('bac-first').en, '');
  useLevels(file); assert.equal(levelWord('bac-to').en, '', 'không tải được câu thì thẻ vẫn có'); useLevels(file, SENTENCES);
});

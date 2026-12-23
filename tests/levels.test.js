import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
import { GRAMMAR, GRAMMAR_TASKS, LEVELS, TIERS, QUIZ } from '../js/ngu-phap.js'; import { useLevels, byLevel, packsOf, levelWord, TOTAL, KNOWN } from '../js/bac.js';
import { SOUNDS, PAIRS } from '../js/am.js'; import { FORMULAS, VERBS } from '../js/cong-thuc.js'; import { clean, fresh, parseImport, exportText } from '../js/store.js';
const LIST = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8');
test('ngữ pháp: đủ sáu bậc, mỗi mức đủ câu, không trùng', () => {
  assert.equal(GRAMMAR.length, 40); assert.equal(new Set(GRAMMAR.map(l => l.id)).size, 40); assert.equal(Object.keys(GRAMMAR_TASKS).length, 480);
  for (const [level] of LEVELS) assert.ok(GRAMMAR.some(l => l.level === level), level);
  for (const l of GRAMMAR) { assert.ok(l.formula.length && l.points.length); for (const [t] of TIERS) assert.equal(l.tasks[t].length, QUIZ, l.id + t); }
  for (const t of Object.values(GRAMMAR_TASKS)) { assert.ok(t.q && t.why && t.about, t.id); if (t.options) assert.ok(new Set(t.options).size === t.options.length && t.options.length >= 2, t.id); else assert.ok(t.answers.length && t.answers.every(Boolean), t.id); }
});
test('từ theo bậc: đủ cột, không trùng, đủ sáu bậc', () => {
  const rows = LIST.trim().split('\n').map(r => r.split('\t')); assert.equal(rows.length, TOTAL); assert.ok(rows.every(r => r.length === 5 && r[1] && r[4]));
  assert.equal(new Set(rows.map(r => r[1].toLowerCase())).size, TOTAL); assert.ok(!/[<>]/.test(LIST));
  useLevels(LIST); assert.deepEqual(Object.keys(byLevel), LEVELS.map(l => l[0])); assert.equal(packsOf('A1').flat().length, byLevel.A1.length); assert.equal(levelWord('bac-' + byLevel.A1[0].word.toLowerCase()), byLevel.A1[0]);
});
test('lưu: giữ điểm kiểm tra và thẻ từ theo bậc, bỏ dữ liệu lạ', () => {
  const s = fresh(), card = { step: 0, due: '2026-12-24', lapses: 0 }; s.quiz[GRAMMAR[0].id] = { de: 4 };
  for (const w of LIST.trim().split('\n')) s.cards['bac-' + w.split('\t')[1].toLowerCase()] = card;
  s.cards[GRAMMAR[0].tasks.de[0].id] = card; assert.deepEqual(parseImport(exportText(s)), s);
  const bad = clean({ quiz: { x: { de: 4 }, [GRAMMAR[0].id]: { de: 9, la: 1 } }, cards: { 'bac-<img src=x>': card, 'gp-khong-co': card, __proto__: card } }); assert.deepEqual(bad.quiz, {}); assert.deepEqual(bad.cards, {});
});
test('từ đã biết không bao giờ đến hạn ôn', () => assert.ok(KNOWN > '2100-01-01'));
test('bảng tra: 44 âm, cặp âm có trong bảng, công thức trỏ đúng bài', () => {
  const all = SOUNDS.flatMap(s => s[1]), names = all.map(s => s[0]); assert.equal(names.length, 44); assert.equal(new Set(names).size, 44); assert.ok(all.every(s => s[1] && s[2].split(' ').length === 3));
  for (const [a, b, list] of PAIRS) { assert.ok(names.includes(a) && names.includes(b)); for (const p of list.split('|')) assert.equal(p.split(' ').length, 2, p); }
  const ids = new Set(GRAMMAR.map(l => l.id)); for (const [name, id, rows] of FORMULAS.flatMap(f => f[1])) { assert.ok(!id || ids.has(id), name); assert.ok(rows.every(r => r.length === 2 && r[0] && r[1]), name); }
  assert.ok(VERBS.every(v => v.length === 4 && v.every(Boolean))); assert.equal(new Set(VERBS.map(v => v[0])).size, VERBS.length);
});
test('mọi file js đều được lưu để dùng khi mất mạng', () => { const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'); for (const f of readdirSync(new URL('../js/', import.meta.url))) assert.ok(sw.includes(`'js/${f}'`), f); });
test('chọn bộ từ học tiếp', async () => {
  const { useLevels, byLevel, nextPack } = await import('../js/bac.js');
  const rows = (level, n) => Array.from({ length: n }, (_, i) => `${level}\t${level}x${i}\t\t\tnghĩa`);
  useLevels([...rows('A1', 20), ...rows('B1', 45), ...rows('B2', 25)].join('\n'));
  const cards = (...picks) => Object.fromEntries(picks.flatMap(([l, n]) => byLevel[l].slice(0, n).map(w => [w.id, {}])));
  const at = (c, level) => { const p = nextPack(c, level); return p && [p.level, p.n, p.known]; };
  assert.deepEqual(at({}), ['B1', 1, 0]); assert.equal(nextPack({}).first, true);
  assert.deepEqual(at(cards(['B1', 25])), ['B1', 2, 5]); assert.equal(nextPack(cards(['B1', 25])).first, false);
  assert.deepEqual(at(cards(['B1', 20], ['B2', 3])), ['B1', 2, 0]); // theo bậc học nhiều nhất
  assert.deepEqual(at(cards(['B1', 45])), ['B2', 1, 0]); // xong bậc thì lên bậc trên
  assert.deepEqual(at(cards(['B1', 45], ['B2', 25])), ['A1', 1, 0]);
  assert.deepEqual(at(cards(['B1', 45]), 'A1'), ['A1', 1, 0]); assert.equal(at(cards(['B1', 45]), 'B1'), null);
  assert.equal(at(cards(['A1', 20], ['B1', 45], ['B2', 25])), null);
  assert.deepEqual(at({ [byLevel.B1[41].id]: {} }, 'B1'), ['B1', 3, 1]); // bộ đang dở đứng trước bộ chưa học
});
test('nhận ra chữ tiếng Việt có dấu', async () => {
  const { isVietnamese } = await import('../js/dict.js');
  for (const w of ['chạy', 'bàn', 'đi', 'xin chào', 'ăn', 'nước', 'bán', 'cà phê', 'chạy'.normalize('NFD')]) assert.ok(isVietnamese(w), w);
  for (const w of ['get', 'café', 'naïve', 'jalapeño', 'fiancée', "it's", 'well-known', 'à la carte', '']) assert.ok(!isVietnamese(w), w);
});
test('bậc A1: đủ phiên âm, tối đa 3 nghĩa, khóa từ giữ nguyên', () => {
  const a1 = LIST.trim().split('\n').map(r => r.split('\t')).filter(r => r[0] === 'A1'); assert.equal(a1.length, 921);
  for (const [, word, ipa, , vi] of a1) { assert.ok(ipa, 'thiếu phiên âm: ' + word); assert.ok(vi.split(';').length <= 3, word); }
  const get = w => a1.find(r => r[1] === w); assert.equal(get('wind')[2], 'wɪnd'); assert.match(get('still')[4], /^vẫn/); useLevels(LIST); assert.ok(levelWord('bac-miss')); assert.ok(levelWord('bac-may'));
});

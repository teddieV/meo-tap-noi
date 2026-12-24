import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
import { GRAMMAR, GRAMMAR_TASKS, LEVELS, TIERS, QUIZ } from '../js/ngu-phap.js'; import { useLevels, byLevel, packsOf, levelWord, TOTAL, KNOWN } from '../js/bac.js';
import { IPA, FIXED } from '../js/ipa.js'; import { SOUNDS, PAIRS, soundsIn, toCard } from '../js/am.js'; import { BASE } from '../js/nen-tang.js'; import { FORMULAS, VERBS } from '../js/cong-thuc.js'; import { clean, fresh, parseImport, exportText } from '../js/store.js';
const LIST = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8');
test('ngữ pháp: đủ sáu bậc, mỗi mức đủ câu, không trùng', () => {
  assert.equal(GRAMMAR.length, 40); assert.equal(new Set(GRAMMAR.map(l => l.id)).size, 40); assert.equal(Object.keys(GRAMMAR_TASKS).length, 480);
  for (const [level] of LEVELS) assert.ok(GRAMMAR.some(l => l.level === level), level);
  for (const l of GRAMMAR) { assert.ok(l.formula.length && l.points.length); for (const [t] of TIERS) assert.equal(l.tasks[t].length, QUIZ, l.id + t); }
  for (const t of Object.values(GRAMMAR_TASKS)) { assert.ok(t.q && t.why && t.about, t.id); if (t.options) assert.ok(new Set(t.options).size === t.options.length && t.options.length >= 2, t.id); else assert.ok(t.answers.length && t.answers.every(Boolean), t.id); }
});
test('từ theo bậc: đủ cột, không trùng, đủ sáu bậc', () => {
  const rows = LIST.trim().split('\n').map(r => r.split('\t')); assert.equal(rows.length, TOTAL); assert.ok(rows.every(r => (r.length === 5 || r.length === 6 && r[5]) && r[1] && r[4]));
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
test('bảng tra: 46 âm, cặp âm có trong bảng, công thức trỏ đúng bài', () => {
  const all = SOUNDS.flatMap(s => s[1]), names = all.map(s => s[0]); assert.equal(names.length, 46); assert.equal(new Set(names).size, 46); assert.ok(all.every(s => s[1] && s[2].split(' ').length === 3));
  for (const [a, b, list] of PAIRS) { assert.ok(names.includes(a) && names.includes(b)); for (const p of list.split('|')) assert.equal(p.split(' ').length, 2, p); }
  const ids = new Set(GRAMMAR.map(l => l.id)); for (const [name, id, rows] of FORMULAS.flatMap(f => f[1])) { assert.ok(!id || ids.has(id), name); assert.ok(rows.every(r => r.length === 2 && r[0] && r[1]), name); }
  assert.ok(VERBS.every(v => v.length === 4 && v.every(Boolean))); assert.equal(new Set(VERBS.map(v => v[0])).size, VERBS.length);
});
test('mọi file js đều được lưu để dùng khi mất mạng', () => { const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'); for (const f of readdirSync(new URL('../js/', import.meta.url))) assert.ok(sw.includes(`'js/${f}'`), f); });
test('chọn bộ từ học tiếp', async () => {
  const { useLevels, byLevel, nextPack } = await import('../js/bac.js');
  const rows = (level, n) => Array.from({ length: n }, (_, i) => `${level}\t${level}x${i}\t\t\tnghĩa`);
  useLevels([...rows('A1', 20), ...rows('B1', 45), ...rows('B2', 25)].join('\n'));
  const { BASE, SHARED, GROUPS } = await import('../js/nen-tang.js'), more = Object.fromEntries(GROUPS.filter(g => g.level === 'B1').flatMap(g => g.packs.flat()).map(w => [w.id ?? w.shared, {}])), base = Object.fromEntries([...BASE.keys(), ...SHARED.keys()].map(id => [id, {}]));
  assert.equal(nextPack({ 'cd-suc-khoe-7': {}, 'tu-dem-mat-dien-6': {} }).level, 'B1'); // thẻ dùng chung học ở chủ đề không kéo về A1
  const cards = (...picks) => Object.fromEntries(picks.flatMap(([l, n]) => byLevel[l].slice(0, n).map(w => [w.id, {}])));
  const at = (c, level) => { const p = nextPack(c, level); return p && [p.level, p.n, p.known]; };
  assert.deepEqual(at({}), ['B1', 1, 0]); assert.equal(nextPack({}).first, true);
  assert.deepEqual(at(cards(['B1', 25])), ['B1', 2, 5]); assert.equal(nextPack(cards(['B1', 25])).first, false);
  assert.equal(nextPack(cards(['B1', 20], ['B2', 3])).key, 'them-B1-1'); assert.deepEqual(at({ ...more, ...cards(['B1', 20], ['B2', 3]) }), ['B1', 2, 0]); // theo bậc học nhiều nhất
  assert.deepEqual(at({ ...more, ...cards(['B1', 45]) }), ['B2', 1, 0]); // xong bậc thì lên bậc trên
  assert.deepEqual(at({ ...more, ...cards(['B1', 45], ['B2', 25]) }), ['A1', 1, 0]);
  assert.deepEqual(at(cards(['B1', 45]), 'A1'), ['A1', 1, 0]); assert.equal(at({ ...more, ...cards(['B1', 45]) }, 'B1'), null);
  assert.deepEqual(at({ ...base, ...cards(['A1', 5]) }, 'A1'), ['A1', 1, 5]); assert.equal(nextPack({ ...base }, 'A1').key, 'A1-1'); assert.equal(nextPack({}, 'A1').key, 'nen-1');
  assert.equal(at({ ...base, ...cards(['A1', 20], ['B1', 45], ['B2', 25]) }), null);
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
  const get = w => a1.find(r => r[1] === w); assert.equal(get('wind')[2], 'wɪnd~gió'); assert.match(get('still')[4], /^vẫn/); useLevels(LIST); assert.ok(levelWord('bac-miss')); assert.ok(levelWord('bac-may'));
});
/* ---------- Phiên âm ---------- */
const DICT = readFileSync(new URL('../data/tu-dien.txt', import.meta.url), 'utf8'), SOURCE = readFileSync(new URL('../scripts/phien-am.txt', import.meta.url), 'utf8');
const heard = new Map(); for (const r of DICT.split('\n')) { const [w, i] = r.split('\t'), k = w.toLowerCase(); if (!heard.has(k)) heard.set(k, i); }
const LEVEL = LIST.trim().split('\n').map(r => r.split('\t'));
test('cùng từ, cùng nghĩa thì phiên âm giống nhau ở thẻ bậc, từ điển và từ chủ đề', () => {
  // Thẻ chỉ dạy một nghĩa thì ghi đúng một trong các cách đọc của từ điển, kèm nghĩa của nó.
  const same = (word, ipa, where) => { const dict = heard.get(word.toLowerCase()); if (!dict || !ipa) return; const all = dict.split(';'); for (const x of ipa.split(';')) assert.ok(all.includes(x), `${where}: ${word} /${ipa}/ khác từ điển /${dict}/`); };
  for (const [, word, ipa] of LEVEL) same(word, ipa, 'bậc');
  for (const [word, ipa] of Object.entries(IPA)) same(word, ipa, 'chủ đề');
  const topic = new Map(Object.entries(IPA).map(([w, i]) => [w.toLowerCase(), i]));
  for (const [, word, ipa] of LEVEL) { const t = topic.get(word.toLowerCase()); if (t && !t.includes('~')) assert.equal(ipa, t, word); }
});
test('nguồn phiên âm chung đã được áp vào mọi file', () => {
  const rows = SOURCE.split('\n').filter(l => l && !'#@'.includes(l[0])).map(l => l.split('|')); assert.equal(new Set(rows.map(r => r[0].toLowerCase())).size, rows.length);
  for (const [word, ipa] of rows) { const key = word.toLowerCase(); assert.equal(FIXED[key], ipa, word); if (heard.has(key)) assert.equal(heard.get(key), ipa, 'từ điển: ' + word); const card = LEVEL.find(r => r[1].toLowerCase() === key); if (card) assert.ok(card[2] && card[2].split(';').every(x => ipa.split(';').includes(x)), 'bậc: ' + word); }
  const several = [...heard.values(), ...LEVEL.map(r => r[2]), ...Object.values(IPA)].filter(i => i.includes(';'));
  for (const i of several) { const parts = i.split(';').map(x => x.split('~')); assert.equal(new Set(parts.map(p => p[0])).size, parts.length, i); assert.ok(parts.every(p => p[1]) || (parts.length === 2 && !parts[0][1] && ['nói nhanh', 'nhấn mạnh', 'trước nguyên âm'].includes(parts[1][1])), i); }
});
test('bảng IPA khớp thẻ: ký hiệu nào trên thẻ cũng có trong bảng, âm nào trong bảng cũng có trên thẻ', () => {
  const cards = [...LEVEL.map(r => [r[1], r[2]]), ...Object.entries(IPA), ...Object.entries(FIXED), ...[...BASE.values()].map(w => [w.word, w.ipa])], met = new Set();
  for (const [word, ipa] of cards) for (const x of (ipa || '').split(';').filter(Boolean)) { const got = soundsIn(x.split('~')[0]); assert.ok(got, `${word} /${x}/`); got.forEach(s => met.add(s)); }
  for (const [s] of SOUNDS.flatMap(x => x[1])) { assert.ok(met.has(s), 'không thẻ nào dùng ' + s); assert.doesNotMatch(s, /[ɒː]/); }
  // Từ lưu từ từ điển cũng thành thẻ: đổi về cách ghi của app, ghi hỏng thì không hiện
  let lost = 0; for (const r of DICT.split('\n')) { const [word, ipa] = r.split('\t'); for (const x of (ipa || '').split(';').filter(Boolean)) { const s = toCard(x.split('~')[0], word); if (s) assert.ok(soundsIn(s), word); else lost++; } } assert.ok(lost < 15, 'mất ' + lost);
  assert.equal(toCard('ˈdɒdʒi', 'dodgy'), 'ˈdɑdʒi'); assert.equal(toCard('ˈbɑːkəʊd', 'barcode'), 'ˈbɑrkoʊd'); assert.equal(toCard('ˈliːtə(r)', 'litre'), 'ˈlitər'); assert.equal(toCard('ˈɡɜːli', 'girly'), 'ˈgɜrli'); assert.equal(toCard('saibesIkjereti', 'cybersecurity'), '');
});
test('từ ví dụ của mỗi âm có đúng âm đó, mỗi cặp luyện nghe chỉ khác đúng một âm', () => {
  const say = w => { const x = LEVEL.find(r => r[1] === w)?.[2] || IPA[w] || heard.get(w); return x && soundsIn(toCard(x.split(';')[0].split('~')[0], w)); };
  for (const [s, , words] of SOUNDS.flatMap(x => x[1])) for (const w of words.split(' ')) { const got = say(w); if (got) assert.ok(got.includes(s) || (s === 'r' && got.some(x => x.endsWith('r'))), `${w} không có âm ${s}: ${got}`); }
  for (const [a, b, list] of PAIRS) for (const p of list.split('|')) { const [x, y] = p.split(' ').map(say); if (!x || !y) continue; const diff = x.map((s, i) => [s, y[i]]).filter(([s, t]) => s !== t); assert.equal(x.length, y.length, p); assert.deepEqual(diff, [[a, b]], p); }
});
test('phiên âm không nằm trong phần nghĩa của thẻ bậc', () => { for (const [, word, , , vi] of LEVEL) assert.doesNotMatch(vi, /\/[^/]*[ˈəɪʊæɑɔʌðθʃʒŋ][^/]*\//, word); });

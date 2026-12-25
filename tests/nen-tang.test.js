import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
import { BASE, SHARED, GROUPS } from '../js/nen-tang.js'; import { WORDS } from '../js/course.js'; import { TOPIC_WORDS } from '../js/vocab.js'; import { synonymHint, IN_SENTENCE } from '../js/dong-nghia.js'; import { ALL, TOTAL, useLevels, setsOf, wordsOf, levelWord, isPackId } from '../js/bac.js';
import { clean } from '../js/store.js'; import { tokens } from '../js/text.js'; import { FIXED } from '../js/ipa.js'; import { reviewable, dueNow } from '../js/on-tap.js';
const LIST = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'); useLevels(LIST);
const get = w => BASE.get('nen-' + w);
const ONE = GROUPS[0].packs.flat(), TWO = GROUPS[1].packs.flat();
test('hai nhóm nền tảng: 77 và 57 từ, bộ 10 tới 13 từ, từ nào cũng đủ nghĩa, phiên âm, câu và bản dịch', () => {
  assert.equal(ONE.length, 77); assert.equal(TWO.length, 57); assert.deepEqual(GROUPS.slice(2).map(g => g.packs.flat().length), [45, 26]); assert.equal(BASE.size, 77 + 19 + 11 + 8); assert.equal(SHARED.size, 38 + 34 + 18); assert.equal(ALL, TOTAL + BASE.size);
  for (const p of GROUPS.flatMap(g => g.packs)) assert.ok(p.length >= 10 && p.length <= 13, String(p.length));
  for (const w of [...BASE.values(), ...[...SHARED.keys()].map(id => levelWord(id) ?? WORDS[id] ?? TOPIC_WORDS[id])]) { assert.ok((w.ipa || !w.id.startsWith('nen')) && w.vi && w.exVi, w.word); assert.equal(w.en.match(/\{([^}]+)\}/g)?.length, 1, w.word); assert.deepEqual(tokens(/\{([^}]+)\}/.exec(w.en)[1]), tokens(w.word), w.word); assert.ok(w.vi.split(';').length <= 3); }
});
test('thứ tự: chào hỏi, đại từ, be/have/do, động từ, từ nối, còn lại, a/an/the', () => {
  const at = w => [...BASE.keys()].indexOf('nen-' + w), order = ['hello', 'i', 'be', 'did', 'go', 'lead', 'in', 'downstairs', 'very', 'next', 'a', 'an', 'the'].map(at);
  assert.ok(order.every(i => i >= 0)); assert.deepEqual(order, [...order].sort((a, b) => a - b)); assert.equal(at('the'), 76);
});
test('đúng các từ này chỉ luyện bằng câu có chỗ trống', () => {
  assert.deepEqual(ONE.filter(w => w.cloze).map(w => w.word).sort(), 'a an the be am is are was were been have has had do does did it that lot in on for about off'.split(' ').sort());
  assert.deepEqual(TWO.filter(w => w.cloze).map(w => w.word ?? w.shared).sort(), ['as', 'bac-more', 'bac-most', 'bac-up', 'so']);
});
test('nghĩa và phiên âm đã chốt', () => {
  assert.equal(get('one').vi, 'một; một cái'); assert.equal(get('been').vi, 'đã, đã từng'); assert.equal(get('had').exVi, 'Hồi đó mình có một căn nhà lớn.');
  assert.equal(get('a').ipa, 'ə;eɪ~nhấn mạnh'); assert.equal(get('an').ipa, 'ən;æn~nhấn mạnh'); assert.equal(get('the').ipa, 'ðə;ði~trước nguyên âm');
  for (const w of BASE.values()) { const f = FIXED[w.word.toLowerCase()]; if (f) assert.ok(w.ipa.split(';').every(x => f.split(';').includes(x)), w.word); }
});
test('nhóm nền tảng đứng đầu A1, bộ cũ giữ nguyên số và thứ tự', () => {
  const sets = setsOf('A1'); assert.deepEqual(sets.slice(0, 8).map(s => s.key), ['nen-1', 'nen-2', 'nen-3', 'nen-4', 'nen-5', 'nen-6', 'nen-7', 'nen2-1']);
  assert.deepEqual(sets.slice(11, 13).map(s => s.key), ['nen2-5', 'A1-1']); assert.deepEqual(setsOf('A2').slice(0, 5).map(s => s.key), ['them-A2-1', 'them-A2-2', 'them-A2-3', 'them-A2-4', 'A2-1']); assert.deepEqual(setsOf('B1').slice(0, 3).map(s => s.key), ['them-B1-1', 'them-B1-2', 'B1-1']); assert.equal(setsOf('B2')[0].key, 'B2-1'); assert.equal(wordsOf('A2').length, 1149 + 45); assert.equal(wordsOf('A1').length, 921 + 77 + 57);
  const order = LIST.trim().split('\n').map(r => r.split('\t').slice(0, 2).join(' ')).join('\n'); assert.equal(createHash('sha256').update(order).digest('hex'), '8ba607ff9ac6a1fecddf3a4750abba5caace51ad4e49c842bd4faff6b397cfa8');
});
test('tiến độ nhóm nền tảng còn nguyên khi tải lại, và có trong lượt ôn', () => {
  const card = { step: 1, due: '2020-01-01', lapses: 2 }, raw = { cards: Object.fromEntries([...BASE.keys(), 'bac-close'].map(id => [id, card])) }, kept = clean(raw).cards;
  assert.equal(Object.keys(kept).length, BASE.size + 1); assert.deepEqual(kept['nen-ok'], card); assert.equal(Object.keys(reviewable(kept)).length, BASE.size + 1); assert.equal(dueNow(kept).words, BASE.size + 1); assert.ok(isPackId('nen-a')); assert.ok(!isPackId('nen-khongco')); assert.equal(levelWord('nen-i').word, 'I');
});
test('từ đồng nghĩa được gõ lại, từ khác nghĩa thì không', () => {
  assert.equal(synonymHint('close', 'shut', get('shut')), 'Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng s');
  for (const [t, w] of [['begin', 'start'], ['Repair', 'fix'], ['choose', 'pick']]) assert.match(synonymHint(t, w, get(w)), /^Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng .$/);
  assert.equal(synonymHint('hello', 'hi', get('hi')), 'Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng h và có 2 chữ cái'); assert.ok(synonymHint('hi', 'Hello', get('hello')));
  assert.ok(synonymHint('shut', 'close', { word: 'close', vi: 'đóng' })); assert.equal(synonymHint('shut', 'close', { word: 'close', vi: 'gần' }), '');
  for (const t of ['shut', 'open', '']) assert.equal(synonymHint(t, 'shut', get('shut')), '');
});
test('từ đồng nghĩa phải đúng trong câu đang hỏi', () => {
  const hint = (t, id) => { const w = levelWord(id) ?? WORDS[id] ?? TOPIC_WORDS[id]; return synonymHint(t, /\{([^}]+)\}/.exec(w.en)?.[1] ?? w.word, w); };
  for (const [t, id] of [['type', 'nen-kind'], ['gift', 'nen-present'], ['speak', 'bac-talk'], ['apartment', 'nen-flat'], ['over', 'bac-above'], ['above', 'nen-over'], ['near', 'bac-close'], ['kind', 'bac-type'], ['present', 'bac-gift'], ['talk', 'bac-speak'], ['flat', 'bac-apartment']]) assert.ok(hint(t, id), `${t} → ${id}`);
  assert.equal(hint('close', 'bac-near'), '', 'the bank is close the school là sai'); assert.equal(hint('end', 'nen-finish'), ''); assert.equal(hint('above', 'bac-over'), '');
  for (const id of Object.keys(IN_SENTENCE)) assert.ok((levelWord(id) ?? WORDS[id] ?? TOPIC_WORDS[id])?.en, id);
});
test('thẻ dùng chung: một khóa cho cả hai nơi, có câu ví dụ, nghĩa động từ đứng đầu', () => {
  const one = setsOf('A1').flatMap(s => s.words).find(w => w.word === 'sleep'); assert.equal(one, levelWord('bac-sleep')); assert.equal(one.vi, 'ngủ; giấc ngủ'); assert.match(one.en, /\{sleep\}/);
  for (const w of ['help', 'talk', 'cut', 'win', 'home']) assert.ok(LIST.includes(`\t${w}\t`)); assert.equal(levelWord('bac-help').vi, 'giúp; sự giúp đỡ');
  // nghĩa khác thì thẻ riêng, thẻ cũ giữ nghĩa cũ
  for (const [w, now, old] of [['leave', /rời đi/, 'kỳ nghỉ phép'], ['live', /sống/, 'trực tiếp (phát sóng)'], ['mine', /^cái của tôi$/, 'mỏ'], ['use', /dùng/, 'cách dùng, công dụng']]) { assert.match(get(w).vi, now); assert.equal(levelWord('bac-' + w).vi, old); }
  assert.equal(get('live').ipa, 'lɪv~sống'); assert.equal(get('use').ipa, 'juz~dùng'); assert.ok(![...BASE.keys(), ...SHARED.keys()].some(k => k.endsWith('-judge')));
  assert.equal(levelWord('bac-around').ipa, 'əˈraʊnd'); assert.equal(levelWord('bac-outside').ipa, 'ˌaʊtˈsaɪd'); assert.equal(TOPIC_WORDS['cd-suc-khoe-7'].en, 'My feet {hurt}.');
});
test('từ bổ sung: khác nghĩa thì thẻ riêng đúng cách đọc, cùng nghĩa thì dùng chung', () => {
  for (const [w, ipa] of [['record', 'rɪˈkɔrd'], ['content', 'ˈkɑntent'], ['graduate', 'ˈgrædʒueɪt'], ['estimate', 'ˈestəmeɪt'], ['increase', 'ɪnˈkris']]) { assert.equal(get(w).ipa.split('~')[0], ipa); assert.notEqual(levelWord('bac-' + w).ipa.split('~')[0], ipa); }
  assert.equal(levelWord('bac-patient').vi, 'kiên nhẫn'); assert.equal(get('patient').vi, 'bệnh nhân'); assert.ok(setsOf('A2')[0].words.includes(levelWord('bac-hate')));
});
const A1 = new Set(wordsOf('A1').map(w => w.word.toLowerCase()));
test('các từ căn bản gặp được ở A1', () => { for (const w of 'get come see know think give eat sleep need live leave talk more yes no not who how go have do is the a I it'.split(' ')) assert.ok(A1.has(w.toLowerCase()), w); });
test('ảnh phản ứng của mèo: đủ file, thêm dưới 150 KB', () => { let n = 0; for (const f of ['nham', 'xuong', 'cuoi', 'nghieng', 'gio']) n += readFileSync(new URL(`../hinh/meo-${f}.webp`, import.meta.url)).length; assert.ok(n < 150 * 1024, String(n)); });
test('từ đồng nghĩa ghi cạnh câu ví dụ: fridge và refrigerator nhắc gõ lại, từ lạ thì không', () => {
  const w = { id: 'bac-fridge', word: 'fridge', vi: 'tủ lạnh', en: 'Put the milk back in the {fridge}.', syn: ['refrigerator'] };
  assert.match(synonymHint('Refrigerator', 'fridge', w), /bắt đầu bằng f/); assert.equal(synonymHint('freezer', 'fridge', w), ''); assert.equal(synonymHint('fridge', 'fridge', w), '');
  assert.ok(synonymHint('no one', 'nobody', { id: 'bac-nobody', word: 'nobody', vi: 'không ai', en: '{Nobody} was there.', syn: ['no one'] }));
});

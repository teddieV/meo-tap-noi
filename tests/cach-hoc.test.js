// Đợt nâng cách học: chấm gần đúng, đổi kiểu câu theo mức nhớ, hỏi trình độ, tách đã học với đã biết.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { judge, retryNote, inflect, oneOff, marks, typedMeaning } from '../js/chinh-ta.js';
import { OTHERS, HOMOPHONES } from '../js/tu-khac.js';
import { askKind, soundsLike, askLevel, PATHS } from '../js/kieu-on.js';
import { fresh, clean, exportText, parseImport } from '../js/store.js';
import { TOPICS, TOPIC_WORDS, topicProgress } from '../js/vocab.js';
import { WORDS } from '../js/course.js';
import { useLevels, allWords, KNOWN } from '../js/bac.js';
import { SENTENCES } from '../js/cau-vi-du.js';
import { review, addDays } from '../js/srs.js';

useLevels(readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8'), SENTENCES);
const form = w => (w.en.match(/\{[^}]+\}/g) ?? []).map(x => x.slice(1, -1)).join(' ') || w.word;
const word = name => Object.values(TOPIC_WORDS).find(w => w.word === name) ?? allWords().find(w => w.word === name);
const grade = (typed, name) => { const w = word(name); return judge(typed, form(w), w); };
const plainWord = word => ({ word, en: '', vi: '' });

test('gõ gần đúng: sai, thiếu, thừa một chữ hoặc đảo hai chữ thì được gõ lại', () => {
  for (const x of ['deadlin', 'deadlinee', 'deadlime', 'deadlnie', 'DEADLIN', 'dead line', 'dead-line']) assert.equal(grade(x, 'deadline'), 'chinh-ta', x);
  for (const x of ['deadline', 'Deadline ', 'deadline.']) assert.equal(grade(x, 'deadline'), 'dung', x);
  for (const x of ['dedlin', 'dead', 'xyz', '', '...']) assert.equal(grade(x, 'deadline'), 'sai', x);
  assert.equal(judge('user friendly', 'user-friendly', plainWord('user-friendly')), 'dung', 'gạch nối viết thành dấu cách vẫn đúng như trước');
  assert.equal(judge('userfriendly', 'user-friendly', plainWord('user-friendly')), 'chinh-ta');
});
test('từ dưới 5 chữ cái không có gần đúng, trừ khi chỉ thừa dấu cách', () => {
  for (const [x, w] of [['chjp', 'chip'], ['tal', 'talk'], ['fre', 'free']]) assert.equal(judge(x, w, plainWord(w)), 'sai', x);
  assert.equal(judge('chi p', 'chip', plainWord('chip')), 'chinh-ta');
});
test('đúng từ mà sai dạng thì được nhắc, gõ dạng gốc vẫn tính đúng như trước', () => {
  for (const [x, w] of [['deadlines', 'deadline'], ['resigned', 'resign'], ['resigning', 'resign'], ['applying for', 'apply for'], ['took notes', 'take notes']]) assert.ok(['dang', 'dung'].includes(grade(x, w)), `${x}: ${grade(x, w)}`);
  assert.equal(grade('deadlines', 'deadline'), 'dang');
  const w = { word: 'resign', en: 'She {resigned} last week.', vi: '' };
  assert.equal(judge('resign', 'resigned', w), 'goc'); assert.equal(judge('resigns', 'resigned', w), 'dang'); assert.equal(judge('resignd', 'resigned', w), 'chinh-ta');
  assert.equal(judge('are', 'is', { word: 'is', en: 'He {is} tired.', vi: '', cloze: true }), 'sai', 'từ chỉ học bằng câu thì sai dạng là sai');
});
test('cụm từ thiếu một từ hoặc sai giới từ thì được nhắc, không lộ đáp án', () => {
  for (const [x, w] of [['apply', 'apply for'], ['look', 'look for'], ['applying', 'apply for'], ['look up', 'look up to'], ['foot', 'on foot'], ['give me ride', 'give me a ride']]) assert.equal(grade(x, w), 'thieu', x);
  for (const [x, w] of [['apply to', 'apply for'], ['look at', 'look for'], ['get of', 'get off'], ['look up at', 'look up to']]) assert.equal(grade(x, w), 'gioi-tu', x);
  for (const [x, w] of [['look', 'look up to'], ['pay for', 'apply for'], ['design', 'apply for'], ['apply job', 'apply for'], ['for', 'look up to']]) assert.equal(grade(x, w), 'sai', x);
  assert.equal(grade('apply for', 'apply for'), 'dung'); assert.equal(retryNote('thieu'), 'Đúng rồi nhưng còn thiếu một từ'); assert.equal(retryNote('gioi-tu'), 'Xem lại giới từ');
  for (const w of allWords().filter(x => x.word.includes(' '))) for (const got of ['thieu', 'gioi-tu']) assert.ok(!retryNote(got).toLowerCase().includes(form(w).toLowerCase()));
});
test('gõ ra một từ khác có thật thì sai luôn, kèm nghĩa', () => {
  for (const [x, w] of [['quite', 'quiet'], ['quiet', 'quite'], ['dessert', 'desert'], ['desert', 'dessert'], ['resident', 'president'], ['design', 'resign'], ['whether', 'weather'], ['found', 'sound']]) {
    assert.equal(judge(x, w, plainWord(w)), 'sai', x); assert.ok(typedMeaning(x), 'có nghĩa: ' + x); }
  assert.match(typedMeaning('quite'), /“quite” nghĩa là: khá/); assert.equal(typedMeaning('deadlin'), '');
  assert.ok(OTHERS.size > 1500); assert.ok([...OTHERS.values()].filter(v => !v).length < 10);
});
test('mọi từ app dạy: gõ đúng là đúng, gõ dạng gốc không bao giờ sai', () => {
  for (const w of [...allWords(), ...Object.values(WORDS)]) { assert.equal(judge(form(w), form(w), w), 'dung', w.id); assert.notEqual(judge(w.word, form(w), w), 'sai', w.id); }
});
test('dạng chia', () => {
  for (const [w, list] of [['stop', 'stops stopped stopping'], ['study', 'studies studied studying'], ['write', 'writes wrote written writing'], ['box', 'boxes'], ['agree', 'agreed agreeing'], ['go', 'goes went gone going'], ['visit', 'visited visiting'], ['quit', 'quitting']]) for (const f of list.split(' ')) assert.ok(inflect(w).has(f), `${w} ${f}`);
  assert.ok(!inflect('farm').has('farmer')); assert.ok(oneOff('teh', 'the') && !oneOff('the', 'the') && !oneOff('abcd', 'badc'));
});
test('tô chữ sai, không mất chữ nào người học đã gõ', () => {
  const show = (a, b) => marks(a, b).map(x => x.ok ? x.c : `[${x.c}]`).join('');
  assert.equal(show('deadlime', ['deadline']), 'deadli[m]e'); assert.equal(show('deadlin', ['deadline']), 'deadlin[]'); assert.equal(show('quite', ['quiet']).replace(/[[\]]/g, ''), 'quite');
  assert.equal(show('xyz', ['deadline']), '[x][y][z]'); assert.ok(show('quite', ['quiet']).includes('['));
});
test('kiểu câu đổi theo mức nhớ, qua ngày 0, 1, 4, 11, 25', () => {
  const w = word('deadline'), kinds = []; let card = review(undefined, true, '2026-01-01'); // ngày 0
  for (const day of [1, 4, 11, 25]) { const today = addDays('2026-01-01', day); assert.equal(card.due, today, 'hạn ôn ngày ' + day); kinds.push(askKind(card.step, w)); card = review(card, true, today); }
  assert.deepEqual(kinds, ['thuong', 'thuong', 'nghe', 'hinh']); assert.equal(askKind(4, w), 'hinh');
});
test('thiếu câu, giọng hay hình thì về kiểu cũ', () => {
  const w = word('deadline');
  for (const step of [0, 1, 2, 3, 4]) { assert.equal(askKind(step, { ...w, en: '' }), 'thuong'); assert.equal(askKind(step, { ...w, cloze: true }), 'thuong'); assert.equal(askKind(step, w, { on: false }), 'thuong'); }
  assert.equal(askKind(2, w, { voice: false }), 'thuong'); assert.equal(askKind(3, w, { voice: false }), 'hinh'); assert.equal(askKind(3, w, { broken: true }), 'thuong');
});
test('từ đồng âm', () => { for (const x of ['fare', 'fair', 'meet', 'write', 'weather']) assert.ok(soundsLike(x), x); assert.ok(!soundsLike('deadline')); assert.ok(HOMOPHONES.size > 200); });
test('trường mới đi qua clean, file cũ vẫn nhập được', () => {
  const old = fresh(); delete old.path; delete old.settings.vary; old.cards = { 'cd-cong-viec-1': { step: 3, due: '2026-02-01', lapses: 1 }, 'bac-cat': { step: 4, due: KNOWN, lapses: 0 } };
  const s = parseImport(exportText(old)); assert.deepEqual(s.cards, old.cards); assert.equal(s.path, null); assert.equal(s.settings.vary, true); assert.equal(askLevel(s), false, 'đã có tiến độ thì không hỏi');
  for (const p of PATHS) assert.equal(clean({ path: p }).path, p); for (const p of ['D1', 3, {}, '<b>']) assert.equal(clean({ path: p }).path, null);
  assert.equal(clean({ settings: { vary: false } }).settings.vary, false); assert.equal(clean({ settings: { vary: 'x' } }).settings.vary, true);
});
test('chỉ hỏi trình độ khi chưa có gì', () => {
  assert.ok(askLevel(fresh())); assert.ok(askLevel(clean({})));
  for (const more of [{ path: 'sau' }, { cards: { a: 1 } }, { chua: ['x'] }, { done: ['x'] }, { parts: { x: ['tu'] } }, { quiz: { x: {} } }]) assert.equal(askLevel({ ...fresh(), ...more }), false);
});
test('chủ đề tách từ đã học với từ đã biết', () => {
  const ids = TOPICS[0].words.map(w => w.id), cards = {}, all = ids.length, count = () => topicProgress(cards, ids);
  assert.equal(count(), `${all} từ`); cards[ids[0]] = { step: 0, due: '2026-01-02', lapses: 0 }; assert.equal(count(), `Đã học 1/${all} từ`);
  cards[ids[1]] = { step: 4, due: KNOWN, lapses: 0 }; assert.equal(count(), `Đã học 1, đã biết 1, còn ${all - 2} từ`); delete cards[ids[0]]; assert.equal(count(), `Đã biết 1/${all} từ`);
});

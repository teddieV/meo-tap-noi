// Tra từ: nghĩa trên thẻ lên đầu; câu ví dụ khớp hình dùng chung; từ dễ gõ nhầm có nghĩa ngắn.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { useDict, lookup } from '../js/dict.js'; import { useLevels, levelWord, withCards } from '../js/bac.js'; import { fromVietnamese } from '../js/viet-anh.js';
import { SENTENCES } from '../js/cau-vi-du.js'; import { OTHERS } from '../js/tu-khac.js'; import { typedMeaning } from '../js/chinh-ta.js'; import { wordImage } from '../js/hinh-tu.js';
const data = f => readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'); useDict(data('tu-dien.txt'));
const vis = word => withCards(word, lookup(word).senses).map(s => s.vi);
const shown = (q, word) => fromVietnamese(q, 60).find(x => x.word.toLowerCase() === word)?.vi;

test('chưa tải được danh sách bậc thì tra như cũ', () => {
  for (const w of ['holiday', 'fear', 'mean']) assert.deepEqual(vis(w), lookup(w).senses.map(s => s.vi), w);
  assert.equal(shown('sự khiếp sợ', 'fear'), undefined); assert.equal(shown('ngày nghỉ', 'holiday'), lookup('holiday').senses.find(s => /ngày nghỉ/.test(s.vi)).vi);
});
test('từ dạy theo bậc: nghĩa trên thẻ đứng đầu', () => {
  useLevels(data('tu-theo-bac.txt'), SENTENCES);
  for (const w of ['holiday', 'fear', 'definitely']) assert.equal(vis(w)[0], levelWord(`bac-${w}`).vi, w);
  assert.equal(vis('Tuesday')[0], 'thứ Ba');
});
test('từ theo chủ đề vẫn đứng đầu, nghĩa bậc khác thì xếp ngay sau', () => {
  const last = vis('last'); assert.equal(last[0], 'dùng được, kéo dài'); assert.equal(last[1], levelWord('bac-last').vi);
});
const LINES = { land: 'đất, đất liền; hạ cánh', initial: 'ban đầu; chữ cái đầu của tên', record: 'kỷ lục; bản ghi; ghi âm, ghi hình', flat: 'phẳng; căn hộ (Anh-Anh)', patient: 'kiên nhẫn; bệnh nhân', moral: 'thuộc đạo đức; bài học rút ra', shift: 'ca làm việc; dịch chuyển', stick: 'cây gậy, que; dán, dính' };
test('từ có thẻ Nền tảng và thẻ bậc: dòng đầu đủ cả hai nghĩa, Nền tảng trước', () => {
  assert.equal(vis('mean')[0], 'có nghĩa là; muốn nói; xấu tính, keo kiệt'); assert.equal(vis('leave')[0], 'rời đi; để lại; kỳ nghỉ phép');
  assert.equal(vis('draw')[0], 'vẽ; trận hòa'); assert.ok(!vis('draw').slice(1).includes('trận hòa'), 'thẻ chủ đề không lặp lại');
});
test('tám từ nghĩa theo bậc đứng trước', () => {
  for (const [w, line] of Object.entries(LINES)) { assert.equal(vis(w)[0], line, w); for (const id of [`bac-${w}`, `nen-${w}`]) assert.notEqual(levelWord(id).vi, line, 'thẻ học không đổi: ' + id); }
  assert.equal(levelWord('nen-land').vi, 'hạ cánh'); assert.equal(levelWord('bac-record').vi, 'bản ghi; kỷ lục');
});
test('tra tiếng Việt cũng ra dòng gộp', () => {
  for (const [q, w, line] of [['hạ cánh', 'land', LINES.land], ['đất liền', 'land', LINES.land], ['dịch chuyển', 'shift', LINES.shift], ['keo kiệt', 'mean', 'có nghĩa là; muốn nói; xấu tính, keo kiệt']]) assert.equal(shown(q, w), line, q);
});
test('nghĩa trùng không lặp lại', () => {
  const senses = [{ pos: 'danh từ', vi: 'Nỗi sợ.' }, { pos: 'danh từ', vi: 'nỗi sợ, sự kính sợ' }];
  assert.deepEqual(withCards('fear', senses).map(s => s.vi), ['nỗi sợ', 'nỗi sợ, sự kính sợ'], 'trùng hẳn thì bỏ, còn ý mới thì giữ');
  assert.deepEqual(withCards('holiday', [{ pos: '', vi: 'ngày lễ' }, { pos: '', vi: 'kỳ nghỉ, ngày lễ' }]).map(s => s.vi), ['kỳ nghỉ; ngày lễ']);
  for (const w of ['holiday', 'hospital', 'deadline', 'advice']) assert.equal(new Set(vis(w)).size, vis(w).length, w);
});
test('tra tiếng Việt cũng hiện nghĩa trên thẻ trước', () => {
  const card = levelWord('bac-holiday').vi;
  assert.equal(shown('kỳ nghỉ', 'holiday'), card);
  assert.equal(shown('ngày nghỉ', 'holiday'), `${card} · ngày nghỉ`, 'khớp ở nghĩa từ điển: thẻ trước, sau đó chỉ thêm ý mới');
  assert.equal(shown('cuối cùng', 'last'), levelWord('bac-last').vi, 'thẻ nào khớp thì hiện thẻ đó');
});
test('holiday và fear: câu khớp hình đang dùng chung', () => {
  const h = levelWord('bac-holiday'), f = levelWord('bac-fear');
  assert.deepEqual([h.en, h.exVi, h.syn], ['We spent the {holiday} at the beach.', 'Nhà mình nghỉ lễ ở biển.', ['vacation']]);
  assert.deepEqual([f.en, f.exVi, f.syn], ['She has a {fear} of snakes.', 'Cô ấy có nỗi sợ rắn.', ['phobia']]);
  assert.equal(wordImage(h), 'hinh/tu/a1/vacation.webp'); assert.equal(wordImage(f), 'hinh/tu/a1/afraid.webp');
});
test('bốn từ dễ gõ nhầm có nghĩa ngắn', () => {
  for (const w of ['tory', 'font', 'frost', 'harper']) { assert.ok(OTHERS.get(w), w); assert.match(typedMeaning(w), /nghĩa là: \S/, w); }
  assert.deepEqual([...OTHERS].filter(([, v]) => !v), []);
});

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
test('từ dạy theo bậc: nghĩa trên thẻ đứng đầu, nhiều thẻ thì bậc thấp trước', () => {
  useLevels(data('tu-theo-bac.txt'), SENTENCES);
  for (const w of ['holiday', 'fear', 'definitely']) assert.equal(vis(w)[0], levelWord(`bac-${w}`).vi, w);
  assert.deepEqual(vis('mean').slice(0, 2), ['có nghĩa là; muốn nói', 'xấu tính, keo kiệt']);
  assert.equal(vis('Tuesday')[0], 'thứ Ba');
});
test('từ theo chủ đề vẫn đứng đầu, nghĩa bậc khác thì xếp ngay sau', () => {
  const last = vis('last'); assert.equal(last[0], 'dùng được, kéo dài'); assert.equal(last[1], levelWord('bac-last').vi);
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
  assert.equal(shown('keo kiệt', 'mean'), 'xấu tính, keo kiệt', 'thẻ nào khớp thì hiện thẻ đó');
});
test('holiday và fear: câu khớp hình đang dùng chung', () => {
  const h = levelWord('bac-holiday'), f = levelWord('bac-fear');
  assert.deepEqual([h.en, h.exVi, h.syn], ['We went to the beach on {holiday}.', 'Kỳ nghỉ vừa rồi nhà mình đi biển.', ['vacation']]);
  assert.deepEqual([f.en, f.exVi, f.syn], ['She has a {fear} of snakes.', 'Cô ấy có nỗi sợ rắn.', ['phobia']]);
  assert.equal(wordImage(h), 'hinh/tu/a1/vacation.webp'); assert.equal(wordImage(f), 'hinh/tu/a1/afraid.webp');
});
test('bốn từ dễ gõ nhầm có nghĩa ngắn', () => {
  for (const w of ['tory', 'font', 'frost', 'harper']) { assert.ok(OTHERS.get(w), w); assert.match(typedMeaning(w), /nghĩa là: \S/, w); }
  assert.deepEqual([...OTHERS].filter(([, v]) => !v), []);
});

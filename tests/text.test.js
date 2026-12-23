import test from 'node:test'; import assert from 'node:assert/strict';
import { compare, plain, hint, fold } from '../js/text.js';
test('plain bỏ dấu ngoặc chỗ trống', () => assert.equal(plain("I'm {Linh}. Hi"), "I'm Linh. Hi"));
test('rút gọn, hoa thường, dấu câu đều như nhau', () => {
  assert.equal(compare("I'm good at {cooking}.", 'I am good at singing').score, 1);
  assert.equal(compare("I don't have it", 'i do not have it').score, 1);
  assert.equal(compare('I cannot go', "I can't go").score, 1);
  assert.equal(compare("I’d like to go", 'I would like to go').score, 1);
});
test('số và dạng nói', () => {
  assert.equal(compare('three years', '3 years').score, 1);
  assert.equal(compare('I am going to do it', "I'm gonna do it").score, 1);
});
test('ngưỡng 80%', () => {
  assert.equal(compare('one two four five six', 'one two four five').pass, true);
  assert.equal(compare('one two four five six', 'one two four').pass, false);
});
test('chỉ ra từ thiếu, chỗ trống không bị chấm', () => {
  const r = compare('I work well {under pressure}.', 'I work');
  assert.deepEqual(r.words.filter(w => !w.slot && !w.ok).map(w => w.text), ['well']);
  assert.ok(r.words.filter(w => w.slot).length === 2);
});
test('sai thứ tự không được tính đủ', () => assert.ok(compare('I like you', 'you like I').score < 1));
test('không nói gì thì không đạt', () => { assert.equal(compare('Hello there', '').pass, false); assert.equal(compare('Hello there', '...').score, 0); });
test('ba mức gợi ý', () => {
  assert.equal(hint("I'm good at {art}.", 1), 'I__ g___ a_ a__.');
  assert.equal(hint("I'm good at {art}.", 2), "I'm …");
  assert.equal(hint("I'm good at {art}.", 3), '');
});
test('tìm không dấu', () => assert.equal(fold('Đang Tìm việc'), 'dang tim viec'));

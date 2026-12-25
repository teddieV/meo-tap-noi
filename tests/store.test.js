import test from 'node:test'; import assert from 'node:assert/strict';
import { fresh, clean, parseImport, exportText, load, save } from '../js/store.js';
test('xuất rồi nhập giữ nguyên', () => {
  const s = fresh(); s.level = 2; s.done = ['gioi-thieu']; s.cards['gioi-thieu-1'] = { step: 1, due: '2026-12-24', lapses: 0 };
  assert.deepEqual(parseImport(exportText(s)), s);
});
test('file hỏng hoặc không phải của app thì báo lỗi', () => {
  for (const t of ['', '{', '[]', 'null', '{"a":1}', '{"app":"meo-tap-noi"}']) assert.throws(() => parseImport(t));
});
test('trường lạ bị loại', () => {
  const s = clean({ level: 9, done: ['gioi-thieu', 'x', 'gioi-thieu', 5], cards: { 'gioi-thieu-1': { step: 99, due: 'abc' }, z: { step: 0, due: '2026-12-24' } }, progress: { 'gioi-thieu': { step: 7, index: -1 } }, settings: { rate: 'nhanh' }, mine: { 'gioi-thieu-1': [1] } });
  assert.deepEqual(s, { ...fresh(), done: ['gioi-thieu'] });
});
test('dữ liệu trong máy bị hỏng thì mở app mới và giữ bản hỏng', () => {
  const m = new Map([['meo-tap-noi', '{hỏng']]);
  const ls = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  assert.deepEqual(load(ls), fresh()); assert.equal(m.get('meo-tap-noi-hong'), '{hỏng');
});
test('không ghi được thì trả false', () => assert.equal(save(fresh(), { setItem() { throw new Error('đầy'); } }), false));
test('tiếng động tắt sẵn, bật thì giữ, giá trị lạ coi như tắt', () => { assert.equal(fresh().settings.sound, false); for (const [x, want] of [[true, true], [false, false], ['true', false], [undefined, false]]) assert.equal(clean({ settings: { sound: x } }).settings.sound, want); });
test('từ bấm “Chưa biết”: giữ khi tải lại, bỏ khóa lạ và từ đã học, không lẫn vào từ đã học', () => {
  const s = clean({ chua: ['bac-time', 'bac-time', 'nen-go', 'x', 5, '__proto__', 'bac-talk'], cards: { 'bac-talk': { step: 0, due: '2026-12-24', lapses: 0 } } });
  assert.deepEqual(s.chua, ['bac-time', 'nen-go']); assert.deepEqual(Object.keys(s.cards), ['bac-talk']); assert.deepEqual(clean({ chua: 'x' }).chua, []); assert.deepEqual(parseImport(exportText(s)), s);
});

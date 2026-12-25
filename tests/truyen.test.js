import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { layers, picture, PIECES } from '../js/story-art.js'; import { fresh, clean } from '../js/store.js'; import { musicHere } from '../js/nhac.js';
// story.js kéo theo ui.js cần trang web, ở đây chỉ cần dữ liệu truyện nên giả một trang trống
const none = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => '' : none, apply: () => none, construct: () => none }); for (const k of ['document', 'matchMedia', 'addEventListener', 'location']) globalThis[k] ??= none;
const { STORIES, beatsOf } = await import('../js/story.js');
const file = n => new URL(`../hinh/truyen/${n}.webp`, import.meta.url);
test('mọi câu trong truyện, kể cả lúc trả lời đúng và sai, đều có đủ ảnh', () => {
  const used = new Set();
  for (const s of Object.values(STORIES)) for (const b of beatsOf(s)) for (const x of [{ meoMood: b.meo }, { mood: 'cuoi', meoMood: 'happy' }, { mood: 'hoang', meoMood: 'listening' }]) for (const n of layers({ ...b, ...x })) { assert.ok(existsSync(file(n)), n); used.add(n); }
  assert.deepEqual(readdirSync(new URL('../hinh/truyen', import.meta.url)).map(f => f.replace('.webp', '')).filter(n => !used.has(n)), [], 'ảnh không dùng tới');
});
test('Mực lên bàn phím thì chỗ cũ trống, và chỉ có một nét mặt mỗi con', () => {
  assert.deepEqual(layers({ at: 'phong', time: 'ngay' }), ['ngay']);
  assert.deepEqual(layers({ at: 'phong', time: 'ngay', mood: 'met', meoAt: 'may', meoMood: 'happy' }), ['ngay', 'ngay-mai-met', 'ngay-muc-trong', 'ngay-may', 'ngay-may-vui']);
  assert.deepEqual(layers({ at: 'cho', mood: 'cuoi', meoMood: 'happy' }), ['cho', 'cho-mai-cuoi', 'cho-muc-vui']);
  assert.deepEqual(layers({ at: 'ho', mood: 'cuoi', meoMood: 'happy' }), ['ho']);
});
test('mảnh nào cũng nằm gọn trong khung 1600×900', () => { for (const [n, [x, y, w, h]] of Object.entries(PIECES)) assert.ok(x >= 0 && y >= 0 && w > 40 && h > 40 && x + w <= 1600 && y + h <= 900, n); assert.match(picture({ at: 'ho' }), /hinh\/truyen\/ho\.webp/); });
test('ảnh truyện dưới 800 KB, nhạc dưới 600 KB', () => { const size = u => readFileSync(u).length; assert.ok(readdirSync(new URL('../hinh/truyen', import.meta.url)).reduce((n, f) => n + size(new URL(`../hinh/truyen/${f}`, import.meta.url)), 0) < 800e3); assert.ok(size(new URL('../nhac/dem-lang-giay.mp3', import.meta.url)) < 600e3); });
test('nhạc nền tắt sẵn, bật thì giữ, giá trị lạ coi như tắt', () => { assert.equal(fresh().settings.music, false); for (const [x, want] of [[true, true], [false, false], ['true', false], [undefined, false]]) assert.equal(clean({ ...fresh(), settings: { ...fresh().settings, music: x } }).settings.music, want); });
test('nhạc chỉ có ở trang chính, truyện và Cài đặt', () => { for (const x of ['', '#', '#/', '#/caidat', '#/hoc/mot-ngay/truyen']) assert.ok(musicHere(x), x); for (const x of ['#/5phut', '#/tuvung/van-hoa/hoc', '#/hoc/mot-ngay', '#/hoc/mot-ngay/doc', '#/ipa', '#/noi', '#/bac/A1']) assert.ok(!musicHere(x), x); });

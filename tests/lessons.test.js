import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { LANDS, LESSONS, PHRASES } from '../js/lessons.js'; import { parse } from '../js/text.js';
test('10 bài, 50 cụm câu, 20 câu hỏi', () => {
  assert.equal(LANDS.length, 2); assert.equal(LESSONS.length, 10); assert.equal(Object.keys(PHRASES).length, 50);
  assert.equal(LESSONS.flatMap(l => l.questions).length, 20);
  assert.equal(new Set(LESSONS.map(l => l.id)).size, 10);
});
test('mỗi cụm có chỗ trống, đủ từ để chấm, đủ nghĩa và ghi chú', () => {
  for (const p of Object.values(PHRASES)) {
    const n = s => (s.match(/\{[^{}]+\}/g) || []).length;
    assert.ok(n(p.en) > 0, p.en); assert.equal(n(p.en), n(p.vi), p.en); assert.ok(p.note, p.en);
    assert.ok(parse(p.en).filter(w => !w.slot).length >= 3, p.en);
  }
});
test('service worker lưu đủ mọi file', () => {
  const sw = readFileSync('sw.js', 'utf8');
  for (const d of ['js', 'css', 'icons', 'fonts', 'hinh']) for (const f of readdirSync(d)) if (!f.endsWith('.txt') && !['tall.webp', 'wide.webp', 'dong', 'tu'].includes(f)) assert.ok(sw.includes(`${d}/${f}`), f);
  assert.doesNotMatch(sw, /tall\.webp|wide\.webp/, 'mỗi máy chỉ lưu tấm cảnh nó dùng, trang chính tự lo');
  assert.doesNotMatch(sw, /hinh\/tu\/[\w-]+\/[\w-]+\.webp/, 'hình từng từ tải khi mở, không tải sẵn');
  const layers = readdirSync('hinh/dong'); assert.equal(layers.length, 26); for (const set of ['tall', 'wide']) assert.equal(layers.filter(f => f.startsWith(set)).length, 13);
  assert.ok(layers.reduce((n, f) => n + statSync(`hinh/dong/${f}`).size, 0) < 250 * 1024, 'các lớp động dưới 250 KB');
});

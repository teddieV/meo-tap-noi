import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { split, wordAt, cost, total, follow, learn, PACE } from '../js/nhip.js';
import { TOPICS, TOPIC_WORDS } from '../js/vocab.js'; import { SENTENCES } from '../js/cau-vi-du.js'; import { plain } from '../js/text.js';
import { fresh, clean } from '../js/store.js'; import { review, lastDay, addDays } from '../js/srs.js'; import { todayWords } from '../js/on-tap.js';
import { filled, waiting } from '../scripts/dien-hinh.mjs';
import { DRAWN, SHARED, COURSE, wordImage, cardImage, missing, slug } from '../js/hinh-tu.js'; import { KNOWN } from '../js/bac.js'; import { WORDS } from '../js/course.js'; import { twin } from '../js/trung.js';

test('chia từ: dấu câu đi cùng từ, dấu đứng riêng đi cùng từ trước', () => {
  assert.deepEqual(split('I’m {full}.'.replace(/[{}]/g, '')), ['I’m', 'full.']);
  assert.deepEqual(split('  No more for me,  thanks. '), ['No', 'more', 'for', 'me,', 'thanks.']);
  assert.deepEqual(split('Wait – a two-hour delay …'), ['Wait –', 'a', 'two-hour', 'delay …']);
});
test('mọi câu trong app chia rồi ghép lại vẫn nguyên câu, mảnh nào cũng có chữ', () => {
  const all = [...TOPICS.flatMap(t => t.words.map(w => w.en)), ...SENTENCES.trim().split('\n').filter(r => r && r[0] !== '#').map(r => r.split('|')[1])].map(plain);
  assert.ok(all.length > 3000);
  for (const s of all) { const p = split(s); assert.equal(p.join(' '), s.trim().replace(/\s+/g, ' ')); assert.ok(p.every(x => /[\p{L}\p{N}]/u.test(x)), s); let at = 0; p.forEach((x, i) => { assert.equal(wordAt(p, at), i); assert.equal(wordAt(p, at + x.length - 1), i); at += x.length + 1; }); }
});
test('giọng không báo từ: chữ chạy theo độ dài từ, tới từ cuối thì hết', () => {
  const w = split('Are you ready to order?'), f = follow(w, 1, 0), when = []; let t = 0, was = 0;
  while (!f.tick(t)) { if (f.at !== was) { when.push(t); was = f.at; } t += 10; }
  assert.equal(f.at, 4); assert.ok(Math.abs(t - total(w)) < 60); assert.ok(Math.abs(when[2] - total(w.slice(0, 3))) < 40); assert.ok(cost('ingredient.') > cost('a'));
});
test('giọng báo từ thì theo giọng, kể cả lùi lại; giọng im giữa chừng thì chạy tiếp theo ước lượng', () => {
  const w = split('We were stuck in a traffic jam.'), f = follow(w, 1, 0); f.hear(8, 100); assert.equal(f.at, 2); f.hear(3, 200); assert.equal(f.at, 1); f.tick(200 + cost('were') + 1); assert.equal(f.at, 2);
});
test('nhớ tốc độ thật: câu sau đoán sát hơn, số vô lý thì bỏ', () => {
  const w = split('My luggage is too heavy.'); let p = PACE[0]; for (let i = 0; i < 4; i++) p = learn(p, w, total(w) * 1.4); assert.ok(Math.abs(p - 1.4) < .05, p);
  assert.equal(learn(1.2, w, 5), 1.2); assert.equal(learn(1.2, w, 1e7), 1.2);
});
test('lựa chọn được giữ, giá trị lạ về mặc định', () => {
  const put = follow_ => clean({ ...fresh(), settings: { ...fresh().settings, follow: follow_ } }).settings.follow, base = fresh().settings.follow;
  assert.deepEqual(put({ slow: true, vi: false, wait: false, pace: [1.2, 1.9], at: { A1: 3, 'an-uong': 2 } }), { slow: true, vi: false, wait: false, pace: [1.2, 1.9], at: { A1: 3, 'an-uong': 2 } });
  for (const x of [undefined, null, [], { slow: 'x', pace: [0, 9], at: { '<b>': 1, A1: -1 } }, { pace: ['1', 1] }]) assert.deepEqual(put(x), base);
  assert.notEqual(fresh().settings.follow.pace, fresh().settings.follow.pace);
});
const day = '2026-05-10', en = id => Boolean(TOPIC_WORDS[id]);
test('ngày học gần nhất suy ra từ lịch ôn', () => { let c = review(undefined, true, day); assert.equal(lastDay(c), day); c = review(c, true, addDays(day, 1)); assert.equal(lastDay(c), addDays(day, 1)); c = review(c, false, addDays(day, 9)); assert.equal(lastDay(c), addDays(day, 9)); });
test('Từ hôm nay: từ vừa học trước, thiếu thì lấy chủ đề đang học, chưa học gì thì chủ đề đầu', () => {
  assert.deepEqual(todayWords({}, new Map(), en, day), TOPICS[0].words.slice(0, 5).map(w => w.id));
  const cards = { 'cd-di-lai-1': { step: 4, due: KNOWN, lapses: 0 }, 'cd-an-uong-1': review(undefined, true, addDays(day, -5)), 'cd-an-uong-7': review(undefined, true, day), 'cd-an-uong-8': review(undefined, false, day) };
  assert.deepEqual(todayWords(cards, new Map(), en, day), ['cd-an-uong-8', 'cd-an-uong-7', 'cd-an-uong-1', 'cd-an-uong-2', 'cd-an-uong-3']);
  assert.equal(todayWords(cards, new Map([['cd-an-uong-1', 9]]), en, day)[0], 'cd-an-uong-1');
  assert.ok(!todayWords(cards, new Map(), id => id !== 'cd-an-uong-8', day).includes('cd-an-uong-8'));
});
test('từ chưa có hình riêng thì không mượn hình chủ đề; DRAWN khớp với file trong hinh/tu', () => {
  assert.equal(filled(), readFileSync(new URL('../js/hinh-tu.js', import.meta.url), 'utf8'), 'chạy npm run hinh rồi thử lại');
  for (const t of TOPICS) { assert.equal(new Set(t.words.map(w => slug(w.word))).size, t.words.length); for (const w of t.words) { const src = wordImage(w); if (!DRAWN[t.id]) assert.equal(src, null); if (src) assert.ok(existsSync(new URL('../' + src, import.meta.url)), src); } }
});
test('từ theo bậc có hình ở hinh/tu/<bậc>/, mỗi file là một từ có thật của bậc đó', () => {
  const rows = readFileSync(new URL('../data/tu-theo-bac.txt', import.meta.url), 'utf8').split('\n').map(r => r.split('\t'));
  for (const [key, list] of Object.entries(DRAWN)) if (!TOPICS.some(t => t.id === key)) for (const name of list.split(' ')) { const row = rows.find(r => r[0].toLowerCase() === key && slug(r[1]) === name); assert.ok(row, `${key}/${name}`); assert.equal(wordImage({ id: 'bac-' + row[1].toLowerCase(), word: row[1], level: row[0], en: 'x' }), `hinh/tu/${key}/${name}.webp`); }
  assert.equal(wordImage({ id: 'bac-cup', word: 'cup', level: 'B1', en: 'x' }), null);
});
test('hình chờ sửa thì từ hiện bảng chữ, từ cùng nghĩa dùng chung hình', () => {
  const row = (word, level) => wordImage({ id: 'bac-' + word.toLowerCase(), word, level, en: 'x' });
  for (const x of waiting()) { const [dir, name] = x.split('/'), t = TOPICS.find(t => t.id === dir); assert.ok(!DRAWN[dir].split(' ').includes(name) && !SHARED[x], x); assert.equal(t ? wordImage(t.words.find(w => slug(w.word) === name)) : row(name, dir.toUpperCase()), null, x); }
  assert.equal(row('bicycle', 'A1'), 'hinh/tu/a1/bike.webp'); assert.equal(row('TV', 'A1'), 'hinh/tu/a1/tv.webp'); assert.equal(row('board', 'A1'), 'hinh/tu/a2/blackboard.webp'); assert.equal(row('because', 'A1'), null);
  for (const file of Object.keys(SHARED)) assert.ok(existsSync(new URL(`../hinh/tu/${file}.webp`, import.meta.url)), file);
});
test('khóa 10 bài: chỉ nối hình với từ trùng cả từ lẫn nghĩa', () => {
  for (const [id, file] of Object.entries(COURSE)) { const w = WORDS[id], word = w.word.toLowerCase(), [dir, name] = file.split('/'); assert.equal(wordImage(w), `hinh/tu/${file}.webp`); assert.ok(DRAWN[dir].split(' ').includes(name), file); assert.ok(slug(word) === name || SHARED[file]?.split(',').includes(word), id); assert.equal(twin(id), `bac-${word}`, 'phải là cặp cùng nghĩa'); }
  for (const id of ['tu-ke-hoach-2', 'tu-ly-ca-phe-1', 'tu-ly-ca-phe-3']) assert.equal(wordImage(WORDS[id]), null, id);
});
test('có hình thì đúng file của từ đó', () => { const old = DRAWN['an-uong']; DRAWN['an-uong'] = 'order eat-out'; try { const [a, b] = ['an-uong-1', 'an-uong-14'].map(x => wordImage(TOPIC_WORDS['cd-' + x])); assert.equal(a, 'hinh/tu/an-uong/order.webp'); assert.equal(b, 'hinh/tu/an-uong/eat-out.webp'); assert.equal(wordImage(TOPIC_WORDS['cd-an-uong-2']), null); } finally { DRAWN['an-uong'] = old; } });
test('hình trên thẻ học: bỏ từ chỉ học bằng câu và hình không tải được', () => {
  const w = TOPIC_WORDS['cd-an-uong-1'], src = wordImage(w); assert.equal(cardImage(w), src); assert.equal(cardImage({ ...w, cloze: true }), null); assert.equal(cardImage(undefined), null);
  missing.add(src); assert.equal(cardImage(w), null); assert.equal(wordImage(w), src, 'Đọc theo không đổi'); missing.delete(src); assert.equal(cardImage(w), src);
});

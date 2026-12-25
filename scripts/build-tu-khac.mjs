// Tạo js/tu-khac.js: từ có thật chỉ lệch một chữ so với từ app dạy, và các từ app dạy có từ đồng âm.
// Chạy: node scripts/build-tu-khac.mjs <file độ thông dụng>. Mỗi dòng của file là từ, tab, điểm zipf của wordfreq (Python: top_n_list('en', 60000), zipf_frequency).
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8'), OUT = new URL('js/tu-khac.js', root);
writeFileSync(OUT, 'export const OTHERS = new Map(), HOMOPHONES = new Set();\n');
const { useLevels, allWords } = await import('../js/bac.js'), { SENTENCES } = await import('../js/cau-vi-du.js'), { inflect, oneOff, norm } = await import('../js/chinh-ta.js'), { IRREGULAR } = await import('../js/dict.js');
useLevels(read('data/tu-theo-bac.txt'), SENTENCES);
const zipf = new Map(readFileSync(process.argv[2], 'utf8').trim().split('\n').map(l => l.split('\t')).map(([w, z]) => [w, +z]));
const dict = new Map(); for (const l of read('data/tu-dien.txt').split('\n')) { const [w, ipa, s] = l.split('\t'); if (s && /^[a-z]+$/.test(w)) dict.set(w, { ipa, vi: s.split('|')[0].split('~')[1] }); }
// Cách viết khác của cùng một từ, hoặc lỗi gõ hay gặp mà từ điển vô tình có: vẫn coi là sai chính tả, cho gõ lại
const SKIP = new Set(read('scripts/tu-khac-bo.txt').split('\n').filter(l => l && l[0] !== '#').join(' ').split(/\s+/));
const app = allWords(), taught = new Map(app.map(w => [norm(w.word), w.vi])), wants = new Set(app.flatMap(w => [norm(w.word), norm((w.en.match(/\{[^}]+\}/g) ?? []).map(x => x.slice(1, -1)).join(' ') || w.word)]));
const targets = [...wants].filter(w => /^[a-z]{5,}$/.test(w));
// Từ có thật: mục trong từ điển, cộng dạng chia của chúng. Từ hiếm thì bỏ, vì gõ trúng nó phần lớn là gõ lỗi.
// Nghĩa lấy của app; app không dạy thì lấy ở scripts/tu-khac-nghia.txt; dạng chia thì ghi "=từ gốc". Không có thì để trống, không lấy của từ điển vì nghĩa đứng đầu hay lạ.
const notes = new Map(read('scripts/tu-khac-nghia.txt').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|'))), senseOf = w => taught.get(w) ?? notes.get(w);
const pool = new Set([...taught.keys()].filter(w => /^[a-z]+$/.test(w))), root_ = new Map();
for (const w of dict.keys()) if (zipf.get(w) >= 3.5) pool.add(w);
for (const w of new Set([...dict.keys(), ...taught.keys()])) if (zipf.get(w) >= 3.3) for (const f of inflect(w)) if (f in IRREGULAR || zipf.get(f) >= 3.5) { pool.add(f); if (!root_.has(f) || taught.has(w) && !taught.has(root_.get(f))) root_.set(f, w); }
const by = new Map(); for (const w of pool) by.has(w.length) ? by.get(w.length).push(w) : by.set(w.length, [w]);
const found = new Map(), kin = (a, b) => inflect(a).has(b) || inflect(b).has(a);
for (const want of targets) for (const n of [-1, 0, 1]) for (const x of by.get(want.length + n) ?? []) if (!SKIP.has(x) && oneOff(x, want) && !kin(x, want)) (found.get(x) ?? found.set(x, []).get(x)).push(want);
const short = vi => vi.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const say = w => { const own = senseOf(w), base = root_.get(w); return notes.has(w) ? notes.get(w) : own ? short(own) : base && senseOf(base) ? `=${base}, ${short(senseOf(base))}` : ''; };
const lines = [...found.keys()].sort().map(w => `${w}|${say(w)}`);
// Đồng âm theo phiên âm giọng Mỹ
const sound = new Map(), ipa = s => s.split(';')[0].split('~')[0].replace(/[ˈˌ]/g, '').replace(/ɔ/g, 'ɑ').trim();
for (const [w, d] of dict) if (d.ipa && zipf.get(w) >= 2.8) { const k = ipa(d.ipa); (sound.get(k) ?? sound.set(k, []).get(k)).push(w); }
for (const [f, b] of Object.entries(IRREGULAR)) if (!dict.has(f)) dict.set(f, { ipa: '' });
const homo = new Set(read('scripts/dong-am-them.txt').split('\n').filter(l => l && l[0] !== '#').join(' ').split(/\s+/)); for (const list of sound.values()) if (list.length > 1) for (const w of list) homo.add(w);
const heard = [...wants].filter(w => homo.has(w)).sort();
writeFileSync(OUT, `// Máy tạo: node scripts/build-tu-khac.mjs. Đừng sửa tay.
/** Từ có thật chỉ lệch một chữ so với từ app dạy, kèm nghĩa ngắn. Gõ trúng thì là nhầm từ, không phải sai chính tả. */
export const OTHERS = new Map(\`
${lines.join('\n')}
\`.trim().split('\\n').map(l => l.split('|')));
/** Từ app dạy đọc giống một từ khác. Hỏi bằng cách nghe thì phải kèm câu. */
export const HOMOPHONES = new Set(\`${heard.join(' ')}\`.split(' '));
`);
console.log(lines.length, 'từ khác, chưa có nghĩa:', lines.filter(l => l.endsWith('|')).length, ';', heard.length, 'từ đồng âm'); if (process.argv[3]) writeFileSync(process.argv[3], [...found].map(([w, a]) => `${w}<${a.join(',')}${say(w) ? '' : ' ?'}`).join('\n'));

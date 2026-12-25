// Tạo js/tu-hay-gap.js: các từ hay gặp có trong từ điển mà app không dạy, từ hay gặp nhất đứng trước. Tra ngược và gợi ý chính tả dùng để xếp thứ tự.
// Chạy: node scripts/build-hay-gap.mjs <file tần suất: từ TAB zipf>. Tần suất lấy từ thư viện wordfreq (python3: zipf_frequency).
import { readFileSync, writeFileSync } from 'node:fs';
import { useLevels, allWords } from '../js/bac.js';
import { isForm } from '../js/dict.js';
useLevels(readFileSync('data/tu-theo-bac.txt', 'utf8'));
const taught = new Set(allWords().map(w => w.word.toLowerCase())), dict = new Set(readFileSync('data/tu-dien.txt', 'utf8').split('\n').map(r => r.split('\t')[0]).filter(w => /^[a-z]{3,}$/.test(w)));
const drop = new Set(['scripts/hay-gap-bo.txt', 'scripts/tu-khac-bo.txt'].flatMap(f => readFileSync(f, 'utf8').split('\n').filter(r => r[0] !== '#').flatMap(r => r.trim().split(' '))));
const list = readFileSync(process.argv[2], 'utf8').split('\n').map(r => r.split('\t')).filter(([w, z]) => +z >= 3.5 && dict.has(w) && !taught.has(w) && !isForm(w) && !drop.has(w)).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]);
writeFileSync('js/tu-hay-gap.js', `// Tạo bởi scripts/build-hay-gap.mjs, đừng sửa tay. Từ hay gặp mà app không dạy, hay gặp nhất đứng trước.\nexport const COMMON = '${list.join(' ')}'.split(' ');\n`);
console.log(list.length, 'từ');

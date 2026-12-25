// Chấm chữ gõ vào: đúng, sai chính tả nhẹ, đúng từ mà sai dạng, hay là một từ khác có thật.
import { IRREGULAR, lookup } from './dict.js';
import { allWords } from './bac.js';
import { tokens } from './text.js';
import { OTHERS } from './tu-khac.js';

/** Chữ thường, gạch nối tính như dấu cách, bỏ dấu câu. */
export const norm = s => s.normalize('NFC').toLowerCase().replace(/[‘’]/g, "'").replace(/[^\p{L}\p{N}']+/gu, ' ').trim();
const letters = s => norm(s).replace(/[^\p{L}\p{N}]/gu, '');

const FORMS = Object.entries(IRREGULAR).reduce((m, [form, base]) => m.set(base, [...m.get(base) ?? [], form]), new Map());
// Trông như dạng chia nhưng là từ khác hẳn
const APART = new Set('feed evening news bused cloths mores wills'.split(' '));
/** Các dạng chia của một từ: số nhiều, -s, -ed, -ing và dạng bất quy tắc. Không kể -er, -ly vì hay thành từ mới (farm, farmer). */
export function inflect(word) {
  const w = word.toLowerCase(), odd = FORMS.get(w) ?? [], out = new Set(odd);
  if (w.length < 2 || !/^[a-z]+$/.test(w)) return out;
  const y = /[^aeiou]y$/.test(w), es = /(?:s|x|z|ch|sh)$/.test(w), stem = w.slice(0, -1), syllables = (w.match(/[aeiouy]+/g) ?? []).length;
  if (y) out.add(stem + 'ies'); else out.add(w + (es ? 'es' : 's'));
  if (/[^aeiou]o$/.test(w)) out.add(w + 'es');
  const roots = /ie$/.test(w) ? [[w + 'd', w.slice(0, -2) + 'ying']] : /e$/.test(w) ? [[w + 'd', (/(?:ee|oe|ye)$/.test(w) ? w : stem) + 'ing']] : y ? [[stem + 'ied', w + 'ing']] : [];
  if (!roots.length) {
    const twice = /[^aeiou][aeiou][b-df-hj-np-tvz]$/.test(w) || /^[aeiou][b-df-hj-np-tvz]$/.test(w) || /[^aeiou]qu[aeiou][b-df-hj-np-tvz]$|^qu[aeiou][b-df-hj-np-tvz]$/.test(w);
    if (!twice || syllables > 1) roots.push([w + 'ed', w + 'ing']);
    if (twice) roots.push([w + w.at(-1) + 'ed', w + w.at(-1) + 'ing']);
  }
  for (const [ed, ing] of roots) { if (!odd.length) out.add(ed); out.add(ing); }
  for (const x of APART) out.delete(x);
  return out;
}
const related = (a, b) => a !== b && (inflect(a).has(b) || inflect(b).has(a));
/** Cùng một từ nhưng khác dạng: deadlines và deadline, applied for và apply for. */
function sameWord(typed, want) {
  const a = norm(typed).split(' '), b = norm(want).split(' ');
  return a.length === b.length && a.every((x, i) => x === b[i] || related(x, b[i])) && a.some((x, i) => x !== b[i]);
}
const PREPS = new Set('about above across after against along among around as at away back before behind below beside between by down during for forward from in into near of off on onto out over past round through to toward towards under until up upon with within without'.split(' '));
const alike = (x, y) => x === y || related(x, y);
/** Cụm từ thiếu đúng một từ: apply thay cho apply for. */
function oneShort(typed, want) {
  const a = norm(typed).split(' '), b = norm(want).split(' ');
  return b.length > 1 && a.length === b.length - 1 && b.some((_, i) => b.filter((_, j) => j !== i).every((x, k) => alike(a[k], x)));
}
/** Cụm từ chỉ sai một giới từ: apply to thay cho apply for. */
function wrongPrep(typed, want) {
  const a = norm(typed).split(' '), b = norm(want).split(' '), off = b.map((_, i) => i).filter(i => !alike(a[i] ?? '', b[i]));
  return b.length > 1 && a.length === b.length && off.length === 1 && PREPS.has(a[off[0]]) && PREPS.has(b[off[0]]);
}
/** Lệch đúng một chữ: sai, thiếu, thừa, hoặc đảo hai chữ cạnh nhau. */
export function oneOff(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const p = a.slice(i), q = b.slice(i);
  if (a.length !== b.length) return p.slice(p.length > q.length ? 1 : 0) === q.slice(q.length > p.length ? 1 : 0);
  return p.slice(1) === q.slice(1) || p[0] === q[1] && p[1] === q[0] && p.slice(2) === q.slice(2);
}
let mine = { n: -1 };
/** Nghĩa các từ app dạy. Tải thêm từ theo bậc thì dựng lại. */
function taught() {
  const all = allWords();
  if (mine.n !== all.length) { mine = { n: all.length, map: new Map() }; for (const w of all) if (!mine.map.has(norm(w.word))) mine.map.set(norm(w.word), w.vi); }
  return mine.map;
}
/** Một dòng cho biết từ vừa gõ nghĩa là gì. Không tra được thì trả ''. Từ điển nặng nên chỉ dùng khi đã tải sẵn. */
export function typedMeaning(text) {
  const word = norm(text), vi = taught().get(word) || OTHERS.get(word) || lookup(word)?.senses[0]?.vi;
  if (!vi) return '';
  const [, base, sense] = /^=([a-z]+), (.+)$/.exec(vi) ?? [];
  return base ? `“${word}” là một dạng của “${base}”: ${sense}.` : `“${word}” nghĩa là: ${vi}.`;
}
const real = word => taught().has(word) || OTHERS.has(word);
/** Có chữ nào bị thay bằng một từ khác có thật không: get of và get off. */
function swapped(typed, wants) {
  const a = norm(typed).split(' ');
  return real(norm(typed)) || wants.some(w => { const b = norm(w).split(' '); return a.length > 1 && a.length === b.length && a.some((x, i) => x !== b[i] && real(x)); });
}
/**
 * Chấm chữ gõ vào. want: dạng cần điền trong câu. w.word: từ gốc.
 * Trả 'dung', 'goc' (đúng từ gốc, câu dùng dạng khác), 'chinh-ta', 'dang', 'thieu' (cụm thiếu một từ), 'gioi-tu' hoặc 'sai'.
 */
export function judge(typed, want, w) {
  const same = (a, b) => tokens(a).join(' ') === tokens(b).join(' ') || a.toLowerCase() === b.toLowerCase();
  if (!letters(typed)) return 'sai';
  if (same(typed, want)) return 'dung';
  if (same(typed, w.word)) return 'goc';
  const wants = [...new Set([want, w.word])];
  if (wants.some(x => letters(x) === letters(typed))) return 'chinh-ta';
  if (!w.cloze && wants.some(x => sameWord(typed, x))) return 'dang'; // từ chỉ học bằng câu (is, was) thì chính cái dạng là thứ cần nhớ
  if (wants.some(x => oneShort(typed, x))) return 'thieu';
  if (wants.some(x => wrongPrep(typed, x))) return 'gioi-tu';
  if (swapped(typed, wants)) return 'sai';
  return wants.some(x => letters(x).length >= 5 && oneOff(norm(typed), norm(x))) ? 'chinh-ta' : 'sai';
}
/** Câu nhắc để gõ lại. inLine: người học đang thấy câu có chỗ trống. Đúng hẳn hoặc sai hẳn thì không có. */
export const retryNote = (got, inLine) => ({ 'chinh-ta': 'Gần đúng rồi, xem lại chính tả', dang: `Đúng từ, xem lại dạng ${inLine ? 'trong câu' : 'của từ'}`, thieu: 'Đúng rồi nhưng còn thiếu một từ', 'gioi-tu': 'Xem lại giới từ' })[got];
/** Từng chữ người học gõ, kèm đúng hay sai so với đáp án gần nhất. Thiếu chữ thì có một ô trống ở chỗ thiếu. */
export function marks(typed, wants) {
  const run = want => {
    const a = [...typed], b = [...want], A = a.map(c => c.toLowerCase().replace(/[‘’]/, "'")), B = b.map(c => c.toLowerCase()), D = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i && j ? 0 : i + j));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j - 1] + (A[i - 1] !== B[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const out = []; let i = a.length, j = b.length;
    while (i || j) {
      if (i && j && D[i][j] === D[i - 1][j - 1] + (A[i - 1] !== B[j - 1])) { out.unshift({ c: a[i - 1], ok: A[i - 1] === B[j - 1] }); i--; j--; }
      else if (i && D[i][j] === D[i - 1][j] + 1) { out.unshift({ c: a[i - 1], ok: false }); i--; }
      else { out.unshift({ c: '', ok: false }); j--; }
    }
    return { out, far: D[a.length][b.length], long: b.length };
  };
  const best = wants.map(run).reduce((x, y) => y.far < x.far ? y : x);
  // Khác quá xa thì không tô vụn từng chữ, cả từ là sai
  return best.far * 2 > Math.max(best.long, typed.length) ? [...typed].map(c => ({ c, ok: false })) : best.out;
}

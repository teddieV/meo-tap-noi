// Tra ngược: gõ tiếng Việt, có dấu hay không dấu, ra từ tiếng Anh. Tìm trong nghĩa app tự soạn trước, rồi tới từ điển mở.
import { allWords } from './bac.js';
import { rawEntries, isForm } from './dict.js';

const LETTERS = { a: 'aàáảãạăằắẳẵặâầấẩẫậ', d: 'dđ', e: 'eèéẻẽẹêềếểễệ', i: 'iìíỉĩị', o: 'oòóỏõọôồốổỗộơờớởỡợ', u: 'uùúủũụưừứửữự', y: 'yỳýỷỹỵ' };
const ACCENT = /[^\x00-\x7f]/;
// hoà và hòa, thuý và thúy là một
const MOVED = 'òa oà|óa oá|ỏa oả|õa oã|ọa oạ|òe oè|óe oé|ỏe oẻ|õe oẽ|ọe oẹ|ùy uỳ|úy uý|ủy uỷ|ũy uỹ|ụy uỵ'.split('|').map(x => x.split(' '));
// Từ chỉ loại đứng trước: “con mèo” và “mèo”, “sự lựa chọn” và “lựa chọn” coi như nhau
const HEAD = /^(?:một cách|môn|món|con|cái|chiếc|cuốn|quyển|ngôi|căn|tòa|bức|tấm|cây|quả|trái|củ|hạt|bộ|đôi|sự|việc|cuộc|nỗi|niềm|thuộc|bị|cơn|buổi|người) (?=.)/;
const HEAD_BARE = /^(?:mot cach|mon|con|cai|chiec|cuon|quyen|ngoi|can|toa|buc|tam|cay|qua|trai|cu|hat|bo|doi|su|viec|cuoc|noi|niem|thuoc|bi|con|buoi|nguoi) (?=.)/;
export const tidy = text => text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** Mẫu tìm: gõ có dấu thì phải đúng dấu, gõ không dấu thì dấu nào cũng được. */
function pattern(q) {
  const loose = !ACCENT.test(q);
  if (loose) return [...q].map(c => LETTERS[c] ? `[${LETTERS[c]}]` : c).join('');
  return MOVED.reduce((s, [a, b]) => s.replaceAll(a, '#').replaceAll(b, '#').replaceAll('#', `(?:${a}|${b})`), q);
}
/** Nghĩa cắt thành từng ý: “gọi món, đặt hàng; đơn hàng” → ba ý. */
const parts = vi => vi.replace(/\([^)]*\)?|"[^"]*"/g, ' ').split(/[;,/]/);
function search(q, max) {
  const p = pattern(q), core = pattern(q.replace(ACCENT.test(q) ? HEAD : HEAD_BARE, '')), L = '(?<![\\p{L}\\p{N}])', R = '(?![\\p{L}\\p{N}])';
  const any = new RegExp(L + core + R, 'iu'), all = new RegExp(`^${p}$`, 'u'), bare = new RegExp(`^${core}$`, 'u'), start = new RegExp(`^${p}${R}`, 'u'), inside = new RegExp(L + p + R, 'u');
  // 0 khớp cả cụm, 1 khớp sau khi bỏ từ chỉ loại, 2 cụm nằm đầu, 3 cụm nằm giữa
  const grade = vi => {
    let best = null;
    for (const [i, part] of parts(vi).entries()) {
      const s = tidy(part), g = all.test(s) ? 0 : bare.test(s) || bare.test(s.replace(HEAD, '')) ? 1 : start.test(s) || start.test(s.replace(HEAD, '')) ? 2 : inside.test(s) ? 3 : 9;
      if (g < 9 && (!best || g < best.g)) best = { g, i, long: s.length };
    }
    return best;
  };
  const found = new Map(), keep = (word, vi, source, level) => {
    const m = grade(vi); if (!m) return;
    const rank = [m.g < 2 ? 0 : m.g, source, m.g, m.i, level, m.long, word.length], key = word.toLowerCase(), old = found.get(key);
    if (!old || compare(rank, old.rank) < 0) found.set(key, { word, vi, rank });
  };
  for (const w of allWords()) if (any.test(w.vi)) keep(w.word, w.vi, 0, w.level ? 'A1 A2 B1 B2 C1 C2'.indexOf(w.level) : 4);
  for (const { word, raw } of rawEntries()) if (any.test(raw) && !isForm(word) && !/^-|-$/.test(word)) for (const [n, s] of raw.split('|').entries()) { const vi = s.slice(s.indexOf('~') + 1); if (any.test(vi)) keep(word, vi, 1 + Math.min(n, 5), word.includes(' ') ? 20 : 10); }
  return [...found.values()].sort((a, b) => compare(a.rank, b.rank)).slice(0, max).map(({ word, vi, rank }) => ({ word, vi, whole: !rank[0] }));
}
const compare = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
/** Các từ tiếng Anh có nghĩa là câu gõ vào, khớp cả cụm đứng trên. whole: khớp trọn một ý. */
export function fromVietnamese(text, max = 30) {
  const q = tidy(text); if (q.length < 2) return [];
  const hits = search(q, max);
  return hits.length || !ACCENT.test(q) ? hits : search(q.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd'), max); // gõ thiếu vài dấu
}

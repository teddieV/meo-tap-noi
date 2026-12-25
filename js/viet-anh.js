// Tra ngược: gõ tiếng Việt, có dấu hay không dấu, ra từ tiếng Anh. Tìm trong nghĩa app tự soạn trước, rồi tới từ điển mở.
import { allWords, cardsOf, beyond, joined, levelsReady } from './bac.js';
import { rawEntries, isForm, lookup } from './dict.js';
import { COMMON } from './tu-hay-gap.js';

const LEVELS = 'A1 A2 B1 B2 C1 C2';
let ranks = null, from = 0;
/** Từ hay gặp tới đâu: từ app dạy đứng trước, rồi tới từ hay gặp khác. Infinity là hiếm. Danh sách bậc tải xong thì tính lại. */
export function frequency() {
  const all = allWords();
  if (!ranks || from !== all.length) { from = all.length; ranks = new Map([...COMMON.map((w, i) => [w, 100 + i]), ...all.map(w => [w.word.toLowerCase(), w.level ? LEVELS.indexOf(w.level) : 6])]); }
  return word => ranks.get(word.toLowerCase()) ?? Infinity;
}
// Từ chửi, từ miệt thị: tra thẳng thì vẫn có, tra ngược thì không đưa ra.
const RUDE = new Set('arse ass asshole bastard bitch cock crap cunt damn dick dyke fag faggot fuck fucker fucking harlot hooker negro nigger piss prick pussy queer shit slut strumpet tart trollop trull turd wench whore call-girl dunghill'.split(' '));
/** Nghĩa lóng, nghĩa chửi. */
const slang = (word, vi) => /\([^)]*(?:từ lóng|thông tục|tục tĩu|tục\.|đùa cợt)|chó má|chó đẻ|chó chết|khốn nạn/.test(vi);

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
function search(q, max, answered = false) {
  const p = pattern(q), core = pattern(q.replace(ACCENT.test(q) ? HEAD : HEAD_BARE, '')), L = '(?<![\\p{L}\\p{N}])', R = '(?![\\p{L}\\p{N}])';
  const any = new RegExp(L + core + R, 'iu'), all = new RegExp(`^${p}$`, 'u'), bare = new RegExp(`^${core}$`, 'u'), start = new RegExp(`^${p}${R}`, 'u'), inside = new RegExp(L + p + R, 'u');
  const loose = !ACCENT.test(q), exact = new RegExp(L + q + R, 'u'); // gõ “xe” thì xe đứng trước xé
  // 0 khớp cả cụm, 1 khớp sau khi bỏ từ chỉ loại, 2 cụm nằm đầu, 3 cụm nằm giữa
  const grade = vi => {
    let best = null;
    for (const [i, part] of parts(vi).entries()) {
      const s = tidy(part), g = all.test(s) ? 0 : bare.test(s) || bare.test(s.replace(HEAD, '')) ? 1 : start.test(s) || start.test(s.replace(HEAD, '')) ? 2 : inside.test(s) ? 3 : 9;
      if (g < 9 && (!best || g < best.g)) best = { g, i, long: s.length, exact: exact.test(s) };
    }
    return best;
  };
  const found = new Map(), keep = (word, vi, source, level) => {
    const m = grade(vi); if (!m) return;
    const rank = [m.g < 2 ? 0 : m.g, loose && !m.exact ? 1 : 0, source, m.g, ...(source ? [level, m.i] : [m.i, level]), m.long, word.length], key = word.toLowerCase(), old = found.get(key);
    if (!old || compare(rank, old.rank) < 0) found.set(key, { word, vi, rank });
  };
  const often = frequency();
  for (const w of allWords()) if (any.test(w.vi)) keep(w.word, w.vi, 0, w.level ? LEVELS.indexOf(w.level) : 4);
  for (const { word, raw } of rawEntries()) if (any.test(raw) && !RUDE.has(word.toLowerCase()) && !isForm(word) && !/^-|-$/.test(word)) for (const [n, s] of raw.split('|').entries()) { const vi = s.slice(s.indexOf('~') + 1).replace('tình nhân, mèo', 'tình nhân'); if (any.test(vi) && !slang(word, vi)) keep(word, vi, 1 + Math.min(n, 5), often(word) < Infinity ? often(word) >> 9 : 99); }
  // Từ app không dạy, hoặc nghĩa phụ trong từ điển mở, là hiếm: xuống cuối, trừ khi không có từ thường nào khớp trọn cụm
  const list = [...found.values()].map(x => ({ ...x, rare: x.rank[2] > 0 && (x.rank[2] > 1 || often(x.word) === Infinity) })), plain = answered || list.some(x => !x.rare && !x.rank[0]);
  // Từ app có dạy mà khớp ở nghĩa từ điển thì vẫn hiện nghĩa trên thẻ trước. Thứ tự không đổi.
  const shown = (word, vi, source) => {
    if (!source) return joined(word) || vi;
    const cards = levelsReady() ? cardsOf(word) : [];
    if (!cards.length) return vi;
    const match = cards.find(c => any.test(c)), more = !match && beyond(vi, cards);
    return match ?? (more ? `${cards[0]} · ${more}` : cards[0]);
  };
  return list.sort((a, b) => (plain ? a.rare - b.rare : 0) || compare(a.rank, b.rank)).slice(0, max).map(({ word, vi, rank, rare }) => ({ word, vi: shown(word, vi, rank[2]), rare, whole: !rank[0] }));
}
// Cách nói hay gặp mà nghĩa trên thẻ viết khác: ra thẳng từ này trước.
export const SAYINGS = Object.fromEntries('bạn bè=friend|ba má=parent|bố mẹ=parent|cha mẹ=parent|má=mom|ba=dad|tía=dad|xe hơi=car|bự=big|heo=pig|trái cây=fruit|bịnh=sick|dơ=dirty|mắc tiền=expensive|bóp tiền=wallet|nón=hat|phi trường=airport|nhà thương=hospital|mướn=rent|chụp hình=photograph|coi phim=watch|tivi=television|nhức đầu=headache|đậu phộng=nut|đi chợ=shopping|nấu ăn=cook|rửa chén=wash|mèo=cat|tiệc=party|quần=pants|đồng hồ=clock|áo=shirt|con gái=girl|con trai=boy'.split('|').map(x => x.split('=')));
const PLAIN = Object.fromEntries(Object.entries(SAYINGS).map(([a, b]) => [bare(a), b]));
function bare(s) { return s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd'); }
const compare = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
/** Các từ tiếng Anh có nghĩa là câu gõ vào, khớp cả cụm đứng trên. whole: khớp trọn một ý. */
export function fromVietnamese(text, max = 30) {
  const q = tidy(text); if (q.length < 2) return [];
  const word = ACCENT.test(q) ? SAYINGS[q] : PLAIN[q], hit = word && lookup(word), known = word && (allWords().find(w => w.word.toLowerCase() === word) ?? (hit && { word: hit.word, vi: hit.senses[0].vi })), first = known ? [{ word: known.word, vi: joined(known.word) || known.vi, rare: false, whole: true }] : [];
  const hits = [...first, ...search(q, max, !!known).filter(x => x.word.toLowerCase() !== word)].slice(0, max);
  return hits.length || !ACCENT.test(q) ? hits : search(bare(q), max); // gõ thiếu vài dấu
}

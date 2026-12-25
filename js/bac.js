import { BASE, GROUPS, SHARED } from './nen-tang.js';
import { WORDS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { known as isKnown, twin } from './trung.js';
import { tokens } from './text.js';
// Từ vựng theo bậc CEFR, nằm trong data/tu-theo-bac.txt. Riêng nhóm nền tảng của A1 và từ bổ sung của A2, B1 nằm trong nen-tang.js. Chỉ tải khi cần. Thẻ ôn lưu theo chữ nên thứ tự trong file đổi cũng không sao.
export const PACK = 20;
export const TOTAL = 4225;
/** Tính cả thẻ riêng của các nhóm. */
export const ALL = TOTAL + BASE.size;
/** Từ trong file bậc, phải tải file mới có. */
export const isLevelId = id => id.startsWith('bac-');
/** Từ học theo bậc, gồm cả nhóm nền tảng. */
export const isPackId = id => isLevelId(id) || BASE.has(id);
/** Từ bấm “Biết rồi” thì không ôn lại. */
export const KNOWN = '9999-12-31';
let words = null, loading = null;
export const byLevel = {};
export function useLevels(text, sentences = '') {
  words = new Map(); for (const k in byLevel) delete byLevel[k];
  for (const row of text.trim().split('\n')) {
    const [level, word, ipa, , vi, note = ''] = row.split('\t'), w = { id: `bac-${word.toLowerCase()}`, word, ipa, vi, note, en: '', exVi: '', level };
    words.set(w.id, w); (byLevel[level] ??= []).push(w);
  }
  for (const row of sentences.trim().split('\n').filter(row => row && row[0] !== '#')) { const [word, en, vi, syn] = row.split('|'), hide = vi[0] === '~', w = words.get(`bac-${word.toLowerCase()}`); if (w) Object.assign(w, { en, exVi: hide ? vi.slice(1) : vi, hide, syn: syn?.split(', ') }); }
  // cùng nghĩa với từ ở chủ đề hay bài học thì dùng lại câu ở đó, trừ khi câu đó quá dài hoặc quá khó nên đã có câu riêng
  for (const w of words.values()) { const id = twin(w.id), same = TOPIC_WORDS[id] ?? WORDS[id]; if (same?.en && !w.en) Object.assign(w, { en: same.en, exVi: same.exVi }); }
  // thẻ dùng chung với các nhóm được thêm câu ví dụ
  for (const [id, { en, exVi, cloze }] of SHARED) if (words.has(id)) Object.assign(words.get(id), { en, exVi, cloze });
}
export const levelsReady = () => words !== null;
/** Câu ví dụ nằm riêng. Thiếu câu thì thẻ vẫn học được như thường. */
export const loadLevels = () => loading ??= Promise.all([fetch('data/tu-theo-bac.txt').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }), import('./cau-vi-du.js').then(m => m.SENTENCES, () => '')]).then(([text, sentences]) => useLevels(text, sentences)).catch(e => { loading = null; throw e; });
export const levelWord = id => BASE.get(id) ?? words?.get(id);
/** Mọi từ app tự soạn nghĩa. Chưa tải file bậc thì chưa có từ theo bậc. */
export const allWords = () => [...Object.values(TOPIC_WORDS), ...Object.values(WORDS), ...[...BASE.values()].map(w => ({ ...w, level: 'A1' })), ...words?.values() ?? []];
const keyOf = w => tokens(w).join(' ');
/** Các ý trong một nghĩa, bỏ ngoặc và dấu câu, để biết hai nghĩa có trùng nhau không. */
const ideas = vi => vi.replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(keyOf).filter(Boolean);
const within = (vi, list) => { const a = ideas(vi); return a.length > 0 && a.every(x => list.includes(x)); };
let index = null;
/** Lập một lần cho mỗi lần nạp danh sách: tra tiếng Việt hỏi từng kết quả, quét cả nghìn thẻ mỗi lần thì máy yếu bị giật. */
function byWord() {
  if (index && index.from === words) return index;
  const topic = new Map(Object.values({ ...TOPIC_WORDS, ...WORDS }).map(w => [keyOf(w.word), w])), levels = new Map();
  if (words) for (const w of [...[...BASE.values()].map(w => ({ ...w, level: 'A1' })), ...words.values()].sort((a, b) => a.level.localeCompare(b.level))) { const k = keyOf(w.word); (levels.get(k) ?? levels.set(k, []).get(k)).push(w); }
  return index = { from: words, topic, levels };
}
/** Dòng đầu khi tra của những từ mà nghĩa theo bậc đứng trước thẻ Nền tảng. Chỉ dùng cho tra từ, thẻ học giữ nguyên. */
const LINES = { land: 'đất, đất liền; hạ cánh', initial: 'ban đầu; chữ cái đầu của tên', record: 'kỷ lục; bản ghi; ghi âm, ghi hình', flat: 'phẳng; căn hộ (Anh-Anh)', patient: 'kiên nhẫn; bệnh nhân', moral: 'thuộc đạo đức; bài học rút ra', shift: 'ca làm việc; dịch chuyển', stick: 'cây gậy, que; dán, dính' };
/** Nối nghĩa của nhiều thẻ thành một dòng, ý đã có thì không nhắc lại. */
const join = list => list.reduce((line, vi) => [line, ...vi.split(';').map(part => beyond(part, [line]))].filter(Boolean).join('; '), '');
/** Từ có cả thẻ Nền tảng lẫn thẻ theo bậc: một dòng đủ nghĩa cả hai, Nền tảng trước. Không thì trả chuỗi rỗng. */
export function joined(word) {
  const key = keyOf(word), list = byWord().levels.get(key) ?? [], base = list.filter(w => BASE.has(w.id)), rest = list.filter(w => !BASE.has(w.id));
  return base.length && rest.length ? LINES[key] ?? join([...base, ...rest].map(w => w.vi)) : '';
}
/** Nghĩa trên thẻ của một từ: chủ đề hay bài học trước, rồi các thẻ theo bậc từ thấp lên. Chưa tải danh sách bậc thì chỉ có chủ đề.
    Có dòng gộp thì dòng đó đứng đầu, thẻ chủ đề cùng nghĩa với thẻ bậc không nhắc lại. */
export function cardsOf(word) {
  const key = keyOf(word), { topic, levels } = byWord(), own = topic.get(key), both = joined(word), at = levels.get(key) ?? [];
  const list = both ? [both, ...(own && !at.some(w => twin(w.id) === own.id) ? [own.vi] : [])] : [...(own ? [own.vi] : []), ...at.map(w => w.vi)];
  return list.filter((vi, i) => !list.some((other, j) => j !== i && within(vi, ideas(other)) && (j < i || !within(other, ideas(vi)))));
}
/** Phần của một nghĩa nói thêm điều chưa có trên thẻ. */
export function beyond(vi, cards) {
  const have = cards.flatMap(ideas);
  return vi.split(/[;,](?![^()]*\))/).map(x => x.trim()).filter(x => x && !within(x, have)).join(', ');
}
/** Các nghĩa để hiện khi tra: nghĩa trên thẻ lên đầu, nghĩa từ điển không thêm ý gì mới thì bỏ. */
export function withCards(word, senses) {
  const cards = cardsOf(word), have = cards.flatMap(ideas);
  return [...cards.map(vi => ({ pos: '', vi })), ...senses.filter(s => !cards.includes(s.vi) && !within(s.vi, have))];
}
const basics = GROUPS.flatMap(g => g.packs.map((list, i) => ({ key: `${g.key}-${i + 1}`, name: `${g.short} ${i + 1}`, level: g.level, group: g.name, n: i + 1, list })));
/** Từ của một bộ nền tảng. Thẻ dùng chung lấy từ nơi gốc, chưa tải file bậc thì chưa có. */
const fill = list => list.map(w => w.shared ? levelWord(w.shared) ?? WORDS[w.shared] ?? TOPIC_WORDS[w.shared] : w).filter(Boolean);
export const packsOf = level => Array.from({ length: Math.ceil((byLevel[level]?.length ?? 0) / PACK) }, (_, i) => byLevel[level].slice(i * PACK, (i + 1) * PACK));
/** Mọi bộ của một bậc, theo thứ tự nên học. Các nhóm đứng đầu bậc và có số riêng, nên số của các bộ cũ không đổi. */
export const setsOf = level => [...basics.filter(s => s.level === level).map(({ list, ...s }) => ({ ...s, words: fill(list) })),
  ...packsOf(level).map((words, i) => ({ key: `${level}-${i + 1}`, name: `${level}, bộ ${i + 1}`, level, n: i + 1, words }))];
export const wordsOf = level => [...basics.flatMap(s => s.level === level ? fill(s.list) : []), ...byLevel[level]];
/** Bộ nên học tiếp, bộ đang dở trước: trong một bậc, hoặc ở bậc đang học nhiều nhất. Chưa học gì thì thử từ B1. Hết từ thì trả null. waiting: các từ đã bấm “Chưa biết”. */
export function nextPack(cards, level, waiting = []) {
  const known = list => list.filter(w => isKnown(cards, w.id)).length, wait = new Set(waiting), here = list => list.filter(w => Object.hasOwn(cards, w.id) || wait.has(w.id)).length; // here: học hoặc lọc ngay ở bậc, không tính từ học bên chủ đề
  const own = (list, at) => list.filter(w => !SHARED.has(w.id) || w.level === at); // thẻ dùng chung học ở nơi khác thì không tính là đang học bậc hay bộ này
  const levels = Object.keys(byLevel).sort().map(id => ({ id, known: known(wordsOf(id)), mine: here(own(wordsOf(id), id)), all: wordsOf(id).length }));
  const open = levels.filter(l => l.known < l.all), full = levels.findLastIndex(l => l.known === l.all);
  const id = level ?? (levels.every(l => !l.mine) ? 'B1' : open.some(l => l.mine) ? open.reduce((a, b) => b.mine >= a.mine ? b : a).id : (open.find(l => levels.indexOf(l) > full) ?? open[0])?.id);
  const sets = id ? setsOf(id).map(s => ({ ...s, known: known(s.words) })) : [], set = sets.find(s => s.known < s.words.length && here(s.group ? own(s.words, id) : s.words)) ?? sets.find(s => s.known < s.words.length);
  return set ? { ...set, first: levels.every(l => !l.mine) } : null;
}

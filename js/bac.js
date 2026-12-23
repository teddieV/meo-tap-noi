import { BASE, BASE_PACKS } from './nen-tang.js';
// Từ vựng theo bậc CEFR, nằm trong data/tu-theo-bac.txt. Riêng nhóm nền tảng của A1 nằm trong nen-tang.js. Chỉ tải khi cần. Thẻ ôn lưu theo chữ nên thứ tự trong file đổi cũng không sao.
export const PACK = 20;
export const TOTAL = 4225;
/** Tính cả nhóm nền tảng. */
export const ALL = TOTAL + BASE.size;
/** Từ trong file bậc, phải tải file mới có. */
export const isLevelId = id => id.startsWith('bac-');
/** Từ học theo bậc, gồm cả nhóm nền tảng. */
export const isPackId = id => isLevelId(id) || BASE.has(id);
/** Từ bấm “Biết rồi” thì không ôn lại. */
export const KNOWN = '9999-12-31';
let words = null, loading = null;
export const byLevel = {};
export function useLevels(text) {
  words = new Map(); for (const k in byLevel) delete byLevel[k];
  for (const row of text.trim().split('\n')) {
    const [level, word, ipa, , vi] = row.split('\t'), w = { id: `bac-${word.toLowerCase()}`, word, ipa, vi, en: '', exVi: '' };
    words.set(w.id, w); (byLevel[level] ??= []).push(w);
  }
}
export const loadLevels = () => loading ??= fetch('data/tu-theo-bac.txt').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(useLevels).catch(e => { loading = null; throw e; });
export const levelWord = id => BASE.get(id) ?? words?.get(id);
export const packsOf = level => Array.from({ length: Math.ceil((byLevel[level]?.length ?? 0) / PACK) }, (_, i) => byLevel[level].slice(i * PACK, (i + 1) * PACK));
/** Mọi bộ của một bậc, theo thứ tự nên học. Nhóm nền tảng đứng đầu A1 và có số riêng, nên số của các bộ cũ không đổi. */
export const setsOf = level => [...(level === 'A1' ? BASE_PACKS.map((words, i) => ({ key: `nen-${i + 1}`, name: `Từ nền tảng, bộ ${i + 1}`, level, base: true, n: i + 1, words })) : []),
  ...packsOf(level).map((words, i) => ({ key: `${level}-${i + 1}`, name: `${level}, bộ ${i + 1}`, level, n: i + 1, words }))];
export const wordsOf = level => level === 'A1' ? [...BASE.values(), ...byLevel.A1] : byLevel[level];
/** Bộ nên học tiếp, bộ đang dở trước: trong một bậc, hoặc ở bậc đang học nhiều nhất. Chưa học gì thì thử từ B1. Hết từ thì trả null. */
export function nextPack(cards, level) {
  const known = list => list.filter(w => Object.hasOwn(cards, w.id)).length;
  const levels = Object.keys(byLevel).sort().map(id => ({ id, known: known(wordsOf(id)), all: wordsOf(id).length }));
  const open = levels.filter(l => l.known < l.all), full = levels.findLastIndex(l => l.known === l.all);
  const id = level ?? (levels.every(l => !l.known) ? 'B1' : open.some(l => l.known) ? open.reduce((a, b) => b.known >= a.known ? b : a).id : (open.find(l => levels.indexOf(l) > full) ?? open[0])?.id);
  const sets = id ? setsOf(id).map(s => ({ ...s, known: known(s.words) })) : [], set = sets.find(s => s.known && s.known < s.words.length) ?? sets.find(s => !s.known);
  return set ? { ...set, first: levels.every(l => !l.known) } : null;
}

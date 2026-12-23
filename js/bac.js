// Từ vựng theo bậc CEFR, nằm trong data/tu-theo-bac.txt. Chỉ tải khi cần. Thẻ ôn lưu theo chữ nên thứ tự trong file đổi cũng không sao.
export const PACK = 20;
export const TOTAL = 4225;
export const isLevelId = id => id.startsWith('bac-');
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
export const levelWord = id => words?.get(id);
export const packsOf = level => Array.from({ length: Math.ceil((byLevel[level]?.length ?? 0) / PACK) }, (_, i) => byLevel[level].slice(i * PACK, (i + 1) * PACK));

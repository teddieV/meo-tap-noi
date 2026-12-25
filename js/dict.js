// Từ điển Anh-Việt nằm trong app (data/tu-dien.txt). Chỉ tải khi tra lần đầu, sau đó dùng được khi mất mạng.
let entries = null, names = [], loading = null;
export function useDict(text) {
  entries = new Map(); names = [];
  for (const row of text.split('\n')) {
    const [word, ipa, senses] = row.split('\t'), key = word.toLowerCase();
    if (!senses) continue;
    if (entries.has(key)) { if (word !== key) continue; } else names.push(key);
    entries.set(key, { word, ipa, raw: senses });
  }
}
/** Dạng chia bất quy tắc: ate, eaten. Tra ngược chỉ đưa ra từ gốc. */
export const isForm = word => Object.hasOwn(IRREGULAR, word.toLowerCase()) && !KEEP.has(word.toLowerCase());
// Vừa là dạng chia vừa là từ riêng hay gặp
const KEEP = new Set('left thought felt found ground better best worse worst last people lay saw bound'.split(' '));
/** Mọi mục, để tra ngược từ tiếng Việt. */
export const rawEntries = () => entries?.values() ?? [];
export function loadDict() {
  return loading ??= fetch('data/tu-dien.txt').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(useDict)
    .catch(e => { loading = null; throw e; });
}
const POS = { n: 'danh từ', v: 'động từ', a: 'tính từ', r: 'trạng từ', p: 'giới từ', c: 'liên từ', o: 'đại từ', i: 'thán từ', m: 'số từ', d: 'thành ngữ' };
export const IRREGULAR = Object.fromEntries(`be:am is are was were been|have:has had|do:does did done|go:went gone|say:said|get:got gotten|make:made|know:knew known|think:thought|take:took taken|see:saw seen|come:came|find:found|give:gave given|tell:told|feel:felt|leave:left|bring:brought|begin:began begun|keep:kept|hold:held|write:wrote written|stand:stood|hear:heard|mean:meant|meet:met|pay:paid|sit:sat|speak:spoke spoken|lead:led|grow:grew grown|lose:lost|fall:fell fallen|send:sent|build:built|understand:understood|draw:drew drawn|break:broke broken|spend:spent|drive:drove driven|buy:bought|wear:wore worn|choose:chose chosen|eat:ate eaten|teach:taught|catch:caught|fight:fought|sleep:slept|win:won|sell:sold|throw:threw thrown|fly:flew flown|forget:forgot forgotten|sing:sang sung|swim:swam swum|drink:drank drunk|ring:rang rung|run:ran|ride:rode ridden|rise:rose risen|wake:woke woken|steal:stole stolen|freeze:froze frozen|hide:hid hidden|bite:bit bitten|blow:blew blown|shake:shook shaken|become:became|lend:lent|bend:bent|deal:dealt|dig:dug|feed:fed|hang:hung|lay:laid|lie:lay lain|light:lit|seek:sought|shine:shone|shoot:shot|show:shown|sink:sank sunk|smell:smelt|spell:spelt|stick:stuck|strike:struck|sweep:swept|swear:swore sworn|tear:tore torn|weep:wept|wind:wound|withdraw:withdrew withdrawn|child:children|person:people|man:men|woman:women|foot:feet|tooth:teeth|mouse:mice|life:lives|wife:wives|knife:knives|leaf:leaves|half:halves|shelf:shelves|good:better best|bad:worse worst|far:further furthest`
  .split('|').flatMap(x => { const [base, forms] = x.split(':'); return forms.split(' ').map(f => [f, base]); }));
/** Các dạng gốc có thể có của một từ: studies → study, stopped → stop. */
export function bases(word) {
  const w = word.toLowerCase().replace(/[‘’]/g, "'").replace(/'s$|'$/, ''), out = [w];
  if (Object.hasOwn(IRREGULAR, w)) out.push(IRREGULAR[w]);
  const cut = (end, ...add) => { if (w.endsWith(end) && w.length - end.length >= 2) for (const a of add) out.push(w.slice(0, -end.length) + a); };
  cut('ies', 'y'); cut('ied', 'y'); cut('ier', 'y'); cut('iest', 'y'); cut('ily', 'y');
  for (const end of ['ing', 'ed', 'er', 'est']) { cut(end, ...(w.length - end.length < 3 ? ['e', ''] : ['', 'e'])); const s = w.slice(0, -end.length); if (w.endsWith(end) && /([b-df-hj-np-tv-z])\1$/.test(s)) out.push(s.slice(0, -1)); }
  cut('es', '', 'e'); cut('s', ''); cut('ly', '');
  return [...new Set(out)];
}
// Từ tiếng Anh mượn, viết có dấu vẫn là tiếng Anh.
const LOANS = new Set('café cafés cliché clichés fiancé fiancée résumé résumés décor déjà crêpe crêpes entrée entrées touché risqué soufflé sauté sautéed purée exposé protégé protégée papier-mâché mâché à voilà vis-à-vis crème brûlée fête rosé passé blasé pâté matinée première étude communiqué début élite mêlée tête-à-tête'.split(' '));
/** Gõ có dấu tiếng Việt: chạy, bàn, đi. Không dấu thì không đoán được. */
export const isVietnamese = text => (text.normalize('NFC').toLowerCase().match(/[\p{L}-]+/gu) ?? []).some(w => !LOANS.has(w) && /[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/.test(w));
const read = e => ({ word: e.word, ipa: e.ipa, senses: e.raw.split('|').map(s => { const [pos, vi] = s.split('~'); return { pos: POS[pos] ?? '', vi }; }) });
/** Bỏ dấu câu và khoảng trắng thừa ở hai đầu: “order!” → order. */
export const trimQuery = text => text.normalize('NFC').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').replace(/\s+/g, ' ');
/** Tra một từ hoặc cụm từ. Dạng chia được đưa về dạng gốc nếu có. */
export function lookup(text) {
  const key = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  if (!entries || !key) return null;
  if (!key.includes(' ')) {
    const [, ...others] = bases(key), base = others.find(b => entries.has(b));
    const exact = entries.get(key) ?? entries.get(key.replace(/'s$/, ''));
    // "went", "is": dạng gốc hữu ích hơn. "meeting", "used": giữ mục riêng.
    if (exact && !(Object.hasOwn(IRREGULAR, key) && entries.has(IRREGULAR[key]))) return { ...read(exact), base: base && base !== exact.word.toLowerCase() ? base : null };
    return base ? read(entries.get(Object.hasOwn(IRREGULAR, key) && entries.has(IRREGULAR[key]) ? IRREGULAR[key] : base)) : null;
  }
  if (entries.has(key)) return read(entries.get(key));
  const [first, ...rest] = key.split(' ');
  for (const b of bases(first)) { const e = entries.get([b, ...rest].join(' ')); if (e) return read(e); }
  return null;
}
/** Cụm có trong từ điển chứa từ ở vị trí i, ưu tiên cụm dài: "looking forward to". */
export function phraseAt(words, i) {
  for (let n = 4; n > 1; n--) for (let a = Math.max(0, i - n + 1); a <= i && a + n <= words.length; a++) { const hit = lookup(words.slice(a, a + n).join(' ')); if (hit) return hit; }
  return null;
}
export function suggest(prefix, max = 8) {
  const q = prefix.toLowerCase().trim();
  if (!entries || !q) return [];
  const hits = names.filter(n => n.startsWith(q));
  return hits.sort((a, b) => (a !== q) - (b !== q) || a.length - b.length || (a < b ? -1 : 1)).slice(0, max);
}
/** Số lần sửa để a thành b: thêm, bớt, đổi một chữ, hoặc đảo hai chữ cạnh nhau. Quá max thì thôi. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let old = [], row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i]; let least = i;
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], old[j - 2] + 1);
      least = Math.min(least, next[j]);
    }
    if (least > max) return max + 1;
    old = row; row = next;
  }
  return row[b.length];
}
/** Từ gần giống nhất khi gõ sai chính tả: recieve → receive. rank(từ): số nhỏ là hay gặp, Infinity là hiếm. */
export function nearest(text, rank, max = 3) {
  const q = text.toLowerCase().trim();
  if (!entries || q.length < 3 || q.includes(' ')) return [];
  const far = q.length < 6 ? 1 : 2, scan = list => { const out = []; for (const n of list) if (!n.includes(' ') && n.length > 2) { const d = distance(q, n, far); if (d && d <= far) out.push({ n, d: d + (n[0] !== q[0]), at: rank(n) }); } return out; };
  const known = scan(names.filter(n => rank(n) < Infinity)), list = known.length ? known : scan(names), best = Math.min(...list.map(x => x.d)); // có từ hay gặp thì không đưa từ hiếm
  return list.filter(x => x.d === best).sort((a, b) => (a.at === b.at ? 0 : a.at - b.at) || (a.n < b.n ? -1 : 1)).slice(0, max).map(x => x.n);
}

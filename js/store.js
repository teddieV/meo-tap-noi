import { LESSONS, PHRASES } from './lessons.js';
import { UNITS, PARTS, WORDS, TASKS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { GRAMMAR_IDS, GRAMMAR_TASKS, TIERS, QUIZ } from './ngu-phap.js';
import { tokens } from './text.js';
import { PACE, LOW, HIGH } from './nhip.js';
import { PATHS } from './kieu-on.js';
export const KEY = 'meo-tap-noi';
const IDS = new Set(LESSONS.map(l => l.id)), UNIT_IDS = new Set(UNITS.map(u => u.id)), PART_IDS = PARTS.map(p => p[0]);
const CARDS = new Set([PHRASES, WORDS, TASKS, TOPIC_WORDS, GRAMMAR_TASKS].flatMap(Object.keys));
export const fresh = () => ({ own: [], text: '', chua: [], at: {}, parts: {}, quiz: {}, writing: {}, level: null, path: null, done: [], cards: {}, progress: {}, mine: {}, settings: { rate: 1, voice: '', mic: null, vary: true, deep: false, sound: false, music: false, follow: { slow: false, vi: true, wait: true, pace: [...PACE], at: {} } } });
const LEVEL_WORD = /^(?:bac|nen)-[\p{L}' .-]{1,40}$/u;
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;

const line = (x, n) => typeof x === 'string' ? x.replace(/[{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
/** Từ người học tự thêm. Trả null nếu thiếu từ hoặc nghĩa. */
export function cleanWord(w) {
  const out = { id: w?.id, word: line(w?.word, 60), vi: line(w?.vi, 120), en: line(w?.en, 200) }, ipa = line(w?.ipa, 120);
  if (ipa) out.ipa = ipa;
  return /^toi-\d{1,6}$/.test(out.id) && tokens(out.word).length && out.vi ? out : null;
}
/** Chỉ giữ những gì app hiểu, để file lạ không làm hỏng app. */
export function clean(raw) {
  const s = fresh(), r = obj(raw), set = obj(r.settings);
  if (int(r.level, 1, 3)) s.level = r.level;
  if (PATHS.includes(r.path)) s.path = r.path; // hướng học đã chọn ở trang chính
  if (Array.isArray(r.done)) s.done = [...new Set(r.done.filter(id => IDS.has(id)))];
  const mine = new Set();
  for (const w of Array.isArray(r.own) ? r.own.slice(0, 2000) : []) { const c = cleanWord(w); if (c && !mine.has(c.id)) { mine.add(c.id); s.own.push(c); } }
  for (const [id, p] of Object.entries(obj(r.parts)))
    if (UNIT_IDS.has(id) && Array.isArray(p)) { const known = PART_IDS.filter(x => p.includes(x)); if (known.length) s.parts[id] = known; }
  // Chỗ đang dừng trong một phần: i là câu kế tiếp, right là số câu đúng (phần từ mới: số từ quên).
  for (const [key, a] of Object.entries(obj(r.at))) {
    const [id, part] = key.split('/'), max = { tu: 4, 'ngu-phap': 5, doc: 3, nghe: 4, truyen: 60 }[part];
    if (UNIT_IDS.has(id) && max && key === `${id}/${part}` && int(a?.i, 0, max) && int(a.right, 0, max)) s.at[key] = { i: a.i, right: a.right };
  }
  // Điểm cao nhất của từng mức trong bài kiểm tra ngữ pháp.
  for (const [id, q] of Object.entries(obj(r.quiz))) {
    const kept = TIERS.map(([t]) => [t, obj(q)[t]]).filter(([, n]) => int(n, 0, QUIZ));
    if (GRAMMAR_IDS.has(id) && kept.length) s.quiz[id] = Object.fromEntries(kept);
  }
  for (const [id, t] of Object.entries(obj(r.writing)))
    if (UNIT_IDS.has(id) && typeof t === 'string' && t) s.writing[id] = t.slice(0, 3000);
  for (const [id, c] of Object.entries(obj(r.cards)))
    if ((CARDS.has(id) || mine.has(id) || LEVEL_WORD.test(id)) && int(c?.step, 0, 4) && /^\d{4}-\d\d-\d\d$/.test(c.due)) s.cards[id] = { step: c.step, due: c.due, lapses: int(c.lapses, 0, 1e6) ? c.lapses : 0 };
  // Từ đã bấm “Chưa biết” khi lọc mà chưa học. Để riêng nên không bao giờ bị tính là đã học.
  if (Array.isArray(r.chua)) s.chua = [...new Set(r.chua.filter(id => typeof id === 'string' && (CARDS.has(id) || LEVEL_WORD.test(id)) && !Object.hasOwn(s.cards, id)))].slice(0, 6000);
  for (const [id, p] of Object.entries(obj(r.progress)))
    if (IDS.has(id) && int(p?.step, 0, 3) && int(p.index, 0, p.step === 3 ? 1 : 4)) s.progress[id] = { step: p.step, index: p.index };
  for (const [id, m] of Object.entries(obj(r.mine)))
    if (Object.hasOwn(PHRASES, id) && Array.isArray(m) && m.length <= 5 && m.every(x => typeof x === 'string')) s.mine[id] = m.map(x => x.slice(0, 80));
  if ([0.7, 0.85, 1].includes(set.rate)) s.settings.rate = set.rate;
  if (typeof set.voice === 'string') s.settings.voice = set.voice;
  if (typeof r.text === 'string') s.text = r.text.slice(0, 20000);
  if (set.sound === true) s.settings.sound = true;
  if (set.music === true) s.settings.music = true;
  // “Đọc theo”: các nút đang bật, tốc độ thật của giọng, lượt kế tiếp của từng chủ đề và bậc. Không dính tới lịch ôn.
  const f = obj(set.follow), mine_ = s.settings.follow;
  for (const k of ['slow', 'vi', 'wait']) if (typeof f[k] === 'boolean') mine_[k] = f[k];
  if (Array.isArray(f.pace) && f.pace.length === 2 && f.pace.every(x => typeof x === 'number' && x >= LOW && x <= HIGH)) mine_.pace = [...f.pace];
  for (const [k, n] of Object.entries(obj(f.at))) if (/^([ABC][12]|[a-z-]{2,20})$/.test(k) && int(n, 0, 999)) mine_.at[k] = n;
  if (set.vary === false) s.settings.vary = false;
  if (set.deep === true) s.settings.deep = true;
  if (typeof set.mic === 'boolean') s.settings.mic = set.mic;
  return s;
}
export function load(ls = globalThis.localStorage) {
  let text = null;
  try { text = ls.getItem(KEY); return text ? clean(JSON.parse(text)) : fresh(); }
  catch { try { if (text) ls.setItem(KEY + '-hong', text); } catch { /* không lưu được thì thôi */ } return fresh(); }
}
export function save(state, ls = globalThis.localStorage) {
  try { ls.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}
export const exportText = state => JSON.stringify({ app: KEY, version: 1, state }, null, 2);
export function parseImport(text) {
  const x = JSON.parse(text);
  if (x?.app !== KEY || !x.state || typeof x.state !== 'object' || Array.isArray(x.state)) throw new Error('Không phải file của app');
  return clean(x.state);
}

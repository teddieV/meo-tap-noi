// Những gì lượt ôn trên trang chính ôn được. Trang chính đếm bằng chính hàm này để con số khớp với lượt ôn.
import { WORDS, TASKS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { GRAMMAR_TASKS } from './ngu-phap.js';
import { isPackId, isLevelId, levelWord, levelsReady, KNOWN } from './bac.js';
import { slot, twin } from './trung.js';
import { dayKey, addDays, lastDay } from './srs.js';
import { nextTopic } from './vocab.js';

/** Câu hỏi ngữ pháp theo id, của cả khóa 10 bài lẫn ngữ pháp theo bậc. */
export const QUESTIONS = { ...TASKS, ...GRAMMAR_TASKS };
const isQuestion = id => Object.hasOwn(QUESTIONS, id);
/** Đã tải danh sách bậc thì khóa không còn trong đó không tính, vì lượt ôn không hỏi được. */
const isWord = id => Object.hasOwn(WORDS, id) || Object.hasOwn(TOPIC_WORDS, id) || isPackId(id) && (!isLevelId(id) || !levelsReady() || Boolean(levelWord(id))) || id.startsWith('toi-');
/** Câu luyện nói có chỗ ôn riêng nên không tính ở đây. Từ có hai khóa thì chỉ ôn một khóa. */
export const reviewable = cards => Object.fromEntries(Object.entries(cards).filter(([id]) => (isWord(id) || isQuestion(id)) && slot(cards, id) === id));
export function dueNow(cards, today = dayKey()) {
  const ids = Object.entries(reviewable(cards)).filter(([, c]) => c.due <= today).map(([id]) => id), questions = ids.filter(isQuestion).length;
  return { words: ids.length - questions, questions, total: ids.length };
}
/** Mức nhớ của một từ: 'biet' chỉ bấm “Biết rồi”, 'lau' đã qua mốc 14 ngày, còn lại 'dang'. */
export const memory = card => card.due === KNOWN ? 'biet' : card.step >= 3 ? 'lau' : 'dang';
/** Hay quên: đang học mà đã sai từ hai lần. */
export const slippery = card => memory(card) === 'dang' && card.lapses > 1;
/** Số từ đang học và số từ nhớ lâu. Không tính câu ngữ pháp và từ chỉ bấm “Biết rồi”. */
export function wordCounts(cards) {
  const marks = Object.entries(reviewable(cards)).filter(([id]) => isWord(id)).map(([, c]) => memory(c));
  return { learning: marks.filter(m => m === 'dang').length, long: marks.filter(m => m === 'lau').length };
}
/** Trang chính nên mời gì: có mục đến hạn thì 'on', đã ôn hết thì 'xong', chưa học gì thì 'moi'. Từ chỉ bấm “Biết rồi” không tính là đã học. */
export const homeState = (cards, today = dayKey()) => dueNow(cards, today).total ? 'on' : Object.values(reviewable(cards)).some(c => c.due !== KNOWN) ? 'xong' : 'moi';
/** Ngày gần nhất phải ôn lại một trong các mục vừa ôn, viết thành chữ. */
export function nextTime(cards, ids, today = dayKey()) {
  const first = ids.map(id => cards[id].due).sort()[0], at = key => Date.UTC(...key.split('-').map((x, i) => x - (i === 1)));
  return first <= addDays(today, 1) ? 'ngày mai' : `sau ${Math.round((at(first) - at(today)) / 864e5)} ngày`;
}
/**
 * “Từ hôm nay” của Đọc theo: từ vừa học hoặc vừa ôn hôm nay, mới nhất trước. Thiếu thì lấy thêm ở chủ đề đang học, từ đã học trước.
 * seen: id → số thứ tự lần trả lời trong phiên. usable(id): từ này có câu ví dụ không.
 */
export function todayWords(cards, seen, usable, today = dayKey(), most = 5) {
  const mine = Object.entries(reviewable(cards)).filter(([id, c]) => isWord(id) && c.due !== KNOWN), order = new Map(Object.keys(cards).map((id, i) => [id, i]));
  const late = (a, b) => (seen.get(b) ?? 0) - (seen.get(a) ?? 0) || order.get(b) - order.get(a);
  const now = mine.filter(([id, c]) => seen.has(id) || lastDay(c) === today).map(([id]) => id).sort(late);
  const topic = nextTopic(cards)?.topic.words.map(w => w.id) ?? [], known = id => Object.hasOwn(cards, slot(cards, id));
  const more = [...topic.filter(known), ...topic.filter(id => !known(id)), ...mine.map(([id]) => id).sort(late)], out = [];
  for (const id of [...now, ...more]) if (out.length < most && !out.includes(id) && !out.includes(twin(id)) && usable(id)) out.push(id);
  return out;
}

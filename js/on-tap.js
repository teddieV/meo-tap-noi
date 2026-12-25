// Những gì lượt ôn trên trang chính ôn được. Trang chính đếm bằng chính hàm này để con số khớp với lượt ôn.
import { WORDS, TASKS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { GRAMMAR_TASKS } from './ngu-phap.js';
import { isPackId, isLevelId, levelWord, levelsReady, KNOWN } from './bac.js';
import { slot } from './trung.js';
import { dayKey, addDays } from './srs.js';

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
/** Trang chính nên mời gì: có mục đến hạn thì 'on', đã ôn hết thì 'xong', chưa học gì thì 'moi'. Từ chỉ bấm “Biết rồi” không tính là đã học. */
export const homeState = (cards, today = dayKey()) => dueNow(cards, today).total ? 'on' : Object.values(reviewable(cards)).some(c => c.due !== KNOWN) ? 'xong' : 'moi';
/** Ngày gần nhất phải ôn lại một trong các mục vừa ôn, viết thành chữ. */
export function nextTime(cards, ids, today = dayKey()) {
  const first = ids.map(id => cards[id].due).sort()[0], at = key => Date.UTC(...key.split('-').map((x, i) => x - (i === 1)));
  return first <= addDays(today, 1) ? 'ngày mai' : `sau ${Math.round((at(first) - at(today)) / 864e5)} ngày`;
}

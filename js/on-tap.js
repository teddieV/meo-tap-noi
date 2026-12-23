// Những gì “Chỉ 5 phút” ôn được. Trang chính đếm bằng chính hàm này để con số khớp với lượt ôn.
import { WORDS, TASKS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { GRAMMAR_TASKS } from './ngu-phap.js';
import { isLevelId } from './bac.js';
import { dayKey } from './srs.js';

/** Câu hỏi ngữ pháp theo id, của cả khóa 10 bài lẫn ngữ pháp theo bậc. */
export const QUESTIONS = { ...TASKS, ...GRAMMAR_TASKS };
const isQuestion = id => Object.hasOwn(QUESTIONS, id);
const isWord = id => Object.hasOwn(WORDS, id) || Object.hasOwn(TOPIC_WORDS, id) || isLevelId(id) || id.startsWith('toi-');
/** Câu luyện nói có chỗ ôn riêng nên không tính ở đây. */
export const reviewable = cards => Object.fromEntries(Object.entries(cards).filter(([id]) => isWord(id) || isQuestion(id)));
export function dueNow(cards, today = dayKey()) {
  const ids = Object.entries(reviewable(cards)).filter(([, c]) => c.due <= today).map(([id]) => id), questions = ids.filter(isQuestion).length;
  return { words: ids.length - questions, questions, total: ids.length };
}

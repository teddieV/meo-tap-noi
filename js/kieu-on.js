// Chọn kiểu câu hỏi trong lượt ôn theo mức nhớ của thẻ, và ai thì được hỏi trình độ.
import { norm } from './chinh-ta.js';
import { HOMOPHONES } from './tu-khac.js';

/**
 * 'thuong': nghĩa, hình, câu có chỗ trống, bản dịch. 'nghe': nghe rồi gõ. 'hinh': chỉ hình và câu tiếng Anh.
 * w: từ. on: cài đặt “Đổi kiểu câu khi ôn”. voice: máy đọc được và người học đang nghe được. broken: từ có hình mà hình không tải được.
 */
export function askKind(step, w, { on = true, voice = true, broken = false } = {}) {
  if (!on || w.cloze || !w.en.includes('{')) return 'thuong';
  if (step === 2) return voice ? 'nghe' : 'thuong';
  return step >= 3 && !broken ? 'hinh' : 'thuong';
}
/** Nghe một mình thì không phân biệt được, phải kèm câu. */
export const soundsLike = (...words) => words.some(x => HOMOPHONES.has(norm(x)));

/** Hướng học người dùng đã chọn: 'chu-de', một bậc, hoặc 'sau' nếu bấm “Để sau”. */
export const PATHS = ['chu-de', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'sau'];
/** Chưa học gì và chưa từng chọn thì mới hỏi. */
export const askLevel = s => s.path === null && ['cards', 'chua', 'done', 'parts', 'at', 'quiz', 'progress', 'own', 'writing'].every(k => !Object.keys(s[k]).length);

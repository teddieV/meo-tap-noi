// Hình riêng của từng từ, vẽ đúng nghĩa trong câu ví dụ. Từ không có ở đây thì bảng chỉ có từ và nghĩa.
// File nằm ở hinh/tu/<mã chủ đề>/<từ>.webp, nền trong suốt, 320×320. Tên file là từ viết thường, dấu cách đổi thành gạch ngang.
// Mỗi chủ đề chỉ tải khi mở. Thêm hình thì ghi tên vào DRAWN, test sẽ báo nếu thiếu hay thừa.
import { twin } from './trung.js';
import { TOPICS, TOPIC_WORDS } from './vocab.js';

/** Những từ đã có hình trong từng chủ đề, ví dụ { 'an-uong': 'order bill eat-out' }. */
export const DRAWN = { 'an-uong': 'order ingredient spicy leftovers vegetarian boil fry taste bill tip fresh full allergic-to eat-out snack' };
export const slug = word => word.toLowerCase().replace(/[^a-z]+/g, '-');
const path = (topic, word) => `hinh/tu/${topic}/${slug(word)}.webp`, has = (topic, word) => Boolean(DRAWN[topic]?.split(' ').includes(slug(word)));
const own = id => { const topic = /^cd-(.+)-\d+$/.exec(id ?? '')?.[1], w = TOPIC_WORDS[id]; return w && has(topic, w.word) ? path(topic, w.word) : null; };
/** Hình của một từ. Từ theo bậc dùng chung câu ví dụ với từ ở chủ đề thì dùng chung hình. Không có thì trả null. */
export const wordImage = w => own(w.id) ?? (TOPIC_WORDS[twin(w.id)]?.en === w.en ? own(twin(w.id)) : null);
/** Tải sẵn hình cả chủ đề để lần sau mất mạng vẫn xem được. */
export const keepImages = topic => (TOPICS.find(t => t.id === topic)?.words ?? []).filter(w => has(topic, w.word)).map(w => { const i = new Image(); i.src = path(topic, w.word); return i; });

// Từ có ở cả chủ đề (hoặc bài học) lẫn từ theo bậc. Cùng nghĩa thì học một nơi tính cả hai nơi và chỉ ôn một lần.
// Không sửa tiến độ đã lưu: chỉ khi đọc mới coi hai khóa là một. Bỏ file này đi thì mọi thứ lại như cũ.
import { WORDS } from './course.js';
import { TOPIC_WORDS } from './vocab.js';
import { review } from './srs.js';

/** Cùng nghĩa: bộ → số thứ tự của từ. Đã đọc từng cặp. */
const SAME = {
  'cd-cong-viec': '3 5 6 7 8 12 13', 'cd-mua-sam': '1 3 6 7 8 11 12 15', 'cd-an-uong': '1 6 8 9 10 11 15', 'cd-suc-khoe': '1 2 4 5 6 7 8 11 13 15',
  'cd-cam-xuc': '1 2 3 6 7 8 9 10 11', 'cd-di-lai': '3 5 7 11 13', 'cd-giao-duc': '5 11 15 17 19', 'cd-cong-nghe': '1 3 4 6 14 15 18 19',
  'cd-moi-truong': '1 2 3 10 13 14 15 18', 'cd-gia-dinh': '8 9 13 17 18', 'cd-nha-o': '1 7 11 13 15 16 19', 'cd-the-thao': '1 2 3 5 9 10 15 20',
  'cd-truyen-thong': '3 4 5 8 9 11 18 20', 'cd-phap-luat': '1 3 4 5 6 7 10 12 14 15 16 17 18 19 20', 'cd-tien-bac': '1 3 4 5 6 9 12 13 16 18 20', 'cd-khoa-hoc': '1 2 3 4 5 6 7 8 11 13 14 15 16 18 19 20',
  'cd-van-hoa': '1 2 6 9 11 12 18', 'cd-thanh-pho': '1 2 4 5 10 13 15 16 18', 'cd-nghe-thuat': '1 4 5 7 8 9 10 12 15 17 19 20', 'cd-xa-hoi': '1 2 3 4 6 8 9 10 13 14 15 16 17 18 19',
  'tu-mot-ngay': '1 2 8', 'tu-dem-mat-dien': '1 3 5 6 7', 'tu-trai-nghiem': '1 2 4 6', 'tu-ke-hoach': '4 5',
  'tu-lua-chon': '1 2 4 5 7', 'tu-neu-nhu': '1 2 4 5 8', 'tu-quy-tac': '1 4 6 8', 'tu-ly-ca-phe': '2 5 6 7',
  'tu-nguoi-va-noi': '3 5 6 8', 'tu-noi-lai-loi': '1 4 5 6',
};
/** Cùng chữ nhưng nghĩa đứng đầu khác nhau, nên vẫn học riêng. Ví dụ last: “kéo dài” và “cuối cùng”. */
export const DIFFERENT = 'cd-cong-viec-4 cd-mua-sam-5 cd-an-uong-12 cd-cong-nghe-20 cd-gia-dinh-1 cd-the-thao-19 cd-truyen-thong-17 cd-phap-luat-2 cd-phap-luat-8 cd-phap-luat-9 cd-nghe-thuat-14 tu-nguoi-va-noi-1 tu-ke-hoach-2 tu-lua-chon-3 tu-ly-ca-phe-1 tu-ly-ca-phe-3'.split(' ');
export const sameIds = () => Object.entries(SAME).flatMap(([set, list]) => list.split(' ').map(n => `${set}-${n}`));
let pairs;
/** Khóa kia của cùng một từ, không có thì undefined. */
export function twin(id) {
  pairs ??= new Map(sameIds().flatMap(a => { const b = `bac-${(TOPIC_WORDS[a] ?? WORDS[a]).word.toLowerCase()}`; return [[a, b], [b, a]]; }));
  return pairs.get(id);
}
const own = (cards, id) => id !== undefined && Object.hasOwn(cards, id);
/** Từ này đã học ở một trong hai nơi chưa. */
export const known = (cards, id) => own(cards, id) || own(cards, twin(id));
/** Những từ mới ghép sau này: máy đã học cả hai thẻ thì ôn thẻ học nhiều hơn, bằng nhau thì thẻ của chủ đề. */
const MORE = new Set(['cd-suc-khoe-7', 'bac-hurt']);
const ahead = (a, b) => a.step - b.step || a.lapses - b.lapses;
/** Khóa đang giữ tiến độ của từ. Máy đã lưu cả hai khóa thì dùng khóa của chủ đề, vì có câu ví dụ. */
export function slot(cards, id) {
  const other = twin(id);
  if (MORE.has(id) && own(cards, id) && own(cards, other)) { const d = ahead(cards[id], cards[other]); return d > 0 || !d && other.startsWith('bac-') ? id : other; }
  return !own(cards, other) || own(cards, id) && other.startsWith('bac-') ? id : other;
}
/** Ghi một lần trả lời, trả về khóa đã ghi. Từ ghép sau này mà máy có cả hai thẻ thì ghi cả hai, không thì thẻ kia lại đến hạn và từ bị hỏi lần nữa. */
export function answer(cards, id, ok, today) {
  const at = slot(cards, id), other = twin(at); cards[at] = review(cards[at], ok, today);
  if (MORE.has(at) && own(cards, other)) cards[other] = { ...cards[at] };
  return at;
}

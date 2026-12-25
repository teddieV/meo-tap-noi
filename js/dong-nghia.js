// Gõ trúng từ đồng nghĩa thì không tính sai, chỉ nhắc để gõ lại.
import { tokens } from './text.js';

// Thẻ có câu ví dụ: chỉ nhận từ đặt vào đúng câu đó vẫn đúng. Đã xét từng câu, nên thẻ không có tên ở đây thì không nhận từ nào. Câu trong cau-vi-du.js thì từ đồng nghĩa nằm ngay ở cột thứ tư.
// Ví dụ near không nhận close, vì câu “The bank is near the school” phải là close to.
export const IN_SENTENCE = {
  'nen-hello': 'hi hey', 'nen-hi': 'hello hey', 'nen-bye': 'goodbye', 'nen-yeah': 'yes yep', 'nen-start': 'begin', 'nen-pick': 'choose select', 'nen-throw': 'toss',
  'nen-fix': 'repair', 'nen-shut': 'close', 'nen-though': 'although', 'nen-later': 'afterwards', 'nen-kind': 'type sort', 'nen-present': 'gift', 'nen-flat': 'apartment',
  'nen-over': 'above', 'bac-talk': 'speak', 'bac-above': 'over', 'tu-lua-chon-2': 'fix',
  'bac-ruin': 'spoil', 'bac-underneath': 'under beneath', 'bac-beat': 'defeat', 'bac-defeat': 'beat', 'bac-overseas': 'abroad', 'nen-increase': 'rise', 'nen-objective': 'goal aim',
};
// Thẻ chỉ có nghĩa: nghĩa trên thẻ phải khớp mẫu bên cạnh, vì close còn là “gần”, pick còn là “hái”.
const BY_MEANING = [['shut close', /đóng/], ['start begin', /bắt đầu/], ['fix repair', /sửa/], ['pick choose select', /chọn/], ['hi hello hey', /chào/],
  ['bye goodbye', /tạm biệt/], ['yeah yes yep', /^(ừ|vâng)/], ['though although', /mặc dù|dù/], ['finish end complete', /kết thúc/], ['throw toss', /ném/], ['later afterwards', /sau đó/],
  ['kind type', /loại|kiểu/], ['present gift', /món quà/], ['near close', /gần/], ['talk speak', /nói/], ['flat apartment', /căn hộ/], ['above over', /phía trên|ở trên/]].map(([list, sense]) => [list.split(' '), sense]);
/** Gõ trúng từ đồng nghĩa: câu nhắc để gõ lại. Không phải thì trả ''. */
export function synonymHint(typed, want, w) {
  const a = tokens(typed).join(' '), b = tokens(want).join(' '), base = tokens(w.word).join(' ');
  if (!a || a === b || a === base) return '';
  const fits = w.en ? (w.syn ?? (IN_SENTENCE[w.id] ?? '').split(' ')).some(x => tokens(x).join(' ') === a) : BY_MEANING.some(([list, sense]) => list.includes(a) && list.includes(base) && sense.test(w.vi));
  return fits ? `Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng ${b[0]}${a[0] === b[0] ? ` và có ${want.length} chữ cái` : ''}` : '';
}

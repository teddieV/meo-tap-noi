// Ngữ pháp theo bậc CEFR. Nội dung ở ngu-phap-a/b/c.js, mỗi bài là [id, bậc, tên, ghi chú, nội dung].
// Mỗi dòng nội dung:  + công thức    * giải thích | ví dụ | dịch
// d, v, k = câu Dễ, Vừa, Khó.  Trắc nghiệm: câu | đúng | sai | sai = vì sao.  Gõ: câu > đáp án / đáp án khác = vì sao.
import A from './ngu-phap-a.js';
import B from './ngu-phap-b.js';
import C from './ngu-phap-c.js';

export const LEVELS = [
  ['A1', 'Bắt đầu', 'Câu ngắn về bản thân, gia đình, việc hằng ngày.'],
  ['A2', 'Cơ bản', 'Kể chuyện đã qua, dự định, mua bán, hỏi đường.'],
  ['B1', 'Trung cấp', 'Nói ý kiến, kể trải nghiệm, xử lý việc khi đi làm.'],
  ['B2', 'Trên trung cấp', 'Tranh luận, đọc báo, họp và viết email rõ ý.'],
  ['C1', 'Nâng cao', 'Đọc bài dài, viết có lập luận, nói trôi chảy.'],
  ['C2', 'Thành thạo', 'Dùng tinh tế, gần như người bản ngữ.'],
];
export const TIERS = [['de', 'Dễ', 'd'], ['vua', 'Vừa', 'v'], ['kho', 'Khó', 'k']];
export const QUIZ = 4;

const cut = (s, by) => s.split(by).map(x => x.trim());
function lesson([id, level, title, short, body]) {
  const l = { id, level, title, short, formula: [], points: [], tasks: { de: [], vua: [], kho: [] } };
  for (const row of body.trim().split('\n')) {
    const kind = row[0], text = row.slice(2);
    if (kind === '+') { l.formula.push(text); continue; }
    if (kind === '*') { l.points.push(cut(text, '|')); continue; }
    const tier = TIERS.find(t => t[2] === kind)[0], at = text.lastIndexOf(' = '), head = text.slice(0, at), why = text.slice(at + 3);
    const task = { id: `gp-${id}-${kind}${l.tasks[tier].length + 1}`, about: title, why };
    if (head.includes(' > ')) { const [q, a] = cut(head, ' > '); Object.assign(task, { q, answers: cut(a, ' / ') }); }
    else { const [q, ...options] = cut(head, ' | '); Object.assign(task, { q, options }); }
    l.tasks[tier].push(task);
  }
  return l;
}
export const GRAMMAR = [...A, ...B, ...C].map(lesson);
export const GRAMMAR_IDS = new Set(GRAMMAR.map(l => l.id));
export const GRAMMAR_TASKS = Object.fromEntries(GRAMMAR.flatMap(l => Object.values(l.tasks).flat()).map(t => [t.id, t]));

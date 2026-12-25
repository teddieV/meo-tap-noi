// Lịch ôn. Ngày là chuỗi YYYY-MM-DD theo giờ của máy nên so sánh được như chữ.
const GAPS = [1, 3, 7, 14, 30];
export const MAX = 5;
const pad = n => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); }

/** Ngày học hoặc ôn gần nhất, tính ngược từ hạn ôn. Đúng sớm hơn hạn thì lịch không đổi nên không thấy ở đây. */
export const lastDay = card => addDays(card.due, -GAPS[Math.min(card.step, GAPS.length - 1)]);
export function review(card, ok, today = dayKey()) {
  if (!ok) return { step: 0, due: addDays(today, 1), lapses: (card?.lapses ?? 0) + 1 };
  if (!card) return { step: 0, due: addDays(today, 1), lapses: 0 };
  if (card.due > today) return card; // ôn sớm mà đúng: giữ nguyên lịch
  const step = Math.min(card.step + 1, GAPS.length - 1);
  return { ...card, step, due: addDays(today, GAPS[step]) };
}

/**
 * Chọn một lượt ôn. Có thẻ đến hạn thì lấy thẻ cũ nhất trước.
 * Không có thì ôn thêm: thẻ chưa gặp trong phiên này ra trước, rồi tới thẻ gặp lâu nhất. Cùng mức thì bốc ngẫu nhiên, thẻ hay sai dễ trúng hơn.
 * seen: id → số thứ tự lần trả lời gần nhất trong phiên.
 */
export function pick(cards, today = dayKey(), seen = new Map()) {
  const all = Object.entries(cards), due = all.filter(([, c]) => c.due <= today);
  if (due.length) return due.sort(([, a], [, b]) => a.due < b.due ? -1 : a.due > b.due ? 1 : 0).slice(0, MAX).map(([id]) => id);
  return all.map(([id, c]) => ({ id, last: seen.get(id) ?? 0, luck: Math.random() ** (1 / (1 + c.lapses)) }))
    .sort((a, b) => a.last - b.last || b.luck - a.luck).slice(0, MAX).map(x => x.id);
}

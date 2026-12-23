// Lịch ôn. Ngày là chuỗi YYYY-MM-DD theo giờ của máy nên so sánh được như chữ.
const GAPS = [1, 3, 7, 14, 30];
export const MAX = 5;
const pad = n => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); }

export function review(card, ok, today = dayKey()) {
  if (!ok) return { step: 0, due: addDays(today, 1), lapses: (card?.lapses ?? 0) + 1 };
  if (!card) return { step: 0, due: addDays(today, 1), lapses: 0 };
  if (card.due > today) return card; // ôn sớm mà đúng: giữ nguyên lịch
  const step = Math.min(card.step + 1, GAPS.length - 1);
  return { ...card, step, due: addDays(today, GAPS[step]) };
}

export function pick(cards, today = dayKey()) {
  const all = Object.entries(cards), due = all.filter(([, c]) => c.due <= today);
  const order = due.length ? due.sort(([, a], [, b]) => a.due < b.due ? -1 : a.due > b.due ? 1 : 0)
    : all.sort(([, a], [, b]) => b.lapses - a.lapses || a.step - b.step);
  return order.slice(0, MAX).map(([id]) => id);
}

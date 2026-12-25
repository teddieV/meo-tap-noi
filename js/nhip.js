// Nhịp của "Đọc theo": chia câu thành từ, đoán lúc nào đọc tới từ nào, và nhớ tốc độ thật của giọng.
/** Chia câu thành các mảnh sẽ sáng lên. Dấu đứng riêng (–, …) đi cùng từ trước nó, vì giọng không đọc dấu. */
export function split(text) {
  const out = [];
  for (const x of text.trim().split(/\s+/).filter(Boolean)) if (/[\p{L}\p{N}]/u.test(x) || !out.length) out.push(x); else out[out.length - 1] += ' ' + x;
  return out;
}
/** Giọng báo đang ở ký tự thứ mấy của words.join(' '). Đó là từ nào? */
export function wordAt(words, char) {
  let start = 0, at = 0;
  words.forEach((w, i) => { if (start <= char) at = i; start += w.length + 1; });
  return at;
}
/** Từ này đọc mất khoảng bao lâu, tính bằng mili giây: từ dài thì lâu hơn, gặp dấu câu thì nghỉ một nhịp. */
export const cost = word => 150 + word.length * 62 + (/[,.!?;:…]["”’)]*$/.test(word) ? 160 : 0);
export const total = words => words.reduce((n, w) => n + cost(w), 0);
/** Vị trí đang đọc. Chạy theo ước lượng × pace; giọng báo tới từ nào thì theo đúng từ đó. */
export function follow(words, pace, start) {
  let at = 0, since = start;
  return {
    get at() { return at; },
    hear(char, now) { const i = wordAt(words, char); if (i !== at) { at = i; since = now; } },
    /** Trả true khi đã qua từ cuối theo ước lượng. */
    tick(now) { if (now - since <= cost(words[at]) * pace) return false; if (at === words.length - 1) return true; since += cost(words[at]) * pace; at++; return false; },
    waited: now => now - since,
  };
}
export const PACE = [1, 1.5], LOW = 0.3, HIGH = 4;
/** Giọng đọc câu vừa rồi mất real mili giây: sửa pace để câu sau đoán sát hơn. Số vô lý thì bỏ. */
export function learn(pace, words, real) {
  const seen = real / total(words);
  return seen >= LOW && seen <= HIGH ? Math.round((pace + (seen - pace) * 0.6) * 100) / 100 : pace;
}

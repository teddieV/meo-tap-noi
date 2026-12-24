// Bảng âm giọng Mỹ, tự soạn, dùng đúng ký hiệu trên thẻ từ. [ký hiệu, cách đọc cho người Việt, từ nghe thử, ghi chú]
export const SOUNDS = [
  ['Nguyên âm ngắn', [
    ['ɪ', 'Ngắn, giữa “i” và “ê”. Miệng thả lỏng.', 'sit big fish'],
    ['e', 'Gần như “e” tiếng Việt, đọc gọn.', 'bed ten head', 'Có từ điển ghi là ɛ.'],
    ['æ', 'Há miệng rộng, giữa “a” và “e”, hơi kéo dài.', 'cat bad apple'],
    ['ʌ', 'Gần “ă” trong “ăn”, ngắn và dứt khoát.', 'cup love money'],
    ['ʊ', 'Ngắn, giữa “u” và “ư”. Môi chỉ hơi tròn.', 'book good put'],
    ['ə', 'Gần “ơ”, rất nhẹ và ngắn. Chỉ nằm ở âm tiết không nhấn.', 'about sofa banana'],
  ]],
  ['Nguyên âm dài', [
    ['i', 'Như “i” kéo dài, miệng cười rộng.', 'see eat green', 'Sách khác ghi là iː. Ở cuối từ như happy thì đọc ngắn hơn.'],
    ['ɑ', 'Như “a”, miệng mở to, không tròn môi.', 'hot job father', 'Sách khác ghi là ɑː. Từ như hot, job thì người Anh đọc tròn môi và ghi là ɒ, app dạy giọng Mỹ.'],
    ['ɔ', 'Như “o” kéo dài, môi tròn.', 'saw talk dog', 'Sách khác ghi là ɔː.'],
    ['u', 'Như “u” kéo dài, môi chu ra.', 'food blue shoe', 'Sách khác ghi là uː.'],
  ]],
  ['Nguyên âm đôi', [
    ['eɪ', 'Trượt từ “ê” sang “i”.', 'day name eight'],
    ['aɪ', 'Trượt từ “a” sang “i”, gần “ai”.', 'my time light'],
    ['ɔɪ', 'Trượt từ “o” sang “i”, gần “oi”.', 'boy coin noise'],
    ['aʊ', 'Trượt từ “a” sang “u”, gần “ao”.', 'now house loud'],
    ['oʊ', 'Trượt từ “ô” sang “u”.', 'go home road', 'Sách Anh-Anh ghi là əʊ.'],
  ]],
  ['Nguyên âm đi với r', [
    ['ɜr', 'Như “ơ” rồi cong lưỡi, đọc rõ vì nằm ở âm tiết nhấn.', 'bird work girl', 'Sách Anh-Anh ghi là ɜː, không đọc r.'],
    ['ər', 'Như “ơ” rất nhẹ rồi cong lưỡi. Hay gặp ở cuối từ.', 'teacher water dinner', 'Sách Anh-Anh ghi là ə.'],
    ['ɪr', 'Đọc ɪ rồi cong lưỡi, gần “ia”.', 'near beer clear', 'Sách Anh-Anh ghi là ɪə. Vài thẻ ghi ir, như here, đọc cũng vậy.'],
    ['er', 'Đọc e rồi cong lưỡi.', 'hair where chair', 'Sách Anh-Anh ghi là eə.'],
    ['ʊr', 'Đọc ʊ rồi cong lưỡi, gần “ua”.', 'tour sure poor', 'Sách Anh-Anh ghi là ʊə.'],
    ['ɑr', 'Đọc ɑ rồi cong lưỡi.', 'car heart park', 'Sách Anh-Anh ghi là ɑː.'],
    ['ɔr', 'Đọc ɔ rồi cong lưỡi.', 'door four sort', 'Sách Anh-Anh ghi là ɔː.'],
  ]],
  ['Phụ âm không rung cổ', [
    ['p', 'Mím môi rồi bật hơi mạnh. Không đọc thành “b”.', 'pen happy stop'],
    ['t', 'Như “th” tiếng Việt, đầu lưỡi sau răng trên, bật hơi.', 'tea two cat'],
    ['k', 'Như “kh” bật nhẹ, gần “c” có hơi.', 'key cat back'],
    ['f', 'Như “ph”: răng trên chạm môi dưới, thổi hơi.', 'fish coffee laugh'],
    ['θ', 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi. Tiếng Việt không có.', 'think three mouth'],
    ['s', 'Như “x”, hơi dài. Nhớ đọc cả khi ở cuối từ.', 'see rice bus'],
    ['ʃ', 'Như “s” cong lưỡi miền Nam, môi chu ra.', 'she shop fish'],
    ['tʃ', 'Như “ch” nhưng môi chu ra và bật hơi.', 'chair watch teacher'],
    ['h', 'Như “h” tiếng Việt.', 'hat house who'],
  ]],
  ['Phụ âm rung cổ', [
    ['b', 'Như “b” tiếng Việt.', 'bad job rubber'],
    ['d', 'Như “đ” tiếng Việt.', 'day did food'],
    ['g', 'Như “g” trong “gà”.', 'go big egg'],
    ['v', 'Răng trên chạm môi dưới và rung cổ. Không đọc thành “d”.', 'very five love'],
    ['ð', 'Lưỡi để như âm θ nhưng rung cổ. Không đọc thành “đ”.', 'this mother breathe'],
    ['z', 'Như “x” nhưng rung cổ.', 'zoo busy nose'],
    ['ʒ', 'Như ʃ nhưng rung cổ.', 'vision usual measure'],
    ['dʒ', 'Như tʃ nhưng rung cổ, gần “gi” bật mạnh.', 'job page magic'],
    ['m', 'Như “m” tiếng Việt.', 'man summer time'],
    ['n', 'Như “n” tiếng Việt.', 'no dinner sun'],
    ['ŋ', 'Như “ng” ở cuối từ “đang”. Không đọc thêm “g”.', 'sing long bank'],
    ['l', 'Như “l”. Ở cuối từ thì cong lưỡi chạm lợi trên, đừng đọc thành “n”.', 'leg feel tall'],
    ['r', 'Cong lưỡi lên, không chạm vào đâu, môi hơi tròn.', 'red sorry right'],
    ['j', 'Như “i” lướt nhanh sang nguyên âm sau. Không phải chữ j.', 'yes you music'],
    ['w', 'Chu môi như đọc “u” rồi mở ra.', 'we water queen'],
  ]],
];
/** Cặp từ dễ nghe nhầm: [âm 1, âm 2, các cặp]. */
export const PAIRS = [
  ['ɪ', 'i', 'ship sheep|fit feet|sit seat|fill feel'],
  ['e', 'æ', 'bed bad|men man|pen pan|send sand'],
  ['ʌ', 'ɑ', 'cut cot|hut hot|duck dock|luck lock'],
  ['ʊ', 'u', 'full fool|pull pool'],
  ['s', 'ʃ', 'see she|sip ship|sort short|same shame'],
  ['θ', 's', 'think sink|thick sick|mouth mouse|path pass'],
  ['ð', 'd', 'they day|then den|breathe breed'],
  ['l', 'r', 'light right|long wrong|lock rock|glass grass'],
  ['p', 'b', 'pea bee|pack back|pie buy|cap cab'],
  ['t', 'd', 'two do|town down|seat seed|write ride'],
  ['tʃ', 'ʃ', 'chair share|watch wash|cheap sheep|catch cash'],
  ['n', 'l', 'night light|net let|no low|snow slow'],
];
const NAMES = new Set(SOUNDS.flatMap(([, list]) => list.map(x => x[0])));
/** Tách phiên âm thành các âm trong bảng. Trả null nếu có ký hiệu bảng không có. */
export function soundsIn(ipa) {
  const out = [], text = ipa.replace(/[ˈˌ\s.'-]/g, '');
  for (let i = 0; i < text.length;) { const x = [text.slice(i, i + 2), text[i]].find(s => NAMES.has(s)); if (!x) return null; out.push(x); i += x.length; }
  return out;
}
/** Từ điển mở có vài trăm từ hiếm ghi kiểu Anh-Anh. Đổi sang cách ghi trên thẻ; ghi hỏng, không đọc được thì trả rỗng. */
export function toCard(ipa, word = '') {
  if (soundsIn(ipa)) return ipa;
  let x = ipa.replace(/\((.)\)/g, '$1').replace(/ɡ/g, 'g').replace(/c/g, 'k').replace(/ɛ/g, 'e').replace(/ɑɪ|ʌɪ/g, 'aɪ').replace(/əʊ/g, 'oʊ').replace(/ɜː?r?/g, 'ɜr').replace(/([ɪeʊ])ər/g, '$1r').replace(/ɒ/g, 'ɑ');
  // Giọng Anh bỏ r sau nguyên âm, giọng Mỹ thì đọc: nhìn chữ viết để trả lại r.
  if (/ar(?![aeiour])/i.test(word)) x = x.replace(/ɑː(?!ˌ?r)/, 'ɑr');
  if (/(or|oar|our)(?![aeiour])/i.test(word)) x = x.replace(/ɔː(?!r)/, 'ɔr');
  if (/r?re?$/i.test(word)) x = x.replace(/ə$/, 'ər');
  x = x.replace(/ː/g, '');
  return soundsIn(x) ? x : '';
}

// Bảng công thức và động từ bất quy tắc, tự soạn. Mỗi mục: [tên, bài ngữ pháp liên quan, các dòng [nhãn, công thức, ví dụ]].
const TENSE = (name, lesson, use, plus, minus, ask, signs, example) => [name, lesson, [['Dùng khi', use], ['Khẳng định', plus], ['Phủ định', minus], ['Câu hỏi', ask], ['Hay đi với', signs], ['Ví dụ', example]]];
export const FORMULAS = [
  ['Các thì', [
    TENSE('Hiện tại đơn', 'a1-hien-tai-don', 'thói quen, sự thật, lịch cố định', 'S + V(s/es)', 'S + don’t / doesn’t + V', 'Do / Does + S + V?', 'always, usually, every day', 'She works in a bank.'),
    TENSE('Hiện tại tiếp diễn', 'a1-dang-lam', 'việc đang xảy ra, việc tạm thời, lịch đã hẹn', 'S + am/is/are + V-ing', 'S + am/is/are + not + V-ing', 'Am / Is / Are + S + V-ing?', 'now, at the moment, look!', 'They are playing outside.'),
    TENSE('Hiện tại hoàn thành', 'a2-hien-tai-hoan-thanh', 'trải nghiệm, việc quá khứ còn nối với hiện tại', 'S + have/has + V3', 'S + haven’t / hasn’t + V3', 'Have / Has + S + V3?', 'just, already, yet, ever, for, since', 'I have been to Laos.'),
    TENSE('Hiện tại hoàn thành tiếp diễn', 'b1-hoan-thanh-hay-qua-khu', 'việc kéo dài tới giờ, nhấn vào quá trình', 'S + have/has been + V-ing', 'S + haven’t / hasn’t been + V-ing', 'Have / Has + S + been + V-ing?', 'for, since, all day, how long', 'It has been raining all day.'),
    TENSE('Quá khứ đơn', 'a2-qua-khu-don', 'việc đã xong, có thời gian rõ', 'S + V-ed / V2', 'S + didn’t + V', 'Did + S + V?', 'yesterday, last week, ago, in 2020', 'We met two years ago.'),
    TENSE('Quá khứ tiếp diễn', 'a2-dang-xay-ra-qua-khu', 'việc đang dở tại một lúc trong quá khứ', 'S + was/were + V-ing', 'S + wasn’t / weren’t + V-ing', 'Was / Were + S + V-ing?', 'while, when, at 8 last night', 'I was sleeping when you called.'),
    TENSE('Quá khứ hoàn thành', 'b1-qua-khu-hoan-thanh', 'việc xảy ra trước một việc quá khứ khác', 'S + had + V3', 'S + hadn’t + V3', 'Had + S + V3?', 'before, after, by the time, already', 'The train had left when I arrived.'),
    TENSE('Quá khứ hoàn thành tiếp diễn', '', 'việc kéo dài tới một lúc trong quá khứ', 'S + had been + V-ing', 'S + hadn’t been + V-ing', 'Had + S + been + V-ing?', 'for, since, before', 'She had been waiting for an hour when he came.'),
    TENSE('Tương lai đơn', 'a2-tuong-lai', 'quyết định ngay, lời hứa, dự đoán', 'S + will + V', 'S + won’t + V', 'Will + S + V?', 'I think, tomorrow, probably', 'I’ll help you.'),
    TENSE('Tương lai gần', 'a2-tuong-lai', 'ý định có sẵn, dấu hiệu trước mắt', 'S + am/is/are going to + V', 'S + am/is/are not going to + V', 'Am / Is / Are + S + going to + V?', 'tonight, next year, look!', 'It’s going to rain.'),
    TENSE('Tương lai tiếp diễn', 'b2-tuong-lai-nang-cao', 'việc đang dở tại một lúc trong tương lai', 'S + will be + V-ing', 'S + won’t be + V-ing', 'Will + S + be + V-ing?', 'this time tomorrow, at 8 tonight', 'This time tomorrow I’ll be flying.'),
    TENSE('Tương lai hoàn thành', 'b2-tuong-lai-nang-cao', 'việc xong trước một lúc trong tương lai', 'S + will have + V3', 'S + won’t have + V3', 'Will + S + have + V3?', 'by 2030, by the time', 'By June I will have finished school.'),
  ]],
  ['Câu điều kiện và ước', [
    ['Điều kiện loại 0', 'b1-dieu-kien', [['Dùng khi', 'luôn đúng'], ['Công thức', 'If + hiện tại đơn, hiện tại đơn'], ['Ví dụ', 'If you heat ice, it melts.']]],
    ['Điều kiện loại 1', 'b1-dieu-kien', [['Dùng khi', 'có thể xảy ra'], ['Công thức', 'If + hiện tại đơn, will + V'], ['Ví dụ', 'If it rains, we’ll stay home.']]],
    ['Điều kiện loại 2', 'b1-dieu-kien', [['Dùng khi', 'trái với hiện tại'], ['Công thức', 'If + quá khứ đơn, would + V'], ['Ví dụ', 'If I were you, I would wait.']]],
    ['Điều kiện loại 3', 'b2-dieu-kien-3', [['Dùng khi', 'trái với quá khứ'], ['Công thức', 'If + had V3, would have V3'], ['Ví dụ', 'If I had known, I would have come.']]],
    ['Điều kiện hỗn hợp', 'b2-dieu-kien-3', [['Dùng khi', 'quá khứ khác đi thì giờ đã khác'], ['Công thức', 'If + had V3, would + V'], ['Ví dụ', 'If I had saved money, I would be rich now.']]],
    ['Wish', 'b2-uoc', [['Hiện tại', 'wish + quá khứ đơn'], ['Quá khứ', 'wish + had V3'], ['Muốn người khác đổi', 'wish + S + would V'], ['Ví dụ', 'I wish I had more time.']]],
  ]],
  ['Bị động và tường thuật', [
    ['Câu bị động', 'b1-bi-dong', [['Công thức chung', 'S + be + V3 (+ by ai)'], ['Hiện tại đơn', 'am/is/are + V3'], ['Quá khứ đơn', 'was/were + V3'], ['Tiếp diễn', 'am/is/are being + V3'], ['Hoàn thành', 'have/has been + V3'], ['Tương lai, khuyết thiếu', 'will / can / must be + V3'], ['Ví dụ', 'The bridge was built in 1902.']]],
    ['Nhờ người khác làm', 'b1-bi-dong', [['Công thức', 'have / get + vật + V3'], ['Ví dụ', 'I had my hair cut.']]],
    ['Người ta nói rằng', 'b2-bi-dong-nang-cao', [['Cách 1', 'It is said that + S + V'], ['Cách 2', 'S + is said + to V / to have V3'], ['Ví dụ', 'He is said to be very rich.']]],
    ['Câu tường thuật', 'b1-tuong-thuat', [['Câu kể', 'S said (that) + lùi thì'], ['Có người nghe', 'S told + người + (that) + lùi thì'], ['Câu hỏi có/không', 'S asked if + S + V'], ['Câu hỏi wh-', 'S asked + wh- + S + V'], ['Yêu cầu', 'S told + người + (not) to V'], ['Lùi thì', 'is → was, do → did, will → would, can → could, have → had'], ['Ví dụ', 'She asked where I lived.']]],
  ]],
  ['So sánh', [
    ['So sánh hơn', 'a2-so-sanh', [['Từ ngắn', 'adj-er + than'], ['Từ dài', 'more + adj + than'], ['Nhấn mạnh', 'much / far + so sánh hơn'], ['Ví dụ', 'This bag is heavier than that one.']]],
    ['So sánh nhất', 'a2-so-sanh', [['Từ ngắn', 'the + adj-est'], ['Từ dài', 'the most + adj'], ['Ví dụ', 'It is the oldest house here.']]],
    ['So sánh bằng', 'a2-so-sanh', [['Bằng', 'as + adj + as'], ['Không bằng', 'not as + adj + as'], ['Ví dụ', 'I’m as tall as my dad.']]],
    ['Càng… càng…', '', [['Công thức', 'The + so sánh hơn + S + V, the + so sánh hơn + S + V'], ['Ví dụ', 'The more you read, the better you write.']]],
    ['Bất quy tắc', 'a2-so-sanh', [['good', 'better, the best'], ['bad', 'worse, the worst'], ['far', 'further, the furthest'], ['many, much', 'more, the most'], ['little', 'less, the least']]],
  ]],
  ['Động từ khuyết thiếu', [
    ['Phải, nên, được phép', 'a2-phai-nen', [['Phải', 'must / have to + V'], ['Cấm', 'mustn’t + V'], ['Không cần', 'don’t have to + V'], ['Nên', 'should / ought to + V'], ['Được phép', 'can / may + V'], ['Ví dụ', 'You don’t have to pay.']]],
    ['Đoán hiện tại', 'b1-doan', [['Chắc hẳn', 'must + V'], ['Có thể', 'may / might / could + V'], ['Không thể nào', 'can’t + V'], ['Ví dụ', 'They must be home.']]],
    ['Đoán và tiếc quá khứ', 'b2-da-le', [['Chắc là đã', 'must have + V3'], ['Có thể đã', 'may / might / could have + V3'], ['Không thể nào đã', 'can’t have + V3'], ['Đáng lẽ nên', 'should have + V3'], ['Ví dụ', 'You should have called me.']]],
    ['Used to', 'b1-qua-khu-hoan-thanh', [['Trước đây hay', 'used to + V'], ['Quen với', 'be used to + V-ing / danh từ'], ['Dần quen', 'get used to + V-ing / danh từ'], ['Ví dụ', 'I used to smoke.']]],
  ]],
  ['Cấu trúc hay dùng', [
    ['Mệnh đề quan hệ', 'b1-quan-he', [['Người', 'who / that'], ['Vật', 'which / that'], ['Sở hữu', 'whose + danh từ'], ['Nơi chốn', 'where + S + V'], ['Rút gọn', 'V-ing (chủ động), V3 (bị động)'], ['Ví dụ', 'The man sitting there is my uncle.']]],
    ['So, such, too, enough', 'b1-lien-ket', [['Quá… đến nỗi', 'so + adj + that'], ['Quá… đến nỗi', 'such + (a) + adj + danh từ + that'], ['Quá… nên không thể', 'too + adj + to V'], ['Đủ… để', 'adj + enough + to V'], ['Ví dụ', 'He is old enough to drive.']]],
    ['Đi với to V', 'a2-to-v-ing', [['Động từ', 'want, need, decide, hope, plan, learn, agree, refuse, promise, afford'], ['Có người', 'ask / tell / want / allow + người + to V'], ['Ví dụ', 'I decided to stay.']]],
    ['Đi với V-ing', 'a2-to-v-ing', [['Động từ', 'enjoy, finish, mind, avoid, keep, practice, suggest, consider, give up'], ['Sau giới từ', 'good at, interested in, look forward to, instead of'], ['Ví dụ', 'She enjoys cooking.']]],
    ['Đổi nghĩa theo to V, V-ing', 'b2-to-v-ing-nghia', [['stop', 'to V: dừng để làm. V-ing: thôi không làm'], ['remember, forget', 'to V: việc phải làm. V-ing: việc đã làm'], ['try', 'to V: cố gắng. V-ing: làm thử']]],
    ['Make, let, help', 'b2-to-v-ing-nghia', [['Bắt làm', 'make + người + V'], ['Cho phép', 'let + người + V'], ['Giúp', 'help + người + (to) V'], ['Ví dụ', 'My parents let me stay up late.']]],
    ['Câu hỏi đuôi', '', [['Câu khẳng định', '…, trợ động từ phủ định + S?'], ['Câu phủ định', '…, trợ động từ + S?'], ['Với I am', '…, aren’t I?'], ['Với Let’s', '…, shall we?'], ['Ví dụ', 'You are tired, aren’t you?']]],
    ['Đảo ngữ', 'c1-dao-ngu', [['Từ phủ định đứng đầu', 'Never / Rarely / Not only + trợ động từ + S + V'], ['Vừa mới… thì', 'No sooner had + S + V3 + than …'], ['Bỏ if', 'Had I known / Were I you / Should you need'], ['Ví dụ', 'Never have I seen such a thing.']]],
    ['Tốn thời gian, tiền bạc', '', [['Người làm chủ ngữ', 'S + spend + thời gian / tiền + V-ing'], ['Với it', 'It takes + người + thời gian + to V'], ['Ví dụ', 'It takes me ten minutes to walk there.']]],
    ['Thích hơn', '', [['Nói chung', 'prefer + V-ing + to + V-ing'], ['Lúc này', 'would rather + V + than + V'], ['Muốn người khác', 'would rather + S + quá khứ đơn'], ['Ví dụ', 'I’d rather stay than go out.']]],
  ]],
];
/** V1, V2, V3, nghĩa. */
export const VERBS = `be was/were been là, ở|become became become trở thành|begin began begun bắt đầu|bite bit bitten cắn|blow blew blown thổi|break broke broken làm vỡ|bring brought brought mang đến|build built built xây|burn burnt/burned burnt/burned đốt|buy bought bought mua|catch caught caught bắt|choose chose chosen chọn|come came come đến|cost cost cost có giá|cut cut cut cắt|deal dealt dealt giải quyết|dig dug dug đào|do did done làm|draw drew drawn vẽ|dream dreamt/dreamed dreamt/dreamed mơ|drink drank drunk uống|drive drove driven lái xe|eat ate eaten ăn|fall fell fallen ngã|feed fed fed cho ăn|feel felt felt cảm thấy|fight fought fought đánh nhau|find found found tìm thấy|fly flew flown bay|forget forgot forgotten quên|forgive forgave forgiven tha thứ|freeze froze frozen đóng băng|get got got/gotten nhận được|give gave given đưa, cho|go went gone đi|grow grew grown lớn lên, trồng|hang hung hung treo|have had had có|hear heard heard nghe|hide hid hidden trốn, giấu|hit hit hit đánh|hold held held cầm, giữ|hurt hurt hurt làm đau|keep kept kept giữ|know knew known biết|lead led led dẫn dắt|learn learnt/learned learnt/learned học|leave left left rời đi|lend lent lent cho mượn|let let let để cho|lie lay lain nằm|lose lost lost mất, thua|make made made làm ra|mean meant meant có nghĩa là|meet met met gặp|pay paid paid trả tiền|put put put đặt|read read read đọc|ride rode ridden cưỡi, đi xe|ring rang rung reo|rise rose risen tăng, mọc|run ran run chạy|say said said nói|see saw seen nhìn thấy|sell sold sold bán|send sent sent gửi|set set set đặt, thiết lập|shake shook shaken lắc|shine shone shone tỏa sáng|shoot shot shot bắn|show showed shown cho xem|shut shut shut đóng|sing sang sung hát|sit sat sat ngồi|sleep slept slept ngủ|speak spoke spoken nói|spend spent spent tiêu, dành|stand stood stood đứng|steal stole stolen ăn trộm|stick stuck stuck dính|swim swam swum bơi|take took taken lấy|teach taught taught dạy|tear tore torn xé|tell told told kể|think thought thought nghĩ|throw threw thrown ném|understand understood understood hiểu|wake woke woken thức dậy|wear wore worn mặc|win won won thắng|write wrote written viết`
  .split('|').map(x => { const [a, b, c, ...vi] = x.split(' '); return [a, b, c, vi.join(' ')]; });

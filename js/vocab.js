import { known as isKnown, slot } from './trung.js';
import MORE from './vocab-more.js';
// Từ theo chủ đề, tự soạn. {dạng cần điền} trong ví dụ. Không đổi id bộ và thứ tự từ, vì tiến độ lưu theo đó.
const T = (id, name, rows) => ({ id, name, words: rows.map(([word, vi, en, exVi], i) => ({ id: `cd-${id}-${i + 1}`, word, vi, en, exVi })) });
export const TOPICS = [
  T('cong-viec', 'Công việc', [
    ['deadline', 'hạn chót', 'The {deadline} is this Friday.', 'Hạn chót là thứ Sáu này.'],
    ['apply for', 'nộp đơn xin', 'I want to {apply for} this job.', 'Tôi muốn nộp đơn xin việc này.'],
    ['resign', 'xin nghỉ việc', 'He decided to {resign} last month.', 'Tháng trước anh ấy quyết định xin nghỉ việc.'],
    ['promote', 'thăng chức', 'They will {promote} her next year.', 'Năm sau họ sẽ thăng chức cho cô ấy.'],
    ['meeting', 'cuộc họp', 'The {meeting} starts at nine.', 'Cuộc họp bắt đầu lúc chín giờ.'],
    ['schedule', 'lịch làm việc, lịch trình', 'My {schedule} is full this week.', 'Lịch của tôi tuần này kín rồi.'],
    ['hire', 'tuyển, thuê (người)', 'We need to {hire} two more people.', 'Chúng tôi cần tuyển thêm hai người.'],
    ['skill', 'kỹ năng', 'Listening is an important {skill}.', 'Lắng nghe là một kỹ năng quan trọng.'],
    ['responsible for', 'chịu trách nhiệm về', 'She is {responsible for} the budget.', 'Cô ấy chịu trách nhiệm về ngân sách.'],
    ['work overtime', 'làm thêm giờ', 'I don’t want to {work overtime} tonight.', 'Tối nay tôi không muốn làm thêm giờ.'],
    ['take notes', 'ghi chép', 'Please {take notes} during the call.', 'Hãy ghi chép trong cuộc gọi.'],
    ['suggest', 'đề xuất, gợi ý', 'Can I {suggest} another idea?', 'Tôi đề xuất ý khác được không?'],
    ['document', 'tài liệu, giấy tờ', 'I sent you the wrong {document}.', 'Tôi gửi nhầm tài liệu cho bạn.'],
    ['day off', 'ngày nghỉ', 'Monday is my {day off}.', 'Thứ Hai là ngày nghỉ của tôi.'],
    ['busy with', 'bận với', 'I’m {busy with} a new project.', 'Tôi đang bận với một dự án mới.'],
  ]),
  T('mua-sam', 'Mua sắm', [
    ['receipt', 'hóa đơn, biên lai', 'Keep the {receipt} in case it breaks.', 'Giữ hóa đơn phòng khi nó hỏng.'],
    ['refund', 'tiền hoàn lại', 'I would like a {refund}, please.', 'Tôi muốn được hoàn tiền.'],
    ['discount', 'giảm giá', 'Students get a ten percent {discount}.', 'Sinh viên được giảm mười phần trăm.'],
    ['try on', 'mặc thử, đi thử', 'Can I {try on} these shoes?', 'Tôi đi thử đôi giày này được không?'],
    ['fit', 'vừa (kích cỡ)', 'These jeans don’t {fit} me anymore.', 'Quần jean này không còn vừa với tôi nữa.'],
    ['bargain', 'món hời', 'This coat was a real {bargain}.', 'Cái áo khoác này đúng là món hời.'],
    ['cash', 'tiền mặt', 'They only accept {cash}.', 'Họ chỉ nhận tiền mặt.'],
    ['exchange', 'đổi hàng', 'Can I {exchange} this for a larger size?', 'Tôi đổi cái này lấy cỡ lớn hơn được không?'],
    ['on sale', 'đang giảm giá', 'All the bags are {on sale} today.', 'Hôm nay túi nào cũng giảm giá.'],
    ['sold out', 'hết hàng', 'The tickets are {sold out}.', 'Vé đã bán hết.'],
    ['budget', 'ngân sách, khoản tiền định chi', 'That phone is over my {budget}.', 'Cái điện thoại đó vượt khoản tiền tôi định chi.'],
    ['brand', 'thương hiệu', 'I don’t care about the {brand}.', 'Tôi không quan tâm thương hiệu.'],
    ['fitting room', 'phòng thử đồ', 'Where is the {fitting room}?', 'Phòng thử đồ ở đâu?'],
    ['look for', 'tìm kiếm', 'I’m here to {look for} a gift.', 'Tôi tới đây để tìm một món quà.'],
    ['waste', 'lãng phí', 'Don’t {waste} money on things you don’t need.', 'Đừng lãng phí tiền vào thứ mình không cần.'],
  ]),
  T('an-uong', 'Ăn uống', [
    ['order', 'gọi món, đặt hàng', 'Are you ready to {order}?', 'Bạn sẵn sàng gọi món chưa?'],
    ['ingredient', 'nguyên liệu', 'Garlic is the main {ingredient}.', 'Tỏi là nguyên liệu chính.'],
    ['spicy', 'cay', 'This soup is too {spicy} for me.', 'Món canh này cay quá với tôi.'],
    ['leftovers', 'đồ ăn thừa', 'We had {leftovers} for lunch.', 'Bữa trưa chúng tôi ăn đồ còn lại.'],
    ['vegetarian', 'người ăn chay', 'My sister is a {vegetarian}.', 'Chị tôi là người ăn chay.'],
    ['boil', 'đun sôi, luộc', '{Boil} the eggs for eight minutes.', 'Luộc trứng tám phút.'],
    ['fry', 'chiên, rán', 'You can {fry} the fish in butter.', 'Bạn có thể rán cá bằng bơ.'],
    ['taste', 'có vị, nếm', 'Does it {taste} good?', 'Nó có ngon không?'],
    ['bill', 'hóa đơn tính tiền', 'Could we have the {bill}, please?', 'Cho chúng tôi tính tiền với.'],
    ['tip', 'tiền boa', 'He left a small {tip} for the waiter.', 'Anh ấy để lại chút tiền boa cho phục vụ.'],
    ['fresh', 'tươi', 'The fruit here is always {fresh}.', 'Trái cây ở đây lúc nào cũng tươi.'],
    ['full', 'no', 'No more for me, thanks. I’m {full}.', 'Tôi không ăn thêm đâu, cảm ơn. Tôi no rồi.'],
    ['allergic to', 'dị ứng với', 'She is {allergic to} peanuts.', 'Cô ấy dị ứng với đậu phộng.'],
    ['eat out', 'đi ăn ngoài', 'We {eat out} once a week.', 'Chúng tôi đi ăn ngoài mỗi tuần một lần.'],
    ['snack', 'đồ ăn vặt', 'I need a {snack} before dinner.', 'Tôi cần chút đồ ăn vặt trước bữa tối.'],
  ]),
  T('suc-khoe', 'Sức khỏe', [
    ['headache', 'đau đầu', 'I have a terrible {headache}.', 'Tôi đau đầu kinh khủng.'],
    ['fever', 'sốt', 'The child has a high {fever}.', 'Đứa bé bị sốt cao.'],
    ['cough', 'ho', 'I {cough} a lot at night.', 'Ban đêm tôi ho nhiều.'],
    ['appointment', 'lịch hẹn', 'I made an {appointment} with the dentist.', 'Tôi đã đặt lịch hẹn với nha sĩ.'],
    ['medicine', 'thuốc', 'Take this {medicine} after meals.', 'Uống thuốc này sau bữa ăn.'],
    ['recover', 'hồi phục', 'It took him a week to {recover}.', 'Anh ấy mất một tuần để hồi phục.'],
    ['hurt', 'đau, làm đau', 'My feet {hurt}.', 'Chân mình đau.'],
    ['healthy', 'khỏe mạnh, tốt cho sức khỏe', 'Fish is a {healthy} choice.', 'Cá là lựa chọn tốt cho sức khỏe.'],
    ['work out', 'tập thể dục', 'I {work out} three times a week.', 'Tôi tập thể dục ba lần một tuần.'],
    ['get enough sleep', 'ngủ đủ giấc', 'Try to {get enough sleep} before the exam.', 'Cố ngủ đủ giấc trước kỳ thi.'],
    ['injury', 'chấn thương', 'He can’t play because of an {injury}.', 'Anh ấy không chơi được vì chấn thương.'],
    ['catch a cold', 'bị cảm', 'Wear a coat or you’ll {catch a cold}.', 'Mặc áo khoác vào kẻo bị cảm.'],
    ['habit', 'thói quen', 'Smoking is a bad {habit}.', 'Hút thuốc là thói quen xấu.'],
    ['lose weight', 'giảm cân', 'She wants to {lose weight} slowly.', 'Cô ấy muốn giảm cân từ từ.'],
    ['pain', 'cơn đau', 'I feel a {pain} in my back.', 'Tôi thấy đau ở lưng.'],
  ]),
  T('cam-xuc', 'Cảm xúc', [
    ['excited', 'hào hứng', 'The kids are {excited} about the trip.', 'Bọn trẻ hào hứng về chuyến đi.'],
    ['nervous', 'hồi hộp, lo', 'I always feel {nervous} before interviews.', 'Tôi luôn hồi hộp trước khi phỏng vấn.'],
    ['disappointed', 'thất vọng', 'He was {disappointed} with the result.', 'Anh ấy thất vọng với kết quả.'],
    ['embarrassed', 'xấu hổ, ngượng', 'I was so {embarrassed} when I forgot her name.', 'Tôi ngượng quá khi quên tên cô ấy.'],
    ['jealous', 'ghen tị', 'Don’t be {jealous} of other people.', 'Đừng ghen tị với người khác.'],
    ['confident', 'tự tin', 'She looks {confident} on stage.', 'Cô ấy trông tự tin trên sân khấu.'],
    ['lonely', 'cô đơn', 'He felt {lonely} in the new city.', 'Anh ấy thấy cô đơn ở thành phố mới.'],
    ['grateful', 'biết ơn', 'I’m {grateful} for your help.', 'Tôi biết ơn bạn đã giúp.'],
    ['upset', 'buồn bực', 'Why are you {upset} with me?', 'Sao bạn lại giận tôi?'],
    ['bored', 'chán', 'I get {bored} when I stay home all day.', 'Ở nhà cả ngày tôi thấy chán.'],
    ['confused', 'bối rối, không hiểu', 'I’m {confused} about this question.', 'Tôi không hiểu câu hỏi này.'],
    ['relieved', 'nhẹ nhõm', 'We were {relieved} to hear the good news.', 'Nghe tin tốt chúng tôi thấy nhẹ nhõm.'],
    ['annoyed', 'bực mình', 'She was {annoyed} by the noise.', 'Cô ấy bực mình vì tiếng ồn.'],
    ['cheer up', 'vui lên, làm cho vui', '{Cheer up}! Tomorrow will be better.', 'Vui lên nào! Ngày mai sẽ tốt hơn.'],
    ['stressed out', 'căng thẳng', 'I’m {stressed out} about money.', 'Tôi căng thẳng chuyện tiền bạc.'],
  ]),
  T('di-lai', 'Đi lại', [
    ['traffic jam', 'kẹt xe', 'We were stuck in a {traffic jam}.', 'Chúng tôi bị kẹt xe.'],
    ['miss the bus', 'lỡ xe buýt', 'Hurry up or we’ll {miss the bus}.', 'Nhanh lên kẻo lỡ xe buýt.'],
    ['delay', 'sự chậm trễ', 'There is a two-hour {delay}.', 'Bị trễ hai tiếng.'],
    ['luggage', 'hành lý', 'My {luggage} is too heavy.', 'Hành lý của tôi nặng quá.'],
    ['passenger', 'hành khách', 'One {passenger} left a phone on the train.', 'Một hành khách bỏ quên điện thoại trên tàu.'],
    ['get off', 'xuống (xe, tàu)', 'You should {get off} at the next stop.', 'Bạn nên xuống ở trạm tới.'],
    ['direction', 'hướng, phương hướng', 'We’re going in the wrong {direction}.', 'Chúng ta đang đi sai hướng.'],
    ['one-way', 'một chiều', 'I need a {one-way} ticket to Hue.', 'Tôi cần vé một chiều đi Huế.'],
    ['get lost', 'bị lạc', 'It’s easy to {get lost} here.', 'Ở đây dễ bị lạc lắm.'],
    ['on foot', 'đi bộ', 'It takes ten minutes {on foot}.', 'Đi bộ mất mười phút.'],
    ['crowded', 'đông đúc', 'The train is {crowded} in the morning.', 'Buổi sáng tàu rất đông.'],
    ['gas station', 'trạm xăng', 'Is there a {gas station} near here?', 'Gần đây có trạm xăng không?'],
    ['fare', 'tiền vé, tiền xe', 'The bus {fare} is very cheap.', 'Tiền xe buýt rất rẻ.'],
    ['give me a ride', 'cho tôi đi nhờ xe', 'Could you {give me a ride} home?', 'Bạn cho tôi đi nhờ xe về nhà được không?'],
    ['shortcut', 'đường tắt', 'I know a {shortcut} to the station.', 'Tôi biết một đường tắt ra ga.'],
  ]),
  ...MORE.map(([id, name, rows]) => T(id, name, rows.trim().split('\n').map(r => { const [head, en, exVi] = r.split(' | '), [word, vi] = head.split(' = '); return [word, vi, en, exVi]; }))),
];
export const TOPIC_WORDS = Object.fromEntries(TOPICS.flatMap(t => t.words.map(w => [w.id, w])));
/** Trong một nhóm từ: bao nhiêu từ đã học, bao nhiêu từ bấm “Biết rồi”. */
export function tally(cards, ids) {
  const mine = ids.map(id => cards[slot(cards, id)]).filter(Boolean), sure = mine.filter(c => c.due === '9999-12-31').length;
  return { learned: mine.length - sure, sure, left: ids.length - mine.length };
}
/** Ghi tiến độ của chủ đề, tách từ đã học với từ đã biết sẵn. */
export function topicProgress(cards, ids) {
  const { learned, sure, left } = tally(cards, ids);
  if (learned && sure) return `Đã học ${learned}, đã biết ${sure}${left ? `, còn ${left} từ` : ' từ'}`;
  return learned || sure ? `Đã ${sure ? 'biết' : 'học'} ${learned || sure}/${ids.length} từ` : `${ids.length} từ`;
}
/**
 * Chủ đề nên học tiếp: đang học dở và mới học gần nhất, rồi tới chủ đề đầu tiên chưa học. Học hết thì trả null.
 * Thẻ mới luôn được thêm vào cuối nên thẻ cuối cùng là từ vừa học.
 */
export function nextTopic(cards) {
  const known = t => t.words.filter(w => isKnown(cards, w.id)).length, open = TOPICS.filter(t => known(t) < t.words.length);
  const last = Object.keys(cards).reverse().find(id => open.some(t => t.words.some(w => w.id === id)));
  const topic = last ? open.find(t => t.words.some(w => w.id === last)) : open[0];
  return topic ? { topic, known: known(topic), left: topic.words.length - known(topic), first: !Object.keys(cards).some(id => Object.hasOwn(TOPIC_WORDS, id)) } : null;
}

// Thêm bài: chép một khối { id, title, ... } vào chặng. Chỗ người học thay được viết trong {ngoặc nhọn}.
// id không được đổi sau khi đã dùng, vì tiến độ lưu theo id.
const P = (en, vi, note) => ({ en, vi, note });
const Q = (en, vi, sample) => ({ en, vi, sample });

export const LANDS = [
  { id: 'lang', name: 'Làng Khởi Hành', lessons: [
    { id: 'gioi-thieu', title: 'Giới thiệu bản thân', scene: 'Bạn gặp một người mới.', phrases: [
      P("Hi, I'm {Linh}. Nice to meet you.", 'Chào bạn, mình là {Linh}. Rất vui được gặp bạn.', 'Dùng khi gặp lần đầu. Từ lần sau nói “Nice to see you”.'),
      P("I'm from {Hue}, but I live in {Da Nang} now.", 'Mình quê ở {Huế}, nhưng giờ sống ở {Đà Nẵng}.', 'Nói quê quán và nơi ở trong một câu.'),
      P("I've been living here for {three years}.", 'Mình sống ở đây được {ba năm} rồi.', 'Việc bắt đầu trước đây và vẫn đang tiếp diễn.'),
      P("I'm looking for {a job in customer service}.", 'Mình đang tìm {một công việc chăm sóc khách hàng}.', 'Thay bằng việc, phòng trọ hay thứ bạn đang tìm.'),
      P("You can call me {Lin} if that's easier.", 'Bạn cứ gọi mình là {Lin} nếu thấy dễ hơn.', 'Hữu ích khi người nước ngoài khó đọc tên bạn.'),
    ], questions: [
      Q('Where are you from?', 'Bạn đến từ đâu?', "I'm from Hue, but I live in Da Nang now. I've been living here for three years."),
      Q('So, what do you do?', 'Bạn làm nghề gì?', "I'm looking for a job in customer service right now. How about you?"),
    ] },
    { id: 'viec-hoc', title: 'Kể việc học', scene: 'Có người hỏi bạn học gì và đang học gì.', phrases: [
      P('I studied {business} at {university}.', 'Mình học {kinh doanh} ở {đại học}.', 'Không học đại học thì thay bằng nơi bạn đã học, ví dụ “at a training center”.'),
      P('My favorite subject was {marketing}.', 'Môn mình thích nhất là {marketing}.', 'Người ta hay hỏi tiếp vì sao. Hãy chuẩn bị một lý do.'),
      P('The most useful thing I learned was how to {work in a team}.', 'Điều hữu ích nhất mình học được là cách {làm việc nhóm}.', 'Sau “how to” là động từ nguyên mẫu.'),
      P("I'm teaching myself {English} at the moment.", 'Hiện mình đang tự học {tiếng Anh}.', 'Cho thấy bạn chủ động, rất tốt khi xin việc.'),
      P('I still need to get better at {public speaking}.', 'Mình vẫn cần giỏi hơn về {nói trước đám đông}.', 'Sau “at” là danh từ hoặc động từ thêm -ing.'),
    ], questions: [
      Q('What did you study?', 'Bạn đã học ngành gì?', 'I studied business at university. My favorite subject was marketing.'),
      Q('Are you learning anything these days?', 'Dạo này bạn có học gì không?', "Yes, I'm teaching myself English at the moment. I still need to get better at public speaking."),
    ] },
    { id: 'diem-manh', title: 'Nói về điểm mạnh', scene: 'Bạn kể mình làm tốt việc gì mà không khoe quá.', phrases: [
      P("I'm good at {explaining things}.", 'Mình giỏi {giải thích mọi thứ}.', 'Sau “good at” là danh từ hoặc động từ thêm -ing.'),
      P("People often say I'm {patient}.", 'Mọi người hay nói mình {kiên nhẫn}.', 'Mượn lời người khác nghe tự nhiên hơn tự khen.'),
      P('For example, I once {helped a friend pass an exam}.', 'Ví dụ, có lần mình {giúp một người bạn thi đậu}.', 'Luôn kèm ví dụ. Động từ chia quá khứ.'),
      P('I work well {under pressure}.', 'Mình làm việc tốt {khi có áp lực}.', 'Có thể thay bằng “in a team” hoặc “on my own”.'),
      P("I'm still working on {my time management}.", 'Mình vẫn đang cải thiện {cách quản lý thời gian}.', 'Cách nói điểm yếu mà vẫn tích cực.'),
    ], questions: [
      Q('What are you good at?', 'Bạn giỏi việc gì?', "I'm good at explaining things. For example, I once helped a friend pass an exam."),
      Q('What would your friends say about you?', 'Bạn bè sẽ nói gì về bạn?', "People often say I'm patient. But I'm still working on my time management."),
    ] },
    { id: 'so-thich', title: 'Chuyện sở thích', scene: 'Bạn trò chuyện lúc nghỉ giải lao.', phrases: [
      P('In my free time, I like {cooking}.', 'Lúc rảnh, mình thích {nấu ăn}.', 'Câu mở chuyện dễ dùng nhất.'),
      P('I got into it because of {my sister}.', 'Mình bắt đầu thích nó là nhờ {chị mình}.', '“Get into” là bắt đầu thấy mê một thứ gì đó.'),
      P('I usually do it {twice a week}.', 'Mình thường làm việc đó {hai lần một tuần}.', 'Có thể thay bằng “every evening” hoặc “on weekends”.'),
      P('It helps me {relax after a long day}.', 'Nó giúp mình {thư giãn sau một ngày dài}.', 'Sau “helps me” là động từ nguyên mẫu.'),
      P('How about you? Do you like {cooking}?', 'Còn bạn thì sao? Bạn có thích {nấu ăn} không?', 'Hỏi lại để câu chuyện không dừng ở bạn.'),
    ], questions: [
      Q('What do you do for fun?', 'Bạn làm gì để giải trí?', 'In my free time, I like cooking. It helps me relax after a long day. How about you?'),
      Q('Oh nice! How did you get into that?', 'Hay quá! Sao bạn lại thích việc đó?', 'I got into it because of my sister. I usually do it twice a week.'),
    ] },
    { id: 'noi-lai', title: 'Khi nghe không kịp', scene: 'Người ta nói quá nhanh. Đừng gật đầu cho qua.', phrases: [
      P('Sorry, could you {say that again}?', 'Xin lỗi, bạn {nói lại} được không?', 'Lịch sự hơn nhiều so với “What?”.'),
      P('Could you speak {a little more slowly}, please?', 'Bạn nói {chậm hơn một chút} được không?', 'Có thể thay bằng “a little louder” khi nghe nhỏ.'),
      P('What does {deadline} mean?', '{Deadline} nghĩa là gì?', 'Hỏi thẳng nghĩa của một từ. Không nói “What means…”.'),
      P('Do you mean {we start on Monday}?', 'Ý bạn là {chúng ta bắt đầu vào thứ Hai} phải không?', 'Đoán ý rồi hỏi lại, tốt hơn im lặng.'),
      P('Let me check that I understood. {The meeting is at nine.}', 'Để mình kiểm tra xem hiểu đúng chưa. {Cuộc họp lúc chín giờ.}', 'Nhắc lại thông tin quan trọng trước khi làm.'),
    ], questions: [
      Q('We need to wrap this up today, so could you loop in Mai and get back to me?', 'Hôm nay cần xong việc này, bạn báo cho Mai cùng tham gia rồi trả lời mình nhé?', 'Sorry, could you say that again? What does loop in mean?'),
      Q("Let's touch base first thing tomorrow, okay?", 'Sáng mai mình trao đổi nhanh nhé?', 'Do you mean we talk tomorrow morning? Let me check that I understood. We meet at eight.'),
    ] },
  ] },
  { id: 'rung', name: 'Rừng Phỏng Vấn', lessons: [
    { id: 'tell-me', title: 'Tell me about yourself', scene: 'Câu đầu tiên của hầu hết các buổi phỏng vấn.', phrases: [
      P("Thanks for having me today. I'm {Linh}.", 'Cảm ơn anh chị đã mời em hôm nay. Em là {Linh}.', 'Mở đầu ngắn, lịch sự.'),
      P('I have a background in {customer service}.', 'Em có nền tảng về {chăm sóc khách hàng}.', 'Nói được cả về ngành học lẫn kinh nghiệm.'),
      P('Most recently, I {worked at a small coffee shop}.', 'Gần đây nhất, em {làm ở một quán cà phê nhỏ}.', 'Chưa đi làm thì kể dự án, việc nhà hoặc khóa tự học.'),
      P('What I enjoy most is {solving problems for people}.', 'Điều em thích nhất là {giải quyết vấn đề cho mọi người}.', 'Chọn điều có liên quan đến công việc đang xin.'),
      P("Now I'm looking for a place where I can {learn and grow}.", 'Giờ em đang tìm một nơi có thể {học hỏi và phát triển}.', 'Câu kết, nối từ bạn sang công việc.'),
    ], questions: [
      Q('Tell me a little about yourself.', 'Hãy kể một chút về bạn.', "Thanks for having me today. I'm Linh. I have a background in customer service. Now I'm looking for a place where I can learn and grow."),
      Q('What did you enjoy most about your last job or project?', 'Bạn thích nhất điều gì ở công việc hoặc dự án gần đây?', 'Most recently, I worked at a small coffee shop. What I enjoy most is solving problems for people.'),
    ] },
    { id: 'vi-sao', title: 'Vì sao bạn chọn chỗ này', scene: 'Họ muốn biết bạn có tìm hiểu trước không.', phrases: [
      P("I'm interested in this job because {I enjoy working with people}.", 'Em quan tâm công việc này vì {em thích làm việc với mọi người}.', 'Sau “because” là một câu đầy đủ.'),
      P('I read that your company {is opening two new stores}.', 'Em đọc được là công ty mình {sắp mở hai cửa hàng mới}.', 'Tìm một thông tin thật về công ty trước khi đi.'),
      P('I think my {communication skills} would be useful here.', 'Em nghĩ {kỹ năng giao tiếp} của em sẽ có ích ở đây.', '“Would” làm câu nhẹ nhàng, không tự mãn.'),
      P("I don't have much experience in {sales}, but I learn quickly.", 'Em chưa có nhiều kinh nghiệm về {bán hàng}, nhưng em học nhanh.', 'Nói thật phần thiếu. Chuẩn bị ví dụ cho “học nhanh”.'),
      P("In the next few years, I'd like to {lead a small team}.", 'Trong vài năm tới, em muốn {dẫn dắt một nhóm nhỏ}.', '“I’d like to” lịch sự hơn “I want to”.'),
    ], questions: [
      Q('Why do you want to work here?', 'Vì sao bạn muốn làm ở đây?', "I'm interested in this job because I enjoy working with people. I read that your company is opening two new stores."),
      Q('Where do you see yourself in three years?', 'Bạn thấy mình ở đâu sau ba năm?', "In the next few years, I'd like to lead a small team. I don't have much experience in that, but I learn quickly."),
    ] },
    { id: 'khoang-trong', title: 'Khoảng trống trong CV', scene: 'Trả lời bình tĩnh, ngắn và thật.', phrases: [
      P('I took some time off to {take care of my family}.', 'Em nghỉ một thời gian để {chăm sóc gia đình}.', 'Chỉ nói lý do thật, và chỉ đến mức bạn thấy thoải mái.'),
      P('During that time, I {took a free online course}.', 'Trong thời gian đó, em {học một khóa miễn phí trên mạng}.', 'Tự học tiếng Anh bằng app này cũng tính.'),
      P('It gave me time to think about {what I really want to do}.', 'Nó cho em thời gian nghĩ về {điều em thật sự muốn làm}.', 'Biến khoảng nghỉ thành một bước chuẩn bị.'),
      P("Now I'm ready to {start working full-time}.", 'Giờ em sẵn sàng {đi làm toàn thời gian}.', 'Kéo câu chuyện về hiện tại, đừng dừng ở quá khứ.'),
      P('I can start {next Monday}.', 'Em có thể bắt đầu {từ thứ Hai tới}.', 'Cần thêm thời gian thì nói “in two weeks”.'),
    ], questions: [
      Q('I see a gap in your CV. What were you doing during that time?', 'Tôi thấy CV có một khoảng trống. Lúc đó bạn làm gì?', "I took some time off to take care of my family. During that time, I took a free online course. Now I'm ready to start working full-time."),
      Q('When would you be able to start?', 'Khi nào bạn bắt đầu làm được?', "I can start next Monday. I'm ready to start working full-time."),
    ] },
    { id: 'van-de', title: 'Kể một lần xử lý vấn đề', scene: 'Kể theo thứ tự: chuyện gì, bạn làm gì, kết quả ra sao.', phrases: [
      P('There was a time when {a customer got the wrong order}.', 'Có lần {một khách hàng nhận nhầm đơn}.', 'Mở đầu câu chuyện. Động từ chia quá khứ.'),
      P('The problem was that {we had nothing left in stock}.', 'Vấn đề là {bên em đã hết hàng}.', 'Nói vấn đề trong một câu, đừng đổ lỗi.'),
      P('So I {said sorry}, and then I {offered another option}.', 'Nên em {xin lỗi}, rồi em {đưa ra lựa chọn khác}.', 'Nói “I”, không nói “we”, để họ biết phần bạn làm.'),
      P('In the end, {the customer was happy}.', 'Cuối cùng, {khách hàng hài lòng}.', 'Luôn có kết quả. Có con số càng tốt.'),
      P('What I learned was that {listening comes first}.', 'Điều em học được là {phải lắng nghe trước}.', 'Câu kết khiến câu chuyện đáng nhớ.'),
    ], questions: [
      Q('Can you tell me about a time you solved a problem?', 'Bạn kể về một lần giải quyết vấn đề được không?', 'There was a time when a customer got the wrong order. So I said sorry, and then I offered another option. In the end, the customer was happy.'),
      Q('What did you learn from that?', 'Bạn học được gì từ việc đó?', 'What I learned was that listening comes first.'),
    ] },
    { id: 'hoi-lai', title: 'Hỏi lại nhà tuyển dụng', scene: 'Đừng trả lời “No, thank you”. Hãy hỏi một câu.', phrases: [
      P('Could you tell me more about {the team}?', 'Anh chị kể thêm về {đội nhóm} được không ạ?', 'Câu an toàn nhất nếu bạn chỉ nhớ được một câu.'),
      P('What does a typical day look like {in this role}?', 'Một ngày bình thường {ở vị trí này} ra sao ạ?', 'Giúp bạn biết công việc thật sự là gì.'),
      P('What would you expect from me in {the first three months}?', 'Anh chị mong đợi gì ở em trong {ba tháng đầu}?', 'Cho thấy bạn nghĩ đến việc làm tốt.'),
      P('What are the next steps {after this interview}?', 'Các bước tiếp theo {sau buổi phỏng vấn này} là gì ạ?', 'Để biết khi nào có kết quả.'),
      P('Thank you for your time. I look forward to {hearing from you}.', 'Cảm ơn anh chị đã dành thời gian. Em mong {nhận được tin từ anh chị}.', 'Sau “look forward to” là danh từ hoặc động từ thêm -ing.'),
    ], questions: [
      Q('Do you have any questions for us?', 'Bạn có câu hỏi nào cho chúng tôi không?', 'Yes, I do. Could you tell me more about the team? What does a typical day look like in this role?'),
      Q("Is there anything else you'd like to say before we finish?", 'Bạn muốn nói thêm gì trước khi kết thúc không?', 'What are the next steps after this interview? Thank you for your time. I look forward to hearing from you.'),
    ] },
  ] },
];
export const LESSONS = LANDS.flatMap(l => l.lessons);
export const PHRASES = Object.fromEntries(LESSONS.flatMap(l => l.phrases.map((p, i) => [`${l.id}-${i + 1}`, { ...p, id: `${l.id}-${i + 1}` }])));

export const CHECK = [
  'I usually get up at seven.',
  'She works in a small office near my house.',
  "I've never had a job interview in English.",
  "If it rains tomorrow, we'll have the meeting online.",
  'I was about to leave when my manager called me back.',
  'The report should have been finished before the client arrived this morning.',
];

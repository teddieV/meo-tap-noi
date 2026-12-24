// Từ nền tảng: những từ căn bản nhất, học trước mọi bộ của bậc A1. Mỗi khối là một bộ.
// từ|phiên âm|nghĩa~ghi chú hiện sau khi trả lời|câu có {từ}|dịch|c. Chữ c ở cuối: chỉ luyện bằng câu có chỗ trống. Cột phiên âm do scripts/sua-phien-am.py điền.
const LIST = `
hello|həˈloʊ|xin chào|{Hello}, my name is Mai.|Xin chào, mình tên là Mai.|
hi|haɪ|chào (thân mật)|{Hi}, how are you?|Chào, bạn khỏe không?|
bye|baɪ|tạm biệt (thân mật)|{Bye}! See you tomorrow.|Tạm biệt! Mai gặp nhé.|
OK|ˌoʊˈkeɪ|được, ổn|Is it {OK} to sit here?|Mình ngồi đây được không?|
yeah|jæ|ừ, đúng vậy (thân mật)|{Yeah}, I think so too.|Ừ, mình cũng nghĩ vậy.|
I|aɪ|tôi, mình|{I} live in a small town.|Mình sống ở một thị trấn nhỏ.|
it|ɪt|nó|This bag is cheap, but {it} is good.|Cái túi này rẻ, nhưng nó tốt.|c
that|ðæt;ðət~nói nhanh|đó, kia; rằng|This is my bag, and {that} is yours.|Đây là túi của mình, còn kia là túi của bạn.|c
one|wʌn|một; một cái|I only need {one} ticket.|Mình chỉ cần một vé.|
all|ɔl|tất cả|{All} the shops are closed.|Tất cả cửa hàng đều đóng cửa.|
lot|lɑt|nhiều~a lot of: nhiều|A {lot} of people like cats.|Nhiều người thích mèo.|c

be|bi|là, thì, ở|Please {be} careful.|Hãy cẩn thận nhé.|c
am|æm;əm~nói nhanh|là, thì, ở (dùng với “tôi”)|I {am} 25 years old.|Mình 25 tuổi.|c
is|ɪz|là, thì, ở (dùng với anh ấy, cô ấy, một vật)|She {is} my sister.|Cô ấy là em gái mình.|c
are|ɑr;ər~nói nhanh|là, thì, ở (dùng với bạn, chúng ta, họ)|They {are} my friends.|Họ là bạn mình.|c
was|wʌz;wəz~nói nhanh|đã là, đã ở (một người, một vật)|My grandfather {was} a farmer.|Ông mình từng là nông dân.|c
were|wɜr;wər~nói nhanh|đã là, đã ở (bạn, chúng ta, họ)|You {were} right yesterday.|Hôm qua bạn nói đúng.|c
been|bɪn|đã, đã từng~Đi sau have hoặc has|How have you {been}?|Dạo này bạn thế nào?|c
have|hæv;həv~nói nhanh|có; đã (đi với động từ khác)|Do you {have} a pen?|Bạn có bút không?|c
has|hæz;həz~nói nhanh|có (anh ấy, cô ấy, một vật)|She {has} two children.|Cô ấy có hai đứa con.|c
had|hæd;həd~nói nhanh|đã có|I {had} a big house then.|Hồi đó mình có một căn nhà lớn.|c
do|du;də~nói nhanh|làm; dùng để hỏi và phủ định|Where {do} you live?|Bạn sống ở đâu?|c
does|dʌz;dəz~nói nhanh|dùng để hỏi và phủ định (anh ấy, cô ấy, một vật)|{Does} he like coffee?|Anh ấy có thích cà phê không?|c
did|dɪd|dùng để hỏi và phủ định chuyện đã qua|{Did} you sleep well last night?|Tối qua bạn ngủ có ngon không?|c

go|goʊ|đi|I {go} to work by bus.|Mình đi làm bằng xe buýt.|
want|wɑnt|muốn|I {want} a cup of tea.|Mình muốn một tách trà.|
like|laɪk|thích; giống như|I {like} your new shoes.|Mình thích đôi giày mới của bạn.|
make|meɪk|làm ra, nấu; khiến|I {make} breakfast at six.|Mình làm bữa sáng lúc sáu giờ.|
take|teɪk|lấy, cầm; đi (xe); tốn (thời gian)|{Take} an umbrella with you.|Cầm theo ô đi.|
say|seɪ|nói|What did you {say}?|Bạn vừa nói gì?|
feel|fil|cảm thấy|I {feel} better today.|Hôm nay mình thấy khá hơn.|
try|traɪ|cố gắng; thử|{Try} this soup.|Thử món súp này đi.|
start|stɑrt|bắt đầu|The film will {start} at eight.|Phim sẽ bắt đầu lúc tám giờ.|
stop|stɑp|dừng lại|The bus will {stop} here.|Xe buýt sẽ dừng ở đây.|
finish|ˈfɪnɪʃ|hoàn thành, kết thúc|I {finish} work at five.|Mình làm xong việc lúc năm giờ.|

run|rʌn|chạy|I {run} in the park every morning.|Sáng nào mình cũng chạy bộ trong công viên.|
move|muv|di chuyển, dời chỗ|Please {move} your car.|Làm ơn dời xe của bạn đi.|
stand|stænd|đứng|You can {stand} next to me.|Bạn đứng cạnh mình cũng được.|
hold|hoʊld|cầm, giữ|Can you {hold} my bag?|Bạn cầm giúp mình cái túi được không?|
pick|pɪk|chọn; hái|{Pick} a color you like.|Chọn một màu bạn thích đi.|
check|tʃek|kiểm tra|Please {check} your email.|Bạn kiểm tra email nhé.|
catch|kætʃ|bắt lấy; bắt kịp|I have to {catch} the last bus.|Mình phải bắt kịp chuyến xe cuối.|
throw|θroʊ|ném|{Throw} the ball to me.|Ném bóng cho mình đi.|
kick|kɪk|đá|He can {kick} the ball very far.|Anh ấy đá bóng rất xa.|
drive|draɪv|lái xe|I can't {drive} a car.|Mình không biết lái ô tô.|
climb|klaɪm|leo, trèo|Cats can {climb} trees.|Mèo biết trèo cây.|

dance|dæns|nhảy múa|They {dance} very well.|Họ nhảy rất đẹp.|
swim|swɪm|bơi|I can {swim} but I am slow.|Mình biết bơi nhưng bơi chậm.|
wash|wɑʃ|rửa, giặt|{Wash} your hands before dinner.|Rửa tay trước bữa tối nhé.|
wake|weɪk|thức dậy~wake up: thức dậy|I {wake} up at six.|Mình thức dậy lúc sáu giờ.|
cry|kraɪ|khóc|Don't {cry}. It's OK.|Đừng khóc. Ổn mà.|
blow|bloʊ|thổi|{Blow} on your soup. It's hot.|Thổi súp đi. Nóng đấy.|
shake|ʃeɪk|lắc, rung|{Shake} the bottle before you open it.|Lắc chai trước khi mở nhé.|
feed|fid|cho ăn|I {feed} my cat twice a day.|Mình cho mèo ăn hai lần một ngày.|
dig|dɪg|đào|Dogs like to {dig} holes.|Chó thích đào hố.|
fix|fɪks|sửa; cố định|Can you {fix} my bike?|Bạn sửa xe đạp giúp mình được không?|
shut|ʃʌt|đóng lại|{Shut} the window, please.|Đóng cửa sổ giúp mình.|

lead|lid~dẫn dắt|dẫn dắt, dẫn đến|This road will {lead} you to the beach.|Đường này sẽ dẫn bạn ra biển.|
in|ɪn|trong, ở trong; vào (tháng, năm)|I live {in} Vietnam.|Mình sống ở Việt Nam.|c
on|ɑn|trên; vào (thứ, ngày)|Your book is {on} the table.|Sách của bạn ở trên bàn.|c
for|fɔr;fər~nói nhanh|cho; trong (bao lâu)|This gift is {for} you.|Món quà này là cho bạn.|c
about|əˈbaʊt|về (chủ đề); khoảng|This book is {about} cats.|Cuốn sách này nói về mèo.|c
after|ˈæftər|sau, sau khi|See you {after} lunch.|Gặp bạn sau bữa trưa nhé.|
since|sɪns|từ khi, từ lúc; vì|I have lived here {since} 2020.|Mình sống ở đây từ năm 2020.|
though|ðoʊ|mặc dù|{Though} it was late, we kept working.|Dù đã muộn, bọn mình vẫn làm tiếp.|
down|daʊn|xuống|Please sit {down}.|Mời bạn ngồi xuống.|
off|ɔf|tắt; rời ra|Please turn {off} your phone.|Làm ơn tắt điện thoại.|c

back|bæk|trở lại; lưng; phía sau|I will be {back} soon.|Mình sẽ quay lại sớm.|
upstairs|ˌʌpˈsterz|trên lầu, lên lầu|My room is {upstairs}.|Phòng mình ở trên lầu.|
downstairs|ˌdaʊnˈsterz|dưới lầu, xuống lầu|Mom is {downstairs}.|Mẹ đang ở dưới lầu.|
very|ˈveri|rất|This cake is {very} good.|Bánh này rất ngon.|
far|fɑr|xa|Is the station {far} from here?|Nhà ga có xa đây không?|
later|ˈleɪtər|sau đó, lát nữa|I will call you {later}.|Lát nữa mình gọi bạn.|
next|nekst|tiếp theo; kế bên~next to: kế bên|The {next} train is at nine.|Chuyến tàu tiếp theo lúc chín giờ.|
a|ə;eɪ~nhấn mạnh|một (người, vật nói lần đầu)|She is {a} doctor.|Cô ấy là bác sĩ.|c
an|ən;æn~nhấn mạnh|một (đứng trước âm nguyên âm)|He is {an} English teacher.|Anh ấy là giáo viên tiếng Anh.|c
the|ðə;ði~trước nguyên âm|người, vật mà cả hai đã biết|{The} sun is very bright today.|Hôm nay mặt trời rất chói.|c
`;
// Từ nền tảng 2: nghĩa căn bản của các từ mà nguồn xếp ở bậc cao hơn. Dòng đủ sáu cột là thẻ mới.
// Dòng =khóa thẻ|câu|dịch|c là thẻ có sẵn ở chỗ khác, dùng chung khóa nên học một lần là tính cả hai nơi.
const LIST_2 = `
=bac-help|Can you {help} me?|Bạn giúp mình được không?|
leave|liv|rời đi; để lại|I {leave} home at seven.|Mình rời nhà lúc bảy giờ.|
live|lɪv~sống|sống, ở|I {live} near the sea.|Mình sống gần biển.|
=bac-talk|We {talk} on the phone every day.|Ngày nào bọn mình cũng nói chuyện điện thoại.|
=bac-sleep|I {sleep} eight hours a night.|Mỗi đêm mình ngủ tám tiếng.|
use|juz~dùng|dùng, sử dụng|Can I {use} your pen?|Mình dùng bút của bạn được không?|
show|ʃoʊ|cho xem, chỉ cho|Can you {show} me the photo?|Bạn cho mình xem tấm ảnh được không?|
=bac-study|I {study} English at night.|Mình học tiếng Anh buổi tối.|
=bac-wait|{Wait} for me!|Chờ mình với!|
=bac-stay|Please {stay} for dinner.|Ở lại ăn tối nhé.|
mean|min|có nghĩa là; muốn nói|What does this word {mean}?|Từ này có nghĩa là gì?|
=bac-home|I want to go {home}.|Mình muốn về nhà.|

break|breɪk|làm vỡ, làm gãy; bị vỡ|Be careful! Don't {break} the glass.|Cẩn thận! Đừng làm vỡ cái ly.|
=bac-cut|{Cut} the cake with this knife.|Cắt bánh bằng con dao này nhé.|
draw|drɔ|vẽ|My son likes to {draw} cats.|Con trai mình thích vẽ mèo.|
drop|drɑp|làm rơi; rơi|Don't {drop} your phone.|Đừng làm rơi điện thoại nhé.|
=bac-jump|My cat can {jump} very high.|Mèo của mình nhảy rất cao.|
=bac-laugh|That story made me {laugh}.|Câu chuyện đó làm mình cười.|
=bac-push|{Push} the door to open it.|Đẩy cửa để mở.|
=bac-win|Our team can {win} this game.|Đội mình có thể thắng trận này.|
=tu-dem-mat-dien-6
=bac-guess|Can you {guess} my age?|Bạn đoán tuổi mình được không?|
=bac-travel|I want to {travel} to Japan.|Mình muốn đi du lịch Nhật Bản.|

=bac-exercise|I {exercise} every morning.|Sáng nào mình cũng tập thể dục.|
=bac-focus|I can't {focus} when it is noisy.|Ồn quá thì mình không tập trung được.|
set|set|đặt, để; cài|{Set} the alarm for six.|Cài báo thức lúc sáu giờ nhé.|
ring|rɪŋ|reo; gọi điện|I heard the phone {ring}.|Mình nghe điện thoại reo.|
=cd-suc-khoe-7
=bac-welcome|{Welcome} to my home!|Chào mừng bạn đến nhà mình!|
present|ˈprezənt~món quà, hiện tại|món quà|I bought a {present} for my mom.|Mình mua một món quà cho mẹ.|
=bac-email|I got an {email} from my boss.|Mình nhận được một email từ sếp.|
=bac-mobile|Call me on my {mobile} phone.|Gọi vào điện thoại di động của mình nhé.|
flat|flæt|căn hộ (Anh-Anh)~Ở Mỹ nói apartment|She lives in a small {flat}.|Cô ấy sống trong một căn hộ nhỏ.|
kind|kaɪnd|loại, kiểu|What {kind} of music do you like?|Bạn thích loại nhạc nào?|

so|soʊ|vì vậy, nên|I was tired, {so} I went to bed early.|Mình mệt nên đi ngủ sớm.|c
as|æz;əz~nói nhanh|như, với vai trò là|I work {as} a nurse.|Mình làm y tá.|c
=bac-more|Can I have some {more} rice?|Cho mình thêm cơm được không?|c
=bac-most|{Most} people like music.|Hầu hết mọi người thích âm nhạc.|c
=bac-half|I ate {half} of the cake.|Mình ăn hết một nửa cái bánh.|
=bac-until|I will wait {until} five o'clock.|Mình sẽ chờ cho đến năm giờ.|
=bac-early|I get up {early}.|Mình dậy sớm.|
=bac-alone|He lives {alone}.|Anh ấy sống một mình.|
=bac-future|What do you want to do in the {future}?|Tương lai bạn muốn làm gì?|
top|tɑp|đỉnh, phần trên cùng|Write your name at the {top} of the page.|Viết tên bạn ở đầu trang.|
=bac-step|Take one {step} back.|Lùi lại một bước.|

=bac-above|The clock is {above} the door.|Đồng hồ ở phía trên cửa.|
=bac-around|There are many trees {around} my house.|Có nhiều cây xung quanh nhà mình.|
=bac-inside|It's raining. Let's wait {inside} the shop.|Trời mưa rồi. Mình chờ bên trong cửa hàng nhé.|
=bac-outside|The kids are playing {outside}.|Bọn trẻ đang chơi bên ngoài.|
=bac-near|The bank is {near} the school.|Ngân hàng ở gần trường.|
over|ˈoʊvər|phía trên, qua phía trên; hơn (số lượng)|The plane flew {over} our house.|Máy bay bay qua phía trên nhà mình.|
past|pæst|qua, ngang qua; quá (giờ)|It is ten {past} six.|Bây giờ là sáu giờ mười.|
=bac-through|We walked {through} the park.|Bọn mình đi xuyên qua công viên.|
=bac-up|Please stand {up}.|Mời bạn đứng lên.|c
=bac-straight|Draw a {straight} line.|Vẽ một đường thẳng.|
=bac-purple|She has a {purple} dress.|Cô ấy có một chiếc váy tím.|
mine|maɪn|cái của tôi|This bag is {mine}.|Cái túi này là của mình.|
`;
// Từ mà nguồn xếp bậc theo nghĩa hiếm, trong khi nghĩa hay gặp thuộc bậc thấp hơn. Cùng nghĩa thì dùng chung thẻ, khác nghĩa thì có thẻ riêng.
const MORE_A2 = `
even|ˈivɪn|thậm chí, ngay cả|{Even} my dad likes this song.|Ngay cả bố mình cũng thích bài này.|c
=bac-last|I saw her {last} week.|Tuần trước mình gặp cô ấy.|
=bac-public|This is a {public} park.|Đây là công viên công cộng.|
=bac-least|He drinks the {least} coffee in our office.|Anh ấy uống ít cà phê nhất văn phòng.|c
level|ˈlevəl|mức, trình độ|My English {level} is A2.|Trình độ tiếng Anh của mình là A2.|
hit|hɪt|đánh, đập; đâm vào|Don't {hit} the dog!|Đừng đánh con chó!|
land|lænd|hạ cánh|The plane will {land} at noon.|Máy bay sẽ hạ cánh lúc 12 giờ trưa.|
record|rɪˈkɔrd~ghi lại|ghi âm, ghi hình; ghi lại|I {record} my voice to practice speaking.|Mình ghi âm giọng mình để luyện nói.|
=bac-round|We sat at a {round} table.|Bọn mình ngồi ở một cái bàn tròn.|
fall|fɔl|ngã, rơi; giảm|Be careful, don't {fall}!|Cẩn thận kẻo ngã!|
=bac-model|This phone is a new {model}.|Điện thoại này là mẫu mới.|
=bac-hate|I {hate} cold weather.|Mình ghét trời lạnh.|

=bac-quality|The {quality} of this bag is very good.|Chất lượng cái túi này rất tốt.|
increase|ɪnˈkris~tăng lên|tăng lên, làm tăng|Prices will {increase} next month.|Tháng sau giá sẽ tăng.|
=bac-claim|They {claim} that this tea is good for you.|Họ khẳng định trà này tốt cho sức khỏe.|
=bac-plus|Two {plus} three is five.|Hai cộng ba bằng năm.|
=bac-reach|We will {reach} the city by six.|Bọn mình sẽ tới thành phố trước sáu giờ.|
wonder|ˈwʌndər|tự hỏi, thắc mắc|I {wonder} where he lives.|Mình tự hỏi anh ấy sống ở đâu.|
=bac-secret|Can you keep a {secret}?|Bạn giữ bí mật được không?|
=bac-male|Is your cat {male} or female?|Mèo của bạn là đực hay cái?|
=bac-lie|Please don't {lie} to me.|Đừng nói dối mình nhé.|
=bac-count|My son can {count} to ten.|Con trai mình đếm được tới mười.|
=bac-click|{Click} the blue button.|Nhấp vào nút màu xanh.|

=bac-function|This button has only one {function}.|Nút này chỉ có một chức năng.|
patient|ˈpeɪʃənt|bệnh nhân|The doctor is with a {patient} now.|Bác sĩ đang khám cho một bệnh nhân.|
=bac-blame|Don't {blame} me for this.|Đừng đổ lỗi cho mình chuyện này.|
=bac-chat|I often {chat} with my friends online.|Mình hay trò chuyện với bạn bè trên mạng.|
=bac-print|Can you {print} this page for me?|Bạn in trang này giúp mình được không?|
graduate|ˈgrædʒueɪt~tốt nghiệp|tốt nghiệp|I will {graduate} from university next year.|Năm sau mình tốt nghiệp đại học.|
=bac-ruin|The rain will {ruin} our picnic.|Cơn mưa sẽ phá hỏng buổi dã ngoại của bọn mình.|
=bac-cause|Smoking can {cause} many health problems.|Hút thuốc có thể gây ra nhiều vấn đề sức khỏe.|
sound|saʊnd|âm thanh; nghe có vẻ|I heard a strange {sound} last night.|Tối qua mình nghe thấy một âm thanh lạ.|
=bac-trust|You can {trust} me.|Bạn có thể tin mình.|
=bac-deep|The lake is very {deep}.|Cái hồ này rất sâu.|

=bac-budget|Our {budget} for this trip is small.|Ngân sách của bọn mình cho chuyến này khá ít.|
=bac-mix|{Mix} the eggs with some milk.|Trộn trứng với một ít sữa.|
=bac-download|You can {download} this app for free.|Bạn có thể tải ứng dụng này miễn phí.|
=bac-expert|She is an {expert} in Vietnamese food.|Cô ấy là chuyên gia về món Việt.|
=bac-latter|I have tea and coffee. I prefer the {latter}.|Mình có trà và cà phê. Mình thích cái sau hơn.|
=bac-worldwide|This singer is famous {worldwide}.|Ca sĩ này nổi tiếng trên toàn thế giới.|
=bac-harm|Too much sun can {harm} your skin.|Nắng nhiều quá có thể làm hại da.|
=bac-regret|I {regret} buying these shoes.|Mình hối tiếc vì đã mua đôi giày này.|
=bac-overseas|My brother works {overseas}.|Anh trai mình làm việc ở nước ngoài.|
=bac-bend|{Bend} your knees slowly.|Từ từ gập đầu gối lại.|
=bac-hug|She gave me a big {hug}.|Cô ấy ôm mình thật chặt.|
`;
const MORE_B1 = `
=bac-standard|This is the {standard} size.|Đây là cỡ tiêu chuẩn.|
=bac-beat|I can never {beat} my sister at chess.|Mình chưa bao giờ đánh bại được chị mình ở môn cờ vua.|
=bac-potential|This young singer has great {potential}.|Ca sĩ trẻ này có tiềm năng lớn.|
content|ˈkɑntent~nội dung|nội dung|I like the {content} of this website.|Mình thích nội dung của trang web này.|
=bac-fellow|He is friendly with his {fellow} students.|Cậu ấy thân thiện với các bạn cùng lớp.|
stick|stɪk|dán, dính|{Stick} this note on the door.|Dán tờ ghi chú này lên cửa.|
initial|ɪˈnɪʃəl|chữ cái đầu của tên|What does the {initial} J stand for?|Chữ cái đầu J là viết tắt của tên gì?|
=bac-transfer|I need to {transfer} some money to my mom.|Mình cần chuyển ít tiền cho mẹ.|
=bac-update|Please {update} the app on your phone.|Bạn cập nhật ứng dụng trên điện thoại nhé.|
=bac-advance|Technology will {advance} quickly in the next ten years.|Công nghệ sẽ tiến bộ nhanh trong mười năm tới.|
=bac-finance|She studies {finance} at university.|Cô ấy học tài chính ở đại học.|
shift|ʃɪft|chuyển, dịch chuyển|Can we {shift} the meeting to Friday?|Mình chuyển cuộc họp sang thứ Sáu được không?|
=bac-witness|He was the only {witness} of the accident.|Anh ấy là nhân chứng duy nhất của vụ tai nạn.|

=bac-defeat|Our team will {defeat} them next time.|Lần sau đội mình sẽ đánh bại họ.|
moral|ˈmɔrəl|bài học rút ra (từ câu chuyện)|What is the {moral} of this story?|Bài học rút ra từ câu chuyện này là gì?|
=bac-designer|She works as a fashion {designer}.|Cô ấy là nhà thiết kế thời trang.|
objective|əbˈdʒektɪv|mục tiêu|Our main {objective} is to save money.|Mục tiêu chính của chúng tôi là tiết kiệm tiền.|
regard|rɪˈgɑrd|coi là, xem như~regard … as: coi … là|I {regard} her as my best friend.|Mình coi cô ấy là bạn thân nhất.|
=bac-luxury|A holiday is a {luxury} for me now.|Lúc này đi nghỉ là điều xa xỉ với mình.|
estimate|ˈestəmeɪt~ước tính|ước tính|I {estimate} that it will take two hours.|Mình ước tính việc này mất hai tiếng.|
=bac-pin|She used a {pin} to fix her dress.|Cô ấy dùng cái ghim để cài lại váy.|
=bac-volunteer|He is a {volunteer} at the animal shelter.|Anh ấy là tình nguyện viên ở trại cứu hộ động vật.|
=bac-highlight|{Highlight} the new words in yellow.|Tô vàng làm nổi bật các từ mới.|
=bac-breed|What {breed} is your dog?|Chó của bạn thuộc giống nào?|
=bac-underneath|The cat is sleeping {underneath} the bed.|Con mèo đang ngủ bên dưới gầm giường.|
=bac-bounce|This ball doesn't {bounce}.|Quả bóng này không nảy lên.|
`;
const packs = list => list.trim().split('\n\n').map(pack => pack.split('\n').map(row => {
  if (row[0] === '=') { const [id, en, exVi, only] = row.slice(1).split('|'); return { shared: id, en, exVi, cloze: only === 'c' }; }
  const [word, ipa, sense, en, exVi, only] = row.split('|'), [vi, note = ''] = sense.split('~');
  return { id: `nen-${word.toLowerCase()}`, word, ipa, vi, note, en, exVi, cloze: only === 'c' };
}));
/** Các nhóm đứng trước bộ thường của một bậc, mỗi nhóm nhiều bộ. */
export const GROUPS = [{ key: 'nen', level: 'A1', name: 'Từ nền tảng', short: 'Nền tảng', packs: packs(LIST) }, { key: 'nen2', level: 'A1', name: 'Từ hay dùng', short: 'Hay dùng', packs: packs(LIST_2) },
  { key: 'them-A2', level: 'A2', name: 'Từ bổ sung A2', short: 'Bổ sung', packs: packs(MORE_A2) }, { key: 'them-B1', level: 'B1', name: 'Từ bổ sung B1', short: 'Bổ sung', packs: packs(MORE_B1) }];
const all = GROUPS.flatMap(g => g.packs.flat());
/** Các thẻ có khóa riêng của nhóm nền tảng. */
export const BASE = new Map(all.filter(w => w.id).map(w => [w.id, w]));
/** Thẻ dùng chung: khóa thẻ gốc → câu ví dụ thêm vào. */
export const SHARED = new Map(all.filter(w => w.shared).map(w => [w.shared, w]));

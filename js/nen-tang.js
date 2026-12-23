// Từ nền tảng: những từ căn bản nhất, học trước mọi bộ của bậc A1. Mỗi khối là một bộ.
// từ|phiên âm|nghĩa|câu có {từ}|dịch|c. Chữ c ở cuối: chỉ luyện bằng câu có chỗ trống. Cột phiên âm do scripts/sua-phien-am.py điền.
const LIST = `
hello|həˈloʊ|xin chào|{Hello}, my name is Mai.|Xin chào, mình tên là Mai.|
hi|haɪ|chào (thân mật)|{Hi}, how are you?|Chào, bạn khỏe không?|
bye|baɪ|tạm biệt (thân mật)|{Bye}! See you tomorrow.|Tạm biệt! Mai gặp nhé.|
OK|ˌoʊˈkeɪ|được, ổn|Is it {OK} to sit here?|Mình ngồi đây được không?|
yeah|jæ|ừ, đúng vậy (thân mật)|{Yeah}, I think so too.|Ừ, mình cũng nghĩ vậy.|
I|aɪ|tôi, mình|{I} live in a small town.|Mình sống ở một thị trấn nhỏ.|
it|ɪt|nó|This bag is cheap, but {it} is good.|Cái túi này rẻ, nhưng nó tốt.|c
that|ðæt;ðət~lướt|đó, kia; rằng|This is my bag, and {that} is yours.|Đây là túi của mình, còn kia là túi của bạn.|c
one|wʌn|một; một cái|I only need {one} ticket.|Mình chỉ cần một vé.|
all|ɔl|tất cả|{All} the shops are closed.|Tất cả cửa hàng đều đóng cửa.|
lot|lɑt|nhiều (đi với a … of)|A {lot} of people like cats.|Nhiều người thích mèo.|c

be|bi|là, thì, ở|Please {be} careful.|Hãy cẩn thận nhé.|c
am|æm;əm~lướt|là, thì, ở (đi với I)|I {am} 25 years old.|Mình 25 tuổi.|c
is|ɪz|là, thì, ở (đi với he, she, một vật)|She {is} my sister.|Cô ấy là em gái mình.|c
are|ɑr;ər~lướt|là, thì, ở (đi với you, we, they)|They {are} my friends.|Họ là bạn mình.|c
was|wʌz;wəz~lướt|đã là, đã ở (một người, một vật)|My grandfather {was} a farmer.|Ông mình từng là nông dân.|c
were|wɜr;wər~lướt|đã là, đã ở (you, we, they)|You {were} right yesterday.|Hôm qua bạn nói đúng.|c
been|bɪn|đã, đã từng (đi với have)|How have you {been}?|Dạo này bạn thế nào?|c
have|hæv;həv~lướt|có; đã (đi với động từ khác)|Do you {have} a pen?|Bạn có bút không?|c
has|hæz;həz~lướt|có (đi với he, she, một vật)|She {has} two children.|Cô ấy có hai đứa con.|c
had|hæd;həd~lướt|đã có|I {had} a big house then.|Hồi đó mình có một căn nhà lớn.|c
do|du;də~lướt|làm; dùng để hỏi và phủ định|Where {do} you live?|Bạn sống ở đâu?|c
does|dʌz;dəz~lướt|dùng để hỏi và phủ định (he, she, một vật)|{Does} he like coffee?|Anh ấy có thích cà phê không?|c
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
wake|weɪk|thức dậy (đi với up)|I {wake} up at six.|Mình thức dậy lúc sáu giờ.|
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
for|fɔr;fər~lướt|cho; trong (bao lâu)|This gift is {for} you.|Món quà này là cho bạn.|c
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
next|nekst|tiếp theo; kế bên (đi với to)|The {next} train is at nine.|Chuyến tàu tiếp theo lúc chín giờ.|
a|ə;eɪ~nhấn mạnh|một (người, vật nói lần đầu)|She is {a} doctor.|Cô ấy là bác sĩ.|c
an|ən;æn~nhấn mạnh|một (đứng trước âm nguyên âm)|He is {an} English teacher.|Anh ấy là giáo viên tiếng Anh.|c
the|ðə;ði~trước nguyên âm|người, vật mà cả hai đã biết|{The} sun is very bright today.|Hôm nay mặt trời rất chói.|c
`;
export const BASE_PACKS = LIST.trim().split('\n\n').map(pack => pack.split('\n').map(row => {
  const [word, ipa, vi, en, exVi, only] = row.split('|');
  return { id: `nen-${word.toLowerCase()}`, word, ipa, vi, en, exVi, cloze: only === 'c' };
}));
export const BASE = new Map(BASE_PACKS.flat().map(w => [w.id, w]));

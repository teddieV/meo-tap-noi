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
flat|flæt|căn hộ (Anh-Anh, ở Mỹ nói apartment)|She lives in a small {flat}.|Cô ấy sống trong một căn hộ nhỏ.|
kind|kaɪnd|loại, kiểu|What {kind} of music do you like?|Bạn thích loại nhạc nào?|

so|soʊ|vì vậy, nên|I was tired, {so} I went to bed early.|Mình mệt nên đi ngủ sớm.|c
as|æz;əz~lướt|như, với vai trò là|I work {as} a nurse.|Mình làm y tá.|c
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
const packs = list => list.trim().split('\n\n').map(pack => pack.split('\n').map(row => {
  if (row[0] === '=') { const [id, en, exVi, only] = row.slice(1).split('|'); return { shared: id, en, exVi, cloze: only === 'c' }; }
  const [word, ipa, vi, en, exVi, only] = row.split('|');
  return { id: `nen-${word.toLowerCase()}`, word, ipa, vi, en, exVi, cloze: only === 'c' };
}));
/** Hai nhóm, mỗi nhóm nhiều bộ. */
export const GROUPS = [{ key: 'nen', name: 'Từ nền tảng', packs: packs(LIST) }, { key: 'nen2', name: 'Từ nền tảng 2', packs: packs(LIST_2) }];
const all = GROUPS.flatMap(g => g.packs.flat());
/** Các thẻ có khóa riêng của nhóm nền tảng. */
export const BASE = new Map(all.filter(w => w.id).map(w => [w.id, w]));
/** Thẻ dùng chung: khóa thẻ gốc → câu ví dụ thêm vào. */
export const SHARED = new Map(all.filter(w => w.shared).map(w => [w.shared, w]));

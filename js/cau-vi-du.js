// Câu ví dụ tự viết cho từ theo bậc: từ|câu có {từ}|bản dịch. Mỗi câu 4 tới 9 chữ, đúng nghĩa đứng đầu, các chữ khác không khó hơn bậc của từ.
// Từ cùng nghĩa với chủ đề hay bài học thì bac.js dùng lại câu ở đó. Câu ở đó dài quá 12 chữ hoặc khó hơn bậc thì mới viết câu riêng ở đây.
// Dòng bắt đầu bằng # mở đầu một đợt viết, để test soát từng đợt.
export const SENTENCES = `
# A1 0
to|I walk {to} school every day.|Ngày nào mình cũng đi bộ đến trường.
and|I have a cat {and} a dog.|Mình có một con mèo và một con chó.
of|What is the name {of} this street?|Tên của con phố này là gì?
you|Do {you} like milk?|Bạn có thích sữa không?
with|I live {with} my parents.|Mình sống với bố mẹ.
this|I like {this} song very much.|Mình rất thích bài hát này.
at|She is {at} home now.|Bây giờ cô ấy đang ở nhà.
he|{He} is my best friend.|Anh ấy là bạn thân nhất của mình.
not|It is {not} cold today.|Hôm nay trời không lạnh.
by|This book is {by} my teacher.|Cuốn sách này do thầy mình viết.
but|The room is small {but} clean.|Căn phòng nhỏ nhưng sạch.
from|This letter is {from} my friend.|Lá thư này là của bạn mình gửi.
have to|I {have to} get up early tomorrow.|Ngày mai mình phải dậy sớm.
my|{My} cat is under the bed.|Con mèo của mình đang ở dưới gầm giường.
or|You can pay today {or} tomorrow.|Bạn có thể trả tiền hôm nay hoặc ngày mai.
we|{We} eat dinner at seven.|Chúng tôi ăn tối lúc bảy giờ.
your|Is this {your} umbrella?|Cái ô này của bạn à?
his|{His} house is near the park.|Nhà của anh ấy ở gần công viên.
they|{They} are in the same class.|Họ học cùng một lớp.
me|Can you help {me}, please?|Bạn giúp mình được không?
if|Call me {if} you need help.|Nếu cần giúp thì gọi mình nhé.
can|You {can} sit here.|Bạn có thể ngồi đây.
will|I {will} call you tonight.|Tối nay mình sẽ gọi cho bạn.
just|It is {just} a small problem.|Đó chỉ là một vấn đề nhỏ thôi.
out|Let's go {out} for dinner tonight.|Tối nay mình ra ngoài ăn đi.
what|{What} is in this box?|Trong hộp này có cái gì?
when|{When} is your birthday?|Sinh nhật bạn là khi nào?
no|{No}, I don't like fish.|Không, mình không thích cá.
who|{Who} is that girl?|Cô gái kia là ai?
their|{Their} garden is very beautiful.|Khu vườn của họ rất đẹp.
there|We lived {there} for two years.|Chúng mình đã sống ở đó hai năm.
her|I see {her} every morning.|Sáng nào mình cũng gặp cô ấy.
which|{Which} is your coat?|Cái nào là áo khoác của bạn?
time|I don't have {time} today.|Hôm nay mình không có thời gian.
get|I {get} many emails at work.|Đi làm mình nhận được nhiều email.
would|{Would} you like some tea?|Bạn uống chút trà nhé?
she|{She} is a good doctor.|Cô ấy là một bác sĩ giỏi.
new|I bought {new} shoes yesterday.|Hôm qua mình mua giày mới.
people|Many {people} live in this city.|Nhiều người sống ở thành phố này.
how|{How} do you make this soup?|Món súp này nấu như thế nào?
some|I need {some} eggs for the cake.|Mình cần vài quả trứng để làm bánh.
also|My sister {also} likes music.|Chị mình cũng thích nhạc.
them|I know {them} from school.|Mình quen họ từ hồi đi học.
now|I am busy {now}.|Bây giờ mình đang bận.
other|Do you have any {other} colors?|Bạn có màu nào khác không?
its|The dog is eating {its} food.|Con chó đang ăn thức ăn của nó.
our|{Our} teacher is very kind.|Cô giáo của chúng tôi rất tốt bụng.
than|Today is hotter {than} yesterday.|Hôm nay nóng hơn hôm qua.
good|Milk is {good} for children.|Sữa tốt cho trẻ em.
only|I {only} have ten minutes.|Mình chỉ có mười phút.
# A1 1
first|Today is her {first} day at work.|Hôm nay là ngày đầu tiên cô ấy đi làm.
him|He is funny, so everyone likes {him}.|Anh ấy hài hước nên ai cũng thích anh ấy.
into|The cat jumped {into} the box.|Con mèo nhảy vào trong cái hộp.
know|Do you {know} her phone number?|Bạn có biết số điện thoại của cô ấy không?
see|We can {see} the sea from here.|Từ đây mình nhìn thấy biển.
two|He has {two} jobs and no free time.|Anh ấy làm hai công việc nên không có thời gian rảnh.
think|What do you {think} about this color?|Bạn nghĩ sao về màu này?
any|You can call me at {any} time.|Bạn có thể gọi cho mình bất kỳ lúc nào.
then|Wash your hands, {then} eat.|Rửa tay đi, sau đó hẵng ăn.
could|He {could} swim when he was four.|Bốn tuổi anh ấy đã có thể bơi.
these|{These} shoes are too small for me.|Đôi giày này nhỏ quá, mình đi không vừa.
us|Our neighbor often helps {us}.|Bác hàng xóm hay giúp chúng mình.
because|She is tired {because} she never sleeps.|Cô ấy mệt bởi vì chẳng bao giờ ngủ.
well|My mom cooks very {well}.|Mẹ mình nấu ăn rất giỏi.
way|This is the best {way} to learn.|Đây là cách học tốt nhất.
much|How {much} water do you drink?|Bạn uống bao nhiêu nước?
where|{Where} is the bathroom, please?|Cho mình hỏi phòng tắm ở đâu?
should|You look sick. You {should} go home.|Trông bạn ốm rồi. Bạn nên về nhà đi.
may|Take an umbrella. It {may} rain.|Mang ô đi. Trời có thể mưa đấy.
here|Come {here} and look at this.|Lại đây xem cái này đi.
need|Trees {need} water and sun.|Cây cần nước và ánh nắng.
really|Do you {really} want to go home?|Bạn thật sự muốn về nhà à?
right|Yes, that is the {right} answer.|Đúng rồi, đó là câu trả lời đúng.
work|They {work} at a big hotel.|Họ làm việc ở một khách sạn lớn.
year|There are twelve months in a {year}.|Một năm có mười hai tháng.
day|What {day} is it today?|Hôm nay là ngày thứ mấy?
too|Nam likes cats, and I do {too}.|Nam thích mèo, mình cũng thích.
before|Brush your teeth {before} bed.|Đánh răng trước khi đi ngủ nhé.
why|{Why} are you late today?|Tại sao hôm nay bạn đến muộn?
still|It's ten o'clock. Is he {still} in bed?|Mười giờ rồi. Anh ấy vẫn còn nằm trên giường à?
many|How {many} brothers do you have?|Bạn có bao nhiêu anh em trai?
never|My dad {never} drinks coffee at night.|Bố mình không bao giờ uống cà phê buổi tối.
those|Look at {those} birds over there!|Nhìn những con chim đằng kia kìa!
life|{Life} in the city is very busy.|Cuộc sống ở thành phố rất bận rộn.
world|She wants to travel around the {world}.|Cô ấy muốn đi vòng quanh thế giới.
great|We had a {great} time last night.|Chúng mình đã có một buổi tối tuyệt vời hôm qua.
all right|Are you {all right}? You look sad.|Bạn ổn không? Trông bạn buồn thế.
best|This is the {best} pizza in town.|Đây là bánh pizza ngon nhất thị trấn.
love|Mom, I {love} you so much.|Mẹ ơi, con yêu mẹ nhiều lắm.
man|The {man} in the black hat is my uncle.|Người đàn ông đội mũ đen là chú mình.
long|Her hair is very {long}.|Tóc cô ấy rất dài.
look|{Look} at the board, please.|Các bạn nhìn lên bảng nhé.
something|There is {something} in my shoe.|Có thứ gì đó trong giày của mình.
same|We have the {same} birthday: June 5.|Hai đứa mình trùng sinh nhật, đều là ngày 5 tháng 6.
both|He has two sons, and {both} are tall.|Chú ấy có hai con trai, cả hai đều cao.
every|She runs in the park {every} morning.|Mỗi buổi sáng cô ấy đều chạy bộ trong công viên.
come|Can you {come} to my party?|Bạn đến dự tiệc của mình được không?
three|One, two, {three}, go!|Một, hai, ba, chạy!
between|The bank is {between} the school and the park.|Ngân hàng nằm giữa trường học và công viên.
always|She is never late. She is {always} early.|Cô ấy không bao giờ trễ, luôn luôn đến sớm.
better|I feel {better} today, thank you.|Hôm nay mình thấy khỏe hơn rồi, cảm ơn bạn.
find|I can't {find} my keys.|Mình không tìm thấy chìa khóa.
high|The plane is very {high} in the sky.|Máy bay đang ở rất cao trên bầu trời.
little|A {little} bird is singing at the window.|Một chú chim nhỏ đang hót bên cửa sổ.
old|This {old} house needs a new door.|Căn nhà cũ này cần một cánh cửa mới.
another|May I have {another} cup of tea?|Cho mình thêm một tách trà nữa được không?
own|She has her {own} room now.|Giờ cô ấy có phòng của riêng mình.
under|The ball is {under} the table.|Quả bóng ở bên dưới cái bàn.
game|This computer {game} is a lot of fun.|Trò chơi máy tính này vui lắm.
thing|What is that {thing} on your head?|Cái thứ trên đầu bạn là gì vậy?
give|Please {give} this book to your teacher.|Bạn đưa cuốn sách này cho cô giáo nhé.
house|Their {house} has four rooms and a garden.|Ngôi nhà của họ có bốn phòng và một khu vườn.
place|This park is a good {place} to read.|Công viên này là nơi rất hợp để đọc sách.
school|Children go to {school} from Monday to Friday.|Trẻ em đến trường từ thứ Hai đến thứ Sáu.
again|Sorry, can you say that {again}?|Xin lỗi, bạn nói lại lần nữa được không?
each|She has a bag in {each} hand.|Mỗi tay cô ấy cầm một cái túi.
Mr.|{Mr.} Brown is our English teacher.|Ông Brown là giáo viên tiếng Anh của lớp mình.
end|The {end} of the movie is sad.|Phần cuối của bộ phim rất buồn.
must|You {must} stop at a red light.|Gặp đèn đỏ thì bạn phải dừng lại.
big|A bear is a very {big} animal.|Gấu là một con vật rất to.
sure|Are you {sure} this is his house?|Bạn có chắc chắn đây là nhà anh ấy không?
team|There are eleven players on a soccer {team}.|Một đội bóng đá có mười một cầu thủ.
family|There are five people in our {family}.|Gia đình mình có năm người.
keep|You can {keep} this pen. It's yours.|Bạn cứ giữ cây bút này đi. Của bạn đấy.
please|Close the door, {please}.|Làm ơn đóng cửa giúp mình.
put|Don't {put} your bag on the chair.|Đừng để túi lên ghế.
money|He has no {money} for a taxi.|Anh ấy không có tiền đi taxi.
free|The zoo is {free} for children under six.|Sở thú miễn phí cho trẻ dưới sáu tuổi.
second|February is the {second} month of the year.|Tháng Hai là tháng thứ hai trong năm.
someone|There is {someone} at the door.|Có ai đó ở ngoài cửa.
away|The bird saw me and flew {away}.|Con chim thấy mình liền bay đi mất.
left|Your room is on the {left}, not the right.|Phòng bạn ở bên trái, không phải bên phải.
number|What is your phone {number}?|Số điện thoại của bạn là gì?
city|Hanoi is a big and busy {city}.|Hà Nội là một thành phố lớn và nhộn nhịp.
name|What's your dog's {name}?|Con chó của bạn tên gì?
night|We can see the moon at {night}.|Ban đêm mình nhìn thấy mặt trăng.
play|The children {play} soccer after school.|Tan học, bọn trẻ chơi bóng đá.
let|Please {let} me help you.|Để mình giúp bạn nhé.
real|Is that a {real} flower or a paper one?|Đó là hoa thật hay hoa giấy vậy?
different|She wears a {different} dress every day.|Mỗi ngày cô ấy mặc một cái váy khác.
group|A {group} of students is waiting outside.|Một nhóm sinh viên đang đợi bên ngoài.
business|{Business} is good at our shop this month.|Tháng này việc kinh doanh ở cửa hàng mình đang tốt.
care|Old people need love and {care}.|Người già cần tình thương và sự chăm sóc.
each other|The two friends call {each other} every day.|Hai người bạn gọi điện cho nhau mỗi ngày.
week|We have English class three times a {week}.|Lớp mình học tiếng Anh ba lần một tuần.
already|It is {already} ten. Go to bed!|Đã mười giờ rồi. Đi ngủ thôi!
anything|Are you hungry? You can eat {anything} here.|Bạn đói không? Ở đây bạn ăn bất cứ thứ gì cũng được.
case|In that {case}, let's take the bus.|Trong trường hợp đó thì mình đi xe buýt nhé.
nothing|There is {nothing} in the box.|Trong hộp không có gì cả.
person|Only one {person} can sit here.|Chỗ này chỉ một người ngồi được.
`;

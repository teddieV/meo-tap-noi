// Câu ví dụ tự viết cho từ theo bậc: từ|câu có {từ}|bản dịch. Mỗi câu 4 tới 9 chữ ở A1, A2; 5 tới 12 ở B1, B2; 6 tới 14 ở C1, C2. Đúng nghĩa đứng đầu, các chữ khác không khó hơn từ đang học, và không quá B2.
// Từ cùng nghĩa với chủ đề hay bài học thì bac.js dùng lại câu ở đó. Câu ở đó dài quá 12 chữ hoặc khó hơn bậc thì mới viết câu riêng ở đây.
// Bản dịch bắt đầu bằng ~ là gần giống từ đang học (ki-lô-mét), app giấu tới lúc trả lời xong. Cột thứ tư, nếu có, là từ đồng nghĩa đặt vào câu vẫn đúng: gõ trúng thì được gõ lại. Từ đó lệch a/an với câu cũng vẫn nhận, vì chỉ để nhắc gõ từ khác.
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
may|Take an umbrella. It {may} rain.|Mang ô đi. Trời có thể mưa đấy.|might, could
here|Come {here} and look at this.|Lại đây xem cái này đi.
need|Trees {need} water and sun.|Cây cần nước và ánh nắng.
really|Do you {really} want to go home?|Bạn thật sự muốn về nhà à?|truly
right|Yes, that is the {right} answer.|Đúng rồi, đó là câu trả lời đúng.|correct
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
great|We had a {great} time last night.|Tối qua chúng mình đã rất vui.|wonderful, good
all right|Are you {all right}? You look sad.|Bạn ổn không? Trông bạn buồn thế.|okay, ok, fine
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
little|A {little} bird is singing at the window.|Một chú chim nhỏ đang hót bên cửa sổ.|small
old|This {old} house needs a new door.|Căn nhà cũ này cần một cánh cửa mới.
another|May I have {another} cup of tea?|Cho mình thêm một tách trà nữa được không?
own|She has her {own} room now.|Giờ cô ấy có phòng của riêng mình.
under|The ball is {under} the table.|Quả bóng ở bên dưới cái bàn.|below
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
big|A bear is a very {big} animal.|Gấu là một con vật rất to.|large
sure|Are you {sure} this is his house?|Bạn có chắc chắn đây là nhà anh ấy không?|certain
team|There are eleven players on a soccer {team}.|Một đội bóng đá có mười một cầu thủ.
family|There are five people in our {family}.|Gia đình mình có năm người.
keep|You can {keep} this pen. It's yours.|Bạn cứ giữ cây bút này đi. Của bạn đấy.
please|Close the door, {please}.|Làm ơn đóng cửa giúp mình.
put|Don't {put} your bag on the chair.|Đừng để túi lên ghế.
money|He has no {money} for a taxi.|Anh ấy không có tiền đi taxi.
free|The zoo is {free} for children under six.|Sở thú miễn phí cho trẻ dưới sáu tuổi.
second|February is the {second} month of the year.|Tháng Hai là tháng thứ hai trong năm.
someone|There is {someone} at the door.|Có ai đó ở ngoài cửa.|somebody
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
# A1 2
today|Yesterday was cold, but {today} is warm.|Hôm qua lạnh, nhưng hôm nay ấm.
change|They want to {change} the meeting time.|Họ muốn thay đổi giờ họp.
everything|The fire took {everything} in the house.|Đám cháy lấy đi mọi thứ trong nhà.
full|The bus is {full}, so we can't get on.|Xe buýt đầy người nên mình không lên được.
point|Our team needs one more {point} to win.|Đội mình cần thêm một điểm nữa để thắng.
read|She can {read} a book in one day.|Cô ấy đọc hết một cuốn sách trong một ngày.
yet|Dinner is not ready {yet}.|Bữa tối chưa xong đâu.
bad|The weather is {bad}, so stay at home.|Thời tiết xấu nên bạn ở nhà đi.
four|A dog has {four} legs.|Con chó có bốn chân.
hard|The math test was very {hard}.|Bài kiểm tra toán rất khó.|difficult
once|We eat out {once} a week, on Sunday.|Nhà mình ăn ngoài một lần một tuần, vào Chủ nhật.
tell|Grandma, please {tell} me a story.|Bà ơi, bà kể chuyện cho cháu nghe đi.
music|She listens to {music} on the bus.|Cô ấy nghe nhạc trên xe buýt.
water|Fish live in {water}.|Cá sống trong nước.
believe|I don't {believe} his story.|Mình không tin câu chuyện của anh ta.
call|Please {call} a doctor for him.|Làm ơn gọi bác sĩ cho anh ấy.
head|He has a red hat on his {head}.|Trên đầu anh ấy có cái mũ đỏ.
small|A mouse is a very {small} animal.|Chuột là một con vật rất nhỏ.
white|Snow is {white} and cold.|Tuyết trắng và lạnh.
job|He is looking for a new {job}.|Anh ấy đang tìm một công việc mới.
side|The shop is on this {side} of the street.|Cửa hàng ở bên này đường.
yes|{Yes}, you can use my phone.|Có, bạn cứ dùng điện thoại của mình.|yeah
good night|{Good night}, Mom. See you in the morning.|Chúc mẹ ngủ ngon. Sáng mai gặp mẹ nhé.
line|Draw a {line} under your name.|Bạn kẻ một đường dưới tên mình đi.
party|Are you coming to my birthday {party}?|Bạn có đến bữa tiệc sinh nhật của mình không?
open|It's hot. Please {open} the window.|Nóng quá. Bạn mở cửa sổ giúp mình với.
thank|We want to {thank} you for your help.|Chúng mình muốn cảm ơn bạn đã giúp đỡ.
everyone|Good morning, {everyone}! Please sit down.|Chào buổi sáng mọi người! Mời mọi người ngồi.|everybody
black|At night, the sky is {black}.|Ban đêm, bầu trời màu đen.
following|The {following} students are late: Nam and Lan.|Những bạn sau đây đến muộn: Nam và Lan.
together|The family eats dinner {together} every night.|Tối nào cả nhà cũng ăn cơm cùng nhau.
war|People want peace, not {war}.|Mọi người muốn hòa bình, không muốn chiến tranh.
car|She drives a small red {car}.|Cô ấy lái một chiếc ô tô nhỏ màu đỏ.
face|Wash your {face} with cold water.|Bạn rửa mặt bằng nước lạnh đi.
five|We work {five} days, Monday to Friday.|Bọn mình làm năm ngày, từ thứ Hai đến thứ Sáu.
maybe|{Maybe} he is sick today.|Có lẽ hôm nay anh ấy ốm.|perhaps
story|This book tells the {story} of a king.|Cuốn sách này kể câu chuyện về một vị vua.|tale
course|He is taking an English {course} this summer.|Hè này anh ấy theo một khóa học tiếng Anh.
health|Walking is good for your {health}.|Đi bộ tốt cho sức khỏe.
hope|We {hope} to see you again soon.|Chúng mình mong sớm gặp lại bạn.
important|Sleep is very {important} for children.|Giấc ngủ rất quan trọng với trẻ em.
news|Dad watches the {news} on TV every evening.|Tối nào bố cũng xem tin tức trên tivi.
book|This {book} has 200 pages.|Cuốn sách này có 200 trang.
information|This book has a lot of {information} about animals.|Cuốn sách này có nhiều thông tin về động vật.
post|Please don't {post} my photo on the Internet.|Đừng đăng ảnh của mình lên mạng nhé.
thanks|{Thanks} for the coffee, Nam!|Cảm ơn Nam vì ly cà phê nhé!
video|Can you take a {video} of me?|~Bạn quay video cho mình được không?
young|She is too {young} to drive.|Cô bé còn nhỏ quá, chưa lái xe được.
ago|They moved here two years {ago}.|Họ chuyển đến đây cách đây hai năm.
last name|Her first name is Mai. What's her {last name}?|Cô ấy tên Mai. Họ của cô ấy là gì?
social|She has a busy {social} life.|Cô ấy có đời sống xã hội bận rộn.
hand|She is holding a pen in her {hand}.|Cô ấy đang cầm cây bút trong tay.
mind|A good book is food for the {mind}.|Sách hay là món ăn cho tâm trí.
often|How {often} do you go swimming?|Bạn có thường đi bơi không?
become|She wants to {become} a doctor.|Cô ấy muốn trở thành bác sĩ.
body|Your {body} needs water and sleep.|Cơ thể bạn cần nước và giấc ngủ.
food|There is no {food} in the kitchen.|Trong bếp không có thức ăn.
guy|Who is that {guy} in the blue shirt?|Anh chàng mặc áo xanh kia là ai thế?|man
office|He works in an {office} from nine to five.|Anh ấy làm việc trong văn phòng từ chín giờ đến năm giờ.
pay|Can I {pay} by credit card?|Mình trả tiền bằng thẻ tín dụng được không?
problem|There is a {problem} with my computer.|Máy tính của mình có vấn đề.|issue
true|Is that story {true} or false?|Câu chuyện đó đúng hay sai?
almost|Wait, dinner is {almost} ready.|Đợi chút, bữa tối gần như xong rồi.|nearly
history|We learn about old kings in {history} class.|Trong giờ lịch sử, chúng mình học về các vị vua ngày xưa.
large|A {large} family needs a big house.|Một gia đình đông người cần căn nhà to.|big
room|The hotel {room} has two beds.|Phòng khách sạn có hai giường.
wrong|Sorry, you have the {wrong} number.|Xin lỗi, bạn gọi sai số rồi.
along|They walked {along} the river.|Họ đi bộ dọc theo dòng sông.
anyone|This game is easy. {Anyone} can play.|Trò này dễ lắm. Bất kỳ ai cũng chơi được.|anybody
else|What {else} do you want to eat?|Bạn còn muốn ăn gì khác không?
girl|The little {girl} has a pink dress.|Bé gái ấy có cái váy màu hồng.
matter|You look sad. What's the {matter}?|Trông bạn buồn thế. Có chuyện gì vậy?
pretty|The movie was {pretty} good, but too long.|Bộ phim khá hay, nhưng dài quá.|quite, rather, fairly
remember|I can't {remember} his name.|Mình không nhớ tên anh ấy.
friend|Lan is my best {friend} at school.|Lan là bạn thân nhất của mình ở trường.
nice|Our new neighbors are very {nice}.|Mấy người hàng xóm mới của mình rất tốt.
class|Our English {class} starts at eight.|Lớp học tiếng Anh của mình bắt đầu lúc tám giờ.
close|The school is {close} to my house.|Trường học gần nhà mình.
idea|That's a good {idea}! Let's do it.|Ý tưởng hay đấy! Làm thôi.
due|The homework is {due} on Friday.|Bài tập về nhà đến hạn vào thứ Sáu.
happy|She is {happy} with her new job.|Cô ấy vui với công việc mới.|glad
question|Can I ask you a {question}?|Mình hỏi bạn một câu được không?
woman|The {woman} with long hair is my aunt.|Người phụ nữ tóc dài là cô mình.|lady
ask|If you don't know, {ask} your teacher.|Nếu không biết thì hỏi thầy cô nhé.
late|Hurry up! We are {late} for school.|Nhanh lên! Mình muộn học rồi.
special|Your birthday is a {special} day.|Sinh nhật bạn là một ngày đặc biệt.
watch|They {watch} TV after dinner every day.|Ngày nào họ cũng xem tivi sau bữa tối.
either|You can have {either} tea or coffee.|Bạn có thể chọn một trong hai, trà hoặc cà phê.
light|Turn on the {light}. It's dark in here.|Bật đèn lên đi. Trong này tối quá.
morning|I drink coffee every {morning} before work.|Buổi sáng nào mình cũng uống cà phê trước khi đi làm.
short|Her hair was long, but now it's {short}.|Trước đây tóc cô ấy dài, giờ thì ngắn.
age|Children start school at the {age} of six.|Trẻ em bắt đầu đi học lúc sáu tuổi.
buy|Let's {buy} some fruit at the supermarket.|Mình vào siêu thị mua ít trái cây đi.|get
reason|What is the {reason} for the change?|Lý do của sự thay đổi này là gì?
red|Is this apple green or {red}?|Quả táo này màu xanh hay màu đỏ?
soon|Bye! See you again {soon}.|Tạm biệt! Hẹn sớm gặp lại bạn.
turn|{Turn} left at the bank.|Đến ngân hàng thì rẽ trái.
form|Please write your name on this {form}.|Bạn viết tên vào mẫu đơn này nhé.
heart|He is a kind man with a good {heart}.|Chú ấy là người tốt bụng, có trái tim nhân hậu.
yourself|Did you make this cake {yourself}?|Bạn tự làm cái bánh này à?
# A1 3
child|A {child} under six doesn't need a ticket.|Đứa trẻ dưới sáu tuổi thì không cần vé.|kid
fire|Stay away from the {fire}. It's hot.|Tránh xa ngọn lửa ra. Nóng đấy.
fun|The party last night was really {fun}.|Bữa tiệc tối qua vui thật.
living|All {living} things need water.|Mọi vật sống đều cần nước.
phone|Your {phone} is ringing. Answer it!|Điện thoại của bạn đang reo kìa. Nghe đi!
art|She paints because she loves {art}.|Cô ấy vẽ tranh vì yêu nghệ thuật.
behind|The cat is hiding {behind} the door.|Con mèo đang trốn phía sau cánh cửa.
building|Our office is in a tall {building}.|Văn phòng của mình nằm trong một tòa nhà cao.
easy|This question is {easy}. Everyone can answer it.|Câu này dễ. Ai cũng trả lời được.|simple
plan|Do you have a {plan} for the weekend?|Bạn có kế hoạch gì cho cuối tuần chưa?
six|Her son is {six} and can read.|Con trai cô ấy sáu tuổi và biết đọc rồi.
front|He is sitting in the {front} row.|Anh ấy đang ngồi ở hàng phía trước.
list|Write a shopping {list} before you go.|Trước khi đi, bạn viết danh sách mua đồ nhé.
ready|Are you {ready}? The bus is here.|Bạn sẵn sàng chưa? Xe buýt đến rồi.
son|They have a {son} and a daughter.|Họ có một con trai và một con gái.
street|Children, don't play in the {street}.|Mấy đứa, đừng chơi ngoài đường.|road
bring|Please {bring} me a glass of water.|Bạn mang đến cho mình một cốc nước nhé.
college|After high school, he went to {college}.|Học xong cấp ba, anh ấy vào đại học.
example|Can you give me an {example}?|Bạn cho mình một ví dụ được không?
meet|Let's {meet} at the coffee shop at nine.|Chín giờ mình gặp nhau ở quán cà phê nhé.
program|The school has a summer {program} for kids.|Trường có chương trình hè cho trẻ em.
type|What {type} of music do you like?|Bạn thích loại nhạc nào?|kind, sort
baby|Be quiet. The {baby} is sleeping.|Khẽ thôi. Em bé đang ngủ.
father|Her {father} and mother are both teachers.|Bố và mẹ cô ấy đều là giáo viên.|dad
good morning|{Good morning}! Did you sleep well?|Chào buổi sáng! Bạn ngủ ngon không?
March|{March} comes after February.|Tháng Ba đến sau tháng Hai.
song|She is singing an old {song}.|Cô ấy đang hát một bài hát cũ.
word|What does this {word} mean?|Từ này nghĩa là gì?
action|We need {action}, not just words.|Chúng mình cần hành động, không chỉ lời nói.
month|There are thirty days in this {month}.|Tháng này có ba mươi ngày.
self|This photo shows his real {self}.|Bức ảnh này cho thấy con người thật của anh ấy.
board|The teacher writes new words on the {board}.|Cô giáo viết từ mới lên bảng.
field|The cows are eating grass in the {field}.|Mấy con bò đang ăn cỏ ngoài cánh đồng.
moment|Please wait a {moment}.|Bạn đợi một lúc nhé.
mother|His {mother} is a nurse.|Mẹ anh ấy là y tá.|mom, mum
town|It's a small {town} with only one school.|Đó là một thị trấn nhỏ, chỉ có một trường học.
fight|Boys, please don't {fight}!|Mấy đứa, đừng đánh nhau nữa!
fine|Don't worry. I'm {fine}.|Đừng lo. Mình ổn mà.
hear|Turn the music down. I can't {hear} you.|Vặn nhỏ nhạc đi. Mình không nghe thấy bạn nói.
price|The {price} of this shirt is ten dollars.|Giá của chiếc áo này là mười đô la.
summer|We go to the beach every {summer}.|Mùa hè nào nhà mình cũng đi biển.
wife|He lives with his {wife} and two children.|Anh ấy sống cùng vợ và hai con.
beautiful|What a {beautiful} flower!|Bông hoa đẹp quá!|pretty, lovely
date|What's the {date} today? It's June 3.|Hôm nay là ngày mấy? Ngày 3 tháng 6.
miss|I {miss} my family when I travel.|Đi xa mình nhớ nhà.
site|This is the {site} of the new school.|Đây là địa điểm xây trường mới.
strong|He is {strong} and can carry two bags.|Anh ấy khỏe, xách được hai túi.
June|{June} is the month after May.|Tháng Sáu là tháng sau tháng Năm.
period|We lived there for a short {period} of time.|Chúng mình sống ở đó một khoảng thời gian ngắn.
club|She plays tennis at a sports {club}.|Cô ấy chơi quần vợt ở một câu lạc bộ thể thao.
personal|That's a {personal} question. Don't ask him.|Đó là câu hỏi riêng tư. Đừng hỏi anh ấy.
TV|Turn off the {TV} and go to bed.|Tắt tivi rồi đi ngủ đi.
April|{April} is the month between March and May.|Tháng Tư nằm giữa tháng Ba và tháng Năm.
happen|What will {happen} next?|Chuyện gì sẽ xảy ra tiếp theo?
player|He is the best {player} on our team.|Cậu ấy là cầu thủ giỏi nhất đội mình.
star|Look! There's a bright {star} in the sky.|Nhìn kìa! Có một ngôi sao sáng trên trời.
test|We have a math {test} tomorrow.|Ngày mai lớp mình có bài kiểm tra toán.|exam
event|The concert is a big {event} in our town.|Buổi hòa nhạc là sự kiện lớn ở thị trấn mình.
hour|There are sixty minutes in an {hour}.|Một giờ có sáu mươi phút.
middle|The table is in the {middle} of the room.|Cái bàn nằm ở giữa phòng.|center
result|When will you know the test {result}?|Khi nào bạn biết kết quả bài kiểm tra?
sorry|{Sorry}, I am late again.|Xin lỗi, mình lại đến muộn rồi.
wish|They {wish} they had more money.|Họ ước mình có nhiều tiền hơn.
answer|Please {answer} my question.|Bạn trả lời câu hỏi của mình đi.|reply to
boy|The {boy} and his sister go to school together.|Cậu bé và em gái cùng nhau đi học.
design|He studies {design} and draws very well.|Anh ấy học thiết kế và vẽ rất đẹp.
gold|Is this ring real {gold}?|Chiếc nhẫn này là vàng thật à?
July|{July} is hot, and August is hot too.|Tháng Bảy nóng, tháng Tám cũng nóng.
king|The {king} lives in a big palace.|Nhà vua sống trong một cung điện lớn.
learn|Children {learn} new words very fast.|Trẻ con học từ mới rất nhanh.
bank|He keeps his money in the {bank}.|Anh ấy gửi tiền ở ngân hàng.
church|They go to {church} on Sunday morning.|Sáng Chủ nhật họ đi nhà thờ.
hot|Be careful! The soup is very {hot}.|Cẩn thận! Súp nóng lắm.
movie|Let's go see a {movie} at the theater.|Mình ra rạp xem phim đi.|film
park|Children play under the trees in the {park}.|Bọn trẻ chơi dưới tán cây trong công viên.
role|Her {role} at work is to help new people.|Vai trò của cô ấy ở chỗ làm là giúp người mới.
cool|It's {cool} under this big tree.|Dưới gốc cây to này mát ghê.
ground|Don't sit on the {ground}. It's dirty.|Đừng ngồi xuống mặt đất. Bẩn đấy.
September|In Vietnam, school starts in {September}.|Ở Việt Nam, năm học bắt đầu vào tháng Chín.
usually|He {usually} walks, but today he took a bus.|Anh ấy thường đi bộ, nhưng hôm nay đi xe buýt.
reading|{Reading} helps you learn new words.|Việc đọc giúp bạn học thêm từ mới.
save|Eat at home to {save} money.|Ăn ở nhà để tiết kiệm tiền.
blue|The sky is {blue} on a sunny day.|Ngày nắng, bầu trời màu xanh.
eat|Rabbits {eat} grass and vegetables.|Thỏ ăn cỏ và rau.
fast|A plane is {fast}, but a bike is slow.|Máy bay thì nhanh, còn xe đạp thì chậm.|quick
feeling|Winning is a great {feeling}.|Chiến thắng là một cảm giác tuyệt vời.
green|The grass is {green} after the rain.|Sau cơn mưa, cỏ xanh mướt.
picture|She drew a {picture} of her cat.|Cô ấy vẽ một bức tranh con mèo của mình.|photo
size|These shoes are too big. What {size} are they?|Đôi giày này to quá. Kích cỡ bao nhiêu vậy?
key|This {key} opens the front door.|Chìa khóa này mở cửa trước.
mom|Her {mom} makes breakfast every day.|Ngày nào mẹ cô ấy cũng làm bữa sáng.|mother, mum
page|Open your book to {page} ten.|Các bạn mở sách trang mười.
review|Please {review} your notes before the test.|Trước khi kiểm tra, bạn xem lại ghi chú nhé.
science|We learn about the stars in {science} class.|Trong giờ khoa học, chúng mình học về các ngôi sao.
brother|Her {brother} is ten years old.|Em trai cô ấy mười tuổi.
cup|Would you like a {cup} of tea?|Bạn uống một tách trà nhé?
football|Our school has a {football} team.|Trường mình có một đội bóng đá.
October|{October} comes just after September.|Tháng Mười đến ngay sau tháng Chín.
vote|We {vote} for a new class leader today.|Hôm nay lớp mình bỏ phiếu bầu lớp trưởng mới.
August|{August} comes between July and September.|Tháng Tám nằm giữa tháng Bảy và tháng Chín.
# A1 4
dog|The {dog} runs after the cat.|Con chó chạy đuổi theo con mèo.
language|English is not an easy {language}.|Tiếng Anh không phải là một ngôn ngữ dễ.
November|{November} is the month before December.|Tháng Mười Một là tháng trước tháng Mười Hai.
add|Please {add} some milk to my tea.|Bạn thêm chút sữa vào trà cho mình nhé.
article|Did you read the {article} in today's newspaper?|Bạn đọc bài báo trong tờ báo hôm nay chưa?
enjoy|Sit down and {enjoy} the music.|Bạn ngồi xuống tận hưởng âm nhạc đi.
January|New Year's Day is in {January}.|Ngày đầu năm mới là vào tháng Một.
kill|Smoking can {kill} you.|Hút thuốc có thể giết chết bạn.
poor|The family is {poor} and has no house.|Gia đình ấy nghèo và không có nhà.
technology|New {technology} makes our phones faster.|Công nghệ mới giúp điện thoại chạy nhanh hơn.
code|Type the {code} to open the door.|Gõ mã để mở cửa.
cover|{Cover} the food with a dish, please.|Lấy đĩa che thức ăn lại giúp mình.
door|Someone is at the {door}. Can you open it?|Có ai ở ngoài cửa. Bạn ra mở giúp mình nhé?
foreign|She speaks two {foreign} languages.|Cô ấy nói được hai thứ tiếng nước ngoài.
hair|He has short black {hair}.|Anh ấy có mái tóc đen ngắn.
seven|A week has {seven} days.|Một tuần có bảy ngày.
sign|The {sign} on the door says "Closed".|Tấm biển trên cửa ghi "Đóng cửa".
walk|Let's {walk} to the park, not drive.|Mình đi bộ ra công viên đi, đừng lái xe.
bed|It's late. The kids are in {bed}.|Muộn rồi. Bọn trẻ đã lên giường.
daughter|Their {daughter} is a very smart girl.|Con gái họ là một cô bé rất thông minh.
December|{December} is the last month of the year.|Tháng Mười Hai là tháng cuối cùng trong năm.
difficult|English is more {difficult} than math for him.|Với cậu ấy, tiếng Anh khó hơn toán.
hospital|She is very sick. Take her to the {hospital}.|Cô ấy ốm nặng. Đưa cô ấy đến bệnh viện đi.
paper|Write your answer on this piece of {paper}.|Bạn viết câu trả lời lên tờ giấy này nhé.
whose|{Whose} bag is this? Is it yours?|Cái túi này của ai? Của bạn à?
forget|Don't {forget} your keys!|Đừng quên chìa khóa nhé!
goal|Her {goal} is to speak English well.|Mục tiêu của cô ấy là nói tiếng Anh giỏi.|aim, target
Internet|You need the {Internet} to read this page.|Bạn cần có mạng để đọc trang này.
listen|Do you {listen} to music on the bus?|Bạn có nghe nhạc trên xe buýt không?
practice|Playing the piano takes a lot of {practice}.|Chơi đàn piano cần luyện tập rất nhiều.
sea|There are many fish in the {sea}.|Có nhiều cá dưới biển.|ocean
sir|Good morning, {sir}. May I help you?|Chào ông. Tôi giúp gì được cho ông ạ?
below|Look at the picture {below} and answer.|Bạn nhìn bức tranh bên dưới rồi trả lời nhé.
table|Put the dishes on the {table}, please.|Bạn đặt mấy cái đĩa lên bàn giúp mình.
ten|We have {ten} minutes before class.|Còn mười phút nữa là vào lớp.
ball|Throw the {ball} to me!|Ném quả bóng cho mình!
box|What's inside this big {box}?|Trong cái hộp to này có gì vậy?
build|They want to {build} a new house.|Họ muốn xây một căn nhà mới.
card|She gave him a birthday {card}.|Cô ấy tặng anh ấy một tấm thiệp sinh nhật.
dark|Turn on the light. It's too {dark}.|Bật đèn đi. Tối quá.
living room|We watch TV in the {living room}.|Nhà mình xem tivi ở phòng khách.
note|He left a {note} on my desk.|Anh ấy để lại một mẩu ghi chú trên bàn mình.
piece|Can I have a {piece} of cake?|Cho mình một miếng bánh được không?|slice
visit|We {visit} our grandparents every Sunday.|Chủ nhật nào nhà mình cũng về thăm ông bà.
wall|There's a clock on the {wall}.|Có một cái đồng hồ trên tường.
culture|He loves the food and {culture} of Japan.|Anh ấy mê ẩm thực và văn hóa Nhật Bản.
February|{February} is the shortest month of the year.|Tháng Hai là tháng ngắn nhất trong năm.
officer|His father is an {officer} on a ship.|Bố anh ấy là sĩ quan trên tàu.
river|This {river} runs down to the sea.|Dòng sông này chảy ra biển.
speak|Do you {speak} English?|Bạn có nói tiếng Anh không?|talk
tonight|Let's have dinner out {tonight}.|Tối nay mình ăn ngoài đi.
write|Please {write} your name here.|Bạn viết tên vào đây nhé.
album|The band has a new {album} with ten songs.|~Ban nhạc có album mới gồm mười bài.
cold|Wear a coat. It's {cold} outside.|Mặc áo khoác vào. Ngoài trời lạnh đấy.
eight|School starts at {eight} in the morning.|Trường vào học lúc tám giờ sáng.
eye|Close your left {eye} and read this.|Bạn nhắm mắt trái lại rồi đọc dòng này.
funny|He is so {funny}. Everyone laughs at his stories.|Anh ấy hài hước lắm. Ai nghe chuyện anh ấy cũng cười.
peace|After ten years of war, there is {peace}.|Sau mười năm chiến tranh, giờ đã có hòa bình.
store|The big food {store} sells milk and eggs.|Cửa hàng thực phẩm lớn có bán sữa và trứng.|shop
student|There are thirty {students} in our class.|Lớp mình có ba mươi học sinh.
tomorrow|Today is Monday, so {tomorrow} is Tuesday.|Hôm nay thứ Hai, vậy ngày mai là thứ Ba.
brown|Coffee and chocolate are {brown}.|Cà phê và sô cô la có màu nâu.
difference|What's the {difference} between a rat and a mouse?|Sự khác nhau giữa chuột lớn và chuột nhỏ là gì?
island|We took a boat to the {island}.|Chúng mình đi thuyền ra hòn đảo.
radio|Grandpa listens to the news on the {radio}.|~Ông nghe tin tức trên radio.
station|The train leaves the {station} at six.|Tàu rời nhà ga lúc sáu giờ.
husband|Her {husband} cooks dinner for the family.|Chồng cô ấy nấu bữa tối cho cả nhà.
ice|Would you like {ice} in your juice?|Bạn có muốn cho đá vào nước ép không?
interesting|This book is so {interesting}! Read it.|Cuốn sách này thú vị lắm! Bạn đọc đi.
join|Do you want to {join} our book club?|Bạn muốn tham gia câu lạc bộ sách của bọn mình không?
message|Did you get my {message} last night?|Tối qua bạn có nhận được tin nhắn của mình không?
quickly|Come {quickly}! The bus is leaving.|Đến nhanh lên! Xe buýt sắp chạy rồi.|fast
section|Read the sports {section} of the newspaper first.|Bạn đọc mục thể thao của tờ báo trước nhé.
fair|She works more for less money. That's not {fair}!|Cô ấy làm nhiều hơn mà ít tiền hơn. Không công bằng!
kid|The {kids} are playing in the yard.|Bọn trẻ đang chơi ngoài sân.|children
sale|This house is not for {sale}.|Căn nhà này không bán.
minute|There are sixty seconds in a {minute}.|Một phút có sáu mươi giây.
sell|Do you {sell} umbrellas here?|Ở đây có bán ô không?
agree|Yes, I {agree} with you.|Ừ, mình đồng ý với bạn.
clean|Your hands are dirty, not {clean}.|Tay bạn bẩn kìa, chưa sạch đâu.
computer|She is writing an email on her {computer}.|Cô ấy đang viết email trên máy tính.
favorite|What's your {favorite} food?|Món yêu thích nhất của bạn là gì?
photo|Can you take a {photo} of us?|Bạn chụp giúp bọn mình một bức ảnh được không?|picture, photograph
spend|Don't {spend} all your money on clothes.|Đừng tiêu hết tiền vào quần áo.
sun|The {sun} is very hot today.|Hôm nay mặt trời nóng ghê.
collection|He has a large {collection} of old toys.|Anh ấy có một bộ sưu tập đồ chơi cũ rất lớn.
Friday|{Friday} comes before Saturday.|Thứ Sáu đến trước thứ Bảy.
heavy|This box is too {heavy}. I can't carry it.|Cái hộp này nặng quá. Mình không bê nổi.
subject|Math is his favorite {subject} at school.|Toán là môn học cậu ấy thích nhất ở trường.
train|The {train} to Hue leaves at nine.|Tàu hỏa đi Huế chạy lúc chín giờ.
dad|Her {dad} drives her to school.|Bố lái xe đưa cô bé đi học.|father
hotel|We stayed at a {hotel} near the beach.|Chúng mình ở một khách sạn gần bãi biển.
interested|Are you {interested} in art?|Bạn có quan tâm đến nghệ thuật không?
lady|That {lady} is a famous singer.|Quý bà kia là một ca sĩ nổi tiếng.|woman
leader|A good {leader} listens to the team.|Nhà lãnh đạo giỏi biết lắng nghe cả đội.
letter|Grandma wrote me a long {letter}.|Bà viết cho mình một lá thư dài.
sister|She has one brother and one {sister}.|Cô ấy có một anh trai và một chị gái.
bar|They had a beer at the {bar} after work.|Tan làm, họ uống bia ở quán rượu.
brain|You think with your {brain}.|Bạn suy nghĩ bằng bộ não.
floor|The baby is sitting on the {floor}.|Em bé đang ngồi trên sàn nhà.
# A1 5
rule|No phones in class. That's the {rule}.|Không dùng điện thoại trong lớp. Quy tắc là vậy.
successful|He works hard and has a {successful} business.|Anh ấy chăm chỉ và có công việc kinh doanh thành công.
ship|The {ship} is far out at sea.|Con tàu đang ở xa ngoài khơi.|boat
weekend|We don't work on the {weekend}.|Cuối tuần chúng mình không đi làm.
band|He plays the guitar in a {band}.|Anh ấy chơi đàn ghi ta trong một ban nhạc.
beach|The kids are swimming near the {beach}.|Bọn trẻ đang bơi gần bãi biển.
fan|She is a big {fan} of this singer.|~Cô ấy là fan cuồng nhiệt của ca sĩ này.
imagine|Close your eyes and {imagine} a big house.|Nhắm mắt lại và tưởng tượng một căn nhà to.
spring|After winter comes {spring}.|Sau mùa đông là mùa xuân.
Sunday|{Sunday} is the day after Saturday.|Chủ nhật là ngày sau thứ Bảy.
wear|She has to {wear} glasses to read.|Cô ấy phải đeo kính để đọc sách.
address|Write the {address} on the letter.|Bạn viết địa chỉ lên lá thư nhé.
choose|You can only {choose} one cake.|Bạn chỉ được chọn một cái bánh thôi.|pick
color|What {color} is your car?|Xe của bạn màu gì?
dream|Last night he had a bad {dream}.|Đêm qua anh ấy có một giấc mơ xấu.
luck|Good {luck} on your test tomorrow!|Chúc bạn may mắn trong bài kiểm tra ngày mai!
rich|He is {rich} and has three houses.|Ông ấy giàu, có ba căn nhà.
sweet|This cake is too {sweet} for me.|Với mình thì cái bánh này ngọt quá.
touch|Don't {touch} the cup. It's hot.|Đừng chạm vào cái cốc. Nóng đấy.
yesterday|It is sunny today, but {yesterday} was rainy.|Hôm nay nắng, nhưng hôm qua thì mưa.
closed|The bank is {closed} on Sundays.|Ngân hàng đóng cửa vào Chủ nhật.
doctor|If you are sick, go see a {doctor}.|Nếu ốm thì bạn đi gặp bác sĩ đi.
drink|You should {drink} water when it's hot.|Trời nóng thì bạn nên uống nước.
fish|There are five {fish} in this bowl.|Trong bể nhỏ này có năm con cá.
glad|We are {glad} to see you.|Bọn mình rất vui được gặp bạn.|happy
grow|Children {grow} very quickly.|Trẻ con lớn lên rất nhanh.
machine|This {machine} makes good coffee.|Cái máy này pha cà phê ngon.
sit|He is tired and wants to {sit} down.|Anh ấy mệt và muốn ngồi xuống.
trip|How was your {trip} to Japan?|Chuyến đi Nhật của bạn thế nào?|journey
carry|Can you help me {carry} these boxes?|Bạn giúp mình bê mấy cái hộp này được không?
Mrs.|{Mrs.} Lan and her husband have two sons.|Bà Lan và chồng có hai con trai.
spot|He can't find a parking {spot}.|Anh ấy không tìm được chỗ đỗ xe.
winter|It snows here every {winter}.|Mùa đông nào ở đây cũng có tuyết.
block|The kids made a house with toy {blocks}.|Bọn trẻ xếp ngôi nhà bằng những khối đồ chơi.
broken|We can't use this chair. It's {broken}.|Cái ghế này không dùng được. Nó bị hỏng rồi.
shop|There is a flower {shop} on our street.|Phố nhà mình có một cửa hàng hoa.|store
sick|He is {sick} and can't go to work.|Anh ấy bị ốm, không đi làm được.|ill
teacher|Our math {teacher} is very kind.|Giáo viên dạy toán của chúng mình rất hiền.
camera|She takes photos with an old {camera}.|Cô ấy chụp ảnh bằng một cái máy ảnh cũ.
hall|The school concert is in the big {hall}.|Buổi hòa nhạc của trường diễn ra trong hội trường lớn.
nine|Ten comes after {nine}.|Số mười đứng sau số chín.
pop|She sings {pop} songs, not opera.|~Cô ấy hát nhạc pop, không hát opera.
Saturday|{Saturday} and Sunday are the weekend.|Thứ Bảy và Chủ nhật là cuối tuần.
weather|How is the {weather} today? Is it raining?|Thời tiết hôm nay thế nào? Có mưa không?
activity|Swimming is a fun summer {activity}.|Bơi là một hoạt động mùa hè rất vui.
coffee|He drinks black {coffee} with no sugar.|Anh ấy uống cà phê đen không đường.
evening|We watch TV in the {evening} after dinner.|Buổi tối, ăn cơm xong nhà mình xem tivi.
interview|He has a job {interview} at two today.|Hai giờ chiều nay anh ấy có buổi phỏng vấn xin việc.
library|You can borrow books from the {library}.|Bạn có thể mượn sách ở thư viện.
fat|That cat eats too much. It's {fat}.|Con mèo đó ăn nhiều quá. Nó béo ú.
glass|The table is made of {glass}. Be careful!|Cái bàn làm bằng thủy tinh. Cẩn thận nhé!
ride|She can {ride} a horse.|Cô ấy biết cưỡi ngựa.
slow|This bus is so {slow}! Let's walk.|Xe buýt này chậm quá! Mình đi bộ đi.
speech|The king gave a long {speech}.|Nhà vua đọc một bài phát biểu dài.
tree|A bird is singing in that {tree}.|Có con chim đang hót trên cái cây kia.
wonderful|Thank you for a {wonderful} evening!|Cảm ơn bạn vì một buổi tối tuyệt vời!|great, lovely, amazing
airport|Our plane is late. We're still at the {airport}.|Máy bay trễ. Bọn mình vẫn ở sân bay.
begin|The movie will {begin} in five minutes.|Năm phút nữa phim sẽ bắt đầu.|start
bottom|My keys are at the {bottom} of my bag.|Chìa khóa của mình nằm dưới đáy túi.
everybody|Hello, {everybody}! Welcome to the show.|Xin chào mọi người! Chào mừng đến với chương trình.|everyone
famous|He is a {famous} actor. Everyone knows him.|Anh ấy là diễn viên nổi tiếng. Ai cũng biết.|well-known
partner|She and her business {partner} own two shops.|Cô ấy và đối tác kinh doanh có hai cửa hàng.
sad|Don't be {sad}. Give me a smile!|Đừng buồn nữa. Cười lên nào!|unhappy
wind|The {wind} blew my hat away.|Gió thổi bay mũ của mình rồi.
worry|Don't {worry}. Everything will be fine.|Đừng lo lắng. Mọi chuyện sẽ ổn thôi.
bus|Forty students go to school on this {bus}.|Bốn mươi học sinh đi học bằng xe buýt này.
mouth|Open your {mouth} and show me your teeth.|Bạn há miệng ra cho tôi xem răng nào.
owner|Who is the {owner} of this restaurant?|Ai là chủ của nhà hàng này?
smart|She is {smart} and learns very fast.|Cô ấy thông minh và học rất nhanh.|clever, intelligent
hill|There's a small house on top of the {hill}.|Trên đỉnh ngọn đồi có một căn nhà nhỏ.
rose|He gave her a red {rose}.|Anh ấy tặng cô ấy một bông hoa hồng đỏ.
seat|Is this {seat} free? May I sit here?|Chỗ ngồi này còn trống không? Mình ngồi được chứ?
animal|What {animal} has a very long neck?|Động vật nào có cái cổ rất dài?
memory|Grandpa is old, but his {memory} is good.|Ông già rồi nhưng trí nhớ vẫn tốt.
grade|She got a good {grade} in math.|Cô bé được điểm cao môn toán.|mark, score
Monday|On {Monday}, we go back to work.|Thứ Hai, chúng mình quay lại làm việc.
stone|The boy threw a {stone} into the river.|Cậu bé ném hòn đá xuống sông.|rock
window|Look out the {window}! It's snowing.|Nhìn ra cửa sổ kìa! Tuyết đang rơi.
bag|Put your books in your school {bag}.|Bạn cất sách vào cặp đi.
camp|Our summer {camp} is near a river.|Trại hè của bọn mình ở gần một con sông.
correct|Yes, your answer is {correct}. Good job!|Đúng rồi, câu trả lời của bạn chính xác. Giỏi lắm!|right
television|We bought a bigger {television} for the living room.|~Nhà mình mua tivi to hơn cho phòng khách.|tv
cat|The {cat} is playing with a mouse.|Con mèo đang vờn con chuột.
dinner|What's for {dinner} tonight, Mom?|Mẹ ơi, bữa tối nay có món gì?
gift|This watch is a birthday {gift} from Dad.|Cái đồng hồ này là món quà sinh nhật bố tặng.|present
birth|What is your date of {birth}?|Ngày sinh của bạn là ngày nào?
bridge|Walk over the {bridge} to the other side.|Bạn đi qua cây cầu để sang bờ bên kia.
copy|Please {copy} these words into your notebook.|Các bạn chép lại những từ này vào vở nhé.
dear|{Dear} Lan, how are you?|Lan thân mến, bạn khỏe không?
garden|Mom grows roses in our {garden}.|Mẹ trồng hoa hồng trong khu vườn nhà mình.
lucky|You won again! You are so {lucky}.|Bạn lại thắng rồi! Bạn may mắn thật.
apple|This green {apple} is not sweet.|Quả táo xanh này không ngọt.
birthday|Happy {birthday}! You're twenty today.|Chúc mừng sinh nhật! Hôm nay bạn hai mươi tuổi rồi.
dress|She wore a long red {dress} to the party.|Cô ấy mặc váy đầm đỏ dài đi dự tiệc.
horse|The farmer rides his {horse} to the field.|Bác nông dân cưỡi con ngựa ra đồng.
map|Can you find Vietnam on this {map}?|Bạn tìm được Việt Nam trên bản đồ này không?
busy|She is {busy} and can't talk now.|Cô ấy đang bận, chưa nói chuyện được.
conversation|We had a long {conversation} on the phone.|Bọn mình đã có một cuộc trò chuyện dài qua điện thoại.
corner|There's a chair in the {corner} of the room.|Có một cái ghế ở góc phòng.
driver|The bus {driver} stopped at the red light.|Bác tài xế xe buýt dừng lại khi gặp đèn đỏ.
# A1 6
farm|They have cows and pigs on their {farm}.|Trang trại của họ có bò và lợn.
file|Save the {file} before you turn off the computer.|~Lưu file lại trước khi tắt máy tính nhé.
fly|Birds can {fly}, but dogs can't.|Chim bay được, còn chó thì không.
surprise|Don't tell her about the party. It's a {surprise}.|Đừng kể cho cô ấy về bữa tiệc. Đó là điều bất ngờ đấy.
yours|This pen isn't mine. Is it {yours}?|Cây bút này không phải của mình. Của bạn à?
dry|It never rains here. The ground is so {dry}.|Ở đây chẳng bao giờ mưa. Mặt đất khô khốc.
lovely|Thank you for the {lovely} flowers!|Cảm ơn bạn vì những bông hoa đáng yêu!|beautiful
magazine|She reads a sports {magazine} every month.|Tháng nào cô ấy cũng đọc một cuốn tạp chí thể thao.
arm|He broke his {arm}, so he can't write.|Anh ấy gãy cánh tay nên không viết được.
excellent|She is an {excellent} student.|Cô ấy là một học sinh xuất sắc.
mountain|There is snow on top of the {mountain}.|Trên đỉnh ngọn núi có tuyết.
sport|Tennis is a {sport} for two or four players.|Quần vợt là môn thể thao cho hai hoặc bốn người.
tea|Do you want milk in your {tea}?|Bạn có muốn cho sữa vào trà không?
afternoon|Let's have lunch, then go swimming this {afternoon}.|Ăn trưa xong, buổi chiều mình đi bơi nhé.
clothes|Put your dirty {clothes} in this bag.|Bạn cho quần áo bẩn vào túi này nhé.
credit card|Can I pay with a {credit card}?|Mình trả bằng thẻ tín dụng được không?
mail|Is there any {mail} for me today?|Hôm nay có thư nào cho mình không?|post
mobile phone|Please turn off your {mobile phone} in the theater.|Vào rạp, bạn vui lòng tắt điện thoại di động.
pair|He bought a new {pair} of shoes.|Anh ấy mua một đôi giày mới.
plane|The {plane} is flying above the clouds.|Máy bay đang bay trên những đám mây.|airplane
prince|The {prince} will be king one day.|Một ngày nào đó hoàng tử sẽ thành vua.
quarter|He ate a {quarter} of the pizza.|Anh ấy ăn một phần tư cái pizza.
sky|There are no clouds in the {sky} today.|Hôm nay bầu trời không một gợn mây.
bear|A big brown {bear} lives in these mountains.|Có một con gấu nâu to sống ở vùng núi này.
boat|We went down the river in a small {boat}.|Chúng mình đi dọc sông trên một chiếc thuyền nhỏ.|ship
rain|Take your umbrella. I think it will {rain}.|Mang ô theo đi. Mình nghĩ trời sẽ mưa.
terrible|The food was {terrible}. We didn't eat it.|Đồ ăn kinh khủng quá. Bọn mình không ăn nổi.|awful, horrible
tired|After work, Dad is {tired} and wants to sleep.|Đi làm về, bố mệt và muốn ngủ.
warm|This coat will keep you {warm} in winter.|Cái áo khoác này giữ ấm cho bạn vào mùa đông.
afraid|Are you {afraid} of snakes?|Bạn có sợ rắn không?|scared
good afternoon|{Good afternoon}! It's two o'clock and time for class.|Chào buổi chiều! Hai giờ rồi, đến giờ học thôi.
moon|The {moon} is big and bright tonight.|Đêm nay mặt trăng to và sáng.
chair|Please sit on this {chair}.|Mời bạn ngồi cái ghế này.
expensive|Fifty dollars for a T-shirt? That's too {expensive}!|Năm mươi đô một cái áo thun? Đắt quá!
survey|We did a {survey} about food at school.|Bọn mình làm một cuộc khảo sát về đồ ăn ở trường.
writer|He is a famous {writer} of children's books.|Ông ấy là nhà văn nổi tiếng viết sách cho trẻ em.
yellow|Bananas are {yellow} when they are ready.|Chuối chín thì có màu vàng.
girlfriend|He is having dinner with his {girlfriend}.|Anh ấy đang ăn tối với bạn gái.
restaurant|Let's eat at the new Japanese {restaurant}.|Mình đi ăn ở nhà hàng Nhật mới mở đi.
shopping|We went {shopping} for clothes yesterday.|Hôm qua bọn mình đi mua sắm quần áo.
sugar|Do you take {sugar} in your coffee?|Bạn có cho đường vào cà phê không?
drama|She likes {drama}, but he likes funny movies.|Cô ấy thích phim chính kịch, còn anh ấy thích phim hài.
pool|This hotel has a {pool} for children.|Khách sạn này có hồ bơi cho trẻ em.
smoke|There is black {smoke} coming from that house.|Có khói đen bốc ra từ căn nhà kia.
teach|They {teach} English at a small school.|Họ dạy tiếng Anh ở một trường nhỏ.
angry|He is {angry} because you broke his phone.|Anh ấy tức giận vì bạn làm vỡ điện thoại của anh ấy.|mad
discuss|Let's {discuss} this problem at the meeting.|Mình thảo luận vấn đề này trong cuộc họp nhé.
everywhere|Her cat is always with her. It goes {everywhere}.|Con mèo luôn ở bên cô ấy, đi theo khắp nơi.
hole|There's a {hole} in my pocket.|Túi quần mình bị thủng một lỗ.
holiday|The winter {holidays} start in December.|Kỳ nghỉ đông bắt đầu vào tháng Mười Hai.|vacations
leg|He hurt his {leg} and can't walk.|Anh ấy bị đau chân, không đi được.
lunch|We eat {lunch} at twelve o'clock.|Chúng mình ăn bữa trưa lúc mười hai giờ.
milk|Babies drink {milk}, not coffee.|Em bé uống sữa, không uống cà phê.
snow|The {snow} on the ground is white.|Tuyết trên mặt đất trắng xóa.
actor|That {actor} is in a new movie.|Diễn viên đó đóng một phim mới.
cook|Can you {cook} rice?|Bạn biết nấu cơm không?
cute|Your little dog is so {cute}!|Chú chó nhỏ của bạn dễ thương quá!
kitchen|Mom is making soup in the {kitchen}.|Mẹ đang nấu súp trong nhà bếp.
quiet|Please be {quiet}. The baby is sleeping.|Giữ yên tĩnh nhé. Em bé đang ngủ.|silent
twenty|The bus ticket is {twenty} dollars.|Vé xe buýt giá hai mươi đô la.
fill|Please {fill} this bottle with water.|Bạn đổ đầy nước vào chai này giúp mình.
smile|{Smile}, please! I'm taking a photo.|Bạn mỉm cười nhé! Mình đang chụp ảnh đây.
strange|What's that {strange} noise?|Tiếng gì lạ thế nhỉ?|weird, odd
truck|He drives a big {truck} full of fruit.|Anh ấy lái chiếc xe tải lớn chở đầy trái cây.
bird|A little {bird} sings outside my window.|Một con chim nhỏ hót ngoài cửa sổ phòng mình.
bowl|He ate a big {bowl} of rice.|Anh ấy ăn một bát cơm to.
chicken|We have ten {chickens} on the farm.|Trang trại nhà mình có mười con gà.
false|Is this sentence true or {false}?|Câu này đúng hay sai?
meat|She doesn't eat {meat}, only vegetables.|Cô ấy không ăn thịt, chỉ ăn rau.
neck|Wear this around your {neck}. It's cold.|Quàng cái này quanh cổ đi. Trời lạnh đấy.
shirt|He wears a white {shirt} to the office.|Anh ấy mặc áo sơ mi trắng đi làm.
Tuesday|{Tuesday} is the day after Monday.|Thứ Ba là ngày sau thứ Hai.
orange|He ate an {orange} and drank some water.|Cậu ấy ăn một quả cam và uống chút nước.
Thursday|{Thursday} comes between Wednesday and Friday.|Thứ Năm nằm giữa thứ Tư và thứ Sáu.
breakfast|He has eggs for {breakfast} every morning.|Sáng nào anh ấy cũng ăn trứng vào bữa sáng.
bright|The sun is very {bright} today.|Hôm nay mặt trời rất sáng.
ticket|How much is a {ticket} to Hanoi?|Vé đi Hà Nội bao nhiêu tiền?
newspaper|Grandpa reads the {newspaper} every morning.|Sáng nào ông cũng đọc báo.
painting|Who made this beautiful {painting}?|Ai vẽ bức tranh đẹp này vậy?
row|Our seats are in the front {row}.|Chỗ của bọn mình ở hàng đầu.
bell|The school {bell} rings at eight.|Chuông trường reo lúc tám giờ.
boyfriend|She is going to the movies with her {boyfriend}.|Cô ấy sắp đi xem phim với bạn trai.
careful|Be {careful} with that knife!|Cẩn thận với con dao đó!
dollar|The book is only one {dollar}.|~Cuốn sách chỉ có một đô-la.
Wednesday|{Wednesday} is the day before Thursday.|Thứ Tư là ngày trước thứ Năm.
flag|The {flag} of Japan is red and white.|Lá cờ Nhật Bản màu đỏ và trắng.
guest|We have a {guest} for dinner tonight.|Tối nay nhà mình có khách đến ăn cơm.
kiss|Moms {kiss} their babies on the head.|Các mẹ hay hôn lên đầu con.
sentence|Write one {sentence} with this word.|Bạn viết một câu có từ này nhé.
bottle|Buy me a {bottle} of water, please.|Mua giúp mình một chai nước nhé.
cheese|This pizza has a lot of {cheese}.|Cái bánh pizza này có nhiều phô mai.
fruit|Apples and bananas are {fruit}.|Táo và chuối là trái cây.
item|There are five {items} on the shopping list.|Trong danh sách mua sắm có năm món.
parent|One {parent} must come to the school meeting.|Bố hoặc mẹ phải đến họp ở trường.
pleasure|Reading gives her a lot of {pleasure}.|Đọc sách mang lại cho cô ấy nhiều niềm vui.|joy
T-shirt|He is wearing jeans and a white {T-shirt}.|Anh ấy mặc quần bò và áo thun trắng.
tight|These jeans are too {tight}. I can't sit down.|Cái quần bò này chật quá. Mình không ngồi được.
yard|The dog is running around the {yard}.|Con chó đang chạy quanh sân.
anybody|Is {anybody} home? Hello?|Có ai ở nhà không? Xin chào?|anyone
basketball|He is tall and plays {basketball} very well.|Cậu ấy cao và chơi bóng rổ rất giỏi.
# A1 7
button|Push this {button} to turn it on.|Nhấn nút này để bật lên.
describe|Can you {describe} the man? Is he tall?|Bạn mô tả người đàn ông đó được không? Ông ấy cao không?
excuse|{Excuse} me, where is the station?|Xin lỗi, cho mình hỏi nhà ga ở đâu?
tool|You need a {tool} to fix this bike.|Bạn cần một dụng cụ để sửa chiếc xe đạp này.
turkey|A {turkey} is a big farm bird.|Gà tây là loài chim lớn nuôi ở trang trại.
circle|Draw a {circle}, then two eyes and a mouth.|Vẽ một hình tròn, rồi thêm hai mắt và cái miệng.
concert|The band is giving a {concert} in the park.|Ban nhạc sẽ có buổi hòa nhạc ở công viên.
dirty|Your shoes are {dirty}. Clean them, please.|Giày bạn bẩn rồi. Lau sạch đi nhé.
factory|This {factory} makes 200 cars a day.|Nhà máy này làm ra 200 ô tô mỗi ngày.
rice|People in Vietnam eat {rice} every day.|Người Việt Nam ăn cơm hằng ngày.
baseball|You need a bat and ball to play {baseball}.|Chơi bóng chày thì cần gậy và bóng.
bathroom|Dad is taking a shower in the {bathroom}.|Bố đang tắm vòi sen trong phòng tắm.
exciting|What an {exciting} game! We won by one point.|Trận đấu gay cấn quá! Đội mình thắng sát nút một điểm.
hide|The cat likes to {hide} under the bed.|Con mèo thích trốn dưới gầm giường.
sight|At ninety, Grandpa has good {sight}.|Ông chín mươi tuổi mà thị lực vẫn tốt.|eyesight, vision
sing|Birds {sing} early in the morning.|Chim hót từ sáng sớm.
bike|He goes to school by {bike}, not by bus.|Cậu ấy đi học bằng xe đạp, không đi xe buýt.|bicycle
cake|Mom always makes a chocolate {cake} on my birthday.|Sinh nhật mình, mẹ luôn làm bánh ngọt sô cô la.
contest|She won first place in the singing {contest}.|Cô ấy giành giải nhất cuộc thi hát.
hat|Wear a {hat}. The sun is hot today.|Đội mũ vào. Hôm nay nắng gắt lắm.
princess|The king's daughter is a {princess}.|Con gái của nhà vua là công chúa.
paint|Let's {paint} the wall blue.|Mình sơn bức tường màu xanh đi.
pink|Red and white make {pink}.|Màu đỏ pha với màu trắng ra màu hồng.
singer|The {singer} knows all the words to her songs.|Cô ca sĩ thuộc hết lời các bài hát của mình.
smoking|{Smoking} is bad for your health.|Hút thuốc có hại cho sức khỏe.
tall|He is very {tall} and plays basketball.|Anh ấy rất cao và chơi bóng rổ.
cap|He wears a baseball {cap} to school.|Cậu ấy đội mũ lưỡi trai đi học.
nose|You smell with your {nose}.|Bạn ngửi bằng mũi.
bread|He eats {bread} and butter for breakfast.|Bữa sáng anh ấy ăn bánh mì với bơ.
dancing|She loves music and {dancing}.|Cô ấy mê âm nhạc và nhảy múa.
engineer|The {engineer} is building a new bridge.|Người kỹ sư đang xây một cây cầu mới.
shoulder|A little bird is sitting on his {shoulder}.|Một con chim nhỏ đang đậu trên vai anh ấy.
shower|Turn off the water after your {shower}.|Tắm vòi sen xong nhớ tắt nước nhé.
tower|You can see the city from the {tower}.|Đứng trên tòa tháp, bạn nhìn thấy cả thành phố.
wheel|This car has a broken {wheel}.|Chiếc ô tô này bị hỏng một bánh xe.
celebrate|How do you {celebrate} your birthday?|Bạn tổ chức sinh nhật thế nào?
chocolate|This {chocolate} cake is dark and sweet.|~Bánh sô-cô-la này sẫm màu và ngọt.
repeat|Listen to the sentence and {repeat} it.|Bạn nghe câu này rồi nhắc lại nhé.
smell|There's a bad {smell} in the kitchen.|Trong bếp có mùi khó chịu.
topic|Today's {topic} is food around the world.|Chủ đề hôm nay là món ăn khắp thế giới.
guitar|He plays the {guitar} and sings.|~Anh ấy vừa chơi ghi-ta vừa hát.
meal|Dinner is the biggest {meal} of the day.|Bữa tối là bữa ăn lớn nhất trong ngày.
pants|He's wearing a black shirt and black {pants}.|Anh ấy mặc áo đen và quần đen.|trousers
pocket|Your phone is in your coat {pocket}.|Điện thoại của bạn ở trong túi áo khoác.
soccer|Kick the ball! We are playing {soccer}, not basketball.|Đá bóng đi! Mình đang chơi bóng đá, có phải bóng rổ đâu.|football
bone|The dog is eating a {bone}.|Con chó đang gặm một khúc xương.
everyday|Jeans and a T-shirt are my {everyday} clothes.|Quần bò và áo thun là đồ mình mặc hằng ngày.
fishing|Grandpa goes {fishing} at the river.|Ông đi câu cá ở sông.
ice cream|Eat your {ice cream} fast! It's hot today.|Ăn kem nhanh lên! Hôm nay nóng đấy.
lesson|Today's {lesson} is about animals.|Bài học hôm nay nói về động vật.
thin|This coat is too {thin} for winter.|Cái áo khoác này mỏng quá, không mặc mùa đông được.
bedroom|There are two beds in this {bedroom}.|Trong phòng ngủ này có hai cái giường.
carefully|Drive {carefully}. There's a lot of snow.|Lái xe cẩn thận nhé. Nhiều tuyết lắm.
cloud|That white {cloud} looks like a rabbit.|Đám mây trắng kia trông như con thỏ.
egg|She eats one {egg} for breakfast.|Bữa sáng cô ấy ăn một quả trứng.
thick|This dictionary is very {thick}.|Cuốn từ điển này dày lắm.
gray|A mouse is small and {gray}.|Con chuột nhỏ và có màu xám.
hungry|She is {hungry}, so she is making a sandwich.|Cô ấy đói nên đang làm bánh mì kẹp.
math|One and one is two. That's easy {math}.|Một cộng một là hai. Toán dễ mà.
Olympics|The {Olympics} come every four years.|Thế vận hội bốn năm tổ chức một lần.
palace|The king and his family live in a {palace}.|Nhà vua và gia đình sống trong cung điện.
pet|Dogs and cats are good {pets}.|Chó và mèo là thú cưng dễ mến.
temple|People come to this {temple} to pray.|Mọi người đến ngôi chùa này để cầu nguyện.
uncle|My mother's brother is my {uncle}.|Em trai của mẹ là cậu mình.
bath|The {bath} is full of hot water.|Bồn tắm đầy nước nóng.
ideal|This house is {ideal} for a big family.|Căn nhà này lý tưởng cho một gia đình đông người.
p.m.|We have dinner at seven {p.m.} every day.|Ngày nào nhà mình cũng ăn tối lúc bảy giờ tối.
boring|This movie is so {boring}. I want to sleep.|Phim này chán quá. Mình buồn ngủ rồi.
clock|The {clock} on the wall says nine.|Đồng hồ trên tường chỉ chín giờ.
desk|There is a computer on her {desk}.|Trên bàn làm việc của cô ấy có một cái máy tính.
ear|This dog has one white {ear}.|Con chó này có một tai màu trắng.
pizza|They ate a large cheese {pizza} together.|~Họ cùng nhau ăn một cái pizza phô mai cỡ lớn.
swimming|{Swimming} is a great sport in summer.|Bơi là môn thể thao tuyệt vời vào mùa hè.
worker|There are 300 {workers} in this factory.|Nhà máy này có 300 công nhân.
flower|He gave his mom a yellow {flower}.|Cậu bé tặng mẹ một bông hoa màu vàng.
ghost|Is there really a {ghost} in that house?|Trong căn nhà đó có ma thật à?
solve|Can you {solve} this math problem?|Bạn giải được bài toán này không?
ugly|This shirt is so {ugly}. Don't buy it.|Cái áo này xấu quá. Đừng mua.
cousin|Your uncle's son is your {cousin}.|Con trai của chú là anh em họ của bạn.
knife|Cut the bread with this {knife}.|Bạn lấy con dao này cắt bánh mì nhé.
mum|Happy birthday, {Mum}! Your cake is ready.|Chúc mừng sinh nhật mẹ! Bánh của mẹ xong rồi.|mom, mother
telephone|There's an old {telephone} on the hotel desk.|Trên quầy khách sạn có một cái điện thoại cũ.
butter|Put some {butter} on your bread.|Bạn phết chút bơ lên bánh mì đi.
nurse|The {nurse} at the hospital was very kind.|Cô y tá ở bệnh viện rất tốt bụng.
pray|They go to church to {pray}.|Họ đến nhà thờ để cầu nguyện.
vacation|We're going to the beach for our {vacation}.|Kỳ nghỉ này nhà mình đi biển.|holiday
arrive|What time does your plane {arrive}?|Máy bay của bạn mấy giờ đến nơi?
grass|The horses are eating {grass}.|Mấy con ngựa đang ăn cỏ.
pen|Write in blue {pen}, not pencil.|Viết bằng bút mực xanh, đừng dùng bút chì.
thirty|April has {thirty} days.|Tháng Tư có ba mươi ngày.
collect|They {collect} old toys and movie posters.|Họ sưu tầm đồ chơi cũ và áp phích phim.
introduce|Let me {introduce} my friend Lan.|Để mình giới thiệu bạn mình, Lan.
spell|How do you {spell} your name?|Tên bạn đánh vần thế nào?
coat|It's snowing. Put on your winter {coat}.|Tuyết đang rơi. Mặc áo khoác mùa đông vào.
juice|He drinks a glass of orange {juice}.|Anh ấy uống một ly nước cam.
tube|The paint is in a small {tube}.|Màu vẽ nằm trong một cái ống nhỏ.
a.m.|She gets up at six {a.m.} every day.|Ngày nào cô ấy cũng dậy lúc sáu giờ sáng.
reporter|The {reporter} is asking the singer some questions.|Phóng viên đang hỏi ca sĩ vài câu.
tennis|You play {tennis} with a small yellow ball.|~Tennis chơi bằng một quả bóng nhỏ màu vàng.
theater|The {theater} is showing a new play.|Nhà hát đang diễn một vở kịch mới.
# A1 8
twelve|A year has {twelve} months.|Một năm có mười hai tháng.
delicious|This soup is {delicious}! Can I have more?|Món súp này ngon quá! Cho mình thêm được không?
glasses|Grandma needs her {glasses} to read.|Bà cần kính mắt để đọc.
reader|She is a fast {reader}. One book a day!|Cô ấy là người đọc rất nhanh. Mỗi ngày một cuốn!
sum|The {sum} of two and three is five.|Tổng của hai và ba là năm.
elementary|She is in an {elementary} English class.|Cô ấy học lớp tiếng Anh sơ cấp.
knee|He can't run because his {knee} hurts.|Anh ấy không chạy được vì đau đầu gối.
jacket|He is wearing jeans and a black {jacket}.|Anh ấy mặc quần bò và áo khoác đen.
mouse|The cat is running after a {mouse}.|Con mèo đang đuổi theo một con chuột.
piano|There are black and white keys on a {piano}.|~Đàn piano có phím đen và phím trắng.
toilet|Excuse me, where is the {toilet}?|Xin lỗi, cho mình hỏi nhà vệ sinh ở đâu?
bat|A {bat} flies at night and sleeps all day.|Con dơi bay ban đêm và ngủ cả ngày.
tiger|A {tiger} is a big orange and black cat.|Hổ là một loài mèo lớn màu cam và đen.
toy|This {toy} car is for my little son.|Chiếc xe đồ chơi này là cho con trai nhỏ của mình.
beef|{Beef} is meat from a cow.|Thịt bò là thịt lấy từ con bò.
candy|Don't eat too much {candy}. It's all sugar.|Đừng ăn nhiều kẹo quá. Toàn đường thôi.
celebration|There's a big {celebration} for New Year's Day.|Ngày đầu năm mới có một lễ ăn mừng lớn.
fifty|This store has {fifty} kinds of cheese.|Cửa hàng này có năm mươi loại phô mai.
jet|The {jet} flies faster than other planes.|Máy bay phản lực bay nhanh hơn các máy bay khác.
opera|She sings {opera} at a big theater.|Cô ấy hát nhạc kịch ở một nhà hát lớn.
autumn|The leaves turn red and yellow in {autumn}.|Lá chuyển màu đỏ và vàng vào mùa thu.|fall
breathe|Fish can {breathe} in water.|Cá thở được dưới nước.
lion|The {lion} is the king of the animals.|Sư tử là vua của muôn loài.
poem|She wrote a short {poem} about the moon.|Cô ấy viết một bài thơ ngắn về mặt trăng.
rude|Don't be {rude} to your teacher.|Đừng thô lỗ với thầy cô.
grandfather|Her {grandfather} is eighty years old.|Ông cô ấy tám mươi tuổi.|grandpa, granddad
lazy|He is so {lazy}. He sleeps all day.|Anh ấy lười lắm, ngủ cả ngày.
shoe|One {shoe} is here. Where is the other one?|Một chiếc giày ở đây. Chiếc kia đâu rồi?
spy|The {spy} has three different names.|Điệp viên này có ba cái tên khác nhau.
brush|Clean your shoes with this {brush}.|Bạn lấy bàn chải này chà giày cho sạch nhé.
snake|A {snake} is long and has no legs.|Con rắn dài và không có chân.
suggestion|Thanks for the {suggestion}. We'll try that restaurant.|Cảm ơn lời gợi ý của bạn. Bọn mình sẽ thử nhà hàng đó.
swimming pool|The water in the {swimming pool} is warm.|Nước trong bể bơi ấm lắm.
handsome|The prince in this story is tall and {handsome}.|Chàng hoàng tử trong truyện này cao và đẹp trai.
leaf|A yellow {leaf} is on the ground.|Một chiếc lá vàng nằm trên mặt đất.
clever|What a {clever} dog! It can open doors.|Con chó lanh lợi quá! Nó biết mở cửa.|smart
dish|Please wash the {dishes} after dinner.|Ăn tối xong bạn rửa bát đĩa nhé.
scientist|The {scientist} is studying the stars.|Nhà khoa học đang nghiên cứu các ngôi sao.
forty|He is {forty}, and his son is ten.|Anh ấy bốn mươi tuổi, còn con trai thì mười tuổi.
beside|Come and sit {beside} me.|Lại đây ngồi bên cạnh mình đi.
corn|{Corn} is yellow, and chickens eat it.|Ngô màu vàng, gà hay ăn.
poster|There's a movie {poster} on her bedroom wall.|Trên tường phòng ngủ cô ấy có tấm áp phích phim.
sheep|The farmer has fifty {sheep} on the hill.|Bác nông dân có năm mươi con cừu trên đồi.
taxi|It's too far to walk. Let's take a {taxi}.|~Xa quá, không đi bộ được. Mình đi taxi đi.|cab
garbage|Please take out the {garbage}. It smells bad.|Bạn đổ rác giúp mình nhé. Có mùi rồi.|trash, rubbish
cinema|What movie is on at the {cinema}?|Rạp chiếu phim đang chiếu phim gì thế?|movie theater, theater
couch|Dad is sleeping on the {couch} again.|Bố lại ngủ trên ghế sofa rồi.
grammar|This sentence has bad {grammar}.|Câu này sai ngữ pháp.
rat|A {rat} is bigger than a mouse.|Chuột cống to hơn chuột nhắt.
aunt|My father's sister is my {aunt}.|Em gái của bố là cô mình.
ours|This is not their car. It's {ours}.|Đây không phải xe của họ. Của bọn mình đấy.
shy|He is {shy} and doesn't talk to new people.|Cậu ấy nhút nhát, không nói chuyện với người lạ.
sunshine|The garden is full of {sunshine} this morning.|Sáng nay khu vườn tràn ngập ánh nắng.
classroom|There are twenty desks in our {classroom}.|Lớp học của mình có hai mươi cái bàn.
farmer|The {farmer} gets up early to feed the cows.|Bác nông dân dậy sớm cho bò ăn.
salad|She made a {salad} with tomatoes and eggs.|~Cô ấy làm món salad cà chua và trứng.
soup|A bowl of hot {soup} is good in winter.|Mùa đông mà có bát súp nóng thì tuyệt.
awake|The baby is {awake} at two in the morning.|Hai giờ sáng rồi mà em bé vẫn thức.
blank|This page is {blank}. There are no words.|Trang này trống trơn, không có chữ nào.
cow|We get milk from a {cow}.|Chúng mình lấy sữa từ con bò.
fifteen|The next bus comes in {fifteen} minutes.|Mười lăm phút nữa có chuyến xe buýt tiếp theo.
grandmother|Her {grandmother} makes the best soup.|Bà cô ấy nấu súp ngon nhất.|grandma
hurry|{Hurry} up! We're going to miss the train.|Nhanh lên! Mình sắp lỡ tàu rồi.|rush
pig|That pink {pig} eats everything.|Con lợn hồng kia cái gì cũng ăn.
zoo|There are lions and bears at the {zoo}.|Ở sở thú có sư tử và gấu.
homework|Do your {homework} before you watch TV.|Làm bài tập về nhà xong rồi hẵng xem tivi.
sandwich|He had a cheese {sandwich} for lunch.|~Bữa trưa anh ấy ăn sandwich phô mai.
dining room|The family is eating in the {dining room}.|Cả nhà đang ăn trong phòng ăn.
eleven|Go to bed! It's {eleven} at night.|Đi ngủ đi! Mười một giờ đêm rồi.
jewelry|She wears a lot of gold {jewelry}.|Cô ấy đeo nhiều trang sức vàng.
drum|Little Nam is playing with his toy {drum}.|Bé Nam đang chơi cái trống đồ chơi.
grandma|{Grandma}, can you read me a story?|Bà ơi, bà đọc truyện cho cháu nhé?|grandmother, granny
potato|She is cutting a {potato} for the soup.|Cô ấy đang cắt khoai tây nấu súp.
bee|A {bee} is on that flower. Don't touch it!|Có con ong trên bông hoa kia. Đừng chạm vào!
cafe|They had coffee at a {cafe} near the park.|Họ uống cà phê ở một quán gần công viên.
jeans|He wears blue {jeans} every day.|~Ngày nào anh ấy cũng mặc quần jean xanh.
cartoon|Kids like this {cartoon} about a cat and mouse.|Trẻ con thích bộ phim hoạt hình về mèo và chuột này.
fairy|The {fairy} in the story can fly.|Nàng tiên trong truyện biết bay.
tooth|The baby has only one {tooth}.|Em bé mới có một cái răng.
bucket|He is carrying a {bucket} of water.|Anh ấy đang xách một xô nước.
burger|He wants a {burger} with cheese and tomato.|~Anh ấy muốn một cái burger có phô mai và cà chua.
cookie|Have a chocolate {cookie} with your milk.|Bạn ăn bánh quy sô cô la với sữa đi.|biscuit
monkey|The {monkey} is eating a banana in the tree.|Con khỉ đang ăn chuối trên cây.
sunny|It's {sunny} today. Let's go to the beach!|Hôm nay có nắng. Mình đi biển đi!
doll|The little girl is dressing her {doll}.|Bé gái đang mặc quần áo cho búp bê.
rabbit|A {rabbit} has long ears.|Con thỏ có đôi tai dài.
subway|In New York, he takes the {subway} to work.|Ở New York, anh ấy đi làm bằng tàu điện ngầm.
o'clock|The meeting begins at three {o'clock}.|Cuộc họp bắt đầu lúc ba giờ đúng.
cloth|She bought red {cloth} to make a dress.|Cô ấy mua vải đỏ để may váy.
paragraph|There are five sentences in this {paragraph}.|Đoạn văn này có năm câu.
dictionary|You can find new words in a {dictionary}.|Bạn có thể tra từ mới trong từ điển.
shelf|The books are on the top {shelf}.|Mấy cuốn sách nằm ở kệ trên cùng.
musician|The {musician} plays piano and guitar.|Người nhạc công chơi đàn piano và ghi ta.
banana|The monkey wants your {banana}.|Con khỉ muốn lấy quả chuối của bạn.
borrow|Can I {borrow} your pen for a minute?|Cho mình mượn bút một phút được không?
bean|There are red {beans} in this soup.|Trong món súp này có hạt đậu đỏ.
bicycle|A car has four wheels. A {bicycle} has two.|Ô tô có bốn bánh. Xe đạp có hai bánh.|bike
hers|This isn't his coat. It's {hers}.|Đây không phải áo khoác của anh ấy. Của cô ấy đấy.
skirt|She wears a white shirt and a blue {skirt}.|Cô ấy mặc áo sơ mi trắng và chân váy xanh.
lily|A {lily} is a big white flower.|Hoa loa kèn là một loài hoa to màu trắng.
# A1 9
pencil|Write in {pencil}, not pen.|Viết bằng bút chì, đừng viết bút mực.
sixteen|You must be {sixteen} to see this movie.|Bạn phải đủ mười sáu tuổi mới được xem phim này.
hobby|Her favorite {hobby} is taking photos.|Sở thích lớn nhất của cô ấy là chụp ảnh.
towel|Take a {towel} to the swimming pool.|Đi bơi thì mang theo khăn tắm nhé.
vegetable|A potato is a {vegetable}, not a fruit.|Khoai tây là rau củ, không phải trái cây.
butterfly|A yellow {butterfly} is flying over the flowers.|Một con bướm vàng đang bay trên những bông hoa.
sixty|One minute has {sixty} seconds.|Một phút có sáu mươi giây.
airplane|The {airplane} flies from Hanoi to Hue.|Chiếc máy bay bay từ Hà Nội vào Huế.|plane, aeroplane
hometown|He goes back to his {hometown} every New Year.|Năm mới nào anh ấy cũng về quê.
frog|The green {frog} jumped into the water.|Con ếch xanh nhảy xuống nước.
thirteen|She is {thirteen} and goes to a new school.|Cô bé mười ba tuổi và học trường mới.
umbrella|It's raining. Take an {umbrella} with you.|Trời đang mưa. Bạn mang ô theo đi.
fourteen|Two weeks is {fourteen} days.|Hai tuần là mười bốn ngày.
seventeen|There are {seventeen} floors in this building.|Tòa nhà này có mười bảy tầng.
tomato|A {tomato} is red and good in salad.|Cà chua màu đỏ, trộn rau ăn rất ngon.
volleyball|They play {volleyball} on the beach with their hands.|Họ chơi bóng chuyền bằng tay trên bãi biển.
ruler|Draw a straight line with your {ruler}.|Bạn lấy thước kẻ vẽ một đường thẳng nhé.
merry|{Merry} Christmas and Happy New Year!|Chúc Giáng sinh vui vẻ và năm mới hạnh phúc!
eighteen|In Vietnam, people can vote at {eighteen}.|Ở Việt Nam, mười tám tuổi là được bỏ phiếu.
ribbon|She has a red {ribbon} in her hair.|Cô ấy cài dải ruy băng đỏ trên tóc.
sofa|Three people can sit on this {sofa}.|~Ghế sofa này ngồi được ba người.|couch
grandpa|{Grandpa} and Grandma live on a farm.|Ông và bà sống ở một trang trại.|grandfather, granddad
picnic|Let's have a {picnic} in the park on Sunday.|Chủ nhật này mình đi dã ngoại ở công viên đi.
sailor|The {sailor} works on a big ship.|Người thủy thủ làm việc trên một con tàu lớn.
seventy|Grandpa is {seventy}, but he still runs every day.|Ông bảy mươi tuổi mà vẫn chạy bộ mỗi ngày.
supermarket|Mom buys food at the {supermarket} every week.|Tuần nào mẹ cũng mua đồ ăn ở siêu thị.|grocery store
eighty|My grandparents' house is {eighty} years old.|Nhà của ông bà mình đã được tám mươi năm.
notebook|Write the new words in your {notebook}.|Bạn viết từ mới vào vở nhé.
rainy|It's {rainy} today. Stay at home.|Hôm nay trời mưa. Ở nhà đi.
greet|{Greet} your guests at the door with a smile.|Bạn hãy mỉm cười chào khách ở cửa.
nationality|What is your {nationality}? Are you Japanese?|Quốc tịch của bạn là gì? Bạn là người Nhật à?
ninety|The movie is {ninety} minutes long.|Bộ phim dài chín mươi phút.
grape|She gave me one green {grape}.|Cô ấy cho mình một quả nho xanh.
haircut|Your hair is too long. You need a {haircut}.|Tóc bạn dài quá rồi. Đi cắt tóc thôi.
trousers|These {trousers} are too long for his legs.|Cái quần dài này dài quá so với chân anh ấy.|pants
yogurt|She has {yogurt} and fruit for breakfast.|Bữa sáng cô ấy ăn sữa chua với trái cây.
waiter|The {waiter} brought our food. He was very nice.|Anh bồi bàn mang đồ ăn ra. Anh ấy rất dễ mến.
nineteen|The hotel has {nineteen} rooms for guests.|Khách sạn có mười chín phòng cho khách.
waitress|The {waitress} brought our drinks. She was nice.|Cô bồi bàn mang đồ uống ra. Cô ấy dễ mến.
cloudy|It's {cloudy} today. We can't see the sun.|Hôm nay nhiều mây. Không nhìn thấy mặt trời.
kite|There's a lot of wind. Let's fly a {kite}!|Gió nhiều đấy. Mình thả diều đi!
vase|Put the flowers in this {vase}.|Bạn cắm hoa vào lọ này nhé.
interviewer|The {interviewer} asked me about my last job.|Người phỏng vấn hỏi mình về công việc trước.
foreigner|He is a {foreigner}, but he speaks Vietnamese well.|Anh ấy là người nước ngoài nhưng nói tiếng Việt giỏi.
snowy|It's cold and {snowy} in January.|Tháng Một trời lạnh và có tuyết.
biscuit|British people have a {biscuit} with their tea.|Người Anh hay ăn bánh quy khi uống trà.|cookie
hamburger|This {hamburger} has two pieces of meat.|~Cái hamburger này kẹp hai miếng thịt.
bookstore|She bought this dictionary at a {bookstore}.|Cô ấy mua cuốn từ điển này ở hiệu sách.|bookshop
apron|Dad wears an {apron} when he cooks.|Bố đeo tạp dề khi nấu ăn.
classmate|Nam is my {classmate}. We sit together at school.|Nam là bạn cùng lớp của mình. Bọn mình ngồi cạnh nhau.
foggy|It's {foggy}. We can't see the bridge.|Trời có sương mù. Không nhìn thấy cây cầu.
grandparent|Every child here came with a {grandparent}.|Trẻ nào ở đây cũng đi cùng ông hoặc bà.
character|This {character} in the story is a cat.|Nhân vật này trong truyện là một con mèo.
coach|The soccer {coach} talks to his players.|Huấn luyện viên bóng đá nói chuyện với các cầu thủ.
healthy|Eat vegetables and run every day to stay {healthy}.|Ăn rau và chạy bộ mỗi ngày để khỏe mạnh.
pollution|Too many cars make a lot of {pollution}.|Quá nhiều ô tô gây ra nhiều ô nhiễm.
# A2 1
as|The bus left just {as} we got there.|Xe buýt chạy đúng khi bọn mình vừa đến nơi.
so|It is {so} hot that nobody goes outside.|Trời nóng đến mức chẳng ai ra ngoài.
out of|Take your hands {out of} your pockets.|Bỏ tay ra khỏi túi đi.
no one|We knocked, but {no one} was home.|Chúng mình gõ cửa nhưng không ai ở nhà.|nobody
over|The game is {over}. Let's go home.|Trận đấu kết thúc rồi. Mình về thôi.
being|Every human {being} needs love.|Con người ai cũng cần tình yêu thương.
make-up|She keeps her {make-up} in a small bag.|Cô ấy để đồ trang điểm trong một cái túi nhỏ.
while|Someone called you {while} you were sleeping.|Có người gọi cho bạn trong khi bạn đang ngủ.
such|Don't say {such} things to a child.|Đừng nói những điều như vậy với trẻ con.
use|This old phone has only one {use}: making calls.|Cái điện thoại cũ này chỉ có một công dụng là gọi điện.
used|A new car is expensive. Buy a {used} one.|Xe mới đắt lắm. Mua xe đã qua sử dụng đi.
part|The best {part} of the trip was the food.|Phần hay nhất của chuyến đi là đồ ăn.
during|Please don't use your phone {during} the movie.|Đừng dùng điện thoại trong lúc xem phim nhé.
next to|The bank is right {next to} the post office.|Ngân hàng ở ngay bên cạnh bưu điện.
without|He drinks his coffee {without} milk or sugar.|Anh ấy uống cà phê không có sữa, không đường.
against|Many people are {against} the new law.|Nhiều người chống lại luật mới.
show|Her favorite TV {show} is on at eight.|Chương trình cô ấy thích nhất chiếu lúc tám giờ.
ever|Have you {ever} eaten snake meat?|Bạn đã từng ăn thịt rắn chưa?
might|He said he {might} be late.|Anh ấy nói có thể sẽ đến muộn.|may, could
company|The {company} has two hundred workers.|Công ty có hai trăm nhân viên.
few|He is new here and has {few} friends.|Anh ấy mới đến nên có ít bạn.
set|We bought a {set} of six glasses.|Nhà mình mua một bộ sáu cái ly.
thought|She sat there, lost in {thought}.|Cô ấy ngồi đó, chìm trong suy nghĩ.
however|The hotel is cheap. {However}, it is very clean.|Khách sạn rẻ. Tuy nhiên, nó rất sạch.
system|The school has a new computer {system}.|Trường có một hệ thống máy tính mới.
enough|Is there {enough} food for everyone?|Có đủ thức ăn cho mọi người không?
mean|Don't be {mean} to your little brother.|Đừng xấu tính với em trai như thế.
power|This small car has a lot of {power}.|Chiếc xe nhỏ này có sức mạnh đáng nể.
national|He plays for the {national} soccer team.|Anh ấy chơi cho đội tuyển bóng đá quốc gia.
actually|He looks young, but he's {actually} fifty.|Anh ấy trông trẻ, nhưng thật ra đã năm mươi.|really
first name|Her {first name} is Lan. What's her last name?|Tên cô ấy là Lan. Còn họ là gì?
less|Eat {less} sugar and more vegetables.|Ăn ít đường hơn và nhiều rau hơn nhé.
country|Vietnam is a long, thin {country}.|Việt Nam là một đất nước dài và hẹp.|nation
area|There are many restaurants in this {area}.|Khu vực này có nhiều nhà hàng.|region
good-looking|All the girls think he's {good-looking}.|Cô gái nào cũng thấy anh ấy ưa nhìn.
law|Driving without a license is against the {law}.|Lái xe không có bằng là phạm luật.
whole|He ate the {whole} pizza by himself.|Anh ấy ăn một mình hết toàn bộ cái bánh pizza.|entire
kind|He is {kind} and always helps old people.|Anh ấy tử tế, lúc nào cũng giúp người già.|nice
within|The doctor will see you {within} ten minutes.|Bác sĩ sẽ khám cho bạn trong vòng mười phút nữa.
high school|She is seventeen and still in {high school}.|Cô ấy mười bảy tuổi, vẫn đang học cấp ba.
local|We ate at a small {local} restaurant.|Chúng mình ăn ở một quán nhỏ của người địa phương.
court|He must go to {court} and tell the truth.|Anh ta phải ra tòa và nói sự thật.
fact|It's a {fact} that the earth is round.|Trái đất hình tròn là một sự thật.
single|There wasn't a {single} cloud in the sky.|Trên trời không có lấy một đám mây.
control|It's hard to {control} a car on ice.|Rất khó kiểm soát ô tô trên băng.
death|The {death} of her dog made her very sad.|Cái chết của chú chó khiến cô ấy rất buồn.
south|Birds fly {south} for the winter.|Chim bay về phía nam để tránh đông.
lost|We're {lost}. Do you have a map?|Bọn mình bị lạc rồi. Bạn có bản đồ không?
several|She has been to Japan {several} times.|Cô ấy đã đến Nhật vài lần.
university|He is studying law at a {university} in Hanoi.|Anh ấy học luật ở một trường đại học tại Hà Nội.
air|Open the window and let in some fresh {air}.|Mở cửa sổ cho không khí trong lành vào đi.
bit|Can I have a {bit} of sugar, please?|Cho mình xin một chút đường được không?
probably|He isn't here. He's {probably} still at work.|Anh ấy không ở đây. Có lẽ vẫn đang ở chỗ làm.|likely
understand|Sorry, I don't {understand} this question.|Xin lỗi, mình không hiểu câu hỏi này.
international|English is an {international} language.|Tiếng Anh là một ngôn ngữ quốc tế.
possible|Is it {possible} to change my ticket?|Mình có thể đổi vé được không?
human|A dog can smell better than a {human}.|Chó ngửi giỏi hơn con người.
north|Hanoi is in the {north} of Vietnam.|Hà Nội nằm ở phía bắc Việt Nam.
low|The price is {low}, so many people buy it.|Giá thấp nên nhiều người mua.
million|Over eight {million} people live in this city.|Hơn tám triệu người sống ở thành phố này.
police|Someone stole my bike! Call the {police}!|Có người lấy trộm xe đạp của mình! Gọi cảnh sát đi!
deal|The two companies made a {deal} yesterday.|Hôm qua hai công ty đã đạt được thỏa thuận.
rather|It was a {rather} boring movie.|Đó là một bộ phim khá chán.|quite, pretty, fairly
report|He has to finish the sales {report} by Friday.|Anh ấy phải xong báo cáo bán hàng trước thứ Sáu.
third|March is the {third} month of the year.|Tháng Ba là tháng thứ ba trong năm.
among|She found her photo {among} the old letters.|Cô ấy tìm thấy bức ảnh của mình giữa những lá thư cũ.
further|The station is {further} than I thought.|Nhà ga xa hơn mình nghĩ.
myself|Nobody helped me. I did it all {myself}.|Không ai giúp cả. Chính mình tự làm hết.
act|We must {act} now, before it's too late.|Mình phải hành động ngay, trước khi quá muộn.
although|{Although} it was raining, they went for a walk.|Mặc dù trời mưa, họ vẫn đi dạo.|though
major|Traffic is a {major} problem in big cities.|Giao thông là vấn đề lớn ở các thành phố lớn.
right-hand|In America, people drive on the {right-hand} side.|Ở Mỹ, người ta lái xe ở bên phải.
well-known|He is a {well-known} writer in Vietnam.|Ông ấy là nhà văn nổi tiếng ở Việt Nam.|famous
market|Mom buys fresh fish at the {market}.|Mẹ mua cá tươi ngoài chợ.
political|The two countries have {political} problems.|Hai nước đang có vấn đề về chính trị.
quite|The test was {quite} easy. I finished early.|Bài kiểm tra khá dễ. Mình làm xong sớm.|rather, pretty, fairly
west|The sun goes down in the {west}.|Mặt trời lặn ở phía tây.
education|A good {education} can change your life.|Một nền giáo dục tốt có thể thay đổi cuộc đời bạn.
final|This is my {final} answer.|Đây là câu trả lời cuối cùng của mình.
chance|Please give me one more {chance}.|Cho mình thêm một cơ hội nữa đi.|opportunity
across|She swam {across} the river.|Cô ấy bơi ngang qua sông.
clear|The rules are {clear}. Everyone understands them.|Nội quy rất rõ ràng. Ai cũng hiểu.
himself|Did Nam paint this {himself}?|Chính Nam tự vẽ bức này à?
video game|He plays the same {video game} every night.|Tối nào cậu ấy cũng chơi cùng một trò chơi điện tử.
cost|How much does this jacket {cost}?|Cái áo khoác này giá bao nhiêu?
road|This {road} goes from the village to the sea.|Con đường này đi từ làng ra biển.|street
force|The {force} of the wind broke the window.|Sức gió làm vỡ cửa sổ.
issue|Clean water is an important {issue} in this village.|Nước sạch là một vấn đề quan trọng ở ngôi làng này.|problem
running|{Running} every morning keeps her fit.|Việc chạy bộ mỗi sáng giúp cô ấy khỏe mạnh.
space|There isn't enough {space} for a big sofa.|Không đủ không gian để đặt ghế sofa lớn.
shot|The first {shot} hit the window, not him.|Phát bắn đầu tiên trúng cửa sổ, không trúng anh ấy.
account|She opened a bank {account} yesterday.|Hôm qua cô ấy mở một tài khoản ngân hàng.
especially|He loves fruit, {especially} bananas.|Anh ấy mê trái cây, đặc biệt là chuối.
include|Does the price {include} breakfast?|Giá này có bao gồm bữa sáng không?
position|This map shows the {position} of each island.|Bản đồ này cho biết vị trí của từng hòn đảo.
similar|My phone is {similar} to yours, but older.|Điện thoại của mình tương tự cái của bạn, nhưng cũ hơn.
common|Colds are very {common} in winter.|Cảm lạnh rất phổ biến vào mùa đông.
film|We saw a good {film} at the cinema.|Bọn mình xem một bộ phim hay ở rạp.|movie
left-hand|People in London drive on the {left-hand} side.|Người ở London lái xe ở bên trái.
likely|Look at those clouds! Rain is {likely} today.|Nhìn đám mây kia! Hôm nay nhiều khả năng sẽ mưa.
# A2 2
military|He wore a {military} uniform and carried a gun.|Anh ấy mặc quân phục và mang súng.
perfect|Nobody is {perfect}. We all make mistakes.|Không ai hoàn hảo cả. Ai cũng có lúc sai.
center|There's a big lake in the {center} of town.|Ở trung tâm thị trấn có một cái hồ lớn.|middle
couple|Can you wait a {couple} of minutes?|Bạn đợi một vài phút được không?
dead|These flowers need water. They're almost {dead}.|Mấy bông hoa này cần nước. Chúng gần chết rồi.
online|She buys her clothes {online}, not in stores.|Cô ấy mua quần áo trực tuyến, không mua ở cửa hàng.
private|Don't read her letters. They're {private}.|Đừng đọc thư của cô ấy. Đó là chuyện riêng tư.
return|He left in May and will {return} in June.|Anh ấy đi hồi tháng Năm và sẽ trở về vào tháng Sáu.
sense|Dogs have a great {sense} of smell.|Chó có khứu giác rất tốt.
view|Our room has a beautiful {view} of the sea.|Phòng của mình nhìn ra quang cảnh biển rất đẹp.
break|You look tired. Let's take a {break}.|Trông bạn mệt rồi. Nghỉ giải lao chút đi.
member|Every {member} of the club has a card.|Thành viên nào của câu lạc bộ cũng có thẻ.
training|New workers get two weeks of {training}.|Nhân viên mới được đào tạo hai tuần.
finally|After three hours, the bus {finally} came.|Sau ba tiếng, cuối cùng xe buýt cũng đến.|at last
interest|He shows no {interest} in sports.|Anh ấy chẳng tỏ ra quan tâm gì đến thể thao.
society|Teachers are important in our {society}.|Giáo viên rất quan trọng trong xã hội chúng ta.
average|The {average} age of the players is twenty.|Tuổi trung bình của các cầu thủ là hai mươi.
certain|It is almost {certain} that it will rain.|Gần như chắc chắn là trời sẽ mưa.|sure
east|The sun comes up in the {east}.|Mặt trời mọc ở phía đông.
medical|She needs {medical} help. Call a doctor!|Cô ấy cần trợ giúp y tế. Gọi bác sĩ đi!
original|This is a copy. Where is the {original} painting?|Đây là bản sao. Bức tranh gốc ở đâu?
themselves|They painted the whole house {themselves}.|Chính họ tự sơn cả căn nhà.
director|The {director} of the company retired last month.|Giám đốc công ty nghỉ hưu tháng trước.
exactly|It's {exactly} twelve o'clock.|Bây giờ chính xác là mười hai giờ.|precisely
provide|The hotel will {provide} towels and soap.|Khách sạn sẽ cung cấp khăn tắm và xà phòng.
value|The {value} of this house is going up.|Giá trị của căn nhà này đang tăng.
follow|{Follow} me. I know the way.|Đi theo mình. Mình biết đường.
official|English is the {official} language of many countries.|Tiếng Anh là ngôn ngữ chính thức của nhiều nước.
production|Car {production} went down last year.|Năm ngoái việc sản xuất ô tô giảm.
rate|The birth {rate} in Japan is very low.|Tỉ lệ sinh ở Nhật rất thấp.
stuff|Whose {stuff} is all over the floor?|Đồ đạc của ai mà vứt đầy sàn thế này?
whatever|It's your birthday. Order {whatever} you want.|Hôm nay sinh nhật bạn. Bạn cứ gọi bất cứ thứ gì bạn thích.|anything
forward|Take one step {forward}, please.|Bạn bước lên phía trước một bước nhé.
hey|{Hey}, Nam! Over here!|Này, Nam! Ở đây này!
range|These shoes are not in our price {range}.|Đôi giày này không nằm trong phạm vi giá của bọn mình.
trade|{Trade} between the two countries is growing.|Thương mại giữa hai nước đang phát triển.
attention|Please pay {attention} to the teacher.|Các bạn chú ý nghe thầy cô nhé.
natural|This juice is {natural}. There's no added sugar.|Nước ép này tự nhiên, không thêm đường.
post office|She went to the {post office} to buy stamps.|Cô ấy ra bưu điện mua tem.
send|Can you {send} me the photos by email?|Bạn gửi ảnh cho mình qua email được không?
style|I like her {style}. She always looks great.|Mình thích phong cách của cô ấy. Lúc nào cô ấy cũng đẹp.
blood|There's {blood} on your hand! Are you OK?|Tay bạn có máu kìa! Bạn có sao không?
complete|The list isn't {complete}. One name is missing.|Danh sách chưa đầy đủ. Còn thiếu một cái tên.
itself|The door closed by {itself}.|Cánh cửa tự nó đóng lại.
oil|Put a little {oil} in the pan first.|Cho một chút dầu vào chảo trước.
title|Write the {title} at the top of the page.|Bạn viết tiêu đề ở đầu trang nhé.
attack|Lions usually {attack} weak animals.|Sư tử thường tấn công những con vật yếu.
perhaps|She isn't answering. {Perhaps} she's busy.|Cô ấy không trả lời. Có lẽ cô ấy đang bận.|maybe
release|The band will {release} a new song soon.|Ban nhạc sắp phát hành bài hát mới.
situation|What would you do in this {situation}?|Trong tình huống này bạn sẽ làm gì?
website|The museum's {website} has a list of prices.|~Trang web của bảo tàng có bảng giá.
continue|The rain will {continue} until tomorrow.|Mưa sẽ tiếp tục đến ngày mai.
lose|Don't {lose} your keys again!|Đừng làm mất chìa khóa nữa đấy!
seem|You {seem} a little worried today.|Hôm nay trông bạn có vẻ hơi lo.|look
simple|The answer is {simple}: sleep more.|Câu trả lời rất đơn giản: ngủ nhiều hơn.|easy
simply|It's not a bad book. It's {simply} too long.|Sách không dở. Đơn giản là nó quá dài.
staff|All the {staff} at this hotel speak English.|Toàn bộ nhân viên khách sạn này nói được tiếng Anh.
crazy|Swimming in this cold weather? That's {crazy}!|Trời lạnh thế này mà đi bơi? Điên rồ thật!
daily|A {daily} walk is good for old people.|Đi bộ hằng ngày tốt cho người già.
die|Plants {die} without water.|Không có nước thì cây chết.
figure|The sales {figure} for May is very good.|Con số doanh thu của tháng Năm rất tốt.
modern|The old town has some {modern} buildings now.|Khu phố cổ giờ có vài tòa nhà hiện đại.
popular|Soccer is the most {popular} sport in Vietnam.|Bóng đá là môn thể thao phổ biến nhất ở Việt Nam.
safe|Is it {safe} to swim here?|Bơi ở đây có an toàn không?
voice|He has a deep, warm {voice} on the phone.|Trên điện thoại, giọng nói của anh ấy trầm ấm.
writing|{Writing} is harder than reading for many students.|Với nhiều học sinh, việc viết khó hơn đọc.
earth|The {earth} moves around the sun.|Trái đất quay quanh mặt trời.
success|Hard work is the key to {success}.|Chăm chỉ là chìa khóa của sự thành công.
base|These classes give students a strong {base} in math.|Các lớp này cho học sinh nền tảng toán vững chắc.
mark|She got the highest {mark} on the test.|Cô ấy được điểm số cao nhất trong bài kiểm tra.|grade, score
missing|One page of this book is {missing}.|Cuốn sách này bị mất một trang.
pass|We {pass} a big church on the way home.|Trên đường về nhà, mình đi qua một nhà thờ lớn.
professional|He is a {professional} tennis player.|Anh ấy là tay vợt chuyên nghiệp.
truth|Are you lying? Tell me the {truth}.|Bạn đang nói dối à? Nói thật cho mình biết đi.
recent|This is a {recent} photo. We took it yesterday.|Đây là ảnh gần đây. Bọn mình mới chụp hôm qua.
main course|After the soup, our {main course} was fish.|Sau món súp, món chính của bọn mình là cá.
married|They got {married} in a small church.|Họ kết hôn ở một nhà thờ nhỏ.
response|I sent three emails but got no {response}.|Mình gửi ba email mà không nhận được phản hồi nào.|reply, answer
rock|He sat on a big {rock} by the river.|Anh ấy ngồi trên tảng đá lớn bên sông.|stone
shall|I {shall} always remember this day.|Mình sẽ luôn nhớ ngày này.|will
specific|Can you be more {specific}? Which day?|Bạn nói cụ thể hơn được không? Ngày nào?
century|One {century} is a hundred years.|Một thế kỷ là một trăm năm.
create|The new factory will {create} many jobs.|Nhà máy mới sẽ tạo ra nhiều việc làm.
except|The museum is open every day {except} Monday.|Bảo tàng mở cửa mọi ngày ngoại trừ thứ Hai.
recently|She {recently} moved to a new apartment.|Gần đây cô ấy chuyển đến một căn hộ mới.
track|Don't walk on the train {track}!|Đừng đi trên đường ray!
weight|He lost {weight} because he ran every day.|Anh ấy giảm cân nhờ chạy bộ mỗi ngày.
addition|This room is a new {addition} to the house.|Phòng này là phần mới xây thêm vào ngôi nhà.
ahead|Go straight {ahead}, then turn left.|Đi thẳng về phía trước rồi rẽ trái.
allow|Does your boss {allow} you to work at home?|Sếp có cho phép bạn làm việc ở nhà không?|let
association|She works for an {association} of writers.|Cô ấy làm việc cho một hiệp hội nhà văn.
capital|Hanoi is the {capital} of Vietnam.|Hà Nội là thủ đô của Việt Nam.
committee|There are seven people on the school {committee}.|Ủy ban của trường có bảy người.
double|The price is now {double} what it was.|Giá bây giờ gấp đôi trước đây.
expect|Don't {expect} too much from him.|Đừng mong đợi quá nhiều ở anh ấy.
gas|We need to stop. The car needs {gas}.|Mình phải dừng lại. Xe cần đổ xăng.|gasoline, petrol
half-price|Tickets for children are {half-price}: five dollars, not ten.|Vé trẻ em giảm nửa giá: năm đô, không phải mười đô.
normal|It's {normal} to feel nervous before a test.|Lo lắng trước khi thi là chuyện bình thường.
population|This town has a {population} of ten thousand.|Thị trấn này có dân số mười nghìn người.
pressure|He is under a lot of {pressure} at work.|Anh ấy đang chịu nhiều áp lực công việc.
# A2 3
text|Send me a {text} when you get home.|Về đến nhà thì gửi tin nhắn cho mình nhé.|message, text message
beginning|We were late and missed the {beginning}.|Bọn mình đến muộn nên lỡ phần đầu.|start
certainly|She works so hard. She will {certainly} pass.|Cô ấy học chăm thế. Chắc chắn sẽ đỗ.|definitely, surely
credit|The bank gives {credit} to small companies.|Ngân hàng cấp tín dụng cho các công ty nhỏ.
female|A cow is a {female} animal.|Bò cái là con vật giống cái.
nearly|It's {nearly} midnight. Go to bed!|Gần nửa đêm rồi. Đi ngủ thôi!|almost
speed|Drive at a safe {speed} near the school.|Lái xe với tốc độ an toàn khi ở gần trường học.
consider|You should {consider} the price before you buy.|Trước khi mua, bạn nên cân nhắc giá cả.
contact|Please {contact} me by phone or email.|Bạn liên lạc với mình qua điện thoại hoặc email nhé.
drop|A {drop} of rain fell on my nose.|Một giọt mưa rơi trúng mũi mình.
tour|We took a two-hour {tour} of the old city.|Chúng mình đi tham quan phố cổ hai tiếng.
additional|There's an {additional} fee for a second bag.|Mang túi thứ hai thì phải trả thêm phí.|extra
beyond|The price is {beyond} what we can pay.|Giá đó vượt quá khả năng của chúng mình.
car park|British drivers leave their cars in a {car park}.|Tài xế người Anh để xe trong bãi đỗ xe.
extra|Bring an {extra} pen, just in case.|Mang thêm một cây bút, phòng khi cần.|additional, another
nature|She loves {nature}: trees, rivers, and animals.|Cô ấy yêu thiên nhiên: cây cối, sông ngòi, động vật.
quick|Can I ask you a {quick} question?|Mình hỏi nhanh một câu được không?
significant|There's a {significant} difference between the two prices.|Có sự chênh lệch đáng kể giữa hai mức giá.
episode|The last {episode} of the show was sad.|Tập phim cuối cùng của loạt phim đó rất buồn.
manager|The food was cold, so he called the {manager}.|Đồ ăn nguội nên anh ấy gọi người quản lý.
scene|The first {scene} of the movie is in Paris.|Cảnh phim đầu tiên diễn ra ở Paris.
statement|The company made a {statement} to the newspapers.|Công ty đưa ra lời tuyên bố với báo chí.
ability|Birds have the {ability} to fly.|Chim có khả năng bay.
gun|The police officer has a {gun}.|Viên cảnh sát có một khẩu súng.
knowledge|He has a good {knowledge} of history.|Anh ấy có kiến thức lịch sử rất tốt.
search|The police will {search} for the lost child.|Cảnh sát sẽ tìm kiếm đứa trẻ bị lạc.
wide|The river is {wide}. We need a boat.|Con sông rộng. Mình cần có thuyền.
author|Who is the {author} of this book?|Tác giả của cuốn sách này là ai?
developed|Japan is a {developed} country.|Nhật Bản là một nước phát triển.
fear|She has a {fear} of flying.|Cô ấy có nỗi sợ đi máy bay.
fit|He runs every day, so he is very {fit}.|Ngày nào anh ấy cũng chạy bộ nên rất khỏe mạnh, cân đối.
material|Wood is a good {material} for making tables.|Gỗ là vật liệu tốt để làm bàn.
nobody|The room was empty. {Nobody} was there.|Căn phòng trống trơn. Không ai ở đó cả.|no one
product|This {product} is made in Vietnam.|Sản phẩm này được làm tại Việt Nam.
regular|{Regular} exercise is good for your heart.|Tập thể dục đều đặn tốt cho tim.
secretary|His {secretary} answers all his phone calls.|Thư ký của ông ấy nghe mọi cuộc điện thoại.
unit|An hour is a {unit} of time.|Giờ là một đơn vị thời gian.
anymore|He doesn't live here {anymore}.|Anh ấy không sống ở đây nữa.
degree|She has a {degree} in computer science.|Cô ấy có bằng ngành khoa học máy tính.
fast food|Don't eat too much {fast food}. It's not healthy.|Đừng ăn quá nhiều đồ ăn nhanh. Không tốt cho sức khỏe đâu.
image|The {image} on this old TV isn't clear.|Hình ảnh trên chiếc tivi cũ này không rõ.
opinion|In my {opinion}, this movie is too long.|Theo ý kiến của mình, phim này dài quá.
physical|Building houses is hard {physical} work.|Xây nhà là công việc thể chất nặng nhọc.
seriously|He takes his job very {seriously}.|Anh ấy làm việc rất nghiêm túc.
worst|That was the {worst} movie of the year.|Đó là bộ phim tệ nhất trong năm.
clearly|Please speak slowly and {clearly}.|Bạn nói chậm và rõ ràng nhé.
effort|Learning a language takes time and {effort}.|Học một ngôn ngữ cần thời gian và nỗ lực.
impact|One good teacher can have a big {impact}.|Một giáo viên giỏi có thể tạo ra tác động lớn.
lack|The plants died because of a {lack} of water.|Mấy cái cây chết vì thiếu nước.
latest|Do you have the {latest} news?|Bạn có tin tức mới nhất không?
senior|After ten years, he became a {senior} manager.|Sau mười năm, anh ấy trở thành quản lý cấp cao.
anyway|It was raining, but we went out {anyway}.|Trời mưa, nhưng dù sao bọn mình vẫn ra ngoài.
competition|Twelve singers are in the {competition}.|Có mười hai ca sĩ tham gia cuộc thi.
direct|Is there a {direct} flight to London?|Có chuyến bay trực tiếp đến London không?
easily|She is very smart and learns {easily}.|Cô ấy rất thông minh nên học dễ dàng.
necessary|You don't need a tie. It isn't {necessary}.|Bạn khỏi đeo cà vạt. Không cần thiết đâu.
doubt|There is no {doubt} that he's the best.|Không nghi ngờ gì nữa, anh ấy giỏi nhất.
notice|Did you {notice} her new haircut?|Bạn có để ý kiểu tóc mới của cô ấy không?
basic|He only knows a few {basic} words in Chinese.|Anh ấy chỉ biết vài từ tiếng Trung cơ bản.
captain|The {captain} of the soccer team is number ten.|Đội trưởng đội bóng đá mang áo số mười.
explain|Can you {explain} this grammar rule to me?|Bạn giải thích quy tắc ngữ pháp này cho mình được không?
fully|The hotel is {fully} booked tonight.|Tối nay khách sạn đã kín phòng hoàn toàn.
plant|Put this {plant} near the window. It needs sun.|Đặt cái cây này gần cửa sổ. Nó cần nắng.
worse|The weather today is {worse} than yesterday.|Thời tiết hôm nay tệ hơn hôm qua.
award|He won an {award} for best actor.|Anh ấy giành giải thưởng diễn viên xuất sắc nhất.
challenge|Climbing this mountain is a real {challenge}.|Leo ngọn núi này là một thử thách thật sự.
nation|The whole {nation} watched the final game.|Cả quốc gia theo dõi trận chung kết.|country
purpose|What is the {purpose} of your visit?|Mục đích chuyến thăm của bạn là gì?
agency|The travel {agency} booked our flights and hotel.|Công ty đại lý du lịch đặt vé máy bay và khách sạn cho bọn mình.
avoid|Leave early to {avoid} the traffic.|Đi sớm để tránh kẹt xe.
coast|They live in a small town on the {coast}.|Họ sống ở một thị trấn nhỏ ven bờ biển.
drug|This {drug} helps people sleep.|Loại thuốc này giúp người ta dễ ngủ.|medicine
meaning|What's the {meaning} of this word?|Ý nghĩa của từ này là gì?
therefore|He was sick and {therefore} missed the test.|Anh ấy ốm, vì vậy đã lỡ bài kiểm tra.
truly|This is a {truly} beautiful place.|Đây thật sự là một nơi rất đẹp.|really
condition|The car is old but in good {condition}.|Chiếc xe cũ nhưng tình trạng còn tốt.
flight|Our {flight} to Japan leaves at midnight.|Chuyến bay đi Nhật của bọn mình cất cánh lúc nửa đêm.
freedom|The bird flew out of the window to {freedom}.|Con chim bay qua cửa sổ, tìm đến tự do.
heat|The {heat} from the fire kept us warm.|Hơi nóng từ đống lửa giữ ấm cho bọn mình.
murder|The {murder} of the king shocked everyone.|Vụ giết nhà vua khiến ai cũng sốc.
queen|This country has a {queen}, not a king.|Đất nước này có nữ hoàng, không có vua.
walking|{Walking} is good exercise for old people.|Việc đi bộ là bài tập tốt cho người già.
accept|Do you {accept} credit cards here?|Ở đây có chấp nhận thẻ tín dụng không?
appear|The moon will {appear} from behind the clouds.|Mặt trăng sẽ xuất hiện từ sau đám mây.
attempt|He passed the driving test on his first {attempt}.|Anh ấy thi bằng lái đỗ ngay lần thử đầu tiên.|try
police officer|A {police officer} stopped the car.|Một viên cảnh sát chặn chiếc xe lại.|policeman, cop
powerful|The king was rich and {powerful}.|Nhà vua giàu có và quyền lực.
receive|Did you {receive} my letter last week?|Tuần trước bạn có nhận được thư của mình không?|get
royal|The {royal} family lives in a palace.|Gia đình hoàng gia sống trong cung điện.
screen|My phone {screen} is broken.|Màn hình điện thoại của mình bị vỡ.
serve|They {serve} breakfast from six to ten.|Họ phục vụ bữa sáng từ sáu đến mười giờ.
traffic|The {traffic} is terrible at five o'clock.|Năm giờ chiều giao thông khủng khiếp lắm.
whom|To {whom} should I send this letter?|Mình nên gửi lá thư này cho ai?
police station|They took the thief to the {police station}.|Họ đưa tên trộm về đồn cảnh sát.
solution|We talked for hours and found a {solution}.|Bọn mình bàn hàng giờ và tìm ra giải pháp.
square|A chess board has a {square} shape.|Bàn cờ có hình vuông.
structure|We learned about the {structure} of the body.|Bọn mình học về cấu trúc của cơ thể.
traditional|They wear {traditional} clothes on their wedding day.|Họ mặc trang phục truyền thống trong ngày cưới.
twice|She brushes her teeth {twice} a day.|Cô ấy đánh răng hai lần một ngày.
cent|There are 100 {cents} in a dollar.|~Một đô-la có 100 cent.
# A2 4
lake|They go fishing on the {lake} in summer.|Mùa hè họ đi câu cá trên hồ.
mostly|The guests were {mostly} young people.|Khách phần lớn là người trẻ.|mainly
remain|Only two tickets {remain}. Buy them now!|Chỉ còn lại hai vé. Mua ngay đi!
scale|The {scale} of the problem surprised everyone.|Quy mô của vấn đề khiến ai cũng bất ngờ.|size
separate|The boys and girls sleep in {separate} rooms.|Con trai và con gái ngủ ở phòng riêng biệt.
wedding|She wore a long white dress at her {wedding}.|Cô ấy mặc váy trắng dài trong đám cưới.
fashion|She reads magazines about clothes and {fashion}.|Cô ấy đọc tạp chí về quần áo và thời trang.
feature|The best {feature} of this phone is its camera.|Đặc điểm hay nhất của điện thoại này là máy ảnh.
generation|The younger {generation} loves this music.|Thế hệ trẻ mê loại nhạc này.
metal|Gold is a yellow {metal}.|Vàng là một kim loại màu vàng.
pull|Don't push the door. {Pull} it.|Đừng đẩy cửa. Kéo đi.
target|Our {target} is to sell 100 cars this month.|Mục tiêu của bọn mình là bán 100 xe tháng này.|goal, aim
village|Only fifty families live in this small {village}.|Ngôi làng nhỏ này chỉ có năm mươi gia đình.
agent|The travel {agent} found us a cheap flight.|Nhân viên đại lý du lịch tìm cho bọn mình chuyến bay rẻ.
apply|You can {apply} for this job online.|Bạn có thể nộp đơn xin việc này qua mạng.
department store|This {department store} sells clothes, toys, and food.|Cửa hàng bách hóa này bán quần áo, đồ chơi và thức ăn.
enter|Please knock before you {enter} the room.|Bạn gõ cửa trước khi đi vào phòng nhé.
ring|She wears a gold {ring} on her left hand.|Cô ấy đeo chiếc nhẫn vàng ở tay trái.
silver|Gold is more expensive than {silver}.|Vàng đắt hơn bạc.
adult|One ticket for an {adult} and two for children.|Một vé người lớn và hai vé trẻ em.
apparently|{Apparently}, they're getting married next month.|Nghe nói tháng sau họ cưới.
chairman|The {chairman} opened the meeting at nine.|Chủ tịch khai mạc cuộc họp lúc chín giờ.
method|This is a new {method} of teaching English.|Đây là một phương pháp dạy tiếng Anh mới.
somebody|{Somebody} left a bag on the bus.|Ai đó để quên túi trên xe buýt.|someone
strength|Exercise gives your arms and legs more {strength}.|Tập thể dục giúp tay chân bạn có thêm sức mạnh.
wild|Lions are {wild} animals, not pets.|Sư tử là động vật hoang dã, không phải thú cưng.
winner|There can be only one {winner} in this game.|Trò chơi này chỉ có một người thắng cuộc.
dangerous|It's {dangerous} to drive too fast.|Lái xe quá nhanh rất nguy hiểm.
extremely|It's {extremely} hot in the desert.|Sa mạc vô cùng nóng.
indeed|He is a very good teacher {indeed}.|Thầy ấy quả thật là một giáo viên rất giỏi.
negative|He is so {negative}. He hates everything.|Anh ấy tiêu cực quá. Cái gì cũng ghét.
trouble|He's in {trouble} with the police again.|Anh ta lại gặp rắc rối với cảnh sát.
advantage|Being tall is an {advantage} in basketball.|Cao là một lợi thế khi chơi bóng rổ.
apart|Our houses are only two streets {apart}.|Nhà bọn mình chỉ cách xa nhau hai con phố.
decide|Red or blue? I can't {decide}.|Đỏ hay xanh? Mình không quyết định được.
herself|She made this dress {herself}.|Chính cô ấy may chiếc váy này.
impossible|It's {impossible} to live without water.|Không thể sống mà không có nước.
wood|This table is made of {wood}.|Cái bàn này làm bằng gỗ.
background|The photo has a blue {background}.|Bức ảnh có nền màu xanh.
host|The {host} welcomed all the guests at the door.|Chủ nhà đón tất cả khách ở cửa.
labor|The cost of {labor} is high in this city.|Chi phí lao động ở thành phố này cao.
possibly|This is {possibly} the oldest house in town.|Đây có lẽ là ngôi nhà cổ nhất thị trấn.|probably, perhaps, maybe
alive|The fish is still {alive}. Put it in water!|Con cá vẫn còn sống. Thả nó vào nước đi!
boss|My {boss} wants the report by five.|Sếp mình cần báo cáo trước năm giờ.
magic|The fairy used {magic} to help the girl.|Nàng tiên dùng phép thuật giúp cô gái.
request|The hotel said yes to our {request}.|Khách sạn đồng ý với yêu cầu của bọn mình.
beauty|People come here for the {beauty} of the lake.|Người ta đến đây vì vẻ đẹp của cái hồ.
bus stop|Wait for me at the {bus stop}.|Đợi mình ở trạm xe buýt nhé.
develop|Children {develop} very fast in the first year.|Trẻ phát triển rất nhanh trong năm đầu.
frank|Let me be {frank}: your plan is bad.|Mình nói thẳng thắn nhé: kế hoạch của bạn dở.
raise|{Raise} your hand if you have a question.|Ai có câu hỏi thì giơ tay lên.|put up
roll|The ball began to {roll} down the hill.|Quả bóng bắt đầu lăn xuống đồi.
sitting room|British families watch TV in the {sitting room}.|Các gia đình Anh xem tivi ở phòng khách.
sports center|He plays basketball at the {sports center}.|Anh ấy chơi bóng rổ ở trung tâm thể thao.
youth|Grandpa was a great dancer in his {youth}.|Thời tuổi trẻ, ông nhảy rất giỏi.
forever|Wait for me. I won't be gone {forever}.|Chờ mình nhé. Mình đâu có đi mãi mãi.
mad|Mom got {mad} because we broke the vase.|Mẹ tức giận vì bọn mình làm vỡ lọ hoa.|angry
somewhere|My keys are {somewhere} in this room.|Chìa khóa của mình ở đâu đó trong phòng này.
strategy|The coach has a new {strategy} for the game.|Huấn luyện viên có chiến lược mới cho trận đấu.
web|You can find anything on the {web} today.|Ngày nay tìm gì trên mạng cũng có.|internet, net
wine|Would you like red {wine} or white?|Bạn muốn uống rượu vang đỏ hay trắng?
bay|From the beach you can see the whole {bay}.|Từ bãi biển, bạn nhìn thấy cả vịnh.
description|He gave the police a {description} of the thief.|Anh ấy mô tả tên trộm cho cảnh sát.
exist|Do ghosts really {exist}?|Ma có thật sự tồn tại không?
guard|There's a {guard} at the bank door.|Có một người bảo vệ ở cửa ngân hàng.
shoot|Don't {shoot}! I don't have a gun!|Đừng bắn! Tôi không có súng!
traffic light|Stop when the {traffic light} turns red.|Khi đèn giao thông chuyển đỏ thì dừng lại.
assistant|The manager's {assistant} books his flights.|Trợ lý của quản lý đặt vé máy bay cho ông ấy.
classic|It's a {classic} film from 1950.|Đó là một bộ phim kinh điển từ năm 1950.
electric|{Electric} cars don't need gas.|Ô tô chạy bằng điện không cần xăng.
emergency|Call this number in an {emergency}.|Gọi số này khi có tình huống khẩn cấp.
ill|She's {ill} and staying in bed today.|Cô ấy ốm nên hôm nay nằm nghỉ trên giường.|sick
plenty|Don't hurry. We have {plenty} of time.|Đừng vội. Mình còn dư dả thời gian.
proper|You need {proper} shoes to climb a mountain.|Leo núi thì cần giày phù hợp.
shape|The cookies are in the {shape} of a star.|Bánh quy có hình dạng ngôi sao.
toward|The dog ran {toward} me and jumped up.|Con chó chạy về phía mình rồi nhảy lên.|towards
useful|This map is very {useful} for tourists.|Bản đồ này rất hữu ích cho khách du lịch.
valley|A river runs through the {valley} between the mountains.|Một dòng sông chảy qua thung lũng giữa các ngọn núi.
zone|This is a no-parking {zone}.|Đây là khu vực cấm đỗ xe.
accident|There was a car {accident} on this road.|Đã có một vụ tai nạn ô tô trên con đường này.
advanced|This class is for {advanced} students, not beginners.|Lớp này dành cho học viên trình độ nâng cao, không phải người mới bắt đầu.
anywhere|You can sit {anywhere} you like.|Bạn ngồi bất cứ đâu cũng được.
cheap|Only two dollars? That's so {cheap}!|Chỉ hai đô thôi à? Rẻ quá!
discussion|We had a long {discussion} about money.|Bọn mình có một cuộc thảo luận dài về tiền bạc.
fantastic|The show was {fantastic}! We loved it.|Buổi diễn tuyệt vời lắm! Bọn mình mê luôn.|great, wonderful, amazing
hundred|Ten times ten is one {hundred}.|Mười nhân mười là một trăm.
museum|You can see old paintings at this {museum}.|Bạn có thể xem tranh cổ ở bảo tàng này.
path|A small {path} goes through the forest.|Một con đường nhỏ chạy xuyên qua khu rừng.
promise|I {promise} I won't tell anyone.|Mình hứa sẽ không kể cho ai.
beer|He drank a cold {beer} after work.|Tan làm, anh ấy uống một cốc bia lạnh.
crowd|There was a big {crowd} at the concert.|Có một đám đông lớn ở buổi hòa nhạc.
forest|Bears live deep in the {forest}.|Gấu sống sâu trong khu rừng.|woods
intelligence|Everyone talks about the {intelligence} of these dogs.|Ai cũng nói về trí thông minh của mấy con chó này.
suit|He wears a black {suit} and tie to work.|Anh ấy mặc bộ com-lê đen và đeo cà vạt đi làm.
text message|She sent him a {text message} at midnight.|Nửa đêm cô ấy gửi cho anh ấy một tin nhắn.|text, message
appearance|He changed his {appearance} with a new haircut.|Anh ấy thay đổi vẻ ngoài bằng kiểu tóc mới.
behavior|The teacher was angry about his bad {behavior}.|Cô giáo giận vì cách cư xử tệ của cậu ấy.
honor|It is an {honor} to meet you, sir.|Thưa ông, được gặp ông là một vinh dự.
native|Our English teacher is a {native} speaker.|Giáo viên tiếng Anh của bọn mình là người bản xứ.
ray|A {ray} of sunshine came through the window.|Một tia nắng chiếu qua cửa sổ.
# A2 5
ancient|These {ancient} walls are 2,000 years old.|Những bức tường cổ xưa này đã 2.000 năm tuổi.
capital letter|Start every sentence with a {capital letter}.|Bắt đầu mỗi câu bằng một chữ viết hoa.
communication|Good {communication} is important in a team.|Giao tiếp tốt rất quan trọng trong một đội.
ending|The movie has a happy {ending}.|Bộ phim có phần kết có hậu.
express|It's hard for him to {express} his feelings.|Anh ấy khó bày tỏ cảm xúc của mình.
hero|He saved ten people. He's a {hero}!|Anh ấy cứu mười người. Đúng là anh hùng!
joke|He told a {joke}, but nobody laughed.|Anh ấy kể một câu nói đùa mà chẳng ai cười.
soft|This bed is so {soft} and comfortable.|Cái giường này mềm và thoải mái quá.
surprised|We were {surprised} to see snow in April.|Bọn mình ngạc nhiên khi thấy tuyết vào tháng Tư.
appropriate|Jeans aren't {appropriate} for a wedding.|Mặc quần bò đi đám cưới thì không phù hợp.
golden|The king wore a {golden} crown.|Nhà vua đội vương miện bằng vàng.
mistake|You made a {mistake}. Two and two is four.|Bạn mắc lỗi rồi. Hai cộng hai là bốn.|error
scientific|This is a {scientific} study of sleep.|Đây là một nghiên cứu khoa học về giấc ngủ.
comfortable|These shoes are very {comfortable} for walking.|Đôi giày này đi bộ rất thoải mái.
concern|Money is our main {concern} this year.|Tiền là mối lo chính của bọn mình năm nay.
perform|The band will {perform} at eight tonight.|Tối nay ban nhạc sẽ biểu diễn lúc tám giờ.
storm|The {storm} last night brought strong wind and rain.|Cơn bão đêm qua mang theo gió mạnh và mưa.
strike|The bus drivers are on {strike} for more money.|Tài xế xe buýt đang đình công đòi tăng lương.
weak|He was sick for a week and feels {weak}.|Anh ấy ốm cả tuần nên thấy người yếu.
apartment|Their {apartment} has two bedrooms and a kitchen.|Căn hộ của họ có hai phòng ngủ và một bếp.
chain|The dog has a heavy {chain} around its neck.|Con chó đeo dây xích nặng quanh cổ.
chapter|Read the first {chapter} of the book tonight.|Tối nay đọc chương đầu tiên của cuốn sách nhé.
journey|It was a long {journey} across the desert.|Đó là một hành trình dài băng qua sa mạc.|trip
task|Your first {task} is to clean the kitchen.|Nhiệm vụ đầu tiên của bạn là dọn bếp.
argument|They had an {argument} about money.|Họ có một cuộc tranh cãi về tiền bạc.
escape|The bird wants to {escape} through the window.|Con chim muốn trốn thoát qua cửa sổ.
fault|I'm sorry. It was my {fault}.|Mình xin lỗi. Đó là lỗi của mình.
temperature|The {temperature} today is 35 degrees.|Nhiệt độ hôm nay là 35 độ.
thousand|Ten hundreds make a {thousand}.|Mười trăm là một nghìn.
basically|These two phones are {basically} the same.|Hai chiếc điện thoại này về cơ bản là giống nhau.
besides|{Besides} English, she speaks French and Chinese.|Ngoài tiếng Anh ra, cô ấy nói được tiếng Pháp và tiếng Trung.
context|You can guess a new word from its {context}.|Bạn có thể đoán từ mới dựa vào ngữ cảnh.
display|There's a {display} of old cars at the museum.|Ở bảo tàng có trưng bày xe hơi cổ.
slowly|He walks {slowly} because his leg hurts.|Anh ấy đi chậm rãi vì đau chân.
stadium|Forty thousand fans came to the {stadium}.|Bốn mươi nghìn người hâm mộ đến sân vận động.
editor|The {editor} found two mistakes in my story.|Biên tập viên tìm ra hai lỗi trong truyện của mình.
kingdom|The king loves the people of his {kingdom}.|Nhà vua yêu thương người dân trong vương quốc.
opposite|They sat on {opposite} sides of the table.|Họ ngồi ở hai phía đối diện của cái bàn.
ourselves|We painted the house by {ourselves}.|Bọn mình tự sơn nhà.
unfortunately|{Unfortunately}, all the tickets are gone.|Tiếc là vé hết sạch rồi.|sadly
usual|He sat in his {usual} seat by the window.|Anh ấy ngồi chỗ thường lệ bên cửa sổ.
wave|A big {wave} hit our boat.|Một con sóng lớn đánh vào thuyền của bọn mình.
bus station|Buses to Hanoi leave from this {bus station}.|Xe đi Hà Nội xuất phát từ bến xe buýt này.
fail|If your plan {fails}, try again.|Nếu kế hoạch thất bại thì thử lại.
familiar|Your face looks {familiar}. Do I know you?|Mặt bạn quen quen. Mình có quen nhau không?
ID|Show your {ID} at the front desk, please.|Bạn cho xem giấy tờ tùy thân ở quầy lễ tân nhé.
perfectly|The dress fits her {perfectly}.|Cái váy vừa vặn hoàn hảo với cô ấy.
seek|Many people {seek} work in big cities.|Nhiều người tìm kiếm việc làm ở thành phố lớn.
educational|This game is fun and {educational} for kids.|Trò chơi này vừa vui vừa có tính giáo dục cho trẻ.
entertainment|There's no TV or other {entertainment} here.|Ở đây không có tivi hay hình thức giải trí nào khác.
mainly|Cows eat {mainly} grass.|Bò chủ yếu ăn cỏ.|mostly
salt|This soup needs a little more {salt}.|Món súp này cần thêm chút muối.
armed|Two {armed} men robbed the bank.|Hai người đàn ông có vũ trang cướp ngân hàng.
danger|The animals in this forest are in {danger}.|Động vật trong khu rừng này đang gặp nguy hiểm.
empty|The bottle is {empty}. There's no water left.|Cái chai rỗng. Không còn nước nữa.
gender|What is the {gender} of the baby?|Giới tính của em bé là gì?
singing|{Singing} and dancing are her favorite hobbies.|Ca hát và nhảy múa là sở thích của cô ấy.
web page|This {web page} loads very slowly.|~Trang web này tải rất chậm.
admit|He won't {admit} that he was wrong.|Anh ta không chịu thừa nhận là mình sai.
branch|The bank has a {branch} near my office.|Ngân hàng có một chi nhánh gần văn phòng mình.
drawing|This pencil {drawing} of a horse is beautiful.|Bức vẽ con ngựa bằng bút chì này đẹp quá.
favor|Can you do me a {favor}, please?|Bạn giúp mình một việc được không?
frame|The photo is in a wooden {frame}.|Bức ảnh nằm trong khung gỗ.
independence|Vietnam celebrates its {independence} on September 2.|Việt Nam kỷ niệm ngày độc lập vào mùng 2 tháng 9.
load|The truck carries a heavy {load} of stones.|Xe tải chở một khối đá nặng.
represent|She will {represent} our school at the contest.|Cô ấy sẽ đại diện cho trường mình ở cuộc thi.
achieve|She worked hard to {achieve} her goal.|Cô ấy làm việc chăm chỉ để đạt được mục tiêu.
chemical|A {chemical} factory polluted the river.|Một nhà máy hóa chất làm ô nhiễm dòng sông.
detail|He told us every {detail} of his trip.|Anh ấy kể cho bọn mình từng chi tiết của chuyến đi.
diet|A healthy {diet} includes a lot of vegetables.|Chế độ ăn lành mạnh có nhiều rau.
lane|Slow cars should stay in the right {lane}.|Xe chạy chậm nên đi ở làn bên phải.
prefer|Which do you {prefer}, tea or coffee?|Bạn thích gì hơn, trà hay cà phê?
unlike|{Unlike} his brother, he is very quiet.|Không giống anh trai, cậu ấy rất ít nói.
weekly|Our team has a {weekly} meeting on Mondays.|Đội bọn mình có cuộc họp hàng tuần vào thứ Hai.
crown|The queen wears a gold {crown} on her head.|Nữ hoàng đội vương miện vàng trên đầu.
golf|In {golf}, you hit a small white ball.|~Chơi golf thì đánh một quả bóng nhỏ màu trắng.
importance|Teachers talk about the {importance} of reading.|Giáo viên nói về tầm quan trọng của việc đọc.
brilliant|What a {brilliant} idea! You're so smart.|Ý tưởng xuất sắc quá! Bạn thông minh thật.
digital camera|A {digital camera} doesn't need film.|Máy ảnh kỹ thuật số không cần phim.
error|There's an {error} in this computer program.|Chương trình máy tính này có lỗi.|mistake
expression|This {expression} means "good luck".|Cách diễn đạt này có nghĩa là "chúc may mắn".
joy|Her children bring her a lot of {joy}.|Các con mang lại cho cô ấy rất nhiều niềm vui.|happiness, pleasure
manner|She spoke in a quiet and polite {manner}.|Cô ấy nói năng theo cách nhỏ nhẹ và lịch sự.
personality|Everyone likes him because of his warm {personality}.|Ai cũng quý anh ấy vì tính cách ấm áp.
plate|Put the cake on a clean {plate}.|Đặt bánh lên một cái đĩa sạch.
prepare|It takes an hour to {prepare} dinner.|Mất một tiếng để chuẩn bị bữa tối.
roof|The cat is sleeping on the {roof}.|Con mèo đang ngủ trên mái nhà.
tour guide|Our {tour guide} told us about the temple.|Hướng dẫn viên du lịch kể cho bọn mình nghe về ngôi đền.|guide
advertising|He works in {advertising} for a big company.|Anh ấy làm trong ngành quảng cáo cho một công ty lớn.
heavily|He was breathing {heavily} after the long run.|Chạy một quãng dài xong, anh ấy thở nặng nề.
manage|She can {manage} a team of thirty people.|Cô ấy quản lý được một đội ba mươi người.
wet|It rained, and now my shoes are {wet}.|Trời mưa, giờ giày mình ướt hết rồi.
widely|English is {widely} used around the world.|Tiếng Anh được dùng rộng rãi trên khắp thế giới.
anniversary|Today is our wedding {anniversary}. We married in 2010.|Hôm nay là ngày kỷ niệm ngày cưới. Bọn mình cưới năm 2010.
attractive|The town is {attractive} to tourists.|Thị trấn này hấp dẫn khách du lịch.
hardly|It's so dark. I can {hardly} see you.|Tối quá. Mình hầu như không nhìn thấy bạn.
PC|He plays games on his {PC} at home.|Anh ấy chơi trò chơi trên máy tính cá nhân ở nhà.
raw|Don't eat that chicken! It's still {raw}.|Đừng ăn thịt gà đó! Nó vẫn còn sống.
sample|Would you like to try a free {sample}?|Bạn có muốn dùng mẫu thử miễn phí không?
unknown|This singer was {unknown} before 2020.|Trước năm 2020, ca sĩ này không được biết đến.
# A2 6
automatically|The doors open {automatically} when you walk up.|Cửa tự động mở khi bạn bước đến.
battery|My phone needs a new {battery}.|Điện thoại của mình cần thay pin mới.
chest|Put your hand on your {chest}, over your heart.|Đặt tay lên ngực, chỗ trái tim.
destroy|The fire will {destroy} the whole forest.|Đám cháy sẽ phá hủy cả khu rừng.
license|You need a {license} to drive a car.|Lái ô tô thì phải có bằng.
pilot|The {pilot} can fly three kinds of planes.|Phi công này lái được ba loại máy bay.
principal|The {principal} reason for the change is money.|Lý do chính của sự thay đổi là tiền.|main
regularly|He exercises {regularly}, three times a week.|Anh ấy tập thể dục đều đặn, ba lần một tuần.
survive|Did anyone {survive} the car accident?|Có ai sống sót sau vụ tai nạn ô tô không?
campus|Most students live on the university {campus}.|Hầu hết sinh viên sống trong khuôn viên trường đại học.
fee|There is a small {fee} to enter the park.|Vào công viên phải trả một khoản lệ phí nhỏ.
lock|Don't forget to {lock} the door at night.|Buổi tối đừng quên khóa cửa.
musical|Do you play a {musical} instrument?|Bạn có chơi nhạc cụ nào không?
organized|Her desk is very clean and {organized}.|Bàn của cô ấy rất sạch và ngăn nắp.
plastic|Please don't use {plastic} bags.|Đừng dùng túi nhựa nhé.
tie|He wears a shirt and {tie} to the office.|Anh ấy mặc sơ mi, đeo cà vạt đi làm.
wealth|Health is more important than {wealth}.|Sức khỏe quan trọng hơn sự giàu có.|money
wise|Grandpa is old and {wise}. Listen to him.|Ông già cả và khôn ngoan. Hãy nghe lời ông.
aged|The club is for children {aged} six to ten.|Câu lạc bộ dành cho trẻ ở độ tuổi sáu đến mười.
fairly|The room is {fairly} big, but not very big.|Căn phòng khá rộng, nhưng không rộng lắm.|quite, rather, pretty
inner|The {inner} part of this fruit is white.|Phần bên trong của quả này màu trắng.
operate|Do you know how to {operate} this machine?|Bạn có biết vận hành cái máy này không?
permission|You need your parents' {permission} to go.|Bạn cần có sự cho phép của bố mẹ mới được đi.
reply|She didn't {reply} to my email.|Cô ấy không trả lời email của mình.|respond
bush|A rabbit is hiding behind the {bush}.|Một con thỏ đang trốn sau bụi cây.
highway|Cars go very fast on the {highway}.|Xe chạy rất nhanh trên đường cao tốc.|freeway
inch|One {inch} is about 2.5 centimeters.|~Một inch dài khoảng 2,5 xăng-ti-mét.
junior|He's only a {junior} manager, not the boss.|Anh ấy chỉ là quản lý cấp dưới, không phải sếp.
pride|He talks about his daughter with {pride}.|Ông ấy nói về con gái với niềm tự hào.
shop assistant|The {shop assistant} helped me find my size.|Nhân viên bán hàng giúp mình tìm đúng cỡ.
speaker|The next {speaker} will talk about health.|Người nói tiếp theo sẽ nói về sức khỏe.
tone|Don't use that {tone} of voice with me!|Đừng dùng giọng điệu đó với mình!
earn|How much do you {earn} in a month?|Một tháng bạn kiếm được bao nhiêu?|make
rush|Don't {rush} your homework. Take your time.|Đừng làm bài tập vội. Cứ từ từ thôi.|hurry
soft drink|Cola is a very popular {soft drink}.|Cola là loại nước ngọt rất được ưa thích.
trick|Use this {trick} to remember new words easily.|Bạn dùng mẹo này để nhớ từ mới dễ dàng.
audio|Listen to the {audio} file and answer.|Bạn nghe tệp âm thanh rồi trả lời.
chart|This {chart} shows our sales for each month.|Biểu đồ này cho thấy doanh số từng tháng.
gate|Close the {gate}, or the dog will run out.|Đóng cổng lại, không thì con chó chạy ra mất.
ID card|Show your {ID card} to enter the building.|Bạn đưa thẻ căn cước ra mới được vào tòa nhà.
killer|The police know the name of the {killer}.|Cảnh sát biết tên kẻ giết người.
mirror|She looked at her face in the {mirror}.|Cô ấy soi mặt mình trong gương.
strongly|I {strongly} disagree with you about this.|Mình phản đối mạnh mẽ ý kiến của bạn về việc này.
adventure|Their boat trip was a big {adventure}.|Chuyến đi thuyền của họ là một cuộc phiêu lưu lớn.
argue|They always {argue} about money.|Họ lúc nào cũng tranh cãi về tiền.
awful|It was an {awful} day. Everything went wrong.|Hôm đó là một ngày kinh khủng. Mọi chuyện đều hỏng hết.|terrible, horrible
contrast|There's a big {contrast} between day and night here.|Ở đây ngày và đêm có sự tương phản lớn.
elsewhere|This restaurant is full. Let's go {elsewhere}.|Nhà hàng này kín chỗ rồi. Mình đi nơi khác đi.
establish|They want to {establish} a new school here.|Họ muốn thành lập một trường mới ở đây.
loose|These pants are {loose}. I need a belt.|Cái quần này rộng quá. Mình cần thắt lưng.
shock|The bad news was a {shock} to everyone.|Tin xấu ấy là cú sốc với mọi người.
silence|We sat in {silence}. Nobody said a word.|Bọn mình ngồi trong im lặng. Không ai nói một lời.
soldier|The {soldier} came home after the war.|Sau chiến tranh, người lính trở về nhà.
violent|This movie is too {violent} for children.|Phim này quá bạo lực, không hợp cho trẻ em xem.
angel|The {angel} in the picture has long white hair.|Thiên thần trong tranh có mái tóc trắng dài.
bonus|Good workers get a {bonus} at New Year.|Năm mới, nhân viên giỏi được tiền thưởng.
castle|The king lives in a stone {castle}.|Nhà vua sống trong một lâu đài đá.
compare|{Compare} the two prices before you buy.|Bạn hãy so sánh hai mức giá trước khi mua.
cooking|He does the {cooking}, and she washes the dishes.|Anh ấy lo việc nấu ăn, còn cô ấy rửa bát.
mystery|Nobody knows who did it. It's a {mystery}.|Không ai biết ai đã làm. Đó là một điều bí ẩn.
photography|He bought a camera and is studying {photography}.|Anh ấy mua máy ảnh và đang học nhiếp ảnh.
rating|This restaurant has a five-star {rating}.|Nhà hàng này có mức đánh giá năm sao.
refer|Please don't {refer} to my age again.|Đừng nhắc đến tuổi của mình nữa nhé.
successfully|She finished the course {successfully}.|Cô ấy hoàn thành khóa học một cách thành công.
unusual|She has an {unusual} name. Nobody else has it.|Cô ấy có cái tên khác thường, không ai trùng cả.
badly|Our team played {badly} and lost.|Đội mình chơi tệ nên thua.
deeply|She loves her children {deeply}.|Cô ấy yêu các con sâu sắc.
explanation|The teacher gave a clear {explanation} of the rule.|Cô giáo đưa ra lời giải thích rõ ràng về quy tắc.
fiction|This story isn't true. It's {fiction}.|Câu chuyện này không có thật. Nó là truyện hư cấu.
happiness|Money can't buy {happiness}.|Tiền không mua được hạnh phúc.
mood|Dad is in a good {mood} today.|Hôm nay tâm trạng của bố rất tốt.
pleased|We are {pleased} with our new house.|Bọn mình hài lòng với căn nhà mới.
retired|Grandpa is {retired}. He doesn't work now.|Ông đã nghỉ hưu, giờ không đi làm nữa.
shadow|The tree makes a long {shadow} on the ground.|Cái cây in một cái bóng dài trên mặt đất.
tape|Use some {tape} to close the box.|Bạn dùng ít băng dính để dán hộp lại.
commitment|Having a baby is a big {commitment}.|Có con là một sự cam kết lớn.
helpful|The hotel workers were kind and {helpful}.|Nhân viên khách sạn tốt bụng và hay giúp đỡ.
horror|He can't sleep after watching a {horror} movie.|Xem phim kinh dị xong, cậu ấy không ngủ được.
reveal|She won't {reveal} the secret to anyone.|Cô ấy sẽ không tiết lộ bí mật cho ai.|tell
romantic|They had a {romantic} dinner by the sea.|Họ có một bữa tối lãng mạn bên bờ biển.
alright|Don't worry. Everything will be {alright}.|Đừng lo. Mọi chuyện sẽ ổn thôi.|okay, ok, fine, all right
architecture|He studies {architecture} because he loves old buildings.|Anh ấy học kiến trúc vì yêu những tòa nhà cổ.
belt|These pants are too big without a {belt}.|Không có thắt lưng thì cái quần này rộng quá.
comic|He reads a new {comic} every night.|Tối nào cậu ấy cũng đọc một cuốn truyện tranh mới.
diamond|Her ring has a large {diamond} on it.|Nhẫn của cô ấy có đính một viên kim cương lớn.
dressed|Get {dressed}! The bus comes in five minutes.|Mặc quần áo đi! Năm phút nữa xe buýt đến rồi.
kit|He keeps a tool {kit} in his car.|Anh ấy để một bộ dụng cụ sửa chữa trong xe.
stomach|My {stomach} hurts. I ate too much.|Mình đau bụng. Mình ăn nhiều quá.
dust|There's a lot of {dust} under the bed.|Dưới gầm giường có nhiều bụi lắm.
inspiration|His mother is the {inspiration} for his songs.|Mẹ là nguồn cảm hứng cho các bài hát của anh ấy.
remote|They live in a {remote} village in the mountains.|Họ sống ở một ngôi làng hẻo lánh trên núi.
root|The {root} of a tree is under the ground.|Rễ cây nằm dưới mặt đất.
steal|Lock your bike, or someone will {steal} it.|Khóa xe lại đi, không thì có người ăn trộm mất.
annoying|That noise is so {annoying}! Please stop it.|Tiếng ồn đó khó chịu quá! Thôi đi mà.
desert|It almost never rains in the {desert}.|Ở sa mạc hầu như không bao giờ mưa.
downtown|She lives in the country but works {downtown}.|Cô ấy sống ở quê nhưng làm việc ở trung tâm thành phố.
marry|He wants to {marry} her next year.|Sang năm anh ấy muốn kết hôn với cô ấy.
rugby|You can carry the ball in {rugby}, unlike soccer.|Khác với bóng đá, bóng bầu dục được ôm bóng chạy.
smooth|Her long hair is soft and {smooth}.|Mái tóc dài của cô ấy mềm và mượt.
string|Tie the box with a piece of {string}.|Bạn buộc cái hộp bằng một sợi dây nhé.
# A2 7
sudden|The car came to a {sudden} stop.|Chiếc xe dừng lại đột ngột.
bench|An old man is sitting on a park {bench}.|Một ông cụ đang ngồi trên ghế dài trong công viên.
entrance|Meet me at the main {entrance} of the park.|Gặp mình ở lối vào chính của công viên nhé.
friendship|Their {friendship} began in high school.|Tình bạn của họ bắt đầu từ thời cấp ba.
medal|She won a gold {medal} at the Olympics.|Cô ấy giành huy chương vàng ở Thế vận hội.
pan|Cook the eggs in a hot {pan}.|Rán trứng trong chảo nóng.
reflect|The lake {reflects} the mountains like a mirror.|Mặt hồ phản chiếu núi như một tấm gương.
shell|The kids found a pretty {shell} on the beach.|Bọn trẻ nhặt được một cái vỏ sò đẹp ở bãi biển.
silly|Don't be {silly}! Cats can't fly.|Đừng ngớ ngẩn thế! Mèo làm sao biết bay.|stupid, foolish
belong|These glasses {belong} to my father.|Cặp kính này thuộc về bố mình.
suitable|This book is {suitable} for young children.|Cuốn sách này phù hợp với trẻ nhỏ.
honey|Bees make {honey} from flowers.|Ong làm ra mật ong từ hoa.
hunter|The {hunter} shot a wild animal in the forest.|Người thợ săn bắn một con thú trong rừng.
remind|Please {remind} me to call Mom tonight.|Nhắc mình tối nay gọi cho mẹ nhé.
seed|Put the {seed} in the ground and water it.|Đặt hạt giống xuống đất rồi tưới nước.
summary|Write a short {summary} of the story.|Bạn viết một bản tóm tắt ngắn về câu chuyện nhé.
asleep|Be quiet. The baby is {asleep}.|Yên lặng nào. Em bé đang ngủ.
automatic|This is an {automatic} door. Don't push it.|Đây là cửa tự động. Bạn đừng đẩy.
landscape|The {landscape} here is all hills and green fields.|Phong cảnh ở đây toàn đồi và đồng xanh.|scenery, view
roughly|There were {roughly} fifty people at the party.|Có khoảng chừng năm mươi người ở bữa tiệc.|about, around, approximately
script|The actors are reading the movie {script}.|Các diễn viên đang đọc kịch bản phim.
banking|She works in {banking} and helps people save money.|Cô ấy làm trong ngành ngân hàng và giúp mọi người tiết kiệm tiền.
fancy|We ate at a {fancy} restaurant on her birthday.|Sinh nhật cô ấy, bọn mình ăn ở một nhà hàng sang trọng.
indicate|Dark clouds {indicate} that rain is coming.|Mây đen cho thấy trời sắp mưa.
knock|{Knock} on the door before you go in.|Bạn gõ cửa trước khi vào nhé.
leather|These shoes are made of real {leather}.|Đôi giày này làm bằng da thật.
rob|Two men tried to {rob} the bank.|Hai người đàn ông định cướp ngân hàng.
tear|A {tear} ran down her face.|Một giọt nước mắt lăn trên mặt cô ấy.
terrorist|The {terrorist} wanted to attack the airport.|Kẻ khủng bố muốn tấn công sân bay.
instant|The song was an {instant} success.|Bài hát thành công ngay lập tức.
liberty|The country fought for its {liberty}.|Đất nước đã chiến đấu vì quyền tự do của mình.
progressive|The school is {progressive} and tries new ideas.|Ngôi trường này tiến bộ và hay thử ý tưởng mới.
brave|The {brave} girl jumped in to save the dog.|Cô bé dũng cảm nhảy xuống cứu con chó.
column|Add up the numbers in this {column}.|Bạn cộng các số trong cột này lại nhé.
difficulty|He walks with {difficulty} because of his bad leg.|Anh ấy đi lại khó khăn vì chân đau.
greatly|Your help will {greatly} improve my English.|Bạn giúp thì tiếng Anh của mình sẽ khá lên rất nhiều.
shore|We walked along the {shore} of the lake.|Bọn mình đi dạo dọc bờ hồ.|beach
trap|The mouse ran into the {trap}.|Con chuột chạy vào cái bẫy.
wooden|He sat on an old {wooden} chair.|Anh ấy ngồi trên cái ghế cũ bằng gỗ.
complaint|The hotel got a {complaint} about the noise.|Khách sạn nhận được lời phàn nàn về tiếng ồn.
fighter|The {fighter} won in the first round.|Võ sĩ thắng ngay hiệp đầu.
romance|The movie is a {romance} with a sad ending.|Bộ phim là một chuyện tình lãng mạn có kết buồn.
bite|Be careful. That dog may {bite} you.|Cẩn thận. Con chó đó có thể cắn bạn.
explore|They want to {explore} every corner of the city.|Họ muốn khám phá mọi góc của thành phố.
midnight|The new year starts at {midnight}.|Năm mới bắt đầu lúc nửa đêm.
slave|A {slave} had to work without pay.|Nô lệ phải làm việc không công.
symbol|The heart is a {symbol} of love.|Trái tim là biểu tượng của tình yêu.
affair|How I spend my money is a private {affair}.|Mình tiêu tiền thế nào là việc riêng của mình.
calendar|She writes every birthday on her {calendar}.|Cô ấy ghi mọi ngày sinh nhật lên cuốn lịch.
fortune|He had the good {fortune} to meet her.|Anh ấy có vận may gặp được cô ấy.
invite|Let's {invite} Lan to our party.|Mình mời Lan đến dự tiệc đi.
partly|It's {partly} his fault, but not only his.|Một phần là lỗi của anh ấy, nhưng không chỉ mình anh ấy.
physically|Farm work is {physically} hard.|Việc đồng áng nặng nhọc về mặt thể chất.
sauce|Add some tomato {sauce} to the pasta.|~Cho thêm ít sốt cà chua vào mì.
slide|The kids {slide} down the hill on the grass.|Bọn trẻ trượt trên cỏ xuống chân đồi.
wisdom|People came to the old king for his {wisdom}.|Người ta tìm đến vị vua già vì sự khôn ngoan của ông.
fool|Only a {fool} would believe that story.|Chỉ có kẻ ngốc mới tin chuyện đó.
furniture|Tables, chairs, and beds are {furniture}.|Bàn, ghế và giường là đồ nội thất.
intelligent|She's an {intelligent} girl and learns fast.|Cô bé rất thông minh và học nhanh.|clever, smart
lifestyle|Eating well is part of a healthy {lifestyle}.|Ăn uống tốt là một phần của lối sống lành mạnh.
mall|This {mall} has two hundred stores.|Trung tâm mua sắm này có hai trăm cửa hàng.
relax|Sit down and {relax}. You worked hard today.|Ngồi xuống thư giãn đi. Hôm nay bạn vất vả rồi.
alarm|The fire {alarm} is ringing. Get out!|Chuông báo cháy đang kêu. Ra ngoài mau!
globe|There's a {globe} on the teacher's desk.|Trên bàn cô giáo có một quả địa cầu.
peaceful|The village is quiet and {peaceful}.|Ngôi làng yên tĩnh và yên bình.
photographer|The {photographer} asked us to smile.|Nhiếp ảnh gia bảo bọn mình cười lên.
stranger|Never get in a car with a {stranger}.|Đừng bao giờ lên xe với người lạ.
surprising|It isn't {surprising} that he failed. He never studies.|Anh ấy trượt cũng chẳng có gì đáng ngạc nhiên. Anh ấy có học bao giờ đâu.
tap|British people drink water from the {tap}.|Người Anh uống nước từ vòi.
acceptable|Being late is not {acceptable} at this company.|Ở công ty này, đi muộn là không chấp nhận được.
passage|Read this {passage} and answer the questions.|Bạn đọc đoạn văn này rồi trả lời câu hỏi.
table tennis|You play {table tennis} with a very light ball.|Bóng bàn chơi bằng quả bóng rất nhẹ.
tune|He forgot the words but remembered the {tune}.|Anh ấy quên lời nhưng nhớ giai điệu.
exam|Lan has a math {exam} tomorrow, so she's studying.|Ngày mai Lan có kỳ thi toán nên bạn ấy đang học bài.|test
instrument|The guitar is a popular {instrument}.|Ghi-ta là nhạc cụ được nhiều người thích.
lover|He writes a letter to his {lover} every day.|Ngày nào anh ấy cũng viết thư cho người yêu.
menu|Can we see the {menu}, please?|~Cho bọn mình xem menu nhé.
panic|People ran from the fire in {panic}.|Mọi người hoảng loạn chạy khỏi đám cháy.
pursue|She left home to {pursue} her dream.|Cô ấy rời nhà để theo đuổi ước mơ.
enormous|An elephant is an {enormous} animal.|Voi là loài vật khổng lồ.|huge
garage|There's room for two cars in our {garage}.|Chỗ để ô tô nhà mình chứa được hai xe.
screw|This chair needs a new {screw}.|Cái ghế này cần một cái đinh vít mới.
artificial|These flowers aren't real. They're {artificial}.|Hoa này không phải hoa thật. Chúng là hoa nhân tạo.|fake
classical music|Mozart wrote beautiful {classical music}.|Mozart viết nhạc cổ điển rất hay.
gather|The family {gathers} at Grandma's house every Sunday.|Chủ nhật nào cả nhà cũng tụ họp ở nhà bà.|meets
chef|The {chef} at this restaurant is from Italy.|Bếp trưởng nhà hàng này là người Ý.
complain|They {complain} about the food every day.|Ngày nào họ cũng phàn nàn về đồ ăn.
differently|My sister and I think {differently}.|Chị mình và mình nghĩ khác nhau.
essay|Write a 500-word {essay} about your city.|Bạn viết một bài luận 500 từ về thành phố của mình.
maker|He is a famous guitar {maker}.|Ông ấy là người làm đàn ghi-ta nổi tiếng.
photograph|This old {photograph} shows my grandparents' wedding.|Bức ảnh cũ này chụp đám cưới ông bà mình.|photo, picture
cruise|They went on a ten-day {cruise} around the islands.|Họ đi du thuyền mười ngày quanh các đảo.
imagination|Children have a wonderful {imagination}.|Trẻ con có trí tưởng tượng tuyệt vời.
pleasant|The weather is {pleasant}, not too hot or cold.|Thời tiết dễ chịu, không quá nóng cũng không quá lạnh.
portrait|This painting is a {portrait} of the queen.|Bức tranh này là chân dung nữ hoàng.
correctly|You answered all the questions {correctly}.|Bạn trả lời chính xác tất cả câu hỏi.|right
duck|A {duck} is swimming on the lake.|Một con vịt đang bơi trên hồ.
fence|There's a white {fence} around the garden.|Quanh vườn có hàng rào trắng.
gradually|The sky {gradually} became dark.|Bầu trời dần dần tối lại.
sink|The dirty dishes are in the {sink}.|Bát đĩa bẩn đang ở trong bồn rửa.
# A2 8
bug|There's a {bug} on your shirt!|Có con bọ trên áo bạn kìa!|insect
communicate|We {communicate} by email every day.|Ngày nào bọn mình cũng giao tiếp qua email.
depend|Children {depend} on their parents for everything.|Trẻ con phụ thuộc vào bố mẹ về mọi thứ.
occupation|Write your name, age, and {occupation} here.|Bạn ghi tên, tuổi và nghề nghiệp vào đây.
tourist|A {tourist} asked me the way to the museum.|Một khách du lịch hỏi mình đường đến bảo tàng.
coin|He found an old gold {coin} in the garden.|Anh ấy tìm thấy một đồng xu vàng cổ trong vườn.
sandy|The island has long, {sandy} beaches.|Hòn đảo có những bãi biển dài đầy cát.
uncomfortable|This chair is hard and {uncomfortable}.|Cái ghế này cứng và ngồi không thoải mái.
clue|The police found a {clue} at the house.|Cảnh sát tìm thấy một manh mối trong căn nhà.
heating|The house has gas {heating}, so it's always warm.|Nhà có hệ thống sưởi bằng khí đốt nên lúc nào cũng ấm.
oak|That big {oak} tree is 300 years old.|Cây sồi lớn kia đã 300 năm tuổi.
runner|She is the fastest {runner} in our school.|Cô ấy là người chạy nhanh nhất trường mình.
sadly|{Sadly}, his dog died last night.|Buồn thay, con chó của anh ấy chết đêm qua.|unfortunately
soap|Wash your hands with {soap} and water.|Bạn rửa tay bằng xà phòng và nước nhé.
unnecessary|Don't buy {unnecessary} things. We need to save money.|Đừng mua những thứ không cần thiết. Mình phải tiết kiệm.
dam|They built a {dam} across the river.|Họ xây một con đập chắn ngang sông.
gentle|Be {gentle} with the baby.|Nhẹ nhàng với em bé nhé.
jam|She likes butter and apple {jam} on her bread.|Cô ấy thích phết bơ và mứt táo lên bánh mì.
mysterious|A {mysterious} man in black came at midnight.|Lúc nửa đêm, một người đàn ông bí ẩn mặc đồ đen tìm đến.
shine|The stars {shine} at night.|Các vì sao tỏa sáng trong đêm.
treasure|They found {treasure} under the old castle.|Họ tìm thấy kho báu dưới tòa lâu đài cổ.
unfair|He got more than me. That's {unfair}!|Cậu ấy được nhiều hơn mình. Thật không công bằng!
apologize|You were rude. You should {apologize} to her.|Bạn đã bất lịch sự. Bạn nên xin lỗi cô ấy.
creature|A strange {creature} lives deep in the sea.|Một sinh vật lạ sống sâu dưới biển.
shade|It's cool in the {shade} of this big tree.|Dưới bóng râm của cây lớn này rất mát.
earthquake|The {earthquake} shook every building in the city.|Trận động đất làm rung mọi tòa nhà trong thành phố.
elderly|She takes care of her {elderly} parents.|Cô ấy chăm sóc bố mẹ cao tuổi.|old
embarrassing|I forgot her name. It was so {embarrassing}!|Mình quên tên cô ấy. Xấu hổ quá!
quietly|The children sat {quietly} and listened.|Bọn trẻ ngồi yên lặng lắng nghe.|silently
wallet|He keeps his money in a leather {wallet}.|Anh ấy để tiền trong cái ví da.
logical|Your answer is clear and {logical}.|Câu trả lời của bạn rõ ràng và hợp lý.
pepper|Add a little salt and black {pepper}.|Cho thêm chút muối và hạt tiêu đen.
pile|There's a {pile} of dirty clothes on the floor.|Có một đống quần áo bẩn trên sàn.
scream|She saw a snake and began to {scream}.|Thấy con rắn, cô ấy bắt đầu hét lên.
teenage|They have a {teenage} son. He's fifteen.|Họ có con trai ở tuổi thiếu niên. Cậu bé mười lăm tuổi.
fascinating|His stories about space are {fascinating}.|Những câu chuyện về vũ trụ của ông ấy rất lôi cuốn.
lip|She bit her {lip} and didn't answer.|Cô ấy cắn môi, không trả lời.
precise|You must be more {precise} about the time.|Bạn phải nói chính xác hơn về thời gian.|exact, accurate
ski|Many people come here to {ski} in winter.|Mùa đông nhiều người đến đây trượt tuyết.
climbing|{Climbing} is dangerous without a strong rope.|Môn leo núi rất nguy hiểm nếu không có dây thừng chắc.
ham|He had a {ham} and cheese sandwich for lunch.|~Bữa trưa anh ấy ăn sandwich giăm bông phô mai.
rap|In this {rap} song, he talks very fast.|~Trong bài rap này, anh ấy đọc rất nhanh.
athlete|This {athlete} runs 20 kilometers every morning.|Vận động viên này sáng nào cũng chạy 20 cây số.
freeze|It's so cold that the lake will {freeze}.|Trời lạnh đến mức hồ sẽ đóng băng.
happily|The children are playing {happily} in the snow.|Bọn trẻ đang chơi vui vẻ trong tuyết.
harmony|The two families live in {harmony}.|Hai gia đình sống hòa hợp với nhau.
noon|The store opens at {noon} on Sundays.|Chủ nhật cửa hàng mở cửa lúc 12 giờ trưa.|midday
nowadays|{Nowadays}, almost everyone has a phone.|Ngày nay hầu như ai cũng có điện thoại.
stamp|This letter needs a {stamp} before you send it.|Lá thư này cần dán tem trước khi gửi.
belly|The black dog has a white {belly}.|Con chó đen có cái bụng trắng.
cycling|{Cycling} is popular here. Everyone has a bike.|Môn đạp xe rất phổ biến ở đây. Ai cũng có xe đạp.
lemon|Put some {lemon} juice in your tea.|Bạn cho ít nước chanh vào trà đi.
pour|Can you {pour} me a cup of tea?|Bạn rót cho mình một tách trà được không?
publish|They will {publish} her first book in May.|Tháng Năm họ sẽ xuất bản cuốn sách đầu tiên của cô ấy.
advise|Doctors {advise} people to eat less salt.|Bác sĩ khuyên mọi người ăn ít muối.
anxious|An {anxious} mother waited outside the school.|Một người mẹ lo lắng đứng đợi ngoài trường.|worried, nervous
diary|She writes in her {diary} every night.|Tối nào cô ấy cũng viết nhật ký.
disagree|You think so, but I {disagree}.|Bạn nghĩ thế, nhưng mình không đồng ý.
disappear|The snow will {disappear} in spring.|Mùa xuân đến, tuyết sẽ biến mất.
drill|This {drill} makes small holes in the wall.|Mũi khoan này tạo ra những lỗ nhỏ trên tường.
euro|France and Italy both use the {euro}.|~Pháp và Ý đều dùng đồng euro.
indoor|The hotel has an {indoor} swimming pool.|Khách sạn có hồ bơi trong nhà.
meter|One {meter} is a hundred centimeters.|~Một mét là một trăm xăng-ti-mét.
statue|There's a stone {statue} of a lion here.|Ở đây có một bức tượng sư tử bằng đá.
teenager|Their son is thirteen. He's a {teenager} now.|Con trai họ mười ba tuổi. Giờ cậu là thiếu niên rồi.
bride|The {bride} wore a long white dress.|Cô dâu mặc váy trắng dài.
elephant|An {elephant} has big ears and a long nose.|Con voi có tai to và cái vòi dài.
predict|Nobody can {predict} the future.|Không ai dự đoán được tương lai.
adjust|You can {adjust} the chair to make it higher.|Bạn có thể điều chỉnh ghế cho cao hơn.
basket|She carried a {basket} of fruit to the market.|Cô ấy mang một giỏ trái cây ra chợ.
concentrate|It's too noisy here. I can't {concentrate}.|Ở đây ồn quá. Mình không tập trung được.|focus
consequence|Losing his job was a {consequence} of his mistake.|Mất việc là hậu quả của lỗi anh ấy gây ra.
continent|Asia is the largest {continent}.|Châu Á là lục địa lớn nhất.
curse|The old woman put a {curse} on the king.|Bà già đặt lời nguyền lên nhà vua.
toe|His big {toe} came out of his sock.|Ngón chân cái của anh ấy thò ra khỏi tất.
cheer|The fans {cheer} when their team wins.|Người hâm mộ reo hò khi đội của họ thắng.
cigarette|He put out his {cigarette} and came in.|Anh ấy dập điếu thuốc lá rồi vào nhà.
fried|We had {fried} chicken for dinner.|Bữa tối bọn mình ăn gà rán.
rope|He climbed down the wall with a {rope}.|Anh ấy leo xuống tường bằng dây thừng.
shout|Don't {shout}. I can hear you.|Đừng hét. Mình nghe được mà.|yell, scream
unhappy|She was {unhappy} at work, so she left.|Cô ấy không vui ở chỗ làm nên nghỉ việc.|sad
washing machine|Put the dirty clothes in the {washing machine}.|Bạn cho quần áo bẩn vào máy giặt nhé.
alarm clock|My {alarm clock} rings at six every morning.|Sáng nào đồng hồ báo thức cũng reo lúc sáu giờ.
beg|Please don't tell Mom. I {beg} you!|Đừng nói với mẹ nhé. Mình cầu xin bạn đấy!
lamp|Turn on the {lamp} on your desk.|Bạn bật cái đèn trên bàn lên đi.
olive oil|Italian people cook with a lot of {olive oil}.|Người Ý dùng rất nhiều dầu ô liu khi nấu ăn.
oven|Bake the cake in the {oven} for thirty minutes.|Nướng bánh trong lò nướng ba mươi phút.
retire|Dad will {retire} at sixty.|Bố sẽ nghỉ hưu năm sáu mươi tuổi.
rhythm|They danced to the {rhythm} of the drums.|Họ nhảy theo nhịp điệu của tiếng trống.
slim|She is tall and {slim}, like a model.|Cô ấy cao và mảnh mai như người mẫu.
someday|{Someday}, I will visit every country in Asia.|Một ngày nào đó, mình sẽ đi hết các nước châu Á.|one day
blonde|She has long {blonde} hair and blue eyes.|Cô ấy có mái tóc vàng dài và đôi mắt xanh.
soda|Would you like a can of {soda} or water?|~Bạn muốn uống một lon soda hay nước lọc?
container|Keep the rice in a plastic {container}.|Bạn để gạo trong đồ đựng bằng nhựa nhé.
fork|He eats with a knife and {fork}.|Anh ấy ăn bằng dao và nĩa.
junk|The garage is full of old {junk}.|Nhà để xe đầy đồ bỏ đi.
pill|Take one {pill} after breakfast.|Uống một viên thuốc sau bữa sáng.
semester|The first {semester} ends in January.|Học kỳ một kết thúc vào tháng Một.
convenience|Many people shop online for {convenience}.|Nhiều người mua sắm qua mạng vì sự tiện lợi.
disappointing|The movie was {disappointing}. We left early.|Bộ phim gây thất vọng. Bọn mình về sớm.
# A2 9
fridge|Put the milk back in the {fridge}.|Bạn cất sữa lại vào tủ lạnh đi.|refrigerator
mineral water|He ordered a bottle of {mineral water}.|Anh ấy gọi một chai nước khoáng.
creativity|A good writer needs a lot of {creativity}.|Nhà văn giỏi cần nhiều óc sáng tạo.
grocery store|He bought rice and eggs at the {grocery store}.|Anh ấy mua gạo và trứng ở cửa hàng tạp hóa.|supermarket
relaxed|After the holiday, he looks {relaxed}.|Sau kỳ nghỉ, trông anh ấy thư giãn hẳn.
visitor|Each {visitor} to the museum gets a map.|Mỗi khách tham quan bảo tàng được một tấm bản đồ.
camping|They go {camping} and sleep in the forest.|Họ đi cắm trại và ngủ trong rừng.
chin|She has a small cut on her {chin}.|Cô ấy có một vết đứt nhỏ ở cằm.
clerk|The office {clerk} typed the letter for him.|Nhân viên văn phòng đánh máy lá thư cho ông ấy.
flour|You need {flour}, eggs, and milk to make cakes.|Làm bánh ngọt cần bột mì, trứng và sữa.
slice|Would you like a {slice} of cake?|Bạn ăn một lát bánh ngọt không?|piece
dancer|The {dancer} moves her body to the music.|Vũ công chuyển động theo nhạc.
pal|He is my old {pal} from school.|Cậu ấy là bạn thân của mình từ hồi đi học.|friend
sailing|{Sailing} is hard when there's no wind.|Môn chèo thuyền buồm rất khó khi không có gió.
uncertain|The future of the company is {uncertain}.|Tương lai của công ty không chắc chắn.
weigh|How much does this bag {weigh}?|Cái túi này nặng bao nhiêu?
organize|She will {organize} the school party.|Cô ấy sẽ tổ chức buổi tiệc của trường.
pity|You can't come? What a {pity}!|Bạn không đến được à? Tiếc quá!
satisfy|It's hard to {satisfy} every customer.|Làm hài lòng mọi khách hàng rất khó.
admire|I {admire} my mother because she is so strong.|Mình ngưỡng mộ mẹ vì mẹ rất mạnh mẽ.
ankle|He hurt his {ankle} and can't walk.|Anh ấy đau mắt cá chân nên không đi được.
fortunately|{Fortunately}, no one was hurt in the accident.|May mắn thay, không ai bị thương trong vụ tai nạn.|luckily
harmful|Smoking is {harmful} to your health.|Hút thuốc có hại cho sức khỏe.
robbery|There was a bank {robbery} yesterday.|Hôm qua có một vụ cướp ngân hàng.
steak|He ordered a {steak} with potatoes.|~Anh ấy gọi món bít tết kèm khoai tây.
cheek|She kissed the baby on the {cheek}.|Cô ấy hôn lên má em bé.
curry|This chicken {curry} is too hot for me.|~Món cà ri gà này cay quá với mình.
prediction|Her {prediction} came true. It rained all day.|Lời dự đoán của cô ấy thành sự thật. Trời mưa cả ngày.
theirs|Our car is red. {Theirs} is blue.|Xe của bọn mình màu đỏ. Xe của họ màu xanh.
toast|He has {toast} with butter for breakfast.|Bữa sáng anh ấy ăn bánh mì nướng với bơ.
brake|The back {brake} on my bike is broken.|Cái phanh sau xe đạp của mình bị hỏng.
businessman|The {businessman} owns three companies.|Doanh nhân này sở hữu ba công ty.
cab|It's late. Let's take a {cab} home.|~Muộn rồi. Mình bắt taxi về nhà đi.|taxi
elevator|Take the {elevator} to the top floor.|Bạn đi thang máy lên tầng trên cùng nhé.|lift
hike|The {hike} up the mountain took six hours.|Chuyến đi bộ đường dài lên núi mất sáu tiếng.|walk
chess|Do you want to play {chess} or cards?|Bạn muốn chơi cờ vua hay chơi bài?
consist|All our meals {consist} of rice and vegetables.|Bữa nào của bọn mình cũng gồm có cơm và rau.
oppose|Many people {oppose} the new law.|Nhiều người phản đối luật mới.
clown|The {clown} has a big red nose.|Chú hề có cái mũi đỏ to tướng.
impress|He wore a suit to {impress} her parents.|Anh ấy mặc bộ com-lê để gây ấn tượng với bố mẹ cô ấy.
painter|This {painter} sells his pictures on the street.|Họa sĩ này bán tranh trên phố.|artist
printer|The {printer} is out of paper.|Máy in hết giấy rồi.
reunion|We have a family {reunion} every summer.|Hè nào nhà mình cũng có buổi đoàn tụ.
countryside|She enjoys the quiet life in the {countryside}.|Cô ấy thích cuộc sống yên tĩnh ở vùng nông thôn.
garlic|This bread smells of butter and {garlic}.|Bánh mì này có mùi bơ và tỏi.
leisure|People need both work and {leisure}.|Con người cần cả công việc lẫn thời gian rảnh.
lend|Can you {lend} me your umbrella?|Bạn cho mình mượn ô được không?
luckily|It rained, but {luckily} I had an umbrella.|Trời mưa, nhưng may mắn thay mình có ô.|fortunately
pasta|Italian people love {pasta} with tomato sauce.|Người Ý mê mì với sốt cà chua.|spaghetti
polite|It's {polite} to say "please" and "thank you".|Nói "làm ơn" và "cảm ơn" là lịch sự.
underwater|He can stay {underwater} for two minutes.|Anh ấy ở dưới nước được hai phút.
ambition|His {ambition} is to become a famous actor.|Tham vọng của anh ấy là trở thành diễn viên nổi tiếng.
bake|She will {bake} a cake for his birthday.|Cô ấy sẽ nướng bánh mừng sinh nhật anh ấy.
wool|This sweater is made of {wool}.|Cái áo này làm bằng len.
balloon|The red {balloon} flew up into the sky.|Quả bóng bay đỏ bay lên trời.
champagne|They drank {champagne} at their wedding.|~Họ uống sâm panh trong đám cưới.
cleaner|The {cleaner} washes the office floors at night.|Buổi tối, người dọn dẹp lau sàn văn phòng.
fog|We can't see the road in this thick {fog}.|Sương mù dày thế này, bọn mình không thấy đường.
bury|Dogs often {bury} bones in the garden.|Chó hay chôn xương trong vườn.
mosque|People take off their shoes in the {mosque}.|Trong nhà thờ Hồi giáo, mọi người cởi giày ra.
onion|Cutting an {onion} always makes me cry.|Cứ cắt củ hành tây là mình chảy nước mắt.
spoon|You eat soup with a {spoon}.|Ăn súp thì dùng thìa.
thief|A {thief} took my bike last night.|Đêm qua một tên trộm đã lấy mất xe đạp của mình.
hiking|Wear good shoes when you go {hiking}.|Khi đi bộ đường dài, bạn nên mang giày tốt.
swallow|Take the pill with water and {swallow} it.|Bạn uống viên thuốc với nước rồi nuốt.
breeze|A cool {breeze} is blowing from the sea.|Một làn gió nhẹ mát rượi thổi vào từ biển.
dentist|The {dentist} looked at my teeth.|Nha sĩ khám răng cho mình.
endangered|Tigers are {endangered}. Only a few thousand are left.|Loài hổ có nguy cơ tuyệt chủng. Chỉ còn vài nghìn con.
envelope|Put the letter in the {envelope}.|Bạn bỏ thư vào phong bì đi.
lively|The night market is noisy and {lively}.|Chợ đêm ồn ào và sôi động.
sunlight|Plants need water and {sunlight}.|Cây cần nước và ánh sáng mặt trời.
wheelchair|She can't walk, so she uses a {wheelchair}.|Cô ấy không đi được nên dùng xe lăn.
composer|Mozart was a famous {composer}.|Mozart là một nhà soạn nhạc nổi tiếng.
grandson|Grandma teaches her {grandson} to cook.|Bà dạy cháu trai nấu ăn.
daylight|Drive in {daylight}, not at night.|Nên lái xe khi còn ánh sáng ban ngày, đừng đi đêm.
envy|He looked at my new car with {envy}.|Anh ấy nhìn chiếc xe mới của mình đầy ghen tị.
skating|The lake is ice now. Let's go {skating}!|Hồ đóng băng rồi. Mình đi trượt băng đi!
skiing|They go {skiing} in the mountains every winter.|Mùa đông nào họ cũng lên núi trượt tuyết.
spill|Be careful! Don't {spill} your coffee.|Cẩn thận! Đừng làm đổ cà phê.
dessert|We had ice cream for {dessert}.|Bọn mình ăn kem làm món tráng miệng.
superstar|One song made her a {superstar}.|Một bài hát đã biến cô ấy thành siêu sao.
quiz|The teacher gave us a short {quiz} today.|Hôm nay cô giáo cho bọn mình làm bài kiểm tra ngắn.
vocabulary|Reading helps you build your {vocabulary}.|Đọc sách giúp bạn tăng vốn từ vựng.
barber|The {barber} cut his hair very short.|Thợ cắt tóc cắt cho anh ấy rất ngắn.
colorful|The garden is {colorful} in spring.|Mùa xuân khu vườn có nhiều màu sắc.
psychologist|She talks to a {psychologist} about her problems.|Cô ấy kể các vấn đề của mình với nhà tâm lý học.
sausage|He put a {sausage} in the bread.|Anh ấy kẹp một cây xúc xích vào bánh mì.
unpleasant|There's an {unpleasant} smell in the bathroom.|Trong phòng tắm có mùi khó chịu.
loudly|He was talking {loudly} on the phone.|Anh ấy nói điện thoại ồn ào.
playground|The children are at the {playground} after school.|Sau giờ học, bọn trẻ ở sân chơi.
drawer|The socks are in the top {drawer}.|Tất ở ngăn kéo trên cùng.
sweater|It's cold. Put on your {sweater}.|Trời lạnh. Bạn mặc áo len vào đi.|jumper
dinosaur|This {dinosaur} lived 70 million years ago.|Con khủng long này sống cách đây 70 triệu năm.
jelly|Kids love orange {jelly} because it moves.|Trẻ con mê thạch cam vì nó rung rinh.
softly|She sang {softly} to the baby.|Cô ấy hát nhẹ nhàng cho em bé nghe.
symphony|They played a {symphony} by Mozart last night.|Tối qua họ chơi một bản giao hưởng của Mozart.
textbook|Open your {textbook} to page ten.|Các em mở sách giáo khoa trang mười.
gram|A {gram} is a very small weight.|~Một gam là khối lượng rất nhỏ.
insect|A fly is an {insect} with six legs.|Ruồi là côn trùng có sáu chân.|bug
greedy|Don't be {greedy}. Leave some cake for others.|Đừng tham lam. Để phần bánh cho người khác nữa.
# A2 10
perfume|She put some {perfume} on her neck.|Cô ấy xức ít nước hoa lên cổ.
pleasing|The soft colors are {pleasing} to the eye.|Màu sắc nhẹ nhàng, nhìn dễ chịu.
amusement|We spent the day at an {amusement} park.|Bọn mình chơi cả ngày ở công viên giải trí.
cereal|He eats {cereal} with milk every morning.|Sáng nào anh ấy cũng ăn ngũ cốc với sữa.
cola|There is a lot of sugar in {cola}.|~Nước cola có rất nhiều đường.
folder|Save all the photos in one {folder}.|Bạn lưu hết ảnh vào một thư mục nhé.
overweight|The dog is {overweight}, so it needs more walks.|Con chó thừa cân nên cần đi dạo nhiều hơn.
policeman|The {policeman} stopped our car. He was very polite.|Anh cảnh sát chặn xe bọn mình. Anh ấy rất lịch sự.|police officer
singular|The word "cat" is {singular}, but "cats" isn't.|Từ "cat" là số ít, còn "cats" thì không.
supper|We had a light {supper} before bed.|Bọn mình ăn bữa tối nhẹ trước khi ngủ.
thirsty|I'm {thirsty}. Can I have some water?|Mình khát nước. Cho mình ít nước được không?
violin|She plays the {violin}, and he plays the piano.|~Cô ấy chơi violin, còn anh ấy chơi piano.
chili|This red {chili} is too hot for me.|Quả ớt đỏ này cay quá với mình.
glove|He lost one {glove}, so his hand is cold.|Anh ấy mất một chiếc găng tay nên lạnh tay.
aisle|Is your seat by the window or the {aisle}?|Chỗ của bạn cạnh cửa sổ hay cạnh lối đi?
atom|An {atom} is too small to see.|Nguyên tử nhỏ quá, không nhìn thấy được.
petrol|British drivers put {petrol} in their cars.|Tài xế người Anh đổ xăng cho xe.|gas
sunglasses|Wear {sunglasses} on the beach.|Ra biển thì bạn nên đeo kính râm.
surfing|The waves are big today. Let's go {surfing}!|Hôm nay sóng to. Mình đi lướt sóng đi!
unhealthy|Eating too much sugar is {unhealthy}.|Ăn quá nhiều đường không tốt cho sức khỏe.
verb|Every sentence needs a {verb}, like "go" or "eat".|Câu nào cũng cần có động từ, như "go" hay "eat".
disadvantage|One {disadvantage} of this house is the noise.|Một điểm bất lợi của căn nhà này là tiếng ồn.
driver's license|You can't drive here without a {driver's license}.|Không có bằng lái xe thì không được lái ở đây.|license
energetic|The kids are {energetic} and run around all day.|Bọn trẻ tràn đầy năng lượng, chạy nhảy cả ngày.
grilled|We had {grilled} fish on the beach.|Bọn mình ăn cá nướng trên bãi biển.
mug|She drinks coffee from a big {mug}.|Cô ấy uống cà phê bằng cái cốc to có quai.
stove|The soup is cooking on the {stove}.|Món súp đang nấu trên bếp.|cooker
petrol station|British drivers fill their cars at a {petrol station}.|Tài xế người Anh đổ xăng ở trạm xăng.
feather|A bird dropped a white {feather}.|Một con chim làm rơi chiếc lông trắng.
footballer|The British {footballer} kicked the ball very hard.|Cầu thủ bóng đá người Anh sút quả bóng rất mạnh.
boiled|He had a {boiled} egg for breakfast.|Bữa sáng anh ấy ăn một quả trứng luộc.
scarf|She wore a {scarf} around her neck.|Cô ấy quàng khăn quanh cổ.
scenery|They stopped to enjoy the mountain {scenery}.|Họ dừng lại ngắm phong cảnh núi non.|view, landscape
sleepy|He was {sleepy}, so he went to bed.|Anh ấy buồn ngủ nên đi ngủ.
smoothly|The meeting went {smoothly}. There were no problems.|Cuộc họp diễn ra trôi chảy, không có vấn đề gì.
confuse|Too many rules will {confuse} the students.|Quá nhiều quy tắc sẽ làm học sinh bối rối.
frightening|Walking alone at night can be {frightening}.|Đi một mình ban đêm có thể rất đáng sợ.|scary
noisy|My neighbors are {noisy}. I can't sleep.|Hàng xóm nhà mình ồn ào lắm. Mình không ngủ được.
wander|We like to {wander} around the old streets.|Bọn mình thích đi lang thang quanh phố cổ.
bulb|This lamp needs a new {bulb}.|Cái đèn này cần thay bóng đèn mới.
forbid|My parents {forbid} me to go out at night.|Bố mẹ cấm mình ra ngoài buổi tối.
pronounce|How do you {pronounce} this word?|Từ này phát âm thế nào?
seafood|They sell fish and other {seafood} by the beach.|Người ta bán cá và các loại hải sản khác bên bãi biển.
spaghetti|He cooked {spaghetti} with tomato sauce.|~Anh ấy nấu mì spaghetti sốt cà chua.|pasta
criticize|Don't {criticize} him. He's doing his best.|Đừng chỉ trích cậu ấy. Cậu ấy đang cố hết sức.
mushroom|Don't eat that wild {mushroom}!|Đừng ăn cây nấm dại đó!
barbecue|We're having a {barbecue} in the garden tonight.|Tối nay bọn mình mở tiệc nướng ngoài trời trong vườn.
carrot|The rabbit is eating a big {carrot}.|~Con thỏ đang ăn một củ cà rốt to.
invade|The soldiers tried to {invade} the country.|Quân lính tìm cách xâm lược đất nước đó.
noun|The word "table" is a {noun}, not a verb.|Từ "table" là danh từ, không phải động từ.
refrigerator|The {refrigerator} keeps our food cold.|Tủ lạnh giữ lạnh thức ăn cho nhà mình.|fridge
sock|There's a hole in my left {sock}.|Chiếc tất bên trái của mình bị thủng một lỗ.
astronaut|The {astronaut} walked on the moon.|Phi hành gia đi bộ trên mặt trăng.
granddaughter|Grandpa and his {granddaughter} are feeding the birds.|Ông và cháu gái đang cho chim ăn.
orphan|The {orphan} lost his parents in the war.|Cậu bé mồ côi này mất bố mẹ trong chiến tranh.
scissors|Cut the paper with these {scissors}.|Bạn cắt giấy bằng cái kéo này nhé.
seaside|We spent a week at the {seaside}.|Bọn mình ở vùng ven biển một tuần.|beach, coast
shampoo|Wash your hair with this {shampoo}.|Bạn gội đầu bằng dầu gội này nhé.
silently|The cat walked {silently} across the room.|Con mèo lặng lẽ đi ngang căn phòng.|quietly
inexpensive|The food is good and {inexpensive}.|Đồ ăn ngon mà không đắt.
invent|Who {invented} the telephone?|Ai phát minh ra điện thoại?
traveler|The {traveler} has been to fifty countries.|Người đi du lịch này đã đến năm mươi nước.
windy|It's too {windy} for an umbrella today.|Hôm nay nhiều gió quá, không che ô được.
disturb|Don't {disturb} your father. He's working.|Đừng làm phiền bố. Bố đang làm việc.|bother
impatient|He's {impatient} and hates waiting.|Anh ấy thiếu kiên nhẫn và ghét chờ đợi.
plural|The {plural} of "child" is "children".|Số nhiều của "child" là "children".
suitcase|She put her clothes in a {suitcase}.|Cô ấy xếp quần áo vào va li.
pea|A {pea} is a small, round, green vegetable.|Đậu Hà Lan là loại rau nhỏ, tròn, màu xanh.
amused|She wasn't {amused} by his silly joke.|Cô ấy không thấy buồn cười vì câu đùa ngớ ngẩn của anh ấy.
playful|The young cat is {playful} and loves this toy.|Chú mèo con tinh nghịch và mê món đồ chơi này.
tidy|Her room is always clean and {tidy}.|Phòng cô ấy lúc nào cũng sạch sẽ, gọn gàng.
beginner|I'm a {beginner}, so please speak slowly.|Mình là người mới bắt đầu, nên bạn nói chậm thôi nhé.
comb|He keeps a small {comb} for his hair.|Anh ấy mang theo cái lược nhỏ để chải tóc.
dishonest|He lies a lot. He's {dishonest}.|Anh ta nói dối nhiều. Anh ta không trung thực.
pronunciation|Her English {pronunciation} is very clear.|Cách phát âm tiếng Anh của cô ấy rất rõ.
surname|His first name is Nam. What's his {surname}?|Tên anh ấy là Nam. Còn họ là gì?
ancestor|His {ancestors} came from China 200 years ago.|Tổ tiên của anh ấy đến từ Trung Quốc 200 năm trước.
cheque|British people don't often pay by {cheque} now.|~Giờ người Anh không hay trả tiền bằng séc nữa.
fisherman|The {fisherman} goes out to sea at night.|Ngư dân ra khơi vào ban đêm.
unforgettable|Our trip to Paris was {unforgettable}.|Chuyến đi Paris của bọn mình không thể quên được.
pear|Do you want an apple or a {pear}?|Bạn muốn ăn táo hay lê?
annoy|His bad jokes {annoy} everyone.|Mấy câu đùa vô duyên của anh ấy làm ai cũng bực.|bother
liter|She drinks a {liter} of water every morning.|~Sáng nào cô ấy cũng uống một lít nước.
motorway|British cars go very fast on the {motorway}.|Xe ở Anh chạy rất nhanh trên đường cao tốc.|highway
tram|The old {tram} runs through the city streets.|Chiếc tàu điện cũ chạy qua các con phố.
sew|Can you {sew} this button on my shirt?|Bạn khâu cái cúc này vào áo cho mình được không?
uneasy|She feels {uneasy} when she's alone at night.|Cô ấy thấy bất an khi ở một mình ban đêm.
cafeteria|The students eat lunch in the school {cafeteria}.|Học sinh ăn trưa ở nhà ăn của trường.
cupboard|The cups are in the kitchen {cupboard}.|Mấy cái cốc ở trong tủ bếp.
lemonade|A glass of cold {lemonade} is great in summer.|Mùa hè uống một ly nước chanh lạnh thì tuyệt.
timetable|Look at the {timetable}. We have English at ten.|Xem thời khóa biểu đi. Mười giờ mình có môn tiếng Anh.|schedule
dizzy|Boats make me feel {dizzy}.|Đi thuyền làm mình chóng mặt.
handbag|She keeps her phone in her {handbag}.|Cô ấy để điện thoại trong túi xách tay.|purse, bag
toothbrush|You need a new {toothbrush} every three months.|Ba tháng một lần, bạn cần bàn chải đánh răng mới.
midday|The sun is strongest at {midday}.|Mặt trời gay gắt nhất vào giữa trưa.|noon
spaceship|The {spaceship} is flying to the moon.|Con tàu vũ trụ đang bay đến mặt trăng.
sunflower|A {sunflower} is tall and yellow.|Hoa hướng dương cao và có màu vàng.
learner|A good language {learner} practices every day.|Người học ngoại ngữ giỏi luyện tập mỗi ngày.
adjective|The word "beautiful" is an {adjective}.|Từ "beautiful" là tính từ.
angrily|He shouted {angrily} at the dog.|Anh ấy tức giận quát con chó.
# A2 11
cooker|In British homes, the {cooker} is in the kitchen.|Trong nhà người Anh, bếp nấu nằm ở phòng bếp.|stove
lunchtime|The restaurant is always full at {lunchtime}.|Nhà hàng lúc nào cũng đông vào giờ ăn trưa.
racket|You need a {racket} to play tennis.|Chơi quần vợt thì cần có cây vợt.
roundabout|Turn left at the next {roundabout}.|Đến vòng xoay tiếp theo thì rẽ trái.
melon|This {melon} is sweet and orange inside.|Quả dưa lưới này ngọt, ruột màu cam.
weekday|Monday is a {weekday}, but Sunday isn't.|Thứ Hai là ngày trong tuần, còn Chủ nhật thì không.
headphone|He listens to music with his {headphones}.|Anh ấy nghe nhạc bằng tai nghe.
punctuation|This sentence has no {punctuation}. Add a question mark.|Câu này không có dấu câu. Thêm dấu hỏi vào đi.
badminton|They play {badminton} in the park every evening.|Tối nào họ cũng chơi cầu lông trong công viên.
swimsuit|Bring your {swimsuit}. The hotel has a pool.|Mang đồ bơi theo nhé. Khách sạn có hồ bơi.|bathing suit
injure|Don't run on the ice. You could {injure} yourself.|Đừng chạy trên băng, kẻo tự làm bị thương.
receptionist|The {receptionist} gave us our room keys.|Nhân viên lễ tân đưa chìa khóa phòng cho bọn mình.
stair|The bottom {stair} is broken. Watch your step.|Bậc cầu thang dưới cùng bị hỏng. Bước cẩn thận nhé.|step
thunderstorm|The dog is afraid of the {thunderstorm}.|Con chó sợ cơn dông.
unimportant|Forget it. It's a small, {unimportant} thing.|Quên đi. Chuyện nhỏ, không quan trọng.
armchair|Grandpa fell asleep in his {armchair}.|Ông ngủ quên trên ghế bành.
kilometer|The bank is one {kilometer} from here.|~Ngân hàng cách đây một ki-lô-mét.
sleepless|He had a {sleepless} night before the exam.|Đêm trước kỳ thi, anh ấy mất ngủ.
laziness|He lost his job because of his {laziness}.|Anh ấy mất việc vì sự lười biếng.
napkin|Clean your mouth with a {napkin}.|Bạn lau miệng bằng khăn ăn đi.
skateboarding|{Skateboarding} is popular with city kids.|Trẻ con thành phố rất thích môn trượt ván.
snowboarding|They go {snowboarding} in the mountains.|Họ lên núi trượt ván tuyết.
tablespoon|Add one {tablespoon} of oil to the pan.|Cho một thìa canh dầu vào chảo.
grandchild|This baby is her first {grandchild}.|Em bé này là đứa cháu đầu tiên của bà.
bookshop|This London {bookshop} sells old books.|Hiệu sách ở London này bán sách cũ.|bookstore
earring|She lost an {earring}. Now she has only one.|Cô ấy mất một chiếc khuyên tai. Giờ chỉ còn một chiếc.
frighten|The storm will {frighten} the children.|Cơn bão sẽ làm bọn trẻ hoảng sợ.|scare
drugstore|Americans buy medicine at a {drugstore}.|Người Mỹ mua thuốc ở hiệu thuốc.
blackboard|The teacher is writing on the {blackboard}.|Cô giáo đang viết lên bảng đen.
escalator|Hold the child's hand on the {escalator}.|Khi đi thang cuốn, nhớ nắm tay trẻ nhỏ.
kilogram|This bag of rice weighs one {kilogram}.|~Túi gạo này nặng một ki-lô-gam.
businesswoman|She is a rich {businesswoman} with five shops.|Bà ấy là một nữ doanh nhân giàu có với năm cửa hàng.
guidebook|This {guidebook} lists the best hotels in Hanoi.|Sách hướng dẫn du lịch này liệt kê khách sạn tốt nhất Hà Nội.
bookshelf|Put the book back on the {bookshelf}.|Bạn để sách lại lên giá sách nhé.
centimeter|One {centimeter} is much shorter than a meter.|~Một xăng-ti-mét ngắn hơn một mét rất nhiều.
pollute|Factories {pollute} the air and rivers.|Nhà máy làm ô nhiễm không khí và sông ngòi.
terrify|Snakes {terrify} my sister. She runs away.|Rắn làm chị mình khiếp sợ. Chị ấy chạy mất.
bookcase|This {bookcase} has glass doors.|Tủ sách này có cửa kính.
toothache|She has a {toothache} and must see the dentist.|Cô ấy bị đau răng, phải đi khám nha sĩ.
schoolwork|Too much TV is bad for his {schoolwork}.|Xem tivi nhiều quá không tốt cho bài vở ở trường của cậu ấy.|homework
granddad|My {granddad} is eighty, and he still drives.|Ông mình tám mươi tuổi mà vẫn lái xe.|grandpa, grandfather
headteacher|The {headteacher} of this British school is strict.|Hiệu trưởng của ngôi trường Anh này rất nghiêm.
raincoat|It's raining. Wear your {raincoat}.|Trời đang mưa. Bạn mặc áo mưa vào đi.
omelet|He used three eggs to make an {omelet}.|Anh ấy dùng ba quả trứng để làm món trứng tráng.
policewoman|A {policewoman} helped the lost child. She was kind.|Một nữ cảnh sát giúp đứa trẻ bị lạc. Cô ấy tốt bụng.
stomachache|He ate too much candy and got a {stomachache}.|Cậu bé ăn nhiều kẹo quá nên bị đau bụng.
brand|Which {brand} of coffee do you buy?|Bạn mua cà phê của thương hiệu nào?
influence|Parents have a strong {influence} on their children.|Bố mẹ có sự ảnh hưởng lớn đến con cái.
appreciate|Thank you. We really {appreciate} your help.|Cảm ơn bạn. Bọn mình rất trân trọng sự giúp đỡ này.
pack|{Pack} your bags. We leave in an hour.|Xếp đồ vào túi đi. Một tiếng nữa mình đi.
creative|She is {creative} and always has new ideas.|Cô ấy sáng tạo, lúc nào cũng có ý tưởng mới.
attitude|He's rude and has a bad {attitude}.|Anh ta thô lỗ và có thái độ tệ.
replace|We need to {replace} this broken TV.|Bọn mình cần thay thế chiếc tivi hỏng này.
discover|You will {discover} many new things in this book.|Bạn sẽ khám phá nhiều điều mới trong cuốn sách này.
flood|After three days of rain, there was a {flood}.|Sau ba ngày mưa, lũ lụt xảy ra.
advertisement|There's an {advertisement} for shoes on this page.|Trang này có một mẩu quảng cáo giày.
balcony|She has flowers on the {balcony} of her apartment.|~Cô ấy trồng hoa ở ban công căn hộ.
# B1 1
because of|We couldn't play tennis {because of} the heavy rain.|Bọn mình không chơi quần vợt được do mưa to.|due to
even|Two, four and six are {even} numbers.|Hai, bốn, sáu là các số chẵn.
used to|He {used to} smoke, but he stopped last year.|Trước đây anh ấy hay hút thuốc, nhưng năm ngoái bỏ rồi.
part-time|She studies in the morning and has a {part-time} job at night.|Cô ấy sáng đi học, tối làm việc bán thời gian.
top|He is one of the {top} players in the world.|Anh ấy là một trong những cầu thủ hàng đầu thế giới.|best, leading
live|The match will be {live} on TV tonight, not recorded.|Trận đấu sẽ chiếu trực tiếp trên tivi tối nay, không phải ghi hình lại.
including|Ten people came, {including} two children.|Có mười người đến, trong đó có hai trẻ em.
service|The food was good, but the {service} was very slow.|Đồ ăn ngon nhưng phục vụ chậm quá.
full-time|After college, she got a {full-time} job, eight hours a day.|Học xong đại học, cô ấy có việc toàn thời gian, tám tiếng một ngày.
general|This book gives a {general} idea of world history.|Cuốn sách này cho cái nhìn chung về lịch sử thế giới.
per|The room costs fifty dollars {per} night.|Phòng này giá năm mươi đô một đêm.|a, each
president|The {president} of the country lives in a big white house.|Tổng thống nước đó sống trong một ngôi nhà lớn màu trắng.
working|He is {working} at the office today, not at home.|Hôm nay anh ấy làm việc ở văn phòng, không phải ở nhà.
able|After six lessons, she was {able} to swim.|Sau sáu buổi học, cô ấy đã có thể bơi.
level|Put up the picture so the two sides are {level}.|Bạn treo tranh sao cho hai bên cao ngang nhau nhé.|even
hit|Her new song is a big {hit}. Everybody is singing it.|Bài mới của cô ấy rất ăn khách. Ai cũng hát theo.|success
past|She has been ill for the {past} two weeks.|Hai tuần vừa qua cô ấy bị ốm.|last
series|There are seven books in this {series}.|Bộ truyện này có bảy cuốn.
leave|She is on {leave} this week, so call her on Monday.|Tuần này cô ấy nghỉ phép, thứ Hai bạn hãy gọi nhé.|holiday, vacation
whether|I don't know {whether} to stay or go.|Mình không biết nên ở lại hay đi.
development|Good food is important for a child's {development}.|Ăn uống tốt rất quan trọng cho sự phát triển của trẻ.|growth
available|Sorry, there are no rooms {available} tonight.|Rất tiếc, tối nay không còn phòng trống.|free, left
former|The {former} teacher of this class now works at a bank.|Cô giáo cũ của lớp này giờ làm ở ngân hàng.|old, previous
sometimes|She usually walks to school, but {sometimes} she takes the bus.|Cô ấy thường đi bộ tới trường, nhưng thỉnh thoảng đi xe buýt.|occasionally
current|Her {current} job is better than her last one.|Công việc hiện tại của cô ấy tốt hơn việc trước.|present
process|Learning a language is a long {process}.|Học một ngôn ngữ là cả một quá trình dài.
instead of|He drank tea {instead of} coffee this morning.|Sáng nay anh ấy uống trà thay vì cà phê.
main|The {main} reason for his success is hard work.|Lý do chính giúp anh ấy thành công là chăm chỉ.|principal, chief, primary
department|She works in the sales {department} of a big company.|Cô ấy làm ở phòng kinh doanh của một công ty lớn.
full stop|In British English, a sentence ends with a {full stop}.|Trong tiếng Anh ở Anh, câu kết thúc bằng dấu chấm.|period
rest|You look tired. Sit down and {rest} for a while.|Trông bạn mệt đấy. Ngồi xuống nghỉ một lát đi.|relax
term|This medical {term} is hard for most people to understand.|Thuật ngữ y khoa này khó hiểu với hầu hết mọi người.|word
land|After weeks at sea, the men finally saw {land}.|Sau nhiều tuần trên biển, cuối cùng họ cũng thấy đất liền.
record|Keep a {record} of the money you spend.|Bạn hãy ghi chép lại số tiền mình tiêu.|note
total|The {total} cost of the trip was 300 dollars.|Tổng chi phí chuyến đi là 300 đô.
second-hand|A new car costs too much. Let's buy a {second-hand} one.|Xe mới đắt quá. Mình mua xe đã qua sử dụng đi.|used
security|You must go through {security} before you get on the plane.|Bạn phải qua cửa an ninh trước khi lên máy bay.
county|This {county} in England has twenty small towns.|Hạt này ở nước Anh có hai mươi thị trấn nhỏ.
hard-working|She is a {hard-working} student who studies every night.|Cô ấy là học sinh chăm chỉ, tối nào cũng học bài.
industry|Many people in this city work in the car {industry}.|Nhiều người ở thành phố này làm trong ngành sản xuất ô tô.
out-of-date|This is an {out-of-date} map. The new road isn't on it.|Bản đồ này lỗi thời rồi. Con đường mới không có trên đó.|old
up-to-date|Check the website for {up-to-date} information about the weather.|Bạn xem trang web để có thông tin thời tiết mới nhất nhé.|current
present|The {present} manager started last year.|Quản lý hiện tại bắt đầu làm từ năm ngoái.|current
press|To start the machine, {press} the green button.|Muốn bật máy thì bạn nhấn nút xanh.|push, hit
face to face|They wrote emails for years before they met {face to face}.|Họ viết email cho nhau nhiều năm rồi mới gặp trực tiếp.|in person
relationship|She has a close {relationship} with her sister.|Cô ấy và em gái rất thân thiết với nhau.
amount|He spends a large {amount} of money on clothes.|Anh ấy tiêu một khoản tiền lớn vào quần áo.|sum
fall|In the {fall}, American children jump in the dry leaves.|Mùa thu, trẻ em Mỹ hay nhảy vào đống lá khô.|autumn
league|Our football team finished first in the {league} this year.|Năm nay đội bóng của mình đứng đầu giải.
management|The hotel is under new {management}, and everything has changed.|Khách sạn đã có ban quản lý mới, mọi thứ đều thay đổi.
central|The hotel is in {central} London, near all the shops.|Khách sạn nằm ở trung tâm London, gần mọi cửa hàng.
paid|She gets four weeks of {paid} holiday every year.|Mỗi năm cô ấy được nghỉ bốn tuần có lương.
various|The shirt comes in {various} colors: red, blue, green and white.|Áo này có nhiều màu khác nhau: đỏ, xanh dương, xanh lá, trắng.|different, several
chief|The {chief} cause of the fire was an old heater.|Nguyên nhân chính của vụ cháy là cái máy sưởi cũ.|main, principal
property|Don't walk here. This land is private {property}.|Đừng đi vào đây. Đất này là tài sản riêng.
amazing|What an {amazing} trick! How did he do that?|Trò ảo thuật tuyệt vời quá! Anh ấy làm kiểu gì vậy?|incredible, wonderful, fantastic
economic|People lost their jobs during the country's {economic} problems.|Khi kinh tế đất nước gặp khó khăn, nhiều người mất việc.
involved|Three cars were {involved} in the accident.|Có ba chiếc xe liên quan đến vụ tai nạn.
serious|It's not a {serious} problem. We can fix it quickly.|Không phải vấn đề nghiêm trọng đâu. Bọn mình sửa nhanh thôi.|big
decision|Think carefully before you make a {decision}.|Hãy nghĩ kỹ trước khi đưa ra quyết định.
entire|She read the {entire} book in one day.|Cô ấy đọc hết cả cuốn sách trong một ngày.|whole
written|You need to pass both a {written} test and a speaking test.|Bạn phải đậu cả bài thi viết lẫn bài thi nói.
council|The city {council} decided to build a new park.|Hội đồng thành phố quyết định xây công viên mới.
increase|There was a big {increase} in the price of rice this year.|Năm nay giá gạo tăng mạnh.|rise
legal|It is not {legal} to drive without a license.|Lái xe không có bằng là không hợp pháp.
race|Ten runners started the {race}, but only six finished.|Mười người bắt đầu cuộc đua, nhưng chỉ sáu người về đích.
union|The workers joined a {union} to ask for better pay.|Công nhân tham gia công đoàn để đòi lương cao hơn.
career|He began his {career} as a singer at sixteen.|Anh ấy bắt đầu sự nghiệp ca hát năm mười sáu tuổi.
loss|The {loss} of his wife made him very sad.|Mất vợ, ông ấy rất đau buồn.|death
army|Her brother is a soldier in the {army}.|Anh trai cô ấy là lính trong quân đội.|military
huge|The elephant was {huge}, as big as a house!|Con voi khổng lồ, to bằng cả ngôi nhà!|enormous, giant, massive
risk|There is a {risk} of fire when the forest is dry.|Khi rừng khô thì có nguy cơ cháy.|danger
self-service|It's a {self-service} restaurant, so take a plate and choose your food.|Đây là quán tự phục vụ nên bạn cứ lấy đĩa rồi chọn món.
district|The hotel is in the business {district} of the city.|Khách sạn nằm ở khu kinh doanh của thành phố.|area, part
percent|Fifty {percent} is the same as half.|Năm mươi phần trăm cũng là một nửa.
growth|Sun and water are important for the {growth} of plants.|Nắng và nước rất quan trọng cho sự phát triển của cây.|development
charge|There is no extra {charge} for breakfast. It's free.|Bữa sáng không tính thêm phí. Miễn phí nhé.|cost, fee
limited|We have a {limited} number of tickets, so book early.|Số vé có giới hạn nên bạn hãy đặt sớm.|small
network|All the computers in the office are on the same {network}.|Mọi máy tính trong văn phòng đều dùng chung một mạng.
provided|You can go out, {provided} you finish your homework first.|Con được đi chơi, với điều kiện làm xong bài tập trước.|if, as long as
via|We flew to London {via} Paris and changed planes there.|Bọn mình bay đến London qua Paris và đổi máy bay ở đó.|through
treatment|The doctor said the {treatment} would take six weeks.|Bác sĩ nói đợt điều trị sẽ kéo dài sáu tuần.
completely|The glass is {completely} empty. There's nothing left.|Cái ly hoàn toàn trống không. Không còn gì cả.|totally, entirely
despite|They played outside {despite} the cold weather.|Bất chấp trời lạnh, họ vẫn chơi ngoài trời.|in spite of
individual|Each {individual} learns in a different way.|Mỗi cá nhân có một cách học khác nhau.|person
leading|She is one of the {leading} doctors in the country.|Cô ấy là một trong những bác sĩ hàng đầu cả nước.|top, best
previous|He liked his {previous} school more than this one.|Cậu ấy thích trường trước hơn trường này.|old, last, former
region|This {region} in the north gets a lot of snow.|Vùng này ở phía bắc có nhiều tuyết.|area
sort|What {sort} of music do you listen to?|Bạn nghe thể loại nhạc nào?|kind, type
air force|She flies planes for the {air force}.|Cô ấy lái máy bay cho không quân.
link|Click on this {link} to open the page.|Bạn bấm vào đường dẫn này để mở trang.
next door|Our neighbors {next door} have three noisy dogs.|Hàng xóm sát vách nhà mình có ba con chó ồn ào.
positive|Try to stay {positive}. Things will get better.|Cố gắng lạc quan lên. Mọi chuyện sẽ khá hơn thôi.
throughout|The museum is open {throughout} the year, even on holidays.|Bảo tàng mở cửa suốt cả năm, kể cả ngày lễ.
absolutely|You are {absolutely} right! I agree with every word.|Bạn hoàn toàn đúng! Mình đồng ý từng chữ.|completely, totally
immediately|Call me {immediately} when you hear any news.|Có tin gì thì gọi mình ngay lập tức nhé.|right away, at once
unless|You will be late {unless} you leave now.|Bạn sẽ trễ, trừ khi đi ngay bây giờ.
construction|The {construction} of the new bridge took five years.|Việc xây cây cầu mới mất năm năm.|building
justice|The family wants {justice} for the death of their son.|Gia đình muốn đòi công lý cho cái chết của con trai.
movement|The cat watched every {movement} of the bird.|Con mèo quan sát từng cử động của con chim.|move
# B1 2
safety|For your {safety}, please wear a seat belt.|Vì sự an toàn của bạn, hãy thắt dây an toàn.
definitely|This is {definitely} my bag. It has my name on it.|Đây chắc chắn là túi của mình. Có tên mình trên đó.|certainly, clearly
particularly|She loves fruit, {particularly} apples.|Cô ấy mê trái cây, đặc biệt là táo.|especially
generally|Women {generally} live longer than men.|Nhìn chung phụ nữ sống thọ hơn đàn ông.|usually, normally
global|Dirty air is a {global} problem. Every country has it.|Không khí bẩn là vấn đề toàn cầu. Nước nào cũng gặp.
judge|The {judge} listened to both sides before he decided.|Thẩm phán nghe cả hai bên rồi mới quyết định.
annual|The company's {annual} party is always in December.|Bữa tiệc hằng năm của công ty luôn vào tháng Mười Hai.|yearly
battle|Many soldiers died in that {battle}.|Nhiều người lính đã chết trong trận đó.|fight
insurance|The {insurance} paid for his car after the accident.|Sau tai nạn, bảo hiểm đã chi trả cho chiếc xe của anh ấy.
majority|The {majority} of students walk to school. Only two drive.|Đa số học sinh đi bộ đến trường. Chỉ hai người lái xe.
opening|Hundreds of people came to the {opening} of the new store.|Hàng trăm người đến dự buổi khai trương cửa hàng mới.
stupid|That was a {stupid} mistake. I didn't think at all.|Lỗi đó thật ngu ngốc. Mình chẳng suy nghĩ gì cả.|silly, foolish
active|Grandpa is still {active}. He swims every morning.|Ông vẫn rất năng động. Sáng nào ông cũng bơi.
administration|She does the office {administration}: papers, emails and bills.|Cô ấy lo việc hành chính của văn phòng: giấy tờ, email, hóa đơn.
approach|The old way didn't help. Let's try a new {approach}.|Cách cũ không ăn thua. Mình thử hướng tiếp cận mới đi.|method, way
cancer|Smoking can cause many kinds of {cancer}.|Hút thuốc có thể gây nhiều loại ung thư.
civil|This airport is for {civil} flights, not for soldiers.|Sân bay này dành cho các chuyến bay dân sự, không phục vụ quân đội.|civilian
defense|The team has a strong {defense}. It's hard to get past them.|Đội này phòng thủ rất chắc. Khó mà vượt qua được họ.
independent|She is {independent} now and pays for everything herself.|Giờ cô ấy tự lập rồi, tự trả tiền mọi thứ.
none|He asked for some cake, but there was {none} left.|Anh ấy xin ít bánh, nhưng chẳng còn cái nào.
wonder|The bridge is a {wonder} of the modern world.|Cây cầu là một kỳ quan của thế giới hiện đại.
awesome|That concert was {awesome}! I want to go again.|Buổi hòa nhạc đó quá đỉnh! Mình muốn đi lần nữa.|amazing, great, wonderful, fantastic
commercial|This is a {commercial} street with many shops and banks.|Đây là con phố buôn bán, có nhiều cửa hàng và ngân hàng.
first lady|The country's leader and the {first lady} waved from the plane.|Nhà lãnh đạo và phu nhân vẫy tay từ máy bay.
operation|He is in the hospital after an {operation} on his knee.|Anh ấy đang nằm viện sau ca mổ đầu gối.
organization|This {organization} helps poor children go to school.|Tổ chức này giúp trẻ em nghèo được đi học.
analysis|After a careful {analysis} of the numbers, they found the mistake.|Sau khi phân tích kỹ các con số, họ tìm ra lỗi sai.
first floor|In the US, you enter a building on the {first floor}.|Ở Mỹ, vào tòa nhà là bạn đang ở tầng một.
marriage|After forty years of {marriage}, they are still in love.|Sau bốn mươi năm chung sống, họ vẫn yêu nhau.
skin|Too much sun is bad for your {skin}.|Nắng nhiều quá có hại cho da của bạn.
thus|He didn't study, and {thus} he failed the exam.|Anh ấy không học bài, do đó thi trượt.|therefore, so
damage|Be careful! Water will {damage} your phone.|Cẩn thận! Nước sẽ làm hỏng điện thoại của bạn đấy.
directly|If you have a problem, speak to the manager {directly}.|Có vấn đề gì thì bạn cứ nói trực tiếp với quản lý.|in person, face to face
disease|Dirty water can carry {disease}.|Nước bẩn có thể mang mầm bệnh.|illness
gay|He told his parents that he is {gay} and has a boyfriend.|Anh ấy nói với bố mẹ rằng mình đồng tính và đã có bạn trai.
professor|The {professor} teaches history at Hanoi University.|Vị giáo sư này dạy lịch sử ở Đại học Hà Nội.
common sense|Use your {common sense}! Don't put your phone in water.|Cứ theo lẽ thường mà nghĩ chứ! Đừng nhúng điện thoại vào nước.
effective|This medicine is very {effective}. My headache went away in minutes.|Thuốc này rất hiệu quả. Vài phút là mình hết đau đầu.
heart attack|He had a {heart attack} and needed a doctor fast.|Ông ấy lên cơn đau tim và cần bác sĩ gấp.
highly|It was a {highly} successful film. Millions of people saw it.|Đó là bộ phim cực kỳ thành công. Hàng triệu người đã xem.|very, extremely
reality|Being famous looks easy, but the {reality} is different.|Nổi tiếng trông thì dễ, nhưng thực tế lại khác.|truth
agreement|After hours of talking, the two sides reached an {agreement}.|Sau nhiều giờ bàn bạc, hai bên đã đi đến thỏa thuận.
bank account|She puts money into her {bank account} every month.|Tháng nào cô ấy cũng gửi tiền vào tài khoản ngân hàng.
Christian|They go to church every Sunday. They're a {Christian} family.|Chủ nhật nào họ cũng đi nhà thờ. Đó là một gia đình theo đạo Cơ Đốc.
comment|She wrote a kind {comment} under my photo.|Cô ấy để lại một lời bình luận dễ thương dưới ảnh của mình.
equipment|The shop sells sports {equipment}, like balls and shoes.|Cửa hàng bán dụng cụ thể thao như bóng và giày.
eventually|We waited for two hours, and {eventually} the bus came.|Bọn mình đợi hai tiếng, cuối cùng xe buýt cũng đến.|finally
holy|This temple is a {holy} place. Please take off your shoes.|Ngôi đền này là nơi linh thiêng. Bạn hãy cởi giày ra nhé.
otherwise|Hurry up! {Otherwise}, we will miss the train.|Nhanh lên! Nếu không thì mình lỡ tàu mất.
responsible|Parents are {responsible} for their children.|Cha mẹ có trách nhiệm với con cái.
cell|Every living thing starts as one very small {cell}.|Mọi sinh vật đều bắt đầu từ một tế bào rất nhỏ.
economy|Tourists bring money, which is good for the {economy}.|Khách du lịch mang tiền đến, có lợi cho nền kinh tế.
foot|He hurt his left {foot} while playing football.|Anh ấy bị đau bàn chân trái khi đá bóng.
mass|In that factory, {mass} production makes toys very cheap.|Ở nhà máy đó, nhờ sản xuất hàng loạt mà đồ chơi rất rẻ.
mission|The soldiers' {mission} was to find the lost children.|Nhiệm vụ của những người lính là tìm bọn trẻ bị lạc.|job, task
politics|She reads about the government because she's interested in {politics}.|Cô ấy đọc tin về chính phủ vì quan tâm đến chính trị.
question mark|Every question in English ends with a {question mark}.|Câu hỏi nào trong tiếng Anh cũng kết thúc bằng dấu hỏi.
status|You can check the {status} of your order online.|Bạn có thể xem tình trạng đơn hàng trên mạng.
application|She sent her job {application} to ten companies.|Cô ấy gửi đơn xin việc tới mười công ty.
complex|The human brain is very {complex}. It isn't simple at all.|Não người rất phức tạp. Chẳng đơn giản chút nào.|complicated
location|The hotel is in a great {location}, right next to the beach.|Khách sạn ở vị trí tuyệt vời, ngay sát bãi biển.|place, position
channel|This show is boring. Can you change the {channel}?|~Chương trình này chán quá. Bạn chuyển kênh được không?
distance|The {distance} between the two cities is 100 kilometers.|Khoảng cách giữa hai thành phố là 100 cây số.
finding|The scientist wrote about his latest {finding}.|Nhà khoa học viết về phát hiện mới nhất của mình.|discovery
northern|It's colder in the {northern} part of the country.|Miền Bắc của đất nước lạnh hơn.
protection|A hat gives you {protection} from the sun.|Đội mũ giúp bạn che chắn khỏi nắng.
religious|Christmas is a {religious} holiday for many people.|Với nhiều người, Giáng sinh là ngày lễ tôn giáo.
engine|The car won't start. There's a problem with the {engine}.|Xe không nổ máy. Động cơ bị trục trặc rồi.|motor
southern|It's always hot in the {southern} part of Vietnam.|Miền Nam Việt Nam lúc nào cũng nóng.
critical|The next few hours are {critical} for the sick child.|Vài giờ tới cực kỳ quan trọng với đứa trẻ đang ốm.|very important, important
digital|This {digital} clock shows numbers. It has no hands.|Đồng hồ điện tử này hiện số. Nó không có kim.
fire station|There are three red fire trucks at the {fire station}.|Ở trạm cứu hỏa có ba chiếc xe chữa cháy màu đỏ.
mental|Sleep is important for your {mental} health, not just your body.|Giấc ngủ quan trọng cho sức khỏe tinh thần, không chỉ cho cơ thể.
score|What's the {score}? Two to one, and we're winning!|Tỉ số bao nhiêu rồi? Hai một, bên mình đang thắng!
surface|The {surface} of the lake is as smooth as glass.|Mặt hồ phẳng lặng như gương.
totally|Sorry, I {totally} forgot about our lunch!|Xin lỗi, mình quên béng mất vụ hẹn ăn trưa!|completely
benefit|One {benefit} of living here is the clean air.|Một cái lợi khi sống ở đây là không khí trong lành.|advantage
fund|They started a {fund} to help sick children.|Họ lập một quỹ để giúp trẻ em bị bệnh.
hearing|Speak up, please. Grandma's {hearing} isn't very good.|Bạn nói to lên nhé. Tai bà không thính lắm.
primary school|British children start {primary school} when they are five.|Trẻ em Anh vào tiểu học khi năm tuổi.|elementary school
authority|Only the manager has the {authority} to open this door.|Chỉ quản lý mới có quyền mở cánh cửa này.|power, right
basis|Trust is the {basis} of a good friendship.|Lòng tin là nền tảng của một tình bạn tốt.|foundation
brand-new|This isn't a used car. It's {brand-new}!|Đây không phải xe cũ đâu. Nó mới tinh!
dude|Hey, {dude}! How have you been?|Này ông bạn! Dạo này thế nào?|man, buddy
foundation|Good reading skills are the {foundation} of a good education.|Kỹ năng đọc tốt là nền tảng của việc học.|basis
gain|If you eat too much cake, you will {gain} weight.|Ăn nhiều bánh quá thì bạn sẽ tăng cân đấy.|put on
rise|Prices {rise} every year, but our pay stays the same.|Giá cả năm nào cũng tăng, mà lương mình vẫn thế.|increase, go up
soul|Good music is food for the {soul}.|Nhạc hay là món ăn cho tâm hồn.|spirit, mind
supply|These farms {supply} milk to the whole city.|Các nông trại này cung cấp sữa cho cả thành phố.|provide
weird|What a {weird} dream! My cat was driving a bus.|Giấc mơ kỳ lạ thật! Con mèo của mình lái xe buýt.|strange, crazy, odd
artist|The {artist} sold her painting for a lot of money.|Nữ họa sĩ bán bức tranh của mình được nhiều tiền.|painter
edition|This is the first {edition} of the book, from 1950.|Đây là ấn bản đầu tiên của cuốn sách, từ năm 1950.
engineering|He studies {engineering} because he wants to build bridges.|Anh ấy học ngành kỹ thuật vì muốn xây cầu.
institute|She studies plants and animals at a science {institute}.|Cô ấy nghiên cứu cây cối và động vật ở một viện khoa học.
obviously|He is crying, so {obviously} he is not happy.|Anh ấy đang khóc, rõ ràng là không vui rồi.|clearly
option|You have two {options}: take the train or drive.|Bạn có hai lựa chọn: đi tàu hoặc lái xe.|choices
bet|He {bet} ten dollars on the black horse and lost.|Anh ấy cá mười đô vào con ngựa đen và thua.
firm|She is a lawyer at a big {firm} in the city.|Cô ấy là luật sư ở một hãng lớn trong thành phố.|company
spirit|The team lost, but their {spirit} is still strong.|Đội thua rồi, nhưng tinh thần vẫn vững.
aware|Are you {aware} of the dangers of smoking?|Bạn có biết hút thuốc nguy hiểm thế nào không?|conscious
# B1 3
eastern|The sun comes up over the {eastern} hills.|Mặt trời mọc trên những ngọn đồi phía đông.
nor|He doesn't read books, {nor} does he watch TV.|Anh ấy không đọc sách, cũng không xem tivi.
progress|Her English is getting better. She's making good {progress}.|Tiếng Anh của cô ấy khá lên rồi. Cô ấy tiến bộ tốt đấy.
proud|He came first in the class, and his parents were very {proud}.|Cậu ấy đứng nhất lớp, bố mẹ rất tự hào.
require|These plants {require} a lot of water.|Mấy cây này cần rất nhiều nước.|need
van|The workers put their tools in the back of the {van}.|Mấy người thợ để đồ nghề ở phía sau xe tải nhỏ.|truck
concept|Time is a difficult {concept} for young children.|Thời gian là khái niệm khó với trẻ nhỏ.|idea
journal|She writes about her day in a {journal} before bed.|Trước khi ngủ, cô ấy viết nhật ký về một ngày của mình.|diary
leadership|The team won because of the captain's strong {leadership}.|Đội thắng nhờ khả năng lãnh đạo tốt của đội trưởng.
length|The {length} of this table is two meters.|Chiều dài cái bàn này là hai mét.
onto|The cat jumped {onto} the table and ate the fish.|Con mèo nhảy lên bàn rồi ăn mất con cá.|on
rare|Snow is very {rare} in Vietnam. We almost never see it.|Tuyết rất hiếm ở Việt Nam. Gần như chẳng bao giờ thấy.|unusual
setting|The {setting} of this story is a small village in 1900.|Bối cảnh câu chuyện là một ngôi làng nhỏ năm 1900.
ad|I saw an {ad} for this phone on TV.|Mình thấy quảng cáo điện thoại này trên tivi.|advertisement, commercial
balance|She lost her {balance} and fell off the bike.|Cô ấy mất thăng bằng và ngã khỏi xe đạp.
connection|The internet {connection} here is very slow.|Kết nối mạng ở đây chậm lắm.
vehicle|A bus is a bigger {vehicle} than a car.|Xe buýt là loại xe to hơn ô tô.
volume|I can't hear the TV. Please turn up the {volume}.|Mình không nghe thấy tivi. Bạn vặn to âm lượng lên nhé.|sound
aid|Many countries sent food and {aid} after the flood.|Sau trận lụt, nhiều nước gửi thực phẩm và hàng viện trợ.|help
concerned|She's {concerned} about her son. He hasn't called for days.|Bà ấy lo cho con trai. Mấy ngày rồi nó chưa gọi về.|worried, anxious
cultural|The city has many {cultural} events, like music and dance festivals.|Thành phố có nhiều sự kiện văn hóa như lễ hội âm nhạc, nhảy múa.
guide|The {guide} showed us around the old city.|Hướng dẫn viên dẫn bọn mình tham quan phố cổ.
investigation|Police have started an {investigation} into the fire.|Cảnh sát đã mở cuộc điều tra vụ cháy.
slightly|He is only {slightly} taller than me, just one centimeter.|Anh ấy chỉ cao hơn mình một chút, có một phân thôi.|a little, a bit
treat|They {treat} their dog like a child.|Họ đối xử với con chó như con mình.
unique|There is nothing like it in the world. It's {unique}.|Trên đời không có gì giống nó. Nó là độc nhất.
variety|The market sells a wide {variety} of fruit.|Chợ bán đủ loại trái cây.|range, choice
violence|There is too much {violence} in this film: fights, guns, blood.|Phim này nhiều bạo lực quá: đánh nhau, súng, máu me.
edge|Don't put the glass so near the {edge} of the table.|Đừng để ly sát mép bàn như thế.|end, side
iron|This old gate is made of {iron}, so it's very heavy.|Cánh cổng cũ này làm bằng sắt nên rất nặng.
prepared|It may snow, so be {prepared} and bring warm clothes.|Có thể có tuyết, nên hãy chuẩn bị sẵn, mang theo đồ ấm.|ready
religion|People of every {religion} can visit this temple.|Người theo mọi tôn giáo đều có thể vào thăm ngôi đền này.
blog|She writes about her trips on her travel {blog}.|~Cô ấy viết về các chuyến đi trên blog du lịch của mình.
democratic|In a {democratic} country, people choose their leaders.|Ở một nước dân chủ, người dân chọn ra lãnh đạo.
ground floor|In Britain, you enter a building on the {ground floor}.|Ở Anh, vào tòa nhà là bạn đang ở tầng trệt.
honest|Be {honest}. Do you really like my new haircut?|Nói thật nhé. Bạn có thực sự thích kiểu tóc mới của mình không?
nuclear|{Nuclear} power lights many cities, but it can be dangerous.|Điện hạt nhân thắp sáng nhiều thành phố, nhưng có thể nguy hiểm.
port|The ship left the {port} early in the morning.|Con tàu rời cảng từ sáng sớm.|harbor
presence|The children were quiet in the {presence} of their teacher.|Có mặt cô giáo thì bọn trẻ ngồi im.
reduce|To lose weight, you should {reduce} the sugar in your food.|Muốn giảm cân, bạn nên bớt đường trong đồ ăn.|cut, lower, decrease
solid|Ice is {solid}, but water is not.|Đá là chất rắn, còn nước thì không.|hard
stress|Too much work can cause {stress}.|Làm việc quá nhiều có thể gây căng thẳng.
victory|The fans danced in the streets after the team's {victory}.|Người hâm mộ nhảy múa ngoài phố sau chiến thắng của đội.|win, success
entirely|These two brothers look {entirely} different.|Hai anh em này trông hoàn toàn khác nhau.|completely, totally
flat|The land here is {flat}. There are no hills.|Đất ở đây bằng phẳng. Không có đồi.|level
fuel|The car stopped because it had no {fuel}.|Xe dừng lại vì hết nhiên liệu.|gas, petrol
massive|They live in a {massive} house with twenty bedrooms.|Họ sống trong ngôi nhà đồ sộ có hai mươi phòng ngủ.|huge, enormous, giant
regional|Each part of the country has its own {regional} food.|Mỗi miền của đất nước đều có món ăn riêng của vùng.|local
session|There are two training {sessions} a week, on Monday and Friday.|Mỗi tuần có hai buổi tập, vào thứ Hai và thứ Sáu.
teaching|She loves children, so {teaching} is the perfect job for her.|Cô ấy yêu trẻ con nên dạy học là nghề hợp nhất.
upper|The {upper} floors of the hotel have the best views.|Mấy tầng trên của khách sạn có cảnh đẹp nhất.|top
alternative|The road is closed, so we need an {alternative} way.|Đường bị chặn nên bọn mình cần lối đi khác.|another, other, different
capacity|The stadium has a {capacity} of 40,000 people.|Sân vận động có sức chứa 40.000 người.
climate|The {climate} in Hanoi is hot and wet in summer.|Mùa hè, khí hậu Hà Nội nóng và ẩm.|weather
duty|It is a doctor's {duty} to help sick people.|Giúp người bệnh là bổn phận của bác sĩ.|job, responsibility
governor|The {governor} of California asked everyone to stay home.|Thống đốc California yêu cầu mọi người ở nhà.
industrial|This is an {industrial} city full of factories.|Đây là thành phố công nghiệp, đầy nhà máy.
joint|They're married and have a {joint} bank account.|Họ là vợ chồng và có tài khoản ngân hàng chung.|shared
remove|Please {remove} your shoes before you enter the house.|Bạn hãy cởi giày trước khi vào nhà.|take off
steel|These strong knives are made of {steel}.|Mấy con dao cứng này làm bằng thép.|metal
border|Trucks wait for hours to go over the {border} into China.|Xe tải chờ hàng giờ để qua biên giới sang Trung Quốc.
command|The dog sat down when he gave the {command}.|Con chó ngồi xuống khi anh ấy ra lệnh.|order
dating|Online {dating} is popular with young people these days.|Dạo này giới trẻ chuộng hẹn hò qua mạng.
enemy|Cats are the {enemy} of mice.|Mèo là kẻ thù của chuột.
ensure|Please {ensure} that all the windows are closed before you leave.|Trước khi về, bạn nhớ đảm bảo mọi cửa sổ đã đóng.|make sure
environmental|Dirty air is a big {environmental} problem in the city.|Không khí bẩn là vấn đề môi trường lớn ở thành phố.
limit|The speed {limit} here is 50 kilometers an hour.|Tốc độ tối đa ở đây là 50 cây số một giờ.
ocean|It took weeks to go across the {ocean} from Europe to America.|Phải mất nhiều tuần để vượt đại dương từ châu Âu sang châu Mỹ.|sea
proof|The police know he did it, but they have no {proof}.|Cảnh sát biết hắn làm, nhưng không có bằng chứng.|evidence
historical|It's a {historical} film about an old French king.|Đó là phim lịch sử về một vị vua Pháp ngày xưa.|history
honestly|{Honestly}, I don't know the answer. I'm not lying.|Thật lòng mà nói, mình không biết câu trả lời. Mình không nói dối đâu.|really, truly, to be honest
minimum|You need a {minimum} of ten people for a group ticket.|Muốn mua vé đoàn thì cần tối thiểu mười người.
flow|The {flow} of water in the river is very strong today.|Hôm nay dòng nước trên sông chảy rất mạnh.
stuck|The door is {stuck}. I can't open it.|Cửa bị kẹt rồi. Mình không mở được.
transport|Trucks {transport} fruit from the farms to the city.|Xe tải chở trái cây từ nông trại về thành phố.|carry, take, bring
appeal|The {appeal} of this game is that anyone can play it.|Sức hấp dẫn của trò này là ai cũng chơi được.
entry|The main {entry} to the building is behind the bank.|Lối vào chính của tòa nhà nằm phía sau ngân hàng.|entrance
era|The invention of the internet started a new {era}.|Sự ra đời của mạng internet mở ra một kỷ nguyên mới.|age
exchange rate|The {exchange rate} is about 25,000 dong to one dollar.|Tỷ giá là khoảng 25.000 đồng một đô.
grant|Poor students can get a {grant} from the government to study.|Sinh viên nghèo có thể nhận tiền trợ cấp của chính phủ để đi học.|scholarship
platform|The train to Hue leaves from {platform} two.|Tàu đi Huế khởi hành ở sân ga số hai.
regarding|I'm writing to you {regarding} the job on your website.|Tôi viết thư này về công việc đăng trên trang web của quý công ty.|about, concerning
duty-free|You can buy {duty-free} chocolate at the airport for less.|Ở sân bay, bạn mua được sô-cô-la miễn thuế rẻ hơn.|tax-free
emotional|She gets {emotional} at weddings and always cries.|Cứ dự đám cưới là cô ấy xúc động và lần nào cũng khóc.
internal|The heart is an {internal} part of the body.|Tim là một bộ phận bên trong cơ thể.
relatively|The exam was {relatively} easy. Most students passed.|Kỳ thi tương đối dễ. Phần lớn học sinh đều đậu.|quite, fairly, rather
studio|The band is recording a new song in the {studio}.|~Ban nhạc đang thu bài mới trong studio.
confidence|Speaking every day gave her more {confidence} in her English.|Nói mỗi ngày giúp cô ấy tự tin hơn với tiếng Anh.
equal|Cut the cake into eight {equal} pieces.|Bạn cắt bánh thành tám miếng bằng nhau nhé.
fake|It isn't a real gold watch. It's {fake}.|Không phải đồng hồ vàng thật đâu. Đồ giả đấy.
identity|The police don't know the {identity} of the dead man.|Cảnh sát chưa biết danh tính người đàn ông đã chết.|name
maintain|You need to exercise to {maintain} a healthy weight.|Bạn cần tập thể dục để duy trì cân nặng hợp lý.|keep
numerous|She has visited Japan {numerous} times, at least ten.|Cô ấy đã đến Nhật nhiều lần, ít nhất mười lần.|many, several
approximately|The trip takes {approximately} two hours, maybe a little more.|Chuyến đi mất xấp xỉ hai tiếng, có thể hơn một chút.|about, around, roughly
conflict|The {conflict} between the two countries lasted ten years.|Xung đột giữa hai nước kéo dài mười năm.|war, fight
distribution|They organized the {distribution} of food to poor families.|Họ tổ chức phát thực phẩm cho các gia đình nghèo.
lay|{Lay} the baby on the bed very carefully.|Bạn đặt em bé xuống giường thật cẩn thận nhé.|put, place
properly|You must wash your hands {properly}, with soap, for twenty seconds.|Bạn phải rửa tay đúng cách, có xà phòng, trong hai mươi giây.|well, correctly
pure|This ring is {pure} gold, with nothing else in it.|Chiếc nhẫn này là vàng nguyên chất, không lẫn gì khác.
secure|Keep your money in a {secure} place, like a bank.|Hãy cất tiền ở nơi an toàn, chẳng hạn ngân hàng.|safe
# B1 4
vice president|The company's {vice president} takes over when the boss is ill.|Khi sếp ốm, phó chủ tịch công ty lên thay.
determine|The doctors did tests to {determine} why she was ill.|Bác sĩ làm xét nghiệm để xác định vì sao cô ấy bị ốm.|find out, discover
experienced|She is an {experienced} nurse with twenty years in the job.|Cô ấy là y tá giàu kinh nghiệm, làm nghề đã hai mươi năm.
incredible|That's an {incredible} story! Did it really happen?|Chuyện khó tin thật! Có thật không vậy?|amazing, unbelievable
obvious|It's {obvious} that he loves her. Everyone can see it.|Rõ ràng là anh ấy yêu cô ấy. Ai cũng thấy.|clear
surgery|He had {surgery} on his heart, but he's fine now.|Ông ấy đã phẫu thuật tim, giờ thì ổn rồi.|an operation
vision|He wears glasses because his {vision} is poor.|Anh ấy đeo kính vì mắt kém.|eyesight, sight
whenever|Come and see me {whenever} you have time.|Bất cứ khi nào rảnh thì bạn ghé chơi nhé.|when
champion|She won every game and became the world {champion}.|Cô ấy thắng mọi trận và trở thành nhà vô địch thế giới.
crisis|The country has no food or water. It's a real {crisis}.|Đất nước không có lương thực, nước uống. Đó thực sự là khủng hoảng.
giant|A {giant} wave, ten meters high, hit the ship.|Một con sóng khổng lồ cao mười mét đánh vào con tàu.|huge, enormous, massive
jail|The thief spent three years in {jail}.|Tên trộm ngồi tù ba năm.|prison
literature|She studies English {literature}, so she reads a lot of novels.|Cô ấy học văn học Anh nên đọc rất nhiều tiểu thuyết.
mayor|The {mayor} of our city opened the new library.|Thị trưởng thành phố mình đã khánh thành thư viện mới.
minor|It's only a {minor} problem. We can fix it in five minutes.|Chỉ là vấn đề nhỏ thôi. Năm phút là sửa xong.|small
selection|This shop has a good {selection} of shoes in all sizes.|Tiệm này có nhiều giày để chọn, đủ mọi cỡ.|choice, range, variety
signal|There's no phone {signal} here. I can't call anyone.|Ở đây không có sóng điện thoại. Mình không gọi được cho ai.
stream|We drank clean water from a small mountain {stream}.|Bọn mình uống nước sạch từ một con suối nhỏ trên núi.|river
struggle|Many poor families {struggle} to pay their bills.|Nhiều gia đình nghèo chật vật trả các hóa đơn.
tiny|Look at the baby's {tiny} hands! They're so small.|Nhìn đôi tay bé xíu của em bé kìa! Nhỏ ghê.|little, small
typically|A school day {typically} starts at seven in Vietnam.|Ở Việt Nam, giờ học thường bắt đầu lúc bảy giờ.|usually, normally, generally
alcohol|She doesn't drink {alcohol}, not even beer.|Cô ấy không uống đồ có cồn, kể cả bia.
capable|He is {capable} of running 40 kilometers without stopping.|Anh ấy có khả năng chạy 40 cây số không nghỉ.
combination|Green is a {combination} of blue and yellow.|Màu xanh lá là sự kết hợp giữa xanh dương và vàng.|mix, mixture
conservative|Her parents are {conservative} and don't like new ideas.|Bố mẹ cô ấy bảo thủ, không thích ý tưởng mới.|traditional
desire|He has a strong {desire} to travel the world.|Anh ấy khao khát được đi khắp thế giới.|wish
drunk|He had ten beers and got very {drunk}.|Anh ấy uống mười cốc bia rồi say mèm.
essential|Water is {essential} for life. We can't live without it.|Nước là thứ thiết yếu cho sự sống. Không có nó thì không sống được.|necessary, important
largely|The people in this area are {largely} farmers.|Người dân vùng này phần lớn là nông dân.|mostly, mainly
medium|Would you like a small, {medium} or large coffee?|Bạn muốn cà phê cỡ nhỏ, vừa hay lớn?
recommend|Can you {recommend} a good restaurant near here?|Bạn giới thiệu giúp mình một nhà hàng ngon gần đây được không?|suggest
unable|She was sick and {unable} to come to work.|Cô ấy bị ốm nên không thể đi làm.
wing|The bird can't fly because it has a broken {wing}.|Con chim không bay được vì gãy cánh.
bomb|The {bomb} destroyed three houses, but nobody died.|Quả bom phá hủy ba ngôi nhà, nhưng không ai chết.
cycle|The {cycle} of day and night never stops.|Chu kỳ ngày và đêm không bao giờ dừng.
extreme|In the {extreme} cold, water becomes ice in seconds.|Trong cái lạnh cực độ, nước đóng băng chỉ sau vài giây.
facility|The town has a new sports {facility} with two pools.|Thị trấn có khu thể thao mới với hai bể bơi.|center
goods|The truck carries {goods} from the factory to the shops.|Xe tải chở hàng hóa từ nhà máy đến các cửa hàng.|products
maximum|The {maximum} number of people in this elevator is ten.|Số người tối đa trong thang máy này là mười.
republic|France is a {republic}. It has no king or queen.|Pháp là nước cộng hòa. Họ không có vua hay nữ hoàng.
reserve|We'd like to {reserve} a table for two at seven.|Bọn mình muốn đặt trước một bàn hai người lúc bảy giờ.|book
scared|The little boy is {scared} of the dark.|Cậu bé sợ bóng tối.|afraid
switch|Where's the light {switch}? It's too dark in here.|Công tắc đèn ở đâu? Trong này tối quá.
threat|Dirty water is a real {threat} to sea animals.|Nước bẩn là mối đe dọa thực sự với động vật biển.|danger
affect|The weather can {affect} how you feel.|Thời tiết có thể ảnh hưởng đến tâm trạng của bạn.|influence, change
aside|He stepped {aside} to let the old lady pass.|Anh ấy bước sang một bên cho bà cụ đi qua.
assistance|If you need {assistance}, please ask the hotel staff.|Nếu cần hỗ trợ, quý khách hãy hỏi nhân viên khách sạn.|help
bond|There is a strong {bond} between a mother and her child.|Giữa mẹ và con có sự gắn kết sâu sắc.|connection, relationship
delivery|Order today and get free {delivery} to your home.|Đặt hôm nay, bạn được giao hàng tận nhà miễn phí.|shipping
deserve|You worked so hard. You {deserve} a holiday.|Bạn đã làm việc vất vả rồi. Bạn xứng đáng được đi nghỉ.
instance|Some animals, for {instance} bears, sleep all winter.|Có những con vật, chẳng hạn gấu, ngủ suốt mùa đông.|example
mile|A {mile} is longer than a kilometer.|Một dặm dài hơn một cây số.
prize|She won first {prize} in the singing contest.|Cô ấy đoạt giải nhất cuộc thi hát.|place
reasonable|The food is good and the prices are {reasonable}.|Đồ ăn ngon mà giá cả hợp lý.|fair
register|You need to {register} for the course before Friday.|Bạn phải đăng ký khóa học trước thứ Sáu.|sign up
travel agent|The {travel agent} booked our flights and hotel.|Nhân viên đại lý du lịch đã đặt vé máy bay và khách sạn cho bọn mình.
typical|On a {typical} day, she gets up at six.|Ngày thường, cô ấy dậy lúc sáu giờ.|normal, usual
universe|There are more stars in the {universe} than we can count.|Số ngôi sao trong vũ trụ nhiều đến mức không đếm xuể.
warning|The storm came without {warning}, and no one was ready.|Cơn bão ập đến không hề báo trước, chẳng ai kịp chuẩn bị.
definition|Look up the {definition} of this word in the dictionary.|Bạn tra định nghĩa của từ này trong từ điển đi.|meaning
heaven|Many people believe that good people go to {heaven}.|Nhiều người tin rằng người tốt sẽ lên thiên đường.
possibility|There's a {possibility} of rain, so take an umbrella.|Có khả năng mưa đấy, bạn mang ô đi.|chance
recovery|He made a quick {recovery} and left the hospital on Monday.|Anh ấy hồi phục nhanh và ra viện hôm thứ Hai.
academy|She studies dance at a famous {academy} in Paris.|Cô ấy học múa ở một học viện nổi tiếng tại Paris.|school
assume|The lights are off, so I {assume} nobody is home.|Đèn tắt hết nên mình cho là không có ai ở nhà.|think, guess, suppose
bunch|He gave her a {bunch} of red roses.|Anh ấy tặng cô ấy một bó hoa hồng đỏ.|bouquet
category|The website puts books into {categories}, like history or art.|Trang web xếp sách theo từng loại, như lịch sử hay nghệ thuật.
competitive|Fashion is a very {competitive} business, with thousands of companies.|Thời trang là ngành cạnh tranh gay gắt, có hàng nghìn công ty.
mess|Your room is a {mess}! Pick up your clothes.|Phòng con bừa bộn quá! Nhặt quần áo lên đi.
normally|She {normally} gets home at six, but today she's late.|Bình thường cô ấy về nhà lúc sáu giờ, nhưng hôm nay về muộn.|usually, generally, typically
opposition|There was strong {opposition} to the new airport.|Có nhiều người phản đối việc xây sân bay mới.
permanent|It's not just for the summer. She has a {permanent} job.|Không phải chỉ làm mùa hè đâu. Cô ấy có việc làm lâu dài.
personally|{Personally}, I think blue looks better, but you choose.|Riêng mình thấy màu xanh đẹp hơn, nhưng bạn chọn đi.
representative|Each class sends one {representative} to the meeting.|Mỗi lớp cử một người đại diện đi họp.
storage|The house is small, so we need more {storage} space.|Nhà nhỏ nên bọn mình cần thêm chỗ chứa đồ.
tank|We keep three fish in a glass {tank}.|~Nhà mình nuôi ba con cá trong bể kính.
tend|Old people {tend} to wake up early.|Người già có xu hướng dậy sớm.
transportation|Buses are the cheapest form of public {transportation} here.|Ở đây xe buýt là phương tiện công cộng rẻ nhất.|transport
constitution|The {constitution} gives every person the right to vote.|Hiến pháp cho mọi người dân quyền bầu cử.
consumer|The {consumer} wants good products at low prices.|Người tiêu dùng muốn hàng tốt mà giá thấp.|customer, buyer
depression|She was sad for months, and the doctor said it was {depression}.|Cô ấy buồn suốt nhiều tháng, bác sĩ nói đó là trầm cảm.
employment|He is looking for {employment}, but there are few jobs.|Anh ấy đang tìm việc làm, nhưng có ít việc quá.|work
exclusive|This beach is {exclusive} to hotel guests. Others can't use it.|Bãi biển này dành riêng cho khách của khách sạn. Người khác không được vào.
frequently|The bus runs {frequently}, about every five minutes.|Xe buýt chạy thường xuyên, khoảng năm phút một chuyến.|often, regularly
hopefully|{Hopefully}, the rain will stop before the picnic.|Hy vọng là mưa sẽ tạnh trước buổi dã ngoại.
object|What's that strange {object} in the sky? Is it a plane?|Vật thể lạ trên trời kia là gì? Máy bay à?|thing
pattern|There's a {pattern} here. He is sick every Monday.|Chuyện này lặp lại theo một khuôn mẫu. Cứ thứ Hai là anh ấy ốm.
pregnant|She's {pregnant}. The baby will come in May.|Cô ấy đang mang thai. Tháng Năm em bé ra đời.
promote|The band is on TV to {promote} their new album.|Ban nhạc lên tivi để quảng bá album mới.|advertise
severe|He has a {severe} headache and can't open his eyes.|Anh ấy đau đầu dữ dội, không mở mắt nổi.|terrible, bad
suppose|He's not at work, so I {suppose} he's sick.|Anh ấy không đi làm, mình đoán là bị ốm.|guess, think, assume
tournament|Sixteen teams are playing in the football {tournament}.|Mười sáu đội tham gia giải bóng đá.|competition
attend|All parents should {attend} the school meeting tonight.|Tất cả phụ huynh nên dự buổi họp ở trường tối nay.|go to, come to
crash|Two people were hurt in a car {crash} last night.|Tối qua có hai người bị thương trong một vụ đâm xe.|accident
depth|The {depth} of the pool is two meters, so don't jump in.|Hồ bơi sâu hai mét nên bạn đừng nhảy xuống.
electronic|Please turn off everything {electronic}, like phones and computers.|Hãy tắt mọi đồ điện tử như điện thoại, máy tính.
existence|Do you believe in the {existence} of ghosts?|Bạn có tin là ma tồn tại không?
maintenance|The pool is closed for {maintenance} today. It will open tomorrow.|Hôm nay hồ bơi đóng để bảo trì. Mai sẽ mở lại.|repairs
nearby|She buys bread at a {nearby} shop, just two minutes away.|Cô ấy mua bánh mì ở tiệm gần đó, cách có hai phút.|local
origin|Nobody knows the {origin} of this old word.|Không ai biết nguồn gốc của từ cổ này.|source
# B1 5
retail|She works in a {retail} store and sells clothes.|Cô ấy làm ở cửa hàng bán lẻ, bán quần áo.
shame|His face was red with {shame} after he lied.|Nói dối xong, mặt anh ấy đỏ bừng vì xấu hổ.|embarrassment
surely|{Surely} you remember me! We were in the same class.|Chắc hẳn bạn phải nhớ mình chứ! Bọn mình học cùng lớp mà.|of course
absolute|There was {absolute} silence. No one said a word.|Im lặng tuyệt đối. Không ai nói một lời.|complete, total
calm|Stay {calm}. Don't be afraid.|Bình tĩnh nào. Đừng sợ.
empire|The {empire} was so big that it included thirty countries.|Đế chế đó rộng đến mức gồm cả ba mươi nước.
incident|Police are asking about an {incident} outside the bank last night.|Cảnh sát đang hỏi về vụ việc xảy ra ngoài ngân hàng tối qua.|accident
weapon|The police found the {weapon}, a long knife, under the bed.|Cảnh sát tìm thấy hung khí, một con dao dài, dưới gầm giường.
broad|He is a big man with {broad} shoulders.|Anh ấy to cao, vai rộng.|wide
closely|The two teams work {closely} and talk every day.|Hai nhóm phối hợp chặt chẽ và trao đổi hằng ngày.
constantly|The baby cries {constantly}. She never stops.|Em bé khóc liên tục. Chẳng lúc nào nín.|all the time
height|What's your {height}? You look very tall!|Chiều cao của bạn là bao nhiêu? Trông bạn cao thật!
hidden|They found gold {hidden} under the floor.|Họ tìm thấy vàng giấu dưới sàn nhà.
loud|The music is too {loud}. Turn it down.|Nhạc to quá. Vặn nhỏ lại đi.|noisy
marine|The museum shows {marine} animals from all over the world.|Bảo tàng trưng bày động vật biển từ khắp thế giới.|sea
motor|The boat has a small {motor}, so we don't have to row.|Thuyền có động cơ nhỏ nên bọn mình không phải chèo.|engine
officially|They are {officially} married now. They have the papers.|Giờ họ chính thức là vợ chồng rồi. Có giấy tờ hẳn hoi.
respond|She didn't {respond} when he called her name.|Anh ấy gọi tên mà cô ấy không đáp lại.|answer, reply
somehow|The door was closed, but the cat {somehow} got in.|Cửa đóng mà bằng cách nào đó con mèo vẫn vào được.
blind|The {blind} man uses a dog to find his way.|Người đàn ông mù nhờ chú chó dẫn đường.
breath|Take a deep {breath} before you go under the water.|Hít một hơi thật sâu trước khi lặn xuống nước.
brief|The meeting was {brief}. It only took ten minutes.|Cuộc họp ngắn gọn. Chỉ mất mười phút.|short, quick
conduct|The student was sent home for bad {conduct} in class.|Học sinh đó bị cho về nhà vì cư xử tệ trong lớp.|behavior
fantasy|He lives in a {fantasy} world and forgets about real life.|Anh ấy sống trong thế giới tưởng tượng mà quên mất đời thật.|dream
grab|{Grab} your coat! We have to go now!|Vớ lấy áo khoác đi! Mình phải đi ngay!|get, take
immediate|We can't wait until tomorrow. We need an {immediate} answer.|Bọn mình không đợi đến mai được. Cần câu trả lời ngay lập tức.|instant
introduction|Read the {introduction} at the beginning of the book first.|Hãy đọc phần giới thiệu ở đầu sách trước.
recognize|He had a new haircut, so I didn't {recognize} him.|Anh ấy cắt tóc mới nên mình không nhận ra.
steam|When water boils, it becomes {steam}.|Nước sôi thì biến thành hơi nước.|gas
aim|The {aim} of this course is to help you speak well.|Mục tiêu của khóa học này là giúp bạn nói tốt.|goal, purpose, target
comedy|Let's watch a {comedy}. I want to laugh tonight.|Xem phim hài đi. Tối nay mình muốn cười.
comparison|In {comparison} with London, Hanoi is much hotter.|So với London thì Hà Nội nóng hơn nhiều.
democracy|In a {democracy}, every adult can vote.|Trong một nền dân chủ, mọi người lớn đều được bầu cử.
exact|I need the {exact} number, not just "about fifty".|Mình cần con số chính xác, chứ không phải "khoảng năm mươi".
recording|She listened to a {recording} of her own voice.|Cô ấy nghe bản ghi âm giọng của chính mình.
swear|I {swear} I'm telling the truth!|Mình thề là mình nói thật!|promise
trend|The latest {trend} among teenagers is wearing old clothes.|Xu hướng mới nhất của tuổi teen là mặc quần áo cũ.|fashion
valuable|This old painting is very {valuable}. It costs millions.|Bức tranh cổ này rất có giá trị. Giá cả triệu đô.|expensive
approval|You need your boss's {approval} before you take a day off.|Muốn nghỉ một ngày, bạn phải được sếp đồng ý.|permission
contain|Does this cake {contain} milk? I can't have any.|Bánh này có chứa sữa không? Mình không ăn được.|have, include
graduate|She's a {graduate} of Hanoi University and has a good job.|Cô ấy tốt nghiệp Đại học Hà Nội và có việc làm tốt.
identity card|Please show your {identity card} with your photo and birthday.|Vui lòng cho xem thẻ căn cước có ảnh và ngày sinh.|ID card
lift|This box is too heavy. I can't {lift} it.|Cái thùng này nặng quá. Mình không nhấc lên nổi.|carry, move
monthly|Her {monthly} pay is 1,000 dollars.|Lương hằng tháng của cô ấy là 1.000 đô.
outstanding|She got 100 in every subject. She's an {outstanding} student.|Môn nào cô ấy cũng được 100 điểm. Cô ấy là học sinh xuất sắc.|excellent
secondary school|In Britain, children go to {secondary school} at eleven.|Ở Anh, trẻ em vào trường trung học lúc mười một tuổi.
visual|A film uses {visual} language: colors, light and faces.|Phim dùng ngôn ngữ hình ảnh: màu sắc, ánh sáng, gương mặt.
barely|It was so dark that we could {barely} see.|Trời tối đến mức bọn mình hầu như không thấy gì.|hardly
coal|They burn {coal} to make electric power.|Người ta đốt than để làm ra điện.
historic|It was a {historic} day when people first walked on the moon.|Ngày con người lần đầu đi trên mặt trăng là một ngày lịch sử.|great, famous
hunt|Cats {hunt} mice at night.|Ban đêm mèo đi săn chuột.|catch
improvement|There has been a big {improvement} in her English this year.|Năm nay tiếng Anh của cô ấy cải thiện rõ rệt.
initially|{Initially}, he hated the city, but later he loved it.|Ban đầu anh ấy ghét thành phố này, nhưng sau lại mê.|at first, first
monster|The child thinks there is a {monster} under his bed.|Đứa bé nghĩ có quái vật dưới gầm giường.
philosophy|{Philosophy} asks big questions about life, truth and death.|Triết học đặt ra những câu hỏi lớn về sự sống, sự thật và cái chết.
rough|His hands are {rough} from years of farm work.|Tay ông ấy thô ráp vì nhiều năm làm nông.|hard
settlement|After months of fighting in court, they reached a {settlement}.|Sau nhiều tháng kiện tụng, họ đã đi đến dàn xếp.|agreement, deal
surrounding|The fire moved from the house to the {surrounding} trees.|Lửa lan từ ngôi nhà ra những cái cây xung quanh.|nearby
vast|The desert is {vast}. You can drive for days without seeing anyone.|Sa mạc rộng mênh mông. Lái xe mấy ngày cũng không gặp ai.|huge, enormous
finger|She wears a ring on her {finger}.|Cô ấy đeo nhẫn trên ngón tay.
ignore|Just {ignore} him. Don't listen to what he says.|Cứ lờ anh ta đi. Đừng nghe anh ta nói gì.
meanwhile|She cooked dinner. {Meanwhile}, he cleaned the house.|Cô ấy nấu bữa tối. Trong khi đó, anh ấy dọn nhà.
naturally|Her hair is {naturally} red. She doesn't color it.|Tóc cô ấy đỏ tự nhiên. Cô ấy không nhuộm.
practical|A warm coat is a {practical} gift because he'll use it daily.|Áo ấm là món quà thiết thực vì ngày nào anh ấy cũng dùng.|useful
primarily|This book is {primarily} for children, but adults like it too.|Sách này chủ yếu dành cho trẻ em, nhưng người lớn cũng thích.|mainly, mostly
relative|He's enjoying {relative} success, but he isn't a star yet.|Anh ấy khá thành công, nhưng vẫn chưa phải ngôi sao.|some
rescue|A man jumped into the river to {rescue} the child.|Một người đàn ông nhảy xuống sông để giải cứu đứa trẻ.|save, help
sharp|Be careful with that knife. It's very {sharp}.|Cẩn thận con dao đó. Nó sắc lắm.
stable|Don't stand on that chair. It isn't {stable}.|Đừng đứng lên cái ghế đó. Nó không vững đâu.|safe
temporary|It's only a {temporary} job. It ends in August.|Đó chỉ là việc tạm thời. Tháng Tám là hết.|short-term
complicated|The rules are too {complicated}. Can you explain them again?|Luật chơi phức tạp quá. Bạn giải thích lại được không?|complex, difficult
defend|The soldiers fought hard to {defend} their city.|Binh lính chiến đấu hết mình để bảo vệ thành phố.|protect, save
extent|He agrees with you to some {extent}, but not on everything.|Anh ấy đồng ý với bạn ở mức độ nào đó, nhưng không phải mọi chuyện.|degree
format|Save the file in a different {format} so I can open it.|Bạn lưu tập tin ở định dạng khác để mình mở được.
gap|There's a {gap} between his two front teeth.|Giữa hai răng cửa của cậu ấy có một kẽ hở.|space, hole
household|Every {household} on this street has a car.|Hộ gia đình nào trên phố này cũng có ô tô.|family, home, house
immigration|{Immigration} to this country has gone up this year.|Năm nay, số người nhập cư vào nước này tăng lên.
impressive|He speaks six languages. That's very {impressive}!|Anh ấy nói được sáu thứ tiếng. Ấn tượng thật!|amazing
membership|{Membership} of the sports club costs thirty dollars a month.|Phí thành viên câu lạc bộ thể thao là ba mươi đô một tháng.
occur|Many car accidents {occur} at night.|Nhiều vụ tai nạn ô tô xảy ra vào ban đêm.|happen
parking|There is free {parking} for cars behind the hotel.|Phía sau khách sạn có chỗ đỗ xe miễn phí.
proposal|She sent the boss a {proposal} for a new product.|Cô ấy gửi sếp đề xuất về một sản phẩm mới.|plan, suggestion
reputation|This restaurant has a good {reputation}. Everyone says nice things about it.|Nhà hàng này có tiếng tốt. Ai cũng khen.|name
shortly|Please wait here. The doctor will see you {shortly}.|Vui lòng đợi ở đây. Bác sĩ sẽ gặp bạn ngay thôi.|soon
technique|The coach taught her a new swimming {technique}.|Huấn luyện viên dạy cô ấy một kỹ thuật bơi mới.|method, style
atmosphere|The restaurant has a warm and quiet {atmosphere}.|Nhà hàng có không khí ấm cúng và yên tĩnh.|feeling
belief|She has a strong {belief} that all people are good.|Cô ấy có niềm tin mạnh mẽ rằng ai cũng tốt.|feeling
bound|You studied so hard that you're {bound} to pass.|Bạn học chăm thế thì chắc chắn sẽ đậu.|sure, certain
element|Trust is an important {element} in any friendship.|Lòng tin là yếu tố quan trọng trong mọi tình bạn.|part, factor
hip|She stood with one hand on her {hip}.|Cô ấy đứng, một tay chống hông.|waist
offensive|His joke about her weight was {offensive}. She was very angry.|Câu đùa của anh ta về cân nặng thật xúc phạm. Cô ấy rất giận.|rude
package|Someone left a big {package} at the door for you.|Có người để lại một gói hàng to ở cửa cho bạn.|parcel, box
qualified|She is a {qualified} teacher. She has the right degree.|Cô ấy là giáo viên đủ trình độ. Cô ấy có bằng phù hợp.|trained
railway|Trains can't run because there's snow on the {railway}.|Tàu không chạy được vì tuyết phủ đường sắt.|railroad
ridiculous|Ten dollars for a glass of water? That's {ridiculous}!|Mười đô một cốc nước á? Thật vô lý!|crazy, silly
server|The website is down because the {server} stopped working.|Trang web sập vì máy chủ ngừng chạy.|computer
superior|Their new phone is {superior} to the old one in every way.|Điện thoại mới của họ vượt trội so với máy cũ về mọi mặt.
actress|She is an {actress} and has been in ten films.|Cô ấy là diễn viên, đã đóng mười bộ phim.|actor
anxiety|He felt a lot of {anxiety} before the exam and couldn't sleep.|Trước kỳ thi, anh ấy lo âu đến mất ngủ.|stress, worry
curious|Children are {curious} and ask questions all day.|Trẻ con tò mò, hỏi suốt ngày.
# B1 6
discovery|The {discovery} of new medicine can save many lives.|Việc khám phá ra thuốc mới có thể cứu nhiều mạng người.
formal|You should wear a suit. It's a {formal} dinner.|Bạn nên mặc vest. Đó là bữa tối trang trọng.
formula|Do you know the {formula} for the area of a circle?|Bạn có biết công thức tính diện tích hình tròn không?
pocket money|His parents give him five dollars of {pocket money} every week.|Mỗi tuần bố mẹ cho cậu ấy năm đô tiền tiêu vặt.|allowance
protest|Thousands of people joined a {protest} against the war.|Hàng nghìn người tham gia biểu tình phản đối chiến tranh.|demonstration
silent|The whole class was {silent} during the exam.|Cả lớp im lặng trong giờ thi.|quiet
suffer|Many children {suffer} because they don't have enough food.|Nhiều trẻ em phải chịu khổ vì không đủ ăn.
trail|We walked along a {trail} through the forest.|Bọn mình đi dọc theo con đường mòn xuyên rừng.|path
arrival|Everyone waited for the {arrival} of the train.|Mọi người ngóng giờ tàu đến.
awareness|The class raises {awareness} of the dangers of drugs.|Lớp học nâng cao nhận thức về mối nguy của ma túy.
chase|My dog loves to {chase} cats around the garden.|Con chó nhà mình thích rượt mèo khắp vườn.|follow
guarantee|I {guarantee} that you will love this book.|Mình đảm bảo là bạn sẽ mê cuốn sách này.|promise
horrible|What's that {horrible} smell? Is something dead in here?|Mùi kinh khủng gì vậy? Có con gì chết trong này à?|terrible, awful
muscle|He exercises every day to build strong {muscles}.|Ngày nào anh ấy cũng tập để có cơ bắp khỏe.
passion|Music is her {passion}. She plays for five hours every day.|Âm nhạc là niềm đam mê của cô ấy. Ngày nào cô ấy cũng chơi năm tiếng.|love
producer|The film {producer} pays for everything and finds the director.|Nhà sản xuất phim chi tiền cho mọi thứ và tìm đạo diễn.
rank|He started as a soldier and rose to a high {rank}.|Ông ấy bắt đầu là lính rồi lên tới cấp bậc cao.|position
sand|The children are playing in the {sand} on the beach.|Bọn trẻ đang nghịch cát trên bãi biển.
avenue|There are tall trees on both sides of the {avenue}.|Hai bên đại lộ có hàng cây cao.|street, road
electricity|There was no {electricity} last night, so the TV didn't work.|Tối qua mất điện nên không xem được tivi.|power
gym|She goes to the {gym} three times a week to exercise.|~Mỗi tuần cô ấy đi tập gym ba lần.
plain|He wore a {plain} white shirt with no pictures on it.|Anh ấy mặc áo trắng trơn, không có hình gì.|simple
strategic|This hill is a {strategic} place. You can see the whole city.|Ngọn đồi này là vị trí chiến lược. Từ đây thấy cả thành phố.
wire|Don't touch that {wire}! It carries power.|Đừng chạm vào dây đó! Có điện đấy.|line, cable
afterwards|We had dinner, and {afterwards} we went for a walk.|Bọn mình ăn tối, sau đó đi dạo.|then, later, after that, afterward
anger|His face was red with {anger}.|Mặt anh ấy đỏ bừng vì tức giận.
assist|The nurse will {assist} the doctor during the test.|Y tá sẽ hỗ trợ bác sĩ trong lúc xét nghiệm.|help
behalf|He is ill, so I'm speaking on his {behalf}.|Anh ấy ốm nên mình phát biểu thay.
ceremony|The wedding {ceremony} took place in a small church.|Lễ cưới diễn ra ở một nhà thờ nhỏ.
economics|She studies {economics} to understand money and business.|Cô ấy học kinh tế học để hiểu về tiền bạc và kinh doanh.
efficient|The new machine is {efficient}. It works fast and uses little power.|Máy mới rất hiệu quả. Nó chạy nhanh mà tốn ít điện.
electrical|The fire started because of an {electrical} problem.|Đám cháy bùng lên do sự cố điện.
establishment|The school has had 5,000 students since its {establishment} in 1990.|Từ khi thành lập năm 1990, trường đã có 5.000 học sinh.|beginning, opening
lab|The science students are doing tests in the {lab}.|Sinh viên khoa học đang làm thí nghiệm trong phòng thí nghiệm.|laboratory
middle-aged|He is {middle-aged}, about fifty, with gray hair.|Ông ấy tuổi trung niên, khoảng năm mươi, tóc hoa râm.
newly|The {newly} married couple went to Paris.|Đôi vợ chồng mới cưới đi Paris.|just
ordinary|They are just {ordinary} people, not rich or famous.|Họ chỉ là người bình thường, không giàu cũng chẳng nổi tiếng.|normal, regular
participate|Twenty students will {participate} in the singing contest.|Hai mươi học sinh sẽ tham gia cuộc thi hát.|take part
prayer|She closed her eyes in church and said a {prayer}.|Bà ấy nhắm mắt trong nhà thờ và đọc lời cầu nguyện.
rarely|She {rarely} eats meat, maybe once a month.|Cô ấy hiếm khi ăn thịt, có lẽ mỗi tháng một lần.|seldom
trash|Please take out the {trash}. The bag is full.|Bạn đem đổ rác giúp mình. Túi đầy rồi.|garbage, rubbish
virus|A {virus} made half of the class ill.|~Một loại virus làm nửa lớp bị ốm.
whoever|{Whoever} finishes first can go home early.|Ai xong trước thì được về sớm.
aspect|We talked about every {aspect} of the plan.|Bọn mình bàn mọi khía cạnh của kế hoạch.|part, side
bureau|Ask the travel {bureau} for a free map.|Bạn hỏi văn phòng du lịch để lấy bản đồ miễn phí.|office
comfort|She enjoys the {comfort} of her own bed after a long trip.|Sau chuyến đi dài, cô ấy tận hưởng sự thoải mái trên giường mình.
dramatic|There was a {dramatic} change in the weather, from sun to snow.|Thời tiết thay đổi đột ngột, từ nắng sang tuyết.|sudden, big
illness|He was in the hospital for months with a terrible {illness}.|Ông ấy nằm viện nhiều tháng vì bệnh nặng.|disease
lately|Have you seen any good films {lately}?|Gần đây bạn có xem phim nào hay không?|recently
promotion|She worked hard and got a {promotion}. Now she's the manager.|Cô ấy làm việc chăm chỉ và được thăng chức. Giờ cô ấy là quản lý.
rail|Don't walk on the {rails}! A train is coming.|Đừng đi trên đường ray! Tàu đang tới đấy.|tracks, track
well-dressed|He's always {well-dressed}, in a clean suit and nice shoes.|Anh ấy luôn ăn mặc đẹp, vest sạch sẽ, giày đẹp.|elegant
buddy|He's my best {buddy}. We do everything together.|Cậu ấy là bạn thân nhất của mình. Bọn mình làm gì cũng có nhau.|friend, pal, mate
decline|There has been a {decline} in sales. We sell less every month.|Doanh số suy giảm. Tháng nào cũng bán ít đi.|drop, fall
forth|He walked back and {forth} in front of the door.|Anh ấy đi đi lại lại trước cửa.
insane|You want to jump off that bridge? Are you {insane}?|Bạn muốn nhảy khỏi cây cầu đó á? Bạn điên à?|crazy, mad
layer|The cake has a {layer} of cream in the middle.|Bánh có một lớp kem ở giữa.
nowhere|There is {nowhere} to sit. All the chairs are taken.|Chẳng có chỗ nào để ngồi. Ghế nào cũng có người rồi.
obtain|You must {obtain} the owner's permission before you build here.|Bạn phải có được sự cho phép của chủ đất trước khi xây ở đây.|get, have
organic|She only buys {organic} vegetables. They grow without chemicals.|Cô ấy chỉ mua rau hữu cơ. Rau trồng không dùng hóa chất.|natural
poetry|She writes {poetry} about love and nature.|Cô ấy làm thơ về tình yêu và thiên nhiên.|poems
pot|There is a big {pot} of soup on the stove.|Trên bếp có một nồi súp to.|pan
recall|I know her face, but I can't {recall} her name.|Mình biết mặt cô ấy, nhưng không nhớ ra tên.|remember
sheet|Take a {sheet} of paper and write your name on it.|Lấy một tờ giấy rồi viết tên bạn vào.|piece
spiritual|The temple gives him {spiritual} peace.|Ngôi chùa cho ông ấy sự bình an về tinh thần.
associate|Many people {associate} red with love.|Nhiều người liên tưởng màu đỏ với tình yêu.|connect
compete|Ten teams will {compete} for the gold cup.|Mười đội sẽ tranh cúp vàng.|play, fight
damaged|The box was {damaged}, and one glass was broken.|Cái hộp bị hư, một cái ly đã vỡ.|broken
disaster|The flood was a terrible {disaster}. Thousands lost their homes.|Trận lụt là một thảm họa khủng khiếp. Hàng nghìn người mất nhà.
equally|Both teams played {equally} well, so nobody won.|Hai đội chơi hay như nhau nên không ai thắng.
fitness|He runs every day to improve his {fitness}.|Anh ấy chạy mỗi ngày để tăng thể lực.|health
intense|The heat was so {intense} that we couldn't go outside.|Trời nóng dữ dội đến mức bọn mình không ra ngoài được.|strong
liquid|Water is a {liquid}, but ice is not.|Nước là chất lỏng, còn đá thì không.
narrow|The road is too {narrow} for two cars.|Đường hẹp quá, hai ô tô không đi lọt.
occasionally|He doesn't drink much. He {occasionally} has a beer.|Anh ấy không uống nhiều. Thỉnh thoảng mới làm một cốc bia.|sometimes
physics|In {physics}, we learn why things fall to the ground.|Môn vật lý dạy vì sao đồ vật rơi xuống đất.|science
reduction|There was a {reduction} in the price, from ten dollars to eight.|Giá được giảm từ mười đô xuống tám đô.|drop, cut, decrease
resource|Water is our most important natural {resource}.|Nước là nguồn tài nguyên thiên nhiên quan trọng nhất.
visible|The moon is clearly {visible} tonight.|Tối nay nhìn thấy trăng rất rõ.
angle|A square has four {angles}, all the same.|Hình vuông có bốn góc bằng nhau.|corners
commonly|This plant is {commonly} found in hot countries.|Loài cây này thường thấy ở các nước nóng.|often, usually
efficiency|New machines improved the {efficiency} of the factory.|Máy móc mới giúp tăng hiệu suất của nhà máy.|performance
increasingly|It's becoming {increasingly} hard to find cheap houses.|Ngày càng khó tìm nhà giá rẻ.|more and more
incredibly|The exam was {incredibly} difficult. No one passed.|Kỳ thi khó kinh khủng. Không ai đậu.|extremely, very
occasion|She only wears that dress on special {occasions}.|Cô ấy chỉ mặc váy đó vào những dịp đặc biệt.|days
pace|Slow down! I can't walk at this {pace}.|Chậm lại! Mình không đi nổi tốc độ này.|speed
possession|The police found him in {possession} of a gun.|Cảnh sát phát hiện anh ta sở hữu một khẩu súng.
rapid|There was a {rapid} change in the weather, in just minutes.|Thời tiết thay đổi nhanh chóng, chỉ trong vài phút.|fast, quick, sudden
regulation|A new {regulation} says you can't smoke in restaurants.|Quy định mới cấm hút thuốc trong nhà hàng.|rule, law
resident|She has been a {resident} of this town for forty years.|Bà ấy là cư dân thị trấn này đã bốn mươi năm.
currency|The dong is the {currency} of Vietnam.|Đồng là đơn vị tiền tệ của Việt Nam.|money
funeral|Everyone wore black at Grandpa's {funeral}.|Ai cũng mặc đồ đen trong đám tang ông.
log|Put another {log} on the fire. It's getting cold.|Cho thêm khúc gỗ vào lửa đi. Trời lạnh rồi.|piece of wood
merely|Don't be angry. It was {merely} a joke.|Đừng giận. Chỉ là câu nói đùa thôi mà.|only, just
monitor|The computer is on, but the {monitor} is black.|Máy tính đang bật mà màn hình tối đen.|screen
remote control|Where is the {remote control}? I want to turn off the TV.|Điều khiển từ xa đâu rồi? Mình muốn tắt tivi.|remote
resort|We stayed at a beach {resort} with three pools.|Bọn mình ở khu nghỉ dưỡng bên bãi biển có ba hồ bơi.|hotel
scary|The film was so {scary} that she couldn't sleep.|Phim đáng sợ đến mức cô ấy không ngủ được.|frightening
settle|They moved to many cities and finally {settled} in Hue.|Họ chuyển qua nhiều thành phố rồi cuối cùng ổn định ở Huế.|lived, stayed
survival|Food and water are necessary for {survival}.|Thức ăn và nước uống cần thiết để sống sót.|life
# B1 7
sword|The king fought with a long {sword}.|Nhà vua chiến đấu bằng một thanh kiếm dài.
tongue|Open your mouth and show me your {tongue}, please.|Bạn há miệng ra, cho tôi xem lưỡi nào.
achievement|Winning the gold medal was her greatest {achievement}.|Giành huy chương vàng là thành tựu lớn nhất của cô ấy.|success
destruction|The storm caused the {destruction} of a hundred houses.|Cơn bão tàn phá cả trăm ngôi nhà.
engage|A good teacher can {engage} the whole class.|Giáo viên giỏi có thể thu hút cả lớp.|interest
extraordinary|She has an {extraordinary} memory. She remembers everything she reads.|Cô ấy có trí nhớ phi thường. Đọc gì cũng nhớ.|amazing, incredible
frequency|The {frequency} of buses is low, only one every hour.|Tần suất xe buýt thấp, mỗi tiếng chỉ có một chuyến.|number
glory|The soldiers came home in {glory} after the war.|Sau chiến tranh, những người lính trở về trong vinh quang.
logic|There is no {logic} in what he says. It doesn't make sense.|Lời anh ta nói chẳng có chút hợp lý nào. Nghe vô nghĩa.|sense
science fiction|He loves {science fiction} films about life on other planets.|Anh ấy mê phim khoa học viễn tưởng về sự sống trên hành tinh khác.|sci-fi
strip|Cut the paper into long, thin {strips}.|Bạn cắt giấy thành từng dải dài và mỏng.|pieces
chemistry|In {chemistry} class, we mix things and watch them change color.|Trong giờ hóa học, bọn mình trộn các chất rồi xem chúng đổi màu.|science
consumption|You should cut your {consumption} of sugar to lose weight.|Bạn nên giảm lượng đường tiêu thụ để giảm cân.
cotton|This T-shirt is made of soft {cotton}.|Áo thun này làm bằng vải bông mềm.
dozen|A {dozen} eggs means twelve eggs.|Một tá trứng tức là mười hai quả.
exit|In a fire, leave by the nearest {exit}.|Khi có cháy, hãy ra bằng lối thoát gần nhất.|door, way out
expand|The company wants to {expand} and open shops in Asia.|Công ty muốn mở rộng và mở cửa hàng ở châu Á.|grow
gorgeous|You look {gorgeous} in that dress!|Bạn mặc váy đó đẹp tuyệt!|beautiful, wonderful, amazing
impression|Wear a nice suit to make a good first {impression}.|Hãy mặc vest đẹp để tạo ấn tượng đầu tiên tốt.
ought to|You look terrible. You {ought to} see a doctor.|Trông bạn tệ quá. Bạn nên đi khám bác sĩ.|should, must
sequence|Put these pictures in the right {sequence} to tell a story.|Bạn xếp các bức tranh theo đúng trình tự để kể chuyện.|order
stretch|Always {stretch} your legs before you run.|Trước khi chạy, bạn nhớ kéo giãn chân nhé.
absence|The teacher asked about his {absence} from class.|Cô giáo hỏi vì sao cậu ấy vắng mặt trên lớp.
agricultural|This is an {agricultural} area with many rice farms.|Đây là vùng nông nghiệp, có nhiều ruộng lúa.|farming
bull|Be careful! That {bull} is big, and it looks angry.|Cẩn thận! Con bò đực đó to, trông lại đang tức giận.
contribute|Everyone {contributed} ten dollars to buy her a present.|Mỗi người góp mười đô để mua quà cho cô ấy.|gave
contribution|Thank you for your {contribution} of 100 dollars to the school.|Cảm ơn bạn đã đóng góp 100 đô cho trường.|gift, donation
deny|The police say he stole the car, but he {denies} it.|Cảnh sát nói anh ta trộm xe, nhưng anh ta phủ nhận.
extend|Can we {extend} our stay for two more nights?|Bọn mình ở thêm hai đêm nữa được không?
genetic|His blue eyes are {genetic}. They come from his mother's family.|Mắt xanh của anh ấy là do di truyền. Bên nhà mẹ ai cũng vậy.
principle|He never lies. It's a matter of {principle}.|Anh ấy không bao giờ nói dối. Đó là vấn đề nguyên tắc.
rapidly|The fire moved {rapidly} through the dry forest.|Lửa lan nhanh chóng qua khu rừng khô.|quickly, fast
twin|She and her sister are {twins}, and they look the same.|Cô ấy và em gái là chị em sinh đôi, trông giống hệt nhau.
boom|There was a {boom} in business after the new airport opened.|Kinh doanh bùng nổ sau khi sân bay mới mở.
commit|He won't {commit} to a date for the wedding.|Anh ấy không chịu cam kết ngày cưới.|agree
composition|Scientists are studying the {composition} of the moon.|Các nhà khoa học đang nghiên cứu thành phần của mặt trăng.
conservation|The park works for the {conservation} of wild animals.|Công viên này hoạt động để bảo tồn động vật hoang dã.|protection
crossing|Cars must stop for people at the {crossing}.|Ô tô phải dừng cho người đi bộ ở chỗ sang đường.|crosswalk
guidance|New workers need {guidance} from someone with more experience.|Nhân viên mới cần người có kinh nghiệm hướng dẫn.|help, advice
infection|Wash the cut well, or you may get an {infection}.|Rửa sạch vết cắt, không thì có thể bị nhiễm trùng.
intention|I'm sorry. It was not my {intention} to hurt you.|Mình xin lỗi. Mình không có ý định làm bạn buồn.|plan
mechanical|The plane is late because of a {mechanical} problem.|Máy bay trễ vì trục trặc máy móc.|technical
precious|Our time together is {precious}. Let's enjoy every minute.|Thời gian bên nhau rất quý giá. Mình hãy tận hưởng từng phút.|valuable, special
priest|The {priest} married them in a small church.|Vị linh mục làm lễ cưới cho họ trong một nhà thờ nhỏ.
prominent|She is a {prominent} lawyer. Everyone in the city knows her.|Bà ấy là luật sư nổi bật. Cả thành phố đều biết.|famous, leading, well-known
residential|This is a quiet {residential} street with no shops or offices.|Đây là con phố dân cư yên tĩnh, không có cửa hàng hay văn phòng.
reward|There is a {reward} of 100 dollars for finding the lost dog.|Ai tìm được con chó lạc sẽ được thưởng 100 đô.|prize
satellite|The {satellite} goes around the Earth and sends back pictures.|Vệ tinh bay quanh Trái Đất và gửi hình ảnh về.
substantial|He won a {substantial} sum of money, enough for a house.|Anh ấy trúng một khoản tiền đáng kể, đủ mua nhà.|large, big, huge, considerable
teen|She started singing as a {teen}, at fifteen.|Cô ấy bắt đầu hát từ tuổi thiếu niên, lúc mười lăm.|teenager
aggressive|Don't go near that dog. It's {aggressive} and may bite.|Đừng lại gần con chó đó. Nó hung hăng, có thể cắn đấy.|dangerous, angry
apparent|He left the party for no {apparent} reason.|Anh ấy rời bữa tiệc mà chẳng có lý do gì rõ ràng.|clear, obvious
bang|The door shut with a {bang}, and the baby woke up.|Cửa đóng sầm một tiếng làm em bé thức giấc.|noise
courage|It takes {courage} to jump out of a plane.|Phải can đảm lắm mới dám nhảy khỏi máy bay.|bravery
desperate|After a year without work, he felt {desperate}.|Sau một năm thất nghiệp, anh ấy thấy tuyệt vọng.|hopeless
frozen|The lake is {frozen}, so we can walk on it.|Mặt hồ đóng băng nên bọn mình đi lên được.
humanity|War is bad for all {humanity}, not just one country.|Chiến tranh có hại cho cả loài người, không riêng một nước nào.|people
ice hockey|They play {ice hockey} on a frozen lake every winter.|Mùa đông nào họ cũng chơi khúc côn cầu trên mặt hồ đóng băng.|hockey
invest|He wants to {invest} his money in a new company.|Anh ấy muốn đầu tư tiền vào một công ty mới.|put
painful|My broken leg is still very {painful}.|Cái chân gãy của mình vẫn còn đau lắm.
pound|In London, this book costs one {pound}.|Ở London, cuốn sách này giá một bảng.
preparation|The party needs a lot of {preparation}: food, music and games.|Bữa tiệc cần chuẩn bị nhiều thứ: đồ ăn, nhạc, trò chơi.|planning, work
railroad|American trains still use this old {railroad}.|Tàu hỏa Mỹ vẫn chạy trên tuyến đường sắt cũ này.|railway
registration|{Registration} for the course ends on Friday.|Hạn đăng ký khóa học là thứ Sáu.
sufficient|Two hours is {sufficient} time to finish the test.|Hai tiếng là đủ thời gian để làm xong bài thi.|enough
tissue|Here's a {tissue} for your nose.|Khăn giấy đây, bạn lau mũi đi.
virtual|You can take a {virtual} tour of the museum on your phone.|Bạn có thể tham quan bảo tàng ảo trên điện thoại.|online
announcement|Quiet, please! The teacher has an important {announcement}.|Trật tự nào! Cô giáo có một thông báo quan trọng.|message
dare|It's so high! I don't {dare} to look down.|Cao quá! Mình không dám nhìn xuống.
define|How do you {define} success? What does it mean to you?|Bạn định nghĩa thành công thế nào? Nó có ý nghĩa gì với bạn?|explain, describe
grave|They put flowers on their grandfather's {grave}.|Họ đặt hoa lên mộ ông.
jazz|The band played {jazz} at the bar all night.|~Ban nhạc chơi jazz ở quán bar suốt đêm.|music
literary|Poems and novels are two kinds of {literary} work.|Thơ và tiểu thuyết là hai loại tác phẩm văn học.
praise|The teacher {praised} him for his excellent work.|Cô giáo khen cậu ấy vì làm bài xuất sắc.
presentation|She gave a {presentation} with slides to the whole office.|Cô ấy thuyết trình kèm slide trước cả văn phòng.|talk
relation|There is a close {relation} between sleep and good health.|Giấc ngủ và sức khỏe tốt có mối quan hệ chặt chẽ.|relationship, link, connection
steady|She walks at a {steady} speed, not too fast or slow.|Cô ấy đi với tốc độ đều đặn, không quá nhanh hay chậm.|constant
terminal|Our flight to Singapore leaves from {Terminal} 2.|Chuyến bay đi Singapore của bọn mình khởi hành ở nhà ga số 2.
unlikely|It's {unlikely} to rain today. The sky is so blue.|Hôm nay khó mà mưa được. Trời xanh thế kia mà.
agenda|The first item on the meeting's {agenda} is the new office.|Mục đầu tiên trong chương trình họp là văn phòng mới.|list, plan
bow|Long ago, men used a {bow} to kill animals for food.|Ngày xưa, người ta dùng cung săn thú để lấy thức ăn.
craft|He learned the {craft} of making furniture from his father.|Anh ấy học nghề thủ công làm đồ gỗ từ bố.|skill, art
darkness|The lights went out, and the room was in complete {darkness}.|Đèn tắt, căn phòng chìm trong bóng tối.
enable|This phone {enables} you to talk to people everywhere.|Chiếc điện thoại này giúp bạn nói chuyện được với người ở khắp nơi.|allows, helps
phrase|This book teaches one useful English {phrase} a day.|Cuốn sách này mỗi ngày dạy một cụm từ tiếng Anh hữu ích.
racial|People of every {racial} group live in this city.|Người thuộc mọi chủng tộc đều sống ở thành phố này.
similarly|The two sisters dress {similarly}, in jeans and white shirts.|Hai chị em ăn mặc tương tự nhau, quần jean và áo trắng.|the same, alike
stem|His problems {stem} from a lack of money.|Vấn đề của anh ấy bắt nguồn từ việc thiếu tiền.|come
summit|After six hours of climbing, they reached the {summit}.|Leo sáu tiếng, họ đã lên tới đỉnh núi.|top, peak
talented|She is a {talented} singer. Everyone loves her voice.|Cô ấy là ca sĩ tài năng. Ai cũng mê giọng cô ấy.|great, good, wonderful
awkward|There was an {awkward} silence. No one knew what to say.|Một khoảng im lặng khó xử. Chẳng ai biết nói gì.|uncomfortable
beast|In the story, the girl loves a big, ugly {beast}.|Trong truyện, cô gái yêu một con thú to lớn, xấu xí.|monster, animal
celebrity|He became a {celebrity} after he was on TV.|Lên tivi xong, anh ấy thành người nổi tiếng.|star
disabled|This parking space is for {disabled} drivers only.|Chỗ đỗ xe này chỉ dành cho tài xế khuyết tật.
drag|The bag was too heavy to carry, so he {dragged} it.|Cái túi nặng quá không xách được nên anh ấy kéo lê nó đi.|pulled
interaction|Children learn from {interaction} with other children.|Trẻ em học hỏi từ việc tương tác với các bạn khác.|contact
rely|You can always {rely} on your best friend for help.|Khi cần giúp, bạn luôn có thể dựa vào bạn thân.|depend, count
remarkable|She climbed the mountain at 80. That's {remarkable}!|Bà ấy leo núi ở tuổi 80. Đáng nể thật!|amazing, incredible
tale|Grandma told us a {tale} about a princess and a frog.|Bà kể cho bọn mình câu chuyện về công chúa và chú ếch.|story
worthy|He is a {worthy} winner. He played better than everyone.|Anh ấy chiến thắng xứng đáng. Anh ấy chơi hay hơn mọi người.
# B1 8
consideration|After careful {consideration}, she decided not to take the job.|Sau khi cân nhắc kỹ, cô ấy quyết định không nhận việc.|thought
dependent|Babies are {dependent} on their parents for everything.|Em bé phụ thuộc vào cha mẹ trong mọi chuyện.
filter|Water goes through the {filter} and comes out clean.|Nước đi qua bộ lọc rồi chảy ra sạch sẽ.
involve|The job {involves} a lot of travel. He's never home.|Công việc này phải đi nhiều. Anh ấy chẳng mấy khi ở nhà.|includes, needs, means
judgment|Don't make a {judgment} about him before you meet him.|Đừng vội phán xét anh ấy khi chưa gặp.|judgement
logo|The company's {logo} is a red apple.|~Logo của công ty là một quả táo đỏ.|symbol
publicly|He said sorry to her {publicly}, on national TV.|Anh ấy công khai xin lỗi cô ấy trên truyền hình quốc gia.
pump|Use this {pump} to get water out of the ground.|Bạn dùng cái máy bơm này để hút nước ngầm lên.
satisfied|The boss is {satisfied} with my work. He wants no changes.|Sếp hài lòng với việc mình làm. Không cần sửa gì.|happy, pleased
slip|Be careful! The floor is wet, and you may {slip}.|Cẩn thận! Sàn ướt, bạn trượt chân đấy.|fall
specialist|Her doctor sent her to see a heart {specialist}.|Bác sĩ chuyển cô ấy đến gặp chuyên gia tim mạch.|doctor, expert
tourism|The island makes most of its money from {tourism}.|Hòn đảo kiếm tiền chủ yếu nhờ du lịch.|tourists
challenging|This job is {challenging}, but he loves difficult work.|Việc này nhiều thử thách, nhưng anh ấy lại thích việc khó.|hard, difficult
chaos|The lights went out, and there was {chaos} in the stadium.|Đèn phụt tắt, sân vận động trở nên hỗn loạn.
concentration|Chess needs a lot of {concentration}. Please don't talk.|Chơi cờ cần tập trung cao. Đừng nói chuyện nhé.|focus, attention
frequent|He's a {frequent} visitor. He comes here every weekend.|Anh ấy là khách ghé thường xuyên. Cuối tuần nào cũng tới.|regular
moderate|Cook it over {moderate} heat, not too high or low.|Nấu ở lửa vừa phải, không to quá cũng không nhỏ quá.|medium
overcome|She worked hard to {overcome} her fear of flying.|Cô ấy cố gắng nhiều để vượt qua nỗi sợ đi máy bay.|beat
pit|They dug a deep {pit} in the ground.|Họ đào một cái hố sâu dưới đất.|hole
psychological|His problem is {psychological}. There's nothing wrong with his body.|Vấn đề của anh ấy là về tâm lý. Cơ thể không bị sao cả.|mental
radiation|{Radiation} from the sun can be bad for your eyes.|Bức xạ từ mặt trời có thể hại mắt.|light
shocked|We were {shocked} by the news of his death.|~Bọn mình bị sốc khi nghe tin anh ấy qua đời.|surprised
stunning|The view from the top is {stunning}. Bring your camera.|Cảnh từ trên đỉnh đẹp sững sờ. Nhớ mang máy ảnh.|beautiful, amazing, wonderful
vessel|A large fishing {vessel} came in from the sea.|Một chiếc tàu cá lớn từ biển vào.|boat, ship
wherever|Sit {wherever} you like. All the seats are free.|Bạn thích ngồi đâu cũng được. Ghế trống cả.|where, anywhere
bold|It was a {bold} idea, and many people were afraid of it.|Đó là ý tưởng táo bạo, nhiều người thấy sợ.|brave
classical|He loves {classical} music, like Mozart.|Anh ấy mê nhạc cổ điển, như Mozart.
clip|She sent me a funny {clip} of a dancing cat.|Cô ấy gửi mình một đoạn phim ngắn buồn cười về con mèo nhảy múa.|video, film
convince|He tried to {convince} me that he was right.|Anh ấy cố thuyết phục mình rằng anh ấy đúng.|persuade, tell, show
encounter|She had a frightening {encounter} with a bear in the forest.|Cô ấy có cuộc chạm trán đáng sợ với một con gấu trong rừng.|meeting
equality|They want {equality} between men and women.|Họ muốn có sự bình đẳng giữa nam và nữ.
examination|You must pass the final {examination} to finish the course.|Bạn phải đậu kỳ thi cuối khóa để hoàn thành khóa học.|exam, test
mutual|We have a {mutual} friend. We both know Nam.|Bọn mình có một người bạn chung. Cả hai đều biết Nam.|common, shared
requirement|Good English is a {requirement} for this job.|Tiếng Anh tốt là yêu cầu của công việc này.
scope|That question is outside the {scope} of this class.|Câu hỏi đó nằm ngoài phạm vi lớp học này.|range, subject
terror|The people ran away from the fire in {terror}.|Mọi người khiếp sợ bỏ chạy khỏi đám cháy.|fear, panic
worn|These old shoes are {worn}. There's a hole in one of them.|Đôi giày cũ này mòn rồi. Một chiếc còn bị thủng.
arrangement|She changed the {arrangement} of the furniture in her room.|Cô ấy thay đổi cách sắp xếp đồ đạc trong phòng.|position
brick|The house is made of red {brick}, not wood.|Ngôi nhà xây bằng gạch đỏ, không phải gỗ.
considerable|He spent {considerable} time on this painting, almost a year.|Anh ấy bỏ ra một khoảng thời gian đáng kể cho bức tranh này, gần một năm.|substantial
emperor|The last {emperor} of China was a small child.|Hoàng đế cuối cùng của Trung Quốc là một đứa trẻ.
forgive|I'm so sorry. Can you ever {forgive} me?|Mình xin lỗi nhiều lắm. Bạn có thể tha thứ cho mình không?
inquiry|We received an {inquiry} about our prices from a customer.|Chúng tôi nhận được câu hỏi của một khách hàng về giá cả.|enquiry, question
nevertheless|He was very tired. {Nevertheless}, he kept working.|Anh ấy rất mệt. Tuy nhiên, anh ấy vẫn làm tiếp.|however, still
outer|Take off the {outer} leaves and wash the others.|Bạn bóc lớp lá bên ngoài rồi rửa các lá còn lại.|outside
oxygen|We need {oxygen} in the air to live.|Ta cần khí ô-xy trong không khí để sống.
pipe|Water is coming out of the broken {pipe}.|Nước đang rò ra từ đường ống bị vỡ.
powder|Mix the milk {powder} with warm water.|Bạn pha sữa bột với nước ấm.
shelter|They found {shelter} from the storm in an old house.|Họ tìm được chỗ trú bão trong một ngôi nhà cũ.|protection
signature|Please put your {signature} at the bottom of the page.|Vui lòng ký tên ở cuối trang.|name
spider|A {spider} has eight legs.|Con nhện có tám cái chân.
trigger|Bright light can be a {trigger} for headaches.|Ánh sáng chói có thể là nguyên nhân gây đau đầu.|cause, reason
vary|The prices {vary} from shop to shop.|Giá thay đổi tùy từng cửa hàng.|change, are different
folk|They danced to old {folk} music from their village.|Họ nhảy theo nhạc dân gian xưa của làng.
combine|{Combine} the eggs and the sugar in a bowl.|Bạn trộn trứng với đường trong tô.|mix
warn|I must {warn} you, the water is very cold.|Mình phải cảnh báo bạn là nước lạnh lắm đấy.|tell
advertise|They {advertise} their new car on TV.|Họ quảng cáo xe mới trên tivi.|promote, sell
afford|The house is too expensive. We can't {afford} it.|Ngôi nhà đắt quá. Bọn mình không đủ tiền mua.|buy
connect|A new bridge will {connect} the two sides of the river.|Cây cầu mới sẽ nối hai bờ sông.|join, link
reliable|She is very {reliable}. She always does what she says.|Cô ấy rất đáng tin. Đã nói là làm.
# B2 1
found|They {found} the lost child in the park this morning.|Sáng nay họ đã tìm thấy đứa trẻ bị lạc trong công viên.
god|In this old story, the {god} of the sea is angry.|Trong câu chuyện cổ này, vị thần biển nổi giận.
so-called|His {so-called} friends left him when he had no money.|Những người tự xưng là bạn đã bỏ anh ấy khi anh ấy hết tiền.
united|The family stayed {united} and helped each other after the fire.|Sau vụ cháy, cả nhà đoàn kết và giúp đỡ lẫn nhau.|together
means|For many people here, a bike is the only {means} of transport.|Với nhiều người ở đây, xe đạp là phương tiện đi lại duy nhất.|form
known|She is {known} for her beautiful voice.|Cô ấy được biết đến nhờ giọng hát đẹp.|famous
data|The scientists collected {data} on rain over ten years.|Các nhà khoa học thu thập dữ liệu về lượng mưa suốt mười năm.|information
media|The {media} followed the actor everywhere: newspapers, TV, websites.|Truyền thông theo chân nam diễn viên khắp nơi: báo, tivi, trang web.|press
energy|Turn off the lights to save {energy}.|Tắt đèn đi để tiết kiệm năng lượng.|electricity, power
project|Our science {project} is about water and plants.|Dự án khoa học của bọn mình nói về nước và cây cối.
health care|In this country, {health care} is free, even for operations.|Ở nước này, chăm sóc sức khỏe miễn phí, kể cả phẫu thuật.
sound|My uncle gave me some {sound} advice about buying a house.|Chú mình cho vài lời khuyên hợp lý về chuyện mua nhà.|good, useful
federal|This is a {federal} law, not just a law for one city.|Đây là luật liên bang, không phải luật riêng của một thành phố.|national
long-term|Learning English is a {long-term} goal. It takes years.|Học tiếng Anh là mục tiêu dài hạn. Phải mất nhiều năm.
lower|Please {lower} your voice. The baby is asleep.|Bạn nói nhỏ lại nhé. Em bé đang ngủ.
hell|Some people believe that bad people go to {hell}.|Có người tin rằng kẻ xấu sẽ xuống địa ngục.
related|These two languages are closely {related}.|Hai ngôn ngữ này có liên quan mật thiết với nhau.|connected, linked
version|The film {version} is not as good as the book.|Phiên bản phim không hay bằng sách.
well-paid|It's a {well-paid} job, over 5,000 dollars a month.|Đó là công việc lương cao, hơn 5.000 đô một tháng.
first language|Her {first language} is Vietnamese, but she speaks English at work.|Tiếng mẹ đẻ của cô ấy là tiếng Việt, nhưng đi làm thì nói tiếng Anh.|native language, mother tongue
son-in-law|Her daughter's husband is a kind man. She loves her {son-in-law}.|Chồng của con gái bà rất tử tế. Bà quý con rể lắm.
father-in-law|His wife's father cooks well. He often eats at his {father-in-law's} house.|Bố vợ anh ấy nấu ăn giỏi. Anh ấy hay sang nhà ông ăn cơm.
mine|The men work deep under the ground in a coal {mine}.|Những người thợ làm việc sâu dưới lòng đất trong mỏ than.
minister|The {minister} of education spoke about schools on TV.|Bộ trưởng giáo dục nói về trường học trên tivi.|secretary
mother-in-law|My husband's mother lives with us. My {mother-in-law} helps with the baby.|Mẹ chồng mình sống cùng bọn mình. Bà phụ trông em bé.
point of view|Try to see the problem from her {point of view}.|Hãy thử nhìn vấn đề từ quan điểm của cô ấy.|perspective, viewpoint, side
moving|The film was so {moving} that everyone cried.|Phim cảm động đến mức ai cũng khóc.|emotional, touching
conference|Doctors from forty countries attended the medical {conference}.|Bác sĩ từ bốn mươi nước đến dự hội nghị y khoa.|meeting
western|He prefers {western} food, like burgers, to Vietnamese food.|Anh ấy thích đồ ăn phương Tây như burger hơn đồ ăn Việt.
campaign|The city started a {campaign} to stop people smoking.|Thành phố mở chiến dịch vận động mọi người bỏ thuốc lá.
content|He is {content} with his simple life and wants nothing more.|Anh ấy hài lòng với cuộc sống giản dị, không mong gì hơn.|happy, satisfied, pleased
particular|Is there any {particular} dish you want to try?|Có món cụ thể nào bạn muốn thử không?|special, specific
hard drive|My computer is slow because the {hard drive} is full.|Máy tính của mình chậm vì ổ cứng đầy.|disk
short-term|This is only a {short-term} solution. It won't last.|Đây chỉ là giải pháp ngắn hạn. Không bền đâu.|temporary
expected|The {expected} arrival time is six, but trains are often late.|Giờ đến dự kiến là sáu giờ, nhưng tàu hay trễ lắm.|estimated
brother-in-law|My sister's husband is a teacher. My {brother-in-law} is very patient.|Chồng của chị mình là giáo viên. Anh rể mình rất kiên nhẫn.
growing|A {growing} number of people work from home.|Ngày càng có nhiều người làm việc ở nhà.|increasing
last-minute|He made a {last-minute} change just before the meeting began.|Anh ấy sửa vào phút chót, ngay trước khi cuộc họp bắt đầu.
master|He is a {master} of Japanese cooking after forty years of practice.|Sau bốn mươi năm rèn luyện, ông ấy là bậc thầy món Nhật.
stock|Sorry, that size is out of {stock}. More will come on Friday.|Rất tiếc, cỡ đó hết hàng rồi. Thứ Sáu mới có thêm.
daughter-in-law|Their son's wife is a nurse. They're proud of their {daughter-in-law}.|Vợ của con trai họ là y tá. Họ rất tự hào về con dâu.
fighting|The {fighting} between the two armies has stopped for now.|Cuộc giao tranh giữa hai đội quân đã tạm ngừng.|war
learning|Games can make {learning} more fun for children.|Trò chơi có thể khiến việc học vui hơn với trẻ em.|education
multiple|She has {multiple} jobs: teacher, writer and driver.|Cô ấy làm nhiều nghề: giáo viên, nhà văn, tài xế.|many, several, various
commission|The seller gets a {commission} of five percent on every car.|Người bán được hưởng hoa hồng năm phần trăm trên mỗi chiếc xe.
grand|The king lived in a {grand} palace with golden doors.|Nhà vua sống trong cung điện hoành tráng có cửa bằng vàng.|big, large, huge, great
literally|Your house is {literally} next door. I can see your bed!|Nhà bạn ở sát vách theo đúng nghĩa đen. Mình thấy cả giường bạn!|really
overall|The food was a bit cold, but my {overall} impression was good.|Đồ ăn hơi nguội, nhưng ấn tượng tổng thể của mình là tốt.|general
planning|A big wedding needs months of {planning}.|Một đám cưới lớn cần nhiều tháng lên kế hoạch.|preparation
primary|The {primary} cause of the accident was speed.|Nguyên nhân chính của vụ tai nạn là chạy quá tốc độ.|main, chief, principal
environment|Plastic bags are bad for the {environment}.|Túi ni-lông có hại cho môi trường.|earth
executive|She has an {executive} position and runs three departments.|Cô ấy giữ vị trí điều hành, quản lý ba phòng ban.
trial|The {trial} lasted two weeks before the judge made a decision.|Phiên tòa kéo dài hai tuần trước khi thẩm phán ra quyết định.
division|She works in the sales {division} of a large company.|Cô ấy làm ở bộ phận kinh doanh của một công ty lớn.|department
actual|He looks thirty, but his {actual} age is forty-five.|Trông anh ấy ba mươi, nhưng tuổi thật là bốn mươi lăm.|real, true
prior|No {prior} experience is needed for this job. We'll teach you.|Việc này không cần kinh nghiệm trước đó. Chúng tôi sẽ đào tạo bạn.|previous, past
species|This {species} of bird lives only on one small island.|Loài chim này chỉ sống trên một hòn đảo nhỏ.|kind, type
investment|Buying that land was a good {investment}. Its price has doubled.|Mua mảnh đất đó là khoản đầu tư tốt. Giá đã tăng gấp đôi.
previously|She {previously} worked in a bank, but now she teaches.|Trước đây cô ấy làm ở ngân hàng, giờ thì đi dạy.|once
sister-in-law|My brother got married last year. His wife, my {sister-in-law}, is lovely.|Anh mình cưới vợ năm ngoái. Chị dâu mình dễ thương lắm.
estate|The rich family owns a large {estate} with farms and forests.|Gia đình giàu có đó sở hữu khu đất rộng có cả nông trại và rừng.|property
faith|I have complete {faith} in you. I know you can do it.|Mình hoàn toàn tin ở bạn. Mình biết bạn làm được.|confidence, trust
profile|She put a new photo on her online {profile}.|Cô ấy đăng ảnh mới lên trang cá nhân trên mạng.|page
understanding|My boss was very {understanding} when my son was ill.|Sếp mình rất thông cảm khi con trai mình ốm.|kind
prime|Fresh fish is the {prime} reason people come to this restaurant.|Cá tươi là lý do hàng đầu khiến người ta đến quán này.|main, primary, chief, top
long-distance|She made a {long-distance} call to her family in America.|Cô ấy gọi điện đường dài cho gia đình ở Mỹ.
cast|The film has a great {cast}, with three famous actors.|Phim có dàn diễn viên tuyệt vời, với ba ngôi sao nổi tiếng.
marketing|The {marketing} team is making ads for the new drink.|Nhóm tiếp thị đang làm quảng cáo cho loại nước uống mới.|advertising
shooting|Two people were killed in a {shooting} at the bar.|Hai người thiệt mạng trong vụ nổ súng ở quán rượu.
stock market|He lost all his money when the {stock market} crashed.|Anh ấy trắng tay khi thị trường chứng khoán lao dốc.
tough|It was a {tough} decision, but we had to close the shop.|Đó là quyết định khó khăn, nhưng bọn mình phải đóng cửa tiệm.|hard, difficult
stick|The dog ran after the {stick} and brought it back.|Con chó chạy theo cái que rồi tha về.
billion|There are about eight {billion} people in the world.|Trên thế giới có khoảng tám tỷ người.
existing|We don't need a new road. Let's fix the {existing} one.|Mình không cần đường mới. Sửa con đường hiện có đi.|old, current, present
real estate|He sells houses and land. He works in {real estate}.|Anh ấy bán nhà đất. Anh ấy làm trong ngành bất động sản.|property
technical|The show stopped because of a {technical} problem with the sound.|Buổi diễn phải dừng vì trục trặc kỹ thuật ở phần âm thanh.
evil|In the story, an {evil} queen tries to kill the princess.|Trong truyện, hoàng hậu độc ác tìm cách giết công chúa.|cruel, wicked
parliament|{Parliament} will vote on the new law tomorrow.|Ngày mai quốc hội sẽ bỏ phiếu về luật mới.|congress
reference|The library keeps {reference} books, like dictionaries, on this shelf.|Thư viện để sách tham khảo như từ điển ở kệ này.
core|Being honest is one of our {core} values.|Trung thực là một trong những giá trị cốt lõi của chúng tôi.|basic, main, key
reaction|What was her {reaction} when you told her the news?|Cô ấy phản ứng thế nào khi bạn báo tin?|response, answer
initial|My {initial} plan was to stay two days, but I stayed ten.|Kế hoạch ban đầu của mình là ở hai ngày, vậy mà ở tới mười.|first, original
willing|Are you {willing} to work on weekends?|Bạn có sẵn lòng làm việc cuối tuần không?|ready, prepared, happy
proposed|People are protesting against the {proposed} airport near their village.|Người dân phản đối sân bay được đề xuất xây gần làng họ.|planned
purchase|You can {purchase} tickets online or at the station.|Bạn có thể mua vé trên mạng hoặc tại nhà ga.|buy, get
crew|The ship's {crew} worked all night during the storm.|Thủy thủ đoàn làm việc suốt đêm trong cơn bão.|team
fixed|The price is {fixed}. We can't change it.|Giá này cố định. Chúng tôi không đổi được.|set
domestic|This airport is for {domestic} flights only, such as Hanoi to Hue.|Sân bay này chỉ có chuyến bay trong nước, như Hà Nội đi Huế.|local
originally|This hotel was {originally} a school.|Khách sạn này ban đầu là một trường học.|once, first
user|Each {user} of this website needs a different name.|Mỗi người dùng trang web này cần một tên khác nhau.|person, visitor
factor|Price is an important {factor} when people choose a phone.|Giá là yếu tố quan trọng khi người ta chọn điện thoại.|thing
route|This is the shortest {route} to the airport.|Đây là tuyến đường ngắn nhất ra sân bay.|way, road
squad|The coach chose twenty players for the {squad}.|Huấn luyện viên chọn hai mươi cầu thủ vào đội.|team
abuse|The police took the child away because of {abuse} at home.|Cảnh sát đưa đứa trẻ đi vì bị ngược đãi ở nhà.
candidate|Which {candidate} will you vote for in the election?|Bạn sẽ bỏ phiếu cho ứng viên nào trong cuộc bầu cử?|person
developing|Many {developing} countries need better roads and schools.|Nhiều nước đang phát triển cần đường sá và trường học tốt hơn.
fox|The {fox} got into the garden and killed three chickens.|Con cáo lẻn vào vườn, giết mất ba con gà.
grown-up|They have two {grown-up} children who live in London.|Họ có hai người con đã trưởng thành sống ở London.|adult
liberal|Her parents are quite {liberal} and let her make her own choices.|Bố mẹ cô ấy khá cởi mở, để cô ấy tự lựa chọn.|open
payment|The first {payment} is due at the beginning of May.|Khoản thanh toán đầu tiên đến hạn vào đầu tháng Năm.
# B2 2
sector|More people now work in the service {sector} than in farming.|Giờ người làm trong lĩnh vực dịch vụ nhiều hơn làm nông.|industry
high-tech|It's a {high-tech} factory where machines do most of the work.|Đó là nhà máy công nghệ cao, phần lớn việc do máy làm.|modern
specifically|I {specifically} asked for no sugar, but this coffee is sweet.|Mình đã dặn cụ thể là không đường, vậy mà cà phê này lại ngọt.|clearly
aircraft|The {aircraft} landed an hour late with 200 passengers.|Máy bay hạ cánh trễ một tiếng, chở 200 hành khách.|plane, airplane
considering|{Considering} her age, Grandma is very strong.|Xét về tuổi tác thì bà vẫn rất khỏe.|given, for
corporate|He left the {corporate} world and opened a small farm.|Anh ấy rời giới doanh nghiệp để mở một nông trại nhỏ.|business
determined|She is {determined} to finish the race, even with a bad knee.|Dù đau đầu gối, cô ấy vẫn quyết tâm về đích.
friendly|The people in this village are {friendly} and always say hello.|Người trong làng này thân thiện, lúc nào cũng chào hỏi.|nice, kind
phase|The first {phase} of the construction will take six months.|Giai đoạn xây dựng đầu tiên sẽ mất sáu tháng.|stage, part
revenue|The company's {revenue} grew by ten percent this year.|Doanh thu công ty năm nay tăng mười phần trăm.|sales, income
remaining|We ate two cakes and gave the {remaining} three to the neighbors.|Bọn mình ăn hai cái bánh, ba cái còn lại đem cho hàng xóm.|other, last
estimated|The {estimated} cost is 500 dollars, but it could be more.|Chi phí ước tính là 500 đô, nhưng có thể nhiều hơn.|expected
theme|Love is the main {theme} of this novel.|Tình yêu là chủ đề chính của cuốn tiểu thuyết này.|subject, topic
assembly|The whole school meets for {assembly} every Monday morning.|Sáng thứ Hai nào cả trường cũng tập trung chào cờ.
draft|This is just a first {draft}. I'll improve it later.|Đây mới là bản nháp đầu tiên. Mình sẽ sửa sau.|version
improved|The new, {improved} phone has a better camera.|Điện thoại mới đã được cải thiện, có camera tốt hơn.
prime minister|In Britain, the {prime minister} leads the government, not the king.|Ở Anh, thủ tướng đứng đầu chính phủ, không phải nhà vua.
relevant|Please send only {relevant} information. We don't need the rest.|Vui lòng chỉ gửi thông tin có liên quan. Phần khác không cần.|necessary, important
solo|After ten years in a band, she started a {solo} career.|~Sau mười năm hát trong ban nhạc, cô ấy bắt đầu hát solo.
statistics|{Statistics} show that women live longer than men.|Số liệu thống kê cho thấy phụ nữ sống thọ hơn đàn ông.
territory|The army moved deep into enemy {territory}.|Đội quân tiến sâu vào lãnh thổ quân địch.|land
corporation|She works for a large {corporation} with offices in thirty countries.|Cô ấy làm cho một tập đoàn lớn có văn phòng ở ba mươi nước.|company
motion|Don't open the door while the train is in {motion}.|Đừng mở cửa khi tàu đang chuyển động.
resolution|The photo is not clear because the {resolution} is too low.|Ảnh không nét vì độ phân giải thấp quá.
saving|Buy two and get a {saving} of five dollars.|Mua hai cái, bạn tiết kiệm được năm đô.|discount
senator|The {senator} from California voted against the new law.|Thượng nghị sĩ bang California bỏ phiếu chống luật mới.
index|Look in the {index} at the back of the book.|Bạn tra trong phần chỉ mục ở cuối sách nhé.
navy|He joined the {navy} because he loves ships and the sea.|Anh ấy vào hải quân vì yêu tàu và biển.
scheme|The government has a new {scheme} to help poor farmers.|Chính phủ có chương trình mới giúp nông dân nghèo.|plan, program
ultimately|We gave her advice, but {ultimately}, the choice is hers.|Bọn mình có góp ý, nhưng cuối cùng thì lựa chọn là ở cô ấy.|in the end, finally
X-ray|Doctors use {X-rays} to see the bones inside your body.|Bác sĩ dùng tia X để nhìn thấy xương bên trong cơ thể.
counter|Please pay at the {counter} near the door.|Vui lòng thanh toán ở quầy gần cửa.|desk
creation|The new factory led to the {creation} of 500 jobs.|Nhà máy mới tạo ra 500 việc làm.
identify|Can you {identify} the man who stole your bag?|Bạn có nhận ra người đã trộm túi của bạn không?|recognize
manufacturing|Car {manufacturing} is the biggest industry in this city.|Sản xuất ô tô là ngành lớn nhất ở thành phố này.|production
personnel|Only hospital {personnel} can use this door.|Chỉ nhân sự bệnh viện mới được dùng cửa này.|staff, workers, employees
perspective|Living abroad gave him a new {perspective} on life.|Sống ở nước ngoài cho anh ấy một góc nhìn mới về cuộc sống.|view
revolution|The king lost his power in the {revolution} of 1789.|Nhà vua mất quyền lực trong cuộc cách mạng năm 1789.
ban|There is a {ban} on smoking in all public buildings.|Có lệnh cấm hút thuốc ở mọi tòa nhà công cộng.
carbon|Trees take {carbon} out of the air and store it.|~Cây hút carbon từ không khí và giữ lại.
deputy|When the manager is away, her {deputy} takes charge.|Khi quản lý đi vắng, cấp phó của cô ấy phụ trách.|assistant
interior|The {interior} of the car is all black leather.|Nội thất xe toàn bằng da màu đen.|inside
legislation|The government passed new {legislation} to protect workers.|Chính phủ thông qua luật mới để bảo vệ người lao động.|laws, rules
mate|Hello, {mate}! How about a drink after work?|Chào ông bạn! Tan làm đi uống một ly không?|friend, pal, buddy
panel|A {panel} of five experts will answer your questions.|Nhóm năm chuyên gia sẽ trả lời câu hỏi của bạn.|group, team
relief|It was a great {relief} to hear that everyone was safe.|Nghe tin mọi người an toàn, mình nhẹ cả người.
resistance|The army met strong {resistance} when it entered the town.|Quân đội gặp sự kháng cự mạnh khi tiến vào thị trấn.|opposition
self-confidence|After failing twice, he lost all his {self-confidence}.|Sau hai lần thất bại, anh ấy mất hết tự tin.|confidence
somewhat|The second book is {somewhat} better, but not by much.|Cuốn thứ hai hay hơn phần nào, nhưng không nhiều.|slightly, a little
cable|Strong steel {cables} hold up the bridge.|Những sợi dây cáp thép chắc chắn giữ lấy cây cầu.|wires
constant|The {constant} noise from the road keeps her awake at night.|Tiếng ồn liên tục ngoài đường làm cô ấy mất ngủ.|continuous
dumb|That was a {dumb} question. Sorry, I wasn't thinking.|Câu hỏi đó ngu ngốc quá. Xin lỗi, mình không nghĩ kỹ.|stupid, silly
expansion|The company's {expansion} into Asia created hundreds of jobs.|Việc công ty mở rộng sang châu Á tạo ra hàng trăm việc làm.|move
significantly|Prices have risen {significantly}, almost thirty percent.|Giá đã tăng đáng kể, gần ba mươi phần trăm.|a lot, sharply
peak|Hotels cost more during the {peak} season in July.|Mùa cao điểm tháng Bảy, khách sạn đắt hơn.|high, busy
portion|The {portions} here are huge. We can share one.|Khẩu phần ở đây to lắm. Bọn mình ăn chung một suất được.|meals
reform|The new leader promised {reform} of the school system.|Nhà lãnh đạo mới hứa cải cách hệ thống trường học.|improvement
retirement|He plans to travel a lot after his {retirement} at sixty.|Ông ấy định đi du lịch nhiều sau khi nghỉ hưu ở tuổi sáu mươi.
secondary|Money is {secondary}. Your health comes first.|Tiền bạc là thứ yếu. Sức khỏe của bạn là trên hết.
solar|The {solar} lamp in our garden gets its power from sunlight.|Đèn năng lượng mặt trời trong vườn nhà mình lấy điện từ ánh nắng.
suffering|The war caused terrible {suffering} for many families.|Chiến tranh gây ra đau khổ khủng khiếp cho nhiều gia đình.|pain
ultimate|A gold medal is the {ultimate} goal of every runner.|Huy chương vàng là mục tiêu cao nhất của mọi vận động viên chạy.|greatest, final, main
attached|Please see the {attached} file for more details.|Vui lòng xem tập tin đính kèm để biết thêm chi tiết.
decade|Ten years is a {decade}.|Mười năm là một thập kỷ.
external|The {external} walls of the house need new paint.|Tường bên ngoài của ngôi nhà cần sơn lại.|outside, outer
presidential|The {presidential} election takes place every four years.|Cuộc bầu cử tổng thống diễn ra bốn năm một lần.
shipping|The book costs ten dollars, plus five for {shipping}.|Sách giá mười đô, cộng năm đô phí vận chuyển.|delivery
therapy|She had speech {therapy} after the accident and can now talk again.|Sau tai nạn, cô ấy trị liệu ngôn ngữ và giờ nói lại được rồi.|treatment
adopted|They have two sons, one {adopted} from Vietnam.|Họ có hai con trai, một đứa được nhận nuôi từ Việt Nam.
commander|The soldiers follow the orders of their {commander}.|Binh lính làm theo lệnh của chỉ huy.|leader, captain, officer
detailed|She gave the police a {detailed} description of the thief.|Cô ấy tả tên trộm rất chi tiết cho cảnh sát.|full, complete
injured|Three {injured} passengers were taken to the hospital.|Ba hành khách bị thương được đưa đến bệnh viện.|hurt, wounded
quote|You must {quote} the author's exact words in your essay.|Trong bài luận, bạn phải trích dẫn đúng nguyên văn lời tác giả.|use
convention|Thousands of comic fans came to the annual {convention}.|Hàng nghìn người mê truyện tranh đến dự hội nghị hằng năm.|festival, conference
employee|Every new {employee} gets two weeks of training.|Mỗi nhân viên mới được đào tạo hai tuần.|worker
fed up|I'm {fed up} with this rain! It never stops!|Mình chán ngấy trận mưa này rồi! Chẳng bao giờ tạnh!|bored
gang|A {gang} of thieves has robbed three banks this year.|~Một băng nhóm trộm cướp đã cướp ba ngân hàng trong năm nay.|group
cabinet|Put the clean glasses back in the kitchen {cabinet}.|Bạn cất ly sạch vào tủ bếp nhé.|cupboard
criticism|The film received a lot of {criticism}. Few people liked it.|Bộ phim bị chỉ trích nhiều. Ít ai thích nó.
DNA|You get half of your {DNA} from each parent.|~Bạn nhận một nửa ADN từ mỗi người, bố và mẹ.
effectively|We must use our time more {effectively} before the exam.|Bọn mình phải dùng thời gian hiệu quả hơn trước kỳ thi.|wisely, carefully, efficiently
extensive|The fire caused {extensive} damage. The whole building is gone.|Đám cháy gây thiệt hại trên diện rộng. Cả tòa nhà không còn gì.|serious, massive
formation|Wind and water played a part in the {formation} of these hills.|Gió và nước góp phần hình thành những ngọn đồi này.|creation
jury|The {jury} decided that he was not guilty.|Bồi thẩm đoàn quyết định rằng anh ta vô tội.|court
universal|Music is a {universal} language. Everyone understands it.|Âm nhạc là ngôn ngữ chung của nhân loại. Ai cũng hiểu.|common, global
consistent|Her work is {consistent}. It is always good.|Công việc của cô ấy ổn định, nhất quán. Lúc nào cũng tốt.
necessarily|Expensive things aren't {necessarily} better.|Đồ đắt tiền không nhất thiết là tốt hơn.|always
partnership|The two brothers run the shop in {partnership}.|Hai anh em hợp tác cùng quản lý cửa hàng.
percentage|A high {percentage} of students, about 80%, passed the exam.|Tỷ lệ học sinh đậu kỳ thi khá cao, khoảng 80%.|proportion
regardless|Everyone is welcome, {regardless} of age.|Ai cũng được chào đón, bất kể tuổi tác.
circuit|Electricity can't flow if the {circuit} is broken.|Điện không chạy được nếu mạch bị ngắt.|wire, cable
clothing|Take warm {clothing} because the mountains are cold.|Mang theo quần áo ấm vì trên núi lạnh lắm.|clothes
divided|The country is deeply {divided} on this question.|Cả nước chia rẽ sâu sắc về vấn đề này.|split
province|Lang Son is a {province} in the north of Vietnam.|Lạng Sơn là một tỉnh ở miền Bắc Việt Nam.
recognition|She finally got the {recognition} she deserved for her work.|Cuối cùng cô ấy cũng được công nhận xứng đáng với công sức.|praise, reward
assessment|The teacher made a fair {assessment} of each student's work.|Giáo viên đánh giá công bằng bài làm của từng học sinh.|evaluation
extension|The essay isn't ready. Can I have an {extension} until Monday?|Bài luận chưa xong. Em xin gia hạn đến thứ Hai được không ạ?
gear|We packed our camping {gear}: blankets, ropes and lamps.|Bọn mình xếp đồ cắm trại: chăn, dây thừng, đèn.|equipment, things
moral|Helping poor people is a {moral} duty, not a legal one.|Giúp người nghèo là bổn phận đạo đức, không phải nghĩa vụ pháp lý.
sensitive|She's very {sensitive}, so be careful what you say to her.|Cô ấy rất nhạy cảm, nên bạn cẩn thận lời nói nhé.|emotional
# B2 3
transition|The {transition} from school to work can be hard.|Bước chuyển tiếp từ trường học sang đi làm có thể khó khăn.|change, move
acid|Be careful. This {acid} can burn your skin.|~Cẩn thận. Axit này có thể làm bỏng da bạn.|chemical
administrative|She does {administrative} work, like answering emails and keeping records.|Cô ấy làm việc hành chính như trả lời email và lưu hồ sơ.|office
alongside|He works {alongside} his brother in the family shop.|Anh ấy làm việc cùng em trai trong tiệm của gia đình.|with, beside
penalty|The {penalty} for driving too fast is 200 dollars.|Hình phạt cho lỗi chạy quá tốc độ là 200 đô.|fine
publication|This monthly {publication} is about cars.|Ấn phẩm hằng tháng này viết về ô tô.|magazine
scheduled|The meeting is {scheduled} for ten o'clock on Tuesday.|Cuộc họp đã lên lịch vào mười giờ thứ Ba.|planned, set
assault|He was sent to prison for {assault} after he hit a waiter.|Anh ta đi tù vì tội hành hung sau khi đánh một người phục vụ.
concrete|Give me a {concrete} example, not just an idea.|Cho mình một ví dụ cụ thể, đừng chỉ nói ý tưởng.|real, clear, specific
legend|According to {legend}, a monster lives in this lake.|Theo truyền thuyết, có một con quái vật sống dưới hồ này.
procedure|Follow the safety {procedure}: stop, call for help, then leave.|Hãy làm theo quy trình an toàn: dừng lại, gọi trợ giúp, rồi rời đi.|rules, steps
replacement|The {replacement} of the old bridge will take two years.|Việc thay thế cây cầu cũ sẽ mất hai năm.
semi-final|If we win the {semi-final}, we'll play in the final on Sunday.|Nếu thắng trận bán kết, bọn mình sẽ đá chung kết hôm Chủ nhật.
tag|The price {tag} says fifty dollars.|Nhãn giá ghi năm mươi đô.|label
thread|She fixed my shirt with some blue {thread}.|Cô ấy vá áo cho mình bằng ít chỉ xanh.|cotton
wage|The factory pays a low {wage}, only two dollars an hour.|Nhà máy trả tiền công thấp, chỉ hai đô một giờ.|salary
label|Read the {label} on the bottle before you take the medicine.|Đọc nhãn trên chai trước khi uống thuốc nhé.|instructions
output|The factory has doubled its {output} to 1,000 cars a day.|Nhà máy tăng gấp đôi sản lượng, lên 1.000 xe mỗi ngày.|production
pitch|The players ran onto the football {pitch}.|Các cầu thủ chạy ra sân bóng.|field
rear|The {rear} door is locked, so use the front one.|Cửa sau khóa rồi, bạn đi cửa trước nhé.|back
essentially|The two phones are {essentially} the same. Only the color is different.|Về bản chất, hai điện thoại này giống nhau. Chỉ khác màu.|basically, almost
hunting|He goes {hunting} for wild pigs in the forest.|Anh ấy vào rừng săn lợn rừng.
odd|That's {odd}. The door was locked, but now it's open.|Lạ thật. Cửa khóa rồi mà giờ lại mở.|strange, weird
racist|Only a {racist} hates people because of their skin color.|Chỉ kẻ phân biệt chủng tộc mới ghét người khác vì màu da.
soil|Plants grow well in this rich, dark {soil}.|Cây lớn tốt trong lớp đất màu mỡ, sẫm màu này.|earth, ground
suck|Babies often {suck} their fingers.|Em bé hay mút ngón tay.
boost|A win tonight will {boost} the team's confidence.|Trận thắng tối nay sẽ giúp cả đội thêm tự tin.|increase, raise, improve
crack|There's a {crack} in this cup, so the tea is coming out.|Cái cốc này có vết nứt nên trà rò ra.|hole
deck|We stood on the {deck} of the ship and watched the sea.|Bọn mình đứng trên boong tàu ngắm biển.
evolution|The {evolution} of birds took millions of years.|Quá trình tiến hóa của loài chim mất hàng triệu năm.|development
institution|A university is an {institution} of higher education.|Trường đại học là một tổ chức giáo dục bậc cao.|organization
memorial|They built a {memorial} to the soldiers who died in the war.|Họ xây đài tưởng niệm những người lính hy sinh trong chiến tranh.|monument
priority|Safety is our top {priority}. Everything else comes second.|An toàn là ưu tiên hàng đầu của chúng tôi. Mọi thứ khác xếp sau.|concern
whereas|He is quiet, {whereas} his sister talks all the time.|Anh ấy ít nói, còn em gái thì nói suốt.|while, but
abandoned|No one has lived in that {abandoned} house for years.|Nhiều năm rồi không ai sống trong ngôi nhà bỏ hoang đó.|empty
alliance|The two countries formed an {alliance} against their enemy.|Hai nước lập liên minh chống kẻ thù chung.|union
bid|She {bid} 500 dollars for the painting, but someone offered more.|Cô ấy trả giá 500 đô cho bức tranh, nhưng có người trả cao hơn.|offered
convinced|She is {convinced} that he is lying.|Cô ấy tin chắc rằng anh ta nói dối.|sure, certain
decent|He's a {decent} man who always helps his neighbors.|Anh ấy là người tử tế, luôn giúp đỡ hàng xóm.|good, kind, nice
elite|Only the {elite} can afford that expensive private school.|Chỉ giới thượng lưu mới đủ tiền học trường tư đắt đỏ đó.|rich
landing|The plane made an emergency {landing} in a field.|Máy bay hạ cánh khẩn cấp xuống một cánh đồng.
idiot|What an {idiot} I am! I left my keys inside.|Mình đúng là đồ ngốc! Để quên chìa khóa trong nhà rồi.|fool
lifetime|Seeing the Northern Lights is a once-in-a-{lifetime} experience.|Ngắm cực quang là trải nghiệm cả đời mới có một lần.
potentially|This is a {potentially} dangerous animal, so don't touch it.|Con vật này có khả năng gây nguy hiểm, nên đừng chạm vào.|possibly
translation|I read an English {translation} of this Japanese novel.|Mình đọc bản dịch tiếng Anh của cuốn tiểu thuyết Nhật này.|version
enterprise|She turned her small shop into a large {enterprise}.|Cô ấy biến cửa tiệm nhỏ thành một doanh nghiệp lớn.|company, business
mill|The farmers take their rice to the {mill}.|Nông dân mang lúa đến nhà máy xay.
spin|{Spin} the wheel to win a prize!|Hãy quay bánh xe để trúng thưởng!|turn
valid|This ticket is {valid} for thirty days.|Vé này có hiệu lực trong ba mươi ngày.|good
vital|Clean water is {vital}. People die without it.|Nước sạch là thứ sống còn. Không có nó, người ta sẽ chết.|very important, essential, important
commerce|The port became a center of {commerce} between East and West.|Cảng trở thành trung tâm thương mại giữa Đông và Tây.|trade, business
creek|The children caught small fish in the {creek} behind the farm.|Bọn trẻ bắt cá con ở con lạch sau nông trại.|stream, river
genuine|Is this {genuine} leather or plastic?|Đây là da thật hay nhựa?|real
hook|Put your coat on the {hook} behind the door.|Bạn treo áo khoác lên cái móc sau cửa nhé.|hanger, peg
programming|She learned computer {programming} and now makes games.|Cô ấy học lập trình máy tính, giờ làm trò chơi.
reverse|The judge will not {reverse} his decision.|Thẩm phán sẽ không đảo ngược quyết định của mình.|change
self-confident|She is {self-confident} and never afraid to speak in public.|Cô ấy tự tin, không bao giờ ngại nói trước đám đông.|confident
comprehensive|This {comprehensive} guide covers everything about the city.|Cuốn hướng dẫn toàn diện này có mọi thứ về thành phố.|complete, detailed
consent|Doctors can't operate without the patient's {consent}.|Bác sĩ không được mổ nếu bệnh nhân chưa đồng ý.|permission, agreement
divorce|Their marriage was unhappy, so they decided to {divorce}.|Hôn nhân không hạnh phúc nên họ quyết định ly hôn.|separate
fate|They met on a train by accident. It must be {fate}!|Họ tình cờ gặp nhau trên tàu. Chắc là số phận!|destiny, luck
headquarters|The company's {headquarters} is in New York, with offices worldwide.|Trụ sở chính của công ty ở New York, văn phòng thì khắp thế giới.|main office, head office
heritage|This old town is part of our national {heritage}.|Khu phố cổ này là một phần di sản quốc gia.|history, culture
initiative|The mayor started a new {initiative} to plant more trees.|Thị trưởng khởi xướng sáng kiến mới nhằm trồng thêm cây.|project, plan
objective|A judge must be {objective} and not take sides.|Thẩm phán phải khách quan, không thiên vị bên nào.|fair, neutral
regard|He has a high {regard} for his old teacher.|Anh ấy rất kính trọng thầy giáo cũ của mình.|respect
residence|The president's official {residence} is a large white house.|Nơi ở chính thức của tổng thống là một ngôi nhà trắng lớn.|home
ambassador|The French {ambassador} to Vietnam gave a speech in Hanoi.|Đại sứ Pháp tại Việt Nam đã phát biểu ở Hà Nội.
corruption|The mayor lost his job because of {corruption}. He took money.|Thị trưởng mất chức vì tham nhũng. Ông ta đã nhận tiền.
exception|Everyone must wear a uniform. There are no {exceptions}.|Ai cũng phải mặc đồng phục. Không có ngoại lệ.
input|The computer needs {input} before it can give you an answer.|Máy tính cần dữ liệu đầu vào rồi mới đưa ra câu trả lời.|data
outcome|Nobody knows the {outcome} of the election yet.|Chưa ai biết kết quả cuộc bầu cử.|result
wolf|The {wolf} looks like a big gray dog.|Con sói trông như một con chó xám to.
commonwealth|Canada and India are both members of the {Commonwealth}.|Canada và Ấn Độ đều thuộc Khối thịnh vượng chung.
ease|She passed the exam with {ease}. It was simple for her.|Cô ấy đậu kỳ thi một cách dễ dàng. Với cô ấy nó quá đơn giản.
fame|{Fame} changed him. He forgot his old friends.|Sự nổi tiếng đã thay đổi anh ấy. Anh ấy quên cả bạn cũ.
impressed|The boss was {impressed} by her work and gave her a promotion.|Sếp ấn tượng với công việc của cô ấy nên cho cô ấy thăng chức.|pleased
rally|Thousands of people attended the political {rally} in the square.|Hàng nghìn người dự cuộc mít tinh chính trị ở quảng trường.|meeting
swing|The monkeys {swing} from tree to tree.|Lũ khỉ đu từ cây này sang cây khác.
tail|The dog is happy. Its {tail} is moving fast.|Con chó đang vui. Cái đuôi nó vẫy lia lịa.
alert|A flood {alert} was sent to every phone in the area.|Cảnh báo lũ được gửi tới mọi điện thoại trong vùng.|warning
arena|The fighters entered the {arena}, and the crowd shouted.|Các võ sĩ bước vào đấu trường, đám đông hò reo.|stadium, ring
compensation|He got 5,000 dollars in {compensation} after the accident at work.|Anh ấy nhận 5.000 đô tiền bồi thường sau tai nạn lao động.
ethnic|Vietnam has fifty-four {ethnic} groups, each with its own culture.|Việt Nam có năm mươi tư dân tộc, mỗi dân tộc có văn hóa riêng.
fleet|The company has a {fleet} of thirty trucks.|Công ty có đội xe gồm ba mươi xe tải.
fundamental|Freedom of speech is a {fundamental} right.|Tự do ngôn luận là một quyền cơ bản.|basic, important
genius|Einstein was a {genius}. He changed how we see the universe.|Einstein là một thiên tài. Ông thay đổi cách ta nhìn vũ trụ.
participation|Class {participation} counts, so ask and answer questions.|Mức độ tham gia trong lớp được tính điểm, nên hãy hỏi và trả lời.
proven|This is a {proven} treatment. Many studies show it helps.|Đây là cách điều trị đã được chứng minh. Nhiều nghiên cứu cho thấy nó có ích.
radical|The school needs {radical} change, not small improvements.|Trường cần thay đổi triệt để, không phải cải thiện lặt vặt.|big, complete, major
transmission|Washing your hands stops the {transmission} of disease.|Rửa tay ngăn được sự lây truyền bệnh.|spread
blast|The {blast} broke every window on the street.|Vụ nổ làm vỡ mọi cửa sổ trên phố.|explosion
component|The engine has over a hundred {components}.|Động cơ có hơn một trăm linh kiện.|parts
faculty|She teaches in the {Faculty} of Law at our university.|Cô ấy dạy ở Khoa Luật của trường mình.|department, school
feedback|My teacher gave me useful {feedback} on my essay.|Cô giáo cho mình những góp ý hữu ích về bài luận.|advice, comments
legislative|The council has {legislative} power, so it makes the laws.|Hội đồng có quyền lập pháp nên làm ra luật.
manual|This isn't done by machine. It's hard {manual} work.|Việc này không làm bằng máy. Đó là lao động tay chân vất vả.|physical
operator|The machine {operator} must wear gloves for safety.|Người vận hành máy phải đeo găng tay để an toàn.|worker
punch|He tried to {punch} me in the face, but he missed.|Anh ta định đấm vào mặt mình, nhưng trượt.|hit
trailer|The truck was pulling a {trailer} full of furniture.|Chiếc xe tải kéo theo rơ-moóc chở đầy đồ gỗ.|cart
# B2 4
underground|The train goes {underground} when it enters the city.|Khi vào thành phố, tàu chạy dưới lòng đất.|below ground
versus|Tonight's match is Vietnam {versus} Thailand.|Trận tối nay là Việt Nam đấu với Thái Lan.|against, vs
amongst|She sat {amongst} her friends and felt safe.|Cô ấy ngồi giữa bạn bè và thấy an tâm.|among, with
biological|Food and sleep are {biological} needs. Every animal has them.|Ăn và ngủ là nhu cầu sinh học. Loài vật nào cũng có.|physical, basic, natural
chip|There's a tiny computer {chip} inside your bank card.|~Bên trong thẻ ngân hàng của bạn có một con chip máy tính bé xíu.
concerning|I have a question {concerning} my order.|Tôi có một câu hỏi về đơn hàng của mình.|about, regarding
database|The hospital keeps all patient records in one {database}.|Bệnh viện lưu mọi hồ sơ bệnh nhân trong một cơ sở dữ liệu.|system
disorder|She has a sleep {disorder} and can't rest at night.|Cô ấy bị rối loạn giấc ngủ, đêm không ngủ yên được.|problem
dynamic|He is a {dynamic} leader, full of new ideas.|Anh ấy là nhà lãnh đạo năng động, đầy ý tưởng mới.|active
engagement|They announced their {engagement}. The wedding is in June.|Họ báo tin đính hôn. Đám cưới vào tháng Sáu.
mask|Wear a {mask} over your mouth and nose in the hospital.|Trong bệnh viện, hãy đeo khẩu trang che miệng và mũi.
packed|The train was {packed}. There was no room to move.|Tàu chật kín. Không còn chỗ nhúc nhích.|full, crowded
psychology|She studies {psychology} because she wants to understand how people think.|Cô ấy học tâm lý học vì muốn hiểu cách con người suy nghĩ.
rocket|The {rocket} took three people to the moon.|Tên lửa đưa ba người lên mặt trăng.|spaceship
stability|After years of war, the country finally has peace and {stability}.|Sau nhiều năm chiến tranh, đất nước cuối cùng cũng hòa bình, ổn định.|security
treaty|Both countries signed a peace {treaty} to end the war.|Hai nước ký hiệp ước hòa bình để chấm dứt chiến tranh.|agreement
cooperation|Thank you for your {cooperation}. We couldn't do it without you.|Cảm ơn sự hợp tác của quý vị. Không có quý vị thì chúng tôi không làm được.|help, support
devil|In the picture, the {devil} is red and lives in fire.|Trong tranh, con quỷ màu đỏ và sống trong lửa.
edit|You should {edit} your essay before you send it.|Bạn nên chỉnh sửa bài luận trước khi gửi.|check, correct
equity|They want {equity} in schools, so every child gets what they need.|Họ muốn sự công bằng trong trường học, để mỗi trẻ có thứ mình cần.|equality, fairness
hardware|The computer's screen is {hardware}. The programs on it are not.|Màn hình máy tính là phần cứng. Các chương trình trên đó thì không.
intellectual|Chess is an {intellectual} game, not a physical one.|Cờ vua là môn trí tuệ, không phải môn vận động.|mental
involvement|The police proved his {involvement} in the crime.|Cảnh sát chứng minh được ông ta có tham gia vào vụ án.|part, role
regime|Under the military {regime}, people were afraid to speak.|Dưới chế độ quân sự, người dân không dám lên tiếng.|government
seal|The letter had the king's red {seal} on it.|Lá thư có con dấu đỏ của nhà vua.
shield|The soldier held up his {shield} to stop the sword.|Người lính giơ khiên lên đỡ kiếm.
throat|I have a pain in my {throat}, so it hurts to talk.|Mình bị đau cổ họng nên nói chuyện thấy đau.
certificate|You will get a {certificate} when you finish the course.|Học xong khóa này, bạn sẽ được cấp giấy chứng nhận.|diploma
coaching|With good {coaching}, she became a champion in two years.|Nhờ được huấn luyện tốt, cô ấy thành nhà vô địch sau hai năm.|training, teaching
dated|The kitchen looks {dated}. Nobody uses orange walls now.|Căn bếp trông lỗi thời. Giờ chẳng ai sơn tường cam nữa.|old, old-fashioned
educated|She's well {educated}. She has two degrees.|Cô ấy là người có học thức, có tới hai tấm bằng.
eligible|You must be eighteen to be {eligible} to vote.|Bạn phải đủ mười tám tuổi mới đủ điều kiện bỏ phiếu.|allowed, able
estimate|His {estimate} was 2,000 dollars, but the real cost was higher.|Con số anh ấy ước tính là 2.000 đô, nhưng chi phí thật cao hơn.|quote, guess
execution|The plan was good, but its {execution} was poor.|Kế hoạch thì hay, nhưng thực hiện lại kém.
lighting|The {lighting} in this restaurant is soft and warm.|Ánh sáng trong nhà hàng này dịu và ấm.|light
polish|He {polishes} his shoes until they shine.|Anh ấy đánh giày cho tới khi bóng loáng.|cleans, brushes
timing|Perfect {timing}! We just finished cooking.|Đến đúng lúc quá! Bọn mình vừa nấu xong.
ton|This elephant weighs about five {tons}.|Con voi này nặng khoảng năm tấn.|tonnes
worship|A church is a place of {worship}.|Nhà thờ là nơi thờ phụng.|prayer
bloody|After the fight, he had a {bloody} nose.|Sau trận đánh nhau, mũi anh ta đầy máu.
crucial|This is a {crucial} game. If we lose, we're out.|Đây là trận then chốt. Thua là bọn mình bị loại.|important, vital, critical, key
mature|She is only twelve, but she's very {mature} for her age.|Con bé mới mười hai tuổi mà rất chín chắn so với tuổi.|grown-up, adult
native speaker|He grew up in Paris, so he's a {native speaker} of French.|Anh ấy lớn lên ở Paris nên là người bản ngữ tiếng Pháp.
prevention|Fire {prevention} starts at home. Turn off the cooker before bed.|Phòng cháy bắt đầu từ trong nhà. Hãy tắt bếp trước khi đi ngủ.|safety
revenge|He killed the man in {revenge} for his brother's death.|Anh ta giết người đó để trả thù cho cái chết của anh trai.
spare|Keep a {spare} key at a friend's house.|Bạn nên để một chìa khóa dự phòng ở nhà bạn bè.|extra, second
submit|Please {submit} your application before the end of the month.|Vui lòng nộp đơn trước cuối tháng.|send, hand in
copper|Electric wires are often made of {copper}.|Dây điện thường làm bằng đồng.|metal
dawn|We got up at {dawn} to watch the sun rise.|Bọn mình dậy từ lúc bình minh để ngắm mặt trời mọc.|sunrise
dispute|The two neighbors are in a {dispute} over a tree.|Hai nhà hàng xóm đang tranh chấp một cái cây.|argument, fight
earnings|Her monthly {earnings} are about 800 dollars.|Tiền cô ấy kiếm được mỗi tháng khoảng 800 đô.|wages
hilarious|That joke was {hilarious}! I laughed until I cried.|Câu đùa đó buồn cười kinh khủng! Mình cười chảy cả nước mắt.|funny
margin|The teacher wrote notes in the {margin} of my page.|Cô giáo ghi chú ở lề trang giấy của mình.|corner
stroke|After his {stroke}, Grandpa couldn't move his left arm.|Sau cơn đột quỵ, ông không cử động được tay trái.
utility|Electricity and water are {utilities} that every home needs.|Điện và nước là những dịch vụ tiện ích nhà nào cũng cần.|services
weed|Pull out every {weed} so the flowers can grow.|Nhổ hết cỏ dại đi để hoa còn lớn.
acquisition|The {acquisition} of a smaller company cost them millions.|Vụ mua lại một công ty nhỏ hơn tốn của họ hàng triệu đô.|purchase
controversy|The new law caused a lot of {controversy}. People argued for weeks.|Luật mới gây nhiều tranh cãi. Người ta cãi nhau cả mấy tuần.|debate
fiscal|The company's {fiscal} year ends in March.|Năm tài khóa của công ty kết thúc vào tháng Ba.|financial
offense|He took {offense} at my joke and left angry.|Anh ấy thấy bị xúc phạm vì câu đùa của mình rồi giận dữ bỏ đi.
oral|The {oral} exam lasts ten minutes. You just talk to the teacher.|Bài thi vấn đáp kéo dài mười phút. Bạn chỉ cần nói chuyện với giáo viên.|speaking
rip|Be careful, or you'll {rip} the paper.|Cẩn thận, không là rách giấy đấy.|tear
segment|The last {segment} of the show is about food.|Phần cuối của chương trình nói về ẩm thực.|part, section
venture|His new business {venture} failed, and he lost everything.|Dự án kinh doanh mới của anh ấy thất bại, anh ấy mất trắng.|project, plan
virtually|The streets were {virtually} empty. I saw only one person.|Đường phố gần như vắng tanh. Mình chỉ thấy một người.|almost, nearly, practically
conventional|They had a {conventional} wedding, with a church and a white dress.|Họ làm đám cưới truyền thống, có nhà thờ và váy trắng.|traditional, normal, typical
inspector|The health {inspector} closed the dirty restaurant.|Thanh tra y tế đã đóng cửa nhà hàng bẩn.|officer
mercy|The king showed {mercy} and let the thief go home.|Nhà vua rủ lòng thương, tha cho tên trộm về nhà.|kindness
racism|{Racism} is hating people because of the color of their skin.|Phân biệt chủng tộc là ghét người khác vì màu da của họ.
venue|This hall is the perfect {venue} for a wedding.|Hội trường này là địa điểm lý tưởng để tổ chức đám cưới.|place, location
conversion|The {conversion} of the old church into a library cost millions.|Việc chuyển nhà thờ cũ thành thư viện tốn hàng triệu đô.
exclusively|This parking area is {exclusively} for hotel guests.|Khu đỗ xe này chỉ dành riêng cho khách của khách sạn.|only
export|Rice is Vietnam's most famous {export}.|Gạo là mặt hàng xuất khẩu nổi tiếng nhất của Việt Nam.|product
formerly|This restaurant was {formerly} a police station.|Nhà hàng này trước đây là đồn cảnh sát.|once, previously, originally
functional|The old elevator is ugly, but it's still {functional}.|Thang máy cũ xấu thật nhưng vẫn dùng được.|working
naval|The {naval} officer has worked on ships all his life.|Vị sĩ quan hải quân này làm việc trên tàu cả đời.|navy
noble|Giving your life to save others is a {noble} act.|Hy sinh mạng mình cứu người khác là hành động cao quý.|brave, good
popularity|The singer's {popularity} grew after the show, and tickets sold out.|Sau chương trình, ca sĩ càng được ưa chuộng, vé bán hết sạch.|fame
toxic|Don't breathe that smoke. It's {toxic}.|Đừng hít khói đó. Nó độc đấy.|dangerous, poisonous
tunnel|The train went into a dark {tunnel} under the mountain.|Tàu đi vào đường hầm tối dưới lòng núi.
upgrade|This phone is a big {upgrade} from my old one.|Điện thoại này là bản nâng cấp lớn so với cái cũ của mình.|improvement
actively|He is {actively} looking for a job, with three interviews this week.|Anh ấy đang tích cực tìm việc, tuần này có ba buổi phỏng vấn.
coalition|Three small parties formed a {coalition} to run the government.|Ba đảng nhỏ lập liên minh để điều hành chính phủ.|alliance, union
instantly|The medicine worked {instantly}. The pain stopped in seconds.|Thuốc có tác dụng ngay lập tức. Vài giây là hết đau.|immediately, at once
laptop|She carries her {laptop} in her bag and works anywhere.|Cô ấy để máy tính xách tay trong túi, làm việc ở đâu cũng được.|computer
legendary|He's a {legendary} footballer. Even my grandpa knows his name.|Ông ấy là cầu thủ huyền thoại. Đến ông mình cũng biết tên.|famous
serial|The police caught the {serial} killer after five murders.|Cảnh sát bắt được kẻ giết người hàng loạt sau năm vụ án mạng.
shed|The garden tools are in the {shed} behind the house.|Dụng cụ làm vườn để trong nhà kho nhỏ sau nhà.|garage
substance|The police found a white {substance} in his bag.|Cảnh sát tìm thấy một chất màu trắng trong túi anh ta.|powder
affordable|Young families need {affordable} homes, not expensive ones.|Các gia đình trẻ cần nhà giá phải chăng, không phải nhà đắt tiền.|cheap
completion|After the {completion} of the bridge, travel became much easier.|Sau khi cây cầu hoàn thành, đi lại dễ hơn nhiều.|construction
employer|My last {employer} paid me on time every month.|Chủ cũ của mình tháng nào cũng trả lương đúng hẹn.|boss, company
fluid|Keep the sauce warm so it stays {fluid}.|Giữ nước sốt ấm để nó vẫn lỏng.|liquid, thin
interpretation|Your {interpretation} of the poem is different from mine.|Cách bạn hiểu bài thơ khác với cách của mình.|understanding, reading
legitimate|It's a {legitimate} business with all the right papers.|Đó là doanh nghiệp hợp pháp, giấy tờ đầy đủ.|legal, proper
outfit|She bought a new {outfit} for the party: shirt, skirt and shoes.|Cô ấy mua bộ đồ mới đi tiệc: áo, váy và giày.
pension|After he stopped working at sixty, he lived on his {pension}.|Nghỉ làm năm sáu mươi tuổi, ông sống bằng lương hưu.
slight|I have a {slight} headache, but it's nothing serious.|Mình hơi đau đầu, nhưng không có gì nghiêm trọng.|small, little, minor
sue|She will {sue} the hospital for giving her the wrong medicine.|Cô ấy sẽ kiện bệnh viện vì cho nhầm thuốc.
virtual reality|Put on these {virtual reality} glasses and walk on the moon!|Đeo kính thực tế ảo này vào rồi đi dạo trên mặt trăng!|VR
# B2 5
backup|Always keep a {backup} of your files in another place.|Luôn giữ một bản sao lưu tập tin ở nơi khác.|copy
evaluation|After the {evaluation}, the teacher told each student their weak points.|Sau khi đánh giá, giáo viên chỉ ra điểm yếu cho từng học sinh.|assessment, test
holder|The ticket {holder} can enter by the side door.|Người giữ vé có thể vào bằng cửa bên.|owner
hood|It started raining, so she put up her jacket {hood}.|Trời bắt đầu mưa nên cô ấy kéo mũ áo khoác lên.
identical|The twins are {identical}. Even their mother mixes them up.|Hai đứa sinh đôi giống hệt nhau. Đến mẹ còn nhầm.|the same
manufacturer|If the machine breaks, send it back to the {manufacturer}.|Nếu máy hỏng, hãy gửi trả nhà sản xuất.|maker, factory, producer
skip|Don't {skip} breakfast. You need to eat in the morning.|Đừng bỏ bữa sáng. Buổi sáng cần phải ăn.|miss
snap|The branch will {snap} if you climb on it.|Bạn trèo lên là cành cây gãy đấy.|break
veteran|He is a {veteran} of the war and still has old injuries.|Ông ấy là cựu chiến binh, trên người vẫn còn thương tích cũ.|soldier
wealthy|He comes from a {wealthy} family with houses in three countries.|Anh ấy xuất thân từ gia đình giàu có, có nhà ở ba nước.|rich
additionally|The job pays well. {Additionally}, you get a free car.|Việc này lương cao. Ngoài ra, bạn còn được cấp xe.|also, in addition
caring|She's a {caring} nurse who always listens to her patients.|Cô ấy là y tá chu đáo, luôn lắng nghe bệnh nhân.|kind, good
distinguished|Our guest tonight is a {distinguished} professor with many awards.|Khách mời tối nay là một giáo sư lỗi lạc với nhiều giải thưởng.|famous, respected
dose|Take one {dose} of this medicine every six hours.|Uống một liều thuốc này sáu tiếng một lần.|spoon
flesh|The {flesh} of this fruit is sweet, but don't eat the skin.|Thịt quả này ngọt, nhưng đừng ăn vỏ.|inside, meat
flip|{Flip} the egg over and cook the other side.|Bạn lật trứng lại rồi rán mặt kia.|turn
implement|The school will {implement} the new rules next month.|Tháng sau nhà trường sẽ thực hiện nội quy mới.|introduce, use
laser|The doctor used a {laser} to fix my eyes.|~Bác sĩ dùng tia laser để chữa mắt cho mình.
patch|She sewed a {patch} over the hole in his jeans.|Cô ấy khâu miếng vá lên lỗ thủng trên quần bò của anh ấy.
precisely|The train left at {precisely} 8:02, not a minute late.|Tàu rời ga chính xác lúc 8 giờ 02, không trễ một phút.|exactly
privilege|Education was once a {privilege} of the rich.|Việc học từng là đặc quyền của người giàu.|right
radar|The ship disappeared from the {radar} in the storm.|~Trong cơn bão, con tàu biến mất khỏi màn hình radar.|screen
striking|She has {striking} green eyes. Everyone notices them.|Cô ấy có đôi mắt xanh lá nổi bật. Ai cũng để ý.|beautiful, stunning
villa|They rented a {villa} by the sea with its own pool.|~Họ thuê một căn villa bên biển có hồ bơi riêng.|house
blade|Don't touch the {blade} of the knife. It's sharp.|Đừng chạm vào lưỡi dao. Sắc lắm.|edge
destiny|He believed it was his {destiny} to become king.|Anh ấy tin rằng làm vua là định mệnh của mình.|fate
electronics|This shop sells {electronics}, like cameras and phones.|Tiệm này bán đồ điện tử như máy ảnh, điện thoại.
nerve|The dentist touched a {nerve}, and it really hurt.|Nha sĩ chạm vào dây thần kinh nên đau điếng.
nightmare|She woke up screaming from a {nightmare} about monsters.|Cô ấy hét lên tỉnh dậy sau cơn ác mộng về quái vật.|dream
practically|The bus was {practically} empty, with just two passengers.|Xe buýt gần như trống không, chỉ có hai hành khách.|almost, nearly, virtually
balanced|Eat a {balanced} diet with fruit, vegetables, meat and rice.|Hãy ăn uống cân bằng, đủ trái cây, rau, thịt và cơm.|healthy, good
ceiling|He's so tall that his head almost touches the {ceiling}.|Anh ấy cao đến mức đầu gần chạm trần nhà.|roof
cherry|There is a small red {cherry} on top of the cake.|Trên cùng cái bánh có một quả anh đào nhỏ màu đỏ.
classification|The {classification} of books by subject makes them easy to find.|Việc phân loại sách theo chủ đề giúp dễ tìm.|organization
costume|He wore a monster {costume} to the Halloween party.|Cậu ấy mặc đồ hóa trang quái vật đi tiệc Halloween.|outfit
devoted|He is a {devoted} father who never misses a school event.|Anh ấy là người cha tận tụy, không bỏ lỡ sự kiện nào ở trường con.|loving, caring, good
grain|Rice is the most important {grain} in Asia.|Gạo là loại ngũ cốc quan trọng nhất ở châu Á.|food, crop
identification|The {identification} of the body took the police three days.|Cảnh sát mất ba ngày để nhận dạng thi thể.
lap|The cat loves to sleep in my {lap} when I sit down.|Mỗi khi mình ngồi, con mèo thích ngủ trong lòng mình.
mixture|Pour the {mixture} of eggs, milk and flour into a pan.|Bạn đổ hỗn hợp trứng, sữa và bột vào chảo.|mix
perception|Drugs can change your {perception} of time and color.|Ma túy có thể làm thay đổi nhận thức của bạn về thời gian và màu sắc.|sense, view, idea
physician|You should see a {physician} about that pain in your chest.|Bạn nên đi khám bác sĩ vì cơn đau ngực đó.|doctor
rival|The two companies have been {rivals} for years.|Hai công ty là đối thủ của nhau đã nhiều năm.|enemies, competitors
spray|Use this {spray} to kill the insects in the kitchen.|Bạn dùng bình xịt này để diệt côn trùng trong bếp.
verse|Let's sing the first {verse} of the song again.|Mình hát lại khổ đầu của bài nhé.|line, part
adoption|They could not have a baby, so they chose {adoption}.|Họ không thể có con nên chọn nhận con nuôi.
anonymous|The letter was {anonymous}, so nobody knows who wrote it.|Lá thư ẩn danh nên không ai biết người viết là ai.
attendance|{Attendance} is required. You can't miss any classes.|Bắt buộc phải có mặt. Bạn không được nghỉ buổi nào.
colonial|This house was built in {colonial} times, when the French were here.|Ngôi nhà này xây từ thời thuộc địa, khi người Pháp còn ở đây.
genre|Which {genre} do you prefer, comedy or horror?|Bạn thích thể loại nào hơn, hài hay kinh dị?|type, kind, sort
lease|We signed a two-year {lease} on this apartment.|Bọn mình đã ký hợp đồng thuê căn hộ này hai năm.|contract, agreement
revolutionary|The internet was a {revolutionary} invention that changed everything.|Internet là phát minh mang tính cách mạng, thay đổi mọi thứ.|great, new, important
scandal|The mayor lost his job after a {scandal} about stolen money.|Thị trưởng mất chức sau vụ bê bối về tiền bị đánh cắp.|story
surveillance|The building is under 24-hour camera {surveillance}.|Tòa nhà được camera giám sát 24 giờ.|security
testimony|The judge listened to the {testimony} of three witnesses.|Thẩm phán nghe lời khai của ba nhân chứng.|evidence, statements
trophy|The captain lifted the golden {trophy} after the final.|Sau trận chung kết, đội trưởng nâng cao chiếc cúp vàng.|cup
ash|After the fire, the house was just a pile of {ash}.|Sau vụ cháy, ngôi nhà chỉ còn là đống tro.|dust
embrace|They {embrace} every time they meet at the airport.|Lần nào gặp nhau ở sân bay họ cũng ôm nhau.|hug, kiss
exhibit|The museum will {exhibit} her paintings for two months.|Bảo tàng sẽ trưng bày tranh của cô ấy trong hai tháng.|show, display
icon|Click on the printer {icon} to print the page.|Bấm vào biểu tượng máy in để in trang này.|symbol, picture
marathon|She ran a {marathon} in under four hours.|~Cô ấy chạy marathon chưa đến bốn tiếng.|race
parade|Soldiers marched through the streets in the national day {parade}.|Binh lính đi qua các con phố trong cuộc diễu hành ngày quốc khánh.
preliminary|These are only {preliminary} results. The final report comes in May.|Đây mới là kết quả sơ bộ. Báo cáo cuối cùng có vào tháng Năm.|early, first
rocky|It's a {rocky} beach, so wear shoes when you walk there.|Bãi biển nhiều đá, nên bạn mang giày khi đi nhé.
strictly|Children under eighteen are {strictly} not allowed in this bar.|Quán bar này nghiêm cấm trẻ dưới mười tám tuổi.|absolutely
yield|These trees {yield} a lot of fruit every summer.|Hè nào những cây này cũng cho rất nhiều quả.|give, produce
barrier|Language can be a {barrier} when you live in a foreign country.|Khi sống ở nước ngoài, ngôn ngữ có thể là rào cản.|problem, difficulty
medication|He takes {medication} for his heart every day.|Ngày nào ông ấy cũng uống thuốc tim.|medicine, pills
stake|She owns a thirty percent {stake} in the company.|Cô ấy nắm ba mươi phần trăm cổ phần công ty.|share
swift|Thank you for your {swift} reply. I didn't expect it today.|Cảm ơn bạn đã trả lời nhanh chóng. Mình không nghĩ là có ngay hôm nay.|quick, fast, rapid
torture|The soldiers {tortured} him, but he told them nothing.|Bọn lính tra tấn anh ấy, nhưng anh ấy không khai gì.|hurt
addiction|His {addiction} to drugs cost him his family.|Chứng nghiện ma túy khiến anh ấy mất cả gia đình.
beam|A {beam} of light came through the hole in the roof.|Một tia sáng chiếu qua lỗ thủng trên mái nhà.|ray, line
corrupt|The {corrupt} police officer took money from thieves.|Viên cảnh sát tham nhũng nhận tiền của bọn trộm.|bad
justify|How can you {justify} spending so much on one shirt?|Sao bạn có thể biện minh cho việc tiêu nhiều tiền thế vào một cái áo?|explain, defend
migration|The {migration} of birds to the south begins in autumn.|Mùa thu là lúc chim bắt đầu di cư về phương nam.|movement
missile|The army fired a {missile} at the enemy ship.|Quân đội bắn một quả tên lửa vào tàu địch.|rocket
motivated|She is highly {motivated}. She studies four hours every night.|Cô ấy rất có động lực. Tối nào cô ấy cũng học bốn tiếng.
pearl|He found a white {pearl} inside the shell.|Anh ấy tìm thấy một viên ngọc trai trắng trong vỏ sò.
peer|Teenagers want to be like their {peers}.|Tuổi teen muốn giống bạn bè đồng lứa.|friends, classmates
provision|The city is responsible for the {provision} of clean water.|Thành phố chịu trách nhiệm cung cấp nước sạch.|supply
tattoo|He has a {tattoo} of a snake on his arm.|Anh ấy có hình xăm con rắn trên cánh tay.|picture
availability|Check the {availability} of rooms before you book your flight.|Bạn xem còn phòng trống không rồi hãy đặt vé máy bay.
consciousness|She hit her head and lost {consciousness} for a minute.|Cô ấy bị đập đầu và mất ý thức một phút.
consultant|They paid a {consultant} to tell them how to save money.|Họ thuê một nhà tư vấn chỉ cách tiết kiệm tiền.|expert, specialist
corresponding|Match each word with the {corresponding} picture.|Ghép mỗi từ với bức tranh tương ứng.|right, correct
courtesy|It is common {courtesy} to say "please" and "thank you".|Nói "làm ơn" và "cảm ơn" là phép lịch sự thông thường.|politeness
demanding|Nursing is a {demanding} job, with long hours and little sleep.|Y tá là nghề vất vả, làm nhiều giờ mà ngủ ít.|hard, tough, difficult
eagle|The {eagle} is a big bird that catches fish and rabbits.|Đại bàng là loài chim lớn chuyên bắt cá và thỏ.
embassy|The French {embassy} in Hanoi can help you travel to Paris.|Đại sứ quán Pháp ở Hà Nội có thể giúp bạn làm thủ tục sang Paris.
flexible|My hours are {flexible}. I can start at eight or ten.|Giờ làm của mình linh hoạt. Bắt đầu lúc tám hay mười giờ đều được.|free
helicopter|The {helicopter} landed on the roof of the hospital.|Chiếc trực thăng đáp xuống nóc bệnh viện.|plane
infected|The cut on his hand became {infected}, red and painful.|Vết cắt trên tay anh ấy bị nhiễm trùng, đỏ và đau.
keen|She is {keen} on tennis and plays every weekend.|Cô ấy rất mê quần vợt, cuối tuần nào cũng chơi.
prospect|He is excited about the {prospect} of working in Japan.|Anh ấy háo hức trước triển vọng sang Nhật làm việc.|idea, possibility, chance
retreat|The army had to {retreat} because the enemy was too strong.|Đội quân phải rút lui vì quân địch quá mạnh.|go back, run
skilled|It takes a {skilled} worker to make this chair by hand.|Phải là thợ lành nghề mới làm tay được cái ghế này.|experienced, trained, good
deer|A beautiful {deer} ran out of the forest and across the road.|Một con hươu xinh đẹp chạy từ rừng ra, băng qua đường.
excessive|{Excessive} drinking is bad for your heart.|Uống rượu quá mức có hại cho tim.|heavy, too much
journalism|She studied {journalism} and now writes for a newspaper.|Cô ấy học ngành báo chí, giờ viết cho một tờ báo.
# B2 6
pursuit|He left home in {pursuit} of a better life.|Anh ấy rời quê để theo đuổi cuộc sống tốt hơn.|search
reminder|Thanks for the {reminder}. I almost forgot the meeting!|Cảm ơn bạn đã nhắc. Suýt nữa mình quên cuộc họp!
resume|The game will {resume} after a short break.|Trận đấu sẽ tiếp tục sau giờ nghỉ ngắn.|continue, start again
tribe|The {tribe} has lived in this forest for hundreds of years.|Bộ lạc này đã sống trong rừng hàng trăm năm.|group
worrying|The test results are {worrying}. She needs to see a specialist.|Kết quả xét nghiệm đáng lo. Cô ấy cần gặp bác sĩ chuyên khoa.|bad
alternate|They {alternate}. She cooks one day, and he cooks the next.|Họ thay phiên nhau. Hôm nay cô ấy nấu, hôm sau anh ấy nấu.|take turns
bankruptcy|The company couldn't pay its debts, so it faced {bankruptcy}.|Công ty không trả được nợ nên đứng trước nguy cơ phá sản.
closure|The {closure} of the factory left 300 people without work.|Nhà máy đóng cửa khiến 300 người mất việc.|closing, loss
convert|They plan to {convert} the old school into a hotel.|Họ định chuyển ngôi trường cũ thành khách sạn.|turn, change
dental|Brush your teeth twice a day for good {dental} health.|Đánh răng ngày hai lần để răng khỏe mạnh.|oral
editorial|The newspaper's {editorial} said the president was wrong.|Bài xã luận của tờ báo cho rằng tổng thống đã sai.|article
entertaining|The show was very {entertaining}. We laughed the whole time.|Chương trình rất vui. Bọn mình cười suốt.|funny, amusing
grip|{Grip} the rope with both hands and don't let go.|Nắm chặt sợi dây bằng hai tay, đừng buông ra.|hold, grab
humble|He's rich and famous, but he's still {humble}.|Anh ấy giàu và nổi tiếng nhưng vẫn khiêm tốn.|modest, simple
hybrid|This {hybrid} car uses both gas and electricity.|Chiếc xe lai này dùng cả xăng lẫn điện.
openly|She talks {openly} about her illness. She doesn't hide anything.|Cô ấy nói cởi mở về bệnh của mình. Cô ấy không giấu gì.|honestly
respected|She is a highly {respected} doctor. Everyone trusts her.|Bà ấy là bác sĩ rất được kính trọng. Ai cũng tin bà.
voter|Each {voter} can choose only one name in the election.|Mỗi cử tri chỉ được chọn một cái tên trong cuộc bầu cử.|person
ally|Britain was an {ally} of France during the war.|Trong chiến tranh, Anh là đồng minh của Pháp.|friend
booth|She called him from a phone {booth} on the corner.|Cô ấy gọi cho anh ấy từ buồng điện thoại ở góc phố.|box
breakdown|We were late because of a {breakdown} on the highway.|Bọn mình trễ vì xe hỏng giữa đường cao tốc.
consensus|After hours of discussion, the group reached a {consensus}.|Sau nhiều giờ thảo luận, cả nhóm đi đến đồng thuận.|agreement
fatal|The driver died. It was a {fatal} accident.|Tài xế đã chết. Đó là một tai nạn chết người.|deadly
genuinely|She was {genuinely} surprised. She didn't know about the party.|Cô ấy ngạc nhiên thật sự. Cô ấy không hề biết về bữa tiệc.|really, truly
import|We don't grow coffee here, so we {import} it from Vietnam.|Ở đây không trồng cà phê nên chúng tôi nhập khẩu từ Việt Nam.|buy, bring
innovative|It's an {innovative} idea. Nobody has thought of it before.|Đó là một ý tưởng đổi mới. Trước giờ chưa ai nghĩ ra.|new, creative, original
mighty|The {mighty} army won every battle.|Đội quân hùng mạnh đó thắng mọi trận.|strong, powerful
pine|The {pine} stays green all winter.|Cây thông xanh tươi suốt mùa đông.|tree
pose|{Pose} for the camera and smile!|Tạo dáng trước máy ảnh và cười lên nào!|stand
rental|Car {rental} here costs forty dollars a day.|Ở đây thuê ô tô mất bốn mươi đô một ngày.|hire
technically|{Technically}, a tomato is a fruit, not a vegetable.|Xét về mặt kỹ thuật, cà chua là quả, không phải rau.|actually, in fact
unlimited|Pay ten dollars and get {unlimited} coffee all day.|Trả mười đô là được uống cà phê không giới hạn cả ngày.
darling|Good night, {darling}. I love you.|Chúc em ngủ ngon, em yêu. Anh yêu em.|honey, dear, love
influential|She is one of the most {influential} people in fashion.|Cô ấy là một trong những người có ảnh hưởng nhất làng thời trang.|important, powerful
invisible|Air is {invisible}. We can't see it.|Không khí vô hình. Ta không nhìn thấy nó.
lawsuit|She won a {lawsuit} against the company that fired her.|Cô ấy thắng vụ kiện công ty đã sa thải mình.|case
olive|Put one green {olive} in the drink.|Bạn cho một quả ô liu xanh vào ly nhé.
passionate|He is {passionate} about music and can talk about it for hours.|Anh ấy đam mê âm nhạc, nói về nó hàng giờ cũng được.|crazy, excited
recommendation|We came to this restaurant on a friend's {recommendation}.|Bọn mình đến nhà hàng này theo lời giới thiệu của bạn.|suggestion, advice
servant|The king had a {servant} who dressed him every morning.|Nhà vua có một người hầu sáng nào cũng mặc đồ cho ngài.
smash|He was so angry that he {smashed} the plate on the floor.|Anh ấy tức đến mức đập vỡ cái đĩa xuống sàn.|broke
surrender|The soldiers put down their guns and {surrendered}.|Những người lính hạ súng đầu hàng.|gave up
suspicious|If you see a {suspicious} bag, call the police.|Nếu thấy túi đồ đáng ngờ, hãy gọi cảnh sát.|strange
tender|Cook the meat slowly until it is {tender}.|Bạn nấu thịt lửa nhỏ cho đến khi mềm.|soft
thoroughly|Wash the vegetables {thoroughly} before you eat them.|Rửa rau thật kỹ trước khi ăn nhé.|well, carefully, properly
beneficial|Regular exercise is {beneficial} for your health.|Tập thể dục đều đặn có lợi cho sức khỏe.|good
bud|The rose {bud} will open in a few days.|Vài ngày nữa nụ hồng sẽ nở.|flower
console|She cried, and her friends tried to {console} her.|Cô ấy khóc, bạn bè cố an ủi cô ấy.|comfort, calm
fabric|This dress is made of a light {fabric}, perfect for summer.|Chiếc váy này may bằng vải nhẹ, rất hợp cho mùa hè.|material, cloth
fabulous|We had a {fabulous} time in Paris. Everything was perfect!|Bọn mình có khoảng thời gian tuyệt vời ở Paris. Mọi thứ đều hoàn hảo!|great, wonderful, fantastic, amazing
gambling|He lost his house through {gambling}. He couldn't stop playing cards.|Anh ấy mất nhà vì cờ bạc. Anh ấy không bỏ được bài bạc.
gently|She touched the baby's face {gently}.|Cô ấy chạm nhẹ nhàng lên mặt em bé.|softly
grief|She couldn't hide her {grief} at her husband's funeral.|Bà ấy không giấu được nỗi đau buồn trong đám tang chồng.|sadness, pain
rebel|He's a {rebel} who never follows the rules.|Anh ta là kẻ nổi loạn, chẳng bao giờ theo luật lệ.
separately|We came together but left {separately}.|Bọn mình đến cùng nhau nhưng về riêng.|alone
subtle|There's a {subtle} difference between these two greens. Can you see it?|Hai màu xanh này khác nhau rất khó nhận ra. Bạn thấy không?|small, slight
toll|Drivers pay a {toll} of two dollars at this bridge.|Tài xế trả hai đô phí khi qua cây cầu này.|fee, charge
trainer|Her {trainer} at the gym shows her how to lift weights.|Huấn luyện viên ở phòng tập chỉ cô ấy cách nâng tạ.|coach, teacher
variation|There is a lot of {variation} in temperature between day and night.|Nhiệt độ ngày và đêm chênh lệch nhiều.|change, difference
widow|Her husband died last year, so she's a {widow} now.|Chồng bà mất năm ngoái, giờ bà là góa phụ.
assumption|You made a wrong {assumption}. He's my brother, not my boyfriend.|Bạn giả định sai rồi. Anh ấy là anh trai mình, không phải bạn trai.|guess, judgment
capability|This phone has the {capability} to take photos in the dark.|Điện thoại này có khả năng chụp ảnh trong bóng tối.|ability, power
charming|He's so {charming} that everyone falls in love with him.|Anh ấy duyên dáng đến mức ai cũng mê.|attractive, nice
drain|{Drain} the water from the pasta before you add the sauce.|Bạn chắt nước khỏi mì rồi hãy cho nước sốt.|remove
flame|Keep your hair away from the {flame} of the gas cooker.|Đừng để tóc gần ngọn lửa của bếp ga.|fire
hint|I can't guess. Give me a {hint}!|Mình không đoán được. Gợi ý cho mình đi!|clue
nationwide|The store has 200 branches {nationwide}.|Cửa hàng có 200 chi nhánh trên toàn quốc.|across the country
nicely|The children played together {nicely} and didn't fight.|Bọn trẻ chơi với nhau ngoan ngoãn, không đánh nhau.|well, happily
nomination|She got a {nomination} for Best Actress, but she didn't win.|Cô ấy được đề cử Nữ diễn viên xuất sắc nhất nhưng không thắng.
obligation|You have a legal {obligation} to pay tax.|Bạn có nghĩa vụ đóng thuế theo luật.|duty
outlook|He has a positive {outlook} on life, even when things go wrong.|Anh ấy có cái nhìn tích cực về cuộc sống, kể cả khi gặp chuyện.|view
petty|They stopped talking over a {petty} argument about a pen.|Họ nghỉ chơi với nhau vì cuộc cãi vã nhỏ nhặt về một cây bút.|small, silly, stupid
rainbow|After the rain, a {rainbow} of many colors appeared in the sky.|Sau cơn mưa, cầu vồng nhiều màu hiện ra trên trời.
assure|I {assure} you that your money is safe with us.|Tôi cam đoan tiền của quý khách an toàn ở chỗ chúng tôi.|promise, guarantee
ballot|Write one name on the {ballot} and put it in the box.|Ghi một cái tên vào lá phiếu rồi bỏ vào thùng.|paper
cemetery|Her grandparents are buried in this {cemetery}.|Ông bà cô ấy được chôn cất ở nghĩa trang này.
cheat|Don't {cheat} in the exam. Close your book.|Đừng gian lận trong kỳ thi. Gấp sách lại.
deficit|The government spends more than it earns, so there's a big {deficit}.|Chính phủ chi nhiều hơn thu nên thâm hụt lớn.|debt
fiber|Vegetables and brown rice are full of {fiber}.|Rau và gạo lứt có nhiều chất xơ.
independently|He works {independently}, without help from anyone.|Anh ấy làm việc độc lập, không cần ai giúp.|alone
interactive|The lessons are {interactive}. You click, speak and get answers.|Bài học có tính tương tác. Bạn bấm, nói và nhận câu trả lời.
intimate|It was a small, {intimate} dinner with close friends only.|Đó là bữa tối nhỏ thân mật, chỉ có bạn thân.|private, cozy
laundry|She does the {laundry} on Sundays, so there are clean clothes.|Chủ nhật cô ấy giặt đồ nên lúc nào cũng có quần áo sạch.|washing
presumably|He isn't answering. {Presumably}, he's still asleep.|Anh ấy không trả lời. Chắc là vẫn còn ngủ.|probably, maybe, perhaps
pulse|The nurse held my arm to check my {pulse}.|Y tá cầm tay mình để bắt mạch.|heartbeat
temporarily|The shop is {temporarily} closed. It will open again in May.|Cửa hàng tạm thời đóng cửa. Tháng Năm sẽ mở lại.
adequate|The room is small but {adequate} for one person.|Phòng nhỏ nhưng đủ cho một người.|enough, sufficient, good
alter|The dress is too long, so I need to {alter} it.|Chiếc váy dài quá nên mình phải sửa lại.|change, cut
buzz|We could hear the {buzz} of bees in the garden.|Bọn mình nghe tiếng ong vo ve trong vườn.|noise, sound
detect|Dogs can {detect} smells that humans can't.|Chó phát hiện được những mùi mà con người không ngửi thấy.|notice, find
dip|{Dip} the bread in the soup before you eat it.|Bạn nhúng bánh mì vào súp rồi ăn.|put
effectiveness|They tested the {effectiveness} of the new medicine on 500 patients.|Họ thử tính hiệu quả của thuốc mới trên 500 bệnh nhân.
exceptional|She has an {exceptional} voice, one in a million.|Cô ấy có giọng hát xuất sắc, cả triệu người mới có một.|amazing, outstanding, excellent
frankly|{Frankly}, I don't like your new haircut. Sorry!|Thẳng thắn mà nói, mình không thích kiểu tóc mới của bạn. Xin lỗi nhé!|honestly
ignorant|He's {ignorant} about history. He can't name one king.|Anh ấy thiếu hiểu biết về lịch sử. Một vị vua cũng không kể được tên.
medieval|This castle is {medieval}. It was built in 1250.|Lâu đài này từ thời trung cổ. Nó được xây năm 1250.|old, ancient
mobility|After the operation, she lost some {mobility} in her leg.|Sau ca mổ, chân cô ấy cử động kém đi phần nào.|movement
sophisticated|The bank uses a {sophisticated} system that is hard to break into.|Ngân hàng dùng hệ thống tinh vi, khó đột nhập.|complex, advanced, complicated
stack|There's a {stack} of old newspapers beside the door.|Có một chồng báo cũ cạnh cửa.|pile
thesis|She spent a year writing her {thesis} to finish her degree.|Cô ấy mất một năm viết luận văn để lấy bằng.|paper, essay
# B2 7
withdraw|I need to {withdraw} some cash from the bank.|Mình cần rút ít tiền mặt ở ngân hàng.|take out, get
withdrawal|You can make a cash {withdrawal} at this machine.|Bạn có thể rút tiền mặt ở máy này.
audit|The annual {audit} found mistakes in the company's accounts.|Cuộc kiểm toán hằng năm phát hiện sai sót trong sổ sách công ty.|check
bolt|Slide the {bolt} across to lock the door at night.|Tối bạn kéo chốt để khóa cửa lại nhé.|lock
cope|It's hard to {cope} with two jobs and a baby.|Thật khó xoay xở với hai công việc và một em bé.|deal, manage
creepy|This old house is {creepy} at night. I hear strange noises.|Ban đêm ngôi nhà cũ này rùng rợn lắm. Mình nghe tiếng động lạ.|scary
donate|Many people {donate} blood to help hospital patients.|Nhiều người hiến máu để giúp bệnh nhân.|give
enhance|A little salt can {enhance} the taste of the soup.|Một chút muối có thể làm món súp đậm đà hơn.|improve
ignorance|{Ignorance} of the law is no excuse. You still have to pay.|Không biết luật không phải là cái cớ. Bạn vẫn phải nộp phạt.
immigrant|She came here as an {immigrant} from Vietnam in 1990.|Cô ấy đến đây với tư cách người nhập cư từ Việt Nam năm 1990.
likewise|He stood up, and his friends did {likewise}.|Anh ấy đứng dậy, và bạn bè cũng làm tương tự.|the same
mathematical|Adding numbers is the simplest {mathematical} skill.|Cộng số là kỹ năng toán học đơn giản nhất.|math
nut|Break the {nut} open and eat the inside.|Bạn đập quả hạch ra rồi ăn phần bên trong.
recreation|The park is used for {recreation}: walking, games and picnics.|Công viên dùng để giải trí: đi dạo, chơi trò chơi, dã ngoại.|fun
sketch|He likes to {sketch} people in the park with a pencil.|Anh ấy thích phác họa người trong công viên bằng bút chì.|draw
spite|He broke her phone out of {spite}. He wanted to hurt her.|Anh ta đập điện thoại của cô ấy vì ác ý. Anh ta muốn làm cô ấy tổn thương.|anger
analyst|The company's {analyst} studies the numbers and writes reports.|Nhà phân tích của công ty nghiên cứu số liệu rồi viết báo cáo.|expert
arctic|{Arctic} winters are long, dark and very cold.|Mùa đông ở Bắc Cực dài, tối và rất lạnh.
cease|The two sides agreed to {cease} fighting at midnight.|Hai bên đồng ý ngừng giao tranh lúc nửa đêm.|stop
elect|The people will {elect} a new president in November.|Tháng Mười Một người dân sẽ bầu tổng thống mới.|choose
lobby|Let's meet in the hotel {lobby}, near the front door.|Mình gặp nhau ở sảnh khách sạn, gần cửa chính nhé.|hall, reception
martial art|Karate is a Japanese {martial art}.|Karate là một môn võ thuật Nhật Bản.|sport
modest|She won ten prizes but never talks about it. She's so {modest}.|Cô ấy đoạt mười giải mà không bao giờ kể. Khiêm tốn ghê.|humble, shy
navigation|Sailors once used the stars for {navigation} at sea.|Ngày xưa thủy thủ dựa vào sao để định hướng trên biển.
profitable|The shop is {profitable} now. It makes 5,000 dollars a month.|Giờ cửa hàng đã có lãi. Mỗi tháng lời 5.000 đô.|successful
reasonably|He speaks French {reasonably} well, but he makes some mistakes.|Anh ấy nói tiếng Pháp khá tốt, nhưng còn vài lỗi.|quite, fairly, pretty
supplement|She takes an iron {supplement} because she doesn't eat meat.|Cô ấy uống viên bổ sung sắt vì không ăn thịt.|pill
trunk|The {trunk} of this old tree is two meters wide.|Thân cái cây cổ thụ này rộng hai mét.
varied|The menu is {varied}. There's something for everyone.|Thực đơn đa dạng. Ai cũng có món hợp.|diverse, good
accordingly|It may be cold, so dress {accordingly}.|Trời có thể lạnh, nên bạn mặc cho phù hợp nhé.
anchor|The ship dropped its {anchor} near the island.|Con tàu thả neo gần hòn đảo.
arch|You walk through a stone {arch} to enter the old city.|Bạn đi qua một cổng vòm bằng đá để vào phố cổ.|gate, door
axis|The Earth turns on its {axis} once a day.|Trái Đất quay quanh trục của nó mỗi ngày một vòng.
badge|The police officer showed me his {badge}.|Viên cảnh sát cho mình xem phù hiệu.|card, ID
bizarre|It was a {bizarre} dream about dancing fish.|Đó là giấc mơ kỳ quái về mấy con cá nhảy múa.|strange, weird, odd, crazy
complexity|The {complexity} of the problem surprised us. It had fifty parts.|Độ phức tạp của vấn đề làm bọn mình bất ngờ. Nó có tới năm mươi phần.|difficulty, size
deliberately|It wasn't an accident. He broke the window {deliberately}.|Không phải tai nạn đâu. Anh ta cố ý làm vỡ cửa sổ.|on purpose
dignity|Even poor people deserve to be treated with {dignity}.|Người nghèo cũng xứng đáng được tôn trọng phẩm giá.|respect
dimension|What are the {dimensions} of the room? Is it big enough?|Kích thước căn phòng là bao nhiêu? Có đủ rộng không?|measurements
equation|In math class, we solved a difficult {equation}.|Trong giờ toán, bọn mình giải một phương trình khó.|problem
extract|We read a short {extract} from the novel in class.|Trên lớp bọn mình đọc một đoạn trích ngắn từ cuốn tiểu thuyết.|passage, part
flexibility|Working from home gives her more {flexibility} with her hours.|Làm ở nhà giúp cô ấy linh hoạt giờ giấc hơn.|freedom
goat|They make cheese from the milk of this {goat}.|Họ làm phô mai từ sữa của con dê này.
ideology|The two parties have different political {ideologies}.|Hai đảng có hệ tư tưởng chính trị khác nhau.|beliefs, ideas
mansion|The film star lives in a {mansion} with thirty rooms.|Ngôi sao điện ảnh sống trong một dinh thự ba mươi phòng.|house, palace
resignation|The president's {resignation} surprised the whole country.|Việc tổng thống từ chức làm cả nước bất ngờ.
rider|The horse threw its {rider} to the ground.|Con ngựa hất người cưỡi xuống đất.
ritual|Drinking tea together is a morning {ritual} in their family.|Cùng nhau uống trà là nghi thức buổi sáng của gia đình họ.|habit, tradition
slam|Please don't {slam} the door. Close it quietly.|Đừng đóng sầm cửa. Khép nhẹ thôi.|bang
utterly|The movie was {utterly} boring. I fell asleep.|Bộ phim chán hết chỗ nói. Mình ngủ gật luôn.|completely, totally, absolutely, so
width|The {width} of the road is only three meters.|Chiều rộng con đường chỉ có ba mét.|size
aluminum|Drink cans are made of {aluminum} because it's light.|Lon nước làm bằng nhôm vì nó nhẹ.|metal
evaluate|Teachers {evaluate} each student's work at the end of term.|Cuối kỳ, giáo viên đánh giá bài làm của từng học sinh.|assess, check, mark
junk food|Burgers are {junk food}. Don't eat them every day.|Burger là đồ ăn vặt không lành mạnh. Đừng ăn mỗi ngày.|fast food
massage|My back hurts. Could you give me a {massage}?|~Lưng mình đau quá. Bạn mát-xa giúp mình được không?
pad|She wears a {pad} on each knee when she plays volleyball.|Cô ấy đeo một miếng đệm ở mỗi đầu gối khi chơi bóng chuyền.
privately|Can I speak to you {privately}, without the others?|Mình nói chuyện riêng với bạn được không, không có người khác?|alone, in private
sail|They {sail} their boat to the island every summer.|Hè nào họ cũng giong buồm ra đảo.|take, drive
seller|The {seller} wants 200 dollars for the bike.|Người bán đòi 200 đô cho chiếc xe đạp.|owner
tan|She got a nice {tan} after a week at the beach.|Sau một tuần ở biển, cô ấy có làn da rám nắng đẹp.
transparent|Glass is {transparent}, so you can see through it.|Kính trong suốt nên nhìn xuyên qua được.|clear
vitamin|Fruit is full of {vitamins}, so eat some every day.|~Trái cây có nhiều vitamin, nên ngày nào bạn cũng ăn một ít nhé.
wheat|Bread is made from {wheat}.|Bánh mì làm từ lúa mì.|flour, grain
whip|{Whip} the cream until it is thick.|Bạn đánh kem cho đến khi đặc lại.|beat, mix
wipe|Please {wipe} the table with a wet cloth.|Bạn lau bàn bằng khăn ướt giúp mình.|clean, wash
acute|She was taken to the hospital with {acute} stomach pain.|Cô ấy được đưa vào viện vì đau bụng cấp.|severe, bad, terrible
considerably|It's {considerably} colder today. Yesterday I didn't need a coat.|Hôm nay lạnh hơn đáng kể, hôm qua mình còn chẳng cần áo khoác.|much, a lot, significantly
cottage|They have a small stone {cottage} in the countryside.|Họ có một ngôi nhà đá nhỏ ở nông thôn.|house
dash|Use a {dash} between the two numbers, like 10–20.|Bạn dùng dấu gạch ngang giữa hai số, như 10–20.|line
disposal|The city has rules for the {disposal} of old batteries.|Thành phố có quy định về việc xử lý pin cũ.
donation|She made a {donation} of 100 dollars to the hospital.|Cô ấy quyên góp 100 đô cho bệnh viện.|gift, payment
outlet|Is there an {outlet} near the bed? My phone needs power.|Gần giường có ổ cắm điện không? Điện thoại mình cần sạc.|socket
publicity|The film got a lot of free {publicity} on TV.|Bộ phim được quảng bá miễn phí nhiều trên tivi.|advertising, attention
upside down|The picture is {upside down}. The man's feet are at the top!|Bức tranh bị lộn ngược. Chân người đàn ông ở trên cùng kìa!|the wrong way
barn|The farmer keeps his cows in the {barn} at night.|Ban đêm bác nông dân nhốt bò trong nhà kho.
cathedral|The {cathedral} is the biggest church in the city.|Nhà thờ lớn này là nhà thờ to nhất thành phố.
clause|There is a {clause} in the agreement about working at night.|Trong thỏa thuận có một điều khoản về làm đêm.|rule, section
welfare|The government spends a lot on {welfare} for poor families.|Chính phủ chi nhiều tiền phúc lợi cho các gia đình nghèo.|benefits, support, help
global warming|{Global warming} makes the sea level rise every year.|Trái đất nóng lên làm mực nước biển dâng mỗi năm.|climate change
# C1 1
trying|It was a {trying} year for the family, with illness and no money.|Đó là một năm khó khăn với gia đình họ, vừa bệnh tật vừa hết tiền.|difficult, hard, tough
cost-effective|Repairing the old machine is more {cost-effective} than buying a new one.|Sửa máy cũ tiết kiệm mà hiệu quả hơn mua máy mới.|economical
coverage|The election received wide media {coverage} on every TV channel.|Cuộc bầu cử được truyền thông đưa tin rộng rãi trên mọi kênh truyền hình.
premier|The hospital is the country's {premier} center for cancer research.|Bệnh viện này là trung tâm nghiên cứu ung thư hàng đầu cả nước.|leading, top
debut|She made her film {debut} at the age of nine.|Cô ấy lần đầu ra mắt màn ảnh năm chín tuổi.
clinical|The new drug must pass {clinical} trials before doctors can use it.|Thuốc mới phải qua thử nghiệm lâm sàng thì bác sĩ mới được dùng.|medical
grounds|She was allowed to leave work early on medical {grounds}.|Cô ấy được về sớm vì lý do sức khỏe.
hence|The factory closed, {hence} the high number of people without work.|Nhà máy đóng cửa, do đó có rất nhiều người thất nghiệp.
whilst|Please do not use your phone {whilst} driving.|Vui lòng không dùng điện thoại trong khi lái xe.|while, when
legacy|He left behind a {legacy} of great music that people still love.|Ông để lại một di sản âm nhạc tuyệt vời mà người ta vẫn yêu thích.
diversity|The city is famous for its cultural {diversity}, with people from ninety countries.|Thành phố nổi tiếng vì sự đa dạng văn hóa, có người từ chín mươi nước.|variety, mix
carrier|The national {carrier} flies to forty cities in Asia.|Hãng hàng không quốc gia bay đến bốn mươi thành phố ở châu Á.|airline
sacrifice|His parents made many {sacrifices} so that he could study abroad.|Bố mẹ đã hy sinh rất nhiều để anh ấy được du học.
collaboration|The two artists wrote this song in close {collaboration}.|Hai nghệ sĩ cộng tác chặt chẽ để viết bài hát này.|cooperation, partnership
con|He tried to {con} an old woman out of her savings.|Hắn tìm cách lừa lấy tiền tiết kiệm của một bà cụ.|trick, cheat
mechanism|The lock has a simple {mechanism} that anyone can repair.|Ổ khóa có cơ chế đơn giản, ai cũng sửa được.|system
quest|Scientists continue their {quest} for a cure for cancer.|Các nhà khoa học tiếp tục cuộc tìm kiếm cách chữa ung thư.|search, hunt
isolated|After the storm cut the roads, the village was completely {isolated}.|Sau khi bão làm đứt đường, ngôi làng bị cô lập hoàn toàn.|cut off
suspension|He received a one-week {suspension} from school for fighting.|Cậu ta bị đình chỉ học một tuần vì đánh nhau.|ban
charter|A group of fans {chartered} a plane to watch the final abroad.|Một nhóm cổ động viên thuê trọn máy bay ra nước ngoài xem chung kết.|hired, rented
dominant|The company has a {dominant} position, with eighty percent of the market.|Công ty chiếm vị trí áp đảo với tám mươi phần trăm thị trường.|leading, strong
amateur|He plays golf only as an {amateur}, not for money.|Anh ấy chỉ chơi golf nghiệp dư, không phải để kiếm tiền.
criteria|Price and quality are the main {criteria} when we choose a supplier.|Giá cả và chất lượng là các tiêu chí chính khi chúng tôi chọn nhà cung cấp.|standards, factors
transit|The city needs better public {transit}, such as trains and buses.|Thành phố cần giao thông công cộng tốt hơn, như tàu và xe buýt.|transport, transportation
bulk|It's cheaper to buy rice in {bulk} than in small bags.|Mua gạo số lượng lớn rẻ hơn mua từng túi nhỏ.
scenario|In the worst-case {scenario}, we lose the money but keep the house.|Trong tình huống xấu nhất, mình mất tiền nhưng vẫn giữ được nhà.|situation
sustainable|Solar power is a more {sustainable} source of energy than coal.|Điện mặt trời là nguồn năng lượng bền vững hơn than đá.
advisory|The committee has only an {advisory} role. It cannot make decisions.|Ủy ban chỉ có vai trò tư vấn, không được ra quyết định.|consulting
chill|I just want to {chill} at home and watch a movie tonight.|Tối nay mình chỉ muốn ở nhà thư giãn xem phim.|relax, rest
structural|The earthquake caused serious {structural} damage to the bridge.|Trận động đất làm hư hại nặng kết cấu cây cầu.
compliance|All restaurants are checked for {compliance} with food safety rules.|Mọi nhà hàng đều được kiểm tra việc tuân thủ quy định an toàn thực phẩm.
magnetic|These letters are {magnetic}, so they stay on the refrigerator door.|Mấy chữ cái này có từ tính nên bám được vào cửa tủ lạnh.
marvel|Visitors {marvel} at the size of the ancient temple.|Du khách kinh ngạc trước độ lớn của ngôi đền cổ.|wonder
vertical|The path ends at a {vertical} wall of rock, fifty meters high.|Con đường mòn kết thúc ở một vách đá thẳng đứng cao năm mươi mét.
conviction|She spoke with real {conviction}, and everyone believed her.|Cô ấy nói với niềm tin chắc chắn, và ai cũng tin cô ấy.|confidence, belief
duration|Please turn off your phones for the {duration} of the flight.|Vui lòng tắt điện thoại trong suốt thời gian bay.|length
self-conscious|He is {self-conscious} about his teeth, so he rarely smiles.|Anh ấy ngượng vì hàm răng của mình nên hiếm khi cười.|embarrassed, shy
trauma|Many soldiers still suffer from the {trauma} of war.|Nhiều người lính vẫn mang chấn thương tâm lý của chiến tranh.|shock
linear|The story isn't {linear}. It jumps between the past and the present.|Câu chuyện không theo đường thẳng mà nhảy qua lại giữa quá khứ và hiện tại.
restoration|The {restoration} of the old palace took six years.|Việc khôi phục cung điện cổ mất sáu năm.|repair
facial|You could tell from his {facial} expression that he was angry.|Nhìn nét mặt anh ấy là biết đang giận.
jurisdiction|This crime happened abroad, so it is outside the court's {jurisdiction}.|Tội này xảy ra ở nước ngoài nên nằm ngoài quyền tài phán của tòa.|authority, power
contractor|We hired a building {contractor} to put in a new kitchen.|Bọn mình thuê một nhà thầu xây dựng làm căn bếp mới.
ethical|Is it {ethical} to test medicine on animals?|Thử thuốc trên động vật có hợp đạo đức không?|right, moral
hostile|The new neighbors were {hostile} and shouted at us from their window.|Hàng xóm mới có thái độ thù địch, đứng từ cửa sổ quát bọn mình.|unfriendly, aggressive
notable|With a few {notable} exceptions, everyone in the office supported the plan.|Trừ vài ngoại lệ đáng chú ý, cả văn phòng đều ủng hộ kế hoạch.|important
testament|The bridge still stands after 500 years, a {testament} to its quality.|Cây cầu vẫn đứng vững sau 500 năm, một minh chứng cho chất lượng của nó.
demo|The band sent a {demo} of their new song to the studio.|Ban nhạc gửi bản mẫu bài hát mới cho phòng thu.|sample
elaborate|She wore an {elaborate} dress covered with thousands of tiny pearls.|Cô ấy mặc chiếc váy công phu đính hàng nghìn viên ngọc trai nhỏ xíu.|detailed, fancy
hack|Someone managed to {hack} into the bank's computer system.|Có kẻ đã xâm nhập được vào hệ thống máy tính của ngân hàng.|break, get
comply|Drivers who fail to {comply} with the speed limit must pay a fine.|Tài xế không tuân thủ giới hạn tốc độ sẽ phải nộp phạt.
peninsula|Italy is a {peninsula}, with sea on three sides.|Ý là một bán đảo, ba mặt giáp biển.
sentiment|Public {sentiment} turned against the war after so many deaths.|Sau khi quá nhiều người chết, dư luận quay sang phản đối chiến tranh.|opinion, feeling
thereby|He stopped smoking, {thereby} reducing his risk of cancer.|Ông ấy bỏ thuốc lá, nhờ đó giảm nguy cơ ung thư.|thus
verdict|The jury reached a {verdict} of guilty after two days.|Sau hai ngày, bồi thẩm đoàn đưa ra phán quyết có tội.|decision
aesthetic|The new building has little {aesthetic} value. It's just a gray box.|Tòa nhà mới ít giá trị thẩm mỹ. Nó chỉ là một cái hộp xám.|artistic
consultation|The first {consultation} with the lawyer is free and lasts thirty minutes.|Buổi tư vấn đầu tiên với luật sư miễn phí và kéo dài ba mươi phút.|meeting, appointment
ego|His {ego} is so big that he can't accept any criticism.|Cái tôi của anh ta lớn đến mức không chịu được lời chê nào.|pride
fusion|The restaurant serves a {fusion} of French and Vietnamese cooking.|Nhà hàng phục vụ món ăn kết hợp giữa ẩm thực Pháp và Việt.|mix, mixture, combination
inclusion|The {inclusion} of two young players in the team surprised the fans.|Việc hai cầu thủ trẻ được đưa vào đội làm người hâm mộ bất ngờ.|addition
premises|Smoking is not allowed anywhere on the school {premises}.|Không được hút thuốc ở bất cứ đâu trong khuôn viên trường.|property, grounds
harassment|She left the company after months of {harassment} by her boss.|Cô ấy nghỉ việc sau nhiều tháng bị sếp quấy rối.|abuse
precision|The watch parts are cut with great {precision} by a computer.|Các linh kiện đồng hồ được máy tính cắt với độ chính xác cao.|accuracy
voluntary|She does {voluntary} work at the hospital and receives no pay.|Cô ấy làm việc tự nguyện ở bệnh viện, không nhận lương.|unpaid, volunteer
crude|They made a {crude} shelter out of branches and leaves.|Họ dựng một chỗ trú thô sơ bằng cành và lá cây.|simple, basic, rough
fossil|The children found the {fossil} of a fish inside a rock.|Bọn trẻ tìm thấy hóa thạch một con cá trong tảng đá.
speculation|There is a lot of {speculation} in the media about why she resigned.|Báo chí có nhiều suy đoán về lý do bà ấy từ chức.
wicked|In the story, a {wicked} queen tries to kill the princess.|Trong truyện, một bà hoàng hậu xấu xa tìm cách giết công chúa.|evil, cruel
acoustic|The hall has excellent {acoustic} quality, so singers love it.|Hội trường có chất lượng âm thanh tuyệt vời nên ca sĩ rất thích.|sound
gig|The band played its first {gig} in a small bar downtown.|Ban nhạc có buổi diễn đầu tiên ở một quán rượu nhỏ dưới phố.|concert, show
prophet|Muslims believe that Muhammad was the last {prophet} sent by God.|Người Hồi giáo tin Muhammad là nhà tiên tri cuối cùng được Thượng đế cử xuống.
sequel|The {sequel} continues the story, but the first film was better.|Phần tiếp theo nối tiếp câu chuyện, nhưng phim đầu hay hơn.|second film
inclusive|We want an {inclusive} school where every child feels welcome.|Chúng tôi muốn một ngôi trường đón nhận mọi người, nơi em nào cũng thấy được chào đón.|open, welcoming
portable|This {portable} speaker is small enough to fit in your bag.|Chiếc loa xách tay này nhỏ gọn, bỏ vừa túi bạn.
revealing|Her answer was very {revealing}. Now we know what she really thinks.|Câu trả lời của cô ấy hé lộ nhiều điều. Giờ mình biết cô ấy thật sự nghĩ gì.
succession|The team won five games in {succession}.|Đội thắng năm trận liên tiếp.|a row
circulation|Regular exercise improves the {circulation} of blood in your body.|Tập thể dục đều đặn giúp máu lưu thông tốt hơn.|flow, movement
fraction|Only a small {fraction} of the money, about two percent, reaches the poor.|Chỉ một phần nhỏ số tiền, khoảng hai phần trăm, đến tay người nghèo.|part, portion, amount, percentage, proportion
integral|Music is an {integral} part of every wedding here.|Âm nhạc là phần không thể thiếu trong mọi đám cưới ở đây.|essential, important
substantially|The new road has {substantially} reduced travel time, from three hours to one.|Con đường mới giảm đáng kể thời gian đi lại, từ ba tiếng còn một tiếng.|significantly, greatly, considerably
amid|The minister resigned {amid} growing criticism of his policies.|Bộ trưởng từ chức giữa lúc các chính sách của ông bị chỉ trích ngày càng nhiều.|during
salvation|Christians believe that {salvation} comes through faith in God.|Người theo đạo Cơ Đốc tin rằng sự cứu rỗi đến nhờ đức tin vào Chúa.
synthetic|This jacket is made from {synthetic} materials, not real leather.|Áo khoác này làm từ chất liệu nhân tạo, không phải da thật.|artificial, man-made
profound|Her father's death had a {profound} effect on her life.|Cái chết của bố ảnh hưởng sâu sắc đến cuộc đời cô ấy.|deep, great, huge
robust|The economy is {robust} enough to survive another crisis.|Nền kinh tế đủ vững chắc để vượt qua thêm một cuộc khủng hoảng.|strong
swap|Can we {swap} seats? I'd like to sit by the window.|Mình đổi chỗ được không? Mình muốn ngồi cạnh cửa sổ.|change, switch, exchange
terrain|The army trucks can drive over rough mountain {terrain}.|Xe tải quân đội chạy được trên địa hình núi gồ ghề.|land, ground
acre|The family farm has one {acre} of apple trees, about 4,000 square meters.|Trang trại gia đình có một mẫu Anh trồng táo, khoảng 4.000 mét vuông.
descent|The plane began its {descent} toward Hanoi, and the city lights appeared.|Máy bay bắt đầu hạ độ cao xuống Hà Nội, ánh đèn thành phố hiện ra.
demographic|The country faces {demographic} change as its population gets older.|Đất nước đối mặt với thay đổi về nhân khẩu khi dân số già đi.|population
exterior|The {exterior} of the house needs painting, but inside it's beautiful.|Bên ngoài ngôi nhà cần sơn lại, còn bên trong thì đẹp.|outside
likelihood|Wearing a seat belt reduces the {likelihood} of serious injury.|Thắt dây an toàn làm giảm khả năng bị thương nặng.|chance, risk, possibility
pioneer|The company helped to {pioneer} the use of electric buses.|Công ty đã góp phần tiên phong đưa xe buýt điện vào sử dụng.|introduce
suburban|They moved from the city center to a quiet {suburban} street.|Họ chuyển từ trung tâm ra một con phố ngoại ô yên tĩnh.
elevation|The village lies at an {elevation} of 1,500 meters above sea level.|Ngôi làng nằm ở độ cao 1.500 mét so với mực nước biển.|height
withdrawn|After his mother died, the boy became {withdrawn} and stopped talking to friends.|Sau khi mẹ mất, cậu bé trở nên khép kín, không nói chuyện với bạn bè nữa.|quiet
clutch|I saw the child {clutch} her mother's hand in fear.|Mình thấy đứa bé sợ hãi nắm chặt tay mẹ.|hold, grip, grab
credibility|The mayor lost all {credibility} after he was caught lying.|Thị trưởng mất hết uy tín sau khi bị phát hiện nói dối.|trust
immense|The project was an {immense} success and made billions of dollars.|Dự án thành công to lớn, thu về hàng tỷ đô.|huge, enormous, great
juvenile|The thief was a {juvenile} of fifteen, so his name was not published.|Tên trộm là trẻ vị thành niên mười lăm tuổi nên không bị nêu tên.|minor, teenager, child
# C1 2
gem|The ring has a large red {gem} in the middle.|Chiếc nhẫn có viên đá quý lớn màu đỏ ở giữa.|stone, jewel
prospective|The agent showed the apartment to three {prospective} customers this morning.|Sáng nay người môi giới dẫn ba khách hàng tiềm năng đi xem căn hộ.|potential, possible
psychiatric|He spent two months in a {psychiatric} hospital with serious depression.|Anh ấy nằm viện tâm thần hai tháng vì trầm cảm nặng.|mental
fatigue|Long working hours cause {fatigue}, and tired drivers have accidents.|Làm việc nhiều giờ gây mệt mỏi, và tài xế mệt thì dễ gây tai nạn.|tiredness, exhaustion
irony|The {irony} is that the fire station burned down.|Trớ trêu là chính trạm cứu hỏa lại bị cháy rụi.
manipulation|He controls people through lies and emotional {manipulation}.|Anh ta điều khiển người khác bằng lời dối trá và thao túng tình cảm.
niche|The company found a {niche} in the market: shoes for very tall women.|Công ty tìm ra một thị trường ngách: giày cho phụ nữ rất cao.|gap
obscure|He collects records by {obscure} bands that nobody has heard of.|Anh ấy sưu tầm đĩa của những ban nhạc ít người biết đến.|unknown
exploitation|The report describes the {exploitation} of children who work in factories.|Báo cáo mô tả việc bóc lột trẻ em làm trong nhà máy.
goose|A white {goose} chased the children around the farm.|Một con ngỗng trắng đuổi bọn trẻ chạy quanh trang trại.
violet|The evening sky turned {violet}, somewhere between blue and purple.|Bầu trời chiều chuyển sang tím xanh, pha giữa xanh dương và tím.
discourse|Social media has changed the way we take part in political {discourse}.|Mạng xã hội đã thay đổi cách ta tham gia tranh luận chính trị.|debate, discussion
inherent|There are {inherent} risks in any sport, even walking.|Môn thể thao nào cũng có rủi ro vốn có, kể cả đi bộ.
organizational|A good manager needs strong {organizational} skills to plan every project.|Người quản lý giỏi cần kỹ năng tổ chức tốt để lên kế hoạch mọi dự án.
refreshing|A cold drink is so {refreshing} on a hot day.|Ngày nóng mà uống đồ lạnh thì thật sảng khoái.
vicious|A {vicious} dog attacked the farmer and bit his leg.|Một con chó hung dữ tấn công bác nông dân và cắn vào chân.|fierce, aggressive
citation|Every essay must include a {citation} for each source you use.|Bài luận nào cũng phải có trích dẫn cho từng nguồn bạn dùng.|reference
geological|A {geological} survey found oil under the desert.|Cuộc khảo sát địa chất tìm thấy dầu dưới sa mạc.
predecessor|The new manager is much friendlier than her {predecessor}, who retired last year.|Quản lý mới thân thiện hơn hẳn người tiền nhiệm đã nghỉ hưu năm ngoái.
premise|The whole argument is based on a false {premise}.|Cả lập luận dựa trên một tiền đề sai.|assumption, idea
carpenter|A {carpenter} made this table and chairs by hand.|Bộ bàn ghế này do một thợ mộc làm bằng tay.|craftsman
injustice|She spent her life fighting against social {injustice}.|Bà dành cả đời chống lại bất công xã hội.|inequality
privileged|He comes from a {privileged} background, with private schools and servants.|Anh ấy xuất thân từ gia đình có đặc quyền, học trường tư, có người hầu.|rich, wealthy
retention|Higher pay improves staff {retention}, so fewer workers leave.|Lương cao hơn giúp giữ chân nhân viên, ít người nghỉ hơn.
inheritance|She bought the house with the {inheritance} from her grandmother.|Cô ấy mua nhà bằng tiền thừa kế của bà.
faction|One {faction} within the party did not support the new leader.|Một phe trong đảng không ủng hộ nhà lãnh đạo mới.|group
strap|The {strap} of my bag broke, so I had to carry it.|Dây đeo túi của mình đứt nên mình phải ôm nó.|handle
traumatic|Losing her home in the war was a {traumatic} experience for the child.|Mất nhà trong chiến tranh là trải nghiệm gây chấn thương tâm lý cho đứa trẻ.|terrible, painful
alignment|The wheels of the car are out of {alignment}, so it pulls left.|Bánh xe bị lệch, chưa căn chỉnh nên xe cứ kéo sang trái.
bliss|Lying on a quiet beach with a good book is pure {bliss}.|Nằm trên bãi biển vắng với một cuốn sách hay đúng là hạnh phúc tột cùng.|heaven, joy, happiness
buffer|Savings can {buffer} the effects of a sudden loss of income.|Tiền tiết kiệm có thể làm giảm tác động khi đột ngột mất thu nhập.|reduce, soften, lessen
collaborative|The book was a {collaborative} effort by six writers.|Cuốn sách là nỗ lực cộng tác của sáu tác giả.|joint, group, team
compromised|Call your bank now. The security of your account has been {compromised}.|Hãy gọi ngân hàng ngay. Tài khoản của bạn không còn an toàn nữa.|breached
render|The injury could {render} him unable to walk.|Chấn thương có thể khiến anh ấy không đi lại được.|make, leave
contested|The islands are a {contested} territory, claimed by three countries.|Quần đảo là vùng lãnh thổ bị tranh chấp, ba nước đều nhận chủ quyền.|disputed
continuity|Children need {continuity} of care, not a new teacher every month.|Trẻ cần được chăm sóc liên tục, không phải mỗi tháng một cô giáo mới.|consistency
credible|The police have {credible} evidence from two reliable witnesses.|Cảnh sát có bằng chứng đáng tin từ hai nhân chứng uy tín.|reliable
maternal|The baby's cries brought out her {maternal} feelings.|Tiếng khóc của em bé đánh thức tình mẫu tử trong cô ấy.|motherly
offspring|The female bear protects her {offspring} for two years.|Gấu cái bảo vệ con của mình suốt hai năm.|young, babies, children
prop|He used a brick to {prop} the door open.|Anh ấy dùng viên gạch chống cho cửa mở.|keep, hold
simplicity|I love the {simplicity} of this design, with only two colors.|Mình thích sự đơn giản của thiết kế này, chỉ có hai màu.
vegetation|Little {vegetation} grows in the desert because it hardly ever rains.|Thảm thực vật ở sa mạc rất thưa thớt vì hầu như không bao giờ mưa.|plant life
bypass|Take this road to {bypass} the city center and avoid the traffic.|Bạn đi đường này để vòng qua trung tâm, tránh kẹt xe.|avoid, go around
norms|In a new country, you have to learn different social {norms}.|Đến một đất nước mới, bạn phải học những chuẩn mực xã hội khác.|rules, customs
phenomenal|The singer had {phenomenal} success, with fifty million records sold.|Ca sĩ đó thành công phi thường, bán được năm mươi triệu đĩa.|incredible, amazing, extraordinary
endorsement|The candidate won the {endorsement} of three major newspapers.|Ứng viên giành được sự ủng hộ của ba tờ báo lớn.|support, backing
forensic|{Forensic} experts found his DNA on the murder weapon.|Chuyên gia pháp y tìm thấy ADN của hắn trên hung khí.
naive|It was {naive} of him to believe that stranger's story.|Anh ấy thật ngây thơ khi tin chuyện của người lạ đó.|foolish
remotely|She works {remotely} from her home in the mountains.|Cô ấy làm việc từ xa tại nhà mình trên núi.
specification|The engineers built the machine exactly to the customer's {specifications}.|Kỹ sư chế tạo máy đúng theo thông số kỹ thuật của khách.|requirements
scrutiny|The company's accounts are under close {scrutiny} by the tax office.|Sổ sách của công ty đang bị cơ quan thuế xem xét kỹ.|examination
stray|She feeds the {stray} cats that live behind the restaurant.|Cô ấy hay mang đồ ăn cho mấy con mèo hoang sống sau nhà hàng.|homeless
classy|It's a {classy} hotel, with fresh flowers and soft music everywhere.|Đó là khách sạn sang, chỗ nào cũng có hoa tươi và nhạc nhẹ.|elegant, stylish
insecure|She looks confident, but deep down she feels {insecure} about her work.|Trông cô ấy tự tin, nhưng trong lòng lại thiếu tự tin về công việc.|unsure, nervous
occupational|Back pain is a common {occupational} illness among nurses and drivers.|Đau lưng là bệnh nghề nghiệp thường gặp ở y tá và tài xế.|work-related
persecution|They left their country to escape religious {persecution}.|Họ rời quê hương để thoát khỏi sự ngược đãi vì tôn giáo.
specimen|The scientist collected a {specimen} of the plant to study in her laboratory.|Nhà khoa học lấy một mẫu vật của cây về nghiên cứu trong phòng thí nghiệm.|sample
sponsorship|The team needs {sponsorship} from a big company to pay for new shirts.|Đội cần tài trợ từ một công ty lớn để mua áo mới.|funding, support
voluntarily|Nobody forced him. He left the company {voluntarily}.|Không ai ép anh ấy. Anh ấy tự nguyện rời công ty.|freely, willingly
induction|All new staff attend a one-day {induction} before they start work.|Mọi nhân viên mới đều dự buổi giới thiệu một ngày trước khi bắt đầu làm.|training, orientation
marginal|The difference in price is {marginal}, only a few cents.|Chênh lệch giá không đáng kể, chỉ vài xu.|small, tiny, slight
slack|If you {slack} off at work, your boss will notice.|Nếu bạn lơ là công việc, sếp sẽ để ý đấy.
spontaneous|It was a {spontaneous} decision. We packed and left within an hour.|Đó là quyết định ngẫu hứng. Bọn mình xếp đồ rồi đi trong vòng một tiếng.|sudden, impulsive
apprentice|He started as an {apprentice} and learned to repair cars from an expert.|Anh ấy bắt đầu là người học việc, được thợ giỏi dạy sửa ô tô.|trainee
domination|The Roman {domination} of Europe lasted for centuries.|Sự thống trị của La Mã ở châu Âu kéo dài hàng thế kỷ.|control, rule
genome|Scientists have mapped the human {genome}, all of our DNA.|Các nhà khoa học đã lập bản đồ bộ gen người, tức toàn bộ ADN của ta.
meaningless|Without action, his promises are {meaningless}.|Không có hành động thì lời hứa của anh ta vô nghĩa.|empty, worthless
psychiatrist|Her depression got worse, so she went to see a {psychiatrist}.|Bệnh trầm cảm nặng hơn nên cô ấy đi khám bác sĩ tâm thần.
apt|The name "Lucky" is {apt} for a cat that survived three accidents.|Cái tên "Lucky" thật phù hợp với con mèo ba lần thoát chết.|appropriate, perfect, good
exodus|The war caused a mass {exodus} of people from the city.|Chiến tranh gây ra cuộc di cư ồ ạt khỏi thành phố.|movement, migration
plaque|A {plaque} on the wall says a famous writer lived here.|Tấm biển trên tường ghi rằng một nhà văn nổi tiếng từng sống ở đây.|sign
preach|Every Sunday the priest {preaches} to a full church.|Chủ nhật nào vị linh mục cũng thuyết giảng trước nhà thờ chật kín.
purity|They test the {purity} of the water before it is sold.|Họ kiểm tra độ tinh khiết của nước trước khi bán.
realism|In art, {realism} means showing life exactly as it is.|Trong hội họa, chủ nghĩa hiện thực là miêu tả cuộc sống đúng như nó vốn có.
durable|These shoes are {durable}. I've worn them for ten years.|Đôi giày này bền lắm. Mình đi mười năm rồi.|strong
mutually|We found a {mutually} beneficial solution that helped both companies.|Chúng tôi tìm ra giải pháp hai bên cùng có lợi, giúp cả hai công ty.
preacher|The {preacher} talked about love and faith in the village church.|Người giảng đạo nói về tình yêu và đức tin trong nhà thờ làng.|priest
staple|Rice is a {staple} in Vietnam, eaten at almost every meal.|Cơm là món ăn chính ở Việt Nam, gần như bữa nào cũng có.|main food, basic food
cite|In your essay, {cite} at least three books to support your argument.|Trong bài luận, hãy trích dẫn ít nhất ba cuốn sách để củng cố lập luận.|quote, mention
commercially|The film won many prizes, but it failed {commercially}.|Phim đoạt nhiều giải nhưng thất bại về mặt thương mại.|financially
fixture|The light {fixture} on the ceiling is broken and must be replaced.|Bộ đèn gắn cố định trên trần bị hỏng, phải thay.
muscular|He has a {muscular} body because he lifts weights every day.|Anh ấy có thân hình vạm vỡ vì ngày nào cũng tập tạ.|strong
protagonist|The {protagonist} of the novel is a poor girl who becomes a queen.|Nhân vật chính của tiểu thuyết là cô gái nghèo trở thành hoàng hậu.|hero, heroine, main character
snail|The {snail} moves slowly and carries its house on its back.|Con ốc sên bò chậm rãi, cõng nhà trên lưng.
demise|Online shopping led to the {demise} of many small stores.|Mua sắm trên mạng dẫn đến sự sụp đổ của nhiều cửa hàng nhỏ.|end, death, closure
versatile|She's a {versatile} actress who can sing, dance and do comedy.|Cô ấy là diễn viên đa năng, vừa hát, vừa nhảy, vừa diễn hài.
anthropology|She studied {anthropology} and lived with a tribe to learn its customs.|Cô ấy học nhân học và sống với một bộ lạc để tìm hiểu phong tục.
hypocrisy|He tells us never to lie, and then he lies. What {hypocrisy}!|Ông ta dạy ta đừng nói dối, rồi chính ông ta nói dối. Thật đạo đức giả!
indefinitely|The strike could continue {indefinitely}. No end date has been given.|Cuộc đình công có thể kéo dài vô thời hạn. Chưa có ngày kết thúc.|forever
posture|Sit up straight. Good {posture} prevents back pain.|Ngồi thẳng lên. Tư thế đúng giúp tránh đau lưng.
ruthless|The {ruthless} king killed anyone who disagreed with him.|Vị vua tàn nhẫn giết bất cứ ai không đồng ý với mình.|cruel, evil
salvage|They managed to {salvage} some furniture from the burned house.|Họ cứu vớt được ít đồ đạc từ ngôi nhà bị cháy.|save, rescue, recover
accustomed|After five years in Norway, she is {accustomed} to the cold.|Sau năm năm ở Na Uy, cô ấy đã quen với cái lạnh.|used
mythology|In Greek {mythology}, Zeus is the king of the gods.|Trong thần thoại Hy Lạp, Zeus là vua của các vị thần.|legend
plausible|His excuse sounds {plausible}, but I still don't believe him.|Lý do của anh ấy nghe hợp lý, nhưng mình vẫn không tin.|reasonable, possible, believable
align|Please {align} the text to the left side of the page.|Vui lòng căn chữ sang lề trái của trang.
assertion|He offered no evidence to support his {assertion} that the election was unfair.|Ông ta không đưa ra bằng chứng nào cho khẳng định rằng bầu cử không công bằng.|claim, statement
flick|She {flicked} the insect off her arm with one finger.|Cô ấy lấy một ngón tay búng con côn trùng khỏi cánh tay.|knocked
portray|The film {portrays} the king as a kind but weak man.|Bộ phim khắc họa nhà vua là người tốt bụng nhưng yếu đuối.|shows, describes, presents
beforehand|If you plan to visit, please call us {beforehand}.|Nếu định ghé thăm, bạn vui lòng gọi trước cho bọn mình.|first, in advance
# C1 3
comprise|The committee {comprises} six teachers and four parents.|Ủy ban bao gồm sáu giáo viên và bốn phụ huynh.|includes, contains
demolition|The old stadium is closed and waiting for {demolition}.|Sân vận động cũ đã đóng cửa, chờ phá dỡ.|destruction
fuse|The composer {fuses} jazz with traditional Vietnamese music.|Nhà soạn nhạc kết hợp jazz với nhạc truyền thống Việt Nam.|combines, mixes
peasant|In medieval times, a {peasant} worked on land that belonged to the king.|Thời trung cổ, nông dân làm việc trên đất của nhà vua.|farmer
sarcasm|You could hear the {sarcasm} in his voice when he said "Great job".|Nghe rõ giọng mỉa mai của anh ấy khi nói câu "Giỏi quá".
cavity|The dentist found a {cavity} in one of my back teeth.|Nha sĩ phát hiện một lỗ sâu ở răng hàm của mình.|hole
hostility|There is still deep {hostility} between the two groups after the war.|Sau chiến tranh, giữa hai nhóm vẫn còn sự thù địch sâu sắc.|hatred
pigeon|A gray {pigeon} was eating bread in the city square.|Một con bồ câu xám đang ăn vụn bánh mì ở quảng trường.
reminiscent|The smell of this bread is {reminiscent} of my grandmother's kitchen.|Mùi bánh mì này gợi nhớ đến căn bếp của bà mình.
resin|The {resin} from this pine tree is clear and thick, like honey.|Nhựa cây thông này trong và đặc như mật ong.|sap
tailor|The {tailor} measured him for a new wedding suit.|Người thợ may đo cho anh ấy để may bộ vest cưới mới.
adjustable|The chair is {adjustable}, so you can make it higher or lower.|Ghế này điều chỉnh được, bạn nâng lên hay hạ xuống tùy ý.
climax|The movie reaches its {climax} when the hero faces his enemy.|Phim lên đến cao trào khi nhân vật chính đối mặt kẻ thù.|peak
degradation|Cutting down forests leads to serious environmental {degradation}.|Chặt phá rừng dẫn đến suy thoái môi trường nghiêm trọng.|damage, destruction
isolate|Doctors had to {isolate} the patient so that nobody else caught the virus.|Bác sĩ phải cách ly bệnh nhân để không ai khác nhiễm virus.|separate, quarantine
prolific|She is a {prolific} writer who has published eighty novels.|Bà là nhà văn viết rất nhiều, đã xuất bản tám mươi cuốn tiểu thuyết.|productive
quarry|The stone for the temple came from a {quarry} in the mountains.|Đá xây đền lấy từ một mỏ đá trên núi.|mine
sap|They cut into the tree and collect the sweet {sap} that runs out.|Họ rạch thân cây rồi hứng dòng nhựa ngọt chảy ra.|liquid
sarcastic|When he said "Nice hair," he was being {sarcastic}, and she was hurt.|Khi anh ta nói "Tóc đẹp đấy" là đang mỉa mai, và cô ấy bị tổn thương.|ironic
ventilation|The room has poor {ventilation}, so open a window for fresh air.|Phòng thông gió kém, nên bạn mở cửa sổ cho thoáng nhé.|airflow
calorie|An apple has about ninety {calories}, far fewer than a piece of cake.|~Một quả táo có khoảng chín mươi calo, ít hơn nhiều so với một miếng bánh.
conditional|The job offer is {conditional} on passing a medical exam.|Lời mời làm việc có điều kiện: bạn phải đạt kỳ kiểm tra sức khỏe.|dependent
cynical|He's {cynical} about elections. He thinks every candidate just wants money.|Anh ấy hay hoài nghi chuyện bầu cử. Anh ấy nghĩ ứng viên nào cũng chỉ muốn tiền.|suspicious, skeptical, pessimistic
elastic|The skirt has an {elastic} top, so it fits women of any size.|Chân váy có cạp co giãn nên phụ nữ cỡ nào cũng mặc vừa.|stretchy, flexible
inherently|Flying is not {inherently} dangerous. It's safer than driving.|Đi máy bay vốn dĩ không nguy hiểm. Nó an toàn hơn lái xe.|naturally
plumbing|The {plumbing} is old, so water leaks from the bathroom pipes.|Hệ thống ống nước cũ rồi nên ống trong phòng tắm bị rò.
eccentric|My {eccentric} uncle wears a wedding dress to go shopping.|Ông chú lập dị của mình mặc váy cưới đi mua sắm.|crazy, strange, odd
liaison|She acts as a {liaison} between the school and the parents.|Cô ấy làm người liên lạc giữa nhà trường và phụ huynh.|link, contact, connection
resilience|The people showed great {resilience} and quickly recovered after the flood.|Người dân có sức phục hồi đáng nể, nhanh chóng gượng dậy sau trận lũ.|strength
rotate|The Earth {rotates} once every twenty-four hours.|Trái Đất tự quay một vòng mỗi hai mươi bốn giờ.|turns, spins
cloak|The king wore a long black {cloak} that touched the floor.|Nhà vua khoác áo choàng đen dài chạm đất.|coat, robe
immensely|We enjoyed the concert {immensely}. It was the best night of the year.|Bọn mình vô cùng thích buổi hòa nhạc. Đó là đêm vui nhất năm.|very much, a lot
intuitive|The software is so {intuitive} that you don't need any training.|Phần mềm trực quan đến mức bạn không cần ai hướng dẫn.|simple, easy, user-friendly
orchard|In autumn, we pick apples in my uncle's {orchard}.|Mùa thu, bọn mình hái táo trong vườn cây ăn quả của chú.|garden
victorious|The {victorious} team carried the cup through the streets.|Đội chiến thắng rước cúp qua các con phố.|winning
wary|Be {wary} of strangers who offer you easy money.|Hãy cảnh giác với người lạ hứa cho bạn tiền dễ dàng.|careful, cautious
aquarium|We watched hundreds of colorful fish swim at the {aquarium}.|Bọn mình ngắm hàng trăm con cá đủ màu bơi lội ở thủy cung.
batter|Strong waves {battered} the small boat all night.|Sóng lớn đánh liên tiếp vào con thuyền nhỏ suốt đêm.|hit, beat
complementary|Their skills are {complementary}. She designs, and he builds.|Kỹ năng của họ bổ sung cho nhau. Cô ấy thiết kế, anh ấy chế tạo.
convict|There wasn't enough evidence to {convict} him of murder.|Không đủ bằng chứng để kết án ông ta tội giết người.
craving|When she was pregnant, she had a {craving} for chocolate every night.|Hồi mang thai, đêm nào cô ấy cũng lên cơn thèm sô-cô-la.|desire
superficial|Their conversation was {superficial}. They only talked about the weather.|Cuộc nói chuyện hời hợt. Họ chỉ nói về thời tiết.|shallow
waterfront|The hotel is on the {waterfront}, so you can watch the ships.|Khách sạn nằm ở khu ven biển nên bạn ngắm được tàu thuyền.|beach, coast, harbor
detrimental|Smoking is {detrimental} to your health.|Hút thuốc có hại cho sức khỏe.|harmful, bad, dangerous
portrayal|The audience loved the actor's {portrayal} of the young king.|Khán giả rất thích cách diễn viên khắc họa vị vua trẻ.|depiction, interpretation
expire|My driver's license will {expire} in June, so I need a new one.|Bằng lái của mình tháng Sáu hết hạn nên mình cần làm cái mới.|run out
intuition|She had no proof, but her {intuition} told her he was lying.|Cô ấy không có bằng chứng, nhưng trực giác mách rằng anh ta nói dối.|instinct, feeling
screenplay|He wrote the {screenplay} for the movie in only three weeks.|Anh ấy viết kịch bản phim chỉ trong ba tuần.|script
characterization|The plot is weak, but the {characterization} is excellent. Everyone feels real.|Cốt truyện yếu nhưng cách xây dựng nhân vật rất hay. Nhân vật nào cũng như thật.
conform|Students must {conform} to the school's dress code.|Học sinh phải tuân theo quy định trang phục của trường.|adhere, stick
customary|It is {customary} to take off your shoes before you enter a home here.|Ở đây, theo phong tục, người ta cởi giày trước khi vào nhà.|usual, normal, traditional
heroine|The {heroine} of the film is a girl who saves her village.|Nữ chính của phim là cô gái cứu cả làng.|star, hero
knowledgeable|Our guide was very {knowledgeable} and answered every question about the ruins.|Hướng dẫn viên rất am hiểu, trả lời được mọi câu hỏi về khu di tích.|well-informed
maneuver|It was hard to {maneuver} the big truck through the narrow street.|Thật khó điều khiển chiếc xe tải to lách qua con phố hẹp.|drive, steer
numb|My fingers were {numb} with cold, and I couldn't feel anything.|Ngón tay mình tê cóng vì lạnh, chẳng còn cảm giác gì.|frozen
plaster|The workers covered the brick walls with white {plaster}.|Thợ xây trát vữa trắng lên tường gạch.
quirky|She has a {quirky} style and always wears two different socks.|Cô ấy có phong cách kỳ quặc dễ thương, lúc nào cũng đi hai chiếc tất khác nhau.|strange, funny, unusual
reap|You worked hard, and now you can {reap} the rewards.|Bạn đã làm việc chăm chỉ, giờ thì gặt hái thành quả thôi.|get
recess|During {recess}, the kids run outside to play for fifteen minutes.|Giờ giải lao, bọn trẻ chạy ra ngoài chơi mười lăm phút.|break
sentimental|This old ring isn't worth much, but it has {sentimental} value.|Chiếc nhẫn cũ này không đáng bao nhiêu nhưng có giá trị tình cảm.|emotional
adrenaline|Before the jump, {adrenaline} rushed through my body and my heart raced.|~Trước cú nhảy, adrenaline chạy khắp người, tim mình đập loạn.
alleviate|This medicine will {alleviate} the pain, but it won't cure the disease.|Thuốc này làm giảm bớt cơn đau nhưng không chữa được bệnh.|reduce, ease, relieve
turmoil|The country was in political {turmoil} after the president was killed.|Sau khi tổng thống bị ám sát, đất nước rơi vào hỗn loạn chính trị.|chaos, crisis
benign|The doctor said the growth was {benign}, so it isn't cancer.|Bác sĩ nói khối u lành tính, nên không phải ung thư.|harmless
collaborate|Two universities will {collaborate} on the research project.|Hai trường đại học sẽ cộng tác trong dự án nghiên cứu.|cooperate, work together
oversee|She was hired to {oversee} the construction of the new bridge.|Cô ấy được thuê để giám sát việc xây cây cầu mới.|manage, supervise, lead
parasite|This {parasite} lives inside fish and feeds on their blood.|Loài ký sinh trùng này sống trong cá và hút máu chúng.
profoundly|The war {profoundly} changed the way people saw their government.|Chiến tranh làm thay đổi sâu sắc cách người dân nhìn chính phủ.|deeply
speculative|The report is highly {speculative}, with guesses instead of facts.|Bản báo cáo mang nặng tính suy đoán, toàn phỏng đoán thay vì sự thật.
adjoining|We booked two {adjoining} rooms with a door between them.|Bọn mình đặt hai phòng liền kề có cửa thông nhau.|connecting, adjacent, neighboring
avid|She is an {avid} reader who finishes two books a week.|Cô ấy là người mê đọc sách, mỗi tuần đọc xong hai cuốn.|keen, enthusiastic, passionate
bribe|He tried to {bribe} the police officer with fifty dollars.|Anh ta định hối lộ viên cảnh sát năm mươi đô.
canoe|We traveled down the river in a small wooden {canoe}.|Bọn mình xuôi dòng sông trên chiếc xuồng gỗ nhỏ chèo tay.|boat
chilly|It's a bit {chilly} this morning, so take a light jacket.|Sáng nay trời hơi lành lạnh, bạn mang áo khoác mỏng nhé.|cold, cool
provoke|Don't {provoke} the dog, or it will bite you.|Đừng trêu tức con chó, không là nó cắn đấy.|annoy, anger
resilient|Children are {resilient} and often recover quickly from bad experiences.|Trẻ con kiên cường, thường hồi phục nhanh sau chuyện không vui.|strong, tough
staggering|The final cost was a {staggering} ten billion dollars.|Chi phí cuối cùng lên tới con số choáng váng: mười tỷ đô.|shocking, huge, incredible, amazing
tedious|Copying numbers all day is {tedious} work.|Chép số cả ngày là công việc tẻ nhạt.|boring, dull
intellect|She is admired for her sharp {intellect} and quick mind.|Cô ấy được ngưỡng mộ vì trí tuệ sắc sảo và đầu óc nhanh nhạy.|intelligence, brain
lapse|A brief {lapse} in concentration caused the crash.|Một lúc sơ suất, mất tập trung đã gây ra vụ va chạm.|break
plunge|Temperatures will {plunge} tonight, from twenty degrees to five.|Đêm nay nhiệt độ sẽ giảm mạnh, từ hai mươi độ xuống còn năm độ.|drop, fall
remorse|The killer showed no {remorse} for what he had done.|Kẻ giết người không hề tỏ ra hối hận về việc đã làm.|regret, guilt
blockbuster|The summer {blockbuster} made 200 million dollars in its first weekend.|Phim bom tấn mùa hè thu 200 triệu đô ngay cuối tuần đầu tiên.|hit
notwithstanding|{Notwithstanding} the bad weather, the match will take place as planned.|Bất chấp thời tiết xấu, trận đấu vẫn diễn ra như kế hoạch.|despite, in spite of
speculate|We can only {speculate} about what really happened that night.|Ta chỉ có thể suy đoán chuyện gì thật sự xảy ra đêm đó.|guess
apprenticeship|He did a three-year {apprenticeship} before becoming a chef.|Anh ấy học nghề ba năm rồi mới thành đầu bếp.|traineeship
crave|People on diets often {crave} sugar and bread.|Người ăn kiêng thường thèm khát đường và bánh mì.|want
elusive|The tiger is an {elusive} animal, rarely seen in the forest.|Hổ là loài khó bắt gặp, hiếm khi thấy trong rừng.
flashback|The film uses a {flashback} to show us the hero's childhood.|Phim dùng một đoạn hồi tưởng để kể về tuổi thơ của nhân vật chính.
appalling|The prison conditions were {appalling}, with rats and no clean water.|Điều kiện nhà tù thật kinh khủng, có chuột mà không có nước sạch.|terrible, awful, horrible
confinement|After thirty days of {confinement} in a tiny cell, he was finally free.|Sau ba mươi ngày bị giam giữ trong phòng giam bé xíu, cuối cùng anh ấy được tự do.
consultancy|She left the bank and set up her own financial {consultancy}.|Cô ấy rời ngân hàng và mở công ty tư vấn tài chính riêng.|consulting firm
estimation|In my {estimation}, the repairs will take at least a month.|Theo đánh giá của mình, việc sửa chữa mất ít nhất một tháng.|opinion, view, judgment
suffice|You don't need to write a long letter. A short note will {suffice}.|Bạn không cần viết thư dài. Một mẩu giấy ngắn là đủ.|do, be enough
candid|To be {candid}, I think your business plan will fail.|Thẳng thắn mà nói, mình nghĩ kế hoạch kinh doanh của bạn sẽ thất bại.|honest, frank
depiction|The painting is an accurate {depiction} of life on a farm.|Bức tranh miêu tả chính xác cuộc sống ở nông trại.|picture, description, image
gadget|He bought a new kitchen {gadget} that opens bottles in one second.|Anh ấy mua một món đồ tiện ích nhà bếp mới, mở nắp chai trong một giây.|tool, device
insensitive|Joking about death at a funeral is {insensitive}.|Đùa về cái chết trong đám tang thật vô tâm.|thoughtless
pinnacle|Winning the World Cup was the {pinnacle} of his career.|Vô địch World Cup là đỉnh cao sự nghiệp của anh ấy.|peak, highlight, top
recognizable|With her bright red hair, she is instantly {recognizable}.|Với mái tóc đỏ rực, cô ấy rất dễ nhận ra.|identifiable
# C1 4
reluctantly|He {reluctantly} agreed to sell the house he loved.|Anh ấy miễn cưỡng đồng ý bán ngôi nhà mình yêu quý.|unwillingly
subordinate|A good leader listens to every {subordinate} in the team.|Lãnh đạo giỏi biết lắng nghe từng cấp dưới trong nhóm.|employee, worker
deprivation|Sleep {deprivation} makes it hard to think clearly.|Thiếu ngủ khiến ta khó suy nghĩ sáng suốt.|loss
outset|I told you from the {outset} that this plan would fail.|Mình đã nói với bạn ngay từ đầu là kế hoạch này sẽ thất bại.|start, beginning
peacock|The {peacock} opened its long blue and green tail.|Con công xòe cái đuôi dài màu xanh biếc.
provocative|His {provocative} speech made the crowd angry.|Bài phát biểu khiêu khích của ông ta làm đám đông nổi giận.
antiquity|The temple dates from {antiquity}, more than two thousand years ago.|Ngôi đền có từ thời cổ đại, hơn hai nghìn năm trước.|ancient times
creamy|This soup is thick and {creamy}, with lots of butter.|Món súp này đặc và béo mịn, nhiều bơ.|rich, smooth
fiddle|Stop {fiddling} with your pen and listen to me!|Đừng nghịch bút nữa, nghe mình nói này!|playing
rumble|My stomach began to {rumble} because I had skipped lunch.|Bụng mình bắt đầu kêu ầm ầm vì bỏ bữa trưa.|make noises, growl
psyche|War leaves deep marks on the human {psyche}.|Chiến tranh để lại vết hằn sâu trong tâm lý con người.|mind, soul
unconventional|She has an {unconventional} teaching style. Her students learn math by dancing.|Cô ấy có cách dạy khác lệ thường. Học trò học toán bằng cách nhảy múa.|unusual, original
bouquet|The bride threw her {bouquet} of roses to the guests.|Cô dâu tung bó hoa hồng về phía khách mời.|bunch
depict|The paintings {depict} scenes from everyday life in old Hanoi.|Những bức tranh miêu tả cảnh đời thường ở Hà Nội xưa.|show, portray
indefinite|The school is closed for an {indefinite} period. Nobody knows when it will open.|Trường đóng cửa trong thời gian không xác định. Chẳng ai biết khi nào mở lại.|unknown
insightful|The professor's comments were {insightful} and helped me see the problem differently.|Nhận xét của giáo sư rất sâu sắc, giúp mình nhìn vấn đề theo cách khác.|perceptive
spacious|The apartment is {spacious}, with large rooms and high ceilings.|Căn hộ rộng rãi, phòng lớn và trần cao.|big, huge
vitality|At eighty, she is still full of energy and {vitality}.|Ở tuổi tám mươi, bà vẫn tràn đầy năng lượng và sức sống.|life
bribery|The judge was arrested for {bribery} after he accepted money from a killer.|Thẩm phán bị bắt vì tội hối lộ sau khi nhận tiền của kẻ giết người.|corruption
professionalism|The staff dealt with the emergency with calm and {professionalism}.|Nhân viên xử lý tình huống khẩn cấp bình tĩnh và chuyên nghiệp.
recharge|My phone is dead. I need to {recharge} the battery.|Điện thoại mình hết pin rồi. Mình cần sạc lại.|charge
# C2 1
standing|The scandal damaged the bank's {standing} in the business community.|Vụ bê bối làm tổn hại vị thế của ngân hàng trong giới kinh doanh.|reputation, status, position
regulatory|The new drug needs {regulatory} approval before the company can sell it.|Thuốc mới cần được cơ quan quản lý phê duyệt thì công ty mới được bán.
integration|Language classes help the {integration} of immigrants into society.|Các lớp ngôn ngữ giúp người nhập cư hội nhập vào xã hội.|inclusion
counsel|The defense {counsel} asked the witness three more questions.|Luật sư bào chữa hỏi nhân chứng thêm ba câu.|lawyer, attorney
cognitive|The test measures {cognitive} skills such as memory and attention.|Bài kiểm tra đo các kỹ năng nhận thức như trí nhớ và khả năng chú ý.|mental, intellectual
ore|Iron {ore} is dug from the ground and turned into steel.|Quặng sắt được đào từ lòng đất rồi luyện thành thép.
merit|The idea has some {merit}, so let's discuss it at the next meeting.|Ý tưởng này có ưu điểm, nên ta hãy bàn thêm ở cuộc họp tới.|value, worth
provincial|The {provincial} government is responsible for local schools and roads.|Chính quyền tỉnh chịu trách nhiệm về trường học và đường sá địa phương.|regional
hull|The rock made a hole in the {hull}, and the ship began to sink.|Tảng đá làm thủng thân tàu, và con tàu bắt đầu chìm.
bout|She missed work because of a severe {bout} of stomach pain.|Cô ấy nghỉ làm vì một đợt đau bụng nặng.|attack
echo|He shouted into the empty tunnel and heard the {echo} of his voice.|Anh ấy hét vào đường hầm trống và nghe tiếng vang của giọng mình.
tactical|Taking off his best striker was a {tactical} mistake by the coach.|Rút tiền đạo giỏi nhất ra là sai lầm chiến thuật của huấn luyện viên.
herald|These peace talks could {herald} a new age for the region.|Cuộc đàm phán hòa bình này có thể báo hiệu một thời đại mới cho khu vực.|signal
rhetoric|He used powerful {rhetoric} in his speeches to win over the crowd.|Ông dùng thuật hùng biện mạnh mẽ trong các bài phát biểu để thu phục đám đông.
secular|France has a {secular} government, so religion is kept out of public schools.|Pháp có chính quyền thế tục, nên tôn giáo không được vào trường công.
prone|Low land near the river is {prone} to flooding every autumn.|Vùng đất thấp gần sông dễ bị ngập vào mỗi mùa thu.|vulnerable, subject, susceptible
accountability|Voters demand more {accountability} from leaders who waste public money.|Cử tri đòi hỏi trách nhiệm giải trình từ những lãnh đạo lãng phí tiền công.|responsibility
commodity|Oil is the most valuable {commodity} that the country exports.|Dầu mỏ là hàng hóa có giá trị nhất mà nước này xuất khẩu.|product
correlation|Studies show a strong {correlation} between income and health.|Các nghiên cứu cho thấy sự tương quan chặt chẽ giữa thu nhập và sức khỏe.|connection, link, relationship
scroll|{Scroll} down to the bottom of the page and click "Accept".|Bạn cuộn màn hình xuống cuối trang rồi bấm "Accept".
autonomous|Several {autonomous} regions make their own laws on education and language.|Một số vùng tự trị tự ra luật về giáo dục và ngôn ngữ.|self-governing
proposition|The bank made her an attractive business {proposition}.|Ngân hàng đưa cho cô ấy một lời đề nghị làm ăn hấp dẫn.|proposal, offer
synthesis|The report is a {synthesis} of findings from forty different studies.|Bản báo cáo là sự tổng hợp kết quả từ bốn mươi nghiên cứu khác nhau.|combination
wholly|The bank is {wholly} owned by the government, with no private partners.|Ngân hàng hoàn toàn thuộc sở hữu của chính phủ, không có đối tác tư nhân.|completely, entirely, totally, fully
methodology|The article explains the research {methodology}, step by step.|Bài báo giải thích từng bước phương pháp luận nghiên cứu.|method, approach
ironic|It is {ironic} that the swimming teacher is afraid of water.|Thật trớ trêu là giáo viên dạy bơi lại sợ nước.
vicinity|Police closed all the roads in the {vicinity} of the airport.|Cảnh sát chặn mọi con đường ở vùng lân cận sân bay.|area, neighborhood
cosmic|{Cosmic} dust travels in the empty space between the stars.|Bụi vũ trụ trôi trong khoảng không giữa các vì sao.|space
incumbent|The {incumbent} lost the election to a young challenger.|Người đương nhiệm thua một ứng viên trẻ trong cuộc bầu cử.
corpse|The police found the {corpse} of a man in the river.|Cảnh sát tìm thấy xác chết của một người đàn ông dưới sông.|body
spatial|Playing with blocks develops a child's {spatial} awareness.|Chơi xếp khối giúp trẻ phát triển nhận thức về không gian.
mesh|Their working styles don't {mesh}, so the two managers argue constantly.|Phong cách làm việc của họ không khớp với nhau nên hai quản lý cãi nhau suốt.|match
paramount|When you fly a plane, safety is of {paramount} importance.|Khi lái máy bay, an toàn là điều tối quan trọng.|supreme, vital, utmost
solitary|A {solitary} tree stands in the middle of the empty field.|Một cái cây đơn độc đứng giữa cánh đồng trống.|single, lone, lonely
reconciliation|After ten years of silence, there was finally a {reconciliation} between the brothers.|Sau mười năm không nói chuyện, cuối cùng hai anh em cũng hòa giải.
tactic|Delaying the meeting was just a {tactic} to gain more time.|Hoãn cuộc họp chỉ là chiến thuật để có thêm thời gian.|trick
malicious|Someone is telling {malicious} lies to destroy her career.|Có kẻ đang tung tin dối trá ác ý để phá sự nghiệp của cô ấy.|vicious
proprietary|The company uses {proprietary} software that no one else can copy.|Công ty dùng phần mềm độc quyền mà không ai khác được sao chép.|exclusive
helm|With a new director at the {helm}, the company began to recover.|Có giám đốc mới ở vị trí lãnh đạo, công ty bắt đầu hồi phục.
vocational|The college offers {vocational} training for future chefs, drivers and nurses.|Trường có dạy nghề cho đầu bếp, tài xế và y tá tương lai.|job
corpus|The dictionary is based on a {corpus} of two billion words.|Cuốn từ điển dựa trên một kho văn bản hai tỷ từ.
rift|The argument over money caused a deep {rift} in the family.|Cuộc cãi vã vì tiền gây ra rạn nứt sâu sắc trong gia đình.|split, division
practitioner|She is a legal {practitioner} with thirty years of experience in court.|Bà là người hành nghề luật với ba mươi năm kinh nghiệm ở tòa.|professional
gale|The {gale} blew down trees and tore roofs off houses.|Gió rất mạnh làm đổ cây và tốc mái nhà.|wind
nostalgia|Old songs fill him with {nostalgia} for his school days.|Những bài hát cũ khiến anh ấy tràn ngập nỗi hoài niệm về thời đi học.
hypothetical|Let's take a {hypothetical} situation: what would you do if you lost everything?|Hãy lấy một tình huống giả định: bạn sẽ làm gì nếu mất hết mọi thứ?|theoretical, imaginary
proliferation|The {proliferation} of online shops has hurt small local stores.|Sự gia tăng nhanh của các cửa hàng trên mạng gây khó cho những tiệm nhỏ ở địa phương.|spread, growth, rise
authenticity|Experts doubt the {authenticity} of the painting and suspect it's a copy.|Giới chuyên gia nghi ngờ tính xác thực của bức tranh, cho rằng đó là bản sao.
equilibrium|The market returned to {equilibrium} when supply finally matched demand.|Thị trường trở lại trạng thái cân bằng khi cung bằng với cầu.|balance
proportional|The punishment should be {proportional} to the crime.|Hình phạt phải tỷ lệ với tội trạng.|proportionate
scholarly|Her {scholarly} articles appear in the top journals of history.|Các bài viết học thuật của bà đăng trên những tạp chí sử học hàng đầu.|academic
transmitter|The radio {transmitter} on the hill sends signals across the valley.|Máy phát sóng trên đồi truyền tín hiệu khắp thung lũng.
adhere|All members must strictly {adhere} to the rules of the club.|Mọi thành viên phải tuân theo nghiêm ngặt nội quy câu lạc bộ.|stick, conform
combustion|The {combustion} of coal produces heat, smoke and harmful gases.|Sự đốt cháy than sinh ra nhiệt, khói và khí độc hại.|burning
parameter|Change one {parameter}, such as speed, and the computer gives a new result.|Chỉ cần đổi một tham số, chẳng hạn tốc độ, là máy tính cho ra kết quả khác.
eminent|An {eminent} heart specialist was invited to speak at the conference.|Một chuyên gia tim mạch lỗi lạc được mời phát biểu tại hội nghị.|distinguished, famous, outstanding
induce|Some medicines {induce} sleep, so don't drive after taking them.|Một số thuốc gây buồn ngủ, nên đừng lái xe sau khi uống.|cause
interrogation|After six hours of police {interrogation}, he admitted to the crime.|Sau sáu tiếng bị cảnh sát thẩm vấn, hắn thừa nhận tội.|questioning
subsidy|Farmers receive a government {subsidy} to keep food prices low.|Nông dân nhận tiền trợ cấp của chính phủ để giữ giá thực phẩm thấp.|grant
curator|The {curator} of Egyptian art chose sixty pieces for the new exhibition.|Người phụ trách mảng nghệ thuật Ai Cập của bảo tàng chọn sáu mươi hiện vật cho triển lãm mới.
menace|Drunk drivers are a {menace} to everyone on the road.|Tài xế say rượu là mối đe dọa cho mọi người trên đường.|danger, threat
physiological|Fear causes {physiological} changes, such as faster breathing.|Nỗi sợ gây ra những thay đổi sinh lý, như thở nhanh hơn.|physical, bodily
seismic|After the earthquake, scientists recorded more {seismic} activity in the region.|Sau trận động đất, các nhà khoa học ghi nhận thêm hoạt động địa chấn trong vùng.
rebound|After a terrible year, house prices are expected to {rebound}.|Sau một năm tệ hại, giá nhà được dự đoán sẽ bật lại.|recover
residue|The soap left a white {residue} on the glasses.|Xà phòng để lại cặn trắng trên mấy cái ly.
residual|Months after the accident, he still feels some {residual} pain.|Nhiều tháng sau tai nạn, anh ấy vẫn thấy chút đau còn sót lại.|remaining, lingering
angular|He has a thin, {angular} face with a sharp nose.|Anh ấy có khuôn mặt gầy, có góc cạnh, mũi nhọn.
brink|The two countries were on the {brink} of war.|Hai nước đã ở bên bờ vực chiến tranh.|edge, verge
mediation|The dispute was settled through {mediation} by a third country.|Tranh chấp được giải quyết nhờ sự hòa giải của một nước thứ ba.
procedural|The case was thrown out of court because of a {procedural} error.|Vụ án bị tòa bác bỏ vì một lỗi thủ tục.
annex|The library's old books are kept in a small {annex} behind it.|Sách cổ của thư viện được cất trong một tòa nhà phụ nhỏ phía sau.
profitability|The company cut costs to improve its {profitability}.|Công ty cắt giảm chi phí để nâng khả năng sinh lời.
reconcile|A friend tried to {reconcile} the couple after their divorce.|Một người bạn cố hòa giải cho hai vợ chồng sau khi họ ly hôn.
utilization|Better {utilization} of office space could save the firm millions.|Sử dụng không gian văn phòng tốt hơn có thể giúp công ty tiết kiệm hàng triệu.|use
choreography|The dancers were brilliant, and the {choreography} was full of surprising moves.|Các vũ công rất giỏi, còn phần biên đạo múa thì đầy động tác bất ngờ.
gravitational|The Earth's {gravitational} force pulls everything toward the ground.|Trọng lực của Trái Đất kéo mọi vật về phía mặt đất.
myriad|The forest is home to a {myriad} of insects, birds and plants.|Khu rừng là nhà của vô số côn trùng, chim và cây cối.|multitude, host, lot
slab|The statue stands on a heavy {slab} of stone.|Bức tượng đứng trên một phiến đá nặng.|block
anthology|This {anthology} contains short stories by twenty young writers.|Tuyển tập này gồm truyện ngắn của hai mươi cây bút trẻ.|collection
fabrication|The journalist's story was a complete {fabrication}. None of it happened.|Câu chuyện của nhà báo hoàn toàn là bịa đặt. Chẳng có gì xảy ra cả.|lie, invention
hysterical|The crowd became {hysterical} with fear, and people screamed and ran.|Đám đông trở nên cuồng loạn vì sợ, người ta la hét bỏ chạy.|mad, crazy
retrospective|The gallery held a {retrospective} exhibition of fifty years of her work.|Phòng tranh tổ chức triển lãm nhìn lại năm mươi năm sáng tác của bà.
centralized|In a {centralized} system, the capital makes all the decisions.|Trong một hệ thống tập trung về một mối, mọi quyết định đều do trung ương đưa ra.
intrinsic|Money has no {intrinsic} value. It's only paper.|Tiền không có giá trị nội tại. Nó chỉ là giấy.|inherent
vortex|The boat was pulled down into a {vortex} of spinning water.|Con thuyền bị hút xuống một vòng xoáy nước.|whirlpool
diminish|The pain will slowly {diminish} as the medicine takes effect.|Cơn đau sẽ từ từ giảm bớt khi thuốc có tác dụng.|decrease, lessen, ease, subside
stabilize|The central bank took steps to {stabilize} the economy after the crisis.|Ngân hàng trung ương có các biện pháp làm ổn định nền kinh tế sau khủng hoảng.|steady
nostalgic|Looking at childhood photos always makes her feel {nostalgic}.|Nhìn ảnh thời thơ ấu lúc nào cũng khiến cô ấy thấy hoài niệm.
qualitative|Interviews give {qualitative} data, while surveys give numbers.|Phỏng vấn cho dữ liệu định tính, còn khảo sát thì cho con số.
kinetic|A moving car has {kinetic} energy, but a parked car does not.|Xe đang chạy có năng lượng chuyển động (động năng), còn xe đỗ thì không.
bogus|He was arrested for selling {bogus} tickets to the concert.|Hắn bị bắt vì bán vé giả mạo của buổi hòa nhạc.|fake, counterfeit
contractual|Both sides must meet their {contractual} obligations by the end of June.|Hai bên phải hoàn thành nghĩa vụ theo hợp đồng trước cuối tháng Sáu.
lyrical|His early poetry is soft and {lyrical}, full of love and nature.|Thơ thời kỳ đầu của ông nhẹ nhàng, trữ tình, đầy tình yêu và thiên nhiên.|poetic
stringent|Baby food must pass {stringent} safety tests.|Thức ăn trẻ em phải qua những cuộc kiểm tra an toàn nghiêm ngặt.|strict, tough
hitch|We had no money, so we decided to {hitch} a ride to the coast.|Không có tiền nên bọn mình quyết định đi nhờ xe ra biển.|catch, get
solitude|The writer moved to the mountains because she needed {solitude}.|Nhà văn chuyển lên núi vì cần được ở một mình yên tĩnh.
turret|The castle has a small round {turret} on each corner.|Lâu đài có một tháp nhỏ hình tròn ở mỗi góc.|tower
agile|Monkeys are so {agile} that they can jump easily between trees.|Khỉ nhanh nhẹn đến mức nhảy dễ dàng từ cây này sang cây khác.|quick, nimble
artifact|The museum displays a gold {artifact} from an ancient Egyptian temple.|Bảo tàng trưng bày một hiện vật khảo cổ bằng vàng lấy từ ngôi đền Ai Cập cổ.|relic
austerity|During the years of {austerity}, the government cut spending on schools.|Trong những năm thắt lưng buộc bụng, chính phủ cắt giảm chi tiêu cho trường học.
# C2 2
constrained|Our choices are {constrained} by a very small budget.|Lựa chọn của chúng tôi bị hạn chế vì ngân sách rất nhỏ.|limited, restricted
emulate|Young players try to {emulate} their heroes on the field.|Cầu thủ trẻ cố noi theo thần tượng của mình trên sân.|copy, imitate
anonymity|The witness spoke to the press on condition of {anonymity}.|Nhân chứng nói chuyện với báo chí với điều kiện được ẩn danh.
conglomerate|The {conglomerate} owns hotels, factories, banks and newspapers in thirty countries.|Tập đoàn đa ngành này sở hữu khách sạn, nhà máy, ngân hàng và báo ở ba mươi nước.|corporation
hinder|Heavy snow will {hinder} the search for the missing plane.|Tuyết rơi dày sẽ cản trở việc tìm kiếm chiếc máy bay mất tích.|hamper, impede, obstruct
melancholy|There is a quiet {melancholy} in her songs about lost love.|Những bài hát về tình yêu đã mất của cô ấy phảng phất nỗi buồn man mác.|sadness, sorrow
meteorological|The {meteorological} office warns of strong storms this weekend.|Cơ quan khí tượng cảnh báo có bão lớn cuối tuần này.|weather
pervasive|The influence of television is so {pervasive} that no home escapes it.|Ảnh hưởng của truyền hình lan tỏa khắp nơi, không nhà nào tránh được.|widespread
punitive|The country faces {punitive} taxes on its exports after breaking the agreement.|Hàng xuất khẩu của nước này bị đánh thuế mang tính trừng phạt sau khi họ phá vỡ thỏa thuận.
electrode|The doctor attached an {electrode} to his chest to test his heart.|Bác sĩ gắn một điện cực lên ngực anh ấy để kiểm tra tim.
hysteria|News of the virus caused mass {hysteria}, and shops were emptied in hours.|Tin về virus gây ra cuộc cuồng loạn tập thể, vài tiếng là cửa hàng trống trơn.|panic
misdemeanor|Stealing a candy bar is a {misdemeanor}, not a serious crime.|Trộm một thanh kẹo là tội nhẹ, không phải trọng tội.
rhetorical|He uses {rhetorical} tricks, such as repeating key words, to move his audience.|Ông dùng thủ thuật tu từ, như lặp lại từ khóa, để lay động người nghe.
beneficiary|His daughter is the only {beneficiary} of his life insurance.|Con gái là người thụ hưởng duy nhất của bảo hiểm nhân thọ của ông.
notoriously|This road is {notoriously} dangerous. People die here every year.|Con đường này nổi tiếng nguy hiểm. Năm nào cũng có người chết ở đây.|famously
opaque|The bathroom window is {opaque}, so nobody can see inside.|Cửa sổ phòng tắm làm bằng kính đục nên không ai nhìn vào được.|frosted
crippling|The country has a {crippling} debt that it can never pay back.|Đất nước mang khoản nợ rất nặng nề, không bao giờ trả nổi.|heavy
all-encompassing|Her work is {all-encompassing} and leaves no time for family or friends.|Công việc bao trùm tất cả, cô ấy chẳng còn thời gian cho gia đình hay bạn bè.|all-consuming
conjecture|Without evidence, your theory is pure {conjecture}.|Không có bằng chứng thì giả thuyết của bạn chỉ là phỏng đoán.|speculation, guesswork
ostensibly|He went to London {ostensibly} for business, but really to see his lover.|Bề ngoài là anh ta đi London công tác, nhưng thật ra là đi gặp người tình.|supposedly, apparently
palate|The chef creates new dishes to please every {palate}.|Đầu bếp sáng tạo món mới để chiều lòng mọi khẩu vị.|taste
pedestal|The statue of the general stands on a tall stone {pedestal}.|Tượng vị tướng đứng trên một bệ đá cao.|base
hindsight|In {hindsight}, we should have sold the house before prices fell.|Giờ việc đã rồi, nhìn lại mới thấy đáng lẽ phải bán nhà trước khi giá giảm.|retrospect
malice|She told the truth without {malice}. She didn't want to hurt anyone.|Cô ấy nói thật chứ không có ác tâm. Cô ấy không muốn làm ai tổn thương.|spite
additive|This {additive} gives the candy its bright red color.|Chất phụ gia này tạo màu đỏ tươi cho kẹo.
adept|She is {adept} at solving problems before they become serious.|Cô ấy thành thạo việc giải quyết vấn đề trước khi nó trở nên nghiêm trọng.|good, skilled, excellent
agility|Football players need strength, balance and {agility} for quick turns.|Cầu thủ cần sức mạnh, thăng bằng và sự nhanh nhẹn để xoay người nhanh.
deficient|A diet {deficient} in iron can make you feel tired.|Chế độ ăn thiếu hụt chất sắt có thể khiến bạn mệt mỏi.|low, lacking, poor
deterrent|Security cameras act as a {deterrent} to thieves.|Camera an ninh là thứ răn đe kẻ trộm.
informant|A secret {informant} told the police where the gang was hiding.|Một người cung cấp tin bí mật báo cảnh sát chỗ băng nhóm ẩn náu.|informer, source
maverick|He's a political {maverick} who often votes against his own party.|Ông là chính trị gia khác người, độc lập, thường bỏ phiếu chống lại đảng mình.|rebel
uncanny|She has an {uncanny} ability to guess what I'm thinking.|Cô ấy có khả năng đoán đúng đến kỳ lạ điều mình đang nghĩ.|strange
baroque|This {baroque} church, built in 1680, is covered in gold angels.|Nhà thờ xây năm 1680 này cầu kỳ theo kiểu châu Âu thế kỷ 17, đầy thiên thần vàng.
ethos|The school has a strong {ethos} of hard work and respect.|Trường rất đề cao tinh thần chăm chỉ và tôn trọng.|culture, spirit
philanthropy|The businessman is famous for his {philanthropy} and has built twenty hospitals.|Vị doanh nhân nổi tiếng về hoạt động từ thiện, đã xây hai mươi bệnh viện.|charity, generosity
redundancy|There is a lot of {redundancy} in this report. You repeat every point twice.|Báo cáo này có nhiều chỗ thừa, trùng lặp. Ý nào bạn cũng nói hai lần.|repetition
treacherous|Ice made the mountain road {treacherous}, so we turned back.|Băng khiến đường núi nguy hiểm khó lường nên bọn mình quay về.|dangerous, unsafe
embodiment|To her students, she was the {embodiment} of courage.|Với học trò, bà là hiện thân của lòng dũng cảm.|picture, epitome, personification
depressive|He takes medication for a {depressive} illness that keeps him in bed.|Anh ấy uống thuốc trị bệnh trầm cảm khiến anh cứ nằm liệt trên giường.
disperse|Police used gas to {disperse} the angry crowd.|Cảnh sát dùng hơi cay để làm đám đông giận dữ phân tán.|scatter, clear
clinch|A late goal helped the team {clinch} the title.|Bàn thắng muộn giúp đội giành được dứt điểm chức vô địch.|win, secure
collide|If the two ships don't change direction, they will {collide}.|Nếu hai con tàu không đổi hướng, chúng sẽ va chạm.|crash
denote|On this map, red lines {denote} main roads.|Trên bản đồ này, đường đỏ biểu thị các trục đường chính.|represent, mean, indicate, show, mark
perch|Birds often {perch} on the wires outside my window.|Chim thường đậu trên dây điện ngoài cửa sổ nhà mình.|sit, rest
recourse|If the company will not pay, your only {recourse} is the court.|Nếu công ty không chịu trả tiền, cách giải quyết duy nhất của bạn là ra tòa.|option, choice, solution
conduit|The wires run through a metal {conduit} under the floor.|Dây điện chạy trong một ống dẫn kim loại dưới sàn.|pipe, tube, channel
diffuse|The clouds gave a soft, {diffuse} light with no shadows.|Mây tạo ra ánh sáng dịu, lan tỏa, không có bóng.|diffused
splinter|He got a {splinter} in his finger from the old wooden table.|Anh ấy bị cái dằm từ chiếc bàn gỗ cũ đâm vào ngón tay.
topography|The {topography} of the region is varied, with mountains, valleys and plains.|Địa hình của vùng rất đa dạng, có núi, thung lũng và đồng bằng.|geography, terrain, landscape
encompass|The course will {encompass} everything from history to modern art.|Khóa học sẽ bao gồm mọi thứ, từ lịch sử đến nghệ thuật hiện đại.|include, cover
parasitic|{Parasitic} insects live on other animals and drink their blood.|Côn trùng ký sinh sống bám trên loài vật khác và hút máu chúng.
angst|The song is full of teenage {angst} about love and the future.|Bài hát đầy nỗi bất an tuổi thiếu niên về tình yêu và tương lai.|anxiety, fear, worry
dissemination|The internet allows the rapid {dissemination} of information around the world.|Internet cho phép phổ biến thông tin nhanh chóng khắp thế giới.|spread, distribution
hamper|Bad weather continues to {hamper} the rescue effort.|Thời tiết xấu tiếp tục cản trở nỗ lực cứu hộ.|hinder, delay, slow
knack|He has a {knack} for fixing old radios. Nobody taught him.|Anh ấy khéo tay sửa đài cũ. Chẳng ai dạy cả.|talent, gift
mercenary|The {mercenary} fought for any king who paid him enough.|Tên lính đánh thuê chiến đấu cho bất cứ vua nào trả đủ tiền.
antidote|After the snake bit her, the doctor gave her an {antidote} just in time.|Sau khi cô ấy bị rắn cắn, bác sĩ cho dùng thuốc giải độc vừa kịp lúc.|antivenom
brood|Don't sit alone and {brood} over your mistakes. Go out and see friends.|Đừng ngồi một mình nghiền ngẫm buồn bã về lỗi lầm. Ra ngoài gặp bạn bè đi.|worry
extant|There are only three {extant} copies of this ancient book.|Cuốn sách cổ này chỉ có ba bản còn tồn tại.|surviving, existing, remaining
impeccable|The service was {impeccable}. We had nothing to complain about.|Dịch vụ hoàn hảo, không chê được. Bọn mình chẳng có gì để phàn nàn.|perfect, excellent, faultless
lament|Many older people {lament} the loss of traditional village life.|Nhiều người lớn tuổi than vãn vì nếp sống làng quê truyền thống mất đi.|regret, mourn
blight|Drugs and crime are a {blight} on the lives of young people here.|Ma túy và tội phạm là tai họa cho cuộc sống người trẻ ở đây.|curse, plague
cinematography|The film won an award for its {cinematography}. Every shot looks like a painting.|Phim đoạt giải về nghệ thuật quay phim. Cảnh nào cũng như tranh vẽ.
denounce|World leaders were quick to {denounce} the attack.|Các nhà lãnh đạo thế giới nhanh chóng lên án vụ tấn công.|condemn, criticize
euphoria|There was {euphoria} in the streets when the team won the World Cup.|Đường phố tràn ngập sự hưng phấn khi đội vô địch World Cup.|joy, excitement
jargon|The contract is full of legal {jargon} that ordinary people can't understand.|Hợp đồng đầy thuật ngữ khó hiểu về luật mà người thường chịu thua.|language, terms
meticulous|She keeps {meticulous} records and writes down every cent she spends.|Cô ấy ghi chép tỉ mỉ, tiêu từng xu cũng viết lại.|careful, detailed, precise
whirlwind|A {whirlwind} lifted dust and leaves high into the air.|Một cơn lốc cuốn bụi và lá bay lên cao.|tornado
calamity|The earthquake was a {calamity} that killed thousands of people.|Trận động đất là tai họa cướp đi hàng nghìn sinh mạng.|disaster, tragedy, catastrophe
chronology|The book begins with a {chronology} of the main events of the war.|Cuốn sách mở đầu bằng trình tự thời gian các sự kiện chính của cuộc chiến.|timeline
fruition|After ten years of planning, the bridge project finally came to {fruition}.|Sau mười năm lên kế hoạch, dự án cây cầu cuối cùng cũng thành hiện thực.|completion
meteorology|She studied {meteorology} because storms and clouds have always interested her.|Cô ấy học khí tượng học vì từ nhỏ đã mê bão và mây.
fallacy|It is a {fallacy} that bigger companies always offer better service.|Cho rằng công ty lớn luôn phục vụ tốt hơn là quan niệm sai.|myth, misconception
hermit|The {hermit} lived alone in the forest for forty years.|Vị ẩn sĩ sống một mình trong rừng suốt bốn mươi năm.
mercantile|Venice was a great {mercantile} power that grew rich from sea trade.|Venice từng là cường quốc buôn bán, giàu lên nhờ giao thương đường biển.|trading, commercial
philanthropic|Her {philanthropic} work has helped thousands of children go to school.|Hoạt động từ thiện của bà đã giúp hàng nghìn trẻ em đến trường.|charity, charitable
prolong|Doctors can {prolong} his life by a few months, but not cure him.|Bác sĩ có thể kéo dài sự sống của ông thêm vài tháng, nhưng không chữa khỏi.|extend, lengthen
aptitude|She showed an early {aptitude} for math and started college at fourteen.|Cô bé sớm bộc lộ năng khiếu toán, mười bốn tuổi đã vào đại học.|talent, gift
oblique|He made an {oblique} reference to her illness but didn't name it directly.|Anh ấy nhắc gián tiếp đến bệnh của cô chứ không gọi thẳng tên.|indirect
assimilation|The {assimilation} of small tribes led to the loss of their languages.|Sự đồng hóa các bộ lạc nhỏ khiến ngôn ngữ của họ mất đi.|absorption
imposition|Shop owners protested against the {imposition} of a new tax.|Các chủ cửa hàng phản đối việc áp đặt một loại thuế mới.
indulgence|He became a difficult child because of his grandmother's constant {indulgence}.|Cậu bé thành đứa trẻ khó bảo vì sự nuông chiều suốt ngày của bà.|spoiling, pampering
notoriety|The killer gained {notoriety} after newspapers published his letters.|Tên sát nhân mang tiếng xấu khắp nơi sau khi báo chí đăng thư của hắn.|infamy
ornate|The palace has {ornate} doors covered with golden flowers and birds.|Cung điện có những cánh cửa trang trí cầu kỳ, phủ hoa và chim vàng.|elaborate, fancy, decorated
perverse|He takes {perverse} pleasure in making other people wait.|Anh ta có niềm vui trái khoáy là bắt người khác chờ.
plume|The queen wore a hat with a long white {plume}.|Hoàng hậu đội chiếc mũ có chùm lông trắng dài.|feather
provocation|The soldiers stayed calm and did not respond to the {provocation}.|Binh lính giữ bình tĩnh, không đáp trả sự khiêu khích.|insult
unravel|The police worked for years to {unravel} the mystery of her death.|Cảnh sát mất nhiều năm để làm sáng tỏ bí ẩn cái chết của bà.|solve
zoology|He has a degree in {zoology} and studies lions in Africa.|Anh ấy có bằng động vật học và nghiên cứu sư tử ở châu Phi.
arduous|It was an {arduous} journey across the desert, on foot and without shade.|Đó là hành trình gian khổ băng qua sa mạc, đi bộ và không bóng râm.|exhausting, hard, tough, difficult
intermediary|A third country acted as an {intermediary} between the two enemies.|Một nước thứ ba làm người trung gian giữa hai kẻ thù.|go-between, mediator
menacing|The dog gave a {menacing} look and showed its teeth.|Con chó nhìn đầy đe dọa và nhe răng.|threatening
condone|The school does not {condone} violence of any kind.|Nhà trường không dung túng bất kỳ hình thức bạo lực nào.|accept, tolerate, excuse
embody|The national heroes {embody} the courage of the whole country.|Các anh hùng dân tộc là hiện thân của lòng dũng cảm cả đất nước.|represent, symbolize
promenade|In the evening, families walk along the {promenade} and watch the waves.|Buổi tối, các gia đình tản bộ trên đường dạo ven biển ngắm sóng.|seafront, boardwalk
rapture|The audience listened in {rapture}, and nobody made a sound.|Khán giả lắng nghe trong sự ngây ngất, không ai gây tiếng động.|delight, joy
attrition|It became a war of {attrition}, with each side slowly losing its strength.|Nó trở thành cuộc chiến hao mòn, hai bên dần cạn kiệt sức lực.
autopilot|The captain switched to {autopilot} and left the controls for a moment.|Cơ trưởng bật chế độ lái tự động rồi rời bàn điều khiển một lát.
exalted|He rose from poverty to the {exalted} position of prime minister.|Ông đi lên từ nghèo khó tới địa vị cao quý của một thủ tướng.|high, lofty
grievance|Any employee with a {grievance} can speak to the union.|Nhân viên nào có khiếu nại, bất bình đều có thể nói với công đoàn.|complaint
# C2 3
hitherto|The scientists discovered a {hitherto} unknown species of frog.|Các nhà khoa học phát hiện một loài ếch cho đến nay chưa ai biết.|previously
rife|The city was {rife} with crime, and nobody felt safe at night.|Thành phố đầy rẫy tội phạm, đêm đến chẳng ai thấy an toàn.|filled
adhesion|The oil on the wall reduces the {adhesion} of the paint.|Dầu trên tường làm giảm độ bám dính của sơn.|grip
avian|{Avian} diseases can pass from wild birds to farm chickens.|Bệnh ở loài chim có thể lây từ chim hoang sang gà nuôi.|bird
dispersal|Wind helps the {dispersal} of seeds over a wide area.|Gió giúp phân tán hạt giống trên một vùng rộng.|spread, distribution
instantaneous|Death was {instantaneous}. He didn't feel any pain.|Cái chết đến tức thời. Ông ấy không thấy đau đớn gì.|immediate, instant
allotment|Each family received an equal {allotment} of rice during the war.|Thời chiến, mỗi gia đình nhận phần gạo được chia bằng nhau.|share, portion, ration
diligently|She studied {diligently} for months and never missed a lesson.|Cô ấy học siêng năng suốt nhiều tháng, không bỏ buổi nào.|hard
mediate|The United Nations offered to {mediate} between the two sides.|Liên Hợp Quốc đề nghị làm trung gian hòa giải giữa hai bên.|negotiate
modernism|{Modernism} broke with traditional styles in art and literature a century ago.|Một thế kỷ trước, chủ nghĩa hiện đại đoạn tuyệt với phong cách truyền thống trong nghệ thuật và văn học.
proverbial|His laziness is {proverbial} in our village. Everyone has a story about it.|Tính lười của ông ấy nổi tiếng, cả làng ai cũng biết và có chuyện để kể.|famous, legendary, well-known
treachery|The king was killed through the {treachery} of his own brother.|Nhà vua bị giết vì sự phản bội của chính em trai mình.|betrayal
vis-a-vis|Our currency is weak {vis-a-vis} the dollar, so imports cost more.|Tiền của ta yếu so với đô la nên hàng nhập đắt hơn.|against, compared to
burgeoning|The {burgeoning} population needs more homes, schools and hospitals.|Dân số đang tăng nhanh cần thêm nhà ở, trường học và bệnh viện.|growing, booming
condensation|Clouds form through the {condensation} of water in cool air.|Mây hình thành nhờ sự ngưng tụ của hơi nước trong không khí lạnh.
hoist|The workers used a machine to {hoist} the piano up to the roof.|Công nhân dùng máy để kéo cây đàn piano lên tận mái nhà.|lift, raise, pull
mediocrity|The team finished in the middle again, after another season of {mediocrity}.|Đội lại về giữa bảng, thêm một mùa giải tầm thường.
philanthropist|The {philanthropist} gave half of his fortune to poor schools.|Nhà từ thiện đã tặng nửa tài sản cho các trường nghèo.|donor
snippet|I only heard a {snippet} of their conversation as I walked past.|Mình chỉ nghe được một mẩu nhỏ cuộc trò chuyện khi đi ngang qua.|bit, piece, part
abundantly|Fruit grows {abundantly} here, so nobody ever goes hungry.|Trái cây ở đây ra dồi dào nên chẳng ai phải đói.|plentifully
spire|You can see the tall {spire} of the cathedral from ten miles away.|Cách mười dặm vẫn thấy ngọn tháp cao của nhà thờ lớn.|tower, steeple
subsistence|These families depend on {subsistence} farming and grow just enough to eat.|Các gia đình này làm nông đủ sống qua ngày, chỉ trồng vừa đủ ăn.
tenacity|Her {tenacity} was amazing. She failed nine times but never gave up.|Sự kiên trì của cô ấy thật đáng nể. Trượt chín lần mà không bỏ cuộc.|determination, persistence, resilience, perseverance
derelict|The {derelict} factory has been empty for thirty years.|Nhà máy bị bỏ hoang này trống không đã ba mươi năm.|abandoned
parable|Jesus told a {parable} about a lost son to teach people about mercy.|Chúa Giêsu kể một truyện ngụ ngôn về đứa con lạc lối để dạy về lòng thương xót.|story
`;

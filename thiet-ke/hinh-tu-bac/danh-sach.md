# Lọc từ A1 và A2 để vẽ hình

Lấy từ `data/tu-theo-bac.txt`, chọn nghĩa theo cột nghĩa tiếng Việt và câu ví dụ trong app. Bản cho máy đọc: `danh-sach.tsv` (bậc, từ, nhóm, loại, nghĩa).

| nhóm | A1 | A2 | cộng |
|---|--:|--:|--:|
| VẼ | 236 | 190 | 426 |
| ĐỂ SAU | 115 | 132 | 247 |
| KHÔNG VẼ | 570 | 827 | 1397 |
| Cộng | 921 | 1149 | 2070 |

## Cách xếp

- Mỗi từ chỉ nằm ở một nhóm. Từ nhiều nghĩa thì xếp theo nghĩa của câu ví dụ, ví dụ `fan` (người hâm mộ), `branch` (chi nhánh), `scale` (quy mô), `chest` (ngực) là KHÔNG VẼ; `watch` (xem), `fly` (bay), `lock` (khóa lại), `roll` (lăn) là ĐỂ SAU.
- Tên môn thể thao tính là hoạt động, nên để sau.
- Động từ không nhìn ra được (`believe`, `become`) thì KHÔNG VẼ.
- Bữa ăn (`dinner`, `lunch`), từ gộp (`food`, `animal`, `furniture`) và chất liệu (`wood`, `metal`) thì KHÔNG VẼ.

## Từ cần chủ dự án quyết

- `glass`: vẫn ở nhóm VẼ và vẽ cái ly, nhưng câu ví dụ là "The table is made of glass", tức thủy tinh. Hình và câu đang lệch nhau.
- Bộ phận cơ thể (`eye`, `hand`, `nose`, `tooth`...), người trong nhà (`mother`, `baby`...) và nhân vật (`king`, `ghost`...): không thuộc loại nào bạn nêu, tạm KHÔNG VẼ.
- Bốn mùa và màu sắc: tạm KHÔNG VẼ.
- `beer`, `wine`, `champagne`: tạm KHÔNG VẼ, vì có thể coi là nhạy cảm như `cigarette`.

## Từ cùng nghĩa, nên dùng chung một hình

Vẽ riêng cũng không giúp người học phân biệt được.

- bike, bicycle · plane, airplane · taxi, cab · TV, television · phone, mobile phone · computer, PC
- sofa, couch · fridge, refrigerator · stove, cooker · photo, photograph · ID, ID card · money, cash · bookshelf, bookcase
- pants, trousers · cookie, biscuit · burger, hamburger · pasta, spaghetti
- pool, swimming pool · living room, sitting room · shop, store · bookstore, bookshop · highway, motorway
- sunny, sun · rainy, rain · snowy, snow · cloudy, cloud · foggy, fog · windy, wind

## VẼ: 426 từ

### Đồ vật: 172

- A1 (81): money, book, light, phone, board, TV, picture, key, cup, door, bed, paper, table, ball, box, card, note, wall, radio, computer, photo, letter, block, camera, glass, window, bag, television, gift, map, magazine, medicine, credit card, mail, mobile phone, chair, bowl, ticket, newspaper, painting, bell, dollar, flag, bottle, button, tool, shower, wheel, guitar, bath, clock, desk, knife, telephone, pen, tube, glasses, piano, toilet, toy, brush, dish, poster, garbage, couch, jewelry, drum, bucket, doll, cloth, dictionary, shelf, pencil, towel, umbrella, ruler, ribbon, sofa, notebook, kite, vase
- A2 (91): make-up, bill, cash, screen, ring, chain, ID, frame, crown, digital camera, plate, roof, PC, battery, chart, gate, ID card, mirror, tape, comic, diamond, kit, string, bench, medal, pan, shell, trap, calendar, alarm, globe, tap, menu, screw, photograph, portrait, fence, sink, coin, soap, treasure, wallet, stamp, diary, drill, euro, statue, basket, blanket, rope, washing machine, alarm clock, lamp, oven, container, fork, pill, fridge, printer, receipt, balloon, spoon, envelope, wheelchair, drawer, perfume, folder, violin, driver's license, mug, stove, feather, bulb, refrigerator, scissors, shampoo, suitcase, comb, cupboard, handbag, toothbrush, cooker, racket, headphone, stair, armchair, napkin, tablespoon, blackboard, bookshelf, bookcase

### Phương tiện: 18

- A1 (13): car, train, ship, bus, plane, boat, truck, bike, jet, taxi, subway, bicycle, airplane
- A2 (5): cab, elevator, tram, spaceship, escalator

### Con vật: 26

- A1 (22): dog, fish, cat, horse, bear, bird, chicken, turkey, mouse, bat, tiger, lion, snake, sheep, rat, cow, pig, bee, monkey, rabbit, butterfly, frog
- A2 (4): duck, bug, elephant, dinosaur

### Món ăn, đồ uống: 72

- A1 (37): water, ice, coffee, apple, tea, sugar, milk, meat, orange, cheese, fruit, rice, cake, bread, chocolate, ice cream, egg, pizza, butter, juice, beef, candy, corn, salad, soup, sandwich, potato, burger, cookie, banana, bean, vegetable, tomato, grape, yogurt, biscuit, hamburger
- A2 (35): oil, fast food, salt, soft drink, honey, sauce, jam, pepper, ham, lemon, olive oil, soda, mineral water, flour, slice, steak, curry, toast, garlic, pasta, onion, sausage, jelly, cereal, cola, chili, seafood, spaghetti, mushroom, carrot, pea, pear, lemonade, melon, omelet

### Cây cối: 12

- A1 (6): tree, rose, flower, grass, leaf, lily
- A2 (6): plant, bush, root, seed, oak, sunflower

### Quần áo: 26

- A1 (15): dress, clothes, shirt, T-shirt, hat, cap, pants, pocket, coat, jacket, shoe, jeans, skirt, trousers, apron
- A2 (11): suit, tie, belt, sweater, glove, sunglasses, scarf, sock, swimsuit, earring, raincoat

### Nơi chốn, cảnh vật: 86

- A1 (53): house, school, city, office, fire, building, street, field, star, bank, church, park, stage, hospital, sea, living room, river, store, island, station, sun, hotel, beach, shop, library, airport, hill, stone, camp, bridge, garden, farm, mountain, moon, restaurant, pool, smoke, kitchen, factory, bathroom, tower, bedroom, palace, temple, theater, swimming pool, cinema, classroom, zoo, dining room, cafe, supermarket, bookstore
- A2 (33): market, road, post office, earth, rock, track, car park, police station, lake, village, bus stop, sitting room, traffic light, valley, museum, path, forest, planet, stadium, wave, highway, castle, desert, garage, dam, mosque, playground, balcony, petrol station, motorway, roundabout, bookshop, drugstore

### Thời tiết: 14

- A1 (9): wind, rain, snow, cloud, sunny, rainy, cloudy, snowy, foggy
- A2 (5): storm, flood, fog, windy, thunderstorm

## ĐỂ SAU: 247 từ

### Hành động, hoạt động: 145

- A1 (78): see, think, work, look, come, find, give, put, play, read, tell, call, order, open, thank, pay, ask, watch, buy, turn, bring, meet, fight, hear, answer, learn, reading, eat, football, vote, walk, listen, build, visit, speak, write, sell, clean, wear, choose, touch, drink, grow, sit, carry, interview, ride, fly, shopping, teach, discuss, cook, fill, smile, kiss, basketball, baseball, hide, sing, paint, dancing, celebrate, soccer, fishing, swimming, pray, arrive, collect, introduce, tennis, breathe, awake, hurry, borrow, volleyball, picnic, greet, haircut
- A2 (67): study, video game, running, board game, send, writing, travel, search, walking, serve, pull, enter, raise, roll, exercise, pack, perform, strike, escape, singing, drawing, golf, burn, lock, rush, argue, cooking, photography, repair, marry, rugby, asleep, knock, bite, explore, slide, relax, table tennis, scream, ski, climbing, freeze, cycling, pour, cheer, shout, beg, camping, sailing, weigh, hike, chess, lend, bake, hiking, swallow, skating, skiing, spill, boil, surfing, sew, recycle, badminton, skateboarding, snowboarding, sightseeing

### Cảm xúc, cảm giác: 43

- A1 (17): love, happy, sorry, interested, glad, sick, sad, worry, surprise, excited, tired, afraid, angry, hungry, lonely, shy, merry
- A2 (26): fear, mad, ill, surprised, worried, upset, joy, pride, confused, happiness, pleased, disappointed, nervous, grateful, panic, bored, anxious, unhappy, relaxed, envy, frightened, thirsty, sleepy, amused, uneasy, dizzy

### Nghề nghiệp: 59

- A1 (20): player, officer, coach, doctor, teacher, driver, writer, actor, singer, engineer, worker, nurse, reporter, spy, scientist, farmer, musician, sailor, waiter, waitress
- A2 (39): police, director, manager, author, secretary, captain, police officer, agent, boss, guard, assistant, lawyer, editor, tour guide, pilot, shop assistant, soldier, hunter, photographer, chef, athlete, clerk, dancer, businessman, clown, painter, cleaner, dentist, composer, barber, psychologist, policeman, footballer, astronaut, fisherman, receptionist, businesswoman, headteacher, policewoman

## KHÔNG VẼ: 1397 từ

- A1 (570): to, and, of, you, with, this, at, he, not, by, but, from, have to, my, or, we, your, his, they, me, if, can, will, just, out, what, when, no, who, their, there, her, which, time, get, would, she, new, people, how, some, also, them, now, other, its, our, than, good, only, first, him, into, know, two, any, then, could, these, us, because, well, way, much, where, should, may, here, need, really, right, year, day, too, before, why, still, many, never, those, life, world, great, all right, best, man, long, something, same, both, every, three, between, always, better, high, little, old, another, own, under, game, thing, place, again, each, Mr., end, must, big, sure, team, family, keep, please, free, second, someone, away, left, number, name, night, let, real, different, group, business, care, each other, week, already, anything, case, nothing, person, today, change, everything, full, point, yet, bad, four, hard, once, music, believe, head, small, white, job, side, yes, good night, line, party, everyone, black, following, together, war, face, five, maybe, story, course, health, hope, important, news, information, post, thanks, video, young, ago, last name, social, hand, mind, often, become, body, food, guy, problem, true, almost, history, large, room, wrong, along, anyone, else, girl, matter, pretty, remember, friend, nice, class, close, idea, due, question, woman, late, special, either, morning, short, age, reason, red, soon, form, heart, yourself, child, fun, living, art, behind, easy, plan, six, front, list, ready, son, college, example, program, type, baby, father, good morning, March, song, word, action, month, self, moment, mother, town, fine, price, summer, wife, beautiful, date, miss, site, strong, June, period, club, personal, April, happen, test, event, hour, middle, result, wish, boy, design, gold, July, king, hot, movie, role, cool, ground, meeting, September, usually, save, blue, fast, feeling, green, match, size, mom, page, review, science, brother, character, October, August, language, November, add, article, enjoy, January, kill, poor, technology, code, cover, foreign, hair, seven, sign, daughter, December, difficult, whose, forget, goal, Internet, practice, sir, below, ten, dark, piece, culture, February, tonight, album, cold, eight, eye, funny, peace, student, tomorrow, brown, difference, husband, interesting, join, message, quickly, section, fair, kid, sale, minute, agree, favorite, spend, collection, Friday, heavy, subject, dad, lady, leader, sister, bar, brain, floor, rule, successful, weekend, band, fan, imagine, spring, Sunday, address, color, dream, luck, rich, sweet, yesterday, closed, machine, trip, Mrs., spot, winter, broken, hall, nine, pop, Saturday, weather, activity, evening, fat, slow, speech, wonderful, begin, bottom, everybody, famous, partner, mouth, owner, smart, seat, animal, memory, grade, healthy, Monday, correct, dinner, birth, copy, dear, lucky, birthday, busy, conversation, corner, file, yours, dry, lovely, arm, excellent, sport, afternoon, festival, pair, prince, quarter, sky, terrible, warm, good afternoon, expensive, survey, yellow, girlfriend, drama, everywhere, hole, holiday, leg, lunch, cute, quiet, twenty, strange, false, neck, Tuesday, Thursday, breakfast, bright, row, boyfriend, careful, Wednesday, guest, sentence, item, parent, pleasure, tight, yard, anybody, describe, excuse, circle, concert, dirty, noise, exciting, sight, contest, princess, pink, smoking, tall, nose, shoulder, repeat, smell, topic, meal, bone, everyday, lesson, thin, carefully, thick, gray, math, Olympics, pet, uncle, ideal, p.m., boring, ear, ghost, skill, solve, ugly, cousin, mum, vacation, thirty, spell, a.m., twelve, delicious, reader, sum, elementary, knee, celebration, fifty, opera, autumn, poem, rude, grandfather, habit, lazy, strict, suggestion, fever, handsome, clever, forty, pollution, beside, grammar, aunt, ours, sunshine, blank, fifteen, grandmother, homework, eleven, grandma, neighbor, cartoon, fairy, tooth, o'clock, paragraph, headache, hers, sixteen, hobby, sixty, hometown, thirteen, fourteen, seventeen, eighteen, grandpa, seventy, eighty, nationality, ninety, nineteen, interviewer, foreigner, classmate, grandparent

- A2 (827): as, so, up, out of, no one, over, most, being, while, such, home, use, used, part, around, help, during, next to, without, against, show, ever, might, company, few, set, thought, however, government, system, enough, mean, support, power, national, actually, first name, less, country, area, good-looking, law, whole, kind, within, early, high school, local, court, fact, single, control, death, south, lost, research, several, university, air, bit, probably, understand, international, possible, human, north, low, million, deal, rather, report, third, among, further, myself, act, although, major, right-hand, well-known, political, quite, west, education, final, experience, chance, across, clear, himself, cost, instead, force, issue, space, shot, account, especially, include, position, similar, common, film, left-hand, likely, military, perfect, share, center, couple, dead, online, private, return, sense, view, break, member, training, finally, interest, society, alone, average, certain, east, medical, original, performance, themselves, exactly, provide, source, value, evidence, follow, official, production, rate, stuff, whatever, step, forward, hey, range, trade, attention, natural, style, blood, complete, itself, title, attack, perhaps, release, situation, website, choice, continue, lose, seem, simple, simply, staff, crazy, daily, die, figure, modern, popular, safe, voice, success, base, mark, missing, offer, pass, professional, truth, recent, straight, main course, married, response, shall, specific, century, create, effect, except, recently, weight, addition, ahead, allow, association, capital, committee, double, expect, gas, half-price, normal, population, pressure, text, beginning, certainly, credit, female, nearly, speed, consider, contact, drop, tour, additional, beyond, extra, nature, quick, significant, episode, scene, statement, ability, gun, knowledge, wide, developed, fit, material, nobody, opportunity, product, regular, unit, anymore, degree, image, opinion, physical, seriously, direction, worst, clearly, effort, impact, lack, latest, senior, anyway, competition, direct, easily, necessary, doubt, notice, basic, crime, explain, fully, worse, advice, award, challenge, nation, purpose, agency, avoid, coast, drug, meaning, therefore, truly, condition, flight, freedom, heat, murder, queen, accept, appear, attempt, exchange, mobile, powerful, receive, royal, traffic, whom, solution, square, structure, traditional, twice, brand, cent, fresh, mostly, realize, remain, scale, separate, wedding, fashion, feature, generation, metal, target, apply, department store, draw, silver, adult, apparently, chairman, method, somebody, strength, wild, winner, dangerous, extremely, improve, indeed, negative, prevent, trouble, advantage, apart, decide, herself, impossible, influence, produce, wood, background, host, labor, possibly, software, alive, magic, request, beauty, develop, frank, sports center, suggest, youth, appreciate, forever, somewhere, strategy, web, wine, audience, bay, description, exist, shoot, classic, electric, emergency, plenty, proper, shape, toward, useful, zone, accident, advanced, anywhere, cheap, discussion, fantastic, hundred, promise, beer, crowd, intelligence, text message, appearance, behavior, honor, native, ray, ancient, capital letter, communication, email, ending, express, hero, illegal, joke, soft, appropriate, golden, mistake, schedule, scientific, comfortable, concern, weak, apartment, chapter, journey, task, argument, debate, fault, talent, temperature, thousand, basically, besides, context, display, novel, slowly, kingdom, opposite, ourselves, unfortunately, usual, bus station, customer, fail, familiar, perfectly, seek, creative, educational, entertainment, mainly, armed, danger, empty, gender, web page, admit, attitude, branch, favor, independence, load, rent, replace, represent, achieve, chemical, detail, diet, lane, prefer, unlike, weekly, importance, brilliant, error, expression, manner, personality, prepare, tip, advertising, championship, heavily, manage, wet, widely, anniversary, attractive, hardly, raw, sample, unknown, automatically, chest, destroy, license, principal, regularly, survive, campus, childhood, fee, musical, organized, plastic, wealth, wise, aged, fairly, inner, operate, permission, reply, tradition, appointment, gallery, inch, junior, speaker, tone, earn, trick, audio, killer, strongly, adventure, awful, contrast, elsewhere, establish, loose, shock, silence, violent, angel, bonus, compare, encourage, mystery, rating, refer, successfully, unusual, badly, deeply, explanation, fiction, mood, retired, shadow, commitment, confident, custom, helpful, horror, reveal, romantic, alright, architecture, dressed, stomach, dust, inspiration, remote, steal, annoying, delay, downtown, smooth, sudden, abroad, citizen, discover, entrance, friendship, reflect, silly, belong, passenger, suitable, exhibition, remind, summary, automatic, landscape, roughly, script, banking, fancy, indicate, leather, rob, tear, terrorist, instant, liberty, progressive, brave, column, difficulty, greatly, shore, uniform, wooden, complaint, fighter, purple, romance, midnight, slave, symbol, affair, fortune, invite, partly, physically, wisdom, fool, furniture, intelligent, lifestyle, mall, succeed, peaceful, stranger, surprising, acceptable, passage, tune, exam, instrument, lover, pursue, enormous, artificial, classical music, gather, complain, differently, essay, maker, cruise, imagination, pleasant, correctly, gradually, communicate, depend, occupation, tourist, sandy, uncomfortable, clue, heating, runner, sadly, unnecessary, gentle, mysterious, shine, unfair, apologize, creature, shade, convenient, earthquake, elderly, embarrassing, quietly, logical, pile, teenage, fascinating, lip, precise, rap, happily, harmony, noon, nowadays, belly, publish, advise, disagree, disappear, indoor, meter, teenager, bride, predict, adjust, concentrate, consequence, continent, curse, toe, cigarette, fried, retire, rhythm, slim, someday, blonde, invention, harvest, junk, semester, convenience, disappointing, creativity, grocery store, visitor, chin, pal, uncertain, crowded, organize, pity, satisfy, admire, ankle, fortunately, harmful, robbery, cheek, prediction, theirs, bargain, brake, consist, fare, oppose, impress, reunion, countryside, leisure, luckily, polite, underwater, ambition, wool, champagne, snack, bury, thief, breeze, endangered, lively, sunlight, grandson, advertisement, daylight, dessert, superstar, quiz, vocabulary, colorful, unpleasant, loudly, softly, symphony, textbook, gram, insect, greedy, pleasing, amusement, overweight, singular, supper, rumor, aisle, atom, petrol, unhealthy, verb, disadvantage, energetic, grilled, boiled, scenery, smoothly, confuse, frightening, noisy, wander, forbid, pronounce, criticize, barbecue, invade, noun, granddaughter, orphan, seaside, silently, inexpensive, invent, traveler, disturb, impatient, plural, playful, tidy, beginner, dishonest, pronunciation, surname, ancestor, cheque, unforgettable, annoy, liter, cafeteria, timetable, midday, learner, adjective, angrily, lunchtime, weekday, punctuation, injure, unimportant, kilometer, sleepless, laziness, grandchild, frighten, kilogram, guidebook, centimeter, pollute, terrify, toothache, schoolwork, granddad, stomachache

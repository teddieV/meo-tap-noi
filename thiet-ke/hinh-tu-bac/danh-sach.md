# Xếp nhóm từ A1 tới C2 để làm hình

Lập tự động bằng `lap-bang.py`. Muốn chuyển từ sang nhóm khác thì sửa `nhom.txt` rồi chạy lại.

| nhóm | A1 | A2 | B1 | B2 | C1 | C2 | cộng | số hình |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| VẬT | 257 | 199 | 60 | 65 | 12 | 2 | 595 | 535 |
| MÈO DIỄN | 133 | 161 | 49 | 29 | 7 | 3 | 382 | 370 |
| SO SÁNH | 57 | 49 | 32 | 12 | 3 | 0 | 153 | 131 |
| CHỮ | 474 | 740 | 718 | 643 | 299 | 221 | 3095 |  |
| Cộng | 921 | 1149 | 859 | 749 | 321 | 226 | 4225 | |

## Cách xếp

- VẬT: nhìn là biết. MÈO DIỄN: hành động, cảm xúc, nghề nghiệp, dùng mèo, không vẽ người. SO SÁNH: tính từ và giới từ, vẽ hai vế, vế đúng nghĩa rõ màu, vế kia nhạt. CHỮ: còn lại.
- Từ nhiều nghĩa thì xếp theo câu ví dụ, ví dụ `season` (mùa giải), `hard` (khó), `fan` (người hâm mộ) là CHỮ.
- Từ ngữ pháp, khái niệm trừu tượng, vũ khí, bạo lực, chất gây nghiện: CHỮ.
- Màu sắc, người trong nhà, bia rượu: giữ CHỮ theo lần duyệt trước.
- Bộ phận cơ thể là miếng giấy rời, không vẽ cả người. Bốn mùa: cùng một cái cây.

## Luật cho hình

- Hình chỉ gợi đúng MỘT từ, không thêm vật thứ hai có thể bị đoán nhầm.
- Từ cùng nghĩa dùng chung một hình, xem `chung.txt`. Bảng từ và file: `tu-file.tsv`.
- Mỗi hình qua một lượt đoán của agent chưa biết đáp án. Đúng nghĩa là câu trả lời đầu tiên trùng từ đó, trùng từ dùng chung hình, hoặc là cụm có từ đó làm chính (wall clock tính là clock). Sai thì sửa, tối đa 2 lần, vẫn sai thì ghi vào `bo.txt` và thành CHỮ.

## VẬT: 595 từ

### Đồ vật

- A1: money, music, book, light, phone, board, TV, gold, movie, picture, key, cup, door, bed, paper, table, ball, box, card, note, wall, radio, computer, photo, letter, block, camera, glass, window, bag, television, gift, map, magazine, medicine, credit card, mail, mobile phone, chair, bowl, ticket, newspaper, painting, bell, dollar, flag, bottle, button, circle, shower, wheel, guitar, bath, clock, desk, knife, telephone, pen, tube, glasses, piano, toilet, toy, brush, dish, poster, garbage, couch, jewelry, drum, bucket, doll, cloth, dictionary, shelf, pencil, towel, umbrella, ruler, ribbon, sofa, notebook, kite, vase
- A2: make-up, film, bill, cash, screen, square, ring, email, chain, ID, frame, crown, digital camera, plate, roof, PC, battery, chart, gate, ID card, mirror, tape, comic, diamond, kit, string, bench, medal, pan, shell, trap, calendar, alarm, globe, tap, menu, screw, photograph, portrait, fence, sink, coin, soap, treasure, wallet, stamp, diary, drill, euro, statue, basket, blanket, rope, washing machine, alarm clock, lamp, oven, fork, pill, fridge, printer, receipt, wool, balloon, spoon, envelope, wheelchair, drawer, perfume, folder, violin, driver's license, mug, stove, feather, bulb, refrigerator, scissors, shampoo, suitcase, comb, cupboard, handbag, toothbrush, cooker, racket, headphone, stair, armchair, napkin, tablespoon, blackboard, bookshelf, bookcase
- B1: percent, question mark, engine, journal, platform, wing, switch, tank, motor, document, identity card, coal, package, server, wire, trash, pot, sheet, angle, log, monitor, remote control, cotton, pound, tissue, pump, brick, pipe, signature
- B2: hard drive, stick, X-ray, cable, cabinet, tag, thread, hook, trailer, chip, mask, seal, shield, certificate, pin, laptop, virtual reality, hood, patch, radar, blade, spray, trophy, pearl, fabric, laundry, bolt, anchor, badge, outlet, vaccine
- C1: cloak, bouquet
- C2: pedestal

### Phương tiện

- A1: car, train, ship, bus, plane, boat, truck, bike, jet, taxi, subway, bicycle, airplane
- A2: cab, elevator, tram, spaceship, escalator
- B1: van, satellite, vessel
- B2: aircraft, rocket, helicopter
- C1: canoe

### Con vật

- A1: dog, fish, cat, horse, bear, bird, chicken, turkey, ghost, mouse, bat, tiger, lion, snake, sheep, rat, cow, pig, bee, monkey, rabbit, butterfly, frog
- A2: duck, bug, elephant, dinosaur, insect
- B1: monster, bull, spider
- B2: fox, wolf, tail, eagle, deer, goat
- C1: goose, snail, pigeon, peacock

### Món ăn, đồ uống

- A1: water, ice, coffee, apple, tea, sugar, milk, meat, orange, cheese, fruit, rice, cake, bread, chocolate, ice cream, egg, pizza, butter, juice, beef, candy, corn, salad, soup, sandwich, potato, burger, cookie, banana, bean, vegetable, tomato, grape, yogurt, biscuit, hamburger
- A2: oil, fast food, salt, soft drink, honey, sauce, jam, pepper, ham, lemon, olive oil, soda, mineral water, flour, slice, steak, curry, toast, garlic, pasta, onion, sausage, jelly, cereal, cola, chili, seafood, spaghetti, mushroom, carrot, pea, pear, lemonade, melon, omelet
- B2: cherry, olive, nut, junk food, wheat

### Cây cối

- A1: tree, rose, flower, grass, leaf, lily
- A2: plant, bush, root, seed, oak, sunflower
- B2: pine, bud, trunk

### Quần áo

- A1: dress, shirt, T-shirt, hat, cap, pants, pocket, coat, jacket, shoe, jeans, skirt, trousers, apron
- A2: suit, tie, belt, sweater, glove, sunglasses, scarf, sock, swimsuit, earring, raincoat

### Nơi chốn, cảnh vật

- A1: house, school, city, office, fire, building, street, field, star, bank, church, park, stage, hospital, sea, living room, river, store, island, station, sun, hotel, beach, shop, library, airport, hill, stone, camp, bridge, garden, farm, mountain, moon, restaurant, pool, smoke, hole, kitchen, factory, bathroom, tower, bedroom, palace, temple, theater, swimming pool, cinema, classroom, zoo, dining room, cafe, supermarket, bookstore
- A2: market, road, post office, earth, rock, track, car park, police station, lake, village, bus stop, sitting room, traffic light, valley, museum, path, forest, planet, stadium, wave, highway, castle, desert, garage, dam, mosque, playground, balcony, petrol station, seaside, motorway, roundabout, bookshop, drugstore
- B1: fire station, prison, port, ocean, jail, stream, universe, railway, trail, sand, gym, lab, rail, crossing, railroad, grave, laboratory, summit
- B2: mine, pitch, soil, crack, mill, creek, dawn, tunnel, shed, flame, rainbow, cemetery, arch, cottage, barn, cathedral
- C1: peninsula, fossil, orchard, aquarium
- C2: whirlwind

### Thời tiết

- A1: wind, rain, snow, cloud, sunshine, sunny, rainy, cloudy, snowy, foggy
- A2: storm, flood, earthquake, fog, sunlight, windy, thunderstorm

### Bộ phận cơ thể

- A1: hand, heart, hair, eye, brain, mouth, arm, leg, nose, bone, ear, tooth
- A2: blood, toe
- B1: cell, foot, finger, muscle, virus, tongue, gene
- B2: DNA
- C1: cavity

### Bốn mùa

- A1: summer, spring, winter, autumn

## MÈO DIỄN: 382 từ

### Hành động, hoạt động

- A1: see, think, work, look, come, find, give, put, play, read, tell, call, order, party, open, thank, pay, ask, watch, buy, turn, bring, meet, fight, hear, answer, learn, meeting, reading, eat, football, vote, walk, listen, build, visit, speak, write, join, sell, wear, choose, touch, drink, grow, sit, carry, interview, ride, birth, fly, shopping, teach, discuss, holiday, cook, fill, smile, kiss, basketball, concert, baseball, hide, sing, contest, paint, dancing, celebrate, smell, soccer, fishing, swimming, pray, vacation, arrive, collect, introduce, tennis, breathe, awake, hurry, homework, borrow, volleyball, picnic, greet, haircut
- A2: study, video game, running, performance, follow, board game, send, writing, travel, search, walking, serve, wedding, pull, enter, raise, roll, exercise, pack, perform, strike, escape, singing, drawing, golf, prepare, burn, lock, rush, argue, cooking, photography, repair, marry, rugby, asleep, knock, bite, explore, invite, slide, relax, table tennis, shine, scream, ski, climbing, freeze, cycling, pour, cheer, shout, beg, camping, sailing, weigh, hike, chess, lend, bake, bury, hiking, swallow, skating, skiing, spill, boil, surfing, wander, sew, recycle, badminton, skateboarding, snowboarding, sightseeing
- B1: cut, race, sleep, count, click, push, taste, laugh, measure, chat, attend, deliver, print, grab, graduate, lift, hunt, rescue, protest, chase, prayer, broadcast, stretch, ice hockey, praise, presentation, drag, slip
- B2: jump, swing, punch, polish, worship, volunteer, embrace, marathon, parade, pose, hug, donate, sketch, martial art, massage, sail, whip, wipe
- C1: recharge
- C2: scroll, perch

### Cảm xúc, cảm giác

- A1: love, happy, sorry, interested, glad, sick, sad, worry, surprise, excited, tired, afraid, angry, hungry, lonely, lazy, fever, shy, headache, merry
- A2: crazy, fear, mad, ill, surprised, worried, upset, joy, pride, confused, happiness, pleased, confident, disappointed, nervous, grateful, panic, bored, embarrassing, anxious, unhappy, relaxed, envy, frightened, thirsty, sleepy, impatient, amused, playful, uneasy, dizzy, toothache, stomachache
- B1: pain, proud, scared, calm, curious, anger, satisfied, shocked
- B2: relief, regret, impressed, grief
- C1: fatigue

### Nghề nghiệp

- A1: player, officer, coach, doctor, teacher, driver, writer, actor, singer, engineer, worker, nurse, reporter, spy, scientist, farmer, musician, sailor, waiter, waitress
- A2: police, director, manager, author, secretary, captain, police officer, agent, boss, guard, assistant, lawyer, editor, tour guide, pilot, shop assistant, soldier, hunter, photographer, chef, athlete, clerk, dancer, businessman, clown, painter, cleaner, dentist, composer, barber, psychologist, policeman, footballer, astronaut, fisherman, receptionist, businesswoman, headteacher, policewoman

### Nghề nghiệp, nhân vật

- A1: baby, king, student, prince, princess, fairy
- A2: queen, winner, magic, audience, crowd, angel, passenger, tourist, runner, teenager, bride, visitor, orphan, traveler
- B1: president, judge, professor, artist, champion, mayor, travel agent, actress, producer, journalist, twin, priest, emperor
- B2: witness, commander, inspector, physician, servant, trainer, rider
- C1: prophet, carpenter, preacher, peasant, tailor
- C2: hermit

## SO SÁNH: 153 từ

### Tính từ

- A1: new, first, long, same, high, little, old, big, second, left, different, full, small, young, large, short, front, beautiful, strong, middle, hot, cool, fast, poor, dark, cold, clean, heavy, rich, sweet, closed, broken, fat, slow, healthy, dry, warm, expensive, quiet, bright, tight, dirty, tall, thin, thick, ugly, blank
- A2: whole, lost, low, third, similar, alone, missing, straight, double, quick, wide, fit, fresh, cheap, soft, weak, opposite, empty, wet, raw, inner, loose, dressed, smooth, wooden, enormous, sandy, elderly, indoor, fried, slim, crowded, underwater, colorful, overweight, grilled, noisy, tidy
- B1: half, round, huge, solid, flat, massive, upper, equal, giant, tiny, pregnant, hidden, loud, blind, rough, sharp, plain, damaged, liquid, narrow, visible, frozen, worn, outer
- B2: deep, packed, identical, rocky, invisible, transparent, upside down
- C1: vertical, elastic, spacious

### Giới từ, vị trí

- A1: into, many, between, under, together, along, behind, below, everywhere, beside
- A2: up, out of, around, next to, without, few, among, across, forward, apart, toward
- B1: more, through, near, above, face to face, next door, onto, nearby
- B2: outside, inside, alongside, rear, underneath

## CHỮ: 3095 từ

Danh sách đủ nằm trong `danh-sach.tsv`.

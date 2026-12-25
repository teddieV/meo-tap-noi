// Hình riêng của từng từ, vẽ đúng nghĩa trong câu ví dụ. Từ không có ở đây thì bảng chỉ có từ và nghĩa.
// File nằm ở hinh/tu/<mã chủ đề>/<từ>.webp hoặc hinh/tu/<bậc>/<từ>.webp, nền trong suốt, 320×320. Tên file là từ viết thường, dấu cách đổi thành gạch ngang.
// Mỗi chủ đề chỉ tải khi mở. Bậc có hàng trăm từ nên chỉ tải hình của 5 câu đang đọc. Thêm hình thì chạy npm run hinh, đừng điền tay. Hình đang chờ sửa ghi ở scripts/hinh-cho-sua.txt.
import { twin } from './trung.js';
import { TOPICS, TOPIC_WORDS } from './vocab.js';

/* máy điền: npm run hinh */
/** Những từ đã có hình trong từng chủ đề và từng bậc. */
export const DRAWN = {
  'a1': "airport angry apple apron arm autumn bag ball banana bank bat bath bathroom beach bean bear bed bedroom bee beef behind bell bike bird block boat bone book bookstore bottle bowl box brain bread bridge broken brush bucket building burger bus butter butterfly button cafe cake camera camp candy cap car card cat chair cheese chicken chocolate church cinema circle city classroom clock cloth cloud coat coffee computer cookie corn couch cow credit-card cup desk dictionary dining-room dirty dish doctor dog doll dollar door dress drum ear eat egg eye factory farm field fire fish fishing flag flower frog fruit full garbage garden ghost gift glass glasses gold grape grass guitar hair hand hat heart heavy hill hole horse hospital hotel house ice ice-cream island jacket jeans jet jewelry juice key king kitchen kite knife leaf leg letter library light lily lion living-room long magazine map meat medicine milk money monkey moon mountain mouse mouth movie music newspaper nose note notebook office orange palace pants paper park pen pencil phone photo piano picture pig pizza plane pocket pool poster potato rabbit radio rain rat read restaurant ribbon rice river rose ruler sad salad sandwich school sea sheep shelf ship shirt shoe shop shower skirt smoke snake snow soup spring stage star station stone street subway sugar summer sun supermarket swimming t-shirt table taxi tea telephone temple theater ticket tiger toilet tomato tooth towel tower toy train tree truck turkey tv umbrella under vase vegetable wall water wheel wind window winter yogurt zoo",
  'a2': "alarm alarm-clock armchair astronaut balcony balloon basket battery belt bench bill blackboard blanket blood bookshelf bug bulb bus-stop bush calendar car-park carrot castle cereal chain chart chef chili coin cola comb comic crown cupboard curry dam desert diamond diary digital-camera dinosaur drawer drill drivers-license drugstore duck earring earth earthquake elephant elevator email empty envelope escalator euro fast-food feather fence flood flour fog folder forest fork frame fridge garage garlic gate globe glove ham handbag headphone highway honey id-card jam jelly kit lake lamp lemon lemonade make-up market medal melon menu mineral-water mirror mosque mug museum mushroom napkin oak oil olive-oil omelet onion oven pan pasta path pea pear pepper perfume petrol-station pill planet plant plate playground police-station portrait post-office printer racket raincoat receipt ring road roof root rope roundabout salt sauce sausage scarf scissors screen screw seafood seed shampoo shell sink slice soap sock soft-drink spaceship spoon square stadium stair stamp statue steak storm stove string suit suitcase sunflower sunglasses sweater swimsuit tablespoon tap tape thunderstorm tie toast toe toothbrush track traffic-light tram trap treasure valley village violin wallet washing-machine wave wheelchair wool",
  'an-uong': "allergic-to bill boil eat-out fresh fry full ingredient leftovers order snack spicy taste tip vegetarian",
  'b1': "angle brick bull cell coal cotton crossing document engine finger fire-station foot grave gym lab log monitor monster muscle package percent pipe platform port pot pound prison pump question-mark remote-control sand satellite server signature sleep spider stream summit switch tank tissue tongue universe van virus wing wire",
  'b2': "anchor arch badge barn blade bolt bud cathedral certificate cherry chip cottage crack dawn deer dna eagle fox goat hard-drive helicopter hood hook hug laptop laundry mask mill mine nut olive outlet patch pearl pin pine pitch radar rainbow rocket seal shed shield soil spray stick tag tail thread trailer trophy trunk tunnel vaccine virtual-reality wheat wolf x-ray",
  'c1': "bouquet canoe cavity cloak fossil goose orchard peacock peninsula pigeon snail",
  'c2': "pedestal whirlwind",
  'cam-xuc': "annoyed bored cheer-up confident confused disappointed embarrassed excited grateful jealous lonely nervous relieved stressed-out upset",
  'cong-viec': "apply-for busy-with day-off deadline document hire meeting promote resign schedule suggest take-notes work-overtime",
  'di-lai': "crowded delay direction fare gas-station get-lost get-off give-me-a-ride luggage miss-the-bus on-foot one-way passenger shortcut traffic-jam",
  'mua-sam': "bargain brand budget cash discount exchange fit fitting-room look-for on-sale receipt refund sold-out try-on waste",
  'nha-o': "appliance balcony blanket decorate deposit do-the-laundry furnished get-rid-of household-chores landlord leak mortgage move-out neighborhood renovate rent spacious tenant tidy-up utility-bills",
  'suc-khoe': "appointment catch-a-cold cough fever get-enough-sleep habit headache healthy hurt injury lose-weight medicine pain recover work-out",
};
/** Hình dùng chung: file → các từ theo bậc khác cũng dùng hình đó. */
export const SHARED = {
  'a1/beach': "seaside",
  'a1/bike': "bicycle",
  'a1/bookstore': "bookshop",
  'a1/burger': "hamburger",
  'a1/cloth': "fabric",
  'a1/cloud': "cloudy",
  'a1/computer': "pc",
  'a1/cookie': "biscuit",
  'a1/couch': "sofa",
  'a1/fire': "flame",
  'a1/garbage': "trash",
  'a1/letter': "mail",
  'a1/living-room': "sitting room",
  'a1/money': "cash",
  'a1/movie': "film",
  'a1/pants': "trousers",
  'a1/paper': "sheet",
  'a1/phone': "mobile phone",
  'a1/photo': "photograph",
  'a1/picture': "painting",
  'a1/plane': "aircraft,airplane",
  'a1/pool': "swimming pool",
  'a1/rain': "rainy",
  'a1/sea': "ocean",
  'a1/ship': "vessel",
  'a1/shop': "store",
  'a1/snow': "snowy",
  'a1/stone': "rock",
  'a1/sun': "sunlight,sunny,sunshine",
  'a1/taxi': "cab",
  'a1/tv': "television",
  'a1/under': "below,underneath",
  'a1/wind': "windy",
  'a2/blackboard': "board",
  'a2/bookshelf': "bookcase",
  'a2/bug': "insect",
  'a2/cupboard': "cabinet",
  'a2/diary': "journal",
  'a2/fast-food': "junk food",
  'a2/fog': "foggy",
  'a2/fridge': "refrigerator",
  'a2/highway': "motorway",
  'a2/id-card': "id,identity card",
  'a2/pasta': "spaghetti",
  'a2/path': "trail",
  'a2/soft-drink': "soda",
  'a2/stove': "cooker",
  'a2/track': "rail,railroad,railway",
  'b1/engine': "motor",
  'b1/grave': "cemetery",
  'b1/lab': "laboratory",
  'b1/prison': "jail",
  'b1/stream': "creek",
  'b1/tank': "aquarium",
  'b1/wire': "cable",
  'b2/dna': "gene",
  'b2/hug': "embrace",
};
/* hết phần máy điền */
export const slug = word => word.toLowerCase().replace(/['’]/g, '').replace(/[^a-z]+/g, '-');
const path = (topic, word) => `hinh/tu/${topic}/${slug(word)}.webp`, has = (topic, word) => Boolean(DRAWN[topic]?.split(' ').includes(slug(word)));
let borrowed;
/** Từ cùng nghĩa dùng chung một hình, ví dụ bicycle dùng hình bike. */
const sharedOf = w => { borrowed ??= new Map(Object.entries(SHARED).flatMap(([file, words]) => words.split(',').map(x => [x, `hinh/tu/${file}.webp`]))); return borrowed.get(w.word.toLowerCase()) ?? null; };
const ofLevel = w => { const level = w.level?.toLowerCase(); return !level ? null : has(level, w.word) ? path(level, w.word) : sharedOf(w); };
const own = id => { const topic = /^cd-(.+)-\d+$/.exec(id ?? '')?.[1], w = TOPIC_WORDS[id]; return w && has(topic, w.word) ? path(topic, w.word) : null; };
/** Hình của một từ. Từ theo bậc dùng chung câu ví dụ với từ ở chủ đề thì dùng chung hình. Không có thì trả null. */
export const wordImage = w => own(w.id) ?? ofLevel(w) ?? (TOPIC_WORDS[twin(w.id)]?.en === w.en ? own(twin(w.id)) : null);
/** Tải sẵn hình cả chủ đề để lần sau mất mạng vẫn xem được. */
export const keepImages = topic => (TOPICS.find(t => t.id === topic)?.words ?? []).filter(w => has(topic, w.word)).map(w => { const i = new Image(); i.src = path(topic, w.word); return i; });
/** Hình không tải được (mất mạng mà chưa có sẵn): thẻ coi như từ chưa có hình. Lượt sau tải được thì hiện lại. */
export const missing = new Set();
/** Hình để đặt lên thẻ học. Từ chỉ học bằng câu thì không có hình. */
export const cardImage = w => { const src = w && !w.cloze ? wordImage(w) : null; return src && !missing.has(src) ? src : null; };
let held = [];
/** Tải trước hình của đúng các từ trong lượt đang học. */
export const loadImages = words => { held = [...new Set(words.filter(w => w && !w.cloze).map(wordImage).filter(Boolean))].map(src => { const i = new Image(); i.onload = () => missing.delete(src); i.onerror = () => missing.add(src); i.src = src; return i; }); };

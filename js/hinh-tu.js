// Hình riêng của từng từ, vẽ đúng nghĩa trong câu ví dụ. Từ không có ở đây thì bảng chỉ có từ và nghĩa.
// File nằm ở hinh/tu/<mã chủ đề>/<từ>.webp hoặc hinh/tu/<bậc>/<từ>.webp, nền trong suốt, 320×320. Tên file là từ viết thường, dấu cách đổi thành gạch ngang.
// Mỗi chủ đề chỉ tải khi mở. Bậc có hàng trăm từ nên chỉ tải hình của 5 câu đang đọc. Thêm hình thì chạy npm run hinh, đừng điền tay. Hình đang chờ sửa ghi ở scripts/hinh-cho-sua.txt.
import { twin } from './trung.js';
import { TOPICS, TOPIC_WORDS } from './vocab.js';

/* máy điền: npm run hinh */
/** Những từ đã có hình trong từng chủ đề và từng bậc. */
export const DRAWN = {
  'a1': "airport apple apron arm autumn bag ball banana bank bat bath bathroom beach bean bed bedroom bee beef bell bike bird block boat bone book bookstore bottle bowl box brain bread bridge brush bucket building burger bus butter butterfly button cafe cake camera camp candy cap car cat chair cheese chicken chocolate church cinema circle city classroom clock cloth cloud coat coffee computer cookie corn couch cow credit-card cup desk dictionary dining-room dish dog doll dollar door dress drum ear egg eye factory farm field fire fish flag flower frog fruit garbage garden ghost gift glass glasses gold grape grass guitar hair hand hat heart hill hole horse hospital hotel house ice ice-cream island jacket jeans jet jewelry juice key kitchen kite knife leaf leg letter library lily lion living-room magazine map meat medicine milk money monkey moon mountain mouse mouth movie music newspaper nose note notebook office orange palace pants paper park pen pencil phone photo piano picture pig pizza plane pocket pool poster potato rabbit radio rain rat restaurant ribbon rice river rose ruler salad sandwich school sea sheep shelf ship shirt shoe shop shower skirt smoke snake snow soup spring stage star station stone street subway sugar summer sun supermarket t-shirt table taxi tea telephone temple theater ticket tiger toilet tomato tooth towel tower toy train tree truck turkey tv umbrella vase vegetable wall water wheel wind window winter yogurt zoo",
  'a2': "armchair bill blackboard blood bus-stop car-park chain crown digital-camera earth elephant email fast-food forest frame lake make-up market mug museum oil path planet plant plate police-station post-office ring road salt screen square stadium storm suit sunflower track traffic-light valley village wave",
  'an-uong': "allergic-to bill boil eat-out fresh fry full ingredient leftovers order snack spicy taste tip vegetarian",
  'cam-xuc': "annoyed bored cheer-up confident confused disappointed embarrassed excited grateful jealous lonely nervous relieved stressed-out upset",
  'di-lai': "crowded delay direction fare gas-station get-lost get-off give-me-a-ride luggage miss-the-bus on-foot one-way passenger shortcut traffic-jam",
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
  'a1/wind': "windy",
  'a2/blackboard': "board",
  'a2/fast-food': "junk food",
  'a2/path': "trail",
  'a2/track': "rail,railroad,railway",
};
/* hết phần máy điền */
export const slug = word => word.toLowerCase().replace(/[^a-z]+/g, '-');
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

// Hình riêng của từng từ, vẽ đúng nghĩa trong câu ví dụ. Từ không có ở đây thì bảng chỉ có từ và nghĩa.
// File nằm ở hinh/tu/<mã chủ đề>/<từ>.webp hoặc hinh/tu/<bậc>/<từ>.webp, nền trong suốt, 320×320. Tên file là từ viết thường, dấu cách đổi thành gạch ngang.
// Mỗi chủ đề chỉ tải khi mở. Bậc có hàng trăm từ nên chỉ tải hình của 5 câu đang đọc. Thêm hình thì chạy npm run hinh, đừng điền tay. Hình đang chờ sửa ghi ở scripts/hinh-cho-sua.txt.
import { twin } from './trung.js';
import { TOPICS, TOPIC_WORDS } from './vocab.js';

/* máy điền: npm run hinh */
/** Những từ đã có hình trong từng chủ đề và từng bậc. */
export const DRAWN = {
  'a1': "actor afraid airport along angry apple apron arm ask autumn awake baby bag ball banana bank baseball basketball bat bath bathroom beach bean bear bed bedroom bee beef behind bell between big bike bird blank block boat bone book bookstore bottle bowl box brain bread bridge bright broken brush bucket build building burger bus butter butterfly button buy cafe cake call camera camp candy cap car card carry cat chair cheese chicken chocolate choose church cinema circle city classroom clean clock closed cloth cloud coach coat coffee cold computer concert cook cookie cool corn couch cow credit-card cup dancing dark desk dictionary different dining-room dirty dish doctor dog doll dollar door dress drink drum dry ear eat egg engineer excited expensive eye factory fairy farm farmer fast fat fever field fill fire first fish fishing flag flower frog front fruit full garbage garden ghost gift give glass glasses gold grape grass grow guitar hair hand happy hat headache healthy heart heavy hide high hill hole horse hospital hot hotel house hungry hurry ice ice-cream interview into island jacket jeans jet jewelry juice key king kitchen kite knife lazy leaf left leg letter library light lily lion listen living-room lonely long love magazine many map meat medicine meeting middle milk money monkey moon mountain mouse mouth movie music musician new newspaper nose note notebook nurse office old open orange order paint palace pants paper park party pay pen pencil phone photo piano picnic picture pig pizza plane pocket pool poor poster potato pray prince princess quiet rabbit radio rain rat read reporter restaurant ribbon rice rich ride river rose ruler sad sailor salad same sandwich school scientist sea second sell sheep shelf ship shirt shoe shop shopping short shower shy sick sing sit skirt slow small smell smile smoke snake snow soccer sorry soup spring stage star station stone street strong student subway sugar summer sun supermarket surprise sweet swimming t-shirt table tall taxi tea teacher telephone temple tennis theater thick thin think ticket tiger tight tired together toilet tomato tooth touch towel tower toy train tree truck turkey turn tv umbrella under vacation vase vegetable volleyball vote waiter walk wall warm watch water wheel wind window winter write writer yogurt young zoo",
  'a2': "across alarm alarm-clock alone among angel argue armchair around astronaut audience badminton bake balcony balloon barber basket battery belt bench bill bite blackboard blanket blood board-game boil bookshelf bored boss bride bug bulb burn bury bus-stop bush businessman calendar camping car-park carrot castle cereal chain chart cheap cheer chef chess chili cleaner climbing clown coin cola colorful comb comic composer confident confused crowd crowded crown cupboard curry cycling dam dentist desert diamond diary digital-camera dinosaur disappointed dizzy double drawer drawing dressed drill drivers-license drugstore duck earring earth earthquake elderly elephant elevator email embarrassing empty enter envelope envy escalator escape euro exercise explore fast-food feather fence few fisherman flood flour fog folder forest fork frame freeze fresh fridge fried garage garlic gate globe glove golf grateful grilled ham handbag headphone highway hiking honey id-card impatient indoor inner jam jelly kit knock lake lamp lemon lemonade lock loose lost magic make-up market medal melon menu mineral-water mirror missing mosque mug museum mushroom napkin nervous next-to noisy oak oil olive-oil omelet onion opposite out-of oven pack pan panic passenger pasta path pea pear pepper perfume petrol-station photographer pill pilot planet plant plate playground police-officer police-station portrait post-office pour printer pull queen racket raincoat raise raw receipt receptionist recycle relax repair ring road roll roof root rope roundabout rugby running sailing salt sandy sauce sausage scarf scissors screen screw seafood search seed sew shampoo shell shine shout similar sink skateboarding skating skiing sleepy slice slide slim smooth snowboarding soap sock soft soft-drink soldier spaceship spill spoon square stadium stair stamp statue steak stomachache storm stove straight string study suit suitcase sunflower sunglasses surfing surprised sweater swimsuit table-tennis tablespoon tap tape third thirsty thunderstorm tidy tie toast toe toothache toothbrush tour-guide tourist toward track traffic-light tram trap travel treasure underwater up valley video-game village violin wallet washing-machine wave weak wedding weigh wet wheelchair whole wide winner wooden wool worried",
  'an-uong': "allergic-to bill boil eat-out fresh fry full ingredient leftovers order snack spicy taste tip vegetarian",
  'b1': "above angle artist blind brick bull cell chase chat click coal cotton count crossing curious cut damaged deliver document drag engine equal face-to-face finger fire-station flat foot frozen graduate grave gym half hidden ice-hockey judge lab laugh lift liquid log measure monitor monster more muscle narrow near onto package pain percent pipe plain platform port pot pound pregnant presentation priest prison protest proud pump push question-mark race remote-control rescue rough round sand satellite server sharp signature sleep slip spider stream stretch summit switch tank taste through tissue tongue twin universe upper van virus wing wire worn",
  'b2': "anchor arch badge barn blade bolt bud cathedral certificate cherry chip cottage crack dawn deep deer dna donate eagle fox goat hard-drive helicopter hood hook hug inside invisible jump laptop laundry martial-art mask massage mill mine nut olive outlet outside parade patch pearl pin pine pitch polish radar rainbow rear relief rocket rocky seal shed shield soil spray stick swing tag tail thread trailer transparent trophy trunk tunnel upside-down vaccine virtual-reality wheat whip wipe wolf x-ray",
  'c1': "bouquet canoe carpenter cavity cloak fossil goose orchard peacock peninsula pigeon recharge snail spacious tailor vertical",
  'c2': "pedestal perch scroll whirlwind",
  'cam-xuc': "annoyed bored cheer-up confident confused disappointed embarrassed excited grateful jealous lonely nervous relieved stressed-out upset",
  'cong-nghe': "addicted-to artificial-intelligence automate back-up connect crash data-breach device out-of-date password privacy replace screen-time update user-friendly",
  'cong-viec': "apply-for busy-with day-off deadline document hire meeting promote resign schedule suggest take-notes work-overtime",
  'di-lai': "crowded delay direction fare gas-station get-lost get-off give-me-a-ride luggage miss-the-bus on-foot one-way passenger shortcut traffic-jam",
  'gia-dinh': "argue-with break-up bring-up childhood close-to divorced engaged extended-family generation-gap in-common keep-in-touch look-up-to make-up nuclear-family relative sibling strict support take-after trust",
  'giao-duc': "assess assignment concentrate-on distance-learning drop-out encourage graduate-from lecture memorize peer-pressure scholarship tuition-fees vocational-training",
  'khoa-hoc': "accurate analyze cause cure discover effect experiment gene gravity invention laboratory measure planet research space-exploration vaccine",
  'moi-truong': "carbon-footprint climate-change deforestation drought eco-friendly emissions endangered-species flood fossil-fuels global-warming habitat pollution protect raise-awareness recycle renewable-energy run-out-of single-use-plastic wildlife",
  'mua-sam': "bargain brand budget cash discount exchange fit fitting-room look-for on-sale receipt refund sold-out try-on waste",
  'nghe-thuat': "applause audition character creative exhibition gallery handmade inspire live-music lyrics masterpiece novel performance plot review sculpture stage talent",
  'nha-o': "appliance balcony blanket decorate deposit do-the-laundry furnished get-rid-of household-chores landlord leak mortgage move-out neighborhood renovate rent spacious tenant tidy-up utility-bills",
  'phap-luat': "arrest break-the-law evidence fine fraud guilty illegal innocent investigate lawyer prevent prison sentence suspect theft victim witness",
  'suc-khoe': "appointment catch-a-cold cough fever get-enough-sleep habit headache healthy hurt injury lose-weight medicine pain recover work-out",
  'thanh-pho': "agriculture community convenient cost-of-living facilities green-space infrastructure livestock migrate noise overcrowded pedestrian public-transport rural rush-hour skyscraper slum suburb urban",
  'the-thao': "beat board-game championship coach draw hang-out keep-fit leisure-time match opponent outdoor record referee spectator sweat teamwork warm-up",
  'tien-bac': "bankrupt competitor contract debt demand entrepreneur expense income inflation invest-in launch loan negotiate profit run-a-business savings tax",
  'truyen-thong': "advertisement audience broadcast censorship comment-on documentary fake-news follower go-viral headline influence journalist subscribe-to",
  'van-hoa': "abroad accommodation book-a-room breathtaking check-in culture-shock diverse festival heritage-site hospitality itinerary off-the-beaten-track peak-season sightseeing souvenir tourist-attraction tradition travel-light",
  'xa-hoi': "aging-population charity citizen debate discrimination election gender-equality government homeless inequality minority poverty unemployment volunteer vote-for",
};
/** Hình dùng chung: file → các từ theo bậc khác cũng dùng hình đó. */
export const SHARED = {
  'a1/actor': "actress",
  'a1/afraid': "fear,frightened,scared",
  'a1/angry': "anger,mad",
  'a1/beach': "seaside",
  'a1/big': "enormous,giant,huge,large,massive",
  'a1/bike': "bicycle",
  'a1/bookstore': "bookshop",
  'a1/burger': "hamburger",
  'a1/cloth': "fabric",
  'a1/cloud': "cloudy",
  'a1/computer': "pc",
  'a1/concert': "perform,performance",
  'a1/cook': "cooking",
  'a1/cookie': "biscuit",
  'a1/couch': "sofa",
  'a1/dancing': "dancer",
  'a1/doctor': "physician",
  'a1/fat': "overweight",
  'a1/fire': "flame",
  'a1/garbage': "trash",
  'a1/happy': "glad,happiness,joy,pleased",
  'a1/healthy': "fit",
  'a1/hurry': "rush",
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
  'a1/pray': "prayer",
  'a1/rain': "rainy",
  'a1/read': "reading",
  'a1/reporter': "journalist",
  'a1/ride': "rider",
  'a1/sad': "unhappy",
  'a1/same': "identical",
  'a1/sea': "ocean",
  'a1/ship': "vessel",
  'a1/shop': "store",
  'a1/sick': "ill",
  'a1/sing': "singer,singing",
  'a1/small': "little,tiny",
  'a1/snow': "snowy",
  'a1/soccer': "football,footballer",
  'a1/stone': "rock",
  'a1/sun': "sunlight,sunny,sunshine",
  'a1/taxi': "cab",
  'a1/teacher': "professor,teach",
  'a1/tired': "fatigue",
  'a1/tv': "television",
  'a1/under': "below,underneath",
  'a1/vacation': "holiday",
  'a1/waiter': "waitress",
  'a1/walk': "walking",
  'a1/wind': "windy",
  'a1/write': "writing",
  'a1/writer': "author",
  'a2/barber': "haircut",
  'a2/blackboard': "board",
  'a2/bookshelf': "bookcase",
  'a2/boss': "manager",
  'a2/bug': "insect",
  'a2/businessman': "businesswoman",
  'a2/crowded': "packed",
  'a2/cupboard': "cabinet",
  'a2/diary': "journal",
  'a2/drawing': "sketch",
  'a2/fast-food': "junk food",
  'a2/fog': "foggy",
  'a2/fridge': "refrigerator",
  'a2/grateful': "thank",
  'a2/highway': "motorway",
  'a2/hiking': "hike",
  'a2/id-card': "id,identity card",
  'a2/next-to': "alongside,beside",
  'a2/noisy': "loud",
  'a2/pasta': "spaghetti",
  'a2/path': "trail",
  'a2/photographer': "photography",
  'a2/police-officer': "police,policeman,policewoman",
  'a2/relax': "relaxed",
  'a2/running': "runner",
  'a2/sailing': "sail",
  'a2/shout': "scream",
  'a2/skiing': "ski",
  'a2/soft-drink': "soda",
  'a2/stove': "cooker",
  'a2/surprised': "shocked",
  'a2/tourist': "sightseeing",
  'a2/track': "rail,railroad,railway",
  'a2/travel': "traveler",
  'a2/wedding': "marry",
  'a2/winner': "champion",
  'a2/worried': "anxious,uneasy,worry",
  'b1/artist': "painter",
  'b1/engine': "motor",
  'b1/grave': "cemetery",
  'b1/lab': "laboratory",
  'b1/near': "nearby",
  'b1/prison': "jail",
  'b1/proud': "pride",
  'b1/sleep': "asleep",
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
/** Từ trong khóa 10 bài dùng chung hình, đã đọc từng cặp: cùng từ và cùng nghĩa. Khác nghĩa thì không nối (book “đặt trước”, grow “trồng”, dry “phơi khô”). */
export const COURSE = { 'tu-dem-mat-dien-7': 'a1/afraid', 'tu-trai-nghiem-6': 'a2/burn', 'tu-ke-hoach-4': 'a2/pack', 'tu-lua-chon-2': 'a2/repair', 'tu-ly-ca-phe-5': 'b1/deliver', 'tu-noi-lai-loi-6': 'a2/worried' };
/** Hình của một từ. Từ theo bậc dùng chung câu ví dụ với từ ở chủ đề thì dùng chung hình. Không có thì trả null. */
export const wordImage = w => own(w.id) ?? (Object.hasOwn(COURSE, w.id ?? '') ? `hinh/tu/${COURSE[w.id]}.webp` : null) ?? ofLevel(w) ?? (TOPIC_WORDS[twin(w.id)]?.en === w.en ? own(twin(w.id)) : null);
/** Tải sẵn hình cả chủ đề để lần sau mất mạng vẫn xem được. */
export const keepImages = topic => (TOPICS.find(t => t.id === topic)?.words ?? []).filter(w => has(topic, w.word)).map(w => { const i = new Image(); i.src = path(topic, w.word); return i; });
/** Hình không tải được (mất mạng mà chưa có sẵn): thẻ coi như từ chưa có hình. Lượt sau tải được thì hiện lại. */
export const missing = new Set();
/** Hình để đặt lên thẻ học. Từ chỉ học bằng câu thì không có hình. */
export const cardImage = w => { const src = w && !w.cloze ? wordImage(w) : null; return src && !missing.has(src) ? src : null; };
/** Từ có hình nhưng hình không tải được. */
export const brokenImage = w => !w.cloze && missing.has(wordImage(w));
let held = [];
/** Tải trước hình của đúng các từ trong lượt đang học. */
export const loadImages = words => { held = [...new Set(words.filter(w => w && !w.cloze).map(wordImage).filter(Boolean))].map(src => { const i = new Image(); i.onload = () => missing.delete(src); i.onerror = () => missing.add(src); i.src = src; return i; }); };

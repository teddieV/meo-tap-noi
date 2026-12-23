// Hình vẽ SVG. Không chứa dữ liệu của người dùng.
export const cat = (mood = 'idle') => `<svg class="cat ${mood}" viewBox="0 0 120 130" aria-hidden="true">
<path class="tail" d="M88 116c28 2 30-24 18-34" fill="none" stroke="#1D1B31" stroke-width="10" stroke-linecap="round"/>
<path d="M32 124c-6-34 4-58 28-58s34 24 28 58z" fill="#1D1B31"/>
<g class="head"><path class="ear l" d="M25 44 27 8 51 27z" fill="#1D1B31"/><path class="ear r" d="M95 44 93 8 69 27z" fill="#1D1B31"/>
<path d="M32 28 33 18 41 25zM88 28 87 18 79 25z" fill="#E58C8A"/>
<ellipse cx="60" cy="48" rx="38" ry="31" fill="#1D1B31"/>
<g class="open"><ellipse cx="45" cy="47" rx="9" ry="10" fill="#F9D65C"/><ellipse cx="75" cy="47" rx="9" ry="10" fill="#F9D65C"/><ellipse class="pupil" cx="45" cy="47" rx="3" ry="8" fill="#1D1B31"/><ellipse class="pupil" cx="75" cy="47" rx="3" ry="8" fill="#1D1B31"/></g>
<path class="smile" d="M36 49q9-11 18 0M66 49q9-11 18 0" fill="none" stroke="#F9D65C" stroke-width="4" stroke-linecap="round"/>
<path d="m56 58h8l-4 5zM60 63v3m0 0q-5 5-9 1m9-1q5 5 9 1" fill="#E58C8A" stroke="#E58C8A" stroke-width="2" stroke-linecap="round"/>
<path d="M8 54l17 3M8 65l17-3M112 54l-17 3M112 65l-17-3" stroke="#8C89A8" stroke-width="1.6" stroke-linecap="round"/></g>
<path d="M44 122q6-6 12 0M64 122q6-6 12 0" fill="none" stroke="#4A4768" stroke-width="2.5" stroke-linecap="round"/></svg>`;

// Đường đi chung cho hai vùng, theo khung 600×640.
export const ROAD = 'M60 632 C90 580 110 575 170 566 S350 575 430 530 S560 440 430 415 S190 420 150 375 S190 290 320 292 S470 280 440 235';
export const STOPS = [0.115, 0.33, 0.545, 0.735, 0.905];

const house = (x, y, s, roof) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h70v44H0z" fill="#FFF6E3"/><path d="M-12 4 14-26h44L82 4z" fill="${roof}"/><path d="M28 14h16v30H28z" fill="#7A4B3A"/><path d="M7 14h13v13H7zM51 14h13v13H51z" fill="#F5B52E"/></g>`;
const palm = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q8-50 2-92" fill="none" stroke="#8A6248" stroke-width="8"/><g class="sway" style="animation-delay:${d}s"><path d="M2-92Q-28-116-52-84-24-98 2-92-30-88-36-56-16-80 2-92 14-130 48-118 18-110 2-92 40-104 54-74 30-90 2-92 26-80 26-54 12-74 2-92" fill="#2E7D5B"/></g></g>`;
const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6-14H6V8H-6z" fill="#4B3B45"/><path d="M0-130 32-78H18L46-36H28L56-8H-56L-28-36H-46L-18-78H-32z" fill="${c}"/></g>`;
const duck = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="swim" style="animation-delay:${d}s"><path d="M-16 0q16 16 32-2l-8 1q-2-8-12-6z" fill="#fff"/><circle cx="-13" cy="-7" r="6" fill="#fff"/><path d="m-19-8-8 3 8 2z" fill="#F08A24"/><circle cx="-14.500" cy="-9" r="1.300" fill="#1D1B31"/></g></g>`;
const road = (edge, fill) => `<path d="${ROAD}" fill="none" stroke="${edge}" stroke-width="42" stroke-linecap="round"/><path class="road" d="${ROAD}" fill="none" stroke="${fill}" stroke-width="32" stroke-linecap="round"/>`;

export const SCENES = {
  lang: `<path d="M0 0h600v640H0z" fill="#BFE3F0"/><circle cx="490" cy="92" r="38" fill="#FFD766"/>
<g class="drift" fill="#fff"><path d="M60 150q4-24 30-20 14-24 38-6 28-2 26 26z"/><path d="M330 128q4-18 22-15 11-18 30-4 20-2 20 19z"/></g>
<path d="M0 226Q90 140 200 200T400 178T600 212V340H0z" fill="#8FC3B5"/><path d="M0 258Q150 210 300 246T600 232V640H0z" fill="#8CBF6B"/>
<path d="M0 330Q170 280 330 330T600 320V640H0z" fill="#79B05B"/><path d="M0 480Q200 440 340 485T600 470V640H0z" fill="#69A24F"/>
<path d="M250 340l70 20M275 332l70 20M300 325l70 20M455 590l110-30M470 605l110-30M485 620l110-30" stroke="#5B9145" stroke-width="5" stroke-linecap="round"/>
${road('#5B9145', '#F6DDA4')}
<path d="M210 498q50-26 100 0t-10 32q-50 14-88 0t-2-32z" fill="#6DB9D6"/><path class="flow" d="M222 512h28m18 9h32" stroke="#D6F0F8" stroke-width="3" stroke-linecap="round" stroke-dasharray="12 8"/>${duck(262, 508, 0)}${duck(292, 520, -2)}
${house(38, 262, .9, '#C8553D')}${house(505, 306, .95, '#B8473A')}${house(232, 212, .6, '#C8553D')}
<g class="smoke" fill="#fff"><circle cx="84" cy="230" r="6"/><circle cx="90" cy="216" r="8"/></g>
${palm(152, 268, .75, 0)}${palm(556, 470, 1.150, -1.5)}${palm(38, 500, 1.050, -.8)}`,
  rung: `<path d="M0 0h600v640H0z" fill="#595D96"/><circle cx="478" cy="112" r="32" fill="#FBEFC4"/><circle cx="492" cy="102" r="28" fill="#595D96"/>
<g fill="#FBEFC4"><circle cx="220" cy="56" r="2.500"/><circle cx="312" cy="110" r="2"/><circle cx="420" cy="48" r="2.500"/><circle cx="540" cy="86" r="2"/><circle cx="40" cy="150" r="2"/></g>
<path d="M0 230 110 128 190 200 300 104 420 214 510 150 600 220V340H0z" fill="#474B80"/>
${[20, 78, 140, 210, 262, 520, 575].map((x, i) => pine(x, 262 + i % 2 * 8, .62, '#2C5563')).join('')}
<path d="M0 258Q150 226 300 250T600 240V640H0z" fill="#357064"/><path d="M0 350Q200 310 360 350T600 335V640H0z" fill="#2E655A"/><path d="M0 500Q200 460 360 500T600 480V640H0z" fill="#285A50"/>
<path d="M600 320Q520 330 520 365T600 400Q640 470 520 640H600z" fill="#6DA8D0"/><path class="flow" d="M588 335q-46 8-40 30t40 30M580 440q0 90-34 180" fill="none" stroke="#CDE7F5" stroke-width="3" stroke-linecap="round" stroke-dasharray="16 14"/>
${road('#21493F', '#E8C98B')}
${pine(48, 480, .95, '#1E4A48')}${pine(268, 382, .55, '#1E4A48')}${pine(318, 510, .6, '#1E4A48')}${pine(56, 330, .75, '#245450')}${pine(556, 300, .6, '#245450')}${pine(300, 640, .7, '#1E4A48')}
<g fill="#FFE07A">${[[90, 400], [250, 470], [360, 380], [470, 590], [210, 610], [520, 260], [330, 220]].map(([x, y], i) => `<circle class="fly" style="animation-delay:-${i * .7}s" cx="${x}" cy="${y}" r="3.500"/>`).join('')}</g>
<g transform="translate(388 188)"><path d="M-14 0q0-30 14-30t14 30q-14 9-28 0z" fill="#7A5A4A"/><circle cx="-6" cy="-18" r="5.500" fill="#fff"/><circle cx="6" cy="-18" r="5.500" fill="#fff"/><circle cx="-6" cy="-18" r="2.500"/><circle cx="6" cy="-18" r="2.500"/><path d="m-2-13 2 4 2-4z" fill="#F08A24"/></g>`,
};
// Dải cảnh đầu trang: chân đồi sát mép dưới, con đường nằm ngay bên dưới (vẽ bằng CSS).
const pic = body => `<svg viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
export const TOPIC_ART = {
  'cong-viec': pic('<path d="M24 20v-6h16v6" fill="none" stroke="#5B3A2C" stroke-width="5" stroke-linejoin="round"/><rect x="6" y="19" width="52" height="36" rx="6" fill="#B8694A"/><path d="M6 34q26 12 52 0v-9a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6z" fill="#8A4A35"/><rect x="28" y="33" width="8" height="10" rx="2" fill="#F5B52E"/>'),
  'mua-sam': pic('<path d="M22 24v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#1F6B4C" stroke-width="4"/><path d="M12 22h40l4 36H8z" fill="#4FA37A"/><path d="M9.300 46h45.400L56 58H8z" fill="#1F6B4C"/><circle cx="22" cy="28" r="2.500" fill="#fff"/><circle cx="42" cy="28" r="2.500" fill="#fff"/>'),
  'an-uong': pic('<path d="M36 30 56 6M42 31 61 12" stroke="#8A6248" stroke-width="3.500" stroke-linecap="round"/><path d="M14 30q2-10 10-8 5-8 13-2 10-2 12 10z" fill="#F6DDA4"/><path d="M20 28q4-6 9 0M32 27q4-5 9 1" fill="none" stroke="#D9A441" stroke-width="2.500" stroke-linecap="round"/><path d="M5 30h54q-1 18-16 24v4H21v-4Q6 48 5 30z" fill="#C8553D"/><path d="M8 40h48" stroke="#FFF6E3" stroke-width="4"/>'),
  'suc-khoe': pic('<path d="M32 57C10 42 5 31 7 21 10 8 26 6 32 18 38 6 54 8 57 21 59 31 54 42 32 57z" fill="#D9604C"/><path d="M8 33h13l5-10 8 19 5-9h17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  'cam-xuc': pic('<path d="M10 28 11 5 26 15zM54 28 53 5 38 15z" fill="#1D1B31"/><ellipse cx="32" cy="35" rx="27" ry="23" fill="#1D1B31"/><path d="M14 35q7-9 14 0M36 35q7-9 14 0" fill="none" stroke="#F9D65C" stroke-width="4" stroke-linecap="round"/><path d="m29 42h6l-3 4zM25 48q4 4 7-1 3 5 7 1" fill="#E58C8A" stroke="#E58C8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  'di-lai': pic('<circle cx="14" cy="48" r="9" fill="#1D1B31"/><circle cx="50" cy="48" r="9" fill="#1D1B31"/><circle cx="14" cy="48" r="3.500" fill="#BFE3F0"/><circle cx="50" cy="48" r="3.500" fill="#BFE3F0"/><path d="M42 16h7l5 27" fill="none" stroke="#54516E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 40q1-13 12-13h13l5 12h7l4-16 7 18-9 5H23q-2-9-10-8z" fill="#3D8FB5"/><path d="M9 25h22q0-6-6-6H13z" fill="#5B3A2C"/>'),
  'giao-duc': pic('<path d="M4 25 32 12l28 13-28 13z" fill="#0E4A44"/><path d="M15 32v14q17 11 34 0V32L32 40z" fill="#2E7D6B"/><path d="M55 27v18" stroke="#F7A813" stroke-width="4" stroke-linecap="round"/><circle cx="55" cy="48" r="4" fill="#F7A813"/>'),
  'cong-nghe': pic('<rect x="10" y="13" width="44" height="30" rx="4" fill="#17282A"/><path d="M14 17h36v22H14z" fill="#BFE0D8"/><path d="M4 45h56l-4 7H8z" fill="#5F7673"/><path d="m27 23-6 5 6 5M37 23l6 5-6 5" fill="none" stroke="#0E4A44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
  'moi-truong': pic('<path d="M54 8Q14 8 12 36q0 16 16 16Q54 50 54 8z" fill="#2E7D6B"/><path d="M8 58Q20 36 42 22" fill="none" stroke="#0E4A44" stroke-width="4" stroke-linecap="round"/>'),
  'gia-dinh': pic('<circle cx="21" cy="19" r="9" fill="#D9532F"/><circle cx="45" cy="22" r="8" fill="#F7A813"/><path d="M6 56V44q0-13 15-13t15 13v12z" fill="#D9532F"/><path d="M36 56V44q0-10 9-10 13 0 13 12v10z" fill="#F7A813"/>'),
  'nha-o': pic('<path d="M12 28h40v28H12z" fill="#F3D9A4"/><path d="M4 30 32 7l28 23-4 5L32 16 8 35z" fill="#D9532F"/><path d="M26 38h12v18H26z" fill="#0E4A44"/>'),
  'the-thao': pic('<circle cx="32" cy="32" r="25" fill="#fff" stroke="#17282A" stroke-width="3"/><path d="m32 21 11 8-4 13H25l-4-13zM32 8v13M43 29l13-4M39 42l8 11M25 42l-8 11M21 29 8 25" fill="#17282A" stroke="#17282A" stroke-width="3" stroke-linejoin="round"/>'),
  'truyen-thong': pic('<path d="M8 26h12l26-14v40L20 40H8z" fill="#D9532F"/><path d="M14 40h10l4 15h-9z" fill="#17282A"/><path d="M52 24q7 8 0 16" fill="none" stroke="#F7A813" stroke-width="4" stroke-linecap="round"/>'),
  'phap-luat': pic('<path d="M32 9v43M18 55h28M10 18h44" stroke="#17282A" stroke-width="4" stroke-linecap="round"/><path d="M4 38 13 19l9 19q-9 9-18 0zM42 38l9-19 9 19q-9 9-18 0z" fill="#F7A813"/>'),
  'tien-bac': pic('<ellipse cx="26" cy="49" rx="20" ry="8" fill="#C27E05"/><ellipse cx="26" cy="43" rx="20" ry="8" fill="#F7A813"/><ellipse cx="26" cy="36" rx="20" ry="8" fill="#C27E05"/><ellipse cx="26" cy="30" rx="20" ry="8" fill="#F7A813"/><path d="m34 18 10-9 14 3M58 12l-3 12" fill="none" stroke="#2E7D6B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  'khoa-hoc': pic('<path d="M25 8v18L9 50q-3 7 5 7h36q8 0 5-7L39 26V8z" fill="#D6EAE4"/><path d="M18 38 9 50q-3 7 5 7h36q8 0 5-7l-9-12z" fill="#D9532F"/><path d="M22 8h20" stroke="#17282A" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="47" r="3" fill="#fff"/><circle cx="38" cy="44" r="2" fill="#fff"/>'),
  'van-hoa': pic('<path d="M32 4v8M32 50v10" stroke="#17282A" stroke-width="3"/><path d="M22 12h20v5H22zM22 45h20v5H22z" fill="#F7A813"/><path d="M20 17h24q12 14 0 28H20Q8 31 20 17z" fill="#D9532F"/><path d="M27 17q-7 14 0 28M37 17q7 14 0 28" fill="none" stroke="#F7A813" stroke-width="2.5"/>'),
  'thanh-pho': pic('<path d="M6 28h16v28H6zM42 22h16v34H42z" fill="#2E7D6B"/><path d="M20 8h24v48H20z" fill="#0E4A44"/><path d="M26 15h5v5h-5zM34 15h5v5h-5zM26 25h5v5h-5zM34 25h5v5h-5zM26 35h5v5h-5zM34 35h5v5h-5zM49 29h4v4h-4zM49 38h4v4h-4zM11 35h4v4h-4zM11 44h4v4h-4z" fill="#F7C45B"/>'),
  'nghe-thuat': pic('<path d="M32 8C15 8 5 19 5 32s11 24 24 24c8 0 3-9 8-12s21 3 21-12C58 17 47 8 32 8z" fill="#F3D9A4"/><circle cx="19" cy="27" r="5" fill="#D9532F"/><circle cx="32" cy="19" r="5" fill="#2E7D6B"/><circle cx="46" cy="27" r="5" fill="#F7A813"/><circle cx="19" cy="41" r="5" fill="#17282A"/>'),
  'xa-hoi': pic('<path d="M6 24 32 8l26 16v4H6z" fill="#0E4A44"/><path d="M11 31h7v18h-7zM23 31h7v18h-7zM34 31h7v18h-7zM46 31h7v18h-7z" fill="#2E7D6B"/><path d="M5 51h54v6H5z" fill="#0E4A44"/>'),
};
export const ICON = {
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" fill-rule="evenodd"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const word = (x, y, w, fill, ink, text, sub, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><rect width="${w}" height="50" rx="7" fill="${fill}"/><text x="${w / 2}" y="29" text-anchor="middle" font-size="19" font-weight="800" fill="${ink}">${text}</text><text x="${w / 2}" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="${ink}">${sub}</text></g>`;
const at = (x, y, size, body) => `<svg x="${x}" y="${y}" width="${size}" height="${size * 130 / 120}">${body}</svg>`;
const flash = (x, y, tilt, topic, text) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><rect width="92" height="120" rx="9" fill="#fff"/><svg x="21" y="16" width="50" height="50">${TOPIC_ART[topic]}</svg><text x="46" y="94" text-anchor="middle" font-size="14" font-weight="800" fill="#17282A">${text}</text></g>`;
const scene = body => `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;
/** Hình trên ba thẻ ở trang chính. */
export const HOME_ART = {
  grammar: scene(`${at(212, 38, 72, cat())}${word(30, 114, 84, '#F7A813', '#17282A', 'She', 'chủ ngữ')}${word(120, 114, 92, '#fff', '#17282A', 'reads', 'động từ')}${word(218, 114, 112, '#D9532F', '#fff', 'a book', 'tân ngữ')}<path d="M0 164h360v26H0z" fill="#0A3833"/>`),
  topics: scene(`${flash(38, 62, -9, 'mua-sam', 'receipt')}${flash(228, 48, 9, 'moi-truong', 'habitat')}${flash(134, 40, 0, 'cong-nghe', 'device')}`),
  levels: scene(`${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((l, i) => `<path d="M${18 + i * 54} ${158 - i * 17}h54V190h-54z" fill="${i % 2 ? '#FFF1E4' : '#FFDCC2'}"/><text x="${45 + i * 54}" y="${180 - i * 17}" text-anchor="middle" font-size="17" font-weight="800" fill="#7A2410">${l}</text>`).join('')}${at(182, 38, 54, cat())}`),
};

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
export const ICON = {
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" fill-rule="evenodd"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

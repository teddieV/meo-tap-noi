// Cảnh trong truyện, khung 1600×900. Phần chính nằm giữa để màn hình dọc vẫn thấy đủ.
import { cat } from './art.js';

/** Mực, mèo đen của Mai. */
const meo = (x, y, w, mood) => '<g filter="url(#giay)">' + cat(mood).replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * 130 / 120}" `) + '</g>';
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const PAPER = '<filter id="giay" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#1A1020" flood-opacity=".42"/></filter>';
const glow = (id, c) => `<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;

const TIME = {
  sang: { wall: '#7C7391', low: '#665F7E', a: '#F0A884', b: '#FBDDB4', city: '#9A7488', near: '#6C5873', frame: '#4A4260', desk: '#8A5A4B', edge: '#6B4239', lit: '#FFE3A6', curtain: '#A78FA0', sun: '#FFF1CF' },
  ngay: { wall: '#C9D3CB', low: '#B2C0B7', a: '#8FC4D6', b: '#DCEFEA', city: '#A5BCC0', near: '#7E9CA2', frame: '#F4F1E8', desk: '#B07A58', edge: '#8C5C40', lit: '#E9F2F2', curtain: '#E8E2D2', sun: '#FFFFFF' },
  toi: { wall: '#33365C', low: '#2A2C4D', a: '#11142C', b: '#2C3160', city: '#1E2246', near: '#171A38', frame: '#20223F', desk: '#6B4639', edge: '#4E3029', lit: '#F7C765', curtain: '#454978', sun: '#F3E7BF' },
};
// Dãy nhà ống nhìn qua cửa sổ
const HOUSES = [[470, 330, 70], [540, 280, 54], [594, 345, 82], [676, 250, 60], [736, 310, 74], [810, 270, 52], [862, 335, 88], [950, 290, 64], [1014, 320, 80]];
const skyline = t => HOUSES.map(([x, y, w], i) => `<path d="M${x} ${y}h${w}v240h-${w}z" fill="${i % 2 ? t.city : t.near}"/>${i % 3 === 0 ? `<path d="M${x + w * .3} ${y}v-22h${w * .4}v22z" fill="${t.near}"/>` : ''}${[0, 1, 2].map(r => `<path d="M${x + 12} ${y + 22 + r * 44}h${w * .24}v20h-${w * .24}zM${x + w * .58} ${y + 22 + r * 44}h${w * .24}v20h-${w * .24}z" fill="${t.lit}" opacity="${(i * 3 + r * 5) % 4 ? .28 : .95}"/>`).join('')}`).join('');

const line = (d, w = 6, c = '#3A2430') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Mắt và miệng của Mai theo tâm trạng. */
const eye = (x, py = 0) => `<circle cx="${x}" cy="-14" r="21" fill="#D9A03A"/><circle cx="${x}" cy="-14" r="16" fill="#F2CB6B"/><ellipse cx="${x}" cy="${-14 + py}" rx="7" ry="13" fill="#1D1B31"/><circle cx="${x + 5}" cy="${-20 + py}" r="4" fill="#fff"/>`;
const face = mood => ({
  cuoi: line('M-52-10q17-20 34 0M18-10q17-20 34 0', 7) + '<path d="M-13 23q13 5 26 0q-2 19-13 19t-13-19z" fill="#8E261C"/>',
  met: line('M-52-14q17 12 34 0M18-14q17 12 34 0', 7) + line('M-11 30q11-9 22 0', 5),
  hoang: eye(-35, -3) + eye(35, -3) + '<ellipse cx="0" cy="31" rx="8" ry="10" fill="#8E261C"/>',
}[mood] ?? eye(-35) + eye(35) + line('M-13 22q6 9 13 0q7 9 13 0', 5));
/** Mai là mèo tam thể đeo nơ, nhìn thẳng, từ ngực trở lên. */
const mai = (x, y, mood, shirt = '#C96A4A') => `<g transform="translate(${x} ${y})"><g filter="url(#giay)"><path d="M-104 190q0-92 58-112l46-8 46 8q58 20 58 112z" fill="${shirt}"/><path d="M-34 70q34 40 68 0l10 14q-44 44-88 0z" fill="#FCF5E4"/></g>
<g filter="url(#giay)"><path d="M-84-6-90-104-34-66Q0-76 34-66L90-104 84-6Q88 62 0 62T-84-6z" fill="#FBF1DC"/><path d="M-84-6-90-104-34-66q10 22-4 34-24 0-32 34z" fill="#2D2B3A"/><path d="M84-6 90-104 34-66q-6 22 6 30 26 0 34 36z" fill="#E08A3E"/>
<path d="M-78-58-80-86-50-66zM78-58 80-86 50-66z" fill="#E07F78"/><path d="M-8-66h6l-1 20zM10-66h6l-9 20zM-24-64h6l7 18z" fill="#E2D3B8"/></g>
<ellipse cx="0" cy="22" rx="27" ry="18" fill="#FFFAF0"/>${face(mood)}<path d="M-9 8H9L0 18z" fill="#E8827B"/>
${line('M-46 18-98 10M-46 26-98 32M46 18 98 10M46 26 98 32', 2.5, '#8A7A66')}<g filter="url(#giay)"><path d="M58-84 30-100v32zM58-84l28-16v32z" fill="#C9402E"/><circle cx="58" cy="-84" r="8" fill="#F0B840"/></g></g>`;

const plant = (x, y, c) => `<g filter="url(#giay)" transform="translate(${x} ${y})"><path d="M0 0C-8-70-60-90-84-86-72-50-40-14 0 0zM0 0C4-90 48-130 78-130 80-80 44-20 0 0zM0 0C-22-90-16-150 0-172 24-130 20-60 0 0z" fill="${c}"/><path d="M-34-6h68l-9 66h-50z" fill="#B5654A"/></g>`;

/** Phòng của Mai. */
function room(time, { mood, laptop, meoAt = 'ban', meoMood } = {}) {
  const t = TIME[time], night = time === 'toi';
  return `<defs>${PAPER}${grad('troi', t.a, t.b)}${glow('den', '#FFCF7A')}</defs><path d="M0 0h1600v900H0z" fill="${t.wall}"/><path d="M0 660h1600v240H0z" fill="${t.low}"/>
<path d="M470 70h624v440H470z" fill="url(#troi)"/><circle cx="${night ? 960 : 640}" cy="${night ? 150 : 210}" r="${night ? 26 : 44}" fill="${t.sun}"/><svg x="470" y="70" width="624" height="440" viewBox="470 70 624 440">${skyline(t)}<path d="M470 206q300 60 624-20M470 222q320 66 624-24" fill="none" stroke="${t.near}" stroke-width="3"/></svg>
<path d="M470 70h624v440H470zM782 70v440" fill="none" stroke="${t.frame}" stroke-width="18"/><path d="M440 508h684v20H440z" fill="${t.frame}"/>
<path d="M400 44h764" stroke="${t.frame}" stroke-width="10" stroke-linecap="round"/><path filter="url(#giay)" d="M412 44h110q-6 250-46 480h-64zM1152 44h-110q6 250 46 480h64z" fill="${t.curtain}"/>
<path d="M1230 250h270v14h-270zM1230 420h270v14h-270z" fill="${t.edge}"/>${[[1246, 92, '#C96A4A'], [1272, 110, '#3E7C74'], [1298, 84, '#E0B354'], [1326, 104, '#7A6A9C'], [1354, 96, '#C9D3CB']].map(([x, h, c]) => `<path d="M${x} ${250 - h}h22v${h}h-22z" fill="${c}"/>`).join('')}${plant(1440, 192, '#3F7A5E')}
<path d="M1250 330h90v90h-90z" fill="${t.frame}"/><path d="M1262 342h66v66h-66z" fill="url(#troi)"/>${plant(210, 700, '#35694F')}
<path d="M330 0v150" stroke="${t.frame}" stroke-width="5"/><path d="M270 206q4-58 60-58t60 58z" fill="#D98A3D"/>${night ? '<circle class="lamp" cx="330" cy="230" r="330" fill="url(#den)"/>' : ''}
${mai(780, 420, mood, night ? '#7F86B8' : '#C96A4A')}
<g filter="url(#giay)"><path d="M360 596h900v34H360z" fill="${t.desk}"/><path d="M360 630h900v14H360zM400 644h30v256h-30zM1190 644h30v256h-30z" fill="${t.edge}"/></g>
${laptop ? '<path d="M670 470h230l14 126H656z" fill="#DADDE3"/><circle cx="785" cy="530" r="11" fill="#B4B9C4"/><path d="M640 590h290v10H640z" fill="#A4A9B5"/>' : '<path d="M700 524h54v72h-54z" fill="#8C97A8"/><path d="M694 524h66l-10-22h-46zM754 536q24 4 16 40" fill="#6E788A" stroke="#6E788A" stroke-width="6"/>'}
<path d="M560 548h50v48h-50z" fill="#F4F1E8"/><path d="M610 556q22 0 20 16t-22 14" fill="none" stroke="#F4F1E8" stroke-width="8"/><path class="steam" d="M575 536q-10-16 0-30t0-28M595 536q-10-16 0-30t0-28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
${meoAt === 'may' ? meo(708, 378, 150, meoMood) : meo(985, 446, 146, meoMood)}`;
}

/** Bờ hồ, Mai và Mực nhìn từ sau lưng. */
const lake = () => `<defs>${PAPER}${grad('troi', '#9CCBD3', '#E6F0E2')}${grad('nuoc', '#7FB2B6', '#4F8A93')}</defs><path d="M0 0h1600v900H0z" fill="url(#troi)"/>
${HOUSES.concat([[200, 330, 90], [320, 300, 70], [1130, 310, 90], [1260, 340, 70], [1390, 300, 90]]).map(([x, y, w]) => `<path d="M${x} ${y - 60}h${w}v200h-${w}z" fill="#AFC9C8"/>`).join('')}
<path d="M0 372q90-70 190-30 80-80 200-20 110-70 210 0 120-60 230 0 90-70 210-10 110-60 220 4 90-60 180-10 90-40 160 0v90H0z" fill="#5E9478"/><path d="M0 396q200-50 400-10t420-6 400 4 380-6v60H0z" fill="#467B64"/>
<path d="M0 420h1600v330H0z" fill="url(#nuoc)"/><g class="ripple" stroke="#CFE6E3" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M250 480h120M430 520h70M640 470h90M930 500h140M1180 540h90M1330 480h110M560 560h110M1010 600h80"/></g>
<path d="M0 690q800-60 1600 0v210H0z" fill="#C9B58C"/><path d="M0 690q800-60 1600 0v18q-800-60-1600 0z" fill="#8E7B58"/>
<path d="M1310 900C1290 640 1340 420 1250 0h110c20 300-10 600 40 900z" fill="#5A4437"/><path d="M1000 0q40 90 130 70 60 90 170 40 110 80 190-10 60 30 110 0V0z" fill="#3C6E55"/><path d="M1040 60q-10 120-30 200M1110 80q10 110-10 220M1190 90q10 110 0 190" stroke="#4B8266" stroke-width="7" fill="none" stroke-linecap="round"/>
<g filter="url(#giay)"><path d="M650 760q-6-136 70-156l24-8h52l24 8q76 20 70 156z" fill="#C96A4A"/><path class="tail" d="M862 742q74-6 62-86" fill="none" stroke="#2D2B3A" stroke-width="20" stroke-linecap="round"/></g>
<g filter="url(#giay)"><path d="M684 540 678 432 736 474Q770 464 804 474L862 432 856 540Q860 622 770 622T684 540z" fill="#FBF1DC"/><path d="M684 540 678 432 736 474q16 60-22 104-28-12-30-38z" fill="#2D2B3A"/><path d="M856 540 862 432 804 474q-12 40 14 70 22 6 38-4z" fill="#E08A3E"/></g><g filter="url(#giay)"><path d="M830 458 804 443v30zM830 458l26-15v30z" fill="#C9402E"/><circle cx="830" cy="458" r="7" fill="#F0B840"/></g>
<path d="M480 660h600v26H480zM480 706h600v26H480z" fill="#7A5140"/><path d="M520 650h22v190h-22zM1018 650h22v190h-22z" fill="#5A3A2E"/>
<g filter="url(#giay)" transform="translate(960 540)"><path d="M-46 122q-12-92 46-92t46 92z" fill="#1D1B31"/><path d="M-40 26-38-30-14-10h28L38-30 40 26q-40 34-80 0z" fill="#1D1B31"/><path class="tail" d="M36 112q60 0 54-52" fill="none" stroke="#1D1B31" stroke-width="13" stroke-linecap="round"/></g>`;

/** Chợ gần nhà lúc chiều. */
const market = ({ mood, meoMood }) => `<defs>${PAPER}${grad('troi', '#F3C68F', '#F9E3BE')}</defs><path d="M0 0h1600v900H0z" fill="url(#troi)"/>
${[[60, 90, 200, '#D9A66C'], [260, 30, 170, '#8DA79A'], [430, 130, 210, '#E0BE86'], [640, 60, 180, '#C98466'], [820, 120, 190, '#A9B79C'], [1010, 40, 180, '#DDB077'], [1190, 110, 200, '#9A8CA3'], [1390, 60, 210, '#D2946B']].map(([x, y, w, c], i) => `<path d="M${x} ${y}h${w}v600h-${w}z" fill="${c}"/>${[0, 1].map(r => `<path d="M${x + w * .16} ${y + 50 + r * 130}h${w * .28}v74h-${w * .28}zM${x + w * .56} ${y + 50 + r * 130}h${w * .28}v74h-${w * .28}z" fill="#5C4A58"/><path d="M${x + w * .1} ${y + 126 + r * 130}h${w * .8}v8h-${w * .8}z" fill="#00000026"/>`).join('')}${i % 2 ? `<path d="M${x + w * .3} ${y}v-26h${w * .4}v26z" fill="${c}"/>` : ''}`).join('')}
<path d="M0 60q800 90 1600-10M0 84q820 90 1600-6" fill="none" stroke="#4B3D4C" stroke-width="4"/>
<path d="M0 640h1600v260H0z" fill="#8F7F7B"/><path d="M0 640h1600v16H0z" fill="#6F605F"/>
<g filter="url(#giay)"><path d="M300 420h360v26H300z" fill="#5A3A2E"/><path d="M310 446h14v220h-14zM634 446h14v220h-14z" fill="#5A3A2E"/><path d="M280 330h400l24 96H256z" fill="#F4F1E8"/>${[0, 2, 4].map(i => `<path d="M${280 + i * 67} 330h67l${-8 + i * 4} 96h-75z" fill="#3E7C74"/>`).join('')}
<path d="M290 580h380v90H290z" fill="#9A6A4C"/><path d="M290 560h380v24H290z" fill="#DDE8EA"/>${[330, 420, 510, 600].map(x => `<path d="M${x - 34} 562q30-30 62-6l18-14v34l-18-10q-32 18-62-4z" fill="#7D9FB0"/><circle cx="${x - 18}" cy="558" r="3" fill="#22314A"/>`).join('')}</g>
<g filter="url(#giay)"><path d="M970 420h400l24 90H946z" fill="#F4F1E8"/>${[0, 2, 4].map(i => `<path d="M${970 + i * 67} 420h67l${-8 + i * 4} 90h-75z" fill="#C96A4A"/>`).join('')}<path d="M980 510h14v170h-14zM1346 510h14v170h-14z" fill="#5A3A2E"/><path d="M970 610h400v80H970z" fill="#9A6A4C"/>${[1000, 1040, 1080, 1130, 1170, 1210, 1260, 1300, 1340].map((x, i) => `<circle cx="${x}" cy="604" r="22" fill="${['#D9573F', '#E3A33B', '#5E9455'][Math.floor(i / 3)]}"/>`).join('')}</g>
${mai(800, 450, mood)}${meo(890, 500, 130, meoMood)}<path d="M640 610q0 150 40 160h240q40-10 40-160z" fill="#B98A52"/><path d="M640 610h320v22H640z" fill="#94693A"/><path d="M660 660h280M668 704h264" stroke="#94693A" stroke-width="6"/>`;

const draw = { phong: s => room(s.time, s), ho: lake, cho: market };
export const picture = s => `<svg class="picture" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw[s.at](s)}</svg>`;

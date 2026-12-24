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

export const ICON = {
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" fill-rule="evenodd"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

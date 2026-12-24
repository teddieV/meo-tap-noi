// Trang chính chuyển động. Ảnh tĩnh hiện trước, các lớp nhỏ tải sau rồi đặt chồng lên đúng chỗ. Lúc đứng yên không khác ảnh tĩnh.
// Mỗi lớp: trái, trên, rộng, cao, tính bằng % của cảnh. goc là chỗ xoay. Số do thiet-ke/nguon/ghep-lop.py tính.
const KHUNG = {
  tall: {
    nen: [0, 0, 100, 93.636], den1: [0, 0, 6.875, 42.045], den2: [64.875, 0, 12.625, 42.841], den3: [78.125, 0, 8.25, 30.455],
    duoi: [50.375, 58.295, 17.25, 20], than: [49.75, 59.773, 10.5, 19.318], tai: [49.75, 43.977, 8.75, 13.409], co1: [0, 75.568, 39, 16.705],
    co2: [35.625, 75.455, 30.5, 17.045], co3: [63.125, 75.114, 36.875, 17.386], nham: [37.375, 51.023, 19.5, 9.205], cuoi: [37.375, 51.023, 19.625, 11.25],
    toi: [5.25, 58.182, 88.125, 17.955],
    goc: { co: 92.2, meo: [33.8, 44.3, 26, 34.5], duoi: [55.25, 77.6], tai: [54.22, 56.25], den: [0.94, 71.25, 82.44] },
  },
  wide: {
    nen: [0, 0, 100, 100], den1: [1.312, 0, 7.375, 39.419], den2: [46.25, 0, 8.25, 40.581], den3: [55.75, 0, 5.375, 23.721],
    duoi: [36.5, 61.512, 10.938, 26.512], than: [36.188, 79.07, 5.125, 9.767], tai: [35.688, 42.442, 5.5, 17.558], co1: [0, 84.651, 24.438, 15.349],
    co2: [25.312, 84.186, 32.625, 15.814], co3: [54.562, 84.186, 45.312, 15.814], nham: [27.625, 52.093, 12.312, 11.744], cuoi: [27.625, 52.093, 12.438, 14.535],
    toi: [8.562, 61.512, 58.938, 22.791],
    goc: { co: 106, meo: [25.2, 42.7, 17, 46.3], duoi: [39.69, 87.37], tai: [38.43, 58.84], den: [4.69, 50.34, 58.44] },
  },
};
const LOP = ['nen', 'toi', 'den1', 'den2', 'den3', 'duoi', 'than', 'tai', 'nham', 'cuoi', 'co1', 'co2', 'co3'];
const SIZE = { tall: [800, 880], wide: [1600, 860] };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width:560px)');
let clean = null;
const wait = ms => new Promise(r => setTimeout(r, ms));
/** Chỗ xoay tính theo khung của lớp. */
function origin(name, [x, y, w, h], goc) {
  const at = (px, py) => `${(px - x) / w * 100}% ${(py - y) / h * 100}%`;
  if (name.startsWith('den')) return at(goc.den[name[3] - 1], 0);
  if (name.startsWith('co')) return at(x, goc.co);
  return goc[name] ? at(...goc[name]) : '';
}
/** Gọi sau khi vẽ trang chính. Tự dừng khi rời trang, cuộn qua, ẩn tab hoặc bật giảm chuyển động. */
export function wakeVillage() {
  clean?.(); clean = null;
  const box = document.querySelector('.lang .khung'), still = box?.querySelector('img');
  if (!still) return;
  let scene = null, fit = null, timers = [], seen = true, turn = 0;
  const alive = () => box.isConnected, later = (f, ms) => timers.push(setTimeout(f, ms));
  const drop = () => { turn++; timers.forEach(clearTimeout); timers = []; scene?.remove(); scene = fit = null; };
  const awake = () => scene && seen && !document.hidden;
  const pause = () => scene?.classList.toggle('ngung', !awake());
  async function build() {
    drop(); if (calm.matches) return;
    const mine = turn, set = narrow.matches ? 'tall' : 'wide', khung = KHUNG[set], part = {}, [W, H] = SIZE[set];
    // Đặt lớp đúng điểm ảnh gốc rồi thu cả cảnh một lần, nên không lớp nào bị làm tròn lệch
    const px = ([x, y, w, h]) => Object.fromEntries([['left', x * W], ['top', y * H], ['width', w * W], ['height', h * H]].map(([k, v]) => [k, `${Math.round(v / 100)}px`]));
    // Nhường cho chữ, nút và ảnh tĩnh xong trước
    if (!still.complete) await new Promise(r => { still.addEventListener('load', r, { once: true }); still.addEventListener('error', r, { once: true }); });
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
    await wait(400); if (mine !== turn || !alive() || !still.naturalWidth) return;
    const kept = navigator.serviceWorker?.controller, next = document.createElement('div'); next.className = `canh-dong ${set}`; next.setAttribute('aria-hidden', 'true');
    for (const name of LOP) {
      const f = khung[name], i = part[name] = document.createElement('img');
      Object.assign(i, { src: `hinh/dong/${set}-${name}.webp`, alt: '', className: `l-${name}`, decoding: 'async', fetchPriority: 'low', draggable: false });
      Object.assign(i.style, { ...px(f), transformOrigin: origin(name, f, khung.goc) });
      next.append(i);
    }
    // Thiếu một lớp thì thôi, để nguyên ảnh tĩnh
    try { await Promise.all(Object.values(part).map(i => i.decode())); } catch { return; }
    if (mine !== turn || !alive()) return;
    // Lần mở đầu tiên: các lớp tải trước khi app kịp lưu sẵn thì lưu lại, để lúc mất mạng vẫn có
    if (!kept && navigator.serviceWorker?.controller) for (const i of Object.values(part)) fetch(i.src).catch(() => {});
    scene = next; box.append(scene); pause(); fit = () => {
      const a = still.getBoundingClientRect(), b = box.getBoundingClientRect(), k = Math.max(a.width / W, a.height / H);
      next.style.transform = `translate(${a.left - b.left + (a.width - W * k) / 2}px, ${a.bottom - b.top - H * k}px) scale(${k})`;
    }; fit();
    const flash = (name, ms) => { part[name].classList.add('hien'); later(() => part[name].classList.remove('hien'), ms); };
    const often = (f, from, to) => { const go = () => later(() => { if (!alive()) return clean?.(); if (awake()) f(); go(); }, from + Math.random() * (to - from)); go(); };
    often(() => flash('nham', 140), 5000, 9000);
    often(() => { part.tai.classList.remove('venh'); void part.tai.offsetWidth; part.tai.classList.add('venh'); }, 9000, 17000);
    // Bấm vào mèo thì mèo cười
    const pet = document.createElement('div');
    pet.className = 'vuot'; Object.assign(pet.style, px(khung.goc.meo));
    pet.addEventListener('click', () => { part.cuoi.classList.add('hien'); clearTimeout(pet.t); pet.t = setTimeout(() => part.cuoi.classList.remove('hien'), 1400); });
    scene.append(pet);
  }
  const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; pause(); }); eye.observe(box);
  const size = new ResizeObserver(() => fit?.()); size.observe(still);
  document.addEventListener('visibilitychange', pause); calm.addEventListener('change', build); narrow.addEventListener('change', build);
  clean = () => { drop(); eye.disconnect(); size.disconnect(); document.removeEventListener('visibilitychange', pause); calm.removeEventListener('change', build); narrow.removeEventListener('change', build); };
  build();
}
/** Các ảnh lớp đang dùng, để lưu sẵn cho lúc mất mạng. */
export const layerImages = () => [...document.querySelectorAll('.lang .canh-dong img')].map(i => i.src);

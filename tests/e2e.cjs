// Chạy trọn đường học trên trình duyệt với micro và giọng đọc giả lập. SHOTS=<thư mục> để lưu ảnh.
const { chromium } = require('playwright'); const assert = require('node:assert/strict');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] || 'text/plain' }); r.end(e ? '' : d); }); });
const fake = mode => {
  window.__say = ''; window.__log = [];
  const voice = { lang: 'en-US', name: 'Thử', voiceURI: 'thu', localService: true }, online = { ...voice, name: 'Mạng', voiceURI: 'mang', localService: false };
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => mode === 'novoice' ? [{ lang: 'vi-VN', name: 'vi', voiceURI: 'vi' }] : [online, voice], cancel() { __log.push('cancel'); }, speak(u) { __log.push('say:' + u.text); if (!u.voice.localService) throw new Error('không được tự dùng giọng trực tuyến'); setTimeout(() => u.onend(), 20); }, addEventListener() {} } });
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  window.SpeechRecognition = window.webkitSpeechRecognition = mode === 'nomic' ? undefined : class {
    start() { this.t = setTimeout(() => { if (mode === 'denied') this.onerror({ error: 'not-allowed' }); else if (window.__say) { const a = [{ transcript: 'zzz' }, { transcript: window.__say }]; a.isFinal = true; this.onresult({ results: [a] }); } if (window.__say !== 'WAIT') this.onend(); }, 20); }
    stop() { this.onend(); } abort() { clearTimeout(this.t); __log.push('abort'); this.onend(); }
  };
};
(async () => {
  await new Promise(r => server.listen(0, r)); const url = `http://localhost:${server.address().port}/`;
  const { LESSONS } = await import('../js/lessons.js'); const { plain } = await import('../js/text.js');
  const b = await chromium.launch(), errors = [], shots = process.env.SHOTS;
  const open = async (mode, size, hash = '') => {
    const c = await b.newContext({ viewport: size, ...(mode === 'calm' ? { reducedMotion: 'reduce' } : {}) }); c.setDefaultTimeout(6000); const p = await c.newPage();
    p.on('request', q => { if (!q.url().startsWith(url) && !q.url().startsWith('blob:')) errors.push('gọi ra ngoài: ' + q.url()); }); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
    await p.addInitScript(fake, mode); await p.goto(url + hash); return p;
  };
  const shot = async (p, n) => { if (shots) await p.screenshot({ path: `${shots}/${n}.png` }); };
  const fits = async (p, n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang: ' + n);
  const st = p => p.evaluate(() => JSON.parse(localStorage.getItem('meo-tap-noi')));
  const tap = (p, name) => p.getByRole('button', { name, exact: true }).click();
  const phone = { width: 390, height: 844 }, desk = { width: 1366, height: 768 };

  // 1. Điện thoại, có micro: trọn bài đầu
  const full = async () => {
  let p = await open('ok', phone); await shot(p, 'chao'); await tap(p, 'Bỏ qua'); await p.waitForTimeout(200); await shot(p, 'ban-do-dt'); await fits(p, 'bản đồ');
  await p.getByRole('link', { name: 'Học bài tiếp' }).click(); await tap(p, 'Bật micro');
  const L = LESSONS[0];
  for (let s = 0; s < 3; s++) for (let i = 0; i < 5; i++) {
    const miss = s === 1 && i === 1; // một câu nói sai ở bước che chữ
    if (s === 0 && i === 0) await shot(p, 'nhai');
    if (s === 1) assert.equal(await p.locator('p.en').count(), 0, 'bước che chữ không được lộ câu');
    if (s === 1 && i === 0) await shot(p, 'che-chu');
    if (s === 2 && i === 0) { await p.locator('.own input').fill('Mai'); await shot(p, 'cau-cua-ban'); }
    await p.evaluate(t => { window.__say = t; }, miss ? "I'm from Hue" : plain(L.phrases[i].en));
    await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.locator('.verdict').waitFor();
    if (miss) { await shot(p, 'sai'); assert.ok(await p.locator('.miss').count() > 0); }
    await fits(p, `bước ${s + 1} câu ${i + 1}`);
    if (s === 1 && i === 2) { await p.reload(); assert.ok((await p.locator('.guide').innerText()).includes('3/5'), 'mở lại phải đúng chỗ'); await p.evaluate(t => { window.__say = t; }, plain(L.phrases[i].en)); await p.getByRole('button', { name: 'Bấm để nói' }).click(); }
    await tap(p, 'Tiếp');
  }
  for (let i = 0; i < 2; i++) {
    await p.evaluate(t => { window.__say = t; }, i ? 'I do not know' : L.questions[0].sample);
    await p.waitForTimeout(350); assert.equal(await p.getByText(L.questions[i].en, { exact: true }).isVisible(), false);
    await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.locator('.verdict').waitFor();
    assert.equal(await p.getByRole('button', { name: 'Xem chữ' }).count(), 0);
    if (!i) { await shot(p, 'cau-hoi'); assert.ok(await p.getByText('Bạn đã dùng được').isVisible()); }
    await tap(p, i ? 'Còn lúng túng' : 'Ổn rồi');
  }
  await p.getByRole('heading', { name: /Xong bài/ }).waitFor(); await shot(p, 'xong');
  let s = await st(p); assert.deepEqual(s.done, [L.id]); assert.equal(Object.keys(s.cards).length, 5); assert.equal(s.cards['gioi-thieu-2'].lapses, 1); assert.equal(s.mine['gioi-thieu-1'][0], 'Mai');
  await p.getByRole('link', { name: 'Về bản đồ' }).click(); await p.waitForTimeout(2200); assert.equal(await p.locator('.stop.done').count(), 1); await shot(p, 'meo-di');
  await p.getByRole('link', { name: 'Kho câu' }).click(); await p.getByRole('searchbox').fill('dang tim'); assert.equal(await p.locator('.bank li').count(), 1); await shot(p, 'kho');
  // Back khi đang nghe: micro phải tắt
  await p.getByRole('link', { name: 'Nói lại' }).click(); await p.evaluate(() => { window.__say = 'WAIT'; window.__log.length = 0; }); await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.goBack(); await p.getByRole('searchbox').waitFor();
  assert.ok((await p.evaluate(() => window.__log)).includes('abort'));
  // Xuất, nhập hỏng, nhập lại
  await p.goto(url + '#/caidat'); await shot(p, 'cai-dat'); await fits(p, 'cài đặt');
  const [dl] = await Promise.all([p.waitForEvent('download'), tap(p, 'Lưu file tiến độ')]); const file = await dl.path(), before = await st(p);
  await p.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{hỏng') }); await p.getByText('File này không đọc được').waitFor(); assert.deepEqual(await st(p), before);
  const p2 = await open('ok', desk, '#/caidat'); p2.on('dialog', d => d.accept()); await p2.locator('input[type=file]').setInputFiles({ name: 'm.json', mimeType: 'application/json', buffer: fs.readFileSync(file) }); await p2.getByText('Đã nhập tiến độ').waitFor(); assert.deepEqual(await st(p2), before);
  await p2.goto(url + '#/'); await p2.waitForTimeout(300); await shot(p2, 'ban-do-mt'); await fits(p2, 'bản đồ máy tính');
  // File nhập chứa mã độc: chỉ hiện thành chữ
  const evil = JSON.parse(fs.readFileSync(file)), x = '<img src=x onerror="window.__hacked=1">'; evil.state.mine['gioi-thieu-1'] = [x]; evil.state.progress = { 'gioi-thieu': { step: 2, index: 0 } }; evil.state.done.push(x);
  await p2.goto(url + '#/caidat'); await p2.locator('input[type=file]').setInputFiles({ name: 'e.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(evil)) }); await p2.waitForTimeout(200); await p2.goto(url + '#/bai/gioi-thieu');
  assert.equal(await p2.locator('.own input').inputValue(), x); assert.equal(await p2.evaluate(() => window.__hacked), undefined); assert.deepEqual((await st(p2)).done, ['gioi-thieu']);
  await p2.goto(url + '#/');
  // Mất mạng vẫn mở được
  await p2.evaluate(() => navigator.serviceWorker.ready); await p2.waitForTimeout(500); await p2.context().setOffline(true); await p2.reload(); await p2.locator('.stop').first().waitFor(); await p2.context().setOffline(false);
  };
  // 2. Không có micro: trọn bài bằng tự chấm
  const noMic = async () => {
  let p = await open('nomic', desk, '#/bai/gioi-thieu'); await tap(p, 'Bỏ qua');
  for (let i = 0; i < 5; i++) await tap(p, 'Mình nói xong rồi');
  for (let i = 0; i < 5; i++) { await tap(p, 'Xem câu và tự chấm'); if (!i) await shot(p, 'tu-cham-mt'); await tap(p, i ? 'Nhớ' : 'Chưa nhớ'); }
  for (let i = 0; i < 5; i++) await tap(p, 'Mình nói xong rồi');
  for (let i = 0; i < 2; i++) { await tap(p, 'Mình trả lời xong rồi'); await tap(p, 'Ổn rồi'); }
  await p.getByRole('heading', { name: /Xong bài/ }).waitFor(); assert.equal((await st(p)).cards['gioi-thieu-1'].lapses, 1);
  await p.goto(url + '#/5phut'); for (let i = 0; i < 5; i++) { await tap(p, 'Xem câu và tự chấm'); await tap(p, 'Nhớ'); } await p.getByRole('heading', { name: 'Xong rồi!' }).waitFor();

  };
  // 3. Bị chặn micro, không có giọng đọc, chỉ 5 phút lần đầu, kiểm tra 6 câu
  const trouble = async () => {
  let p = await open('denied', phone); await tap(p, 'Bỏ qua'); await p.getByRole('link', { name: 'Chỉ 5 phút' }).click(); await tap(p, 'Bật micro'); await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.getByText('đang chặn micro').waitFor();
  for (let i = 0; i < 5; i++) await tap(p, 'Mình nói xong rồi'); await p.getByRole('heading', { name: 'Khởi động xong!' }).waitFor(); assert.deepEqual((await st(p)).progress['gioi-thieu'], { step: 1, index: 0 });
  p = await open('novoice', phone); await p.getByRole('link', { name: 'Kiểm tra 6 câu' }).click(); await p.getByText('chưa có giọng đọc').waitFor(); await p.locator('.stop').first().waitFor();
  p = await open('nomic', phone, '#/kiemtra'); for (let i = 0; i < 6; i++) { await tap(p, 'Xem câu và tự chấm'); await tap(p, i < 5 ? 'Nhắc đúng' : 'Chưa đúng'); } await p.getByText('Nhắc đúng 5/6 câu').waitFor(); assert.equal((await st(p)).level, 3);
  };
  // 4. Màn hình hẹp, giảm chuyển động, link lạ
  const narrow = async () => {
  let p = await open('calm', { width: 320, height: 568 }); await tap(p, 'Bỏ qua'); await fits(p, '320'); await shot(p, 'hep'); await p.goto(url + '#/bai/khong-co'); await p.locator('.stop').first().waitFor();
  for (const l of LESSONS) { await p.goto(url + '#/bai/' + l.id); await p.locator('.card').waitFor(); await fits(p, l.id); }
  };
  await Promise.all([full(), noMic(), trouble(), narrow()]);
  assert.deepEqual(errors, []); console.log('E2E đạt'); await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });

// Chạy trọn đường học trên trình duyệt với micro và giọng đọc giả lập. SHOTS=<thư mục> để lưu ảnh.
const { chromium } = require('playwright'); const assert = require('node:assert/strict');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.bin': 'application/octet-stream' };
const asked = []; // hình từ đã xin máy chủ
let release = 0; // tăng lên để giả lập một bản mới
const server = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); if (/\/hinh\/tu\/an-uong\//.test(f)) asked.push(path.basename(f)); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] || 'text/plain' }); if (!e && release && f.endsWith('sw.js')) d = d + '\n// ' + release; if (!e && release && f.endsWith('app.js')) d = d + `\nwindow.__release = ${release};`; setTimeout(() => r.end(e ? '' : d), q.headers.host.startsWith('127.') && f.endsWith('sw.js') ? 2500 : 0); }); }); // vào bằng 127.0.0.1 thì service worker đến chậm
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
  const { LESSONS } = await import('../js/lessons.js'); const { plain } = await import('../js/text.js'); const { UNITS } = await import('../js/course.js');
  const b = await chromium.launch(), errors = [], shots = process.env.SHOTS;
  const open = async (mode, size, hash = '') => {
    const c = await b.newContext({ viewport: size, ...(mode === 'calm' ? { reducedMotion: 'reduce' } : {}) }); c.setDefaultTimeout(6000); const p = await c.newPage();
    p.on('request', q => { if (!q.url().startsWith(url) && !q.url().startsWith('blob:')) errors.push('gọi ra ngoài: ' + q.url()); }); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(`${m.text()} ${m.location().url}`));
    await p.addInitScript(fake, mode); await p.goto(url + hash); return p;
  };
  const shot = async (p, n) => { if (shots) await p.screenshot({ path: `${shots}/${n}.png` }); };
  const fits = async (p, n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang: ' + n);
  const st = p => p.evaluate(() => JSON.parse(localStorage.getItem('meo-tap-noi')));
  const tap = (p, name) => p.getByRole('button', name === 'Tiếp' ? { name: /^(Tiếp|Từ tiếp theo|Câu tiếp theo|Xem kết quả)$/ } : { name, exact: true }).click();
// Làm hết một lượt ôn: lần đầu bấm “Không biết”, từ được hỏi lại thì gõ đúng.
const finishRound = async p => { const met = {}; for (let n = 0; !(await p.locator('.bao-xong').count()); n++) { assert.ok(n < 20, 'lượt ôn không dứt'); if (await p.locator('.option').count()) await p.locator('.option').first().click(); else if (!(await p.locator('.card > .vi.big').count())) await tap(p, 'Không biết'); /* câu ngữ pháp phải gõ */ else { const key = await p.locator('.card > .vi.big').innerText(); if (met[key]) { await p.locator('.answer input').fill(met[key]); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); } else { await tap(p, 'Không biết'); met[key] = await p.locator('.card p.en').first().innerText(); } } await p.locator('.the .btn.main, .nut .btn.main').last().click(); } };
  const phone = { width: 390, height: 844 }, desk = { width: 1366, height: 768 };

  // 1. Điện thoại, có micro: trọn bài đầu
  const full = async () => {
  let p = await open('ok', phone); await p.getByRole('link', { name: 'Luyện thêm' }).click(); await p.getByRole('link', { name: /^Luyện nói/ }).click(); await shot(p, 'luyen-noi'); await p.getByRole('link', { name: /Giới thiệu bản thân/ }).click(); await tap(p, 'Bật micro');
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
    if (s === 1 && i === 2) { await p.reload(); await p.getByText('3/5').waitFor(); await p.evaluate(t => { window.__say = t; }, plain(L.phrases[i].en)); await p.getByRole('button', { name: 'Bấm để nói' }).click(); }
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
  await p.getByRole('link', { name: 'Về Luyện nói' }).click(); await p.locator('.tick').first().waitFor(); assert.equal(await p.locator('.tick').count(), 1); await p.goto(url + '#/kho'); await p.getByRole('searchbox').fill('dang tim'); assert.equal(await p.locator('.bank li').count(), 1); await shot(p, 'kho');
  // Back khi đang nghe: micro phải tắt
  await p.getByRole('link', { name: 'Nói lại' }).click(); await p.evaluate(() => { window.__say = 'WAIT'; window.__log.length = 0; }); await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.goBack(); await p.getByRole('searchbox').waitFor();
  assert.ok((await p.evaluate(() => window.__log)).includes('abort'));
  // Xuất, nhập hỏng, nhập lại
  await p.goto(url + '#/caidat'); await shot(p, 'cai-dat'); await fits(p, 'cài đặt');
  const [dl] = await Promise.all([p.waitForEvent('download'), tap(p, 'Lưu file tiến độ')]); const file = await dl.path(), before = await st(p);
  await p.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{hỏng') }); await p.getByText('File này không đọc được').waitFor(); assert.deepEqual(await st(p), before);
  const p2 = await open('ok', desk, '#/caidat'); p2.on('dialog', d => d.accept()); await p2.locator('input[type=file]').setInputFiles({ name: 'm.json', mimeType: 'application/json', buffer: fs.readFileSync(file) }); await p2.getByText('Đã nhập tiến độ').waitFor(); assert.deepEqual(await st(p2), before);
  await p2.goto(url + '#/'); await p2.waitForTimeout(300); await fits(p2, 'trang chính máy tính');
  // File nhập chứa mã độc: chỉ hiện thành chữ
  const evil = JSON.parse(fs.readFileSync(file)), x = '<img src=x onerror="window.__hacked=1">'; evil.state.mine['gioi-thieu-1'] = [x]; evil.state.progress = { 'gioi-thieu': { step: 2, index: 0 } }; evil.state.done.push(x);
  await p2.goto(url + '#/caidat'); await p2.locator('input[type=file]').setInputFiles({ name: 'e.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(evil)) }); await p2.waitForTimeout(200); await p2.goto(url + '#/bai/gioi-thieu');
  assert.equal(await p2.locator('.own input').inputValue(), x); assert.equal(await p2.evaluate(() => window.__hacked), undefined); assert.deepEqual((await st(p2)).done, ['gioi-thieu']);
  await p2.goto(url + '#/');
  // Mất mạng vẫn mở được
  await p2.evaluate(() => navigator.serviceWorker.ready); await p2.waitForTimeout(500); await p2.context().setOffline(true); await p2.reload(); await p2.locator('.lang .the').waitFor(); assert.ok(await p2.evaluate(() => fetch(document.querySelector('.lang img').currentSrc).then(r => r.ok)), 'mất mạng vẫn có cảnh làng'); await p2.context().setOffline(false);
  };
  // 2. Không có micro: trọn bài bằng tự chấm
  const noMic = async () => {
  let p = await open('nomic', desk, '#/bai/gioi-thieu'); for (let i = 0; i < 5; i++) await tap(p, 'Mình nói xong rồi');
  for (let i = 0; i < 5; i++) { await tap(p, 'Xem câu và tự chấm'); if (!i) await shot(p, 'tu-cham-mt'); await tap(p, i ? 'Nhớ' : 'Chưa nhớ'); }
  for (let i = 0; i < 5; i++) await tap(p, 'Mình nói xong rồi');
  for (let i = 0; i < 2; i++) { await tap(p, 'Mình trả lời xong rồi'); await tap(p, 'Ổn rồi'); }
  await p.getByRole('heading', { name: /Xong bài/ }).waitFor(); assert.equal((await st(p)).cards['gioi-thieu-1'].lapses, 1);
  await p.goto(url + '#/onnoi'); for (let i = 0; i < 5; i++) { await tap(p, 'Xem câu và tự chấm'); await tap(p, 'Nhớ'); } await p.getByRole('heading', { name: 'Xong rồi!' }).waitFor();

  };
  // 3. Bị chặn micro, không có giọng đọc, chỉ 5 phút lần đầu, kiểm tra 6 câu
  const trouble = async () => {
  let p = await open('denied', phone, '#/bai/gioi-thieu'); await tap(p, 'Bật micro'); await p.getByRole('button', { name: 'Bấm để nói' }).click(); await p.getByText('đang chặn micro').waitFor(); await p.getByRole('button', { name: 'Mình nói xong rồi' }).waitFor();
  p = await open('novoice', phone, '#/hoc/mot-ngay/nghe'); await tap(p, 'Bỏ qua'); await p.getByRole('heading', { name: 'Xong phần nghe và gõ lại' }).waitFor();
  p = await open('nomic', phone, '#/kiemtra'); for (let i = 0; i < 6; i++) { await tap(p, 'Xem câu và tự chấm'); await tap(p, i < 5 ? 'Nhắc đúng' : 'Chưa đúng'); } await p.getByText('Nhắc đúng 5/6 câu').waitFor(); assert.equal((await st(p)).level, 3);
  };
  // 4. Màn hình hẹp, giảm chuyển động, link lạ
  const narrow = async () => {
  let p = await open('calm', { width: 320, height: 568 }); await fits(p, '320'); await shot(p, 'hep'); await p.goto(url + '#/bai/khong-co'); await p.getByRole('heading', { name: 'Luyện nói' }).waitFor(); await p.goto(url + '#/hoc/khong-co/tu'); await p.locator('.tram').first().waitFor();
  for (const u of UNITS) for (const part of ['', 'tu', 'ngu-phap', 'doc', 'nghe', 'viet']) { await p.goto(url + `#/hoc/${u.id}/${part}`); await p.locator('.lesson, .man, .chon').waitFor(); await fits(p, u.id + part); }
  for (const x of ['', 'bando', 'luyenthem', 'nguphap', 'nguphap/C2', 'nguphap/c1-dao-ngu', 'nguphap/b2-bi-dong-nang-cao/kho', 'bac', 'bac/A1', 'tuvung/C1-1', 'tuvung/C2-1/hoc', 'ipa', 'ipa/luyen', ...[1, 2, 3, 4, 5, 6, 7].map(i => 'congthuc/' + i), 'noi', 'them', 'kho', 'caidat']) { await p.goto(url + '#/' + x); await p.locator('h1').waitFor(); await fits(p, x); }
  for (const l of LESSONS) { await p.goto(url + '#/bai/' + l.id); await p.locator('.card').waitFor(); await fits(p, l.id); }
  };
  // 5. Khóa chính: trọn một bài, có trả lời sai
  const course = async () => {
  const p = await open('ok', phone, '#/bando'), u = UNITS[0], type = async t => { await p.locator('.answer input').fill(t); await tap(p, 'Kiểm tra'); };
  await p.waitForTimeout(200); await shot(p, 'ban-do-dt'); await fits(p, 'bản đồ'); assert.match(await p.locator('.tram').first().innerText(), /Bài 1\s+Một ngày của tôi\s+Hiện tại đơn/); await p.getByRole('link', { name: 'Học bài tiếp' }).click(); await shot(p, 'bai'); await p.getByRole('link', { name: /Từ mới/ }).click();
  await p.locator('.vach .dang').waitFor(); await shot(p, 'tu-moi');
  let wrong = 0, n = 0;
  while (!(await p.getByRole('heading', { name: 'Xong phần từ mới' }).count())) {
    assert.ok(++n < 20, 'phần từ mới không kết thúc');
    if (await p.locator('.answer input').count()) {
      const vi = await p.locator('.card > .vi.big').innerText(), w = u.words.find(x => x.vi === vi), want = w.en.match(/\{[^}]+\}/g).map(x => x.slice(1, -1)).join(' ');
      const bad = w.word === 'routine' && !wrong;
      if (bad) { wrong++; await type('rutine'); await p.getByText('Gần đúng rồi, xem lại chính tả').waitFor(); await p.waitForTimeout(750); await type('rotine'); await p.locator('.bad').waitFor(); await shot(p, 'tu-sai'); } else { await type(want.toUpperCase()); await p.locator('.good').waitFor(); }
      await tap(p, 'Tiếp');
    } else await tap(p, 'Tiếp');
  }
  assert.equal(n, 17, '8 xem, 8 nhớ, 1 lại'); assert.equal((await st(p)).cards['tu-mot-ngay-1'].lapses, 1);
  await p.getByRole('link', { name: 'Học tiếp: Ngữ pháp' }).click(); await shot(p, 'ngu-phap'); await tap(p, 'Làm 5 câu');
  for (const [i, t] of u.grammar.tasks.entries()) {
    if (t.options) await p.locator('.option', { hasText: new RegExp(`^${(i === 0 ? t.options[1] : t.options[0])}$`) }).click(); else await type(t.answers.at(-1));
    await p.locator(i === 0 ? '.verdict.bad' : '.verdict.good').waitFor(); if (i === 0) await shot(p, 'chon-sai'); await tap(p, 'Tiếp');
  }
  await p.getByText('Đúng 4/5 câu').waitFor(); await p.getByRole('link', { name: 'Học tiếp: Đọc hiểu' }).click(); await shot(p, 'doc');
  await p.evaluate(() => { __log.length = 0; }); await tap(p, 'Nghe cả bài'); await p.waitForFunction(() => __log.filter(x => x.startsWith('say')).length >= 12);
  await tap(p, 'Trả lời 3 câu hỏi');
  for (const q of u.reading.questions) { await p.locator('.option', { hasText: q.options[0] }).click(); await p.locator('.good').waitFor(); await tap(p, 'Tiếp'); }
  await p.getByRole('link', { name: /Học tiếp: Nghe/ }).click();
  for (const [i, [en]] of u.dictation.entries()) { assert.equal(await p.getByText(en).count(), 0); if (i) await type(en); else await tap(p, 'Không biết'); if (!i) await shot(p, 'nghe'); await tap(p, 'Tiếp'); }
  await p.getByText('Nghe đúng 3/4 câu').waitFor(); await p.getByRole('link', { name: 'Học tiếp: Viết ngắn' }).click();
  await tap(p, 'Soát bài'); await p.getByText('Viết thử một câu').waitFor(); await p.locator('textarea').fill(u.writing.sample); await tap(p, 'Soát bài'); await p.getByText('Từ của bài bạn đã dùng').waitFor(); await shot(p, 'viet');
  await p.reload(); assert.equal(await p.locator('textarea').inputValue(), u.writing.sample); await tap(p, 'Soát bài'); await tap(p, 'Xong phần này');
  await p.getByRole('heading', { name: /Xong bài/ }).waitFor(); await p.getByRole('link', { name: 'Về bản đồ' }).click(); await p.waitForTimeout(2100); assert.equal(await p.locator('.tram.done').count(), 1); await shot(p, 'meo-di');
  await p.goto(url + '#/5phut'); await p.locator('.meo.con').waitFor(); assert.equal(await p.locator('.meo').count(), 1); await p.goto(url + '#/'); await p.getByRole('link', { name: 'Ôn thêm' }).click(); await p.getByText('1/5').waitFor(); assert.equal(await p.locator('.meo.con').count(), 0, 'Ôn thêm ở trang chính vào ôn luôn'); await finishRound(p); await p.getByRole('heading', { name: /^(Mai mình ôn lại nhé|Xong rồi!)$/ }).waitFor();
  await p.goto(url + '#/them'); await shot(p, 'them'); await p.goto(url + '#/kho'); await p.getByRole('searchbox').fill('kiet suc'); assert.equal(await p.locator('.bank li').count(), 1);
  const d = await open('ok', desk, '#/'); await d.waitForTimeout(300); await shot(d, 'ban-do-mt'); await d.goto(url + '#/hoc/mot-ngay/doc'); await d.waitForTimeout(100); await shot(d, 'doc-mt');
  };
  // 6. Từ vựng: thêm, sửa, xóa, học chủ đề, ba kiểu luyện
  const vocab = async () => {
  const p = await open('ok', phone), fill = async (w, v, e) => { await p.getByLabel('Từ hoặc cụm từ').fill(w); await p.getByLabel('Nghĩa tiếng Việt').fill(v); await p.getByLabel('Câu ví dụ').fill(e); };
  await p.getByRole('link', { name: 'Xem cả 20 chủ đề' }).click(); await p.getByRole('link', { name: 'Thêm từ của tôi' }).click(); await shot(p, 'them-tu');
  await tap(p, 'Thêm từ'); await p.getByText('Bạn chưa gõ từ tiếng Anh').waitFor();
  await fill('cozy', 'ấm cúng', 'What a Cozy little room!'); await p.keyboard.press('Enter'); await p.getByText('Đã thêm “cozy”').waitFor();
  await fill('Cozy', 'x', ''); await tap(p, 'Thêm từ'); await p.getByText('Từ này đã có').waitFor();
  await fill('C++ <b>x</b>', 'ngôn ngữ', 'I like C++ <b>x</b> (a lot).'); await tap(p, 'Thêm từ'); await fill('go bananas', 'phát cuồng', 'They went bananas.'); await tap(p, 'Thêm từ');
  let s = await st(p); assert.equal(s.own.length, 3); assert.equal(Object.keys(s.cards).length, 3);
  await p.getByRole('link', { name: 'Xem Từ của tôi' }).click(); await p.locator('.bank li').first().waitFor(); assert.equal(await p.locator('.bank li').count(), 3); assert.equal(await p.locator('.bank b:not(.en)').count(), 0); assert.equal(await p.locator('.bank mark').first().innerText(), 'C++ <b>x</b>'); await shot(p, 'tu-cua-toi'); await fits(p, 'từ của tôi');
  p.on('dialog', d => d.accept());
  await p.locator('.bank li', { hasText: 'C++' }).getByRole('button', { name: 'Xóa' }).click(); assert.equal(await p.locator('.bank li').count(), 2); assert.equal((await st(p)).cards['toi-2'], undefined);
  await p.locator('.bank li', { hasText: 'cozy' }).getByRole('link', { name: 'Sửa' }).click(); await p.getByLabel('Nghĩa tiếng Việt').fill('ấm áp, dễ chịu'); await tap(p, 'Lưu'); await p.locator('.bank').getByText('ấm áp, dễ chịu').waitFor();
  // Gõ từ: một đúng, một sai rồi làm lại. Câu ví dụ không chứa đúng từ thì không hiện trước.
  await p.getByRole('link', { name: 'Nhìn rồi gõ' }).click(); await p.locator('.card input').waitFor(); assert.equal(await p.locator('.ipa').count(), 0, 'chưa trả lời thì chưa hiện phiên âm');
  for (let i = 0, bad = false; i < 3; i++) { const vi = await p.locator('.card > .vi.big').innerText(), own = vi.includes('cuồng'); if (own) assert.equal(await p.getByText('They went').count(), 0); const miss = own && !bad; if (miss) bad = true; await p.locator('.answer input').fill(miss ? 'go apples' : own ? 'go bananas' : 'cozy'); await tap(p, 'Kiểm tra'); await p.locator(miss ? '.bad' : '.good').waitFor(); await tap(p, 'Tiếp'); }
  await p.getByText('Nhớ 1/2 từ').waitFor();
  // Học một chủ đề, lật thẻ, nghe rồi gõ
  await p.goto(url + '#/tuvung/an-uong'); await p.getByRole('link', { name: 'Học 5 từ đầu tiên' }).click();
  const { TOPICS } = await import('../js/vocab.js'), T = TOPICS.find(t => t.id === 'an-uong').words; let n = 0;
  while (!(await p.getByRole('heading', { name: 'Xong 5 từ' }).count())) { assert.ok(++n <= 10); if (await p.locator('.answer input').count()) { const vi = await p.locator('.card > .vi.big').innerText(); await p.locator('.answer input').fill(T.find(w => w.vi === vi).word); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); } await tap(p, 'Tiếp'); }
  assert.equal(n, 10); await p.getByRole('link', { name: 'Về bộ từ' }).click(); await p.locator('.tick').first().waitFor(); assert.equal(await p.locator('.tick').count(), 5); await shot(p, 'chu-de');
  await p.getByRole('link', { name: 'Lật thẻ' }).click(); await shot(p, 'the'); for (let i = 0; i < 5; i++) { assert.equal(await p.locator('.vi.big').isVisible(), false); await tap(p, 'Lật thẻ'); if (!i) { await shot(p, 'the-lat'); const look = await p.locator('.the .tu').evaluate(e => { const c = getComputedStyle(e); return [parseFloat(c.fontSize) >= 28, c.color]; }); assert.deepEqual(look, [true, 'rgb(44, 36, 48)'], 'từ trên thẻ phải to và đậm màu'); } await tap(p, 'Nhớ'); } await p.getByText('Nhớ 5/5 từ').waitFor();
  await p.goto(url + '#/tuvung/an-uong/nghe'); await p.locator('.answer input').waitFor(); await shot(p, 'nghe-tu');
  for (let i = 0; i < 5; i++) { const w = (await p.evaluate(() => __log.filter(x => x.startsWith('say:')).at(-1))).slice(4); assert.equal(await p.locator('.vi.big').count(), 0); await p.locator('.answer input').fill(w); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); await tap(p, 'Tiếp'); } await p.getByText('Nhớ 5/5 từ').waitFor();
  await p.goto(url + '#/5phut'); await tap(p, 'Ôn thêm'); await p.locator('.answer input').waitFor(); await p.goto(url + '#/tuvung'); await p.locator('.luoi').waitFor(); assert.match(await p.locator('.chon .the').innerText(), /Đang học dở\s+Ăn uống\s+Đã học 5\/15 từ\s+Học 5 từ tiếp/); assert.equal(await p.locator('.luoi li').count(), 19); await shot(p, 'tu-vung'); await p.goto(url + '#/tuvung/linh-tinh/go'); await p.waitForFunction(() => location.hash === '#/tuvung');
  await p.goto(url + '#/kho'); await p.getByRole('searchbox').fill('am ap'); assert.equal(await p.locator('.bank li').count(), 1);
  const q = await open('calm', { width: 320, height: 568 }); for (const x of ['', '/them', '/toi', '/bai-hoc', ...TOPICS.flatMap(t => ['/' + t.id, `/${t.id}/hoc`])]) { await q.goto(url + '#/tuvung' + x); await q.locator('.lesson, .man, .chon').waitFor(); await fits(q, 'tuvung' + x); }
  };
  // 9. Tra từ, đọc bài tự dán, soát lỗi viết
  const reader = async () => {
  const p = await open('ok', phone, '#/hoc/mot-ngay/doc');
  await p.locator('.passage .w', { hasText: 'commutes' }).click(); const sheet = p.locator('dialog.sheet'); await sheet.getByText('đi lại giữa nhà và chỗ làm').first().waitFor(); await shot(p, 'cham-tu'); await fits(p, 'tra từ');
  await sheet.locator('.save').first().click(); await sheet.getByText('Đã lưu với nghĩa').waitFor(); let s = await st(p); assert.equal(s.own[0].word, 'commute'); assert.match(s.own[0].en, /^Then she commutes by bus/); assert.ok(s.own[0].ipa); assert.ok(s.cards['toi-1']);
  await tap(p, 'Đóng'); await sheet.waitFor({ state: 'detached', timeout: 1000 }); assert.equal(await p.title(), 'Đọc hiểu – Mèo Học Tiếng Anh');
  await p.goto(url + '#/tuvung/toi/go'); assert.match(await p.locator('.card .small-en').innerText(), /she _____ by bus/); await p.locator('.answer input').fill('commutes'); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor();
  await p.goto(url + '#/tra'); await p.getByRole('searchbox').fill('offic'); await p.getByRole('button', { name: 'office', exact: true }).click(); await p.getByText('văn phòng').first().waitFor(); await shot(p, 'tra-tu'); await fits(p, 'trang tra từ');
  await p.getByRole('searchbox').fill('<img src=x>'); await p.getByText('Chưa có cả cụm “img src=x”').waitFor(); assert.equal(await p.locator('.tra img[src=x]').count(), 0, 'chữ gõ vào chỉ hiện thành chữ'); await p.goto(url + '#/tra/%E0%A4%A'); await p.getByRole('searchbox').waitFor();
  await p.goto(url + '#/docbai'); await tap(p, 'Đọc bài'); await p.getByText('Dán một đoạn').waitFor(); await p.getByLabel('Bài tiếng Anh').fill('I gave up <b>coffee</b> last year.\n\nIt was {hard}! Then Zxqv came.'); await tap(p, 'Đọc bài');
  assert.equal(await p.locator('.passage b').count(), 0); assert.equal(await p.locator('.passage p').count(), 2); await p.locator('.w', { hasText: 'gave' }).click(); await sheet.getByText('give up', { exact: true }).waitFor(); assert.equal(await sheet.locator('.entry').count(), 2); await p.keyboard.press('Escape');
  await p.locator('.w', { hasText: 'Zxqv' }).click(); await sheet.getByText('chưa có trong từ điển').waitFor(); await p.mouse.click(195, 20); await sheet.waitFor({ state: 'detached' }); await p.reload(); await p.locator('.passage').waitFor(); await shot(p, 'bai-dan');
  await p.goto(url + '#/tuvung/them'); await p.getByLabel('Từ hoặc cụm từ').fill('office'); await p.getByRole('button', { name: 'văn phòng', exact: true }).click(); assert.equal(await p.getByLabel('Nghĩa tiếng Việt').inputValue(), 'văn phòng'); await shot(p, 'goi-y-nghia'); await tap(p, 'Thêm từ'); await p.waitForTimeout(100); assert.equal((await st(p)).own[0].ipa, 'ˈɔfɪs');
  // Bàn phím mở (còn 375x377): thấy cả ô gõ và nghĩa đầu tiên. Gõ tiếng Việt thì ra từ tiếng Anh, không tra nhầm “bàn” thành “ban”
  await p.setViewportSize({ width: 375, height: 377 }); await p.goto(url + '#/tra');
  for (const w of ['get', 'go', 'take']) { await p.getByRole('searchbox').fill(w); await p.locator('.entry .en', { hasText: new RegExp(`^${w}$`) }).waitFor(); assert.ok(await p.evaluate(() => document.querySelector('.tra .field').getBoundingClientRect().top >= 0 && document.querySelector('.senses li').getBoundingClientRect().bottom <= innerHeight), 'bàn phím che nghĩa đầu: ' + w); }
  for (const [w, en] of [['bàn', 'table'], ['xin chào', 'hello'], ['con mèo', 'cat'], ['con meo', 'cat']]) { await p.getByRole('searchbox').fill(w); await p.locator('.viet li:first-child b', { hasText: new RegExp(`^${en}$`) }).waitFor(); assert.equal(await p.locator('.entry').count(), 0); }
  await p.locator('.viet button').first().click(); await p.locator('.entry .en', { hasText: /^cat$/ }).waitFor(); await p.getByRole('searchbox').fill('can'); await p.locator('.entry').waitFor(); await p.locator('.nguoc').waitFor(); await p.getByRole('searchbox').fill('ghế xyz'); await p.getByText('Chưa có từ tiếng Anh nào khớp').waitFor(); await p.getByRole('searchbox').fill('café'); await p.locator('.entry').waitFor(); await p.setViewportSize(phone); await p.goto(url + '#/tuvung/them');
  // Từ điển vẫn mở được khi mất mạng
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.reload(); await p.getByLabel('Từ hoặc cụm từ').fill('of'); await p.locator('.chips li').first().waitFor(); await p.waitForTimeout(300);
  await p.context().setOffline(true); await p.reload(); await p.goto(url + '#/tra/hospital'); await p.getByText('bệnh viện', { exact: false }).first().waitFor(); await p.waitForFunction(() => !document.querySelector('.anh-tu')); /* chưa có hình thì ẩn, trình duyệt vẫn ghi một dòng tải hỏng */ const lost = errors.findIndex(e => e.endsWith('/hinh/tu/a1/hospital.webp')); if (lost >= 0) errors.splice(lost, 1); await p.goto(url + '#/tra/con%20meo'); await p.locator('.viet b', { hasText: /^cat$/ }).waitFor(); await p.context().setOffline(false);
  };
  const writer = async () => {
  const p = await open('ok', phone, '#/hoc/mot-ngay/viet'), area = p.locator('textarea');
  await area.fill('She go to school every day. I recieve many email. I have went to Hue.'); await tap(p, 'Soát bài'); await p.getByText('Có 1 chỗ nên xem lại').waitFor(); await p.locator('.fix b', { hasText: 'She goes' }).waitFor();
  await tap(p, 'Soát kỹ hơn'); await p.locator('.fix b', { hasText: 'receive' }).waitFor({ timeout: 40000 }); await p.locator('.fix b', { hasText: 'gone' }).waitFor(); await p.locator('.fixes').scrollIntoViewIfNeeded(); await shot(p, 'soat-loi'); await fits(p, 'soát lỗi'); assert.equal((await st(p)).settings.deep, true);
  await area.fill('I get up at six. I work in an office. I am tired today.'); await tap(p, 'Soát bài'); await p.getByText('Không thấy lỗi thường gặp nào').waitFor({ timeout: 20000 });
  };
  // 8. Không làm mất dữ liệu
  const safety = async () => {
  const add = async (p, w) => { await p.getByLabel('Từ hoặc cụm từ').fill(w); await p.getByLabel('Nghĩa tiếng Việt').fill('nghĩa'); await tap(p, 'Thêm từ'); };
  let p = await open('ok', phone, '#/tuvung/them'); const p2 = await p.context().newPage(); await p2.goto(url + '#/tuvung/them');
  await add(p2, 'tabtwo'); await p.waitForTimeout(200); await add(p, 'tabone'); assert.deepEqual((await st(p)).own.map(w => w.word), ['tabone', 'tabtwo'], 'hai cửa sổ không được ghi đè nhau');
  await p.goto(url + '#/hoc/mot-ngay/viet'); await p.locator('textarea').pressSequentially('My draft.'); await p.reload(); assert.equal(await p.locator('textarea').inputValue(), 'My draft.', 'bài đang viết phải còn');
  await p.goto(url + '#/hoc/mot-ngay/ngu-phap'); await tap(p, 'Làm 5 câu'); await tap(p, 'gets'); await tap(p, 'Tiếp'); await p.goto(url + '#/'); await p.goto(url + '#/hoc/mot-ngay/ngu-phap'); await p.getByText('2/5').waitFor();
  await p.goto(url + '#/hoc/mot-ngay/nghe'); await tap(p, 'Không biết'); await tap(p, 'Tiếp'); await p.reload(); await p.getByText('2/4').waitFor();
  await p.goto(url + '#/hoc/mot-ngay/doc'); await tap(p, 'Trả lời 3 câu hỏi'); await p.locator('.option').first().click(); await tap(p, 'Tiếp'); await p.reload(); await p.getByText('2/3').waitFor();
  await p.goto(url + '#/hoc/mot-ngay/tu'); for (let i = 0; i < 8; i++) { if (await p.locator('.answer input').count()) { const vi = await p.locator('.card > .vi.big').innerText(), w = UNITS[0].words.find(x => x.vi === vi); await p.locator('.answer input').fill(w.word); await tap(p, 'Kiểm tra'); } await tap(p, 'Tiếp'); } await p.reload(); await p.getByText('5/8').waitFor();
  p = await open('ok', phone, '#/tuvung/them'); await p.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('đầy'); }; }); await add(p, 'full'); await p.waitForTimeout(100); assert.match(await p.locator('#toast').innerText(), /không cho lưu/);
  };
  // 10. Ngữ pháp theo bậc: làm đủ ba mức, câu sai quay lại ôn, điểm cao nhất được giữ
  const grammar = async () => {
  const { GRAMMAR } = await import('../js/ngu-phap.js'), l = GRAMMAR.find(x => x.id === 'a1-hien-tai-don'), p = await open('ok', phone);
  const answer = async (t, right = true) => { if (t.options) await tap(p, t.options[right ? 0 : 1]); else { await p.locator('.answer input').fill(right ? t.answers[0] : 'zzz'); await tap(p, 'Kiểm tra'); } await p.locator(right ? '.verdict.good' : '.verdict.bad').waitFor(); await tap(p, 'Tiếp'); };
  await p.getByRole('link', { name: 'Ngữ pháp theo bậc' }).click(); await p.getByRole('link', { name: /Hiện tại đơn/ }).click(); await p.getByRole('link', { name: /^Dễ/ }).click();
  for (const [i, t] of l.tasks.de.entries()) await answer(t, i > 1); await p.getByRole('heading', { name: 'Đúng 2/4 câu' }).waitFor(); await tap(p, 'Làm lại');
  for (const [i, t] of l.tasks.de.entries()) await answer(t, i > 0); await p.getByRole('link', { name: 'Làm mức Vừa' }).click();
  for (const t of l.tasks.vua) await answer(t); await p.getByRole('link', { name: 'Làm mức Khó' }).click(); for (const t of l.tasks.kho) await answer(t);
  await p.getByRole('heading', { name: 'Đúng 4/4 câu' }).waitFor(); let s = await st(p); assert.deepEqual(s.quiz, { [l.id]: { de: 3, vua: 4, kho: 4 } }); assert.deepEqual(Object.keys(s.cards), [l.tasks.de[0].id, l.tasks.de[1].id]);
  await p.goto(url + '#/nguphap/A1'); await p.locator('.marks .ok').first().waitFor(); assert.equal(await p.locator('.marks .ok').count(), 3); await p.goto(url + '#/5phut'); await tap(p, 'Ôn thêm'); await p.getByText('1/2').waitFor();
  for (const x of ['khong-co', 'a1-can/linh-tinh', '__proto__', 'constructor/de']) { await p.goto(url + '#/nguphap/' + x); await p.locator('h1').waitFor(); }
  };
  // 11. Từ theo bậc: lọc, học từ chưa biết, từ đã biết không vào ôn, dùng được khi mất mạng
  const levels = async () => {
  const bac = await import('../js/bac.js'); bac.useLevels(fs.readFileSync(path.join(root, 'data/tu-theo-bac.txt'), 'utf8')); const pack = bac.packsOf('B1')[1], p = await open('ok', phone);
  await p.getByRole('link', { name: 'Xem cả 4.340 từ' }).click(); await p.getByRole('link', { name: /^B1/ }).click(); await p.getByRole('link', { name: /^Bộ 2 / }).last().click(); await p.getByRole('link', { name: 'Bắt đầu lọc' }).click();
  for (const [i, w] of pack.entries()) { await p.locator('.card p.en', { hasText: new RegExp(`^${w.word}$`) }).waitFor(); await p.getByText(`${i + 1}/20`).waitFor(); await tap(p, i < 2 ? 'Chưa biết' : 'Biết rồi'); }
  await tap(p, 'Học 2 từ'); let n = 0;
  while (!(await p.getByRole('heading', { name: 'Xong B1, bộ 2' }).count())) { assert.ok(++n <= 6); if (await p.locator('.answer input').count()) { const vi = await p.locator('.card > .vi.big').innerText(); await p.locator('.answer input').fill(pack.slice(0, 2).find(w => w.vi === vi).word); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); } await tap(p, 'Tiếp'); }
  assert.equal(n, 4); let s = await st(p); assert.equal(Object.keys(s.cards).length, 20); assert.equal(Object.values(s.cards).filter(c => c.due === bac.KNOWN).length, 18);
  await p.reload(); await p.goto(url + '#/5phut'); await tap(p, 'Ôn thêm'); await p.getByText('1/2').waitFor(); await p.goto(url + '#/kho'); await p.getByRole('searchbox').fill(pack[0].word); await p.locator('.bank li').first().waitFor();
  await p.goto(url + '#/bac'); await p.getByRole('heading', { name: /^Bổ sung 1$/ }).waitFor(); await fits(p, 'chọn bậc'); await shot(p, 'bac'); await p.goto(url + '#/bac/B1'); await p.locator('.packs .full').waitFor(); await fits(p, 'chọn bộ'); await p.getByRole('link', { name: 'Lọc 13 từ', exact: true }).click(); await p.waitForFunction(() => location.hash === '#/tuvung/them-B1-1/hoc'); await p.goto(url + '#/bac/B1'); await p.locator('.packs .full').waitFor(); assert.equal(await p.locator('.packs .full').count(), 1); await p.goto(url + '#/tuvung/B1-2'); await p.locator('.tick').first().waitFor(); assert.equal(await p.getByText('Đã biết', { exact: true }).count(), 18); assert.equal(await p.locator('.tick', { hasText: 'Đã học' }).count(), 2); await p.getByText('Đã qua 20/20 từ').waitFor(); for (const x of ['tuvung/A1-99', 'bac/Z9']) { await p.goto(url + '#/' + x); await p.waitForFunction(() => location.hash === '#/bac'); }
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.reload(); await p.locator('.ladder').waitFor(); await p.waitForTimeout(300); await p.context().setOffline(true); await p.reload(); await p.goto(url + '#/bac/C2'); await p.locator('.packs').waitFor(); await p.context().setOffline(false);
  // Không tải được danh sách: báo rõ, có mạng lại thì bấm Thử lại là chạy tiếp
  const q = await open('ok', phone); await q.route('**/tu-theo-bac.txt', r => r.fulfill({ status: 404, body: '' })); const seen = errors.length; await q.goto(url + '#/bac'); await q.getByRole('heading', { name: 'Chưa tải được từ' }).waitFor(); errors.splice(seen); await q.unroute('**/tu-theo-bac.txt'); await tap(q, 'Thử lại'); await q.getByRole('heading', { name: 'Thử B1' }).waitFor();
  };
  // 12. Tra cứu: IPA, phân biệt âm, bảng công thức
  const reference = async () => {
  const p = await open('ok', phone); await p.getByRole('heading', { name: 'Mèo Học Tiếng Anh', exact: true }).waitFor(); assert.equal(await p.title(), 'Mèo Học Tiếng Anh'); assert.equal((await p.evaluate(() => fetch('manifest.webmanifest').then(r => r.json()))).name, 'Mèo Học Tiếng Anh'); await p.getByRole('searchbox').fill('office'); await p.keyboard.press('Enter'); await p.getByText('văn phòng').first().waitFor(); await p.goto(url + '#/');
  await p.getByRole('link', { name: 'Bảng IPA' }).click(); await p.locator('.sounds button').first().waitFor(); assert.equal(await p.locator('.sounds button').count(), 46); await p.getByRole('button', { name: /^θ/ }).click(); await tap(p, 'think'); await p.waitForFunction(() => __log.includes('say:think')); await p.keyboard.press('Escape'); await p.locator('dialog').waitFor({ state: 'detached' });
  await p.getByRole('link', { name: 'Luyện phân biệt âm' }).click(); for (let i = 1; i <= 10; i++) { await p.getByText(`${i}/10`).waitFor(); const w = (await p.evaluate(() => __log.filter(x => x.startsWith('say:')).at(-1))).slice(4); await tap(p, w); await p.locator('.verdict.good').waitFor(); await tap(p, 'Tiếp'); } await p.getByRole('heading', { name: 'Đúng 10/10' }).waitFor();
  await p.goto(url + '#/congthuc'); await p.locator('.fx').first().waitFor(); assert.equal(await p.locator('.fx').count(), 12); await p.getByRole('searchbox').fill('went'); await p.getByRole('cell', { name: 'gone', exact: true }).waitFor(); await p.getByRole('searchbox').fill('bi dong'); await p.getByRole('heading', { name: 'Câu bị động' }).waitFor(); await p.getByRole('searchbox').fill('<b>zz'); await p.getByText('Không tìm thấy').waitFor(); await p.goto(url + '#/congthuc/7'); await p.getByRole('cell', { name: 'written' }).waitFor();
  const q = await open('novoice', phone, '#/ipa/luyen'); await q.waitForFunction(() => location.hash === '#/ipa');
  };
  // 13. Ba lỗi của lượt ôn: "Ôn thêm" lặp thẻ, số đến hạn không về 0, bấm nhầm "Biết rồi"
  const seed = async (p, state) => { await p.evaluate(x => localStorage.setItem('meo-tap-noi', x), JSON.stringify(state)); await p.reload(); };
  const reviewMore = async () => {
  const { TOPICS } = await import('../js/vocab.js'), words = TOPICS.flatMap(t => t.words).slice(0, 12), p = await open('ok', phone);
  await seed(p, { cards: Object.fromEntries(words.map(w => [w.id, { step: 1, due: '2099-01-01', lapses: 0 }])) }); await p.goto(url + '#/5phut');
  const round = async () => { const met = []; for (let i = 1; i <= 5; i++) { await p.getByText(`${i}/5`).waitFor(); const vi = await p.locator('.card > .vi.big').innerText(), w = words.find(x => x.vi === vi); met.push(w.word); await p.locator('.answer input').fill(w.word); await tap(p, 'Kiểm tra'); await tap(p, i < 5 ? 'Từ tiếp theo' : 'Xem kết quả'); } return met; };
  await tap(p, 'Ôn thêm'); const one = await round(); await tap(p, 'Ôn thêm'); const two = await round(); assert.deepEqual(two.filter(w => one.includes(w)), [], 'Ôn thêm phải ra từ khác');
  // Còn mục đến hạn thì mời ôn tiếp và ghi đúng số còn lại
  await seed(p, { cards: Object.fromEntries(words.map(w => [w.id, { step: 1, due: '2020-01-01', lapses: 0 }])) }); await p.goto(url + '#/'); await p.goto(url + '#/5phut'); await round(); await p.getByText('Bạn nhớ 5/5 mục. Lần ôn lại gần nhất: sau 7 ngày.').waitFor(); await tap(p, 'Ôn tiếp, còn 7 mục'); await round(); await tap(p, 'Ôn tiếp, còn 2 mục'); await p.getByText('1/2').waitFor();
  };
  const dueCount = async () => {
  const card = { step: 0, due: '2020-01-01', lapses: 0 }, p = await open('ok', phone), box = p.locator('.lang .the');
  await seed(p, { cards: { 'gioi-thieu-1': card, 'gioi-thieu-2': card, 'tu-mot-ngay-1': card, 'np-mot-ngay-1': card } }); await box.waitFor(); const before = await box.innerText(); assert.equal(await box.getByRole('link', { name: 'Ôn ngay' }).getAttribute('href'), '#/5phut');
  await p.goto(url + '#/5phut'); await p.getByText('1/2').waitFor(); await finishRound(p);
  await p.getByRole('link', { name: 'Về trang chính' }).click(); await box.waitFor(); assert.match(await box.innerText(), /Hôm nay đã ôn xong[^]*Học 5 từ mới\s+Ôn thêm/, 'ôn hết rồi thì số phải về 0');
  assert.match(before, /1 từ và 1 câu ngữ pháp cần ôn[^]*Ôn ngay/);
  await seed(p, { cards: { 'gioi-thieu-1': card } }); assert.match(await box.innerText(), /Bắt đầu với 5 từ[^]*Học thử/, 'chỉ có câu nói thì không mời ôn từ'); await p.getByRole('link', { name: 'Học thử' }).click(); await p.getByText('Mục 1/5').waitFor();
  };
  const readings = async () => {
  const card = { step: 1, due: '2020-01-01', lapses: 0 }, p = await open('ok', phone); await p.evaluate(s => localStorage.setItem('meo-tap-noi', s), JSON.stringify({ cards: { 'bac-close': card } })); await p.goto('about:blank'); await p.goto(url + '#/tuvung/tat-ca/the');
  const ipa = async () => (await p.locator('.card .ipa').innerText()).replace(/\s+/g, ' '); await p.locator('.card .ipa').waitFor(); assert.doesNotMatch(await ipa(), /gần|đóng/, 'mặt trước không lộ nghĩa');
  await tap(p, 'Lật thẻ'); assert.match(await ipa(), /kloʊs\/ gần, ?\/kloʊz\/ đóng/); await p.context().close();
};
const undoSift = async () => {
  const p = await open('ok', phone, '#/tuvung/B1-1/hoc'), word = () => p.locator('.card p.en').innerText(); await p.getByText('1/20').waitFor(); assert.equal(await p.getByRole('button', { name: 'Hoàn tác' }).count(), 0, 'từ đầu tiên chưa có gì để hoàn tác');
  const first = await word(), id = 'bac-' + first.toLowerCase(); await tap(p, 'Biết rồi'); await p.getByText('2/20').waitFor(); assert.ok((await st(p)).cards[id]);
  await tap(p, 'Hoàn tác'); await p.getByText('1/20').waitFor(); assert.equal(await word(), first); assert.equal((await st(p)).cards[id], undefined, 'hoàn tác phải bỏ thẻ đã lưu');
  await tap(p, 'Chưa biết'); await p.getByText('2/20').waitFor(); await tap(p, 'Hoàn tác'); await tap(p, 'Chưa biết');
  for (let i = 2; i <= 20; i++) { await p.getByText(`${i}/20`).waitFor(); await tap(p, 'Biết rồi'); } await p.getByRole('heading', { name: 'Còn 1 từ cần học' }).waitFor(); await tap(p, 'Hoàn tác'); await p.getByText('20/20').waitFor(); assert.equal(Object.keys((await st(p)).cards).length, 18);
  await tap(p, 'Chưa biết'); await tap(p, 'Học 2 từ'); await p.locator('.card').waitFor();
  // Bấm liền tay: 25 cú vào cùng một chỗ, 20 từ đều ghi nhận, cú thừa không nhảy sang màn khác. Nút Hoàn tác không xê dịch.
  const q = await open('ok', { width: 375, height: 667 }, '#/tuvung/B1-1/hoc'); await q.getByText('1/20').waitFor(); const know = await q.getByRole('button', { name: 'Biết rồi' }).boundingBox(), spot = async () => { const b = await q.getByRole('button', { name: 'Hoàn tác' }).boundingBox(); return [b.x, b.y].map(Math.round); };
  for (let i = 0; i < 25; i++) await q.mouse.click(know.x + 60, know.y + 30); await q.getByRole('heading', { name: 'Biết hết rồi' }).waitFor(); assert.equal(Object.keys((await st(q)).cards).length, 20); const at = await spot();
  for (let i = 20; i > 1; i--) { await q.mouse.click(at[0] + 40, at[1] + 20); await q.getByText(`${i}/20`).waitFor(); assert.deepEqual(await spot(), at, 'Hoàn tác xê dịch ở từ ' + i); } await tap(q, 'Xem nghĩa'); await q.locator('.card .mean').waitFor(); assert.deepEqual(await spot(), at);
  };
  // Lọc dở: từ “Chưa biết” lưu ngay, tải lại thì lọc nốt; học dở thì học tiếp, không lọc lại
  const keepSift = async () => {
    const p = await open('ok', phone, '#/tuvung/nen-7/hoc'), again = async () => { await p.goto('about:blank'); await p.goto(url + '#/tuvung/nen-7'); };
    await p.getByText('1/10').waitFor(); for (let i = 0; i < 6; i++) { await p.getByText(`${i + 1}/10`).waitFor(); await tap(p, i ? 'Chưa biết' : 'Biết rồi'); } let s = await st(p); assert.equal(s.chua.length, 5); assert.equal(Object.keys(s.cards).length, 1, 'chưa học thì không tính');
    await again(); await p.getByText('Đã qua 1/10 từ').waitFor(); await fits(p, 'bộ đang lọc dở'); await shot(p, 'loc-do'); await p.goto(url + '#/bac/A1'); await p.getByRole('heading', { name: 'Nền tảng 7' }).waitFor(); await shot(p, 'a1-ten-nhom'); await p.getByRole('link', { name: 'Lọc tiếp 4 từ' }).click();
    for (let i = 1; i <= 4; i++) { await p.getByText(`${i}/4`).waitFor(); await tap(p, 'Biết rồi'); } await p.getByRole('heading', { name: 'Còn 5 từ cần học' }).waitFor(); await fits(p, 'lọc xong'); await shot(p, 'loc-xong'); await tap(p, 'Học 5 từ'); await p.getByText('1/5').waitFor();
    await again(); await p.getByRole('link', { name: 'Học tiếp 5 từ' }).click(); await p.getByText('1/5').waitFor(); while (!(await p.locator('.answer input').count())) await tap(p, 'Tiếp'); await tap(p, 'Không biết'); await tap(p, 'Tiếp'); s = await st(p); assert.equal(s.chua.length, 4); assert.equal(Object.keys(s.cards).length, 6);
    await again(); await p.getByRole('link', { name: 'Học tiếp 4 từ' }).click(); await p.getByText('1/4').waitFor(); await p.context().close();
  };
  // Ôn: từ quên hỏi lại cuối lượt, lịch tính lần đầu; nhớ dưới một nửa thì mèo nghiêng đầu
  const askAgain = async () => {
    const due = { step: 1, due: '2020-01-01', lapses: 0 }, W = { xa: 'far', 'đi': 'go', 'rất': 'very' }, p = await open('ok', phone); await seed(p, { cards: { 'nen-far': due, 'nen-go': due, 'nen-very': due, 'bac-khongco': due } });
    await p.getByRole('heading', { name: '3 từ cần ôn' }).waitFor(); await p.getByRole('link', { name: 'Ôn ngay' }).click(); const missed = [], word = async () => W[await p.locator('.card > .vi.big').innerText()];
    for (let i = 1; i <= 3; i++) { await p.getByText(`${i}/3`).waitFor(); const w = await word(); if (i < 3) { missed.push(w); await tap(p, 'Không biết'); } else { await p.locator('.answer input').fill(w); await tap(p, 'Kiểm tra'); } await tap(p, 'Từ tiếp theo'); }
    for (const [i, w] of missed.entries()) { await p.getByText('Thử lại từ vừa quên').waitFor(); assert.equal(await word(), w); if (!i) await shot(p, 'hoi-lai'); await p.locator('.answer input').fill(w); await tap(p, 'Kiểm tra'); await tap(p, i ? 'Xem kết quả' : 'Từ tiếp theo'); }
    await p.getByRole('heading', { name: 'Mai mình ôn lại nhé' }).waitFor(); await p.getByText('Bạn nhớ 1/3 mục').waitFor(); await p.waitForTimeout(1000); assert.match(await p.locator('.meo img').getAttribute('src'), /nghieng/, 'giữ nghiêng đầu'); await fits(p, 'ôn quên nhiều'); await shot(p, 'mai-on-lai');
    const s = await st(p); for (const w of missed) assert.deepEqual([s.cards['nen-' + w].step, s.cards['nen-' + w].lapses], [0, 1]); await p.getByRole('link', { name: 'Về trang chính' }).click(); await p.getByRole('heading', { name: 'Hôm nay đã ôn xong' }).waitFor(); await p.context().close();
  };
  // Trang chính để mở qua đêm: quay lại thì số cần ôn phải đúng ngày mới
  const overnight = async () => {
    const p = await open('ok', phone), box = p.locator('.lang .the'); await p.clock.install({ time: new Date('2027-03-01T22:00:00') }); await seed(p, { cards: { 'nen-go': { step: 0, due: '2027-03-02', lapses: 0 } } }); await box.getByRole('heading', { name: 'Hôm nay đã ôn xong' }).waitFor();
    await p.clock.setSystemTime(new Date('2027-03-02T07:00:00')); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await box.getByRole('heading', { name: '1 từ cần ôn' }).waitFor(); await p.context().close();
  };
  // Từ theo bậc có câu: khi gõ thì câu có chỗ trống; học xong 5 từ thì mời học tiếp
  const sentences = async () => {
    const p = await open('ok', phone); await seed(p, { cards: { 'bac-but': { step: 0, due: '2020-01-01', lapses: 0 } } }); await p.goto(url + '#/5phut'); await p.getByText('Căn phòng nhỏ nhưng sạch.').waitFor(); assert.doesNotMatch(await p.locator('.card').innerText(), /but/); await shot(p, 'go-tu-co-cau'); await p.locator('.answer input').fill('but'); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); await fits(p, 'từ bậc có câu'); await shot(p, 'dung-co-cau');
    await p.goto(url + '#/tuvung/an-uong/hoc'); const { TOPICS } = await import('../js/vocab.js'), words = TOPICS.find(t => t.id === 'an-uong').words;
    for (let n = 0; n < 10; n++) { if (await p.locator('.answer input').count()) { const vi = await p.locator('.card > .vi.big').innerText(), w = words.find(x => x.vi === vi); await p.locator('.answer input').fill(w.en.match(/\{([^}]+)\}/)?.[1] ?? w.word); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); } await tap(p, n === 9 ? 'Xem kết quả' : 'Tiếp'); }
    const more = p.getByRole('button', { name: 'Học 5 từ tiếp', exact: true }); await more.waitFor(); assert.match(await more.getAttribute('class'), /main/); await fits(p, 'xong 5 từ'); await shot(p, 'hoc-tiep'); await more.click(); await p.getByText('1/5').waitFor(); await p.context().close();
  };
  // Câu ngữ pháp không ghép được câu đầy đủ thì không in chữ “null”
  const noNull = async () => {
    const { QUESTIONS } = await import('../js/on-tap.js'), id = Object.keys(QUESTIONS).find(k => QUESTIONS[k].options && QUESTIONS[k].q.startsWith('Chọn câu hợp'));
    const p = await open('ok', phone); await p.evaluate(x => localStorage.setItem('meo-tap-noi', JSON.stringify({ cards: { [x]: { step: 0, due: '2020-01-01', lapses: 0 } } })), id);
    await p.reload(); await p.goto(url + '#/5phut'); await p.locator('.option').first().click(); await p.locator('.verdict').waitFor(); assert.doesNotMatch(await p.locator('.the').innerText(), /^null$/m, 'không được hiện chữ null');
  };
  // Nhóm Từ nền tảng: đứng đầu A1, từ chỉ học bằng câu, từ đồng nghĩa được gõ lại, tải lại không mất
  const basics = async () => {
    const { GROUPS } = await import('../js/nen-tang.js'), p = await open('ok', phone, '#/bac/A1'); await p.locator('.packs').nth(2).waitFor(); assert.deepEqual(await p.locator('.packs').nth(1).locator('b').allInnerTexts(), [1, 2, 3, 4, 5].map(n => 'Hay dùng ' + n));
    assert.equal(await p.locator('h2').filter({ hasText: /^(Từ nền tảng|Từ A1 theo bộ)$/ }).first().innerText(), 'Từ nền tảng'); assert.equal(await p.locator('.packs').first().locator('li').count(), 7); await fits(p, 'A1 có nhóm nền tảng');
    await p.locator('.packs').first().getByRole('link', { name: /^Nền tảng 7 / }).click(); await p.getByRole('link', { name: 'Bắt đầu lọc' }).click(); const pack = GROUPS[0].packs[6];
    for (const [i, w] of pack.entries()) { await p.locator('.card p.en', { hasText: new RegExp(`^${w.word}$`) }).waitFor(); await p.getByText(`${i + 1}/10`).waitFor(); if (w.word === 'the') assert.match((await p.locator('.card .ipa').innerText()).replace(/\s+/g, ' '), /\/ðə\/, ?\/ði\/ trước nguyên âm/); await tap(p, w.word === 'the' ? 'Chưa biết' : 'Biết rồi'); }
    await tap(p, 'Học 1 từ'); await p.locator('.dong .dich').waitFor(); await tap(p, 'Tiếp'); await p.locator('.answer input').waitFor(); const card = await p.locator('.card').innerText();
    assert.match(card, /mặt trời rất chói/); assert.doesNotMatch(card, /cả hai đã biết/, 'không hỏi theo nghĩa'); assert.equal(await p.locator('.answer input').getAttribute('placeholder'), 'Điền từ còn thiếu'); await p.locator('.answer input').fill('the'); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor();
    const due = { step: 0, due: '2020-01-01', lapses: 0 }; await p.evaluate(s => { localStorage.setItem('meo-tap-noi', s); }, JSON.stringify({ cards: { 'nen-shut': due } })); await p.goto('about:blank'); await p.goto(url + '#/5phut'); await p.locator('.answer input').fill('close'); await tap(p, 'Kiểm tra');
    await p.getByText('Đúng nghĩa, nhưng từ cần tìm bắt đầu bằng s', { exact: true }).waitFor(); assert.equal(await p.locator('.verdict').count(), 0); assert.deepEqual((await st(p)).cards['nen-shut'], due, 'chưa tính sai'); await fits(p, 'nhắc từ đồng nghĩa');
    await p.locator('.answer input').fill('shut'); await p.keyboard.press('Enter'); await p.locator('.good').waitFor(); await tap(p, 'Tiếp'); await p.getByText('Bạn nhớ 1/1 mục').waitFor(); assert.equal((await st(p)).cards['nen-shut'].step, 1);
    await p.goto(url + '#/tuvung/nen-6/the'); await p.waitForFunction(() => location.hash === '#/tuvung/nen-6'); await p.context().close();
  };
  // Mèo phản ứng: đang gõ nhìn xuống, sai nghiêng đầu, đúng cười, xong giơ chân; bấm nhanh không xếp hàng; bàn phím mở không che ô gõ
  const reactions = async () => {
    const due = { step: 0, due: '2020-01-01', lapses: 0 }, cards = { 'nen-far': due, 'nen-go': due, 'nen-very': due };
    const start = async (size, hash, extra = {}) => { const p = await (await b.newContext({ viewport: size, ...extra })).newPage(); p.on('pageerror', e => errors.push(e.message)); await p.goto(url); await p.evaluate(s => localStorage.setItem('meo-tap-noi', s), JSON.stringify({ cards })); await p.goto('about:blank'); await p.goto(url + hash); await p.locator('.meo img').waitFor(); return p; };
    const face = p => p.locator('.meo img').getAttribute('src'), isFace = (p, f) => p.waitForFunction(f => document.querySelector('.meo img')?.getAttribute('src') === `hinh/meo${f}.webp`, f, { timeout: 4000 });
    const p = await start(phone, '#/5phut'), input = p.locator('.answer input'); await input.fill('zz'); await isFace(p, '-xuong'); await isFace(p, ''); await tap(p, 'Kiểm tra'); await isFace(p, '-nghieng'); await tap(p, 'Tiếp');
    assert.equal(await p.locator('.meo').count(), 1);
    for (let i = 0; i < 2; i++) { const vi = await p.locator('.card > .vi.big').innerText(); await input.fill({ xa: 'far', đi: 'go', 'rất': 'very' }[vi]); await tap(p, 'Kiểm tra'); await isFace(p, '-cuoi'); const ms = await p.evaluate(() => document.querySelector('.meo').getAnimations().map(a => a.effect.getTiming().duration)); assert.ok(ms.every(x => x < 800), String(ms)); await tap(p, 'Tiếp'); }
    await input.fill({ xa: 'far', đi: 'go', 'rất': 'very' }[await p.locator('.card > .vi.big').innerText()]); await tap(p, 'Kiểm tra'); await tap(p, 'Xem kết quả');
    await isFace(p, '-gio'); await p.context().close();
    // thẻ lật: bấm Nhớ thật nhanh thì mèo ở thẻ mới chỉ có một chuyển động
    const q = await start(phone, '#/tuvung/tat-ca/the'); await q.evaluate(async () => { for (let i = 0; i < 2; i++) { document.querySelector('.nut .main').click(); document.querySelector('.nut .main').click(); } });
    assert.equal(await face(q), 'hinh/meo-cuoi.webp'); assert.ok(await q.evaluate(() => document.querySelector('.meo').getAnimations().length) <= 1); await isFace(q, ''); await q.context().close();
    // bàn phím mở: cao 387
    const k = await start({ width: 375, height: 387 }, '#/5phut'); await k.locator('.answer input').fill('zz'); const box = s => k.locator(s).boundingBox(), cat = await box('.meo'), field = await box('.answer input'), nut = await box('.nut');
    assert.ok(cat.width <= 62 && cat.y + cat.height < field.y, 'mèo không che ô gõ'); assert.ok(field.y + field.height <= nut.y + 1 && nut.y + nut.height <= 388, 'ô gõ và nút nằm trên bàn phím'); await k.context().close();
    // giảm chuyển động: chỉ đổi ảnh
    const r = await start(phone, '#/5phut', { reducedMotion: 'reduce' }); await r.locator('.answer input').fill('zz'); await tap(r, 'Kiểm tra'); await isFace(r, '-nghieng'); assert.equal(await r.evaluate(() => document.querySelector('.meo').getAnimations().length), 0); await r.context().close();
  };
  // Từ có ở cả chủ đề và bậc: học một nơi tính cả hai nơi, ôn một lần, tiến độ đã lưu không bị sửa
  const twins = async () => {
    const old = { step: 0, due: '2020-01-01', lapses: 0 }, cards = { 'bac-skill': old, 'cd-cong-viec-5': old, 'bac-meeting': { ...old, step: 1 }, 'cd-cong-viec-7': old };
    const p = await (await b.newContext({ viewport: phone })).newPage(); p.setDefaultTimeout(6000); p.on('pageerror', e => errors.push(e.message)); await p.goto(url); await p.evaluate(s => localStorage.setItem('meo-tap-noi', s), JSON.stringify({ cards })); await p.goto('about:blank'); await p.goto(url);
    await p.getByRole('heading', { name: '3 từ cần ôn' }).waitFor(); await p.getByText('Đã qua 3/4.340 từ').waitFor(); await p.goto(url + '#/tuvung/cong-viec'); await p.getByText('Đã học 3/').first().waitFor(); assert.equal(await p.locator('.tick', { hasText: 'Đã học' }).count(), 3);
    await p.goto(url + '#/5phut'); for (let i = 0; i < 3; i++) { await p.locator('.answer input').fill({ 'cuộc họp': 'meeting', 'kỹ năng': 'skill' }[await p.locator('.card > .vi.big').innerText()] ?? 'hire'); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); await tap(p, i === 2 ? 'Xem kết quả' : 'Từ tiếp theo'); }
    const after = await p.evaluate(() => JSON.parse(localStorage.getItem('meo-tap-noi')).cards); assert.deepEqual(Object.keys(after).sort(), Object.keys(cards).sort()); assert.deepEqual(after['bac-meeting'], cards['bac-meeting'], 'thẻ trùng để nguyên'); assert.equal(after['cd-cong-viec-5'].step, 1); assert.equal(after['bac-skill'].step, 1);
    await p.goto(url + '#/kho'); await p.locator('.bank li').first().waitFor(); assert.equal(await p.locator('.bank li').count(), 3); await p.goto(url + '#/tuvung/tat-ca/the'); await p.getByText('1/3').waitFor(); await p.context().close();
  };
  // Trang chính chuyển động: lớp tải sau, tự ngừng, bấm mèo thì cười, giảm chuyển động thì đứng yên, dùng được khi mất mạng
  const village = async () => {
    const page = async (size, calm) => { const c = await b.newContext({ viewport: size, reducedMotion: calm ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', e => errors.push(e.message)); await p.goto(url); return p; };
    for (const size of [phone, { width: 1280, height: 800 }]) {
      const p = await page(size), paused = () => p.locator('.canh-dong').evaluate(x => x.classList.contains('ngung'));
      await p.locator('.moi-on .btn').first().waitFor(); await p.locator('.canh-dong').waitFor(); assert.ok(!await paused()); assert.equal(await p.locator('.canh-dong img').count(), 13); await fits(p, 'trang chính có lớp động');
      const [still, layer] = await p.evaluate(() => { const i = document.querySelector('.lang picture img').getBoundingClientRect(), d = document.querySelector('.canh-dong').getBoundingClientRect(), k = Math.max(i.width / 1600, i.height / 860); return [innerWidth > 560 ? [k * 1600, i.bottom] : [i.width, i.bottom], [d.width, d.bottom]]; });
      assert.ok(Math.abs(still[0] - layer[0]) < 1 && Math.abs(still[1] - layer[1]) < 1, `lớp động lệch ảnh tĩnh: ${still} và ${layer}`);
      await p.locator('.vuot').click({ position: { x: 20, y: 40 } }); await p.locator('.l-cuoi.hien').waitFor({ state: 'attached' });
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForFunction(() => document.querySelector('.canh-dong').classList.contains('ngung')); await p.evaluate(() => scrollTo(0, 0)); await p.waitForFunction(() => !document.querySelector('.canh-dong').classList.contains('ngung'));
      if (size === phone) { await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.reload(); await p.locator('.canh-dong').waitFor(); await p.waitForTimeout(400); await p.context().setOffline(true); await p.reload(); await p.locator('.canh-dong').waitFor(); await p.context().setOffline(false); }
      await p.emulateMedia({ reducedMotion: 'reduce' }); await p.locator('.canh-dong').waitFor({ state: 'detached' }); await p.goto(url + '#/bac'); await p.locator('.ladder').waitFor(); await p.context().close();
    }
    const q = await page(phone, true); await q.locator('.moi-on .btn').first().waitFor(); await q.waitForTimeout(1500); assert.equal(await q.locator('.canh-dong').count(), 0); await q.context().close();
  };
  // Chữ, phiên âm và nút loa phải nằm gọn trong thẻ (từng bị lớp động của trang chính đẩy văng ra ngoài)
  const inside = async () => {
    for (const size of [phone, { width: 1280, height: 800 }]) {
      const p = await (await b.newContext({ viewport: size, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(6000); await p.goto(url);
      const check = async name => { await p.locator('.card .tu').first().waitFor(); await p.waitForTimeout(200); const out = await p.evaluate(() => { const c = document.querySelector('.card').getBoundingClientRect(); return [...document.querySelectorAll('.card .en, .card .ipa, .card .round, .card .nghe')].filter(x => { const r = x.getBoundingClientRect(); return r.width && (r.top < c.top + 4 || r.bottom > c.bottom - 4 || r.left < c.left || r.right > c.right); }).map(x => x.className + ' ' + x.innerText); }); assert.deepEqual(out, [], `${name} ở ${size.width}: văng khỏi thẻ`); };
      await p.goto(url + '#/tuvung/an-uong/hoc'); await check('thẻ học'); await p.goto(url + '#/tuvung/nen-1/hoc'); await check('thẻ lọc'); await p.getByRole('button', { name: 'Xem nghĩa' }).click(); await check('thẻ lọc, có nghĩa'); await p.context().close();
    }
  };
  // Ghi chú có chữ tiếng Anh (belong to) chỉ hiện sau khi trả lời
  const noteAfter = async () => {
    const c = await b.newContext({ viewport: phone, serviceWorkers: 'block' }); c.setDefaultTimeout(6000); await c.addInitScript(() => localStorage.setItem('meo-tap-noi', JSON.stringify({ cards: { 'bac-belong': { step: 1, due: '2020-01-01', lapses: 0 } } })));
    const p = await c.newPage(); await p.goto(url + '#/5phut'); await p.locator('.answer input').waitFor(); assert.doesNotMatch(await p.locator('main').innerText(), /belong/i);
    await p.locator('.answer input').fill('belong'); await tap(p, 'Kiểm tra'); assert.match(await p.locator('.ghi-chu').innerText(), /^belong to/); await c.close();
  };
  // Tiếng động: tắt sẵn; bật rồi thì mỗi việc một tiếng, nhỏ hơn giọng đọc, đang đọc từ thì im
  const sounds = async () => {
    const p = await open('ok', phone, '#/tuvung/an-uong/luyen'); await p.evaluate(() => { window.__t = 0; for (const C of [OscillatorNode, AudioBufferSourceNode]) { const old = C.prototype.start; C.prototype.start = function (...a) { window.__t++; return old.apply(this, a); }; } });
    const heard = () => p.evaluate(() => { const n = window.__t; window.__t = 0; return n; });
    await p.goto(url + '#/caidat'); await p.getByRole('heading', { name: 'Tiếng động' }).waitFor(); await p.locator('summary, .back').first().click(); await p.waitForTimeout(100); assert.equal(await heard(), 0, 'tắt sẵn');
    await p.goto(url + '#/caidat'); await p.getByLabel('Tiếng khi lật thẻ, trả lời, bấm nút').selectOption('true'); assert.equal(await heard(), 8, 'bật thì nghe thử'); assert.equal((await st(p)).settings.sound, true);
    await p.evaluate(() => import('./js/ui.js').then(m => { const d = '2020-01-01'; m.app.state.cards = { 'cd-an-uong-1': { step: 1, due: d, lapses: 0 } }; m.persist(); }));
    await p.goto(url + '#/5phut'); await p.locator('.answer input').fill('zzz'); await heard(); await tap(p, 'Kiểm tra'); assert.equal(await heard(), 2, 'sai');
    const peaks = await p.evaluate(async () => { const { SOUNDS, VOLUME } = await import('./js/tieng.js'), o = {}; for (const [k, f] of Object.entries(SOUNDS)) { const c = new OfflineAudioContext(1, 88200, 44100), g = c.createGain(); g.gain.value = VOLUME; g.connect(c.destination); f(c, g, 0); const d = (await c.startRendering()).getChannelData(0); o[k] = Math.max(...d.map(Math.abs)); } return o; });
    if (process.env.ONLY) console.log(peaks); for (const [k, x] of Object.entries(peaks)) assert.ok(x > .015 && x < .2, `${k}: ${x}`); await heard();
    await p.evaluate(() => import('./js/speech.js').then(m => { speechSynthesis.speak = () => {}; m.speak('hello'); })); await p.evaluate(() => import('./js/tieng.js').then(m => { for (const k of Object.keys(m.SOUNDS)) m.sound(k); })); assert.equal(await heard(), 0, 'đang đọc thì im');
    await p.evaluate(() => import('./js/speech.js').then(m => m.stopAll())); for (const [k, n] of [['lat', 4], ['dung', 8], ['sai', 2], ['bam', 3], ['xong', 15]]) { await p.evaluate(k => import('./js/tieng.js').then(m => m.sound(k)), k); assert.equal(await heard(), n, k); } await p.context().close();
  };
  // Mỗi màn đúng một con mèo, đúng con, có chớp mắt
  const crew = async () => {
    const p = await open('ok', phone);
    for (const [hash, who, src] of [['#/tuvung', 'cam', 'meo-cam'], ['#/tuvung/an-uong', 'cam', 'meo-cam'], ['#/tra', 'trang', 'meo-trang'], ['#/bac', 'tamthe', 'meo-tamthe'], ['#/bac/A2', 'tamthe', 'meo-tamthe'], ['#/tuvung/an-uong/hoc', '', 'meo']]) {
      await p.goto(url + hash); await p.waitForFunction(s => document.querySelector('.meo img')?.getAttribute('src') === s, `hinh/${src}.webp`); assert.equal(await p.locator('.meo').count(), 1); assert.equal(await p.locator('.meo').getAttribute('class'), who ? 'meo ' + who : 'meo');
      assert.ok(await p.evaluate(async s => { const i = new Image(); i.src = `hinh/${s}-nham.webp`; await i.decode(); return i.naturalWidth === 390; }, src));
    }
    await p.goto(url + '#/bac'); await p.waitForFunction(() => document.querySelector('.meo img')?.getAttribute('src') === 'hinh/meo-tamthe-nham.webp', null, { timeout: 10000, polling: 30 }); await p.context().close();
  };
  // Truyện: đi hết mọi câu, ảnh nào cũng tải được, vẫn cảnh cũ thì nền không bị vẽ lại
  const story = async () => {
    const p = await open('ok', phone, '#/hoc/mot-ngay/truyen'), seen = new Set(), panel = p.locator('.panel'); await panel.locator('.btn.main').waitFor();
    await p.evaluate(() => { window.__base = document.querySelector('.stage image'); });
    for (let n = 0; n < 80 && !(await panel.getByText('Hết truyện').count()); n++) {
      for (const x of await p.locator('.stage image').evaluateAll(l => l.map(i => i.getAttribute('href')))) seen.add(x);
      if (n === 3) assert.ok(await p.evaluate(() => window.__base === document.querySelector('.stage image')), 'nền bị vẽ lại');
      const option = panel.locator('.option'), next = panel.locator('.btn.main'); if (await option.count()) await option.first().click(); else await next.click();
    }
    assert.ok(await panel.getByText('Hết truyện').count()); for (const x of ['sang', 'ngay', 'ho', 'cho', 'toi', 'ngay-may']) assert.ok(seen.has(`hinh/truyen/${x}.webp`), x);
    assert.deepEqual(await p.evaluate(l => Promise.all(l.map(async x => { const i = new Image(); i.src = x; await i.decode().catch(() => {}); return i.naturalWidth ? '' : x; })).then(r => r.filter(Boolean)), [...seen]), []); await p.context().close();
  };
  // Nhạc nền: tắt thì không tải, bật thì kêu, đang đọc thì im, sang màn học từ thì ngừng
  const tune = async () => {
    const p = await open('ok', phone), got = []; p.on('request', q => q.url().includes('/nhac/') && got.push(q.url()));
    await p.evaluate(() => { const old = AudioNode.prototype.connect; AudioNode.prototype.connect = function (to, ...a) { if (to instanceof AudioDestinationNode && this.context.sampleRate === 24000) window.__out = this; return old.call(this, to, ...a); }; });
    const loud = want => p.waitForFunction(w => (window.__out?.gain.value > .3) === w && window.__out, want, { polling: 50 });
    await p.goto(url + '#/caidat'); await p.getByRole('heading', { name: 'Tiếng động' }).click(); await p.waitForTimeout(200); assert.equal(got.length, 0, 'tắt sẵn');
    await p.getByLabel('Nhạc nền').selectOption('true'); await loud(true); assert.equal(got.length, 1); assert.equal((await st(p)).settings.music, true);
    await p.evaluate(() => import('./js/speech.js').then(m => { speechSynthesis.speak = () => {}; m.speak('hello'); })); await p.waitForFunction(() => window.__out.gain.value < .02, null, { timeout: 1500 }); await p.evaluate(() => import('./js/speech.js').then(m => m.stopAll())); await loud(true);
    await p.goto(url + '#/ipa'); await p.waitForFunction(() => window.__out.context.state === 'suspended'); await p.goto(url + '#/'); await loud(true); assert.equal(got.length, 1, 'chỉ tải một lần');
    await p.goto(url + '#/caidat'); await p.getByLabel('Nhạc nền').selectOption('false'); await p.waitForFunction(() => window.__out.context.state === 'suspended'); await p.context().close();
  };
  // Đọc theo: giọng báo từng từ, giọng không báo, không có giọng, dừng khi rời màn hay ẩn tab, mất mạng, không đụng tới lịch ôn
  const { wordImage } = await import('../js/hinh-tu.js'), bare = (await import('../js/vocab.js')).TOPICS.find(t => !wordImage(t.words[0])); // chủ đề có từ đầu tiên chỉ để bảng chữ
  const along = async () => {
    const voice = (p, words, slow = 150) => p.evaluate(([words, slow]) => { let t = []; window.__u = []; speechSynthesis.cancel = () => { t.forEach(clearTimeout); __log.push('cancel'); }; speechSynthesis.speak = u => { __u.push([u.text, u.rate]); let at = 0; const w = u.text.split(' '); t = [setTimeout(() => u.onstart?.(), 40), ...(words ? w.map((x, i) => { const c = at; at += x.length + 1; return setTimeout(() => u.onboundary?.({ name: 'word', charIndex: c }), 60 + i * slow); }) : []), setTimeout(() => u.onend(), 80 + w.length * slow)]; }; }, [words, slow]);
    const p = await open('ok', phone), tag = t => p.locator('.doc-luot', { hasText: t }).waitFor(), cards = async () => JSON.stringify((await st(p))?.cards ?? {});
    await p.evaluate(() => { const today = new Date().toLocaleDateString('sv'), next = new Date(Date.now() + 864e5).toLocaleDateString('sv'); const s = { cards: { 'cd-an-uong-2': { step: 0, due: next, lapses: 0 }, 'cd-an-uong-1': { step: 0, due: next, lapses: 0 }, 'bac-abroad': { step: 0, due: today, lapses: 0 } } }; localStorage.setItem('meo-tap-noi', JSON.stringify(s)); }); await p.reload(); const before = await cards();
    await voice(p, true); assert.ok(await p.evaluate(() => document.querySelector('.duoi form').nextElementSibling.matches('.doc-vao')), 'nằm ngay dưới ô tra từ');
    await p.locator('.doc-vao').click(); await p.getByRole('heading', { name: 'Từ hôm nay', exact: true }).waitFor(); assert.equal(await p.locator('.doc-o li').count(), 26); await fits(p, 'đọc theo, chọn bài'); await shot(p, 'doc-theo-chon');
    await p.getByRole('link', { name: 'Đọc cùng mèo' }).click(); await tag('Mèo đọc trước'); assert.equal(await p.locator('.doc-vach i').count(), 5); assert.equal(await p.locator('.doc-bang b').innerText(), 'order'); await fits(p, 'đọc theo, phát'); for (const width of [320, 360, 375]) { await p.setViewportSize({ width, height: 667 }); assert.ok(await p.evaluate(() => [...document.querySelectorAll('.doc-nut button:not(.doc-choi)')].every(b => { const r = document.createRange(); r.selectNodeContents(b); return r.getBoundingClientRect().height < parseFloat(getComputedStyle(b).lineHeight) * 2.5; })), 'nút tối đa 2 dòng ở ' + width); await fits(p, 'nút đọc theo ' + width); } await p.setViewportSize(phone); await shot(p, 'doc-theo-phat');
    // giọng báo từ: chữ sáng đi hết câu rồi tới lượt người học
    await p.evaluate(() => { window.__lit = []; new MutationObserver(() => { const x = document.querySelector('.doc-cau .nay')?.textContent; if (x && x !== __lit.at(-1)) __lit.push(x); }).observe(document.querySelector('.doc-cau'), { subtree: true, attributes: true }); });
    await tag('Tới lượt bạn đọc'); assert.deepEqual(await p.evaluate(() => __lit.slice(0, 5)), ['Are', 'you', 'ready', 'to', 'order?']); assert.equal((await p.evaluate(() => __u[0]))[0], 'Are you ready to order?');
    await tag('Mèo đọc trước'); assert.equal(await p.locator('.doc-bang b').innerText(), 'ingredient'); assert.ok((await st(p)).settings.follow.pace[0] < 1, 'giọng nhanh thì nhớ là nhanh');
    // giọng không báo từ thì vẫn chạy
    await voice(p, false, 260); await tap(p, 'Câu trước'); await p.evaluate(() => { __lit.length = 0; }); await tag('Tới lượt bạn đọc'); assert.ok((await p.evaluate(() => __lit.length)) >= 4, 'chữ phải chạy theo ước lượng');
    // câu sau: đang đọc thì đọc luôn câu kế, đang dừng thì chỉ đổi câu, tới câu cuối thì nút mờ
    const word = () => p.locator('.doc-bang b').innerText(), next = p.getByRole('button', { name: 'Câu sau', exact: true }); let from = await word(), heard = await p.evaluate(() => __u.length); await next.click(); assert.notEqual(await word(), from); await p.waitForFunction(n => __u.length > n, heard); await tap(p, 'Dừng'); await tag('Đang dừng');
    heard = await p.evaluate(() => __u.length); while (await next.getAttribute('aria-disabled') !== 'true') { from = await word(); await next.click(); assert.notEqual(await word(), from); } await tag('Câu 5'); from = await word(); await next.click({ force: true }); assert.equal(await word(), from); await p.waitForTimeout(1200); assert.equal(await p.evaluate(() => __u.length), heard, 'đang dừng thì không tự đọc'); for (let i = 0; i < 4; i++) await tap(p, 'Câu trước'); await tag('Câu 1'); await tap(p, 'Phát');
    // nút bật tắt được nhớ
    await tap(p, 'Đọc chậm'); await tap(p, 'Hiện nghĩa'); await tap(p, 'Chờ mình đọc'); assert.ok(!await p.locator('.doc-nghia').isVisible()); await tap(p, 'Dừng'); await tag('Đang dừng');
    /* Playwright tự tính là đã bấm màn hình, nên phải giả trang vừa mở, chưa ai bấm */ await p.addInitScript(() => { if (sessionStorage.moi) { delete sessionStorage.moi; Object.defineProperty(navigator, 'userActivation', { configurable: true, value: { hasBeenActive: false } }); } }); await p.evaluate(() => { sessionStorage.moi = '1'; }); await p.reload(); await tag('Bấm nút đỏ để nghe'); await p.evaluate(() => { delete navigator.userActivation; }); for (const [n, v] of [['Đọc chậm', 'true'], ['Hiện nghĩa', 'false'], ['Chờ mình đọc', 'false']]) assert.equal(await p.getByRole('button', { name: n, exact: true }).getAttribute('aria-pressed'), v, n);
    // chạy tới hết, không chờ người học
    await voice(p, true, 10); await tap(p, 'Phát'); await p.locator('.doc-luot', { hasText: 'Xong cả 5 câu!' }).waitFor({ timeout: 15000 }); const said = await p.evaluate(() => __u); assert.equal(said.length, 5); assert.equal(said[0][1], .65);
    // ẩn tab thì dừng hẳn, hiện lại không tự đọc tiếp
    const hide = on => p.evaluate(on => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => on }); document.dispatchEvent(new Event('visibilitychange')); }, on);
    await tap(p, 'Phát'); await p.waitForFunction(() => __u.length === 6); await p.evaluate(() => { __log.length = 0; }); await hide(true); await tag('Đang dừng'); assert.ok(await p.evaluate(() => __log.includes('cancel'))); await hide(false); await p.waitForTimeout(1300); assert.equal(await p.evaluate(() => __u.length), 6);
    // rời màn thì dừng hẳn
    await tap(p, 'Phát'); await p.waitForFunction(() => __u.length === 7); await p.evaluate(() => { __log.length = 0; }); await p.getByRole('link', { name: 'Quay lại' }).click(); await p.getByRole('heading', { name: 'Từ hôm nay', exact: true }).waitFor(); assert.ok(await p.evaluate(() => __log.includes('cancel'))); await p.waitForTimeout(1300); assert.equal(await p.evaluate(() => __u.length), 7);
    // chủ đề: lượt sau là 5 câu kế. Từ theo bậc: bảng chỉ có chữ
    await p.locator('.doc-o a', { hasText: bare.name }).click(); const one = await p.locator('.doc-bang b').innerText(); assert.equal(await p.locator('.doc-bang img').count(), 0, 'không mượn hình chủ đề'); await p.locator('.doc-luot', { hasText: 'Xong cả 5 câu!' }).waitFor({ timeout: 15000 }); await tap(p, 'Đọc 5 câu tiếp'); await tag('Mèo đọc trước'); assert.notEqual(await p.locator('.doc-bang b').innerText(), one);
    await p.goto(url + '#/doctheo/B1'); await p.locator('.doc-giay.chu').waitFor(); assert.equal(await cards(), before, 'không đổi lịch ôn'); assert.deepEqual((await st(p)).chua ?? [], []);
    // mất mạng
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.goto(url + '#/doctheo/an-uong'); await p.reload(); await p.locator('.doc-bang').waitFor(); await p.waitForTimeout(500); await p.context().setOffline(true); await p.reload(); await voice(p, true, 10); await tap(p, 'Phát'); await p.locator('.doc-luot', { hasText: 'Xong cả 5 câu!' }).waitFor({ timeout: 15000 });
    assert.ok(await p.evaluate(() => Promise.all([...document.querySelectorAll('.doc-phat img')].map(i => fetch(i.src).then(r => r.ok))).then(x => x.every(Boolean)))); await p.context().close();
    // không có giọng: chữ vẫn chạy và nói rõ lý do. Học xong có nút phụ
    const q = await open('novoice', { width: 375, height: 667 }, '#/tuvung/an-uong/hoc'); await finishLearn(q); await fits(q, 'học xong'); assert.equal(await q.locator('.nut .main').innerText(), 'Học 5 từ tiếp'); const saved = JSON.stringify((await st(q)).cards); await tap(q, 'Đọc theo 5 từ này');
    await q.getByText('Máy chưa có giọng tiếng Anh').waitFor(); await q.locator('.doc-cau .nay').waitFor(); await q.locator('.doc-luot', { hasText: 'Tới lượt bạn đọc' }).waitFor(); await fits(q, 'không có giọng'); assert.equal(JSON.stringify((await st(q)).cards), saved); await q.context().close();
    const r = await open('calm', phone, '#/doctheo'); await r.getByRole('link', { name: 'Đọc cùng mèo' }).click(); await r.locator('.doc-bang').waitFor(); assert.ok((await r.locator('.doc-bang').boundingBox()).y >= 0, 'giảm chuyển động thì bảng hiện luôn'); await r.context().close();
  };
  // Hình từng từ: chỉ tải khi mở chủ đề đó, đã mở thì mất mạng vẫn xem được
  const pictures = async () => {
    const p = await open('ok', phone), seen = () => p.waitForFunction(() => { const i = document.querySelector('.doc-bang img'); return i?.complete && i.naturalWidth > 0 && i.src; }).then(x => x.jsonValue());
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); asked.length = 0;
    await p.goto(url + '#/doctheo'); await p.locator('.doc-o.bac').waitFor(); await p.goto(url + '#/doctheo/' + bare.id); await p.locator('.doc-giay.chu').waitFor(); await p.waitForTimeout(300); assert.deepEqual(asked, [], 'chưa mở Ăn uống thì chưa tải');
    await p.goto(url + '#/doctheo/an-uong'); assert.match(await seen(), /hinh\/tu\/an-uong\/order\.webp$/); await p.waitForTimeout(500); assert.equal(new Set(asked).size, 15, 'mở chủ đề thì tải đủ hình của chủ đề đó'); const count = asked.length;
    await p.context().setOffline(true); await p.reload(); await p.goto(url + '#/'); await p.goto(url + '#/doctheo/an-uong'); await seen(); assert.ok(await p.evaluate(() => fetch('hinh/tu/an-uong/eat-out.webp').then(r => r.ok)), 'hình cùng chủ đề chưa tới lượt cũng xem được'); await p.context().setOffline(false);
    await p.reload(); await p.goto(url + '#/'); await p.goto(url + '#/doctheo/an-uong'); await seen(); assert.equal(asked.length, count, 'có rồi thì không tải lại');
    await p.goto(url + '#/doctheo/cam-xuc'); await p.locator('.doc-bang b', { hasText: 'excited' }).waitFor(); assert.match(await seen(), /cam-xuc\/excited/); assert.ok(await p.evaluate(() => caches.keys().then(k => k.includes('thu-vien-hinh-2'))), 'hình từ có kho riêng');
    const turn = await p.evaluate(async () => { const m = await import('./js/bac.js'); await m.loadLevels(); return Math.floor(m.wordsOf('A1').filter(w => w.en).findIndex(w => w.word === 'cup') / 5); });
    await p.evaluate(turn => { const s = JSON.parse(localStorage.getItem('meo-tap-noi') || '{}'); s.settings = { ...s.settings, follow: { ...s.settings?.follow, at: { A1: turn } } }; localStorage.setItem('meo-tap-noi', JSON.stringify(s)); }, turn);
    const cup = async () => { await p.goto(url + '#/doctheo/A1'); await p.reload(); await p.locator('.doc-bang').waitFor(); for (let i = 0; i < 5 && await p.locator('.doc-bang b').innerText() !== 'cup'; i++) { const b = await p.locator('.doc-bang b').innerText(); if (await p.getByRole('button', { name: 'Phát', exact: true }).count()) await tap(p, 'Phát'); await p.waitForFunction(b => document.querySelector('.doc-bang b').innerText !== b, b, { timeout: 15000 }); } assert.match(await seen(), /hinh\/tu\/a1\/cup\.webp$/); };
    await cup(); await p.waitForTimeout(300); await p.context().setOffline(true); await cup(); await p.context().close();
  };
  // Gõ gần đúng: nhắc rồi cho gõ lại một lần. Từ khác có thật thì sai luôn, có nghĩa
  const nearMiss = async () => {
    const p = await open('ok', { width: 375, height: 667 }), card = { step: 1, due: '2020-01-01', lapses: 0 }, box = p.locator('.answer input'), id = 'cd-cong-viec-1', cards = async () => (await st(p)).cards[id];
    const start = async (word = id) => { await seed(p, { cards: { [word]: card } }); await p.goto(url + '#/'); await p.goto(url + '#/5phut'); await box.waitFor(); }, send = async t => { await box.fill(t); await tap(p, 'Kiểm tra'); };
    for (const [typed, note] of [['deadlin', 'Gần đúng rồi, xem lại chính tả'], ['dead line', 'Gần đúng rồi, xem lại chính tả'], ['deadlines', 'Đúng từ, xem lại dạng trong câu']]) {
      await start(); await send(typed); await p.getByText(note).waitFor(); assert.doesNotMatch(await p.locator('.the').innerText(), /deadline\b/, 'chưa hiện đáp án'); assert.equal((await cards()).step, 1, 'chưa ghi điểm');
      await tap(p, 'Kiểm tra'); assert.ok(await box.isVisible(), 'lỡ bấm hai lần thì không mất lượt'); await send('deadline'); await p.locator('.good').waitFor(); await tap(p, 'Xem kết quả'); assert.deepEqual([(await cards()).step, (await cards()).lapses], [2, 0], 'gõ lại đúng thì tính đúng');
    }
    await start(); await send('deadlin'); await p.waitForTimeout(750); await send('deadlime'); await p.locator('.bad').waitFor(); assert.equal(await p.locator('.heard .lech').innerText(), 'm'); assert.match(await p.locator('.heard').innerText(), /Bạn gõ: deadlime/); await tap(p, 'Từ tiếp theo'); assert.deepEqual([(await cards()).step, (await cards()).lapses], [0, 1]);
    await start('cd-cong-viec-2'); await send('design'); await p.locator('.bad').waitFor(); await p.getByText('“design” nghĩa là: thiết kế.').waitFor();
    for (const [typed, note] of [['apply', 'Đúng rồi nhưng còn thiếu một từ'], ['apply to', 'Xem lại giới từ']]) { await start('cd-cong-viec-2'); await send(typed); await p.getByText(note, { exact: true }).waitFor(); assert.doesNotMatch(await p.locator('.the').innerText(), /apply for/); await send('apply for'); await p.locator('.good').waitFor(); await tap(p, 'Xem kết quả'); assert.equal((await st(p)).cards['cd-cong-viec-2'].step, 2); }
    // thoát khi vừa được nhắc: chưa trả lời nên thẻ còn nguyên
    await start(); await send('deadlin'); await p.goto(url + '#/'); assert.deepEqual(await cards(), card); await p.context().close();
  };
  // Kiểu câu đổi theo mức nhớ
  const kinds = async () => {
    const p = await open('ok', { width: 375, height: 667 }), box = p.locator('.answer input'), at = (step, extra = {}) => ({ step, due: '2020-01-01', lapses: 0, ...extra }), text = () => p.locator('.the').innerText();
    const start = async (cards, settings = {}) => { await seed(p, { cards, settings }); await p.goto(url + '#/'); await p.goto(url + '#/5phut'); await box.waitFor(); await p.waitForTimeout(150); };
    for (const step of [0, 1]) { await start({ 'cd-cong-viec-1': at(step) }); assert.match(await text(), /hạn chót[^]*Hạn chót là thứ Sáu/); assert.equal(await p.locator('.anh-tu').count(), 1); }
    // mức 2: nghe, không lộ nghĩa, hình, câu
    await start({ 'cd-cong-viec-1': at(2) }); assert.doesNotMatch(await text(), /hạn chót|Friday/i); assert.equal(await p.locator('.anh-tu').count(), 0); assert.ok((await p.evaluate(() => __log)).includes('say:deadline'));
    for (const b of ['Nghe từ', 'Nghe chậm', 'Nghe câu']) await tap(p, b); assert.ok((await p.evaluate(() => __log)).includes('say:The deadline is this Friday.')); await box.fill('deadline'); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); assert.match(await text(), /hạn chót/); assert.equal(await p.locator('.anh-tu').count(), 1); await tap(p, 'Xem kết quả'); assert.equal((await st(p)).cards['cd-cong-viec-1'].step, 3);
    await start({ 'cd-di-lai-13': at(2) }); assert.match(await text(), /The bus _+ is very cheap/, 'từ đồng âm có kèm câu'); assert.doesNotMatch(await text(), /tiền vé/);
    await p.setViewportSize({ width: 360, height: 640 }); assert.ok(await p.evaluate(() => Math.max(...[...document.querySelectorAll('.ba .btn')].map(x => x.getBoundingClientRect().right)) <= document.querySelector('.answer .field').getBoundingClientRect().right + 1), 'hàng nút nghe nằm trong lề'); await p.setViewportSize({ width: 375, height: 667 });
    // không nghe được: đổi cho cả lượt, chưa tính điểm
    await start({ 'cd-cong-viec-1': at(2), 'cd-cong-viec-2': at(2, { due: '2020-01-02' }) }); await tap(p, 'Không nghe được lúc này'); await p.getByText('hạn chót', { exact: true }).waitFor(); assert.equal((await st(p)).cards['cd-cong-viec-1'].step, 2); await box.fill('deadline'); await tap(p, 'Kiểm tra'); await tap(p, 'Từ tiếp theo'); await box.waitFor(); assert.equal(await p.getByText('Nghe từ').count(), 0, 'cả lượt không hỏi nghe nữa'); assert.equal(await p.locator('.card > .vi.big').count(), 1);
    // mức 3: hình và câu, “Xem nghĩa” không tính sai; bàn phím mở vẫn đủ hình, ô gõ, nút
    await start({ 'cd-cong-viec-1': at(3) }); assert.match(await text(), /is this Friday/); assert.doesNotMatch(await text(), /hạn chót/i); assert.equal(await p.locator('.anh-tu').count(), 1);
    for (const height of [380, 667]) { await p.setViewportSize({ width: 360, height }); await p.waitForTimeout(150); const [i, f, n] = await Promise.all(['.anh-tu', '.answer input', '.nut'].map(x => p.locator(x).boundingBox())); assert.ok(i.height > 60 && f.y + f.height <= n.y + 1 && n.y + n.height <= height + 1, 'bàn phím mở, cao ' + height); assert.ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'không phải cuộn'); }
    await tap(p, 'Xem nghĩa'); await p.getByText('hạn chót', { exact: true }).waitFor(); assert.equal(await p.getByRole('button', { name: 'Xem nghĩa' }).count(), 0); await box.fill('deadline'); await tap(p, 'Kiểm tra'); await tap(p, 'Xem kết quả'); assert.deepEqual([(await st(p)).cards['cd-cong-viec-1'].step, (await st(p)).cards['cd-cong-viec-1'].lapses], [4, 0]);
    await start({ 'bac-idea': at(4) }); assert.match(await text(), /That’s a good|That's a good/); assert.equal(await p.locator('.anh-tu').count(), 0); await p.getByRole('button', { name: 'Xem nghĩa' }).waitFor();
    // quên thì hỏi lại bằng kiểu dễ
    await tap(p, 'Không biết'); await tap(p, 'Từ tiếp theo'); await p.getByText('Thử lại từ vừa quên').waitFor(); assert.equal(await p.locator('.card > .vi.big').count(), 1);
    // tắt trong Cài đặt, hình hỏng, không có giọng: về kiểu cũ
    await p.goto(url + '#/caidat'); await p.getByLabel('Đổi kiểu câu khi ôn').selectOption('false'); assert.equal((await st(p)).settings.vary, false); await start({ 'cd-cong-viec-1': at(3) }, { vary: false }); assert.match(await text(), /hạn chót/);
    await p.context().route('**/hinh/tu/**', r => r.fulfill({ status: 200, contentType: 'image/webp', body: 'x' })); await start({ 'cd-cong-viec-3': at(3) }); await p.locator('.card > .vi.big').waitFor(); assert.equal(await p.locator('.anh-tu').count(), 0); await p.context().close();
    const q = await open('novoice', { width: 375, height: 667 }); await seed(q, { cards: { 'cd-cong-viec-1': at(2) } }); await q.goto(url + '#/5phut'); await q.getByText('hạn chót', { exact: true }).waitFor(); assert.equal(await q.locator('#toast').isVisible(), false, 'không báo lỗi'); await q.context().close();
  };
  // Hỏi trình độ: chỉ người chưa học gì, hỏi một lần, trang chính theo lựa chọn
  const askPath = async () => {
    const p = await open('ok', { width: 375, height: 667 }), box = p.locator('.lang .the'), again = async state => { await seed(p, state); await p.goto(url + '#/'); await box.waitFor(); await p.waitForTimeout(300); };
    await p.getByRole('heading', { name: 'Bạn ở mức nào?' }).waitFor(); assert.ok((await p.getByRole('button', { name: 'Để sau' }).boundingBox()).y + 44 <= 667, 'thấy hết lựa chọn mà không phải cuộn');
    await p.getByRole('button', { name: /^Mới bắt đầu/ }).click(); await box.getByText('Nền tảng 1').waitFor(); assert.equal((await st(p)).path, 'A1'); await p.reload(); await box.getByText('Nền tảng 1').waitFor(); await p.waitForTimeout(300); await box.locator('.main').click(); await p.getByText(/1\/\d+$/).waitFor(); assert.match(p.url(), /nen-1\/hoc/);
    await tap(p, 'Biết rồi'); await p.goto(url + '#/'); await box.getByText('Học tiếp Nền tảng 1').waitFor();
    // tự mở phần khác để học thì trang chính theo phần đó
    await p.goto(url + '#/tuvung/mua-sam/hoc'); await p.locator('.the .en').first().waitFor(); assert.equal((await st(p)).path, 'chu-de'); await p.goto(url + '#/'); await box.getByText('Bắt đầu với 5 từ').waitFor();
    await again({}); await p.getByRole('button', { name: /^Khá rồi/ }).click(); await box.getByText(/bậc B1/).waitFor(); await p.waitForTimeout(300); await box.locator('.main').click(); await p.getByText(/1\/\d+$/).waitFor();
    await again({}); await p.getByRole('button', { name: /^Biết cơ bản/ }).click(); await box.getByText('Chủ đề Công việc').waitFor(); assert.match(await box.locator('.main').getAttribute('href'), /cong-viec\/hoc/);
    await again({}); await p.getByRole('button', { name: 'Để sau' }).click(); await box.getByText('Bắt đầu với 5 từ').waitFor(); await p.reload(); await box.getByText('Bắt đầu với 5 từ').waitFor();
    await p.goto(url + '#/caidat'); await p.getByLabel('Trình độ của bạn').selectOption('A1'); await p.goto(url + '#/'); await box.getByText('Nền tảng 1').waitFor();
    // tiến độ của bản 55, không có trường mới: không hỏi, trang chính như cũ
    await again({ cards: { 'cd-cong-viec-1': { step: 2, due: '2099-01-01', lapses: 0 } }, settings: { rate: 1 } }); await box.getByText('Hôm nay đã ôn xong').waitFor(); await box.getByText('Học tiếp chủ đề Công việc').waitFor(); await again({ chua: ['bac-cat'] }); assert.equal(await p.getByText('Bạn ở mức nào?').count(), 0);
    await p.context().close();
  };
  // Người mới chọn trình độ ngay lần đầu vào rồi mất mạng: vẫn học được
  const offlinePick = async () => {
    for (const [name, then] of [[/^Mới bắt đầu/, '#/bac/B1'], [/^Khá rồi/, '#/bac/B1'], [/^Biết cơ bản/, '#/bac/B1']]) {
      const p = await open('ok', phone); await p.getByRole('button', { name }).click();
      const kept = () => p.evaluate(() => caches.match('data/tu-theo-bac.txt').then(Boolean)); for (let n = 0; !await kept(); n++) { assert.ok(n < 40, 'chưa giữ được danh sách bậc: ' + name); await p.waitForTimeout(150); }
      await p.context().setOffline(true); await p.reload(); await p.goto(url + then); await p.locator('.packs li').first().waitFor(); await p.context().close();
    }
  };
  // Bấm chọn khi service worker chưa kịp nhận trang: vẫn phải giữ được danh sách
  const earlyPick = async () => {
    const c = await b.newContext({ viewport: phone }), p = await c.newPage(), slow = url.replace('localhost', '127.0.0.1'); c.setDefaultTimeout(8000); p.on('pageerror', e => errors.push(e.message));
    await p.goto(slow); await p.getByRole('button', { name: /^Mới bắt đầu/ }).click(); assert.equal(await p.evaluate(() => !!navigator.serviceWorker.controller), false, 'bấm trước khi service worker nhận trang');
    const kept = () => p.evaluate(() => caches.match('data/tu-theo-bac.txt').then(Boolean)); for (let n = 0; !await kept(); n++) { assert.ok(n < 60, 'chưa giữ được danh sách bậc'); await p.waitForTimeout(150); }
    await c.setOffline(true); await p.reload(); await p.goto(slow + '#/bac/A1'); await p.locator('.packs li').first().waitFor(); await c.close();
  };
  // Tra từ: nghĩa trên thẻ đứng đầu
  const cardFirst = async () => {
    const p = await open('ok', phone, '#/tra/holiday'); await p.locator('.senses li').first().waitFor(); assert.equal(await p.locator('.senses li p').first().innerText(), 'kỳ nghỉ; ngày lễ', 'nghĩa trên thẻ không có nhãn từ loại');
    await p.getByRole('searchbox').fill('ngày nghỉ'); await p.locator('.viet button', { hasText: 'holiday' }).getByText('kỳ nghỉ; ngày lễ · ', { exact: false }).waitFor(); await p.context().close();
  };
  // Gợi ý nghĩa khi tự thêm từ: cùng quy tắc với Tra từ
  const hints = async () => {
    const p = await open('ok', phone, '#/tuvung/them'), word = p.getByLabel('Từ hoặc cụm từ'), chips = p.locator('.chips li');
    for (const [w, first] of [['land', 'đất, đất liền; hạ cánh'], ['mean', 'có nghĩa là; muốn nói; xấu tính, keo kiệt'], ['who', 'ai']]) { await word.fill(w); await p.waitForFunction(t => document.querySelector('.chips li')?.innerText === t, first).catch(async () => assert.equal(await chips.first().innerText(), first, w)); }
    await p.context().close();
  };
  // “Biết rồi” khi học từ theo chủ đề
  const knowWord = async () => {
    const p = await open('ok', { width: 375, height: 667 }), word = () => p.locator('.the .en').first().innerText(), far = '9999-12-31', cards = async () => (await st(p)).cards; await seed(p, { path: 'sau' }); await p.goto(url + '#/tuvung/cong-viec/hoc'); await p.locator('.the .en').first().waitFor();
    assert.equal(await word(), 'deadline'); await tap(p, 'Biết rồi'); assert.equal((await cards())['cd-cong-viec-1'].due, far); assert.notEqual(await word(), 'deadline'); await p.getByText('1/5').waitFor();
    await tap(p, 'Hoàn tác'); assert.equal(await word(), 'deadline'); assert.deepEqual(await cards(), {}); assert.equal(await p.getByRole('button', { name: 'Hoàn tác' }).count(), 0);
    await tap(p, 'Biết rồi'); const met = []; for (let i = 1; i <= 5; i++) { await p.getByText(`${i}/5`).waitFor(); met.push(await word()); await tap(p, 'Tiếp'); } assert.equal(new Set(met).size, 5, 'đủ 5 từ khác nhau'); assert.ok(!met.includes('deadline')); await p.locator('.answer input').waitFor(); await fits(p, 'hoàn tác');
    // thoát giữa chừng: từ đã biết còn nguyên, không vào lượt ôn
    await p.goto(url + '#/tuvung/cong-viec'); await p.getByText(/Đã biết 1\/\d+ từ/).first().waitFor(); await p.goto(url + '#/'); await p.getByText('Bắt đầu với 5 từ').waitFor();
    // màn nhỏ, câu dài: nút không che dòng dịch
    await p.setViewportSize({ width: 360, height: 640 }); await seed(p, { path: 'sau', cards: { 'cd-cong-viec-1': { step: 0, due: '2099-01-01', lapses: 0 } } }); await p.goto(url + '#/tuvung/cong-viec/hoc'); await p.getByText('apply for').first().waitFor(); await p.waitForTimeout(200); assert.ok(await p.evaluate(() => document.querySelector('.the .dich').getBoundingClientRect().bottom <= document.querySelector('.nut .main').getBoundingClientRect().top && document.documentElement.scrollHeight <= innerHeight), 'nút che dòng dịch');
    // còn 2 từ: một từ học, một từ biết. Rồi biết hết cả
    const { TOPICS } = await import('../js/vocab.js'), ids = TOPICS[0].words.map(w => w.id), done = n => Object.fromEntries(ids.slice(0, ids.length - n).map(id => [id, { step: 1, due: '2099-01-01', lapses: 0 }]));
    await seed(p, { cards: done(2) }); await p.goto(url + '#/tuvung/cong-viec/hoc'); await p.getByText('1/2').waitFor(); await tap(p, 'Biết rồi'); await p.getByText('1/1').waitFor(); await tap(p, 'Biết rồi'); await p.getByRole('heading', { name: 'Biết hết rồi' }).waitFor(); assert.doesNotMatch(await p.locator('.the').innerText(), /0 từ/); await fits(p, 'biết hết');
    await tap(p, 'Hoàn tác'); await p.getByText('1/1').waitFor(); await tap(p, 'Tiếp'); await p.locator('.answer input').fill(TOPICS[0].words.at(-1).en.match(/\{([^}]+)/)[1]); await tap(p, 'Kiểm tra'); await p.locator('.good').waitFor(); await tap(p, 'Xem kết quả'); await p.getByRole('heading', { name: 'Xong 1 từ' }).waitFor(); await p.getByText('Nhớ đủ 1 từ').waitFor();
    await p.goto(url + '#/tuvung/cong-viec'); await p.getByText(`Đã học ${ids.length - 1}, đã biết 1 từ`).first().waitFor(); await p.context().close();
  };
  // Hình trên thẻ học, thẻ ôn, tra từ
  const cardPictures = async () => {
    const size = { width: 375, height: 667 }, card = { step: 1, due: '2020-01-01', lapses: 0 }, pic = p => p.locator('.anh-tu'), ready = p => p.waitForFunction(() => { const i = document.querySelector('.anh-tu'); return i?.complete && i.naturalWidth > 0 && i.src; }).then(x => x.jsonValue());
    const p = await open('ok', size), got = []; p.on('request', q => /hinh\/tu\//.test(q.url()) && got.push(q.url().split('/tu/')[1]));
    const { TOPICS } = await import('../js/vocab.js'), { slug } = await import('../js/hinh-tu.js'), five = TOPICS.find(t => t.id === 'mua-sam').words.slice(0, 5).map(w => `mua-sam/${slug(w.word)}.webp`).sort();
    await p.goto(url + '#/tuvung/mua-sam/hoc'); assert.match(await ready(p), /mua-sam\//); await p.waitForTimeout(300); assert.deepEqual([...new Set(got)].sort(), five, 'chỉ tải hình của lượt đang học');
    assert.ok((await pic(p).boundingBox()).width > 140, 'thẻ từ mới: hình to'); assert.ok((await p.locator('.the').boundingBox()).y + (await p.locator('.the').boundingBox()).height <= (await p.locator('.nut .main').boundingBox()).y + 2, 'nút không đè lên thẻ');
    // ôn gõ từ: có hình ngay khi hỏi; bàn phím mở thì ô gõ và nút vẫn trong màn
    const ask = async id => { await seed(p, { cards: { [id]: card } }); await p.goto(url + '#/'); await p.goto(url + '#/5phut'); await p.locator('.answer input').waitFor(); };
    const beside = async sel => { let was = ''; for (let n = 0, now; n < 30; n++) { now = JSON.stringify([await p.locator(sel).boundingBox(), await pic(p).boundingBox()]); if (now === was) break; was = now; await p.waitForTimeout(80); } /* chờ thẻ bay vào xong rồi mới đo */ const t = await p.locator(sel).boundingBox(), i = await pic(p).boundingBox(); assert.ok(i.x >= t.x + t.width - 1 && i.y < t.y + t.height && t.y < i.y + i.height, 'hình phải nằm cạnh ' + sel); };
    await ask('cd-mua-sam-5'); await ready(p); await beside('.card > .vi.big'); await fits(p, 'thẻ ôn có hình');
    for (const height of [420, 380, 330]) { await p.setViewportSize({ width: 375, height }); await p.waitForTimeout(100); const f = await p.locator('.answer input').boundingBox(), n = await p.locator('.nut').boundingBox(); assert.ok(f.y > 0 && f.y + f.height <= n.y + 4 && n.y + n.height <= height + 1, `bàn phím mở, cao ${height}: ô gõ hoặc nút bị đẩy ra`); if (height < 381) assert.ok(!await pic(p).isVisible()); }
    await p.setViewportSize(size); await tap(p, 'Không biết'); await p.locator('.verdict').waitFor(); await ready(p); await beside('.card > .vi.big');
    // chưa có hình, hoặc từ chỉ học bằng câu: không có ô nào
    for (const id of ['bac-idea', 'cd-xa-hoi-2', 'tu-ke-hoach-2']) { await ask(id); assert.equal(await pic(p).count(), 0, id); await tap(p, 'Không biết'); await p.locator('.verdict').waitFor(); assert.equal(await pic(p).count(), 0, id); }
    // hình mới và từ khóa 10 bài dùng chung hình
    for (const [id, src] of [['bac-between', /a1\/between/], ['tu-lua-chon-2', /a2\/repair/], ['cd-moi-truong-1', /moi-truong\//], ['cd-xa-hoi-1', /xa-hoi\/government/]]) { await ask(id); assert.match(await ready(p), src); await beside('.card > .vi.big'); await fits(p, id); }
    // nghe rồi gõ: chỉ hiện sau khi trả lời
    await seed(p, { cards: { 'cd-an-uong-1': card } }); await p.goto(url + '#/tuvung/an-uong/nghe'); await p.locator('.answer input').waitFor(); await p.waitForTimeout(200); assert.equal(await pic(p).count(), 0, 'câu nghe không được lộ hình'); await tap(p, 'Không biết'); assert.match(await ready(p), /an-uong\/order/);
    // lật thẻ: mặt trước không có hình
    await p.goto(url + '#/tuvung/an-uong/the'); await p.getByRole('button', { name: 'Lật thẻ' }).waitFor(); assert.equal(await pic(p).count(), 0); await tap(p, 'Lật thẻ'); await ready(p);
    await p.goto(url + '#/tra/bear'); assert.match(await ready(p), /a1\/bear/); await beside('.entry > .small'); await p.goto(url + '#/tra/afford'); await p.locator('.entry .en', { hasText: 'afford' }).waitFor(); assert.equal(await pic(p).count(), 0); await p.context().close();
    // mất mạng mà chưa có hình: hình biến mất, không có ô vỡ, học tiếp bình thường
    const q = await open('ok', size); await q.evaluate(() => navigator.serviceWorker.ready); await q.waitForFunction(() => navigator.serviceWorker.controller); await q.waitForTimeout(300); q.removeAllListeners('console'); await q.context().setOffline(true);
    await q.goto(url + '#/tuvung/nha-o/hoc'); await q.locator('.card .tu').waitFor(); await q.waitForFunction(() => !document.querySelector('.anh-tu')); for (let i = 0; i < 5; i++) await tap(q, 'Tiếp'); await q.locator('.answer input').waitFor(); assert.equal(await pic(q).count(), 0);
    await q.context().setOffline(false); await q.goto(url + '#/'); await q.goto(url + '#/tuvung/nha-o/hoc'); await q.waitForTimeout(400); await tap(q, 'Tiếp'); await ready(q); await q.context().close(); // có mạng lại thì hiện lại
  };
  // Học hết 5 từ mới bằng “Không biết” rồi gõ lại cho đúng
  const finishLearn = async p => { const met = {}; for (let n = 0; !(await p.locator('.bao-xong').count()); n++) { assert.ok(n < 40); if (await p.locator('.answer input:enabled').count()) { const key = await p.locator('.card > .vi.big').innerText(); if (met[key]) { await p.locator('.answer input').fill(met[key]); await tap(p, 'Kiểm tra'); } else { await tap(p, 'Không biết'); met[key] = await p.locator('.card p.en').first().innerText(); } await p.locator('.verdict').waitFor(); } await tap(p, 'Tiếp'); await p.waitForTimeout(60); } };
  // Đợt 2: ôn xong mời học tiếp, dòng “Đang học”, màn Từ đã học, tra từ chỉ đường
  const afterReview = async () => {
    for (const size of [{ width: 375, height: 667 }, { width: 1280, height: 800 }]) {
      const p = await open('calm', size), put = (cards, more = {}) => p.evaluate(x => localStorage.setItem('meo-tap-noi', JSON.stringify(x)), { path: 'sau', cards, ...more }), c = (step, due, lapses = 0) => ({ step, due, lapses }), line = p.locator('.da-hoc');
      const home = async () => { await p.goto(url + '#/ipa'); await p.goto(url + '#/'); await p.reload(); await p.locator('.moi-on').waitFor(); }, main = p.locator('.nut .main');
      await home(); assert.equal(await line.count(), 0, 'chưa học thì không có dòng này');
      const all = { 'cd-cong-viec-1': c(0, '2020-01-01', 2), 'cd-cong-viec-2': c(1, '2099-01-01'), 'cd-cong-viec-3': c(3, '2099-01-01', 3), 'bac-idea': c(4, '9999-12-31') };
      await put(all); await home(); assert.equal(await line.innerText(), 'Đang học 2 từ, nhớ lâu 1 từ'); await fits(p, 'dòng đang học'); await line.click();
      const rows = p.locator('.bank li'), pick = async (name, n) => { await tap(p, name); assert.equal(await rows.count(), n, name); assert.equal(await p.locator('.loc-tu [aria-pressed=true]').innerText(), name); };
      await rows.first().waitFor(); assert.equal(await rows.count(), 4); await fits(p, 'từ đã học'); assert.equal(await p.locator('.the .main').innerText(), 'Ôn ngay'); assert.equal(await p.locator('.main').count(), 1);
      await pick('Đang học', 2); await pick('Nhớ lâu', 1); await pick('Hay quên', 1); await p.getByRole('searchbox').fill('zzz'); await p.getByText('Không có mục nào khớp').waitFor(); await p.getByRole('searchbox').fill(''); await pick('Tất cả', 4);
      // ôn hết mà quên quá nửa: về trang chính là nút chính, học từ mới là nút phụ
      await p.goto(url + '#/5phut'); await p.locator('.answer input').waitFor(); await finishRound(p); await p.getByRole('heading', { name: 'Mai mình ôn lại nhé' }).waitFor(); assert.equal(await main.innerText(), 'Về trang chính'); for (const n of ['Học 5 từ mới', 'Ôn thêm']) assert.ok(await p.locator('.nut .text', { hasText: n }).isVisible()); await fits(p, 'ôn quên nhiều');
      // ôn hết mà nhớ: học từ mới là nút chính
      await put(all); await home();
      await p.goto(url + '#/5phut'); await p.locator('.answer input').waitFor(); await p.locator('.answer input').fill('deadline'); await tap(p, 'Kiểm tra'); await tap(p, 'Tiếp'); await p.locator('.bao-xong').waitFor(); assert.equal(await main.innerText(), 'Học 5 từ mới'); assert.equal(await p.locator('.nut .main').count(), 1); for (const n of ['Về trang chính', 'Ôn thêm']) assert.ok(await p.locator('.nut .text', { hasText: n }).isVisible()); await fits(p, 'ôn xong'); await main.click(); await p.locator('.card .tu').waitFor(); assert.match(p.url(), /tuvung\/cong-viec\/hoc/);
      // còn mục đến hạn: giữ Ôn tiếp
      await put(Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [`cd-cong-viec-${n}`, c(0, '2020-01-01')]))); await home(); await p.goto(url + '#/5phut'); await p.locator('.answer input').waitFor(); await finishRound(p); assert.equal(await main.innerText(), 'Ôn tiếp, còn 1 mục'); assert.equal(await p.locator('.nut', { hasText: 'từ mới' }).count(), 0);
      // học theo chủ đề thì chưa nói “Đã qua”, học theo bậc rồi mới nói
      await home(); assert.equal(await p.getByText(/^Đã qua/).count(), 0); await p.getByRole('link', { name: 'Xem cả 4.340 từ' }).waitFor(); await put({ 'bac-idea': c(0, '2099-01-01') }); await home(); await p.getByText('Đã qua 1/4.340 từ').waitFor();
      // tra từ
      const find = async q => { await p.getByRole('searchbox').fill(q); }; await p.goto(url + '#/tra');
      await find('recieve'); await p.getByText('Có phải bạn muốn tìm').waitFor(); assert.ok(await p.locator('.viet li').count() <= 3); assert.equal(await p.locator('.viet b').first().innerText(), 'receive'); await fits(p, 'gợi ý chính tả'); await p.locator('.viet button', { hasText: 'receive' }).click(); await p.locator('.entry .en', { hasText: 'receive' }).waitFor();
      await find(' order! '); await p.locator('.entry .en', { hasText: /^order$/ }).waitFor(); await find('bus stop'); await p.getByText('Xem từng từ').waitFor(); assert.deepEqual(await p.locator('.viet b').allInnerTexts(), ['bus', 'stop']); await p.locator('.viet button').first().click(); await p.locator('.entry .en', { hasText: /^bus$/ }).waitFor();
      await find('con mèo'); await p.locator('.viet b').first().waitFor(); const cats = await p.locator('.viet b').allInnerTexts(); assert.equal(cats[0], 'cat'); assert.ok(!cats.includes('mistress')); await find('!!!'); await p.waitForFunction(() => !document.querySelector('.tra .viet')); await find('xqzwv'); await p.getByText('Không tìm thấy').waitFor(); await p.context().close();
    }
  };
  const parts = { course, story, tune, along, pictures, cardPictures, full, vocab, levels, grammar, reader, writer, safety, noMic, trouble, narrow, crew, sounds, noteAfter, inside, village, twins, reactions, basics, reviewMore, dueCount, undoSift, keepSift, askAgain, sentences, overnight, readings, reference, noNull, nearMiss, kinds, askPath, knowWord, afterReview, offlinePick, earlyPick, cardFirst, hints };
  if (process.env.ONLY) { for (const k of process.env.ONLY.split(',')) await parts[k]().then(() => console.log('đạt', k), e => { console.log('TRƯỢT', k, '-', e.message.split('\n').slice(0, 4).join(' '), /e2e.cjs:\d+:\d+/.exec(e.stack)?.[0]); process.exitCode = 1; }); if (errors.length) { console.log('LỖI TRANG', errors); process.exitCode = 1; } await b.close(); return server.close(); }
  // Mỗi lúc chỉ chạy vài phần, chạy hết cùng lúc thì trình duyệt tải trang quá chậm và báo hỏng oan
  const queue = [course, along, kinds, nearMiss, askPath, offlinePick, earlyPick, cardFirst, hints, knowWord, afterReview, cardPictures, story, crew, tune, sounds, full, vocab, levels, grammar, reader, noteAfter, inside, village, twins, reactions, basics, noNull, reviewMore, dueCount, undoSift, readings, reference, writer, safety, noMic, trouble, narrow];
  await pictures(); // đếm hình đã xin máy chủ nên phải chạy một mình
  await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await queue.shift()(); }));
  // 7. Có bản mới: đang học thì không bị cắt ngang, về trang chính thì tự tải lại
  const p = await open('ok', phone); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.reload();
  await p.goto(url + '#/hoc/mot-ngay/viet'); await p.locator('textarea').fill('Draft'); release = 1;
  await p.evaluate(async () => { const c = new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r)); await (await navigator.serviceWorker.ready).update(); await c; });
  await p.waitForTimeout(300); assert.equal(await p.locator('textarea').inputValue(), 'Draft'); assert.equal(await p.evaluate(() => window.__release), undefined);
  await p.goto(url + '#/'); await p.waitForFunction(() => window.__release === 1); await p.getByRole('link', { name: 'Xem cả 20 chủ đề' }).waitFor();
  assert.deepEqual(errors, []); console.log('E2E đạt'); await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });

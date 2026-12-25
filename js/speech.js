// Bọc Web Speech API. Mọi thao tác đều dừng được bằng stopAll().
const synth = globalThis.speechSynthesis;
const Rec = () => globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
export const canListen = () => Boolean(Rec());
let current = null, playing = 0, talking = false;
const waiting = [], warn = () => waiting.forEach(fn => fn());
/** Đang đọc hoặc đang nghe micro. */
export const busy = () => talking || Boolean(current);
/** Gọi fn ngay trước khi đọc hoặc nghe micro. */
export const beforeTalk = fn => { waiting.push(fn); };

export const voices = () => (synth?.getVoices() ?? []).filter(v => /^en\b/i.test(v.lang.replace('_', '-')));
export const onVoices = fn => synth?.addEventListener?.('voiceschanged', fn);
// Android có lúc trả danh sách rỗng dù vẫn đọc được, nên chỉ báo thiếu khi chắc chắn.
export const noEnglishVoice = () => !synth || (synth.getVoices().length > 0 && voices().length === 0);

/** onStart: giọng bắt đầu. onWord(vị trí ký tự): giọng báo tới từ nào, có máy không báo. */
export function speak(text, { rate = 1, voice = '', onStart, onWord } = {}) {
  stopAll();
  if (noEnglishVoice()) return Promise.resolve(false);
  const id = ++playing; talking = true; warn();
  return new Promise(resolve => {
    const u = new SpeechSynthesisUtterance(text), list = voices();
    // Ưu tiên giọng cài trong máy: giọng trực tuyến gửi chữ cần đọc lên máy chủ.
    const local = list.filter(x => x.localService), pool = local.length ? local : list;
    const v = list.find(x => x.voiceURI === voice) || pool.find(x => /en[-_]US/i.test(x.lang)) || pool[0];
    if (v) u.voice = v;
    u.lang = v?.lang.replace('_', '-') || 'en-US';
    u.rate = rate;
    // Có trình duyệt không báo khi đọc xong: tự kết thúc sau thời gian ước lượng.
    const timer = setTimeout(() => done(false), 4000 + text.length * 150 / rate);
    const done = ok => { clearTimeout(timer); if (id === playing) talking = false; resolve(ok && id === playing); };
    if (onStart) u.onstart = onStart;
    if (onWord) u.onboundary = e => { if (e.name !== 'sentence') onWord(e.charIndex); };
    u.onend = () => done(true);
    u.onerror = () => done(false);
    synth.speak(u);
  });
}

/** Nghe một lượt. Trả { texts } gồm các cách máy nghe được, hoặc { error }. */
export function listen({ long = false, onText = () => {} } = {}) {
  stopAll();
  const R = Rec();
  if (!R) return Promise.resolve({ error: 'unsupported' });
  return new Promise(resolve => {
    const rec = new R(), android = /Android/i.test(navigator.userAgent);
    let finals = [], alternatives = [], interim = '', error = '', settled = false;
    rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 5;
    rec.continuous = long && !android; // Android lặp chữ khi nghe liên tục
    const finish = () => {
      if (settled) return;
      settled = true;
      if (current?.rec === rec) current = null;
      const main = finals.join(' ').trim() || interim.trim();
      if (main) resolve({ texts: finals.length === 1 ? alternatives : [main] });
      else resolve({ error: error || 'no-speech' });
    };
    rec.onresult = e => {
      const results = [...e.results], done = results.filter(r => r.isFinal);
      finals = done.map(r => r[0].transcript);
      alternatives = done.length ? [...done[0]].map(a => a.transcript) : [];
      interim = results.map(r => r[0].transcript).join(' ');
      onText(interim);
    };
    rec.onerror = e => { error = e.error; };
    rec.onend = finish;
    warn(); current = { rec, cancel() { settled = true; resolve({ error: 'cancelled' }); try { rec.abort(); } catch { /* đã dừng */ } } };
    try { rec.start(); } catch { error = 'audio-capture'; finish(); }
  });
}
export const stopListening = () => { try { current?.rec.stop(); } catch { /* đã dừng */ } };
export function stopAll() {
  playing++; talking = false;
  synth?.cancel();
  const c = current; current = null; c?.cancel();
}

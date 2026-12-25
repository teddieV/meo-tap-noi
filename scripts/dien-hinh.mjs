// Tự điền DRAWN và SHARED trong js/hinh-tu.js. Chạy sau khi thêm, bớt hay duyệt hình: npm run hinh
// DRAWN: mọi file trong hinh/tu/, trừ hình ghi ở scripts/hinh-cho-sua.txt.
// SHARED: từ dùng chung hình với từ khác, theo thiet-ke/hinh-tu-bac/tu-file.tsv, chỉ lấy khi hình đã dùng được.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
export const TARGET = 'js/hinh-tu.js', START = '/* máy điền: npm run hinh */\n', END = '/* hết phần máy điền */\n';
const lines = f => read(f).split('\n').filter(l => l && !l.startsWith('#'));
export const slug = word => word.toLowerCase().replace(/['’]/g, '').replace(/[^a-z]+/g, '-');
export const waiting = () => lines('scripts/hinh-cho-sua.txt').map(l => l.trim());

export function build() {
  const skip = new Set(waiting()), drawn = {}, shared = {};
  for (const x of skip) if (!existsSync(new URL(`hinh/tu/${x}.webp`, root))) throw new Error(`hinh-cho-sua.txt ghi ${x} nhưng không có file`);
  for (const dir of readdirSync(new URL('hinh/tu/', root)).sort()) {
    const names = readdirSync(new URL(`hinh/tu/${dir}/`, root)).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)).filter(n => !skip.has(`${dir}/${n}`)).sort();
    if (names.length) drawn[dir] = names.join(' ');
  }
  const level = new Map(lines('data/tu-theo-bac.txt').map(l => l.split('\t')).map(r => [r[1].toLowerCase(), r[0].toLowerCase()]));
  for (const [word, file] of lines('thiet-ke/hinh-tu-bac/tu-file.tsv').map(l => l.split('\t'))) {
    const key = /^hinh\/tu\/([^/]+\/[^/]+)\.webp$/.exec(file)?.[1], [dir, name] = key?.split('/') ?? [], from = level.get(word.toLowerCase());
    if (!from || !drawn[dir]?.split(' ').includes(name) || key === `${from}/${slug(word)}`) continue;
    (shared[key] ??= []).push(word.toLowerCase());
  }
  const table = (name, data, sep) => `export const ${name} = {\n${Object.entries(data).sort(([a], [b]) => a < b ? -1 : 1).map(([k, v]) => `  '${k}': ${JSON.stringify(Array.isArray(v) ? v.sort().join(sep) : v)},`).join('\n')}\n};\n`;
  return `${START}/** Những từ đã có hình trong từng chủ đề và từng bậc. */\n${table('DRAWN', drawn)}/** Hình dùng chung: file → các từ theo bậc khác cũng dùng hình đó. */\n${table('SHARED', shared, ',')}${END}`;
}
export function filled(text = read(TARGET)) {
  const a = text.indexOf(START), b = text.indexOf(END);
  if (a < 0 || b < 0) throw new Error(`${TARGET} thiếu dấu đầu hoặc cuối phần máy điền`);
  return text.slice(0, a) + build() + text.slice(b + END.length);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL(TARGET, root), filled());
  const { DRAWN, SHARED } = await import(new URL(TARGET, root));
  for (const [k, v] of Object.entries(DRAWN)) console.log(k, v.split(' ').length, 'hình');
  console.log('từ dùng chung hình:', Object.values(SHARED).join(',').split(',').length, '| chờ sửa:', waiting().join(', ') || 'không');
}

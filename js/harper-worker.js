// Chạy Harper (Apache-2.0, github.com/automattic/harper) ngoài luồng chính để app không bị đứng.
import { LocalLinter, Dialect, SuggestionKind } from '../lib/harper/index.js';
import { BinaryModuleImpl } from '../lib/harper/BinaryModule-DMhzYB6c.js';
let ready = null;
async function start() {
  const r = await fetch(new URL('../lib/harper/harper.bin', import.meta.url));
  if (!r.ok) throw new Error(r.status);
  const wasm = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const url = URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' }));
  const linter = new LocalLinter({ binary: BinaryModuleImpl.create(url, 'slim'), dialect: Dialect.American });
  await linter.setup();
  return linter;
}
onmessage = async ({ data: { id, text } }) => {
  try {
    const linter = await (ready ??= start());
    const lints = (await linter.lint(text, { language: 'plaintext' })).map(l => { const s = l.span(), a = l.suggestions()[0], problem = l.get_problem_text(); return { start: s.start, end: s.end, text: problem, kind: l.lint_kind(), fix: !a || a.kind() === SuggestionKind.Remove ? '' : a.kind() === SuggestionKind.InsertAfter ? problem + a.get_replacement_text() : a.get_replacement_text() }; });
    postMessage({ id, lints });
  } catch (e) { ready = null; postMessage({ id, error: String(e) }); }
};

/* Compares pictures with the descriptions in sight.json, away from the page so that it stays responsive. */
import * as ort from './sight.mjs';
ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href; ort.env.wasm.numThreads = 1;
const MEAN = [.48145466, .4578275, .40821073], STD = [.26862954, .26130258, .27577711], N = 224 * 224;
const get = async f => { const r = await fetch(new URL(f, import.meta.url)); if (!r.ok) throw Error(f); return r; };
let ready;
const load = () => ready ||= (async () => {
  const [words, model] = await Promise.all([get('sight.json').then(r => r.json()), get('sight.onnx').then(r => r.arrayBuffer())]);
  const v = Int8Array.from(atob(words.vectors), c => c.charCodeAt(0)), d = words.size;
  const rows = words.labels.map((_, i) => { const r = Float32Array.from(v.subarray(i * d, i * d + d)), n = Math.hypot(...r); return r.map(x => x / n); });
  return { labels: words.labels, rows, session: await ort.InferenceSession.create(new Uint8Array(model)) };
})().catch(e => { ready = null; throw e; });
onmessage = async ({ data: { id, pixels } }) => {
  try {
    const { labels, rows, session } = await load(), x = new Float32Array(3 * N);
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) x[c * N + i] = (pixels[i * 4 + c] / 255 - MEAN[c]) / STD[c];
    const e = (await session.run({ pixel_values: new ort.Tensor('float32', x, [1, 3, 224, 224]) })).image_embeds.data, n = Math.hypot(...e);
    const s = rows.map(r => { let t = 0; for (let i = 0; i < r.length; i++) t += r[i] * e[i]; return 100 * t / n; }), top = Math.max(...s), sum = s.reduce((a, b) => a + Math.exp(b - top), 0), i = s.indexOf(top);
    postMessage({ id, part: labels[i][0], name: labels[i][1], sure: 1 / sum });
  } catch (e) { postMessage({ id, error: String(e) }); }
};

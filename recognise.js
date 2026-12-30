/* Looks for clues about what a file or link contains. Everything runs in the browser and nothing is sent or stored.
   Each clue is [part to suggest or null, what to tell the student]. The word lists are in rules.js. */
const Recognise = (() => {
  const base = new URL('recognise/', document.baseURI).href, vow = w => /^[aeiou]/i.test(w) ? 'an' : 'a';
  const loaded = {}, once = (k, f) => loaded[k] ||= f().catch(e => { delete loaded[k]; throw e; });
  const files = n => ({ wasmLoaderPath: base + n + '_wasm_internal.js', wasmBinaryPath: base + n + '_wasm_internal.wasm' });
  const faces = () => once('face', async () => (await import(base + 'vision.mjs')).FaceDetector.createFromOptions(files('vision'), { baseOptions: { modelAssetPath: base + 'face.tflite', delegate: 'CPU' }, runningMode: 'IMAGE', minDetectionConfidence: .6 }));
  const sounds = () => once('sound', async () => (await import(base + 'audio.mjs')).AudioClassifier.createFromOptions(files('audio'), { baseOptions: { modelAssetPath: base + 'yamnet.tflite' }, maxResults: 12, scoreThreshold: .2 }));
  const reader = () => once('text', async () => (await import(base + 'text.mjs')).default.createWorker('eng', 1, { workerPath: base + 'text-worker.js', workerBlobURL: false, corePath: base + 'text-core.js', langPath: base, cacheMethod: 'none' }));

  /* Words from a title, file name, label or picture, compared with the lists in rules.js. */
  function words(text, where) {
    const clues = [];
    for (const [part, name, list] of CLUE_WORDS) {
      const hit = text.match(new RegExp('(?<![\\p{L}\\p{N}])(?:' + list + ')(?![\\p{L}\\p{N}])', 'iu'));
      if (hit) clues.push([part, `${name} (“${hit[0]}” in the ${where})`]);
    }
    return clues;
  }

  const canvas = (src, w, h, max) => { const k = Math.min(max / Math.max(w, h), 3), c = document.createElement('canvas'); c.width = Math.max(1, w * k); c.height = Math.max(1, h * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height); return c; };
  const hasFace = async (src, w, h) => (await faces()).detect(canvas(src, w, h, 800)).detections.length;
  async function read(src, w, h) {
    const { data } = await (await reader()).recognize(canvas(src, w, h, 1600), {}, { blocks: true });
    const all = (data.blocks || []).flatMap(b => b.paragraphs).flatMap(p => p.lines).flatMap(l => l.words);
    return all.filter(w => w.confidence > 75 && /[\p{L}\p{N}]{3}/u.test(w.text)).map(w => w.text).join(' ');
  }
  const faceClue = n => ['person', n > 1 ? 'faces' : 'a face'];
  const textClues = t => t ? [[null, `the words “${t.length > 60 ? t.slice(0, 60).trim() + '…' : t}”`], ...words(t, 'picture')] : [];

  /* Looks for known characters, logos and art styles by sight. A view is a small copy of the whole picture or part of it. */
  function views(src, w, h, parts = true) {
    const s = Math.min(w, h) * .62, cut = parts ? [[0, 0], [w - s, 0], [0, h - s], [w - s, h - s], [(w - s) / 2, (h - s) / 2]] : [];
    return [[0, 0, w, h], ...cut.map(([x, y]) => [x, y, s, s])].map(([x, y, a, b], i) => {
      let c = document.createElement('canvas'), k = c.getContext('2d'), m = Math.min(1, 896 / Math.max(a, b)); c.width = Math.max(224, a * m); c.height = Math.max(224, b * m);
      k.fillStyle = '#fff'; k.fillRect(0, 0, c.width, c.height); k.imageSmoothingQuality = 'high'; k.drawImage(src, x, y, a, b, 0, 0, c.width, c.height);
      const o = document.createElement('canvas'); o.width = o.height = 224; const q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, 224, 224);
      return { whole: !i, pixels: q.getImageData(0, 0, 224, 224).data };
    });
  }
  let worker, count = 0;
  const see = pixels => new Promise((ok, no) => {
    worker ||= new Worker(base + 'sight-worker.js', { type: 'module' }); const id = ++count, w = worker;
    const off = () => { w.removeEventListener('message', hear); w.removeEventListener('error', bad); };
    const hear = ({ data }) => { if (data.id === id) { off(); data.error ? no(data.error) : ok(data); } }, bad = e => { off(); worker = null; no(e); };
    w.addEventListener('message', hear); w.addEventListener('error', bad); w.postMessage({ id, pixels });
  });
  async function sight(list) {
    const clues = [], say = { character: n => 'what looks like ' + n, logo: n => `what looks like the ${n} logo`, style: n => `a look similar to the work of ${n}` };
    for (const { whole, pixels } of list) {
      const { part, name, sure } = await see(pixels); if (sure < (whole ? .5 : .6)) continue;
      const clue = say[part] && (whole || part !== 'style') ? [part, say[part](name)] : whole && part === 'logo?' ? ['logo', 'what looks like a logo'] : whole && part === 'cartoon?' ? [null, 'what looks like a cartoon or comic'] : null;
      if (clue && !clues.some(c => c[1] === clue[1])) clues.push(clue);
    }
    return clues.some(c => c[0] === 'character') ? clues.filter(c => c[0]) : clues;
  }

  async function image(el) {
    await el.decode().catch(() => {}); const w = el.naturalWidth || 900, h = el.naturalHeight || 600, n = await hasFace(el, w, h);
    return [...(n ? [faceClue(n)] : []), ...textClues(await read(el, w, h))];
  }
  /* Samples a handful of moments, on a separate copy so that the student's player is left alone. */
  async function video(url, keep) {
    const v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.src = url;
    const wait = (n, ms = 8000) => new Promise((ok, no) => { v.addEventListener(n, ok, { once: true }); v.addEventListener('error', no, { once: true }); setTimeout(no, ms); });
    await wait('loadeddata'); if (!isFinite(v.duration)) { const w = wait('durationchange'); v.currentTime = 1e7; await w.catch(() => {}); }
    const len = isFinite(v.duration) ? v.duration : 1; let most = 0, text = '';
    for (const p of [.08, .25, .42, .6, .77, .92]) {
      const s = wait('seeked'); v.currentTime = len * p; await s; most = Math.max(most, await hasFace(v, v.videoWidth, v.videoHeight));
      keep.push(...views(v, v.videoWidth, v.videoHeight, p === .42));
      if (p === .08 || p === .42 || p === .77) { const t = await read(v, v.videoWidth, v.videoHeight); if (t && !text.includes(t)) text += (text && ' ') + t; }
    }
    v.removeAttribute('src'); v.load(); return [...(most ? [faceClue(most)] : []), ...textClues(text)];
  }
  /* Listens to up to a minute, taken from the start and the middle. */
  async function sound(file) {
    if (file.size > 200e6) return [];
    let buf; try { buf = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await file.arrayBuffer()); } catch { return []; }
    const all = buf.getChannelData(0), half = 30 * 16000, mid = Math.max(half, all.length >> 1), ai = await sounds(), top = {}; let n = 0;
    for (const bit of all.length > 2 * half ? [all.slice(0, half), all.slice(mid, mid + half)] : [all]) for (const r of ai.classify(bit, 16000)) { n++; for (const c of r.classifications[0].categories) if (/^(Music|Speech|Singing)$/.test(c.categoryName)) top[c.categoryName] = (top[c.categoryName] || 0) + 1; }
    const often = k => (top[k] || 0) >= Math.max(1, n * .15);
    return [...(often('Music') ? [['music', 'music']] : []), ...(often('Singing') ? [['person', 'singing']] : often('Speech') ? [['person', 'a voice speaking']] : [])];
  }

  /* Labels saved inside the file: AI marks, credits, song titles. */
  async function labels(file) {
    let s = ''; for (const p of file.size > 16e6 ? [file.slice(0, 8e6), file.slice(-8e6)] : [file]) s += new TextDecoder('latin1').decode(await p.arrayBuffer());
    const clues = [], tidy = t => { try { t = decodeURIComponent(escape(t)); } catch {} return t.replace(/[\0-\x1f\x7f-\x9f]+/g, ' ').trim().slice(0, 80); };
    if (/trainedAlgorithmicMedia/i.test(s)) clues.push(['ai', 'a hidden label saying it was made with AI']);
    const credit = (s.match(/<(?:dc:creator|dc:rights|photoshop:Credit)>(?:\s*<rdf:\w+[^>]*>)*([^<]{2,120})/) || [])[1] || exif(s), song = ['TIT2', 'TPE1'].map(k => { const i = s.slice(0, 3) === 'ID3' ? s.slice(0, 1e6).indexOf(k) : -1; if (i < 0) return ''; const n = [...s.slice(i + 4, i + 8)].reduce((a, c) => a * 256 + c.charCodeAt(0), 0); return tidy(s.slice(i + 11, i + 10 + Math.min(n, 200)).replace(/\0|ÿþ|þÿ/g, '')); }).filter(Boolean);
    if (tidy(credit || '').length > 1) clues.push([null, `a credit inside the file, “${tidy(credit)}”`]);
    if (song.length) clues.push(['music', `a song label, “${song.join(' by ')}”`]);
    return clues;
  }
  function exif(s) {
    const o = s.indexOf('Exif\0\0') + 6; if (o < 6) return ''; const le = s[o] === 'I', u = (p, n) => { let v = 0; for (let i = 0; i < n; i++) v += s.charCodeAt(o + p + (le ? i : n - 1 - i)) * 2 ** (8 * i); return v; };
    const d = u(4, 4); for (let i = 0, n = Math.min(u(d, 2), 200); i < n; i++) { const e = d + 2 + i * 12, t = u(e, 2), l = Math.min(u(e + 4, 4), 120); if ((t === 0x8298 || t === 0x013b) && l > 4) return s.substr(o + u(e + 8, 4), l); } return '';
  }

  /* Asks the YouTube or Vimeo player for the title. The page is not allowed to see the video itself. */
  function title(frame) {
    return new Promise(done => {
      const end = t => { clearInterval(tick); clearTimeout(stop); removeEventListener('message', hear); done(t); };
      const ask = () => frame.contentWindow?.postMessage(JSON.stringify(/vimeo/.test(frame.src) ? { method: 'getVideoTitle' } : { event: 'listening', id: 1, channel: 'widget' }), new URL(frame.src).origin);
      const hear = e => { if (e.source !== frame.contentWindow) return; let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; } const v = d?.info?.videoData, t = v ? [v.title, v.author].filter(Boolean).join(', ') : d?.method === 'getVideoTitle' ? d.value : ''; if (t && typeof t === 'string') end(t.slice(0, 200)); };
      const tick = setInterval(ask, 600), stop = setTimeout(() => end(''), 12000); addEventListener('message', hear);
    });
  }
  const look = async el => { await el.decode().catch(() => {}); return sight(views(el, el.naturalWidth || 900, el.naturalHeight || 600)); };
  return { words, image, look, video, sight, sound, labels, title };
})();

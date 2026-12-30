/* Keeps a copy of the tool so that it opens offline. It only ever stores the tool's own files.
   Pages come from the network when there is one. The large files in recognise/ are kept after first use: change MODELS when they change. */
const PAGES = 'pages-1', MODELS = 'models-1';
const SHELL = ['./', 'index.html', 'check.html', 'law.html', 'scholarship.html', 'style.css', 'font.woff2', 'rules.js', 'check.js', 'recognise.js', 'lists.js', 'app.js', 'manifest.webmanifest', 'icon-192.png'];
addEventListener('install', e => e.waitUntil(caches.open(PAGES).then(c => c.addAll(SHELL)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => ![PAGES, MODELS].includes(n) && /^(pages|models)-/.test(n)).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  const model = u.href.startsWith(registration.scope + 'recognise/');
  e.respondWith((async () => {
    const box = await caches.open(model ? MODELS : PAGES), old = () => box.match(e.request, { ignoreSearch: true });
    if (model) { const hit = await old(); if (hit) return hit; }
    try { const r = await fetch(e.request, model ? {} : { cache: 'no-cache' }); if (r.ok) e.waitUntil(box.put(u.origin + u.pathname, r.clone()).catch(() => {})); return r; }
    catch (x) { const hit = await old(); if (hit) return hit; throw x; }
  })());
});

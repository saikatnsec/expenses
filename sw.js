// Raise the version with every new copy of the app.
const CACHE = 'expenses-v1.4';
const OK = [location.origin, 'https://cdn.sheetjs.com', 'https://cdn.jsdelivr.net', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
const FILES = ['./', 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js', 'https://cdn.jsdelivr.net/npm/@azure/msal-browser@3.28.1/lib/msal-browser.min.js'];
const EXTRAS = ['manifest.json', 'icon.png'];
const save = async u => {
  const local = !u.startsWith('https:');
  const r = await fetch(u, local ? {cache: 'reload'} : {mode: 'no-cors'});
  if (!r.ok && r.type !== 'opaque') throw Error('Could not save ' + u);
  await (await caches.open(CACHE)).put(u, r);
};
self.addEventListener('install', e => e.waitUntil(Promise.all(FILES.map(save))
  .then(() => Promise.allSettled(EXTRAS.map(save))).then(() => self.skipWaiting())));
// Remove only this app's old caches.
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k !== CACHE && (k === 'app' || k.startsWith('expenses-'))).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !OK.includes(new URL(r.url).origin)) return;
  // Ask the server for a fresh copy of this app's own files.
  const own = new URL(r.url).origin === location.origin;
  e.respondWith(fetch(own ? r.url : r, own ? {cache: 'no-cache'} : undefined).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(r, {ignoreSearch: true}))));
});

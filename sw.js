const OK = [location.origin, 'https://cdnjs.cloudflare.com', 'https://cdn.jsdelivr.net', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
const FILES = ['./', 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', 'https://cdn.jsdelivr.net/npm/@azure/msal-browser@3.28.1/lib/msal-browser.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open('app').then(c => Promise.all(FILES.map(u => fetch(u, {mode: u === './' ? 'same-origin' : 'no-cors'}).then(r => c.put(u, r)))))));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !OK.includes(new URL(r.url).origin)) return;
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open('app').then(c => c.put(r, copy)); return res; }).catch(() => caches.match(r, {ignoreSearch: true})));
});

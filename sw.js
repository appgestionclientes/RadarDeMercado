/* Radar de Mercado · service worker
 * - La app (index.html, iconos, librería de gráficas) se guarda para abrir al instante y sin conexión.
 * - Los datos de mercado (Binance, Twelve Data, Finnhub) van SIEMPRE en directo: no se guardan aquí.
 */
const VERSION = 'radar-v4';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png',
  'icon-512-maskable.png', 'logo-splash.png', 'compartir.png',
  'https://cdn.jsdelivr.net/npm/lightweight-charts@4.2.0/dist/lightweight-charts.standalone.production.js'];
const LIVE = ['binance.com', 'twelvedata.com', 'finnhub.io'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (LIVE.some((h) => url.hostname.includes(h))) return;                 // datos de mercado: siempre en directo
  if (e.request.mode === 'navigate' || url.pathname.endsWith('index.html')) {
    // la página: primero la red (para coger siempre la última versión), si no hay red, la copia guardada
    e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(VERSION).then((ca) => ca.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok && (url.origin === location.origin || url.hostname.includes('jsdelivr') || url.hostname.includes('gstatic') || url.hostname.includes('googleapis'))) {
      const c = r.clone(); caches.open(VERSION).then((ca) => ca.put(e.request, c));
    }
    return r;
  })));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = e.notification.data?.url || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if ('focus' in c) { c.navigate(target); return c.focus(); }
    return self.clients.openWindow(target);
  }));
});

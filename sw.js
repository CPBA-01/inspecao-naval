/* Guarda a página no aparelho para que ela abra mesmo sem sinal.
   Sempre tenta a versão mais nova pela internet; sem sinal, usa a guardada.
   O envio das fichas continua exigindo conexão (nada é enviado por aqui). */
const CACHE = 'inspecao-naval-v1';   // 2.9.0
const ARQUIVOS = ['./', './index.html', './config.js', './manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;                       // envios ao motor nunca passam pelo cache
  const url = new URL(r.url);
  const mesmaOrigem = url.origin === self.location.origin;
  const fonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mesmaOrigem && !fonte) return;
  if (url.searchParams.has('_')) return;                // 2.9.0: verificação de página nova (Atualizar): sempre pela internet, sem guardar
  e.respondWith(
    fetch(r).then(resp => {
      if (resp && (resp.ok || resp.type === 'opaque')) { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return resp;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html')))
  );
});

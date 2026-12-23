/* beepboop Music — Service Worker (v1.0.0) */
const CACHE_NAME = 'beepboop-shell-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './Favicon.svg',
  './favicon-32.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './og-preview.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isAudioOrApiRequest(url) {
  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();
  return (
    path.endsWith('.mp3') ||
    path.endsWith('.mp4') ||
    path.endsWith('.m4a') ||
    path.endsWith('.aac') ||
    path.endsWith('.ogg') ||
    path.endsWith('.flac') ||
    path.endsWith('.wav') ||
    host.includes('saavn') ||
    host.includes('audius') ||
    host.includes('archive.org') ||
    host.includes('lrclib.net') ||
    host.includes('lyrics.ovh') ||
    host.includes('peerjs')
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Always bypass live audio streams, music search APIs, lyrics & PeerJS
  if (req.headers.get('range') || isAudioOrApiRequest(url)) {
    return;
  }

  // Only cache same-origin app shell assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached || caches.match('./index.html'));
        return cached || networkFetch;
      })
    );
  }
});

// 서비스 워커 (scripts/build.mjs가 만듦): 앱 화면(셸) 캐시 우선
const CACHE = "pga-shell-0.20.5-de4ccfa1b2";
const SHELL = ["./","index.html","app.js?v=de4ccfa1b2","app.css?v=de4ccfa1b2","manifest.webmanifest","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pga-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 지도 타일·카카오 등 외부 요청은 건드리지 않음
  if (req.mode === 'navigate') {
    // 화면 이동(QR 링크 포함)은 캐시된 index.html로 바로 엽니다.
    // 이 앱의 주소(폴더 자체·index.html)만 맡습니다. 아래 폴더에 다른 앱(예: /login/ 로그인 판)이 있어도 가로채지 않게.
    const scopePath = new URL(self.registration.scope).pathname;
    if (url.pathname !== scopePath && url.pathname !== scopePath + 'index.html') return;
    event.respondWith(
      caches.match('index.html').then((hit) => hit || fetch(req)).catch(() => caches.match('./')),
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })),
  );
});

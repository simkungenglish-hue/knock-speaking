// 낙낙회화 앱 설치용. 화면 파일만 기기에 두고(인터넷이 느려도 빨리 열리게), 문장·음원·녹음은 저장하지 않는다.
const CACHE = "nk-shell-v21";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./pics.js", "./learn.js", "./learn.css", "./talk-bank.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // 서버(문장·음원)는 늘 인터넷에서
  // 화면은 새 버전을 먼저 받고, 인터넷이 안 되면 저장해 둔 것으로 연다.
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html"))));
});

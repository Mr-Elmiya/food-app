const CACHE_NAME = "food-app-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js"
];

/*// インストール時（最初に実行）
self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(urlsToCache);
    })
  );
});

// 通信時（ページ読み込み時）
self.addEventListener("fetch", function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});

/*self.addEventListener("install", function(e) {
  console.log("Service Worker installed");
});

self.addEventListener("fetch", function(e) {
  // そのまま通信（簡易版）
});*/

// インストール
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// フェッチ（超シンプル）
self.addEventListener("fetch", event => {
if (event.request.method !== "Get")return;

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
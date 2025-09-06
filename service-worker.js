self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("wd-location").then((cache) => {
      return cache.addAll(["./", "./index.html", "./WDLOCATION.png", "./app.js"]);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});

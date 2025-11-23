const CACHE_NAME = "recipe-cache-v1";

const ASSETS = [
  "index.html",
  "login.html",
  "signup.html",
  "styles.css",
  "app.js",
  "manifest.json",

  // MAIN IMAGES
  "bhindi.jpg",
  "biriyani.jpg",
  "butterchicken.jpg",
  "gobi.jpg",
  "noodles.jpg",
  "vada.jpg",
  "sweet.jpg",

  // folder icons
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
self.addEventListener("install", (e) => {
    console.log("App instalada");
});

self.addEventListener("fetch", (e) => {
    e.respondWith(fetch(e.request));
});
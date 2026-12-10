// เก็บหน้าโปรแกรมไว้เปิดตอนออฟไลน์: มีเน็ตใช้ของใหม่จากเว็บ ไม่มีเน็ตใช้ที่เก็บไว้
var CACHE = "datamtn-v1";

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // ไม่ยุ่งกับการซิงก์
  e.respondWith(
    fetch(req).then(function (res) {
      if (res.ok) {
        var copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(req, copy); }));
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
    })
  );
});

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.add("./"); }));
});

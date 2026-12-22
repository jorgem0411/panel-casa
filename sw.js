// Guarda el panel para que abra aunque se caiga el internet
self.addEventListener("install",function(e){e.waitUntil(caches.open("panel").then(function(c){return c.add("./")}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
 if(e.request.mode!=="navigate")return;
 e.respondWith(fetch(e.request.url,{cache:"no-store"}).then(function(r){if(r.ok){var k=r.clone();caches.open("panel").then(function(c){c.put("./",k)})}return r}).catch(function(){return caches.match("./")}));
});

var C='probe-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html']).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){e.respondWith(caches.match('./index.html').then(function(r){return r||fetch(e.request)}))}});

var C='tashyibat-v27';
var S='/tashyibat/index.html';
var F=['/tashyibat/',S,'/tashyibat/manifest.webmanifest','/tashyibat/icon-192.png','/tashyibat/icon-512.png','/tashyibat/icon-180.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}))});
self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys()
      .then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))})
      .then(function(){return self.clients.claim()})
      .then(function(){return self.clients.matchAll({type:'window'})})
      .then(function(cs){
        cs.forEach(function(c){
          try{var pr=c.navigate(c.url);if(pr&&pr.catch)pr.catch(function(){})}catch(err){}
        });
      })
  );
});
function nav(r){
  return caches.open(C).then(function(c){
    function cached(){
      return c.match(S).then(function(h){
        return h||new Response('<!doctype html><meta charset="utf-8"><h2>No connection</h2>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
      });
    }
    var net=fetch(r,{cache:'no-store'}).then(function(x){
      if(x&&x.ok){try{c.put(S,x.clone())}catch(e){}}
      return x;
    });
    var timer=new Promise(function(res){setTimeout(function(){res(null)},2500)});
    return Promise.race([net.catch(function(){return false}),timer]).then(function(v){
      if(v===null)return cached();
      if(v===false)return cached();
      return v;
    });
  });
}
self.addEventListener('fetch',function(e){var r=e.request;try{if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;if(r.mode==='navigate'){e.respondWith(nav(r).catch(function(){return fetch(r)}));return}e.respondWith(caches.match(r).then(function(h){if(h)return h;return fetch(r).then(function(x){if(x&&x.status===200&&x.type==='basic'){var k=x.clone();caches.open(C).then(function(c){c.put(r,k)}).catch(function(){})}return x}).catch(function(){return caches.match(S).then(function(h2){return h2||new Response('',{status:504})})})}))}catch(err){}});

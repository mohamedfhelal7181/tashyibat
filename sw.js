/* kill switch: removes this app's old service worker from the origin and moves the tab to the new app */
var NEW='https://mohamedfhelal7181.github.io/tashyibat2/';
function wipe(){
  return caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){return caches.delete(k).catch(function(){})}));
  }).catch(function(){});
}
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(wipe());
});
self.addEventListener('activate',function(e){
  e.waitUntil(wipe().then(function(){
    return self.clients.matchAll({type:'window',includeUncontrolled:true}).catch(function(){return []});
  }).then(function(cs){
    var nav=Promise.all(cs.map(function(c){
      try{return c.navigate(NEW).catch(function(){})}catch(err){return null}
    }));
    return self.registration.unregister().catch(function(){}).then(function(){return nav});
  }).catch(function(){}));
});

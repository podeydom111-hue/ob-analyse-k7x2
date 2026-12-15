var C="oba-v61";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","icon-192.png","icon-512.png","manifest.webmanifest"].map(function(u){return new Request(u,{cache:"reload"})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x.indexOf("oba-")===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* internet primeiro; se demorar mais de 2,5 s ou falhar, abre a copia salva e guarda a nova para a proxima vez */
self.addEventListener("fetch",function(e){
 var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==self.location.origin)return;
 var rede=fetch(q.url,{cache:"no-cache",credentials:"same-origin"}).then(function(r){if(!r.ok)return r;var k=r.clone();return caches.open(C).then(function(c){return c.put(q.url,k)}).catch(function(){}).then(function(){return r})});
 e.waitUntil(rede.catch(function(){}));
 var salvo=function(){return caches.match(q.url,{ignoreSearch:true})};
 e.respondWith(new Promise(function(ok,ruim){
  var t=setTimeout(function(){salvo().then(function(m){if(m)ok(m)})},2500);
  rede.then(function(r){clearTimeout(t);if(r.ok)ok(r);else salvo().then(function(m){ok(m||r)})},function(x){clearTimeout(t);salvo().then(function(m){m?ok(m):ruim(x)})})}))});

const CACHE='harri-fut-2.2.1';
const FILES=['./','./index.html','./css/style.css','./css/edition22.css','./config.js','./manifest.json',
  './js/game.js','./js/upgrade.js','./js/competitions.js','./js/world.js','./js/interface.js',
  './data/base.js','./data/historico.json','./modelo-elencos.json','./js/season22.js','./js/management22.js','./js/ui22.js','./js/match22.js','./vendor/phaser.min.js',
  './assets/logo.svg','./assets/stadium.svg','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('harri-fut-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async cache=>{
    if(e.request.mode==='navigate'){
      try{return await fetch(e.request);}catch{return cache.match('./index.html');}
    }
    return (await cache.match(e.request))||fetch(e.request);
  }));
});

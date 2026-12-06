const CACHE='harri-fut-3.0.0';
const FILES=['./','./index.html','./css/style.css','./css/edition22.css','./css/edition30.css','./config.js','./manifest.json',
  './js/game.js','./js/upgrade.js','./js/competitions.js','./js/world.js','./js/interface.js',
  './data/base.js','./data/historico.json','./modelo-elencos.json','./js/season22.js','./js/management22.js','./js/ui22.js','./js/match22.js','./js/life30.js','./js/live30.js','./js/phone30.js','./js/cloud30.js','./vendor/phaser.min.js',
  './assets/logo.svg','./assets/stadium.svg','./assets/icon-192.png','./assets/icon-512.png',
  ...['ar.svg', 'at.svg', 'au.svg', 'be.svg', 'bo.svg', 'br-ac.svg', 'br-al.svg', 'br-am.svg', 'br-ap.svg', 'br-ba.svg', 'br-ce.svg', 'br-df.svg', 'br-es.svg', 'br-go.svg', 'br-ma.svg', 'br-mg.svg', 'br-ms.svg', 'br-mt.svg', 'br-pa.svg', 'br-pb.svg', 'br-pe.svg', 'br-pi.svg', 'br-pr.svg', 'br-rj.svg', 'br-rn.svg', 'br-ro.svg', 'br-rr.svg', 'br-rs.svg', 'br-sc.svg', 'br-se.svg', 'br-sp.svg', 'br-to.svg', 'br.svg', 'ca.svg', 'ch.svg', 'ci.svg', 'cl.svg', 'cm.svg', 'co.svg', 'cr.svg', 'cz.svg', 'de.svg', 'dk.svg', 'dz.svg', 'ec.svg', 'eg.svg', 'es.svg', 'fj.svg', 'fr.svg', 'gb-eng.svg', 'gb.svg', 'gh.svg', 'gr.svg', 'gt.svg', 'hn.svg', 'hr.svg', 'iq.svg', 'ir.svg', 'it.svg', 'jm.svg', 'jp.svg', 'kr.svg', 'ma.svg', 'mx.svg', 'nc.svg', 'ng.svg', 'nl.svg', 'no.svg', 'nz.svg', 'pa.svg', 'pe.svg', 'pl.svg', 'pt.svg', 'py.svg', 'qa.svg', 'sa.svg', 'sb.svg', 'se.svg', 'sn.svg', 'tn.svg', 'tr.svg', 'us.svg', 'uy.svg', 'uz.svg', 've.svg', 'za.svg'].map(name=>'./assets/flags/'+name)];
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

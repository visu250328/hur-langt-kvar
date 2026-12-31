// Hur långt är det kvar – sparar appen i enheten så att den går att öppna utan uppkoppling.
// Ligger i samma mapp som hur-langt-kvar.html. Byt versionsnummer när appens filer ändras.
const SHELL = 'hlk-app-v90';
// Appen, spelvärden och alla spel, så att spelen fungerar utan nät under resan.
const GAME_FILES = ['bilbingo', 'memory', 'monster', 'pussel', 'kurragomma', 'forstabokstaven', 'slangbellan', 'ballonger',
  'helikoptern', 'klapadockan', 'rakna', 'parkera', 'godis', 'farglagg', 'prickar', 'musik', 'byggbilen', 'koppla', 'panelen',
  'masken', 'murbrytaren', 'husdjuret', 'hanoi', 'pip', 'labyrint', 'hittafelen', 'fargminnet', 'tagbanan', 'fiskdammen', 'klockan', 'papperskorgen', 'bilskroten', 'saga', 'brandkaren', 'pizzabagaren', 'dinosaurie', 'skuggspelet', 'kulbanan', 'telefonen', 'flygsim'];
const APP = ['./', './index.html', './hur-langt-kvar.html', './sw.js', './spel.html', './spel/lib/matter.min.js', './spel/lib/bil3d.js', './spel/lib/rost.js'].concat(GAME_FILES.map(n => `./spel/${n}.js`));
// Grafiken: spelbilderna, fordonen, flaggan och målbågen.
APP.push(...['spel', 'fordon', 'flagga', 'malbage', 'lykta', 'startbil', 'kartfigurer', 'moln-remsa', 'start-dag', 'start-kvall', 'start-natt', 'remsa-dag', 'remsa-kvall', 'remsa-natt', 'hf-tradgard', 'hf-strand', 'hf-rymden', 'hf-havet', 'hf-vinter', 'hf-bygget', 'hf-kalaset', 'hf-dino', 'tel-figurer1', 'tel-figurer2', 'tel-figurer3', 'tel-figurer4', 'tel-figurer5', 'tel-saker', 'tel-foton'].concat(['rodbil', 'blabil', 'racerbil', 'taxi', 'polisbil', 'ambulans', 'brandbil', 'minibuss', 'buss', 'pickup', 'lastbil', 'traktor', 'flygplan'].map(n => 'kor-' + n)).map(n => `./bilder/${n}.webp`));
APP.push('./spel/lib/framme3d.js', './spel/lib/fragor.js', './spel/lib/fragesport.js');
const LIBS = [
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL)
    .then(c => Promise.all(APP.concat(LIBS).map(u => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('hlk-app-') && k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);

  // Appen själv: hämta ny version om det går, annars den sparade. Med dålig täckning (vanligt i bilen)
  // väntar vi högst 3,5 sekunder på nätet; sedan visas den sparade och den nya hämtas klart i bakgrunden.
  if(url.origin === location.origin){
    const net = fetch(req).then(res => {
      if(res.ok){ const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      return res;
    });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => {
      if(!hit) return net;
      const late = new Promise(ok => setTimeout(() => ok(hit), 3500));
      return Promise.race([net.then(res => res.ok ? res : hit, () => hit), late]);
    }));
    return;
  }

  // Kartbiblioteket och typsnitten ändras inte: använd den sparade kopian först.
  if(url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if(res.ok || res.type === 'opaque'){ const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      return res;
    })));
  }
  // Allt annat (sökning, vägberäkning, kartdata) hanteras av appen själv.
});

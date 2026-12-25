/* Bilskroten – styr kranen med magneten, lyft rätt bilvrak till krossen och bygg en ny bil. Ritningen på väggen
   visar den nya bilen; varje del (motor, dörrar, hjul, kaross, på stor nivå även tak och lampor) behöver ett visst
   vrak, till exempel "För att bygga motorn behöver du en röd bil". Rätt vrak krossas till en kub som flyger upp
   till ritningen, och delen får vrakets färg. Fel vrak är inget misslyckande: krossen säger nej tack och vraket
   åker tillbaka i högen. När alla delar är klara tutar den nya bilen och kör iväg.
   Styrning: tryck eller dra för att köra kranen, knappen Lyft/Släpp sänker magneten och släpper. Piltangenter och
   mellanslag på dator. Liten nivå: fyra delar, en färg eller en sort per del, ett lager vrak. Stor nivå: sex delar,
   kombinationer (röd buss), två av samma, och vrak staplade på varandra. Följer spelbibliotekets gränssnitt. */
(function(){
  const CSS = `
.bs{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.bs-top{display:flex;align-items:center;gap:12px;min-height:44px;flex-wrap:wrap}
.bs-title{font-size:1.7rem;font-weight:800;line-height:1}
.bs-task{flex:1;min-width:260px;display:flex;align-items:center;gap:10px;background:#fff7d6;color:#1D2842;border-radius:16px;padding:6px 14px;box-shadow:inset 0 0 0 3px #f5c02e}
.bs-task canvas{width:72px;height:40px;flex:none}
.bs-ttext{font-weight:800;font-size:clamp(.85rem,2.2vmin,1.15rem);line-height:1.2;text-transform:uppercase;letter-spacing:.02em}
.bs-ttext b{color:#c9342a}
.bs-built{font-weight:800;font-size:1.05rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.bs-area{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);touch-action:none;background:#cfe3f2}
.bs-area canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.bs-btn{position:absolute;right:14px;bottom:12px;z-index:3;border:0;border-radius:999px;background:#f5c02e;color:#2B1E00;font:inherit;font-weight:900;font-size:1.3rem;padding:12px 22px;box-shadow:0 5px 0 #b8860b,0 8px 16px rgba(0,0,0,.25);cursor:pointer;touch-action:manipulation;min-width:150px}
.bs-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #b8860b}
.bs-btn:disabled{filter:saturate(.35) brightness(1.05)}
.bs-say{position:absolute;left:50%;top:10%;transform:translateX(-50%);background:rgba(255,255,255,.95);color:#1D2842;border-radius:16px;padding:8px 18px;font-weight:800;font-size:1.2rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:80%;text-align:center}
.bs-say.on{opacity:1}
.bs-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.70);background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);z-index:5}
.bs-end.on{display:flex}
.bs-end .bs-big{font-size:clamp(2rem,7vmin,3.2rem);font-weight:800;text-align:center;color:#1D2842}
.bs-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.bs-btn.press{background:#e2382b;color:#fff;box-shadow:0 6px 0 #8a150c,0 0 0 6px rgba(255,216,74,.55);font-size:1.5rem;padding:16px 28px;animation:bs-puls 1s ease-in-out infinite;-webkit-touch-callout:none;touch-action:none}
.bs-btn.press.hold{transform:translateY(5px);box-shadow:0 1px 0 #8a150c;animation:none;background:#b5241a}
@keyframes bs-puls{50%{box-shadow:0 6px 0 #8a150c,0 0 0 13px rgba(255,216,74,.12)}}
.bs-fish{position:absolute;left:14px;bottom:12px;z-index:3;display:none;border:0;border-radius:999px;background:#fff;color:#1D2842;font:inherit;font-weight:900;font-size:1.2rem;padding:12px 20px;box-shadow:0 5px 0 #9fb3c8,0 8px 16px rgba(0,0,0,.25);cursor:pointer}
.bs-fish.on{display:block}
button.bs-built{border:0;color:inherit;font-family:inherit;cursor:pointer;padding:8px 16px}
.bs-ov{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:18px;box-sizing:border-box;background:rgba(220,234,246,.93);z-index:6;border-radius:inherit;overflow:auto;color:#1D2842}
.bs-ov.on{display:flex}
.bs-ov h2{margin:0;font-size:clamp(1.5rem,4.4vmin,2.3rem);font-weight:800;text-align:center}
.bs-cards{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}
.bs-card{border:0;background:#2563ad;border-radius:22px;padding:14px 14px 10px;color:#fff;font:inherit;font-weight:800;font-size:1.3rem;cursor:pointer;box-shadow:0 5px 0 #143f80;width:min(320px,42vw)}
.bs-card canvas{width:100%;display:block}
.bs-album{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;width:100%;max-width:900px}
.bs-album div{background:linear-gradient(#a5d0ec 60%,#fbe6bf 82%,#c39f74 82%);border-radius:16px;padding:8px;text-align:center;font-weight:800}
.bs-album canvas{width:100%;display:block}
.bs-plain{border:0;background:#fff;color:#1D2842;font:inherit;font-weight:800;font-size:1.15rem;border-radius:18px;padding:11px 24px;cursor:pointer;box-shadow:inset 0 0 0 3px #C6D1DF}
.bs-end .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.bs-item{touch-action:none;cursor:grab;width:150px;height:150px;position:relative;z-index:2}
.bs-item.no{animation:bs-nej .4s}
@keyframes bs-nej{25%{transform:translateX(-14px)}75%{transform:translateX(14px)}}
.bs-bins{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.bs-bin{border:0;border-radius:14px 14px 24px 24px;color:#fff;font:inherit;font-weight:800;font-size:1.15rem;width:min(190px,27vw);padding:10px 8px 14px;cursor:pointer;box-shadow:inset 0 14px 0 rgba(0,0,0,.28),0 5px 0 rgba(0,0,0,.3)}
.bs-bin canvas{width:110px;height:64px;display:block;margin:12px auto 4px}
.bs-bin.ok{outline:6px solid #ffd84a}
@media (prefers-reduced-motion: reduce){.bs-btn.press,.bs-item.no{animation:none}}
.bs button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}`;

  const COLORS = {
    rod:   {hex: '#e8302a', adj: 'röd', neut: 'rött', pl: 'röda'},
    bla:   {hex: '#2f6fd6', adj: 'blå', neut: 'blått', pl: 'blå'},
    gron:  {hex: '#3aa64a', adj: 'grön', neut: 'grönt', pl: 'gröna'},
    gul:   {hex: '#f5c02e', adj: 'gul', neut: 'gult', pl: 'gula'},
    svart: {hex: '#2e3238', adj: 'svart', neut: 'svart', pl: 'svarta'},
    vit:   {hex: '#eef1f4', adj: 'vit', neut: 'vitt', pl: 'vita'},
    guld:  {hex: '#e9b126', adj: 'gyllene', neut: 'gyllene', pl: 'gyllene'}
  };
  const PAINTS = ['rod', 'bla', 'gron', 'gul', 'svart', 'vit'];
  const TYPES = {
    bil:     {sg: 'bil', pl: 'bilar', w: 120, h: 56},
    buss:    {sg: 'buss', pl: 'bussar', w: 168, h: 64},
    lastbil: {sg: 'lastbil', pl: 'lastbilar', w: 148, h: 60},
    traktor: {sg: 'traktor', pl: 'traktorer', w: 98, h: 74},
    // ett = "ett badkar". fix = har alltid samma färg. En taxi räknas också som en bil.
    taxi:     {sg: 'taxi', pl: 'taxibilar', w: 120, h: 58, fix: 'gul'},
    ambulans: {sg: 'ambulans', pl: 'ambulanser', w: 140, h: 62, fix: 'vit'},
    husvagn:  {sg: 'husvagn', pl: 'husvagnar', w: 126, h: 62},
    cykel:    {sg: 'cykel', pl: 'cyklar', w: 90, h: 54},
    badkar:   {sg: 'badkar', pl: 'badkar', w: 96, h: 50, ett: true},
    kyl:      {sg: 'kylskåp', pl: 'kylskåp', w: 58, h: 84, ett: true}
  };
  const COMMON = ['bil', 'buss', 'lastbil', 'traktor'], RARE = ['taxi', 'ambulans', 'husvagn', 'cykel', 'badkar', 'kyl'];
  const VW = 1000, VH = 700, RAIL = 50, REST = 110, GROUND = 640, COLS = [110, 272, 434, 596];
  const CR = {x0: 740, x1: 965, mouth: 450, in0: 762, in1: 943};          // krossen
  const BP = {x: 712, y: 92, w: 268, h: 196};                             // ritningen på väggen
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  // ---------- Rita ett fordon (vrak eller ikon). Origo: vänster nederkant. ----------
  // Samma ritstil som Bygg bilen: blank lack där nyanserna räknas fram ur färgen, tunna konturer, tonat glas med
  // reflexer och fälgar med djup. Vraken har blekt lack, rost, bucklor, spruckna rutor, repor och smuts.
  const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const rgbHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => rgbHex(hexRgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const toward = (c, d, k) => { const a = hexRgb(c), b = hexRgb(d); return rgbHex(a.map((v, i) => v + (b[i] - v) * k)); };
  const lumOf = c => hexRgb(c).reduce((s, v, i) => s + v * [0.3, 0.59, 0.11][i], 0) / 255;
  const INK = '#1a1d22';
  const edge = c => mix(c, lumOf(c) > 0.7 ? -0.62 : -0.78);
  // ---------- Fordon ----------
  const P2 = new Map();
  const pth = d => { let p = P2.get(d); if(!p){ p = new Path2D(d); P2.set(d, p); } return p; };
  const h1 = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const oval = (g, x, y, rx, ry, a) => { g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, a || 0, 0, Math.PI * 2); };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  function stroke(g, d, col, w, a){ g.globalAlpha = a == null ? 1 : a; g.strokeStyle = col; g.lineWidth = w; g.stroke(pth(d)); g.globalAlpha = 1; }
  // Glas: mörk toning, himlen speglad upptill, stolar som skymtar och ibland en spräckt ruta.
  function glass(g, d, top, bot, x0, x1, o){
    o = o || {}; const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, '#a9cbe4'); gr.addColorStop(0.3, '#4d6d88'); gr.addColorStop(0.55, '#1d2b39'); gr.addColorStop(1, '#0c131b');
    const p = pth(d); g.fillStyle = gr; g.fill(p); g.save(); g.clip(p); const h = bot - top;
    if(o.seats) o.seats.forEach(x => { g.fillStyle = 'rgba(8,11,15,.75)'; box(g, x, top + h * 0.42, h * 0.42, h, 2); g.fill(); box(g, x + h * 0.06, top + h * 0.2, h * 0.3, h * 0.25, 2); g.fill(); });
    g.fillStyle = 'rgba(255,255,255,.2)'; for(let x = x0 + (x1 - x0) * 0.18; x < x1; x += Math.max(18, (x1 - x0) * 0.6)){ g.beginPath(); g.moveTo(x, bot); g.lineTo(x + h * 0.7, top); g.lineTo(x + h * 0.7 + 6, top); g.lineTo(x + 6, bot); g.fill(); g.beginPath(); g.moveTo(x + 9, bot); g.lineTo(x + 9 + h * 0.7, top); g.lineTo(x + 11 + h * 0.7, top); g.lineTo(x + 11, bot); g.fill(); }
    if(o.broken){ const cx = x0 + (x1 - x0) * 0.52, cy = top + h * 0.5; g.fillStyle = '#07090c'; g.beginPath(); for(let i = 0; i < 9; i++){ const a = i / 9 * Math.PI * 2, r = i % 2 ? 2 : 5; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.fill();
      g.strokeStyle = 'rgba(240,248,255,.9)'; g.lineWidth = 0.7; for(let i = 0; i < 9; i++){ const a = i / 9 * Math.PI * 2 + 0.3; g.beginPath(); g.moveTo(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3); g.lineTo(cx + Math.cos(a + 0.12) * 9, cy + Math.sin(a + 0.12) * 9); g.lineTo(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20); g.stroke(); } g.lineWidth = 0.5; [6, 10].forEach(r => { g.beginPath(); g.arc(cx, cy, r, 0.2, 5.2); g.stroke(); }); }
    g.restore(); g.strokeStyle = o.trim || '#15181d'; g.lineWidth = 1.5; g.stroke(p);
  }
  // Hjul: däck med mönster och sidovägg, fälg med djup. rusty = rostig plåtfälg, flat = punktering.
  function wheel(g, x, r, o){
    o = o || {}; g.save(); g.translate(x, o.flat ? -r * 0.86 : -r); if(o.flat) g.scale(1.07, 0.86); if(o.rot) g.rotate(o.rot);
    g.fillStyle = '#0d0e10'; oval(g, 0, 0, r); g.fill(); g.strokeStyle = '#26292e'; g.lineWidth = r * 0.09; g.setLineDash([r * 0.16, r * 0.13]); oval(g, 0, 0, r * 0.95); g.stroke(); g.setLineDash([]);
    const ty = g.createRadialGradient(0, 0, r * 0.55, 0, 0, r * 0.92); ty.addColorStop(0, '#17191c'); ty.addColorStop(0.6, '#3a3e44'); ty.addColorStop(1, '#17191c'); g.fillStyle = ty; oval(g, 0, 0, r * 0.89); g.fill();
    const R = r * 0.62, a = o.col ? [mix(o.col, 0.65), o.col, mix(o.col, -0.5)] : o.rusty ? ['#c78a55', '#8a5730', '#46291a'] : ['#ffffff', '#b3bac2', '#596069'], m = g.createLinearGradient(-R, -R, R, R); a.forEach((c, i) => m.addColorStop(i / 2, c));
    g.fillStyle = '#15171a'; oval(g, 0, 0, R); g.fill();
    if(o.rusty || o.steel){ g.fillStyle = m; oval(g, 0, 0, R * 0.88); g.fill(); g.fillStyle = 'rgba(0,0,0,.65)'; for(let i = 0; i < 6; i++){ const q = i / 6 * Math.PI * 2; oval(g, Math.cos(q) * R * 0.62, Math.sin(q) * R * 0.62, R * 0.13); g.fill(); } }
    else{ g.fillStyle = '#7d838b'; oval(g, 0, 0, R * 0.62); g.fill(); g.fillStyle = m; for(let i = 0; i < 5; i++){ g.save(); g.rotate(i / 5 * Math.PI * 2); g.beginPath(); g.moveTo(-R * 0.2, 0); g.lineTo(-R * 0.13, -R * 0.93); g.lineTo(R * 0.13, -R * 0.93); g.lineTo(R * 0.2, 0); g.fill(); g.restore(); } }
    g.strokeStyle = m; g.lineWidth = r * 0.1; oval(g, 0, 0, R * 0.96); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = r * 0.03; oval(g, 0, 0, R * 1.05); g.stroke();
    g.fillStyle = m; oval(g, 0, 0, R * 0.26); g.fill(); g.fillStyle = '#23262b'; oval(g, 0, 0, R * 0.1); g.fill(); g.restore();
  }
  const pit = (g, x, r) => { g.fillStyle = '#08090b'; g.beginPath(); g.arc(x, -r, r + 3.2, 0, Math.PI * 2); g.fill(); };
  // Lack: himlen speglad upptill, ljus skuldra, mörkare sida och varmt ljus från marken nederst.
  function lacquer(g, c, top, bot){ if(c === GOLD){ const q = g.createLinearGradient(0, top, 0, bot); [[0, '#fff6cf'], [0.18, '#f7d160'], [0.4, '#e0a31a'], [0.47, '#fff1b0'], [0.55, '#d8960f'], [0.8, '#96600a'], [1, '#d9a53a']].forEach(([o, k]) => q.addColorStop(o, k)); return q; }
    const L = lumOf(c), k = L > 0.7 ? 0.5 : 1, gr = g.createLinearGradient(0, top, 0, bot);
    [[0, mix(c, 0.55)], [0.14, mix(c, 0.22)], [0.4, c], [0.47, mix(c, 0.38)], [0.53, mix(c, -0.06 * k)], [0.82, mix(c, -0.42 * k)], [1, toward(mix(c, -0.3 * k), '#a07850', 0.25)]].forEach(([o, q]) => gr.addColorStop(o, q)); return gr; }
  function hull(g, d, c, top, bot){ const p = pth(d); g.fillStyle = lacquer(g, c, top, bot); g.fill(p); return p; }
  function headlamp(g, x, y, rx, ry, dead){ g.fillStyle = '#22262b'; oval(g, x, y, rx + 0.9, ry + 0.9); g.fill(); const gr = g.createRadialGradient(x - rx * 0.2, y - ry * 0.3, 0, x, y, Math.max(rx, ry)); gr.addColorStop(0, dead ? '#5a6068' : '#ffffff'); gr.addColorStop(0.6, dead ? '#2b3036' : '#dce9f2'); gr.addColorStop(1, dead ? '#121519' : '#8aa0b2'); g.fillStyle = gr; oval(g, x, y, rx, ry); g.fill();
    if(dead){ g.strokeStyle = '#cfd8e0'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x - rx, y - 1); g.lineTo(x, y + 1); g.lineTo(x + rx * 0.6, y - ry * 0.6); g.moveTo(x, y + 1); g.lineTo(x + 1, y + ry); g.stroke(); } }
  function tail(g, x, y, w, h){ const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#ff6a55'); gr.addColorStop(1, '#8e130c'); box(g, x, y, w, h, 1.6); g.fillStyle = gr; g.fill(); g.strokeStyle = '#3a0704'; g.lineWidth = 0.7; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x + 0.8, y + 1, Math.max(0.8, w * 0.35), h * 0.4); }
  function bumper(g, x, y, w, h, tilt){ g.save(); g.translate(x, y); if(tilt) g.rotate(tilt); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4f7fa'); gr.addColorStop(0.45, '#8b939d'); gr.addColorStop(0.55, '#4b525b'); gr.addColorStop(1, '#b7bec7'); box(g, 0, 0, w, h, h / 2); g.fillStyle = gr; g.fill(); g.strokeStyle = '#2b2f35'; g.lineWidth = 0.7; g.stroke(); g.restore(); }
  // Rost: många små oregelbundna fläckar med flagnad kant, och rinnmärken nedåt.
  function rust(g, x, y, R, sd){
    const al = g.globalAlpha, gr = g.createRadialGradient(x, y, 0, x, y, R * 1.25); gr.addColorStop(0, 'rgba(120,58,22,.85)'); gr.addColorStop(0.55, 'rgba(152,80,32,.6)'); gr.addColorStop(1, 'rgba(170,96,44,0)'); g.fillStyle = gr;
    g.beginPath(); for(let i = 0; i < 14; i++){ const a = i / 14 * Math.PI * 2, r = R * (0.75 + h1(sd + i) * 0.55); g.lineTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 0.85); } g.closePath(); g.fill();
    for(let i = 0; i < 34; i++){ const a = h1(sd + i) * 6.3, q = Math.pow(h1(sd + i + 40), 0.7) * R * 1.3, r = R * (0.04 + h1(sd + i + 80) * 0.09); g.fillStyle = ['rgba(96,42,14,.8)', 'rgba(186,104,46,.75)', 'rgba(66,28,10,.7)'][i % 3]; oval(g, x + Math.cos(a) * q * 1.3, y + Math.sin(a) * q * 0.8, r * 1.4, r, a); g.fill(); }
    for(let i = 0; i < 5; i++){ const px = x + (h1(sd + i + 60) - 0.5) * R * 2, l = R * (1 + h1(sd + i)); const q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, 'rgba(130,66,26,.5)'); q.addColorStop(1, 'rgba(130,66,26,0)'); g.fillStyle = q; g.fillRect(px, y, Math.max(0.8, R * 0.09), l); } g.globalAlpha = al;
  }
  // Skador som ligger på lacken: rost, bucklor, repor, grundfärg, damm och lera.
  function wear(g, p, T, c, seed, spots){
    g.save(); g.clip(p);
    const patch = spots[(seed + 1) % spots.length]; if(seed % 3 === 1){ g.fillStyle = 'rgba(126,132,138,.82)'; g.beginPath(); for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2, r = 7 + h1(seed + i) * 5; g.lineTo(patch[0] + Math.cos(a) * r * 1.2, patch[1] + Math.sin(a) * r * 0.75); } g.fill(); }
    spots.forEach(([x, y], i) => { if((seed + i) % 3 !== 1) rust(g, x, y, 5.5 + ((seed + i) % 3) * 1.8, seed * 31 + i * 7); });
    const dx = T.w * (0.32 + (seed % 4) * 0.11), dy = -T.h * 0.42, dg = g.createRadialGradient(dx - 2, dy - 2, 0, dx, dy, 11); dg.addColorStop(0, 'rgba(0,0,0,.5)'); dg.addColorStop(0.7, 'rgba(0,0,0,.15)'); dg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = dg; oval(g, dx, dy, 11, 7, -0.3); g.fill(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 0.9; g.beginPath(); g.ellipse(dx + 1, dy + 1, 9.5, 5.5, -0.3, 0.1, 1.9); g.stroke();
    for(let i = 0; i < 4; i++){ const sx = T.w * h1(seed * 5 + i), sy = -T.h * (0.24 + h1(seed + i * 3) * 0.28), l = 8 + h1(i + seed) * 12; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + l, sy - 2); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(sx, sy + 0.8); g.lineTo(sx + l, sy - 1.2); g.stroke(); }
    const du = g.createLinearGradient(0, -T.h, 0, 0); du.addColorStop(0, 'rgba(196,172,132,.22)'); du.addColorStop(0.35, 'rgba(196,172,132,.03)'); du.addColorStop(0.6, 'rgba(116,88,54,.05)'); du.addColorStop(1, 'rgba(100,74,44,.7)'); g.fillStyle = du; g.fillRect(-5, -T.h - 6, T.w + 10, T.h + 6);
    g.fillStyle = 'rgba(92,66,38,.6)'; for(let i = 0; i < 26; i++){ oval(g, h1(i + seed * 3) * T.w, -8 - h1(i + 50) * h1(i + 90) * T.h * 0.45, 0.6 + h1(i + 7) * 1.5); g.fill(); }
    g.restore();
  }
  function drawVehicle(g, type, colKey, wreck, seed){
    seed = seed || 0; if(EXTRA[type]){ g.save(); g.lineJoin = g.lineCap = 'round'; EXTRA[type](g, colKey, wreck, seed); g.restore(); return; } const T = TYPES[type], base = COLORS[colKey].hex, c = wreck ? toward(base, '#a39a88', lumOf(base) > 0.7 ? 0.14 : 0.16) : base, ed = edge(c), broken = wreck && seed % 2 === 1, dead = wreck && seed % 4 === 2, dark = '#1b1e23', spots = {
      bil: [[14, -26], [70, -18], [104, -29], [52, -40]], buss: [[12, -28], [92, -24], [154, -30], [120, -60]], lastbil: [[116, -28], [138, -24], [60, -24], [14, -48]], traktor: [[24, -38], [44, -30], [86, -40], [60, -72]] }[type];
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; let p;
    const finish = () => { if(wreck) wear(g, p, T, c, seed, spots); g.strokeStyle = ed; g.lineWidth = 1.3; g.stroke(p); };
    if(type === 'bil'){
      pit(g, 26, 12); pit(g, 94, 12); g.fillStyle = '#0c0e11'; g.fillRect(36, -15, 48, 7);
      p = hull(g, 'M4 -13 C1.5 -20 2 -29 6 -33 C13 -36.5 24 -36.5 32 -37.6 C38 -46 45 -52.5 55 -54 C67 -55.6 79 -55 86 -50.5 C93 -46 97 -41 101.5 -37 C110 -35.6 116 -32 117.6 -27 C119.2 -21 118.6 -15 117 -12.5 L109.5 -11.5 C109 -20.5 102.5 -27 94 -27 C85.5 -27 79 -20.5 78.5 -10.5 L41.5 -10.5 C41 -20.5 34.5 -27 26 -27 C17.5 -27 11 -20.5 10.5 -11.5 Z', c, -55, -10);
      stroke(g, 'M7 -30.5 C36 -33.5 78 -33.5 114 -29.5', '#fff', 1.5, 0.65); stroke(g, 'M8 -28.6 C36 -31.6 78 -31.6 114 -27.6', ed, 1.3, 0.35); stroke(g, 'M39 -46 C46 -52 58 -53.4 70 -53.4 C80 -53.4 86 -50 92 -45', '#fff', 1.2, 0.7);
      glass(g, 'M36.5 -38.6 C41 -45 47 -50 56 -51 L62 -51.2 L62 -38.6 Z', -51, -38, 36, 62, {seats: [47], broken: broken && seed > 3});
      glass(g, 'M65.5 -51.2 C75 -51.6 82 -50.4 86 -47 C90 -43.5 92.5 -41 94.5 -38.6 L65.5 -38.6 Z', -51, -38, 65, 94, {seats: [70], broken});
      stroke(g, 'M35 -37.7 L96 -37.7', '#dfe5ea', 1.1, 0.9);
      stroke(g, 'M63.7 -51 L63.7 -13', ed, 1, 0.9); stroke(g, 'M39.5 -37 C38 -30 41 -24 42.5 -14', ed, 0.9, 0.8); stroke(g, 'M95 -37.5 C97 -33 96.5 -29 95 -27', ed, 0.9, 0.8); stroke(g, 'M42 -14.4 L79 -14.4', ed, 0.8, 0.6);
      [[52, -33.4], [84, -33.4]].forEach(([x, y]) => { box(g, x, y, 8, 2.1, 1); g.fillStyle = '#e4e8ec'; g.fill(); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x + 1, y + 2.1, 7, 0.9); });
      finish(); [26, 94].forEach(x => { g.strokeStyle = mix(c, 0.3); g.lineWidth = 1.1; g.beginPath(); g.arc(x, -12, 15.6, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); });
      g.fillStyle = c; g.strokeStyle = ed; g.lineWidth = 0.9; box(g, 92.5, -42.5, 7, 4.6, 2); g.fill(); g.stroke();
      tail(g, 2.8, -31, 4, 7.5); headlamp(g, 114.4, -27.6, 2.8, 4, dead); g.fillStyle = '#f28a2e'; box(g, 107.5, -26, 3.6, 2.4, 1); g.fill();
      bumper(g, 0.5, -17.5, 12, 4.4); bumper(g, 107, -17.5, 13, 4.4, wreck && seed % 4 === 3 ? 0.35 : 0);
      if(wreck && seed % 4 === 1){ g.save(); g.translate(99, -37); g.rotate(-0.55); const hg = lacquer(g, c, -3, 1); box(g, 0, -2, 19, 2.6, 1.2); g.fillStyle = hg; g.fill(); g.strokeStyle = ed; g.lineWidth = 0.8; g.stroke(); g.restore(); g.strokeStyle = '#4a4f56'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(108, -35); g.lineTo(110, -43); g.stroke(); }
      wheel(g, 26, 12, {flat: wreck && seed % 3 === 0, rusty: wreck && seed > 3}); wheel(g, 94, 12, {rusty: wreck && seed % 3 === 2, steel: wreck});
    }else if(type === 'buss'){
      pit(g, 30, 12); pit(g, 136, 12); g.fillStyle = '#0c0e11'; g.fillRect(44, -15, 78, 7);
      box(g, 46, -67.5, 46, 5, 2); g.fillStyle = '#aab2bb'; g.fill(); g.strokeStyle = '#535a63'; g.lineWidth = 0.8; g.stroke(); g.strokeStyle = 'rgba(0,0,0,.35)'; for(let x = 50; x < 90; x += 4){ g.beginPath(); g.moveTo(x, -66.5); g.lineTo(x, -63.5); g.stroke(); }
      p = hull(g, 'M2 -12 L2 -55 C2 -61.5 5 -64 11 -64 L150 -64 C160 -64 163.5 -60 165 -52 C166.4 -44 167 -34 167 -26 L167 -12 L152 -12 C151.5 -21 145 -27 136 -27 C127 -27 120.5 -21 120 -12 L46 -12 C45.5 -21 39 -27 30 -27 C21 -27 14.5 -21 14 -12 Z', c, -64, -11);
      g.save(); g.clip(p); g.fillStyle = 'rgba(255,255,255,.93)'; g.fillRect(0, -36.5, 170, 4.2); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, -30.8, 170, 1.2); g.fillStyle = 'rgba(20,22,27,.88)'; box(g, 6, -59.5, 131, 21, 3); g.fill(); g.restore();
      for(let i = 0; i < 5; i++){ const x = 8.5 + i * 25.6; glass(g, `M${x + 1.5} -57.5 L${x + 22} -57.5 Q${x + 23.5} -57.5 ${x + 23.5} -56 L${x + 23.5} -41.5 Q${x + 23.5} -40 ${x + 22} -40 L${x + 1.5} -40 Q${x} -40 ${x} -41.5 L${x} -56 Q${x} -57.5 ${x + 1.5} -57.5 Z`, -57.5, -40, x, x + 23, {seats: [x + 3, x + 14], broken: broken && i === seed % 5}); }
      glass(g, 'M140 -58 L145 -58 L145 -15 L140 -15 Z', -58, -15, 140, 145); glass(g, 'M146.6 -58 L151.6 -58 L151.6 -15 L146.6 -15 Z', -58, -15, 146, 152); stroke(g, 'M138.4 -15 L138.4 -59.4 L153.2 -59.4 L153.2 -15', ed, 1, 0.9);
      glass(g, 'M155 -58.5 C159.5 -58 161 -55 162.2 -50 C163.2 -46 163.8 -42 164.2 -38 L155 -38 Z', -58, -38, 155, 164, {trim: '#101317'});
      stroke(g, 'M7 -61.6 L150 -61.6 C156 -61.4 159 -60 161 -57', '#fff', 1.4, 0.7); stroke(g, 'M48 -26 L118 -26', ed, 0.8, 0.55); [62, 82, 102].forEach(x => stroke(g, `M${x} -26 L${x} -13`, ed, 0.8, 0.5)); finish();
      [30, 136].forEach(x => { g.strokeStyle = mix(c, 0.3); g.lineWidth = 1.1; g.beginPath(); g.arc(x, -12, 15.8, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); });
      box(g, 154.5, -63.4, 8.5, 4, 1); g.fillStyle = '#111418'; g.fill(); g.fillStyle = '#ffb52e'; g.fillRect(156, -62.3, 5.4, 1.6);
      g.strokeStyle = '#22262b'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(162, -55); g.quadraticCurveTo(168, -56, 168.5, -51); g.stroke(); box(g, 166.6, -52, 3.4, 8, 1.4); g.fillStyle = '#22262b'; g.fill();
      tail(g, 1.2, -31, 3.6, 9); headlamp(g, 163.8, -22.5, 2.7, 3.6, dead); bumper(g, 0, -17, 13, 4.6); bumper(g, 153, -17, 15.5, 4.6, wreck && seed % 4 === 3 ? 0.18 : 0);
      wheel(g, 30, 12, {rusty: wreck && seed > 3, steel: true}); wheel(g, 136, 12, {flat: wreck && seed % 3 === 1, steel: true, rusty: wreck && seed % 3 === 2});
    }else if(type === 'lastbil'){
      [24, 52, 124].forEach(x => pit(g, x, 12)); g.fillStyle = '#23272d'; g.fillRect(2, -18, 142, 5); g.fillStyle = '#3c424a'; g.fillRect(2, -18, 142, 1.3);
      box(g, 78, -16.5, 22, 9, 2.5); const tk = g.createLinearGradient(0, -17, 0, -7); tk.addColorStop(0, '#e8ecf0'); tk.addColorStop(0.5, '#8a929c'); tk.addColorStop(1, '#4a5059'); g.fillStyle = tk; g.fill(); g.strokeStyle = '#2b2f35'; g.lineWidth = 0.8; g.stroke();
      const bx = pth('M2.5 -18.5 L2.5 -57 Q2.5 -59.5 5 -59.5 L98 -59.5 Q100.5 -59.5 100.5 -57 L100.5 -18.5 Z'), bg = g.createLinearGradient(0, -59, 0, -18); bg.addColorStop(0, wreck ? '#f0ebdf' : '#ffffff'); bg.addColorStop(0.5, wreck ? '#cfc8b8' : '#dfe4ea'); bg.addColorStop(1, wreck ? '#a09684' : '#b3bbc5'); g.fillStyle = bg; g.fill(bx);
      g.save(); g.clip(bx); g.fillStyle = lacquer(g, c, -46, -18); g.beginPath(); g.moveTo(0, -36); g.bezierCurveTo(30, -48, 62, -28, 102, -45); g.lineTo(102, -18); g.lineTo(0, -18); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -38.6); g.bezierCurveTo(30, -50.6, 62, -30.6, 102, -47.6); g.stroke();
      for(let x = 8; x < 100; x += 6.6){ g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x, -59, 1, 42); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + 1, -59, 1, 42); } g.restore();
      if(wreck) wear(g, bx, {w: 100, h: 58}, c, seed, [[18, -50], [80, -26], [52, -22], [90, -54]]); g.strokeStyle = '#4a4e55'; g.lineWidth = 1.3; g.stroke(bx); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(5, -58.6, 92, 1.1); [[2.5, -30], [2.5, -50]].forEach(([x, y]) => { g.fillStyle = '#5b626b'; g.fillRect(x - 1, y, 4, 5); });
      g.fillStyle = '#7d858f'; box(g, 102.2, -63, 3, 47, 1.4); g.fill(); g.strokeStyle = '#33383f'; g.lineWidth = 0.6; g.stroke();
      p = hull(g, 'M106 -13 L106 -55 C106 -58 108 -59.6 111 -59.6 L127 -59.6 C132 -59.6 134 -57.6 136 -54 L142 -41 C146 -39.4 147 -36 147 -31 L147 -13 L139.6 -13 C139 -21.5 133 -27 124 -27 C115 -27 109.4 -21.5 109 -13 Z', c, -60, -12);
      stroke(g, 'M109 -57.6 L127 -57.6 C130 -57.6 132 -56 133.4 -53.4', '#fff', 1.2, 0.75); glass(g, 'M110 -54.6 L125.6 -54.6 C129 -54.6 130 -53.4 131.4 -50.6 L136.4 -40.6 L110 -40.6 Z', -54.6, -40.6, 110, 136, {seats: [113], broken});
      stroke(g, 'M108.6 -37 L108.6 -57 M130 -40 C131 -33 131 -30 130 -26', ed, 0.9, 0.8); box(g, 112, -36, 7.4, 2, 1); g.fillStyle = '#e4e8ec'; g.fill(); finish(); g.strokeStyle = mix(c, 0.3); g.lineWidth = 1.1; g.beginPath(); g.arc(124, -12, 15.6, Math.PI * 1.08, Math.PI * 1.9); g.stroke();
      g.strokeStyle = '#22262b'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(135, -51); g.lineTo(140, -53); g.stroke(); box(g, 138.4, -54, 4, 10, 1.5); g.fillStyle = '#22262b'; g.fill(); headlamp(g, 144, -29, 2.6, 3.6, dead); g.fillStyle = '#f28a2e'; box(g, 141.6, -23.6, 4.6, 2.2, 1); g.fill(); tail(g, 1, -26, 3.4, 6.5); bumper(g, 138, -17, 11, 5, wreck && seed % 4 === 3 ? 0.3 : 0);
      wheel(g, 24, 12, {rusty: wreck && seed > 3, steel: true}); wheel(g, 52, 12, {flat: wreck && seed % 3 === 1, steel: true}); wheel(g, 124, 12, {steel: true, rusty: wreck && seed % 3 === 2});
    }else{
      // Traktorn: fronten åt vänster, hytt med stora rutor, skärm över det stora bakhjulet och avgasrör.
      const ex = g.createLinearGradient(12, 0, 18, 0); ex.addColorStop(0, '#9aa3ad'); ex.addColorStop(1, '#2f343a'); g.fillStyle = ex; g.fillRect(13, -66, 4.4, 22); box(g, 11.6, -58, 7.2, 11, 2); g.fill(); g.strokeStyle = '#1b1e23'; g.lineWidth = 0.7; g.stroke(); g.fillStyle = '#1b1e23'; g.save(); g.translate(17.4, -66); g.rotate(-0.4); g.fillRect(-6, -1.6, 7, 1.6); g.restore();
      g.fillStyle = '#2a2e34'; box(g, 10, -26, 44, 10, 2); g.fill(); g.fillStyle = '#4b525b'; for(let i = 0; i < 4; i++){ box(g, 24 + i * 6.4, -28.5, 4.4, 9, 1); g.fill(); }
      glass(g, 'M55.4 -69 L86 -69 L90 -44 L53.4 -44 Z', -69, -44, 53, 90, {seats: [68], broken}); g.strokeStyle = '#0f1216'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(60.6, -52.6, 1.6, 5.4, 0.5, 0, Math.PI * 2); g.stroke();
      p = hull(g, 'M3 -26 L3.6 -41 C4 -46 7 -48 13 -48.6 L51 -50.4 L53 -69 L50 -70 Q49 -74 53 -74.4 L88 -74.4 Q92 -74 91.4 -70 L88 -69 L55.6 -69 L54 -46 L89 -46 L87.4 -68 L89.6 -68 L95 -45 C98 -40 98 -34 97 -29 L93 -27 C91 -40 82 -49 71 -48 C59 -47 51 -39 49 -26 Z', c, -75, -22);
      stroke(g, 'M9 -46.2 L50 -48.2', '#fff', 1.5, 0.75); stroke(g, 'M53 -72.6 L88 -72.6', '#fff', 1.2, 0.7); stroke(g, 'M57 -44 C66 -49 80 -47 88 -37', '#fff', 1.2, 0.5); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(14, -41.4, 34, 2.4); g.fillStyle = 'rgba(0,0,0,.6)'; for(let i = 0; i < 6; i++) g.fillRect(28 + i * 3.4, -36.4, 1.7, 7); finish();
      box(g, 3.4, -42, 6, 16, 1.6); g.fillStyle = '#14171b'; g.fill(); g.strokeStyle = '#8a929c'; g.lineWidth = 0.7; for(let y = -40; y < -27; y += 2.4){ g.beginPath(); g.moveTo(4.2, y); g.lineTo(8.6, y); g.stroke(); } headlamp(g, 6.4, -44.6, 2.4, 2, dead); headlamp(g, 55, -74, 2, 1.8, dead); g.fillStyle = '#ff9d2e'; box(g, 78, -78, 6, 4, 2); g.fill();
      g.fillStyle = '#23272d'; g.fillRect(42, -14, 10, 2); g.fillRect(50, -26, 2, 13);
      wheel(g, 18, 13, {flat: wreck && seed % 3 === 1, rusty: wreck && seed > 3, steel: true, col: wreck ? null : '#f0c23a'});
      g.save(); g.translate(72, -24); g.fillStyle = '#17191c'; for(let i = 0; i < 18; i++){ g.save(); g.rotate(i / 18 * Math.PI * 2); g.beginPath(); g.moveTo(-2.8, -22); g.lineTo(-0.6, -25.4); g.lineTo(3.4, -25.4); g.lineTo(2.6, -22); g.fill(); g.restore(); } g.restore(); wheel(g, 72, 23.5, {rusty: wreck && seed % 3 === 2, steel: true, col: wreck ? null : '#f0c23a'});
    }
    g.restore();
  }
  // ---------- Fler vrak: taxi, ambulans, husvagn, cykel, badkar och kylskåp ----------
  const GOLD = '#e9b126';
  const EXTRA = {
    taxi(g, col, wreck, seed){
      drawVehicle(g, 'bil', col, wreck, seed);
      for(let i = 0; i < 22; i++) for(let k = 0; k < 2; k++){ g.fillStyle = (i + k) % 2 ? '#f4f4f0' : '#16181c'; g.fillRect(42 + i * 1.75, -25 + k * 2.6, 1.75, 2.6); }
      box(g, 57, -61, 20, 7, 2); g.fillStyle = '#fff3c0'; g.fill(); g.strokeStyle = '#2b2f35'; g.lineWidth = 1; g.stroke(); g.fillStyle = '#16181c'; g.font = '900 6px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', 67, -57.2); g.textBaseline = 'alphabetic';
    },
    ambulans(g, col, wreck, seed){
      const base = COLORS[col].hex, c = wreck ? toward(base, '#a39a88', 0.12) : base, ed = '#3f454d', T = TYPES.ambulans;
      pit(g, 30, 12); pit(g, 112, 12); g.fillStyle = '#0c0e11'; g.fillRect(42, -15, 58, 7);
      const p = hull(g, 'M3 -12 L3 -54 Q3 -60 9 -60 L88 -60 C98 -60 104 -56 110 -48 L118 -37 C130 -35 136 -31 137 -24 L137 -12 L127 -12 A15 15 0 0 0 97 -12 L45 -12 A15 15 0 0 0 15 -12 Z', c, -60, -10);
      glass(g, 'M84 -54.6 L92 -54.6 C98 -54 102 -49 109 -38.6 L84 -38.6 Z', -55, -38, 84, 109, {seats: [88], broken: wreck && seed % 2 === 1}); glass(g, 'M12 -54.6 L34 -54.6 L34 -42 L12 -42 Z', -55, -42, 12, 34);
      g.save(); g.clip(p); g.fillStyle = '#e8402f'; g.fillRect(0, -34, 140, 6); g.fillStyle = '#f7d23a'; for(let x = 0; x < 140; x += 12) g.fillRect(x, -26, 7, 4.4); g.restore();
      g.fillStyle = '#1e63c8'; g.save(); g.translate(60, -46); for(let i = 0; i < 3; i++){ g.rotate(Math.PI / 3); g.fillRect(-2, -8, 4, 16); } g.restore();
      stroke(g, 'M80 -58 L80 -13 M112 -36 L112 -28 M42 -58 L42 -28', ed, 1, 0.7); if(wreck) wear(g, p, T, c, seed, [[14, -26], [74, -20], [126, -26], [50, -36]]); g.strokeStyle = ed; g.lineWidth = 1.3; g.stroke(p);
      box(g, 56, -65.6, 26, 6, 2.4); g.fillStyle = steelLin(g, -66, -60, '#9fd0ff', '#1560d8'); g.fill(); g.strokeStyle = '#0b2d66'; g.lineWidth = 0.9; g.stroke(); tail(g, 2, -32, 3.6, 9); headlamp(g, 133.6, -27, 2.8, 3.6, wreck && seed % 4 === 2); bumper(g, 0.5, -17, 12, 4.4); bumper(g, 127, -17, 12, 4.4, wreck && seed % 4 === 3 ? 0.3 : 0);
      wheel(g, 30, 12, {steel: true, rusty: wreck && seed > 3}); wheel(g, 112, 12, {steel: true, flat: wreck && seed % 3 === 1});
    },
    husvagn(g, col, wreck, seed){
      const base = COLORS[col].hex, c = wreck ? toward(base, '#a39a88', 0.16) : base, ed = edge(c), T = TYPES.husvagn;
      g.strokeStyle = '#4b525b'; g.lineWidth = 3; g.beginPath(); g.moveTo(108, -14); g.lineTo(126, -12); g.stroke(); g.fillStyle = '#23262b'; g.fillRect(121, -12, 3, 11); oval(g, 126, -12.5, 2.6); g.fill(); g.fillRect(10, -13, 3, 12); pit(g, 52, 12);
      const p = hull(g, 'M4 -14 L4 -46 C4 -56 12 -61 22 -61 L82 -61 C100 -61 108 -44 111 -28 L112 -14 L67 -14 A15 15 0 0 0 37 -14 Z', '#efe9dc', -61, -12);
      g.save(); g.clip(p); g.fillStyle = lacquer(g, c, -38, -12); g.fillRect(0, -36, 120, 26); g.fillStyle = lacquer(g, c, -62, -50); g.fillRect(0, -62, 120, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, -38, 120, 2); g.restore();
      glass(g, 'M13 -53 L42 -53 L42 -40 L13 -40 Z', -53, -40, 13, 42, {broken: wreck && seed % 2 === 1}); glass(g, 'M74 -53 L86 -53 C92 -51 96 -46 99 -40 L74 -40 Z', -53, -40, 74, 99); g.fillStyle = 'rgba(255,250,235,.85)'; [[13, 1], [42, -1]].forEach(([x, s]) => { g.beginPath(); g.moveTo(x, -53); g.lineTo(x + s * 9, -53); g.quadraticCurveTo(x + s * 6, -44, x, -40); g.fill(); });
      box(g, 52, -56, 16, 41, 2); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); g.strokeStyle = ed; g.lineWidth = 1; g.stroke(); g.fillStyle = '#4b525b'; g.fillRect(63, -34, 3, 2);
      if(wreck) wear(g, p, T, c, seed, [[16, -22], [96, -22], [80, -56], [30, -58]]); g.strokeStyle = ed; g.lineWidth = 1.3; g.stroke(p); tail(g, 2.6, -28, 3.4, 7); wheel(g, 52, 12, {steel: true, rusty: wreck && seed > 2, flat: wreck && seed % 3 === 1});
    },
    cykel(g, col, wreck, seed){
      const base = COLORS[col].hex, c = wreck ? toward(base, '#a39a88', 0.08) : base, ring = (x, bent) => { g.save(); g.translate(x, -19); if(bent) g.transform(1, 0.12, -0.1, 0.94, 0, 0); g.strokeStyle = '#15171a'; g.lineWidth = 4.6; oval(g, 0, 0, 17); g.stroke(); g.strokeStyle = '#c9d0d8'; g.lineWidth = 1.4; oval(g, 0, 0, 14.4); g.stroke(); g.lineWidth = 0.6; for(let i = 0; i < 14; i++){ const a = i / 14 * 6.283; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 14, Math.sin(a) * 14); g.stroke(); } g.fillStyle = '#6b747e'; oval(g, 0, 0, 2.6); g.fill(); g.restore(); };
      ring(20, false); ring(70, wreck && seed % 2 === 1); const tube = (d, w) => { g.lineCap = 'round'; stroke(g, d, edge(c), w + 1.6); stroke(g, d, c, w); stroke(g, d, 'rgba(255,255,255,.6)', w * 0.25); };
      tube('M20 -19 L42 -18 L33 -40 Z M42 -18 L61 -41 L34 -37', 4.4); tube('M61 -46 L70 -19', 4.4); stroke(g, 'M33 -40 L31 -47 M61 -44 L60 -52 L68 -54', '#aab2bb', 2.6); g.fillStyle = '#2a1c12'; box(g, 22, -51, 18, 5, 2.4); g.fill(); g.strokeStyle = '#15171a'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(64, -53); g.lineTo(70, -54.6); g.stroke();
      g.fillStyle = '#8b939d'; oval(g, 42, -18, 5); g.fill(); g.strokeStyle = '#3a4048'; g.lineWidth = 1; g.stroke(); stroke(g, 'M42 -18 L47 -9 M43 -8 L52 -9', '#3a4048', 2.2); stroke(g, 'M20 -22 L42 -23 M20 -16 L42 -13', '#3a4048', 1); g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(20, -19, 20.6, Math.PI * 1.1, Math.PI * 1.75); g.stroke(); g.beginPath(); g.arc(70, -19, 20.6, Math.PI * 1.25, Math.PI * 1.85); g.stroke();
      g.strokeStyle = '#a77c44'; g.lineWidth = 1.2; box(g, 70, -53, 15, 13, 2); g.fillStyle = '#d9ae6f'; g.fill(); g.stroke(); for(let i = 1; i < 4; i++){ g.beginPath(); g.moveTo(70, -53 + i * 3.4); g.lineTo(85, -53 + i * 3.4); g.moveTo(70 + i * 3.8, -53); g.lineTo(70 + i * 3.8, -40); g.stroke(); } if(wreck){ rust(g, 50, -27, 3.4, seed * 7); rust(g, 27, -29, 3, seed * 11); }
    },
    badkar(g, col, wreck, seed){
      const base = COLORS[col].hex, c = wreck ? toward(base, '#a39a88', 0.14) : base, ed = edge(c), T = TYPES.badkar; [[18, 1], [78, -1]].forEach(([x, s]) => { g.fillStyle = steelLin(g, -12, 0, '#f0d9a0', '#8a6420'); g.beginPath(); g.moveTo(x - 7, -13); g.quadraticCurveTo(x - 6 * s, -4, x - 7 * s, -1); g.lineTo(x + 4 * s, -1); g.quadraticCurveTo(x + 6 * s, -7, x + 7, -13); g.fill(); g.strokeStyle = '#4d360e'; g.lineWidth = 0.8; g.stroke(); });
      g.strokeStyle = '#aab4be'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(84, -38); g.lineTo(84, -49); g.quadraticCurveTo(84, -52.6, 80, -52.6); g.lineTo(74, -52.6); g.lineTo(74, -48); g.stroke(); g.fillStyle = '#e8ecf0'; oval(g, 88, -47, 3); g.fill();
      const p = hull(g, 'M6 -38 C8 -22 14 -11 26 -11 L70 -11 C82 -11 88 -22 90 -38 Z', c, -40, -8); stroke(g, 'M16 -32 C18 -22 22 -17 28 -16', '#fff', 2.4, 0.6); if(wreck) wear(g, p, T, c, seed, [[30, -20], [64, -26], [80, -30], [44, -32]]); g.strokeStyle = ed; g.lineWidth = 1.3; g.stroke(p);
      box(g, 1, -43, 94, 7, 3.5); g.fillStyle = steelLin(g, -43, -36, '#ffffff', mix(c, 0.35)); g.fill(); g.strokeStyle = ed; g.stroke(); if(wreck){ g.fillStyle = '#5f9a4c'; [20, 27, 36].forEach((x, i) => { g.beginPath(); g.moveTo(x, -43); g.quadraticCurveTo(x - 4 + i * 3, -49, x - 5 + i * 4, -52); g.quadraticCurveTo(x + 3, -49, x + 3, -43); g.fill(); }); }
    },
    kyl(g, col, wreck, seed){
      const base = COLORS[col].hex, c = wreck ? toward(base, '#a39a88', 0.14) : base, ed = edge(c), T = TYPES.kyl; g.fillStyle = '#1b1e23'; g.fillRect(8, -4, 8, 4); g.fillRect(42, -4, 8, 4);
      const p = pth('M3 -4 L3 -74 Q3 -83 12 -83 L46 -83 Q55 -83 55 -74 L55 -4 Z'), gr = g.createLinearGradient(3, 0, 55, 0); [[0, mix(c, 0.1)], [0.16, mix(c, 0.55)], [0.34, mix(c, 0.12)], [0.75, mix(c, -0.12)], [1, mix(c, -0.42)]].forEach(([o, q]) => gr.addColorStop(o, q)); g.fillStyle = gr; g.fill(p);
      stroke(g, 'M3 -56 L55 -56', ed, 2, 0.9); stroke(g, 'M4 -54.4 L54 -54.4', '#fff', 1, 0.5); [[-74, 12], [-50, 20]].forEach(([y, h]) => { box(g, 44, y, 4.6, h, 2.3); g.fillStyle = steelLin(g, y, y + h, '#ffffff', '#7d868f'); g.fill(); g.strokeStyle = '#33383f'; g.lineWidth = 0.7; g.stroke(); });
      [['#e8302a', 14, -44], ['#f5c02e', 24, -38], ['#2f9e4a', 17, -32]].forEach(([q, x, y]) => { g.fillStyle = q; oval(g, x, y, 2.6); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, x - 0.8, y - 0.8, 0.8); g.fill(); }); g.save(); g.translate(26, -24); g.rotate(-0.1); g.fillStyle = '#fffdf2'; g.fillRect(-8, -7, 16, 13); g.strokeStyle = '#e8743a'; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, 3.4, 0, 6.3); g.stroke(); g.restore();
      if(wreck) wear(g, p, T, c, seed, [[14, -14], [46, -20], [20, -72], [48, -66]]); g.strokeStyle = ed; g.lineWidth = 1.3; g.stroke(p);
    }
  };
  function steelLin(g, y0, y1, a, b){ const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; }

  // ---------- Byggen: sex ritningar. Delarna i ordning; liten nivå använder de fyra första. at = mitten på delen ----------
  // Allt ritas i en ruta som är 236 bred och 132 hög, med marken nederst.
  const HEAD = 'M216 80 C223 80 228 84 229 91 C222 92 217 88 216 80 Z';
  const BUILDS = {
    bil: {name: 'Bilen', title: 'BIL', kind: 'kör', parts: [['motor', 'motorn', 190, 72], ['dorrar', 'dörrarna', 112, 86], ['hjul', 'hjulen', 50, 110], ['kaross', 'karossen', 40, 76], ['tak', 'taket', 108, 42], ['lampor', 'lamporna', 216, 83]], demo: ['#e8302a', '#e8302a', '#d5dae0', '#e8302a', '#f4f6f8', '#f5c02e']},
    brandbil: {name: 'Brandbilen', title: 'BRANDBIL', kind: 'kör', parts: [['kaross', 'karossen', 100, 74], ['hytt', 'hytten', 184, 78], ['hjul', 'hjulen', 48, 110], ['stege', 'stegen', 60, 34], ['blaljus', 'blåljuset', 177, 21], ['slang', 'slangen', 74, 66]], demo: ['#e8302a', '#e8302a', '#d5dae0', '#d5dae0', '#2f6fd6', '#f5c02e']},
    glassbil: {name: 'Glassbilen', title: 'GLASSBIL', kind: 'kör', parts: [['kaross', 'karossen', 110, 90], ['hytt', 'hytten', 182, 84], ['hjul', 'hjulen', 48, 110], ['glass', 'glassen', 74, 8], ['markis', 'markisen', 73, 60], ['lampor', 'lamporna', 222, 86]], demo: ['#f7a8c4', '#f4f6f8', '#f7a8c4', '#fff1c9', '#e8302a', '#f5c02e']},
    monster: {name: 'Monstertrucken', title: 'MONSTERTRUCK', kind: 'kör', parts: [['kaross', 'hytten', 104, 58], ['hjul', 'hjulen', 52, 98], ['motor', 'motorn', 192, 67], ['flak', 'flaket', 36, 65], ['fjadring', 'fjädringen', 118, 88], ['flagga', 'flaggan', 32, 20]], demo: ['#3aa64a', '#f5c02e', '#3aa64a', '#3aa64a', '#d5dae0', '#e8302a']},
    bat: {name: 'Båten', title: 'BÅT', kind: 'släp', parts: [['skrov', 'skrovet', 130, 84], ['hytt', 'hytten', 106, 44], ['skorsten', 'skorstenen', 100, 12], ['reling', 'relingen', 192, 46], ['flagga', 'flaggan', 34, 30], ['livboj', 'livbojen', 52, 80]], demo: ['#2f6fd6', '#f4f6f8', '#e8302a', '#d5dae0', '#f5c02e', '#e8302a']},
    raket: {name: 'Raketen', title: 'RAKET', kind: 'raket', parts: [['kropp', 'kroppen', 118, 72], ['nos', 'nosen', 118, 16], ['fenor', 'fenorna', 74, 104], ['motor', 'motorn', 118, 115], ['fonster', 'fönstret', 118, 54], ['dorr', 'dörren', 118, 90]], demo: ['#f4f6f8', '#e8302a', '#e8302a', '#5b6470', '#2f6fd6', '#f5c02e']}
  };
  const GREY = '#c6ccd4';
  // Ritar ett bygge. P = färg per del. used = delarna som ska byggas: de som saknas blir streckade på ritningen.
  function drawBuild(g, id, P, used, gx, gy, sc, paper, rot, t){
    const has = k => P[k] || (used.includes(k) ? null : GREY); t = t || 0;
    g.save(); g.translate(gx, gy); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
    const dash = p => { g.fillStyle = 'rgba(255,255,255,.07)'; g.fill(p); g.setLineDash([6, 5]); g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 1.8; g.stroke(p); g.setLineDash([]); };
    const part = (k, d, top, bot, after) => { const c = has(k), p = pth(d); if(!c){ dash(p); return; } if(paper){ g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4.5; g.stroke(p); } g.fillStyle = lacquer(g, c, top, bot); g.fill(p); if(after) after(c, edge(c)); g.strokeStyle = edge(c); g.lineWidth = 1.4; g.stroke(p); };
    const ringD = (x, y, r) => `M${x - r} ${y} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
    const wheels = (k, list) => { const c = has(k); list.forEach(([x, y, r]) => { if(c){ if(paper){ g.fillStyle = 'rgba(255,255,255,.95)'; oval(g, x, y, r + 1.6); g.fill(); } g.save(); g.translate(x, y + r); wheel(g, 0, r, {col: c, rot: rot || 0}); g.restore(); } else { dash(pth(ringD(x, y, r))); dash(pth(ringD(x, y, r * 0.6))); } }); };
    const wells = (on, list) => { if(on) list.forEach(([x, y, r]) => { g.fillStyle = '#0a0b0d'; oval(g, x, y, r + 3); g.fill(); }); };
    const handle = (x, y) => { box(g, x, y, 11, 2.8, 1.4); g.fillStyle = '#eef1f4'; g.fill(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + 1, y + 2.8, 9, 1.1); };
    const lamps = (hd, td) => { const c = has('lampor'); if(!c){ dash(pth(hd)); dash(pth(td)); return; } if(paper){ g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(pth(hd)); g.stroke(pth(td)); } const gr = g.createLinearGradient(205, 0, 229, 0); gr.addColorStop(0, '#38414b'); gr.addColorStop(0.55, '#f4fbff'); gr.addColorStop(1, mix(c, 0.4)); g.fillStyle = gr; g.fill(pth(hd)); g.strokeStyle = '#12161b'; g.lineWidth = 1.2; g.stroke(pth(hd)); g.fillStyle = '#e02a1c'; g.fill(pth(td)); g.stroke(pth(td)); };
    const W2 = [[50, 110, 22], [186, 110, 22]], W3 = [[48, 110, 22], [190, 110, 22]], rear = 'L146 108 L74 108 A26 26 0 0 0 22 108 Z';
    if(id === 'bil'){
      wells(has('hjul') || P.kaross || P.motor, [[50, 108, 22], [186, 108, 22]]);
      part('kaross', 'M9 107 C5 96 6 84 12 77 C24 69 42 67 62 66 L150 62 L150 108 L76 108 C75 92 64 83 50 83 C36 83 25 92 24 108 Z', 62, 110, (c, e) => { stroke(g, 'M14 79 C40 71 90 71 148 69', '#fff', 1.8, 0.6); stroke(g, 'M78 102 L148 102', e, 1, 0.5); });
      part('motor', 'M150 62 C174 61 198 65 212 73 C223 79 227 90 226 100 L224 107 L212 108 C211 92 200 83 186 83 C172 83 161 92 160 108 L150 108 Z', 60, 110, (c, e) => { stroke(g, 'M154 66 C178 65 198 69 211 77', '#fff', 1.8, 0.7); stroke(g, 'M154 73 C176 71 192 72 206 78', e, 1, 0.4); [168, 174, 180].forEach(x => stroke(g, `M${x} 66.6 L${x + 5} 69.6`, '#101317', 1.6, 0.8)); });
      part('tak', 'M46 67 C62 48 82 36 108 34.6 C132 33.6 148 46 170 63 Z', 34, 74, () => { glass(g, 'M60 63.6 C70 51 82 42.6 104 40.4 L106 62.4 Z', 40, 64, 60, 106, {seats: [84], trim: '#101317'}); glass(g, 'M111 40.2 C128 39.6 141 49 157 61.2 L112 62.4 Z', 40, 63, 111, 157, {seats: [118], trim: '#101317'}); stroke(g, 'M66 52 C78 42 92 37.6 108 37 C124 36.4 136 41 146 47.6', '#fff', 1.6, 0.75); });
      part('dorrar', 'M66 66.4 L150 62.4 L150 105 L90 105 C88 92 78 80 66 74 Z', 62, 108, (c, e) => { stroke(g, 'M70 71 L148 67.6', '#fff', 1.6, 0.65); stroke(g, 'M108.6 64.6 L108.6 105', e, 1.2, 1); handle(93, 76); handle(134, 74); });
      lamps('M205 77 C214 77 221 81 224 88 C216 89 208 86 205 77 Z', 'M9 82 C12 78 17 76.4 22 76 L20 85 C15 86 11 87 7.6 89 Z'); wheels('hjul', W2);
    }else if(id === 'brandbil'){
      wells(has('hjul') || P.kaross || P.hytt, [[48, 108, 22], [190, 108, 22]]);
      part('stege', 'M4 27 L150 27 L150 41 L4 41 Z', 26, 42, (c, e) => { g.fillStyle = paper ? '#1f5aa5' : '#54606c'; g.fillRect(8, 31, 138, 6); g.fillStyle = mix(c, 0.2); for(let x = 14; x < 146; x += 11){ g.fillRect(x, 28, 3.4, 12); g.fillStyle = e; g.fillRect(x + 3.4, 31, 1, 6); g.fillStyle = mix(c, 0.2); } });
      part('kaross', 'M6 108 L6 50 Q6 44 12 44 L146 44 ' + rear, 44, 110, (c, e) => { [[14, 26], [104, 34]].forEach(([x, w]) => { box(g, x, 52, w, 34, 2); g.fillStyle = steelLin(g, 52, 86, '#f1f4f7', '#8f98a3'); g.fill(); g.strokeStyle = e; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(0,0,0,.22)'; for(let y = 56; y < 86; y += 4) g.fillRect(x, y, w, 1); }); g.fillStyle = '#fff'; g.fillRect(6, 91, 140, 5); g.fillStyle = '#f7d23a'; for(let x = 8; x < 144; x += 14) g.fillRect(x, 91, 7, 5); });
      part('slang', ringD(73, 68, 15), 52, 86, (c, e) => { g.strokeStyle = e; g.lineWidth = 1.3; [11, 7.4].forEach(r => { oval(g, 73, 68, r); g.stroke(); }); g.fillStyle = '#d8dde2'; oval(g, 73, 68, 4); g.fill(); });
      part('blaljus', 'M160 28 L160 20 Q160 15 165 15 L190 15 Q195 15 195 20 L195 28 Z', 14, 30, c => { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(164, 17, 9, 4); g.fillRect(181, 17, 9, 4); g.fillStyle = '#d8dde2'; g.fillRect(175, 15, 4, 13); if(rot){ const a = Math.sin(t * 18) > 0; [[167, a], [187, !a]].forEach(([x, on]) => { if(!on) return; const q = g.createRadialGradient(x, 20, 1, x, 20, 34); q.addColorStop(0, 'rgba(150,210,255,.95)'); q.addColorStop(1, 'rgba(60,130,255,0)'); g.fillStyle = q; oval(g, x, 20, 34); g.fill(); }); } });
      part('hytt', 'M150 108 L150 34 Q150 28 156 28 L198 28 Q207 28 211 38 L221 66 Q229 70 229 80 L229 108 L216 108 A26 26 0 0 0 164 108 Z', 28, 110, (c, e) => { glass(g, 'M156 35 L176 35 L176 64 L156 64 Z', 35, 64, 156, 176, {seats: [160]}); glass(g, 'M181 35 L198 35 Q202 35 204 41 L213 64 L181 64 Z', 35, 64, 181, 213, {seats: [184]}); stroke(g, 'M178.6 32 L178.6 84', e, 1.2, 0.9); handle(162, 71); g.fillStyle = '#fff'; g.fillRect(150, 91, 16, 5); headlamp(g, 223.6, 86, 4, 5); });
      wheels('hjul', W3);
    }else if(id === 'glassbil'){
      wells(has('hjul') || P.kaross || P.hytt, [[48, 108, 22], [190, 108, 22]]);
      const gc = has('glass'), scoop = 'M57 19 C54 4 64 -7 74 -7 C84 -7 94 4 91 19 C88 24 84 18 80 22 C76 26 72 18 68 22 C64 25 60 23 57 19 Z', cone = 'M60 21 L88 21 L77 40 L71 40 Z';
      if(gc){ if(paper){ g.strokeStyle = '#fff'; g.lineWidth = 4.5; g.stroke(pth(cone)); } g.fillStyle = steelLin(g, 20, 40, '#eebb70', '#b97a34'); g.fill(pth(cone)); stroke(g, 'M66 21 L75 38 M74 21 L78 33 M83 21 L73 38 M75 21 L70 33', '#8a5520', 1, 0.8); g.strokeStyle = '#6b3f14'; g.lineWidth = 1.2; g.stroke(pth(cone)); } else dash(pth(cone));
      part('glass', scoop, -8, 26, () => { ['#e8302a', '#2f6fd6', '#3aa64a', '#f5c02e', '#8a5be0'].forEach((c, i) => { g.save(); g.translate(64 + i * 5, 2 + (i * 7) % 12); g.rotate(i); g.fillStyle = c; g.fillRect(-2, -0.8, 4, 1.6); g.restore(); }); g.fillStyle = 'rgba(255,255,255,.7)'; oval(g, 67, -1, 4, 2.4, -0.6); g.fill(); });
      part('kaross', 'M6 108 L6 48 Q6 38 16 38 L146 38 ' + rear, 38, 110, (c, e) => { box(g, 34, 56, 78, 28, 3); g.fillStyle = steelLin(g, 56, 84, '#3b2a22', '#7a5a44'); g.fill(); g.strokeStyle = e; g.lineWidth = 1.4; g.stroke(); [['#f7a8c4', 48], ['#fff1c9', 62], ['#8a5a30', 76], ['#a9dfa0', 90]].forEach(([q, x]) => { g.fillStyle = q; oval(g, x, 78, 6, 5.4); g.fill(); }); box(g, 30, 83, 86, 5, 2); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '900 13px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('GLASS', 110, 101); });
      part('markis', 'M32 48 L114 48 L122 62 Q115 68 108 62 Q101 68 94 62 Q87 68 80 62 Q73 68 66 62 Q59 68 52 62 Q45 68 38 62 Q31 68 24 62 Z', 46, 68, () => { g.save(); g.clip(pth('M32 48 L114 48 L122 62 Q115 68 108 62 Q101 68 94 62 Q87 68 80 62 Q73 68 66 62 Q59 68 52 62 Q45 68 38 62 Q31 68 24 62 Z')); g.fillStyle = 'rgba(255,255,255,.92)'; for(let i = 0; i < 4; i++){ g.beginPath(); g.moveTo(44 + i * 20, 46); g.lineTo(54 + i * 20, 46); g.lineTo(52 + i * 28, 70); g.lineTo(38 + i * 28, 70); g.fill(); } g.restore(); });
      part('hytt', 'M150 108 L150 54 Q150 48 156 48 L184 48 Q194 48 201 58 L212 74 Q227 78 229 90 L229 108 L216 108 A26 26 0 0 0 164 108 Z', 48, 110, (c, e) => { glass(g, 'M156 55 L184 55 Q190 55 194 61 L203 75 L156 75 Z', 55, 75, 156, 203, {seats: [161]}); stroke(g, 'M154 80 L154 104', e, 1, 0.6); handle(160, 80); });
      lamps(HEAD, 'M7 78 L12 78 L12 90 L7 90 Z'); wheels('hjul', W3);
    }else if(id === 'monster'){
      const W4 = [[52, 98, 34], [184, 98, 34]];
      part('flagga', 'M15 52 L15 6 L18 6 L18 9 L52 19 L18 30 L18 52 Z', 6, 34, () => { g.fillStyle = '#fff'; oval(g, 29, 19.5, 4.6); g.fill(); g.fillRect(26.6, 22, 5, 3); g.fillStyle = '#16181c'; oval(g, 27.4, 19.4, 1.2); g.fill(); oval(g, 30.8, 19.4, 1.2); g.fill(); });
      part('flak', 'M6 52 L70 52 L70 80 L14 80 Q6 80 6 72 Z', 50, 82, (c, e) => { g.fillStyle = 'rgba(0,0,0,.18)'; for(let x = 14; x < 66; x += 8) g.fillRect(x, 57, 2, 20); tail(g, 7, 58, 4, 11); });
      part('motor', 'M152 56 L206 58 Q224 60 227 72 L227 80 L152 80 Z', 54, 82, (c, e) => { g.fillStyle = '#e9b126'; g.beginPath(); g.moveTo(158, 78); g.quadraticCurveTo(168, 60, 196, 66); g.quadraticCurveTo(180, 67, 184, 72); g.quadraticCurveTo(170, 68, 158, 78); g.fill(); headlamp(g, 221, 70, 4, 5); [[164, 0], [174, 1], [184, 2]].forEach(([x]) => { g.fillStyle = steelLin(g, 42, 58, '#ffffff', '#6b747e'); box(g, x, 44, 6, 13, 2); g.fill(); g.strokeStyle = '#23262b'; g.lineWidth = 0.8; g.stroke(); }); });
      part('kaross', 'M70 58 L80 34 Q82 28 90 28 L122 28 Q130 28 136 36 L152 57 L152 80 L70 80 Z', 28, 82, (c, e) => { glass(g, 'M80 54 L87 36 Q88 33.6 91 33.6 L106 33.6 L106 54 Z', 33, 54, 80, 106, {seats: [90]}); glass(g, 'M111 33.6 L121 33.6 Q127 33.6 131 39 L142 54 L111 54 Z', 33, 54, 111, 142, {seats: [114]}); stroke(g, 'M108.6 32 L108.6 79', e, 1.2, 0.9); handle(92, 60); handle(130, 60); });
      part('fjadring', 'M60 82 L176 82 L176 91 L60 91 Z', 80, 92, c => { [[74, 86], [162, 86]].forEach(([x]) => { g.strokeStyle = '#e9b126'; g.lineWidth = 3; g.beginPath(); for(let i = 0; i < 7; i++) g.lineTo(x + (i % 2 ? 6 : -6), 80 + i * 4); g.stroke(); }); });
      wheels('hjul', W4);
    }else if(id === 'bat'){
      // Släpvagnen under båten finns alltid.
      g.fillStyle = paper ? 'rgba(255,255,255,.3)' : '#3c434c'; g.fillRect(24, 108, 214, 5); g.fillRect(60, 98, 6, 12); g.fillRect(150, 98, 6, 12); [[84, 118, 14], [116, 118, 14]].forEach(([x, y, r]) => { if(paper){ g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.6; oval(g, x, y, r); g.stroke(); } else { g.save(); g.translate(x, y + r); wheel(g, 0, r, {steel: true, rot}); g.restore(); } });
      part('skorsten', 'M88 26 L91 0 L112 0 L114 26 Z', 0, 26, () => { g.fillStyle = '#16181c'; g.fillRect(90.6, 0, 21.6, 5); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(90, 11, 23, 5); });
      part('flagga', 'M20 64 L20 16 L23 16 L23 18 L52 24 L23 38 L23 64 Z', 16, 44, () => { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(24, 26, 20, 3.4); });
      part('hytt', 'M68 62 L68 32 Q68 26 74 26 L134 26 Q142 26 146 34 L154 60 Z', 26, 62, () => { [[77, 14], [97, 14], [117, 18]].forEach(([x, w]) => { glass(g, `M${x} 34 L${x + w} 34 L${x + w} 47 L${x} 47 Z`, 34, 47, x, x + w); }); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(70, 28.6, 68, 2); });
      part('reling', 'M158 60 L158 40 L224 36 L224 40 L200 41.6 L200 46 L224 44.4 L224 48 L200 49.6 L200 59 L196 59 L196 50 L180 51 L180 60 L176 60 L176 51 L162 52 L162 60 Z', 36, 60);
      part('skrov', 'M8 62 L230 55 C222 86 208 101 188 104 L44 104 C22 100 12 84 8 62 Z', 54, 106, () => { g.save(); g.clip(pth('M8 62 L230 55 C222 86 208 101 188 104 L44 104 C22 100 12 84 8 62 Z')); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 69); g.lineTo(236, 62); g.lineTo(236, 67); g.lineTo(0, 74); g.fill(); g.fillStyle = 'rgba(120,30,20,.75)'; g.fillRect(0, 93, 236, 14); g.restore(); [96, 122, 148].forEach(x => { g.fillStyle = '#e9b126'; oval(g, x, 82, 6.4); g.fill(); g.fillStyle = '#22303f'; oval(g, x, 82, 4.4); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, x - 1.4, 80.6, 1.4); g.fill(); }); });
      part('livboj', ringD(52, 82, 12), 70, 94, () => { g.strokeStyle = '#fff'; g.lineWidth = 6; [0.4, 1.97, 3.54, 5.11].forEach(a => { g.beginPath(); g.arc(52, 82, 8.6, a, a + 0.6); g.stroke(); }); g.fillStyle = has('skrov') || '#1f5aa5'; oval(g, 52, 82, 5.4); g.fill(); });
    }else{
      g.fillStyle = paper ? 'rgba(255,255,255,.3)' : '#5b6470'; g.fillRect(56, 127, 124, 5);
      part('motor', 'M102 104 L134 104 L143 125 L93 125 Z', 104, 126, () => { g.fillStyle = 'rgba(0,0,0,.25)'; for(let i = 0; i < 4; i++) g.fillRect(100 + i * 10, 106, 3, 18); });
      part('fenor', 'M94 70 C76 78 64 96 62 126 L74 118 L94 108 Z M142 70 C160 78 172 96 174 126 L162 118 L142 108 Z', 68, 128, () => { stroke(g, 'M90 78 C78 86 70 98 67 114 M146 78 C158 86 166 98 169 114', '#fff', 1.8, 0.6); });
      part('kropp', 'M91 105 L91 54 C91 44 95 36 98 31 L138 31 C141 36 145 44 145 54 L145 105 Z', 28, 108, (c, e) => { const q = g.createLinearGradient(91, 0, 145, 0); q.addColorStop(0, 'rgba(0,0,0,.18)'); q.addColorStop(0.25, 'rgba(255,255,255,.45)'); q.addColorStop(0.55, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.4)'); g.fillStyle = q; g.fill(pth('M91 105 L91 54 C91 44 95 36 98 31 L138 31 C141 36 145 44 145 54 L145 105 Z')); stroke(g, 'M91 74 L145 74', e, 1, 0.5); for(let x = 97; x < 145; x += 10){ g.fillStyle = 'rgba(0,0,0,.3)'; oval(g, x, 101, 1.1); g.fill(); } });
      part('nos', 'M97 32 C101 14 110 0 118 -7 C126 0 135 14 139 32 Z', -8, 34, () => stroke(g, 'M106 26 C109 15 113 7 117 1', '#fff', 2.4, 0.7));
      part('fonster', ringD(118, 54, 13), 40, 68, () => { g.save(); g.translate(0, 0); const q = g.createRadialGradient(114, 50, 1, 118, 54, 10); q.addColorStop(0, '#d8f0ff'); q.addColorStop(0.5, '#4d7fa8'); q.addColorStop(1, '#13202c'); g.fillStyle = q; oval(g, 118, 54, 9); g.fill(); g.restore(); });
      part('dorr', 'M108 104 L108 86 Q108 78 118 78 Q128 78 128 86 L128 104 Z', 76, 106, () => { g.fillStyle = '#23262b'; oval(g, 124, 92, 1.6); g.fill(); });
    }
    g.restore();
  }

  // Saker som sitter kvar i vraken på stor nivå och ska i rätt låda innan pressen går.
  const BINS = [['dack', 'Däck', '#5b6470'], ['lek', 'Leksaker', '#e8743a'], ['el', 'El och batterier', '#2f9e4a']];
  const ITEMS = {
    dack: {bin: 'dack', name: 'ett däck'}, nalle: {bin: 'lek', name: 'en nalle'}, boll: {bin: 'lek', name: 'en boll'}, batteri: {bin: 'el', name: 'ett batteri'}, lampa: {bin: 'el', name: 'en lampa'}
  };
  function drawItem(g, k, r){
    if(k === 'dack'){ g.save(); g.translate(0, r); wheel(g, 0, r, {steel: true}); g.restore(); return; }
    if(k === 'nalle'){ const f = (x, y, a, b = a) => { const q = g.createRadialGradient(x - a * 0.3, y - b * 0.4, 1, x, y, a * 1.1); q.addColorStop(0, '#d9a066'); q.addColorStop(1, '#8f5a2a'); g.fillStyle = q; oval(g, x, y, a, b); g.fill(); g.strokeStyle = "#4d2c10"; g.lineWidth = r * 0.05; g.stroke(); }; [-1, 1].forEach(s => { f(s * r * 0.55, r * 0.75, r * 0.3, r * 0.26); f(s * r * 0.66, r * 0.2, r * 0.24, r * 0.36); f(s * r * 0.42, -r * 0.78, r * 0.22); }); f(0, r * 0.35, r * 0.58, r * 0.56); f(0, -r * 0.4, r * 0.56, r * 0.5); g.fillStyle = '#f0d3a8'; oval(g, 0, -r * 0.22, r * 0.25, r * 0.2); g.fill(); g.fillStyle = '#1b1210'; [-1, 1].forEach(s => { oval(g, s * r * 0.2, -r * 0.46, r * 0.07); g.fill(); }); oval(g, 0, -r * 0.3, r * 0.09, r * 0.06); g.fill(); return; }
    if(k === 'boll'){ ['#e8302a', '#ffffff', '#2f6fd6', '#ffffff', '#f5c02e', '#ffffff'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, i * Math.PI / 3, (i + 1) * Math.PI / 3); g.fill(); }); const q = g.createRadialGradient(-r * 0.35, -r * 0.4, 1, 0, 0, r); q.addColorStop(0, 'rgba(255,255,255,.8)'); q.addColorStop(0.4, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = q; oval(g, 0, 0, r); g.fill(); g.strokeStyle = '#23262b'; g.lineWidth = r * 0.06; g.stroke(); return; }
    if(k === 'batteri'){ box(g, -r * 0.95, -r * 0.55, r * 1.9, r * 1.3, r * 0.12); g.fillStyle = steelLin(g, -r * 0.55, r * 0.75, '#4b535d', '#15181c'); g.fill(); g.strokeStyle = '#0b0d10'; g.lineWidth = r * 0.06; g.stroke(); g.fillStyle = '#f5c02e'; g.fillRect(-r * 0.9, -r * 0.1, r * 1.8, r * 0.5); [[-0.55, '#e8302a'], [0.55, '#2f6fd6']].forEach(([x, c]) => { g.fillStyle = c; g.fillRect(x * r - r * 0.17, -r * 0.8, r * 0.34, r * 0.27); }); g.fillStyle = '#16181c'; g.beginPath(); [[0.1, -0.08], [-0.2, 0.18], [0, 0.18], [-0.1, 0.38], [0.2, 0.1], [0, 0.1]].forEach(([x, y]) => g.lineTo(x * r, y * r)); g.fill(); return; }
    const q = g.createRadialGradient(-r * 0.2, -r * 0.5, 1, 0, -r * 0.25, r * 0.75); q.addColorStop(0, '#ffffff'); q.addColorStop(0.6, '#ffeeb0'); q.addColorStop(1, '#e6b84a'); g.fillStyle = q; g.beginPath(); g.arc(0, -r * 0.25, r * 0.7, Math.PI * 0.8, Math.PI * 0.2); g.lineTo(r * 0.28, r * 0.5); g.lineTo(-r * 0.28, r * 0.5); g.closePath(); g.fill(); g.strokeStyle = '#7a5a1a'; g.lineWidth = r * 0.06; g.stroke(); g.fillStyle = '#8b939d'; box(g, -r * 0.3, r * 0.5, r * 0.6, r * 0.42, r * 0.08); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-r * 0.15, r * 0.4); g.lineTo(-r * 0.12, -r * 0.2); g.lineTo(0, 0); g.lineTo(r * 0.12, -r * 0.2); g.lineTo(r * 0.15, r * 0.4); g.stroke();
  }
  // Skrotkatten. pose: sitt, gå, ät eller sov. dir = 1 åt höger. Origo: mitten under tassarna.
  function drawCat(g, pose, t, dir){
    const c = '#e08a3a', dk = '#a85a1c', lt = '#fbe3c4', ln = '#4a2408'; g.save(); g.scale(dir || 1, 1); g.lineJoin = g.lineCap = 'round'; const el = (x, y, a, b, q, r) => { g.fillStyle = q; oval(g, x, y, a, b, r); g.fill(); g.strokeStyle = ln; g.lineWidth = 1.3; g.stroke(); }, blink = (t % 3.4) < 0.14, wag = Math.sin(t * 3) * 6;
    const head = (x, y, shut) => { [-1, 1].forEach(s => { g.fillStyle = c; g.beginPath(); g.moveTo(x + s * 3, y - 8); g.lineTo(x + s * 10, y - 17); g.lineTo(x + s * 11.5, y - 4); g.closePath(); g.fill(); g.strokeStyle = ln; g.lineWidth = 1.3; g.stroke(); g.fillStyle = '#f2a9a0'; g.beginPath(); g.moveTo(x + s * 6, y - 8); g.lineTo(x + s * 9.4, y - 13.4); g.lineTo(x + s * 10, y - 6); g.fill(); }); el(x, y, 12.5, 10.5, c); g.strokeStyle = dk; g.lineWidth = 2; [-4, 0, 4].forEach(d => { g.beginPath(); g.moveTo(x + d, y - 9.6); g.lineTo(x + d * 0.8, y - 5.6); g.stroke(); }); g.fillStyle = lt; oval(g, x, y + 4.4, 6.4, 4.4); g.fill();
      if(shut || blink){ g.strokeStyle = ln; g.lineWidth = 1.5; [-1, 1].forEach(s => { g.beginPath(); g.arc(x + s * 5, y - 1.6, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }); } else [-1, 1].forEach(s => { g.fillStyle = '#d6f08a'; oval(g, x + s * 5, y - 1, 3, 3.4); g.fill(); g.strokeStyle = ln; g.lineWidth = 0.8; g.stroke(); g.fillStyle = '#16181c'; oval(g, x + s * 5, y - 1, 1.2, 2.8); g.fill(); g.fillStyle = '#fff'; oval(g, x + s * 5 - 0.8, y - 2.2, 0.8); g.fill(); });
      g.fillStyle = '#e0625a'; g.beginPath(); g.moveTo(x - 1.8, y + 2.4); g.lineTo(x + 1.8, y + 2.4); g.lineTo(x, y + 4.4); g.fill(); g.strokeStyle = ln; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x - 3, y + 6.2); g.quadraticCurveTo(x - 1.4, y + 7.4, x, y + 4.6); g.quadraticCurveTo(x + 1.4, y + 7.4, x + 3, y + 6.2); g.stroke(); g.lineWidth = 0.6; [-1, 1].forEach(s => [0, 2.4].forEach(d => { g.beginPath(); g.moveTo(x + s * 6, y + 3.4 + d); g.lineTo(x + s * 16, y + 2 + d * 1.6); g.stroke(); })); };
    const tailC = (d) => { stroke2(d, ln, 7.4); stroke2(d, c, 5); }; function stroke2(d, col, w){ g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(d[0], d[1]); g.bezierCurveTo(d[2], d[3], d[4], d[5], d[6], d[7]); g.stroke(); }
    if(pose === 'sitt'){ tailC([-9, -5, -26, -4, -26, -14, -22 + wag * 0.5, -24]); el(0, -14, 12, 14, c); g.strokeStyle = dk; g.lineWidth = 2; [-18, -13].forEach(y => { g.beginPath(); g.moveTo(-11.4, y); g.lineTo(-6, y + 1); g.moveTo(11.4, y); g.lineTo(6, y + 1); g.stroke(); }); g.fillStyle = lt; oval(g, 0, -13, 6, 9); g.fill(); [-1, 1].forEach(s => el(s * 5, -2.6, 4.6, 3, lt)); head(0, -33); }
    else if(pose === 'sov'){ el(0, -8, 20, 9, c); g.strokeStyle = dk; g.lineWidth = 2; [-6, 0, 6].forEach(x => { g.beginPath(); g.moveTo(x, -16.4); g.lineTo(x + 1, -11); g.stroke(); }); tailC([-17, -6, -22, 2, -4, 2, 6, -2]); g.save(); g.translate(13, -9); g.scale(0.85, 0.85); head(0, 0, true); g.restore(); }
    else{ const s = pose === 'gå' ? Math.sin(t * 16) * 5 : 0; tailC([-17, -17, -28, -20, -27, -30, -22 + wag * 0.4, -36]); [[-13, s], [-8, -s], [9, -s], [14, s]].forEach(([x, d]) => { g.strokeStyle = ln; g.lineWidth = 6.6; g.beginPath(); g.moveTo(x, -10); g.lineTo(x + d, -2); g.stroke(); g.strokeStyle = c; g.lineWidth = 4.2; g.stroke(); }); el(0, -15, 19, 9, c); g.strokeStyle = dk; g.lineWidth = 2.2; [-8, -2, 4].forEach(x => { g.beginPath(); g.moveTo(x, -23); g.lineTo(x + 1, -17); g.stroke(); }); pose === 'ät' ? head(23, -9 + Math.sin(t * 12) * 1.4) : head(20, -25); }
    g.restore();
  }
  function drawFish(g, eaten){ g.fillStyle = '#7fb4d8'; g.strokeStyle = '#1d4a6b'; g.lineWidth = 1.4; if(eaten < 0.55){ oval(g, 0, 0, 13, 6.4); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, 1, -2.4, 8, 1.6); g.fill(); } else { g.strokeStyle = '#f2f4f5'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-10, 0); g.lineTo(8, 0); [-5, 0, 5].forEach(x => { g.moveTo(x, -4); g.lineTo(x, 4); }); g.stroke(); g.strokeStyle = '#1d4a6b'; g.lineWidth = 1.4; } g.fillStyle = '#7fb4d8'; g.beginPath(); g.moveTo(-11, 0); g.lineTo(-20, -6); g.lineTo(-18, 0); g.lineTo(-20, 6); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#7fb4d8'; oval(g, 9, 0, 6, 5.6); g.fill(); g.stroke(); g.fillStyle = '#16181c'; oval(g, 10.6, -1.4, 1.3); g.fill(); }
  // Färgklick för uppdrag med bara färg: en blank lackklick.
  function drawSwatch(g, col){
    const c = COLORS[col].hex, gr = g.createRadialGradient(28, 12, 2, 36, 20, 28);
    gr.addColorStop(0, mix(c, 0.6)); gr.addColorStop(0.5, c); gr.addColorStop(1, mix(c, -0.45));
    g.fillStyle = gr; g.strokeStyle = edge(c); g.lineWidth = 1.5;
    g.beginPath(); g.ellipse(36, 20, 26, 15, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(27, 13, 8, 3.5, -0.4, 0, Math.PI * 2); g.fill();
  }

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let built = parseInt(store.get('byggda-' + (big ? 'big' : 'small')) || '0', 10) || 0;
    // Bygget: vilken ritning, dess delar (fyra på liten nivå, sex på stor) och albumet med allt som är byggt.
    let build = 'bil', lastBuild = null, partsUsed = [], album = [];
    try{ album = JSON.parse(store.get('album') || '[]'); if(!Array.isArray(album)) album = []; }catch(e){ album = []; } album = album.filter(a => a && BUILDS[a.b] && a.p);
    const setBuild = id => { build = id; partsUsed = BUILDS[id].parts.slice(0, big ? 6 : 4).map(p => ({k: p[0], def: p[1], at: [p[2], p[3]]})); };
    setBuild('bil');

    if(!document.getElementById('bs-css')){ const s = document.createElement('style'); s.id = 'bs-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'bs';
    el.innerHTML = `<div class="bs-top"><div class="bs-title">Bilskroten</div>
        <div class="bs-task" aria-live="polite"><canvas width="144" height="80"></canvas><div class="bs-ttext"></div></div>
        <button type="button" class="bs-built"></button></div>
      <div class="bs-area"><canvas aria-label="Bilskrot med kran, vrak och kross"></canvas><div class="bs-say" aria-live="polite"></div>
        <button type="button" class="bs-btn">⬇ Lyft</button><button type="button" class="bs-fish">🐟 Ge fisk</button></div>
      <div class="bs-end" role="dialog" aria-live="polite"><div class="bs-big"></div><div class="row"><button type="button" class="bs-plain" data-k="album">Mina byggen</button><button type="button" data-k="more">Bygg något nytt</button></div></div>
      <div class="bs-ov bs-choose" role="dialog" aria-label="Välj ritning"><h2>Vad ska vi bygga?</h2><div class="bs-cards"></div></div>
      <div class="bs-ov bs-alb" role="dialog" aria-label="Mina byggen"><h2>Mina byggen</h2><div class="bs-album"></div><button type="button" class="bs-plain">Tillbaka</button></div>
      <div class="bs-ov bs-sort" role="dialog" aria-label="Sortera"><h2></h2><canvas class="bs-item" width="300" height="300"></canvas><div class="bs-bins"></div></div>`;
    root.append(el);
    const cv = el.querySelector('.bs-area canvas'), area = el.querySelector('.bs-area');
    let g = cv.getContext('2d');
    const tcv = el.querySelector('.bs-task canvas'), tg = tcv.getContext('2d'), ttext = el.querySelector('.bs-ttext');
    const btn = el.querySelector('.bs-btn'), sayEl = el.querySelector('.bs-say'), builtEl = el.querySelector('.bs-built'), endEl = el.querySelector('.bs-end'), fishBtn = el.querySelector('.bs-fish'), chooseEl = el.querySelector('.bs-choose'), albEl = el.querySelector('.bs-alb'), sortEl = el.querySelector('.bs-sort');

    // ---------- Ljud ----------
    let ac = null, motor = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    function tone(freqs, vol, type, gap, dur){
      const a = actx(); if(!a) return;
      freqs.forEach((f, i) => { const o = a.createOscillator(), gg = a.createGain(), t = a.currentTime + i * (gap || 0.08);
        o.type = type || 'sine'; o.frequency.value = f; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02); gg.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.2));
        o.connect(gg).connect(a.destination); o.start(t); o.stop(t + (dur || 0.2) + 0.02); });
    }
    function crunch(){
      const a = actx(); if(!a) return;
      const n = a.sampleRate * 0.6, buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
      for(let i = 0; i < n; i++){ const k = i / n; d[i] = (Math.random() * 2 - 1) * (1 - k) * (0.6 + 0.4 * Math.sin(k * 60)); }
      const s = a.createBufferSource(), f = a.createBiquadFilter(), gg = a.createGain(); f.type = 'lowpass'; f.frequency.value = 900; gg.gain.value = 0.35;
      s.buffer = buf; s.connect(f).connect(gg).connect(a.destination); s.start();
      tone([70, 55], 0.25, 'square', 0.12, 0.25);
    }
    function motorHum(on){
      const a = actx(); if(!a) return;
      if(on && !motor){ const o = a.createOscillator(), gg = a.createGain(); o.type = 'sawtooth'; o.frequency.value = 62; gg.gain.value = 0.0001; gg.gain.exponentialRampToValueAtTime(0.04, a.currentTime + 0.1); o.connect(gg).connect(a.destination); o.start(); motor = {o, gg}; }
      if(!on && motor){ const m = motor; motor = null; try{ m.gg.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.12); m.o.stop(a.currentTime + 0.15); }catch(e){} }
    }
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    let sayTimer = null;
    const say = (t, ms) => { sayEl.textContent = t; sayEl.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => sayEl.classList.remove('on'), ms || 2200); };
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };

    // ---------- Läge ----------
    let uid = 0;
    let sinceGold = 0;
    // Nytt vrak. Ungefär vart tolfte är ett guldvrak, som passar till vilken del som helst. På stor nivå sitter det
    // ibland något kvar som ska sorteras.
    function newWreck(type, col, first){
      const gold = !first && !type && ++sinceGold > 3 && !cols.flat().some(w => w.col === 'guld') && (Math.random() < 0.09 || sinceGold > 14); if(gold) sinceGold = 0;
      type = type || (Math.random() < 0.55 ? rnd(COMMON) : rnd(RARE)); if(gold) type = rnd(['bil', 'lastbil', 'traktor', 'badkar', 'cykel']);
      return {id: ++uid, type, col: gold ? 'guld' : TYPES[type].fix || col || rnd(PAINTS), seed: Math.floor(Math.random() * 8), item: big && !gold && Math.random() < 0.4 ? rnd(Object.keys(ITEMS)) : null, x: 0, y: GROUND, vy: 0, fx: null};
    }
    let cols = [], crane = {x: 300, tx: 300, y: REST, a: 0, va: 0, vx: 0}, mode = 'idle', carry = null, flying = [], drops = [];
    let task = null, parts = {}, partIdx = 0, need = 0, press = 0, inCrusher = null, finishing = null, hintT = 0, hintOn = null, clock = 0;
    const CAP = big ? 2 : 1;
    function stackY(ci, upTo){ let y = GROUND; for(let i = 0; i < upTo; i++) y -= TYPES[cols[ci][i].type].h + 2; return y; }
    function settle(){ cols.forEach((st, ci) => st.forEach((w, i) => { if(!w.fall && !w.fly){ w.x = COLS[ci] - TYPES[w.type].w / 2; w.y = stackY(ci, i); } })); }
    function fillPile(){
      cols = COLS.map(() => []);
      const n = big ? 7 : 4;
      for(let i = 0; i < n; i++){ const ci = big ? (i < 4 ? i : i - 4) : i; cols[ci].push(newWreck(null, null, true)); }
      settle();
    }
    const allWrecks = () => cols.flat();
    const matches = (w, r) => w.col === 'guld' || (!r.col || w.col === r.col) && (!r.type || w.type === r.type || (r.type === 'bil' && w.type === 'taxi'));
    function reqText(r, n){
      const C = r.col && COLORS[r.col], T = r.type && TYPES[r.type];
      if(C && T) return n === 1 ? (T.ett ? `ett ${C.neut} ${T.sg}` : `en ${C.adj} ${T.sg}`) : `två ${C.pl} ${T.pl}`;
      if(T) return n === 1 ? `${T.ett ? 'ett' : 'en'} ${T.sg}` : `två ${T.pl}`;
      return n === 1 ? `ett ${C.neut} vrak` : `två ${C.pl} vrak`;
    }
    const describe = w => TYPES[w.type].fix ? `en ${TYPES[w.type].sg}` : reqText({col: w.col, type: w.type}, 1);
    // Nytt uppdrag: utgå från ett vrak som finns i högen, så att det alltid går att lösa.
    function newTask(){
      const part = partsUsed[partIdx], ws = allWrecks().filter(w => w.col !== 'guld');
      const pickW = rnd(ws); let r;
      if(!big) r = Math.random() < 0.5 ? {col: pickW.col} : {type: pickW.type};
      else { const k = Math.random(); r = k < 0.45 ? {col: pickW.col, type: pickW.type} : k < 0.7 ? {col: pickW.col} : {type: pickW.type}; }
      if(r.type && TYPES[r.type].fix) delete r.col;
      let n = 1;
      if(big && Math.random() < 0.35 && ws.filter(w => matches(w, r)).length >= 2) n = 2;
      task = {part, r, n, done: 0}; hintT = 0; hintOn = null;
      paintTask(true); maybeCat();
    }
    function paintTask(read){
      const r = task.r, left = task.n - task.done;
      ttext.innerHTML = `För att bygga <b>${task.part.def}</b> behöver du <b>${reqText(r, task.n)}</b>!` + (task.n > 1 ? ` (${task.done} av ${task.n})` : '');
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, tcv.width, tcv.height);
      if(r.type){ const T = TYPES[r.type], k = Math.min(130 / T.w, 70 / T.h); tg.setTransform(k, 0, 0, k, (144 - T.w * k) / 2, 76); drawVehicle(tg, r.type, r.col || TYPES[r.type].fix || 'vit', false, 0);
        if(!r.col && !TYPES[r.type].fix){ tg.setTransform(1, 0, 0, 1, 0, 0); tg.fillStyle = '#1D2842'; tg.font = 'bold 26px system-ui,sans-serif'; tg.textAlign = 'center'; tg.fillText('?', 124, 30); } }
      else { tg.setTransform(2, 0, 0, 2, 0, 0); drawSwatch(tg, r.col); }
      if(read) speak(`För att bygga ${task.part.def} behöver du ${reqText(r, task.n)}`);
      paintBuilt();
    }

    const paintBuilt = () => { builtEl.textContent = `🏆 ${built} byggda`; };

    // ---------- Kranen ----------
    function underMagnet(){
      const mx = crane.x + Math.sin(crane.a) * (crane.y - RAIL);
      let best = -1, bd = 70;
      COLS.forEach((x, ci) => { const d = Math.abs(x - mx); if(d < bd){ bd = d; best = ci; } });
      return best;
    }
    function act(){
      if(!task || finishing || mode === 'lower' || mode === 'raise' || inCrusher || overlay()) return;
      if(!carry && cat && cat.st === 'sitt' && underMagnet() >= 0 && cols[underMagnet()].includes(cat.w)){
        tone([620, 880, 700], 0.09, 'triangle', 0.09); hintT = 0; say('Mjau! Katten sitter där. Ge den en fisk! 🐟', 3200); speak('Mjau! Katten sitter där. Locka den med en fisk!'); fishBtn.focus({preventScroll: true}); return;
      }
      if(!carry){ mode = 'lower'; tone([180, 140], 0.06, 'square', 0.05); }
      else release();
      hintT = 0;
    }
    function release(){
      const w = carry; carry = null; mode = 'idle';
      const mx = crane.x;
      if(mx > CR.in0 + 10 && mx < CR.in1 - 10){
        // Ned i krossen.
        w.fall = true; w.vy = 0; w.target = 'crusher'; inCrusher = w; tone([300, 200], 0.06, 'triangle', 0.06);
      }else{
        // Tillbaka i högen: närmaste plats med utrymme.
        let ci = -1, bd = 1e9; COLS.forEach((x, i) => { if(cols[i].length < CAP){ const d = Math.abs(x - mx); if(d < bd){ bd = d; ci = i; } } });
        cols[ci].push(w); w.fall = true; w.vy = 0; w.tx = COLS[ci] - TYPES[w.type].w / 2; w.target = 'pile';
      }
      drops.push(w); paintBtn();
    }
    // Knappen uppdateras bara när text eller läge ändras (paintBtn anropas ofta).
    function paintBtn(){
      const pr = !!job, txt = pr ? '🔴 HÅLL IN!' : carry ? '⬆ Släpp' : '⬇ Lyft', dis = !pr && (mode === 'lower' || mode === 'raise' || !!inCrusher || !!finishing || !task);
      if(btn.classList.contains('press') !== pr) btn.classList.toggle('press', pr);
      if(btn.classList.contains('hold') !== (pr && holding)) btn.classList.toggle('hold', pr && holding);
      const fs = !!(cat && cat.st === 'sitt'); if(fishBtn.classList.contains('on') !== fs) fishBtn.classList.toggle('on', fs);
      if(btn.textContent !== txt) btn.textContent = txt;
      if(btn.disabled !== dis) btn.disabled = dis;
    }

    // ---------- Krossen ----------
    // Rätt vrak pressas ihop så länge den röda knappen hålls in. Släpper man stannar pressen där den är.
    let job = null, holding = false, presses = 0, jobEnd = 0;
    function stepPress(dt){
      if(!job) return; const cx = (CR.in0 + CR.in1) / 2;
      if(!holding){ hintT = 0; job.idle = (job.idle || 0) + dt; if(job.idle > 7){ job.idle = 0; say('Håll in den röda knappen!', 2600); speak('Håll in den röda knappen!'); } return; }
      job.idle = 0; job.t += dt; const k = Math.min(1, job.t / job.dur); press = k; job.w.squash = Math.max(0, (k - 0.12) / 0.88);
      if(k > 0.15 && Math.floor(k * 5) > job.snap){ job.snap = Math.floor(k * 5); tone([90 - job.snap * 6, 60], 0.16, 'square', 0.05, 0.12); spark(cx + R1() * 130, 545, 7); dust(cx, 560, 2); shake = calm ? 0 : 2.5; }
      if(k >= 1) crushed(job.w);
    }
    function crushed(w){
      const cx = (CR.in0 + CR.in1) / 2, col = COLORS[w.col].hex; job = null; holding = false; presses++; jobEnd = performance.now(); crunch(); for(let i = 0; i < 3; i++) spark(cx + (i - 1) * 60, 540, 10); shards(cx, 545, col); smoke(cx, 455, 7); shake = calm ? 0 : 5;
      say(w.col === 'guld' ? '✨ En gulddel!' : rnd(['Krasch!', 'Mums för krossen!', 'Perfekt!']), 1400); let t = 0;
      flying.push({anim: dt => { t += dt; return t > 0.3; }, done: () => {
        task.done++; const tgt = partPos(task.part.k);
        flying.push(cubeFly(col, cx, 560, tgt[0], tgt[1], () => {
          tone([659, 880, 1175], 0.1, 'sine', 0.08);
          if(col === GOLD) for(let i = 0; i < 3; i++) spark(tgt[0], tgt[1], 8);
          if(task.done >= task.n){ parts[task.part.k] = task.gold || col === GOLD ? GOLD : col; partIdx++; if(partIdx >= partsUsed.length) finish(); else later(newTask, 700); }
          else { if(col === GOLD) task.gold = true; paintTask(false); say(`Bra! En till: ${reqText(task.r, 1)}`); }
        }));
        inCrusher = null; press = 0; refill(); paintBtn();
      }});
      paintBtn();
    }
    // Stor nivå: något sitter kvar i vraket och ska i rätt låda först. Dra det dit eller tryck på lådan.
    let sorting = null; const itemCv = sortEl.querySelector('.bs-item');
    BINS.forEach(([id, name, col]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'bs-bin'; b.style.backgroundColor = col; b.dataset.b = id; const c = document.createElement('canvas'); c.width = 220; c.height = 128; const q = c.getContext('2d'); Object.keys(ITEMS).filter(k => ITEMS[k].bin === id).forEach((k, i, a) => { q.save(); q.translate(110 + (i - (a.length - 1) / 2) * 96, 66); drawItem(q, k, 40); q.restore(); }); const sp = document.createElement('span'); sp.textContent = name; b.append(c, sp); b.addEventListener('click', () => putIn(id)); sortEl.querySelector('.bs-bins').append(b); });
    function openSort(w, go){
      sorting = {w, go}; const it = ITEMS[w.item], q = itemCv.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 300, 300); q.translate(150, 150); drawItem(q, w.item, 115); itemCv.style.transform = ''; itemCv.setAttribute('role', 'img'); itemCv.setAttribute('aria-label', it.name);
      const txt = `Stopp! Det sitter ${it.name} kvar. Vilken låda?`; sortEl.querySelector('h2').textContent = txt; sortEl.classList.add('on'); speak(txt); tone([520, 390], 0.09, 'triangle', 0.12);
    }
    function putIn(id){
      if(!sorting) return; const it = ITEMS[sorting.w.item], b = BINS.find(x => x[0] === it.bin), el2 = sortEl.querySelector(`[data-b="${it.bin}"]`);
      if(id !== it.bin){ tone([260, 196], 0.08, 'square', 0.12); itemCv.style.transform = ''; itemCv.classList.remove('no'); void itemCv.offsetWidth; itemCv.classList.add('no'); speak(`Nästan! Prova lådan för ${b[1].toLowerCase()}.`); el2.classList.add('ok'); later(() => el2.classList.remove('ok'), 1500); return; }
      const s2 = sorting; sorting = null; s2.w.item = null; el2.classList.add('ok'); tone([659, 880, 1175], 0.1, 'sine', 0.08); const r = el2.getBoundingClientRect(), c = sortEl.getBoundingClientRect(), k = sortEl.clientWidth / (c.width || 1), o = itemCv; o.style.transition = 'transform .35s'; o.style.transform = `translate(${((r.left + r.width / 2) - (c.left + c.width / 2)) * k}px, ${(r.top - c.top) * k - o.offsetTop - 30}px) scale(.35)`;
      later(() => { o.style.transition = ''; o.style.transform = ''; el2.classList.remove('ok'); sortEl.classList.remove('on'); s2.go(); }, 520);
    }
    { let from = null; const zoom = () => sortEl.clientWidth / (sortEl.getBoundingClientRect().width || 1);
      itemCv.addEventListener('pointerdown', e => { if(!sorting) return; e.preventDefault(); from = [e.clientX, e.clientY]; try{ itemCv.setPointerCapture(e.pointerId); }catch(x){} });
      itemCv.addEventListener('pointermove', e => { if(from) itemCv.style.transform = `translate(${(e.clientX - from[0]) * zoom()}px, ${(e.clientY - from[1]) * zoom()}px)`; });
      const drop = e => { if(!from) return; from = null; const hit = [...sortEl.querySelectorAll('.bs-bin')].find(b => { const r = b.getBoundingClientRect(); return e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 30 && e.clientY < r.bottom + 20; }); if(hit && e.type === 'pointerup') putIn(hit.dataset.b); else itemCv.style.transform = ''; };
      itemCv.addEventListener('pointerup', drop); itemCv.addEventListener('pointercancel', drop); }
    function judge(w){
      if(matches(w, task.r)){
        const go = () => { job = {w, t: 0, snap: 0, dur: big ? 1.5 : 1.1}; hintT = 0; paintBtn(); say('Håll in den röda knappen!', 2600); if(presses < 2) speak('Håll in den röda knappen!'); };
        if(w.col === 'guld'){ tone([784, 988, 1319, 1568], 0.1, 'sine', 0.09); }
        if(w.item) openSort(w, go); else go();
      }else{
        // Fel vrak: krossen säger nej tack och vraket åker tillbaka.
        tone([260, 196], 0.08, 'square', 0.12);
        const msg = `Det där var ${describe(w)}. ${task.part.def[0].toUpperCase() + task.part.def.slice(1)} behöver ${reqText(task.r, 1)}!`;
        say(msg, 3000); speak(msg);
        let ci = -1, bd = 1e9; COLS.forEach((x, i) => { if(cols[i].length < CAP){ const d = Math.abs(x - 600); if(d < bd){ bd = d; ci = i; } } });
        cols[ci].push(w);
        const sx = w.x, sy = w.y, tx = COLS[ci] - TYPES[w.type].w / 2, ty = stackY(ci, cols[ci].length - 1);
        let t = 0; w.fly = true;
        flying.push({anim: dt => { t += dt; const k = Math.min(1, t / 0.9); w.x = sx + (tx - sx) * k; w.y = sy + (ty - sy) * k - Math.sin(k * Math.PI) * 220; return k >= 1; },
          done: () => { w.fly = false; inCrusher = null; settle(); paintBtn(); }});
      }
    }
    function cubeFly(col, sx, sy, tx, ty, done){
      let t = 0; const c = {col, x: sx, y: sy};
      cubes.push(c);
      return {anim: dt => { t += dt; const k = Math.min(1, t / 0.9); c.x = sx + (tx - sx) * k; c.y = sy + (ty - sy) * k - Math.sin(k * Math.PI) * 160; c.s = 1 - k * 0.5; return k >= 1; },
        done: () => { cubes.splice(cubes.indexOf(c), 1); done(); }};
    }
    let cubes = [], bits = [], shake = 0;
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const R1 = () => Math.random() - 0.5;
    const puff = o => { bits.push(o); if(bits.length > 200) bits.shift(); };
    const dust = (x, y, n) => { for(let i = 0; i < n; i++) puff({k: 'puff', x: x + R1() * 110, y: y - 4, vx: R1() * 90, vy: -12 - Math.random() * 28, r: 7 + Math.random() * 9, c: '196,170,130', t: 0, life: 0.8 + Math.random() * 0.4}); };
    const smoke = (x, y, n) => { for(let i = 0; i < n; i++) puff({k: 'puff', x: x + R1() * 130, y, vx: R1() * 24, vy: -40 - Math.random() * 50, r: 10 + Math.random() * 10, c: '120,124,130', t: 0, life: 1.1 + Math.random() * 0.5}); };
    const spark = (x, y, n) => { for(let i = 0; i < n; i++) puff({k: 'spark', x: x + R1() * 30, y, vx: R1() * 420, vy: -60 - Math.random() * 220, t: 0, life: 0.35 + Math.random() * 0.3}); };
    const shards = (x, y, col) => { for(let i = 0; i < 16; i++) puff({k: 'shard', x: x + R1() * 120, y, vx: R1() * 300, vy: -160 - Math.random() * 240, a: Math.random() * 6, va: R1() * 14, s: 4 + Math.random() * 6, c: [col, mix(col, 0.4), '#c9d3dc', '#2b2f35'][i % 4], t: 0, life: 0.9 + Math.random() * 0.4}); };
    function stepBits(dt){ shake = shake > 0.3 ? shake * Math.pow(0.004, dt) : 0; if(!bits.length) return;
      bits.forEach(b => { b.t += dt; if(b.k !== 'puff') b.vy += 700 * dt; else { b.vx *= 0.97; b.vy *= 0.98; } b.x += b.vx * dt; b.y += b.vy * dt; if(b.va) b.a += b.va * dt; }); bits = bits.filter(b => b.t < b.life); }
    function drawBits(){ bits.forEach(b => { const k = b.t / b.life; if(b.k === 'puff'){ g.fillStyle = `rgba(${b.c},${0.42 * (1 - k)})`; oval(g, b.x, b.y, b.r * (0.7 + k * 1.3)); g.fill(); }
        else if(b.k === 'spark'){ g.globalAlpha = 1 - k; g.strokeStyle = k < 0.4 ? '#fff6c8' : '#ffa42e'; g.lineWidth = 2; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x - b.vx * 0.03, b.y - b.vy * 0.03); g.stroke(); g.globalAlpha = 1; }
        else { g.globalAlpha = Math.min(1, (1 - k) * 2); g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c; g.beginPath(); g.moveTo(-b.s, -b.s * 0.4); g.lineTo(b.s * 0.8, -b.s * 0.6); g.lineTo(b.s, b.s * 0.5); g.lineTo(-b.s * 0.5, b.s * 0.6); g.fill(); g.restore(); g.globalAlpha = 1; } }); }

    // Fyll på högen: nya vrak faller ned där det finns plats.
    function refill(){
      later(() => {
        const n = big ? 7 : 4;
        while(allWrecks().length < n){
          const ci = cols.findIndex(st => st.length < CAP); if(ci < 0) break;
          const w = newWreck(); cols[ci].push(w); w.x = COLS[ci] - TYPES[w.type].w / 2; w.y = -40; w.fall = true; w.vy = 0; w.target = 'pile'; w.tx = w.x; drops.push(w);
        }
      }, 900);
    }
    // ---------- Katten: sitter ibland på ett vrak och flyttar sig för en fisk ----------
    let cat = null, catCount = 0; const NAP = {x: 712, y: GROUND - 55}, BOWL = {x: 664, y: GROUND + 40};
    function maybeCat(force){
      if(cat || (!force && (presses < 1 || (Math.random() > 0.3 && !(catCount === 0 && presses >= 3))))) return;
      const ok = cols.filter(st => st.length >= CAP && st.every(w => !w.fall && !w.fly) && st[st.length - 1].type !== 'cykel'); if(!ok.length) return;
      const st = rnd(ok), w = st[st.length - 1]; catCount++; cat = {st: 'sitt', w, x: w.x + TYPES[w.type].w * 0.62, y: w.y - TYPES[w.type].h + 2, t: 0, fish: null}; tone([620, 880, 700], 0.07, 'triangle', 0.09);
    }
    function giveFish(){ if(!cat || cat.st !== 'sitt') return; hintT = 0; tone([400, 300, 260], 0.08, 'sine', 0.07); cat.st = 'hopp'; cat.t = -0.45; cat.fish = {e: 0}; cat.from = {x: cat.x, y: cat.y}; cat.to = {x: BOWL.x - 34, y: BOWL.y}; cat.next = 'ät'; cat.dur = Math.max(0.6, Math.abs(cat.to.x - cat.x) / 330); cat.w = null; say('Mums, fisk! 🐱', 1600); paintBtn(); }
    function stepCat(dt){
      if(!cat) return; cat.t += dt;
      if(cat.st === 'sitt'){ if(!cols.some(st => st.includes(cat.w))){ cat = null; paintBtn(); } }
      else if(cat.st === 'hopp'){ const k = Math.max(0, Math.min(1, cat.t / cat.dur)); cat.x = cat.from.x + (cat.to.x - cat.from.x) * k; cat.y = cat.from.y + (cat.to.y - cat.from.y) * k - Math.sin(k * Math.PI) * 60; if(k >= 1){ cat.st = cat.next; cat.t = 0; } }
      else if(cat.st === 'ät'){ cat.fish.e = Math.min(1, cat.t / 2.6); if(cat.t > 3){ cat.fish = null; cat.st = 'hopp'; cat.t = 0; cat.from = {x: cat.x, y: cat.y}; cat.to = {x: NAP.x, y: NAP.y}; cat.dur = 0.7; cat.next = 'sov'; tone([740, 880], 0.05, 'sine', 0.12); } }
      else if(cat.st === 'sov' && cat.t > 24){ cat.st = 'hopp'; cat.t = 0; cat.from = {x: cat.x, y: cat.y}; cat.to = {x: 690, y: 478}; cat.dur = 0.8; cat.next = 'borta'; }
      else if(cat.st === 'borta') cat = null;
    }
    function drawCatScene(){
      if(!cat) return; if(cat.fish){ const k = Math.min(1, (cat.t + 0.45) / 0.45), q = cat.st === 'ät' ? 1 : k; g.save(); g.translate(BOWL.x, BOWL.y - 4 - (1 - q) * 190); g.rotate((1 - q) * 5); drawFish(g, cat.fish.e); g.restore(); }
      g.save(); g.translate(cat.x, cat.y); g.scale(1.12, 1.12); const st = cat.st === 'hopp' ? (cat.t < 0 ? 'sitt' : 'gå') : cat.st; drawCat(g, st === 'borta' ? 'gå' : st, clock, cat.st === 'hopp' && cat.to.x < cat.from.x ? -1 : 1); g.restore();
      if(cat.st === 'sov'){ g.fillStyle = '#fff'; g.strokeStyle = 'rgba(29,40,66,.7)'; g.lineWidth = 2.4; for(let i = 0; i < 2; i++){ const p = (clock * 0.5 + i * 0.5) % 1; g.globalAlpha = Math.sin(p * Math.PI); g.font = `900 ${12 + p * 8}px system-ui,sans-serif`; g.textAlign = 'center'; g.strokeText('z', cat.x + 22 + p * 14, cat.y - 22 - p * 34); g.fillText('z', cat.x + 22 + p * 14, cat.y - 22 - p * 34); } g.globalAlpha = 1; }
    }

    // ---------- Klart, album och val av ritning ----------
    const overlay = () => [chooseEl, albEl, sortEl, endEl].some(o => o.classList.contains('on'));
    function thumb(id, P, used, paper){ const c = document.createElement('canvas'); c.width = 520; c.height = 316; const q = c.getContext('2d'); q.translate(24, 24); drawBuild(q, id, P, used, 0, 8, 2, paper, 0, 0); return c; }
    function finish(){
      finishing = {t: 0}; const B = BUILDS[build]; paintBtn();
      built++; album.push({b: build, p: Object.assign({}, parts)}); if(album.length > 40) album.shift();
      try{ store.set('byggda-' + (big ? 'big' : 'small'), String(built)); store.set('album', JSON.stringify(album)); }catch(e){}
      lastBuild = build; paintBuilt();
      const klar = B.name === 'Bilen' ? 'Den nya bilen är klar!' : `${B.name} är klar!`; endEl.querySelector('.bs-big').textContent = klar + ' 🎉';
      if(B.kind === 'raket'){ later(() => speak('Raketen är klar! Tre, två, ett, iväg!'), 200); later(() => { crunch(); tone([90, 120, 160, 210], 0.14, 'sawtooth', 0.22, 0.5); }, 1100); }
      else later(() => { build === 'brandbil' ? tone([660, 880, 660, 880, 660, 880], 0.09, 'triangle', 0.3, 0.3) : build === 'glassbil' ? tone([784, 988, 784, 1175, 988, 784], 0.1, 'sine', 0.2) : tone([392, 494], 0.14, 'square', 0.25, 0.3); speak(klar + (build === 'bat' ? ' Skepp ohoj!' : build === 'brandbil' ? '' : ' Tuut tuut!')); }, 300);
      later(() => { endEl.classList.add('on'); [523, 659, 784, 1047].forEach((f, i) => later(() => tone([f], 0.1), i * 110)); if(typeof opts.onFinish === 'function') opts.onFinish(); }, 3400);
    }
    // Två ritningar att välja mellan, helst sådana som inte är byggda än.
    function openChoice(){
      finishing = null; task = null; parts = {}; partIdx = 0; endEl.classList.remove('on');
      const made = id => album.filter(a => a.b === id).length, ids = Object.keys(BUILDS).filter(id => id !== lastBuild).map(id => [made(id) + Math.random() * 0.9, id]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(x => x[1]);
      const box2 = chooseEl.querySelector('.bs-cards'); box2.innerHTML = '';
      ids.forEach(id => { const B = BUILDS[id], P = {}; B.parts.forEach((p, i) => { P[p[0]] = B.demo[i]; }); const b = document.createElement('button'); b.type = 'button'; b.className = 'bs-card'; b.dataset.id = id; const c = thumb(id, P, [], true); c.style.width = '100%'; const sp = document.createElement('span'); sp.textContent = B.name; b.append(c, sp); b.addEventListener('click', () => startBuild(id)); box2.append(b); });
      chooseEl.classList.add('on'); speak(`Vad ska vi bygga? ${BUILDS[ids[0]].name} eller ${BUILDS[ids[1]].name.toLowerCase()}?`); paintBtn();
    }
    function startBuild(id){ actx(); chooseEl.classList.remove('on'); setBuild(id); parts = {}; partIdx = 0; newTask(); paintBtn(); }
    function openAlbum(){
      const box2 = albEl.querySelector('.bs-album'); box2.innerHTML = ''; albEl.querySelector('h2').textContent = album.length ? 'Mina byggen' : 'Här hamnar allt du bygger!';
      album.slice().reverse().forEach(a => { const d = document.createElement('div'), c = thumb(a.b, a.p, [], false), sp = document.createElement('span'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', BUILDS[a.b].name); sp.textContent = BUILDS[a.b].name; d.append(c, sp); box2.append(d); });
      albEl.style.justifyContent = album.length > 8 ? 'flex-start' : 'center'; albEl.classList.add('on');
    }

    // ---------- Ritningen ----------
    const partPos = k => { const p = BUILDS[build].parts.find(q => q[0] === k); return [BP.x + 13 + p[2] * 1.06, BP.y + 38 + p[3] * 1.06]; };
    // Bakgrunden (himmel, skrothögar långt bort, nätstängsel, mark) ändras aldrig och ritas en gång per storlek
    // till en egen bild. Vraken ritas också en gång per sort, färg och skada och återanvänds sedan.
    let bgCv = null, sprites = new Map(), bpCv = null, bpKey = '';
    // Skroten i kvällssol: dis, fabriker, högar av riktiga vrak, plåtstaket, däckstaplar, kontorsbarack och kranens
    // ställning. Fyller hela ytan, även utanför spelplanen på breda och höga skärmar.
    function makeBg(){
      bgCv = document.createElement('canvas'); bgCv.width = cv.width; bgCv.height = cv.height;
      const b = bgCv.getContext('2d'), X0 = -ox / scale - 2, X1 = VW + ox / scale + 2, Y0 = -oy / scale - 2, Y1 = VH + oy / scale + 2, WW = X1 - X0;
      b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      const lin = (x0, y0, x1, y1, ...st) => { const q = b.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
      b.fillStyle = lin(0, Y0, 0, 520, [0, '#4f9bd8'], [0.45, '#a5d0ec'], [0.78, '#fbe6bf'], [1, '#f9cf97']); b.fillRect(X0, Y0, WW, Y1 - Y0);
      // Låg sol med strålar.
      const sg = b.createRadialGradient(330, 360, 10, 330, 360, 420); sg.addColorStop(0, 'rgba(255,248,214,.95)'); sg.addColorStop(0.12, 'rgba(255,236,170,.6)'); sg.addColorStop(1, 'rgba(255,220,150,0)'); b.fillStyle = sg; b.fillRect(X0, Y0, WW, 560 - Y0);
      const cloud = (x, y, k) => { [[-34, 6, 20], [0, 0, 30], [30, -10, 25], [58, 2, 26], [84, 9, 16]].forEach(([dx, dy, r]) => { const q = b.createRadialGradient(x + (dx - 5) * k, y + (dy - 9) * k, 2, x + dx * k, y + dy * k, r * k); q.addColorStop(0, 'rgba(255,255,255,.98)'); q.addColorStop(0.75, 'rgba(255,244,228,.85)'); q.addColorStop(1, 'rgba(255,240,220,0)'); b.fillStyle = q; oval(b, x + dx * k, y + dy * k, r * k); b.fill(); }); };
      cloud(150, 165, 1.1); cloud(500, 130, 0.9); cloud(610, 235, 0.6); cloud(X0 + 10, 250, 0.7); cloud(X1 - 60, 60, 0.9);
      // Fabriker och kranar i diset.
      b.fillStyle = 'rgba(150,150,165,.5)'; for(let x = X0 - 20, i = 0; x < X1; i++){ const w = 50 + h1(i) * 70, h = 30 + h1(i + 9) * 60; b.fillRect(x, 480 - h, w, h + 20); if(i % 3 === 1){ b.fillRect(x + w * 0.3, 480 - h - 66, 13, 70); b.save(); b.globalAlpha = 0.45; for(let k = 0; k < 5; k++){ oval(b, x + w * 0.3 + 10 + k * 13, 405 - h - k * 10, 9 + k * 5, 7 + k * 3); b.fill(); } b.restore(); } if(i % 3 === 2){ b.beginPath(); for(let k = 0; k < 3; k++){ b.moveTo(x + k * w / 3, 480 - h); b.lineTo(x + k * w / 3, 464 - h); b.lineTo(x + (k + 1) * w / 3, 480 - h); } b.fill(); } x += w + 4; }
      // Högarna: rader av fordon staplade på varandra, disigare längre bort.
      const kinds = ['bil', 'lastbil', 'bil', 'buss', 'bil', 'traktor'], cols2 = ['rod', 'bla', 'gron', 'gul', 'vit', 'svart'];
      // Tolv olika vrak ritas en gång i liten storlek med dis över, och återanvänds i alla högar.
      const small = [], rq = Math.min(1.5, scale * dpr * 0.8); for(let i = 0; i < 12; i++){ const ty = kinds[i % 6], T = TYPES[ty], c = document.createElement('canvas'), pd = 8; c.width = Math.ceil((T.w + pd * 2) * rq); c.height = Math.ceil((T.h + pd * 2) * rq); const q = c.getContext('2d'); q.setTransform(rq, 0, 0, rq, pd * rq, (T.h + pd) * rq); drawVehicle(q, ty, cols2[(i * 5 + (i > 5 ? 2 : 0)) % 6], true, i % 8);
        q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(226,198,164,.6)'; q.fillRect(0, 0, c.width, c.height); small.push({c, T, pd}); }
      const heap = (cx, base, rows, k, haze, sd) => { for(let r = 0; r < rows; r++) for(let i = 0; i < rows - r; i++){ const n = sd + r * 9 + i * 4, v = small[Math.floor(h1(n) * 12)], T = v.T; b.save(); b.translate(cx + (i - (rows - r - 1) / 2) * 104 * k + (h1(n + 1) - 0.5) * 16, base - r * 40 * k + 8 * k); b.rotate((h1(n + 2) - 0.5) * (r ? 0.42 : 0.12)); b.scale(k * (h1(n + 4) > 0.5 ? 1 : -1), k); if(r && h1(n + 5) > 0.82){ b.translate(0, -T.h); b.scale(1, -1); } b.drawImage(v.c, -T.w / 2 - v.pd, -T.h - v.pd, v.c.width / rq, v.c.height / rq); b.restore(); } };
      heap(90, 500, 4, 0.62, 0.62, 3); heap(420, 500, 5, 0.6, 0.62, 77); heap(740, 500, 5, 0.66, 0.6, 151); if(ox / scale > 30){ heap(X0 + 10, 505, 3, 0.7, 0.55, 211); heap(X1 - 10, 505, 4, 0.7, 0.55, 261); }
      // Staket av korrugerad plåt med rost, skyltar och stolpar.
      const FY = 492; for(let x = Math.floor(X0 / 74) * 74, i = 0; x < X1; x += 74, i++){ const n = Math.abs(Math.round(x / 74)) + (x < 0 ? 40 : 0), col = ['#8fa3a8', '#a8896a', '#7f979e', '#b39a78', '#8a9aa0'][n % 5], dy = (h1(n + 4) - 0.5) * 12; b.fillStyle = lin(0, FY + dy, 0, GROUND, [0, mix(col, 0.25)], [0.6, col], [1, mix(col, -0.35)]); b.fillRect(x, FY + dy, 74.5, GROUND - FY - dy);
        for(let k = 0; k < 74; k += 9.25){ b.fillStyle = 'rgba(0,0,0,.16)'; b.fillRect(x + k, FY + dy, 3, GROUND); b.fillStyle = 'rgba(255,255,255,.2)'; b.fillRect(x + k + 4.5, FY + dy, 2.2, GROUND); }
        b.save(); b.beginPath(); b.rect(x, FY + dy, 74, GROUND - FY - dy); b.clip(); b.globalAlpha = 0.55; rust(b, x + 14 + h1(n) * 46, FY + 20 + h1(n + 2) * 80, 9 + h1(n + 3) * 9, n * 13); rust(b, x + h1(n + 7) * 74, FY + dy + 4, 8, n * 17 + 5); b.restore(); b.fillStyle = 'rgba(255,255,255,.35)'; b.fillRect(x, FY + dy, 74, 2); }
      for(let x = Math.floor(X0 / 148) * 148 - 3; x < X1; x += 148){ b.fillStyle = lin(x, 0, x + 9, 0, [0, '#8b6a48'], [1, '#4a3420']); b.fillRect(x, FY - 14, 9, GROUND - FY + 14); }
      b.fillStyle = lin(0, GROUND - 60, 0, GROUND, [0, 'rgba(40,26,14,0)'], [1, 'rgba(40,26,14,.45)']); b.fillRect(X0, GROUND - 60, WW, 60);
      // Skylten på staketet.
      b.save(); b.translate(353, 474); b.rotate(-0.03); box(b, -76, -20, 152, 38, 5); b.fillStyle = lin(0, -20, 0, 18, [0, '#fdf6e3'], [1, '#d9c9a2']); b.fill(); b.strokeStyle = '#5b4024'; b.lineWidth = 3; b.stroke(); b.fillStyle = '#a3322a'; b.font = '900 21px system-ui,sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText('BILSKROTEN', 0, 0); b.textBaseline = 'alphabetic'; b.fillStyle = '#5b4024'; [[-70, -14], [70, -14], [-70, 12], [70, 12]].forEach(([x, y]) => { oval(b, x, y, 2); b.fill(); }); b.restore();
      // Marken: packat grus med hjulspår, stenar, vattenpölar som speglar himlen och oljefläckar.
      b.fillStyle = lin(0, GROUND, 0, Y1, [0, '#c39f74'], [0.25, '#a98259'], [1, '#6f5138']); b.fillRect(X0, GROUND, WW, Y1 - GROUND + 2); b.fillStyle = 'rgba(70,44,22,.35)'; b.fillRect(X0, GROUND, WW, 3);
      b.save(); b.beginPath(); b.rect(X0, GROUND, WW, Y1 - GROUND); b.clip(); [656, 682].forEach((y, k) => { b.fillStyle = 'rgba(66,42,22,.28)'; b.fillRect(X0, y, WW, 9); b.fillStyle = 'rgba(40,24,12,.28)'; for(let x = X0; x < X1; x += 9){ b.save(); b.translate(x, y); b.transform(1, 0, k ? 0.5 : -0.5, 1, 0, 0); b.fillRect(0, 1, 4, 7); b.restore(); } });
      for(let i = 0; i < 230; i++){ const x = X0 + h1(i + 300) * WW, y = GROUND + 6 + h1(i + 700) * (Y1 - GROUND - 8), r = 0.8 + h1(i + 40) * 2.2; b.fillStyle = 'rgba(40,24,12,.3)'; oval(b, x + 0.8, y + 0.8, r * 1.5, r); b.fill(); b.fillStyle = ['#d8bd95', '#8d7358', '#b99c78'][i % 3]; oval(b, x, y, r * 1.4, r * 0.9); b.fill(); }
      [[210, 671, 54, 8], [560, 662, 40, 6], [X0 + 60, 676, 46, 7]].forEach(([x, y, rx, ry], i) => { b.fillStyle = 'rgba(60,38,20,.5)'; oval(b, x, y + 1, rx + 4, ry + 2.5); b.fill(); b.fillStyle = lin(0, y - ry, 0, y + ry, [0, '#f3d9ae'], [0.5, '#a9c4d6'], [1, '#6d93ad']); oval(b, x, y, rx, ry); b.fill(); b.fillStyle = 'rgba(255,255,255,.55)'; oval(b, x - rx * 0.3, y - ry * 0.35, rx * 0.35, ry * 0.18); b.fill(); }); b.restore();
      // Kranens ställning: ben och balk som fackverk. Den står bakom vraken, krossen och ritningen.
      const truss = (x, y, w, h, up) => { const f = (q, w2) => { b.fillStyle = up ? lin(x, 0, x + w, 0, [0, '#ffdf6b'], [0.5, '#f0b41c'], [1, '#a87400']) : lin(0, y, 0, y + h, [0, '#ffe27a'], [0.5, '#f0b41c'], [1, '#a87400']); up ? (b.fillRect(x, y, 5, h), b.fillRect(x + w - 5, y, 5, h)) : (b.fillRect(x, y, w, 5.5), b.fillRect(x, y + h - 5.5, w, 5.5)); }; b.strokeStyle = '#c98f0c'; b.lineWidth = 3.4; b.beginPath(); const L = up ? h : w, S = up ? w : h; for(let t = 0, i = 0; t < L; t += S * 1.05, i++){ const e = Math.min(L, t + S * 1.05); up ? (b.moveTo(x + (i % 2 ? w - 3 : 3), y + t), b.lineTo(x + (i % 2 ? 3 : w - 3), y + e)) : (b.moveTo(x + t, y + (i % 2 ? h - 3 : 3)), b.lineTo(x + e, y + (i % 2 ? 3 : h - 3))); } b.stroke(); f(); };
      [16, VW - 42].forEach(x => { truss(x, RAIL, 26, GROUND - RAIL, true); box(b, x - 11, GROUND - 13, 48, 15, 3); b.fillStyle = lin(0, GROUND - 13, 0, GROUND + 2, [0, '#c5c1b8'], [1, '#77736b']); b.fill(); b.strokeStyle = '#4c4943'; b.lineWidth = 1.2; b.stroke(); });
      truss(6, RAIL - 16, VW - 12, 24, false); b.fillStyle = '#2b2f35'; b.fillRect(6, RAIL - 19, VW - 12, 4);
      [6, VW - 14].forEach(x => { b.save(); b.beginPath(); b.rect(x, RAIL - 28, 9, 38); b.clip(); b.fillStyle = '#f5c02e'; b.fillRect(x, RAIL - 28, 9, 38); b.fillStyle = INK; for(let y = -40; y < 40; y += 12){ b.beginPath(); b.moveTo(x, RAIL + y + 9); b.lineTo(x + 9, RAIL + y); b.lineTo(x + 9, RAIL + y + 6); b.lineTo(x, RAIL + y + 15); b.fill(); } b.restore(); });
      // Däckstapel och oljefat intill krossen.
      const tyre = (x, y) => { b.fillStyle = lin(x - 21, 0, x + 21, 0, [0, '#4a4e54'], [0.4, '#2a2d31'], [1, '#101214']); box(b, x - 21, y - 11, 42, 11.4, 5.5); b.fill(); b.strokeStyle = 'rgba(0,0,0,.6)'; b.lineWidth = 0.9; b.stroke(); b.strokeStyle = 'rgba(255,255,255,.14)'; for(let k = -16; k < 18; k += 5){ b.beginPath(); b.moveTo(x + k, y - 9.6); b.lineTo(x + k + 2, y - 2); b.stroke(); } };
      for(let i = 0; i < 5; i++) tyre(712 + (h1(i) - 0.5) * 5, GROUND + 2 - i * 11); b.fillStyle = '#17191c'; oval(b, 712, GROUND - 54, 20, 4); b.fill(); b.fillStyle = '#050607'; oval(b, 712, GROUND - 54, 11, 2.2); b.fill();
      // Barack och lyktstolpe i kanterna när det finns plats.
      if(ox / scale > 40){ const x = X0 + 6; b.fillStyle = lin(0, 540, 0, GROUND, [0, '#e2604a'], [1, '#9c3424']); b.fillRect(x - 60, 556, 92, GROUND - 556); b.fillStyle = 'rgba(0,0,0,.12)'; for(let y = 566; y < GROUND; y += 10) b.fillRect(x - 60, y, 92, 1.6); b.fillStyle = '#3b3f46'; b.beginPath(); b.moveTo(x - 60, 558); b.lineTo(x - 60, 542); b.lineTo(x + 38, 551); b.lineTo(x + 38, 559); b.fill(); b.fillStyle = '#fff3c4'; b.fillRect(x - 8, 578, 26, 22); b.strokeStyle = '#f7f1e2'; b.lineWidth = 3; b.strokeRect(x - 8, 578, 26, 22); b.beginPath(); b.moveTo(x + 5, 578); b.lineTo(x + 5, 600); b.stroke(); }
    }
    function sprite(type, col, seed){
      const res = Math.round(scale * dpr * 4) / 4, key = type + '|' + col + '|' + seed + '|' + res;
      let s = sprites.get(key);
      if(!s){
        const T = TYPES[type], pad = 14, c = document.createElement('canvas');
        c.width = Math.ceil((T.w + pad * 2) * res); c.height = Math.ceil((T.h + pad * 2) * res);
        const sg = c.getContext('2d'); sg.setTransform(res, 0, 0, res, pad * res, (T.h + pad) * res);
        drawVehicle(sg, type, col, col !== 'guld', seed);
        s = {c, pad, res}; sprites.set(key, s);
        if(sprites.size > 120) sprites.delete(sprites.keys().next().value);
      }
      return s;
    }

    // ---------- Simulering ----------
    function step(dt){
      if(!(dt > 0)) return;   // första bildrutan har dt = 0 (annars blir kranens fart 0/0)
      clock += dt;
      // Kranens vagn kör mot målet, och magneten svänger lite.
      if(!finishing && mode !== 'lower' && mode !== 'raise'){
        const d = crane.tx - crane.x, sp = big ? 520 : 420, mv = Math.max(-sp * dt, Math.min(sp * dt, d * 6 * dt));
        const ax = (mv / dt - crane.vx) / Math.max(dt, 0.001); crane.vx = mv / dt; crane.x += mv;
        crane.va += (-ax * 0.00055 - crane.a * 9 - crane.va * 2.2) * dt; crane.a += crane.va * dt; crane.a = Math.max(-0.35, Math.min(0.35, crane.a));
        motorHum(Math.abs(mv) > 0.3);
      } else motorHum(false);
      // Magneten ned och upp.
      if(mode === 'lower'){
        crane.a *= 0.85;
        const ci = underMagnet(), top = ci >= 0 && cols[ci].length ? cols[ci][cols[ci].length - 1] : null;
        const stopY = top && !top.fall && !top.fly ? top.y - TYPES[top.type].h - 18 : GROUND - 30;
        crane.y += 420 * dt;
        if(crane.y >= stopY){
          crane.y = stopY;
          if(top && !top.fall && !top.fly){ cols[ci].pop(); carry = top; spark(crane.x, crane.y + 20, 10); tone([110, 220], 0.12, 'square', 0.04, 0.12); }
          else { say('Ingen bil där – kör kranen över ett vrak', 1600); tone([200], 0.05, 'triangle'); }
          mode = 'raise';
        }
      }else if(mode === 'raise'){
        crane.y -= 360 * dt;
        if(crane.y <= REST){ crane.y = REST; mode = 'idle'; paintBtn(); }
      }
      if(carry){ carry.x = crane.x + Math.sin(crane.a) * (crane.y - RAIL) - TYPES[carry.type].w / 2; carry.y = crane.y + 16 + TYPES[carry.type].h; }
      // Fallande vrak.
      const curDrops = drops; drops = [];
      curDrops.forEach(w => { if(dropStep(w)) drops.push(w); });
      function dropStep(w){
        if(!w.fall) return false;
        w.vy += 2200 * dt; w.y += w.vy * dt;
        if(w.target === 'pile' && w.tx != null) w.x += (w.tx - w.x) * Math.min(1, dt * 10);
        if(w.target === 'crusher'){
          w.x += ((CR.in0 + CR.in1) / 2 - TYPES[w.type].w / 2 - w.x) * Math.min(1, dt * 8);
          if(w.y >= 574){ w.y = 574; w.fall = false; dust(w.x + TYPES[w.type].w / 2, 574, 8); tone([90], 0.12, 'square', 0, 0.1); judge(w); return false; }
        }else{
          const ci = cols.findIndex(st => st.includes(w)), floor = stackY(ci, cols[ci].indexOf(w));
          if(w.y >= floor){ w.y = floor; w.fall = false; if(w.col === 'guld' && !w.told){ w.told = true; tone([988, 1319, 1568, 1976], 0.09, 'sine', 0.08); say('✨ Ett guldvrak! Det passar till allt!', 3200); speak('Ett guldvrak! Det passar till allt!'); } if(floor === GROUND) dust(w.x + TYPES[w.type].w / 2, GROUND, 10); tone([120], 0.08, 'square', 0, 0.08); settle(); return false; }
        }
        return true;
      }
      // Nya animationer som startas inifrån en annan (kuben efter krossen) hamnar i den nya listan.
      const curFly = flying; flying = [];
      curFly.forEach(f => { if(f.anim(dt)) f.done(); else flying.push(f); });
      if(finishing) finishing.t += dt;
      stepBits(dt); stepPress(dt); stepCat(dt);
      // Ledtråd: efter en stund utan att något händer pulserar en ring runt ett vrak som passar.
      if(task && !finishing && !carry && mode === 'idle' && !inCrusher){
        hintT += dt;
        if(hintT > (big ? 18 : 10) && !hintOn){ hintOn = allWrecks().find(w => matches(w, task.r) && !(cat && cat.w === w)) || null; }
      }
    }

    // ---------- Ritning ----------
    let scale = 1, ox = 0, oy = 0, dpr = 1;
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = w * dpr; cv.height = h * dpr;
      scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2;
      bgCv = null;
    }
    const steel = (x0, y0, x1, y1, ...cs) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => gr.addColorStop(i / (cs.length - 1), c)); return gr; };
    const rr = (x, y, w, h, r) => box(g, x, y, w, h, r);
    const bolt = (x, y, r) => { g.fillStyle = '#22262c'; oval(g, x + 0.6, y + 0.8, r); g.fill(); g.fillStyle = steel(x - r, y - r, x + r, y + r, '#f3f6f9', '#78808a'); oval(g, x, y, r); g.fill(); };
    const hazard = (x, y, w, h) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = steel(0, y, 0, y + h, '#ffdc5e', '#e3a30c'); g.fillRect(x, y, w, h); g.fillStyle = '#1c1f24'; for(let q = x - h; q < x + w; q += h * 1.5){ g.beginPath(); g.moveTo(q, y + h); g.lineTo(q + h, y); g.lineTo(q + h * 1.7, y); g.lineTo(q + h * 0.7, y + h); g.fill(); } g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x, y, w, 1.6); g.restore(); };
    // Krossens fasta delar ritas en gång: bak = öppningen och pelarna, fram = plåten nedtill.
    let crB = null, crF = null, crKey = '';
    const layer = (x, y, w, h, fn) => { const c = document.createElement('canvas'), q = scale * dpr, main = g; c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); g = c.getContext('2d'); g.setTransform(q, 0, 0, q, -x * q, -y * q); try{ fn(); }finally{ g = main; } return {c, x, y, w: c.width / q, h: c.height / q}; };
    const lay = l => g.drawImage(l.c, l.x, l.y, l.w, l.h);
    const BOOM = 318;
    function crusherLayers(){
      const X = CR.x0, W2 = CR.x1 - CR.x0;
      crB = layer(X - 12, BOOM - 26, W2 + 24, GROUND - BOOM + 34, () => {
        [[X + 2, 1], [CR.x1 - 24, -1]].forEach(([x]) => { g.fillStyle = steel(x, 0, x + 22, 0, '#f58a3c', '#d4571b', '#8a300b'); g.fillRect(x, BOOM, 22, GROUND - BOOM); g.strokeStyle = '#4a1804'; g.lineWidth = 1.3; g.strokeRect(x, BOOM, 22, GROUND - BOOM); for(let y = BOOM + 34; y < CR.mouth; y += 26) bolt(x + 11, y, 2.6); });
        g.fillStyle = steel(0, CR.mouth, 0, GROUND, '#0a0c0f', '#2b3037', '#171a1f'); g.fillRect(CR.in0, CR.mouth, CR.in1 - CR.in0, GROUND - CR.mouth);
        for(let x = CR.in0 + 4; x < CR.in1; x += 16){ g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, CR.mouth, 5, GROUND - CR.mouth); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 5, CR.mouth, 3, GROUND - CR.mouth); }
        g.strokeStyle = 'rgba(190,200,210,.25)'; g.lineWidth = 1; for(let i = 0; i < 16; i++){ const x = CR.in0 + 8 + h1(i) * 160, y = CR.mouth + 30 + h1(i + 30) * 80; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + h1(i + 3) * 16, y + 5); g.stroke(); }
        // Överliggaren med hydraulik.
        rr(X - 6, BOOM - 14, W2 + 12, 34, 7); g.fillStyle = steel(0, BOOM - 14, 0, BOOM + 20, '#ffa35c', '#e0651f', '#96370c'); g.fill(); g.strokeStyle = '#4a1804'; g.lineWidth = 1.6; g.stroke(); for(let x = X + 8; x < CR.x1; x += 28) bolt(x, BOOM + 12, 2.6); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(X, BOOM - 12, W2, 2);
        g.fillStyle = '#1c1f24'; rr(X + 26, BOOM - 8, 34, 13, 3); g.fill(); g.fillStyle = '#ff9d2e'; g.font = 'bold 9px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('50 TON', X + 43, BOOM + 2);
      });
      crF = layer(X - 14, CR.mouth - 14, W2 + 28, GROUND - CR.mouth + 24, () => {
        [[X - 2, CR.in0 - X + 2], [CR.in1, CR.x1 - CR.in1 + 2]].forEach(([x, w]) => { g.fillStyle = steel(x, 0, x + w, 0, '#f58a3c', '#cc531a', '#8a300b'); g.fillRect(x, CR.mouth, w, GROUND - CR.mouth); for(let y = CR.mouth + 26; y < 560; y += 24) bolt(x + w / 2, y, 2.4); });
        g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(CR.in0, CR.mouth + 10, CR.in1 - CR.in0, 8); hazard(X - 6, CR.mouth - 9, W2 + 12, 20);
        rr(X - 6, 562, W2 + 12, GROUND - 560, 5); g.fillStyle = steel(0, 562, 0, GROUND, '#ff9a50', '#d9601d', '#8c320c'); g.fill(); g.save(); g.clip(); rust(g, X + 20, 634, 11, 5); rust(g, CR.x1 - 12, 628, 13, 45); rust(g, X + 160, 566, 7, 91); g.fillStyle = steel(0, 610, 0, GROUND, 'rgba(90,60,34,0)', 'rgba(90,60,34,.55)'); g.fillRect(X - 6, 610, W2 + 12, 32); g.restore(); g.strokeStyle = '#4a1804'; g.lineWidth = 1.6; rr(X - 6, 562, W2 + 12, GROUND - 560, 5); g.stroke(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(X - 2, 564, W2 + 4, 2);
        for(let x = X + 6; x < CR.x1; x += 33){ bolt(x, 572, 2.6); bolt(x, 633, 2.6); }
        const cx = (X + CR.x1) / 2 - 24; rr(cx - 62, 582, 124, 42, 7); g.fillStyle = steel(0, 582, 0, 624, '#ffe07a', '#f0b41c'); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.6; g.stroke(); g.fillStyle = INK; g.font = '900 28px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('KROSS', cx, 613);
        rr(CR.x1 - 62, 580, 44, 46, 5); g.fillStyle = steel(0, 580, 0, 626, '#5d6671', '#2b3037'); g.fill(); g.strokeStyle = '#14171b'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#f4f7f9'; oval(g, CR.x1 - 40, 595, 10); g.fill(); g.strokeStyle = '#14171b'; g.stroke(); g.strokeStyle = '#d6301f'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(CR.x1 - 40, 595); g.lineTo(CR.x1 - 34, 589); g.stroke(); });
      crKey = scale + '|' + dpr;
    }
    // Ritningen på väggen: blått ritpapper med rutnät och måttlinjer på en trätavla.
    function drawBlueprint(){
      g.fillStyle = 'rgba(40,24,10,.3)'; rr(BP.x + 5, BP.y + 7, BP.w, BP.h, 10); g.fill();
      g.fillStyle = steel(0, BP.y, 0, BP.y + BP.h, '#b98652', '#8a5a30', '#6b4220'); rr(BP.x, BP.y, BP.w, BP.h, 10); g.fill(); g.strokeStyle = '#3d2410'; g.lineWidth = 1.5; g.stroke();
      const x = BP.x + 9, y = BP.y + 9, w = BP.w - 18, h = BP.h - 18; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const gr = g.createRadialGradient(x + w * 0.4, y + h * 0.4, 20, x + w / 2, y + h / 2, w * 0.7); gr.addColorStop(0, '#2f74c4'); gr.addColorStop(1, '#143f80'); g.fillStyle = gr; g.fillRect(x, y, w, h);
      for(let i = 0; i * 10 < w; i++){ g.fillStyle = i % 5 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.17)'; g.fillRect(x + i * 10, y, 1, h); if(i * 10 < h) g.fillRect(x, y + i * 10, w, 1); }
      g.fillStyle = '#fff'; g.font = '800 17px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('RITNING: ' + BUILDS[build].title, x + 9, y + 22);
      g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 1; const ay = y + h - 9; g.beginPath(); g.moveTo(x + 10, ay); g.lineTo(x + w - 10, ay); [[x + 10, 1], [x + w - 10, -1]].forEach(([q, s]) => { g.moveTo(q + 6 * s, ay - 3.5); g.lineTo(q, ay); g.lineTo(q + 6 * s, ay + 3.5); g.moveTo(q, ay - 7); g.lineTo(q, ay + 5); }); g.stroke();
      drawBuild(g, build, parts, partsUsed.map(p => p.k), BP.x + 13, BP.y + 38, 1.06, true); g.restore();
      [[x + 5, y + 5, '#e8302a'], [x + w - 5, y + 5, '#f5c02e'], [x + 5, y + h - 5, '#3aa64a'], [x + w - 5, y + h - 5, '#e8302a']].forEach(([q, r, c]) => { g.fillStyle = 'rgba(0,0,0,.35)'; oval(g, q + 1.4, r + 2, 5); g.fill(); g.fillStyle = steel(q - 4, r - 4, q + 4, r + 4, mix(c, 0.6), mix(c, -0.2)); oval(g, q, r, 4.6); g.fill(); });
    }
    function drawCube(c){
      const s = 34 * (c.s || 1), k = s / 2; g.save(); g.translate(c.x, c.y); g.rotate(clock * 2.4); const p = [[-k, -k * 0.86], [-k * 0.3, -k], [k * 0.4, -k * 0.92], [k, -k], [k * 0.93, -k * 0.2], [k, k * 0.5], [k * 0.9, k], [0, k * 0.92], [-k * 0.8, k], [-k, k * 0.3], [-k * 0.9, -k * 0.3]];
      g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fillStyle = steel(-k, -k, k, k, mix(c.col, 0.5), c.col, mix(c.col, -0.5)); g.fill(); g.save(); g.clip();
      for(let i = 0; i < 9; i++){ const x = (h1(i) - 0.5) * s, y = (h1(i + 20) - 0.5) * s, l = s * 0.3; g.fillStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(x - l, y); g.lineTo(x, y - l * 0.45); g.lineTo(x + l, y + l * 0.2); g.lineTo(x, y + l * 0.1); g.fill(); }
      g.fillStyle = '#9fc2d8'; g.fillRect(-k * 0.6, k * 0.25, k * 0.5, k * 0.24); g.fillStyle = '#17191c'; oval(g, k * 0.5, k * 0.55, k * 0.3, k * 0.2, 0.5); g.fill(); g.restore(); g.strokeStyle = edge(c.col); g.lineWidth = 1.6; g.stroke(); g.restore();
    }
    function draw(){
      if(!bgCv) makeBg(); if(crKey !== scale + '|' + dpr) crusherLayers();
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bgCv, 0, 0);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      // Ritningen ändras bara när en del blir klar: den ritas en gång till en egen bild.
      const bpk = build + JSON.stringify(parts) + '|' + scale + '|' + dpr; if(bpKey !== bpk){ bpCv = layer(BP.x - 4, BP.y - 4, BP.w + 14, BP.h + 16, drawBlueprint); bpKey = bpk; } lay(bpCv);
      if(task && !finishing){ const [px, py] = partPos(task.part.k), a = 0.55 + Math.sin(clock * 5) * 0.45; g.globalAlpha = a; g.strokeStyle = '#ffd84a'; g.lineWidth = 4.5; oval(g, px, py, 21 + Math.sin(clock * 5) * 2); g.stroke(); g.globalAlpha = a * 0.3; g.lineWidth = 11; g.stroke(); g.globalAlpha = 1; }
      if(shake) g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      g.fillStyle = 'rgba(40,24,10,.38)'; oval(g, (CR.x0 + CR.x1) / 2, GROUND + 4, 132, 8); g.fill(); lay(crB);
      // Skuggor under vraken på marken, sedan vraken.
      cols.forEach(st => st.forEach(w => { if(w === carry || w.y < GROUND - 4) return; const T = TYPES[w.type]; g.fillStyle = 'rgba(40,24,10,.4)'; oval(g, w.x + T.w / 2 + 5, GROUND + 3, T.w * 0.56, 6.5); g.fill(); }));
      if(carry){ const T = TYPES[carry.type]; g.fillStyle = 'rgba(40,24,10,.16)'; oval(g, carry.x + T.w / 2, GROUND + 4, T.w * 0.5, 5); g.fill(); }
      cols.forEach(st => st.forEach(w => { if(w !== carry) drawWreckAt(w); }));
      drops.forEach(w => { if(w.target === 'pile' && !cols.some(st => st.includes(w))) drawWreckAt(w); });
      if(inCrusher) drawWreckAt(inCrusher);
      // Pressen: cylinder, kolv i krom och en tung pressplatta med tänder.
      const py = CR.mouth - 60 + press * 120, cx = (CR.in0 + CR.in1) / 2;
      [cx - 46, cx + 46].forEach(x => { g.fillStyle = steel(x - 10, 0, x + 10, 0, '#7e8894', '#3c434c', '#1e2228'); rr(x - 11, BOOM + 18, 22, 34, 3); g.fill(); g.fillStyle = steel(x - 6, 0, x + 6, 0, '#ffffff', '#aeb7c1', '#59626d'); g.fillRect(x - 6, BOOM + 52, 12, Math.max(0, py - BOOM - 52)); });
      g.strokeStyle = '#17191c'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 36, BOOM + 26); g.quadraticCurveTo(cx, BOOM + 52, cx + 36, BOOM + 26); g.stroke();
      const pw = CR.in1 - CR.in0 - 10; g.fillStyle = steel(0, py, 0, py + 26, '#dbe1e7', '#8b95a0', '#464d57'); rr(CR.in0 + 5, py, pw, 24, 3); g.fill(); g.strokeStyle = '#1b1e23'; g.lineWidth = 1.3; g.stroke(); hazard(CR.in0 + 8, py + 7, pw - 6, 9); g.fillStyle = steel(0, py + 24, 0, py + 32, '#6a737e', '#2b3037'); for(let x = CR.in0 + 7; x < CR.in1 - 14; x += 15.5){ g.beginPath(); g.moveTo(x, py + 24); g.lineTo(x + 14, py + 24); g.lineTo(x + 7, py + 32); g.fill(); }
      lay(crF);
      // Varningslampan på krossen snurrar när den arbetar.
      const on = !!inCrusher, bx = CR.x1 - 22, by = BOOM - 16; if(on){ g.save(); g.globalAlpha = 0.5; g.translate(bx, by - 8); g.rotate(clock * 7); [0, Math.PI].forEach(a => { g.rotate(a); const gl = g.createLinearGradient(0, 0, 70, 0); gl.addColorStop(0, 'rgba(255,170,40,.9)'); gl.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = gl; g.beginPath(); g.moveTo(0, 0); g.lineTo(70, -20); g.lineTo(70, 20); g.fill(); }); g.restore(); }
      g.fillStyle = '#2b2f35'; rr(bx - 10, by - 2, 20, 5, 2); g.fill(); g.fillStyle = steel(0, by - 16, 0, by, on ? '#fff0b0' : '#ffc06a', on ? '#ff9a1e' : '#b8590e'); g.beginPath(); g.moveTo(bx - 8, by - 2); g.lineTo(bx - 8, by - 9); g.quadraticCurveTo(bx, by - 19, bx + 8, by - 9); g.lineTo(bx + 8, by - 2); g.fill();
      // Ledtråd.
      if(hintOn && cols.some(st => st.includes(hintOn))){ const T = TYPES[hintOn.type]; g.strokeStyle = '#ffd84a'; g.lineWidth = 6; g.setLineDash([12, 9]); g.lineDashOffset = -clock * 20; g.globalAlpha = 0.6 + Math.sin(clock * 5) * 0.4; oval(g, hintOn.x + T.w / 2, hintOn.y - T.h / 2, T.w / 2 + 16, T.h / 2 + 16); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      const mx = crane.x + Math.sin(crane.a) * (crane.y - RAIL), my = crane.y;
      // Vagnen med hjul på balken och en trumma för vajern.
      [-24, 24].forEach(dx => { g.save(); g.translate(crane.x + dx, RAIL - 21); g.rotate(crane.x / 7); g.fillStyle = '#23262b'; oval(g, 0, 0, 7); g.fill(); g.fillStyle = '#aeb6bf'; oval(g, 0, 0, 3.6); g.fill(); g.fillStyle = '#23262b'; g.fillRect(-3.4, -0.8, 6.8, 1.6); g.restore(); });
      rr(crane.x - 38, RAIL - 18, 76, 34, 6); g.fillStyle = steel(0, RAIL - 18, 0, RAIL + 16, '#f36a55', '#cc3022', '#7a150c'); g.fill(); g.strokeStyle = '#3f0803'; g.lineWidth = 1.4; g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(crane.x - 33, RAIL - 16, 66, 2); [-32, 32].forEach(dx => bolt(crane.x + dx, RAIL + 10, 2.2));
      g.save(); g.translate(crane.x, RAIL); g.fillStyle = '#1b1e23'; oval(g, 0, 0, 12); g.fill(); g.rotate(crane.y / 12); g.fillStyle = steel(-9, -9, 9, 9, '#e8ecf0', '#6b747e'); oval(g, 0, 0, 9.4); g.fill(); g.fillStyle = '#23262b'; for(let i = 0; i < 5; i++){ g.rotate(Math.PI * 0.4); oval(g, 0, -5.6, 1.9); g.fill(); } g.restore();
      // Vajrar till magneten.
      [-7, 7].forEach(d => { g.strokeStyle = '#1d2024'; g.lineWidth = 3; g.beginPath(); g.moveTo(crane.x + d * 0.6, RAIL + 15); g.lineTo(mx + d, my - 12); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.setLineDash([3, 3]); g.stroke(); g.setLineDash([]); });
      if(carry) drawWreckAt(carry);
      // Magneten: blank stålskiva med röd ring, kopparlindning och kabel. Den lyser när den håller något.
      if(carry){ const gl = g.createRadialGradient(mx, my + 18, 6, mx, my + 18, 74); gl.addColorStop(0, 'rgba(120,205,255,.5)'); gl.addColorStop(1, 'rgba(120,205,255,0)'); g.fillStyle = gl; oval(g, mx, my + 18, 74, 34); g.fill(); }
      g.strokeStyle = '#5b6470'; g.lineWidth = 4; g.beginPath(); g.arc(mx, my - 9, 7, 0, Math.PI * 2); g.stroke(); g.fillStyle = steel(mx - 24, 0, mx + 24, 0, '#7e8894', '#e2e7ec', '#59626d'); g.beginPath(); g.moveTo(mx - 14, my - 5); g.lineTo(mx + 14, my - 5); g.lineTo(mx + 28, my + 3); g.lineTo(mx - 28, my + 3); g.fill();
      rr(mx - 41, my + 2, 82, 19, 7); g.fillStyle = steel(mx - 41, 0, mx + 41, 0, '#3a4149', '#aab4be', '#59626d', '#22262b'); g.fill(); g.strokeStyle = '#14171b'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = steel(mx - 41, 0, mx + 41, 0, '#8a150c', '#ff5a45', '#d6301f', '#7a110a'); g.fillRect(mx - 41, my + 7, 82, 7); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(mx - 36, my + 3.4, 72, 1.6); g.fillStyle = steel(mx - 36, 0, mx + 36, 0, '#7a4a1e', '#e8a45c', '#7a4a1e'); g.fillRect(mx - 35, my + 21, 70, 3);
      if(carry){ g.strokeStyle = 'rgba(190,235,255,.95)'; g.lineWidth = 1.8; [-28, -9, 10, 29].forEach((dx, i) => { const j = q => Math.sin(clock * 31 + i * 2.1 + q * 9) * 4; g.beginPath(); g.moveTo(mx + dx, my + 24); g.lineTo(mx + dx + j(1), my + 28); g.lineTo(mx + dx + j(2), my + 33); g.stroke(); }); }
      drawBits(); cubes.forEach(drawCube);
      drawCatScene();
      if(finishing) drawFinish();
    }
    function drawFinish(){
      const t = finishing.t, used = partsUsed.map(p => p.k), kind = BUILDS[build].kind;
      if(kind === 'raket'){
        const u = Math.max(0, t - 1.1), y = GROUND - 132 - 330 * u * u, x = 330 + (t > 0.5 && !u ? Math.sin(t * 60) * 1.6 : 0);
        if(t > 0.5){ const l = 34 + Math.sin(t * 50) * 8 + Math.min(60, u * 90); [['#ff7a1e', 20, 1], ['#ffc233', 13, 0.72], ['#fff6cf', 7, 0.45]].forEach(([c, w, k]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + 118 - w, y + 124); g.quadraticCurveTo(x + 118 - w * 0.9, y + 124 + l * k * 0.6, x + 118, y + 124 + l * k); g.quadraticCurveTo(x + 118 + w * 0.9, y + 124 + l * k * 0.6, x + 118 + w, y + 124); g.fill(); }); if(u < 0.8) smoke(x + 118, GROUND - 6, 1); }
        drawBuild(g, build, parts, used, x, y, 1, false, 0, t); return;
      }
      const x = -270 + t * 420; g.fillStyle = 'rgba(40,24,10,.4)'; oval(g, x + 118, GROUND + 3, 122, 8); g.fill();
      const beam = (bx, by) => { const lg = g.createLinearGradient(bx, 0, bx + 156, 0); lg.addColorStop(0, 'rgba(255,246,196,.65)'); lg.addColorStop(1, 'rgba(255,246,196,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + 156, by - 26); g.lineTo(bx + 156, GROUND); g.lineTo(bx, by + 8); g.fill(); };
      if(kind === 'släp'){ g.save(); g.translate(x + 236, GROUND); g.scale(1.25, 1.25); drawVehicle(g, 'bil', 'rod', false, 0); g.restore(); beam(x + 236 + 146, GROUND - 38); } else beam(x + 224, GROUND - 50);
      drawBuild(g, build, parts, used, x, GROUND - 132 + Math.sin(t * 24) * 0.8, 1, false, x / 22, t); if(Math.random() < 0.4) dust(x + 30, GROUND, 1);
    }
    // Vraken i krossen skrynklas: bilden delas i lodräta band som trycks ihop olika mycket.
    function drawWreckAt(w){
      drawWreckBody(w);
      if(w.item && !w.squash){ const T = TYPES[w.type]; g.save(); g.translate(w.x + T.w * (w.type === 'cykel' ? 0.42 : 0.3), w.y - T.h * (w.type === 'cykel' ? 0.95 : 1) - 9); g.rotate(-0.12); drawItem(g, w.item, 14); g.restore(); }
      if(w.col === 'guld' && !w.squash){ const T = TYPES[w.type]; for(let i = 0; i < 6; i++){ const p = (clock * 0.7 + h1(i + w.id)) % 1, r = Math.sin(p * Math.PI) * 7; g.save(); g.translate(w.x + h1(i * 3 + w.id) * T.w, w.y - 6 - h1(i * 7 + w.id) * T.h); g.fillStyle = '#fffbe0'; g.beginPath(); for(let q = 0; q < 8; q++){ const a = q * Math.PI / 4, l = q % 2 ? r * 0.24 : r; g.lineTo(Math.cos(a) * l, Math.sin(a) * l); } g.fill(); g.restore(); } }
    }
    function drawWreckBody(w){
      const T = TYPES[w.type], s = sprite(w.type, w.col, w.seed), dw = s.c.width / s.res, dh = s.c.height / s.res;
      g.save(); g.translate(w.x, w.y);
      if(w.squash){ const q = w.squash, k = 1 - q * 0.45, n = 12, sw = s.c.width / n; g.translate(T.w * (1 - k) / 2, 0); g.scale(k, 1); for(let i = 0; i < n; i++){ const sy = 1 - q * (0.52 + h1(i + w.id) * 0.16), sk = (h1(i + w.id + 5) - 0.5) * q * 0.5; g.save(); g.translate(-s.pad + i * dw / n, 0); g.transform(1, sk, 0, sy, 0, 0); g.drawImage(s.c, i * sw, 0, sw, s.c.height, 0, -T.h - s.pad, dw / n + 0.8, dh); g.restore(); } }
      else g.drawImage(s.c, -s.pad, -T.h - s.pad, dw, dh);
      g.restore();
    }

    // ---------- Styrning ----------
    // k: om sidan visas förminskad (t.ex. skalad i en ram) skiljer sig visad och verklig storlek; räkna om fingrets läge.
    const toWorld = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / (r.width || 1); return [((e.clientX - r.left) * k - ox) / scale, ((e.clientY - r.top) * k - oy) / scale]; };
    let dragging = false;
    const aim = e => { const [x] = toWorld(e); crane.tx = Math.max(60, Math.min(VW - 60, x)); hintT = 0; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} actx(); if(cat && cat.st === 'sitt'){ const [x, y] = toWorld(e); if(Math.abs(x - cat.x) < 26 && y < cat.y && y > cat.y - 56){ tone([620, 880, 700], 0.09, 'triangle', 0.09); say('Mjau! 🐱', 1200); return; } } dragging = true; aim(e); });
    cv.addEventListener('pointermove', e => { if(dragging) aim(e); });
    const up = () => { dragging = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    btn.addEventListener('click', () => { actx(); if(!job && performance.now() - jobEnd > 350) act(); });
    btn.addEventListener('pointerdown', e => { if(!job) return; e.preventDefault(); try{ btn.setPointerCapture(e.pointerId); }catch(x){} holding = true; actx(); paintBtn(); });
    const letGo = () => { if(holding){ holding = false; paintBtn(); } };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => btn.addEventListener(n, letGo)); btn.addEventListener('contextmenu', e => e.preventDefault());
    fishBtn.addEventListener('click', () => { actx(); giveFish(); });
    builtEl.addEventListener('click', () => { if(!finishing && !job && !sortEl.classList.contains('on')) openAlbum(); });
    const onKeyUp = e => { if(e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') letGo(); };
    window.addEventListener('keyup', onKeyUp);
    const onKey = e => {
      if(overlay()) return;
      if(job && (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown')){ e.preventDefault(); holding = true; paintBtn(); return; }
      if(e.target === fishBtn || e.target === builtEl) return;
      if(e.key === 'ArrowLeft'){ crane.tx = Math.max(60, crane.tx - 80); e.preventDefault(); }
      else if(e.key === 'ArrowRight'){ crane.tx = Math.min(VW - 60, crane.tx + 80); e.preventDefault(); }
      else if(e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown'){ e.preventDefault(); if(!e.repeat) act(); }
    };
    window.addEventListener('keydown', onKey);
    endEl.querySelector('[data-k="more"]').addEventListener('click', openChoice);
    endEl.querySelector('[data-k="album"]').addEventListener('click', openAlbum);
    albEl.querySelector('button').addEventListener('click', () => albEl.classList.remove('on'));

    let raf = 0, last = 0;
    // När inget rör sig (kranen står still, inga vrak faller eller flyger) räcker 15 bilder per sekund för den
    // pulserande ringen på ritningen; annars 60. Sparar batteri.
    let idleN = 0;
    function frame(t){
      raf = requestAnimationFrame(frame); const dt = Math.min(0.04, (t - (last || t)) / 1000); last = t; step(dt);
      const busy = mode !== 'idle' || flying.length || drops.length || finishing || inCrusher || dragging || cubes.length || bits.length || job || (cat && cat.st !== 'sitt' && cat.st !== 'sov') ||
        Math.abs(crane.tx - crane.x) > 0.5 || Math.abs(crane.a) > 0.002 || Math.abs(crane.va) > 0.002;
      if(busy || ++idleN % 4 === 0) draw();
      if(Math.floor(clock * 10) % 3 === 0) paintBtn();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); fillPile(); paintBuilt(); ttext.textContent = 'Välj vad du vill bygga!'; openChoice(); raf = requestAnimationFrame(frame);

    return {
      stop(){ cancelAnimationFrame(raf); motorHum(false); timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKeyUp);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {state: () => ({mode, build, press: !!job, sort: sorting && ITEMS[sorting.w.item].bin, cat: cat && {st: cat.st, ci: cols.findIndex(st => st.includes(cat.w))}, choose: chooseEl.classList.contains('on'), carry: carry && {type: carry.type, col: carry.col}, task: task && {part: task.part.k, r: task.r, n: task.n, done: task.done}, partIdx, parts: Object.keys(parts), finishing: !!finishing, inCrusher: !!inCrusher, crane: {x: crane.x, y: crane.y}, built}),
        cols: () => cols.map(st => st.map(w => ({type: w.type, col: w.col, item: w.item, fall: !!w.fall}))), COLS, CR, act, matches: (w) => matches(w, task.r), putCat: () => maybeCat(true), putGold: () => { const st = cols.find(c => c.length && !(cat && c.includes(cat.w))); st[st.length - 1].col = 'guld'; }, setTarget: x => { crane.tx = x; }, step}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'bilskroten', title: 'Bilskroten', icon: '🏗️',
    about: 'Kör kranen med magneten, lyft rätt vrak till krossen och håll in knappen så att det pressas ihop. Varje vrak blir en del till en bil, brandbil, glassbil, monstertruck, båt eller raket. Guldvrak passar till allt, och katten flyttar sig för en fisk. Liten: fyra delar, en färg eller sort. Stor: sex delar, kombinationer, staplade vrak och saker att sortera först.',
    start
  });
})();

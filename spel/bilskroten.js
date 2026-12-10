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
.bs-btn{position:absolute;right:16px;bottom:16px;z-index:3;border:0;border-radius:999px;background:#f5c02e;color:#2B1E00;font:inherit;font-weight:900;font-size:1.35rem;padding:16px 24px;box-shadow:0 5px 0 #b8860b;cursor:pointer;touch-action:manipulation;min-width:150px}
.bs-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #b8860b}
.bs-btn:disabled{opacity:.55}
.bs-say{position:absolute;left:50%;top:10%;transform:translateX(-50%);background:rgba(255,255,255,.95);color:#1D2842;border-radius:16px;padding:8px 18px;font-weight:800;font-size:1.2rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:80%;text-align:center}
.bs-say.on{opacity:1}
.bs-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.70);background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);z-index:5}
.bs-end.on{display:flex}
.bs-end .bs-big{font-size:clamp(2rem,7vmin,3.2rem);font-weight:800;text-align:center;color:#1D2842}
.bs-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.bs button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}`;

  const COLORS = {
    rod:   {hex: '#e8302a', adj: 'röd', neut: 'rött', pl: 'röda'},
    bla:   {hex: '#2f6fd6', adj: 'blå', neut: 'blått', pl: 'blå'},
    gron:  {hex: '#3aa64a', adj: 'grön', neut: 'grönt', pl: 'gröna'},
    gul:   {hex: '#f5c02e', adj: 'gul', neut: 'gult', pl: 'gula'},
    svart: {hex: '#2e3238', adj: 'svart', neut: 'svart', pl: 'svarta'},
    vit:   {hex: '#eef1f4', adj: 'vit', neut: 'vitt', pl: 'vita'}
  };
  const TYPES = {
    bil:     {sg: 'bil', pl: 'bilar', w: 120, h: 56},
    buss:    {sg: 'buss', pl: 'bussar', w: 168, h: 64},
    lastbil: {sg: 'lastbil', pl: 'lastbilar', w: 148, h: 60},
    traktor: {sg: 'traktor', pl: 'traktorer', w: 98, h: 74}
  };
  const PARTS = [
    {k: 'motor', def: 'motorn'}, {k: 'dorrar', def: 'dörrarna'}, {k: 'hjul', def: 'hjulen'},
    {k: 'kaross', def: 'karossen'}, {k: 'tak', def: 'taket'}, {k: 'lampor', def: 'lamporna'}
  ];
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
  // Lackens toning: ljus himmel upptill, skarp ljus linje vid skulderlinjen (andel sh av höjden), mörk underkant.
  function paint(g, c, top, bot, sh){
    const L = lumOf(c), k = L > 0.7 ? 0.45 : 1, gr = g.createLinearGradient(0, top, 0, bot);
    gr.addColorStop(0, mix(c, L < 0.2 ? 0.4 : 0.5)); gr.addColorStop(Math.max(0, sh - 0.2), mix(c, 0.18)); gr.addColorStop(sh - 0.03, c);
    gr.addColorStop(sh, mix(c, 0.32)); gr.addColorStop(Math.min(1, sh + 0.04), mix(c, -0.3 * k)); gr.addColorStop(1, mix(c, -0.55 * k));
    return gr;
  }
  const edge = c => mix(c, lumOf(c) > 0.7 ? -0.62 : -0.78);
  function poly(g, pts){ g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
  // Glas: mörk toning, snedställda reflexer och en ljus kant upptill.
  function glassFill(g, pts, top, bot, broken, seed){
    const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, broken ? '#55606b' : '#6a7f96'); gr.addColorStop(0.4, broken ? '#2a333d' : '#22303f'); gr.addColorStop(1, '#0d131a');
    poly(g, pts); g.fillStyle = gr; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#0b0d10'; g.stroke();
    g.save(); poly(g, pts); g.clip();
    const xs = pts.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    g.fillStyle = 'rgba(255,255,255,.14)'; for(let x = x0 + 4; x < x1; x += 22){ g.beginPath(); g.moveTo(x, bot); g.lineTo(x + (bot - top) * 0.8, top); g.lineTo(x + (bot - top) * 0.8 + 7, top); g.lineTo(x + 7, bot); g.closePath(); g.fill(); }
    if(broken){
      // Sprickor ut från en träffpunkt.
      const cx = x0 + (x1 - x0) * (0.3 + (seed % 3) * 0.2), cy = top + (bot - top) * 0.45;
      g.strokeStyle = 'rgba(230,238,245,.85)'; g.lineWidth = 0.9;
      for(let i = 0; i < 7; i++){ const a = i / 7 * Math.PI * 2 + seed, r = 6 + (i % 3) * 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.5 + 1); g.lineTo(cx + Math.cos(a) * r * 1.4, cy + Math.sin(a) * r * 1.4); g.stroke(); }
      g.beginPath(); g.arc(cx, cy, 4, 0, Math.PI * 2); g.stroke();
    }
    g.restore();
  }
  // Hjul: däck med sidovägg, fälgkant, ekrar och nav. flat = punktering, rusty = rostig fälg utan navkapsel.
  function wheelAt(g, x, r, flat, rusty){
    const cy = flat ? -r * 0.84 : -r;
    g.save(); g.translate(x, cy); if(flat) g.scale(1.06, 0.84);
    const ty = g.createRadialGradient(0, 0, r * 0.5, 0, 0, r); ty.addColorStop(0, '#2c2f34'); ty.addColorStop(0.85, '#1a1c20'); ty.addColorStop(1, '#0c0d0f');
    g.fillStyle = ty; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = r * 0.08; g.beginPath(); g.arc(0, 0, r * 0.84, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    const rim = r * 0.62, m = g.createLinearGradient(-rim, -rim, rim, rim);
    if(rusty){ m.addColorStop(0, '#b08458'); m.addColorStop(0.5, '#7a5634'); m.addColorStop(1, '#4e3520'); }
    else { m.addColorStop(0, '#f2f4f6'); m.addColorStop(0.5, '#aab1ba'); m.addColorStop(1, '#6d747d'); }
    g.fillStyle = '#25282d'; g.beginPath(); g.arc(0, 0, rim, 0, Math.PI * 2); g.fill();
    g.fillStyle = m;
    for(let i = 0; i < 5; i++){ const a = i / 5 * Math.PI * 2 - Math.PI / 2, w = 0.2; g.beginPath(); g.moveTo(Math.cos(a - w) * rim * 0.25, Math.sin(a - w) * rim * 0.25);
      g.lineTo(Math.cos(a - w * 0.55) * rim * 0.95, Math.sin(a - w * 0.55) * rim * 0.95); g.lineTo(Math.cos(a + w * 0.55) * rim * 0.95, Math.sin(a + w * 0.55) * rim * 0.95);
      g.lineTo(Math.cos(a + w) * rim * 0.25, Math.sin(a + w) * rim * 0.25); g.closePath(); g.fill(); }
    g.lineWidth = r * 0.1; g.strokeStyle = m; g.beginPath(); g.arc(0, 0, rim, 0, Math.PI * 2); g.stroke();
    g.fillStyle = rusty ? '#5a3e26' : '#d5d9de'; g.beginPath(); g.arc(0, 0, rim * 0.28, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a2d32'; g.beginPath(); g.arc(0, 0, rim * 0.1, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  // Mörka hjulhus bakom hjulen.
  function arch(g, x, r){ g.fillStyle = '#0f1114'; g.beginPath(); g.arc(x, -r - 1, r + 4, Math.PI, 0); g.lineTo(x + r + 4, -8); g.lineTo(x - r - 4, -8); g.closePath(); g.fill(); }
  // Kaross: fyll med lack, lägg glans, kontur.
  function body(g, pts, c, top, bot, sh){
    poly(g, pts); g.fillStyle = paint(g, c, top, bot, sh); g.fill();
    return () => { poly(g, pts); g.lineWidth = 1.5; g.strokeStyle = edge(c); g.lineJoin = 'round'; g.stroke(); };
  }
  function drawVehicle(g, type, colKey, wreck, seed){
    seed = seed || 0;
    const T = TYPES[type], base = COLORS[colKey].hex;
    // Vrakens lack har blekts i solen.
    const c = wreck ? toward(base, '#9a9488', lumOf(base) > 0.7 ? 0.18 : 0.25) : base, hi = mix(c, 0.55), ed = edge(c);
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
    const line = (pts, col, w, a) => { g.globalAlpha = a == null ? 1 : a; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
    const lamp = (x, y, w, h, col) => { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 2) : g.rect(x, y, w, h); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x + 1, y + 1, w - 2, 1.4); };
    const broken = wreck && (seed & 1) === 1, flatI = wreck ? seed % 3 : -1;
    let pts, outline;
    if(type === 'bil'){
      arch(g, 26, 12); arch(g, 94, 12);
      pts = [[3, -13], [3, -27], [6, -33], [13, -35], [32, -37], [40, -48], [48, -53], [80, -53], [88, -51], [100, -37], [112, -34], [117, -28], [117, -13], [110, -10], [109, -12], [106, -20], [100, -25], [94, -26], [88, -25], [82, -20], [79, -12], [41, -12], [38, -20], [32, -25], [26, -26], [20, -25], [14, -20], [11, -12], [6, -10]];
      outline = body(g, pts, c, -53, -10, 0.52);
      line([[8, -29], [60, -30], [112, -29]], '#fff', 1.4, 0.55); line([[8, -27], [60, -28], [112, -27]], ed, 1.6, 0.3);
      line([[36, -36], [46, -50], [80, -50]], '#fff', 1.4, 0.5);
      glassFill(g, [[41, -48], [62, -49], [62, -38], [35, -38]], -50, -38, broken, seed);
      glassFill(g, [[66, -49], [80, -49], [86, -46], [94, -38], [66, -38]], -50, -38, broken && seed > 4, seed + 1);
      line([[64, -37], [64, -13]], ed, 1, 0.8); line([[37, -36], [38, -14]], ed, 1, 0.6); line([[96, -36], [97, -27]], ed, 1, 0.6);
      g.fillStyle = mix(c, -0.4); g.fillRect(52, -32, 8, 2); g.fillRect(84, -32, 7, 2);
      g.fillStyle = c; g.strokeStyle = ed; g.lineWidth = 1; poly(g, [[93, -38], [96, -42], [101, -41], [100, -38]]); g.fill(); g.stroke();
      lamp(110, -31, 7, 5, wreck && seed % 4 === 2 ? '#6b6f75' : '#f4f8fb'); lamp(3, -29, 5, 6, '#c8261c'); lamp(110, -24, 6, 3, '#f28a2e');
      g.fillStyle = '#23262b'; g.fillRect(3, -16, 9, 4); g.fillRect(108, -16, 9, 4);
      outline(); wheelAt(g, 26, 12, flatI === 0, wreck && seed > 5); wheelAt(g, 94, 12, false, wreck && seed === 3);
    }else if(type === 'buss'){
      arch(g, 30, 12); arch(g, 136, 12);
      pts = [[2, -12], [2, -58], [5, -63], [12, -64], [156, -64], [162, -62], [165, -55], [166, -40], [166, -12], [151, -12], [148, -20], [142, -25], [136, -26], [130, -25], [124, -20], [121, -12], [45, -12], [42, -20], [36, -25], [30, -26], [24, -25], [18, -20], [15, -12]];
      outline = body(g, pts, c, -64, -12, 0.55);
      g.fillStyle = '#f4f6f8'; g.fillRect(2, -34, 164, 3.5); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(2, -30.5, 164, 1);
      line([[6, -61], [156, -61], [162, -58]], '#fff', 1.6, 0.55);
      for(let i = 0; i < 5; i++) glassFill(g, [[11 + i * 26, -57], [33 + i * 26, -57], [33 + i * 26, -39], [11 + i * 26, -39]], -57, -39, broken && i === seed % 5, seed + i);
      glassFill(g, [[140, -57], [151, -57], [151, -16], [140, -16]], -57, -16, false, 0);
      glassFill(g, [[154, -57], [159, -57], [164, -40], [154, -40]], -57, -40, false, 0);
      line([[138, -58], [138, -13]], ed, 1.2, 0.9); line([[153, -58], [153, -13]], ed, 1.2, 0.9);
      g.fillStyle = '#23262b'; g.fillRect(2, -20, 164, 8);
      lamp(160, -24, 6, 4, wreck && seed % 4 === 1 ? '#6b6f75' : '#f4f8fb'); lamp(2, -27, 4, 7, '#c8261c');
      g.fillStyle = '#c9ced4'; g.strokeStyle = '#6b7179'; g.lineWidth = 0.8; g.fillRect(60, -68, 40, 4); g.strokeRect(60, -68, 40, 4);
      outline(); wheelAt(g, 30, 12, false, wreck && seed > 5); wheelAt(g, 136, 12, flatI === 1, false);
    }else if(type === 'lastbil'){
      arch(g, 24, 12); arch(g, 70, 12); arch(g, 124, 12);
      // Skåpet: ljusgrå med räfflor; hytten i fordonets färg.
      const box = [[2, -15], [2, -56], [4, -58], [98, -58], [100, -56], [100, -15]];
      poly(g, box); const bg = g.createLinearGradient(0, -58, 0, -15); bg.addColorStop(0, wreck ? '#cfcac0' : '#f4f6f8'); bg.addColorStop(1, wreck ? '#8f897e' : '#b9c0c9'); g.fillStyle = bg; g.fill();
      g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 1; for(let x = 10; x < 100; x += 8){ g.beginPath(); g.moveTo(x, -56); g.lineTo(x, -16); g.stroke(); }
      g.fillStyle = c; g.fillRect(2, -40, 98, 8); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(2, -40, 98, 1.5);
      poly(g, box); g.strokeStyle = '#4a4e55'; g.lineWidth = 1.4; g.stroke();
      pts = [[104, -14], [104, -55], [107, -58], [128, -58], [134, -54], [145, -41], [146, -34], [146, -14], [137, -12], [134, -20], [130, -24], [124, -25], [118, -24], [114, -20], [111, -12]];
      outline = body(g, pts, c, -58, -12, 0.5);
      line([[107, -55], [128, -55], [134, -51]], '#fff', 1.4, 0.55);
      glassFill(g, [[110, -54], [127, -54], [139, -41], [110, -41]], -54, -41, broken, seed);
      line([[126, -40], [127, -15]], ed, 1, 0.8); g.fillStyle = mix(c, -0.4); g.fillRect(116, -36, 7, 2);
      g.fillStyle = '#23262b'; g.fillRect(2, -18, 144, 4);
      lamp(141, -32, 5, 5, wreck && seed % 4 === 3 ? '#6b6f75' : '#f4f8fb'); lamp(2, -26, 4, 6, '#c8261c');
      g.fillStyle = '#9aa1aa'; g.fillRect(101, -60, 3, 46);
      outline(); wheelAt(g, 24, 12, false, wreck && seed > 5); wheelAt(g, 70, 12, flatI === 1, false); wheelAt(g, 124, 12, false, false);
    }else{
      // Traktorn: fronten åt vänster, litet framhjul och stort bakhjul, motorhuv med galler och avgasrör.
      g.fillStyle = '#3a3f47'; g.fillRect(12, -64, 6, 20); g.fillStyle = '#6b7179'; g.fillRect(12, -64, 2, 20); g.fillStyle = '#1a1d22'; g.fillRect(11, -66, 8, 3);
      pts = [[4, -18], [4, -42], [7, -46], [52, -47], [52, -71], [55, -74], [88, -74], [91, -71], [94, -42], [94, -22], [50, -22], [48, -18]];
      outline = body(g, pts, c, -74, -18, 0.62);
      line([[8, -44], [50, -45]], '#fff', 1.6, 0.6); line([[55, -71], [88, -71]], '#fff', 1.4, 0.55);
      g.fillStyle = '#1a1d22'; g.fillRect(4, -40, 6, 18); g.strokeStyle = '#6b7179'; g.lineWidth = 1; for(let y = -38; y < -22; y += 4){ g.beginPath(); g.moveTo(5, y); g.lineTo(9, y); g.stroke(); }
      glassFill(g, [[57, -69], [86, -69], [88, -48], [57, -48]], -69, -48, broken, seed);
      line([[72, -70], [72, -48]], '#0b0d10', 2.2, 1);
      lamp(4, -46, 6, 4, wreck && seed % 4 === 0 ? '#6b6f75' : '#f4f8fb');
      g.fillStyle = '#23262b'; g.fillRect(20, -22, 30, 4);
      outline(); wheelAt(g, 18, 13, flatI === 1, wreck && seed > 5);
      // Stort bakhjul med grova mönster.
      g.save(); g.translate(72, -24); g.strokeStyle = '#2e3136'; g.lineWidth = 5; g.setLineDash([5, 5]); g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.restore();
      wheelAt(g, 72, 24, false, wreck && seed === 2);
    }
    if(wreck){
      // Rost (mjuka bruna fläckar), bucklor (skugga och ljus kant), repor och smuts nedtill.
      g.save(); poly(g, pts); g.clip();
      const spots = [[0.18, 0.4], [0.5, 0.62], [0.8, 0.35], [0.35, 0.78]];
      spots.forEach(([fx, fy], i) => { if(((seed + 1) >> i) & 1 || i === seed % 4){ const x = T.w * fx, y = -T.h * fy - 4, r = 6 + ((seed + i) % 3) * 2;
        const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(110,58,22,.85)'); rg.addColorStop(0.6, 'rgba(150,84,36,.55)'); rg.addColorStop(1, 'rgba(150,84,36,0)');
        g.fillStyle = rg; g.beginPath(); g.ellipse(x, y, r * 1.3, r, 0.3, 0, Math.PI * 2); g.fill(); } });
      const dx = T.w * (0.3 + (seed % 4) * 0.12), dy = -T.h * 0.36;
      const dg = g.createRadialGradient(dx - 2, dy - 2, 0, dx, dy, 9); dg.addColorStop(0, 'rgba(0,0,0,.4)'); dg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = dg; g.beginPath(); g.ellipse(dx, dy, 10, 6, -0.3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1; g.beginPath(); g.ellipse(dx + 1, dy + 1, 9, 5, -0.3, 0.2, 1.8); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.8; for(let i = 0; i < 3; i++){ const sx = T.w * (0.15 + ((seed + i * 3) % 7) * 0.1), sy = -T.h * (0.3 + i * 0.08); g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 14, sy - 3 + i); g.stroke(); }
      const dirt = g.createLinearGradient(0, -T.h * 0.45, 0, 0); dirt.addColorStop(0, 'rgba(90,70,45,0)'); dirt.addColorStop(1, 'rgba(90,70,45,.45)');
      g.fillStyle = dirt; g.fillRect(0, -T.h, T.w, T.h);
      g.restore();
    }
    g.restore();
  }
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
    const partsUsed = PARTS.slice(0, big ? 6 : 4);

    if(!document.getElementById('bs-css')){ const s = document.createElement('style'); s.id = 'bs-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'bs';
    el.innerHTML = `<div class="bs-top"><div class="bs-title">Bilskroten</div>
        <div class="bs-task" aria-live="polite"><canvas width="144" height="80"></canvas><div class="bs-ttext"></div></div>
        <div class="bs-built" aria-live="polite"></div></div>
      <div class="bs-area"><canvas aria-label="Bilskrot med kran, vrak och kross"></canvas><div class="bs-say" aria-live="polite"></div>
        <button type="button" class="bs-btn">⬇ Lyft</button></div>
      <div class="bs-end" role="dialog" aria-live="polite"><div class="bs-big">Den nya bilen är klar! 🎉</div><button type="button">Bygg en till</button></div>`;
    root.append(el);
    const cv = el.querySelector('.bs-area canvas'), g = cv.getContext('2d'), area = el.querySelector('.bs-area');
    const tcv = el.querySelector('.bs-task canvas'), tg = tcv.getContext('2d'), ttext = el.querySelector('.bs-ttext');
    const btn = el.querySelector('.bs-btn'), sayEl = el.querySelector('.bs-say'), builtEl = el.querySelector('.bs-built'), endEl = el.querySelector('.bs-end');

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
    const newWreck = (type, col) => ({id: ++uid, type: type || rnd(Object.keys(TYPES)), col: col || rnd(Object.keys(COLORS)), seed: Math.floor(Math.random() * 8), x: 0, y: GROUND, vy: 0, fx: null});
    let cols = [], crane = {x: 300, tx: 300, y: REST, a: 0, va: 0, vx: 0}, mode = 'idle', carry = null, flying = [], drops = [];
    let task = null, parts = {}, partIdx = 0, need = 0, press = 0, inCrusher = null, finishing = null, hintT = 0, hintOn = null, clock = 0;
    const CAP = big ? 2 : 1;
    function stackY(ci, upTo){ let y = GROUND; for(let i = 0; i < upTo; i++) y -= TYPES[cols[ci][i].type].h + 2; return y; }
    function settle(){ cols.forEach((st, ci) => st.forEach((w, i) => { if(!w.fall && !w.fly){ w.x = COLS[ci] - TYPES[w.type].w / 2; w.y = stackY(ci, i); } })); }
    function fillPile(){
      cols = COLS.map(() => []);
      const n = big ? 7 : 4;
      for(let i = 0; i < n; i++){ const ci = big ? (i < 4 ? i : i - 4) : i; cols[ci].push(newWreck()); }
      settle();
    }
    const allWrecks = () => cols.flat();
    const matches = (w, r) => (!r.col || w.col === r.col) && (!r.type || w.type === r.type);
    function reqText(r, n){
      const C = r.col && COLORS[r.col], T = r.type && TYPES[r.type];
      if(C && T) return n === 1 ? `en ${C.adj} ${T.sg}` : `två ${C.pl} ${T.pl}`;
      if(T) return n === 1 ? `en ${T.sg}` : `två ${T.pl}`;
      return n === 1 ? `ett ${C.neut} vrak` : `två ${C.pl} vrak`;
    }
    const describe = w => `en ${COLORS[w.col].adj} ${TYPES[w.type].sg}`;
    // Nytt uppdrag: utgå från ett vrak som finns i högen, så att det alltid går att lösa.
    function newTask(){
      const part = partsUsed[partIdx], ws = allWrecks();
      const pickW = rnd(ws); let r;
      if(!big) r = Math.random() < 0.5 ? {col: pickW.col} : {type: pickW.type};
      else { const k = Math.random(); r = k < 0.45 ? {col: pickW.col, type: pickW.type} : k < 0.7 ? {col: pickW.col} : {type: pickW.type}; }
      let n = 1;
      if(big && Math.random() < 0.35 && ws.filter(w => matches(w, r)).length >= 2) n = 2;
      task = {part, r, n, done: 0}; hintT = 0; hintOn = null;
      paintTask(true);
    }
    function paintTask(read){
      const r = task.r, left = task.n - task.done;
      ttext.innerHTML = `För att bygga <b>${task.part.def}</b> behöver du <b>${reqText(r, task.n)}</b>!` + (task.n > 1 ? ` (${task.done} av ${task.n})` : '');
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, tcv.width, tcv.height);
      if(r.type){ const T = TYPES[r.type], k = Math.min(130 / T.w, 70 / T.h); tg.setTransform(k, 0, 0, k, (144 - T.w * k) / 2, 76); drawVehicle(tg, r.type, r.col || 'vit', false, 0);
        if(!r.col){ tg.setTransform(1, 0, 0, 1, 0, 0); tg.fillStyle = '#1D2842'; tg.font = 'bold 26px system-ui,sans-serif'; tg.textAlign = 'center'; tg.fillText('?', 124, 30); } }
      else { tg.setTransform(2, 0, 0, 2, 0, 0); drawSwatch(tg, r.col); }
      if(read) speak(`För att bygga ${task.part.def} behöver du ${reqText(r, task.n)}`);
      builtEl.textContent = `🚗 ${built} byggda`;
    }

    // ---------- Kranen ----------
    function underMagnet(){
      const mx = crane.x + Math.sin(crane.a) * (crane.y - RAIL);
      let best = -1, bd = 70;
      COLS.forEach((x, ci) => { const d = Math.abs(x - mx); if(d < bd){ bd = d; best = ci; } });
      return best;
    }
    function act(){
      if(finishing || mode === 'lower' || mode === 'raise' || inCrusher) return;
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
      const txt = carry ? '⬆ Släpp' : '⬇ Lyft', dis = mode === 'lower' || mode === 'raise' || !!inCrusher || !!finishing;
      if(btn.textContent !== txt) btn.textContent = txt;
      if(btn.disabled !== dis) btn.disabled = dis;
    }

    // ---------- Krossen ----------
    function judge(w){
      if(matches(w, task.r)){
        // Krossa: pressen går ned, vraket blir en kub som flyger upp till ritningen.
        let t = 0; press = 0.0001;
        const anim = dt => { t += dt; press = Math.min(1, t / 0.45); w.squash = press; if(t >= 0.45){ return true; } return false; };
        later(crunch, 150);
        flying.push({anim, done: () => {
          task.done++;
          const col = COLORS[w.col].hex;
          const tgt = partPos(task.part.k);
          flying.push(cubeFly(col, (CR.in0 + CR.in1) / 2, 560, tgt[0], tgt[1], () => {
            tone([659, 880, 1175], 0.1, 'sine', 0.08);
            if(task.done >= task.n){ parts[task.part.k] = col; partIdx++; if(partIdx >= partsUsed.length) finish(); else later(newTask, 700); }
            else { paintTask(false); say(`Bra! En till: ${reqText(task.r, 1)}`); }
          }));
          inCrusher = null; press = 0; refill(); paintBtn();
        }});
        say(['Krasch!', 'Mums för krossen!', 'Perfekt!'][Math.floor(Math.random() * 3)], 1400);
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
    let cubes = [];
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
    function finish(){
      finishing = {t: 0}; paintBtn();
      built++; try{ store.set('byggda-' + (big ? 'big' : 'small'), String(built)); }catch(e){}
      builtEl.textContent = `🚗 ${built} byggda`;
      later(() => { tone([392, 494], 0.14, 'square', 0.25, 0.3); speak('Den nya bilen är klar! Tuut tuut!'); }, 300);
      later(() => { endEl.classList.add('on'); [523, 659, 784, 1047].forEach((f, i) => later(() => tone([f], 0.1), i * 110)); if(typeof opts.onFinish === 'function') opts.onFinish(); }, 3200);
    }
    function newBlueprint(){ parts = {}; partIdx = 0; finishing = null; endEl.classList.remove('on'); paintBtn(); newTask(); }

    // ---------- Ritningen ----------
    const PART_XY = {motor: [0.78, 0.6], dorrar: [0.48, 0.62], hjul: [0.25, 0.86], kaross: [0.3, 0.6], tak: [0.5, 0.33], lampor: [0.93, 0.62]};
    const partPos = k => [BP.x + BP.w * PART_XY[k][0], BP.y + 34 + (BP.h - 44) * PART_XY[k][1]];
    function drawNewCar(gx, gy, sc, fullColor){
      // Ny bil: kaross, tak, dörrar, motor (huv), hjul och lampor, var och en i sin färg med blank lack.
      // Delar som saknas är streckade som på en ritning.
      const P = k => fullColor || parts[k] || (partsUsed.some(p => p.k === k) ? null : '#c6ccd4');
      g.save(); g.translate(gx, gy); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
      const part = (k, path, top, bot, sh, after) => {
        const c = P(k); g.beginPath(); path(); g.closePath();
        if(c){ g.fillStyle = paint(g, c, top, bot, sh); g.fill(); g.setLineDash([]); g.strokeStyle = edge(c); g.lineWidth = 1.6; g.stroke(); }
        else { g.setLineDash([7, 6]); g.strokeStyle = '#2f6fd6'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]); }
        if(after) after(c);
      };
      const hc = P('hjul');
      if(hc) [50, 186].forEach(x => { g.fillStyle = '#0f1114'; g.beginPath(); g.arc(x, 108, 27, Math.PI, 0); g.closePath(); g.fill(); });
      part('kaross', () => { g.moveTo(10, 108); g.lineTo(10, 82); g.quadraticCurveTo(12, 70, 28, 68); g.lineTo(150, 63); g.lineTo(150, 108); }, 60, 110, 0.45,
        c => { if(c){ g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 74); g.lineTo(148, 68); g.stroke(); } });
      part('motor', () => { g.moveTo(150, 63); g.lineTo(198, 67); g.quadraticCurveTo(222, 72, 225, 88); g.lineTo(226, 108); g.lineTo(150, 108); }, 60, 110, 0.45,
        c => { if(c){ g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(154, 66); g.lineTo(198, 70); g.quadraticCurveTo(216, 74, 220, 84); g.stroke(); } });
      part('tak', () => { g.moveTo(52, 67); g.quadraticCurveTo(66, 44, 84, 36); g.lineTo(136, 35); g.quadraticCurveTo(150, 40, 168, 65); }, 34, 68, 0.9, c => {
        const pane = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
        if(c){ const gl = g.createLinearGradient(0, 40, 0, 64); gl.addColorStop(0, '#6a7f96'); gl.addColorStop(0.45, '#22303f'); gl.addColorStop(1, '#0d131a');
          g.fillStyle = gl; pane([[66, 63], [80, 44], [106, 41], [106, 63]]); g.fill(); pane([[112, 63], [112, 41], [134, 41], [154, 63]]); g.fill();
          g.fillStyle = 'rgba(255,255,255,.15)'; pane([[78, 63], [94, 42], [100, 42], [84, 63]]); g.fill(); pane([[120, 63], [134, 42], [139, 42], [125, 63]]); g.fill(); }
        else { g.fillStyle = 'rgba(47,111,214,.08)'; pane([[66, 63], [80, 44], [106, 41], [106, 63]]); g.fill(); pane([[112, 63], [112, 41], [134, 41], [154, 63]]); g.fill(); } });
      part('dorrar', () => { g.moveTo(64, 70); g.lineTo(150, 67); g.lineTo(150, 104); g.lineTo(64, 104); }, 66, 106, 0.3, c => {
        if(c){ g.strokeStyle = edge(c); g.lineWidth = 1.4; g.beginPath(); g.moveTo(107, 68.5); g.lineTo(107, 104); g.stroke();
          g.fillStyle = mix(c, -0.45); g.fillRect(90, 80, 12, 3); g.fillRect(134, 79, 12, 3); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(90, 80, 12, 1); g.fillRect(134, 79, 12, 1); } });
      const lc = P('lampor');
      const lampShape = (x, y, w, h) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 3) : g.rect(x, y, w, h); };
      if(lc){ lampShape(208, 76, 16, 9); g.fillStyle = '#0d1014'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1; g.stroke();
        g.fillStyle = lc === '#c6ccd4' ? lc : '#f4fbff'; lampShape(210, 78, 12, 3); g.fill(); g.fillStyle = lc === '#c6ccd4' ? lc : lc; g.beginPath(); g.arc(219, 82.5, 2, 0, Math.PI * 2); g.fill();
        lampShape(8, 76, 9, 10); g.fillStyle = lc === '#c6ccd4' ? lc : '#d42a1e'; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(9, 77, 7, 1.4); }
      else { g.setLineDash([5, 5]); g.strokeStyle = '#2f6fd6'; g.lineWidth = 2; lampShape(208, 76, 16, 9); g.stroke(); lampShape(8, 76, 9, 10); g.stroke(); g.setLineDash([]); }
      [50, 186].forEach(x => {
        if(hc){
          const ty = g.createRadialGradient(x, 110, 11, x, 110, 22); ty.addColorStop(0, '#2c2f34'); ty.addColorStop(0.85, '#1a1c20'); ty.addColorStop(1, '#0c0d0f');
          g.fillStyle = ty; g.beginPath(); g.arc(x, 110, 22, 0, Math.PI * 2); g.fill();
          const m = g.createLinearGradient(x - 13, 97, x + 13, 123); m.addColorStop(0, mix(hc, 0.6)); m.addColorStop(0.5, hc); m.addColorStop(1, mix(hc, -0.5));
          g.fillStyle = '#25282d'; g.beginPath(); g.arc(x, 110, 13, 0, Math.PI * 2); g.fill();
          g.fillStyle = m; for(let i = 0; i < 5; i++){ const a = i / 5 * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.moveTo(x + Math.cos(a - 0.22) * 3.5, 110 + Math.sin(a - 0.22) * 3.5);
            g.lineTo(x + Math.cos(a - 0.12) * 12.5, 110 + Math.sin(a - 0.12) * 12.5); g.lineTo(x + Math.cos(a + 0.12) * 12.5, 110 + Math.sin(a + 0.12) * 12.5); g.lineTo(x + Math.cos(a + 0.22) * 3.5, 110 + Math.sin(a + 0.22) * 3.5); g.closePath(); g.fill(); }
          g.strokeStyle = m; g.lineWidth = 2.4; g.beginPath(); g.arc(x, 110, 13, 0, Math.PI * 2); g.stroke();
          g.fillStyle = '#d5d9de'; g.beginPath(); g.arc(x, 110, 3.5, 0, Math.PI * 2); g.fill();
        }else{ g.beginPath(); g.arc(x, 110, 22, 0, Math.PI * 2); g.setLineDash([7, 6]); g.strokeStyle = '#2f6fd6'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]); }
      });
      g.restore();
    }
    // Bakgrunden (himmel, skrothögar långt bort, nätstängsel, mark) ändras aldrig och ritas en gång per storlek
    // till en egen bild. Vraken ritas också en gång per sort, färg och skada och återanvänds sedan.
    let bgCv = null, sprites = new Map(), bpCv = null, bpKey = '';
    function makeBg(){
      bgCv = document.createElement('canvas'); bgCv.width = cv.width; bgCv.height = cv.height;
      const b = bgCv.getContext('2d');
      b.fillStyle = '#cfe3f2'; b.fillRect(0, 0, bgCv.width, bgCv.height);
      b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      b.beginPath(); b.rect(0, 0, VW, VH); b.clip();
      const sky = b.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, '#7fb8e8'); sky.addColorStop(0.6, '#bfdcf3'); sky.addColorStop(1, '#eef4f8'); b.fillStyle = sky; b.fillRect(0, 0, VW, GROUND);
      // Moln.
      b.fillStyle = 'rgba(255,255,255,.88)'; [[160, 150, 1], [430, 110, 0.8], [600, 200, 0.6]].forEach(([x, y, k]) => { b.beginPath(); [[0, 0, 30], [28, -10, 24], [52, 2, 26], [24, 8, 26]].forEach(([dx, dy, r]) => { b.moveTo(x + dx * k + r * k, y + dy * k); b.arc(x + dx * k, y + dy * k, r * k, 0, Math.PI * 2); }); b.fill(); });
      // Skrothögar långt bort, i dis.
      const pile = (x0, w, h, col) => { b.fillStyle = col; b.beginPath(); b.moveTo(x0, 480); for(let i = 0; i <= 12; i++){ const t = i / 12, x = x0 + w * t, y = 480 - h * Math.sin(Math.PI * t) * (0.8 + 0.2 * Math.sin(i * 2.3)); b.lineTo(x, y); } b.lineTo(x0 + w, 480); b.closePath(); b.fill(); };
      pile(-40, 360, 120, '#a9b6c4'); pile(260, 300, 90, '#9fadbc'); pile(520, 340, 140, '#a9b6c4');
      // Konturer av gamla bilar i högarna.
      b.fillStyle = 'rgba(120,132,146,.55)'; [[70, 446], [210, 430], [360, 452], [600, 420], [700, 446], [480, 460]].forEach(([x, y], i) => { b.save(); b.translate(x, y); b.rotate((i % 3 - 1) * 0.25); b.beginPath(); b.moveTo(-26, 6); b.lineTo(-26, -4); b.lineTo(-12, -6); b.lineTo(-6, -14); b.lineTo(12, -14); b.lineTo(18, -6); b.lineTo(28, -4); b.lineTo(28, 6); b.closePath(); b.fill(); b.restore(); });
      // Nätstängsel: stolpar, överliggare och ett rombmönster.
      b.save(); b.beginPath(); b.rect(0, 470, VW, 170); b.clip();
      b.strokeStyle = 'rgba(110,120,132,.55)'; b.lineWidth = 1.2;
      for(let x = -200; x < VW + 200; x += 16){ b.beginPath(); b.moveTo(x, 470); b.lineTo(x + 170, 640); b.stroke(); b.beginPath(); b.moveTo(x, 470); b.lineTo(x - 170, 640); b.stroke(); }
      b.restore();
      for(let x = 0; x < VW; x += 130){ const pg2 = b.createLinearGradient(x, 0, x + 8, 0); pg2.addColorStop(0, '#c9ced4'); pg2.addColorStop(1, '#6b7179'); b.fillStyle = pg2; b.fillRect(x, 462, 8, 178); }
      const rail = b.createLinearGradient(0, 466, 0, 474); rail.addColorStop(0, '#d5d9de'); rail.addColorStop(1, '#7d848d'); b.fillStyle = rail; b.fillRect(0, 466, VW, 7);
      // Marken: grus med stenar och oljefläckar, mörkare längre fram.
      const gr = b.createLinearGradient(0, GROUND, 0, VH); gr.addColorStop(0, '#9a8064'); gr.addColorStop(1, '#6e5842'); b.fillStyle = gr; b.fillRect(0, GROUND, VW, VH - GROUND);
      b.fillStyle = 'rgba(60,45,30,.35)'; b.fillRect(0, GROUND, VW, 3);
      for(let i = 0; i < 140; i++){ const x = (i * 71.3) % VW, y = GROUND + 6 + (i * 29.7) % (VH - GROUND - 8), r = 1 + (i % 4) * 0.7; b.fillStyle = i % 3 ? 'rgba(70,55,40,.5)' : 'rgba(200,185,160,.5)'; b.beginPath(); b.ellipse(x, y, r * 1.5, r, 0, 0, Math.PI * 2); b.fill(); }
      b.fillStyle = 'rgba(20,20,30,.18)'; [[180, 668, 40], [520, 676, 30], [400, 655, 22]].forEach(([x, y, r]) => { b.beginPath(); b.ellipse(x, y, r, r * 0.25, 0, 0, Math.PI * 2); b.fill(); });
    }
    function sprite(type, col, seed){
      const res = Math.round(scale * dpr * 4) / 4, key = type + '|' + col + '|' + seed + '|' + res;
      let s = sprites.get(key);
      if(!s){
        const T = TYPES[type], pad = 8, c = document.createElement('canvas');
        c.width = Math.ceil((T.w + pad * 2) * res); c.height = Math.ceil((T.h + pad * 2) * res);
        const sg = c.getContext('2d'); sg.setTransform(res, 0, 0, res, pad * res, (T.h + pad) * res);
        drawVehicle(sg, type, col, true, seed);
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
          if(top && !top.fall && !top.fly){ cols[ci].pop(); carry = top; tone([110, 220], 0.12, 'square', 0.04, 0.12); }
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
          if(w.y >= 600){ w.y = 600; w.fall = false; tone([90], 0.12, 'square', 0, 0.1); judge(w); return false; }
        }else{
          const ci = cols.findIndex(st => st.includes(w)), floor = stackY(ci, cols[ci].indexOf(w));
          if(w.y >= floor){ w.y = floor; w.fall = false; tone([120], 0.08, 'square', 0, 0.08); settle(); return false; }
        }
        return true;
      }
      // Nya animationer som startas inifrån en annan (kuben efter krossen) hamnar i den nya listan.
      const curFly = flying; flying = [];
      curFly.forEach(f => { if(f.anim(dt)) f.done(); else flying.push(f); });
      if(finishing) finishing.t += dt;
      // Ledtråd: efter en stund utan att något händer pulserar en ring runt ett vrak som passar.
      if(!finishing && !carry && mode === 'idle' && !inCrusher){
        hintT += dt;
        if(hintT > (big ? 18 : 10) && !hintOn){ hintOn = allWrecks().find(w => matches(w, task.r)) || null; }
      }
    }

    // ---------- Ritning ----------
    let scale = 1, ox = 0, oy = 0, dpr = 1;
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
      scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2;
      bgCv = null;
    }
    const steel = (x0, y0, x1, y1, a, b) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
    function draw(){
      if(!bgCv) makeBg();
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bgCv, 0, 0);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      // Ritningen ändras bara när en del blir klar: den ritas en gång och kopieras sedan som en bild.
      const bpk = JSON.stringify(parts) + '|' + cv.width + 'x' + cv.height, bx = Math.floor((ox + (BP.x - 2) * scale) * dpr), by = Math.floor((oy + (BP.y - 2) * scale) * dpr),
        bw = Math.ceil((BP.w + 12) * scale * dpr), bh = Math.ceil((BP.h + 12) * scale * dpr);
      if(bpCv && bpKey === bpk){ g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bpCv, bx, by); g.restore(); }
      else {
      // Ritningen på väggen: blått ritpapper med rutnät, skugga och fästen i hörnen.
      g.fillStyle = 'rgba(0,0,0,.18)'; rr(BP.x + 5, BP.y + 7, BP.w, BP.h, 14); g.fill();
      g.fillStyle = steel(0, BP.y, 0, BP.y + BP.h, '#2a61a8', '#173f78'); rr(BP.x, BP.y, BP.w, BP.h, 14); g.fill();
      g.strokeStyle = '#e3eefb'; g.lineWidth = 3; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; for(let x = BP.x + 12; x < BP.x + BP.w; x += 16){ g.beginPath(); g.moveTo(x, BP.y + 4); g.lineTo(x, BP.y + BP.h - 4); g.stroke(); }
      for(let y = BP.y + 12; y < BP.y + BP.h; y += 16){ g.beginPath(); g.moveTo(BP.x + 4, y); g.lineTo(BP.x + BP.w - 4, y); g.stroke(); }
      g.fillStyle = '#fff'; g.font = 'bold 18px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('RITNING: NY BIL', BP.x + 14, BP.y + 26);
      g.fillStyle = 'rgba(255,255,255,.94)'; rr(BP.x + 10, BP.y + 36, BP.w - 20, BP.h - 46, 10); g.fill();
      [[BP.x + 8, BP.y + 8], [BP.x + BP.w - 8, BP.y + 8], [BP.x + 8, BP.y + BP.h - 8], [BP.x + BP.w - 8, BP.y + BP.h - 8]].forEach(([x, y]) => { g.fillStyle = '#c9ced4'; g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill(); });
      drawNewCar(BP.x + 12, BP.y + 40, 1.08, null);
      bpCv = bpCv || document.createElement('canvas'); bpCv.width = bw; bpCv.height = bh; bpCv.getContext('2d').drawImage(cv, bx, by, bw, bh, 0, 0, bw, bh); bpKey = bpk;
      }
      if(task && !finishing){ const [px, py] = partPos(task.part.k); g.strokeStyle = '#f5c02e'; g.lineWidth = 4; g.globalAlpha = 0.6 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(px, py, 20, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      // Krossen (bakre del): stålram och mörk öppning med räfflade väggar.
      g.fillStyle = steel(CR.x0, 0, CR.x1, 0, '#6b7380', '#3e444d'); g.fillRect(CR.x0, CR.mouth, CR.x1 - CR.x0, GROUND - CR.mouth);
      g.fillStyle = steel(0, CR.mouth, 0, GROUND, '#1e2228', '#33383f'); g.fillRect(CR.in0, CR.mouth + 10, CR.in1 - CR.in0, GROUND - CR.mouth - 20);
      g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 2; for(let x = CR.in0 + 14; x < CR.in1; x += 18){ g.beginPath(); g.moveTo(x, CR.mouth + 12); g.lineTo(x, GROUND - 12); g.stroke(); }
      // Skuggor under vraken på marken, sedan vraken.
      const shadow = w => { if(w.y < GROUND - 4) return; const T = TYPES[w.type]; g.fillStyle = 'rgba(30,22,14,.32)'; g.beginPath(); g.ellipse(w.x + T.w / 2, GROUND + 2, T.w * 0.55, 6, 0, 0, Math.PI * 2); g.fill(); };
      cols.forEach(st => st.forEach(w => { if(w !== carry) shadow(w); }));
      cols.forEach(st => st.forEach(w => { if(w === carry) return; drawWreckAt(w); }));
      drops.forEach(w => { if(w.target === 'pile' && !cols.some(st => st.includes(w))) drawWreckAt(w); });
      if(inCrusher) drawWreckAt(inCrusher);
      // Pressen: bom, hydraulkolv i krom och en tung pressplatta.
      const py = CR.mouth - 60 + press * 120;
      // Pressens bom sitter strax ovanför krossen, så att kolven inte skymmer ritningen.
      const boomY = 318;
      g.fillStyle = steel(0, boomY, 0, boomY + 18, '#7d8590', '#454b54'); g.fillRect(CR.x0 + 6, boomY, CR.x1 - CR.x0 - 12, 18);
      g.fillStyle = steel(CR.x0, 0, CR.x0 + 14, 0, '#7d8590', '#3e444d'); g.fillRect(CR.x0 + 6, boomY, 14, CR.mouth - boomY);
      g.fillStyle = steel(CR.x1 - 20, 0, CR.x1 - 6, 0, '#7d8590', '#3e444d'); g.fillRect(CR.x1 - 20, boomY, 14, CR.mouth - boomY);
      g.fillStyle = '#c9ced4'; for(let x = CR.x0 + 16; x < CR.x1 - 10; x += 22){ g.beginPath(); g.arc(x, boomY + 9, 2, 0, Math.PI * 2); g.fill(); }
      const cx = (CR.in0 + CR.in1) / 2;
      g.fillStyle = steel(cx - 16, 0, cx + 16, 0, '#4a5059', '#2e3238'); g.fillRect(cx - 16, boomY + 18, 32, 40);
      g.fillStyle = steel(cx - 8, 0, cx + 8, 0, '#f4f6f8', '#7d848d'); g.fillRect(cx - 8, boomY + 58, 16, Math.max(0, py - boomY - 58));
      g.fillStyle = steel(0, py, 0, py + 26, '#a9b0b9', '#5b6470'); g.fillRect(CR.in0 + 6, py, CR.in1 - CR.in0 - 12, 26);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(CR.in0 + 6, py + 22, CR.in1 - CR.in0 - 12, 4);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(CR.in0 + 6, py, CR.in1 - CR.in0 - 12, 2);
      // Krossens front: varningsrand, plåt med nitar och skylt.
      g.fillStyle = '#f5c02e'; g.fillRect(CR.x0, CR.mouth - 8, CR.x1 - CR.x0, 18); g.fillStyle = INK;
      for(let x = CR.x0; x < CR.x1; x += 24){ g.beginPath(); g.moveTo(x, CR.mouth - 8); g.lineTo(x + 12, CR.mouth - 8); g.lineTo(x, CR.mouth + 10); g.closePath(); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(CR.x0, CR.mouth - 8, CR.x1 - CR.x0, 2);
      g.fillStyle = steel(0, 560, 0, 640, '#5b6470', '#353a42'); g.fillRect(CR.x0, 560, CR.x1 - CR.x0, 80);
      g.fillStyle = '#9aa1aa'; for(let x = CR.x0 + 10; x < CR.x1; x += 30){ g.beginPath(); g.arc(x, 568, 2.2, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(x, 632, 2.2, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#f5c02e'; rr((CR.x0 + CR.x1) / 2 - 64, 584, 128, 38, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
      g.fillStyle = INK; g.font = 'bold 26px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('KROSS', (CR.x0 + CR.x1) / 2, 612);
      // Ledtråd.
      if(hintOn && cols.some(st => st.includes(hintOn))){ const T = TYPES[hintOn.type]; g.strokeStyle = '#f5c02e'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4;
        g.beginPath(); g.ellipse(hintOn.x + T.w / 2, hintOn.y - T.h / 2, T.w / 2 + 16, T.h / 2 + 16, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      // Kranen: fackverksbalk i gult stål på två ben.
      g.fillStyle = steel(0, RAIL - 12, 0, RAIL + 4, '#ffd34d', '#c48f00'); g.fillRect(20, RAIL - 12, VW - 40, 16);
      g.strokeStyle = '#a87a00'; g.lineWidth = 2; g.beginPath(); for(let x = 24; x < VW - 30; x += 24){ g.moveTo(x, RAIL - 10); g.lineTo(x + 12, RAIL + 2); g.lineTo(x + 24, RAIL - 10); } g.stroke();
      g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(20, RAIL - 12, VW - 40, 2);
      [20, VW - 36].forEach(x => { g.fillStyle = steel(x, 0, x + 16, 0, '#ffd34d', '#b88400'); g.fillRect(x, RAIL, 16, GROUND - RAIL);
        g.fillStyle = INK; for(let y = GROUND - 40; y < GROUND; y += 16){ g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y + 8); g.lineTo(x + 16, y + 14); g.lineTo(x, y + 6); g.closePath(); g.fill(); }
        g.fillStyle = '#3a3f47'; g.fillRect(x - 6, GROUND - 6, 28, 6); });
      const mx = crane.x + Math.sin(crane.a) * (crane.y - RAIL), my = crane.y;
      // Vagnen med hjul på balken.
      g.fillStyle = steel(0, RAIL - 18, 0, RAIL + 10, '#5b6470', '#2e3238'); rr(crane.x - 32, RAIL - 18, 64, 28, 5); g.fill();
      g.fillStyle = '#f5c02e'; g.fillRect(crane.x - 26, RAIL - 12, 52, 6); g.fillStyle = INK; [-20, 20].forEach(dx => { g.beginPath(); g.arc(crane.x + dx, RAIL - 18, 5, 0, Math.PI * 2); g.fill(); });
      // Vajer (två trådar) till magneten.
      g.strokeStyle = '#2a2d32'; g.lineWidth = 2; g.beginPath(); g.moveTo(crane.x - 3, RAIL + 10); g.lineTo(mx - 3, my); g.moveTo(crane.x + 3, RAIL + 10); g.lineTo(mx + 3, my); g.stroke();
      if(carry) drawWreckAt(carry);
      // Magneten: blank stålskiva med röd kant och fäste; den lyser svagt när den håller något.
      g.fillStyle = steel(0, my - 8, 0, my, '#8a929c', '#3a3f47'); rr(mx - 8, my - 8, 16, 10, 3); g.fill();
      g.fillStyle = steel(0, my, 0, my + 20, '#6b7380', '#22262b'); rr(mx - 36, my, 72, 20, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(mx - 32, my + 2, 64, 2);
      g.fillStyle = '#c9342a'; g.fillRect(mx - 36, my + 13, 72, 6); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(mx - 36, my + 13, 72, 1.4);
      if(carry){ g.strokeStyle = 'rgba(245,192,46,.85)'; g.lineWidth = 2; [-22, 0, 22].forEach(dx => { g.beginPath(); g.moveTo(mx + dx, my + 21); g.lineTo(mx + dx + Math.sin(clock * 20 + dx) * 3, my + 31); g.stroke(); }); }
      // Kuber som flyger till ritningen: hoppressad plåt i vrakets färg med veck.
      cubes.forEach(c => { const s = 30 * (c.s || 1), x = c.x - s / 2, y = c.y - s / 2;
        g.fillStyle = steel(x, y, x + s, y + s, mix(c.col, 0.35), mix(c.col, -0.45)); g.fillRect(x, y, s, s);
        g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.2; for(let i = 1; i < 4; i++){ g.beginPath(); g.moveTo(x, y + s * i / 4 + (i % 2 ? 2 : -2)); g.lineTo(x + s * 0.5, y + s * i / 4); g.lineTo(x + s, y + s * i / 4 + (i % 2 ? -2 : 2)); g.stroke(); }
        g.strokeStyle = edge(c.col); g.lineWidth = 1.5; g.strokeRect(x, y, s, s); });
      // Den färdiga bilen kör iväg.
      if(finishing){ const t = finishing.t, x = -260 + t * 420; g.fillStyle = 'rgba(30,22,14,.3)'; g.beginPath(); g.ellipse(x + 118, GROUND + 2, 120, 7, 0, 0, Math.PI * 2); g.fill(); drawNewCar(x, GROUND - 134, 1.0, null); }
    }
    function drawWreckAt(w){
      const T = TYPES[w.type], s = sprite(w.type, w.col, w.seed);
      g.save(); g.translate(w.x, w.y);
      if(w.squash){ const k = 1 - w.squash * 0.7; g.translate(T.w * (1 - k) / 2, 0); g.scale(k, 1 - w.squash * 0.6); }
      g.drawImage(s.c, -s.pad, -T.h - s.pad, s.c.width / s.res, s.c.height / s.res); g.restore();
    }

    // ---------- Styrning ----------
    // k: om sidan visas förminskad (t.ex. skalad i en ram) skiljer sig visad och verklig storlek; räkna om fingrets läge.
    const toWorld = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / (r.width || 1); return [((e.clientX - r.left) * k - ox) / scale, ((e.clientY - r.top) * k - oy) / scale]; };
    let dragging = false;
    const aim = e => { const [x] = toWorld(e); crane.tx = Math.max(60, Math.min(VW - 60, x)); hintT = 0; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} dragging = true; actx(); aim(e); });
    cv.addEventListener('pointermove', e => { if(dragging) aim(e); });
    const up = () => { dragging = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    btn.addEventListener('click', () => { actx(); act(); });
    const onKey = e => {
      if(e.key === 'ArrowLeft'){ crane.tx = Math.max(60, crane.tx - 80); e.preventDefault(); }
      else if(e.key === 'ArrowRight'){ crane.tx = Math.min(VW - 60, crane.tx + 80); e.preventDefault(); }
      else if(e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown'){ e.preventDefault(); act(); }
    };
    window.addEventListener('keydown', onKey);
    endEl.querySelector('button').addEventListener('click', newBlueprint);

    let raf = 0, last = 0;
    // När inget rör sig (kranen står still, inga vrak faller eller flyger) räcker 15 bilder per sekund för den
    // pulserande ringen på ritningen; annars 60. Sparar batteri.
    let idleN = 0;
    function frame(t){
      raf = requestAnimationFrame(frame); const dt = Math.min(0.04, (t - (last || t)) / 1000); last = t; step(dt);
      const busy = mode !== 'idle' || flying.length || drops.length || finishing || inCrusher || dragging || cubes.length ||
        Math.abs(crane.tx - crane.x) > 0.5 || Math.abs(crane.a) > 0.002 || Math.abs(crane.va) > 0.002;
      if(busy || ++idleN % 4 === 0) draw();
      if(Math.floor(clock * 10) % 3 === 0) paintBtn();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); fillPile(); newBlueprint(); raf = requestAnimationFrame(frame);

    return {
      stop(){ cancelAnimationFrame(raf); motorHum(false); timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {state: () => ({mode, carry: carry && {type: carry.type, col: carry.col}, task: task && {part: task.part.k, r: task.r, n: task.n, done: task.done}, partIdx, parts: Object.keys(parts), finishing: !!finishing, inCrusher: !!inCrusher, crane: {x: crane.x, y: crane.y}, built}),
        cols: () => cols.map(st => st.map(w => ({type: w.type, col: w.col, fall: !!w.fall}))), COLS, CR, act, setTarget: x => { crane.tx = x; }, step}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'bilskroten', title: 'Bilskroten', icon: '🏗️',
    about: 'Kör kranen med magneten och lyft rätt bilvrak till krossen – varje vrak blir en del till en ny bil. Liten: fyra delar, en färg eller sort. Stor: sex delar, kombinationer och vrak staplade på varandra.',
    start
  });
})();

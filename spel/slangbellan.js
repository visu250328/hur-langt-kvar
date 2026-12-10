/* Slangbellan – skjut bollen mot tornet och få loss alla stjärnor.
   Obegränsat antal skott, stillastående kamera. Kräver fysikbiblioteket Matter.js
   (spel/lib/matter.min.js), som laddas före spelet.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.sb{height:100%;display:flex;flex-direction:column;gap:12px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.sb-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px}
.sb-title{font-size:1.7rem;font-weight:800;line-height:1}
.sb-stars{font-size:1.6rem;font-weight:800;line-height:1;background:var(--card,#fff);border-radius:999px;padding:6px 16px;box-shadow:inset 0 0 0 3px var(--done,#F2B33D);letter-spacing:.05em}
.sb-top{flex-wrap:wrap}
.sb-banor{display:flex;gap:8px;margin-left:auto}
.sb-bana{width:40px;height:40px;border-radius:50%;border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;font-size:1.1rem;cursor:pointer;
  box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:grid;place-items:center;padding:0}
.sb-bana.done{background:var(--done,#F2B33D);color:#2B1E00;box-shadow:none}
.sb-bana.cur{box-shadow:0 0 0 3px var(--sky,#DCEAF6),0 0 0 6px var(--accent,#2F6FD6)}
.sb-bana:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.sb-new{border:2px solid var(--line,#C6D1DF);background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;border-radius:999px;padding:5px 14px;cursor:pointer;flex:none}
.sb-new.sure{background:var(--done,#F2B33D);border-color:var(--done,#F2B33D);color:#2B1E00}
.sb-stage{flex:1;min-height:0;position:relative}
.sb-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;border-radius:22px}
.sb-new:focus-visible,.sb-end button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.sb-msg{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:24px;font-weight:700}
.sb-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;
  background:rgba(220,234,246,0.55);background:color-mix(in srgb,var(--sky,#DCEAF6) 55%,transparent);border-radius:inherit;z-index:5}
.sb-end.on{display:flex}
.sb-end .big{font-size:clamp(2.4rem,8vmin,4.5rem);font-weight:800;line-height:1;text-shadow:0 0 12px var(--sky,#DCEAF6)}
.sb-end .stars{font-size:clamp(2.4rem,8vmin,4.5rem);line-height:1}
.sb-end.on .stars{animation:sb-hop .8s ease-out 2}
.sb-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.3rem;font-weight:800;border-radius:18px;padding:12px 26px;cursor:pointer;margin-top:8px}
@keyframes sb-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px)}}
@media (prefers-reduced-motion: reduce){ .sb-end.on .stars{animation:none} }`;

  // ---------- Banan, i världens mått 1200 × 700 ----------
  const W = 1200, H = 700, GROUND = 640;
  const SLING = {x: 210, y: 500};          // där bollen ligger innan den skjuts
  const MAX_PULL = 150, POWER = 0.135;     // hur långt man kan dra och hur hårt det skjuter
  const STAR_R = 22, STAR_MOVE = 40;       // en stjärna är loss när den flyttats 40 enheter
  // Banorna. x, y är mitten och w, h bredd och höjd. fast: true är sten som inte rör sig.
  const BANOR = [
    {name: 'Tornet',
     blocks: [
       {x: 850, y: 570, w: 30, h: 140}, {x: 990, y: 570, w: 30, h: 140},
       {x: 920, y: 488, w: 210, h: 24},
       {x: 875, y: 451, w: 50, h: 50}, {x: 965, y: 451, w: 50, h: 50},
       {x: 920, y: 416, w: 150, h: 20},
       {x: 1110, y: 590, w: 40, h: 100}
     ],
     stars: [{x: 920, y: 384}, {x: 920, y: 618}, {x: 1110, y: 518}]},
    {name: 'Två torn',
     blocks: [
       {x: 670, y: 590, w: 30, h: 100}, {x: 740, y: 590, w: 30, h: 100},
       {x: 705, y: 530, w: 110, h: 20},
       {x: 1000, y: 610, w: 60, h: 60}, {x: 1000, y: 550, w: 60, h: 60}, {x: 1000, y: 490, w: 60, h: 60}
     ],
     stars: [{x: 705, y: 498}, {x: 1000, y: 438}, {x: 1110, y: 618}]},
    {name: 'Höga tornet',
     blocks: [
       {x: 880, y: 580, w: 30, h: 120}, {x: 980, y: 580, w: 30, h: 120},
       {x: 930, y: 510, w: 150, h: 20},
       {x: 895, y: 450, w: 26, h: 100}, {x: 965, y: 450, w: 26, h: 100},
       {x: 930, y: 390, w: 120, h: 20},
       {x: 930, y: 355, w: 50, h: 50}
     ],
     stars: [{x: 930, y: 308}, {x: 930, y: 478}, {x: 930, y: 618}]},
    {name: 'Muren',
     blocks: [
       {x: 740, y: 615, w: 50, h: 50}, {x: 740, y: 565, w: 50, h: 50}, {x: 740, y: 515, w: 50, h: 50},
       {x: 900, y: 600, w: 30, h: 80}, {x: 1000, y: 600, w: 30, h: 80},
       {x: 950, y: 550, w: 150, h: 20}
     ],
     stars: [{x: 740, y: 468}, {x: 920, y: 518}, {x: 985, y: 518}]},
    {name: 'Hyllan',
     blocks: [
       {x: 930, y: 380, w: 230, h: 24, fast: true}, {x: 1033, y: 516, w: 24, h: 248, fast: true},
       {x: 865, y: 333, w: 26, h: 70}, {x: 995, y: 333, w: 26, h: 70},
       {x: 930, y: 289, w: 180, h: 18},
       {x: 780, y: 615, w: 50, h: 50}, {x: 780, y: 565, w: 50, h: 50}
     ],
     stars: [{x: 930, y: 258}, {x: 930, y: 346}, {x: 930, y: 618}]},
    {name: 'Pyramiden',
     blocks: [
       {x: 820, y: 615, w: 50, h: 50}, {x: 870, y: 615, w: 50, h: 50}, {x: 920, y: 615, w: 50, h: 50}, {x: 970, y: 615, w: 50, h: 50},
       {x: 845, y: 565, w: 50, h: 50}, {x: 895, y: 565, w: 50, h: 50}, {x: 945, y: 565, w: 50, h: 50},
       {x: 870, y: 515, w: 50, h: 50}, {x: 920, y: 515, w: 50, h: 50},
       {x: 895, y: 465, w: 50, h: 50},
       {x: 1110, y: 580, w: 20, h: 120}
     ],
     stars: [{x: 895, y: 418}, {x: 1040, y: 618}, {x: 1110, y: 498}]},
    {name: 'Borgen',
     blocks: [
       {x: 760, y: 620, w: 40, h: 40}, {x: 760, y: 580, w: 40, h: 40}, {x: 760, y: 540, w: 40, h: 40},
       {x: 1040, y: 620, w: 40, h: 40}, {x: 1040, y: 580, w: 40, h: 40}, {x: 1040, y: 540, w: 40, h: 40},
       {x: 840, y: 590, w: 25, h: 100}, {x: 960, y: 590, w: 25, h: 100},
       {x: 900, y: 530, w: 170, h: 20},
       {x: 850, y: 500, w: 40, h: 40}, {x: 950, y: 500, w: 40, h: 40}
     ],
     stars: [{x: 900, y: 498}, {x: 900, y: 618}, {x: 760, y: 498}]},
    {name: 'Stenhyllan',
     blocks: [
       {x: 800, y: 420, w: 170, h: 22, fast: true}, {x: 873, y: 530, w: 24, h: 198, fast: true},
       {x: 760, y: 379, w: 25, h: 60}, {x: 840, y: 379, w: 25, h: 60},
       {x: 800, y: 341, w: 120, h: 16},
       {x: 1040, y: 610, w: 60, h: 60}, {x: 1040, y: 550, w: 60, h: 60}, {x: 1040, y: 490, w: 60, h: 60}
     ],
     stars: [{x: 800, y: 311}, {x: 1040, y: 438}, {x: 790, y: 618}]},
    {name: 'Gungbrädan',
     blocks: [
       {x: 900, y: 610, w: 30, h: 60, fast: true}, {x: 900, y: 572, w: 300, h: 16},
       {x: 775, y: 539, w: 40, h: 50}, {x: 1025, y: 539, w: 40, h: 50},
       {x: 1080, y: 600, w: 24, h: 80}
     ],
     stars: [{x: 775, y: 492}, {x: 1025, y: 492}, {x: 1130, y: 618}]},
    {name: 'Två hyllor',
     blocks: [
       {x: 760, y: 500, w: 160, h: 20, fast: true}, {x: 760, y: 575, w: 24, h: 130, fast: true},
       {x: 715, y: 460, w: 20, h: 60}, {x: 805, y: 460, w: 20, h: 60}, {x: 760, y: 422, w: 130, h: 16},
       {x: 1020, y: 340, w: 160, h: 20, fast: true}, {x: 1020, y: 495, w: 24, h: 290, fast: true},
       {x: 1020, y: 305, w: 50, h: 50}
     ],
     stars: [{x: 760, y: 468}, {x: 1020, y: 258}, {x: 1150, y: 618}]},
    {name: 'Slottet',
     blocks: [
       {x: 760, y: 620, w: 40, h: 40}, {x: 760, y: 580, w: 40, h: 40}, {x: 760, y: 540, w: 40, h: 40},
       {x: 1060, y: 620, w: 40, h: 40}, {x: 1060, y: 580, w: 40, h: 40}, {x: 1060, y: 540, w: 40, h: 40},
       {x: 850, y: 590, w: 24, h: 100}, {x: 970, y: 590, w: 24, h: 100},
       {x: 910, y: 530, w: 170, h: 20},
       {x: 870, y: 480, w: 22, h: 80}, {x: 950, y: 480, w: 22, h: 80},
       {x: 910, y: 431, w: 130, h: 18},
       {x: 910, y: 397, w: 40, h: 50}
     ],
     stars: [{x: 910, y: 618}, {x: 910, y: 498}, {x: 910, y: 350}]},
    {name: 'Bakom muren',
     blocks: [
       {x: 760, y: 540, w: 40, h: 200, fast: true},
       {x: 950, y: 600, w: 24, h: 80}, {x: 1030, y: 600, w: 24, h: 80},
       {x: 990, y: 551, w: 120, h: 18}
     ],
     stars: [{x: 990, y: 618}, {x: 990, y: 520}, {x: 1120, y: 618}]}
  ];
  const LEVELS = {small: {ballR: 28, dots: 40}, big: {ballR: 22, dots: 12}};
  // ---------- Teman: varje banpar har en egen miljö (bara utseendet, fysiken är densamma) ----------
  // Bakgrunden ritas en gång per tema och storlek till en egen bild, och klossarna en gång per storlek och
  // material, så att varje bildruta bara lägger ut färdiga bilder.
  const THEME_OF = ['ang', 'ang', 'strand', 'strand', 'oken', 'oken', 'skog', 'skog', 'vinter', 'vinter', 'natt', 'natt'];
  const rgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const hx = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => hx(rgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  // Material: wood = trä med ådring (lådor får kryss), ice = genomskinlig is, sand = sandsten i lager.
  // Sten (fast: true): grå, våt klippa, röd klippa, mossig, snötäckt eller tegel.
  const THEMES = {
    ang:    {name: 'Ängen', sky: ['#6fbcf0', '#dff3fd'], ground: ['#79c267', '#4e9a43'], top: '#94d67c', mat: 'wood', wood: '#d9a066', stone: 'gra', dark: false},
    strand: {name: 'Stranden', sky: ['#56b4ec', '#e8f7fd'], ground: ['#f1d9a2', '#d9b878'], top: '#f6e3b6', mat: 'wood', wood: '#c9a77d', stone: 'klippa', dark: false},
    oken:   {name: 'Öknen', sky: ['#f6a95b', '#fde9c4'], ground: ['#e9bf7a', '#c89650'], top: '#f1cf92', mat: 'sand', wood: '#e2b273', stone: 'rod', dark: false},
    skog:   {name: 'Skogen', sky: ['#f4a27a', '#fbe2c2'], ground: ['#5e9e4e', '#3b6f33'], top: '#77b864', mat: 'wood', wood: '#b07a45', stone: 'moss', dark: false},
    vinter: {name: 'Vintern', sky: ['#9fc9ea', '#eef6fc'], ground: ['#f4f8fc', '#cbdbe9'], top: '#ffffff', mat: 'ice', wood: '#bfe6f5', stone: 'sno', dark: false},
    natt:   {name: 'Natten', sky: ['#0e1a3a', '#34508a'], ground: ['#2f5a3b', '#1b3524'], top: '#3f7350', mat: 'wood', wood: '#d4a46c', stone: 'tegel', dark: true}
  };
  function drawBackground(g, th, W, H, GROUND){
    const T = THEMES[th];
    const sky = g.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, T.sky[0]); sky.addColorStop(1, T.sky[1]);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const cloud = (x, y, k, a) => { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); [[0, 0, 34], [32, -12, 28], [62, 2, 30], [28, 10, 30], [-26, 8, 22]].forEach(([dx, dy, r]) => { g.moveTo(x + dx * k + r * k, y + dy * k); g.arc(x + dx * k, y + dy * k, r * k, 0, Math.PI * 2); }); g.fill(); };
    const sun = (x, y, r, col, glow) => { const gr = g.createRadialGradient(x, y, r * 0.5, x, y, r * 3); gr.addColorStop(0, glow); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 3, 0, Math.PI * 2); g.fill();
      const s2 = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); s2.addColorStop(0, mix(col, 0.6)); s2.addColorStop(1, col); g.fillStyle = s2; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
    const ridge = (y0, amp, freq, ph, col, seed) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, GROUND); for(let x = 0; x <= W; x += 20){ g.lineTo(x, y0 - amp * (0.6 * Math.sin(x * freq + ph) + 0.4 * Math.sin(x * freq * 2.3 + seed))); } g.lineTo(W, GROUND); g.closePath(); g.fill(); };
    const spruce = (x, y, h, col, snow) => { g.fillStyle = col; for(let i = 0; i < 3; i++){ const w = h * (0.42 - i * 0.1), yy = y - h * (0.25 + i * 0.25); g.beginPath(); g.moveTo(x, yy - h * 0.32); g.lineTo(x + w, yy + h * 0.12); g.lineTo(x - w, yy + h * 0.12); g.closePath(); g.fill();
        if(snow){ g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, yy - h * 0.32); g.lineTo(x + w * 0.45, yy - h * 0.12); g.lineTo(x - w * 0.45, yy - h * 0.12); g.closePath(); g.fill(); g.fillStyle = col; } }
      g.fillRect(x - h * 0.03, y - h * 0.18, h * 0.06, h * 0.18); };
    if(th === 'ang'){
      sun(1080, 100, 46, '#ffd34d', 'rgba(255,230,140,.6)');
      cloud(170, 120, 1, 0.95); cloud(760, 90, 0.9, 0.95); cloud(470, 170, 0.6, 0.8);
      ridge(560, 40, 0.004, 1, '#b5dca0', 1); ridge(600, 30, 0.006, 3, '#97cf82', 2);
      [[420, 600, 70], [500, 610, 50], [1150, 600, 64]].forEach(([x, y, r]) => { g.fillStyle = '#6b4a2b'; g.fillRect(x - 5, y - r * 0.6, 10, r * 0.6); g.fillStyle = '#5fae4f'; g.beginPath(); g.arc(x, y - r * 0.85, r * 0.45, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.arc(x - r * 0.15, y - r, r * 0.2, 0, Math.PI * 2); g.fill(); });
    }else if(th === 'strand'){
      sun(1060, 110, 44, '#ffe066', 'rgba(255,240,170,.55)');
      cloud(250, 110, 0.9, 0.95); cloud(700, 140, 0.7, 0.9);
      const sea = g.createLinearGradient(0, 470, 0, GROUND); sea.addColorStop(0, '#2f8fc9'); sea.addColorStop(1, '#6cc6e6'); g.fillStyle = sea; g.fillRect(0, 470, W, GROUND - 470);
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; for(let i = 0; i < 26; i++){ const x = hash(i) * W, y = 490 + hash(i + 40) * 120; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 4, x + 20, y); g.stroke(); }
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(560, 470); g.lineTo(560, 418); g.lineTo(590, 466); g.closePath(); g.fill(); g.fillStyle = '#8a5a3a'; g.fillRect(538, 468, 46, 8);
      // Palm.
      const palm = (x, h) => { g.strokeStyle = '#8a6440'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, GROUND); g.quadraticCurveTo(x + 30, GROUND - h * 0.6, x + 14, GROUND - h); g.stroke();
        g.fillStyle = '#3f9a4a'; for(let i = 0; i < 6; i++){ const a = -Math.PI / 2 + (i - 2.5) * 0.55; g.beginPath(); g.ellipse(x + 14 + Math.cos(a) * 40, GROUND - h + Math.sin(a) * 18 + 14, 46, 10, a, 0, Math.PI * 2); g.fill(); } };
      palm(1150, 230); palm(60, 180);
    }else if(th === 'oken'){
      sun(1050, 120, 58, '#fff1b8', 'rgba(255,230,160,.7)');
      ridge(520, 50, 0.003, 0.5, '#f0c487', 4);
      // Pyramider långt bort.
      [[470, 520, 110], [600, 530, 70]].forEach(([x, y, h]) => { g.fillStyle = '#e1ad6c'; g.beginPath(); g.moveTo(x - h, y); g.lineTo(x, y - h); g.lineTo(x + h, y); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h, y); g.lineTo(x + h * 0.15, y); g.closePath(); g.fill(); });
      ridge(590, 34, 0.005, 2.2, '#e8b673', 5);
      const cactus = (x, h) => { g.fillStyle = '#4f9a54'; const r = 10; g.beginPath(); g.roundRect ? g.roundRect(x - r, GROUND - h, r * 2, h, r) : g.rect(x - r, GROUND - h, r * 2, h); g.fill();
        g.beginPath(); g.roundRect ? g.roundRect(x - 34, GROUND - h * 0.7, 14, h * 0.35, 7) : g.rect(x - 34, GROUND - h * 0.7, 14, h * 0.35); g.fill(); g.fillRect(x - 28, GROUND - h * 0.42, 22, 10);
        g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - 5, GROUND - h + 8, 3, h - 16); };
      cactus(1150, 110); cactus(560, 70);
    }else if(th === 'skog'){
      sun(1000, 260, 40, '#ffcf7a', 'rgba(255,190,120,.6)');
      cloud(300, 120, 0.8, 0.6); cloud(820, 90, 0.7, 0.55);
      ridge(420, 90, 0.0035, 2, '#b98e9a', 7); ridge(480, 60, 0.005, 0.4, '#8f7a8f', 8);
      for(let i = 0; i < 30; i++){ const x = (i * 43 + hash(i) * 30) % W; spruce(x, 600, 110 + hash(i + 3) * 60, '#6f9277', false); }
      for(let i = 0; i < 14; i++){ const x = (i * 93 + 20) % W; if(x > 140 && x < 280) continue; spruce(x, GROUND + 4, 160 + hash(i + 9) * 70, '#3a6a48', false); }
    }else if(th === 'vinter'){
      sun(1060, 110, 40, '#fff6d6', 'rgba(255,255,255,.6)');
      cloud(260, 120, 0.9, 0.85); cloud(760, 100, 0.8, 0.85);
      // Snöiga berg.
      [[300, 520, 260, 200], [700, 520, 300, 260], [1050, 520, 230, 180]].forEach(([x, y, w, h]) => { g.fillStyle = '#a9bfd6'; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x, y - h); g.lineTo(x + w, y); g.closePath(); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - w * 0.3, y - h * 0.7); g.lineTo(x, y - h); g.lineTo(x + w * 0.3, y - h * 0.7); g.lineTo(x + w * 0.1, y - h * 0.62); g.lineTo(x - w * 0.08, y - h * 0.72); g.closePath(); g.fill(); });
      ridge(590, 30, 0.006, 1.2, '#e4eef7', 9);
      for(let i = 0; i < 10; i++){ const x = (i * 131 + 30) % W; if(x > 140 && x < 280) continue; spruce(x, GROUND + 4, 120 + hash(i + 2) * 70, '#3b6650', true); }
      g.fillStyle = 'rgba(255,255,255,.85)'; for(let i = 0; i < 80; i++){ g.beginPath(); g.arc(hash(i) * W, hash(i + 99) * (GROUND - 40), 1.5 + hash(i + 7) * 2, 0, Math.PI * 2); g.fill(); }
    }else{
      // Natt: stjärnhimmel, måne och ett slott i silhuett med tända fönster.
      g.fillStyle = '#fff'; for(let i = 0; i < 120; i++){ g.globalAlpha = 0.4 + hash(i + 5) * 0.6; g.beginPath(); g.arc(hash(i) * W, hash(i + 50) * 420, 0.8 + hash(i + 3) * 1.6, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
      sun(1050, 110, 44, '#f4f1dc', 'rgba(220,230,255,.35)');
      g.fillStyle = 'rgba(160,160,140,.35)'; [[1036, 98, 8], [1062, 122, 6], [1048, 128, 4]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
      ridge(560, 40, 0.004, 1, '#1d3150', 11);
      g.fillStyle = '#18263f'; const cx = 520;
      g.fillRect(cx - 120, 420, 240, 160); [[-130, 380, 50], [80, 380, 50], [-30, 340, 60]].forEach(([dx, y, w]) => { g.fillRect(cx + dx, y, w, 200); g.beginPath(); g.moveTo(cx + dx - 6, y); g.lineTo(cx + dx + w / 2, y - 50); g.lineTo(cx + dx + w + 6, y); g.closePath(); g.fill(); });
      for(let x = cx - 120; x < cx + 120; x += 24) g.fillRect(x, 408, 14, 14);
      g.fillStyle = '#ffd56a'; [[cx - 110, 420], [cx + 100, 420], [cx, 380], [cx - 60, 470], [cx + 50, 470]].forEach(([x, y]) => { g.beginPath(); g.roundRect ? g.roundRect(x - 5, y, 10, 16, 5) : g.rect(x - 5, y, 10, 16); g.fill(); });
      ridge(600, 26, 0.006, 3, '#22402d', 12);
    }
    // Marken med en ljusare kant och lite struktur.
    const gr = g.createLinearGradient(0, GROUND, 0, H); gr.addColorStop(0, T.ground[0]); gr.addColorStop(1, T.ground[1]); g.fillStyle = gr; g.fillRect(0, GROUND, W, H - GROUND);
    g.fillStyle = T.top; g.fillRect(0, GROUND - 2, W, 7);
    for(let i = 0; i < 90; i++){ const x = hash(i + 200) * W, y = GROUND + 10 + hash(i + 300) * (H - GROUND - 14);
      if(th === 'ang' || th === 'skog' || th === 'natt'){ g.fillStyle = th === 'natt' ? 'rgba(0,0,0,.18)' : 'rgba(0,60,0,.18)'; g.fillRect(x, y, 2, 6); }
      else if(th === 'vinter'){ g.fillStyle = 'rgba(120,150,190,.18)'; g.beginPath(); g.ellipse(x, y, 10, 2, 0, 0, Math.PI * 2); g.fill(); }
      else { g.strokeStyle = 'rgba(150,110,60,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 3, x + 24, y); g.stroke(); } }
    if(th === 'ang'){ ['#ff6f91', '#fff', '#ffd34d', '#b77dff'].forEach((c, k) => { g.fillStyle = c; for(let i = 0; i < 10; i++){ const x = hash(i * 7 + k) * W; if(x > 150 && x < 270) continue; g.beginPath(); g.arc(x, GROUND + 3 + hash(i + k * 11) * 8, 3, 0, Math.PI * 2); g.fill(); } }); }
    if(th === 'strand'){ g.fillStyle = '#f7b9c4'; [[420, 662], [880, 676], [640, 690]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, Math.PI, 0); g.fill(); }); }
    if(th === 'skog'){ [[440, GROUND + 2], [1170, GROUND + 4]].forEach(([x, y]) => { g.fillStyle = '#f2ebe0'; g.fillRect(x - 2, y - 12, 4, 12); g.fillStyle = '#d6402f'; g.beginPath(); g.arc(x, y - 12, 9, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 3, y - 15, 1.6, 0, Math.PI * 2); g.arc(x + 3, y - 17, 1.4, 0, Math.PI * 2); g.fill(); }); }
    // Temats namn uppe till vänster.
    g.font = 'bold 22px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = T.dark ? 'rgba(255,255,255,.8)' : 'rgba(29,40,66,.55)'; g.fillText(T.name, 24, 40);
  }
  // En kloss, ritad med mitten i origo. fast = sten som inte rör sig.
  function drawBlock(g, w, h, th, fast){
    const T = THEMES[th], rr = (x, y, ww, hh, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, ww, hh, r) : g.rect(x, y, ww, hh); };
    const x = -w / 2, y = -h / 2;
    if(fast){
      const base = {gra: '#9aa3ad', klippa: '#7f8a92', rod: '#c7774a', moss: '#8d9488', sno: '#9aa6b2', tegel: '#9a5a44'}[T.stone];
      const gr = g.createLinearGradient(x, y, x + w * 0.3, y + h); gr.addColorStop(0, mix(base, 0.3)); gr.addColorStop(1, mix(base, -0.35));
      rr(x, y, w, h, 6); g.fillStyle = gr; g.fill();
      g.save(); rr(x, y, w, h, 6); g.clip();
      if(T.stone === 'tegel'){
        g.strokeStyle = 'rgba(40,20,15,.45)'; g.lineWidth = 1.5; for(let yy = y + 10, row = 0; yy < y + h; yy += 10, row++){ g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); for(let xx = x + (row % 2) * 11; xx < x + w; xx += 22){ g.beginPath(); g.moveTo(xx, yy - 10); g.lineTo(xx, yy); g.stroke(); } }
      }else if(T.stone === 'rod'){
        g.strokeStyle = 'rgba(120,50,20,.35)'; g.lineWidth = 2; for(let yy = y + 8; yy < y + h; yy += 9){ g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + 3, x + w, yy); g.stroke(); }
      }else{
        for(let i = 0; i < Math.max(3, w * h / 500); i++){ const px = x + hash(i + w) * w, py = y + hash(i + h * 3) * h, r = 3 + hash(i + 9) * 6;
          g.fillStyle = 'rgba(0,0,0,.14)'; g.beginPath(); g.ellipse(px, py, r * 1.3, r, 0.4, 0, Math.PI * 2); g.fill();
          g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(px - 1, py - 1, r * 0.8, r * 0.5, 0.4, 0, Math.PI * 2); g.fill(); }
      }
      if(T.stone === 'moss'){ g.fillStyle = '#5f9a4c'; g.beginPath(); g.moveTo(x, y); for(let xx = x; xx <= x + w; xx += 8) g.lineTo(xx, y + 4 + hash(xx) * 6); g.lineTo(x + w, y); g.closePath(); g.fill(); }
      if(T.stone === 'klippa'){ g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, y, w, h * 0.3); }
      g.restore();
      if(T.stone === 'sno'){ g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 2, y + 4); g.quadraticCurveTo(x - 2, y - 6, x + 8, y - 6); g.lineTo(x + w - 8, y - 6); g.quadraticCurveTo(x + w + 2, y - 6, x + w + 2, y + 4); for(let xx = x + w; xx >= x; xx -= 10) g.lineTo(xx, y + 4 + hash(xx) * 6); g.closePath(); g.fill(); }
      rr(x, y, w, h, 6); g.strokeStyle = mix(base, -0.55); g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 4, y + 2, w - 8, 2);
      return;
    }
    if(T.mat === 'ice'){
      const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, 'rgba(235,250,255,.95)'); gr.addColorStop(0.5, 'rgba(170,220,240,.85)'); gr.addColorStop(1, 'rgba(110,180,215,.9)');
      rr(x, y, w, h, 4); g.fillStyle = gr; g.fill();
      g.save(); rr(x, y, w, h, 4); g.clip();
      g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x, y + h * 0.7); g.lineTo(x + w * 0.4, y); g.lineTo(x + w * 0.55, y); g.lineTo(x + w * 0.15, y + h); g.lineTo(x, y + h); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + w * 0.65, y + h * 0.3); g.lineTo(x + w * 0.8, y + h * 0.55); g.lineTo(x + w * 0.72, y + h * 0.8); g.stroke();
      g.restore();
      rr(x, y, w, h, 4); g.strokeStyle = '#5c9cc2'; g.lineWidth = 1.6; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x + 3, y + 2, w - 6, 2);
      return;
    }
    const c = T.wood, sand = T.mat === 'sand';
    const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, mix(c, 0.28)); gr.addColorStop(0.5, c); gr.addColorStop(1, mix(c, -0.25));
    rr(x, y, w, h, sand ? 3 : 4); g.fillStyle = gr; g.fill();
    g.save(); rr(x, y, w, h, 4); g.clip();
    const crate = Math.abs(w - h) < 14 && !sand;
    if(sand){
      // Sandsten: tunna lager och små hål.
      g.strokeStyle = 'rgba(140,90,40,.3)'; g.lineWidth = 1.5; for(let yy = y + 6; yy < y + h; yy += 7){ g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + 2, x + w, yy - 1); g.stroke(); }
      g.fillStyle = 'rgba(120,80,40,.3)'; for(let i = 0; i < w * h / 300; i++){ g.beginPath(); g.arc(x + hash(i + w) * w, y + hash(i * 3 + h) * h, 1.2, 0, Math.PI * 2); g.fill(); }
    }else if(crate){
      // Låda: ram av brädor och ett kryss.
      const b = Math.max(5, w * 0.16); g.strokeStyle = mix(c, -0.35); g.lineWidth = 1.4;
      g.fillStyle = mix(c, -0.12); g.fillRect(x, y, w, b); g.fillRect(x, y + h - b, w, b); g.fillRect(x, y, b, h); g.fillRect(x + w - b, y, b, h);
      g.save(); g.translate(0, 0); g.beginPath(); g.moveTo(x + b, y + b); g.lineTo(x + w - b, y + h - b); g.lineWidth = b * 0.9; g.strokeStyle = mix(c, -0.12); g.stroke(); g.restore();
      g.strokeStyle = mix(c, -0.4); g.lineWidth = 1; g.strokeRect(x + b, y + b, w - 2 * b, h - 2 * b);
      g.fillStyle = '#5b6470'; [[x + b / 2, y + b / 2], [x + w - b / 2, y + b / 2], [x + b / 2, y + h - b / 2], [x + w - b / 2, y + h - b / 2]].forEach(([px, py]) => { g.beginPath(); g.arc(px, py, 1.6, 0, Math.PI * 2); g.fill(); });
    }else{
      // Planka: ådring längs den långa sidan och spikar i ändarna.
      const along = w > h, L = along ? w : h, S = along ? h : w;
      g.strokeStyle = 'rgba(110,60,25,.35)'; g.lineWidth = 1.2;
      for(let k = 1; k < 4; k++){ const o = -S / 2 + S * k / 4; g.beginPath();
        for(let t = 0; t <= 1.001; t += 0.1){ const p = -L / 2 + L * t, q = o + Math.sin(t * 9 + k * 2) * 1.6; along ? (t ? g.lineTo(p, q) : g.moveTo(p, q)) : (t ? g.lineTo(q, p) : g.moveTo(q, p)); } g.stroke(); }
      if(L > 60){ g.strokeStyle = 'rgba(110,60,25,.4)'; g.beginPath(); along ? g.ellipse(L * 0.15, 0, 5, Math.min(3, S / 4), 0, 0, Math.PI * 2) : g.ellipse(0, L * 0.15, Math.min(3, S / 4), 5, 0, 0, Math.PI * 2); g.stroke(); }
      g.fillStyle = '#5b6470'; [-1, 1].forEach(sg => { const p = sg * (L / 2 - 6); g.beginPath(); along ? g.arc(p, 0, 1.8, 0, Math.PI * 2) : g.arc(0, p, 1.8, 0, Math.PI * 2); g.fill(); });
    }
    g.restore();
    rr(x, y, w, h, sand ? 3 : 4); g.strokeStyle = mix(c, -0.5); g.lineWidth = 1.6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 3, y + 1.5, w - 6, 1.6);
  }
  // Stjärna: blank guldstjärna med kontur och glansfläck.
  function drawStar(g, R, glow){
    if(glow){ const gl = g.createRadialGradient(0, 0, R * 0.4, 0, 0, R * 2); gl.addColorStop(0, 'rgba(255,220,100,.55)'); gl.addColorStop(1, 'rgba(255,220,100,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, R * 2, 0, Math.PI * 2); g.fill(); }
    g.beginPath(); for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.48 : R * 1.12; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath();
    const gr = g.createRadialGradient(-R * 0.3, -R * 0.4, 0, 0, 0, R * 1.2); gr.addColorStop(0, '#fff6c2'); gr.addColorStop(0.45, '#ffcf2e'); gr.addColorStop(1, '#e08a00');
    g.fillStyle = gr; g.fill(); g.strokeStyle = '#a85f00'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-R * 0.28, -R * 0.38, R * 0.22, R * 0.12, -0.6, 0, Math.PI * 2); g.fill();
  }

  // Världen för en bana. Används av spelet och av testerna, så att de räknar likadant.
  function buildWorld(M, bana){
    const engine = M.Engine.create({enableSleeping: true});
    engine.gravity.y = 1;
    const ground = M.Bodies.rectangle(W / 2, GROUND + 40, W * 3, 80, {isStatic: true, friction: 0.9, label: 'ground'});
    const blocks = bana.blocks.map(b => M.Bodies.rectangle(b.x, b.y, b.w, b.h,
      {isStatic: !!b.fast, friction: 0.8, restitution: 0.05, density: 0.002, label: 'block', plugin: {w: b.w, h: b.h}}));
    const stars = bana.stars.map(s => {
      const body = M.Bodies.circle(s.x, s.y, STAR_R, {friction: 0.9, restitution: 0.1, density: 0.0008, label: 'star'});
      return {body, start: {x: s.x, y: s.y}, got: false};
    });
    M.Composite.add(engine.world, [ground, ...blocks, ...stars.map(s => s.body)]);
    return {engine, blocks, stars};
  }
  // Skapas rörlig och görs sedan stilla, så att Matter.js minns massan till skottet.
  function makeBall(M, r){
    const ball = M.Bodies.circle(SLING.x, SLING.y, r, {density: 0.006, friction: 0.5, restitution: 0.3, frictionAir: 0.005, label: 'ball'});
    M.Body.setStatic(ball, true);
    return ball;
  }
  function launch(M, ball, vx, vy){
    M.Body.setStatic(ball, false);
    M.Sleeping.set(ball, false);
    M.Body.setVelocity(ball, {x: vx, y: vy});
  }

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small';
    const cfg = LEVELS[level];

    if(!document.getElementById('sb-css')){
      const s = document.createElement('style'); s.id = 'sb-css'; s.textContent = CSS; document.head.append(s);
    }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'sb';
    el.innerHTML = `
      <div class="sb-top"><div class="sb-title">Slangbellan</div><div class="sb-banor" role="group" aria-label="Banor"></div><div class="sb-stars" aria-live="polite"></div><button type="button" class="sb-new">Börja om</button></div>
      <div class="sb-stage"><canvas class="sb-canvas" aria-label="Dra bollen bakåt och släpp för att skjuta"></canvas></div>
      <div class="sb-end" role="dialog" aria-live="polite"><div class="stars">⭐⭐⭐</div><div class="big">Alla stjärnor!</div><button type="button">Spela igen</button></div>`;
    root.append(el);
    const stage = el.querySelector('.sb-stage'), canvas = el.querySelector('.sb-canvas'), ctx = canvas.getContext('2d');
    const starsEl = el.querySelector('.sb-stars'), endEl = el.querySelector('.sb-end'), newBtn = el.querySelector('.sb-new');
    const banorEl = el.querySelector('.sb-banor');

    // Vilken bana man är på och vilka som är klara sparas, en gång per nivå.
    const store = opts.storage || {get(){ return null; }, set(){}};
    const progKey = 'banor-' + level;
    let prog = null;
    try{ prog = JSON.parse(store.get(progKey) || 'null'); }catch(e){}
    if(!prog || !Array.isArray(prog.done)) prog = {current: 0, done: []};
    prog.done = BANOR.map((_, i) => !!prog.done[i]);
    if(!(prog.current >= 0 && prog.current < BANOR.length)) prog.current = 0;
    const saveProg = () => { try{ store.set(progKey, JSON.stringify(prog)); }catch(e){} };
    function renderBanor(){
      banorEl.innerHTML = '';
      BANOR.forEach((b, i) => {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'sb-bana' + (prog.done[i] ? ' done' : '') + (i === prog.current ? ' cur' : '');
        btn.textContent = i + 1;
        btn.setAttribute('aria-label', `Bana ${i + 1}, ${b.name}, ${THEMES[THEME_OF[i]].name}` + (prog.done[i] ? ', klar' : '') + (i === prog.current ? ', vald' : ''));
        btn.addEventListener('click', () => goTo(i));
        banorEl.append(btn);
      });
    }
    function goTo(i){ prog.current = i; saveProg(); resetBtn(); build(); }

    const M = window.Matter;
    if(!M){
      stage.innerHTML = '<div class="sb-msg">Fysikbiblioteket saknas. Lägg spel/lib/matter.min.js före spelet.</div>';
      return {stop(){ root.innerHTML = ''; }};
    }

    // ---------- Ljud ----------
    let ac = null;
    function tone(freqs, vol, type){
      if(!opts.sound) return;
      try{
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        freqs.forEach((f, i) => {
          const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.11;
          o.type = type || 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.32);
        });
      }catch(e){}
    }

    // ---------- Fysiken ----------
    let engine, ball, ballState, stars, blocks, found, sparkles, launchedAt, restSince, nextBallTimer = null;

    function build(){
      clearTimeout(nextBallTimer);
      ({engine, blocks, stars} = buildWorld(M, BANOR[prog.current]));
      M.Events.on(engine, 'collisionStart', e => {
        e.pairs.forEach(({bodyA, bodyB}) => {
          const other = bodyA === ball ? bodyB : bodyB === ball ? bodyA : null;
          if(other && other.label === 'star') collect(stars.find(s => s.body === other));
        });
      });
      found = 0; sparkles = [];
      endEl.classList.remove('on');
      ball = null;
      newBall();
      updateStars();
      renderBanor();
    }

    function newBall(){
      if(ball) M.Composite.remove(engine.world, ball);
      ball = makeBall(M, cfg.ballR);
      M.Composite.add(engine.world, ball);
      ballState = 'ready';
    }

    function collect(s){
      if(!s || s.got) return;
      s.got = true; found++;
      sparkles.push({x: s.body.position.x, y: s.body.position.y, t: 0});
      M.Composite.remove(engine.world, s.body);
      tone([784, 988, 1175], 0.13);
      updateStars();
      if(found === stars.length){
        prog.done[prog.current] = true; saveProg();
        const last = prog.current === BANOR.length - 1, all = prog.done.every(Boolean);
        endEl.querySelector('.big').textContent = last && all ? 'Alla banor klara!' : 'Alla stjärnor!';
        endEl.querySelector('button').textContent = last ? 'Spela igen från bana 1' : 'Nästa bana';
        renderBanor();
        setTimeout(() => { tone([523, 659, 784, 1047]); endEl.classList.add('on'); }, 700);
        if(typeof opts.onFinish === 'function') opts.onFinish();
      }
    }
    function updateStars(){
      starsEl.textContent = stars.map(s => s.got ? '⭐' : '☆').join(' ');
      starsEl.setAttribute('aria-label', `${found} av ${stars.length} stjärnor`);
    }

    // ---------- Skala: hela banan syns alltid, kameran står still ----------
    let view = {s: 1, ox: 0, oy: 0, cw: 0, ch: 0};
    function resize(){
      const cw = stage.clientWidth, ch = stage.clientHeight, dpr = window.devicePixelRatio || 1;
      if(!cw || !ch) return;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      const s = Math.min(cw / W, ch / H);
      view = {s, ox: (cw - W * s) / 2, oy: (ch - H * s) / 2, cw, ch, dpr};
    }
    const ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if(ro) ro.observe(stage); else window.addEventListener('resize', resize);

    function toWorld(e){
      const r = canvas.getBoundingClientRect(), k = canvas.clientWidth / (r.width || 1);
      const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
      return {x: (x - view.ox) / view.s, y: (y - view.oy) / view.s};
    }

    // ---------- Sikta och skjuta ----------
    let pull = null, sureTimer = null;
    canvas.addEventListener('pointerdown', e => {
      if(ballState !== 'ready' || found === stars.length) return;
      const p = toWorld(e);
      if(Math.hypot(p.x - SLING.x, p.y - SLING.y) > cfg.ballR + 60) return;   // tryck nära bollen
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      pull = {x: SLING.x, y: SLING.y};
      ballState = 'aim';
    });
    canvas.addEventListener('pointermove', e => {
      if(ballState !== 'aim') return;
      const p = toWorld(e), dx = p.x - SLING.x, dy = p.y - SLING.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, MAX_PULL / d);
      pull = {x: SLING.x + dx * k, y: SLING.y + dy * k};
      M.Body.setPosition(ball, pull);
    });
    const release = () => {
      if(ballState !== 'aim') return;
      const vx = (SLING.x - pull.x) * POWER, vy = (SLING.y - pull.y) * POWER;
      if(Math.hypot(vx, vy) < 1.5){ M.Body.setPosition(ball, SLING); ballState = 'ready'; pull = null; return; }   // för kort drag
      launch(M, ball, vx, vy);
      ballState = 'flying'; launchedAt = performance.now(); restSince = null; pull = null;
      tone([300, 500], 0.1, 'triangle');
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);

    // Siktlinjen: samma rörelse som fysiken ger, steg för steg.
    function preview(){
      const pts = [];
      let x = pull.x, y = pull.y, vx = (SLING.x - pull.x) * POWER, vy = (SLING.y - pull.y) * POWER;
      const g = engine.gravity.y * engine.gravity.scale * (1000 / 60) * (1000 / 60);
      for(let i = 0; i < cfg.dots * 3 && y < GROUND; i++){
        vy += g; vx *= 1 - 0.005; vy *= 1 - 0.005; x += vx; y += vy;
        if(i % 3 === 2) pts.push({x, y});
      }
      return pts;
    }

    // ---------- Spelets klocka ----------
    let raf = 0, last = 0, acc = 0, paused = false;
    let idleN = 0;
    function frame(t){
      raf = requestAnimationFrame(frame);
      if(paused){ last = t; return; }
      acc += Math.min(100, t - (last || t)); last = t;
      while(acc >= 1000 / 60){ M.Engine.update(engine, 1000 / 60); acc -= 1000 / 60; step(); }
      // Ligger bollen i slangbellan och inget rör sig ritas bara var fjärde bildruta (fysiken räknas som vanligt).
      const still = ballState === 'ready' && !sparkles.length && !M.Composite.allBodies(engine.world).some(b => !b.isStatic && (b.speed > 0.08 || b.angularSpeed > 0.01));
      if(!still || ++idleN % 4 === 0) draw();
    }
    function step(){
      stars.forEach(s => {
        if(!s.got && Math.hypot(s.body.position.x - s.start.x, s.body.position.y - s.start.y) > STAR_MOVE) collect(s);
      });
      sparkles.forEach(p => p.t++);
      sparkles = sparkles.filter(p => p.t < 50);
      if(ballState === 'flying'){
        const now = performance.now(), slow = ball.speed < 0.25 && ball.angularSpeed < 0.02;
        if(slow){ if(!restSince) restSince = now; } else restSince = null;
        const out = ball.position.x > W + 150 || ball.position.x < -150 || ball.position.y > H + 150;
        if(out || (restSince && now - restSince > 900) || now - launchedAt > 9000){
          ballState = 'done';
          nextBallTimer = setTimeout(() => { if(found < stars.length) newBall(); }, 500);
        }
      }
    }

    // ---------- Ritning ----------
    function roundRect(x, y, w, h, r){
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    // Färdiga bilder: bakgrunden per tema och storlek, klossarna per storlek, material och upplösning.
    let bgImg = null, bgKey = '', blockImgs = new Map();
    const theme = () => THEME_OF[prog.current] || 'ang';
    function background(){
      const {s, ox, oy, cw, ch, dpr} = view, key = theme() + '|' + canvas.width + 'x' + canvas.height;
      if(bgImg && bgKey === key) return bgImg;
      const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
      const b = c.getContext('2d'); b.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      b.save(); b.beginPath(); b.roundRect ? b.roundRect(0, 0, W, H, 22) : b.rect(0, 0, W, H); b.clip();
      drawBackground(b, theme(), W, H, GROUND); b.restore();
      bgImg = c; bgKey = key; return c;
    }
    function blockImg(w, h, fast){
      const res = Math.round(view.s * view.dpr * 4) / 4, key = theme() + '|' + w + '|' + h + '|' + (fast ? 1 : 0) + '|' + res;
      let im = blockImgs.get(key);
      if(!im){ const pad = 10, c = document.createElement('canvas'); c.width = Math.ceil((w + pad * 2) * res); c.height = Math.ceil((h + pad * 2) * res);
        const b = c.getContext('2d'); b.setTransform(res, 0, 0, res, (w / 2 + pad) * res, (h / 2 + pad) * res); drawBlock(b, w, h, theme(), fast);
        im = {c, pad, res}; blockImgs.set(key, im); if(blockImgs.size > 200) blockImgs.delete(blockImgs.keys().next().value); }
      return im;
    }
    function draw(){
      const {s, ox, oy, cw, ch, dpr} = view, th = THEMES[theme()];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(background(), 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
      ctx.save(); roundRect(0, 0, W, H, 22); ctx.clip();

      // skuggor på marken under klossar och stjärnor som står där
      ctx.fillStyle = th.dark ? 'rgba(0,0,0,.3)' : 'rgba(30,40,20,.22)';
      blocks.forEach(b => { if(b.position.y + b.plugin.h / 2 < GROUND - 30) return; ctx.beginPath(); ctx.ellipse(b.position.x, GROUND + 3, b.plugin.w * 0.6 + 6, 5, 0, 0, Math.PI * 2); ctx.fill(); });

      // slangbellans bakre del: en träklyka med ådring
      const wood = (x0, y0, x1, y1, w, c) => { const gr = ctx.createLinearGradient(x0 - w, 0, x0 + w, 0); gr.addColorStop(0, mix(c, 0.25)); gr.addColorStop(1, mix(c, -0.35));
        ctx.strokeStyle = mix(c, -0.55); ctx.lineWidth = w + 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = gr; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - w * 0.25, y0); ctx.lineTo(x1 - w * 0.25, y1); ctx.stroke(); };
      ctx.fillStyle = th.dark ? 'rgba(0,0,0,.3)' : 'rgba(30,40,20,.22)'; ctx.beginPath(); ctx.ellipse(SLING.x, GROUND + 3, 30, 5, 0, 0, Math.PI * 2); ctx.fill();
      wood(SLING.x - 2, GROUND, SLING.x - 2, SLING.y + 40, 18, '#8a5a30');
      wood(SLING.x - 4, SLING.y + 44, SLING.x - 26, SLING.y - 14, 14, '#7a4f2a');
      const bandBack = {x: SLING.x - 26, y: SLING.y - 14}, bandFront = {x: SLING.x + 20, y: SLING.y - 14};
      const band = (a, b2) => { ctx.strokeStyle = '#3d1f10'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
        ctx.strokeStyle = '#6b3a20'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke(); };
      if(ballState === 'aim' || ballState === 'ready') band(bandBack, ball.position);

      // siktlinje
      if(ballState === 'aim' && pull){
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5;
        preview().forEach((p, i, a) => { ctx.globalAlpha = 1 - i / (a.length + 4); ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
        ctx.globalAlpha = 1;
      }

      // klossar (färdiga bilder, vridna)
      blocks.forEach(b => {
        const {w, h} = b.plugin, im = blockImg(w, h, b.isStatic);
        ctx.save(); ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle);
        ctx.drawImage(im.c, -w / 2 - im.pad, -h / 2 - im.pad, im.c.width / im.res, im.c.height / im.res);
        ctx.restore();
      });

      // stjärnor
      stars.forEach(st => {
        if(st.got) return;
        ctx.save(); ctx.translate(st.body.position.x, st.body.position.y); ctx.rotate(st.body.angle);
        drawStar(ctx, STAR_R, th.dark); ctx.restore();
      });
      sparkles.forEach(p => {
        ctx.save(); ctx.globalAlpha = 1 - p.t / 50; ctx.translate(p.x, p.y - p.t * 1.6); ctx.rotate(p.t * 0.08);
        drawStar(ctx, STAR_R * (1 + p.t / 50), false);
        ctx.fillStyle = '#fff'; for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2, r = STAR_R * 1.4 + p.t; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 3, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      ctx.globalAlpha = 1;

      // slangbellans främre gren ritas före bollen, så att ansiktet syns
      wood(SLING.x + 2, SLING.y + 44, SLING.x + 20, SLING.y - 14, 14, '#8c5a30');

      // gummibandet och läderlappen bakom bollen, så att bollens ansikte syns
      if(ballState === 'aim' || ballState === 'ready'){
        band(bandFront, ball.position);
        // läderlappen bakom bollen
        const a = Math.atan2(ball.position.y - SLING.y + 14, ball.position.x - SLING.x + 3);
        ctx.save(); ctx.translate(ball.position.x, ball.position.y); ctx.rotate(a);
        ctx.fillStyle = '#5a2f17'; ctx.beginPath(); ctx.ellipse(cfg.ballR * 0.75, 0, cfg.ballR * 0.35, cfg.ballR * 0.75, 0, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.restore();
      }
      // bollen: blank röd boll med ett glatt ansikte
      if(ball && ballState !== 'gone'){
        const r = cfg.ballR;
        if(ball.position.y > GROUND - 120){ ctx.fillStyle = th.dark ? 'rgba(0,0,0,.3)' : 'rgba(30,40,20,.2)'; ctx.beginPath(); ctx.ellipse(ball.position.x, GROUND + 3, r * 0.9, 4, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.save(); ctx.translate(ball.position.x, ball.position.y);
        const gr = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); gr.addColorStop(0, '#ff9a8a'); gr.addColorStop(0.45, '#e8473c'); gr.addColorStop(1, '#9a1f17');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6e140e'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.rotate(ball.angle);
        ctx.fillStyle = '#2b1e1e';
        ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.08, r * 0.11, 0, Math.PI * 2); ctx.arc(r * 0.3, -r * 0.08, r * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-r * 0.27, -r * 0.12, r * 0.04, 0, Math.PI * 2); ctx.arc(r * 0.33, -r * 0.12, r * 0.04, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2b1e1e'; ctx.lineWidth = r * 0.09; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.38, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.rotate(-ball.angle);
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.45, r * 0.24, r * 0.14, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // en hand som visar var man drar, tills första skottet
      if(ballState === 'ready' && !engine.__shot){
        const k = (Math.sin(performance.now() / 400) + 1) / 2;
        ctx.globalAlpha = 0.85; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `48px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        ctx.fillText('👆', SLING.x - 40 - k * 50, SLING.y + 55 + k * 25);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      ctx.restore();
    }

    // Pausa om iPaden låses eller appen lämnas.
    function onVis(){ paused = document.visibilityState === 'hidden'; }
    document.addEventListener('visibilitychange', onVis);

    function restart(){ build(); }
    endEl.querySelector('button').addEventListener('click', () => { goTo((prog.current + 1) % BANOR.length); });
    function resetBtn(){ clearTimeout(sureTimer); newBtn.classList.remove('sure'); newBtn.textContent = 'Börja om'; }
    newBtn.addEventListener('click', () => {
      if(found === stars.length){ resetBtn(); restart(); return; }
      if(!newBtn.classList.contains('sure')){
        newBtn.classList.add('sure'); newBtn.textContent = 'Tryck igen för att börja om';
        sureTimer = setTimeout(resetBtn, 3000);
        return;
      }
      resetBtn(); restart();
    });

    // Handen försvinner efter första skottet.
    canvas.addEventListener('pointerup', () => { if(ballState === 'flying') engine.__shot = true; });

    build();
    resize();
    raf = requestAnimationFrame(frame);

    return {
      stop(){
        cancelAnimationFrame(raf); clearTimeout(nextBallTimer); clearTimeout(sureTimer);
        document.removeEventListener('visibilitychange', onVis);
        if(ro) ro.disconnect(); else window.removeEventListener('resize', resize);
        try{ if(ac) ac.close(); }catch(e){}
        root.innerHTML = '';
      }
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'slangbellan', title: 'Slangbellan', icon: '🎯',
    about: 'Dra bollen bakåt i slangbellan och släpp. Få loss alla tre stjärnorna på varje bana. 12 banor i sex miljöer (äng, strand, öken, skog, vinter och natt), hur många skott som helst. Liten: större boll och hel siktlinje. Stor: mindre boll och kort siktlinje.',
    start,
    _test: {BANOR, buildWorld, makeBall, launch, W, H, GROUND, SLING, MAX_PULL, POWER, STAR_MOVE}
  });
})();

/* Brandkåren – larmet går, brandbilen åker ut och barnet släcker bränder och räddar ett djur.
   Varje omgång är ett nytt uppdrag på en ny plats: huset, skolan, bondgården, höghuset och skogen, i tur och ordning.
   Höghuset släcks med stegbilen (stegen med vattenkanonen höjs och sänks), skogen med släckhelikoptern.
   Brandbilen har en vattentank som tar slut; då kopplar man slangen till brandposten (helikoptern fyller i sjön).
   En släckt brand ryker och glöder en stund, och sotet torkas sedan bort.
   Liten nivå: 4 bränder, vattnet landar där fingret är och stegbilens stege följer med av sig själv.
   Stor nivå: 7 bränder, vind, och man siktar själv: vattnet sprutar i en båge åt det håll fingret pekar
   (en prickad linje visar bågen) och stegbilens stege styrs med ⬆ och ⬇.
   Räddade djur och klarade platser samlas som medaljer i 🏅 Samlingen, som sparas. Inga förluster.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.bk{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.bk-top{display:flex;align-items:center;gap:8px;min-height:44px;flex-wrap:wrap}
.bk-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.bk-pill{font-weight:800;font-size:1.05rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.bk-tank{display:flex;align-items:center;gap:6px}
.bk-tank i{display:block;width:70px;height:12px;border-radius:6px;background:#e3e8ee;overflow:hidden;box-shadow:inset 0 0 0 1px #9aa3ad}
.bk-tank i b{display:block;height:100%;background:linear-gradient(#7cc4ff,#2f78d6);border-radius:6px}
.bk-tank.low i b{background:linear-gradient(#ffb0a0,#e8473c)}
.bk-btn{border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;font-size:1.05rem;border-radius:999px;padding:5px 12px;cursor:pointer;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.bk-area{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);touch-action:none;background:#bfe3f7}
.bk-area canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.bk-say{position:absolute;left:50%;top:6%;transform:translateX(-50%);background:rgba(255,255,255,.95);color:#1D2842;border-radius:16px;padding:8px 18px;font-weight:800;font-size:1.25rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:80%;text-align:center}
.bk-say.on{opacity:1}
.bk-lift{position:absolute;left:10px;top:50%;transform:translateY(-50%);display:none;flex-direction:column;gap:10px;z-index:3}
.bk-lift.on{display:flex}
.bk-lift button{border:0;width:64px;height:64px;border-radius:18px;font-size:30px;background:rgba(255,255,255,.95);box-shadow:0 3px 8px rgba(0,0,0,.2);cursor:pointer}
.bk-lift button.down{background:#f5c02e}
.bk-alarm,.bk-end,.bk-col{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(220,234,246,0.72);background:color-mix(in srgb,var(--sky,#DCEAF6) 72%,transparent);z-index:5;text-align:center;padding:16px;box-sizing:border-box}
.bk-alarm.on,.bk-end.on,.bk-col.on{display:flex}
.bk-alarm{background:rgba(120,10,6,.55)}
.bk-alarm .bk-big{color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.4)}
.bk-larm{border:0;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a7a,#e8261c 55%,#8a0e08);color:#fff;font:inherit;font-size:1.7rem;font-weight:900;cursor:pointer;box-shadow:0 0 0 10px rgba(255,255,255,.25),0 10px 30px rgba(0,0,0,.4);animation:bk-pulse 1s ease-in-out infinite}
@keyframes bk-pulse{50%{transform:scale(1.07);box-shadow:0 0 0 18px rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.4)}}
.bk-big{font-size:clamp(1.8rem,6vmin,3rem);font-weight:800;color:#1D2842;line-height:1.1}
.bk-medal{font-size:1.3rem;font-weight:800}
.bk-end button,.bk-col .close{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.bk-col{background:var(--sky,#DCEAF6);justify-content:safe center;overflow:auto}
.bk-col h3{margin:4px 0 0;font-size:1.2rem}
.bk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;width:100%;max-width:640px}
.bk-card{background:var(--card,#fff);border-radius:16px;padding:8px 4px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;gap:2px}
.bk-card .em{font-size:2.4rem;line-height:1.1}
.bk-card canvas.em{width:70px;height:75px}
.bk-card .n{font-weight:800;font-size:.9rem}
.bk-card .c{font-size:.8rem;opacity:.7}
.bk-card.no .em{filter:grayscale(1) brightness(.3);opacity:.35}
.bk-card.yes{box-shadow:inset 0 0 0 3px var(--done,#F2B33D)}
.bk button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
@media (prefers-reduced-motion: reduce){ .bk-larm{animation:none} }`;

  const VW = 1000, VH = 700, GROUND = 620, G = 900;
  const NOZ0 = [212, 448];                      // brandbilens vattenkanon
  const HOUSE = {x0: 470, x1: 960, y0: 240};    // husets fasad
  const WIN = [];
  [545, 715, 885].forEach(x => [305, 420].forEach(y => WIN.push([x, y])));
  WIN.push([545, 530], [885, 530], [715, 175]);
  const TREE = {x: 345, y: 400, r: 78};
  const HYDRANT = [420, GROUND], LAKE = {x0: 0, x1: 250, y: 560};
  const COLORS = ['#f0cf86', '#e08a6a', '#b9d08e', '#f3d56a', '#9fc0e6', '#dba0c0'];

  // Djuren som kan behöva räddas. Samma djur kan finnas på flera platser.
  const ANIMALS = {katt: {em: '🐱', name: 'Katten'}, hund: {em: '🐶', name: 'Hunden'}, kanin: {em: '🐰', name: 'Kaninen'}, fagel: {em: '🐥', name: 'Fågelungen'},
    hamster: {em: '🐹', name: 'Hamstern'}, get: {em: '🐐', name: 'Geten'}, ekorre: {em: '🐿️', name: 'Ekorren'}, uggla: {em: '🦉', name: 'Ugglan'}};
  // Var djuren sitter. win = fönstret de sitter i (där blir det ingen brand).
  const RESCUES = {
    katt_trad: {a: 'katt', x: 372, y: 352, where: 'i trädet'},
    fagel_trad: {a: 'fagel', x: 312, y: 334, where: 'i fågelholken', holk: true},
    hund_tak: {a: 'hund', x: 715, y: 96, where: 'på taket'},
    kanin_fonster: {a: 'kanin', x: 715, y: 180, where: 'i takfönstret', win: [715, 175]},
    hamster_fonster: {a: 'hamster', x: 955, y: 335, where: 'i fönstret', win: [955, 335]},
    get_tak: {a: 'get', x: 590, y: 180, where: 'på ladans tak'},
    katt_lada: {a: 'katt', x: 372, y: 352, where: 'i trädet'},
    hund_hoghus: {a: 'hund', x: 860, y: 78, where: 'på höghusets tak'},
    katt_hoghus: {a: 'katt', x: 620, y: 78, where: 'på höghusets tak'},
    ekorre_tall: {a: 'ekorre', x: 392, y: 300, where: 'i tallen'},
    uggla_holk: {a: 'uggla', x: 372, y: 360, where: 'i holken', holk: true}
  };
  const grid = (xs, ys, s) => xs.flatMap(x => ys.map(y => ({x, y, k: 'win', s})));
  const SCENES = [
    {id: 'hus', name: 'huset', icon: '🏠', title: 'Huset', veh: 'truck', tree: true, spots: WIN.map(([x, y]) => ({x, y, k: 'win', s: 1})), rescues: ['katt_trad', 'hund_tak', 'kanin_fonster']},
    {id: 'skola', name: 'skolan', icon: '🏫', title: 'Skolan', veh: 'truck', tree: true, spots: grid([495, 587, 679, 771, 863, 955], [335, 450], 0.78), rescues: ['katt_trad', 'fagel_trad', 'hamster_fonster']},
    {id: 'gard', name: 'bondgården', icon: '🌾', title: 'Bondgården', veh: 'truck', tree: true,
      spots: [{x: 565, y: 440, k: 'win', s: 0.8}, {x: 855, y: 440, k: 'win', s: 0.8}, {x: 710, y: 290, k: 'win', s: 0.8}, {x: 510, y: 585, k: 'open'}, {x: 915, y: 585, k: 'open'}, {x: 640, y: 585, k: 'open'}, {x: 790, y: 200, k: 'open'}],
      rescues: ['get_tak', 'katt_lada']},
    {id: 'hoghus', name: 'höghuset', icon: '🏢', title: 'Höghuset', veh: 'ladder', tree: false, spots: grid([600, 680, 760, 840], [150, 230, 310, 390, 470], 0.62), rescues: ['hund_hoghus', 'katt_hoghus']},
    {id: 'skog', name: 'skogen', icon: '🌲', title: 'Skogen', veh: 'heli', tree: false,
      spots: [{x: 500, y: 420, k: 'open'}, {x: 620, y: 395, k: 'open'}, {x: 740, y: 430, k: 'open'}, {x: 860, y: 405, k: 'open'}, {x: 960, y: 430, k: 'open'}, {x: 560, y: 575, k: 'open'}, {x: 800, y: 580, k: 'open'}, {x: 920, y: 578, k: 'open'}],
      rescues: ['ekorre_tall', 'uggla_holk']}
  ];

  // ---------- Rithjälp ----------
  const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => toHex(hexRgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const blend = (c, d, k) => { const b = hexRgb(d); return toHex(hexRgb(c).map((v, i) => v + (b[i] - v) * k)); };
  const lin = (c, x0, y0, x1, y1, stops) => { const gr = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => Array.isArray(s) ? gr.addColorStop(s[0], s[1]) : gr.addColorStop(i / (stops.length - 1), s)); return gr; };
  const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const oval = (g, x, y, rx, ry, a) => { g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, a || 0, 0, Math.PI * 2); };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const P2 = new Map(), pth = d => { let p = P2.get(d); if(!p){ p = new Path2D(d); P2.set(d, p); if(P2.size > 400) P2.delete(P2.keys().next().value); } return p; };
  const line = (g, d, c, w, a) => { g.globalAlpha = a == null ? 1 : a; g.strokeStyle = c; g.lineWidth = w; g.stroke(pth(d)); g.globalAlpha = 1; };
  // Blank lack: himlen upptill, ljus skuldra, mörk underkant.
  const lacquer = (g, c, top, bot) => lin(g, 0, top, 0, bot, [[0, mix(c, 0.55)], [0.14, mix(c, 0.22)], [0.42, c], [0.48, mix(c, 0.34)], [0.54, mix(c, -0.08)], [0.85, mix(c, -0.45)], [1, mix(c, -0.3)]]);
  const chrome = (g, y, h) => lin(g, 0, y, 0, y + h, [[0, '#ffffff'], [0.4, '#a9b2bc'], [0.52, '#59626d'], [1, '#c3cad2']]);
  // Mjuka prickar (rök, ånga, ljussken) ritas en gång som bilder och skalas sedan. Billigt även när det är många.
  const puffs = {}; function puff(rgb, core){ const k = rgb + core; if(puffs[k]) return puffs[k]; const c = document.createElement('canvas'); c.width = c.height = 96; const q = c.getContext('2d'), gr = q.createRadialGradient(48, 48, 0, 48, 48, 48); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(core, `rgba(${rgb},.55)`); gr.addColorStop(1, `rgba(${rgb},0)`); q.fillStyle = gr; q.fillRect(0, 0, 96, 96); return puffs[k] = c; }
  const blob = (g, x, y, r, rgb, a, core) => { if(a <= 0.01) return; g.globalAlpha = Math.min(1, a); g.drawImage(puff(rgb, core || 0.45), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  function glass(g, d, top, bot, x0, x1, seats){
    const p = pth(d), h = bot - top; g.fillStyle = lin(g, 0, top, 0, bot, [[0, '#a9cbe4'], [0.3, '#4d6d88'], [0.55, '#1d2b39'], [1, '#0c131b']]); g.fill(p); g.save(); g.clip(p);
    (seats || []).forEach(x => fighterHead(g, x, bot - h * 0.32, h * 0.24)); g.fillStyle = 'rgba(255,255,255,.2)'; for(let x = x0 + (x1 - x0) * 0.2; x < x1 + 10; x += Math.max(20, (x1 - x0) * 0.7)){ g.beginPath(); g.moveTo(x, bot); g.lineTo(x + h * 0.6, top); g.lineTo(x + h * 0.6 + 6, top); g.lineTo(x + 6, bot); g.fill(); } g.restore(); g.strokeStyle = '#14171b'; g.lineWidth = 1.6; g.stroke(p);
  }
  function wheel(g, x, y, r, rot){
    g.save(); g.translate(x, y); g.fillStyle = '#0c0d0f'; oval(g, 0, 0, r); g.fill(); g.rotate(rot || 0); g.strokeStyle = '#2b2f34'; g.lineWidth = r * 0.1; g.setLineDash([r * 0.16, r * 0.13]); oval(g, 0, 0, r * 0.95); g.stroke(); g.setLineDash([]);
    const ty = g.createRadialGradient(0, 0, r * 0.55, 0, 0, r * 0.92); ty.addColorStop(0, '#17191c'); ty.addColorStop(0.6, '#3d4147'); ty.addColorStop(1, '#17191c'); g.fillStyle = ty; oval(g, 0, 0, r * 0.89); g.fill();
    const R = r * 0.62, m = lin(g, -R, -R, R, R, ['#ffffff', '#b3bac2', '#596069']); g.fillStyle = '#15171a'; oval(g, 0, 0, R); g.fill(); g.fillStyle = m; oval(g, 0, 0, R * 0.9); g.fill(); g.fillStyle = 'rgba(0,0,0,.7)'; for(let i = 0; i < 8; i++){ const a = i / 8 * 6.2832; oval(g, Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66, R * 0.12); g.fill(); }
    g.fillStyle = lin(g, -R * 0.4, -R * 0.4, R * 0.4, R * 0.4, ['#ffffff', '#78818b']); oval(g, 0, 0, R * 0.4); g.fill(); g.strokeStyle = '#4a515a'; g.lineWidth = 1; g.stroke(); g.fillStyle = '#c9342a'; oval(g, 0, 0, R * 0.17); g.fill(); g.restore();
  }
  // Lövverk: klumpar av blad med ljuset uppifrån vänster.
  // Lövkrona: klungor av små löv i fyra toner, mörkast nederst och ljusast upp mot vänster.
  function foliage(g, x, y, r, c, sd, n){
    n = n || 16; const leaf = Math.max(3, r * 0.135);
    for(let k = 0; k < 4; k++){ const m = Math.round(n * [2.4, 2.2, 1.7, 1][k]), R = r * [1, 0.9, 0.74, 0.5][k], cx = x - k * r * 0.07, cy = y - k * r * 0.1;
      if(k < 2){ g.fillStyle = mix(c, -0.46 + k * 0.2); g.beginPath(); for(let j = 0; j < 14; j++){ const a = j / 14 * 6.283, w = R * (0.72 + hash(sd + j * 5 + k) * 0.12), px = cx + Math.cos(a) * w, py = cy + Math.sin(a) * w * 0.88; g.moveTo(px + R * 0.24, py); g.arc(px, py, R * 0.24, 0, 7); } g.fill(); oval(g, cx, cy, R * 0.8, R * 0.72); g.fill(); }
      for(let i = 0; i < m * 2; i++){ const a = hash(sd + i * 3 + k * 31) * 6.283, d = Math.sqrt(hash(sd + i * 7 + k * 17)) * R, q = leaf * (0.75 + hash(sd + i + k) * 0.6); g.fillStyle = mix(c, -0.36 + k * 0.22 + (hash(sd + i * 5 + k) - 0.5) * 0.16); oval(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.88, q, q * 0.62, a + hash(i) * 2); g.fill(); } }
  }
  const trunk = (g, x, y0, y1, w) => { g.fillStyle = lin(g, x - w, 0, x + w, 0, ['#6b4322', '#a8743f', '#4a2c14']); g.beginPath(); g.moveTo(x - w * 0.6, y0); g.lineTo(x + w * 0.6, y0); g.quadraticCurveTo(x + w * 0.7, y1 - 24, x + w * 1.5, y1); g.lineTo(x - w * 1.5, y1); g.quadraticCurveTo(x - w * 0.7, y1 - 24, x - w * 0.6, y0); g.fill(); g.strokeStyle = 'rgba(40,20,5,.45)'; g.lineWidth = 1.4; for(let i = 0; i < 4; i++){ const q = x - w * 0.4 + i * w * 0.27; g.beginPath(); g.moveTo(q, y0 + 6); g.quadraticCurveTo(q + 3, (y0 + y1) / 2, q - 1, y1 - 8); g.stroke(); } };
  function spruce(g, x, y, h, c){ g.fillStyle = '#4a2c14'; g.fillRect(x - h * 0.03, y - h * 0.12, h * 0.06, h * 0.12); for(let i = 0; i < 5; i++){ const w = h * (0.3 - i * 0.05), b = y - h * (0.1 + i * 0.17); g.fillStyle = lin(g, x - w, 0, x + w, 0, [mix(c, 0.22), c, mix(c, -0.4)]); g.beginPath(); g.moveTo(x, b - h * 0.3); for(let j = 0; j <= 6; j++){ const q = 1 - j / 3; g.lineTo(x + w * q, b + (j % 2 ? -h * 0.03 : h * 0.015)); } g.closePath(); g.fill(); } }

  // ---------- Figurer: djuren och brandmännen ----------
  function drawAnimal(g, k, R, happy, t){
    t = t || 0; const C = {katt: '#e8964a', hund: '#c98d55', kanin: '#cfc4bb', fagel: '#ffd23f', hamster: '#e2a65c', get: '#f1ece2', ekorre: '#c9692b', uggla: '#a9764a'}[k], ln = mix(C, -0.62); g.save(); g.lineJoin = g.lineCap = 'round'; const wag = Math.sin(t * 9) * 0.35, blink = (t % 3.1) < 0.13;
    const el = (c, x, y, a, b, r) => { const gr = g.createRadialGradient(x - a * 0.35, y - b * 0.45, 0, x, y, Math.max(a, b) * 1.15); gr.addColorStop(0, mix(c, 0.4)); gr.addColorStop(1, mix(c, -0.12)); g.fillStyle = gr; oval(g, x * R, y * R, a * R, b * R, r); g.fill(); g.strokeStyle = ln; g.lineWidth = R * 0.055; g.stroke(); };
    const flat = (c, x, y, a, b, r) => { g.fillStyle = c; oval(g, x * R, y * R, a * R, b * R, r); g.fill(); }, tri = (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x * R, y * R)); g.closePath(); g.fill(); g.strokeStyle = ln; g.lineWidth = R * 0.055; g.stroke(); };
    // Svans, kropp och armar. En arm vinkar.
    if(k === 'katt' || k === 'hund'){ g.strokeStyle = ln; g.lineWidth = R * 0.24; g.beginPath(); g.moveTo(R * 0.4, R * 0.85); g.quadraticCurveTo(R * 1.15, R * 0.8, R * (0.95 + wag * 0.4), R * 0.15); g.stroke(); g.strokeStyle = C; g.lineWidth = R * 0.16; g.stroke(); }
    if(k === 'ekorre'){ el('#b4561d', 0.78, 0.2, 0.36, 0.72, 0.3); el('#d98247', 0.8, 0.05, 0.17, 0.42, 0.3); }
    const belly = {katt: '#fbe9d2', hund: '#f6e6d0', kanin: '#f4eee8', fagel: '#fff0a8', hamster: '#fff3e0', get: '#ffffff', ekorre: '#f8e2c8', uggla: '#f3dfc4'}[k];
    el(C, 0, 0.62, 0.52, 0.52); flat(belly, 0, 0.68, 0.32, 0.38);
    if(k === 'uggla'){ g.strokeStyle = '#a9764a'; g.lineWidth = R * 0.04; [0.55, 0.72, 0.89].forEach(y => { g.beginPath(); for(let i = -1; i <= 1; i++) g.arc(i * R * 0.17, y * R, R * 0.08, 0.1, 3.04); g.stroke(); }); }
    const arm = (s, up) => { g.save(); g.translate(s * R * 0.42, R * 0.38); g.rotate(s * (up ? -2.3 + wag : 0.45)); el(C, 0, 0.24, k === 'fagel' || k === 'uggla' ? 0.2 : 0.13, 0.3); g.restore(); };
    arm(-1, happy); arm(1, true); [-1, 1].forEach(s => el(k === 'fagel' || k === 'uggla' ? '#f59a23' : mix(C, 0.12), s * 0.24, 1.08, 0.2, 0.1));
    // Öron och horn.
    if(k === 'kanin') [-1, 1].forEach(s => { el(C, s * 0.26, -1.0, 0.17, 0.5, s * 0.16 + wag * 0.1); flat('#f4a9b4', s * 0.26, -0.98, 0.08, 0.34, s * 0.16 + wag * 0.1); });
    if(k === 'katt') [-1, 1].forEach(s => { tri(C, [s * 0.16, -0.66], [s * 0.62, -1.02], [s * 0.64, -0.36]); tri('#f4a9a0', [s * 0.32, -0.66], [s * 0.55, -0.86], [s * 0.55, -0.5]); });
    if(k === 'ekorre' || k === 'hamster') [-1, 1].forEach(s => { el(C, s * 0.44, -0.7, 0.17, k === 'ekorre' ? 0.26 : 0.18, s * 0.3); flat('#f4b9a4', s * 0.44, -0.68, 0.09, 0.11); });
    if(k === 'uggla') [-1, 1].forEach(s => tri(C, [s * 0.18, -0.68], [s * 0.6, -0.98], [s * 0.62, -0.4]));
    if(k === 'get') [-1, 1].forEach(s => { g.strokeStyle = '#6b5a44'; g.lineWidth = R * 0.17; g.beginPath(); g.moveTo(s * R * 0.2, -R * 0.65); g.quadraticCurveTo(s * R * 0.3, -R * 1.1, s * R * 0.6, -R * 1.05); g.stroke(); g.strokeStyle = '#a8957a'; g.lineWidth = R * 0.09; g.stroke(); el(C, s * 0.68, -0.32, 0.26, 0.12, s * 0.5); });
    el(C, 0, -0.26, 0.62, 0.53);
    if(k === 'hund') [-1, 1].forEach(s => el('#7d4d26', s * 0.56, -0.2, 0.17, 0.4, s * -0.22)); if(k === 'fagel'){ g.strokeStyle = ln; g.lineWidth = R * 0.07; g.beginPath(); g.moveTo(0, -R * 0.76); g.quadraticCurveTo(-R * 0.05, -R, R * 0.12, -R * 1.02); g.moveTo(0, -R * 0.76); g.quadraticCurveTo(-R * 0.18, -R * 0.94, -R * 0.12, -R); g.stroke(); }
    if(k === 'katt'){ g.strokeStyle = '#a8602a'; g.lineWidth = R * 0.08; [-0.16, 0, 0.16].forEach(x => { g.beginPath(); g.moveTo(x * R, -R * 0.74); g.lineTo(x * 0.8 * R, -R * 0.55); g.stroke(); }); }
    if(k === 'uggla') [-1, 1].forEach(s => { flat('#fff', s * 0.25, -0.3, 0.25, 0.26); g.strokeStyle = '#6d4526'; g.lineWidth = R * 0.05; g.stroke(); }); else if(k !== 'fagel') flat(belly, 0, -0.08, 0.3, 0.22); if(k === 'hund') flat('#7d4d26', 0.24, -0.4, 0.17, 0.19);
    // Ögon, nos och mun: orolig före räddningen, glad efteråt.
    [-1, 1].forEach(s => { if(blink || (happy && t % 6 > 4)){ g.strokeStyle = '#241a1a'; g.lineWidth = R * 0.07; g.beginPath(); g.arc(s * R * 0.24, -R * 0.3, R * 0.1, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else { flat('#241a1a', s * 0.24, -0.33, 0.095, 0.125); flat('#fff', s * 0.24 - 0.035, -0.38, 0.038); } flat('rgba(255,110,110,.45)', s * 0.42, -0.1, 0.1, 0.065); });
    if(k === 'fagel' || k === 'uggla') tri('#f59a23', [-0.13, -0.2], [0.13, -0.2], [0, 0.02]); else flat(k === 'kanin' || k === 'hamster' ? '#e8788a' : '#2b1a18', 0, -0.17, 0.085, 0.06);
    if(k !== 'fagel' && k !== 'uggla'){ g.strokeStyle = '#2b1a18'; g.lineWidth = R * 0.055; if(happy){ g.fillStyle = '#8a2a2a'; g.beginPath(); g.arc(0, -R * 0.08, R * 0.15, 0.05 * Math.PI, 0.95 * Math.PI); g.closePath(); g.fill(); g.stroke(); } else { oval(g, 0, 0, R * 0.06, R * 0.08); g.fillStyle = '#6b2020'; g.fill(); } }
    if(k === 'katt' || k === 'hamster' || k === 'kanin'){ g.strokeStyle = 'rgba(60,40,30,.6)'; g.lineWidth = R * 0.025; [-1, 1].forEach(s => [0, 0.09].forEach(d => { g.beginPath(); g.moveTo(s * R * 0.26, R * (-0.1 + d)); g.lineTo(s * R * 0.68, R * (-0.16 + d * 1.8)); g.stroke(); })); }
    if(k === 'get') tri('#d9d0c0', [-0.1, 0.1], [0.1, 0.1], [0, 0.42]);
    if(!happy){ const d = (t * 0.7) % 1; g.globalAlpha = 1 - d; flat('#7cc8f7', 0.6, -0.62 + d * 0.3, 0.07, 0.11); g.globalAlpha = 1; } g.restore();
  }
  function fighterHead(g, x, y, r){ g.fillStyle = '#f2c39c'; oval(g, x, y, r * 0.82, r * 0.9); g.fill(); g.fillStyle = '#241a1a'; [-0.1, 0.42].forEach(d => { oval(g, x + d * r, y + r * 0.05, r * 0.1, r * 0.13); g.fill(); }); g.strokeStyle = '#8a4a2a'; g.lineWidth = r * 0.1; g.beginPath(); g.arc(x + r * 0.16, y + r * 0.3, r * 0.3, 0.2, 2.7); g.stroke(); g.fillStyle = lin(g, 0, y - r * 1.3, 0, y, ['#fff0a0', '#f2c230', '#c98d0c']); g.beginPath(); g.arc(x, y - r * 0.18, r * 1.02, Math.PI, 0); g.lineTo(x + r * 1.35, y - r * 0.02); g.lineTo(x - r * 1.2, y - r * 0.02); g.closePath(); g.fill(); g.strokeStyle = '#7a5200'; g.lineWidth = r * 0.09; g.stroke(); g.fillStyle = '#d6301f'; oval(g, x + r * 0.5, y - r * 0.5, r * 0.22); g.fill(); }
  // Brandman i helfigur, med fötterna i origo. arm: 'ner', 'upp' (jublar) eller 'håll' (håller i något framför sig).
  function fighter(g, s, arm, t){
    g.save(); g.scale(s, s); g.lineJoin = g.lineCap = 'round'; const suit = '#2d3850', dk = '#161c2b', limb = (x0, y0, x1, y1, w) => { g.strokeStyle = dk; g.lineWidth = w + 2.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = suit; g.lineWidth = w; g.stroke(); }, band = (x, y, w, a) => { g.save(); g.translate(x, y); g.rotate(a || 0); g.fillStyle = '#f7e23a'; g.fillRect(-w / 2, -2.4, w, 4.8); g.fillStyle = '#e9eef2'; g.fillRect(-w / 2, -0.9, w, 1.8); g.restore(); };
    [-5, 5].forEach(x => { limb(x * 0.8, -24, x, -5, 7.4); band(x, -11, 8.4); g.fillStyle = '#15171b'; box(g, x - 5, -6, 11, 6.4, 2.6); g.fill(); }); const w = Math.sin((t || 0) * 9) * 5;
    if(arm === 'upp'){ limb(-8, -44, -17, -58 + w, 6.4); limb(8, -44, 17, -58 - w, 6.4); [[-17, -61 + w], [17, -61 - w]].forEach(([x, y]) => { g.fillStyle = '#e9b126'; oval(g, x, y, 4.2); g.fill(); }); } else if(arm === 'ner'){ limb(-9, -43, -12, -27, 6.4); g.fillStyle = '#e9b126'; oval(g, -12.4, -24, 3.8); g.fill(); }
    box(g, -11.5, -48, 23, 27, 6); g.fillStyle = lin(g, -12, 0, 12, 0, [mix(suit, 0.25), suit, dk]); g.fill(); g.strokeStyle = dk; g.lineWidth = 1.4; g.stroke(); band(0, -28, 23); band(0, -37, 23); if(arm === 'ner'){ limb(9, -43, 13, -28, 6.4); g.fillStyle = '#e9b126'; oval(g, 13.4, -25, 3.8); g.fill(); } if(arm === 'håll'){ limb(4, -42, 18, -38, 6.4); g.fillStyle = '#e9b126'; oval(g, 20, -38, 4); g.fill(); } fighterHead(g, 0, -56, 10.5); g.restore();
  }

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let rounds = parseInt(store.get('rundor-' + (big ? 'big' : 'small')) || '0', 10) || 0;
    let col = {platser: {}, djur: {}};
    try{ col = Object.assign(col, JSON.parse(store.get('samling') || '{}') || {}); }catch(e){}
    const saveCol = () => { try{ store.set('samling', JSON.stringify(col)); }catch(e){} };

    if(!document.getElementById('bk-css')){ const s = document.createElement('style'); s.id = 'bk-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'bk';
    el.innerHTML = `<div class="bk-top"><div class="bk-title">Brandkåren</div><div class="bk-pill" data-k="left" aria-live="polite"></div>
        <div class="bk-pill bk-tank" aria-label="Vattentanken">💧<i><b></b></i></div><div class="bk-pill" data-k="rounds"></div><button type="button" class="bk-btn" data-k="col" aria-label="Samlingen">🏅</button></div>
      <div class="bk-area"><canvas aria-label="Brandkåren släcker en brand"></canvas><div class="bk-say" aria-live="polite"></div>
        <div class="bk-lift" role="group" aria-label="Stegen"><button type="button" data-d="-1" aria-label="Höj stegen">⬆</button><button type="button" data-d="1" aria-label="Sänk stegen">⬇</button></div></div>
      <div class="bk-alarm" role="dialog" aria-live="assertive"><div class="bk-big"></div><button type="button" class="bk-larm">🚨<br>LARM!</button></div>
      <div class="bk-end" role="dialog" aria-live="polite"><div class="bk-big">Alla bränder är släckta! 🚒</div><div class="bk-medal"></div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button type="button" data-k="next">Nästa larm</button><button type="button" data-k="col2">🏅 Samlingen</button></div></div>
      <div class="bk-col" role="dialog" aria-label="Samlingen"><div class="bk-big">🏅 Samlingen</div><h3>Platser</h3><div class="bk-grid" data-k="pl"></div><h3>Räddade djur</h3><div class="bk-grid" data-k="dj"></div><button type="button" class="close">Stäng</button></div>`;
    root.append(el);
    const area = el.querySelector('.bk-area'), cv = area.querySelector('canvas'), g = cv.getContext('2d');
    const sayEl = el.querySelector('.bk-say'), leftEl = el.querySelector('[data-k="left"]'), roundsEl = el.querySelector('[data-k="rounds"]'), endEl = el.querySelector('.bk-end');
    const alarmEl = el.querySelector('.bk-alarm'), colEl = el.querySelector('.bk-col'), tankEl = el.querySelector('.bk-tank'), liftEl = el.querySelector('.bk-lift');

    // ---------- Ljud ----------
    let ac = null, water = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    function tone(freqs, vol, type, gap, dur){
      const a = actx(); if(!a) return;
      freqs.forEach((f, i) => { const o = a.createOscillator(), gg = a.createGain(), t = a.currentTime + i * (gap || 0.1);
        o.type = type || 'sine'; o.frequency.value = f; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02); gg.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.2));
        o.connect(gg).connect(a.destination); o.start(t); o.stop(t + (dur || 0.2) + 0.02); });
    }
    let noiseBuf = null;
    const noise = a => { if(noiseBuf) return noiseBuf; const n = a.sampleRate, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for(let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (noiseBuf = b); };
    function waterSound(on, low){
      const a = actx(); if(!a) return;
      if(on && !water){ const s = a.createBufferSource(), f = a.createBiquadFilter(), gg = a.createGain(); s.buffer = noise(a); s.loop = true; f.type = 'bandpass'; f.frequency.value = low ? 600 : 1400; f.Q.value = 0.7;
        gg.gain.value = 0.0001; gg.gain.exponentialRampToValueAtTime(0.09, a.currentTime + 0.08); s.connect(f).connect(gg).connect(a.destination); s.start(); water = {s, gg}; }
      if(!on && water){ const w = water; water = null; try{ w.gg.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.15); w.s.stop(a.currentTime + 0.2); }catch(e){} }
    }
    let lastSizzle = 0;
    function sizzle(loud){
      const a = actx(); if(!a) return; const now = a.currentTime; if(!loud && now - lastSizzle < 0.12) return; lastSizzle = now;
      const s = a.createBufferSource(), f = a.createBiquadFilter(), gg = a.createGain(), d = loud ? 0.9 : 0.12;
      s.buffer = noise(a); f.type = 'highpass'; f.frequency.value = 3000; gg.gain.setValueAtTime(loud ? 0.12 : 0.03, now); gg.gain.exponentialRampToValueAtTime(0.0001, now + d);
      s.connect(f).connect(gg).connect(a.destination); s.start(now, Math.random() * 0.5); s.stop(now + d);
    }
    function siren(n){ if(!actx()) return; for(let i = 0; i < (n || 4); i++) setTimeoutT(() => tone([i % 2 ? 660 : 880], 0.05, 'square', 0, 0.36), i * 400); }
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    const timers = new Set();
    function setTimeoutT(fn, ms){ const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; }
    let sayTimer = null;
    const say = (t, ms) => { sayEl.textContent = t; sayEl.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => sayEl.classList.remove('on'), ms || 2200); };

    // ---------- Läge ----------
    let S = SCENES[0], R = RESCUES.katt_trad, fires = [], drops = [], splashes = [], smoke = [], embers = [], houseCol = COLORS[0], phase = 'alarm', clock = 0;
    let aim = [700, 380], spraying = false, sprayUntil = 0, emitAcc = 0, wind = 0, windTarget = 0, idleT = 0, hint = null;
    let ladder = 0, saveT = 0, animalPos = [0, 0], doneT = 0, driveT = 0, tank = 1, filling = 0, emptySaid = false, helpT = 0, thanksT = -9;
    let ladderY = 380, liftDir = 0, heli = {x: 330, y: 130, tx: 330}, heliTrip = null;
    const NOZ = () => S.veh === 'ladder' ? [436, ladderY - 8] : NOZ0;
    const rescueAt = () => [R.x, R.y];
    function newRound(){
      timers.forEach(clearTimeout); timers.clear();
      S = SCENES[rounds % SCENES.length];
      houseCol = COLORS[Math.floor(Math.random() * COLORS.length)];
      // Djuret: helst ett som inte har räddats här förut.
      const opt = S.rescues.slice().sort(() => Math.random() - 0.5).sort((a, b) => (col.djur[RESCUES[a].a] ? 1 : 0) - (col.djur[RESCUES[b].a] ? 1 : 0));
      R = RESCUES[opt[0]];
      const free = S.spots.filter(p => !(R.win && Math.hypot(p.x - R.win[0], p.y - R.win[1]) < 10));
      const n = Math.min(free.length, big ? 7 : 4), pick = free.slice().sort(() => Math.random() - 0.5).slice(0, n);
      fires = pick.map(p => ({x: p.x, y: p.y, k: p.k, s: p.s || 1, hp: big ? 0.8 : 1, out: false, seed: Math.random() * 10, outT: 0}));
      drops = []; splashes = []; smoke = []; embers = []; phase = 'alarm'; ladder = 0; saveT = 0; animalPos = [R.x, R.y]; doneT = 0; idleT = 0; hint = null; driveT = 0;
      tank = 1; filling = 0; emptySaid = false; helpT = 0; thanksT = -9; ladderY = 400; liftDir = 0; heli = {x: 330, y: 130, tx: 330}; heliTrip = null;
      wind = 0; windTarget = big ? (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 110) : 0;
      endEl.classList.remove('on'); liftEl.classList.toggle('on', big && S.veh === 'ladder');
      alarmEl.querySelector('.bk-big').textContent = `Det brinner ${S.id === 'skog' ? 'i' : 'på'} ${S.name}! 🔥`.replace('på huset', 'i huset').replace('på skolan', 'i skolan').replace('på höghuset', 'i höghuset');
      alarmEl.classList.add('on'); paint(); tone([880, 660, 880, 660], 0.06, 'square', 0.25, 0.22);
      speak(alarmEl.querySelector('.bk-big').textContent.replace(' 🔥', '') + ' Tryck på larmknappen!');
    }
    function goDrive(){
      if(phase !== 'alarm') return;
      alarmEl.classList.remove('on'); phase = 'drive'; driveT = 0; paint(); siren(8);
      speak(S.veh === 'heli' ? 'Helikoptern lyfter!' : `Brandbilen åker till ${S.name}!`);
    }
    function arrive(){
      phase = 'fire'; paint();
      const A = ANIMALS[R.a];
      setTimeoutT(() => { say(S.veh === 'heli' ? 'Håll fingret där vattnet ska släppas 💧' : 'Spruta vatten på elden! 🔥', 2600);
        speak(`Vi är framme! Släck elden. ${A.name} ${R.where} behöver också hjälp.`); }, 300);
    }
    const burning = () => fires.filter(f => !f.out).length;
    function paint(){
      const n = burning(), A = ANIMALS[R.a];
      leftEl.textContent = phase === 'fire' ? `🔥 ${n} kvar` : phase === 'rescue' ? `${A.em} Rädda ${A.name.toLowerCase()}!` : phase === 'saving' ? `${A.em} Räddning pågår!` : phase === 'done' ? '✅ Klart' : `${S.icon} ${S.title}`;
      roundsEl.textContent = `🚒 ${rounds}`;
      tankEl.querySelector('b').style.width = Math.round(tank * 100) + '%'; tankEl.classList.toggle('low', tank < 0.2);
      tankEl.title = S.veh === 'heli' ? 'Vattnet i helikopterns hink' : 'Vattnet i brandbilens tank';
    }

    // ---------- Vatten ----------
    // Liten nivå: vattnet landar där fingret är. Stor nivå: vattnet sprutar med fast fart åt det håll fingret pekar.
    // Farten räcker till de bortersta och högsta fönstren även i motvind (förut 780, då nådde vattnet inte
    // skolans bortersta övre fönster).
    const V0 = 1000;
    function launch(){
      const nz = NOZ();
      if(big){ const a = Math.atan2(aim[1] - nz[1], aim[0] - nz[0]) + (Math.random() - 0.5) * 0.02, v = V0 * (0.995 + Math.random() * 0.01);
        return {x: nz[0], y: nz[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, T: 9, tx: aim[0]}; }
      const tx = aim[0] + (Math.random() - 0.5) * 18, ty = aim[1] + (Math.random() - 0.5) * 18;
      const d = Math.hypot(tx - nz[0], ty - nz[1]), T = (0.42 + d / 1500) * (0.96 + Math.random() * 0.08);
      return {x: nz[0], y: nz[1], vx: (tx - nz[0]) / T, vy: (ty - nz[1] - 0.5 * G * T * T) / T, age: 0, T};
    }
    function emit(){
      if(S.veh === 'heli'){ drops.push({x: heli.x + (Math.random() - 0.5) * 20, y: heli.y + 92, vx: (heli.tx - heli.x) * 0.3 + (Math.random() - 0.5) * 30, vy: 60 + Math.random() * 40, age: 0, T: 9, rain: true}); return; }
      drops.push(launch());
    }
    function hitFire(p){
      let best = null, bd = big ? 58 : 50;
      fires.forEach(f => { if(f.out) return; const d = Math.hypot(f.x - p.x, f.y + 10 - p.y); if(d < bd * f.s + 6){ bd = d; best = f; } });
      return best;
    }
    function land(p){
      splashes.push({x: p.x, y: p.y, t: 0});
      if(phase !== 'fire') return;
      const best = hitFire(p); if(!best) return;
      best.hp -= big ? 0.011 : 0.016; sizzle(false);
      if(best.hp <= 0){
        best.out = true; best.hp = 0; best.outT = clock; sizzle(true); tone([660, 880, 1175], 0.08, 'sine', 0.08);
        for(let i = 0; i < 8; i++) smoke.push({x: best.x + (Math.random() - 0.5) * 30, y: best.y - 10, r: 10 + Math.random() * 10, t: -i * 0.12, dark: true});
        const n = burning(); paint(); hint = null;
        if(n === 0){ phase = 'rescue'; spraying = false; waterSound(false); const A = ANIMALS[R.a];
          setTimeoutT(() => { say(`Bra jobbat! Nu räddar vi ${A.name.toLowerCase()}! Tryck på ${A.em}`, 3400); speak(`Bra jobbat! Alla bränder är släckta. Nu måste vi rädda ${A.name.toLowerCase()} ${R.where}. Tryck på ${A.name.toLowerCase()}!`); }, 600); paint(); }
        else say(['Släckt! 💦', 'Bra! Den är släckt!', `Snart klart! ${n} kvar`][Math.min(2, Math.floor(Math.random() * 3))], 1400);
      }
    }
    function refill(){
      if(filling || tank >= 0.99){ if(tank >= 0.99) say('Tanken är redan full 💧', 1400); return; }
      if(S.veh === 'heli'){ heliTrip = {t: 0, back: heli.x}; say('Helikoptern hämtar vatten i sjön 🚁💧', 2000); speak('Vi hämtar vatten i sjön.'); return; }
      filling = 0.001; spraying = false; say('Slangen kopplas till brandposten 💧', 2000); speak('Vi kopplar slangen till brandposten.');
    }
    function rescue(){
      if(phase !== 'rescue') return;
      phase = 'saving'; saveT = 0; paint(); tone([523, 659], 0.08, 'triangle', 0.12);
    }

    // ---------- Simulering ----------
    function step(dt){
      if(!(dt > 0)) return;
      clock += dt;
      if(phase === 'drive'){ driveT += dt; if(driveT > 3.4) arrive(); return; }
      if(big){ wind += (windTarget - wind) * Math.min(1, dt * 0.6); if(Math.random() < dt * 0.08) windTarget = (Math.random() < 0.5 ? -1 : 1) * (80 + Math.random() * 130); }
      // Helikoptern flyger mot fingret; stegbilens stege följer fingret (liten) eller styrs med pilarna (stor).
      if(S.veh === 'heli'){
        if(heliTrip){ heliTrip.t += dt; const t = heliTrip.t;
          const tx = t < 1.6 ? LAKE.x0 + 130 : heliTrip.back, ty = t < 1.6 ? 130 : 130;
          heli.x += (tx - heli.x) * Math.min(1, dt * 2.4); heli.y += (ty - heli.y) * Math.min(1, dt * 3);
          if(t > 1.6 && t < 3) tank = Math.min(1, tank + dt / 1.2);
          if(t > 1.6 && t < 1.7) tone([300, 240], 0.06, 'sine', 0.12, 0.3);
          if(t > 4.2){ heliTrip = null; tank = 1; emptySaid = false; say('Hinken är full! 💧', 1400); }
          paint();
        } else if(phase !== 'saving'){ heli.x += (heli.tx - heli.x) * Math.min(1, dt * 2.2); heli.y += (130 - heli.y) * Math.min(1, dt * 3); }
      }
      if(S.veh === 'ladder' && phase === 'fire'){
        if(big) ladderY = Math.max(110, Math.min(470, ladderY + liftDir * 210 * dt));
        else if(spraying || clock < sprayUntil) ladderY += (Math.max(110, Math.min(470, aim[1] + 50)) - ladderY) * Math.min(1, dt * 2.5);
      }
      if(filling){ filling += dt; tank = Math.min(1, tank + dt / 2.2); if(Math.floor(filling * 8) % 2 === 0 && Math.random() < 0.3) tone([180 + Math.random() * 80], 0.03, 'sine', 0, 0.12); paint();
        if(tank >= 1){ filling = 0; emptySaid = false; tone([660, 880], 0.07, 'sine', 0.1); say('Full tank! 💧', 1400); } }
      const nearOver = S.veh !== 'heli' || Math.abs(heli.tx - heli.x) < 60;
      const on = phase === 'fire' && (spraying || clock < sprayUntil) && tank > 0 && !filling && !heliTrip && nearOver;
      waterSound(on, S.veh === 'heli');
      if(on){ emitAcc += dt * (S.veh === 'heli' ? 70 : 55); while(emitAcc >= 1){ emitAcc--; emit(); } idleT = 0; hint = null;
        tank = Math.max(0, tank - dt / (big ? 12 : 14)); paint();
        if(tank <= 0 && !emptySaid){ emptySaid = true; spraying = false;
          if(S.veh === 'heli'){ say('Hinken är tom! Tryck på sjön 🌊', 3000); speak('Hinken är tom. Tryck på sjön så hämtar vi mer vatten.'); }
          else { say('Tanken är tom! Tryck på brandposten 🚒', 3000); speak('Tanken är tom. Tryck på brandposten så kopplar vi slangen.'); } } }
      else { emitAcc = 0; if(phase === 'fire'){ idleT += dt; if(!hint && idleT > (big ? 14 : 8)) hint = fires.find(f => !f.out) || null; } }
      const keep = [];
      drops.forEach(p => {
        p.age += dt; p.vy += G * dt * (p.rain ? 0.7 : 1); p.vx += wind * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        // Stor nivå: vattnet landar där bågen når fingrets sida (huset står där), så att det inte fastnar i fönstret bredvid.
        const f = p.rain ? hitFire(p) : null;
        if(p.rain ? (f && p.y > f.y - 20 * f.s) || p.y >= GROUND : p.tx ? p.x >= p.tx || p.y >= GROUND : (p.age >= p.T || p.y >= GROUND)) land(p); else keep.push(p);
      });
      drops = keep;
      splashes = splashes.filter(s => (s.t += dt) < 0.35);
      // Efter släckningen ryker det och glöder en stund.
      fires.forEach(f => { if(!f.out) return; const age = clock - f.outT;
        if(age < 6 && Math.random() < dt * (age < 2 ? 6 : 3)) smoke.push({x: f.x + (Math.random() - 0.5) * 24 * f.s, y: f.y - 20 * f.s, r: 6 + Math.random() * 6, t: 0, wisp: true});
        if(age < 3.5 && Math.random() < dt * 8) embers.push({x: f.x + (Math.random() - 0.5) * 40 * f.s, y: f.y + 20 * f.s, vy: -20 - Math.random() * 30, t: 0}); });
      smoke = smoke.filter(s => { s.t += dt; if(s.t > 0){ s.y -= (s.wisp ? 30 : 40) * dt; s.x += wind * 0.15 * dt + (s.wisp ? Math.sin(clock * 2 + s.y * 0.05) * 6 * dt : 0); s.r += (s.wisp ? 8 : 14) * dt; } return s.t < (s.wisp ? 2.6 : 2.4); });
      embers = embers.filter(e => { e.t += dt; e.y += e.vy * dt; return e.t < 1.2; });
      if(big && phase === 'fire') fires.forEach(f => { if(!f.out && f.hp < 1) f.hp = Math.min(1, f.hp + dt * 0.035); });
      // Djuret vinkar och ropar på hjälp ibland.
      if(phase === 'fire' || phase === 'rescue'){ helpT += dt; if(helpT > (phase === 'rescue' ? 4 : 9)){ helpT = 0; tone([1200, 1000], 0.04, 'triangle', 0.1, 0.12); } }
      // Räddningen: stege, stegbil eller helikopterns linkorg.
      if(phase === 'saving'){
        saveT += dt; const t = saveT, A = ANIMALS[R.a];
        if(S.veh === 'truck'){
          ladder = Math.min(1, t / 1.4);
          const k = Math.max(0, Math.min(1, (t - 1.6) / 2)), top = [R.x - 6, R.y + 20], bot = [190, 440];
          animalPos = [top[0] + (bot[0] - top[0]) * k, top[1] - 20 + (bot[1] - top[1]) * k - Math.abs(Math.sin(k * Math.PI * 6)) * 6];
          if(t > 3.8) finish();
        } else if(S.veh === 'ladder'){
          // Stegen åker upp till djuret, djuret kliver i korgen och stegen åker ned.
          const up = Math.min(1, t / 1.6), down = Math.max(0, Math.min(1, (t - 2.4) / 1.8));
          ladder = up * (1 - down);
          if(t > 1.6 && t < 2.4){ const k = (t - 1.6) / 0.8; animalPos = [R.x + (tipAt(1)[0] - R.x) * k, R.y + (tipAt(1)[1] - 18 - R.y) * k - Math.sin(k * Math.PI) * 20]; }
          else if(t >= 2.4){ const tp = tipAt(ladder); animalPos = [tp[0], tp[1] - 18]; }
          if(t > 4.4){ const k = Math.min(1, (t - 4.4) / 0.6); animalPos = [animalPos[0] + (190 - animalPos[0]) * k, animalPos[1] + (560 - animalPos[1]) * k - Math.sin(k * Math.PI) * 30]; }
          if(t > 5.1) finish();
        } else {
          // Helikoptern flyger över djuret och firar ned en korg.
          heli.tx = R.x; heli.x += (R.x - heli.x) * Math.min(1, dt * 2.2);
          const rope = Math.max(0, Math.min(1, (t - 1.2) / 1)), lift = Math.max(0, Math.min(1, (t - 2.6) / 1.2));
          heli.rope = (R.y - heli.y - 30) * rope * (1 - lift);
          if(t > 2.6) animalPos = [heli.x, heli.y + 30 + heli.rope];
          if(t > 4.2){ heli.x += (330 - heli.x) * Math.min(1, dt * 1.5); animalPos = [heli.x, heli.y + 40]; }
          if(t > 5.2){ heli.rope = 0; finish(); }
        }
      }
      if(phase === 'done'){ ladder = Math.max(0, ladder - dt * 0.8); }
    }
    function finish(){
      phase = 'done'; doneT = 0; thanksT = clock; paint(); const A = ANIMALS[R.a];
      tone([523, 659, 784, 1047], 0.1, 'sine', 0.11); say(`${A.name} är räddad! ${A.em}❤️`, 2600); speak(`${A.name} är räddad! Tack, brandkåren!`);
      rounds++; try{ store.set('rundor-' + (big ? 'big' : 'small'), String(rounds)); }catch(e){}
      const newPlace = !col.platser[S.id], newAnimal = !col.djur[R.a];
      col.platser[S.id] = (col.platser[S.id] || 0) + 1; col.djur[R.a] = (col.djur[R.a] || 0) + 1; saveCol(); paint();
      endEl.querySelector('.bk-medal').textContent = newPlace || newAnimal ? `🏅 Ny medalj: ${[newPlace ? S.icon + ' ' + S.title : '', newAnimal ? A.em + ' ' + A.name : ''].filter(Boolean).join(' och ')}!` : `🏅 ${S.icon} ${S.title} · ${A.em} ${A.name}`;
      setTimeoutT(() => { endEl.classList.add('on'); if(typeof opts.onFinish === 'function') opts.onFinish(); }, 2600);
    }
    // Stegbilens stege: från vridkransen på bilen till toppen (rest = där sprutan står, 1 = framme hos djuret).
    const LADDER_BASE = [120, 446];
    const tipAt = k => { const rest = [436, ladderY], goal = [R.x - 34, R.y + 26]; return [rest[0] + (goal[0] - rest[0]) * k, rest[1] + (goal[1] - rest[1]) * k]; };

    // ---------- Ritning ----------
    let wheelRot = 0, scale = 1, ox = 0, oy = 0, dpr = 1, bgCv = null, houseCv = null, houseKey = '', staticCv = null, staticKey = '';
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = w * dpr; cv.height = h * dpr;
      scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2;
      XB = [-ox / scale - 2, VW + ox / scale + 2, -oy / scale - 2, VH + oy / scale + 2]; bgCv = null; houseCv = null;
    }
    // Egen tid på dygnet för varje plats. sky = himlens färger, haze = färg på det som är långt bort, night = mörkt.
    const PAL = {
      hus:    {sky: ['#24407c', '#8a6a9c', '#f0987a', '#ffd9a4'], sun: [150, 470, '#ffe9b8'], haze: '#8f7f9c', hill: '#4a6a52', grass: ['#6ea35a', '#3f6e3c'], road: '#4b4d5a', lit: 0.55, night: 0.16},
      skola:  {sky: ['#3f93dd', '#8cc8f0', '#dff1fb'], sun: [130, 110, '#fff6cf'], haze: '#a9c3d8', hill: '#8fc27a', grass: ['#86cc6c', '#559c46'], road: '#6b727b', lit: 0, night: 0},
      gard:   {sky: ['#3c62a8', '#c98a94', '#f8b06a', '#ffe6a8'], sun: [230, 500, '#fff0b8'], haze: '#b08a80', hill: '#a08a48', grass: ['#a3b04e', '#6d7c33'], road: '#6d5f52', lit: 0.35, night: 0.08},
      hoghus: {sky: ['#070d28', '#182552', '#3d3a72', '#8a5a80'], sun: null, haze: '#27305a', hill: '#1e2c48', grass: ['#2f5a44', '#1a3630'], road: '#2c303d', lit: 0.62, night: 0.34},
      skog:   {sky: ['#4a5f8c', '#b58a86', '#f0a266', '#ffd694'], sun: [820, 250, '#ffe0a0'], haze: '#9a8a86', hill: '#5d7a55', grass: ['#6f9a50', '#41693a'], road: '#5b5348', lit: 0, night: 0.05}
    };
    const pal = () => PAL[S.id];
    let XB = [0, VW, 0, VH];
    function offscreen(paintFn){
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
      const b = c.getContext('2d'); b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr); paintFn(b); return c;
    }
    const cloud = (b, x, y, k, light, dark) => { b.save(); b.beginPath(); [[-36, 10, 17], [-14, 0, 24], [14, -14, 29], [44, -4, 25], [70, 8, 19]].forEach(([dx, dy, r]) => { b.moveTo(x + (dx + r) * k, y + dy * k); b.arc(x + dx * k, y + dy * k, r * k, 0, 7); }); b.roundRect(x - 54 * k, y + 2 * k, 144 * k, 26 * k, 13 * k); b.clip(); b.fillStyle = lin(b, 0, y - 42 * k, 0, y + 30 * k, [`rgb(${light})`, `rgb(${light})`, `rgb(${dark})`]); b.fillRect(x - 60 * k, y - 50 * k, 170 * k, 90 * k); blob(b, x + 4 * k, y + 20 * k, 34 * k, dark, 0.7, 0.3); blob(b, x + 48 * k, y + 20 * k, 30 * k, dark, 0.7, 0.3); b.restore(); };
    function paintSky(b, T, hz){
      const [x0, x1, y0] = XB; b.fillStyle = lin(b, 0, y0, 0, hz, T.sky); b.fillRect(x0, y0, x1 - x0, hz - y0 + 40);
      if(T.sun){ const [x, y, c] = T.sun, q = b.createRadialGradient(x, y, 10, x, y, 380), k = hexRgb(c).join(','); q.addColorStop(0, `rgba(${k},.95)`); q.addColorStop(0.13, `rgba(${k},.5)`); q.addColorStop(1, `rgba(${k},0)`); b.fillStyle = q; b.fillRect(x0, y0, x1 - x0, hz - y0 + 40); b.fillStyle = c; oval(b, x, y, 34); b.fill(); }
      else { b.fillStyle = '#fff'; for(let i = 0; i < 130; i++){ b.globalAlpha = 0.35 + hash(i + 5) * 0.65; oval(b, x0 + hash(i) * (x1 - x0), y0 + hash(i + 50) * (hz - y0) * 0.75, 0.6 + hash(i + 3) * 1.3); b.fill(); } b.globalAlpha = 1;
        const m = b.createRadialGradient(150, 120, 20, 150, 120, 190); m.addColorStop(0, 'rgba(230,236,255,.55)'); m.addColorStop(1, 'rgba(180,200,255,0)'); b.fillStyle = m; oval(b, 150, 120, 190); b.fill(); const q = b.createRadialGradient(138, 106, 4, 150, 120, 40); q.addColorStop(0, '#fffef2'); q.addColorStop(1, '#cdd3e6'); b.fillStyle = q; oval(b, 150, 120, 36); b.fill(); b.fillStyle = 'rgba(120,130,165,.28)'; [[140, 112, 8], [164, 130, 6], [152, 138, 4], [166, 106, 4]].forEach(([x, y, r]) => { oval(b, x, y, r); b.fill(); }); }
      const L = T.night > 0.3 ? '96,104,150' : T.sky.length === 3 ? '255,255,255' : '255,226,200', D = T.night > 0.3 ? '54,60,104' : T.sky.length === 3 ? '226,240,250' : '214,150,150';
      b.globalAlpha = 0.85; cloud(b, 300, 120, 1.05, L, D); cloud(b, 560, 70, 0.8, L, D); cloud(b, 40, 210, 0.7, L, D); cloud(b, x1 - 90, 190, 0.75, L, D); b.globalAlpha = 1;
    }
    // Stadens hus i bakgrunden: två lager, närmare = mörkare, med tända fönster på kvällen.
    function skyline(b, T, base, x0, x1, k, col, sd, w0){
      for(let x = x0 - 20, i = sd; x < x1; i++){ const w = (w0 || 48) + hash(i) * 40, h = (70 + hash(i + 9) * 130) * k, y = base - h; b.fillStyle = lin(b, x, 0, x + w, 0, [mix(col, 0.1), mix(col, -0.12)]); b.fillRect(x, y, w, h + 30);
        if(hash(i + 3) > 0.6){ b.beginPath(); b.moveTo(x, y); b.lineTo(x + w / 2, y - 22 * k); b.lineTo(x + w, y); b.fill(); } else if(hash(i + 3) > 0.35){ b.fillRect(x + w * 0.6, y - 16 * k, 8, 18 * k); b.fillRect(x + w * 0.2, y - 6, 14, 7); }
        for(let yy = y + 10; yy < base - 12; yy += 15) for(let xx = x + 6; xx < x + w - 9; xx += 13){ const on = hash(xx * 3.1 + yy * 7.7) < T.lit; b.fillStyle = on ? (T.night > 0.3 ? 'rgba(255,214,120,.85)' : 'rgba(255,224,150,.6)') : T.night > 0.3 ? 'rgba(10,16,44,.5)' : 'rgba(255,255,255,.2)'; b.fillRect(xx, yy, 6, 8); } x += w + 3; }
    }
    function paintBg(b){
      const T = pal(), [x0, x1, y0, y1] = XB, W = x1 - x0, cs = S.id; paintSky(b, T, GROUND);
      if(cs === 'gard'){
        // Åkrar och kullar.
        [[520, 34, 0.004, 0.35], [555, 26, 0.006, 0.18], [588, 18, 0.008, 0]].forEach(([y, a, f, h], i) => { b.fillStyle = blend(T.hill, T.haze, h * 1.6); b.beginPath(); b.moveTo(x0, GROUND + 5); for(let x = x0; x <= x1 + 10; x += 14) b.lineTo(x, y - a * Math.sin(x * f + i * 2)); b.lineTo(x1, GROUND + 5); b.fill(); b.save(); b.clip(); b.strokeStyle = 'rgba(90,60,10,.18)'; b.lineWidth = 2; for(let x = x0 - 300; x < x1 + 300; x += 26){ b.beginPath(); b.moveTo(x + (i % 2 ? 160 : -160), y - 40); b.lineTo(x, GROUND); b.stroke(); } b.restore(); });
        for(let i = 0; i < 9; i++) foliage(b, x0 + hash(i + 3) * W, 566 + hash(i) * 10, 18 + hash(i + 8) * 14, blend('#5f7a3a', T.haze, 0.3), i * 40, 7);
      } else if(cs === 'skog'){
        [[430, 60, 0.0042, 0.8], [490, 44, 0.006, 0.55]].forEach(([y, a, f, h], i) => { b.fillStyle = blend(T.hill, T.haze, h); b.beginPath(); b.moveTo(x0, GROUND + 5); for(let x = x0; x <= x1 + 10; x += 14) b.lineTo(x, y - a * Math.sin(x * f + i * 2 + 1)); b.lineTo(x1, GROUND + 5); b.fill(); });
        for(let k = 0; k < 2; k++) for(let i = 0; i < 26; i++) spruce(b, x0 + (i + hash(i + k * 50)) * W / 25, 580 + k * 24, 110 + hash(i + 4 + k * 9) * 70, blend('#3f6b45', T.haze, 0.55 - k * 0.3));
      } else {
        skyline(b, T, GROUND - 40, x0, x1, 1.35, blend(T.haze, T.sky[T.sky.length - 1], 0.35), 5, 44); skyline(b, T, GROUND - 14, x0, x1, 0.95, T.haze, 60, 52);
        b.fillStyle = T.hill; b.beginPath(); b.moveTo(x0, GROUND + 5); for(let x = x0; x <= x1 + 20; x += 20) b.lineTo(x, GROUND - 18 - 8 * Math.sin(x * 0.012)); b.lineTo(x1, GROUND + 5); b.fill();
        for(let i = 0; i < 16; i++) foliage(b, x0 + (i + hash(i + 3)) * W / 15, GROUND - 14, 16 + hash(i + 8) * 14, blend(T.hill, '#2f5a34', 0.4), i * 40, 7);
      }
      // Gräskant, trottoar och gata.
      b.fillStyle = lin(b, 0, GROUND, 0, GROUND + 26, T.grass); b.fillRect(x0, GROUND - 1, W, 28); for(let i = 0; i < 260; i++){ const x = x0 + hash(i) * W, y = GROUND + 3 + hash(i + 5) * 18; b.strokeStyle = i % 2 ? mix(T.grass[0], 0.2) : mix(T.grass[1], -0.2); b.lineWidth = 1.3; b.beginPath(); b.moveTo(x, y + 3); b.lineTo(x + (hash(i + 9) - 0.5) * 4, y - 5); b.stroke(); }
      const ry = GROUND + 34; if(cs === 'skog' || cs === 'gard'){ b.fillStyle = lin(b, 0, ry - 10, 0, y1, [mix(T.road, 0.35), T.road, mix(T.road, -0.35)]); b.fillRect(x0, ry - 10, W, y1 - ry + 12); for(let i = 0; i < 160; i++){ const x = x0 + hash(i + 40) * W, y = ry - 4 + hash(i + 80) * (y1 - ry), r = 1 + hash(i) * 2; b.fillStyle = 'rgba(0,0,0,.22)'; oval(b, x + 1, y + 1, r * 1.5, r); b.fill(); b.fillStyle = mix(T.road, 0.3 + hash(i + 2) * 0.3); oval(b, x, y, r * 1.4, r * 0.9); b.fill(); } b.fillStyle = 'rgba(0,0,0,.16)'; [ry + 6, ry + 30].forEach(y => b.fillRect(x0, y, W, 8)); }
      else { const st = T.night > 0.3 ? '#6b7088' : T.night ? '#b3a6a8' : '#d5d9de'; b.fillStyle = lin(b, 0, ry - 13, 0, ry, [mix(st, 0.2), st]); b.fillRect(x0, ry - 13, W, 10); b.fillStyle = mix(st, -0.35); b.fillRect(x0, ry - 3, W, 5); b.fillStyle = 'rgba(0,0,0,.18)'; for(let x = Math.floor(x0 / 44) * 44; x < x1; x += 44) b.fillRect(x, ry - 13, 1.6, 15);
        b.fillStyle = lin(b, 0, ry, 0, y1, [mix(T.road, 0.12), T.road, mix(T.road, -0.3)]); b.fillRect(x0, ry + 2, W, y1 - ry); for(let i = 0; i < 500; i++){ b.fillStyle = i % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.12)'; b.fillRect(x0 + hash(i) * W, ry + 4 + hash(i + 77) * (y1 - ry), 2, 1.4); }
        b.fillStyle = 'rgba(255,255,255,.8)'; for(let x = Math.floor(x0 / 90) * 90 + 20; x < x1; x += 90) b.fillRect(x, GROUND + 60, 48, 5); b.fillStyle = '#23262b'; oval(b, 520, ry + 14, 22, 5); b.fill(); b.strokeStyle = 'rgba(255,255,255,.2)'; b.lineWidth = 1.2; oval(b, 520, ry + 14, 17, 3.4); b.stroke(); }
      // Gatlykta till vänster i staden, tänd på kvällen.
      if(cs === 'hoghus' || cs === 'hus'){ const x = 20; b.fillStyle = lin(b, x - 4, 0, x + 4, 0, ['#6b747e', '#23272d']); b.fillRect(x - 3, 330, 6, GROUND - 320); b.fillRect(x - 7, GROUND - 4, 14, 8); b.strokeStyle = '#3a4048'; b.lineWidth = 5; b.beginPath(); b.moveTo(x, 334); b.quadraticCurveTo(x + 2, 312, x + 30, 314); b.stroke(); box(b, x + 22, 310, 26, 9, 4); b.fillStyle = '#3a4048'; b.fill(); const q = b.createRadialGradient(x + 35, 322, 3, x + 35, 322, 150); q.addColorStop(0, 'rgba(255,232,170,.9)'); q.addColorStop(0.1, 'rgba(255,214,130,.4)'); q.addColorStop(1, 'rgba(255,200,110,0)'); b.fillStyle = q; oval(b, x + 35, 322, 150); b.fill(); }
    }
    // Fasadens grund: vägg med ljus från vänster och ambient skugga, begränsad till en form.
    const shade = (b, d, x0, x1, y0, y1, c) => { const p = pth(d); b.fillStyle = lin(b, x0, 0, x1, 0, [mix(c, 0.14), c, mix(c, -0.24)]); b.fill(p); b.save(); b.clip(p); return () => { b.fillStyle = lin(b, 0, y1 - 150, 0, y1, ['rgba(20,14,40,0)', 'rgba(20,14,40,.28)']); b.fillRect(x0 - 40, y0, x1 - x0 + 80, y1 - y0); b.restore(); }; };
    const bush = (b, x, y, r, sd) => { b.fillStyle = 'rgba(0,0,0,.22)'; oval(b, x, y + 2, r * 1.15, 5); b.fill(); foliage(b, x, y - r * 0.6, r, '#4f9a4a', sd, 10); };
    const steps = (b, x, w, y) => [0, 1].forEach(i => { b.fillStyle = lin(b, 0, y - 12 + i * 6, 0, y - 5 + i * 6, ['#dfe3e8', '#8d959f']); b.fillRect(x - i * 7, y - 12 + i * 6, w + i * 14, 7); });
    function door(b, x, y, w, h, c){ box(b, x - 7, y - 8, w + 14, h + 8, [8, 8, 0, 0]); b.fillStyle = '#f7f4ec'; b.fill(); b.strokeStyle = 'rgba(0,0,0,.35)'; b.lineWidth = 1.2; b.stroke(); box(b, x, y, w, h, [6, 6, 0, 0]); b.fillStyle = lin(b, x, 0, x + w, 0, [mix(c, 0.25), c, mix(c, -0.35)]); b.fill(); b.strokeStyle = mix(c, -0.6); b.lineWidth = 1.6; b.stroke(); [[0.46, 0.2], [0.7, 0.22]].forEach(([q, k]) => { b.fillStyle = 'rgba(0,0,0,.18)'; b.fillRect(x + w * 0.14, y + h * q, w * 0.72, h * k); b.fillStyle = 'rgba(255,255,255,.18)'; b.fillRect(x + w * 0.14, y + h * (q + k) - 1.6, w * 0.72, 1.6); }); box(b, x + w * 0.16, y + h * 0.08, w * 0.68, h * 0.3, 5); b.fillStyle = lin(b, 0, y, 0, y + h * 0.4, pal().lit ? ['#fff0b4', '#f0a94a'] : ['#cfeaff', '#3b6f9a']); b.fill(); b.strokeStyle = '#f7f4ec'; b.lineWidth = 2.4; b.stroke(); b.fillStyle = '#e9b126'; oval(b, x + w * 0.86, y + h * 0.52, 3.6); b.fill(); }
    function paintHouse(b){
      const {x0, x1, y0} = HOUSE, W = x1 - x0, c = houseCol, ax = (x0 + x1) / 2, gable = `M${x0} ${GROUND} L${x0} ${y0} L${ax} 112 L${x1} ${y0} L${x1} ${GROUND} Z`;
      b.fillStyle = 'rgba(0,0,0,.25)'; oval(b, ax, GROUND + 2, W / 2 + 26, 9); b.fill();
      // Skorsten.
      b.fillStyle = lin(b, 852, 0, 892, 0, ['#c8705a', '#8a3a2a', '#5a2218']); b.fillRect(852, 104, 40, 110); b.fillStyle = 'rgba(255,230,210,.22)'; for(let y = 112, r = 0; y < 210; y += 9, r++){ b.fillRect(852, y, 40, 1.4); for(let x = 852 + (r % 2) * 7; x < 892; x += 14) b.fillRect(x, y - 9, 1.4, 9); } box(b, 846, 96, 52, 12, 3); b.fillStyle = lin(b, 0, 96, 0, 108, ['#8d959f', '#3a4048']); b.fill();
      const end = shade(b, gable, x0, x1, 100, GROUND, c);
      // Stående panel med lister och en gavelrand.
      for(let x = x0 + 9; x < x1; x += 18){ b.fillStyle = 'rgba(0,0,0,.13)'; b.fillRect(x + 4, 100, 1.6, 540); b.fillStyle = 'rgba(255,255,255,.2)'; b.fillRect(x, 100, 1.8, 540); }
      b.fillStyle = '#f7f4ec'; b.fillRect(x0, y0 - 2, W, 9); b.fillStyle = 'rgba(0,0,0,.2)'; b.fillRect(x0, y0 + 7, W, 4); b.fillStyle = lin(b, 0, 110, 0, 176, ['rgba(30,14,40,.45)', 'rgba(30,14,40,0)']); b.fillRect(x0, 110, W, 70);
      b.fillStyle = lin(b, 0, GROUND - 26, 0, GROUND, ['#a9a49c', '#6b665f']); b.fillRect(x0, GROUND - 26, W, 26); b.strokeStyle = 'rgba(0,0,0,.22)'; b.lineWidth = 1.3; for(let i = 0; i < 26; i++){ const x = x0 + i * 20 + hash(i) * 6; b.beginPath(); b.moveTo(x, GROUND - 26 + (i % 2) * 13); b.lineTo(x + 2, GROUND - 13 + (i % 2) * 13); b.stroke(); } b.fillRect(x0, GROUND - 14, W, 1.2); end();
      b.fillStyle = '#f7f4ec'; [x0 - 5, x1 - 7].forEach(x => { b.fillStyle = lin(b, x, 0, x + 12, 0, ['#ffffff', '#cfc9bd']); b.fillRect(x, y0, 12, GROUND - y0 - 24); });
      // Taket: tjock kant med tegelpannor och vit vindskiva.
      const side = s => { const e = ax + s * (W / 2 + 34), d = `M${ax} 74 L${e} ${y0 - 14} L${e} ${y0 + 16} L${ax} 106 Z`; b.fillStyle = lin(b, ax, 0, e, 0, s < 0 ? ['#c25a45', '#e07a5c'] : ['#a8452f', '#6e2a1c']); b.fill(pth(d)); b.save(); b.clip(pth(d)); const L = 26; for(let i = 0; i <= L; i++){ const x = ax + s * i * (W / 2 + 34) / L, y = 74 + (y0 - 88) * i / L; b.fillStyle = 'rgba(0,0,0,.2)'; b.beginPath(); b.moveTo(x, y); b.quadraticCurveTo(x + s * 5, y + 20, x + s * 1.5, y + 36); b.lineTo(x + s * 4, y + 36); b.quadraticCurveTo(x + s * 8, y + 20, x + s * 3, y); b.fill(); b.fillStyle = 'rgba(255,255,255,.18)'; oval(b, x + s * 9, y + 12, 2.4, 7, s * -0.4); b.fill(); } b.restore();
        line(b, `M${ax} 107 L${e} ${y0 + 17}`, '#cfc9bd', 9); line(b, `M${ax} 105 L${e} ${y0 + 15}`, '#ffffff', 5); line(b, `M${ax} 74 L${e} ${y0 - 14}`, 'rgba(255,220,180,.55)', 2); }; side(-1); side(1); box(b, ax - 13, 66, 26, 14, 6); b.fillStyle = '#8a3a2a'; b.fill();
      b.strokeStyle = '#8d959f'; b.lineWidth = 6; b.beginPath(); b.moveTo(x1 + 26, y0 + 14); b.lineTo(x1 + 11, y0 + 30); b.lineTo(x1 + 11, GROUND - 6); b.stroke(); b.strokeStyle = 'rgba(255,255,255,.4)'; b.lineWidth = 1.6; b.beginPath(); b.moveTo(x1 + 9.6, y0 + 32); b.lineTo(x1 + 9.6, GROUND - 6); b.stroke();
      // Dörr med litet tak, lykta och brevlåda.
      door(b, 684, 490, 62, 122, '#3f7a6b'); b.beginPath(); b.moveTo(662, 482); b.lineTo(715, 454); b.lineTo(768, 482); b.closePath(); b.fillStyle = lin(b, 662, 0, 768, 0, ['#d86f54', '#7e3020']); b.fill(); line(b, 'M660 483 L715 455 L770 483', '#fff', 4); steps(b, 674, 82, GROUND); if(pal().lit){ blob(b, 768, 520, 46, '255,214,130', 0.7); } box(b, 762, 508, 12, 20, 3); b.fillStyle = '#23272d'; b.fill(); b.fillStyle = '#ffe9a0'; b.fillRect(765, 512, 6, 11);
      [545, 885].forEach((x, j) => { box(b, x - 44, 589, 88, 15, 3); b.fillStyle = lin(b, 0, 589, 0, 604, ['#b5794a', '#6b3f1e']); b.fill(); [-28, 0, 28].forEach(d => foliage(b, x + d, 586, 13, '#4f9a44', j * 77 + d + 40, 5)); ['#ff6f91', '#ffd34d', '#ffffff', '#c78bff', '#ff8a4a'].forEach((q, i) => { b.fillStyle = q; for(let a = 0; a < 5; a++){ oval(b, x - 34 + i * 17 + Math.cos(a * 1.257) * 3.4, 583 - (i % 2) * 5 + Math.sin(a * 1.257) * 3.4, 2.6); b.fill(); } b.fillStyle = '#7a4a10'; oval(b, x - 34 + i * 17, 583 - (i % 2) * 5, 1.8); b.fill(); }); });
      bush(b, 484, GROUND, 20, 3); bush(b, 946, GROUND, 18, 9); bush(b, 612, GROUND, 14, 15); bush(b, 818, GROUND, 14, 21);
    }
    function paintSchool(b){
      const x0 = 440, x1 = 995, y0 = 270, c = blend(houseCol, '#b86a4a', 0.55), W = x1 - x0; b.fillStyle = 'rgba(0,0,0,.22)'; oval(b, 718, GROUND + 2, W / 2 + 20, 9); b.fill();
      const end = shade(b, `M${x0} ${GROUND} L${x0} ${y0} L${x1} ${y0} L${x1} ${GROUND} Z`, x0, x1, y0, GROUND, c);
      for(let y = y0, r = 0; y < GROUND; y += 9, r++){ b.fillStyle = 'rgba(255,240,225,.22)'; b.fillRect(x0, y, W, 1.4); for(let x = x0 + (r % 2) * 11; x < x1; x += 22){ b.fillRect(x, y, 1.4, 9); if(hash(x * 3 + r * 17) > 0.8){ b.fillStyle = hash(x + r) > 0.5 ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.1)'; b.fillRect(x + 1.4, y + 1.4, 20, 7.6); b.fillStyle = 'rgba(255,240,225,.22)'; } } }
      b.fillStyle = 'rgba(30,20,40,.3)'; b.fillRect(x0, y0, W, 9); end();
      [y0 + 122, GROUND - 26].forEach((y, i) => { b.fillStyle = lin(b, 0, y, 0, y + (i ? 26 : 9), ['#f3ead8', '#b8ab92']); b.fillRect(x0 - 3, y, W + 6, i ? 26 : 9); });
      [x0, x1 - 22].forEach(x => { for(let y = y0 + 6; y < GROUND - 30; y += 34){ box(b, x - 3, y, 26, 17, 2); b.fillStyle = lin(b, x, 0, x + 24, 0, ['#f6eedd', '#c3b698']); b.fill(); } });
      // Tak med plåtkrön, ventilation och solceller.
      box(b, x0 - 12, y0 - 18, W + 24, 20, 3); b.fillStyle = lin(b, 0, y0 - 18, 0, y0 + 2, ['#8d99a6', '#414a55']); b.fill(); b.fillStyle = 'rgba(255,255,255,.4)'; b.fillRect(x0 - 10, y0 - 17, W + 20, 2); [[530, 0], [574, 0]].forEach(([x]) => { b.save(); b.translate(x, y0 - 18); b.transform(1, 0, -0.35, 1, 0, 0); b.fillStyle = lin(b, 0, -26, 40, 0, ['#5a86c8', '#1d3a70']); b.fillRect(0, -26, 38, 26); b.strokeStyle = 'rgba(255,255,255,.4)'; b.lineWidth = 1; b.strokeRect(0, -26, 38, 26); b.beginPath(); b.moveTo(19, -26); b.lineTo(19, 0); b.moveTo(0, -13); b.lineTo(38, -13); b.stroke(); b.restore(); });
      // Mittdel med skylt och klocka.
      b.beginPath(); b.moveTo(628, y0 - 16); b.lineTo(628, y0 - 62); b.lineTo(755, y0 - 104); b.lineTo(882, y0 - 62); b.lineTo(882, y0 - 16); b.closePath(); b.fillStyle = lin(b, 628, 0, 882, 0, [mix(c, 0.2), c, mix(c, -0.2)]); b.fill(); line(b, `M622 ${y0 - 60} L755 ${y0 - 105} L888 ${y0 - 60}`, '#b8ab92', 9); line(b, `M622 ${y0 - 62} L755 ${y0 - 107} L888 ${y0 - 62}`, '#fdf6e8', 5);
      box(b, 648, y0 - 54, 214, 34, 6); b.fillStyle = lin(b, 0, y0 - 54, 0, y0 - 20, ['#3f86e8', '#1f55ae']); b.fill(); b.strokeStyle = '#fff'; b.lineWidth = 2.4; b.stroke(); b.fillStyle = '#fff'; b.font = '900 25px system-ui,sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText('S K O L A', 755, y0 - 36); oval(b, 755, y0 - 76, 15); b.fillStyle = '#fdfaf0'; b.fill(); b.strokeStyle = '#3a4048'; b.lineWidth = 2.6; b.stroke(); b.lineWidth = 2; b.beginPath(); b.moveTo(755, y0 - 86); b.lineTo(755, y0 - 76); b.lineTo(762, y0 - 72); b.stroke();
      // Flagga.
      b.fillStyle = lin(b, 466, 0, 472, 0, ['#ffffff', '#9aa3ad']); b.fillRect(466, 84, 5, y0 - 100); b.fillStyle = '#e9b126'; oval(b, 468.5, 82, 5); b.fill(); b.save(); b.beginPath(); b.moveTo(471, 90); b.bezierCurveTo(488, 82, 502, 100, 526, 90); b.lineTo(526, 124); b.bezierCurveTo(502, 134, 488, 116, 471, 124); b.closePath(); b.clip(); b.fillStyle = '#1f6ab8'; b.fillRect(470, 78, 60, 60); b.fillStyle = '#ffd23f'; b.fillRect(486, 78, 8, 60); b.beginPath(); b.moveTo(471, 103); b.bezierCurveTo(488, 95, 502, 113, 526, 103); b.lineTo(526, 111); b.bezierCurveTo(502, 121, 488, 103, 471, 111); b.fill(); b.fillStyle = lin(b, 471, 0, 526, 0, ['rgba(0,0,0,.2)', 'rgba(255,255,255,.2)', 'rgba(0,0,0,.2)', 'rgba(255,255,255,.1)']); b.fillRect(470, 78, 60, 60); b.restore();
      // Entré med dubbeldörr.
      box(b, 688, 510, 124, 12, 3); b.fillStyle = lin(b, 0, 510, 0, 522, ['#5f9bf0', '#1f4f9e']); b.fill(); [[698, 24], [752, 24]].forEach(([x]) => { box(b, x, 522, 50, 90, 3); b.fillStyle = lin(b, x, 0, x + 50, 0, ['#3f86e8', '#1c4c98']); b.fill(); b.strokeStyle = '#12305f'; b.lineWidth = 1.6; b.stroke(); box(b, x + 8, 530, 34, 62, 3); b.fillStyle = lin(b, 0, 530, 0, 592, ['#dff2ff', '#5f9cc6', '#23506f']); b.fill(); b.fillStyle = 'rgba(255,255,255,.35)'; b.beginPath(); b.moveTo(x + 10, 590); b.lineTo(x + 28, 531); b.lineTo(x + 36, 531); b.lineTo(x + 18, 590); b.fill(); }); b.fillStyle = '#e9edf1'; b.fillRect(743, 556, 3, 22); b.fillRect(754, 556, 3, 22); steps(b, 690, 120, GROUND);
      // Hopphage på trottoaren och cyklar vid väggen.
      [[470, 0], [560, 6], [900, 12], [962, 18], [640, 22], [848, 27]].forEach(([x, s]) => bush(b, x, GROUND, 17, s * 9)); b.strokeStyle = 'rgba(255,255,255,.75)'; b.lineWidth = 2; for(let i = 0; i < 6; i++) b.strokeRect(600 + i * 26, GROUND + 6, 24, 12);
    }
    function paintBarn(b){
      const x0 = 480, x1 = 940, y0 = 330, red = '#b5352b', W = x1 - x0; b.fillStyle = 'rgba(0,0,0,.25)'; oval(b, 710, GROUND + 2, W / 2 + 26, 9); b.fill();
      // Silo bakom ladan.
      b.fillStyle = lin(b, 938, 0, 1000, 0, ['#e6ebf0', '#a3adb8', '#5f6975']); b.fillRect(940, 270, 58, GROUND - 270); b.beginPath(); b.ellipse(969, 270, 29, 30, 0, Math.PI, 0); b.fillStyle = lin(b, 940, 0, 998, 0, ['#c9584a', '#7a2018']); b.fill(); b.fillStyle = 'rgba(0,0,0,.14)'; for(let y = 288; y < GROUND; y += 22) b.fillRect(940, y, 58, 2.4);
      const wall = `M${x0} ${GROUND} L${x0} ${y0} L${x0 + 42} 218 L710 146 L${x1 - 42} 218 L${x1} ${y0} L${x1} ${GROUND} Z`, end = shade(b, wall, x0, x1, 140, GROUND, red);
      for(let x = x0; x < x1; x += 15){ b.fillStyle = 'rgba(0,0,0,.2)'; b.fillRect(x, 140, 1.8, 490); b.fillStyle = 'rgba(255,190,160,.16)'; b.fillRect(x + 1.8, 140, 1.6, 490); if(hash(x) > 0.6){ b.fillStyle = 'rgba(0,0,0,.08)'; b.fillRect(x + 3, 140 + hash(x + 1) * 200, 12, 130); } } b.fillStyle = lin(b, 0, 146, 0, 240, ['rgba(30,6,20,.5)', 'rgba(30,6,20,0)']); b.fillRect(x0, 146, W, 110); b.fillStyle = lin(b, 0, GROUND - 18, 0, GROUND, ['#9a948a', '#5d5850']); b.fillRect(x0, GROUND - 18, W, 18); end();
      const rf = [[`M710 122 L${x0 + 34} 200 L${x0 - 26} ${y0 + 2} L${x0 - 4} ${y0 + 10} L${x0 + 46} 222 L710 150 Z`, ['#5f6772', '#9aa3ae']], [`M710 122 L${x1 - 34} 200 L${x1 + 26} ${y0 + 2} L${x1 + 4} ${y0 + 10} L${x1 - 46} 222 L710 150 Z`, ['#565e69', '#2a2f37']]]; rf.forEach(([d, q], i) => { b.fillStyle = lin(b, i ? 710 : x0, 0, i ? x1 : 710, 0, i ? q : [q[1], q[0]]); b.fill(pth(d)); b.save(); b.clip(pth(d)); b.fillStyle = 'rgba(0,0,0,.16)'; for(let x = x0 - 30; x < x1 + 40; x += 12) b.fillRect(x, 100, 3, 260); b.restore(); }); line(b, `M${x0 - 8} ${y0 + 9} L${x0 + 46} 223 L710 151 L${x1 - 46} 223 L${x1 + 8} ${y0 + 9}`, '#fdf8ec', 7); line(b, `M${x0 - 26} ${y0 + 1} L${x0 + 34} 199 L710 121 L${x1 - 34} 199 L${x1 + 26} ${y0 + 1}`, 'rgba(255,235,200,.5)', 2);
      [x0 - 4, x1 - 8].forEach(x => { b.fillStyle = lin(b, x, 0, x + 12, 0, ['#ffffff', '#cfc6b4']); b.fillRect(x, y0 + 6, 12, GROUND - y0 - 24); }); b.fillStyle = '#fdf8ec'; b.fillRect(x0, 378, W, 7); b.fillStyle = 'rgba(0,0,0,.2)'; b.fillRect(x0, 385, W, 3);
      // Portarna med kryss, och hö som skymtar.
      b.fillStyle = '#3a120c'; b.fillRect(632, 466, 156, 154); [[636, 72], [712, 72]].forEach(([x, w]) => { b.fillStyle = lin(b, x, 0, x + w, 0, ['#c8483a', '#8a241a']); b.fillRect(x, 470, w, 148); b.fillStyle = 'rgba(0,0,0,.18)'; for(let q = x + 9; q < x + w; q += 12) b.fillRect(q, 470, 1.6, 148); line(b, `M${x + 4} 474 L${x + w - 4} 614 M${x + w - 4} 474 L${x + 4} 614`, '#d9d0bd', 9); line(b, `M${x + 4} 474 L${x + w - 4} 614 M${x + w - 4} 474 L${x + 4} 614`, '#fffaf0', 6); b.strokeStyle = '#fffaf0'; b.lineWidth = 7; b.strokeRect(x + 3.5, 473.5, w - 7, 141); }); b.fillStyle = '#23272d'; b.fillRect(700, 536, 7, 18); b.fillRect(713, 536, 7, 18); b.fillStyle = '#fdf8ec'; b.fillRect(622, 456, 176, 9);
      // Höbalar, staket och solrosor.
      const bale = (x, y) => { b.fillStyle = 'rgba(0,0,0,.25)'; oval(b, x, GROUND + 2, 48, 6); b.fill(); const q = b.createRadialGradient(x - 10, y - 10, 3, x, y, 38); q.addColorStop(0, '#ffe79a'); q.addColorStop(0.6, '#e6b244'); q.addColorStop(1, '#9a6a1c'); b.fillStyle = q; oval(b, x, y, 34); b.fill(); b.strokeStyle = 'rgba(120,76,14,.65)'; b.lineWidth = 1.6; b.beginPath(); for(let a = 0; a < 26; a += 0.2) b.lineTo(x + Math.cos(a) * a * 1.25, y + Math.sin(a) * a * 1.25); b.stroke(); for(let i = 0; i < 26; i++){ const a = hash(i + x) * 6.28; b.strokeStyle = i % 2 ? '#fff0b4' : '#b07a22'; b.lineWidth = 1; b.beginPath(); b.moveTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); b.lineTo(x + Math.cos(a + 0.15) * 38, y + Math.sin(a + 0.15) * 38); b.stroke(); } }; bale(510, 587); bale(915, 587); bale(640, 590);
      for(let x = Math.max(944, 944); x < XB[1]; x += 26){ b.fillStyle = lin(b, x, 0, x + 8, 0, ['#fffaf0', '#b8ab92']); b.fillRect(x, 566, 8, 56); b.beginPath(); b.moveTo(x, 566); b.lineTo(x + 4, 559); b.lineTo(x + 8, 566); b.fill(); } b.fillStyle = '#e6dcc6'; b.fillRect(940, 578, XB[1] - 940, 6); b.fillRect(940, 600, XB[1] - 940, 6);
      [572, 822, 852].forEach((x, i) => { const h = 58 + i * 7; b.strokeStyle = '#4f7a34'; b.lineWidth = 4; b.beginPath(); b.moveTo(x, GROUND); b.quadraticCurveTo(x + 3, GROUND - h / 2, x, GROUND - h); b.stroke(); b.fillStyle = '#5f8f3c'; oval(b, x + 9, GROUND - h * 0.4, 10, 4.4, -0.5); b.fill(); oval(b, x - 8, GROUND - h * 0.55, 9, 4, 0.5); b.fill(); for(let k = 0; k < 12; k++){ const a = k / 12 * 6.28; b.fillStyle = k % 2 ? '#ffd23f' : '#f0b41c'; oval(b, x + Math.cos(a) * 11, GROUND - h + Math.sin(a) * 11, 6.5, 3.2, a); b.fill(); } b.fillStyle = '#5a3414'; oval(b, x, GROUND - h, 7.6); b.fill(); });
    }
    function paintTower(b){
      const x0 = 550, x1 = 890, y0 = 100, c = blend(houseCol, '#8a90a8', 0.45), W = x1 - x0; b.fillStyle = 'rgba(0,0,0,.4)'; oval(b, 720, GROUND + 2, W / 2 + 26, 9); b.fill();
      // Grannhus till höger och låghus till vänster.
      b.fillStyle = lin(b, 905, 0, 1010, 0, ['#39426c', '#1c2446']); b.fillRect(905, 250, Math.max(95, XB[1] - 905), GROUND - 250); for(let y = 268; y < GROUND - 30; y += 34) for(let x = 915; x < XB[1] - 12; x += 25){ b.fillStyle = hash(x * 7 + y) > 0.45 ? '#ffd98a' : '#141a38'; b.fillRect(x, y, 14, 19); }
      const end = shade(b, `M${x0} ${GROUND} L${x0} ${y0} L${x1} ${y0} L${x1} ${GROUND} Z`, x0, x1, y0, GROUND, c); b.fillStyle = 'rgba(16,20,58,.34)'; b.fillRect(x0, y0, W, 540); for(let y = y0; y < GROUND; y += 40){ b.fillStyle = 'rgba(0,0,0,.12)'; b.fillRect(x0, y, W, 1.4); } for(let x = x0; x < x1; x += 40){ b.fillStyle = 'rgba(0,0,0,.08)'; b.fillRect(x, y0, 1.4, 540); } end();
      // Balkonger med glasräcken under varje våningsrad.
      for(let i = 0; i < 5; i++){ const y = 184 + i * 80; b.fillStyle = lin(b, 0, y, 0, y + 8, ['#c9cfdb', '#565e76']); b.fillRect(x0 - 10, y, W + 20, 8); b.fillStyle = 'rgba(0,0,0,.28)'; b.fillRect(x0, y + 8, W, 7); }
      b.fillStyle = lin(b, x0 - 8, 0, x0 + 12, 0, ['#aab3cc', '#5a6484']); b.fillRect(x0 - 8, y0, 18, GROUND - y0); b.fillStyle = lin(b, x1 - 10, 0, x1 + 8, 0, ['#5a6484', '#2c3452']); b.fillRect(x1 - 10, y0, 18, GROUND - y0);
      box(b, x0 - 14, y0 - 12, W + 28, 16, 3); b.fillStyle = lin(b, 0, y0 - 12, 0, y0 + 4, ['#b6bfd4', '#4a5372']); b.fill(); b.strokeStyle = '#8d97b4'; b.lineWidth = 3; b.beginPath(); b.moveTo(x0 - 8, y0 - 36); b.lineTo(x1 + 8, y0 - 36); for(let x = x0 - 8; x <= x1 + 8; x += 21){ b.moveTo(x, y0 - 36); b.lineTo(x, y0 - 12); } b.stroke();
      // Taket: vattentorn, antenn med röd lampa och fläkt.
      b.fillStyle = lin(b, 706, 0, 754, 0, ['#a8765a', '#5a3622']); b.fillRect(708, 42, 46, 38); b.beginPath(); b.moveTo(702, 43); b.lineTo(731, 22); b.lineTo(760, 43); b.fillStyle = '#3a2216'; b.fill(); b.fillStyle = 'rgba(0,0,0,.3)'; for(let x = 714; x < 752; x += 8) b.fillRect(x, 43, 1.6, 37); b.fillStyle = '#2a2f45'; [712, 746].forEach(x => b.fillRect(x, 78, 4, 14)); b.fillRect(786, 10, 3, 80); b.fillRect(778, 26, 19, 2); b.fillRect(780, 38, 15, 2); blob(b, 787.5, 9, 22, '255,70,50', 0.9); b.fillStyle = '#ff6a50'; oval(b, 787.5, 9, 3.4); b.fill();
      // Entré med lyst skärmtak.
      blob(b, 720, 560, 110, '255,214,130', 0.55); box(b, 664, 514, 112, 14, 3); b.fillStyle = lin(b, 0, 514, 0, 528, ['#5f9bf0', '#1f4f9e']); b.fill(); b.fillStyle = '#fff'; b.font = '900 10px system-ui,sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText('PORTGATAN 6', 720, 521.5); [[678, 40], [722, 40]].forEach(([x, w]) => { b.fillStyle = lin(b, 0, 530, 0, 612, ['#fff3c4', '#f0b65a']); b.fillRect(x, 530, w, 82); b.strokeStyle = '#2a2f45'; b.lineWidth = 3; b.strokeRect(x, 530, w, 82); }); b.fillStyle = '#2a2f45'; b.fillRect(712, 566, 3, 18); b.fillRect(725, 566, 3, 18); steps(b, 670, 100, GROUND); [[580, 1], [624, 2], [820, 3], [862, 4]].forEach(([x, s]) => { bush(b, x, GROUND, 17, s * 23); });
    }
    function paintForest(b){
      const [x0, x1] = XB; // Sjön med speglingar, vass och en brygga.
      b.fillStyle = blend('#5d8a4c', pal().haze, 0.15); b.beginPath(); b.moveTo(x0, GROUND + 5); for(let x = x0; x <= x1 + 10; x += 16) b.lineTo(x, GROUND - 24 - 10 * Math.sin(x * 0.011 + 1)); b.lineTo(x1, GROUND + 5); b.fill();
      b.fillStyle = 'rgba(40,30,10,.35)'; oval(b, 118, GROUND - 3, 162, 38); b.fill(); b.fillStyle = lin(b, 0, GROUND - 40, 0, GROUND + 30, ['#ffd9a0', '#d79a8c', '#5f7fb0', '#2f4f86']); oval(b, 118, GROUND - 5, 154, 34); b.fill(); b.save(); oval(b, 118, GROUND - 5, 154, 34); b.clip(); for(let i = 0; i < 26; i++){ b.fillStyle = i % 2 ? 'rgba(255,240,205,.5)' : 'rgba(20,40,90,.22)'; const y = GROUND - 34 + hash(i) * 62, w = 14 + hash(i + 5) * 44; oval(b, -20 + hash(i + 9) * 280, y, w, 1.5); b.fill(); } b.restore();
      for(let i = 0; i < 20; i++){ const x = (i % 2 ? 236 : 0) + hash(i) * 34 - 6, h = 28 + hash(i + 3) * 26; b.strokeStyle = '#5c7a3a'; b.lineWidth = 2; b.beginPath(); b.moveTo(x, GROUND + 8); b.quadraticCurveTo(x + 2, GROUND - h / 2, x + (hash(i + 7) - 0.5) * 12, GROUND - h); b.stroke(); if(i % 3 === 0){ b.fillStyle = '#7a4a22'; oval(b, x + (hash(i + 7) - 0.5) * 12, GROUND - h, 2.8, 7.5); b.fill(); } }
      // Tallen vid sjön där djuret sitter, med grenar.
      trunk(b, 392, 190, GROUND, 13); b.strokeStyle = '#7a4a22'; b.lineCap = 'round'; b.lineWidth = 9; [[392, 340, 334, 326], [392, 336, 446, 322], [392, 392, 350, 392], [392, 252, 350, 238], [392, 246, 432, 234]].forEach(([a, q, c, d]) => { b.beginPath(); b.moveTo(a, q); b.lineTo(c, d); b.stroke(); }); [[392, 178, 50], [340, 226, 40], [444, 222, 40], [322, 316, 32], [456, 312, 34]].forEach(([x, y, r], i) => foliage(b, x, y, r, '#3f7a4c', i * 50, 14));
      // Träd och buskar som kan brinna.
      [[500, 420], [620, 395], [740, 430], [860, 405], [960, 430]].forEach(([x, y], i) => { b.fillStyle = 'rgba(0,0,0,.25)'; oval(b, x, GROUND, 34, 6); b.fill(); trunk(b, x, y + 14, GROUND, 9); [[0, -14, 56], [-34, 16, 36], [34, 14, 38]].forEach(([dx, dy, r], j) => foliage(b, x + dx, y + dy, r, ['#6fa04a', '#5a9a50', '#8a9a40', '#5f9446', '#7a9a48'][i], i * 90 + j * 30, 13)); });
      [[560, 592], [800, 596], [920, 594]].forEach(([x, y], i) => { b.fillStyle = 'rgba(0,0,0,.25)'; oval(b, x, GROUND, 48, 6); b.fill(); [[-24, 4, 24], [2, -6, 30], [26, 4, 24]].forEach(([dx, dy, r], j) => foliage(b, x + dx, y + dy, r, '#5a9a46', 700 + i * 60 + j * 20, 9)); for(let k = 0; k < 7; k++){ b.fillStyle = '#e2382b'; oval(b, x - 34 + hash(k + i * 9) * 68, y - 18 + hash(k + 30) * 30, 2.8); b.fill(); } });
      [[690, 0], [450, 1], [1000, 2]].forEach(([x]) => { b.fillStyle = '#f2ebe0'; b.fillRect(x - 3, GROUND - 12, 6, 14); b.beginPath(); b.ellipse(x, GROUND - 11, 12, 10, 0, Math.PI, 0); b.fillStyle = '#d6402f'; b.fill(); b.fillStyle = '#fff'; [[-5, -14], [3, -17], [6, -13]].forEach(([dx, dy]) => { oval(b, x + dx, GROUND + dy, 1.8); b.fill(); }); });
    }
    const SCENE_PAINT = {hus: paintHouse, skola: paintSchool, gard: paintBarn, hoghus: paintTower, skog: paintForest};
    // Ett fönster i skala s. Brinnande lyser inifrån, släckta är sotiga en stund och torkas sedan rena.
    function drawWindow(x, y, f, s){
      g.save(); g.translate(x, y); g.scale(s, s);
      const T = pal(), burn = f && !f.out, done = f && f.out, age = done ? clock - f.outT : 0, soot = done ? Math.max(0, 1 - Math.max(0, age - 5) / 4) : 0, lit = !burn && soot < 0.3 && hash(x * 1.7 + y * 3.1) < T.lit, tower = S.id === 'hoghus', fr = tower ? ['#7a86a8', '#3a4364'] : ['#ffffff', '#cfc9bd'];
      if(S.id === 'hus' && y > 200) [-1, 1].forEach(q => { box(g, q > 0 ? 49 : -67, -42, 18, 84, 2); g.fillStyle = lin(g, q * 49, 0, q * 67, 0, ['#4f8a78', '#2f5f52']); g.fill(); g.fillStyle = 'rgba(0,0,0,.22)'; for(let yy = -36; yy < 38; yy += 7) g.fillRect(q > 0 ? 51 : -65, yy, 14, 2.4); });
      g.fillStyle = 'rgba(0,0,0,.22)'; box(g, -46, -40, 98, 92, 5); g.fill(); box(g, -48, -44, 96, 88, 5); g.fillStyle = lin(g, -48, 0, 48, 0, fr); g.fill(); g.strokeStyle = 'rgba(20,20,40,.45)'; g.lineWidth = 1.2; g.stroke();
      if(burn){ const q = 0.9 + Math.sin(clock * 13 + f.seed) * 0.1, gl = g.createRadialGradient(0, 22, 4, 0, 0, 62 * q); gl.addColorStop(0, '#fffbd6'); gl.addColorStop(0.35, '#ffc04a'); gl.addColorStop(0.7, '#f0621e'); gl.addColorStop(1, '#7a1a0c'); g.fillStyle = gl; }
      else if(lit) g.fillStyle = lin(g, 0, -36, 0, 36, ['#fff2bc', '#ffd27a', '#e89a42']); else { const n = T.night > 0.3; g.fillStyle = soot > 0.3 ? lin(g, -40, -36, 40, 36, ['#6d7680', '#3a424c', '#1d2229']) : lin(g, -40, -36, 40, 36, n ? ['#4a5a92', '#1c264e', '#0c1230'] : ['#d8f0ff', '#6fa8cf', '#28526f']); }
      box(g, -40, -36, 80, 72, 2.5); g.fill(); g.save(); g.clip();
      if(!burn){ if(!tower){ g.fillStyle = lit ? 'rgba(255,250,232,.9)' : 'rgba(255,255,255,.82)'; [-1, 1].forEach(q => { g.beginPath(); g.moveTo(q * 40, -36); g.lineTo(q * 8, -36); g.quadraticCurveTo(q * 14, 0, q * 32, 14); g.quadraticCurveTo(q * 29, 26, q * 31, 36); g.lineTo(q * 40, 36); g.fill(); g.strokeStyle = 'rgba(120,110,120,.25)'; g.lineWidth = 1.4; [16, 25, 33].forEach(k => { g.beginPath(); g.moveTo(q * k, -36); g.quadraticCurveTo(q * (k + 3), -6, q * 34, 13); g.stroke(); }); }); }
        else if(lit && hash(x + y) > 0.5){ g.fillStyle = 'rgba(110,60,20,.4)'; oval(g, 16, 10, 9); g.fill(); g.fillRect(5, 18, 22, 22); } g.fillStyle = `rgba(255,255,255,${lit ? 0.14 : 0.24})`; g.beginPath(); g.moveTo(-40, 24); g.lineTo(-4, -36); g.lineTo(12, -36); g.lineTo(-30, 36); g.lineTo(-40, 36); g.fill(); }
      g.fillStyle = lin(g, 0, -36, 0, -24, ['rgba(0,0,0,.35)', 'rgba(0,0,0,0)']); g.fillRect(-40, -36, 80, 12); g.restore();
      g.strokeStyle = fr[0]; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 36); if(!tower){ g.moveTo(-40, -6); g.lineTo(40, -6); } g.stroke(); g.fillStyle = lin(g, 0, 40, 0, 50, fr); box(g, -53, 40, 106, 9, 2); g.fill(); g.strokeStyle = 'rgba(20,20,40,.4)'; g.lineWidth = 1; g.stroke();
      if(tower && y < 480){ g.fillStyle = 'rgba(170,200,255,.2)'; g.fillRect(-56, 24, 112, 30); g.strokeStyle = 'rgba(200,215,250,.6)'; g.lineWidth = 2.4; g.strokeRect(-56, 24, 112, 30); }
      if(done){
        if(soot > 0){ g.globalAlpha = soot; for(let i = 0; i < 7; i++){ const px = -36 + i * 12, h = 30 + hash(f.seed + i) * 34; g.fillStyle = lin(g, 0, -40, 0, -40 - h, ['rgba(24,20,20,.75)', 'rgba(24,20,20,0)']); g.beginPath(); g.moveTo(px - 11, -40); g.quadraticCurveTo(px - 8, -40 - h * 0.7, px, -42 - h); g.quadraticCurveTo(px + 8, -40 - h * 0.7, px + 11, -40); g.fill(); } g.globalAlpha = 1; }
        if(age > 5 && age < 9){ const k = (age - 5) / 4, wx = Math.sin(k * Math.PI * 4) * 30, wy = -10 + Math.cos(k * Math.PI * 4) * 16; for(let i = 0; i < 6; i++){ g.fillStyle = 'rgba(255,255,255,.75)'; oval(g, wx - 16 + i * 6, wy + 13 + (i % 2) * 5, 4 + (i % 3)); g.fill(); } g.save(); g.translate(wx, wy); g.rotate(Math.sin(k * 25) * 0.3); box(g, -17, -10, 34, 20, 5); g.fillStyle = lin(g, 0, -10, 0, 10, ['#ffe98a', '#e9ac22']); g.fill(); g.strokeStyle = '#8a5f0c'; g.lineWidth = 1.4; g.stroke(); g.fillStyle = 'rgba(160,110,10,.5)'; [[-9, -3], [0, 3], [8, -4], [-4, -6]].forEach(([a, b]) => { oval(g, a, b, 2); g.fill(); }); g.restore(); }
        if(age > 9){ const p = Math.min(1, (age - 9) * 2), w = Math.sin(clock * 5 + f.seed) * 0.3; g.save(); g.beginPath(); g.rect(-39, -36, 78, 72); g.clip(); g.translate(20, 36 + (1 - p) * 40); g.fillStyle = ['#e8503a', '#3f86e8', '#8a5be0', '#3aa64a'][Math.floor(f.seed) % 4]; box(g, -14, -14, 28, 30, 9); g.fill(); g.save(); g.translate(12, -12); g.rotate(-0.5 + w); g.fillStyle = '#f2c39c'; box(g, -3, -22, 7, 22, 3.5); g.fill(); g.restore(); g.fillStyle = '#f2c39c'; oval(g, 0, -25, 13); g.fill(); g.fillStyle = ['#5a3414', '#e9b126', '#23202a', '#a8502a'][Math.floor(f.seed * 2) % 4]; g.beginPath(); g.arc(0, -28, 13, Math.PI, 0); g.quadraticCurveTo(4, -32, -13, -26); g.fill(); g.fillStyle = '#241a1a'; [-4.5, 4.5].forEach(q => { oval(g, q, -24, 1.7, 2.2); g.fill(); }); g.strokeStyle = '#a03a2a'; g.lineWidth = 1.8; g.beginPath(); g.arc(0, -21.5, 5, 0.3, 2.84); g.stroke(); g.restore(); }
      }
      g.restore();
    }
    function drawOpenMark(f){ if(!f.out) return; const age = clock - f.outT, soot = Math.max(0, 1 - Math.max(0, age - 5) / 5); blob(g, f.x, f.y + 10, 50, '26,22,22', soot * 0.8, 0.5); }
    // Elden: rök bakom, sken på omgivningen, fem tungor i tre lager och gnistor.
    function flameSmoke(x, base, s, seed){ for(let i = 0; i < 4; i++){ const k = (clock * 0.32 + i / 4 + seed) % 1; blob(g, x + Math.sin(k * 5 + seed + i) * s * 0.35 + wind * k * 0.35, base - s * 1.1 - k * s * 3.4, s * (0.42 + k * 0.95), pal().night > 0.3 ? '58,54,70' : '62,56,58', Math.sin(Math.min(1, k * 1.25) * Math.PI) * 0.5, 0.4); } }
    function flame(x, base, s, seed){
      const n = (a, b) => Math.sin(clock * a + seed * b); g.save(); g.globalCompositeOperation = 'lighter'; blob(g, x, base - s * 0.6, s * (2 + n(9, 3) * 0.1), '255,120,30', 0.42, 0.35); g.restore();
      const lean = Math.max(-0.5, Math.min(0.5, wind / 380));
      // Varje tunga är en droppe som böljar. De ritas ihop lager för lager, så att elden får en rund fot och mjuka spetsar.
      [['#d8330f', '#ff7a24', 1, 0.92], ['#ff7d1c', '#ffbe3a', 0.76, 0.95], ['#ffc83e', '#fffad0', 0.5, 1]].forEach(([a, b, k, al], L) => { const H = s * 1.9 * k, w = s * 0.62 * k; g.globalAlpha = al; g.fillStyle = lin(g, 0, base + s * 0.1, 0, base - H * 0.95, [a, b]); g.beginPath();
        [[-0.72, 0.5, 0.42], [-0.32, 0.78, 0.5], [0.08, 1, 0.56], [0.45, 0.7, 0.48], [0.78, 0.46, 0.38]].forEach(([px, h, wd], i) => { const hh = H * h * (0.88 + n(7 + i * 1.7, i + L) * 0.14), cx = x + px * w, q = wd * w, sway = n(4 + i * 0.9, i * 2 + L) * w * 0.3, tx = cx + sway + lean * hh, by = base - Math.abs(px) * s * 0.08; g.moveTo(cx - q, by - q * 0.5); g.bezierCurveTo(cx - q * 1.15, by - hh * 0.4, tx - q * 0.1 - sway * 0.9, by - hh * 0.62, tx, by - hh); g.bezierCurveTo(tx + q * 0.35 - sway * 0.4, by - hh * 0.62, cx + q * 1.2, by - hh * 0.42, cx + q, by - q * 0.5); g.bezierCurveTo(cx + q, by + q * 0.42, cx - q, by + q * 0.42, cx - q, by - q * 0.5); }); g.fill(); }); g.globalAlpha = 1;
      const ld = (clock * 1.4 + seed) % 1, lx = x + n(3, 1) * s * 0.25 + lean * s * 2, ly = base - s * (1.6 + ld * 0.7), lr = s * 0.13 * (1 - ld); g.fillStyle = '#ff9a34'; g.beginPath(); g.moveTo(lx, ly - lr * 2.4); g.quadraticCurveTo(lx + lr * 1.5, ly, lx, ly + lr); g.quadraticCurveTo(lx - lr * 1.5, ly, lx, ly - lr * 2.4); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter'; blob(g, x, base - s * 0.25, s * 0.55, '255,240,170', 0.6, 0.4); g.restore();
      for(let i = 0; i < 8; i++){ const k = (clock * (0.6 + hash(i + seed) * 0.5) + hash(seed * 10 + i)) % 1, ex = x + Math.sin(k * 7 + i * 2) * s * 0.55 + wind * k * 0.4, ey = base - s * 1.1 - k * s * 2.3; g.globalAlpha = 1 - k; g.fillStyle = i % 2 ? '#ffd86a' : '#ff9a3a'; oval(g, ex, ey, 2.3 * (1 - k * 0.5)); g.fill(); } g.globalAlpha = 1;
    }
    function drawHydrant(){
      const [x, y] = HYDRANT, pulse = phase === 'fire' && tank <= 0 && !filling; g.fillStyle = 'rgba(0,0,0,.3)'; oval(g, x, y + 3, 26, 6); g.fill(); const red = lin(g, x - 16, 0, x + 16, 0, ['#ff8a76', '#e2382b', '#a01c12', '#6e0f08']);
      const part = (a, b, w, h, r) => { box(g, x - w / 2, y - a, w, h, r); g.fillStyle = red; g.fill(); g.strokeStyle = '#4a0a06'; g.lineWidth = 1.3; g.stroke(); }; part(7, 0, 38, 9, 3); part(48, 0, 26, 42, 4); part(54, 0, 34, 8, 3); g.beginPath(); g.ellipse(x, y - 53, 14, 13, 0, Math.PI, 0); g.fillStyle = red; g.fill(); g.stroke(); box(g, x - 5, y - 73, 10, 8, 2); g.fillStyle = chrome(g, y - 73, 8); g.fill(); g.stroke();
      [-1, 1].forEach(s => { box(g, s > 0 ? x + 12 : x - 22, y - 40, 10, 16, 3); g.fillStyle = chrome(g, y - 40, 16); g.fill(); g.strokeStyle = '#3a4048'; g.lineWidth = 1.2; g.stroke(); }); oval(g, x, y - 30, 7); g.fillStyle = chrome(g, y - 37, 14); g.fill(); g.stroke(); g.fillStyle = '#e9b126'; oval(g, x, y - 30, 3); g.fill(); g.fillStyle = 'rgba(255,255,255,.45)'; box(g, x - 10, y - 46, 3, 34, 1.5); g.fill();
      if(filling){ const d = `M${x - 22} ${y - 32} C${x - 70} ${y + 24} 270 ${y + 30} 216 566`; line(g, d, '#6b4a12', 10); line(g, d, '#e9c23a', 7.5); g.setLineDash([12, 14]); g.lineDashOffset = clock * 120; line(g, d, '#fff3b8', 3); g.setLineDash([]); g.lineDashOffset = 0; }
      if(pulse) ring(x, y - 32, 48, 52, '#4fb0ff');
    }
    function ring(x, y, rx, ry, c){ g.globalAlpha = 0.65 + Math.sin(clock * 5) * 0.35; g.setLineDash([12, 9]); g.lineDashOffset = -clock * 22; g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 8; oval(g, x, y, rx, ry); g.stroke(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); g.setLineDash([]); g.lineDashOffset = 0; g.globalAlpha = 1; }
    // Brandbilen. part: 'body' = det som står still (en färdig bild), 'dyn' = blåljus, tankmätare, stege och kanon.
    const RED = '#d8281c';
    function truckBody(g){
      g.lineJoin = 'round'; g.fillStyle = '#0c0e11'; box(g, 34, 566, 266, 22, 4); g.fill(); [80, 250].forEach(x => { oval(g, x, 588, 36); g.fill(); });
      const bodyD = 'M26 580 L26 480 Q26 471 35 471 L212 471 L212 580 L118 580 A38 38 0 0 0 42 580 Z', cabD = 'M216 580 L216 482 Q216 472 226 472 L284 472 Q295 472 298 482 L307 530 Q311 536 311 546 L311 582 L288 582 A38 38 0 0 0 212 580 Z';
      [[bodyD], [cabD]].forEach(([d]) => { g.fillStyle = lacquer(g, RED, 470, 584); g.fill(pth(d)); });
      g.save(); const both = new Path2D(); both.addPath(pth(bodyD)); both.addPath(pth(cabD)); g.clip(both); for(let x = 20, i = 0; x < 320; x += 17, i++) for(let r = 0; r < 2; r++){ g.fillStyle = (i + r) % 2 ? '#ffe03a' : '#2468c8'; g.fillRect(x, 540 + r * 9, 17, 9); } g.fillStyle = '#ffffff'; g.fillRect(20, 537, 300, 3); g.fillRect(20, 558, 300, 3); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(20, 540, 300, 4); g.fillStyle = 'rgba(20,0,10,.3)'; g.fillRect(20, 566, 300, 20); g.restore();
      // Jalusier i aluminium med handtag, och en panel med mätare.
      [[34, 46], [84, 46], [134, 46]].forEach(([x, w]) => { box(g, x, 481, w, 52, 3); g.fillStyle = lin(g, x, 0, x + w, 0, ['#ffffff', '#ccd3da', '#8f99a4']); g.fill(); g.save(); g.clip(); for(let y = 484; y < 533; y += 5){ g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, y, w, 1.3); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x, y + 1.3, w, 1); } g.restore(); g.strokeStyle = '#4a0a06'; g.lineWidth = 1.4; g.stroke(); box(g, x + w / 2 - 9, 526, 18, 4, 2); g.fillStyle = '#23272d'; g.fill(); });
      box(g, 185, 481, 22, 52, 3); g.fillStyle = '#23272d'; g.fill(); [[191, 0], [201, 0]].forEach(([x]) => { oval(g, x, 526, 3.4); g.fillStyle = '#f7fafc'; g.fill(); g.strokeStyle = '#d6301f'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 526); g.lineTo(x + 2, 524); g.stroke(); });
      // Hytt: två rutor med besättning, dörrar, spegel, grill och lampor.
      glass(g, 'M222 481 L250 481 L250 516 L222 516 Z', 481, 516, 222, 250, [236]); glass(g, 'M256 481 L283 481 Q289 481 291 487 L298 516 L256 516 Z', 481, 516, 256, 298, [272]); line(g, 'M253 476 L253 566 M219 476 L219 540', '#5a0c06', 1.3, 0.9); [[238, 524], [262, 524]].forEach(([x, y]) => { box(g, x, y, 12, 3.4, 1.6); g.fillStyle = chrome(g, y, 3.4); g.fill(); });
      line(g, 'M300 494 L312 489', '#23272d', 3); box(g, 308, 484, 7, 24, 3); g.fillStyle = '#23272d'; g.fill(); g.fillStyle = '#9fc4de'; g.fillRect(312.6, 487, 1.6, 18); box(g, 303, 560, 9, 14, 3); g.fillStyle = lin(g, 0, 560, 0, 574, ['#ffffff', '#cfe6f7', '#7f9ab0']); g.fill(); g.strokeStyle = '#23272d'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#ff9d2e'; box(g, 305, 551, 6, 6, 2); g.fill(); g.fillStyle = '#e02a1c'; box(g, 25, 548, 5, 16, 2); g.fill();
      [bodyD, cabD].forEach(d => line(g, d, '#4a0a06', 1.6)); line(g, 'M34 474 L206 474 M226 475 L284 475', '#fff', 2, 0.75); [80, 250].forEach(x => { g.strokeStyle = '#c3cad2'; g.lineWidth = 3; g.beginPath(); g.arc(x, 588, 38, Math.PI * 1.04, Math.PI * 1.96); g.stroke(); });
      box(g, 284, 578, 32, 11, 4); g.fillStyle = chrome(g, 578, 11); g.fill(); g.strokeStyle = '#2b2f35'; g.lineWidth = 1; g.stroke(); box(g, 20, 578, 22, 10, 4); g.fillStyle = chrome(g, 578, 10); g.fill(); g.stroke(); box(g, 122, 572, 88, 14, 3); g.fillStyle = lin(g, 0, 572, 0, 586, ['#5d6670', '#23272d']); g.fill(); [142, 166, 190].forEach(x => { g.fillStyle = '#e9b126'; oval(g, x, 579, 2.4); g.fill(); });
      g.fillStyle = '#fff'; g.font = '900 15px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = 'rgba(80,0,0,.6)'; g.lineWidth = 2.6; oval(g, 215, 563, 7); g.fillStyle = chrome(g, 556, 14); g.fill(); g.strokeStyle = '#2b2f35'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#23272d'; oval(g, 215, 563, 3.4); g.fill();
      // Takräcke och ramp för blåljusen.
      line(g, 'M30 471 L30 464 L176 464 L176 471 M66 464 L66 471 M102 464 L102 471 M138 464 L138 471', '#aeb7c1', 2.6); box(g, 226, 465, 56, 8, 3); g.fillStyle = '#23272d'; g.fill();
    }
    let truckIm = null; const truckSprite = () => { const q = scale * dpr; if(!truckIm || truckIm.q !== q){ const c = document.createElement('canvas'); c.width = Math.ceil(330 * q); c.height = Math.ceil(170 * q); const b = c.getContext('2d'); b.setTransform(q, 0, 0, q, 0, -455 * q); truckBody(b); truckIm = {c, q}; } return truckIm; };
    function drawTruck(o){
      o = o || {}; g.save(); g.translate(o.dx || 0, 0); const body = o.part !== 'dyn', dyn = o.part !== 'body';
      if(body){ g.fillStyle = 'rgba(0,0,0,.35)'; oval(g, 168, GROUND + 1, 168, 9); g.fill(); const T = truckSprite(); g.drawImage(T.c, 0, 455, T.c.width / T.q, T.c.height / T.q); [80, 250].forEach(x => wheel(g, x, 588, 30, wheelRot)); }
      const on = Math.floor(clock * 4) % 2 === 0, act = phase !== 'done' && phase !== 'alarm';
      if(body && !dyn) [[229, 0], [255, 0]].forEach(([x]) => { box(g, x, 456, 24, 11, 5); g.fillStyle = lin(g, 0, 456, 0, 467, ['#6f9ce6', '#173a86']); g.fill(); });
      if(!dyn){ g.restore(); return; }
      [[229, on], [255, !on]].forEach(([x, l]) => { const lit = l && act; box(g, x, 456, 24, 11, 5); g.fillStyle = lin(g, 0, 456, 0, 467, lit ? ['#ffffff', '#6fb4ff', '#2f7cf0'] : ['#6f9ce6', '#173a86']); g.fill(); g.strokeStyle = '#0c2048'; g.lineWidth = 1; g.stroke(); if(lit){ g.save(); g.globalCompositeOperation = 'lighter'; blob(g, x + 12, 461, 80, '70,140,255', 0.75, 0.25); blob(g, x + 12, GROUND + 20, 90, '60,120,255', 0.22, 0.4); g.restore(); } });
      // Tankmätaren på sidan visar hur mycket vatten som är kvar.
      box(g, 189, 485, 14, 34, 3); g.fillStyle = '#0c1320'; g.fill(); const h = 30 * tank; g.fillStyle = tank < 0.2 ? '#ff5a4a' : lin(g, 0, 487, 0, 517, ['#9fe0ff', '#2f8cf0']); g.fillRect(191, 517 - h, 10, h); g.strokeStyle = '#c3cad2'; g.lineWidth = 1.4; box(g, 189, 485, 14, 34, 3); g.stroke();
      if(o.noLadder){ g.restore(); return; }
      const R = rescueAt(), ang0 = -0.03, ang1 = Math.atan2(R[1] + 26 - 456, R[0] - 70), len1 = Math.hypot(R[0] - 70, R[1] + 26 - 456), a = ang0 + (ang1 - ang0) * ladder, L = 150 + (len1 - 150) * ladder;
      g.save(); g.translate(60, 456); g.rotate(a); ladderPart(0, Math.min(L, 160), 8); if(L > 150) ladderPart(120, L, 6); g.restore(); turret(60, 456);
      const dir = Math.max(-1.3, Math.min(0.2, Math.atan2(aim[1] - NOZ0[1], aim[0] - NOZ0[0]))); box(g, 190, 462, 20, 10, 2); g.fillStyle = '#23272d'; g.fill(); cannon(200, 458, dir, 1); g.restore();
    }
    function turret(x, y){ box(g, x - 26, y + 2, 52, 15, 4); g.fillStyle = lin(g, 0, y, 0, y + 17, ['#7d8792', '#2b3037']); g.fill(); g.strokeStyle = '#171a1f'; g.lineWidth = 1.2; g.stroke(); oval(g, x, y + 2, 12); g.fillStyle = lin(g, x - 12, y - 10, x + 12, y + 14, ['#ff8a76', '#c42a1c', '#6e0f08']); g.fill(); g.stroke(); oval(g, x, y + 2, 4.6); g.fillStyle = '#e8ecf0'; g.fill(); }
    function ladderPart(s0, s1, w){ if(s1 <= s0) return; g.fillStyle = lin(g, 0, -w, 0, w, ['#f7fafc', '#a9b2bc']); for(let x = s0 + 8; x < s1 - 3; x += 15) g.fillRect(x, -w, 3.4, w * 2); g.strokeStyle = '#8a94a0'; g.lineWidth = 1.4; g.beginPath(); for(let x = s0 + 8, i = 0; x < s1 - 18; x += 15, i++){ g.moveTo(x + 2, i % 2 ? w : -w); g.lineTo(x + 17, i % 2 ? -w : w); } g.stroke(); [-w, w].forEach(q => { box(g, s0, q - 2.8, s1 - s0, 5.6, 2.5); g.fillStyle = lin(g, 0, q - 3, 0, q + 3, ['#ffffff', '#b3bcc6', '#5f6a76']); g.fill(); g.strokeStyle = '#39414b'; g.lineWidth = 0.8; g.stroke(); }); }
    function cannon(x, y, a, k){ g.save(); g.translate(x, y); g.scale(k, k); g.save(); g.rotate(a); box(g, -10, -8, 30, 16, 6); g.fillStyle = lin(g, 0, -8, 0, 8, ['#ff8a76', '#c42a1c', '#6e0f08']); g.fill(); g.strokeStyle = '#3f0803'; g.lineWidth = 1.2; g.stroke(); box(g, 18, -5.4, 22, 10.8, 2); g.fillStyle = chrome(g, -5.4, 10.8); g.fill(); g.strokeStyle = '#2b2f35'; g.stroke(); box(g, 36, -7.4, 8, 14.8, 2.4); g.fillStyle = '#23272d'; g.fill(); g.restore(); oval(g, 0, 0, 8); g.fillStyle = lin(g, -8, -8, 8, 8, ['#ffffff', '#5f6a76']); g.fill(); g.strokeStyle = '#2b2f35'; g.stroke(); g.restore(); }
    // Stegbilen: vridkrans, teleskopstege och en korg med brandman och vattenkanon i toppen.
    function drawLadderTruck(dx, o2){
      drawTruck({dx: dx || 0, noLadder: true, part: o2 && o2.part}); if(o2 && o2.part === 'body') return; g.save(); g.translate(dx || 0, 0);
      const base = LADDER_BASE, tip = phase === 'saving' || phase === 'done' ? tipAt(ladder) : [436, ladderY], a = Math.atan2(tip[1] - base[1], tip[0] - base[0]), L = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
      line(g, `M${base[0] - 18} ${base[1] + 12} L${base[0] + Math.cos(a) * 74} ${base[1] + Math.sin(a) * 74 + 6}`, '#23272d', 9); line(g, `M${base[0] - 18} ${base[1] + 12} L${base[0] + Math.cos(a) * 74} ${base[1] + Math.sin(a) * 74 + 6}`, '#dfe5ea', 4); g.save(); g.translate(base[0], base[1]); g.rotate(a); ladderPart(0, L * 0.45, 12); ladderPart(L * 0.36, L * 0.75, 9.5); ladderPart(L * 0.66, L, 7.5); g.restore(); turret(base[0], base[1] + 2);
      g.save(); g.translate(tip[0], tip[1]); const saved = phase === 'done' || (phase === 'saving' && saveT > 2.3); g.save(); g.translate(-14, 14); fighter(g, 0.78, saved ? 'upp' : 'håll', clock); g.restore();
      box(g, -24, -8, 50, 26, 4); g.fillStyle = lacquer(g, RED, -8, 18); g.fill(); g.strokeStyle = '#4a0a06'; g.lineWidth = 1.5; g.stroke(); g.save(); g.clip(); for(let i = 0; i < 6; i++){ g.fillStyle = i % 2 ? '#ffe03a' : '#2468c8'; g.fillRect(-24 + i * 9, 6, 9, 7); } g.restore(); box(g, -27, -12, 56, 5, 2.4); g.fillStyle = chrome(g, -12, 5); g.fill(); g.stroke();
      if(phase === 'fire' || phase === 'drive' || phase === 'alarm') cannon(16, -14, Math.max(-1.2, Math.min(0.5, Math.atan2(aim[1] - tip[1], aim[0] - tip[0]))), 0.72); g.restore(); g.restore();
    }
    // Släckhelikoptern med hink i lina.
    function drawHeli(x, y, rope){
      rope = rope || 0; g.save(); g.translate(x, y); g.rotate(Math.max(-0.18, Math.min(0.18, (heli.tx - heli.x) / 600)));
      line(g, `M0 26 L0 ${(70 + rope).toFixed(1)}`, '#23272d', 2.6); if(!(phase === 'done' || (phase === 'saving' && rope >= 2))){ const r = 70 + rope; line(g, `M-15 ${r.toFixed(1)} L0 ${(r - 16).toFixed(1)} L15 ${r.toFixed(1)}`, '#4b525b', 1.8); g.fillStyle = lin(g, -18, 0, 18, 0, ['#ffb04a', '#f0761e', '#a8420c']); g.beginPath(); g.moveTo(-18, r); g.lineTo(18, r); g.quadraticCurveTo(15, r + 24, 8, r + 27); g.lineTo(-8, r + 27); g.quadraticCurveTo(-15, r + 24, -18, r); g.fill(); g.strokeStyle = '#5a2206'; g.lineWidth = 1.3; g.stroke(); g.fillStyle = '#5a2206'; oval(g, 0, r, 18, 4); g.fill(); if(tank > 0.02){ g.fillStyle = '#5fb8f5'; oval(g, 0, r + 1, 16 * (0.6 + tank * 0.4), 3.2); g.fill(); } }
      else { const r = 56 + rope; box(g, -24, r, 48, 22, 6); g.fillStyle = lin(g, 0, r, 0, r + 22, ['#ffb04a', '#a8420c']); g.fill(); g.strokeStyle = '#5a2206'; g.lineWidth = 1.4; g.stroke(); g.fillStyle = 'rgba(0,0,0,.25)'; for(let i = 1; i < 6; i++) g.fillRect(-24 + i * 8, r + 4, 2, 14); line(g, `M-22 ${r.toFixed(1)} L0 ${(r - 20).toFixed(1)} L22 ${r.toFixed(1)}`, '#4b525b', 1.8); }
      line(g, 'M-34 22 L-40 37 M22 22 L28 37 M-54 39 Q-58 38 -60 34 M-54 39 L44 39 Q50 38 52 33', '#23272d', 4.4); line(g, 'M-52 38 L44 38', '#aeb7c1', 1.6);
      const tailD = 'M-42 -8 L-126 -14 L-130 -34 L-116 -34 L-110 -12 L-110 0 L-42 14 Z', bodyD = 'M-52 6 C-52 -16 -34 -27 -6 -27 L20 -27 C44 -26 60 -10 62 6 C61 20 46 27 24 27 L-28 27 C-44 26 -52 18 -52 6 Z'; g.fillStyle = lacquer(g, RED, -34, 14); g.fill(pth(tailD)); line(g, tailD, '#4a0a06', 1.5); g.fillStyle = lacquer(g, RED, -28, 28); g.fill(pth(bodyD)); g.save(); g.clip(pth(bodyD)); g.fillStyle = '#fff'; g.fillRect(-60, 8, 130, 3); for(let i = 0; i < 9; i++){ g.fillStyle = i % 2 ? '#ffe03a' : '#2468c8'; g.fillRect(-56 + i * 14, 11, 14, 7); } g.restore();
      glass(g, 'M22 -22 C42 -21 55 -8 57 3 L22 3 Z', -22, 3, 22, 57, [32]); glass(g, 'M-6 -20 L16 -20 L16 3 L-6 3 Z', -20, 3, -6, 16, []); glass(g, 'M-34 -14 Q-28 -20 -20 -20 L-12 -20 L-12 3 L-38 3 Q-38 -8 -34 -14 Z', -20, 3, -38, -12, []); line(g, bodyD, '#4a0a06', 1.6); line(g, 'M-30 -22 C-20 -25 0 -25 20 -25', '#fff', 1.8, 0.7);
      box(g, -14, -36, 28, 11, 4); g.fillStyle = lin(g, 0, -36, 0, -25, ['#7d8792', '#2b3037']); g.fill(); g.fillStyle = '#23272d'; g.fillRect(-2.6, -46, 5.2, 12); const rot = clock * 38, q = Math.cos(rot); oval(g, 0, -46, 112, 7); g.fillStyle = 'rgba(40,46,58,.16)'; g.fill(); [q, -q].forEach(k => { g.strokeStyle = 'rgba(30,34,42,.75)'; g.lineWidth = 4.6; g.beginPath(); g.moveTo(0, -46); g.lineTo(110 * k, -46 + Math.sin(rot) * 5 * Math.sign(k)); g.stroke(); }); oval(g, 0, -46, 5, 4); g.fillStyle = '#5d6670'; g.fill();
      g.save(); g.translate(-121, -24); oval(g, 0, 0, 17); g.fillStyle = 'rgba(40,46,58,.16)'; g.fill(); g.rotate(rot * 1.3); g.strokeStyle = 'rgba(30,34,42,.8)'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(-16, 0); g.lineTo(16, 0); g.moveTo(0, -16); g.lineTo(0, 16); g.stroke(); g.restore();
      const lit = Math.floor(clock * 4) % 2 === 0; g.fillStyle = lit ? '#bfe0ff' : '#1d4698'; oval(g, -22, -27, 5, 4); g.fill(); if(lit){ g.save(); g.globalCompositeOperation = 'lighter'; blob(g, -22, -27, 60, '70,140,255', 0.8, 0.25); g.restore(); } g.restore();
    }
    function drawTree(){
      g.fillStyle = 'rgba(0,0,0,.25)'; oval(g, TREE.x, GROUND + 1, 40, 7); g.fill(); trunk(g, TREE.x, TREE.y - 20, GROUND, 14); g.lineCap = 'round'; line(g, 'M346 440 C366 420 392 404 430 398 M344 430 C326 412 306 404 270 396', '#4a2c14', 11); line(g, 'M346 438 C366 418 392 402 430 396 M344 428 C326 410 306 402 270 394', '#a8743f', 6);
      const c = blend('#5aa04a', pal().haze, pal().night * 1.4); [[0, -46, 66], [-54, 6, 44], [56, 2, 46], [-26, -78, 44], [32, -74, 44]].forEach(([dx, dy, r], i) => foliage(g, TREE.x + dx, TREE.y + dy, r, c, 300 + i * 40, 18));
      [[-58, 14], [70, 18], [-20, -84], [44, -62], [-34, -30], [12, -30]].forEach(([dx, dy]) => { const x = TREE.x + dx, y = TREE.y + dy, q = g.createRadialGradient(x - 2.4, y - 3, 0, x, y, 8); q.addColorStop(0, '#ff9a86'); q.addColorStop(1, '#b81c14'); g.fillStyle = q; oval(g, x, y, 7); g.fill(); line(g, `M${x} ${y - 6} l2 -5`, '#4a2c14', 1.6); });
    }
    function drawBirdhouse(x, y){ g.fillStyle = 'rgba(0,0,0,.25)'; box(g, x - 16, y - 6, 38, 36, 2); g.fill(); g.fillStyle = lin(g, x - 20, 0, x + 20, 0, ['#e6b06a', '#b5793a', '#7a4a1e']); g.fillRect(x - 20, y - 8, 40, 36); g.fillStyle = 'rgba(80,40,10,.25)'; [0, 9, 18, 27].forEach(d => g.fillRect(x - 20, y - 6 + d, 40, 1.4)); g.beginPath(); g.moveTo(x - 28, y - 5); g.lineTo(x, y - 28); g.lineTo(x + 28, y - 5); g.lineTo(x + 22, y - 1); g.lineTo(x, y - 19); g.lineTo(x - 22, y - 1); g.closePath(); g.fillStyle = lin(g, x - 28, 0, x + 28, 0, ['#e07a5c', '#8a2c1e']); g.fill(); g.fillStyle = '#2a1508'; oval(g, x, y + 6, 13); g.fill(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 2.4; g.stroke(); line(g, `M${x} ${y + 23} l0 0 M${x - 8} ${y + 24} L${x + 8} ${y + 24}`, '#6b3f1e', 4); }
    // Utryckningen: brandbilen (eller helikoptern) åker fram med blåljus medan husen rullar förbi i tre lager.
    let strips = null, stripKey = '';
    function makeStrips(){
      const T = pal(), q = scale * dpr, mk = (w, h, top, fn) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const b = c.getContext('2d'); b.setTransform(q, 0, 0, q, 0, -top * q); fn(b); return {c, w, h, top}; }, country = S.id === 'gard' || S.id === 'skog';
      strips = {sky: offscreen(b => paintSky(b, T, GROUND)), far: mk(1400, 330, 330, b => { const n = 26; if(country) for(let i = 0; i < n; i++) spruce(b, i * 1400 / n + 26, 640, 130 + hash(i) * 90, blend('#4a7a50', T.haze, 0.55)); else { b.save(); b.beginPath(); b.rect(0, 330, 1400, 330); b.clip(); skyline(b, T, 640, 20, 1330, 1.4, blend(T.haze, T.sky[T.sky.length - 1], 0.25), 7, 50); b.restore(); } }),
        mid: mk(1600, 290, 340, b => { for(let i = 0; i < 8; i++){ const x = i * 200 + 14, c = blend(COLORS[i % 6], T.haze, T.night * 1.2), h = 140 + hash(i + 7) * 60, y = GROUND - h; if(country){ if(i % 4 === 1){ b.fillStyle = lin(b, x, 0, x + 150, 0, ['#c8483a', '#8a241a']); b.fillRect(x, GROUND - 100, 150, 100); b.beginPath(); b.moveTo(x - 10, GROUND - 98); b.lineTo(x + 75, GROUND - 160); b.lineTo(x + 160, GROUND - 98); b.fillStyle = '#3f4650'; b.fill(); line(b, `M${x - 8} ${GROUND - 97} L${x + 75} ${GROUND - 158} L${x + 158} ${GROUND - 97}`, '#fff', 5); b.fillStyle = '#fff'; b.strokeStyle = '#fff'; b.lineWidth = 5; b.strokeRect(x + 50, GROUND - 62, 50, 62); } else { trunk(b, x + 70, GROUND - 110, GROUND, 8); foliage(b, x + 70, GROUND - 140, 56, '#6f9a48', i * 90, 16); bush(b, x + 150, GROUND, 24, i * 31); } continue; }
            b.fillStyle = lin(b, x, 0, x + 160, 0, [mix(c, 0.15), c, mix(c, -0.25)]); b.fillRect(x, y, 160, h); if(i % 2){ b.fillStyle = 'rgba(255,255,255,.25)'; for(let yy = y + 8; yy < GROUND; yy += 9) b.fillRect(x, yy, 160, 1.2); } b.beginPath(); b.moveTo(x - 12, y + 3); b.lineTo(x + 80, y - 52); b.lineTo(x + 172, y + 3); b.closePath(); b.fillStyle = lin(b, x, 0, x + 170, 0, ['#d86f54', '#7e3020']); b.fill(); line(b, `M${x - 12} ${y + 3} L${x + 172} ${y + 3}`, '#fff', 5);
            [[24, 26], [104, 26], [104, 84]].forEach(([dx, dy], k) => { if(y + dy + 40 > GROUND - 6) return; b.fillStyle = '#fff'; b.fillRect(x + dx - 4, y + dy - 4, 42, 46); b.fillStyle = hash(i * 5 + k) < T.lit + 0.1 ? '#ffd98a' : lin(b, 0, y + dy, 0, y + dy + 38, ['#cfeaff', '#3f6f92']); b.fillRect(x + dx, y + dy, 34, 38); b.fillStyle = '#fff'; b.fillRect(x + dx + 15.5, y + dy, 3, 38); }); b.fillStyle = '#fff'; b.fillRect(x + 24, GROUND - 68, 40, 68); b.fillStyle = ['#3f7a6b', '#a8402c', '#2f5fa8'][i % 3]; b.fillRect(x + 28, GROUND - 64, 32, 64); bush(b, x + 178, GROUND, 18, i * 41); } })};
    }
    const readyDrive = () => { const key = S.id + scale + '|' + dpr + cv.width; if(stripKey !== key){ makeStrips(); stripKey = key; } };
    function drawDrive(){
      readyDrive(); if(!bgCv) bgCv = offscreen(paintBg);
      const T = pal(), [x0, x1, , y1] = XB, W = x1 - x0, heliV = S.veh === 'heli', sp = driveT * (heliV ? 260 : 540); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(strips.sky, 0, 0); g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      const roll = (st, v) => { for(let x = x0 - ((sp * v) % st.w + st.w) % st.w; x < x1; x += st.w) g.drawImage(st.c, x, st.top, st.w + 0.6, st.h); }; roll(strips.far, 0.25); g.fillStyle = T.hill; g.fillRect(x0, GROUND - 8, W, 14); roll(strips.mid, 1);
      g.fillStyle = lin(g, 0, GROUND, 0, GROUND + 22, T.grass); g.fillRect(x0, GROUND - 1, W, 24); const st = T.night > 0.3 ? '#6b7088' : T.night ? '#b3a6a8' : '#d5d9de'; g.fillStyle = st; g.fillRect(x0, GROUND + 21, W, 9); g.fillStyle = mix(st, -0.35); g.fillRect(x0, GROUND + 30, W, 4); g.fillStyle = 'rgba(0,0,0,.2)'; for(let x = x0 - sp % 44; x < x1; x += 44) g.fillRect(x, GROUND + 21, 2, 13);
      g.fillStyle = lin(g, 0, GROUND + 34, 0, y1, [mix(T.road, 0.12), T.road, mix(T.road, -0.3)]); g.fillRect(x0, GROUND + 34, W, y1 - GROUND - 32); g.fillStyle = 'rgba(255,255,255,.8)'; for(let x = x0 - sp % 90; x < x1; x += 90) g.fillRect(x, GROUND + 60, 48, 5);
      // Lyktstolpar i stan, staket och kantstolpar på landet.
      if(S.id === 'gard' || S.id === 'skog'){ g.fillStyle = lin(g, 0, GROUND + 18, 0, GROUND + 36, [T.grass[1], mix(T.road, 0.25)]); g.fillRect(x0, GROUND + 18, W, 18); for(let x = x0 - sp % 260; x < x1; x += 260){ g.fillStyle = '#f4f6f8'; g.fillRect(x, GROUND - 8, 9, 40); g.fillStyle = '#23272d'; g.fillRect(x, GROUND, 9, 9); g.fillStyle = '#ff9d2e'; g.fillRect(x + 2, GROUND + 2, 5, 5); } }
      else for(let x = x0 - (sp % 420) + 200; x < x1 + 60; x += 420){ g.fillStyle = '#3a4048'; g.fillRect(x, 380, 6, GROUND - 352); g.fillRect(x, 378, 34, 5); if(T.lit){ blob(g, x + 32, 388, 70, '255,220,140', 0.7, 0.3); } g.fillStyle = '#fff3c0'; oval(g, x + 32, 385, 8, 4); g.fill(); }
      if(heliV){ heli.tx = heli.x + 60; drawHeli(420, 210 + Math.sin(clock * 3) * 8, 0); heli.tx = heli.x; }
      else { const bob = Math.sin(clock * 18) * 1.4; wheelRot = sp / 30; g.save(); g.translate(0, 46); g.save(); g.globalCompositeOperation = 'lighter'; const lx = 570, q = g.createLinearGradient(lx, 0, lx + 330, 0); q.addColorStop(0, `rgba(255,244,200,${0.1 + T.night * 1.8 + (T.lit ? 0.12 : 0)})`); q.addColorStop(1, 'rgba(255,244,200,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(lx, 562); g.lineTo(lx + 330, 528); g.lineTo(lx + 330, 612); g.lineTo(lx, 574); g.fill(); g.restore(); g.translate(0, bob); if(S.veh === 'ladder') drawLadderTruck(260); else drawTruck({dx: 260}); g.restore(); wheelRot = 0; for(let i = 0; i < 6; i++){ const k = (clock * 1.7 + i / 6) % 1; blob(g, 268 - k * 90, GROUND + 38 - k * 16, 8 + k * 22, '200,196,190', (1 - k) * 0.35); } }
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.lineCap = 'round'; for(let i = 0; i < 9; i++){ const y = 250 + hash(i) * 330, k = ((clock * (1.1 + hash(i + 4)) + hash(i + 9)) % 1); g.beginPath(); g.moveTo(x1 - k * (W + 200), y); g.lineTo(x1 - k * (W + 200) + 80, y); g.stroke(); }
      const tx = `På väg till ${S.name}!`; box(g, VW / 2 - 190, 44, 380, 56, 18); g.fillStyle = 'rgba(0,0,0,.2)'; g.fill(); box(g, VW / 2 - 190, 40, 380, 56, 18); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#e2382b'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#1D2842'; g.font = '800 27px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${tx} ${S.icon}`, VW / 2, 69);
    }
    function bubble(x, y, text, c){ g.font = '900 20px system-ui,sans-serif'; const w = g.measureText(text).width + 28; g.fillStyle = 'rgba(0,0,0,.2)'; box(g, x, y + 3, w, 34, 13); g.fill(); g.beginPath(); g.moveTo(x + 10, y + 28); g.lineTo(x - 7, y + 46); g.lineTo(x + 26, y + 33); g.closePath(); g.fillStyle = '#fff'; g.fill(); box(g, x, y, w, 34, 13); g.fill(); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x + w / 2, y + 18); }
    function drawWindsock(){
      const k = Math.max(-1, Math.min(1, wind / 200)), wx = S.veh === 'heli' ? 980 : 420, wy = S.veh === 'heli' ? 40 : 120, d = Math.sign(k || 1), droop = (1 - Math.abs(k)) * 26, L = 16; g.fillStyle = lin(g, wx - 3, 0, wx + 3, 0, ['#ffffff', '#6b747e']); g.fillRect(wx - 3, wy - 16, 6, 134); g.fillStyle = '#e9b126'; oval(g, wx, wy - 18, 5); g.fill();
      for(let i = 0; i < 5; i++){ const f = q => [wx + d * (4 + q * L * (0.55 + Math.abs(k) * 0.45)), wy + droop * q * q / 14 + Math.sin(clock * 7 - q) * q * 0.7, 13 - q * 1.6], [ax, ay, ar] = f(i), [bx, by, br] = f(i + 1); g.beginPath(); g.moveTo(ax, ay - ar); g.lineTo(bx, by - br); g.lineTo(bx, by + br); g.lineTo(ax, ay + ar); g.closePath(); g.fillStyle = lin(g, 0, ay - ar, 0, ay + ar, i % 2 ? ['#ffffff', '#c9ced6'] : ['#ff8a5a', '#d6401f']); g.fill(); } g.strokeStyle = '#3a4048'; g.lineWidth = 2; oval(g, wx + d * 4, wy, 3, 13); g.stroke();
      const tx = k < -0.05 ? '⬅ vind' : k > 0.05 ? 'vind ➡' : 'vind', x = wx - (S.veh === 'heli' ? 34 : 0); g.font = '900 17px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(tx).width + 18; box(g, x - w / 2, wy + 122, w, 25, 9); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); g.fillStyle = '#1D2842'; g.fillText(tx, x, wy + 135);
    }
    function draw(){
      if(phase === 'drive'){ drawDrive(); return; }
      const hk = S.id + houseCol; if(!bgCv || houseKey !== hk){ bgCv = offscreen(paintBg); houseCv = offscreen(SCENE_PAINT[S.id]); houseKey = hk; staticKey = ''; }
      // Det som står still ritas en gång per omgång och kopieras sedan som en bild.
      const sk = hk + '|' + fires.map(f => f.x + ',' + f.y).join(';') + '|' + (R.holk ? R.x : '') + '|' + cv.width + 'x' + cv.height;
      g.setTransform(1, 0, 0, 1, 0, 0);
      if(staticCv && staticKey === sk){ g.drawImage(staticCv, 0, 0); g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr); }
      else {
        g.drawImage(bgCv, 0, 0); g.drawImage(houseCv, 0, 0); g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
        S.spots.forEach(p => { if(p.k === 'win' && !fires.some(q => q.x === p.x && q.y === p.y)) drawWindow(p.x, p.y, null, p.s); });
        if(S.tree) drawTree(); if(R.holk) drawBirdhouse(R.x, R.y + 10); wheelRot = 0; if(S.veh === 'truck') drawTruck({part: 'body'}); else if(S.veh === 'ladder') drawLadderTruck(0, {part: 'body'});
        staticCv = staticCv || document.createElement('canvas'); staticCv.width = cv.width; staticCv.height = cv.height; staticCv.getContext('2d').drawImage(cv, 0, 0); staticKey = sk;
      }
      fires.forEach(f => { if(f.k === 'win') drawWindow(f.x, f.y, f, f.s); else drawOpenMark(f); });
      if(big) drawWindsock(); if(S.veh !== 'heli') drawHydrant();
      // Eldens sken på marken framför.
      g.save(); g.globalCompositeOperation = 'lighter'; fires.forEach(f => { if(!f.out) blob(g, f.x, GROUND + 34, 120, '255,120,40', 0.13 + Math.sin(clock * 10 + f.seed) * 0.02, 0.4); }); g.restore();
      fires.forEach(f => { if(!f.out) flameSmoke(f.x, f.y + 34 * f.s, (34 + 30 * f.hp) * f.s, f.seed); }); fires.forEach(f => { if(!f.out) flame(f.x, f.y + 34 * f.s, (34 + 30 * f.hp) * f.s, f.seed); });
      if(S.veh === 'truck') drawTruck({part: 'dyn'}); else if(S.veh === 'ladder') drawLadderTruck(0, {part: 'dyn'});
      if(S.veh !== 'heli'){ g.fillStyle = 'rgba(0,0,0,.3)'; oval(g, 356, GROUND + 47, 20, 4); g.fill(); g.save(); g.translate(356, GROUND + 47); fighter(g, 1.02, phase === 'done' ? 'upp' : phase === 'fire' && !spraying ? 'håll' : 'ner', clock); g.restore(); }
      // Djuret vinkar och ropar Hjälp! innan det är räddat, och säger Tack! efteråt.
      const happy = phase === 'done' || (phase === 'saving' && saveT > 2.2), hd = S.veh === 'heli' && phase === 'done', [ax, ay] = hd ? [heli.x, heli.y + 82] : [animalPos[0] + (S.veh === 'ladder' && happy ? 10 : 0), animalPos[1]]; const animal = () => { g.save(); g.translate(ax, ay - (phase === 'done' ? Math.abs(Math.sin(clock * 7)) * 8 : 0)); drawAnimal(g, R.a, 24, happy, clock); g.restore(); }; if(!hd) animal();
      if(phase === 'rescue') ring(R.x, R.y, 46, 46, '#ffd84a'); if(hint && !hint.out) ring(hint.x, hint.y, 60 * hint.s, 60 * hint.s, '#4fb0ff');
      embers.forEach(e => { g.globalAlpha = 1 - e.t / 1.2; g.fillStyle = '#ffb02e'; oval(g, e.x, e.y, 2.4); g.fill(); }); g.globalAlpha = 1; smoke.forEach(s => { if(s.t > 0) blob(g, s.x, s.y, s.r * 1.25, s.dark ? '92,90,96' : '226,230,236', s.wisp ? Math.max(0, 0.5 - s.t / 5.4) : Math.max(0, 0.75 - s.t / 3.2)); });
      if(S.veh === 'heli'){ if(hd) animal(); drawHeli(heli.x, heli.y, hd ? 40 : heli.rope || 0); }
      if((phase === 'fire' && helpT < 1.8) || phase === 'rescue') bubble(ax + 24, ay - 72, 'Hjälp!', '#d6301f'); if(phase === 'done' && clock - thanksT < 3) bubble(ax + (hd ? 80 : 24), ay - (hd ? 20 : 74), 'Tack! ❤️', '#1f8a3f');
      // Vattnet: en stråle av strimmor med ljus kärna, och stänk med dimma där det landar.
      g.lineCap = 'round'; const seg = (w, c, k) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); drops.forEach(p => { const m = p.rain ? 0.07 : 0.04; g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * m * k, p.y - p.vy * m * k); }); g.stroke(); }; if(drops.length){ seg(12, 'rgba(70,150,240,.35)', 1.5); seg(8, 'rgba(120,196,255,.95)', 1.5); seg(2.6, 'rgba(245,252,255,.95)', 0.55); }
      splashes.forEach(s => { const k = s.t / 0.35; blob(g, s.x, s.y, 14 + k * 30, '225,242,255', (1 - k) * 0.4); g.globalAlpha = 1 - k; g.fillStyle = '#d6edff'; for(let i = 0; i < 5; i++){ const a = Math.PI * (1.1 + i * 0.2), q = 8 + k * 30; oval(g, s.x + Math.cos(a) * q, s.y + Math.sin(a) * q + k * k * 24, 3 * (1 - k * 0.5)); g.fill(); } }); g.globalAlpha = 1;
      // Sikte: på stor nivå en prickad båge som visar vart vattnet tar vägen.
      const target = (x, y) => { [['rgba(0,0,0,.4)', 7], ['#fff', 3.4]].forEach(([c, w]) => { g.strokeStyle = c; g.lineWidth = w; oval(g, x, y, 19); g.stroke(); [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2; g.beginPath(); g.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); g.lineTo(x + Math.cos(a) * 25, y + Math.sin(a) * 25); g.stroke(); }); }); };
      if(phase === 'fire' && (spraying || clock < sprayUntil) && S.veh !== 'heli'){
        if(big){ const nz = NOZ(), a = Math.atan2(aim[1] - nz[1], aim[0] - nz[0]); let x = nz[0], y = nz[1], vx = Math.cos(a) * V0, vy = Math.sin(a) * V0; for(let i = 0; i < 160; i++){ const dt = 0.008; vy += G * dt; vx += wind * dt; x += vx * dt; y += vy * dt; if(y > GROUND || x >= aim[0]) break; if(i % 5 === 0){ g.fillStyle = 'rgba(0,0,0,.35)'; oval(g, x, y, 5); g.fill(); g.fillStyle = '#fff'; oval(g, x, y, 3.4); g.fill(); } } target(x, y); }
        else target(aim[0], aim[1]);
      }
      if(S.veh === 'heli' && phase === 'fire' && tank <= 0 && !heliTrip) ring(118, GROUND - 5, 164, 44, '#4fb0ff');
    }

    // ---------- Samlingen ----------
    function openCol(){
      el.querySelector('[data-k="pl"]').innerHTML = SCENES.map(s => { const n = col.platser[s.id] || 0; return `<div class="bk-card ${n ? 'yes' : 'no'}"><div class="em">${s.icon}</div><div class="n">${s.title}</div><div class="c">${n ? (n === 1 ? '1 gång' : n + ' gånger') : 'Inte än'}</div></div>`; }).join('');
      el.querySelector('[data-k="dj"]').innerHTML = Object.entries(ANIMALS).map(([k, a]) => { const n = col.djur[k] || 0; return `<div class="bk-card ${n ? 'yes' : 'no'}"><canvas class="em" width="140" height="150" data-a="${k}"></canvas><div class="n">${n ? a.name : '???'}</div><div class="c">${n ? (n === 1 ? 'Räddad 1 gång' : `Räddad ${n} gånger`) : 'Inte än'}</div></div>`; }).join('');
      colEl.querySelectorAll('canvas[data-a]').forEach(c => { const q = c.getContext('2d'); q.translate(70, 82); drawAnimal(q, c.dataset.a, 44, true, 0.4); });
      colEl.classList.add('on'); tone([660, 880], 0.06);
    }
    el.querySelector('[data-k="col"]').addEventListener('click', openCol);
    colEl.querySelector('.close').addEventListener('click', () => colEl.classList.remove('on'));

    // ---------- Styrning ----------
    const toWorld = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / (r.width || 1); return [((e.clientX - r.left) * k - ox) / scale, ((e.clientY - r.top) * k - oy) / scale]; };
    const setAim = p => { if(S.veh === 'heli'){ heli.tx = Math.max(260, Math.min(VW - 20, p[0])); aim = p; return; } aim = [Math.max(260, Math.min(VW - 10, p[0])), Math.max(40, Math.min(GROUND, p[1]))]; };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault(); actx(); const p = toWorld(e);
      if(phase === 'rescue' && Math.hypot(p[0] - R.x, p[1] - R.y) < 80){ rescue(); return; }
      if(phase !== 'fire') return;
      if(S.veh !== 'heli' && Math.hypot(p[0] - HYDRANT[0], p[1] - (HYDRANT[1] - 30)) < 50){ refill(); return; }
      if(S.veh === 'heli' && p[0] < LAKE.x1 && p[1] > GROUND - 80){ refill(); return; }
      if(tank <= 0){ say(S.veh === 'heli' ? 'Hinken är tom! Tryck på sjön 🌊' : 'Tanken är tom! Tryck på brandposten 🚒', 2000); return; }
      try{ cv.setPointerCapture(e.pointerId); }catch(x){}
      setAim(p); spraying = true; sprayUntil = clock + 0.5;
    });
    cv.addEventListener('pointermove', e => { if(spraying) setAim(toWorld(e)); });
    const up = () => { spraying = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    liftEl.querySelectorAll('button').forEach(b => {
      const d = +b.dataset.d;
      b.addEventListener('pointerdown', e => { e.preventDefault(); liftDir = d; b.classList.add('down'); try{ b.setPointerCapture(e.pointerId); }catch(x){} });
      const stop = () => { liftDir = 0; b.classList.remove('down'); }; b.addEventListener('pointerup', stop); b.addEventListener('pointercancel', stop);
    });
    const onKey = e => { if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); if(phase === 'alarm') goDrive(); else if(phase === 'rescue') rescue(); else if(phase === 'fire'){ if(tank <= 0){ refill(); return; } const f = fires.find(q => !q.out); if(f){ aim = [f.x, f.y]; if(S.veh === 'heli') heli.tx = f.x; if(S.veh === 'ladder') ladderY = Math.max(110, Math.min(470, f.y + 50)); sprayUntil = clock + 0.6; } } } };
    window.addEventListener('keydown', onKey);
    alarmEl.querySelector('.bk-larm').addEventListener('click', () => { actx(); goDrive(); });
    endEl.querySelector('[data-k="next"]').addEventListener('click', newRound);
    endEl.querySelector('[data-k="col2"]').addEventListener('click', openCol);

    let raf = 0, last = 0, n = 0;
    function frame(t){
      raf = requestAnimationFrame(frame); const dt = Math.min(0.04, (t - (last || t)) / 1000); last = t; step(dt);
      const busy = drops.length || splashes.length || smoke.length || embers.length || spraying || phase === 'saving' || phase === 'drive' || S.veh === 'heli' || filling;
      n++; if(phase === 'alarm'){ if(n % 4 === 0) draw(); if(n % 40 === 30) readyDrive(); return; }
      if(busy || n % 2 === 0) draw();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); newRound(); raf = requestAnimationFrame(frame);

    return {
      stop(){ cancelAnimationFrame(raf); waterSound(false); timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} setTimeout(() => { try{ if(ac) ac.close(); }catch(e){} }, 300); root.innerHTML = ''; },
      _test: {state: () => ({phase, scene: S.id, animal: R.a, burning: burning(), fires: fires.map(f => ({x: f.x, y: f.y, hp: f.hp, out: f.out, s: f.s})), wind, rounds, drops: drops.length, tank, heli: {x: heli.x, tx: heli.tx}, ladderY, R: [R.x, R.y], col}),
        aimAt: (x, y, on) => { setAim([x, y]); spraying = !!on; }, rescue, step, goDrive, refill, setRounds: r => { rounds = r; newRound(); }, lift: d => { liftDir = d; }}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'brandkaren', title: 'Brandkåren', icon: '🚒',
    about: 'Larmet går! Tryck på larmknappen så åker brandbilen ut. Släck bränderna i huset, skolan, bondgården, höghuset (med stegbilen) och skogen (med släckhelikoptern), och rädda djuret som ropar på hjälp. Tar vattnet slut kopplar man slangen till brandposten. Räddade djur och platser samlas som medaljer i 🏅. Liten: 4 bränder, vattnet landar där fingret är. Stor: 7 bränder, vind, och man siktar och styr stegen själv.',
    start
  });
})();

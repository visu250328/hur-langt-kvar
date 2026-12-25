/* Husdjuret – välj ett ägg, knacka tills det kläcks, ge djuret ett namn och ta hand om det: mata, leka,
   natta och (på stor nivå) bada. Varje äggfärg har sitt eget djur. Behoven minskar sakta med tiden, men djuret dör
   aldrig och blir aldrig sjukt; det blir bara lite ledset och visar vad det vill ha. Djuret växer när man tar hand om
   det och sparas mellan resorna. Allt ritas på en duk. Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.hd{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.hd-top{display:flex;align-items:center;gap:14px;min-height:44px;flex-wrap:wrap}
.hd-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.hd-needs{display:flex;gap:12px;flex-wrap:wrap}
.hd-need{display:flex;align-items:center;gap:6px;font-size:1.4rem}
.hd-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.hd button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.hd-title{white-space:nowrap}
.hd-bar{width:86px;height:18px;border-radius:999px;background:rgba(29,40,66,.16);overflow:hidden;box-shadow:inset 0 2px 3px rgba(20,30,60,.25);padding:2px;box-sizing:border-box}
.hd-bar i{display:block;height:100%;border-radius:999px;transition:width .5s;box-shadow:inset 0 3px 2px rgba(255,255,255,.5)}
.hd-bar .ok{background:linear-gradient(#7be08c,#2f9a48)}.hd-bar .mid{background:linear-gradient(#ffe07a,#e8a416)}.hd-bar .low{background:linear-gradient(#ff9a8c,#d8362b)}
.hd-room{flex:1;min-height:0;position:relative;border-radius:24px;overflow:hidden;background:#ffe9c9;box-shadow:0 4px 14px rgba(40,30,60,.22)}
.hd-bg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.hd-bg.nt{opacity:0;visibility:hidden}
.hd-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:pointer;outline:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.hd-canvas:focus-visible{box-shadow:inset 0 0 0 4px var(--accent,#2F6FD6)}
.hd-over{position:absolute;inset:0;pointer-events:none;z-index:2;display:flex;flex-direction:column;align-items:center}
.hd-over button{pointer-events:auto}
.hd-act{border:0;border-radius:22px;background:linear-gradient(#ffffff,#e9eef7);color:#1D2842;font:inherit;font-weight:800;padding:7px 20px 7px 12px;display:flex;align-items:center;gap:8px;font-size:1.2rem;cursor:pointer;box-shadow:0 4px 0 #b9c6da,0 6px 12px rgba(30,40,80,.18);transition:transform .1s}
.hd-act:active{transform:translateY(3px)}
.hd-act[aria-pressed="true"]{background:linear-gradient(#ffe894,#ffc93c);box-shadow:0 4px 0 #c98f12,0 6px 12px rgba(30,40,80,.18)}
.hd-act canvas,.hd-tray canvas,.hd-need canvas{display:block;flex:none}
.hd-tray{margin-top:16px;display:flex;gap:6px;background:linear-gradient(#e6b070,#b9783c);border-radius:26px;padding:9px 12px;box-shadow:0 5px 0 #7a4a20,0 10px 20px rgba(40,20,10,.3)}
.hd-tray button{border:0;background:#fff6e4;border-radius:18px;cursor:pointer;padding:6px;box-shadow:inset 0 2px 5px rgba(120,70,30,.3)}
.hd-tray button:active{transform:scale(.92)}
.hd-pick{flex:1;width:100%;min-height:0;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}
.hd-pick.up{justify-content:flex-start;padding-top:18px}
.hd-pick .big{font-size:clamp(1.5rem,5vmin,2.3rem);font-weight:800;color:#1D2842;background:#fff;border-radius:22px;padding:8px 24px;box-shadow:0 5px 14px rgba(40,30,60,.25)}
.low .hd-pick.up{align-items:flex-start;padding:10px}.low .hd-pick .big{font-size:1.25rem;padding:6px 16px}
.hd-eggs{display:grid;grid-template-columns:repeat(3,auto);gap:12px}
.hd-eggs button{border:0;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.95),rgba(255,246,228,.82));border-radius:28px;padding:6px;cursor:pointer;box-shadow:0 5px 0 rgba(170,110,50,.5),0 9px 18px rgba(60,30,20,.22);min-width:0;min-height:0;transition:transform .12s}
.hd-eggs button:active{transform:scale(.95)}
.hd-eggs canvas{display:block;margin:auto;width:120px;height:auto}
.hd-names{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:min(100%,760px)}
.hd-names button{border:0;background:linear-gradient(#ffffff,#e9eef7);border-radius:18px;padding:12px 8px;font:inherit;font-weight:800;font-size:1.2rem;cursor:pointer;box-shadow:0 4px 0 #b9c6da;color:#1D2842}
.hd-msg{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:#fff;color:#1D2842;border-radius:18px;padding:10px 22px;font-weight:800;font-size:1.4rem;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;transition:opacity .3s;pointer-events:none;z-index:4;text-align:center;max-width:88%}
.hd-msg.on{opacity:1}
@media (max-width:640px){.hd-act{font-size:1rem;padding:6px 13px 6px 8px}.hd-bar{width:56px}.hd-names button{font-size:1rem;padding:10px 4px}}`;

  const EGGS = ['#ff9ab5', '#8fd3ff', '#9be38a', '#ffd36b', '#c7a0ff', '#ffb27a'];
  const NAMES = ['Bubbel', 'Pippi', 'Knatte', 'Mysan', 'Pricken', 'Fluffe', 'Totte', 'Smulan'];
  const NEEDS = [{k: 'mat', icon: '🍎', name: 'Mat'}, {k: 'lek', icon: '⚽', name: 'Lek'}, {k: 'somn', icon: '💤', name: 'Sömn'}, {k: 'bad', icon: '🛁', name: 'Bad'}];
  // Hur mycket varje behov minskar per timme. Liten nivå minskar långsammare och har inget bad.
  const DECAY = {mat: 10, lek: 14, somn: 8, bad: 6};
  const GROW_AT = 20;   // antal omvårdnader innan djuret växer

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
  // ---------- Djuren: varje äggfärg har sitt eget djur ----------
  const DJUR = {'#ff9ab5': 'kanin', '#8fd3ff': 'bjorn', '#9be38a': 'drake', '#ffd36b': 'lejon', '#c7a0ff': 'katt', '#ffb27a': 'rav'};
  const PALS = {kanin: ['#ff9ab5', '#fff0f4', '#e0567f', '#b8436a'], bjorn: ['#7cc3f5', '#e9f7ff', '#4a8fc8', '#2f6ea6'], drake: ['#84d673', '#f3ffd0', '#ffb347', '#3f9a4a'],
    lejon: ['#ffcf62', '#fff6db', '#e08a2c', '#a8611a'], katt: ['#bb93f5', '#f6eeff', '#7d53c4', '#7a4fc0'], rav: ['#ff9c57', '#fffaf2', '#6b3a24', '#c2622a']};
  const kind = c => DJUR[c] || 'bjorn';
  // Pälsklädd oval: mjuk skuggning, tofsar längs kanten och korta strån inuti.
  function fur(g, x, y, rx, ry, c, sd, o){
    o = o || {}; const len = o.len == null ? 7 : o.len, n = Math.round((rx + ry) * 0.62);
    const col = a => mix(c, 0.1 - Math.sin(a) * 0.13 - Math.cos(a) * 0.1 - 0.06);
    if(len) for(let i = 0; i < n; i++){ const a = i / n * Math.PI * 2 + (hash(sd + i) - 0.5) * 0.07, px = x + Math.cos(a) * rx * 0.96, py = y + Math.sin(a) * ry * 0.96, l = len * (0.6 + hash(sd + i * 3) * 0.7), b = a + 0.5 * Math.cos(a), w = 5;
      g.fillStyle = col(a); g.beginPath(); g.moveTo(px - Math.sin(a) * w, py + Math.cos(a) * w); g.quadraticCurveTo(px + Math.cos(b) * l * 0.8, py + Math.sin(b) * l * 0.8, px + Math.cos(b) * l, py + Math.sin(b) * l + 1); g.quadraticCurveTo(px + Math.cos(b) * l * 0.4, py + Math.sin(b) * l * 0.4, px + Math.sin(a) * w, py - Math.cos(a) * w); g.fill(); }
    const r = Math.max(rx, ry), gr = g.createRadialGradient(x - rx * 0.32, y - ry * 0.45, r * 0.05, x, y, r * 1.12);
    gr.addColorStop(0, mix(c, 0.42)); gr.addColorStop(0.4, mix(c, 0.1)); gr.addColorStop(0.75, c); gr.addColorStop(1, mix(c, -0.22)); g.fillStyle = gr; oval(g, x, y, rx, ry); g.fill();
    if(o.smooth) return; g.save(); oval(g, x, y, rx, ry); g.clip(); g.lineCap = 'round';
    for(let i = 0; i < n * 5; i++){ const a = hash(sd + i * 7) * 6.283, d = Math.sqrt(hash(sd + i * 11)), px = x + Math.cos(a) * rx * d, py = y + Math.sin(a) * ry * d, l = 5 + hash(sd + i) * 6; g.strokeStyle = mix(c, hash(sd + i * 5) > 0.5 ? 0.45 : -0.25); g.globalAlpha = 0.2; g.lineWidth = 1.3; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * l * 0.4, py + l * 0.5, px + Math.cos(a) * l * 0.7, py + l); g.stroke(); }
    g.restore(); g.globalAlpha = 1;
  }
  // Spetsigt eller runt öra med innersida, spetsen uppåt från origo.
  function ear(g, k, p){
    if(k === 'kanin'){ fur(g, 0, -44, 17, 50, p[0], 5, {len: 4}); g.fillStyle = lin(g, 0, -90, 0, 0, [mix(p[2], 0.45), mix(p[2], 0.15)]); oval(g, 0, -42, 8.5, 38); g.fill(); return; }
    if(k === 'bjorn' || k === 'lejon'){ fur(g, 0, -12, 22, 21, p[0], 6, {len: 5}); g.fillStyle = mix(k === 'lejon' ? p[2] : p[2], 0.25); oval(g, 0, -10, 12, 12); g.fill(); return; }
    if(k === 'drake'){ g.fillStyle = lin(g, -8, 0, 10, -34, ['#d98a2a', '#ffe9a8']); g.beginPath(); g.moveTo(-10, 4); g.quadraticCurveTo(-8, -24, 8, -38); g.quadraticCurveTo(12, -16, 10, 4); g.fill(); g.strokeStyle = 'rgba(140,80,20,.4)'; g.lineWidth = 2; [-6, -15, -24].forEach(y => { g.beginPath(); g.moveTo(-8 - y * 0.12, y); g.quadraticCurveTo(2, y + 3, 10, y - 2); g.stroke(); }); return; }
    const h = k === 'rav' ? 62 : 48, w = 24; g.fillStyle = lin(g, -w, 0, w, 0, [mix(p[0], 0.15), p[0], mix(p[0], -0.18)]); g.beginPath(); g.moveTo(-w, 8); g.quadraticCurveTo(-w * 0.8, -h * 0.6, 0, -h); g.quadraticCurveTo(w * 0.8, -h * 0.6, w, 8); g.fill();
    if(k === 'rav'){ g.save(); g.clip(); g.fillStyle = lin(g, 0, -h, 0, -h * 0.4, [p[2], p[2], 'rgba(107,58,36,0)']); g.fillRect(-w, -h, w * 2, h * 0.62); g.restore(); }
    g.fillStyle = lin(g, 0, -h, 0, 4, k === 'rav' ? ['#4a2618', '#f6d9c4'] : [mix(p[2], 0.35), '#ffc4dc']); g.beginPath(); g.moveTo(-w * 0.55, 6); g.quadraticCurveTo(-w * 0.42, -h * 0.5, 0, -h * 0.78); g.quadraticCurveTo(w * 0.42, -h * 0.5, w * 0.55, 6); g.fill();
    g.strokeStyle = p[1]; g.lineWidth = 2; g.lineCap = 'round'; for(let i = 0; i < 6; i++){ g.beginPath(); g.moveTo(-9 + i * 3.4, 6); g.quadraticCurveTo(-7 + i * 2.6, -10, -5 + i * 2.4, -16 - hash(i) * 8); g.stroke(); }
  }
  function tail(g, k, p){
    if(k === 'kanin'){ fur(g, 0, 0, 19, 18, p[1], 8, {len: 8}); return; }
    if(k === 'bjorn'){ fur(g, 0, 0, 13, 12, p[0], 8, {len: 5}); return; }
    g.lineCap = 'round'; const rope = (w, c0, c1, d) => { g.strokeStyle = c1; g.lineWidth = w; g.stroke(pth(d)); g.strokeStyle = c0; g.lineWidth = w * 0.6; g.save(); g.translate(-1.5, -2); g.stroke(pth(d)); g.restore(); };
    if(k === 'katt'){ const d = 'M0 0 C44 8 62 -26 46 -58 C40 -72 52 -86 64 -78'; rope(17, mix(p[0], 0.2), mix(p[0], -0.12), d); g.save(); g.setLineDash([7, 15]); g.lineCap = 'butt'; g.strokeStyle = p[2]; g.globalAlpha = 0.6; g.lineWidth = 16; g.stroke(pth(d)); g.restore(); return; }
    if(k === 'lejon'){ rope(11, mix(p[0], 0.2), mix(p[0], -0.15), 'M0 0 C40 10 62 -16 56 -52'); fur(g, 56, -60, 13, 17, p[2], 4, {len: 9}); return; }
    if(k === 'drake'){ g.fillStyle = lin(g, 0, -40, 0, 22, [mix(p[0], 0.2), mix(p[0], -0.25)]); g.fill(pth('M-10 -26 C24 -10 52 -14 74 -44 C78 -8 46 26 -10 22 Z')); g.fillStyle = p[2]; g.fill(pth('M66 -40 L70 -72 L84 -56 L98 -58 L88 -36 L80 -26 Z')); return; }
    for(let i = 0; i < 9; i++){ const t = i / 8, x = 4 + t * 50 + Math.sin(t * 3) * 12, y = -4 - t * t * 66; fur(g, x, y, 13 + Math.sin(t * Math.PI * 0.86 + 0.35) * 17, 13 + Math.sin(t * Math.PI * 0.86 + 0.35) * 15, t > 0.7 ? p[1] : p[0], 30 + i, {len: 9}); }
  }
  const PAW = (g, x, y, s, c) => { g.fillStyle = c; oval(g, x, y, 8 * s, 6.5 * s); g.fill(); [-8, 0, 8].forEach((d, i) => { oval(g, x + d * s, y - (i === 1 ? 11 : 8.5) * s, 3.1 * s, 3.8 * s); g.fill(); }); };
  function bodyPart(g, k, p){
    fur(g, 0, -48, 50, 47, p[0], 11, {smooth: k === 'drake', len: k === 'drake' ? 0 : 7});
    if(k === 'drake'){ g.fillStyle = p[1]; oval(g, 0, -40, 32, 35); g.fill(); g.strokeStyle = 'rgba(150,170,60,.4)'; g.lineWidth = 2.5; for(let i = 0; i < 5; i++){ const y = -64 + i * 13, w = 32 * Math.sqrt(Math.max(0, 1 - Math.pow((y + 40) / 35, 2))); g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(0, y + 7, w, y); g.stroke(); } }
    else { g.save(); g.globalAlpha = 0.95; fur(g, 0, -40, 29, 31, p[1], 12, {len: 5}); g.restore(); }
    if(k === 'katt'){ g.strokeStyle = p[2]; g.globalAlpha = 0.5; g.lineWidth = 6; g.lineCap = 'round'; [[-70, 6], [-54, 9], [-38, 7]].forEach(([y, l]) => [-1, 1].forEach(s => { g.beginPath(); g.moveTo(s * 46, y); g.quadraticCurveTo(s * 40, y + 3, s * (44 - l), y + 1); g.stroke(); })); g.globalAlpha = 1; }
  }
  function headPart(g, k, p){
    const sm = k === 'drake';
    if(k === 'rav') [-1, 1].forEach(s => fur(g, s * 50, 18, 20, 18, p[1], 21 + s, {len: 9}));
    fur(g, 0, 0, 66, 56, p[0], 17, {smooth: sm, len: sm ? 0 : 7});
    if(k === 'rav'){ g.save(); oval(g, 0, 0, 65, 55); g.clip(); [-1, 1].forEach(s => { const gr = g.createRadialGradient(s * 40, 34, 8, s * 40, 34, 42); gr.addColorStop(0, p[1]); gr.addColorStop(0.75, p[1]); gr.addColorStop(1, 'rgba(255,250,242,0)'); g.fillStyle = gr; oval(g, s * 40, 34, 42, 32); g.fill(); }); g.restore(); }
    if(k === 'katt'){ g.strokeStyle = p[2]; g.globalAlpha = 0.55; g.lineWidth = 7; g.lineCap = 'round'; [[0, 22], [-15, 16], [15, 16]].forEach(([x, l]) => { g.beginPath(); g.moveTo(x, -52 + Math.abs(x) * 0.12); g.lineTo(x * 0.82, -52 + l); g.stroke(); }); [-1, 1].forEach(s => [2, 15].forEach(y => { g.beginPath(); g.moveTo(s * 63, y); g.quadraticCurveTo(s * 56, y + 3, s * 50, y + 2); g.stroke(); })); g.globalAlpha = 1; }
    if(sm){ g.fillStyle = mix(p[3], 0.1); g.globalAlpha = 0.4; [[-42, -26, 7], [-30, -38, 5], [44, -22, 6], [34, -36, 8], [-54, -6, 4], [55, -2, 4]].forEach(q => { oval(g, q[0], q[1], q[2], q[2] * 0.8); g.fill(); }); g.globalAlpha = 1; }
    // Nosparti
    const m = g.createRadialGradient(-6, 16, 4, 0, 24, 36); m.addColorStop(0, '#ffffff'); m.addColorStop(0.7, p[1]); m.addColorStop(1, mix(p[1], -0.06)); g.fillStyle = m; oval(g, 0, 24, sm ? 34 : 29, sm ? 22 : 21); g.fill();
    if(k === 'kanin'){ fur(g, 0, -52, 14, 9, mix(p[0], 0.25), 40, {len: 10}); }
  }
  const footPart = (g, k, p) => { fur(g, 0, -11, 23, 13, p[k === 'rav' ? 2 : 0], 14, {smooth: k === 'drake', len: k === 'drake' ? 0 : 4}); PAW(g, 0, -8, 0.95, k === 'rav' ? '#d99a80' : mix(p[2], 0.35)); };
  const armPart = (g, k, p) => { fur(g, 0, 19, 13, 25, p[k === 'rav' ? 2 : 0], 15, {smooth: k === 'drake', len: k === 'drake' ? 0 : 4}); g.strokeStyle = 'rgba(40,20,40,.28)'; g.lineWidth = 2; g.lineCap = 'round'; [-4, 4].forEach(x => { g.beginPath(); g.moveTo(x, 36); g.lineTo(x, 41); g.stroke(); }); };
  function manePart(g, p){ for(let r = 0; r < 2; r++) for(let i = 0; i < 18; i++){ const a = i / 18 * 6.283 + r * 0.17, R = r ? 62 : 72; fur(g, Math.cos(a) * R, Math.sin(a) * R * 0.88 + 2, 20, 19, mix(p[2], r ? 0.12 : -0.08), 60 + i + r * 20, {len: 9}); } }
  function wingPart(g, p){ g.fillStyle = lin(g, 0, -40, 50, 20, [mix(p[2], 0.35), p[2]]); g.fill(pth('M0 0 C10 -36 36 -50 62 -46 C54 -34 56 -26 60 -14 C48 -18 42 -10 42 0 C32 -8 24 -2 20 10 Z')); line(g, 'M2 -2 C20 -24 40 -38 60 -45 M4 0 C20 -14 40 -18 58 -15 M6 2 C18 -6 30 -6 41 -1', mix(p[2], -0.3), 2.5, 0.7); }

  // Hela djuret. Origo mellan fötterna; o = {eyes, mouth, look:[x,y], blink, breath, tilt, arms, tailA, earA, star, t, dirt, foam}. S(nyckel, ruta, ritare) hämtar färdigritade delar.
  function drawPet(g, S, c, o){
    const k = kind(c), p = PALS[k], sp = (n, b, f) => S(k + n, b, G => f(G, k, p)), at = (x, y, r, sx, f) => { g.save(); g.translate(x, y); if(r) g.rotate(r); if(sx !== 1) g.scale(sx, Math.abs(sx)); f(); g.restore(); };
    const bs = 1 + o.breath * 0.025, hy = -128 - o.breath * 2.4 + (o.headY || 0), hx = o.headX || 0;
    if(k === 'drake') [-1, 1].forEach(s => at(s * 34, -74, s * (0.12 + o.tailA * 0.9), s, () => sp('w', [-6, -56, 74, 72], (G) => wingPart(G, p))));
    if(!o.bed) at(k === 'kanin' || k === 'bjorn' ? 44 : 36, k === 'kanin' || k === 'bjorn' ? -30 : -22, o.tailA, 1, () => sp('t', [-30, -112, 150, 150], tail));
    [-1, 1].forEach(s => at(s * 27, 2, s * 0.12, s, () => sp('f', [-34, -32, 68, 40], footPart)));
    g.save(); g.scale(2 - bs, bs); sp('b', [-66, -110, 132, 118], bodyPart); g.restore();
    const arm = s => at(s * 42, -74 - o.breath * 1.5, s * -(0.35 + o.arms * 2.1), s, () => sp('a', [-22, -14, 44, 66], armPart));
    if(o.arms < 0.5){ arm(-1); arm(1); }
    g.save(); g.translate(hx, hy); g.rotate(o.tilt || 0);
    if(k === 'lejon') sp('m', [-110, -100, 220, 204], G => manePart(G, p));
    const E = {kanin: [26, -42, 0.2], bjorn: [44, -38, 0.6], lejon: [46, -38, 0.6], drake: [26, -46, 0.25], katt: [38, -38, 0.42], rav: [38, -36, 0.4]}[k];
    [-1, 1].forEach(s => at(s * E[0], E[1], s * (E[2] + (o.sad ? (k === 'kanin' ? 0.75 : 0.35) : 0) + (s > 0 ? o.earA : o.earA * 0.3)), s, () => sp('e', [-36, -108, 72, 128], ear)));
    if(o.star){ // Antennen med stjärnan som djuret får när det har vuxit
      const sw = Math.sin(o.t * 2.1) * 4; g.strokeStyle = p[3]; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -52); g.quadraticCurveTo(-3, -74, 5 + sw, -88); g.stroke(); blob(g, 5 + sw, -96, 34 + Math.sin(o.t * 3) * 3, '255,226,120', 0.65, 0.2); star(g, 5 + sw, -96, 15, Math.sin(o.t * 1.3) * 0.15); }
    sp('h', [-84, -84, 168, 164], headPart); face2(g, k, p, o); g.restore();
    if(o.arms >= 0.5){ arm(-1); arm(1); }
  }
  function star(g, x, y, r, a){ g.save(); g.translate(x, y); g.rotate(a || 0); g.beginPath(); for(let i = 0; i < 10; i++){ const q = i * Math.PI / 5 - Math.PI / 2, R = i % 2 ? r * 0.48 : r; g.lineTo(Math.cos(q) * R, Math.sin(q) * R); } g.closePath(); g.lineJoin = 'round'; g.strokeStyle = '#c98a10'; g.lineWidth = r * 0.28; g.stroke(); g.fillStyle = lin(g, 0, -r, 0, r, ['#fff6bc', '#ffd23f', '#f2a71b']); g.fill(); g.restore(); }
  function face2(g, k, p, o){
    const dk = '#2b1d2e', L = o.look || [0, 0], EX = 27, EY = -4;
    [-1, 1].forEach(s => blob(g, s * 43, 20, 17, '255,110,140', o.sad ? 0.25 : 0.6, 0.15));
    [-1, 1].forEach(s => { const x = s * EX;
      if(o.eyes === 'closed' || o.eyes === 'happy' || o.blink > 0.75){ g.strokeStyle = dk; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); if(o.eyes === 'happy'){ g.moveTo(x - 13, EY + 5); g.quadraticCurveTo(x, EY - 14, x + 13, EY + 5); }else{ g.moveTo(x - 13, EY + 1); g.quadraticCurveTo(x, EY + 13, x + 13, EY + 1); } g.stroke(); if(o.eyes === 'closed'){ g.lineWidth = 3; [0.5, 1].forEach(q => { g.beginPath(); g.moveTo(x + s * 13 * q, EY + 8 - q * 6); g.lineTo(x + s * (13 * q + 5), EY + 14 - q * 7); g.stroke(); }); } return; }
      const ry = 19 * (1 - o.blink * 0.9), lx = L[0] * 4.5, ly = L[1] * 5; g.save(); g.fillStyle = 'rgba(60,30,60,.25)'; oval(g, x, EY + 1.5, 17.5, ry + 1.5); g.fill(); g.fillStyle = lin(g, 0, EY - 18, 0, EY + 18, ['#dfe6f2', '#ffffff', '#ffffff']); oval(g, x, EY, 16, ry); g.fill(); g.clip();
      const ir = g.createRadialGradient(x + lx, EY + ly + 5, 2, x + lx, EY + ly, 13.5); ir.addColorStop(0, mix(p[3], 0.45)); ir.addColorStop(0.75, p[3]); ir.addColorStop(1, mix(p[3], -0.5)); g.fillStyle = ir; oval(g, x + lx, EY + ly, 13, 14.5); g.fill(); g.fillStyle = '#160f1c'; oval(g, x + lx, EY + ly, k === 'katt' || k === 'drake' ? 5.5 : 7.5, 9.5); g.fill();
      g.fillStyle = '#fff'; oval(g, x + lx - 4.5, EY + ly - 6, 4.6, 5.2); g.fill(); g.globalAlpha = 0.8; oval(g, x + lx + 5, EY + ly + 6, 2.4); g.fill(); g.globalAlpha = 1; g.restore();
      g.strokeStyle = dk; g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, EY, 16.5, ry + 0.5, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); });
    if(o.sad){ g.strokeStyle = mix(p[3], -0.2); g.lineWidth = 4.5; g.lineCap = 'round'; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(s * 15, -34); g.quadraticCurveTo(s * 25, -33, s * 37, -26); g.stroke(); }); }
    // Nos
    if(k === 'drake'){ g.fillStyle = mix(p[3], -0.15); [-7, 7].forEach(x => { oval(g, x, 12, 2.6, 3.4, x > 0 ? 0.4 : -0.4); g.fill(); }); }
    else { const n = {kanin: '#ff6f96', bjorn: '#2c4660', lejon: '#7a3f22', katt: '#ff7fae', rav: '#2b1d1e'}[k]; g.fillStyle = lin(g, 0, 8, 0, 20, [mix(n, 0.3), n]); g.beginPath(); g.moveTo(-9, 11); g.quadraticCurveTo(0, 6, 9, 11); g.quadraticCurveTo(7, 19, 0, 20); g.quadraticCurveTo(-7, 19, -9, 11); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; oval(g, -3, 11.5, 2.8, 1.6); g.fill(); }
    // Mun
    const M = o.mouth; g.strokeStyle = dk; g.lineWidth = 3.8; g.lineCap = 'round'; g.lineJoin = 'round';
    if(M === 'open'){ g.fillStyle = '#7a2238'; g.beginPath(); g.moveTo(-13, 24); g.quadraticCurveTo(0, 28, 13, 24); g.quadraticCurveTo(12, 43, 0, 43); g.quadraticCurveTo(-12, 43, -13, 24); g.fill(); g.save(); g.clip(); g.fillStyle = '#ff8fa6'; oval(g, 0, 41, 9, 7); g.fill(); g.fillStyle = '#fff'; if(k === 'kanin') g.fillRect(-5, 24, 10, 7); else [-8, 8].forEach(x => { g.beginPath(); g.moveTo(x - 3, 24); g.lineTo(x + 3, 24); g.lineTo(x, 31); g.fill(); }); g.restore(); g.stroke(pth('M-13 24 Q0 28 13 24 Q12 43 0 43 Q-12 43 -13 24 Z')); }
    else if(M === 'chew'){ g.beginPath(); g.moveTo(-9, 29); g.quadraticCurveTo(-3, 33 + Math.sin(o.t * 22) * 2, 0, 29); g.quadraticCurveTo(5, 33, 10, 28); g.stroke(); g.fillStyle = blend(p[1], p[0], 0.25); [-1, 1].forEach(s => { oval(g, s * 25, 27 + Math.sin(o.t * 22 + s) * 2, 8, 7); g.fill(); }); }
    else if(M === 'sad'){ g.beginPath(); g.moveTo(-10, 36); g.quadraticCurveTo(0, 26, 10, 36); g.stroke(); }
    else if(M === 'flat'){ g.beginPath(); g.moveTo(-7, 31); g.quadraticCurveTo(0, 33, 7, 31); g.stroke(); }
    else { g.beginPath(); g.moveTo(-13, 26); g.quadraticCurveTo(-7, 35, 0, 27); g.quadraticCurveTo(7, 35, 13, 26); g.moveTo(0, 20); g.lineTo(0, 27); g.stroke(); if(k === 'kanin'){ g.fillStyle = '#fff'; g.lineWidth = 1.6; box(g, -5, 30, 10, 8, 2); g.fill(); g.stroke(); line(g, 'M0 30 L0 38', '#8a7a8a', 1.4); } }
    if(k === 'katt' || k === 'kanin' || k === 'rav'){ g.strokeStyle = k === 'katt' ? 'rgba(90,60,140,.6)' : 'rgba(120,70,70,.45)'; g.lineWidth = 1.8; [-1, 1].forEach(s => [0, 1, 2].forEach(i => { g.beginPath(); g.moveTo(s * 28, 21 + i * 5); g.quadraticCurveTo(s * 50, 15 + i * 7, s * 72, 14 + i * 11 + Math.sin(o.t * 2 + i) * 1.2); g.stroke(); })); }
  }

  // ---------- Ägget ----------
  const EGGP = 'M0 -92 C40 -92 66 -34 66 4 C66 44 38 68 0 68 C-38 68 -66 44 -66 4 C-66 -34 -40 -92 0 -92 Z';
  const CRACK = 'M-66 -8 L-48 -20 L-36 -4 L-20 -22 L-6 -2 L10 -20 L24 -4 L40 -22 L52 -6 L66 -14';
  function egg(g, c, cracks, glow, half){
    const k = kind(c), p = PALS[k]; g.save();
    if(half){ const y = half < 0 ? 'L90 -120 L-90 -120 Z' : 'L90 90 L-90 90 Z'; g.clip(pth(CRACK + ' ' + y)); if(half > 0){ g.fillStyle = '#e9dcc6'; } }
    const gr = g.createRadialGradient(-24, -44, 6, 0, -4, 98); gr.addColorStop(0, mix(c, 0.75)); gr.addColorStop(0.35, mix(c, 0.25)); gr.addColorStop(0.75, c); gr.addColorStop(1, mix(c, -0.32)); g.fillStyle = gr; g.fill(pth(EGGP)); g.save(); g.clip(pth(EGGP)); const d = p[2], lt = mix(c, 0.6);
    if(k === 'kanin') [[-30, -40, 9], [22, -58, 7], [34, -10, 10], [-12, 2, 8], [-44, 26, 8], [14, 38, 10], [48, 34, 7], [-20, 54, 7]].forEach(([x, y, r]) => { g.fillStyle = r > 8 ? '#fff' : d; g.globalAlpha = 0.85; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.2, x - r * 0.7, y - r * 1.3, x, y - r * 0.35); g.bezierCurveTo(x + r * 0.7, y - r * 1.3, x + r * 1.7, y - r * 0.2, x, y + r); g.fill(); });
    if(k === 'bjorn') for(let i = 0; i < 4; i++){ g.strokeStyle = i % 2 ? '#fff' : d; g.globalAlpha = 0.8; g.lineWidth = 8; g.beginPath(); for(let x = -80; x <= 80; x += 6) g.lineTo(x, -48 + i * 30 + Math.sin(x / 9) * 5); g.stroke(); }
    if(k === 'drake') for(let r = 0; r < 7; r++) for(let i = -3; i <= 3; i++){ const x = i * 24 + (r % 2) * 12, y = -78 + r * 24; g.fillStyle = lin(g, 0, y, 0, y + 24, [mix(c, 0.35), mix(p[3], 0.15)]); g.globalAlpha = 0.55; g.beginPath(); g.moveTo(x - 11, y); g.quadraticCurveTo(x - 10, y + 20, x, y + 24); g.quadraticCurveTo(x + 10, y + 20, x + 11, y); g.fill(); }
    if(k === 'lejon') [[-28, -44, 9], [18, -62, 6], [32, -26, 11], [-8, -14, 7], [-42, 14, 10], [8, 22, 11], [46, 22, 7], [-20, 50, 8], [30, 52, 8]].forEach(q => star(g, q[0], q[1], q[2], q[0]));
    if(k === 'katt') for(let i = 0; i < 5; i++){ g.strokeStyle = i % 2 ? '#fff' : d; g.globalAlpha = 0.65; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-74, -56 + i * 30); g.quadraticCurveTo(0, -30 + i * 30, 74, -62 + i * 30); g.stroke(); }
    if(k === 'rav'){ g.globalAlpha = 0.9; [['#fff', -20], [d, 10], ['#fff', 40]].forEach(([q, y]) => { g.fillStyle = q; g.beginPath(); g.moveTo(-80, y); for(let i = 0; i <= 10; i++) g.lineTo(-80 + i * 16, y + (i % 2 ? -13 : 3)); for(let i = 10; i >= 0; i--) g.lineTo(-80 + i * 16, y + 10 + (i % 2 ? -13 : 3)); g.fill(); }); }
    g.globalAlpha = 1; const sh = g.createRadialGradient(-22, -44, 40, 0, -8, 100); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.55, 'rgba(60,20,60,0)'); sh.addColorStop(1, 'rgba(60,20,60,.38)'); g.fillStyle = sh; g.fillRect(-80, -100, 160, 180); g.fillStyle = 'rgba(255,255,255,.75)'; oval(g, -26, -52, 9, 19, 0.5); g.fill(); oval(g, -40, -22, 4.5, 8, 0.3); g.fill();
    if(cracks && !half){ const ds = ['M-48 -20 L-36 -4 L-20 -22 L-6 -2', 'M-6 -2 L10 -20 L24 -4 L40 -22 M-20 -22 L-14 -40', 'M-66 -8 L-48 -20 M40 -22 L52 -6 L66 -14 M24 -4 L30 16 L22 28 M-36 -4 L-42 14'].slice(0, cracks).join(' '); g.lineJoin = 'round'; g.lineCap = 'round'; line(g, ds, '#fff2b0', 12 + glow * 8, 0.25 + glow * 0.35); line(g, ds, '#4a2a22', 5.5); line(g, ds, '#ffe9a0', 2, 0.5 + glow * 0.5); }
    g.restore(); if(half){ g.lineJoin = 'round'; line(g, CRACK, '#fff8ea', 6); line(g, CRACK, mix(c, -0.35), 1.6); } g.restore();
  }
  // Ett bo av halm; del 0 = bakre kanten, 1 = främre.
  function nest(g, front){ const cs = ['#e3b862', '#c9943f', '#f2d58e', '#a87432', '#d8a850']; if(!front){ g.fillStyle = 'rgba(50,30,20,.25)'; oval(g, 0, 26, 122, 18); g.fill(); g.fillStyle = lin(g, 0, -20, 0, 20, ['#6b4520', '#a87432']); oval(g, 0, 0, 98, 22); g.fill(); } g.lineCap = 'round';
    for(let i = 0; i < (front ? 170 : 70); i++){ const a = front ? hash(i) * Math.PI : Math.PI + hash(i) * Math.PI, q = front ? hash(i * 3) : 0.2 * hash(i * 3), R = 100 + hash(i * 5) * 14 - q * 16, x = Math.cos(a) * R, y = Math.sin(a) * (front ? 22 : 18) + q * 22, l = 16 + hash(i * 7) * 22, t = (hash(i * 9) - 0.5) * 1.1 - Math.cos(a) * 0.5; g.strokeStyle = cs[i % 5]; g.lineWidth = 2.5 + hash(i * 2) * 2; g.beginPath(); g.moveTo(x - Math.cos(t) * l, y - Math.sin(t) * l * 0.6); g.quadraticCurveTo(x, y + 4, x + Math.cos(t) * l, y + Math.sin(t) * l * 0.6); g.stroke(); } }

  // ---------- Saker: mat, boll, badkar, säng. Ritas kring origo, ungefär 100 breda ----------
  const THING = {
    apple(g){ g.fillStyle = 'rgba(0,0,0,.12)'; oval(g, 0, 42, 32, 6); g.fill(); const r = g.createRadialGradient(-14, -10, 3, 0, 4, 48); r.addColorStop(0, '#ff9a88'); r.addColorStop(0.35, '#ee3b33'); r.addColorStop(1, '#9a1420'); g.fillStyle = r; g.fill(pth('M0 -20 C14 -34 42 -28 42 4 C42 28 22 44 10 42 C4 40 -4 40 -10 42 C-22 44 -42 28 -42 4 C-42 -28 -14 -34 0 -20 Z')); line(g, 'M0 -18 C-1 -30 3 -38 9 -44', '#6b4322', 5); g.fillStyle = lin(g, 6, -44, 36, -30, ['#a8e060', '#3f9a3a']); g.fill(pth('M5 -30 C10 -46 28 -48 38 -42 C32 -28 16 -24 5 -30 Z')); g.fillStyle = 'rgba(255,255,255,.65)'; oval(g, -21, -8, 6, 11, 0.5); g.fill(); },
    carrot(g){ g.save(); g.rotate(0.6); [[-0.5, '#3f9a3a'], [0.5, '#3f9a3a'], [0, '#7ac943']].forEach(([a, c]) => { g.save(); g.translate(0, -26); g.rotate(a); g.fillStyle = c; oval(g, 0, -13, 6, 17); g.fill(); g.restore(); }); g.fillStyle = lin(g, -17, 0, 17, 0, ['#ffb45e', '#ff8a1f', '#d8600c']); g.fill(pth('M-17 -20 C-14 -30 14 -30 17 -20 C16 8 8 34 0 50 C-8 34 -16 8 -17 -20 Z')); line(g, 'M-15 -8 L-4 -6 M15 2 L4 4 M-10 14 L-2 16 M7 24 L2 25', '#c2560a', 2.5, 0.7); line(g, 'M-9 -18 C-9 0 -6 12 -4 22', '#ffe0b0', 3.5, 0.7); g.restore(); },
    banana(g){ const d = 'M-34 -30 C-30 4 -4 30 40 24 C44 30 40 38 32 40 C-12 48 -46 16 -44 -28 Z'; g.fillStyle = lin(g, -40, -20, 20, 44, ['#fff09a', '#ffd52e', '#dd9e14']); g.fill(pth(d)); line(g, 'M-39 -28 C-36 10 -8 36 36 32', '#d8a21c', 2.4, 0.7); line(g, 'M-39 -28 L-41 -42', '#8a6a20', 8); g.fillStyle = '#5a4018'; oval(g, 38, 31, 4.5, 7, 0.3); g.fill(); line(g, 'M-31 -14 C-26 6 -10 20 8 24', '#fffbe0', 3.5, 0.7); },
    cookie(g){ g.fillStyle = 'rgba(0,0,0,.12)'; oval(g, 0, 40, 34, 6); g.fill(); const r = g.createRadialGradient(-12, -14, 4, 0, 0, 44); r.addColorStop(0, '#f6cf8c'); r.addColorStop(0.7, '#d99a4a'); r.addColorStop(1, '#a8672a'); g.fillStyle = r; g.beginPath(); for(let i = 0; i <= 40; i++){ const a = i / 40 * 6.283, q = 39 + Math.sin(i * 2.4) * 1.6; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); [[-16, -16], [10, -22], [22, 2], [-4, 2], [-24, 10], [4, 22], [20, 22], [-10, 27]].forEach(([x, y], i) => { g.fillStyle = '#4a2616'; oval(g, x, y, 6 + i % 2, 5, i); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; oval(g, x - 2, y - 2, 1.8); g.fill(); }); },
    ball(g){ const cs = ['#ee3b33', '#ffffff', '#2f7be0', '#ffd23f', '#43b55a', '#ffffff']; g.save(); oval(g, 0, 0, 44); g.clip(); cs.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 60, i * 1.0472, (i + 1) * 1.0472 + 0.01); g.fill(); }); g.fillStyle = '#fff'; oval(g, 0, 0, 11); g.fill(); g.restore(); },
    shine(g){ const r = g.createRadialGradient(-15, -18, 3, 0, 0, 45); r.addColorStop(0, 'rgba(255,255,255,.85)'); r.addColorStop(0.3, 'rgba(255,255,255,.12)'); r.addColorStop(0.65, 'rgba(40,20,60,.04)'); r.addColorStop(1, 'rgba(40,20,60,.45)'); g.fillStyle = r; oval(g, 0, 0, 44.5); g.fill(); },
    lek(g){ THING.ball(g); THING.shine(g); },
    somn(g){ const r = lin(g, -30, -40, 30, 40, ['#fff6c8', '#ffd86a', '#eba52a']); g.fillStyle = r; g.fill(pth('M12 -42 C-26 -40 -44 -8 -32 18 C-20 44 14 50 36 26 C8 30 -12 10 -8 -12 C-6 -26 2 -36 12 -42 Z')); star(g, 24, -20, 12, 0.2); star(g, 34, 6, 7, 0); },
    bad(g){ g.fillStyle = lin(g, 0, -4, 0, 36, ['#ffffff', '#cfe0f2', '#9db8d6']); g.fill(pth('M-44 -2 L44 -2 C44 24 32 34 18 34 L-18 34 C-32 34 -44 24 -44 -2 Z')); g.fillStyle = '#e2a51a'; [-22, 22].forEach(x => { oval(g, x, 37, 6, 5); g.fill(); }); g.fillStyle = lin(g, 0, -8, 0, 0, ['#fff', '#c4d6ea']); box(g, -48, -8, 96, 8, 4); g.fill(); [[-26, -14, 12], [-10, -20, 14], [8, -16, 13], [24, -13, 10], [0, -34, 7], [18, -36, 5]].forEach(([x, y, q]) => { const b = g.createRadialGradient(x - q * 0.3, y - q * 0.3, 0, x, y, q); b.addColorStop(0, '#fff'); b.addColorStop(1, '#a9d8fa'); g.fillStyle = b; oval(g, x, y, q); g.fill(); }); }
  }; THING.mat = THING.apple;

  function tubBack(g){ g.fillStyle = lin(g, 0, -24, 0, 24, ['#b9cde2', '#e8f1fa']); oval(g, 0, 0, 158, 26); g.fill(); g.fillStyle = lin(g, 0, -14, 0, 20, ['#7cc6f0', '#bfe8ff']); oval(g, 0, 5, 146, 19); g.fill(); g.strokeStyle = '#c9a23a'; g.lineWidth = 10; g.lineCap = 'round'; g.stroke(pth('M136 -6 L136 -62 C136 -84 104 -84 104 -62 L104 -54')); g.strokeStyle = '#fff0b8'; g.lineWidth = 3; g.stroke(pth('M133 -6 L133 -62 C133 -78 107 -78 107 -62')); }
  function tubFront(g){ g.fillStyle = 'rgba(30,20,40,.22)'; oval(g, 0, 118, 142, 14); g.fill(); [-96, 96].forEach(x => { g.fillStyle = lin(g, x - 12, 0, x + 12, 0, ['#fff0b8', '#d9a72c', '#8f6a14']); g.fill(pth(`M${x - 12} 92 L${x + 12} 92 L${x + 8} 116 L${x - 8} 116 Z`)); });
    g.fillStyle = lin(g, 0, 0, 0, 104, [[0, '#ffffff'], [0.45, '#eaf2fb'], [1, '#a4bcd8']]); g.fill(pth('M-160 0 C-120 32 120 32 160 0 C162 62 122 104 84 104 L-84 104 C-122 104 -162 62 -160 0 Z')); g.strokeStyle = lin(g, 0, -4, 0, 34, ['#ffffff', '#cddbea']); g.lineWidth = 13; g.lineCap = 'round'; g.stroke(pth('M-158 0 C-120 32 120 32 158 0')); line(g, 'M-158 6 C-120 39 120 39 158 6', '#8aa4c2', 2, 0.5); [[-80, 60], [-26, 72], [30, 72], [84, 60]].forEach(([x, y], i) => { g.save(); g.translate(x, y); g.scale(1.35, 1.35); g.fillStyle = ['#ffb3c8', '#ffd36b', '#9be38a', '#8fd3ff'][i]; g.globalAlpha = 0.85; for(let j = 0; j < 5; j++){ oval(g, Math.cos(j * 1.257) * 7, Math.sin(j * 1.257) * 7, 5); g.fill(); } g.fillStyle = '#fff'; oval(g, 0, 0, 4); g.fill(); g.restore(); }); line(g, 'M-138 34 C-132 60 -116 82 -96 92', '#fff', 7, 0.8); }
  function duck(g){ g.fillStyle = lin(g, 0, -20, 0, 14, ['#fff07a', '#ffcf20', '#e09a10']); g.fill(pth('M-24 -2 C-22 16 20 18 24 -8 C16 -4 10 -6 6 -8 L-10 -8 C-16 -8 -22 -8 -24 -2 Z')); oval(g, -8, -16, 12); g.fill(); g.fillStyle = '#ff8a2a'; g.fill(pth('M-18 -17 L-31 -13 L-18 -10 Z')); g.fillStyle = '#2b1d2e'; oval(g, -12, -19, 2.4); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, -5, -23, 3.4, 2); g.fill(); }
  function bedBack(g){ g.fillStyle = 'rgba(30,20,40,.25)'; oval(g, 0, 46, 176, 20); g.fill(); g.fillStyle = lin(g, 0, -90, 0, 40, ['#b9783c', '#7a4a20']); g.fill(pth('M-160 40 C-172 -30 -120 -92 0 -92 C120 -92 172 -30 160 40 Z')); weave(g, 'M-160 40 C-172 -30 -120 -92 0 -92 C120 -92 172 -30 160 40 Z', -96, 40); g.fillStyle = lin(g, 0, -70, 0, 30, ['#f0f4ff', '#c4d2f0']); g.fill(pth('M-128 30 C-138 -34 -80 -70 0 -70 C80 -70 138 -34 128 30 Z')); }
  function weave(g, d, y0, y1){ g.save(); g.clip(pth(d)); g.lineCap = 'round'; for(let y = y0; y < y1 + 10; y += 12) for(let x = -180; x < 180; x += 24){ const o = ((y - y0) / 12) % 2 * 12; g.strokeStyle = '#e0a562'; g.globalAlpha = 0.75; g.lineWidth = 7; g.beginPath(); g.moveTo(x + o, y + 5); g.quadraticCurveTo(x + o + 8, y + 1, x + o + 16, y + 5); g.stroke(); g.strokeStyle = '#5e3714'; g.globalAlpha = 0.35; g.lineWidth = 2; g.beginPath(); g.moveTo(x + o, y + 10); g.lineTo(x + o + 16, y + 10); g.stroke(); } g.restore(); g.globalAlpha = 1; }
  // Täcket och korgens framkant
  function bedFront(g){ const d = 'M-132 24 C-128 -22 -70 -40 0 -40 C70 -40 128 -22 132 24 L132 46 L-132 46 Z'; g.fillStyle = lin(g, 0, -40, 0, 46, ['#7f9cf0', '#4f6cd0']); g.fill(pth(d)); g.save(); g.clip(pth(d)); for(let i = 0; i < 16; i++) star(g, -118 + (i * 53) % 240, -20 + (i * 31) % 56, 5 + i % 3 * 1.5, i); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 15; g.lineCap = 'round'; g.stroke(pth('M-120 4 C-104 -26 -64 -38 0 -38 C64 -38 104 -26 120 4')); g.strokeStyle = 'rgba(120,140,200,.45)'; g.lineWidth = 2; g.stroke(pth('M-116 12 C-100 -18 -62 -30 0 -30 C62 -30 100 -18 116 12'));
    const f = 'M-164 16 C-120 42 120 42 164 16 C166 44 150 62 130 64 L-130 64 C-150 62 -166 44 -164 16 Z'; g.fillStyle = lin(g, 0, 14, 0, 64, ['#c88644', '#8a5526']); g.fill(pth(f)); weave(g, f, 14, 64); g.strokeStyle = '#e6b070'; g.lineWidth = 9; g.stroke(pth('M-162 16 C-120 42 120 42 162 16')); g.strokeStyle = '#7a4a20'; g.lineWidth = 2; g.globalAlpha = 0.5; g.stroke(pth('M-162 21 C-120 47 120 47 162 21')); g.globalAlpha = 1; }

  // ---------- Rummet ----------
  // Ungefär när solen går upp och ned i Stockholm, månad för månad, så att fönstret liknar det man ser utanför.
  const UPP = [8.6, 7.6, 6.4, 6, 4.8, 3.9, 4.2, 5.2, 6.3, 7.3, 7.4, 8.4], NED = [15.4, 16.7, 17.8, 20, 21.2, 22, 21.7, 20.5, 19, 17.7, 15.5, 14.8];
  const tidNu = () => { const d = new Date(), t = d.getHours() + d.getMinutes() / 60, u = UPP[d.getMonth()], n = NED[d.getMonth()]; return t < u - 0.6 || t > n + 0.7 ? 'natt' : t < u + 1.2 ? 'morgon' : t < n - 0.9 ? 'dag' : 'kvall'; };
  const SKY = {dag: ['#4fa8ee', '#a9dcfb', '#eaf8ff'], morgon: ['#8fb4ee', '#ffd3d8', '#ffeccb'], kvall: ['#3d4f96', '#c4728e', '#ffb877'], natt: ['#0d1440', '#26317a', '#4c549c']};
  function utsikt(g, x, y, w, h, tid){ // utsikten genom fönstret
    g.save(); box(g, x, y, w, h, 8); g.clip(); g.fillStyle = lin(g, 0, y, 0, y + h, SKY[tid]); g.fillRect(x, y, w, h); const n = tid === 'natt';
    if(n){ for(let i = 0; i < 34; i++){ g.fillStyle = `rgba(255,255,255,${0.35 + hash(i) * 0.6})`; oval(g, x + hash(i * 3) * w, y + hash(i * 5) * h * 0.65, 0.7 + hash(i * 7) * 1.2); g.fill(); } blob(g, x + w * 0.7, y + h * 0.27, 46, '230,235,255', 0.5, 0.2); g.fillStyle = '#f8f4dc'; oval(g, x + w * 0.7, y + h * 0.27, 18); g.fill(); g.fillStyle = 'rgba(190,185,160,.6)'; [[-5, -4, 4], [6, 3, 3], [-2, 8, 2.5]].forEach(q => { oval(g, x + w * 0.7 + q[0], y + h * 0.27 + q[1], q[2]); g.fill(); }); }
    else { const sy = tid === 'dag' ? 0.22 : 0.52; blob(g, x + w * 0.74, y + h * sy, 60, '255,240,180', 0.8, 0.2); g.fillStyle = '#fff6cc'; oval(g, x + w * 0.74, y + h * sy, 16); g.fill(); [[0.24, 0.24, 1], [0.55, 0.4, 0.7]].forEach(([a, b, s]) => [[-18, 3, 13], [0, -4, 18], [18, 3, 13]].forEach(q => { g.fillStyle = `rgba(255,255,255,.88)`; oval(g, x + w * a + q[0] * s, y + h * b + q[1] * s, q[2] * s, q[2] * s * 0.75); g.fill(); })); }
    const D = c => n ? blend(c, '#141b46', 0.66) : tid === 'kvall' ? blend(c, '#7a4a5a', 0.3) : c; g.fillStyle = D('#9fd48a'); oval(g, x + w * 0.2, y + h * 1.06, w * 0.6, h * 0.36); g.fill(); g.fillStyle = lin(g, 0, y + h * 0.72, 0, y + h, [D('#7cc25e'), D('#4a9a42')]); oval(g, x + w * 0.85, y + h * 1.1, w * 0.75, h * 0.38); g.fill(); trunk(g, x + w * 0.26, y + h * 0.62, y + h * 0.86, 6); foliage(g, x + w * 0.26, y + h * 0.56, h * 0.15, D('#5fb04a'), 3, 14); g.restore();
  }
  function room(g, W, H, tid, night){
    const fl = H - 175, cx = W / 2, R = hash; if(night) tid = 'natt';
    g.fillStyle = lin(g, 0, 0, 0, fl, ['#fbe3c0', '#fff1d8', '#ffe9c9']); g.fillRect(0, 0, W, fl); g.fillStyle = 'rgba(240,176,120,.16)'; for(let x = (cx % 56) - 56; x < W; x += 56) g.fillRect(x, 0, 28, fl); g.fillStyle = 'rgba(226,130,110,.3)'; for(let x = (cx % 56) - 56, i = 0; x < W; x += 56, i++) for(let y = 30 + (i % 2) * 34; y < fl - 90; y += 68) PAW(g, x + 14, y, 0.55, 'rgba(226,150,110,.3)');
    // Bröstpanel, listverk och golv
    g.fillStyle = lin(g, 0, fl - 78, 0, fl, ['#ffffff', '#e9eef2']); g.fillRect(0, fl - 78, W, 78); g.fillStyle = '#d3dbe2'; g.fillRect(0, fl - 70, W, 2); for(let x = (cx % 92) - 92; x < W; x += 92){ g.strokeStyle = '#cfd8e0'; g.lineWidth = 2; box(g, x + 9, fl - 58, 74, 40, 5); g.stroke(); g.strokeStyle = '#fff'; box(g, x + 11, fl - 56, 74, 40, 5); g.stroke(); } g.fillStyle = lin(g, 0, fl - 84, 0, fl - 74, ['#fff', '#cfd8e0']); g.fillRect(0, fl - 84, W, 10);
    g.fillStyle = lin(g, 0, fl, 0, H, ['#c98c50', '#dea665', '#eab877']); g.fillRect(0, fl, W, H - fl); g.save(); g.beginPath(); g.rect(0, fl, W, H - fl); g.clip(); const ys = [0, 14, 33, 58, 90, 130, 180]; for(let r = 0; r < 6; r++){ const y0 = fl + ys[r], y1 = fl + ys[r + 1], pw = 120 + r * 34; for(let i = -1; i < W / pw + 2; i++){ const x = i * pw + (r % 2) * pw * 0.5 - 20; g.fillStyle = R(r * 9 + i) > 0.5 ? 'rgba(255,225,170,.18)' : 'rgba(120,66,24,.1)'; g.fillRect(x, y0, pw, y1 - y0); g.fillStyle = 'rgba(110,60,20,.4)'; g.fillRect(x, y0, 2, y1 - y0); g.strokeStyle = 'rgba(130,74,30,.22)'; g.lineWidth = 1.4; for(let j = 0; j < 2; j++){ const y = y0 + (y1 - y0) * (0.3 + j * 0.36); g.beginPath(); g.moveTo(x + 14, y); g.bezierCurveTo(x + pw * 0.3, y - 3, x + pw * 0.6, y + 3, x + pw - 14, y); g.stroke(); } } g.fillStyle = 'rgba(110,60,20,.45)'; g.fillRect(0, y1 - 1, W, 2); } g.restore(); g.fillStyle = lin(g, 0, fl - 14, 0, fl + 1, ['#ffffff', '#d6dee5']); g.fillRect(0, fl - 14, W, 14); g.fillStyle = lin(g, 0, fl, 0, fl + 16, ['rgba(60,30,10,.4)', 'rgba(60,30,10,0)']); g.fillRect(0, fl, W, 16);
    // Fönstret
    const ww = Math.min(190, W * 0.27), wh = Math.min(200, fl - 170), wx = Math.max(26, cx - 420), wy = 74; g.fillStyle = 'rgba(120,70,30,.18)'; box(g, wx - 10, wy - 6, ww + 26, wh + 24, 10); g.fill(); g.fillStyle = lin(g, wx, 0, wx + ww, 0, ['#ffffff', '#eef2f5']); box(g, wx - 13, wy - 13, ww + 26, wh + 26, 10); g.fill(); utsikt(g, wx, wy, ww, wh, tid); g.fillStyle = '#fff'; g.fillRect(wx + ww / 2 - 4, wy, 8, wh); g.fillRect(wx, wy + wh * 0.46, ww, 8); g.fillStyle = 'rgba(100,120,140,.35)'; g.fillRect(wx + ww / 2 + 4, wy, 2, wh); g.fillRect(wx, wy + wh * 0.46 + 8, ww, 2); if(!night){ g.save(); box(g, wx, wy, ww, wh, 8); g.clip(); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill(pth(`M${wx + 20} ${wy + wh} L${wx + ww * 0.7} ${wy} L${wx + ww} ${wy} L${wx + ww * 0.55} ${wy + wh} Z`)); g.restore(); }
    g.fillStyle = lin(g, 0, wy + wh + 10, 0, wy + wh + 28, ['#fff', '#cfd8e0']); box(g, wx - 26, wy + wh + 10, ww + 52, 16, 5); g.fill();
    // Gardiner och stång
    const cu = (s) => { const x = s < 0 ? wx - 30 : wx + ww + 30, q = 46 * -s; g.fillStyle = lin(g, x, 0, x + q, 0, ['#ff8a8a', '#ffb0a4', '#e8605e', '#ffa59a', '#d9504f']); g.beginPath(); g.moveTo(x, wy - 26); g.lineTo(x + q * 1.25, wy - 26); g.quadraticCurveTo(x + q * 1.1, wy + wh * 0.4, x + q * 0.42, wy + wh * 0.6); g.quadraticCurveTo(x + q * 0.7, wy + wh * 0.85, x + q * 0.78, wy + wh + 34); g.lineTo(x - q * 0.12, wy + wh + 34); g.closePath(); g.fill(); g.fillStyle = '#ffd23f'; box(g, Math.min(x - q * 0.06, x + q * 0.5), wy + wh * 0.57, Math.abs(q) * 0.56, 11, 5); g.fill(); }; cu(-1); cu(1); g.fillStyle = lin(g, 0, wy - 34, 0, wy - 24, ['#e6b070', '#8a5526']); box(g, wx - 44, wy - 34, ww + 88, 10, 5); g.fill(); [wx - 46, wx + ww + 46].forEach(x => { oval(g, x, wy - 29, 9); g.fill(); });
    // Ljuset från fönstret faller på golvet
    if(!night){ if(tid !== 'natt'){ g.fillStyle = lin(g, 0, fl, 0, H, tid === 'kvall' ? ['rgba(255,190,120,.4)', 'rgba(255,190,120,.05)'] : ['rgba(255,250,215,.45)', 'rgba(255,250,215,.05)']); g.fill(pth(`M${wx + 30} ${fl} L${wx + ww * 0.46 + 30} ${fl} L${wx + ww * 0.46 + 120} ${H} L${wx + 90} ${H} Z M${wx + ww * 0.54 + 30} ${fl} L${wx + ww + 30} ${fl} L${wx + ww + 150} ${H} L${wx + ww * 0.54 + 126} ${H} Z`)); } }
    // Hylla med leksaker
    const sw = Math.min(230, W * 0.32), sx = Math.min(W - sw - 24, cx + 210), sy = 178; if(sx > wx + ww + 60){ g.fillStyle = 'rgba(120,70,30,.2)'; g.fillRect(sx + 4, sy + 12, sw, 10); g.fillStyle = lin(g, 0, sy, 0, sy + 13, ['#dba066', '#9a6230']); box(g, sx, sy, sw, 13, 4); g.fill(); [sx + 24, sx + sw - 34].forEach(x => { g.fillStyle = '#9a6230'; g.fill(pth(`M${x} ${sy + 13} L${x + 10} ${sy + 13} L${x + 10} ${sy + 34} Z`)); }); const bc = ['#e8505b', '#2f8fd6', '#43b55a', '#ffc93c', '#8a5bd0', '#ff8a4a']; let x = sx + 10; for(let i = 0; i < (sw > 215 ? 6 : 3); i++){ const w = 11 + R(i * 3) * 7, h = 48 + R(i * 5) * 22; g.fillStyle = lin(g, x, 0, x + w, 0, [mix(bc[i], 0.25), bc[i], mix(bc[i], -0.25)]); box(g, x, sy - h, w, h, 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x + 2, sy - h + 8, w - 4, 3); g.fillRect(x + 2, sy - 14, w - 4, 3); x += w + 1; }
      if(sw > 170){ g.save(); g.translate(sx + sw - 88, sy); g.scale(0.36, 0.36); // liten nallebjörn
        fur(g, 0, -46, 42, 46, '#c08a52', 3, {len: 5}); [-1, 1].forEach(s => { fur(g, s * 34, -150, 18, 18, '#c08a52', 4, {len: 3}); fur(g, s * 46, -62, 13, 26, '#b57f48', 5, {len: 3}); fur(g, s * 30, -12, 20, 15, '#b57f48', 6, {len: 3}); }); fur(g, 0, -112, 48, 42, '#c9935a', 7, {len: 5}); g.fillStyle = '#f2dcbc'; oval(g, 0, -100, 21, 16); g.fill(); g.fillStyle = '#2b1d1e'; oval(g, 0, -106, 7, 5); g.fill(); [-18, 18].forEach(q => { oval(g, q, -122, 5.5); g.fill(); }); g.restore(); }
      [['#ffc93c', 0, 0], ['#2f8fd6', 24, 0], ['#e8505b', 12, 23]].forEach(([c, a, b]) => { const X = sx + sw - 58 + a, Y = sy - 23 - b; g.fillStyle = lin(g, X, Y, X + 22, Y + 22, [mix(c, 0.3), c, mix(c, -0.2)]); box(g, X, Y, 22, 22, 4); g.fill(); g.fillStyle = '#fff'; star(g, X + 11, Y + 11, 5, 0); });
      // Tavla under hyllan
      const px = sx + sw / 2 - 48, py = sy + 46; if(py + 84 < fl - 92){ g.fillStyle = 'rgba(120,70,30,.2)'; g.fillRect(px + 4, py + 5, 96, 78); g.fillStyle = lin(g, px, py, px + 96, py + 78, ['#e6b070', '#9a6230']); box(g, px, py, 96, 78, 4); g.fill(); g.fillStyle = lin(g, 0, py + 8, 0, py + 70, ['#bfe8ff', '#eaf8ff']); g.fillRect(px + 8, py + 8, 80, 62); g.fillStyle = '#8ad070'; g.fillRect(px + 8, py + 52, 80, 18); g.lineCap = 'round'; ['#ee3b33', '#ff9a2e', '#ffd23f', '#43b55a', '#2f7be0'].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 4.2; g.beginPath(); g.arc(px + 48, py + 54, 33 - i * 4, Math.PI, 0); g.stroke(); }); } }
    // Girlang med lampor
    const F = ['#ff8a8a', '#ffd36b', '#8fd3ff', '#9be38a', '#c7a0ff', '#ffb27a'], yy = q => 4 + Math.sin((q % 1) * Math.PI) * 26, seg = W / Math.max(2, Math.round(W / 300)); g.strokeStyle = '#b98a5a'; g.lineWidth = 2.5; g.beginPath(); for(let x = 0; x <= W; x += 8) g.lineTo(x, yy(x / seg)); g.stroke(); for(let i = 0, x = 14; x < W - 10; x += 37, i++){ const y = yy((x + 12) / seg); g.fillStyle = lin(g, 0, y, 0, y + 30, [mix(F[i % 6], 0.2), mix(F[i % 6], -0.1)]); g.beginPath(); g.moveTo(x, yy(x / seg)); g.lineTo(x + 25, yy((x + 25) / seg)); g.lineTo(x + 12.5, y + 30); g.fill(); }
    // Krukväxt
    const vx = W - 52, vy = fl + 34; if(W > 640){ g.fillStyle = 'rgba(60,30,10,.25)'; oval(g, vx, vy + 2, 40, 8); g.fill(); g.lineCap = 'round'; for(let i = 0; i < 11; i++){ const a = -1.57 + (i - 5) * 0.23, l = 86 + R(i) * 34, ex = vx + Math.cos(a) * l, ey = vy - 46 + Math.sin(a) * l, c = R(i * 3) > 0.5 ? '#4fa653' : '#2f8445', nx = -Math.sin(a) * 13, ny = Math.cos(a) * 13; g.fillStyle = lin(g, vx, vy - 46, ex, ey, [mix(c, -0.25), mix(c, 0.2)]); g.beginPath(); g.moveTo(vx, vy - 42); g.quadraticCurveTo((vx + ex) / 2 + nx * 1.4, (vy - 46 + ey) / 2 + ny * 1.4, ex, ey); g.quadraticCurveTo((vx + ex) / 2 - nx, (vy - 46 + ey) / 2 - ny, vx, vy - 42); g.fill(); } g.fillStyle = lin(g, vx - 30, 0, vx + 30, 0, ['#ff9e7a', '#e2694a', '#a83f28']); g.fill(pth(`M${vx - 28} ${vy - 48} L${vx + 28} ${vy - 48} L${vx + 21} ${vy} L${vx - 21} ${vy} Z`)); box(g, vx - 32, vy - 54, 64, 12, 4); g.fill(); }
    // Leksakslåda
    if(W > 860){ const lx = Math.max(34, cx - 440), ly = fl + 6; g.fillStyle = 'rgba(60,30,10,.28)'; oval(g, lx + 62, ly + 42, 76, 10); g.fill(); [['#ff8ab0', 28, -34, 17], ['#ffd23f', 64, -40, 19], ['#6cc0f5', 98, -32, 15]].forEach(([c, a, b, r]) => { const q = g.createRadialGradient(lx + a - 5, ly + b - 6, 1, lx + a, ly + b, r); q.addColorStop(0, mix(c, 0.6)); q.addColorStop(0.6, c); q.addColorStop(1, mix(c, -0.3)); g.fillStyle = q; oval(g, lx + a, ly + b, r); g.fill(); }); g.fillStyle = lin(g, 0, ly - 34, 0, ly + 42, ['#6cb8ee', '#3a84c4']); box(g, lx, ly - 32, 124, 74, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(lx + 5, ly - 27, 114, 5); star(g, lx + 62, ly + 8, 19, 0); }
    // Mattan
    const ry = H - 62; [[262, 50, '#c94f5e'], [252, 46, '#ffe9c9'], [232, 41, '#ff8a8a'], [184, 32, '#ffd98a'], [146, 25, '#8fd0ea'], [92, 15, '#fff3dc']].forEach(([a, b, c], i) => { const q = Math.min(1, (W - 40) / 524); if(!i){ g.strokeStyle = '#fff0d8'; g.lineWidth = 3; for(let j = 0; j < 90; j++){ const u = j / 90 * 6.283; g.beginPath(); g.moveTo(cx + Math.cos(u) * a * q, ry + Math.sin(u) * b); g.lineTo(cx + Math.cos(u) * (a + 11) * q, ry + Math.sin(u) * (b + 6)); g.stroke(); } } g.fillStyle = lin(g, cx - a, 0, cx + a, 0, [mix(c, 0.12), c, mix(c, -0.1)]); oval(g, cx, ry, a * q, b); g.fill(); }); g.save(); oval(g, cx, ry, 262 * Math.min(1, (W - 40) / 524), 50); g.clip(); g.strokeStyle = 'rgba(80,30,30,.09)'; g.lineWidth = 2; for(let x = cx - 270; x < cx + 270; x += 6){ g.beginPath(); g.moveTo(x, ry - 52); g.lineTo(x + 4, ry + 52); g.stroke(); } g.restore();
    // Kvällston, eller natten
    if(!night){ if(tid === 'kvall' || tid === 'natt'){ g.fillStyle = tid === 'natt' ? 'rgba(60,40,90,.16)' : 'rgba(255,150,80,.08)'; g.fillRect(0, 0, W, H); } }
    else { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#626bb4'; g.fillRect(0, 0, W, H); g.restore(); utsikt(g, wx, wy, ww, wh, 'natt'); g.fillStyle = '#8c93bd'; g.fillRect(wx + ww / 2 - 4, wy, 8, wh); g.fillRect(wx, wy + wh * 0.46, ww, 8); g.fillStyle = lin(g, 0, fl, 0, H, ['rgba(170,190,255,.3)', 'rgba(170,190,255,.03)']); g.fill(pth(`M${wx + 30} ${fl} L${wx + ww + 30} ${fl} L${wx + ww + 150} ${H} L${wx + 90} ${H} Z`)); for(let i = 0, x = 14; x < W - 10; x += 37, i++){ const y = yy((x + 31) / seg) + 5; blob(g, x + 31, y, 26, hexRgb(F[(i + 2) % 6]).join(','), 0.75, 0.15); g.fillStyle = '#fffbe8'; oval(g, x + 31, y, 3.4); g.fill(); } }
  }

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big', RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const needsHere = NEEDS.filter(n => big || n.k !== 'bad');
    const store = opts.storage || {get(){ return null; }, set(){}};
    let P = null;
    try{ P = JSON.parse(store.get('djur') || 'null'); }catch(e){}
    if(!P || !P.stage) P = {stage: 'choose'};
    const save = () => { P.last = Date.now(); try{ store.set('djur', JSON.stringify(P)); }catch(e){} };

    if(!document.getElementById('hd-css')){ const s = document.createElement('style'); s.id = 'hd-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'hd';
    el.innerHTML = `<div class="hd-top"><div class="hd-title"></div><div class="hd-needs"></div></div>
      <div class="hd-room"><canvas class="hd-bg" aria-hidden="true"></canvas><canvas class="hd-bg nt" aria-hidden="true"></canvas><canvas class="hd-canvas" role="button" tabindex="0"></canvas><div class="hd-over"></div><div class="hd-msg" aria-live="polite"></div></div>
      <div class="hd-acts" role="group"></div>`;
    root.append(el);
    const $ = s => el.querySelector(s), roomEl = $('.hd-room'), cv = $('.hd-canvas'), g = cv.getContext('2d'), [bgD, bgN] = el.querySelectorAll('.hd-bg'), over = $('.hd-over'), acts = $('.hd-acts'), titleEl = $('.hd-title'), needsEl = $('.hd-needs');

    let ac = null;
    function tone(freqs, vol, type, gap){
      if(!opts.sound) return;
      try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        freqs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (gap || 0.09);
          o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.28); }); }catch(e){}
    }
    function say(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE'; u.rate = 1;
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };

    // ---------- Duken: 600 enheter hög, eller högre på stående skärm ----------
    let W = 900, H = 600, sc = 1, dpr = 1, bgKey = '', nKey = '', nOp = -1;
    const sprites = new Map();
    // Rummet ligger i två egna lager under djuret (dag och natt) och ritas bara när storleken eller tiden på dygnet ändras.
    const lay = (c, f) => { const q = Math.min(2, Math.max(1, dpr)) * sc; c.width = Math.round(W * q); c.height = Math.round(H * q); const G = c.getContext('2d'); G.scale(c.width / W, c.height / H); f(G); };
    // Färdigritad del: ritas en gång per storlek och återanvänds.
    function S(key, b, f, k){ let c = sprites.get(key); k = k || 1.5; if(!c){ c = document.createElement('canvas'); const q = Math.min(3, sc * dpr * k); c.width = Math.ceil(b[2] * q); c.height = Math.ceil(b[3] * q); const G = c.getContext('2d'); G.scale(c.width / b[2], c.height / b[3]); G.translate(-b[0], -b[1]); f(G); sprites.set(key, c); } g.drawImage(c, b[0], b[1], b[2], b[3]); }
    function resize(){
      const w = roomEl.clientWidth, h = roomEl.clientHeight; if(!w || !h) return; el.classList.toggle('low', h < 270); dpr = Math.min(1.75, window.devicePixelRatio || 1); const HH = Math.max(450, Math.min(600, 600 - (w / h - 1.9) * 215)), s = Math.min(h / HH, w / 540); layEggs(); if(cv.width === Math.round(w * dpr) && cv.height === Math.round(h * dpr) && s === sc) return;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); sc = s; W = w / s; H = h / s; sprites.clear(); bgKey = nKey = '';
    }
    function backs(){
      const t = tidNu(), k = t + W + H; if(k !== bgKey){ bgKey = k; lay(bgD, G => room(G, W, H, t, false)); }
      if(night > 0 && nKey !== bgKey){ nKey = bgKey; lay(bgN, G => room(G, W, H, t, true)); } const o = Math.round(night * 50) / 50; if(o !== nOp){ nOp = o; bgN.style.opacity = o; bgN.style.visibility = o ? 'visible' : 'hidden'; }
    }
    // Äggen på valskärmen: 3 i bredd, eller 6 i bredd när rummet är lågt.
    function layEggs(){ const eb = over.querySelector('.hd-eggs'); if(!eb) return; const w = roomEl.clientWidth, h = roomEl.clientHeight, f = n => Math.min((w - 24 - (n - 1) * 12) / n - 12, ((h - 96 - (6 / n - 1) * 14) / (6 / n) - 14) / 1.03, 200), n = f(6) > f(3) ? 6 : 3; eb.style.gridTemplateColumns = `repeat(${n},auto)`; eb.querySelectorAll('canvas').forEach(c => { c.style.width = Math.floor(f(n)) + 'px'; }); }
    // En liten bild av en sak till knappar, staplar och brickan med mat.
    function pic(k, size){ const c = document.createElement('canvas'), q = Math.min(3, (window.devicePixelRatio || 1) * 1.2); c.width = c.height = Math.round(size * q); c.style.width = c.style.height = size + 'px'; const G = c.getContext('2d'); G.scale(size * q / 108, size * q / 108); G.translate(54, 54); THING[k](G); c.setAttribute('aria-hidden', 'true'); return c; }

    // ---------- Läget på duken ----------
    let raf = 0, last = 0, clock = 0, fr = 0, chosen = '', night = 0, bed = 0, tub = 0, size = P.stage === 'big' ? 1.42 : 1.12, jump = 0, jumpV = 0, squash = 0, shakeT = 0, blink = 0, blinkT = 2, twitch = 0, twitchT = 3, arms = 0, look = [0, 0], point = null, pointT = 0, grow = 0;
    let eggWob = 0, hatch = 0, ball = null, food = null, fx = [], foam = [], thought = 0, tIcon = 'mat';
    const petY = () => H - 60 + bed * 26 - tub * 62, tgtSize = () => P.stage === 'big' ? 1.42 : 1.12;
    const mouthAt = () => [W / 2, petY() - jump - 100 * size];
    const spark = (x, y, n, sp) => { for(let i = 0; i < n; i++){ const a = i / n * 6.283 + Math.random() * 0.5, v = (sp || 160) * (0.5 + Math.random() * 0.7); fx.push({t: 'star', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0, T: 0.9 + Math.random() * 0.5, r: 6 + Math.random() * 7, a: Math.random() * 6}); } };
    const heart = n => { for(let i = 0; i < n; i++) fx.push({t: 'heart', x: W / 2 + (Math.random() - 0.5) * 150 * size, y: petY() - (120 + Math.random() * 60) * size, vx: (Math.random() - 0.5) * 30, vy: -60 - Math.random() * 40, life: -i * 0.09, T: 1.2, r: 9 + Math.random() * 6}); };

    function step(dt){
      clock += dt; const ez = (a, b, k) => Math.abs(b - a) < 0.002 ? b : a + (b - a) * Math.min(1, dt * k);
      night = ez(night, sleeping ? 1 : 0, 3.2); bed = ez(bed, sleeping ? 1 : 0, 5); tub = ez(tub, mode === 'bad' ? 1 : 0, 5); size = ez(size, tgtSize(), 3); squash = ez(squash, 0, 9);
      if(jump > 0 || jumpV > 0){ jumpV -= 1500 * dt; jump += jumpV * dt; if(jump <= 0){ jump = 0; jumpV = 0; squash = 1; } }
      if(shakeT > 0) shakeT -= dt; blinkT -= dt; if(blinkT < 0){ blink = 1; blinkT = 2 + Math.random() * 3.5; } blink = Math.max(0, blink - dt * 7); twitchT -= dt; if(twitchT < 0){ twitch = 1; twitchT = 3 + Math.random() * 5; } twitch = Math.max(0, twitch - dt * 2.5);
      const F = face(); arms = ez(arms, jump > 4 || F.mouth === 'open' && F.eyes === 'happy' ? 1 : F.mouth === 'open' ? 0.35 : 0, 12);
      if(pointT > 0) pointT -= dt; const t = food ? [food.x, food.y] : ball ? [ball.x, ball.y] : pointT > 0 && point ? point : null, m = [W / 2, petY() - 132 * size - jump]; const lx = t ? Math.max(-1, Math.min(1, (t[0] - m[0]) / 190)) : Math.sin(clock * 0.5) * Math.sin(clock * 0.23) * 0.9, ly = t ? Math.max(-1, Math.min(1, (t[1] - m[1]) / 170)) : Math.sin(clock * 0.37) * 0.25; look = [ez(look[0], lx, 7), ez(look[1], ly, 7)];
      if(eggWob > 0) eggWob -= dt; if(hatch > 0) hatch += dt;
      if(food){ food.k = Math.min(1, food.k + dt / 0.7); const e = food.k * food.k * (3 - 2 * food.k), q = mouthAt(); food.x = food.x0 + (q[0] - food.x0) * e; food.y = food.y0 + (q[1] - food.y0) * e - Math.sin(e * Math.PI) * 70; if(food.k >= 1){ const z = food; food = null; z.done(); } }
      if(ball){ const b = ball, gy = H - 74; if(b.fly){ b.k = Math.min(1, b.k + dt / b.T); const q = b.k; b.x = b.x0 + (b.x1 - b.x0) * q; b.y = b.y0 + (b.y1 - b.y0) * q - Math.sin(q * Math.PI) * b.h; b.a += dt * 7 * b.dir; if(q >= 1){ const n = b.next; b.fly = false; n(); } } else { b.vy += 1500 * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.a += b.vx * dt / 42; if(b.y > gy){ b.y = gy; b.vy = Math.abs(b.vy) > 90 ? -b.vy * 0.58 : 0; b.vx *= 0.7; if(!b.vy && Math.abs(b.vx) < 8) b.vx = 0; } b.x = Math.max(60, Math.min(W - 60, b.x)); } }
      fx.forEach(p => { p.life += dt; if(p.life < 0) return; p.x += p.vx * dt; p.y += p.vy * dt; if(p.t === 'crumb' || p.t === 'shell') p.vy += 700 * dt; if(p.t === 'star') p.vy += 160 * dt; if(p.t === 'bub') p.x += Math.sin(p.life * 5 + p.r) * 14 * dt; if(p.a != null) p.a += dt * 2; }); fx = fx.filter(p => p.life < p.T);
      const low = P.needs && !sleeping && !mode ? needsHere.filter(n => P.needs[n.k] < 40).sort((a, b) => P.needs[a.k] - P.needs[b.k])[0] : null; if(low) tIcon = low.k; thought = ez(thought, low && P.name ? 1 : 0, 6); if(mode !== 'bad' && foam.length && Math.random() < 0.3){ const f = foam.pop(); fx.push({t: 'bub', x: W / 2 + f.x * size, y: petY() + f.y * size, vx: 0, vy: -50, life: 0, T: 1.2, r: f.r}); }
    }
    function draw(){
      const q = sc * dpr; backs(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, cv.width, cv.height); g.setTransform(q, 0, 0, q, 0, 0); const cx = W / 2;
      if(P.stage === 'choose') return;
      if(P.stage === 'egg'){ drawEgg(cx); drawFx(); return; }
      const y = petY(), bw = 0.84 * size;
      if(bed > 0.01){ g.save(); g.globalAlpha = Math.min(1, bed * 1.4); g.translate(cx, H - 84 + (1 - bed) * 80); g.scale(bw, bw); S('bb', [-190, -104, 380, 180], bedBack); g.restore(); }
      if(tub > 0.01){ g.save(); g.globalAlpha = Math.min(1, tub * 1.4); g.translate(cx, y - 34 * size + (1 - tub) * 70); g.scale(size * 0.82, size * 0.82); S('tb', [-170, -90, 340, 124], tubBack); g.restore(); }
      if(P.stage === 'name'){ g.save(); g.translate(cx, H - 74); g.scale(1.15, 1.15); S('n0', [-140, -50, 280, 100], G => nest(G, 0)); g.restore(); }
      if(bed < 0.5 && tub < 0.5 && P.stage !== 'name'){ g.fillStyle = `rgba(50,20,30,${0.28 * (1 - jump / 500)})`; oval(g, cx, H - 58, 62 * size * (1 - jump / 420), 11 * size * (1 - jump / 420)); g.fill(); }
      const F = face(), sl = sleeping || bed > 0.5, br = RM ? 0 : Math.sin(clock * (sl ? 1.5 : 2.1)), pop = P.stage === 'name' ? Math.min(1, hatch * 2.4) : 1, sq = squash * 0.12 - (jump > 0 ? 0.05 : 0);
      g.save(); g.translate(cx, (P.stage === 'name' ? H - 74 : y) - jump); g.rotate(shakeT > 0 ? Math.sin(shakeT * 26) * 0.1 : 0); g.scale(size * (1 + sq) * pop, size * (1 - sq) * pop);
      drawPet(g, S, P.color, {eyes: F.eyes, mouth: F.mouth, sad: F.mouth === 'sad', look, blink, breath: br, tilt: sl ? bed * 0.13 : Math.sin(clock * 0.8) * 0.025 + look[0] * 0.05, headY: sl ? 10 * bed : -look[1] * -2, headX: sl ? 4 * bed : look[0] * 3, arms, tailA: Math.sin(clock * (F.eyes === 'happy' ? 11 : 1.9)) * (sl ? 0.03 : 0.14), earA: Math.sin(twitch * 12) * twitch * 0.18 + (jump > 0 ? -0.15 : 0), star: P.stage === 'big', bed: bed > 0.5, t: clock});
      if(big && P.needs){ const d = Math.max(0, Math.min(1, (62 - P.needs.bad) / 45)); if(d > 0) S0(d); }
      foam.forEach(f => { g.save(); g.translate(f.x, f.y); g.scale(f.r / 20, f.r / 20); S('fo', [-22, -22, 44, 44], foamPart); g.restore(); }); g.restore();
      if(P.stage === 'name'){ g.save(); g.translate(cx, H - 74); g.scale(1.15, 1.15); S('n1', [-140, -50, 280, 100], G => nest(G, 1)); g.restore(); [[-1, -0.5], [1, 0.4]].forEach(([s, a]) => { g.save(); g.translate(cx + s * Math.min(200, W * 0.36), H - 56); g.rotate(a); g.scale(0.8, 0.8); S('eg' + s, [-80, -110, 160, 190], G => egg(G, P.color, 3, 0, s), 1); g.restore(); }); }
      if(tub > 0.01){ g.save(); g.globalAlpha = Math.min(1, tub * 1.4); g.translate(cx, y - 34 * size + (1 - tub) * 70); g.scale(size * 0.82, size * 0.82); for(let i = 0; i < 13; i++){ const a = i / 12, X = -136 + a * 272; g.save(); g.translate(X, 8 + Math.sin(a * Math.PI) * 12 + Math.sin(clock * 2 + i) * 1.6); const z = 0.75 + hash(i) * 0.6; g.scale(z, z); S('fo', [-22, -22, 44, 44], foamPart); g.restore(); } S('tf', [-172, -14, 344, 150], tubFront); g.save(); g.translate(-108 + Math.sin(clock * 0.7) * 6, 2 + Math.sin(clock * 2) * 2); g.rotate(Math.sin(clock * 1.7) * 0.08); S('du', [-34, -32, 62, 52], duck); g.restore(); g.restore(); }
      if(bed > 0.01){ g.save(); g.globalAlpha = Math.min(1, bed * 1.4); g.translate(cx, H - 84 + (1 - bed) * 80); g.scale(bw, bw); g.save(); g.translate(0, 0); g.scale(1, 1 + br * 0.018); S('bf', [-176, -50, 352, 122], bedFront); g.restore(); g.restore(); }
      if(night > 0.01){ g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(22,26,84,${0.3 * night})`; g.fillRect(cx - 300, y - 400, 600, 480); blob(g, cx, y - 110 * size, 210 * size, '255,205,130', 0.2 * night, 0.1); g.globalCompositeOperation = 'source-over'; }
      if(ball){ const b = ball, h = Math.max(0, H - 74 - b.y); g.fillStyle = `rgba(50,20,30,${0.28 * Math.max(0.2, 1 - h / 500)})`; oval(g, b.x, H - 32, 36 * Math.max(0.4, 1 - h / 700), 8); g.fill(); g.save(); g.translate(b.x, b.y); g.save(); g.rotate(b.a); S('bo', [-46, -46, 92, 92], THING.ball); g.restore(); S('bs', [-46, -46, 92, 92], THING.shine); g.restore(); if(!b.fly && !b.vy && b.wait > 1.2){ g.strokeStyle = `rgba(255,255,255,${0.5 + Math.sin(clock * 5) * 0.4})`; g.lineWidth = 5; oval(g, b.x, b.y, 54 + Math.sin(clock * 5) * 4); g.stroke(); } }
      if(food){ g.save(); g.translate(food.x, food.y); const z = 1 - food.k * 0.45; g.scale(z, z); g.rotate(food.k * 1.2); S('m' + food.e, [-54, -54, 108, 108], THING[food.e]); g.restore(); }
      if(thought > 0.02) bubble(cx, y); drawFx();
    }
    const DIRT = [[-26, -58, 11], [22, -34, 13], [-12, -26, 8], [36, -62, 7], [-46, -140, 10], [38, -158, 9], [14, -166, 6], [50, -118, 7]];
    function S0(d){ DIRT.forEach(([x, y, r], i) => { g.save(); g.translate(x, y); g.rotate(i); g.scale(r / 14, r / 14); g.globalAlpha = Math.min(1, d * 1.3 - i * 0.04) * 0.85; if(g.globalAlpha > 0.02) S('di', [-24, -24, 48, 48], G => { G.fillStyle = '#8f6238'; [[0, 0, 13], [9, 6, 8], [-9, 5, 8], [6, -8, 7], [-7, -8, 7], [18, -5, 3], [-17, -4, 2.5], [2, 18, 3]].forEach(q => { oval(G, q[0], q[1], q[2]); G.fill(); }); G.fillStyle = 'rgba(70,40,16,.3)'; oval(G, 3, 4, 10, 8); G.fill(); G.fillStyle = 'rgba(255,225,190,.35)'; oval(G, -5, -6, 5, 3, -0.5); G.fill(); }); g.restore(); }); g.globalAlpha = 1; }
    function foamPart(G){ [[-9, 5, 11], [8, 6, 12], [0, -7, 12], [-13, -5, 7], [13, -6, 7]].forEach(([x, y, r]) => { const b = G.createRadialGradient(x - r * 0.35, y - r * 0.4, 0, x, y, r); b.addColorStop(0, '#ffffff'); b.addColorStop(0.75, '#f2faff'); b.addColorStop(1, '#bfe0f5'); G.fillStyle = b; oval(G, x, y, r); G.fill(); }); }
    function bubble(cx, y){ const x = Math.min(W - 78, cx + 118 * size), Y = y - 196 * size + Math.sin(clock * 1.8) * 4; g.save(); g.globalAlpha = Math.min(1, thought); g.fillStyle = '#fff'; g.strokeStyle = 'rgba(80,90,130,.3)'; g.lineWidth = 3; [[cx + 72 * size, y - 150 * size, 7], [cx + 86 * size, y - 162 * size, 11]].forEach(q => { oval(g, q[0], q[1], q[2]); g.stroke(); g.fill(); }); g.translate(x, Y); g.scale(thought, thought); const c = [[-34, 8, 30], [30, 10, 32], [-16, -20, 34], [22, -18, 32], [0, 18, 36]]; c.forEach(q => { oval(g, q[0], q[1], q[2]); g.stroke(); }); c.forEach(q => { oval(g, q[0], q[1], q[2]); g.fill(); }); g.scale(0.68, 0.68); S('m' + tIcon, [-54, -54, 108, 108], THING[tIcon]); g.restore(); }
    function drawEgg(cx){ const y = H - 74, t = P.taps || 0, wob = eggWob > 0 ? Math.sin(eggWob * 30) * 0.16 * (eggWob / 0.45) : Math.sin(clock * 1.6) * 0.02 + (t ? Math.sin(clock * 9) * 0.012 * t : 0); g.save(); g.translate(cx, y); g.scale(1.6, 1.6); if(t) blob(g, 0, -60, 120 + Math.sin(clock * 4) * 6, '255,232,140', 0.16 * t, 0.15); S('n0', [-140, -50, 280, 100], G => nest(G, 0));
      if(!hatch){ g.save(); g.translate(0, 8); g.rotate(wob); g.translate(0, -66); S('eg' + Math.min(3, t), [-80, -110, 160, 190], G => egg(G, P.color, Math.min(3, t), t / 3), 1.7); g.restore(); }
      S('n1', [-140, -50, 280, 100], G => nest(G, 1)); g.restore(); }
    function drawFx(){ fx.forEach(p => { if(p.life < 0) return; const k = p.life / p.T, a = Math.min(1, (1 - k) * 2.2); g.save(); g.globalAlpha = a; g.translate(p.x, p.y);
      if(p.t === 'star'){ const z = p.r / 10; g.scale(z, z); g.rotate(p.a); S('st', [-14, -14, 28, 28], G => star(G, 0, 0, 10, 0)); }
      else if(p.t === 'heart'){ const r = p.r * Math.min(1, p.life * 6); g.fillStyle = '#ff5f86'; g.beginPath(); g.moveTo(0, r); g.bezierCurveTo(-r * 1.8, -r * 0.2, -r * 0.8, -r * 1.4, 0, -r * 0.4); g.bezierCurveTo(r * 0.8, -r * 1.4, r * 1.8, -r * 0.2, 0, r); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; oval(g, -r * 0.5, -r * 0.45, r * 0.22, r * 0.16, -0.6); g.fill(); }
      else if(p.t === 'bub'){ const z = p.r / 20; g.scale(z, z); S('bu', [-22, -22, 44, 44], G => { const b = G.createRadialGradient(-5, -6, 2, 0, 0, 20); b.addColorStop(0, 'rgba(255,255,255,.5)'); b.addColorStop(0.7, 'rgba(170,220,255,.28)'); b.addColorStop(0.92, 'rgba(210,170,255,.6)'); b.addColorStop(1, 'rgba(255,255,255,.95)'); G.fillStyle = b; oval(G, 0, 0, 20); G.fill(); G.fillStyle = '#fff'; oval(G, -8, -9, 4.5, 3, -0.7); G.fill(); }); }
      else if(p.t === 'z'){ g.globalAlpha = Math.min(1, p.life * 3) * a; g.rotate(Math.sin(p.life * 3) * 0.15); g.font = `900 ${Math.round(24 + k * 26)}px inherit, system-ui, sans-serif`; g.font = `900 ${Math.round(24 + k * 26)}px system-ui, sans-serif`; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = '#4f6cd0'; g.lineJoin = 'round'; g.strokeText('Z', 0, 0); g.fillStyle = '#fff'; g.fillText('Z', 0, 0); }
      else if(p.t === 'shell'){ g.rotate(p.a * p.s); g.scale(1.6, 1.6); S('eg' + p.s, [-80, -110, 160, 190], G => egg(G, P.color, 3, 0, p.s), 1); }
      else { g.fillStyle = p.c; oval(g, 0, 0, p.r); g.fill(); } g.restore(); }); g.globalAlpha = 1; }
    function loop(t){
      raf = requestAnimationFrame(loop); const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t; if(!sc) return; step(dt); if(ball) ball.wait = ball.fly || ball.vy ? 0 : (ball.wait || 0) + dt; fr++;
      // När inget särskilt händer räcker varannan bildruta; på äggvalet ritas bilden bara när något har ändrats.
      if(P.stage === 'choose'){ const k = W + '/' + H + tidNu(); if(k !== chosen){ chosen = k; draw(); } return; }
      const busy = fx.length || food || ball && (ball.fly || ball.vy) || jump > 0 || squash > 0.02 || shakeT > 0 || eggWob > 0 || hatch > 0 && hatch < 1.2 || tub > 0 && tub < 1 || bed > 0 && bed < 1 || size !== tgtSize(); if(busy && !(sleeping && bed === 1) || fr % 2 === 0) draw();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(resize) : null;

    // ---------- Välj ägg, kläck, namnge ----------
    function showChoose(){
      titleEl.textContent = 'Husdjuret'; needsEl.innerHTML = ''; acts.innerHTML = ''; cv.tabIndex = -1; cv.setAttribute('aria-label', 'Rummet');
      over.innerHTML = '<div class="hd-pick"><div class="big">Välj ett ägg!</div><div class="hd-eggs" role="group" aria-label="Ägg"></div></div>';
      const eb = over.querySelector('.hd-eggs');
      EGGS.forEach((c, i) => { const b = document.createElement('button'), k = document.createElement('canvas'); b.type = 'button'; b.setAttribute('aria-label', 'Ägg ' + (i + 1)); k.width = 320; k.height = 330; const G = k.getContext('2d'); G.scale(320 / 240, 320 / 240); G.translate(120, 194); G.save(); G.scale(0.95, 0.95); nest(G, 0); G.restore(); G.save(); G.translate(0, -66); G.rotate((i % 2 ? 1 : -1) * 0.05); G.scale(1.06, 1.06); egg(G, c, 0, 0); G.restore(); G.scale(0.95, 0.95); nest(G, 1); b.append(k);
        b.addEventListener('click', () => { P = {stage: 'egg', color: c, taps: 0}; save(); tone([523, 659]); showEgg(); }); eb.append(b); }); layEggs();
      say('Välj ett ägg!');
    }
    function showEgg(){
      titleEl.textContent = 'Husdjuret'; needsEl.innerHTML = ''; acts.innerHTML = ''; over.innerHTML = '<div class="hd-pick up"><div class="big">Knacka på ägget!</div></div>'; cv.tabIndex = 0; cv.setAttribute('aria-label', 'Knacka på ägget'); hatch = 0; sprites.clear();
    }
    function knock(){
      if(hatch) return; P.taps = (P.taps || 0) + 1; save(); eggWob = 0.45; tone([300 + P.taps * 80], 0.12, 'square'); const x = W / 2, y = H - 74 - 95;
      for(let i = 0; i < 7; i++) fx.push({t: 'crumb', c: mix(P.color, Math.random() * 0.6), x: x + (Math.random() - 0.5) * 90, y: y - 10, vx: (Math.random() - 0.5) * 260, vy: -120 - Math.random() * 160, life: 0, T: 0.7, r: 3 + Math.random() * 4});
      if(P.taps >= 4){ tone([523, 659, 784, 1047], 0.12); P.stage = 'name'; save(); hatch = 0.01; size = 1.12; fx.push({t: 'shell', s: -1, x, y, vx: -170, vy: -420, life: 0, T: 1.1, a: 0}, {t: 'shell', s: 1, x, y: y + 10, vx: 170, vy: -260, life: 0, T: 1.1, a: 0}); spark(x, y, 18, 260); showName(); }
    }
    function showName(){
      titleEl.textContent = 'Husdjuret'; needsEl.innerHTML = ''; if(!hatch) hatch = 1; faceOverride = {eyes: 'open', mouth: 'open'}; cv.setAttribute('aria-label', 'Djuret');
      over.innerHTML = '<div class="hd-pick up"><div class="big">Vad ska djuret heta?</div></div>'; acts.innerHTML = '<div class="hd-names" role="group" aria-label="Namn"></div>';
      say('Hej! Vad ska jag heta?'); const nb = acts.querySelector('.hd-names');
      NAMES.forEach(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n;
        b.addEventListener('click', () => { P = {stage: 'baby', color: P.color, name: n, care: 0, needs: {mat: 60, lek: 70, somn: 80, bad: 80}}; faceOverride = null; save(); say(n + '!'); tone([659, 784, 1047]); showRoom(); hop(420); heart(5); }); nb.append(b); });
    }

    // ---------- Rummet ----------
    let sleeping = false, mode = null, sleepTimer = null, decayTimer = null, faceOverride = null, happyCalled = false;
    function decay(){
      const now = Date.now(), hours = Math.min(24, Math.max(0, (now - (P.last || now)) / 3600000));
      const evening = new Date().getHours() >= 19, k = big ? 1 : 0.6;
      needsHere.forEach(n => { const r = DECAY[n.k] * k * (n.k === 'somn' && evening ? 1.8 : 1); P.needs[n.k] = Math.max(5, P.needs[n.k] - r * hours); });
      if(!sleeping) save(); else P.last = now;
    }
    function face(){
      if(faceOverride) return faceOverride;
      if(sleeping) return {eyes: 'closed', mouth: 'flat'};
      if(!P.needs) return {eyes: 'open', mouth: 'smile'};
      const v = needsHere.map(n => P.needs[n.k]), avg = v.reduce((a, b) => a + b, 0) / v.length;
      return avg >= 65 ? {eyes: 'open', mouth: 'smile'} : avg >= 40 ? {eyes: 'open', mouth: 'flat'} : {eyes: 'open', mouth: 'sad'};
    }
    function showRoom(){
      titleEl.textContent = P.name; over.innerHTML = ''; acts.innerHTML = ''; acts.setAttribute('aria-label', 'Ta hand om djuret'); cv.tabIndex = 0; cv.setAttribute('aria-label', 'Klappa ' + P.name);
      needsEl.innerHTML = ''; needsHere.forEach(n => { const d = document.createElement('div'); d.className = 'hd-need'; d.dataset.k = n.k; d.title = n.name; d.setAttribute('role', 'img'); d.append(pic(n.k, 30)); d.insertAdjacentHTML('beforeend', '<div class="hd-bar"><i></i></div>'); needsEl.append(d); });
      [{k: 'mat', t: 'Mata'}, {k: 'lek', t: 'Leka'}, {k: 'somn', t: 'Sova'}, {k: 'bad', t: 'Bada'}].filter(a => big || a.k !== 'bad').forEach(a => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'hd-act'; b.dataset.k = a.k; b.setAttribute('aria-pressed', 'false'); b.append(pic(a.k, 42), a.t); b.addEventListener('click', () => setMode(a.k)); acts.append(b);
      });
      decay(); paint();
      clearInterval(decayTimer); decayTimer = setInterval(() => { decay(); paint(); }, 20000);
    }
    function paint(){
      if(!P.needs) return;
      needsHere.forEach(n => { const d = needsEl.querySelector(`[data-k="${n.k}"]`); if(!d) return; const v = P.needs[n.k], i = d.querySelector('i'); i.style.width = v + '%'; i.className = v >= 60 ? 'ok' : v >= 35 ? 'mid' : 'low'; d.setAttribute('aria-label', `${n.name}: ${Math.round(v)} %`); });
      if(!happyCalled && needsHere.every(n => P.needs[n.k] >= 80)){ happyCalled = true; msg(P.name + ' är jättenöjd!', 1800); heart(9); if(typeof opts.onFinish === 'function') opts.onFinish(); }
    }
    let msgTimer = null;
    function msg(t, ms){ const m = $('.hd-msg'); if(!m) return; m.textContent = t; m.classList.add('on'); clearTimeout(msgTimer); msgTimer = later(() => m.classList.remove('on'), ms || 1500); }
    function bump(k, v){ P.needs[k] = Math.max(5, Math.min(100, P.needs[k] + v)); }
    function cared(){
      P.care = (P.care || 0) + 1;
      if(P.stage === 'baby' && P.care >= GROW_AT){
        P.stage = 'big'; save(); paint(); tone([523, 659, 784, 1047, 1319], 0.12); spark(W / 2, petY() - 130, 26, 300);
        later(() => { msg(P.name + ' har vuxit! 🎉', 2600); say(P.name + ' har vuxit!'); }, 300);
        if(typeof opts.onFinish === 'function') opts.onFinish();
      }else save();
    }
    function hop(v){ if(RM || tub > 0.3 || bed > 0.3){ squash = 1; return; } if(jump <= 0){ jump = 0.1; jumpV = v || 480; } }
    function clearMode(){ over.innerHTML = ''; ball = null; if(sleeping) wake(); mode = null; acts.querySelectorAll('.hd-act').forEach(b => b.setAttribute('aria-pressed', 'false')); }
    function setMode(k){
      const was = mode; clearMode(); if(was === k){ paint(); return; }
      mode = k; acts.querySelector(`.hd-act[data-k="${k}"]`).setAttribute('aria-pressed', 'true');
      if(k === 'mat') showFood();
      if(k === 'lek') ball = {x: W / 2 + (Math.random() < 0.5 ? -1 : 1) * Math.min(230, W * 0.34), y: 60, vx: 0, vy: 0, a: 0, fly: false, wait: 0};
      if(k === 'somn') sleep();
      if(k === 'bad'){ foam = []; msg('Gnugga på ' + P.name + '!', 1500); }
      paint();
    }
    // Mata: välj mat, som flyger till munnen.
    function showFood(){
      const tray = document.createElement('div'); tray.className = 'hd-tray';
      [['apple', 'äpple', 30, 0], ['carrot', 'morot', 30, 0], ['banana', 'banan', 30, 0], ['cookie', 'kaka', 20, 6]].forEach(([e, t, mat, lek]) => {
        const b = document.createElement('button'); b.type = 'button'; b.append(pic(e, 62)); b.setAttribute('aria-label', 'Ge ' + t);
        b.addEventListener('click', () => feed(b, e, mat, lek)); tray.append(b);
      });
      over.append(tray);
    }
    let eating = false;
    function feed(btn, e, mat, lek){
      if(eating) return;
      if(P.needs.mat >= 95){ shakeT = 0.5; faceOverride = {eyes: 'open', mouth: 'flat'}; msg('Jag är mätt!'); say('Jag är mätt!'); later(() => { faceOverride = null; }, 900); return; }
      const r = roomEl.getBoundingClientRect(), b = btn.getBoundingClientRect(), z = sc * r.width / (roomEl.clientWidth || r.width), x = (b.left + b.width / 2 - r.left) / z, y = (b.top + b.height / 2 - r.top) / z; eating = true; faceOverride = {eyes: 'open', mouth: 'open'};
      food = {e, x0: x, y0: y, x, y, k: 0, done(){ let n = 0; const cs = {apple: ['#ee3b33', '#fff3c4'], carrot: ['#ff8a1f', '#ffb45e'], banana: ['#ffd52e', '#fff6c0'], cookie: ['#c98a40', '#4a2616']}[e];
        const chew = () => { faceOverride = {eyes: 'happy', mouth: n % 2 ? 'open' : 'chew'}; tone([220 + n * 20], 0.06, 'triangle'); const q = mouthAt(); for(let i = 0; i < 4; i++) fx.push({t: 'crumb', c: cs[i % 2], x: q[0] + (Math.random() - 0.5) * 30, y: q[1] + 6, vx: (Math.random() - 0.5) * 190, vy: -60 - Math.random() * 120, life: 0, T: 0.6, r: 2.5 + Math.random() * 3}); if(++n < 6) later(chew, 160); else { eating = false; faceOverride = null; bump('mat', mat); bump('lek', lek); cared(); paint(); heart(3); tone([659, 880]); } };
        chew(); }};
    }
    // Leka: tryck på bollen så flyger den till djuret, som hoppar och nickar iväg den.
    function throwBall(){
      const b = ball; if(!b || b.fly) return; const s = b.x < W / 2 ? 1 : -1, tx = W / 2 + s * Math.min(230, W * 0.34) * (0.75 + Math.random() * 0.3), top = petY() - 215 * size;
      Object.assign(b, {fly: true, k: 0, T: 0.42, x0: b.x, y0: b.y, x1: W / 2, y1: Math.max(48, top - 80), h: 40, dir: s, next(){ squash = 0; tone([523, 784], 0.1); spark(b.x, b.y + 36, 7, 130); Object.assign(b, {fly: true, k: 0, T: 0.55, x0: b.x, y0: b.y, x1: tx, y1: H - 150, h: 60, next(){ b.vy = 420; b.vx = s * 40; }}); }});
      later(() => hop(520), RM ? 0 : 120); faceOverride = {eyes: 'happy', mouth: 'open'}; bump('lek', 12); bump('somn', -2); cared(); paint(); later(() => { faceOverride = null; }, 850);
    }
    // Sova: rummet blir mörkt, djuret kryper ned i korgen och sömnen fylls på.
    function sleep(){
      sleeping = true; paint(); say('God natt, ' + P.name); tone([392, 330, 262], 0.07, 'sine', 0.35);
      clearInterval(sleepTimer);
      sleepTimer = setInterval(() => {
        bump('somn', 5); paint(); fx.push({t: 'z', x: W / 2 + 62 * size, y: petY() - 165 * size, vx: 24, vy: -44, life: 0, T: 2.5});
        if(P.needs.somn >= 100){ cared(); setMode('somn'); msg(P.name + ' är utvilad!'); }
      }, 1000);
    }
    function wake(){ sleeping = false; clearInterval(sleepTimer); hop(300); }
    // Bada: gnugga på djuret så kommer skum och bubblor.
    let lastScrub = 0;
    function scrub(x, y){
      const now = performance.now(); if(now - lastScrub < 90) return; lastScrub = now;
      fx.push({t: 'bub', x, y, vx: Math.random() * 60 - 30, vy: -70 - Math.random() * 50, life: 0, T: 1.6, r: 9 + Math.random() * 14}); const fxx = (x - W / 2) / size, fy = (y - petY()) / size; if(foam.length < 34 && fy < -60) foam.push({x: fxx + (Math.random() - 0.5) * 12, y: fy + (Math.random() - 0.5) * 12, r: 9 + Math.random() * 9});
      const before = P.needs.bad; bump('bad', 3); tone([600 + Math.random() * 400], 0.04);
      if(before < 100 && P.needs.bad >= 100){ cared(); msg('Ren och fin!'); say('Ren och fin!'); foam.splice(0).forEach(f => fx.push({t: 'bub', x: W / 2 + f.x * size, y: petY() + f.y * size, vx: Math.random() * 80 - 40, vy: -80 - Math.random() * 60, life: 0, T: 1.4, r: f.r})); spark(W / 2, petY() - 130 * size, 16, 220); faceOverride = {eyes: 'happy', mouth: 'smile'}; later(() => { faceOverride = null; }, 1200); }
      paint();
    }
    // Klappa: ett tryck på djuret när inget annat pågår.
    function pat(){ if(sleeping || eating) return; hop(); faceOverride = {eyes: 'happy', mouth: 'open'}; tone([784, 988], 0.08); heart(4); bump('lek', 3); save(); paint(); later(() => { faceOverride = null; }, 600); }
    const pos = e => { const r = cv.getBoundingClientRect(), z = sc * r.width / (cv.clientWidth || r.width); return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; };
    const onPet = (x, y) => { const Y = petY() - 100 * size; return Math.pow((x - W / 2) / (92 * size), 2) + Math.pow((y - Y) / (118 * size), 2) < 1; };
    let held = null;
    cv.addEventListener('pointerdown', e => {
      const [x, y] = pos(e); point = [x, y]; pointT = 2; if(P.stage === 'egg'){ if(Math.hypot(x - W / 2, y - (H - 180)) < 190) knock(); return; } if(!P.needs) return;
      if(mode === 'bad'){ held = e.pointerId; try{ cv.setPointerCapture(e.pointerId); }catch(q){} if(onPet(x, y)) scrub(x, y); return; }
      if(ball && Math.hypot(x - ball.x, y - ball.y) < 82){ throwBall(); return; } if(onPet(x, y)) pat();
    });
    cv.addEventListener('pointermove', e => { const [x, y] = pos(e); point = [x, y]; pointT = 1.5; if(mode === 'bad' && held === e.pointerId && onPet(x, y)) scrub(x, y); });
    ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, e => { if(held === e.pointerId) held = null; }));
    cv.addEventListener('contextmenu', e => e.preventDefault());
    cv.addEventListener('keydown', e => { if(e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if(P.stage === 'egg') knock(); else if(P.needs){ if(ball) throwBall(); else if(mode === 'bad') scrub(W / 2 + (Math.random() - 0.5) * 90, petY() - (80 + Math.random() * 90) * size); else pat(); } });

    if(P.stage === 'choose') showChoose(); else if(P.stage === 'egg') showEgg(); else if(P.stage === 'name') showName(); else showRoom();
    resize(); if(ro) ro.observe(roomEl); else window.addEventListener('resize', resize); raf = requestAnimationFrame(loop);

    return {
      stop(){ cancelAnimationFrame(raf); if(ro) ro.disconnect(); else window.removeEventListener('resize', resize); timers.forEach(clearTimeout); clearInterval(sleepTimer); clearInterval(decayTimer); if(P.needs){ P.last = Date.now(); try{ store.set('djur', JSON.stringify(P)); }catch(e){} }
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {st: () => ({P, mode, sleeping, size, jump, ball: ball && [ball.x * sc, ball.y * sc, ball.fly], pet: [W / 2 * sc, (petY() - 110 * size) * sc], egg: [W / 2 * sc, (H - 180) * sc], sc, W, H}), set(o){ Object.assign(P, o); paint(); }}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'husdjuret', title: 'Husdjuret', icon: '🐣',
    about: 'Välj ett ägg, knacka tills det kläcks och ge djuret ett namn. I varje ägg bor ett eget djur. Mata, lek, natta och (på stor nivå) bada det. Djuret dör aldrig och blir aldrig sjukt, växer när man tar hand om det och sparas mellan resorna.',
    start
  });
})();

/* Tågbanan – lägg rälsbitar i luckorna så att tåget kommer från stationen till slutstationen. Tåget kör med så
   långt rälsen räcker och väntar vid nästa lucka. Djur väntar vid hållplatser och hoppar på, tåget åker genom
   tunnlar, över broar och förbi bommar, och varje klarad bana ger en ny vagn. När rälsen är klar styr barnet
   farten. Liten nivå: 5 × 3 rutor och 2–3 luckor. Stor nivå: 7 × 5 rutor och 4–6 luckor. Banorna slumpas med
   fast frö per nummer. Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.tb{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.tb-top{display:flex;align-items:center;gap:12px;min-height:44px;flex-wrap:wrap}
.tb-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.tb-num{font-weight:800;font-size:1.1rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.tb-btn{border:0;border-radius:999px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:5px 14px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.tb-area{flex:1;min-height:0;position:relative;border-radius:20px;overflow:hidden;background:#86c25a}
.tb-area canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:pointer}
.tb-note{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#fff;color:#1D2842;font-weight:800;font-size:1.1rem;border-radius:14px;padding:8px 16px;box-shadow:0 4px 12px rgba(0,0,0,.2);opacity:0;transition:opacity .25s;pointer-events:none;text-align:center;max-width:90%}
.tb-note.on{opacity:1}
.tb-ctrl{display:flex;align-items:center;justify-content:center;gap:14px}
.tb-speed{flex:1;max-width:520px;display:flex;align-items:center;gap:10px;font-size:1.9rem;background:var(--card,#fff);border-radius:20px;padding:4px 16px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.tb-speed input{flex:1;min-width:80px;height:52px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer;touch-action:none}
.tb-speed input::-webkit-slider-runnable-track{height:16px;border-radius:8px;background:linear-gradient(90deg,#8fd46a,#f5c02e 60%,#e8473c);box-shadow:inset 0 2px 4px rgba(0,0,0,.3)}
.tb-speed input::-moz-range-track{height:16px;border-radius:8px;background:linear-gradient(90deg,#8fd46a,#f5c02e 60%,#e8473c)}
.tb-speed input::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:48px;margin-top:-16px;border-radius:10px;background:linear-gradient(90deg,#8d97a3,#fff 45%,#8d97a3);border:2px solid #39414b;box-shadow:0 3px 6px rgba(0,0,0,.35)}
.tb-speed input::-moz-range-thumb{width:30px;height:44px;border-radius:10px;background:linear-gradient(90deg,#8d97a3,#fff 45%,#8d97a3);border:2px solid #39414b}
.tb-act{border:0;border-radius:18px;background:var(--card,#fff);color:inherit;font:inherit;font-size:1.6rem;line-height:1;width:76px;height:62px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
.tb-act span{font-size:.8rem;font-weight:800}
.tb-act:active{transform:scale(.93)}
.tb-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:14px;box-sizing:border-box;overflow:auto;background:rgba(220,234,246,0.82);background:color-mix(in srgb,var(--sky,#DCEAF6) 82%,transparent);z-index:5}
.tb-end.on{display:flex}
.tb-my{background:var(--sky,#DCEAF6);z-index:6}
.tb-end .tb-big{font-size:clamp(1.8rem,6vmin,3.2rem);font-weight:800;text-align:center}
.tb-row{display:flex;gap:12px}
.tb-row button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.tb-row button.alt{background:var(--card,#fff);color:inherit;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.tb-new{background:var(--card,#fff);border-radius:24px;padding:8px 20px 14px;text-align:center;font-weight:800;font-size:1.4rem;box-shadow:0 6px 18px rgba(20,34,56,.2)}
.tb-new canvas{width:260px;height:130px;display:block;margin:0 auto}
.tb-prev{width:min(100%,620px);height:auto}
.tb-cols{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.tb-col{width:46px;height:46px;border:0;border-radius:50%;cursor:pointer;box-shadow:0 2px 5px rgba(20,34,56,.3)}
.tb-col[aria-pressed="true"]{box-shadow:0 0 0 4px var(--card,#fff),0 0 0 8px var(--accent,#2F6FD6)}
.tb-hint{font-weight:700;text-align:center}
.tb-wag{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;width:min(100%,760px)}
.tb-w{position:relative;border:0;border-radius:16px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;font-size:.85rem;padding:4px 4px 8px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);overflow:hidden}
.tb-w canvas{width:95px;max-width:100%;height:auto;display:block;margin:0 auto}
.tb-w.no canvas{filter:brightness(0);opacity:.22}
.tb-w.no{cursor:default}
.tb-w[aria-pressed="true"]{box-shadow:inset 0 0 0 5px var(--done,#F2B33D)}
.tb-w i{position:absolute;top:7px;right:9px;font-style:normal;background:var(--done,#F2B33D);color:#2B1E00;border-radius:50%;width:24px;height:24px;line-height:24px;text-align:center}
@media (max-width:560px){.tb-wag{grid-template-columns:repeat(3,minmax(0,1fr))}.tb-act{width:62px}.tb-title{font-size:1.3rem}}
.tb button:focus-visible,.tb input:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}`;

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
  // ---------- Landskapets figurer (ritas en gång och sparas som bilder). Origo är mitt på nederkanten. ----------
  const poly = (g, p, c) => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fillStyle = c; g.fill(); };
  const rect = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const rbox = (g, x, y, w, h, r, c, s, lw) => { box(g, x, y, w, h, r); if(c){ g.fillStyle = c; g.fill(); } if(s){ g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); } };
  const shad = (g, x, y, rx, ry) => { g.fillStyle = 'rgba(20,40,20,.26)'; oval(g, x + rx * 0.16, y, rx, ry); g.fill(); };
  const win = (g, x, y, w, h, fr) => { rect(g, x - 1.6, y - 1.6, w + 3.2, h + 3.2, fr || '#fff'); rect(g, x, y, w, h, lin(g, 0, y, 0, y + h, ['#cfeaff', '#4d7fa6'])); rect(g, x + w / 2 - 0.6, y, 1.2, h, fr || '#fff'); rect(g, x, y + h * 0.42, w, 1.2, fr || '#fff'); };
  const HC = ['#c8412f', '#e9b645', '#6f9fc8', '#f0e2c4', '#d98a9a', '#7fae7a'];
  const house = v => [96, 104, g => { const c = HC[v % 6], w = 60, h = 40 + (v % 2) * 14; g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 40, 3.4); g.fill(); rect(g, 14, -h - 33, 8, 22, lin(g, 14, 0, 22, 0, ['#b05a44', '#6e2f22'])); rect(g, -w / 2, -h, w, h, lin(g, -w / 2, 0, w / 2, 0, [mix(c, 0.15), c, mix(c, -0.25)])); g.fillStyle = 'rgba(0,0,0,.1)'; for(let x = -w / 2 + 4; x < w / 2; x += 5) g.fillRect(x, -h, 1, h); poly(g, [[-w / 2 - 7, -h + 1], [0, -h - 30], [w / 2 + 7, -h + 1]], lin(g, -30, 0, 34, 0, v % 3 ? ['#d4694c', '#7a2c1c'] : ['#66707d', '#2c333d'])); poly(g, [[-w / 2 + 4, -h + 1], [0, -h - 23], [w / 2 - 4, -h + 1]], mix(c, -0.06)); g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-w / 2 - 7, -h + 1); g.lineTo(0, -h - 30); g.lineTo(w / 2 + 7, -h + 1); g.stroke(); [-w / 2, w / 2 - 3].forEach(x => rect(g, x, -h, 3, h, '#fff')); win(g, -6, -h - 13, 12, 11); [-22, 10].forEach(x => { win(g, x, -h + 9, 12, 13); if(h > 50) win(g, x, -19, 12, 12); }); rbox(g, -5.5, -21, 11, 21, 1.5, v % 2 ? '#2f6b5f' : '#7a4a26', '#fff', 1.6); [-24, 22].forEach((x, i) => foliage(g, x, -5, 7, '#4f9a44', v * 9 + i * 30, 7)); }];
  const tree = v => [92, 126, g => { const h = 44 + v * 8; g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 26, 3.4); g.fill(); trunk(g, 0, -h, 0, 4.6); [[0, -h - 18, 26], [-17, -h - 2, 18], [17, -h - 3, 19]].forEach(([x, y, r], i) => foliage(g, x, y, r, ['#6aa844', '#4f9a4a', '#87ad44', '#5c9c52'][v % 4], v * 60 + i * 20, 13)); }];
  const birch = [70, 112, g => { g.fillStyle = 'rgba(0,0,0,.18)'; oval(g, 0, 0, 20, 3); g.fill(); [[-7, 78], [6, 88]].forEach(([x, h]) => { g.fillStyle = lin(g, x - 3, 0, x + 3, 0, ['#ffffff', '#c3c6c4']); g.fillRect(x - 2.6, -h, 5.2, h); g.fillStyle = '#2c2c2c'; for(let y = 6; y < h; y += 9) g.fillRect(x - 2.6 + (hash(y + x) > 0.5 ? 2 : 0), -y, 3, 1.6); }); [[-10, -70, 19], [8, -84, 21], [0, -54, 17]].forEach(([x, y, r], i) => foliage(g, x, y, r, '#94c04e', 200 + i * 20, 12)); }];
  const spr = v => [66, 126, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 20, 3); g.fill(); spruce(g, 0, 0, 84 + v * 18, ['#2f6e46', '#3b7d4c', '#295f45'][v]); }];
  const barn = [150, 100, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 68, 4); g.fill(); rect(g, 46, -70, 17, 70, lin(g, 46, 0, 63, 0, ['#eef2f5', '#7d8792'])); g.beginPath(); g.ellipse(54.5, -70, 8.5, 9, 0, Math.PI, 0); g.fillStyle = '#b8402f'; g.fill(); const p = [[-52, 0], [-52, -42], [-40, -66], [-8, -84], [24, -66], [36, -42], [36, 0]]; poly(g, p, lin(g, -52, 0, 36, 0, ['#cf4838', '#b0372b', '#7c1f16'])); g.fillStyle = 'rgba(0,0,0,.14)'; for(let x = -50; x < 36; x += 6) g.fillRect(x, -58, 1.2, 58); g.strokeStyle = '#454d58'; g.lineWidth = 6; g.beginPath(); p.slice(1, 6).forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); p.slice(1, 6).forEach(([x, y]) => g.lineTo(x, y + 4)); g.stroke(); rect(g, -24, -32, 32, 32, '#8f2b20'); g.lineWidth = 2.4; g.strokeRect(-24, -32, 32, 32); g.beginPath(); g.moveTo(-24, -32); g.lineTo(8, 0); g.moveTo(8, -32); g.lineTo(-24, 0); g.stroke(); win(g, -14, -60, 12, 12); }];
  const cow = v => [56, 40, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 20, 2.4); g.fill(); const c = v ? '#a8602c' : '#f7f5ef'; g.strokeStyle = mix(c, -0.35); g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); [-13, -8, 8, 13].forEach(x => { g.moveTo(x, -12); g.lineTo(x, -1); }); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-17, -22); g.quadraticCurveTo(-23, -14, -20, -7); g.stroke(); rbox(g, -18, -25, 35, 16, 7, lin(g, 0, -25, 0, -9, [mix(c, 0.2), mix(c, -0.2)])); if(!v){ g.fillStyle = '#2c2a2c'; oval(g, -8, -19, 5.5, 4.5, 0.4); g.fill(); oval(g, 7, -16, 5, 4); g.fill(); } oval(g, 2, -8.6, 3.6, 2.2); g.fillStyle = '#f0a8a8'; g.fill(); rbox(g, 13, -33, 13, 13, 5, lin(g, 0, -33, 0, -20, [mix(c, 0.2), c])); oval(g, 23, -23.5, 5, 4); g.fillStyle = '#f0b4ac'; g.fill(); g.fillStyle = '#2c2a2c'; oval(g, 20, -29, 1.3); g.fill(); oval(g, 24.5, -24, 0.8); g.fill(); oval(g, 12, -31, 4, 1.8, 0.3); g.fill(); }];
  const rock = v => [54, 34, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 22, 3); g.fill(); poly(g, [[-20, 0], [-16, -13], [-4, -20 - v * 6], [9, -17], [18, -8], [21, 0]], lin(g, -10, -20, 8, 0, ['#c9ccd0', '#8a8f96', '#5a5f68'])); poly(g, [[-16, -13], [-4, -20 - v * 6], [-1, -10], [-9, -3]], 'rgba(255,255,255,.22)'); g.fillStyle = 'rgba(100,150,60,.7)'; oval(g, -5, -17 - v * 5, 7, 2.4, -0.3); g.fill(); }];
  const sheep = [44, 36, g => { shad(g, 0, 0, 15, 3); g.strokeStyle = '#3a3438'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); [-8, -3, 5, 9].forEach(x => { g.moveTo(x, -9); g.lineTo(x, -1); }); g.stroke(); [[-9, -14, 6], [-3, -18, 7], [5, -18, 7], [10, -13, 6], [0, -11, 8], [-6, -10, 6], [7, -10, 6]].forEach(([x, y, r]) => { const q = g.createRadialGradient(x - 2, y - 3, 1, x, y, r); q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#d6d2c8'); g.fillStyle = q; oval(g, x, y, r); g.fill(); }); oval(g, 14, -19, 5, 6.2, 0.3); g.fillStyle = '#3a3438'; g.fill(); oval(g, 10, -21, 3.4, 1.7, 0.5); g.fill(); g.fillStyle = '#fff'; oval(g, 15, -21, 1.4); g.fill(); g.fillStyle = '#000'; oval(g, 15.4, -21, 0.7); g.fill(); }];
  const flowers = [70, 40, g => { for(let i = 0; i < 17; i++){ const x = (hash(i + 3) - 0.5) * 54, y = -2 - hash(i + 9) * 22, h = 8 + hash(i) * 5, c = ['#ff6f91', '#ffd23f', '#ffffff', '#b98af0', '#ff8a4a'][i % 5]; g.strokeStyle = '#3f8a34'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1, y - h); g.stroke(); g.fillStyle = c; for(let a = 0; a < 6; a++){ oval(g, x + 1 + Math.cos(a * 1.047) * 2.9, y - h + Math.sin(a * 1.047) * 2.9, 2.2); g.fill(); } g.fillStyle = '#e89a14'; oval(g, x + 1, y - h, 1.8); g.fill(); } }];
  const mill = [96, 104, g => { shad(g, 0, 0, 24, 5); poly(g, [[-18, 0], [-12, -54], [12, -54], [18, 0]], lin(g, -18, 0, 18, 0, ['#fff8ea', '#e6d8bc', '#a89878'])); g.fillStyle = 'rgba(120,90,50,.18)'; for(let y = 8; y < 54; y += 8) g.fillRect(-17, -y, 34, 1.4); poly(g, [[-15, -52], [0, -72], [15, -52]], lin(g, -15, 0, 15, 0, ['#d86f54', '#7e3020'])); rbox(g, -5, -18, 10, 18, [5, 5, 0, 0], '#7a4a26', '#fff', 1.4); rbox(g, -4, -42, 8, 8, 2, '#5d9ac4', '#fff', 1.4); }];
  const station = goal => [150, 100, g => {
    const c = goal ? '#f0c04a' : '#c8412f'; shad(g, 0, 0, 58, 6); rect(g, -54, -7, 108, 9, lin(g, 0, -7, 0, 2, ['#e4e0d6', '#8f897c'])); rect(g, -54, -7, 108, 2, '#fff'); for(let x = -50; x < 54; x += 12) rect(g, x, -5, 6, 1.6, '#f2c12e');
    rect(g, -38, -46, 76, 40, lin(g, -38, 0, 38, 0, [mix(c, 0.15), c, mix(c, -0.28)])); g.fillStyle = 'rgba(0,0,0,.12)'; for(let x = -36; x < 38; x += 5) g.fillRect(x, -46, 1, 40); [-38, 35].forEach(x => rect(g, x, -46, 3, 40, '#fff')); poly(g, [[-47, -44], [-30, -68], [30, -68], [47, -44]], lin(g, 0, -68, 0, -44, goal ? ['#7f8fa6', '#3a475c'] : ['#8a5038', '#4a2516'])); g.fillStyle = 'rgba(255,255,255,.12)'; for(let y = -64; y < -45; y += 5) g.fillRect(-46, y, 92, 1); rect(g, -47, -45, 94, 3, '#fff');
    poly(g, [[-14, -45], [0, -78], [14, -45]], mix(c, 0.06)); g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-16, -44); g.lineTo(0, -80); g.lineTo(16, -44); g.stroke(); oval(g, 0, -58, 7); g.fillStyle = '#fffdf2'; g.fill(); g.strokeStyle = '#2a313b'; g.lineWidth = 1.8; g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -62.5); g.lineTo(0, -58); g.lineTo(3.4, -56.4); g.stroke();
    [-28, 14].forEach(x => win(g, x, -36, 13, 15)); rbox(g, -7, -31, 14, 25, 2, goal ? '#2f6b5f' : '#6b3f1e', '#fff', 1.8); rbox(g, -25, -49, 50, 10, 3, goal ? '#1f8a3f' : '#1f4f9e', '#fff', 1.2); g.fillStyle = '#fff'; g.font = '900 7.4px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(goal ? 'FRAMME' : 'STATION', 0, -43.6); [-48, 46].forEach((x, i) => { rect(g, x, -30, 2, 24, '#39414b'); oval(g, x + 1, -32, 3.4); g.fillStyle = '#fff3b0'; g.fill(); if(goal && i){ rect(g, x, -84, 2.4, 78, '#59636f'); poly(g, [[x + 2, -84], [x + 25, -77], [x + 2, -69]], lin(g, x, 0, x + 25, 0, ['#ff6a58', '#b81c14'])); } }); }];
  const stop = [92, 52, g => { shad(g, 0, 3, 36, 5); rect(g, -34, -9, 68, 13, lin(g, 0, -9, 0, 4, ['#e9e4d8', '#918a7c'])); rect(g, -34, -9, 68, 2, '#fff'); for(let x = -31; x < 32; x += 10) rect(g, x, 0, 5, 1.8, '#f2c12e'); rect(g, 25, -34, 2.4, 28, '#59636f'); rbox(g, 14, -48, 24, 17, 3, '#1f5fae', '#fff', 1.6); rbox(g, 19, -45, 14, 9, 2.4, '#fff'); rect(g, 21, -43.4, 4, 3.4, '#1f5fae'); rect(g, 27, -43.4, 4, 3.4, '#1f5fae'); oval(g, 22, -35, 1.3); g.fillStyle = '#fff'; g.fill(); oval(g, 30, -35, 1.3); g.fill(); }];
  const SP = {barn, birch, sheep, flowers, mill, stop, st0: station(0), st1: station(1), cow0: cow(0), cow1: cow(1), rock0: rock(0), rock1: rock(1)}; [0, 1, 2, 3, 4, 5].forEach(v => SP['house' + v] = house(v)); [0, 1, 2, 3].forEach(v => SP['tree' + v] = tree(v)); [0, 1, 2].forEach(v => SP['spr' + v] = spr(v));

  // ---------- Tåget: varje fordon byggs av tunna skivor på höjden, så det ser rätt ut åt alla håll ----------
  // Fordonet pekar åt höger. sk(z, rita) ritar en skiva på höjden z.
  const stack = (g, x, y, a, f) => f((z, draw) => { g.save(); g.translate(x, y - z); g.rotate(a); draw(); g.restore(); });
  const slab = (g, sk, z0, z1, l, w, r, c, dx) => { for(let z = z0; z <= z1; z += 1.4) sk(z, () => { const k = (z - z0) / Math.max(1, z1 - z0); g.fillStyle = z >= z1 - 1.4 ? mix(c, 0.2) : mix(c, -0.36 + k * 0.3); box(g, -l / 2 + (dx || 0), -w / 2, l, w, r); g.fill(); }); };
  const tube = (g, sk, zc, R, x0, x1, c, dy) => { for(let z = zc - R + 0.5; z <= zc + R; z += 1.3){ const h = Math.sqrt(Math.max(0.6, R * R - (z - zc) * (z - zc))), k = (z - zc) / R; sk(z, () => { g.fillStyle = mix(c, k > 0.75 ? 0.5 : k * 0.34 - 0.12); box(g, x0, (dy || 0) - h, x1 - x0, h * 2, 2); g.fill(); }); } };
  const post = (g, sk, x, z0, z1, r0, r1, c) => { for(let z = z0; z <= z1; z += 1.3) sk(z, () => { g.fillStyle = mix(c, -0.3 + (z - z0) / (z1 - z0) * 0.35); oval(g, x, 0, r0 + (r1 - r0) * (z - z0) / (z1 - z0)); g.fill(); }); };
  const chassis = (g, sk, l) => { sk(0, () => { g.fillStyle = 'rgba(10,20,10,.3)'; box(g, -l / 2 - 1, -13, l + 4, 30, 6); g.fill(); }); for(let z = 1; z < 6; z += 1.3) sk(z, () => { g.fillStyle = '#15171b'; [-l * 0.3, l * 0.3].forEach(x => { box(g, x - 7, -13.5, 14, 27, 4); g.fill(); }); g.fillStyle = '#2b3037'; g.fillRect(-l / 2, -9, l, 18); }); slab(g, sk, 5.5, 8, l, 27, 3, '#4a525d'); };
  function loco(g, x, y, a, c, t){ stack(g, x, y, a, sk => {
    sk(0, () => { g.fillStyle = 'rgba(10,20,10,.3)'; box(g, -29, -13, 64, 30, 6); g.fill(); }); for(let z = 1; z < 7; z += 1.3) sk(z, () => { g.fillStyle = '#15171b'; [-17, 0, 16].forEach(q => { oval(g, q, 0, 7.5, 14); g.fill(); }); poly(g, [[24, -13], [35, -5], [35, 5], [24, 13]], z > 5 ? '#e8473c' : '#8a1d14'); }); slab(g, sk, 6.5, 9, 56, 28, 3, '#c9342a');
    tube(g, sk, 18, 10, -8, 25, c); sk(18, () => {}); [2, 12].forEach(q => { for(let z = 9; z <= 28.6; z += 1.3){ const h = Math.sqrt(Math.max(0, 112 - (z - 18) * (z - 18))); sk(z, () => { g.fillStyle = z > 25 ? '#fff0b8' : '#d9a426'; g.fillRect(q, -h, 2, h * 2); }); } });
    slab(g, sk, 9, 20, 21, 27, 2, c, -17); for(let z = 20; z < 28; z += 1.3) sk(z, () => { g.fillStyle = mix(c, -0.1); box(g, -27.5, -13.5, 21, 27, 2); g.fill(); g.fillStyle = '#bfe4fa'; g.fillRect(-23, -13.9, 12, 27.8); g.fillStyle = '#2a3a4a'; g.fillRect(-23, -11, 12, 22); g.fillRect(-7, -9, 1, 18); }); slab(g, sk, 28, 31, 27, 31, 5, '#39414b', -17); sk(31.4, () => { g.fillStyle = 'rgba(255,255,255,.2)'; box(g, -27, -12, 20, 5, 2.4); g.fill(); });
    post(g, sk, 5, 27, 33, 5, 3, '#e2b13a'); post(g, sk, 18, 26, 37, 4, 4.6, '#23272d'); post(g, sk, 18, 37, 41, 5.6, 7.2, '#39414b'); sk(41.4, () => { g.fillStyle = '#0d0f12'; oval(g, 18, 0, 5); g.fill(); }); for(let z = 15; z < 21; z += 1.3) sk(z, () => { g.fillStyle = '#d9dee4'; oval(g, 26, 0, 3, 4.6); g.fill(); g.fillStyle = '#fff6b8'; oval(g, 27.4, 0, 1.8, 3.4); g.fill(); }); }); }
  const up = (g, x, y, z, f) => { g.save(); g.translate(x, y - z); f(); g.restore(); };
  const WAGONS = {
    person: {name: 'Personvagnen', seat: 27, draw: (g, x, y, a) => stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 8, 15, 47, 27, 3, '#2f6fd6'); for(let z = 15; z < 22; z += 1.3) sk(z, () => { g.fillStyle = '#f4ead0'; box(g, -23.5, -13.5, 47, 27, 3); g.fill(); g.fillStyle = '#5b9cc8'; [-19, -8, 3, 14].forEach(q => g.fillRect(q, -13.8, 7, 27.6)); g.fillStyle = '#f4ead0'; g.fillRect(-22, -11, 44, 22); }); slab(g, sk, 22, 24, 50, 29, 5, '#8d97a3'); slab(g, sk, 24, 27, 46, 21, 6, '#b4bdc7'); })},
    timmer: {name: 'Timmervagnen', seat: 23, draw: (g, x, y, a) => stack(g, x, y, a, sk => { chassis(g, sk, 48); [[-8, 13], [0, 13], [8, 13], [-4, 20], [4, 20]].forEach(([dy, z]) => { tube(g, sk, z, 4.6, -23, 23, '#a8703a', dy); sk(z, () => { g.fillStyle = '#f0cf9a'; g.fillRect(22, dy - 4, 2.4, 8); g.fillRect(-24, dy - 4, 2.4, 8); }); }); [-14, 13].forEach(q => { for(let z = 8; z < 25; z += 1.3) sk(z, () => { g.fillStyle = '#39414b'; g.fillRect(q, -14, 3, 3); g.fillRect(q, 11, 3, 3); }); }); })},
    glass: {name: 'Glassvagnen', seat: 25, draw: (g, x, y, a, t) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 8, 14, 47, 27, 4, '#ff8fb7'); for(let z = 14; z < 21; z += 1.3) sk(z, () => { g.fillStyle = '#fff6fa'; box(g, -23.5, -13.5, 47, 27, 4); g.fill(); g.fillStyle = '#7ec8f2'; g.fillRect(-14, -13.8, 28, 27.6); g.fillStyle = '#fff6fa'; g.fillRect(-16, -10, 32, 20); }); for(let z = 21; z < 25; z += 1.3) sk(z, () => { for(let i = 0; i < 8; i++){ g.fillStyle = i % 2 ? '#ffffff' : '#ff5a8a'; g.fillRect(-25 + i * 6.25, -15, 6.3, 30); } }); }); up(g, x - Math.cos(a) * 9, y - Math.sin(a) * 9, 25, () => { poly(g, [[-6, -11], [6, -11], [0, 3]], lin(g, -6, 0, 6, 0, ['#f0c078', '#b87a30'])); [[-4, -14, '#ff9ec2'], [4, -14, '#fff3c4'], [0, -20, '#9c5f34']].forEach(([a, b, c]) => { oval(g, a, b, 5.4); g.fillStyle = lin(g, a - 4, b - 5, a + 4, b + 5, [mix(c, 0.5), c]); g.fill(); }); oval(g, 0, -26, 2.4); g.fillStyle = '#e02a2a'; g.fill(); }); }},
    tank: {name: 'Tankvagnen', seat: 31, draw: (g, x, y, a) => stack(g, x, y, a, sk => { chassis(g, sk, 48); tube(g, sk, 19, 11, -23, 23, '#d5dbe1'); for(let z = 8.5; z <= 30; z += 1.3){ const h = Math.sqrt(Math.max(0, 130 - (z - 19) * (z - 19))); sk(z, () => { g.fillStyle = z > 27 ? '#ffb27a' : '#e8662a'; g.fillRect(-6, -h, 12, h * 2); }); } post(g, sk, 0, 29, 33, 4.4, 4.4, '#8d97a3'); })},
    djur: {name: 'Djurvagnen', seat: 15, draw: (g, x, y, a, t) => { const wall = (sk, z0, z1) => { for(let z = z0; z < z1; z += 1.3) sk(z, () => { g.strokeStyle = Math.floor((z - 8) / 4) % 2 ? '#8a5a2c' : '#c48a4a'; g.lineWidth = 3; box(g, -22, -12, 44, 24, 2); g.stroke(); }); }; stack(g, x, y, a, sk => { chassis(g, sk, 48); sk(9, () => { g.fillStyle = '#ecc552'; box(g, -22, -12, 44, 24, 2); g.fill(); }); wall(sk, 9, 12); }); up(g, x - Math.cos(a) * 9, y - Math.sin(a) * 9 + 3, 10, () => { g.scale(0.85, 0.85); cow(0)[2](g); }); stack(g, x, y, a, sk => { for(let z = 9; z < 19; z += 1.3) sk(z, () => { g.save(); g.rotate(-a); g.beginPath(); g.rect(-60, 0, 120, 60); g.clip(); g.rotate(a); g.strokeStyle = Math.floor((z - 8) / 4) % 2 ? '#8a5a2c' : '#c48a4a'; g.lineWidth = 3; box(g, -22, -12, 44, 24, 2); g.stroke(); g.restore(); }); }); }},
    blom: {name: 'Blomstervagnen', seat: 19, draw: (g, x, y, a) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 8, 17, 47, 27, 3, '#43a35a'); sk(17.6, () => { g.fillStyle = '#4a2f18'; box(g, -21, -11, 42, 22, 2); g.fill(); }); [0, 1, 2].forEach(k => sk(19 + k * 3, () => { for(let i = 0; i < 16; i++){ const u = -18 + (i % 8) * 5.1 + hash(i + k) * 3, v = (i < 8 ? -6 : 5) + hash(i * 3 + k) * 5 - 2.5; g.fillStyle = k ? ['#ff6f91', '#ffd23f', '#ffffff', '#b98af0', '#ff8a4a'][(i + k) % 5] : '#3f8a34'; for(let q = 0; q < 5; q++){ oval(g, u + Math.cos(q * 1.257) * 2, v + Math.sin(q * 1.257) * 2, 1.7); g.fill(); } if(k){ g.fillStyle = '#e89a14'; oval(g, u, v, 1.3); g.fill(); } } })); }); }},
    sov: {name: 'Sovvagnen', seat: 28, draw: (g, x, y, a) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 8, 15, 47, 27, 3, '#3a2f7a'); for(let z = 15; z < 22; z += 1.3) sk(z, () => { g.fillStyle = '#4a3d96'; box(g, -23.5, -13.5, 47, 27, 3); g.fill(); g.fillStyle = '#ffdc86'; [-18, -4, 10].forEach(q => g.fillRect(q, -13.8, 9, 27.6)); g.fillStyle = '#4a3d96'; g.fillRect(-22, -11, 44, 22); }); slab(g, sk, 22, 26, 49, 28, 6, '#2a2160'); sk(26.6, () => { for(let i = 0; i < 9; i++){ g.fillStyle = '#ffe98a'; oval(g, -20 + i * 5, (hash(i) - 0.5) * 18, 1.1); g.fill(); } }); }); up(g, x, y, 34, () => { g.beginPath(); g.arc(0, 0, 8, 0.6, 5.2); g.quadraticCurveTo(-2, 0, 6.6, 4.5); g.fillStyle = '#ffe98a'; g.fill(); g.strokeStyle = '#b8860e'; g.lineWidth = 1; g.stroke(); }); }},
    cirkus: {name: 'Cirkusvagnen', seat: 34, draw: (g, x, y, a, t) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); for(let z = 8; z < 19; z += 1.3) sk(z, () => { for(let i = 0; i < 8; i++){ g.fillStyle = mix(i % 2 ? '#ffffff' : '#e8473c', (z - 19) * 0.02); g.fillRect(-24 + i * 6, -13.5, 6, 27); } }); for(let z = 19; z < 36; z += 1.3) sk(z, () => { const k = 1 - Math.pow((z - 19) / 17, 0.7), l = 52 * k, w = 31 * k; for(let i = 0; i < 8; i++){ g.fillStyle = i % 2 ? '#ffe27a' : '#e8473c'; g.fillRect(-l / 2 + i * l / 8, -w / 2, l / 8 + 0.2, w); } }); }); up(g, x, y, 35, () => { rect(g, -0.8, -12, 1.6, 13, '#59636f'); poly(g, [[0.8, -12], [11, -8.5 + Math.sin(t * 8) * 1.2], [0.8, -5]], '#2f6fd6'); }); }},
    grav: {name: 'Grävvagnen', seat: 30, draw: (g, x, y, a) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 9, 14, 30, 24, 5, '#2a2f36'); slab(g, sk, 14, 22, 26, 20, 3, '#f5b81e', -2); for(let z = 22; z < 30; z += 1.3) sk(z, () => { g.fillStyle = '#9fd0ea'; box(g, -3, -10, 13, 12, 2); g.fill(); g.strokeStyle = '#d99a10'; g.lineWidth = 2; g.stroke(); }); slab(g, sk, 30, 32, 15, 14, 2, '#f5b81e', 3.5); for(let z = 18; z < 36; z += 1.3) sk(z, () => { g.fillStyle = '#e0a010'; const u = 10 + (z - 18) * 0.35; g.fillRect(u, 4, 5, 5); }); sk(36, () => { g.fillStyle = '#f5b81e'; g.fillRect(14, 4, 13, 5); }); for(let z = 22; z < 36; z += 1.3) sk(z, () => { g.fillStyle = z < 27 ? '#59636f' : '#e0a010'; if(z < 27) g.fillRect(20, 1, 9, 11); else g.fillRect(23, 4, 4, 5); }); }); }},
    guld: {name: 'Guldvagnen', seat: 24, draw: (g, x, y, a, t) => { stack(g, x, y, a, sk => { chassis(g, sk, 48); slab(g, sk, 8, 18, 47, 27, 3, '#d9a426'); for(let z = 18; z < 25; z += 1.3) sk(z, () => { const k = 1 - (z - 18) / 9; for(let i = 0; i < 14; i++){ g.fillStyle = hash(i + z) > 0.5 ? '#ffe98a' : '#f0b41c'; oval(g, (hash(i + z * 3) - 0.5) * 42 * k, (hash(i * 5 + z) - 0.5) * 22 * k, 3); g.fill(); } }); }); for(let i = 0; i < 3; i++){ const k = (t * 0.7 + i / 3) % 1, px = x + (hash(i + 3) - 0.5) * 34, py = y - 24 - hash(i) * 8, r = Math.sin(k * Math.PI) * 5; g.fillStyle = '#fffbe0'; g.beginPath(); for(let q = 0; q < 8; q++){ const rr = q % 2 ? r * 0.25 : r; g.lineTo(px + Math.cos(q * 0.785) * rr, py + Math.sin(q * 0.785) * rr); } g.fill(); } }}
  };
  const WORDER = ['person', 'timmer', 'glass', 'djur', 'tank', 'cirkus', 'blom', 'sov', 'grav', 'guld'];
  const LOCOS = [['Röd', '#d8382c'], ['Blå', '#2f6fd6'], ['Grön', '#2f9a4a'], ['Gul', '#f0b41c'], ['Lila', '#8a5bd0'], ['Rosa', '#ff7ab0'], ['Svart', '#3a4048'], ['Turkos', '#1fa8a4']];
  const WHO = {katt: ['Katten', '#e8964a'], hund: ['Hunden'], kanin: ['Kaninen'], fagel: ['Fågeln'], hamster: ['Hamstern'], get: ['Geten'], ekorre: ['Ekorren'], uggla: ['Ugglan']};

  // ---------- Banorna ----------
  const OPP = {L: 'R', R: 'L', U: 'D', D: 'U'}, STEP = {L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1]};
  // Bitarna i den ordning ett tryck vrider dem.
  const PIECES = [['L', 'R'], ['U', 'D'], ['L', 'U'], ['U', 'R'], ['R', 'D'], ['D', 'L']];
  const pieceKey = p => p.slice().sort().join('');
  function rng(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // En väg från vänster kant till höger kant som aldrig korsar sig själv: åt höger, eller upp/ned en bit.
  function makeLevel(W, H, gaps, seed, minLen){
    const r = rng(seed);
    for(let tries = 0; tries < 2000; tries++){
      let x = 0, y = Math.floor(r() * H), entry = 'L', last = 'R';
      const cells = [], seen = new Set([x + ',' + y]);
      let ok = true;
      while(true){
        let dir;
        if(x === W - 1 && r() < 0.6) dir = 'R';
        else {
          const opts = ['R', 'R'];
          if(last !== 'D' && y > 0 && !seen.has(x + ',' + (y - 1))) opts.push('U', 'U');
          if(last !== 'U' && y < H - 1 && !seen.has(x + ',' + (y + 1))) opts.push('D', 'D');
          dir = opts[Math.floor(r() * opts.length)];
          if(dir === 'R' && x === W - 1) dir = 'R';
        }
        cells.push({x, y, conn: [entry, dir]});
        if(dir === 'R' && x === W - 1) break;
        const [dx, dy] = STEP[dir]; x += dx; y += dy;
        if(seen.has(x + ',' + y)){ ok = false; break; }
        seen.add(x + ',' + y); entry = OPP[dir]; last = dir;
        if(cells.length > W * H){ ok = false; break; }
      }
      if(!ok || cells.length < minLen) continue;
      // Luckor: aldrig den första rutan (där tåget står) och helst utspridda.
      const idx = cells.map((_, i) => i).slice(1);
      for(let i = idx.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      // Två luckor som ligger bredvid varandra utan att följa på varandra skulle ge en genväg, så de undviks.
      const gapSet = new Set();
      for(const i of idx){ if(gapSet.size >= gaps) break; if([...gapSet].every(j => Math.abs(i - j) === 1 || Math.abs(cells[i].x - cells[j].x) + Math.abs(cells[i].y - cells[j].y) > 1)) gapSet.add(i); }
      cells.forEach((c, i) => { c.gap = gapSet.has(i); });
      return {cells, startY: cells[0].y, goalY: cells[cells.length - 1].y};
    }
    return null;
  }

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big', W = big ? 7 : 5, H = big ? 5 : 3, MAXW = big ? 4 : 3;
    const store = opts.storage || {get(){ return null; }, set(){}};
    const read = (k, d) => { try{ const v = JSON.parse(store.get(k)); return v == null ? d : v; }catch(e){ return d; } }, keep = (k, v) => { try{ store.set(k, JSON.stringify(v)); }catch(e){} };
    const NK = 'nr-' + (big ? 'big' : 'small'); let num = parseInt(store.get(NK) || '1', 10) || 1; const saveNum = () => { try{ store.set(NK, String(num)); }catch(e){} };
    // Vagnarna man har, tågets ordning och lokets färg. Samma tåg på båda nivåerna.
    let owned = Math.max(2, Math.min(WORDER.length, read('vagnar', 2))), order = read('tag', ['person', 'timmer']).filter(k => WAGONS[k]), color = read('farg', '#d8382c');
    if(!order.length) order = ['person'];
    const wagons = () => order.slice(0, MAXW);

    if(!document.getElementById('tb-css')){ const s = document.createElement('style'); s.id = 'tb-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'tb';
    el.innerHTML = `<div class="tb-top"><div class="tb-title">Tågbanan</div><div class="tb-num" aria-live="polite"></div><button type="button" class="tb-btn" data-a="train">🚃 Mitt tåg</button><button type="button" class="tb-btn" data-a="new">Ny bana</button></div>
      <div class="tb-area"><canvas tabindex="0" role="img" aria-label="Tågbana"></canvas><div class="tb-note" role="status"></div></div>
      <div class="tb-ctrl"><label class="tb-speed"><span>🐢</span><input type="range" min="0" max="100" value="50" aria-label="Tågets fart"><span>🐇</span></label><button type="button" class="tb-act" data-a="horn">📯<span>Tuta</span></button><button type="button" class="tb-act" data-a="steam">💨<span>Ånga</span></button></div>
      <div class="tb-end" role="dialog" aria-live="polite"><div class="tb-big">Tuut tuut! Framme!</div><div class="tb-new"><canvas width="520" height="260"></canvas><div class="tb-nn"></div></div><div class="tb-row"><button type="button" data-a="again" class="alt">Kör igen</button><button type="button" data-a="next">Nästa bana</button></div></div>
      <div class="tb-end tb-my" role="dialog" aria-label="Mitt tåg"><div class="tb-big">🚂 Mitt tåg</div><canvas class="tb-prev" width="1240" height="250"></canvas><div class="tb-cols" role="group" aria-label="Lokets färg"></div><div class="tb-hint"></div><div class="tb-wag" role="group" aria-label="Vagnar"></div><div class="tb-row"><button type="button" data-a="close">Klar</button></div></div>`;
    root.append(el);
    const $ = q => el.querySelector(q), area = $('.tb-area'), cv = area.querySelector('canvas'), g = cv.getContext('2d'), endEl = $('.tb-end'), myEl = $('.tb-my'), numEl = $('.tb-num'), noteEl = $('.tb-note'), range = $('input');

    // ---------- Ljud ----------
    let ac = null, noiseBuf = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); return ac; }catch(e){ return null; } };
    function tone(freqs, vol, type, gap, dur){ const a = actx(); if(!a) return; try{ freqs.forEach((f, i) => { const o = a.createOscillator(), q = a.createGain(), t = a.currentTime + i * (gap == null ? 0.08 : gap); o.type = type || 'sine'; o.frequency.value = f; q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02); q.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.2)); o.connect(q).connect(a.destination); o.start(t); o.stop(t + (dur || 0.2) + 0.02); }); }catch(e){} }
    function hiss(vol, dur, freq){ const a = actx(); if(!a) return; try{ if(!noiseBuf || noiseBuf.sampleRate !== a.sampleRate){ noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = noiseBuf.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = a.createBufferSource(), f = a.createBiquadFilter(), q = a.createGain(), t = a.currentTime; s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8; q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(vol, t + 0.015); q.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(q).connect(a.destination); s.start(t, Math.random() * 0.4, dur + 0.05); }catch(e){} }
    const whistle = () => { tone([740, 932, 1109], 0.07, 'triangle', 0, 0.32); later(() => tone([740, 932, 1109], 0.08, 'triangle', 0, 0.7), 380); };
    function say(text){ if(!opts.sound || !window.speechSynthesis) return; try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE'; const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){} }
    const timers = new Set(), later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    let noteT = null; const note = (t, ms) => { noteEl.textContent = t; noteEl.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => noteEl.classList.remove('on'), ms || 2600); };

    // ---------- Banan ----------
    const C = 100, PADX = 110, PADY = 58, VW = W * C + PADX * 2, VH = H * C + PADY + 40, GX = PADX + W * C;
    const cx = x => PADX + x * C + C / 2, cy = y => PADY + y * C + C / 2, key = (x, y) => x + ',' + y;
    let L = null, grid = null, placed = null, pass = [], feats = [], decor = [], route = [], cellsOn = [], sMax = 0, complete = false;
    let s = 0, v = 0, thr = 0.5, phase = 'build', wait = 0, boarding = null, clock = 0, puffs2 = [], jump = 0, confetti = [], chuffS = 0, bellT = 0, stuckT = 0, idleT = 0, wig = null, sel = 0, fires = 0;
    const S0 = 400 + 66;   // rutt-läget där loket står vid stationen
    const GAP = 55, connOf = c => c.gap ? (placed.has(key(c.x, c.y)) ? PIECES[placed.get(key(c.x, c.y))] : null) : c.conn;
    function load(keepTrack){
      timers.forEach(clearTimeout); timers.clear(); endEl.classList.remove('on');
      if(!keepTrack){
        L = makeLevel(W, H, big ? 4 + (num % 3) : 2 + (num % 2), (big ? 9000 : 4000) + num * 131, W + (big ? 4 : 2)); grid = new Map(); L.cells.forEach(c => grid.set(key(c.x, c.y), c)); L.num = num; placed = new Map(); dress();
        numEl.textContent = `Bana ${num}`; bgKey = railKey = '';
      }
      pass.forEach(p => { p.on = false; p.t = 0; p.off = false; });
      phase = keepTrack ? 'run' : 'build'; s = S0 - (keepTrack ? 0 : 150); v = 0; boarding = null; wait = 0; puffs2 = []; confetti = []; stuckT = 0; thr = 0.5; range.value = 50; retrace();
      if(!keepTrack){ const n = pass.length; later(() => { note('Lägg räls i luckorna! 🛤️', 3200); say(n > 1 ? 'Lägg rälsen, så att djuren kan åka med tåget!' : 'Lägg rälsen, så att tåget kommer fram!'); }, 500); }
      else note('Styr farten med reglaget! 🐢 🐇', 3200);
    }
    // Tunnel, bro, bommar, hållplatser och landskap, alltid lika för samma bana.
    function dress(){
      const r = rng((big ? 77000 : 33000) + num * 97), used = new Set(), free = (x, y) => !grid.has(key(x, y)) && !used.has(key(x, y)), inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H; feats = []; pass = []; decor = [];
      const shuffle = a => { for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const straight = shuffle(L.cells.filter((c, i) => i > 0 && !c.gap && OPP[c.conn[0]] === c.conn[1])), kinds = ['tunnel', 'bro', 'bom'], first = num % 3; let made = 0;
      for(let k = 0; k < 3 && made < (big ? 3 : 2); k++){ const kind = kinds[(first + k) % 3], i = straight.findIndex(c => { const hz = c.conn.includes('L'), side = hz ? [[c.x, c.y - 1], [c.x, c.y + 1]] : [[c.x - 1, c.y], [c.x + 1, c.y]]; return kind === 'tunnel' || side.every(([x, y]) => !inside(x, y) || free(x, y)); }); if(i < 0) continue; const c = straight.splice(i, 1)[0], hz = c.conn.includes('L'); feats.push({kind, x: c.x, y: c.y, hz, arm: 0}); made++; if(kind !== 'tunnel') (hz ? [[c.x, c.y - 1], [c.x, c.y + 1]] : [[c.x - 1, c.y], [c.x + 1, c.y]]).forEach(([x, y]) => used.add(key(x, y))); }
      const who = shuffle(Object.keys(WHO)), want = big ? 3 : 2, cand = shuffle(L.cells.map((c, i) => ({c, i})).filter(({c, i}) => i > 0 && i < L.cells.length - 1 && !feats.some(f => f.x === c.x && f.y === c.y)));
      for(const {c, i} of cand){ if(pass.length >= want) break; if(pass.some(p => Math.abs(p.i - i) < 2)) continue; const n = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([a, b]) => [c.x + a, c.y + b]).filter(([x, y]) => inside(x, y) && free(x, y))[0]; if(!n) continue; used.add(key(n[0], n[1])); const dx = n[0] - c.x, dy = n[1] - c.y; pass.push({a: who[pass.length], i, c, x: cx(c.x) + dx * 62, y: cy(c.y) + (dy < 0 ? -38 : dy > 0 ? 62 : 12), nx: n[0], ny: n[1]}); }
      pass.sort((a, b) => a.i - b.i).forEach((p, i) => { p.n = i; });
      const DK = ['tree0', 'tree1', 'tree2', 'tree3', 'house', 'house', 'cow', 'sheep', 'flowers', 'spr0', 'birch', 'mill', 'barn', 'rock0'];
      for(let y = 0; y < H; y++) for(let x = 0; x < W; x++) if(free(x, y)){ if(r() < 0.12) continue; let k = DK[Math.floor(r() * DK.length)]; if(k === 'house') k = 'house' + Math.floor(r() * 6); if(k === 'cow'){ decor.push({k: 'cow0', x: cx(x) - 18, y: cy(y) + 4, z: 0.95, an: 1}, {k: 'cow1', x: cx(x) + 18, y: cy(y) + 24, z: 0.95, an: 1}); continue; } if(k === 'sheep'){ [[-22, 0], [14, 8], [-6, 28]].forEach(([a, b]) => decor.push({k, x: cx(x) + a, y: cy(y) + b, z: 0.95, an: 1})); continue; } decor.push({k, x: cx(x) + (r() - 0.5) * 10, y: cy(y) + (k === 'barn' ? 26 : 34), z: k === 'barn' ? 0.72 : k[0] === 'h' ? 0.9 : k === 'mill' ? 0.95 : 0.84}); if(k[0] === 't' || k[0] === 's') decor.push({k: r() > 0.5 ? 'flowers' : 'spr' + Math.floor(r() * 3), x: cx(x) + 26, y: cy(y) + 42, z: 0.5}); }
      // Skog runt om, utanför rutorna.
      for(let i = 0; i < 150; i++){ const x = -520 + r() * (VW + 1040), y = -420 + r() * (VH + 900); if(x > 8 && x < VW - 8 && y > 4 && y < VH + 38 || Math.abs(y - cy(L.startY)) < 74 && x < 60 || Math.abs(y - 40 - cy(L.goalY)) < 90 && x > GX) continue; decor.push({k: ['tree0', 'tree1', 'spr0', 'spr1', 'spr2', 'birch', 'tree3', 'rock1'][Math.floor(r() * 8)], x, y, z: 0.8 + r() * 0.3}); }
      const free2 = (x, y) => Math.abs(y - cy(L.startY)) > 92; for(let y = 0; y < H; y++){ if(Math.abs(y - L.startY) > 1) decor.push({k: 'spr' + y % 3, x: 52, y: cy(y) + 30, z: 0.8}); if(Math.abs(y - L.goalY) > 1) decor.push({k: 'tree' + y % 4, x: GX + 60, y: cy(y) + 34, z: 0.8}); }
    }
    // Följ rälsen från stationen. lit = alla bitar som hänger ihop, cellsOn = dit tåget vågar köra
    // (biten måste leda vidare till en ruta på banan, så att tåget aldrig kör in i en återvändsgränd).
    function retrace(){
      const lit = new Set(); let x = 0, y = L.startY, entry = 'L'; route = [[-400, cy(y)], [PADX, cy(y)]].map((p, i) => ({p, s: i * (PADX + 400)})); cellsOn = []; complete = false; let safe = true;
      const push = p => { const q = route[route.length - 1]; route.push({p, s: q.s + Math.hypot(p[0] - q.p[0], p[1] - q.p[1])}); };
      for(let n = 0; n < W * H + 2; n++){ const c = grid.get(key(x, y)), conn = c && connOf(c); if(!conn || !conn.includes(entry) || lit.has(key(x, y))) break; lit.add(key(x, y)); const exit = conn.find(d => d !== entry), [dx, dy] = STEP[exit], end = exit === 'R' && x === W - 1, nx = grid.get(key(x + dx, y + dy)); if(!(end && y === L.goalY) && (!nx || lit.has(key(x + dx, y + dy)) || !(nx.gap || nx.conn.includes(OPP[exit])))) safe = false;
        if(safe){ const s0 = route[route.length - 1].s, pt = curve(entry, exit, x, y); for(let k = 1; k <= 12; k++) push(pt(k / 12)); cellsOn.push({c, s0, s1: route[route.length - 1].s, i: cellsOn.length}); } if(end){ complete = safe && y === L.goalY; break; } x += dx; y += dy; entry = OPP[exit]; }
      L.lit = lit; sMax = route[route.length - 1].s - 36; if(complete){ push([GX + 200, cy(L.goalY)]); sMax = route[route.length - 2].s + 62; }
      railKey = '';
    }
    function curve(a, b, x, y){ const e = d => ({L: [cx(x) - 50, cy(y)], R: [cx(x) + 50, cy(y)], U: [cx(x), cy(y) - 50], D: [cx(x), cy(y) + 50]})[d], A = e(a), B = e(b), M = [cx(x), cy(y)], st = OPP[a] === b; return t => st ? [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t] : [(1 - t) * (1 - t) * A[0] + 2 * (1 - t) * t * M[0] + t * t * B[0], (1 - t) * (1 - t) * A[1] + 2 * (1 - t) * t * M[1] + t * t * B[1]]; }
    function at(q){ q = Math.max(0, Math.min(route[route.length - 1].s, q)); let i = 1; while(i < route.length - 1 && route[i].s < q) i++; const a = route[i - 1], b = route[i], t = (q - a.s) / ((b.s - a.s) || 1); return [a.p[0] + (b.p[0] - a.p[0]) * t, a.p[1] + (b.p[1] - a.p[1]) * t, Math.atan2(b.p[1] - a.p[1], b.p[0] - a.p[0])]; }
    const pose = q => { const a = at(q + 15), b = at(q - 15); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], a[0] - b[0])]; };
    const wpos = i => pose(s - GAP * (i + 1) - 2);
    function tapGap(k){
      if(phase === 'done') return; const on = cellsOn.find(q => key(q.c.x, q.c.y) === k); if(on && s + 34 > on.s0){ tone([200], 0.05, 'triangle'); wig = {k, t: clock}; return; }
      const i = placed.has(k) ? (placed.get(k) + 1) % PIECES.length : 0; placed.set(k, i); tone([440 + i * 50], 0.07, 'triangle'); hiss(0.05, 0.05, 2600); const was = complete; retrace(); idleT = 0; if(complete && !was){ whistle(); jump = 1; note('Rälsen är klar! Styr farten själv 🐢 🐇', 3600); say('Rälsen är klar! Nu kör vi!'); }
    }

    // ---------- Tågets rörelse ----------
    function steam(n, big2){ const [x, y, a] = pose(s); for(let i = 0; i < n; i++) puffs2.push({x: x + Math.cos(a) * 18 + (Math.random() - 0.5) * (big2 ? 14 : 3), y: y + Math.sin(a) * 18 - 42, vx: (Math.random() - 0.5) * (big2 ? 70 : 14) - Math.cos(a) * v * 0.12, vy: -24 - Math.random() * (big2 ? 50 : 16), r: big2 ? 8 : 5, t: 0, T: big2 ? 1.5 : 1.15}); if(puffs2.length > 60) puffs2.splice(0, puffs2.length - 60); }
    function step(dt){
      clock += dt; if(jump > 0) jump = Math.max(0, jump - dt * 0.8); puffs2 = puffs2.filter(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; return p.t < p.T; }); confetti = confetti.filter(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.vx *= 0.99; return p.t < 2.6; });
      feats.forEach(f => { if(f.kind !== 'bom') return; const on = cellsOn.find(q => q.c.x === f.x && q.c.y === f.y), len = GAP * wagons().length + 30, near = !!on && s > on.s0 - 105 && s - len < on.s1 + 4; f.arm = Math.max(0, Math.min(1, f.arm + (near ? dt : -dt) * 2.4)); f.near = near; if(near){ bellT -= dt; if(bellT <= 0){ bellT = 0.42; tone([1180], 0.05, 'triangle', 0, 0.25); } } });
      if(phase === 'done') return;
      if(boarding){ boarding.t += dt; if(boarding.t > 0.75 && !boarding.on){ boarding.on = true; tone([660, 880, 1047], 0.08); } if(boarding.t > 1.15){ boarding = null; if(!pass.some(p => !p.on)) note('Alla djur är med! 🎉'); } v = 0; return; }
      const p = pass.find(q => { if(q.on) return false; const on = cellsOn.find(z => z.c === q.c); if(!on) return false; q.s = (on.s0 + on.s1) / 2 + 12; return q.s >= s - 6; }), target = p && p.s <= sMax + 26 ? Math.min(p.s, sMax) : sMax, dist = target - s, speed = Math.max(0, thr) * 330;
      const want = dist <= 0.4 ? 0 : Math.min(speed, Math.sqrt(2 * 300 * dist) + 3); v += Math.max(-520 * dt, Math.min(210 * dt, want - v)); if(v > want && dist < 60) v = want; const ds = Math.min(v * dt, Math.max(0, dist)); s += ds; chuffS += ds;
      if(chuffS > 34){ chuffS = 0; steam(1); hiss(0.035 + 0.03 * thr, 0.09, 900 + thr * 500); }
      if(target - s <= 0.5){ v = 0; if(p && Math.abs(target - Math.min(p.s, sMax)) < 1 && s >= p.s - 30){ p.on = true; p.t = clock; boarding = {p, t: 0, on: false}; note(`${WHO[p.a][0]} hoppar på!`); say(`${WHO[p.a][0]} hoppar på!`); return; } if(complete) arrive(); }
      // Påminnelser: tåget väntar vid en lucka, eller farten är noll.
      idleT += dt; if(!complete && v === 0){ stuckT += dt; if(Math.random() < dt * 0.8) steam(1); } else stuckT = 0; if(thr < 0.04 && complete){ if(idleT > 3){ idleT = 0; note('Dra upp farten 🐇'); } } else if(complete) idleT = 0; if(stuckT > 14){ stuckT = 0; note('Tryck i luckan med pilen 👆'); }
    }
    function arrive(){
      phase = 'done'; v = 0; whistle(); steam(8, true); pass.forEach(p => { p.off = clock; }); for(let i = 0; i < 80; i++) confetti.push({x: GX + 40 + (Math.random() - 0.5) * 60, y: cy(L.goalY) - 30, vx: -90 + (Math.random() - 0.5) * 360, vy: -140 - Math.random() * 190, c: ['#e8473c', '#f5c02e', '#43b55a', '#2f6fd6', '#ff7ab0', '#ffffff'][i % 6], t: -Math.random() * 0.2, r: Math.random() * 6});
      [523, 659, 784, 1047].forEach((f, i) => later(() => tone([f], 0.1), 500 + i * 110)); const again = L.won; L.won = true; let nk = null; if(!again && owned < WORDER.length){ nk = WORDER[owned]; owned++; keep('vagnar', owned); if(order.length < MAXW){ order.push(nk); keep('tag', order); } }
      if(!again){ num++; saveNum(); }
      later(() => { say(nk ? `Framme! Du fick en ny vagn: ${WAGONS[nk].name}!` : 'Tuut tuut! Framme!'); const box2 = $('.tb-new'); box2.style.display = nk ? '' : 'none'; if(nk){ const c = box2.querySelector('canvas'), q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.setTransform(4, 0, 0, 4, 260, 205); WAGONS[nk].draw(q, 0, 0, 0, 0.5); $('.tb-nn').textContent = `Ny vagn: ${WAGONS[nk].name}!`; } endEl.classList.add('on'); }, 2100);
      if(!again && typeof opts.onFinish === 'function') opts.onFinish();
    }

    // ---------- Rita ----------
    let scale = 1, ox = 0, oy = 0, dpr = 1, bgCv = null, railCv = null, bgKey = '', railKey = '', XB = [0, VW, 0, VH]; const sprites = new Map();
    const spr2 = k => { const q = scale * dpr, id = k + q.toFixed(3); let e = sprites.get(id); if(e) return e; const [w, h, f] = SP[k], c = document.createElement('canvas'), pad = 8; c.width = Math.ceil(w * q * 1.1); c.height = Math.ceil((h + pad) * q * 1.1); const b = c.getContext('2d'); b.setTransform(q * 1.1, 0, 0, q * 1.1, w / 2 * q * 1.1, h * q * 1.1); f(b); e = {c, w, h: h + pad, oy: h}; sprites.set(id, e); return e; };
    const put = (b, k, x, y, z) => { const e = spr2(k); b.drawImage(e.c, x - e.w * z / 2, y - e.oy * z, e.w * z, e.h * z); };
    const layer = f => { const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const b = c.getContext('2d'); b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr); f(b); return c; };
    function paintGround(b){
      const [x0, x1, y0, y1] = XB; b.fillStyle = lin(b, x0, y0, x1, y1, ['#a6d873', '#86c25a', '#6cad4a']); b.fillRect(x0, y0, x1 - x0, y1 - y0);
      for(let i = 0; i < 70; i++){ const x = x0 + hash(i + L.num) * (x1 - x0), y = y0 + hash(i + 80 + L.num) * (y1 - y0); blob(b, x, y, 40 + hash(i + 5) * 70, i % 2 ? '190,230,130' : '70,140,60', 0.22, 0.5); }
      // Åkrar i två av rutorna ger landskapet mönster.
      for(let i = 0; i < 700; i++){ const x = x0 + hash(i * 1.7) * (x1 - x0), y = y0 + hash(i + 300) * (y1 - y0); b.strokeStyle = i % 3 ? 'rgba(60,130,50,.5)' : 'rgba(215,245,150,.7)'; b.lineWidth = 1.2; b.beginPath(); b.moveTo(x - 2, y - 4); b.lineTo(x, y); b.lineTo(x + 2.4, y - 5); b.stroke(); }
      feats.forEach(f => { const X = cx(f.x), Y = cy(f.y), ax = f.hz ? 0 : 1, P = (u, w) => f.hz ? [X + w, Y + u] : [X + u, Y + w];
        if(f.kind === 'bro'){ const shp = k => { b.beginPath(); [[-140, -30], [-128, 24], [-70, 26], [-24, 14], [24, 15], [72, 28], [130, 24], [142, -22], [100, -34], [50, -20], [0, -14], [-50, -20], [-100, -34]].forEach(([u, w], i, a) => { const n = a[(i + 1) % a.length], p = P(u * (1 + (k - 1) * 0.1), w * k), q = P((u + n[0]) / 2 * (1 + (k - 1) * 0.1), (w + n[1]) / 2 * k); if(!i){ const l = a[a.length - 1], m = P((u + l[0]) / 2, (w + l[1]) / 2 * k); b.moveTo(m[0], m[1]); } b.quadraticCurveTo(p[0], p[1], q[0], q[1]); }); b.closePath(); }; shp(1.32); b.fillStyle = '#d9c78a'; b.fill(); shp(1.12); b.fillStyle = '#5a9a4a'; b.fill(); shp(1); b.fillStyle = lin(b, X - 60, Y - 100, X + 60, Y + 100, ['#8fd4f4', '#4aa4dc', '#2c78b8']); b.fill(); b.save(); b.clip(); for(let i = 0; i < 22; i++){ b.fillStyle = i % 2 ? 'rgba(255,255,255,.45)' : 'rgba(20,70,130,.2)'; const p = P((hash(i) - 0.5) * 270, (hash(i + 8) - 0.5) * 50); oval(b, p[0], p[1], 7 + hash(i + 2) * 9, 1.2); b.fill(); } b.restore(); }
        if(f.kind === 'bom'){ const road = (w, c) => { b.strokeStyle = c; b.lineWidth = w; b.lineCap = 'round'; b.beginPath(); const p = P(-112, 0), q = P(112, 0); b.moveTo(p[0], p[1]); b.lineTo(q[0], q[1]); b.stroke(); }; road(42, '#c9bf9e'); road(36, '#5d6570'); road(33, '#6b7480'); b.setLineDash([10, 9]); b.lineCap = 'butt'; b.strokeStyle = '#fff'; b.lineWidth = 2.4; const p = P(-104, 0), q = P(104, 0); b.beginPath(); b.moveTo(p[0], p[1]); b.lineTo(q[0], q[1]); b.stroke(); b.setLineDash([]); } });
    }
    function railOn(b, pt, lit, o){
      const N = 14, P = []; for(let i = 0; i <= N; i++){ const t = i / N, a = pt(Math.max(0, t - 0.01)), c = pt(Math.min(1, t + 0.01)), m = pt(t), l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; P.push([m[0], m[1], -(c[1] - a[1]) / l, (c[0] - a[0]) / l]); }
      const path = d => { b.beginPath(); P.forEach(p => b.lineTo(p[0] + p[2] * d, p[1] + p[3] * d)); }; b.lineCap = 'butt'; b.lineJoin = 'round';
      if(!(o && o.bridge)){ path(0); b.strokeStyle = 'rgba(40,60,20,.28)'; b.lineWidth = 42; b.stroke(); b.strokeStyle = '#a89c88'; b.lineWidth = 37; b.stroke(); b.strokeStyle = '#beb29c'; b.lineWidth = 31; b.stroke(); for(let i = 0; i < 46; i++){ const q = pt(hash(i + 3)), d = (hash(i + 60) - 0.5) * 34, k = P[Math.round(hash(i + 3) * N)]; b.fillStyle = i % 2 ? 'rgba(90,78,60,.5)' : 'rgba(255,250,235,.6)'; oval(b, q[0] + k[2] * d, q[1] + k[3] * d, 1.3); b.fill(); } } else { path(0); b.strokeStyle = 'rgba(10,40,80,.35)'; b.lineWidth = 40; b.save(); b.translate(5, 7); b.stroke(); b.restore(); b.strokeStyle = '#8a5a34'; b.lineWidth = 38; b.stroke(); b.strokeStyle = '#b07c4c'; b.lineWidth = 34; b.stroke(); }
      if(lit){ path(0); b.strokeStyle = 'rgba(150,255,90,.75)'; b.lineWidth = 30; b.stroke(); b.strokeStyle = 'rgba(225,255,170,.65)'; b.lineWidth = 9; b.stroke(); }
      for(let i = 0; i < 8; i++){ const t = (i + 0.5) / 8, m = pt(t), k = P[Math.round(t * N)]; b.save(); b.translate(m[0], m[1]); b.rotate(Math.atan2(k[3], k[2])); rect(b, -14, -2.4, 28, 6, 'rgba(40,25,10,.35)'); rect(b, -14, -3, 28, 5.4, lin(b, 0, -3, 0, 2.4, ['#a06f42', '#6b4424'])); b.restore(); }
      [-8, 8].forEach(d => { path(d); b.strokeStyle = 'rgba(30,24,20,.5)'; b.lineWidth = 5.4; b.stroke(); b.strokeStyle = '#7d8792'; b.lineWidth = 4; b.stroke(); path(d - 0.5); b.strokeStyle = '#f2f6f9'; b.lineWidth = 1.5; b.stroke(); });
    }
    const seg = (x0, x1, y) => t => [x0 + (x1 - x0) * t, y];
    function paintRails(b){
      const [x0, x1] = XB, ys = cy(L.startY), yg = cy(L.goalY); for(let x = PADX; x > x0 - 100; x -= 100) railOn(b, seg(x - 100, x, ys), true); railOn(b, seg(GX, GX + 98, yg), complete); [[-7], [7]].forEach(() => 0); rbox(b, GX + 96, yg - 17, 9, 34, 3, lin(b, GX + 96, 0, GX + 105, 0, ['#ff7a66', '#a01c12'])); rbox(b, GX + 91, yg - 12, 6, 7, 2, '#39414b'); rbox(b, GX + 91, yg + 5, 6, 7, 2, '#39414b');
      L.cells.forEach(c => { const k = key(c.x, c.y), conn = connOf(c), f = feats.find(q => q.x === c.x && q.y === c.y); if(c.gap){ const X = PADX + c.x * C, Y = PADY + c.y * C; rbox(b, X + 7, Y + 8, 86, 86, 15, 'rgba(70,50,20,.25)'); rbox(b, X + 6, Y + 6, 88, 88, 15, lin(b, 0, Y, 0, Y + 90, conn ? ['#d8c594', '#c0a86e'] : ['#efdcaa', '#d9bf82'])); b.setLineDash([11, 7]); b.strokeStyle = '#f2b21c'; b.lineWidth = 4; box(b, X + 6, Y + 6, 88, 88, 15); b.stroke(); b.setLineDash([]); if(!conn){ for(let i = 0; i < 14; i++){ oval(b, X + 16 + hash(i + c.x) * 68, Y + 16 + hash(i + 40 + c.y) * 68, 1.8); b.fillStyle = 'rgba(120,85,40,.3)'; b.fill(); } b.strokeStyle = '#a8730c'; b.lineWidth = 8; b.lineCap = 'round'; b.beginPath(); b.moveTo(X + 37, Y + 50); b.lineTo(X + 63, Y + 50); b.moveTo(X + 50, Y + 37); b.lineTo(X + 50, Y + 63); b.stroke(); b.strokeStyle = '#fff3c4'; b.lineWidth = 3.4; b.stroke(); } } if(conn) railOn(b, curve(conn[0], conn[1], c.x, c.y), L.lit.has(k), {bridge: f && f.kind === 'bro'}); });
    }
    function hill(f, back){
      const X = cx(f.x), Y = cy(f.y); if(back){ g.fillStyle = 'rgba(20,40,20,.25)'; oval(g, X + 8, Y + (f.hz ? 24 : 40), 56, 16); g.fill(); return; }
      const top = Y - 74, bot = Y + (f.hz ? 32 : 46), d = `M${X - 48} ${bot} C${X - 56} ${Y - 6} ${X - 40} ${top + 8} ${X - 8} ${top} C${X + 26} ${top - 4} ${X + 54} ${Y - 14} ${X + 48} ${bot} Q${X} ${bot + 12} ${X - 48} ${bot} Z`, P = new Path2D(d); g.fillStyle = lin(g, X - 50, top, X + 46, bot, ['#a4d872', '#6fae4c', '#3f7a36']); g.fill(P); g.save(); g.clip(P); for(let i = 0; i < 26; i++) blob(g, X - 46 + hash(i + f.x) * 92, top + 8 + hash(i + 20) * (bot - top), 9 + hash(i + 5) * 12, i % 2 ? '200,240,140' : '50,110,44', 0.3, 0.5); [[-20, 30, 13], [16, 18, 10], [24, 60, 12]].forEach(([a, b, r]) => poly(g, [[X + a - r, top + b + r * 0.7], [X + a - r * 0.5, top + b - r * 0.6], [X + a + r * 0.5, top + b - r * 0.7], [X + a + r, top + b + r * 0.6]], '#a9adb2')); g.restore();
      if(f.hz) [-1, 1].forEach(q => { oval(g, X + q * 46, Y - 8, 9, 27); g.fillStyle = lin(g, 0, Y - 34, 0, Y + 18, ['#d9d4c8', '#8f897c']); g.fill(); g.strokeStyle = '#5d584e'; g.lineWidth = 1.4; g.stroke(); oval(g, X + q * 48, Y - 6, 5.4, 21); g.fillStyle = '#14161a'; g.fill(); });
      else { g.beginPath(); g.moveTo(X - 26, bot + 3); g.lineTo(X - 26, bot - 22); g.arc(X, bot - 22, 26, Math.PI, 0); g.lineTo(X + 26, bot + 3); g.closePath(); g.fillStyle = lin(g, 0, bot - 48, 0, bot, ['#e4dfd3', '#8f897c']); g.fill(); g.strokeStyle = '#5d584e'; g.lineWidth = 1.4; g.stroke(); for(let i = 0; i < 7; i++){ const a = Math.PI + i * Math.PI / 6; g.beginPath(); g.moveTo(X + Math.cos(a) * 19, bot - 22 + Math.sin(a) * 19); g.lineTo(X + Math.cos(a) * 26, bot - 22 + Math.sin(a) * 26); g.stroke(); } g.beginPath(); g.moveTo(X - 19, bot + 3); g.lineTo(X - 19, bot - 21); g.arc(X, bot - 21, 19, Math.PI, 0); g.lineTo(X + 19, bot + 3); g.closePath(); g.fillStyle = '#14161a'; g.fill(); }
      put(g, 'spr1', X + 14, top + 32, 0.36); put(g, 'spr0', X - 16, top + 42, 0.32);
    }
    // Broräcket: en rad stolpar och en balk på var sida om spåret.
    function truss(f, q){ const X = cx(f.x), Y = cy(f.y), c = '#c8412f'; if(f.hz){ const y = Y + q * 20; for(let i = 0; i <= 4; i++) rect(g, X - 46 + i * 22, y - 15, 4, 17, mix(c, -0.25)); g.strokeStyle = mix(c, -0.3); g.lineWidth = 2; g.beginPath(); for(let i = 0; i < 4; i++){ g.moveTo(X - 44 + i * 22, y); g.lineTo(X - 22 + i * 22, y - 13); } g.stroke(); rbox(g, X - 49, y - 18, 98, 5, 2, lin(g, 0, y - 18, 0, y - 13, ['#ff8a76', c])); } else { const x = X + q * 21; for(let i = 0; i <= 4; i++) rect(g, x - 2, Y - 46 + i * 22 - 14, 4, 17, mix(c, -0.25)); rbox(g, x - 2.5, Y - 64, 5, 96, 2, lin(g, x - 2, 0, x + 3, 0, ['#ff8a76', c])); } }
    // Bommar: två armar som fälls över vägen, med blinkande lampor, och en bil som väntar.
    function barrier(f, q){ const X = cx(f.x), Y = cy(f.y), bx = f.hz ? X + q * -25 : X + q * 32, by = f.hz ? Y + q * 32 : Y + q * 25, a = 1.35 * (1 - f.arm), sg = f.hz ? q : 0, blink = f.near && Math.floor(clock * 4) % 2; shad(g, bx, by + 3, 7, 3); rect(g, bx - 2, by - 30, 4, 32, lin(g, bx - 2, 0, bx + 2, 0, ['#ffffff', '#8b95a0'])); g.save(); g.translate(bx, by - 10); if(f.hz){ g.scale(sg, 1); g.rotate(-a); for(let i = 0; i < 6; i++) rect(g, i * 8, -2.4, 8, 4.8, i % 2 ? '#fff' : '#e02a1c'); } else for(let i = 0; i < 6; i++){ const u = i * 8 * f.arm, z = i * 8 * (1 - f.arm); rect(g, -2.4, -q * u - z - (q > 0 ? 8 * f.arm : 0) - (1 - f.arm) * 8, 4.8, 8, i % 2 ? '#fff' : '#e02a1c'); } g.restore(); rbox(g, bx - 9, by - 38, 18, 9, 3, '#1b1d21'); [-1, 1].forEach(k => { oval(g, bx + k * 4.6, by - 33.5, 3.2); const on = f.near && (blink ? k > 0 : k < 0); g.fillStyle = on ? '#ff3a28' : '#5a1814'; g.fill(); if(on) blob(g, bx + k * 4.6, by - 33.5, 16, '255,60,40', 0.7, 0.3); }); }
    function carWait(f){ const X = cx(f.x), Y = cy(f.y), drive = (1 - f.arm), q = f.hz ? 1 : -1, x = f.hz ? X + 8 : X - 68, y = f.hz ? Y + 74 : Y + 7, a = f.hz ? -Math.PI / 2 : 0, c = ['#f5c02e', '#2fa8a4', '#ff7ab0', '#8a5bd0'][L.num % 4]; stack(g, x, y, a, sk => { sk(0, () => { g.fillStyle = 'rgba(0,0,0,.3)'; box(g, -17, -8, 36, 19, 5); g.fill(); }); for(let z = 1; z < 4; z += 1.3) sk(z, () => { g.fillStyle = '#15171b'; [-10, 10].forEach(u => { box(g, u - 4, -9, 8, 18, 2); g.fill(); }); }); slab(g, sk, 3, 10, 34, 17, 5, c); for(let z = 10; z < 15; z += 1.3) sk(z, () => { g.fillStyle = '#3f6a88'; box(g, -10, -7.4, 19, 14.8, 4); g.fill(); }); slab(g, sk, 15, 17, 14, 13, 4, c, -1); sk(9, () => { g.fillStyle = '#fff6b8'; g.fillRect(16, -7, 2, 4); g.fillRect(16, 3, 2, 4); }); }); }
    const bubble = (x, y, t, c) => { g.font = '900 14px system-ui,sans-serif'; const w = g.measureText(t).width + 18; x = Math.min(x, VW - w - 4); rbox(g, x, y + 2, w, 24, 10, 'rgba(0,0,0,.18)'); poly(g, [[x + 6, y + 18], [x - 5, y + 32], [x + 18, y + 22]], '#fff'); rbox(g, x, y, w, 24, 10, '#fff'); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x + w / 2, y + 12.6); };
    function rider(p, x, y, r, happy, t){ g.save(); g.translate(x, y); drawAnimal(g, p.a, r, happy, t); g.restore(); }
    function draw(){
      const bk = [L.num, L.startY, cv.width, cv.height, L.cells.length].join('|'); if(bgKey !== bk){ bgCv = layer(paintGround); bgKey = bk; railKey = ''; } if(!railKey){ railCv = layer(b => { b.setTransform(1, 0, 0, 1, 0, 0); b.drawImage(bgCv, 0, 0); b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr); paintRails(b); }); railKey = 'x'; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(railCv, 0, 0); g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      const E = [], add = (y, f) => E.push([y, f]), [x0, x1, y0, y1] = XB, hop = i => jump > 0 ? Math.abs(Math.sin(jump * 14 + i)) * 9 * jump : 0;
      decor.forEach((d, i) => { if(d.x < x0 - 60 || d.x > x1 + 60 || d.y < y0 - 10 || d.y > y1 + 120) return; add(d.y, () => { put(g, d.k, d.x, d.y - (d.an ? hop(i) + (Math.sin(clock * 1.3 + i * 2) > 0.96 ? 2 : 0) : 0), d.z); if(d.k === 'mill'){ g.save(); g.translate(d.x, d.y - 55 * d.z); g.rotate(clock * 0.9); for(let q = 0; q < 4; q++){ g.rotate(Math.PI / 2); rect(g, -1.4, -34, 2.8, 34, '#6b4424'); rect(g, 1.4, -33, 7.6, 24, 'rgba(255,250,235,.92)'); g.strokeStyle = 'rgba(107,68,36,.6)'; g.lineWidth = 0.8; for(let z = -29; z < -9; z += 5){ g.beginPath(); g.moveTo(1.4, z); g.lineTo(9, z); g.stroke(); } } g.restore(); } }); });
      const ys = cy(L.startY), yg = cy(L.goalY); add(ys - 22, () => put(g, 'st0', 52, ys - 22, 0.95)); add(yg - 22, () => put(g, 'st1', GX + 52, yg - 22, 0.95));
      feats.forEach(f => { const Y = cy(f.y); if(f.kind === 'tunnel'){ add(Y - 60, () => hill(f, true)); add(Y + (f.hz ? 34 : 38), () => hill(f)); } if(f.kind === 'bro'){ add(Y - (f.hz ? 21 : 60), () => truss(f, -1)); add(Y + (f.hz ? 21 : 60), () => truss(f, 1)); } if(f.kind === 'bom'){ add(Y - 30, () => barrier(f, -1)); add(Y + 32, () => barrier(f, 1)); add(Y + (f.hz ? 74 : 8), () => carWait(f)); } });
      // Hållplatserna och djuren som väntar.
      pass.forEach(p => { add(p.y, () => put(g, 'stop', p.x, p.y, 0.9)); if(!p.on) add(p.y + 1, () => { rider(p, p.x - 8, p.y - 19 - Math.abs(Math.sin(clock * 3 + p.n * 2)) * 4 - hop(p.n), 14, jump > 0, clock + p.n); if(Math.sin(clock * 0.9 + p.n * 2.1) > 0.55) bubble(p.x + 6, p.y - 62, 'Ta med mig!', '#1f5fae'); }); });
      // Tåget.
      const ws = wagons(), [lx, ly, la] = pose(s), shake = v > 5 ? Math.sin(clock * 34) * 0.5 : 0; add(ly + 4, () => loco(g, lx, ly + shake, la, color, clock)); ws.forEach((k, i) => { const [x, y, a] = wpos(i); add(y + 4, () => { WAGONS[k].draw(g, x, y + (v > 5 ? Math.sin(clock * 30 + i * 2) * 0.4 : 0), a, clock); pass.forEach(p => { if(!p.on || p.off || p.n % ws.length !== i || boarding && boarding.p === p && boarding.t < 0.75) return; const q = p.n >= ws.length ? 11 : ws.length < pass.length && p.n === 0 ? -4 : 0; rider(p, x + Math.cos(a) * (12 - q), y + Math.sin(a) * (12 - q) - WAGONS[k].seat - 9, 11, true, clock + p.n); }); }); });
      if(boarding && boarding.t < 0.75){ const p = boarding.p, i = p.n % ws.length, [x, y, a] = wpos(i), k = boarding.t / 0.75; add(9999, () => rider(p, p.x - 8 + (x + Math.cos(a) * 12 - p.x + 8) * k, p.y - 19 + (y - WAGONS[ws[i]].seat - 9 - p.y + 19) * k - Math.sin(k * Math.PI) * 46, 14 - 3 * k, true, clock)); }
      // Framme: djuren hoppar av och jublar på perrongen.
      if(phase === 'done') pass.forEach(p => { if(!p.off || !p.on) return; const k = Math.max(0, Math.min(1, (clock - p.off - 0.25 - p.n * 0.3) / 0.7)), i = p.n % ws.length, [x, y] = wpos(i), tx = GX + 14 + p.n * 30, ty = yg + 48; add(k < 1 ? 9999 : ty, () => { const j = k >= 1 ? Math.abs(Math.sin(clock * 6 + p.n)) * 10 : 0; if(k >= 1) shad(g, tx, ty + 15, 11, 3); rider(p, x + (tx - x) * k, y - 30 + (ty - y + 30) * k - Math.sin(k * Math.PI) * 50 - j, 11 + 4 * k, true, clock + p.n); }); });
      E.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
      puffs2.forEach(p => { const k = p.t / p.T; blob(g, p.x + 2, p.y + 3, p.r + k * 17, '150,160,172', (1 - k) * 0.5, 0.5); blob(g, p.x, p.y, p.r + k * 15, '255,255,255', (1 - k) * 0.9, 0.55); });
      // Pilen visar luckan där tåget väntar.
      if(phase !== 'done' && !complete){ const last = cellsOn[cellsOn.length - 1]; let nx = 0, ny = L.startY, en = 'L'; if(last){ const c = last.c, cn = connOf(c), pr = cellsOn.length > 1 ? cellsOn[cellsOn.length - 2].c : null, e = pr ? Object.keys(STEP).find(d => c.x + STEP[d][0] === pr.x && c.y + STEP[d][1] === pr.y) : 'L', out = cn.find(d => d !== e); nx = c.x + STEP[out][0]; ny = c.y + STEP[out][1]; } next = key(nx, ny); const X = cx(nx), Y = cy(ny) - 58 - Math.abs(Math.sin(clock * 4)) * 9; g.lineJoin = 'round'; g.beginPath(); [[-7, -26], [7, -26], [7, -8], [16, -8], [0, 10], [-16, -8], [-7, -8]].forEach(([a, b]) => g.lineTo(X + a, Y + b)); g.closePath(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); g.fillStyle = lin(g, 0, Y - 26, 0, Y + 10, ['#ff8a5a', '#d6301f']); g.fill(); }
      if(wig && clock - wig.t < 0.4){ const [a, b] = wig.k.split(',').map(Number); g.strokeStyle = `rgba(255,255,255,${1 - (clock - wig.t) / 0.4})`; g.lineWidth = 5; box(g, PADX + a * C + 6 + Math.sin(clock * 60) * 3, PADY + b * C + 6, 88, 88, 15); g.stroke(); }
      confetti.forEach(p => { if(p.t < 0) return; g.save(); g.translate(p.x, p.y); g.rotate(p.r + p.t * 6); g.globalAlpha = Math.min(1, 2.6 - p.t); rect(g, -4, -2.4 * Math.abs(Math.cos(p.t * 9 + p.r)) - 0.6, 8, 4.8 * Math.abs(Math.cos(p.t * 9 + p.r)) + 1.2, p.c); g.restore(); }); g.globalAlpha = 1;
    }
    let next = null;
    function layout(){ const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return; dpr = Math.min(2, window.devicePixelRatio || 1); if(cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){ cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); sprites.clear(); } scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2; XB = [-ox / scale, (w - ox) / scale, -oy / scale, (h - oy) / scale]; bgKey = railKey = ''; }

    // ---------- Mitt tåg ----------
    function openMy(){
      const cols = $('.tb-cols'), wag = $('.tb-wag'); cols.innerHTML = ''; wag.innerHTML = '';
      LOCOS.forEach(([n, c]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tb-col'; b.style.background = `radial-gradient(circle at 35% 28%,${mix(c, 0.6)},${c} 45%,${mix(c, -0.4)})`; b.setAttribute('aria-label', n); b.setAttribute('aria-pressed', String(c === color)); b.addEventListener('click', () => { color = c; keep('farg', c); tone([660, 880], 0.06); openMy(); }); cols.append(b); });
      $('.tb-hint').textContent = `Tryck på vagnarna i den ordning du vill ha dem, högst ${MAXW}. ${owned < WORDER.length ? 'Varje ny bana ger en ny vagn.' : 'Du har alla vagnar! 🏆'}`;
      WORDER.forEach((k, i) => { const has = i < owned, n = wagons().indexOf(k), b = document.createElement('button'); b.type = 'button'; b.className = 'tb-w' + (has ? '' : ' no'); b.disabled = !has; b.setAttribute('aria-pressed', String(n >= 0)); b.innerHTML = `<canvas width="190" height="130"></canvas><span>${has ? WAGONS[k].name : '???'}</span>${n >= 0 ? `<i>${n + 1}</i>` : ''}`; const q = b.querySelector('canvas').getContext('2d'); q.setTransform(2.2, 0, 0, 2.2, 95, 114); WAGONS[k].draw(q, 0, 0, 0, 0.5); b.addEventListener('click', () => { let o = wagons(); if(n >= 0){ if(o.length < 2){ tone([220], 0.06, 'triangle'); return; } o.splice(n, 1); } else { if(o.length >= MAXW) o.pop(); o.push(k); } order = o; keep('tag', order); tone([523 + i * 30], 0.07, 'triangle'); openMy(); }); wag.append(b); });
      const c = $('.tb-prev'), q = c.getContext('2d'), ws = wagons(), z = 3.6, tot = ws.length * GAP + 62; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.setTransform(z, 0, 0, z, c.width / 2 + (tot / 2 - 34) * z, 186); const y = 0; q.save(); for(let x = -tot - 60; x < 110; x += 100) railOn(q, seg(x, x + 100, y), false); q.restore(); ws.forEach((k, i) => WAGONS[k].draw(q, -GAP * (i + 1) - 2, y, 0, 0.5)); loco(q, 0, y, 0, color, 0); myEl.classList.add('on');
    }
    $('[data-a="train"]').addEventListener('click', () => { tone([523, 659], 0.07); openMy(); }); $('[data-a="close"]').addEventListener('click', () => { myEl.classList.remove('on'); tone([659, 523], 0.06); });
    $('[data-a="new"]').addEventListener('click', () => { if(!L.won){ num++; saveNum(); } load(); }); $('[data-a="next"]').addEventListener('click', () => load()); $('[data-a="again"]').addEventListener('click', () => load(true));
    range.addEventListener('input', () => { thr = range.value / 100; idleT = 0; });
    $('[data-a="horn"]').addEventListener('click', () => { whistle(); jump = 1; steam(3, true); }); $('[data-a="steam"]').addEventListener('click', () => { hiss(0.16, 0.8, 3200); steam(12, true); });
    cv.addEventListener('pointerdown', e => { e.preventDefault(); actx(); const r = cv.getBoundingClientRect(), k = area.clientWidth / r.width, px = ((e.clientX - r.left) * k - ox) / scale, py = ((e.clientY - r.top) * k - oy) / scale, x = Math.floor((px - PADX) / C), y = Math.floor((py - PADY) / C), c = grid.get(key(x, y)); if(c && c.gap){ tapGap(key(x, y)); return; } const [lx, ly] = pose(s); if(Math.hypot(px - lx, py - ly + 15) < 45){ whistle(); jump = 1; steam(2, true); return; } if(c) tone([200], 0.04, 'triangle'); });
    cv.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); if(next && !complete) tapGap(next); } if(e.key === 'ArrowUp' || e.key === 'ArrowDown'){ e.preventDefault(); range.value = +range.value + (e.key === 'ArrowUp' ? 10 : -10); thr = range.value / 100; } });
    let raf = 0, last = 0, fr = 0;
    function frame(t){ raf = requestAnimationFrame(frame); const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; if(myEl.classList.contains('on')) return; step(dt); if(v > 0 || boarding || confetti.length || jump > 0 || ++fr % 2 === 0) draw(); }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); load(); raf = requestAnimationFrame(frame);

    return {
      stop(){ timers.forEach(clearTimeout); clearTimeout(noteT); cancelAnimationFrame(raf); if(ro) ro.disconnect(); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {level: () => L, tapGap, state: () => ({s, v, sMax, complete, phase, num, owned, order: wagons(), on: pass.filter(p => p.on).length, pass: pass.length, feats: feats.map(f => f.kind + (f.hz ? '-' : '|')), gaps: L.cells.filter(c => c.gap).length, next}), setNum: n => { num = n; load(); }, setThr: x => { thr = x; range.value = x * 100; }, own: n => { owned = n; },
        solveOne: () => { if(complete || !next) return false; const c = grid.get(next); if(!c || !c.gap) return false; const want = pieceKey(c.conn), i = PIECES.findIndex(p => pieceKey(p) === want); for(let n = 0; n < 7 && (!placed.has(next) || placed.get(next) !== i); n++) tapGap(next); return true; }}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'tagbanan', title: 'Tågbanan', icon: '🚂',
    about: 'Lägg rälsbitar i luckorna så att tåget kommer fram. Tåget följer med så långt rälsen räcker, hämtar djur vid hållplatserna och åker genom tunnlar, över broar och förbi bommar. Styr farten, tuta och släpp ut ånga. Varje klarad bana ger en ny vagn till tåget. Liten: 2–3 luckor. Stor: större bana och fler luckor.',
    start
  });
})();

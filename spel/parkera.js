/* Parkera – liten nivå: dra varje bil till parkeringsrutan med samma färg.
   Stor nivå: Ut ur garaget, ett skjutpussel där den röda bilen ska ut; 10 banor, alla lösta i förväg.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.pk{height:100%;display:flex;flex-direction:column;gap:12px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.pk-top{display:flex;align-items:center;gap:12px;min-height:48px;flex-wrap:wrap}
.pk-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.pk-banor{display:flex;gap:6px;flex-wrap:wrap}
.pk-bana{width:36px;height:36px;border-radius:50%;border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;font-size:1rem;cursor:pointer;
  box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:grid;place-items:center;padding:0}
.pk-bana.done{background:var(--done,#F2B33D);color:#2B1E00;box-shadow:none}
.pk-bana.cur{box-shadow:0 0 0 3px var(--sky,#DCEAF6),0 0 0 6px var(--accent,#2F6FD6)}
.pk-new{border:2px solid var(--line,#C6D1DF);background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;border-radius:999px;padding:5px 14px;cursor:pointer;flex:none}
.pk-new.sure{background:var(--done,#F2B33D);border-color:var(--done,#F2B33D);color:#2B1E00}
.pk-tips{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-weight:800;border-radius:999px;padding:7px 16px;min-height:40px;cursor:pointer;flex:none}
.pk-tips.vink{animation:pk-vink 1.1s ease-in-out 4}
@keyframes pk-vink{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(242,179,61,.7)}50%{transform:scale(1.12);box-shadow:0 0 0 12px rgba(242,179,61,0)}}
.pk-mal{position:absolute;box-sizing:border-box;border:5px dashed #ffd84a;border-radius:16px;background:rgba(255,216,74,.22);pointer-events:none}
.pk-veh.tips{z-index:4;animation:pk-lys 1s ease-in-out infinite}
@keyframes pk-lys{0%,100%{filter:drop-shadow(0 0 3px #ffd84a)}50%{filter:drop-shadow(0 0 9px #ffe27a) drop-shadow(0 0 9px #ffd84a)}}
.pk-pil{position:absolute;pointer-events:none;z-index:6}
.pk-pil svg{display:block;width:100%;height:100%;animation:pk-pil 1s ease-in-out infinite}
@keyframes pk-pil{0%,100%{transform:translateX(-9%)}50%{transform:translateX(9%)}}
.pk-area{flex:1;min-height:0;position:relative;touch-action:none}
.pk-lot{position:absolute;inset:0;border-radius:24px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"),radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.12),transparent 60%),linear-gradient(#6b727b,#4e545c);box-shadow:inset 0 0 0 6px #9aa1aa,inset 0 0 0 9px #f5c02e}
.pk-road{position:absolute;left:12px;right:12px;height:0;border-top:5px dashed rgba(245,192,46,.85)}
.pk-spot{position:absolute;box-sizing:border-box;border:5px solid rgba(250,252,255,.92);border-bottom:0;border-radius:4px 4px 0 0;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.pk-spot .mark{width:46%;aspect-ratio:1;border-radius:50%;opacity:.88;box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 0 0 4px rgba(255,255,255,.75)}
.pk-car{position:absolute;cursor:grab;touch-action:none;transition:left .3s ease,top .3s ease;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}
.pk-car svg{width:100%;height:100%;display:block;pointer-events:none}
.pk-car.drag{transition:none;z-index:5;cursor:grabbing;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3))}
.pk-car.parked{cursor:default}
.pk-board{position:absolute;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"),linear-gradient(135deg,#a3aab3,#7f868f);border-radius:14px;box-shadow:0 0 0 10px #4a5059,0 0 0 13px #f5c02e,0 8px 22px 13px rgba(0,0,0,.25)}
.pk-cell{position:absolute;box-sizing:border-box;border:1.5px solid rgba(255,255,255,.28)}
.pk-exit{position:absolute;display:grid;place-items:center;font-weight:800;color:#fff;background:linear-gradient(#6fc161,#3f8a35);border-radius:0 12px 12px 0;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 3px 0 #2e6a27;text-shadow:0 1px 0 rgba(0,0,0,.3)}
.pk-veh{position:absolute;cursor:grab;touch-action:none;transition:left .25s ease,top .25s ease;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
.pk-veh svg{width:100%;height:100%;display:block;pointer-events:none}
.pk-veh.drag{transition:none;z-index:5;cursor:grabbing}
.pk-veh.out{transition:left .9s ease-in}
.pk-car:focus-visible,.pk-veh:focus-visible,.pk button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.pk-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;
  background:rgba(220,234,246,0.70);background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);border-radius:inherit;z-index:10}
.pk-end.on{display:flex}
.pk-end .big{font-size:clamp(2.4rem,8vmin,4.5rem);font-weight:800;line-height:1;text-shadow:0 0 12px var(--sky,#DCEAF6)}
.pk-end .stars{font-size:clamp(2.4rem,8vmin,4.5rem);line-height:1}
.pk-end.on .stars{animation:pk-hop .8s ease-out 2}
.pk-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.3rem;font-weight:800;border-radius:18px;padding:12px 26px;cursor:pointer;margin-top:8px}
@keyframes pk-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px)}}
@media (prefers-reduced-motion: reduce){ .pk-car,.pk-veh{transition:none} .pk-end.on .stars,.pk-tips.vink,.pk-veh.tips,.pk-pil svg{animation:none} .pk-veh.tips{filter:drop-shadow(0 0 8px #ffd84a)} }`;

  const COLORS = [
    {name: 'Röd', fill: '#e8473c'}, {name: 'Blå', fill: '#3b7fe0'}, {name: 'Gul', fill: '#f5c02e'},
    {name: 'Grön', fill: '#43b55a'}, {name: 'Lila', fill: '#9a5bd6'}, {name: 'Orange', fill: '#f28a2e'}
  ];
  // Övriga fordon i garaget: olika färger, ingen röd, så att den röda bilen syns tydligt.
  const OTHER = ['#3b7fe0', '#43b55a', '#f5c02e', '#9a5bd6', '#f28a2e', '#2bb3b1', '#8a5a2b', '#e86fa6', '#6f7882', '#1f4e8c', '#a3c94a'];

  // Ut ur garaget: 6 × 6 rutor, utgång till höger på rad 3. Varje fordon är [rad, kolumn, längd, riktning];
  // det första är den röda bilen. moves är det minsta antalet drag, uträknat i förväg.
  const BANOR = [
    {moves: 2, v: [[2, 2, 2, 'h'], [1, 0, 3, 'h'], [5, 4, 2, 'h'], [1, 5, 2, 'v'], [0, 4, 2, 'v'], [4, 4, 2, 'h'], [4, 1, 2, 'h'], [5, 0, 3, 'h']]},
    {moves: 3, v: [[2, 2, 2, 'h'], [5, 2, 2, 'h'], [0, 1, 2, 'h'], [0, 0, 2, 'v'], [1, 5, 2, 'v'], [3, 2, 2, 'v'], [0, 3, 2, 'v'], [2, 1, 3, 'v'], [2, 4, 2, 'v']]},
    {moves: 4, v: [[2, 0, 2, 'h'], [4, 3, 2, 'v'], [3, 4, 2, 'v'], [2, 2, 2, 'v'], [4, 5, 2, 'v'], [1, 0, 3, 'h'], [1, 3, 2, 'v'], [0, 3, 2, 'h'], [5, 0, 2, 'h']]},
    {moves: 5, v: [[2, 0, 2, 'h'], [3, 4, 2, 'h'], [1, 3, 2, 'v'], [5, 1, 2, 'h'], [0, 3, 2, 'h'], [1, 1, 2, 'h'], [0, 0, 2, 'h'], [3, 2, 2, 'h'], [4, 3, 2, 'h'], [4, 0, 2, 'v'], [1, 5, 2, 'v']]},
    {moves: 6, v: [[2, 1, 2, 'h'], [4, 3, 3, 'h'], [0, 0, 2, 'v'], [0, 1, 2, 'h'], [2, 4, 2, 'v'], [1, 2, 3, 'h'], [0, 4, 2, 'h'], [4, 2, 2, 'v'], [3, 1, 2, 'v']]},
    {moves: 7, v: [[2, 0, 2, 'h'], [3, 3, 3, 'v'], [1, 2, 2, 'v'], [4, 2, 2, 'v'], [2, 5, 2, 'v'], [0, 1, 2, 'h'], [2, 4, 2, 'v'], [0, 4, 2, 'h'], [1, 0, 2, 'h'], [1, 4, 2, 'h'], [4, 5, 2, 'v']]},
    {moves: 8, v: [[2, 0, 2, 'h'], [3, 1, 2, 'h'], [0, 4, 3, 'v'], [3, 5, 2, 'v'], [3, 0, 3, 'v'], [1, 5, 2, 'v'], [1, 2, 2, 'v'], [3, 3, 3, 'v'], [0, 0, 3, 'h']]},
    {moves: 10, v: [[2, 2, 2, 'h'], [4, 4, 2, 'v'], [0, 2, 2, 'v'], [1, 5, 2, 'v'], [4, 5, 2, 'v'], [3, 1, 2, 'h'], [0, 3, 2, 'v'], [4, 1, 2, 'h'], [1, 4, 2, 'v'], [0, 4, 2, 'h'], [5, 2, 2, 'h'], [1, 1, 2, 'v']]},
    {moves: 12, v: [[2, 0, 2, 'h'], [3, 3, 2, 'h'], [5, 2, 2, 'h'], [4, 1, 3, 'h'], [0, 3, 3, 'h'], [1, 4, 2, 'v'], [1, 2, 2, 'h'], [0, 0, 2, 'h'], [4, 5, 2, 'v'], [1, 0, 2, 'h'], [4, 0, 2, 'v'], [2, 2, 2, 'v']]},
    {moves: 14, v: [[2, 1, 2, 'h'], [2, 3, 2, 'v'], [0, 1, 3, 'h'], [4, 3, 2, 'h'], [4, 5, 2, 'v'], [1, 4, 2, 'h'], [3, 0, 3, 'v'], [1, 0, 2, 'h'], [2, 5, 2, 'v'], [3, 2, 2, 'v'], [0, 4, 2, 'h'], [5, 1, 2, 'h']]}
  ];
  const OTHER_NAMN = ['blå', 'gröna', 'gula', 'lila', 'orangea', 'turkosa', 'bruna', 'rosa', 'gråa', 'mörkblå', 'ljusgröna'];
  const N = 6, EXIT_ROW = 2;

  // Kortaste vägen ut från ett läge (bredden först). Ett drag är att flytta ett fordon, oavsett hur långt.
  // Ger dragen som [fordon, ny plats]. Alla drag går att göra baklänges, så det finns alltid en väg ut.
  function losning(vs, start){
    const nyckel = p => p.reduce((a, x) => a * 6 + x, 0), sett = new Set([nyckel(start)]), ko = [{p: start, fran: null, drag: null}], g = new Uint8Array(36);
    for(let q = 0; q < ko.length; q++){
      const n = ko[q], p = n.p;
      if(p[0] + vs[0].len === N){ const ut = []; for(let k = n; k.drag; k = k.fran) ut.unshift(k.drag); return ut; }
      g.fill(0); vs.forEach((v, i) => { for(let k = 0; k < v.len; k++) g[v.d === 'h' ? v.r * 6 + p[i] + k : (p[i] + k) * 6 + v.c] = 1; });
      vs.forEach((v, i) => {
        const fri = x => !g[v.d === 'h' ? v.r * 6 + x : x * 6 + v.c];
        const ny = x => { const t = p.slice(); t[i] = x; const k = nyckel(t); if(!sett.has(k)){ sett.add(k); ko.push({p: t, fran: n, drag: [i, x]}); } };
        for(let x = p[i] - 1; x >= 0 && fri(x); x--) ny(x);
        for(let x = p[i] + 1; x + v.len <= N && fri(x + v.len - 1); x++) ny(x);
      });
    }
    return [];
  }

  // Bilar och lastbilar sedda uppifrån, ritade åt höger. len är antal rutor. Samma ritstil som Bygg bilen:
  // blank lack som är ljusast längs mitten (taket och huven buktar), tonade rutor med reflexer, backspeglar,
  // LED-lampor och däck som sticker ut lite på sidorna. Nyanserna räknas fram ur färgen.
  const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const rgbHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => rgbHex(hexRgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  let vid = 0;
  function vehicleSvg(fill, len, dir){
    const L = 100 * len, truck = len >= 3, id = 'pkv' + (vid++);
    const hi = mix(fill, 0.5), dk = mix(fill, -0.38), ed = mix(fill, -0.65);
    const defs = `<defs>
      <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".2" stop-color="${fill}"/><stop offset=".45" stop-color="${hi}"/><stop offset=".55" stop-color="${mix(fill, 0.3)}"/><stop offset=".8" stop-color="${fill}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
      <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(fill, -0.15)}"/><stop offset=".4" stop-color="${mix(fill, 0.55)}"/><stop offset="1" stop-color="${mix(fill, -0.1)}"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a7f96"/><stop offset=".45" stop-color="#22303f"/><stop offset="1" stop-color="#0d131a"/></linearGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c0c9"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aab1ba"/></linearGradient>
      <radialGradient id="${id}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
    const tire = (x, y) => `<rect x="${x}" y="${y}" width="28" height="12" rx="4" fill="#15171a"/><path d="M${x + 4} ${y + 2} v8 M${x + 10} ${y + 2} v8 M${x + 16} ${y + 2} v8 M${x + 22} ${y + 2} v8" stroke="#3a3d42" stroke-width="2"/>`;
    const wheels = tire(22, 1) + tire(22, 87) + tire(L - 52, 1) + tire(L - 52, 87);
    // Fronten (huv, vindruta, speglar, strålkastare) börjar vid x0 och slutar vid L.
    const front = x0 => `
      <path d="M${L - 64} 22 Q${L - 52} 50 ${L - 64} 78" stroke="${ed}" stroke-width="1.4" fill="none" opacity=".55"/>
      <path d="M${x0} 20 L${x0 + 18} 26 L${x0 + 18} 74 L${x0} 80 Q${x0 - 4} 50 ${x0} 20 Z" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="1.6"/>
      <path d="M${x0 + 3} 30 L${x0 + 14} 34 L${x0 + 14} 46 L${x0 + 2} 44 Z" fill="#fff" opacity=".2"/>
      <ellipse cx="${x0 + 2}" cy="8" rx="7" ry="4" fill="${fill}" stroke="${ed}" stroke-width="1.2"/><ellipse cx="${x0 + 2}" cy="92" rx="7" ry="4" fill="${fill}" stroke="${ed}" stroke-width="1.2"/>
      <path d="M${L - 20} 16 Q${L - 8} 17 ${L - 6} 26 L${L - 14} 30 Q${L - 18} 22 ${L - 22} 20 Z" fill="#eaf6ff" stroke="#3b4048" stroke-width="1"/>
      <path d="M${L - 20} 84 Q${L - 8} 83 ${L - 6} 74 L${L - 14} 70 Q${L - 18} 78 ${L - 22} 80 Z" fill="#eaf6ff" stroke="#3b4048" stroke-width="1"/>
      <ellipse cx="${L - 40}" cy="42" rx="18" ry="5" fill="url(#${id}s)"/>`;
    let body;
    if(truck){
      body = `
      <rect x="6" y="10" width="${L - 96}" height="80" rx="6" fill="url(#${id}b)" stroke="#5b6470" stroke-width="1.6"/>
      ${Array.from({length: Math.floor((L - 110) / 14)}, (_, k) => `<path d="M${16 + k * 14} 14 V86" stroke="#000" stroke-opacity=".1" stroke-width="1.5"/>`).join('')}
      <rect x="6" y="44" width="${L - 96}" height="12" fill="${fill}"/><rect x="6" y="44" width="${L - 96}" height="2.5" fill="#fff" opacity=".45"/>
      <rect x="${L - 88}" y="12" width="6" height="76" fill="#3a3f47"/>
      <rect x="${L - 84}" y="12" width="78" height="76" rx="16" fill="url(#${id}p)" stroke="${ed}" stroke-width="1.6"/>
      <rect x="${L - 80}" y="22" width="22" height="56" rx="6" fill="url(#${id}r)"/>
      ${front(L - 56)}
      <rect x="6" y="12" width="5" height="10" rx="2" fill="#d42a1e"/><rect x="6" y="78" width="5" height="10" rx="2" fill="#d42a1e"/>`;
    }else{
      body = `
      <rect x="4" y="12" width="${L - 8}" height="76" rx="24" fill="url(#${id}p)" stroke="${ed}" stroke-width="1.6"/>
      <path d="M30 22 L42 20 L42 80 L30 78 Q26 50 30 22 Z" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="1.4"/>
      <rect x="44" y="20" width="${L - 118}" height="60" rx="10" fill="url(#${id}r)" stroke="${ed}" stroke-width="1"/>
      <path d="M44 16 L${L - 74} 16 L${L - 74} 20 L44 20 Z M44 80 L${L - 74} 80 L${L - 74} 84 L44 84 Z" fill="#1a2330"/>
      <ellipse cx="${(L - 74 + 44) / 2}" cy="38" rx="${(L - 118) / 2 - 6}" ry="5" fill="url(#${id}s)"/>
      <path d="M${L / 2 + 6} 13 v3 M${L / 2 + 6} 84 v3" stroke="${ed}" stroke-width="1.4"/>
      ${front(L - 74)}
      <path d="M8 22 Q6 26 6 32 L12 30 Q12 25 16 22 Z M8 78 Q6 74 6 68 L12 70 Q12 75 16 78 Z" fill="#d42a1e" stroke="#5a0f0a" stroke-width=".8"/>`;
    }
    const inner = defs + wheels + body;
    if(dir === 'v') return `<svg viewBox="0 0 100 ${L}" aria-hidden="true"><g transform="translate(100 0) rotate(90)">${inner}</g></svg>`;
    if(dir === 'up') return `<svg viewBox="0 0 100 ${L}" aria-hidden="true"><g transform="translate(0 ${L}) rotate(-90)">${inner}</g></svg>`;
    return `<svg viewBox="0 0 ${L} 100" aria-hidden="true">${inner}</svg>`;
  }

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small';
    const store = opts.storage || {get(){ return null; }, set(){}};

    if(!document.getElementById('pk-css')){
      const s = document.createElement('style'); s.id = 'pk-css'; s.textContent = CSS; document.head.append(s);
    }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'pk';
    el.innerHTML = `
      <div class="pk-top"><div class="pk-title">${level === 'big' ? 'Ut ur garaget' : 'Parkera bilarna'}</div><div class="pk-banor" role="group" aria-label="Banor"></div>${level === 'big' ? '<button type="button" class="pk-tips">💡 Tips</button>' : ''}<button type="button" class="pk-new">Börja om</button></div>
      <div class="pk-area"></div>
      <div class="pk-end" role="dialog" aria-live="polite"><div class="stars">🚗💨</div><div class="big"></div><button type="button"></button></div>`;
    root.append(el);
    const area = el.querySelector('.pk-area'), endEl = el.querySelector('.pk-end'), newBtn = el.querySelector('.pk-new'), banorEl = el.querySelector('.pk-banor');

    // ---------- Ljud ----------
    let ac = null;
    function tone(freqs, vol, type, len){
      if(!opts.sound) return;
      try{
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        freqs.forEach((f, i) => {
          const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * ((len || 0.25) + 0.05);
          o.type = type || 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.14, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + (len || 0.25));
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + (len || 0.25) + 0.02);
        });
      }catch(e){}
    }
    const honk = () => tone([440, 440], 0.07, 'square', 0.12);
    function say(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'sv-SE'; u.rate = 0.95;
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv')));
        if(v) u.voice = v;
        speechSynthesis.speak(u);
      }catch(e){}
    }
    // Fingrets läge i spelytans egna mått (spellabbet kan skala ned spelet).
    function local(e){
      const r = area.getBoundingClientRect(), k = r.width / (area.clientWidth || 1) || 1;
      return {x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k};
    }

    let sureTimer = null;
    function resetBtn(){ clearTimeout(sureTimer); newBtn.classList.remove('sure'); newBtn.textContent = 'Börja om'; }
    function twoTap(action){
      if(!newBtn.classList.contains('sure')){
        newBtn.classList.add('sure'); newBtn.textContent = 'Tryck igen för att börja om';
        sureTimer = setTimeout(resetBtn, 3000);
        return;
      }
      resetBtn(); action();
    }

    let stoppa = () => {};
    const game = level === 'big' ? garage() : parking();

    // =====================================================================
    // Liten nivå: Parkera bilarna
    // =====================================================================
    function parking(){
      banorEl.hidden = true;
      let st = null;
      try{ st = JSON.parse(store.get('parkering') || 'null'); }catch(e){}
      const fresh = () => {
        const colors = COLORS.slice().sort(() => Math.random() - 0.5).slice(0, 5).map(c => c.name);
        return {spots: colors.slice().sort(() => Math.random() - 0.5), cars: colors.slice().sort(() => Math.random() - 0.5), parked: {}};
      };
      if(!st || !Array.isArray(st.spots)) st = fresh();
      const save = () => { try{ store.set('parkering', JSON.stringify(st)); }catch(e){} };
      const col = name => COLORS.find(c => c.name === name);
      let geo = null, carEls = [], spotEls = [];

      function build(){
        area.innerHTML = '<div class="pk-lot"></div><div class="pk-road"></div>';
        spotEls = st.spots.map(name => {
          const d = document.createElement('div'); d.className = 'pk-spot';
          d.innerHTML = '<div class="mark"></div>'; d.querySelector('.mark').style.background = col(name).fill;
          d.style.background = col(name).fill + '33';
          area.append(d); return d;
        });
        carEls = st.cars.map(name => {
          const d = document.createElement('div'); d.className = 'pk-car'; d.tabIndex = 0;
          d.setAttribute('role', 'button'); d.setAttribute('aria-label', `${col(name).name} bil`);
          d.innerHTML = vehicleSvg(col(name).fill, 2, 'up');
          d.addEventListener('pointerdown', e => down(e, name, d));
          d.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); park(name, d, st.spots.indexOf(name)); } });
          area.append(d); return d;
        });
        layout();
      }

      function layout(){
        const W = area.clientWidth, H = area.clientHeight;
        if(!W || !H) return;
        const sw = Math.floor(Math.min(W / 6.2, H * 0.4 / 1.6)), sh = Math.round(sw * 1.6), gap = (W - sw * 5) / 6;
        const carW = Math.round(sw * 0.72), carH = carW * 2;
        geo = {sw, sh, gap, carW, carH, spotY: H * 0.06, carY: H - carH - H * 0.06};
        area.querySelector('.pk-road').style.top = (H * 0.06 + sh + (H * 0.94 - carH - H * 0.06 - sh) / 2) + 'px';
        spotEls.forEach((d, i) => Object.assign(d.style, {left: gap + i * (sw + gap) + 'px', top: geo.spotY + 'px', width: sw + 'px', height: sh + 'px'}));
        carEls.forEach((d, i) => {
          const name = st.cars[i];
          d.style.width = carW + 'px'; d.style.height = carH + 'px';
          if(d.classList.contains('drag')) return;
          if(st.parked[name]){ const j = st.spots.indexOf(name); d.classList.add('parked'); place(d, gap + j * (sw + gap) + (sw - carW) / 2, geo.spotY + (sh - carH) / 2 + sh * 0.08); }
          else place(d, gap + i * (sw + gap) + (sw - carW) / 2, geo.carY);
        });
      }
      const place = (d, x, y) => { d.style.left = x + 'px'; d.style.top = y + 'px'; };

      function down(e, name, d){
        if(st.parked[name]) return;
        e.preventDefault();
        d.setPointerCapture && d.setPointerCapture(e.pointerId);
        const p0 = local(e), x0 = parseFloat(d.style.left), y0 = parseFloat(d.style.top);
        d.classList.add('drag');
        const move = ev => { const p = local(ev); place(d, x0 + p.x - p0.x, y0 + p.y - p0.y); };
        const up = () => {
          d.removeEventListener('pointermove', move); d.removeEventListener('pointerup', up); d.removeEventListener('pointercancel', up);
          d.classList.remove('drag');
          // Närmaste ruta som bilens mitt ligger över.
          const cx = parseFloat(d.style.left) + geo.carW / 2, cy = parseFloat(d.style.top) + geo.carH / 2;
          const j = spotEls.findIndex((s, i) => {
            const sx = geo.gap + i * (geo.sw + geo.gap);
            return cx > sx - geo.gap / 2 && cx < sx + geo.sw + geo.gap / 2 && cy < geo.spotY + geo.sh * 1.15;
          });
          if(j >= 0 && st.spots[j] === name) park(name, d, j);
          else { if(j >= 0) tone([300], 0.05); layout(); }
        };
        d.addEventListener('pointermove', move); d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up);
      }

      function park(name, d, j){
        if(st.parked[name]) return;
        st.parked[name] = true; save();
        honk(); say(`${col(name).name} bil!`);
        layout();
        if(Object.keys(st.parked).length === st.cars.length){
          setTimeout(() => {
            tone([523, 659, 784, 1047]);
            endEl.querySelector('.big').textContent = 'Alla parkerade!';
            endEl.querySelector('button').textContent = 'Parkera igen';
            endEl.classList.add('on');
          }, 700);
          if(typeof opts.onFinish === 'function') opts.onFinish();
        }
      }

      endEl.querySelector('button').addEventListener('click', () => { endEl.classList.remove('on'); st = fresh(); save(); build(); });
      newBtn.addEventListener('click', () => twoTap(() => { endEl.classList.remove('on'); st = fresh(); save(); build(); }));
      build();
      if(Object.keys(st.parked).length === st.cars.length){ endEl.querySelector('.big').textContent = 'Alla parkerade!'; endEl.querySelector('button').textContent = 'Parkera igen'; endEl.classList.add('on'); }
      return {layout};
    }

    // =====================================================================
    // Stor nivå: Ut ur garaget
    // =====================================================================
    function garage(){
      let prog = null;
      try{ prog = JSON.parse(store.get('garage') || 'null'); }catch(e){}
      if(!prog || !Array.isArray(prog.done)) prog = {current: 0, done: [], pos: null};
      prog.done = BANOR.map((_, i) => !!prog.done[i]);
      const saveProg = () => { try{ store.set('garage', JSON.stringify(prog)); }catch(e){} };

      let vs = [], pos = [], els = [], geo = null, won = false;

      // ---------- Tips: visar nästa drag på den kortaste vägen ut från där bilarna står nu ----------
      const tipsBtn = el.querySelector('.pk-tips');
      let tips = null, drag = 0, vinkTimer = null;
      function bortTips(){ tips = null; area.querySelectorAll('.pk-mal,.pk-pil').forEach(d => d.remove()); els.forEach(d => d.classList.remove('tips')); }
      function visaTips(){
        if(won) return;
        bortTips(); vink(false);
        const vag = losning(vs, pos); if(!vag.length) return;
        tips = vag[0]; const [i, till] = tips, v = vs[i], fram = till > pos[i], board = area.querySelector('.pk-board');
        els[i].classList.add('tips');
        const mal = document.createElement('div'); mal.className = 'pk-mal'; board.prepend(mal);
        const pil = document.createElement('div'); pil.className = 'pk-pil'; pil.style.transform = `rotate(${v.d === 'h' ? (fram ? 0 : 180) : (fram ? 90 : -90)}deg)`;
        pil.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 36 H50 V12 L94 50 L50 88 V64 H8 Z" fill="#ffd84a" stroke="#2B1E00" stroke-width="7" stroke-linejoin="round"/></svg>';
        board.append(pil); layoutTips();
        tone([660, 880], 0.07, 'sine', 0.14);
        const vem = i === 0 ? 'den röda bilen' : `den ${OTHER_NAMN[(i - 1) % OTHER_NAMN.length]} ${v.len === 3 ? 'lastbilen' : 'bilen'}`, hall = v.d === 'h' ? (fram ? 'åt höger' : 'åt vänster') : (fram ? 'nedåt' : 'uppåt');
        tipsBtn.setAttribute('aria-label', `Tips: kör ${vem} ${hall}`); say(`Kör ${vem} ${hall}!`);
      }
      function layoutTips(){
        if(!tips || !geo) return;
        const [i, till] = tips, v = vs[i], c = geo.cell, ruta = p => ({x: (v.d === 'h' ? p : v.c) * c, y: (v.d === 'h' ? v.r : p) * c, w: (v.d === 'h' ? v.len : 1) * c, h: (v.d === 'v' ? v.len : 1) * c});
        const m = ruta(till), n = ruta(pos[i]), s = c * 0.62, mal = area.querySelector('.pk-mal'), pil = area.querySelector('.pk-pil');
        if(mal) Object.assign(mal.style, {left: m.x + 3 + 'px', top: m.y + 3 + 'px', width: m.w - 6 + 'px', height: m.h - 6 + 'px'});
        if(pil) Object.assign(pil.style, {left: n.x + n.w / 2 - s / 2 + 'px', top: n.y + n.h / 2 - s / 2 + 'px', width: s + 'px', height: s + 'px'});
      }
      // Knappen vinkar när barnet verkar ha kört fast: stilla i 40 sekunder, eller betydligt fler drag än banan kräver.
      function vink(pa){ tipsBtn.classList.remove('vink'); if(pa && !won && !tips){ void tipsBtn.offsetWidth; tipsBtn.classList.add('vink'); } clearTimeout(vinkTimer); if(!won) vinkTimer = setTimeout(() => vink(true), 40000); }
      stoppa = () => clearTimeout(vinkTimer);
      tipsBtn.addEventListener('click', () => { resetBtn(); visaTips(); });

      function load(i, keep){
        prog.current = i;
        vs = BANOR[i].v.map(([r, c, len, d]) => ({r, c, len, d}));
        pos = keep && Array.isArray(prog.pos) && prog.pos.length === vs.length ? prog.pos.slice() : vs.map(v => v.d === 'h' ? v.c : v.r);
        prog.pos = pos.slice(); saveProg();
        won = false; tips = null; drag = 0; tipsBtn.disabled = false;
        endEl.classList.remove('on');
        build(); renderBanor(); vink(false);
      }

      function renderBanor(){
        banorEl.innerHTML = '';
        BANOR.forEach((b, i) => {
          const btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'pk-bana' + (prog.done[i] ? ' done' : '') + (i === prog.current ? ' cur' : '');
          btn.textContent = i + 1;
          btn.setAttribute('aria-label', `Bana ${i + 1}` + (prog.done[i] ? ', klar' : '') + (i === prog.current ? ', vald' : ''));
          btn.addEventListener('click', () => { resetBtn(); load(i, false); });
          banorEl.append(btn);
        });
      }

      function build(){
        area.innerHTML = '<div class="pk-board"></div><div class="pk-exit" aria-label="Utgång">➜</div>';
        const board = area.querySelector('.pk-board');
        for(let i = 0; i < 36; i++){ const c = document.createElement('div'); c.className = 'pk-cell'; board.append(c); }
        els = vs.map((v, i) => {
          const d = document.createElement('div'); d.className = 'pk-veh'; d.tabIndex = 0;
          d.setAttribute('role', 'button');
          d.setAttribute('aria-label', (i === 0 ? 'Röda bilen' : v.len === 3 ? 'Lastbil' : 'Bil') + (v.d === 'h' ? ', åker åt sidan' : ', åker upp och ned'));
          d.innerHTML = vehicleSvg(i === 0 ? '#e8473c' : OTHER[(i - 1) % OTHER.length], v.len, v.d);
          d.addEventListener('pointerdown', e => down(e, i, d));
          d.addEventListener('keydown', e => {
            const k = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1}[e.key];
            if(k == null) return;
            e.preventDefault();
            const [lo, hi] = range(i);
            const np = Math.max(lo, Math.min(hi, pos[i] + k));
            if(np !== pos[i]){ pos[i] = np; moved(i); }
          });
          board.append(d); return d;
        });
        layout();
      }

      function layout(){
        const W = area.clientWidth, H = area.clientHeight;
        if(!W || !H) return;
        const cell = Math.floor(Math.min((W - 90) / N, (H - 24) / N)), S = cell * N;
        const bx = (W - S) / 2 - 20, by = (H - S) / 2;
        geo = {cell, S, bx, by};
        const board = area.querySelector('.pk-board');
        Object.assign(board.style, {left: bx + 'px', top: by + 'px', width: S + 'px', height: S + 'px'});
        board.querySelectorAll('.pk-cell').forEach((c, i) => Object.assign(c.style, {left: (i % 6) * cell + 'px', top: Math.floor(i / 6) * cell + 'px', width: cell + 'px', height: cell + 'px'}));
        Object.assign(area.querySelector('.pk-exit').style, {left: bx + S + 10 + 'px', top: by + EXIT_ROW * cell + 'px', width: Math.round(cell * 0.7) + 'px', height: cell + 'px', fontSize: Math.round(cell * 0.4) + 'px'});
        els.forEach((d, i) => { if(!d.classList.contains('drag')) placeVeh(i, pos[i]); });
        layoutTips();
      }
      function placeVeh(i, p){
        const v = vs[i], c = geo.cell, pad = c * 0.06, d = els[i];
        const r = v.d === 'h' ? v.r : p, cc = v.d === 'h' ? p : v.c;
        Object.assign(d.style, {
          left: cc * c + pad + 'px', top: r * c + pad + 'px',
          width: (v.d === 'h' ? v.len * c : c) - pad * 2 + 'px', height: (v.d === 'v' ? v.len * c : c) - pad * 2 + 'px'
        });
      }

      // Hur långt ett fordon kan glida åt varje håll innan det stöter i något.
      function range(i){
        const v = vs[i], g = Array(36).fill(false);
        vs.forEach((w, j) => { if(j === i) return; for(let k = 0; k < w.len; k++){ const r = w.d === 'h' ? w.r : pos[j] + k, c = w.d === 'h' ? pos[j] + k : w.c; g[r * 6 + c] = true; } });
        const free = p => { const r = v.d === 'h' ? v.r : p, c = v.d === 'h' ? p : v.c; return !g[r * 6 + c]; };
        let lo = pos[i], hi = pos[i];
        while(lo - 1 >= 0 && free(lo - 1)) lo--;
        while(hi + v.len <= N - 1 && free(hi + v.len)) hi++;
        return [lo, hi];
      }

      function down(e, i, d){
        if(won) return;
        e.preventDefault();
        d.setPointerCapture && d.setPointerCapture(e.pointerId);
        const p0 = local(e), start = pos[i], [lo, hi] = range(i), v = vs[i];
        d.classList.add('drag');
        const pil = area.querySelector('.pk-pil'); if(pil) pil.remove();   // målrutan får ligga kvar medan man drar
        let cur = start;
        const move = ev => {
          const p = local(ev), delta = (v.d === 'h' ? p.x - p0.x : p.y - p0.y) / geo.cell;
          cur = Math.max(lo, Math.min(hi, start + delta));
          placeVeh(i, cur);
        };
        const up = () => {
          d.removeEventListener('pointermove', move); d.removeEventListener('pointerup', up); d.removeEventListener('pointercancel', up);
          d.classList.remove('drag');
          pos[i] = Math.round(cur);
          placeVeh(i, pos[i]);
          if(pos[i] !== start) moved(i); else if(tips) visaTips();
        };
        d.addEventListener('pointermove', move); d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up);
      }

      function moved(i){
        bortTips(); drag++; tipsBtn.setAttribute('aria-label', 'Tips'); vink(drag >= BANOR[prog.current].moves * 2 + 6 && drag % 8 === 0);
        tone([360 + i * 15], 0.05);
        placeVeh(i, pos[i]);
        prog.pos = pos.slice(); saveProg();
        if(pos[0] + vs[0].len === N) win();
      }

      function win(){
        won = true; tipsBtn.disabled = true; vink(false);
        prog.done[prog.current] = true; prog.pos = null; saveProg();
        honk();
        const car = els[0];
        car.classList.add('out');
        car.style.left = (geo.S + geo.cell * 2.5) + 'px';
        renderBanor();
        const last = prog.current === BANOR.length - 1;
        setTimeout(() => {
          tone([523, 659, 784, 1047]);
          endEl.querySelector('.big').textContent = last && prog.done.every(Boolean) ? 'Alla banor klara!' : 'Ut ur garaget!';
          endEl.querySelector('button').textContent = last ? 'Börja om från bana 1' : 'Nästa bana';
          endEl.classList.add('on');
        }, 1000);
        if(typeof opts.onFinish === 'function') opts.onFinish();
      }

      endEl.querySelector('button').addEventListener('click', () => load((prog.current + 1) % BANOR.length, false));
      newBtn.addEventListener('click', () => twoTap(() => load(prog.current, false)));
      load(Math.min(prog.current || 0, BANOR.length - 1), true);
      return {layout};
    }

    const ro = window.ResizeObserver ? new ResizeObserver(() => game.layout()) : null;
    if(ro) ro.observe(area); else window.addEventListener('resize', game.layout);

    return {
      stop(){
        clearTimeout(sureTimer); stoppa();
        if(ro) ro.disconnect(); else window.removeEventListener('resize', game.layout);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
        try{ if(ac) ac.close(); }catch(e){}
        root.innerHTML = '';
      }
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'parkera', title: 'Parkera', icon: '🅿️',
    about: 'Liten: dra varje bil till parkeringsrutan med samma färg. Stor: Ut ur garaget – skjut bilar och lastbilar fram och tillbaka så att den röda bilen kommer ut. 10 banor från 2 till 14 drag. Knappen Tips visar nästa drag om man kör fast.',
    start,
    _test: {BANOR, N, EXIT_ROW, losning}
  });
})();

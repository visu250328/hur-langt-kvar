/* Brandkåren – det brinner i huset! Håll fingret där vattnet ska landa, så sprutar brandbilens vattenkanon i en
   båge dit. Varje eld krymper när vattnet träffar och slocknar med ett fräs och lite rök. När alla bränder är
   släckta sitter katten kvar i trädet: tryck på katten så fäller brandbilen ut stegen och räddar den.
   Liten nivå: 4 bränder och ingen vind. Stor nivå: 7 bränder, vind som för vattnet åt sidan (vindstrumpan visar
   åt vilket håll) och bränder som växer sakta om man låter dem vara. Inga förluster.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.bk{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.bk-top{display:flex;align-items:center;gap:10px;min-height:44px;flex-wrap:wrap}
.bk-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.bk-pill{font-weight:800;font-size:1.05rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.bk-area{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);touch-action:none;background:#bfe3f7}
.bk-area canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.bk-say{position:absolute;left:50%;top:6%;transform:translateX(-50%);background:rgba(255,255,255,.95);color:#1D2842;border-radius:16px;padding:8px 18px;font-weight:800;font-size:1.25rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:80%;text-align:center}
.bk-say.on{opacity:1}
.bk-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);z-index:5}
.bk-end.on{display:flex}
.bk-end .bk-big{font-size:clamp(2rem,7vmin,3.2rem);font-weight:800;text-align:center;color:#1D2842}
.bk-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.bk button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}`;

  const VW = 1000, VH = 700, GROUND = 620, G = 900;
  const NOZ = [212, 448];                       // vattenkanonens mynning
  const HOUSE = {x0: 470, x1: 960, y0: 240};    // husets fasad
  const WIN = [];                               // fönstrens mitt
  [545, 715, 885].forEach(x => [305, 420].forEach(y => WIN.push([x, y])));
  WIN.push([545, 530], [885, 530], [715, 175]); // två nedre fönster och ett takfönster (dörren i mitten)
  const TREE = {x: 345, y: 400, r: 78}, CAT = [372, 352];
  const COLORS = ['#e8d6a6', '#f2b8a0', '#cfe0b4', '#f5e08c', '#c9d9ef', '#e9c3dc'];

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let rounds = parseInt(store.get('rundor-' + (big ? 'big' : 'small')) || '0', 10) || 0;

    if(!document.getElementById('bk-css')){ const s = document.createElement('style'); s.id = 'bk-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'bk';
    el.innerHTML = `<div class="bk-top"><div class="bk-title">Brandkåren</div><div class="bk-pill" data-k="left" aria-live="polite"></div><div class="bk-pill" data-k="rounds"></div></div>
      <div class="bk-area"><canvas aria-label="Ett hus som brinner, en brandbil och ett träd med en katt"></canvas><div class="bk-say" aria-live="polite"></div></div>
      <div class="bk-end" role="dialog" aria-live="polite"><div class="bk-big">Alla bränder är släckta! 🚒</div><button type="button">En gång till</button></div>`;
    root.append(el);
    const area = el.querySelector('.bk-area'), cv = area.querySelector('canvas'), g = cv.getContext('2d');
    const sayEl = el.querySelector('.bk-say'), leftEl = el.querySelector('[data-k="left"]'), roundsEl = el.querySelector('[data-k="rounds"]'), endEl = el.querySelector('.bk-end');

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
    function waterSound(on){
      const a = actx(); if(!a) return;
      if(on && !water){ const s = a.createBufferSource(), f = a.createBiquadFilter(), gg = a.createGain(); s.buffer = noise(a); s.loop = true; f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.7;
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
    // Siren: två toner fram och tillbaka, fyra gånger.
    function siren(){ if(!actx()) return; [0, 1, 2, 3].forEach(i => setTimeoutT(() => tone([i % 2 ? 660 : 880], 0.05, 'square', 0, 0.36), i * 400)); }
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
    let fires = [], drops = [], splashes = [], smoke = [], houseCol = COLORS[0], phase = 'fire', clock = 0;
    let aim = [700, 380], spraying = false, sprayUntil = 0, emitAcc = 0, wind = 0, windTarget = 0, idleT = 0, hint = null;
    let ladder = 0, catT = 0, catPos = CAT.slice(), doneT = 0;
    function newRound(){
      houseCol = COLORS[Math.floor(Math.random() * COLORS.length)];
      const n = big ? 7 : 4, idx = WIN.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, n);
      fires = idx.map(i => ({x: WIN[i][0], y: WIN[i][1], hp: big ? 0.8 : 1, out: false, seed: Math.random() * 10, outT: 0}));
      drops = []; splashes = []; smoke = []; phase = 'fire'; ladder = 0; catT = 0; catPos = CAT.slice(); doneT = 0; idleT = 0; hint = null;
      wind = 0; windTarget = big ? (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 110) : 0;
      endEl.classList.remove('on'); paint();
      siren(); setTimeoutT(() => { say('Det brinner! Spruta vatten på elden! 🔥', 2600); speak('Det brinner! Håll fingret på elden så sprutar vi vatten.'); }, 900);
    }
    const burning = () => fires.filter(f => !f.out).length;
    function paint(){
      const n = burning();
      leftEl.textContent = phase === 'fire' ? `🔥 ${n} kvar` : phase === 'cat' ? '🐱 Rädda katten!' : phase === 'ladder' ? '🪜 Stegen kommer!' : '✅ Klart';
      roundsEl.textContent = `🚒 ${rounds}`;
    }

    // ---------- Vatten ----------
    function emit(){
      const tx = aim[0] + (Math.random() - 0.5) * 18, ty = aim[1] + (Math.random() - 0.5) * 18;
      const d = Math.hypot(tx - NOZ[0], ty - NOZ[1]), T = (0.42 + d / 1500) * (0.96 + Math.random() * 0.08);
      drops.push({x: NOZ[0], y: NOZ[1], vx: (tx - NOZ[0]) / T, vy: (ty - NOZ[1] - 0.5 * G * T * T) / T, age: 0, T});
    }
    function land(p){
      // Vattnet landar där det siktades (med vind lite vid sidan): träffar det en eld krymper den.
      splashes.push({x: p.x, y: p.y, t: 0});
      if(phase !== 'fire') return;
      let best = null, bd = 50;
      fires.forEach(f => { if(f.out) return; const d = Math.hypot(f.x - p.x, f.y + 10 - p.y); if(d < bd){ bd = d; best = f; } });
      if(!best) return;
      best.hp -= big ? 0.011 : 0.016; sizzle(false);
      if(best.hp <= 0){
        best.out = true; best.hp = 0; best.outT = clock; sizzle(true); tone([660, 880, 1175], 0.08, 'sine', 0.08);
        for(let i = 0; i < 8; i++) smoke.push({x: best.x + (Math.random() - 0.5) * 30, y: best.y - 10, r: 10 + Math.random() * 10, t: -i * 0.12});
        const n = burning(); paint(); hint = null;
        if(n === 0){ phase = 'cat'; spraying = false; waterSound(false); setTimeoutT(() => { say('Bra jobbat! Nu måste vi rädda katten! Tryck på katten 🐱', 3200); speak('Bra jobbat! Alla bränder är släckta. Nu måste vi rädda katten. Tryck på katten!'); }, 600); paint(); }
        else say(['Släckt! 💦', 'Bra! Den är släckt!', `Snart klart! ${n} kvar`][Math.min(2, Math.floor(Math.random() * 3))], 1400);
      }
    }
    function rescue(){
      if(phase !== 'cat') return;
      phase = 'ladder'; catT = 0; paint(); tone([523, 659], 0.08, 'triangle', 0.12);
    }

    // ---------- Simulering ----------
    function step(dt){
      if(!(dt > 0)) return;
      clock += dt;
      if(big){ wind += (windTarget - wind) * Math.min(1, dt * 0.6); if(Math.random() < dt * 0.08) windTarget = (Math.random() < 0.5 ? -1 : 1) * (80 + Math.random() * 130); }
      const on = phase === 'fire' && (spraying || clock < sprayUntil);
      waterSound(on);
      if(on){ emitAcc += dt * 55; while(emitAcc >= 1){ emitAcc--; emit(); } idleT = 0; hint = null; }
      else { emitAcc = 0; if(phase === 'fire'){ idleT += dt; if(!hint && idleT > (big ? 14 : 8)) hint = fires.find(f => !f.out) || null; } }
      const keep = [];
      drops.forEach(p => {
        p.age += dt; p.vy += G * dt; p.vx += wind * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if(p.age >= p.T || p.y >= GROUND){ land(p); } else keep.push(p);
      });
      drops = keep;
      splashes = splashes.filter(s => (s.t += dt) < 0.35);
      smoke = smoke.filter(s => { s.t += dt; if(s.t > 0){ s.y -= 40 * dt; s.r += 14 * dt; } return s.t < 2.4; });
      // Stor nivå: en eld som får vara ifred växer sakta tillbaka (aldrig över full storlek).
      if(big && phase === 'fire') fires.forEach(f => { if(!f.out && f.hp < 1) f.hp = Math.min(1, f.hp + dt * 0.035); });
      // Stegen fälls ut, katten klättrar ned och hoppar in i brandbilen.
      if(phase === 'ladder'){
        catT += dt;
        ladder = Math.min(1, catT / 1.4);
        const k = Math.max(0, Math.min(1, (catT - 1.6) / 2));
        const top = [CAT[0] - 6, CAT[1] + 20], bot = [190, 440];
        catPos = [top[0] + (bot[0] - top[0]) * k, top[1] - 20 + (bot[1] - top[1]) * k - Math.abs(Math.sin(k * Math.PI * 6)) * 6];
        if(catT > 3.8){ phase = 'done'; doneT = 0; paint(); tone([523, 659, 784, 1047], 0.1, 'sine', 0.11); say('Katten är räddad! 🐱❤️', 2600); speak('Katten är räddad! Mjau!');
          rounds++; try{ store.set('rundor-' + (big ? 'big' : 'small'), String(rounds)); }catch(e){} paint();
          setTimeoutT(() => { endEl.classList.add('on'); if(typeof opts.onFinish === 'function') opts.onFinish(); }, 2400); }
      }
      if(phase === 'done'){ ladder = Math.max(0, ladder - dt * 0.8); }
    }

    // ---------- Ritning ----------
    // Samma ritstil som Bygg bilen och Bilskroten: blank lack, tunna konturer, tonade rutor, krom och glöd.
    // Bakgrunden ritas en gång per storlek och husets fasad en gång per färg, så att varje bildruta bara
    // lägger ut färdiga bilder och ritar det som rör sig.
    let scale = 1, ox = 0, oy = 0, dpr = 1, bgCv = null, houseCv = null, houseKey = '';
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
      scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2;
      bgCv = null; houseCv = null;
    }
    const rr = (x, y, w, h, r) => { g.beginPath(); if(g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
    const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
    const mix = (c, k) => '#' + hexRgb(c).map(v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
    const lin = (c, x0, y0, x1, y1, stops) => { const gr = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => gr.addColorStop(o, col)); return gr; };
    const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    function offscreen(paintFn){
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
      const b = c.getContext('2d'); b.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      b.beginPath(); b.rect(0, 0, VW, VH); b.clip(); paintFn(b); return c;
    }
    function paintBg(b){
      b.fillStyle = lin(b, 0, 0, 0, GROUND, [[0, '#7fbcea'], [0.7, '#cfe8f8'], [1, '#eef7fc']]); b.fillRect(0, 0, VW, GROUND);
      const sg = b.createRadialGradient(120, 90, 10, 120, 90, 140); sg.addColorStop(0, 'rgba(255,240,180,.9)'); sg.addColorStop(0.25, 'rgba(255,230,150,.5)'); sg.addColorStop(1, 'rgba(255,230,150,0)');
      b.fillStyle = sg; b.beginPath(); b.arc(120, 90, 140, 0, Math.PI * 2); b.fill(); b.fillStyle = '#ffe27a'; b.beginPath(); b.arc(120, 90, 38, 0, Math.PI * 2); b.fill();
      b.fillStyle = 'rgba(255,255,255,.9)'; [[300, 90, 1], [640, 60, 0.8], [900, 120, 0.7]].forEach(([x, y, k]) => { b.beginPath(); [[0, 0, 30], [30, -12, 26], [58, 2, 28], [26, 8, 28], [-24, 6, 20]].forEach(([dx, dy, r]) => { b.moveTo(x + dx * k + r * k, y + dy * k); b.arc(x + dx * k, y + dy * k, r * k, 0, Math.PI * 2); }); b.fill(); });
      // Stad i dis bakom huset.
      b.fillStyle = '#b6c9da'; for(let i = 0; i < 16; i++){ const x = i * 66 - 10, w = 46 + hash(i) * 26, h = 90 + hash(i + 9) * 140; b.fillRect(x, GROUND - 60 - h, w, h + 60);
        b.fillStyle = 'rgba(255,255,255,.35)'; for(let yy = GROUND - 50 - h; yy < GROUND - 70; yy += 18) for(let xx = x + 6; xx < x + w - 8; xx += 14) b.fillRect(xx, yy, 6, 9); b.fillStyle = '#b6c9da'; }
      b.fillStyle = '#9fc58a'; b.beginPath(); b.moveTo(0, GROUND); for(let x = 0; x <= VW; x += 25) b.lineTo(x, GROUND - 26 - 10 * Math.sin(x * 0.01)); b.lineTo(VW, GROUND); b.closePath(); b.fill();
      // Gräs, trottoarkant och gata.
      b.fillStyle = lin(b, 0, GROUND, 0, GROUND + 26, [[0, '#7ec46b'], [1, '#5ea54e']]); b.fillRect(0, GROUND, VW, 26);
      b.fillStyle = 'rgba(0,60,0,.2)'; for(let i = 0; i < 120; i++) b.fillRect(hash(i) * VW, GROUND + 2 + hash(i + 5) * 20, 2, 5);
      b.fillStyle = '#d5d9de'; b.fillRect(0, GROUND + 22, VW, 6); b.fillStyle = '#9aa1aa'; b.fillRect(0, GROUND + 28, VW, 2);
      b.fillStyle = lin(b, 0, GROUND + 30, 0, VH, [[0, '#6b727b'], [1, '#4e545c']]); b.fillRect(0, GROUND + 30, VW, VH - GROUND - 30);
      b.fillStyle = 'rgba(255,255,255,.85)'; for(let x = 20; x < VW; x += 90) b.fillRect(x, GROUND + 56, 46, 5);
    }
    function paintHouse(b){
      const {x0, x1, y0} = HOUSE, W = x1 - x0, c = houseCol;
      // Fasad med liggande panel, skugga under taket och en sockel.
      b.fillStyle = lin(b, x0, 0, x1, 0, [[0, mix(c, -0.12)], [0.5, mix(c, 0.08)], [1, mix(c, -0.18)]]); b.fillRect(x0, y0, W, GROUND - y0);
      b.strokeStyle = 'rgba(0,0,0,.08)'; b.lineWidth = 1.5; for(let y = y0 + 14; y < GROUND; y += 14){ b.beginPath(); b.moveTo(x0, y); b.lineTo(x1, y); b.stroke(); }
      b.fillStyle = 'rgba(255,255,255,.18)'; for(let y = y0 + 15; y < GROUND; y += 14) b.fillRect(x0, y, W, 1.2);
      b.fillStyle = lin(b, 0, y0, 0, y0 + 30, [[0, 'rgba(0,0,0,.3)'], [1, 'rgba(0,0,0,0)']]); b.fillRect(x0, y0, W, 30);
      b.fillStyle = lin(b, 0, GROUND - 26, 0, GROUND, [[0, '#8a929c'], [1, '#5b6470']]); b.fillRect(x0 - 4, GROUND - 26, W + 8, 26);
      b.fillStyle = '#f4f6f8'; b.fillRect(x0 - 6, y0, 10, GROUND - y0 - 26); b.fillRect(x1 - 4, y0, 10, GROUND - y0 - 26);
      // Skorsten och tak med tegelpannor.
      b.fillStyle = lin(b, 850, 0, 890, 0, [[0, '#a64b3a'], [1, '#6e2e23']]); b.fillRect(850, 120, 40, 90); b.fillStyle = '#3a3f47'; b.fillRect(844, 112, 52, 12);
      const roof = () => { b.beginPath(); b.moveTo(x0 - 26, y0 + 4); b.lineTo((x0 + x1) / 2, 110); b.lineTo(x1 + 26, y0 + 4); b.closePath(); };
      roof(); b.fillStyle = lin(b, 0, 110, 0, y0, [[0, '#b2483a'], [1, '#7c2c22']]); b.fill();
      b.save(); roof(); b.clip(); b.strokeStyle = 'rgba(0,0,0,.18)'; b.lineWidth = 2;
      for(let y = 120; y < y0 + 6; y += 14){ b.beginPath(); b.moveTo(0, y); b.lineTo(VW, y); b.stroke(); for(let x = x0 - 30 + ((y / 14) % 2) * 12; x < x1 + 30; x += 24){ b.beginPath(); b.moveTo(x, y); b.lineTo(x, y + 14); b.stroke(); } }
      b.fillStyle = 'rgba(255,255,255,.12)'; b.beginPath(); b.moveTo(x0 - 26, y0 + 4); b.lineTo((x0 + x1) / 2, 110); b.lineTo((x0 + x1) / 2, 140); b.closePath(); b.fill(); b.restore();
      roof(); b.strokeStyle = '#4a1a14'; b.lineWidth = 2; b.stroke();
      b.fillStyle = '#d5d9de'; b.fillRect(x0 - 28, y0 + 2, W + 56, 7); b.fillStyle = '#9aa1aa'; b.fillRect(x0 - 28, y0 + 9, W + 56, 2);
      b.fillStyle = '#c9ced4'; b.fillRect(x1 + 14, y0 + 8, 6, GROUND - y0 - 8);
      // Dörr med fönster, trappsteg och lampa.
      b.fillStyle = '#9aa1aa'; b.fillRect(668, GROUND - 10, 94, 10);
      b.fillStyle = lin(b, 680, 0, 750, 0, [[0, '#8a5a32'], [1, '#5e3a1e']]); rr2(b, 680, 480, 70, 130, 8); b.fill(); b.strokeStyle = '#3a2410'; b.lineWidth = 2; b.stroke();
      b.strokeStyle = 'rgba(0,0,0,.25)'; b.lineWidth = 2; b.strokeRect(690, 530, 50, 30); b.strokeRect(690, 568, 50, 32);
      b.fillStyle = lin(b, 0, 492, 0, 520, [[0, '#6a7f96'], [1, '#1e2733']]); rr2(b, 692, 492, 46, 28, 6); b.fill();
      b.fillStyle = '#f5c02e'; b.beginPath(); b.arc(738, 552, 5, 0, Math.PI * 2); b.fill();
      b.fillStyle = '#3a3f47'; b.fillRect(764, 486, 10, 16); b.fillStyle = '#ffe9a0'; b.fillRect(766, 490, 6, 8);
      // Blomlådor under nedre fönstren.
      [545, 885].forEach(x => { b.fillStyle = '#7a5230'; b.fillRect(x - 40, 572, 80, 14); ['#ff6f91', '#ffd34d', '#fff', '#b77dff'].forEach((col, i) => { b.fillStyle = '#4f9a44'; b.beginPath(); b.arc(x - 28 + i * 19, 570, 7, 0, Math.PI * 2); b.fill(); b.fillStyle = col; b.beginPath(); b.arc(x - 28 + i * 19, 566, 4, 0, Math.PI * 2); b.fill(); }); });
      b.strokeStyle = '#3a2a1e'; b.lineWidth = 2; b.strokeRect(x0, y0, W, GROUND - y0);
    }
    function rr2(b, x, y, w, h, r){ b.beginPath(); if(b.roundRect) b.roundRect(x, y, w, h, r); else b.rect(x, y, w, h); }
    function drawWindow(x, y, f){
      const burn = f && !f.out, done = f && f.out;
      // Ram, fönsterbräda och glas; brinnande fönster lyser orange inifrån, släckta har sot ovanför.
      g.fillStyle = '#f4f6f8'; rr(x - 48, y - 44, 96, 88, 6); g.fill(); g.fillStyle = '#c9ced4'; g.fillRect(x - 52, y + 40, 104, 8);
      if(burn){ const gl = g.createRadialGradient(x, y + 20, 4, x, y, 60); gl.addColorStop(0, '#fff2a8'); gl.addColorStop(0.45, '#ff9a2e'); gl.addColorStop(1, '#b8341e'); g.fillStyle = gl; }
      else g.fillStyle = lin(g, x - 40, y - 36, x + 40, y + 36, [[0, done ? '#8fa3b5' : '#9fd0f0'], [0.5, done ? '#4a5866' : '#3b6f9a'], [1, done ? '#2e3741' : '#1e3a55']]);
      rr(x - 40, y - 36, 80, 72, 4); g.fill();
      if(!burn){ g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(x - 40, y + 20); g.lineTo(x - 6, y - 36); g.lineTo(x + 10, y - 36); g.lineTo(x - 26, y + 36); g.lineTo(x - 40, y + 36); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x - 38, y - 34, 14, 66); g.fillRect(x + 24, y - 34, 14, 66); }
      g.strokeStyle = '#f4f6f8'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 36); g.lineTo(x, y + 36); g.moveTo(x - 40, y); g.lineTo(x + 40, y); g.stroke();
      g.strokeStyle = '#3a3f47'; g.lineWidth = 1.5; rr(x - 48, y - 44, 96, 88, 6); g.stroke();
      if(done){ const sg = g.createRadialGradient(x, y - 50, 4, x, y - 50, 50); sg.addColorStop(0, 'rgba(40,36,34,.55)'); sg.addColorStop(1, 'rgba(40,36,34,0)'); g.fillStyle = sg; g.beginPath(); g.ellipse(x, y - 52, 52, 30, 0, 0, Math.PI * 2); g.fill();
        if(clock - f.outT > 1.2){ g.font = '34px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('🙂', x + 20, y + 26); } }
    }
    function flame(x, base, s, seed){
      // Glöd på väggen, tre lager lågor med toning och gnistor som stiger.
      const glow = g.createRadialGradient(x, base - s * 0.6, s * 0.2, x, base - s * 0.6, s * 2.2); glow.addColorStop(0, 'rgba(255,170,60,.45)'); glow.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = glow; g.beginPath(); g.arc(x, base - s * 0.6, s * 2.2, 0, Math.PI * 2); g.fill();
      const fl = Math.sin(clock * 11 + seed) * s * 0.12, fl2 = Math.sin(clock * 7 + seed * 2) * s * 0.08;
      [[['#b8241a', '#ff5a1e'], 1], [['#ff6a1e', '#ffb02e'], 0.72], [['#ffc23a', '#fff4b0'], 0.45]].forEach(([cs, k]) => {
        const w = s * 0.55 * k, h = s * 1.7 * k, gr = g.createLinearGradient(0, base, 0, base - h); gr.addColorStop(0, cs[0]); gr.addColorStop(1, cs[1]);
        g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, base);
        g.quadraticCurveTo(x - w * 1.25, base - h * 0.55, x + fl, base - h);
        g.quadraticCurveTo(x + w * 1.25 + fl2, base - h * 0.5, x + w, base); g.closePath(); g.fill();
      });
      g.fillStyle = '#ffd36a'; for(let i = 0; i < 5; i++){ const t = (clock * 0.9 + hash(seed * 10 + i)) % 1, ex = x + Math.sin(t * 6 + i) * s * 0.4, ey = base - s * 1.2 - t * s * 1.6; g.globalAlpha = 1 - t; g.beginPath(); g.arc(ex, ey, 2.2, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
    }
    function wheel(x, y, r){
      const ty = g.createRadialGradient(x, y, r * 0.5, x, y, r); ty.addColorStop(0, '#2c2f34'); ty.addColorStop(0.85, '#1a1c20'); ty.addColorStop(1, '#0c0d0f');
      g.fillStyle = ty; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      const rim = r * 0.6; g.fillStyle = lin(g, x - rim, y - rim, x + rim, y + rim, [[0, '#f2f4f6'], [0.5, '#aab1ba'], [1, '#6d747d']]); g.beginPath(); g.arc(x, y, rim, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3a3f47'; for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2; g.beginPath(); g.arc(x + Math.cos(a) * rim * 0.62, y + Math.sin(a) * rim * 0.62, rim * 0.12, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#d5d9de'; g.beginPath(); g.arc(x, y, rim * 0.3, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#5b6470'; g.lineWidth = 1; g.stroke();
    }
    function drawTruck(){
      // Brandbilen: blank röd kaross med rullgardinsluckor, reflexrand, tonad hytt, blåljusramp, krom och stege.
      const red = '#d7261e', paint = lin(g, 0, 470, 0, 580, [[0, '#ff6a5e'], [0.18, '#e8392e'], [0.5, red], [0.53, '#f05a4e'], [0.56, '#a81810'], [1, '#7a100a']]);
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(170, GROUND + 4, 160, 9, 0, 0, Math.PI * 2); g.fill();
      ['#0f1114'].forEach(c => { g.fillStyle = c; [80, 250].forEach(x => { g.beginPath(); g.arc(x, 588, 36, Math.PI, 0); g.fill(); }); });
      g.lineJoin = 'round';
      rr(30, 470, 200, 110, 10); g.fillStyle = paint; g.fill();
      g.beginPath(); g.moveTo(230, 498); g.lineTo(282, 498); g.quadraticCurveTo(292, 499, 296, 510); g.lineTo(306, 545); g.lineTo(306, 580); g.lineTo(230, 580); g.closePath(); g.fillStyle = paint; g.fill();
      // Rullgardinsluckor i aluminium.
      [[40, 482, 56], [104, 482, 56], [168, 482, 52]].forEach(([x, y, w]) => { g.fillStyle = lin(g, 0, y, 0, y + 54, [[0, '#e9ecef'], [1, '#9aa1aa']]); rr(x, y, w, 54, 4); g.fill();
        g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1; for(let yy = y + 5; yy < y + 54; yy += 5){ g.beginPath(); g.moveTo(x + 2, yy); g.lineTo(x + w - 2, yy); g.stroke(); }
        g.fillStyle = '#5b6470'; g.fillRect(x + w / 2 - 6, y + 46, 12, 4); });
      // Reflexrand och text.
      g.fillStyle = '#f5c02e'; g.fillRect(30, 544, 276, 8); for(let x = 30; x < 306; x += 16){ g.fillStyle = '#fff'; g.fillRect(x, 552, 8, 6); g.fillStyle = '#d7261e'; g.fillRect(x + 8, 552, 8, 6); }
      g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(30, 544, 276, 1.5);
      // Hytt: tonad ruta, dörr och spegel.
      g.beginPath(); g.moveTo(240, 508); g.lineTo(280, 508); g.quadraticCurveTo(288, 509, 291, 518); g.lineTo(298, 540); g.lineTo(240, 540); g.closePath();
      g.fillStyle = lin(g, 240, 508, 270, 540, [[0, '#6a7f96'], [0.45, '#22303f'], [1, '#0d131a']]); g.fill(); g.strokeStyle = '#0b0d10'; g.lineWidth = 1.6; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(250, 540); g.lineTo(266, 508); g.lineTo(274, 508); g.lineTo(258, 540); g.closePath(); g.fill();
      g.strokeStyle = '#7a100a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(236, 508); g.lineTo(236, 578); g.stroke(); g.fillStyle = '#c9ced4'; g.fillRect(244, 548, 12, 3);
      g.fillStyle = '#2a2d32'; g.fillRect(300, 512, 4, 18); g.fillStyle = '#3a3f47'; rr(302, 508, 8, 16, 3); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = 'bold 15px system-ui,sans-serif'; g.fillText('112', 165, 570);
      // Strålkastare, blinkers och kromad stötfångare.
      g.fillStyle = '#eaf6ff'; rr(298, 548, 9, 8, 2); g.fill(); g.fillStyle = '#f28a2e'; rr(299, 538, 7, 5, 2); g.fill();
      g.fillStyle = lin(g, 0, 574, 0, 586, [[0, '#f4f6f8'], [0.5, '#9aa1aa'], [1, '#d5d9de']]); rr(26, 574, 286, 10, 4); g.fill();
      // Blåljusramp på hytten, med sken när den blinkar.
      const on = Math.floor(clock * 3) % 2 === 0 && phase !== 'done';
      g.fillStyle = '#3a3f47'; rr(244, 490, 40, 8, 3); g.fill();
      [[246, on], [266, !on]].forEach(([x, lit]) => { g.fillStyle = lit ? '#5a9bff' : '#1d3e80'; rr(x, 480, 18, 11, 4); g.fill();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 2, 481.5, 14, 2);
        if(lit){ const bl = g.createRadialGradient(x + 9, 485, 2, x + 9, 485, 46); bl.addColorStop(0, 'rgba(90,150,255,.7)'); bl.addColorStop(1, 'rgba(90,150,255,0)'); g.fillStyle = bl; g.beginPath(); g.arc(x + 9, 485, 46, 0, Math.PI * 2); g.fill(); } });
      // Glans och kontur.
      g.strokeStyle = '#4a0a06'; g.lineWidth = 1.6; rr(30, 470, 200, 110, 10); g.stroke();
      g.beginPath(); g.moveTo(230, 498); g.lineTo(282, 498); g.quadraticCurveTo(292, 499, 296, 510); g.lineTo(306, 545); g.lineTo(306, 580); g.lineTo(230, 580); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 474); g.lineTo(222, 474); g.stroke();
      [80, 250].forEach(x => wheel(x, 588, 30));
      // Stegen (fälls ut mot katten), i aluminium.
      const ang0 = -0.05, ang1 = Math.atan2(CAT[1] + 26 - 456, CAT[0] - 10 - 60), len0 = 170, len1 = Math.hypot(CAT[0] - 10 - 60, CAT[1] + 26 - 456);
      const a = ang0 + (ang1 - ang0) * ladder, L = len0 + (len1 - len0) * ladder;
      g.save(); g.translate(60, 456); g.rotate(a);
      g.lineCap = 'round'; g.strokeStyle = '#6b7179'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -7); g.lineTo(L, -7); g.moveTo(0, 7); g.lineTo(L, 7); g.stroke();
      g.strokeStyle = '#e9ecef'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -8); g.lineTo(L, -8); g.moveTo(0, 6); g.lineTo(L, 6); g.stroke();
      g.strokeStyle = '#b9c0c9'; g.lineWidth = 3; for(let x = 12; x < L; x += 18){ g.beginPath(); g.moveTo(x, -6); g.lineTo(x, 6); g.stroke(); }
      g.restore();
      g.fillStyle = lin(g, 0, 446, 0, 470, [[0, '#9aa1aa'], [1, '#4a5059']]); rr(36, 448, 48, 22, 5); g.fill();
      g.fillStyle = '#d5d9de'; g.beginPath(); g.arc(60, 456, 7, 0, Math.PI * 2); g.fill();
      // Vattenkanonen i krom pekar mot målet.
      const dir = Math.atan2(aim[1] - 430 - 60, aim[0] - NOZ[0]);
      g.fillStyle = '#4a5059'; g.fillRect(192, 462, 16, 10);
      g.save(); g.translate(200, 462); g.rotate(Math.max(-1.3, Math.min(0.2, dir)));
      g.fillStyle = lin(g, 0, -8, 0, 8, [[0, '#f4f6f8'], [0.5, '#9aa1aa'], [1, '#5b6470']]); rr(-6, -7, 42, 14, 6); g.fill();
      g.fillStyle = '#2a2d32'; g.beginPath(); g.ellipse(36, 0, 3, 6, 0, 0, Math.PI * 2); g.fill();
      g.restore();
      g.fillStyle = lin(g, 188, 450, 212, 474, [[0, '#d5d9de'], [1, '#5b6470']]); g.beginPath(); g.arc(200, 462, 12, 0, Math.PI * 2); g.fill();
    }
    function drawTree(){
      g.fillStyle = lin(g, TREE.x - 16, 0, TREE.x + 16, 0, [[0, '#8a5a32'], [1, '#4e3018']]); g.beginPath(); g.moveTo(TREE.x - 16, GROUND); g.lineTo(TREE.x - 11, TREE.y); g.lineTo(TREE.x + 11, TREE.y); g.lineTo(TREE.x + 16, GROUND); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1.5; for(let i = 0; i < 5; i++){ g.beginPath(); g.moveTo(TREE.x - 8 + i * 4, TREE.y + 30 + i * 30); g.lineTo(TREE.x - 6 + i * 4, TREE.y + 60 + i * 30); g.stroke(); }
      const blobs = [[0, -20, TREE.r], [-50, 20, 52], [50, 16, 54], [-20, -60, 46], [30, -54, 44]];
      blobs.forEach(([dx, dy, r]) => { const gr = g.createRadialGradient(TREE.x + dx - r * 0.3, TREE.y + dy - r * 0.35, r * 0.1, TREE.x + dx, TREE.y + dy, r); gr.addColorStop(0, '#7cc66a'); gr.addColorStop(0.6, '#3f9a3f'); gr.addColorStop(1, '#2c7030');
        g.fillStyle = gr; g.beginPath(); g.arc(TREE.x + dx, TREE.y + dy, r, 0, Math.PI * 2); g.fill(); });
      g.fillStyle = 'rgba(255,255,255,.12)'; for(let i = 0; i < 18; i++){ const a = hash(i) * Math.PI * 2, d = hash(i + 3) * TREE.r; g.beginPath(); g.ellipse(TREE.x + Math.cos(a) * d, TREE.y - 20 + Math.sin(a) * d * 0.8, 7, 4, a, 0, Math.PI * 2); g.fill(); }
      [[-40, 30], [36, 40], [-6, -40]].forEach(([dx, dy]) => { g.fillStyle = '#e8302a'; g.beginPath(); g.arc(TREE.x + dx, TREE.y + dy, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(TREE.x + dx - 2, TREE.y + dy - 2, 1.8, 0, Math.PI * 2); g.fill(); });
    }
    function draw(){
      if(!bgCv) bgCv = offscreen(paintBg);
      if(!houseCv || houseKey !== houseCol){ houseCv = offscreen(paintHouse); houseKey = houseCol; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#bfe3f7'; g.fillRect(0, 0, cv.width, cv.height);
      g.drawImage(bgCv, 0, 0); g.drawImage(houseCv, 0, 0);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      // Vindstrumpa (stor nivå)
      if(big){ const k = Math.max(-1, Math.min(1, wind / 200)), wx = 420, wy = 120;
        g.strokeStyle = '#5b6470'; g.lineWidth = 4; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx, wy + 110); g.stroke();
        for(let i = 0; i < 4; i++){ g.fillStyle = i % 2 ? '#fff' : '#e8302a'; const x0 = wx + Math.sign(k || 1) * i * 16 * Math.max(0.35, Math.abs(k)); g.beginPath();
          g.moveTo(x0, wy - 12 + i * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy - 10 + (i + 1) * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy + 10 - (i + 1) * 2.5); g.lineTo(x0, wy + 12 - i * 2.5); g.closePath(); g.fill(); }
        g.fillStyle = '#1D2842'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(k < -0.05 ? '⬅ vind' : k > 0.05 ? 'vind ➡' : 'vind', wx, wy + 136);
      }
      WIN.forEach(([x, y]) => drawWindow(x, y, fires.find(q => q.x === x && q.y === y)));
      drawTree();
      drawTruck();
      g.font = '52px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(phase === 'done' && catT > 3.8 ? '😺' : '🐱', catPos[0], catPos[1]); g.textBaseline = 'alphabetic';
      if(phase === 'cat'){ g.strokeStyle = '#f5c02e'; g.lineWidth = 5; g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(CAT[0], CAT[1], 42, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      // Elden
      fires.forEach(f => { if(!f.out) flame(f.x, f.y + 34, 34 + 30 * f.hp, f.seed); });
      if(hint && !hint.out){ g.strokeStyle = '#2f6fd6'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(hint.x, hint.y, 58, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      // Rök: mjuka grå moln.
      smoke.forEach(s => { if(s.t <= 0) return; const a = Math.max(0, 0.55 - s.t / 4.5), sg = g.createRadialGradient(s.x, s.y, s.r * 0.2, s.x, s.y, s.r);
        sg.addColorStop(0, `rgba(120,126,134,${a})`); sg.addColorStop(1, 'rgba(120,126,134,0)'); g.fillStyle = sg; g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill(); });
      // Vattnet: blanka droppar med ljus kant, och stänk med små droppar.
      drops.forEach(p => { g.fillStyle = 'rgba(40,130,240,.85)'; g.beginPath(); g.arc(p.x, p.y, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(220,240,255,.9)'; g.beginPath(); g.arc(p.x - 2, p.y - 2, 2, 0, Math.PI * 2); g.fill(); });
      splashes.forEach(s => { const k = s.t / 0.35; g.globalAlpha = 1 - k; g.strokeStyle = 'rgba(150,205,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(s.x, s.y, 6 + s.t * 50, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
        g.fillStyle = 'rgba(150,205,255,.95)'; for(let i = 0; i < 4; i++){ const a = Math.PI * (1.15 + i * 0.23); g.beginPath(); g.arc(s.x + Math.cos(a) * (10 + s.t * 70), s.y + Math.sin(a) * (10 + s.t * 70) + k * k * 20, 2.5, 0, Math.PI * 2); g.fill(); } }); g.globalAlpha = 1;
      // sikte
      if(phase === 'fire' && (spraying || clock < sprayUntil)){ g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(aim[0], aim[1], 20, 0, Math.PI * 2); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.5; g.beginPath(); g.arc(aim[0], aim[1], 23, 0, Math.PI * 2); g.stroke(); }
    }

    // ---------- Styrning ----------
    const toWorld = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / (r.width || 1); return [((e.clientX - r.left) * k - ox) / scale, ((e.clientY - r.top) * k - oy) / scale]; };
    const setAim = p => { aim = [Math.max(260, Math.min(VW - 10, p[0])), Math.max(60, Math.min(GROUND, p[1]))]; };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault(); actx(); const p = toWorld(e);
      if((phase === 'cat') && Math.hypot(p[0] - CAT[0], p[1] - CAT[1]) < 80){ rescue(); return; }
      if(phase !== 'fire') return;
      try{ cv.setPointerCapture(e.pointerId); }catch(x){}
      setAim(p); spraying = true; sprayUntil = clock + 0.5;
    });
    cv.addEventListener('pointermove', e => { if(spraying) setAim(toWorld(e)); });
    const up = () => { spraying = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    const onKey = e => { if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); if(phase === 'cat') rescue(); else if(phase === 'fire'){ const f = fires.find(q => !q.out); if(f){ aim = [f.x, f.y]; sprayUntil = clock + 0.6; } } } };
    window.addEventListener('keydown', onKey);
    endEl.querySelector('button').addEventListener('click', newRound);

    // Rita varje bildruta när något rör sig, annars varannan (elden fladdrar ändå mjukt).
    let raf = 0, last = 0, n = 0;
    function frame(t){
      raf = requestAnimationFrame(frame); const dt = Math.min(0.04, (t - (last || t)) / 1000); last = t; step(dt);
      const busy = drops.length || splashes.length || smoke.length || spraying || phase === 'ladder';
      if(busy || ++n % 2 === 0) draw();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); newRound(); raf = requestAnimationFrame(frame);

    return {
      stop(){ cancelAnimationFrame(raf); waterSound(false); timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} setTimeout(() => { try{ if(ac) ac.close(); }catch(e){} }, 300); root.innerHTML = ''; },
      _test: {state: () => ({phase, burning: burning(), fires: fires.map(f => ({x: f.x, y: f.y, hp: f.hp, out: f.out})), wind, rounds, drops: drops.length}),
        aimAt: (x, y, on) => { aim = [x, y]; spraying = !!on; }, rescue, step, CAT}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'brandkaren', title: 'Brandkåren', icon: '🚒',
    about: 'Det brinner! Håll fingret på elden så sprutar brandbilen vatten dit. När alla bränder är släckta räddar stegen katten i trädet. Liten: 4 bränder. Stor: 7 bränder och vind.',
    start
  });
})();

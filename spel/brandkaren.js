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
    let scale = 1, ox = 0, oy = 0, dpr = 1;
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
      scale = Math.min(w / VW, h / VH); ox = (w - VW * scale) / 2; oy = (h - VH * scale) / 2;
    }
    const rr = (x, y, w, h, r) => { g.beginPath(); if(g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
    function flame(x, base, s, seed){
      const fl = Math.sin(clock * 11 + seed) * s * 0.12, fl2 = Math.sin(clock * 7 + seed * 2) * s * 0.08;
      [['#e8302a', 1], ['#ff8a1e', 0.72], ['#ffd23a', 0.45]].forEach(([c, k]) => {
        const w = s * 0.55 * k, h = s * 1.7 * k;
        g.fillStyle = c; g.beginPath(); g.moveTo(x - w, base);
        g.quadraticCurveTo(x - w * 1.25, base - h * 0.55, x + fl, base - h);
        g.quadraticCurveTo(x + w * 1.25 + fl2, base - h * 0.5, x + w, base); g.closePath(); g.fill();
      });
    }
    function drawTruck(){
      // Brandbilen: hytt till höger, stegen på taket, vattenkanonen bak.
      g.fillStyle = '#d7261e'; g.strokeStyle = '#1e2329'; g.lineWidth = 4; g.lineJoin = 'round';
      rr(30, 470, 200, 110, 12); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(230, 500); g.lineTo(285, 500); g.lineTo(305, 545); g.lineTo(305, 580); g.lineTo(230, 580); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#9fd6ff'; g.beginPath(); g.moveTo(240, 510); g.lineTo(280, 510); g.lineTo(294, 542); g.lineTo(240, 542); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#f5c02e'; g.fillRect(30, 540, 200, 10);
      g.fillStyle = '#fff'; g.font = 'bold 22px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('112', 130, 520);
      // blåljus på hytten
      const on = Math.floor(clock * 3) % 2 === 0 && phase !== 'done';
      g.fillStyle = on ? '#3a7bff' : '#1d3e80'; rr(250, 486, 26, 14, 5); g.fill(); g.stroke();
      // hjul
      [80, 250].forEach(x => { g.fillStyle = '#1e2329'; g.beginPath(); g.arc(x, 588, 30, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9aa4b0'; g.beginPath(); g.arc(x, 588, 12, 0, Math.PI * 2); g.fill(); });
      // stegen (fälls ut mot katten)
      const ang0 = -0.05, ang1 = Math.atan2(CAT[1] + 26 - 456, CAT[0] - 10 - 60), len0 = 170, len1 = Math.hypot(CAT[0] - 10 - 60, CAT[1] + 26 - 456);
      const a = ang0 + (ang1 - ang0) * ladder, L = len0 + (len1 - len0) * ladder;
      g.save(); g.translate(60, 456); g.rotate(a);
      g.strokeStyle = '#bfc6cf'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -7); g.lineTo(L, -7); g.moveTo(0, 7); g.lineTo(L, 7); g.stroke();
      g.lineWidth = 3; for(let x = 12; x < L; x += 18){ g.beginPath(); g.moveTo(x, -7); g.lineTo(x, 7); g.stroke(); }
      g.restore();
      g.fillStyle = '#8a929c'; g.beginPath(); g.arc(60, 456, 10, 0, Math.PI * 2); g.fill();
      // vattenkanonen pekar mot målet
      const dir = Math.atan2(aim[1] - 430 - 60, aim[0] - NOZ[0]);
      g.save(); g.translate(200, 462); g.rotate(Math.max(-1.3, Math.min(0.2, dir)));
      g.fillStyle = '#c0c6ce'; g.strokeStyle = '#1e2329'; g.lineWidth = 3; rr(-6, -8, 40, 16, 6); g.fill(); g.stroke();
      g.restore();
      g.fillStyle = '#5b6470'; g.beginPath(); g.arc(200, 462, 12, 0, Math.PI * 2); g.fill();
    }
    function draw(){
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#bfe3f7'; g.fillRect(0, 0, cv.width, cv.height);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      const sky = g.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, '#9ed2f2'); sky.addColorStop(1, '#e6f4fb'); g.fillStyle = sky; g.fillRect(0, 0, VW, GROUND);
      g.fillStyle = '#7cc26b'; g.fillRect(0, GROUND, VW, VH - GROUND); g.fillStyle = '#8a929c'; g.fillRect(0, GROUND + 24, VW, 40);
      // Vindstrumpa (stor nivå)
      if(big){ const k = Math.max(-1, Math.min(1, wind / 200)), wx = 420, wy = 120;
        g.strokeStyle = '#5b6470'; g.lineWidth = 4; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx, wy + 110); g.stroke();
        for(let i = 0; i < 4; i++){ g.fillStyle = i % 2 ? '#fff' : '#e8302a'; const x0 = wx + Math.sign(k || 1) * i * 16 * Math.max(0.35, Math.abs(k)); g.beginPath();
          g.moveTo(x0, wy - 12 + i * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy - 10 + (i + 1) * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy + 10 - (i + 1) * 2.5); g.lineTo(x0, wy + 12 - i * 2.5); g.closePath(); g.fill(); }
        g.fillStyle = '#1D2842'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(k < -0.05 ? '⬅ vind' : k > 0.05 ? 'vind ➡' : 'vind', wx, wy + 136);
      }
      // Huset
      g.fillStyle = houseCol; g.strokeStyle = '#1e2329'; g.lineWidth = 4; g.fillRect(HOUSE.x0, HOUSE.y0, HOUSE.x1 - HOUSE.x0, GROUND - HOUSE.y0); g.strokeRect(HOUSE.x0, HOUSE.y0, HOUSE.x1 - HOUSE.x0, GROUND - HOUSE.y0);
      g.fillStyle = '#9b3b2e'; g.beginPath(); g.moveTo(HOUSE.x0 - 24, HOUSE.y0 + 2); g.lineTo((HOUSE.x0 + HOUSE.x1) / 2, 110); g.lineTo(HOUSE.x1 + 24, HOUSE.y0 + 2); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#7a5230'; rr(680, 480, 70, 140, 8); g.fill(); g.stroke(); g.fillStyle = '#f5c02e'; g.beginPath(); g.arc(735, 552, 5, 0, Math.PI * 2); g.fill();
      WIN.forEach(([x, y]) => {
        const f = fires.find(q => q.x === x && q.y === y), burn = f && !f.out, done = f && f.out;
        g.fillStyle = burn ? '#ffb347' : done ? '#cfe6f5' : '#9fd6ff'; rr(x - 42, y - 38, 84, 76, 6); g.fill(); g.stroke();
        if(burn){ g.fillStyle = 'rgba(255,90,30,.35)'; rr(x - 42, y - 38, 84, 76, 6); g.fill(); }
        g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 36); g.lineTo(x, y + 36); g.moveTo(x - 40, y); g.lineTo(x + 40, y); g.stroke();
        g.strokeStyle = '#1e2329'; g.lineWidth = 4;
        if(done && clock - f.outT > 1.2){ g.font = '34px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('🙂', x + 20, y + 26); }
      });
      // Trädet och katten
      g.fillStyle = '#7a5230'; g.fillRect(TREE.x - 14, TREE.y, 28, GROUND - TREE.y);
      g.fillStyle = '#3f9a3f'; [[0, -20, TREE.r], [-50, 20, 52], [50, 16, 54]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(TREE.x + dx, TREE.y + dy, r, 0, Math.PI * 2); g.fill(); });
      drawTruck();
      g.font = '52px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(phase === 'done' && catT > 3.8 ? '😺' : '🐱', catPos[0], catPos[1]); g.textBaseline = 'alphabetic';
      if(phase === 'cat'){ g.strokeStyle = '#f5c02e'; g.lineWidth = 5; g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(CAT[0], CAT[1], 42, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      // Elden
      fires.forEach(f => { if(!f.out) flame(f.x, f.y + 34, 34 + 30 * f.hp, f.seed); });
      if(hint && !hint.out){ g.strokeStyle = '#2f6fd6'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(hint.x, hint.y, 58, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      // Rök, vatten och stänk
      smoke.forEach(s => { if(s.t <= 0) return; g.fillStyle = `rgba(110,118,128,${Math.max(0, 0.55 - s.t / 4.5)})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill(); });
      g.fillStyle = 'rgba(60,150,255,.85)'; drops.forEach(p => { g.beginPath(); g.arc(p.x, p.y, 6, 0, Math.PI * 2); g.fill(); });
      g.strokeStyle = 'rgba(120,190,255,.9)'; g.lineWidth = 3; splashes.forEach(s => { const r = 6 + s.t * 50; g.globalAlpha = 1 - s.t / 0.35; g.beginPath(); g.arc(s.x, s.y, r, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }); g.globalAlpha = 1;
      // sikte
      if(phase === 'fire' && (spraying || clock < sprayUntil)){ g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.arc(aim[0], aim[1], 20, 0, Math.PI * 2); g.stroke(); }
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

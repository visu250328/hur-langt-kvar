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
.bs-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);z-index:5}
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
  function drawVehicle(g, type, col, wreck, seed){
    const T = TYPES[type], c = COLORS[col].hex, dark = '#1e2329', glass = wreck ? '#3a4652' : '#9fd6ff';
    g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#1e2329';
    const wheel = (x, r, flat) => { g.fillStyle = dark; g.beginPath(); flat ? g.ellipse(x, -r * 0.8, r, r * 0.8, 0, 0, Math.PI * 2) : g.arc(x, -r, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#9aa4b0'; g.beginPath(); g.arc(x, flat ? -r * 0.8 : -r, r * 0.42, 0, Math.PI * 2); g.fill(); };
    const shape = (pts, fill) => { g.fillStyle = fill; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.stroke(); };
    if(type === 'bil'){
      shape([[2, -12], [2, -30], [10, -36], [30, -38], [42, -54], [84, -54], [98, -38], [116, -34], [118, -12]], c);
      shape([[46, -51], [64, -51], [64, -38], [36, -38]], glass); shape([[68, -51], [82, -51], [94, -38], [68, -38]], glass);
      wheel(26, 13, wreck && seed % 3 === 0); wheel(94, 13);
    }else if(type === 'buss'){
      shape([[2, -12], [2, -60], [10, -64], [160, -64], [166, -56], [166, -12]], c);
      for(let i = 0; i < 5; i++) shape([[12 + i * 28, -56], [34 + i * 28, -56], [34 + i * 28, -38], [12 + i * 28, -38]], glass);
      shape([[148, -56], [160, -56], [162, -36], [148, -36]], glass);
      wheel(30, 13); wheel(136, 13, wreck && seed % 2 === 0);
    }else if(type === 'lastbil'){
      shape([[2, -14], [2, -50], [100, -50], [100, -14]], c);
      shape([[104, -14], [104, -58], [130, -58], [146, -40], [146, -14]], c);
      shape([[110, -54], [128, -54], [140, -40], [110, -40]], glass);
      wheel(24, 13); wheel(70, 13, wreck && seed % 3 === 1); wheel(124, 13);
    }else{
      shape([[4, -18], [4, -46], [52, -46], [52, -74], [90, -74], [94, -40], [94, -22]], c);
      shape([[58, -68], [84, -68], [86, -46], [58, -46]], glass);
      g.fillStyle = '#5b6470'; g.fillRect(14, -58, 6, 12);
      wheel(72, 24); wheel(18, 13, wreck && seed % 2 === 1);
    }
    if(wreck){
      // Rost, bucklor och en sprucken ruta.
      g.fillStyle = 'rgba(122,74,31,.55)'; [[0.2, 0.55], [0.55, 0.7], [0.8, 0.45]].forEach(([fx, fy], i) => { if((seed >> i) & 1){ g.beginPath(); g.ellipse(T.w * fx, -T.h * fy * 0.6 - 10, 7, 5, 0.4, 0, Math.PI * 2); g.fill(); } });
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(T.w * 0.3, -22); g.quadraticCurveTo(T.w * 0.4, -28, T.w * 0.5, -21); g.stroke();
    }
  }
  // Färgklick för uppdrag med bara färg.
  function drawSwatch(g, col){
    g.fillStyle = COLORS[col].hex; g.strokeStyle = '#1e2329'; g.lineWidth = 3;
    g.beginPath(); g.ellipse(36, 20, 26, 15, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(28, 14, 8, 4, -0.4, 0, Math.PI * 2); g.fill();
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
      // Ny bil: kaross, tak, dörrar, motor (huv), hjul och lampor. Saknade delar streckade.
      const P = k => fullColor || parts[k] || (partsUsed.some(p => p.k === k) ? null : '#c6ccd4');
      g.save(); g.translate(gx, gy); g.scale(sc, sc); g.lineJoin = 'round';
      const part = (k, path, after) => {
        const c = P(k); g.beginPath(); path(); g.closePath();
        if(c){ g.fillStyle = c; g.fill(); g.setLineDash([]); g.strokeStyle = '#1e2329'; g.lineWidth = 3; g.stroke(); }
        else { g.setLineDash([7, 6]); g.strokeStyle = '#2f6fd6'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]); }
        if(after) after(c);
      };
      part('kaross', () => { g.moveTo(10, 110); g.lineTo(10, 78); g.quadraticCurveTo(14, 68, 30, 66); g.lineTo(150, 62); g.lineTo(150, 110); });
      part('motor', () => { g.moveTo(150, 62); g.lineTo(200, 66); g.quadraticCurveTo(222, 70, 224, 86); g.lineTo(226, 110); g.lineTo(150, 110); });
      part('tak', () => { g.moveTo(52, 66); g.lineTo(78, 34); g.lineTo(140, 34); g.lineTo(166, 64); }, c => { g.fillStyle = c ? '#9fd6ff' : 'rgba(47,111,214,.08)'; g.beginPath(); g.moveTo(66, 62); g.lineTo(84, 40); g.lineTo(106, 40); g.lineTo(106, 62); g.closePath(); g.moveTo(112, 62); g.lineTo(112, 40); g.lineTo(136, 40); g.lineTo(154, 62); g.closePath(); g.fill(); });
      part('dorrar', () => { g.moveTo(64, 70); g.lineTo(150, 68); g.lineTo(150, 104); g.lineTo(64, 104); }, c => { if(c){ g.strokeStyle = '#1e2329'; g.lineWidth = 2; g.beginPath(); g.moveTo(107, 69); g.lineTo(107, 104); g.stroke(); g.fillStyle = '#d9dde3'; g.fillRect(90, 80, 12, 4); g.fillRect(134, 80, 12, 4); } });
      part('lampor', () => { g.rect(212, 76, 14, 10); }, null);
      const lc = P('lampor'); g.beginPath(); g.rect(8, 76, 9, 10); if(lc){ g.fillStyle = lc === '#c6ccd4' ? lc : '#e8302a'; g.fill(); g.strokeStyle = '#1e2329'; g.lineWidth = 2; g.stroke(); } else { g.setLineDash([5, 5]); g.strokeStyle = '#2f6fd6'; g.stroke(); g.setLineDash([]); }
      const hc = P('hjul');
      [50, 186].forEach(x => { g.beginPath(); g.arc(x, 110, 22, 0, Math.PI * 2);
        if(hc){ g.fillStyle = '#1e2329'; g.fill(); g.fillStyle = hc; g.beginPath(); g.arc(x, 110, 11, 0, Math.PI * 2); g.fill(); }
        else { g.setLineDash([7, 6]); g.strokeStyle = '#2f6fd6'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]); } });
      g.restore();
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
    }
    function draw(){
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#cfe3f2'; g.fillRect(0, 0, cv.width, cv.height);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      // Himmel, staket och mark.
      const sky = g.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, '#a9d4f5'); sky.addColorStop(1, '#e3f1fb'); g.fillStyle = sky; g.fillRect(0, 0, VW, GROUND);
      g.fillStyle = '#9aa4b0'; for(let x = 0; x < VW; x += 26) g.fillRect(x, 470, 4, 170);
      g.fillStyle = '#8a929c'; g.fillRect(0, 500, VW, 5); g.fillRect(0, 560, VW, 5);
      g.fillStyle = '#8a6a48'; g.fillRect(0, GROUND, VW, VH - GROUND); g.fillStyle = '#6f553a'; for(let x = 10; x < VW; x += 46) g.fillRect(x, GROUND + 14 + (x % 3) * 8, 18, 5);
      // Ritningen på väggen.
      g.fillStyle = '#1f4f8f'; g.strokeStyle = '#e3eefb'; g.lineWidth = 4; g.beginPath(); g.roundRect ? g.roundRect(BP.x, BP.y, BP.w, BP.h, 14) : g.rect(BP.x, BP.y, BP.w, BP.h); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; for(let x = BP.x + 12; x < BP.x + BP.w; x += 16){ g.beginPath(); g.moveTo(x, BP.y + 4); g.lineTo(x, BP.y + BP.h - 4); g.stroke(); }
      for(let y = BP.y + 12; y < BP.y + BP.h; y += 16){ g.beginPath(); g.moveTo(BP.x + 4, y); g.lineTo(BP.x + BP.w - 4, y); g.stroke(); }
      g.fillStyle = '#fff'; g.font = 'bold 18px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('RITNING: NY BIL', BP.x + 14, BP.y + 26);
      g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect ? g.roundRect(BP.x + 10, BP.y + 36, BP.w - 20, BP.h - 46, 10) : g.rect(BP.x + 10, BP.y + 36, BP.w - 20, BP.h - 46); g.fill();
      drawNewCar(BP.x + 12, BP.y + 40, 1.08, null);
      if(task && !finishing){ const [px, py] = partPos(task.part.k); g.strokeStyle = '#f5c02e'; g.lineWidth = 4; g.globalAlpha = 0.6 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(px, py, 20, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      // Krossen (bakre del).
      g.fillStyle = '#5b6470'; g.fillRect(CR.x0, CR.mouth, CR.x1 - CR.x0, GROUND - CR.mouth);
      g.fillStyle = '#3a3f47'; g.fillRect(CR.in0, CR.mouth + 10, CR.in1 - CR.in0, GROUND - CR.mouth - 20);
      // Vrak i högen.
      cols.forEach(st => st.forEach(w => { if(w === carry) return; drawWreckAt(w); }));
      drops.forEach(w => { if(w.target === 'pile' && !cols.some(st => st.includes(w))) drawWreckAt(w); });
      if(inCrusher) drawWreckAt(inCrusher);
      // Pressen.
      const py = CR.mouth - 60 + press * 120;
      // Pressens bom sitter strax ovanför krossen, så att kolven inte skymmer ritningen.
      const boomY = 318; g.fillStyle = '#4a5059'; g.fillRect(CR.x0 + 6, boomY, CR.x1 - CR.x0 - 12, 18); g.fillRect(CR.x0 + 6, boomY, 14, CR.mouth - boomY); g.fillRect(CR.x1 - 20, boomY, 14, CR.mouth - boomY);
      g.fillStyle = '#5b6470'; g.fillRect((CR.in0 + CR.in1) / 2 - 10, boomY + 18, 20, py - boomY - 18);
      g.fillStyle = '#8a929c'; g.fillRect(CR.in0 + 6, py, CR.in1 - CR.in0 - 12, 26);
      // Krossens front och skylt.
      g.fillStyle = '#f5c02e'; g.fillRect(CR.x0, CR.mouth - 8, CR.x1 - CR.x0, 18); g.fillStyle = '#1e2329'; for(let x = CR.x0; x < CR.x1; x += 24){ g.beginPath(); g.moveTo(x, CR.mouth - 8); g.lineTo(x + 12, CR.mouth - 8); g.lineTo(x, CR.mouth + 10); g.closePath(); g.fill(); }
      g.fillStyle = '#4a5059'; g.fillRect(CR.x0, 560, CR.x1 - CR.x0, 80);
      g.fillStyle = '#fff'; g.font = 'bold 26px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('KROSS', (CR.x0 + CR.x1) / 2, 610);
      // Ledtråd.
      if(hintOn && cols.some(st => st.includes(hintOn))){ const T = TYPES[hintOn.type]; g.strokeStyle = '#f5c02e'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4;
        g.beginPath(); g.ellipse(hintOn.x + T.w / 2, hintOn.y - T.h / 2, T.w / 2 + 16, T.h / 2 + 16, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      // Kranen.
      g.fillStyle = '#e0a800'; g.fillRect(20, RAIL - 10, VW - 40, 12); g.fillStyle = '#b8860b'; for(let x = 30; x < VW - 30; x += 40) g.fillRect(x, RAIL - 10, 4, 12);
      g.fillStyle = '#e0a800'; g.fillRect(20, RAIL, 14, GROUND - RAIL); g.fillRect(VW - 34, RAIL, 14, GROUND - RAIL);
      const mx = crane.x + Math.sin(crane.a) * (crane.y - RAIL), my = crane.y;
      g.fillStyle = '#3a3f47'; g.fillRect(crane.x - 30, RAIL - 16, 60, 24); g.fillStyle = '#f5c02e'; g.fillRect(crane.x - 26, RAIL - 12, 52, 8);
      g.strokeStyle = '#222'; g.lineWidth = 3; g.beginPath(); g.moveTo(crane.x, RAIL + 8); g.lineTo(mx, my); g.stroke();
      if(carry) drawWreckAt(carry);
      g.fillStyle = '#2e3238'; g.beginPath(); g.roundRect ? g.roundRect(mx - 34, my, 68, 18, 6) : g.rect(mx - 34, my, 68, 18); g.fill();
      g.fillStyle = '#c9342a'; g.fillRect(mx - 34, my + 12, 68, 6);
      if(carry){ g.strokeStyle = 'rgba(245,192,46,.8)'; g.lineWidth = 2; [-20, 0, 20].forEach(dx => { g.beginPath(); g.moveTo(mx + dx, my + 20); g.lineTo(mx + dx + Math.sin(clock * 20 + dx) * 3, my + 30); g.stroke(); }); }
      // Kuber som flyger till ritningen.
      cubes.forEach(c => { const s = 30 * (c.s || 1); g.fillStyle = c.col; g.strokeStyle = '#1e2329'; g.lineWidth = 2.5; g.fillRect(c.x - s / 2, c.y - s / 2, s, s); g.strokeRect(c.x - s / 2, c.y - s / 2, s, s); });
      // Den färdiga bilen kör iväg.
      if(finishing){ const t = finishing.t, x = -260 + t * 420; drawNewCar(x, GROUND - 134, 1.0, null); }
    }
    function drawWreckAt(w){
      const T = TYPES[w.type];
      g.save(); g.translate(w.x, w.y);
      if(w.squash){ const k = 1 - w.squash * 0.7; g.translate(T.w * (1 - k) / 2, 0); g.scale(k, 1 - w.squash * 0.6); }
      drawVehicle(g, w.type, w.col, true, w.seed); g.restore();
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

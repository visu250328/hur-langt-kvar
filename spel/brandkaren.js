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
  const COLORS = ['#e8d6a6', '#f2b8a0', '#cfe0b4', '#f5e08c', '#c9d9ef', '#e9c3dc'];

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
    // Skolan: lång tvåvånings byggnad med platt tak, skylt, klocka och flaggstång.
    function paintSchool(b){
      const x0 = 440, x1 = 995, y0 = 270, c = houseCol;
      b.fillStyle = lin(b, x0, 0, x1, 0, [[0, mix(c, -0.15)], [0.5, mix(c, 0.06)], [1, mix(c, -0.2)]]); b.fillRect(x0, y0, x1 - x0, GROUND - y0);
      b.fillStyle = 'rgba(0,0,0,.07)'; for(let y = y0 + 10; y < GROUND; y += 10) for(let x = x0 + ((y / 10) % 2) * 15; x < x1; x += 30) b.fillRect(x, y, 1.5, 10);
      b.fillStyle = 'rgba(0,0,0,.06)'; for(let y = y0 + 10; y < GROUND; y += 10) b.fillRect(x0, y, x1 - x0, 1.2);
      b.fillStyle = '#5b6470'; b.fillRect(x0 - 10, y0 - 14, x1 - x0 + 20, 16); b.fillStyle = '#9aa1aa'; b.fillRect(x0 - 10, y0 - 14, x1 - x0 + 20, 4);
      b.fillStyle = lin(b, 0, GROUND - 24, 0, GROUND, [[0, '#8a929c'], [1, '#5b6470']]); b.fillRect(x0 - 4, GROUND - 24, x1 - x0 + 8, 24);
      b.fillStyle = '#2f6fd6'; rr2(b, 640, y0 - 64, 230, 44, 10); b.fill(); b.strokeStyle = '#1d3e80'; b.lineWidth = 2; b.stroke();
      b.fillStyle = '#fff'; b.font = 'bold 30px system-ui,sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText('SKOLA', 755, y0 - 41);
      b.fillStyle = '#fff'; b.beginPath(); b.arc(950, y0 - 40, 20, 0, Math.PI * 2); b.fill(); b.strokeStyle = '#333'; b.lineWidth = 2.5; b.stroke();
      b.beginPath(); b.moveTo(950, y0 - 40); b.lineTo(950, y0 - 54); b.moveTo(950, y0 - 40); b.lineTo(960, y0 - 36); b.stroke();
      b.fillStyle = '#9aa1aa'; b.fillRect(470, 90, 5, y0 - 104); b.fillStyle = '#2f6fd6'; b.fillRect(475, 94, 46, 30); b.fillStyle = '#f5c02e'; b.fillRect(487, 94, 9, 30); b.fillRect(475, 105, 46, 8);
      b.fillStyle = lin(b, 700, 0, 790, 0, [[0, '#2f6fd6'], [1, '#1d4ea0']]); rr2(b, 705, 520, 90, 100, 6); b.fill(); b.strokeStyle = '#123'; b.lineWidth = 2; b.stroke();
      b.fillStyle = lin(b, 0, 530, 0, 600, [[0, '#9fd0f0'], [1, '#2a5a86']]); b.fillRect(715, 530, 30, 70); b.fillRect(755, 530, 30, 70);
      b.strokeStyle = '#3a2a1e'; b.lineWidth = 2; b.strokeRect(x0, y0, x1 - x0, GROUND - y0);
    }
    // Bondgården: röd lada med brutet tak, vita knutar, stora portar, hölucka och höbalar.
    function paintBarn(b){
      const x0 = 480, x1 = 940, y0 = 330, red = '#b8322a';
      b.fillStyle = lin(b, x0, 0, x1, 0, [[0, '#8e231c'], [0.5, red], [1, '#7a1d17']]); b.fillRect(x0, y0, x1 - x0, GROUND - y0);
      b.strokeStyle = 'rgba(0,0,0,.18)'; b.lineWidth = 1.5; for(let x = x0 + 12; x < x1; x += 12){ b.beginPath(); b.moveTo(x, y0); b.lineTo(x, GROUND); b.stroke(); }
      const roof = () => { b.beginPath(); b.moveTo(x0 - 20, y0 + 4); b.lineTo(x0 + 40, 210); b.lineTo(710, 140); b.lineTo(x1 - 40, 210); b.lineTo(x1 + 20, y0 + 4); b.closePath(); };
      roof(); b.fillStyle = lin(b, 0, 140, 0, y0, [[0, '#4a4f57'], [1, '#2a2e34']]); b.fill(); b.strokeStyle = '#1a1c20'; b.lineWidth = 2; b.stroke();
      b.save(); roof(); b.clip(); b.strokeStyle = 'rgba(255,255,255,.08)'; b.lineWidth = 2; for(let x = x0 - 20; x < x1 + 20; x += 14){ b.beginPath(); b.moveTo(x, 130); b.lineTo(x, y0 + 6); b.stroke(); } b.restore();
      b.fillStyle = red; b.beginPath(); b.moveTo(x0 + 10, y0); b.lineTo(x0 + 50, 222); b.lineTo(710, 156); b.lineTo(x1 - 50, 222); b.lineTo(x1 - 10, y0); b.closePath(); b.fill();
      b.fillStyle = '#f4f6f8'; b.fillRect(x0 - 6, y0, 10, GROUND - y0); b.fillRect(x1 - 4, y0, 10, GROUND - y0);
      b.fillStyle = '#6e1a14'; b.fillRect(640, 470, 140, 150); b.strokeStyle = '#f4f6f8'; b.lineWidth = 6; b.strokeRect(640, 470, 140, 150);
      b.beginPath(); b.moveTo(640, 470); b.lineTo(710, 545); b.lineTo(780, 470); b.moveTo(640, 620); b.lineTo(710, 545); b.lineTo(780, 620); b.moveTo(710, 470); b.lineTo(710, 620); b.stroke();
      // Höbalar.
      [[510, 590], [915, 590], [640, 596]].forEach(([x, y], i) => { if(i === 2) return; b.fillStyle = lin(b, 0, y - 28, 0, y + 30, [[0, '#f5d27a'], [1, '#c99a30']]); rr2(b, x - 42, y - 28, 84, 58, 10); b.fill();
        b.strokeStyle = 'rgba(120,80,20,.5)'; b.lineWidth = 1.5; for(let k = 0; k < 7; k++){ b.beginPath(); b.moveTo(x - 38, y - 22 + k * 8); b.lineTo(x + 38, y - 20 + k * 8); b.stroke(); }
        b.strokeStyle = '#8a5a2b'; b.lineWidth = 3; b.beginPath(); b.moveTo(x - 14, y - 28); b.lineTo(x - 14, y + 30); b.moveTo(x + 14, y - 28); b.lineTo(x + 14, y + 30); b.stroke(); });
      // Vattenho och ett staket.
      b.fillStyle = '#7a5230'; for(let x = 960; x < 1000; x += 20){ b.fillRect(x, 560, 6, 60); } b.fillRect(955, 575, 45, 6); b.fillRect(955, 595, 45, 6);
      b.strokeStyle = '#3a1a10'; b.lineWidth = 2; b.strokeRect(x0, y0, x1 - x0, GROUND - y0);
    }
    // Höghuset: sex våningar med balkonger, platt tak med räcke och en entré.
    function paintTower(b){
      const x0 = 550, x1 = 890, y0 = 100, c = houseCol;
      b.fillStyle = lin(b, x0, 0, x1, 0, [[0, mix(c, -0.25)], [0.45, mix(c, -0.05)], [1, mix(c, -0.3)]]); b.fillRect(x0, y0, x1 - x0, GROUND - y0);
      b.fillStyle = 'rgba(255,255,255,.12)'; for(let y = y0 + 80; y < GROUND - 40; y += 80) b.fillRect(x0, y - 2, x1 - x0, 4);
      b.fillStyle = '#5b6470'; b.fillRect(x0 - 6, y0 - 10, x1 - x0 + 12, 12); b.strokeStyle = '#5b6470'; b.lineWidth = 3;
      b.beginPath(); b.moveTo(x0, y0 - 30); b.lineTo(x1, y0 - 30); for(let x = x0; x <= x1; x += 20){ b.moveTo(x, y0 - 30); b.lineTo(x, y0 - 10); } b.stroke();
      b.fillStyle = '#3a3f47'; b.fillRect(800, 60, 50, 30); b.fillStyle = '#9aa1aa'; b.fillRect(800, 56, 50, 6);
      b.fillStyle = lin(b, 0, 530, 0, GROUND, [[0, '#9fd0f0'], [1, '#2a5a86']]); b.fillRect(680, 530, 80, 90); b.strokeStyle = '#1d2733'; b.lineWidth = 3; b.strokeRect(680, 530, 80, 90); b.beginPath(); b.moveTo(720, 530); b.lineTo(720, 620); b.stroke();
      b.fillStyle = '#2f6fd6'; b.fillRect(670, 516, 100, 12);
      b.strokeStyle = '#2a2d32'; b.lineWidth = 2; b.strokeRect(x0, y0, x1 - x0, GROUND - y0);
      // Fler hus i bakgrunden till höger.
      b.fillStyle = '#9fb3c6'; b.fillRect(905, 260, 95, GROUND - 260); b.fillStyle = 'rgba(255,255,255,.35)'; for(let y = 280; y < GROUND - 30; y += 40) for(let x = 915; x < 995; x += 26) b.fillRect(x, y, 14, 20);
    }
    // Skogen: en sjö till vänster, granar och lövträd, buskar och en tall nära sjön där djuret sitter.
    function paintForest(b){
      b.fillStyle = '#7ab36a'; b.beginPath(); b.moveTo(0, GROUND - 40); for(let x = 0; x <= VW; x += 20) b.lineTo(x, GROUND - 60 - 30 * Math.sin(x * 0.008 + 1)); b.lineTo(VW, GROUND); b.lineTo(0, GROUND); b.closePath(); b.fill();
      for(let i = 0; i < 22; i++){ const x = 260 + i * 36 + hash(i) * 20, h = 70 + hash(i + 4) * 50, y = GROUND - 70 - 20 * hash(i + 8); b.fillStyle = '#3f7a46'; b.beginPath(); b.moveTo(x, y - h); b.lineTo(x - h * 0.3, y); b.lineTo(x + h * 0.3, y); b.closePath(); b.fill(); }
      b.fillStyle = lin(b, 0, LAKE.y - 30, 0, GROUND + 20, [[0, '#7cc4f2'], [1, '#2f78c8']]); b.beginPath(); b.ellipse(120, GROUND - 6, 150, 34, 0, 0, Math.PI * 2); b.fill();
      b.fillStyle = 'rgba(255,255,255,.5)'; [[70, GROUND - 14, 40], [150, GROUND - 2, 30]].forEach(([x, y, w]) => b.fillRect(x, y, w, 2));
      b.fillStyle = '#e8eef4'; b.font = 'bold 18px system-ui,sans-serif'; b.textAlign = 'center'; b.fillText('Sjön', 120, GROUND + 10);
      // Tallen nära sjön.
      b.fillStyle = lin(b, 380, 0, 404, 0, [[0, '#8a5a32'], [1, '#5e3a1e']]); b.fillRect(382, 300, 20, GROUND - 300);
      [[392, 300, 70], [392, 250, 56], [392, 210, 44]].forEach(([x, y, r]) => { b.fillStyle = '#2f6a3a'; b.beginPath(); b.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI * 2); b.fill(); });
      // Träd och buskar som kan brinna.
      [[500, 420], [620, 395], [740, 430], [860, 405], [960, 430]].forEach(([x, y], i) => {
        b.fillStyle = lin(b, x - 10, 0, x + 10, 0, [[0, '#8a5a32'], [1, '#4e3018']]); b.fillRect(x - 9, y + 20, 18, GROUND - y - 20);
        const gr = b.createRadialGradient(x - 20, y - 30, 8, x, y - 6, 66); gr.addColorStop(0, '#86c96f'); gr.addColorStop(1, '#2f7a34');
        b.fillStyle = gr; [[0, -10, 58], [-34, 14, 38], [34, 12, 40]].forEach(([dx, dy, r]) => { b.beginPath(); b.arc(x + dx, y + dy, r, 0, Math.PI * 2); b.fill(); });
      });
      [[560, 585], [800, 590], [920, 588]].forEach(([x, y]) => { const gr = b.createRadialGradient(x - 10, y - 14, 4, x, y, 40); gr.addColorStop(0, '#7cc066'); gr.addColorStop(1, '#2f7a34'); b.fillStyle = gr;
        [[-22, 6, 24], [0, -4, 30], [24, 6, 24]].forEach(([dx, dy, r]) => { b.beginPath(); b.arc(x + dx, y + dy, r, 0, Math.PI * 2); b.fill(); }); });
    }
    const SCENE_PAINT = {hus: paintHouse, skola: paintSchool, gard: paintBarn, hoghus: paintTower, skog: paintForest};
    // Ett fönster i skala s: ram, glas, gardiner; brinnande lyser orange, släckta är sotiga en stund och torkas sedan rena.
    function drawWindow(x, y, f, s){
      g.save(); g.translate(x, y); g.scale(s, s);
      const burn = f && !f.out, done = f && f.out, age = done ? clock - f.outT : 0, soot = done ? Math.max(0, 1 - Math.max(0, age - 5) / 4) : 0;
      g.fillStyle = '#f4f6f8'; rr(-48, -44, 96, 88, 6); g.fill(); g.fillStyle = '#c9ced4'; g.fillRect(-52, 40, 104, 8);
      if(burn){ const gl = g.createRadialGradient(0, 20, 4, 0, 0, 60); gl.addColorStop(0, '#fff2a8'); gl.addColorStop(0.45, '#ff9a2e'); gl.addColorStop(1, '#b8341e'); g.fillStyle = gl; }
      else g.fillStyle = lin(g, -40, -36, 40, 36, [[0, soot > 0.3 ? '#8fa3b5' : '#9fd0f0'], [0.5, soot > 0.3 ? '#4a5866' : '#3b6f9a'], [1, soot > 0.3 ? '#2e3741' : '#1e3a55']]);
      rr(-40, -36, 80, 72, 4); g.fill();
      if(!burn){ g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(-40, 20); g.lineTo(-6, -36); g.lineTo(10, -36); g.lineTo(-26, 36); g.lineTo(-40, 36); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-38, -34, 14, 66); g.fillRect(24, -34, 14, 66); }
      g.strokeStyle = '#f4f6f8'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 36); g.moveTo(-40, 0); g.lineTo(40, 0); g.stroke();
      g.strokeStyle = '#3a3f47'; g.lineWidth = 1.5; rr(-48, -44, 96, 88, 6); g.stroke();
      if(done){
        if(soot > 0){ g.globalAlpha = soot; const sg = g.createRadialGradient(0, -50, 4, 0, -50, 50); sg.addColorStop(0, 'rgba(40,36,34,.6)'); sg.addColorStop(1, 'rgba(40,36,34,0)'); g.fillStyle = sg; g.beginPath(); g.ellipse(0, -52, 52, 30, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = 'rgba(30,28,26,.35)'; rr(-40, -36, 80, 72, 4); g.fill(); g.globalAlpha = 1; }
        if(age > 5 && age < 9){ const k = (age - 5) / 4, wx = -36 + Math.sin(k * Math.PI * 4) * 30; g.font = '30px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🧽', wx + 36, -10 + Math.cos(k * Math.PI * 4) * 16); }
        if(age > 9){ g.font = '34px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('🙂', 20, 26); }
      }
      g.restore();
    }
    // Brand på något annat än ett fönster (höbal, träd, buske, tak): efter släckningen ett svart sotmärke som bleknar.
    function drawOpenMark(f){
      if(!f.out) return; const age = clock - f.outT, soot = Math.max(0, 1 - Math.max(0, age - 5) / 5);
      if(soot <= 0) return; g.globalAlpha = soot * 0.7; const sg = g.createRadialGradient(f.x, f.y + 10, 4, f.x, f.y + 10, 44); sg.addColorStop(0, 'rgba(30,26,24,.9)'); sg.addColorStop(1, 'rgba(30,26,24,0)');
      g.fillStyle = sg; g.beginPath(); g.arc(f.x, f.y + 10, 44, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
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
      // Mönster i däcket och hål i fälgen som snurrar när bilen kör (wheelRot).
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; for(let i = 0; i < 14; i++){ const a = i / 14 * Math.PI * 2 + wheelRot; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); g.lineTo(x + Math.cos(a) * r * 0.97, y + Math.sin(a) * r * 0.97); g.stroke(); }
      const rim = r * 0.6; g.fillStyle = lin(g, x - rim, y - rim, x + rim, y + rim, [[0, '#f2f4f6'], [0.5, '#aab1ba'], [1, '#6d747d']]); g.beginPath(); g.arc(x, y, rim, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3a3f47'; for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2 + wheelRot; g.beginPath(); g.arc(x + Math.cos(a) * rim * 0.62, y + Math.sin(a) * rim * 0.62, rim * 0.12, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#d5d9de'; g.beginPath(); g.arc(x, y, rim * 0.3, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#5b6470'; g.lineWidth = 1; g.stroke();
    }
    function drawPump(){
      // Uttaget där slangen kopplas, och slangen till brandposten när tanken fylls.
      g.fillStyle = '#5b6470'; rr(206, 556, 18, 14, 3); g.fill(); g.fillStyle = '#c9ced4'; g.beginPath(); g.arc(215, 563, 4, 0, Math.PI * 2); g.fill();
    }
    function drawHydrant(){
      const [x, y] = HYDRANT, pulse = phase === 'fire' && tank <= 0 && !filling;
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x, y + 2, 22, 5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = lin(g, x - 14, 0, x + 14, 0, [[0, '#ff6a5e'], [0.5, '#e8261c'], [1, '#8a0e08']]); rr(x - 13, y - 50, 26, 50, 6); g.fill();
      g.beginPath(); g.ellipse(x, y - 50, 15, 8, 0, Math.PI, 0); g.fill(); g.fillStyle = '#c9ced4'; g.fillRect(x - 3, y - 64, 6, 8);
      g.fillStyle = '#c9ced4'; g.beginPath(); g.arc(x - 16, y - 30, 6, 0, Math.PI * 2); g.arc(x + 16, y - 30, 6, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#5a0a06'; g.lineWidth = 1.5; rr(x - 13, y - 50, 26, 50, 6); g.stroke();
      if(filling){ g.strokeStyle = '#d9dde3'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 16, y - 30); g.bezierCurveTo(x - 60, y + 10, 260, y + 10, 215, 563); g.stroke();
        g.strokeStyle = '#9aa1aa'; g.lineWidth = 2; g.stroke(); }
      if(pulse){ g.strokeStyle = '#2f6fd6'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(x, y - 30, 44, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    }
    function drawTruck(o){
      // part: 'body' = allt som står still (ritas en gång till en bild), 'dyn' = blåljusets sken, stegen och kanonen.
      o = o || {}; g.save(); g.translate(o.dx || 0, 0);
      const body = o.part !== 'dyn', dyn = o.part !== 'body';
      if(body){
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
      }
      // Blåljusramp på hytten, med sken när den blinkar.
      const on = Math.floor(clock * 3) % 2 === 0 && phase !== 'done' && phase !== 'alarm';
      const lamp = (x, lit) => { g.fillStyle = lit ? '#5a9bff' : '#1d3e80'; rr(x, 480, 18, 11, 4); g.fill();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 2, 481.5, 14, 2);
        if(lit){ const bl = g.createRadialGradient(x + 9, 485, 2, x + 9, 485, 46); bl.addColorStop(0, 'rgba(90,150,255,.7)'); bl.addColorStop(1, 'rgba(90,150,255,0)'); g.fillStyle = bl; g.beginPath(); g.arc(x + 9, 485, 46, 0, Math.PI * 2); g.fill(); } };
      if(body){ g.fillStyle = '#3a3f47'; rr(244, 490, 40, 8, 3); g.fill(); [[246, on], [266, !on]].forEach(([x, lit]) => lamp(x, dyn && lit)); }
      else [[246, on], [266, !on]].forEach(([x, lit]) => { if(lit) lamp(x, true); });
      if(body){
      // Glans och kontur.
      g.strokeStyle = '#4a0a06'; g.lineWidth = 1.6; rr(30, 470, 200, 110, 10); g.stroke();
      g.beginPath(); g.moveTo(230, 498); g.lineTo(282, 498); g.quadraticCurveTo(292, 499, 296, 510); g.lineTo(306, 545); g.lineTo(306, 580); g.lineTo(230, 580); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 474); g.lineTo(222, 474); g.stroke();
      [80, 250].forEach(x => wheel(x, 588, 30));
      drawPump();
      }
      if(o.noLadder || !dyn){ g.restore(); return; }
      // Stegen (fälls ut mot djuret som ska räddas), i aluminium.
      const R = rescueAt(), ang0 = -0.05, ang1 = Math.atan2(R[1] + 26 - 456, R[0] - 10 - 60), len0 = 170, len1 = Math.hypot(R[0] - 10 - 60, R[1] + 26 - 456);
      const a = ang0 + (ang1 - ang0) * ladder, L = len0 + (len1 - len0) * ladder;
      g.save(); g.translate(60, 456); g.rotate(a);
      g.lineCap = 'round'; g.strokeStyle = '#6b7179'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -7); g.lineTo(L, -7); g.moveTo(0, 7); g.lineTo(L, 7); g.stroke();
      g.strokeStyle = '#e9ecef'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -8); g.lineTo(L, -8); g.moveTo(0, 6); g.lineTo(L, 6); g.stroke();
      g.strokeStyle = '#b9c0c9'; g.lineWidth = 3; for(let x = 12; x < L; x += 18){ g.beginPath(); g.moveTo(x, -6); g.lineTo(x, 6); g.stroke(); }
      g.restore();
      g.fillStyle = lin(g, 0, 446, 0, 470, [[0, '#9aa1aa'], [1, '#4a5059']]); rr(36, 448, 48, 22, 5); g.fill();
      g.fillStyle = '#d5d9de'; g.beginPath(); g.arc(60, 456, 7, 0, Math.PI * 2); g.fill();
      // Vattenkanonen i krom pekar mot målet.
      const dir = Math.atan2(aim[1] - NOZ0[1], aim[0] - NOZ0[0]);
      g.fillStyle = '#4a5059'; g.fillRect(192, 462, 16, 10);
      g.save(); g.translate(200, 462); g.rotate(Math.max(-1.3, Math.min(0.2, dir)));
      g.fillStyle = lin(g, 0, -8, 0, 8, [[0, '#f4f6f8'], [0.5, '#9aa1aa'], [1, '#5b6470']]); rr(-6, -7, 42, 14, 6); g.fill();
      g.fillStyle = '#2a2d32'; g.beginPath(); g.ellipse(36, 0, 3, 6, 0, 0, Math.PI * 2); g.fill();
      g.restore();
      g.fillStyle = lin(g, 188, 450, 212, 474, [[0, '#d5d9de'], [1, '#5b6470']]); g.beginPath(); g.arc(200, 462, 12, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    // Stegbilen: samma bil men med en teleskopstege från en vridkrans, en korg med brandman och vattenkanon i toppen.
    function drawLadderTruck(dx, o2){
      if(!o2 || o2.part !== 'dyn') drawTruck({dx: dx || 0, noLadder: true, part: o2 && o2.part});
      else drawTruck({dx: dx || 0, noLadder: true, part: 'dyn'});
      if(o2 && o2.part === 'body'){ return; }
      g.save(); g.translate(dx || 0, 0);
      const base = LADDER_BASE, tip = phase === 'saving' || phase === 'done' ? tipAt(ladder) : [436, ladderY];
      const a = Math.atan2(tip[1] - base[1], tip[0] - base[0]), L = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
      g.fillStyle = lin(g, 0, 436, 0, 470, [[0, '#9aa1aa'], [1, '#4a5059']]); rr(base[0] - 30, base[1] - 4, 60, 26, 6); g.fill();
      g.save(); g.translate(base[0], base[1]); g.rotate(a); g.lineCap = 'round';
      [[0, L * 0.5, 11], [L * 0.45, L, 8]].forEach(([s0, s1, w]) => { g.strokeStyle = '#6b7179'; g.lineWidth = 5; g.beginPath(); g.moveTo(s0, -w); g.lineTo(s1, -w); g.moveTo(s0, w); g.lineTo(s1, w); g.stroke();
        g.strokeStyle = '#e9ecef'; g.lineWidth = 2; g.beginPath(); g.moveTo(s0, -w - 1); g.lineTo(s1, -w - 1); g.stroke();
        g.strokeStyle = '#b9c0c9'; g.lineWidth = 2.5; for(let x = s0 + 10; x < s1; x += 16){ g.beginPath(); g.moveTo(x, -w); g.lineTo(x, w); g.stroke(); } });
      g.restore();
      // Korgen i toppen med brandman och vattenkanon.
      g.save(); g.translate(tip[0], tip[1]);
      g.fillStyle = '#d7261e'; rr(-18, -6, 36, 22, 4); g.fill(); g.strokeStyle = '#7a100a'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#f5c02e'; g.fillRect(-18, 4, 36, 4);
      g.font = '26px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🧑‍🚒', -4, -16);
      if(phase === 'fire' || phase === 'drive' || phase === 'alarm'){ const d = Math.max(-1.2, Math.min(0.5, Math.atan2(aim[1] - tip[1], aim[0] - tip[0])));
        g.rotate(d); g.fillStyle = lin(g, 0, -6, 0, 6, [[0, '#f4f6f8'], [0.5, '#9aa1aa'], [1, '#5b6470']]); rr(4, -14, 30, 10, 4); g.fill(); }
      g.restore(); g.restore();
    }
    // Släckhelikoptern: röd med vit rand, snurrande rotor och en vattenhink i en lina.
    function drawHeli(x, y, rope){
      g.save(); g.translate(x, y);
      const tilt = Math.max(-0.18, Math.min(0.18, (heli.tx - heli.x) / 600)); g.rotate(tilt);
      g.strokeStyle = '#3a3f47'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 30); g.lineTo(0, 70 + (rope || 0)); g.stroke();
      if(phase !== 'saving' || (rope || 0) < 2){ g.fillStyle = lin(g, -14, 0, 14, 0, [[0, '#ff6a5e'], [1, '#a81810']]); g.beginPath(); g.moveTo(-14, 70 + (rope || 0)); g.lineTo(14, 70 + (rope || 0)); g.lineTo(10, 92 + (rope || 0)); g.lineTo(-10, 92 + (rope || 0)); g.closePath(); g.fill();
        g.fillStyle = 'rgba(80,160,240,.9)'; g.fillRect(-12, 72 + (rope || 0), 24 * 1, 4 * tank + 1); }
      else { g.fillStyle = '#c9ced4'; rr(-18, 56 + rope, 36, 18, 4); g.fill(); }
      g.fillStyle = '#3a3f47'; g.fillRect(-46, 30, 92, 4); g.fillRect(-30, 22, 4, 10); g.fillRect(26, 22, 4, 10);
      g.fillStyle = lin(g, 0, -20, 0, 26, [[0, '#ff7a6e'], [0.5, '#d7261e'], [1, '#7a100a']]);
      g.beginPath(); g.moveTo(-50, 4); g.quadraticCurveTo(-46, -22, -6, -22); g.lineTo(26, -22); g.quadraticCurveTo(52, -20, 54, 4); g.quadraticCurveTo(52, 24, 20, 24); g.lineTo(-30, 24); g.quadraticCurveTo(-50, 22, -50, 4); g.fill();
      g.beginPath(); g.moveTo(-48, -4); g.lineTo(-120, -10); g.lineTo(-120, 2); g.lineTo(-48, 10); g.closePath(); g.fill();
      g.fillStyle = '#fff'; g.fillRect(-120, -2, 70, 4); g.fillRect(-44, 4, 96, 5);
      g.fillStyle = lin(g, 20, -18, 50, 10, [[0, '#9fd0f0'], [1, '#1e3a55']]); g.beginPath(); g.moveTo(18, -18); g.lineTo(30, -18); g.quadraticCurveTo(50, -16, 51, 2); g.lineTo(18, 2); g.closePath(); g.fill();
      g.strokeStyle = '#4a0a06'; g.lineWidth = 1.5; g.stroke();
      const rot = clock * 40; g.fillStyle = '#2a2d32'; g.fillRect(-3, -32, 6, 12);
      g.strokeStyle = 'rgba(40,44,50,.85)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-90 * Math.cos(rot), -32); g.lineTo(90 * Math.cos(rot), -32); g.stroke();
      g.strokeStyle = 'rgba(40,44,50,.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -32, 90, 5, 0, 0, Math.PI * 2); g.stroke();
      g.save(); g.translate(-120, -4); g.rotate(rot); g.strokeStyle = 'rgba(40,44,50,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-16, 0); g.lineTo(16, 0); g.stroke(); g.restore();
      const lit = Math.floor(clock * 3) % 2 === 0; g.fillStyle = lit ? '#5a9bff' : '#1d3e80'; g.beginPath(); g.arc(-10, -24, 4, 0, Math.PI * 2); g.fill();
      g.restore();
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
    function drawBirdhouse(x, y){
      g.fillStyle = '#8a5a32'; g.fillRect(x - 3, y + 16, 6, 18); g.fillStyle = lin(g, x - 18, 0, x + 18, 0, [[0, '#c98a4a'], [1, '#8a5a2b']]); g.fillRect(x - 16, y - 8, 32, 26);
      g.fillStyle = '#b2483a'; g.beginPath(); g.moveTo(x - 22, y - 6); g.lineTo(x, y - 24); g.lineTo(x + 22, y - 6); g.closePath(); g.fill();
      g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(x, y + 4, 6, 0, Math.PI * 2); g.fill();
    }
    // Utryckningen: brandbilen (eller helikoptern) åker genom staden med blåljus, och staden rullar förbi.
    function drawDrive(){
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#bfe3f7'; g.fillRect(0, 0, cv.width, cv.height);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      g.save(); g.beginPath(); g.rect(0, 0, VW, VH); g.clip();
      const sp = driveT * (S.veh === 'heli' ? 260 : 520);
      g.fillStyle = lin(g, 0, 0, 0, GROUND, [[0, '#7fbcea'], [1, '#eef7fc']]); g.fillRect(0, 0, VW, GROUND);
      for(let i = -1; i < 14; i++){ const x = ((i * 90 - sp * 0.3) % 1260 + 1260) % 1260 - 130, h = 120 + hash(i + 50) * 160; g.fillStyle = '#b6c9da'; g.fillRect(x, GROUND - h, 70, h);
        g.fillStyle = 'rgba(255,255,255,.35)'; for(let yy = GROUND - h + 12; yy < GROUND - 20; yy += 22) for(let xx = x + 8; xx < x + 62; xx += 18) g.fillRect(xx, yy, 8, 12); }
      for(let i = -1; i < 9; i++){ const x = ((i * 170 - sp) % 1530 + 1530) % 1530 - 170, c = COLORS[((i % COLORS.length) + COLORS.length) % COLORS.length], h = 150 + hash(i + 7) * 60;
        g.fillStyle = mix(c, -0.1); g.fillRect(x, GROUND - h, 130, h); g.fillStyle = '#9a3a2a'; g.beginPath(); g.moveTo(x - 10, GROUND - h); g.lineTo(x + 65, GROUND - h - 50); g.lineTo(x + 140, GROUND - h); g.closePath(); g.fill();
        g.fillStyle = '#9fd0f0'; g.fillRect(x + 18, GROUND - h + 26, 30, 30); g.fillRect(x + 82, GROUND - h + 26, 30, 30); g.fillStyle = '#6b4226'; g.fillRect(x + 52, GROUND - 56, 26, 56); }
      g.fillStyle = '#7ec46b'; g.fillRect(0, GROUND, VW, 22); g.fillStyle = '#d5d9de'; g.fillRect(0, GROUND + 22, VW, 8);
      g.fillStyle = lin(g, 0, GROUND + 30, 0, VH, [[0, '#6b727b'], [1, '#4e545c']]); g.fillRect(0, GROUND + 30, VW, VH - GROUND - 30);
      g.fillStyle = 'rgba(255,255,255,.85)'; for(let x = -(sp % 90); x < VW; x += 90) g.fillRect(x, GROUND + 56, 46, 5);
      const bob = Math.sin(clock * 18) * 1.5;
      if(S.veh === 'heli'){ heli.tx = heli.x; drawHeli(420, 200 + Math.sin(clock * 3) * 8, 0); }
      // Bilen står på vägen (inte på gräskanten) och hjulen snurrar i takt med farten.
      else { wheelRot = sp / 30; g.save(); g.translate(0, 46 + bob); if(S.veh === 'ladder') drawLadderTruck(260); else drawTruck({dx: 260}); g.restore(); wheelRot = 0; }
      g.fillStyle = 'rgba(255,255,255,.95)'; rr(VW / 2 - 200, 40, 400, 54, 16); g.fill(); g.fillStyle = '#1D2842'; g.font = 'bold 28px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(`På väg till ${S.name}! ${S.icon}`, VW / 2, 67);
      g.restore();
    }
    function draw(){
      if(phase === 'drive'){ drawDrive(); return; }
      if(!bgCv) bgCv = offscreen(paintBg);
      const hk = S.id + houseCol;
      if(!houseCv || houseKey !== hk){ houseCv = offscreen(SCENE_PAINT[S.id]); houseKey = hk; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#bfe3f7'; g.fillRect(0, 0, cv.width, cv.height);
      g.drawImage(bgCv, 0, 0); g.drawImage(houseCv, 0, 0);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      // Det som står still (fönster utan brand, trädet, holken och brandbilens kaross) ritas en gång per omgång och
      // kopieras sedan som en bild; varje bildruta ritar bara bränder, vatten, rök, djuret och det som rör sig.
      const sk = hk + '|' + fires.map(f => f.x + ',' + f.y).join(';') + '|' + (R.holk ? R.x : '') + '|' + cv.width + 'x' + cv.height + '|' + (bgCv ? 1 : 0);
      if(staticCv && staticKey === sk){ g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(staticCv, 0, 0); g.restore(); }
      else {
        S.spots.forEach(p => { if(p.k === 'win' && !fires.some(q => q.x === p.x && q.y === p.y)) drawWindow(p.x, p.y, null, p.s); });
        if(S.tree) drawTree();
        if(R.holk) drawBirdhouse(R.x, R.y + 16);
        if(S.veh === 'truck') drawTruck({part: 'body'}); else if(S.veh === 'ladder') drawLadderTruck(0, {part: 'body'});
        staticCv = staticCv || document.createElement('canvas'); staticCv.width = cv.width; staticCv.height = cv.height;
        staticCv.getContext('2d').drawImage(cv, 0, 0); staticKey = sk;
      }
      fires.forEach(f => { if(f.k === 'win') drawWindow(f.x, f.y, f, f.s); else drawOpenMark(f); });
      if(big){ const k = Math.max(-1, Math.min(1, wind / 200)), wx = S.veh === 'heli' ? 980 : 420, wy = S.veh === 'heli' ? 40 : 120;
        g.strokeStyle = '#5b6470'; g.lineWidth = 4; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx, wy + 110); g.stroke();
        for(let i = 0; i < 4; i++){ g.fillStyle = i % 2 ? '#fff' : '#e8302a'; const x0 = wx + Math.sign(k || 1) * i * 16 * Math.max(0.35, Math.abs(k)); g.beginPath();
          g.moveTo(x0, wy - 12 + i * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy - 10 + (i + 1) * 2.5); g.lineTo(x0 + Math.sign(k || 1) * 16 * Math.max(0.35, Math.abs(k)), wy + 10 - (i + 1) * 2.5); g.lineTo(x0, wy + 12 - i * 2.5); g.closePath(); g.fill(); }
        g.fillStyle = '#1D2842'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(k < -0.05 ? '⬅ vind' : k > 0.05 ? 'vind ➡' : 'vind', wx - (S.veh === 'heli' ? 30 : 0), wy + 136);
      }
      if(S.veh !== 'heli') drawHydrant();
      if(S.veh === 'truck') drawTruck({part: 'dyn'}); else if(S.veh === 'ladder') drawLadderTruck(0, {part: 'dyn'});
      // Djuret: vinkar och ropar Hjälp! innan det är räddat, och säger Tack! efteråt.
      const A = ANIMALS[R.a], wave = phase === 'fire' || phase === 'rescue' ? Math.sin(clock * 6) * 0.15 : 0;
      g.save(); g.translate(animalPos[0], animalPos[1]); g.rotate(wave); g.font = '50px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(A.em, 0, 0); g.restore();
      if((phase === 'fire' && helpT < 1.8) || phase === 'rescue'){ g.fillStyle = 'rgba(255,255,255,.95)'; rr(animalPos[0] + 18, animalPos[1] - 62, 86, 32, 12); g.fill(); g.strokeStyle = '#c6d1df'; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = '#e8302a'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Hjälp!', animalPos[0] + 61, animalPos[1] - 46); }
      if(phase === 'done' && clock - thanksT < 3){ g.fillStyle = 'rgba(255,255,255,.95)'; rr(animalPos[0] + 16, animalPos[1] - 64, 88, 32, 12); g.fill(); g.fillStyle = '#1f9e3f'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Tack! ❤️', animalPos[0] + 60, animalPos[1] - 48); }
      if(phase === 'rescue'){ g.strokeStyle = '#f5c02e'; g.lineWidth = 5; g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(R.x, R.y, 42, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      fires.forEach(f => { if(!f.out) flame(f.x, f.y + 34 * f.s, (34 + 30 * f.hp) * f.s, f.seed); });
      if(hint && !hint.out){ g.strokeStyle = '#2f6fd6'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.arc(hint.x, hint.y, 58 * hint.s, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      // Glöd och rök: mörk rök när elden slocknar, sedan tunna grå slingor.
      embers.forEach(e => { g.globalAlpha = 1 - e.t / 1.2; g.fillStyle = '#ffb02e'; g.beginPath(); g.arc(e.x, e.y, 2.4, 0, Math.PI * 2); g.fill(); }); g.globalAlpha = 1;
      smoke.forEach(s => { if(s.t <= 0) return; const a = s.wisp ? Math.max(0, 0.35 - s.t / 8) : Math.max(0, 0.55 - s.t / 4.5), sg = g.createRadialGradient(s.x, s.y, s.r * 0.2, s.x, s.y, s.r), c = s.dark ? '90,92,96' : '150,154,160';
        sg.addColorStop(0, `rgba(${c},${a})`); sg.addColorStop(1, `rgba(${c},0)`); g.fillStyle = sg; g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill(); });
      if(S.veh === 'heli') drawHeli(heli.x, heli.y, heli.rope || 0);
      drops.forEach(p => { g.fillStyle = 'rgba(40,130,240,.85)'; g.beginPath(); g.arc(p.x, p.y, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(220,240,255,.9)'; g.beginPath(); g.arc(p.x - 2, p.y - 2, 2, 0, Math.PI * 2); g.fill(); });
      splashes.forEach(s => { const k = s.t / 0.35; g.globalAlpha = 1 - k; g.strokeStyle = 'rgba(150,205,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(s.x, s.y, 6 + s.t * 50, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
        g.fillStyle = 'rgba(150,205,255,.95)'; for(let i = 0; i < 4; i++){ const a = Math.PI * (1.15 + i * 0.23); g.beginPath(); g.arc(s.x + Math.cos(a) * (10 + s.t * 70), s.y + Math.sin(a) * (10 + s.t * 70) + k * k * 20, 2.5, 0, Math.PI * 2); g.fill(); } }); g.globalAlpha = 1;
      // Sikte: på stor nivå en prickad båge som visar vart vattnet tar vägen.
      if(phase === 'fire' && (spraying || clock < sprayUntil) && S.veh !== 'heli'){
        if(big){ const nz = NOZ(), a = Math.atan2(aim[1] - nz[1], aim[0] - nz[0]); let x = nz[0], y = nz[1], vx = Math.cos(a) * V0, vy = Math.sin(a) * V0;
          g.fillStyle = 'rgba(255,255,255,.9)'; for(let i = 0; i < 160; i++){ const dt = 0.008; vy += G * dt; vx += wind * dt; x += vx * dt; y += vy * dt; if(y > GROUND || x >= aim[0]) break; if(i % 5 === 0){ g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); } }
          // Ringen visar var vattnet landar.
          g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 21, 0, Math.PI * 2); g.stroke(); }
        else { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(aim[0], aim[1], 20, 0, Math.PI * 2); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.5; g.beginPath(); g.arc(aim[0], aim[1], 23, 0, Math.PI * 2); g.stroke(); }
      }
      if(S.veh === 'heli' && phase === 'fire' && tank <= 0 && !heliTrip){ g.strokeStyle = '#2f6fd6'; g.lineWidth = 5; g.setLineDash([10, 8]); g.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.4; g.beginPath(); g.ellipse(120, GROUND - 6, 160, 44, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    }

    // ---------- Samlingen ----------
    function openCol(){
      el.querySelector('[data-k="pl"]').innerHTML = SCENES.map(s => { const n = col.platser[s.id] || 0; return `<div class="bk-card ${n ? 'yes' : 'no'}"><div class="em">${s.icon}</div><div class="n">${s.title}</div><div class="c">${n ? (n === 1 ? '1 gång' : n + ' gånger') : 'Inte än'}</div></div>`; }).join('');
      el.querySelector('[data-k="dj"]').innerHTML = Object.entries(ANIMALS).map(([k, a]) => { const n = col.djur[k] || 0; return `<div class="bk-card ${n ? 'yes' : 'no'}"><div class="em">${a.em}</div><div class="n">${n ? a.name : '???'}</div><div class="c">${n ? (n === 1 ? 'Räddad 1 gång' : `Räddad ${n} gånger`) : 'Inte än'}</div></div>`; }).join('');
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
      if(busy || ++n % 2 === 0) draw();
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

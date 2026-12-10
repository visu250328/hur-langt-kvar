/* Dinosauriegrävningen – borsta bort sanden med fingret och hitta dinosauriens ben. När ett ben är nästan helt
   framgrävt flyger det till museet bredvid, där skelettet byggs upp del för del. När alla delar är hittade blir
   dinosaurien levande och rösten säger vilken art det var. Fyra arter (Stegosaurus, Tyrannosaurus,
   Triceratops och Brachiosaurus); de man har hittat sparas i samlingen.
   Liten nivå: 5 delar, stor borste och tunt sandlager. Stor nivå: 6–7 delar (även till exempel ryggplattor och
   horn), mindre borste och tjockare sand. Ingen tidspress och inga förluster.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.dg{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.dg-top{display:flex;align-items:center;gap:10px;min-height:44px}
.dg-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.dg-pill{font-weight:800;font-size:1.05rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.dg-area{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);touch-action:none;background:#e9dcc0}
.dg-area canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.dg-say{position:absolute;left:50%;top:5%;transform:translateX(-50%);background:rgba(255,255,255,.95);color:#1D2842;border-radius:16px;padding:8px 18px;font-weight:800;font-size:1.2rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:80%;text-align:center}
.dg-say.on{opacity:1}
.dg-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.72);background:color-mix(in srgb,var(--sky,#DCEAF6) 72%,transparent);z-index:5}
.dg-end.on{display:flex}
.dg-end .dg-big{font-size:clamp(1.8rem,6.5vmin,3rem);font-weight:800;text-align:center;color:#1D2842;padding:0 16px}
.dg-end .dg-col{font-size:clamp(1.4rem,4vmin,2rem);letter-spacing:.2em}
.dg-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.dg button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}`;

  // Skelett i museets koordinater (400 × 260, marken vid y = 230). Varje del: streck (ben) och/eller former.
  const B = (k, name, w, bars, polys, big) => ({k, name, w, bars: bars || [], polys: polys || [], big: !!big});
  const DINOS = [
    {k: 'stego', name: 'Stegosaurus', e: '🦕', col: '#7cb342', parts: [
      B('skalle', 'skallen', 0, null, [[[20, 150], [55, 138], [68, 150], [55, 162], [25, 160]]]),
      B('hals', 'halsen', 10, [[[66, 150], [100, 140]]]),
      B('rygg', 'ryggen', 14, [[[100, 140], [150, 105], [215, 98], [275, 115], [300, 135]], [[140, 112], [140, 145]], [[175, 103], [175, 145]], [[210, 100], [210, 145]], [[245, 106], [245, 145]]]),
      B('svans', 'svansen', 10, [[[300, 135], [345, 155], [390, 175]]]),
      B('ben', 'benen', 12, [[[135, 135], [130, 190], [136, 228]], [[265, 128], [262, 190], [270, 228]]]),
      B('plattor', 'ryggplattorna', 0, null, [[[110, 130], [125, 95], [140, 125]], [[150, 105], [170, 62], [188, 100]], [[195, 98], [215, 52], [235, 98]], [[240, 104], [260, 62], [278, 112]], [[280, 118], [296, 88], [305, 128]]], true),
      B('taggar', 'svanstaggarna', 0, null, [[[350, 160], [368, 130], [372, 162]], [[372, 168], [392, 140], [392, 175]]], true)]},
    {k: 'trex', name: 'Tyrannosaurus', e: '🦖', col: '#a1887f', parts: [
      B('skalle', 'skallen', 0, null, [[[290, 60], [355, 55], [385, 72], [378, 95], [330, 100], [295, 90]]]),
      B('hals', 'halsen', 12, [[[290, 85], [262, 110]]]),
      B('rygg', 'ryggen', 14, [[[262, 110], [210, 115], [160, 125]], [[245, 112], [240, 150]], [[222, 114], [218, 152]], [[200, 117], [197, 150]]]),
      B('svans', 'svansen', 11, [[[160, 125], [100, 130], [40, 145], [10, 152]]]),
      B('ben', 'benen', 14, [[[195, 130], [205, 175], [185, 228]], [[175, 130], [180, 175], [165, 228]]]),
      B('armar', 'de små armarna', 6, [[[255, 125], [268, 142], [262, 152]], [[245, 128], [256, 146], [250, 156]]], null, true),
      B('hoft', 'höften', 0, null, [[[150, 120], [195, 118], [190, 145], [160, 148]]], true)]},
    {k: 'trice', name: 'Triceratops', e: '🦕', col: '#ffb74d', parts: [
      B('skalle', 'skallen', 0, null, [[[300, 120], [345, 120], [370, 140], [350, 160], [305, 155]]]),
      B('hals', 'halsen', 12, [[[295, 140], [262, 140]]]),
      B('rygg', 'ryggen', 15, [[[262, 140], [200, 120], [140, 125], [100, 140]], [[230, 132], [230, 170]], [[200, 124], [200, 170]], [[170, 124], [170, 170]], [[140, 127], [140, 168]]]),
      B('svans', 'svansen', 10, [[[100, 140], [60, 160], [20, 180]]]),
      B('ben', 'benen', 14, [[[245, 145], [250, 190], [244, 228]], [[125, 140], [120, 190], [128, 228]]]),
      B('krage', 'nackskölden', 0, null, [[[285, 145], [275, 90], [310, 70], [330, 100], [315, 130]]], true),
      B('horn', 'hornen', 0, null, [[[330, 118], [372, 88], [345, 125]], [[312, 112], [340, 70], [322, 116]], [[360, 138], [385, 128], [368, 145]]], true)]},
    {k: 'brachio', name: 'Brachiosaurus', e: '🦕', col: '#64b5f6', parts: [
      B('skalle', 'skallen', 0, null, [[[330, 30], [365, 28], [378, 40], [360, 50], [332, 46]]]),
      B('hals', 'den långa halsen', 12, [[[332, 45], [300, 80], [270, 130]]]),
      B('rygg', 'ryggen', 15, [[[270, 130], [220, 140], [160, 150], [130, 158]]]),
      B('svans', 'svansen', 9, [[[130, 158], [80, 175], [20, 195]]]),
      B('ben', 'benen', 15, [[[255, 135], [258, 185], [254, 228]], [[160, 155], [158, 195], [162, 228]]]),
      B('revben', 'revbenen', 6, [[[245, 136], [245, 178]], [[215, 142], [215, 182]], [[185, 146], [185, 182]]], null, true)]}
  ];
  const BONE = '#f3e6c4', EDGE = '#6b4a2a';

  // Mittpunkt, storlek och provpunkter (för att se hur mycket av benet som är framgrävt).
  function geom(p){
    const all = p.bars.flat().concat(p.polys.flat());
    const xs = all.map(q => q[0]), ys = all.map(q => q[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + p.w;
    const pts = [];
    p.bars.forEach(bar => { for(let i = 1; i < bar.length; i++){ const [a, b] = [bar[i - 1], bar[i]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10));
      for(let j = 0; j <= n; j++) pts.push([a[0] + (b[0] - a[0]) * j / n - cx, a[1] + (b[1] - a[1]) * j / n - cy]); } });
    p.polys.forEach(poly => { const mx = poly.reduce((s, q) => s + q[0], 0) / poly.length, my = poly.reduce((s, q) => s + q[1], 0) / poly.length;
      pts.push([mx - cx, my - cy]); poly.forEach(q => pts.push([q[0] + (mx - q[0]) * 0.3 - cx, q[1] + (my - q[1]) * 0.3 - cy])); });
    return {cx, cy, r, pts};
  }
  function drawPart(g, p, fill, edge, dash){
    g.lineCap = 'round'; g.lineJoin = 'round';
    if(dash) g.setLineDash([6, 6]);
    p.bars.forEach(bar => {
      g.beginPath(); bar.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
      if(fill){ g.strokeStyle = edge; g.lineWidth = p.w + 5; g.stroke(); g.strokeStyle = fill; g.lineWidth = p.w; g.stroke();
        [bar[0], bar[bar.length - 1]].forEach(([x, y]) => { g.fillStyle = edge; g.beginPath(); g.arc(x, y, p.w * 0.75 + 2.5, 0, Math.PI * 2); g.fill(); g.fillStyle = fill; g.beginPath(); g.arc(x, y, p.w * 0.75, 0, Math.PI * 2); g.fill(); }); }
      else { g.strokeStyle = edge; g.lineWidth = Math.max(2, p.w * 0.35); g.stroke(); }
    });
    p.polys.forEach(poly => {
      g.beginPath(); poly.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
      if(fill){ g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = 3; g.stroke(); }
      else { g.strokeStyle = edge; g.lineWidth = 2.5; g.stroke(); }
    });
    if(dash) g.setLineDash([]);
  }

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let found = [];
    try{ found = JSON.parse(store.get('samling') || '[]') || []; }catch(e){}
    const BRUSH = big ? 30 : 46, POWER = big ? 0.3 : 0.6, PIT = 600;

    if(!document.getElementById('dg-css')){ const s = document.createElement('style'); s.id = 'dg-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'dg';
    el.innerHTML = `<div class="dg-top"><div class="dg-title">Dinosauriegrävningen</div><div class="dg-pill" data-k="left" aria-live="polite"></div><div class="dg-pill" data-k="col"></div></div>
      <div class="dg-area"><canvas aria-label="En sandlåda med begravda dinosaurieben och ett museum"></canvas><div class="dg-say" aria-live="polite"></div></div>
      <div class="dg-end" role="dialog" aria-live="polite"><div class="dg-big"></div><div class="dg-col"></div><button type="button">Gräv efter en till</button></div>`;
    root.append(el);
    const area = el.querySelector('.dg-area'), cv = area.querySelector('canvas'), g = cv.getContext('2d');
    const sayEl = el.querySelector('.dg-say'), leftEl = el.querySelector('[data-k="left"]'), colEl = el.querySelector('[data-k="col"]'), endEl = el.querySelector('.dg-end');
    const sand = document.createElement('canvas'); sand.width = PIT; sand.height = PIT; const sg = sand.getContext('2d', {willReadFrequently: true});

    // ---------- Ljud ----------
    let ac = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    function tone(freqs, vol, type, gap, dur){
      const a = actx(); if(!a) return;
      freqs.forEach((f, i) => { const o = a.createOscillator(), gg = a.createGain(), t = a.currentTime + i * (gap || 0.09);
        o.type = type || 'sine'; o.frequency.value = f; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02); gg.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.2));
        o.connect(gg).connect(a.destination); o.start(t); o.stop(t + (dur || 0.2) + 0.02); });
    }
    let lastBrush = 0, nb = null;
    function brushSound(){
      const a = actx(); if(!a) return; const now = a.currentTime; if(now - lastBrush < 0.14) return; lastBrush = now;
      if(!nb){ const n = a.sampleRate * 0.3; nb = a.createBuffer(1, n, a.sampleRate); const d = nb.getChannelData(0); for(let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); }
      const s = a.createBufferSource(), f = a.createBiquadFilter(), gg = a.createGain(); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = 2500; gg.gain.value = 0.05;
      s.connect(f).connect(gg).connect(a.destination); s.start();
    }
    function roar(){
      const a = actx(); if(!a) return; const o = a.createOscillator(), o2 = a.createOscillator(), gg = a.createGain(), t = a.currentTime;
      o.type = 'sawtooth'; o2.type = 'square'; o.frequency.setValueAtTime(120, t); o.frequency.linearRampToValueAtTime(70, t + 1.2); o2.frequency.setValueAtTime(123, t); o2.frequency.linearRampToValueAtTime(66, t + 1.2);
      gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.12, t + 0.15); gg.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      o.connect(gg); o2.connect(gg); gg.connect(a.destination); o.start(t); o2.start(t); o.stop(t + 1.35); o2.stop(t + 1.35);
    }
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    let sayTimer = null;
    const say = (t, ms) => { sayEl.textContent = t; sayEl.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => sayEl.classList.remove('on'), ms || 2200); };

    // ---------- Läge ----------
    let dino = null, fossils = [], flights = [], phase = 'dig', aliveT = 0, clock = 0, lastFind = 0, hint = null, pebbles = [];
    function pickDino(){
      const notYet = DINOS.filter(d => !found.includes(d.k)), pool = notYet.length ? notYet : DINOS.filter(d => !dino || d.k !== dino.k);
      return pool[Math.floor(Math.random() * pool.length)];
    }
    function newDig(){
      dino = pickDino(); phase = 'dig'; flights = []; aliveT = 0; hint = null; lastFind = clock;
      const parts = dino.parts.filter(p => big || !p.big);
      // Lägg benen huller om buller i sandlådan, utan att de täcker varandra.
      fossils = [];
      parts.sort((a, b) => geom(b).r - geom(a).r).forEach(p => {
        const ge = geom(p), s = 0.85, rot = (Math.random() - 0.5) * 1.2;
        let best = null;
        for(let t = 0; t < 200; t++){
          const x = 40 + ge.r * s + Math.random() * (PIT - 80 - 2 * ge.r * s), y = 40 + ge.r * s + Math.random() * (PIT - 80 - 2 * ge.r * s);
          const gap = Math.min(...fossils.map(f => Math.hypot(f.x - x, f.y - y) - f.ge.r * f.s - ge.r * s), 999);
          if(!best || gap > best.gap) best = {x, y, gap};
          if(gap > 6) break;
        }
        fossils.push({p, ge, x: best.x, y: best.y, rot, s, found: false, placed: false});
      });
      pebbles = Array.from({length: 40}, () => [Math.random() * PIT, Math.random() * PIT, 3 + Math.random() * 6]);
      // Sanden: ljus sand med korn, på stor nivå ett tjockare lager (två omgångar borstning per ställe).
      sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, PIT, PIT);
      sg.fillStyle = '#e3c88f'; sg.fillRect(0, 0, PIT, PIT);
      for(let i = 0; i < 1400; i++){ sg.fillStyle = ['#d6b676', '#ecd6a4', '#cfae6c', '#f2e1b8'][i % 4]; sg.fillRect(Math.random() * PIT, Math.random() * PIT, 2 + Math.random() * 3, 2 + Math.random() * 3); }
      // Liten nivå: en liten bit av varje ben sticker upp ur sanden, så att man vet var man ska börja.
      if(!big) fossils.forEach(f => { const [x, y] = f.ge.pts[0], c = Math.cos(f.rot), s = Math.sin(f.rot), px = f.x + (x * c - y * s) * f.s, py = f.y + (x * s + y * c) * f.s;
        sg.globalCompositeOperation = 'destination-out'; sg.fillStyle = 'rgba(0,0,0,.9)'; sg.beginPath(); sg.arc(px, py, 13, 0, Math.PI * 2); sg.fill(); sg.globalCompositeOperation = 'source-over'; });
      endEl.classList.remove('on'); paint(); requestDraw();
      later(() => { say('Borsta bort sanden med fingret och hitta dinosauriens ben! 🦴', 3000); speak('Borsta bort sanden med fingret och hitta dinosauriens ben!'); }, 400);
    }
    function paint(){
      const n = fossils.filter(f => !f.found).length;
      leftEl.textContent = phase === 'dig' ? `🦴 ${fossils.length - n} av ${fossils.length}` : '🦕 Klar!';
      colEl.textContent = `🏛️ ${found.length} av ${DINOS.length}`;
    }

    // ---------- Layout ----------
    let L = null, scale = 1, ox = 0, oy = 0, dpr = 1;
    function layout(){
      const w = area.clientWidth, h = area.clientHeight; if(!w || !h) return;
      dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
      L = w >= h ? {VW: 1000, VH: 700, pit: [20, 70, 560], mus: [600, 130, 385, 330]} : {VW: 700, VH: 1000, pit: [50, 380, 600], mus: [40, 40, 620, 320]};
      scale = Math.min(w / L.VW, h / L.VH); ox = (w - L.VW * scale) / 2; oy = (h - L.VH * scale) / 2;
      requestDraw();
    }
    // Museets skelett: skala 400 × 260 in i rutan.
    const musT = () => { const [x, y, w, h] = L.mus, k = Math.min((w - 20) / 400, (h - 40) / 260); return {x: x + (w - 400 * k) / 2, y: y + 34 + (h - 34 - 260 * k) / 2, k}; };

    // ---------- Borsta ----------
    let brushing = false, lastP = null, checkT = 0;
    function brushAt(px, py){
      sg.globalCompositeOperation = 'destination-out';
      const grd = sg.createRadialGradient(px, py, 0, px, py, BRUSH);
      grd.addColorStop(0, `rgba(0,0,0,${POWER})`); grd.addColorStop(0.7, `rgba(0,0,0,${POWER * 0.8})`); grd.addColorStop(1, 'rgba(0,0,0,0)');
      sg.fillStyle = grd; sg.beginPath(); sg.arc(px, py, BRUSH, 0, Math.PI * 2); sg.fill();
      sg.globalCompositeOperation = 'source-over';
    }
    function brushLine(a, b){
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / (BRUSH * 0.4)));
      for(let i = 1; i <= n; i++) brushAt(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n);
      brushSound(); lastFind = Math.min(lastFind, clock); hint = null;
      if(clock - checkT > 0.2){ checkT = clock; check(); }
      requestDraw();
    }
    // Hur mycket av varje ben syns? Över 70 % av provpunkterna fria från sand: benet är hittat.
    function check(){
      if(phase !== 'dig') return;
      const img = sg.getImageData(0, 0, PIT, PIT).data;
      fossils.forEach(f => {
        if(f.found) return;
        const c = Math.cos(f.rot), s = Math.sin(f.rot);
        let free = 0;
        f.ge.pts.forEach(([x, y]) => { const px = Math.round(f.x + (x * c - y * s) * f.s), py = Math.round(f.y + (x * s + y * c) * f.s);
          if(px < 0 || py < 0 || px >= PIT || py >= PIT || img[(py * PIT + px) * 4 + 3] < 70) free++; });
        if(free / f.ge.pts.length >= 0.7) discover(f);
      });
    }
    function discover(f){
      f.found = true; lastFind = clock; hint = null;
      tone([784, 988, 1319], 0.09, 'sine', 0.08); say(`Du hittade ${f.p.name}! 🦴`, 1800); speak(`Du hittade ${f.p.name}!`);
      flights.push({f, t: 0});
      paint(); requestDraw();
    }
    function complete(){
      phase = 'alive'; aliveT = 0; paint();
      if(!found.includes(dino.k)){ found.push(dino.k); try{ store.set('samling', JSON.stringify(found)); }catch(e){} }
      later(() => { roar(); say(`Det är en ${dino.name}! ${dino.e}`, 3200); speak(`Wow! Det är en ${dino.name}!`); }, 300);
      later(() => {
        el.querySelector('.dg-big').textContent = `Du har grävt fram en ${dino.name}! ${dino.e}`;
        el.querySelector('.dg-col').textContent = DINOS.map(d => found.includes(d.k) ? d.e : '❔').join(' ');
        endEl.classList.add('on'); paint();
        if(typeof opts.onFinish === 'function') opts.onFinish();
      }, 3600);
    }

    // ---------- Ritning ----------
    let raf = 0, last = 0, dirty = true;
    function requestDraw(){ dirty = true; if(!raf) raf = requestAnimationFrame(frame); }
    function frame(t){
      raf = 0; const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; clock += dt;
      // Ledtråd: efter en stund utan nytt fynd glittrar det ovanför ett ben som inte är hittat.
      if(phase === 'dig' && !hint && clock - lastFind > (big ? 16 : 10)) hint = fossils.find(f => !f.found) || null;
      flights.forEach(fl => fl.t += dt);
      flights = flights.filter(fl => { if(fl.t >= 0.9){ fl.f.placed = true; tone([523], 0.06, 'triangle', 0, 0.12);
        if(phase === 'dig' && fossils.every(f => f.placed)) complete(); return false; } return true; });
      if(phase === 'alive') aliveT += dt;
      draw();
      const anim = flights.length || phase === 'alive' || hint;
      if(anim || dirty){ dirty = false; if(anim) raf = requestAnimationFrame(frame); }
      // Ingen ledtråd än: kolla igen om en stund utan att rita varje bildruta.
      if(!anim && phase === 'dig') hintTimer();
    }
    let hintTo = null;
    function hintTimer(){ clearTimeout(hintTo); hintTo = setTimeout(() => { hintTo = null; if(!raf) raf = requestAnimationFrame(frame); }, 1000); }
    function draw(){
      if(!L) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#d9ecf7'; g.fillRect(0, 0, cv.width, cv.height);
      g.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
      const sky = g.createLinearGradient(0, 0, 0, L.VH); sky.addColorStop(0, '#bfe0f5'); sky.addColorStop(1, '#f4ead2'); g.fillStyle = sky; g.fillRect(0, 0, L.VW, L.VH);
      // Sandlådan
      const [px, py, pw] = L.pit;
      g.save(); g.translate(px, py); g.scale(pw / PIT, pw / PIT);
      g.fillStyle = '#8a6440'; g.strokeStyle = '#5c3e24'; g.lineWidth = 10; g.beginPath(); if(g.roundRect) g.roundRect(-6, -6, PIT + 12, PIT + 12, 24); else g.rect(-6, -6, PIT + 12, PIT + 12); g.fill(); g.stroke();
      g.save(); g.beginPath(); if(g.roundRect) g.roundRect(0, 0, PIT, PIT, 18); else g.rect(0, 0, PIT, PIT); g.clip();
      g.fillStyle = '#9b7550'; g.fillRect(0, 0, PIT, PIT);
      g.fillStyle = '#86643f'; pebbles.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
      fossils.forEach(f => {
        g.save(); g.translate(f.x, f.y); g.rotate(f.rot); g.scale(f.s, f.s); g.translate(-f.ge.cx, -f.ge.cy);
        if(f.placed || flights.some(fl => fl.f === f)) drawPart(g, f.p, '#7d5a38', '#6b4a2a'); else drawPart(g, f.p, BONE, EDGE);
        g.restore();
      });
      g.drawImage(sand, 0, 0);
      if(hint && !hint.found){ g.globalAlpha = 0.6 + Math.sin(clock * 6) * 0.4; g.font = '40px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✨', hint.x, hint.y - 10); g.globalAlpha = 1; g.textBaseline = 'alphabetic'; }
      g.restore(); g.restore();
      // Museet
      const [mx, my, mw, mh] = L.mus, T = musT();
      g.fillStyle = '#fffaf0'; g.strokeStyle = '#c8b48c'; g.lineWidth = 4; g.beginPath(); if(g.roundRect) g.roundRect(mx, my, mw, mh, 18); else g.rect(mx, my, mw, mh); g.fill(); g.stroke();
      g.fillStyle = '#6b4a2a'; g.font = 'bold 22px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(phase === 'alive' ? dino.name.toUpperCase() : '🏛️ MUSEET', mx + mw / 2, my + 28);
      g.strokeStyle = '#c8b48c'; g.lineWidth = 3; g.beginPath(); g.moveTo(T.x, T.y + 232 * T.k); g.lineTo(T.x + 400 * T.k, T.y + 232 * T.k); g.stroke();
      g.save(); g.translate(T.x, T.y); g.scale(T.k, T.k);
      if(phase === 'alive'){ g.globalAlpha = Math.min(1, aliveT / 0.8) * 0.85; g.fillStyle = dino.col; dino.parts.forEach(p => { if(!big && p.big) return; drawPart(g, Object.assign({}, p, {w: p.w ? p.w * 2.4 + 10 : 0}), dino.col, dino.col); }); g.globalAlpha = 1; }
      fossils.forEach(f => { if(!f.placed) drawPart(g, f.p, null, '#c8b48c', true); else drawPart(g, f.p, BONE, EDGE); });
      g.restore();
      if(phase === 'alive'){ const k = Math.min(1, aliveT / 1.2), bob = Math.sin(aliveT * 6) * 6; g.font = `${Math.round(60 + 30 * k)}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(dino.e, mx + mw - 50, my + mh - 60 + bob); g.textBaseline = 'alphabetic'; }
      // Ben som flyger till museet
      flights.forEach(({f, t}) => {
        const k = Math.min(1, t / 0.9), e = k * k * (3 - 2 * k);
        const sx = px + f.x * pw / PIT, sy = py + f.y * pw / PIT, ex = T.x + f.ge.cx * T.k, ey = T.y + f.ge.cy * T.k;
        const x = sx + (ex - sx) * e, y = sy + (ey - sy) * e - Math.sin(k * Math.PI) * 120, sc = f.s * pw / PIT + (T.k - f.s * pw / PIT) * e;
        g.save(); g.translate(x, y); g.rotate(f.rot * (1 - e)); g.scale(sc, sc); g.translate(-f.ge.cx, -f.ge.cy); drawPart(g, f.p, BONE, EDGE); g.restore();
      });
    }

    // ---------- Styrning ----------
    const toPit = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / (r.width || 1);
      const wx = ((e.clientX - r.left) * k - ox) / scale, wy = ((e.clientY - r.top) * k - oy) / scale; const [px, py, pw] = L.pit; return [(wx - px) * PIT / pw, (wy - py) * PIT / pw]; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); actx(); if(phase !== 'dig' || !L) return; try{ cv.setPointerCapture(e.pointerId); }catch(x){} brushing = true; lastP = toPit(e); brushLine(lastP, [lastP[0] + 1, lastP[1]]); });
    cv.addEventListener('pointermove', e => { if(!brushing || phase !== 'dig') return; const p = toPit(e); brushLine(lastP, p); lastP = p; });
    const up = () => { if(brushing){ brushing = false; check(); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    // Dator: mellanslag borstar fram nästa ben en bit.
    const onKey = e => { if((e.key === ' ' || e.key === 'Enter') && phase === 'dig'){ e.preventDefault(); const f = fossils.find(q => !q.found); if(f){ f.ge.pts.forEach(([x, y]) => { const c = Math.cos(f.rot), s = Math.sin(f.rot); brushAt(f.x + (x * c - y * s) * f.s, f.y + (x * s + y * c) * f.s); }); check(); requestDraw(); } } };
    window.addEventListener('keydown', onKey);
    endEl.querySelector('button').addEventListener('click', newDig);
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); newDig();

    return {
      stop(){ if(raf) cancelAnimationFrame(raf); raf = 0; clearTimeout(hintTo); timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; phase = 'stopped'; },
      _test: {state: () => ({phase, dino: dino && dino.k, n: fossils.length, found: fossils.filter(f => f.found).length, placed: fossils.filter(f => f.placed).length, samling: found.slice()}),
        fossils: () => fossils.map(f => ({x: f.x, y: f.y, r: f.ge.r * f.s, found: f.found})), pitToScreen: (x, y) => { const [px, py, pw] = L.pit; return [ox + (px + x * pw / PIT) * scale, oy + (py + y * pw / PIT) * scale]; }}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'dinosaurie', title: 'Dinosauriegrävningen', icon: '🦕',
    about: 'Borsta bort sanden och hitta dinosauriens ben. Benen flyger till museet och blir ett helt skelett – vilken dinosaurie var det? Liten: 5 ben och stor borste. Stor: upp till 7 ben och tjockare sand.',
    start
  });
})();

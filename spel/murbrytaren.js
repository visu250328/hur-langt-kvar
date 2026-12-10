/* Murbrytaren – flytta plattan med fingret och studsa bollen mot klossarna. Missar man bollen kommer en ny;
   inga liv tar slut. 5 banor där klossarna bildar en bild. Liten: bred platta, långsam boll. Stor: smalare
   platta, snabbare boll och mörka klossar som kräver två träffar. Följer spelbibliotekets gränssnitt. */
(function(){
  const CSS = `
.mb{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.mb-top{display:flex;align-items:center;gap:10px;min-height:44px;flex-wrap:wrap}
.mb-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.mb-banor{display:flex;gap:6px}
.mb-bana{width:36px;height:36px;border-radius:50%;border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);padding:0}
.mb-bana.done{background:var(--done,#F2B33D);color:#2B1E00;box-shadow:none}
.mb-bana:disabled{opacity:.45;cursor:default;font-size:15px}
.mb-bana.cur{box-shadow:0 0 0 3px var(--sky,#DCEAF6),0 0 0 6px var(--accent,#2F6FD6)}
.mb-area{flex:1;min-height:0;display:grid;place-items:center;touch-action:none;position:relative}
.mb-area canvas{border-radius:20px;touch-action:none;box-shadow:0 0 0 4px #3b4a6b}
.mb-note{position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);background:rgba(255,255,255,.92);color:#1D2842;border-radius:16px;padding:8px 16px;font-weight:800;font-size:1.15rem;pointer-events:none;opacity:0;transition:opacity .3s;text-align:center}
.mb-note.on{opacity:1}
.mb-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.70);background:color-mix(in srgb,var(--sky,#DCEAF6) 70%,transparent);z-index:5}
.mb-end.on{display:flex}
.mb-end .big{font-size:clamp(2rem,7vmin,3.4rem);font-weight:800;text-align:center}
.mb-end .stars{font-size:3rem;animation:mb-hop .8s ease 2}
.mb-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.mb button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
@keyframes mb-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px)}}`;

  const COL = {r: '#e8473c', o: '#f28a2e', y: '#f5c02e', g: '#43b55a', b: '#2f6fd6', p: '#9a5bd6', k: '#ff7ab0', w: '#eef1f5', n: '#8a5a2b', s: '#6b7584'};
  // Banorna: en rad per klossrad, 10 tecken per rad. Punkt = tomt. Versal = klossen kräver två träffar på stor nivå.
  // X = stålkloss: går inte att krossa, bollen studsar på den och den behöver inte bort för att klara banan.
  // Man måste klara en bana för att komma till nästa.
  const BANOR = [
    {name: 'Första muren', rows: ['..........', '..........', '..rrrrrr..', '..yyyyyy..']},
    {name: 'Regnbågen', rows: ['RRRRRRRRRR', 'oooooooooo', 'YYYYYYYYYY', 'gggggggggg', 'BBBBBBBBBB', 'pppppppppp']},
    {name: 'Hjärtat', rows: ['.kk....kk.', 'kKKk..kKKk', 'kKKKkkKKKk', 'kKKKKKKKKk', '.kKKKKKKk.', '..kKKKKk..', '...kKKk...', '....kk....']},
    {name: 'Bilen', rows: ['...RRRR...', '..RbbbbR..', '.RRRRRRRR.', 'RRRRRRRRRR', 'RRyRRRRyRR', '.ss....ss.', '.ss....ss.']},
    {name: 'Glada gubben', rows: ['..YYYYYY..', '.YYYYYYYY.', 'YYsYYYYsYY', 'YYYYYYYYYY', 'YsYYYYYYsY', 'YYssssssYY', '.YYYYYYYY.', '..YYYYYY..']},
    {name: 'Fisken', rows: ['...oooo...', '.oOOOOoo.o', 'oOswOOOooo', 'oOOOOOOOoo', '.oOOOOoo.o', '...oooo...']},
    {name: 'Stålmuren', rows: ['ppPPPPPPpp', 'bBBbbbbBBb', 'gggGGGGggg', 'XX..XX..XX', '..........', '.yy.XX.yy.']}
  ];
  const W = 800, H = 600, BW = 72, BH = 28, GAP = 4, X0 = (W - (BW * 10 + GAP * 9)) / 2, Y0 = 50;

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small';
    const P = level === 'big' ? {pw: 140, speed: 430} : {pw: 230, speed: 300};
    const store = opts.storage || {get(){ return null; }, set(){}};
    let prog = null;
    try{ prog = JSON.parse(store.get('banor-' + level) || 'null'); }catch(e){}
    if(!prog || !Array.isArray(prog.done)) prog = {current: 0, done: [], v: 2};
    // Äldre sparning saknade Första muren: flytta allt ett steg och räkna den som klar om något redan var klart.
    if(prog.v !== 2){ prog = {current: (prog.current || 0) + 1, done: [prog.done.some(Boolean), ...prog.done], v: 2}; }
    const open = i => i === 0 || !!prog.done[i - 1];
    while(prog.current > 0 && (prog.current >= BANOR.length || !open(prog.current))) prog.current--;
    const save = () => { try{ store.set('banor-' + level, JSON.stringify(prog)); }catch(e){} };

    if(!document.getElementById('mb-css')){ const s = document.createElement('style'); s.id = 'mb-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'mb';
    el.innerHTML = `<div class="mb-top"><div class="mb-title">Murbrytaren</div><div class="mb-banor" role="group" aria-label="Banor"></div></div>
      <div class="mb-area"><canvas aria-label="Spelplan: dra fingret för att flytta plattan"></canvas><div class="mb-note"></div></div>
      <div class="mb-end" role="dialog" aria-live="polite"><div class="stars">🧱💥⭐</div><div class="big"></div><button type="button"></button></div>`;
    root.append(el);
    const cv = el.querySelector('canvas'), g = cv.getContext('2d'), area = el.querySelector('.mb-area'), noteEl = el.querySelector('.mb-note'), endEl = el.querySelector('.mb-end'), banorEl = el.querySelector('.mb-banor');

    let ac = null;
    function tone(f, vol, type, dur){
      if(!opts.sound) return;
      try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(), gg = ac.createGain(), t = ac.currentTime;
        o.type = type || 'sine'; o.frequency.value = f; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.12));
        o.connect(gg).connect(ac.destination); o.start(t); o.stop(t + (dur || 0.12) + 0.02); }catch(e){}
    }
    let noteTimer = null;
    const note = (t, ms) => { noteEl.textContent = t; noteEl.classList.add('on'); clearTimeout(noteTimer); if(ms) noteTimer = setTimeout(() => noteEl.classList.remove('on'), ms); };

    let bricks = [], px = W / 2, balls = [], stuck = true, sparks = [], finished = false, clock = 0, lastHit = 0;
    function renderBanor(){
      banorEl.innerHTML = '';
      BANOR.forEach((b, i) => {
        const btn = document.createElement('button'); btn.type = 'button';
        const ok = open(i);
        btn.className = 'mb-bana' + (prog.done[i] ? ' done' : '') + (i === prog.current ? ' cur' : '');
        btn.disabled = !ok; btn.textContent = ok ? i + 1 : '🔒';
        btn.setAttribute('aria-label', `Bana ${i + 1}: ${b.name}` + (prog.done[i] ? ', klar' : ok ? '' : ', låst'));
        btn.addEventListener('click', () => load(i)); banorEl.append(btn);
      });
    }
    function load(i){
      prog.current = i; save(); renderBanor(); endEl.classList.remove('on'); finished = false;
      const rows = BANOR[i].rows, y0 = Y0 + (8 - rows.length) * (BH + GAP) / 2;
      bricks = [];
      rows.forEach((row, r) => [...row].forEach((ch, c) => {
        if(ch === '.') return;
        if(ch === 'X'){ bricks.push({x: X0 + c * (BW + GAP), y: y0 + r * (BH + GAP), col: 'steel', hp: 1, max: 1, steel: true}); return; }
        const lo = ch.toLowerCase(), hp = level === 'big' && ch !== lo ? 2 : 1;
        bricks.push({x: X0 + c * (BW + GAP), y: y0 + r * (BH + GAP), col: COL[lo], hp, max: hp});
      }));
      // Stjärnklossar: fyra per bana från bana 2, på samma platser varje gång (fast frö per bana).
      pw = {};
      if(i > 0){
        let seed = 7919 * (i + 1); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const kinds = ['multi', 'wide', 'fire', 'slow'], idx = bricks.map((_, k) => k).filter(k => !bricks[k].steel);
        for(let k = idx.length - 1; k > 0; k--){ const j = Math.floor(rnd() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
        idx.slice(0, 4).forEach((k, n) => { bricks[k].pu = kinds[n]; });
      }
      newBall(true); lastHit = clock;
      note(i === 0 ? 'Tryck för att skjuta iväg bollen. Ta bort alla klossar!' : BANOR[i].steel || bricks.some(b => b.steel) ? BANOR[i].name + ': stålklossarna går inte sönder. Studsa runt dem!' : BANOR[i].name + ': tryck för att skjuta iväg bollen', 3500);
    }
    // ---------- Bollar och stjärnklossar ----------
    // Flera bollar kan vara i spel samtidigt. En ny boll kommer först när alla bollar har försvunnit.
    // pw: aktiva effekter från stjärnklossarna, med tiden (clock) då de tar slut.
    const PU = {
      multi: {icon: '🔵', text: 'Fler bollar!'},
      wide: {icon: '↔️', text: 'Bred platta!', secs: 15},
      fire: {icon: '🔥', text: 'Eldboll!', secs: 8},
      slow: {icon: '🐢', text: 'Långsam boll!', secs: 12}
    };
    let pw = {};
    const padW = () => P.pw * (pw.wide > clock ? 1.5 : 1);
    function newBall(first){
      stuck = true; balls = [{x: px, y: 548, vx: 0, vy: 0, r: 11}];
      if(!first) note('Ny boll! Tryck för att skjuta', 1600);
    }
    function launch(){
      if(!stuck || finished) return;
      stuck = false;
      const a = (-90 + (Math.random() * 40 - 20)) * Math.PI / 180, b = balls[0];
      b.vx = Math.cos(a) * P.speed; b.vy = Math.sin(a) * P.speed;
      tone(660, 0.08);
    }
    function powerUp(kind, x, y){
      const p = PU[kind];
      if(kind === 'multi'){
        // Två nya bollar från den boll som är högst upp, i lite olika riktningar.
        const src = balls.slice().sort((a, b) => a.y - b.y)[0] || {x, y, vx: 0, vy: -P.speed, r: 11};
        const sp = Math.max(P.speed * 0.8, Math.hypot(src.vx, src.vy)), base = Math.atan2(src.vy, src.vx);
        [-0.45, 0.45].forEach(d => { if(balls.length < 6){ const a = base + d; balls.push({x: src.x, y: src.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 11}); } });
      }else pw[kind] = clock + p.secs;
      note(p.icon + ' ' + p.text, 1500);
      [784, 988, 1319].forEach((f, i) => setTimeout(() => tone(f, 0.1, 'sine', 0.15), i * 70));
    }
    function burst(x, y, col){ for(let i = 0; i < 10; i++){ const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 140; sparks.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.6, col}); } }
    function step(dt){
      clock += dt;
      sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 300 * dt; s.life -= dt; }); sparks = sparks.filter(s => s.life > 0);
      if(finished) return;
      const pwW = padW(); px = Math.max(pwW / 2, Math.min(W - pwW / 2, px));
      if(stuck){ const b = balls[0]; b.x = px; b.y = 560 - 18 - b.r; return; }
      const mdt = dt * (pw.slow > clock ? 0.65 : 1), fire = pw.fire > clock;
      const queued = [];
      balls = balls.filter(ball => {
        const n = Math.ceil(Math.hypot(ball.vx, ball.vy) * mdt / 6);   // små delsteg så att bollen inte går igenom klossar
        for(let k = 0; k < n; k++){
          const h = mdt / n;
          ball.x += ball.vx * h; ball.y += ball.vy * h;
          if(ball.x < ball.r){ ball.x = ball.r; ball.vx = Math.abs(ball.vx); tone(330, 0.04); }
          if(ball.x > W - ball.r){ ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); tone(330, 0.04); }
          if(ball.y < ball.r){ ball.y = ball.r; ball.vy = Math.abs(ball.vy); tone(330, 0.04); }
          // Plattan: studsvinkeln beror på var bollen träffar, så att barnet kan sikta.
          if(ball.vy > 0 && ball.y + ball.r >= 560 && ball.y + ball.r <= 578 && Math.abs(ball.x - px) <= pwW / 2 + ball.r){
            const off = Math.max(-1, Math.min(1, (ball.x - px) / (pwW / 2))), sp = Math.hypot(ball.vx, ball.vy);
            let a = (-90 + off * 60) * Math.PI / 180;
            // Osynlig hjälp: har ingen kloss träffats på 12 sekunder siktar studsen mot en kvarvarande kloss,
            // så att bollen aldrig fastnar i ett mönster som missar de sista klossarna.
            if(clock - lastHit > 12){
              const left = bricks.filter(b => b.hp > 0 && !b.steel), t = left[Math.floor(Math.random() * left.length)];
              if(t){ a = Math.atan2(t.y + BH / 2 - ball.y, t.x + BW / 2 - ball.x); a = Math.max(-160 * Math.PI / 180, Math.min(-20 * Math.PI / 180, a)); lastHit = clock - 6; }
            }
            ball.vx = Math.cos(a) * sp; ball.vy = Math.sin(a) * sp; ball.y = 560 - ball.r; tone(440, 0.07);
          }
          if(ball.y - ball.r > H){ tone(200, 0.06, 'triangle', 0.25); return false; }
          for(const b of bricks){
            if(b.hp <= 0) continue;
            const cx = Math.max(b.x, Math.min(ball.x, b.x + BW)), cy = Math.max(b.y, Math.min(ball.y, b.y + BH));
            if((ball.x - cx) ** 2 + (ball.y - cy) ** 2 > ball.r * ball.r) continue;
            // Stål: bollen studsar alltid, även eldbollen, och klossen är kvar.
            if(b.steel){
              const ox = Math.min(ball.x + ball.r - b.x, b.x + BW - (ball.x - ball.r)), oy = Math.min(ball.y + ball.r - b.y, b.y + BH - (ball.y - ball.r));
              if(ox < oy){ ball.vx = ball.x < b.x + BW / 2 ? -Math.abs(ball.vx) : Math.abs(ball.vx); }
              else { ball.vy = ball.y < b.y + BH / 2 ? -Math.abs(ball.vy) : Math.abs(ball.vy); }
              tone(1200, 0.05, 'triangle', 0.08); break;
            }
            // Eldbollen går rakt igenom och krossar klossen direkt.
            if(fire) b.hp = 0;
            else {
              const ox = Math.min(ball.x + ball.r - b.x, b.x + BW - (ball.x - ball.r)), oy = Math.min(ball.y + ball.r - b.y, b.y + BH - (ball.y - ball.r));
              if(ox < oy) ball.vx = -ball.vx; else ball.vy = -ball.vy;
              b.hp--;
            }
            lastHit = clock;
            if(b.hp <= 0){ burst(b.x + BW / 2, b.y + BH / 2, fire ? '#ff8a2e' : b.col); tone(520 + Math.random() * 300, 0.09); if(b.pu){ queued.push([b.pu, b.x + BW / 2, b.y + BH / 2]); b.pu = null; } }
            else tone(260, 0.07, 'square');
            if(!fire) break;
          }
        }
        return true;
      });
      queued.forEach(q => powerUp(...q));
      if(!balls.length) newBall(false);
      if(bricks.every(b => b.steel || b.hp <= 0)) win();
    }
    function win(){
      finished = true; prog.done[prog.current] = true; save(); renderBanor();
      [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.12, 'sine', 0.25), i * 110));
      const last = prog.current === BANOR.length - 1;
      endEl.querySelector('.big').textContent = prog.done.filter(Boolean).length === BANOR.length && last ? 'Alla murar är borta!' : last ? 'Hela muren är borta!' : 'Hela muren är borta! Nästa bana är upplåst.';
      endEl.querySelector('button').textContent = last ? 'Börja om från bana 1' : 'Nästa bana';
      setTimeout(() => endEl.classList.add('on'), 600);
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }
    endEl.querySelector('button').addEventListener('click', () => load((prog.current + 1) % BANOR.length));
    // Blank stil som i Bygg bilen: klossar med toning, fasad kant och glans, en kromad platta och en blank boll
    // med svans. Bakgrunden och varje sorts kloss ritas en gång per storlek och återanvänds.
    let bgCv = null, bgKey = '', bricksImg = new Map(), kRes = 1;
    const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
    const mix = (c, k) => '#' + hexRgb(c).map(v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
    const hsh = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    function rr(c, x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function paintBg(b){
      const sky = b.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#141f45'); sky.addColorStop(0.6, '#24335f'); sky.addColorStop(1, '#3b4a6b'); b.fillStyle = sky; b.fillRect(0, 0, W, H);
      [[160, 160, '#5a3ca8'], [620, 260, '#2a6fb0'], [380, 420, '#8a3a8a']].forEach(([x, y, col]) => { const ng = b.createRadialGradient(x, y, 10, x, y, 220); ng.addColorStop(0, col + '55'); ng.addColorStop(1, col + '00'); b.fillStyle = ng; b.fillRect(0, 0, W, H); });
      b.fillStyle = '#fff'; for(let i = 0; i < 140; i++){ b.globalAlpha = 0.25 + hsh(i + 3) * 0.6; b.beginPath(); b.arc(hsh(i) * W, hsh(i + 50) * H, 0.6 + hsh(i + 7) * 1.4, 0, Math.PI * 2); b.fill(); } b.globalAlpha = 1;
      b.strokeStyle = 'rgba(120,170,255,.08)'; b.lineWidth = 1; for(let y = 470; y < H; y += 16){ b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); }
    }
    function brickSprite(col, hp, max){
      const key = col + '|' + hp + '|' + max + '|' + kRes; let s = bricksImg.get(key); if(s) return s;
      const pad = 4, c = document.createElement('canvas'); c.width = Math.ceil((BW + pad * 2) * kRes); c.height = Math.ceil((BH + pad * 2) * kRes);
      const b = c.getContext('2d'); b.setTransform(kRes, 0, 0, kRes, pad * kRes, pad * kRes);
      if(col === 'steel'){
        // Stålkloss: borstat stål med fasad kant, nitar i hörnen och gul-svarta varningsränder i mitten.
        b.fillStyle = 'rgba(0,0,0,.4)'; rr(b, 1.5, 3, BW, BH, 3); b.fill();
        const st = b.createLinearGradient(0, 0, 0, BH); st.addColorStop(0, '#f2f5f8'); st.addColorStop(0.35, '#b9c2cc'); st.addColorStop(0.5, '#8d97a3'); st.addColorStop(1, '#5c6672');
        rr(b, 0, 0, BW, BH, 3); b.fillStyle = st; b.fill(); b.strokeStyle = '#2e353d'; b.lineWidth = 1.6; b.stroke();
        b.save(); rr(b, 0, 0, BW, BH, 3); b.clip(); b.strokeStyle = 'rgba(255,255,255,.18)'; b.lineWidth = 0.6; for(let x = -BH; x < BW; x += 3){ b.beginPath(); b.moveTo(x, 0); b.lineTo(x + BH * 0.3, BH); b.stroke(); }
        b.beginPath(); b.rect(18, 9, BW - 36, BH - 18); b.clip(); b.fillStyle = '#1c1c1c'; b.fillRect(18, 9, BW - 36, BH - 18); b.fillStyle = '#f5c02e';
        for(let x = 10; x < BW; x += 10){ b.beginPath(); b.moveTo(x, 9); b.lineTo(x + 5, 9); b.lineTo(x - 5, BH - 9); b.lineTo(x - 10, BH - 9); b.closePath(); b.fill(); } b.restore();
        b.strokeStyle = 'rgba(0,0,0,.5)'; b.lineWidth = 1; b.strokeRect(18, 9, BW - 36, BH - 18);
        [[7, 7], [BW - 7, 7], [7, BH - 7], [BW - 7, BH - 7]].forEach(([x, y]) => { const rg = b.createRadialGradient(x - 0.8, y - 0.8, 0.3, x, y, 3); rg.addColorStop(0, '#fff'); rg.addColorStop(1, '#5c6672'); b.fillStyle = rg; b.beginPath(); b.arc(x, y, 2.6, 0, Math.PI * 2); b.fill(); });
        b.fillStyle = 'rgba(255,255,255,.6)'; rr(b, 4, 1.8, BW - 8, 2.6, 1.3); b.fill();
        s = {c, pad}; bricksImg.set(key, s); return s;
      }
      const base = max === 2 && hp === 2 ? mix(col, -0.35) : col;
      b.fillStyle = 'rgba(0,0,0,.35)'; rr(b, 1.5, 3, BW, BH, 6); b.fill();
      const gr = b.createLinearGradient(0, 0, 0, BH); gr.addColorStop(0, mix(base, 0.45)); gr.addColorStop(0.45, base); gr.addColorStop(0.5, mix(base, -0.12)); gr.addColorStop(1, mix(base, -0.4));
      rr(b, 0, 0, BW, BH, 6); b.fillStyle = gr; b.fill(); b.strokeStyle = mix(base, -0.6); b.lineWidth = 1.4; b.stroke();
      rr(b, 3, 3, BW - 6, BH - 6, 4); b.strokeStyle = 'rgba(255,255,255,.25)'; b.lineWidth = 1; b.stroke();
      b.fillStyle = 'rgba(255,255,255,.55)'; rr(b, 5, 2.5, BW - 10, 5, 2.5); b.fill();
      if(max === 2 && hp === 2){ b.fillStyle = 'rgba(255,255,255,.28)'; [[8, BH / 2], [BW - 8, BH / 2]].forEach(([x, y]) => { b.beginPath(); b.arc(x, y, 2.2, 0, Math.PI * 2); b.fill(); }); }
      if(max === 2 && hp === 1){ b.strokeStyle = 'rgba(0,0,0,.45)'; b.lineWidth = 1.6; b.beginPath(); b.moveTo(BW * 0.28, 3); b.lineTo(BW * 0.46, BH * 0.55); b.lineTo(BW * 0.38, BH - 3); b.moveTo(BW * 0.46, BH * 0.55); b.lineTo(BW * 0.62, BH * 0.4); b.stroke(); }
      s = {c, pad}; bricksImg.set(key, s); return s;
    }
    function draw(){
      const k = cv.width / W;
      if(Math.abs(k - kRes) > 0.01){ kRes = k; bricksImg = new Map(); }
      const bk = cv.width + 'x' + cv.height;
      if(!bgCv || bgKey !== bk){ bgCv = document.createElement('canvas'); bgCv.width = cv.width; bgCv.height = cv.height; const b = bgCv.getContext('2d'); b.setTransform(k, 0, 0, k, 0, 0); paintBg(b); bgKey = bk; }
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bgCv, 0, 0); g.restore();
      bricks.forEach(b => {
        if(b.hp <= 0) return;
        const sp = brickSprite(b.col, b.hp, b.max); g.drawImage(sp.c, b.x - sp.pad, b.y - sp.pad, sp.c.width / kRes, sp.c.height / kRes);
        if(b.pu){
          // Stjärnklossen: en vit rund bricka med stjärna och glöd, som pulserar lite så att den syns på alla färger.
          const kk = 1 + Math.sin(clock * 5) * 0.08, cx = b.x + BW / 2, cy = b.y + BH / 2;
          const gl = g.createRadialGradient(cx, cy, 4, cx, cy, 24); gl.addColorStop(0, 'rgba(255,240,150,.7)'); gl.addColorStop(1, 'rgba(255,240,150,0)'); g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, 24, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 12 * kk, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.stroke();
          g.font = `${Math.round(17 * kk)}px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText('⭐', cx, cy + 1);
        }
      });
      // Gnistor: små glödande bitar.
      sparks.forEach(s => { const a = Math.max(0, s.life / 0.6); g.globalAlpha = a; g.fillStyle = s.col; g.beginPath(); g.arc(s.x, s.y, 3.2, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(s.x, s.y, 1.3, 0, Math.PI * 2); g.fill(); }); g.globalAlpha = 1;
      // Plattan: krom eller guld med neonkant och ett sken under.
      const pwW = padW(), fire = pw.fire > clock, wide = pw.wide > clock, x0 = px - pwW / 2;
      const glow = g.createRadialGradient(px, 572, 4, px, 572, pwW * 0.7); glow.addColorStop(0, wide ? 'rgba(122,214,255,.35)' : 'rgba(245,192,46,.3)'); glow.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = glow; g.fillRect(x0 - 40, 540, pwW + 80, 60);
      const pg = g.createLinearGradient(0, 560, 0, 578); if(wide){ pg.addColorStop(0, '#d9f4ff'); pg.addColorStop(0.5, '#4fb8ea'); pg.addColorStop(1, '#1f6f9a'); } else { pg.addColorStop(0, '#fff3c4'); pg.addColorStop(0.5, '#f5c02e'); pg.addColorStop(1, '#a87a00'); }
      g.fillStyle = pg; roundRect(x0, 560, pwW, 18, 9); g.fill(); g.strokeStyle = wide ? '#13506e' : '#6e4f00'; g.lineWidth = 1.4; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.65)'; roundRect(x0 + 8, 562, pwW - 16, 4, 2); g.fill();
      g.fillStyle = '#3a3f47'; [x0 + 10, x0 + pwW - 10].forEach(x => { g.beginPath(); g.arc(x, 569, 3, 0, Math.PI * 2); g.fill(); });
      balls.forEach(b => {
        // Svans bakåt längs farten.
        const sp = Math.hypot(b.vx, b.vy) || 1;
        for(let i = 1; i <= 5; i++){ const t = i * 0.012; g.globalAlpha = 0.28 - i * 0.05; g.fillStyle = fire ? '#ff8a2e' : '#bfe3ff'; g.beginPath(); g.arc(b.x - b.vx * t, b.y - b.vy * t, b.r * (1 - i * 0.12), 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
        if(fire){ const fg = g.createRadialGradient(b.x, b.y, b.r * 0.5, b.x, b.y, b.r + 10); fg.addColorStop(0, 'rgba(255,160,40,.6)'); fg.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = fg; g.beginPath(); g.arc(b.x, b.y, b.r + 10, 0, Math.PI * 2); g.fill(); }
        const bg = g.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r);
        if(fire){ bg.addColorStop(0, '#fff6c2'); bg.addColorStop(0.5, '#ffb02e'); bg.addColorStop(1, '#c8501a'); } else { bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.6, '#dfe6ee'); bg.addColorStop(1, '#8a95a8'); }
        g.fillStyle = bg; g.beginPath(); g.arc(b.x, b.y, b.r, 0, Math.PI * 2); g.fill();
      });
      // Aktiva effekter uppe till vänster, med sekunder kvar.
      const act = ['wide', 'fire', 'slow'].filter(k2 => pw[k2] > clock);
      g.font = '22px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      act.forEach((k2, n) => { const x = 14 + n * 86; g.fillStyle = 'rgba(255,255,255,.88)'; roundRect(x, 12, 78, 30, 15); g.fill();
        g.fillStyle = '#1D2842'; g.fillText(PU[k2].icon + ' ' + Math.ceil(pw[k2] - clock), x + 10, 28); });
    }
    function roundRect(x, y, w, h, r){ g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function layout(){
      const aw = area.clientWidth - 8, ah = area.clientHeight - 8; if(aw <= 0 || ah <= 0) return;
      const k = Math.min(aw / W, ah / H), dpr = window.devicePixelRatio || 1;
      cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px'; cv.width = W * k * dpr; cv.height = H * k * dpr;
      g.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
    }
    // Plattan följer fingret i sidled; ett tryck skjuter iväg bollen.
    const toX = e => { const r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; };
    const movePad = e => { px = Math.max(padW() / 2, Math.min(W - padW() / 2, toX(e))); };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); movePad(e); launch(); });
    cv.addEventListener('pointermove', e => { if(e.buttons || e.pointerType === 'mouse') movePad(e); });
    const keys = {};
    const onKey = e => { if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){ keys[e.key] = e.type === 'keydown'; e.preventDefault(); } if(e.key === ' ' && e.type === 'keydown'){ launch(); e.preventDefault(); } };
    window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKey);

    let raf = 0, last = 0;
    // Väntar spelet (inget rör sig) ritas bara var fjärde bildruta i stället för varje; spelet fortsätter som vanligt. Sparar batteri.
    let idleN = 0;
    let lastPx = null;
    function frame(t){
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (t - (last || t)) / 1000); last = t;
      if(keys.ArrowLeft) px = Math.max(padW() / 2, px - 600 * dt);
      if(keys.ArrowRight) px = Math.min(W - padW() / 2, px + 600 * dt);
      step(dt);
      const still = (stuck || finished) && px === lastPx && !sparks.length; lastPx = px;
      if(!still || ++idleN % 4 === 0) draw();
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(area);
    layout(); load(Math.min(prog.current || 0, BANOR.length - 1)); raf = requestAnimationFrame(frame);

    return {
      stop(){ cancelAnimationFrame(raf); clearTimeout(noteTimer); if(ro) ro.disconnect(); window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKey); try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {bricks: () => bricks, ball: () => balls.slice().sort((a, b) => b.y - a.y)[0], balls: () => balls, pw: () => pw, clock: () => clock, setPad: x => { px = x; }, launch, P, step: dt => step(dt), stuck: () => stuck, finished: () => finished, load}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'murbrytaren', title: 'Murbrytaren', icon: '🧱',
    about: 'Flytta plattan med fingret och studsa bollen mot klossarna. Missar man bollen kommer en ny. 7 banor som låses upp en i taget: första muren, regnbåge, hjärta, bil, glad gubbe, fisk och stålmuren, där stålklossarna inte går sönder och man måste studsa runt dem. Stjärnklossar från bana 2 ger fler bollar, bred platta, eldboll eller långsam boll. Stor: smalare platta, snabbare boll och klossar som kräver två träffar.',
    start
  });
})();

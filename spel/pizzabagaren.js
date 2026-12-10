/* Pizzabagaren – kunderna beställer pizza, till exempel "en pizza med 3 svampar och 2 oliver". Barnet trycker på
   pålägget i burkarna så hamnar en bit på pizzan (tryck på en bit på pizzan för att ta bort den), och trycker sedan
   på Grädda. Stämmer pizzan åker den in i ugnen, blir gyllene och serveras; annars säger bagaren vänligt vad som
   inte stämmer, och man rättar. Inga förluster.
   Liten nivå: 4 kunder, ett eller två sorters pålägg, högst 5 av varje, beställningen visas också med bilder.
   Stor nivå: 5 kunder, två eller tre sorter, upp till 8 av varje, och ibland som ett tal: "3 plus 2 svampar" eller
   "2 gånger 3 tomater". Knappen 💡 visar beställningen med bilder.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.pb{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.pb-top{display:flex;align-items:center;gap:10px;min-height:44px}
.pb-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.pb-pill{font-weight:800;font-size:1.05rem;background:var(--card,#fff);border-radius:999px;padding:4px 14px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.pb-cust{display:flex;align-items:center;gap:12px;min-height:96px}
.pb-face{font-size:clamp(3.4rem,10vmin,5.2rem);line-height:1;transition:transform .5s,opacity .5s}
.pb-face.in{animation:pb-walk .6s ease-out}
.pb-face.out{transform:translateX(-140%);opacity:0}
.pb-bubble{flex:1;background:#fff;color:#1D2842;border-radius:20px;padding:10px 16px;box-shadow:0 3px 0 #d9dfe8,inset 0 0 0 3px #e3e8ef;position:relative;font-weight:800;font-size:clamp(1rem,2.6vmin,1.35rem);line-height:1.3;text-transform:uppercase;letter-spacing:.02em}
.pb-bubble::before{content:"";position:absolute;left:-12px;top:30px;border:12px solid transparent;border-right-color:#fff;border-left:0}
.pb-icons{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:clamp(1.3rem,3.6vmin,1.9rem);text-transform:none;letter-spacing:0}
.pb-icons[hidden]{display:none}
.pb-hint{border:0;border-radius:999px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:8px 12px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.pb-hint[hidden]{display:none}
.pb-kitchen{flex:1;min-height:0;display:flex;gap:12px;align-items:center;justify-content:center;background:linear-gradient(#f6e7cf,#ead2ad);border-radius:22px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);padding:10px;position:relative;overflow:hidden}
.pb-board{height:100%;max-height:100%;aspect-ratio:1;max-width:62%;transition:transform .7s ease-in-out,opacity .6s}
.pb-board svg{width:100%;height:100%;display:block}
.pb-board.in{transform:translateX(70%) scale(.6)}
.pb-board.serve{transform:translateY(-120%) scale(.5);opacity:0}
.pb-board.serve,.pb-board.in{pointer-events:none}
.pb-oven{height:62%;aspect-ratio:1;border-radius:24px;background:#8a5a3c;box-shadow:inset 0 0 0 6px #5c3a24;display:flex;align-items:center;justify-content:center;position:relative}
.pb-oven::before{content:"";width:72%;height:56%;border-radius:50% 50% 12px 12px;background:#2a1a12;box-shadow:inset 0 0 0 5px #3c2618;transition:background .4s,box-shadow .4s}
.pb-oven.hot::before{background:radial-gradient(circle at 50% 80%,#ffcf4a,#ff7a1e 45%,#7a2a10);box-shadow:inset 0 0 0 5px #3c2618,0 0 40px #ff8a1e}
.pb-oven span{position:absolute;bottom:8%;font-size:1.6rem}
.pb-pc{cursor:pointer;transform-box:fill-box;transform-origin:center;animation:pb-drop .35s ease-out}
.pb-pc.gone{animation:pb-gone .25s ease-in forwards}
.pb-baked .pb-cheese{fill:#f2b33d}
.pb-baked .pb-crust{fill:#c98a3c}
.pb-bins{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.pb-bin{border:0;border-radius:18px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:8px 12px;min-width:100px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF),0 4px 0 var(--line,#C6D1DF);font-size:.8rem;text-transform:uppercase}
.pb-bin .e{font-size:2.8rem;line-height:1.1}
.pb-bin:active{transform:translateY(3px)}
.pb-bake{border:0;border-radius:999px;background:#e8582a;color:#fff;font:inherit;font-weight:900;font-size:1.35rem;padding:12px 28px;cursor:pointer;box-shadow:0 5px 0 #a8391a;align-self:center}
.pb-bake:active{transform:translateY(3px);box-shadow:0 2px 0 #a8391a}
.pb-bake:disabled{opacity:.5}
.pb-say{position:absolute;left:50%;top:38%;transform:translateX(-50%);background:rgba(255,255,255,.96);color:#1D2842;border-radius:16px;padding:10px 18px;font-weight:800;font-size:1.2rem;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;max-width:84%;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.15)}
.pb-say.on{opacity:1}
.pb-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.75);background:color-mix(in srgb,var(--sky,#DCEAF6) 75%,transparent);z-index:5}
.pb-end.on{display:flex}
.pb-end .pb-big{font-size:clamp(2rem,7vmin,3.2rem);font-weight:800;text-align:center;color:#1D2842}
.pb-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.pb button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
@keyframes pb-drop{0%{transform:translateY(-60px) scale(1.4);opacity:0}70%{transform:translateY(4px) scale(.95);opacity:1}100%{transform:none}}
@keyframes pb-gone{to{transform:scale(0);opacity:0}}
@keyframes pb-walk{0%{transform:translateX(160%)}100%{transform:none}}
@media (prefers-reduced-motion: reduce){ .pb-pc,.pb-face.in{animation:none} .pb-board{transition:none} }`;

  const TOPS = {
    svamp: {e: '🍄', sg: 'svamp', pl: 'svampar'}, oliv: {e: '🫒', sg: 'oliv', pl: 'oliver'},
    tomat: {e: '🍅', sg: 'tomat', pl: 'tomater'}, ananas: {e: '🍍', sg: 'ananasbit', pl: 'ananasbitar'},
    bacon: {e: '🥓', sg: 'baconbit', pl: 'baconbitar'}, paprika: {e: '🫑', sg: 'paprikabit', pl: 'paprikabitar'},
    raka: {e: '🦐', sg: 'räka', pl: 'räkor'}
  };
  const KEYS = Object.keys(TOPS);
  const GUESTS = ['🐻', '🦊', '🐸', '🐷', '🐼', '🦁', '🐰', '🐨', '🐯', '🐮', '🐵', '🐧'];
  const rnd = a => a[Math.floor(Math.random() * a.length)], ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const word = (k, n) => n === 1 ? TOPS[k].sg : TOPS[k].pl;
  const listText = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' och ' + parts[parts.length - 1];

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let total = parseInt(store.get('pizzor-' + (big ? 'big' : 'small')) || '0', 10) || 0;
    const PER = big ? 5 : 4;

    if(!document.getElementById('pb-css')){ const s = document.createElement('style'); s.id = 'pb-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'pb';
    el.innerHTML = `<div class="pb-top"><div class="pb-title">Pizzabagaren</div><div class="pb-pill" aria-live="polite"></div></div>
      <div class="pb-cust"><div class="pb-face" aria-hidden="true"></div><div class="pb-bubble" aria-live="polite"><div class="pb-otext"></div><div class="pb-icons"></div></div>
        <button type="button" class="pb-hint" hidden aria-label="Visa beställningen med bilder">💡</button></div>
      <div class="pb-kitchen"><div class="pb-board"></div><div class="pb-oven" aria-hidden="true"><span>🔥</span></div><div class="pb-say" aria-live="polite"></div></div>
      <div class="pb-bins" role="group" aria-label="Pålägg"></div>
      <button type="button" class="pb-bake">🔥 Grädda</button>
      <div class="pb-end" role="dialog" aria-live="polite"><div class="pb-big"></div><button type="button">Öppna pizzerian igen</button></div>`;
    root.append(el);
    const $ = s => el.querySelector(s);
    const face = $('.pb-face'), otext = $('.pb-otext'), icons = $('.pb-icons'), hintBtn = $('.pb-hint'), board = $('.pb-board'), oven = $('.pb-oven');
    const bins = $('.pb-bins'), bake = $('.pb-bake'), sayEl = $('.pb-say'), pill = $('.pb-pill'), endEl = $('.pb-end');

    // ---------- Ljud ----------
    let ac = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    function tone(freqs, vol, type, gap, dur){
      const a = actx(); if(!a) return;
      freqs.forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * (gap || 0.09);
        o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.18));
        o.connect(g).connect(a.destination); o.start(t); o.stop(t + (dur || 0.18) + 0.02); });
    }
    const plop = () => { const a = actx(); if(!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.12); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.16); };
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    let sayTimer = null;
    const say = (t, ms) => { sayEl.textContent = t; sayEl.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => sayEl.classList.remove('on'), ms || 2600); };

    // ---------- Beställningar ----------
    let order = null, pieces = [], served = 0, busy = false, guestPool = [];
    function makeOrder(){
      const nTypes = big ? ri(2, 3) : (Math.random() < 0.55 ? 1 : 2);
      const types = KEYS.slice().sort(() => Math.random() - 0.5).slice(0, nTypes);
      const items = types.map(k => {
        if(!big) return {k, n: ri(1, nTypes === 1 ? 5 : 4), say: null};
        const r = Math.random();
        if(r < 0.3){ const a = ri(1, 4), b = ri(1, 3); return {k, n: a + b, say: `${a} plus ${b} ${word(k, 2)}`}; }
        if(r < 0.5){ const a = ri(2, 3), b = ri(2, 3); if(a * b <= 8) return {k, n: a * b, say: `${a} gånger ${b} ${word(k, 2)}`}; }
        return {k, n: ri(1, 7), say: null};
      });
      return {items, guest: nextGuest()};
    }
    function nextGuest(){ if(!guestPool.length) guestPool = GUESTS.slice().sort(() => Math.random() - 0.5); return guestPool.pop(); }
    const itemText = it => it.say || `${it.n} ${word(it.k, it.n)}`;
    function showOrder(){
      const txt = `En pizza med ${listText(order.items.map(itemText))}, tack!`;
      face.textContent = order.guest; face.classList.remove('out'); face.classList.remove('in'); void face.offsetWidth; face.classList.add('in');
      otext.textContent = txt;
      icons.innerHTML = order.items.map(it => `<span>${it.n} × ${TOPS[it.k].e}</span>`).join('');
      icons.hidden = big; hintBtn.hidden = !big;
      // Burkarna: alla i beställningen plus några andra, i fast ordning.
      const show = big ? KEYS : KEYS.filter(k => order.items.some(it => it.k === k)).concat(KEYS.filter(k => !order.items.some(it => it.k === k)).slice(0, 2));
      bins.innerHTML = KEYS.filter(k => show.includes(k)).map(k => `<button type="button" class="pb-bin" data-k="${k}" aria-label="Lägg på ${TOPS[k].sg}"><span class="e">${TOPS[k].e}</span>${TOPS[k].pl}</button>`).join('');
      bins.querySelectorAll('.pb-bin').forEach(b => b.addEventListener('click', () => add(b.dataset.k)));
      later(() => speak(txt), 500);
    }

    // ---------- Pizzan ----------
    const NS = 'http://www.w3.org/2000/svg';
    function drawPizza(){
      board.innerHTML = `<svg viewBox="0 0 400 400" role="img" aria-label="Pizzan"><circle cx="200" cy="200" r="190" fill="#b07a46"/>
        <circle class="pb-crust" cx="200" cy="200" r="170" fill="#e8b86b"/><circle cx="200" cy="200" r="148" fill="#d6402e"/>
        <g class="pb-cheese" fill="#ffe08a">${[[150, 150, 40], [250, 160, 36], [200, 240, 46], [140, 250, 30], [260, 250, 32], [200, 130, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
        <g class="pb-tops"></g></svg>`;
      board.classList.remove('pb-baked', 'in', 'serve');
      pieces = [];
    }
    function freeSpot(){
      for(let t = 0; t < 60; t++){
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 118, x = 200 + Math.cos(a) * r, y = 200 + Math.sin(a) * r;
        if(pieces.every(p => Math.hypot(p.x - x, p.y - y) > 48 - t * 0.4)) return [x, y];
      }
      return [200 + (Math.random() - 0.5) * 200, 200 + (Math.random() - 0.5) * 200];
    }
    function add(k){
      if(busy) return; actx();
      if(pieces.length >= 24){ say('Nu får det inte plats mer på pizzan!', 1800); return; }
      const [x, y] = freeSpot(), t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', '52'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
      t.setAttribute('class', 'pb-pc'); t.textContent = TOPS[k].e;
      const p = {k, x, y, el: t};
      t.addEventListener('pointerdown', e => { e.stopPropagation(); remove(p); });
      board.querySelector('.pb-tops').append(t); pieces.push(p); plop();
    }
    function remove(p){
      if(busy || !pieces.includes(p)) return;
      pieces.splice(pieces.indexOf(p), 1); p.el.classList.add('gone'); later(() => p.el.remove(), 260); tone([300, 220], 0.05, 'triangle', 0.05, 0.1);
    }
    const count = k => pieces.filter(p => p.k === k).length;

    // ---------- Grädda och servera ----------
    function check(){
      if(busy) return;
      // Vad stämmer inte? Först för få eller för många av det beställda, sedan pålägg som inte beställts.
      for(const it of order.items){
        const c = count(it.k);
        if(c !== it.n){
          const msg = c < it.n ? `Det ska vara ${it.n} ${word(it.k, it.n)}, men det är ${c}. Lägg på ${it.n - c === 1 ? 'en till' : (it.n - c) + ' till'}!`
                               : `Det ska vara ${it.n} ${word(it.k, it.n)}, men det är ${c}. Ta bort ${c - it.n === 1 ? 'en' : c - it.n}!`;
          say(msg, 3600); speak(msg); tone([330, 262], 0.06, 'triangle', 0.12); return false;
        }
      }
      const extra = KEYS.find(k => count(k) && !order.items.some(it => it.k === k));
      if(extra){ const msg = `Kunden ville inte ha ${TOPS[extra].pl}. Tryck på dem på pizzan för att ta bort dem.`; say(msg, 3600); speak(msg); tone([330, 262], 0.06, 'triangle', 0.12); return false; }
      busy = true; bake.disabled = true;
      board.classList.add('in'); tone([180, 140], 0.06, 'sawtooth', 0.1, 0.3);
      later(() => { oven.classList.add('hot'); }, 600);
      later(() => { oven.classList.remove('hot'); board.classList.add('pb-baked'); board.classList.remove('in'); tone([1568], 0.1, 'sine', 0, 0.6); }, 2300);
      later(() => { board.classList.add('serve'); face.textContent = order.guest; say(rnd(['Mums! Tack så mycket! 😋', 'Precis som jag ville ha den! ❤️', 'Vilken god pizza! 😋']), 2000); tone([659, 784, 1047], 0.09, 'sine', 0.1); speak('Mums! Tack!'); }, 3200);
      later(() => {
        face.classList.add('out'); served++; total++; try{ store.set('pizzor-' + (big ? 'big' : 'small'), String(total)); }catch(e){} paint();
        if(served >= PER) return finish();
        later(next, 700);
      }, 5000);
      return true;
    }
    function next(){ busy = false; bake.disabled = false; drawPizza(); order = makeOrder(); showOrder(); paint(); }
    function finish(){
      $('.pb-big').textContent = `Pizzerian stänger för idag! Du bakade ${served} pizzor 🍕`;
      endEl.classList.add('on'); [523, 659, 784, 1047].forEach((f, i) => later(() => tone([f], 0.1), i * 110));
      speak(`Bra jobbat! Du bakade ${served} pizzor.`);
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }
    function paint(){ pill.textContent = `🍕 ${served} av ${PER}`; }
    bake.addEventListener('click', () => { actx(); check(); });
    hintBtn.addEventListener('click', () => { icons.hidden = !icons.hidden; });
    endEl.querySelector('button').addEventListener('click', () => { endEl.classList.remove('on'); served = 0; next(); });
    const ro = window.ResizeObserver ? new ResizeObserver(() => { $('.pb-kitchen').style.flexDirection = el.clientHeight > el.clientWidth * 1.15 ? 'column' : 'row'; }) : null; if(ro) ro.observe(el);
    next();

    return {
      stop(){ timers.forEach(clearTimeout); clearTimeout(sayTimer); if(ro) ro.disconnect();
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {order: () => order && order.items.map(it => ({k: it.k, n: it.n, say: it.say})), add, removeOne: k => { const p = pieces.find(q => q.k === k); if(p) remove(p); },
        bake: check, state: () => ({served, total, busy, pieces: pieces.length}), TOPS}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'pizzabagaren', title: 'Pizzabagaren', icon: '🍕',
    about: 'Kunderna beställer pizza: lägg på rätt antal svampar, oliver och tomater, och grädda i ugnen. Liten: beställningen visas med bilder. Stor: fler pålägg och ibland som tal, till exempel 2 gånger 3 tomater.',
    start
  });
})();

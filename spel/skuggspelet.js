/* Skuggspelet – en lampa lyser på väggen och visar en skugga. Vilken av sakerna nedanför hör till skuggan?
   Tryck på rätt sak så flyger den upp och fyller skuggan med färg, och rösten säger vad det var. Fel sak är inget
   misslyckande: den vickar lite och rösten ber barnet titta på formen igen. Skuggan är själva bilden svärtad,
   så att formen alltid stämmer exakt.
   Liten nivå: tre saker av helt olika slag (en giraff, en bil, en banan). Stor nivå: fyra saker av samma slag
   (fyra djur eller fyra fordon) och ibland en spegelvänd skugga. Åtta skuggor per omgång.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.sk{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.sk-top{display:flex;align-items:center;gap:10px;min-height:44px}
.sk-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.sk-dots{display:flex;gap:6px}
.sk-dots i{width:14px;height:14px;border-radius:50%;background:var(--line,#C6D1DF);display:block}
.sk-dots i.on{background:#f5c02e}
.sk-wall{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,#fff7d6 0%,#f3dfa8 45%,#9c8a6a 100%);box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;align-items:center;justify-content:center}
.sk-lamp{position:absolute;left:4%;top:4%;font-size:2.4rem;transform:rotate(-30deg)}
.sk-shadow{font-size:min(30vmin,15rem);line-height:1;filter:brightness(0);opacity:.82;transition:filter .7s,opacity .7s,transform .5s;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}
.sk-shadow.flip{transform:scaleX(-1)}
.sk-shadow.lit{filter:none;opacity:1}
.sk-q{text-align:center;font-weight:800;font-size:clamp(1.1rem,3vmin,1.5rem);text-transform:uppercase;letter-spacing:.02em;min-height:1.4em}
.sk-opts{display:grid;gap:12px;grid-template-columns:repeat(var(--n,3),1fr)}
.sk-opt{border:0;border-radius:22px;background:var(--card,#fff);cursor:pointer;font-size:min(13vmin,5.6rem);line-height:1.15;padding:10px 0;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF),0 5px 0 var(--line,#C6D1DF);font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;transition:opacity .3s}
.sk-opt:active{transform:translateY(3px)}
.sk-opt.no{animation:sk-wiggle .45s}
.sk-opt.hint{animation:sk-bounce 1s ease-in-out infinite}
.sk-opt.gone{opacity:0}
.sk-fly{position:fixed;z-index:4;pointer-events:none;line-height:1;transition:left .7s ease-in-out,top .7s ease-in-out,font-size .7s ease-in-out;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}
.sk-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(220,234,246,0.75);background:color-mix(in srgb,var(--sky,#DCEAF6) 75%,transparent);z-index:5}
.sk-end.on{display:flex}
.sk-end .sk-big{font-size:clamp(2rem,7vmin,3.2rem);font-weight:800;text-align:center;color:#1D2842}
.sk-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.2rem;font-weight:800;border-radius:18px;padding:10px 24px;cursor:pointer}
.sk button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
@keyframes sk-wiggle{0%,100%{transform:none}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
@keyframes sk-bounce{0%,100%{transform:none}50%{transform:translateY(-10px)}}
@media (prefers-reduced-motion: reduce){ .sk-opt.hint,.sk-opt.no{animation:none} .sk-opt.hint{box-shadow:inset 0 0 0 5px #f5c02e} }`;

  // Saker i grupper; inom en grupp har sakerna olika former. Namn för rösten.
  const GROUPS = {
    djur: [['🦒', 'en giraff'], ['🐘', 'en elefant'], ['🐪', 'en kamel'], ['🐎', 'en häst'], ['🐄', 'en ko'], ['🐖', 'en gris'], ['🐇', 'en kanin'],
           ['🐢', 'en sköldpadda'], ['🐌', 'en snigel'], ['🦀', 'en krabba'], ['🐬', 'en delfin'], ['🦆', 'en anka'], ['🦉', 'en uggla'], ['🐧', 'en pingvin'], ['🦕', 'en dinosaurie'], ['🐿️', 'en ekorre']],
    fordon: [['🚗', 'en bil'], ['🚌', 'en buss'], ['🚚', 'en lastbil'], ['🚜', 'en traktor'], ['🚲', 'en cykel'], ['🛵', 'en moped'], ['✈️', 'ett flygplan'],
             ['🚁', 'en helikopter'], ['🚂', 'ett lok'], ['⛵', 'en segelbåt'], ['🚀', 'en raket'], ['🛴', 'en sparkcykel']],
    mat: [['🍎', 'ett äpple'], ['🍌', 'en banan'], ['🍐', 'ett päron'], ['🍇', 'vindruvor'], ['🍓', 'en jordgubbe'], ['🥕', 'en morot'], ['🍄', 'en svamp'],
          ['🌽', 'en majskolv'], ['🥦', 'en broccoli'], ['🍦', 'en glass'], ['🥨', 'en kringla'], ['🍉', 'en vattenmelon']],
    saker: [['☂️', 'ett paraply'], ['⏰', 'en väckarklocka'], ['🔑', 'en nyckel'], ['✂️', 'en sax'], ['🎸', 'en gitarr'], ['🎈', 'en ballong'], ['🏠', 'ett hus'],
            ['⛺', 'ett tält'], ['🌳', 'ett träd'], ['🌵', 'en kaktus'], ['⭐', 'en stjärna'], ['❤️', 'ett hjärta'], ['🌙', 'en måne'], ['🪁', 'en drake'], ['🔨', 'en hammare']]
  };
  const shuffle = a => { const b = a.slice(); for(let i = b.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big', N = big ? 4 : 3, ROUNDS = 8;
    if(!document.getElementById('sk-css')){ const s = document.createElement('style'); s.id = 'sk-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'sk';
    el.innerHTML = `<div class="sk-top"><div class="sk-title">Skuggspelet</div><div class="sk-dots" aria-hidden="true">${'<i></i>'.repeat(ROUNDS)}</div></div>
      <div class="sk-wall"><span class="sk-lamp" aria-hidden="true">🔦</span><span class="sk-shadow" role="img"></span></div>
      <div class="sk-q" aria-live="polite"></div>
      <div class="sk-opts" role="group" aria-label="Vilken sak hör till skuggan?" style="--n:${N}"></div>
      <div class="sk-end" role="dialog" aria-live="polite"><div class="sk-big">Du hittade alla skuggor! 🌟</div><button type="button">Spela igen</button></div>`;
    root.append(el);
    const $ = s => el.querySelector(s);
    const shadow = $('.sk-shadow'), q = $('.sk-q'), box = $('.sk-opts'), dots = [...el.querySelectorAll('.sk-dots i')], endEl = $('.sk-end');

    let ac = null;
    const actx = () => { if(!opts.sound) return null; try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume(); }catch(e){ return null; } return ac; };
    function tone(freqs, vol, type, gap){
      const a = actx(); if(!a) return;
      freqs.forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * (gap || 0.09);
        o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.25); });
    }
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };

    let round = 0, answer = null, opts3 = [], busy = false, hintT = null, used = new Set();
    function newRound(){
      busy = false; clearTimeout(hintT);
      let choices;
      if(big){
        const gk = shuffle(Object.keys(GROUPS))[0];
        choices = shuffle(GROUPS[gk].filter(x => !used.has(x[0]))).slice(0, N);
        if(choices.length < N) choices = shuffle(GROUPS[gk]).slice(0, N);
      }else{
        choices = shuffle(Object.keys(GROUPS)).slice(0, N).map(gk => shuffle(GROUPS[gk].filter(x => !used.has(x[0])))[0] || shuffle(GROUPS[gk])[0]);
      }
      answer = choices[Math.floor(Math.random() * N)]; used.add(answer[0]); opts3 = choices;
      const flip = big && Math.random() < 0.3;
      shadow.textContent = answer[0]; shadow.classList.remove('lit'); shadow.classList.toggle('flip', flip);
      shadow.setAttribute('aria-label', 'En skugga');
      q.textContent = flip ? 'Vems skugga är det? Den är spegelvänd!' : 'Vems skugga är det?';
      box.innerHTML = choices.map((c, i) => `<button type="button" class="sk-opt" data-i="${i}" aria-label="${c[1]}">${c[0]}</button>`).join('');
      box.querySelectorAll('.sk-opt').forEach(b => b.addEventListener('click', () => pick(b, choices[+b.dataset.i])));
      dots.forEach((d, i) => d.classList.toggle('on', i < round));
      later(() => speak(flip ? 'Vems skugga är det? Den är spegelvänd!' : 'Vems skugga är det?'), 300);
      hintT = later(() => { const i = choices.indexOf(answer), b = box.querySelector(`[data-i="${i}"]`); if(b && !busy) b.classList.add('hint'); }, big ? 15000 : 8000);
    }
    function pick(b, c){
      if(busy) return; actx();
      if(c !== answer){
        b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tone([330, 262], 0.06, 'triangle', 0.12);
        speak(`Det där är ${c[1]}. Titta på formen igen!`); return;
      }
      busy = true; clearTimeout(hintT); tone([659, 784, 1047], 0.09);
      // Saken flyger upp till skuggan och fyller den med färg.
      const r = b.getBoundingClientRect(), s = shadow.getBoundingClientRect(), fly = document.createElement('span');
      fly.className = 'sk-fly'; fly.textContent = c[0];
      const fs0 = parseFloat(getComputedStyle(b).fontSize), fs1 = parseFloat(getComputedStyle(shadow).fontSize);
      fly.style.fontSize = fs0 + 'px'; fly.style.left = (r.left + r.width / 2 - fs0 / 2) + 'px'; fly.style.top = (r.top + r.height / 2 - fs0 * 0.55) + 'px';
      el.append(fly); b.classList.add('gone');
      requestAnimationFrame(() => requestAnimationFrame(() => { fly.style.fontSize = fs1 + 'px'; fly.style.left = (s.left + s.width / 2 - fs1 / 2) + 'px'; fly.style.top = (s.top + s.height / 2 - fs1 * 0.55) + 'px'; }));
      later(() => { fly.remove(); shadow.classList.add('lit'); shadow.classList.remove('flip'); q.textContent = `Rätt! Det var ${c[1]}! 🌟`; speak(`Rätt! Det var ${c[1]}!`); }, 750);
      later(() => { round++; dots.forEach((d, i) => d.classList.toggle('on', i < round));
        if(round >= ROUNDS){ endEl.classList.add('on'); [523, 659, 784, 1047].forEach((f, i) => later(() => tone([f], 0.1), i * 110)); speak('Bra jobbat! Du hittade alla skuggor!'); if(typeof opts.onFinish === 'function') opts.onFinish(); }
        else newRound(); }, 2400);
    }
    endEl.querySelector('button').addEventListener('click', () => { endEl.classList.remove('on'); round = 0; used = new Set(); newRound(); });
    const onKey = e => { const n = parseInt(e.key, 10); if(n >= 1 && n <= N){ const b = box.querySelector(`[data-i="${n - 1}"]`); if(b) b.click(); } };
    window.addEventListener('keydown', onKey);
    newRound();

    return {
      stop(){ timers.forEach(clearTimeout); window.removeEventListener('keydown', onKey); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {answer: () => answer && answer[0], choices: () => opts3.map(c => c[0]), round: () => round, GROUPS}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'skuggspelet', title: 'Skuggspelet', icon: '👤',
    about: 'Vems skugga är det? Tryck på saken som hör till skuggan på väggen. Liten: tre saker av olika slag. Stor: fyra saker av samma slag, och ibland en spegelvänd skugga.',
    start
  });
})();

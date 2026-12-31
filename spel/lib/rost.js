/* Gemensam röstväljare för appen och alla spel: den bästa svenska rösten på enheten (först Premium, sedan
   Förbättrad, sist den vanliga; den enkla komprimerade bara om inget annat finns). En röst som valts i
   Bygg din saga (🗣️ Röst) sparas här och gäller sedan i hela appen på den enheten. */
(function(){
  const KEY = 'hlk-rost';
  const quality = v => { const n = ((v.name || '') + ' ' + (v.voiceURI || '')).toLowerCase(); return /premium/.test(n) ? 3 : /enhanced|förbättrad|forbattrad/.test(n) ? 2 : /compact|kompakt/.test(n) ? 0 : 1; };
  const voices = () => { try{ return speechSynthesis.getVoices().filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('sv')); }catch(e){ return []; } };
  const get = () => { try{ return localStorage.getItem(KEY) || ''; }catch(e){ return ''; } };
  function voice(){
    const list = voices(); if(!list.length) return null;
    const uri = get(), chosen = uri && list.find(v => v.voiceURI === uri); if(chosen) return chosen;
    return list.slice().sort((a, b) => quality(b) - quality(a) || (b.localService ? 1 : 0) - (a.localService ? 1 : 0))[0];
  }
  window.HLK_ROST = {voice, voices, quality, get, set: uri => { try{ localStorage.setItem(KEY, uri || ''); }catch(e){} }};
})();

/* Ljud på iPad.
   Hela appen använder EN riktig ljudkanal (AudioContext), som ägs av huvudsidan. Spelen körs i en ram (iframe)
   och lånar huvudsidans kanal i stället för att öppna egna; varje spel får bara en egen volymkontroll som kopplas
   bort när spelet stängs. Så öppnas aldrig nya kanaler när man byter spel, vilket Safari på iPad har svårt för.
   Hänger kanalen sig (tiden står still, eller den vägrar starta) byts den mot en ny vid nästa tryck.
   Ljudet spelas som "uppspelning" och hörs även när iPaden står på ljudlöst. */
(function(){
  const Orig = window.AudioContext || window.webkitAudioContext; if(!Orig || Orig.__hlk) return;
  let host = null;
  try{ if(window.parent && window.parent !== window && window.parent.HLK_AUDIO && window.parent.HLK_AUDIO.getReal) host = window.parent.HLK_AUDIO; }catch(e){ host = null; }
  if(!host){
    let real = null, stuck = false, lastT = -1, lastCheck = 0, silent = null;
    const make = () => { try{ if(real && real.state !== 'closed') real.close(); }catch(e){} real = new Orig(); stuck = false; lastT = -1; return real; };
    const getReal = () => (!real || real.state === 'closed') ? make() : real;
    // Kontroll efter ett tryck: startar kanalen inte, eller står tiden still fast den säger "running", är den trasig.
    const check = () => { const r = real; if(!r) return; const t0 = r.currentTime;
      setTimeout(() => { if(r !== real) return;
        if(r.state !== 'running' || r.currentTime === t0) stuck = true; }, 900); };
    const wake = () => {
      try{ if(navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; }catch(e){}
      try{ const r = stuck ? make() : getReal(); if(r.state !== 'running'){ const p = r.resume(); if(p && p.catch) p.catch(() => { stuck = true; }); }
        const now = Date.now(); if(now - lastCheck > 3000){ lastCheck = now; check(); } }catch(e){ stuck = true; }
      if(!navigator.audioSession && !silent){ try{
        silent = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');
        silent.setAttribute('playsinline', ''); const p = silent.play(); if(p && p.catch) p.catch(() => { silent = null; });
      }catch(e){ silent = null; } }
      try{ if(window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); }catch(e){}
    };
    // Gemensam förstärkning: spelens toner är svaga i sig. De höjs här, och en kompressor och en mjuk spärr
    // håller igen det som redan är starkt (till exempel Musik), så att det aldrig spricker.
    let slutFor = null, slutNod = null;
    const slut = () => { const r = getReal(); if(slutFor === r) return slutNod;
      try{ const g = r.createGain(), k = r.createDynamicsCompressor(), w = r.createWaveShaper(), n = 1024, c = new Float32Array(n);
        g.gain.value = 3; k.threshold.value = -12; k.knee.value = 8; k.ratio.value = 12; k.attack.value = .004; k.release.value = .16;
        for(let i = 0; i < n; i++){ const x = i / (n - 1) * 2 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < .7 ? a : .7 + .25 * Math.tanh((a - .7) / .25)); }
        w.curve = c; g.connect(k); k.connect(w); w.connect(r.destination); slutNod = g; }catch(e){ slutNod = r.destination; }
      slutFor = r; return slutNod; };
    const status = () => real ? {state: real.state, t: real.currentTime, stuck, rate: real.sampleRate} : {state: 'ingen', t: 0, stuck};
    host = {getReal, slut, wake, status, renew: make, real: () => real};
    window.HLK_AUDIO = host;
    try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){}
    const soft = () => { try{ if(real && real.state !== 'running' && real.state !== 'closed') real.resume(); }catch(e){} };
    document.addEventListener('visibilitychange', () => { if(!document.hidden) soft(); });
    window.addEventListener('pageshow', soft);
  } else {
    window.HLK_AUDIO = host;
  }
  // Varje "new AudioContext()" ger en låtsaskanal ovanpå den gemensamma. Den följer med om kanalen byts ut.
  const mine = [];
  function Shared(){
    let closed = false, outFor = null, out = null;
    const dest = () => { const r = host.getReal();
      if(outFor !== r){ try{ out && out.disconnect(); }catch(e){} out = r.createGain(); if(!closed) out.connect(host.slut ? host.slut() : r.destination); outFor = r; }
      return out; };
    const fake = {
      get destination(){ return dest(); },
      get state(){ return closed ? 'closed' : host.getReal().state; },
      close(){ if(!closed){ closed = true; try{ out && out.disconnect(); }catch(e){} } return Promise.resolve(); },
      suspend(){ return Promise.resolve(); },
      resume(){ if(closed) return Promise.resolve(); try{ host.wake(); }catch(e){} return Promise.resolve(); }
    };
    const self = {close: () => fake.close()}; mine.push(self);
    return new Proxy(host.getReal(), {
      get(t, k){ if(k in fake) return Object.getOwnPropertyDescriptor(fake, k).get ? fake[k] : fake[k].bind(fake);
        const r = host.getReal(); const v = r[k]; return typeof v === 'function' ? v.bind(r) : v; },
      set(t, k, v){ host.getReal()[k] = v; return true; }
    });
  }
  Shared.prototype = Orig.prototype; Shared.__hlk = true;
  window.AudioContext = Shared; if(window.webkitAudioContext) window.webkitAudioContext = Shared;
  ['pointerdown', 'touchend', 'keydown'].forEach(t => document.addEventListener(t, () => { try{ host.wake(); }catch(e){} }, {passive: true, capture: true}));
  // När ramen med ett spel laddas om eller stängs tystnar spelets ljud direkt.
  window.addEventListener('pagehide', () => { mine.forEach(m => m.close()); });
})();

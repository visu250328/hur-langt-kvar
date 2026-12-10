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

/* Ljudfix för iPad/iPhone (Safari):
   Safari på iPad blir tyst när en ljudkanal (AudioContext) stängs och en ny öppnas, vilket hände varje gång
   man bytte spel. Därför delar hela appen EN riktig ljudkanal som aldrig stängs. Varje spel får en egen
   "kanal" som i själva verket är en volymkontroll på den gemensamma; när spelet stänger sin kanal kopplas
   bara dess volymkontroll bort, så att spelets ljud tystnar men den gemensamma kanalen lever vidare.
   Dessutom: ljudet spelas som "uppspelning" (hörs även på ljudlöst), och den gemensamma kanalen väcks vid
   nästa tryck om Safari har pausat den (låst iPad, annan app, samtal). */
(function(){
  try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){}
  const Orig = window.AudioContext || window.webkitAudioContext; if(!Orig || Orig.__hlk) return;
  let real = null;
  const getReal = () => { if(!real || real.state === 'closed') real = new Orig(); return real; };
  function Shared(){
    const r = getReal(); let closed = false;
    const out = r.createGain(); out.connect(r.destination);
    const fake = {
      get destination(){ return out; },
      get state(){ return closed ? 'closed' : r.state; },
      close(){ if(!closed){ closed = true; try{ out.disconnect(); }catch(e){} } return Promise.resolve(); },
      suspend(){ return Promise.resolve(); },
      resume(){ return closed ? Promise.resolve() : r.resume(); }
    };
    return new Proxy(r, {
      get(t, k){ if(k in fake) return Object.getOwnPropertyDescriptor(fake, k).get ? fake[k] : fake[k].bind(fake);
        const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; },
      set(t, k, v){ t[k] = v; return true; }
    });
  }
  Shared.prototype = Orig.prototype; Shared.__hlk = true;
  window.AudioContext = Shared; if(window.webkitAudioContext) window.webkitAudioContext = Shared;
  window.HLK_AUDIO = {real: () => real};
  let silent = null;
  function wake(){
    try{ if(navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; }catch(e){}
    try{ const r = getReal(); if(r.state !== 'running') r.resume(); }catch(e){}
    // Äldre iPadOS saknar audioSession: en kort tyst ljudfil i ett audio-element slår på uppspelningsläget.
    if(!navigator.audioSession && !silent){ try{
      silent = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');
      silent.setAttribute('playsinline', ''); const p = silent.play(); if(p && p.catch) p.catch(() => { silent = null; });
    }catch(e){ silent = null; } }
    try{ if(window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); }catch(e){}
  }
  ['pointerdown', 'touchend', 'keydown'].forEach(t => document.addEventListener(t, wake, {passive: true, capture: true}));
  const soft = () => { try{ if(real && real.state !== 'running' && real.state !== 'closed') real.resume(); }catch(e){} };
  document.addEventListener('visibilitychange', () => { if(!document.hidden) soft(); });
  window.addEventListener('pageshow', soft);
})();

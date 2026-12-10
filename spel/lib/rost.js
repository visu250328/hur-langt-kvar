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
   1. Ljudet spelas som "uppspelning", så att det hörs även när iPaden står på ljudlöst (klockan i Kontrollcenter).
   2. Alla ljudkanaler som spelen skapar väcks igen vid nästa tryck om Safari har pausat dem
      ("suspended" eller "interrupted", till exempel efter att iPaden har låsts, en annan app har spelat
      ljud eller ett samtal har kommit). */
(function(){
  try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){}
  const Orig = window.AudioContext || window.webkitAudioContext; if(!Orig || Orig.__hlk) return;
  const live = new Set();
  function Wrapped(...a){ const c = new Orig(...a); live.add(c);
    try{ c.addEventListener('statechange', () => { if(c.state === 'closed') live.delete(c); }); }catch(e){}
    return c; }
  Wrapped.prototype = Orig.prototype; Wrapped.__hlk = true;
  window.AudioContext = Wrapped; if(window.webkitAudioContext) window.webkitAudioContext = Wrapped;
  let silent = null;
  function wake(){
    try{ if(navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; }catch(e){}
    live.forEach(c => { try{ if(c.state !== 'running' && c.state !== 'closed') c.resume(); }catch(e){} });
    // Äldre iPadOS saknar audioSession: en kort tyst ljudfil i ett audio-element slår på uppspelningsläget.
    if(!navigator.audioSession && !silent){ try{
      silent = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');
      silent.setAttribute('playsinline', ''); silent.loop = false; const p = silent.play(); if(p && p.catch) p.catch(() => { silent = null; });
    }catch(e){ silent = null; } }
    try{ if(window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); }catch(e){}
  }
  ['pointerdown', 'touchend', 'keydown'].forEach(t => document.addEventListener(t, wake, {passive: true, capture: true}));
  document.addEventListener('visibilitychange', () => { if(!document.hidden) live.forEach(c => { try{ if(c.state !== 'running' && c.state !== 'closed') c.resume(); }catch(e){} }); });
  window.addEventListener('pageshow', () => live.forEach(c => { try{ if(c.state !== 'running' && c.state !== 'closed') c.resume(); }catch(e){} }));
})();

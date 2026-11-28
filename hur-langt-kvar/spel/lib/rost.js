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

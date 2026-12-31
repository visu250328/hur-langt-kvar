/* Hitta felen – två tavlor bredvid varandra med några skillnader. Tryck där du ser en skillnad, i vilken tavla som
   helst. Åtta miljöer i 3D, renderade i förväg: varje bildark (bilder/hf-*.webp) har grundbilden överst och under den
   en lapp för varje möjligt fel, med rätt ljus och skugga. Liten nivå: 3 tydliga fel. Stor nivå: 5 fel, några små.
   Rätt tryck ringar in felet och blinkar mellan de två lägena, så att man ser vad som skiljer. När alla är hittade
   lagas bilden. Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const W = 1120, H = 1000;
  // [fil, namn, [[id, x, y, bredd, höjd, x i arket, y i arket, vänster, topp, höger, botten, synlig yta], …]]
  const SCENER = [["tradgard","Trädgården",[["blomma",759,807,104,99,855,1441,762,810,859,902,4838],["boll",355,820,102,119,637,1441,363,831,431,935,3927],["brev",168,678,89,76,397,1624,170,681,253,750,3405],["fagel",525,201,308,437,0,1002,527,204,633,278,3831],["gris",903,755,112,111,741,1441,906,758,1011,863,5567],["hus",187,407,326,355,310,1002,229,409,509,758,45680],["kanna",391,739,155,96,961,1441,394,741,510,831,4058],["korg",722,726,75,56,488,1624,726,729,792,778,1478],["kyckling",574,731,151,155,173,1441,577,734,721,882,9862],["moln",94,8,309,127,326,1441,97,10,399,131,22898],["sol",819,3,219,223,638,1002,826,22,1031,179,15329],["solros1",487,580,171,181,0,1441,490,583,580,678,5012],["solros2",571,598,83,83,312,1624,573,600,651,677,1878],["staket",60,714,83,92,0,1624,63,716,99,802,1285],["svamp1",102,839,115,86,85,1624,105,841,214,921,4945],["svamp2",198,888,108,84,202,1624,201,891,301,968,3661],["trad",760,434,224,184,859,1002,763,508,809,553,3296],["traktor",905,597,87,48,565,1624,908,600,989,642,1224]]],["strand","Stranden",[["bat",390,376,98,198,123,1002,393,382,484,570,7678],["boll",881,795,149,132,917,1002,884,798,1004,918,8485],["delfin",643,504,107,114,607,1344,674,509,727,553,1046],["fyr",894,262,121,340,0,1002,908,458,1005,514,10849],["glass",1023,678,97,139,818,1002,1025,681,1081,733,1286],["handduk",749,770,223,62,210,1469,753,783,819,828,3479],["hink",108,794,103,91,810,1344,111,797,207,881,4583],["katt",616,628,140,156,429,1002,619,632,700,780,7554],["krabba",584,836,199,121,297,1344,587,839,779,954,9483],["mas",530,236,121,84,0,1469,532,239,646,316,3749],["moln",540,9,295,123,0,1344,543,12,831,128,20820],["parasoll",658,514,245,139,571,1002,688,517,899,649,9529],["ring",133,668,107,114,498,1344,136,671,237,773,5576],["sjostjarna",174,895,125,84,915,1344,177,898,285,975,3628],["snacka",394,898,85,82,123,1469,397,901,476,976,1495],["sol",104,0,204,173,223,1002,111,0,300,166,12829],["spade",413,761,92,110,716,1344,416,763,471,867,1515]]],["rymden","Rymden",[["astro1",456,728,111,64,326,2148,459,731,563,788,1687],["astro2",735,610,189,214,0,1932,737,612,920,820,11531],["bil",850,632,213,129,384,1932,858,635,1059,757,8013],["flagga",643,624,118,80,135,2148,646,627,757,700,5824],["gron",100,782,113,113,874,1932,104,785,209,891,5630],["jorden",612,82,316,445,376,1002,615,85,734,208,11208],["komet",398,0,374,494,0,1002,402,0,514,75,2741],["kristall1",58,642,96,123,599,1932,61,646,150,761,4647],["kristall2",1066,747,54,113,818,1932,1069,750,1119,856,3255],["mans",343,843,133,101,0,2148,346,846,472,940,6279],["planet2",829,36,119,120,697,1932,832,39,944,153,8410],["raket",253,340,190,384,495,1498,291,343,391,437,9602],["ringplanet",133,102,493,432,0,1498,136,105,424,227,10189],["satellit",83,324,192,47,497,2148,86,328,154,367,3017],["sten",657,820,191,139,191,1932,660,823,844,955,15684],["stjarna1",547,210,271,383,687,1498,550,214,612,275,1421],["stjarna2",905,159,69,67,255,2148,908,162,970,222,1218],["ufo",825,294,56,48,439,2148,828,297,877,338,988]]],["havet","Havet",[["blackfisk",720,526,313,265,0,1536,723,529,1029,788,32040],["bubblor1",515,219,174,532,0,1002,532,301,600,397,4180],["bubblor2",41,219,238,480,176,1002,74,256,123,304,1975],["fisk1",639,158,153,108,439,1803,641,160,788,261,6393],["fisk2",387,357,197,354,416,1002,390,360,510,445,4899],["fisk3",59,480,250,297,735,1002,61,482,215,569,3765],["fisk4",913,347,118,346,615,1002,916,352,1012,420,2867],["kista",421,699,131,52,860,1803,427,702,545,741,1558],["korall1",99,577,187,176,657,1536,102,579,282,749,7450],["korall2",612,577,168,158,846,1536,615,580,776,731,5529],["krabba",690,796,193,118,110,1803,693,799,879,904,9831],["manet",923,109,108,149,0,1803,926,112,1027,254,6867],["sjostjarna",194,835,121,83,594,1803,197,838,312,914,3830],["skold",598,477,141,61,717,1803,600,480,736,534,4338],["snacka",519,859,132,110,305,1803,522,863,636,946,3976],["tang",1024,619,96,240,315,1536,1027,622,1119,850,7795],["ubat",174,110,242,213,413,1536,178,113,412,319,19099]]],["vinter","Vinterbyn",[["bollar",372,823,156,127,237,1300,403,875,490,943,1968],["fagel",440,191,106,77,0,1497,443,194,542,265,2866],["gran",555,334,77,74,108,1497,558,337,628,404,1619],["hare",961,702,159,205,734,1002,971,772,1061,902,2902],["hus1",139,444,277,296,0,1002,168,445,412,735,23391],["hus2",789,455,247,267,279,1002,792,458,1015,718,21369],["kalke",597,811,207,62,363,1497,599,814,799,869,5768],["lykta",1037,524,63,53,672,1497,1040,526,1096,573,1456],["moln",133,34,258,108,518,1300,136,37,388,139,15630],["morot",100,860,174,68,187,1497,102,862,239,914,2801],["paket1",469,697,104,93,873,1300,471,700,569,786,4077],["paket2",637,696,104,80,979,1300,640,699,715,772,2555],["pingvin",37,657,235,195,0,1300,41,667,139,846,10636],["rav",781,626,98,54,572,1497,784,628,875,676,2383],["skidor",90,563,204,213,528,1002,120,566,146,771,3138],["snogubbe",300,607,93,93,778,1300,303,609,389,696,2203],["sol",816,82,121,121,395,1300,820,85,933,199,8575]]],["bygget","Byggplatsen",[["arbetare1",205,630,124,88,525,1444,208,633,325,714,5045],["arbetare2",542,627,185,183,877,1002,546,629,719,806,14078],["fagel",617,192,221,302,0,1002,619,195,725,267,3255],["gravare",724,487,341,228,534,1002,726,490,1062,711,22595],["kona1",389,771,102,99,322,1444,395,773,483,864,2314],["kona2",629,792,99,123,684,1306,632,850,724,911,3551],["kona3",1059,749,61,101,259,1444,1062,751,1119,846,2675],["kran",403,341,106,61,651,1444,406,343,505,398,4047],["lastbil",742,509,268,126,314,1306,920,527,1005,632,4043],["moln",658,0,285,117,785,1306,661,1,939,113,19298],["skarra",317,847,165,104,92,1444,319,850,478,947,7163],["skylt",32,671,244,232,288,1002,35,673,163,899,7784],["spade",1035,785,83,133,229,1306,1038,787,1100,914,2373],["stege",706,503,63,238,223,1002,710,506,765,738,2747],["tegel",790,743,227,136,0,1306,793,746,971,841,10667],["tunna",35,707,98,125,584,1306,41,772,129,828,2955],["tunna2",0,741,90,116,0,1444,0,744,79,852,2970],["vagg",404,571,97,92,426,1444,407,574,494,659,4952]]],["kalaset","Kalaset",[["ball1",323,292,101,124,911,1002,325,294,421,412,6497],["ball2",392,244,171,276,148,1002,395,247,489,365,6239],["ball3",718,271,146,288,0,1002,720,274,816,392,6524],["boll",999,751,109,107,228,1292,1002,754,1104,854,4892],["fonster",234,308,49,49,1013,1292,237,310,280,353,858],["gast1",278,593,67,75,673,1292,280,596,341,664,1466],["gast2",746,564,149,229,321,1002,749,567,867,782,13009],["gast3",149,572,125,164,472,1002,151,575,203,646,1318],["gast4",896,657,96,98,339,1292,899,660,988,752,4130],["glas",639,611,60,83,501,1292,642,613,686,690,1371],["klocka",667,329,87,115,139,1292,670,331,746,428,4111],["lampa",492,131,136,64,875,1292,498,134,621,191,3372],["nalle",62,755,169,151,599,1002,64,764,205,901,8294],["paket1",353,780,139,129,770,1002,356,789,429,905,8184],["paket2",509,804,137,122,0,1292,512,807,624,922,7941],["tag",829,776,108,81,563,1292,832,779,933,853,4323],["tarta",524,538,63,67,742,1292,527,545,564,600,1056],["tavla",891,356,66,67,807,1292,894,359,954,420,1589],["vimpel",803,215,62,88,437,1292,806,218,856,271,984]]],["dino","Dinosaurierna",[["agg",525,716,156,127,736,1890,531,719,644,808,3505],["ben",873,877,151,77,677,2087,876,880,1020,951,4119],["blomma1",388,708,103,98,351,2087,391,712,488,803,4700],["blomma2",462,751,140,135,594,1890,465,754,547,843,5447],["fisk",77,757,163,103,186,2087,80,760,196,837,4254],["fjaril",554,327,295,392,405,1002,558,330,693,424,8863],["flygodla1",561,108,184,115,0,2087,566,112,741,219,7063],["flygodla2",253,57,403,543,0,1002,255,59,398,146,4306],["langhals",131,413,400,341,0,1547,134,416,527,749,41460],["larv",496,876,219,80,456,2087,644,879,711,952,6426],["liten",638,722,192,172,205,1890,641,725,825,890,10272],["ormbunke",927,747,193,140,399,1890,930,752,1119,871,9731],["palm",0,424,401,374,702,1002,0,427,286,775,33065],["sol",121,0,203,195,0,1890,127,0,286,187,13390],["sten",383,682,175,121,894,1890,385,685,552,786,5242],["trex",701,460,419,303,402,1547,704,463,1119,759,35116],["vulkan",793,34,184,241,823,1547,795,37,973,272,23974]]]];
  const LATT = 3400;   // så stor yta (bildpunkter) krävs för liten nivå
  const CSS = `
.hf{height:100%;display:flex;flex-direction:column;gap:10px;padding:12px 14px 14px;box-sizing:border-box;color:#3b2611;font-family:inherit;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;background:repeating-linear-gradient(90deg,#f7e3bf 0 46px,#f3dab0 46px 92px)}
.hf-top{display:flex;align-items:center;gap:10px;min-height:48px;flex-wrap:wrap}
.hf-title{font-size:1.6rem;font-weight:800;line-height:1.05;margin-right:auto}.hf-title small{display:block;font-size:1rem;font-weight:700;opacity:.75}
.hf-count{display:flex;gap:4px}.hf-count svg{width:42px;height:42px;display:block;transition:transform .3s}.hf-count .pa{animation:hf-pop .5s ease-out}
.hf-btn{border:0;border-radius:999px;background:#fff;color:inherit;font:inherit;font-weight:800;padding:9px 16px;cursor:pointer;box-shadow:0 3px 0 #c9a873}.hf-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #c9a873}
.hf-pics{flex:1;min-height:0;display:flex;gap:16px;align-items:center;justify-content:center}.hf-pics.port{flex-direction:column}
.hf-pic{position:relative;flex:none;border-radius:10px;touch-action:manipulation;cursor:pointer;background:#cfe6f5;box-shadow:0 0 0 3px #7a4a20,0 0 0 11px #b9793f,0 0 0 13px #8d5729,0 14px 22px 8px rgba(90,55,20,.35);animation:hf-hang .5s ease-out}
.hf-pic canvas,.hf-pic svg.m{position:absolute;inset:0;width:100%;height:100%;border-radius:8px;display:block}.hf-pic svg.m{overflow:visible;pointer-events:none}
.hf-pic.skak{animation:hf-skak .35s}
.hf-ring{fill:none;stroke:#ffcf2e;stroke-width:11;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:hf-rita .55s ease-out forwards}.hf-ring.u{stroke:#7a3d00;stroke-width:17;opacity:.75}
.hf-miss{fill:none;stroke:#fff;stroke-width:9;animation:hf-miss .7s ease-out forwards}
.hf-hint{fill:url(#hfg);animation:hf-puls 1.5s ease-in-out infinite}.hf-lupp{animation:hf-lupp 3.2s ease-in-out infinite}
.hf-gnista{position:absolute;width:14px;height:14px;margin:-7px;pointer-events:none;z-index:4;background:var(--c);clip-path:polygon(50% 0,62% 36%,100% 38%,69% 60%,80% 98%,50% 75%,20% 98%,31% 60%,0 38%,38% 36%);animation:hf-gn .8s ease-out forwards}
.hf-flyg{position:absolute;z-index:6;width:44px;height:44px;margin:-22px;pointer-events:none;transition:transform .7s cubic-bezier(.5,-.2,.6,1)}
.hf-konf{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;z-index:7;pointer-events:none;animation:hf-konf var(--t) linear var(--d) forwards}
.hf-end{position:absolute;inset:0;display:none;align-items:center;justify-content:center;z-index:8;pointer-events:none}.hf-end.on{display:flex}
.hf-ruta{pointer-events:auto;background:#fffaf0;border-radius:28px;padding:20px 34px 24px;text-align:center;box-shadow:0 0 0 6px #ffcf2e,0 18px 50px rgba(70,40,10,.45);animation:hf-pop .5s ease-out}
.hf-ruta .st{display:flex;justify-content:center;gap:4px;margin-bottom:6px}.hf-ruta .st svg{width:clamp(40px,8vmin,64px);height:auto}.hf-ruta .big{font-size:clamp(1.7rem,5.6vmin,2.8rem);font-weight:800}.hf-ruta .li{font-weight:700;margin:2px 0 14px}
.hf-ruta button{border:0;background:#F2B33D;color:#2B1E00;font:inherit;font-size:1.25rem;font-weight:800;border-radius:18px;padding:12px 28px;cursor:pointer;box-shadow:0 4px 0 #c98716}
.hf-vanta{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font-weight:800;padding:10px}
.hf button:focus-visible{outline:3px solid #2F6FD6;outline-offset:3px}
@keyframes hf-hang{0%{transform:rotate(-2.5deg) translateY(-14px);opacity:0}60%{transform:rotate(1deg)}100%{transform:none}}
@keyframes hf-skak{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes hf-rita{to{stroke-dashoffset:0}}
@keyframes hf-miss{0%{opacity:.95;transform:scale(.4)}100%{opacity:0;transform:scale(1.5)}}@keyframes hf-puls{50%{opacity:.45}}
@keyframes hf-pop{0%{transform:scale(.3)}60%{transform:scale(1.18)}100%{transform:none}}
@keyframes hf-lupp{0%,100%{transform:translate(-26px,14px)}25%{transform:translate(22px,-18px)}50%{transform:translate(30px,20px)}75%{transform:translate(-20px,-20px)}}
@keyframes hf-gn{from{transform:scale(.4)}to{transform:translate(var(--x),var(--y)) scale(1.5) rotate(200deg);opacity:0}}
@keyframes hf-konf{to{transform:translate(var(--x),108vh) rotate(var(--r))}}
@media (max-width:560px){.hf-btn span{display:none}.hf-top{gap:6px;flex-wrap:nowrap}.hf-title{white-space:nowrap}.hf{padding:8px 10px 10px}.hf-title{font-size:1.2rem}.hf-count{gap:1px}.hf-count svg{width:min(28px,6.6vw);height:min(28px,6.6vw)}.hf-btn{padding:7px 10px;font-size:.85rem;white-space:nowrap}.hf-pic{box-shadow:0 0 0 2px #7a4a20,0 0 0 7px #b9793f,0 0 0 8px #8d5729,0 8px 14px 4px rgba(90,55,20,.35)}}
@media (max-height:480px){.hf-top{min-height:36px}.hf-title{font-size:1.15rem}.hf-title small{display:inline;margin-left:8px}.hf-count svg{width:30px;height:30px}.hf-btn{padding:5px 12px}}
@media (prefers-reduced-motion:reduce){.hf-pic,.hf-lupp,.hf-hint{animation:none}.hf-konf,.hf-gnista{display:none}}`;
  const SP = 'M32 5l8 17 19 2.6-14 13 3.6 18.6L32 47l-16.600 9.200L19 37.600 5 24.600 24 22z';
  const stj = pa => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${SP}" fill="${pa ? '#ffc62e' : '#e6d2ab'}" stroke="${pa ? '#b3700a' : '#c2a878'}" stroke-width="4" stroke-linejoin="round"/>${pa ? '<path d="M30 13l-5.500 12.500-12 2" fill="none" stroke="#fff3b8" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>' : ''}</svg>`;
  const arkCache = {};
  // I spellabbet på en enda sida ligger bilderna inbakade (HLK_BILDER); annars i mappen bilder.
  function hamta(fil){ return arkCache[fil] = arkCache[fil] || new Promise((ok, fel) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => { delete arkCache[fil]; fel(new Error(fil)); }; i.src = (window.HLK_BILDER && window.HLK_BILDER['hf-' + fil]) || 'bilder/hf-' + fil + '.webp'; }); }

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small', N = level === 'big' ? 5 : 3, store = opts.storage || {get(){ return null; }, set(){}};
    let sc = parseInt(store.get('bild-' + level) || '0', 10) || 0;
    const save = () => { try{ store.set('bild-' + level, String(sc)); }catch(e){} };
    if(!document.getElementById('hf-css')){ const s = document.createElement('style'); s.id = 'hf-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'hf';
    el.innerHTML = `<div class="hf-top"><div class="hf-title">Hitta felen<small></small></div><div class="hf-count" role="img" aria-live="polite"></div><button type="button" class="hf-btn" data-a="tips">💡<span> Tips</span></button><button type="button" class="hf-btn" data-a="new">Ny bild</button></div>
      <div class="hf-pics">${[0, 1].map(() => `<div class="hf-pic" role="img"><canvas></canvas><svg class="m" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="hfg"><stop offset="0" stop-color="#ffe45c" stop-opacity=".0"/><stop offset=".62" stop-color="#ffe45c" stop-opacity=".30"/><stop offset=".86" stop-color="#ffd21f" stop-opacity=".85"/><stop offset="1" stop-color="#ffd21f" stop-opacity="0"/></radialGradient></defs><g class="hj"></g><g class="marks"></g></svg></div>`).join('')}</div>
      <div class="hf-end" role="dialog" aria-live="polite"><div class="hf-ruta"><div class="st"></div><div class="big">Du hittade alla!</div><div class="li">Nu är bilderna likadana.</div><button type="button">Nästa bild</button></div></div>`;
    root.append(el);
    const q = s => el.querySelector(s), picsEl = q('.hf-pics'), pics = [...el.querySelectorAll('.hf-pic')], cvs = pics.map(p => p.querySelector('canvas')), countEl = q('.hf-count'), endEl = q('.hf-end');

    let ac = null, stoppad = false; const T = new Set(), sen = (f, ms) => { const t = setTimeout(() => { T.delete(t); if(!stoppad) f(); }, ms); T.add(t); return t; };
    function tone(freqs, vol, type, gap){
      if(!opts.sound) return;
      try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        freqs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (gap || 0.08);
          o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.3); }); }catch(e){}
    }
    function say(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }

    let S = null, ark = null, diffs = [], found = new Set(), hintTimer = 0, done = false, klar = false, sida = 1, nr = 0; const forra = {};
    const nasta = () => SCENER[(sc + 1) % SCENER.length][0];
    // Välj fel slumpvis: lapparna får inte överlappa, och fel som var med förra gången väljs sist.
    function valj(){
      const gl = forra[S[0]] || [], P = S[2].map(a => ({id: a[0], x: a[1], y: a[2], w: a[3], h: a[4], sx: a[5], sy: a[6], cx: (a[7] + a[9]) / 2, cy: (a[8] + a[10]) / 2, rx: (a[9] - a[7]) / 2, ry: (a[10] - a[8]) / 2, yta: a[11], o: Math.random() + (gl.includes(a[0]) ? 1 : 0)})).sort((a, b) => a.o - b.o);
      const krock = (a, b) => (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) || (Math.abs(a.cx - b.cx) < a.rx + b.rx + 26 && Math.abs(a.cy - b.cy) < a.ry + b.ry + 26), ut = [];
      const ta = (L, n) => { for(const d of L){ if(ut.length >= n) break; if(!ut.includes(d) && ut.every(e => !krock(d, e))) ut.push(d); } };
      if(level === 'big'){ ta(P.filter(d => d.yta < LATT), 2); ta(P, N); } else ta(P.filter(d => d.yta >= LATT), N);
      ta(P.slice().sort((a, b) => b.yta < a.yta ? -1 : 1).reverse(), N); forra[S[0]] = ut.map(d => d.id); return ut;
    }
    function load(){
      T.forEach(clearTimeout); T.clear(); endEl.classList.remove('on'); el.querySelectorAll('.hf-konf,.hf-gnista,.hf-flyg,.hf-vanta').forEach(e => e.remove());
      const min = ++nr; S = SCENER[sc % SCENER.length]; done = klar = false; found = new Set(); diffs = valj(); sida = Math.random() < .5 ? 0 : 1;
      q('.hf-title small').textContent = S[1]; pics.forEach((p, k) => { p.querySelector('.marks').innerHTML = p.querySelector('.hj').innerHTML = ''; p.setAttribute('aria-label', `${S[1]}, bild ${k + 1}`); });
      paintCount(); ark = null; layout();
      return hamta(S[0]).then(i => { if(stoppad || min !== nr) return; ark = i; klar = true; rita(); pics.forEach(p => { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }); idle(); hamta(nasta()).catch(() => {}); })
        .catch(() => { if(stoppad || min !== nr) return; const v = document.createElement('div'); v.className = 'hf-vanta'; v.textContent = 'Bilden kunde inte hämtas. Tryck på Ny bild.'; pics[0].append(v); });
    }
    let blink = null;   // blink: {d, a} = lappens synlighet just nu
    function rita(){
      cvs.forEach((c, k) => { const x = c.getContext('2d'); if(!ark || !c.width) return; const s = c.width / W; x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(ark, 0, 0, W, H, 0, 0, c.width, c.height); if(k !== sida) return;
        diffs.forEach(d => { const a = lagning != null ? lagning : blink && blink.d === d ? blink.a : 1; if(a <= 0) return; x.globalAlpha = a; x.drawImage(ark, d.sx, d.sy, d.w, d.h, d.x * s, d.y * s, d.w * s, d.h * s); x.globalAlpha = 1; }); });
    }
    let lagning = null;
    function paintCount(ny){ countEl.innerHTML = diffs.map((d, i) => stj(i < found.size)).join(''); if(ny && countEl.children[found.size - 1]) countEl.children[found.size - 1].classList.add('pa'); countEl.setAttribute('aria-label', `${found.size} av ${diffs.length} hittade`); }
    const NS = 'http://www.w3.org/2000/svg', ny = (n, a) => { const e = document.createElementNS(NS, n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    function ringa(d){ pics.forEach(p => { const g = p.querySelector('.marks'), a = {cx: d.cx, cy: d.cy, rx: Math.max(38, d.rx * 1.12 + 16), ry: Math.max(38, d.ry * 1.12 + 16), pathLength: 1, transform: `rotate(-90 ${d.cx} ${d.cy})`}; const r = a.rx; a.rx = a.ry; a.ry = r; g.append(ny('ellipse', {class: 'hf-ring u', ...a}), ny('ellipse', {class: 'hf-ring', ...a})); }); }
    function plats(k, d){ const a = pics[k].getBoundingClientRect(), b = el.getBoundingClientRect(); return [a.left - b.left + d.cx / W * a.width, a.top - b.top + d.cy / H * a.height]; }
    function fira(d){
      const F = ['#ffc62e', '#ff78ad', '#2f7fe8', '#35b04a', '#ffffff'];
      [0, 1].forEach(k => { const [x, y] = plats(k, d); for(let i = 0; i < 14; i++){ const s = document.createElement('div'), v = i / 14 * 6.283, l = 46 + Math.random() * 50; s.className = 'hf-gnista'; s.style.cssText = `left:${x}px;top:${y}px;--c:${F[i % 5]};--x:${(Math.cos(v) * l).toFixed(0)}px;--y:${(Math.sin(v) * l).toFixed(0)}px`; el.append(s); sen(() => s.remove(), 850); } });
      const n = found.size, mal = countEl.children[n - 1].getBoundingClientRect(), b = el.getBoundingClientRect(), [x, y] = plats(sida, d), s = document.createElement('div'); s.className = 'hf-flyg'; s.innerHTML = stj(true); s.style.left = x + 'px'; s.style.top = y + 'px'; el.append(s); void s.offsetWidth; s.style.transform = `translate(${mal.left - b.left + mal.width / 2 - x}px,${mal.top - b.top + mal.height / 2 - y}px)`; sen(() => { s.remove(); paintCount(true); }, 720);
    }
    // Växla mellan de två lägena några gånger, så att barnet ser vad som skiljer.
    function blinka(d, slut){ let i = 0; const steg = () => { blink = {d, a: i % 2 ? 1 : 0}; rita(); if(++i < 6) sen(steg, 260); else { blink = null; rita(); if(slut) slut(); } }; sen(steg, 420); }
    function tap(e){
      if(done || !klar) return; e.preventDefault();
      const p = e.currentTarget, b = p.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * H, m = 24 / b.width * W;
      const hit = diffs.filter(d => !found.has(d.id)).map(d => [d, Math.hypot((x - d.cx) / (Math.max(18, d.rx) + m), (y - d.cy) / (Math.max(18, d.ry) + m))]).filter(a => a[1] <= 1.08).sort((a, b2) => a[1] - b2[1])[0];
      if(hit){
        const d = hit[0]; found.add(d.id); slackHint(); ringa(d); fira(d); tone([659 + found.size * 60, 880 + found.size * 60, 1175 + found.size * 60], 0.09, 'triangle', .07);
        if(found.size === diffs.length){ done = true; clearTimeout(hintTimer); blinka(d, win); } else { blinka(d); idle(); }
      }else if(!diffs.some(d => found.has(d.id) && Math.hypot((x - d.cx) / (d.rx + m), (y - d.cy) / (d.ry + m)) < 1)){
        const c = ny('circle', {class: 'hf-miss', cx: x, cy: y, r: 34, style: `transform-origin:${x}px ${y}px`}); p.querySelector('.marks').append(c); sen(() => c.remove(), 700); p.classList.remove('skak'); void p.offsetWidth; p.classList.add('skak'); sen(() => p.classList.remove('skak'), 380); tone([220], 0.05, 'triangle'); }
    }
    function win(){
      const t0 = performance.now(); const laga = () => { if(stoppad || !done) return; lagning = Math.max(0, 1 - (performance.now() - t0) / 900); rita(); if(lagning > 0) requestAnimationFrame(laga); }; laga();
      pics.forEach(p => { p.querySelector('.marks').innerHTML = ''; });
      [523, 659, 784, 1047].forEach((f, i) => sen(() => tone([f, f * 1.5], 0.08), i * 120)); say('Du hittade alla! Nu är bilderna likadana.'); sc++; save();
      const F = ['#ee4035', '#ffc62e', '#35b04a', '#2f7fe8', '#ff78ad', '#955be0']; for(let i = 0; i < 70; i++){ const k = document.createElement('div'); k.className = 'hf-konf'; k.style.cssText = `left:${Math.random() * 100}%;background:${F[i % 6]};--t:${(2.4 + Math.random() * 2).toFixed(2)}s;--d:${(Math.random() * 1.2).toFixed(2)}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 1400 - 700).toFixed(0)}deg`; el.append(k); sen(() => k.remove(), 6000); }
      q('.hf-ruta .st').innerHTML = diffs.map(() => stj(true)).join(''); sen(() => endEl.classList.add('on'), 1300);
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }
    function slackHint(){ el.querySelectorAll('.hj').forEach(g => { g.innerHTML = ''; }); }
    function hint(){
      const d = diffs.find(a => !found.has(a.id)); if(!d || done || !klar) return; slackHint(); const r = Math.max(d.rx, d.ry) + 95, x = d.cx + Math.random() * 60 - 30, y = d.cy + Math.random() * 60 - 30;
      pics.forEach(p => { const g = p.querySelector('.hj'); g.append(ny('circle', {class: 'hf-hint', cx: x, cy: y, r})); const l = ny('g', {class: 'hf-lupp'}); l.innerHTML = `<g transform="translate(${x + 20} ${y + 20})"><path d="M34 34L84 84" stroke="#7a3d00" stroke-width="30" stroke-linecap="round"/><path d="M40 40L82 82" stroke="#f58a2c" stroke-width="19" stroke-linecap="round"/><circle r="50" fill="#d8f2ff" fill-opacity=".25" stroke="#7a3d00" stroke-width="20"/><circle r="50" fill="none" stroke="#ffc62e" stroke-width="10"/><path d="M-30-14A33 33 0 0 1-8-32" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`; g.append(l); });
    }
    function idle(){ clearTimeout(hintTimer); T.delete(hintTimer); hintTimer = sen(hint, level === 'big' ? 30000 : 16000); }
    function layout(){
      const w0 = picsEl.clientWidth, h0 = picsEl.clientHeight; if(!w0 || !h0) return; const r = W / H, kant = w0 < 560 ? 8 : 13, gap = kant * 2 + (w0 < 560 ? 4 : 10);
      const bredvid = Math.min((w0 - gap - 2 * kant) / 2, (h0 - 2 * kant - 4) * r), under = Math.min(w0 - 2 * kant, (h0 - gap - 2 * kant - 4) / 2 * r), port = under > bredvid; picsEl.classList.toggle('port', port); picsEl.style.gap = gap + 'px';
      const w = Math.max(60, Math.floor(port ? under : bredvid)), h = Math.floor(w / r), dpr = Math.min(2, window.devicePixelRatio || 1);
      pics.forEach((p, k) => { p.style.width = w + 'px'; p.style.height = h + 'px'; const cw = Math.min(W, Math.round(w * dpr)), ch = Math.round(cw / r); if(cvs[k].width !== cw){ cvs[k].width = cw; cvs[k].height = ch; } }); rita();
    }
    pics.forEach(p => p.addEventListener('pointerdown', tap));
    const borja = () => { lagning = null; blink = null; return load(); };
    q('[data-a="new"]').addEventListener('click', () => { sc++; save(); borja(); });
    q('[data-a="tips"]').addEventListener('click', () => { hint(); tone([784, 988], .06); });
    endEl.querySelector('button').addEventListener('click', borja);
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(picsEl);
    borja();

    return {
      stop(){ stoppad = true; nr++; T.forEach(clearTimeout); T.clear(); if(ro) ro.disconnect(); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {diffs: () => diffs.map(d => ({id: d.id, x: d.cx, y: d.cy, yta: d.yta})), found: () => found.size, done: () => done, klar: () => klar, sida: () => sida, scene: () => S[1], antal: SCENER.length, load: borja, setScene: i => { sc = i; return borja(); }, hint}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'hittafelen', title: 'Hitta felen', icon: '🔍',
    about: 'Två tavlor som ser likadana ut – men inte riktigt. Tryck där du ser en skillnad. Liten: 3 tydliga fel. Stor: 5 fel, några små. Åtta miljöer i 3D: trädgården, stranden, rymden, havet, vinterbyn, byggplatsen, kalaset och dinosaurierna.',
    start
  });
})();

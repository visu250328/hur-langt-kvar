/* Familjens frågesport. Laddas efter appens huvudskript och använder dess variabler (trip, active, gset, map …).
   Frågor: egna (fragor.js), landskapens blommor och djur, och automatiska som byggs av fakta från Wikidata om platser
   längs resans väg. Fakta hämtas när det finns nät och sparas med resan, så att frågorna fungerar utan nät.
   Allt om en resas frågesport ligger i T.quiz och försvinner med resan. På/av och intervall ligger i gset. */
(function(){
  if(gset.quiz == null) gset.quiz = false;
  if(![10, 15, 30].includes(gset.quizMin)) gset.quizMin = 15;
  const F = {ark: 'tel-figurer2', x: 0, y: 720, l: {vink: [1, 141, 482, 579, 537, 2164], blink: [193, 247, 267, 166, 0, 2751], m2: [276, 386, 118, 140, 642, 2751], m1: [277, 386, 91, 103, 422, 2919]}};
  const css = document.createElement('style'); css.textContent = `
.fq{position:fixed;inset:0;z-index:7;display:grid;grid-template-columns:minmax(200px,31%) 1fr;grid-template-rows:auto 1fr;gap:0 26px;padding:calc(14px + env(safe-area-inset-top,0px)) 26px calc(18px + env(safe-area-inset-bottom,0px));color:#fff;background:radial-gradient(ellipse at 18% 60%,#ffb54a55,#0000 46%),repeating-conic-gradient(from 0deg at 18% 62%,#ffffff0d 0 9deg,#0000 9deg 18deg),linear-gradient(160deg,#3b3fb5,#5a2a9d 55%,#331a68);animation:fqin .35s ease-out;overflow:hidden auto}
.fq[hidden],.fqpill[hidden]{display:none}.fq *{box-sizing:border-box}.fq button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fqtopp{grid-column:1/3;display:flex;align-items:center;gap:14px;font-weight:800;font-size:clamp(1rem,2.2vmin,1.4rem);min-height:46px}.fqtopp .pl{background:#ffffff22;border-radius:99px;padding:7px 16px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fqtopp .po{margin-left:auto;background:linear-gradient(#ffd95a,#ffb01f);color:#3c2500;border-radius:99px;padding:7px 17px;box-shadow:0 3px 0 #b97400;white-space:nowrap}.fqtopp .sen{background:#ffffff26;color:#fff;border:0;border-radius:99px;padding:9px 16px;font-weight:800;white-space:nowrap}
.fqugg{align-self:center;justify-self:center;position:relative;width:min(100%,58vh)}.fqugg canvas{display:block;width:100%;border-radius:34px;border:8px solid #ffcf4d;box-shadow:inset 0 0 0 2px #fff,0 5px 0 #b97400,0 18px 34px #1206339c;background:#7a4a26}
.fqugg .skylt{position:absolute;left:8%;right:8%;bottom:-16px;text-align:center;font-weight:800;color:#3c2500;background:linear-gradient(#ffe48a,#ffbb2e);border-radius:14px;padding:7px;box-shadow:0 4px 0 #b97400;font-size:clamp(.85rem,2vmin,1.15rem)}
.fqh{align-self:center;display:flex;flex-direction:column;gap:clamp(10px,2.2vh,20px);min-width:0;padding:8px 0}
.fqf{background:#fff;color:#241a4d;border-radius:26px;padding:clamp(14px,2.8vh,26px) 74px clamp(14px,2.8vh,26px) 24px;font-weight:800;font-size:clamp(1.15rem,3.6vmin,2.1rem);line-height:1.22;box-shadow:0 6px 0 #cfc6ea,0 14px 26px #1206335c;position:relative}.fqf .lj{position:absolute;right:14px;top:50%;margin-top:-25px;width:50px;height:50px;border-radius:50%;border:0;background:#4b50cf;font-size:1.35rem;box-shadow:0 3px 0 #2c2f8a}
.fqs{display:grid;grid-template-columns:1fr 1fr;gap:clamp(9px,1.8vh,16px)}.fqs button{display:flex;align-items:center;gap:14px;text-align:left;min-height:clamp(58px,11.5vh,104px);padding:10px 16px;border:0;border-radius:22px;color:#fff;font-weight:800;font-size:clamp(1.02rem,2.9vmin,1.65rem);line-height:1.15;background:linear-gradient(var(--a),var(--b));box-shadow:inset 0 3px 3px #ffffff66,0 6px 0 var(--c),0 12px 18px #12063355;transition:transform .12s,opacity .3s,filter .3s;text-shadow:0 1px 2px #0005}
.fqs button:active{transform:translateY(4px)}.fqs b{flex:none;width:1.75em;height:1.75em;border-radius:50%;background:#ffffffe6;color:var(--c);display:grid;place-items:center;text-shadow:none}.fqs .lys{outline:5px solid #ffd95a;outline-offset:3px;transform:scale(1.02)}
.fqs.svarad button{cursor:default}.fqs.svarad button:not(.ratt):not(.fel){opacity:.35;filter:saturate(.5)}.fqs .ratt{--a:#59d46f!important;--b:#249b40!important;--c:#176b2b!important;animation:fqhopp .55s}.fqs .fel{--a:#a4a7b8!important;--b:#74788c!important;--c:#4a4d5e!important}.fqs .ratt b::after{content:"✓"}.fqs .fel b::after{content:"✗"}.fqs .ratt b i,.fqs .fel b i{display:none}.fqs i{font-style:normal}
.fqx{background:#ffffff1f;border:2px solid #ffffff3d;border-radius:22px;padding:14px 20px;font-weight:700;font-size:clamp(1rem,2.6vmin,1.45rem);line-height:1.32;display:flex;align-items:center;gap:18px;animation:fqupp .35s}.fqx p{margin:0;flex:1}.fqx strong{display:block;font-size:1.2em;color:#ffe07a}.fqx button{border:0;border-radius:18px;padding:14px 26px;font-weight:800;background:linear-gradient(#ffe07a,#ffb01f);color:#3c2500;box-shadow:0 5px 0 #b97400}
.fqpill{position:fixed;z-index:7;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);border:0;border-radius:99px;padding:10px 20px;font:inherit;font-weight:800;font-size:1.05rem;color:#3c2500;background:linear-gradient(#ffe07a,#ffb01f);box-shadow:0 4px 0 #b97400,0 8px 18px #0005;cursor:pointer;animation:fqgung 2.4s ease-in-out infinite;white-space:nowrap}
.fqsmul{position:absolute;width:12px;height:16px;border-radius:3px;pointer-events:none;animation:fqsmul 1.5s ease-in forwards}.fqpin{width:34px;height:34px;border-radius:50% 50% 50% 6px;transform:rotate(-45deg);display:grid;place-items:center;background:#249b40;border:3px solid #fff;box-shadow:0 3px 6px #0006}.fqpin.miss{background:#74788c}.fqpin span{transform:rotate(45deg);font-size:15px;line-height:1}
@media (max-width:760px) and (orientation:portrait),(orientation:portrait){.fq{grid-template-columns:1fr;grid-template-rows:auto auto 1fr;padding-left:14px;padding-right:14px;gap:8px}.fqtopp{grid-column:1;flex-wrap:wrap;gap:8px}.fqugg{width:min(64%,31vh)}.fqh{align-self:start;padding-top:22px}.fqx{flex-direction:column;align-items:stretch;gap:10px}}
@media (max-width:600px){.fqpill{left:auto;right:8px;transform:none;animation:none;padding:8px 13px}.fqpill i{display:none}.fqf{padding-left:16px;padding-right:64px}.fqs button{padding:9px 10px;gap:9px}.fqtopp .pl{order:3;max-width:100%}}
@media (max-height:480px) and (orientation:landscape){.fq{grid-template-columns:22% 1fr;padding-top:6px;padding-bottom:8px;gap:0 14px}.fqugg canvas{border-width:4px;border-radius:18px}.fqugg .skylt{display:none}.fqtopp{min-height:36px;font-size:.92rem}.fqtopp>*{padding-top:4px!important;padding-bottom:4px!important}.fqh{gap:7px;padding:2px 0}.fqf{padding:8px 60px 8px 14px;font-size:1.05rem;border-radius:16px}.fqf .lj{width:40px;height:40px;margin-top:-20px}.fqs{gap:7px}.fqs button{min-height:44px;padding:5px 12px;font-size:.98rem;border-radius:14px}.fqx{padding:7px 14px;font-size:.92rem}.fqx button{padding:9px 18px}}
@keyframes fqin{from{opacity:0;transform:scale(1.04)}}@keyframes fqupp{from{opacity:0;transform:translateY(18px)}}@keyframes fqhopp{40%{transform:scale(1.07)}}@keyframes fqgung{50%{transform:translateX(-50%) scale(1.05)}}@keyframes fqsmul{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
@media (prefers-reduced-motion:reduce){.fq,.fqpill,.fqs .ratt{animation:none}.fqsmul{display:none}}`;
  document.head.append(css);

  const ov = document.createElement('div'); ov.className = 'fq'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Frågesport'); document.body.append(ov);
  const pill = document.createElement('button'); pill.type = 'button'; pill.className = 'fqpill'; pill.hidden = true; pill.innerHTML = '🦉 Fråga<i style="font-style:normal">n väntar</i>!'; pill.setAttribute('aria-label', 'En fråga väntar'); document.body.append(pill);
  // Vuxenpanelen
  const box = document.createElement('div'); box.id = 'quizBox'; box.innerHTML = `<div id="quizMer"><span class="sub">Frågesporten (från cirka 10 år)</span><div class="seg" id="quizMin" role="group" aria-label="Hur ofta"><button type="button" data-v="10">Var 10:e min</button><button type="button" data-v="15">Var 15:e min</button><button type="button" data-v="30">Var 30:e min</button></div>
    <button type="button" class="end" id="quizNu">🦉 Ställ en fråga nu</button></div><p class="status" id="quizStatus" aria-live="polite"></p>`;
  const foreS = [...document.querySelectorAll('#panel .sub')].find(x => x.textContent.trim() === 'Spel'); if(foreS) foreS.before(box); else $('#panel').append(box);

  // ---------- Frågorna ----------
  const slump = a => a[Math.floor(Math.random() * a.length)], blanda = a => { const b = a.slice(); for(let i = b.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const nyckel = t => hash32(t).toString(36), stor = s => s.charAt(0).toUpperCase() + s.slice(1), kort = s => String(s || '').split(/[,(]/)[0].trim();
  const BANK = (window.HLK_FRAGOR || []).map(r => ({id: nyckel(r[4]), pos: r[0] == null ? null : [r[1], r[0]], plats: r[2], r: r[3], f: r[4], s: r[5], x: r[6]}));
  // Frågor som har ställts på tidigare resor på den här enheten kommer sist, så att till exempel hemresan får nya.
  const SETT = 'hur-langt-kvar-fragor'; let sett = {}; try{ sett = JSON.parse(localStorage.getItem(SETT) || '{}') || {}; }catch(e){}
  const minns = id => { sett[id] = Date.now(); const k = Object.keys(sett); if(k.length > 700) k.sort((a, b) => sett[a] - sett[b]).slice(0, 200).forEach(x => delete sett[x]); try{ localStorage.setItem(SETT, JSON.stringify(sett)); }catch(e){} };
  const nyast = L => { const o = L.filter(q => !sett[q.id]); if(o.length) return slump(o); return L.slice().sort((a, b) => sett[a.id] - sett[b.id])[0]; };
  const qOf = T => { if(!T.quiz) T.quiz = {ok: 0, n: 0, asked: [], hist: [], naest: null, nu: null, rad: 0}; return T.quiz; };

  function landskap(p){ const L = []; for(const n in window.HLK_ORTER || {}) for(const o of HLK_ORTER[n]) L.push([hav(p, [o[1], o[0]]), n]); L.sort((a, b) => a[0] - b[0]); return L.length > 3 && L[0][0] < 70000 && L[0][1] === L[1][1] && L[1][1] === L[2][1] ? L[0][1] : null; }
  function landskapsFraga(p, Q){
    const n = landskap(p); if(!n) return null; const alla = Object.keys(HLK_LANDSKAP), ut = [];
    const andra = k => blanda(alla.filter(a => a !== n)).slice(0, 3).map(a => stor(HLK_LANDSKAP[a][k])), [b, d] = HLK_LANDSKAP[n];
    ut.push({id: 'lb' + n, f: `Nu åker vi genom ${n}. Vilken är landskapets blomma?`, s: [stor(b), ...andra(0)], x: b === 'gran' ? 'Medelpad har ett träd i stället för en blomma!' : `${stor(b)} är blomman för ${n}. Alla 25 landskap har en egen.`});
    ut.push({id: 'ld' + n, f: `Nu åker vi genom ${n}. Vilket är landskapets djur?`, s: [stor(d), ...andra(1)], x: `${stor(d)} är djuret för ${n}. Djuren valdes i en stor omröstning på 1980-talet.`});
    ut.push({id: 'ln' + n, f: 'Vilket landskap åker vi genom just nu?', s: [n, ...blanda(alla.filter(a => a !== n)).slice(0, 3)], x: `${n} har ${b} som landskapsblomma och ${d} som landskapsdjur.`});
    const kvar = ut.filter(u => !Q.asked.includes(u.id)); if(!kvar.length) return null; return Object.assign(nyast(kvar), {plats: n, pos: null, sort: 'land'});
  }

  // Rimliga felsvar: rätt svar hamnar på en slumpad plats i storleksordningen.
  function runda(v){ if(v < 100) return Math.round(v); const p = Math.pow(10, Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; }
  const tal = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  function siffror(v, enhet, k){ const plats = Math.floor(Math.random() * 4), ut = []; for(let i = 0; i < 4; i++) if(i !== plats) ut.push(Math.max(1, runda(v * Math.pow(k || 2.2, i - plats)))); const s = [runda(v), ...ut].map(x => tal(x) + enhet); return new Set(s).size === 4 ? s : null; }
  function arSvar(ar){ const nu = new Date().getFullYear(), g = nu - ar, steg = g < 60 ? 9 : g < 150 ? 24 : g < 400 ? 60 : 130, ut = []; let plats = Math.floor(Math.random() * 4); while(ar + (3 - plats) * steg > nu - 2) plats++; if(plats > 3) plats = 3; for(let i = 0; i < 4; i++) if(i !== plats) ut.push(ar + (i - plats) * steg + (Math.floor(Math.random() * 5) - 2)); return [ar, ...ut].map(String); }
  // Gör frågor av fakta: {t: typ, n: namn, v: värde, p: [lon, lat], k: kändhet, o: ort, y: yrke}
  function autoFragor(A){
    const ut = [], av = t => A.filter(a => a.t === t), lagg = (a, f, s, x, e) => { if(s && s.length === 4 && new Set(s).size === 4) ut.push({id: 'a' + nyckel(f), pos: a.p, plats: a.o || a.n, r: a.t === 'djup' || a.t === 'hojd' ? 22 : 14, f, s, x, sort: 'auto', k: a.k, e}); };
    av('djup').forEach(a => lagg(a, `Vi är nära sjön ${a.n}. Ungefär hur djup är den på det djupaste stället?`, siffror(a.v, ' meter'), `${a.n} är ${tal(Math.round(a.v))} meter djup på det djupaste stället.`));
    av('hojd').forEach(a => lagg(a, `Ungefär hur högt över havet når ${a.n}?`, siffror(a.v, ' meter', 1.8), `${a.n} når ${tal(Math.round(a.v))} meter över havet.`));
    av('folk').forEach(a => lagg(a, `Ungefär hur många människor bor det i ${a.n}?`, siffror(a.v, '', 2.6), `Det bor ungefär ${tal(runda(a.v))} personer i ${a.n}.`));
    av('ar').forEach(a => lagg(a, `Vi är nära ${a.n}. Vilket år är det från?`, arSvar(a.v), `${a.n}${a.y ? ' (' + a.y + ')' : ''} grundades eller byggdes år ${a.v}.`));
    av('oppnade').forEach(a => lagg(a, `Vilket år öppnade ${a.n}?`, arSvar(a.v), `${a.n} öppnade år ${a.v}.`));
    av('handelse').forEach(a => lagg(a, `Här i närheten hände något historiskt: ${a.n}. Vilket år var det?`, arSvar(a.v), `${a.n} var år ${a.v}.`));
    const P = av('fodd'); P.forEach(a => { const andra = blanda(P.filter(b => b.o !== a.o)).slice(0, 3); if(andra.length === 3) lagg(a, `Vilken känd person är född i ${a.o}?`, [a.n, ...andra.map(b => b.n)], `${a.n}${a.y ? ', ' + a.y + ',' : ''} föddes i ${a.o}${a.v ? ' år ' + a.v : ''}.`); });
    // Jämför platser längs vägen
    const jfr = (t, f, enhet, x) => { const L = blanda(av(t)); for(let i = 0; i + 3 < L.length && i < 16; i += 4){ const G = L.slice(i, i + 4).sort((a, b) => b.v - a.v); if(G[0].v > G[1].v * 1.25) lagg(G[0], f, G.map(g => g.n), `${G[0].n} ${x} ${tal(runda(G[0].v))}${enhet}.`, i); } };
    jfr('djup', 'Vilken av de här sjöarna längs vår väg är djupast?', ' meter', 'är djupast, ungefär'); jfr('folk', 'I vilken av de här orterna längs vår väg bor det flest människor?', ' personer', 'är störst. Där bor ungefär');
    ut.forEach(u => { if(u.e != null) u.id += '-' + nyckel(u.s[0]); }); return ut;
  }

  // ---------- Hämtning från Wikidata ----------
  let hamtar = false;
  const B1 = 'wd:Q23397', PT = (w, s, e, n) => `SERVICE wikibase:box{?i wdt:P625 ?c. bd:serviceParam wikibase:cornerSouthWest "Point(${w} ${s})"^^geo:wktLiteral; wikibase:cornerNorthEast "Point(${e} ${n})"^^geo:wktLiteral.}`;
  const SV = '?a schema:about ?i; schema:isPartOf <https://sv.wikipedia.org/>. ?i wikibase:sitelinks ?k.', LAB = 'SERVICE wikibase:label{bd:serviceParam wikibase:language "sv".}';
  const FR = [
    // Sjöars djup och bergs höjd (alltid i meter), invånare
    b => `SELECT ?i ?iLabel ?c ?t ?v ?k WHERE{${PT(...b)} ${SV} {?i wdt:P31 ${B1}; p:P4511/psn:P4511/wikibase:quantityAmount ?v. BIND("djup" AS ?t) FILTER(?v>4)}UNION{?i wdt:P31 wd:Q8502; p:P2044/psn:P2044/wikibase:quantityAmount ?v. BIND("hojd" AS ?t) FILTER(?v>150)}UNION{?i wdt:P31 wd:Q12813115; wdt:P1082 ?v. BIND("folk" AS ?t) FILTER(?v>1500)} ${LAB}} ORDER BY DESC(?k) LIMIT 60`,
    // Byggnader, museer, parker och företag: när de grundades eller öppnade
    b => `SELECT ?i ?iLabel ?c ?t ?v ?k ?yLabel WHERE{${PT(...b)} ${SV} FILTER(?k>3) VALUES ?y{wd:Q23413 wd:Q751876 wd:Q16970 wd:Q33506 wd:Q57831 wd:Q55488 wd:Q194195 wd:Q43501 wd:Q483110 wd:Q12280 wd:Q44613 wd:Q879050 wd:Q12518 wd:Q3918 wd:Q12323} ?i wdt:P31 ?y. {?i wdt:P1619 ?v. BIND("oppnade" AS ?t)}UNION{?i wdt:P571 ?v. BIND("ar" AS ?t)} ${LAB}} ORDER BY DESC(?k) LIMIT 40`,
    // Historiska händelser med årtal
    b => `SELECT ?i ?iLabel ?c ?t ?v ?k WHERE{${PT(...b)} ${SV} VALUES ?y{wd:Q178561 wd:Q168983 wd:Q131569 wd:Q49776 wd:Q838718 wd:Q188055 wd:Q1261499} ?i wdt:P31 ?y; wdt:P585 ?v. BIND("handelse" AS ?t) ${LAB}} ORDER BY DESC(?k) LIMIT 15`,
    // Kända personer: idrottare, artister, författare, forskare, uppfinnare, skådespelare, konstnärer, astronauter
    b => `SELECT ?i ?iLabel ?c ?t ?v ?k ?oLabel (SAMPLE(?yn) AS ?yLabel) WHERE{SERVICE wikibase:box{?o wdt:P625 ?c. bd:serviceParam wikibase:cornerSouthWest "Point(${b[0]} ${b[1]})"^^geo:wktLiteral; wikibase:cornerNorthEast "Point(${b[2]} ${b[3]})"^^geo:wktLiteral.} ?o wdt:P31 wd:Q12813115. ?i wdt:P19 ?o; wdt:P106 ?y; wikibase:sitelinks ?k. FILTER(?k>14) VALUES ?y{wd:Q937857 wd:Q11774891 wd:Q177220 wd:Q36180 wd:Q6625963 wd:Q901 wd:Q205375 wd:Q33999 wd:Q1028181 wd:Q11631 wd:Q10833314 wd:Q4144610 wd:Q753110 wd:Q36834 wd:Q11513337 wd:Q12840545 wd:Q13382576 wd:Q10843402} ?y rdfs:label ?yn. FILTER(LANG(?yn)="sv") OPTIONAL{?i wdt:P569 ?v} BIND("fodd" AS ?t) ${LAB}} GROUP BY ?i ?iLabel ?c ?t ?v ?k ?oLabel ORDER BY DESC(?k) LIMIT 30`
  ];
  function rutor(coords){ const g = prepare(coords), n = Math.max(1, Math.min(7, Math.ceil(g.len / 90000))), ut = []; for(let q = 0; q < n; q++){ let w = 180, s = 90, e = -180, no = -90; for(let i = 0; i <= 12; i++){ const p = pointAlong(g, coords, g.len * (q + i / 12) / n).pt; w = Math.min(w, p[0]); e = Math.max(e, p[0]); s = Math.min(s, p[1]); no = Math.max(no, p[1]); } ut.push([w - .2, s - .1, e + .2, no + .1].map(x => +x.toFixed(3))); } return ut; }
  function tolka(j, M){
    (((j || {}).results || {}).bindings || []).forEach(b => {
      const v = k => b[k] && b[k].value, n = v('iLabel'), m = /Point\(([-\d.]+) ([-\d.]+)\)/i.exec(v('c') || ''), t = v('t'); if(!n || !m || !t || /^Q\d+$/.test(n) || n.length > 46) return;
      let x = v('v'); if(['ar', 'oppnade', 'handelse', 'fodd'].includes(t)){ x = x ? parseInt(x, 10) : null; if(t !== 'fodd' && !(x > 500)) return; if(t === 'fodd' && !(x > 1500)) x = null; } else x = parseFloat(x); if(t !== 'fodd' && !(x > 0)) return;
      const id = t + (v('i') || n), g = M.get(id), y = v('yLabel'), o = v('oLabel'); if(o && /^Q\d+$/.test(o)) return;
      if(g){ if(x && g.v && Math.abs(g.v - x) > g.v * (t === 'djup' || t === 'hojd' || t === 'folk' ? .12 : .001)) g.oklar = true; return; }   // källorna är oense: ställ inte frågan
      M.set(id, {t, n, v: x, p: [+(+m[1]).toFixed(4), +(+m[2]).toFixed(4)], k: +v('k') || 0, o: o || undefined, y: y && !/^Q\d+$/.test(y) ? y : undefined});
    });
  }
  async function hamtaFakta(T){
    if(hamtar || !T || T.flight || T.fakta && T.fakta.klar || T.fakta && Date.now() - T.fakta.t < 600000 || navigator.onLine === false) return;
    hamtar = true; const gamla = T.fakta || {}, M = new Map((gamla.L || []).map(a => [a.t + a.n, a])), gjort = gamla.gjort || []; T.fakta = {t: Date.now(), L: gamla.L || [], gjort, klar: false}; status(); let fel = 0;
    try{
      const R = rutor(T.plan.coords);
      for(let q = 0; q < FR.length && fel < 3; q++) for(let i = 0; i < R.length && fel < 3; i++){
        const id = q + '-' + i; if(gjort.includes(id)) continue; if(trip !== T) return;
        try{ const r = await fetchT('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(FR[q](R[i])), 30000, null, {headers: {Accept: 'application/sparql-results+json'}}); if(!r.ok) throw new Error('svar ' + r.status); tolka(await r.json(), M); gjort.push(id); }catch(e){ fel++; }
        T.fakta.L = [...M.values()].filter(a => !a.oklar).sort((a, b) => b.k - a.k).slice(0, 260); cache = null; status(); await new Promise(ok => setTimeout(ok, 700));
      }
      T.fakta.klar = fel === 0; if(trip === T) save();
    }finally{ hamtar = false; status(); }
  }

  // ---------- Välja fråga ----------
  let cache = null;
  function pool(T){
    const L = trip && trip.fakta ? trip.fakta.L : []; if(cache && cache.T === T && cache.route === T.route && cache.n === L.length) return cache.P;
    const g = geoOf(T), P = BANK.concat(autoFragor(L)).filter(q => q.pos).map(q => { const p = project(g, q.pos[0], q.pos[1]); return {q, d: p.d / 1000, a: p.along / 1000, m: hav(q.pos, T.dest) / 1000}; });
    cache = {T, route: T.route, n: L.length, P}; return P;
  }
  function valjFraga(T, S){
    const Q = qOf(T), fri = q => !Q.asked.includes(q.id), senast = Q.hist.slice(-3).map(h => h.plats), P = T.flight ? [] : pool(T).filter(x => fri(x.q)), my = T.flight ? 0 : project(geoOf(T), S.pos[0], S.pos[1]).along / 1000;
    let bast = null, bp = 1e9;
    P.forEach(x => { const fram = x.a - my; if(x.d > x.q.r || fram < -8 || fram > 40) return; const p = Math.abs(fram - 5) + (x.q.sort === 'auto' ? 9 - Math.min(8, x.q.k / 8) : 0) + (senast.includes(x.q.plats) ? 14 : 0) + x.d * .3 + Math.random() * 9 + (sett[x.q.id] ? 45 : 0); if(p < bp){ bp = p; bast = Object.assign({fram, vid: x.d}, x.q); } });
    const land = T.flight ? null : landskapsFraga(S.pos, Q), sistLand = Q.hist.slice(-4).some(h => h.sort === 'land');
    if(land && (!bast || sett[bast.id] && !sett[land.id] || !sistLand && Math.random() < .3)) return land;
    if(bast) return bast;
    const mal = pool(T).filter(x => fri(x.q) && x.m < 45), M0 = pool(T).filter(x => x.m < 45).length, ut = BANK.filter(q => !q.pos && fri(q)), sist = Q.hist[Q.hist.length - 1];
    if(mal.length > M0 / 2 && !(sist && sist.sort === 'mal')) return Object.assign({}, nyast(mal.map(x => x.q)), {sort: 'mal'});
    if(ut.length) return Object.assign({}, nyast(ut), {sort: 'alla'});
    return mal.length ? Object.assign({}, nyast(mal.map(x => x.q)), {sort: 'mal'}) : null;
  }
  function nyFraga(T, S){
    const v = valjFraga(T, S); if(!v) return false; const Q = qOf(T); let ord = blanda([0, 1, 2, 3]); const num = v.s.map(s => /^\D{0,10}\d/.test(s) ? parseFloat(s.replace(/^\D+/, '').replace(/ /g, '').replace(',', '.')) : NaN);
    if(num.every(n => !isNaN(n))){ const g = v.s.map((s, i) => num[i] * (/kilo$/.test(s) ? .001 : /centimeter$/.test(s) ? .01 : 1)); ord = [0, 1, 2, 3].sort((a, b) => g[a] - g[b]); }   // siffror i storleksordning
    const fram = v.fram, rj = v.s[0].toLowerCase(), avslojar = v.plats.toLowerCase().split(' ').some(o => o.length > 3 && (rj.includes(o) || o.includes(rj))) || /^(Ungefär|Hur|Vilk|Vad|I |Vi )/.test(v.f) && v.sort === 'land' && v.s[0] === v.plats, plats = avslojar ? (v.sort === 'mal' ? '🏁 Om dit vi ska' : v.sort === 'alla' ? '🇸🇪 Om Sverige' : '📍 Längs vägen') : v.sort === 'mal' ? `🏁 Dit vi ska: ${v.plats}` : v.sort === 'alla' ? '🇸🇪 Om Sverige' : v.sort === 'land' ? `🗺️ ${v.plats}` : v.vid > 13 ? `📍 I trakten: ${v.plats}` : fram > 2.5 ? `📍 ${v.plats}, ${Math.round(fram)} km fram` : `📍 Nu: ${v.plats}`;
    Q.nu = {id: v.id, f: v.f, s: ord.map(i => v.s[i]), r: ord.indexOf(0), x: v.x, etikett: plats, plats: v.plats, pos: v.pos || null, sort: v.sort || 'egen', val: null}; Q.asked.push(v.id); minns(v.id); if(T === trip) save(); return true;
  }

  // ---------- Rösten och ugglan ----------
  let nr = 0, vakt = 0, munT = 0, blinkT = 0, U = null, bild = null;
  function mala(){ if(!U || !bild) return; const x = U.cv.getContext('2d'), l = k => { const p = F.l[k]; x.drawImage(bild, p[4], p[5], p[2], p[3], p[0], p[1], p[2], p[3]); }; x.drawImage(bild, F.x, F.y, 640, 720, 0, 0, 640, 720); if(U.vink) l('vink'); else{ if(U.mun) l('m' + U.mun); if(U.blink) l('blink'); } }
  function ugglan(cv){ cv.width = 640; cv.height = 640; U = {cv, mun: 0}; const jag = U; if(bild) mala(); else{ const i = new Image(); i.onload = () => { bild = i; mala(); }; i.src = 'bilder/' + F.ark + '.webp'; } clearTimeout(blinkT); const bl = () => { blinkT = setTimeout(() => { if(U !== jag) return; U.blink = true; mala(); setTimeout(() => { if(U === jag){ U.blink = false; mala(); } }, 130); bl(); }, 2300 + Math.random() * 2500); }; bl(); }
  function mun(pa){ clearTimeout(munT); if(!U) return; if(!pa){ U.mun = 0; mala(); return; } const st = () => { if(!U) return; U.mun = slump([0, 1, 2, 1]); mala(); munT = setTimeout(st, 90 + Math.random() * 70); }; st(); }
  function tyst(){ nr++; clearTimeout(vakt); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} mun(false); }
  function sag(text, klar){
    tyst(); const jag = nr, slut = () => { if(jag !== nr) return; clearTimeout(vakt); mun(false); nr++; if(klar) klar(); }, ber = 600 + text.length * 68;
    if(!gset.sound || !window.speechSynthesis){ vakt = setTimeout(slut, 60); return; } mun(true); vakt = setTimeout(slut, ber * 2 + 3000);
    try{ const u = new SpeechSynthesisUtterance(text.replace(/−/g, 'minus ').replace(/(\d) (\d{3})/g, '$1$2')); u.lang = 'sv-SE'; u.rate = .97; const v = window.HLK_ROST ? HLK_ROST.voice() : null; if(v) u.voice = v; u.onend = slut; u.onerror = () => { clearTimeout(vakt); vakt = setTimeout(slut, 400); }; speechSynthesis.speak(u); }catch(e){}
  }
  function toner(L){ if(!gset.sound) return; try{ gAudio = gAudio || new (window.AudioContext || window.webkitAudioContext)(); L.forEach(([f, d, l]) => { const o = gAudio.createOscillator(), g = gAudio.createGain(), t = gAudio.currentTime + d; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.13, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g).connect(gAudio.destination); o.start(t); o.stop(t + l + .03); }); }catch(e){} }

  // ---------- Frågekortet ----------
  let oppenT = null, tidT = 0;
  const FARG = [['#ff7d6b', '#e0402f', '#9c2115'], ['#5fa8ff', '#2f72dc', '#1b4893'], ['#ffc048', '#e98f10', '#9a5a00'], ['#c07cff', '#8b43d8', '#5a2494']];
  function visa(T){
    const Q = qOf(T), q = Q.nu; if(!q) return; oppenT = T; pill.hidden = true; ov.hidden = false; ov.scrollTop = 0;
    if(!$('#gameOv').hidden) $('#gameFrame').style.display = 'none';   // ett öppet spel vilar bakom frågan
    ov.innerHTML = `<div class="fqtopp"><div class="pl"></div><div class="po">${Q.n ? `⭐ ${Q.ok} av ${Q.n} rätt` : '⭐ Första frågan'}</div><button type="button" class="sen">Senare</button></div><div class="fqugg"><canvas></canvas><div class="skylt">Familjens frågesport</div></div><div class="fqh"><div class="fqf"><span></span><button type="button" class="lj" aria-label="Läs upp igen">🔊</button></div><div class="fqs">${q.s.map((s, i) => `<button type="button" data-i="${i}" style="--a:${FARG[i][0]};--b:${FARG[i][1]};--c:${FARG[i][2]}"><b><i>${'ABCD'[i]}</i></b><span></span></button>`).join('')}</div></div>`;
    ov.querySelector('.pl').textContent = q.etikett; ov.querySelector('.fqf span').textContent = q.f; ov.querySelectorAll('.fqs span').forEach((e, i) => e.textContent = q.s[i]);
    ugglan(ov.querySelector('canvas')); ov.querySelector('.sen').onclick = senare; ov.querySelector('.lj').onclick = las; ov.querySelectorAll('.fqs button').forEach(b => b.onclick = () => svara(+b.dataset.i));
    if(q.val != null){ facit(false); return; }
    toner([[659, 0, .16], [784, .13, .16], [988, .26, .3]]); clearTimeout(tidT); tidT = setTimeout(senare, 240000); setTimeout(() => { if(oppenT === T && Q.nu === q && q.val == null) las(); }, 750);
  }
  function las(){
    const T = oppenT, q = T && qOf(T).nu; if(!q || q.val != null) return; const B = [...ov.querySelectorAll('.fqs button')], lys = i => B.forEach((b, k) => b.classList.toggle('lys', k === i)); lys(-1); if(!gset.sound) return;
    const steg = i => { if(oppenT !== T || q.val != null) return; if(i > 3){ lys(-1); return; } lys(i); sag(`${'ABCD'[i]}: ${q.s[i]}.`, () => steg(i + 1)); }; sag(q.f, () => steg(0));
  }
  function svara(i){
    const T = oppenT, Q = T && qOf(T), q = Q && Q.nu; if(!q || q.val != null) return; clearTimeout(tidT); q.val = i; const ok = i === q.r; Q.n++; if(ok){ Q.ok++; Q.rad++; } else Q.rad = 0; Q.hist.push({f: q.f, plats: q.plats, pos: q.pos, ok, sort: q.sort}); if(T === trip) save(); facit(true); status(); nalar(T);
  }
  function facit(ny){
    const Q = qOf(oppenT), q = Q.nu, ok = q.val === q.r, rubrik = ok ? (Q.rad >= 3 ? `Rätt! ${Q.rad} rätt i rad! 🔥` : slump(['Rätt svar!', 'Helt rätt!', 'Bra där, familjen!'])) : 'Inte den här gången';
    const S = ov.querySelector('.fqs'); S.classList.add('svarad'); [...S.children].forEach((b, k) => { b.classList.remove('lys'); b.classList.toggle('ratt', k === q.r); b.classList.toggle('fel', k === q.val && !ok); }); ov.querySelector('.po').textContent = `⭐ ${Q.ok} av ${Q.n} rätt`; ov.querySelector('.sen').hidden = true; ov.querySelector('.lj').hidden = true;
    const x = document.createElement('div'); x.className = 'fqx'; x.innerHTML = '<p><strong></strong><span></span></p><button type="button">Klart</button>'; x.querySelector('strong').textContent = rubrik; x.querySelector('span').textContent = (ok ? '' : `Rätt svar är ${q.s[q.r]}. `) + q.x; x.querySelector('button').onclick = klar; ov.querySelector('.fqh').append(x); x.scrollIntoView({block: 'nearest'});
    if(!ny) return; toner(ok ? [[523, 0, .15], [659, .1, .15], [784, .2, .15], [1047, .3, .4]] : [[392, 0, .2], [330, .18, .32]]); if(U && ok){ const u = U; u.vink = true; mala(); setTimeout(() => { u.vink = false; mala(); }, 1100); smul(); }
    setTimeout(() => { if(oppenT && qOf(oppenT).nu === q) sag((ok ? 'Rätt svar! ' : `Rätt svar är ${q.s[q.r]}. `) + q.x); }, 700); clearTimeout(tidT); tidT = setTimeout(klar, 60000);
  }
  function smul(){ const r = ov.getBoundingClientRect(); for(let i = 0; i < 44; i++){ const s = document.createElement('span'), v = Math.random() * 6.283, l = 140 + Math.random() * 300; s.className = 'fqsmul'; s.style.cssText = `left:${r.width * .62}px;top:${r.height * .5}px;background:${['#ffd95a', '#59d46f', '#5fa8ff', '#ff7d6b', '#fff'][i % 5]};--dx:${(Math.cos(v) * l).toFixed(0)}px;--dy:${(Math.sin(v) * l + 90).toFixed(0)}px;--r:${i * 60}deg`; ov.append(s); setTimeout(() => s.remove(), 1600); } }
  function stang(){ clearTimeout(tidT); clearTimeout(blinkT); tyst(); U = null; oppenT = null; ov.hidden = true; ov.innerHTML = ''; if(!$('#arrive').classList.contains('on')) $('#gameFrame').style.display = ''; }
  function senare(){ stang(); if(trip) render(); }
  function klar(){ const T = oppenT; if(T) qOf(T).nu = null; stang(); if(trip){ save(); render(); } }
  pill.onclick = () => { if(trip) visa(active()); };

  // ---------- Nålar på kartan där frågorna ställdes ----------
  let N = [], nT = null, nn = -1;
  function nalar(T){ if(!map || !window.maplibregl) return; const H = gset.quiz && T && T.quiz ? T.quiz.hist.filter(h => h.pos) : []; if(nT === T && nn === H.length) return; N.forEach(m => m.remove()); N = []; nT = T; nn = H.length; H.forEach(h => { const e = document.createElement('div'), i = document.createElement('div'); i.className = 'fqpin' + (h.ok ? '' : ' miss'); i.innerHTML = `<span>${h.ok ? '⭐' : '❔'}</span>`; e.append(i); try{ N.push(new maplibregl.Marker({element: e, anchor: 'bottom'}).setLngLat(h.pos).addTo(map)); }catch(x){} }); }

  // ---------- Klockan: körtid mellan frågorna ----------
  const ledig = () => $('#gameOv').hidden && !$('#panel').classList.contains('on') && $('#lock').hidden && $('#carPick').hidden && $('#rcMsg').hidden && document.visibilityState === 'visible';
  function tick(T, S){
    if(oppenT && oppenT !== T) stang(); nalar(T);
    if(!gset.quiz){ pill.hidden = true; if(oppenT) stang(); return; }
    if(T === trip || trip.demo || mode === 'sim') hamtaFakta(trip);
    const Q = qOf(T), iv = gset.quizMin * 60, framme = S.remM < 100; if(framme){ pill.hidden = true; if(oppenT) stang(); return; }
    if(T.flight && S.now < T.flight.dep){ Q.naest = null; return; }
    if(Q.naest == null || Q.naest - S.movingSec > iv) Q.naest = S.movingSec + iv;
    if(!oppenT && S.movingSec >= Q.naest && !S.stopped){ Q.naest = S.movingSec + iv; if(nyFraga(T, S)){ if(ledig()) visa(T); else toner([[784, 0, .15], [988, .14, .25]]); } }
    pill.hidden = !!oppenT || !Q.nu; status(T, S);
  }
  function status(T, S){
    const e = $('#quizStatus'); if(!e) return; T = T || (trip && active()); S = S || (typeof lastS !== 'undefined' ? lastS : null); $('#quizMer').hidden = !gset.quiz;
    if(!gset.quiz){ e.textContent = ''; return; } if(!T) return; const Q = qOf(T), d = [];
    d.push(Q.n ? `${Q.n} ${Q.n === 1 ? 'fråga besvarad' : 'frågor besvarade'}, ${Q.ok} rätt.` : 'Ingen fråga besvarad än.'); if(S && Q.naest != null) d.push(`Nästa om cirka ${Math.max(1, Math.round((Q.naest - S.movingSec) / 60))} min körning.`);
    if(!T.flight){ const P = pool(T).filter(x => x.d <= x.q.r); d.push(`${P.filter(x => x.q.sort !== 'auto').length} egna och ${P.filter(x => x.q.sort === 'auto').length} automatiska frågor om platser längs vägen.`); if(hamtar) d.push('Hämtar fler fakta om vägen …'); else if(trip.fakta && !trip.fakta.klar) d.push('Alla fakta kunde inte hämtas från Wikidata. Nytt försök görs om en stund.'); } e.textContent = d.join(' ');
  }
  function seg(){ document.querySelectorAll('#quizMin button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === gset.quizMin))); status(); }
  document.querySelectorAll('#quizMin button').forEach(b => b.onclick = () => { gset.quizMin = +b.dataset.v; saveGset(); if(trip) qOf(active()).naest = null; seg(); if(trip) render(); });
  $('#quizNu').onclick = () => { if(!trip || !lastS) return; const T = active(), Q = qOf(T); if(!Q.nu || Q.nu.val != null) if(!nyFraga(T, lastS)) return; setPanel(false); visa(T); };
  seg();

  window.HLK_FRAGA = {tick, andrad: () => { if(trip) qOf(active()).naest = null; seg(); }, stang: () => { if(oppenT) stang(); pill.hidden = true; N.forEach(m => m.remove()); N = []; nT = null; nn = -1; },
    resultat: T => { const Q = T.quiz; return gset.quiz && Q && Q.n ? `Frågesporten: ${Q.ok} av ${Q.n} rätt!` : ''; },
    _test: {BANK, valjFraga, nyFraga, autoFragor, tolka, hamtaFakta, landskap, landskapsFraga, rutor, svara, klar, visa, qOf, FR, siffror, arSvar}};
  if(trip) render();
})();

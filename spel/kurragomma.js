/* Kurragömma – en lugn variant av whack-a-mole. Djur gömmer sig bakom buskar, stubbar, stenar och
   blomkrukor. Först sticker öronen fram en stund, sedan tittar hela djuret upp, och barnet trycker för att
   hitta det. Ingen tidspress som straffar: missar man kryper djuret ned igen.
   Djuren är ritade (SVG), blinkar och blir glada när man hittar dem, och rösten säger vad de heter.
   Ibland kommer ett ovanligt djur (räv, uggla eller enhörning). Alla djur man har hittat samlas i ett album
   som sparas mellan resorna.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.ka{height:100%;display:flex;flex-direction:column;gap:12px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.ka-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px}
.ka-title{font-size:1.7rem;font-weight:800;line-height:1}
.ka-right{display:flex;gap:10px;align-items:center}
.ka-score{font-size:1.6rem;font-weight:800;line-height:1;background:var(--card,#fff);border-radius:999px;padding:6px 16px;box-shadow:inset 0 0 0 3px var(--done,#F2B33D)}
.ka-score.bump{animation:ka-bump .3s ease}
.ka-albbtn{border:0;background:var(--card,#fff);color:inherit;font:inherit;font-size:1.1rem;font-weight:800;border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.ka-field{flex:1;min-height:0;display:grid;place-items:center;border-radius:26px;position:relative;overflow:hidden;background:#8fd16f}
.ka-bg{position:absolute;inset:0;width:100%;height:100%}
.ka-grid{display:grid;gap:10px;position:relative}
.ka-hole{position:relative;border:0;padding:0;background:none;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent}
.ka-hole svg{display:block;width:100%;height:100%;overflow:visible}
.ka-mover{transform:translateY(64px);transition:transform .38s cubic-bezier(.3,1.3,.6,1)}
.ka-hole.peek .ka-mover{transform:translateY(40px);transition:transform .3s ease-out}
.ka-hole.up .ka-mover{transform:translateY(0)}
.ka-hole.found .ka-mover{transform:translateY(-4px)}
.ka-bob{transform-box:fill-box;transform-origin:50% 100%}
.ka-hole.found .ka-bob{animation:ka-giggle .5s ease-in-out 2}
.ka-eyes{transform-box:fill-box;transform-origin:50% 50%;animation:ka-blink 3.6s infinite}
.ka-happy{opacity:0}
.ka-hole.found .ka-happy{opacity:1}
.ka-hole.found .ka-calm{opacity:0}
.ka-puff{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.ka-hole.puff .ka-puff{animation:ka-puff .6s ease-out}
.ka-glow{opacity:0}
.ka-hole.rare.up .ka-glow,.ka-hole.rare.peek .ka-glow,.ka-hole.rare.found .ka-glow{opacity:1;animation:ka-glow 1s ease-in-out infinite alternate}
.ka-star{position:absolute;left:50%;top:0;transform:translate(-50%,0) scale(0);line-height:1;pointer-events:none;opacity:0}
.ka-hole.found .ka-star{animation:ka-star .8s ease forwards}
.ka-hole:focus-visible,.ka-play:focus-visible,.ka-end button:focus-visible,.ka-albbtn:focus-visible,.ka-alb button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.ka-start,.ka-end,.ka-alb{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;
  background:rgba(220,234,246,0.88);background:color-mix(in srgb,var(--sky,#DCEAF6) 88%,transparent);border-radius:inherit;z-index:5;padding:16px;box-sizing:border-box}
.ka-start.on,.ka-end.on,.ka-alb.on{display:flex}
.ka-alb{background:var(--sky,#DCEAF6);overflow:auto;justify-content:safe center}
.ka-play{border:0;width:150px;height:150px;border-radius:50%;background:var(--done,#F2B33D);color:#2B1E00;font-size:64px;cursor:pointer;display:grid;place-items:center;padding-left:10px;box-sizing:border-box}
.ka-peekrow{display:flex;gap:6px}
.ka-peekrow svg{width:84px;height:84px}
.ka-end .big{font-size:clamp(2.2rem,7vmin,4rem);font-weight:800;line-height:1}
.ka-end .stars{font-size:clamp(2.2rem,7vmin,4rem);line-height:1}
.ka-end .got{font-size:2.2rem;font-weight:800;line-height:1}
.ka-end .news{font-size:1.25rem;font-weight:700;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
.ka-end .news svg{width:56px;height:56px}
.ka-end.on .stars{animation:ka-hop .8s ease-out 2}
.ka-end button,.ka-alb .close{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.3rem;font-weight:800;border-radius:18px;padding:12px 26px;cursor:pointer;margin-top:6px}
.ka-end .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.ka-end .row button.sec{background:var(--card,#fff);box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.ka-alb h2{margin:0;font-size:1.8rem}
.ka-cards{display:grid;grid-template-columns:repeat(3,minmax(0,150px));gap:10px;justify-content:center;width:100%}
.ka-card{background:var(--card,#fff);border-radius:18px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.ka-card svg{width:clamp(52px,12vmin,92px);height:clamp(52px,12vmin,92px)}
.ka-card .n{font-weight:800;font-size:1rem}
.ka-card .c{font-size:.9rem;opacity:.75}
.ka-card.no svg{filter:brightness(0);opacity:.18}
.ka-card.no .n{opacity:.5}
.ka-card.rare{box-shadow:inset 0 0 0 3px var(--done,#F2B33D)}
@keyframes ka-star{0%{opacity:1;transform:translate(-50%,20px) scale(.4)}60%{opacity:1;transform:translate(-50%,-24px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-44px) scale(1)}}
@keyframes ka-bump{50%{transform:scale(1.15)}}
@keyframes ka-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px)}}
@keyframes ka-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes ka-giggle{0%,100%{transform:rotate(0) scale(1)}25%{transform:rotate(-7deg) scale(1.05)}75%{transform:rotate(7deg) scale(1.05)}}
@keyframes ka-puff{0%{opacity:.85;transform:scale(.5)}100%{opacity:0;transform:scale(1.5) translateY(-6px)}}
@keyframes ka-glow{from{opacity:.55}to{opacity:1}}
@media (prefers-reduced-motion: reduce){
  .ka-mover{transition:none}
  .ka-eyes,.ka-hole.found .ka-bob,.ka-hole.found .ka-star,.ka-score.bump,.ka-end.on .stars,.ka-hole.puff .ka-puff{animation:none}
}`;

  // ---------- Djuren ----------
  // Varje djur ritas i en ruta 0–100. Huvudet sitter runt (50, 40) och kroppen nedanför, så att djuret kan
  // gömma sig bakom ett gömställe. Ögonen ligger i .ka-eyes (blinkar), munnen finns i två lägen:
  // .ka-calm (vanlig) och .ka-happy (när man har hittat djuret).
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d24"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/>`;
  const eyes = (y, dx, r) => `<g class="ka-eyes">${eye(50 - dx, y, r)}${eye(50 + dx, y, r)}</g>`;
  const mouth = (y, w) => `<path class="ka-calm" d="M${50 - w} ${y} Q50 ${y + w * 0.7} ${50 + w} ${y}" fill="none" stroke="#3a2418" stroke-width="1.8" stroke-linecap="round"/>
    <path class="ka-happy" d="M${50 - w * 1.3} ${y - 1} Q50 ${y + w * 2} ${50 + w * 1.3} ${y - 1} Z" fill="#7a2a2a" stroke="#3a2418" stroke-width="1.4" stroke-linejoin="round"/>
    <path class="ka-happy" d="M${50 - w * 0.6} ${y + w * 0.9} Q50 ${y + w * 0.4} ${50 + w * 0.6} ${y + w * 0.9} Q50 ${y + w * 1.5} ${50 - w * 0.6} ${y + w * 0.9}" fill="#f07a8a"/>`;
  const cheeks = (y, dx, col) => `<ellipse cx="${50 - dx}" cy="${y}" rx="4.5" ry="3" fill="${col || '#ff8fa0'}" opacity=".55"/><ellipse cx="${50 + dx}" cy="${y}" rx="4.5" ry="3" fill="${col || '#ff8fa0'}" opacity=".55"/>`;
  const shade = (id, c1, c2) => `<radialGradient id="${id}" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
  const body = (fill, belly) => `<ellipse cx="50" cy="86" rx="25" ry="20" fill="${fill}"/>${belly ? `<ellipse cx="50" cy="88" rx="15" ry="14" fill="${belly}"/>` : ''}
    <ellipse cx="37" cy="72" rx="5" ry="4" fill="${fill}"/><ellipse cx="63" cy="72" rx="5" ry="4" fill="${fill}"/>`;
  const whisk = (y) => `<g stroke="#3a2418" stroke-width=".8" stroke-linecap="round" opacity=".55"><path d="M37 ${y} L24 ${y - 3}"/><path d="M37 ${y + 2} L24 ${y + 3}"/><path d="M63 ${y} L76 ${y - 3}"/><path d="M63 ${y + 2} L76 ${y + 3}"/></g>`;

  const ANIMALS = [
    {id: 'hamster', name: 'Hamstern', svg: u => `<defs>${shade(u + 'a', '#f6c48a', '#d98c45')}</defs>
      ${body(`url(#${u}a)`, '#fbe6c8')}
      <circle cx="33" cy="22" r="7" fill="#d98c45"/><circle cx="33" cy="22" r="3.8" fill="#f4a9a0"/><circle cx="67" cy="22" r="7" fill="#d98c45"/><circle cx="67" cy="22" r="3.8" fill="#f4a9a0"/>
      <ellipse cx="50" cy="42" rx="24" ry="21" fill="url(#${u}a)"/><ellipse cx="50" cy="51" rx="17" ry="11" fill="#fbe6c8"/>
      ${eyes(38, 9, 3.4)}<ellipse cx="50" cy="46" rx="2.6" ry="2" fill="#c0505a"/>${mouth(50, 4)}${cheeks(47, 15)}${whisk(47)}`},
    {id: 'mus', name: 'Musen', svg: u => `<defs>${shade(u + 'a', '#cfd0da', '#8e90a2')}</defs>
      ${body(`url(#${u}a)`, '#e8e8ef')}
      <circle cx="29" cy="22" r="12" fill="#a5a7b8"/><circle cx="29" cy="22" r="7.5" fill="#f3b3bd"/><circle cx="71" cy="22" r="12" fill="#a5a7b8"/><circle cx="71" cy="22" r="7.5" fill="#f3b3bd"/>
      <path d="M28 40 Q30 22 50 22 Q70 22 72 40 Q72 54 50 60 Q28 54 28 40 Z" fill="url(#${u}a)"/>
      ${eyes(37, 9, 3.4)}<circle cx="50" cy="49" r="2.6" fill="#e0707f"/>${mouth(52, 3.5)}${cheeks(46, 14)}${whisk(49)}`},
    {id: 'kanin', name: 'Kaninen', svg: u => `<defs>${shade(u + 'a', '#ffffff', '#d9d2ca')}</defs>
      ${body(`url(#${u}a)`, '#fff')}
      <ellipse cx="39" cy="12" rx="6.5" ry="17" fill="url(#${u}a)" transform="rotate(-8 39 22)"/><ellipse cx="39" cy="13" rx="3.4" ry="12" fill="#f6b6c2" transform="rotate(-8 39 22)"/>
      <ellipse cx="61" cy="12" rx="6.5" ry="17" fill="url(#${u}a)" transform="rotate(8 61 22)"/><ellipse cx="61" cy="13" rx="3.4" ry="12" fill="#f6b6c2" transform="rotate(8 61 22)"/>
      <ellipse cx="50" cy="44" rx="21" ry="19" fill="url(#${u}a)"/>
      ${eyes(40, 8.5, 3.3)}<path d="M47.5 47 L52.5 47 L50 50 Z" fill="#e0707f"/>${mouth(52, 3.5)}${cheeks(49, 13)}${whisk(49)}`},
    {id: 'igelkott', name: 'Igelkotten', svg: u => `<defs>${shade(u + 'a', '#f1d6b0', '#cfa577')}</defs>
      <ellipse cx="50" cy="86" rx="27" ry="20" fill="#6b4a2e"/>
      <path d="M22 50 L16 36 L27 38 L24 22 L35 30 L38 14 L46 26 L52 10 L57 26 L66 13 L66 30 L78 22 L74 38 L85 36 L78 50 L86 60 L74 62 L78 74 L50 70 L22 74 L26 62 L14 60 Z" fill="#6b4a2e"/>
      <path d="M26 52 L22 42 L31 43 L30 31 L39 37 L43 24 L49 33 L55 21 L59 34 L67 26 L67 39 L76 35 L72 47 L80 52" fill="none" stroke="#8a6440" stroke-width="2" stroke-linejoin="round"/>
      <path d="M30 48 Q32 30 50 30 Q68 30 70 48 Q68 60 58 62 Q54 70 50 71 Q46 70 42 62 Q32 60 30 48 Z" fill="url(#${u}a)"/>
      ${eyes(45, 9, 3.2)}<ellipse cx="50" cy="66" rx="3.6" ry="2.8" fill="#1d1d24"/>${mouth(57, 3)}${cheeks(54, 14)}`},
    {id: 'ekorre', name: 'Ekorren', svg: u => `<defs>${shade(u + 'a', '#e9884a', '#b2501c')}</defs>
      <path d="M70 98 Q96 92 92 64 Q90 40 74 34 Q86 50 80 66 Q76 80 64 84 Z" fill="#c2622a"/>
      ${body(`url(#${u}a)`, '#f7dcc0')}
      <path d="M30 30 L28 12 L33 15 L40 26 Z" fill="#b2501c"/><path d="M70 30 L72 12 L67 15 L60 26 Z" fill="#b2501c"/>
      <path d="M28 12 L26 6 M28 12 L31 6 M72 12 L74 6 M72 12 L69 6" stroke="#8a3a12" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="50" cy="42" rx="22" ry="19" fill="url(#${u}a)"/><ellipse cx="50" cy="51" rx="13" ry="9" fill="#f7dcc0"/>
      ${eyes(38, 9, 3.4)}<ellipse cx="50" cy="46" rx="2.6" ry="2" fill="#3a2418"/>${mouth(50, 3.5)}${cheeks(46, 14)}`},
    {id: 'groda', name: 'Grodan', svg: u => `<defs>${shade(u + 'a', '#9be070', '#4f9a35')}</defs>
      ${body(`url(#${u}a)`, '#d9f2b8')}
      <ellipse cx="50" cy="46" rx="27" ry="18" fill="url(#${u}a)"/>
      <circle cx="36" cy="30" r="10" fill="url(#${u}a)"/><circle cx="64" cy="30" r="10" fill="url(#${u}a)"/>
      <g class="ka-eyes"><circle cx="36" cy="29" r="6.5" fill="#fff"/><circle cx="64" cy="29" r="6.5" fill="#fff"/>${eye(37, 30, 3.6)}${eye(63, 30, 3.6)}</g>
      <circle cx="46" cy="42" r="1" fill="#2e5e1e"/><circle cx="54" cy="42" r="1" fill="#2e5e1e"/>
      <path class="ka-calm" d="M34 49 Q50 58 66 49" fill="none" stroke="#2e5e1e" stroke-width="2" stroke-linecap="round"/>
      <path class="ka-happy" d="M32 47 Q50 66 68 47 Z" fill="#a33a3a" stroke="#2e5e1e" stroke-width="1.4"/><path class="ka-happy" d="M42 55 Q50 51 58 55 Q50 61 42 55" fill="#f07a8a"/>${cheeks(50, 19)}`},
    // Ovanliga djur: kommer ibland, glittrar och har guldkant i albumet.
    {id: 'rav', name: 'Räven', rare: true, svg: u => `<defs>${shade(u + 'a', '#f6a050', '#d0601e')}</defs>
      ${body(`url(#${u}a)`, '#fff3e6')}
      <path d="M26 34 L24 8 L44 26 Z" fill="#d0601e"/><path d="M28 28 L27 14 L38 25 Z" fill="#3a2418"/>
      <path d="M74 34 L76 8 L56 26 Z" fill="#d0601e"/><path d="M72 28 L73 14 L62 25 Z" fill="#3a2418"/>
      <path d="M24 34 Q28 20 50 20 Q72 20 76 34 Q76 46 64 54 Q56 64 50 64 Q44 64 36 54 Q24 46 24 34 Z" fill="url(#${u}a)"/>
      <path d="M26 38 Q36 44 44 54 Q48 62 50 64 Q52 62 56 54 Q64 44 74 38 Q70 54 50 66 Q30 54 26 38 Z" fill="#fff3e6"/>
      ${eyes(37, 10, 3.3)}<ellipse cx="50" cy="56" rx="3.4" ry="2.6" fill="#1d1d24"/>${mouth(59, 3)}${cheeks(48, 17)}`},
    {id: 'uggla', name: 'Ugglan', rare: true, svg: u => `<defs>${shade(u + 'a', '#b48a5c', '#6e4a2a')}</defs>
      <ellipse cx="50" cy="80" rx="27" ry="24" fill="url(#${u}a)"/><ellipse cx="50" cy="84" rx="17" ry="17" fill="#e8d2ae"/>
      <path d="M42 78 Q44 82 46 78 M52 82 Q54 86 56 82 M46 90 Q48 94 50 90" stroke="#b48a5c" stroke-width="1.6" fill="none"/>
      <path d="M26 30 L22 10 L38 22 Z" fill="#6e4a2a"/><path d="M74 30 L78 10 L62 22 Z" fill="#6e4a2a"/>
      <ellipse cx="50" cy="40" rx="27" ry="23" fill="url(#${u}a)"/>
      <circle cx="38" cy="38" r="11" fill="#f4e4c4"/><circle cx="62" cy="38" r="11" fill="#f4e4c4"/>
      <g class="ka-eyes"><circle cx="38" cy="38" r="7" fill="#f2a32e"/><circle cx="62" cy="38" r="7" fill="#f2a32e"/>${eye(38, 38, 4.2)}${eye(62, 38, 4.2)}</g>
      <path d="M46 47 L54 47 L50 55 Z" fill="#e8a12a" stroke="#9a6414" stroke-width="1"/>
      <path class="ka-happy" d="M44 57 Q50 62 56 57" fill="none" stroke="#3a2418" stroke-width="1.8" stroke-linecap="round"/>${cheeks(50, 22)}`},
    {id: 'enhorning', name: 'Enhörningen', rare: true, svg: u => `<defs>${shade(u + 'a', '#ffffff', '#e2d8f0')}
        <linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#f0b72e"/></linearGradient>
        <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fc8"/><stop offset=".5" stop-color="#b48cff"/><stop offset="1" stop-color="#7ac8ff"/></linearGradient></defs>
      ${body(`url(#${u}a)`, null)}
      <path d="M68 24 Q86 30 82 52 Q80 68 70 80 Q76 60 70 44 Z" fill="url(#${u}m)"/>
      <path d="M45 22 L50 -2 L55 22 Z" fill="url(#${u}h)" stroke="#d99a1c" stroke-width=".8"/><path d="M46.5 16 L53.5 14 M47.5 10 L52.5 8.5 M48.6 4.5 L51.4 3.6" stroke="#d99a1c" stroke-width="1"/>
      <path d="M30 30 L28 14 L40 24 Z" fill="url(#${u}a)"/><path d="M70 30 L72 14 L60 24 Z" fill="url(#${u}a)"/>
      <ellipse cx="50" cy="40" rx="22" ry="20" fill="url(#${u}a)"/><ellipse cx="50" cy="53" rx="15" ry="10" fill="#f6e8f4"/>
      <path d="M36 22 Q42 12 50 20 Q56 12 64 22 Q58 26 50 24 Q42 26 36 22 Z" fill="url(#${u}m)"/>
      ${eyes(39, 9, 3.6)}<circle cx="45" cy="53" r="1.2" fill="#b08aa8"/><circle cx="55" cy="53" r="1.2" fill="#b08aa8"/>${mouth(57, 3.5)}${cheeks(47, 15)}`}
  ];
  const COMMON = ANIMALS.filter(a => !a.rare), RARE = ANIMALS.filter(a => a.rare);
  let uidN = 0;
  const animalSvg = a => { const u = 'ka' + (++uidN); return `<svg viewBox="0 -4 100 108" aria-hidden="true">${a.svg(u)}</svg>`; };

  // ---------- Gömställena ----------
  // Ritas framför djuret och täcker ungefär y 56–100. Djuret glider upp bakom.
  const SPOTS = {
    buske: u => `<defs><radialGradient id="${u}b" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#7fd45a"/><stop offset="1" stop-color="#2f7d2a"/></radialGradient></defs>
      <ellipse cx="50" cy="99" rx="44" ry="5" fill="rgba(0,0,0,.18)"/>
      <circle cx="22" cy="80" r="18" fill="url(#${u}b)"/><circle cx="78" cy="80" r="18" fill="url(#${u}b)"/><circle cx="38" cy="68" r="18" fill="url(#${u}b)"/><circle cx="62" cy="68" r="18" fill="url(#${u}b)"/><circle cx="50" cy="84" r="20" fill="url(#${u}b)"/>
      <g fill="#e33a4a"><circle cx="30" cy="74" r="2.6"/><circle cx="66" cy="64" r="2.6"/><circle cx="56" cy="86" r="2.6"/><circle cx="20" cy="86" r="2.6"/><circle cx="80" cy="78" r="2.6"/></g>
      <g fill="#fff" opacity=".6"><circle cx="29.2" cy="73.2" r=".9"/><circle cx="65.2" cy="63.2" r=".9"/><circle cx="55.2" cy="85.2" r=".9"/></g>
      <path d="M30 60 Q38 54 46 58 M56 56 Q64 52 72 60" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    stubbe: u => `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4424"/><stop offset=".45" stop-color="#9a6a3c"/><stop offset="1" stop-color="#5a381c"/></linearGradient></defs>
      <ellipse cx="50" cy="99" rx="42" ry="5" fill="rgba(0,0,0,.18)"/>
      <path d="M14 100 Q20 94 18 64 L82 64 Q80 94 86 100 Z" fill="url(#${u}s)"/>
      <path d="M28 70 L27 96 M44 68 L44 98 M60 68 L61 98 M74 70 L75 96" stroke="rgba(0,0,0,.18)" stroke-width="1.6"/>
      <ellipse cx="50" cy="64" rx="32" ry="10" fill="#e8c48e"/><ellipse cx="50" cy="64" rx="22" ry="6.5" fill="none" stroke="#c49a62" stroke-width="1.4"/><ellipse cx="50" cy="64" rx="12" ry="3.6" fill="none" stroke="#c49a62" stroke-width="1.4"/>
      <path d="M70 80 Q78 76 80 84 Q74 86 70 80 Z" fill="#5cb84a"/>`,
    sten: u => `<defs><radialGradient id="${u}r" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#dfe3e8"/><stop offset="1" stop-color="#7c8794"/></radialGradient></defs>
      <ellipse cx="50" cy="99" rx="44" ry="5" fill="rgba(0,0,0,.2)"/>
      <path d="M8 100 Q4 76 22 66 Q34 58 52 60 Q74 58 86 68 Q98 82 92 100 Z" fill="url(#${u}r)"/>
      <path d="M28 70 Q40 65 52 67" stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M60 80 L66 86 L64 94" stroke="rgba(0,0,0,.2)" stroke-width="1.4" fill="none"/>
      <path d="M14 92 Q24 86 34 90 Q28 96 14 92 Z" fill="#6cbf4e" opacity=".9"/>`,
    kruka: u => `<defs><linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b4542e"/><stop offset=".4" stop-color="#e2845a"/><stop offset="1" stop-color="#9a4424"/></linearGradient></defs>
      <ellipse cx="50" cy="99" rx="34" ry="5" fill="rgba(0,0,0,.2)"/>
      <g stroke="#3f8a2e" stroke-width="2.4" fill="none"><path d="M24 64 Q20 54 14 48"/><path d="M76 64 Q80 54 86 48"/></g>
      <g><circle cx="14" cy="46" r="6" fill="#ffd23f"/><circle cx="14" cy="46" r="2.4" fill="#e07a1f"/><circle cx="86" cy="46" r="6" fill="#ff7ab0"/><circle cx="86" cy="46" r="2.4" fill="#fff0a0"/></g>
      <path d="M18 68 L82 68 L74 100 L26 100 Z" fill="url(#${u}k)"/>
      <rect x="14" y="62" width="72" height="10" rx="3" fill="url(#${u}k)"/><rect x="14" y="62" width="72" height="3" rx="1.5" fill="rgba(255,255,255,.3)"/>
      <path d="M36 82 L64 82" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`
  };
  const SPOT_ORDER = ['buske', 'stubbe', 'sten', 'kruka', 'buske', 'sten', 'stubbe', 'kruka', 'buske'];
  const SAY = {hamster: 'Hamstern!', mus: 'Musen!', kanin: 'Kaninen!', igelkott: 'Igelkotten!', ekorre: 'Ekorren!', groda: 'Grodan!', rav: 'Wow! Du hittade räven!', uggla: 'Wow! Du hittade ugglan!', enhorning: 'Wow! Du hittade enhörningen!'};

  // Liten: färre gömställen, djuren tittar fram länge och kommer ett i taget.
  // Stor: fler gömställen, lite snabbare, ibland två samtidigt.
  const LEVELS = {
    small: {cols: 3, rows: 2, every: 1700, stay: 2800, peek: 800, maxUp: 1, total: 15},
    big:   {cols: 3, rows: 3, every: 1150, stay: 2000, peek: 550, maxUp: 2, total: 20}
  };

  // Ängen bakom: himmel, sol, moln, kullar och blommor i gräset.
  const BG = `<svg class="ka-bg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="kabgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient>
      <linearGradient id="kabgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad874"/><stop offset="1" stop-color="#5fae45"/></linearGradient>
      <radialGradient id="kabgSun"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="600" fill="url(#kabgS)"/>
    <circle cx="680" cy="70" r="70" fill="url(#kabgSun)"/><circle cx="680" cy="70" r="30" fill="#ffe35a"/>
    <g fill="#fff" opacity=".9"><path d="M90 90 Q100 62 130 70 Q150 50 175 70 Q205 66 205 90 Z"/><path d="M400 60 Q410 40 432 46 Q446 30 466 46 Q490 44 490 62 Z"/></g>
    <path d="M0 210 Q120 150 260 190 Q380 140 520 185 Q660 140 800 190 L800 600 L0 600 Z" fill="#7cc35c"/>
    <path d="M0 240 Q150 200 320 232 Q500 200 640 230 Q730 214 800 226 L800 600 L0 600 Z" fill="url(#kabgG)"/>
    <g stroke="#4f9a35" stroke-width="2" stroke-linecap="round">${Array.from({length: 46}, (_, i) => { const x = (i * 173) % 800, y = 260 + (i * 97) % 330; return `<path d="M${x} ${y} l-3 -9 M${x} ${y} l3 -10 M${x} ${y} l7 -7"/>`; }).join('')}</g>
    ${Array.from({length: 22}, (_, i) => { const x = (i * 211 + 40) % 800, y = 280 + (i * 131) % 300, c = ['#fff', '#ffd23f', '#ff8fc8', '#b48cff'][i % 4]; return `<g transform="translate(${x} ${y})"><circle r="3.4" cy="-4" fill="${c}"/><circle r="3.4" cx="4" fill="${c}"/><circle r="3.4" cy="4" fill="${c}"/><circle r="3.4" cx="-4" fill="${c}"/><circle r="2.4" fill="#f2a32e"/></g>`; }).join('')}
  </svg>`;

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small';
    const L = LEVELS[level], N = L.cols * L.rows;
    const store = opts.storage || {get(){ return null; }, set(){}};
    let album = {};
    try{ album = JSON.parse(store.get('album') || '{}') || {}; }catch(e){ album = {}; }
    const saveAlbum = () => { try{ store.set('album', JSON.stringify(album)); }catch(e){} };

    if(!document.getElementById('ka-css')){
      const s = document.createElement('style'); s.id = 'ka-css'; s.textContent = CSS; document.head.append(s);
    }

    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'ka';
    el.innerHTML = `
      <div class="ka-top"><div class="ka-title">Kurragömma</div><div class="ka-right"><button type="button" class="ka-albbtn" aria-label="Djuralbumet">📖 Djuren</button><div class="ka-score" aria-live="polite">⭐ 0</div></div></div>
      <div class="ka-field">${BG}<div class="ka-grid" role="group" aria-label="Gömställena"></div></div>
      <div class="ka-start on"><div class="ka-peekrow">${['hamster', 'kanin', 'igelkott'].map(id => animalSvg(ANIMALS.find(a => a.id === id))).join('')}</div><button type="button" class="ka-play" aria-label="Börja">▶</button></div>
      <div class="ka-end" role="dialog" aria-live="polite"><div class="stars">⭐⭐⭐</div><div class="big">Bra jobbat!</div><div class="got"></div><div class="news"></div><div class="row"><button type="button" class="again">Spela igen</button><button type="button" class="sec alb">📖 Djuren</button></div></div>
      <div class="ka-alb" role="dialog" aria-label="Djuralbumet"><h2>Djuren du har hittat</h2><div class="ka-cards"></div><button type="button" class="close">Stäng</button></div>`;
    root.append(el);
    const grid = el.querySelector('.ka-grid'), field = el.querySelector('.ka-field'), scoreEl = el.querySelector('.ka-score');
    const startEl = el.querySelector('.ka-start'), endEl = el.querySelector('.ka-end'), albEl = el.querySelector('.ka-alb');

    // ---------- Ljud och röst ----------
    let ac = null;
    function tone(freqs, vol, type, gap){
      if(!opts.sound) return;
      try{
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if(ac.state === 'suspended') ac.resume();
        freqs.forEach((f, i) => {
          const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (gap || 0.1);
          o.type = type || 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.3);
        });
      }catch(e){}
    }
    function speak(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE'; u.rate = 1;
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }

    // ---------- Gömställena ----------
    const holes = Array.from({length: N}, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ka-hole'; b.setAttribute('aria-label', 'Gömställe ' + (i + 1));
      const u = 'kas' + (++uidN), spot = SPOT_ORDER[i % SPOT_ORDER.length];
      b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><clipPath id="${u}c"><rect x="-20" y="-40" width="140" height="132"/></clipPath>
          <radialGradient id="${u}g"><stop offset="0" stop-color="#fff6a8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></radialGradient></defs>
        <circle class="ka-glow" cx="50" cy="40" r="46" fill="url(#${u}g)"/>
        <g clip-path="url(#${u}c)"><g class="ka-mover"><g class="ka-bob"></g></g></g>
        <g>${SPOTS[spot](u)}</g>
        <g class="ka-puff" fill="#e8dcc8"><circle cx="34" cy="64" r="7"/><circle cx="50" cy="60" r="9"/><circle cx="66" cy="64" r="7"/></g>
      </svg><span class="ka-star">⭐</span>`;
      b.addEventListener('pointerdown', e => { e.preventDefault(); hit(i); });
      b.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); hit(i); } });
      grid.append(b);
      // Blinkningarna sprids ut så att alla djur inte blinkar samtidigt.
      return {b, bob: b.querySelector('.ka-bob'), up: false, timer: null, peekT: null, animal: null, blink: (i * 0.73) % 3.6};
    });

    function layout(){
      const W = field.clientWidth - 24, H = field.clientHeight - 24, gap = 10;
      const size = Math.max(60, Math.floor(Math.min((W - gap * (L.cols - 1)) / L.cols, (H - gap * (L.rows - 1)) / L.rows)));
      grid.style.gridTemplateColumns = `repeat(${L.cols}, ${size}px)`;
      grid.style.gridAutoRows = size + 'px';
      el.querySelectorAll('.ka-star').forEach(s => s.style.fontSize = Math.round(size * 0.28) + 'px');
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null;
    if(ro) ro.observe(field); else window.addEventListener('resize', layout);
    layout();

    // ---------- Albumet ----------
    // Djur man inte har hittat än syns som en skugga med frågetecken.
    function renderAlbum(){
      el.querySelector('.ka-cards').innerHTML = ANIMALS.map(a => {
        const n = album[a.id] || 0;
        return `<div class="ka-card${n ? '' : ' no'}${a.rare ? ' rare' : ''}">${animalSvg(a)}<div class="n">${n ? a.name : '???'}</div><div class="c">${n ? (n === 1 ? '1 gång' : n + ' gånger') : a.rare ? 'Ovanlig' : 'Inte hittad'}</div></div>`;
      }).join('');
    }
    const openAlbum = () => { renderAlbum(); albEl.classList.add('on'); };
    el.querySelector('.ka-albbtn').addEventListener('click', openAlbum);
    el.querySelector('.ka-end .alb').addEventListener('click', openAlbum);
    albEl.querySelector('.close').addEventListener('click', () => albEl.classList.remove('on'));

    // ---------- Omgången ----------
    let running = false, shown = 0, found = 0, spawnTimer = null, paused = false, rareAt = -1, news = [];

    function begin(){
      startEl.classList.remove('on'); endEl.classList.remove('on'); albEl.classList.remove('on');
      shown = 0; found = 0; news = []; scoreEl.textContent = '⭐ 0';
      // Ungefär varannan omgång kommer ett ovanligt djur, någon gång mitt i omgången.
      rareAt = Math.random() < 0.55 ? 3 + Math.floor(Math.random() * (L.total - 5)) : -1;
      holes.forEach(h => { clearTimeout(h.timer); clearTimeout(h.peekT); h.up = false; h.b.classList.remove('up', 'peek', 'found', 'rare', 'puff'); });
      running = true;
      tone([392, 523]);
      spawnTimer = setTimeout(spawn, 600);
    }

    function spawn(){
      if(!running || paused) return;
      const upNow = holes.filter(h => h.up).length;
      if(shown < L.total && upNow < L.maxUp && holes.some(h => !h.up && !h.b.classList.contains('found'))){
        const free = holes.map((h, i) => i).filter(i => !holes[i].up && !holes[i].b.classList.contains('found'));
        const i = free[Math.floor(Math.random() * free.length)];
        const h = holes[i];
        const rare = shown === rareAt;
        const a = rare ? RARE[Math.floor(Math.random() * RARE.length)] : COMMON[Math.floor(Math.random() * COMMON.length)];
        h.animal = a;
        h.bob.innerHTML = a.svg('kaa' + (++uidN));
        const ey = h.bob.querySelector('.ka-eyes'); if(ey) ey.style.animationDelay = h.blink + 's';
        h.b.classList.remove('found', 'puff'); h.b.classList.toggle('rare', !!rare);
        h.b.setAttribute('aria-label', a.name + ' tittar fram');
        // Först sticker öronen fram, sedan tittar hela djuret upp.
        h.up = true; h.b.classList.add('peek');
        if(rare) tone([1319, 1568, 1976, 2637], 0.07, 'sine', 0.07); else tone([880], 0.05, 'triangle');
        h.peekT = setTimeout(() => { if(h.up){ h.b.classList.remove('peek'); h.b.classList.add('up'); } }, L.peek);
        shown++;
        h.timer = setTimeout(() => down(i), L.peek + L.stay + (rare ? 900 : 0));
      }
      if(shown >= L.total){ checkEnd(); return; }
      spawnTimer = setTimeout(spawn, L.every * (0.8 + Math.random() * 0.4));
    }

    function puff(h){ h.b.classList.remove('puff'); void h.b.offsetWidth; h.b.classList.add('puff'); setTimeout(() => h.b.classList.remove('puff'), 650); }

    function down(i){
      const h = holes[i];
      clearTimeout(h.timer); clearTimeout(h.peekT);
      h.up = false; h.b.classList.remove('up', 'peek'); puff(h);
      h.b.setAttribute('aria-label', 'Gömställe ' + (i + 1));
      checkEnd();
    }

    function hit(i){
      const h = holes[i];
      if(!running || !h.up) return;
      clearTimeout(h.timer); clearTimeout(h.peekT);
      h.up = false;
      found++;
      const a = h.animal;
      if(!album[a.id]) news.push(a);
      album[a.id] = (album[a.id] || 0) + 1; saveAlbum();
      scoreEl.textContent = '⭐ ' + found;
      scoreEl.classList.remove('bump'); void scoreEl.offsetWidth; scoreEl.classList.add('bump');
      h.b.classList.remove('peek', 'found'); void h.b.offsetWidth; h.b.classList.add('up', 'found');
      if(a.rare) tone([784, 988, 1175, 1568, 1976], 0.12, 'sine', 0.08); else tone([600 + Math.random() * 300, 900 + Math.random() * 200], 0.12);
      speak(SAY[a.id] || a.name);
      // Djuret blir glatt och fnissar en stund och kryper sedan ned.
      h.timer = setTimeout(() => { h.b.classList.remove('up', 'found', 'rare'); puff(h); h.b.setAttribute('aria-label', 'Gömställe ' + (i + 1)); checkEnd(); }, a.rare ? 1400 : 1000);
    }

    function checkEnd(){
      if(!running || shown < L.total || holes.some(h => h.up || h.b.classList.contains('found'))) return;
      running = false;
      clearTimeout(spawnTimer);
      tone([523, 659, 784, 1047]);
      endEl.querySelector('.got').textContent = '⭐ ' + found;
      endEl.querySelector('.news').innerHTML = news.length ? '<span>Nytt i albumet:</span>' + news.map(a => animalSvg(a)).join('') : '';
      setTimeout(() => { endEl.classList.add('on'); if(news.length) speak(news.length <= 3 ? 'Nytt i albumet: ' + news.map(a => a.name.toLowerCase()).join(' och ') : news.length + ' nya djur i albumet!'); }, 400);
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }

    // Pausa om iPaden låses eller appen lämnas, och fortsätt sedan.
    function onVis(){
      if(document.visibilityState === 'hidden'){
        paused = true; clearTimeout(spawnTimer);
        holes.forEach(h => { if(h.up){ clearTimeout(h.timer); clearTimeout(h.peekT); h.up = false; h.b.classList.remove('up', 'peek'); } });
      }else if(paused){
        paused = false;
        if(running) spawnTimer = setTimeout(spawn, 800);
      }
    }
    document.addEventListener('visibilitychange', onVis);

    el.querySelector('.ka-play').addEventListener('click', begin);
    endEl.querySelector('.again').addEventListener('click', begin);

    return {
      stop(){
        running = false; clearTimeout(spawnTimer);
        holes.forEach(h => { clearTimeout(h.timer); clearTimeout(h.peekT); });
        document.removeEventListener('visibilitychange', onVis);
        if(ro) ro.disconnect(); else window.removeEventListener('resize', layout);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
        try{ if(ac) ac.close(); }catch(e){}
        root.innerHTML = '';
      },
      _test: {holes: () => holes, hit, album: () => album, begin, running: () => running}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'kurragomma', title: 'Kurragömma', icon: '🐹',
    about: 'Djur gömmer sig bakom buskar, stubbar, stenar och blomkrukor. Först sticker öronen fram, sedan tittar djuret upp – tryck för att hitta det, så säger rösten vad djuret heter. Ibland kommer ett ovanligt djur: räv, uggla eller enhörning. Alla djur samlas i albumet 📖. Missar man kryper djuret bara ned igen. Liten: 6 gömställen, 15 djur, långsamt. Stor: 9 gömställen, 20 djur, ibland två samtidigt.',
    start
  });
})();

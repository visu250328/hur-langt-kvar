/* Bygg bilen – välj sportbil, SUV eller lastbil och byt färg, dekor, tak, vinge, motorhuv, lampor,
   fälgar och motor. Starta motorn och varva med gaspedalen. Allt ritas och alla ljud skapas i enheten.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.bg{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.bg-top{display:flex;align-items:center;gap:10px;min-height:48px;flex-wrap:wrap}
.bg-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.bg-btn{border:2px solid var(--line,#C6D1DF);background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;border-radius:999px;padding:5px 14px;cursor:pointer}
.bg-btn.done{border:0;background:var(--done,#F2B33D);color:#2B1E00;font-weight:800}
.bg-home{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px}
.bg-h2{font-size:1.2rem;font-weight:800;margin:2px 4px 0}
.bg-garage{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.bg-slot{position:relative;border:0;background:var(--card,#fff);border-radius:18px;cursor:pointer;padding:6px 6px 8px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit;color:inherit;min-height:96px}
.bg-slot svg{width:100%;height:auto;pointer-events:none}
.bg-slot .nm{font-weight:800;font-size:.95rem}
.bg-slot:not(.empty){background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,0) 40%),linear-gradient(#a9bbcc,#d3dde6 66%,#8f9aa6 66%,#b9c2cb);color:#1D2842;box-shadow:inset 0 0 0 3px #7d8a99,0 3px 6px rgba(20,34,56,.2)}
.bg-slot.empty{background:linear-gradient(rgba(255,255,255,.35),rgba(20,34,56,.18)),repeating-linear-gradient(#c5cfd9 0 12px,#aab6c3 12px 13px,#dbe2e9 13px 15px);color:#33415a;box-shadow:inset 0 0 0 4px #7d8a99,inset 0 9px 12px rgba(20,34,56,.35);border:0;cursor:default;justify-content:center;font-weight:800;text-shadow:0 1px 0 rgba(255,255,255,.7)}
.bg-slot.empty span{font-size:.9rem}
.bg-del{position:absolute;top:4px;right:4px;border:0;border-radius:999px;background:#eef1f5;font:inherit;font-size:.85rem;font-weight:800;padding:4px 8px;cursor:pointer;color:#1D2842}
.bg-del.sure{background:#e8473c;color:#fff}
.bg-types{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;align-content:start}
.bg-type{border:0;background:var(--card,#fff);border-radius:24px;cursor:pointer;padding:12px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;gap:8px;font:inherit;color:inherit}
.bg-type{background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,0) 40%),linear-gradient(#a9bbcc,#d3dde6 66%,#8f9aa6 66%,#b9c2cb);color:#1D2842}
.bg-type svg{width:100%;height:auto}
.bg-type .nm{font-weight:800;font-size:1.2rem}
.bg-main{flex:1;min-height:0;display:flex;gap:12px}
.bg-main.port{flex-direction:column}
.bg-stage{flex:1 1 58%;min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px}
.bg-car{flex:1;min-height:0;border-radius:24px;background:#93a5b8;position:relative;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(20,34,56,.25);display:grid;place-items:center}
.bg-car svg{width:98%;height:96%;position:relative;z-index:1}
.bg-back{position:absolute;inset:0;width:100%;height:100%;z-index:0}
.bg-hud,.bg-yay{z-index:4}
.bg-car.flash::after{z-index:5}
.bg-gl{position:absolute;inset:0;width:100%;height:100%;z-index:1;display:block;touch-action:none;cursor:grab;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.bg-gl:active{cursor:grabbing}.driving .bg-gl{cursor:default;pointer-events:none}
@media (max-height:500px),(max-width:500px){.bg-stage{overflow:auto}.bg-stage .bg-car{flex:1 0 210px}}
.bg-car svg.over{z-index:2;pointer-events:none}
.bg-mini3{display:block;width:100%;height:auto;pointer-events:none;border-radius:11px}
.bg-opt>.bg-mini3{background:linear-gradient(#dfe8f0,#f5f8fa 60%,#c3cbd4)}
.bg-ctrl{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.bg-tach{width:170px;height:104px}
.bg-start{width:92px;height:92px;border-radius:50%;border:0;cursor:pointer;font:inherit;font-weight:900;font-size:1rem;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.35);background:radial-gradient(circle at 38% 26%,#b6f5c2,#4cc468 34%,#1f8637 78%,#145f26);box-shadow:inset 0 -5px 9px rgba(0,0,0,.35),inset 0 3px 5px rgba(255,255,255,.55),0 0 0 3px #2a2f37,0 0 0 8px #c3cad3,0 0 0 9px #7d8792,0 5px 9px 8px rgba(20,34,56,.22);margin:0 6px}
.bg-start.on{background:radial-gradient(circle at 38% 26%,#ffc3ba,#f2564a 34%,#b3261d 78%,#7d150f)}
.bg-gas{width:84px;height:120px;border:0;border-radius:16px;cursor:pointer;font:inherit;font-weight:900;color:#fff;text-shadow:0 1px 3px #000,0 0 6px #000;background:radial-gradient(circle at 50% 38%,#fff 0 1.4px,#59626e 2px 5px,transparent 5.6px) 0 4px/28px 24px,linear-gradient(100deg,#8d97a3,#3d4550 30%,#23282f 72%,#4d5662);
  box-shadow:inset 0 0 0 3px #aab4bf,inset 0 0 0 5px #20252c,0 5px 9px rgba(20,34,56,.35);transform-origin:50% 100%;transition:transform .08s;touch-action:none}
.bg-vatten,.bg-rk{width:96px;height:96px;border:0;border-radius:50%;cursor:pointer;font:inherit;font-weight:900;font-size:.95rem;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45);touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;background:radial-gradient(circle at 38% 26%,#c4ecff,#46aef0 36%,#1766b4 78%,#0d4580);box-shadow:inset 0 -5px 9px rgba(0,0,0,.35),inset 0 3px 5px rgba(255,255,255,.55),0 0 0 3px #2a2f37,0 0 0 8px #c3cad3,0 0 0 9px #7d8792,0 5px 9px 8px rgba(20,34,56,.22);margin:0 10px}
.bg-vatten b,.bg-rk b{font-size:1.7rem}
.bg-drift{background:radial-gradient(circle at 38% 26%,#ffd0ec,#ff58b8 36%,#c01a80 78%,#7a0c50)}
.bg-nos{position:relative;background:radial-gradient(circle at 38% 26%,#ffe3b0,#ff9a2a 36%,#d8480c 78%,#8a2a06)}
.bg-nos.tom{filter:grayscale(.85) brightness(.85)}
.bg-vatten.down,.bg-rk.down{transform:scale(.94);filter:brightness(1.15)}
.washing .bg-vatten,.washing .bg-rk{display:none}
.bg-gas.down{transform:perspective(300px) rotateX(18deg)}
.bg-gas:disabled{opacity:.4;cursor:default}
.bg-fuelg{width:100px;height:50px;align-self:center}
.bg-car .bg-world{width:100%;height:100%}
.bg:not(.driving) .bg-speedo,.bg:not(.driving) .bg-shift{display:none}
.bg-gear{width:50px;font-size:1.5rem;font-weight:900}
.bg-mini.bg-gear[aria-pressed="true"]{background:#1D2842;color:#fff;box-shadow:0 0 0 3px #f5c02e}
.bg-brake{background:radial-gradient(circle at 50% 38%,#fff 0 1.4px,#d0665c 2px 5px,transparent 5.6px) 0 4px/28px 24px,linear-gradient(100deg,#e0685c,#9c2e25 30%,#6a1711 72%,#b0443a)}
.bg.driving .bg-panel,.bg.driving [data-a="types"],.bg.driving [data-a="done"],.bg.driving [data-a="drive"]{display:none}
.bg:not(.driving) [data-a="garage"],.bg:not(.driving) [data-a="night"],.bg:not(.driving) .bg-brake{display:none}
.bg-mini b.ic{font-weight:400}
.bg-mini[data-a="fill"].on{background:#e6f3ff;box-shadow:inset 0 0 0 3px #2f6fd6;color:#1D2842}
.bg-note{position:absolute;left:50%;top:5%;transform:translateX(-50%);background:#fff;color:#1D2842;font-weight:800;border-radius:14px;padding:8px 16px;box-shadow:0 4px 12px rgba(0,0,0,.18);
  opacity:0;transition:opacity .25s;pointer-events:none;text-align:center;max-width:90%;z-index:6}
.bg-note.on{opacity:1}
.bg-group{display:flex;gap:4px;padding:4px;border-radius:18px;background:var(--card,#fff);box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.bg-mini{width:56px;height:60px;border:0;border-radius:14px;cursor:pointer;background:transparent;font:inherit;font-size:1.5rem;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:inherit}
.bg-mini span{font-size:.62rem;font-weight:800}
.bg-mini[aria-pressed="true"]{background:#fff3c4;box-shadow:inset 0 0 0 3px #f5c02e;color:#1D2842}
.bg-mini.blink[aria-pressed="true"]{background:#e6f8ea;box-shadow:inset 0 0 0 3px #2fb553;color:#1D2842}
.bg-siren[aria-pressed="true"]{box-shadow:inset 0 0 0 3px #2f6fd6;background:#dce9ff;color:#1D2842}
.bg-horn{transition:opacity .2s,transform .1s}
.bg-horn:active{transform:scale(.92)}
.bg-horn.wait{opacity:.4;cursor:default}
.bg-panel{flex:1 1 42%;min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px}
.bg-tabs{display:flex;gap:6px;flex-wrap:wrap}
.bg-tab{border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;border-radius:14px;padding:5px 9px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);font-size:.9rem;display:flex;align-items:center;gap:4px}
.bg-tab .ic{font-size:1.25rem;line-height:1}
.bg-tab[aria-pressed="true"]{box-shadow:inset 0 0 0 4px var(--accent,#2F6FD6)}
.bg-opts{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px;align-content:start;padding:2px}
.bg-opt{border:0;background:var(--card,#fff);color:inherit;font:inherit;border-radius:16px;cursor:pointer;padding:6px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;gap:3px}
.bg-opt svg{width:100%;height:auto;pointer-events:none;border-radius:11px}
.bg-opt>svg{background:linear-gradient(#dfe8f0,#f5f8fa 60%,#c3cbd4)}
.bg-opt .lb{font-weight:800;font-size:.85rem;line-height:1.1;text-align:center}
.bg-opt .sub{font-size:.75rem;opacity:.7;text-align:center}
.bg-opt .eng{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/10;border-radius:12px;background:linear-gradient(#e9edf2,#cfd5dd);padding:4px;box-sizing:border-box}
.bg-opt .eng svg{width:100%;height:100%}
.bg-opt .eng .en{font-size:1.5rem;font-weight:900;line-height:1}
.bg-opt .eng .pp{font-size:.8rem;letter-spacing:2px;opacity:.7;margin-top:4px}
.bg-opt[aria-pressed="true"]{box-shadow:inset 0 0 0 5px var(--done,#F2B33D)}
.bg-step{grid-column:1/-1;display:flex;align-items:center;gap:10px;background:var(--card,#fff);border-radius:18px;padding:10px 12px;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.bg-step .nm{font-weight:800;width:104px;font-size:1.05rem}
.bg-stepbtn{width:56px;height:56px;flex:none;border-radius:50%;border:0;cursor:pointer;font:inherit;font-size:2rem;font-weight:900;line-height:1;color:#fff;background:var(--accent,#2F6FD6)}
.bg-stepbtn:disabled{opacity:.3;cursor:default}
.bg-step .lv{flex:1;display:flex;gap:5px;align-items:flex-end;min-width:80px}
.bg-step .lv i{flex:1;border-radius:4px;background:var(--line,#C6D1DF)}
.bg-step .lv i.on{background:var(--done,#F2B33D)}
.bg-step .lv i.zero{box-shadow:0 0 0 2px #1D2842}
.bg-reset{grid-column:1/-1;justify-self:start}
.bg-gh{grid-column:1/-1;font-weight:800;font-size:1rem;margin:6px 2px 0;display:flex;align-items:baseline;gap:8px}
.bg-gh small{font-weight:600;opacity:.65;font-size:.8rem}
.bg-tab.sp:not([aria-pressed="true"]){box-shadow:inset 0 0 0 3px var(--done,#F2B33D)}
.bg-sw::after{content:"";position:absolute;left:17%;top:9%;width:50%;height:34%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.85),rgba(255,255,255,.08));transform:rotate(-22deg)}
.bg-sw{position:relative;border:0;border-radius:50%;width:58px;height:58px;cursor:pointer;justify-self:center;box-shadow:inset -5px -8px 13px rgba(0,0,0,.42),inset 4px 5px 9px rgba(255,255,255,.4),0 3px 5px rgba(20,34,56,.3)}
.bg-sw[aria-pressed="true"]{box-shadow:inset -5px -8px 13px rgba(0,0,0,.42),inset 4px 5px 9px rgba(255,255,255,.4),0 0 0 4px var(--card,#fff),0 0 0 8px var(--accent,#2F6FD6)}
.bg button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.bg-hud{position:absolute;top:10px;right:12px;display:none;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 14px;font-weight:900;font-size:1.3rem;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.bg.driving .bg-hud{display:block}
.bg-hud.bump{animation:bg-bump .35s ease}
@keyframes bg-bump{50%{transform:scale(1.25)}}
.bg-luckor{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:8px;z-index:4}
.bg-luckor:empty,.driving .bg-luckor,.washing .bg-luckor{display:none}
.bg-lucka{border:0;border-radius:16px;padding:5px 11px 6px;min-width:78px;cursor:pointer;font:inherit;font-weight:800;font-size:.74rem;line-height:1.1;color:#1D2842;background:rgba(255,255,255,.93);box-shadow:0 2px 8px rgba(0,0,0,.28);display:flex;flex-direction:column;align-items:center;gap:1px;white-space:nowrap}
.bg-lucka i{width:56px;height:27px;display:block;pointer-events:none;background:center/contain no-repeat}
.bg-lucka[aria-pressed="true"]{background:#fff3c4;box-shadow:inset 0 0 0 3px #f5c02e,0 2px 8px rgba(0,0,0,.28)}
@media (max-height:500px),(max-width:500px){.bg-lucka{min-width:0;padding:4px 7px;font-size:.62rem}.bg-lucka i{width:42px;height:20px}}
.bg-washbar{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:none;gap:10px;z-index:3}
.bg.washing .bg-washbar{display:flex}
.bg.washing .bg-panel,.bg.washing .bg-ctrl,.bg.washing [data-a="drive"],.bg.washing [data-a="types"],.bg.washing [data-a="done"],.bg.washing [data-a="wash"]{display:none}
.bg.washing .bg-car{cursor:crosshair;touch-action:none}
.bg-tool{border:0;border-radius:18px;padding:10px 16px;font:inherit;font-weight:800;font-size:1.1rem;background:var(--card,#fff);box-shadow:inset 0 0 0 3px var(--line,#C6D1DF);cursor:pointer;display:flex;align-items:center;gap:6px}
.bg-tool[aria-pressed="true"]{box-shadow:inset 0 0 0 5px var(--done,#F2B33D)}
.bg-tool .ic{font-size:1.6rem}
.bg-tool.ok{background:var(--done,#F2B33D);color:#2B1E00;box-shadow:none}
.bg:not(.dirty) [data-a="wash"],.bg.driving [data-a="wash"],.bg.driving [data-a="reset"],.bg.washing [data-a="reset"]{display:none}
.bg-btn.sure{background:#e8473c;color:#fff}
.bg-yay{position:absolute;left:0;right:0;top:6%;display:none;flex-direction:column;align-items:center;pointer-events:none}
.bg-yay.on{display:flex}
.bg-yay .big{font-size:clamp(2rem,6vmin,3.4rem);font-weight:800;line-height:1;text-shadow:0 0 14px #fff,0 0 4px #fff}
.bg-car.flash::after{content:"";position:absolute;inset:0;background:#fff;animation:bg-flash .5s ease-out forwards}
.bg-lit .rl{fill:#fffef0}.bg-lit .rg{opacity:.85}.bg-lit .rb{opacity:.35}.bg-lit .ts{fill:#ffe45c}
.driving .bg-lit .rb{opacity:0}
.bg-blink-a .la{opacity:1}.bg-blink-a .lb{opacity:.25}.bg-blink-b .la{opacity:.25}.bg-blink-b .lb{opacity:1}
@keyframes bg-flash{from{opacity:.9}to{opacity:0}}
@media (prefers-reduced-motion: reduce){ .bg-car.flash::after{animation:none;opacity:0} }`;

  // ---------- Biltyperna, sedda från sidan, fronten åt höger (500 × 260) ----------
  const TYPES = {
    // Sportbilen: en egen kompakt mittmotorcoupé i den nya ritstilen. Kort front med skärmar som reser sig över
    // huven, kupén mitt på med ett långt rutparti och lutande framruta, tak som flyter ut i en sluttande
    // motorkåpa, korta överhäng, rundade bakskärmar och ett stort skulpterat luftintag framför bakhjulet.
    // Ingen grill och inga emblem från riktiga märken.
    sport: {name: 'Sportbil',
      body: 'M70 230 L60 226 Q54 220 54 208 L56 192 Q58 180 65 174 L62 168 Q70 164 88 164 Q126 162 162 151 Q196 138 224 127 Q246 119 268 118 Q292 118 308 125 Q332 138 352 153 Q360 158 374 160 Q410 162 440 172 Q464 180 472 193 L472 206 Q470 216 460 220 L425 222 L425 213 A41 41 0 0 0 343 213 L343 228 L188 229 L188 213 A42 42 0 0 0 104 213 L104 226 L84 228 Z',
      win: 'M192 147 Q214 131 248 124 L276 123 Q294 124 306 131 L344 155 L232 156 Q206 154 192 147 Z',
      hq: {arch: [42, 41], archY: 213, wellBottom: 228, scoop: [306, 214], badge: [88, 190],
        paint: (P, c, id) => `
          <path d="M314 172 Q262 168 222 168 Q210 194 218 220 L306 220 Q296 194 314 172 Z" fill="url(#${id}sc)"/>
          <path d="M314 171.5 Q262 167.5 222 167.5" stroke="${P.hi}" stroke-width="1.5" fill="none" opacity=".9"/>
          <path d="M306 220 Q296 196 312 174" stroke="${P.hi}" stroke-width="1" fill="none" opacity=".35"/>
          <path d="M224 168 Q204 167 194 178 Q188 196 192 220 L218 220 Q210 194 224 168 Z" fill="#0b0c0f"/>
          <path d="M220 172 Q206 173 198 182 Q194 198 196 218 L214 218 Q208 194 220 172 Z" fill="url(#${id}cf)"/>
          <path d="M96 194 Q146 158 196 184" stroke="#fff" stroke-width="2.4" fill="none" opacity=".35" stroke-linecap="round"/>
          <path d="M98 199 Q146 165 194 189" stroke="${P.xd}" stroke-width="3" fill="none" opacity=".22"/>
          <path d="M338 186 Q384 162 430 186" stroke="#fff" stroke-width="2.2" fill="none" opacity=".4" stroke-linecap="round"/>
          <path d="M340 191 Q384 169 428 191" stroke="${P.xd}" stroke-width="2.5" fill="none" opacity=".2"/>
          <path d="M62 167 Q70 165.5 88 165.5 Q126 164 162 153 Q200 139 228 128" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M375 162 Q410 164 440 174 Q462 181 468 190" stroke="#fff" stroke-width="2.2" fill="none" opacity=".6" stroke-linecap="round"/>
          <ellipse cx="404" cy="166" rx="30" ry="4" fill="url(#${id}sp)" transform="rotate(7 404 166)"/>
          <ellipse cx="274" cy="120" rx="20" ry="3" fill="url(#${id}sp)"/>
          <ellipse cx="166" cy="149" rx="26" ry="3" fill="url(#${id}sp)" transform="rotate(-15 166 149)" opacity=".75"/>`,
        carbon: (id, c) => `
          <path d="M188 220 L343 220 L343 229 L188 230 Z" fill="url(#${id}cf)"/><path d="M190 220 L343 219.5" stroke="${mix(c, -0.1)}" stroke-width="1.2"/>
          <path d="M50 212 L104 213 L104 232 L50 232 Z" fill="url(#${id}cf)"/>
          ${[66, 78, 90].map(x => `<path d="M${x} 214 L${x - 4} 232" stroke="#3b3f45" stroke-width="2"/>`).join('')}
          <path d="M425 212 L476 206 L476 224 L425 224 Z" fill="url(#${id}cf)"/><path d="M430 219 L478 213" stroke="#5b6068" stroke-width="1.4"/>
          <path d="M442 198 L470 195 L469 204 L444 206 Z" fill="#0b0c0f"/><path d="M444 200 L468 197.5 L467.5 203 L445 204.5 Z" fill="url(#${id}cf)"/>`,
        seams: P => `<g stroke="${P.xd}" stroke-width="1.1" fill="none" opacity=".85">
            <path d="M342 158 Q346 186 340 220"/><path d="M232 155 Q226 162 226 168"/><path d="M66 172 Q96 168 124 161"/><path d="M376 161 Q382 168 381 175"/></g>
          <rect x="278" y="177" width="16" height="3.2" rx="1.6" fill="${P.dd}"/><rect x="278" y="177" width="16" height="1.1" rx=".55" fill="${P.hi}" opacity=".6"/>`,
        glass: `<path d="M246 160 L290 116 L308 116 L264 160 Z" fill="#fff" opacity=".13"/><path d="M276 160 L320 116 L328 116 L284 160 Z" fill="#fff" opacity=".08"/>
          <path d="M192 151 Q270 146 346 154 L346 164 L192 164 Z" fill="#000" opacity=".3"/><path d="M210 138 Q232 127 260 125" stroke="#cfe3ff" stroke-width="1.2" fill="none" opacity=".5"/>
          <path d="M236 125 Q231 141 233 158" stroke="#0b0d10" stroke-width="4" fill="none"/>`,
        mirror: (P, c) => `<path d="M339 159 L342 154" stroke="#0b0d10" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M337 154 Q340 148.5 349 148.5 Q354 149 353.5 152 Q352.5 155 345 155 Z" fill="${c}" stroke="${P.xd}" stroke-width="1.1"/>
          <path d="M339.5 151.5 Q344 149.8 351 150" stroke="#fff" stroke-width="1" opacity=".75" fill="none"/>`},
      wheels: [[146, 208, 36], [384, 209, 35]], head: [462, 182], tail: [57, 177], roof: [272, 119], wing: [82, 163], hood: [404, 165],
      exhaust: [62, 229], mid: 192, band: 200, doorX: 280, front: 472},
    // SUV:n: en egen modern SUV i den nya stilen. Upprätt och robust med korta överhäng, lutande vindruta, långt
    // nästan plant tak med takreling, svarta stolpar så att taket ser ut att sväva, mörka skärmbreddare och
    // tröskelpaneler, en skarp skulderlinje under rutorna och en rak bakdel med takspoiler.
    suv: {name: 'SUV',
      body: 'M66 226 L60 218 Q56 210 57 196 L58 132 Q60 104 68 92 Q72 84 84 83 L300 80 Q316 80 326 88 L364 122 Q372 128 388 129 L446 134 Q466 138 470 152 L472 196 Q472 210 462 214 L432 216 L432 210 A46 46 0 0 0 340 210 L340 224 L184 225 L184 210 A48 48 0 0 0 88 210 L88 222 L76 226 Z',
      win: 'M88 94 L150 91 L150 124 L84 124 Q84 104 88 94 Z M160 91 L240 89 L240 124 L160 124 Z M250 89 L304 88 Q318 88 326 96 L352 124 L250 124 Z',
      hq: {arch: [48, 46], archY: 210, wellBottom: 226, grad: [80, 226], badge: [96, 160],
        housing: 'M-30 -7 L-2 -6 Q4 -5 5 0 L5 7 L-26 6 Q-31 0 -30 -7 Z', headT: 'translate(-2 0)', tailT: 'rotate(-90)',
        paint: (P, c, id) => `
          <path d="M70 136 Q260 132 448 138" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M70 140 Q260 136 448 142" stroke="${P.xd}" stroke-width="2.6" fill="none" opacity=".3"/>
          <path d="M92 186 Q260 182 336 186 M430 184 Q450 184 468 186" stroke="#fff" stroke-width="1.4" fill="none" opacity=".3"/>
          <path d="M370 126 Q420 130 446 136 Q462 140 468 150" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M70 92 Q76 86 90 85 L300 82" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>
          <ellipse cx="416" cy="131" rx="30" ry="3.5" fill="url(#${id}sp)" transform="rotate(5 416 131)"/>
          <ellipse cx="200" cy="82" rx="60" ry="3" fill="url(#${id}sp)" opacity=".8"/>
          <path d="M60 150 L60 196" stroke="#fff" stroke-width="1.5" opacity=".25"/>`,
        carbon: (id, c) => `
          <path d="M80 210 A56 56 0 0 1 192 210 L184 210 A48 48 0 0 0 88 210 Z" fill="#23262b"/><path d="M332 210 A54 54 0 0 1 440 210 L432 210 A46 46 0 0 0 340 210 Z" fill="#23262b"/>
          <path d="M80 210 A56 56 0 0 1 192 210 M332 210 A54 54 0 0 1 440 210" stroke="#3a3e45" stroke-width="1.2" fill="none"/>
          <path d="M184 210 L340 210 L340 226 L184 226 Z" fill="#23262b"/><path d="M184 210 L340 210" stroke="#3a3e45" stroke-width="1.2"/>
          <path d="M56 206 L88 206 L88 226 L56 226 Z M432 206 L476 204 L476 220 L432 220 Z" fill="#23262b"/>
          <path d="M440 210 L474 208" stroke="#9aa1aa" stroke-width="2.4"/><path d="M60 210 L86 210" stroke="#9aa1aa" stroke-width="2.4"/>
          <path d="M452 166 L471 165 L471 186 L452 186 Z" fill="#14161a"/>${[170, 175, 180].map(y => `<path d="M454 ${y} L470 ${y}" stroke="#3a3e45" stroke-width="1.5"/>`).join('')}`,
        seams: P => `<g stroke="${P.xd}" stroke-width="1.1" fill="none" opacity=".85">
            <path d="M155 92 L155 210"/><path d="M245 90 L245 210"/><path d="M354 124 Q358 160 352 206"/><path d="M380 130 Q386 136 384 144"/><path d="M64 120 L64 200"/></g>
          <rect x="149" y="89" width="12" height="36" fill="#14161a"/><rect x="239" y="87" width="12" height="38" fill="#14161a"/>
          <rect x="176" y="140" width="18" height="3.4" rx="1.7" fill="${P.dd}"/><rect x="262" y="140" width="18" height="3.4" rx="1.7" fill="${P.dd}"/>
          <rect x="176" y="140" width="18" height="1.2" rx=".6" fill="${P.hi}" opacity=".6"/><rect x="262" y="140" width="18" height="1.2" rx=".6" fill="${P.hi}" opacity=".6"/>
          <path d="M104 78 L106 82 M290 76 L292 80" stroke="#3a3e45" stroke-width="3"/><path d="M100 77 Q200 73 296 75" stroke="#9aa1aa" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M102 76 Q200 72 294 74" stroke="#e9ecef" stroke-width="1.2" fill="none"/>`,
        glass: `<path d="M110 130 L160 80 L178 80 L128 130 Z M200 130 L250 80 L268 80 L218 130 Z M282 130 L332 80 L340 80 L290 130 Z" fill="#fff" opacity=".12"/>
          <path d="M80 118 L360 118 L360 130 L80 130 Z" fill="#000" opacity=".3"/>`,
        mirror: (P, c) => `<path d="M352 124 L356 118" stroke="#0b0d10" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M350 118 Q352 110 364 110 Q371 111 370 115 Q369 120 358 120 Z" fill="${c}" stroke="${P.xd}" stroke-width="1.1"/>
          <path d="M352.5 114.5 Q358 112 367 112.5" stroke="#fff" stroke-width="1" opacity=".75" fill="none"/>`},
      wheels: [[136, 207, 37], [386, 207, 37]], head: [466, 147], tail: [62, 156], roof: [196, 79], wing: [80, 84], hood: [416, 131],
      exhaust: [64, 222], mid: 170, band: 182, doorX: 250, front: 472},
    // Pickupen: en egen pickup i den nya stilen. Hög motorhuv, upprätt hytt med lutande vindruta, flak med
    // svart flakkant och baklucka, mörka skärmbreddare, kromad list på stötfångarna och en skulderlinje som
    // löper från fronten längs hela flaket.
    lastbil: {name: 'Pickup',
      body: 'M48 226 L42 218 L42 140 Q42 134 48 134 L236 134 L238 96 Q240 86 252 85 L316 83 Q328 83 336 91 L370 124 Q378 130 394 131 L450 136 Q468 140 472 154 L474 198 Q474 212 462 216 L438 218 L438 210 A46 46 0 0 0 346 210 L346 224 L172 225 L172 210 A48 48 0 0 0 76 210 L76 222 L60 226 Z',
      win: 'M252 96 L310 94 Q322 94 330 102 L358 127 L252 127 Z',
      hq: {arch: [48, 46], archY: 210, wellBottom: 226, grad: [84, 226], badge: [214, 164],
        housing: 'M-30 -7 L-2 -6 Q4 -5 5 0 L5 7 L-26 6 Q-31 0 -30 -7 Z', headT: 'translate(-2 0)', tailT: 'rotate(-90)',
        paint: (P, c, id) => `
          <path d="M46 146 L236 146 Q340 144 450 148" stroke="#fff" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>
          <path d="M46 150 L236 150 Q340 148 450 152" stroke="${P.xd}" stroke-width="2.6" fill="none" opacity=".3"/>
          <path d="M376 128 Q420 132 450 138 Q466 142 470 152" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M242 98 Q244 89 254 88 L316 86" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M60 190 L236 190 M244 190 L344 190" stroke="#fff" stroke-width="1.4" opacity=".28"/>
          <ellipse cx="420" cy="133" rx="30" ry="3.5" fill="url(#${id}sp)" transform="rotate(5 420 133)"/>
          <ellipse cx="282" cy="85" rx="26" ry="2.6" fill="url(#${id}sp)" opacity=".8"/>`,
        carbon: (id, c) => `
          <path d="M68 210 A56 56 0 0 1 180 210 L172 210 A48 48 0 0 0 76 210 Z" fill="#23262b"/><path d="M338 210 A54 54 0 0 1 446 210 L438 210 A46 46 0 0 0 346 210 Z" fill="#23262b"/>
          <path d="M68 210 A56 56 0 0 1 180 210 M338 210 A54 54 0 0 1 446 210" stroke="#3a3e45" stroke-width="1.2" fill="none"/>
          <path d="M172 214 L346 214 L346 226 L172 226 Z" fill="#23262b"/>
          <path d="M40 204 L76 204 L76 226 L40 226 Z M438 204 L476 202 L476 220 L438 220 Z" fill="#c9ced4"/><path d="M40 206 L76 206 M438 206 L476 204" stroke="#fff" stroke-width="1.5"/>
          <path d="M40 222 L76 222 M438 218 L476 216" stroke="#6b7179" stroke-width="2"/>
          <path d="M40 133 L236 133 L236 139 L40 139 Z" fill="#1b1d21"/><path d="M42 134.5 L234 134.5" stroke="#4a4e55" stroke-width="1"/>
          <path d="M454 160 L472 159 L473 188 L454 188 Z" fill="#14161a"/>${[165, 171, 177, 183].map(y => `<path d="M456 ${y} L471 ${y}" stroke="#9aa1aa" stroke-width="1.6"/>`).join('')}`,
        seams: P => `<g stroke="${P.xd}" stroke-width="1.1" fill="none" opacity=".85">
            <path d="M54 140 L54 204"/><path d="M238 100 L238 206"/><path d="M244 98 L244 208"/><path d="M342 128 Q346 166 340 206"/><path d="M386 131 Q392 138 390 146"/></g>
          <rect x="300" y="142" width="18" height="3.4" rx="1.7" fill="${P.dd}"/><rect x="300" y="142" width="18" height="1.2" rx=".6" fill="${P.hi}" opacity=".6"/>
          <rect x="60" y="148" width="14" height="3" rx="1.5" fill="${P.dd}"/>`,
        glass: `<path d="M270 132 L314 88 L330 88 L286 132 Z" fill="#fff" opacity=".13"/><path d="M296 132 L340 88 L346 88 L302 132 Z" fill="#fff" opacity=".08"/>
          <path d="M252 120 L360 120 L360 132 L252 132 Z" fill="#000" opacity=".3"/><path d="M286 94 L286 128" stroke="#0b0d10" stroke-width="3"/>`,
        mirror: (P, c) => `<path d="M354 128 L358 121" stroke="#0b0d10" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M352 121 Q354 112 367 112 Q374 113 373 117 Q372 123 360 123 Z" fill="${c}" stroke="${P.xd}" stroke-width="1.1"/>
          <path d="M354.5 117 Q360 114 370 114.5" stroke="#fff" stroke-width="1" opacity=".75" fill="none"/>`},
      wheels: [[124, 207, 37], [392, 207, 37]], head: [468, 150], tail: [44, 168], roof: [292, 84], wing: [60, 134], hood: [420, 133],
      exhaust: [56, 222], mid: 172, band: 184, doorX: 292, front: 474},
    // Bussen: en egen modern stadsbuss i den nya stilen. Lång kaross med rundad takkant, sex sidorutor, en
    // dubbeldörr med höga glaspartier, förarruta och lutande front, ett aggregat på taket, ljus list under
    // rutorna, mörk kjol nedtill och en backspegel på en arm framtill.
    buss: {name: 'Buss',
      body: 'M34 228 L30 220 L30 72 Q30 58 46 58 L438 58 Q456 58 462 72 L474 126 L475 212 Q475 222 466 224 L396 226 L396 212 A46 46 0 0 0 304 212 L304 226 L158 227 L158 212 A46 46 0 0 0 66 212 L66 228 Z',
      win: 'M52 72 L94 72 Q98 72 98 76 L98 118 L52 118 Q48 118 48 114 L48 76 Q48 72 52 72 Z M106 72 L146 72 Q150 72 150 76 L150 118 L106 118 Q102 118 102 114 L102 76 Q102 72 106 72 Z M158 72 L198 72 Q202 72 202 76 L202 118 L158 118 Q154 118 154 114 L154 76 Q154 72 158 72 Z M210 72 L250 72 Q254 72 254 76 L254 118 L210 118 Q206 118 206 114 L206 76 Q206 72 210 72 Z M262 72 L302 72 Q306 72 306 76 L306 118 L262 118 Q258 118 258 114 L258 76 Q258 72 262 72 Z M314 72 L354 72 Q358 72 358 76 L358 118 L314 118 Q310 118 310 114 L310 76 Q310 72 314 72 Z M368 72 L392 72 Q396 72 396 76 L396 118 L368 118 Q364 118 364 114 L364 76 Q364 72 368 72 Z M408 74 L422 74 L422 196 L408 196 Z M426 74 L440 74 L440 196 L426 196 Z',
      hq: {arch: [46, 46], archY: 212, wellBottom: 227, grad: [58, 228], badge: [56, 198],
        housing: 'M-28 -7 L-2 -6 Q4 -5 5 0 L5 7 L-24 6 Q-29 0 -28 -7 Z', headT: 'translate(-2 0)', tailT: 'rotate(-90)',
        paint: (P, c, id) => `
          <path d="M30 124 L470 124" stroke="#f4f6f8" stroke-width="7"/><path d="M30 127.5 L470 127.5" stroke="#9aa1aa" stroke-width="1"/>
          <path d="M34 64 Q36 61 46 61 L438 61 Q452 61 458 70" stroke="#fff" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M30 186 L474 186" stroke="#fff" stroke-width="1.6" opacity=".35"/><path d="M30 189 L474 189" stroke="${P.xd}" stroke-width="1.6" opacity=".25"/>
          <ellipse cx="240" cy="60" rx="120" ry="3" fill="url(#${id}sp)" opacity=".8"/>
          <path d="M34 76 L34 200" stroke="#fff" stroke-width="1.5" opacity=".25"/>`,
        carbon: (id, c) => `
          <path d="M30 202 L475 202 L475 228 L30 228 Z" fill="#23262b"/><path d="M30 202 L475 202" stroke="#9aa1aa" stroke-width="1.6"/>
          <path d="M58 212 A54 54 0 0 1 166 212 M296 212 A54 54 0 0 1 404 212" stroke="#23262b" stroke-width="8" fill="none"/>
          <path d="M462 128 L475 130 L475 150 L464 150 Z" fill="#14161a"/>`,
        seams: P => `<g stroke="${P.xd}" stroke-width="1.1" fill="none" opacity=".9">
            <path d="M404 70 L404 226 L444 226 L444 70 Z"/><path d="M424 70 L424 226"/></g>
          <path d="M406 72 L442 72 L442 200 L406 200 Z" fill="none" stroke="#14161a" stroke-width="2.4"/>
          <path d="M180 58 L182 48 Q184 45 190 45 L262 45 Q268 45 270 48 L272 58 Z" fill="#c9ced4" stroke="#6b7179" stroke-width="1"/>
          ${[196, 212, 228, 244].map(x => `<path d="M${x} 49 L${x} 56" stroke="#8a929c" stroke-width="2"/>`).join('')}`,
        glass: `<path d="M60 124 L104 70 L118 70 L74 124 Z M164 124 L208 70 L222 70 L178 124 Z M268 124 L312 70 L326 70 L282 124 Z M408 140 L440 90 L440 104 L408 154 Z" fill="#fff" opacity=".13"/>
          <path d="M44 110 L470 110 L470 124 L44 124 Z" fill="#000" opacity=".25"/>
          <path d="M462 76 L464 76 L473 122 L469 122 Z" fill="#1e2733"/>`,
        mirror: (P, c) => `<path d="M464 80 Q480 80 482 92 L482 100" stroke="#14161a" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="477" y="96" width="9" height="20" rx="3" fill="${c}" stroke="${P.xd}" stroke-width="1.1"/><rect x="479" y="98" width="2" height="16" rx="1" fill="#fff" opacity=".6"/>`},
      wheels: [[112, 208, 36], [350, 208, 36]], head: [470, 186], tail: [33, 196], roof: [240, 58], wing: [52, 58], hood: [420, 58],
      exhaust: [38, 224], mid: 160, band: 176, doorX: 230, front: 474},
    // Formelbil: en egen modern formelbil i den nya stilen. Lång låg kaross med spetsig nos som sluttar ned mot
    // frontvingen, sidolådor med luftintag och underskärning, motorkåpa som stiger mot ett luftintag ovanför
    // förarens huvud och bakvinge över bakhjulet (vingvalet). Föraren sitter i cockpit med blank hjälm och
    // skyddsbåge (halo). Länkarmar, bottenplatta och frontvinge i kolfiber med ändplatta i bilens färg.
    formel: {name: 'Formelbil',
      body: 'M58 198 L58 178 Q60 168 74 166 L148 158 Q176 142 194 122 Q202 110 216 108 L224 108 L228 126 L244 136 Q266 138 292 142 Q356 150 418 168 Q458 180 472 188 Q478 196 466 198 L360 200 L324 204 L120 204 Q96 204 86 200 Z',
      win: 'M284 132 L294 124 L297 141 Z',
      hq: {open: true, grad: [106, 206], badge: [146, 176], glass: null,
        housing: 'M-22 -4 L2 -1 Q4 1 2 3 L-20 2 Z',
        under: (P, c, id) => {
          const hj = (CURC && CURC.sp_hjalm) || '#f5c02e', hc = hj === '#e8473c' ? '#2f6fd6' : '#e8473c';
          return `<g stroke="#1b1d21" stroke-width="3" stroke-linecap="round"><path d="M142 182 L100 196 M142 198 L100 206"/><path d="M356 188 L400 200 M356 200 L400 210"/></g>
          <g stroke="#4a4e55" stroke-width=".8" stroke-linecap="round"><path d="M142 181 L100 195 M356 187 L400 199"/></g>
          <path d="M110 204 L384 204 L380 211 L114 211 Z" fill="url(#${id}cf)"/><path d="M114 210 L380 210" stroke="#c9a46a" stroke-width="1.6"/>
          <defs><radialGradient id="${id}hm" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${mix(hj, 0.85)}"/><stop offset=".35" stop-color="${hj}"/><stop offset="1" stop-color="${mix(hj, -0.55)}"/></radialGradient></defs>
          <circle cx="252" cy="126" r="13.5" fill="url(#${id}hm)" stroke="${mix(hj, -0.65)}" stroke-width="1"/>
          <path d="M240 119 Q252 109 265 116" stroke="${hc}" stroke-width="3" fill="none"/>
          <path d="M252 119 Q267 118 266 128 L254 130 Z" fill="#14161a"/><path d="M256 121 Q263 120.5 264 124" stroke="#8fb4ff" stroke-width="1.2" fill="none" opacity=".8"/>
          <ellipse cx="246" cy="120" rx="3.5" ry="2" fill="#fff" opacity=".8" transform="rotate(-30 246 120)"/>`; },
        paint: (P, c, id) => `
          <path d="M80 165 Q150 153 190 127" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>
          <path d="M296 145 Q380 155 460 183" stroke="#fff" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>
          <path d="M150 196 Q240 186 330 194 L330 204 L150 204 Z" fill="#000" opacity="${.3 * P.k}"/>
          <path d="M300 158 Q314 158 314 172 L314 186 Q314 197 300 197 Z" fill="#0b0c0f"/><path d="M302 162 Q311 163 311 172 L311 186 Q311 194 302 194 Z" fill="url(#${id}cf)"/>
          <path d="M300 157.5 Q314 157.5 314.5 172" stroke="${P.hi}" stroke-width="1.2" fill="none" opacity=".8"/>
          <rect x="206" y="110" width="16" height="13" rx="5" fill="#0b0c0f"/><rect x="208" y="112" width="12" height="9" rx="4" fill="url(#${id}cf)"/>
          <ellipse cx="380" cy="156" rx="30" ry="3" fill="url(#${id}sp)" transform="rotate(16 380 156)"/>
          <ellipse cx="160" cy="150" rx="24" ry="3" fill="url(#${id}sp)" transform="rotate(-24 160 150)" opacity=".8"/>`,
        carbon: (id, c) => `<path d="M58 192 L120 196 L120 204 L86 200 L58 198 Z" fill="url(#${id}cf)"/>`,
        seams: P => `<path d="M302 160 Q250 150 176 166" stroke="${P.xd}" stroke-width="1" fill="none" opacity=".7"/>`,
        mirror: (P, c) => `<path d="M300 146 L306 138" stroke="#1b1d21" stroke-width="2"/><path d="M302 138 Q304 133 312 133 Q316 134 315 137 Q314 140 308 140 Z" fill="${c}" stroke="${P.xd}" stroke-width="1"/>`,
        extra: (P, c, id) => {
          const g = pg(c, 186, 216);
          return `${g.defs}<path d="M228 124 Q254 108 282 124 L292 142" stroke="#1b1d21" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M230 122 Q254 108 280 122" stroke="#4a4e55" stroke-width="1.2" fill="none"/>
          <path d="M398 208 L486 200 L486 210 L402 216 Z" fill="url(#${id}cf)" stroke="#000" stroke-width="1" stroke-linejoin="round"/>
          <path d="M408 202 L484 195 L484 200 L412 207 Z" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1" stroke-linejoin="round"/>
          <path d="M410 203.5 L482 197" stroke="#fff" stroke-width="1" opacity=".6"/>
          <rect x="481" y="186" width="9" height="30" rx="2" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1"/><rect x="482.5" y="188" width="2" height="26" rx="1" fill="#fff" opacity=".45"/>`; }},
      wheels: [[100, 200, 40], [400, 204, 36]], head: [460, 186], tail: [50, 182], roof: [220, 108], wing: [64, 168], hood: [334, 147],
      exhaust: [58, 192], mid: 172, band: 186, doorX: 336, front: 488}
  };
  // Monstertrucken visas bara i 3D. Kan enheten inte visa 3D ritas en sparad monstertruck som en pickup.
  { const sp = TYPES.sport, o = Object.entries(TYPES).filter(([k]) => k !== 'sport'); o.forEach(([k]) => delete TYPES[k]); TYPES.tuner = Object.assign({}, sp, {name: 'Tuner', wheels: [[130, 214, 30], [367, 214, 30]]}); o.forEach(([k, v]) => { TYPES[k] = v; }); }
  { const L = TYPES.lastbil, {buss, formel} = TYPES; delete TYPES.buss; delete TYPES.formel; TYPES.monster = Object.assign({}, L, {name: 'Monstertruck', wheels: [[120, 173, 71], [387.3, 173, 71]], mid: 146, band: 158}); TYPES.brandbil = Object.assign({}, buss, {name: 'Brandbil', wheels: [[126, 205, 39], [399.5, 205, 39]], mid: 150, band: 165}); TYPES.buss = buss; TYPES.formel = formel; }
  // MON = monstertrucken kör. Då byts pölarna mot skrotbilar att köra över och ramperna mot jordkullar.
  // KROSS: hur platta skrotbilarna är (0–1), SKROT: bilderna av dem.
  // BRAND = brandbilen kör: då brinner det längs vägen i stället för att det ligger vattenpölar. ELD: hur mycket det brinner (1–0).
  // TUN = tunern kör: driftzoner i stället för vattenpölar. ZON: hur långt man har driftat i varje zon, SPAR: däckspår på vägen.
  let TUN = false, ROK = '#f4f6f8'; const ZON = new Map(), SPAR = [], ZL = [-40, 330];
  let BRAND = false; const ELD = new Map();
  let MON = false; const KROSS = new Map(), SKROT = [], KULLE_H = 46, SKROT_B = 60, SKROT_H = 19;
  // Tutor per bil: delar [start, längd] i sekunder, toner, vågform, filter och styrka.
  const HORN_GAP = 2000;
  const HORNS = {
    sport:   {parts: [[0, 0.13], [0.19, 0.17]], f: [523, 659], wave: 'sawtooth', cut: 2600, vol: 0.2},          // snabbt, ljust "tu-tut!"
    suv:     {parts: [[0, 0.45]], f: [349, 440], wave: 'square', cut: 1800, vol: 0.18},                           // klassisk tvåtonstuta
    lastbil: {parts: [[0, 0.22], [0.3, 0.3]], f: [247, 311], wave: 'square', cut: 1400, vol: 0.22},              // djupt "honk-honk"
    monster: {parts: [[0, 1.15]], f: [98, 147, 196, 233], glide: 0.72, wave: 'sawtooth', cut: 1250, vol: 0.2, vral: true},   // vrål som sjunker
    brandbil: {parts: [[0, 0.34], [0.42, 0.34], [0.84, 0.6]], f: [277, 349, 415], wave: 'sawtooth', cut: 1700, vol: 0.2},   // tryckluftshorn i tre stötar
    tuner:   {parts: [[0, 0.10], [0.13, 0.10], [0.26, 0.10], [0.39, 0.34]], mel: [523, 659, 784, 1047], f: [784], wave: 'square', cut: 3200, vol: 0.17},   // fyra stigande toner
    buss:    {parts: [[0, 0.85]], f: [147, 185, 220], wave: 'sawtooth', cut: 1100, vol: 0.2},                     // lång djup lufttuta
    formel:  {parts: [[0, 0.1], [0.15, 0.1]], f: [880], glide: 1.33, wave: 'triangle', cut: 5000, vol: 0.22}     // snabbt stigande "pip-pip"
  };
  // Reflexer i tonat glas: snedränder över hela bredden, klippta av rutorna.
  const GLARE = [60, 170, 280, 390].map(x => `M${x} 130 L${x + 56} 50 L${x + 80} 50 L${x + 24} 130 Z M${x + 40} 130 L${x + 96} 50 L${x + 106} 50 L${x + 50} 130 Z`).join(' ');
  // Underkanten på karossen, där fjädringen fästs.
  const BOTTOM = {sport: 229, suv: 225, lastbil: 225, monster: 199, brandbil: 203, tuner: 229, buss: 226, formel: 200};
  // Dimljus: f = främre dimljusets framkant, r = bakre dimljusets bakkant (lågt på stötfångarna).
  const FOG = {sport: {f: [466, 209], r: [55, 205]}, suv: {f: [466, 200], r: [57, 200]}, lastbil: {f: [470, 198], r: [42, 198]}, monster: {f: [470, 198], r: [42, 198]}, brandbil: {f: [472, 212], r: [31, 212]}, tuner: {f: [466, 209], r: [55, 205]},
    buss: {f: [472, 212], r: [31, 212]}, formel: {f: [468, 191], r: [52, 172]}};
  // Symboler för strålkastarna på knapparna, som på en riktig instrumentbräda: grå lampa utan strålar (av),
  // grön med strålar snett nedåt (halvljus), blå med raka strålar (helljus).
  const HEAD_ICON = kind => {
    const col = {av: '#8a929c', halv: '#1f9e3f', hel: '#2f6fd6'}[kind];
    const rays = kind === 'hel' ? 'M-6 -6 h-8 M-6 -2 h-8 M-6 2 h-8 M-6 6 h-8' : kind === 'halv' ? 'M-6 -6 l-8 3 M-6 -2 l-8 3 M-6 2 l-8 3 M-6 6 l-8 3' : '';
    return `<svg viewBox="-16 -11 32 22" width="30" height="21" aria-hidden="true"><g stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round">
      <path d="M-2 -8 Q10 -8 10 0 Q10 8 -2 8 Z" fill="${kind === 'av' ? 'none' : col}"/>${rays ? `<path d="${rays}"/>` : ''}</g></svg>`;
  };
  // Symboler för blinkers, varningsblinkers och tuta, som på en riktig instrumentbräda och ratt:
  // gröna pilar, röd dubbeltriangel och signalhorn (tratt med ljudbågar).
  const DASH_ICON = kind => {
    const svg = inner => `<svg viewBox="-16 -12 32 24" width="30" height="22" aria-hidden="true">${inner}</svg>`;
    if(kind === 'left' || kind === 'right') return svg(`<path transform="scale(${kind === 'left' ? -1 : 1} 1)" d="M13 0 L1 -10 L1 -4.5 L-13 -4.5 L-13 4.5 L1 4.5 L1 10 Z" fill="#2fb84a" stroke="#1f8a36" stroke-width="1.5" stroke-linejoin="round"/>`);
    if(kind === 'hazard') return svg(`<path d="M0 -11 L12.5 10 L-12.5 10 Z" fill="none" stroke="#e8302a" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 -3 L5.5 6 L-5.5 6 Z" fill="none" stroke="#e8302a" stroke-width="2.2" stroke-linejoin="round"/>`);
    // Signalhorn: ett smalt rör med munstycke som vidgar sig i en svängd tratt (trumpetform), som på ratten.
    return svg(`<rect x="-15" y="-3.5" width="3" height="7" rx="1" fill="currentColor"/>
      <path d="M-12 -2 L-3 -2 Q4 -2 11 -10 L11 10 Q4 2 -3 2 L-12 2 Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="11" cy="0" rx="2" ry="10" fill="currentColor"/>`);
  };
  // Symboler för taklampans knapp. Blåljus och varningsljus: ett takljus (kupol på sockel) med strålar, som på
  // manöverpanelen i en utryckningsbil. Ljusramp: en ramp med fyra lampor och strålar framåt. Taxi: en skylt.
  const ROOF_ICON = kind => {
    const svg = inner => `<svg viewBox="-16 -12 32 24" width="30" height="22" aria-hidden="true">${inner}</svg>`;
    if(kind === 'ramp') return svg(`<rect x="-15" y="-2" width="20" height="6" rx="2" fill="#5b6470"/>${[-12, -6, 0].map(x => `<circle cx="${x}" cy="-5" r="3" fill="#f5c02e" stroke="#222" stroke-width="1"/>`).join('')}
      <g stroke="#e0a800" stroke-width="2" stroke-linecap="round"><path d="M7 -9 h8 M7 -5 h9 M7 -1 h8"/></g>`);
    if(kind === 'taxi') return svg(`<rect x="-13" y="-8" width="26" height="14" rx="3" fill="#f5c02e" stroke="#222" stroke-width="1.5"/><text x="0" y="3" font-size="8" font-weight="900" text-anchor="middle" fill="#222" font-family="system-ui,sans-serif">TAXI</text>`);
    const col = kind === 'amber' ? '#f28a2e' : '#2f6fd6';
    return svg(`<rect x="-8" y="5" width="16" height="4" rx="1.5" fill="#5b6470"/><path d="M-6 5 Q-6 -5 0 -5 Q6 -5 6 5 Z" fill="${col}" stroke="#222" stroke-width="1"/>
      <g stroke="${col}" stroke-width="2" stroke-linecap="round"><path d="M0 -8 v-3 M-7 -5 l-3 -3 M7 -5 l3 -3 M-9 1 h-4 M9 1 h4"/></g>`);
  };
  // Symboler för dimljus (knappar och varvräknare): främre grön lampa med våg genom strålarna, bakre gul.
  const FOG_ICON = (front, col) => `<svg viewBox="-16 -11 32 22" width="30" height="21" aria-hidden="true"><g stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round">
    ${front ? `<path d="M-2 -8 Q10 -8 10 0 Q10 8 -2 8 Z" fill="${col}"/><path d="M-6 -6 h-8 M-6 0 h-8 M-6 6 h-8"/><path d="M-10 -9 Q-12 0 -10 9"/>`
            : `<path d="M2 -8 Q-10 -8 -10 0 Q-10 8 2 8 Z" fill="${col}"/><path d="M6 -6 h8 M6 0 h8 M6 6 h8"/><path d="M10 -9 Q12 0 10 9"/>`}</g></svg>`;

  const COLORS = [['Röd', '#e8473c'], ['Orange', '#f28a2e'], ['Gul', '#f5c02e'], ['Grön', '#43b55a'], ['Turkos', '#2bb3b1'], ['Blå', '#2f6fd6'],
    ['Mörkblå', '#1f2f5c'], ['Lila', '#9a5bd6'], ['Rosa', '#ff8fb7'], ['Vit', '#f4f6f8'], ['Silver', '#b9bec6'], ['Svart', '#2a2a2a']];

  // ---------- Delarna ----------
  const dark = '#1d1d1d';
  const LIVERIES = {
    ingen:  {name: 'Ingen', svg: () => ''},
    racing: {name: 'Racing', svg: T => `<rect x="0" y="${T.mid - 12}" width="500" height="7" fill="#fff"/><rect x="0" y="${T.mid - 2}" width="500" height="7" fill="#fff"/>
              <circle cx="${T.doorX}" cy="${T.mid + 16}" r="17" fill="#fff" stroke="#222" stroke-width="3"/><text x="${T.doorX}" y="${T.mid + 17}" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="20" fill="#222">${(CURC && CURC.sp_nr && CURC.sp_nr !== 'ingen') ? CURC.sp_nr : '7'}</text>`},
    polis:  {name: 'Polis', svg: T => `<g>${Array.from({length: 26}, (_, i) => `<rect x="${i * 20}" y="${T.band - 4}" width="20" height="11" fill="${i % 2 ? '#f5c02e' : '#1f4e8c'}"/><rect x="${i * 20}" y="${T.band + 7}" width="20" height="11" fill="${i % 2 ? '#1f4e8c' : '#f5c02e'}"/>`).join('')}</g>
              <text x="${T.doorX}" y="${T.band - 14}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="20" fill="#fff" stroke="#1f4e8c" stroke-width="3" paint-order="stroke">POLIS</text>`},
    flammor:{name: 'Flammor', svg: T => { const F = T.front, y = T.mid;
              const fl = (k, c) => `<path transform="translate(${F} ${y}) scale(${k}) translate(${-F} ${-y})" d="M${F} ${y - 20} Q${F - 60} ${y - 30} ${F - 115} ${y - 38} Q${F - 92} ${y - 18} ${F - 160} ${y - 16} Q${F - 126} ${y - 2} ${F - 205} ${y + 4} Q${F - 128} ${y + 12} ${F - 150} ${y + 28} Q${F - 84} ${y + 18} ${F} ${y + 20} Z" fill="${c}"/>`;
              return fl(1, '#f28a2e') + fl(0.7, '#f5c02e'); }},
    taxi:   {name: 'Taxi', svg: T => `<g>${Array.from({length: 50}, (_, i) => `<rect x="${i * 10}" y="${T.mid - 6 + (i % 2) * 6}" width="10" height="6" fill="#222"/>`).join('')}</g>
              <text x="${T.doorX}" y="${T.mid + 26}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#222">TAXI</text>`},
    rand:   {name: 'Bred rand', svg: T => `<rect x="0" y="${T.mid - 14}" width="500" height="22" fill="#fff" opacity=".9"/><rect x="0" y="${T.mid - 8}" width="500" height="5" fill="#222"/>`}
  };
  // Delarna ritas i samma stil som bilarna: lack med ljus ovansida och mörk undersida, tunna konturer och
  // kolfiber. pg(c) ger en egen färgtoning per del (unika id, eftersom samma del kan synas flera gånger).
  let pgN = 0;
  const pg = (c, y0, y1) => { const id = 'bgp' + (pgN++), P = tone(c);
    return {id, P, defs: `<defs><linearGradient id="${id}" x1="0" y1="${y0}" x2="0" y2="${y1}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${P.hi}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${P.dd}"/></linearGradient></defs>`}; };
  const CF = '#1b1d21', CFH = '#4a4e55';
  const ROOFS = {
    inget:   {name: 'Inget', svg: () => ''},
    // Ljusbalk med kromfot och genomskinliga blå glas med reflexer.
    blaljus: {name: 'Blåljus', light: 'blue', svg: () => `<rect x="-38" y="-4" width="76" height="4" rx="2" fill="#9aa1aa"/><rect x="-36" y="-15" width="72" height="12" rx="5" fill="#2a2e35"/>
      <rect class="la" x="-34" y="-14" width="32" height="10" rx="4" fill="#2f6fd6"/><rect class="lb" x="2" y="-14" width="32" height="10" rx="4" fill="#2f6fd6"/>
      <rect x="-32" y="-13" width="64" height="3" rx="1.5" fill="#fff" opacity=".35"/><rect x="-2" y="-15" width="4" height="12" fill="#c9ced4"/>`},
    gult:    {name: 'Varningsljus', light: 'amber', svg: () => `<rect x="-14" y="-4" width="28" height="4" rx="1.5" fill="#3a3f47"/>
      <path class="la" d="M-11 -4 Q-11 -22 0 -22 Q11 -22 11 -4 Z" fill="#f28a2e" stroke="#7a3d0a" stroke-width="1.2"/><path d="M-6 -8 Q-6 -18 0 -19" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>`},
    // Ljusrampen sedd från sidan: fyra lamphus på en takbåge med glaset framåt (åt höger). Tänd: glaset lyser,
    // ett sken framför varje lampa och en ljuskägla framåt och nedåt.
    ramp:    {name: 'Ljusramp', light: 'ramp', svg: () => `<path class="rb" d="M46 -22 L300 18 L300 120 L46 -10 Z" fill="#fff6b0" opacity="0" style="mix-blend-mode:screen"/>
      ${[-33, -11, 11, 33].map(x => `<ellipse class="rg" cx="${x + 16}" cy="-16" rx="18" ry="10" fill="#fff6b0" opacity="0"/>`).join('')}
      <path d="M-40 -1 L-40 -8 L44 -8 L44 -1" stroke="${CF}" stroke-width="2.5" fill="none"/><rect x="-44" y="-10" width="92" height="4" rx="2" fill="#3a3f47"/><rect x="-44" y="-10" width="92" height="1.4" rx=".7" fill="#8a929c"/>
      ${[-33, -11, 11, 33].map(x => `<rect x="${x - 9}" y="-25" width="15" height="17" rx="4" fill="#2a2e35" stroke="${CF}" stroke-width="1"/><rect x="${x - 7}" y="-23" width="9" height="2" rx="1" fill="#6b7179"/>
        <ellipse class="rl" cx="${x + 6}" cy="-16.5" rx="3.6" ry="7.8" fill="#d8d4c2" stroke="#6b7179" stroke-width="1.2"/>`).join('')}`},
    // Takbox: aerodynamisk, mörk med blank ovansida.
    box:     {name: 'Takbox', svg: () => `<path d="M-30 -1 L-30 -5 M30 -1 L30 -5" stroke="#9aa1aa" stroke-width="3"/>
      <path d="M-66 -6 Q-64 -22 -40 -24 L52 -24 Q70 -22 70 -12 Q70 -6 62 -6 Z" fill="#2c3036" stroke="${CF}" stroke-width="1"/>
      <path d="M-58 -16 Q-50 -22 -36 -22 L50 -22 Q62 -21 66 -16" stroke="#8a929c" stroke-width="1.6" fill="none" opacity=".8"/>`},
    taxi:    {name: 'Taxiskylt', light: 'taxi', svg: () => `<ellipse class="rg" cx="0" cy="-9" rx="40" ry="20" fill="#fff3a0" opacity="0"/><rect x="-26" y="-3" width="52" height="3" rx="1.5" fill="#3a3f47"/>
      <rect class="ts" x="-24" y="-19" width="48" height="17" rx="5" fill="#d9a82a" stroke="#6a4e0a" stroke-width="1.2"/><rect x="-21" y="-17" width="42" height="3" rx="1.5" fill="#fff" opacity=".35"/>
      <text x="0" y="-10" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#222">TAXI</text>`}
  };
  const WINGS = {
    ingen: {name: 'Ingen', svg: () => ''},
    // Läpp: en spoilerkant i karossfärg som fortsätter bakdelen. Bilen kör åt höger, så läppen
    // reser sig i bakkanten (åt vänster).
    lapp:  {name: 'Läpp', svg: c => { const g = pg(c, -10, 3); return `${g.defs}<path d="M34 3 L-12 2 Q-19 -1 -23 -9 Q-12 -7 0 -3 L34 0 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M-2 -2.5 Q-13 -5 -21 -8" stroke="#fff" stroke-width="1.2" opacity=".7" fill="none"/>`; }},
    // Hög vinge: svarta pyloner och ett vingprofilblad i karossfärg.
    hog:   {name: 'Hög vinge', svg: c => { const g = pg(c, -46, -34); return `${g.defs}<path d="M0 0 L-3 -36 M26 0 L23 -36" stroke="${CF}" stroke-width="4"/><path d="M1 0 L-2 -36 M27 0 L24 -36" stroke="${CFH}" stroke-width="1"/>
      <path d="M-24 -38 Q-20 -47 10 -47 Q40 -47 46 -41 Q30 -36 -24 -35 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1"/><path d="M-18 -43 Q0 -46 36 -44" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>`; }},
    dubbel:{name: 'Dubbelvinge', svg: c => { const g = pg(c, -54, -42); return `${g.defs}<path d="M0 0 L-3 -42 M26 0 L23 -42" stroke="${CF}" stroke-width="4"/>
      <path d="M-24 -45 Q-20 -54 10 -54 Q40 -54 46 -48 Q30 -43 -24 -42 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1"/><path d="M-18 -50 Q0 -53 36 -51" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>
      <path d="M-16 -33 Q-12 -39 12 -39 Q34 -39 38 -35 Q26 -31 -16 -30 Z" fill="${CF}" stroke="#000" stroke-width="1"/><path d="M-12 -36 Q4 -38 30 -37" stroke="${CFH}" stroke-width="1" fill="none"/>`; }},
    // GT-vinge: stort blad i kolfiber med ändplattor i karossfärg.
    gt:    {name: 'GT-vinge', svg: c => { const g = pg(c, -72, -40); return `${g.defs}<path d="M2 0 L-5 -48 M30 0 L25 -48" stroke="${CF}" stroke-width="5"/><path d="M3 0 L-4 -48 M31 0 L26 -48" stroke="${CFH}" stroke-width="1"/>
      <path d="M-36 -52 Q-30 -63 12 -63 Q52 -63 60 -55 Q40 -49 -36 -48 Z" fill="${CF}" stroke="#000" stroke-width="1"/><path d="M-30 -58 Q0 -62 52 -59" stroke="${CFH}" stroke-width="1.4" fill="none"/>
      <path d="M-40 -72 L-32 -72 L-30 -42 L-38 -42 Z M56 -72 L64 -72 L62 -42 L54 -42 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1"/>`; }}
  };
  const HOODS = {
    standard: {name: 'Vanlig', svg: () => ''},
    // Luftintag: en kåpa i karossfärg med mörk öppning framåt (åt höger).
    scoop:    {name: 'Luftintag', svg: c => { const g = pg(c, -16, 4); return `${g.defs}<path d="M-30 4 Q-24 -4 -12 -12 Q4 -17 24 -16 L26 4 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M14 -15 L25 -15.5 L26 2 L14 0 Z" fill="#0b0c0f"/><path d="M15.5 -12 L24.5 -12.5 M15.5 -7 L25 -7.3 M15.5 -2.5 L25.3 -2.6" stroke="${CFH}" stroke-width="1.2"/>
      <path d="M-22 -3 Q-8 -13 12 -14" stroke="#fff" stroke-width="1.4" opacity=".6" fill="none"/>`; }},
    kupol:    {name: 'Kupol', svg: c => { const g = pg(c, -14, 4); return `${g.defs}<path d="M-46 4 Q-20 -14 0 -14 Q22 -14 46 4 Z" fill="url(#${g.id})" stroke="${g.P.xd}" stroke-width="1.1"/>
      <path d="M-30 -4 Q-10 -12 18 -10" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>`; }},
    ventiler: {name: 'Ventiler', svg: () => [-22, -8, 6].map(x => `<path d="M${x} 1 L${x + 11} -4" stroke="#0b0c0f" stroke-width="4" stroke-linecap="round"/><path d="M${x + 1} 3 L${x + 12} -2" stroke="#fff" stroke-width="1" opacity=".45" stroke-linecap="round"/>`).join('')}
  };
  const HEADS = {
    rund:    {name: 'Runda', svg: on => `<circle cx="-11" cy="0" r="9" fill="${on ? '#fffef0' : '#dcd8c8'}" stroke="#222" stroke-width="2.5"/>`},
    smal:    {name: 'Smala LED', svg: on => `<path d="M-34 -2 L2 -9 L2 -2 L-32 3 Z" fill="${on ? '#f4fdff' : '#c8d6de'}" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>`},
    dubbel:  {name: 'Dubbla', svg: on => `<circle cx="-8" cy="0" r="6.5" fill="${on ? '#fffef0' : '#dcd8c8'}" stroke="#222" stroke-width="2.2"/><circle cx="-24" cy="0" r="6.5" fill="${on ? '#fffef0' : '#dcd8c8'}" stroke="#222" stroke-width="2.2"/>`},
    fyrkant: {name: 'Fyrkantiga', svg: on => `<rect x="-26" y="-8" width="24" height="15" rx="3" fill="${on ? '#fffef0' : '#dcd8c8'}" stroke="#222" stroke-width="2.5"/>`},
    ogon:    {name: 'Arga ögon', svg: on => `<path d="M-34 -1 Q-16 -14 3 -9 L1 3 Q-16 1 -34 -1 Z" fill="${on ? '#fffef0' : '#dcd8c8'}" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>`},
    matris:  {name: 'Matris-LED', svg: () => ''},
    pop:     {name: 'Pop-up', sub: 'Fälls upp när de tänds', svg: () => ''},
    retro:   {name: 'Retro med krom', svg: () => ''},
    kvadrat: {name: 'Dubbla fyrkantiga', svg: () => ''},
    offroad: {name: 'Med extraljus', svg: () => ''},
    stav:    {name: 'LED-stav', svg: () => ''},
    ingen:   {name: 'Inga', sub: 'Som på en riktig formelbil', svg: () => ''}
  };
  const TAILS = {
    rund:    {name: 'Runda', svg: on => `<circle cx="9" cy="0" r="8" fill="${on ? '#ff4d3f' : '#9c2f27'}" stroke="#222" stroke-width="2.5"/>`},
    list:    {name: 'LED-list', svg: on => `<rect x="-2" y="-3" width="38" height="7" rx="3" fill="${on ? '#ff3a2e' : '#9c2f27'}" stroke="#222" stroke-width="2"/>`},
    fyrkant: {name: 'Fyrkantiga', svg: on => `<rect x="-1" y="-10" width="16" height="20" rx="2" fill="${on ? '#ff4d3f' : '#9c2f27'}" stroke="#222" stroke-width="2.5"/><rect x="2" y="2" width="10" height="5" fill="${on ? '#ffb04a' : '#a8682a'}"/>`},
    trekant: {name: 'Trekantiga', svg: on => `<path d="M-1 -11 L24 0 L-1 11 Z" fill="${on ? '#ff4d3f' : '#9c2f27'}" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>`},
    stav:    {name: 'Genomgående LED', svg: () => ''},
    cirklar: {name: 'Fyra runda', svg: () => ''},
    stack:   {name: 'Lodräta', svg: () => ''},
    torn:    {name: 'Busslampor', sub: 'Rött, orange och vitt', svg: () => ''},
    regn:    {name: 'Regnljus', sub: 'Ett starkt rött LED-ljus', svg: () => ''},
    dubbel:  {name: 'Dubbla', svg: on => `<circle cx="7" cy="0" r="6" fill="${on ? '#ff4d3f' : '#9c2f27'}" stroke="#222" stroke-width="2.2"/><circle cx="21" cy="0" r="6" fill="${on ? '#ff4d3f' : '#9c2f27'}" stroke="#222" stroke-width="2.2"/>`}
  };
  const spokes = (r, n, c, w) => Array.from({length: n}, (_, i) => { const a = i / n * Math.PI * 2; return `<line x1="0" y1="0" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; }).join('');
  const WHEELS = {
    standard: {name: 'Vanliga', svg: r => `<circle r="${r}" fill="${dark}"/><circle r="${r * 0.56}" fill="#b9bec6" stroke="#8a929c" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => { const a = i / 5 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * r * 0.3).toFixed(1)}" cy="${(Math.sin(a) * r * 0.3).toFixed(1)}" r="2.2" fill="#6f7882"/>`; }).join('')}`},
    sport:    {name: 'Sportfälgar', svg: r => `<circle r="${r}" fill="${dark}"/><circle r="${r * 0.62}" fill="#3a3f47"/>${spokes(r * 0.58, 5, '#d9dde3', 5)}<circle r="${r * 0.14}" fill="#d9dde3"/>`},
    offroad:  {name: 'Terräng', grow: 6, svg: r => `<circle r="${r}" fill="${dark}" stroke="#444" stroke-width="7" stroke-dasharray="7 6"/><circle r="${r * 0.46}" fill="#2a2a2a" stroke="#6f7882" stroke-width="3"/><circle r="${r * 0.14}" fill="#6f7882"/>`},
    guld:     {name: 'Guldfälgar', svg: r => `<circle r="${r}" fill="${dark}"/><circle r="${r * 0.6}" fill="#c9930a"/>${spokes(r * 0.56, 8, '#f5c02e', 3)}<circle r="${r * 0.15}" fill="#f5c02e"/>`},
    stjarna:  {name: 'Stjärnfälgar', svg: r => { const p = []; for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.25 : r * 0.55; p.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`); } return `<circle r="${r}" fill="${dark}"/><circle r="${r * 0.6}" fill="#d9dde3"/><polygon points="${p.join(' ')}" fill="#e8473c"/>`; }}
  };
  // Motorerna: cylindrar, varvtal och ljudkaraktär. pipes = antal avgasrör.
  const ENGINES = {
    el:     {name: 'Elmotor', sub: 'Tyst och snabb', cyl: 0, idle: 0, max: 12000, pipes: 0},
    v6:     {name: 'V6', sub: 'Vrålar', cyl: 6, idle: 850, max: 7000, pipes: 1, cutoff: 1000, wave: 'sawtooth'},
    v8:     {name: 'V8', sub: 'Mullrar', cyl: 8, idle: 680, max: 6200, pipes: 2, cutoff: 750, wave: 'sawtooth'},
    v12:    {name: 'V12', sub: 'Sjunger', cyl: 12, idle: 950, max: 8800, pipes: 4, cutoff: 700, bright: 5.5, idleVol: 0.06, wave: 'sawtooth'},
    diesel: {name: 'Diesel', sub: 'Knattrar', cyl: 6, idle: 720, max: 3600, pipes: 1, big: true, cutoff: 650, wave: 'square'},
    r6:     {name: 'Rak sexa', sub: 'Två turbo som visslar', cyl: 6, idle: 900, max: 8000, pipes: 1, cutoff: 1000, wave: 'sawtooth', bara: 'tuner'}
  };
  // Symbol för varje motor: ett motorblock där cylindrarna syns, batteri med blixt för elmotorn
  // och sotig rök för dieseln. Färg och antal cylindrar skiljer motorerna åt.
  const ENGINE_LOOK = {el: '#2bb3b1', v6: '#f28a2e', v8: '#e8473c', v12: '#9a5bd6', diesel: '#4a525d', r6: '#d3201c'};
  function engineIcon(key){
    const col = ENGINE_LOOK[key], e = ENGINES[key], k = '#1d1d1d';
    // Elmotor: cylindriskt hus med kylflänsar, axel, fästen och orange högvoltskablar till en kopplingsbox.
    if(!e.cyl) return `<svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="40" y="78" width="14" height="12" fill="#4a525d"/><rect x="104" y="78" width="14" height="12" fill="#4a525d"/><rect x="30" y="88" width="98" height="6" rx="2" fill="#4a525d"/>
      <rect x="128" y="52" width="24" height="10" rx="2" fill="#b9bec6" stroke="${k}" stroke-width="1.5"/>
      <rect x="30" y="34" width="100" height="50" rx="12" fill="${col}" stroke="${k}" stroke-width="2"/>
      ${Array.from({length: 10}, (_, i) => `<line x1="${40 + i * 9}" y1="38" x2="${40 + i * 9}" y2="80" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`).join('')}
      <ellipse cx="126" cy="59" rx="6" ry="24" fill="#1f8a88" stroke="${k}" stroke-width="2"/><ellipse cx="34" cy="59" rx="6" ry="24" fill="#1f8a88" stroke="${k}" stroke-width="2"/>
      <path d="M68 34 Q60 22 66 14 M82 34 Q86 22 80 14" stroke="#f28a2e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="58" y="4" width="34" height="14" rx="3" fill="#2a2a2a" stroke="#fff" stroke-width="1.5"/>
      <path d="M77 6 L70 12 L75 12 L72 17 L80 10 L75 10 Z" fill="#f5c02e"/></svg>`;
    // Diesel: rak sexa från sidan med insprutare, bränsleledningar, turbo, fläkt och rök.
    if(key === 'diesel') return `<svg viewBox="0 0 160 100" aria-hidden="true">
      <circle cx="140" cy="16" r="8" fill="#b9bec6"/><circle cx="149" cy="8" r="6" fill="#d9dde3"/><circle cx="155" cy="3" r="4" fill="#eef1f5"/>
      <path d="M128 36 L136 22" stroke="#6f7882" stroke-width="7" stroke-linecap="round"/>
      <rect x="36" y="78" width="80" height="14" rx="4" fill="#4a525d" stroke="${k}" stroke-width="1.5"/>
      <rect x="30" y="44" width="94" height="36" rx="3" fill="#6f7882" stroke="${k}" stroke-width="2"/>
      ${Array.from({length: 3}, (_, i) => `<rect x="${40 + i * 28}" y="54" width="18" height="18" rx="2" fill="#5b6470"/>`).join('')}
      <rect x="28" y="32" width="98" height="14" fill="#8a929c" stroke="${k}" stroke-width="2"/>
      <rect x="30" y="18" width="94" height="16" rx="5" fill="${col}" stroke="${k}" stroke-width="2"/>
      ${Array.from({length: 6}, (_, i) => `<rect x="${37 + i * 15}" y="10" width="6" height="10" rx="1.5" fill="#d9dde3" stroke="${k}" stroke-width="1.2"/><path d="M${40 + i * 15} 10 Q${40 + i * 15} 4 ${30 + i * 4} 4" stroke="#2a2a2a" stroke-width="1.5" fill="none"/>`).join('')}
      <circle cx="134" cy="54" r="15" fill="#c9893a" stroke="${k}" stroke-width="2"/><path d="M134 54 m-8 0 a8 8 0 1 1 8 8 a5 5 0 1 1 -5 -5" stroke="${k}" stroke-width="2" fill="none"/>
      <circle cx="20" cy="60" r="14" fill="#3a3f47" stroke="${k}" stroke-width="2"/>${[0, 72, 144, 216, 288].map(d => `<path transform="rotate(${d} 20 60)" d="M20 60 L20 48 Q26 50 24 58 Z" fill="#9aa3ad"/>`).join('')}<circle cx="20" cy="60" r="3" fill="#d9dde3"/></svg>`;
    // V-motorer framifrån: oljetråg, block, två cylinderbankar i V, ventilkåpor, insug med luftfilter,
    // avgasgrenrör, remskivor och rem. Tändstiften längs varje bank visar antalet cylindrar.
    const per = e.cyl / 2;
    const plugs = side => Array.from({length: per}, (_, i) => {
      const t = (i + 0.5) / per, x = side < 0 ? 24 + t * 22 : 136 - t * 22, y = side < 0 ? 40 - t * 16 : 40 - t * 16;
      return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + side * 7).toFixed(1)}" y2="${(y + 4).toFixed(1)}" stroke="#e8473c" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="#d9dde3" stroke="${k}" stroke-width="1"/>`;
    }).join('');
    const top = key === 'v8'
      ? `<ellipse cx="80" cy="26" rx="26" ry="9" fill="#d9dde3" stroke="${k}" stroke-width="2"/><ellipse cx="80" cy="24" rx="18" ry="5" fill="#9aa3ad"/><circle cx="80" cy="22" r="3" fill="${k}"/>`
      : key === 'v12'
        ? `<rect x="58" y="22" width="16" height="12" rx="3" fill="#d9dde3" stroke="${k}" stroke-width="1.8"/><rect x="86" y="22" width="16" height="12" rx="3" fill="#d9dde3" stroke="${k}" stroke-width="1.8"/><circle cx="66" cy="28" r="4" fill="#3a3f47"/><circle cx="94" cy="28" r="4" fill="#3a3f47"/>`
        : `<rect x="62" y="24" width="36" height="12" rx="5" fill="#d9dde3" stroke="${k}" stroke-width="2"/><circle cx="98" cy="30" r="5" fill="#3a3f47" stroke="${k}" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 160 100" aria-hidden="true">
      <path d="M34 50 Q14 60 18 84 M126 50 Q146 60 142 84" stroke="#c9893a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M50 82 L110 82 L104 96 L56 96 Z" fill="#4a525d" stroke="${k}" stroke-width="1.5"/>
      <rect x="46" y="58" width="68" height="26" rx="3" fill="#8a929c" stroke="${k}" stroke-width="2"/>
      <path d="M50 60 L26 34 L44 22 L72 54 Z" fill="#9aa3ad" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M110 60 L134 34 L116 22 L88 54 Z" fill="#9aa3ad" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 34 L42 18 L50 26 L30 42 Z" fill="${col}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M138 34 L118 18 L110 26 L130 42 Z" fill="${col}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>
      ${plugs(-1)}${plugs(1)}
      <path d="M64 56 L96 56 L100 34 L60 34 Z" fill="#b9bec6" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>
      ${top}
      <text x="80" y="47" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="10" fill="${col}">${e.name}</text>
      <circle cx="80" cy="74" r="10" fill="#3a3f47" stroke="${k}" stroke-width="2"/><circle cx="80" cy="74" r="3" fill="#d9dde3"/>
      <circle cx="108" cy="64" r="6" fill="#3a3f47" stroke="${k}" stroke-width="1.5"/><circle cx="54" cy="64" r="5" fill="#3a3f47" stroke="${k}" stroke-width="1.5"/>
      <path d="M71 70 L50 62 M89 70 L113 62 M58 60 L104 59" stroke="${k}" stroke-width="2.5" fill="none"/></svg>`;
  }
  // Emblem baktill på bilen med motorns namn.
  function engineBadge(key){
    const t = {el: 'EL', v6: 'V6', v8: 'V8', v12: 'V12', diesel: 'D', r6: 'R6'}[key], w = t.length * 8 + 10;
    return `<rect x="${-w / 2}" y="-7" width="${w}" height="14" rx="4" fill="#eef1f5" stroke="#6f7882" stroke-width="1.5"/>
      <text x="0" y="0.5" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="10" fill="${ENGINE_LOOK[key]}">${t}</text>`;
  }
  const DEFAULTS = {
    sport:   {color: '#e8473c', livery: 'racing', roof: 'inget', wing: 'lapp', hood: 'standard', head: 'smal', tail: 'list', wheels: 'sport', engine: 'v8'},
    suv:     {color: '#2f6fd6', livery: 'ingen', roof: 'inget', wing: 'ingen', hood: 'standard', head: 'fyrkant', tail: 'fyrkant', wheels: 'standard', engine: 'v6'},
    lastbil: {color: '#43b55a', livery: 'ingen', roof: 'ramp', wing: 'ingen', hood: 'kupol', head: 'rund', tail: 'fyrkant', wheels: 'offroad', engine: 'diesel'},
    monster: {color: '#2f6fd6', livery: 'ingen', roof: 'inget', wing: 'ingen', hood: 'standard', head: 'ogon', tail: 'fyrkant', wheels: 'offroad', engine: 'v8'},
    tuner:   {color: '#9a5bd6', livery: 'ingen', roof: 'inget', wing: 'gt', hood: 'ventiler', head: 'fyrkant', tail: 'cirklar', wheels: 'guld', engine: 'r6', neon: 'rosa', height: -1},
    brandbil: {color: '#e8473c', livery: 'ingen', roof: 'blaljus', wing: 'ingen', hood: 'standard', head: 'fyrkant', tail: 'fyrkant', wheels: 'standard', engine: 'diesel'},
    buss:    {color: '#e8473c', livery: 'ingen', roof: 'inget', wing: 'ingen', hood: 'standard', head: 'fyrkant', tail: 'fyrkant', wheels: 'standard', engine: 'diesel'},
    formel:  {color: '#e8473c', livery: 'racing', roof: 'inget', wing: 'gt', hood: 'standard', head: 'smal', tail: 'list', wheels: 'sport', engine: 'v12'}
  };
  // Höjd: -2 till +4 steg om 12 enheter. Hjulstorlek: -2 till +3 steg om 10 procent.
  const HEIGHT = {min: -2, max: 4, step: 12}, WSIZE = {min: -2, max: 3, step: 0.1};
  const STD = {height: 0, wsize: 0, fuel: 100, battery: 100, neon: 'ingen'};
  // Neon under bilen: ett lysrör längs undersidan, ett sken ned mot marken och en lysande fläck på marken.
  const NEONS = {
    ingen: {name: 'Ingen'}, bla: {name: 'Blå', col: '#2f8bff'}, lila: {name: 'Lila', col: '#b04dff'},
    gron: {name: 'Grön', col: '#2cff8a'}, rosa: {name: 'Rosa', col: '#ff4fb8'}, rod: {name: 'Röd', col: '#ff3030'}
  };
  const NEON_ICON = `<svg viewBox="-16 -12 32 24" width="30" height="22" aria-hidden="true"><path d="M-14 3 L-14 -2 Q-13 -5 -9 -5 L-5 -9 L5 -9 L9 -5 Q13 -5 14 -2 L14 3 Z" fill="currentColor"/>
    <circle cx="-8" cy="4" r="3" fill="currentColor"/><circle cx="8" cy="4" r="3" fill="currentColor"/><g stroke="#b04dff" stroke-width="2.4" stroke-linecap="round"><path d="M-12 10 h24"/><path d="M-6 7 h12" opacity=".6"/></g></svg>`;
  // Förbrukning i procent per sekund: tomgång plus mer ju högre varv. Påfyllning i procent per sekund.
  const BURN = {idle: 0.5, rev: 2.5}, FILL = 30, LOW = 15;

  // ---------- Bakgrunder: verkstan, tvätthallen och världen man kör i ----------
  // Allt ritas på en duk bakom bilen. Hus, träd och djur ritas en gång var och sparas som små bilder.
  const SCN = (() => {
  // ---------- Rithjälp ----------
  const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => toHex(hexRgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const blend = (c, d, k) => { const b = hexRgb(d); return toHex(hexRgb(c).map((v, i) => v + (b[i] - v) * k)); };
  const lin = (c, x0, y0, x1, y1, stops) => { const gr = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => Array.isArray(s) ? gr.addColorStop(s[0], s[1]) : gr.addColorStop(i / (stops.length - 1), s)); return gr; };
  const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const oval = (g, x, y, rx, ry, a) => { g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, a || 0, 0, Math.PI * 2); };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const P2 = new Map(), pth = d => { let p = P2.get(d); if(!p){ p = new Path2D(d); P2.set(d, p); if(P2.size > 400) P2.delete(P2.keys().next().value); } return p; };
  const line = (g, d, c, w, a) => { g.globalAlpha = a == null ? 1 : a; g.strokeStyle = c; g.lineWidth = w; g.stroke(pth(d)); g.globalAlpha = 1; };
  // Blank lack: himlen upptill, ljus skuldra, mörk underkant.
  const lacquer = (g, c, top, bot) => lin(g, 0, top, 0, bot, [[0, mix(c, 0.55)], [0.14, mix(c, 0.22)], [0.42, c], [0.48, mix(c, 0.34)], [0.54, mix(c, -0.08)], [0.85, mix(c, -0.45)], [1, mix(c, -0.3)]]);
  const chrome = (g, y, h) => lin(g, 0, y, 0, y + h, [[0, '#ffffff'], [0.4, '#a9b2bc'], [0.52, '#59626d'], [1, '#c3cad2']]);
  // Mjuka prickar (rök, ånga, ljussken) ritas en gång som bilder och skalas sedan. Billigt även när det är många.
  const puffs = {}; function puff(rgb, core){ const k = rgb + core; if(puffs[k]) return puffs[k]; const c = document.createElement('canvas'); c.width = c.height = 96; const q = c.getContext('2d'), gr = q.createRadialGradient(48, 48, 0, 48, 48, 48); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(core, `rgba(${rgb},.55)`); gr.addColorStop(1, `rgba(${rgb},0)`); q.fillStyle = gr; q.fillRect(0, 0, 96, 96); return puffs[k] = c; }
  const blob = (g, x, y, r, rgb, a, core) => { if(a <= 0.01) return; g.globalAlpha = Math.min(1, a); g.drawImage(puff(rgb, core || 0.45), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  // Lövverk: klumpar av blad med ljuset uppifrån vänster.
  // Lövkrona: klungor av små löv i fyra toner, mörkast nederst och ljusast upp mot vänster.
  function foliage(g, x, y, r, c, sd, n){
    n = n || 16; const leaf = Math.max(3, r * 0.135);
    for(let k = 0; k < 4; k++){ const m = Math.round(n * [2.4, 2.2, 1.7, 1][k]), R = r * [1, 0.9, 0.74, 0.5][k], cx = x - k * r * 0.07, cy = y - k * r * 0.1;
      if(k < 2){ g.fillStyle = mix(c, -0.46 + k * 0.2); g.beginPath(); for(let j = 0; j < 14; j++){ const a = j / 14 * 6.283, w = R * (0.72 + hash(sd + j * 5 + k) * 0.12), px = cx + Math.cos(a) * w, py = cy + Math.sin(a) * w * 0.88; g.moveTo(px + R * 0.24, py); g.arc(px, py, R * 0.24, 0, 7); } g.fill(); oval(g, cx, cy, R * 0.8, R * 0.72); g.fill(); }
      for(let i = 0; i < m * 2; i++){ const a = hash(sd + i * 3 + k * 31) * 6.283, d = Math.sqrt(hash(sd + i * 7 + k * 17)) * R, q = leaf * (0.75 + hash(sd + i + k) * 0.6); g.fillStyle = mix(c, -0.36 + k * 0.22 + (hash(sd + i * 5 + k) - 0.5) * 0.16); oval(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.88, q, q * 0.62, a + hash(i) * 2); g.fill(); } }
  }
  const trunk = (g, x, y0, y1, w) => { g.fillStyle = lin(g, x - w, 0, x + w, 0, ['#6b4322', '#a8743f', '#4a2c14']); g.beginPath(); g.moveTo(x - w * 0.6, y0); g.lineTo(x + w * 0.6, y0); g.quadraticCurveTo(x + w * 0.7, y1 - 24, x + w * 1.5, y1); g.lineTo(x - w * 1.5, y1); g.quadraticCurveTo(x - w * 0.7, y1 - 24, x - w * 0.6, y0); g.fill(); g.strokeStyle = 'rgba(40,20,5,.45)'; g.lineWidth = 1.4; for(let i = 0; i < 4; i++){ const q = x - w * 0.4 + i * w * 0.27; g.beginPath(); g.moveTo(q, y0 + 6); g.quadraticCurveTo(q + 3, (y0 + y1) / 2, q - 1, y1 - 8); g.stroke(); } };
  function spruce(g, x, y, h, c){ g.fillStyle = '#4a2c14'; g.fillRect(x - h * 0.03, y - h * 0.12, h * 0.06, h * 0.12); for(let i = 0; i < 5; i++){ const w = h * (0.3 - i * 0.05), b = y - h * (0.1 + i * 0.17); g.fillStyle = lin(g, x - w, 0, x + w, 0, [mix(c, 0.22), c, mix(c, -0.4)]); g.beginPath(); g.moveTo(x, b - h * 0.3); for(let j = 0; j <= 6; j++){ const q = 1 - j / 3; g.lineTo(x + w * q, b + (j % 2 ? -h * 0.03 : h * 0.015)); } g.closePath(); g.fill(); } }

    const poly = (g, p, c) => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fillStyle = c; g.fill(); };
    const rect = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const rbox = (g, x, y, w, h, r, c, s, lw) => { box(g, x, y, w, h, r); if(c){ g.fillStyle = c; g.fill(); } if(s){ g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); } };

    // ----- Verkstan. Måtten är bilens egna: marken ligger på y = 245 och golvet börjar vid y = 200. -----
    const FL = 200;
    function tyre(g, x, y, r){ oval(g, x, y, r); g.fillStyle = '#17181b'; g.fill(); g.strokeStyle = '#3b3e45'; g.lineWidth = 1.2; oval(g, x, y, r * 0.88); g.stroke(); oval(g, x, y, r * 0.62); g.fillStyle = lin(g, x - r, y - r, x + r, y + r, ['#ffffff', '#8b939d', '#dfe3e8']); g.fill(); g.fillStyle = '#23262c'; for(let i = 0; i < 5; i++){ const a = i / 5 * 6.283 - 1.57; g.beginPath(); g.moveTo(x + Math.cos(a + 0.25) * r * 0.2, y + Math.sin(a + 0.25) * r * 0.2); g.arc(x, y, r * 0.52, a + 0.2, a + 1.05); g.closePath(); g.fill(); } oval(g, x, y, r * 0.12); g.fillStyle = '#c9ced4'; g.fill(); }
    function floor(g, x0, x1, y1, a, b, line){
      g.fillStyle = lin(g, 0, FL, 0, y1, [a, mix(a, 0.1), b]); g.fillRect(x0, FL, x1 - x0, y1 - FL); g.strokeStyle = line; g.lineWidth = 1; const cx = 250;
      for(let i = -16; i <= 16; i++){ g.beginPath(); g.moveTo(cx + i * 46, FL); g.lineTo(cx + i * 46 * (1 + (y1 - FL) / 90), y1); g.stroke(); } for(let k = 1, y = FL + 7; y < y1; k++, y += 7 + k * 6){ g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
      g.fillStyle = lin(g, 0, FL, 0, FL + 9, ['rgba(20,26,40,.42)', 'rgba(20,26,40,0)']); g.fillRect(x0, FL, x1 - x0, 9);
    }
    function lamps(g, y, xs, w, glow){ xs.forEach(x => { const q = g.createLinearGradient(0, y, 0, FL); q.addColorStop(0, `rgba(${glow},.34)`); q.addColorStop(1, `rgba(${glow},0)`); poly(g, [[x - w / 2, y], [x + w / 2, y], [x + w * 1.2, FL], [x - w * 1.2, FL]], q); g.strokeStyle = '#39414b'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - w * 0.35, y - 5); g.lineTo(x - w * 0.35, y - 60); g.moveTo(x + w * 0.35, y - 5); g.lineTo(x + w * 0.35, y - 60); g.stroke(); rbox(g, x - w / 2 - 3, y - 7, w + 6, 7, 2, lin(g, 0, y - 7, 0, y, ['#9aa3ad', '#3a4048'])); rbox(g, x - w / 2, y - 1, w, 4, 2, '#ffffff'); blob(g, x, y + 2, w * 0.75, glow, 0.5, 0.2); }); }
    function shop(g, x0, x1, y0, y1, acc){
      g.fillStyle = lin(g, 0, Math.max(y0, -140), 0, FL, ['#5d6f86', '#93a5b8', '#c3ced8']); g.fillRect(x0, y0, x1 - x0, FL - y0);
      // Väggens plåtar, ett band i bilens färg och en mörk sockel.
      for(let x = Math.floor(x0 / 62) * 62; x < x1; x += 62){ rect(g, x, y0, 1.4, FL - y0, 'rgba(20,34,56,.2)'); rect(g, x + 1.4, y0, 1.2, FL - y0, 'rgba(255,255,255,.22)'); [-60, 20, 100].forEach(y => { oval(g, x + 6, y, 1.2); g.fillStyle = 'rgba(20,34,56,.35)'; g.fill(); oval(g, x + 56, y, 1.2); g.fill(); }); }
      rect(g, x0, 138, x1 - x0, 7, acc); rect(g, x0, 138, x1 - x0, 1.6, 'rgba(255,255,255,.45)'); rect(g, x0, 148, x1 - x0, 2.4, mix(acc, 0.3)); g.fillStyle = lin(g, 0, 164, 0, FL, ['#5b6879', '#39434f']); g.fillRect(x0, 164, x1 - x0, FL - 164); rect(g, x0, 164, x1 - x0, 1.4, 'rgba(255,255,255,.4)');
      // Ventilationsrör och balk i taket.
      const py = -104; g.fillStyle = lin(g, 0, py, 0, py + 22, ['#f4f7fa', '#a4aeb9', '#5d6874']); g.fillRect(x0, py, x1 - x0, 22); for(let x = Math.floor(x0 / 88) * 88; x < x1; x += 88) g.fillStyle = 'rgba(30,40,55,.4)', g.fillRect(x, py - 1, 4, 24);
      // Porten: glasrutor ut mot gården.
      const dx = 136, dw = 216, dy = -18; rbox(g, dx - 9, dy - 9, dw + 18, FL - dy + 9, 4, lin(g, dx, 0, dx + dw, 0, ['#4d5966', '#2f3843'])); g.save(); g.beginPath(); g.rect(dx, dy, dw, FL - dy); g.clip(); g.fillStyle = lin(g, 0, dy, 0, 150, ['#7fc3f0', '#dff2fc']); g.fillRect(dx, dy, dw, 190); [[176, 22, 1], [300, 8, 1.2]].forEach(([x, y, k]) => { g.fillStyle = '#fff'; [[-16, 3, 9], [0, 0, 13], [16, 4, 9]].forEach(([a, b, r]) => { oval(g, x + a * k, y + b * k, r * k); g.fill(); }); }); poly(g, [[dx, 110], [190, 84], [246, 104], [300, 78], [dx + dw, 100], [dx + dw, 200], [dx, 200]], '#8cc3a4'); foliage(g, 160, 104, 26, '#5aa04a', 5, 14); foliage(g, 330, 100, 30, '#4f9446', 9, 14); foliage(g, 205, 116, 18, '#68ac50', 19, 10); rect(g, dx, 124, dw, 80, '#7db163'); g.restore();
      for(let r = 0; r < 5; r++){ const y = dy + r * 44; g.fillStyle = lin(g, 0, y, 0, y + 9, ['#f2f5f8', '#a7b2be']); g.fillRect(dx, y - 4, dw, 9); if(r === 3){ g.fillStyle = lin(g, 0, y, 0, y + 90, ['#dfe5eb', '#9da8b4']); g.fillRect(dx, y, dw, FL - y); rect(g, dx, y + 38, dw, 1.6, 'rgba(30,40,55,.4)'); } } for(let i = 0; i <= 4; i++){ g.fillStyle = lin(g, dx + i * dw / 4 - 4, 0, dx + i * dw / 4 + 4, 0, ['#ffffff', '#9aa6b3']); g.fillRect(dx + i * dw / 4 - 3.5, dy, 7, FL - dy); } g.fillStyle = 'rgba(255,255,255,.22)'; [0, 1, 2, 3].forEach(i => [0, 1, 2].forEach(r => { const x = dx + i * dw / 4 + 5, y = dy + r * 44 + 6; poly(g, [[x + 4, y + 33], [x + 26, y], [x + 36, y], [x + 14, y + 33]], 'rgba(255,255,255,.22)'); }));
      // Verktygstavla till vänster med konturer, och ett rullskåp under.
      rbox(g, 2, -6, 116, 92, 4, 'rgba(20,30,45,.28)'); rbox(g, 0, -10, 116, 92, 4, lin(g, 0, -10, 0, 82, ['#3f7bc0', '#28588f']), '#1c3f68', 1.6); g.fillStyle = 'rgba(8,24,50,.35)'; for(let y = -3; y < 80; y += 8) for(let x = 7; x < 114; x += 8){ oval(g, x, y, 1); g.fill(); }
      const wrench = (x, y, h, r) => { g.fillStyle = lin(g, x - 4, 0, x + 5, 0, ['#ffffff', '#a9b2bc', '#5f6873']); g.fillRect(x - 2, y, 4, h); oval(g, x, y, r); g.fill(); oval(g, x, y + h, r * 0.85); g.fill(); poly(g, [[x - r * 0.45, y - r * 1.2], [x + r * 0.45, y - r * 1.2], [x + r * 0.35, y], [x - r * 0.35, y]], '#2f649f'); oval(g, x, y + h, r * 0.4); g.fillStyle = '#2f649f'; g.fill(); }; [[14, 40, 6], [27, 34, 5.2], [39, 28, 4.6], [50, 22, 4]].forEach(([x, h, r]) => wrench(x, 6, h, r));
      [['#e8473c', 66], ['#f5c02e', 77], ['#43b55a', 88]].forEach(([c, x], i) => { rect(g, x - 1.2, 20, 2.4, 22 - i * 3, '#dfe4ea'); rbox(g, x - 3.6, 2, 7.2, 19, 3, lin(g, x - 4, 0, x + 4, 0, [mix(c, 0.4), c, mix(c, -0.35)])); }); rect(g, 101, 8, 4.4, 36, '#b5793a'); rbox(g, 92, 2, 21, 11, 2.4, lin(g, 0, 2, 0, 13, ['#dfe4ea', '#5f6873']));
      g.strokeStyle = '#dfe4ea'; g.lineWidth = 3; g.beginPath(); g.arc(20, 66, 9, 0.6, 5.2); g.stroke(); rbox(g, 38, 58, 34, 6, 2, '#dfe4ea'); g.strokeStyle = '#8a939d'; g.lineWidth = 1; g.beginPath(); for(let x = 40; x < 71; x += 3){ g.moveTo(x, 64); g.lineTo(x + 1.5, 67); g.lineTo(x + 3, 64); } g.stroke(); rbox(g, 76, 55, 10, 13, 3, '#e8473c'); rbox(g, 86, 58, 22, 6, 2, '#2a2f36');
      const cab = (x, y, w, h, c, n) => { g.fillStyle = 'rgba(0,0,0,.3)'; oval(g, x + w / 2, FL + 3, w * 0.56, 4); g.fill(); rbox(g, x, y, w, h, 4, lin(g, x, 0, x + w, 0, [mix(c, 0.2), c, mix(c, -0.35)]), mix(c, -0.6), 1.2); for(let i = 0; i < n; i++){ const yy = y + 5 + i * (h - 8) / n; rbox(g, x + 4, yy, w - 8, (h - 8) / n - 3, 2, lin(g, 0, yy, 0, yy + 14, [mix(c, 0.32), mix(c, -0.12)])); rbox(g, x + w * 0.28, yy + 3, w * 0.44, 2.6, 1.3, '#e9edf1'); } [x + 9, x + w - 9].forEach(q => { oval(g, q, FL, 4); g.fillStyle = '#1b1d21'; g.fill(); }); }; cab(10, 118, 88, 78, '#d8382c', 4); rbox(g, 6, 112, 96, 8, 2, lin(g, 0, 112, 0, 120, ['#4a525d', '#1d2126'])); rbox(g, 18, 98, 13, 14, 2, '#2f6fd6'); rect(g, 18, 102, 13, 5, '#fff'); rbox(g, 36, 94, 10, 18, 2, '#f5c02e'); rbox(g, 38.5, 89, 5, 6, 1, '#23272d'); rbox(g, 58, 103, 30, 9, 2, '#6b7480'); rect(g, 64, 99, 18, 4, '#3a4048');
      // Däckställ till höger, och en hylla med färgburkar.
      const rx = 386, rw = 128; [rx, rx + rw - 5].forEach(x => { g.fillStyle = lin(g, x, 0, x + 5, 0, ['#ffb84a', '#c96f12']); g.fillRect(x, -14, 5, FL + 14); }); [30, 92, 156].forEach((y, i) => { rect(g, rx, y, rw, 5, '#e08a22'); rect(g, rx, y + 5, rw, 2, 'rgba(0,0,0,.35)'); if(i) [0, 1, 2].forEach(k => tyre(g, rx + 25 + k * 39, y - 19, 18.5)); }); [0, 1, 2].forEach(k => tyre(g, rx + 25 + k * 39, FL - 19, 18.5)); [['#e8473c', 0], ['#2f6fd6', 1], ['#43b55a', 2], ['#f5c02e', 3], ['#9a5bd6', 4]].forEach(([c, i]) => { const x = rx + 11 + i * 22; rbox(g, x, 8, 17, 22, 2, lin(g, x, 0, x + 17, 0, ['#ffffff', '#b9c1ca', '#737d88'])); rect(g, x, 14, 17, 10, c); g.fillStyle = c; oval(g, x + 8.5, 8, 8.5, 2.6); g.fill(); });
      // Till vänster om tavlan, syns när bilen har släp eller är en ledbuss: fler skåp, klocka och affischer.
      if(x0 < -20){ cab(-96, 118, 84, 78, '#2f6fd6', 4); cab(-196, 104, 84, 92, '#e9a02e', 5); cab(-296, 118, 84, 78, '#43a35a', 4); oval(g, -58, 30, 24); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#2a313b'; g.lineWidth = 4; g.stroke(); g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-58, 14); g.lineTo(-58, 30); g.lineTo(-47, 37); g.stroke(); [[-190, '#d8ecf8', '#2f6fd6'], [-290, '#fbe9c4', '#e8473c']].forEach(([x, a, c]) => { rbox(g, x, -8, 70, 88, 2, a, '#2a313b', 2.5); tyre(g, x + 35, 30, 22); rbox(g, x + 10, 62, 50, 9, 3, c); }); }
      // Skylt med bilens färg.
      const sy = Math.max(-66, Math.min(10, y0 + 7)); rbox(g, 162, sy, 164, 30, 7, '#1d2430', '#0c1016', 1.5); rbox(g, 166, sy + 4, 156, 22, 5, null, acc, 2); g.fillStyle = '#fff'; g.font = '900 15px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BILVERKSTAN', 244, sy + 15.5);
      lamps(g, -76, [62, 250, 438], 96, '255,250,232');
      floor(g, x0, x1, y1, '#a9b3bd', '#6d7782', 'rgba(40,52,68,.16)');
      // Golvet speglar porten, och en gul linje ringar in bilens plats.
      g.save(); g.beginPath(); g.rect(x0, FL, x1 - x0, y1 - FL); g.clip(); const q = g.createLinearGradient(0, FL, 0, FL + 84); q.addColorStop(0, 'rgba(232,247,255,.6)'); q.addColorStop(1, 'rgba(232,247,255,0)'); poly(g, [[dx + 6, FL], [dx + dw - 6, FL], [dx + dw + 26, FL + 84], [dx - 26, FL + 84]], q); [62, 438].forEach(x => blob(g, x, FL + 44, 80, '255,252,238', 0.34, 0.2)); g.restore();
      const ln = (a, w) => { g.strokeStyle = a; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, 288); g.lineTo(16, 214); g.lineTo(484, 214); g.lineTo(514, 288); g.closePath(); g.stroke(); }; ln('rgba(60,46,0,.25)', 7); ln('#f2c12e', 5);
    }
    function wash(g, x0, x1, y0, y1){
      g.fillStyle = lin(g, 0, Math.max(y0, -120), 0, FL, ['#1f7f9e', '#4fb6cc', '#a5e2ea']); g.fillRect(x0, y0, x1 - x0, FL - y0); for(let y = FL - 22; y > y0 - 22; y -= 22) for(let x = Math.floor(x0 / 44) * 44 + (Math.round((FL - y) / 22) % 2) * 22 - 22; x < x1; x += 44){ const k = hash(x * 1.3 + y * 7.1); rbox(g, x + 1, y + 1, 42, 20, 2, k > 0.5 ? `rgba(255,255,255,${(0.05 + k * 0.12).toFixed(2)})` : `rgba(0,50,80,${(k * 0.16).toFixed(2)})`); rect(g, x + 3, y + 2, 38, 1.4, 'rgba(255,255,255,.3)'); }
      // Stora borstar på var sin sida, rör med duschmunstycken och en skylt.
      [[34, '#2f7be0'], [466, '#e8473c']].forEach(([x, c], j) => { rbox(g, x - 5, -92, 10, FL + 92, 3, lin(g, x - 5, 0, x + 5, 0, ['#ffffff', '#737d88'])); for(let y = -58; y < FL - 6; y += 6) for(let i = 0; i < 9; i++){ const w = 37 + hash(y + i * 9 + j) * 9, a = (i - 4) / 4; g.strokeStyle = mix(c, 0.35 - Math.abs(a) * 0.65 + (hash(y * 3 + i) - 0.5) * 0.3); g.lineWidth = 4.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + a * w * 0.7, y - 1, x + a * w, y + 6); g.stroke(); } [-64, FL - 6].forEach(y => rbox(g, x - 24, y, 48, 8, 3, lin(g, 0, y, 0, y + 8, ['#e9edf1', '#6b7480']))); });
      g.fillStyle = lin(g, 0, -92, 0, -80, ['#ffffff', '#8b95a0']); g.fillRect(x0, -92, x1 - x0, 12); for(let x = 110; x <= 390; x += 56){ rbox(g, x - 5, -81, 10, 9, 2, '#4a545f'); const q = g.createLinearGradient(0, -72, 0, 60); q.addColorStop(0, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); poly(g, [[x - 3, -72], [x + 3, -72], [x + 24, 60], [x - 24, 60]], q); }
      const sy = Math.max(-52, Math.min(20, y0 + 9)); rbox(g, 164, sy, 172, 38, 12, '#ffffff', '#1f6f9e', 4); g.fillStyle = '#1f6f9e'; g.font = '900 21px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BILTVÄTT', 250, sy + 20); lamps(g, -98, [120, 380], 110, '225,250,255'); floor(g, x0, x1, y1, '#7fb4c4', '#35687e', 'rgba(10,50,70,.25)'); [[90, 268, 70], [330, 288, 96], [440, 254, 44], [210, 252, 60]].forEach(([x, y, w]) => { g.fillStyle = 'rgba(225,248,255,.32)'; oval(g, x, y, w, w * 0.1); g.fill(); });
      for(let i = 0; i < 46; i++){ const x = x0 + hash(i) * (x1 - x0), y = y0 + hash(i + 40) * (y1 - y0), r = 2 + hash(i + 9) * 6; g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1; oval(g, x, y, r); g.stroke(); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill(); g.fillStyle = '#fff'; oval(g, x - r * 0.35, y - r * 0.35, r * 0.2); g.fill(); }
    }

    // ----- Körvärlden: fyra landskap efter varandra – landet, stan, kusten och skogen. -----
    const ZONE = 7000, smooth = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    const zoneAt = p => ((Math.floor(p / ZONE) % 4) + 4) % 4;
    const zoneF = (p, z) => { const u = (((p - z * ZONE) % (ZONE * 4)) + ZONE * 4) % (ZONE * 4); return u < ZONE ? Math.min(smooth(u / 900), smooth((ZONE - u) / 900)) : 0; };
    // Varje figur: [bredd, höjd, ritare, ljus på natten]. Origo är mitt på nederkanten.
    const win = (g, x, y, w, h, fr) => { rect(g, x - 1.6, y - 1.6, w + 3.2, h + 3.2, fr || '#fff'); rect(g, x, y, w, h, lin(g, 0, y, 0, y + h, ['#cfeaff', '#4d7fa6'])); rect(g, x + w / 2 - 0.6, y, 1.2, h, fr || '#fff'); rect(g, x, y + h * 0.42, w, 1.2, fr || '#fff'); };
    const lit = (g, x, y, w, h) => { rect(g, x, y, w, h, '#ffdc86'); blob(g, x + w / 2, y + h / 2, w * 1.5, '255,200,100', 0.55, 0.3); };
    const HC = ['#c8412f', '#e9b645', '#6f9fc8', '#f0e2c4', '#d98a9a', '#7fae7a'];
    const house = v => [96, 104, g => { const c = HC[v % 6], w = 60, h = 40 + (v % 2) * 14; g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 40, 3.4); g.fill(); rect(g, 14, -h - 33, 8, 22, lin(g, 14, 0, 22, 0, ['#b05a44', '#6e2f22'])); rect(g, -w / 2, -h, w, h, lin(g, -w / 2, 0, w / 2, 0, [mix(c, 0.15), c, mix(c, -0.25)])); g.fillStyle = 'rgba(0,0,0,.1)'; for(let x = -w / 2 + 4; x < w / 2; x += 5) g.fillRect(x, -h, 1, h); poly(g, [[-w / 2 - 7, -h + 1], [0, -h - 30], [w / 2 + 7, -h + 1]], lin(g, -30, 0, 34, 0, v % 3 ? ['#d4694c', '#7a2c1c'] : ['#66707d', '#2c333d'])); poly(g, [[-w / 2 + 4, -h + 1], [0, -h - 23], [w / 2 - 4, -h + 1]], mix(c, -0.06)); g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-w / 2 - 7, -h + 1); g.lineTo(0, -h - 30); g.lineTo(w / 2 + 7, -h + 1); g.stroke(); [-w / 2, w / 2 - 3].forEach(x => rect(g, x, -h, 3, h, '#fff')); win(g, -6, -h - 13, 12, 11); [-22, 10].forEach(x => { win(g, x, -h + 9, 12, 13); if(h > 50) win(g, x, -19, 12, 12); }); rbox(g, -5.5, -21, 11, 21, 1.5, v % 2 ? '#2f6b5f' : '#7a4a26', '#fff', 1.6); [-24, 22].forEach((x, i) => foliage(g, x, -5, 7, '#4f9a44', v * 9 + i * 30, 7)); },
      g => { const h = 40 + (v % 2) * 14; lit(g, -6, -h - 13, 12, 11); [-22, 10].forEach((x, i) => { if((v + i) % 3) lit(g, x, -h + 9, 12, 13); }); }];
    const tree = v => [92, 126, g => { const h = 44 + v * 8; g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 26, 3.4); g.fill(); trunk(g, 0, -h, 0, 4.6); [[0, -h - 18, 26], [-17, -h - 2, 18], [17, -h - 3, 19]].forEach(([x, y, r], i) => foliage(g, x, y, r, ['#6aa844', '#4f9a4a', '#87ad44', '#5c9c52'][v % 4], v * 60 + i * 20, 13)); }];
    const birch = [70, 112, g => { g.fillStyle = 'rgba(0,0,0,.18)'; oval(g, 0, 0, 20, 3); g.fill(); [[-7, 78], [6, 88]].forEach(([x, h]) => { g.fillStyle = lin(g, x - 3, 0, x + 3, 0, ['#ffffff', '#c3c6c4']); g.fillRect(x - 2.6, -h, 5.2, h); g.fillStyle = '#2c2c2c'; for(let y = 6; y < h; y += 9) g.fillRect(x - 2.6 + (hash(y + x) > 0.5 ? 2 : 0), -y, 3, 1.6); }); [[-10, -70, 19], [8, -84, 21], [0, -54, 17]].forEach(([x, y, r], i) => foliage(g, x, y, r, '#94c04e', 200 + i * 20, 12)); }];
    const spr = v => [66, 126, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 20, 3); g.fill(); spruce(g, 0, 0, 84 + v * 18, ['#2f6e46', '#3b7d4c', '#295f45'][v]); }];
    const barn = [150, 100, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 68, 4); g.fill(); rect(g, 46, -70, 17, 70, lin(g, 46, 0, 63, 0, ['#eef2f5', '#7d8792'])); g.beginPath(); g.ellipse(54.5, -70, 8.5, 9, 0, Math.PI, 0); g.fillStyle = '#b8402f'; g.fill(); const p = [[-52, 0], [-52, -42], [-40, -66], [-8, -84], [24, -66], [36, -42], [36, 0]]; poly(g, p, lin(g, -52, 0, 36, 0, ['#cf4838', '#b0372b', '#7c1f16'])); g.fillStyle = 'rgba(0,0,0,.14)'; for(let x = -50; x < 36; x += 6) g.fillRect(x, -58, 1.2, 58); g.strokeStyle = '#454d58'; g.lineWidth = 6; g.beginPath(); p.slice(1, 6).forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); p.slice(1, 6).forEach(([x, y]) => g.lineTo(x, y + 4)); g.stroke(); rect(g, -24, -32, 32, 32, '#8f2b20'); g.lineWidth = 2.4; g.strokeRect(-24, -32, 32, 32); g.beginPath(); g.moveTo(-24, -32); g.lineTo(8, 0); g.moveTo(8, -32); g.lineTo(-24, 0); g.stroke(); win(g, -14, -60, 12, 12); }, g => lit(g, -14, -60, 12, 12)];
    const cow = v => [56, 40, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 20, 2.4); g.fill(); const c = v ? '#a8602c' : '#f7f5ef'; g.strokeStyle = mix(c, -0.35); g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); [-13, -8, 8, 13].forEach(x => { g.moveTo(x, -12); g.lineTo(x, -1); }); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-17, -22); g.quadraticCurveTo(-23, -14, -20, -7); g.stroke(); rbox(g, -18, -25, 35, 16, 7, lin(g, 0, -25, 0, -9, [mix(c, 0.2), mix(c, -0.2)])); if(!v){ g.fillStyle = '#2c2a2c'; oval(g, -8, -19, 5.5, 4.5, 0.4); g.fill(); oval(g, 7, -16, 5, 4); g.fill(); } oval(g, 2, -8.6, 3.6, 2.2); g.fillStyle = '#f0a8a8'; g.fill(); rbox(g, 13, -33, 13, 13, 5, lin(g, 0, -33, 0, -20, [mix(c, 0.2), c])); oval(g, 23, -23.5, 5, 4); g.fillStyle = '#f0b4ac'; g.fill(); g.fillStyle = '#2c2a2c'; oval(g, 20, -29, 1.3); g.fill(); oval(g, 24.5, -24, 0.8); g.fill(); oval(g, 12, -31, 4, 1.8, 0.3); g.fill(); }];
    const bale = [36, 28, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 15, 2.6); g.fill(); const q = g.createRadialGradient(-3, -15, 1, 0, -12, 13); q.addColorStop(0, '#ffe79a'); q.addColorStop(1, '#b8842c'); g.fillStyle = q; oval(g, 0, -12, 12); g.fill(); g.strokeStyle = 'rgba(120,76,14,.6)'; g.lineWidth = 1; g.beginPath(); for(let a = 0; a < 20; a += 0.25) g.lineTo(Math.cos(a) * a * 0.56, -12 + Math.sin(a) * a * 0.56); g.stroke(); }];
    const mast = [20, 140, g => poly(g, [[-3.4, 0], [-1.5, -130], [1.5, -130], [3.4, 0]], lin(g, -3, 0, 3, 0, ['#ffffff', '#b8c3cd'])), g => { blob(g, 0, -131, 9, '255,60,40', 0.95); }];
    const tower = v => { const w = [40, 52, 34, 46][v], h = [120, 92, 150, 108][v], c = ['#8fa6c0', '#c79a7c', '#7f93b4', '#b9b3a6'][v], cells = f => { for(let y = 8, r = 0; y < h - 12; y += 11, r++) for(let x = -w / 2 + 4, i = 0; x < w / 2 - 6; x += 9, i++) f(x, -h + y, r * 7 + i * 3 + v); }; return [70, 178, g => { rect(g, -w / 2, -h, w, h, lin(g, -w / 2, 0, w / 2, 0, [mix(c, 0.22), c, mix(c, -0.3)])); cells((x, y) => rect(g, x, y, 6, 7, lin(g, 0, y, 0, y + 7, ['#e2f3ff', '#5d86a8']))); rect(g, -w / 2 - 2, -h - 3, w + 4, 4, mix(c, -0.3)); if(v === 2){ rect(g, -1, -h - 22, 2, 20, '#4a525d'); } if(v === 1){ rect(g, -14, -h - 10, 13, 8, '#6f7a86'); } if(v === 3){ poly(g, [[-w / 2, -h - 2], [0, -h - 18], [w / 2, -h - 2]], mix(c, -0.35)); } }, g => { cells((x, y, k) => { if(hash(k * 1.7) > 0.42) rect(g, x, y, 6, 7, hash(k) > 0.7 ? '#bfe0ff' : '#ffd98a'); }); if(v === 2) blob(g, 0, -h - 22, 8, '255,60,40', 0.95); }]; };
    const church = [84, 150, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 38, 3.4); g.fill(); const c = '#f3ecdc'; rect(g, -8, -38, 44, 38, lin(g, -8, 0, 36, 0, [c, mix(c, -0.25)])); poly(g, [[-10, -37], [-4, -58], [32, -58], [39, -37]], '#59636f'); rect(g, -32, -76, 26, 76, lin(g, -32, 0, -6, 0, ['#fffaf0', '#c9bfa9'])); poly(g, [[-35, -75], [-19, -128], [-3, -75]], lin(g, -35, 0, -3, 0, ['#5fa08c', '#2c6456'])); rect(g, -20, -140, 2, 14, '#e2b13a'); rect(g, -23, -136, 8, 2, '#e2b13a'); oval(g, -19, -62, 6.4); g.fillStyle = '#23303c'; g.fill(); g.strokeStyle = '#e2b13a'; g.lineWidth = 1.2; g.stroke(); g.beginPath(); g.moveTo(-19, -66); g.lineTo(-19, -62); g.lineTo(-16, -61); g.stroke(); [2, 14, 26].forEach(x => { g.beginPath(); g.moveTo(x - 3, -8); g.lineTo(x - 3, -24); g.arc(x, -24, 3, Math.PI, 0); g.lineTo(x + 3, -8); g.fillStyle = '#5d86a8'; g.fill(); }); rbox(g, -25, -22, 12, 22, [6, 6, 0, 0], '#6b3f1e'); }, g => [2, 14, 26].forEach(x => lit(g, x - 3, -25, 6, 17))];
    const light = [50, 130, g => { oval(g, 0, 0, 24, 7); g.fillStyle = '#8d9198'; g.fill(); const w = y => 11 - y * 0.05; for(let i = 0; i < 5; i++){ const a = i * 17, b = a + 17; poly(g, [[-w(a), -a], [-w(b), -b], [w(b), -b], [w(a), -a]], lin(g, -11, 0, 11, 0, i % 2 ? ['#ffffff', '#c3cad2'] : ['#ff6a58', '#a81f14'])); } rect(g, -10, -88, 20, 4, '#2c333d'); rect(g, -6, -100, 12, 13, lin(g, 0, -100, 0, -87, ['#fff7c8', '#f0c860'])); poly(g, [[-8, -99], [0, -110], [8, -99]], '#a81f14'); }, g => blob(g, 0, -94, 24, '255,240,180', 1, 0.3)];
    const boathouse = v => [70, 56, g => { const c = v ? '#e0b04a' : '#b83a2c'; g.fillStyle = '#5d4630'; [-22, -8, 8, 20].forEach(x => g.fillRect(x, -8, 3, 10)); rect(g, -27, -9, 54, 3, '#8a6a48'); rect(g, -22, -32, 44, 24, lin(g, -22, 0, 22, 0, [mix(c, 0.12), mix(c, -0.25)])); g.fillStyle = 'rgba(0,0,0,.14)'; for(let x = -20; x < 22; x += 4) g.fillRect(x, -32, 1, 24); poly(g, [[-26, -31], [-15, -47], [15, -47], [26, -31]], lin(g, 0, -47, 0, -31, ['#6d7784', '#343c47'])); win(g, -15, -26, 9, 9); rbox(g, 4, -28, 12, 20, 1, '#f3efe6'); }, g => lit(g, -15, -26, 9, 9)];
    const boat = v => [52, 62, g => { const c = ['#ffffff', '#ffd34d', '#ff7a5a'][v]; poly(g, [[-20, -8], [20, -8], [14, 0], [-14, 0]], lin(g, 0, -8, 0, 0, v ? ['#ffffff', '#b8c3cd'] : ['#2f6fd6', '#1b437f'])); rect(g, -1, -56, 1.8, 48, '#6b4a2a'); poly(g, [[2, -54], [18, -12], [2, -12]], lin(g, 2, 0, 18, 0, [c, mix(c, -0.18)])); poly(g, [[-3, -48], [-15, -12], [-3, -12]], mix(c, -0.08)); }];
    const moose = [70, 66, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 22, 2.6); g.fill(); const c = '#6e4a2e'; g.strokeStyle = '#c9b79c'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); [-14, -9, 9, 14].forEach(x => { g.moveTo(x, -20); g.lineTo(x, -1); }); g.stroke(); g.fillStyle = lin(g, 0, -42, 0, -16, [mix(c, 0.2), mix(c, -0.35)]); oval(g, -2, -28, 19, 10); g.fill(); oval(g, 11, -34, 10, 10); g.fill(); poly(g, [[13, -40], [25, -50], [31, -44], [17, -28]], mix(c, 0.05)); rbox(g, 24, -51, 15, 8.5, 4, mix(c, 0.12)); g.fillStyle = '#1d1512'; oval(g, 28.5, -48, 1.1); g.fill(); oval(g, 37, -47, 0.9); g.fill(); g.strokeStyle = '#d9b98a'; g.lineWidth = 2.6; g.beginPath(); [[-1, 1], [1, 1]].forEach(([s]) => { g.moveTo(25, -51); g.quadraticCurveTo(25 + s * 9, -53, 25 + s * 13, -62); g.moveTo(25 + s * 8, -54); g.lineTo(25 + s * 7, -62); }); g.stroke(); }];
    const rock = v => [54, 34, g => { g.fillStyle = 'rgba(0,0,0,.2)'; oval(g, 0, 0, 22, 3); g.fill(); poly(g, [[-20, 0], [-16, -13], [-4, -20 - v * 6], [9, -17], [18, -8], [21, 0]], lin(g, -10, -20, 8, 0, ['#c9ccd0', '#8a8f96', '#5a5f68'])); poly(g, [[-16, -13], [-4, -20 - v * 6], [-1, -10], [-9, -3]], 'rgba(255,255,255,.22)'); g.fillStyle = 'rgba(100,150,60,.7)'; oval(g, -5, -17 - v * 5, 7, 2.4, -0.3); g.fill(); }];
    const lamp = [60, 140, g => { rbox(g, -4, -10, 8, 10, 2, '#39414b'); rect(g, -2, -118, 4, 112, lin(g, -2, 0, 2, 0, ['#8d97a3', '#39414b'])); g.strokeStyle = '#59636f'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, -117); g.quadraticCurveTo(1, -130, 13, -130); g.lineTo(18, -130); g.stroke(); rbox(g, 12, -134, 17, 6, 3, lin(g, 0, -134, 0, -128, ['#8d97a3', '#39414b'])); rbox(g, 14, -128.6, 13, 2.2, 1, '#e9edf1'); }, g => { rbox(g, 14, -128.8, 13, 2.8, 1, '#fff6cf'); }];
    const fence = [44, 26, g => { [-20, -7, 6].forEach(x => { rect(g, x, -20, 5, 20, lin(g, x, 0, x + 5, 0, ['#ffffff', '#c3bba9'])); poly(g, [[x, -20], [x + 2.5, -24], [x + 5, -20]], '#fff'); }); rect(g, -22, -16, 44, 3, '#efe9dc'); rect(g, -22, -8, 44, 3, '#efe9dc'); }];
    const rail = [44, 20, g => { [-14, 8].forEach(x => rect(g, x, -13, 4, 13, '#6b7480')); rect(g, -22, -16, 44, 8, lin(g, 0, -16, 0, -8, ['#ffffff', '#8b95a0', '#dfe4ea', '#6b7480'])); }];
    const sign = v => [40, 58, g => { rect(g, -1.4, -34, 2.8, 34, '#8d97a3'); if(v === 0){ poly(g, [[0, -57], [16, -30], [-16, -30]], '#d6301f'); poly(g, [[0, -50], [10.5, -33], [-10.5, -33]], '#ffd23f'); g.save(); g.translate(-3, -33.6); g.scale(0.24, 0.24); g.fillStyle = '#1d1d20'; g.fillRect(-14, -34, 24, 16); g.fillRect(-13, -20, 4, 19); g.fillRect(5, -20, 4, 19); g.fillRect(8, -44, 16, 12); g.fillRect(12, -56, 3, 13); g.fillRect(20, -56, 3, 13); g.restore(); } else { rbox(g, -17, -54, 34, 20, 3, v === 1 ? '#2468c8' : '#2f8a4a', '#fff', 1.6); poly(g, [[-9, -46], [2, -46], [2, -50], [11, -44], [2, -38], [2, -42], [-9, -42]], '#fff'); } }];
    const S = {barn, birch, bale, mast, church, light, moose, lamp, fence, rail}; [0, 1, 2, 3, 4, 5].forEach(v => S['house' + v] = house(v)); [0, 1, 2, 3].forEach(v => { S['tree' + v] = tree(v); S['tower' + v] = tower(v); }); [0, 1, 2].forEach(v => { S['spr' + v] = spr(v); S['boat' + v] = boat(v); S['sign' + v] = sign(v); }); [0, 1].forEach(v => { S['cow' + v] = cow(v); S['bh' + v] = boathouse(v); S['rock' + v] = rock(v); });

    // Grästuvor, med och utan blommor i landskapets färger.
    [['#ffffff', '#ffd23f', '#5b8ff0'], null, ['#ff8fb7', '#ffffff', '#ffd23f'], ['#b98af0', '#ffffff', '#ffd23f']].forEach((cs, z) => { for(let v = 0; v < 5; v++) S['tuft' + z + v] = [14, 18, g => { const h = 6 + v; g.strokeStyle = v & 1 ? '#7fc255' : '#357a2e'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); [[-3, 1], [0.6, 1.25], [3.4, 0.9]].forEach(([d, k]) => { g.moveTo(0, 0); g.lineTo(d, -h * k); }); g.stroke(); if(cs && v < 3){ g.fillStyle = cs[v]; for(let a = 0; a < 5; a++){ oval(g, 0.6 + Math.cos(a * 1.257) * 1.8, -h * 1.3 + Math.sin(a * 1.257) * 1.8, 1.4); g.fill(); } g.fillStyle = '#f0a020'; oval(g, 0.6, -h * 1.3, 1.15); g.fill(); } }]; });

    // Själva världen. px = bildpunkter per enhet. paint(g, cam, ground, night, t, items) ritar en bild.
    function World(px){
      const cache = new Map(), RS = Math.min(3, px);
      const get = (k, n, hz) => { const key = k + (n ? 'n' : 'd') + hz; let e = cache.get(key); if(e) return e; const [w, h, day, li] = S[k], c = document.createElement('canvas'), q = RS * (hz > 1 ? 0.75 : 1.15); c.width = Math.ceil(w * q); c.height = Math.ceil((h + 8) * q); const b = c.getContext('2d'); b.setTransform(q, 0, 0, q, w / 2 * q, h * q); day(b); b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-atop'; if(n){ b.fillStyle = hz > 1 ? 'rgba(24,34,78,.8)' : hz ? 'rgba(14,22,58,.72)' : 'rgba(10,16,44,.62)'; b.fillRect(0, 0, c.width, c.height); } else if(hz){ b.fillStyle = hz > 1 ? 'rgba(176,212,232,.48)' : 'rgba(196,220,220,.15)'; b.fillRect(0, 0, c.width, c.height); } b.globalCompositeOperation = 'source-over'; if(n && li){ b.setTransform(q, 0, 0, q, w / 2 * q, h * q); li(b); } e = {c, w, h: h + 8, oy: h}; cache.set(key, e); return e; };
      const put = (g, k, x, y, s, n, hz) => { const e = get(k, n, hz || 0); if(x + e.w * s / 2 < -4 || x - e.w * s / 2 > 804) return; g.drawImage(e.c, x - e.w * s / 2, y - e.oy * s, e.w * s, e.h * s); };
      const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * px); c.height = Math.ceil(h * px); const b = c.getContext('2d'); b.setTransform(px, 0, 0, px, 0, 0); f(b); return c; };
      let L = {};
      // Himlen, molnen och fjällen: färdiga bilder för dag och natt.
      const layers = n => L[n ? 1 : 0] || (L[n ? 1 : 0] = {
        sky: mk(800, 400, b => { b.fillStyle = lin(b, 0, 0, 0, 290, n ? ['#060b24', '#14204e', '#35407a', '#6a5a8c'] : ['#2f8fe0', '#7cc3f0', '#cfeafa', '#fff3da']); b.fillRect(0, 0, 800, 400); if(n){ for(let i = 0; i < 150; i++){ b.fillStyle = `rgba(255,255,255,${(0.3 + hash(i + 5) * 0.7).toFixed(2)})`; oval(b, hash(i) * 800, hash(i + 50) * 230, 0.4 + hash(i + 3) * 0.9); b.fill(); } b.fillStyle = 'rgba(170,180,255,.05)'; for(let i = 0; i < 40; i++){ oval(b, i * 21, 150 - i * 2.8 + hash(i) * 30, 34, 13, -0.13); b.fill(); } blob(b, 655, 78, 120, '205,216,255', 0.5, 0.25); const q = b.createRadialGradient(648, 70, 3, 655, 78, 27); q.addColorStop(0, '#fffef2'); q.addColorStop(1, '#cdd3e6'); b.fillStyle = q; oval(b, 655, 78, 25); b.fill(); b.fillStyle = 'rgba(120,130,165,.28)'; [[648, 72, 5], [664, 86, 4], [657, 92, 3], [665, 69, 3]].forEach(([x, y, r]) => { oval(b, x, y, r); b.fill(); }); } else { blob(b, 655, 78, 250, '255,246,205', 0.85, 0.18); b.fillStyle = '#fffbe6'; oval(b, 655, 78, 25); b.fill(); } }),
        clouds: mk(1200, 170, b => { const lt = n ? '66,76,124' : '255,255,255', dk = n ? '36,44,88' : '196,222,240'; [[120, 80, 1.1], [400, 52, 0.8], [640, 104, 1.25], [900, 60, 0.95], [1060, 118, 0.7]].forEach(([x, y, k]) => { b.save(); b.beginPath(); [[-36, 10, 15], [-14, 0, 22], [14, -14, 27], [44, -4, 23], [68, 9, 16]].forEach(([dx, dy, r]) => { b.moveTo(x + (dx + r) * k, y + dy * k); b.arc(x + dx * k, y + dy * k, r * k, 0, 7); }); b.rect(x - 40 * k, y + 5 * k, 110 * k, 20 * k); b.clip(); b.fillStyle = lin(b, 0, y - 40 * k, 0, y + 26 * k, [`rgb(${lt})`, `rgb(${lt})`, `rgb(${dk})`]); b.fillRect(x - 60 * k, y - 50 * k, 160 * k, 80 * k); b.restore(); }); }),
        far: mk(1200, 130, b => { const top = (x, a) => 62 + a * 8 - (18 * Math.sin(x * Math.PI * 2 / 1200 * 2 + a) + 13 * Math.sin(x * Math.PI * 2 / 1200 * 5 + 1 + a * 2) + 9 * Math.abs(Math.sin(x * Math.PI * 2 / 1200 * 11 + a * 3))) * (a ? 0.7 : 1.15); [0, 1].forEach(a => { b.fillStyle = lin(b, 0, 10, 0, 125, n ? (a ? ['#27325f', '#3a4274'] : ['#2c3768', '#4a4c80']) : (a ? ['#86b3b4', '#b9d9d0'] : ['#8fb1cf', '#cfe3ea'])); b.beginPath(); b.moveTo(0, 130); for(let x = 0; x <= 1200; x += 4) b.lineTo(x, top(x, a * 1)); b.lineTo(1200, 130); b.fill(); if(!a){ b.save(); b.clip(); b.fillStyle = n ? 'rgba(190,205,255,.3)' : 'rgba(255,255,255,.85)'; b.beginPath(); b.moveTo(0, 0); b.lineTo(1200, 0); for(let x = 1200; x >= 0; x -= 7) b.lineTo(x, 39 + (Math.round(x / 7) % 2) * 7); b.fill(); b.restore(); } }); })});
      const roll = (g, im, w, y, h, off) => { for(let x = -(((off % w) + w) % w); x < 800; x += w) g.drawImage(im, x, y, w + 0.5, h); };
      const hillA = (o, c) => 262 + 7 * Math.sin(o / 170) + 4 * Math.sin(o / 71 + 1) + c * 22, hillB = (o, c) => 281 + 8 * Math.sin(o / 210) + c * 14;
      function paint(g, cam, road, rampTop, n, t, items, got){
        const D = layers(n), KA = 0.38, KB = 0.62, mid = cam + 400, cst = zoneF(mid, 2), cty = zoneF(mid, 1), wood = zoneF(mid, 3), HA = o => hillA(o, cst), HB = o => hillB(o, cst);
        g.drawImage(D.sky, 0, 0, 800, 400); g.globalAlpha = n ? 0.8 : 1; roll(g, D.clouds, 1200, 10, 170, cam * 0.05 + t * 3); g.globalAlpha = 1; roll(g, D.far, 1200, 168 + cst * 40, 130, cam * 0.14);
        // Havet på kusten, med segelbåtar och solglitter.
        if(cst > 0.01){ const y = 232 + (1 - cst) * 60; g.fillStyle = lin(g, 0, y, 0, 330, n ? ['#3a4478', '#121c44'] : ['#bfe4f0', '#3f9ccb', '#2476ab']); g.fillRect(0, y, 800, 170); g.fillStyle = n ? 'rgba(215,225,255,.35)' : 'rgba(255,255,255,.6)'; for(let i = 0; i < 34; i++){ const x = ((hash(i) * 900 - cam * 0.2) % 900 + 900) % 900 - 50, q = hash(i + 7); g.fillRect(x, y + 4 + q * 44, (8 + hash(i + 4) * 22) * (0.6 + Math.sin(t * 2 + i) * 0.4), 0.8 + q); } for(let i = 0; i < 9; i++) g.fillRect(655 - 14 + Math.sin(t * 2 + i * 2) * 7 - i, y + 3 + i * 5, 28 + i * 2, 1.4); for(let i = Math.floor(cam * 0.24 / 170) - 1; i < cam * 0.24 / 170 + 6; i++){ const h = Math.abs(i); put(g, 'boat' + h % 3, i * 170 + hash(i + 3) * 80 - cam * 0.24, y + 13 + hash(i + 8) * 16 + Math.sin(t * 1.4 + i) * 0.8, 0.5 + hash(i + 8) * 0.35, n, 1); } }
        // Bakre kullen: skog, vindkraft eller stadens höghus.
        const hill = (H, K, cols, D) => { g.beginPath(); for(let x = 0; x <= 800; x += 20) g.lineTo(x, H(x + cam * K)); for(let x = 800; x >= 0; x -= 40) g.lineTo(x, Math.max(H(x + cam * K), D(x)) + 4); g.closePath(); g.fillStyle = lin(g, 0, 250, 0, 330, cols); g.fill(); };
        const rowA = back => { for(let i = Math.floor(cam * KA / 40) - 3; i < (cam * KA + 800) / 40 + 3; i++){ const o = i * 40 + hash(i) * 26, x = o - cam * KA, z = zoneAt((o - 400) / KA + 400), r = hash(i + 31), y = HA(o) + 3; if(z === 1){ if(back) put(g, 'tower' + Math.floor(r * 3.99), x, y + 4, 0.55 + hash(i + 8) * 0.3, n, 2); else if(r > 0.55) put(g, 'house' + Math.floor(hash(i + 2) * 5.99), x, y + 6, 0.42, n, 2); } else if(z === 3){ if(back) put(g, 'spr' + Math.floor(r * 2.99), x, y + 3, 0.6 + hash(i + 8) * 0.25, n, 2); else put(g, 'spr' + Math.floor(hash(i + 4) * 2.99), x + 18, y + 9, 0.55, n, 2); } else if(z === 0 && back && i % 7 === 0){ put(g, 'mast', x, y, 0.62, n, 2); const hy = y - 131 * 0.62; g.strokeStyle = n ? '#4a5488' : '#f4f8fb'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); for(let b = 0; b < 3; b++){ const a = t * 1.3 + i + b * 2.094; g.moveTo(x, hy); g.lineTo(x + Math.cos(a) * 27, hy + Math.sin(a) * 27); } g.stroke(); } else if(!back && r > (z === 2 ? 0.75 : 0.5)) put(g, (r > 0.8 ? 'spr' + Math.floor(hash(i) * 2.99) : 'tree' + Math.floor(hash(i + 4) * 3.99)), x, y + 5, 0.42, n, 2); } };
        rowA(true); hill(HA, KA, n ? ['#2a3866', '#1d2a4c'] : ['#a9cfa4', '#86b978'], x => HB(x + cam * KB) + 6); rowA(false);
        // Främre kullen: hus, lador, kor, sjöbodar, granar och älgar.
        hill(HB, KB, n ? ['#1c2b45', '#131f33'] : ['#93c46c', '#6fae52', '#5b9a45'], x => Math.min(...[-20, 0, 20].map(d => road(x + d + cam))) > 0 ? road(x + cam) + 2 : 400); if(!n){ g.strokeStyle = 'rgba(255,255,220,.35)'; g.lineWidth = 1.4; g.beginPath(); for(let x = 0; x <= 800; x += 20) g.lineTo(x, HB(x + cam * KB) + 0.6); g.stroke(); }
        for(let i = Math.floor(cam * KB / 58) - 3; i < (cam * KB + 800) / 58 + 3; i++){ const o = i * 58 + hash(i + 70) * 24, x = o - cam * KB, z = zoneAt((o - 400) / KB + 400), r = hash(i + 17), q = hash(i + 91), y = HB(o) + 2 + q * 5, m = ((i % 9) + 9) % 9;
          let k, s = 0.72; if(z === 1) k = m === 4 ? 'church' : r > 0.25 ? 'house' + Math.floor(q * 5.99) : 'tree' + Math.floor(q * 3.99); else if(z === 2) k = m === 2 ? 'light' : m % 3 === 0 ? 'bh' + m / 3 % 2 : m === 7 ? 'house' + Math.floor(q * 5.99) : r > 0.6 ? 'rock' + (i & 1) : r > 0.35 ? 'birch' : null; else if(z === 3) k = m === 5 ? 'moose' : r > 0.86 ? 'birch' : r > 0.78 ? 'rock' + (i & 1) : 'spr' + Math.floor(q * 2.99); else k = m === 1 ? 'barn' : m === 3 || m === 4 ? 'cow' + (q > 0.5 ? 1 : 0) : m === 6 ? 'bale' : m === 7 ? 'house' + Math.floor(q * 5.99) : r > 0.3 ? 'tree' + Math.floor(q * 3.99) : 'birch';
          if(!k) continue; if(k[0] === 'c' && k[1] === 'o') s = 0.62; if(k === 'light') s = 0.95; put(g, k, x, y, s, n, 1); if(n && k === 'light'){ const a = t * 0.9; g.save(); g.globalCompositeOperation = 'lighter'; const lx = x, ly = y - 94 * s, w = Math.cos(a); poly(g, [[lx, ly - 2], [lx + w * 260, ly - 22], [lx + w * 260, ly + 22], [lx, ly + 2]], (() => { const e = g.createLinearGradient(lx, 0, lx + w * 260 || lx + 1, 0); e.addColorStop(0, 'rgba(255,244,190,.4)'); e.addColorStop(1, 'rgba(255,244,190,0)'); return e; })()); g.restore(); } }
        // Vägrenen bakom vägen med stängsel, träd, skyltar och gatlyktor.
        const far = -17, near = 15, edge = (d, st) => { for(let x = -20; x <= 820; x += st || 10) g.lineTo(x, road(x + cam) + d); };
        const edgeBack = () => { for(let x = -20; x <= 820; x += 20) g[x === -20 ? 'moveTo' : 'lineTo'](x, road(x + cam) + 12); g.lineTo(820, 400); g.lineTo(-20, 400); g.closePath(); }; g.beginPath(); edge(-27, 20); for(let x = 820; x >= -20; x -= 20) g.lineTo(x, road(x + cam) - 12); g.closePath(); edgeBack(); g.fillStyle = lin(g, 0, 250, 0, 400, n ? ['#1a2c33', '#12211f', '#0c1716'] : ['#86c65c', '#62aa44', '#3f8534']); g.fill();
        for(let i = Math.floor(cam / 42) - 1; i < (cam + 800) / 42 + 1; i++){ const p = i * 42, x = p - cam, z = zoneAt(p), y = road(p) - 21, r = hash(i + 200), a = Math.atan2(road(p + 21) - road(p - 21), 42); if(z === 0 && hash(Math.floor(i / 12) + 3) > 0.35 || z === 2){ g.save(); g.translate(x, y); g.rotate(a); put2(g, z ? 'rail' : 'fence', 1, n); g.restore(); } else if(r > 0.72) put(g, z === 3 ? (r > 0.86 ? 'spr1' : 'rock0') : z === 1 ? 'tree' + (i & 3) : 'birch', x, y - 2, z === 1 ? 0.8 : 0.95, n, 0); }
        const postList = []; for(let i = Math.floor(cam / 420) - 1; i < cam / 420 + 3; i++){ const p = i * 420 + 200, z = zoneAt(p), x = p - cam; if(z === 3 || z === 0 && i % 2){ put(g, 'sign' + (z === 3 ? 0 : 1 + (i & 2) / 2), x, road(p) - 18, 0.95, n, 0); } else { postList.push([x, road(p) - 18]); put(g, 'lamp', x, road(p) - 18, 0.95, n, 0); } }
        // Vägen: asfalt med kantlinjer och mittstreck.
        g.beginPath(); edge(far); for(let x = 820; x >= -20; x -= 10) g.lineTo(x, road(x + cam) + near); g.closePath(); g.fillStyle = n ? '#2c3242' : '#5a626d'; g.fill(); g.fillStyle = n ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.11)'; for(let i = Math.floor(cam / 16); i < (cam + 800) / 16; i++){ const p = i * 16; g.fillRect(p - cam, road(p) + far + hash(i) * 31, 2.4, 1); } g.fillStyle = 'rgba(0,0,0,.16)'; for(let i = Math.floor(cam / 16); i < (cam + 800) / 16; i++) g.fillRect(i * 16 - cam + 3, road(i * 16) + far + hash(i + 999) * 31, 2.4, 1);
        const stroke = (d, c, w, dash) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'butt'; if(dash){ g.setLineDash(dash); g.lineDashOffset = cam + 20; } g.beginPath(); edge(d); g.stroke(); g.setLineDash([]); }; stroke(far + 1.5, n ? 'rgba(200,210,235,.5)' : 'rgba(255,255,255,.85)', 1.3); stroke(near - 2, n ? 'rgba(200,210,235,.55)' : 'rgba(255,255,255,.9)', 1.9); stroke(-5, n ? 'rgba(200,210,235,.55)' : '#ffffff', 2.3, [20, 24]); stroke(near + 1.6, n ? '#1d2230' : '#8f8a78', 4);
        // Skuggan under vägkanten, gräs och blommor framför.
        for(let i = Math.floor(cam / 17) - 1; i < (cam + 800) / 17 + 1; i++){ const p = i * 17 + hash(i) * 12, y = road(p) + near + 7 + hash(i + 60) * hash(i + 61) * 62; if(y < 396) put(g, 'tuft' + zoneAt(p) + (hash(i + 12) > 0.68 ? ((i % 3) + 3) % 3 : 3 + (i & 1)), p - cam, y, 0.9 + (y - 300) * 0.007, n, 0); }
        if(TUN){ items.forEach(it => { if(it.kind === 'drift') zon(g, it, it.x - cam, cam, road, t, n); }); // Däckspår
          g.lineCap = 'butt'; SPAR.forEach(([a, b]) => { if(b < cam - 20 || a > cam + 820) return; for(const d of [-1, 9]){ g.strokeStyle = n ? 'rgba(4,5,10,.55)' : 'rgba(18,20,24,.50)'; g.lineWidth = 3.4; g.beginPath(); for(let p = a; ; p = Math.min(b, p + 12)){ g.lineTo(p - cam, road(p) + d + Math.sin(p / 46) * 2.6); if(p >= b) break; } g.stroke(); } }); }
        // Pölar, ramper och stjärnor.
        items.forEach(it => { const x = it.x - cam; if(it.kind === 'skrot'){ skrot(g, it, x, road, n); return; } if(it.kind === 'drift') return; if(it.kind === 'eld'){ brand(g, it, x, road, t, n); return; } if(it.kind === 'ramp' && MON){ kulle(g, it, x, road, rampTop, n); return; } if(it.kind === 'ramp'){
            const N = [0, 60, 80, 170], T = u => rampTop(it.x + u), B = u => road(it.x + u); g.beginPath(); N.forEach(u => g.lineTo(x + u, T(u) + 7)); [170, 120, 60, 0].forEach(u => g.lineTo(x + u, B(u) + 9)); g.closePath(); g.fillStyle = lin(g, 0, B(70) - 24, 0, B(70) + 10, n ? ['#6d5a28', '#3a2f16'] : ['#f0b43c', '#b8741a']); g.fill(); g.save(); g.clip(); g.strokeStyle = n ? 'rgba(20,16,8,.7)' : 'rgba(110,60,6,.55)'; g.lineWidth = 3; g.beginPath(); for(let u = 0; u < 170; u += 22){ g.moveTo(x + u, B(u) + 10); g.lineTo(x + u + 22, B(u) - 30); g.moveTo(x + u + 22, B(u) + 10); g.lineTo(x + u, B(u) - 30); } g.stroke(); g.restore();
            g.beginPath(); N.forEach(u => g.lineTo(x + u + 3, T(u) - 9)); N.slice().reverse().forEach(u => g.lineTo(x + u, T(u) + 7)); g.closePath(); g.fillStyle = lin(g, x, 0, x + 170, 0, n ? ['#7a6a48', '#8a7a58', '#5a4c32'] : ['#e9c48a', '#f7dcae', '#c79a5c']); g.fill(); g.save(); g.clip(); g.strokeStyle = n ? 'rgba(20,16,8,.45)' : 'rgba(120,76,24,.4)'; g.lineWidth = 1; g.beginPath(); for(let u = 6; u < 170; u += 8){ g.moveTo(x + u, T(u) + 8); g.lineTo(x + u + 3, T(u) - 10); } g.stroke(); g.fillStyle = n ? '#b8483a' : '#e8473c'; for(let i = 0; i < 2; i++){ const u = 16 + i * 20; poly(g, [[x + u, T(u) + 5], [x + u + 9, T(u + 9) - 1], [x + u + 2, T(u + 2) - 7], [x + u + 7, T(u + 7) - 7], [x + u + 15, T(u + 15) - 1], [x + u + 6, T(u + 6) + 5]], n ? '#b8483a' : '#e8473c'); } g.restore(); g.strokeStyle = n ? '#2a2110' : '#8a5410'; g.lineWidth = 1.6; g.beginPath(); N.forEach(u => g.lineTo(x + u, T(u) + 7)); g.stroke();
          } else if(it.kind !== 'star'){ const deep = it.kind === 'deep', mud = it.kind === 'mud', y = road(it.x), rx = deep ? 76 : 50, ry = deep ? 11 : 8.5, a = Math.atan2(road(it.x + 20) - road(it.x - 20), 40); g.save(); g.translate(x, y); g.rotate(a); const shp = (k, dy) => { g.beginPath(); for(let i = 0; i <= 28; i++){ const q = i / 28 * 6.283, w = k * (0.9 + 0.12 * Math.sin(q * 3 + it.k) + 0.07 * Math.sin(q * 5 + it.k * 2)); g.lineTo(Math.cos(q) * rx * w, dy + Math.sin(q) * ry * w); } g.closePath(); }; shp(1.1, 1); g.fillStyle = mud ? (n ? '#2a1c10' : '#5e3d20') : 'rgba(10,16,30,.4)'; g.fill(); shp(1, 0.6); g.fillStyle = mud ? lin(g, 0, -ry, 0, ry, n ? ['#4a3522', '#2c1d10'] : ['#a07448', '#6b4524']) : lin(g, 0, -ry, 0, ry, n ? ['#4a5a94', '#141f4a'] : deep ? ['#8fd0f4', '#2f7fc4', '#1d5a98'] : ['#d6f0fc', '#66b2e4']); g.fill(); g.save(); g.clip(); g.fillStyle = mud ? 'rgba(255,225,180,.28)' : `rgba(255,255,255,${n ? 0.25 : 0.6})`; oval(g, -rx * 0.3, -ry * 0.35, rx * 0.34, 1.5); g.fill(); oval(g, rx * 0.35, ry * 0.3, rx * 0.22, 1.1); g.fill(); if(mud) for(let i = 0; i < 9; i++){ g.fillStyle = i & 1 ? 'rgba(40,22,8,.5)' : 'rgba(255,220,170,.22)'; oval(g, (hash(i + it.k) - 0.5) * rx * 1.6, (hash(i + 9) - 0.5) * ry * 1.4, 3.4, 1.5); g.fill(); } else { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.8; const q = (t * 0.6 + it.k * 0.3) % 1; oval(g, rx * 0.1, 0, rx * q * 0.6, ry * q * 0.6); g.globalAlpha = 1 - q; g.stroke(); } g.restore(); g.restore(); if(deep) put(g, 'sign0', x - 96, y - 16, 0.6, n, 0); } });
        if(n){ g.save(); g.globalCompositeOperation = 'lighter'; postList.forEach(([x, y]) => { const lx = x + 19.5, ly = y - 121; poly(g, [[lx - 6, ly], [lx + 6, ly], [lx + 66, y + 22], [lx - 66, y + 22]], lin(g, 0, ly, 0, y + 22, ['rgba(255,226,150,.3)', 'rgba(255,214,120,.07)'])); blob(g, lx, ly, 46, '255,226,150', 0.8, 0.16); g.drawImage(puff('255,214,130', 0.45), lx - 86, y - 2, 172, 34); }); g.restore(); }
        items.forEach(it => { const pts = []; if(it.kind === 'star' && !got.has(it.k + '')) pts.push([it.x, road(it.x) - 46, 13]); if(it.kind === 'ramp' && !got.has(it.k + 'h')) pts.push([it.x + 250, road(it.x + 250) - 104, 15]); pts.forEach(([p, y, r]) => star(g, p - cam, y + Math.sin(t * 2.6 + it.k) * 2.4, r, t + it.k, n)); });
        // Fåglar på dagen och eldflugor på natten.
        if(n){ for(let i = 0; i < 12; i++){ const x = ((hash(i) * 900 - cam * 1.05) % 900 + 900) % 900 - 50, a = 0.5 + Math.sin(t * 2 + i * 2) * 0.5; if(wood + zoneF(mid, 0) > 0.3) blob(g, x + Math.sin(t + i) * 9, 300 + hash(i + 4) * 60 + Math.cos(t * 1.3 + i) * 7, 7, '214,255,120', a * 0.8, 0.2); } }
        else { g.strokeStyle = cst > 0.4 ? '#ffffff' : 'rgba(40,56,78,.75)'; g.lineWidth = 1.7; g.lineCap = 'round'; for(let i = 0; i < 5; i++){ const x = ((hash(i + 2) * 1100 - cam * 0.18 + t * 16) % 1100 + 1100) % 1100 - 100, y = 92 + hash(i + 6) * 66 + Math.sin(t + i) * 5, f = Math.sin(t * 7 + i * 2) * 4; g.beginPath(); g.moveTo(x - 8, y - f); g.quadraticCurveTo(x - 3, y - 4, x, y); g.quadraticCurveTo(x + 3, y - 4, x + 8, y - f); g.stroke(); } }
      }
      function put2(g, k, s, n){ const e = get(k, n, 0); g.drawImage(e.c, -e.w * s / 2, -e.oy * s, e.w * s, e.h * s); }
      // Driftzon: röd-vita kanter, portal med skylt, däckstaplar och publik som hoppar när man driftar
      function zon(g, it, x, cam, road, t, n){ if(x + ZL[1] < -60 || x + ZL[0] > 880) return; const a = it.x + ZL[0], b = it.x + ZL[1], K = Math.min(1, ZON.get(it.k) || 0), klar = K >= 1;
        for(const [d, w] of [[-17, 4], [15, 5]]) for(let i = 0; i < (b - a) / 15; i++){ const p = a + i * 15; g.strokeStyle = i % 2 ? (n ? '#c9cede' : '#ffffff') : n ? '#a83228' : '#e8372c'; g.lineWidth = w; g.beginPath(); g.moveTo(p - cam, road(p) + d); g.lineTo(p + 15.4 - cam, road(p + 15) + d); g.stroke(); }
        // Publiken
        const F = ['#e8473c', '#2f6fd6', '#f5c02e', '#43b55a', '#9a5bd6', '#ff8fb7', '#2bb3b1', '#f28a2e'], H = ['#f3d2b3', '#c68e64', '#8d5a3b', '#f0c8a0']; for(let i = 0; i < 13; i++){ const p = a + 62 + i * 21 + hash(i + it.k) * 8, hopp = Math.abs(Math.sin(t * (5 + hash(i) * 3) + i)) * (K > 0 ? 7 : 1.6), y = road(p) - 24 - hopp, u = p - cam; g.fillStyle = F[(i * 3 + it.k) % 8]; box(g, u - 5, y - 15, 10, 16, 3.5); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 3; g.lineCap = 'round'; const up = K > 0 || i % 3 === 0 ? -9 : 3; g.beginPath(); g.moveTo(u - 4, y - 12); g.lineTo(u - 8, y - 12 + up); g.moveTo(u + 4, y - 12); g.lineTo(u + 8, y - 12 + up); g.stroke(); g.fillStyle = H[i % 4]; oval(g, u, y - 20, 4.6); g.fill(); g.fillStyle = ['#3a2418', '#1c1614', '#d9a13a', '#8a4a20'][(i + it.k) % 4]; g.beginPath(); g.arc(u, y - 21, 4.9, Math.PI, 0); g.fill(); if(i % 4 === 1){ g.strokeStyle = '#d9dde3'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(u + 8, y - 20); g.lineTo(u + 8, y - 36); g.stroke(); g.fillStyle = '#ffffff'; for(let q = 0; q < 6; q++){ g.fillStyle = (q + (q > 2 ? 1 : 0)) % 2 ? '#14161a' : '#ffffff'; g.fillRect(u + 8 + (q % 3) * 4, y - 36 + (q > 2 ? 4 : 0) + Math.sin(t * 6 + q % 3) * 0.8, 4, 4); } } }
        if(n){ g.fillStyle = 'rgba(12,16,44,.34)'; g.fillRect(a + 50 - cam, road(a + 180) - 62, 290, 40); }
        for(const p of [a + 30, a + 44, a + 37, b - 24, b - 10, b - 17]){ const q = p === a + 37 || p === b - 17 ? 9 : 0, y = road(p) - 20 - q; g.fillStyle = '#1b1d21'; box(g, p - cam - 7, y - 9, 14, 9, 3); g.fill(); g.fillStyle = q ? '#e8372c' : '#f4f6f8'; g.fillRect(p - cam - 7, y - 6, 14, 2.6); }
        // Portalen
        const u0 = a - cam, y0 = road(a) - 18, w = 118, hh = 128, uu = u0 - 8; g.strokeStyle = lin(g, uu, 0, uu + 6, 0, ['#8a929c', '#e9edf1', '#6b7480']); g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(uu, y0); g.lineTo(uu, y0 - hh); g.moveTo(uu + w, road(a + w - 8) - 18); g.lineTo(uu + w, y0 - hh); g.stroke(); g.fillStyle = lin(g, uu, 0, uu + w, 0, klar ? ['#1c9a4e', '#43c56a'] : ['#e8261c', '#ff40b0', '#9a2bd6']); box(g, uu - 5, y0 - hh - 6, w + 10, 32, 6); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#ffffff'; g.font = 'italic 900 22px system-ui, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(klar ? 'BRAVO!' : 'DRIFT', uu + w / 2, y0 - hh + 11); g.textAlign = 'start'; g.textBaseline = 'alphabetic';
        if(n) blob(g, uu + w / 2, y0 - hh + 10, 80, klar ? '80,255,140' : '255,80,180', 0.5, 0.2); if(K > 0 && !klar){ g.fillStyle = 'rgba(10,14,22,.6)'; box(g, uu, y0 - hh + 31, w, 8, 4); g.fill(); g.fillStyle = '#ffd23f'; box(g, uu + 1, y0 - hh + 32, Math.max(6, (w - 2) * K), 6, 3); g.fill(); } }
      // Något som brinner vid vägkanten: ett hus, en höbal, en container eller en bil. K går från 1 (brinner) till 0 (släckt)
      function brand(g, it, x, road, t, n){ if(x < -160 || x > 960) return; const K = ELD.has(it.k) ? ELD.get(it.k) : 1, y = road(it.x) - 19, v = eldTyp(it), h = hash(it.k + 3), P = [];
        if(v === 0){ put(g, 'house' + Math.floor(h * 5.99), x, y + 3, 1.25, n, 0); P.push([-20, -34, 0.9], [14, -38, 1.0], [0, -66, 1.25], [-6, -8, 0.5]); }
        if(v === 1){ for(const [dx, dy, s] of [[-19, 0, 1.5], [19, 0, 1.5], [0, -21, 1.5]]) put(g, 'bale', x + dx, y + 3 + dy, s, n, 0); P.push([-18, -14, 0.9], [18, -14, 0.9], [0, -36, 1.3]); }
        if(v === 2){ g.fillStyle = 'rgba(8,12,20,.3)'; oval(g, x, y + 1, 44, 5); g.fill(); poly(g, [[x - 40, y - 34], [x + 40, y - 34], [x + 33, y], [x - 33, y]], lin(g, 0, y - 34, 0, y, n ? ['#2f5a46', '#17302a'] : ['#3fa06e', '#1f6a48'])); g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 2; for(const d of [-22, -7, 8, 23]){ g.beginPath(); g.moveTo(x + d, y - 32); g.lineTo(x + d * 0.84, y - 2); g.stroke(); } g.fillStyle = n ? '#3c6f58' : '#5cc08c'; box(g, x - 43, y - 38, 86, 6, 2); g.fill(); P.push([-24, -34, 1.0], [0, -36, 1.4], [24, -34, 1.0]); }
        if(v === 3){ const S = SKROT[it.k % SKROT.length], b = S && skrotbild(S); if(b){ const w = 74, hh = w * b.h / b.w; g.fillStyle = 'rgba(8,12,20,.3)'; oval(g, x, y, 40, 5); g.fill(); g.drawImage(S.duk, b.x, b.y, b.w, b.h, x - w / 2, y - hh + 2, w, hh); P.push([-16, -hh * 0.8, 0.9], [12, -hh * 0.85, 1.1], [0, -hh * 0.45, 0.8]); } }
        if(K < 0.95){ g.fillStyle = 'rgba(20,16,14,' + ((1 - K) * 0.30).toFixed(2) + ')'; P.forEach(([dx, dy, s]) => { oval(g, x + dx, y + dy + 6, 15 * s, 10 * s); g.fill(); }); }
        // Rök och ånga
        for(let i = 0; i < 9; i++){ const q = (t * (0.28 + hash(i) * 0.10) + i / 9) % 1, vit = K < 0.35, a = (1 - q) * Math.min(1, q * 5) * (K > 0.02 ? 0.20 + 0.42 * K : 0); if(a > 0.02) blob(g, x + Math.sin(i * 2.1 + t) * 6 + q * 40, y - 50 - q * 120, (13 + q * 34), vit ? '240,245,250' : n ? '40,42,58' : '78,78,86', a, 0.4); }
        if(K <= 0.02){ for(let i = 0; i < 4; i++){ const q = (t * 0.22 + i / 4) % 1; blob(g, x - 14 + i * 9 + q * 10, y - 30 - q * 50, 8 + q * 16, '240,245,250', (1 - q) * 0.35, 0.4); } return; }
        blob(g, x, y - 34, 78 * (0.55 + 0.45 * K), '255,150,40', (n ? 0.75 : 0.40) * K * (0.85 + 0.15 * Math.sin(t * 13)), 0.2); P.forEach(([dx, dy, s], i) => { const q = s * Math.min(1, 0.25 + K * 0.85); if(K > i * 0.16) flamma(g, x + dx, y + dy + 10, q, t + i * 1.7); }); }
      const eldTyp = it => [0, 2, 1, 3][(Math.floor(it.k / 3) + (it.k > 11 ? 1 : 0)) % 4];
      function flamma(g, x, y, s, t){ g.save(); g.translate(x, y); g.scale(s, s); g.globalCompositeOperation = 'source-over'; [['#e8380c', 1, 0], ['#ff7a10', 0.76, 1.3], ['#ffc21e', 0.52, 2.6], ['#fff3b0', 0.27, 3.9]].forEach(([c, k, f]) => { const w1 = Math.sin(t * 9 + f) * 5 * k, w2 = Math.sin(t * 13 + f * 2) * 4 * k, h = 50 * k * (0.88 + 0.16 * Math.sin(t * 11 + f)); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-21 * k, -1, -21 * k, -h * 0.42, -9 * k + w2 * 0.4, -h * 0.62); g.quadraticCurveTo(-5 * k, -h * 0.44, -2 * k, -h * 0.52); g.quadraticCurveTo(-5 * k + w1 * 0.5, -h * 0.82, 3 * k + w1, -h); g.quadraticCurveTo(7 * k + w1 * 0.5, -h * 0.66, 10 * k, -h * 0.52 + w2 * 0.6); g.quadraticCurveTo(12 * k, -h * 0.42, 13 * k, -h * 0.50); g.bezierCurveTo(21 * k, -h * 0.28, 17 * k, 0, 0, 0); g.fill(); }); g.restore(); }
      // Jordkulle för monstertrucken: packad jord med hjulspår, stenar, gräs i kanten och en flagga på toppen
      function kulle(g, it, x, road, top, n){ if(x < -260 || x > 860) return; const U = []; for(let u = -10; u <= 180; u += 5) U.push(u); const T = u => top(it.x + u), B = u => road(it.x + u); g.beginPath(); U.forEach(u => g.lineTo(x + u + 4, T(u) - 12 * Math.sin(Math.PI * (u + 10) / 190))); [180, 120, 60, -10].forEach(u => g.lineTo(x + u, B(u) + 13)); g.closePath(); const y0 = B(85) - KULLE_H - 12, y1 = B(85) + 14; g.fillStyle = lin(g, 0, y0, 0, y1, n ? ['#5a4632', '#33261a', '#1d150e'] : ['#c08a55', '#935f35', '#5f3a1e']); g.fill(); g.save(); g.clip();
        for(let i = 0; i < 70; i++){ const u = -8 + hash(i + it.k * 7) * 186, q = hash(i + 31), y = T(u) - 8 + q * (B(u) + 12 - T(u)); g.fillStyle = i % 3 ? 'rgba(50,28,10,.30)' : 'rgba(255,220,170,.30)'; oval(g, x + u, y, 1.4 + hash(i + 5) * 3.2, 0.9 + hash(i + 8) * 1.6, 0.3); g.fill(); }
        g.lineCap = 'butt'; for(const d of [-6, 5]){ g.strokeStyle = n ? 'rgba(10,6,2,.55)' : 'rgba(64,36,14,.50)'; g.lineWidth = 5; g.setLineDash([3.2, 2.4]); g.beginPath(); U.forEach(u => g.lineTo(x + u + 2, T(u) + d)); g.stroke(); g.setLineDash([]); } g.strokeStyle = n ? 'rgba(170,150,120,.35)' : 'rgba(255,232,190,.65)'; g.lineWidth = 2.4; g.beginPath(); U.forEach(u => g.lineTo(x + u + 4, T(u) - 12 * Math.sin(Math.PI * (u + 10) / 190) + 1)); g.stroke(); g.restore();
        for(let i = 0; i < 9; i++){ const e = i & 1, u = e ? 160 + hash(i + it.k) * 26 : -14 + hash(i + it.k) * 24, y = B(u) + 10 + hash(i + 3) * 5; if(i % 3 === 0){ g.fillStyle = n ? '#4a4f5a' : '#a9a294'; oval(g, x + u, y, 4 + hash(i + 7) * 4, 3 + hash(i + 9) * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.28)'; oval(g, x + u - 1.4, y - 1.4, 2, 1); g.fill(); } else put(g, 'tuft0' + (3 + (i & 1)), x + u, y + 2, 1, n, 0); } }
      // Tre skrotbilar på rad. Bilderna kommer från 3D-bilarna och trycks ihop när hjulen rullar över dem.
      function skrot(g, it, x, road, n){ if(x < -200 || x > 1000) return; const K = KROSS.get(it.k) || [0, 0, 0]; for(let i = 0; i < 3; i++){ const S = SKROT[(i + it.k) % SKROT.length], b = S && skrotbild(S); if(!b) continue; const cx = x + (i - 1) * SKROT_B, y = road(it.x + (i - 1) * SKROT_B) + 7, q = K[i], w = 66 * (1 + 0.13 * q), h = w / (1 + 0.13 * q) * b.h / b.w; g.fillStyle = 'rgba(8,12,20,.32)'; oval(g, cx, y - 1, w * 0.54, 5); g.fill(); const N = 22; for(let k = 0; k < N; k++){ const u = (k + 0.5) / N, r1 = hash(k * 3 + i * 41 + it.k * 5), r2 = hash(k * 7 + i * 17 + it.k), mitt = 1 - Math.pow(Math.abs(u - 0.5) * 2, 3), tak = 1 - q * (0.80 + 0.12 * r1) * (0.75 + 0.25 * mitt), kar = 1 - q * (0.40 + 0.14 * r2), m = b.h * 0.42, ha = h * 0.42 * tak, hb = h * 0.58 * kar, sx = b.x + b.w * k / N, sw = b.w / N + 0.6, dx = cx - w / 2 + w * k / N, dw = w / N + 0.45; g.drawImage(S.duk, sx, b.y, sw, m, dx, y - hb - ha, dw, ha + 0.4); g.drawImage(S.duk, sx, b.y + m, sw, b.h - m, dx, y - hb, dw, hb); } if(n){ g.fillStyle = 'rgba(14,20,50,.42)'; g.fillRect(cx - w / 2 + 2, y - h * (1 - q * 0.55) + 4, w - 4, h * (1 - q * 0.55) - 6); } if(q > 0.6){ g.strokeStyle = 'rgba(20,24,30,.55)'; g.lineWidth = 0.9; g.beginPath(); for(let k = 0; k < 5; k++){ const a = cx - w * 0.36 + hash(k + i + it.k) * w * 0.7, yy = y - h * 0.16 - hash(k + 9 + i) * h * 0.24; g.moveTo(a, yy); g.lineTo(a + 5, yy - 3 + hash(k) * 5); g.lineTo(a + 11, yy + 1); } g.stroke(); } } }
      function skrotbild(S){ if(S.b !== undefined) return S.b; if(S.vant-- > 0) return null; S.vant = 12; const c = S.duk, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let a = 1e9, b = -1, e = 1e9, f = -1; for(let y = 0; y < c.height; y += 2) for(let x = 0; x < c.width; x += 2) if(d[(y * c.width + x) * 4 + 3] > 200){ a = Math.min(a, x); b = Math.max(b, x); e = Math.min(e, y); f = Math.max(f, y); } if(b < 0) return null; S.b = {x: a, y: e, w: b - a + 2, h: f - e + 2}; return S.b; }
      function star(g, x, y, r, t, n){ if(x < -40 || x > 840) return; blob(g, x, y, r * 2.3, '255,226,110', n ? 0.75 : 0.6, 0.35); const w = 0.35 + Math.abs(Math.cos(t * 1.5)) * 0.65; g.save(); g.translate(x, y); g.scale(w, 1); const pt = (q, d) => { g.beginPath(); for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * q * 0.5 : r * q; g.lineTo(Math.cos(a) * rr + d, Math.sin(a) * rr + d); } g.closePath(); }; g.lineJoin = 'round'; pt(1, 0); g.strokeStyle = '#a8660c'; g.lineWidth = 4.4; g.stroke(); g.fillStyle = lin(g, -r, -r, r, r, ['#fff6b8', '#ffd23f', '#f09a18']); g.fill(); g.strokeStyle = '#ffe98a'; g.lineWidth = 1.6; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; for(let i = 0; i < 5; i++){ const a = -Math.PI / 2 + i * Math.PI * 0.4, b = a - Math.PI / 5; poly(g, [[0, 0], [Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95], [Math.cos(b) * r * 0.48, Math.sin(b) * r * 0.48]], 'rgba(255,255,255,.4)'); } g.restore(); }
      return {paint, px};
    }
    return {shop, wash, World};
  })();

  // ---------- Körvärlden ----------
  // Fart i världens enheter per sekund (km/h = fart × 0,32) och acceleration för varje motor.
  const DRIVE = {el: {vmax: 560, acc: 520}, v6: {vmax: 500, acc: 300}, v8: {vmax: 560, acc: 360}, v12: {vmax: 640, acc: 400}, diesel: {vmax: 380, acc: 220}, r6: {vmax: 590, acc: 380}};
  const KMH = 0.32, CAR_SCALE = 0.4, REV = 94;
  const smooth = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  // Vägens höjd: platt vid start, sedan lugna kullar. Lutningen är högst cirka 15 grader.
  const baseGround = x => 300 + smooth(x / 900) * (26 * Math.sin(x / 380) + 14 * Math.sin(x / 150 + 1.3) + 8 * Math.sin(x / 77 + 0.4));
  const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  // Saker längs vägen, på samma ställen varje gång: stjärnor att samla, ramper att hoppa (med en stjärna högt
  // upp efter rampen), vattenpölar, lerpölar som gör bilen smutsig och djupa vattenpölar (som bara SUV:n med
  // snorkel kör rakt igenom). Första saken ligger en bit fram så att man hinner komma igång.
  const ITEM_X0 = 900, ITEM_SP = 560;
  const ITEM_KINDS = ['star', 'mud', 'ramp', 'star', 'water', 'star', 'deep', 'mud', 'ramp', 'star', 'water', 'ramp'];
  const itemCache = new Map();
  function itemAt(k){
    if(k < 0) return null;
    let it = itemCache.get(k); if(it) return it;
    const typ = ITEM_KINDS[k % ITEM_KINDS.length]; it = {k, kind: MON && (typ === 'water' || typ === 'deep') ? 'skrot' : BRAND && (typ === 'water' || typ === 'deep' || k % 12 === 7) ? 'eld' : TUN && (typ === 'water' || typ === 'deep' || k % 12 === 7) ? 'drift' : typ, x: ITEM_X0 + k * ITEM_SP + Math.round((hash(k + 40) - 0.5) * 120)};
    itemCache.set(k, it); return it;
  }
  // Rampen: upp på 60, plant i 20 och ned på 90. Den är en del av vägen, så bilen kör uppför och nedför den.
  const RAMP_H = 30;
  function rampH(x){
    const k0 = Math.floor((x - ITEM_X0) / ITEM_SP);
    for(let k = k0 - 1; k <= k0 + 1; k++){ const it = itemAt(k); if(it && it.kind === 'skrot'){ const d = Math.abs(x - it.x), B = SKROT_B * 1.5; if(d < B + 26) return SKROT_H * smooth((B + 26 - d) / 34); continue; } if(!it || it.kind !== 'ramp') continue;
      const u = x - it.x; if(MON){ if(u < -10 || u > 180) continue; return KULLE_H * Math.sin(Math.PI * (u + 10) / 190) ** 2; } if(u < 0 || u > 170) continue;
      return u < 60 ? RAMP_H * u / 60 : u < 80 ? RAMP_H : RAMP_H * (1 - (u - 80) / 90); }
    return 0;
  }
  const groundY = x => baseGround(x) - rampH(x);
  // Hjulens mitt och markkontakt i bilens egna mått, samma räkning som i carSvg.
  function wheelGeo(type, c){
    const T = TYPES[type], grow = WHEELS[c.wheels].grow || 0, ws = 1 + (c.wsize || 0) * WSIZE.step;
    const ground = T.wheels[0][1] + T.wheels[0][2] + grow;
    const wh = T.wheels.map(([x, y, r]) => { const R = (r + grow) * ws; return {x, y: y + r + grow - R, R}; });
    return {ground, wh, lift: (c.height || 0) * HEIGHT.step};
  }
  function worldSvg(){
    return `<svg class="bg-world" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Körvärld">
      <defs>
        <linearGradient id="wbeam" x1="0" x2="1"><stop offset="0" stop-color="#fff6b0" stop-opacity=".85"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></linearGradient>
        <radialGradient id="wglowblue"><stop offset="0" stop-color="#5a90ff" stop-opacity=".75"/><stop offset=".45" stop-color="#3a7bff" stop-opacity=".3"/><stop offset="1" stop-color="#3a7bff" stop-opacity="0"/></radialGradient>
        <radialGradient id="wglowamber"><stop offset="0" stop-color="#ffb24a" stop-opacity=".75"/><stop offset=".45" stop-color="#ff9a1a" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></radialGradient>
        <radialGradient id="wglow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
      <g class="w-beam"></g>
      <g class="w-car"></g><g class="w-fx"></g>
    </svg>`;
  }

  let uid = 0;
  // ---------- Ny ritstil (blank lack, fälgar med djup, LED-lampor) ----------
  // Bilar med hq: true ritas av hqCarSvg i stället för den tecknade stilen. Färgen blandas mot svart eller vitt
  // för lackens reflexer, så att varje färg får egna nyanser i stället för vita och svarta lager ovanpå.
  const hexRgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const rgbHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => rgbHex(hexRgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const tone = c => {
    const lum = hexRgb(c).reduce((s, v, i) => s + v * [0.3, 0.59, 0.11][i], 0) / 255, k = lum > 0.7 ? 0.45 : 1;
    return {lum, k, hi: mix(c, lum < 0.2 ? 0.4 : 0.55), lt: mix(c, 0.25), dk: mix(c, -0.35 * k), dd: mix(c, -0.5 * k), xd: mix(c, lum > 0.7 ? -0.62 : -0.78)};
  };
  // Färg på bromsoken för fälgarna (ett eget val kommer senare).
  const CALIPER = '#e8302a';

  // Fälgar i ny stil. back = däck, fälgbotten och bromsskiva (snurrar), front = ekrar, fälgkant och nav (snurrar).
  // Bromsoket ritas mellan dem och står still.
  function hqSpokes(rim, n, w, bend, fill){
    const out = [], ridge = [];
    for(let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2 - Math.PI / 2;
      const x1 = Math.cos(a) * rim * 0.2, y1 = Math.sin(a) * rim * 0.2, b = a + bend;
      const x2 = Math.cos(b) * rim * 0.93, y2 = Math.sin(b) * rim * 0.93;
      const px = -Math.sin(a) * rim * w, py = Math.cos(a) * rim * w, qx = -Math.sin(b) * rim * w * 1.5, qy = Math.cos(b) * rim * w * 1.5;
      ridge.push(`M${(x1 * 1.3 - px * 0.45).toFixed(1)} ${(y1 * 1.3 - py * 0.45).toFixed(1)} L${(x2 * 0.96 - qx * 0.5).toFixed(1)} ${(y2 * 0.96 - qy * 0.5).toFixed(1)}`);
      out.push(`M${(x1 - px).toFixed(1)} ${(y1 - py).toFixed(1)} L${(x2 - qx).toFixed(1)} ${(y2 - qy).toFixed(1)} L${(x2 + qx).toFixed(1)} ${(y2 + qy).toFixed(1)} L${(x1 + px).toFixed(1)} ${(y1 + py).toFixed(1)} Z`);
    }
    return `<g opacity=".5" transform="translate(1.4 1.8)"><path d="${out.join(' ')}" fill="#000"/></g><path d="${out.join(' ')}" fill="${fill}"/><path d="${ridge.join(' ')}" stroke="#fff" stroke-width="${(rim * w * 0.55).toFixed(2)}" stroke-linecap="round" opacity=".5"/>`;
  }
  function hqWheel(kind, R, id){
    const off = kind === 'offroad', rim = R * (off ? 0.6 : 0.72), gold = kind === 'guld';
    const metal = gold ? ['#fff3c4', '#e0b23a', '#9a6f10'] : ['#f2f4f6', '#b6bcc4', '#7d848d'];
    const defs = `<defs>
        <radialGradient id="${id}ty"><stop offset="${off ? '.55' : '.7'}" stop-color="#2b2d31"/><stop offset=".9" stop-color="#1a1b1e"/><stop offset="1" stop-color="#0d0d0f"/></radialGradient>
        <linearGradient id="${id}lip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gold ? '#fff6d0' : '#f7f8fa'}"/><stop offset=".45" stop-color="${gold ? '#d9a426' : '#9aa1aa'}"/><stop offset=".55" stop-color="${gold ? '#8a610c' : '#5d636b'}"/><stop offset="1" stop-color="${gold ? '#f0cf6a' : '#d5d9de'}"/></linearGradient>
        <radialGradient id="${id}bar"><stop offset="0" stop-color="#4a4f57"/><stop offset=".8" stop-color="#202328"/><stop offset="1" stop-color="#0f1013"/></radialGradient>
        <linearGradient id="${id}sp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${metal[0]}"/><stop offset=".5" stop-color="${metal[1]}"/><stop offset="1" stop-color="${metal[2]}"/></linearGradient>
        <radialGradient id="${id}disc"><stop offset=".3" stop-color="#6d727a"/><stop offset=".85" stop-color="#9da3ab"/><stop offset="1" stop-color="#5b6068"/></radialGradient></defs>`;
    const holes = Array.from({length: 18}, (_, i) => { const a = i / 18 * Math.PI * 2, r = rim * (i % 2 ? 0.66 : 0.74); return `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(R * 0.025).toFixed(2)}" fill="#3a3d42"/>`; }).join('');
    const tread = off
      ? `<circle r="${(R * 0.93).toFixed(1)}" fill="none" stroke="#3b3e44" stroke-width="${(R * 0.12).toFixed(1)}" stroke-dasharray="${(R * 0.16).toFixed(1)} ${(R * 0.12).toFixed(1)}"/>`
      : `<circle r="${(R * 0.965).toFixed(1)}" fill="none" stroke="#34373c" stroke-width="${(R * 0.03).toFixed(1)}" stroke-dasharray="1.5 3" opacity=".6"/>`;
    const back = `${defs}<circle r="${R}" fill="url(#${id}ty)"/>${tread}<circle r="${(R * (off ? 0.8 : 0.9)).toFixed(1)}" fill="none" stroke="#50555d" stroke-width="${(R * 0.018).toFixed(2)}"/><circle r="${(rim * 1.09).toFixed(1)}" fill="none" stroke="#5b616a" stroke-width="${(R * 0.022).toFixed(2)}"/><circle r="${(R * (off ? 0.74 : 0.845)).toFixed(1)}" fill="none" stroke="#8d949d" stroke-width="${(R * 0.035).toFixed(2)}" stroke-dasharray="${(R * 0.34).toFixed(1)} ${(R * 2.315 * (off ? 0.74 / 0.845 : 1)).toFixed(1)}" opacity=".55"/>
      <circle r="${(rim * 1.02).toFixed(1)}" fill="url(#${id}bar)"/><circle r="${(rim * 0.8).toFixed(1)}" fill="url(#${id}disc)"/>${holes}<circle r="${(rim * 0.3).toFixed(1)}" fill="#44484f"/>`;
    // Ekrarna per fälg.
    let face;
    if(kind === 'standard') face = hqSpokes(rim, 5, 0.11, 0, `url(#${id}sp)`);
    else if(kind === 'sport') face = hqSpokes(rim, 10, 0.05, 0.06, `url(#${id}sp)`).replace(/M/, 'M');
    else if(kind === 'guld') face = hqSpokes(rim, 14, 0.035, 0, `url(#${id}sp)`) + `<circle r="${(rim * 0.62).toFixed(1)}" fill="none" stroke="url(#${id}sp)" stroke-width="${(R * 0.03).toFixed(1)}"/>`;
    else if(kind === 'stjarna'){
      const p = []; for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? rim * 0.34 : rim * 0.95; p.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`); }
      face = `<polygon points="${p.join(' ')}" fill="#000" opacity=".5" transform="translate(1.4 1.8)"/><polygon points="${p.join(' ')}" fill="#e8473c" stroke="#8a1d16" stroke-width="1.2"/><polygon points="${p.join(' ')}" fill="#fff" opacity=".18" transform="scale(.8)"/>`;
    }else{
      // Terräng: fälg med sex breda ekrar och skruvar runt kanten.
      face = hqSpokes(rim, 6, 0.16, 0, '#3a3f47') + Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * rim * 0.9).toFixed(1)}" cy="${(Math.sin(a) * rim * 0.9).toFixed(1)}" r="${(R * 0.03).toFixed(2)}" fill="#c9ced4"/>`; }).join('');
    }
    const nuts = Array.from({length: 5}, (_, i) => { const a = i / 5 * Math.PI * 2 - Math.PI / 2 + Math.PI / 5; return `<circle cx="${(Math.cos(a) * rim * 0.13).toFixed(1)}" cy="${(Math.sin(a) * rim * 0.13).toFixed(1)}" r="${(R * 0.03).toFixed(2)}" fill="#e9ecef" stroke="#555" stroke-width=".6"/>`; }).join('');
    const front = `${face}<circle r="${rim.toFixed(1)}" fill="none" stroke="url(#${id}lip)" stroke-width="${(R * 0.075).toFixed(1)}"/>
      <circle r="${(rim * 1.04).toFixed(1)}" fill="none" stroke="#111" stroke-width="1"/>
      <circle r="${(rim * 0.2).toFixed(1)}" fill="${off ? '#3a3f47' : `url(#${id}sp)`}" stroke="#6b7179" stroke-width="1"/>${nuts}<circle r="${(rim * 0.085).toFixed(1)}" fill="${CURC ? CURC.color : '#2a2d32'}" stroke="#2a2d32" stroke-width="${(rim * 0.025).toFixed(2)}"/>`;
    // Bromsoket på framsidan av skivan, alltid uppe till höger (står still när hjulet snurrar).
    const cal = `<path transform="rotate(-38)" d="M${(rim * 0.55).toFixed(1)} ${(-rim * 0.32).toFixed(1)} A${(rim * 0.86).toFixed(1)} ${(rim * 0.86).toFixed(1)} 0 0 1 ${(rim * 0.55).toFixed(1)} ${(rim * 0.62).toFixed(1)} L${(rim * 0.82).toFixed(1)} ${(rim * 0.5).toFixed(1)} A${(rim * 0.98).toFixed(1)} ${(rim * 0.98).toFixed(1)} 0 0 0 ${(rim * 0.78).toFixed(1)} ${(-rim * 0.4).toFixed(1)} Z" fill="${CALIPER}" stroke="${mix(CALIPER, -0.45)}" stroke-width="1"/>`;
    const glare = `<circle r="${R}" fill="url(#${id}ws)"/><defs><linearGradient id="${id}ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".62"/><stop offset=".3" stop-color="#000" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs><path d="M${(-R * 0.62).toFixed(1)} ${(-R * 0.62).toFixed(1)} A${(R * 0.88).toFixed(1)} ${(R * 0.88).toFixed(1)} 0 0 1 ${(R * 0.62).toFixed(1)} ${(-R * 0.62).toFixed(1)}" stroke="#fff" stroke-opacity=".12" stroke-width="${(R * 0.08).toFixed(1)}" fill="none"/>`;
    return {back, cal, front, glare};
  }

  // Framlampor i ny stil (relativt T.head, lampans främre spets). Samma mörka lamphus för alla, med olika
  // innehåll. on = tänd. Blinkersen (bg-ind) sitter under lampan.
  const HQ_HOUSING = 'M-36 -13 Q-12 -12 2 -2 Q8 4 4 8 Q-16 5 -32 -5 Q-38 -9 -36 -13 Z';
  // Lampor per biltyp: vissa finns på flera bilar, andra bara på en (pop-up på sportbilen, busslampor på
  // bussen, regnljus på formelbilen …). Första i listan är standard.
  const LAMPS = {
    sport:   {head: ['smal', 'ogon', 'matris', 'pop', 'dubbel', 'rund'], tail: ['list', 'stav', 'cirklar', 'trekant', 'rund']},
    suv:     {head: ['fyrkant', 'matris', 'smal', 'offroad', 'rund'], tail: ['fyrkant', 'stack', 'stav', 'list']},
    lastbil: {head: ['rund', 'fyrkant', 'retro', 'offroad', 'kvadrat'], tail: ['fyrkant', 'stack', 'rund', 'dubbel']},
    monster: {head: ['ogon', 'rund', 'fyrkant', 'offroad', 'kvadrat'], tail: ['fyrkant', 'stack', 'rund', 'dubbel']},
    tuner:   {head: ['fyrkant', 'ogon', 'pop', 'smal', 'dubbel', 'matris'], tail: ['cirklar', 'rund', 'list', 'stav', 'trekant']},
    brandbil: {head: ['fyrkant', 'kvadrat', 'smal', 'rund'], tail: ['fyrkant', 'torn', 'rund', 'dubbel']},
    buss:    {head: ['fyrkant', 'kvadrat', 'retro', 'rund', 'smal'], tail: ['fyrkant', 'torn', 'rund', 'dubbel']},
    formel:  {head: ['smal', 'stav', 'ingen'], tail: ['list', 'regn', 'trekant']}
  };
  function hqHead(kind, on, xd, id, housing){
    if(kind === 'ingen') return '';
    // Pop-up: lampan ligger dold i huven och fälls upp när den tänds.
    if(kind === 'pop') return on
      ? `<g transform="translate(-14 -10)"><path d="M-14 0 L-12 -11 L12 -11 L14 0 Z" fill="#0d1014" stroke="${xd}" stroke-width="1.2"/><rect x="-11" y="-9.5" width="22" height="8" rx="2" fill="#fffbe8" stroke="#6b7580" stroke-width=".8"/><circle cx="-4" cy="-5.5" r="2.4" fill="#fff"/><circle cx="5" cy="-5.5" r="2.4" fill="#fff"/></g>`
      : `<path d="M-30 -10 L0 -6" stroke="${xd}" stroke-width="1.4" opacity=".8"/><path d="M-28 -8 L-2 -4.5" stroke="#000" stroke-width=".8" opacity=".35"/>`;
    housing = housing || HQ_HOUSING;
    const lens = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? '#fffbe8' : '#cfd6de'}" stroke="#6b7580" stroke-width=".8"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.25}" r="${r * 0.35}" fill="#fff"/>`;
    const led = d => `<path d="${d}" stroke="${on ? '#f4feff' : '#b9c6cf'}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    const inner = {
      smal: led('M-30 -10 Q-12 -8 0 0') + lens(-7, 1, 3),
      rund: lens(-12, -2, 5.5) + `<circle cx="-12" cy="-2" r="7" fill="none" stroke="#9aa3ad" stroke-width="1.2"/>` + led('M-30 -10 Q-26 -9 -21 -7'),
      dubbel: lens(-22, -6, 3.6) + lens(-8, 0, 3.6),
      fyrkant: `<rect x="-26" y="-9" width="20" height="9" rx="2" fill="none" stroke="${on ? '#f4feff' : '#b9c6cf'}" stroke-width="1.8" transform="rotate(14 -16 -4)"/>` + lens(-16, -4, 2.8),
      ogon: `<path d="M-34 -11 L2 -2 L-1 2 L-30 -5 Z" fill="${on ? '#f4feff' : '#b9c6cf'}"/>` + lens(-8, 2, 2.6),
      matris: [-28, -22, -16, -10, -4].map((x, i) => `<rect x="${x}" y="${-8 + i * 1.6}" width="4.2" height="4.2" rx="1" fill="${on ? '#f4feff' : '#b9c6cf'}" stroke="#6b7580" stroke-width=".5"/>`).join('') + led('M-30 -11 Q-12 -9 2 -2'),
      retro: `<circle cx="-12" cy="-1" r="6.5" fill="#e9ecef" stroke="#7d848d" stroke-width="1.2"/>` + lens(-12, -1, 4.6),
      kvadrat: `<rect x="-27" y="-5" width="10" height="9" rx="1.5" fill="${on ? '#fffbe8' : '#cfd6de'}" stroke="#6b7580" stroke-width=".8"/><rect x="-14" y="-5" width="10" height="9" rx="1.5" fill="${on ? '#fffbe8' : '#cfd6de'}" stroke="#6b7580" stroke-width=".8"/><path d="M-25 -3 L-21 -3 M-12 -3 L-8 -3" stroke="#fff" stroke-width="1.2"/>`,
      offroad: lens(-18, -1, 4.6) + `<circle cx="-5" cy="1" r="3.2" fill="${on ? '#fff3b0' : '#d6cfa8'}" stroke="#6b7580" stroke-width=".8"/><circle cx="-27" cy="1" r="3.2" fill="${on ? '#fff3b0' : '#d6cfa8'}" stroke="#6b7580" stroke-width=".8"/>`,
      stav: led('M-20 -1.5 L1 1')
    }[kind] || '';
    return `<path d="${housing}" fill="#0d1014" stroke="${xd}" stroke-width="1.2"/><g clip-path="url(#${id}hh)">${inner}</g>
      <path d="M-30 -8 Q-12 -6 0 2" stroke="#3b4048" stroke-width=".8" fill="none"/>`;
  }
  // Baklampor i ny stil (relativt T.tail, lampans bakre kant).
  function hqTail(kind, on){
    const red = on ? '#ff3a28' : '#7d1a14', lite = on ? '#ffb0a0' : '#c0473c', edge = '#3a0d0a';
    return {
      list: `<path d="M1 0 L25 -3 L25 2 L0 6 Z" fill="${red}" stroke="${edge}" stroke-width="1"/><path d="M3 1.5 L23 -1" stroke="${lite}" stroke-width="1"/>`,
      rund: `<circle cx="9" cy="1" r="5.5" fill="${red}" stroke="${edge}" stroke-width="1"/><circle cx="9" cy="1" r="2.6" fill="${lite}" opacity=".8"/>`,
      fyrkant: `<rect x="0" y="-4" width="16" height="10" rx="1.5" fill="${red}" stroke="${edge}" stroke-width="1"/><rect x="2" y="2" width="12" height="2.4" fill="${on ? '#ffb04a' : '#a8682a'}"/>`,
      trekant: `<path d="M0 -5 L24 0 L0 6 Z" fill="${red}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/><path d="M2 -1 L14 0.5" stroke="${lite}" stroke-width="1"/>`,
      dubbel: `<circle cx="5" cy="1" r="3.8" fill="${red}" stroke="${edge}" stroke-width="1"/><circle cx="15" cy="0" r="3.8" fill="${red}" stroke="${edge}" stroke-width="1"/>`,
      stav: `<rect x="0" y="-1" width="36" height="3.4" rx="1.7" fill="${red}" stroke="${edge}" stroke-width=".8"/><path d="M2 0.6 L34 0.6" stroke="${lite}" stroke-width=".8"/>`,
      cirklar: [[4, -2.5], [12, -2.5], [4, 4.5], [12, 4.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${red}" stroke="${edge}" stroke-width=".9"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r="1" fill="${lite}"/>`).join(''),
      stack: `<rect x="0" y="-4" width="30" height="10" rx="2" fill="#2a0c0a" stroke="${edge}" stroke-width="1"/><rect x="1.5" y="-2.5" width="12" height="7" rx="1" fill="${red}"/><rect x="15" y="-2.5" width="6" height="7" rx="1" fill="${on ? '#ffb04a' : '#a8682a'}"/><rect x="22.5" y="-2.5" width="6" height="7" rx="1" fill="${red}"/>`,
      torn: `<rect x="0" y="-5" width="36" height="12" rx="2" fill="#1b1d21" stroke="#000" stroke-width="1"/><circle cx="6.5" cy="1" r="4" fill="${red}"/><circle cx="18" cy="1" r="4" fill="${on ? '#ffb04a' : '#a8682a'}"/><circle cx="29.5" cy="1" r="4" fill="${on ? '#ffffff' : '#c9ced4'}"/>`,
      regn: `<rect x="0" y="-3" width="9" height="8" rx="1.5" fill="${on ? '#ff2a1a' : '#6a1e1a'}" stroke="${edge}" stroke-width="1"/>${[[2.2, -1], [5, -1], [7.6, -1], [2.2, 2], [5, 2], [7.6, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y + 0.5}" r=".9" fill="${on ? '#ffd0c8' : '#a8483e'}"/>`).join('')}`
    }[kind] || '';
  }
  // Avgasrör i polerat stål, ett eller flera beroende på motorn.
  function hqPipes(E, x, y){
    if(!E.pipes) return '';
    const n = Math.min(E.pipes, 4), big = E.big, out = [];
    for(let i = 0; i < n; i++){
      const yy = y - (i % 2) * 7 - (n > 2 && i > 1 ? 0 : 0), xx = x + Math.floor(i / 2) * 14;
      const h = big ? 9 : 7;
      out.push(`<path d="M${xx} ${yy - h / 2} L${xx + 12} ${yy - h / 2} L${xx + 12} ${yy + h / 2} L${xx} ${yy + h / 2} Z" fill="#c9ced4" stroke="#4a4e55" stroke-width="1"/>
        <ellipse cx="${xx}" cy="${yy}" rx="2.2" ry="${h / 2}" fill="#1a1b1e" stroke="#e9ecef" stroke-width="1.2"/><path d="M${xx + 2} ${yy - h / 2 + 1} L${xx + 11} ${yy - h / 2 + 1}" stroke="#fff" stroke-width="1" opacity=".8"/>`);
    }
    return out.join('');
  }

  // Hela bilen i ny stil. Samma gränssnitt som carSvg: state = {lights, fogF, fogR, neon}, view = viewBox.
  // ---------- Egna delar per biltyp ----------
  // Varje biltyp har en egen flik med delar som bara finns på just den bilen. Valen sparas i bilen som sp_…
  // Krokar som hqCarSvg anropar:
  //   behind: ritas före karossen (last på flaket, släpvagn, takbox …), inside: i rutorna (passagerare),
  //   paint: på lacken (klipps mot karossen), over: ovanpå karossen, clip: tar bort en del av karossen (cabriolet),
  //   roofDy: flyttar takdelen (dubbeldäckare), view: vidare bild när bilen blir längre (släp, ledbuss),
  //   wheels: extra hjul som snurrar (släpvagn, ledbuss).
  let CURC = null;
  const SWATCH = [['Röd', '#e8473c'], ['Gul', '#f5c02e'], ['Grön', '#43b55a'], ['Blå', '#2f6fd6'], ['Lila', '#9a5bd6'], ['Vit', '#f4f6f8'], ['Svart', '#22252b'], ['Rosa', '#ff7ab0']];
  const PASS_ANIMALS = (x, y, i) => {
    const k = i % 6, f = ['#e8a45c', '#8a5a2b', '#f4f1ec', '#7bd05a', '#ffb6c1', '#a8a8b8'][k];
    const ears = [
      `<path d="M${x - 9} ${y - 4} L${x - 7} ${y - 15} L${x - 1} ${y - 8} Z M${x + 9} ${y - 4} L${x + 7} ${y - 15} L${x + 1} ${y - 8} Z" fill="${f}"/>`,                       // katt
      `<circle cx="${x - 8}" cy="${y - 8}" r="4.5" fill="${f}"/><circle cx="${x + 8}" cy="${y - 8}" r="4.5" fill="${f}"/>`,                                                    // björn
      `<ellipse cx="${x - 4}" cy="${y - 15}" rx="3" ry="9" fill="${f}"/><ellipse cx="${x + 4}" cy="${y - 15}" rx="3" ry="9" fill="${f}"/>`,                                   // kanin
      `<circle cx="${x - 5}" cy="${y - 9}" r="4" fill="${f}"/><circle cx="${x + 5}" cy="${y - 9}" r="4" fill="${f}"/>`,                                                       // groda
      `<path d="M${x - 9} ${y - 5} L${x - 10} ${y - 12} L${x - 3} ${y - 8} Z M${x + 9} ${y - 5} L${x + 10} ${y - 12} L${x + 3} ${y - 8} Z" fill="${f}"/>`,                 // gris
      `<ellipse cx="${x - 9}" cy="${y - 2}" rx="3" ry="6" fill="#6e6e80"/><ellipse cx="${x + 9}" cy="${y - 2}" rx="3" ry="6" fill="#6e6e80"/>`][k];                           // hund
    const nose = k === 4 ? `<ellipse cx="${x}" cy="${y + 2}" rx="3.5" ry="2.5" fill="#f08aa0"/>` : `<circle cx="${x}" cy="${y + 1.5}" r="1.6" fill="#3a2418"/>`;
    return `${ears}<circle cx="${x}" cy="${y}" r="9" fill="${f}"/>${k === 3 ? `<circle cx="${x - 5}" cy="${y - 9}" r="2" fill="#fff"/><circle cx="${x + 5}" cy="${y - 9}" r="2" fill="#fff"/><circle cx="${x - 5}" cy="${y - 9}" r="1" fill="#000"/><circle cx="${x + 5}" cy="${y - 9}" r="1" fill="#000"/>`
      : `<circle cx="${x - 3.2}" cy="${y - 1.5}" r="1.3" fill="#1d1d24"/><circle cx="${x + 3.2}" cy="${y - 1.5}" r="1.3" fill="#1d1d24"/>`}${nose}<path d="M${x - 3} ${y + 4} Q${x} ${y + 6.5} ${x + 3} ${y + 4}" stroke="#3a2418" stroke-width="1" fill="none"/>`;
  };
  const PASS_PEOPLE = (x, y, i) => {
    const skin = ['#f3d2b3', '#c68e64', '#8d5a3b', '#f6dcc4', '#e0ac7e', '#a86f48'][i % 6], hair = ['#3a2418', '#f2c04a', '#c8642a', '#222', '#8a5a2b', '#d9d9d9'][(i * 5) % 6];
    const style = i % 3;
    return `${style === 1 ? `<ellipse cx="${x}" cy="${y + 2}" rx="11" ry="12" fill="${hair}"/>` : ''}<circle cx="${x}" cy="${y}" r="8.5" fill="${skin}"/>
      <path d="M${x - 9} ${y - 1} Q${x - 9} ${y - 11} ${x} ${y - 11} Q${x + 9} ${y - 11} ${x + 9} ${y - 1} Q${x + 3} ${y - 7} ${x - 9} ${y - 1} Z" fill="${hair}"/>
      ${style === 2 ? `<path d="M${x - 10} ${y - 6} Q${x} ${y - 16} ${x + 10} ${y - 6} Z" fill="#e8473c"/><rect x="${x - 2}" y="${y - 15}" width="4" height="4" rx="2" fill="#fff"/>` : ''}
      <circle cx="${x - 3}" cy="${y}" r="1.2" fill="#1d1d24"/><circle cx="${x + 3}" cy="${y}" r="1.2" fill="#1d1d24"/><path d="M${x - 3} ${y + 3.5} Q${x} ${y + 6} ${x + 3} ${y + 3.5}" stroke="#7a2a2a" stroke-width="1" fill="none"/>
      <path d="M${x - 10} ${y + 16} Q${x} ${y + 8} ${x + 10} ${y + 16} Z" fill="${['#2f6fd6', '#e8473c', '#43b55a', '#f5c02e', '#9a5bd6', '#2bb3b1'][(i * 3) % 6]}"/>`;
  };
  // Ett hjul utanför bilen (släpvagn, ledbuss). Delarna har samma klasser som bilens hjul, så de snurrar i körläget.
  const extraWheel = (x, y, R, kind, id) => { const p = hqWheel(kind, R, id), t = `translate(${x} ${y})`;
    return `<ellipse cx="${x}" cy="${y + R}" rx="${R * 1.2}" ry="5" fill="#000" opacity=".4"/><g class="bg-wh" data-t="${t}" transform="${t}">${p.back}</g><g transform="${t}">${p.cal}</g><g class="bg-wh" data-t="${t}" transform="${t}">${p.front}</g><g transform="${t}">${p.glare}</g>`; };

  // Säten och ratt i kupén. När bilen är ute på vägen sitter det en förare där (och barn i baksätet i SUV:n).
  const CREW = (type, drive) => {
    const seat = (x, y, h) => `<path d="M${x - 14} ${y + h} L${x - 13} ${y + 7} Q${x - 12} ${y} ${x - 5} ${y} Q${x + 1} ${y + 1} ${x} ${y + 8} L${x + 3} ${y + h} Z" fill="#2b323c"/><path d="M${x - 11} ${y + 7} Q${x - 10} ${y + 2} ${x - 5} ${y + 2}" stroke="#7d8b9b" stroke-width="1.2" fill="none"/>`;
    const ratt = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="8.5" transform="rotate(24 ${x} ${y})" fill="none" stroke="#0a0d11" stroke-width="2.6"/>`;
    const p = (x, y, k, i) => `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${PASS_PEOPLE(x, y, i)}</g>`;
    if(type === 'sport') return seat(268, 133, 26) + (drive ? p(276, 141, 0.95, 1) : '') + ratt(304, 150);
    if(type === 'suv') return seat(114, 101, 26) + seat(202, 101, 26) + seat(284, 101, 26) + (drive ? p(117, 109, 0.95, 4) + p(204, 109, 0.95, 3) + p(292, 107, 1.05, 0) : '') + ratt(324, 117);
    if(type === 'lastbil') return seat(306, 105, 26) + (drive ? p(311, 111, 1.05, 2) : '') + ratt(336, 121);
    return '';
  };
  const SPECIAL = {
    sport: {name: 'Racing', icon: '🏎️',
      defaults: {sp_tak: 'fast', sp_dorr: 'vanlig', sp_kjol: 'kol'},
      groups: [
        {key: 'sp_tak', label: 'Tak', view: '170 80 220 110', opts: {fast: 'Fast tak', glas: 'Glastak', cab: 'Cabriolet'}},
        {key: 'sp_dorr', label: 'Dörrar', view: '170 30 250 210', opts: {vanlig: 'Vanliga', sax: 'Saxdörrar'}},
        {key: 'sp_kjol', label: 'Sidokjolar', view: '30 150 470 100', opts: {kol: 'Kolfiber', farg: 'I bilens färg', race: 'Racing'}}],
      // Cabriolet: taket och rutorna ovanför dörrkanten tas bort.
      clip: c => c.sp_tak === 'cab' ? 'M-400 -100 H900 V400 H-400 Z M186 80 L362 80 L362 152 L186 152 Z' : null,
      roofDy: c => c.sp_tak === 'cab' ? [-30, 14] : null,
      over: (c, P, col, id, s) => {
        let o = '';
        if(c.sp_kjol === 'farg'){ const g = pg(col, 205, 236);
          o += `${g.defs}<g fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1"><path d="M188 219 L343 219 L343 229 L188 230 Z"/><path d="M50 211 L104 212 L104 231 L50 231 Z"/><path d="M425 211 L476 205 L476 223 L425 223 Z"/></g>
            <path d="M190 220.5 L341 220.5" stroke="#fff" stroke-width="1" opacity=".55"/>`; }
        if(c.sp_kjol === 'race') o += `<g fill="url(#${id}cf)" stroke="#000" stroke-width="1" stroke-linejoin="round"><path d="M184 219 L346 219 L348 236 L182 237 Z"/><path d="M44 212 L104 212 L104 236 L40 240 Z"/><path d="M424 214 L486 208 L490 222 L424 229 Z"/></g>
            <g stroke="#4a4e55" stroke-width="1.4">${[52, 64, 76, 88].map(x => `<path d="M${x} 214 L${x - 3} 240"/>`).join('')}<path d="M186 228 L346 227"/><path d="M428 223 L488 217"/></g>`;
        if(c.sp_tak === 'glas') o += `<path d="M232 125 Q262 116 296 119 Q304 120 308 124 Q270 121 236 130 Z" fill="#141a22" stroke="#0b0d10" stroke-width="1"/><path d="M246 123 Q268 119 290 120" stroke="#9fc4ff" stroke-width="1.4" fill="none" opacity=".7"/>`;
        // Saxdörrar: när bilen står i verkstan är dörren uppfälld kring det främre gångjärnet.
        const open = c.sp_dorr === 'sax' && s.open;
        if(c.sp_tak === 'cab' || open){
          // Kupén: säten och föraren syns.
          o += `<path d="M236 152 Q238 132 250 130 L262 130 Q268 132 268 152 Z" fill="#26292f"/><path d="M240 150 Q242 136 250 134" stroke="#4a4e55" stroke-width="2" fill="none"/>
            <circle cx="282" cy="${open && c.sp_tak !== 'cab' ? 140 : 134}" r="9" fill="#f3d2b3"/><path d="M273 ${open && c.sp_tak !== 'cab' ? 138 : 132} Q274 ${open && c.sp_tak !== 'cab' ? 128 : 122} 284 ${open && c.sp_tak !== 'cab' ? 128 : 122} Q292 ${open && c.sp_tak !== 'cab' ? 129 : 123} 291 ${open && c.sp_tak !== 'cab' ? 137 : 131} Z" fill="#3a2418"/>
            <rect x="282" y="${open && c.sp_tak !== 'cab' ? 136 : 130}" width="10" height="4" rx="2" fill="#111"/>`;
        }
        if(c.sp_tak === 'cab'){
          o += `<path d="M196 152 Q270 148 346 155" stroke="${P.xd}" stroke-width="1.6" fill="none"/>
            <path d="M344 155 L318 130 L323 129 L350 154 Z" fill="#cfe8ff" opacity=".55" stroke="#0b0d10" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M226 152 Q228 126 244 124 L250 124" stroke="#1b1d21" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        }
        if(open){
          o += `<path d="M234 156 L340 158 Q344 186 340 214 L232 214 Q226 186 234 156 Z" fill="#14161a"/><path d="M250 214 L250 176 L270 176 L270 214" fill="#26292f"/>
            <g transform="rotate(72 342 158)"><path d="M232 156 Q232 136 240 128 L306 130 Q318 134 340 156 Q344 186 340 214 L232 214 Q226 186 232 156 Z" fill="url(#${id}p)" stroke="${P.xd}" stroke-width="1.4"/>
            <path d="M240 134 L304 133 Q314 137 334 154 L240 154 Z" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="2"/><path d="M262 154 L292 133" stroke="#fff" stroke-width="3" opacity=".15"/>
            <rect x="278" y="177" width="16" height="3.2" rx="1.6" fill="${P.dd}"/></g>`;
        }
        return o;
      }},
    suv: {name: 'Äventyr', icon: '🏕️',
      defaults: {sp_last: 'ingen', sp_bak: 'ingen', sp_front: 'ingen', sp_snorkel: 'nej'},
      groups: [
        {key: 'sp_last', label: 'På taket', view: '60 10 300 120', opts: {ingen: 'Inget', box: 'Takbox', cyklar: 'Cyklar'}},
        {key: 'sp_bak', label: 'Bak', view: '20 110 140 120', opts: {ingen: 'Inget', hjul: 'Reservhjul', skydd: 'Med skydd'}},
        {key: 'sp_front', label: 'Fram', view: '380 110 130 120', opts: {ingen: 'Inget', bullbar: 'Bullbar', vinsch: 'Vinsch'}},
        {key: 'sp_snorkel', label: 'Snorkel', sub: 'Klarar djupa vattenpölar', view: '300 60 200 140', opts: {nej: 'Ingen', ja: 'Snorkel'}}],
      behind: (c, P, col, id) => {
        let o = '';
        if(c.sp_bak === 'hjul' || c.sp_bak === 'skydd'){
          o += `<rect x="40" y="136" width="20" height="66" rx="8" fill="#1a1c20" stroke="#000" stroke-width="1"/><g stroke="#33363c" stroke-width="2">${[146, 156, 166, 176, 186, 196].map(y => `<path d="M41 ${y} L59 ${y}"/>`).join('')}</g>`;
          if(c.sp_bak === 'skydd'){ const g = pg(col, 136, 202); o += `${g.defs}<rect x="37" y="140" width="22" height="58" rx="7" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1.2"/><rect x="40" y="144" width="3" height="50" rx="1.5" fill="#fff" opacity=".5"/>`; }
          else o += `<rect x="38" y="150" width="8" height="38" rx="3" fill="#c9ced4" stroke="#6b7580" stroke-width="1"/>`;
        }
        return o;
      },
      over: (c, P, col, id) => {
        let o = '';
        if(c.sp_last === 'box') o += `<defs><linearGradient id="${id}tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a616b"/><stop offset=".4" stop-color="#25292f"/><stop offset="1" stop-color="#0e1013"/></linearGradient></defs>
            <path d="M112 72 Q112 54 140 52 L250 50 Q280 52 284 72 Z" fill="url(#${id}tb)" stroke="#000" stroke-width="1.2"/><path d="M130 58 Q190 52 266 55" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>
            <rect x="120" y="70" width="10" height="5" fill="#111"/><rect x="262" y="70" width="10" height="5" fill="#111"/>`;
        if(c.sp_last === 'cyklar'){
          const bike = (x, col2) => `<g stroke="#1b1d21" stroke-width="2.2" fill="none"><circle cx="${x}" cy="58" r="13"/><circle cx="${x + 46}" cy="58" r="13"/></g>
            <g stroke="${col2}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${x} 58 L${x + 16} 40 L${x + 36} 40 L${x + 46} 58 M${x + 16} 40 L${x + 22} 58 L${x + 36} 40 M${x + 22} 58 L${x} 58"/></g>
            <path d="M${x + 14} 36 L${x + 20} 36 M${x + 36} 40 L${x + 38} 32 L${x + 44} 31" stroke="#1b1d21" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <path d="M${x - 6} 72 L${x + 52} 72" stroke="#1b1d21" stroke-width="3"/>`;
          o += bike(118, '#f28a2e') + bike(206, '#2bb3b1');
        }
        if(c.sp_front === 'bullbar' || c.sp_front === 'vinsch'){
          o += `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M470 148 L486 152 L488 206 L470 210" stroke="#14161a" stroke-width="6"/><path d="M486 160 L470 160 M487 184 L470 186" stroke="#14161a" stroke-width="4.5"/>
            <path d="M471 147 L485 151 L487 205" stroke="#6b7580" stroke-width="1.4"/></g>`;
          if(c.sp_front === 'vinsch') o += `<rect x="472" y="192" width="18" height="12" rx="3" fill="#2a2d33" stroke="#000" stroke-width="1"/><circle cx="481" cy="198" r="4" fill="#c9ced4" stroke="#555" stroke-width="1"/>
            <path d="M490 198 L496 198 L496 206" stroke="#c9ced4" stroke-width="1.6" fill="none"/><path d="M493 206 Q496 212 499 206" stroke="#e8473c" stroke-width="2" fill="none"/>`;
        }
        if(c.sp_snorkel === 'ja') o += `<path d="M380 134 L380 124 Q380 118 372 112 L336 84 L336 70" stroke="#14161a" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="M378 128 L378 124 Q378 119 371 114 L335 86" stroke="#4a4e55" stroke-width="1.6" fill="none"/><path d="M330 64 L348 64 Q352 66 350 72 L330 72 Z" fill="#14161a"/><path d="M342 66 L350 67" stroke="#4a4e55" stroke-width="1.4"/>`;
        return o;
      }},
    lastbil: {name: 'Flaket', icon: '🪵',
      defaults: {sp_flak: 'ingen', sp_kapa: 'ingen', sp_slap: 'ingen'},
      groups: [
        {key: 'sp_flak', label: 'På flaket', view: '10 60 250 120', opts: {ingen: 'Tomt', timmer: 'Timmer', hund: 'Hund', surf: 'Surfbräda', cross: 'Motocross', gran: 'Julgran'}},
        {key: 'sp_kapa', label: 'Kåpa', view: '10 60 270 120', opts: {ingen: 'Ingen', kapa: 'Flakkåpa', bage: 'Störtbåge'}},
        {key: 'sp_slap', label: 'Släpvagn', view: '-250 40 330 220', opts: {ingen: 'Inget', bat: 'Båt', hast: 'Häst'}}],
      view: c => c.sp_slap && c.sp_slap !== 'ingen' ? '-250 -30 750 290' : null,
      behind: (c, P, col, id) => {
        let o = '';
        const L = c.sp_flak;
        if(L === 'timmer'){ const log = (x0, x1, y) => `<rect x="${x0}" y="${y - 8}" width="${x1 - x0}" height="16" rx="8" fill="url(#${id}lg)" stroke="#4a2c14" stroke-width="1"/><ellipse cx="${x0 + 6}" cy="${y}" rx="6" ry="8" fill="#e8c48e" stroke="#4a2c14" stroke-width="1"/><ellipse cx="${x0 + 6}" cy="${y}" rx="3" ry="4" fill="none" stroke="#c49a62" stroke-width="1"/>`;
          o += `<defs><linearGradient id="${id}lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a44"/><stop offset=".5" stop-color="#8a5a2b"/><stop offset="1" stop-color="#5a381c"/></linearGradient></defs>${log(30, 234, 132)}${log(36, 230, 117)}${log(60, 224, 102)}`; }
        if(L === 'hund') o += `<g><ellipse cx="150" cy="128" rx="24" ry="14" fill="#c8864a"/><circle cx="168" cy="106" r="15" fill="#d9975a"/><ellipse cx="180" cy="111" rx="8" ry="6" fill="#e8b48a"/>
            <ellipse cx="156" cy="104" rx="6" ry="12" fill="#8a5a2b" transform="rotate(20 156 104)"/><circle cx="168" cy="102" r="2.2" fill="#1d1d24"/><circle cx="175" cy="101" r="2.2" fill="#1d1d24"/><circle cx="186" cy="109" r="3" fill="#1d1d24"/>
            <path d="M180 116 Q184 124 179 126 Q175 124 177 116 Z" fill="#f07a8a"/><path d="M120 124 Q110 110 118 102" stroke="#c8864a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
        if(L === 'surf') o += `<path d="M14 132 Q30 120 120 114 Q200 108 232 110 Q236 114 232 118 Q200 120 120 126 Q40 134 14 132 Z" fill="#2bb3b1" stroke="#0f5e5d" stroke-width="1.4"/>
            <path d="M40 128 Q120 118 228 113" stroke="#fff" stroke-width="3" fill="none"/><path d="M60 126 Q130 118 210 114" stroke="#f5c02e" stroke-width="2" fill="none"/><path d="M26 134 L20 144 L34 132 Z" fill="#0f5e5d"/>`;
        if(L === 'cross') o += `<g stroke="#1b1d21" stroke-width="5" fill="none"><circle cx="96" cy="124" r="17"/><circle cx="186" cy="124" r="17"/></g>
            <path d="M96 124 L124 104 L160 102 L186 124 M124 104 L134 124 L160 102" stroke="#f28a2e" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="M112 100 L150 96 L162 100 L140 108 Z" fill="#f28a2e" stroke="#7a3a10" stroke-width="1"/><path d="M110 98 L132 96" stroke="#1b1d21" stroke-width="5" stroke-linecap="round"/>
            <path d="M160 102 L170 86 L178 86" stroke="#1b1d21" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M164 98 L192 108 L194 114 L168 106 Z" fill="#fff" stroke="#999" stroke-width="1"/>`;
        if(L === 'gran') o += `<rect x="22" y="122" width="22" height="8" rx="2" fill="#6b4226"/><path d="M42 132 L236 118 L42 104 Z M70 136 L200 122 L70 100 Z" fill="#2f7d2a" stroke="#1d5a1a" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M60 110 L200 120 M60 126 L190 118" stroke="#f5c02e" stroke-width="1.4" fill="none" opacity=".9"/>
            <g>${[[80, 112, '#e8473c'], [120, 124, '#2f6fd6'], [150, 114, '#f5c02e'], [180, 121, '#e8473c'], [100, 120, '#f5c02e']].map(([x, y, cc]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${cc}" stroke="#000" stroke-width=".6"/>`).join('')}</g>
            <path d="M240 118 l3 -6 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 Z" fill="#f5c02e" stroke="#9a6414" stroke-width=".8"/>`;
        // Släpvagnen: dragstång från bilens drag, en axel och lasten.
        if(c.sp_slap && c.sp_slap !== 'ingen'){
          o += `<path d="M-14 206 L44 206" stroke="#2a2d33" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="206" r="4.5" fill="#9aa3ad" stroke="#333" stroke-width="1"/>`;
          if(c.sp_slap === 'bat') o += `<rect x="-228" y="196" width="216" height="10" rx="3" fill="#4a525d" stroke="#222" stroke-width="1"/>
              <path d="M-232 150 L-14 150 Q-14 168 -40 190 L-206 194 Q-232 180 -232 150 Z" fill="#f4f6f8" stroke="#6b7580" stroke-width="1.4"/><path d="M-230 162 L-24 162" stroke="#2f6fd6" stroke-width="5"/>
              <path d="M-214 150 L-214 136 L-170 136" stroke="#9aa3ad" stroke-width="2.5" fill="none"/><path d="M-120 150 L-96 128 L-66 128 L-70 150 Z" fill="#cfe8ff" stroke="#6b7580" stroke-width="1.4"/>
              <rect x="-248" y="148" width="18" height="26" rx="4" fill="#22252b"/><path d="M-240 174 L-240 196" stroke="#22252b" stroke-width="4"/>`;
          if(c.sp_slap === 'hast'){ const g = pg('#f4f6f8', 100, 214);
            o += `${g.defs}<path d="M-228 214 L-228 118 Q-228 100 -208 98 L-30 96 Q-12 98 -12 118 L-12 214 Z" fill="url(#${g.id})" stroke="#6b7580" stroke-width="1.6"/>
              <path d="M-226 170 L-14 170" stroke="${col}" stroke-width="10"/><rect x="-120" y="112" width="92" height="40" rx="8" fill="#1e2733" stroke="#0b0d10" stroke-width="2"/>
              <g><path d="M-60 152 Q-64 130 -50 118 Q-40 112 -34 122 L-30 136 Q-34 140 -40 138 L-46 130 Q-50 140 -48 152 Z" fill="#8a5a2b"/><path d="M-58 122 Q-54 110 -46 116" stroke="#3a2418" stroke-width="5" fill="none"/><circle cx="-42" cy="124" r="1.8" fill="#111"/><path d="M-52 118 L-50 110 L-46 117 Z" fill="#8a5a2b"/></g>
              <rect x="-200" y="112" width="60" height="40" rx="8" fill="#1e2733" stroke="#0b0d10" stroke-width="2"/>`; }
        }
        return o;
      },
      over: (c, P, col, id) => {
        let o = '';
        if(c.sp_kapa === 'kapa'){ const g = pg(col, 86, 134);
          o += `${g.defs}<path d="M44 134 L44 98 Q44 90 52 90 L226 88 Q236 88 236 96 L236 134 Z" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1.4"/>
            <path d="M58 98 L222 96 L222 124 L58 126 Z" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="2"/><path d="M90 124 L120 98 M150 123 L176 97" stroke="#fff" stroke-width="5" opacity=".12"/>
            <path d="M48 93 L232 91" stroke="#fff" stroke-width="1.4" opacity=".5"/>`; }
        if(c.sp_kapa === 'bage') o += `<path d="M200 134 L206 102 Q207 96 214 96 L236 96" stroke="#14161a" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M201 132 L207 102" stroke="#6b7580" stroke-width="1.4"/>
            <g>${[212, 226].map(x => `<rect x="${x - 6}" y="86" width="12" height="9" rx="2" fill="#22252b"/><rect x="${x - 4.5}" y="87.5" width="9" height="6" rx="1.5" fill="#fffbe0"/>`).join('')}</g>`;
        return o;
      },
      wheels: c => c.sp_slap && c.sp_slap !== 'ingen' ? [[-120, 214, 30]] : []},
    monster: {name: 'Monstret', icon: '👹',
      defaults: {sp_mal: 'haj', sp_topp: 'fena', sp_ror: 'eld', sp_fjad: '#f5c02e'},
      groups: [
        {key: 'sp_mal', label: 'Monster', view: '0 -30 500 290', opts: {ingen: 'Inget', haj: 'Haj', drake: 'Drake', tiger: 'Tiger', skelett: 'Skelett'}},
        {key: 'sp_topp', label: 'På bilen', view: '0 -30 500 290', opts: {ingen: 'Inget', fena: 'Hajfena', vingar: 'Drakvingar', horn: 'Horn', taggar: 'Taggar', flaggor: 'Flaggor'}},
        {key: 'sp_ror', label: 'Avgasrör', view: '0 -30 500 290', opts: {bak: 'Vanliga', upp: 'Skorstenar', eld: 'Eldrör'}},
        {key: 'sp_fjad', label: 'Ram och fjädrar', swatch: true}]},
    tuner: {name: 'Tuning', icon: '🌸',
      defaults: {sp_film: 'blixt', sp_kit: 'bred', sp_ror: 'grov', sp_vinkel: 'lite', sp_rok: '#f4f6f8'},
      groups: [
        {key: 'sp_film', label: 'Dekaler', view: '0 -30 500 290', opts: {ingen: 'Inga', blixt: 'Blixt', korsbar: 'Körsbärsblom', vag: 'Vågor', rymd: 'Rymden', klister: 'Klistermärken'}},
        {key: 'sp_kit', label: 'Kjolpaket', view: '0 -30 500 290', opts: {ingen: 'Inget', gata: 'Gata', bred: 'Breda skärmar'}},
        {key: 'sp_ror', label: 'Avgasrör', view: '0 -30 500 290', opts: {grov: 'Ett grovt', dubbel: 'Fyra rör', raket: 'Raketrör'}},
        {key: 'sp_vinkel', label: 'Hjulvinkel', view: '0 -30 500 290', opts: {rak: 'Raka', lite: 'Lite lutade', lut: 'Mycket lutade'}},
        {key: 'sp_rok', label: 'Färg på däckröken', swatch: true}]},
    brandbil: {name: 'Utryckning', icon: '🚒',
      defaults: {sp_stege: 'vrid', sp_kanon: 'tak', sp_rand: 'rut', sp_folk: 'folk'},
      groups: [
        {key: 'sp_stege', label: 'På taket', view: '0 -30 500 290', opts: {vrid: 'Vridstege', skjut: 'Lösa stegar', ingen: 'Lådor och slang'}},
        {key: 'sp_kanon', label: 'Vattenkanon', view: '0 -30 500 290', opts: {tak: 'På taket', stot: 'Fram', ingen: 'Ingen'}},
        {key: 'sp_rand', label: 'Ränder', view: '0 -30 500 290', opts: {rut: 'Rutor', vit: 'Vit rand', eld: 'Lågor', retro: 'Guld'}},
        {key: 'sp_folk', label: 'Besättning', view: '0 -30 500 290', opts: {folk: 'Brandmän', djur: 'Branddjur', ingen: 'Tomt'}}]},
    buss: {name: 'Linjen', icon: '🚏',
      defaults: {sp_skylt: '4', sp_pass: 'tom', sp_modell: 'vanlig'},
      groups: [
        {key: 'sp_skylt', label: 'Linjeskylt', view: '250 30 240 70', opts: {'1': '1 Centrum', '4': '4 Stranden', '7': '7 Zoo', '12': '12 Lekparken', '23': '23 Flygplatsen', '99': 'Specialtur'}},
        {key: 'sp_pass', label: 'Passagerare', view: '30 50 380 90', opts: {tom: 'Inga', djur: 'Djur', folk: 'Figurer'}},
        {key: 'sp_modell', label: 'Bussen', view: '-320 -40 820 290', opts: {vanlig: 'Vanlig', dubbel: 'Dubbeldäckare', led: 'Ledbuss'}}],
      view: c => c.sp_modell === 'led' ? '-320 -30 820 290' : c.sp_modell === 'dubbel' ? '0 -60 500 320' : null,
      roofDy: c => c.sp_modell === 'dubbel' ? [0, -66] : null,
      topDy: c => c.sp_modell === 'dubbel' ? -66 : 0,
      inside: (c, P, col, id) => {
        if(c.sp_pass === 'tom') return '';
        const xs = [73, 126, 178, 230, 282, 334, 382];
        return xs.map((x, i) => (c.sp_pass === 'djur' ? PASS_ANIMALS : PASS_PEOPLE)(x, 104 + (i % 2) * 3, i + 1)).join('');
      },
      over: (c, P, col, id, s) => {
        let o = '';
        const SK = {'1': 'Centrum', '4': 'Stranden', '7': 'Zoo', '12': 'Lekparken', '23': 'Flygplatsen', '99': 'Specialtur'}, nr = c.sp_skylt || '4';
        const led = (x, y, w, txt, size) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="2" fill="#111" stroke="#000" stroke-width="1"/><text x="${x + w / 2}" y="${y + 9.2}" text-anchor="middle" font-size="${size || 9}" font-weight="800" fill="#ffae1a" font-family="ui-monospace,Menlo,monospace" letter-spacing=".5">${txt}</text>`;
        if(c.sp_modell === 'dubbel'){ const g = pg(col, -8, 62), xs = [42, 94, 146, 198, 250, 302, 354, 402];
          o += `${g.defs}<path d="M30 62 L30 4 Q30 -8 46 -8 L436 -8 Q454 -8 458 6 L462 62 Z" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1.6"/>
            ${xs.map(x => `<rect x="${x}" y="4" width="46" height="40" rx="4" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="2.4"/><path d="M${x + 10} 44 L${x + 30} 4" stroke="#fff" stroke-width="5" opacity=".1"/>`).join('')}
            ${c.sp_pass !== 'tom' ? xs.slice(1, 7).map((x, i) => (c.sp_pass === 'djur' ? PASS_ANIMALS : PASS_PEOPLE)(x + 23, 32, i + 4)).join('') : ''}
            <path d="M32 -2 Q240 -6 452 -2" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/><path d="M30 56 L462 56" stroke="${P.xd}" stroke-width="1.2"/>`; }
        if(c.sp_modell === 'led'){ const g = pg(col, 58, 228), xs = [-298, -246, -194, -142, -90, -38];
          o += `${g.defs}<path d="M-316 228 L-320 220 L-320 72 Q-320 58 -304 58 L20 58 L20 228 Z" fill="url(#${g.id})" stroke="${P.xd}" stroke-width="1.6"/>
            ${xs.map(x => `<rect x="${x}" y="72" width="46" height="46" rx="4" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="2.4"/><path d="M${x + 10} 118 L${x + 32} 72" stroke="#fff" stroke-width="5" opacity=".1"/>`).join('')}
            ${c.sp_pass !== 'tom' ? xs.map((x, i) => (c.sp_pass === 'djur' ? PASS_ANIMALS : PASS_PEOPLE)(x + 23, 104, i + 2)).join('') : ''}
            <rect x="-318" y="121" width="338" height="5" fill="#fff" opacity=".9"/><rect x="-318" y="212" width="338" height="16" fill="#1b1d21"/>
            <path d="M-316 150 L20 150" stroke="${P.xd}" stroke-width="1" opacity=".5"/><path d="M-318 66 L18 66" stroke="#fff" stroke-width="2" opacity=".45"/>
            <rect x="16" y="62" width="22" height="160" rx="4" fill="#2a2d33"/><g stroke="#4a4e55" stroke-width="2">${[20, 25, 30, 35].map(x => `<path d="M${x} 64 L${x} 220"/>`).join('')}</g>
            <rect x="-320" y="186" width="10" height="20" rx="2" fill="#7d1a14" stroke="#3a0d0a" stroke-width="1"/><rect x="-320" y="188" width="10" height="8" rx="2" fill="${s.on ? '#ff3a28' : '#a12a20'}"/>`; }
        // Linjeskylten: på sidan ovanför de främre rutorna och längst fram med bara numret. Lyser orange.
        o += led(262, c.sp_modell === 'dubbel' ? -22 : 60, 134, nr + ' ' + SK[nr]) + led(438, c.sp_modell === 'dubbel' ? -22 : 60, 22, nr, 10);
        return o;
      },
      wheels: c => c.sp_modell === 'led' ? [[-200, 208, 36]] : []},
    formel: {name: 'Stallet', icon: '🏁',
      defaults: {sp_monster: 'ingen', sp_farg2: '#f4f6f8', sp_nr: '7', sp_dack: 'mjuk', sp_hjalm: '#f5c02e', sp_kamera: 'nej'},
      groups: [
        {key: 'sp_monster', label: 'Stallfärger', view: '40 90 460 140', opts: {ingen: 'Enfärgad', pil: 'Pilen', halv: 'Tvåfärgad', rand: 'Ränder'}},
        {key: 'sp_farg2', label: 'Andra färgen', swatch: true},
        {key: 'sp_nr', label: 'Startnummer', view: '286 150 100 70', opts: {ingen: 'Inget', '1': '1', '7': '7', '11': '11', '44': '44', '77': '77'}},
        {key: 'sp_dack', label: 'Däck', view: '350 150 100 100', opts: {mjuk: 'Mjuka', medium: 'Medium', hard: 'Hårda', regn: 'Regn'}},
        {key: 'sp_hjalm', label: 'Hjälm', swatch: true},
        {key: 'sp_kamera', label: 'Kamera', view: '180 80 110 70', opts: {nej: 'Ingen', ja: 'Kamera'}}],
      paint: (c, P, col, id) => {
        const f2 = c.sp_farg2 || '#f4f6f8';
        if(c.sp_monster === 'pil') return `<path d="M60 186 L300 160 L470 186 L470 194 L300 172 L60 196 Z" fill="${f2}" opacity=".95"/>`;
        if(c.sp_monster === 'halv') return `<path d="M40 100 L250 100 L300 230 L40 230 Z" fill="${f2}" opacity=".95"/><path d="M250 100 L300 230" stroke="#000" stroke-width="1" opacity=".3"/>`;
        if(c.sp_monster === 'rand') return `<path d="M40 176 Q260 150 480 186 L480 192 Q260 158 40 184 Z M40 190 Q260 166 480 198 L480 203 Q260 172 40 196 Z" fill="${f2}"/>`;
        return '';
      },
      over: (c, P, col, id) => {
        let o = '';
        // Startnumret: med dekoren Racing står det i dekorens rundel, annars i en egen rundel på samma ställe.
        if(c.sp_nr && c.sp_nr !== 'ingen' && c.livery !== 'racing') o += `<circle cx="336" cy="186" r="15" fill="#fff" stroke="#222" stroke-width="2.6"/><text x="336" y="191.5" text-anchor="middle" font-size="${c.sp_nr.length > 1 ? 15 : 18}" font-weight="900" fill="#222" font-family="system-ui,sans-serif">${c.sp_nr}</text>`;
        if(c.sp_kamera === 'ja') o += `<path d="M214 108 L214 100" stroke="#1b1d21" stroke-width="3"/><rect x="204" y="94" width="22" height="7" rx="2" fill="#1b1d21"/><rect x="206" y="95.5" width="9" height="4" rx="1" fill="#f5c02e"/><circle cx="224" cy="97.5" r="1.8" fill="#8fb4ff"/>`;
        return o;
      },
      // Däckens färgring, som i riktig formelracing: röd = mjuka, gul = medium, vit = hårda, blå = regn.
      tyre: (c, R) => { const col = {mjuk: '#e8302a', medium: '#f5c02e', hard: '#f4f6f8', regn: '#2f8fe8'}[c.sp_dack || 'mjuk'];
        return `<circle r="${(R * 0.86).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(R * 0.06).toFixed(1)}"/>${c.sp_dack === 'regn' ? Array.from({length: 10}, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(Math.cos(a) * R * 0.92).toFixed(1)} ${(Math.sin(a) * R * 0.92).toFixed(1)} L${(Math.cos(a + 0.18) * R).toFixed(1)} ${(Math.sin(a + 0.18) * R).toFixed(1)}" stroke="#4a4e55" stroke-width="1.4"/>`; }).join('') : ''}`; }}
  };
  Object.keys(SPECIAL).forEach(t => { const S = SPECIAL[t]; S.groups.forEach(g => { if(g.swatch) g.opts = Object.fromEntries(SWATCH.map(([n, h]) => [h, n])); }); });

  // Smuts på bilen: tolv fläckar längs karossens nedre del. dirt[i] går från 0 (ren) till 1 (lerig).
  const DIRT_N = 12;
  function dirtSpots(type){
    const T = TYPES[type], x0 = T.wheels[0][0] - T.wheels[0][2] - 10, x1 = T.wheels[1][0] + T.wheels[1][2] + 20, bot = BOTTOM[type] + (type === 'formel' && tre(type) ? 30 : 0);
    return Array.from({length: DIRT_N}, (_, i) => ({x: x0 + (i + 0.5) * (x1 - x0) / DIRT_N + (hash(i + 3) - 0.5) * 12, y: bot - 10 - hash(i + 9) * (bot - T.mid) * 0.9, r: 12 + hash(i + 17) * 8}));
  }
  function mudSvg(type, c){
    const d = c.dirt || [];
    if(!d.some(v => v > 0.02)) return '<g class="bg-mud"></g>';
    return `<g class="bg-mud">${dirtSpots(type).map((p, i) => { const v = d[i] || 0; return `<g data-i="${i}" opacity="${Math.min(1, v).toFixed(2)}" fill="#6b4a2a">
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}"/><circle cx="${(p.x + p.r * 0.8).toFixed(1)}" cy="${(p.y + 4).toFixed(1)}" r="${(p.r * 0.6).toFixed(1)}"/><circle cx="${(p.x - p.r * 0.7).toFixed(1)}" cy="${(p.y + 6).toFixed(1)}" r="${(p.r * 0.5).toFixed(1)}"/>
      <circle cx="${(p.x + 3).toFixed(1)}" cy="${(p.y - p.r * 0.9).toFixed(1)}" r="2.5"/><circle cx="${(p.x - p.r).toFixed(1)}" cy="${(p.y - p.r * 0.5).toFixed(1)}" r="2"/></g>`; }).join('')}</g>`;
  }

  function hqCarSvg(type, c, state, view){
    const T = TYPES[type], H = T.hq, id = 'bgc' + (uid++), mode = state && state.lights || 'av', on = mode !== 'av', high = mode === 'hel';
    const fogF = !!(state && state.fogF), fogR = !!(state && state.fogR), FG = FOG[type];
    const NE = NEONS[c.neon || 'ingen'], neonOn = !!NE.col && (state ? !!state.neon : true);
    const lift = (c.height || 0) * HEIGHT.step, ws = 1 + (c.wsize || 0) * WSIZE.step;
    const W = WHEELS[c.wheels], grow = W.grow || 0, E = ENGINES[c.engine];
    const ground = T.wheels[0][1] + T.wheels[0][2] + grow;
    const wh = T.wheels.map(([x, y, r]) => { const R = (r + grow) * ws; return {x, y: y + r + grow - R, R}; });
    const col = c.color, P = tone(col), A = H.arch || [0, 0], [G0, G1] = H.grad || [110, 225];
    CURC = c;
    const SPX = SPECIAL[type] || {}, sx = {open: !state || !state.drive, on}, cab = SPX.clip ? SPX.clip(c) : null, [rdx, rdy] = (SPX.roofDy && SPX.roofDy(c)) || [0, 0];
    // Dubbeldäckaren: vinge och huv sitter på övervåningens tak och ritas efter den.
    const tdy = SPX.topDy ? SPX.topDy(c) : 0, wingSvg = `<g transform="translate(${T.wing[0]} ${T.wing[1] + tdy})">${WINGS[c.wing].svg(col)}</g>`;
    const hy = T.head[1] - lift;
    const beam = !on ? '' : high
      ? `<path d="M${T.head[0] - 6} ${hy - 10} L560 ${hy - 48} L560 ${hy + 56} L${T.head[0] - 6} ${hy + 10} Z" fill="url(#${id}b)"/><path d="M${T.head[0] - 6} ${hy - 6} L560 ${hy - 24} L560 ${hy + 30} L${T.head[0] - 6} ${hy + 6} Z" fill="url(#${id}b)"/>`
      : `<path d="M${T.head[0] - 6} ${hy - 4} L520 ${hy + 2} L520 ${hy + 46} L${T.head[0] - 6} ${hy + 8} Z" fill="url(#${id}b)"/>`;
    const wheelParts = wh.map((w, i) => hqWheel(c.wheels, w.R, id + 'w' + i));
    if(SPX.tyre) wheelParts.forEach((p, i) => { p.cal += SPX.tyre(c, wh[i].R); });
    const bottom = BOTTOM[type];
    return `<svg viewBox="${view || (SPX.view && SPX.view(c)) || '0 -30 500 290'}" aria-hidden="true">
      <defs>${cab ? `<clipPath id="${id}cab"><path clip-rule="evenodd" d="${cab}"/></clipPath>` : ''}<clipPath id="${id}"><path d="${T.body}"/></clipPath><clipPath id="${id}w"><path d="${T.win}"/></clipPath>
        <clipPath id="${id}hh"><path d="${H.housing || HQ_HOUSING}"/></clipPath><clipPath id="${id}a"><rect x="0" y="0" width="520" height="${H.wellBottom || 0}"/></clipPath>
        <linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#fff6b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></linearGradient>
        <radialGradient id="${id}h"><stop offset="0" stop-color="#fffbe0" stop-opacity="1"/><stop offset=".45" stop-color="#fff3a0" stop-opacity=".7"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}t"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset=".5" stop-color="#ff3020" stop-opacity=".45"/><stop offset="1" stop-color="#ff3020" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}i"><stop offset="0" stop-color="#ffc040" stop-opacity="1"/><stop offset=".5" stop-color="#ff9a10" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a10" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}p" x1="0" y1="${G0}" x2="0" y2="${G1}" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="${P.hi}"/><stop offset=".12" stop-color="${mix(col, 0.36)}"/><stop offset=".3" stop-color="${mix(col, 0.08)}"/><stop offset=".43" stop-color="${col}"/>
          <stop offset=".48" stop-color="${mix(col, 0.34)}"/><stop offset=".515" stop-color="${mix(col, -0.16 * P.k)}"/><stop offset=".68" stop-color="${mix(col, -0.2 * P.k)}"/><stop offset=".88" stop-color="${mix(col, -0.4 * P.k)}"/><stop offset="1" stop-color="${mix(col, -0.1)}"/></linearGradient>
        <linearGradient id="${id}rm" x1="0" y1="${G0}" x2="0" y2="${G1}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff" stop-opacity="${P.lum > 0.7 ? 0.25 : 0.3}"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}fr" x1="0" y1="${ground - 66}" x2="0" y2="${ground}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient><mask id="${id}fm" maskUnits="userSpaceOnUse" x="-300" y="${ground - 70}" width="1100" height="70"><rect x="-300" y="${ground - 70}" width="1100" height="70" fill="url(#${id}fr)"/></mask>
        <linearGradient id="${id}gl" x1="0" y1="${G0}" x2="0" y2="${G1}" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".44" stop-color="#fff" stop-opacity=".04"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/>
          <stop offset=".53" stop-color="#000" stop-opacity=".08"/><stop offset=".82" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
        <linearGradient id="${id}sd" x1="50" y1="0" x2="476" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#000" stop-opacity="${.32 * P.k}"/><stop offset=".1" stop-color="#000" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${.28 * P.k}"/></linearGradient>
        <linearGradient id="${id}sc" x1="${(H.scoop || [1, 0])[0]}" y1="0" x2="${(H.scoop || [1, 0])[1]}" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="${.14 * P.k}"/><stop offset="1" stop-color="#000" stop-opacity="${.32 * P.k}"/></linearGradient>
        <radialGradient id="${id}sp"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}ao"><stop offset=".72" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#8fb2cf"/><stop offset=".3" stop-color="#3d566e"/><stop offset=".62" stop-color="#1c2936"/><stop offset="1" stop-color="#0d141c"/></linearGradient>
        <radialGradient id="${id}sh"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".6" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <pattern id="${id}cf" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#15171a"/><path d="M0 0 L2 2 M2 2 L4 0 M0 4 L2 2 M2 2 L4 4" stroke="#2b2e33" stroke-width=".8"/></pattern></defs>
      ${state && !state.drive ? `<g transform="translate(0 ${2 * ground}) scale(1 -1)"><g mask="url(#${id}fm)"><path d="${T.body}" transform="translate(0 ${-lift})" fill="${mix(col, -0.12)}"/>${wh.map(w => `<circle cx="${w.x}" cy="${w.y.toFixed(1)}" r="${w.R.toFixed(1)}" fill="#1b1d21"/><circle cx="${w.x}" cy="${w.y.toFixed(1)}" r="${(w.R * 0.66).toFixed(1)}" fill="#aeb6bf"/>`).join('')}</g></g>` : ''}
      <ellipse cx="${(wh[0].x + wh[1].x) / 2}" cy="${ground}" rx="${(wh[1].x - wh[0].x) / 2 + 110}" ry="10" fill="url(#${id}sh)"/>
      ${wh.map(w => `<ellipse cx="${w.x}" cy="${ground}" rx="${(w.R * 1.2).toFixed(1)}" ry="5" fill="#000" opacity=".4"/>`).join('')}
      ${H.open ? '' : wh.map((w, i) => {
        // Fjädring: syns i glappet mellan hjulhusets tak och däcket när bilen är höjd.
        const top = H.archY - A[i] - lift + 2, bot = w.y - w.R + 4, len = bot - top;
        if(len < 6) return '';
        const n = Math.max(3, Math.round(len / 7)), seg = len / n;
        const zig = Array.from({length: n + 1}, (_, k) => `${k ? 'L' : 'M'}${w.x + (k % 2 ? 9 : -9)} ${(top + k * seg).toFixed(1)}`).join(' ');
        return `<rect x="${w.x - 3.5}" y="${top}" width="7" height="${(len + w.R * 0.6).toFixed(1)}" rx="3" fill="#5b6470"/><path d="${zig}" stroke="#f2a52e" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; }).join('')}
      ${neonOn ? (() => { const x0 = T.wheels[0][0], x1 = T.wheels[1][0], top = bottom - lift, mid = (x0 + x1) / 2;
        return `<defs><linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NE.col}" stop-opacity=".7"/><stop offset="1" stop-color="${NE.col}" stop-opacity=".15"/></linearGradient>
          <radialGradient id="${id}m"><stop offset="0" stop-color="${NE.col}" stop-opacity=".85"/><stop offset=".55" stop-color="${NE.col}" stop-opacity=".35"/><stop offset="1" stop-color="${NE.col}" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="${mid}" cy="${ground}" rx="${(x1 - x0) / 2 + 80}" ry="16" fill="url(#${id}m)"/>
          <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${Math.max(4, ground - top)}" fill="url(#${id}n)"/>`; })() : ''}${beam}${fogF ? `<path d="M${FG.f[0] - 4} ${FG.f[1] - lift - 4} L${FG.f[0] + 70} ${FG.f[1] - lift + 4} L${FG.f[0] + 70} ${FG.f[1] - lift + 34} L${FG.f[0] - 4} ${FG.f[1] - lift + 4} Z" fill="url(#${id}b)"/>` : ''}
      <g class="bg-shake"><g transform="translate(0 ${-lift})">
        ${tdy ? '' : wingSvg}
        ${SPX.behind ? SPX.behind(c, P, col, id) : ''}
        ${neonOn ? `<path d="M${T.wheels[0][0] + 10} ${bottom - 2} L${T.wheels[1][0] - 10} ${bottom - 2}" stroke="${NE.col}" stroke-width="6" stroke-linecap="round"/><path d="M${T.wheels[0][0] + 10} ${bottom - 2} L${T.wheels[1][0] - 10} ${bottom - 2}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>` : ''}
        ${H.under ? H.under(P, col, id) : ''}
        <g${cab ? ` clip-path="url(#${id}cab)"` : ''}>
        <g clip-path="url(#${id}a)">${H.open ? '' : T.wheels.map(([x], i) => `<circle cx="${x}" cy="${H.archY}" r="${A[i]}" fill="#0c0d10"/><rect x="${x - A[i]}" y="${H.archY}" width="${2 * A[i]}" height="20" fill="#0c0d10"/><circle cx="${x}" cy="${H.archY - 1}" r="${A[i] - 4}" fill="#1b1d22"/>`).join('')}</g>
        <path d="${T.body}" fill="url(#${id}p)"/>
        <g clip-path="url(#${id})">
          ${SPX.paint ? SPX.paint(c, P, col, id) : ''}
          ${LIVERIES[c.livery].svg(T)}${c.livery !== 'ingen' ? `<rect x="0" y="100" width="520" height="140" fill="url(#${id}gl)"/>` : ''}
          <rect x="0" y="100" width="520" height="140" fill="url(#${id}sd)"/>
          <path d="M20 ${(G0 + (G1 - G0) * 0.13).toFixed(1)} Q150 ${(G0 + (G1 - G0) * 0.08).toFixed(1)} 260 ${(G0 + (G1 - G0) * 0.15).toFixed(1)} T490 ${(G0 + (G1 - G0) * 0.16).toFixed(1)} L490 ${(G0 + (G1 - G0) * 0.5).toFixed(1)} L20 ${(G0 + (G1 - G0) * 0.5).toFixed(1)} Z" fill="url(#${id}ev)"/>
          <path d="M20 ${(G0 + (G1 - G0) * 0.56).toFixed(1)} Q90 ${(G0 + (G1 - G0) * 0.5).toFixed(1)} 150 ${(G0 + (G1 - G0) * 0.56).toFixed(1)} T270 ${(G0 + (G1 - G0) * 0.55).toFixed(1)} T390 ${(G0 + (G1 - G0) * 0.56).toFixed(1)} T500 ${(G0 + (G1 - G0) * 0.55).toFixed(1)} L500 ${(G0 + (G1 - G0) * 0.66).toFixed(1)} Q260 ${(G0 + (G1 - G0) * 0.72).toFixed(1)} 20 ${(G0 + (G1 - G0) * 0.66).toFixed(1)} Z" fill="#000" opacity="${(0.13 * P.k).toFixed(3)}"/>
          <path d="${T.body}" fill="none" stroke="url(#${id}rm)" stroke-width="4.5"/>
          ${H.paint(P, col, id)}
          ${H.open ? '' : T.wheels.map(([x], i) => `<path d="M${x - A[i] - 1} ${H.archY} A${A[i] + 1} ${A[i] + 1} 0 0 1 ${x + A[i] + 1} ${H.archY}" stroke="${P.hi}" stroke-width="1.3" fill="none" opacity=".65"/>`).join('')}
          ${H.open ? '' : T.wheels.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 17}" fill="url(#${id}ao)"/>`).join('')}
          ${H.carbon(id, col)}
          ${mudSvg(type, c)}
        </g>
        ${hqPipes(E, T.exhaust[0], T.exhaust[1])}
        <path d="${T.body}" fill="none" stroke="${P.xd}" stroke-width="1.1" stroke-linejoin="round"/>
        ${H.seams(P)}
        ${H.glass === null ? '' : `<path d="${T.win}" fill="url(#${id}g)" stroke="#0b0d10" stroke-width="3" stroke-linejoin="round"/>
        <g clip-path="url(#${id}w)">${SPX.inside ? SPX.inside(c, P, col, id) : ''}${CREW(type, state && state.drive)}${H.glass}</g>
        <path d="${T.win}" fill="none" stroke="#6b7580" stroke-width=".9" stroke-linejoin="round" opacity=".8"/>`}
        </g>
        ${H.mirror ? H.mirror(P, col) : ''}${H.extra ? H.extra(P, col, id) : ''}
        ${SPX.over ? SPX.over(c, P, col, id, sx) : ''}${tdy ? wingSvg : ''}
        <g transform="translate(${T.hood[0]} ${T.hood[1] + tdy})">${HOODS[c.hood].svg(col)}</g>
        <g transform="translate(${T.roof[0] + rdx} ${T.roof[1] + rdy})" class="bg-roof">${ROOFS[c.roof].svg()}</g>
        <g transform="translate(${T.head[0]} ${T.head[1]})${H.headT ? ' ' + H.headT : ''}">${hqHead(c.head, on, P.xd, id, H.housing)}${on ? `<ellipse cx="-10" cy="-2" rx="${high ? 52 : 38}" ry="${high ? 30 : 22}" fill="url(#${id}h)" style="mix-blend-mode:screen"/>` : ''}
          <rect class="bg-ind" x="-14" y="5.5" width="11" height="3" rx="1.5" fill="#9a6a20" stroke="#3a2a0a" stroke-width=".8"/><ellipse class="bg-indg" cx="-8" cy="7" rx="20" ry="12" fill="url(#${id}i)" opacity="0"/></g>
        <g transform="translate(${H.badge[0]} ${H.badge[1]}) scale(.7)">${engineBadge(c.engine)}</g>
        <g transform="translate(${T.tail[0]} ${T.tail[1]})${H.tailT ? ' ' + H.tailT : ''}">${hqTail(c.tail, on)}${on ? `<ellipse cx="8" cy="1" rx="30" ry="16" fill="url(#${id}t)" style="mix-blend-mode:screen"/>` : ''}
          <rect class="bg-ind" x="1" y="9" width="10" height="3" rx="1.5" fill="#9a6a20" stroke="#3a2a0a" stroke-width=".8"/><ellipse class="bg-indg" cx="5" cy="10.5" rx="20" ry="12" fill="url(#${id}i)" opacity="0"/>
          <rect class="bg-rev" x="1" y="14" width="10" height="3" rx="1.5" fill="#cfd3d8" stroke="#555" stroke-width=".8"/><ellipse class="bg-revg" cx="3" cy="15.5" rx="24" ry="12" fill="url(#${id}h)" opacity="0" style="mix-blend-mode:screen"/></g>
        <g transform="translate(${FG.f[0]} ${FG.f[1]})"><rect x="-11" y="-3" width="10" height="6" rx="3" fill="#1a1d22" stroke="#0b0d10" stroke-width="1"/><ellipse cx="-4" cy="0" rx="2.4" ry="2.4" fill="${fogF ? '#fffbe0' : '#9a9584'}"/>${fogF ? `<ellipse cx="0" cy="0" rx="20" ry="11" fill="url(#${id}h)" style="mix-blend-mode:screen"/>` : ''}</g>
        <g transform="translate(${FG.r[0]} ${FG.r[1]})"><rect x="0" y="-2.5" width="10" height="5" rx="2" fill="${fogR ? '#ff2a1a' : '#6a1e1a'}" stroke="#3a0d0a" stroke-width="1"/>${fogR ? `<ellipse cx="2" cy="0" rx="24" ry="13" fill="url(#${id}t)" style="mix-blend-mode:screen"/><ellipse cx="2" cy="0" rx="12" ry="7" fill="#ff5a3a" opacity=".55" style="mix-blend-mode:screen"/>` : ''}</g>
      </g></g>
      ${(SPX.wheels ? SPX.wheels(c) : []).map(([x, y, R], i) => extraWheel(x, y, R, c.wheels, id + 'x' + i)).join('')}
      ${wh.map((w, i) => { const t = `translate(${w.x} ${w.y.toFixed(1)})`, p = wheelParts[i];
        return `<g class="bg-wh" data-t="${t}" transform="${t}">${p.back}</g><g transform="${t}">${p.cal}</g><g class="bg-wh" data-t="${t}" transform="${t}">${p.front}</g><g transform="${t}">${p.glare}</g>`; }).join('')}
      <g class="bg-smoke"></g>
    </svg>`;
  }
  // Hela bilen som SVG. state: {lights}. Höjd lyfter karossen; hjulstorlek ändrar hjulen men de står kvar på marken.
  function carSvg(type, c, state, view){
    if(TYPES[type].hq) return hqCarSvg(type, c, state, view);
    const T = TYPES[type], id = 'bgc' + (uid++), mode = state && state.lights || 'av', on = mode !== 'av', high = mode === 'hel';
    const fogF = !!(state && state.fogF), fogR = !!(state && state.fogR), FG = FOG[type];
    // Neon: i miniatyrer (utan state) visas det tänt så att man ser färgen.
    const NE = NEONS[c.neon || 'ingen'], neonOn = !!NE.col && (state ? !!state.neon : true);
    const lift = (c.height || 0) * HEIGHT.step, ws = 1 + (c.wsize || 0) * WSIZE.step;
    const W = WHEELS[c.wheels], grow = W.grow || 0, E = ENGINES[c.engine];
    const ground = T.wheels[0][1] + T.wheels[0][2] + grow;
    const wh = T.wheels.map(([x, y, r]) => { const R = (r + grow) * ws; return {x, y: y + r + grow - R, R}; });
    const pipes = E.pipes ? Array.from({length: E.pipes}, (_, i) => {
      const y = T.exhaust[1] - 4 - (i % 2) * 6 - Math.floor(i / 2) * 0;
      const x = T.exhaust[0] - 12 - Math.floor(i / 2) * 0;
      return `<rect x="${x}" y="${y - (E.big ? 3 : 0)}" width="${E.big ? 18 : 14}" height="${E.big ? 9 : 5}" rx="2" fill="#8a929c" stroke="#222" stroke-width="1.5"/>`;
    }).join('') : '';
    // Halvljus: kortare kägla riktad nedåt. Helljus: längre, bredare och starkare kägla.
    const hy = T.head[1] - lift;
    const beam = !on ? '' : high
      ? `<path d="M${T.head[0] - 6} ${hy - 10} L560 ${hy - 48} L560 ${hy + 56} L${T.head[0] - 6} ${hy + 10} Z" fill="url(#${id}b)"/><path d="M${T.head[0] - 6} ${hy - 6} L560 ${hy - 24} L560 ${hy + 30} L${T.head[0] - 6} ${hy + 6} Z" fill="url(#${id}b)"/>`
      : `<path d="M${T.head[0] - 6} ${hy - 4} L520 ${hy + 2} L520 ${hy + 46} L${T.head[0] - 6} ${hy + 8} Z" fill="url(#${id}b)"/>`;
    return `<svg viewBox="${view || '0 -30 500 290'}" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="${T.body}"/></clipPath><clipPath id="${id}w"><path d="${T.win}"/></clipPath>
        <linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#fff6b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></linearGradient>
        <radialGradient id="${id}h"><stop offset="0" stop-color="#fffbe0" stop-opacity="1"/><stop offset=".45" stop-color="#fff3a0" stop-opacity=".7"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}t"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset=".5" stop-color="#ff3020" stop-opacity=".45"/><stop offset="1" stop-color="#ff3020" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}i"><stop offset="0" stop-color="#ffc040" stop-opacity="1"/><stop offset=".5" stop-color="#ff9a10" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a10" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".06"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
        <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7a96"/><stop offset=".45" stop-color="#2c3d52"/><stop offset="1" stop-color="#1b2633"/></linearGradient></defs>
      <ellipse cx="260" cy="${ground - 2}" rx="230" ry="9" fill="rgba(0,0,0,.18)"/>
      ${wh.map(w => {
        // Fjädring: syns bara i glappet mellan karossens underkant och hjulets ovankant.
        const top = BOTTOM[type] - lift - 2, bot = w.y - w.R + 4, len = bot - top;
        if(len < 6) return '';
        const n = Math.max(3, Math.round(len / 7)), seg = len / n;
        const zig = Array.from({length: n + 1}, (_, i) => `${i ? 'L' : 'M'}${w.x + (i % 2 ? 11 : -11)} ${(top + i * seg).toFixed(1)}`).join(' ');
        return `<rect x="${w.x - 4}" y="${top}" width="8" height="${(len + w.R * 0.6).toFixed(1)}" rx="3" fill="#5b6470"/><path d="${zig}" stroke="#f2a52e" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; }).join('')}
      ${neonOn ? (() => { const x0 = T.wheels[0][0], x1 = T.wheels[1][0], top = BOTTOM[type] - lift, mid = (x0 + x1) / 2;
        return `<defs><linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NE.col}" stop-opacity=".7"/><stop offset="1" stop-color="${NE.col}" stop-opacity=".15"/></linearGradient>
          <radialGradient id="${id}m"><stop offset="0" stop-color="${NE.col}" stop-opacity=".85"/><stop offset=".55" stop-color="${NE.col}" stop-opacity=".35"/><stop offset="1" stop-color="${NE.col}" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="${mid}" cy="${ground}" rx="${(x1 - x0) / 2 + 80}" ry="16" fill="url(#${id}m)"/>
          <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${Math.max(4, ground - top)}" fill="url(#${id}n)"/>`; })() : ''}${beam}${fogF ? `<path d="M${FG.f[0] - 4} ${FG.f[1] - lift - 4} L${FG.f[0] + 70} ${FG.f[1] - lift + 4} L${FG.f[0] + 70} ${FG.f[1] - lift + 34} L${FG.f[0] - 4} ${FG.f[1] - lift + 4} Z" fill="url(#${id}b)"/>` : ''}
      <g class="bg-shake"><g transform="translate(0 ${-lift})">
        <g transform="translate(${T.wing[0]} ${T.wing[1]})">${WINGS[c.wing].svg(c.color)}</g>
        ${pipes}${T.under ? T.under(c.color) : ''}${neonOn ? `<path d="M${T.wheels[0][0] + 10} ${BOTTOM[type] - 2} L${T.wheels[1][0] - 10} ${BOTTOM[type] - 2}" stroke="${NE.col}" stroke-width="6" stroke-linecap="round"/><path d="M${T.wheels[0][0] + 10} ${BOTTOM[type] - 2} L${T.wheels[1][0] - 10} ${BOTTOM[type] - 2}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>` : ''}
        <path d="${T.body}" fill="${c.color}" stroke="#222" stroke-width="4" stroke-linejoin="round"/>
        <g clip-path="url(#${id})">${LIVERIES[c.livery].svg(T)}${T.shade ? `<rect x="0" y="40" width="500" height="170" fill="url(#${id}s)"/>` : ''}${T.detail ? T.detail(c.color) : ''}</g>
        <path d="${T.body}" fill="none" stroke="#222" stroke-width="4" stroke-linejoin="round"/>
        ${T.glass ? `<path d="${T.win}" fill="url(#${id}g)" stroke="#222" stroke-width="6" stroke-linejoin="round"/><path d="${T.win}" fill="none" stroke="#d9dde3" stroke-width="2.5" stroke-linejoin="round"/>
          <g clip-path="url(#${id}w)"><path d="${GLARE}" fill="#fff" opacity=".18"/></g>`
          : `<path d="${T.win}" fill="#bfe6ff" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`}
        ${T.winLine ? `<path d="${T.winLine}" stroke="#222" stroke-width="${T.glass ? 7 : 3}"/>` : ''}${typeof T.extra === 'function' ? T.extra(c.color) : (T.extra || '')}${T.mirror ? `<path transform="translate(${T.mirror[0]} ${T.mirror[1]})" d="M-4 0 Q8 -12 24 -8 L24 4 Q8 8 -4 0 Z" fill="${c.color}" stroke="#222" stroke-width="2" stroke-linejoin="round"/>` : ''}
        <path d="${T.door}" stroke="#222" stroke-width="2.5" fill="none" opacity=".7"/>
        <g transform="translate(${T.hood[0]} ${T.hood[1]})">${HOODS[c.hood].svg(c.color)}</g>
        <g transform="translate(${T.roof[0]} ${T.roof[1]})" class="bg-roof">${ROOFS[c.roof].svg()}</g>
        <g transform="translate(${T.head[0]} ${T.head[1]})">${HEADS[c.head].svg(on)}${on ? `<ellipse cx="-12" cy="0" rx="${high ? 52 : 38}" ry="${high ? 32 : 24}" fill="url(#${id}h)" style="mix-blend-mode:screen"/>` : ''}
          <rect class="bg-ind" x="-12" y="11" width="13" height="7" rx="3" fill="#9a6a20" stroke="#222" stroke-width="1.5"/><ellipse class="bg-indg" cx="-5" cy="14" rx="22" ry="15" fill="url(#${id}i)" opacity="0"/></g>
        <g transform="translate(${T.wheels[0][0] + 52} ${T.mid - 14})">${engineBadge(c.engine)}</g>
        <g transform="translate(${T.tail[0]} ${T.tail[1]})">${TAILS[c.tail].svg(on)}${on ? `<ellipse cx="12" cy="0" rx="34" ry="22" fill="url(#${id}t)" style="mix-blend-mode:screen"/>` : ''}
          <rect class="bg-ind" x="0" y="11" width="13" height="7" rx="3" fill="#9a6a20" stroke="#222" stroke-width="1.5"/><ellipse class="bg-indg" cx="6" cy="14" rx="22" ry="15" fill="url(#${id}i)" opacity="0"/>
          <rect class="bg-rev" x="0" y="20" width="13" height="6" rx="2.5" fill="#cfd3d8" stroke="#222" stroke-width="1.5"/><ellipse class="bg-revg" cx="2" cy="23" rx="26" ry="14" fill="url(#${id}h)" opacity="0" style="mix-blend-mode:screen"/></g>
        <g transform="translate(${FG.f[0]} ${FG.f[1]})"><rect x="-13" y="-4" width="12" height="8" rx="4" fill="#2a2e35" stroke="#222" stroke-width="1.5"/><ellipse cx="-3" cy="0" rx="2.5" ry="3.2" fill="${fogF ? '#fffbe0' : '#b9b39a'}"/>${fogF ? `<ellipse cx="0" cy="0" rx="20" ry="11" fill="url(#${id}h)" style="mix-blend-mode:screen"/>` : ''}</g>
        <g transform="translate(${FG.r[0]} ${FG.r[1]})"><rect x="0" y="-3.5" width="11" height="7" rx="2.5" fill="${fogR ? '#ff2a1a' : '#7a2420'}" stroke="#222" stroke-width="1.5"/>${fogR ? `<ellipse cx="2" cy="0" rx="24" ry="13" fill="url(#${id}t)" style="mix-blend-mode:screen"/><ellipse cx="2" cy="0" rx="12" ry="7" fill="#ff5a3a" opacity=".55" style="mix-blend-mode:screen"/>` : ''}</g>
        <g clip-path="url(#${id})">${T.noArch ? '' : wh.map(w => `<circle cx="${w.x}" cy="${(w.y + lift).toFixed(1)}" r="${(w.R + 5).toFixed(1)}" fill="#2a2a2a"/>`).join('')}</g>
      </g></g>
      ${wh.map(w => `<g class="bg-wh" data-t="translate(${w.x} ${w.y.toFixed(1)})" transform="translate(${w.x} ${w.y.toFixed(1)})">${W.svg(w.R)}</g>`).join('')}
      <g class="bg-smoke"></g>
    </svg>`;
  }

  // ---------- Motorljud ----------
  // Varje motor får korta slingor som räknas fram cylinder för cylinder: tändföljd, avgaspulser, rörens resonans, insug
  // och mekaniskt slammer. Slingorna görs för fem varvtal, med gas och utan gas. De spelas samtidigt i takt och tonas över.
  const MOTORLJUD = (() => {
    const SR = 32000;
    // vinkel = tändning för varje cylinder (grader av 720), bank = vilket avgasrör den går till
    const V8 = [0, 1, 1, 0, 1, 0, 0, 1]; // tvärplansaxel: ojämn takt i varje rör ger mullret
    const jamn = (n, b) => Array.from({length: n}, (_, i) => [i * 720 / n, b(i)]);
    // gren = olika långa grenrör (s), olik = hur olika cylindrarna slår, gung = gungande tomgång (vassa kammar), bank = styrka på andra röret
    const M = {
      v6:     {eld: jamn(6, i => i % 2), ror: [.0052, .0056], g: .50, dampa: [1500, 5200], pulsG: [.00022, .0013], puls: [.0004, .0029], topp: [[118, 8, 1.1], [340, 4, 1.2], [1250, 5, 1.2]], insug: .85, insugF: 520, brus: .11, mek: .035, matt: 1.8, olik: .24, gung: .10, bank: .52, gren: .0006},
      v8:     {eld: jamn(8, i => V8[i]), ror: [.0098, .0106], g: 0.42, dampa: [2500, 1900], pulsG: [.0004, .0027], puls: [0.0002, 0.00317], topp: [[78, 8.13, 1], [170, 4.44, 1.2], [1100, 8.93, 1]], insug: .35, insugF: 260, brus: 0.2, mek: 0.104, matt: 2.0, olik: .38, gung: .55, bank: .26, gren: .0035},
      v12:    {eld: jamn(12, i => i % 2), ror: [.0034, .0036], g: 0.664, dampa: [420, 8200], pulsG: [.00016, .00075], puls: [.0011, .0026], topp: [[190, -1.65, 1], [1050, 0.317, 1.1], [2700, 7, 1.1]], insug: .60, insugF: 760, brus: .11, mek: 0.01, matt: 1.7, olik: .22, gung: .05, bank: .72, gren: .0002},
      diesel: {eld: jamn(6, i => i % 2), ror: [.0125, .0118], g: 0.42, dampa: [632, 1300], pulsG: [.0006, .0036], puls: [0.0008, 0.00142], topp: [[70, 12, 1], [145, -0.0785, 1.2], [1300, -0.695, 1]], insug: .2, insugF: 200, brus: 0.2, mek: 0.023, knack: 0.596, matt: 1.4, olik: .14, gung: .08, bank: .45, gren: .0012}
    };
    M.r6 = Object.assign({}, M.v6, {ror: [.0062, .0060], g: .44, dampa: [1700, 5600], topp: [[135, 9, 1], [430, 5, 1.2], [1500, 5, 1.2]], olik: .15, gung: .07, bank: .85, insug: .95, insugF: 640, gren: .0003});   // Rak sexa: jämn och metallisk
    M.mv8 = Object.assign({}, M.v8, {g: .34, dampa: [3300, 3000], pulsG: [.0004, .0032], topp: [[62, 9, 1], [150, 6, 1.2], [950, 8, 1]], brus: .27, gung: .85, matt: 2.7, gren: .0045});   // V8 med öppna rör, för monstertrucken
    const slump = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    // Andra ordningens filter
    const bi = (typ, f, q, db) => { const w = 2 * Math.PI * Math.min(f, SR * .45) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), A = Math.pow(10, (db || 0) / 40); let b0, b1, b2, a0, a1, a2; if(typ === 'lp'){ b1 = 1 - c; b0 = b2 = b1 / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; } else if(typ === 'hp'){ b1 = -(1 + c); b0 = b2 = -b1 / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; } else if(typ === 'bp'){ b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; } else { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * c; a2 = 1 - al / A; } b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return x => { const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
    // Kör ett filter två varv över slingan, så att slutet går ihop med början
    const runt = (x, f) => { const n = x.length, y = new Float32Array(n); for(let i = 0; i < n; i++) f(x[i]); for(let i = 0; i < n; i++) y[i] = f(x[i]); return y; };
    function slinga(typ, rpm, gas, sek, prov){
      const m = prov || M[typ], R = slump(rpm * 7 + gas * 131 + typ.length * 977), cs = SR * 120 / rpm, varv = Math.max(2, Math.round(sek * rpm / 120)), N = Math.round(cs * varv), k = N / (cs * varv) * cs, src = [new Float32Array(N), new Float32Array(N)], ins = new Float32Array(N), kn = new Float32Array(N), mek = new Float32Array(N), n = m.eld.length;
      const egen = m.eld.map(() => 1 + (R() - .5) * 2 * m.olik), olang = m.eld.map(() => R() * (m.gren || 0) * SR), lugn = Math.max(0, 1 - rpm / 2200), stark = gas ? 1 : .42 + .2 * lugn, gung = m.gung * lugn, [r0, d0] = gas ? m.pulsG : m.puls, ram = cs / n, dk = Math.min(d0, cs * .16 / SR) * SR, rk = r0 * SR * (gas ? .8 : 1.3), L = Math.min(N, Math.ceil(dk * 6));
      // Gungning: vissa arbetsvarv tänder svagare och motorn tappar och tar igen varv
      const puls = Array.from({length: varv}, (_, v) => 1 - gung * (.5 - .5 * Math.cos(v / varv * 6.2832 * Math.max(1, Math.round(varv / 3.3)))) * (.55 + .45 * R())), tid = [0]; puls.forEach((p, v) => tid.push(tid[v] + 1 / (.93 + .07 * p + (R() - .5) * .02 * lugn))); const tk = N / tid[varv];
      for(let v = 0; v < varv; v++) for(let c = 0; c < n; c++){ const t0 = (tid[v] + (tid[v + 1] - tid[v]) * m.eld[c][0] / 720) * tk + (R() - .5) * ram * (.012 + .05 * lugn), a = Math.max(.05, egen[c] * puls[v] * (1 + (R() - .5) * (.08 + (.25 + gung * .7) * lugn))) * stark, S = src[m.eld[c][1]], i0 = Math.round(t0 + N + olang[c]) % N, brus = m.brus * (gas ? 1.3 : .8); let lb = 0;
        // Avgaspuls: brant start, avtagande, med strömningsbrus ovanpå
        for(let i = 0; i < L; i++){ const p = (1 - Math.exp(-i / rk)) * Math.exp(-i / dk); lb += ((R() * 2 - 1) - lb) * .45; S[(i0 + i) % N] += a * p * (1 + lb * brus * 6); }
        // Insuget suger ett halvt arbetsvarv senare
        const i1 = Math.round(i0 + k * .5) % N, LI = Math.min(N, Math.round(ram * 1.4)); for(let i = 0; i < LI; i++) ins[(i1 + i) % N] -= a * Math.sin(Math.PI * i / LI) ** 2 * (1 + (R() - .5) * .5);
        // Ventiler och insprutning tickar
        for(let q = 0; q < 2; q++){ const j = Math.round(i0 + ram * (.3 + q * .37)), amp = .5 + R(); for(let i = 0; i < 60; i++) mek[(j + i) % N] += (R() * 2 - 1) * Math.exp(-i / 14) * amp; }
        if(m.knack){ const amp = (.55 + R() * .9) * (gas ? 1 : .85), f = [980, 1720, 2850].map(x => x * (1 + (R() - .5) * .08) * 6.2832 / SR); for(let i = 0; i < 260; i++) kn[(i0 + i) % N] += amp * (Math.sin(f[0] * i) * Math.exp(-i / 62) + .8 * Math.sin(f[1] * i) * Math.exp(-i / 40) + .55 * Math.sin(f[2] * i) * Math.exp(-i / 24)) * Math.min(1, i / 5); } }
      // Avgasrören: tryckvågen studsar i den öppna änden och kommer tillbaka omvänd
      const ut = new Float32Array(N); src.forEach((S, b) => { const d = Math.round(m.ror[b] * SR), y = new Float32Array(N); let lp = 0; for(let p = 0; p < 3; p++) for(let i = 0; i < N; i++){ const z = y[(i - d + N * 2) % N]; lp += (z - lp) * .42; y[i] = S[i] - m.g * lp; } for(let i = 0; i < N; i++) ut[i] += y[i] * (b ? m.bank : 1); });
      let y = runt(ut, bi('hp', 32, .7)); const fc = m.dampa[gas] * (.75 + .5 * Math.min(1, rpm / 5000)); m.topp.forEach(([f, db, q]) => { y = runt(y, bi('pk', f, q, db)); }); y = runt(runt(y, bi('lp', fc, .8)), bi('lp', fc * 1.7, .6));
      const mt = x => { let s = 0; for(let i = 0; i < N; i++) s += x[i] * x[i]; return Math.sqrt(s / N) || 1; }, z = (x, g) => { const q = g / mt(x); for(let i = 0; i < N; i++) y[i] += x[i] * q; };
      { const q = 1 / mt(y); for(let i = 0; i < N; i++) y[i] *= q; }
      z(runt(runt(ins, bi('hp', 60, .7)), bi('bp', m.insugF * (.8 + rpm / 9000), 1.1)), m.insug * (gas ? 1 : .35)); z(runt(mek, bi('bp', 3600, .9)), m.mek * (gas ? .7 : 1)); if(m.knack) z(runt(kn, bi('hp', 500, .7)), m.knack * (gas ? .85 : .7));
      // Mjuk mättnad som i en ljuddämpare som får slita, och jämn styrka
      const drv = gas ? m.matt : 1.05; for(let i = 0; i < N; i++) y[i] = Math.tanh(y[i] * drv * .55); const w = runt(y, bi('hp', 30, .7)), q = .2 / mt(w); for(let i = 0; i < N; i++) w[i] *= q; return w; }
    const PUNKT = (E) => { const a = E.idle * .97, b = E.max * .97; return [0, 1, 2, 3, 4].map(i => a * Math.pow(b / a, i / 4)); };
    const minne = {};
    // Slingorna räknas fram en i taget, så att spelet inte stannar. Tomgången kommer först.
    function ladda(a, typ, E, klar){ const c = minne[typ] || (minne[typ] = {b: [], rpm: PUNKT(E), vant: []}); if(c.b.length === 10){ klar(c); return; } c.vant.push(klar); if(c.vant.length > 1) return; let i = 0; const steg = () => { const p = i >> 1, g = i & 1, d = slinga(typ, c.rpm[p], g, p ? .8 : 3.2), b = a.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); c.b[i++] = b; if(i < 10) setTimeout(steg, 0); else c.vant.splice(0).forEach(f => f(c)); }; steg(); }
    return {slinga, ladda, M, SR, PUNKT}; })();
  // ---------- Bilar i 3D ----------
  // Sportbilen ritas i 3D av spel/lib/bil3d.js (three.js). Kan enheten inte visa 3D används den gamla teckningen.
  const tre = type => !!(window.BIL3D && BIL3D.kan(type));
  const M3 = 89.1;   // enheter i den gamla teckningen per meter i 3D, så att väg, tvätt och bakgrund passar båda
  // Bakhjulets plats i modellen, och var lampor, dimljus, taklampa och avgasrör sitter (meter)
  const DATA3 = {sport: {bh: 1.33, head: [2.1, .57], roof: [-.12, 1.16], ff: [2.3, .27], fr: [-2.3, .33], av: [-2.42, .43]}, suv: {bh: 1.40, head: [2.42, .86], roof: [.05, 1.86], ff: [2.42, .50], fr: [-2.3, .50], av: [-2.35, .36]},
    lastbil: {bh: 1.50, head: [2.46, .95], roof: [.20, 1.86], ff: [2.46, .60], fr: [-2.4, .60], av: [-2.6, .40]},
    formel: {bh: 1.684, head: [2.62, .34], roof: [-.70, 1.0], ff: [2.74, .12], fr: [-2.3, .27], av: [-2.22, .48]},
    monster: {bh: 1.50, head: [2.5, 1.08], roof: [.20, 1.86], ff: [2.40, .62], fr: [-2.4, .62], av: [-2.45, .52]},
    tuner: {bh: 1.33, head: [2.34, .61], roof: [-.22, 1.32], ff: [2.34, .30], fr: [-2.3, .375], av: [-2.42, .335]},
    brandbil: {bh: 1.45, head: [2.80, .76], roof: [2.18, 2.06], ff: [2.86, .46], fr: [-2.75, 1.70], av: [-2.80, .36]},
    buss: {bh: 1.336, head: [2.80, .75], roof: [1.52, 2.2], ff: [2.76, .50], fr: [-2.3, .52], av: [-2.42, .36]}};
  const mark3 = type => TYPES[type].wheels[0][1] + TYPES[type].wheels[0][2], x3 = (type, m) => TYPES[type].wheels[0][0] + (m + DATA3[type].bh) * M3, y3 = (type, m) => mark3(type) - m * M3;
  const smuts3 = type => dirtSpots(type).map(p => [(p.x - TYPES[type].wheels[0][0]) / M3 - DATA3[type].bh, (mark3(type) - p.y) / M3, p.r / M3 * 1.5]);
  const mini3 = (type, c, vy, lys) => BIL3D.miniatyr(type, c, vy, lys, smuts3(type));
  const satt3 = (b, type, c, vy, lys, view) => { if(tre(type)) b.prepend(mini3(type, c, vy, lys)); else b.insertAdjacentHTML('afterbegin', carSvg(type, c, lys ? {lights: lys} : null, view)); };

  function start(root, opts){
    opts = opts || {};
    // Stor nivå får växelväljaren P R N D i körläget; liten nivå kör automatiskt (bromsen backar).
    const level = opts.level === 'big' ? 'big' : 'small', SHIFT = level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let st = null;
    try{ st = JSON.parse(store.get('bil') || 'null'); }catch(e){}
    if(!st || !st.cars) st = {type: null, cars: {}};
    if(!Array.isArray(st.garage)) st.garage = [];
    if(typeof st.slot !== 'number' || !st.garage[st.slot]) st.slot = null;
    const fixLamps = (t, car) => { if(!LAMPS[t].head.includes(car.head)) car.head = LAMPS[t].head[0]; if(!LAMPS[t].tail.includes(car.tail)) car.tail = LAMPS[t].tail[0]; return car; };
    Object.keys(TYPES).forEach(t => { st.cars[t] = fixLamps(t, Object.assign({}, STD, DEFAULTS[t], SPECIAL[t] ? SPECIAL[t].defaults : {}, st.cars[t] || {})); });
    // Garaget: upp till sex sparade bilar. En bil som hämtats från garaget hålls i synk med sin plats.
    const GARAGE_MAX = 6;
    // syncSlot: efter ↺ Grundbil uppdateras garageplatsen först när man trycker Klar!.
    let syncSlot = true;
    const save = () => {
      if(syncSlot && st.slot !== null && st.garage[st.slot] && st.garage[st.slot].type === st.type) st.garage[st.slot].car = JSON.parse(JSON.stringify(st.cars[st.type]));
      try{ store.set('bil', JSON.stringify(st)); }catch(e){}
    };

    if(!document.getElementById('bg-css')){
      const s = document.createElement('style'); s.id = 'bg-css'; s.textContent = CSS; document.head.append(s);
    }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'bg';
    root.append(el);

    // ---------- Ljud ----------
    let ac = null, master = null;
    function ctx(){
      if(!opts.sound) return null;
      try{
        if(!ac){ ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createDynamicsCompressor(); master.connect(ac.destination); }
        if(ac.state === 'suspended') ac.resume();
        return ac;
      }catch(e){ return null; }
    }
    function blip(freqs, vol){
      const a = ctx(); if(!a) return;
      freqs.forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * 0.08;
        o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g).connect(master); o.start(t); o.stop(t + 0.22);
      });
    }
    function say(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE'; u.rate = 0.95;
        const v = (window.HLK_ROST ? HLK_ROST.voice() : speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').startsWith('sv'))); if(v) u.voice = v;
        speechSynthesis.speak(u);
      }catch(e){}
    }

    // Motorljud: fem varvtal × med och utan gas ur MOTORLJUD spelas i takt och tonas över. Se MOTORLJUD ovan.
    let eng = null;
    const brusBuf = a => { if(!a.__brus){ const b = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; a.__brus = b; } return a.__brus; };
    // Kort brusljud genom ett filter: startmotor, avgasknallar, turbons pys, luckor
    function brus(a, t, len, typ, f, q, vol, f2){ const s = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); s.buffer = brusBuf(a); l.type = typ; l.Q.value = q; l.frequency.setValueAtTime(f, t); if(f2) l.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.012, len * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(l).connect(g).connect(master); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02); }
    function engineOn(E){
      const a = ctx(); if(!a) return;
      const typ = Object.keys(ENGINES).find(k => ENGINES[k] === E), t = a.currentTime, out = a.createGain(); out.gain.value = 0.0001; out.connect(master);
      const e = eng = {a, typ, out, noder: [], last: 0, k0: 0, turbo: 0, gasF: 0, tand: t + (E.cyl ? 0.8 : 0)};
      if(!E.cyl){
        // Elmotorn: toner från rotorn och kuggväxeln, ett svagt surr från elektroniken och en mjuk startton
        e.osc = [[2, 'triangle', 0.5], [8, 'sine', 0.55], [12.08, 'sine', 0.30], [24, 'sine', 0.16], [47.9, 'sine', 0.05]].map(([o, w, v]) => { const x = a.createOscillator(), g = a.createGain(); x.type = w; x.frequency.value = 20; g.gain.value = v; x.connect(g).connect(out); x.start(); e.noder.push(x); return {x, g, o, v}; });
        const c = a.createOscillator(), cg = a.createGain(); c.type = 'triangle'; c.frequency.value = 2480; cg.gain.value = 0.035; c.connect(cg).connect(out); c.start(); e.noder.push(c); e.vaxelrikt = cg;
        [[392, 0], [587, 0.13], [784, 0.26]].forEach(([f, d]) => { const x = a.createOscillator(), g = a.createGain(); x.type = 'sine'; x.frequency.value = f; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.06, t + d + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.7); x.connect(g).connect(master); x.start(t + d); x.stop(t + d + 0.75); });
        return;
      }
      // Startmotorn drar runt motorn: kugghjulsvin som tyngs ned vid varje kompression
      { const x = a.createOscillator(), y = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), f = a.createBiquadFilter(), g = a.createGain(), tung = typ === 'diesel' || typ === 'v8' ? 0.8 : 1; x.type = 'sawtooth'; y.type = 'square'; x.frequency.setValueAtTime(95 * tung, t); x.frequency.linearRampToValueAtTime(128 * tung, t + 0.8); y.frequency.setValueAtTime(610 * tung, t); y.frequency.linearRampToValueAtTime(760 * tung, t + 0.8); l.type = 'sine'; l.frequency.value = 8.5 * tung; lg.gain.value = 0.045; f.type = 'lowpass'; f.frequency.value = 1500; const yg = a.createGain(); yg.gain.value = 0.22; x.connect(f); y.connect(yg).connect(f); f.connect(g).connect(master); l.connect(lg).connect(g.gain); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.075, t + 0.04); g.gain.setValueAtTime(0.075, t + 0.74); g.gain.linearRampToValueAtTime(0, t + 0.86); lg.gain.setValueAtTime(0.045, t + 0.70); lg.gain.linearRampToValueAtTime(0, t + 0.84); [x, y, l].forEach(o => { o.start(t); o.stop(t + 0.9); }); brus(a, t, 0.03, 'bandpass', 1800, 1, 0.12); }
      if(typ === 'diesel' || typ === 'r6'){ const x = a.createOscillator(), g = a.createGain(); x.type = 'sine'; x.frequency.value = 1500; g.gain.value = 0; x.connect(g).connect(out); x.start(); e.noder.push(x); e.vin = {x, g}; }
      MOTORLJUD.ladda(a, typ === 'v8' && st.type === 'monster' ? 'mv8' : typ, E, c => { if(eng !== e) return; const t0 = a.currentTime + 0.03; e.rpm = c.rpm; e.lager = c.b.map((b, i) => { const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.playbackRate.value = E.idle / c.rpm[i >> 1]; s.connect(g).connect(out); s.start(t0); e.noder.push(s); return {s, g, p: i >> 1, gas: i & 1, bas: c.rpm[i >> 1]}; }); });
    }
    // calm (0–1) växer när motorn gått på tomgång en stund, och gör tomgången tystare. gas = pedalen är nere.
    function engineSet(E, rpm, calm, gas, dt){
      if(!eng) return; const e = eng, a = e.a, t = a.currentTime, k = E.max ? rpm / E.max : 0, lugn = 1 - 0.45 * (calm || 0); dt = dt || 0.016;
      if(!E.cyl){ const f = rpm / 60; e.osc.forEach(o => { o.x.frequency.setTargetAtTime(Math.max(12, f * o.o), t, 0.04); }); e.vaxelrikt.gain.setTargetAtTime(k > 0.01 ? 0.035 * (1 - k * 0.7) : 0.012, t, 0.08); e.out.gain.setTargetAtTime((0.015 + k * 0.085) * (gas ? 1.35 : 0.8), t, 0.06); return; }
      if(!e.lager) return;
      e.gasF += ((gas ? 1 : 0) - e.gasF) * Math.min(1, dt * (gas ? 14 : 9));
      // Levande tomgång: varvtalet vandrar lite, mest hos V8:an
      const r = Math.max(120, rpm * (1 + (1 - Math.min(1, k * 4)) * (e.typ === 'v8' ? 0.022 : 0.009) * (Math.sin(t * 5.1) + 0.6 * Math.sin(t * 8.7 + 1)))), P = e.rpm; let i = 0; while(i < 3 && r > P[i + 1]) i++; const x = Math.max(0, Math.min(1, Math.log(r / P[i]) / Math.log(P[i + 1] / P[i])));
      e.lager.forEach(l => { l.s.playbackRate.setTargetAtTime(r / l.bas, t, 0.018); const w = l.p === i ? Math.cos(x * 1.5708) : l.p === i + 1 ? Math.sin(x * 1.5708) : 0, v = w * (l.gas ? Math.sin(e.gasF * 1.5708) : Math.cos(e.gasF * 1.5708)); l.g.gain.setTargetAtTime(v, t, 0.03); });
      const tom = {v6: 0.19, v8: 0.26, v12: 0.19, diesel: 0.21, r6: 0.20}[e.typ], topp = {v6: 0.80, v8: 0.92, v12: 0.74, diesel: 0.80, r6: 0.80}[e.typ], niva = (tom * lugn + (topp - tom) * Math.pow(Math.max(0, Math.min(1, (rpm - E.idle * 1.05) / (E.max * 0.95 - E.idle))), 0.8)) * (0.62 + 0.38 * Math.max(e.gasF, 1 - Math.min(1, k * 3)));
      e.out.gain.setTargetAtTime(t < e.tand ? 0.0001 : niva, t, 0.035);
      if(e.vin){ e.turbo += ((gas ? k : k * 0.35) - e.turbo) * Math.min(1, dt * 1.6); e.vin.x.frequency.setTargetAtTime(1300 + e.turbo * 5200, t, 0.05); e.vin.g.gain.setTargetAtTime(0.004 + e.turbo * (e.typ === 'r6' ? 0.055 : 0.030), t, 0.08); }
      // Släpper man gasen på höga varv knallar det i avgasröret, och turbon pyser på dieseln
      if(e.last && !gas && k > 0.5 && t > e.tand){ if(e.typ === 'diesel') brus(a, t, 0.42, 'bandpass', 3800, 0.9, 0.10, 1500); else if(e.typ === 'r6'){ // Dumpventilen: ett pys som hackar
          brus(a, t, 0.22, 'bandpass', 5200, 0.8, 0.20, 2400); for(let q = 0; q < 8; q++) brus(a, t + 0.12 + q * (0.048 + q * 0.003), 0.036, 'bandpass', 3000 - q * 190, 1.6, 0.24 * (1 - q * 0.09)); for(let q = 0; q < 2; q++) brus(a, t + 0.16 + q * 0.14, 0.06, 'lowpass', 1100, 2, 0.22); } else { const n = e.typ === 'v8' ? 5 : 3; for(let q = 0; q < n; q++) brus(a, t + 0.10 + q * 0.11 + Math.random() * 0.09, 0.07 + Math.random() * 0.05, 'lowpass', e.typ === 'v8' ? 420 : 900, 2, (e.typ === 'v8' ? 0.32 : 0.16) * (0.5 + Math.random() * 0.7)); } }
      e.last = gas ? 1 : 0;
    }
    function engineOff(){
      if(!eng) return; const e = eng, t = e.a.currentTime; eng = null;
      try{ if(e.lager) e.lager.forEach(l => l.s.playbackRate.setTargetAtTime(l.s.playbackRate.value * 0.35, t, 0.22)); e.out.gain.setTargetAtTime(0.0001, t, e.typ === 'diesel' ? 0.16 : 0.12); setTimeout(() => { e.noder.forEach(o => { try{ o.stop(); }catch(x){} }); try{ e.out.disconnect(); }catch(x){} }, 900); }catch(x){}
    }
    // Dörrar och luckor: klick och gnissel när de öppnas, duns när de stängs. Bussens dörrar pyser.
    // Den lilla elmotorn som fäller upp och ner pop-up-lyktorna: ett surr och ett klick när de når fram
    function poplJud(upp){ const a = ctx(); if(!a) return; const t = a.currentTime, L = 0.55, o = a.createOscillator(), l = a.createBiquadFilter(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(upp ? 150 : 210, t); o.frequency.linearRampToValueAtTime(upp ? 235 : 160, t + L); l.type = 'bandpass'; l.frequency.value = 900; l.Q.value = 0.8; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.05); g.gain.setValueAtTime(0.09, t + L - 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + L); o.connect(l).connect(g).connect(master); o.start(t); o.stop(t + L + 0.05); brus(a, t + L - 0.02, 0.04, 'bandpass', 1700, 2, 0.16); }
    function hydraul(upp){ const a = ctx(); if(!a) return; const t = a.currentTime, o = a.createOscillator(), l = a.createBiquadFilter(), g = a.createGain(), L = 2.6; o.type = 'sawtooth'; o.frequency.setValueAtTime(upp ? 92 : 128, t); o.frequency.linearRampToValueAtTime(upp ? 138 : 84, t + L); l.type = 'lowpass'; l.frequency.value = 520; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.10, t + 0.15); g.gain.setValueAtTime(0.10, t + L - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + L); o.connect(l).connect(g).connect(master); o.start(t); o.stop(t + L + 0.05); brus(a, t, L, 'bandpass', 900, 1.5, 0.05); }
    function luckljud(g, upp, buss){ const a = ctx(); if(!a || g === 'stege') return; const t = a.currentTime; if(buss && g === 'dorr'){ brus(a, t, 0.55, 'bandpass', 2600, 0.8, 0.10, 900); brus(a, t + 0.55, 0.06, 'lowpass', 500, 1, 0.22); return; } if(upp){ brus(a, t, 0.025, 'bandpass', 2400, 2, 0.22); brus(a, t + 0.05, 0.05, 'bandpass', 900, 2, 0.12); if(g !== 'dorr') brus(a, t + 0.12, 0.35, 'bandpass', 700, 5, 0.05, 1500); return; }
      const d = t + 0.52, o = a.createOscillator(), v = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(g === 'dorr' ? 118 : 96, d); o.frequency.exponentialRampToValueAtTime(48, d + 0.14); v.gain.setValueAtTime(0.0001, d); v.gain.exponentialRampToValueAtTime(0.34, d + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, d + 0.2); o.connect(v).connect(master); o.start(d); o.stop(d + 0.22); brus(a, d, 0.07, 'lowpass', 1100, 1, 0.24); }
    // Sirén: två toner som växlar.
    let siren = null;
    function sirenOn(){
      const a = ctx(); if(!a || siren) return;
      const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; g.gain.value = 0.08; o.connect(g).connect(master); o.start();
      let hi = false; o.frequency.value = 650;
      const iv = setInterval(() => { hi = !hi; o.frequency.setTargetAtTime(hi ? 900 : 650, a.currentTime, 0.01); }, 600);
      siren = {o, g, iv};
    }
    function sirenOff(){ if(!siren) return; clearInterval(siren.iv); try{ siren.o.stop(); }catch(e){} siren = null; }

    // ---------- Välj biltyp ----------
    let cleanup = null;
    function showTypes(){
      if(cleanup){ cleanup(); cleanup = null; }
      el.innerHTML = `<div class="bg-top"><div class="bg-title">Bygg bilen</div></div>
        <div class="bg-home"><div class="bg-h2">🏠 Garaget</div><div class="bg-garage" role="group" aria-label="Garaget"></div>
        <div class="bg-h2">🔧 Bygg en ny bil</div><div class="bg-types" role="group" aria-label="Välj bil"></div></div>`;
      const gar = el.querySelector('.bg-garage');
      for(let i = 0; i < GARAGE_MAX; i++){
        const g = st.garage[i];
        if(!g){ const d = document.createElement('div'); d.className = 'bg-slot empty'; d.innerHTML = `<span>Plats ${i + 1}</span><span>Tom</span>`; gar.append(d); continue; }
        const b = document.createElement('div'); b.className = 'bg-slot'; b.setAttribute('role', 'button'); b.tabIndex = 0;
        b.setAttribute('aria-label', `Plats ${i + 1}: ${TYPES[g.type].name}`);
        b.innerHTML = `<span class="nm">${i + 1}. ${TYPES[g.type].name}</span><button type="button" class="bg-del" aria-label="Ta bort bilen på plats ${i + 1}">🗑</button>`; satt3(b, g.type, Object.assign({}, STD, DEFAULTS[g.type], SPECIAL[g.type].defaults, g.car), 'hel');
        const open = () => { st.type = g.type; st.cars[g.type] = fixLamps(g.type, Object.assign({}, STD, DEFAULTS[g.type], SPECIAL[g.type].defaults, JSON.parse(JSON.stringify(g.car)))); st.slot = i; syncSlot = true; save(); blip([523, 659]); say(TYPES[g.type].name); build(); };
        b.addEventListener('click', e => { if(e.target.closest('.bg-del')) return; open(); });
        b.addEventListener('keydown', e => { if((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.bg-del')){ e.preventDefault(); open(); } });
        // Ta bort: första trycket frågar, andra tar bort.
        const del = b.querySelector('.bg-del');
        del.addEventListener('click', () => {
          if(!del.classList.contains('sure')){ del.classList.add('sure'); del.textContent = 'Ta bort?'; setTimeout(() => { if(del.isConnected){ del.classList.remove('sure'); del.textContent = '🗑'; } }, 3000); return; }
          st.garage.splice(i, 1);
          if(st.slot === i) st.slot = null; else if(st.slot !== null && st.slot > i) st.slot--;
          save(); blip([500, 330]); showTypes();
        });
        gar.append(b);
      }
      const box = el.querySelector('.bg-types');
      Object.entries(TYPES).forEach(([t, T]) => {
        if((t === 'monster' || t === 'brandbil' || t === 'tuner') && !tre(t)) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'bg-type';
        b.innerHTML = `<span class="nm">${T.name}</span>`; satt3(b, t, st.cars[t], 'hel');
        b.setAttribute('aria-label', 'Bygg en ny ' + T.name.toLowerCase());
        b.addEventListener('click', () => { st.type = t; st.slot = null; syncSlot = true; save(); blip([523, 659]); say(T.name); build(); });
        box.append(b);
      });
    }

    // ---------- Bygg och kör ----------
    const TABS = [
      {id: 'color', name: 'Färg', icon: '🎨'}, {id: 'livery', name: 'Dekor', icon: '🏁', set: LIVERIES}, {id: 'roof', name: 'Tak', icon: '🚨', set: ROOFS},
      {id: 'wing', name: 'Vinge', icon: '🪽', set: WINGS}, {id: 'hood', name: 'Huv', icon: '🔧', set: HOODS}, {id: 'head', name: 'Framlampor', icon: '💡', set: HEADS},
      {id: 'tail', name: 'Baklampor', icon: '🔴', set: TAILS}, {id: 'wheels', name: 'Fälgar', icon: '🛞', set: WHEELS}, {id: 'engine', name: 'Motor', icon: '⚙️', set: ENGINES}, {id: 'neon', name: 'Neon', icon: '✨', set: NEONS}, {id: 'chassi', name: 'Höjd och hjul', icon: '🔩'}
    ];
    let dbg = null;   // bara för test: läser fart och lutning i körläget
    function build(){
      const type = st.type, T = TYPES[type], SPX = SPECIAL[type];
      // Bilens egen flik ligger direkt efter Färg.
      const TABS_T = [TABS[0], {id: 'special', name: SPX.name, icon: SPX.icon}].concat(TABS.slice(1).filter(t => type !== 'brandbil' || t.id !== 'wing' && t.id !== 'hood'));
      MON = type === 'monster'; BRAND = type === 'brandbil'; TUN = type === 'tuner'; ZON.clear(); SPAR.length = 0; itemCache.clear(); KROSS.clear(); ELD.clear(); let spola = false, spT = 0, spSnd = null, spNote = 0; let fjY = 0, fjV = 0, wl = 0, fys = 0, fysF = 0;
      let air = null, drops = [], got = new Set(), distAcc = 0, dirtNote = false, washing = false, tool = 'skum', foam = [], washFx = [];
      dbg = () => ({D3, v, slope, carX, drive, running, gas, brake, air: !!air, stars: st.stars || 0, dirt: (c.dirt || []).slice()});
      let c = st.cars[type], tab = 'color', running = false, idleT = 0, drive = false, v = 0, carX = 0, wheelA = 0, brake = false, slope = 0, gear = 1, stillT = 0, sel = 'P', lamps = 'av', fogF = false, fogR = false, neonLit = false, blinker = 'off', indT = 0, indOn = null, rpm = 0, kran = 0, kranat = false, vaxlar = 0, gas = false, lights = false, raf = 0, last = 0, puffT = 0, blinkT = 0, yayTimer = null;
      el.innerHTML = `
        <div class="bg-top"><button type="button" class="bg-btn" data-a="types">← Garaget</button><button type="button" class="bg-btn" data-a="garage">← Verkstan</button><div class="bg-title">${T.name}</div>
          <button type="button" class="bg-btn" data-a="night"></button><button type="button" class="bg-btn" data-a="reset">↺ Grundbil</button><button type="button" class="bg-btn" data-a="wash">🧽 Tvätta</button><button type="button" class="bg-btn" data-a="drive">🏁 Kör!</button><button type="button" class="bg-btn done" data-a="done">Klar!</button></div>
        <div class="bg-main">
          <div class="bg-stage">
            <div class="bg-car"><canvas class="bg-back" aria-hidden="true"></canvas><div class="bg-yay" aria-live="polite"><div class="big">Vilken bil!</div></div><div class="bg-note" role="status"></div>
              <div class="bg-luckor" role="group" aria-label="Öppna och stäng"></div><div class="bg-hud" aria-live="polite">⭐ <b>0</b></div>
              <div class="bg-washbar" role="group" aria-label="Biltvätt"><button type="button" class="bg-tool" data-tool="skum" aria-pressed="true"><span class="ic">🧽</span>Skum</button><button type="button" class="bg-tool" data-tool="vatten" aria-pressed="false"><span class="ic">🚿</span>Vatten</button><button type="button" class="bg-tool ok" data-tool="klar">Klar</button></div></div>
            <div class="bg-ctrl">
              <svg class="bg-tach" viewBox="0 0 200 120" aria-hidden="true"></svg>
              <svg class="bg-tach bg-speedo" viewBox="0 0 200 120" role="img" aria-label="Hastighetsmätare"></svg>
              ${SHIFT ? `<div class="bg-group bg-shift" role="group" aria-label="Växelväljare">${['P', 'R', 'N', 'D'].map(g => `<button type="button" class="bg-mini bg-gear" data-g="${g}" aria-pressed="${g === 'P'}">${g}<span>${{P: 'Parkera', R: 'Back', N: 'Neutral', D: 'Kör'}[g]}</span></button>`).join('')}</div>` : ''}
              <button type="button" class="bg-start" aria-pressed="false">START</button>
              <button type="button" class="bg-gas bg-brake" aria-label="Broms">BROMS</button>
              <button type="button" class="bg-gas" disabled aria-label="Gaspedal">GAS</button>
              ${type === 'brandbil' ? '<button type="button" class="bg-vatten" aria-label="Spruta vatten"><b>💦</b>SPRUTA</button>' : ''}${type === 'tuner' ? '<button type="button" class="bg-rk bg-drift" aria-label="Drifta"><b>🌀</b>DRIFT</button><button type="button" class="bg-rk bg-nos" aria-label="Nitro"><b>🔥</b>NITRO</button>' : ''}
              <div class="bg-group" role="group" aria-label="Lampor">
                <button type="button" class="bg-mini" data-l="av" aria-pressed="true" aria-label="Strålkastare av">${HEAD_ICON('av')}<span>Av</span></button>
                <button type="button" class="bg-mini" data-l="halv" aria-pressed="false" aria-label="Halvljus">${HEAD_ICON('halv')}<span>Halvljus</span></button>
                <button type="button" class="bg-mini" data-l="hel" aria-pressed="false" aria-label="Helljus">${HEAD_ICON('hel')}<span>Helljus</span></button>
              </div>
              <div class="bg-group" role="group" aria-label="Dimljus">
                <button type="button" class="bg-mini bg-fog" data-fog="f" aria-pressed="false" aria-label="Främre dimljus">${FOG_ICON(true, '#1f9e3f')}<span>Dimljus fram</span></button>
                <button type="button" class="bg-mini bg-fog" data-fog="r" aria-pressed="false" aria-label="Bakre dimljus">${FOG_ICON(false, '#e09a10')}<span>Dimljus bak</span></button>
              </div>
              <div class="bg-group" role="group" aria-label="Blinkers">
                <button type="button" class="bg-mini blink" data-b="left" aria-pressed="false" aria-label="Blinka vänster">${DASH_ICON('left')}<span>Vänster</span></button>
                <button type="button" class="bg-mini blink" data-b="hazard" aria-pressed="false" aria-label="Varningsblinkers">${DASH_ICON('hazard')}<span>Varning</span></button>
                <button type="button" class="bg-mini blink" data-b="right" aria-pressed="false" aria-label="Blinka höger">${DASH_ICON('right')}<span>Höger</span></button>
              </div>
              <div class="bg-group" role="group" aria-label="Tuta och taklampa">
                <button type="button" class="bg-mini bg-horn" aria-label="Tuta">${DASH_ICON('horn')}<span>Tuta</span></button>
                <button type="button" class="bg-mini bg-siren" hidden aria-pressed="false" aria-label="Blåljus"></button>
                <button type="button" class="bg-mini bg-neon" hidden aria-pressed="false" aria-label="Neon">${NEON_ICON}<span>Neon</span></button>
              </div>
              <div class="bg-group bg-fuel" role="group" aria-label="Bränsle">
                <svg class="bg-fuelg" viewBox="0 0 150 60" aria-hidden="true"></svg>
                <button type="button" class="bg-mini" data-a="fill"><b class="ic">⛽</b><span>Tanka</span></button>
              </div>
            </div>
          </div>
          <div class="bg-panel"><div class="bg-tabs" role="tablist"></div><div class="bg-opts" role="group"></div></div>
        </div>`;
      const carEl = el.querySelector('.bg-car'), tach = el.querySelector('.bg-tach'), startBtn = el.querySelector('.bg-start'), gasBtn = el.querySelector('.bg-gas:not(.bg-brake)');
      // Bilen i 3D: en egen duk mellan bakgrunden och det som ritas ovanpå.
      const D3 = tre(type) ? BIL3D.scen(carEl, type) : null; let lage3 = '', tak3 = '', ox3 = 0, oy3 = 0, u3 = 1;
      const xy3 = k => [x3(type, DATA3[type][k][0]), y3(type, DATA3[type][k][1])], AV = D3 && DATA3[type].av;
      const Q = D3 ? {head: xy3('head'), roof: xy3('roof')} : T, FGQ = D3 ? {f: xy3('ff'), get r(){ const q = xy3('fr'); return [q[0] + (D3.bil.avx || 0) * M3, q[1]]; }} : FOG[type];
      const lyft = () => D3 ? D3.bil.lift * M3 : (c.height || 0) * HEIGHT.step;
      const stub3 = '<g class="bg-shake"></g><g class="bg-smoke"></g>';
      function matt3(){ if(!D3) return; const w = carEl.clientWidth, h = carEl.clientHeight; if(!w || !h) return; if(drive){ D3.matt({w, h}); return; }
        const svg = carEl.querySelector('svg'), m = svg && svg.getScreenCTM && svg.getScreenCTM(), r = carEl.getBoundingClientRect(); if(!m || !r.width) return; const z = w / r.width; u3 = m.a * z; ox3 = (m.e - r.left) * z; oy3 = (m.f - r.top) * z; D3.matt({w, h, u: u3, mx: ox3 + x3(type, washing ? 0 : D3.bil.mitt[0]) * u3, my: oy3 + mark3(type) * u3}); }
      function rita3(){ const l = drive ? 'kor' : washing ? 'tvatt' : 'verk'; if(l !== lage3){ lage3 = l; D3.lage(l); if(l !== 'verk') stangAlla(); } tak3 = ''; D3.satt(c, {lights: lamps, fogF, fogR, neon: neonLit, drive, natt: night, ind: !!indOn, roof: lights}, smuts3(type)); matt3(); }
      // Knappar som öppnar dörrar, motorhuv och baklucka. Bara i 3D och i verkstaden.
      const LUCKOR = {sport: [['dorr', 'Dörrar'], ['motor', 'Motorlucka'], ['bak', 'Bagagelucka']], suv: [['dorr', 'Dörrar'], ['motor', 'Motorhuv'], ['bak', 'Baklucka']], lastbil: [['dorr', 'Dörrar'], ['motor', 'Motorhuv'], ['bak', 'Baklucka']], monster: [['dorr', 'Dörrar'], ['motor', 'Motorhuv'], ['bak', 'Lyft karossen']], brandbil: [['dorr', 'Dörrar'], ['motor', 'Motor'], ['bak', 'Utrustning'], ['stege', 'Res stegen']], tuner: [['dorr', 'Dörrar'], ['motor', 'Motorhuv'], ['bak', 'Baklucka']], buss: [['dorr', 'Dörrar'], ['motor', 'Motorlucka']]}[type] || [];
      const luckEl = el.querySelector('.bg-luckor'), oppna = {}; let sjalv = false;
      function luckIkon(g){
        const k = '#3b4656', o = '#f28a2e', bil = {sport: 'M3 22 Q3 17 9 16 L17 15 Q23 9 31 9 Q38 9 43 14 Q54 15 57 19 L57 23 L3 23 Z', suv: 'M4 23 L4 11 Q5 7 10 7 L33 7 L41 14 L54 16 Q57 17 57 23 Z', lastbil: 'M3 23 L3 14 L27 14 L28 7 L38 7 L43 14 L55 15 Q57 16 57 23 Z', monster: 'M3 17 L3 9 L27 9 L28 3 L38 3 L43 9 L55 10 Q57 11 57 17 Z', brandbil: 'M3 24 L3 8 L40 8 L40 9 L54 9 Q57 10 57 14 L57 24 Z', tuner: 'M3 22 L3 14 L13 13 Q20 6 28 6 Q36 6 41 13 L54 16 Q57 17 57 23 L3 23 Z', buss: 'M3 24 L3 6 Q3 4 6 4 L53 4 Q56 4 57 9 L57 24 Z'}[type], P = {
          sport: {dorr: 'M39 15 L30 1 L21 5 L26 15 Z', motor: 'M20 13 L3 3', bak: 'M44 15 L54 3'}, suv: {dorr: 'M25 9 L38 12 L38 25 L25 22 Z', motor: 'M41 14 L50 3', bak: 'M5 7 L-6 5'}, lastbil: {dorr: 'M29 9 L41 12 L41 25 L29 22 Z', motor: 'M43 14 L52 3', bak: 'M3 23 L-7 21'}, monster: {dorr: 'M29 5 L41 7 L41 18 L29 15 Z', motor: 'M43 9 L52 0', bak: 'M4 20 L56 20 M50 13 L58 3 M58 3 L51 5 M58 3 L60 10'}, brandbil: {dorr: 'M44 10 L55 11 L55 23 L44 23 Z', motor: 'M57 15 L66 12', bak: 'M8 13 L36 13 M8 18 L36 18', stege: 'M10 7 L44 -1 M10 7 L46 7'}, tuner: {dorr: 'M24 8 L36 9 L40 14 L39 23 L25 23 Z', motor: 'M41 13 L52 3', bak: 'M13 13 L2 5'}, buss: {dorr: 'M42 8 L42 24 M52 8 L52 24', motor: 'M3 13 L-7 10'}}[type][g], dor = g === 'dorr' && type !== 'buss';
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 0 70 32"><path d="${bil}" fill="#c9d2dc" stroke="${k}" stroke-width="2" stroke-linejoin="round"/><circle cx="${MON ? 13 : 15}" cy="${MON ? 22 : 24}" r="${MON ? 9 : 5.5}" fill="${k}"/><circle cx="${MON ? 48 : 46}" cy="${MON ? 22 : 24}" r="${MON ? 9 : 5.5}" fill="${k}"/><circle cx="${MON ? 13 : 15}" cy="${MON ? 22 : 24}" r="${MON ? 3.5 : 2}" fill="#c9d2dc"/><circle cx="${MON ? 48 : 46}" cy="${MON ? 22 : 24}" r="${MON ? 3.5 : 2}" fill="#c9d2dc"/><path d="${P}" fill="${dor ? o : 'none'}" stroke="${o}" stroke-width="${dor ? 2 : 4.5}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        return `<i style="background-image:url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}')"></i>`;   // som bakgrund: spelet räknar med att bilrutans enda svg är bilen
      }
      if(D3) LUCKOR.forEach(([g, namn]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'bg-lucka'; b.dataset.lucka = g; b.setAttribute('aria-pressed', 'false'); b.innerHTML = luckIkon(g) + '<span></span>'; b.lastChild.textContent = namn; b.addEventListener('click', () => { sjalv = false; const v = !oppna[g]; if(v) say(namn); lucka(g, v); }); luckEl.append(b); });
      const visaStege = () => { const b = luckEl.querySelector('[data-lucka="stege"]'); if(!b) return; const finns = c.sp_stege === 'vrid'; b.hidden = !finns; if(!finns && oppna.stege) lucka('stege', false); };
      function lucka(g, v, vy){ if(!D3 || !LUCKOR.some(x => x[0] === g) || !!oppna[g] === v) return; oppna[g] = v; D3.oppna(g, v, vy); luckljud(g, v, type === 'buss'); if(g === 'stege'){ hydraul(v); const l = luckEl.querySelector('[data-lucka="stege"] span'); if(l) l.textContent = v ? 'Fäll stegen' : 'Res stegen'; } const b = luckEl.querySelector(`[data-lucka="${g}"]`); if(b) b.setAttribute('aria-pressed', String(v)); }
      function stangAlla(){ sjalv = false; LUCKOR.forEach(([g]) => { oppna[g] = false; const b = luckEl.querySelector(`[data-lucka="${g}"]`); if(b && g === 'stege') b.querySelector('span').textContent = 'Res stegen'; if(b) b.setAttribute('aria-pressed', 'false'); }); }
      // I fliken Motor öppnas motorhuven av sig själv, så att man ser motorn man väljer
      function luckFlik(id){ if(id === 'engine'){ if(!oppna.motor){ lucka('motor', true); sjalv = true; } else D3.oppna('motor', true); } else if(sjalv){ sjalv = false; lucka('motor', false); } }
      // Lampor: av, halvljus eller helljus.
      el.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
        if(c.head === 'pop' && (lamps === 'av') !== (b.dataset.l === 'av')) poplJud(b.dataset.l !== 'av');
        lamps = b.dataset.l;
        el.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        blip(lamps === 'av' ? [700, 520] : lamps === 'hel' ? [880, 1175, 1400] : [880, 1175], 0.07); drawCar();
      }));
      // Neon: knappen syns bara när bilen har neon, och tänder och släcker det.
      const neonBtn = el.querySelector('.bg-neon');
      function paintNeon(){ const has = c.neon && c.neon !== 'ingen'; neonBtn.hidden = !has; if(!has) neonLit = false; neonBtn.setAttribute('aria-pressed', String(neonLit)); }
      neonBtn.addEventListener('click', () => { neonLit = !neonLit; blip(neonLit ? [880, 1320] : [700, 440], 0.06); paintNeon(); drawCar(); });
      paintNeon();
      // Dimljus fram och bak: var för sig, oberoende av strålkastarna.
      el.querySelectorAll('[data-fog]').forEach(b => b.addEventListener('click', () => {
        if(b.dataset.fog === 'f') fogF = !fogF; else fogR = !fogR;
        const onNow = b.dataset.fog === 'f' ? fogF : fogR;
        b.setAttribute('aria-pressed', String(onNow));
        blip(onNow ? [784, 988] : [620, 470], 0.06); drawCar();
      }));
      // Blinkers: vänster, höger eller varningsblinkers. Samma knapp igen stänger av.
      el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => {
        blinker = blinker === b.dataset.b ? 'off' : b.dataset.b;
        el.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.b === blinker)));
        indT = 0; indOn = null;
      }));
      const sirenBtn = el.querySelector('.bg-siren'), tabsEl = el.querySelector('.bg-tabs'), optsEl = el.querySelector('.bg-opts'), main = el.querySelector('.bg-main'), yay = el.querySelector('.bg-yay');
      const E = () => ENGINES[c.engine];

      // Tutan: varje bil har sin egen. Högst ett tut varannan sekund, så att det inte blir tut-spam i bilen.
      const hornBtn = el.querySelector('.bg-horn');
      let lastHorn = -1e9, hornTimer = null;
      function horn(){
        const now = performance.now();
        if(now - lastHorn < HORN_GAP) return;
        lastHorn = now;
        hornBtn.classList.add('wait'); hornBtn.setAttribute('aria-disabled', 'true');
        clearTimeout(hornTimer); hornTimer = setTimeout(() => { hornBtn.classList.remove('wait'); hornBtn.removeAttribute('aria-disabled'); }, HORN_GAP);
        const a = ctx(); if(!a) return;
        const H = HORNS[type], filt = a.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = H.cut; filt.connect(master);
        H.parts.forEach(([at, dur], ti) => {
          const t0 = a.currentTime + at, g = a.createGain();
          g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(H.vol, t0 + 0.02);
          g.gain.setValueAtTime(H.vol, t0 + dur - 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          g.connect(filt);
          if(H.vral){ brus(a, t0, dur, 'bandpass', 520, 0.8, 0.26, 190); const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 27; lg.gain.value = H.vol * 0.55; l.connect(lg).connect(g.gain); l.start(t0); l.stop(t0 + dur * 0.92); }
          (H.mel ? [H.mel[ti], H.mel[ti] * 1.5] : H.f).forEach(fr => {
            const o = a.createOscillator(); o.type = H.wave;
            o.frequency.setValueAtTime(fr, t0); if(H.glide) o.frequency.linearRampToValueAtTime(fr * H.glide, t0 + dur);
            o.connect(g); o.start(t0); o.stop(t0 + dur + 0.05);
          });
        });
      }
      hornBtn.addEventListener('click', horn);

      // Bakgrundsduken: verkstan eller tvätthallen ritas om bara när något har ändrats, världen medan man kör.
      const back = el.querySelector('.bg-back'), bctx = back.getContext('2d');
      let backKey = '', world = null, worldT = 0, worldN = 0;
      function sizeBack(){ const d = Math.min(drive ? 1.4 : 2, window.devicePixelRatio || 1), w = Math.max(2, Math.round(carEl.clientWidth * d)), h = Math.max(2, Math.round(carEl.clientHeight * d)); if(back.width !== w || back.height !== h){ back.width = w; back.height = h; backKey = ''; } return d; }
      function paintBack(){
        if(drive) return; const d = sizeBack(), svg = carEl.querySelector('svg'), m = svg && svg.getScreenCTM && svg.getScreenCTM(); if(!m) return;
        const r = carEl.getBoundingClientRect(); if(!r.width) return; const q = back.width / r.width, u = m.a * q, ox = (m.e - r.left) * q, oy = (m.f - r.top) * q;
        const key = [u.toFixed(3), ox.toFixed(1), oy.toFixed(1), back.width, back.height, washing, washing || c.color].join('|'); if(key === backKey) return; backKey = key;
        bctx.setTransform(u, 0, 0, u, ox, oy); (washing ? SCN.wash : SCN.shop)(bctx, -ox / u - 1, (back.width - ox) / u + 1, -oy / u - 1, (back.height - oy) / u + 1, c.color);
      }
      function paintWorld(camX, dt){
        const d = sizeBack(), s = Math.max(back.width / 800, back.height / 400); if(!world || Math.abs(world.px - s) > 0.01){ world = SCN.World(s); backKey = ''; }
        worldT += dt; const key = camX.toFixed(1) + night + got.size; if(key === backKey && ++worldN % (BRAND || TUN ? 2 : 3)) return; backKey = key;
        const its = []; for(let k = Math.floor((camX - 260 - ITEM_X0) / ITEM_SP); k <= Math.floor((camX + 1000 - ITEM_X0) / ITEM_SP); k++){ const it = itemAt(k); if(it) its.push(it); }
        bctx.setTransform(s, 0, 0, s, (back.width - 800 * s) / 2, (back.height - 400 * s) / 2); world.paint(bctx, camX, baseGround, groundY, night, worldT, its, got);
      }
      function drawCar(){
        if(drive){
          const g = carEl.querySelector('.w-car');
          if(D3){ g.innerHTML = stub3; rita3(); }
          else g.innerHTML = carSvg(type, c, {lights: lamps, fogF, fogR, neon: neonLit, drive: true}).replace(/^\s*<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
          worldKey = '';
          const wsv = carEl.querySelector('svg'); if(wsv){ wsv.__ind = undefined; wsv.__rev = undefined; }
        }else{
          const old = carEl.querySelector('svg'); if(old) old.remove();
          carEl.insertAdjacentHTML('afterbegin', D3 ? `<svg class="over" viewBox="${MON ? '-30 -84 560 340' : BRAND ? '-10 -66 530 325' : type === 'buss' && c.sp_modell === 'dubbel' ? '0 -60 500 320' : SPX.view && SPX.view(c) ? '-285 -30 800 290' : '0 -30 500 290'}" aria-hidden="true">${stub3}</svg>` : carSvg(type, c, {lights: lamps, fogF, fogR, neon: neonLit}));
          paintBack(); if(D3) rita3();
        }
        if(BRAND) visaStege();
        const R = ROOFS[c.roof];
        sirenBtn.hidden = !R.light;
        if(!R.light && lights){ lights = false; sirenOff(); }
        sirenBtn.setAttribute('aria-pressed', String(lights));
        const roofName = {amber: 'Varningsljus', ramp: 'Ljusramp', taxi: 'Taxiskylt'}[R.light] || 'Blåljus';
        if(R.light) sirenBtn.innerHTML = ROOF_ICON(R.light) + `<span>${roofName}</span>`;
        sirenBtn.setAttribute('aria-label', roofName);
      }
      // Symbol i varvräknaren för tända lampor, som på en riktig instrumentbräda:
      // grön halvljussymbol med strålar snett nedåt, blå helljussymbol med raka strålar.
      const lampIcon = () => (fogF ? `<g transform="translate(66 88) scale(.6)">${FOG_ICON(true, '#1f9e3f').replace(/<\/?svg[^>]*>/g, '')}</g>` : '')
        + (fogR ? `<g transform="translate(134 88) scale(.6)">${FOG_ICON(false, '#e09a10').replace(/<\/?svg[^>]*>/g, '')}</g>` : '') + headIcon();
      const headIcon = () => {
        if(lamps === 'hel') return '<g transform="translate(104 64) scale(.85)" stroke="#2f6fd6" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M-2 -8 Q10 -8 10 0 Q10 8 -2 8 Z" fill="#2f6fd6"/><path d="M-6 -6 h-8 M-6 -2 h-8 M-6 2 h-8 M-6 6 h-8"/></g>';
        if(lamps === 'halv') return '<g transform="translate(104 64) scale(.85)" stroke="#1f9e3f" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M-2 -8 Q10 -8 10 0 Q10 8 -2 8 Z" fill="#2fd65a"/><path d="M-6 -6 l-8 3 M-6 -2 l-8 3 M-6 2 l-8 3 M-6 6 l-8 3"/></g>';
        return '';
      };
      // Grön pil i instrumentet som blinkar i takt med blinkersen.
      const arrow = (x, active, dir) => `<path transform="translate(${x} 18) scale(${dir} 1)" d="M10 0 L0 -9 L0 -4 L-10 -4 L-10 4 L0 4 L0 9 Z" fill="${active && indOn ? '#2fd65a' : '#e3e7ec'}" stroke="${active ? '#1f9e3f' : '#c6d1df'}" stroke-width="1.5"/>`;
      // Mätarna ritas bara om när det som visas har ändrats (förut 60 gånger i sekunden även när inget hände).
      let tachKey = '', fuelKey = '', speedKey = '', worldKey = '';
      function drawTach(){
        const e = E(), max = e.max, k = Math.min(1, rpm / max), ang = Math.PI * (1 - k);
        const key = [Math.round(rpm / 15), c.engine, blinker, lamps, fogF, fogR].join('|');
        if(key === tachKey) return; tachKey = key;
        const nx = 100 + Math.cos(ang) * 74, ny = 104 - Math.sin(ang) * 74;
        const arc = (a0, a1, col, w) => { const p = a => [100 + Math.cos(Math.PI * (1 - a)) * 84, 104 - Math.sin(Math.PI * (1 - a)) * 84];
          const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A84 84 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}" stroke-width="${w}" fill="none"/>`; };
        const steps = Math.round(max / 1000), ticks = Array.from({length: steps + 1}, (_, i) => { const a = Math.PI * (1 - i / steps);
          return `<text x="${(100 + Math.cos(a) * 64).toFixed(1)}" y="${(104 - Math.sin(a) * 64 + 0.5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#e6ecf4" font-family="system-ui,sans-serif">${i}</text>`; }).join('');
        tach.innerHTML = `<defs><linearGradient id="bgdial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4554"/><stop offset=".5" stop-color="#1a212b"/><stop offset="1" stop-color="#0c1016"/></linearGradient><linearGradient id="bgbez" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#8b95a0"/><stop offset="1" stop-color="#d9dfe6"/></linearGradient></defs><path d="M10 107 A90 90 0 0 1 190 107 Z" fill="url(#bgdial)" stroke="url(#bgbez)" stroke-width="5" stroke-linejoin="round"/><path d="M20 78 A84 84 0 0 1 180 78 A110 110 0 0 0 20 78 Z" fill="#fff" opacity=".07"/>${arc(0, 0.85, '#55637a', 7)}${arc(0.85, 1, '#e8473c', 7)}${ticks}
          <line x1="100" y1="104" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ff5a40" stroke-width="9" stroke-linecap="round" opacity=".28"/><line x1="100" y1="104" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ff5a48" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="104" r="8" fill="#11151b" stroke="#c3cad3" stroke-width="2.4"/>
          <text x="100" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">${e.name}</text>
          <text x="100" y="28" text-anchor="middle" font-size="7.5" fill="#9fb0c4" font-family="system-ui,sans-serif">× 1000 v/min</text>
          ${arrow(28, blinker === 'left' || blinker === 'hazard', -1)}${arrow(172, blinker === 'right' || blinker === 'hazard', 1)}
          ${lampIcon()}`;
      }
      function drawTabs(){
        tabsEl.innerHTML = '';
        TABS_T.forEach(t => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'bg-tab' + (t.id === 'special' ? ' sp' : ''); b.setAttribute('aria-pressed', String(tab === t.id));
          b.innerHTML = `<span class="ic">${t.icon}</span>${t.name}`;
          b.addEventListener('click', () => { tab = t.id; if(D3){ D3.flik(t.id); luckFlik(t.id); } drawTabs(); drawOpts(); });
          tabsEl.append(b);
        });
      }
      // Listan ritas om när man väljer något; om man står kvar i samma flik behålls var man har scrollat.
      let lastTab = null;
      function drawOpts(){ const y = optsEl.scrollTop, same = lastTab === tab; drawOptsInner(); lastTab = tab; if(same) optsEl.scrollTop = y; }
      function drawOptsInner(){
        optsEl.innerHTML = '';
        if(tab === 'special'){
          SPX.groups.forEach(g => {
            const h = document.createElement('div'); h.className = 'bg-gh'; h.textContent = g.label;
            if(g.sub){ const sm = document.createElement('small'); sm.textContent = g.sub; h.append(sm); }
            optsEl.append(h);
            Object.entries(g.opts).forEach(([key, name]) => {
              const b = document.createElement('button'); b.type = 'button';
              b.setAttribute('aria-pressed', String(c[g.key] === key));
              if(g.swatch){ b.className = 'bg-sw'; b.style.background = key; b.setAttribute('aria-label', g.label + ': ' + name); }
              else { b.className = 'bg-opt'; b.innerHTML = '<span class="lb"></span>'; satt3(b, type, Object.assign({}, c, {[g.key]: key}), g.key, null, g.view); b.querySelector(':scope > .lb').textContent = name; }
              b.addEventListener('click', () => { set(g.key, key); say(name); });
              optsEl.append(b);
            });
          });
          return;
        }
        if(tab === 'chassi'){
          // Två reglage med minus och plus, och staplar som visar steget. Den markerade stapeln är normal höjd eller storlek.
          const row = (label, key, R, more, less) => {
            const d = document.createElement('div'); d.className = 'bg-step';
            d.innerHTML = `<div class="nm">${label}</div><button type="button" class="bg-stepbtn" data-d="-1" aria-label="${less}">−</button><div class="lv" aria-hidden="true"></div><button type="button" class="bg-stepbtn" data-d="1" aria-label="${more}">+</button>`;
            const lv = d.querySelector('.lv');
            const paint = () => {
              const v = c[key] || 0;
              lv.innerHTML = Array.from({length: R.max - R.min + 1}, (_, i) => `<i class="${R.min + i <= v ? 'on' : ''}${R.min + i === 0 ? ' zero' : ''}" style="height:${10 + i * 4}px"></i>`).join('');
              d.querySelector('[data-d="-1"]').disabled = v <= R.min; d.querySelector('[data-d="1"]').disabled = v >= R.max;
            };
            d.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
              const dir = +b.dataset.d, v = Math.max(R.min, Math.min(R.max, (c[key] || 0) + dir));
              if(v === (c[key] || 0)) return;
              c[key] = v; save(); blip(dir > 0 ? [523, 784] : [784, 523], 0.07); say(dir > 0 ? more : less);
              drawCar(); paint();
            }));
            paint(); optsEl.append(d);
          };
          row('Höjd', 'height', HEIGHT, 'Högre', 'Lägre');
          row('Hjulstorlek', 'wsize', WSIZE, 'Större hjul', 'Mindre hjul');
          const reset = document.createElement('button'); reset.type = 'button'; reset.className = 'bg-btn bg-reset'; reset.textContent = 'Normal höjd och hjul';
          reset.addEventListener('click', () => { c.height = 0; c.wsize = 0; save(); blip([660], 0.07); drawCar(); drawOpts(); });
          optsEl.append(reset);
          return;
        }
        if(tab === 'color'){
          COLORS.forEach(([name, hex]) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'bg-sw'; b.style.background = hex;
            b.setAttribute('aria-label', name); b.setAttribute('aria-pressed', String(c.color === hex));
            b.dataset.key = hex; b.addEventListener('click', () => { set('color', hex); say(name); });
            optsEl.append(b);
          });
          return;
        }
        const t = TABS.find(x => x.id === tab);
        // Förhandsbilden zoomar in på den del som byts, så att skillnaden syns.
        // Följer med när bilen är höjd eller har större hjul.
        const L = (c.height || 0) * HEIGHT.step, [wx, wy0, wr] = T.wheels[1], wsc = 1 + (c.wsize || 0) * WSIZE.step;
        const wy = wy0 + wr - wr * wsc, wv = 56 * wsc + 4;
        // Delar som flyttats av bilens egna val (cabriolet, dubbeldäckare) följs också.
        const [rdx, rdy] = (SPX.roofDy && SPX.roofDy(c)) || [0, 0], tdy = SPX.topDy ? SPX.topDy(c) : 0;
        const v = {
          head: `${T.head[0] - 70} ${T.head[1] - L - 42} 110 72`, tail: `${T.tail[0] - 30} ${T.tail[1] - L - 42} 110 72`,
          hood: `${T.hood[0] - 80} ${T.hood[1] + tdy - L - 50} 160 86`, roof: `${T.roof[0] + rdx - 90} ${T.roof[1] + rdy - L - 60} 180 96`,
          wing: `${T.wing[0] - 60} ${T.wing[1] + tdy - L - 86} 170 120`, wheels: `${wx - wv} ${wy - wv} ${wv * 2} ${wv * 2}`
        }[tab];
        const keys = tab === 'head' || tab === 'tail' ? LAMPS[type][tab] : Object.keys(t.set).filter(k => !t.set[k].bara || t.set[k].bara === type);
        keys.map(k => [k, t.set[k]]).forEach(([key, part]) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'bg-opt';
          b.setAttribute('aria-pressed', String(c[tab] === key));
          const pic = tab === 'engine'
            ? `<div class="eng">${engineIcon(key)}</div>`
            : '';
          b.innerHTML = pic + `<span class="lb"></span>` + (part.sub ? `<span class="sub"></span>` : '');
          if(tab === 'engine'){ if(tre(type)) b.querySelector('.eng').replaceWith(BIL3D.motorbild(key)); }
          else satt3(b, type, Object.assign({}, c, {[tab]: key}), tab === 'livery' || tab === 'neon' ? 'hel' : tab, key === 'pop' ? 'halv' : null, v);
          b.querySelector(':scope > .lb').textContent = part.name;
          if(part.sub) b.querySelector(':scope > .sub').textContent = part.sub;
          b.dataset.key = key; b.addEventListener('click', () => { set(tab, key); say(part.name); });
          optsEl.append(b);
        });
      }
      function set(k, v){
        if(c[k] === v) return;
        // Byter man motor stängs den gamla av, och den nya står still tills man trycker START.
        if(k === 'engine'){ if(running) stopEngine(); if(filling) stopFill(); }
        c[k] = v; save(); blip([660, 880], 0.08);
        // Pop-up-lyktor syns bara när ljuset är på, så det tänds när man väljer dem
        if(k === 'head' && v === 'pop'){ if(lamps === 'av') el.querySelector('[data-l="halv"]').click(); else poplJud(true); }
        if(D3 && k === 'sp_dorr') lucka('dorr', true); if(D3 && k === 'sp_stege' && v === 'vrid'){ visaStege(); lucka('stege', true); }
        if(k === 'neon'){ neonLit = v !== 'ingen'; paintNeon(); }
        // I fliken man står i skiljer sig miniatyrerna bara i den del man just valt, så de behöver inte ritas om:
        // bara markeringen flyttas (förut ritades alla miniatyrer om vid varje val, vilket tog tid på iPaden).
        if(k === (tab === 'color' ? 'color' : tab) && tab !== 'special') optsEl.querySelectorAll('[data-key]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === v)));
        else drawOpts();
        drawCar(); drawTach(); paintFillBtn();
      }

      // ---------- Bränsle och batteri ----------
      const isEl = () => E().cyl === 0;
      const tank = () => isEl() ? c.battery : c.fuel;
      const setTank = v => { if(isEl()) c.battery = v; else c.fuel = v; };
      let filling = false, fillTick = 0, saveT = 0, noteTimer = null;
      const fillBtn = el.querySelector('[data-a="fill"]'), fuelG = el.querySelector('.bg-fuelg'), noteEl = el.querySelector('.bg-note');
      function note(t){ noteEl.textContent = t; noteEl.classList.add('on'); clearTimeout(noteTimer); noteTimer = setTimeout(() => noteEl.classList.remove('on'), 2600); }
      function sputter(){
        const a = ctx(); if(!a) return;
        [0, 0.18, 0.4].forEach((d, i) => {
          const t = a.currentTime + d, o = a.createOscillator(), g = a.createGain();
          o.type = 'square'; o.frequency.setValueAtTime(70 - i * 15, t); o.frequency.exponentialRampToValueAtTime(30, t + 0.15);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.2 - i * 0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
          const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 400;
          o.connect(fl).connect(g).connect(master); o.start(t); o.stop(t + 0.18);
        });
      }
      function paintFillBtn(){
        fillBtn.querySelector('.ic').textContent = isEl() ? '🔌' : '⛽';
        fillBtn.querySelector('span').textContent = filling ? 'Stopp' : isEl() ? 'Ladda' : 'Tanka';
        fillBtn.classList.toggle('on', filling);
        fillBtn.setAttribute('aria-label', isEl() ? 'Ladda batteriet' : 'Tanka');
      }
      function stopFill(){ filling = false; paintFillBtn(); save(); }
      fillBtn.addEventListener('click', () => {
        if(filling){ stopFill(); return; }
        if(drive && Math.abs(v) > 5){ note('Stanna bilen först!'); blip([300], 0.06); return; }
        if(running){ note('Stäng av motorn först!'); blip([300], 0.06); return; }
        if(tank() >= 100){ note(isEl() ? 'Batteriet är redan fullt.' : 'Tanken är redan full.'); return; }
        filling = true; fillTick = 0; paintFillBtn();
      });
      function drawFuel(t){
        const v = Math.max(0, Math.min(100, tank())), low = v < LOW, flash = low && Math.floor(t / 400) % 2 === 0;
        const key = [Math.round(v * 4), low, flash, isEl(), E().name].join('|');
        if(key === fuelKey) return; fuelKey = key;
        const col = v < LOW ? (flash ? '#e8473c' : '#f28a2e') : v < 35 ? '#f5c02e' : '#43b55a';
        fuelG.innerHTML = `<text x="16" y="38" text-anchor="middle" font-size="22" dominant-baseline="central">${isEl() ? '🔋' : '⛽'}</text>
          <rect x="34" y="24" width="110" height="26" rx="7" fill="#1a212b" stroke="${low ? '#e8473c' : '#9aa3ad'}" stroke-width="2.5"/>
          <rect x="37" y="27" width="${(104 * v / 100).toFixed(1)}" height="20" rx="5" fill="${col}"/><rect x="39" y="28.5" width="${Math.max(0, 100 * v / 100).toFixed(1)}" height="7" rx="3.5" fill="#fff" opacity=".35"/>
          <text x="89" y="38" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="900" fill="#fff" stroke="#10161e" stroke-width="2.4" paint-order="stroke" font-family="system-ui,sans-serif">${Math.round(v)} %</text>
          <text x="40" y="14" font-size="11" font-weight="700" fill="#56617A" font-family="system-ui,sans-serif">${isEl() ? 'Batteri' : E().name === 'Diesel' ? 'Diesel' : 'Bensin'}</text>`;
      }
      // Körs varje bildruta från frame(): förbrukning, tom tank och påfyllning.
      function fuelStep(dt, t){
        const e = E();
        if(running){
          setTank(Math.max(0, tank() - dt * (BURN.idle + BURN.rev * rpm / e.max)));
          if(tank() <= 0){ stopEngine(); sputter(); note(isEl() ? 'Batteriet tog slut! Tryck på 🔌 för att ladda.' : 'Tanken är tom! Tryck på ⛽ för att tanka.'); save(); }
        }
        if(filling){
          setTank(Math.min(100, tank() + dt * FILL));
          fillTick -= dt;
          if(fillTick <= 0){
            fillTick = isEl() ? 0.25 : 0.11;
            if(isEl()) blip([400 + tank() * 8], 0.05);
            else { const a = ctx(); if(a){ const tt = a.currentTime, o = a.createOscillator(), g = a.createGain(), fl = a.createBiquadFilter();
              o.type = 'sawtooth'; o.frequency.value = 120 + Math.random() * 120; fl.type = 'lowpass'; fl.frequency.value = 500 + Math.random() * 300;
              g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.08, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.1);
              o.connect(fl).connect(g).connect(master); o.start(tt); o.stop(tt + 0.12); } }
          }
          if(tank() >= 100){ stopFill(); blip([660, 880, 1175], 0.09); note(isEl() ? 'Fulladdad! ⚡' : 'Full tank! ⛽'); }
        }
        saveT -= dt; if(saveT <= 0 && (running || filling)){ saveT = 3; save(); }
        drawFuel(t);
      }

      function startEngine(){
        if(filling) stopFill();
        if(tank() <= 0){ sputter(); note(isEl() ? 'Batteriet är tomt! Tryck på 🔌 för att ladda.' : 'Tanken är tom! Tryck på ⛽ för att tanka.'); return; }
        running = true; rpm = 0; kran = E().cyl ? 0.85 : 0; kranat = kran > 0;
        startBtn.classList.add('on'); startBtn.textContent = 'STOPP'; startBtn.setAttribute('aria-pressed', 'true');
        gasBtn.disabled = false;
        engineOn(E());
        drawCar();
      }
      function stopEngine(){
        running = false; gas = false;
        startBtn.classList.remove('on'); startBtn.textContent = 'START'; startBtn.setAttribute('aria-pressed', 'false');
        gasBtn.disabled = true; gasBtn.classList.remove('down');
        engineOff(); drawCar();
      }
      startBtn.addEventListener('click', () => running ? stopEngine() : startEngine());
      gasBtn.addEventListener('pointerdown', e => { if(!running) return; e.preventDefault(); gas = true; gasBtn.classList.add('down'); gasBtn.setPointerCapture && gasBtn.setPointerCapture(e.pointerId); });
      const gasUp = () => { gas = false; gasBtn.classList.remove('down'); };
      gasBtn.addEventListener('pointerup', gasUp); gasBtn.addEventListener('pointercancel', gasUp);
      gasBtn.addEventListener('keydown', e => { if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); gas = true; gasBtn.classList.add('down'); } });
      gasBtn.addEventListener('keyup', gasUp);
      sirenBtn.addEventListener('click', () => {
        lights = !lights; sirenBtn.setAttribute('aria-pressed', String(lights));
        if(lights && ROOFS[c.roof].light === 'blue') sirenOn(); else sirenOff();
        if(ROOFS[c.roof].light === 'ramp' || ROOFS[c.roof].light === 'taxi') blip(lights ? [880, 1175] : [700, 520], 0.07);
      });

      // ---------- Vattenkanonen (brandbilen) ----------
      const vatBtn = el.querySelector('.bg-vatten');
      const NARA = 330, BAKOM = -70;   // hur långt fram och bak vattnet når, i världens enheter
      function vattenLjud(pa){ if(!pa){ if(spSnd){ const q = spSnd; spSnd = null; try{ q.g.gain.setTargetAtTime(0.0001, q.a.currentTime, 0.06); q.s.stop(q.a.currentTime + 0.4); }catch(e){} } return; } if(spSnd) return; const a = ctx(); if(!a) return; const s = a.createBufferSource(), l = a.createBiquadFilter(), h = a.createBiquadFilter(), g = a.createGain(); s.buffer = brusBuf(a); s.loop = true; l.type = 'lowpass'; l.frequency.value = 5200; h.type = 'highpass'; h.frequency.value = 480; g.gain.setValueAtTime(0.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(0.17, a.currentTime + 0.12); s.connect(l).connect(h).connect(g).connect(master); s.start(); spSnd = {a, s, g}; }
      function sprutaPa(v){ if(spola === v) return; spola = v; if(v) spT = 0; vatBtn.classList.toggle('down', v); vattenLjud(v); }
      if(vatBtn){ vatBtn.addEventListener('pointerdown', e => { e.preventDefault(); try{ vatBtn.setPointerCapture(e.pointerId); }catch(x){} sprutaPa(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => vatBtn.addEventListener(n, () => sprutaPa(false))); vatBtn.addEventListener('contextmenu', e => e.preventDefault()); }
      // Vattenstrålen: en båge från (x0, y0) till (x1, y1). k = hur mycket av bågen vattnet har hunnit
      function strale(x0, y0, x1, y1, hojd, k, sk){ const P = [], N = 16, m = Math.max(1, Math.ceil(N * k)); for(let i = 0; i <= m; i++){ const u = Math.min(k, i / N); P.push((x0 + (x1 - x0) * u).toFixed(1) + ' ' + (y0 + (y1 - y0) * u - hojd * 4 * u * (1 - u)).toFixed(1)); } const d = 'M' + P.join(' L'), D = (idT * 60).toFixed(0); return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#4fa8ec" stroke-opacity=".45" stroke-width="${11 * sk}"/><path d="${d}" stroke="#a9dcfb" stroke-opacity=".85" stroke-width="${6.5 * sk}"/><path d="${d}" stroke="#fff" stroke-opacity=".95" stroke-width="${2.6 * sk}" stroke-dasharray="${9 * sk} ${7 * sk}" stroke-dashoffset="${-D * 1.6 * sk % (16 * sk)}"/></g>`; }
      let idT = 0;
      // ---------- Drift, däckrök och nitro (tunern) ----------
      const drBtn = el.querySelector('.bg-drift'), noBtn = el.querySelector('.bg-nos');
      let drPa = false, sl = 0, slT = 0, nit = 0, nitLad = 1, vcap = 0, rokT = 0, rok = [], skrik = null, spEn = null, bakA = 0, tunNote = 0, zonK = -1;
      const vTak = dp => Math.max(dp.vmax * 1.05, vcap);
      function skrikLjud(k){ if(k < 0.05){ if(skrik){ const q = skrik; skrik = null; try{ q.g.gain.setTargetAtTime(0.0001, q.a.currentTime, 0.05); q.n.forEach(x => x.stop(q.a.currentTime + 0.4)); }catch(e){} } return; } const a = skrik ? skrik.a : ctx(); if(!a) return; if(!skrik){ const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(), o = a.createOscillator(), o2 = a.createOscillator(), og = a.createGain(), l = a.createOscillator(), lg = a.createGain(); s.buffer = brusBuf(a); s.loop = true; b.type = 'bandpass'; b.Q.value = 5; b.frequency.value = 1250; o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = 760; o2.frequency.value = 1148; l.frequency.value = 6.3; lg.gain.value = 46; l.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency); og.gain.value = 0.085; g.gain.value = 0.0001; s.connect(b).connect(g); o.connect(og); o2.connect(og); og.connect(b); g.connect(master); [s, o, o2, l].forEach(x => x.start()); skrik = {a, g, o, n: [s, o, o2, l]}; } skrik.g.gain.setTargetAtTime(0.34 * k, a.currentTime, 0.05); }
      function nitro(){ if(nit > 0 || nitLad < 1){ blip([260, 220], 0.05); return; } if(drive && !running){ note('Starta motorn först!'); blip([300], 0.06); return; } nit = 2.4; nitLad = 0; noBtn.classList.add('tom'); note('NITRO! 🔥'); say('Nitro!'); const a = ctx(); if(a){ const t = a.currentTime; brus(a, t, 0.5, 'highpass', 2400, 0.7, 0.30); brus(a, t + 0.08, 2.3, 'bandpass', 420, 0.7, 0.55, 900); brus(a, t + 0.08, 2.3, 'lowpass', 160, 0.8, 0.5); } }
      if(drBtn){ const pa = v => { drPa = v; drBtn.classList.toggle('down', v); }; drBtn.addEventListener('pointerdown', e => { e.preventDefault(); try{ drBtn.setPointerCapture(e.pointerId); }catch(x){} pa(true); if(!drive && !running) note('Starta motorn så kan du bränna däck!'); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => drBtn.addEventListener(n, () => pa(false))); drBtn.addEventListener('contextmenu', e => e.preventDefault()); noBtn.addEventListener('click', nitro); }
      function puff(x, y, vx, r){ if(rok.length < 64) rok.push({x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 5, vx, vy: -10 - Math.random() * 26, r, t: 0, L: 0.9 + Math.random() * 0.7}); }
      const rokSvg = (ox, k) => rok.map(p => { const u = p.t / p.L; return `<circle cx="${(p.x - ox).toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.r * (0.5 + u * 1.7) * k).toFixed(1)}" fill="url(#bgrok)" opacity="${(0.85 * Math.min(1, u * 9) * (1 - u * u)).toFixed(2)}"/>`; }).join('');
      const rokDef = () => `<defs><radialGradient id="bgrok"><stop offset="0" stop-color="${c.sp_rok || '#f4f6f8'}" stop-opacity=".95"/><stop offset=".5" stop-color="${c.sp_rok || '#f4f6f8'}" stop-opacity=".55"/><stop offset="1" stop-color="${c.sp_rok || '#f4f6f8'}" stop-opacity="0"/></radialGradient></defs>`;
      function tunNoll(){ drPa = false; sl = 0; nit = 0; vcap = 0; rok = []; spEn = null; skrikLjud(0); if(D3){ D3.sladda(0); D3.bil.nos = false; D3.bil.styr(0); } if(drBtn) drBtn.classList.remove('down'); }
      // Körs varje bildruta, både i verkstaden och på vägen
      function tunSteg(dt, svg){
        if(!D3) return; idT += dt; const branna = !drive && drPa && running && !washing, dr = drive && drPa && !air && Math.abs(v) > 55; sl += ((dr ? 1 : 0) - sl) * Math.min(1, dt * (dr ? 5 : 6)); if(sl < 0.004) sl = 0; slT += dt;
        if(nit > 0){ nit -= dt; if(drive && running && (!SHIFT || sel === 'D')) v += 620 * dt * Math.max(0, 1 - v / (DRIVE[c.engine].vmax * 1.6)); vcap = Math.max(vcap, v); } else { if(nitLad < 1){ nitLad = Math.min(1, nitLad + dt / 5); if(nitLad === 1){ noBtn.classList.remove('tom'); blip([880, 1320], 0.05); } } vcap = Math.max(0, vcap - 170 * dt); }
        D3.bil.nos = nit > 0; skrikLjud(branna ? 0.7 : sl * Math.min(1, Math.abs(v) / 190));
        if(sl > 0) v -= Math.sign(v) * 46 * sl * dt;
        const vink = sl * (0.72 + 0.13 * Math.sin(slT * 2.3)); D3.sladda(drive ? vink : 0); const sty = drive ? -vink * 0.62 : branna ? 0.10 * Math.sin(slT * 7) : 0; if(Math.abs((D3.bil.st0 || 0) - sty) > 0.002) D3.bil.styr(sty);
        rok.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 1.4; }); if(rok.length) rok = rok.filter(p => p.t < p.L); rokT -= dt;
        if(drive && sl > 0.25){ if(rokT <= 0){ rokT = 0.030; puff(carX - 8, groundY(carX) - 8, v * 0.42, 19); puff(carX + 6, groundY(carX) - 3, v * 0.30, 14); }
          if(!spEn || carX - spEn[1] > 60 || carX < spEn[0]){ spEn = [carX, carX]; SPAR.push(spEn); if(SPAR.length > 40) SPAR.shift(); } spEn[1] = Math.max(spEn[1], carX);
          for(let k = Math.floor((carX - ITEM_X0) / ITEM_SP) - 1; k <= Math.floor((carX - ITEM_X0) / ITEM_SP) + 2; k++){ const it = itemAt(k); if(!it || it.kind !== 'drift') continue; const x = carX + 50; if(x < it.x + ZL[0] || x > it.x + ZL[1]) continue; const f0 = ZON.get(k) || 0; if(f0 >= 1) continue; const f1 = Math.min(1, f0 + dt / (level === 'big' ? 1.05 : 0.65)); ZON.set(k, f1); if(f1 === 1){ collect({k}, false); const ord = ['Vilken drift! 🌀', 'Snyggt sladdat! 🔥', 'Publiken jublar! 👏'][k % 3]; note(ord); say(ord.replace(/[^a-zåäö! ]/gi, '')); } } } else spEn = null;
        // Tipsa vid de två första zonerna
        if(drive && tunNote < 2 && !drPa){ const k = Math.round((carX + 150 - ITEM_X0) / ITEM_SP), it = itemAt(k); if(it && it.kind === 'drift' && k !== zonK && Math.abs(it.x - carX - 150) < 130){ zonK = k; tunNote++; note('Driftzon! Håll in DRIFT 🌀'); say('Driftzon! Håll in drift!'); } }
        if(!drive && svg){ if(branna){ bakA += dt * 34; D3.bil.bakhjul(bakA); D3.smutsig(); if(rokT <= 0){ rokT = 0.05; { const [p] = [-0.86, 0.86].map(z => D3.punkt([-1.42, 0.06, z])).sort((a, b) => b[1] - a[1]); puff((p[0] - ox3) / u3, (p[1] - oy3) / u3, -26 + Math.random() * 40, 20); } } } let g = svg.querySelector('.bg-rok'); if(rok.length){ if(!g){ g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'bg-rok'); svg.append(g); } g.innerHTML = rokDef() + rokSvg(0, 1.3); } else if(g) g.remove(); }
      }
      // Närmaste eld inom räckhåll
      function malEld(){ let b = null, bd = 1e9; const x = carX + 90; for(let k = Math.floor((x + BAKOM - ITEM_X0) / ITEM_SP) - 1; k <= Math.floor((x + NARA - ITEM_X0) / ITEM_SP) + 1; k++){ const it = itemAt(k); if(!it || it.kind !== 'eld' || ELD.get(k) === 0) continue; const d = it.x - x; if(d > BAKOM && d < NARA && Math.abs(d) < bd){ b = it; bd = Math.abs(d); } } return b; }
      function spolaSteg(dt){
        idT += dt; if(!spola) return ''; spT += dt; const q = Math.min(1, spT / 0.32);
        const G = wheelGeo(type, c), M = D3 ? D3.bil.munstycke : [2.8, 1, 0], hx = x3(type, M[0]) - G.wh[0].x, hy = y3(type, M[1]) - lyft() - G.ground, s = CAR_SCALE, ca = Math.cos(slope), sa = Math.sin(slope), yr = air ? air.y : groundY(carX), x0 = carX + s * (hx * ca - hy * sa), y0 = yr + s * (hx * sa + hy * ca), it = malEld(), x1 = it ? it.x : x0 + 210, y1 = it ? groundY(it.x) - 48 : groundY(x0 + 210) - 4;
        if(q >= 1){ if(it){ const h0 = ELD.has(it.k) ? ELD.get(it.k) : 1, h1 = Math.max(0, h0 - dt / (level === 'big' ? 1.9 : 1.0)); ELD.set(it.k, h1); if(h1 === 0){ collect({k: it.k}, false); note(['Släckt! 🚒 Bra jobbat!', 'Elden är släckt! 👏', 'Släckt! Alla är räddade! 🚒'][it.k % 3]); say('Släckt!'); } }
          for(let i = 0; i < 2; i++){ const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, sp = 50 + Math.random() * 110; drops.push({x: x1 + (Math.random() - 0.5) * 26, y: y1 + (Math.random() - 0.5) * 14, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.3, col: Math.random() < 0.5 ? '#bfe6fb' : '#7cc0f2', r: 1.4 + Math.random() * 2.2}); } }
        return strale(x0 - spCam, y0, x1 - spCam, y1, 26 + Math.abs(x1 - x0) * 0.13, q, 1);
      }
      // De två första bränderna: berätta vad man ska göra
      function brandTips(){ if(!BRAND || spNote >= 2 || spola) return; const it = malEld(); if(!it || it.k === spEld) return; spEld = it.k; spNote++; note('Det brinner! Bromsa och håll in SPRUTA 💦'); say('Det brinner! Bromsa och spruta vatten!'); }
      let spCam = 0, spEld = -1;
      // I verkstaden sprutar vattnet i en båge ut ur bilden
      function spolaVerk(dt, svg){ let g = svg.querySelector('.bg-vat'); if(!spola || washing || !D3){ if(g) g.remove(); return; } if(!g){ g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'bg-vat'); svg.append(g); } idT += dt; spT += dt; const p = D3.bil.munstycke, a = D3.punkt(p), b = D3.punkt([p[0] - 0.6, p[1], p[2]]), ux = x => (x - ox3) / u3, uy = y => (y - oy3) / u3, x0 = ux(a[0]), y0 = uy(a[1]), dir = Math.sign(a[0] - b[0]) || 1, kort = Math.min(1, Math.abs(a[0] - b[0]) / u3 / 53); g.innerHTML = strale(x0, y0, x0 + dir * (120 + 260 * kort), y0 + 190, 85, Math.min(1, spT / 0.4), 1.5); }

      // Varvtal, skakning, rök och blinkande ljus.
      function frame(t){
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
        const e = E(), svg = carEl.querySelector('svg');
        if(drive) driveStep(dt);
        if(BRAND && svg && !drive) spolaVerk(dt, svg);
        if(TUN) tunSteg(dt, svg);
        if(washFx.length) washStep(dt);
        if(running && kran > 0){ kran -= dt; rpm = 210 + 50 * Math.sin(t / 38); }
        else if(running){
          if(kranat){ kranat = false; rpm = e.idle * 2.1; }
          const g0 = gear;
          if(drive && SHIFT && (sel === 'P' || sel === 'N')){
            const target = gas ? e.max : e.idle;
            rpm += (target - rpm) * Math.min(1, dt * (gas ? 2.4 : 1.6));
            if(gas && rpm > e.max * 0.97) rpm = e.max * 0.9;
          }else if(drive && SHIFT && sel === 'R'){
            const target = e.cyl ? e.idle + (e.max * 0.5 - e.idle) * Math.min(1, Math.abs(v) / REV) * (gas ? 1 : 0.4) : Math.abs(v) / REV * e.max * 0.3;
            rpm += (target - rpm) * Math.min(1, dt * 6);
          }else if(drive){
            // Varvtalet följer farten. Förbränningsmotorerna har fem växlar; elmotorn har ingen växellåda.
            const dp = DRIVE[c.engine], sp = Math.abs(v);
            let target;
            if(!e.cyl) target = sp / dp.vmax * e.max * 0.95 + (gas ? e.max * 0.05 : 0);
            else{
              const gr = dp.vmax / 5; gear = Math.min(5, Math.floor(sp / gr) + 1);
              const frac = Math.min(1, (sp - (gear - 1) * gr) / gr);
              target = sp < 5 && !gas ? e.idle : e.idle + (e.max * 0.9 - e.idle) * (gas ? 0.3 + 0.7 * frac : 0.12 + 0.5 * frac);
            }
            rpm += (target - rpm) * Math.min(1, dt * 6);
          }else{
            const target = gas ? e.max : e.idle;
            rpm += (target - rpm) * Math.min(1, dt * (gas ? 2.4 : 1.6));
            if(gas && rpm > e.max * 0.97) rpm = e.max * 0.9;          // varvbegränsare
          }
          idleT = gas || drive && Math.abs(v) > 5 || rpm > (e.idle || 0) * 1.3 + 200 ? 0 : idleT + dt;
          if(drive && gear > g0 && e.cyl) vaxlar = 0.16; vaxlar -= dt;
          engineSet(e, rpm, Math.max(0, Math.min(1, (idleT - 3) / 3)), gas && vaxlar <= 0, dt);
        }else rpm += (0 - rpm) * Math.min(1, dt * 3);
        fuelStep(dt, t);
        drawTach();
        if(D3){ D3.varv(running ? rpm : 0, running && e.max ? rpm / e.max : 0); D3.steg(dt); }
        if(svg){
          const shake = svg.querySelector('.bg-shake');
          if(shake){
            const amp = running && e.cyl ? 0.5 + (rpm / e.max) * 1.4 : 0;
            if(MON && D3){ // Karossen gungar på fjädrarna: mjukt och länge
              const mal = air ? 11 : drive ? 0 : gas && running ? 3.5 : 0; fjV += ((mal - fjY) * 120 - fjV * 6.5) * dt; fjY = Math.max(-20, Math.min(16, fjY + fjV * dt)); const sy = amp ? Math.sin(t / 1000 * (e.cyl ? 40 + rpm / 60 : 0)) * amp * 0.6 : 0; if(amp || shake.__amp || Math.abs(fjV) > 0.4 || Math.abs(fjY - mal) > 0.1) D3.skaka(sy + fjY); shake.__amp = amp; }
            else if(amp || shake.__amp){ const sy = Math.sin(t / 1000 * (e.cyl ? 40 + rpm / 60 : 0)) * amp; if(D3) D3.skaka(sy * 0.6); else shake.setAttribute('transform', `translate(0 ${sy.toFixed(2)})`); shake.__amp = amp; }
          }
          // rök vid höga varv
          puffT -= dt;
          const smoke = svg.querySelector('.bg-smoke');
          if(smoke && running && e.pipes && rpm > e.max * 0.55 && puffT <= 0){
            puffT = 0.12;
            const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            let ex = T.exhaust[0] - 16, ey = T.exhaust[1] - 4 - (c.height || 0) * HEIGHT.step;
            if(D3 && drive){ ex = x3(type, AV[0] + (D3.bil.avx || 0)); ey = y3(type, AV[1]) - lyft(); }
            else if(D3){ const a = D3.punkt([AV[0] + (D3.bil.avx || 0), AV[1], 0]), b = D3.punkt([0, AV[1], 0]); ex = (a[0] - ox3) / u3; ey = (a[1] - oy3) / u3; p.dataset.d = a[0] > b[0] ? -1 : 1; }
            p.setAttribute('cx', ex); p.setAttribute('cy', ey); p.setAttribute('r', 5);
            p.setAttribute('fill', e.big ? '#555' : '#9aa3ad'); p.setAttribute('opacity', '.7'); p.dataset.age = 0;
            smoke.append(p);
          }
          smoke && smoke.querySelectorAll('circle').forEach(p => {
            const age = +p.dataset.age + dt; p.dataset.age = age;
            p.setAttribute('cx', (+p.getAttribute('cx') - 60 * dt * (+p.dataset.d || 1)).toFixed(1)); p.setAttribute('cy', (+p.getAttribute('cy') - 18 * dt).toFixed(1));
            p.setAttribute('r', (5 + age * 22).toFixed(1)); p.setAttribute('opacity', Math.max(0, 0.7 - age).toFixed(2));
            if(age > 0.7) p.remove();
          });
          blinkT += dt;
          if(blinker !== 'off'){
            indT += dt;
            const phase = Math.floor(indT / 0.38) % 2 === 0;
            if(phase !== indOn){ indOn = phase; blip([indOn ? 1600 : 1150], 0.035); }
          }else indOn = false;
          // Blinkers och backljus skrivs bara när de ändras (svg byts ut när bilen ritas om, därför jämförs per svg).
          const revOn = drive && (SHIFT ? sel === 'R' : v < -1);
          if(svg.__ind !== indOn){ svg.__ind = indOn; if(D3) D3.blink({ind: indOn});
            svg.querySelectorAll('.bg-ind').forEach(x => x.setAttribute('fill', indOn ? '#ffb020' : '#9a6a20'));
            svg.querySelectorAll('.bg-indg').forEach(x => x.setAttribute('opacity', indOn ? '1' : '0')); }
          if(svg.__rev !== revOn){ svg.__rev = revOn; if(D3) D3.blink({rev: revOn});
            svg.querySelectorAll('.bg-rev').forEach(x => x.setAttribute('fill', revOn ? '#ffffff' : '#cfd3d8'));
            svg.querySelectorAll('.bg-revg').forEach(x => x.setAttribute('opacity', revOn ? '1' : '0')); }
          if(D3){ const f = Math.floor(blinkT * 3) % 2, k = lights + '|' + (lights ? f : 0); if(k !== tak3){ tak3 = k; D3.blink({roof: lights, fas: f}); } }
          const roof = svg.querySelector('.bg-roof');
          if(roof){
            const kind = ROOFS[c.roof].light, steady = kind === 'ramp' || kind === 'taxi';
            roof.classList.toggle('bg-lit', lights && steady);
            roof.classList.toggle('bg-blink-a', lights && !steady && Math.floor(blinkT * 3) % 2 === 0);
            roof.classList.toggle('bg-blink-b', lights && !steady && Math.floor(blinkT * 3) % 2 === 1);
          }
        }
      }
      raf = requestAnimationFrame(frame);

      // ---------- Köra i världen ----------
      let night = !!st.night;
      const nightBtn = el.querySelector('[data-a="night"]'), brakeBtn = el.querySelector('.bg-brake');
      function applySky(){
        const w = carEl.querySelector('.bg-world'); if(!w) return;
        worldKey = backKey = '';
        w.querySelector('.w-car').style.filter = night ? 'brightness(.8)' : '';
        nightBtn.textContent = night ? '☀️ Dag' : '🌙 Natt';
        nightBtn.setAttribute('aria-label', night ? 'Byt till dag' : 'Byt till natt');
      }
      nightBtn.addEventListener('click', () => { night = !night; st.night = night; save(); applySky(); if(D3) drawCar(); blip(night ? [523, 392] : [392, 523], 0.07); say(night ? 'Natt' : 'Dag'); });
      function enterDrive(){
        KROSS.clear(); ELD.clear(); if(TUN){ tunNoll(); ZON.clear(); SPAR.length = 0; tunNote = 0; zonK = -1; } wl = 0; fjY = fjV = 0; spNote = 0; spEld = -1;
        if((MON || BRAND) && D3 && !SKROT.length) [['suv', '#b9562e'], ['lastbil', '#8fa36a'], ['suv', '#7f93a8'], ['sport', '#c9a23a']].forEach(([t, col]) => SKROT.push({vant: 0, duk: BIL3D.miniatyr(t, Object.assign({}, STD, DEFAULTS[t], SPECIAL[t].defaults, {color: col, livery: 'ingen', roof: 'inget', wing: 'ingen', wheels: 'standard', dirt: Array(DIRT_N).fill(0.7)}), 'skrot', null, smuts3(t), true)}));
        drive = true; v = 0; carX = 0; brake = false; el.classList.add('driving');
        const old = carEl.querySelector('svg'); if(old) old.remove();
        carEl.insertAdjacentHTML('afterbegin', worldSvg());
        applySky(); drawCar(); updateWorld(0);
        setSel('P', true);
        note(SHIFT ? (running ? 'Lägg i D och tryck på GAS!' : 'Starta motorn, lägg i D och tryck på GAS!') : running ? 'Tryck på GAS för att köra!' : 'Starta motorn och tryck på GAS!');
      }
      function exitDrive(){ if(vatBtn) sprutaPa(false); if(TUN) tunNoll(); drive = false; v = 0; brake = false; el.classList.remove('driving'); brakeBtn.classList.remove('down'); drawCar(); }
      el.querySelector('[data-a="drive"]').addEventListener('click', () => { blip([523, 659, 784], 0.08); enterDrive(); });
      el.querySelector('[data-a="garage"]').addEventListener('click', exitDrive);
      brakeBtn.addEventListener('pointerdown', e => { e.preventDefault(); brake = true; brakeBtn.classList.add('down'); brakeBtn.setPointerCapture && brakeBtn.setPointerCapture(e.pointerId); });
      const brakeUp = () => { brake = false; brakeBtn.classList.remove('down'); };
      brakeBtn.addEventListener('pointerup', brakeUp); brakeBtn.addEventListener('pointercancel', brakeUp);
      // Piltangenter: höger = gas, vänster = broms (bra vid test på dator).
      function onKey(ev){
        if(!drive) return;
        const down = ev.type === 'keydown';
        if(ev.key === 'ArrowRight'){ if(running){ gas = down; gasBtn.classList.toggle('down', down); } ev.preventDefault(); }
        if(drBtn && ev.key === ' '){ drPa = down; drBtn.classList.toggle('down', down); ev.preventDefault(); }
        if(noBtn && down && /^n$/i.test(ev.key) && !SHIFT) nitro();
        if(vatBtn && ev.key === ' '){ sprutaPa(down); ev.preventDefault(); }
        if(ev.key === 'ArrowLeft'){ brake = down; brakeBtn.classList.toggle('down', down); ev.preventDefault(); }
        if(SHIFT && down && /^[prnd]$/i.test(ev.key)) setSel(ev.key.toUpperCase());
      }
      window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKey);

      // Fysik: gas ger kraft som avtar mot toppfarten, luftmotstånd, backarna drar och bromsen
      // stannar bilen. Håller man inne bromsen när bilen står och motorn går backar den sakta.
      function driveStep(dt){
        const dp = DRIVE[c.engine], canGo = running && tank() > 0;
        if(SHIFT){ shiftStep(dt, dp, canGo); const x0 = carX; carX += v * dt; worldStep(dt, x0); updateWorld(dt); brandTips(); return; }
        let a = 0;
        if(gas && canGo) a += dp.acc * Math.max(0, 1 - Math.max(0, v) / dp.vmax);
        a -= 0.22 * v;
        if(!gas && Math.abs(v) > 1) a -= Math.sign(v) * 40;          // rullmotstånd: bilen rullar ut
        if(!(brake && Math.abs(v) < 1)) a += 380 * Math.sin(fys);   // y växer nedåt: nedförsbacke framåt = positiv lutning = rullar framåt
        v += a * dt;
        // Bromsen stannar bilen. Först när bilen stått still med bromsen nere i 0,7 sekunder backar den,
        // och då högst 30 km/h.
        if(brake){
          if(v > 4 || !canGo || stillT < 0.7){ const d = 650 * dt; v = Math.abs(v) <= d ? 0 : v - Math.sign(v) * d; }
          else v = Math.max(-REV, v - 120 * dt);
          stillT = Math.abs(v) < 1 ? stillT + dt : v < 0 ? stillT : 0;
        }else stillT = 0;
        if(!gas && !brake && Math.abs(v) < 8 && Math.abs(fys) < 0.04) v = 0;
        v = Math.max(-REV, Math.min(vTak(dp), v));
        const x0 = carX;
        carX += v * dt;
        worldStep(dt, x0);
        updateWorld(dt);
        brandTips();
      }

      // ---------- Saker längs vägen ----------
      const hud = el.querySelector('.bg-hud');
      const paintHud = () => { hud.querySelector('b').textContent = st.stars || 0; };
      paintHud();
      function addDirt(n, amount){
        c.dirt = (c.dirt && c.dirt.length === DIRT_N) ? c.dirt : Array(DIRT_N).fill(0);
        for(let i = 0; i < n; i++){ const k = Math.floor(Math.random() * DIRT_N); c.dirt[k] = Math.min(1, c.dirt[k] + amount); }
        paintDirty(); save(); drawCar();
        if(!dirtNote && c.dirt.filter(v => v > 0.3).length >= 4){ dirtNote = true; setTimeout(() => note('Bilen är lerig! Tvätta den i verkstan 🧽'), 900); }
      }
      function splash(x, kind, big){
        const col = kind === 'mud' ? '#7a5230' : '#7cc0f2', n = big ? 26 : 14, y = groundY(x) + 2;
        for(let i = 0; i < n; i++){ const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, sp = (big ? 260 : 170) * (0.5 + Math.random());
          drops.push({x: x + (Math.random() - 0.5) * 30, y, vx: Math.cos(a) * sp + v * 0.2, vy: Math.sin(a) * sp, life: 0.7 + Math.random() * 0.3, col, r: 2 + Math.random() * 3}); }
        const a = ctx(); if(a){ const t = a.currentTime, len = Math.floor(a.sampleRate * 0.35), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
          for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
          const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); src.buffer = buf; f.type = 'lowpass'; f.frequency.value = kind === 'mud' ? 700 : 1800; g.gain.value = big ? 0.5 : 0.3;
          src.connect(f).connect(g).connect(master); src.start(t); }
      }
      function collect(it, high){
        got.add(it.k + (high ? 'h' : ''));
        st.stars = (st.stars || 0) + 1; paintHud(); hud.classList.remove('bump'); void hud.offsetWidth; hud.classList.add('bump');
        blip(high ? [784, 988, 1175, 1568, 2093] : [988, 1319, 1760], 0.09);
        if(st.stars % 10 === 0){ say(st.stars + ' stjärnor!'); note(`⭐ ${st.stars} stjärnor!`); }
        else if(high) note('Wow, vilket hopp! ⭐');
        save();
      }
      // Skrotbilen trycks ihop: plåt som knycklas, glas som flyger och en tung duns
      function krasch(x){
        const y = groundY(x) - 14; for(let i = 0; i < 16; i++){ const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, sp = 120 + Math.random() * 190; drops.push({x: x + (Math.random() - 0.5) * 44, y, vx: Math.cos(a) * sp + v * 0.15, vy: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.4, col: ['#d8f0fa', '#ffffff', '#ffc21e', '#8a929c'][i % 4], r: 1.2 + Math.random() * 1.8}); }
        const a = ctx(); if(!a) return; const t = a.currentTime; brus(a, t, 0.30, 'lowpass', 900, 0.8, 0.5, 220); brus(a, t + 0.02, 0.22, 'bandpass', 2600, 1.2, 0.20, 900); for(let i = 0; i < 4; i++) brus(a, t + 0.05 + i * 0.055 + Math.random() * 0.03, 0.05, 'bandpass', 1400 + Math.random() * 2600, 6, 0.22); const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.22); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g).connect(master); o.start(t); o.stop(t + 0.32);
      }
      // Damm runt hjulen när monstertrucken landar
      function damm(hard){ const G = wheelGeo(type, c), wb = (G.wh[1].x - G.wh[0].x) * CAR_SCALE; for(let i = 0; i < (hard ? 30 : 16); i++){ const x = carX + (i & 1 ? wb : 0), d = Math.random() < 0.5 ? -1 : 1; drops.push({x: x + d * 20, y: groundY(x) - 2, vx: d * (40 + Math.random() * 130) + v * 0.3, vy: -30 - Math.random() * 120, life: 0.4 + Math.random() * 0.4, col: '#cdb08a', r: 2.5 + Math.random() * 4}); } const a = ctx(); if(a) brus(a, a.currentTime, 0.28, 'lowpass', 260, 0.9, hard ? 0.7 : 0.4, 80); }
      // Körs varje bildruta i körläget efter att bilen flyttats: hopp, pölar, stjärnor och smuts.
      function worldStep(dt, x0){
        const G = wheelGeo(type, c), s = CAR_SCALE, wb = (G.wh[1].x - G.wh[0].x) * s;
        const cx0 = x0 + wb / 2, cx1 = carX + wb / 2, xf0 = x0 + wb, xf1 = carX + wb;
        const kLo = Math.floor((Math.min(x0, carX) - ITEM_X0) / ITEM_SP) - 1, kHi = Math.floor((Math.max(xf0, xf1) - ITEM_X0) / ITEM_SP) + 1;
        const cross = (a, b, x) => (a < x && b >= x) || (a > x && b <= x);
        for(let k = kLo; k <= kHi; k++){
          const it = itemAt(k); if(!it) continue;
          if(it.kind === 'star' && !got.has(k + '') && cross(cx0, cx1, it.x)) collect(it, false);
          if(it.kind === 'ramp'){
            // Hopp: när framhjulet når rampens topp i god fart lyfter bilen.
            if(!air && v > (MON ? 150 : 190) && cross(xf0, xf1, it.x + (MON ? 80 : 60))){ air = {y: groundY(carX), vy: MON ? -Math.min(480, 120 + v * 0.8) : -Math.min(560, v * 0.95), ang: MON ? Math.max(-0.42, slope) : slope}; blip([392, 523], 0.06); }
            const hx = it.x + 250;
            if(!got.has(k + 'h') && cross(cx0, cx1, hx) && air && groundY(hx) - air.y > 34) collect({k}, true);
          }
          if(it.kind === 'skrot' && Math.abs(v) > 5){
            const K = KROSS.get(k) || [0, 0, 0]; let ny = false;
            for(let i = 0; i < 3; i++){ const p = it.x + (i - 1) * SKROT_B; if(K[i]){ K[i] = Math.min(1, K[i] + dt * 9); continue; }
              if(!air && [p - 26, p + 26].some(e => cross(xf0, xf1, e) || cross(x0, carX, e))){ K[i] = 0.2; ny = true; krasch(p); fjV += 60; } }
            KROSS.set(k, K);
            if(ny && K.every(q => q > 0) && !got.has(k + '')){ collect({k}, false); note('KRASCH! 💥 Alla bilarna är platta!'); }
          }
          if((it.kind === 'water' || it.kind === 'mud' || it.kind === 'deep') && !air && Math.abs(v) > 30){
            const hitR = cross(x0, carX, it.x), hitF = cross(xf0, xf1, it.x);
            if(hitF || hitR){
              const deep = it.kind === 'deep', snorkel = type === 'suv' && c.sp_snorkel === 'ja';
              splash(it.x, it.kind === 'mud' ? 'mud' : 'water', deep || MON);
              if(it.kind === 'mud') addDirt(hitF ? 4 : 3, 0.45);
              if(deep && hitF){ if(snorkel) note('Snorkeln klarar det! 🤿'); else { v *= 0.45; note('Plask! Så djupt! 💦'); } }
            }
          }
        }
        // Hoppet: tyngdkraften drar ned bilen tills bakhjulet når vägen igen.
        if(air){
          air.vy += 720 * dt; air.y += air.vy * dt; air.ang += (0.1 - air.ang) * Math.min(1, dt * 2.2);
          if(air.vy > 0 && air.y >= groundY(carX)){ const hard = air.vy > 380; if(MON){ fjV -= Math.min(520, air.vy * 1.15); const G2 = Math.atan2(groundY(xf1) - groundY(carX), wb); wl = Math.max(-0.35, Math.min(0.45, G2 - air.ang)); damm(hard); } air = null; blip(hard ? [110, 80] : [140], 0.12); if(hard) note('Duns! 💥'); }
        }
        // Lite smuts när man kör långt.
        distAcc += Math.abs(carX - x0);
        if(distAcc > 3000){ distAcc = 0; addDirt(1, 0.12); }
        // Stänk: små droppar som faller.
        drops.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 900 * dt; p.life -= dt; }); drops = drops.filter(p => p.life > 0);
      }

      // Stor nivå: P står still, R backar med gasen, N rullar fritt och D kör framåt.
      // Bromsen stannar bilen i alla lägen men backar aldrig.
      function shiftStep(dt, dp, canGo){
        if(sel === 'P'){ v = 0; return; }
        let a = 0;
        if(gas && canGo && sel === 'D') a += dp.acc * Math.max(0, 1 - Math.max(0, v) / dp.vmax);
        if(gas && canGo && sel === 'R') a -= 180 * Math.max(0, 1 - Math.max(0, -v) / REV);
        a -= 0.22 * v;
        if(!(gas && (sel === 'D' || sel === 'R')) && Math.abs(v) > 1) a -= Math.sign(v) * 40;
        if(!(brake && Math.abs(v) < 1)) a += 380 * Math.sin(fys);   // y växer nedåt: nedförsbacke framåt = positiv lutning = rullar framåt
        v += a * dt;
        if(brake){ const d = 650 * dt; v = Math.abs(v) <= d ? 0 : v - Math.sign(v) * d; }
        if(!gas && !brake && Math.abs(v) < 8 && Math.abs(fys) < 0.04) v = 0;
        v = Math.max(sel === 'R' ? -REV : -dp.vmax, Math.min(vTak(dp), v));
      }
      const gearBtns = el.querySelectorAll('.bg-gear');
      function setSel(g, quiet){
        if(g === sel) return;
        if((g === 'P' || g === 'R') && Math.abs(v) * KMH > 5){ note('Stanna bilen först!'); blip([300], 0.06); return; }
        if(g === 'D' && v < -3 || g === 'R' && v > 3){ note('Stanna bilen först!'); blip([300], 0.06); return; }
        sel = g;
        gearBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
        if(!quiet){ blip([520, 700], 0.06); say({P: 'Parkering', R: 'Back', N: 'Neutral', D: 'Kör'}[g]); }
      }
      gearBtns.forEach(b => b.addEventListener('click', () => setSel(b.dataset.g)));

      // Hastighetsmätare som varvräknaren: 0–240 km/h med farten i siffror och växeln i mitten.
      const speedo = el.querySelector('.bg-speedo');
      function drawSpeedo(){
        const kmh = Math.abs(v) * KMH, MAXK = 240, k = Math.min(1, kmh / MAXK), ang = Math.PI * (1 - k);
        const gk = SHIFT ? sel + gear : (v < -2 ? 'R' : gear), key = Math.round(kmh * 2) + '|' + gk + '|' + c.engine;
        if(key === speedKey) return; speedKey = key;
        const nx = 100 + Math.cos(ang) * 74, ny = 104 - Math.sin(ang) * 74;
        const ticks = Array.from({length: 7}, (_, i) => { const a = Math.PI * (1 - i / 6);
          return `<text x="${(100 + Math.cos(a) * 64).toFixed(1)}" y="${(104 - Math.sin(a) * 64 + 0.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#e6ecf4" font-family="system-ui,sans-serif">${i * 40}</text>`; }).join('');
        const minor = Array.from({length: 25}, (_, i) => { const a = Math.PI * (1 - i / 24), r1 = i % 4 ? 80 : 76;
          return `<line x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(104 - Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * 86).toFixed(1)}" y2="${(104 - Math.sin(a) * 86).toFixed(1)}" stroke="#9aa3ad" stroke-width="${i % 4 ? 1.5 : 2.5}"/>`; }).join('');
        const g = SHIFT ? (sel === 'D' ? (E().cyl ? 'D' + gear : 'D') : sel) : (v < -2 ? 'R' : !E().cyl ? 'E' : String(gear));
        speedo.innerHTML = `<defs><linearGradient id="bgdial2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4554"/><stop offset=".5" stop-color="#1a212b"/><stop offset="1" stop-color="#0c1016"/></linearGradient><linearGradient id="bgbez2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#8b95a0"/><stop offset="1" stop-color="#d9dfe6"/></linearGradient></defs><path d="M10 107 A90 90 0 0 1 190 107 Z" fill="url(#bgdial2)" stroke="url(#bgbez2)" stroke-width="5" stroke-linejoin="round"/><path d="M20 78 A84 84 0 0 1 180 78 A110 110 0 0 0 20 78 Z" fill="#fff" opacity=".07"/>${minor}${ticks}
          <line x1="100" y1="104" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#4fa8ff" stroke-width="9" stroke-linecap="round" opacity=".28"/><line x1="100" y1="104" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#4fa8ff" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="104" r="8" fill="#11151b" stroke="#c3cad3" stroke-width="2.4"/>
          <text x="100" y="74" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${Math.round(kmh)}</text>
          <text x="100" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#9fd0ff" font-family="system-ui,sans-serif">km/h · ${g}</text>`;
      }

      // Ritar världen runt bilen: himmel, berg, träd och hus, gatlyktor, väg och bilen själv.
      function updateWorld(dt){
        const w = carEl.querySelector('.bg-world'); if(!w) return;
        const cw0 = carEl.clientWidth, ch0 = carEl.clientHeight, q0 = Math.max(cw0 / 800, ch0 / 400) || 1;
        const camX = carX - Math.max(230, 400 - cw0 / q0 / 2 + 62), n = night;   // på stående skärm syns bara mitten av världen, så bilen flyttas in dit
        spCam = camX; const vat = BRAND ? spolaSteg(dt || 0) : '';
        paintWorld(camX, dt);
        const wk = [camX.toFixed(1), n, wl.toFixed(3), vat || rok.length || sl ? idT : 0, lights, lamps, fogF, fogR, neonLit, c.neon, c.roof, c.height, c.wsize, lights && Math.floor(blinkT * 3) % 2, air ? air.y.toFixed(1) : '', drops.length, got.size].join('|');
        if(wk === worldKey && dt !== 0) return; worldKey = wk;
        // I luften ligger skuggan kvar på vägen och blir mindre ju högre bilen är
        const skw = (T.wheels[1][0] - T.wheels[0][0]) * CAR_SCALE; let skg = ''; if(D3) D3.skugga(!air); if(air){ const sx = carX + skw / 2, sy = groundY(sx), hj = Math.max(0, sy - air.y), k = Math.max(0.45, 1 - hj / 320); skg = `<ellipse cx="${(sx - camX).toFixed(1)}" cy="${(sy + 3).toFixed(1)}" rx="${(skw * 0.72 * k).toFixed(1)}" ry="${(6 * k).toFixed(1)}" transform="rotate(${(Math.atan2(groundY(sx + 20) - groundY(sx - 20), 40) * 57.3).toFixed(1)} ${(sx - camX).toFixed(1)} ${sy.toFixed(1)})" fill="#0a0e16" opacity="${(0.42 * k).toFixed(2)}"/>`; }
        w.querySelector('.w-fx').innerHTML = skg + vat + (rok.length ? rokDef() + rokSvg(camX, 1) : '') + drops.map(p => `<circle cx="${(p.x - camX).toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}" fill="${p.col}" opacity="${Math.min(1, p.life * 1.4).toFixed(2)}"/>`).join('');
        // Bilen: bakhjulet står på vägen vid carX och framhjulet där vägen är längre fram.
        const G = wheelGeo(type, c), s = CAR_SCALE, rx = G.wh[0].x, fx = G.wh[1].x;
        const xr = carX, xf = carX + (fx - rx) * s;
        let yr, yf, deg;
        if(air){ yr = air.y; yf = yr + Math.tan(air.ang) * (xf - xr); slope = fys = fysF = air.ang; deg = air.ang * 180 / Math.PI; }
        else { yr = groundY(xr); yf = groundY(xf); slope = fys = Math.atan2(yf - yr, xf - xr);
          if(MON){ // Monstertrucken reser sig på bakhjulen när den tar i, och fjädrarna känner av vägen
            const m = gas && running && tank() > 0 && v > 12 && v < 250 && (!SHIFT || sel === 'D') ? 0.24 * Math.min(1.2, DRIVE[c.engine].acc / 360) * Math.min(1, (260 - v) / 120) : 0; wl += (m - wl) * Math.min(1, dt * (m > wl ? 3.2 : 5)); fjV += (fys - fysF) * Math.abs(v) * 0.9; fysF = fys; slope = fys - wl; yf = yr + Math.tan(slope) * (xf - xr); }
          deg = slope * 180 / Math.PI; }
        w.querySelector('.w-car').setAttribute('transform', `translate(${(xr - camX).toFixed(1)} ${yr.toFixed(1)}) rotate(${deg.toFixed(2)}) scale(${s}) translate(${-rx} ${-G.ground})`);
        if(D3){ const cw = carEl.clientWidth, ch = carEl.clientHeight, q = Math.max(cw / 800, ch / 400); D3.vag(((xr + xf) / 2 - camX) * q + (cw - 800 * q) / 2, (yr + yf) / 2 * q + (ch - 400 * q) / 2, slope, M3 * s * q, cw, ch);
          if(D3.bil.led && !air){ const L = D3.bil.led, e = M3 * s, xh = xr - (L.h - DATA3[type].bh) * e, xa = xh - L.a * e, yh = yr + (xh - xr) * Math.tan(slope), ya = groundY(xa); D3.slap(-(Math.atan2(yh - ya, xh - xa) - slope)); } }
        // Hjulen snurrar i takt med farten.
        wheelA += v * dt / (G.wh[0].R * s) * 180 / Math.PI;
        if(D3) D3.rulla((wheelA % 360) * Math.PI / 180);
        w.querySelectorAll('.bg-wh').forEach(h => h.setAttribute('transform', `${h.dataset.t} rotate(${(wheelA % 360).toFixed(1)})`));
        // Strålkastarnas ljus på vägen på natten.
        let beam = '';
        if(n && lamps !== 'av'){
          const ca = Math.cos(slope), sa = Math.sin(slope), hx = Q.head[0] - rx, hy = Q.head[1] - lyft() - G.ground;
          const wx = xr - camX + s * (hx * ca - hy * sa), wy = yr + s * (hx * sa + hy * ca);
          const L = lamps === 'hel' ? 420 : 230, sp = lamps === 'hel' ? 75 : 40, b = slope + (lamps === 'hel' ? 0 : 0.12);
          const ex = wx + L * Math.cos(b), ey = wy + L * Math.sin(b);
          beam = `<path d="M${wx.toFixed(1)} ${(wy - 3).toFixed(1)} L${(ex + sp * Math.sin(b)).toFixed(1)} ${(ey - sp * Math.cos(b)).toFixed(1)} L${(ex - sp * Math.sin(b)).toFixed(1)} ${(ey + sp * Math.cos(b)).toFixed(1)} L${wx.toFixed(1)} ${(wy + 3).toFixed(1)} Z" fill="url(#wbeam)" style="mix-blend-mode:screen"/>`;
        }
        // Främre dimljus: en kort, bred och låg kägla precis framför bilen. Bakre: rött sken bakom bilen.
        if(n && (fogF || fogR)){
          const ca = Math.cos(slope), sa = Math.sin(slope), FG = FGQ;
          const pt = (x, y) => { const hx = x - rx, hy = y - lyft() - G.ground; return [xr - camX + s * (hx * ca - hy * sa), yr + s * (hx * sa + hy * ca)]; };
          if(fogF){
            const [wx, wy] = pt(FG.f[0], FG.f[1]), L = 170, sp = 34, b2 = slope + 0.2;
            const ex = wx + L * Math.cos(b2), ey = wy + L * Math.sin(b2);
            beam += `<path d="M${wx.toFixed(1)} ${(wy - 3).toFixed(1)} L${(ex + sp * Math.sin(b2)).toFixed(1)} ${(ey - sp * Math.cos(b2)).toFixed(1)} L${(ex - sp * Math.sin(b2)).toFixed(1)} ${(ey + sp * Math.cos(b2)).toFixed(1)} L${wx.toFixed(1)} ${(wy + 3).toFixed(1)} Z" fill="url(#wbeam)" style="mix-blend-mode:screen"/>`;
          }
          if(fogR){
            const [wx, wy] = pt(FG.r[0], FG.r[1]);
            beam += `<ellipse cx="${(wx - 22).toFixed(1)}" cy="${(wy + 6).toFixed(1)}" rx="46" ry="16" fill="#ff3020" opacity=".32" style="mix-blend-mode:screen"/>`;
          }
        }
        // Neon på natten: ett färgat sken på vägen under och runt bilen.
        if(n && neonLit && NEONS[c.neon] && NEONS[c.neon].col){
          const ca = Math.cos(slope), sa = Math.sin(slope);
          const pt = (x, y) => { const hx = x - rx, hy = y - lyft() - G.ground; return [xr - camX + s * (hx * ca - hy * sa), yr + s * (hx * sa + hy * ca)]; };
          const [mx, my] = pt((T.wheels[0][0] + T.wheels[1][0]) / 2, G.ground);
          beam += `<ellipse cx="${mx.toFixed(1)}" cy="${(my + 2).toFixed(1)}" rx="230" ry="26" fill="${NEONS[c.neon].col}" opacity=".35" style="mix-blend-mode:screen"/>`;
        }
        // Blåljus och varningsljus på natten: ett sken runt lampan som blinkar i samma takt som lamporna
        // (blåljuset växlar mellan vänster och höger lampa) och ett färgat skimmer på vägen runt bilen.
        const rk = ROOFS[c.roof].light;
        if(n && lights && (rk === 'blue' || rk === 'amber')){
          const ca = Math.cos(slope), sa = Math.sin(slope);
          const pt = (x, y) => { const hx = x - rx, hy = y - lyft() - G.ground; return [xr - camX + s * (hx * ca - hy * sa), yr + s * (hx * sa + hy * ca)]; };
          const phaseA = Math.floor(blinkT * 3) % 2 === 0, col = `url(#wglow${rk})`;
          const dx = rk === 'blue' ? (phaseA ? -17 : 17) : 0, on = rk === 'blue' || phaseA;
          if(on){
            const [gx, gy] = pt(Q.roof[0] + dx, Q.roof[1] - (rk === 'blue' ? 7 : 14));
            const [mx, my] = pt((T.wheels[0][0] + T.wheels[1][0]) / 2 + dx * 3, T.wheels[0][1] + T.wheels[0][2]);
            beam += `<ellipse cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="110" ry="80" fill="${col}" style="mix-blend-mode:screen"/>
              <ellipse cx="${mx.toFixed(1)}" cy="${(my + 4).toFixed(1)}" rx="220" ry="30" fill="${col}" opacity=".7" style="mix-blend-mode:screen"/>`;
          }
        }
        // Ljusrampen på taket: en lång, bred kägla framåt och nedåt som lyser upp vägen långt fram.
        if(n && lights && ROOFS[c.roof].light === 'ramp'){
          const ca = Math.cos(slope), sa = Math.sin(slope), hx = Q.roof[0] + 40 - rx, hy = Q.roof[1] - 16 - lyft() - G.ground;
          const wx = xr - camX + s * (hx * ca - hy * sa), wy = yr + s * (hx * sa + hy * ca);
          const L = 520, sp = 95, b = slope + 0.17;
          const ex = wx + L * Math.cos(b), ey = wy + L * Math.sin(b);
          beam += `<path d="M${wx.toFixed(1)} ${(wy - 6).toFixed(1)} L${(ex + sp * Math.sin(b)).toFixed(1)} ${(ey - sp * Math.cos(b)).toFixed(1)} L${(ex - sp * Math.sin(b)).toFixed(1)} ${(ey + sp * Math.cos(b)).toFixed(1)} L${wx.toFixed(1)} ${(wy + 6).toFixed(1)} Z" fill="url(#wbeam)" style="mix-blend-mode:screen"/>`;
        }
        w.querySelector('.w-beam').innerHTML = beam;
        drawSpeedo();
      }

      // ---------- Biltvätten ----------
      // Skum på fläckarna och sedan vatten: skummade fläckar sköljs bort direkt, vatten utan skum tar bort
      // smutsen långsamt. När allt är rent glittrar bilen.
      function paintDirty(){ el.classList.toggle('dirty', (c.dirt || []).some(v => v > 0.05)); }
      paintDirty();
      const washBtns = el.querySelectorAll('.bg-tool');
      function setTool(t){ tool = t; washBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === t))); }
      let washSnd = 0;
      function washSound(kind){
        const now = performance.now(); if(now - washSnd < 140) return; washSnd = now;
        const a = ctx(); if(!a) return;
        if(kind === 'skum'){ blip([300 + Math.random() * 160], 0.035); return; }
        const t = a.currentTime, len = Math.floor(a.sampleRate * 0.16), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
        for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); src.buffer = buf; f.type = 'highpass'; f.frequency.value = 2200; g.gain.value = 0.12;
        src.connect(f).connect(g).connect(master); src.start(t);
      }
      function washLayer(){
        const svg = carEl.querySelector('svg'); if(!svg) return null;
        let g = svg.querySelector('.bg-washfx');
        if(!g){ g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'bg-washfx'); svg.append(g); }
        return g;
      }
      function enterWash(){
        if(drive) exitDrive();
        if(running) stopEngine();
        if(filling) stopFill();
        washing = true; foam = Array(DIRT_N).fill(false); setTool('skum'); el.classList.add('washing'); drawCar();
        blip([523, 659], 0.07); note('Skrubba med skum 🧽 och skölj med vatten 🚿'); say('Biltvätten! Skrubba med skum och skölj med vatten.');
      }
      function exitWash(){ washing = false; el.classList.remove('washing'); washFx = []; save(); paintDirty(); drawCar(); }
      function washAt(e){
        const svg = carEl.querySelector('svg'); if(!svg || !svg.getScreenCTM) return;
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const m = svg.getScreenCTM(); if(!m) return;
        const loc = pt.matrixTransform(m.inverse()), lift = lyft(), x = loc.x, y = loc.y + lift;
        const layer = washLayer(), spots = dirtSpots(type);
        c.dirt = (c.dirt && c.dirt.length === DIRT_N) ? c.dirt : Array(DIRT_N).fill(0);
        const near = spots.map((p, i) => [i, Math.hypot(p.x - x, p.y - y) - p.r]).filter(([, d]) => d < 22).map(([i]) => i);
        const mk = (tag, attrs) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
        if(tool === 'skum'){
          near.forEach(i => { foam[i] = true; });
          if(layer.childElementCount < 500) for(let k = 0; k < 3; k++){
            const r = 3 + Math.random() * 6;
            layer.append(mk('circle', {cx: (x + (Math.random() - 0.5) * 26).toFixed(1), cy: (loc.y + (Math.random() - 0.5) * 22).toFixed(1), r: r.toFixed(1), fill: '#ffffff', 'fill-opacity': '.88', stroke: '#b9dcf2', 'stroke-width': '1', 'data-i': near.length ? near[0] : -1, class: 'fb'}));
          }
          washSound('skum');
        }else{
          near.forEach(i => { if(foam[i]){ c.dirt[i] = 0; foam[i] = false; } else c.dirt[i] = Math.max(0, c.dirt[i] - 0.06); });
          layer.querySelectorAll('.fb').forEach(b => { const bx = +b.getAttribute('cx'), by = +b.getAttribute('cy'), i = +b.dataset.i;
            if(Math.hypot(bx - x, by - loc.y) < 34 || (i >= 0 && !foam[i] && c.dirt[i] === 0)) b.remove(); });
          for(let k = 0; k < 3; k++){ const d = mk('circle', {cx: (x + (Math.random() - 0.5) * 20).toFixed(1), cy: (loc.y - 6).toFixed(1), r: (2 + Math.random() * 2).toFixed(1), fill: '#5aa8e8', 'fill-opacity': '.85'}); layer.append(d); washFx.push({el: d, vy: 120 + Math.random() * 120, life: 0.5}); }
          washSound('vatten');
        }
        near.forEach(i => { const g = svg.querySelector(`.bg-mud [data-i="${i}"]`); if(g) g.setAttribute('opacity', Math.min(1, c.dirt[i]).toFixed(2)); });
        if(D3) D3.smutsa(c.dirt);
        if(c.dirt.every(v => v < 0.03) && !layer.querySelector('.fb')) finishWash();
      }
      function finishWash(){
        if(!washing) return;
        c.dirt = Array(DIRT_N).fill(0); washing = false; save(); paintDirty(); dirtNote = false;
        blip([659, 784, 988, 1319, 1568], 0.1); say('Skinande ren!'); note('Skinande ren! ✨');
        const layer = washLayer();
        if(layer){ const T0 = TYPES[type]; for(let k = 0; k < 14; k++){ const x = T0.wheels[0][0] - 40 + Math.random() * (T0.wheels[1][0] - T0.wheels[0][0] + 80), y = T0.mid - 40 + Math.random() * 90;
          const n = document.createElementNS('http://www.w3.org/2000/svg', 'text'); n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); n.setAttribute('font-size', '22'); n.setAttribute('text-anchor', 'middle'); n.textContent = '✨'; layer.append(n); } }
        setTimeout(() => { el.classList.remove('washing'); washFx = []; drawCar(); }, 1600);
      }
      el.querySelector('[data-a="wash"]').addEventListener('click', enterWash);
      washBtns.forEach(b => b.addEventListener('click', () => { if(b.dataset.tool === 'klar'){ exitWash(); blip([660, 520], 0.06); } else { setTool(b.dataset.tool); blip([700], 0.05); say(b.dataset.tool === 'skum' ? 'Skum' : 'Vatten'); } }));
      carEl.addEventListener('pointerdown', e => { if(!washing || e.target.closest('.bg-washbar')) return; e.preventDefault(); carEl.setPointerCapture && carEl.setPointerCapture(e.pointerId); washAt(e); });
      carEl.addEventListener('pointermove', e => { if(!washing || !e.buttons && e.pointerType === 'mouse') return; if(e.target.closest && e.target.closest('.bg-washbar')) return; washAt(e); });
      function washStep(dt){
        washFx.forEach(p => { p.life -= dt; p.el.setAttribute('cy', (+p.el.getAttribute('cy') + p.vy * dt).toFixed(1)); p.el.setAttribute('fill-opacity', Math.max(0, p.life * 1.7).toFixed(2)); if(p.life <= 0) p.el.remove(); });
        washFx = washFx.filter(p => p.life > 0);
      }

      // ↺ Grundbil: första trycket frågar, andra återställer bilen till hur den såg ut från början.
      const resetBtn = el.querySelector('[data-a="reset"]');
      resetBtn.addEventListener('click', () => {
        if(!resetBtn.classList.contains('sure')){ resetBtn.classList.add('sure'); resetBtn.textContent = 'Säker?'; blip([600], 0.05);
          setTimeout(() => { if(resetBtn.isConnected){ resetBtn.classList.remove('sure'); resetBtn.textContent = '↺ Grundbil'; } }, 3000); return; }
        resetBtn.classList.remove('sure'); resetBtn.textContent = '↺ Grundbil';
        if(running) stopEngine(); if(filling) stopFill();
        if(st.slot !== null) syncSlot = false;
        c = st.cars[type] = fixLamps(type, Object.assign({}, STD, DEFAULTS[type], SPECIAL[type].defaults));
        neonLit = false; lights = false; sirenOff();
        save(); paintNeon(); paintDirty(); paintFillBtn(); drawCar(); drawOpts(); drawTach(); drawFuel(0);
        blip([784, 659, 523], 0.08); say('Grundbil'); note(st.slot !== null ? 'Tillbaka till grundbilen! Tryck Klar! för att spara den i garaget.' : 'Tillbaka till grundbilen!');
      });

      el.querySelector('[data-a="types"]').addEventListener('click', showTypes);
      el.querySelector('[data-a="done"]').addEventListener('click', () => {
        carEl.classList.remove('flash'); void carEl.offsetWidth; carEl.classList.add('flash');
        yay.classList.add('on'); blip([523, 659, 784, 1047]); say('Vilken bil!');
        // Klar! parkerar bilen i garaget: samma plats om den hämtades därifrån, annars första lediga plats.
        syncSlot = true;
        if(st.slot !== null && st.garage[st.slot] && st.garage[st.slot].type === type){ save(); note(`Sparad i garaget, plats ${st.slot + 1} 🏠`); }
        else if(st.garage.length < GARAGE_MAX){ st.garage.push({type, car: {}}); st.slot = st.garage.length - 1; save(); note(`Parkerad i garaget, plats ${st.slot + 1} 🏠`); }
        else note('Garaget är fullt. Ta bort en bil i garaget först.');
        clearTimeout(yayTimer); yayTimer = setTimeout(() => yay.classList.remove('on'), 2200);
        if(typeof opts.onFinish === 'function') opts.onFinish();
      });
      const layout = () => { main.classList.toggle('port', main.clientHeight > main.clientWidth * 0.95); paintBack(); matt3(); };
      const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro){ ro.observe(main); ro.observe(carEl); }
      function onVis(){ if(document.visibilityState === 'hidden'){ if(running) stopEngine(); lights = false; sirenOff(); if(vatBtn) sprutaPa(false); if(TUN) tunNoll(); } }
      document.addEventListener('visibilitychange', onVis);

      drawCar(); drawTabs(); drawOpts(); drawTach(); layout(); paintFillBtn(); drawFuel(0);
      if(D3 && !st.snurrat){ st.snurrat = true; save(); setTimeout(() => { if(noteEl.isConnected && !drive) note('Dra med fingret för att snurra bilen 👆'); }, 900); }
      cleanup = () => {
        cancelAnimationFrame(raf); clearTimeout(yayTimer); if(ro) ro.disconnect(); if(D3) D3.slut();
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKey);
        engineOff(); sirenOff(); vattenLjud(false); skrikLjud(0);
      };
    }

    if(st.type && TYPES[st.type]) build(); else showTypes();

    return {
      _drive: () => dbg ? dbg() : null,   // bara för test
      stop(){
        if(cleanup) cleanup();
        if(window.BIL3D) BIL3D.slut();
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
        setTimeout(() => { try{ if(ac) ac.close(); }catch(e){} }, 500);
        root.innerHTML = '';
      }
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'byggbilen', title: 'Bygg bilen', icon: '🏎️',
    about: 'Välj sportbil, SUV, pickup, monstertruck, brandbil, tuner, buss eller formelbil och byt färg, dekor, tak, vinge, motorhuv, fram- och baklampor, fälgar, motor, höjd och hjulstorlek. Varje bil har en egen flik: cabriolet och saxdörrar, takbox och snorkel, last på flaket och släpvagn, monster med tänder, horn och eldrör, linjeskylt och ledbuss, stallfärger och däck. Spara upp till sex bilar i garaget. Kör ute i en 2D-värld på dagen eller natten, samla stjärnor, hoppa på ramper, plaska i pölar krossa skrotbilar med monstertrucken , släck bränder med brandbilen och drifta med tunern – och tvätta bilen när den blivit lerig. Samma på båda nivåerna.',
    start,
    _test: {TYPES, LIVERIES, ROOFS, WINGS, HOODS, HEADS, TAILS, WHEELS, ENGINES}
  });
})();

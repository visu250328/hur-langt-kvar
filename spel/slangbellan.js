/* Slangbellan – skjut bollen mot tornet och få loss alla stjärnor.
   Obegränsat antal skott, stillastående kamera. Kräver fysikbiblioteket Matter.js
   (spel/lib/matter.min.js), som laddas före spelet.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.sb{height:100%;display:flex;flex-direction:column;gap:12px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative;user-select:none;-webkit-user-select:none}
.sb-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px}
.sb-title{font-size:1.7rem;font-weight:800;line-height:1}
.sb-stars{font-size:1.6rem;font-weight:800;line-height:1;background:var(--card,#fff);border-radius:999px;padding:6px 16px;box-shadow:inset 0 0 0 3px var(--done,#F2B33D);letter-spacing:.05em}
.sb-top{flex-wrap:wrap}
.sb-mapbtn{border:0;background:var(--accent,#2F6FD6);color:#fff;font:inherit;font-weight:800;font-size:1.05rem;border-radius:999px;padding:9px 18px;cursor:pointer;margin-left:auto;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sb-stars{display:flex;gap:6px;align-items:center}
.sb-stars i{font-style:normal;transition:filter .3s}.sb-stars i.no{filter:grayscale(1) opacity(.35)}
.sb-balls{position:absolute;display:flex;gap:8px;z-index:3}
.sb-ball{width:58px;height:58px;border-radius:18px;border:0;padding:3px;background:rgba(255,255,255,.78);cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.sb-ball canvas{width:100%;height:100%;display:block}
.sb-ball.cur{background:#fff;box-shadow:0 0 0 4px var(--done,#F2B33D),0 3px 8px rgba(0,0,0,.25)}
.sb-mapbtn:focus-visible,.sb-ball:focus-visible,.sb-map button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.sb-map{position:absolute;inset:0;display:none;flex-direction:column;gap:14px;padding:18px;box-sizing:border-box;background:var(--sky,#DCEAF6);z-index:8;overflow:auto;border-radius:inherit}
.sb-map.on{display:flex}
.sb-maph{display:flex;align-items:center;justify-content:space-between;font-size:1.6rem;font-weight:800}
.sb-maph button{border:0;background:var(--card,#fff);color:inherit;font:inherit;font-size:1.1rem;border-radius:999px;padding:10px 20px;cursor:pointer;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.sb-worlds{margin:auto 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}
.sb-world{border-radius:22px;padding:12px 14px 14px;color:#1D2842}
.sb-world.dark{color:#fff}
.sb-world b{display:block;font-size:1.2rem;margin-bottom:8px}
.sb-world div{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.sb-bana{height:88px;border-radius:16px;border:0;background:rgba(255,255,255,.88);color:#1D2842;font:inherit;font-weight:800;font-size:1.35rem;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;line-height:1.1}
.sb-bana small{font-size:1.05rem;line-height:1;height:1.1rem}
.sb-bana.done{background:var(--done,#F2B33D);color:#2B1E00}
.sb-bana.cur{box-shadow:0 0 0 4px var(--accent,#2F6FD6)}
.sb-end .medal{font-size:clamp(1.3rem,4vmin,2rem);font-weight:800}
.sb-end .new{display:none;align-items:center;gap:12px;background:var(--card,#fff);border-radius:20px;padding:8px 20px 8px 10px;font-weight:800;font-size:1.2rem;text-align:left}
.sb-end .new.on{display:flex}.sb-end .new canvas{width:70px;height:70px;flex:none}.sb-end .new small{display:block;font-weight:600;font-size:1rem}
.sb-end .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.sb-end button.alt{background:var(--card,#fff);color:inherit;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.sb-new{border:2px solid var(--line,#C6D1DF);background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;border-radius:999px;padding:5px 14px;cursor:pointer;flex:none}
.sb-new.sure{background:var(--done,#F2B33D);border-color:var(--done,#F2B33D);color:#2B1E00}
.sb-stage{flex:1;min-height:0;position:relative}
.sb-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;border-radius:22px}
.sb-new:focus-visible,.sb-end button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.sb-msg{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:24px;font-weight:700}
.sb-end{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;
  background:rgba(220,234,246,0.55);background:color-mix(in srgb,var(--sky,#DCEAF6) 55%,transparent);border-radius:inherit;z-index:5}
.sb-end.on{display:flex}
.sb-end .big{font-size:clamp(2.4rem,8vmin,4.5rem);font-weight:800;line-height:1;text-shadow:0 0 12px var(--sky,#DCEAF6)}
.sb-end .stars{font-size:clamp(2.4rem,8vmin,4.5rem);line-height:1}
.sb-end.on .stars{animation:sb-hop .8s ease-out 2}
.sb-end button{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.3rem;font-weight:800;border-radius:18px;padding:12px 26px;cursor:pointer;margin-top:8px}
@keyframes sb-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px)}}
@media (prefers-reduced-motion: reduce){ .sb-end.on .stars{animation:none} }`;

  // ---------- Banan, i världens mått 1200 × 700 ----------
  const W = 1200, H = 700, GROUND = 640;
  const SLING = {x: 210, y: 500};          // där bollen ligger innan den skjuts
  const MAX_PULL = 150, POWER = 0.135;     // hur långt man kan dra och hur hårt det skjuter
  const STAR_R = 22, STAR_MOVE = 40;       // en stjärna är loss när den flyttats 40 enheter
  // Banorna. x, y är mitten och w, h bredd och höjd. fast: true är sten som inte rör sig.
  const BANOR = [
    {name: 'Tornet',
     blocks: [
       {x: 850, y: 570, w: 30, h: 140}, {x: 990, y: 570, w: 30, h: 140},
       {x: 920, y: 488, w: 210, h: 24},
       {x: 875, y: 451, w: 50, h: 50}, {x: 965, y: 451, w: 50, h: 50},
       {x: 920, y: 416, w: 150, h: 20},
       {x: 1110, y: 590, w: 40, h: 100}
     ],
     stars: [{x: 920, y: 384}, {x: 920, y: 618}, {x: 1110, y: 518}]},
    {name: 'Två torn',
     blocks: [
       {x: 670, y: 590, w: 30, h: 100}, {x: 740, y: 590, w: 30, h: 100},
       {x: 705, y: 530, w: 110, h: 20},
       {x: 1000, y: 610, w: 60, h: 60}, {x: 1000, y: 550, w: 60, h: 60}, {x: 1000, y: 490, w: 60, h: 60}
     ],
     stars: [{x: 705, y: 498}, {x: 1000, y: 438}, {x: 1110, y: 618}]},
    {name: 'Höga tornet',
     blocks: [
       {x: 880, y: 580, w: 30, h: 120}, {x: 980, y: 580, w: 30, h: 120},
       {x: 930, y: 510, w: 150, h: 20},
       {x: 895, y: 450, w: 26, h: 100}, {x: 965, y: 450, w: 26, h: 100},
       {x: 930, y: 390, w: 120, h: 20},
       {x: 930, y: 355, w: 50, h: 50}
     ],
     stars: [{x: 930, y: 308}, {x: 930, y: 478}, {x: 930, y: 618}]},
    {name: 'Muren',
     blocks: [
       {x: 740, y: 615, w: 50, h: 50}, {x: 740, y: 565, w: 50, h: 50}, {x: 740, y: 515, w: 50, h: 50},
       {x: 900, y: 600, w: 30, h: 80}, {x: 1000, y: 600, w: 30, h: 80},
       {x: 950, y: 550, w: 150, h: 20}
     ],
     stars: [{x: 740, y: 468}, {x: 920, y: 518}, {x: 985, y: 518}]},
    {name: 'Hyllan',
     blocks: [
       {x: 930, y: 380, w: 230, h: 24, fast: true}, {x: 1033, y: 516, w: 24, h: 248, fast: true},
       {x: 865, y: 333, w: 26, h: 70}, {x: 995, y: 333, w: 26, h: 70},
       {x: 930, y: 289, w: 180, h: 18},
       {x: 780, y: 615, w: 50, h: 50}, {x: 780, y: 565, w: 50, h: 50}
     ],
     stars: [{x: 930, y: 258}, {x: 930, y: 346}, {x: 930, y: 618}]},
    {name: 'Pyramiden',
     blocks: [
       {x: 820, y: 615, w: 50, h: 50}, {x: 870, y: 615, w: 50, h: 50}, {x: 920, y: 615, w: 50, h: 50}, {x: 970, y: 615, w: 50, h: 50},
       {x: 845, y: 565, w: 50, h: 50}, {x: 895, y: 565, w: 50, h: 50}, {x: 945, y: 565, w: 50, h: 50},
       {x: 870, y: 515, w: 50, h: 50}, {x: 920, y: 515, w: 50, h: 50},
       {x: 895, y: 465, w: 50, h: 50},
       {x: 1110, y: 580, w: 20, h: 120}
     ],
     stars: [{x: 895, y: 418}, {x: 1040, y: 618}, {x: 1110, y: 498}]},
    {name: 'Borgen',
     blocks: [
       {x: 760, y: 620, w: 40, h: 40}, {x: 760, y: 580, w: 40, h: 40}, {x: 760, y: 540, w: 40, h: 40},
       {x: 1040, y: 620, w: 40, h: 40}, {x: 1040, y: 580, w: 40, h: 40}, {x: 1040, y: 540, w: 40, h: 40},
       {x: 840, y: 590, w: 25, h: 100}, {x: 960, y: 590, w: 25, h: 100},
       {x: 900, y: 530, w: 170, h: 20},
       {x: 850, y: 500, w: 40, h: 40}, {x: 950, y: 500, w: 40, h: 40}
     ],
     stars: [{x: 900, y: 498}, {x: 900, y: 618}, {x: 760, y: 498}]},
    {name: 'Stenhyllan',
     blocks: [
       {x: 800, y: 420, w: 170, h: 22, fast: true}, {x: 873, y: 530, w: 24, h: 198, fast: true},
       {x: 760, y: 379, w: 25, h: 60}, {x: 840, y: 379, w: 25, h: 60},
       {x: 800, y: 341, w: 120, h: 16},
       {x: 1040, y: 610, w: 60, h: 60}, {x: 1040, y: 550, w: 60, h: 60}, {x: 1040, y: 490, w: 60, h: 60}
     ],
     stars: [{x: 800, y: 311}, {x: 1040, y: 438}, {x: 790, y: 618}]},
    {name: 'Gungbrädan',
     blocks: [
       {x: 900, y: 610, w: 30, h: 60, fast: true}, {x: 900, y: 572, w: 300, h: 16},
       {x: 775, y: 539, w: 40, h: 50}, {x: 1025, y: 539, w: 40, h: 50},
       {x: 1080, y: 600, w: 24, h: 80}
     ],
     stars: [{x: 775, y: 492}, {x: 1025, y: 492}, {x: 1130, y: 618}]},
    {name: 'Två hyllor',
     blocks: [
       {x: 760, y: 500, w: 160, h: 20, fast: true}, {x: 760, y: 575, w: 24, h: 130, fast: true},
       {x: 715, y: 460, w: 20, h: 60}, {x: 805, y: 460, w: 20, h: 60}, {x: 760, y: 422, w: 130, h: 16},
       {x: 960, y: 390, w: 160, h: 20, fast: true}, {x: 960, y: 520, w: 24, h: 240, fast: true},
       {x: 960, y: 355, w: 50, h: 50}
     ],
     stars: [{x: 760, y: 468}, {x: 960, y: 308}, {x: 650, y: 618}]},
    {name: 'Slottet',
     blocks: [
       {x: 760, y: 620, w: 40, h: 40}, {x: 760, y: 580, w: 40, h: 40}, {x: 760, y: 540, w: 40, h: 40},
       {x: 1060, y: 620, w: 40, h: 40}, {x: 1060, y: 580, w: 40, h: 40}, {x: 1060, y: 540, w: 40, h: 40},
       {x: 850, y: 590, w: 24, h: 100}, {x: 970, y: 590, w: 24, h: 100},
       {x: 910, y: 530, w: 170, h: 20},
       {x: 870, y: 480, w: 22, h: 80}, {x: 950, y: 480, w: 22, h: 80},
       {x: 910, y: 431, w: 130, h: 18},
       {x: 910, y: 397, w: 40, h: 50}
     ],
     stars: [{x: 910, y: 618}, {x: 910, y: 498}, {x: 910, y: 350}]},
    {name: 'Bakom muren',
     blocks: [
       {x: 760, y: 540, w: 40, h: 200, fast: true},
       {x: 950, y: 600, w: 24, h: 80}, {x: 1030, y: 600, w: 24, h: 80},
       {x: 990, y: 551, w: 120, h: 18}
     ],
     stars: [{x: 990, y: 618}, {x: 990, y: 520}, {x: 1120, y: 618}]}
  ];
  // ---------- Banor 13–24: fler material, bollar och saker ----------
  // p = kloss (mitten i x, underkanten i y), s = stjärna, c = bur med djur, t = tunna. mat: glas, is, tra (går att
  // knäcka), tnt, studs (studsmatta). skin ändrar bara utseendet.
  const p = (x, b, w, h, mat, o) => Object.assign({x, y: b - h / 2, w, h, mat}, o || {});
  const s_ = (x, b) => ({x, y: b - STAR_R});
  const c_ = (x, b) => ({x, y: b - 26, cage: true});
  const t_ = (x, b, r) => ({x, y: b - r, r, w: r * 2, h: r * 2, mat: 'tunna'});
  const F = {fast: true};
  BANOR.push(
    {name: 'Glashuset', balls: ['jarn'], par: 2,
     blocks: [p(790, 640, 20, 110, 'glas'), p(930, 640, 20, 110, 'glas'), p(860, 530, 190, 18),
       p(1070, 640, 60, 60, 'tra'), p(1070, 580, 50, 50, 'glas')],
     stars: [s_(860, 512), c_(860, 640), s_(1070, 530)]},
    {name: 'Väderkvarnen', boss: true, balls: ['jarn'], par: 4,
     blocks: [p(870, 640, 90, 170, null, {fast: true, skin: 'kvarn'}), p(690, 640, 50, 50), p(690, 590, 50, 50), p(808, 640, 20, 50, 'tra'),
       p(980, 640, 20, 90, 'tra'), p(1090, 640, 20, 90, 'tra'), p(1035, 550, 160, 18, 'tra')],
     rotor: {x: 870, y: 465, len: 95, speed: 0.02},
     balloons: [{x: 690, y: 230, len: 70, load: c_(690, 360)}],
     stars: [c_(755, 640), c_(1035, 640), s_(1035, 532)]},
    {name: 'Studsmattan', balls: ['studs'], par: 2,
     blocks: [p(690, 640, 30, 130, null, F), p(810, 640, 130, 22, 'studs', F), p(1000, 470, 190, 20, null, F), p(1083, 640, 24, 170, null, F),
       p(935, 450, 14, 70, 'glas')],
     stars: [s_(980, 450), c_(1040, 450), s_(940, 640)]},
    {name: 'Piratskeppet', boss: true, balls: ['jarn', 'bomb'], par: 3, deco: 'skepp',
     blocks: [p(900, 640, 280, 50, null, {skin: 'skrov'}), p(890, 590, 380, 40, null, {skin: 'skrov'}),
       p(880, 550, 22, 190, null, {skin: 'mast'}), p(880, 360, 90, 14, null, {skin: 'mast'}),
       p(985, 550, 16, 70, 'tra'), p(1060, 550, 16, 70, 'tra'), p(1022, 480, 110, 16, null, {skin: 'skrov'}),
       p(775, 550, 46, 46, 'tnt'), t_(930, 550, 20)],
     stars: [s_(880, 346), s_(1022, 464), c_(1022, 550), s_(725, 550)]},
    {name: 'Dynamitgruvan', balls: ['jarn', 'bomb'], par: 2,
     blocks: [p(910, 450, 300, 24, null, F), p(1048, 640, 24, 190, null, F),
       p(780, 640, 40, 60), p(780, 580, 40, 60), p(850, 640, 46, 46, 'tnt'),
       p(860, 426, 24, 60), p(960, 426, 24, 60), p(910, 366, 140, 16)],
     stars: [s_(910, 350), c_(930, 640), s_(1000, 640)]},
    {name: 'Stora pyramiden', boss: true, balls: ['jarn', 'bomb'], par: 4,
     blocks: [p(720, 640, 60, 60), p(780, 640, 60, 60), p(1020, 640, 60, 60), p(1080, 640, 60, 60),
       p(900, 580, 260, 24, 'tra'), p(940, 640, 46, 46, 'tnt'),
       p(810, 556, 60, 50), p(870, 556, 60, 50), p(930, 556, 60, 50), p(990, 556, 60, 50),
       p(840, 506, 60, 50), p(900, 506, 60, 50), p(960, 506, 60, 50), p(870, 456, 60, 50), p(930, 456, 60, 50), p(900, 406, 60, 50)],
     stars: [s_(900, 356), c_(860, 640), s_(720, 580), s_(1080, 580)]},
    {name: 'Ballongerna', balls: ['trippel'], par: 3,
     blocks: [p(1010, 640, 16, 90, 'glas'), p(1100, 640, 16, 90, 'glas'), p(1055, 550, 120, 14, 'glas')],
     balloons: [{x: 740, y: 250, len: 70, load: c_(740, 380)}, {x: 890, y: 230, len: 70, load: s_(890, 350)}, {x: 1055, y: 270, len: 70, load: p(1055, 410, 60, 60)}],
     stars: [c_(1055, 640)]},
    {name: 'Trädkojan', boss: true, balls: ['jarn', 'trippel'], par: 3, deco: 'trad',
     blocks: [p(900, 640, 70, 230, null, {fast: true, skin: 'stam'}), p(900, 410, 300, 20, null, {fast: true, skin: 'gren'}),
       p(800, 390, 16, 90, 'tra'), p(1000, 390, 16, 90, 'tra'), p(900, 300, 240, 16, 'tra'), p(850, 284, 40, 40), p(950, 284, 40, 40), t_(750, 640, 26)],
     balloons: [{x: 690, y: 240, len: 70, load: c_(690, 370)}],
     stars: [s_(900, 284), c_(900, 390), s_(820, 640)]},
    {name: 'Halkbanan', balls: ['jarn'], par: 2,
     blocks: [p(780, 640, 200, 30, 'is'), p(735, 610, 50, 50, 'is'), p(825, 610, 50, 50, 'is'), p(1050, 640, 60, 60, 'is'), p(1050, 580, 60, 60, 'is')],
     fans: [{x: 540, y: 400, w: 130, h: 480, ax: -0.1, ay: 0}],
     stars: [s_(780, 610), c_(1050, 520), s_(940, 640)]},
    {name: 'Snöborgen', boss: true, balls: ['jarn', 'bomb'], par: 4,
     blocks: [p(740, 640, 64, 56, null, {skin: 'sno'}), p(740, 584, 64, 56, null, {skin: 'sno'}), p(740, 528, 64, 56, null, {skin: 'sno'}),
       p(1080, 640, 64, 56, null, {skin: 'sno'}), p(1080, 584, 64, 56, null, {skin: 'sno'}), p(1080, 528, 64, 56, null, {skin: 'sno'}),
       p(810, 640, 16, 100, 'glas'), p(860, 640, 20, 110, 'is'), p(970, 640, 20, 110, 'is'), p(915, 530, 180, 18, 'is'), p(915, 512, 60, 50, null, {skin: 'sno'})],
     stars: [s_(740, 472), c_(1080, 472), c_(915, 640), s_(915, 462)]},
    {name: 'Vindtunneln', balls: ['jarn', 'studs'], par: 3,
     blocks: [p(1010, 350, 200, 20, null, F), p(1098, 640, 24, 290, null, F),
       {x: 830, y: 540, w: 240, h: 16, a: 0.3, fast: true}, {x: 773, y: 487, r: 26, w: 52, h: 52, mat: 'tunna'}, {x: 805.4, y: 497.8, w: 12, h: 50, a: 0.3, fast: true, mat: 'glas'},
       p(1030, 640, 30, 90)],
     fans: [{x: 560, y: 420, w: 120, h: 440, ax: 0, ay: -0.36}],
     stars: [s_(945, 330), c_(1010, 330), s_(1030, 550)]},
    {name: 'Klossdraken', boss: true, balls: ['jarn', 'bomb', 'trippel'], par: 4, deco: 'drake',
     blocks: [p(780, 640, 40, 70, null, {skin: 'drake'}), p(890, 640, 40, 70, null, {skin: 'drake'}), p(1000, 640, 40, 70, null, {skin: 'drake'}), p(945, 640, 44, 44, 'tnt'),
       p(890, 570, 300, 50, null, {skin: 'drake'}), p(910, 520, 200, 44, null, {skin: 'drake'}), p(775, 520, 50, 60, null, {skin: 'drake'}), p(775, 460, 46, 56, null, {skin: 'drake'}),
       p(768, 404, 110, 56, null, {skin: 'huvud'}), p(1105, 640, 100, 30, null, {skin: 'drake'})],
     stars: [s_(775, 348), c_(835, 640), s_(930, 476), s_(1110, 610)]}
  );
  const LEVELS = {small: {ballR: 28, dots: 40, auto: true}, big: {ballR: 22, dots: 12}};
  // ---------- Teman: varje banpar har en egen miljö (bara utseendet, fysiken är densamma) ----------
  // Bakgrunden ritas en gång per tema och storlek till en egen bild, och klossarna en gång per storlek och
  // material, så att varje bildruta bara lägger ut färdiga bilder.
  const THEME_OF = ['ang', 'ang', 'strand', 'strand', 'oken', 'oken', 'skog', 'skog', 'vinter', 'vinter', 'natt', 'natt'];
  const rgb = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const hx = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (c, k) => hx(rgb(c).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
  const hash = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  // Material: wood = trä med ådring (lådor får kryss), ice = genomskinlig is, sand = sandsten i lager.
  // Sten (fast: true): grå, våt klippa, röd klippa, mossig, snötäckt eller tegel.
  const THEMES = {
    ang:    {name: 'Ängen', sky: ['#6fbcf0', '#dff3fd'], ground: ['#79c267', '#4e9a43'], top: '#94d67c', mat: 'wood', wood: '#d9a066', stone: 'gra', dark: false},
    strand: {name: 'Stranden', sky: ['#56b4ec', '#e8f7fd'], ground: ['#f1d9a2', '#d9b878'], top: '#f6e3b6', mat: 'wood', wood: '#c9a77d', stone: 'klippa', dark: false},
    oken:   {name: 'Öknen', sky: ['#f6a95b', '#fde9c4'], ground: ['#e9bf7a', '#c89650'], top: '#f1cf92', mat: 'sand', wood: '#e2b273', stone: 'rod', dark: false},
    skog:   {name: 'Skogen', sky: ['#f4a27a', '#fbe2c2'], ground: ['#5e9e4e', '#3b6f33'], top: '#77b864', mat: 'wood', wood: '#b07a45', stone: 'moss', dark: false},
    vinter: {name: 'Vintern', sky: ['#9fc9ea', '#eef6fc'], ground: ['#f4f8fc', '#cbdbe9'], top: '#ffffff', mat: 'ice', wood: '#bfe6f5', stone: 'sno', dark: false},
    natt:   {name: 'Natten', sky: ['#0e1a3a', '#34508a'], ground: ['#2f5a3b', '#1b3524'], top: '#3f7350', mat: 'wood', wood: '#d4a46c', stone: 'tegel', dark: true}
  };
  function drawBackground(g, th, W, H, GROUND){
    const T = THEMES[th];
    const sky = g.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, T.sky[0]); sky.addColorStop(1, T.sky[1]);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const cloud = (x, y, k, a) => { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); [[0, 0, 34], [32, -12, 28], [62, 2, 30], [28, 10, 30], [-26, 8, 22]].forEach(([dx, dy, r]) => { g.moveTo(x + dx * k + r * k, y + dy * k); g.arc(x + dx * k, y + dy * k, r * k, 0, Math.PI * 2); }); g.fill(); };
    const sun = (x, y, r, col, glow) => { const gr = g.createRadialGradient(x, y, r * 0.5, x, y, r * 3); gr.addColorStop(0, glow); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 3, 0, Math.PI * 2); g.fill();
      const s2 = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); s2.addColorStop(0, mix(col, 0.6)); s2.addColorStop(1, col); g.fillStyle = s2; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
    const ridge = (y0, amp, freq, ph, col, seed) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, GROUND); for(let x = 0; x <= W; x += 20){ g.lineTo(x, y0 - amp * (0.6 * Math.sin(x * freq + ph) + 0.4 * Math.sin(x * freq * 2.3 + seed))); } g.lineTo(W, GROUND); g.closePath(); g.fill(); };
    const spruce = (x, y, h, col, snow) => { g.fillStyle = col; for(let i = 0; i < 3; i++){ const w = h * (0.42 - i * 0.1), yy = y - h * (0.25 + i * 0.25); g.beginPath(); g.moveTo(x, yy - h * 0.32); g.lineTo(x + w, yy + h * 0.12); g.lineTo(x - w, yy + h * 0.12); g.closePath(); g.fill();
        if(snow){ g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, yy - h * 0.32); g.lineTo(x + w * 0.45, yy - h * 0.12); g.lineTo(x - w * 0.45, yy - h * 0.12); g.closePath(); g.fill(); g.fillStyle = col; } }
      g.fillRect(x - h * 0.03, y - h * 0.18, h * 0.06, h * 0.18); };
    if(th === 'ang'){
      sun(1080, 100, 46, '#ffd34d', 'rgba(255,230,140,.6)');
      cloud(170, 120, 1, 0.95); cloud(760, 90, 0.9, 0.95); cloud(470, 170, 0.6, 0.8);
      ridge(560, 40, 0.004, 1, '#b5dca0', 1); ridge(600, 30, 0.006, 3, '#97cf82', 2);
      [[420, 600, 70], [500, 610, 50], [1150, 600, 64]].forEach(([x, y, r]) => { g.fillStyle = '#6b4a2b'; g.fillRect(x - 5, y - r * 0.6, 10, r * 0.6); g.fillStyle = '#5fae4f'; g.beginPath(); g.arc(x, y - r * 0.85, r * 0.45, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.arc(x - r * 0.15, y - r, r * 0.2, 0, Math.PI * 2); g.fill(); });
    }else if(th === 'strand'){
      sun(1060, 110, 44, '#ffe066', 'rgba(255,240,170,.55)');
      cloud(250, 110, 0.9, 0.95); cloud(700, 140, 0.7, 0.9);
      const sea = g.createLinearGradient(0, 470, 0, GROUND); sea.addColorStop(0, '#2f8fc9'); sea.addColorStop(1, '#6cc6e6'); g.fillStyle = sea; g.fillRect(0, 470, W, GROUND - 470);
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; for(let i = 0; i < 26; i++){ const x = hash(i) * W, y = 490 + hash(i + 40) * 120; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 4, x + 20, y); g.stroke(); }
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(560, 470); g.lineTo(560, 418); g.lineTo(590, 466); g.closePath(); g.fill(); g.fillStyle = '#8a5a3a'; g.fillRect(538, 468, 46, 8);
      // Palm.
      const palm = (x, h) => { g.strokeStyle = '#8a6440'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, GROUND); g.quadraticCurveTo(x + 30, GROUND - h * 0.6, x + 14, GROUND - h); g.stroke();
        g.fillStyle = '#3f9a4a'; for(let i = 0; i < 6; i++){ const a = -Math.PI / 2 + (i - 2.5) * 0.55; g.beginPath(); g.ellipse(x + 14 + Math.cos(a) * 40, GROUND - h + Math.sin(a) * 18 + 14, 46, 10, a, 0, Math.PI * 2); g.fill(); } };
      palm(1150, 230); palm(60, 180);
    }else if(th === 'oken'){
      sun(1050, 120, 58, '#fff1b8', 'rgba(255,230,160,.7)');
      ridge(520, 50, 0.003, 0.5, '#f0c487', 4);
      // Pyramider långt bort.
      [[470, 520, 110], [600, 530, 70]].forEach(([x, y, h]) => { g.fillStyle = '#e1ad6c'; g.beginPath(); g.moveTo(x - h, y); g.lineTo(x, y - h); g.lineTo(x + h, y); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h, y); g.lineTo(x + h * 0.15, y); g.closePath(); g.fill(); });
      ridge(590, 34, 0.005, 2.2, '#e8b673', 5);
      const cactus = (x, h) => { g.fillStyle = '#4f9a54'; const r = 10; g.beginPath(); g.roundRect ? g.roundRect(x - r, GROUND - h, r * 2, h, r) : g.rect(x - r, GROUND - h, r * 2, h); g.fill();
        g.beginPath(); g.roundRect ? g.roundRect(x - 34, GROUND - h * 0.7, 14, h * 0.35, 7) : g.rect(x - 34, GROUND - h * 0.7, 14, h * 0.35); g.fill(); g.fillRect(x - 28, GROUND - h * 0.42, 22, 10);
        g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - 5, GROUND - h + 8, 3, h - 16); };
      cactus(1150, 110); cactus(560, 70);
    }else if(th === 'skog'){
      sun(1000, 260, 40, '#ffcf7a', 'rgba(255,190,120,.6)');
      cloud(300, 120, 0.8, 0.6); cloud(820, 90, 0.7, 0.55);
      ridge(420, 90, 0.0035, 2, '#b98e9a', 7); ridge(480, 60, 0.005, 0.4, '#8f7a8f', 8);
      for(let i = 0; i < 30; i++){ const x = (i * 43 + hash(i) * 30) % W; spruce(x, 600, 110 + hash(i + 3) * 60, '#6f9277', false); }
      for(let i = 0; i < 14; i++){ const x = (i * 93 + 20) % W; if(x > 140 && x < 280) continue; spruce(x, GROUND + 4, 160 + hash(i + 9) * 70, '#3a6a48', false); }
    }else if(th === 'vinter'){
      sun(1060, 110, 40, '#fff6d6', 'rgba(255,255,255,.6)');
      cloud(260, 120, 0.9, 0.85); cloud(760, 100, 0.8, 0.85);
      // Snöiga berg.
      [[300, 520, 260, 200], [700, 520, 300, 260], [1050, 520, 230, 180]].forEach(([x, y, w, h]) => { g.fillStyle = '#a9bfd6'; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x, y - h); g.lineTo(x + w, y); g.closePath(); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - w * 0.3, y - h * 0.7); g.lineTo(x, y - h); g.lineTo(x + w * 0.3, y - h * 0.7); g.lineTo(x + w * 0.1, y - h * 0.62); g.lineTo(x - w * 0.08, y - h * 0.72); g.closePath(); g.fill(); });
      ridge(590, 30, 0.006, 1.2, '#e4eef7', 9);
      for(let i = 0; i < 10; i++){ const x = (i * 131 + 30) % W; if(x > 140 && x < 280) continue; spruce(x, GROUND + 4, 120 + hash(i + 2) * 70, '#3b6650', true); }
      g.fillStyle = 'rgba(255,255,255,.85)'; for(let i = 0; i < 80; i++){ g.beginPath(); g.arc(hash(i) * W, hash(i + 99) * (GROUND - 40), 1.5 + hash(i + 7) * 2, 0, Math.PI * 2); g.fill(); }
    }else{
      // Natt: stjärnhimmel, måne och ett slott i silhuett med tända fönster.
      g.fillStyle = '#fff'; for(let i = 0; i < 120; i++){ g.globalAlpha = 0.4 + hash(i + 5) * 0.6; g.beginPath(); g.arc(hash(i) * W, hash(i + 50) * 420, 0.8 + hash(i + 3) * 1.6, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
      sun(1050, 110, 44, '#f4f1dc', 'rgba(220,230,255,.35)');
      g.fillStyle = 'rgba(160,160,140,.35)'; [[1036, 98, 8], [1062, 122, 6], [1048, 128, 4]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
      ridge(560, 40, 0.004, 1, '#1d3150', 11);
      g.fillStyle = '#18263f'; const cx = 520;
      g.fillRect(cx - 120, 420, 240, 160); [[-130, 380, 50], [80, 380, 50], [-30, 340, 60]].forEach(([dx, y, w]) => { g.fillRect(cx + dx, y, w, 200); g.beginPath(); g.moveTo(cx + dx - 6, y); g.lineTo(cx + dx + w / 2, y - 50); g.lineTo(cx + dx + w + 6, y); g.closePath(); g.fill(); });
      for(let x = cx - 120; x < cx + 120; x += 24) g.fillRect(x, 408, 14, 14);
      g.fillStyle = '#ffd56a'; [[cx - 110, 420], [cx + 100, 420], [cx, 380], [cx - 60, 470], [cx + 50, 470]].forEach(([x, y]) => { g.beginPath(); g.roundRect ? g.roundRect(x - 5, y, 10, 16, 5) : g.rect(x - 5, y, 10, 16); g.fill(); });
      ridge(600, 26, 0.006, 3, '#22402d', 12);
    }
    // Marken med en ljusare kant och lite struktur.
    const gr = g.createLinearGradient(0, GROUND, 0, H); gr.addColorStop(0, T.ground[0]); gr.addColorStop(1, T.ground[1]); g.fillStyle = gr; g.fillRect(0, GROUND, W, H - GROUND);
    g.fillStyle = T.top; g.fillRect(0, GROUND - 2, W, 7);
    for(let i = 0; i < 90; i++){ const x = hash(i + 200) * W, y = GROUND + 10 + hash(i + 300) * (H - GROUND - 14);
      if(th === 'ang' || th === 'skog' || th === 'natt'){ g.fillStyle = th === 'natt' ? 'rgba(0,0,0,.18)' : 'rgba(0,60,0,.18)'; g.fillRect(x, y, 2, 6); }
      else if(th === 'vinter'){ g.fillStyle = 'rgba(120,150,190,.18)'; g.beginPath(); g.ellipse(x, y, 10, 2, 0, 0, Math.PI * 2); g.fill(); }
      else { g.strokeStyle = 'rgba(150,110,60,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 3, x + 24, y); g.stroke(); } }
    if(th === 'ang'){ ['#ff6f91', '#fff', '#ffd34d', '#b77dff'].forEach((c, k) => { g.fillStyle = c; for(let i = 0; i < 10; i++){ const x = hash(i * 7 + k) * W; if(x > 150 && x < 270) continue; g.beginPath(); g.arc(x, GROUND + 3 + hash(i + k * 11) * 8, 3, 0, Math.PI * 2); g.fill(); } }); }
    if(th === 'strand'){ g.fillStyle = '#f7b9c4'; [[420, 662], [880, 676], [640, 690]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, Math.PI, 0); g.fill(); }); }
    if(th === 'skog'){ [[440, GROUND + 2], [1170, GROUND + 4]].forEach(([x, y]) => { g.fillStyle = '#f2ebe0'; g.fillRect(x - 2, y - 12, 4, 12); g.fillStyle = '#d6402f'; g.beginPath(); g.arc(x, y - 12, 9, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 3, y - 15, 1.6, 0, Math.PI * 2); g.arc(x + 3, y - 17, 1.4, 0, Math.PI * 2); g.fill(); }); }
    // Temats namn uppe till vänster.
    g.font = 'bold 22px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = T.dark ? 'rgba(255,255,255,.8)' : 'rgba(29,40,66,.55)'; g.fillText(T.name, 24, 40);
  }
  // En kloss, ritad med mitten i origo. fast = sten som inte rör sig.
  function drawBlock(g, w, h, th, fast){
    const T = THEMES[th], rr = (x, y, ww, hh, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, ww, hh, r) : g.rect(x, y, ww, hh); };
    const x = -w / 2, y = -h / 2;
    if(fast){
      const base = {gra: '#9aa3ad', klippa: '#7f8a92', rod: '#c7774a', moss: '#8d9488', sno: '#9aa6b2', tegel: '#9a5a44'}[T.stone];
      const gr = g.createLinearGradient(x, y, x + w * 0.3, y + h); gr.addColorStop(0, mix(base, 0.3)); gr.addColorStop(1, mix(base, -0.35));
      rr(x, y, w, h, 6); g.fillStyle = gr; g.fill();
      g.save(); rr(x, y, w, h, 6); g.clip();
      if(T.stone === 'tegel'){
        g.strokeStyle = 'rgba(40,20,15,.45)'; g.lineWidth = 1.5; for(let yy = y + 10, row = 0; yy < y + h; yy += 10, row++){ g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); for(let xx = x + (row % 2) * 11; xx < x + w; xx += 22){ g.beginPath(); g.moveTo(xx, yy - 10); g.lineTo(xx, yy); g.stroke(); } }
      }else if(T.stone === 'rod'){
        g.strokeStyle = 'rgba(120,50,20,.35)'; g.lineWidth = 2; for(let yy = y + 8; yy < y + h; yy += 9){ g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + 3, x + w, yy); g.stroke(); }
      }else{
        for(let i = 0; i < Math.max(3, w * h / 500); i++){ const px = x + hash(i + w) * w, py = y + hash(i + h * 3) * h, r = 3 + hash(i + 9) * 6;
          g.fillStyle = 'rgba(0,0,0,.14)'; g.beginPath(); g.ellipse(px, py, r * 1.3, r, 0.4, 0, Math.PI * 2); g.fill();
          g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(px - 1, py - 1, r * 0.8, r * 0.5, 0.4, 0, Math.PI * 2); g.fill(); }
      }
      if(T.stone === 'moss'){ g.fillStyle = '#5f9a4c'; g.beginPath(); g.moveTo(x, y); for(let xx = x; xx <= x + w; xx += 8) g.lineTo(xx, y + 4 + hash(xx) * 6); g.lineTo(x + w, y); g.closePath(); g.fill(); }
      if(T.stone === 'klippa'){ g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, y, w, h * 0.3); }
      g.restore();
      if(T.stone === 'sno'){ g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 2, y + 4); g.quadraticCurveTo(x - 2, y - 6, x + 8, y - 6); g.lineTo(x + w - 8, y - 6); g.quadraticCurveTo(x + w + 2, y - 6, x + w + 2, y + 4); for(let xx = x + w; xx >= x; xx -= 10) g.lineTo(xx, y + 4 + hash(xx) * 6); g.closePath(); g.fill(); }
      rr(x, y, w, h, 6); g.strokeStyle = mix(base, -0.55); g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 4, y + 2, w - 8, 2);
      return;
    }
    if(T.mat === 'ice'){
      const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, 'rgba(235,250,255,.95)'); gr.addColorStop(0.5, 'rgba(170,220,240,.85)'); gr.addColorStop(1, 'rgba(110,180,215,.9)');
      rr(x, y, w, h, 4); g.fillStyle = gr; g.fill();
      g.save(); rr(x, y, w, h, 4); g.clip();
      g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x, y + h * 0.7); g.lineTo(x + w * 0.4, y); g.lineTo(x + w * 0.55, y); g.lineTo(x + w * 0.15, y + h); g.lineTo(x, y + h); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + w * 0.65, y + h * 0.3); g.lineTo(x + w * 0.8, y + h * 0.55); g.lineTo(x + w * 0.72, y + h * 0.8); g.stroke();
      g.restore();
      rr(x, y, w, h, 4); g.strokeStyle = '#5c9cc2'; g.lineWidth = 1.6; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x + 3, y + 2, w - 6, 2);
      return;
    }
    const c = T.wood, sand = T.mat === 'sand';
    const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, mix(c, 0.28)); gr.addColorStop(0.5, c); gr.addColorStop(1, mix(c, -0.25));
    rr(x, y, w, h, sand ? 3 : 4); g.fillStyle = gr; g.fill();
    g.save(); rr(x, y, w, h, 4); g.clip();
    const crate = Math.abs(w - h) < 14 && !sand;
    if(sand){
      // Sandsten: tunna lager och små hål.
      g.strokeStyle = 'rgba(140,90,40,.3)'; g.lineWidth = 1.5; for(let yy = y + 6; yy < y + h; yy += 7){ g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + 2, x + w, yy - 1); g.stroke(); }
      g.fillStyle = 'rgba(120,80,40,.3)'; for(let i = 0; i < w * h / 300; i++){ g.beginPath(); g.arc(x + hash(i + w) * w, y + hash(i * 3 + h) * h, 1.2, 0, Math.PI * 2); g.fill(); }
    }else if(crate){
      // Låda: ram av brädor och ett kryss.
      const b = Math.max(5, w * 0.16); g.strokeStyle = mix(c, -0.35); g.lineWidth = 1.4;
      g.fillStyle = mix(c, -0.12); g.fillRect(x, y, w, b); g.fillRect(x, y + h - b, w, b); g.fillRect(x, y, b, h); g.fillRect(x + w - b, y, b, h);
      g.save(); g.translate(0, 0); g.beginPath(); g.moveTo(x + b, y + b); g.lineTo(x + w - b, y + h - b); g.lineWidth = b * 0.9; g.strokeStyle = mix(c, -0.12); g.stroke(); g.restore();
      g.strokeStyle = mix(c, -0.4); g.lineWidth = 1; g.strokeRect(x + b, y + b, w - 2 * b, h - 2 * b);
      g.fillStyle = '#5b6470'; [[x + b / 2, y + b / 2], [x + w - b / 2, y + b / 2], [x + b / 2, y + h - b / 2], [x + w - b / 2, y + h - b / 2]].forEach(([px, py]) => { g.beginPath(); g.arc(px, py, 1.6, 0, Math.PI * 2); g.fill(); });
    }else{
      // Planka: ådring längs den långa sidan och spikar i ändarna.
      const along = w > h, L = along ? w : h, S = along ? h : w;
      g.strokeStyle = 'rgba(110,60,25,.35)'; g.lineWidth = 1.2;
      for(let k = 1; k < 4; k++){ const o = -S / 2 + S * k / 4; g.beginPath();
        for(let t = 0; t <= 1.001; t += 0.1){ const p = -L / 2 + L * t, q = o + Math.sin(t * 9 + k * 2) * 1.6; along ? (t ? g.lineTo(p, q) : g.moveTo(p, q)) : (t ? g.lineTo(q, p) : g.moveTo(q, p)); } g.stroke(); }
      if(L > 60){ g.strokeStyle = 'rgba(110,60,25,.4)'; g.beginPath(); along ? g.ellipse(L * 0.15, 0, 5, Math.min(3, S / 4), 0, 0, Math.PI * 2) : g.ellipse(0, L * 0.15, Math.min(3, S / 4), 5, 0, 0, Math.PI * 2); g.stroke(); }
      g.fillStyle = '#5b6470'; [-1, 1].forEach(sg => { const p = sg * (L / 2 - 6); g.beginPath(); along ? g.arc(p, 0, 1.8, 0, Math.PI * 2) : g.arc(0, p, 1.8, 0, Math.PI * 2); g.fill(); });
    }
    g.restore();
    rr(x, y, w, h, sand ? 3 : 4); g.strokeStyle = mix(c, -0.5); g.lineWidth = 1.6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 3, y + 1.5, w - 6, 1.6);
  }
  // Stjärna: blank guldstjärna med kontur och glansfläck.
  function drawStar(g, R, glow){
    if(glow){ const gl = g.createRadialGradient(0, 0, R * 0.4, 0, 0, R * 2); gl.addColorStop(0, 'rgba(255,220,100,.55)'); gl.addColorStop(1, 'rgba(255,220,100,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, R * 2, 0, Math.PI * 2); g.fill(); }
    g.beginPath(); for(let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.48 : R * 1.12; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath();
    const gr = g.createRadialGradient(-R * 0.3, -R * 0.4, 0, 0, 0, R * 1.2); gr.addColorStop(0, '#fff6c2'); gr.addColorStop(0.45, '#ffcf2e'); gr.addColorStop(1, '#e08a00');
    g.fillStyle = gr; g.fill(); g.strokeStyle = '#a85f00'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-R * 0.28, -R * 0.38, R * 0.22, R * 0.12, -0.6, 0, Math.PI * 2); g.fill();
  }

  // ---------- Bollarna ----------
  // heavy = hur hårt bollen slår sönder saker. need = så många klara banor som krävs innan bollen är med överallt.
  const BALLS = {
    vanlig:  {name: 'Bollen', need: 0, density: 0.006, rest: 0.3, heavy: 1, col: '#e8473c'},
    jarn:    {name: 'Järnkulan', need: 2, density: 0.02, rest: 0.05, heavy: 2, col: '#6f7a88', tip: 'Tung! Den krossar trä och glas.'},
    studs:   {name: 'Studsbollen', need: 4, density: 0.005, rest: 0.88, heavy: 0.9, col: '#37b86b', tip: 'Den studsar massor!'},
    trippel: {name: 'Trippelbollen', need: 6, density: 0.005, rest: 0.3, heavy: 0.9, col: '#8a5be0', tip: 'Tryck när den flyger, så blir den tre!', tap: true},
    bomb:    {name: 'Bombbollen', need: 8, density: 0.006, rest: 0.1, heavy: 1, col: '#2f3440', tip: 'Tryck när du vill att den ska smälla!', tap: true}
  };
  const BALL_IDS = Object.keys(BALLS);
  const FRAG = {glas: 3.5, tra: 10, tnt: 4.5};        // så hård träff tål materialet
  const BLAST = 150;                                  // så långt når en smäll

  // Hela spelets värld och regler. Används av spelet och av testerna, så att de räknar likadant.
  // sim.events fylls med det som hänt (krasch, smäll, stjärna …), och spelet gör ljud och bilder av det.
  function makeSim(M, bana, cfg){
    const engine = M.Engine.create({enableSleeping: true});
    engine.gravity.y = 1;
    const world = engine.world, B = M.Bodies;
    const sim = {engine, bana, blocks: [], stars: [], balloons: [], fans: bana.fans || [], blades: [], balls: [], events: [], state: 'ready', tick: 0, shots: 0, type: 'vanlig', firstHit: null, used: false, found: 0};
    const ground = B.rectangle(W / 2, GROUND + 40, W * 3, 80, {isStatic: true, friction: 0.9, label: 'ground'});
    M.Composite.add(world, ground);
    const addBlock = b => {
      const base = {isStatic: !!b.fast, friction: 0.8, restitution: 0.05, density: 0.002, label: 'block', plugin: {w: b.w, h: b.h, r: b.r, mat: b.mat || null, skin: b.skin || null}};
      if(b.mat === 'is'){ base.friction = 0.02; base.frictionStatic = 0.1; }
      if(b.mat === 'studs') base.restitution = 1.05;
      if(b.mat === 'tunna'){ base.friction = 0.5; base.density = 0.004; base.frictionAir = 0.002; }
      if(b.mat === 'glas') base.density = 0.0015;
      const body = b.r ? B.circle(b.x, b.y, b.r, base) : B.rectangle(b.x, b.y, b.w, b.h, base);
      if(b.a) M.Body.setAngle(body, b.a);
      M.Composite.add(world, body); sim.blocks.push(body); return body;
    };
    const addStar = s => {
      const body = s.cage ? B.rectangle(s.x, s.y, 52, 52, {friction: 0.8, restitution: 0.05, density: 0.0015, label: 'star'})
        : B.circle(s.x, s.y, STAR_R, {friction: 0.9, restitution: 0.1, density: 0.0008, label: 'star'});
      M.Composite.add(world, body);
      const st = {body, start: {x: s.x, y: s.y}, got: false, cage: !!s.cage}; sim.stars.push(st); return body;
    };
    bana.blocks.forEach(addBlock);
    bana.stars.forEach(addStar);
    (bana.balloons || []).forEach(b => {
      const body = B.circle(b.x, b.y, 34, {isStatic: true, isSensor: true, label: 'balloon'});
      const load = b.load.w ? addBlock(b.load) : addStar(b.load), half = b.load.w ? b.load.h / 2 : b.load.cage ? 26 : STAR_R;
      const rope = M.Constraint.create({pointA: {x: b.x, y: b.y + 34}, bodyB: load, pointB: {x: 0, y: -half}, stiffness: 0.9, damping: 0.1});
      M.Composite.add(world, [body, rope]);
      sim.balloons.push({body, rope, load, half, x: b.x, y: b.y, popped: false});
    });
    if(bana.rotor){
      const r = bana.rotor;
      [0, Math.PI / 2].forEach(a => { const body = B.rectangle(r.x, r.y, r.len * 2, 16, {isStatic: true, friction: 0.3, restitution: 0.5, label: 'blade'}); M.Body.setAngle(body, a); M.Composite.add(world, body); sim.blades.push(body); });
    }
    const wake = () => M.Composite.allBodies(world).forEach(b => { if(!b.isStatic) M.Sleeping.set(b, false); });
    const kill = [];                                 // tas bort efter fysiksteget
    const emit = (k, o) => sim.events.push(Object.assign({k}, o));
    function got(st){
      if(!st || st.got) return;
      st.got = true; sim.found++; kill.push(st.body);
      emit(st.cage ? 'djur' : 'stjarna', {x: st.body.position.x, y: st.body.position.y, st});
    }
    function smash(b){
      if(b.dead) return; b.dead = true; kill.push(b);
      emit('kras', {x: b.position.x, y: b.position.y, a: b.angle, w: b.plugin.w, h: b.plugin.h, mat: b.plugin.mat});
      if(b.plugin.mat === 'tnt') sim.booms.push({x: b.position.x, y: b.position.y, t: 5});
    }
    function pop(bl){
      if(bl.popped) return; bl.popped = true; kill.push(bl.body); M.Composite.remove(world, bl.rope);
      emit('ballong', {x: bl.x, y: bl.y});
    }
    sim.booms = [];
    function boom(x, y){
      emit('small', {x, y});
      sim.blocks.forEach(b => {
        if(b.dead) return;
        const dx = b.position.x - x, dy = b.position.y - y, d = Math.max(1, Math.hypot(dx, dy) - Math.min(b.plugin.w, b.plugin.h) / 2);
        if(d > BLAST) return;
        if(FRAG[b.plugin.mat]){ smash(b); return; }
        if(b.isStatic) return;
        const k = 15 * (1 - d / (BLAST * 1.3)), L = Math.hypot(dx, dy) || 1;
        M.Sleeping.set(b, false); M.Body.setVelocity(b, {x: b.velocity.x + dx / L * k, y: b.velocity.y + dy / L * k - 3}); M.Body.setAngularVelocity(b, dx / 900);
      });
      sim.stars.forEach(s => { if(!s.got && Math.hypot(s.body.position.x - x, s.body.position.y - y) < BLAST * 0.8) got(s); });
      sim.balloons.forEach(b => { if(!b.popped && Math.hypot(b.x - x, b.y - y) < BLAST) pop(b); });
    }
    M.Events.on(engine, 'collisionStart', e => {
      e.pairs.forEach(pair => {
        const A = pair.bodyA, C = pair.bodyB, ball = A.label === 'ball' ? A : C.label === 'ball' ? C : null, other = ball ? (ball === A ? C : A) : null;
        if(A.dead || C.dead){ pair.isActive = false; return; }
        const n = pair.collision.normal, hit = Math.abs((A.velocity.x - C.velocity.x) * n.x + (A.velocity.y - C.velocity.y) * n.y);
        if(ball && other.label === 'balloon'){ pop(sim.balloons.find(b => b.body === other)); return; }
        if(ball && other.label === 'star') got(sim.stars.find(s => s.body === other));
        if(ball && !ball.hitAt && other.label !== 'ball'){ ball.hitAt = sim.tick; if(!sim.firstHit) sim.firstHit = {x: ball.position.x, y: ball.position.y}; }
        if(!sim.shots) return;                       // inget går sönder innan första skottet
        const heavy = ball ? BALLS[sim.type].heavy : 1;
        [A, C].forEach(b => {
          if(b.label !== 'block' || b.dead) return;
          const lim = FRAG[b.plugin.mat]; if(!lim || hit * heavy < lim) return;
          smash(b); pair.isActive = false;
          if(ball){ const k = b.plugin.mat === 'glas' ? 0.88 : b.plugin.mat === 'tra' ? 0.62 : 0.4, h = heavy > 1.5 ? Math.sqrt(k) : k; M.Body.setVelocity(ball, {x: ball.velocity.x * h, y: ball.velocity.y * h}); }
        });
        // En bur öppnas också av en hård smäll mot något annat.
        [A, C].forEach(b => { if(b.label === 'star' && hit > 6){ const st = sim.stars.find(s => s.body === b); if(st && st.cage) got(st); } });
        if(hit > 5) emit('duns', {v: hit, mat: other ? other.plugin && other.plugin.mat : null, x: pair.collision.supports[0] ? pair.collision.supports[0].x : 0});
      });
    });
    const mk = (x, y, r, type) => {
      const T = BALLS[type], b = B.circle(x, y, r, {density: T.density, friction: 0.5, restitution: T.rest, frictionAir: 0.005, label: 'ball'});
      return b;
    };
    sim.load = type => {
      sim.balls.forEach(b => M.Composite.remove(world, b));
      sim.type = type;
      const b = mk(SLING.x, SLING.y, cfg.ballR, type); M.Body.setStatic(b, true); M.Composite.add(world, b);
      sim.balls = [b]; sim.state = 'ready'; sim.used = false; sim.firstHit = null;
    };
    sim.shoot = pull => {
      const b = sim.balls[0]; M.Body.setPosition(b, pull);
      M.Body.setStatic(b, false); M.Sleeping.set(b, false);
      M.Body.setVelocity(b, {x: (SLING.x - pull.x) * POWER, y: (SLING.y - pull.y) * POWER});
      sim.state = 'flying'; sim.t0 = sim.tick; sim.slow = 0; sim.shots++; sim.used = false; sim.firstHit = null;
    };
    // Tryck i luften: trippelbollen delar sig, bombbollen smäller.
    sim.tap = () => {
      if(sim.state !== 'flying' || sim.used || !BALLS[sim.type].tap) return false;
      const b = sim.balls[0];
      if(sim.type === 'trippel'){
        if(b.hitAt) return false;
        sim.used = true;
        [-0.2, 0.2].forEach(a => { const c = Math.cos(a), s = Math.sin(a), v = b.velocity, q = mk(b.position.x, b.position.y + a * 160, cfg.ballR * 0.8, 'trippel'); M.Composite.add(world, q); M.Body.setVelocity(q, {x: v.x * c - v.y * s, y: v.x * s + v.y * c}); sim.balls.push(q); });
        emit('dela', {x: b.position.x, y: b.position.y});
      }else{ sim.used = true; const p0 = {x: b.position.x, y: b.position.y}; M.Composite.remove(world, b); sim.balls = []; boom(p0.x, p0.y); wake(); }
      return true;
    };
    // Ett steg på 1/60 sekund.
    sim.step = () => {
      sim.tick++;
      if(sim.state === 'flying') sim.balls.forEach(b => sim.fans.forEach(f => {
        if(Math.abs(b.position.x - f.x) < f.w / 2 && Math.abs(b.position.y - f.y) < f.h / 2){ const k = sim.type === 'jarn' ? 0.35 : 1; M.Body.setVelocity(b, {x: b.velocity.x + f.ax * k, y: b.velocity.y + f.ay * k}); }
      }));
      if(sim.blades.length) sim.blades.forEach(b => M.Body.setAngle(b, b.angle + bana.rotor.speed, true));
      M.Engine.update(engine, 1000 / 60);
      sim.booms.forEach(b => b.t--);
      sim.booms.filter(b => b.t <= 0).forEach(b => { sim.booms.splice(sim.booms.indexOf(b), 1); boom(b.x, b.y); });
      sim.stars.forEach(s => { if(!s.got && Math.hypot(s.body.position.x - s.start.x, s.body.position.y - s.start.y) > STAR_MOVE) got(s); });
      if(kill.length){ kill.splice(0).forEach(b => M.Composite.remove(world, b)); sim.blocks = sim.blocks.filter(b => !b.dead);  wake(); }
      if(sim.state === 'flying'){
        const b0 = sim.balls[0];
        if(sim.type === 'bomb' && b0 && b0.hitAt && sim.tick - b0.hitAt > 45) sim.tap();
        if(sim.type === 'trippel' && cfg.auto && !sim.used && b0.velocity.y > 1.5) sim.tap();
        sim.slow = sim.balls.every(b => b.isSleeping || (b.speed < 0.25 && b.angularSpeed < 0.02)) ? sim.slow + 1 : 0;
        const out = sim.balls.every(b => b.position.x > W + 150 || b.position.x < -150 || b.position.y > H + 150);
        if(out || sim.slow > 54 || sim.tick - sim.t0 > 540){ if(!sim.booms.length) sim.state = 'done'; }
      }
    };
    return sim;
  }

  // ---------- Nya saker att rita: material, burar, djur, bollar, ballonger och fläktar ----------
  const ANIMAL = {ang: ['kanin', 'Kaninen'], strand: ['krabba', 'Krabban'], oken: ['odla', 'Ödlan'], skog: ['ekorre', 'Ekorren'], vinter: ['pingvin', 'Pingvinen'], natt: ['uggla', 'Ugglan']};
  const EMO = {kanin: '🐰', krabba: '🦀', odla: '🦎', ekorre: '🐿️', pingvin: '🐧', uggla: '🦉'};
  const shape = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const disc = (g, x, y, rx, ry, a) => { g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, a || 0, 0, Math.PI * 2); };
  function drawKind(g, w, h, th, pl, fast){
    const x = -w / 2, y = -h / 2, mat = pl.mat, skin = pl.skin;
    if(mat === 'glas'){
      const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, 'rgba(225,250,255,.75)'); gr.addColorStop(0.5, 'rgba(150,215,235,.4)'); gr.addColorStop(1, 'rgba(190,240,250,.65)');
      shape(g, x, y, w, h, 3); g.fillStyle = gr; g.fill(); g.save(); shape(g, x, y, w, h, 3); g.clip();
      g.strokeStyle = 'rgba(255,255,255,.75)'; const st = Math.max(20, Math.min(w, h) * 1.4);
      for(let k = -h; k < w + h; k += st * 1.6){ g.lineWidth = Math.min(w, h) * 0.18; g.beginPath(); g.moveTo(x + k, y + h); g.lineTo(x + k + h * 0.6, y); g.stroke(); }
      g.restore(); shape(g, x, y, w, h, 3); g.strokeStyle = '#3f9dbd'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(x + 3, y + 2, w - 6, 2); return true;
    }
    if(mat === 'tra'){
      // Skört trä: ljusare plankor med tydliga sprickor.
      const keep = THEMES.ang.wood, gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, mix(keep, 0.45)); gr.addColorStop(1, mix(keep, 0.05));
      shape(g, x, y, w, h, 3); g.fillStyle = gr; g.fill(); g.save(); shape(g, x, y, w, h, 3); g.clip();
      g.strokeStyle = '#5a3414'; g.lineWidth = 2; g.lineJoin = 'round'; const al = w > h, L = al ? w : h, S = al ? h : w;
      for(let o = -L / 2 + L * 0.3; o < L / 2; o += Math.max(34, L * 0.4)){ g.beginPath(); [[0, -0.5], [5, -0.2], [-4, 0.05], [4, 0.3], [-1, 0.5]].forEach(([d, q], i) => { const a = o + d, b = q * S; al ? (i ? g.lineTo(a, b) : g.moveTo(a, b)) : (i ? g.lineTo(b, a) : g.moveTo(b, a)); }); g.stroke(); }
      g.restore(); shape(g, x, y, w, h, 3); g.strokeStyle = '#7a4a20'; g.lineWidth = 1.8; g.stroke(); return true;
    }
    if(mat === 'is'){ const T = THEMES.vinter; drawBlock(g, w, h, 'vinter', false); return !!T; }
    if(mat === 'tnt'){
      const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#ff7a5c'); gr.addColorStop(0.5, '#dd3a28'); gr.addColorStop(1, '#961c12');
      shape(g, x, y, w, h, 5); g.fillStyle = gr; g.fill(); g.strokeStyle = '#5e0f08'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#fff3d6'; g.fillRect(x + 1, -h * 0.2, w - 2, h * 0.4); g.fillStyle = '#2b1e1e'; g.font = `900 ${Math.round(h * 0.33)}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TNT', 0, 1);
      g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 4, y + 3, w - 8, 3); return true;
    }
    if(mat === 'studs'){
      g.strokeStyle = '#59636f'; g.lineWidth = 3; for(let i = 0; i < 6; i++){ const sx = x + 12 + i * (w - 24) / 5; g.beginPath(); for(let k = 0; k <= 6; k++) g.lineTo(sx + (k % 2 ? 5 : -5), y + 8 + k * (h - 8) / 6); g.stroke(); }
      const gr = g.createLinearGradient(0, y, 0, y + 10); gr.addColorStop(0, '#8fd0ff'); gr.addColorStop(1, '#1f63c8'); shape(g, x, y, w, 11, 5); g.fillStyle = gr; g.fill(); g.strokeStyle = '#123f86'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#ffd34d'; for(let i = 0; i < 3; i++){ const a = (i + 1) * w / 4 + x; g.beginPath(); g.moveTo(a - 7, y + 8.5); g.lineTo(a, y + 2); g.lineTo(a + 7, y + 8.5); g.fill(); } return true;
    }
    if(mat === 'tunna'){
      const r = w / 2, gr = g.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r); gr.addColorStop(0, '#dca066'); gr.addColorStop(1, '#8a5526');
      disc(g, 0, 0, r); g.fillStyle = gr; g.fill(); g.strokeStyle = '#4a5058'; g.lineWidth = 4; disc(g, 0, 0, r - 2); g.stroke();
      g.strokeStyle = 'rgba(70,35,10,.6)'; g.lineWidth = 1.6; [-0.5, 0, 0.5].forEach(k => { const q = Math.sqrt(1 - k * k) * (r - 4); g.beginPath(); g.moveTo(-q, k * r); g.lineTo(q, k * r); g.stroke(); });
      disc(g, r * 0.35, -r * 0.22, r * 0.13); g.fillStyle = '#4b2a10'; g.fill(); return true;
    }
    if(!skin) return false;
    const fill = (c0, c1, line, r) => { const gr = g.createLinearGradient(x, y, x + w * 0.2, y + h); gr.addColorStop(0, c0); gr.addColorStop(1, c1); shape(g, x, y, w, h, r || 5); g.fillStyle = gr; g.fill(); g.strokeStyle = line; g.lineWidth = 2; g.stroke(); };
    const inside = f => { g.save(); shape(g, x + 1, y + 1, w - 2, h - 2, 4); g.clip(); f(); g.restore(); };
    if(skin === 'sno'){ fill('#ffffff', '#b9d3ea', '#7fa5c6', 9); g.fillStyle = 'rgba(130,170,205,.35)'; for(let i = 0; i < 6; i++){ disc(g, x + 8 + hash(i + w) * (w - 16), y + 10 + hash(i * 3 + h) * (h - 16), 4, 2); g.fill(); } g.fillStyle = '#fff'; shape(g, x + 4, y + 3, w - 8, 6, 3); g.fill(); return true; }
    if(skin === 'skrov'){ fill('#a5672f', '#5f3413', '#3a1d08', 6); inside(() => { g.strokeStyle = 'rgba(40,18,4,.55)'; g.lineWidth = 1.6; for(let yy = y + 14; yy < y + h; yy += 14){ g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); } if(w > 250){ g.fillStyle = '#ffd36b'; for(let i = 0; i < 4; i++){ disc(g, x + w * (0.2 + i * 0.2), 2, 8); g.fill(); g.strokeStyle = '#3a1d08'; g.lineWidth = 3; g.stroke(); } } g.fillStyle = '#e0ae3c'; g.fillRect(x, y, w, 4); }); return true; }
    if(skin === 'mast'){ fill('#c18a52', '#6e431d', '#3a1d08', 4); return true; }
    if(skin === 'kvarn'){ fill('#fbf4e6', '#c9b896', '#7c6a48', 6); inside(() => { g.strokeStyle = 'rgba(120,100,60,.3)'; g.lineWidth = 1.5; for(let yy = y + 16, r = 0; yy < y + h; yy += 16, r++){ g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); for(let xx = x + (r % 2) * 14; xx < x + w; xx += 28){ g.beginPath(); g.moveTo(xx, yy - 16); g.lineTo(xx, yy); g.stroke(); } } });
      g.fillStyle = '#7a4a24'; shape(g, -14, y + h - 48, 28, 48, [14, 14, 0, 0]); g.fill(); g.fillStyle = '#8fd0ee'; disc(g, 0, y + h * 0.42, 12); g.fill(); g.strokeStyle = '#7a4a24'; g.lineWidth = 3; g.stroke(); return true; }
    if(skin === 'stam'){ const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, '#6b4322'); gr.addColorStop(0.4, '#a8703c'); gr.addColorStop(1, '#54331a'); g.fillStyle = gr; g.beginPath(); g.moveTo(x + 4, y); g.lineTo(x + w - 4, y); g.quadraticCurveTo(x + w - 6, y + h * 0.8, x + w + 8, y + h); g.lineTo(x - 8, y + h); g.quadraticCurveTo(x + 6, y + h * 0.8, x + 4, y); g.fill(); g.strokeStyle = 'rgba(50,25,8,.5)'; g.lineWidth = 2; for(let i = 1; i < 5; i++){ g.beginPath(); g.moveTo(x + i * w / 5, y + 8); g.quadraticCurveTo(x + i * w / 5 + 6, 0, x + i * w / 5 - 2, y + h - 6); g.stroke(); } disc(g, 6, 10, 10, 15); g.fillStyle = '#3d2410'; g.fill(); return true; }
    if(skin === 'gren'){ fill('#a8703c', '#5d3819', '#3a1d08', 9); return true; }
    if(skin === 'drake' || skin === 'huvud'){
      fill('#7be07f', '#1f8a4c', '#0d4a28', skin === 'huvud' ? 18 : 9); inside(() => { g.strokeStyle = 'rgba(10,70,35,.4)'; g.lineWidth = 2; for(let yy = y + 10, r = 0; yy < y + h + 10; yy += 12, r++) for(let xx = x + (r % 2) * 9; xx < x + w + 10; xx += 18){ g.beginPath(); g.arc(xx, yy - 6, 9, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } });
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 9, y + 3, w - 18, 3);
      if(skin === 'huvud'){ // vänd åt vänster, mot slangbellan
        g.fillStyle = '#fff'; disc(g, 6, y + 18, 11, 12); g.fill(); g.strokeStyle = '#0d4a28'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#2b1e1e'; disc(g, 2, y + 19, 5, 7); g.fill(); g.fillStyle = '#fff'; disc(g, 0, y + 16, 2); g.fill();
        g.fillStyle = '#0d4a28'; disc(g, x + 13, y + 17, 3, 4); g.fill(); g.beginPath(); g.moveTo(x + 4, y + 36); g.quadraticCurveTo(-10, y + 42, 14, y + 36); g.strokeStyle = '#0d4a28'; g.lineWidth = 3; g.stroke();
        g.fillStyle = '#fff'; [12, 28, 44].forEach(d => { g.beginPath(); g.moveTo(x + d, y + 38); g.lineTo(x + d + 9, y + 39); g.lineTo(x + d + 4, y + 48); g.fill(); });
        g.fillStyle = '#ffcf4a'; [[30, -1], [44, 0]].forEach(([d]) => { g.beginPath(); g.moveTo(d - 7, y + 2); g.lineTo(d + 9, y - 9); g.lineTo(d + 5, y + 5); g.fill(); }); }
      return true;
    }
    return false;
  }
  // Djuren: runda och enkla, ritade med mitten i origo. happy = nyss befriad.
  function drawAnimal(g, kind, R, happy){
    const body = (c, rx, ry, y) => { const gr = g.createRadialGradient(-R * 0.3, (y || 0) - R * 0.4, 1, 0, y || 0, R * 1.1); gr.addColorStop(0, mix(c, 0.45)); gr.addColorStop(1, c); g.fillStyle = gr; disc(g, 0, y || 0, rx, ry); g.fill(); g.strokeStyle = mix(c, -0.5); g.lineWidth = R * 0.07; g.stroke(); };
    const part = (c, x, y, rx, ry, a) => { g.fillStyle = c; disc(g, x, y, rx, ry, a); g.fill(); g.strokeStyle = mix(c, -0.5); g.lineWidth = R * 0.06; g.stroke(); };
    const c = {kanin: '#cfc4bb', krabba: '#f0573d', odla: '#7cc24a', ekorre: '#c9692b', pingvin: '#33415c', uggla: '#a9764a'}[kind];
    if(kind === 'kanin') [-1, 1].forEach(s => { part(c, s * R * 0.35, -R * 1.05, R * 0.2, R * 0.55, s * 0.15); g.fillStyle = '#f4a9b4'; disc(g, s * R * 0.35, -R * 1.02, R * 0.09, R * 0.36, s * 0.15); g.fill(); });
    if(kind === 'ekorre'){ part('#b4561d', R * 0.85, -R * 0.3, R * 0.42, R * 0.8, 0.35); [-1, 1].forEach(s => part(c, s * R * 0.5, -R * 0.8, R * 0.18, R * 0.3, s * 0.3)); }
    if(kind === 'krabba') [-1, 1].forEach(s => { part(c, s * R * 1.05, -R * 0.45, R * 0.36, R * 0.3, s * 0.5); g.strokeStyle = mix(c, -0.3); g.lineWidth = R * 0.12; [0.2, 0.5].forEach(k => { g.beginPath(); g.moveTo(s * R * 0.7, R * k); g.lineTo(s * R * 1.15, R * (k + 0.35)); g.stroke(); }); });
    if(kind === 'odla'){ g.strokeStyle = c; g.lineWidth = R * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(R * 0.6, R * 0.5); g.quadraticCurveTo(R * 1.4, R * 0.7, R * 1.2, -R * 0.1); g.stroke(); g.fillStyle = '#f2b33d'; [-0.4, 0, 0.4].forEach(k => { g.beginPath(); g.moveTo(R * (k - 0.17), -R * 0.8); g.lineTo(R * k, -R * 1.2); g.lineTo(R * (k + 0.17), -R * 0.8); g.fill(); }); }
    if(kind === 'uggla') [-1, 1].forEach(s => { g.fillStyle = c; g.beginPath(); g.moveTo(s * R * 0.25, -R * 0.8); g.lineTo(s * R * 0.75, -R * 1.2); g.lineTo(s * R * 0.8, -R * 0.45); g.fill(); });
    body(c, R * (kind === 'krabba' ? 1 : 0.88), R * (kind === 'krabba' ? 0.75 : 0.95));
    if(kind === 'pingvin' || kind === 'uggla' || kind === 'ekorre' || kind === 'odla'){ g.fillStyle = kind === 'pingvin' ? '#fff' : kind === 'odla' ? '#d8efb4' : '#f3dfc4'; disc(g, 0, R * 0.3, R * 0.55, R * 0.58); g.fill(); }
    if(kind === 'pingvin'){ g.fillStyle = '#fff'; disc(g, -R * 0.28, -R * 0.25, R * 0.3, R * 0.33); g.fill(); disc(g, R * 0.28, -R * 0.25, R * 0.3, R * 0.33); g.fill(); [-1, 1].forEach(s => part(c, s * R * 0.92, happy ? -R * 0.25 : R * 0.15, R * 0.16, R * 0.45, happy ? s * 0.9 : -s * 0.3)); }
    if(kind === 'uggla') [-1, 1].forEach(s => { g.fillStyle = '#fff'; disc(g, s * R * 0.32, -R * 0.25, R * 0.32); g.fill(); g.strokeStyle = '#6d4526'; g.lineWidth = R * 0.05; g.stroke(); });
    g.fillStyle = '#241a1a'; [-1, 1].forEach(s => { disc(g, s * R * 0.3, -R * 0.24, R * 0.13, R * 0.16); g.fill(); }); g.fillStyle = '#fff'; [-1, 1].forEach(s => { disc(g, s * R * 0.3 - R * 0.04, -R * 0.3, R * 0.05); g.fill(); });
    if(kind === 'pingvin' || kind === 'uggla'){ g.fillStyle = '#f59a23'; g.beginPath(); g.moveTo(-R * 0.16, -R * 0.05); g.lineTo(R * 0.16, -R * 0.05); g.lineTo(0, R * 0.2); g.fill(); }
    else{ g.strokeStyle = '#241a1a'; g.lineWidth = R * 0.08; g.lineCap = 'round'; g.beginPath(); happy ? g.arc(0, R * 0.05, R * 0.26, 0.1 * Math.PI, 0.9 * Math.PI) : g.arc(0, R * 0.33, R * 0.16, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); }
    g.fillStyle = 'rgba(255,120,120,.4)'; [-1, 1].forEach(s => { disc(g, s * R * 0.58, R * 0.02, R * 0.13, R * 0.09); g.fill(); });
  }
  function drawCage(g, kind, t){
    g.fillStyle = 'rgba(255,255,255,.55)'; shape(g, -26, -26, 52, 52, 6); g.fill();
    g.save(); g.translate(Math.sin(t / 300) * 1.5, 5); drawAnimal(g, kind, 16, false); g.restore();
    g.strokeStyle = '#4b5563'; g.lineWidth = 3; [-21, -7, 7, 21].forEach(x => { g.beginPath(); g.moveTo(x, -22); g.lineTo(x, 22); g.stroke(); }); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.2; [-21.6, -7.6, 6.4, 20.4].forEach(x => { g.beginPath(); g.moveTo(x, -20); g.lineTo(x, 20); g.stroke(); });
    [[-26, -26], [-26, 18]].forEach(([x, y]) => { const gr = g.createLinearGradient(0, y, 0, y + 8); gr.addColorStop(0, '#aab4c0'); gr.addColorStop(1, '#5c6673'); shape(g, x, y, 52, 8, 3); g.fillStyle = gr; g.fill(); g.strokeStyle = '#374151'; g.lineWidth = 1.5; g.stroke(); });
  }
  // En boll av vald sort, med ansikte. ang = hur mycket den har rullat.
  function drawBall(g, type, r, ang, t){
    const T = BALLS[type], c = T.col;
    const gr = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); gr.addColorStop(0, type === 'vanlig' ? '#ff9a8a' : mix(c, 0.6)); gr.addColorStop(0.45, c); gr.addColorStop(1, mix(c, -0.4));
    g.fillStyle = gr; disc(g, 0, 0, r); g.fill(); g.strokeStyle = mix(c, -0.55); g.lineWidth = 1.5; g.stroke();
    g.save(); g.rotate(ang);
    if(type === 'jarn'){ g.fillStyle = mix(c, -0.45); for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2 + 0.5; disc(g, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, r * 0.08); g.fill(); } }
    if(type === 'studs'){ g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = r * 0.13; [0, 1, 2, 3].forEach(k => { const a = k * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.arc(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05, r * 0.32, a + 0.62 * Math.PI, a + 1.38 * Math.PI); g.stroke(); }); }
    if(type === 'trippel'){ g.fillStyle = '#ffd34d'; [-0.5, 0, 0.5].forEach(k => { disc(g, k * r * 0.7, -r * 0.62 + Math.abs(k) * r * 0.2, r * 0.13); g.fill(); }); }
    if(type === 'bomb'){ g.fillStyle = '#6b7280'; g.fillRect(-r * 0.2, -r * 1.12, r * 0.4, r * 0.24); g.strokeStyle = '#d8c39a'; g.lineWidth = r * 0.12; g.beginPath(); g.moveTo(0, -r * 1.1); g.quadraticCurveTo(r * 0.15, -r * 1.5, r * 0.5, -r * 1.45); g.stroke(); const f = 1 + Math.sin(t / 60) * 0.3; g.fillStyle = '#ff9d2e'; disc(g, r * 0.52, -r * 1.45, r * 0.2 * f); g.fill(); g.fillStyle = '#fff2a8'; disc(g, r * 0.52, -r * 1.45, r * 0.1 * f); g.fill(); }
    const ink = type === 'bomb' || type === 'jarn' ? '#fff' : '#2b1e1e', pup = type === 'bomb' || type === 'jarn' ? '#1b1f28' : '#fff';
    g.fillStyle = ink; [-1, 1].forEach(s => { disc(g, s * r * 0.3, -r * 0.08, r * (ink === '#fff' ? 0.16 : 0.11)); g.fill(); }); g.fillStyle = pup; [-1, 1].forEach(s => { disc(g, s * r * 0.3 + r * 0.03, -r * (ink === '#fff' ? 0.07 : 0.12), r * (ink === '#fff' ? 0.08 : 0.04)); g.fill(); });
    g.strokeStyle = ink; g.lineWidth = r * 0.09; g.lineCap = 'round'; g.beginPath(); g.arc(0, r * 0.12, r * 0.38, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    if(type === 'jarn' || type === 'bomb'){ g.beginPath(); g.moveTo(-r * 0.5, -r * 0.38); g.lineTo(-r * 0.16, -r * 0.26); g.moveTo(r * 0.5, -r * 0.38); g.lineTo(r * 0.16, -r * 0.26); g.stroke(); }
    g.restore(); g.fillStyle = 'rgba(255,255,255,.55)'; disc(g, -r * 0.38, -r * 0.45, r * 0.24, r * 0.14, -0.6); g.fill();
  }
  function drawBalloon(g, i, t){
    const c = ['#ff5a6e', '#3fa9f5', '#ffc233', '#7ed957'][i % 4], gr = g.createRadialGradient(-11, -14, 2, 0, 0, 38); gr.addColorStop(0, mix(c, 0.65)); gr.addColorStop(0.5, c); gr.addColorStop(1, mix(c, -0.3));
    g.fillStyle = gr; disc(g, 0, 0, 32, 38); g.fill(); g.strokeStyle = mix(c, -0.45); g.lineWidth = 1.5; g.stroke(); g.fillStyle = mix(c, -0.2); g.beginPath(); g.moveTo(-6, 44); g.lineTo(6, 44); g.lineTo(0, 36); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; disc(g, -12, -16, 6, 10, 0.5); g.fill();
  }
  // Dekor bakom klossarna på slutbanorna.
  function drawDeco(g, name, sim, t){
    if(name === 'skepp'){ const m = sim.blocks.find(b => b.plugin.skin === 'mast' && b.plugin.h > 100); if(!m) return; g.save(); g.translate(m.position.x, m.position.y); g.rotate(m.angle); const b = Math.sin(t / 700) * 6;
        g.fillStyle = '#f7efe0'; g.strokeStyle = '#8a7a5c'; g.lineWidth = 2; g.beginPath(); g.moveTo(-78, -72); g.lineTo(78, -72); g.quadraticCurveTo(96 + b, -10, 74, 46); g.quadraticCurveTo(0, 60 + b, -74, 46); g.quadraticCurveTo(-60 + b, -10, -78, -72); g.fill(); g.stroke();
        g.fillStyle = '#2b2f3a'; disc(g, 42, -22, 20, 18); g.fill(); g.fillRect(32, -8, 20, 12); g.fillStyle = '#f7efe0'; disc(g, 35, -22, 5); g.fill(); disc(g, 49, -22, 5); g.fill(); disc(g, 42, -12, 2.2); g.fill();
        g.fillStyle = '#2b2f3a'; g.beginPath(); g.moveTo(0, -97); g.lineTo(0, -140); g.quadraticCurveTo(22, -134 + b * 0.5, 44, -140); g.lineTo(44, -114); g.quadraticCurveTo(22, -108 + b * 0.5, 0, -114); g.fill(); g.restore(); }
    if(name === 'trad'){ [[900, 215, 110], [800, 255, 78], [1005, 250, 82], [850, 170, 74], [955, 165, 78]].forEach(([x, y, r], i) => { const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.4, 4, x, y, r); gr.addColorStop(0, '#8fd06f'); gr.addColorStop(1, i % 2 ? '#3f8a45' : '#4a9a4d'); g.fillStyle = gr; disc(g, x, y, r); g.fill(); }); }
    if(name === 'drake'){ const b = sim.blocks.find(q => q.plugin.skin === 'drake' && q.plugin.w === 200); if(!b) return; g.save(); g.translate(b.position.x, b.position.y - 10); g.rotate(b.angle + Math.sin(t / 500) * 0.05); g.fillStyle = '#2fae63'; g.strokeStyle = '#0d4a28'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, 0); g.lineTo(10, -150); g.quadraticCurveTo(50, -120, 60, -95); g.quadraticCurveTo(95, -105, 115, -70); g.quadraticCurveTo(140, -70, 160, -30); g.quadraticCurveTo(90, -10, 60, 6); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(10, -150); g.lineTo(20, 0); g.moveTo(60, -95); g.lineTo(34, 0); g.moveTo(115, -70); g.lineTo(50, 2); g.stroke(); g.restore(); }
  }

  // Så många skott som ger guld på bana 1–12 (de nya banorna har par i banan). Silver är upp till två fler.
  const PAR12 = [2, 2, 2, 2, 3, 2, 2, 3, 2, 3, 2, 3];
  const parOf = i => BANOR[i].par || PAR12[i] || 3;
  const MEDAL = ['', '🥉', '🥈', '🥇'], MEDALN = ['', 'Brons', 'Silver', 'Guld'];

  function start(root, opts){
    opts = opts || {};
    const level = opts.level === 'big' ? 'big' : 'small', big = level === 'big';
    const cfg = LEVELS[level];

    if(!document.getElementById('sb-css')){
      const s = document.createElement('style'); s.id = 'sb-css'; s.textContent = CSS; document.head.append(s);
    }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'sb';
    el.innerHTML = `
      <div class="sb-top"><div class="sb-title">Slangbellan</div><button type="button" class="sb-mapbtn"></button><div class="sb-stars" role="img" aria-live="polite"></div><button type="button" class="sb-new">Börja om</button></div>
      <div class="sb-stage"><canvas class="sb-canvas" aria-label="Dra bollen bakåt och släpp för att skjuta"></canvas><div class="sb-balls" role="group" aria-label="Bollar"></div></div>
      <div class="sb-map" role="dialog" aria-label="Välj bana"><div class="sb-maph"><span>Välj bana</span><button type="button">Tillbaka</button></div><div class="sb-worlds"></div></div>
      <div class="sb-end" role="dialog" aria-live="polite"><div class="stars"></div><div class="big"></div><div class="medal"></div><div class="new"><canvas width="140" height="140"></canvas><span></span></div><div class="row"><button type="button" class="alt" data-k="again">En gång till</button><button type="button" class="alt" data-k="map">Välj bana</button><button type="button" data-k="next">Nästa bana</button></div></div>`;
    root.append(el);
    const $ = q => el.querySelector(q);
    const stage = $('.sb-stage'), canvas = $('.sb-canvas'), ctx = canvas.getContext('2d');
    const starsEl = $('.sb-stars'), endEl = $('.sb-end'), newBtn = $('.sb-new'), ballsEl = $('.sb-balls'), mapEl = $('.sb-map'), mapBtn = $('.sb-mapbtn');

    // Vilken bana man är på, vilka som är klara och medaljerna sparas, en gång per nivå.
    const store = opts.storage || {get(){ return null; }, set(){}};
    const progKey = 'banor-' + level;
    let prog = null;
    try{ prog = JSON.parse(store.get(progKey) || 'null'); }catch(e){}
    if(!prog || !Array.isArray(prog.done)) prog = {current: 0, done: []};
    prog.done = BANOR.map((_, i) => !!prog.done[i]);
    prog.medal = BANOR.map((_, i) => (prog.medal && prog.medal[i]) || 0);
    if(!(prog.current >= 0 && prog.current < BANOR.length)) prog.current = 0;
    const saveProg = () => { try{ store.set(progKey, JSON.stringify(prog)); }catch(e){} };
    const nDone = () => prog.done.filter(Boolean).length;
    const hasBall = id => BALLS[id].need <= nDone();
    const ballsHere = () => BALL_IDS.filter(id => hasBall(id) || (BANOR[prog.current].balls || []).includes(id));
    const theme = () => THEME_OF[prog.current] || THEME_OF[prog.current - 12] || 'ang';
    const animal = () => ANIMAL[theme()];

    function renderMap(){
      const box = $('.sb-worlds'); box.innerHTML = '';
      Object.keys(THEMES).forEach((th, k) => {
        const T = THEMES[th], w = document.createElement('div'); w.className = 'sb-world' + (T.dark ? ' dark' : '');
        w.style.background = `linear-gradient(${T.sky[0]},${T.sky[1]} 70%,${T.ground[0]} 71%)`;
        const h = document.createElement('b'); h.textContent = T.name; const row = document.createElement('div'); w.append(h, row); box.append(w);
        [k * 2, k * 2 + 1, 12 + k * 2, 13 + k * 2].forEach(i => {
          const b = BANOR[i], btn = document.createElement('button'); btn.type = 'button';
          btn.className = 'sb-bana' + (prog.done[i] ? ' done' : '') + (i === prog.current ? ' cur' : '');
          btn.innerHTML = `<span>${i + 1}</span><small>${(b.boss ? '👑' : '') + (prog.done[i] ? (big ? MEDAL[prog.medal[i]] || '⭐' : '⭐') : '')}</small>`;
          btn.setAttribute('aria-label', `Bana ${i + 1}, ${b.name}, ${T.name}` + (b.boss ? ', slutbana' : '') + (prog.done[i] ? ', klar' + (big && prog.medal[i] ? ' med ' + MEDALN[prog.medal[i]].toLowerCase() : '') : '') + (i === prog.current ? ', vald' : ''));
          btn.addEventListener('click', () => { mapEl.classList.remove('on'); goTo(i); });
          row.append(btn);
        });
      });
    }
    mapBtn.addEventListener('click', () => { if(ballState === 'aim') return; renderMap(); mapEl.classList.add('on'); });
    $('.sb-maph button').addEventListener('click', () => mapEl.classList.remove('on'));
    function goTo(i){ prog.current = i; saveProg(); resetBtn(); build(); }

    const M = window.Matter;
    if(!M){
      stage.innerHTML = '<div class="sb-msg">Fysikbiblioteket saknas. Lägg spel/lib/matter.min.js före spelet.</div>';
      return {stop(){ root.innerHTML = ''; }};
    }

    // ---------- Ljud ----------
    let ac = null, noiseBuf = null;
    const audio = () => ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    function tone(freqs, vol, type, gap){
      if(!opts.sound) return;
      try{
        audio();
        freqs.forEach((f, i) => {
          const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (gap || 0.11);
          o.type = type || 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.32);
        });
      }catch(e){}
    }
    // Brus genom ett filter: krasch av glas (ljust), trä (mörkare) och smäll (dovt).
    let lastNoise = 0;
    function noise(freq, dur, vol){
      const now = performance.now(); if(!opts.sound || now - lastNoise < 45) return; lastNoise = now;
      try{
        audio();
        if(!noiseBuf){ noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.6), ac.sampleRate); const d = noiseBuf.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noiseBuf;
        f.type = freq < 400 ? 'lowpass' : 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + dur);
      }catch(e){}
    }
    function say(text){
      if(!opts.sound || !window.speechSynthesis) return;
      try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'sv-SE';
        const v = window.HLK_ROST ? HLK_ROST.voice() : null; if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){}
    }

    // ---------- Spelet ----------
    let sim = null, ballState = 'ready', cur = 'vanlig', free = [], bits = [], sparkles = [], rings = [], floats = [], trail = [], lastTrail = null, shake = 0, nextBallTimer = null, endTimer = null, tipShown = {}, newsBall = null;

    function build(){
      clearTimeout(nextBallTimer); clearTimeout(endTimer);
      const bana = BANOR[prog.current];
      sim = makeSim(M, bana, cfg);
      free = []; bits = []; sparkles = []; rings = []; floats = []; trail = []; lastTrail = null; shake = 0;
      endEl.classList.remove('on');
      if(!ballsHere().includes(cur)) cur = 'vanlig';
      newBall(); updateStars(); renderBalls();
      mapBtn.textContent = `🗺️ ${prog.current + 1} ${bana.boss ? '👑 ' : ''}${bana.name}`;
      mapBtn.setAttribute('aria-label', `Bana ${prog.current + 1}, ${bana.name}. Välj bana`);
    }
    function newBall(){ sim.load(cur); ballState = 'ready'; }
    function renderBalls(){
      const ids = ballsHere(); ballsEl.innerHTML = ''; ballsEl.style.display = ids.length > 1 ? '' : 'none';
      ids.forEach(id => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sb-ball' + (id === cur ? ' cur' : ''); b.setAttribute('aria-label', BALLS[id].name); b.setAttribute('aria-pressed', String(id === cur));
        const c = document.createElement('canvas'); c.width = c.height = 104; icon(c, id); b.append(c);
        b.addEventListener('click', () => { if(ballState === 'aim' || ballState === 'flying') return; cur = id; clearTimeout(nextBallTimer); if(sim.found < sim.stars.length) newBall(); renderBalls(); say(BALLS[id].name + '. ' + (BALLS[id].tip || '')); });
        ballsEl.append(b);
      });
    }
    function icon(c, id){ const g = c.getContext('2d'), k = c.width; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, k, k); g.translate(k / 2 - (id === 'bomb' ? k * 0.05 : 0), k / 2 + (id === 'bomb' ? k * 0.12 : 0)); drawBall(g, id, k * (id === 'bomb' ? 0.31 : 0.38), 0, 0); }
    function updateStars(){
      starsEl.innerHTML = sim.stars.map(s => `<i class="${s.got ? '' : 'no'}">${s.cage ? EMO[animal()[0]] : '⭐'}</i>`).join('');
      starsEl.setAttribute('aria-label', `${sim.found} av ${sim.stars.length} klara`);
    }
    function win(){
      const i = prog.current, had = BALL_IDS.filter(hasBall), par = parOf(i), n = sim.shots;
      const m = n <= par ? 3 : n <= par + 2 ? 2 : 1;
      prog.done[i] = true; if(big) prog.medal[i] = Math.max(prog.medal[i], m); saveProg();
      newsBall = BALL_IDS.filter(hasBall).find(id => !had.includes(id)) || null;
      const all = prog.done.every(Boolean), last = i === BANOR.length - 1, cages = sim.stars.some(s => s.cage);
      $('.sb-end .stars').textContent = sim.stars.map(s => s.cage ? EMO[animal()[0]] : '⭐').join('');
      $('.sb-end .big').textContent = all ? 'Alla banor klara!' : BANOR[i].boss ? 'Slutbanan klarad!' : cages ? 'Alla är fria!' : 'Alla stjärnor!';
      $('.sb-end .medal').textContent = big ? `${MEDAL[m]} ${MEDALN[m]} · ${n} skott` + (m < 3 ? ` (guld: högst ${par})` : '') : '';
      const nw = $('.sb-end .new'); nw.classList.toggle('on', !!newsBall);
      if(newsBall){ icon(nw.querySelector('canvas'), newsBall); nw.querySelector('span').innerHTML = `Ny boll: ${BALLS[newsBall].name}!<small>${BALLS[newsBall].tip}</small>`; }
      $('[data-k="next"]').textContent = last ? 'Till bana 1' : 'Nästa bana';
      if(BANOR[i].boss) for(let k = 0; k < 90; k++) bits.push({x: 200 + Math.random() * 900, y: -20 - Math.random() * 300, vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, a: Math.random() * 6, va: 0.15, w: 10, h: 7, c: ['#ff5a6e', '#3fa9f5', '#ffc233', '#7ed957', '#b77dff'][k % 5], life: 260, g: 0.02});
      endTimer = setTimeout(() => { tone(BANOR[i].boss ? [523, 659, 784, 1047, 1319, 1568] : [523, 659, 784, 1047]); endEl.classList.add('on'); if(newsBall) say(`Ny boll! ${BALLS[newsBall].name}. ${BALLS[newsBall].tip}`); }, sim.stars.some(s => s.cage) ? 1700 : 900);
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }

    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Det som hänt i fysiken blir ljud och bilder.
    function handle(e){
      if(e.k === 'stjarna'){ sparkles.push({x: e.x, y: e.y, t: 0}); tone([784, 988, 1175], 0.13); updateStars(); }
      else if(e.k === 'djur'){
        const kind = animal()[0]; free.push({kind, x: e.x, y: e.y, vy: -9, vx: (e.x > 1000 ? -1 : 1) * 1.2, t: 0, tx: 420 + free.length * 74});
        for(let k = 0; k < 8; k++) bits.push({x: e.x + (k - 4) * 6, y: e.y, vx: (Math.random() - 0.5) * 8, vy: -Math.random() * 7, a: Math.random() * 3, va: 0.2, w: 4, h: 34, c: '#6b7583', life: 60, g: 0.35});
        floats.push({x: e.x, y: e.y - 40, t: 0, s: '❤️'}); tone([660, 880, 1100, 1320], 0.12, 'triangle', 0.08); updateStars(); if(sim.stars.filter(s => s.cage && s.got).length === 1) say(animal()[1] + ' är fri!');
      }else if(e.k === 'kras'){
        const C = {glas: ['#dff7ff', '#8fd3e8', '#ffffff'], tra: ['#d9a066', '#a8703c', '#efc48f'], tnt: ['#dd3a28', '#ff9d2e', '#fff3d6']}[e.mat] || ['#999'], n = Math.min(16, 6 + Math.floor(e.w * e.h / 260));
        for(let k = 0; k < n; k++){ const u = (Math.random() - 0.5) * e.w, v = (Math.random() - 0.5) * e.h, c = Math.cos(e.a), s = Math.sin(e.a); bits.push({x: e.x + u * c - v * s, y: e.y + u * s + v * c, vx: (Math.random() - 0.3) * 6, vy: -Math.random() * 5, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, w: 6 + Math.random() * 10, h: e.mat === 'glas' ? 8 + Math.random() * 6 : 4 + Math.random() * 3, tri: e.mat === 'glas', c: C[k % C.length], life: 55 + Math.random() * 30, g: 0.35}); }
        if(e.mat === 'glas'){ noise(5200, 0.28, 0.22); tone([2100, 2600], 0.04, 'triangle', 0.04); } else if(e.mat === 'tra') noise(900, 0.2, 0.35);
      }else if(e.k === 'small'){
        rings.push({x: e.x, y: e.y, t: 0}); shake = calm ? 0 : 7; noise(180, 0.55, 0.8);
        for(let k = 0; k < 14; k++){ const a = k / 14 * Math.PI * 2; bits.push({x: e.x, y: e.y, vx: Math.cos(a) * (3 + Math.random() * 5), vy: Math.sin(a) * (3 + Math.random() * 5), a: 0, va: 0, w: 9, h: 9, round: true, c: ['#ffd34d', '#ff8a2e', '#7a7a7a'][k % 3], life: 36, g: 0.05}); }
      }else if(e.k === 'ballong'){ for(let k = 0; k < 9; k++) bits.push({x: e.x, y: e.y, vx: (Math.random() - 0.5) * 9, vy: (Math.random() - 0.5) * 9, a: Math.random() * 6, va: 0.3, w: 10, h: 6, c: '#ff5a6e', life: 34, g: 0.2}); noise(2400, 0.09, 0.5); }
      else if(e.k === 'dela'){ rings.push({x: e.x, y: e.y, t: 14, soft: true}); tone([700, 900, 1100], 0.1, 'triangle', 0.05); }
      else if(e.k === 'duns'){ if(e.mat === 'studs') tone([260, 520], 0.14, 'sine', 0.06); else noise(260, 0.1, Math.min(0.3, e.v / 45)); }
      if(bits.length > 260) bits.splice(0, bits.length - 260);
    }

    // ---------- Skala: hela banan syns alltid, kameran står still ----------
    let view = {s: 1, ox: 0, oy: 0, cw: 0, ch: 0, dpr: 1};
    function resize(){
      const cw = stage.clientWidth, ch = stage.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if(!cw || !ch) return;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      const s = Math.min(cw / W, ch / H);
      view = {s, ox: (cw - W * s) / 2, oy: (ch - H * s) / 2, cw, ch, dpr};
      ballsEl.style.left = view.ox + 20 * s + 'px'; ballsEl.style.top = view.oy + 54 * s + 'px';
    }
    const ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if(ro) ro.observe(stage); else window.addEventListener('resize', resize);

    function toWorld(e){
      const r = canvas.getBoundingClientRect(), k = canvas.clientWidth / (r.width || 1);
      const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
      return {x: (x - view.ox) / view.s, y: (y - view.oy) / view.s};
    }

    // ---------- Sikta och skjuta ----------
    let pull = null, sureTimer = null;
    canvas.addEventListener('pointerdown', e => {
      if(ballState === 'flying'){ if(sim.tap()){ tipShown[sim.type] = true; } return; }
      if(ballState !== 'ready' || sim.found === sim.stars.length) return;
      const p = toWorld(e);
      if(Math.hypot(p.x - SLING.x, p.y - SLING.y) > cfg.ballR + 60) return;   // tryck nära bollen
      try{ canvas.setPointerCapture(e.pointerId); }catch(err){}
      pull = {x: SLING.x, y: SLING.y};
      ballState = 'aim';
    });
    canvas.addEventListener('pointermove', e => {
      if(ballState !== 'aim') return;
      const p = toWorld(e), dx = p.x - SLING.x, dy = p.y - SLING.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, MAX_PULL / d);
      pull = {x: SLING.x + dx * k, y: SLING.y + dy * k};
      M.Body.setPosition(sim.balls[0], pull);
    });
    const release = () => {
      if(ballState !== 'aim') return;
      if(Math.hypot(SLING.x - pull.x, SLING.y - pull.y) * POWER < 1.5){ M.Body.setPosition(sim.balls[0], SLING); ballState = 'ready'; pull = null; return; }   // för kort drag
      trail = []; lastTrail = {pts: trail, pull: {x: pull.x, y: pull.y}, hit: null};
      sim.shoot(pull); ballState = 'flying'; pull = null;
      tone([300, 500], 0.1, 'triangle');
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);

    // Siktlinjen: samma rörelse som fysiken ger, steg för steg, även genom vinden.
    function preview(){
      const pts = [], e = sim.engine, k = cur === 'jarn' ? 0.35 : 1;
      let x = pull.x, y = pull.y, vx = (SLING.x - pull.x) * POWER, vy = (SLING.y - pull.y) * POWER;
      const g = e.gravity.y * e.gravity.scale * (1000 / 60) * (1000 / 60);
      for(let i = 0; i < cfg.dots * 3 && y < GROUND; i++){
        sim.fans.forEach(f => { if(Math.abs(x - f.x) < f.w / 2 && Math.abs(y - f.y) < f.h / 2){ vx += f.ax * k; vy += f.ay * k; } });
        vy += g; vx *= 1 - 0.005; vy *= 1 - 0.005; x += vx; y += vy;
        if(i % 3 === 2) pts.push({x, y});
      }
      return pts;
    }

    // ---------- Spelets klocka ----------
    let raf = 0, last = 0, acc = 0, paused = false, idleN = 0;
    function frame(t){
      raf = requestAnimationFrame(frame);
      if(paused || mapEl.classList.contains('on')){ last = t; return; }
      acc += Math.min(100, t - (last || t)); last = t;
      while(acc >= 1000 / 60){ acc -= 1000 / 60; step(); }
      // Ligger bollen i slangbellan och inget rör sig ritas bara var fjärde bildruta (fysiken räknas som vanligt).
      const still = ballState === 'ready' && !sparkles.length && !bits.length && !free.length && !sim.fans.length && !sim.blades.length && !M.Composite.allBodies(sim.engine.world).some(b => !b.isStatic && (b.speed > 0.08 || b.angularSpeed > 0.01));
      if(!still || ++idleN % 4 === 0) draw(t);
    }
    function step(){
      const before = sim.found;
      sim.step();
      if(sim.events.length) sim.events.splice(0).forEach(handle);
      if(sim.found > before && sim.found === sim.stars.length) win();
      sparkles.forEach(p => p.t++); sparkles = sparkles.filter(p => p.t < 50);
      rings.forEach(p => p.t++); rings = rings.filter(p => p.t < 30);
      floats.forEach(p => p.t++); floats = floats.filter(p => p.t < 90);
      bits.forEach(b => { b.vy += b.g; b.x += b.vx; b.y += b.vy; b.a += b.va; b.life--; if(b.g > 0.1 && b.y > GROUND - 3){ b.y = GROUND - 3; b.vy *= -0.3; b.vx *= 0.7; b.va *= 0.5; } }); bits = bits.filter(b => b.life > 0 && b.y < H + 40);
      // Befriade djur hoppar ned på marken, skuttar fram till slangbellan och jublar där.
      free.forEach(f => { f.t++; f.vy += 0.45; f.y += f.vy; const d = f.tx - f.x; if(f.t > 25) f.x += Math.sign(d) * Math.min(5, Math.abs(d)); else f.x += f.vx; if(f.y > GROUND + 12){ f.y = GROUND + 12; f.vy = Math.abs(d) > 5 ? -4.5 : -6 - (f.t % 3); } });
      if(shake > 0) shake *= 0.86;
      if(ballState === 'flying'){
        const b = sim.balls[0];
        if(b && !sim.firstHit && sim.tick % 3 === 0 && trail.length < 200) trail.push({x: b.position.x, y: b.position.y});
        if(sim.firstHit && lastTrail && !lastTrail.hit) lastTrail.hit = sim.firstHit;
        if(sim.state === 'done'){ ballState = 'done'; clearTimeout(nextBallTimer); nextBallTimer = setTimeout(() => { if(sim.found < sim.stars.length) newBall(); }, 500); }
      }
    }

    // ---------- Ritning ----------
    function roundRect(x, y, w, h, r){
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    // Färdiga bilder: bakgrunden per tema och storlek, klossarna och burarna per storlek, material och upplösning.
    let bgImg = null, bgKey = '', imgs = new Map();
    function background(){
      const {s, ox, oy, dpr} = view, key = theme() + '|' + canvas.width + 'x' + canvas.height;
      if(bgImg && bgKey === key) return bgImg;
      const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
      const b = c.getContext('2d'); b.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      b.save(); b.beginPath(); b.roundRect ? b.roundRect(0, 0, W, H, 22) : b.rect(0, 0, W, H); b.clip();
      drawBackground(b, theme(), W, H, GROUND); b.restore();
      bgImg = c; bgKey = key; return c;
    }
    function image(name, w, h, pad, paint){
      const res = Math.max(0.25, Math.round(view.s * view.dpr * 4) / 4), key = name + '|' + res;
      let im = imgs.get(key);
      if(!im){ const c = document.createElement('canvas'); c.width = Math.ceil((w + pad * 2) * res); c.height = Math.ceil((h + pad * 2) * res);
        const b = c.getContext('2d'); b.setTransform(res, 0, 0, res, (w / 2 + pad) * res, (h / 2 + pad) * res); paint(b);
        im = {c, dx: -w / 2 - pad, dy: -h / 2 - pad, w: c.width / res, h: c.height / res}; imgs.set(key, im); if(imgs.size > 220) imgs.delete(imgs.keys().next().value); }
      return im;
    }
    const put = (im, x, y, a) => { ctx.save(); ctx.translate(x, y); if(a) ctx.rotate(a); ctx.drawImage(im.c, im.dx, im.dy, im.w, im.h); ctx.restore(); };
    const blockImg = b => { const pl = b.plugin, fast = b.isStatic; return image(`${theme()}|${pl.w}|${pl.h}|${fast ? 1 : 0}|${pl.mat || ''}|${pl.skin || ''}`, pl.w, pl.h, 12, g => { if(!drawKind(g, pl.w, pl.h, theme(), pl, fast)) drawBlock(g, pl.w, pl.h, theme(), fast); }); };
    function draw(t){
      t = t || performance.now();
      const {s, ox, oy, dpr} = view, th = THEMES[theme()], shade = th.dark ? 'rgba(0,0,0,.3)' : 'rgba(30,40,20,.22)', ball = sim.balls[0];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(background(), 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
      ctx.save(); roundRect(0, 0, W, H, 22); ctx.clip();
      if(shake > 0.4) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      if(sim.bana.deco) drawDeco(ctx, sim.bana.deco, sim, t);

      // vinden: ljusa stråk som rör sig, och en fläkt där den kommer ifrån
      sim.fans.forEach(f => {
        ctx.save(); ctx.beginPath(); ctx.rect(f.x - f.w / 2, f.y - f.h / 2, f.w, f.h); ctx.clip();
        ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.fillRect(f.x - f.w / 2, f.y - f.h / 2, f.w, f.h);
        ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; const up = f.ay < 0;
        for(let i = 0; i < 12; i++){ const q = hash(i + 3), sp = (t / 1000 * (0.5 + q * 0.4) + hash(i)) % 1; ctx.globalAlpha = Math.sin(sp * Math.PI) * 0.8; ctx.beginPath();
          if(up){ const x = f.x - f.w / 2 + 10 + q * (f.w - 20), y = f.y + f.h / 2 - sp * f.h; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 7, y - 20, x, y - 40); }
          else{ const y = f.y - f.h / 2 + hash(i + 20) * f.h, x = f.x + f.w / 2 - sp * f.w; ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 20, y + 6, x - 40, y); } ctx.stroke(); }
        ctx.restore();
        const fx = f.ay < 0 ? f.x : f.x + f.w / 2 + 14, fy = f.ay < 0 ? GROUND - 8 : GROUND - 74;
        if(f.ay >= 0){ ctx.fillStyle = '#59636f'; ctx.fillRect(fx - 5, fy, 10, GROUND - fy); ctx.fillRect(fx - 24, GROUND - 7, 48, 7); }
        ctx.save(); ctx.translate(fx, fy); if(f.ay < 0) ctx.scale(1.5, 0.32); ctx.fillStyle = '#e9eef4'; disc(ctx, 0, 0, 36); ctx.fill(); ctx.strokeStyle = '#59636f'; ctx.lineWidth = 5; ctx.stroke(); ctx.rotate(t / 60); ctx.fillStyle = '#3f8fd6'; for(let k = 0; k < 3; k++){ ctx.rotate(Math.PI * 2 / 3); disc(ctx, 0, -17, 8, 15, 0.3); ctx.fill(); } ctx.fillStyle = '#2b3440'; disc(ctx, 0, 0, 6); ctx.fill(); ctx.restore();
      });

      // skuggor på marken under klossar som står där
      ctx.fillStyle = shade;
      sim.blocks.forEach(b => { if(b.position.y + b.plugin.h / 2 < GROUND - 30) return; ctx.beginPath(); ctx.ellipse(b.position.x, GROUND + 3, b.plugin.w * 0.6 + 6, 5, 0, 0, Math.PI * 2); ctx.fill(); });

      // spåret efter förra skottet: små prickar, en ring där bollen träffade och en svag boll där man drog
      if(lastTrail && sim.found < sim.stars.length){
        const live = ballState === 'flying'; ctx.fillStyle = th.dark ? '#ffe9a8' : '#ffffff'; ctx.strokeStyle = 'rgba(29,40,66,.5)'; ctx.lineWidth = 1.3; ctx.globalAlpha = live ? 0.55 : 0.75;
        lastTrail.pts.forEach((p, i) => { if(i % 2 || (live && i > lastTrail.pts.length - 4)) return; disc(ctx, p.x, p.y, 4); ctx.fill(); ctx.stroke(); });
        if(lastTrail.hit && !live){ ctx.lineWidth = 3; ctx.strokeStyle = th.dark ? '#ffe9a8' : 'rgba(29,40,66,.6)'; disc(ctx, lastTrail.hit.x, lastTrail.hit.y, 13); ctx.stroke(); }
        if(!live){ ctx.setLineDash([5, 5]); ctx.lineWidth = 2; ctx.strokeStyle = th.dark ? '#ffe9a8' : 'rgba(29,40,66,.55)'; disc(ctx, lastTrail.pull.x, lastTrail.pull.y, cfg.ballR); ctx.stroke(); ctx.setLineDash([]); }
        ctx.globalAlpha = 1;
      }

      // slangbellans bakre del: en träklyka med ådring
      const wood = (x0, y0, x1, y1, w, c) => { const gr = ctx.createLinearGradient(x0 - w, 0, x0 + w, 0); gr.addColorStop(0, mix(c, 0.25)); gr.addColorStop(1, mix(c, -0.35));
        ctx.strokeStyle = mix(c, -0.55); ctx.lineWidth = w + 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = gr; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - w * 0.25, y0); ctx.lineTo(x1 - w * 0.25, y1); ctx.stroke(); };
      ctx.fillStyle = shade; ctx.beginPath(); ctx.ellipse(SLING.x, GROUND + 3, 30, 5, 0, 0, Math.PI * 2); ctx.fill();
      wood(SLING.x - 2, GROUND, SLING.x - 2, SLING.y + 40, 18, '#8a5a30');
      wood(SLING.x - 4, SLING.y + 44, SLING.x - 26, SLING.y - 14, 14, '#7a4f2a');
      const bandBack = {x: SLING.x - 26, y: SLING.y - 14}, bandFront = {x: SLING.x + 20, y: SLING.y - 14}, held = ballState === 'aim' || ballState === 'ready';
      const band = (a, b2) => { ctx.strokeStyle = '#3d1f10'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
        ctx.strokeStyle = '#6b3a20'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke(); };
      if(held) band(bandBack, ball.position);

      // siktlinje
      if(ballState === 'aim' && pull){
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5;
        preview().forEach((p, i, a) => { ctx.globalAlpha = 1 - i / (a.length + 4); ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
        ctx.globalAlpha = 1;
      }

      // ballonger med snöre
      sim.balloons.forEach((b, i) => { if(b.popped) return; const c = Math.cos(b.load.angle), sn = Math.sin(b.load.angle), q = b.load.position;
        ctx.strokeStyle = th.dark ? '#e6e6ee' : '#4b5563'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x, b.y + 40); ctx.lineTo(q.x + b.half * sn, q.y - b.half * c); ctx.stroke();
        put(image('ballong' + i % 4, 76, 90, 6, g => drawBalloon(g, i, 0)), b.x, b.y + Math.sin(t / 600 + i) * 2, Math.sin(t / 900 + i) * 0.05); });
      // klossar (färdiga bilder, vridna)
      sim.blocks.forEach(b => put(blockImg(b), b.position.x, b.position.y, b.angle));
      // kvarnens vingar
      sim.blades.forEach(b => put(image('vinge' + b.plugin.k + sim.bana.rotor.len, sim.bana.rotor.len * 2, 30, 6, g => { const L = sim.bana.rotor.len; g.fillStyle = '#8a5a30'; g.fillRect(-L, -4, L * 2, 8); [-1, 1].forEach(q => { g.fillStyle = '#fffaf0'; g.strokeStyle = '#a03a2c'; g.lineWidth = 2; g.beginPath(); g.rect(q > 0 ? 24 : -L, -8, L - 24, 16); g.fill(); g.stroke(); g.beginPath(); for(let x = 24; x < L; x += 15){ g.moveTo(q * x, -8); g.lineTo(q * x, 8); } g.stroke(); }); }), b.position.x, b.position.y, b.angle));
      if(sim.blades.length){ const r = sim.bana.rotor; ctx.fillStyle = '#d6402f'; disc(ctx, r.x, r.y, 12); ctx.fill(); ctx.strokeStyle = '#6e140e'; ctx.lineWidth = 2; ctx.stroke(); }
      // draken andas eld ibland, bara för syns skull
      if(sim.bana.deco === 'drake'){ const hd = sim.blocks.find(b => b.plugin.skin === 'huvud'), ph = (t / 1000) % 5; if(hd && ph < 1.1 && Math.abs(hd.angle) < 0.6){ const k = Math.sin(ph / 1.1 * Math.PI); [['#ff7a1e', 70, 17], ['#ffc233', 48, 11], ['#fff3b0', 26, 6]].forEach(([c, l, h2]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(hd.position.x - 52, hd.position.y + 6); ctx.quadraticCurveTo(hd.position.x - 60 - l * 0.6 * k, hd.position.y + 10 - h2 * k, hd.position.x - 56 - l * k, hd.position.y + 14 + Math.sin(t / 50) * 4); ctx.quadraticCurveTo(hd.position.x - 60 - l * 0.5 * k, hd.position.y + 14 + h2 * k, hd.position.x - 52, hd.position.y + 14); ctx.fill(); }); } }

      // stjärnor och burar
      const kind = animal()[0];
      sim.stars.forEach(st => { if(st.got) return; const p = st.body.position;
        if(st.cage) put(image('bur' + kind, 52, 52, 8, g => drawCage(g, kind, 0)), p.x, p.y, st.body.angle);
        else put(image('stjarna' + (th.dark ? 1 : 0), STAR_R * 2, STAR_R * 2, STAR_R * 1.1, g => drawStar(g, STAR_R, th.dark)), p.x, p.y, st.body.angle); });
      sparkles.forEach(p => {
        ctx.save(); ctx.globalAlpha = 1 - p.t / 50; ctx.translate(p.x, p.y - p.t * 1.6); ctx.rotate(p.t * 0.08);
        drawStar(ctx, STAR_R * (1 + p.t / 50), false);
        ctx.fillStyle = '#fff'; for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2, r = STAR_R * 1.4 + p.t; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 3, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      ctx.globalAlpha = 1;

      // slangbellans främre gren ritas före bollen, så att ansiktet syns
      wood(SLING.x + 2, SLING.y + 44, SLING.x + 20, SLING.y - 14, 14, '#8c5a30');
      if(held){
        band(bandFront, ball.position);
        const a = Math.atan2(ball.position.y - SLING.y + 14, ball.position.x - SLING.x + 3);
        ctx.save(); ctx.translate(ball.position.x, ball.position.y); ctx.rotate(a);
        ctx.fillStyle = '#5a2f17'; ctx.beginPath(); ctx.ellipse(cfg.ballR * 0.75, 0, cfg.ballR * 0.35, cfg.ballR * 0.75, 0, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.restore();
      }
      sim.balls.forEach(b => { const r = b.circleRadius;
        if(b.position.y > GROUND - 120){ ctx.fillStyle = shade; ctx.beginPath(); ctx.ellipse(b.position.x, GROUND + 3, r * 0.9, 4, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.save(); ctx.translate(b.position.x, b.position.y); drawBall(ctx, sim.type, r, b.angle, t); ctx.restore(); });

      // smällar, skärvor och befriade djur
      rings.forEach(p => { const k = p.t / 30; ctx.globalAlpha = 1 - k; if(!p.soft){ const R = BLAST * (0.35 + k * 0.65), gr = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, R); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.45, '#ffb52e'); gr.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = gr; disc(ctx, p.x, p.y, R); ctx.fill(); } else { ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; disc(ctx, p.x, p.y, p.t * 2); ctx.stroke(); } });
      bits.forEach(b => { ctx.globalAlpha = Math.min(1, b.life / 20); ctx.fillStyle = b.c; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); if(b.round){ disc(ctx, 0, 0, b.w / 2); ctx.fill(); } else if(b.tri){ ctx.beginPath(); ctx.moveTo(-b.w / 2, b.h / 2); ctx.lineTo(b.w / 2, b.h / 3); ctx.lineTo(0, -b.h / 2); ctx.fill(); } else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore(); });
      ctx.globalAlpha = 1;
      free.forEach(f => { ctx.fillStyle = shade; disc(ctx, f.x, GROUND + 36, 20, 4); ctx.fill(); put(image('fri' + f.kind, 64, 80, 8, g => drawAnimal(g, f.kind, 24, true)), f.x, f.y, Math.sin(f.t / 5) * 0.08); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '40px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      floats.forEach(p => { ctx.globalAlpha = 1 - p.t / 90; ctx.fillText(p.s, p.x, p.y - p.t * 0.8); }); ctx.globalAlpha = 1;

      // en hand som visar var man drar, tills första skottet, och när man ska trycka i luften
      if(ballState === 'ready' && !sim.shots){
        const k = (Math.sin(performance.now() / 400) + 1) / 2;
        ctx.globalAlpha = 0.85; ctx.font = `48px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        ctx.fillText('👆', SLING.x - 40 - k * 50, SLING.y + 55 + k * 25);
        ctx.globalAlpha = 1;
      }
      if(ballState === 'flying' && ball && BALLS[sim.type].tap && !sim.used && !(sim.type === 'trippel' && ball.hitAt) && !tipShown[sim.type]) ctx.fillText('👆', ball.position.x + 6, ball.position.y + 58 + Math.sin(t / 90) * 7);
      ctx.restore();
      ctx.restore();
    }

    // Pausa om iPaden låses eller appen lämnas.
    function onVis(){ paused = document.visibilityState === 'hidden'; }
    document.addEventListener('visibilitychange', onVis);

    endEl.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; if(b.dataset.k === 'again'){ build(); return; } if(b.dataset.k === 'map'){ renderMap(); mapEl.classList.add('on'); return; } if(newsBall) cur = newsBall; newsBall = null; goTo((prog.current + 1) % BANOR.length); });
    function resetBtn(){ clearTimeout(sureTimer); newBtn.classList.remove('sure'); newBtn.textContent = 'Börja om'; }
    newBtn.addEventListener('click', () => {
      if(sim.found === sim.stars.length){ resetBtn(); build(); return; }
      if(!newBtn.classList.contains('sure')){
        newBtn.classList.add('sure'); newBtn.textContent = 'Tryck igen för att börja om';
        sureTimer = setTimeout(resetBtn, 3000);
        return;
      }
      resetBtn(); build();
    });

    build();
    resize();
    raf = requestAnimationFrame(frame);

    return {
      _test: {sim: () => sim, view: () => view, goTo, state: () => ballState, prog: () => prog},
      stop(){
        cancelAnimationFrame(raf); clearTimeout(nextBallTimer); clearTimeout(sureTimer); clearTimeout(endTimer);
        document.removeEventListener('visibilitychange', onVis);
        if(ro) ro.disconnect(); else window.removeEventListener('resize', resize);
        try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
        try{ if(ac) ac.close(); }catch(e){}
        root.innerHTML = '';
      }
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'slangbellan', title: 'Slangbellan', icon: '🎯',
    about: 'Dra bollen bakåt i slangbellan och släpp. Få loss stjärnorna och befria djuren. 24 banor i sex miljöer med en stor slutbana i varje, fem bollar att låsa upp, glas, is, trä, TNT, ballonger och vind. Hur många skott som helst. Liten: större boll och hel siktlinje. Stor: mindre boll, kort siktlinje och medaljer.',
    start,
    _test: {BANOR, BALLS, LEVELS, makeSim, W, H, GROUND, SLING, MAX_PULL, POWER, STAR_MOVE}
  });
})();

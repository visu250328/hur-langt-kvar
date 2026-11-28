/* Bygg din saga – barnet väljer huvudperson, plats, äventyr, följeslagare och hur hindren ska lösas, och rösten
   läser upp sagan stycke för stycke (meningen som läses lyser). Sagan byggs av färdigskrivna bitar som vävs ihop
   med barnets val, så att den fungerar utan nät och alltid blir trygg. Stor nivå: 12 val (cirka 10–15 minuter med
   uppläsningen av hela sagan på slutet). Liten nivå: 8 val. Sagoboken sparar de senaste sagorna.
   Följer spelbibliotekets gränssnitt: se bilbingo.js. */
(function(){
  const CSS = `
.sg{height:100%;display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;color:var(--ink,#1D2842);font-family:inherit;position:relative}
.sg-top{display:flex;align-items:center;gap:8px;min-height:44px;flex-wrap:wrap}
.sg-title{font-size:1.7rem;font-weight:800;line-height:1;margin-right:auto}
.sg-btn{border:0;border-radius:999px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:6px 14px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.sg-btn[hidden]{display:none}
.sg-main{flex:1;min-height:0;display:flex;gap:14px}
.sg-main.port{flex-direction:column}
.sg-scene{flex:0 0 38%;border-radius:22px;position:relative;overflow:hidden;min-height:150px;transition:background .8s}
.sg-main.port .sg-scene{flex:0 0 32%}
.sg-deco{position:absolute;font-size:clamp(1.4rem,4.5vmin,2.4rem);opacity:.9}
.sg-hero{position:absolute;left:24%;bottom:14%;font-size:clamp(3.6rem,13vmin,7rem);animation:sg-bob 2.4s ease-in-out infinite}
.sg-comp{position:absolute;left:58%;bottom:12%;font-size:clamp(2.4rem,8vmin,4.4rem);animation:sg-bob 2.8s ease-in-out infinite .4s}
.sg-focus{position:absolute;right:8%;top:10%;font-size:clamp(2.6rem,9vmin,5rem);animation:sg-pop .5s ease}
.sg-story{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:10px}
.sg-text{flex:1;min-height:0;overflow:auto;background:var(--card,#fff);border-radius:20px;padding:16px 20px;font-size:clamp(1.15rem,3.1vmin,1.65rem);line-height:1.55;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.sg-text span{transition:background .3s;border-radius:6px;padding:0 2px}
.sg-text span.on{background:#fff1a8;color:#1D2842}
.sg-q{font-weight:800;font-size:clamp(1.1rem,3vmin,1.5rem);text-transform:uppercase;letter-spacing:.02em;text-align:center}
.sg-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.sg-opt{border:0;border-radius:20px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:10px 8px;cursor:pointer;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF),0 4px 0 var(--line,#C6D1DF);display:flex;flex-direction:column;align-items:center;gap:4px;text-transform:uppercase;font-size:clamp(.8rem,2.1vmin,1.05rem);letter-spacing:.02em;line-height:1.15}
.sg-opt .e{font-size:clamp(2rem,6vmin,3rem);line-height:1}
.sg-opt:active{transform:translateY(3px)}
.sg-opts.wait .sg-opt{opacity:.45}
.sg-start{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;flex:1;text-align:center}
.sg-start .big{font-size:clamp(2rem,7vmin,3.4rem);font-weight:800}
.sg-start .em{font-size:clamp(3rem,12vmin,6rem)}
.sg-go{border:0;background:var(--done,#F2B33D);color:#2B1E00;font:inherit;font-size:1.4rem;font-weight:800;border-radius:20px;padding:14px 30px;cursor:pointer}
.sg-book{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;overflow:auto;flex:1;align-content:start}
.sg-bk{border:0;border-radius:18px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:800;padding:12px;cursor:pointer;text-align:left;display:flex;gap:10px;align-items:center;box-shadow:inset 0 0 0 3px var(--line,#C6D1DF)}
.sg-bk .e{font-size:2.2rem}
.sg-voice{position:absolute;inset:0;z-index:6;background:rgba(10,18,40,.5);display:flex;align-items:center;justify-content:center}
.sg-vcard{background:var(--card,#fff);color:var(--ink,#1D2842);border-radius:22px;padding:16px 18px;width:min(560px,94%);max-height:88%;overflow:auto;display:flex;flex-direction:column;gap:10px}
.sg-vcard h3{margin:0;font-size:1.3rem}
.sg-vrow{display:flex;align-items:center;gap:8px;border-radius:14px;padding:8px 10px;box-shadow:inset 0 0 0 2px var(--line,#C6D1DF)}
.sg-vrow.on{box-shadow:inset 0 0 0 3px #f5c02e;background:#fff7d6;color:#1D2842}
.sg-vrow .nm{flex:1;font-weight:800}
.sg-vrow .q{font-size:.8rem;font-weight:800;border-radius:999px;padding:2px 8px;background:#e3eefb;color:#1D2842}
.sg-vrow .q.best{background:#d6f5df}
.sg-vrow button,.sg-vcard .sg-rate button,.sg-vcard .done{border:0;border-radius:999px;font:inherit;font-weight:800;padding:6px 12px;cursor:pointer;background:var(--sky,#DCEAF6);color:inherit}
.sg-rate{display:flex;gap:8px;align-items:center;font-weight:800}
.sg-rate button[aria-pressed="true"]{background:#f5c02e;color:#2B1E00}
.sg-vcard .done{background:var(--done,#F2B33D);color:#2B1E00;align-self:center;padding:10px 24px}
.sg-vhint{font-size:.9rem;color:var(--muted,#56617A)}
.sg button:focus-visible{outline:3px solid var(--accent,#2F6FD6);outline-offset:3px}
.sg-sp{position:absolute;left:var(--x);top:var(--y);line-height:1;pointer-events:none;animation-delay:var(--d);animation-duration:var(--t);animation-fill-mode:both;animation-timing-function:ease-in-out}
.sg-a-pop{animation-name:sg-popin;animation-iteration-count:1}
.sg-a-fall{animation-name:sg-fall;animation-iteration-count:infinite;animation-timing-function:linear}
.sg-a-drop{animation-name:sg-drop;animation-iteration-count:1;animation-timing-function:cubic-bezier(.3,.1,.6,1.3)}
.sg-a-rise{animation-name:sg-rise;animation-iteration-count:infinite;animation-timing-function:linear}
.sg-a-across{animation-name:sg-across;animation-iteration-count:infinite;animation-timing-function:linear}
.sg-a-back{animation-name:sg-back;animation-iteration-count:infinite;animation-timing-function:linear}
.sg-a-inr{animation-name:sg-inr;animation-iteration-count:1}
.sg-a-hop{animation-name:sg-hop;animation-iteration-count:infinite}
.sg-a-spin{animation-name:sg-spin;animation-iteration-count:infinite;animation-timing-function:linear}
.sg-a-twinkle{animation-name:sg-twinkle;animation-iteration-count:infinite}
.sg-a-flutter{animation-name:sg-flutter;animation-iteration-count:infinite}
.sg-a-gray{filter:grayscale(1);animation-name:sg-popin;animation-iteration-count:1}
.sg-a-color{animation-name:sg-color;animation-iteration-count:1}
.sg-hero.h-inl{animation:sg-inl 2.5s ease-out both,sg-bob 2.4s ease-in-out 2.5s infinite}
.sg-hero.h-hop{animation:sg-hop 1.2s ease-in-out infinite}
.sg-hero.h-spin{animation:sg-spin 3s linear infinite}
.sg-comp.c-inr{animation:sg-inr 2.5s ease-out both,sg-bob 2.8s ease-in-out 2.5s infinite}
.sg-comp.c-hop{animation:sg-hop 1.1s ease-in-out infinite}
.sg-scene.dim::after{content:"";position:absolute;inset:0;background:rgba(10,14,40,.5);pointer-events:none}
.sg-scene.shake{animation:sg-shake .5s ease-in-out 4}
.sg-opt.say{box-shadow:inset 0 0 0 4px #f5c02e,0 4px 0 #e0a800;background:#fff7d6;color:#1D2842}
.sg.listen{background:#0e1533;color:#e6ecfa;border-radius:20px}
.sg.listen .sg-text{display:none}
.sg.listen .sg-main{flex-direction:column}
.sg.listen .sg-scene{flex:1 1 auto;background:#17224a !important}
.sg.listen .sg-scene .sg-deco,.sg.listen .sg-scene .sg-sp{display:none}
.sg.listen .sg-hero{left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);animation:none;font-size:clamp(5rem,20vmin,10rem)}
.sg.listen .sg-comp{display:none}
.sg.listen .sg-focus{display:none}
.sg.listen .sg-story{flex:0 0 auto}
.sg.listen .sg-opt{background:#1d2a5a;color:#fff;box-shadow:inset 0 0 0 3px #34437a;font-size:clamp(.9rem,2.4vmin,1.2rem)}
.sg.listen .sg-opt .e{font-size:clamp(3rem,10vmin,5rem)}
.sg.listen .sg-opt.say{background:#3a3210;box-shadow:inset 0 0 0 5px #f5c02e;color:#fff}
.sg.listen .sg-btn{background:#1d2a5a;color:#e6ecfa;box-shadow:inset 0 0 0 3px #34437a}
@keyframes sg-popin{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes sg-fall{0%{top:-18%;opacity:0}8%{opacity:1}100%{top:105%;opacity:1}}
@keyframes sg-drop{0%{top:-25%;opacity:0}100%{top:var(--y);opacity:1}}
@keyframes sg-rise{0%{top:100%;opacity:0}10%{opacity:1}90%{opacity:1}100%{top:-20%;opacity:0}}
@keyframes sg-across{0%{left:-22%}100%{left:110%}}
@keyframes sg-back{0%{left:110%}100%{left:-22%}}
@keyframes sg-inr{0%{left:115%}100%{left:var(--x)}}
@keyframes sg-inl{0%{left:-30%}100%{left:24%}}
@keyframes sg-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px)}}
@keyframes sg-spin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}
@keyframes sg-twinkle{0%,100%{opacity:.25;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}
@keyframes sg-flutter{0%{transform:translate(0,40px);opacity:0}15%{opacity:1}35%{transform:translate(18px,-10px)}60%{transform:translate(-14px,-60px)}100%{transform:translate(10px,-160px);opacity:0}}
@keyframes sg-color{0%{filter:grayscale(1);transform:scale(1)}100%{filter:grayscale(0);transform:scale(1.08)}}
@keyframes sg-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes sg-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes sg-pop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion: reduce){ .sg-hero,.sg-comp,.sg-sp,.sg-scene{animation:none !important} .sg-a-fall,.sg-a-rise,.sg-a-across,.sg-a-back,.sg-a-flutter{display:none} }`;

  // ---------- Sagans byggstenar ----------
  const HEROES = [
    {k: 'lejon', e: '🦁', indef: 'ett lejon', n: 'Leo', sound: 'ROOOAAAR!', act: 'Ryta jättehögt', trait: 'med en stor, lurvig man'},
    {k: 'brandbil', e: '🚒', indef: 'en brandbil', n: 'Bruno', sound: 'TUUUT TUUUT!', act: 'Tuta och blinka', trait: 'med en lång stege och blank, röd lack'},
    {k: 'krokodil', e: '🐊', indef: 'en krokodil', n: 'Krokan', sound: 'SNAPP SNAPP!', act: 'Snappa med käften', trait: 'med gröna fjäll och ett stort, glatt leende'},
    {k: 'robot', e: '🤖', indef: 'en robot', n: 'Robbie', sound: 'PIP PIP BLIPP!', act: 'Blinka med lamporna', trait: 'med blinkande lampor och fjädrar i benen'},
    {k: 'dino', e: '🦕', indef: 'en dinosaurie', n: 'Dina', sound: 'VRÅÅÅÅL!', act: 'Stampa så att det skakar', trait: 'med en lång hals och en ännu längre svans'},
    {k: 'katt', e: '🐱', indef: 'en katt', n: 'Misse', sound: 'MJAAAAU!', act: 'Jama jättehögt', trait: 'med mjuk päls och långa morrhår'},
    {k: 'raket', e: '🚀', indef: 'en raket', n: 'Rakel', sound: 'WOOOOSH!', act: 'Starta motorerna', trait: 'med glänsande fenor och en eldröd nos'},
    {k: 'hast', e: '🐴', indef: 'en häst', n: 'Stjärna', sound: 'GNÄÄÄGG!', act: 'Gnägga och galoppera', trait: 'med en vit stjärna i pannan'},
    {k: 'pingvin', e: '🐧', indef: 'en pingvin', n: 'Pingo', sound: 'KVAAAA!', act: 'Glida på magen', trait: 'i en fin svart och vit frack'}
  ];
  const PLACES = [
    {k: 'skog', e: '🌲', label: 'I skogen', bg: 'linear-gradient(#bfe6ff,#e6f6d8 55%,#5aa84a 55%)', deco: ['🌲', '🍄', '🌳', '🌲'],
      t: N => `${N} bodde i en stor, grön skog. Där luktade det mossa och kottar, och fåglarna sjöng i trädtopparna. Bland de höga granarna fanns hemliga stigar som bara ${N} kände till. Varje morgon vaknade ${N} och sa: – Vilken fin dag det ska bli!`},
    {k: 'mane', e: '🌙', label: 'På månen', bg: 'linear-gradient(#0d1640,#26306b 60%,#9aa4b0 60%)', deco: ['⭐', '🪐', '✨', '🌍'],
      t: N => `${N} bodde uppe på månen. Där var marken grå och full av små gropar, och man kunde hoppa jättehögt eftersom allt var så lätt. Från månen kunde ${N} se jorden lysa som en blå boll i mörkret. Varje kväll vinkade ${N} till alla barn därnere.`},
    {k: 'hav', e: '🐚', label: 'Under havet', bg: 'linear-gradient(#5cc0f0,#1d6fb8 70%,#e8d199 70%)', deco: ['🐠', '🫧', '🐚', '🐟'],
      t: N => `${N} bodde i ett glittrande slott på havets botten. Där simmade fiskar i alla regnbågens färger förbi fönstren, och små bubblor steg upp mot ytan. ${N} hade ett eget rum med en säng gjord av en stor, mjuk mussla. På morgnarna kom en sjöstjärna och knackade på för att säga god morgon.`},
    {k: 'stad', e: '🏙️', label: 'I en stor stad', bg: 'linear-gradient(#bfe6ff,#e3eefb 55%,#8a929c 55%)', deco: ['🏢', '🚦', '🏠', '🚌'],
      t: N => `${N} bodde i en stor stad med höga hus. Där tutade bilarna, bussarna rullade förbi och det luktade nybakat bröd från bageriet på hörnet. Från ${N}s fönster syntes alla tak och skorstenar ända bort till hamnen. På kvällarna tändes tusen lampor i fönstren.`},
    {k: 'gard', e: '🐄', label: 'På en bondgård', bg: 'linear-gradient(#bfe6ff,#fff3c4 55%,#9cc95a 55%)', deco: ['🐄', '🌾', '🐓', '🚜'],
      t: N => `${N} bodde på en solig bondgård. Där bodde kor, grisar och hönor, och traktorn puttrade ute på åkern hela dagarna. ${N} brukade hjälpa bonden att samla ägg i en korg varje morgon. Ibland fick ${N} åka med på hölasset, och det var det bästa som fanns.`},
    {k: 'djungel', e: '🌴', label: 'I djungeln', bg: 'linear-gradient(#9be3b0,#3c9a3c 60%,#6b4a2a 60%)', deco: ['🌴', '🦜', '🌺', '🐒'],
      t: N => `${N} bodde i en varm och grön djungel. Där hängde lianer från träden, papegojorna pratade i munnen på varandra och aporna svingade sig mellan grenarna. Det var alltid varmt, och det doftade blommor överallt. ${N} tyckte om att plaska i den lilla floden som slingrade sig mellan träden.`},
    {k: 'berg', e: '🏔️', label: 'På ett snöigt berg', bg: 'linear-gradient(#cfe3f2,#f4f8fb 55%,#ffffff 55%)', deco: ['❄️', '🏔️', '⛄', '❄️'],
      t: N => `${N} bodde högt uppe på ett snöigt berg. Där var snön mjuk som bomull, och istapparna glittrade i solen. ${N} älskade att åka kana nerför backarna och dricka varm choklad efteråt. På natten dansade norrsken i grönt och lila över himlen.`}
  ];
  const LOVES = [
    {k: 'sjunga', e: '🎤', label: 'Att sjunga', use: 'Sjunga en sång',
      t: N => `Det ${N} tyckte allra mest om var att sjunga. ${N} sjöng när solen gick upp, sjöng när det var dags att borsta tänderna och sjöng till och med i sömnen. Ibland stannade alla som gick förbi för att lyssna.`,
      act: N => `${N} ställde sig upp och sjöng den finaste sången som fanns, så att det ekade långt bort.`},
    {k: 'baka', e: '🧁', label: 'Att baka', use: 'Baka bullar',
      t: N => `Det ${N} tyckte allra mest om var att baka. Kanelbullar, muffins och pepparkakor – ${N} kunde baka allt. Hela huset doftade alltid gott, och alla grannar ville gärna komma på besök.`,
      act: N => `${N} plockade fram en bakform och bakade de godaste kanelbullarna, och doften spred sig överallt.`},
    {k: 'dansa', e: '💃', label: 'Att dansa', use: 'Dansa en dans',
      t: N => `Det ${N} tyckte allra mest om var att dansa. Så fort ${N} hörde musik började fötterna röra sig av sig själva. ${N} kunde snurra, hoppa och gunga så att alla blev glada av att titta.`,
      act: N => `${N} började dansa, snurra och hoppa så glatt att alla runtomkring ville vara med.`},
    {k: 'rita', e: '🖍️', label: 'Att rita', use: 'Rita en bild',
      t: N => `Det ${N} tyckte allra mest om var att rita. ${N} hade en ask med hundra kritor i alla färger och ritade hus, drakar och rymdskepp. Väggarna hemma var fulla av ${N}s teckningar.`,
      act: N => `${N} tog fram kritorna och ritade den vackraste bilden någon någonsin sett.`},
    {k: 'bygga', e: '🧱', label: 'Att bygga saker', use: 'Bygga en maskin',
      t: N => `Det ${N} tyckte allra mest om var att bygga saker. Av pinnar, kartonger och snöre kunde ${N} bygga nästan vad som helst: torn, broar och maskiner som pep och snurrade.`,
      act: N => `${N} samlade pinnar, snöre och stenar och byggde snabbt en fiffig maskin som pep och snurrade.`},
    {k: 'skamta', e: '🤡', label: 'Att skämta', use: 'Berätta ett skämt',
      t: N => `Det ${N} tyckte allra mest om var att skämta. ${N} kunde hur många roliga historier som helst och gjorde de konstigaste miner. Där ${N} var skrattade alla, till och med de som var lite ledsna.`,
      act: N => `${N} berättade sitt allra roligaste skämt, och alla skrattade så att de fick ont i magen.`}
  ];
  const QUESTS = [
    {k: 'skatt', e: '🗺️', label: 'En skattkarta', where: 'de blå bergen', title: 'skattkartan',
      t: N => `En dag när ${N} var ute och gick låg det något konstigt på marken. Det var en gammal, skrynklig karta med ett stort rött kryss! – En skattkarta! viskade ${N}. Krysset fanns långt bort, bakom de blå bergen. ${N} bestämde sig genast för att leta reda på skatten.`,
      arrive: () => `Till slut kom de fram till det röda krysset. Där stod en gammal kista av trä, inlåst med ett stort och rostigt hänglås.`,
      q: 'Hur ska de öppna skattkistan?',
      fin: [{e: '🔑', label: 'Leta efter nyckeln', t: () => `De letade under stenar och i buskar, och till slut glimmade något i gräset: nyckeln! Klick, sa låset, och locket gled upp.`},
            {e: '🧩', label: 'Lösa gåtan på locket', t: N => `På locket stod en gåta: Vad blir blötare ju mer det torkar? ${N} tänkte och tänkte. – En handduk! ropade ${N}. Klick, sa låset, och kistan öppnades.`},
            {e: '💪', label: 'Lyfta tillsammans', t: () => `Alla tog i samtidigt: ett, två, tre – heja! Det gnisslade och knakade, och så flög locket upp.`}],
      done: () => `I kistan låg guldmynt, glittrande pärlor och, allra längst ned, ett litet brev. Där stod det: Den finaste skatten av alla är vänner som hjälper varandra.`},
    {k: 'drake', e: '🐉', label: 'En vilsen drakunge', where: 'Drakberget', title: 'den vilsna drakungen',
      t: N => `En dag hörde ${N} någon som snyftade bakom ett träd. Där satt en liten drakunge med gröna vingar och stora tårar på kinderna. – Jag har kommit bort från min mamma, snyftade drakungen. Hon bor i Drakberget, långt härifrån. – Vi hjälper dig hem! sa ${N}.`,
      arrive: () => `Till slut såg de Drakberget, högt och spetsigt, med rök som ringlade upp från toppen. Men var var drakmamman?`,
      q: 'Hur ska de hitta drakmamman?',
      fin: [{e: '📢', label: 'Ropa allihop', t: () => `De ropade allihop på en gång, så högt de kunde: – DRAKMAMMAN! Det ekade mellan bergen.`},
            {e: '💨', label: 'Följa röken', t: () => `De följde röken uppför berget, steg för steg, tills de kom fram till en stor grotta.`},
            {e: '🎵', label: 'Låta drakungen sjunga', t: () => `Drakungen sjöng sin allra finaste drakvisa, den som mamma brukade sjunga vid läggdags.`}],
      done: () => `Plötsligt hördes ett glatt vrål, och en stor drake kom flygande. Det var drakmamman! Hon kramade sin unge så hårt att det kom små rökmoln ur näsan. – Tack, tack! sa drakmamman. Ni är riktiga hjältar.`},
    {k: 'glass', e: '🍦', label: 'Det snöar glass', where: 'molnen högt uppe', title: 'glasstormen',
      t: N => `En dag hände något väldigt konstigt: det började snöa glass! Jordgubbsglass, vaniljglass och chokladglass dalade ned från himlen. Det var gott, men snart var allt kladdigt och klibbigt. – Glassmaskinen uppe i molnen måste ha gått sönder! sa ${N}.`,
      arrive: () => `Högt uppe bland molnen hittade de glassmaskinen. Den skramlade och spottade ut glass åt alla håll, och en lampa blinkade rött.`,
      q: 'Hur ska de laga glassmaskinen?',
      fin: [{e: '🔧', label: 'Skruva åt skruvarna', t: () => `De skruvade åt alla skruvar, stora som små, tills ingenting skramlade längre.`},
            {e: '🔘', label: 'Trycka på knappen', t: () => `Mitt på maskinen satt en stor röd knapp där det stod LAGOM. De tryckte på den.`},
            {e: '🧹', label: 'Städa maskinen', t: () => `De städade bort all glass som fastnat inuti, med borstar och trasor och en hel del slickande.`}],
      done: N => `Maskinen hostade till, och sedan blev det tyst. Lampan slog om till grönt. Det slutade snöa glass, och solen smälte bort allt kladd på marken. – Nu får alla glass en gång om dagen, precis lagom, sa ${N} nöjt.`},
    {k: 'stjarna', e: '⭐', label: 'En nedfallen stjärna', where: 'den högsta kullen', title: 'den lilla stjärnan',
      t: N => `En natt hördes ett litet pling, och något glittrande landade i gräset. Det var en liten stjärna som hade ramlat ned från himlen! – Jag vill hem till mina syskon, pep stjärnan. – Vi ska hjälpa dig upp igen, lovade ${N}.`,
      arrive: () => `De kom fram till den högsta kullen i hela landet. Där uppe kändes himlen så nära att man nästan kunde nudda den.`,
      q: 'Hur ska stjärnan komma upp igen?',
      fin: [{e: '🎈', label: 'Binda fast en ballong', t: () => `De band fast stjärnan i en stor röd ballong och släppte taget.`},
            {e: '🪜', label: 'Bygga en hög stege', t: () => `De byggde en stege så hög att den nådde ända upp i molnen, och stjärnan klättrade pinne för pinne.`},
            {e: '🌬️', label: 'Blåsa den uppåt', t: () => `Alla tog ett djupt andetag och blåste så hårt de kunde.`}],
      done: N => `Stjärnan steg högre och högre, tills den hittade sin plats bland de andra stjärnorna. Den blinkade tre gånger, som om den sa tack. Sedan dess blinkar den alltid lite extra när ${N} tittar upp mot himlen.`},
    {k: 'regnbage', e: '🌈', label: 'En grå regnbåge', where: 'regnbågens slut', title: 'den grå regnbågen',
      t: N => `En morgon tittade ${N} upp mot himlen och blev förvånad. Regnbågen var alldeles grå! Alla färgerna hade försvunnit. – Färgerna måste ha rullat iväg någonstans, sa ${N}. Vi måste hitta dem!`,
      arrive: () => `Bakom en kulle hittade de färgerna! Rött, orange, gult, grönt, blått och lila låg i små pölar och glittrade.`,
      q: 'Hur ska färgerna komma tillbaka?',
      fin: [{e: '🖌️', label: 'Måla dem på igen', t: () => `De tog stora penslar och målade färgerna på regnbågen igen, rand för rand.`},
            {e: '🪣', label: 'Bära dem i hinkar', t: () => `De fyllde hinkar med färg och klättrade upp och hällde dem på regnbågen, en färg i taget.`},
            {e: '🎨', label: 'Blanda i en gryta', t: () => `De hällde alla färgerna i en stor gryta och rörde om tills det bubblade och glittrade.`}],
      done: N => `Snart lyste regnbågen starkare än någonsin, från ena kanten av himlen till den andra. Alla som såg den log, och ${N} tyckte att den var allra vackrast just där ${N} hade varit med och hjälpt till.`},
    {k: 'tand', e: '🦷', label: 'En jätte med tandvärk', where: 'jättens grotta', title: 'jätten med tandvärk',
      t: N => `En dag skakade marken: bom, bom, bom! Det var en jätte som kom gående, och han höll sig om kinden. – Aj, aj, jag har så ont i tanden! klagade jätten. ${N} ville genast hjälpa till.`,
      arrive: () => `Jätten satte sig ned så att marken skakade och gapade stort. Längst bak i munnen satt den stora, ömma tanden.`,
      q: 'Hur ska de hjälpa jätten?',
      fin: [{e: '🪥', label: 'Borsta tänderna', t: () => `De tog en tandborste stor som en kvast och borstade alla tänderna, fram och tillbaka, runt runt.`},
            {e: '🧵', label: 'Dra med ett snöre', t: () => `De knöt ett snöre runt den lösa tanden och drog – ett, två, tre! Plopp, sa det.`},
            {e: '🍵', label: 'Ge varmt te', t: () => `De kokade en stor kanna te med honung, och jätten drack i långa, varma klunkar.`}],
      done: () => `– Oj, nu gör det inte ont längre! sa jätten och log så att alla tänderna syntes. Han var så glad att han lyfte upp allihop på sina axlar och bar dem en bit på vägen.`}
  ];
  const COMPS = [
    {k: 'uggla', e: '🦉', n: 'Ulla', label: 'En klok uggla',
      t: N => `${N} gav sig ut och mötte snart en klok uggla som hette Ulla. Ulla visste nästan allt om allt, och hon kunde se långt, långt bort. – Jag följer med er! sa Ulla och flaxade med vingarna.`},
    {k: 'mus', e: '🐭', n: 'Pip', label: 'En liten mus',
      t: N => `Under en buske satt en liten mus som hette Pip. Pip var väldigt liten men väldigt modig och kunde krypa in där ingen annan kom åt. – Får jag följa med på äventyret? frågade Pip. – Självklart! sa ${N}.`},
    {k: 'papegoja', e: '🦜', n: 'Polly', label: 'En papegoja',
      t: N => `Från ett träd kom en färggrann papegoja flaxande. Det var Polly, som kunde härma alla ljud i hela världen. – Äventyr! Äventyr! skrek Polly och landade på ${N}s huvud.`},
    {k: 'snogubbe', e: '⛄', n: 'Frost', label: 'En snögubbe',
      t: N => `Plötsligt stod där en snögubbe med morotsnäsa och knappar av kol. Han hette Frost och var det snällaste man kunde tänka sig, även om han var lite kall om händerna. – Jag hänger med! sa Frost och vinkade med sin pinnarm.`},
    {k: 'igelkott', e: '🦔', n: 'Taggis', label: 'En igelkott',
      t: N => `Ur en lövhög tittade en igelkott fram. Det var Taggis, som var taggig utanpå men alldeles mjuk inuti. – Två är bättre än en, sa Taggis och började trippa bredvid ${N}.`},
    {k: 'groda', e: '🐸', n: 'Hoppsan', label: 'En groda',
      t: N => `Vid en damm satt en groda och kvackade. Hon hette Hoppsan och kunde hoppa längre än någon annan. – Vart ska ni? Jag vill också med! sa Hoppsan och hoppade upp i ${N}s famn.`}
  ];
  const TRAVELS = [
    {k: 'ballong', e: '🎈', label: 'Luftballong', t: (N, C) => `De klev ned i korgen på en stor, randig luftballong. Sakta steg de uppåt, och husen och träden blev små som leksaker. Vinden förde dem framåt över skogar och sjöar, och ${N} och ${C} vinkade till fåglarna som flög förbi.`},
    {k: 'bat', e: '⛵', label: 'Segelbåt', t: (N, C) => `De hissade seglen på en liten båt. Vågorna kluckade mot sidorna, och delfiner hoppade bredvid dem. ${C} stod längst fram och spanade, och ${N} höll i rodret.`},
    {k: 'tag', e: '🚂', label: 'Tåg', t: () => `De klev på ett gammalt ånglok som tutade TUUUT! Tåget tuffade genom tunnlar och över broar, och genom fönstret såg de kor, sjöar och väderkvarnar susa förbi.`},
    {k: 'moln', e: '☁️', label: 'På ett moln', t: (N, C) => `${N} hoppade upp på ett mjukt, vitt moln, och ${C} hoppade efter. Molnet var som en studsmatta och en kudde på samma gång, och det seglade fram över himlen medan de tittade ned på världen.`},
    {k: 'cykel', e: '🚲', label: 'Tandemcykel', t: N => `De hittade en cykel för två och började trampa. Uppför backarna flåsade de, men nedför gick det så fort att det susade i öronen. – Wiiii! ropade ${N}.`},
    {k: 'tefat', e: '🛸', label: 'Flygande tefat', t: () => `Ett flygande tefat landade framför dem med ett ZOOOM. En liten grön figur vinkade och sa: – Hoppa in! På bara några sekunder susade de genom luften, förbi moln och regnbågar.`}
  ];
  // Hinder: intro, fråga och tre lösningar (favoritsaken eller huvudpersonens eget sätt, följeslagaren, och ett fiffigt sätt).
  const OBST = [
    {k: 'flod', e: '🌊', q: 'Hur ska de komma över floden?',
      t: N => `Efter ett tag kom de fram till en bred och strömmande flod. Vattnet porlade och forsade, och det fanns ingen bro så långt ögat nådde. – Hur ska vi komma över? undrade ${N}.`,
      fx: `Då kom en vänlig val simmande. Den hade blivit så glad av att se dem att den lät dem rida på ryggen ända över till andra sidan.`,
      cfx: C => `– Där borta är floden smal nog att hoppa över! ropade ${C}. Hopp, hopp, hopp – så var de över.`,
      clever: {e: '🪵', label: 'Bygga en flotte', t: N => `${N} samlade pinnar och stockar och band ihop dem till en flotte. Den guppade lite, men den höll! Med en lång gren som åra paddlade de över till andra sidan.`}},
    {k: 'grotta', e: '🕳️', q: 'Vad gör de i den mörka grottan?',
      t: N => `Vägen ledde in i en mörk grotta. Det droppade från taket, och det ekade när de pratade: hallå, hallå, hallå. ${N} kände sig lite rädd i mörkret.`,
      fx: `Då började tusen små lysmaskar i taket att lysa, en efter en, tills hela grottan glittrade som en stjärnhimmel. Nu syntes vägen tydligt!`,
      cfx: C => `${C} hittade en smal stig längs väggen. – Håll i mig, så går vi tillsammans! sa ${C}. Snart såg de ljuset i andra änden.`,
      clever: {e: '🔦', label: 'Tända ficklampan', t: N => `${N} letade i ryggsäcken och hittade en ficklampa. Klick! Plötsligt syntes allt: det var bara en vanlig grotta med glittriga stenar på väggarna. De gick igenom och skrattade åt hur rädda de hade varit.`}},
    {k: 'troll', e: '🧌', q: 'Hur ska de komma förbi trollet?',
      t: N => `Vid en gammal stenbro satt ett troll med armarna i kors. – Ingen får gå över min bro! muttrade trollet. Det såg surt ut, men ${N} undrade om det kanske bara var ledset.`,
      fx: `Trollets mungipor började rycka, och till slut skrattade det så att magen guppade. – Ingen har varit så snäll mot mig på hundra år! sa trollet och klev åt sidan.`,
      cfx: C => `${C} gick fram och frågade varför trollet var så surt. Det visade sig att trollet bara var ensamt. – Följ med oss en bit! sa ${C}, och trollet log för första gången på länge.`,
      clever: {e: '🍪', label: 'Ge trollet en kaka', t: N => `${N} plockade fram en stor chokladkaka ur ryggsäcken och bjöd trollet. Trollet tog en tugga, och en till, och sedan en till. – Mums! Ni får gå över min bro hur många gånger ni vill! sa trollet med chokladmun.`}},
    {k: 'storm', e: '🌪️', q: 'Vad gör de när det stormar?',
      t: N => `Plötsligt mörknade himlen och det började blåsa. Vinden ven och tjöt, löven virvlade runt, och ${N} fick hålla i sig för att inte blåsa bort.`,
      fx: `Då lugnade sig vinden, som om den också ville vara med. Molnen drog sig undan, och solen tittade fram igen.`,
      cfx: C => `${C} visste var det fanns en grotta i närheten. Där satt de tätt ihop och väntade, och när stormen var över var allt blankt och nytvättat.`,
      clever: {e: '🪁', label: 'Flyga drake', t: N => `${N} band fast en drake i ett långt snöre och lät vinden ta tag i den. Draken drog dem framåt i full fart, ända tills stormen la sig. – Det där var den roligaste stormen någonsin! skrattade ${N}.`}},
    {k: 'labyrint', e: '🌀', q: 'Hur ska de hitta ut ur labyrinten?',
      t: () => `De kom fram till en stor labyrint av höga, gröna häckar. Gångarna svängde hit och dit, och hur de än gick hamnade de på samma ställe igen.`,
      fx: `Då stack en liten kanin fram nosen ur häcken. – Följ mig, jag bor här! sa kaninen och visade vägen ut.`,
      cfx: C => `${C} klättrade upp på en häck och tittade ut över labyrinten. – Höger, vänster, rakt fram och sedan höger igen! ropade ${C}. Och vips var de ute.`,
      clever: {e: '🧶', label: 'Lägga ut garn', t: N => `${N} band fast en garntråd vid ingången och rullade ut nystanet medan de gick. Varje gång de kom fel kunde de följa tråden tillbaka, och till slut hittade de rätt väg ut!`}},
    {k: 'sten', e: '🪨', q: 'Hur ska de komma förbi stenen?',
      t: N => `Mitt på vägen låg ett jättestort stenblock, så stort att det täckte hela stigen. ${N} knuffade och knuffade, men stenen rörde sig inte ett dugg.`,
      fx: `Då gäspade stenen stort och rullade åt sidan. Det var nämligen ingen sten alls, utan en sovande jättesköldpadda som hade vaknat! – God morgon, sa sköldpaddan och lunkade iväg.`,
      cfx: C => `${C} hittade en liten tunnel under stenen. Det var trångt, men de kröp igenom en i taget och kom ut på andra sidan, lite smutsiga men jätteglada.`,
      clever: {e: '🌳', label: 'Använda en lång gren', t: N => `${N} hittade en lång, stark gren och stack in den under stenen. Ett, två, tre – heja! Stenen gungade och rullade sakta åt sidan.`}}
  ];
  const PACKS = [
    {k: 'matsack', e: '🥪', label: 'Matsäck', t: (N, C) => `De packade en stor matsäck med smörgåsar, äpplen och en termos med varm choklad. – Man blir hungrig av äventyr, sa ${C} klokt. ${N} knöt fast ryggsäcken, och så var de redo.`},
    {k: 'karta', e: '🧭', label: 'Kompass och karta', t: (N, C) => `${N} packade en kompass och en karta, så att de alltid skulle hitta rätt. ${C} ritade ett litet hjärta på kartan där de bodde, så att de aldrig skulle glömma vägen hem.`},
    {k: 'talt', e: '⛺', label: 'Tält och filt', t: (N, C) => `De packade ett litet tält och en mjuk filt, ifall de skulle behöva sova under stjärnorna. ${C} lade ned en liten kudde också, för säkerhets skull. Sedan var ryggsäcken så full att den nästan inte gick att stänga.`},
    {k: 'kikare', e: '🔭', label: 'Kikare', t: (N, C) => `${N} hängde en kikare runt halsen. Med den kunde man se fåglar på långt håll och skepp långt ute till havs. – Jag vill också titta! sa ${C}, och de turades om hela vägen.`}
  ];
  const MEETS = [
    {k: 'picknick', e: '🧺', label: 'En picknick', t: (N, C) => `Under ett stort träd stod en picknickkorg som någon hade lämnat. På en lapp stod det: Till alla trötta äventyrare – varsågoda! Det fanns jordgubbar, bullar och saft. ${N} och ${C} åt tills magarna var runda och nöjda.`},
    {k: 'enhorning', e: '🦄', label: 'En enhörning', t: (N, C) => `Bakom en kulle betade en enhörning med ett horn som glittrade i silver. Den lät ${N} och ${C} klappa den på den mjuka mulen. – Lycka till på resan, sa enhörningen och gav dem varsitt glittrigt hårstrå som skulle bringa tur.`},
    {k: 'fjarilar', e: '🦋', label: 'Tusen fjärilar', t: (N, C) => `Plötsligt flög tusen fjärilar upp ur en äng, i alla färger man kan tänka sig. De dansade runt ${N} och ${C} och kittlade dem på näsan, tills båda skrattade så att de fick hicka.`},
    {k: 'cirkus', e: '🎪', label: 'En cirkus', t: N => `Vid vägen stod ett randigt cirkustält. Där jonglerade ett sjölejon med bollar, och en clown cyklade på en enhjuling. ${N} fick till och med prova att gå på lina – och ramlade bara en enda gång!`}
  ];
  const ENDS = [
    {k: 'kalas', e: '🎉', label: 'Ett stort kalas', t: (N, C) => `När de kom hem ordnade alla ett stort kalas. Det fanns tårta, ballonger och saft, och alla vännerna från äventyret var bjudna. ${N} och ${C} dansade tills månen kom fram.`},
    {k: 'sova', e: '🌙', label: 'Somna gott', t: (N, C) => `Den kvällen var ${N} så trött efter allt äventyr att ögonen nästan föll ihop. ${N} kröp ned i sängen, och ${C} sjöng en liten godnattvisa. Snart sov ${N} gott och drömde om nya äventyr.`},
    {k: 'medalj', e: '🏅', label: 'Få en medalj', t: (N, C, H) => `Alla som hörde om äventyret blev så imponerade att de ordnade en fest på torget. ${N} och ${C} fick varsin glänsande medalj där det stod HJÄLTE. ${N} var så stolt att det hördes ända till månen: ${H.sound}`},
    {k: 'stjarnfall', e: '✨', label: 'Se ett stjärnfall', t: (N, C) => `På kvällen satt ${N} och ${C} på en kulle och tittade på stjärnorna. Plötsligt föll ett stjärnfall över himlen. – Vad önskade du dig? frågade ${C}. – Att vi ska få många fler äventyr tillsammans, sa ${N}.`}
  ];
  const CLOSE = 'Och så levde de lyckliga i alla sina dagar. Snipp, snapp, snut – så var sagan slut!';
  // Animationer: små scener som spelas medan stycket läses. Varje sprite: emoji, rörelse, läge (procent), storlek,
  // fördröjning och längd i sekunder. Allt rör sig långsamt och mjukt.
  const A = (e, c, x, y, s, d, t) => ({e, c, x, y, s: s || 2.6, d: d || 0, t: t || 5});
  const many = (e, c, n, s, t, y) => Array.from({length: n}, (_, i) => A(Array.isArray(e) ? e[i % e.length] : e, c, 6 + (i * 88 / n) + (i % 2) * 4, y != null ? y : 0, s || 1.8, (i * t / n) % t, t));
  const ANIM = {
    place: {skog: [A('🐦', 'across', 0, 18, 1.8, 0, 9)], mane: many('⭐', 'twinkle', 6, 1.4, 3, 8).concat([A('🌍', 'pop', 70, 12, 2.8)]), hav: many('🫧', 'rise', 6, 1.5, 6).concat([A('🐠', 'across', 0, 40, 2.2, 1, 9)]),
      stad: [A('🚌', 'across', 0, 70, 2.4, 0, 8)], gard: [A('🐓', 'across', 0, 72, 2, 0, 9), A('🚜', 'back', 0, 66, 2.4, 2, 12)], djungel: [A('🦜', 'across', 0, 14, 2, 0, 8), A('🐒', 'hop', 78, 40, 2.2, 0, 1.6)], berg: many('❄️', 'fall', 7, 1.4, 7)},
    love: {sjunga: many(['🎵', '🎶'], 'rise', 5, 1.8, 5), baka: [A('🧁', 'pop', 62, 30, 2.6, .3), A('🥐', 'pop', 78, 52, 2.2, 1)], dansa: many(['🎵', '✨'], 'twinkle', 4, 1.6, 2, 10),
      rita: [A('🖍️', 'pop', 64, 28, 2.4, .3), A('🌈', 'pop', 74, 10, 2.6, 1.2)], bygga: [A('🧱', 'drop', 66, 62, 2.2, 0, 1.4), A('🧱', 'drop', 78, 62, 2.2, .8, 1.4), A('🧱', 'drop', 72, 44, 2.2, 1.6, 1.4)], skamta: many('😂', 'pop', 3, 2, 2, 12)},
    loveHero: {dansa: 'spin', skamta: 'hop'},
    quest: {skatt: [A('🗺️', 'pop', 64, 20, 3.4, .3), A('❌', 'twinkle', 74, 26, 1.6, 1.2, 2)], drake: [A('🐉', 'inr', 66, 48, 3, 0, 3), A('💧', 'fall', 76, 50, 1, 2, 2.5)], glass: many(['🍦', '🍨', '🍧'], 'fall', 8, 1.8, 6),
      stjarna: [A('⭐', 'drop', 70, 62, 2.6, 0, 3), A('✨', 'twinkle', 78, 56, 1.4, 3, 2)], regnbage: [A('🌈', 'gray', 50, 8, 4)], tand: [A('🦶', 'hop', 74, 50, 3, 0, 1.4), A('🦷', 'pop', 68, 16, 2.6, 1)]},
    questShake: {tand: true},
    comp: c => [A('❤️', 'rise', 58, 0, 1.4, 1.5, 4)],
    pack: k => [A('🎒', 'pop', 70, 58, 3, .2), A({matsack: '🥪', karta: '🧭', talt: '⛺', kikare: '🔭'}[k], 'drop', 72, 46, 2.2, 1, 1.6)],
    travel: {ballong: [A('🎈', 'rise', 70, 0, 3.4, 0, 10)], bat: [A('⛵', 'across', 0, 58, 3, 0, 10), A('🐬', 'hop', 74, 66, 2, 1, 1.6)], tag: [A('🚂', 'across', 0, 62, 3.2, 0, 9), A('💨', 'across', 0, 54, 1.8, .6, 9)],
      moln: [A('☁️', 'across', 0, 20, 3.6, 0, 14), A('☁️', 'across', 0, 8, 2.4, 5, 14)], cykel: [A('🚲', 'across', 0, 66, 2.8, 0, 7)], tefat: [A('🛸', 'across', 0, 14, 2.8, 0, 6), A('✨', 'twinkle', 30, 10, 1.4, 0, 2)]},
    obst: {flod: [A('🌊', 'back', 0, 70, 3, 0, 7), A('🌊', 'back', 0, 76, 3, 3.5, 7)], grotta: [A('🦇', 'across', 0, 20, 1.8, 0, 6)], troll: [A('🧌', 'pop', 66, 38, 3.6, .3), A('💢', 'twinkle', 80, 30, 1.4, 1.2, 1.6)],
      storm: [A('🌪️', 'spin', 66, 30, 3.4, 0, 4)].concat(many(['🍂', '🍃'], 'back', 5, 1.5, 3, 40)), labyrint: [A('🌀', 'spin', 64, 26, 4, 0, 10)], sten: [A('🪨', 'drop', 62, 52, 4.2, 0, 1.6)]},
    obstDim: {grotta: true, storm: true}, obstShake: {storm: true, sten: true},
    fix: {flod: [A('🐋', 'across', 0, 62, 3.6, 0, 9)], grotta: many('✨', 'twinkle', 7, 1.4, 2.4, 10), troll: [A('🧌', 'hop', 66, 40, 3.2, 0, 1.2), A('😂', 'pop', 80, 26, 2, .6)],
      storm: [A('☀️', 'pop', 70, 8, 3.2, .3), A('🌈', 'pop', 40, 4, 3, 1.4)], labyrint: [A('🐰', 'hop', 70, 56, 2.4, 0, 1.2)], sten: [A('🐢', 'across', 0, 62, 3, 0, 10)]},
    meet: {picknick: [A('🧺', 'pop', 66, 58, 3, .2), A('🍓', 'pop', 78, 50, 1.8, 1), A('🍰', 'pop', 58, 48, 1.8, 1.6)], enhorning: [A('🦄', 'inr', 66, 46, 3.4, 0, 3), A('✨', 'twinkle', 80, 36, 1.4, 2, 2)],
      fjarilar: many('🦋', 'flutter', 8, 1.8, 5, 60), cirkus: [A('🎪', 'pop', 66, 34, 3.6, .2), A('🤹', 'hop', 80, 58, 2.2, 1, 1.3), A('🎈', 'rise', 56, 0, 1.8, 1.5, 7)]},
    done: {skatt: many(['💰', '💎', '🪙'], 'rise', 6, 1.8, 4), drake: [A('🐉', 'inr', 62, 22, 4, 0, 3), A('❤️', 'rise', 70, 0, 1.6, 2, 4)], glass: [A('☀️', 'pop', 70, 8, 3.4, .3)],
      stjarna: [A('⭐', 'rise', 72, 0, 2.6, 0, 7)].concat(many('✨', 'twinkle', 5, 1.2, 2.4, 6)), regnbage: [A('🌈', 'color', 50, 8, 4, 0, 3)], tand: [A('😁', 'pop', 70, 16, 3.2, .3)]},
    end: {kalas: many(['🎉', '🎊', '🎈'], 'fall', 9, 1.8, 6).concat([A('🎂', 'pop', 72, 56, 3, .5)]), sova: [A('🌙', 'pop', 74, 8, 3, .3)].concat(many('💤', 'rise', 3, 1.6, 4)),
      medalj: [A('🏅', 'drop', 70, 30, 3.2, 0, 1.8)].concat(many('✨', 'twinkle', 4, 1.2, 2, 20)), stjarnfall: [A('🌠', 'across', 0, 10, 2.6, 0, 5)].concat(many('⭐', 'twinkle', 6, 1.2, 3, 6))},
    endDim: {sova: true, stjarnfall: true}
  };
  const pick3 = (arr, avoid) => { const a = arr.filter(x => !avoid || !avoid.includes(x.k)).sort(() => Math.random() - 0.5); return a.slice(0, 3); };

  function start(root, opts){
    opts = opts || {};
    const big = opts.level === 'big';
    const store = opts.storage || {get(){ return null; }, set(){}};
    let book = [];
    try{ book = JSON.parse(store.get('sagobok') || '[]') || []; }catch(e){}
    const saveBook = () => { try{ store.set('sagobok', JSON.stringify(book.slice(0, 12))); }catch(e){} };

    if(!document.getElementById('sg-css')){ const s = document.createElement('style'); s.id = 'sg-css'; s.textContent = CSS; document.head.append(s); }
    root.innerHTML = '';
    const el = document.createElement('div'); el.className = 'sg';
    root.append(el);

    // ---------- Röst: den bästa svenska rösten (Premium, sedan Förbättrad), eller den som valts ----------
    const quality = v => { const n = (v.name + ' ' + v.voiceURI).toLowerCase(); return /premium/.test(n) ? 3 : /enhanced|förbättrad|forbattrad/.test(n) ? 2 : /compact|kompakt/.test(n) ? 0 : 1; };
    const qName = q => ['Enkel', 'Vanlig', 'Förbättrad', 'Premium'][q];
    const svVoices = () => { try{ return speechSynthesis.getVoices().filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('sv')); }catch(e){ return []; } };
    let voiceURI = (window.HLK_ROST && HLK_ROST.get()) || store.get('rost') || '', rate = store.get('takt') === 'normal' ? 0.98 : 0.88;
    function bestVoice(){
      const list = svVoices(); if(!list.length) return null;
      const chosen = voiceURI && list.find(v => v.voiceURI === voiceURI); if(chosen) return chosen;
      return list.slice().sort((a, b) => quality(b) - quality(a) || (b.localService ? 1 : 0) - (a.localService ? 1 : 0))[0];
    }
    // Rösterna laddas ibland först efter en stund; uppdatera då röstpanelen om den är öppen.
    const onVoices = () => { if(el.querySelector('.sg-voice')) showVoices(); };
    try{ if(window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', onVoices); }catch(e){}

    // ---------- Uppläsning: en mening i taget, meningen som läses lyser ----------
    let speakRun = 0, watchdog = null;
    function stopSpeak(){ speakRun++; clearTimeout(watchdog); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }
    function readSentences(spans, done){ readItems(spans.map(s => ({t: s.textContent, el: s})), done, 'on'); }
    function readItems(items, done, cls){
      stopSpeak(); const run = speakRun;
      if(!opts.sound || !window.speechSynthesis){ done && done(); return; }
      let i = 0;
      const next = () => {
        if(run !== speakRun) return;
        items.forEach(it => it.el.classList.remove(cls));
        if(i >= items.length){ done && done(); return; }
        const it = items[i++], sp = it.el; sp.classList.add(cls); if(sp.isConnected && sp.scrollIntoView && cls === 'on') sp.scrollIntoView({block: 'nearest', behavior: 'smooth'});
        // Paus efter meningen som när någon läser högt: lite längre efter sista meningen (innan frågan kommer).
        let fired = false; const go = () => { if(fired) return; fired = true; clearTimeout(watchdog); const p = i >= items.length ? 700 : cls === 'say' ? 250 : 380; watchdog = setTimeout(next, p); };
        try{
          const u = new SpeechSynthesisUtterance(it.t); u.lang = 'sv-SE'; u.rate = rate;
          const v = bestVoice(); if(v) u.voice = v;
          u.onend = go; u.onerror = go; speechSynthesis.speak(u);
        }catch(e){ go(); return; }
        // Om talet aldrig säger att det är klart (händer ibland på iPad) går vi vidare ändå.
        watchdog = setTimeout(go, 1500 + it.t.split(/\s+/).length * 520);
      };
      next();
    }
    // Dela i meningar, men inte före en replikanföring med liten bokstav ("– Vi hjälper dig hem! sa Krokan.").
    const sentences = text => {
      const out = []; let cur = '';
      for(let i = 0; i < text.length; i++){
        cur += text[i];
        if('.!?'.includes(text[i]) && (i + 1 >= text.length || text[i + 1] === ' ')){
          const rest = text.slice(i + 1).trimStart(), c = rest[0];
          if(!c || c === '–' || (c.toUpperCase() === c && c.toLowerCase() !== c)){ out.push(cur.trim()); cur = ''; }
        }
      }
      if(cur.trim()) out.push(cur.trim());
      return out;
    };

    // ---------- Sagans läge ----------
    let S = null;   // {hero, place, love, quest, comp, travel, obs: [], fin, end, chapters: [{text, scene}], step}
    const N = () => S.hero.n, C = () => S.comp ? S.comp.n : '';
    function steps(){
      // Varje steg: fråga, tre val och vad som händer när man väljer (text + bild).
      const L = [];
      L.push({q: 'Vem ska sagan handla om?', opts: () => pick3(HEROES), on: o => { S.hero = o; return {text: `Det var en gång ${o.indef} som hette ${o.n}, ${o.trait}. Alla som kände ${o.n} visste att ${o.n} hade ett stort och snällt hjärta. När ${o.n} blev riktigt glad hördes det lång väg: ${o.sound}`, hero: 'inl'}; }});
      L.push({q: () => `Var bodde ${N()}?`, opts: () => pick3(PLACES), on: o => { S.place = o; return {text: o.t(N()), anim: ANIM.place[o.k]}; }});
      if(big) L.push({q: () => `Vad tyckte ${N()} allra mest om?`, opts: () => pick3(LOVES), on: o => { S.love = o; return {text: o.t(N()), anim: ANIM.love[o.k], hero: ANIM.loveHero[o.k]}; }});
      L.push({q: 'Vad hände en dag?', opts: () => pick3(QUESTS), on: o => { S.quest = o; return {text: o.t(N()), focus: o.e, anim: ANIM.quest[o.k], shake: !!ANIM.questShake[o.k]}; }});
      L.push({q: 'Vem följde med på äventyret?', opts: () => pick3(COMPS), on: o => {
        S.comp = o;
        let t = o.t(N());
        if(!big){ S.obs.push(pick3(OBST)[0]); const ob = S.obs[0]; t += ` Så gav de sig av, ${N()} och ${C()}, mot ${S.quest.where}. ` + ob.t(N()); return {text: t, focus: ob.e, anim: ANIM.obst[ob.k], dim: !!ANIM.obstDim[ob.k], shake: !!ANIM.obstShake[ob.k], comp: 'inr'}; }
        return {text: t + ` Men först behövde de packa ryggsäcken inför resan till ${S.quest.where}.`, anim: ANIM.comp(o), comp: 'inr'};
      }});
      if(big) L.push({q: 'Vad packar de i ryggsäcken?', opts: () => pick3(PACKS), on: o => ({text: o.t(N(), C()) + ` Nu skulle de bara bestämma hur de skulle resa.`, anim: ANIM.pack(o.k)})});
      if(big) L.push({q: 'Hur ska de ta sig dit?', opts: () => pick3(TRAVELS), on: o => { S.travel = o; S.obs.push(pick3(OBST)[0]); const ob = S.obs[0];
        return {text: o.t(N(), C()) + ' ' + ob.t(N()), anim: ANIM.travel[o.k].concat(ANIM.obst[ob.k]), dim: !!ANIM.obstDim[ob.k], shake: !!ANIM.obstShake[ob.k]}; }});
      // Lösningens animation: favoritsaken/eget sätt visar hindrets egen lösning, följeslagaren hoppar, det fiffiga sättet visas.
      const fixAnim = (ob, o) => o.how === 'own' ? {anim: ANIM.fix[ob.k], hero: 'hop'} : o.how === 'help' ? {anim: [A('⭐', 'pop', 72, 14, 2.4, .5)], comp: 'hop'} : {anim: [A(o.e, 'pop', 70, 30, 3.2, .3)], hero: 'hop'};
      const obstStep = idx => ({q: () => S.obs[idx].q, opts: () => obstOpts(S.obs[idx]), on: o => {
        const fx = fixAnim(S.obs[idx], o);
        if(idx === 0) return {text: o.t + ` De fortsatte vandringen, glada och lite trötta. Efter en stund fick de syn på något alldeles särskilt.`, ...fx};
        return {text: o.t + ' ' + S.quest.arrive(N()), ...fx};
      }});
      L.push(obstStep(0));
      L.push({q: 'Vad hittade de på vägen?', opts: () => pick3(MEETS), on: o => {
        if(big){ S.obs.push(pick3(OBST, [S.obs[0].k])[0]); const ob = S.obs[1]; return {text: o.t(N(), C()) + ` Sedan gick de vidare. Men äventyret var inte slut än. ` + ob.t(N()), anim: ANIM.meet[o.k].concat(ANIM.obst[ob.k]), dim: !!ANIM.obstDim[ob.k]}; }
        return {text: o.t(N(), C()) + ' ' + S.quest.arrive(N()), anim: ANIM.meet[o.k]};
      }});
      if(big) L.push(obstStep(1));
      L.push({q: () => S.quest.q, opts: () => S.quest.fin.map(f => ({...f, k: f.label})), on: o => { S.fin = o; return {text: o.t(N()) + ' ' + S.quest.done(N()) + ` Nu var det dags att ta sig hem igen.`, anim: [A(o.e, 'pop', 60, 34, 2.6, .2)].concat(ANIM.done[S.quest.k]), hero: 'hop'}; }});
      L.push({q: 'Hur ska sagan sluta?', opts: () => pick3(ENDS), on: o => { S.end = o; return {text: o.t(N(), C(), S.hero) + ' ' + CLOSE, anim: ANIM.end[o.k], dim: !!ANIM.endDim[o.k]}; }});
      return L;
    }
    // Hinder: favoritsaken (stor nivå) eller huvudpersonens eget sätt (liten nivå), följeslagaren och ett fiffigt sätt.
    function obstOpts(ob){
      const own = S.love ? {how: 'own', e: S.love.e, label: S.love.use, t: S.love.act(N()) + ' ' + ob.fx}
                         : {how: 'own', e: S.hero.e, label: S.hero.act, t: `${N()} tog sats och: ${S.hero.sound} ` + ob.fx};
      const help = {how: 'help', e: S.comp.e, label: `Be ${C()} om hjälp`, t: `${N()} frågade ${C()} om hjälp. ` + ob.cfx(C())};
      const clever = {how: 'clever', e: ob.clever.e, label: ob.clever.label, t: ob.clever.t(N())};
      return [own, help, clever].sort(() => Math.random() - 0.5);
    }

    // ---------- Vyer ----------
    let STEPS = [];
    function scene(ch){
      const p = S && S.place, c = ch || {}, anim = c.anim || [];
      const sprites = anim.map(a => `<span class="sg-sp sg-a-${a.c}" style="--x:${a.x}%;--y:${a.y}%;--d:${a.d}s;--t:${a.t}s;font-size:${a.s}rem">${a.e}</span>`).join('');
      return `<div class="sg-scene${c.dim ? ' dim' : ''}${c.shake ? ' shake' : ''}" style="background:${p ? p.bg : 'linear-gradient(#cfe3f2,#f4f8fb)'}">
        ${p ? p.deco.map((d, i) => `<span class="sg-deco" style="left:${8 + i * 23}%;top:${10 + (i % 2) * 14}%">${d}</span>`).join('') : '<span class="sg-deco" style="left:10%;top:12%">✨</span><span class="sg-deco" style="left:70%;top:20%">📖</span>'}
        ${sprites}
        ${S && S.hero ? `<span class="sg-hero${c.hero ? ' h-' + c.hero : ''}">${S.hero.e}</span>` : ''}${S && S.comp ? `<span class="sg-comp${c.comp ? ' c-' + c.comp : ''}">${S.comp.e}</span>` : ''}
        ${c.focus && !anim.length ? `<span class="sg-focus">${c.focus}</span>` : ''}</div>`;
    }
    let listen = store.get('lyssna') === '1';
    const paintListen = () => el.classList.toggle('listen', listen);
    function topBar(extra){
      return `<div class="sg-top"><div class="sg-title">Bygg din saga</div>${extra || ''}<button type="button" class="sg-btn" data-a="voice">🗣️ Röst</button><button type="button" class="sg-btn" data-a="listen" aria-pressed="${listen}">${listen ? '👀 Visa bilder' : '🎧 Bara lyssna'}</button><button type="button" class="sg-btn" data-a="book">📖 Sagoboken (${book.length})</button></div>`;
    }
    function bindTop(){
      const vb = el.querySelector('[data-a="voice"]'); if(vb) vb.onclick = showVoices;
      const ls = el.querySelector('[data-a="listen"]');
      if(ls) ls.onclick = () => { listen = !listen; try{ store.set('lyssna', listen ? '1' : '0'); }catch(e){} paintListen(); ls.textContent = listen ? '👀 Visa bilder' : '🎧 Bara lyssna'; ls.setAttribute('aria-pressed', String(listen)); };
      const b = el.querySelector('[data-a="book"]'); if(b) b.onclick = showBook;
      const h = el.querySelector('[data-a="home"]'); if(h) h.onclick = showStart;
    }
    function layout(){
      const m = el.querySelector('.sg-main'); if(!m) return;
      m.classList.toggle('port', el.clientHeight > el.clientWidth * 1.05);
    }
    function showStart(){
      stopSpeak(); S = null;
      el.innerHTML = topBar() + `<div class="sg-start"><div class="em">📖✨</div><div class="big">Det var en gång…</div>
        <div>Du bestämmer vad som händer i sagan!</div><button type="button" class="sg-go">Börja sagan</button></div>`;
      bindTop();
      el.querySelector('.sg-go').onclick = () => { S = {obs: [], chapters: [], step: 0}; STEPS = steps(); showChapter(null); };
    }
    // Ett kapitel: texten läses upp, sedan kommer frågan och tre val.
    function showChapter(ch){
      const st = STEPS[S.step], done = S.step >= STEPS.length;
      const text = ch ? ch.text : 'Det var en gång…';
      el.innerHTML = topBar(`<button type="button" class="sg-btn" data-a="again">🔁 Läs igen</button><button type="button" class="sg-btn" data-a="skip">⏭ Hoppa fram</button><button type="button" class="sg-btn" data-a="home">✖ Avsluta</button>`) +
        `<div class="sg-main">${scene(ch)}<div class="sg-story"><div class="sg-text">${sentences(text).map(s => `<span>${s}</span>`).join(' ')}</div>
          ${done ? '' : `<div class="sg-q"></div><div class="sg-opts wait"></div>`}</div></div>`;
      bindTop(); layout();
      const spans = [...el.querySelectorAll('.sg-text span')];
      const showOpts = () => {
        if(done){ finishStory(); return; }
        const q = typeof st.q === 'function' ? st.q() : st.q, list = st.opts(), box = el.querySelector('.sg-opts');
        el.querySelector('.sg-q').textContent = q;
        box.innerHTML = list.map((o, i) => `<button type="button" class="sg-opt" data-i="${i}"><span class="e">${o.e}</span>${o.label || o.indef}</button>`).join('');
        box.classList.remove('wait');
        const btns = [...box.querySelectorAll('.sg-opt')];
        btns.forEach(b => b.onclick = () => choose(list[+b.dataset.i]));
        // Frågan och sedan varje val för sig; knappen som läses upp lyser.
        const qs = document.createElement('span'); qs.textContent = q;
        readItems([{t: q, el: qs}].concat(list.map((o, i) => ({t: (i === list.length - 1 ? 'eller ' : '') + (o.label || o.indef), el: btns[i]}))), null, 'say');
      };
      el.querySelector('[data-a="again"]').onclick = () => readSentences(spans, showOpts);
      el.querySelector('[data-a="skip"]').onclick = () => { stopSpeak(); spans.forEach(s => s.classList.remove('on')); showOpts(); };
      readSentences(spans, showOpts);
    }
    function choose(o){
      stopSpeak();
      const st = STEPS[S.step], res = st.on(o);
      const ch = {text: res.text, focus: res.focus || null, place: S.place ? S.place.k : null, comp: !!S.comp, anim: res.anim || [], hero: res.hero || null, compA: res.comp || null, dim: !!res.dim, shake: !!res.shake};
      S.chapters.push(ch);
      S.step++;
      tone([660, 880]);
      showChapter({...ch, comp: ch.compA});
    }
    function finishStory(){
      const title = `${S.hero.n} och ${S.quest.title}`;
      book.unshift({title, e: S.hero.e, hero: S.hero.k, comp: S.comp.k, place: S.place.k, chapters: S.chapters, date: new Date().toISOString().slice(0, 10)});
      book = book.slice(0, 12); saveBook();
      const box = el.querySelector('.sg-story');
      box.insertAdjacentHTML('beforeend', `<div class="sg-q">Slut! Sagan heter ”${title}”</div>
        <div class="sg-opts"><button type="button" class="sg-opt" data-a="all"><span class="e">📖</span>Läs hela sagan</button>
        <button type="button" class="sg-opt" data-a="new"><span class="e">✨</span>Ny saga</button>
        <button type="button" class="sg-opt" data-a="bk"><span class="e">📚</span>Sagoboken</button></div>`);
      box.querySelector('[data-a="all"]').onclick = () => readWhole(book[0]);
      box.querySelector('[data-a="new"]').onclick = showStart;
      box.querySelector('[data-a="bk"]').onclick = showBook;
      [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone([f]), i * 120));
      if(typeof opts.onFinish === 'function') opts.onFinish();
    }
    // Läs hela sagan från början, kapitel för kapitel med bilden.
    function readWhole(story){
      stopSpeak();
      const hero = HEROES.find(h => h.k === story.hero), comp = COMPS.find(c => c.k === story.comp);
      let i = 0;
      const show = () => {
        if(i >= story.chapters.length){ showBook(); return; }
        const ch = story.chapters[i];
        S = {hero, comp: ch.comp ? comp : null, place: PLACES.find(p => p.k === ch.place) || null};
        el.innerHTML = topBar(`<button type="button" class="sg-btn" data-a="skip">⏭ Nästa</button><button type="button" class="sg-btn" data-a="home">✖ Avsluta</button>`) +
          `<div class="sg-main">${scene({...ch, comp: ch.compA})}<div class="sg-story"><div class="sg-q">${story.title} – ${i + 1} av ${story.chapters.length}</div>
            <div class="sg-text">${sentences(ch.text).map(s => `<span>${s}</span>`).join(' ')}</div></div></div>`;
        bindTop(); layout();
        el.querySelector('[data-a="skip"]').onclick = () => { stopSpeak(); i++; show(); };
        const spans = [...el.querySelectorAll('.sg-text span')];
        readSentences(spans, () => { i++; if(opts.sound && window.speechSynthesis) setTimeout(show, 700); });
      };
      show();
    }
    // Röstpanelen: alla svenska röster på enheten med kvalitet, Prova och Välj, samt takt.
    function showVoices(){
      const old = el.querySelector('.sg-voice'); if(old) old.remove();
      const list = svVoices().sort((a, b) => quality(b) - quality(a) || a.name.localeCompare(b.name, 'sv'));
      const cur = bestVoice(), topQ = list.length ? quality(list[0]) : 0;
      const ov = document.createElement('div'); ov.className = 'sg-voice'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Välj röst');
      ov.innerHTML = `<div class="sg-vcard"><h3>🗣️ Välj röst</h3>
        ${list.length ? list.map((v, i) => `<div class="sg-vrow${cur && v.voiceURI === cur.voiceURI ? ' on' : ''}"><span class="nm">${v.name.replace(/\s*\(.*\)\s*/, ' ').trim()}</span>
          <span class="q${quality(v) === topQ ? ' best' : ''}">${qName(quality(v))}</span><button type="button" data-try="${i}">▶ Prova</button><button type="button" data-pick="${i}">Välj</button></div>`).join('')
          : `<div>Inga svenska röster hittades på den här enheten.</div>`}
        <div class="sg-rate">Takt: <button type="button" data-rate="lugn" aria-pressed="${rate < 0.95}">Lugn</button><button type="button" data-rate="normal" aria-pressed="${rate >= 0.95}">Normal</button></div>
        <div class="sg-vhint">Rösten du väljer här används i alla spel och i appen på den här enheten. Tips: en röst märkt Förbättrad eller Premium låter mest mänsklig. Ladda ned den under Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Svenska och starta om appen.</div>
        <button type="button" class="done">Klar</button></div>`;
      el.append(ov);
      const sample = 'Det var en gång en liten drake som hette Dina. Hon tyckte allra mest om att flyga över skogen när solen gick upp.';
      ov.querySelectorAll('[data-try]').forEach(b => b.onclick = () => { stopSpeak(); try{ const u = new SpeechSynthesisUtterance(sample); u.lang = 'sv-SE'; u.rate = rate; u.voice = list[+b.dataset.try]; speechSynthesis.speak(u); }catch(e){} });
      ov.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { voiceURI = list[+b.dataset.pick].voiceURI; try{ store.set('rost', voiceURI); }catch(e){} if(window.HLK_ROST) HLK_ROST.set(voiceURI); showVoices(); });
      ov.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { rate = b.dataset.rate === 'normal' ? 0.98 : 0.88; try{ store.set('takt', b.dataset.rate); }catch(e){} showVoices(); });
      ov.querySelector('.done').onclick = () => { stopSpeak(); ov.remove(); };
      ov.addEventListener('click', e => { if(e.target === ov){ stopSpeak(); ov.remove(); } });
    }
    function showBook(){
      stopSpeak(); S = null;
      el.innerHTML = topBar(`<button type="button" class="sg-btn" data-a="home">✨ Ny saga</button>`) +
        (book.length ? `<div class="sg-q">Sagoboken – tryck på en saga för att lyssna igen</div><div class="sg-book">${book.map((b, i) => `<button type="button" class="sg-bk" data-i="${i}"><span class="e">${b.e}</span><span>${b.title}<br><small>${b.chapters.length} kapitel</small></span></button>`).join('')}</div>`
                     : `<div class="sg-start"><div class="em">📚</div><div class="big">Sagoboken är tom</div><div>När du har byggt en saga sparas den här.</div></div>`);
      bindTop();
      el.querySelectorAll('.sg-bk').forEach(b => b.onclick = () => readWhole(book[+b.dataset.i]));
    }

    let ac = null;
    function tone(freqs){
      if(!opts.sound) return;
      try{ ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        freqs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.08;
          o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.22); }); }catch(e){}
    }
    const ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if(ro) ro.observe(el);
    paintListen(); showStart();

    return {
      stop(){ stopSpeak(); try{ if(window.speechSynthesis && speechSynthesis.removeEventListener) speechSynthesis.removeEventListener('voiceschanged', onVoices); }catch(e){} if(ro) ro.disconnect(); try{ if(ac) ac.close(); }catch(e){} root.innerHTML = ''; },
      _test: {S: () => S, bestVoice, quality, svVoices, steps: () => STEPS.length, book: () => book, sentences, HEROES, PLACES, LOVES, QUESTS, COMPS, TRAVELS, OBST, ENDS}
    };
  }

  (window.HLK_SPEL = window.HLK_SPEL || []).push({
    id: 'saga', title: 'Bygg din saga', icon: '📖',
    about: 'Det var en gång… Du väljer vem sagan handlar om, var den bor, vilket äventyr som väntar och hur hindren ska lösas – och rösten läser upp. Stor: 12 val. Liten: 8 val. Sagorna sparas i sagoboken.',
    start
  });
})();

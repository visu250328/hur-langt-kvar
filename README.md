# Hur långt är det kvar – manual

Appen: **https://visu250328.github.io/hur-langt-kvar/** · Spelen fristående: [spellabb.html](spellabb.html)


## Om appen

Hur långt är det kvar visar barn i baksätet hur länge en bilresa har kvar, på ett sätt som en 4–6-åring kan följa. En vuxen lägger in resan, och sedan sköter appen resten med hjälp av GPS:en i iPaden eller telefonen.

Appen har två delar:

- **Barnvyn**, som syns hela resan: en förenklad karta, tid kvar i ord, en väg med lyktstolpar som släcks efter hand och, om ett matstopp är planerat, hur länge det är till maten.
- **Vuxenpanelen**, bakom knappen Vuxen: val mellan riktig GPS och simulering, testverktyg, statistik och knappar för att hoppa över matstoppet eller avsluta resan.

Appen visar bara körtid kvar. Stopp, köer och omvägar hanteras så att siffran förblir ärlig utan att hoppa fram och tillbaka. Den här manualen finns bara här och länkas inte från appen.

Vad appen inte gör i nuvarande version: den navigerar inte, den känner inte till trafik i realtid, den spårar inte när den ligger i bakgrunden och den fungerar inte utan uppkoppling.

## Installation och drift

Appen består av två filer: hur-langt-kvar.html, med allt innehåll, all stil och all logik, och sw.js, som sparar appen i enheten så att den går att öppna utan uppkoppling. Den behöver ingen egen server och inget konto.

**Publicerad version.** Appen ligger på GitHub Pages i det publika repot hur-langt-kvar och öppnas på https://visu250328.github.io/hur-langt-kvar/. Filen index.html i roten skickar vidare till hur-langt-kvar.html, så den korta adressen går direkt till appen. En ny version läggs upp genom att ladda upp filerna ur zip-filen i repot (Add file → Upload files, med mapparna spel och bilder) och vänta tills publiceringen under Actions har en grön bock.

Alla filer levereras också samlade i hur-langt-kvar.zip, med rätt mappstruktur: hur-langt-kvar.html, sw.js, spellabb.html och mappen spel med spelfilerna. Packa upp den och lägg innehållet som det är på GitHub Pages.

1. Lägg båda filerna i samma mapp på GitHub Pages, eller annan webbplats som serveras över https.
2. Öppna adressen i Safari på iPaden.
3. Välj Dela och Lägg till på hemskärmen. Då öppnas appen i helskärm utan webbläsarens adressfält.
4. Tillåt platstjänster för sidan första gången den frågar. Öppna appen en gång med uppkoppling, så sparas den i enheten.

Appen måste ligga på https för att GPS:en ska fungera. Öppnad som lokal fil på en dator fungerar kartan, sökningen och simuleringen, men oftast inte GPS:en.

**Enheten måste ha GPS.** En iPad med bara Wi-Fi saknar GPS och får ingen position i bilen, inte heller via en delad uppkoppling från telefonen. Använd en iPad med mobilnät, en telefon, eller en extern GPS-mottagare via Bluetooth eller iPadens kontakt, till exempel Bad Elf. iOS använder en ansluten mottagare för alla appar, även Safari, så appen behöver inga ändringar. Kontrollera före resan att iPaden visar rätt position i Kartor utan Wi-Fi, och att noggrannheten i appens vuxenpanel är bättre än 100 meter.

**Testa på olika sätt.** Vad som fungerar beror på hur appen öppnas:

| Sätt | Fungerar | Fungerar inte |
| --- | --- | --- |
| Html-filen öppnad direkt i webbläsaren | Inläggning, sökning, karta, simulering och alla testverktyg | Sparad app och sparad karta; GPS oftast inte |
| Båda filerna via en lokal server på http://localhost, till exempel python3 -m http.server i mappen | Allt ovan, plus sparad app och sparad karta | GPS i bilen |
| Båda filerna på GitHub Pages | Allt, även GPS på iPaden | – |

Sparad app och sparad karta testas genom att öppna appen med nät, starta en resa och sedan stänga av nätet, i Chrome under Utvecklarverktyg, Nätverk, Offline, eller med flygplansläge på iPaden, och ladda om sidan. sw.js används bara över https eller från localhost.

Den fungerar inte i förhandsvisningen i Claude-chatten och inte som publicerad sida på claude.ai. Där blockeras anropen till kart-, sök- och vägtjänsterna, och kartbiblioteket kan inte starta. Appen visar då ett meddelande i kartytan i stället för en tom yta.

## Lägga in en resa

En resa läggs in på startsidan Vart ska vi åka? och består av start, resmål och eventuellt ett matstopp.

1. **Från.** Välj Där vi är nu, som hämtar enhetens position, eller Annan adress, som visar ett sökfält.
2. **Till.** Skriv resmålet. Efter 3 tecken visas upp till 5 förslag. Sökningen gynnar träffar nära Stockholm, så skriv gärna orten för platser långt bort.
3. **Matstopp (valfritt).** Tryck Lägg till matstopp, sök fram restaurangen eller orten och välj ungefär hur länge ni stannar: 30 minuter, 45 minuter, 1 timme eller 1 timme och 30 minuter. Ta bort matstoppet tar bort det igen. Ett matstopp kan också läggas till efter att resan har startat, i vuxenpanelen.
4. **Hämta vägen.** Appen hämtar bilvägen, genom matstoppet om ett sådant finns, och startar resan.

Om du skriver i ett fält utan att välja ett förslag används den första träffen. Avfärdstid och avfärdsplats sparas i samma ögonblick som resan startar.

**Prova med en påhittad resa** startar en låtsasresa Stockholm–Göteborg på ungefär 400 km med ett påhittat matstopp ungefär halvvägs. Vägen är framräknad, inte en riktig bilväg, men den behöver ingen uppkoppling för att räknas ut. Den startar alltid i simuleringsläge.

Felmeddelanden som kan visas:

| Meddelande börjar med | Orsak |
| --- | --- |
| Skriv vart ni ska åka | Fältet Till är tomt |
| Hittade ingen plats med det namnet | Sökningen gav inga träffar |
| Hittade inte matstoppet | Sökningen efter matstoppet gav inga träffar |
| Kunde inte se var vi är | Platstjänster är avstängda eller positionen tog mer än 15 sekunder |
| Hittade ingen bilväg dit | Vägtjänsten hittade ingen väg, till exempel över hav |
| Fick ingen kontakt med kart- eller vägtjänsten | Ingen uppkoppling, eller sidan körs där anrop blockeras |

## Barnvyn

Barnvyn visar uppifrån och ned: resmålets namn, kartan, en eventuell pausskylt, tid kvar, sträcka kvar, raden om maten, vägen med lyktstolpar och spelhyllan. Bakom allt ligger en himmel som följer solen.

**Kartan** är en riktig karta i en egen, förenklad stil. Den visar vatten, skog, åkrar, tätorter, de största vägarna och landsgränser. Bara städer, tätorter och byar har namn. Kartan går inte att dra eller zooma och visar alltid hela resan: start, vägen ni har kört, vägen kvar, matstoppet och målet. Den zoomar om när rutten ändras.

På kartan betyder:

| Symbol | Betydelse |
| --- | --- |
| Rött hus | Starten |
| Bil i gul ring | Där ni är nu; bilen är ritad i 3D och vrids åt det håll ni kör, i 24 riktningar |
| Tallrik | Matstoppet; bleknar när det är avklarat eller överhoppat |
| Målflagga | Resmålet |
| Gul linje | Vägen ni faktiskt har kört |
| Streckad gul linje | En sträcka ni körde medan appen låg i bakgrunden och där vägen är okänd |
| Grå landsväg med streckad mittlinje | Den senast beräknade vägen från bilen till målet |
| Halvgenomskinlig bil | GPS saknas en stund, och bilen flyttas uppskattat längs vägen |

**Välj bil.** Ett tryck på bilen på kartan öppnar rutan Vilken bil vill du åka i? med 12 fordon: röd bil 🚗, blå bil 🚙, racerbil 🏎️, taxi 🚕, polisbil 🚓, ambulans 🚑, brandbil 🚒, minibuss 🚐, buss 🚌, pickup 🛻, lastbil 🚚 och traktor 🚜. Det valda fordonet har gul bakgrund. Ett tryck på ett fordon byter bilen på kartan med en liten studs, ett pling och fordonets namn uppläst; ett tryck utanför rutan stänger den utan att byta. Valet sparas i enheten, så varje iPad kan ha sitt eget fordon, och det gäller även nästa resa. Fordonen är ritade i 3D och ser likadana ut på alla enheter. Samma fordon syns på kartan, på vägen med lyktstolpar, på Framme och på startsidan. Ingen vuxenkod behövs.

**Dag och natt på kartan.** Under resan följer kartan solen där bilen är. Appen räknar ut solens höjd över horisonten utifrån bilens position och klockan, i simuleringen den simulerade klockan, med en förenklad astronomisk formel som ger solnedgången på några minuter när. När solens övre kant har gått under horisonten (höjd under −0,833°, som vid solnedgången) byter kartan till sina mörka färger, och när solen går upp byter den tillbaka till de ljusa. Samtidigt tänder bilen på kartan lamporna: en gul ljuskägla framåt som följer med när bilen svänger. Kartan följer solen oavsett om iPaden står i ljust eller mörkt läge; innan resans första position är känd följer den enhetens inställning. Himlen, vägen med lyktstolpar och spelhyllan följer också solen. Vuxenpanelen och spelen behåller enhetens ljusa eller mörka läge. Vuxenpanelens statusrad visar solens höjd och om kartan är i dag- eller nattläge.

**Tid kvar** visas i stor text, till exempel Ungefär 1 timme och 10 minuter kvar. Upp till 20 minuter anges exakt i minuter. Över 20 minuter avrundas till närmaste 5 minuter och föregås av Ungefär. All tid skrivs med siffror. Under 300 meter kvar står det Nu är vi nästan framme!

**Vägen med lyktstolpar** visar samma sak för den som inte kan läsa: tända lyktor är tid kvar, släckta lyktor är körtid hittills. Fordonet kör längs vägen mot målflaggan och når varje lykta precis när den släcks, så att något händer även när en lykta är 30 minuter eller 1 timme. Lyktan där maten kommer har en tallrik. Hur lyktorna räknas beskrivs under Logik: prickarna.

**Raden om maten** syns tills matstoppet är avklarat, till exempel Maten om ungefär 40 minuter. Under 300 meter kvar står det Nu är vi nästan vid maten!

**Pausskylten** syns när appen har avgjort att ni står still. Vid matstoppet står det Nu äter vi!, annars Vi har stannat en stund. Tiden kvar fortsätter visa resans körtid kvar under stoppet.

**Framme** visas över hela skärmen när det är mindre än 100 meter kvar. En kort film i 3D visar hur det valda fordonet kör genom landskapet, spränger målbandet och bromsar in med sladd och rök. Djur på båda sidor hejar, ballonger släpps, och det blir konfetti och fyrverkeri. En vägskylt visar resmålets namn, och det står hur många kilometer ni har åkt. Filmen visar dag, kväll eller natt efter solen där ni är. På flyg landar planet och rullar in under bågen. Tryck var som helst för att stänga den.

## Vuxenpanelen

Knappen Vuxen uppe till höger öppnar och stänger panelen. Den är tänkt för den vuxna och ligger ovanpå kartan.

**Vuxenlås.** Under resan skyddas knappen Vuxen av en mattefråga med gånger plus ett ensiffrigt tal, till exempel 4 × 7 + 5 =. Svaret är högst 40. Talen väljs slumpvis varje gång. Den ena faktorn är minst 6 och den andra minst 3, så att enkla tal som barnen redan kan, till exempel 5 × 5, inte kommer med. Svaret skrivs in med sifferknappar (på dator även med tangentbordet) och bekräftas med OK; inga svarsförslag visas. Fel svar gör att rutan skakar och en ny fråga kommer. Rätt svar öppnar panelen och låser upp den i 5 minuter, så att den går att stänga och öppna igen utan ny fråga. Avbryt stänger rutan. Startsidan, där resan läggs in, har inget lås.

**Position: GPS eller Simulera.** GPS använder enhetens riktiga position och är förvalt för riktiga resor. Saknas platsinfo räknar appen automatiskt med klockan (se Klockan när platsinfo saknas). Simulera kör en låtsasbil och är förvalt för den påhittade resan. Varje byte till Simulera startar simuleringen om från början. Den riktiga resan påverkas inte av simuleringen. Testverktygen beskrivs under Testverktygen i simuleringen.

**Klockan när platsinfo saknas.** Appen går själv över till att räkna med klockan när den inte har någon användbar platsinfo: direkt om platstjänsterna är avstängda för sidan eller webbläsaren inte ger någon platsinfo, och annars när ingen position med noggrannhet på högst 100 m har kommit på 1 minut (till exempel på en iPad med bara wifi, som bara får en ungefärlig plats via nätet). Ett tillfälligt fel, som i en tunnel, byter inte till klockan om GPS:en fungerade under den senaste minuten. Positioner som är sämre än 100 m flyttar aldrig bilen. Med klockan flyttas bilen var femte sekund längs den beräknade vägen utifrån körtiden och den beräknade farten, från där den var, och positionen går samma väg genom appen som en GPS-position, så att kartan, prickarna, tid och sträcka kvar, matstoppet, pausskylten, framme och spelen fungerar som vanligt. Så fort GPS:en ger en användbar position tar den över igen. Medan klockan räknar visar vuxenpanelen körtid, hur stor andel av vägen ni har kört och om ni har paus, samt tre knappar: ⏸ Vi har stannat (pausskylten visas direkt och bilen står still tills man trycker ▶ Vi kör igen), Lite kortare kvar (−5 min) och Lite längre kvar (+5 min), för att rätta när ni står i kö eller kör fortare än beräknat. Statusraden visar att appen räknar med klockan. Klockan sparas med resan och fortsätter om sidan laddas om. Den kan inte räkna om vägen om ni kör fel, och den blir ungefärlig i kö. Kontroll (med framspolad klocka i testmiljön): med avstängda platstjänster tog klockan över direkt; med fungerande GPS användes ingen klocka; med bara ungefärlig plats (±3 000 m) stod bilen kvar och klockan tog över efter 1 minut; efter 30 minuter med klockan hade tid kvar minskat med 30 minuter; när GPS:en kom tillbaka tog den över; klockan fortsatte efter omladdning.

## Position från telefonen

En iPad utan GPS kan få telefonens position, till exempel när telefonen ändå delar sin uppkoppling till iPaden.

**På telefonen.** Öppna appen, tryck 📱 Telefonen: dela position och styr iPaderna längst ned på startsidan (sidan Dela och styr) och sedan Starta delningen. Skärmen visar en kod med 12 tecken, till exempel 7KQ4-M9XP-2HTR, och status: GPS-noggrannhet, när positionen senast skickades och hur många meddelanden som skickats i dag. Telefonen behåller sin kod; Ny kod gör en ny (då måste iPaderna kopplas igen). Under resan måste appen vara öppen med skärmen tänd, till exempel i en hållare med laddning; appen försöker hålla skärmen tänd, och en webbsida kan inte läsa positionen i bakgrunden.

**På iPaden.** Öppna vuxenpanelen och skriv koden under 📱 Position från telefonen, med eller utan bindestreck, och tryck Koppla. Det behövs bara en gång per iPad; kopplingen sparas. Flera iPads kan kopplas till samma telefon. Ge varje iPad ett namn i rutan Namn på den här iPaden (till exempel Stora och Lilla), så att telefonen kan styra dem var för sig. Statusen visar när den senaste positionen kom. Koppla bort tar bort kopplingen. Rutan Använd telefonens position väljs per iPad och sparas: på en iPad med SIM-kort och egen GPS stänger man av den, så att iPaden använder sin egen position men är fortsatt kopplad till telefonen (för styrning från telefonen).

**Hur det fungerar.** Positionen skickas via tjänsten ntfy.sh, en gratis tjänst med öppen källkod som drivs av utvecklaren Philipp C. Heckel. Koden ger både en kanal (ett långt namn som inte går att gissa) och en nyckel: positionen krypteras på telefonen (AES-GCM, med nyckeln framtagen ur koden med PBKDF2) och kan bara läsas av enheter som har koden. ntfy.sh ser bara oläsbar text och telefonens IP-adress. Meddelandena sparas inte på servern och skickas inte vidare via Google Firebase. Ett meddelande som inte går att läsa, eller som är äldre än 5 minuter, används inte.

**Hur ofta.** ntfy.sh tillåter 250 meddelanden per dygn utan konto. Telefonen skickar därför en position var 3:e minut när den rör sig (var 4:e minut efter 180 meddelanden samma dag), var 6:e minut när den står still, och slutar vid 240 meddelanden. Det räcker till ungefär 10 timmars körning per dygn (till exempel resan till Åre): 10 timmar var 3:e minut blir 200 meddelanden, och stopp kostar bara ett meddelande per 6 minuter. Mellan positionerna flyttar iPaden bilen längs vägen i den senaste farten, i högst drygt 3 minuter, och det gula spåret följer vägens form.

**Tillsammans med klockan.** Så länge en position från telefonen har kommit de senaste 13 minuterna räknar iPaden inte med klockan, Är rutan Använd telefonens position vald används iPadens egna positioner bara om de är riktig GPS, bättre än 25 m, även när telefonen tystnar en stund. En ungefärlig plats via wifi kan ligga långt efter; förut stängde den av klockan och drog bilen bakåt gång på gång, så att inga spel låstes upp under körning. Mellan två positioner räknar iPaden bilen framåt bara om telefonen faktiskt har flyttat sig mer än 150 m sedan förra positionen, så att en telefon som ligger still inte ser ut att köra. Kommer ingen position på 13 minuter (telefonen ligger med skärmen släckt, ingen täckning eller dagens gräns nådd) tar klockan över, och nästa position från telefonen tar tillbaka. Rullade bilen vid telefonens sista position räknar klockan tiden sedan dess som körtid, och den går aldrig bakåt jämfört med var den var förra gången den räknade. Under flygresa används inte telefonens position.

Kontroll (med en låtsasserver i testmiljön, eftersom ntfy.sh inte nås därifrån): telefonen skickade krypterat utan koordinater i klartext och inte oftare än tillåtet; iPaden tog emot positionen och flyttade bilen dit; ett meddelande med fel nyckel ignorerades; klockan tog inte över medan telefonen skickade men gjorde det efter 14 minuters tystnad; kopplingen fanns kvar efter omladdning. Det riktiga ntfy.sh har inte kunnat provas härifrån: prova en gång hemma innan resan.

## Styra iPaderna från telefonen

På sidan Dela och styr på telefonen finns 🎛️ Styr iPaderna. Styrningen går via samma kod och samma krypterade kanal som positionen, och fungerar även om telefonens position inte delas (Starta delningen behövs inte för styrningen). Varje iPad som är kopplad till koden fungerar, även en iPad som använder sin egen GPS.

**Vilka iPads som svarar.** Under Till visas iPaderna som har svarat, med namn, ljud, nivå och resa (till exempel Lilla (ljud av, stor nivå, resa till Göteborg)). En iPad svarar när den kopplas, när den får ett kommando och när telefonen öppnar sidan. Välj Alla iPads eller en enskild iPad i listan Till; kommandona gäller bara den som är vald.

**Knapparna.**

- 🚗 Skicka resan: lägg först in resan på telefonen (bil eller flyg) och tryck sedan Skicka resan. iPaderna avslutar en pågående resa och startar samma resa; för bil räknar varje iPad ut vägen själv, med samma matstopp.
- ⏸ Vi har stannat och ▶ Vi kör igen: visar och tar bort pausskylten, på samma sätt som knapparna i vuxenpanelen. Används inte under flygresa.
- 🍽️ Hoppa över matstoppet.
- 🎮 Lås upp nästa spel: ger ett extra spel på hyllan.
- 🔊 Ljud på, 🔇 Ljud av, 🧸 Liten nivå och 🚀 Stor nivå: ändrar spelens ljud och nivå på den valda iPaden, till exempel stor nivå för det äldre barnet och liten för det yngre.
- 🏁 Avsluta resan.

**Meddelande på skärmen.** Skriv ett meddelande (högst 120 tecken) och tryck Skicka, eller välj ett färdigt: Snart framme 👟, Snart äter vi 🍽️, Toapaus 🚻 eller Vila 😴. Meddelandet visas stort över hela iPadens skärm och läses upp med appens röst. Det försvinner när barnet trycker på det, eller efter 1 minut.

**Säkerhet och gränser.** Kommandona krypteras som positionen, och en iPad gör bara det som går att läsa med koden och som är högst 2 minuter gammalt. Varje kommando och varje svar räknas mot ntfy.sh:s 250 meddelanden per dygn; telefonen slutar skicka vid 248 i dag, och iPaderna svarar högst en gång per 8 sekunder.

Kontroll (med låtsasserver, en telefon och två iPads, Stora utan GPS och Lilla med egen GPS): telefonen såg båda iPaderna med namn; resan skickades och startade på båda; stor nivå och ljud av till bara Lilla ändrade bara Lilla; paus, kör igen, lås upp spel, meddelande och avsluta fungerade på båda; allt som skickades var krypterat.

## Flygresa

Överst på startsidan väljer man 🚗 Bil eller ✈️ Flyg. För flyg anger man, medan man har uppkoppling, Från flygplats, Till flygplats, Avgång och Landning. Tiderna anges i lokal tid på respektive flygplats, så som de står på biljetten; etiketterna visar vilken stad tiden gäller (till exempel Avgång (lokal tid i Stockholm) och Landning (lokal tid i Chania)). Avgången föreslås till nästa hela timme. Starta flygresan startar resan. Prova med en påhittad flygresa startar en flygning Stockholm Arlanda–Aten som lyfte för 40 minuter sedan och landar om 2 timmar och 50 minuter.

**Flygplatser.** Sökningen hittar flygplatser på kod, namn eller stad (till exempel ARN, Aten, Kreta). Appen har en inbyggd lista med 141 vanliga flygplatser med tidszon: hela Sverige och Norden, stora flygplatser i Europa, semesterorter i Spanien, Portugal, Italien, Kroatien, Grekland (bland annat Kreta, Rhodos, Kos, Korfu, Santorini, Mykonos, Zakynthos, Kefalonia, Preveza och Kalamata), Cypern, Turkiet och Egypten, samt några i Asien och Nordamerika. Ger listan färre än tre träffar söks även flygplatser via platssökningen; för dem är tidszonen okänd, och då anges tiden i enhetens tid (etiketten säger det).

**Tidszoner.** Tiderna räknas om till samma klocka med enhetens tidszonsdata, även över sommartid och vintertid. Kontroll: 10:00 i Stockholm och 14:20 i Aten den 1 juli 2027 blir en flygtid på 3 timmar och 20 minuter. Landningen måste vara minst 10 minuter efter avgången, flygningen högst 24 timmar och landningen får inte redan ha passerat; annars visas ett meddelande.

**Under flygningen.** Planet flyger längs storcirkeln (kortaste vägen över jordklotet) och framsteget räknas bara från klockslagen: andelen av tiden mellan avgång och landning som har gått. Ingen GPS och ingen omräkning av vägen används, så det fungerar i flygplansläge. På kartan visas ett flygplan i 3D som vrids i färdriktningen, och vägen kvar är en streckad blå linje (bilvalet används inte under flyg). Rubriken visar ✈️ Till och ankomstflygplatsen. Tid kvar räknas till landningen. Före avgången står det under tiden till exempel ✈️ Planet lyfter om ungefär 35 minuter, och planet står vid avgångsflygplatsen. Prickarna, spelen och dag och natt på kartan (efter solen där planet är) fungerar som vanligt; spelen låses upp under själva flygningen. Pausskylten visas inte. När landningstiden har passerat visas ✈️ Vi har landat!.

**Vuxenpanelen under flyg** visar avgång och landning i enhetens tid och om planet har lyft, är i luften eller har landat. Knappen Försenat (+15 min) flyttar avgången och landningen om planet inte har lyft, annars bara landningen; Landar tidigare (−10 min) och Landar senare (+10 min) flyttar landningen. Valet av position (GPS eller Simulera) visas inte under flyg. Flygresan sparas och fortsätter om sidan laddas om. Kontroll i testmiljön: sökningen, tidszonerna, tid kvar i luften och före avgång, knapparna, omladdning och Vi har landat! fungerade, och inga anrop gjordes till vägtjänsten under flygningen.

**Statusraden** visar, i den här ordningen:

- Avfärdstid, eller simulerad klocka och avfärdstid i simuleringen.
- Körd sträcka och körtid, och tid stillastående med hur mycket av den som är uppskattad i efterhand.
- Takten: som beräknat, eller hur många procent långsammare eller snabbare än beräknat. De första 5 minuternas körning visas som räknas efter fem minuters körning.
- Beräknad total restid utan stopp, det vill säga körtid hittills plus körtid kvar.
- Beräknad ankomst som klockslag, med det planerade matstoppets längd inräknad om det inte är avklarat.
- Hur många gånger appen har legat i bakgrunden, om det har hänt.
- När rutten senast räknades ut, och hur långt från vägen ni är om det är mer än 200 meter.

Vid behov visas också: Ingen GPS sedan och klockslaget, när GPS:en har saknats i mer än 15 sekunder; Ingen uppkoppling, när vägen inte kan räknas om; och hur många kartbitar som är sparade för resan.

Under den visas GPS-noggrannheten och om skärmen hålls tänd.

**Lägg till matstopp** syns när inget matstopp är på gång: när resan saknar matstopp, eller när det förra är avklarat eller överhoppat. Sök fram restaurangen eller orten, välj ungefär hur länge ni stannar och tryck Lägg till matstopp. Sökningen gynnar träffar nära bilen. Appen räknar om vägen från bilen via matstoppet, och därefter fungerar det precis som ett matstopp som lades in vid start. Kräver internet; misslyckas omräkningen läggs matstoppet inte till och ett meddelande visas.

**Hoppa över matstoppet** syns bara när ett matstopp är planerat och inte avklarat. Den räknar om vägen direkt till målet.

**Avsluta resan** stänger av GPS:en, raderar den sparade resan och går tillbaka till startsidan.

## Logik: position, spår och körd sträcka

Varje ny position går genom samma steg, oavsett om den kommer från GPS:en eller från simuleringen. Simuleringen har en egen klocka men använder exakt samma kod.

1. **Bilen flyttas** till den nya positionen på kartan.
2. **Osäkra positioner sorteras bort.** Är noggrannheten sämre än 100 meter används positionen bara för att visa bilen, inte för spår, stopp eller rutt.
3. **Lucka eller inte.** Har det gått mer än 1 minut sedan förra godkända positionen hanteras tiden däremellan som en lucka (se Logik: luckor när appen lämnas). Annars fortsätter stegen nedan.
4. **Takten uppdateras** om bilen rullar, alltså går fortare än 0,5 m/s (cirka 2 km/h). Tiden och sträckan sedan förra positionen läggs till det appen har sett köras.
5. **Spåret förlängs** med en punkt om bilen är minst 50 meter från spårets senaste punkt. Avståndet läggs till körd sträcka.
6. **Stopp avgörs** (se Logik: stopp).
7. **Matstoppet kontrolleras** (se Logik: matstoppet).
8. **Avvikelse och ny rutt kontrolleras** (se Logik: ny rutt).

Körd sträcka är summan av spårets delsträckor plus det som fylls i vid luckor. Spåret sparas som en eller flera sammanhängande delar. En ny del börjar efter en lucka där vägen är okänd.

Bilens läge längs vägen räknas genom att positionen projiceras på närmaste punkt på den aktuella rutten. Det ger hur långt längs rutten ni har kommit, och därmed hur stor del av rutten som återstår. Avstånd räknas på jordytan (haversine) eller i en lokal plan projektion i meter med ruttens start som origo.

## Logik: tid och sträcka kvar, takt

Tid kvar är den planerade körtiden kvar på den senaste rutten, justerad efter er egen takt. Stopp räknas aldrig in.

**Sträcka kvar** = ruttens totala längd × andelen av rutten som återstår efter bilens läge. Är bilen inom 100 meter från målet är sträckan 0.

**Planerad tid kvar** = ruttens beräknade körtid × samma andel. Vägtjänsten ger körtiden för hela rutten, och den antas fördelad jämnt över sträckan.

**Utanför rutten:** är bilen mer än 200 meter från rutten läggs vägen tillbaka till den på, tills en ny rutt finns. Sträcka kvar ökar med avståndet till rutten × 1,25, och planerad tid kvar med samma sträcka i planerad medelfart.

**Takten** jämför hur lång tid den sedda körningen tog med hur lång tid den borde ha tagit i resans genomsnittsfart enligt den ursprungliga planen:

```latex
\text{rå takt} = \frac{\text{sedd körtid}}{\text{sedd sträcka} / \text{planerad medelfart}}
```

Rå takt 1,15 betyder att ni kör 15 procent långsammare än beräknat. Bara körning som appen faktiskt har sett räknas: när bilen rullar fortare än 0,5 m/s. Stopp, rödljus och luckor påverkar alltså inte takten. Är den sedda körtiden under 1 minut används takten 1.

Den råa takten vägs in gradvis och begränsas, så att en tillfällig kö i början inte förstör uppskattningen:

```latex
\text{takt} = 1 + w \cdot (\min(1{,}6;\ \max(0{,}8;\ \text{rå takt})) - 1), \quad w = 0{,}8 \cdot \min\left(1;\ \max\left(0;\ \frac{\text{sedd körtid} - 300}{1800}\right)\right)
```

Vikten är 0 de första 5 minuterna, ökar linjärt och når som mest 0,8 efter 35 minuters sedd körning. Takten hamnar därmed alltid mellan 0,84 och 1,48.

**Tid kvar** = planerad tid kvar × takt.

**Beräknad ankomst** i vuxenpanelen = klockan nu + tid kvar + det planerade matstoppets längd, om matstoppet inte är avklarat eller överhoppat.

## Logik: stopp

Ett stopp är när bilen har gått långsammare än 2 m/s (cirka 7 km/h) i mer än 2 minuter. Stoppet räknas från den senaste stunden bilen rörde sig, inte från när det upptäcktes, så alla minuterna kommer med.

Farten tas från GPS:en när den anger fart. Annars räknas den ut från avståndet och tiden mellan två positioner.

Stoppet avslutas vid första position där bilen går fortare än 2 m/s.

Stopp påverkar:

- **Körtiden**, som är tiden sedan avfärd minus all stopptid.
- **Pausskylten** i barnvyn, som syns medan stoppet pågår.
- **Statusraden** i vuxenpanelen, som visar tid stillastående.

Stopp påverkar inte tid kvar, sträcka kvar, takten eller prickarna. Under ett stopp står allt det barnen ser still, utom pausskylten. Ett stopp i början av resan, innan ni har kört iväg, räknas också som stopp och dras alltså inte från takten.

Körning i kö under 7 km/h i mer än 2 minuter räknas som stopp, men den långsamma körningen räknas fortfarande in i takten så länge farten är över 0,5 m/s.

## Logik: ny rutt vid avvikelse och periodiskt

Appen räknar ut en ny väg från bilens position till målet i två fall:

- **Avvikelse:** bilen har varit mer än 200 meter från rutten i mer än 25 sekunder. Bara positioner med noggrannhet bättre än 100 meter räknas.
- **Periodiskt:** det har gått mer än 10 minuter sedan rutten senast räknades, och ni står inte still. Det gäller bara riktig GPS, inte simuleringen.

Till båda gäller att ingen omräkning redan pågår och att det har gått minst 1 minut sedan förra försöket. Misslyckas ett försök, till exempel utan täckning, behålls den gamla rutten och appen försöker igen tidigast 1 minut senare.

Är matstoppet varken avklarat eller överhoppat räknas den nya vägen via matstoppet. Annars räknas den direkt till målet.

När en ny rutt kommer:

- Den vita linjen ersätts av den nya vägen från bilen.
- Den gula linjen, vägen ni redan har kört, påverkas inte.
- Kartan zoomar om så att hela resan syns.
- Tid och sträcka kvar räknas från den nya rutten. Takten behålls, eftersom den bygger på hela resans sedda körning.

Den periodiska omräkningen ger liten effekt i dag, eftersom vägtjänsten inte känner till trafik. Samma väg ger samma tid. Den finns för att ta in en bättre väg om en sådan finns och för att kunna byta till en trafiktjänst senare.

Ett ruttanrop är några kilobyte. Det som drar batteri är skärmen och GPS:en, som ändå är igång hela resan.

## Logik: luckor när appen lämnas

När appen ligger i bakgrunden pausar iOS den och den får inga positioner. Mer än 1 minut mellan två godkända positioner räknas som en lucka. Appen fyller i luckan när första positionen kommer efter den.

**Sträckan i luckan** avgörs av var positionerna före och efter luckan ligger:

| Läge | Spåret på kartan | Körd sträcka |
| --- | --- | --- |
| Båda inom 200 m från rutten, och den senare längre fram på den | Ruttens form mellan punkterna, som vanlig gul linje | Ruttens längd mellan punkterna |
| Annars | Rak streckad gul linje; spåret börjar om på en ny del efter den | Fågelvägen × 1,25 |

**Tiden i luckan** delas upp i körning och stopp. Körtiden sätts till hur lång tid sträckan borde ta i resans genomsnittsfart och er nuvarande takt, dock högst hela luckan. Resten räknas som stopp.

```latex
\text{körtid i luckan} = \min\left(\text{luckans längd};\ \frac{\text{sträcka}}{\text{planerad medelfart}} \cdot \text{takt}\right)
```

Exempel: 40 minuters lucka, 40 km på rutten, planerad medelfart 80 km/h och takt 1. Körtiden blir 30 minuter och stoppet 10 minuter.

Specialfall:

- **Har ni rört er mindre än 200 meter** räknas hela luckan som ett stopp som fortfarande pågår.
- **Stod ni redan still när appen lämnades** förlängs det stoppet med luckans stopptid i stället för att ett nytt skapas.
- **Ett nytt stopp skapas bara om stopptiden är över 2 minuter.**

Stopp som skapas så märks som uppskattade och visas separat i vuxenpanelen. Luckor räknas aldrig in i takten.

Efter luckan körs vanlig kontroll av matstopp och avvikelse. Ligger bilen utanför rutten räknas en ny väg ut när avvikelsen har varat i 25 sekunder.

Resan sparas så fort appen hamnar i bakgrunden, så den finns kvar om iOS stänger sidan. När appen kommer tillbaka ber den igen om att hålla skärmen tänd.

## Logik: utan GPS och utan uppkoppling

GPS och internet hanteras var för sig. Utan GPS blir det en lucka, men under kortare avbrott rullar bilen vidare på skärmen. Utan internet fungerar resan som vanligt, utom att vägen inte kan räknas om.

### Utan GPS

**Bilen rullar vidare (tunnel).** Har det gått mer än 10 sekunder sedan senaste godkända position, och bilen då körde fortare än 2 m/s och var inom 200 meter från rutten, flyttas bilen vidare längs rutten. Farten är 80 procent av den lägsta av senaste farten och planerad medelfart justerad för takten. Uppskattningen pågår i högst 5 minuter och stannar 200 meter före målet.

Den uppskattade positionen används bara för det som visas: bilen, tid kvar, sträcka kvar och tid till maten. Den räknas aldrig som en riktig position, så spår, takt, stopp och luckor påverkas inte. Bilen visas halvgenomskinlig medan den är uppskattad.

Farten är medvetet lägre än er troliga fart. Kommer GPS:en tillbaka visar den då oftast att ni har kommit längre, så tid kvar minskar. Har ni kommit kortare ökar tid kvar lite, och prickarnas tröghet gör att ingen släckt prick tänds igen för några minuter.

**Längre avbrott.** När GPS:en kommer tillbaka efter mer än 1 minut hanteras tiden som en lucka, precis som när appen har legat i bakgrunden (se Logik: luckor när appen lämnas).

### Utan uppkoppling

GPS:en fungerar utan internet, och rutten är redan sparad. Spår, stopp, takt, tid kvar och prickar räknas som vanligt.

**Omväg utan ny rutt.** Är bilen mer än 200 meter från rutten och ingen ny rutt har kunnat hämtas, läggs vägen tillbaka till rutten till: avståndet till närmaste punkt på rutten × 1,25 läggs på sträcka kvar, och samma sträcka i planerad medelfart på planerad tid kvar. Det gäller även de 25 sekunder innan en ny rutt begärs.

**Sparad karta.** All kartdata hämtas via appens eget lager, som först tittar i enhetens cache. När resan startar, och varje gång rutten ändras, sparas kartbitarna för hela resan: kartans synliga yta plus 30 procent åt alla håll, på den zoomnivå kartan visar samt en nivå under och en över, högst 300 kartbitar. Kartbitar som visas sparas också. En ny resa tömmer den sparade kartan från förra resan.

**Sparad app.** Filen sw.js sparar appen och kartbiblioteket i enheten första gången appen öppnas med uppkoppling. Laddas sidan om utan nät, till exempel när iOS har stängt den i bakgrunden, öppnas den sparade versionen och fortsätter den sparade resan. Med uppkoppling hämtas alltid den senaste versionen av appen.

**Det som kräver uppkoppling:** att lägga in en resa, söka, lägga till matstopp, räkna om vägen och visa kartdelar utanför den sparade ytan.

Vuxenpanelen visar när GPS:en har saknats i mer än 15 sekunder, när uppkopplingen saknas och hur många kartbitar som är sparade.

## Logik: matstoppet

Ett planerat matstopp läggs in som en via-punkt: vägtjänsten räknar rutten start → matstopp → mål. Rutten består då av två delsträckor, och appen sparar den första delsträckans längd, körtid och andel av hela rutten.

**Tid till maten** = första delsträckans körtid × andelen av den som återstår × takten. Andelen räknas från bilens läge längs rutten. Samma avrundning används som för tid kvar.

**Matstoppet räknas som avklarat** när något av följande inträffar:

- bilen är inom 300 meter från matstoppet, eller
- bilen är på rutten (inom 200 meter) och har kommit mer än 500 meter förbi matstoppets läge längs rutten.

När matstoppet är avklarat försvinner raden om maten och tallriken i prickraden, kartans tallrik bleknar och nya rutter räknas direkt till målet. Står ni still inom 500 meter från ett avklarat matstopp visar pausskylten Nu äter vi!

**Matstopp som läggs till under resan:** den vuxna kan lägga till ett matstopp i vuxenpanelen när inget annat matstopp är på gång. Appen hämtar då en ny rutt från bilens position via matstoppet till målet. Den nya rutten börjar vid bilen, så tid till maten och avklarat-kontrollen räknas från där ni är. Lyckas inte omräkningen behålls den gamla rutten och matstoppet läggs inte till. Ett tillagt matstopp ersätter ett tidigare avklarat eller överhoppat, så kartan visar bara det senaste. I simuleringen läggs matstoppet bara till i simuleringen och försvinner när den börjar om.

**Hoppa över matstoppet** markerar det som överhoppat och räknar om vägen från bilen direkt till målet. Utan uppkoppling försvinner matraden ändå, men den vita linjen går via matstoppet tills en omräkning lyckas.

Matstoppets planerade längd används bara för beräknad ankomst i vuxenpanelen. Den syns inte för barnen och påverkar inte tid kvar.

## Grafiken i appen

I version 80 och 81 fick själva appen ny grafik i 3D, i samma stil som de nyare spelen.

- **Fordon och spelbilder** är ritade i 3D i förväg och ligger som färdiga bilder i mappen bilder. Under resan behöver appen bara visa dem, så det drar nästan inget batteri. Det finns 12 fordon, ett flygplan och en egen bild för vart och ett av de 40 spelen.
- **Kartan** är lutad 40 grader, så att man ser den snett uppifrån. Träd står upp i skogen, hus vid orterna och fjäll vid toppar över 850 meter. Vattnet har vågor och vägen har mittlinje och skugga. Appen mäter var vägen hamnar på skärmen, så att hela resan alltid syns.
- **Himlen** följer solens höjd där ni är: ljus dag, varm solnedgång, lila skymning och natt med måne och stjärnor. På startsidan används solen i mitten av Sverige.
- **Startsidan** har ett 3D-landskap med hus, skog och fjäll i tre ljus (dag, kväll och natt), där det valda fordonet kommer körande på vägen. Vägen med lyktstolpar har ett landskap i samma stil; på flyg är det moln.
- **Batteri:** när bilen står still ritas ingenting om. Bara filmen på Framme ritas i 3D medan den visas, och den stannar av sig själv efter ungefär 45 sekunder. Är enheten långsam håller filmen ändå rätt tempo och skärpan sänks automatiskt. Ett öppet spel vilar medan filmen visas och fortsätter när den stängs. Kan 3D inte visas kommer en enklare bild. Flaggorna vajar några sekunder var tjugonde sekund. Har enheten Minska rörelse påslaget är rörelserna av.
- **Telefon på tvären:** kartan ligger till vänster och resten till höger.

| Fil i mappen bilder | Innehåll |
| --- | --- |
| spel.webp | Spelbilderna, paketet, tallriken, huset och träden |
| fordon.webp | Fordonen från sidan |
| kor-(fordon).webp | Varje fordon snett uppifrån i 24 riktningar, till kartan |
| flagga.webp | Målflaggan i 12 bilder |
| malbage.webp | Målbågen till den enkla Framme-bilden |
| start-dag, start-kvall, start-natt, startbil | Startsidans landskap och fordonen på vägen |
| remsa-dag, remsa-kvall, remsa-natt, moln-remsa, lykta | Landskapet bakom lyktorna, molnen på flyg och lyktstolpen |
| kartfigurer.webp | Träd, hus och fjäll till kartan |
| spel/lib/framme3d.js | Filmen på Framme (ligger i mappen spel/lib) |
| tel-figurer1.webp till tel-figurer5.webp, tel-foton.webp, tel-saker.webp | Mobiltelefonen: figurerna med munnar, blinkning och vinkning, bilderna de skickar, ikoner och klistermärken |

## Logik: prickarna

Prickarna visas sedan version 80 som lyktstolpar längs en väg; räknesättet är oförändrat. Varje prick är en fast tidsenhet som väljs en gång per resa utifrån den ursprungligt planerade körtiden, så att raden får högst 24 prickar:

| Planerad körtid | En prick är |
| --- | --- |
| Upp till 4 timmar | 10 minuter |
| Upp till 12 timmar | 30 minuter |
| Längre | 1 timme |

**Tända prickar** = tid kvar delat med enheten, avrundat uppåt. **Släckta prickar** = hela enheter körtid hittills, avrundat nedåt. Raden är summan av båda och kan därför bli längre eller kortare under resan. Släckta prickar står till vänster, tända till höger, i samma riktning som resan.

**Den pågående pricken töms.** Den första tända pricken, närmast de släckta, är den som pågår. Fordonet på vägen kör fram mot den, i takt med tid kvar inom den pricken. När den är tom slocknar den och nästa prick börjar tömmas. Andelen som är kvar är (tid kvar − (tända prickar − 1) × enheten) / enheten, begränsad till 0–1. Övriga prickar är alltid hela, så att de går att räkna.

Eftersom planerad körtid sällan är ett jämnt antal enheter är den pågående pricken oftast delvis tömd redan vid start. En resa på 4 timmar och 42 minuter med 30-minutersprickar börjar till exempel med 10 prickar där den första är 40 procent full.

Eftersom stopp varken räknas i körtiden eller ändrar tid kvar står prickraden helt stilla under ett stopp.

**Prickar tänds inte igen i onödan.** Antalet tända prickar får alltid minska direkt. Det får bara öka om tid kvar har blivit mer än 3 minuter längre än vad de tända prickarna redan visar. Ökar tid kvar mindre än så fylls den pågående pricken på i stället. Ökar den mer får de nya prickarna en kort animation, så att det syns att resan blev längre, till exempel efter en omväg eller i kö. Under 3 minuter står antalet kvar, och den pågående pricken är full tills tiden har hunnit ikapp.

**Matpricken:** pricken som motsvarar när ni är framme vid maten visas större och med en tallrik. Den räknas som pricken nummer tid till maten delat med enheten, avrundat uppåt, bland de tända prickarna.

Under tiden kvar står vad en lykta betyder, till exempel Varje lykta är 10 minuter.

När simuleringen börjar om, eller vid byte mellan GPS och simulering, nollställs prickarnas minne, så att raden visar läget direkt utan tröghet.

## Testverktygen i simuleringen

Simuleringen kör en låtsasbil genom samma kod som GPS:en, med en egen klocka. Därför testar verktygen den riktiga logiken. Simuleringen har ett eget tillstånd och ändrar aldrig den riktiga, sparade resan.

Låtsasbilen kör i resans planerade medelfart, delat med vald trafik. Den skickar en position minst var 1 000:e meter, med noggrannheten 5 meter.

| Verktyg | Vad det gör |
| --- | --- |
| Slidern | Kör bilen fram till vald andel av den nuvarande vägen. Bakåt börjar simuleringen om från start och kör fram till samma andel av den planerade vägen. |
| 0 %, 25 %, 50 %, 75 %, 97 %, 100 % | Som slidern, med fasta värden. |
| Trafik framåt: Som beräknat, Segt, Kö | Låtsasbilen kör i takt 1, 1,25 eller 1,5 gånger planerad tid från och med nu. |
| Stå still 15 min | Skickar en position var 30:e sekund på samma ställe i 15 minuter. Stoppet syns efter 2 minuter och pausskylten tills bilen kör igen. |
| Kör en omväg | Kör 1,5 km rakt åt sidan om rutten i 6 steg och räknar sedan om vägen därifrån. Kräver internet. |
| Lämna appen i 40 min: körde vi | Klockan går 40 minuter och bilen hoppar fram 40 minuters körning längs vägen. |
| Lämna appen i 40 min: åt vi lunch | Klockan går 40 minuter och bilen hoppar fram 10 minuters körning. Ger cirka 30 minuters uppskattat stopp. |
| Lämna appen i 40 min: tog vi en annan väg | Klockan går 40 minuter och bilen hamnar 1,5 km från vägen efter 32 minuters körning. Ger en streckad linje och en ny väg. Kräver internet. |
| Tunnel 3 min | Klockan går 3 minuter och bilen kör vidare, men inga positioner kommer fram. Bilen visas uppskattad och halvgenomskinlig. Dra slidern för att komma ut ur tunneln; då fylls tiden i som en lucka. |
| Internet: på / av | Stänger av uppkopplingen för vägberäkningen i simuleringen. Kombinera med Kör en omväg för att se tid kvar räknas med vägen tillbaka till rutten. |

Efter en omväg eller en annan väg följer låtsasbilen den nya vägen, och slidern visar andel av den omräknade vägen. Etiketten under slidern säger vilken väg som gäller.

Den påhittade resan kan inte räkna om vägen utan internet, eftersom omräkningen alltid går till den riktiga vägtjänsten. Då visas Kunde inte räkna om vägen. Det kräver internet.

Simuleringen testar inte GPS-mottagningen, platstjänsternas behörigheter, skärmen tänd eller vad iOS gör med sidan i bakgrunden. Det behöver testas i bilen.

## Lagring, omladdning och skärmen tänd

Den pågående resan sparas i webbläsarens lagring på enheten, under nyckeln hur-langt-kvar-resa-v3. Inget skickas till någon server utöver anropen till kart-, sök- och vägtjänsterna.

Det som sparas: start, resmål, matstopp, planerad rutt, aktuell rutt, avfärdstid, spåret, gissade sträckor, stopp, körd sträcka, sedd körning för takten, antal luckor och senaste position.

Resan sparas:

- när den startar,
- högst var 15:e sekund under körning,
- direkt vid ny rutt och tillagt eller överhoppat matstopp,
- när appen hamnar i bakgrunden eller stängs.

Laddas sidan om fortsätter appen den sparade resan i GPS-läge, eller i simuleringsläge för den påhittade resan. Avsluta resan raderar den sparade resan. En resa som startade för mer än 48 timmar sedan avslutas automatiskt, på samma sätt som med Avsluta resan: spelen nollställs och startsidan visas med en rad om vad som hände. Gränsen räknas från starten, och för flyg från avgången. Appen kontrollerar den när den öppnas och varje minut medan den är igång. Simuleringen sparas aldrig.

**Skärmen tänd:** appen ber webbläsaren hålla skärmen tänd under resan (Wake Lock). iOS släpper det när appen lämnas, och appen ber om det igen när den kommer tillbaka, och vid varje tryck i appen om det har släppts. Vuxenpanelen visar läget. Stöds det inte av webbläsaren står det där, och då behöver automatisk låsning stängas av i iPadens inställningar.

**Sparad karta och app:** kartbitarna för resan sparas i enhetens cache (hlk-karta) och töms när en ny resa läggs in. Under en lång resa med många omräkningar hålls cachen under cirka 4000 kartbitar: över det tas de äldsta bort ned till 3000, aldrig den pågående resans. Appen, spelen och kartbiblioteket sparas av sw.js (hlk-app-v96). Se Logik: utan GPS och utan uppkoppling.

## Externa tjänster och beroenden

Appen använder fyra öppna tjänster utan konto eller nyckel. Alla kräver uppkoppling. Kartdatan för resan och appen sparas dock i enheten och fungerar utan nät.

Spelet Slangbellan använder dessutom fysikbiblioteket Matter.js 0.20.0 (MIT-licens). Det ligger i projektet, i spel/lib, och kräver ingen uppkoppling.

Spelet Bygg bilen använder 3D-biblioteket three.js (MIT-licens) för alla åtta bilarna. Det ligger också i spel/lib och kräver ingen uppkoppling.

| Tjänst | Används till | Adress |
| --- | --- | --- |
| Photon (Komoot) | Adressökning och förslag | photon.komoot.io |
| OSRM, publik server | Bilväg, körtid, sträcka och via-punkt | router.project-osrm.org |
| OpenFreeMap | Kartdata och typsnitt för ortnamn | tiles.openfreemap.org |
| MapLibre GL JS 4.7.1 | Kartbiblioteket som ritar kartan | cdn.jsdelivr.net |
| Wikidata | Fakta om platser längs vägen till frågesporten, bara när den är på | query.wikidata.org |

Appen laddar också typsnittet Baloo 2 från Google Fonts. Saknas det används enhetens rundade systemtypsnitt.

Kartdatan kommer från OpenStreetMap via OpenMapTiles. Kartan visar källangivelsen nere till höger, som licensen kräver.

OSRM:s publika server är gratis men avsedd för lätt användning, och den känner inte till trafik. För trafikanpassad tid behövs en betaltjänst, till exempel Google, Mapbox eller TomTom.

Under resan används tjänsterna så här: kartdata hämtas när kartan ritas, vägtjänsten anropas vid start, vid avvikelse, var 10:e minut och vid tillagt eller överhoppat matstopp. Sökningen används på startsidan och när ett matstopp läggs till under resan.

## Kända begränsningar

De viktigaste begränsningarna i nuvarande version, med vad de innebär i praktiken:

- **Ingen spårning i bakgrunden.** Webbsidor pausas av iOS. Den uppskattade bilen hjälper bara vid korta avbrott när appen är öppen. Luckor fylls i efteråt, men stopp och vägval under luckan är uppskattade. Riktig bakgrundsspårning kräver en iOS-app.
- **Ingen trafikinformation.** Köer syns först när de påverkar er sedda takt, och takten vägs in gradvis.
- **Delvis beroende av uppkoppling.** Att lägga in en resa, söka, lägga till matstopp och räkna om vägen kräver nät. Under resan fungerar appen och den sparade kartan utan nät, men en omväg räknas grovt tills nätet är tillbaka.
- **Jämnt fördelad körtid.** Planerad tid kvar antas fördelad jämnt över rutten. Motorväg först och småväg sist ger därför för låg tid kvar i början.
- **Rutter som går nära sig själva.** Bilen kan kortvarigt placeras på fel del av rutten, till exempel vid en ramp eller en slinga.
- **Ett matstopp i taget.** Ett nytt kan läggas till först när det förra är avklarat eller överhoppat.
- **Sökningen på startsidan gynnar Stockholmsområdet.** Platser långt bort kan behöva orten i sökningen. Under resan gynnar sökningen i stället bilens position.
- **Den påhittade resan** följer ingen riktig väg och ser därför konstig ut på kartan.
- **Spelen** fungerar utan nät först när appen har öppnats en gång med nät, så att service workern har sparat dem i enheten. Efter en ny version behöver appen öppnas med nät igen.

## Spel under resan

Spelen låses upp längs vägen. Vid start finns inga spel; efter en stund kommer det första, sedan ett till, och när ett tredje kommer försvinner det första. Det finns alltså högst två spel att välja mellan åt gången. Vilket spel som kommer bestäms av en kategori för just det steget och av en slumpgenerator som utgår från resans startdatum och resmål, så att två enheter i samma bil alltid får samma spel samtidigt.

### Kategorier

| Kategori | Spel |
| --- | --- |
| Titta ut | Bilbingo |
| Lugna | Memory, Pussel, Vad kommer sen?, Första bokstaven, Räkna, Färglägg, Prick till prick, Koppla ihop, Klä på dockan, Bygg bilen, Tornet, Labyrinten, Hitta felen, Tågbanan, Fiskdammen, Klockan, Bygg din saga, Pizzabagaren, Dinosauriegrävningen, Skuggspelet, Kulbanan, Mobiltelefonen, Flygsimulatorn |
| Aktiva | Slangbellan, Ballonger, Helikoptern, Kurragömma, Godisbyte, Parkera, Musik, Kontrollpanelen, Masken, Murbrytaren, Pip, Färgminnet, Papperskorgen, Bilskroten, Brandkåren |

Husdjuret ingår inte i turordningen: det finns på hyllan hela resan, från start till slut (se Spelhyllan nedan). Spellistan har version 20 sedan Flygsimulatorn (lugn) lades till (version 19: Mobiltelefonen; version 18: Kulbanan; version 17: Brandkåren bland de aktiva, Pizzabagaren, Dinosauriegrävningen och Skuggspelet bland de lugna; version 13: Bygg din saga; version 12: Bilskroten; version 11: Papperskorgen) (version 10: Klockan bland de lugna) (version 9: Tågbanan och Fiskdammen) (version 8: Färgminnet bland de aktiva) (version 7: Hitta felen; version 6: Labyrinten) (version 5: Pip bland de aktiva; version 4: Tornet bland de lugna) (version 3: Masken och Murbrytaren i turordningen och Husdjuret med egen plats). Versionen ingår i ordningen, så två enheter med olika versioner får olika spel även med samma kod; öppna båda med nät så att de har samma version.

Det första spelet är alltid Bilbingo, det andra ett lugnt spel, och sedan varvas aktiva och lugna spel, så att hyllan oftast har ett av varje. De sista 30 minuterna före resmålet och när spelet låses upp klockan 19 eller senare kommer bara lugna spel, för att varva ner.

### När spelen låses upp

Upplåsningen sker vid fasta punkter räknat bakåt från resmålet, i planerad tid kvar, inte efter klockan. Spelen räknar med hur långt resan som mest har kommit, så en position som hoppar bakåt nollställer inte ringen runt nästa spel. Framåt får resan bara gå ungefär så fort som tiden går, högst 1,6 gånger planerad takt. Annars kunde en felaktig position nära resmålet, till exempel iPadens wifi-plats hemma på hemvägen, låsa upp alla spel på en gång och lämna resten av resan utan nya spel. Står bilen still låses inget upp; för att prova hemma används Simulera eller Lås upp nästa spel nu. Allt spelen har sparat nollställs när en resa avslutas (Avsluta resan, även från telefonen) och när en ny resa startas: ritade bilder, klädd docka, banor, samlingar och album, rekord, garaget i Bygg bilen och husdjuret. Varje resa börjar alltså från början. En pågående resa som laddas om nollställs inte, och inställningarna i vuxenpanelen (nivå, ljud) finns kvar. Två enheter i samma bil ser bilen på samma ställe och låser därför upp samtidigt, även om den ena startade resan lite senare eller tappade GPS en stund. Vid stopp och matstopp rör sig inte bilen, så då låses heller inget upp, och sover barnen väntar ingen hög med spel när de vaknar.

| Resans planerade längd | Prick | Nytt spel | Varje spel finns kvar |
| --- | --- | --- | --- |
| Upp till 4 timmar | 10 minuter | Var 10:e minut | Cirka 20 minuter |
| Längre än 4 timmar | 30 minuter eller 1 timme | Var 15:e minut | Cirka 30 minuter |

Punkterna ligger på jämna avstånd från resmålet: 10, 20, 30 minuter kvar och så vidare (eller 15, 30, 45 vid längre resor). Intervallen kortades i december 2026 från 15 och 20 minuter. Det första spelet kommer vid den första punkten som ligger minst 15 minuter in på resan, alltså efter 15–25 minuter (15–30 minuter vid längre resor). Eftersom två spel ligger på hyllan samtidigt finns varje spel kvar i ungefär dubbla tiden mellan två nya spel. Den sista punkten ligger 10 minuter före resmålet (15 minuter vid längre resor), så inga nya spel kommer de allra sista minuterna. En resa som är kortare än cirka 25 minuter hinner inte nå någon punkt, så där kommer inga spel av sig själva. Punkterna sammanfaller inte alltid med prickarna; ikonen för ett kommande spel sitter på den prick som pågår när spelet låses upp. Går man en omväg så att tiden kvar ökar låses inga spel igen; de som har kommit finns kvar. Exempel: den påhittade resan Stockholm–Göteborg (planerad till 4 timmar och 42 minuter) ger första spelet efter 27 minuter och sedan ett nytt var 15:e minut, totalt 17 spel. En resa på 1 timme ger 4 spel, efter 20, 30, 40 och 50 minuter.

### Slumpgeneratorn och ordningen

Ordningen inom varje kategori bestäms av en fyrsiffrig kod och en slumpgenerator med fast frö (mulberry32 med en FNV-1a-hash). Koden räknas fram från resans startdatum (året, månaden och dagen då resan startade, så att en kvällsresa förbi midnatt inte byter ordning) och resmålets koordinater avrundade till två decimaler (så att hemresan samma dag får en ny ordning). Ordningen räknas sedan fram enbart från koden och spellistans version. Samma dag och samma resmål ger alltså samma kod och samma ordning på alla enheter. Inom en kategori kommer inget spel två gånger förrän alla i kategorin har varit med, och ett spel som redan ligger på hyllan hoppas över.

**Spelordningens kod.** I vuxenpanelen står till exempel Spelordningens kod: 2373 och spellistans version. Samma kod på båda enheterna betyder samma ordning. Olika koder betyder att enheterna har olika resmål (till exempel två olika träffar i sökningen) eller olika startdatum.

**Om koderna skiljer sig åt:** skriv in koden från den ena enheten i rutan Kod på den andra och tryck på Använd koden. Då får båda exakt samma ordning, och det går även mitt i resan: de spel som redan har låsts upp räknas om med den nya koden, med samma tider, så att hyllorna blir lika direkt. Statusraden visar då (inskriven) efter koden, och länken Använd den här enhetens egen kod ångrar. Den inskrivna koden sparas med resan och gäller tills resan avslutas. Koden kan inte rätta olika versioner av spellistan: står det olika versioner behöver enheten öppnas med nät så att den hämtar den senaste appen.

### Hur det visas för barnen

**Spelhyllan** under prickraden visar först Husdjuret, med gul kant, som finns hela resan, sedan de två spel som finns just nu som stora knappar med bild och namn, och efter dem nästa spel som ett grått paket i en ring som fylls i takt med att bilen närmar sig punkten där det låses upp.

**Vägen med lyktstolpar** visar ett paket ovanför de lyktor där de tre kommande spelen låses upp. Nästa paket är lite större. Barnen kan alltså räkna lyktor fram till nästa spel. Platsen följer tiden kvar med takten, så paketet kan ligga en lykta fel om bilen kör mycket fortare eller långsammare än beräknat.

**Nytt spel.** När ett spel låses upp spelas ett pling, och ett paket med texten Nytt spel! hoppar fram på hyllan. Rösten säger att barnet har fått ett paket. Ett tryck öppnar paketet med konfetti, och rösten säger vilket spel det var. Nästa tryck startar spelet. Låses flera upp samtidigt, till exempel efter en lång paus i simuleringen, sägs bara det sista.

**Spel som somnar.** De sista 5 minuterna innan ett nytt spel kommer bleknar det äldsta spelet på hyllan och får en måne 🌙. Sedan försvinner det utan röst. Spelar barnet det spelet just då får det spela klart; spelet försvinner först när man går ur det.

### Spela

Ett tryck på ett spel öppnar det över hela skärmen med knappen ← Tillbaka till resan överst. Spelet körs i en egen ram, filen spel.html, så att appens och spelets utseende inte påverkar varandra och ett fel i ett spel inte kan störa kartan eller tidsberäkningen. Resan fortsätter att räknas under tiden, och Framme! visas ovanpå spelet om man kommer fram. Spelens sparade lägen delas med spellabbet om de körs från samma adress.

### Vuxenpanelen: Spel

- **Nivå:** Liten (4 år) eller Stor (6 år) för den här enheten. Från början gäller Stor. Ställ in varje barns iPad var för sig; valet sparas i enheten och används för alla spel.
- **Ljud på/av** för spelen och för plinget och rösten när ett spel låses upp.
- **Spel på/av:** reglaget Spel ligger överst i vuxenpanelen, under Vad ska vara på?, och finns även på startsidan. Av tar bort hyllan och ikonerna i prickraden.
- **Status:** spelordningens kod och spellistans version, hur många spel som har låsts upp och vilket spel som kommer härnäst om hur många minuters körning. Under statusen finns rutan för att skriva in koden från den andra enheten.
- **Lås upp nästa spel nu** låser upp nästa spel direkt, och resten av resan ligger ett steg före. Knappen ger alltid ett nytt spel, även om schemat av någon anledning redan ligger före (förut hände ingenting då). Tryck på båda enheterna, annars hamnar de olika.

### Installation och utan nät

Lägg spel.html och mapparna spel och bilder bredvid hur-langt-kvar.html (allt finns i zip-filen). Service workern sparar startsidan, appen, spelvärden, alla 40 spel, fysikbiblioteket och röstväljaren i enheten första gången appen öppnas med nät (cache hlk-app-v96). Hela appen använder en enda ljudkanal som ägs av appens huvudsida. Spelen körs i en ram och lånar den kanalen i stället för att öppna egna, eftersom Safari på iPad kan bli tyst när nya ljudkanaler öppnas vid spelbyte. Om kanalen hänger sig, så att den inte startar eller tiden står still, byts den mot en ny vid nästa tryck. Ljudet spelas som uppspelning, så att det hörs även när iPaden står på ljudlöst, och appen väcker ljudet igen vid nästa tryck om Safari har pausat det, till exempel efter att iPaden har låsts eller en annan app har spelat ljud. Knappen 🔊 Testa ljudet i vuxenpanelen spelar två toner, läser upp "Ljudet fungerar" och visar ljudkanalens läge, om tiden går, vilken röst som används, om ljud i spelen är på och om appen är öppnad från hemskärmen. Hörs ändå inget: kontrollera volymen, att Ljud är på i vuxenpanelen och att inga hörlurar är anslutna via Bluetooth, så att spelen fungerar utan nät under resan. Vid varje öppning försöker den hämta en ny version, men väntar högst 3,5 sekunder på nätet: med dålig täckning visas den sparade versionen direkt och den nya hämtas klart i bakgrunden till nästa gång.

**Ljudstyrka.** Allt ljud från spelen och appen går genom en gemensam förstärkning i spel/lib/rost.js. Den höjer svaga ljud och håller igen starka, så att inget spricker. Styrkan ändras med värdet g.gain.value (nu 3). Rösten som läser upp kommer från iPadens egen uppläsning och påverkas inte. Den följer bara enhetens volym.

## Familjens frågesport

En frågesport för hela bilen, på en nivå som passar från ungefär 10 år. Frågorna handlar om det ni passerar och dit ni ska, och varje fråga har fyra svar. Poängen är gemensam.

- **Slå på:** med reglaget Frågesport under Vad ska vara på?, på startsidan eller överst i vuxenpanelen. Det är skilt från reglaget Spel, så ni kan ha bara spel, bara frågesport, båda eller bara kartan. Från början är frågesporten av. Slå på den på en enda enhet, så att inte alla ställer frågor samtidigt. Valet ligger kvar till nästa resa.
- **Hur ofta:** var 10:e, 15:e eller 30:e minut körtid. Från början gäller 15. Stopp räknas inte. Knappen Ställ en fråga nu ger en fråga direkt.
- **Frågan:** en uggla läser upp frågan och de fyra svaren, så att även föraren kan vara med. Efter svaret visas rätt svar med en kort förklaring, och platsen får en nål på kartan.
- **Om ett spel är öppet** kommer frågan inte upp av sig själv. En gul knapp visar att en fråga väntar. Knappen Senare lägger undan frågan på samma sätt, och efter fyra minuter utan svar händer det av sig självt. Kommer nästa fråga innan den gamla är besvarad ersätts den gamla och räknas inte.
- **Framme:** resultatet visas på Framme-bilden.

**Varifrån frågorna kommer**

- 121 egna frågor i filen spel/lib/fragor.js: 92 om platser, mest längs vägarna till Åre och Båstad, och 29 om Sverige i allmänhet.
- Landskapets blomma, landskapets djur och vilket landskap ni åker igenom. Appen avgör landskapet med de närmaste orterna och hoppar över frågan nära en gräns.
- Automatiska frågor av fakta från Wikidata längs vägen: kända personer födda i orterna, årtal för byggnader, museer och historiska händelser, invånare, sjöars djup och bergs höjd. De hämtas när en resa har börjat och enheten har nät, och sparas med resan så att de fungerar utan nät. Statusraden i vuxenpanelen visar hur många frågor som finns. Wikidata skrivs av frivilliga och kan innehålla fel. Säger källan emot sig själv hoppas frågan över.

**Hur frågan väljs:** en plats som ligger från 8 km bakom till 40 km framför bilen, helst några kilometer fram, och nära vägen. Finns ingen sådan blir det en fråga om landskapet, resmålet eller Sverige. Platsskylten visas inte om den avslöjar svaret. Frågor som har ställts på tidigare resor på enheten kommer sist, så att till exempel hemresan får nya. Den listan är det enda som sparas mellan resorna. På flyg ställs bara frågor om Sverige och resmålet.

**Lägga till egna frågor:** kopiera en rad i spel/lib/fragor.js och ändra den. Ordningen är latitud, longitud, platsens namn, hur många kilometer från vägen frågan får ställas, frågan, fyra svar med det rätta först och en förklaring. Skriv null, null som position för en allmän fråga.

## Genomgång och tester (november 2026)

Hela appen och alla 31 spel gicks igenom efter buggar och möjliga effektiviseringar.

**Stresstest av spelen.** Varje spel kördes på båda nivåerna i liggande läge och på liten nivå i stående läge, med 100 slumpvisa tryck, svep och tangenttryck per körning (93 körningar, cirka 9 300 åtgärder). Inga fel uppstod. Efter stopp (som när man trycker ← Tillbaka till resan) fanns inga lyssnare, öppna ljud eller animationer kvar. De få fördröjningar som löser ut efter stopp är avsiktliga (ljudet tonas ut innan det stängs). I appen töms dessutom spelramen helt när ett spel stängs.

**Mörkt läge.** Om iPaden byter till mörkt läge (till exempel automatiskt på kvällen) får spelen mörka färger. Kontrollen mätte kontrasten för all text i alla spel i både ljust och mörkt läge och hittade text som inte gick att läsa: Prick till prick hade svarta prickar på mörkblått (brädet är nu alltid vitt), och gula eller vita rutor i Musik, Kontrollpanelen, Fiskdammen, Papperskorgen, Husdjuret, Koppla ihop, Bygg bilen, Färglägg och Pip hade ljus text. De har nu fast mörk text, och den valda låten i Musik har fast blå bakgrund. Efter rättningen fanns ingen text med för svag kontrast.

**Nätanrop med tidsgräns.** I bilen kan uppkopplingen se ut att finnas utan att något går igenom. Vägtjänsten har nu en tidsgräns på 15 sekunder, platssökningen 10 sekunder och kartbitarna 12 sekunder. Efter tidsgränsen behandlas det som att nätet saknas: knappen Hämta vägen blir klickbar igen med meddelandet om att kontakten saknas, och omräkning av rutten försöker igen efter en minut i stället för att hänga.

**Batteri.** Kartans linjer skickas bara till kartan när de har ändrats, och kartan ritas inte alls medan ett spel ligger över den (den ritas när spelet stängs). Labyrinten och Papperskorgen ritar bara när något rör sig; förut ritade de 60 bilder per sekund även när inget hände. Spel där något rör sig hela tiden (Masken, Fiskdammen, Helikoptern, Pip, Slangbellan, Murbrytaren, Kontrollpanelen och fläkten i Papperskorgen på stor nivå) ritar som förut. Genomgång i december 2026: alla 37 spel kördes automatiskt på båda nivåerna med slumpvisa tryck, drag och tangenter, utan fel. Inget spel lämnar animationer, timrar eller lyssnare kvar när det stängs, och minnet växer inte när spelen öppnas och stängs om och om igen. Med processorn nedskruvad till en sjättedel (ungefär som en äldre iPad) hade Brandkåren 29 långa ritpauser; nu ritas det som står still (fönster utan brand, trädet och brandbilens kaross) en gång per omgång, och pauserna är borta. Bilskrotens ritning på väggen ritas bara om när en del blir klar. I Bygg bilen ritas miniatyrerna inte längre om när man väljer något i samma flik; bara markeringen flyttas. Fiskdammens emojis ritas en gång per storlek och återanvänds. Överlägg och slutrutor har en reservfärg för äldre iPadOS (före 16.2) som saknar CSS-funktionen color-mix, så att de inte blir genomskinliga.

**Förminskad visning.** När en sida visas förminskad, till exempel när spellabbet visas inuti Claude-appen eller en ram skalas för att få plats, skiljer sig visad och verklig storlek. Fem spel räknade då fingrets läge fel, så att man bara nådde en del av bilden: i Bilskroten gick kranen bara halvvägs till höger vid halv storlek. Det gällde Bilskroten (kranen), Fiskdammen (kroken), Labyrinten (musen), Papperskorgen (svepet, kasten blev för svaga) och Tornet (ringarna). Nu räknas fingrets läge om med förhållandet mellan bildens verkliga och visade storlek, som de äldre spelen redan gjorde. Kontroll: alla fem ger samma resultat med sidan skalad till hälften som i normal storlek. Övriga spel räknar redan om eller använder bara svepets riktning.

## Andra genomgången (november 2026)

En ny genomgång gjordes efter att Bilskroten, Bygg din saga, röstväljaren och mycket nytt i Bygg bilen (tuta, dimljus, neon, ljusramp, sken från taklampor) hade lagts till.

**Kontroller utan fel.** Listorna i appen, spelvärden, service workern och spellabbet har alla 33 spel; inga lyssnare blir kvar efter stopp; inga klassnamn, prefix eller animationsnamn krockar mellan spelen. Stresstestet (alla 33 spel, båda nivåerna liggande och liten nivå stående, 100 slumpvisa åtgärder per körning, 99 körningar) gav inga fel och inget som fortsatte efter stopp. Ingen text i något spel hade för svag kontrast i ljust eller mörkt läge. Appen fungerade från start till mål.

**Bygg bilen ritar bara om när något ändras.** Varvräknaren, hastighetsmätaren och bränslemätaren byggdes om helt 60 gånger i sekunden, och när man körde byggdes hela världen (himmel, berg, väg, träd och ljus) om varje bildruta även när bilen stod still. Nu kommer de ihåg vad de senast visade och ritar bara om när visaren, siffran, växeln, lamporna, blinkersen, bränslet, bilens läge, natt, ljus, dimljus, neon eller taklampans blinkning ändras. Blinkers, backljus och motorns skakning skrivs också bara när de ändras. I verkstaden med motorn av gick omritningarna från cirka 240 på 2 sekunder till 0, och när bilen står still i körläget till ett par stycken. Allt fungerar som förut (körning, blinkers, ljus på natten, byte av delar).

**Spel som väntar ritar mindre.** Helikoptern (innan man startat), Murbrytaren (bollen på plattan och plattan stilla), Masken (innan man börjat), Slangbellan (bollen i slangbellan och inget rör sig) och Bilskroten (kranen står still) ritar nu var fjärde bildruta när de väntar, och Pip var annan när figuren står still (så att sniglarna rör sig mjukt). Spelens logik och fysik räknas som vanligt. Ritandet minskade till ungefär en fjärdedel (Pip hälften). Bilskrotens knapp Lyft/Släpp skrivs också bara om när texten ändras. Alla ändrade spel klarade stresstestet och spelades igenom.

Service workern har version hlk-app-v16, så att iPadarna hämtar de nya spelfilerna till användning utan nät.

**Appen.** En påhittad resa kördes från start till mål med vuxenlås (fel svar ger ny fråga, rätt svar öppnar), upplåsning av spel, öppna och stänga spel och framme, utan fel. Den riktiga kartan kan inte provas i testmiljön, eftersom kartservern inte nås därifrån. Kartans utseende i version 80 provades därför med påhittade kartdata i samma format.

## Spelbiblioteket och spellabbet

Spelen byggs som ett bibliotek av fristående spel. Alla 40 spel är inkopplade i huvudappen, där de låses upp längs resan (se Spel under resan), och de finns även i spellabbet, där alla kan provas direkt utan resa.

**Röst i hela appen.** Appen och alla spel som läser upp något använder en gemensam röstväljare, spel/lib/rost.js. Den väljer den bästa svenska rösten på enheten: först en röst märkt Premium, sedan Förbättrad, sist den vanliga (den enkla, komprimerade rösten bara om inget annat finns). En röst som väljs i Bygg din saga (🗣️ Röst) sparas i webbläsarens lagring (nyckeln hlk-rost) och gäller sedan överallt på den enheten: i alla spel, i spellabbet och när appen säger Nu finns ett nytt spel. Saknas filen använder spelen den första svenska rösten som förut. För den mest mänskliga rösten: ladda ned en röst märkt Förbättrad eller Premium på iPaden (se Bygg din saga) och starta om appen. Kontroll (med låtsasröster i testmiljön): utan val användes Premium-rösten i alla spel; efter att en annan röst valts i sagan användes den i Bilskroten, Klockan och appen; alla 33 spel startade utan fel på båda nivåerna med ljud på.

**Filer:**

| Fil | Innehåll |
| --- | --- |
| spellabb.html | Testsidan som listar och startar spelen |
| spellabb-fristaende.html | Spellabbet med alla spel inbakade i en enda fil, för snabb test. Skapas på nytt från spellabb.html och spelfilerna när ett spel ändras. |
| spel.html | Spelvärden: huvudappen visar ett spel i en ram med den här sidan, som laddar bara det spelets filer |
| spel/lib/rost.js | Gemensam röstväljare för appen och alla spel |
| spel/bilbingo.js | Bilbingo |
| spel/memory.js | Memory |
| spel/monster.js | Vad kommer sen? |
| spel/pussel.js | Pussel |
| spel/kurragomma.js | Kurragömma |
| spel/forstabokstaven.js | Första bokstaven |
| spel/slangbellan.js | Slangbellan |
| spel/lib/matter.min.js | Fysikbiblioteket Matter.js 0.20.0, som Slangbellan behöver. Laddas före spelet. Licensen ligger i spel/lib/matter-LICENSE.txt. |
| spel/lib/bil3d.js | Alla åtta bilarna i 3D för Bygg bilen, med 3D-biblioteket three.js inbyggt (cirka 0,8 MB). Laddas före spelet. Saknas filen används den tecknade bilen. Licensen ligger i spel/lib/three-LICENSE.txt. |
| spel/ballonger.js | Ballonger |
| spel/helikoptern.js | Helikoptern |
| spel/klapadockan.js | Klä på dockan |
| spel/rakna.js | Räkna |
| spel/parkera.js | Parkera (Parkera bilarna och Ut ur garaget) |
| spel/godis.js | Godisbyte |
| spel/farglagg.js | Färglägg |
| spel/prickar.js | Prick till prick |
| spel/musik.js | Musik (piano, trummor och gitarr) |
| spel/byggbilen.js | Bygg bilen |
| spel/koppla.js | Koppla ihop |
| spel/panelen.js | Kontrollpanelen |
| spel/masken.js | Masken |
| spel/murbrytaren.js | Murbrytaren |
| spel/husdjuret.js | Husdjuret |
| spel/hanoi.js | Tornet (Tornet i Hanoi) |
| spel/pip.js | Pip (plattformsspel) |
| spel/labyrint.js | Labyrinten |
| spel/hittafelen.js | Hitta felen |
| spel/fargminnet.js | Färgminnet |
| spel/tagbanan.js | Tågbanan |
| spel/fiskdammen.js | Fiskdammen |
| spel/klockan.js | Klockan |
| spel/papperskorgen.js | Papperskorgen (paper toss) i 3D; använder även spel/lib/bil3d.js |
| spel/bilskroten.js | Bilskroten |
| spel/saga.js | Bygg din saga |
| spel/brandkaren.js | Brandkåren |
| spel/pizzabagaren.js | Pizzabagaren |
| spel/dinosaurie.js | Dinosauriegrävningen |
| spel/skuggspelet.js | Skuggspelet |
| spel/kulbanan.js | Kulbanan |
| spel/telefonen.js | Mobiltelefonen |
| spel/lib/fragesport.js | Familjens frågesport (inte ett spel på hyllan) |
| spel/lib/fragor.js | Frågebanken: egna frågor, landskapens blommor och djur |
| spel/flygsim.js | Flygsimulatorn (använder även spel/lib/bil3d.js) |

spellabb.html ligger bredvid hur-langt-kvar.html, och spelen i undermappen spel. Spellabbet går att öppna direkt som fil i webbläsaren, utan server. Den fristående versionen kräver ingen mapp alls och är enklast att testa med. Den finns också publicerad som sida på claude.ai, [Spellabb – Hur långt är det kvar](https://claude.ai/artifact/1mTQ6xhbM57vBdVUmPa22y), som går att öppna direkt på datorn eller iPaden och uppdateras när spelen ändras.

**Gemensamt gränssnitt.** Varje spel är en egen fil som lägger till sig i en gemensam lista och anger:

- id, namn, symbol och en kort beskrivning för vuxna,
- en startfunktion som ritar spelet i en given yta och lämnar tillbaka en funktion för att avsluta det.

Startfunktionen får nivå (liten för cirka 4 år, stor för cirka 6 år), om ljud är på, en egen del av webbläsarens lagring och en funktion att anropa när spelet är klart. Huvudappen behöver därför inte veta något om hur ett spel fungerar inuti.

**Regler för alla spel:**

- Spelet ska gå att förstå utan att läsa; text är bara stöd för vuxna.
- Stora knappar, minst cirka 40 punkter.
- Inga förluster, ingen tidspress och inget som kan gå fel.
- Lugna rörelser, så att ingen blir åksjuk, och respekt för inställningen minska rörelse. Helikoptern är ett medvetet undantag, eftersom bilden rullar; se dess avsnitt.
- Kort att spela klart, men går att avsluta när som helst och sparar sitt läge, utom spel där en omgång tar under 1 minut.
- Fungerar utan nät.
- Fungerar i ljust och mörkt läge.

**Spellabbet** har reglage för nivå, ljud och skärmstorlek: iPad liggande eller stående, telefon liggande eller stående, eller hela fönstret. Den valda storleken skalas ned om fönstret är mindre, så proportionerna stämmer. Under spelet visas vald nivå och ljud, och när spelet anropar att det är klart. Rensa sparade spel tar bort alla spels sparade lägen. Nivå och ljud gäller nästa gång ett spel startas.

**Lägga till ett spel:** skapa en ny fil i mappen spel enligt gränssnittet och lägg till en rad med filen i spellabb.html. Spelet syns då i listan.

**Kontroll av utseende:** utöver att logiken testas körs spelen i en riktig webbläsare i liggande och stående iPad-storlek, och skärmbilder granskas innan ett spel lämnas över.

**Unika namn.** I spellabbet delar alla spel samma sida, så ett spels stilregler gäller även andra spels element med samma klassnamn. Varje spel har därför ett eget kort namn på sitt yttersta element och ett eget prefix på alla andra klasser och på stilblockets id (till exempel laby och laby- för Labyrinten, pip och pip- för Pip). Ett nytt spel måste få ett namn som inget annat spel använder, varken som prefix eller som vanligt klassnamn. Före varje publicering kontrolleras automatiskt att inget spels regler utan prefix träffar klassnamn som ett annat spel använder. Kontrollen infördes efter två krockar: Pip använde först samma prefix som Prick till prick, och Labyrinten hette först lb, samma namn som en lampa i blåljuset i Bygg bilen, som då sträcktes ut över hela bilden. I huvudappen körs varje spel i en egen ram och kan inte krocka.

## Spel: Bilbingo

Barnen tittar ut genom fönstret och trycker på bilderna av det de ser. En hel rad ger bingo, och hela brickan avslutar spelet. Spelet ger en paus från skärmen, eftersom blicken är ute.

**Nivåer:**

| Nivå | Bricka | Innehåll |
| --- | --- | --- |
| Liten, cirka 4 år | 3 × 3, 9 rutor | Bara vanliga saker |
| Stor, cirka 6 år | 4 × 4, 16 rutor | 10 vanliga och 6 ovanliga saker |

**Saker att leta efter.** Vanliga: ko, häst, får, hund, fågel, lastbil, buss, traktor, röd bil, blå bil, cykel, motorcykel, tåg, bro, hus, gran, flagga, trafikljus, bensinmack och båt. Ovanliga: polisbil, ambulans, brandbil, älg, rådjur, flygplan, kyrka, slott, byggkran, stoppskylt, regnbåge och husbil. Varje ny bricka slumpas fram ur listorna.

Bilderna är emojier, utom flaggan, som ritas av spelet som en svensk flagga på flaggstång. Flaggemojier visas nämligen som bokstäverna SE på bland annat Windows. Även brickor som sparades med den gamla flaggemojin visar den ritade flaggan.

**Så fungerar en ruta.** Varje ruta visar en stor bild och namnet i mindre text. Ett tryck markerar rutan gul med en bock; med ljud på hörs en kort ton och namnet läses upp med svensk röst. Ett nytt tryck tar bort markeringen, om barnet tryckte fel.

**Bingo.** När en rad, kolumn eller diagonal är hel får dess rutor en tjock kant, och skärmen visar Bingo! med tre stjärnor i cirka 3 sekunder, eller tills någon trycker. Tas en markering bort räknas raden inte längre. Varje ny rad firas för sig.

**Hela brickan.** När alla rutor är markerade visas Hela brickan! med en knapp för ny bricka, och spelet anropar att det är klart. Brickan går inte att ändra därefter.

**Ny bricka** uppe till höger kräver två tryck inom 3 sekunder, så att ingen råkar börja om.

**Sparat läge.** Brickan sparas efter varje tryck, en för varje nivå, och finns kvar när spelet startas igen.

**Ljud:** tonerna skapas i spelet och namnen läses upp av enhetens talsyntes. Båda fungerar utan nät, om enheten har en svensk röst installerad.

## Spel: Memory

Korten ligger med baksidan upp, och barnen vänder två i taget för att hitta par. Det går att spela själv eller två och två på samma iPad. Ingen vinner eller förlorar.

**Nivåer:**

| Nivå | Kort | Par |
| --- | --- | --- |
| Liten, cirka 4 år | 6 | 3 |
| Stor, cirka 6 år | 12 | 6 |

Bilderna är djur och slumpas fram för varje nytt spel ur 20 djur: hund, katt, kanin, räv, björn, panda, groda, apa, gris, ko, lejon, tiger, höna, pingvin, sköldpadda, bläckfisk, fjäril, bi, uggla och häst. Korten placeras i det antal kolumner som ger störst kort på skärmen.

**Start.** Ett nytt spel börjar med frågan hur många som spelar: Själv, med en dinosaurie, eller Två och två, med en dinosaurie och en enhörning.

**Vända kort.** Ett tryck vänder kortet, med en kort ton om ljud är på.

- **Par:** korten stannar uppvända med gul kant, en glad ton hörs och djurets namn läses upp. Samma spelare fortsätter.
- **Inte par:** korten vänds tillbaka efter cirka 1,3 sekunder. Under tiden går inga andra kort att vända. Spelar två går turen över.

**Två och två.** Uppe visas båda spelarnas symboler med antal hittade par. Den som har turen är tydligare, större och har gul kant. Varje hittat par får en liten symbol för vem som hittade det.

**Alla par.** När alla par är hittade visas Alla par! och, vid två spelare, hur många par var och en hittade, utan att någon utses till vinnare. Spelet anropar att det är klart, och Nytt spel går tillbaka till frågan om antal spelare.

**Nytt spel** uppe till höger kräver två tryck inom 3 sekunder under ett pågående spel.

**Sparat läge.** Spelet sparas efter varje vändning som avslutas, ett för varje nivå. Kort som var uppvända utan att vara par vänds tillbaka när spelet startas igen.

## Spel: Vad kommer sen?

Ett mönster av bilder visas på en rad, och den sista platsen är ett frågetecken. Barnet väljer vad som kommer härnäst bland några svarsknappar. En omgång är 5 mönster.

**Nivåer:**

| Nivå | Mönstertyper | Svarsknappar |
| --- | --- | --- |
| Liten, cirka 4 år | AB (oftast), ABB, AAB | 3 |
| Stor, cirka 6 år | ABC, AABB, ABB, AAB, AABC | 4 |

Bokstäverna står för olika bilder; AAB betyder till exempel hund, hund, katt, hund, hund, katt.

**Bilderna** tas ur en grupp per mönster: djur, frukt, fordon, färgade cirklar eller sol, måne och natur. Varje grupp har 6 bilder.

**Hur ett mönster byggs.** Raden visar minst 6 bilder och minst två hela varv av mönstret, så att det går att se, och högst 9 bilder. Frågetecknet hamnar på varierande plats i varvet. Svarsknapparna är rätt svar, de andra bilderna i mönstret och vid behov fler bilder ur samma grupp, i slumpad ordning.

**Rätt svar:** frågetecknet fylls med bilden, rätt knapp får gul kant, en glad ton hörs och bildens namn läses upp. Efter cirka 1,4 sekunder kommer nästa mönster.

**Fel svar:** knappen vickar lite, tonar bort och går inte att välja igen, med en svag, låg ton. Inget annat händer, och barnet kan försöka igen tills rätt svar är hittat.

**Framsteg:** 5 prickar uppe fylls i allteftersom mönstren löses. Efter 5 mönster visas Bra jobbat! med stjärnor, spelet anropar att det är klart och Spela igen startar en ny omgång.

**Nytt spel** kräver två tryck inom 3 sekunder under en pågående omgång.

**Sparat läge.** Omgången sparas efter varje val, en för varje nivå, inklusive vilka fel svar som redan har tonats bort. Stängdes spelet precis efter ett rätt svar fortsätter det med nästa mönster.

## Spel: Pussel

En bild är delad i fyrkantiga bitar som barnet lägger på rätt plats på en bräda. Bitarna går bara att lägga på rätt plats, så inget kan bli fel.

**Nivåer:**

| Nivå | Bitar | Hjälpbild |
| --- | --- | --- |
| Liten, cirka 4 år | 4 (2 × 2) | Hela bilden syns svagt på brädan |
| Stor, cirka 6 år | 9 (3 × 3) | Ingen, bara rutor |

**Bilderna** ritas av spelet självt, med enkla former och bildsymboler, så inga bildfiler behövs: Bilen, Huset, Båten, Kon, Natten och Tåget. Ett nytt pussel börjar på en slumpad bild, och Nästa pussel tar nästa bild i tur och ordning.

**Brädan och bitarna.** I liggande läge ligger brädan till vänster och de lösa bitarna till höger; i stående läge brädan överst och bitarna under. De lösa bitarna ligger i slumpad ordning och är så stora som får plats, högst lika stora som platserna på brädan.

**Lägga en bit** går på två sätt:

- **Dra:** bitarna följer fingret i full storlek. Släpps biten nära sin rätta plats, inom knappt halva rutans storlek från mitten, fastnar den där. Annars glider den tillbaka bland de lösa bitarna.
- **Trycka:** ett tryck på en bit markerar den med gul ram, och ett tryck på rätt plats på brädan lägger den där. Trycker man på fel plats vickar biten lite. Ett nytt tryck på samma bit tar bort markeringen.

**Klart.** När sista biten ligger på plats hörs en fanfar, bildens namn läses upp och efter en halv sekund visas Pusslet är klart! ovanpå den färdiga bilden, som syns igenom. Spelet anropar att det är klart, och Nästa pussel startar nästa bild.

**Nytt pussel** kräver två tryck inom 3 sekunder under ett pågående pussel.

**Sparat läge.** Pusslet sparas efter varje lagd bit, ett för varje nivå, med bild, vilka bitar som ligger på plats och ordningen på de lösa bitarna.

## Spel: Kurragömma

En lugn variant av whack-a-mole. Djur gömmer sig bakom buskar med bär, trästubbar, stenar och blomkrukor på en äng med sol, moln, kullar och blommor. Först sticker öronen fram en stund (0,8 sekunder på liten nivå, 0,55 på stor) med ett litet pip, så att barnet hinner titta åt rätt håll, och sedan tittar hela djuret upp. Barnet trycker för att hitta det, både när öronen syns och när djuret är uppe. Djuren är ritade, blinkar, och när man hittar dem blir munnen till ett stort leende och de fnissar (vickar) en stund; ett litet dammoln stiger när de dyker ned. Rösten säger vad djuret heter (Hamstern!, Igelkotten! …). Ingen slår på något, och den som inte hinner trycka gör inget fel: djuret kryper bara ned igen.

**Nivåer:**

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Hål | 6 (3 × 2) | 9 (3 × 3) |
| Djur per omgång | 15 | 20 |
| Nytt djur ungefär var | 1,7 sekund | 1,15 sekund |
| Djuret stannar uppe | 2,8 sekunder | 2 sekunder |
| Djur uppe samtidigt | Högst 1 | Högst 2 |

Tiden mellan djuren varierar slumpmässigt mellan 80 och 120 procent av värdet i tabellen. Djuren väljs bland hamster, mus, kanin, igelkott, ekorre och groda, och dyker upp bakom ett slumpat ledigt gömställe. Ovanliga djur: ungefär varannan omgång kommer ett ovanligt djur någon gång mitt i omgången, räv, uggla eller enhörning. Det glittrar med ett gult sken, piper med en glittrig slinga, stannar uppe knappt 1 sekund längre, och rösten säger Wow! Du hittade räven! Djuralbumet: knappen 📖 Djuren (uppe och på slutskärmen) visar alla nio djuren och hur många gånger vart och ett har hittats. Djur man inte har hittat än syns som en grå skugga med ???, och de ovanliga har guldkant. Albumet sparas på enheten (samma album på båda nivåerna, ett eget på varje iPad) och finns kvar under resan. Slutskärmen visar Nytt i albumet: med de djur som hittades för första gången, och rösten läser upp dem.

**Start.** Spelet börjar med en stor startknapp, så att det inte drar igång innan barnet är redo.

**Hitta ett djur:** ett tryck på ett djur som är uppe ger en stjärna som flyger upp, en glad ton i lite olika höjd och en stjärna till i räknaren uppe till höger. Djuret blir glatt en kort stund och kryper sedan ned. Tryck på tomma gömställen gör ingenting. Spelet ritades om i december 2026 (förut: emojidjur i bruna hål).

**Slut.** När alla djur i omgången har varit uppe visas Bra jobbat! med antal hittade djur, spelet anropar att det är klart och Spela igen startar en ny omgång.

**Paus.** Låses iPaden eller lämnas appen pausas omgången, och djuren som var uppe kryper ned. Den fortsätter när man kommer tillbaka.

**Inget sparat läge.** En omgång tar under 1 minut, så den sparas inte; bara albumet sparas. Det är ett medvetet undantag från regeln att spelen sparar sitt läge.

## Spel: Första bokstaven

Tre bilder visas på saker som börjar på samma bokstav, med ordet under. Första bokstaven är bortplockad och ersatt av en tom ruta, till exempel \_OLL, \_OK och \_AJS. Barnet väljer rätt bokstav bland stora knappar. En omgång är 5 bokstäver, och samma bokstav kommer inte två gånger i en omgång.

**Nivåer:**

| Nivå | Bokstäver | Knappar | Felalternativ |
| --- | --- | --- | --- |
| Liten, cirka 4 år | A, B, F, G, H, K, L, M, O, P, S och T | 2 | En annan av samma vanliga bokstäver |
| Stor, cirka 6 år | Alla som finns i ordlistan, även Ä och Ö | 4 | I första hand bokstäver som liknar den rätta i form eller ljud, som B, D och P eller M och N |

**Orden** skrivs med versaler. Varje bokstav har 3–8 ord med en bild som barn känner igen, och tre av dem slumpas fram. Bokstäver som saknar tre bra bildord är inte med: Q, W, X, Y, Z och Å.

**Höra ordet:** ett tryck på en bild läser upp ordet, så att barnet kan lyssna efter första ljudet.

**Rätt svar:** rutorna i alla tre ord fylls med bokstaven, knappen får gul kant, en glad ton hörs och bokstaven och de tre orden läses upp med en kort paus mellan varje ord. Nästa bokstav kommer 1,2 sekunder efter att uppläsningen är klar. Med ljud av, eller om enheten inte kan läsa upp, kommer nästa bokstav efter cirka 3 sekunder. Spelet väntar aldrig längre än 12 sekunder, ifall uppläsningen fastnar.

**Fel svar:** knappen vickar lite, tonar bort och går inte att välja igen, med en svag, låg ton. Barnet kan försöka igen tills rätt bokstav är hittad.

**Framsteg och slut:** 5 prickar uppe fylls i allteftersom. Efter 5 bokstäver visas Bra jobbat!, spelet anropar att det är klart och Spela igen startar en ny omgång.

**Nytt spel** kräver två tryck inom 3 sekunder under en pågående omgång.

**Sparat läge.** Omgången sparas efter varje val, en för varje nivå, inklusive vilka fel svar som redan har tonats bort.

## Spel: Slangbellan

En egen variant av slangbellespel. Barnet drar en boll bakåt i en slangbella och släpper, och bollen flyger mot ett torn av träklossar. Målet är att få loss alla stjärnor och, på bana 13–24, befria djuren i burarna. Det finns obegränsat antal skott, så det går inte att misslyckas. Kameran står still och hela banan syns hela tiden, så att ingen blir åksjuk. Figurerna är egna: en röd boll med glatt ansikte, block och stjärnor, i sex olika miljöer.

**Banor.** Spelet har 24 banor, fyra per miljö. Bana 1–12 har tre stjärnor var och beskrivs i tabellen. Bana 13–24 har nya material, bollar och saker och tre eller fyra mål var. Varje miljö slutar med en stor slutbana (👑): 13 Glashuset och 14 👑 Väderkvarnen på ängen, 15 Studsmattan och 16 👑 Piratskeppet på stranden, 17 Dynamitgruvan och 18 👑 Stora pyramiden i öknen, 19 Ballongerna och 20 👑 Trädkojan i skogen, 21 Halkbanan och 22 👑 Snöborgen i vintern, 23 Vindtunneln och 24 👑 Klossdraken på natten.

| Bana | Namn | Upplägg |
| --- | --- | --- |
| 1 | Tornet | Ett torn av två pelare, en planka, två lådor och en planka till, med en stjärna högst upp och en på marken mellan pelarna. En tredje stjärna står på en egen stolpe till höger. |
| 2 | Två torn | Ett lågt bord med en stjärna och ett högre torn av tre lådor med en stjärna överst. Den tredje stjärnan ligger på marken bakom tornet. |
| 3 | Höga tornet | Ett torn i tre våningar med en stjärna högst upp, en i mitten och en på marken under. |
| 4 | Muren | En mur av tre lådor med en stjärna överst skyddar ett bord med två stjärnor bakom sig. |
| 5 | Hyllan | En hylla av sten på en stenstolpe bär ett litet torn med två stjärnor. Under hyllan ligger en stjärna på marken, och en stapel lådor står framför. Kräver minst två skott: ett högt upp på hyllan och ett lågt. |
| 6 | Pyramiden | En pyramid av tio lådor med en stjärna högst upp, en stjärna på marken bakom och en högst upp på en smal stolpe längst till höger. |
| 7 | Borgen | Två murar av lådor med ett tak emellan. En stjärna på vänstra muren, en på taket mellan två lådor och en skyddad på marken inne i borgen. |
| 8 | Stenhyllan | En hög stenhylla på en stenstolpe med ett litet torn och en stjärna på, ett lådtorn till höger med en stjärna överst och en stjärna gömd på marken under hyllan. Kräver minst två skott. |
| 9 | Gungbrädan | En lång planka balanserar på en liten sten, med en låda och en stjärna i varje ände. En tredje stjärna ligger på marken bakom en stolpe. |
| 10 | Två hyllor | Två stenhyllor på stenstolpar, en låg och en hög. På den låga hyllan står en stjärna under ett litet tak, på den höga en låda med en stjärna. Den tredje stjärnan ligger på marken framför hyllorna. Kräver två skott. (Rättad i december 2026: förut gick två av stjärnorna inte att nå.) |
| 11 | Slottet | Ett slott i två våningar mellan två torn av lådor, med en stjärna på varje våning: på marken, på första våningen och högst upp. |
| 12 | Bakom muren | En hög stenmur står framför ett litet bord med två stjärnor, och en tredje stjärna ligger längre bort. Bollen måste skjutas i en hög båge över muren. |

**Välja bana.** Den blå knappen 🗺️ uppe visar banans nummer och namn och öppnar en karta med de sex miljöerna och fyra banor i varje. Klara banor är gula, slutbanorna har en krona, och på stor nivå syns medaljen. Alla banor går att välja från början. När en bana är klar leder Nästa bana till nästa, och efter bana 24 börjar man om från bana 1.

**Sten.** Sten sitter fast och påverkas inte av bollen. Övriga block rör sig. Hur stenen och de rörliga blocken ser ut beror på temat (se Teman).

**Teman.** Banorna ligger två och två i sex miljöer. Bana 13–24 följer samma ordning. På bana 1–12 ändrar temat bara utseendet; på bana 13–24 har materialen egna egenskaper (se Material och saker). Temats namn står uppe till vänster i bilden och läses upp i banknapparnas beskrivning.

| Banor | Tema | Miljö | Rörliga block | Sten |
| --- | --- | --- | --- | --- |
| 1–2 | Ängen | Blå himmel med sol och moln, gröna kullar, lövträd och blommor i gräset | Ljust trä | Grå sten |
| 3–4 | Stranden | Hav med vågor och en segelbåt, palmer och sandstrand med snäckor | Drivved | Våt klippa |
| 5–6 | Öknen | Varm orange himmel, stor sol, sanddyner, pyramider långt bort och kaktusar | Sandsten i lager | Röd klippa |
| 7–8 | Skogen | Kvällshimmel, lila berg, granskog i två lager och flugsvampar | Mörkt trä | Mossig sten |
| 9–10 | Vintern | Snöiga berg, snötäckta granar, snöflingor och snö på marken | Genomskinlig is | Snötäckt sten |
| 11–12 | Natten | Stjärnhimmel, fullmåne och ett slott i silhuett med tända fönster | Trä, och stjärnorna lyser | Tegel |

**Grafik.** Slangbellan ritas i samma stil som Bygg bilen och Bilskroten. Trä har ådring och spikar, och nästan kvadratiska träblock är lådor med ram och kryss. Is är genomskinlig med reflexer och sprickor, och sten har egen struktur per tema. Stjärnorna är blanka guldstjärnor med kontur och glans, och när en stjärna lossnar snurrar den uppåt med gnistor. Bollen är blank med glatt ansikte, och glansfläcken står still när bollen rullar. Slangbellan är en träklyka med ådring, gummiband och en läderlapp bakom bollen. Block, boll och slangbella har skugga på marken. Bakgrunden ritas en gång per tema och skärmstorlek och varje block en gång per storlek och tema, så att varje bild bara lägger ut färdiga bilder. Ritstilen och temana kom till i december 2026. Kontroll: alla tolv banor visades utan fel, ett skott på bana 11 rev tornet som vanligt, och lösningsprovet gav samma resultat som förut för bana 1, 5 och 11.

**Nivåer:**

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Bollens storlek | Större | Mindre |
| Siktlinje | Lång, visar nästan hela banan | Kort, bara början |

Banorna är desamma på båda nivåerna.

**Sikta och skjuta.** Barnet trycker på eller nära bollen, drar bakåt och släpper. Ju längre drag, desto hårdare skott, upp till en gräns. Ett mycket kort drag räknas inte som skott. Medan man drar visas vita prickar där bollen kommer att flyga, räknade med samma fysik som spelet. Innan första skottet visar en hand var man ska dra.

**Stjärnorna.** En stjärna är loss när bollen träffar den eller när den har flyttats en bit, till exempel för att tornet rasar. Den flyger då upp och försvinner med en glad ton, och räknaren uppe fylls i.

**Ny boll.** När bollen har stannat, lämnat banan eller flugit i 9 sekunder läggs en ny boll i slangbellan. Klossarna ligger kvar där de hamnade. Efter skottet syns ett spår av prickar i luften, en ring där bollen träffade och en streckad cirkel där man släppte, så att man kan justera siktet till nästa skott.

**Bollar.** Uppe till vänster väljer barnet boll. Nya bollar låses upp efter antal klara banor. På bana 13–24 finns bollarna som passar banan alltid med, även om de inte är upplåsta.

| Boll | Låses upp efter | Egenskap |
| --- | --- | --- |
| Bollen | Finns från början | Vanlig röd boll |
| Järnkulan | 2 banor | Tung, krossar trä och glas lättare och påverkas mindre av vind |
| Studsbollen | 4 banor | Studsar högt |
| Trippelbollen | 6 banor | Ett tryck i luften delar den i tre. På liten nivå delar den sig själv om man inte trycker |
| Bombbollen | 8 banor | Smäller när man trycker, eller strax efter att den har träffat något |

**Material och saker (bana 13–24).** Glas spricker lätt. Trä med sprickor knäcks av hårda träffar. Is är hal. TNT-lådor smäller och kan starta varandra. Studsmattan kastar upp bollen. Tunnor rullar. Ballonger håller uppe en bur, en stjärna eller en låda, som faller när ballongen spricker. Fläkten blåser bollen åt sidan eller uppåt, och siktlinjen visar hur. Väderkvarnens vingar snurrar och slår undan bollen. Inget går sönder före första skottet.

**Djuren.** I burarna sitter ett djur per miljö: kanin, krabba, ödla, ekorre, pingvin eller uggla. Buren öppnas när bollen träffar den, när den faller eller flyttas en bit eller av en smäll. Djuret hoppar ut, skuttar fram och jublar.

**Klart.** När alla mål på en bana är klara visas slutskärmen och spelet anropar att det är klart. Där finns En gång till, Välj bana och Nästa bana (eller Till bana 1 efter sista banan), och en ny boll visas om en låstes upp. På stor nivå får man medalj efter antal skott: guld för högst 2–4 skott beroende på bana, silver för upp till två skott fler och annars brons. Bästa medaljen sparas; är alla banor klara står det Alla banor klara!. Börja om uppe till höger bygger upp samma bana på nytt och kräver två tryck inom 3 sekunder.

**Paus och sparat läge.** Låses iPaden pausas spelet. Vilken bana man är på, vilka banor som är klara och medaljerna sparas under resan, en gång per nivå. Själva banan, med klossarnas läge, sparas inte, eftersom den går snabbt att spela om; precis som Kurragömma är det ett undantag från regeln om sparat läge.

**Fysiken** sköts av Matter.js: tyngdkraft, friktion, studs och att klossar välter och rasar. Stillastående klossar vilar tills något stöter till dem, så att tornet står stadigt innan det träffas.

**Kontroll av banorna.** Varje bana provas med samma fysik som spelet, på båda nivåerna. Först körs banan i 8 sekunder utan skott, och ingen stjärna får röra sig: tornet ska stå stadigt av sig självt. Sedan provas 70 olika skott, med vinklar från 5 till 70 grader och dragstyrka från 60 till 100 procent, och det bästa skottet väljs i tur och ordning tills alla stjärnor är loss. Alla 8 banor går att klara: bana 1–4 och 7 med ett skott, bana 6 med ett skott på liten nivå och två på stor, och bana 5 och 8 med två. De fyra banorna som lades till i december 2026 kontrollerades på samma sätt (även här står allt still i 5 sekunder utan skott): Gungbrädan och Slottet går att klara med ett skott på båda nivåerna, och Bakom muren med ett på liten nivå och två på stor. Bana 13–24 och den rättade bana 10 är provade på samma sätt med alla bollar som finns på banan, på båda nivåerna: alla går att klara med ett till tre skott.

## Spel: Ballonger

Ballonger i olika färger stiger sakta och vajar lätt mot en himmel. Barnet trycker på dem för att poppa dem. Ballonger som inte poppas flyger bara iväg upptill, utan att något händer.

**Nivåer:**

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Ballonger per omgång | 20 | 26 |
| Tid från botten till topp | 9–11 sekunder | 6,5–8 sekunder |
| Ny ballong ungefär var | 1,3 sekund | 0,95 sekund |
| Ballonger i luften samtidigt | Högst 3 | Högst 5 |
| Vilka ger stjärna | Alla | Bara den färg som gäller |

Tiden mellan ballongerna varierar slumpmässigt mellan 80 och 120 procent av värdet i tabellen. Färgerna är röd, blå, gul, grön, lila och orange, och ballongerna ritas av spelet.

**Liten nivå: färger.** Varje poppad ballong ger en stjärna, och färgens namn läses upp, till exempel Röd!, så att fyraåringen övar färger.

**Stor nivå: rätt färg.** Uppe visas vilken färg som gäller, med en ballong och färgens namn, och spelet säger till exempel Poppa de blå!. Ungefär hälften av ballongerna har den färgen. Färgen byts efter var sjunde ballong, med en kort markering och uppläsning. Ballonger i andra färger går också att poppa, men ger ingen stjärna; det är inget fel och inget som straffar.

**Poppa:** ett tryck på en ballong ger ett mjukt pop-ljud och små bitar i ballongens färg som sprids ut. Ger den en stjärna flyger en stjärna upp, en ton hörs och räknaren uppe till höger ökar.

**Start och slut.** Spelet börjar med en stor startknapp. När alla ballonger i omgången har poppats eller flugit iväg visas Bra jobbat! med antal stjärnor, spelet anropar att det är klart och Spela igen startar en ny omgång.

**Paus och sparat läge.** Låses iPaden pausas omgången. En omgång tar under 1 minut och sparas inte, som Kurragömma.

## Spel: Helikoptern

Ett flygspel inspirerat av Tiny Wings, med en helikopter. Barnet håller inne för att stiga och släpper för att sjunka, hämtar djur som behöver hjälp, släpper paket med fallskärm, plockar stjärnor och landar på en helikopterplatta efter cirka 1 minut. Spelet byggdes om i december 2026 (version 63).

**Åksjuka.** Det här är det enda spelet där bilden rör sig hela tiden, och sådana spel gör lättare barn åksjuka i bil. Därför:

- rullar bilden bara i sidled och i jämn fart; himlen och marken flyttar sig aldrig upp och ned och inget skakar,
- rör sig moln och avlägsna kullar långsammare än marken, men lugnt,
- är en tur kort, cirka 1 minut.

Prova själv hur det känns i bilen innan barnen spelar länge.

**Nivåer:**

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Fart framåt | Lugnare | Cirka 35 % snabbare |
| Hur snabbt helikoptern stiger och sjunker | Mjukt | Lite kvickare |
| Stjärnor | Rader och små vågor, glest | Även höga bågar och dalar, tätare |
| Uppdrag per tur | 3 djur, 2 paket, 2 ringar | 4 djur, 3 paket, 2 ringar |
| Marginaler | Lång repstege, stor matta och paketet dras lite mot mattan | Kortare repstege, mindre matta och mindre ringar |

**Hämta djur.** Ett djur vinkar och ropar Hjälp!, till exempel på ett tak eller en ö. Repstegen fälls ut av sig själv i närheten. Flyg lågt över djuret, så klättrar det upp och åker med i fönstret. Varje djur ger 3 stjärnor. Ett missat djur dyker upp igen längre fram på turen.

**Paket.** När en röd och vit matta närmar sig visas knappen 📦 Släpp! nere till höger. En prickad båge med en ring visar var paketet landar. Paketet faller med fallskärm, och en träff ger 3 stjärnor. Missar man får man försöka igen. Man kan hålla inne med ett finger för att stiga och trycka på Släpp! med ett annat.

**Saker i luften.** Flyger man genom en guldring blir det en regnbåge och 5 stjärnor. Under regnmolnet växer det blommor. Luftballonger, gäss, drakar och flygplan med banderoll passerar i bakgrunden och går inte att krocka med.

**Landskap och tider.** Varje tur går genom två av fyra landskap: landet, stan, havet och skogen. Turerna växlar mellan dag, kväll, natt och morgon. På natten lyser helikopterns strålkastare och fönstren i husen.

**Bygg helikoptern.** Stjärnorna sparas mellan turerna och räcker till saker i verkstaden, som öppnas från start- och slutrutan:

- färger, 10 stjärnor styck (gul är gratis),
- mönster: Ränder och Prickar 15, Flammor, Stjärnor och Blommor 25,
- delar: Stor strålkastare och Ballonger 20, Pontoner, Hajmun och Propeller på nosen 30, Dubbelrotor 50.

Delarna ändrar bara utseendet, inte hur helikoptern flyger.

**Styrning.** Håll fingret var som helst på spelytan för att stiga, släpp för att sjunka. På en dator fungerar mellanslag för att stiga och Enter för att släppa paket. Helikoptern lutar lite åt det håll den rör sig, och rotorn snurrar.

**Inga krascher.** Nuddar helikoptern backen studsar den mjukt upp med ett lågt ljud. Högst upp tar himlen stopp. Det finns inget sätt att förlora.

**Stjärnor.** Stjärnorna ligger i grupper om fem, i rader, vågor, bågar eller dalar, och slumpas fram för varje tur. Helikoptern plockar en stjärna när den kommer nära, med en ton och en stjärna som flyger upp.

**Framsteg.** Uppe visas en linje där en liten helikopter rör sig mot en målflagga, som i huvudappen.

**Landning och slut.** Vid målet glider helikoptern av sig själv ned och landar på plattan vid hangaren, och djuren hoppar av. Man kommer alltid fram, även utan att styra. Sedan visas Framme! med antal stjärnor, djur och paket, spelet anropar att det är klart och Flyg igen startar en ny tur med nya stjärnor.

**Paus och sparat läge.** Låses iPaden pausas turen. En påbörjad tur sparas inte, men stjärnorna, det man har köpt och helikopterns utseende sparas.

## Spel: Klä på dockan

Ett skapande spel utan mål: barnet klär en figur i kläder från olika yrken och teman och blandar fritt. Inget kan bli fel. Dockan och alla kläder är 3D-modeller som beskrivs i kod, utan bildfiler. Dockan andas, blinkar, tittar mot fingret och går att snurra genom att dra. Ett tryck på dockan får den att hoppa, vinka eller snurra.

**Plagg och teman.** Det finns fem sorters plagg och sex teman, med ett plagg av varje sort per tema:

| Tema | Hatt | Tröja | Byxor | Skor | Sak |
| --- | --- | --- | --- | --- | --- |
| Polis | Polismössa | Polisskjorta | Polisbyxor | Svarta skor | Radio |
| Brandman | Brandhjälm | Brandjacka | Brandbyxor | Stövlar | Brandsläckare |
| Ballerina | Diadem | Balettdräkt | Tutu | Balettskor | Ros |
| Pirat | Piratskepa | Randig tröja | Piratbyxor | Piratstövlar | Kikare |
| Astronaut | Rymdhjälm | Rymddräkt | Rymdbyxor | Rymdkängor | Flagga |
| Kock | Kockmössa | Kockrock | Rutiga byxor | Träskor | Stekpanna |
| Dinosaurie 🦖 | Dinoluva (taggar, ögon och tänder) | Dinodräkt (ljus mage) | Dinobyxor (prickar) | Dinofötter (klor) | Dinosvans (taggar) |
| Snickare 🔨 | Bygghjälm | Rutig skjorta | Snickarbyxor (knäskydd, tumstock) | Arbetskängor | Hammare |
| Doktor 🩺 | Pannspegel | Läkarrock (stetoskop, pennor) | Gröna byxor | Vita skor | Läkarväska |
| Superhjälte 🦸 | Ögonmask | Superdräkt (mantel, blixt, handskar) | Superbyxor (bälte) | Superstövlar | Sköld |
| Trollkarl 🧙 | Trollkarlshatt (stjärnor) | Stjärnmantel (måne) | Lång kjortel | Spetsiga skor | Trollstav (gnistrar) |
| Fotbollsspelare ⚽ | Keps | Fotbollströja (nummer 10) | Shorts | Fotbollsskor (strumpor och dobbar) | Fotboll |

De sex sista temana lades till senare, så det finns nu 12 teman med 60 plagg och saker. Temaknapparna (hela dräkter) går över två rader. Superhjältens mantel och handskar och trollkarlens långa kjortel ritas som en del av tröjan respektive byxorna, så de följer med när man blandar plagg.

**Klä på.** Flikarna Hattar, Tröjor, Byxor, Skor och Saker visar plaggen som bilder. Ett tryck tar på plagget, som får gul ram, och med ljud på läses namnet upp. Ett tryck till på samma plagg tar av det. Ett nytt plagg av samma sort byter ut det gamla. Det går också att dra plagget till dockan: scenen får en gul ram när man kan släppa. I liggande läge drar man åt sidan, i stående läge uppåt; i den andra riktningen bläddrar man i listan. Mantlar, kjolar och långt hår rör sig när dockan rör sig.

**Figuren.** Fliken Figur har 4 hudfärger, 4 hårfärger (brunt, ljust, svart och rött) och 3 frisyrer (kort, långt och lockigt), så att barnen kan göra en figur som liknar dem själva. Utan kläder har dockan linne och prickiga shorts.

**Hela dräkter.** En rad med en knapp per tema klär på alla fem plagg från det temat på en gång, och temats namn läses upp. Blanda väljer ett slumpat plagg av varje sort från olika teman, och ibland inget. Ta av allt tar av alla plagg.

**Klar!** uppe till höger förstorar scenen, låter dockan spela sin roll i ungefär 10 sekunder och anropar att spelet är klart. Efteråt finns knapparna Klä om och En gång till.

**Rollerna.** Med minst fyra plagg från samma tema, eller plagg från bara ett tema, spelas temats roll:

| Tema | Det här händer |
| --- | --- |
| Polis | Stoppar en bil så att en ankfamilj kan gå över gatan |
| Brandman | Åker nerför stången och släcker en eld |
| Ballerina | Piruetter och ett språng medan blomblad faller |
| Pirat | Spanar i kikaren och hittar en skattkista |
| Astronaut | Hoppar på månen och möter en rymdvarelse |
| Kock | Kastar pannkaka, som till slut landar på huvudet |
| Dinosaurie | Stampar, vrålar och får sällskap av tre dinosaurieungar |
| Snickare | Spikar ihop en fågelholk som en fågel flyttar in i |
| Doktor | Lyssnar på en nalle, som får plåster och blir frisk |
| Superhjälte | Flyger över staden och landar |
| Trollkarl | Trollar fram en kanin, som sedan blir tre |
| Fotbollsspelare | Jonglerar och skjuter i mål |

Blandade kläder ger discodans, och rösten säger till exempel En pirat i tutu! Utan kläder huttrar dockan och säger Hoppsan! Var är kläderna? Rollens sak, till exempel brandsläckaren, dyker upp i handen även om barnet inte har valt den.

**Platser.** Fliken Platser har 13 platser: Rummet, Gatan, Brandstationen, Scenen, Piratskeppet, Månen, Köket, Djungeln, Bygget, Mottagningen, Staden, Trollskogen och Fotbollsplanen. Väljer barnet ingen plats följer den med kläderna när minst tre plagg kommer från samma tema. Alla roller går att spela på alla platser, så brandmannen kan släcka en eld på månen. En hel dräkt byter alltid till dräktens egen plats.

**Prestanda.** Skärpan sänks automatiskt om enheten inte hinner rita bilden tillräckligt fort.

**Nivåer.** Spelet är detsamma på båda nivåerna.

**Sparat läge.** Figuren och kläderna sparas efter varje ändring och finns kvar resten av resan.

**Liggande och stående.** I liggande läge står figuren till vänster och plaggen till höger. I stående läge står figuren överst och plaggen under.

## Spel: Räkna

Ett räknespel med olika upplägg för de två nivåerna. En omgång är 5 uppgifter.

**Liten nivå, cirka 4 år: peka och räkna.** Spelet visar 1–6 likadana saker, till exempel äpplen, i rader om högst 5, och frågar Hur många äpplen?. Barnet trycker på sakerna en i taget: varje tryck sätter nästa tal på saken och läser upp det, ett, två, tre. Det övar att räkna en sak i taget. Sedan väljer barnet svar bland 3 knappar, som visar både siffran och samma antal prickar som på en tärning, så att det går att svara utan att kunna siffrorna. De två första uppgifterna har högst 3 saker.

**Stor nivå, cirka 6 år: räkna till 20, plus, minus och gånger.** Anpassad för ett barn som räknar till 20 och kan enkla gånger. En omgång har 1 räkneuppgift, 1 plus, 1 minus och 2 gånger, i slumpad ordning.

| Uppgift | Tal | Visas som | Exempel |
| --- | --- | --- | --- |
| Räkna | 11–20 saker | Sakerna i rader om 5 | 15 ballonger i 3 rader |
| Plus | 3–12 plus 2–9, svar högst 20 | Talet stort överst och två grupper, i rader om 5, med ett plustecken mellan | 5 + 8 = ? |
| Minus | 8–20 minus 2–9 | Talet stort överst och en grupp där de sista är överkryssade och gråa | 14 − 4 = ? |
| Gånger | 2–5 gånger 2–5, svar högst 25 | Talet stort överst och sakerna i lika många rader som första talet, med lika många i varje rad som andra talet | 3 × 4 = ? som 3 rader med 4 i varje |

Frågan läses upp, till exempel tre gånger fyra. Under sakerna står en hjälptext, vid gånger till exempel 3 rader med 4 i varje. Sakerna går att trycka och räkna som hjälp, utom de överkryssade, och talen läses upp ända till tjugofem. Barnet väljer bland 4 svar, bara siffror. Sparade omgångar från den tidigare versionen, med tal upp till 10, börjas om automatiskt.

**Svarsalternativen** är rätt svar och tal nära det, i slumpad ordning.

**Bilderna** är äpplen, nyckelpigor, bilar, stjärnor, fiskar, ankor, ballonger och jordgubbar, en sort per uppgift.

**Rätt svar:** knappen får gul kant, frågetecknet fylls i och svaret läses upp, till exempel tre äpplen! eller två plus tre är fem!. Nästa uppgift kommer 1,2 sekunder efter uppläsningen, eller efter cirka 3 sekunder utan ljud, och aldrig senare än efter 10 sekunder.

**Fel svar:** knappen vickar, tonar bort och går inte att välja igen. Barnet kan försöka igen.

**Slut, nytt spel och sparat läge** fungerar som i Första bokstaven: Bra räknat! efter 5 uppgifter, Nytt spel med två tryck och sparad omgång per nivå.

## Spel: Parkera

Ett bilspel med två olika varianter: Parkera bilarna på liten nivå och Ut ur garaget på stor nivå. Bilarna och lastbilarna ritas uppifrån av spelet, i samma stil som Bygg bilen: blank lack som är ljusast längs mitten där tak och huv buktar, tonade rutor med reflexer, ett ljusare tak med glansfläck, backspeglar, LED-strålkastare, röda baklampor och mönstrade däck som sticker ut lite på sidorna. Lastbilarna har en hytt i fordonets färg och ett räfflat skåp i aluminium med en rand i samma färg. Parkeringen är asfalt med struktur och gul kantlinje, rutorna är målade vita linjer med en färgad markering och vägen har en gul streckad mittlinje. Garaget har ett betonggolv med målade rutor, en mörk kant med gul rand och en grön utgångsskylt. Grafiken uppgraderades i december 2026.

### Liten nivå: Parkera bilarna

En parkering har 5 parkeringsrutor överst, var och en i en färg med en färgad prick, och 5 bilar i samma färger nedanför, i en annan ordning. Färgerna väljs bland röd, blå, gul, grön, lila och orange.

Barnet drar en bil och släpper den på en ruta. Har rutan samma färg glider bilen in, den tutar och färgen läses upp, till exempel Röd bil!. Har rutan en annan färg rullar bilen tillbaka med en svag ton. Släpps den någon annanstans rullar den bara tillbaka.

När alla 5 står på rätt plats visas Alla parkerade!, spelet anropar att det är klart och Parkera igen blandar nya färger och ordning. Börja om kräver två tryck inom 3 sekunder. Parkeringen sparas efter varje parkerad bil.

### Stor nivå: Ut ur garaget

Ett skjutpussel i stil med spelet Rush Hour. Garaget är 6 × 6 rutor med en grön utgång till höger på tredje raden. Den röda bilen ska ut genom utgången. Bilar, som är 2 rutor långa, och lastbilar, som är 3 rutor långa, går bara att skjuta fram och tillbaka i sin egen riktning och stannar när de stöter i något.

**Styrning.** Dra ett fordon längs sin riktning; det följer fingret och lägger sig i närmaste ruta när det släpps. Ett fordon som fått fokus går också att flytta en ruta i taget med piltangenterna.

**Banor.** Det finns 10 banor som kräver 2, 3, 4, 5, 6, 7, 8, 10, 12 och 14 drag, där ett drag är att flytta ett fordon, oavsett hur långt. Knapparna 1–10 uppe väljer bana; klara banor är gula och den valda har en blå ring.

**Tips.** Knappen 💡 Tips visar nästa drag på den kortaste vägen ut, räknat från där bilarna står just då. Fordonet lyser gult med en pil, en streckad ruta visar vart det ska och rösten säger till exempel Kör den gula bilen nedåt!. Tipset försvinner när ett fordon har flyttats, och man kan trycka hur många gånger man vill. Knappen vinkar när barnet verkar ha kört fast: efter 40 sekunder utan drag, eller efter betydligt fler drag än banan kräver. Kontroll: alla 10 banor går att klara med bara tips, på minsta möjliga antal drag.

**Klart.** När den röda bilen når utgången tutar den och kör ut, banans knapp blir gul och Ut ur garaget! visas. Nästa bana leder vidare, och efter bana 10 börjar man om från bana 1; är alla klara står det Alla banor klara!. Börja om ställer tillbaka samma bana och kräver två tryck. Fordonens lägen sparas efter varje drag.

**Hur banorna togs fram.** Ett program placerade fordon slumpmässigt och löste varje uppställning genom att pröva alla möjliga drag, steg för steg, tills den röda bilen kom ut. Uppställningar som krävde exakt det antal drag som behövdes valdes ut. Alla 10 banor har lösts igen ur spelfilen och spelats igenom i en riktig webbläsare med lösningarna.

## Spel: Godisbyte

Ett eget tre-i-rad-spel med godis, inspirerat av Candy Crush. Barnet byter plats på två godisbitar som ligger bredvid varandra så att tre eller fler likadana hamnar i rad. Raden försvinner, bitarna ovanför faller ned och nya fyller på uppifrån. Bildas nya rader av det blir det kedjereaktioner.

**Godisbitarna** skiljer sig både i färg och form, så att de går att skilja åt även för den som har svårt med färger: röd rund, blå fyrkant, gul stjärna, grön triangel, lila romb och rosa hjärta. Alla ritas av spelet.

**Nivåer:**

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Bräde | 6 × 6 | 8 × 8 |
| Sorters godis | 4 | 5 |
| Godis för full burk | 40 | 80 |

**Byta.** Dra en godisbit mot en granne, eller tryck på en bit, som förstoras, och sedan på en bit bredvid. Ger bytet ingen rad glider bitarna tillbaka med en svag ton; det kostar ingenting.

**Inget sätt att förlora.** Det finns inga begränsade drag och ingen tid. Målet är att fylla godisburken uppe, en mätare som visar antal godis av målet.

**Kedjor.** Varje omgång i en kedjereaktion spelar en lite ljusare ton. Vid andra omgången står det Snyggt!, vid tredje Superbra! och vid fjärde eller fler Fantastiskt!.

**Hjälp.** Har barnet inte gjort något på 6 sekunder vickar två godisbitar som går att byta. Finns inga drag kvar på brädet står det Vi blandar om!, och bitarna blandas om så att det finns minst ett drag och inga färdiga rader. Ett nytt bräde läggs alltid ut så att det finns drag och inga färdiga rader.

**Slut.** När burken är full visas Burken är full!, spelet anropar att det är klart och Spela igen lägger ut ett nytt bräde. Nytt bräde uppe till höger kräver två tryck inom 3 sekunder.

**Sparat läge.** Brädet och antal godis sparas efter varje byte, ett för varje nivå.

## Spel: Färglägg

En målarbok. Barnet väljer en svartvit bild, väljer en färg och trycker på en yta i bilden; hela ytan fylls direkt med färgen. Det går inte att måla utanför, och inget kan bli fel.

**Bilderna** är 24 egna teckningar i fyra målarböcker. Fordon: Polisbil, Brandbil, Grävmaskin, Hjullastare, Mobilkran, Traktor, Segelbåt och Helikopter. Djur: Fågel, Katt, Elefant, Fisk, Groda och Kanin. Dinosaurier: Stegosaurus, Tyrannosaurus, Triceratops, Brachiosaurus och Ankylosaurus. Saga och rymd: Raket, Robot, Drake, Ufo och Enhörning. Varje bild har en miljö att färglägga, till exempel en brandstation bakom brandbilen. Delar som hör ihop, som alla däck eller alla moln, är en gemensam yta och får samma färg. Ögon, dörrspringor, morrhår och texten POLIS är redan ifyllda.

**Teckningen vaknar i 3D.** När barnet trycker på Klar! reser sig figuren ur pappret med barnets egna färger och penseldrag, och bakgrunden blir en scen runt den. Fordonen kör iväg och kommer tillbaka från andra hållet, polisbilen och brandbilen med blåljus och siren. Grävmaskinen gräver, kranen svänger, helikoptern och draken flyger, raketen lyfter, fisken simmar, roboten dansar och dinosaurierna går en runda och vrålar. Efteråt går det att dra med fingret för att vrida figuren. Ett tryck på figuren eller på En gång till spelar upp allt igen, och Måla mer går tillbaka till pappret. Baksidan och taket får den färg som det finns mest av på ytan. Om enheten saknar 3D-stöd rör sig teckningen platt i stället.

**Så är bilderna gjorda.** Varje bild är en liten 3D-modell beskriven i kod, och teckningens ytor och linjer räknas ut ur modellen sedd rakt framifrån. Därför hamnar penseldragen på rätt ställe i 3D, och inga bildfiler behövs.

**Bildlistan** har en flik för varje målarbok och visar bokens bilder med de färger de har just nu. Ett tryck öppnar bilden och läser upp namnet. ← Bilder går tillbaka till listan.

**Färgerna** är 14: röd, orange, gul, ljusgrön, grön, ljusblå, blå, lila, rosa, brun, ljusbrun, grå, svart och vit. Vit fungerar som suddgummi för en enskild yta. Ett tryck på en färg väljer den, markerar den med en blå ring och läser upp färgens namn.

**Knappar.** Ångra tar tillbaka den senaste fyllningen, och kan tryckas flera gånger. Sudda allt gör hela bilden vit igen och kräver två tryck inom 3 sekunder. Klar! väcker teckningen i 3D (se nedan) och anropar att spelet är klart; man kan fortsätta måla efteråt.

**Liggande och stående.** I liggande läge står bilden till vänster och färgerna i två kolumner till höger. I stående läge ligger färgerna i rader under bilden.

**Nivåer.** På liten nivå fyller ett tryck hela ytan, som ovan. På stor nivå finns två verktyg ovanför färgerna: 🖌️ Pensel, som är förvalt, och 🪣 Fyll, som fyller hela ytan.

**Penseln (stor nivå).** Man målar med fingret. Ett penseldrag stannar i den yta där det började, så färgen hamnar aldrig utanför linjerna, men man kan måla mönster, prickar och ränder inne i ytan. Drar man vidare över en annan yta syns draget bara i den första; börjar man till exempel i himlen och drar över bilen syns draget bara på himlen bakom bilen. Penseln finns i tre storlekar, liten, mellan och stor, som visas när penseln är vald; mellan är förvald. Det går att fylla en yta först och sedan måla ovanpå. Vit färg fungerar som suddgummi även med penseln. Ångra tar bort det senaste penseldraget eller den senaste fyllningen.

**Sparat med pensel.** Varje bild sparar både fyllningar och penseldrag, och bildlistan visar dem. Högst 600 penseldrag sparas per bild; därefter försvinner de äldsta. Penseldrag som gjorts på stor nivå syns även på liten nivå.

**Klistermärken (båda nivåerna).** Stjärnknappen bland verktygen byter färgerna mot 16 klistermärken: öga, glasögon, glad mun, mustasch, hjärta, stjärna, blomma, krona, fjäril, nyckelpiga, blixt, regnbåge, rosett, jordgubbe, eld och tass. De finns i tre storlekar. Ett tryck på bilden sätter ett märke. Dra i ett märke för att flytta det, tryck på det för att vrida det och dra ut det ur bilden för att ta bort det. Ångra tar tillbaka även det. Högst 60 märken får plats på varje bild; därefter försvinner det äldsta. Märkena ligger alltid ovanpå färgen.

**Klistermärken i 3D.** Märken som sitter på figuren, eller vilar mot den som en krona på huvudet, följer med när den vaknar. De formar sig efter ytan och rör sig med den del de sitter på, så ett märke på ett hjul snurrar. Figurer som är ritade från sidan får märket på båda sidorna, utom grävmaskinen och mobilkranen. Märken på bakgrunden sitter kvar där.

**Sparat läge.** Varje bild sparar sina färger efter varje fyllning och penseldrag och finns kvar resten av resan, även i bildlistan. Ångra fungerar även när man öppnar bilden igen. Målningar från de gamla teckningarna (före version 76) följer inte med, eftersom ytorna är nya.

## Spel: Prick till prick

Numrerade prickar ska förbindas i ordning. När sista strecket är draget stängs figuren, den färgläggs automatiskt med detaljer och namnet läses upp.

**Bilder per nivå:**

| Nivå | Bilder | Prickar | Hjälp |
| --- | --- | --- | --- |
| Liten, cirka 4 år | 11 bilder: Ett hus, En stjärna, En fisk, En segelbåt, Ett hjärta, En bil, En glass, Ett äpple, En ballong, En tulpan, En gran | 7–10 | Nästa prick blinkar hela tiden |
| Stor, cirka 6 år | 9 bilder: En raket, En katt, Ett flygplan, En dinosaurie, En fjäril, Ett lok, Ett slott, En krona, En robot | 13–20 | Prick 1 blinkar; sedan blinkar nästa prick bara efter 5 sekunder utan framsteg |

**De nya bilderna** (tillagda senare): glassen har strutmönster, strössel och ett körsbär; äpplet stjälk och blad; ballongen knut och snöre; tulpanen stjälk och två blad; granen stam, julgranskulor och en stjärna i toppen; loket fönster, hjul och rökpuffar; slottet två blå torn med flaggor, port och fönster; kronan juveler; roboten antenn, ögon, mun och knappar på magen. Prickarna i de nya bilderna ligger minst cirka 27 punkter isär, så att de är lätta att träffa. Alla 20 bilder gick att klara med riktiga tryck i kontrollen.

**Dra strecken.** Tryck på prickarna i nummerordning, eller håll fingret nere och dra från prick till prick; varje rätt prick man passerar kopplas på. Prickar som är klara blir blå. Numret läses upp vid varje prick, så det blir räkneträning på köpet, ända till tjugo.

**Fel prick.** Ett tryck på en annan prick än nästa gör att pricken vickar lite, med en svag ton, och inget streck dras. Klara prickar reagerar inte. När man drar fingret ignoreras prickar som inte är nästa.

**Klar bild.** Sista strecket går tillbaka till prick 1. Sedan tonar färgerna och detaljerna fram, till exempel fönster och dörr på huset eller vingar på flygplanet, prickarna tonar bort, en fanfar hörs och namnet läses upp. Bilden flyttar upp lite, och under den står namnet och en knapp till nästa bild.

**Välja bild.** Knapparna uppe väljer bild; klara bilder är gula och den valda har en blå ring. Efter sista bilden börjar man om från bild 1. Börja om tar bort strecken på samma bild med ett enda tryck, även strax efter att bilden blev klar (färgläggning och slutruta som är på väg avbryts). Var bilden påbörjad blir knappen ↩ Ångra i 4 sekunder; ett tryck på den lägger tillbaka strecken och nästa prick, så att ett barn som råkar trycka inte förlorar något.

**Sparat läge.** Vilken bild man är på och vilka som är klara sparas, per nivå. Strecken på en påbörjad bild sparas inte.

**Siffrornas placering.** Varje siffra står en bit utanför sin prick, bort från figurens mitt, så att den inte hamnar på strecken.

## Spel: Musik

Tre instrument att spela på: piano, trummor och gitarr, med en flik för varje. Alla ljud skapas av enheten medan man spelar, så det behövs inga ljudfiler och inget nät. Flera fingrar kan spela samtidigt. Är ljudet avstängt visas en påminnelse om att slå på det. Den senast valda fliken kommer ihåg.

### Piano

En oktav med färgade tangenter från C till C, med tonnamnen C, D, E, F, G, A, H och C. Ljudet är en mjuk, pianoliknande ton som klingar ut.

|  | Liten, cirka 4 år | Stor, cirka 6 år |
| --- | --- | --- |
| Tangenter | 8 vita | 8 vita och 5 svarta |
| Blinka lilla stjärna | Början, 14 toner | Hela, 42 toner |

**Lär dig en visa.** Utöver Spela fritt finns sex melodier som är fria att använda:

| Melodi | Liten nivå | Stor nivå |
| --- | --- | --- |
| Blinka lilla stjärna | Början, 14 toner | Hela, 42 toner |
| Gubben Noak | Första versen, 13 toner | Första versen, 13 toner |
| Imse vimse spindel | 13 toner, bara vita tangenter | 13 toner |
| Broder Jakob | Början, 14 toner | Hela, 32 toner |
| Ode till glädjen (Beethoven) | Första raden, 15 toner | Båda raderna, 30 toner |
| Für Elise (Beethoven) | Finns inte | Början, 22 toner |

Broder Jakob spelas med det låga G:et i sista raden som det höga, så att visan ryms på en oktav. Für Elise är början förenklad till bara melodin, utan ackord, och flyttad till d-moll så att den ryms på pianot. Den behöver en svart tangent (G#) och finns därför bara på stor nivå.

Tangenten för nästa ton lyser gult; en svart tangent blir gul och pulserar. En mätare visar hur långt man kommit. Trycker man på en annan tangent låter den bara, utan att något går fel. När melodin är slut visas Bravo!, spelet anropar att det är klart och melodin börjar om.

### Trummor

Åtta stora trumplattor i olika färger: Bastrumma, Virvel, Hi-hat, Cymbal, Tom, Handklapp, Tamburin och Koskälla. Plattan blinkar till när man slår på den.

### Gitarr

En gitarrhals med sex strängar, stämda som en vanlig gitarr, och sex ackordknappar: C, G, D, Am, Em och F. Ett tryck på en ackordknapp väljer ackordet och slår an det. Dra fingret upp eller ned över strängarna för att slå an, eller tryck nära en sträng för att knäppa på den. Strängar som inte ingår i ackordet är bleka och låter inte. Strängarna vibrerar när de låter, och ljudet är en knäppt sträng som klingar ut.

**Sparat läge.** Bara vald flik sparas.

## Spel: Bygg bilen

Ett skapande spel i stil med Klä på dockan, fast med bilar. Barnet väljer en biltyp, byter delar, färg och dekor fritt, väljer motor och kan sedan starta motorn och varva med en gaspedal. Bilen ses från sidan med fronten åt höger, och allt ritas av spelet i lager.

**Biltyper.** Sportbil, Tuner, SUV, Pickup, Monstertruck, Brandbil, Buss och Formelbil. Alla åtta är egna konstruktioner som inte liknar något riktigt märke (ingen grill, inga emblem från riktiga märken). Sportbilen är en kompakt mittmotorcoupé med proportioner mitt emellan två kända mittmotorbilar: kort front med skärmar som reser sig över huven, kupén mitt på med ett långt rutparti och en lutande framruta, ett tak som flyter ut i en sluttande motorkåpa med en liten spoilerkant, korta överhäng, rundade bakskärmar och ett stort skulpterat luftintag framför bakhjulet, där dörren har en fördjupning som leder in i intaget. Sidorutan är droppformad med en liten bakre ruta. SUV:n är upprätt och robust med korta överhäng, lutande vindruta, långt nästan plant tak med takreling, tre sidorutor med svarta stolpar emellan (taket ser ut att sväva), mörka skärmbreddare och tröskelpaneler, en skarp skulderlinje under rutorna och en rak bakdel. Pickupen har hög motorhuv, upprätt hytt och ett flak med svart flakkant och baklucka, mörka skärmbreddare, kromade stötfångare och en skulderlinje som löper från fronten längs hela flaket. Bussen är en modern stadsbuss med rundad takkant, sju sidorutor, en dubbeldörr med höga glaspartier framför framhjulet, ett aggregat på taket, en ljus list under rutorna, mörk kjol nedtill och en backspegel på en arm framtill. Formelbilen är lång och låg med spetsig nos, sidolåda med luftintag och underskärning, motorkåpa som stiger mot ett luftintag ovanför förarens huvud och bakvinge över bakhjulet; föraren sitter i cockpit med blank gul hjälm och mörkt visir under en skyddsbåge (halo), och länkarmar, bottenplatta och frontvinge är i kolfiber med ändplatta i bilens färg. Som standard är formelbilen röd med racingdekor, GT-vinge och V12. Varje typ har sin egen form, sina egna fästpunkter för delarna och sparar sin egen uppsättning. ← Garaget går tillbaka till startsidan med garaget och valet av typ.

**Ritstil.** Bilarna ritas i en detaljerad stil inspirerad av bilspel med trimmade bilar. Lacken är blank: ljus himmel speglas på ovansidan, en skarp ljus linje går längs skulderlinjen och undersidan är mörkare. Nyanserna räknas fram ur den valda färgen, så att varje färg får egna toner, och ljusa färger mörkas mindre så att vit lack inte blir grå. Konturerna är tunna, plåtskarvar och dörrhandtag syns, och det finns glansfläckar på huv och tak, mörka hjulhus, skugga kring hjulhusen och kolfiber på trösklar, diffusor och splitter. Rutorna är tonade med reflexer. Fälgarna har djup: däck med sidovägg, en blank fälgkant, ekrar med skugga och bakom dem en bromsskiva med hål och ett rött bromsok. Bromsoket står still när hjulet snurrar. Framlamporna är mörka lamphus med lins och LED, baklamporna har LED och blinkers och backljus sitter i lamphusen. Vingar, huvar och takljus är ritade i samma stil, med lack i bilens färg och kolfiber. Dekoren läggs under lackens glans, så att ränder och text också blänker. Ritstilen ändrades i december 2026; formerna togs fram tillsammans med föräldern, och sportbilen ritades om flera gånger innan den godkändes. Senare samma månad höjdes grafiken i hela spelet: lacken är klarare nedtill och speglar omgivningen, fälgarna har fler nivåer och nav i bilens färg, och säten och ratt syns genom rutorna. Ute på vägen sitter en förare i sportbilen, SUV:n och pickupen, och två barn i SUV:ns baksäte. Bilen står i en verkstad med verktygstavla, skåp, däckhylla och port mot gården, golvet speglar bilen, och skylten och väggens rand har bilens färg. Biltvätten har en egen hall med stora borstar. Mätarna är mörka med kromkant, pedalerna är av metall och tomma garageplatser är stängda portar.

**Sportbilen i 3D.** Sedan version 65 (december 2026) är sportbilen en riktig 3D-modell, sedan version 66 även SUV:n, sedan version 67 pickupen, sedan version 68 formelbilen och sedan version 69 bussen. Monstertrucken kom i version 91 och brandbilen i version 92 och tunern i version 93, och de finns bara i 3D. Den tecknade stilen i stycket ovan används bara när enheten inte kan visa 3D. Punkterna gäller alla åtta bilarna.

- **Snurra.** I verkstaden står bilen på en vridplatta med spegelblank yta. Man drar med fingret för att snurra den och luta kameran. När man byter flik vrids bilen så att den del man väljer syns, till exempel bakifrån för vingar och baklampor.
- **Lack och ljus.** Lacken speglar verkstadens lampor, och himlen när man kör. Dekoren följer karossens form, och text går att läsa från båda sidorna.
- **Delar.** Alla val som fanns förut finns kvar och har egen form. Genom rutorna syns säten, ratt och instrumentbräda. Föraren syns när man kör och i cabrioleten. Saxdörrarna fälls upp på båda sidorna i verkstaden.
- **Höjd och hjul.** När bilen är höjd syns fjädringen, och stora hjul lyfter bilen så att de får plats.
- **Tvätten** visar bilen rakt från sidan, med samma fläckar, skum och vatten som förut.
- **Köra.** Bilen kör i samma värld som förut och visas snett från sidan.
- **Sparade bilar** följer med, men får det nya utseendet.
- **Enheter som inte hinner med** får automatiskt lägre skärpa, och till sist ingen spegelbild. Kan enheten inte visa 3D alls visas de tecknade bilarna.

**SUV:n i 3D** har upprätt kaross, skarp skuldra, svarta skärmbreddare, fotsteg och takreling. Rutorna sitter ihop i ett svart band så att taket ser ut att sväva. Inuti finns två framstolar och tre platser bak, och när man kör sitter föraren och två barn i bilen. Delarna i fliken Äventyr är egna 3D-delar: takbox, två cyklar på taket, reservhjul med eller utan skydd bak, bullbar, vinsch med vajer och krok samt snorkel längs vindrutestolpen. Framlampan Med extraljus ger fyra runda lampor fram som tänds med strålkastarna.

**Pickupen i 3D** har hög huv, upprätt hytt med två stolar och ett öppet flak med svart kant och baklucka, kromade stötfångare, sidorör och dragkrok. När man kör sitter en förare med keps vid ratten. Allt i fliken Flaket är egna 3D-delar: timmer med spännband, hund, två surfbrädor, motocross och julgran, flakkåpa i bilens färg med rutor och störtbåge med fyra lampor som tänds med strålkastarna. Med kåpa på ligger surfbrädorna, motocrossen och granen i mindre storlek så att de får plats.

Släpvagnarna är en båt på trailer och en hästtransport med två hästar och en rand i bilens färg. Släpet har samma fälgar som bilen, utom terrängfälgar som ersätts av vanliga. När släpet är på zoomar verkstaden ut och skivan blir större. Under körning snurrar släpets hjul och släpet vinklar sig i dragkroken efter backarna. På småbilderna för andra delar döljs släpet så att det inte skymmer. I tvätten blir bilen lerig, men inte släpet.

**Monstertrucken** (sedan version 91) har pickupens plåt på en rörram med jättehjul, fyra länkar per axel, drivaxlar och åtta fjädrar i vald färg. Karossen gungar på fjädrarna när man gasar, landar eller kör över något. Monstren är målade över hela bilen och har käkar, tänder och ögon i 3D: hajen har gälar och ljus buk, draken fjäll, näsborrar och tunga, tigern ränder, morrhår och öron, och skelettet revben och ryggrad. Med V8 sticker en kompressor upp genom huven, och V8:an har ett eget, råare ljud med öppna rör. Höjd och hjulstorlek ställs in i fliken Höjd och hjul. Grundbilen är blå med haj, hajfena, eldrör, arga ögon och V8.

**Monstertruckens provtur.** Ramperna är jordkullar och bilen hoppar redan vid lägre fart. Vattenpölarna är ersatta av tre skrotbilar på rad som trycks ihop när hjulen rullar över dem, med krasch, glassplitter och en stjärna när alla tre är platta. Vid start och låg fart reser sig bilen på bakhjulen. När den landar gungar den, och det dammar runt hjulen. Den kan inte välta eller gå sönder. I luften ligger skuggan kvar på vägen, och det gäller alla bilar.

**Brandbilen** (sedan version 92) har hytt för fem, fyra skåp på varje sida och en pump bak. I skåpen ligger slangar, strålrör, luftflaskor, brandsläckare, yxa, hjälm, koner, elverk, skumdunkar och stövlar, och bak finns mätare, ventiler och slanguttag. Knappen Res stegen reser, vrider och förlänger vridstegen med korg, och verkstaden zoomar ut. Knappen visas bara när vridstegen är vald. Grundbilen är röd med gula och röda rutor, vridstege, vattenkanon på taket, brandmän, blåljus och dieselmotor.

**Brandbilens provtur.** Vattenpölarna är ersatta av bränder vid vägkanten: ett hus, höbalar, en container eller en bil. Man bromsar och håller in den blå knappen SPRUTA. Strålen siktar själv på närmaste eld inom räckhåll. Elden är släckt efter cirka 1 sekund på liten nivå och 2 på stor, och det ger en stjärna. Vattnet tar aldrig slut och inget händer om man kör förbi. SPRUTA fungerar även i verkstaden. Vid de två första bränderna berättar spelet vad man ska göra.

**Tunern** (sedan version 93) är en egen kupé i 90-talets japanska tunerstil och ingen kopia av en riktig modell. Den har laddluftkylare i fronten, störtbur, extramätare och fyra runda bakljus. Klistermärkena är påhittade, till exempel Turbo-Tomten och Snabbkorv. Motorn Rak sexa med två turbo finns bara på tunern. Den visslar när man gasar och pyser när man släpper gasen, och då slår det korta lågor ur avgasröret. Grundbilen är lila med blixt, breda skärmar, GT-vinge, guldfälgar, rosa neon och rak sexa.

**Tunerns provtur.** Vattenpölarna är ersatta av driftzoner med portal, röd-vita kanter och publik. Man håller in den rosa knappen DRIFT när man kör: bilen ställer sig på sned, framhjulen styr emot, däcken ryker i vald färg och lämnar spår på vägen. Driftar man tillräckligt länge i zonen blir skylten grön och man får en stjärna (cirka 0,7 sekunder på liten nivå, 1 på stor). Den orange knappen NITRO ger blå lågor och extra fart i drygt 2 sekunder och laddas sedan på 5 sekunder. I verkstaden bränner DRIFT däck när motorn är igång. Bilen kan inte snurra eller krocka.

**Minne.** Sedan version 93 släpper spelet minnet för bilar som inte visas längre, så att iPaden orkar med alla biltyper.

**Formelbilen i 3D** har spetsig nos, sidolådor med luftintag, motorkåpa med hajfena, halo runt cockpit och undersida, framvinge och diffusor i kolfiber. Hjulen är fria och sitter i synliga länkarmar som följer med när bilen höjs eller hjulen byts. Föraren med hjälm sitter alltid i bilen. Vingarna är egna för formelbilen, och GT-vingen är den stora racingvingen med sidoplåtar.

Fliken Stallet i 3D: stallfärgerna målas på karossen, och den andra färgen syns också på framvingen, hajfenan och bakvingens sidoplåtar. Startnumret sitter på båda sidorna och på nosen. Med dekoren Polis eller Taxi står det bara på sidorna, bredvid texten. Däcken får en färgad ring på sidan (röd, gul, vit eller blå), och regndäcken har mönster. Hjälmen har den valda färgen med ränder i rött, eller i blått om hjälmen är röd. Kameran sitter ovanpå luftintaget. Baklampan sitter mitt bak under vingen.

**Bussen i 3D** är en stadsbuss med rutor i ett svart band, dubbeldörr med höga glas på höger sida, stora backspeglar på böjda armar och ett aggregat på taket. Inuti finns blå säten, gula stolpar och förarplats, och en förare med mössa sitter vid ratten när man kör. På natten lyser det inne i bussen, så att passagerarna syns.

Fliken Linjen i 3D: linjeskylten lyser orange fram och på båda sidorna, och numret står bak. Passagerarna är katter, björnar, kaniner, grodor, grisar och hundar, eller figurer med olika hår, mössor och tröjor, och de sitter på båda sidor. Dubbeldäckaren har en egen övervåning med säten och passagerare, och taklampor, vinge och huv flyttar upp. Ledbussen har en bakdel med eget hjulpar och ett dragspel, och den böjer sig efter backarna. Baklampor, avgasrör och vinge sitter då längst bak. Småbilderna för andra delar visar den korta bussen. Med dekoren Flammor och på ledbussen syns dörren även på vänster sida.

**Tuta.** Knappen Tuta, med symbolen för signalhorn som på ratten (ett smalt rör som vidgar sig i en trumpetformad tratt), i gruppen Tuta och taklampa, bredvid blinkersknapparna, tutar, både i verkstaden och när man kör, och den fungerar även när motorn är avstängd. Varje bil har sin egen tuta:

| Bil | Tuta |
| --- | --- |
| Sportbil | Snabbt, ljust tu-tut! i två korta stötar |
| SUV | Klassisk biltuta i två toner, en stöt |
| Pickup | Djupare honk-honk i två stötar |
| Monstertruck | Ett långt vrål som sjunker, med morr och brus |
| Brandbil | Tryckluftshorn i tre stötar |
| Tuner | Fyra snabba, stigande toner |
| Buss | Lång, djup lufttuta i tre toner |
| Formelbil | Snabbt, stigande pip-pip |

För att slippa tut-spam i den riktiga bilen går det bara att tuta en gång varannan sekund: efter ett tut bleknar knappen i 2 sekunder, och tryck under tiden gör ingenting. Med ljudet avstängt hörs ingen tuta. Kontroll: fem snabba tryck under en sekund gav ett enda tut, och efter 2 sekunder tutade den igen.

**Delar att byta**, i varsin flik:

| Flik | Val |
| --- | --- |
| Färg | 12 färger: röd, orange, gul, grön, turkos, blå, mörkblå, lila, rosa, vit, silver och svart |
| Dekor | Ingen, Racing (två ränder och nummer 7), Polis (blågul rutmönster och POLIS), Flammor, Taxi (rutad rand och TAXI) och Bred rand |
| Tak | Inget, Blåljus, Varningsljus (orange), Ljusramp, Takbox och Taxiskylt |
| Vinge | Ingen, Läpp (reser sig i bakkanten), Hög vinge, Dubbelvinge och GT-vinge |
| Huv | Vanlig, Luftintag, Kupol och Ventiler |
| Framlampor | Olika per biltyp. Sportbil: Smala LED, Arga ögon, Matris-LED, Pop-up (ligger dolda i huven och fälls upp mjukt med ett surr när ljuset tänds och ner igen när det släcks; halvljuset tänds av sig självt när man väljer dem, så att de syns), Dubbla och Runda. SUV: Fyrkantiga, Matris-LED, Smala LED, Med extraljus och Runda. Pickup: Runda, Fyrkantiga, Retro med krom, Med extraljus och Dubbla fyrkantiga. Monstertruck: Arga ögon (monsterögon som lyser, med egen färg för varje monster), Runda, Fyrkantiga, Med extraljus och Dubbla fyrkantiga. Brandbil: Fyrkantiga, Dubbla fyrkantiga, Smala LED och Runda. Tuner: Fyrkantiga, Arga ögon, Pop-up, Smala LED, Dubbla och Matris-LED. Buss: Fyrkantiga, Dubbla fyrkantiga, Retro med krom, Runda och Smala LED. Formelbil: Smala LED, LED-stav och Inga (som på en riktig formelbil) |
| Baklampor | Olika per biltyp. Sportbil: LED-list, Genomgående LED, Fyra runda, Trekantiga och Runda. SUV: Fyrkantiga, Lodräta, Genomgående LED och LED-list. Pickup och monstertruck: Fyrkantiga, Lodräta, Runda och Dubbla. Tuner: Fyra runda, Runda, LED-list, Genomgående LED och Trekantiga. Buss och brandbil: Fyrkantiga, Busslampor (rött, orange och vitt), Runda och Dubbla. Formelbil: LED-list, Regnljus (ett starkt rött LED-ljus) och Trekantiga. En lampa som inte finns på en biltyp byts mot bilens standardlampa när bilen öppnas |
| Fälgar | Vanliga, Sportfälgar, Terräng (större däck med mönster), Guldfälgar och Stjärnfälgar |
| Motor | Elmotor, V6, V8, V12 och Diesel |
| Höjd och hjul | Höjd i 7 steg, från 2 steg sänkt till 4 steg höjd, och hjulstorlek i 6 steg, från 2 steg mindre till 3 steg större, plus en knapp för normal höjd och normala hjul |

Förhandsbilderna i flikarna zoomar in på just den del som byts, så att skillnaden syns; Färg och Dekor visar hela bilen och Motor visar kort med namn och beskrivning. Delar i bilens färg, som vinge och huv, får samma färg som bilen. Dekoren håller sig inom bilens kaross. Ett tryck på ett val byter delen och läser upp namnet.

**Höjd och hjul.** Fliken har två reglage med minus och plus och staplar som visar steget; stapeln med mörk ram är det normala läget. Höjden flyttar hela karossen med alla delar upp eller ned, 12 enheter per steg, medan hjulen står kvar på marken. Hjulstorleken ändrar hjulens storlek med 10 procent per steg, och hjulen står fortfarande på marken. Hjulen ritas framför karossen, så med de största hjulen går däcken ut över hjulhusens kant. Är karossen höjd så mycket att det blir ett glapp mellan kaross och hjul syns fjädringen där, en stötdämpare och en orange spiralfjäder, i monstertruck-stil. Strålkastarnas ljuskägla och avgasröken följer karossens höjd. Höjd och hjulstorlek sparas per fordon.

**Motorerna:**

| Motor | Beskrivning | Tomgång | Max varv | Avgasrör |
| --- | --- | --- | --- | --- |
| Elmotor | Tyst och snabb | – | 12 000 | Inga |
| V6 | Vrålar | 850 | 7 000 | 1 |
| V8 | Mullrar | 680 | 6 200 | 2 |
| V12 | Sjunger | 950 | 8 800 | 4 |
| Diesel | Knattrar | 720 | 3 600 | 1 grovt |

**Motorsymboler och emblem.** I fliken Motor visas varje motor som en egen 3D-modell (sedan version 70). Elmotorn är turkos med kylflänsar, lysande blå ring och orange kablar. V6:an har sex blanka insugsrör, V8:an orange block, kromade kåpor och kompressor med luftintag, V12:an röda kåpor, tolv insugstrattar och gyllene grenrör, och dieseln är en gul rak sexa med turbo och stor fläkt. Kan enheten inte visa 3D används de tecknade symbolerna. Bilen får dessutom ett litet emblem på bakre delen av sidan med texten V6, V8, V12, D eller EL i motorns färg.

**Dörrar, motorhuv och baklucka.** Sportbilen, SUV:n, pickupen och bussen har knappar längst ned i verkstadsbilden som öppnar och stänger (sedan version 70). Sportbilen har dörrar, motorlucka bak och bagagelucka fram med väskor. SUV:n har fyra dörrar, motorhuv och baklucka med väskor och en fotboll. Pickupen har dörrar, motorhuv och flakets baklucka, som fälls ned. Monstertrucken har dörrar, motorhuv och Lyft karossen, som fäller upp hela karossen så att ramen, motorn och stolarna syns. Brandbilen har dörrar, motorlucka fram, Utrustning (jalusierna rullas upp på båda sidorna och bak) och Res stegen. Tunern har dörrar, motorhuv och baklucka med två nitroflaskor och en baslåda. Bussen har skjutdörrar och motorlucka bak. Under huven sitter den motor man har valt, och den skakar och fläkten snurrar när motorn är igång. Bilen vänder sig så att luckan syns. I fliken Motor öppnas motorhuven av sig själv och stängs när man byter flik. Allt stängs när man kör eller tvättar. Valet Saxdörrar på sportbilen bestämmer hur dörrarna öppnas. Formelbilen har inga luckor, och knapparna finns bara i 3D.

**Starta och varva.** START startar motorn, med en kort startmotor för förbränningsmotorerna, och knappen blir STOPP. Lamporna tänds med en egen knapp, se nedan. Gaspedalen fungerar bara när motorn går: håll inne för att varva upp mot maxvarvet, släpp för att gå ned till tomgång. Vid maxvarvet slår varvbegränsaren till. Varvräknaren visar varvtalet i tusental med rött fält i toppen och motorns namn. Bilen skakar lite i takt med motorn, utom elbilen, och vid höga varv kommer rök ur avgasrören, mörkare för diesel. Byts motor medan bilen går stängs den av och förblir avstängd; den nya motorn startas med START.

**Bränsle och batteri.** Bredvid kontrollerna finns en mätare som visar tanken, märkt Bensin eller Diesel, eller batteriet, märkt Batteri, för elmotorn. Varje fordon har en egen tank och ett eget batteri, som sparas; en elbil och en bil med V8 har alltså var sin nivå. Mätaren är grön, gul under 35 procent och blinkar rött under 15 procent.

|  | Värde |
| --- | --- |
| Förbrukning på tomgång | 0,5 procent per sekund, en full tank räcker cirka 3 minuter |
| Förbrukning på maxvarv | 3 procent per sekund, en full tank räcker cirka 35 sekunder |
| Påfyllning | 30 procent per sekund, från tom till full på knappt 4 sekunder |

När tanken eller batteriet tar slut hackar motorn och stannar, och en notis säger Tanken är tom! eller Batteriet tog slut!. Motorn går inte att starta förrän man har fyllt på.

**Tanka och ladda.** Knappen bredvid mätaren heter Tanka (med en bensinpump) eller Ladda (med en laddkontakt) för elmotorn. Som på riktigt måste motorn vara avstängd: trycker man medan den går står det Stäng av motorn först!. Under påfyllningen hörs ett skvalpande ljud, eller stigande pip vid laddning, och knappen heter Stopp och avbryter. När det är fullt står det Full tank! eller Fulladdad!. Är det redan fullt säger en notis det.

**Lampor.** Knappgruppen Lampor bredvid gaspedalen har tre lägen, oavsett om motorn går: Av, Halvljus och Helljus. Det valda läget är gult. Knapparna visar samma symboler som en riktig instrumentbräda, så att barnen lär sig dem: Av en grå lampa utan strålar, Halvljus den gröna lampan med strålar snett nedåt och Helljus den blå lampan med raka strålar.

| Läge | Framlampor | Baklampor | Instrument |
| --- | --- | --- | --- |
| Av | Släckta, gråvita | Släckta, mörkt röda | – |
| Halvljus | Tända med gult sken och en kortare ljuskägla riktad nedåt | Tända, klart röda med rött sken | Grön halvljussymbol, med strålar snett nedåt, mitt i varvräknaren |
| Helljus | Tända med större sken och en längre, bredare och starkare ljuskägla | Tända, klart röda med rött sken | Blå helljussymbol, med raka strålar, mitt i varvräknaren |

Lamporna är släckta när man öppnar en bil och sparas inte.

**Blinkers.** Varje bil har en orange blinkers fram, under framlampan, och en bak, under baklampan. Knappgruppen Blinkers har Vänster, Varning och Höger, med samma symboler som på en riktig instrumentbräda: gröna pilar åt vänster och höger och den röda dubbeltriangeln (en triangel inuti en triangel) för varningsblinkers. Blinkersen blinkar ungefär 80 gånger i minuten, som en vanlig bil, med ett tickande ljud, och i varvräknaren blinkar en grön pil åt vänster eller höger; vid varningsblinkers blinkar båda pilarna. Eftersom bilen syns från sidan blinkar samma lampor på bilen åt båda hållen, och det är pilarna som visar riktningen. Ett nytt tryck på samma knapp stänger av, och ett tryck på en annan byter. Blinkersen fungerar oavsett om motorn går och sparas inte.

**Backljus.** Varje bil har ett vitt backljus baktill, under blinkersen. Det tänds bara i körläget: på stor nivå när växelväljaren står i R, även om bilen står still, och på liten nivå när bilen rullar bakåt. Släckt är det ljusgrått; tänt lyser det klart vitt med ett sken.

**Motorljudet** räknas fram i enheten, cylinder för cylinder (sedan version 70). Varje motor har sin egen tändföljd, avgaspulser som studsar i avgasrören, insugsljud och mekaniskt slammer. Ljudet görs som korta slingor för fem varvtal, med och utan gas, som spelas i takt och tonas över i varandra. V8:an, V12:an och dieseln är anpassade efter mätningar på riktiga motorinspelningar; inga inspelningar ingår i appen. V8:an är en gammaldags amerikansk V8 med gungande tomgång och cylindrar som slår olika hårt. V6:an är en italiensk sexa med högt insugsvrål. V12:an sjunger på höga varv. Dieseln är en stor rak sexa som knackar, med turbo som viner upp och pyser när man släpper gasen. Elmotorn har toner från rotor och växel. Startmotorn drar runt motorn i knappt en sekund innan den tänder, och V6, V8 och V12 kan knalla i avgasröret när man släpper gasen på höga varv. Efter 3 sekunder på tomgång utan gas sjunker ljudet under ytterligare 3 sekunder, och det vaknar direkt när man gasar.

**Ljus på taket.** Med Blåljus, Varningsljus, Ljusramp eller Taxiskylt på taket visas en knapp som tänder och släcker taklampan. Den sitter bredvid tutan i gruppen Tuta och taklampa, och dess symbol och namn visar vad som sitter på taket, ritade som på manöverpanelen i en utryckningsbil: för Blåljus ett blått takljus (kupol på sockel) med strålar, för Varningsljus samma takljus i orange, för Ljusramp en ramp med lampor och strålar framåt, och för Taxiskylt en gul TAXI-skylt. Tänd är knappen blå. Blåljus och varningsljus blinkar, och blåljuset har också en sirén med två växlande toner. Ljusrampen sitter på en takbåge med fyra lamphus som är riktade framåt (glaset åt bilens front). Tänd lyser glasen stadigt vitt med sken framför lamporna och, i verkstaden, en svag ljuskägla framåt. På natten när man kör lyser rampen upp vägen långt framför bilen med en lång, bred ljuskägla från taket, som räcker längre än helljuset och lyser tillsammans med strålkastarna. Taxiskylten lyser upp i gult; släckta är rampens glas gråvita och skylten mörkare gul. Ljuset är släckt när man öppnar en bil och sparas inte.

**Dimljus.** Bredvid strålkastarknapparna finns en egen grupp med två knappar, Dimljus fram (grön symbol) och Dimljus bak (gul symbol), som tänds och släcks var för sig och oberoende av strålkastarna, både i verkstaden och när man kör. Alla bilar har små runda främre dimljus lågt på framstötfångaren och ett rött bakre dimljus lågt baktill (på bussen ovanför baklamporna, på formelbilen mitt bak som ett regnljus). Tända lyser de främre vitgult med en låg, bred ljuskägla framåt, och det bakre starkt rött med sken. På natten lyser de främre dimljusen upp vägen närmast framför bilen och det bakre ger ett rött sken på vägen bakom. När dimljusen är tända visas samma symboler i varvräknaren: grön till vänster, gul till höger. Dimljusen är släckta när man öppnar en bil och sparas inte.

**Neon.** I fliken ✨ Neon väljer man neon under bilen: Ingen, Blå, Lila, Grön, Rosa eller Röd (miniatyrerna visar neonet tänt, så att man ser färgen). Neonet är ett lysrör längs undersidan mellan hjulen, ett färgat sken ned mot marken och en lysande fläck på marken under bilen. När bilen har neon visas knappen Neon i gruppen med tuta och taklampa; den tänder och släcker neonet, både i verkstaden och när man kör. Väljer man en färg tänds neonet direkt. På natten färgar neonet också vägen under och runt bilen. Färgen sparas med bilen; om neonet är tänt sparas inte.

**Bilens egen flik.** Direkt efter Färg har varje biltyp en egen flik med gul kant, med delar som bara finns på just den bilen. Fliken har flera grupper med rubriker, och miniatyrerna zoomar in på delen. Valen sparas med bilen.

| Bil | Flik | Grupper och val |
| --- | --- | --- |
| Sportbil | 🏎️ Racing | Tak: Fast tak, Glastak (mörk glasruta i taket) eller Cabriolet (taket och rutorna ovanför dörrkanten tas bort, föraren syns med solglasögon, en låg vindruta och en störtbåge; takdelar flyttas ned till störtbågen). Dörrar: Vanliga eller Saxdörrar (i verkstaden står förardörren uppfälld kring det främre gångjärnet så att man ser in i kupén; när man kör är den stängd). Sidokjolar: Kolfiber, I bilens färg eller Racing (lägre trösklar, större diffusor med fenor och längre splitter i kolfiber). |
| SUV | 🏕️ Äventyr | På taket: Inget, Takbox eller Cyklar (en orange och en turkos cykel på takrelingen). Bak: Inget, Reservhjul eller Med skydd (reservhjulet bakpå med ett skydd i bilens färg). Fram: Inget, Bullbar eller Vinsch (bullbar med vinsch och krok). Snorkel: Ingen eller Snorkel, ett svart luftrör längs vindrutestolpen; med snorkel kör SUV:n rakt igenom djupa vattenpölar. |
| Pickup | 🪵 Flaket | På flaket: Tomt, Timmer, Hund (som tittar ut över flakkanten), Surfbräda, Motocross eller Julgran. Kåpa: Ingen, Flakkåpa i bilens färg med rutor (döljer lasten) eller Störtbåge med två lampor. Släpvagn: Inget, Båt (en vit båt med blå rand och utombordsmotor på en släpkärra) eller Häst (en hästtransport med en häst som tittar ut). Med släpvagn blir bilden i verkstaden bredare, och släpvagnens hjul snurrar när man kör. |
| Monstertruck | 👹 Monstret | Monster: Inget, Haj, Drake, Tiger eller Skelett. På bilen: Inget, Hajfena, Drakvingar, Horn, Taggar eller Flaggor. Avgasrör: Vanliga, Skorstenar eller Eldrör (lågor när man gasar). Ram och fjädrar: åtta färger. |
| Brandbil | 🚒 Utryckning | På taket: Vridstege, Lösa stegar eller Lådor och slang. Vattenkanon: På taket, Fram eller Ingen (då sprutar vattnet från fronten). Ränder: Rutor, Vit rand, Lågor eller Guld. Besättning: Brandmän, Branddjur eller Tomt. Flikarna Vinge och Huv finns inte på brandbilen. |
| Tuner | 🌸 Tuning | Dekaler: Inga, Blixt, Körsbärsblom, Vågor, Rymden eller Klistermärken. Kjolpaket: Inget, Gata eller Breda skärmar. Avgasrör: Ett grovt, Fyra rör eller Raketrör. Hjulvinkel: Raka, Lite lutade eller Mycket lutade. Färg på däckröken: åtta färger. |
| Buss | 🚏 Linjen | Linjeskylt: 1 Centrum, 4 Stranden, 7 Zoo, 12 Lekparken, 23 Flygplatsen eller 99 Specialtur, med orange LED-text på sidan ovanför de främre rutorna och numret längst fram. Passagerare: Inga, Djur (katt, björn, kanin, groda, gris och hund) eller Figurer (glada människor med olika hår och mössor) i rutorna. Bussen: Vanlig, Dubbeldäckare (en övervåning med åtta rutor och fler passagerare; takdelar, vinge och huv sitter på övervåningens tak, och miniatyrerna i flikarna Tak, Vinge och Huv zoomar dit) eller Ledbuss (en bakre vagn med sex rutor, eget hjul och en bälg i mitten; bilden blir bredare). |
| Formelbil | 🏁 Stallet | Stallfärger: Enfärgad, Pilen, Tvåfärgad eller Ränder, i en andra färg som väljs i gruppen Andra färgen (åtta färger). Startnummer: Inget, 1, 7, 11, 44 eller 77; med dekoren Racing står numret i dekorens rundel, annars i en egen rundel. Däck: Mjuka (röd ring på däcket), Medium (gul), Hårda (vit) eller Regn (blå ring och mönster), som i riktig formelracing. Hjälm: åtta färger. Kamera: Ingen eller en kamera ovanför luftintaget. |

**Garaget.** Startsidan har två delar: 🏠 Garaget med sex platser och 🔧 Bygg en ny bil med de åtta biltyperna. Klar! parkerar bilen i garaget: på samma plats om den hämtades därifrån, annars på första lediga plats, och en notis säger vilken plats. Är alla sex platser fulla står det att man först måste ta bort en bil. En bil som hämtats från garaget hålls i synk med sin plats medan man bygger vidare. En plats visar bilen och dess nummer och typ; ett tryck öppnar bilen. 🗑 i hörnet tar bort bilen: första trycket visar Ta bort?, andra tar bort (efter 3 sekunder utan andra tryck återgår knappen). Garaget sparas på enheten.

**↺ Grundbil.** Knappen i verkstadens överkant återställer bilen man bygger till hur den såg ut från början: färg, dekor, delar, lampor, motor, bilens egen flik, höjd och hjul. Tank och batteri fylls och leran försvinner. Första trycket gör knappen röd med texten Säker?; ett andra tryck inom 3 sekunder återställer. Garaget och stjärnorna rörs inte. Är bilen hämtad från garaget står det Tryck Klar! för att spara den i garaget, och platsen i garaget ändras först när man trycker Klar!; går man tillbaka till garaget utan att trycka Klar! ligger den gamla bilen kvar där. Knappen syns inte när man kör eller tvättar.

**Klar!** tar en kort blixt, som ett foto, visar Vilken bil!, parkerar bilen i garaget och anropar att spelet är klart.

### Köra i världen

Knappen 🏁 Kör! i verkstan tar med bilen ut i en enkel 2D-värld sedd från sidan. Panelen med flikarna göms, och uppe finns ← Verkstan för att åka tillbaka och en knapp för dag och natt. Alla kontroller finns kvar: START, gaspedal, lampor, blinkers, ljus på taket, bränslemätare och tankning, och en röd bromspedal tillkommer.

**Världen.** En väg med vita mittlinjer som går i lugna kullar, platt vid starten och sedan med högst cirka 15 graders lutning. Man åker genom fyra landskap efter varandra: landet (lador, kor, höbalar, staket och vindkraftverk), stan (höghus, färgglada hus och kyrka), kusten (hav, segelbåtar, fyr och sjöbodar) och skogen (granar, stenar och älgar). Varje landskap är 7 000 enheter långt, ungefär en kvarts minut i hög fart, och efter skogen kommer landet igen. Längst bort syns fjäll med snö, och på himlen sol, moln och fåglar. Lagren rör sig i olika takt, så att det känns djup. Världen fortsätter åt båda hållen så långt man kör och ser likadan ut nästa gång. Kameran följer bilen i sidled men inte i höjdled, utan skakningar.

**Dag och natt.** Knappen 🌙 Natt eller ☀️ Dag byter. På natten är himlen mörkblå med måne och stjärnor, landskapet mörkare, fyren sveper med sitt ljus, eldflugor lyser på landet och i skogen, husens fönster och gatlyktorna lyser med ljuspölar på vägen, och med halvljus eller helljus tända lyser strålkastarna upp vägen framför bilen; helljuset når nästan dubbelt så långt. Ett tänt blåljus ger ett mjukt blått sken runt taket som växlar mellan vänster och höger lampa i takt med blinkningen, och ett tänt varningsljus ett orange sken som blinkar med lampan; båda färgar också vägen runt bilen. Skenet syns bara på natten. Valet sparas.

**Köra.** Motorn måste vara igång för att gasen ska fungera. Bilen lutar med vägen och hjulen snurrar i takt med farten. Förbränningsmotorerna växlar automatiskt i fem steg, så motorljudet stiger och faller som i en riktig bil. Släpper man gasen rullar bilen ut. Backarna gör bilen långsammare uppför och snabbare nedför. Stannar man i en backe och släpper bromsen rullar bilen nedför backen: framåt i en nedförsbacke och bakåt i en uppförsbacke (i svaga backar bara sakta, eftersom rullmotståndet nästan tar ut lutningen). Tidigare rullade den åt fel håll, uppför; det rättades i november 2026. På dator fungerar även höger piltangent som gas och vänster som broms.

**Hastighetsmätare.** I körläget finns en rund hastighetsmätare bredvid varvräknaren, ritad på samma sätt: 0–240 km/h med siffror var 40:e km/h, en blå visare, farten i siffror i mitten och under den växeln: 1–5 för förbränningsmotorerna, E för elmotorn och R när bilen backar på liten nivå, eller vald växel på stor nivå (P, R, N, eller D med växelnummer, till exempel D3).

**Liten nivå: automatiskt.** Gasen kör framåt. Bromsen stannar bilen; håller man kvar bromsen 0,7 sekunder efter att bilen har stannat backar den sakta, högst 30 km/h.

**Stor nivå: växelväljare P R N D.** Bredvid hastighetsmätaren finns fyra knappar. Bilen står i P när man kör ut, och vald växel läses upp.

| Läge | Vad händer |
| --- | --- |
| P, Parkera | Bilen står låst. Gasen varvar bara motorn. |
| R, Back | Gasen kör bakåt, högst 30 km/h. |
| N, Neutral | Gasen varvar motorn men driver inte bilen; den rullar fritt i backarna. |
| D, Kör | Gasen kör framåt med fem automatiska växlar. |

Bromsen stannar bilen i alla lägen men backar aldrig. P och R går bara att välja när bilen nästan står still (under 5 km/h), och D inte när bilen rullar bakåt; annars står det Stanna bilen först! och växeln blir kvar. På dator byter tangenterna P, R, N och D växel.

**Motorerna kör olika:**

| Motor | Toppfart cirka | Acceleration |
| --- | --- | --- |
| Elmotor | 180 km/h | Snabbast |
| V6 | 160 km/h | Medel |
| V8 | 180 km/h | Snabb |
| V12 | 205 km/h | Snabbare |
| Diesel | 120 km/h | Segast |

Toppfarten nås bara på plan mark i långa raksträckor; efter 3 sekunder med full gas hade en elbil 137 km/h, en V12 135, en V8 120 och en diesel 75 vid provkörning.

**Saker längs vägen.** Efter en kort startsträcka kommer något ungefär var 560:e enhet, på samma ställen varje gång: stjärnor, ramper, vattenpölar, lerpölar och djupa vattenpölar. Stjärnorna är gula med sken och samlas när bilen kör förbi; en räknare ⭐ uppe till höger visar alla stjärnor man har samlat, och den sparas. Var tionde stjärna läses antalet upp. Ramperna är gula med svarta kanter och en del av vägen: kör man sakta åker bilen bara upp och ned, men kommer framhjulet till rampens topp i drygt 60 km/h eller mer lyfter bilen och flyger en bit. Högt upp efter varje ramp sitter en stjärna som bara går att ta i ett hopp (Wow, vilket hopp!). Hårda landningar säger Duns!. Pölarna stänker med ljud när hjulen kör igenom. Lerpölar gör bilen lerig, och bilen blir lite smutsig av att köra långt. Djupa vattenpölar bromsar bilen till under halva farten (Plask! Så djupt!), utom för SUV:n med snorkel (Snorkeln klarar det!).

**Biltvätten.** Leran syns som bruna fläckar längs karossens nedre del, med tolv fläckar per bil som var och en kan vara mer eller mindre lerig. När bilen är lerig står det Bilen är lerig! Tvätta den i verkstan, och i verkstaden visas knappen 🧽 Tvätta. Där döljs kontrollerna och längst ned finns 🧽 Skum, 🚿 Vatten och Klar. Man drar med fingret över bilen: skum lägger vita skumbubblor, och vatten sköljer bort skum och lera med droppar. En skummad fläck blir ren direkt när man sköljer, medan vatten utan skum bara tar bort leran långsamt. När allt är rent glittrar bilen, och det står Skinande ren!. Leran sparas med bilen, även i garaget.

**Bränsle.** Tanken eller batteriet förbrukas medan man kör, efter varvtalet. Tar det slut stannar motorn och bilen rullar ut. Man kan bara tanka när bilen står still och motorn är avstängd; annars står det Stanna bilen först! eller Stäng av motorn först!.

**Åksjuka.** Världen rullar i sidled när man kör. Den är lugn och utan skakningar, men för den som lätt blir åksjuk i bilen kan det vara klokt att inte köra länge åt gången.

**Paus och sparat läge.** Låses iPaden stängs motorn och sirenen av. Vald biltyp och alla fem fordonens uppsättningar sparas efter varje ändring. Spelet är detsamma på båda nivåerna.

## Spel: Koppla ihop

Dra streck mellan prickar med samma färg. Färgerna är röd, blå, gul, grön, orange, lila och rosa, och färgens namn läses upp när man börjar dra.

### Liten nivå: fria streck

Prickarna ligger utspridda, minst en bit från varandra och från kanten. Barnet sätter fingret på en prick och drar ett streck dit fingret går; släpps det på pricken med samma färg dras strecket ända in, båda prickarna studsar till och en ton spelas. Släpps det någon annanstans försvinner strecket. Strecken får korsa varandra. Börjar man på en prick som redan är kopplad tas det gamla strecket bort. När alla par är kopplade visas Bra jobbat! och Nästa ger en ny omgång. Omgångarna har 2, 3, 3, 4, 4 och 5 par och börjar sedan om; prickarnas lägen och färger slumpas varje gång. Börja om tar bort strecken i omgången.

### Stor nivå: rutnät där strecken inte får korsa

Ett rutnät där strecken går från ruta till ruta, upp, ned eller åt sidan, och inte får korsa varandra. Man börjar på en prick, eller på ett eget streck för att fortsätta därifrån. Drar man tillbaka i sitt eget streck kortas det. Ett streck stannar om nästa ruta upptas av en annan färgs streck eller prick, med en låg ton, och det stannar när det nått sin andra prick. Rutor som ett streck går genom färgas svagt i streckets färg, och kopplade par får tjockare streck och kant på prickarna.

**Banor.** 12 banor: 1–4 är 5 × 5 med 3–4 färger, 5–8 är 6 × 6 med 4–5 färger och 9–12 är 7 × 7 med 5–6 färger. Knapparna 1–12 uppe väljer bana; klara banor är gula och den valda har en blå ring. Börja om tar bort strecken på banan.

**Klart.** När alla par är kopplade visas Alla ihopkopplade! på ett kort mitt i bilden, och är dessutom varje ruta fylld kommer en extra rad: ⭐ Hela rutnätet är fyllt! ⭐. Nästa bana leder vidare; efter bana 12 börjar man om från bana 1. Vilken bana man är på och vilka som är klara sparas.

**Hur banorna togs fram.** Ett program drog en slumpad slingrande väg genom alla rutor i rutnätet och delade den i lika många bitar som färger, var och en minst 3 rutor och högst halva rutnätet, och där de två prickarna inte ligger bredvid varandra. Bitarnas ändar blev prickarna. Därför går varje bana att lösa, och det finns alltid en lösning som fyller hela rutnätet. Alla 12 banor har lösts i en riktig webbläsare med fingerdrag.

## Spel: Kontrollpanelen

En "busy board" där det inte är självklart vad som styr vad. Reglagen (knappar, vred, brytare, spak, reglage och knappsats) och det de styr (lampor, fläkt, varningsljus, klocka, trafikljus, kugghjul, lysdioder, visare och display) sitter ihop i moduler, varje sak med sitt reglage. Kopplingen är fast, så samma reglage styr alltid samma sak: varje gång ett reglage används blinkar en gul ring kort runt brickan som påverkades. Det finns inget rätt eller fel, men när barnet har provat alla reglage minst en gång visas Du har provat allt! 🎉 med en fanfar, och spelet anropar att det är klart. Allt ritas av spelet, och alla ljud skapas av enheten. Panelen ser ut som en riktig manöverpanel: plattan är hammarlackad, varje modul är en skiva av borstat aluminium med skruvar och en skylt som lyser när strömmen är på, och maskinerna sitter i försänkta nischer. Lampor, knappar, vred, spakar, klocka, kugghjul, fläkt, trafikljus och sakerna på bandet är 3D-modeller med glas, krom och skuggor, som har renderats till bilder i förväg. Spelet visar bara de färdiga bilderna och behöver ingen 3D-grafik i enheten. Grafiken gjordes om i december 2026 (version 72).

**Det som styrs och reglagen:**

| Det som styrs | Styrs av | Vad händer | Nivå |
| --- | --- | --- | --- |
| Lampor, 4 på liten och 6 på stor nivå (röd, blå, gul, grön, vit, orange) | Fyrkantiga tryckknappar (2 respektive 4) och vippbrytare (2), en per lampa | Lampan tänds och släcks; knapparna ger en ton, brytarna ett klick | Båda |
| Fläkten | Vred med fyra lägen | Fläkten snurrar i tre farter med mjuk start och stopp och ett sus som blir starkare | Båda |
| Varningsljuset | Stora röda knappen | Snurrar och blinkar i 3 sekunder, med sirén | Båda |
| Ringklockan | En tryckknapp | Klockan skakar och låter pling plong | Båda |
| Trafikljuset | En tryckknapp | Rött, gult och grönt i tur och ordning; Stopp, Vänta och Kör läses upp | Båda |
| Kugghjulen | Spak | Två kugghjul snurrar åt var sitt håll, med motorbrum | Stor |
| Lysdiodstapeln | Skjutreglage | 8 lysdioder tänds, gröna, gula och röda överst, med stigande ton | Stor |
| Visarmätaren | Vred med sex lägen | Visaren glider till motsvarande läge, med rött fält i toppen | Stor |
| Displayen | Knappsats med 0–9, C och ✓ | Siffrorna visas (de 4 senaste) och läses upp; ✓ läser upp hela talet och C suddar | Stor |

**Moduler.** Panelen ser likadan ut varje gång, och varje sak sitter ihop med sitt reglage i en egen modul med namn. Först kommer STRÖM med nyckeln, kraftmätaren, på stor nivå säkringen, och NÖDSTOPP. Sedan LAMPOR, där lamporna ligger på en rad med sin knapp eller brytare direkt under; knapparna har samma färg som lampan de tänder. Därefter FLÄKTEN (fläkt och vred), VARNINGSLJUSET (varningsljus och stora röda knappen), KLOCKAN (klocka och knapp), TRAFIKLJUSET (trafikljus och knapp) och TRANSPORTBANDET (band, spak och på stor nivå ett vred för farten), och på stor nivå även KUGGHJULEN (kugghjul och spak), LYSDIODERNA (lysdiodstapel och reglage), VISAREN (visarmätare och vred) och DISPLAYEN (display och knappsats). LJUSHJULET finns på båda nivåerna: på liten nivå på första raden bredvid lamporna, på stor nivå sist, bredvid displayen. Lamporna har kromad ram och glasskimmer och knapparna är fyrkantiga, så att det syns vad som är lampa och vad som är knapp. När strömmen är av (nyckeln av eller säkringen ute) mörknar sakerna men inte reglagen.

**Ljushjulet.** Ett vred i en större bricka med tio färgade lysdioder i en ring runt omkring sig, i regnbågens färger från röd högst upp och medsols. Vredet har sex lägen, som de andra vreden: tryck för nästa läge eller vrid. I läge 0 är alla lysdioder släckta. I läge 1–5 lyser en lysdiod i taget och ljuset går runt, runt: när nästa tänds släcks den förra. Ju längre vredet är vridet, desto fortare går det: cirka 2, 3, 5, 8 och 13 steg per sekund. Vid varje varv hörs ett litet pling. Ljushjulet drar 30 W per läge, högst 150 W, och stannar när nyckeln är av eller säkringen har gått.

**Transportbandet.** Ett band på rullar mellan två trälådor; längre band har fler rullar. I början ligger sex saker i vänster låda: en kartong, ett äpple, en fotboll, en nalle, en bil och ett paket. Bandet styrs med en spak med tre lägen, märkta ▶ (framåt, överst), ■ (stopp, mitten) och ◀ (bakåt, nederst); tryck högt, i mitten eller lågt på spaken. Framåt tas en sak i taget ur vänster låda när det finns plats på bandet, åker åt höger och ramlar ned i höger låda med ett plopp; bakåt åker sakerna tillbaka på samma sätt. Rullarna snurrar och bandets yta rör sig. När alla sex har hamnat i höger låda spelas en fanfar och rösten säger Allt är flyttat!, och när alla är tillbaka till vänster Allt är tillbaka!. Det finns alltid sex saker; lådorna visar dem staplade. På liten nivå går bandet i en fart (alla sex flyttas på cirka 7–9 sekunder). På stor nivå finns dessutom ett vred med tre lägen för farten (vid högsta fart cirka 3 sekunder). Bandet drar 40 W per fartläge när det går och stannar vid nödstopp, när nyckeln är av och när säkringen går; sakerna ligger då kvar där de är.

**Nyckeln.** På båda nivåerna sitter en nyckelbrytare först i modulen STRÖM: en mässingscylinder med en nyckel, märkt AV och PÅ, och en liten lampa. Panelen startar med nyckeln på AV: panelen med lampor och maskiner är mörk, kraftmätaren visar 0 W och nyckelns bricka lyser svagt gult för att visa var man ska börja. Ett tryck vrider nyckeln till PÅ: det låter som när en maskin startar, lampan vid nyckeln blir grön, rösten säger Panelen är på! och allt tänds som reglagen står. Ett nytt tryck vrider tillbaka till AV med ett nedåtgående ljud och Panelen är av.

Med nyckeln av fungerar ingenting: knapparna ger bara ett dovt klick och nyckelns bricka blinkar till som ledtråd. Brytare, vred, spak och reglage går att flytta och kommer ihåg sina lägen, så att det som står på tänds när nyckeln vrids på. Tryckknapparna, röda knappen, ringklockan, trafikljuset och knappsatsen gör ingenting och kommer inte ihåg tryck. Nyckeln räknas inte bland reglagen man ska prova, och NÖDSTOPP vrider den till AV. Säkringen på stor nivå kan bara gå när nyckeln är på.

**Kraftmätaren.** I modulen STRÖM finns en kraftmätare med en blixt, en visare och siffror i watt som visar hur mycket el allt drar just nu. Skalan går till 600 W på liten nivå och 1 000 W på stor nivå, där fältet över 750 W är rött och siffrorna blir röda nära gränsen.

| Sak | Watt |
| --- | --- |
| Lampa (även disco och regnbåge) | 60 |
| Fläkten | 40 per läge, högst 120 |
| Ljushjulet | 30 per läge, högst 150 |
| Transportbandet, när det går | 40 per fartläge (liten nivå 40, stor nivå 40–120) |
| Varningsljuset (röda knappen eller polisljus) | 100 |
| Trafikljuset, när det lyser | 30 |
| Kugghjulen | 150 |
| Lysdioderna | 10 per tänd lysdiod, 80 vid ljusjakt |
| Visaren | 20 per läge på vredet, högst 100 |
| Displayen, när den visar siffror | 10 |

**Säkringen (stor nivå).** Drar panelen mer än 750 W slår säkringen ifrån: det låter som när strömmen går, panelen med lampor och maskiner blir mörk, allt stannar och släcks, kraftmätaren visar 0 W och en röd, pulserande knapp SÄKRING på reglagepanelen visar vad som hänt. Rösten säger Säkringen gick! Tryck på säkringen för att få tillbaka strömmen. Så länge säkringen är ute händer ingenting när man trycker på reglagen, bara ett dovt klick, men brytare, vred och reglage kommer ihåg sina lägen. Ett tryck på SÄKRING slår på strömmen igen, och allt tänds som reglagen står. Säkringen räknas inte bland reglagen man ska prova.

**Hemliga kombinationer.** Vissa lägen samtidigt ger något extra, alltid samma kombinationer. Uppe står ⭐ Hemligheter: 0 av 3 (liten nivå) eller 0 av 6 (stor nivå). Första gången en kombination hittas spelas en fanfar, räknaren studsar och rösten säger Du hittade en hemlighet! (Du hittade alla hemligheter! för den sista). Effekten varar så länge kombinationen står kvar.

| Nivå | Kombination | Vad som händer |
| --- | --- | --- |
| Liten | Brytare 1 och brytare 2 på | Deras två lampor blir disco och skiftar färg hela tiden |
| Liten | Trafikljuset grönt och fläkten igång | Fläktbladen blir gröna |
| Liten | Fläkten på högsta fart och lampan som knapp 2 styr tänd | Varningsljuset blir ett blått polisljus som snurrar |
| Stor | Brytare 1 och spaken på | Den vita lampan, som brytare 1 styr, lyser gult |
| Stor | Alla fyra knapplamporna tända | Regnbåge: de fyra lamporna skiftar färg |
| Stor | Fläkten på högsta fart och trafikljuset rött | Blått polisljus |
| Stor | Reglaget högst upp och visarvredet på sista läget | Lysdioderna kör ljusjakt upp och ned och visaren darrar |
| Stor | Knappsatsen 1 2 3 ✓ | Displayen visar HEJ! och alla lampor blinkar i regnbågens färger i 3,5 sekunder |
| Stor | Mer än 750 W | Säkringen går, se ovan |

**Säkringen slås på med allt avslaget.** När säkringen slås på igen är alla reglage avslagna: brytare och spak nere, alla vred och reglaget på noll, trafikljuset och displayen nollställda. Nyckeln står kvar på PÅ, så strömmen kommer tillbaka direkt men ingenting startar av sig självt; rösten säger Strömmen är tillbaka! Allt är avslaget. Hittade hemligheter räknas tills spelet stängs; de sparas inte.

**Vreden** vrids genom att dra runt dem, eller ett läge i taget genom att trycka; efter sista läget börjar de om från noll. Reglaget dras upp och ned eller trycks där man vill ha det.

**NÖDSTOPP** sitter i modulen STRÖM under nyckeln: en stor röd svampknapp på en gul platta med texten NÖDSTOPP. Ett tryck stänger av alla reglage (brytare och spak nere, alla vred och reglaget på noll, trafikljuset och displayen nollställda), släcker och stannar allt och bryter strömmen genom att vrida nyckeln till AV, som ett riktigt nödstopp. Knappen trycks in med ett tungt klonk och ett nedåtgående ljud, och rösten säger Nödstopp! Allt är avstängt. Nödstoppet fungerar alltid, även när strömmen redan är av, och räknas inte bland reglagen man ska prova. Det ersätter knappen Stäng av allt som tidigare satt uppe till höger. Nyckeln sitter överst till vänster i STRÖM med nödstoppet under, den runda kraftmätaren i mitten och på stor nivå säkringen till höger.

**Utseende och storlek.** Panelen anpassar brickornas storlek efter skärmen den visas på: det finns tre färdiga indelningar i rader per nivå, och spelet väljer den som ger störst brickor. Modulerna fyller alltid hela bredden, och transportbandet blir så långt som raden tillåter. Därför kan modulerna ligga i olika ordning i liggande och stående läge. Allt på panelen skalas med brickan, som är högst 168 punkter bred. På en liten skärm i liggande läge rullar panelen i höjdled. Storleken räknas om när fönstret ändras eller iPaden vrids. Exempel: på en iPad i liggande läge blir brickorna cirka 104 punkter breda på liten nivå och 76 på stor; i stående läge 112 respektive 82. Trafikljuset är två brickor högt, och kraftmätaren, visarmätaren, displayen och ljushjulet är två brickor breda och höga.

**Skylten och prickarna.** Ovanför trafikljusets knapp sitter en ljusskylt som visar ordet som läses upp: STOPP, VÄNTA eller KÖR. Under siffrorna på displayen lyser lika många prickar som den senast tryckta siffran, så att barnet kan räkna dem. Knappen under en tänd lampa lyser i lampans färg.

## Spel: Masken

Barnet styr en mask till frukterna så att den blir längre (som det klassiska Snake). Masken dör aldrig: den går genom väggarna och kommer ut på andra sidan, och krockar den med sig själv biter den bara av svansen där och kör vidare. Masken är en blank grön slang med gula prickar, skugga och ett huvud med glans, rosa kinder, ögon med ljuspunkt och ett leende som tittar åt det håll den kör. Frukten guppar lite och har ett ljust sken och en skugga, stenarna är grå med glans, och gräsmattan har strån och en ram av jord. Gräsmattan ritas en gång per storlek. Grafiken uppgraderades i december 2026.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Spelplan | 12 × 9 rutor | 16 × 12 rutor |
| Fart | Ett steg var 0,33 sekund | Ett steg var 0,21 sekund |
| Frukter till mätt | 10 | 20 |
| Stenar | Inga | 7 |

**Styra.** Pilknapparna bredvid spelplanen, svep på spelplanen eller piltangenterna. Masken kan inte vända rakt bakåt. Masken står still tills barnet trycker på en pil första gången.

**Frukterna** är äpple, päron, banan, jordgubbe, vindruvor, apelsin, vattenmelon och körsbär, och räknaren uppe visar till exempel 🍎 4 av 10. Varje frukt ger en ton som blir lite ljusare för varje frukt.

**Stenar** (stor nivå) ligger aldrig i startraden. Kör masken mot en sten stannar den med ett dovt ljud tills barnet svänger.

**Mätt.** När sista frukten är äten visas Masken är mätt! med en fanfar, spelet anropar att det är klart och Spela igen startar en ny omgång. Inget sparas mellan omgångarna.

## Spel: Murbrytaren

Barnet flyttar en platta i sidled med fingret och studsar en boll mot färgade klossar (som det klassiska Breakout). Missar man bollen kommer en ny på plattan med texten Ny boll!; det finns inga liv som tar slut. Ett tryck skjuter iväg bollen. Var bollen träffar plattan avgör studsvinkeln, så att barnet kan sikta. Klossarna är blanka med toning, fasad kant, glansrand och skugga; de tåliga klossarna på stor nivå är mörkare med nitar och får en spricka efter första träffen. Stjärnklossen lyser. Plattan är blank guld (blå när den är bred) med ett sken under, bollen är blank med en svans bakom sig (eldig med glöd under Eldboll) och gnistorna glöder. Bakgrunden är en stjärnhimmel med färgade nebulosor. Bakgrunden och varje sorts kloss ritas en gång per storlek. Grafiken uppgraderades i december 2026.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Plattans bredd | 230 av 800 | 140 av 800 |
| Bollens fart | 300 per sekund | 430 per sekund |
| Klossar | En träff | Mörkare kant kräver två träffar; efter första träffen får klossen en spricka |

**Banorna.** Sju banor: 1 Första muren (bara två korta rader, så att barnet förstår vad spelet går ut på), 2 Regnbågen, 3 Hjärtat, 4 Bilen, 5 Glada gubben, 6 Fisken och 7 Stålmuren. Banorna låses upp en i taget: man måste klara en bana för att komma till nästa, även i spellabbet. Knapparna uppe byter bana; låsta banor visar ett lås 🔒 och går inte att trycka på, och klarade banor blir gula. Nivåns klarade banor och aktuell bana sparas; den som redan hade klarat banor före december 2026 får Första muren räknad som klar och behåller sina klarade banor. Stålmuren har stålklossar i borstat stål med nitar och gul-svarta varningsränder. De går inte att krossa, bollen studsar alltid på dem (även eldbollen) och de behöver inte bort för att klara banan; en hylla av stål med två luckor skyddar de övre raderna, så att bollen måste in genom luckorna. Stjärnklossar hamnar aldrig på stål, och den osynliga hjälpen siktar aldrig på stål. När alla klossar är borta visas Hela muren är borta! och knappen Nästa bana (Alla murar är borta! och Börja om från bana 1 efter den sista).

**Stjärnklossar.** Från bana 2 har fyra klossar per bana en vit rund bricka med en stjärna ⭐ som pulserar lite. Bana 1 (Första muren) har inga. Stjärnklossarna sitter på samma ställen varje gång banan spelas (en fast slumpföljd per bana), och de fyra effekterna fördelas så att varje bana har en av varje. När en stjärnkloss krossas händer något direkt, utan att något behöver fångas, med ett glatt ljud och stor text:

| Effekt | Vad som händer | Hur länge |
| --- | --- | --- |
| 🔵 Fler bollar! | Två nya bollar skjuts ut från den boll som är högst upp, åt lite olika håll (högst sex bollar samtidigt) | Tills bollarna försvinner |
| ↔️ Bred platta! | Plattan blir 1,5 gånger så bred och ljusblå | 15 sekunder |
| 🔥 Eldboll! | Bollarna blir orange och går rakt igenom klossarna och krossar dem direkt, även tvåträffsklossar | 8 sekunder |
| 🐢 Långsam boll! | Bollarna går med 65 % av farten | 12 sekunder |

Aktiva effekter med tid visas uppe till vänster på spelplanen, till exempel ↔️ 9, med sekunder kvar. Med flera bollar i spel gör det inget att en försvinner; en ny boll kommer först när alla har försvunnit. Effekterna nollställs när en bana startas. Kontroll med autopilot: alla banor går fortfarande att klara på båda nivåerna, och alla fyra effekter utlöses på banorna 2–5.

**Osynlig hjälp.** Har ingen kloss träffats på 12 sekunder siktar nästa studs mot plattan mot en av de kvarvarande klossarna, så att bollen aldrig fastnar i ett mönster som missar de sista klossarna. Kontroll med autopilot: alla fem banor går att klara på båda nivåerna, på mellan cirka 100 och 200 sekunder.

**Styra** går även med piltangenterna och mellanslag på dator.

## Spel: Husdjuret

Barnet får ett eget djur att ta hand om (som Tamagotchi). Djuret dör aldrig och blir aldrig sjukt; om det har fått för lite blir det bara lite ledset och visar i en pratbubbla vad det helst vill ha. Grafiken ritades om i december 2026 (version 64): djuret följer bollen, maten och fingret med blicken, blinkar och viftar på svansen, och utanför fönstret är det ungefär lika ljust eller mörkt som i Stockholm just då. Djur som sparats i en äldre version finns kvar med namn och behov men ser ut som djuret för sin färg. Djuret sparas under resan och är gemensamt för båda nivåerna på samma enhet, och för spellabbet och appen när de körs från samma adress. Under resan finns Husdjuret på hyllan hela tiden, från start till slut, utanför turordningen; Slås reglaget Spel av döljs även det.

**Kläcka.** Första gången väljer barnet ett av sex ägg med olika färg och mönster. I varje ägg bor ett eget djur: rosa är en kanin, blått en björn, grönt en drake, gult ett lejon, lila en katt och orange en räv. Sedan knackar barnet på ägget: det gungar och får sprickor, och efter fjärde knackningen flyger skalet isär och djuret tittar fram i boet. Djuret frågar Vad ska jag heta? och barnet väljer bland Bubbel, Pippi, Knatte, Mysan, Pricken, Fluffe, Totte och Smulan.

**Behoven** visas som staplar uppe: mat 🍎, lek ⚽, sömn 💤 och (bara på stor nivå) bad 🛁. Grön stapel är bra, gul halvbra, röd låg. Behoven minskar med tiden även när spelet är stängt, men aldrig under 5 %:

| Behov | Minskar per timme (stor nivå) |
| --- | --- |
| Mat | 10 |
| Lek | 14 |
| Sömn | 8, efter klockan 19 nästan dubbelt |
| Bad | 6 |

På liten nivå minskar allt med 60 % av det. Är genomsnittet minst 65 % ler djuret, minst 40 % har det rak mun och annars är det ledset. Är något behov under 40 % visar pratbubblan det lägsta.

**Ta hand om djuret:**

- **Mata:** välj äpple, morot, banan eller kaka; maten flyger till munnen och djuret tuggar så att det smular (+30 mat, kakan +20 mat och lite lek). Är djuret mätt skakar det på huvudet och säger Jag är mätt!
- **Leka:** en boll dyker upp; tryck på den så flyger den till djuret, som hoppar och nickar iväg den (+12 lek, lite trött).
- **Sova:** rummet blir mörkt, ljusslingan tänds, djuret kryper ned under täcket i sin korg och Z svävar upp; sömnen fylls på tills djuret är utvilat eller man trycker på Sova igen.
- **Bada** (stor nivå): djuret får smutsfläckar när badstapeln är låg. Det sätter sig i badkaret; gnugga på det med fingret så kommer skum och bubblor och fläckarna försvinner; när det är helt rent säger det Ren och fin!
- **Klappa:** ett tryck på djuret får det att hoppa och fnissa (+3 lek).

**Växa.** Efter 20 omvårdnader (matning, kastad boll, utvilad, rent) växer djuret: det blir större och får en liten antenn med en guldstjärna, och rösten säger att det har vuxit. Spelet anropar att det är klart när djuret växer och när alla behov är minst 80 %.

## Spel: Tornet

Tornet i Hanoi anpassat för barn: flytta hela tornet av ringar från den vänstra pinnen till pinnen med flaggan 🏁, en ring i taget. En större ring får inte ligga på en mindre. Ringarna har regnbågens färger, minst röd och störst blå, och en groda 🐸 sitter vid målpinnen.

| Nivå | Antal ringar | Minsta antal drag |
| --- | --- | --- |
| Liten | 2, sedan 3 | 3 respektive 7 |
| Stor | 3, sedan 4, sedan 5 | 7, 15 respektive 31 |

Knapparna uppe väljer antal ringar. Nästa storlek är låst (🔒) tills den förra är klarad; klarade blir gula.

**Flytta en ring.** Tryck på en pinne så lyfts den översta ringen upp ovanför pinnen; tryck på en annan pinne så läggs den där. Ett tryck på samma pinne lägger ned ringen igen. Det går också att dra ringen med fingret och släppa den över en pinne.

**Regeln lärs av spelet.** Försöker man lägga en större ring på en mindre skakar ringen och glider tillbaka med ett mjukt ljud. Inget straff och ingen text.

**Ledtråd.** Har barnet inte flyttat något på 5 sekunder (liten nivå) eller 8 sekunder (stor nivå) lyser ringen som bör flyttas och pinnen den ska till. Ledtråden räknas fram från läget just nu och följer alltid kortaste vägen till målet, även om barnet har gått en omväg.

**Klart.** När alla ringar ligger på flaggpinnen hoppar grodan upp på tornet, en fanfar spelas och spelet anropar att det är klart. Slutrutan visar ⭐⭐ och till exempel 7 drag – så få som det går! om tornet flyttades på minsta antal drag, annars ⭐ och till exempel 11 drag. Det går på 7. Det finns ingen gräns för antalet drag. Knappen går till nästa storlek eller Spela igen. Läget och antalet drag sparas, så att ett påbörjat torn finns kvar.

## Spel: Pip

Ett enkelt plattformsspel i stil med de tidiga plattformsspelen, med en egen figur: Pip, en rund orange varelse med vit mage och öron. Pip springer och hoppar åt höger till flaggan i slutet av banan, samlar mynt och stöter i stjärnblock. Spelet rullar i sidled; den som lätt blir åksjuk bör spela en kort stund i taget.

**Inga liv och ingen tid.** Ramlar Pip ned i ett hål kommer han tillbaka på senaste säkra marken (där han stod stadigt) med texten Hoppsan!. Går Pip in i en snigel från sidan puttas han bakåt och blinkar en sekund, utan att något går förlorat.

**Styrning.** Knapparna ◀ och ▶ nere till vänster och den stora knappen Hoppa nere till höger; de är halvgenomskinliga så att banan syns igenom. På dator fungerar piltangenterna och mellanslag. Ju längre Hoppa hålls in, desto högre hopp. Hoppet är förlåtande: ett tryck strax före landningen räknas, och det går att hoppa en kort stund efter att ha sprungit över en kant.

**På banan:**

- **Mynt** som snurrar; springer eller hoppar Pip igenom dem plockas de. Räknaren uppe visar 🪙 och antalet.
- **Stjärnblock** (gula med ⭐): stöt i dem underifrån med huvudet så hoppar ett mynt ut och blocket blir brunt. Tegelblock säger bara bonk.
- **Sniglar** (stor nivå): kryper sakta och vänder vid väggar och kanter. Hoppar Pip på en snigel plattas den till och ger ett mynt. En snigel på ett block ramlar av om Pip stöter i blocket underifrån.
- **Trappor, stubbar och moln** att hoppa upp på, och **hål** att hoppa över.

| Bana | Namn | Innehåll |
| --- | --- | --- |
| 1 | Ängen | Platt mark, två hål, block, en stubbe och en liten trappa |
| 2 | Trappan | Trappor upp och ned och hål mellan dem |
| 3 | Skogen | Stubbar i olika höjd att hoppa över |
| 4 | Molnen | Moln att hoppa mellan över stora hål |

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Fart | Lugnare (210) | Snabbare (260) |
| Hål | Högst 2 rutor | Högst 3 rutor |
| Sniglar | Inga | 2–4 per bana |

Hoppet räcker cirka 3,8 rutor långt på liten nivå och 4,7 på stor, och cirka 3,7 rutor högt, så alla hål och stubbar har marginal. Kontroll med en robot som springer åt höger och hoppar vid väggar, hål och sniglar: alla fyra banor går att klara på båda nivåerna, på cirka 20 sekunder för roboten.

**Bana klar.** När Pip når flaggan spelas en fanfar, slutrutan visar Bana klar! 🏁 och antalet mynt, och spelet anropar att det är klart. Knappen går till nästa bana (efter bana 4: Börja om från bana 1). Knapparna 1–4 uppe byter bana; klarade blir gula och sparas. Mynten sparas inte mellan banorna. Spelet passar bäst i liggande läge, där man ser längre framåt.

## Spel: Labyrinten

En mus 🐭 ska hitta genom labyrinten till osten 🧀. Musen börjar uppe till vänster och osten ligger nere till höger. Barnet drar musen med fingret längs gångarna; musen följer rutan under fingret om den går att nå på högst fyra steg utan att gå genom en vägg, så att den aldrig hoppar över väggar även om fingret rör sig fort. Ett tryck på en ruta nära musen fungerar också, och på dator piltangenterna. Mot en vägg händer ingenting. Miljön växlar för varje labyrint mellan fyra teman, och temats namn står bredvid numret (till exempel Labyrint 2 · Grottan): Häcken (gräsmatta med klippta ränder, gröna häckar med blad och blommor i gångarna, spåret som en grusgång), Grottan (stengolv, klippväggar och kristaller; musen bär en lykta som lyser upp omkring sig medan resten är dunkelt men syns, och spåret glöder), Isslottet (snögolv med glitter och väggar av blank is) och Rymden (stjärnhimmel med rutnät, metallväggar med lampor som lyser blått och ett spår som lyser turkos). Väggarna ritas som upphöjda murar med skugga och ljus ovankant, musen har en skugga och osten ligger på en tallrik. Golv och väggar ritas en gång per labyrint och storlek. Teman och grafik kom till i december 2026.

**Spåret.** Efter musen ritas ett blått spår. Går musen tillbaka suddas spåret, och kommer musen till en ruta där den redan har varit klipps spåret dit, som när man ritar med penna och suddar.

**Storlekar.** Labyrinterna växer för varje klarad, och numret står uppe (Labyrint 1, 2, …). Numret sparas per nivå.

| Nivå | Storlekar (rutor) | Vägar |
| --- | --- | --- |
| Liten | 4 × 3, 5 × 4, 5 × 5, 6 × 5, 7 × 5, sedan 7 × 6 | En enda väg till osten |
| Stor | 7 × 5, 8 × 6, 9 × 7, 10 × 7, 11 × 8, 12 × 8, sedan 13 × 9 | Flera vägar: minst en extra öppning per 20 rutor, minst två |

Labyrinterna skapas med en slumpgenerator med fast frö per nummer och nivå (recursive backtracker), så labyrint nummer 3 ser alltid likadan ut. Efter den största storleken blir varje ny labyrint lika stor men annorlunda. Knappen Ny labyrint hoppar till nästa nummer.

**Ledtråd.** Står musen still i 9 sekunder (liten nivå) eller 15 sekunder (stor nivå) lyser fyra gula prickar på de närmaste stegen längs kortaste vägen till osten. Prickarna försvinner när musen flyttas.

**Klart.** När musen når osten spelas en fanfar, rösten säger Mums! Musen hittade osten!, slutrutan visar Musen hittade osten! och spelet anropar att det är klart. Knappen Nästa labyrint startar nästa. Kontroll: alla storlekar på båda nivåerna går att lösa, och de stora har flera vägar.

## Spel: Hitta felen

Två tavlor i 3D som ser likadana ut, men inte riktigt. Tavlorna står bredvid varandra i liggande läge och ovanför varandra i stående. Barnet trycker där det ser en skillnad, i vilken av bilderna som helst. Rätt tryck ritar en gul ring runt skillnaden i båda tavlorna, en stjärna flyger upp till räknaren, och den ändrade tavlan blinkar mellan de två lägena så att barnet ser vad som skiljer. Fel tryck visar bara en vit ring som försvinner och ett mjukt ljud, utan straff. Uppe visas en stjärna per skillnad, som blir gul när den hittas.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Skillnader | 3 | 5 |
| Sorts skillnader | Bara tydliga: en sak som saknas eller en stor sak i annan färg | Minst två små och kluriga om det går: en bräda som saknas i staketet, färre ljus på tårtan, en fisk som simmar åt andra hållet |
| Ledtråd efter | 16 sekunder utan fynd, eller knappen Tips | 30 sekunder utan fynd, eller knappen Tips |

**Miljöerna.** Åtta miljöer: Trädgården, Stranden, Rymden, Havet, Vinterbyn, Byggplatsen, Kalaset och Dinosaurierna. De är byggda i 3D och renderade i förväg, och varje fel är renderat på sin plats så att ljus och skuggor stämmer. Varje miljö har 17–19 saker som kan ändras, 141 totalt. De fel som var med förra gången väljs sist. Bilderna ligger i mappen bilder (hf-tradgard.webp och så vidare). Skillnaderna väljs slumpvis varje gång bland dem, aldrig två som ligger ovanpå varandra, och det är slumpvis vilken av bilderna som har ändringarna. Samma miljö kan alltså spelas många gånger. Miljöerna kommer i tur och ordning, och var man är sparas.

**Ledtråd.** Har inget hittats på ett tag lyser ett gult sken med ett förstoringsglas kring området där en skillnad finns (området är större än skillnaden och lite förskjutet, så att barnet ändå får leta). Skenet försvinner vid nästa fynd.

**Klart.** När alla är hittade lagas tavlan så att båda blir likadana, det regnar konfetti, en fanfar spelas, rösten säger Du hittade alla! Nu är bilderna likadana. Slutrutan visar Du hittade alla! och spelet anropar att det är klart. Nästa bild går vidare till nästa miljö. Ny bild uppe byter direkt. Kontroll: 480 slumpade omgångar i alla åtta miljöer på båda nivåerna gav alltid rätt antal fel, och de som provades syntes i bilden och gick att trycka på.

## Spel: Färgminnet

Ett minnesspel i stil med Simon. Fyra stora knappar i en rund panel lyser i en ordning, och barnet trycker i samma ordning. Knapparna har var sin färg, ton och symbol: röd ★, blå ●, gul ▲ och grön ■, så att det fungerar även för den som har svårt att skilja vissa färger. Tonerna ligger i en dur-treklang, så att alla ordningar låter bra.

**Gången.** I mitten står Titta! medan knapparna lyser en i taget; under tiden går det inte att trycka. Sedan står det Din tur!, och en rad prickar visar hur långt barnet har kommit. Är hela ordningen rätt står det Bra! (eller Nytt rekord!), en kort fanfar spelas och ordningen blir en ton längre: samma ordning som förut plus en ny ton på slutet.

**Om det blir fel.** Det heter inte fel. I mitten står Det var den här! medan rätt knapp lyser lugnt två gånger med sin ton, sedan Vi tar en kortare, och en ny ordning börjar som är två toner kortare än den förra (aldrig kortare än startlängden). Inga ljud för misslyckande.

**Visa igen** (👀 uppe till höger) spelar upp ordningen en gång till när det är barnets tur, utan att något går förlorat.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Startlängd | 2 toner | 3 toner |
| Takt | En ton per 0,76 sekund | Börjar på cirka 0,55 sekund per ton och blir snabbare ju längre ordningen är, ned till 0,33 |
| Rösten säger rekordet | Från 4 i rad | Från 6 i rad |
| Spelet anropar att det är klart | Vid 5 i rad | Vid 8 i rad |

**Rekord** (🏆 uppe) är den längsta ordningen barnet har klarat på nivån, och det sparas under resan. På dator går det att spela med piltangenterna (upp = röd, höger = blå, vänster = gul, ned = grön) eller tangenterna 1–4.

## Spel: Tågbanan

En modelljärnväg från en röd station till vänster till slutstationen Framme till höger, med ängar, skog, hus, lador, kvarnar, kor och får runt omkring. Spelet byggdes ut och ritades om i december 2026. Rälsen däremellan har luckor, markerade med gul streckad ram och ett +. Barnet trycker i en lucka så läggs en rälsbit; varje nytt tryck vrider biten till nästa form: rak vågrät, rak lodrät och fyra kurvor. De bitar som redan ligger kan inte ändras; trycker man på dem vickar de lite.

**Rälsen som hänger ihop lyser.** Från stationen och så långt rälsen hänger ihop blir den grön, så att barnet ser hur långt det har kommit och var nästa lucka är. Tåget kör med redan medan man bygger, så långt rälsen räcker, och väntar vid nästa lucka, som visas med en röd pil. Det kör bara in på en bit som leder vidare på banan, så det kan inte fastna i en återvändsgränd. En bit som tåget har kört in på går inte att ändra. Djur väntar vid hållplatser längs vägen, 2 på liten och oftast 3 på stor nivå. Tåget stannar och de hoppar på av sig själva. Längs banan finns tunnlar som tåget försvinner in i, broar över vatten och vägar där bommarna fälls med blinkande lampor och pling. Vid slutstationen hoppar djuren av och jublar. När hela rälsen är klar tutar tåget. Farten styrs hela tiden med reglaget mellan 🐢 och 🐇, från stillastående till full fart. Tuta får djuren i landskapet att hoppa till, och Ånga släpper ut ett ångmoln; ett tryck på tåget tutar också. Slutrutan visar Tuut tuut! Framme!, spelet anropar att det är klart, Kör igen kör samma bana en gång till och Nästa bana startar nästa. Mitt tåg: varje klarad bana ger en ny vagn, tills man har alla tio: personvagn, timmervagn, glassvagn, djurvagn, tankvagn, cirkusvagn, blomstervagn, sovvagn, grävvagn och guldvagn. Man börjar med de två första. Under knappen 🚃 Mitt tåg väljer man lokets färg bland åtta och trycker på vagnarna i den ordning man vill ha dem, högst 3 på liten och 4 på stor nivå. Vagnarna är gemensamma för båda nivåerna och nollställs när resan är slut.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Rutnät | 5 × 3 | 7 × 5 |
| Vägens längd | Minst 7 rutor | Minst 11 rutor |
| Luckor | 2–3 | 4–6 |

Banorna skapas av en slumpgenerator med fast frö per nummer, så bana 3 ser alltid likadan ut. Vägen går alltid från vänster kant till höger kant och korsar aldrig sig själv; luckan är aldrig den första rutan vid stationen. Numret sparas per nivå, och Ny bana hoppar vidare. Kontroll: bana 1–15 på båda nivåerna gick att klara, tåget kom fram och alla djur kom med.

## Spel: Fiskdammen

Ett djur med stråhatt sitter på en brygga och fiskar. Under ytan finns solstrålar, växter, koraller, ett vrak och sandbotten. Spelet byggdes ut och ritades om i december 2026. Barnet drar kroken med fingret dit det vill i vattnet och väntar på napp. En nyfiken fisk simmar fram och nosar, och flötet guppar. När flötet sjunker och ett utropstecken syns blir knappen 🎣 Dra upp! röd, och då ska man trycka. Trycker man för tidigt backar fisken bara en bit (på stor nivå simmar den iväg en stund). Fångsten visas stort på ett kort med måttband, rösten säger vad det blev och fisken hoppar ned i hinken. Stora fiskar kämpar emot: torsk, lax, gädda, bläckfisk, svärdfisk och haj ska vevas in. Man håller inne Veva! och släpper när linan blir röd; en mätare visar hur spänd den är.

**Sorterna:** 20 stycken, samma på båda nivåerna: mört, abborre, clownfisk, makrill, kirurgfisk, blåsfisk, torsk, lax, gädda, ål, flundra, krabba, hummer, räka, sjöhäst, manet, bläckfisk, svärdfisk, liten haj och guldfisk. Svärdfisk, haj och guldfisk är sällsynta. Varje fisk har en längd i centimeter. Flundra, krabba och hummer finns på botten, så dit måste kroken ned. På botten ligger också skatter som glittrar: stövel, flaskpost, nyckel, skattkista, krona och skeppsklocka. Håller man kroken vid en skatt en halv sekund fastnar den och kan dras upp. Skatter räknas inte i hinken. Ibland simmar en val förbi långt bort.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Fiskarnas fart | Lugn | 1,5 gånger snabbare |
| Tid att dra upp vid napp | 4 sekunder | Knappt 2 sekunder |
| Linan kan gå av | Nej, den slirar i stället | Ja, om man håller inne när den är röd |
| Full hink | 5 | 7 |

**Full hink.** När hinken är full spelas en fanfar, slutrutan visar Hinken är full! 🪣, allt som fångats och den största fisken, och spelet anropar att det är klart. 🌊 Släpp ut fiskarna häller ut hinken: fiskarna hoppar i vattnet en i taget och simmar iväg. Sedan tar ett nytt djur över spöet och man fiskar vidare.

**Fiskboken** (📖 uppe) har två flikar, Fiskar och Skatter. Fångade fiskar visas med namn och den största man har fått, till exempel Störst: 84 cm; ännu inte fångade är en siluett med ?. En ny sort och ett nytt rekord visas också på fångstkortet. Fiskboken sparas under resan och är gemensam för båda nivåerna på samma enhet.

På dator går det att dra kroken med musen och dra upp med mellanslag eller Enter; håll inne tangenten för att veva.

## Spel: Klockan

Ett spel för att lära sig klockan. En stor urtavla med siffrorna 1–12, minutstreck, en kort blå timvisare och en lång röd minutvisare. Bredvid (under, i stående läge) står uppgiften med tiden i rött. En omgång har fem uppgifter, och stjärnorna uppe visar hur många som är klara.

**Liten nivå: hela timmar.** Uppgiften är till exempel Ställ klockan på sex!. Minutvisaren står på 12, och barnet drar den lilla visaren till rätt siffra eller trycker direkt på siffran. Ett kort tryck på en siffra som en visare ligger över räknas också som ett tryck på siffran, så att även 12 går att trycka på fast minutvisaren pekar dit. Rösten läser uppgiften.

**Stor nivå: två sorters uppgifter, varannan gång.**

- **Ställ klockan:** till exempel Ställ klockan på halv fyra!. Barnet drar minutvisaren runt; den hoppar i steg om 5 minuter och timvisaren följer med som på en riktig klocka, även över hela timmar. Timvisaren går också att dra eller flytta med ett tryck på en siffra; den hoppar till närmaste timme och minuterna står kvar.
- **Vad är klockan?:** klockan visar en tid och barnet väljer bland tre svar.

**Svårigheten ökar på stor nivå** efter varje hel omgång: först hel och halv, sedan även kvart över och kvart i, och sist alla femminuter (fem över, tio över, tjugo över, fem i halv, fem över halv, tjugo i, tio i, fem i). Steget sparas. Klockorden följer svenskt talspråk, till exempel 3.25 fem i halv fyra, 12.30 halv ett och 11.45 kvart i tolv. På skärmen skrivs de med versaler, som är lättare för den som håller på att lära sig läsa: uppgiften (STÄLL KLOCKAN PÅ HALV FYRA!), svarsknapparna (KVART I NIO) och texten vid rätt svar (KLOCKAN ÄR HALV FYRA!). Rösten läser samma ord.

**Inget heter fel.** Står visarna inte rätt händer ingenting, och barnet kan fortsätta flytta. Ett fel svarsalternativ skakar till och blir grått. Har barnet inte hittat rätt efter 10 sekunder (liten nivå) eller 15 sekunder (stor nivå) visas svaga skuggvisare där visarna ska stå. Vid rätt svar står det och sägs till exempel Klockan är halv fyra!, och en kort fanfar spelas.

**Klart.** Efter fem uppgifter visas Bra jobbat! 🎉 (på stor nivå, när ett nytt steg börjar, till exempel Nu kan du hel och halv! Nu kommer kvart! 🎉), och spelet anropar att det är klart. Fortsätt börjar en ny omgång.

## Spel: Papperskorgen

Ett kastspel i stil med Paper Toss. Sedan version 94 är rummet i riktig 3D med dagsljus och skuggor: ekgolv, matta, soffa med en nalle, bokhylla, växter, lampa, tavla och en klocka som visar rätt tid när spelet startar. Korgen är av trådnät och gungar när kanten träffas, och den skrynkliga papperstussen snurrar i luften. Kameran följer med kastet. Barnet sveper uppåt för att kasta: svepets längd uppåt ger hur långt tussen flyger och svepet i sidled åt vilket håll. Kastvinkeln är fast (cirka 50°), och tussen flyger i en båge med ett litet spår. Vid start visar en hand hur man sveper, med texten Svep uppåt för att kasta!; den försvinner efter första kastet.

**I korgen** räknas tussen när den har fallit ner innanför kanten: ett swisch, en av texterna Mitt i!, Swisch!, Snyggt! eller I korgen!, en kort fanfar och stjärnor som sprutar upp. En träff på kanten kan studsa runt och trilla i; gör den inte det står det Nära!. Tussar som hamnar utanför ligger kvar på golvet (de nio senaste) och en ny tuss kommer; inget går förlorat. Uppe visas antal i korgen, i rad, rekordet (flest i rad) och insamlade stjärnor, som sparas under resan per nivå. Vid ny rekordserie från 3 i rad står och sägs till exempel 6 i rad! Rekord!.

**Studsar.** Tussen studsar mot väggar, tak, golv, soffa, bokhylla och korgens kant, och varje yta har sitt eget ljud. Ett kast rakt i ger 1 stjärna. Studs mot vägg, tak, soffa eller hylla ger 2 stjärnor extra per yta, golvet och kanten 1 extra, högst 5 per kast. Då står och sägs till exempel Bankskott!, Takstuds!, Via soffan! eller Den rullade i!.

**Prickad båge.** På liten nivå visar en prickad båge vart kastet är på väg medan barnet drar. Bågen är grön när kastet går i och annars vit. Den räknas med samma studsar och samma hjälp som kastet, så tussen följer bågen.

**Utan 3D.** Kan enheten inte visa 3D ritas ett enklare rum i 2D med samma studsar. Går 3D trögt sänker spelet skärpan av sig självt.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Korgen | Mitt fram, 4,4 meter bort, stor öppning | Flyttar sig efter varje träff: åt sidan och 5,7–7,7 meter bort, mindre öppning |
| Vind | Ingen | En fläkt blåser åt sidan, olika styrka varje kast (pilar och Vind uppe visar riktning och styrka) |
| Hjälp att sikta | Prickad båge, och kastet justeras till det närmaste som går i (stor marginal) | Ingen båge; liten justering, där vinden räknas med. Studsskott hjälps bara lite på båda nivåerna |

**Träffsäkerhet** (mätt med simulerade kast): på liten nivå gick alla ungefär rätt siktade svep i, och cirka 30 % av helt slumpade. På stor nivå gick nästan alla noggrant siktade svep i, cirka 65 % av slarvigt siktade och cirka 5 % av slumpade. Det gick att träffa i alla 60 provade kombinationer av korgläge och vind, och studsskott gick att sätta från alla 20 provade korglägen (utan vind). Spelet anropar att det är klart vid 5 i korgen på liten nivå och 10 på stor.

## Spel: Brandkåren

Varje omgång är ett uppdrag: larmet går, brandkåren åker ut, barnet släcker bränderna och räddar ett djur som ropar på hjälp. Platserna kommer i tur och ordning, en ny varje omgång: 🏠 Huset, 🏫 Skolan, 🌾 Bondgården, 🏢 Höghuset och 🌲 Skogen. Grafiken ritades om i december 2026, i samma stil som Bilskroten. Varje plats har sin egen tid på dygnet: huset i skymning, skolan en klar förmiddag, bondgården i solnedgång, höghuset på natten med måne och tända fönster, och skogen i kvällssol. Brandbilen har besättning i hytten, aluminiumluckor, reflexrutor, blåljus som lyser upp gatan och en mätare på sidan som visar hur mycket vatten som är kvar i tanken. En brandman står på gatan och jublar när djuret är räddat (inte i skogen). Djuren är tecknade figurer som ser oroliga ut före räddningen och glada efteråt, och samma figurer finns i 🏅 Samlingen. Elden har lågor i tre lager, rök, gnistor och ett sken på marken, och vattnet är en sammanhängande stråle med dimma där det landar. Bakgrunden ritas en gång per skärmstorlek och platsen en gång per färg. Spelet byggdes ut med uppdrag i december 2026.

**Larm och utryckning.** Omgången börjar med en larmsignal och en röd ruta med texten Det brinner i skolan! (eller den plats det gäller) och en stor pulserande röd knapp 🚨 LARM!, som också läses upp. Ett tryck på knappen startar utryckningen: i drygt 3 sekunder åker brandbilen med blåljus och siren på gatan genom staden, som rullar förbi, och hjulen snurrar i takt med farten, med texten På väg till skolan!. I skogen lyfter helikoptern i stället. Framme säger rösten att elden ska släckas och vilket djur som behöver hjälp.

**Platserna.**

| Plats | Fordon | Bränder | Djur som kan behöva räddas |
| --- | --- | --- | --- |
| 🏠 Huset | Brandbil | Nio fönster | Katten i trädet, hunden på taket eller kaninen i takfönstret |
| 🏫 Skolan | Brandbil | Tolv fönster i två våningar; skolan har skylt, klocka och flaggstång | Katten i trädet, fågelungen i fågelholken eller hamstern i ett fönster |
| 🌾 Bondgården | Brandbil | Ladans fönster och hölucka, höbalar och taket; röd lada med brutet tak och vita knutar | Geten på ladans tak eller katten i trädet |
| 🏢 Höghuset | Stegbil | Tjugo fönster på fem våningar | Hunden eller katten på höghusets tak |
| 🌲 Skogen | Släckhelikopter | Fem träd och tre buskar; sjön ligger till vänster | Ekorren i tallen eller ugglan i holken |

Djuret väljs helst bland dem som ännu inte har räddats. Där djuret sitter i ett fönster brinner det inte.

**Släcka.** Brandbilen: barnet håller fingret där vattnet ska landa, kanonen vrids dit och sprutar vatten i en båge med vattenljud. Stegbilen har en teleskopstege från en vridkrans med en korg med en brandman och vattenkanonen i toppen; på liten nivå åker stegen själv upp eller ned mot den våning man sprutar på. Helikoptern flyger dit fingret är och släpper vattnet ur en hink i en lina när den är ovanför; vattnet faller rakt ned. Varje eld krymper när vattnet träffar (fräs) och slocknar med ett större fräs, mörk rök och ett plingande ljud. Uppe står hur många bränder som är kvar och hur många omgångar man klarat (🚒). Ett kort tryck sprutar en halv sekund.

**Rök och glöd efteråt.** En släckt brand ryker med tunna grå slingor i ungefär 6 sekunder och glöder med små gnistor i drygt 3 sekunder. Fönstret är sotigt och mörkt, och efter 5 sekunder kommer en svamp och torkar det rent; sedan tittar någon fram i fönstret och vinkar. Bränder på höbalar, träd och buskar lämnar ett svart sotmärke som bleknar bort.

**Vattentanken.** Uppe finns en mätare 💧 som sjunker när man sprutar (full tank räcker cirka 14 sekunder på liten nivå och 12 på stor) och blir röd när det är lite kvar. När den är tom står det Tanken är tom! Tryck på brandposten, och den röda brandposten bredvid brandbilen får en blå ring. Ett tryck på brandposten kopplar en slang till bilen och fyller tanken på drygt 2 sekunder. Helikoptern fyller hinken i sjön: tryck på sjön, så flyger den dit, doppar hinken och flyger tillbaka.

**Djuret.** Djuret vinkar och ropar Hjälp! i en pratbubbla med ett pip ibland. När alla bränder är släckta säger rösten vilket djur som ska räddas, och djuret får en pulserande gul ring. Ett tryck på djuret startar räddningen: brandbilen fäller ut stegen dit och djuret klättrar ned och hoppar in i bilen; stegbilens korg åker upp, djuret kliver i och korgen åker ned; helikoptern flyger över djuret, firar ned en korg och lyfter upp det. Djuret säger Tack! ❤️, och slutrutan Alla bränder är släckta! 🚒 visar medaljerna med knapparna Nästa larm och 🏅 Samlingen. Spelet anropar att det är klart, och antalet omgångar sparas per nivå.

**🏅 Samlingen.** Knappen 🏅 uppe (och på slutrutan) visar alla fem platser och alla åtta djur (Katten, Hunden, Kaninen, Fågelungen, Hamstern, Geten, Ekorren och Ugglan), med hur många gånger platsen har klarats och djuret räddats. Det som inte är klart än är grått, och djuren heter ??? tills de har räddats. Slutrutan säger Ny medalj: när en plats eller ett djur är nytt. Samlingen sparas på enheten, gemensamt för båda nivåerna.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Bränder | 4 | 7 |
| Vind | Ingen: vattnet landar där man håller fingret, och stegbilens stege följer med av sig själv | Vind som för vattnet åt sidan och ändrar sig ibland; vindstrumpan och texten vind ➡ eller ⬅ vind visar åt vilket håll, så man får sikta mot vinden |
| Elden | Släcks på ungefär 1,5 sekund | Tar lite längre tid och växer sakta tillbaka om man låter den vara (aldrig mer än full storlek) |
| Ledtråd efter | 8 sekunder utan vatten: en blå ring runt en eld | 14 sekunder |

**Stor nivå: sikta och styra själv.** På stor nivå landar vattnet inte exakt där fingret är: kanonen sprutar med fast fart åt det håll fingret pekar, vattnet faller i en båge och vinden för det åt sidan, och det landar där bågen når fingrets sida. En prickad båge med en ring i slutet visar var vattnet landar, så man flyttar fingret upp eller ned tills ringen hamnar på elden. Farten räcker till alla fönster, även i motvind; före december 2026 nådde vattnet inte skolans bortersta övre fönster, och vattnet kunde fastna i fönstret bredvid det man siktade på. Full tank räcker cirka 12 sekunder på stor nivå. Stegbilens stege styrs med två stora knappar ⬆ och ⬇ till vänster. Helikoptern fungerar likadant på båda nivåerna.

På dator: mellanslag eller Enter trycker på larmknappen, sprutar på nästa eld, fyller tanken när den är tom och räddar djuret. Spelet ritar varannan bildruta när inget rör sig och var fjärde medan larmknappen visas. Kontroll: alla fem platserna spelades igenom på båda nivåerna, med släckning, påfyllning av tanken, räddning och slutruta, utan fel.

## Spel: Pizzabagaren

Ett djur kommer in i pizzerian och beställer i en pratbubbla, med text i versaler som läses upp, till exempel EN PIZZA MED 3 OLIVER OCH 2 SVAMPAR, TACK!. Barnet bakar sedan pizzan från början, i sju steg, och en skylt överst säger vad man ska göra. Rör barnet inte skärmen visar en hand hur man gör.

1. **Kavla degen.** Dra kaveln fram och tillbaka tills degbollen har blivit en rund botten.
2. **Bred ut såsen** med sleven. När nästan hela botten är täckt fylls resten i av sig själv.
3. **Strö på osten** på samma sätt.
4. **Lägg på pålägget** (svampar, oliver, tomater, ananasbitar, baconbitar, paprikabitar och räkor). Tryck på en skål så landar en bit på pizzan, eller dra biten dit den ska ligga. Bitar på pizzan går att flytta. Ett tryck på en bit, eller att dra den utanför pizzan, tar bort den. Pizzan rymmer 26 bitar. Knappen 🔥 Grädda kontrollerar beställningen.
5. **Grädda i stenugnen.** Osten smälter och bubblar, och en mätare går från blek till gyllene till knaprig. När pizzan är gyllene hörs ett pling och knappen Ta ut! pulserar. Gyllene är den efter ungefär 6–9 sekunder på liten nivå och 5–8 på stor. Glöms pizzan kvar tar bagaren ut den själv, extra knaprig.
6. **Skär pizzan** genom att dra trissan längs de prickade linjerna: två snitt på liten nivå (4 bitar) och tre på stor (6 bitar).
7. **Ge bort bitarna.** Tryck på en bit så äter djuret upp den i tre tuggor.

**Fri pizza.** Med knapparna överst väljer man mellan Beställningar och Fri pizza. I Fri pizza finns ingen beställning och inget blir fel: alla sju pålägg står framme och barnet bakar vad det vill. Djuret räknar upp vad det fick och säger vad det tycker. Varje djur har ett älsklingspålägg (till exempel tycker pingvinen om räkor och apan om ananas), och vissa blandningar ger egna svar. Spelet anropar att det är klart efter två fria pizzor, men man kan baka hur många man vill.

**Utseende.** Maten, de tolv djuren, ugnen och pizzerian är 3D-modeller som har renderats till bilder i förväg, som i Kontrollpanelen. Djurens ögon och munnar ritas av spelet: de tittar dit fingret är, blinkar, gapar, tuggar och ler. I liggande läge står kunden till vänster och bakbordet till höger, i stående läge står kunden överst. Gjordes om i december 2026 (version 73).

**Rätt pizza** åker in i ugnen. Kunden äter alltid upp och tackar, men svaret beror på gräddningen: en blek pizza är lite degig, en gyllene är perfekt och en mörk säger krasch. **Fel pizza** är inget misslyckande: bagaren säger vänligt vad som inte stämmer, till exempel Det ska vara 3 oliver, men det är 2. Lägg på en till! eller Kunden ville inte ha tomater. Tryck på dem på pizzan för att ta bort dem., och man rättar.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Kunder per omgång | 3 | 4 |
| Pålägg i en beställning | 1 eller 2 sorter, högst 5 av varje | 2 sorter, högst 5 av varje |
| Beställningen visas | Med text och bilder (3 × 🫒) | Med text. Första kunden beställer utan räkning, sedan är ett av talen ett litet plustal: 3 plus 2 svampar (högst 5). Knappen 💡 visar bilderna, och plustalet som saker att räkna |
| Burkar | De beställda och två till | Alla sju |

När alla kunder har fått sin pizza visas Pizzerian stänger för idag! Du bakade 3 pizzor 🍕 (4 på stor nivå), spelet anropar att det är klart, och Öppna pizzerian igen börjar om. Antalet bakade pizzor sparas per nivå. Kontroll: hela pizzor bakades på båda nivåerna, i Fri pizza och i liggande, stående och telefonformat, och ett stresstest med 840 slumpvisa åtgärder gav inga fel.

## Spel: Dinosauriegrävningen

En expedition i fyra steg: gräv fram benen i öknen, bygg skelettet på museet, se djuret vakna till liv och hör något roligt om det. Spelet anropar att det är klart när faktarutan visas. Gräv efter en till börjar om med en ny art; arter man inte har hittat kommer först.

1. **Gräv.** Spaden tar det tjocka sandlagret, penseln det tunna dammet under och hackan spräcker stenarna. När ungefär 70 % av ett ben syns lyfts det upp och läggs i lådan, och rösten säger till exempel Du hittade ryggen!. Avtrycket ligger kvar i marken. Benen går aldrig sönder.
2. **Bygg.** På museet dras varje ben till rätt plats på podiet, där skelettet syns som en svag skugga. På stor nivå ligger benen vridna, och ett tryck vrider dem ett kvarts varv.
3. **Vakna.** Muskler och sedan hud växer fram från svansen till huvudet. Djuret vrålar, går en runda genom salen och kommer tillbaka. Flygödlan flyger, och för havsödlan fylls salen med vatten. Ett tryck får djuret att vråla igen.
4. **Fakta.** Djuret visas i rätt storlek bredvid ett barn (1,15 meter) och en bil (4,4 meter), och rösten berättar något om det. Under texten syns samlingen: de åtta arterna och de sex andra fynden.

**Andra fynd.** I varje grop ligger också två andra saker: ammonit, bärnsten med en mygga, fotspår, gammal sko, hajtand eller guldmynt. De behövs inte för att bli klar.

**Utseende.** Djuren, skeletten, verktygen, öknen och museet är 3D-modeller som har renderats till bilder i förväg, som i Kontrollpanelen. Skelett och kropp är gjorda ur samma mått och passar därför på varandra. Gjordes om i december 2026 (version 75).

**Arterna** är åtta: Stegosaurus, Tyrannosaurus, Triceratops, Brachiosaurus, Ankylosaurus, Velociraptor, Pteranodon och Plesiosaurus. De två sista var inga dinosaurier utan en flygödla och en havsödla, och det berättar rösten. På stor nivå är hals och rygg skilda ben, och ryggplattorna (Stegosaurus), nackskölden med hornen (Triceratops) och pansaret (Ankylosaurus) är egna delar. Samlingen sparas per nivå, och uppe står hur många av arterna man har hittat.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Ben att hitta | 5 | 6–7 |
| Borste | Stora verktyg, och rätt verktyg väljs av sig självt. 2 stenar | Mindre verktyg som barnet väljer själv. 4 stenar. Används fel verktyg blinkar det rätta, och rösten säger vilket det är |
| Start | En liten bit av varje ben sticker upp ur sanden | Allt är täckt |
| Ledtråd efter | 8 sekunder utan nytt fynd: det glittrar över ett ben | 15 sekunder |

Benen placeras slumpvis i gropen, åt olika håll och så att de inte täcker varandra mer än nödvändigt. Kontroll: hela expeditioner spelades på båda nivåerna och i liggande, stående och telefonformat, alla åtta arterna kom fram, och ett stresstest med 840 slumpvisa åtgärder gav inga fel.

## Spel: Skuggspelet

En lampa lyser på en vägg och visar en svart skugga. Under väggen finns stora knappar med saker, och frågan VEMS SKUGGA ÄR DET? står i versaler och läses upp. Skuggan är själva bilden svärtad, så formen stämmer alltid exakt. Ett tryck på rätt sak får den att flyga upp och fylla skuggan med färg, och rösten säger till exempel Rätt! Det var en gitarr!. Fel sak är inget misslyckande: knappen vickar och rösten säger till exempel Det där är en majskolv. Titta på formen igen!.

Sakerna finns i fyra grupper: djur, fordon, mat och saker (till exempel giraff, elefant, krabba, buss, traktor, raket, banan, broccoli, glass, paraply, nyckel och kaktus). Samma sak kommer inte två gånger i en omgång. Prickarna uppe visar hur många av de 8 skuggorna man hittat. Efter 8 skuggor visas Du hittade alla skuggor! 🌟 och spelet anropar att det är klart.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Saker att välja bland | 3, av helt olika slag (till exempel ett djur, ett fordon och en frukt) | 4, av samma slag (till exempel fyra fordon) |
| Skuggan | Rättvänd | Ibland spegelvänd (frågan säger det) |
| Ledtråd efter | 8 sekunder: rätt sak studsar | 15 sekunder |

På dator väljer siffertangenterna 1–4. Spelet ritar bara när något händer. Kontroll: hela omgångar spelades på båda nivåerna, med fel och rätt svar, och ett stresstest med 600 slumpvisa åtgärder gav inga fel.

## Spel: Kulbanan

En stor trävägg i 3D där barnet bygger en kulbana. Kulan släpps ur den röda lådan, rullar genom delarna och ska ned i korgen. Barnet drar en del från listan till väggen (eller trycker på den, så hamnar den på en ledig plats), trycker på delen för att vrida den, flyttar den genom att dra och tar bort den genom att dra den utanför väggen. Delarna fäster i ett rutnät och kan inte ligga på varandra. ↶ ångrar. Knappen 🎥 låter kameran följa kulan.

**Delarna** är ränna, lång ränna, rutschkana, kurva, tratt, studsmatta, loop, vattenhjul, kanon, hiss, vippa, dominobrickor, klocka och färg. Klockorna har olika toner beroende på hur högt de sitter, så att en bana kan bli en melodi.

**Kulorna** vid fri byggning är glaskula, stålkula (studsar minst), gummiboll (studsar mest) och jättekula. Upp till sex kulor kan rulla samtidigt.

**Målet** går att vrida mellan tre korgar: en stjärna med konfetti, en raket som lyfter och en katt som sover i korgen och vaknar.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Vad man gör | Bygger fritt. En färdig bana finns från början, och 🎲 Färdig bana ger nya (8 stycken) | 20 banor där delar saknas, och Bygg fritt |
| Hjälp till kulan | Kulan styrs lite mot nästa del, så att den oftast hittar fram | Ingen, kulan rullar som den ska |
| Ledtrådar | Behövs inte | På bana 1–3 visas platsen för delen som saknas. Därefter ger 💡 Tips en del i taget |

På stor nivå öppnas de tre följande banorna när en bana är klar. Finns det klockor på banan ska kulan ringa i dem på vägen. Missar kulan visar vita prickar vart den åkte. Fastnar kulan får den en liten knuff.

**Teknik.** Spelet har en egen fysik med fasta tidssteg, så att samma bana alltid ger samma resultat på alla enheter. Alla 20 banor är kontrollerade att de går att lösa. Rörelserna räknas i två dimensioner och ritas i 3D med WebGL; skärpan sänks av sig själv om enheten är för långsam. Kontroll: alla 20 banor spelades igenom i spelet, 800 provkörningar på slumpvis byggda väggar slutade utan att spelet hängde sig, och 500 slumpvisa åtgärder på var och en av fyra skärmstorlekar gav inga fel. Spelet är inte provat på en riktig iPad.

## Spel: Mobiltelefonen

En låtsastelefon med sju appar. Inget ringer på riktigt: spelet använder aldrig telefonens samtal, kamera, mikrofon eller lampa.

- **Ringa:** 13 kontakter, bland annat polisen, brandkåren, bageriet, mormor, tomten och en papegoja. Varje kontakt har tre ämnen, och svaren avgör hur samtalet slutar. Ibland skickar figuren en bild.
- **Egna nummer:** alla nummer som inte tillhör en kontakt går till någon av sex hemliga figurer, som sedan sparas bland kontakterna. Samma nummer ger alltid samma figur.
- **Någon ringer:** efter ungefär en till en och en halv minut utan tryck kan en figur ringa upp. Svarar barnet inte talar figuren in ett meddelande i röstbrevlådan. Det stängs av under Inställningar, Någon får ringa mig.
- **Chatta:** åtta figurer svarar på emojis.
- **Kamera och Bilder:** fotografera figurerna, byt min och dra dit klistermärken. Ett klistermärke tas bort genom att dras utanför bilden. De 30 senaste bilderna sparas.
- **Väder:** påhittat väder på sex platser, till exempel hos tomten och på månen. Det är inte resans väder.
- **Inställningar:** skal, bakgrund, ringsignal, ljusstyrka och mörkt läge. Ljusstyrkan gäller bara låtsastelefonen.
- **Öva 112:** tre lugna övningar i att berätta vad som har hänt och var man är. Ett mindre bra svar förklaras vänligt och frågan ställs igen. Spelet säger att det är en övning och att man på riktigt bara ringer 112 när någon behöver hjälp snabbt. Den som slår 112 på siffrorna kommer hit.

Liten: två svar med stora bilder som läses upp ett i taget. Stor: tre svar, och barnet slår numret från en lapp första gången. Därefter räcker ett tryck på kontakten.

Kontakter, bilder, meddelanden och inställningar sparas för varje nivå och nollställs med övriga spel när resan är slut.

## Spel: Flygsimulatorn

Barnet sitter i en cockpit i 3D med 29 reglage och tre skärmar, och resten av panelerna är fyllda med småknappar som lyser och spelar toner. Genom rutan syns ett landskap med berg, hav, skog och städer som byggs medan man flyger. Planet kan inte krascha: det stiger själv över berg och landar själv.

- **Instrumentbrädan:** ratt, gas, hjul, klaffar, landa, autopilot, broms, tuta, lampor, torkare, blinkljus, fläkt, kaffe, karta, radio och färg på ljuset.
- **Taket:** ström, motor 1 och 2, dörr, bälten, tid på dygnet, väder, taklampa, avisning, larm, disko, fyrverkeri och musik. Man tittar upp med knappen Taket eller genom att dra nedåt på rutan.
- **Starta:** motorerna på, bromsen av och gasen framåt. Saknas något säger kaptenen vad, och rätt reglage blinkar.
- **Flyga:** dra i ratten. Åt sidan svänger, mot dig stiger och framåt sjunker. När man släpper rätar planet upp sig.
- **Landa:** tryck på Landa när som helst. En flygplats dyker upp framför planet och autopiloten landar. Hjulen fälls ut av sig själva om barnet glömmer.
- **Uppdrag:** flygledaren ber om saker, till exempel att fälla in hjulen eller brygga kaffe. Var sjunde gång är det dags att landa. Uppdragen stängs av med knappen Uppdrag, och då är det fri lek.
- **Händelser:** fåglar, luftballonger, andra flygplan, regnbåge efter regn, norrsken på natten och någon gång ett ufo. I snö fryser rutan till tills man trycker på Avisa.

Liten: strömmen är på, starten har fyra steg, rätt reglage blinkar direkt och autopiloten styr. Stor: starten har åtta steg, barnet letar själv en stund innan reglaget blinkar, och vissa uppdrag har två steg.

Stjärnorna sparas under resan. Spelet ritas levande i 3D och drar därför mer batteri än de flesta andra spel. Går det trögt sänker det själv skärpan. Kan enheten inte visa 3D visas ett meddelande i stället.

## Spel: Bilskroten

En bilskrot med en kran som går på en skena överst, en magnet i kranens lina, en hög med bilvrak och en kross till höger. Först väljer barnet mellan två ritningar. Det finns sex: bil, brandbil, glassbil, monstertruck, båt och raket, och de som inte är byggda än föreslås först. Ritningen hänger på väggen, där delarna som ska byggas är streckade. Uppdraget står uppe med bild och text i versaler och läses upp, till exempel FÖR ATT BYGGA MOTORN BEHÖVER DU EN RÖD BIL!. Den del som byggs just nu har en pulserande gul ring på ritningen.

**Styrning.** Tryck eller dra i bilden så kör kranen dit. Knappen ⬇ Lyft sänker magneten; finns ett vrak under den fastnar det och lyfts upp, annars står det Ingen bil där. Med ett vrak i magneten heter knappen ⬆ Släpp. Släpper man över krossen faller vraket ned i den; släpper man någon annanstans läggs det tillbaka i högen på närmaste lediga plats. Magneten gungar lite när kranen kör. På dator: piltangenterna kör kranen, mellanslag eller Enter lyfter och släpper.

**Rätt vrak** hamnar i krossen, och knappen blir röd med texten HÅLL IN!. Pressen går ned så länge barnet håller in den och stannar om man släpper. Vraket blir en kub som flyger upp till ritningen, och delen får vrakets färg (en röd bil ger en röd motor). Sedan kommer nästa uppdrag. **Fel vrak** är inget misslyckande: krossen säger till exempel Det där var en röd traktor. Motorn behöver ett blått vrak!, och vraket flyger tillbaka till högen. Efter varje krossat vrak faller ett nytt ned i högen. Uppdragen utgår alltid från vrak som finns i högen, så de går alltid att lösa.

**Vraken** är personbilar, bussar, lastbilar, traktorer, husvagnar, cyklar, badkar och kylskåp i rött, blått, grönt, gult, svart och vitt, samt gula taxibilar och vita ambulanser. En taxi räknas också som en bil. Alla är ritade med blekt lack, rost, bucklor, repor, smuts nedtill, ibland en sprucken ruta, en trasig lampa, en rostig fälg eller ett platt däck.

**Guldvrak.** Ungefär vart tolfte nytt vrak är av guld och glittrar. Det passar till vilket uppdrag som helst och ger en gulddel.

**Skrotkatten** sitter ibland på ett vrak. Försöker man lyfta det jamar den, och ingenting händer. Knappen 🐟 Ge fisk lockar ned den. Den äter upp fisken, sover en stund på däckstapeln och går sedan sin väg.

**Sortera först (bara stor nivå).** I en del vrak sitter något kvar: ett däck, en nalle, en boll, ett batteri eller en lampa. Innan pressen går ska det i rätt låda: Däck, Leksaker eller El och batterier. Barnet drar saken dit eller trycker på lådan. Vid fel låda studsar den tillbaka och rätt låda blinkar.

**Mina byggen.** Knappen 🏆 uppe öppnar ett album med allt som har byggts, i de färger det fick. Albumet är gemensamt för båda nivåerna och nollställs efter resan.

**Grafik.** Bilskroten ritas i samma stil som Bygg bilen. Fordonen har rundade karosser med blank lack, kromade stötfångare, rutor där stolarna skymtar och däck med mönster. Vraken har rost som rinner, bucklor, repor, spräckta rutor, trasiga lampor, punkteringar, hängande stötfångare och lera. Scenen är en skrot i kvällssol: fabriker i dis, högar av staplade vrak, ett staket av rostig plåt, däckstapel och grus med hjulspår och vattenpölar. Bakgrunden fyller hela ytan, även på breda och stående skärmar. Kranen är ett gult fackverk med röd vagn, två vajrar och en magnet som lyser när den håller något; benen står bakom ritningen och krossen. Krossen är orange med hydraulik, tandad pressplatta, tryckmätare och en varningslampa som snurrar när den arbetar. Vraket skrynklas ihop medan gnistor, skärvor och rök flyger, och det dammar när vrak landar. Ritningen är blått ritpapper där delar som saknas är vita streckade linjer, och den färdiga bilen kör iväg med snurrande hjul och tända lyktor. Bakgrunden ritas en gång per skärmstorlek och varje vrak en gång per sort, färg och skada, så att varje bild bara behöver lägga ut färdiga bilder för bakgrund och vrak. Ritstilen ändrades i december 2026. Kontroll: en hel ny bil byggdes på stor nivå i webbläsaren, med vrak som först fick flyttas, utan fel.

|  | Liten nivå | Stor nivå |
| --- | --- | --- |
| Delar i den nya bilen | 4: motor, dörrar, hjul, kaross | 6: även tak och lampor |
| Uppdrag | En färg (ett rött vrak) eller en sort (en buss) | Även kombinationer (en röd buss) och två av samma (två blå bilar) |
| Vrak i högen | 4, ett lager | 7, staplade två och två: ligger rätt vrak underst flyttar man först det översta |
| Ledtråd efter | 10 sekunder: en gul ring runt ett vrak som passar | 18 sekunder |

**Klart.** När alla delar är byggda kör bygget iväg över skärmen i sina färger. Brandbilen har blåljus och siren, glassbilen spelar en melodi, båten dras på en släpvagn och raketen lyfter med eld och rök. Slutrutan visar till exempel Brandbilen är klar! 🎉 med Mina byggen och Bygg något nytt, och spelet anropar att det är klart. Antal byggen visas uppe och sparas per nivå. Alla sex byggena är genomspelade på båda nivåerna. Kontroll: hela bilar byggdes på båda nivåerna i webbläsaren, med fel vrak och med vrak som låg under andra, och ett stresstest med 750 slumpvisa åtgärder gav inga fel.

## Spel: Bygg din saga

En saga där barnet bestämmer vad som händer. Det börjar med Det var en gång…, och efter varje stycke väljer barnet bland tre stora knappar med bild och text i versaler. Rösten läser upp varje stycke en mening i taget, och meningen som läses lyser gult; sedan läses frågan och de tre valen upp. Till vänster (överst i stående läge) visas en bild som byggs upp med sagan: platsens färger och saker, huvudpersonen, följeslagaren och det som händer just nu. Uppe finns 🔁 Läs igen, ⏭ Hoppa fram (visar valen direkt) och ✖ Avsluta. Utan ljud visas valen direkt.

**Animationer.** Varje del av sagan har en egen liten scen som spelas medan stycket läses, till exempel: huvudpersonen kommer gående in från vänster; bubblor stiger i havet och snöflingor faller på berget; noter stiger när huvudpersonen sjunger och tegelstenar staplas när den bygger; glass snöar ned, en stjärna faller ned i gräset och en grå regnbåge visas; följeslagaren kommer in från höger; matsäcken landar i ryggsäcken; luftballongen svävar uppåt och tåget tuffar förbi; i den mörka grottan blir det mörkare och en fladdermus flyger förbi, och i stormen snurrar en virvelvind och löv blåser; valen simmar fram över floden, trollet skrattar och sköldpaddan lunkar iväg; tusen fjärilar fladdrar upp; guldmynt stiger ur skattkistan, drakmamman flyger in och regnbågen får tillbaka sina färger; konfetti faller på kalaset och månen och zzz visas när de somnar. Allt rör sig långsamt (4–14 sekunder per rörelse), utan blinkande. Om iPaden har Minska rörelse påslaget står allt stilla. Animationerna sparas med sagan och spelas även när hela sagan läses upp.

**🎧 Bara lyssna.** Knappen uppe växlar till ett lugnt ljudboksläge: mörk skärm utan text och utan animationer, med bara en stor bild av huvudpersonen och tre stora knappar. Det passar för den som lätt blir åksjuk eller när det är mörkt i bilen. 👀 Visa bilder växlar tillbaka. Valet sparas per enhet. I båda lägena läses frågan och sedan varje val för sig upp, och knappen som läses upp lyser gult, så att barnet vet vilken bild som hör till vilket ord.

**Hur sagan byggs.** Sagan skrivs av färdiga bitar som vävs ihop med barnets val, så att den fungerar utan nät och alltid blir trygg. Valen kommer i den här ordningen (tre slumpade alternativ varje gång):

| Val | Exempel | Nivå |
| --- | --- | --- |
| Vem sagan handlar om (9) | ett lejon (Leo), en brandbil (Bruno), en krokodil (Krokan), en robot, en dinosaurie, en katt, en raket, en häst, en pingvin | Båda |
| Var den bor (7) | skogen, månen, slottet under havet, staden, bondgården, djungeln, det snöiga berget | Båda |
| Vad den tycker mest om (6) | sjunga, baka, dansa, rita, bygga, skämta | Stor |
| Vad som händer (6) | en skattkarta, en vilsen drakunge, det snöar glass, en nedfallen stjärna, en grå regnbåge, en jätte med tandvärk | Båda |
| Vem som följer med (6) | ugglan Ulla, musen Pip, papegojan Polly, snögubben Frost, igelkotten Taggis, grodan Hoppsan | Båda |
| Vad de packar (4) | matsäck, kompass och karta, tält och filt, kikare | Stor |
| Hur de reser (6) | luftballong, segelbåt, tåg, på ett moln, tandemcykel, flygande tefat | Stor |
| Hur de löser ett hinder (6 hinder, 3 sätt) | en flod, en mörk grotta, ett surt troll, en storm, en labyrint, ett jättestort stenblock: med det huvudpersonen tycker mest om (på liten nivå på sitt eget sätt, till exempel ryta jättehögt), med hjälp av följeslagaren eller på ett fiffigt sätt | Båda (stor: två hinder) |
| Vad de hittar på vägen (4) | en picknick, en enhörning, tusen fjärilar, en cirkus | Båda |
| Hur äventyret avslutas (3 per äventyr) | till exempel leta efter nyckeln, lösa gåtan eller lyfta locket tillsammans | Båda |
| Hur sagan slutar (4) | ett stort kalas, somna gott, få en medalj, se ett stjärnfall | Båda |

Sagan slutar alltid med Och så levde de lyckliga i alla sina dagar. Snipp, snapp, snut – så var sagan slut!

**Längd.** Stor nivå har 12 val och cirka 600 ord, liten nivå 8 val och cirka 400 ord. Med uppläsningen, valen och uppläsningen av hela sagan på slutet tar en saga cirka 13–14 minuter på stor nivå och cirka 9 minuter på liten nivå (mätt på 60 slumpade sagor per nivå).

**Slut och sagobok.** När sagan är slut visas dess namn, till exempel Krokan och den vilsna drakungen, och tre val: 📖 Läs hela sagan (läser upp alla kapitel från början med bilden), ✨ Ny saga och 📚 Sagoboken. Sagan sparas automatiskt i sagoboken, som har plats för de 12 senaste; där kan man trycka på en saga för att lyssna igen. Spelet anropar att det är klart när en saga är slut.

**Uppläsning.** Texten delas i meningar, men en replik hålls ihop med sin anföring (– Vi hjälper dig hem! sa Krokan. läses som en mening). Om talet på iPaden inte säger till när en mening är klar går sagan vidare efter en lagom stund ändå. Kontroll: 120 slumpade sagor gav inga textfel, och ett stresstest med 750 slumpvisa åtgärder gav inga fel.

**🗣️ Röst.** Spelet väljer automatiskt den bästa svenska rösten på enheten: först en röst märkt Premium, sedan Förbättrad, sist den vanliga (den enkla, komprimerade rösten väljs bara om inget annat finns). Knappen 🗣️ Röst uppe öppnar en lista över de svenska rösterna med kvalitet (Premium, Förbättrad, Vanlig eller Enkel), en knapp ▶ Prova som läser ett provstycke och en knapp Välj. Där väljs också takt: Lugn (standard) eller Normal. Röst och takt sparas per enhet, och rösten som väljs här används sedan i alla spel och i appen på den enheten (se Röst i hela appen). Mellan meningarna görs en kort paus (cirka 0,4 sekunder), mellan valen 0,25 sekunder och innan frågan kommer 0,7 sekunder, så att det låter mer som någon som läser högt.

**Mer mänsklig röst på iPaden.** iPaden har som standard en enkel version av den svenska rösten. En bättre version laddas ned gratis under Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Svenska: välj en röst och ladda ned versionen märkt Förbättrad (på nyare iOS ibland även Premium). Vilka röster som finns beror på iOS-versionen, och filerna är några hundra megabyte, så gör det över wifi. Starta om appen efteråt; spelet väljer då den nya rösten av sig självt. Kontroll (med låtsasröster i testmiljön): spelet valde Premium-rösten automatiskt, en vald röst och takt användes direkt och fanns kvar efter omladdning.

## Referens: tröskelvärden och konstanter

Alla gränsvärden som styr appens logik, samlade för den som vill justera dem i koden.

| Område | Värde | Betydelse |
| --- | --- | --- |
| Position | 100 m | Sämre noggrannhet används bara för att visa bilen |
| Spår | 50 m | Minsta avstånd mellan två spårpunkter |
| Lucka | 1 minut | Längre tid utan godkänd position räknas som lucka |
| Lucka | 200 m | Punkter inom detta från rutten räknas som på rutten vid ifyllnad |
| Lucka | × 1,25 | Påslag på fågelvägen när vägen i luckan är okänd |
| Lucka | 200 m | Mindre förflyttning räknas som att ni stått still hela luckan |
| Stopp | 2 m/s (cirka 7 km/h) | Långsammare räknas som stillastående |
| Stopp | 2 minuter | Så länge måste bilen stå still för att ett stopp ska räknas |
| Takt | 0,5 m/s (cirka 2 km/h) | Fortare räknas som rullande och tas med i takten |
| Takt | 1 minut | Kortare sedd körtid ger takt 1 |
| Takt | 5 minuter | Takten börjar vägas in efter så här lång sedd körning |
| Takt | 30 minuter | Tiden det tar för vikten att gå från 0 till 0,8 |
| Takt | 0,8–1,6 | Gränser för den råa takten |
| Takt | 0,8 | Största vikt för den råa takten |
| Ny rutt | 200 m | Avstånd från rutten som räknas som avvikelse |
| Ny rutt | 25 sekunder | Så länge avvikelsen måste vara innan ny rutt |
| Ny rutt | 10 minuter | Periodisk omräkning under körning, bara GPS |
| Ny rutt | 1 minut | Minsta tid mellan två försök |
| Matstopp | 300 m | Inom detta räknas matstoppet som avklarat |
| Matstopp | 500 m | Så långt förbi matstoppet längs rutten räknas det som avklarat |
| Matstopp | 500 m | Stillastående inom detta från avklarat matstopp visar Nu äter vi! |
| Text | 300 m | Under detta: Nu är vi nästan framme! eller Nu är vi nästan vid maten! |
| Text | 20 minuter | Upp till detta exakta minuter, över avrundat till 5 minuter |
| Framme | 100 m | Framme-skärmen visas och sträcka kvar blir 0 |
| Prickar | 24 | Högsta antal prickar för den planerade körtiden |
| Prickar | 3 minuter | Så mycket måste tid kvar öka innan en prick tänds igen |
| Sparande | 15 sekunder | Längsta tid mellan två sparningar under körning |
| Simulering | 1 000 m | Längsta steg mellan låtsasbilens positioner |
| Simulering | 1,5 km | Sidoförflyttning vid omväg och annan väg |
| Simulering | 40 minuter | Luckans längd i testknapparna |
| Plats | 15 sekunder | Längsta väntan på position när resan läggs in |
| Utan GPS | 10 sekunder | Efter så här lång tid utan position börjar bilen flyttas uppskattat |
| Utan GPS | 80 % | Den uppskattade bilens fart i förhållande till er fart |
| Utan GPS | 5 minuter | Längsta uppskattning; därefter står bilen kvar tills GPS:en är tillbaka |
| Utan GPS | 15 sekunder | Därefter visar vuxenpanelen Ingen GPS sedan |
| Utanför rutten | × 1,25 | Påslag på avståndet tillbaka till rutten i sträcka och tid kvar |
| Sparad karta | 300 | Högsta antal kartbitar som sparas i förväg |
| Sparad karta | 30 % | Marginal runt kartans synliga yta som sparas |
| Uppdatering | 5 sekunder | Barnvyn ritas om minst så här ofta i GPS-läge, även utan nya positioner |

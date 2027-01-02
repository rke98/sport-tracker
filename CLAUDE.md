# Howday

Tracker voor slaap, energie, stemming, spanning, bewegen en eten, met een dagboek. Voor op een iPhone, geopend vanaf het beginscherm (Safari, "Zet op beginscherm"). Op Android werkt ze ook, in Chrome (`AND`, punt 89). Binnenkort testen ongeveer 50 mensen die de maker niet nodig mogen hebben om de app te begrijpen.

De opslag, de cache en de backup heten van binnen nog `sport-tracker`: verander dat niet, anders zijn oude gegevens en backups onbruikbaar. De map op GitHub heet sinds 2 januari 2027 `howday`. Het oude adres (`/sport-tracker/`) bestaat niet meer: wie de app daar installeerde, krijgt geen nieuwe versies.

**Lees `docs/geschiedenis.md`** (de 69 rondes tot 29 december 2026, met alle redenen en metingen) voor je iets verandert aan het rekenen, de proef, de stap, de signalen, de tekst voor AI, `sw.js` of de bovenrand op de iPhone, en als je niet weet waarom iets zo is. Zoek daar op de naam van de functie. Spreekt een oud punt dit bestand tegen, dan geldt dit bestand. De opdrachten die nu lopen staan in `OPDRACHTEN.md`.

## Doel
* Bewustwording, geen exacte wetenschap. Invullen kost hooguit 1 minuut per dag, en elke nieuwe vraag moet haar tijd waard zijn.
* De app werkt zonder Claude, zonder account en zonder internet.
* Kies bij twijfel wat voor een nieuwe gebruiker het eenvoudigst is.

## Opbouw
* `index.html` bevat de hele app: opmaak in 1 blok bovenaan, tekst en code. Gewone JavaScript, geen framework en geen bouwstap. Houd dat zo.
* Ernaast: `taal-en.js` (Engels), `voorbeeld.js` (voorbeeld van 1 jaar), `sw.js`, `manifest.webmanifest`, `icon-*.png` en `lettertypes/`.
* 3 tabbladen. **Vandaag** (`dag`): alles wat je invult, ook per week en maand. **Terugblik**: Week (`week`), Maand (`maand`), Jaar (`jaar`). **Inzicht** (`over`, `U.ins`): Overzicht (`nu`), Verbanden (`verb`), Rapport (`versl`). Terugblik en Inzicht tonen alleen.
* Opties (`opt`) staat achter het knopje rechtsboven: onderdelen, backup, CSV, herinnering, taal en land.

### Vandaag
* `V.dag` maakt een lijst delen `BQ` met `blk`. Een kaartje (`kaart`, `vierK`) opent een eigen scherm (`deelHtml`, `U.blk`).
* De volgorde is slaap, energie, stemming, spanning, gewerkt, bewegen, eten, extra's, dagboek. De eerste 5 zijn vragen op Vandaag zelf, de rest heeft een eigen scherm. `volg` en `nogOpen` kiezen het volgende deel, `openV` de open vraag.
* Slaap is 3 stappen (`SLS`): hoe sliep je, je uren, hoelang lag je wakker. Stap 2 en 3 mag je overslaan.
* Doelen, Zorgen en Laatste keer (`LOS`) staan onder Meer en tellen niet mee voor een volledige dag. Dagboek en doelen ook niet (`vrij`).
* 's Ochtends is alleen slaap genoeg (`ochtend`). Tot 4 uur 's nachts hoort bij de dag ervoor (`today`). `DAG` is de dag op het scherm, ook als de app 's nachts open bleef.
* Is de dag klaar (`dagAf`), dan staan er een grote bloem en hooguit 1 inzicht (`eerst`). De kaartjes zitten dan dicht onder Pas iets aan.
* De start is 3 schermen (`startW`, `startV`, `keuzH`): welkom, je vraag, wat past bij jou.
* De eerste 14 ingevulde dagen: hooguit 1 kaart per dag (`begin`), niet op een zware dag. Op Vandaag staat nooit meer dan 1 kaart (punt 88). Na een pauze van 7 dagen staat er Welkom terug (`wegW`), zonder verwijt.
* Op zondag en de laatste dag van de maand rond je af (`weekVul`, `maandVul`, `wTaak`, `mTaak`, `rondK`), 1 stuk per scherm (`U.si`). Daarna kan het nog `NOG` dagen.

### Tekenen
* De bloem (`bloem`, `blad`, `bvorm`, `groot`, `boeket`, `tuin`): 1 blad per deel, hoe beter hoe groter, dus bij spanning staat rustig rechts. Het blad van gevoel volgt je stemming (`blad`) en is een stap kleiner bij veel spanning. Het midden is geel als je iets schreef (`wr`). Een rustdag geeft geen blauw (`kleurt`), alleen een leeg blad: blauw is altijd bewogen.
* Geef elke tekening een vaste maat, anders blaast de iPhone ze op. Tekeningen in de kop staan in `.tek`, met `--h` en `--r`. Het witte vel schuift er 26 pixels over.
* Bouwstenen: `vak`, `vijf`, `trio`, `chip`, `schuif`, `det` (onthoudt of een stuk open staat), `vouw`, `lijst`, `dagW`. Gebruik die in plaats van een nieuwe opmaak.
* Kleur heeft 1 betekenis: alleen een deel van je dag heeft een kleur (`--c1` tot `--c5`, `KL`), het dagboek is geel, wissen is rood, de rest is neutraal. De hoofdknop is `--ink`. Gekozen is overal `.on`: een tint en een rand.
* `--k_sleep`, `--k_energy`, `--k_mood` en `--k_tens` lijken ongebruikt, maar worden bij het tekenen samengesteld. Schrap ze niet.
* Lettergroottes schrijf je als `calc(16px*var(--z))`, want ze groeien mee met de tekstgrootte van de iPhone (`maat`, klasse `groot`).
* `#boven` houdt de bovenrand scherp op iOS 26 en is minstens 14 pixels hoog. Zet nooit een apple-mobile-web-app-status-bar-style in de kop. `--nb` is de ruimte onder de tabs.
* Een dichte rij zegt haar conclusie (`kortR`), geen uitleg over wat erin zit.

## Gegevens
Alles staat in IndexedDB `sport-tracker` (`load`, `save`, `flush`, `put`). Hernoem of verwijder nooit een veld zonder de oude gegevens om te zetten. Komt er een veld bij, pas dan ook `FORM` aan, het voorbeeld, de CSV (`KOL` en `KOLK`) en als het bij je dag hoort `dagD` en de tabel Per dag in `bestand`.

* **`S.days["2026-12-24"]`**
  * sleep, energy, mood (5 is top), tens (5 is heel veel spanning): 1 tot 5
  * tb en tu: naar bed en opgestaan ("23:15"). bed (1 tot 3) volgt vanzelf uit tb. wak: wakker gelegen, 1 tot 4, vanaf 3 langer dan 30 minuten
  * work: 1 nee, 2 halve dag, 3 hele dag. dienst: 1 vroeg, 2 laat, 3 nacht
  * mv: trainingen met t, min, z (hoe zwaar), p, en bij kracht m. rest: rustdag
  * food: veg (1 geen, 2 beetje, 3 genoeg) en ids uit `YES` en `LESS`. snack: 1 tot 3
  * tag en x: extra's (x is id met true of een graad 1 tot 3). vk: of je de extra's bekeek. con: contact 1 tot 3. glas: glazen alcohol 1 tot 3
  * gw: een vergeten dag die je een gewone dag noemde. Enkel een merkteken, zulke dagen zitten niet in `Q()` (`isGw`)
  * note: dagboek. th en tho: wat je bezighield (tho in eigen woorden). keep: iets om te onthouden
* **`S.weeks["2026-12-21"]`** (sleutel is de maandag): weight, prog (per doel 1 tot 3), guess (geschatte mood, tens, sleep, of skip), nood (weekvragen a, c, r), gaf en nam (wat energie gaf en kostte)
* **`S.months["2026-12"]`**: waist, shoulder, chest, arm, thigh, photo, kon (dagen dat iets niet lukte, 1 tot 4)
* **`S.conf`**
  * Instellingen: goal, seen, land, lang, her (herinnering), hq, bkl, wil (je eigen vraag: energy, sleep, tens of mood), inv (wanneer je invult: 1 's avonds, 2 's ochtends over gisteren, 3 wisselt), rust (even geen doelen), nietgw (vergeten dagen waar Laat maar op stond), hoe (hoe vaak je iets al doet, per proef, 1 tot 3), pnee (sinds wanneer geen voorstel voor een proef), nee (wat je nooit eet), parts (per onderdeel de perioden dat het aan stond), own (eigen extra's)
  * Doelen en stap: aims, step, steps, nostep. Proef: trial, trials
  * Eigen woorden: ik (over mij), mee (uit gesprekken met AI), zorg, keer, groot. Voor de stip en de zin over stilvallen: sig, stil
* **Oud, niet meer gevraagd, blijft in de backup, en behalve who ook in de CSV:** dag eat, foc, food.free; week focus, fit, lig; maand who (WHO 5, punt 71), vlot, fit, push, pull, plank, rhr; conf free en kort. Een oud vinkje Veel stress wordt spanning 4 (`old`).

Zo lees je gegevens:
* Alles wat rekent of toont, leest `Q()`: je dagen zonder wat uit staat. Alleen bewaren, backup en CSV lezen `S.days`. Een onderdeel uitzetten verbergt, het wist nooit.
* `staatAan(k)` zegt of een onderdeel aan staat, `on(k)` of je het nu ook ziet. `UITS` staat uit tot iemand het aanzet, `nogAan` houdt het aan voor wie het al gebruikte.
* Een extra die ontbreekt, is alleen nee als het toen aan stond (`asked`) en je de extra's bekeek (`bek`). Niet bewogen telt alleen bij een rustdag (`bew`).
* Zware berekeningen gaan door `mem` en `vb` en worden 1 keer gemaakt tot er iets verandert.
* Een dagnummer (`dnr`) moet altijd een heel getal zijn.

## Rekenen
* Verander niets aan `verbanden`, `links`, `kans`, `KP`, `zFor`, `LIM`, `ZT` en `ZD` zonder het na te rekenen met `tests/verbanden.js`, `tests/kans.js` en `tests/toeval.js`. De metingen staan in de geschiedenis (punt 5, 9, 10, 43, 50, 65, 66).
* Een duidelijk verband (`links`) was op 2 maandeinden na elkaar sterk genoeg. Een eerste indruk (`indruk`) heeft een kans (`pct`), nooit boven 95%, in de eerste 60 dagen pas vanaf 70%, daarna vanaf 50%.
* `links().L` heeft een volgorde, `links().Z` gaat over dezelfde dag: apart onder Gaat vaak samen, zonder kans, nooit op Vandaag, en nooit de basis van een stap.
* Komt er een vergelijking bij in `verbanden`, zet ze dan in `LOG` (te raden) of `VERW` (verwacht) als dat zo is.
* Woorden als beter, minder, beste en zwaarste staan er alleen als het verschil groter is dan toeval (`anders`, `woord`, `jaar`, `mrep`).
* Een lopende proef verklapt zichzelf niet: `hid()` geeft de hoofdvraag, en die blijft weg uit elk cijfer, verband, signaal, rapport en uit de tekst voor AI. Enige uitzondering is de melding dat je stemming al lang laag is.
* Een proef: `TRIALS`, `ownTrial`, `trialRes`, `trialHtml` (eigen scherm, `U.vb` is dan `proef`), `uitsHtml` (de uitslag), `prfV` (het voorstel). Loten per dag (`PD`) of per week, start op maandag, 1 hoofdvraag vooraf, geen tussenstand. Alcohol wordt nooit per dag geloot. Geen eigen proef met medicatie, roken of klachten.
* Een stap (`STAP`, `stapKies`): 1 tegelijk, 4 weken, ongeveer 1 dag per week meer dan nu, niet tijdens een proef, geen beweging bij ziekte of pijn. 7 lege dagen is stilstand (`stapGat`), geen uitslag.
* Zwaar bewegen telt dubbel en licht (z 3) telt niet voor de 150 minuten. Fastfood telt dubbel (`good`), dat is een keuze van de app.
* Overdag slapen (`dagslaap`) telt niet mee bij bedtijden. De week begint overal op maandag. In de Golfstaten is het weekend vrijdag en zaterdag (`isWe`).

## Als het slecht gaat
* `zwaar` kijkt of stemming, energie, slaap, spanning, wakker liggen of gewicht al weken slecht staan. De app zegt dat in gewone woorden, raadt de huisarts aan en toont hulplijnen (`LIJN`, `hulpK`). Kijk de nummers elk jaar na (laatst december 2026).
* In een zware tijd stelt de app geen eten, sport, schema of proef voor. Even geen doelen (`rustig`) zet stap, doelen en raad uit.
* Staat er iets over niet meer willen leven in het dagboek (`NOOD_W`), dan komt de kaart met hulplijnen er 1 keer. Bovenaan de tekst voor AI staat `NOODR`. Laat dat bovenaan staan.
* Er is geen diagnose, en geen zin die belooft dat Howday klachten voorkomt, vermindert of ontdekt.

## Tekst voor AI
* 1 tekst om te kopiëren (`rap`): `opdracht` en `bestand`. De laatste 13 weken (`RW`) dag per dag, het jaar per week en per maand. Kopiëren kan vanaf 14 dagen. Ervoor staat de knop er grijs, met hoeveel dagen het nog duurt.
* Eigen woorden (dagboek, over mij, doelen, namen van eigen extra's, zorgen, lijst, open weekvragen, wat er groots veranderde) gaan alleen mee met het dagboek. Let daarop bij alles wat je toevoegt aan `opdracht`, `bestand` of `known`. De vraag die iemand voor dit rapport schrijft, gaat altijd mee.
* Regels die moeten blijven: over wat ik doe en nooit over hoe ik ben, motieven alleen als vraag, tijd in bed is geen slaap, de volgorde binnen 1 dag is onbekend, en een studie alleen als de AI ze zelf opende.
* Op het Rapport scherm komt niets bij zonder iets weg te halen. De tekst noemt geen merk als enige.

## Beslist door de gebruiker
Deze keuzes gelden tot de gebruiker ze zelf verandert.

**De app**
* Howday wordt geen psychologie app. De info voor een arts, coach of psycholoog zit erin, maar de app pakt daar niet mee uit: gewone woorden, geen patiënt, klacht of therapie. Geen vraag over zelfdoding en geen vragenlijst die op een diagnose lijkt, ook niet in de plaats van de WHO 5.
* Het thema is bloemen. 1 ding tegelijk. Iets erbij betekent iets eruit.
* Geen extra vragen voor uitzonderingen: die horen in het dagboek. Geen knoppen voor gevoelens. Extra vragen per week of maand mogen, maar staan uit voor nieuwe gebruikers (`UITS`).
* Weg en niet terug: de keuze voor enkel 4 vragen, hoe fit je je voelt, de focus van de week, bewust genoten, wat je liet liggen, een oordeel per maaltijd, kilo's en sets.
* Eten is aantikken: geen calorieën of macro's. Kracht per spiergroep is een optie die uit staat.
* Niet bouwen: AI chat, trainingsschema's, foto's van maaltijden, punten, reeksen, ranglijsten, een server, account, betalingen, een aparte app voor Android (de website werkt er wel), een derde taal of een bladzijde voor een coach.

**Dagboek**
* Eerst een leeg veld om vrij te schrijven of in te spreken. De beginzinnen (`AAN`) zijn hulp, nooit verplicht, en een vrije tekst telt net zo goed.
* Het dagboek komt na Extra's. Wat je bezighield en Iets om te onthouden staan onder Nog iets?

**Verbanden**
* Wat iedereen kan raden (`logisch`) staat dicht onder Wat je wellicht al wist en komt nooit op Vandaag. Wel zichtbaar: Minder dan je zou denken (`minder`), de uitzonderingen en wat tegen de verwachting in gaat.
* Geen studies bij verbanden, signalen en proeven. Alleen een stap die nog niet uit je eigen dagen komt, toont haar bron, met erbij dat een andere studie iets anders kan vinden.
* Contact (`con`) en wakker liggen (`wak`) zitten bewust niet in de verbanden.

**Rapport van een AI**
* 1 soort verslag, als tekst om te kopiëren, zonder bestand. Het antwoord komt niet terug in de app.
* Het is een eyeopener met blinde vlekken en raad, redelijk formeel, met 1 proef en geen lijst werkpunten.

## Regels
* Schrijf alle teksten in het Nederlands, kort en zonder streepjes, in ``Ta`...` `` of `Ta(...)`, en zet de Engelse vertaling in `taal-en.js`. Wat in de opslag staat blijft Nederlands, eigen woorden worden nooit vertaald.
* Ontwerp voor 390 bij 797 pixels. Knoppen minstens 44 pixels hoog. Licht en donker, Nederlands en Engels moeten allemaal werken, ook voor wie de app laat voorlezen: een bloem zegt hoe de dag was (`hoeD`), een leeg veld krijgt uitleg (`fout`).
* Schrijf zoals je praat, niet zoals een chatbot: zeg gewoon wat er is, zonder Niet dit, maar dat. Troost alleen na een zware dag of een pauze. Geen lijst van punten die elk met een vet zinnetje beginnen.
* Wat iets wist, krijgt Zet terug (`toast` met een functie), of vraagt eerst bevestiging.
* Een nieuw soort scherm hoort in `diep` en `popstate` (terug vegen). Een nieuw veld waarin je typt hoort in `typt` en `typtZ`. Een knop die zelf iets bewaart of wist, hoort in `NVB` (het voorbeeld).
* Een nieuw bestand dat zonder internet nodig is, hoort in `BESTANDEN` in `sw.js`. Verander je het icoon, verhoog dan `?v=` in het adres.
* De Content Security Policy laat niets naar buiten. Dat is de bedoeling.
* Backup versie 1 (zonder slot) en 2 (met wachtwoord) moeten allebei blijven werken. Een teruggezette backup verandert de taal niet en bewaart wat er stond.
* Zet nooit persoonlijke gegevens, backups of sleutels in de map of op GitHub.
* Doe 1 stap per keer. Leg in gewone taal uit wat je veranderde en hoe de gebruiker het test.

## Testen
* `docs/regels.md` zegt in gewone taal wat altijd waar moet zijn op het scherm. `node tests/regels.js` kijkt dat na bij 116 verzonnen mensen (`tests/mensen.js`), in ongeveer 1 minuut. `tests/natellen.js` hoort daarbij en telt elk cijfer na.
* `docs/controle.md` is de opdracht voor een volledige controle. Draai ze na een grote verandering.
* Draai na elke wijziging `node tests/taal.js`, `node tests/knoppen.js`, `node tests/tijdzone.js`, `node tests/fouten.js` en `node tests/regels.js`. Alle 5 geven 0 fouten.
* Vind je een fout in wat de app toont: maak eerst een regel of een vast geval (`tests/fouten.js`) dat ze ziet, en herstel ze daarna pas.
* Verhoog bij elke ronde `VERSIE` (nummer van het punt hieronder, en de dag). Kijk na het zetten op `main` of https://rke98.github.io/howday/ gelijk is aan `index.html`. Een toestel heeft de nieuwe versie pas de 2e keer dat de app opent. Raak je `zwaar` aan, dan ook `node tests/zwaar.js`. Verander je wat een dag laat meetellen, dan ook `node tests/gewoon.js`. Raak je de proef aan, dan ook `node tests/proef.js`.
* `node tests/verbanden.js 60` en `node tests/kans.js 60` geven voor en na precies hetzelfde.
* Open de app met Playwright op 390 bij 797, met `timezoneId` Europe/Brussels. Vul in, herlaad en kijk of alles er nog staat. Test ook een oude backup.

## Nog te doen
* Nog niet geprobeerd op een echte iPhone: de herinnering via de agenda (`her`, `ICS`). Werkt ze niet, haal ze dan weg.
* Later: Apple Health, echte meldingen en een automatische backup (opdracht 6).
* Nog nodig van buitenaf: een jurist over medische hulpmiddelen, en een psycholoog die de teksten bij een zware tijd nakijkt.

## Rondes na de opruiming
Elke ronde 1 punt van hooguit 5 regels. De nummers lopen door op de geschiedenis.

70. Opdracht 1: dit bestand is ingekort, de 69 rondes staan in `docs/geschiedenis.md`. `index.html` is niet veranderd.
71. Opdracht 2: de WHO 5 is weg van elk scherm, uit de tekst voor AI en uit de CSV, want de licentie laat geen verkoop toe. Oude antwoorden blijven in de backup. Wie alleen daar laag scoorde, krijgt geen melding meer. `praat` en `vlot` staan uit voor nieuwe gebruikers, dus die zien aan het einde van de maand geen kaart. Bij Opties staat Testcijfers (`tcL`): 3 aantallen die een tester zelf kopieert en verstuurt.

72. Opdracht 3: je eigen vraag (`conf.wil`, `VRG`), te kiezen bij de start of bij Opties. Ze stuurt de kaarten op dag 3, 5, 7 en 14, de eerste zin van het weekrapport, de volgorde van `eerst` en staat in de tekst voor AI. Lees ze met `wil()`: die zwijgt zolang een proef over hetzelfde loopt. De kaarten zeggen alleen wat er gebeurde (`vrgZ`, `vrgF`), met hoe vaak het in het geheel zo was, nooit een oorzaak. Bij slaap telt de dag ervoor. Een gekozen vraag zet de extra's aan die een proef later nodig heeft (`VRX`), en de app zegt dat.

73. Opdracht 4: is gisteren of eergisteren leeg, dan vraagt Vandaag of het een gewone dag was (`gatD`, `gatH`), op de plaats van de tip. Ja zet alleen `gw`, met een klein grijs bloempje in de strook, je week en je maand. Vul je die dag toch in, dan is `gw` weg (`set`). Niet na een pauze, en bij wie 's ochtends invult alleen over eergisteren. `tests/gewoon.js` toont dat 10 gewone dagen niets veranderen.

74. Opdracht 5: de proef heeft een vaste plek bovenaan bij Verbanden (`prfRij`, vanaf 7 ingevulde dagen) en een eigen scherm. Vanaf dag 14 stelt Vandaag 1 proef voor bij je eigen vraag (`prfV`, `prfH`): wat nu het minst vaak lukt. Weet de app dat niet, dan vraagt ze het 1 keer (`hoe`). Geen voorstel in een zware tijd, bij even geen doelen, met medicatie of tijdens een stap. Alcohol alleen voor wie het aantikte. De uitslag heeft 5 vormen (`uitsHtml`) en daarna 3 keuzes (`uitd`). Ermee doorgaan wordt een stap. Loting, duur en grenzen zijn niet veranderd.

75. De blaadjes nagekeken. Een rustdag was 0,3 of 0,6 blauw, nu 0 en zonder kleur. Het blad van eten wordt een kwart kleiner als er te veel bij was dat liever minder mag (`eetT`), ook onder de grens van gevarieerd, en wat je nooit eet telt niet meer tegen. In de bloem van een maand is bewegen het geheel per week (`maandV`): 300 minuten stevig is vol. Slaap, energie en gevoel klopten. `good` en alle cijfers zijn gelijk gebleven.

76. De hele app nagekeken op logica. Een week of maand die nog loopt heet nooit Dit was, maar Tot nu toe (`weekZ`, `monthHtml`, `wasM`). 1 keer iets is nooit te veel (`foods`), een tip over wandelen komt niet op een rustdag (`tip`), een proef zegt op een vorige dag Die dag (`nuTx`), een stap die zakte staat er als van 5 naar 3 (`jStap`), en het jaar zegt pas dat maanden op elkaar leken vanaf 3 maanden met 10 dagen (`kan`). Een maand die voorbij is toont geen gewicht van daarna (`hist`), en geeft net als de week geen raad over eten of sport bij snel afvallen. Aan de toetsen is niets veranderd.

77. Op het eerste startscherm staat onder Volgende de regel Ik heb al een backup (`stb`, knop `bkopen`). Na het terugzetten sta je meteen op Vandaag, na Annuleer weer op het startscherm. De hele weg van bewaren en terugzetten is nagekeken met elk veld, in 3 tijdzones, met kapotte bestanden en met bijna 19.000 willekeurige stappen: de app keurde haar eigen backup altijd goed.

78. De regels (`docs/regels.md`) en hun test. Ze rekent zelf na uit de ruwe dagen, zonder de functies van de app, anders keurt een fout zichzelf goed. De app van voor punt 75 geeft er honderden fouten op. Ze vond 5 nieuwe: raad over eten na een zware maand of bij even geen doelen (`lijfRij`), 1 dagen per week (`mrep`), 1 nachten in de tekst voor AI (`bedF`), gisteren bij de spiergroepen op een vorige dag (`agoT`), en een zin over je nacht tijdens een proef over slaap (`tip`). Een nieuw soort mens of scherm hoort ook in de test.

79. De knop om te kopiëren voor een AI verdween voor dag 14, en de gebruiker zocht ernaar. Hij staat er nu altijd (`copy`, grijs met `copyw` eronder). De zin over 14 dagen bovenaan is weg. Nieuwe regel 17: wat pas later kan, staat er al. De test keek tot nu toe alleen of wat er staat klopt, niet of er iets ontbreekt.

80. De proef bij Verbanden staat er nu ook voor dag 7 (`prfRij`), grijs, met hoelang nog. In een zware tijd of bij even geen doelen blijft ze weg. Nog een les: kijk na of een nieuwe versie echt online staat voor je zegt dat de gebruiker ze kan testen. Van 29 december tot 1 januari stond GitHub Pages uit omdat de map op privé stond, en draaide de iPhone ongemerkt op de oude versie.

81. Onderaan Opties staat welke versie op dit toestel staat (`VERSIE`, `versie`), zodat een tester kan zeggen of die bij is. `tests/fouten.js` geeft een fout als het nummer niet meeging.

82. De bladen waren te groot, gemeld door de gebruiker: bij Slecht was een vijfde gekleurd, en met weinig spanning erbij de helft, want gevoel was het gemiddelde van stemming en spanning. Nu volgt het je stemming, en `bvorm` begint bij een puntje: 7, 21, 41, 67 en 100% gekleurd. De knoppen waarop je tikt krimpen mee. In je week is het kortste blad langer, want daar is het hart groter (`boeket`). Regel 18 meet het oppervlak na. Aan het rekenen is niets veranderd.

83. De grote controle volgens `docs/controle.md`, met een frisse blik op 50 beelden. Hersteld: je slechtste maand en een proef van 0% zaten achter de heuvel (`jaarT`, `plant`), laag duurde langer dan je invulde (`zwaar`), Signalen sprak het blok erboven tegen, geen verband heette na 3 weken al een antwoord (`linksHtml`), en perioden van 10 en 28 dagen werden vergeleken (`freqL`). De testen telden bijna geen cijfers na: `tests/natellen.js` doet dat nu, en regel 19 tot 25 kwamen erbij. 35 fouten in een kopie van de app worden nu allemaal gezien. `VAN=101 node tests/regels.js` geeft andere mensen. Aan de toetsen is niets veranderd.

84. De 7 voorstellen uit de grote controle, goedgekeurd door de gebruiker. De strook blijft in kleur als je je week nog moet schatten (`strip7`), een zware dag vraagt niet om een backup (`bkH`), een week of maand die alleen lager is dan je eigen weken heet zwaarder dan je gewend bent (`eig`), een tip komt pas na de vragen (`raad`), en bij wat goed ging staat een vinkje in plaats van een pijl, anders een rondje (`pt`). Koos je zelf geen doel, dan heet 3 dagen een voorstel (`goalZ`). De proef blijft altijd staan: kan het nu niet, dan zegt de grijze rij waarom (`prfRij`). Regel 26 en 27 zijn nieuw.

85. De gebruiker vroeg of teksten of ontwerpen verraden dat AI ze maakte. Herschreven in 2 talen: de uitleg bij het dagboek (7 vette punten werden 4 zinnen met het voorbeeld), de zinnen van de soort Niet dit, maar dat, en de troost die telkens terugkwam (Dat is ook een antwoord). Wat waarschuwt bleef, korter: geen bewijs, geen oorzaak, niets over je gezondheid. `tests/fouten.js` ziet het als zo een zin terugkomt, en regel 21 zoekt nu de nieuwe zin. De tekst voor AI en het rekenen zijn niet veranderd. Nog niet gedaan: de vele gelijke kaartjes met een icoon, en de openbare map.

86. Gewerkt staat net na spanning, gevraagd door de gebruiker: het is een vraag op Vandaag zelf, en tussen eten en extra's sprong je daarvoor even terug. Na spanning komt ze vanzelf (`pick`, `openV`), niet na een zware dag en niet 's ochtends. Zo was deze dag heeft dezelfde volgorde (`dagD`). Ook hersteld: op een vorige zware dag opende Verder met gewerkt een leeg scherm (`vrd`). Aan het rekenen is niets veranderd.

87. De app nagelopen op gebruiksgemak. Een fout hersteld die er sinds punt 73 in zat: tikte je bij je week of maand een ingevulde dag aan, dan stond er alleen Een gewone dag, en niet wat je invulde (`dagK`). Geen enkele test opende dat vel: `tests/natellen.js` doet dat nu bij elke dag. Ook hersteld: Alcohol brak midden in het woord bij Hoe vaak (`.hv`), en het pijltje achter een regel stond lager dan de tekst.

88. De 5 voorstellen na punt 87, goedgekeurd door de gebruiker. Kaarten op Vandaag wachten tot je dag klaar is, 1 tegelijk, in deze volgorde: vergeten dag, `begin`, backup, proef, inzicht (`rust1`, `inz`, `bkT`). Tot dan staat er een rij Gisteren nog invullen. Wie zijn dag nooit afmaakt, krijgt de backup na 4 weken toch, onderaan (`bkL`). Je week schatten heeft 1 knop, Overslaan (`gskip`). Rustdag gaat vanzelf verder als je alles afloopt (`rest`). Extra's bekeken zonder iets aan te tikken heet Geen. Wat onder je dag staat, zijn rijen (`kn`, `.prk`). Regel 28 en 29 zijn nieuw.

89. De app werkt ook op Android, gevraagd door de gebruiker: iemand met Android vult mee in. Een backup of afspraak bewaren lukte daar niet, en in Chrome op een computer ook niet: Chrome weigert json en ics in het deelmenu, en de app bleef om nog een tik vragen. Het deelmenu is er nu alleen op iPhone en iPad (`give`), de rest krijgt een download. De uitleg over het beginscherm, de backup en de herinnering volgt het toestel (`AND`, `HOE`, `safHtml`). De tekst op de iPhone is op 2 woorden na gelijk. Nog niet geprobeerd op een echt Android toestel.

90. Een nieuw icoon, gevraagd door de gebruiker: een volle bloem met een witte rand op hemelsblauw. Het beige dat stoorde, was het icoon van voor 28 december: een iPhone houdt het icoon van de dag waarop je de app op je beginscherm zette. `icon-512m.png` is voor Android, met meer ruimte rond de bloem, want daar snijdt elk toestel zijn eigen vorm uit.

91. De app nagekeken op Android, gevraagd door de gebruiker: 6 nagebootste toestellen van 360 tot 800 pixels breed, licht en donker, 2 talen, grote letters en de balk van Android onderaan. De kaart Zet Howday op je beginscherm stond er op elk tabblad en duwde je vragen uit beeld. Op Android staat ze nu alleen bij Opties en onder een dag die klaar is (`safHtml`), want daar wist de browser niets na een week. Ze telt niet mee als de ene kaart van punt 88. Op de iPhone blijft ze bovenaan. Op een smal scherm viel Stemming net buiten haar kaartje (`.krt`). `tests/fouten.js` kijkt nu ook of elk scherm echt op het scherm komt (`teken`).

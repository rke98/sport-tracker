# Howday: opdrachten voor Claude Code

Dit bestand hoort in de hoofdmap van Howday, naast `CLAUDE.md`. Er staan 6 opdrachten in. Doe er 1 per keer, in deze volgorde, en alleen de opdracht die ik noem.

## Waarom

Howday is technisch ver, maar alleen ik gebruik ze. Binnenkort testen ongeveer 50 mensen die mij niet nodig mogen hebben om de app te begrijpen. De meeste mensen stoppen in de eerste 30 dagen met zo een app. Deze opdrachten zorgen dat een nieuwe gebruiker:

1. niet overweldigd wordt,
2. in de eerste 14 dagen iets leert over de vraag die hem of haar bezighoudt,
3. na een vergeten dag gewoon verdergaat,
4. een echte uitslag krijgt uit een proef op zichzelf.

Kies bij twijfel wat voor die nieuwe gebruiker het eenvoudigst is.

## Zo werk je

* Lees eerst `CLAUDE.md`. De regels daar blijven gelden. Spreekt een opdracht hier een ouder punt tegen, dan wint deze opdracht. Zeg dat er dan bij.
* Kijk in de code voor je iets aanneemt. De namen hieronder klopten op 29 december 2026.
* Begin elke opdracht met een kort plan: wat je verandert, welke gegevens het raakt, en wat je niet zeker weet. Wacht op mijn akkoord voor je code schrijft.
* Maak voor elke opdracht een aparte git branch en 1 duidelijke commit. Is er nog geen git, stel dat dan eerst voor. Push niets zonder dat ik het vraag.
* Verander niets aan het rekenen: `verbanden`, `links`, `kans`, `zFor`, `LIM`, `ZT` en `ZD` blijven gelijk.
* Bestaande gegevens blijven altijd werken. Komt er een veld bij, pas dan `FORM` aan en test een oude backup.
* Iets erbij betekent iets eruit. Vandaag blijft passen op 1 scherm van 390 bij 797 pixels.
* Bouw niets dat hier niet staat. Heb je een goed idee, zet het dan in 1 zin onderaan je antwoord.

## Klaar betekent, bij elke opdracht

* `node tests/taal.js`, `node tests/knoppen.js` en `node tests/tijdzone.js` geven geen fouten.
* `node tests/verbanden.js 60` en `node tests/kans.js 60` geven precies hetzelfde als voor je begon. Draai ze dus ook vooraf.
* Je opende de app met Playwright op 390 bij 797 pixels, in het Nederlands en Engels, licht en donker, met Europe/Brussels. Je bekeek de schermafbeeldingen zelf.
* Je testte 3 gebruikers: iemand die nieuw is, iemand met een jaar gegevens, en iemand die een oude backup terugzet.
* Na herladen staat alles er nog.
* `CLAUDE.md` is bijgewerkt: 1 nieuw punt van hooguit 5 regels, en oude punten die niet meer kloppen zijn aangepast.
* Je zegt in gewone taal wat er veranderde en hoe ik het in 2 minuten op mijn iPhone test.

---

## Opdracht 1: CLAUDE.md korter maken

**Probleem.** `CLAUDE.md` is 56 kB en wordt bij elk gesprek volledig gelezen. Oude rondes spreken nieuwe tegen, en belangrijke regels vallen niet op.

**Doe dit**

* Hou in `CLAUDE.md` alleen wat bij elke wijziging nodig is: doel, opbouw van de app, gegevens, regels, tests, en beslissingen die nu nog gelden. Mik op hooguit 200 regels van gewone lengte.
* Verplaats de 69 rondes naar `docs/geschiedenis.md`, zonder er iets uit te schrappen. Zet in `CLAUDE.md` wanneer je dat bestand moet lezen.
* Maak 1 lijst "Beslist door de gebruiker" met alle keuzes die nog gelden.

**Klaar als** elke regel die nog geldt terug te vinden is, en `index.html` niet veranderd is.

---

## Opdracht 2: rustige start, zonder WHO 5

**Probleem.** De WHO 5 heeft een licentie zonder commercieel gebruik, dus ze moet weg voor Howday ooit geld vraagt. En een nieuwe gebruiker krijgt vragen waar niemand om vroeg.

**WHO 5 eruit**

* Verwijder de vragen, antwoorden, uitleg en score van elk scherm, in beide talen en in het voorbeeld (`WHO`, `WHOA`, `WHOU`, `whoS`, `whoL`, `whoHtml`, `whoNu`, de acties `who`, `whob` en `whor`, het deel `who` in `BASE`, `mTaak`, `laagHtml`, `toenHtml`, het maandrapport en `voorbeeld.js`).
* Haal ze ook uit de tekst voor AI (`opdracht`, `bestand`, `known`) en uit de CSV.
* Oude antwoorden in `S.months[...].who` blijven geldig in `FORM` en blijven in de backup. Toon ze nergens meer.
* Zet er geen eigen vragenlijst voor in de plaats. Neem ook geen zinnen over die erop lijken.
* De richtlijn van de WHO over bewegen mag blijven. Dat is iets anders.
* **Let op de veiligheid.** `zwaarNu` gebruikt de score als 1 van de tekens dat het lang slecht gaat. De andere tekens (stemming, energie, slaap, spanning, wakker liggen) moeten precies blijven werken. Schrijf daar een test voor: `tests/zwaar.js`, met iemand die 4 weken laag zit, iemand die normaal schommelt en iemand die stopt met invullen.

**Minder standaard aan voor nieuwe gebruikers**

* Zet `praat` (weekvragen) en `vlot` (dagen dat iets niet lukte) bij `UITS`. `zorg`, `laatst`, `weight` en `body` staan daar al.
* Wie ze ooit invulde, houdt ze aan. Breid daarvoor `nogAan` uit, zoals bij de andere delen.

**Testcijfers kopiëren**

* Zet bij Opties een rij "Testcijfers". Ze toont en kopieert alleen: dagen sinds de eerste ingevulde dag, aantal ingevulde dagen, en ingevulde dagen in de laatste 7.
* Geen scores, geen tekst, geen datum, geen naam. De gebruiker ziet vooraf precies wat er gekopieerd wordt en verstuurt het zelf. De app stuurt niets.

**Klaar als** een zoekopdracht naar "WHO 5" in `index.html`, `taal-en.js` en `voorbeeld.js` niets meer geeft op een scherm of in de tekst voor AI, en een nieuwe gebruiker bij het afronden van zijn eerste week hooguit 1 scherm ziet.

---

## Opdracht 3: één eigen vraag

**Probleem.** De kaarten van de eerste 14 dagen (`begin`) zijn voor iedereen gelijk. Ze zeggen niets over waarom iemand Howday opende.

**Doe dit**

* Vraag bij de start: "Wat wil je te weten komen?" Met 4 keuzes, en overslaan mag:
  * Waarom ben ik vaak moe? (`energy`)
  * Hoe slaap ik beter? (`sleep`)
  * Wat geeft mij rust? (`tens`)
  * Wat maakt een dag goed? (`mood`)
* De start blijft 3 schermen. Voeg dus iets samen. Stel in je plan voor wat.
* Bewaar de keuze in `conf`, met een naam die nog niet bestaat. Aanpassen kan bij Opties. Wie de app al gebruikt, krijgt de vraag niet opgedrongen.
* Laat deze plekken naar de gekozen vraag verwijzen:
  * de kaarten op dag 3, 5, 7 en 14 in `begin`,
  * de eerste zin van het weekrapport,
  * de volgorde van de eerste indrukken op Vandaag (`eerst`): eerst wat over de vraag gaat,
  * de tekst voor AI, naast de vraag die iemand daar zelf schrijft.
* Op dag 7 ziet iedereen iets over zijn vraag. Beschrijf dan alleen wat er gebeurde, bijvoorbeeld: "Je had het meeste energie op zaterdag. Die dag was je buiten." Noem het geen oorzaak en geen verband.
* Voor wie niets koos, blijft alles zoals nu.

**Klaar als** 4 verzonnen gebruikers met elk een andere vraag op dag 7 en dag 14 een andere kaart zien, en geen enkele zin een oorzaak beweert.

---

## Opdracht 4: een vergeten dag in 1 tik

**Probleem.** Wie een dag mist, ziet een gat. Dat voelt als falen, en dan stoppen mensen.

**Doe dit**

* Was gisteren of eergisteren leeg, toon dan bij Vandaag 1 rustige regel: "Gisteren niet ingevuld. Was het een gewone dag?" met 2 knoppen: "Ja, een gewone dag" en "Laat maar".
* "Ja" bewaart alleen een merkteken op die dag, bijvoorbeeld `gw: true`. Vul nooit scores in die de gebruiker niet gaf.
* Zo een dag telt nergens mee als ingevuld: niet bij `dDone`, verbanden, indrukken, signalen, proeven, gemiddelden, weekrapport of testcijfers.
* In de week, de maand en de strook boven de bloem krijgt ze een klein neutraal bloempje, zodat er geen gat is. Zeg in de tekst voor blinde gebruikers dat het een gewone dag was.
* Vult iemand die dag later toch in, dan verdwijnt het merkteken.
* "Laat maar" vraagt het voor die dag niet opnieuw. Vraag hooguit over 1 dag tegelijk, en niet na een pauze van 7 dagen, want daar is al "Welkom terug" voor.
* Gebruik geen reeks, geen punten en geen verwijt.

**Klaar als** een test aantoont dat 10 gewone dagen geen enkel cijfer, verband of signaal veranderen.

---

## Opdracht 5: de proef als hart van de app

**Probleem.** De proef op jezelf is wat Howday anders maakt, maar een nieuwe gebruiker vindt ze niet. De rij staat onderaan bij Verbanden, en alleen als er al verbanden of oude proeven zijn (zoek op `Test 1 ding echt uit`).

**Doe dit**

* Geef de proef een vaste plek die altijd zichtbaar is vanaf 7 ingevulde dagen.
* Stel vanaf dag 14 op Vandaag 1 proef voor die bij de eigen vraag past. Gebruik `main` van elke proef in `TRIALS`:
  * slapen: cafeïne, scherm in bed, laat eten of alcohol,
  * energie: bedtijd of snacks,
  * stemming: buiten, bewegen of minder schermtijd,
  * spanning: elke dag even rust.
* Kies de proef waar het meeste te winnen is. Is iets al bijna altijd zo, sla het dan over (`proefK` rekent dit al uit). Zijn er te weinig gegevens, vraag dan 1 keer: "Hoe vaak doe je dit nu?"
* Staat het vinkje dat nodig is nog uit, zet het dan aan bij de start van de proef en zeg dat.
* Een proef en een stap kunnen niet samen. Toon de kaart over een stap op dag 10 tot 13 daarom niet meer aan nieuwe gebruikers die een vraag kozen.
* Leg een proef uit in 3 zinnen die een vreemde begrijpt: wat je doet, dat de app loot, en wanneer je de uitslag krijgt.
* Maak het scherm met de uitslag het mooiste van de app. Er zijn 3 uitkomsten: duidelijk verschil, geen duidelijk verschil, te weinig dagen. Alle 3 moeten als een echt antwoord voelen. Zeg bij "geen duidelijk verschil" dat een klein verschil gemist kan zijn.
* Bied na een uitslag 3 dingen aan: ermee doorgaan, iets anders testen, of niets doen.

**Hou dit zoals het is:** de loting, de start op maandag, de duur, de grenzen, en dat de app geen tussenstand toont (`hid`). Stel geen proef voor als het slecht gaat (`zwaar`), tijdens "Even geen doelen", of met medicatie. Toon alcohol alleen aan wie alcohol bijhoudt, met de waarschuwing die er al staat.

**Klaar als** een nieuwe gebruiker zonder uitleg een proef start, elke dag ziet wat de bedoeling is, en een uitslag krijgt. Toon mij schermafbeeldingen van alle 3 de uitkomsten.

---

## Opdracht 6: proefversie als iPhone app

Begin hier pas aan als ik het zeg. Dit is de grootste opdracht. Splits ze in stukken en stop na elk stuk.

**Vraag mij eerst** of ik een Mac met Xcode heb en een Apple Developer account (99 dollar per jaar). Heb ik geen Mac, leg dan de mogelijkheden met een Mac in de cloud uit, met hun prijs. Zoek de actuele prijzen en regels op, reken niet op je geheugen.

**Opzet**

* Gebruik Capacitor in een aparte map, bijvoorbeeld `ios-app/`. De webapp in de hoofdmap blijft zonder bouwstap werken. Een klein script kopieert de webbestanden naar de app.
* Zet de service worker uit in de app. Controleer of de Content Security Policy de app niet blokkeert. Maak ze niet ruimer dan nodig, en leg elke wijziging uit.
* Schakel functies van de iPhone alleen in als ze er zijn. In Safari blijft alles werken zoals nu.

**In deze volgorde**

1. **De app opent op mijn iPhone** via TestFlight en neemt mijn gegevens over met een backup uit de webapp.
2. **Echte meldingen.** 1 per dag, op het gekozen uur, gepland op het toestel zelf, zonder server. Geen melding als de dag al ingevuld is. Na 7 stille dagen stopt ze vanzelf. De herinnering via de agenda verdwijnt in de app, niet in Safari.
3. **Automatische backup.** Bewaar na elke wijziging een kopie buiten de webopslag, want iOS kan webopslag wissen. Hou de laatste 7 dagen. Is de webopslag leeg, bied dan aan om terug te zetten. Apple verbiedt persoonlijke gezondheidsgegevens in iCloud (richtlijn 5.1.3). Zoek op hoe je deze map buiten de iCloud backup houdt, en controleer dat.
4. **Apple Health, alleen lezen:** stappen en uren slaap. Vraag toestemming op het moment dat iemand het aanzet, niet bij de start.
   * Toon de cijfers naast wat iemand zelf invulde. Vul nooit in hoe iemand zich voelt of hoe goed hij sliep.
   * Bewaar ze in aparte velden, met een herkomst.
   * Neem ze nog niet op in de verbanden, want meer vergelijkingen verandert de kans op toeval. Dat is een latere beslissing.
   * Stuur ze niet mee in de tekst voor AI, tenzij de gebruiker dat apart aanzet.

**Klaar als** de app een week op mijn iPhone draait zonder verlies van gegevens, ook na een update, herstarten en een dag zonder internet.

---

## Niet bouwen

* Een AI chat, trainingsschema's, calorieën, foto's van maaltijden, punten of ranglijsten.
* Een server, account, betalingen, Android of een derde taal. Dat komt pas als testers willen betalen.
* Een bladzijde voor een coach. Dat komt pas als coaches erom vragen.
* Zinnen die beloven dat Howday klachten voorkomt, vermindert of ontdekt.

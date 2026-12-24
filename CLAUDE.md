# Howday

Heette eerst Sport tracker. De opslag, de cache en de backup heten van binnen nog `sport-tracker`: verander dat niet, anders zijn oude gegevens en backups onbruikbaar.

Persoonlijke tracker voor slaap, energie, stemming, spanning, training en eten, met een dagboek. Eén gebruiker, op een iPhone, geopend vanaf het beginscherm (Safari, "Zet op beginscherm").

## Doel
* Bewustwording, geen exacte wetenschap.
* Invullen kost hooguit 1 minuut per dag. Elke nieuwe vraag moet haar tijd waard zijn.
* De app werkt zonder Claude, zonder account en zonder internet.

## Wat er is
* `index.html` bevat de hele app: opmaak, tekst en code. Ernaast staan alleen de bestanden voor de webapp (punt 3) en de lettertypes (punt 4). Gewone JavaScript, geen framework en geen bouwstap. Houd dat zo.
* 5 tabbladen: Dag (zandgeel), Week (lichtblauw), Maand (lichtgroen), Inzicht (lila) en Opties (perzik), elk met een kop die even hoog is. Inzicht heeft 3 delen (`U.ins`): Overzicht, Verbanden en Lichaam. Opties heeft de backup, de doelen en de CSV.
* Kracht: tik elke spiergroep apart aan (`SPIER`). Samen zijn ze 1 training. Per training: duur, hoe zwaar het voelde, en zwakker, gelijk of sterker. Geen kilo's, sets of 1RM.
* Eten: per dag aantikken wat je at (`YES`, `LESS`, groente in 3 stappen), geen calorieën of macro's. Een bord groeit mee. Per week vergelijkt de app met de richtlijn (`FG`). Bewust genieten telt nooit als fout: zo'n dag telt niet mee, tenzij hij goed was (`telt`). Fastfood telt dubbel (`good`).

## Gegevens
* `S.days["2026-12-24"]`: sleep, energy, mood (5 is top), tens (spanning, 5 is heel veel), bed (1 tot 3, volgt vanzelf uit tb), tb en tu (naar bed en opgestaan, "23:15"), work (1 nee, 2 halve dag, 3 hele dag), th (wat je bezighield, ids uit `THEME`), mv (trainingen: t, min, z, p, en bij kracht m met de spiergroepen; de 4 oude vaste trainingen blijven bewaard, `OUD` zegt welke spieren dat waren), rest, food (veg 1 geen, 2 beetje, 3 genoeg; verder ids uit `YES` en `LESS`, en free voor bewust genoten), snack, tag, foc, note (het dagboek), x (extra vinkjes: id met true of een graad van 1 tot 3). Oud en niet meer gevraagd: eat (oordeel per maaltijd). Dat blijft in backup, verslag en CSV
* `S.weeks["2026-12-21"]` (sleutel is de maandag): focus, weight, fit, prog (per doel: 1 niet, 2 een beetje, 3 goed), guess (geschatte mood, tens, sleep, of skip)
* `S.months["2026-12"]`: waist, shoulder, chest, arm, thigh, photo, who (de WHO 5: a tot e van 0 tot 5, on is de dag van invullen). Oud en niet meer gevraagd: fit (nu per week), push, pull, plank, rhr. Die blijven in backup, verslag en CSV
* `S.conf`: goal, free, seen (de uitleg bij de start is weg), trial (lopende proef: k, start, plan, en bij een eigen proef ook q hoofdvraag, ja wel of niet, t de naam), trials (eerdere proeven), aims (persoonlijke doelen: id, t, s, start, end, ok), parts (per onderdeel de perioden [van, tot] dat het aan stond), own (eigen vinkjes: id, t)
* Hernoem of verwijder nooit een veld zonder de oude gegevens om te zetten.

## Nog te doen
1. Klaar: opslag op het toestel zelf (IndexedDB `sport-tracker`, functies `load`, `save`, `flush`, `put`).
2. Klaar: backup als JSON bewaren en terugzetten (`pack`, `unpack`, `restore`, `give`). Komt er een veld bij of verandert er een, pas dan ook `FORM` aan. Oude backups moeten blijven werken.
3. Klaar: webapp (`manifest.webmanifest`, `sw.js`, `icon-*.png`). Het icoon is een bloem uit `bloem`, met ongelijke bladen, dezelfde bladvorm en de kleuren `--c1` tot `--c5`. `sw.js` opent de bewaarde versie en haalt de nieuwste op voor de volgende keer. Een nieuw bestand dat zonder internet nodig is, moet in `BESTANDEN` in `sw.js`.
4. Klaar: lettertypes in `lettertypes/` (Barlow 400, 500, 600 en Barlow Condensed 700). Een ander gewicht vraagt een extra bestand.
5. Klaar: "Wat hangt samen" (`links`, `real`, `echo`) kijkt een jaar terug en toont een verband alleen bij minstens 10 dagen per groep (15 bij klachten), een verschil van minstens 0,3 (bij klachten 10 procentpunt) en een Welch toets met 5% kans op toeval over alle vergelijkingen samen. `zFor` rekent de grens zelf uit, op basis van het aantal vergelijkingen met genoeg dagen. `vlak` haalt goede en mindere perioden eruit. Nagerekend met verzonnen jaren zonder echt verband: 3 tot 8% kans op een onterecht verband. Verander `links` niet zonder dat opnieuw te doen.
6. Klaar: stemming, spanning en dagboek. Het oude vinkje "Veel stress" wordt bij het laden spanning 4 (`old`).
7. Klaar: wachtwoord op de backup (`lock`, `unlock`, `askPw`). Backup versie 2 is versie 1 met een slot eromheen; versie 1 zonder wachtwoord moet blijven werken. Het wachtwoord wordt nergens bewaard. De CSV heeft geen wachtwoord.
8. Klaar: "Wat hangt samen" kijkt ook naar stemming en spanning.
9. Klaar: signalen (`signals`, `blind`, `guessing`) en "Wat zegt onderzoek?" (`STUDIES`). Laatste 14 dagen tegenover de 10 weken ervoor. `LIM` is met verzonnen dagen afgesteld op 1 tot 2 valse meldingen per jaar. Geen diagnose. Zet alleen onderzoek in de app dat je hebt nagekeken, met een link.
10. Klaar: proef op jezelf (`TRIALS`, `trialRes`, `trialHtml`). Gelote weken met en zonder, 1 hoofdvraag vooraf, geen tussenstanden. `ZT` is met verzonnen proeven afgesteld op hooguit ongeveer 5% valse uitslagen.
11. Klaar: Maand vernieuwd. Persoonlijke doelen (`aims`, `aimHtml`, `aimEnd`), hooguit 3 tegelijk, met elke week 1 tik per doel. Doelen gaan net als het dagboek alleen mee in het verslag als de gebruiker daarvoor kiest.
12. Klaar: verslag voor Claude met vaste vragen (`ASK`, `RULES`, `known`, `report`, `talkHtml`). Dagboek en doelen gaan alleen mee als de gebruiker daarvoor kiest. Tijdens een proef vraagt het verslag om geen tussenstand.
13. Klaar: Inzicht opgesplitst, tab Opties (`V.opt`) en grafiek "Je verloop" (`lineData`, `lineHtml`, `linePick`): weekgemiddelden vanaf 3 dagen, 12 weken of 1 jaar. `hid` verbergt de hoofdvraag van een lopende proef in Overzicht en weekrapport.
14. Klaar: onderdelen aan en uit bij Opties (`BASE`, `EXTRA`, `own`, `flip`, `partsHtml`), ook voor anderen. Uitzetten verbergt, het wist nooit. Alles wat rekent of toont leest `Q()` (zonder wat uit staat), alleen bewaren, backup en CSV lezen `S.days`. Een vinkje dat ontbreekt telt alleen als nee in de perioden dat het aan stond (`asked`). Ook nieuw: "Hoe vaak?" (`freqHtml`) en een kalender waarin je kiest wat je kleurt (`calHtml`). Eigen vinkjes gaan alleen met het dagboek mee in het verslag.
15. Klaar: nieuwe vragen bij Dag: slaaptijden (`tstp`, `setT`, `inBed`, met de vorige tijden in 1 tik), gewerkt en wat je bezighield (`THEME`). Ze tellen niet mee voor "5 van 5". Vragen gaan 's avonds over de hele dag. Ook nieuw: "In het kort" in het weekrapport en "Werk en vrij" (`workHtml`). Wat je bezighield gaat alleen met het dagboek mee in het verslag.
16. Klaar: eten eenvoudiger (`dayFood`, `weekFood`, `foods`, `good`, `foodSay`): aantikken wat je at, een weekoverzicht per soort en je bord van 4 weken bij Lichaam. Oude oordelen per maaltijd tellen niet mee in de nieuwe cijfers, want ze meten iets anders.
17. Klaar: maandrapport bovenaan bij Maand (`mrep`, `monthHtml`, `monthCal`): goed en beter, tegenover vorige maand, je stemming per dag en je beste en zwaarste week. Een verschil krijgt pas een woord als het groter is dan toeval. `--nb` is de ruimte onder de tabs voor de streep van de iPhone. `#boven` en de kleur van `body` geven de strook met het uur de kleur van de kop (iOS 26).
18. Klaar: blokken bij Dag klappen dicht tot 1 regel (`blk`, `U.blk`, zie ook punt 22). `render` schuift mee, zodat je knop onder je vinger blijft.
19. Klaar: WHO 5, 1 keer per maand (`WHO`, `whoS`, `whoHtml`). De zinnen staan letterlijk in de Nederlandse versie op who.int (licentie CC BY NC SA 3.0 IGO, dus niet verkopen). Verander ze niet.
20. Klaar: belasting per week, minuten maal zwaarte (`belast`, `loads`, `loadHtml`), en "Per dag van de week" (`weekdays`, `wdHtml`) met dezelfde toets als bij Verbanden, over een half jaar.
21. Klaar: zoeken in je dagboek (`zoek`, `kaal`), onderaan bij Dag. Overzicht korter: "Hoe vaak?" toont er 5, "Werk en vrij" staat bij Verbanden.
22. Klaar: nieuw uiterlijk. Alles staat in rijen die je uitklapt: `blk` en `dag7` bij Dag (hooguit 1 blok open, `volg` opent het volgende), `vouw` en `lijst` in de andere tabs. De bloem (`bloem`, `blad`, `tuin`) toont je dag: 1 blad per deel, van een klein knopje (slecht) tot een vol blad (top). Geef elke tekening een vaste maat, anders blaast de iPhone ze op. De koppen (`kop`) tonen geen stand van zaken, wel het jaartal. Kleuren `--c1` tot `--c5` horen bij slaap, energie, gevoel, bewegen en eten, en zijn nagerekend op kleurenblindheid. `KL` geeft elke rij een kleur via haar icoon.
23. Klaar: onderzoek bij alles (`STUDIES`, per sleutel van het onderdeel). `wet(id)` toont het bij verbanden, signalen, proeven en belasting, `WK` verwijst een onderdeel zonder eigen tekst door. Een nieuw vinkje krijgt ook een tekst in `STUDIES`, nagekeken en met een link. Elk onderwerp heeft liefst 2 of 3 bronnen: [naam, link, soort en grootte], overzichten van veel studies eerst. Is het bewijs zwak, dan zegt de tekst alleen kort dat er nog weinig bekend is, met 1 bron en zonder advies. Zoek ook naar studies die iets anders vonden en zeg dat erbij. `MAAT` zegt wat sterk, redelijk, gemengd en zwak betekent: hou je daaraan. Kijk elke bron na op de lijst van Retraction Watch (laatst: december 2026, geen treffers).
24. Klaar: zekerheid tonen. Elk verband klapt open met het aantal dagen, de marge (`zeker`), hoe er vergeleken is en het onderzoek. "Wat keek de app na?" toont ook wat niets opleverde. Klachten worden vergeleken met mogelijke oorzaken (`KF`). Woorden als beter of minder in week en overzicht alleen als `anders` dat toelaat.
25. Klaar: een lopende proef verklapt zichzelf niet. `links`, `signals`, `blind`, `known` en de weekschatting slaan de hoofdvraag over (`hid`). Alleen de melding dat je stemming al een tijd laag is blijft altijd staan, voor de veiligheid.
26. Klaar: eigen proef (`ownTrial`, `EL`, `tOf`) met elk vinkje uit Gewoontes, Leven of van jezelf, 6, 8 of 12 weken. Niet met medicatie, roken of klachten.
27. Klaar: uitleg bij de start (`UIT`, `startHtml`), ook bij Opties. Tot 4 uur 's nachts hoort bij de dag ervoor (`today`). 's Ochtends is alleen slaap genoeg (`ochtend`). Alles wissen bij Opties (`wisja`).
28. Klaar: letters groeien mee met de tekstgrootte van de iPhone (`maat`, `--z`, klasse `groot`), tot 30%. Schrijf een nieuwe lettergrootte dus als `calc(16px*var(--z))`.
29. Klaar: verbanden eerlijker (`soort`, `weg`, `gelijk`). `links` vergelijkt werkdagen met werkdagen, weekends met weekends en slaap overdag apart. Een verband dat dan wegvalt, staat bij "Wat keek de app na?" onder "Kan door je werk, het weekend of slaap overdag komen". Vinkjes van dezelfde dag (`zd`) staan apart onder "Samen op dezelfde dag, oorzaak onbekend", behalve werk en menstruatie. Nagerekend met 30 verzonnen mensen met bekende oorzaken. Bekende grens: een vast ritme dat de app niet kent (om de week late dienst, om de week kinderen) kan nog altijd een verkeerd verband geven.
30. Klaar: signalen noemen alleen nog een uitleg die de logische kant op wijst en groter is dan gewone schommeling (`KANT`: 1 meer hoort bij beter, 0 kan allebei, de rest min 1). Een nieuw vinkje dat goed is voor je, krijgt daar een 1.
31. Klaar: overdag slapen (`dagslaap`, naar bed tussen 5 en 18 uur) telt niet mee bij bedtijden. Een focus die de app zelf kan aflezen (`FOK`, `fok`, `focOk`) hoef je niet aan te tikken. `foc` blijft bestaan voor een eigen focus.
32. Later: energie van morgen voorspellen, en die alleen tonen als ze beter raadt dan het gemiddelde.

## Regels
* Alle teksten in het Nederlands, kort en zonder streepjes.
* Ontwerp voor een scherm van 390 pixels breed. Knoppen minstens 44 pixels hoog. Licht en donker moeten allebei leesbaar zijn.
* Zet nooit persoonlijke gegevens, backups of sleutels in de map of op GitHub.
* Doe 1 stap per keer. Leg in gewone taal uit wat je veranderde en hoe ik het test.
* Test na elke wijziging: invullen, herladen, en kijken of alles er nog staat.

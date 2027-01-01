# De grote controle

Een opdracht om heel Howday na te kijken. Goedgekeurd door de gebruiker op 1 januari 2027. Laat ze opnieuw draaien na een grote verandering, en voor er nieuwe mensen testen.

Waarom ze bestaat: de testen vergeleken de app met zichzelf. Daardoor glipten er fouten door die een mens meteen zag: een blauw blad op een rustdag, een knop die verdween zonder uitleg, een half blad bij slecht, en een oude versie op de iPhone. Deze controle draait het om: eerst opschrijven wat een mens verwacht, dan pas kijken.

## Opdracht

Controleer Howday volledig, zoals een kritische gebruiker die de code niet kent. Lees eerst `CLAUDE.md`, `docs/regels.md` en `tests/fouten.js`.

**Doel.** Vind alles wat fout, onlogisch, onduidelijk of onverwacht is, voor 50 mensen de app testen. Een test die slaagt is geen bewijs dat iets logisch is.

**Zo werk je**

1. Verwachting eerst. Schrijf per scherm en per antwoord in gewone taal op wat iemand verwacht te zien, voor je de code of het scherm bekijkt.
2. Kijk daarna pas. Tik zoals een mens door de echte app (Playwright, 390 bij 797) en bekijk elke schermafbeelding zelf.
3. Elk verschil is een vondst, ook als de code het zo bedoelt.

**Wat je nakijkt**

* **A. Elk antwoord.** Tik elke knop van elke vraag 1 keer aan, ook de uitersten en tegenstrijdige combinaties (slechte stemming met weinig spanning). Klopt wat je ziet in de bloem, de strook, je dag, week, maand, jaar en het rapport?
* **B. Elke tekening.** Meet grootte, kleur en hoogte na. Ziet slecht er slecht uit, midden als midden en top als top? Is alles ook klein nog te zien?
* **C. Wat ontbreekt.** Bekijk elk scherm na 0, 1, 3, 7, 14, 30, 90 en 365 dagen. Wat verschijnt of verdwijnt zonder uitleg? Wat zoekt iemand hier tevergeefs?
* **D. Elke zin.** Klopt ze met de cijfers, past ze bij deze persoon en dag, spreekt een ander scherm ze tegen, en begrijpt iemand van 16 en van 70 ze?
* **E. Elke weg.** Eerste start, een hele dag, een dag verbeteren, een vergeten dag, week en maand afronden, een proef en een stap van begin tot einde, een onderdeel uit en weer aan. Kan je overal terug? Loopt iets dood?
* **F. Lastige momenten.** Middernacht, 4 uur 's nachts, zomeruur, maandwissel, jaarwissel, 29 februari, nachtwerk, een pauze van weken.
* **G. Gegevens.** Alles blijft na herladen. Backup versie 1 en 2, een kapot bestand, een vol toestel, geen internet, en bijwerken vanaf een oudere versie.
* **H. Iedereen.** Nederlands en Engels, licht en donker, grote letters, voorlezen, een klein scherm, knoppen van minstens 44 pixels.
* **I. Zware tijd.** Geen raad die niet past, hulplijnen zichtbaar, geen verwijt.
* **J. Opties.** Elk onderdeel daar.

**Frisse blik.** Laat 1 aparte agent alleen de schermafbeeldingen zien, zonder code en zonder uitleg. Vraag per scherm: wat zie je, wat denk je dat het betekent, wat is vreemd? Kijk elke opmerking zelf na voor je ze meetelt.

**Test de testen.** Maak in een kopie van de app 30 verschillende fouten, 1 per keer. Ziet geen enkele test er een, maak dan een regel die ze wel ziet.

**Nieuwe regels.** Mis je een afspraak over wat logisch is, schrijf ze dan zelf bij in `docs/regels.md` en laat `tests/regels.js` ze nakijken. Een nieuwe regel zegt wat een gebruiker verwacht, niet wat de code nu doet. Spreekt ze een oude regel of een keuze van de gebruiker tegen, leg ze dan eerst voor. Zet elke nieuwe regel in het verslag, zodat de gebruiker ze kan nalezen.

**Bij elke vondst**

* Duidelijke fout: maak eerst een test die ze ziet, herstel ze, en zoek daarna op elke andere plek naar dezelfde soort fout.
* Keuze of smaak: verander niets en leg ze voor, met een voorstel.
* Verander niets aan het rekenen, geen gegevens en niets uit Beslist door de gebruiker. Voeg geen nieuwe functies toe.

**Klaar als**

* A tot J zijn nagekeken. Wat niet lukte, staat er eerlijk bij.
* Een tweede ronde met andere verzonnen mensen geeft geen nieuwe fouten.
* Alle testen geven 0 fouten, en `CLAUDE.md`, `docs/regels.md` en `VERSIE` zijn bij.
* Alles staat op de werkversie. Zet pas op `main` na akkoord, en kijk daarna na of de site echt bijgewerkt is.

**Verslag**, zo lang als nodig

1. Wat fout was en hersteld is, ergste eerst, in gewone taal.
2. Welke regels erbij kwamen.
3. Wat de gebruiker moet beslissen, met een voorstel.
4. Wat niet getest kon worden.
5. Wat de gebruiker in 5 minuten zelf op de iPhone nakijkt.

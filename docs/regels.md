# Wat altijd waar moet zijn

Dit zijn de afspraken over wat Howday toont. `node tests/regels.js` kijkt ze na bij verzonnen mensen: iemand die veel rust, weinig invult, ziek is, 's nachts werkt, een zware tijd heeft of midden in een proef zit. De test opent elk scherm en rekent zelf na of het klopt met wat die mens invulde.

Klopt een regel niet met wat jij wil, verander dan eerst de regel hier en daarna pas de app.

## De bloem

1. **Blauw betekent bewogen.** Een rustdag of een dag zonder beweging geeft nergens blauw: niet bij Vandaag, in de strook, je week, je maand of de bloem van een maand.
2. **Een blad met kleur is ingevuld, een leeg blad niet.** Alleen een rustdag is ingevuld zonder kleur.
3. **Beter is nooit een kleiner blad.** Beter geslapen, meer energie, rustiger, langer bewogen of meer groente maakt een blad nooit kleiner. Fastfood erbij maakt het nooit groter.
18. **Een slecht antwoord is altijd een klein blad.** Bij slaap, energie en stemming is van Slecht hooguit een tiende van het blad gekleurd, van Matig een kwart, van Oké minder dan de helft en van Goed twee derde, wat je verder ook invult. Het blad van stemming volgt je stemming. Veel spanning maakt het een stap kleiner, weinig spanning nooit groter.
4. **Het midden is alleen geel als je die dag iets schreef.**

## De woorden

5. **Wat nog loopt, krijgt geen eindoordeel.** Een week, maand of jaar dat bezig is heet tot nu toe, en nooit dit was. Wat voorbij is, heet nooit tot nu toe.
6. **Op een vorige dag staat geen vandaag, gisteren of morgen.**
7. **Elk getal klopt met je dagen.** Dagen ingevuld, bewogen, gevarieerd gegeten en geschreven, je minuten en je beste dag zijn nageteld. 5 van 4 bestaat niet.
8. **Er staat niets kapots.** Geen 1 dagen of 2 dag, geen lege of vreemde woorden zoals undefined.
9. **Het woord past bij het cijfer.** Staat er beter of meer, dan is het eerste cijfer ook echt beter of meer.

## De knoppen

17. **Wat pas later kan, staat er al.** De knop om te kopiëren voor een AI verdwijnt niet voor dag 14. Hij is dan grijs, en eronder staat hoeveel dagen het nog duurt. Hetzelfde geldt voor de proef bij Verbanden voor dag 7, behalve in een zware tijd of bij even geen doelen: dan nodigt de app niet uit.

## De raad

10. **Raad past bij je dag.** Geen wandeling op een rustdag of als je ziek bent. Geen werkpunt en geen raad over eten in een zware week of maand, of als je Even geen doelen koos.
11. **Te veel is pas te veel als je het vaker at dan de richtlijn zegt.** 1 keer fastfood is nooit te veel.

## Je gegevens

12. **Kijken verandert niets.** Na het openen van elk scherm zijn je gegevens precies gelijk.
13. **Je eigen woorden gaan alleen mee met je dagboek.** Zonder dagboek staat er geen enkel eigen woord in de tekst voor AI. Wat je schrijft, kan de app ook nooit in de war brengen.
14. **Wat uit staat, telt nergens mee.** Elk scherm is dan hetzelfde als wanneer je het nooit had ingevuld.
15. **Een lopende proef verklapt zichzelf niet.** Met heel andere antwoorden op de hoofdvraag ziet elk scherm er hetzelfde uit. Alleen de dag zelf kan je nog lezen.
16. **Wat voorbij is, verandert niet meer.** Het rapport van een oude week of maand blijft gelijk, wat je daarna ook invult.

## Een fout gevonden?

1. Zeg in 1 zin wat er had moeten staan. Past dat bij een regel hierboven, maak die dan strenger. Zo niet, schrijf een nieuwe regel.
2. Zet de regel in `tests/regels.js` en kijk of de test de fout ziet, voor je ze herstelt.
3. Zet het geval zelf in `tests/fouten.js`. Dan komt precies die fout niet ongemerkt terug.

Wat deze test niet ziet: of een scherm mooi is, of een zin duidelijk is, en of iets op een echte iPhone goed werkt. Daarvoor heb je mensen nodig.

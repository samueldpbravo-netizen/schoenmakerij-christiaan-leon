# Schoenmakerij Christiaan & Leon

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** Mensen gooien schoenen weg omdat ze niet weten dat herstellen nog kan, vertelt de schoenmaker zelf in een interview. De zaak heeft geen site, dus wie zoekt vindt alleen een adres.

**Oplossing:** Klanten schuiven een versleten schoen naar een herstelde, duiden aan wat er stuk is bij hun eigen paar en sturen een foto met de vraag of het de moeite is. Zo komt een twijfelaar toch langs.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Verpleegstersstraat 1, hoek Duifhuisstraat, gsm 0477 50 17 28 | Google Maps en gidsen |
| Ma tot vr 8:00 tot 17:00, za 9:00 tot 12:00 | Google Maps, december 2026 |
| Chris Van Den Bosch, derde generatie, ongeveer veertig jaar schoenmaker, kent de meeste klanten bij naam | Interview op journalistiek.gent |
| Schoenen weggooien in plaats van herstellen is het probleem van het vak | Zelfde interview |
| Foto van het atelier | Google Maps. Het gezicht staat niet op de site. |

## Nog na te vragen bij de zaak
- De juiste naam op de gevel. Facebook zegt Chris & Leon, Google zegt Christiaan & Leon.
- Het ondernemingsnummer.
- Welke herstellingen hij doet en welke niet (tassen, riemen, sneakers, ritsen, sleutels).
- Of klanten foto's mogen sturen naar dit nummer.
- Richtprijzen, als hij die online wil.
- Of hij met foto op de site wil.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.

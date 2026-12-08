# Teacher Portal 1.4 / EngliForce GO

## Installatie (bestaande repository `go`)
Maak eerst een back-up van je lokale repository en eigen lesmaterialen. Pak het updatepakket uit. Kopieer **de inhoud** (met mappen) naar de lokale `go`-repository via Windows Verkenner / GitHub Desktop. Kies bestanden vervangen, niet mappen verwijderen. Commit en push in één keer. De update bevat geen MP3/MP4-bestanden.

- `index.html` in de hoofdmap is de leerlingportal (EngliForce GO).
- `teacher/index.html` is Teacher Portal; `admin/index.html` is Teacher Portal Admin.
- `activity/index.html` is de leerlingopdracht.
- De mappen `assets/js` en `assets/css` bevatten de gedeelde code.
- De drie registerbestanden moeten bij elkaar horen: `opdrachten.json`, `teacher/vault.json`, `admin/vault.json`.

Gebruik het standaard-updatepakket alleen als je de oorspronkelijke v1.3-registerbestanden en wachtwoorden nog gebruikt. Als je in Admin zelf opdrachten hebt toegevoegd, gewijzigd, verwijderd of wachtwoorden hebt veranderd, gebruik dan het pakket ZONDER REGISTER en importeer het afzonderlijk meegeleverde bestand `Teacher_Portal_v1.4_nieuwe_opdrachten.json`. Dat behoudt jouw register en genereert nieuwe codes voor de twee nieuwe activiteiten. Bestaande titels worden overgeslagen. Exporteer daarna alle drie JSON-bestanden met jouw huidige wachtwoorden en publiceer deze samen. Het volledige pakket is voor een nieuwe installatie; het bevat de oorspronkelijke mediabestanden en zou eigen opnames bij overschrijven vervangen.

URL's na publicatie: https://engliforce.github.io/go/ (leerling), https://engliforce.github.io/go/teacher/ (docent), https://engliforce.github.io/go/admin/ (beheer). Vernieuw met Ctrl+F5. Upload geen privéwachtwoorden.

## Docenten
Selecteer leerjaar, Mission, subthema en vaardigheid. Open een opdracht. Project Code opent een apart venster met URL, code en QR. Project Media opent audio/video met volledig scherm; bij YouTube is een directe link beschikbaar. Project Answers toont een vraag tegelijk, onthult het antwoord op verzoek, of toont alle antwoorden. Gebruik links/rechts en spatie of de knoppen. De docentvensters worden bij uitloggen vanuit het oorspronkelijke tabblad gesloten. Laat pop-ups toe voor deze site.

Werkbladen: Download Word (.docx), Download PDF (.pdf) of Print worksheet. Antwoordmodel Word/PDF is apart. De werkbladen bevatten de instructie, vragen, eventuele leestekst of schrijf-/spreektaak en naam/klas/datum. Geen transcript of oplossingen op het leerlingwerkblad. Word gebruikt Arial 12, PDF een Arial-compatibel standaardlettertype Helvetica; beide A4. De eenvoudige PDF-generator ondersteunt gewone Engelse en veel West-Europese tekens; gebruik Word/print bij bijzondere Unicode-symbolen. Controleer paginering vóór grote printoplagen.

## Inloggen onthouden
Vink uitsluitend op een eigen vertrouwd apparaat 'Ingelogd blijven' aan. De app bewaart een niet-exporteerbare ontsleutelsleutel in IndexedDB (max. 30 dagen), niet het wachtwoord. Na een nieuwe vault-export/publicatie, verlopen termijn, verwijderen van browserdata of uitloggen is opnieuw inloggen nodig. Iemand die toegang heeft tot hetzelfde browserprofiel kan gedurende die periode de inhoud openen. Gebruik het niet op een gedeeld schoolapparaat. Uitloggen verwijdert de sleutel voor die rol uit dit browserprofiel. Geen server-side toegangscontrole; de openbare leerlingvragen, codes en antwoorden kunnen technisch worden opgevraagd. Sterke afzonderlijke wachtwoorden blijven nodig voor de versleutelde docentgegevens. Gebruik niet voor vertrouwelijke toetsen of persoonsgegevens.

## Admin en import
Importeer opdrachten: kies één of meerdere JSON-bestanden. De app controleert velden en vraagtypen vóór import, slaat bestaande titels (zelfde leerjaar/Mission/subthema/vaardigheid) over, genereert willekeurige codes en bewaart de nieuwe opdrachten als concept. Gebruik Export opdracht om een voorbeeld van het formaat te krijgen; dit exportbestand bevat ook onversleutelde docentgegevens, dus deel het alleen met bevoegde collega's. Nieuwe opdrachten kunnen ook handmatig gemaakt worden. Voor media: plak een YouTube-link of geef het relatieve pad van een eigen MP3/MP4-bestand op; upload eigen bestanden apart. YouTube vereist toestemming voor insluiten en een schoolnetwerk dat YouTube toestaat.

Importformaat: `{ "schema":"teacher-portal-activity-v1", "activities":[{"activity":{...},"staff":{...}}] }`. Gebruik de bijgeleverde twee opdrachten als voorbeeld. Ondersteunde vraagtypen: mc, tf, open, multi, order. Codes in importbestanden worden niet hergebruikt; Admin genereert unieke codes. Bewerk een bestaande opdracht om haar code te behouden.

Na wijzigingen: exporteer met beide huidige (of nieuwe) verschillende wachtwoorden van minimaal 16 tekens. Upload alle drie bestanden in één commit: `opdrachten.json` naar root, `teacher-vault.json` hernoemen tot `teacher/vault.json`, `admin-vault.json` hernoemen tot `admin/vault.json`. De online site verandert pas na publiceren. Een nieuwe vault-export kan opgeslagen logins ongeldig maken. Oude Git-commits blijven bestaan.

## Inhoud en controle
Standaardpakket: 43 opdrachten (11 Watching, 8 Listening, 8 Reading, 8 Writing, 8 Speaking). Bestaande 41 leerlingrecords en codes zijn exact behouden, twee eigen geschiedenisvideo's (Wales en Scotland) met elk 15 vragen toegevoegd. History of England behoudt U4Z79Q; de bronlink was al aanwezig, nu ook projectie en fallback. De video's zijn niet gedownload; het daadwerkelijke YouTube-afspelen is niet gecontroleerd. De transcripties zijn gebaseerd op door de gebruiker aangeleverde tekst; evidente automatische transcriptiefouten zijn gecorrigeerd, claims niet onafhankelijk historisch gecontroleerd. ERK-niveaus zijn indicatief.

Technisch gecontroleerd: JavaScript-syntaxis, 277 vragen met correcte antwoorden en serialisatie, importvalidatie, 43 unieke codes, ontsleuteling van beide registers met de oorspronkelijke wachtwoorden, aanwezigheid van lokale media, gegenereerde DOCX/PDF-bestanden geopend en tekst gecontroleerd. De volledige interactieve browsertest kon niet plaatsvinden: de browser blokkeerde lokale navigatie. Test daarom na publiceren de login, projectievensters, afspelen van video's, werkbladen en import/export, voordat je het klassikaal gebruikt.

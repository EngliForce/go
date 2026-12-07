# EngliForce GO — v1.3

Vaardighedenplatform voor MAVO 1–4. In versie 1.1: MAVO 1, Mission 3 — The UK (40 opdrachten, A1/A2, niveau-indicatie). England, Wales, Scotland, Ireland (met onderscheid tussen Noord-Ierland en de Republiek Ierland). Twee opdrachten per vaardigheid per subthema. Acht eigen geïllustreerde video's (diavoorstellingen met gesproken tekst) en acht eigen MP3's met synthetische Britse spraak; alle eigen media zitten in dit pakket. Geen externe mediaservices nodig voor de opdrachten. Eventuele achtergrondlinks zijn facultatief.

## Eenmalig installeren

1. Maak bij EngliForce op GitHub een openbare repository `go` (met README als deze nog leeg is). Als je hem al hebt, gebruik die repository.
2. Pak het ZIP-bestand uit op je computer. Upload **de inhoud** van het ZIP-bestand in de hoofdmap van `go`: `index.html`, `opdrachten.json`, `teacher`, `admin`, `activity`, `activities`, `assets`, `.nojekyll`, en deze README. Niet een extra bovenliggende map `go` uploaden. GitHub Desktop is het betrouwbaarst voor behoud van alle mappen; clone de repository, kopieer de bestanden naar de lokale repository, commit en push. Via de webinterface kan ook (Add file > Upload files; controleer de paden).
3. Repository > Settings > Pages > Source: Deploy from a branch > main > /(root) > Save. Gebruik HTTPS. Wacht tot GitHub de publicatie gereed meldt.
4. Open `https://engliforce.github.io/go/`. Teacher: `https://engliforce.github.io/go/teacher/`. Admin: `https://engliforce.github.io/go/admin/`.
5. De twee startwachtwoorden staan in een **apart geleverd privébestand**, niet in deze repository. Bewaar dit veilig. Upload het NOOIT. Geef docenten alleen het Teacher-wachtwoord.
6. Test voor gebruik met een actuele leerlingcode uit Teacher, log als docent in, open de opdracht en speel het fragment af. Controleer dit ook op een school-Chromebook en op het digibord.

## In de les

- Teacher: kies leerjaar, Mission, subthema, vaardigheid, niveau of lesduur. Zoek op titel of code. Favorieten en laatste filters worden lokaal bewaard.
- Open de activiteit. Toon de code in groot scherm of laat de QR scannen. Leerlingen gaan naar `/go/` en voeren de code in. Je kunt ook de rechtstreekse link kopiëren (via Kopieer link).
- Speel video/audio af op het digibord; de leerlingversie toont geen mediaspeler. Laat het fragment twee keer horen/zien.
- Bekijk transcript, instructie en antwoordmodel in Teacher. Bij Watching/Listening/Reading krijgen leerlingen automatisch feedback; Writing/Speaking hebben ondersteuning en checklists, geen automatische taalbeoordeling.
- Leerlingwerk blijft lokaal in de browser, wordt niet naar de docent verzonden. Gebruik Copy my text of laat het werk zien. Er is geen klasdashboard met live scores.

## Nieuwe opdrachten toevoegen

1. Log in bij Admin en kies Nieuwe opdracht. Vul leerjaar, Missionnummer, Missiontitel, subthema, vaardigheid en niveau in. Een willekeurige unieke code wordt automatisch aangemaakt. Bestaande codes blijven vast, tenzij je bewust Vernieuw alle codes kiest.
2. Voeg de Engelse instructie, eigen tekst/vragen of schrijftaak/spreektaak en checklist toe. Meerkeuze: één regel per vraag, `vraag | juist antwoord | afleider 1 | afleider 2`. Vul bij media een relatief pad in, bv. `activities/mavo1/mission4/food/fbl1.mp3`, of een legale externe https-link. Upload het nieuwe mediabestand zelf op dat pad. Externe links openen de bron; media worden niet automatisch gedownload.
3. Vul docentgegevens in en kies Opslaan in concept. Herhaal voor andere opdrachten. Controleer de code en vraagstelling; beheer heeft geen server of online database. Verwijderde codes niet hergebruiken als je oude links wilt behouden.
4. Onder Exporteren & publiceren vul je de twee huidige (of twee nieuwe, verschillende) sterke wachtwoorden van minimaal 16 tekens in. Maak de exportbestanden en download alle drie. Bewaar de export als back-up.
5. Vervang op GitHub in één commit, indien mogelijk:
   - `opdrachten.json` in de hoofdmap
   - `teacher-vault.json` -> hernoem naar `vault.json` en plaats in `teacher/`
   - `admin-vault.json` -> hernoem naar `vault.json` en plaats in `admin/`
   Voeg ook eventuele nieuwe media toe. Gebruik geen bestand `teacher-vault.json` in de hoofdmap als vervanging voor `teacher/vault.json`.
6. Na de nieuwe GitHub Pages-publicatie verschijnen de opdrachten automatisch bij de juiste Mission, en de centrale leerlingportal kent de nieuwe code. QR-codes worden lokaal gegenereerd. Het is niet nodig nieuwe HTML-bestanden aan te maken voor iedere activiteit.

## Beveiliging en beperkingen

De openbare Teacher- en Admin-inlogschermen zijn zichtbaar, maar hun gegevens zijn versleuteld (AES-256-GCM, PBKDF2-SHA256 600.000 iteraties, willekeurige salt en IV). De wachtwoorden zijn niet in de website opgenomen. Alleen in het tabblad na succesvol ontsleutelen wordt de inhoud zichtbaar. Uitloggen of herladen wist de sessie; wachtwoorden worden niet lokaal opgeslagen. Er is geen echte server-side authenticatie, gebruikersbeheer of online brute-force-limiet. Gebruik daarom lange willekeurige wachtwoorden. Iemand met toegang tot de openbare versleutelde bestanden kan offline wachtwoorden proberen. Oude Git-commits blijven met oude wachtwoorden ontsleutelbaar. Voor gevoelige of exameninformatie is server-side beveiliging nodig.

Automatisch nakijken betekent dat de juiste antwoorden van leerling-meerkeuzevragen in het openbare opdrachtenregister staan. Lokale audio- en videobestanden zijn ook technisch openbaar via de repository. De leerlinginterface toont die niet. Docenttranscripten, modellen voor productieve opdrachten en notities zijn wel versleuteld. Admin kan conceptbestanden maken maar niet zelfstandig publiceren; alleen iemand met schrijfrechten op GitHub kan de live website wijzigen. Gebruik geen persoonsgegevens of vertrouwelijke toetsen.

## Bronnen en materiaal

Alle ingebouwde vragen, teksten, scripts, illustraties en media zijn nieuw gemaakt voor dit pakket; geen externe video's of audio gekopieerd. De docentkaarten bevatten waar passend links naar achtergrondbronnen, waaronder British Council, Cadw, National Trust, London Museum, VisitLondon, VisitScotland en Forever Edinburgh. De niveaus zijn didactische inschattingen, niet officieel gecertificeerd. De Britse stem is synthetisch (eSpeak), geen authentieke spreker; de MP3's en video's kunnen later worden vervangen door eigen opnames. De tekeningen zijn schematisch, niet bedoeld als nauwkeurige kaarten of officiële vlagillustraties. De QR-codebibliotheek is MIT-gelicentieerd; zie assets/js/QR-LICENSE.txt.

## Controles

Alle 40 codes zijn uniek, alle juiste antwoorden staan tussen de antwoordopties, alle 16 mediabestanden zijn aanwezig en technisch gecontroleerd met ffprobe. JavaScript-syntaxis, encryptie/decryptie, afwijzing van verkeerde wachtwoorden en QR-generatie zijn gecontroleerd. De volledige interactieve browsertest kon niet worden uitgevoerd vanwege de browserbeperkingen van de testomgeving. Nog niet getest op de echte school-Chromebooks, iPads of GitHub Pages. Publiceer en test daarom eerst een paar opdrachten voordat je deze in de klas inzet.

## Update 1.1 – Listening

Alle acht luisterfragmenten zijn vernieuwd (448–493 woorden, circa vijf minuten, twaalf meerkeuzevragen per fragment). De codes, mediapaden en oorspronkelijke wachtwoorden zijn behouden. De MP3-bestanden bevatten tijdelijke synthetische Britse spraak; vervang ze desgewenst door eigen TTS-bestanden met dezelfde naam. De andere 32 opdrachten zijn ongewijzigd. Bestaande leerlingantwoorden voor de acht vernieuwde opdrachten krijgen een nieuwe lokale opslagsleutel.

Let op: als je sinds versie 1.0 zelf opdrachten of wachtwoorden hebt aangepast, overschrijft deze update die wijzigingen. Maak eerst een back-up en voeg de wijzigingen zo nodig handmatig samen.

## Update 1.2 – Reading, YouTube en nieuwe vraagtypen

- Nieuwe opdracht ENK3 – The History of England (15 vragen, video van de gebruiker).
- Acht uitgebreide leesteksten (335–394 woorden), elk met tien vragen. De codes zijn behouden; oude leesantwoorden krijgen een nieuwe lokale opslagsleutel.
- YouTube-links (watch, youtu.be, shorts, embed) worden automatisch in de docentomgeving ingesloten; de oorspronkelijke link blijft beschikbaar als alternatief. De maker moet insluiten toestaan en het schoolnetwerk moet YouTube toestaan. De leerlingomgeving toont geen mediaspeler.
- In Admin kun je optioneel een start- en eindtijd in seconden invullen. Nieuwe vraagtypen: MC, TF, OPEN, MULTI, ORDER. De voorbeelden in Admin leggen het formaat uit. De antwoordvolgorde blijft behouden bij bewerken. Open antwoorden zijn niet hoofdlettergevoelig; geaccepteerde varianten zijn instelbaar. Elk vraagtype telt als één punt.
- Admin: dupliceren, woordenteller en ondersteuning voor tijdvakken bij het antwoordmodel.
- Bestaande wachtwoorden blijven gelden als je versie 1.1 met de oorspronkelijke wachtwoorden gebruikt. De beide vaults blijven versleuteld.

### Installeren over versie 1.1

Gebruik bij voorkeur het aparte updatepakket: dit bevat uitsluitend nieuwe/gewijzigde bestanden en geen MP3- of MP4-bestanden. Pak uit en kopieer de bestanden en mappen naar de lokale `go`-repository. Vervang bestaande bestanden, commit en push met GitHub Desktop. Vervang geen volledige mappen door deze uit te wissen.

LET OP: de drie JSON-bestanden bevatten het oorspronkelijke register uit 1.1 met de nieuwe wijzigingen. Heb je zelf al opdrachten of wachtwoorden aangepast? Maak dan eerst een back-up; een directe vervanging overschrijft die eigen wijzigingen. De mediabestanden blijven bij het updatepakket intact.

Controleer na publiceren: ENK3 in Teacher, video afspelen, leerlingcode ENK3, de vijf vraagtypen nakijken, Admin openen en een opdracht bewerken.

Technisch gecontroleerd: alle vraagtypen, antwoordvalidatie en serialisatie, YouTube-URL-omzetting, JavaScript-syntaxis, register en ontsleuteling met bestaande wachtwoorden. Volledige browsertest is geblokkeerd door de testomgeving; afspelen van YouTube en Chromebookgebruik zijn niet geverifieerd.

## Update 1.3 – Willekeurige opdrachtcodes

Alle 41 standaardopdrachten hebben een willekeurige code van zes tekens (letters en cijfers zonder I, O, 0 of 1). Nieuwe opdrachten en duplicaten krijgen automatisch een code via de cryptografische toevalsgenerator van de browser. De app controleert op dubbele codes in het volledige register, ook bij andere Missions en leerjaren. De codes bevatten geen thema- of vaardigheidsprefix. Teacher, QR-codes, kopieerlinks en leerlingportal gebruiken het actuele register. Mediabestanden en mediapaden blijven gelijk.

### Installatie
- Standaard v1.2 zonder eigen wijzigingen in de JSON-bestanden: gebruik het reguliere v1.3-updatepakket; het bevat geen media. De oorspronkelijke wachtwoorden blijven gelden.
- Eigen opdrachten of wachtwoorden gepubliceerd: gebruik het v1.3-pakket ZONDER register. Dit wijzigt alleen de programmabestanden. Log vervolgens in bij Admin, kies Vernieuw alle codes, exporteer met beide huidige wachtwoorden en publiceer alle drie exportbestanden samen (zie Nieuwe opdrachten toevoegen). De knop behoudt de opdrachtinhoud en bijbehorende docentgegevens.
- Maak eerst een back-up. Oude codes, directe links en QR-codes zijn na publicatie ongeldig. Leerlingvoortgang en favorieten onder oude codes worden niet automatisch overgezet. Gebruik Teacher om de actuele codes te bekijken.

Willekeurige codes voorkomen gemakkelijk raden, maar zijn geen toegangsbeveiliging: het register is openbaar op GitHub Pages. Leerlingen die de bronbestanden bekijken kunnen de codes en leerlingopdrachten vinden. Oude codes kunnen nog zichtbaar zijn in de Git-geschiedenis, maar werken niet op de actuele site. Voor echte afscherming of tijdelijk geactiveerde opdrachten is een server nodig.

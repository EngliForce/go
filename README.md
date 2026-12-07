# EngliForce GO — v1.0

Vaardighedenplatform voor MAVO 1–4. In versie 1.1: MAVO 1, Mission 3 — The UK (40 opdrachten, A1/A2, niveau-indicatie). England, Wales, Scotland, Ireland (met onderscheid tussen Noord-Ierland en de Republiek Ierland). Twee opdrachten per vaardigheid per subthema. Acht eigen geïllustreerde video's (diavoorstellingen met gesproken tekst) en acht eigen MP3's met synthetische Britse spraak; alle eigen media zitten in dit pakket. Geen externe mediaservices nodig voor de opdrachten. Eventuele achtergrondlinks zijn facultatief.

## Eenmalig installeren

1. Maak bij EngliForce op GitHub een openbare repository `go` (met README als deze nog leeg is). Als je hem al hebt, gebruik die repository.
2. Pak het ZIP-bestand uit op je computer. Upload **de inhoud** van het ZIP-bestand in de hoofdmap van `go`: `index.html`, `opdrachten.json`, `teacher`, `admin`, `activity`, `activities`, `assets`, `.nojekyll`, en deze README. Niet een extra bovenliggende map `go` uploaden. GitHub Desktop is het betrouwbaarst voor behoud van alle mappen; clone de repository, kopieer de bestanden naar de lokale repository, commit en push. Via de webinterface kan ook (Add file > Upload files; controleer de paden).
3. Repository > Settings > Pages > Source: Deploy from a branch > main > /(root) > Save. Gebruik HTTPS. Wacht tot GitHub de publicatie gereed meldt.
4. Open `https://engliforce.github.io/go/`. Teacher: `https://engliforce.github.io/go/teacher/`. Admin: `https://engliforce.github.io/go/admin/`.
5. De twee startwachtwoorden staan in een **apart geleverd privébestand**, niet in deze repository. Bewaar dit veilig. Upload het NOOIT. Geef docenten alleen het Teacher-wachtwoord.
6. Test voor gebruik met een leerlingcode (bijvoorbeeld ENK1), log als docent in, open ENK1 en speel het fragment af. Controleer dit ook op een school-Chromebook en op het digibord.

## In de les

- Teacher: kies leerjaar, Mission, subthema, vaardigheid, niveau of lesduur. Zoek op titel of code. Favorieten en laatste filters worden lokaal bewaard.
- Open de activiteit. Toon de code in groot scherm of laat de QR scannen. Leerlingen gaan naar `/go/` en voeren de code in. Je kunt ook de rechtstreekse link kopiëren (`/go/?c=ENK1`).
- Speel video/audio af op het digibord; de leerlingversie toont geen mediaspeler. Laat het fragment twee keer horen/zien.
- Bekijk transcript, instructie en antwoordmodel in Teacher. Bij Watching/Listening/Reading krijgen leerlingen automatisch feedback; Writing/Speaking hebben ondersteuning en checklists, geen automatische taalbeoordeling.
- Leerlingwerk blijft lokaal in de browser, wordt niet naar de docent verzonden. Gebruik Copy my text of laat het werk zien. Er is geen klasdashboard met live scores.

## Nieuwe opdrachten toevoegen

1. Log in bij Admin en kies Nieuwe opdracht. Vul leerjaar, Missionnummer, Missiontitel, subthema, vaardigheid en niveau in. Maak een unieke code. Bestaande codes blijven vast.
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

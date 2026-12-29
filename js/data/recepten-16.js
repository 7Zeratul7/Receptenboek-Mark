/* Indonesisch (pindasaus), Surinaams, Thais, Vietnamees en Brits */
RECEPTEN.push(
{
  id: 'pindasaus', naam: 'Pindasaus (satésaus)', ook: ['satesaus', 'satésaus', 'pindasaus zelf maken'],
  keuken: 'Indonesisch', soort: 'Saus',
  tijd: 15, pers: 4, niveau: 'Makkelijk', vega: true, pit: 1,
  intro: 'Romige, zoet-pittige pindasaus van pindakaas, ketjap en sambal. In een kwartier klaar en veel lekkerder dan uit een zakje.',
  gerei: [ { tool: 'kookpan', tekst: 'Steelpan met dikke bodem en een garde of houten lepel' } ],
  ingr: [
    { n: 'pindakaas', q: 200, u: 'g', x: 'liefst 100% pinda, met of zonder stukjes' },
    { n: 'kokosmelk', q: 200, u: 'ml', x: 'of water' },
    { n: 'water', q: 100, u: 'ml', x: 'om de saus op dikte te brengen' },
    { n: 'ui', p: 'uien', q: 0.5, u: 'st', x: 'heel fijn gesnipperd' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'geperst' },
    { n: 'ketjap manis', q: 2, u: 'el' },
    { n: 'sambal oelek', q: 1, u: 'tl', x: 'meer of minder naar smaak' },
    { n: 'gula djawa', q: 1, u: 'tl', x: 'of bruine suiker', opt: true },
    { n: 'limoen', p: 'limoenen', q: 0.5, u: 'st', x: 'sap, of 1 tl asem (tamarinde)' },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { n: 'zout' }
  ],
  stappen: [
    { t: 'Verhit de olie in de steelpan op middelhoog vuur. Fruit de ui 3 minuten zacht en glazig en bak de knoflook 1 minuut mee. De knoflook mag niet bruin worden.', min: 4 },
    { t: 'Zet het vuur laag. Voeg pindakaas, kokosmelk, ketjap, sambal en eventueel gula djawa toe en roer met de garde tot de pindakaas gesmolten is en de saus glad is.' },
    { t: 'Laat de saus 5 minuten heel zachtjes pruttelen en roer regelmatig, want pindasaus brandt snel aan. Hij wordt dikker en gaat glanzen.', min: 5 },
    { t: 'Maak de saus met scheutjes water zo dik als je wilt: dik om te dippen, lopend om over gado-gado te gieten. Breng op smaak met limoensap en zout.' }
  ],
  tips: [
    'Voor de echte Indische diepte bak je een stukje trassi (gefermenteerde garnalenpasta uit de toko) van een halve centimeter mee met de ui. Dan is de saus wel niet meer vegetarisch.',
    'De saus wordt stijf in de koelkast en blijft 4 dagen goed. Warm hem op met 2 el water.'
  ],
  alt: [
    'Van pinda\'s in plaats van pindakaas: rooster 200 g ongezouten pinda\'s 5 à 6 minuten in een droge koekenpan tot ze goudbruin zijn. Laat ze afkoelen en maal ze in de hakmolen of met de staafmixer zo fijn of grof als je wilt. Kook ze daarna 10 minuten zachtjes met de rest van de ingrediënten en 250 ml water.',
    'Geen kokosmelk? Gebruik alleen water; de saus wordt dan iets minder romig.'
  ],
  bij: ['sate-ajam', 'gado-gado', 'bakabana']
},
{
  id: 'saoto-soep', naam: 'Saoto soep', ook: ['saoto', 'soto ajam'],
  keuken: 'Surinaams', soort: 'Soep',
  tijd: 40, wacht: '1 uur trekken', pers: 4, niveau: 'Gemiddeld', vega: false, pit: 2,
  intro: 'Heldere, geurige kippensoep met laos (galanga), sereh (citroengras) en djahé (gember), die via Java in Suriname terechtkwam. Aan tafel maak je je eigen kom af met taugé, ei, gebakken uitjes en knapperige aardappelstengels.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of soeppan (minimaal 4 liter) met deksel' },
    { tool: 'kookpan', tekst: 'Kookpan voor de eieren en de vermicelli' }
  ],
  ingr: [
    { kop: 'Bouillon' },
    { n: 'kippenpoten', q: 800, u: 'g', x: 'of 4 kippendijen met bot en vel' },
    { n: 'kippenbouillon', q: 2, u: 'l', x: 'of water met 2 bouillonblokjes' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'fijngesnipperd' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'fijngehakt' },
    { n: 'gember', q: 30, u: 'g', x: 'djahé, in plakjes' },
    { n: 'laos', q: 1, u: 'tl', x: 'of 3 cm vers in plakjes' },
    { n: 'ketoembar', q: 1, u: 'tl' },
    { n: 'citroengras', q: 2, u: 'stengel', x: 'sereh, gekneusd' },
    { n: 'salamblad', q: 2, u: 'st', x: 'of laurier', opt: true },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'zout' }, { n: 'peper' },
    { kop: 'In de kom' },
    { n: 'rijstvermicelli', q: 150, u: 'g', x: 'mihoen, of 200 g gekookte rijst' },
    { n: 'taugé', q: 200, u: 'g' },
    { n: 'ei', p: 'eieren', q: 4, u: 'st' },
    { n: 'gebakken uitjes', q: 4, u: 'el' },
    { n: 'aardappelstengels', q: 100, u: 'g', x: 'chipsstengels uit een zak, of verse frietjes' },
    { n: 'verse selderij', q: 10, u: 'g', x: 'fijngesneden, of lente-ui' },
    { n: 'sambal oelek', q: 4, u: 'tl', x: 'of Surinaamse sambal' },
    { n: 'ketjap manis', q: 4, u: 'el' },
    { n: 'limoen', p: 'limoenen', q: 1, u: 'st', x: 'in partjes', opt: true }
  ],
  stappen: [
    { kop: 'Bouillon', t: 'Verhit de olie in de Dutch oven op middelhoog vuur. Bak ui, knoflook, gember, laos en ketoembar 3 minuten tot het geurt. De ui mag niet bruin worden.', min: 3 },
    { t: 'Leg de kippenpoten erin en bak ze 2 minuten mee. Giet de bouillon erbij, voeg citroengras en salamblad toe en breng aan de kook. Schep het grijze schuim eraf.', min: 5 },
    { t: 'Zet het vuur laag, leg de deksel op een kier en laat de soep 1 uur zachtjes trekken. Hij mag nauwelijks borrelen, dan blijft hij helder.', min: 60 },
    { kop: 'In de kom', t: 'Kook intussen de eieren 9 minuten hard, laat ze schrikken in koud water en pel ze. Kook in hetzelfde water de vermicelli volgens de verpakking en laat uitlekken.', stoom: 'de eieren 12 minuten, daarna in koud water; kook alleen de vermicelli in de pan', min: 12 },
    { t: 'Haal de kip uit de soep en pluk het vlees met twee vorken van de botten; vel en botten gaan weg. Vis citroengras, salamblad en gember eruit. Breng de bouillon op smaak met zout en peper en doe de kip terug.' },
    { t: 'Verdeel vermicelli, rauwe taugé en kip over diepe kommen en schep de kokende bouillon erover; die gaart de taugé net. Leg er een gehalveerd ei op.' },
    { t: 'Zet gebakken uitjes, aardappelstengels, selderij, sambal, ketjap en limoen op tafel, zodat iedereen zijn eigen kom afmaakt.' }
  ],
  tips: [
    'Strooi de aardappelstengels er pas op het laatst over, dan blijven ze knapperig. Dat contrast maakt saoto.',
    'De bouillon met kip kun je een dag van tevoren maken of invriezen. Maak de garnering vers.'
  ],
  alt: ['Weinig tijd? Gebruik 500 g kippendijfilet zonder bot en laat de soep maar 25 minuten trekken. Hij wordt iets minder vol van smaak.']
},
{
  id: 'pom', naam: 'Pom', keuken: 'Surinaams', soort: 'Hoofdgerecht',
  tijd: 45, wacht: '1 uur in de oven', pers: 6, niveau: 'Gemiddeld', vega: false, pit: 1,
  intro: 'De Surinaamse feestschotel: gestoofde kip tussen twee lagen geraspte pomtajer, met een zoete, citrusachtige korst. Pom hoort bij elke verjaardag.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of hapjespan voor de kip' },
    { tool: 'ovenschaal', tekst: 'Ovenschaal van ca. 25 × 35 cm, of twee kleinere' }
  ],
  ingr: [
    { kop: 'Kip' },
    { n: 'kippendijfilet', q: 800, u: 'g', x: 'in blokjes van 2 cm' },
    { n: 'citroen', p: 'citroenen', q: 1, u: 'st', x: 'sap' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'geperst' },
    { n: 'ui', p: 'uien', q: 3, u: 'st', x: 'in halve ringen' },
    { n: 'tomaat', p: 'tomaten', q: 3, u: 'st', x: 'in blokjes', of: { q: 300, u: 'g', n: 'tomatenblokjes uit blik' } },
    { n: 'tomatenpuree', q: 2, u: 'el' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 1, u: 'st', x: 'heel, of 1 tl sambal' },
    { n: 'kippenbouillon', q: 250, u: 'ml' },
    { n: 'boter', q: 25, u: 'g' },
    { n: 'zout' }, { n: 'peper' },
    { kop: 'Pom' },
    { n: 'pomtajer', q: 1000, u: 'g', x: 'geraspt, uit de diepvries van de toko; ontdooid' },
    { n: 'sinaasappelsap', q: 150, u: 'ml', x: 'vers geperst (ca. 2 sinaasappels)' },
    { n: 'suiker', q: 1, u: 'el' },
    { n: 'nootmuskaat', q: 0.5, u: 'tl' },
    { n: 'boter', q: 75, u: 'g', x: 'gesmolten' },
    { n: 'piccalilly', q: 3, u: 'el', opt: true }
  ],
  stappen: [
    { kop: 'Kip', t: 'Meng de kip met het citroensap, de helft van de knoflook, zout en peper. Laat minimaal 15 minuten marineren, of een nacht in de koelkast.', min: 15 },
    { kop: 'Pom', t: 'Meng de ontdooide pomtajer met sinaasappelsap, suiker, nootmuskaat, 1 tl zout en twee derde van de gesmolten boter.' },
    { kop: 'Kip', t: 'Smelt 25 g boter in de Dutch oven op middelhoog vuur. Bak de kip 5 minuten rondom bruin en schep hem uit de pan.', min: 5 },
    { t: 'Bak de ui met de rest van de knoflook 8 minuten zacht en lichtbruin. Voeg tomaat, tomatenpuree en de hele madame jeanette toe en bak 3 minuten. Doe de kip terug, giet de bouillon erbij en laat 20 minuten zonder deksel stoven tot de saus dik is. Haal de madame jeanette eruit.', min: 31 },
    { kop: 'Pom', t: 'Verwarm de oven voor op 180 °C (hetelucht 160 °C). Vet de ovenschaal in en roer 4 el stoofvocht van de kip door de pom; dat geeft extra smaak.' },
    { kop: 'In de schaal', t: 'Strijk de helft van de pom uit over de bodem van de schaal. Schep de kip met saus erover en dek af met de rest van de pom. Strijk glad en besprenkel met de rest van de boter.' },
    { t: 'Bak de pom ongeveer 1 uur in het midden van de oven, tot de bovenkant goudbruin is en de randjes donker en knapperig. Kleurt hij te snel, leg er dan aluminiumfolie op.', min: 60 },
    { t: 'Laat de pom 15 minuten rusten, dan kun je mooie stukken snijden. Eet hem met witte rijst of op een zacht broodje.', min: 15 }
  ],
  tips: [
    'Piccalilly hoort erbij: smeer voor het afdekken een dun laagje over de kip, of zet een pot op tafel. Een broodje pom met piccalilly is een klassieker.',
    'Pom is de volgende dag nog lekkerder en laat zich goed in porties invriezen.'
  ],
  alt: [
    'Geen pomtajer te krijgen? Rasp 600 g zoete aardappel en 400 g knolselderij fijn en gebruik dat in plaats van de pom. Het smaakt anders, maar komt verrassend dichtbij.',
    'Minder pittig: haal de madame jeanette er na 5 minuten al uit, of laat hem helemaal weg.'
  ]
},
{
  id: 'bara', naam: 'Bara', keuken: 'Surinaams', soort: 'Bijgerecht & snack',
  tijd: 40, wacht: '1 uur rijzen', pers: 4, niveau: 'Gemiddeld', vega: true, pit: 1,
  intro: 'Luchtige, gefrituurde Surinaamse gistbroodjes met kerrie en djeera, van oorsprong gemaakt van gemalen spliterwten. Warm gedoopt in een zoetzure ketjapsaus met augurk zijn ze onweerstaanbaar.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven (24 cm) met 5 cm olie, een schuimspaan en een keukenthermometer' },
    { tool: 'mixer', tekst: 'Handmixer met deeghaken', of: 'Met een houten lepel lukt het ook: roer dan 5 minuten flink door.' }
  ],
  ingr: [
    { kop: 'Deeg (ca. 12 stuks)' },
    { n: 'bloem', q: 300, u: 'g' },
    { n: 'gedroogde gist', q: 7, u: 'g' },
    { n: 'kerriepoeder', q: 1, u: 'tl', x: 'of Surinaamse masala' },
    { n: 'komijn', q: 1, u: 'tl', x: 'djeera' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'geperst' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'zout', q: 1, u: 'tl' },
    { n: 'lauw water', q: 250, u: 'ml' },
    { n: 'zonnebloemolie', q: 2, u: 'l', x: 'om te frituren, genoeg voor 5 cm in de pan' },
    { kop: 'Zoetzure ketjap-augurk' },
    { n: 'augurk', p: 'augurken', q: 3, u: 'st', x: 'in kleine blokjes, of ½ komkommer' },
    { n: 'ketjap manis', q: 3, u: 'el' },
    { n: 'azijn', q: 3, u: 'el' },
    { n: 'water', q: 3, u: 'el' },
    { n: 'suiker', q: 1, u: 'el' },
    { n: 'knoflook', q: 1, u: 'teen', x: 'geperst' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 0.5, u: 'st', x: 'heel fijn, of ½ rode peper', opt: true }
  ],
  stappen: [
    { kop: 'Deeg', t: 'Meng bloem, gist, kerrie, komijn, suiker en zout in een ruime kom. Voeg knoflook en lauw water toe en kneed met de deeghaken 5 minuten tot een glad, plakkerig en vrij slap deeg. Het moet zwaar van de lepel vallen.', min: 5, km: 'deeghaak, alles in de kom. 1 minuut op stand 1 tot er geen droge bloem meer is, dan 4 minuten op stand 2. Het deeg is slap en plakt; dat hoort zo.' },
    { t: 'Dek de kom af en laat het deeg op een warme plek 1 uur rijzen, tot het in volume verdubbeld is en vol luchtbellen zit.', min: 60 },
    { kop: 'Zoetzure ketjap-augurk', t: 'Roer ketjap, azijn, water, suiker en knoflook door elkaar tot de suiker is opgelost. Schep augurk en peper erdoor en laat staan tot de bara klaar zijn.' },
    { kop: 'Bakken', t: 'Verhit de olie in de Dutch oven op middelhoog vuur tot 175 °C. Geen thermometer? Steek een houten lepel in de olie: borrelen er meteen belletjes langs de steel, dan is hij heet genoeg.', min: 10 },
    { t: 'Maak je handen nat. Neem een bolletje deeg zo groot als een golfbal, druk het plat tot een schijf van 8 à 10 cm en duw met je duim een gat in het midden. Laat hem van je af in de olie glijden.' },
    { t: 'Bak 3 à 4 bara tegelijk 1½ à 2 minuten per kant, tot ze opgezwollen en goudbruin zijn. Laat uitlekken op keukenpapier en bak zo al het deeg op.', min: 4 },
    { t: 'Eet de bara warm, gedoopt in de zoetzure ketjap-augurk.' }
  ],
  tips: [
    'Nat werken is het geheim: met natte handen plakt het slappe deeg niet en worden de bara licht en luchtig.',
    'Bara zijn het lekkerst binnen een uur. Opwarmen kan 3 à 4 minuten in de airfryer op 180 °C.'
  ],
  alt: [
    'Klassiek met spliterwten: week 100 g gele spliterwten een nacht in water, giet af en pureer ze met de staafmixer tot een gladde pasta. Vervang daarmee 100 g van de bloem en gebruik 50 ml minder water.',
    'Met kousenband: bak 300 g kousenband in stukjes 6 minuten met knoflook, een scheut ketjap en wat sambal, en vul de opengesneden bara ermee.'
  ],
  bij: ['saoto-soep']
},
{
  id: 'surinaamse-pastei', toegevoegd: '2026-10-20', naam: 'Surinaamse pastei', ook: ['pastei', 'kippastei', 'surinaamse kippastei', 'pastei met kip', 'surinaamse pastij'],
  keuken: 'Surinaams', soort: 'Hoofdgerecht',
  tijd: 60, wacht: '30 min rusten, 50 min in de oven', pers: 6, niveau: 'Gemiddeld', vega: false,
  intro: 'Een goudbruine taart van licht zoet, kruimelig deeg met een vulling van kip in een rode saus met wortel, doperwten en selderij. Op Surinaamse verjaardagen staat hij altijd op tafel, en hij is koud net zo lekker als warm.',
  methodes: [ { id: 'oven', naam: 'Oven' }, { id: 'airfryer', naam: 'Airfryer' } ],
  gerei: [
    { tool: 'hapjespan', tekst: 'Hapjespan (28 cm) voor de vulling' },
    { tool: 'bakvorm', tekst: 'Springvorm (24 cm)', of: 'Een ovenschaal van 20 × 30 cm werkt ook; leg het deeg er dan in een lap in.', m: 'oven' },
    { tool: 'oven', tekst: 'Oven', m: 'oven' },
    { tool: 'airfryer', tekst: 'Airfryer', m: 'airfryer' },
    { tool: 'bakvorm', tekst: 'Springvorm of taartvorm van 20 cm die in de mand past. Daar past 2/3 in, dus zet het recept op 4 personen.', m: 'airfryer' }
  ],
  ingr: [
    { kop: 'Deeg' },
    { n: 'bloem', q: 400, u: 'g' },
    { n: 'boter', q: 250, u: 'g', x: 'koud, in blokjes' },
    { n: 'suiker', q: 50, u: 'g' },
    { n: 'bakpoeder', q: 1, u: 'tl' },
    { n: 'zout', q: 0.5, u: 'tl' },
    { n: 'ei', p: 'eieren', q: 1, u: 'st' },
    { n: 'water', q: 3, u: 'el', x: 'ijskoud' },
    { kop: 'Vulling' },
    { n: 'kippendijfilet', q: 600, u: 'g', x: 'in blokjes van 1,5 cm; of kipfilet' },
    { n: 'Maggi', q: 1, u: 'tl' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'ui', p: 'uien', q: 2, u: 'st', x: 'fijngesnipperd' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'tomaat', p: 'tomaten', q: 2, u: 'st', x: 'in blokjes', of: { q: 200, u: 'g', n: 'tomatenblokjes uit blik' } },
    { n: 'tomatenpuree', q: 70, u: 'g', x: 'een klein blikje is 70 g' },
    { n: 'kippenbouillon', q: 250, u: 'ml' },
    { n: 'wortel', p: 'wortels', q: 2, u: 'st', x: 'in kleine blokjes' },
    { n: 'doperwten', q: 150, u: 'g', x: 'diepvries' },
    { n: 'verse selderij', q: 10, u: 'g', x: 'Surinaamse selderij, fijngehakt; of het blad van bleekselderij' },
    { n: 'nootmuskaat', q: 0.25, u: 'tl' },
    { n: 'maïzena', q: 1, u: 'el', x: 'aangelengd met 2 el koud water' },
    { n: 'peper' },
    { kop: 'Om in te smeren' },
    { n: 'ei', p: 'eieren', q: 1, u: 'st', x: 'losgeklopt' }
  ],
  stappen: [
    { kop: 'Deeg', t: 'Meng bloem, suiker, bakpoeder en zout in een kom. Wrijf de koude boter er met je vingertoppen doorheen tot een kruimelig mengsel. Voeg het ei en het ijskoude water toe en kneed kort tot een bal; niet langer dan nodig, dan blijft het deeg kruimelig.', km: 'menghaak: bloem, suiker, bakpoeder, zout en de koude boter in blokjes op stand 1, 1 à 2 minuten tot het eruitziet als kruimels. Ei en water erbij en op stand 1 alleen tot het deeg samenkomt, niet langer, anders wordt het taai.' },
    { t: 'Druk het deeg plat, verpak het in folie en laat het 30 minuten opstijven in de koelkast.', min: 30 },
    { kop: 'Vulling', t: 'Bestrooi de kip met de Maggi en peper. Verhit de olie in de hapjespan en bak de kip in 5 minuten rondom lichtbruin. Schep uit de pan.', min: 5 },
    { t: 'Fruit de ui 5 minuten in hetzelfde vet. Bak knoflook, tomaat en tomatenpuree 2 minuten mee.', min: 7 },
    { t: 'Doe de kip terug met de bouillon en de wortel. Laat met de deksel erop 15 minuten zachtjes stoven.', min: 15 },
    { t: 'Roer doperwten, selderij en nootmuskaat erdoor en roer de aangelengde maïzena erbij. Laat 2 minuten koken tot de saus dik is: de vulling moet smeuïg zijn, niet nat. Proef en laat hem helemaal afkoelen, anders smelt de boter in het deeg.', min: 2 },
    { kop: 'Pastei', t: 'Verwarm de oven voor op 180 °C en vet de springvorm in. Rol tweederde van het deeg uit tot een lap van 3 à 4 mm en bekleed er de bodem en de rand mee.', m: 'oven' },
    { t: 'Verwarm de airfryer voor op 160 °C en vet de vorm in. Rol tweederde van het deeg uit tot een lap van 3 à 4 mm en bekleed er de bodem en de rand mee.', m: 'airfryer' },
    { t: 'Schep de vulling erin. Rol de rest van het deeg uit, leg het als deksel erop en knijp de randen goed dicht. Maak in het midden een gaatje voor de stoom en versier de bovenkant met reepjes of figuurtjes van de deegresten.' },
    { t: 'Smeer de bovenkant in met het losgeklopte ei en bak de pastei 45 à 50 minuten onderin de oven tot hij goudbruin is.', m: 'oven', min: 50 },
    { t: 'Smeer de bovenkant in met het losgeklopte ei, zet de vorm in de mand en bak de pastei 40 à 45 minuten, tot hij goudbruin is. Kleurt de bovenkant na 25 minuten al flink, dek hem dan af met een stukje aluminiumfolie dat je goed om de rand vouwt.', m: 'airfryer', min: 43 },
    { t: 'Laat de pastei minstens 15 minuten rusten in de vorm voordat je hem aansnijdt, dan blijft de vulling op zijn plek.', min: 15 }
  ],
  tips: ['Maak de vulling een dag van tevoren: dan is hij koud als je de pastei vult en wordt de smaak voller.', 'Scheurt het deeg bij het uitrollen? Plak het gewoon met je vingers weer dicht in de vorm. Dit deeg vergeeft veel.'],
  alt: ['Snel: gebruik 2 rollen bladerdeeg in plaats van zelfgemaakt deeg. De pastei wordt dan luchtiger en minder zoet; bak hem 35 à 40 minuten op 200 °C.', 'Veel Surinaamse families doen er ook 3 hardgekookte eieren in partjes en een paar plakjes ham in de vulling.']
},
{
  id: 'tjauw-min', toegevoegd: '2026-11-10', naam: 'Tjauw min (Surinaamse mie met kip)',
  ook: ['tjauw min', 'tjauwmin', 'tjau min', 'chow mein', 'surinaamse mie', 'surinaamse bami', 'mie met kip', 'surinaams-chinese mie'],
  keuken: 'Surinaams', soort: 'Hoofdgerecht',
  tijd: 35, pers: 4, niveau: 'Makkelijk', vega: false,
  intro: 'De lievelingsmie uit de Surinaams-Chinese toko: dunne mie gebakken met kip, kousenband, Chinese kool en taugé, in sojasaus en oestersaus met een vleugje sesamolie. Lichter en minder zoet dan bami, en klaar in de tijd dat je de mie kookt. Met Madame Jeanette-sambal en atjar erbij.',
  gerei: [
    { tool: 'wok', tekst: 'Wok of grote hapjespan voor hoog vuur', of: 'Geen wok? Bak dan in een grote koekenpan in twee porties.' },
    { tool: 'kookpan', tekst: 'Kookpan voor de mie' }
  ],
  ingr: [
    { n: 'mie', q: 250, u: 'g', x: 'mie-nestjes (fijn)' },
    { n: 'kippendijfilet', q: 500, u: 'g', x: 'in dunne reepjes' },
    { n: 'sojasaus', q: 4, u: 'el', x: '1 el voor de kip, de rest voor de saus' },
    { n: 'maïzena', q: 1, u: 'tl' },
    { n: 'zonnebloemolie', q: 3, u: 'el' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'in halve ringen' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'wortel', p: 'wortels', q: 1, u: 'st', x: 'in dunne reepjes' },
    { n: 'kousenband', q: 200, u: 'g', x: 'in stukjes van 3 cm; of sperziebonen' },
    { n: 'Chinese kool', q: 300, u: 'g', x: 'in reepjes van 1 cm' },
    { n: 'taugé', q: 200, u: 'g' },
    { n: 'oestersaus', q: 2, u: 'el' },
    { n: 'ketjap manis', q: 1, u: 'el' },
    { n: 'sesamolie', q: 1, u: 'tl' },
    { n: 'witte peper', q: 0.5, u: 'tl', x: 'of zwarte peper' },
    { n: 'lente-ui', p: 'lente-uitjes', q: 3, u: 'st', x: 'in ringetjes' },
    { n: 'verse selderij', q: 10, u: 'g', x: 'fijngehakt (Surinaamse selderie); mag ook weg', opt: true },
    { kop: 'Erbij' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 1, u: 'st', x: 'heel fijngehakt; of 2 tl sambal oelek', opt: true }
  ],
  stappen: [
    { t: 'Meng de kip met 1 el sojasaus en de maïzena en laat even staan. Roer in een kommetje de rest van de sojasaus met de oestersaus, ketjap, sesamolie en peper door elkaar.' },
    { t: 'Kook de mie 1 minuut korter dan op de verpakking staat, giet af en spoel kort koud, zodat hij niet doorgaart en niet aan elkaar plakt. Schep er 1 tl olie door.', min: 4 },
    { t: 'Verhit 2 el olie in de wok op het hoogste vuur. Roerbak de kip in 4 à 5 minuten bruin en gaar en schep hem eruit.', min: 5 },
    { t: 'Doe de laatste el olie in de wok en roerbak de ui en knoflook 1 minuut. Doe de wortel en kousenband erbij en roerbak 3 minuten; de boontjes moeten nog een beetje knapperig zijn.', min: 4 },
    { t: 'Voeg de Chinese kool toe en roerbak 1 minuut tot hij net slinkt.', min: 1 },
    { t: 'Doe de mie, de kip en de saus erbij en schep alles 2 minuten om op hoog vuur, tot de mie overal bruin gekleurd en heet is. Laat de mie ook even tegen de wand bakken voor knapperige randjes.', min: 2 },
    { t: 'Schep op het laatst de taugé, lente-ui en selderij erdoor en roerbak nog 30 seconden, zodat de taugé knapperig blijft. Serveer met fijngehakte Madame Jeanette of sambal.' }
  ],
  tips: ['Kousenband is de Surinaamse lange boon; je vindt hem bij de toko, op de markt en bij steeds meer supermarkten. Sperziebonen smaken bijna hetzelfde.', 'Madame Jeanette is heel heet. Snijd hem met handschoenen of was je handen goed, en begin met een klein beetje.', 'Lekker met een gebakken ei erop, of met een paar plakjes geroosterd varkensvlees (tjasiw) van de toko erbij.'],
  alt: ['Met garnalen: roerbak 200 g gepelde garnalen 2 minuten met de kip mee.', 'Kipfilet kan ook; bak die 1 minuut korter, anders wordt hij droog.']
},
{
  id: 'pad-kra-pao', naam: 'Pad kra pao (kip met Thaise basilicum)', gerecht: 'Pad kra pao', variant: 'Kip', ook: ['pad krapow', 'kra pao', 'pad kaprao'],
  keuken: 'Thais', soort: 'Hoofdgerecht',
  tijd: 25, pers: 4, niveau: 'Makkelijk', vega: false, pit: 3,
  intro: 'Het Thaise straatgerecht bij uitstek: fijngehakte kip, gebakken met knoflook, pepers en basilicum in een zoute, glanzende saus. Met rijst en een krokant gebakken ei erop.',
  gerei: [
    { tool: 'wok', tekst: 'Wok voor hoog vuur', of: 'Geen wok? Gebruik een grote RVS-koekenpan op hoog vuur en bak de kip in delen.' },
    { tool: 'koekenpan', tekst: 'Koekenpan voor de krokante spiegeleieren' },
    { tool: 'kookpan', tekst: 'Pan met deksel voor de rijst' }
  ],
  ingr: [
    { n: 'kippendijfilet', q: 500, u: 'g', x: 'met een groot mes fijngehakt, of kipgehakt' },
    { n: 'knoflook', q: 5, u: 'teen', x: 'grof gehakt' },
    { n: 'rode peper', p: 'rode pepers', q: 3, u: 'st', x: 'Thaise (rawit), of 1 grote voor minder pit' },
    { n: 'sperziebonen', q: 100, u: 'g', x: 'in stukjes van 1 cm', opt: true },
    { n: 'Thaise basilicum', q: 20, u: 'g', x: 'liefst kra pao (heilige basilicum) uit de toko; anders gewone basilicum' },
    { n: 'zonnebloemolie', q: 6, u: 'el', x: '2 el voor de kip, de rest voor de eieren' },
    { kop: 'Saus' },
    { n: 'oestersaus', q: 2, u: 'el' },
    { n: 'sojasaus', q: 1, u: 'el' },
    { n: 'vissaus', q: 1, u: 'el' },
    { n: 'suiker', q: 2, u: 'tl' },
    { n: 'ketjap manis', q: 1, u: 'tl', x: 'of donkere sojasaus, voor de kleur', opt: true },
    { n: 'water', q: 3, u: 'el' },
    { kop: 'Erbij' },
    { n: 'jasmijnrijst', q: 300, u: 'g' },
    { n: 'ei', p: 'eieren', q: 4, u: 'st' }
  ],
  stappen: [
    { t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { kop: 'Saus', t: 'Hak knoflook en pepers samen grof, of stamp ze in een vijzel. Roer oestersaus, sojasaus, vissaus, suiker, ketjap en water door elkaar.' },
    { kop: 'Gebakken ei', t: 'Verhit 4 el olie in de koekenpan op middelhoog tot hoog vuur. Bak de eieren twee tegelijk en schep de hete olie over het eiwit, tot de randen bruin en krokant zijn en de dooier nog zacht is. Laat uitlekken op keukenpapier.', min: 3 },
    { kop: 'Wokken', t: 'Verhit 2 el olie in de wok op hoog vuur. Roerbak knoflook en pepers 20 seconden tot ze geuren; ze mogen niet bruin worden.' },
    { t: 'Voeg de kip (en de sperziebonen) toe, verdeel over de wok en laat 1 minuut ongestoord bakken. Roerbak dan nog 3 à 4 minuten, tot de kip gaar is en hier en daar bruin.', min: 5 },
    { t: 'Giet de saus erbij en roerbak 1 minuut tot de kip glanst. Zet het vuur uit en schep de basilicum erdoor tot hij net slinkt.', min: 1 },
    { kop: 'Serveren', t: 'Schep rijst en kip op de borden en leg er een krokant ei op. Prik de dooier door en meng hem door de rijst.' }
  ],
  tips: [
    'Zet prik nam pla op tafel zoals in Thailand: vissaus met fijngesneden pepers en een kneepje limoen.',
    'Gehakte kippendij blijft sappiger en krijgt meer bite dan kant-en-klaar kipgehakt.'
  ],
  alt: [
    'Vegetarisch: verkruimelde stevige tofu met vegetarische oestersaus, en extra sojasaus in plaats van vissaus.'
  ]
},
{
  id: 'pad-kra-pao-moo', variantVan: 'pad-kra-pao', variant: 'Varkensgehakt', naam: 'Pad kra pao moo (varkensgehakt met Thaise basilicum)', ook: ['pad kra pao moo', 'pad krapow moo', 'kra pao varken'],
  intro: 'Het Thaise straatgerecht met varkensgehakt, gebakken met knoflook, pepers en basilicum in een zoute, glanzende saus. Met rijst en een krokant gebakken ei erop.',
  gerei: [
    { tool: 'wok', tekst: 'Wok voor hoog vuur', of: 'Geen wok? Gebruik een grote RVS-koekenpan op hoog vuur en bak het gehakt in delen.' },
    { tool: 'koekenpan', tekst: 'Koekenpan voor de krokante spiegeleieren' },
    { tool: 'kookpan', tekst: 'Pan met deksel voor de rijst' }
  ],
  vervang: {
    kippendijfilet: { n: 'varkensgehakt', q: 500, u: 'g', x: 'of rundergehakt (dan heet het pad kra pao neua)' },
    zonnebloemolie: { n: 'zonnebloemolie', q: 6, u: 'el', x: '2 el voor het gehakt, de rest voor de eieren' }
  },
  stappen: [
    { t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { t: 'Hak knoflook en pepers samen grof, of stamp ze in een vijzel. Roer oestersaus, sojasaus, vissaus, suiker, ketjap en water door elkaar.' },
    { t: 'Verhit 4 el olie in de koekenpan op middelhoog tot hoog vuur. Bak de eieren twee tegelijk en schep de hete olie over het eiwit, tot de randen bruin en krokant zijn en de dooier nog zacht is. Laat uitlekken op keukenpapier.', min: 3 },
    { t: 'Verhit 2 el olie in de wok op hoog vuur. Roerbak knoflook en pepers 20 seconden tot ze geuren; ze mogen niet bruin worden.' },
    { t: 'Voeg het gehakt (en de sperziebonen) toe, druk het plat in de wok en laat 1 minuut ongestoord bakken. Roerbak het dan in 3 à 4 minuten rul, gaar en hier en daar bruin.', min: 5 },
    { t: 'Giet de saus erbij en roerbak 1 minuut tot het gehakt glanst. Zet het vuur uit en schep de basilicum erdoor tot hij net slinkt.', min: 1 },
    { t: 'Schep rijst en gehakt op de borden en leg er een krokant ei op. Prik de dooier door en meng hem door de rijst.' }
  ],
  tips: ['Zet prik nam pla op tafel zoals in Thailand: vissaus met fijngesneden pepers en een kneepje limoen.', 'Varkensgehakt met een beetje vet geeft de meeste smaak; heel mager gehakt wordt droog en kruimelig.']
},
{
  id: 'pad-see-ew', naam: 'Pad see ew', gerecht: 'Pad see ew', variant: 'Kip', ook: ['pad si ew'],
  keuken: 'Thais', soort: 'Hoofdgerecht',
  tijd: 30, pers: 2, niveau: 'Gemiddeld', vega: false,
  intro: 'Brede rijstnoedels die in een gloeiend hete wok schroeien met kip, broccoli, ei en donkere sojasaus. Zoet, zout en licht rokerig.',
  gerei: [
    { tool: 'wok', tekst: 'Wok voor heel hoog vuur', of: 'Geen wok? Gebruik een grote RVS-koekenpan op hoog vuur en bak per portie.' },
    { tool: 'kookpan', tekst: 'Kom of pan om de noedels te weken' }
  ],
  ingr: [
    { n: 'platte rijstnoedels', q: 200, u: 'g', x: 'breed (ca. 1 cm), of 400 g verse brede rijstnoedels uit de toko' },
    { n: 'kippendijfilet', q: 250, u: 'g', x: 'in dunne plakjes' },
    { n: 'maïzena', q: 1, u: 'tl' },
    { n: 'broccoli', q: 200, u: 'g', x: 'in kleine roosjes; liefst kailan (Chinese broccoli) of paksoi' },
    { n: 'ei', p: 'eieren', q: 2, u: 'st' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'zonnebloemolie', q: 3, u: 'el' },
    { kop: 'Saus' },
    { n: 'donkere sojasaus', q: 1, u: 'el', x: 'of ketjap manis' },
    { n: 'sojasaus', q: 1, u: 'el', x: 'plus 1 tl voor de kip' },
    { n: 'oestersaus', q: 1.5, u: 'el' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'water', q: 1, u: 'el' },
    { kop: 'Erbij' },
    { n: 'rijstazijn', q: 3, u: 'el', x: 'met plakjes rode peper (prik nam som)', opt: true }
  ],
  stappen: [
    { kop: 'Voorbereiden', t: 'Week de noedels 10 à 15 minuten in heet kraanwater tot ze buigzaam maar nog stevig zijn. Giet af en schep er 1 tl olie door, dan plakken ze niet. Verse noedels trek je alleen voorzichtig los.', min: 12 },
    { t: 'Meng de kip met 1 tl sojasaus en de maïzena. Roer de ingrediënten voor de saus door elkaar. Snijd dikke broccolistelen in dunne plakjes.' },
    { kop: 'Wokken', t: 'Verhit 1 el olie in de wok op hoog vuur tot hij begint te roken. Bak de knoflook 10 seconden, voeg de kip toe en roerbak 3 minuten tot hij net gaar is. Doe de broccoli erbij met 1 el water en roerbak nog 2 minuten. Schep alles uit de wok.', min: 5 },
    { t: 'Verhit de rest van de olie. Doe de noedels en de saus erin en schep om tot ze egaal bruin zijn. Laat ze dan 30 à 45 seconden ongestoord liggen, zodat ze schroeien en hier en daar karamelliseren. Schep om en herhaal dat twee keer.', min: 3 },
    { t: 'Schuif de noedels naar de rand, breek de eieren in het midden, laat ze 20 seconden stollen en roer ze grof los. Schep ze door de noedels.' },
    { t: 'Doe kip en broccoli terug en schep 30 seconden om. Proef: meer sojasaus voor zout, een snuf suiker voor zoet. Serveer met de pepers in azijn.' }
  ],
  tips: [
    'Het geheim is niet te veel roeren: de donkere, licht verbrande plekjes op de noedels geven de smaak.',
    'Voor 4 personen bak je twee keer na elkaar. Een overvolle wok geeft natte, plakkerige noedels.'
  ],
  alt: [
    'Vegetarisch: stevige tofu in plaats van kip en vegetarische oestersaus van paddenstoelen.'
  ]
},
{
  id: 'pad-see-ew-rund', variantVan: 'pad-see-ew', variant: 'Rundvlees', naam: 'Pad see ew met rundvlees', ook: ['pad see ew neua', 'pad see ew rund', 'beef pad see ew'],
  intro: 'Brede rijstnoedels die in een gloeiend hete wok schroeien met reepjes biefstuk, broccoli, ei en donkere sojasaus. Zoet, zout en licht rokerig.',
  vervang: {
    kippendijfilet: { n: 'biefstuk', q: 250, u: 'g', x: 'of bavette, tegen de draad in in dunne plakjes' },
    sojasaus: { n: 'sojasaus', q: 1, u: 'el', x: 'plus 1 tl voor het vlees' }
  },
  stappen: [
    { t: 'Week de noedels 10 à 15 minuten in heet kraanwater tot ze buigzaam maar nog stevig zijn. Giet af en schep er 1 tl olie door, dan plakken ze niet. Verse noedels trek je alleen voorzichtig los.', min: 12 },
    { t: 'Meng het vlees met 1 tl sojasaus en de maïzena. Roer de ingrediënten voor de saus door elkaar. Snijd dikke broccolistelen in dunne plakjes.' },
    { t: 'Verhit 1 el olie in de wok op hoog vuur tot hij begint te roken. Bak de knoflook 10 seconden, voeg het vlees toe en roerbak 1 à 2 minuten tot het bruin is maar vanbinnen nog rosé. Schep het uit de wok. Roerbak de broccoli met 1 el water 2 minuten en schep hem erbij.', min: 4 },
    { t: 'Verhit de rest van de olie. Doe de noedels en de saus erin en schep om tot ze egaal bruin zijn. Laat ze dan 30 à 45 seconden ongestoord liggen, zodat ze schroeien en hier en daar karamelliseren. Schep om en herhaal dat twee keer.', min: 3 },
    { t: 'Schuif de noedels naar de rand, breek de eieren in het midden, laat ze 20 seconden stollen en roer ze grof los. Schep ze door de noedels.' },
    { t: 'Doe vlees en broccoli terug en schep 30 seconden om. Proef: meer sojasaus voor zout, een snuf suiker voor zoet. Serveer met de pepers in azijn.' }
  ],
  alt: ['Vegetarisch: stevige tofu in plaats van vlees en vegetarische oestersaus van paddenstoelen.']
},
{
  id: 'massaman-curry', naam: 'Massaman curry', gerecht: 'Massaman curry', variant: 'Rundvlees', keuken: 'Thais', soort: 'Hoofdgerecht',
  tijd: 30, wacht: '1½ uur stoven', pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'Milde, zoete Thaise curry met zacht gestoofd rundvlees, aardappel en pinda\'s. Kaneel en steranijs verraden de Perzische en Indiase invloed.',
  methodes: [ { id: 'braadpan', naam: 'Op het vuur' }, { id: 'slowcooker', naam: 'Slowcooker' } ],
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of braadpan (24 à 26 cm) met deksel' },
    { tool: 'slowcooker', tekst: 'Slowcooker', m: 'slowcooker' },
    { tool: 'kookpan', tekst: 'Pan met deksel voor de rijst' }
  ],
  ingr: [
    { n: 'runderlappen', q: 700, u: 'g', x: 'riblappen of sukade, in blokken van 4 cm' },
    { n: 'massaman currypasta', q: 4, u: 'el', x: 'uit een pot (toko of supermarkt)' },
    { n: 'kokosmelk', q: 800, u: 'ml', x: 'niet schudden' },
    { n: 'water', q: 250, u: 'ml' },
    { n: 'vastkokende aardappelen', q: 500, u: 'g', x: 'geschild, in grote blokken' },
    { n: 'ui', p: 'uien', q: 2, u: 'st', x: 'in grote partjes' },
    { n: 'ongezouten pinda\'s', q: 60, u: 'g', x: 'geroosterd' },
    { n: 'tamarindepasta', q: 2, u: 'el', x: 'of 1 el limoensap' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'palmsuiker', q: 2, u: 'el', x: 'of gula djawa of bruine suiker' },
    { n: 'kaneelstokje', p: 'kaneelstokjes', q: 1, u: 'st' },
    { n: 'steranijs', q: 2, u: 'st' },
    { n: 'kardemompeulen', q: 3, u: 'st', x: 'gekneusd', opt: true },
    { n: 'laurierblad', q: 2, u: 'st', opt: true },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { n: 'zout' },
    { kop: 'Erbij' },
    { n: 'jasmijnrijst', q: 300, u: 'g' }
  ],
  stappen: [
    { t: 'Dep het vlees droog en bestrooi het met zout. Verhit de olie in de Dutch oven op hoog vuur en bak het vlees in 2 delen rondom bruin, elke keer ca. 5 minuten. Schep het uit de pan.', min: 10 },
    { t: 'Zet het vuur middelhoog. Schep de dikke room van één blik kokosmelk in de pan en laat 2 à 3 minuten pruttelen tot er olieoogjes op komen. Bak de currypasta er 2 minuten in tot hij sterk geurt.', min: 5 },
    { t: 'Doe het vlees terug met de rest van de kokosmelk, het water, kaneel, steranijs, kardemom, laurier, vissaus, palmsuiker en tamarinde. Breng aan de kook.' },
    { t: 'Leg de deksel op een kier en laat 1 uur zachtjes stoven op laag vuur. Roer af en toe.', m: 'braadpan', min: 60 },
    { t: 'Voeg aardappel, ui en pinda\'s toe en stoof nog 30 à 40 minuten, tot het vlees met een vork uit elkaar valt en de aardappel gaar is.', m: 'braadpan', min: 35 },
    { t: 'Doe alles over in de slowcooker, samen met aardappel, ui en pinda\'s. Gaar 7 à 8 uur op LOW (of 4 uur op HIGH), tot het vlees uit elkaar valt.', m: 'slowcooker', min: 450 },
    { t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { t: 'Proef de curry: hij moet zoet, zout en een beetje zuur zijn. Breng op smaak met vissaus, palmsuiker of tamarinde. Vis kaneel, steranijs en laurier eruit en serveer met de rijst.' }
  ],
  tips: [
    'Massaman is de mildste Thaise curry: een goede keus voor wie niet van heel pittig houdt.',
    'Zoals elke stoofschotel is hij de volgende dag nog lekkerder. Invriezen kan ook, de aardappel wordt dan wel iets zachter.'
  ],
  alt: [
    'Vegetarisch: kikkererwten en zoete aardappel in plaats van vlees, vegetarische currypasta en sojasaus in plaats van vissaus.'
  ]
},
{
  id: 'massaman-kip', variantVan: 'massaman-curry', variant: 'Kip', naam: 'Massaman curry met kip', ook: ['massaman kip', 'chicken massaman'],
  tijd: 30, wacht: '30 min stoven',
  intro: 'Milde, zoete Thaise curry met sappige kippendij, aardappel en pinda\'s. Sneller klaar dan met rundvlees: een half uur stoven is genoeg.',
  vervang: {
    runderlappen: { n: 'kippendijfilet', q: 800, u: 'g', x: 'in grote stukken' }
  },
  stappen: [
    { t: 'Bestrooi de kip met zout. Verhit de olie in de Dutch oven op hoog vuur en bak de kip in 2 delen rondom lichtbruin, elke keer ca. 3 minuten. Hij hoeft nog niet gaar. Schep hem uit de pan.', min: 6 },
    { t: 'Zet het vuur middelhoog. Schep de dikke room van één blik kokosmelk in de pan en laat 2 à 3 minuten pruttelen tot er olieoogjes op komen. Bak de currypasta er 2 minuten in tot hij sterk geurt.', min: 5 },
    { t: 'Doe de kip terug met de rest van de kokosmelk, het water, kaneel, steranijs, kardemom, laurier, vissaus, palmsuiker, tamarinde, aardappel, ui en pinda\'s. Breng aan de kook.' },
    { t: 'Leg de deksel op een kier en laat 30 minuten zachtjes stoven, tot de aardappel gaar is en de kip mals. Roer af en toe.', m: 'braadpan', min: 30 },
    { t: 'Doe alles over in de slowcooker. Gaar 4 uur op LOW (of 2½ uur op HIGH), tot de aardappel gaar is.', m: 'slowcooker', min: 240 },
    { t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { t: 'Proef de curry: hij moet zoet, zout en een beetje zuur zijn. Breng op smaak met vissaus, palmsuiker of tamarinde. Vis kaneel, steranijs en laurier eruit en serveer met de rijst.' }
  ],
  tips: ['Massaman is de mildste Thaise curry: een goede keus voor wie niet van heel pittig houdt.', 'Kippendij blijft ook na een half uur stoven sappig. Kipfilet wordt in een stoof snel droog.']
},
{
  id: 'kip-cashew', naam: 'Kip met cashewnoten', ook: ['gai pad med mamuang', 'cashew chicken'],
  keuken: 'Thais', soort: 'Hoofdgerecht',
  tijd: 25, pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'Krokante kip, geroosterde cashewnoten en knapperige groente in een glanzende, zoet-zoute saus. Een Thaise afhaalfavoriet die je thuis net zo snel maakt.',
  gerei: [
    { tool: 'wok', tekst: 'Wok voor hoog vuur', of: 'Geen wok? Gebruik een grote RVS-koekenpan op hoog vuur en bak de kip in delen.' },
    { tool: 'kookpan', tekst: 'Pan met deksel voor de rijst' }
  ],
  ingr: [
    { n: 'kippendijfilet', q: 500, u: 'g', x: 'in reepjes; of kipfilet' },
    { n: 'maïzena', q: 1, u: 'el' },
    { n: 'ongezouten cashewnoten', q: 100, u: 'g' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'in partjes' },
    { n: 'rode paprika', p: 'rode paprika\'s', q: 1, u: 'st', x: 'in stukjes' },
    { n: 'lente-ui', p: 'lente-uien', q: 3, u: 'st', x: 'in stukken van 3 cm' },
    { n: 'gedroogde rode pepers', q: 4, u: 'st', x: 'in stukjes geknipt' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'zonnebloemolie', q: 3, u: 'el' },
    { kop: 'Saus' },
    { n: 'oestersaus', q: 2, u: 'el' },
    { n: 'sojasaus', q: 1, u: 'el' },
    { n: 'vissaus', q: 1, u: 'tl' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'nam prik pao', q: 1, u: 'el', x: 'Thaise chilijam uit de toko', opt: true },
    { n: 'water', q: 4, u: 'el' },
    { kop: 'Erbij' },
    { n: 'jasmijnrijst', q: 300, u: 'g' }
  ],
  stappen: [
    { kop: 'Voorbereiden', t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { t: 'Bestrooi de kip met een snuf zout en de maïzena en schep om. Roer de ingrediënten voor de saus door elkaar.' },
    { kop: 'Wokken', t: 'Rooster de cashewnoten in de droge wok op middelhoog vuur 3 à 4 minuten goudbruin; schud regelmatig. Schep ze uit. Bak de gedroogde pepers 30 seconden in 1 el olie tot ze donkerrood zijn, niet zwart. Schep ze uit.', min: 4 },
    { t: 'Verhit de rest van de olie in de wok op hoog vuur. Bak de kip in 2 delen, elke keer 4 minuten, tot hij goudbruin en gaar is. Schep hem uit.', min: 8 },
    { t: 'Roerbak knoflook en ui 1 minuut, voeg de paprika toe en roerbak nog 2 minuten. De groente moet knapperig blijven.', min: 3 },
    { t: 'Doe de kip terug, giet de saus erbij en roerbak 1 minuut tot alles glanst. Schep cashewnoten, pepers en lente-ui erdoor en serveer meteen met de rijst.', min: 1 }
  ],
  tips: ['Rooster de cashewnoten apart en voeg ze pas op het laatst toe, dan blijven ze knapperig.'],
  alt: [
    'Vegetarisch: stevige tofu in plaats van kip, vegetarische oestersaus en sojasaus in plaats van vissaus.',
    'Minder pittig: laat de gedroogde pepers heel. Ze geven dan vooral aroma en je eet ze niet op.'
  ]
},
{
  id: 'khao-man-gai', toegevoegd: '2026-11-24', naam: 'Khao man gai (Thaise kip met rijst uit de bouillon)',
  ook: ['khao man kai', 'khao man gai', 'hainanese chicken rice', 'hainan kip', 'kip met rijst', 'gepocheerde kip met rijst', 'thaise kiprijst', 'chicken rice'],
  keuken: 'Thais', soort: 'Hoofdgerecht',
  tijd: 60, pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'Het eenvoudigste en misschien wel lekkerste straatgerecht van Bangkok: zachte, sappige kip die heel rustig gaart in een bouillon met gember, rijst die in diezelfde bouillon kookt met knoflook, en een pittig-zoute saus van gefermenteerde sojabonen, gember en peper. Met een kommetje bouillon ernaast. De rijstkoker doet het meeste werk.',
  gerei: [
    { tool: 'kookpan', tekst: 'Grote kookpan met deksel (minimaal 4 liter) voor de kip' },
    { tool: 'rijstkoker', tekst: 'Rijstkoker, of een pan met dikke bodem en deksel' },
    { tool: 'koekenpan', tekst: 'Kleine koekenpan om de knoflook en gember voor de rijst te bakken' }
  ],
  ingr: [
    { kop: 'Kip' },
    { n: 'kippendijen', q: 1000, u: 'g', x: 'met bot en vel, ca. 8 stuks' },
    { n: 'water', q: 1500, u: 'ml' },
    { n: 'verse gember', q: 30, u: 'g', x: 'in plakjes, de schil mag eraan' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'gekneusd' },
    { n: 'lente-ui', p: 'lente-uien', q: 3, u: 'st', x: 'in stukken van 5 cm' },
    { n: 'zout', q: 2, u: 'tl' },
    { kop: 'Rijst' },
    { n: 'jasmijnrijst', q: 300, u: 'g' },
    { n: 'zonnebloemolie', q: 1, u: 'el', x: 'of 2 el vet van de bouillon' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'fijngehakt' },
    { n: 'verse gember', q: 10, u: 'g', x: 'fijngeraspt' },
    { kop: 'Saus' },
    { n: 'taotjo', q: 2, u: 'el', x: 'gefermenteerde sojabonensaus (toko); of 1 el gele miso met 1 el water' },
    { n: 'sojasaus', q: 2, u: 'el' },
    { n: 'donkere sojasaus', q: 1, u: 'tl' },
    { n: 'rijstazijn', q: 1, u: 'el' },
    { n: 'suiker', q: 1, u: 'el' },
    { n: 'verse gember', q: 20, u: 'g', x: 'fijngeraspt' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'geperst' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'fijngehakt; zonder zaadjes voor minder pit' },
    { kop: 'Erbij' },
    { n: 'komkommer', p: 'komkommers', q: 1, u: 'st', x: 'in schuine plakjes' },
    { n: 'verse koriander', q: 15, u: 'g', vers: 'gaat rauw over de kip' },
    { n: 'lente-ui', p: 'lente-uien', q: 1, u: 'st', x: 'in dunne ringetjes, voor de bouillon' }
  ],
  stappen: [
    { kop: 'Kip', t: 'Breng het water met de plakjes gember, de gekneusde knoflook, de lente-ui en het zout aan de kook in de grote pan. Leg de kip erin; hij moet net onder staan. Laat de bouillon weer tegen de kook aan komen.', min: 5 },
    { t: 'Zet het vuur zo laag dat er maar af en toe een belletje opkomt, leg de deksel erop en laat de kip 25 minuten garen. Niet laten koken: dan wordt hij taai.', min: 25 },
    { t: 'Haal de kip uit de pan en leg hem 5 minuten in een kom met ijskoud water. Zo blijft het vel strak en glad en het vlees sappig. Laat uitlekken. Zeef de bouillon en schep er met een lepel 2 el vet af voor de rijst, als je wilt.', min: 5 },
    { kop: 'Rijst', t: 'Spoel de rijst in een zeef tot het water helder is. Verhit de olie of het kippenvet in de kleine koekenpan op middelhoog vuur en bak de gehakte knoflook en de geraspte gember 1 minuut, tot het geurt maar niet bruin is. Schep de rijst erdoor en bak hem 1 minuut mee, zodat elke korrel glanst.', min: 2 },
    { t: 'Doe de rijst in de rijstkoker en giet er bouillon bij in plaats van water, tot het streepje voor de hoeveelheid rijst die je kookt. Zet hem aan. In een pan: 1½ ml bouillon per gram rijst erbij, aan de kook brengen, deksel erop en 12 minuten op het laagste vuur garen, dan 10 minuten laten staan.', min: 20 },
    { kop: 'Saus', t: 'Roer de taotjo, beide sojasauzen, de rijstazijn en de suiker door elkaar tot de suiker is opgelost. Roer de gember, de geperste knoflook en de rode peper erdoor.' },
    { kop: 'Erbij', t: 'Breng de rest van de bouillon weer aan de kook en proef op zout. Schenk hem in kleine kommetjes en strooi de ringetjes lente-ui erover.', min: 3 },
    { kop: 'Kip', t: 'Snijd het vlees van de botten en snijd het met vel en al in plakken van 1 cm. Druk de rijst in een kommetje en keer hem om op een bord. Leg de kip ernaast, met de komkommer en de koriander. Schep de saus over de kip of zet hem in een schaaltje ernaast, en drink de bouillon tussendoor.' }
  ],
  tips: ['Hoe zachter de kip garen, hoe sappiger hij wordt. Zie je de bouillon borrelen, zet het vuur dan lager of haal de pan even van het vuur.', 'De bouillon die overblijft is goud waard: vries hem in voor soep, noedels of de volgende keer rijst.', 'Taotjo staat in de toko ook als yellow bean sauce of tao jiao. De saus is ook lekker bij gebakken rijst en bij gestoomde vis.'],
  alt: ['Met een hele kip (ca. 1,4 kg), zoals in Thailand: laat hem 40 minuten garen en daarna 15 minuten in de bouillon staan met het vuur uit.', 'Met kipfilet: 15 minuten garen is genoeg. Hij wordt minder sappig dan dijen.', 'Met een stuk pandanblad (toko) in de rijstkoker: de rijst krijgt dan de geur die hij in Bangkok heeft.']
},
{
  id: 'banh-mi', naam: 'Banh mi', gerecht: 'Banh mi', variant: 'Varkensvlees', ook: ['bánh mì', 'vietnamees broodje'],
  keuken: 'Vietnamees', soort: 'Ontbijt & lunch',
  tijd: 35, wacht: '30 min marineren', pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'Een krokant stokbroodje vol gegrild citroengrasvlees, zoetzure wortel en rettich, komkommer en verse koriander. Frans brood met een Vietnamese vulling: het beste broodje van Azië.',
  methodes: [ { id: 'koekenpan', naam: 'Koekenpan' }, { id: 'contactgrill', naam: 'Contactgrill' } ],
  gerei: [
    { tool: 'koekenpan', tekst: 'Grote koekenpan (28 cm)', m: 'koekenpan' },
    { tool: 'contactgrill', tekst: 'Contactgrill', m: 'contactgrill' },
    { tool: 'oven', tekst: 'Oven om het stokbrood krokant op te warmen', of: 'Of 3 minuten in de airfryer op 180 °C.' }
  ],
  ingr: [
    { kop: 'Vlees' },
    { n: 'varkensvlees', q: 500, u: 'g', x: 'varkensnek of -haas, in plakjes van ½ cm' },
    { n: 'citroengras', q: 2, u: 'stengel', x: 'alleen het zachte binnenste, heel fijn gehakt' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'geperst' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'sojasaus', q: 1, u: 'el' },
    { n: 'bruine suiker', q: 1, u: 'el' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'zwarte peper', q: 0.5, u: 'tl' },
    { kop: 'Snelle pickles' },
    { n: 'wortel', p: 'wortels', q: 2, u: 'st', x: 'in lucifers' },
    { n: 'daikon', q: 150, u: 'g', x: 'witte rettich, of 1 bos radijs; in lucifers' },
    { n: 'azijn', q: 100, u: 'ml', x: 'witte azijn of rijstazijn' },
    { n: 'water', q: 100, u: 'ml', x: 'warm' },
    { n: 'suiker', q: 3, u: 'el' },
    { n: 'zout', q: 1, u: 'tl' },
    { kop: 'Broodje' },
    { n: 'stokbrood', p: 'stokbroden', q: 2, u: 'st', x: 'luchtig wit, elk in tweeën; of 4 afbakbroodjes' },
    { n: 'mayonaise', q: 4, u: 'el' },
    { n: 'leverpaté', q: 100, u: 'g', x: 'klassiek, dun op de onderkant', opt: true },
    { n: 'komkommer', p: 'komkommers', q: 0.5, u: 'st', x: 'in lange reepjes' },
    { n: 'verse koriander', q: 30, u: 'g' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'in dunne ringetjes' },
    { n: 'Maggi', q: 2, u: 'tl', x: 'of sojasaus' }
  ],
  stappen: [
    { kop: 'Snelle pickles', t: 'Los suiker en zout op in het warme water en roer de azijn erdoor. Leg wortel en daikon erin en laat minimaal 30 minuten staan.' },
    { kop: 'Vlees', t: 'Meng citroengras, knoflook, vissaus, sojasaus, suiker, 1 el olie en de peper. Schep het vlees erdoor en laat 30 minuten marineren, of een nacht in de koelkast.', min: 30 },
    { t: 'Verhit de rest van de olie in de koekenpan op hoog vuur. Bak het vlees in 2 delen 2 à 3 minuten per kant, tot het gaar is en de randjes karamelliseren.', m: 'koekenpan', min: 6 },
    { t: 'Leg de plakjes vlees naast elkaar op de voorverwarmde contactgrill en sluit de deksel. Grill 3 à 4 minuten tot ze gaar zijn en mooie grillstrepen hebben.', m: 'contactgrill', min: 4 },
    { kop: 'Broodje', t: 'Warm het brood 4 à 5 minuten op in de voorverwarmde oven op 200 °C tot de korst knapperig is. Snijd het aan één kant open, niet helemaal door, en haal wat van het zachte binnenste weg.', min: 5 },
    { t: 'Besmeer het brood met mayonaise (en paté). Vul met vlees, uitgelekte pickles, komkommer, flink wat koriander en rode peper. Sprenkel er wat Maggi over en eet meteen.' }
  ],
  tips: [
    'Vietnamees stokbrood is luchtiger, met een dunne krokante korst. Een licht wit stokbrood of afbakbroodje komt het dichtst in de buurt, zeker als je het iets uitholt.',
    'De pickles blijven in een afgesloten pot een week goed in de koelkast.'
  ],
  alt: [
    'Vegetarisch: plakken stevige tofu, gemarineerd met sojasaus in plaats van vissaus.'
  ]
},
{
  id: 'banh-mi-kip', variantVan: 'banh-mi', variant: 'Kip', naam: 'Banh mi met kip', ook: ['banh mi ga', 'bánh mì gà', 'vietnamees broodje kip'],
  intro: 'Een krokant stokbroodje vol gegrilde citroengraskip, zoetzure wortel en rettich, komkommer en verse koriander.',
  vervang: {
    Vlees: { kop: 'Kip' },
    varkensvlees: { n: 'kippendijfilet', q: 500, u: 'g', x: 'platgeslagen tot 1 cm dik' }
  },
  stappen: [
    { t: 'Pickles: los suiker en zout op in het warme water en roer de azijn erdoor. Leg wortel en daikon erin en laat minimaal 30 minuten staan.' },
    { t: 'Meng citroengras, knoflook, vissaus, sojasaus, suiker, 1 el olie en de peper. Schep de kip erdoor en laat 30 minuten marineren, of een nacht in de koelkast.', min: 30 },
    { t: 'Verhit de rest van de olie in de koekenpan op middelhoog tot hoog vuur. Bak de kip 4 à 5 minuten per kant, tot hij gaar is en de randjes karamelliseren. Laat hem even rusten en snijd hem in reepjes.', m: 'koekenpan', min: 10 },
    { t: 'Leg de kip op de voorverwarmde contactgrill en sluit de deksel. Grill 6 à 7 minuten tot hij gaar is en mooie grillstrepen heeft. Snijd hem in reepjes.', m: 'contactgrill', min: 7 },
    { t: 'Warm het brood 4 à 5 minuten op in de voorverwarmde oven op 200 °C tot de korst knapperig is. Snijd het aan één kant open, niet helemaal door, en haal wat van het zachte binnenste weg.', min: 5 },
    { t: 'Besmeer het brood met mayonaise (en paté). Vul met kip, uitgelekte pickles, komkommer, flink wat koriander en rode peper. Sprenkel er wat Maggi over en eet meteen.' }
  ],
  alt: ['Vegetarisch: plakken stevige tofu, gemarineerd met sojasaus in plaats van vissaus.']
},
{
  id: 'goi-cuon', naam: 'Goi cuon (verse loempia\'s)', ook: ['verse loempia', 'summer rolls', 'rijstvelloempia'],
  keuken: 'Vietnamees', soort: 'Bijgerecht & snack',
  tijd: 40, pers: 4, niveau: 'Gemiddeld', vega: false,
  intro: 'Doorschijnende rolletjes van rijstpapier met garnalen, noedels en verse kruiden, met een romige pinda-hoisindip. Fris, licht en zonder bakken.',
  gerei: [
    { tool: 'kookpan', tekst: 'Kookpan voor de garnalen en de vermicelli' },
    { tool: 'kookpan', tekst: 'Steelpannetje voor de dipsaus' }
  ],
  ingr: [
    { n: 'rijstpapier', q: 12, u: 'vel', x: 'rijstvellen van 22 cm' },
    { n: 'garnalen', q: 250, u: 'g', x: 'rauw, gepeld (ca. 18 grote)' },
    { n: 'rijstvermicelli', q: 100, u: 'g' },
    { n: 'kropsla', q: 0.5, u: 'st', x: 'of little gem; harde nerven eruit' },
    { n: 'komkommer', p: 'komkommers', q: 0.5, u: 'st', x: 'in lange reepjes' },
    { n: 'wortel', p: 'wortels', q: 1, u: 'st', x: 'in lucifers' },
    { n: 'verse munt', q: 30, u: 'g', vers: 'gaat rauw in de rolletjes' },
    { n: 'verse koriander', q: 30, u: 'g', vers: 'gaat rauw in de rolletjes' },
    { n: 'bieslook', q: 25, u: 'g', x: 'om uit de rolletjes te laten steken', opt: true },
    { kop: 'Pinda-hoisindip' },
    { n: 'hoisinsaus', q: 4, u: 'el' },
    { n: 'pindakaas', q: 2, u: 'el' },
    { n: 'water', q: 4, u: 'el' },
    { n: 'knoflook', q: 1, u: 'teen', x: 'geperst' },
    { n: 'zonnebloemolie', q: 1, u: 'tl' },
    { n: 'ongezouten pinda\'s', q: 2, u: 'el', x: 'geroosterd en gehakt' },
    { n: 'sriracha', q: 1, u: 'tl', opt: true }
  ],
  stappen: [
    { t: 'Breng een pan water met zout aan de kook. Kook de garnalen 2 minuten tot ze net roze en gekruld zijn. Schep ze uit, laat ze schrikken in koud water en halveer ze in de lengte.', min: 2 },
    { t: 'Kook in hetzelfde water de vermicelli volgens de verpakking. Spoel koud af en laat goed uitlekken.', min: 4 },
    { t: 'Dip: bak de knoflook 30 seconden in de olie in het steelpannetje. Voeg hoisin, pindakaas en water toe en roer op laag vuur tot een gladde saus. Laat afkoelen en bestrooi met de pinda\'s en een streep sriracha.' },
    { t: 'Zet alles klaar: sla, geplukte kruiden, komkommer, wortel, garnalen en een brede schaal lauw water.' },
    { t: 'Haal een vel rijstpapier 5 à 10 seconden door het water. Het mag nog iets stevig zijn; het wordt vanzelf zacht. Leg het op een vochtige theedoek of snijplank.' },
    { t: 'Leg op het onderste derde deel een blaadje sla, een plukje vermicelli, komkommer, wortel, munt en koriander. Leg 3 halve garnalen met de roze kant naar beneden net boven de vulling.' },
    { t: 'Rol de onderkant strak over de vulling, vouw de zijkanten naar binnen en rol verder op, zodat de garnalen door het vel heen te zien zijn. Bewaar de rolletjes onder een vochtige theedoek en serveer met de dip.' }
  ],
  tips: [
    'Niet te lang weken: een te slap vel scheurt. Haal hem eruit zodra hij buigt.',
    'Maak ze hooguit een paar uur van tevoren en dek ze af met een vochtige doek. In de koelkast worden ze taai.'
  ],
  alt: [
    'Vegetarisch: gebakken reepjes stevige tofu in plaats van garnalen. De dip is al vegetarisch.'
  ]
},
{
  id: 'bo-luc-lac', naam: 'Bò lúc lắc (shaking beef)', gerecht: 'Lúc lắc', variant: 'Biefstuk', ook: ['shaking beef', 'bo luc lac'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 30, wacht: '30 min marineren', pers: 4, niveau: 'Gemiddeld', vega: false,
  intro: 'Sappige blokjes biefstuk, razendsnel geschroeid en door de pan geschud, op een frisse salade van waterkers, ui en tomaat. Met een dip van limoen, peper en zout.',
  gerei: [
    { tool: 'wok', tekst: 'Wok voor heel hoog vuur', of: 'Geen wok? Een RVS-koekenpan werkt hier net zo goed: laat hem goed heet worden en bak in 2 delen.' },
    { tool: 'kookpan', tekst: 'Pan met deksel voor de rijst' }
  ],
  ingr: [
    { n: 'biefstuk', q: 600, u: 'g', x: 'kogelbiefstuk of entrecote, in blokjes van 2,5 cm' },
    { kop: 'Marinade' },
    { n: 'oestersaus', q: 2, u: 'el' },
    { n: 'sojasaus', q: 1, u: 'el' },
    { n: 'vissaus', q: 1, u: 'tl' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'fijngehakt' },
    { n: 'zonnebloemolie', q: 3, u: 'el', x: '1 el voor de marinade, 2 el om te bakken' },
    { n: 'zwarte peper', q: 0.5, u: 'tl', x: 'versgemalen' },
    { n: 'boter', q: 20, u: 'g' },
    { kop: 'Salade' },
    { n: 'waterkers', q: 100, u: 'g', x: 'of rucola of sla' },
    { n: 'rode ui', p: 'rode uien', q: 1, u: 'st', x: 'in dunne ringen' },
    { n: 'tomaat', p: 'tomaten', q: 2, u: 'st', x: 'in partjes' },
    { n: 'azijn', q: 2, u: 'el', x: 'of rijstazijn' },
    { n: 'suiker', q: 1, u: 'tl' },
    { kop: 'Dip en rijst' },
    { n: 'limoen', p: 'limoenen', q: 2, u: 'st' },
    { n: 'zout', q: 1, u: 'tl' },
    { n: 'zwarte peper', q: 1, u: 'tl', x: 'versgemalen' },
    { n: 'jasmijnrijst', q: 300, u: 'g' }
  ],
  stappen: [
    { kop: 'Marinade', t: 'Meng oestersaus, sojasaus, vissaus, suiker, de helft van de knoflook, 1 el olie en de peper. Schep het vlees erdoor en laat 30 minuten marineren buiten de koelkast.', min: 30 },
    { kop: 'Rijst', t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { kop: 'Salade', t: 'Meng de rode ui met azijn, suiker en een snuf zout en laat 10 minuten staan. Leg waterkers en tomaat op een schaal en schep de ui met het zuur erover.' },
    { kop: 'Dip', t: 'Verdeel zout en peper over kleine schaaltjes en zet ze met limoenpartjes op tafel. Iedereen knijpt er zelf limoen over en roert.' },
    { kop: 'Wokken', t: 'Verhit de wok op het hoogste vuur tot hij rookt en doe er dan pas 1 el olie in. Leg de helft van het vlees in één laag in de pan en laat 1 minuut ongestoord bakken tot er een bruine korst op zit.', min: 1 },
    { t: 'Schud de pan flink heen en weer (lúc lắc betekent schudden) en bak nog 1 à 2 minuten, tot het vlees rondom bruin maar vanbinnen nog rosé is. Schep uit en bak de rest net zo.', min: 2 },
    { t: 'Doe al het vlees terug, zet het vuur uit, voeg de boter en de rest van de knoflook toe en schud 30 seconden tot alles glanst. Schep het vlees met het jus over de salade en serveer met rijst en de dip.' }
  ],
  tips: [
    'Niet te veel tegelijk in de pan: dan gaat het vlees koken in plaats van schroeien. Twee keer bakken is beter dan één keer.',
    'In veel Vietnamese restaurants eet je het met frietjes in plaats van rijst. Probeer het eens met frietjes uit de airfryer.'
  ],
  alt: [
    'Goedkoper: gebruik bavette of riblap in kleinere blokjes van 2 cm en bak ze iets korter.'
  ]
},
{
  id: 'ga-luc-lac', variantVan: 'bo-luc-lac', variant: 'Kip', naam: 'Gà lúc lắc (shaking chicken)', ook: ['shaking chicken', 'luc lac kip', 'ga luc lac'],
  intro: 'Blokjes kippendij, heet geschroeid en door de pan geschud, op een frisse salade van waterkers, ui en tomaat. Met een dip van limoen, peper en zout.',
  vervang: {
    biefstuk: { n: 'kippendijfilet', q: 600, u: 'g', x: 'in blokjes van 2,5 cm' }
  },
  stappen: [
    { t: 'Meng oestersaus, sojasaus, vissaus, suiker, de helft van de knoflook, 1 el olie en de peper. Schep de kip erdoor en laat 30 minuten marineren in de koelkast.', min: 30 },
    { t: 'Kook de jasmijnrijst volgens de verpakking.', min: 15 },
    { t: 'Salade: meng de rode ui met azijn, suiker en een snuf zout en laat 10 minuten staan. Leg waterkers en tomaat op een schaal en schep de ui met het zuur erover.' },
    { t: 'Dip: verdeel zout en peper over kleine schaaltjes en zet ze met limoenpartjes op tafel. Iedereen knijpt er zelf limoen over en roert.' },
    { t: 'Verhit de wok op het hoogste vuur tot hij rookt en doe er dan pas 1 el olie in. Leg de helft van de kip in één laag in de pan en laat 2 minuten ongestoord bakken tot er een bruine korst op zit.', min: 2 },
    { t: 'Schud de pan flink heen en weer (lúc lắc betekent schudden) en bak nog 3 à 4 minuten, tot de kip rondom bruin en helemaal gaar is. Schep uit en bak de rest net zo.', min: 4 },
    { t: 'Doe alle kip terug, zet het vuur uit, voeg de boter en de rest van de knoflook toe en schud 30 seconden tot alles glanst. Schep de kip met het jus over de salade en serveer met rijst en de dip.' }
  ],
  alt: []
},
{
  id: 'bo-kho', toegevoegd: '2026-11-03', naam: 'Bò kho (Vietnamees rundvleesstoofpotje)',
  ook: ['bo kho', 'bò kho', 'vietnamese stoofpot', 'vietnamese beef stew', 'rundvlees met citroengras', 'stoofvlees met steranijs'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 35, wacht: '2 uur stoven', pers: 4, niveau: 'Gemiddeld', vega: false, pit: 1,
  intro: 'Het stoofvlees van Saigon: blokken rundvlees die twee uur zachtjes garen met citroengras, steranijs, kaneel en gember, tot ze uit elkaar vallen in een oranjerode, geurige saus met zachte wortels. In Vietnam eet je het als ontbijt met stokbrood om in te dopen, of met rijstnoedels.',
  vriezer: { runderstoofvlees: { bevroren: 'Laat het vlees ontdooien en dep het goed droog, anders kleurt het niet in de pan.', inStap: 'ontdooid' } },
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of braadpan (24 à 28 cm) met deksel', of: 'Een grote kookpan met dikke bodem werkt ook; houd het vuur dan heel laag.' }
  ],
  ingr: [
    { kop: 'Marinade' },
    { n: 'runderstoofvlees', q: 1, u: 'kg', x: 'riblappen of sukadelappen, in blokken van 4 cm' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'bruine suiker', q: 1, u: 'el' },
    { n: 'vijfkruidenpoeder', q: 1, u: 'tl' },
    { n: 'paprikapoeder', q: 1, u: 'el', x: 'edelzoet, voor de kleur' },
    { n: 'gember', q: 20, u: 'g', x: 'geraspt' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { kop: 'Stoven' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'sjalot', p: 'sjalotten', q: 3, u: 'st', x: 'fijngesnipperd' },
    { n: 'citroengras', q: 2, u: 'stengel', x: 'in stukken van 8 cm, geplet met de achterkant van je mes' },
    { n: 'tomatenpuree', q: 2, u: 'el' },
    { n: 'steranijs', q: 2, u: 'st' },
    { n: 'kaneelstokje', p: 'kaneelstokjes', q: 1, u: 'st' },
    { n: 'laurierblad', p: 'laurierbladen', q: 2, u: 'st' },
    { n: 'kokoswater', q: 330, u: 'ml', x: 'of gewoon water' },
    { n: 'water', q: 700, u: 'ml' },
    { n: 'wortel', p: 'wortels', q: 4, u: 'st', x: 'in schuine stukken van 3 cm' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'in ringetjes, mag ook weg', opt: true },
    { kop: 'Erbij' },
    { n: 'stokbrood', p: 'stokbroden', q: 1, u: 'st', x: 'of 250 g rijstnoedels' },
    { n: 'Thaise basilicum', q: 15, u: 'g', x: 'of verse koriander', opt: true },
    { n: 'limoen', p: 'limoenen', q: 1, u: 'st', x: 'in partjes' }
  ],
  stappen: [
    { kop: 'Marinade', t: 'Meng het vlees in een kom met de vissaus, bruine suiker, vijfkruidenpoeder, paprikapoeder, gember en knoflook. Laat het minstens 30 minuten marineren, of afgedekt een nacht in de koelkast.', min: 30 },
    { kop: 'Stoven', t: 'Verhit de olie in de Dutch oven op hoog vuur. Schraap de knoflook en gember zo veel mogelijk van het vlees (die verbranden anders) en bak het vlees in twee keer in 5 minuten rondom bruin. Schep het uit de pan.', min: 10 },
    { t: 'Zet het vuur middelhoog. Bak de sjalot en het citroengras 3 minuten, roer de tomatenpuree erdoor en bak 1 minuut mee, tot hij donkerder wordt.', min: 4 },
    { t: 'Doe het vlees met de rest van de marinade terug in de pan, met de steranijs, het kaneelstokje en de laurier. Schenk het kokoswater en het water erbij; het vlees moet net onder staan.' },
    { t: 'Breng aan de kook, schep het schuim eraf, doe de deksel er schuin op en laat 1½ uur heel zachtjes stoven. Roer af en toe.', min: 90 },
    { t: 'Voeg de wortels (en de rode peper) toe en stoof nog 30 minuten zonder deksel, tot het vlees met een vork uit elkaar valt, de wortels zacht zijn en de saus wat is ingekookt.', min: 30 },
    { t: 'Vis het citroengras, de steranijs, het kaneelstokje en de laurier eruit. Proef: zouter met 1 tl vissaus, zoeter met een beetje suiker. Schep in diepe borden, met basilicum erover, een partje limoen erbij en stokbrood om te dopen.' }
  ],
  tips: ['Paprikapoeder vervangt hier de annattozaadjes die in Vietnam de saus oranjerood kleuren. Wil je het echt doen: bij de toko liggen annattozaadjes (hạt điều màu), die je eerst in de olie laat kleuren.', 'Kokoswater maakt de saus rond en een beetje zoet, zonder naar kokos te smaken. Kokosmelk is iets anders en werkt hier niet.', 'Net als elk stoofvlees is bò kho de volgende dag nog lekkerder. Het kan ook goed de vriezer in.'],
  alt: ['Slowcooker: bak vlees en sjalot eerst aan zoals hierboven, doe alles met maar 500 ml water in de slowcooker en gaar 7 uur op LOW. Doe de wortels het laatste uur erbij.', 'Met rijstnoedels in plaats van brood is het hủ tiếu bò kho: giet dan 250 ml water extra bij de saus, zodat het meer een soep wordt.']
},
{
  id: 'ca-ri-ga', toegevoegd: '2026-11-10', naam: 'Cà ri gà (Vietnamese kipcurry met zoete aardappel)',
  ook: ['ca ri ga', 'cà ri gà', 'ca ri', 'vietnamese curry', 'vietnamese kipcurry', 'vietnamese chicken curry', 'kipcurry met kokos', 'curry met zoete aardappel'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 50, pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'De Vietnamese curry is milder en geuriger dan de Thaise: kip met kerriepoeder en citroengras, gestoofd in kokosmelk met zoete aardappel en wortel tot de saus dik en goudgeel is. In Vietnam eet je hem met stokbrood om in de saus te dopen, of met rijst of rijstnoedels.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of hapjespan met deksel (28 cm)', of: 'Een grote kookpan werkt ook.' }
  ],
  ingr: [
    { kop: 'Marinade' },
    { n: 'kippendijfilet', q: 800, u: 'g', x: 'in stukken van 4 cm' },
    { n: 'kerriepoeder', q: 3, u: 'el', x: 'gewone milde kerrie; 2 el voor de marinade, 1 el voor de saus' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { kop: 'Curry' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'sjalot', p: 'sjalotten', q: 3, u: 'st', x: 'fijngesnipperd' },
    { n: 'citroengras', q: 2, u: 'stengel', x: 'in stukken van 8 cm, geplet met de achterkant van je mes' },
    { n: 'gember', q: 15, u: 'g', x: 'geraspt' },
    { n: 'zoete aardappel', p: 'zoete aardappels', q: 600, u: 'g', x: 'geschild, in blokken van 3 cm' },
    { n: 'wortel', p: 'wortels', q: 2, u: 'st', x: 'in schuine stukken van 2 cm' },
    { n: 'kokosmelk', q: 400, u: 'ml' },
    { n: 'kippenbouillon', q: 400, u: 'ml' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'in ringetjes, mag ook weg', opt: true },
    { kop: 'Erbij' },
    { n: 'stokbrood', p: 'stokbroden', q: 1, u: 'st', x: 'of 300 g rijst' },
    { n: 'verse koriander', q: 15, u: 'g', x: 'of Thaise basilicum', opt: true },
    { n: 'limoen', p: 'limoenen', q: 1, u: 'st', x: 'in partjes' }
  ],
  stappen: [
    { kop: 'Marinade', t: 'Meng de kip in een kom met 2 el kerriepoeder, de vissaus, suiker en knoflook. Laat 20 minuten marineren terwijl je de groente snijdt, of afgedekt een paar uur in de koelkast.', min: 20 },
    { kop: 'Curry', t: 'Verhit de olie in de pan op middelhoog vuur. Bak de sjalot, het citroengras en de gember 2 minuten, strooi de laatste el kerriepoeder erover en bak 30 seconden mee tot het geurt.', min: 3 },
    { t: 'Zet het vuur hoger, doe de kip erbij en bak 5 minuten tot hij rondom gekleurd is.', min: 5 },
    { t: 'Voeg de zoete aardappel en wortel toe en schenk de kokosmelk en de bouillon erbij. Breng aan de kook, doe de deksel er schuin op en laat 20 minuten zachtjes stoven, tot de zoete aardappel en wortel zacht zijn.', min: 20 },
    { t: 'Haal de deksel eraf en laat de curry nog 5 minuten inkoken tot de saus wat dikker is; een paar stukjes zoete aardappel mogen uit elkaar vallen, die binden de saus. Vis het citroengras eruit en proef: zouter met vissaus, zoeter met een snufje suiker. Doe de rode peper erin als je hem gebruikt.', min: 5 },
    { kop: 'Erbij', t: 'Schep de curry in diepe borden, met koriander erover en een partje limoen erbij. Geef er stokbrood bij, of rijst.' }
  ],
  tips: ['Neem gewone milde kerriepoeder uit de supermarkt; die lijkt het meest op de Vietnamese cà ri-poeder. Madras-kerrie maakt het pittiger en Indiaser.', 'Zoete aardappel kookt sneller kapot dan gewone aardappel. Snijd de blokken niet kleiner dan 3 cm.', 'De curry wordt de volgende dag nog lekkerder en kan goed in de vriezer, al wordt de zoete aardappel dan wat zachter.'],
  alt: ['Met gewone aardappel: neem 600 g vastkokende aardappelen en stoof ze 5 minuten langer.', 'Kipfilet kan ook; doe die pas bij de laatste 10 minuten stoven terug in de pan, anders wordt hij droog.']
},
{
  id: 'fish-and-chips', naam: 'Fish and chips', ook: ['fish & chips'],
  keuken: 'Brits', soort: 'Hoofdgerecht',
  tijd: 50, pers: 4, niveau: 'Gemiddeld', vega: false,
  intro: 'Witvis in een krokant, luchtig bierbeslag met dikke frieten, mushy peas en tartaarsaus. Zout en azijn erover, zoals aan de Engelse kust.',
  methodes: [ { id: 'oven', naam: 'Chips uit de oven' }, { id: 'airfryer', naam: 'Chips uit de airfryer' } ],
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven (24 cm) met 5 à 6 cm olie, een schuimspaan en een keukenthermometer' },
    { tool: 'bakplaat', tekst: 'Bakplaat met bakpapier voor de chips', m: 'oven' },
    { tool: 'airfryer', tekst: 'Airfryer voor de chips', m: 'airfryer' },
    { tool: 'kookpan', tekst: 'Steelpan voor de erwten' }
  ],
  ingr: [
    { kop: 'Vis' },
    { n: 'kabeljauwfilet', q: 600, u: 'g', x: 'of schelvis; dikke stukken, in 4 porties' },
    { n: 'bloem', q: 200, u: 'g', x: '175 g voor het beslag, 25 g om te bestuiven' },
    { n: 'bakpoeder', q: 1, u: 'tl' },
    { n: 'bier', q: 250, u: 'ml', x: 'ijskoud, pils of blond' },
    { n: 'zonnebloemolie', q: 2, u: 'l', x: 'om te frituren' },
    { n: 'zout' },
    { kop: 'Chips' },
    { n: 'kruimige aardappelen', q: 1000, u: 'g', x: 'geschild, bijv. bintje of agria' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { kop: 'Mushy peas' },
    { n: 'doperwten', q: 300, u: 'g', x: 'diepvries' },
    { n: 'boter', q: 20, u: 'g' },
    { n: 'verse munt', q: 4, u: 'takje', x: 'blaadjes', opt: true },
    { kop: 'Tartaarsaus' },
    { n: 'mayonaise', q: 6, u: 'el' },
    { n: 'augurk', p: 'augurken', q: 2, u: 'st', x: 'fijngehakt' },
    { n: 'kappertjes', q: 1, u: 'el', x: 'fijngehakt' },
    { n: 'verse peterselie', q: 1, u: 'el', x: 'fijngehakt' },
    { n: 'citroen', p: 'citroenen', q: 1, u: 'st', x: 'een kneepje sap, de rest in partjes' },
    { kop: 'Erbij' },
    { n: 'azijn', q: 4, u: 'el', x: 'liefst moutazijn (malt vinegar)', opt: true }
  ],
  stappen: [
    { kop: 'Chips', t: 'Schil de aardappelen en snijd ze in dikke frieten van 1,5 cm. Spoel ze af in koud water en dep ze goed droog met een theedoek.' },
    { t: 'Verwarm de oven voor op 220 °C (hetelucht 200 °C). Schep de frieten om met de olie en zout en spreid ze in één laag over de bakplaat. Bak ze 35 à 40 minuten tot ze goudbruin en krokant zijn; keer halverwege.', m: 'oven', min: 38 },
    { t: 'Schep de frieten om met de olie en zout. Bak ze 20 à 25 minuten in de airfryer op 190 °C en schud elke 5 minuten. Bij een kleine mand bak je in 2 porties; houd de eerste warm in de oven op 100 °C.', m: 'airfryer', min: 22 },
    { kop: 'Tartaarsaus', t: 'Meng mayonaise, augurk, kappertjes, peterselie en een kneepje citroensap. Zet koud weg.' },
    { kop: 'Mushy peas', t: 'Kook de doperwten 4 minuten in water met zout. Giet af en stamp ze grof met de boter, munt, zout en peper. Houd warm met de deksel op de pan.', min: 4 },
    { kop: 'Vis', t: 'Verhit de olie in de Dutch oven tot 180 °C. Geen thermometer? Steek een houten lepel in de olie: borrelen er meteen veel belletjes langs de steel, dan is hij heet genoeg.', min: 10 },
    { t: 'Klop pas nu de 175 g bloem, het bakpoeder en ½ tl zout met het ijskoude bier tot een glad beslag, zo dik als yoghurt. Een paar klontjes zijn prima.' },
    { t: 'Dep de vis droog, bestrooi met zout en haal door de rest van de bloem; klop het teveel eraf. Haal elk stuk door het beslag en laat het van je af in de olie zakken. Bak 2 stukken tegelijk 5 à 7 minuten, keer halverwege, tot ze diep goudbruin zijn. Laat uitlekken op een rooster.', min: 6 },
    { kop: 'Serveren', t: 'Serveer direct met de chips, mushy peas, tartaarsaus en citroenpartjes. Strooi zout over vis en chips en sprenkel er azijn over, zoals in Engeland.' }
  ],
  tips: [
    'IJskoud bier in hete olie maakt het beslag luchtig en krokant. Zet het bier vooraf 15 minuten in de vriezer.',
    'Laat de olie tussen twee porties weer op 180 °C komen. Te koude olie geeft vettige vis.'
  ],
  alt: [
    'Vis uit de airfryer: nat beslag druipt door de mand, dus haal de vis door bloem, losgeklopt ei en panko. Besproei met olie en bak 10 à 12 minuten op 200 °C.',
    'Geen bier? IJskoud bruisend mineraalwater geeft ook een luchtig beslag.'
  ]
},
{
  id: 'full-english-breakfast', naam: 'Full English breakfast', ook: ['english breakfast', 'engels ontbijt'],
  keuken: 'Brits', soort: 'Ontbijt & lunch',
  tijd: 35, pers: 2, niveau: 'Makkelijk', vega: false,
  intro: 'Het grote Engelse ontbijt: worstjes, krokante bacon, gebakken ei, tomaat, champignons, baked beans en toast. Met een goede planning staat alles tegelijk warm op tafel.',
  methodes: [ { id: 'koekenpan', naam: 'Koekenpan' }, { id: 'contactgrill', naam: 'Contactgrill' } ],
  gerei: [
    { tool: 'koekenpan', tekst: 'Grote koekenpan (28 cm)' },
    { tool: 'contactgrill', tekst: 'Contactgrill voor worstjes, bacon en tomaat', m: 'contactgrill' },
    { tool: 'kookpan', tekst: 'Steelpannetje voor de bonen' },
    { tool: 'oven', tekst: 'Oven op 100 °C om alles warm te houden, met een ovenschaal of borden', of: 'Geen oven? Dek een bord af met aluminiumfolie.' }
  ],
  ingr: [
    { n: 'ontbijtworstje', p: 'ontbijtworstjes', q: 4, u: 'st', x: 'Engelse pork sausages of chipolata\'s; anders verse saucijsjes' },
    { n: 'ontbijtspek', q: 4, u: 'plak', x: 'of Engelse back bacon' },
    { n: 'black pudding', q: 2, u: 'plak', x: 'of bloedworst', opt: true },
    { n: 'tomaat', p: 'tomaten', q: 2, u: 'st', x: 'gehalveerd' },
    { n: 'champignons', q: 150, u: 'g', x: 'in plakjes' },
    { n: 'baked beans', q: 415, u: 'g', x: 'in tomatensaus' },
    { n: 'ei', p: 'eieren', q: 2, u: 'st' },
    { n: 'brood', q: 4, u: 'plak', x: 'wit, om te toasten' },
    { n: 'boter', q: 30, u: 'g' },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { n: 'zout' }, { n: 'peper' }
  ],
  stappen: [
    { t: 'Zet de oven op 100 °C met een ovenschaal of de borden erin. Alles wat klaar is, gaat daarin; zo komt alles tegelijk op tafel.' },
    { t: 'Bak de worstjes in de olie in de koekenpan op middelhoog vuur 12 à 15 minuten, tot ze rondom bruin en gaar zijn. Draai ze regelmatig en zet ze dan in de oven.', m: 'koekenpan', min: 14 },
    { t: 'Bak in dezelfde pan de bacon 2 à 3 minuten per kant krokant, met de tomaten (snijkant naar beneden) en de black pudding ernaast. Zet alles in de oven.', m: 'koekenpan', min: 5 },
    { t: 'Grill de worstjes 8 à 10 minuten op de voorverwarmde contactgrill met de deksel dicht, tot ze gaar zijn. Grill daarna bacon, black pudding en de tomaten in dikke plakken 3 à 4 minuten. Zet alles in de oven.', m: 'contactgrill', min: 14 },
    { t: 'Warm intussen de baked beans op in het steelpannetje op laag vuur. Roer af en toe en laat ze niet koken.', min: 5 },
    { t: 'Bak de champignons in een klontje boter in de koekenpan op hoog vuur 5 minuten goudbruin. Bestrooi met zout en peper en zet ze in de oven.', min: 5 },
    { t: 'Als laatste de eieren: smelt een klontje boter in de schoongeveegde pan op middelhoog vuur en bak de eieren 3 à 4 minuten. Schep wat vet over de dooier. Rooster intussen het brood en besmeer het met boter.', min: 4 },
    { t: 'Schep alles op de warme borden en serveer meteen, met thee en ketchup of brown sauce.' }
  ],
  tips: [
    'Planning: begin met de worstjes, want die duren het langst. Daarna bacon en tomaat, dan champignons en bonen, en de eieren en toast pas helemaal op het eind.',
    'Echte Engelse worstjes, back bacon en black pudding vind je bij een Britse webwinkel of een goede slager.'
  ],
  alt: [
    'Vegetarisch: vegetarische worstjes en plakken gebakken halloumi in plaats van worst, bacon en black pudding.',
    'Geen baked beans? Witte bonen in tomatensaus uit blik komen dicht in de buurt.'
  ]
},
{
  id: 'sticky-toffee-pudding', naam: 'Sticky toffee pudding', keuken: 'Brits', soort: 'Dessert',
  tijd: 30, wacht: '30 min in de oven', pers: 6, niveau: 'Makkelijk', vega: true,
  intro: 'Een smeuïge, warme dadelcake overgoten met kleverige toffeesaus van bruine suiker, boter en room. Hét Britse winterdessert.',
  methodes: [ { id: 'oven', naam: 'Oven' }, { id: 'airfryer', naam: 'Airfryer' } ],
  gerei: [
    { tool: 'ovenschaal', tekst: 'Ovenschaal van ca. 20 × 25 cm, of een muffinvorm voor 12 stuks', m: 'oven' },
    { tool: 'bakvorm', tekst: 'Siliconen muffinvormpjes of ovenvaste schaaltjes die in de mand passen', m: 'airfryer' },
    { tool: 'mixer', tekst: 'Handmixer', of: 'Met een houten lepel en wat armkracht lukt het ook.' },
    { tool: 'kookpan', tekst: 'Steelpan met dikke bodem voor de toffeesaus' }
  ],
  ingr: [
    { kop: 'Cake' },
    { n: 'dadels', q: 200, u: 'g', x: 'ontpit, liefst medjool' },
    { n: 'water', q: 250, u: 'ml', x: 'kokend' },
    { n: 'zuiveringszout', q: 1, u: 'tl', x: 'bicarbonaat, baking soda; geen bakpoeder' },
    { n: 'boter', q: 75, u: 'g', x: 'zacht, plus wat om in te vetten' },
    { n: 'bruine suiker', q: 150, u: 'g', x: 'donkerbruine basterdsuiker' },
    { n: 'ei', p: 'eieren', q: 2, u: 'st' },
    { n: 'zelfrijzend bakmeel', q: 175, u: 'g', x: 'of 175 g bloem met 2 tl bakpoeder' },
    { n: 'vanille-extract', q: 1, u: 'tl' },
    { n: 'stroop', q: 1, u: 'el', x: 'keukenstroop', opt: true },
    { kop: 'Toffeesaus' },
    { n: 'boter', q: 75, u: 'g' },
    { n: 'bruine suiker', q: 150, u: 'g' },
    { n: 'slagroom', q: 250, u: 'ml', x: 'vloeibaar, uit een pak (geen spuitbus)' },
    { n: 'zout', q: 1, u: 'snuf' },
    { kop: 'Erbij' },
    { n: 'vanille-ijs', q: 500, u: 'ml', x: 'of warme custard' }
  ],
  stappen: [
    { kop: 'Cake', t: 'Snijd de dadels klein, doe ze in een kom en giet het kokende water erover. Roer het zuiveringszout erdoor (het schuimt even) en laat 10 minuten wellen. Prak ze daarna grof met een vork.', min: 10 },
    { t: 'Verwarm de oven voor op 180 °C (hetelucht 160 °C). Vet de ovenschaal of de muffinvorm royaal in met boter.', m: 'oven' },
    { t: 'Verwarm de airfryer voor op 160 °C en vet de vormpjes in.', m: 'airfryer' },
    { t: 'Klop boter en suiker met de handmixer 3 minuten luchtig. Klop de eieren er één voor één door, en daarna de vanille en de stroop.', min: 3, km: 'menghaak op stand 5 à 6, 3 minuten tot het luchtig is. Eieren één voor één erbij op stand 4. Schraap de kom één keer met een spatel.' },
    { t: 'Spatel het bakmeel erdoor en daarna het dadelmengsel met het vocht. Het beslag is vrij dun; dat hoort zo.' },
    { t: 'Giet het beslag in de schaal en bak 30 à 35 minuten, tot een satéprikker er schoon uitkomt. In de muffinvorm (¾ vol) is dat 20 à 22 minuten.', m: 'oven', min: 32 },
    { t: 'Vul de vormpjes voor ¾ en bak ze in delen 14 à 16 minuten, tot een satéprikker er schoon uitkomt.', m: 'airfryer', min: 15 },
    { kop: 'Toffeesaus', t: 'Verwarm boter, suiker en de helft van de room in de steelpan op middelhoog vuur en roer tot de suiker is opgelost. Laat 3 à 4 minuten zacht koken tot de saus donker en dik is. Roer de rest van de room en het zout erdoor.', min: 4 },
    { kop: 'Serveren', t: 'Prik gaatjes in de warme cake en schenk er een derde van de saus over, zodat hij intrekt. Serveer warm met de rest van de saus en vanille-ijs of custard.' }
  ],
  tips: [
    'Je kunt de pudding een dag van tevoren bakken. Warm hem met wat saus erover en afgedekt 15 minuten op in de oven op 160 °C, of per portie 30 seconden in de magnetron.',
    'De toffeesaus blijft een week goed in de koelkast. Lekker over ijs of pannenkoeken.'
  ],
  alt: ['Geen dadels? Gedroogde vijgen of pruimen werken ook, al wordt de smaak iets anders.']
},
{
  id: 'apple-crumble', naam: 'Apple crumble', ook: ['appelcrumble', 'crumble'],
  keuken: 'Brits', soort: 'Dessert',
  tijd: 20, wacht: '35 min in de oven', pers: 6, niveau: 'Makkelijk', vega: true,
  intro: 'Zachte, zoetzure appels met kaneel onder een knapperige laag boterkruimels. Het makkelijkste warme toetje dat er is, met custard of vanille-ijs.',
  methodes: [ { id: 'oven', naam: 'Oven' }, { id: 'airfryer', naam: 'Airfryer' }, { id: 'optigrill-bak', naam: 'OptiGrill-bak' } ],
  gerei: [
    { tool: 'ovenschaal', tekst: 'Ovenschaal van ca. 20 × 25 cm, ingevet met boter', m: 'oven' },
    { tool: 'airfryer', tekst: 'Airfryer met 4 à 6 kleine ovenvaste schaaltjes', m: 'airfryer' },
    { tool: 'optigrill-bak', tekst: 'OptiGrill-bak (Snacking & Baking, 1,6 liter) in plaats van de onderste plaat; genoeg voor 4 personen, dus zet het recept op 4 personen', m: 'optigrill-bak' }
  ],
  ingr: [
    { kop: 'Appels' },
    { n: 'appel', p: 'appels', q: 6, u: 'st', x: 'ca. 1 kg; goudrenetten of elstar' },
    { n: 'citroen', p: 'citroenen', q: 0.5, u: 'st', x: 'sap' },
    { n: 'bruine suiker', q: 40, u: 'g' },
    { n: 'kaneel', q: 1, u: 'tl' },
    { n: 'maïzena', q: 1, u: 'el' },
    { kop: 'Crumble' },
    { n: 'bloem', q: 150, u: 'g' },
    { n: 'boter', q: 100, u: 'g', x: 'koud, in blokjes' },
    { n: 'bruine suiker', q: 75, u: 'g' },
    { n: 'havermout', q: 40, u: 'g', opt: true },
    { n: 'zout', q: 1, u: 'snuf' },
    { kop: 'Erbij' },
    { n: 'custard', q: 500, u: 'ml', x: 'warm; of vanillevla of vanille-ijs' }
  ],
  stappen: [
    { t: 'Verwarm de oven voor op 190 °C (hetelucht 170 °C).', m: 'oven' },
    { t: 'Verwarm de airfryer voor op 170 °C.', m: 'airfryer' },
    { t: 'Zet de bak in de OptiGrill in plaats van de onderste plaat, kies de handmatige modus, stel 190 °C in en druk op OK. Wacht tot hij klaar is met voorverwarmen.', m: 'optigrill-bak' },
    { kop: 'Appels', t: 'Schil de appels, verwijder het klokhuis en snijd ze in blokjes van 2 cm. Meng ze met citroensap, 40 g bruine suiker, kaneel en maïzena.' },
    { t: 'Schep de appels in de ingevette ovenschaal.', m: 'oven' },
    { t: 'Verdeel de appels over de ingevette schaaltjes.', m: 'airfryer' },
    { t: 'Vet de hete bak in met een klontje boter en schep de appels erin.', m: 'optigrill-bak' },
    { kop: 'Crumble', t: 'Wrijf bloem, suiker, zout en koude boter met je vingertoppen tot grove kruimels, met hier en daar een groter klontje. Meng de havermout erdoor. Werk snel, de boter moet koud blijven.' },
    { t: 'Strooi de crumble losjes over de appels; druk hem niet aan.' },
    { kop: 'Bakken', t: 'Bak 35 à 40 minuten in het midden van de oven, tot de crumble goudbruin is en het appelsap aan de randen borrelt.', m: 'oven', min: 38 },
    { t: 'Zet de schaaltjes in de mand en bak 18 à 20 minuten, tot de bovenkant goudbruin is en het sap borrelt. Kleurt de bovenkant te snel, leg er dan een stukje aluminiumfolie op.', m: 'airfryer', min: 19 },
    { t: 'Sluit de deksel en bak 25 à 30 minuten, tot de crumble goudbruin is, de appels zacht zijn en het sap aan de randen borrelt. Kijk na 15 minuten even: kleurt de bovenkant te snel, leg er dan een vel bakpapier op.', m: 'optigrill-bak', min: 28 },
    { t: 'Laat 10 minuten afkoelen en serveer warm met custard of vanille-ijs.', min: 10 }
  ],
  tips: [
    'Maak een dubbele portie crumble en bewaar de helft in de vriezer. Strooi hem bevroren over de appels: dan wordt hij extra knapperig.',
    'Goudrenetten vallen half uit elkaar en zijn lekker zuur, elstar houdt beter zijn vorm. Een mix van beide is ideaal.'
  ],
  alt: ['Apple and blackberry crumble: vervang een derde van de appels door bramen, vers of uit de diepvries.']
},
{
  id: 'eton-mess', toegevoegd: '2026-11-17', naam: 'Eton mess (aardbeien met room en schuimpjes)',
  ook: ['eton mess', 'aardbeien met slagroom', 'aardbeien met meringue', 'meringue dessert', 'schuimpjes met aardbeien', 'aardbeiendessert', 'strawberry mess'],
  keuken: 'Brits', soort: 'Dessert',
  tijd: 15, wacht: '15 minuten laten trekken', pers: 4, niveau: 'Makkelijk', vega: true,
  intro: 'Het zomerdessert van de Engelse kostschool Eton: aardbeien, half stijf geklopte slagroom en grof gebroken knapperige meringue, op het laatste moment door elkaar geschept, met slierten aardbeiensaus erdoor. Het hoort er een rommeltje uit te zien. Klaar in een kwartier, zonder oven.',
  gerei: [
    { tool: 'mixer', tekst: 'Handmixer of garde voor de slagroom' },
    { tool: 'staafmixer', tekst: 'Staafmixer voor de aardbeiensaus', of: 'Of prak de aardbeien met een vork.' }
  ],
  ingr: [
    { kop: 'Aardbeien' },
    { n: 'aardbeien', q: 500, u: 'g', x: 'vers, 2 bakjes' },
    { n: 'suiker', q: 2, u: 'el' },
    { n: 'citroen', p: 'citroenen', q: 0.5, u: 'st', x: 'een kneepje sap' },
    { kop: 'Room' },
    { n: 'slagroom', q: 250, u: 'ml', x: 'vloeibaar, uit een pak (geen spuitbus)' },
    { n: 'vanillesuiker', q: 8, u: 'g' },
    { n: 'schuimpjes', q: 100, u: 'g', x: 'kant-en-klare meringues uit de koekschap, of zelfgemaakt' },
    { n: 'verse munt', q: 5, u: 'g', x: 'een paar blaadjes voor erop', opt: true }
  ],
  stappen: [
    { kop: 'Aardbeien', t: 'Was de aardbeien en haal de kroontjes eraf. Pureer een derde van de aardbeien met 1 el suiker en het citroensap tot een gladde saus. Snijd de rest in vieren, schep er de andere el suiker door en laat 15 minuten staan, zodat er sap uit komt.', min: 15 },
    { kop: 'Room', t: 'Klop de koude slagroom met de vanillesuiker tot zachte pieken: hij is dik en houdt zijn vorm, maar is nog niet stijf.', km: 'garde: begin op stand 4 en zet hem na 30 seconden op stand 7. Blijf erbij en stop zodra hij zachte pieken heeft; in de machine is hij in 1 à 2 minuten klaar en daarna gaat het snel naar te stijf. Met minder dan 150 ml slagroom: liever de handmixer.' },
    { t: 'Breek de schuimpjes met je handen in stukken van 1 à 2 cm, met ook wat kruimels.' },
    { t: 'Schep vlak voor het eten de stukjes aardbei met hun sap en de meringue door de room, in een paar halen. Schenk de helft van de aardbeiensaus erover en schep nog één keer om, zodat er rode slierten door lopen.' },
    { t: 'Verdeel over 4 glazen of kommetjes, schenk de rest van de saus erover en leg er een blaadje munt op als je die hebt. Eet het meteen, nu de meringue nog knapperig is.' }
  ],
  tips: ['Schep alles pas door elkaar als je gaat eten. Na 15 minuten wordt de meringue zacht en zakt de room in.', 'Aardbeien uit de winter smaken waterig; neem dan diepvriesaardbeien, laat ze ontdooien en gebruik ze met het sap.', 'Klop de room niet te stijf: half geklopt blijft hij luchtig en zacht als je hem omschept.'],
  alt: ['Lichter: vervang de helft van de slagroom door Griekse yoghurt en roer die pas na het kloppen erdoor.', 'Met frambozen, of de helft aardbei en de helft framboos.', 'Zelf schuimpjes maken: klop 2 eiwitten stijf met 100 g suiker en bak ze op bakpapier 1 à 1½ uur op 100 °C in de airfryer, tot ze droog zijn en loslaten.']
},
{
  id: 'bruine-bonen-met-rijst', toegevoegd: '2026-11-23', naam: 'Bruine bonen met rijst (BB met R)',
  ook: ['bb met r', 'bbr', 'bruine bonen met rijst', 'surinaamse bruine bonen', 'bruine bonen met kip', 'bruine bonen met rookworst', 'brong bonki'],
  keuken: 'Surinaams', soort: 'Hoofdgerecht',
  tijd: 60, pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'Het bekendste gerecht van Suriname, zo geliefd dat er een liedje over is: bruine bonen in een dikke, hartige saus van tomaat, ui en selderij, met kip en plakjes worst, en een hele madame jeanette die meestooft voor de geur. Op witte rijst, met frisse komkommer in het zuur ernaast.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of braadpan met deksel (minimaal 4 liter)' },
    { tool: 'rijstkoker', tekst: 'Rijstkoker of pan met deksel voor de rijst' }
  ],
  ingr: [
    { n: 'rijst', q: 300, u: 'g' },
    { kop: 'Bruine bonen' },
    { n: 'kippendijfilet', q: 500, u: 'g', x: 'in grote stukken van 4 cm' },
    { n: 'rookworst', p: 'rookworsten', q: 1, u: 'st', x: 'ca. 275 g, in plakjes van 1 cm' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'ui', p: 'uien', q: 2, u: 'st', x: 'gesnipperd' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'tomatenpuree', q: 2, u: 'el' },
    { n: 'tomaat', p: 'tomaten', q: 2, u: 'st', x: 'in blokjes' },
    { n: 'kippenbouillon', q: 400, u: 'ml' },
    { n: 'laurierblad', p: 'laurierbladen', q: 2, u: 'st' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 1, u: 'st', x: 'heel, of 1 tl sambal' },
    { n: 'bruine bonen', q: 800, u: 'g', x: 'uit een pot of blik, met het vocht' },
    { n: 'verse selderij', q: 15, u: 'g', x: 'bladselderij (soepselderij), fijngesneden' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'zout' },
    { n: 'zwarte peper' },
    { kop: 'Komkommer in het zuur' },
    { n: 'komkommer', p: 'komkommers', q: 1, u: 'st', x: 'in dunne plakjes' },
    { n: 'azijn', q: 3, u: 'el' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'zout', q: 1, u: 'snuf' }
  ],
  stappen: [
    { kop: 'Komkommer in het zuur', t: 'Meng de komkommer met de azijn, 1 tl suiker en een snuf zout. Zet hem in de koelkast; hij wordt beter naarmate hij langer staat.' },
    { kop: 'Bruine bonen', t: 'Bestrooi de kip met zout en peper. Verhit de olie in de braadpan op middelhoog vuur en bak de kip in 5 minuten rondom bruin. Bak de plakjes rookworst de laatste 2 minuten mee. Schep alles uit de pan.', min: 5 },
    { t: 'Bak de ui in hetzelfde vet 5 minuten tot hij zacht en lichtbruin is. Bak de knoflook en de tomatenpuree 1 minuut mee, en daarna de tomaat 3 minuten, tot hij uit elkaar valt.', min: 9 },
    { t: 'Doe de kip en de worst terug en giet de bouillon erbij. Leg de laurier en de hele madame jeanette erin (niet insnijden). Breng aan de kook, leg de deksel erop en laat 15 minuten zachtjes stoven.', min: 15 },
    { t: 'Kook intussen de rijst in de rijstkoker of volgens de verpakking.' },
    { t: 'Doe de bonen met hun vocht, de helft van de selderij en 1 tl suiker bij het vlees. Laat zonder deksel 15 à 20 minuten zachtjes koken, tot de saus dik is. Roer voorzichtig, zodat de peper heel blijft, en druk een paar lepels bonen fijn tegen de rand van de pan: dat bindt de saus.', min: 20 },
    { t: 'Vis de madame jeanette en de laurier eruit. Proef en breng op smaak met zout en peper. Roer de rest van de selderij erdoor en schep de bonen over de rijst, met de komkommer ernaast.' }
  ],
  tips: ['Zolang de madame jeanette heel blijft, geeft hij vooral geur en maar een beetje pit. Barst hij open, dan wordt de hele pan heel heet; haal hem er dus op tijd uit, en eerder als je voorzichtig wilt zijn.', 'Het nat uit het blik of de pot maakt de saus dik en donker. Giet het dus niet weg.', 'Net als elke stoof is BB met R een dag later nog lekkerder. Het kan ook goed de vriezer in.'],
  alt: ['Met zoutvlees, zoals in Suriname: kook 250 g zoutvlees (toko of slager) eerst 15 minuten in ruim water om het te ontzouten, snijd het in blokjes en stoof het mee in plaats van de rookworst. Zout dan pas op het eind.', 'Met kip aan het bot: neem 800 g drumsticks of kippenbouten in stukken en stoof ze 30 minuten voordat de bonen erbij gaan.', 'Met gedroogde bruine bonen: week 300 g een nacht en kook ze in 1 à 1½ uur gaar in vers water zonder zout. Gebruik 300 ml van het kookvocht in plaats van het nat uit de pot.']
},
{
  id: 'bun-cha', toegevoegd: '2026-11-23', naam: 'Bún chả (Vietnamese gehaktballetjes met noedels)',
  ook: ['bun cha', 'bún chả', 'bun cha hanoi', 'vietnamese gehaktballetjes', 'vietnamese balletjes met noedels', 'gegrilde varkensballetjes', 'noedels met gehaktballetjes', 'obama noedels'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 45, wacht: '30 minuten marineren', pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: 'De lunch van Hanoi: platte, gekaramelliseerde balletjes van varkensgehakt, van de grill zo in een kom lauwe, zoetzure dipsaus met plakjes wortel. Je doopt er koude rijstnoedels, sla en verse kruiden in en eet alles door elkaar. Van de OptiGrill, uit de airfryer of uit de pan.',
  methodes: [ { id: 'contactgrill', naam: 'Contactgrill' }, { id: 'airfryer', naam: 'Airfryer' }, { id: 'koekenpan', naam: 'Koekenpan' } ],
  gerei: [
    { tool: 'contactgrill', tekst: 'Contactgrill (zoals de OptiGrill) op de hoogste stand', m: 'contactgrill' },
    { tool: 'airfryer', tekst: 'Airfryer, mand licht ingevet', m: 'airfryer' },
    { tool: 'koekenpan', tekst: 'Grote koekenpan of grillpan', m: 'koekenpan' },
    { tool: 'kookpan', tekst: 'Kookpan voor de noedels en een steelpan voor de dipsaus' }
  ],
  ingr: [
    { kop: 'Balletjes' },
    { n: 'varkensgehakt', q: 500, u: 'g', x: 'of half-om-half gehakt' },
    { n: 'sjalot', p: 'sjalotten', q: 2, u: 'st', x: 'heel fijn gesnipperd' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'geperst' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'bruine suiker', q: 1.5, u: 'el' },
    { n: 'oestersaus', q: 1, u: 'el' },
    { n: 'zwarte peper', q: 0.5, u: 'tl', x: 'versgemalen' },
    { kop: 'Dipsaus' },
    { n: 'water', q: 300, u: 'ml' },
    { n: 'vissaus', q: 4, u: 'el' },
    { n: 'suiker', q: 3, u: 'el' },
    { n: 'rijstazijn', q: 2, u: 'el' },
    { n: 'limoen', p: 'limoenen', q: 1, u: 'st', x: 'sap' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'fijngehakt' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'in dunne ringetjes; zonder zaadjes voor minder pit' },
    { n: 'wortel', p: 'wortels', q: 1, u: 'st', x: 'in flinterdunne plakjes' },
    { kop: 'Erbij' },
    { n: 'rijstvermicelli', q: 250, u: 'g' },
    { n: 'kropsla', q: 1, u: 'st', x: 'de blaadjes los' },
    { n: 'komkommer', p: 'komkommers', q: 0.5, u: 'st', x: 'in reepjes', nk: 'in Hanoi krijg je alleen sla en kruiden; komkommer maakt er meer groente van' },
    { n: 'verse munt', q: 15, u: 'g', vers: 'gaat rauw in de kom' },
    { n: 'verse koriander', q: 15, u: 'g', vers: 'gaat rauw in de kom' }
  ],
  stappen: [
    { kop: 'Balletjes', t: 'Kneed het gehakt met de sjalot, de geperste knoflook, 2 el vissaus, de bruine suiker, de oestersaus en de peper tot het plakkerig wordt. Laat 30 minuten in de koelkast staan.', min: 30, km: 'menghaak op stand 1, 1 minuut tot het mengsel plakkerig is.' },
    { kop: 'Dipsaus', t: 'Verwarm het water met de suiker in de steelpan tot de suiker is opgelost; het hoeft niet te koken. Haal van het vuur en roer er 4 el vissaus, de rijstazijn, het limoensap, de gehakte knoflook en de rode peper door. Doe de wortel erbij: die wordt in de saus licht zuur en blijft knapperig.' },
    { kop: 'Erbij', t: 'Kook de rijstvermicelli volgens de verpakking, spoel hem koud af en laat goed uitlekken. Leg de sla, de komkommer als je die gebruikt, de munt en de koriander op een grote schaal.', min: 4 },
    { kop: 'Balletjes', t: 'Maak met natte handen 16 platte balletjes van het gehakt, ongeveer 5 cm breed en 1½ cm dik.' },
    { t: 'Verwarm de contactgrill op de hoogste stand. Leg de balletjes erop, sluit de deksel en grill ze in twee keer 4 à 5 minuten, tot ze gaar zijn en donkerbruine strepen hebben.', m: 'contactgrill', min: 10 },
    { t: 'Leg de balletjes naast elkaar in de mand en bak ze 10 minuten op 200 °C. Keer ze halverwege. Ze mogen aan de randen donker worden.', m: 'airfryer', min: 10 },
    { t: 'Verhit 1 el olie in de koekenpan op middelhoog vuur en bak de balletjes in twee keer 3 à 4 minuten per kant, tot ze donkerbruin en gaar zijn.', m: 'koekenpan', min: 16 },
    { kop: 'Serveren', t: 'Verdeel de lauwe dipsaus met de wortel over 4 kommen en leg in elke kom 4 hete balletjes. Zet de noedels en de schaal met sla en kruiden op tafel. Neem met je stokjes een pluk noedels en wat sla en kruiden, doop ze in je kom en eet ze samen met een stuk van een balletje.' }
  ],
  tips: ['De suiker in het gehakt karamelliseert op de grill. Die donkere randjes horen erbij en geven de rokerige smaak van de houtskool in Hanoi.', 'De dipsaus lijkt veel en slap, maar dat hoort: het is half saus, half bouillon, en je lepelt hem op het eind uit de kom.', 'Het gehakt kun je een dag van tevoren kruiden; de balletjes worden er alleen maar lekkerder van.'],
  alt: ['Met kipgehakt kan ook; doe er dan 1 el olie door, want het is magerder.', 'Met citroengras, zoals in het zuiden van Vietnam: kneed 1 stengel heel fijn gehakt citroengras door het gehakt.', 'In Hanoi liggen er ook dunne plakjes gegrild varkensvlees in de kom. Marineer daarvoor 200 g dunne reepjes varkensschouder mee in dezelfde kruiden en grill ze 3 minuten.']
},
{
  id: 'bangers-and-mash', toegevoegd: '2026-12-01', naam: 'Bangers and mash (worst met puree en uienjus)',
  ook: ['bangers and mash', 'bangers & mash', 'bangers', 'sausage and mash', 'worst met puree', 'worstjes met puree', 'braadworst met puree', 'engelse worstjes', 'uienjus', 'onion gravy'],
  keuken: 'Brits', soort: 'Hoofdgerecht',
  tijd: 45, pers: 4, niveau: 'Makkelijk', vega: false,
  intro: 'Het pubeten van Engeland: dikke, sappige worsten op een berg romige aardappelpuree, met een donkere jus van langzaam gebakken uien eroverheen en doperwten ernaast. De uien bakken een kwartier tot ze zoet en bruin zijn; dat maakt de jus.',
  gerei: [
    { tool: 'koekenpan', tekst: 'Koekenpan voor de worst', of: 'Of de airfryer: 14 minuten op 180 °C, halverwege keren.' },
    { tool: 'kookpan', tekst: 'Grote kookpan voor de aardappelen, een kleine voor de erwten en een steelpan voor de jus' }
  ],
  ingr: [
    { kop: 'Uienjus' },
    { n: 'roomboter', q: 25, u: 'g' },
    { n: 'ui', p: 'uien', q: 3, u: 'st', x: 'in dunne halve ringen' },
    { n: 'bruine suiker', q: 1, u: 'tl' },
    { n: 'bloem', q: 1, u: 'el' },
    { n: 'runderbouillon', q: 400, u: 'ml' },
    { n: 'worcestershiresaus', q: 1, u: 'el' },
    { n: 'tijm', q: 0.5, u: 'tl', x: 'gedroogd' },
    { kop: 'Puree' },
    { n: 'kruimige aardappelen', q: 1200, u: 'g', x: 'geschild, in gelijke stukken' },
    { n: 'roomboter', q: 50, u: 'g' },
    { n: 'melk', q: 150, u: 'ml', x: 'warm' },
    { n: 'mosterd', q: 1, u: 'tl', x: 'mag ook weg', opt: true },
    { n: 'zout' },
    { n: 'zwarte peper' },
    { kop: 'Worst' },
    { n: 'braadworst', p: 'braadworsten', q: 4, u: 'st', x: 'ca. 125 g per stuk; of 8 dunne slagersworstjes' },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { kop: 'Erbij' },
    { n: 'doperwten', q: 450, u: 'g', x: 'uit de diepvries' },
    { n: 'roomboter', q: 10, u: 'g' }
  ],
  stappen: [
    { kop: 'Uienjus', t: 'Smelt de boter in de steelpan op middelhoog vuur. Doe de ui, de bruine suiker en een snuf zout erin en bak 20 minuten op laag tot middelhoog vuur, tot de ui zacht, zoet en goudbruin is. Roer af en toe; wordt hij te donker, zet het vuur dan lager.', min: 20 },
    { kop: 'Puree', t: 'Zet de aardappelen tegelijk op in de kookpan met water en zout en kook ze in 20 minuten gaar.', min: 20, stoom: 'de aardappelen 25 minuten' },
    { kop: 'Worst', t: 'Verhit intussen de olie in de koekenpan op middelhoog vuur. Leg de worsten erin, zet het vuur iets lager en bak ze 15 à 18 minuten rondom bruin en gaar. Keer ze vaak en prik er niet in, dan blijven ze sappig.', min: 18 },
    { kop: 'Uienjus', t: 'Strooi de bloem over de uien en roer 1 minuut. Giet de bouillon er in drie keer bij en roer na elke keer glad. Roer de worcestershiresaus en de tijm erdoor en laat 5 minuten zachtjes koken, tot de jus dik genoeg is om de lepel te bedekken. Proef op zout en peper.', min: 6 },
    { kop: 'Erbij', t: 'Kook de doperwten 3 minuten in water met zout, giet af en schep de boter erdoor.', min: 3 },
    { kop: 'Puree', t: 'Giet de aardappelen af en laat ze 2 minuten uitdampen in de pan. Stamp ze fijn met de boter en voeg al stampend de warme melk toe, tot de puree glad en romig is. Roer de mosterd erdoor en breng op smaak met zout en peper.' },
    { t: 'Schep een berg puree op elk bord, leg de worst erop, schenk de uienjus erover en leg de erwten ernaast.' }
  ],
  tips: ['De uien zijn het geheim: neem er echt 20 minuten voor. Snel op hoog vuur worden ze bitter in plaats van zoet.', 'Bak de worst op niet te hoog vuur. Te heet en hij barst open en wordt droog voordat hij vanbinnen gaar is.', 'Giet het bakvet van de worst bij de jus; dat geeft extra smaak.'],
  alt: ['Uit de airfryer: leg de worsten zonder olie in de mand en bak ze 14 minuten op 180 °C; keer ze halverwege.', 'Met een scheut donker bier (100 ml) in plaats van een deel van de bouillon, zoals in veel pubs.', 'Met mushy peas, zoals bij fish and chips: kook de erwten 5 minuten en stamp ze grof met de boter en een kneepje citroen.']
},
{
  id: 'pindasoep', toegevoegd: '2026-12-01', naam: 'Pindasoep met tomtom (Surinaamse pindasoep met kip)',
  ook: ['pindasoep', 'pinda soep', 'pindasoep met tomtom', 'pindasoep met kip', 'surinaamse pindasoep', 'pinda tomtom', 'tomtom', 'tom tom', 'peanut soup'],
  keuken: 'Surinaams', soort: 'Soep',
  tijd: 35, wacht: '40 minuten trekken', pers: 4, niveau: 'Gemiddeld', vega: false, pit: 1,
  intro: 'Een romige, hartige soep van kippenbouillon en pindakaas, met stukjes kip en een hele madame jeanette voor de geur. In Suriname eet je hem met tomtom: stevige balletjes van gekookte en fijngestampte groene bakbanaan die in de soep drijven. Een soep die een hele maaltijd is.',
  gerei: [
    { tool: 'braadpan', tekst: 'Grote soeppan of Dutch oven (minimaal 4 liter)' },
    { tool: 'kookpan', tekst: 'Kookpan voor de bakbanaan, en een stamper' }
  ],
  ingr: [
    { kop: 'Soep' },
    { n: 'kippenpoten', q: 800, u: 'g', x: 'of 4 kippendijen met bot' },
    { n: 'kippenbouillon', q: 1500, u: 'ml' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'gesnipperd' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'tomaat', p: 'tomaten', q: 1, u: 'st', x: 'in blokjes' },
    { n: 'laurierblad', p: 'laurierbladen', q: 2, u: 'st' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 1, u: 'st', x: 'heel, of 1 tl sambal' },
    { n: 'pindakaas', q: 250, u: 'g', x: 'naturel, zonder stukjes; liefst 100% pinda' },
    { n: 'verse selderij', q: 15, u: 'g', x: 'bladselderij (soepselderij), fijngesneden' },
    { n: 'zout' },
    { n: 'zwarte peper' },
    { kop: 'Tomtom' },
    { n: 'bakbanaan', p: 'bakbananen', q: 2, u: 'st', x: 'groen en hard, dus onrijp' },
    { n: 'zout', q: 1, u: 'tl' }
  ],
  stappen: [
    { kop: 'Soep', t: 'Doe de kip met de bouillon, ui, knoflook, tomaat, laurier en de hele madame jeanette in de soeppan (niet insnijden). Breng aan de kook, schep het schuim eraf en laat met de deksel half op de pan 40 minuten zachtjes trekken.', min: 40 },
    { kop: 'Tomtom', t: 'Snijd intussen de uiteinden van de bakbananen af en maak met een mes een snee in de lengte door de schil. Trek de schil eraf (groene bakbanaan is taai, wrik met je duim onder de schil). Snijd ze in stukken van 4 cm.' },
    { t: 'Kook de bakbanaan in ruim water met 1 tl zout in 20 à 25 minuten heel zacht; een vork moet er zonder moeite in gaan.', min: 25 },
    { t: 'Giet af en stamp de bakbanaan meteen heet fijn met de stamper tot een glad, stevig en een beetje plakkerig deeg. Hoe langer je stampt, hoe gladder. Maak met natte handen balletjes zo groot als een walnoot en leg ze op een bord.', min: 10 },
    { kop: 'Soep', t: 'Haal de kip uit de soep en laat hem even afkoelen. Pluk het vlees in stukjes van het bot; vel en botten mogen weg. Vis de madame jeanette eruit en leg hem apart.', min: 5 },
    { t: 'Roer in een kom de pindakaas glad met een paar soeplepels hete bouillon en giet dat in de pan. Laat de soep 10 minuten zachtjes koken. Roer vaak en schraap over de bodem, want pindakaas brandt snel aan.', min: 10 },
    { t: 'Doe de kip terug en leg de tomtom-balletjes erin. Laat 5 minuten trekken. Roer de selderij erdoor en proef op zout en peper. Wil je hem pittiger, leg de madame jeanette dan nog even terug.', min: 5 }
  ],
  tips: ['Zolang de madame jeanette heel blijft, geeft hij vooral geur en maar een beetje pit. Barst hij open, dan wordt de hele soep heel heet.', 'Tomtom moet je stampen terwijl de bakbanaan nog heet is; afgekoeld wordt hij korrelig. Is het deeg te droog om balletjes van te maken, stamp er dan 2 el soep door.', 'De soep dikt in als hij staat. Doe er bij het opwarmen een scheut water bij.'],
  alt: ['Zonder tomtom: eet de soep met witte rijst of brood, of met roti.', 'Met kippendijfilet (500 g, in stukjes): laat de bouillon met de groente 20 minuten trekken en gaar de kip de laatste 15 minuten mee.', 'Met zoutvlees, zoals in Suriname vaak: kook 200 g zoutvlees 15 minuten in water om het te ontzouten en trek het in blokjes mee met de kip. Zout dan pas op het eind.']
},
{
  id: 'ga-kho-gung', toegevoegd: '2026-12-08', naam: 'Gà kho gừng (Vietnamese karamelkip met gember)',
  ook: ['ga kho gung', 'gà kho gừng', 'ga kho', 'gà kho', 'vietnamese karamelkip', 'karamelkip', 'kip in karamelsaus', 'gemberkip', 'kip met gember', 'caramel chicken', 'vietnamese caramel ginger chicken', 'kip met vissaus'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 35, pers: 4, niveau: 'Makkelijk', vega: false,
  intro: 'Thuiskost uit Vietnam: stukjes kippendij die in een donkere karamel van suiker en vissaus sudderen met heel veel gember, tot de saus dik en kleverig om de kip zit. Zoet, zout en warm van de gember en zwarte peper. Met witte rijst en gestoomde paksoi is het een complete maaltijd.',
  gerei: [
    { tool: 'hapjespan', tekst: 'Hapjespan of koekenpan met deksel (28 cm)', of: 'Een wok of kleine Dutch oven werkt ook.' },
    { tool: 'rijstkoker', tekst: 'Rijstkoker of pan met deksel voor de rijst, met stoommandje voor de paksoi' }
  ],
  ingr: [
    { n: 'jasmijnrijst', q: 300, u: 'g' },
    { kop: 'Kip' },
    { n: 'kippendijfilet', q: 600, u: 'g', x: 'in stukken van 3 cm' },
    { n: 'vissaus', q: 3, u: 'el' },
    { n: 'zwarte peper', q: 1, u: 'tl', x: 'versgemalen, flink' },
    { n: 'gember', q: 40, u: 'g', x: 'geschild, in dunne luciferreepjes' },
    { n: 'sjalot', p: 'sjalotten', q: 3, u: 'st', x: 'in dunne ringen' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'fijngehakt' },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { n: 'suiker', q: 3, u: 'el', x: 'gewone witte suiker, voor de karamel' },
    { n: 'water', q: 150, u: 'ml' },
    { n: 'donkere sojasaus', q: 1, u: 'tl', x: 'voor de kleur; mag ook weg' },
    { n: 'lente-ui', p: 'lente-uien', q: 2, u: 'st', x: 'in ringetjes' },
    { n: 'rode peper', p: 'rode pepers', q: 1, u: 'st', x: 'in ringetjes', opt: true },
    { kop: 'Groente' },
    { n: 'paksoi', q: 500, u: 'g', x: 'in de lengte gehalveerd of in vieren' },
    { n: 'oestersaus', q: 1, u: 'el' }
  ],
  stappen: [
    { kop: 'Kip', t: 'Meng de kip in een kom met 2 el vissaus en de zwarte peper en laat 15 minuten staan. Kook intussen de rijst in de rijstkoker of volgens de verpakking.', min: 15 },
    { t: 'Doe de olie en de suiker in de koude hapjespan, met 1 el van het water. Zet het vuur op middelhoog en laat de suiker smelten zonder te roeren; draai de pan alleen af en toe rond. Na 4 à 5 minuten wordt hij koperbruin, de kleur van cola. Haal de pan dan direct van het vuur.', min: 5 },
    { t: 'Doe de kip in de karamel; pas op, het spat en de karamel wordt even hard. Zet de pan terug op het vuur en schep om tot de karamel weer gesmolten is en de kip rondom bruin is, 3 minuten.', min: 3 },
    { t: 'Doe de gember, sjalot en knoflook erbij en bak 1 minuut mee. Giet de rest van het water, de laatste el vissaus en de donkere sojasaus erbij. Breng aan de kook, leg de deksel erop en laat 10 minuten zachtjes sudderen.', min: 10 },
    { t: 'Haal de deksel eraf en laat 5 minuten op middelhoog vuur inkoken; schep vaak om, tot de saus stroperig is en glanzend om de kip zit. Proef: te zoet, dan 1 tl vissaus erbij; te zout, dan 2 el water.', min: 5 },
    { kop: 'Groente', t: 'Stoom intussen de paksoi 4 minuten in het stoommandje van je rijstkoker, of in een vergiet boven een pan kokend water met de deksel erop. Stomen is hier de eerste keuze: de paksoi blijft knapperig en fris naast de zoete saus. Liever koken? Blancheer hem 2 minuten in kokend water. Sprenkel de oestersaus erover.', min: 4, stoom: true },
    { t: 'Strooi de lente-ui en eventueel de rode peper over de kip. Eet met rijst en paksoi en schep wat saus over de rijst.' }
  ],
  tips: ['Durf de karamel echt donker te laten worden: dat geeft de diepe, licht bittere smaak. Wordt hij zwart en ruikt hij verbrand, begin dan opnieuw; dat smaak je in het hele gerecht.', 'Kippendij blijft sappig in de saus; kipfilet wordt sneller droog. Neem je toch filet, laat dan 5 minuten korter sudderen.', 'Zoveel gember lijkt veel, maar in de karamel wordt hij zacht en zoet. Snijd hem dun, dan eet je hem gewoon mee.'],
  alt: ['Met kipfilet in plaats van kippendijfilet: 5 minuten korter sudderen.', 'Met kant-en-klare karamel: geen goed idee, die is te zoet en niet bitter genoeg. 3 el bruine suiker zonder hem eerst te karamelliseren werkt wel, maar de saus wordt lichter van smaak.', 'Met broccoli of sperziebonen in plaats van paksoi: stoom ze 6 à 7 minuten.']
},
{
  id: 'mango-sticky-rice', toegevoegd: '2026-12-15', naam: 'Mango sticky rice (Thaise kleefrijst met kokos en mango)',
  ook: ['mango sticky rice', 'khao niao mamuang', 'khao niew mamuang', 'kleefrijst met mango', 'thaise kleefrijst', 'sticky rice', 'kokosrijst met mango', 'mango met kokosrijst', 'thais dessert', 'thais toetje', 'rijstdessert'],
  keuken: 'Thais', soort: 'Dessert',
  tijd: 50, wacht: '4 uur weken', pers: 4, niveau: 'Makkelijk', vega: true,
  intro: 'Het bekendste toetje van Thailand: kleverige rijst die in zoete, licht zoute kokosmelk trekt, met plakken rijpe mango en een romig kokossausje erover. De rijst stoom je in het stoommandje van de rijstkoker. Je moet hem wel een paar uur van tevoren laten weken, verder is het heel eenvoudig.',
  gerei: [
    { tool: 'rijstkoker', tekst: 'Rijstkoker met stoommandje, en een schone theedoek of een vel bakpapier', of: 'Een vergiet boven een pan kokend water, met een deksel erop.' },
    { tool: 'kookpan', tekst: 'Steelpan' }
  ],
  ingr: [
    { kop: 'Rijst' },
    { n: 'kleefrijst', q: 250, u: 'g', x: 'Thaise kleefrijst (glutinous rice); geen sushirijst' },
    { kop: 'Kokosmelk' },
    { n: 'kokosmelk', q: 300, u: 'ml', x: 'volvet, goed geschud' },
    { n: 'suiker', q: 60, u: 'g' },
    { n: 'zout', q: 0.5, u: 'tl' },
    { kop: 'Kokossaus' },
    { n: 'kokosmelk', q: 100, u: 'ml' },
    { n: 'suiker', q: 1, u: 'tl' },
    { n: 'zout', q: 1, u: 'snuf' },
    { n: 'maizena', q: 1, u: 'tl' },
    { kop: 'Erbij' },
    { n: 'mango', p: 'mango\'s', q: 2, u: 'st', x: 'rijp en zacht' },
    { n: 'sesamzaad', q: 1, u: 'el', x: 'geroosterd', opt: true }
  ],
  stappen: [
    { kop: 'Rijst', t: 'Spoel de kleefrijst 3 à 4 keer in een kom koud water, tot het water bijna helder is. Laat hem minstens 4 uur, of een nacht, weken in ruim koud water.', min: 240 },
    { t: 'Giet de rijst af. Bekleed het stoommandje met een natte, uitgewrongen theedoek of met bakpapier waar je met een vork gaatjes in prikt, schep de rijst erin en strijk hem plat. Doe water in de rijstkoker zoals voor stomen, zet het mandje erop en stoom de rijst 25 minuten. Draai hem halverwege om met een spatel. Hij is klaar als alle korrels glazig en zacht zijn.', min: 25, stoom: true },
    { kop: 'Kokosmelk', t: 'Verwarm intussen de kokosmelk met de suiker en het zout in de steelpan op laag vuur, tot de suiker is opgelost. Laat het niet koken.', min: 3 },
    { t: 'Schep de hete rijst in een kom, giet de warme kokosmelk erover en roer voorzichtig om. Leg er een bord op en laat 20 minuten staan: de rijst zuigt de kokosmelk op en wordt glanzend.', min: 20 },
    { kop: 'Kokossaus', t: 'Roer de maizena los in 1 el van de kokosmelk. Verwarm de rest met de suiker en het zout, roer de maizena erdoor en laat 1 à 2 minuten zachtjes koken, tot het sausje net wat dikker is.', min: 2 },
    { kop: 'Erbij', t: 'Schil de mango\'s, snijd de twee platte wangen langs de pit af en snijd ze in plakken. Schep de rijst op bordjes, leg de mango ernaast, schep de kokossaus erover en strooi er eventueel sesamzaad over. Eet de rijst lauw of op kamertemperatuur.' }
  ],
  tips: ['Gewone rijst of sushirijst werkt niet: alleen kleefrijst (ook wel glutinous of sweet rice) wordt zo kleverig en zacht. Hij bevat geen gluten; de naam slaat op het plakken.', 'Kies mango\'s die zacht aanvoelen en zoet ruiken. De kleine gele (Thaise of ataulfo) zijn het lekkerst; een harde mango laat je een paar dagen naast een banaan rijpen.', 'Kleefrijst wordt hard in de koelkast. Restjes warm je op in de magnetron met 1 el water.'],
  alt: ['Zonder stoommandje: kook de geweekte rijst in de rijstkoker met maar 200 ml water. Hij wordt iets papperiger, maar wel lekker.', 'Met verse ananas of rijpe perzik als er geen goede mango is.', 'In Thailand strooien ze er geroosterde gele mungboontjes over in plaats van sesamzaad, voor de crunch.']
},
{
  id: 'ga-xao-sa-ot', toegevoegd: '2026-12-22', naam: 'Gà xào sả ớt (Vietnamese kip met citroengras en pepers)',
  ook: ['ga xao sa ot', 'gà xào sả ớt', 'ga xao xa ot', 'ga xao sa', 'citroengraskip', 'kip met citroengras', 'kip citroengras', 'lemongrass chicken', 'vietnamese lemongrass chicken', 'kip met sereh', 'pittige kip met citroengras', 'vietnamese roerbakkip', 'kip uit de wok vietnamees'],
  keuken: 'Vietnamees', soort: 'Hoofdgerecht',
  tijd: 30, wacht: '30 minuten marineren', pers: 4, niveau: 'Makkelijk', vega: false, pit: 2,
  intro: 'Een van de populairste gerechten van de Vietnamese thuiskeuken: stukjes kippendij met heel veel fijngehakt citroengras, knoflook, rode peper en een vleugje kurkuma, snel en heet gebakken tot ze karamelliseren in vissaus en suiker. Geurig, pittig en zoet-zout. Met witte rijst, knapperige komkommer en gestoomde sperziebonen staat het in een half uur op tafel.',
  gerei: [
    { tool: 'wok', tekst: 'Wok', of: 'Een grote koekenpan of hapjespan van 28 cm werkt ook; bak de kip dan in twee keer, zodat hij bruin wordt en niet gaat koken.' },
    { tool: 'rijstkoker', tekst: 'Rijstkoker of pan met deksel voor de rijst, met stoommandje voor de sperziebonen' }
  ],
  ingr: [
    { n: 'jasmijnrijst', q: 300, u: 'g' },
    { kop: 'Kip' },
    { n: 'kippendijfilet', q: 600, u: 'g', x: 'in hapklare stukjes van 2 cm' },
    { n: 'citroengras', q: 3, u: 'stengel', x: 'alleen het zachte binnenste, heel fijn gehakt' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'fijngehakt' },
    { n: 'sjalot', p: 'sjalotten', q: 2, u: 'st', x: 'fijngesnipperd' },
    { n: 'rode peper', p: 'rode pepers', q: 2, u: 'st', x: 'in ringetjes; met zaadjes als je het pittig wilt' },
    { n: 'vissaus', q: 2, u: 'el' },
    { n: 'suiker', q: 1, u: 'el' },
    { n: 'kurkuma', q: 0.5, u: 'tl', x: 'gemalen (koenjit)' },
    { n: 'zwarte peper', q: 0.5, u: 'tl', x: 'versgemalen' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'in partjes' },
    { n: 'water', q: 3, u: 'el' },
    { n: 'lente-ui', p: 'lente-uien', q: 2, u: 'st', x: 'in stukjes van 3 cm' },
    { n: 'verse koriander', q: 10, u: 'g', x: 'grof gehakt', opt: true },
    { kop: 'Groente' },
    { n: 'sperziebonen', q: 400, u: 'g', x: 'afgehaald' },
    { n: 'oestersaus', q: 1, u: 'el' },
    { n: 'komkommer', p: 'komkommers', q: 1, u: 'st', x: 'in plakjes' }
  ],
  stappen: [
    { kop: 'Kip', t: 'Meng de kip in een kom met de helft van het citroengras, de helft van de knoflook, de vissaus, de suiker, de kurkuma en de zwarte peper. Laat minstens 30 minuten marineren, of een paar uur in de koelkast. Kook intussen de rijst in de rijstkoker of volgens de verpakking.', min: 30 },
    { t: 'Verhit de olie in de wok op middelhoog vuur. Bak de rest van het citroengras en de knoflook, de sjalot en de helft van de rode peper 1 minuut, tot het heerlijk geurt maar nog niet bruin is.', min: 1 },
    { t: 'Zet het vuur hoog. Doe de kip erbij en verdeel hem in één laag. Laat hem 2 minuten liggen zonder te roeren, zodat hij bruin kleurt, en roerbak daarna nog 3 minuten.', min: 5 },
    { t: 'Doe de ui en het water erbij en roerbak 3 minuten, tot de kip gaar is en het vocht stroperig om de stukjes zit. Schep de lente-ui en de rest van de rode peper erdoor en bak nog 30 seconden. Proef: te zout, dan een snuf suiker; te flauw, dan ½ tl vissaus.', min: 3 },
    { kop: 'Groente', t: 'Stoom intussen de sperziebonen 7 minuten in het stoommandje van je rijstkoker, of kook ze 6 minuten in water met zout. Schep ze om met de oestersaus.', min: 7, stoom: true },
    { t: 'Strooi eventueel de koriander over de kip. Eet met de rijst, de sperziebonen en de plakjes komkommer om af te koelen.' }
  ],
  tips: ['Snijd van het citroengras de harde buitenste bladeren en het droge topje af; alleen de onderste 10 cm, de lichte zachte kern, is fijn genoeg om op te eten. Hak hem zo fijn als je kunt, anders zit je op houtige draadjes te kauwen. Een hakmolentje helpt.', 'Geen vers citroengras? Een potje citroengraspasta (2 el) of diepvries gehakt citroengras werkt prima.', 'Kippendij is hier de beste keuze: die blijft sappig op het hoge vuur.'],
  alt: ['Met kipfilet: roerbak 1 minuut korter, anders wordt hij droog.', 'Met dunne reepjes varkenshaas of rundvlees (biefstuk): dezelfde marinade, 3 minuten roerbakken.', 'Met paksoi of broccoli in plaats van sperziebonen: stoom paksoi 4 minuten, broccoli 6 minuten.']
},
{
  id: 'budae-jjigae', toegevoegd: '2026-12-29', naam: 'Budae jjigae (Koreaanse army stew met worst en ramen)',
  ook: ['budae jjigae', 'budaejjigae', 'budae-jjigae', 'army stew', 'koreaanse army stew', 'legerpot', 'koreaanse legerstoof', 'koreaanse stoofpot met worst', 'ramen met worst', 'ramen met spam', 'spam stew', 'kimchi stoofpot', 'koreaanse hotpot', 'koreaanse eenpansgerecht'],
  keuken: 'Koreaans', soort: 'Hoofdgerecht',
  tijd: 30, pers: 4, niveau: 'Makkelijk', vega: false, pit: 2,
  intro: 'De "legerpot" van Korea, ontstaan na de oorlog rond de Amerikaanse legerbases: luncheon meat, knakworstjes en baked beans in een pittige bouillon met kimchi en gochujang, met instant ramen erin en een plakje kaas dat bovenop smelt. Het klinkt als een rommelpot, maar het is in Korea een geliefde klassieker, waar je met z\'n allen uit één pan eet. Klaar in een half uur, en de ingrediënten liggen allemaal in de supermarkt.',
  gerei: [
    { tool: 'hapjespan', tekst: 'Brede, ondiepe pan of Dutch oven (26 à 28 cm) die je op tafel kunt zetten', of: 'In Korea staat de pan op een gasbrandertje op tafel; een gewone pan die je meeneemt naar tafel is prima.' },
    { tool: 'kookpan', tekst: 'Kookpan of rijstkoker voor de rijst' }
  ],
  ingr: [
    { kop: 'Saus' },
    { n: 'gochujang', q: 2, u: 'el', x: 'Koreaanse chilipasta' },
    { n: 'chilivlokken', q: 1, u: 'tl', x: 'of Koreaanse gochugaru' },
    { n: 'sojasaus', q: 2, u: 'el' },
    { n: 'knoflook', q: 3, u: 'teen', x: 'geperst' },
    { n: 'suiker', q: 1, u: 'tl' },
    { kop: 'Pan' },
    { n: 'luncheon meat', q: 340, u: 'g', x: '1 blik (zoals SPAM), in plakken van ½ cm' },
    { n: 'knakworstjes', q: 6, u: 'st', x: 'schuin in plakjes van 1 cm' },
    { n: 'kimchi', q: 300, u: 'g', x: 'met een beetje van het sap' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'in halve ringen' },
    { n: 'champignons', q: 250, u: 'g', x: 'in plakjes' },
    { n: 'lente-ui', p: 'lente-uien', q: 3, u: 'st', x: 'schuin in stukjes van 3 cm' },
    { n: 'baked beans', q: 200, u: 'g', x: 'een half blik' },
    { n: 'kippenbouillon', q: 1000, u: 'ml', x: 'van 2 blokjes, of runderbouillon' },
    { n: 'ramennoedels', q: 2, u: 'st', x: 'pakjes instant ramen, het kruidenzakje gebruik je niet' },
    { n: 'cheddar', q: 2, u: 'plak', x: 'smeltkaas of plakjes cheddar' },
    { kop: 'Erbij' },
    { n: 'rijst', q: 250, u: 'g', x: 'witte rijst of jasmijnrijst' }
  ],
  stappen: [
    { kop: 'Erbij', t: 'Kook de rijst volgens de verpakking, of in de rijstkoker.', min: 15 },
    { kop: 'Saus', t: 'Roer de gochujang, de chilivlokken, de sojasaus, de knoflook en de suiker in een kommetje tot een dikke rode pasta.' },
    { kop: 'Pan', t: 'Leg alles in groepjes naast elkaar in de koude pan, zoals in Korea: de luncheon meat, de worstjes, de kimchi, de ui, de champignons en de lente-uien, met de baked beans in het midden. Schep de saus in het midden boven op de bonen.' },
    { t: 'Giet de bouillon er voorzichtig langs de rand bij. Breng op hoog vuur aan de kook en laat dan 8 minuten stevig doorkoken, tot de ui zacht is en de bouillon rood en pittig. Roer de saus pas nu een beetje door de bouillon.', min: 10 },
    { t: 'Leg de blokken ramen (droog, zoals ze uit het pakje komen) in het midden en leg de plakjes kaas erop. Laat 3 à 4 minuten koken, tot de noedels zacht zijn; duw ze na 2 minuten voorzichtig onder en trek ze los met eetstokjes.', min: 4 },
    { t: 'Zet de pan midden op tafel. Iedereen schept zelf noedels, worst en bouillon in een kom, met een schep rijst ernaast of erin.' }
  ],
  tips: ['Luncheon meat (ham in blik) ligt bij de soepen en blikken: SPAM, Tulip of het huismerk. Het is zout; daarom staat er geen extra zout in het recept.', 'Hoe zuurder en ouder de kimchi, hoe beter de bouillon. Een pot kimchi die al een paar weken open is, is hier precies goed.', 'Wordt de bouillon te dik door de noedels, giet er dan een scheut heet water bij; in Korea vullen ze de pan steeds bij en gooien er een tweede pakje ramen in.'],
  alt: ['Met rundergehakt: bak 200 g gehakt met 1 el sojasaus rul en leg het als extra groepje in de pan.', 'Met tofu: 200 g stevige tofu in plakken als extra groepje; of extra groente zoals paksoi of Chinese kool.', 'Minder pittig: 1 el gochujang en geen chilivlokken (1 pepertje in plaats van 2).']
},
{
  id: 'moksi-alesi', toegevoegd: '2026-12-29', naam: 'Moksi alesi (Surinaamse rijst met kip, zoutvlees en bonen)',
  ook: ['moksi alesi', 'moksi-alesi', 'moksi aleisi', 'moksi rijst', 'surinaamse rijst', 'gemengde rijst', 'rijst met zoutvlees', 'rijst met kip en bonen', 'surinaamse rijst met kip', 'rijst met black eyes', 'rijst met bonen surinaams', 'one pot rijst surinaams'],
  keuken: 'Surinaams', soort: 'Hoofdgerecht',
  tijd: 75, pers: 4, niveau: 'Makkelijk', vega: false, pit: 1,
  intro: '"Moksi alesi" is Sranantongo voor gemengde rijst: de rijst gaart in één pan met kip, zoutvlees, bonen, ui en tomaat, met een hele madame jeanette voor de geur en selderij voor de frisheid. Hij zuigt alle smaak op en wordt hartig, een beetje zout en heel vol. Een creools eenpansgerecht dat op elke Surinaamse verjaardag staat. Met in knoflook gebakken kousenband erbij is het een complete maaltijd.',
  gerei: [
    { tool: 'braadpan', tekst: 'Dutch oven of hoge kookpan (24 à 26 cm) met een goed sluitende deksel' },
    { tool: 'kookpan', tekst: 'Kleine kookpan om het zoutvlees te ontzouten' },
    { tool: 'koekenpan', tekst: 'Koekenpan of wok voor de kousenband' }
  ],
  ingr: [
    { kop: 'Rijst' },
    { n: 'zoutvlees', q: 300, u: 'g', x: 'uit de toko of van de Surinaamse slager', of: { q: 1, u: 'st', n: 'rookworst' } },
    { n: 'kippendijfilet', q: 500, u: 'g', x: 'in stukken van 3 cm' },
    { n: 'zwarte peper', q: 0.5, u: 'tl' },
    { n: 'knoflook', q: 4, u: 'teen', x: 'geperst' },
    { n: 'zonnebloemolie', q: 2, u: 'el' },
    { n: 'ui', p: 'uien', q: 1, u: 'st', x: 'gesnipperd' },
    { n: 'tomaat', p: 'tomaten', q: 2, u: 'st', x: 'in blokjes' },
    { n: 'tomatenpuree', q: 1, u: 'el' },
    { n: 'rijst', q: 350, u: 'g', x: 'langkorrelrijst, afgespoeld' },
    { n: 'kidneybonen', q: 240, u: 'g', x: 'uitgelekt en afgespoeld; of black-eyed bonen' },
    { n: 'kippenbouillon', q: 700, u: 'ml', x: 'van 1 blokje' },
    { n: 'laurierblad', p: 'laurierbladeren', q: 2, u: 'st' },
    { n: 'madame jeanette', p: 'madame jeanettes', q: 1, u: 'st', x: 'heel, niet aansnijden' },
    { n: 'verse selderij', q: 15, u: 'g', x: 'bladselderij (soepselderij), fijngesneden' },
    { n: 'roomboter', q: 1, u: 'el' },
    { kop: 'Kousenband' },
    { n: 'kousenband', q: 400, u: 'g', x: 'in stukken van 4 cm, of sperziebonen' },
    { n: 'zonnebloemolie', q: 1, u: 'el' },
    { n: 'knoflook', q: 2, u: 'teen', x: 'fijngehakt' },
    { n: 'zout', q: 1, u: 'snuf' }
  ],
  stappen: [
    { kop: 'Rijst', t: 'Ontzout het zoutvlees: zet het in de kleine pan onder koud water, breng aan de kook en laat 15 minuten zachtjes koken. Giet af, spoel af en snijd het in blokjes van 1½ cm. Proef een stukje: is het nog erg zout, kook het dan nog 10 minuten in vers water. Gebruik je rookworst, snijd hem dan gewoon in plakjes.', min: 15 },
    { t: 'Meng intussen de kip met de peper en de helft van de knoflook.' },
    { t: 'Verhit de olie in de Dutch oven op middelhoog vuur. Bak de kip 5 minuten rondom bruin. Doe het zoutvlees erbij en bak 2 minuten mee.', min: 7 },
    { t: 'Doe de ui en de rest van de knoflook erbij en bak 3 minuten. Roer de tomaten en de tomatenpuree erdoor en laat 3 minuten zacht worden.', min: 6 },
    { t: 'Roer de rijst en de bonen erdoor, zodat de rijst glanst. Giet de bouillon erbij en leg de laurier en de hele madame jeanette erop. Breng aan de kook, roer één keer goed om, leg de deksel erop en zet het vuur op de laagste stand. Laat 20 minuten garen zonder de deksel op te tillen.', min: 20 },
    { kop: 'Kousenband', t: 'Breng intussen een pan water met zout aan de kook en kook de kousenband 3 minuten; giet af. Verhit de olie in de koekenpan en bak de kousenband met de knoflook en het zout 4 minuten, tot hij gaar is maar nog een beetje bite heeft.', min: 7, stoom: 'de kousenband 6 minuten' },
    { kop: 'Rijst', t: 'Haal de pan van het vuur en laat hem met de deksel erop 5 minuten staan. Vis de madame jeanette er heel uit (barst hij open, dan wordt het heel pittig) en de laurier. Schep de boter en de selderij door de rijst en proef of er nog zout bij moet; met zoutvlees is dat meestal niet nodig.', min: 5 },
    { t: 'Schep de moksi alesi op de borden met de kousenband ernaast.' }
  ],
  tips: ['Zoutvlees is gepekeld rundvlees, Surinaamse stijl. Bij de toko en de Surinaamse slager ligt het in de koeling. Het geeft de rijst zijn typische hartige smaak; ontzouten is echt nodig, anders wordt de rijst te zout.', 'Kleeft de rijst aan de bodem, geen probleem: dat korstje (bon) vinden veel Surinamers het lekkerst.', 'Wil je hem pittiger, prik dan met een vork een paar gaatjes in de madame jeanette voor hij in de pan gaat.'],
  alt: ['Met rookworst in plaats van zoutvlees: hij hoeft niet ontzout; doe er dan wel ½ tl zout bij de bouillon.', 'Met kokosmelk: vervang 200 ml van de bouillon door kokosmelk, voor een romige, zoetere rijst.', 'Met een stuk gezouten vis (bakkeljauw) erbij, zoals veel families doen: ontzout 200 g een nacht in water en stoof het in stukjes mee.'],
  bij: ['bakabana']
}
);

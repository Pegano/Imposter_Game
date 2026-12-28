// Uitbreiding december 2026. Eén regel per woord: Woord|makkelijk|gemiddeld|moeilijk

export const newCategories = [
  { id: 'cat-films', name: 'Films & Series', icon: '🎬' },
  { id: 'cat-characters', name: 'Bekende figuren', icon: '🦸' },
  { id: 'cat-places', name: 'Plekken & Gebouwen', icon: '🏰' },
  { id: 'cat-cities', name: 'Steden', icon: '🏙️' },
  { id: 'cat-vehicles', name: 'Voertuigen', icon: '🚗' },
  { id: 'cat-fantasy', name: 'Sprookjes & Fantasie', icon: '🧙' },
  { id: 'cat-party', name: 'Feest & Vakantie', icon: '🎉' },
  { id: 'cat-toys', name: 'Spel & Speelgoed', icon: '🧩' },
  { id: 'cat-body', name: 'Lichaam & Kleding', icon: '🧦' },
]

const lists: Record<string, string> = {
  'cat-films': `
Titanic|Schip|Romantiek|Orkest
Frozen|Zussen|Kasteel|Loslaten
The Lion King|Welp|Troonopvolger|Musical
Finding Nemo|Clownvis|Zoektocht|Tandarts
Toy Story|Cowboy|Vriendschap|Zolder
Jurassic Park|Dinosaurus|Eiland|Barnsteen
Harry Potter|Tovenaar|Kostschool|Litteken
Star Wars|Lichtzwaard|Ruimte|Vader
Shrek|Moeras|Ezel|Uien
Minions|Geel|Handlangers|Tuinbroek
Cars|Racen|Bliksem|Pitstop
Ratatouille|Koksmuts|Parijs|Restaurant
Home Alone|Inbrekers|Kerst|Verfblik
Jaws|Haai|Strand|Cello
Avatar|Blauw|Planeet|Boom
Spider-Man|Spinnenweb|New York|Bijten
Batman|Vleermuis|Butler|Wees
E.T.|Ruimtewezen|Fiets|Telefoon
King Kong|Gorilla|Wolkenkrabber|Filmploeg
Peter Pan|Vliegen|Piraten|Schaduw
Pinokkio|Neus|Hout|Geweten
Vaiana|Oceaan|Halfgod|Kompas
Encanto|Familie|Colombia|Kaars
Coco|Skeletten|Mexico|Herinnering
Up|Ballonnen|Opa|Bruiloft
Inside Out|Emoties|Hoofd|Verhuizing
The Matrix|Zonnebril|Simulatie|Konijn
James Bond|Spion|Martini|Smoking
Indiana Jones|Zweep|Archeoloog|Hoed
Ghostbusters|Spoken|Stofzuiger|Slijm
Paddington|Marmelade|Londen|Koffer
Mamma Mia|ABBA|Griekenland|Vaderschap
Grease|Vetkuif|Schoolfeest|Zomerliefde
Wie is de Mol?|Saboteur|Opdrachten|Vingerafdruk
Heel Holland Bakt|Taarten|Tent|Handdruk
Boer zoekt Vrouw|Platteland|Brieven|Logeren
Het Klokhuis|Kinderprogramma|Appel|Uitleg
Sesamstraat|Poppen|Buurt|Koekjes
Jeugdjournaal|Nieuws|Presentator|Zeven
The Voice|Draaistoel|Talent|Rug
Expeditie Robinson|Eiland|Eilandraad|Honger
Stranger Things|Monster|Jaren tachtig|Kerstlampjes`,
  'cat-characters': `
Sinterklaas|Mijter|Stoomboot|Bisschop
Kerstman|Slee|Schoorsteen|Cola
Mickey Mouse|Muis|Handschoenen|Stoomboot
Donald Duck|Eend|Matrozenpak|Driftig
Nijntje|Prentenboek|Kruisje|Utrecht
Pikachu|Bliksem|Wangen|Japan
Super Mario|Loodgieter|Snor|Paddenstoel
Sonic|Egel|Ringen|Snelheid
SpongeBob|Spons|Ananas|Hamburgers
Winnie de Poeh|Honing|Bos|Teigetje
Superman|Cape|Telefooncel|Krant
Hulk|Woede|Spieren|Laboratorium
Iron Man|Harnas|Miljardair|Hart
Captain America|Schild|Leger|Ingevroren
Wonder Woman|Lasso|Amazone|Tiara
Elsa|IJskoningin|Vlecht|Handschoenen
Barbie|Pop|Roze|Droomhuis
Pippi Langkous|Vlechten|Zweden|Goudstukken
Jip en Janneke|Buurkinderen|Silhouet|Heg
Pluk van de Petteflet|Kraanwagen|Torenflat|Kakkerlak
Bassie en Adriaan|Clown|Acrobaat|Caravan
Pieter Post|Brieven|Kat|Bestelbus
Bob de Bouwer|Helm|Gereedschap|Samenwerken
Brandweerman Sam|Blussen|Wales|Kattenkwaad
Woezel en Pip|Hondjes|Tovertuin|Buurpoes
Asterix|Galliër|Toverdrank|Romeinen
Kuifje|Verslaggever|Hondje|Raket
Suske en Wiske|Stripboek|Antwerpen|Teletijdmachine
Lucky Luke|Cowboy|Schaduw|Grasspriet
Garfield|Lasagne|Maandag|Lui
Smurfen|Blauw|Paddenstoel|Muts
Dracula|Bloed|Transsylvanië|Knoflook
Sherlock Holmes|Detective|Pijp|Assistent
Robin Hood|Boog|Armen|Sherwood
Zorro|Masker|Degen|Letter
Tarzan|Lianen|Schreeuw|Opgevoed
Napoleon|Keizer|Waterloo|Steek
Cleopatra|Farao|Slang|Ezelinnenmelk
Rembrandt|Schilder|Nachtwacht|Faillissement
Vincent van Gogh|Zonnebloemen|Oor|Broer
Albert Einstein|Genie|Relativiteit|Tong
Anne Frank|Dagboek|Achterhuis|Boekenkast
Max Verstappen|Formule 1|Leeuw|Limburg
Lionel Messi|Dribbelen|Argentinië|Linksvoetig`,
  'cat-places': `
Eiffeltoren|Parijs|IJzer|Wereldtentoonstelling
Vrijheidsbeeld|Fakkel|New York|Cadeau
Big Ben|Londen|Klok|Bel
Colosseum|Gladiatoren|Rome|Arena
Chinese Muur|Lang|Keizer|Verdediging
Toren van Pisa|Scheef|Italië|Fundering
Taj Mahal|India|Marmer|Weduwnaar
Kasteel|Ridders|Gracht|Kantelen
Vuurtoren|Schepen|Kust|Eenzaam
Kerk|Bidden|Orgel|Haan
Moskee|Minaret|Tapijt|Schoenen
Ziekenhuis|Patiënten|Bed|Bezoekuur
Bibliotheek|Boeken|Lenen|Fluisteren
Supermarkt|Boodschappen|Kassa|Bonus
Bioscoop|Film|Scherm|Achterste rij
Dierentuin|Hokken|Abonnement|Verzorger
Zwembad|Glijbaan|Chloor|Kluisje
Pretpark|Achtbaan|Wachtrij|Kaartje
Efteling|Sprookjesbos|Brabant|Papier
Museum|Schilderijen|Suppoost|Verleden
Vliegveld|Koffers|Douane|Afscheid
Treinstation|Perron|Vertraging|Kiosk
School|Klas|Bel|Pauze
Gevangenis|Tralies|Cel|Bezoek
Politiebureau|Agenten|Aangifte|Verhoor
Brandweerkazerne|Paal|Sirene|Slaapzaal
Restaurant|Menukaart|Fooi|Kaarslicht
Bakkerij|Broden|Geur|Nachtwerk
Camping|Tenten|Toiletrol|Buren
Hotel|Kamers|Receptie|Zwerver
Stadion|Tribune|Juichen|Kunstgras
Speeltuin|Schommel|Wippen|Schaafwond
Boerderij|Dieren|Tractor|Vroeg
Molen|Wieken|Graan|Kinderdijk
Brug|Overkant|Rivier|Tol
Tunnel|Ondergronds|Donker|Einde
Rotonde|Rondje|Voorrang|Afslag
Parkeergarage|Auto's|Slagboom|Verdieping
Kelder|Trap|Voorraad|Spinnenweb
Zolder|Dozen|Dak|Stof
Badkamer|Douche|Tegels|Zingen
Garage|Olie|Rommel|Opgericht
Balkon|Buiten|Flat|Romeo
Iglo|Sneeuwblokken|Noordpool|Koepel
Boomhut|Takken|Geheim|Touwladder
Doolhof|Verdwalen|Heg|Minotaurus
Begraafplaats|Grafstenen|Bloemen|Stilte
Kermis|Suikerspin|Botsauto's|Muntjes
Casino|Gokken|Roulette|Klokloos
Snackbar|Kroket|Frituur|Nummertje
Ruimtestation|Astronauten|Zweven|Zonsopgangen`,
  'cat-cities': `
Amsterdam|Grachten|Hoofdstad|Paaltjes
Rotterdam|Haven|Erasmusbrug|Herbouwd
Den Haag|Regering|Koning|Vredespaleis
Utrecht|Domtoren|Midden|Werfkelders
Maastricht|Vrijthof|Limburg|Verdrag
Groningen|Martinitoren|Studenten|Gas
Eindhoven|Philips|Gloeilamp|Design
Volendam|Klederdracht|Paling|Zangers
Giethoorn|Bootjes|Bruggetjes|Venetië
Parijs|Stokbrood|Metro|Liefde
Londen|Dubbeldekker|Theems|Mist
Rome|Paus|Fontein|Zeven heuvels
Venetië|Gondel|Maskers|Zinken
Barcelona|Gaudí|Tapas|Onafgemaakt
Madrid|Stierenvechten|Siësta|Koninklijk
Berlijn|Muur|Currywurst|Beer
Praag|Karelsbrug|Bier|Golem
Wenen|Wals|Schnitzel|Mozart
Kopenhagen|Zeemeermin|Tivoli|Hygge
Athene|Akropolis|Filosofen|Uil
Istanbul|Bazaar|Bosporus|Twee werelddelen
Moskou|Kremlin|Rode Plein|Koepels
Brussel|Manneken Pis|Atomium|Europa
Antwerpen|Diamanten|Zoo|Afgehakt
Brugge|Kant|Kanalen|Middeleeuws
New York|Gele taxi|Manhattan|Slapeloos
Los Angeles|Hollywood|Palmbomen|Engelen
Las Vegas|Gokken|Woestijn|Trouwen
San Francisco|Golden Gate|Trammetjes|Goudkoorts
Washington|Witte Huis|President|Obelisk
Rio de Janeiro|Carnaval|Christusbeeld|Januari
Buenos Aires|Tango|Steak|Goede lucht
Dubai|Wolkenkrabbers|Luxe|Kunsteiland
Tokio|Sushi|Neonlicht|Kruispunt
Peking|Verboden Stad|Eend|Plein
Bangkok|Tuktuk|Tempels|Straateten
Sydney|Operahuis|Vuurwerk|Zeilen
Kaapstad|Tafelberg|Robbeneiland|Wijngaarden
Caïro|Piramides|Nijl|Getoeter
Marrakesh|Souk|Slangenbezweerder|Muntthee`,
  'cat-vehicles': `
Brandweerauto|Ladder|Sirene|Kazerne
Ambulance|Gewonde|Zwaailicht|Spoed
Politieauto|Agent|Achtervolging|Achterbank
Vuilniswagen|Afval|Container|Achterop
Tractor|Boer|Akker|Protest
Bus|Halte|Chauffeur|Knopje
Trein|Rails|Conducteur|Stiltecoupé
Tram|Bovenleiding|Stad|Tingelen
Metro|Ondergronds|Poortjes|Plattegrond
Vliegtuig|Piloot|Wolken|Tomatensap
Helikopter|Wieken|Dak|Lawaai
Onderzeeër|Periscoop|Diepzee|Geel
Zeilboot|Mast|Wind|Overstag
Roeiboot|Riemen|Meer|Achteruit
Veerboot|Overtocht|Auto's|Meeuwen
Cruiseschip|Vakantie|Buffet|IJsberg
Luchtballon|Mandje|Brander|Champagne
Raket|Lancering|Astronaut|Aftellen
Motor|Helm|Leren jas|Bochten
Scooter|Bezorger|Italië|Fietspad
Bakfiets|Kinderen|Regenhoes|Moeder
Tandem|Samen|Trappers|Achterste
Step|Afzetten|Stoeprand|Enkel
Driewieler|Peuter|Evenwicht|Bagagebak
Eenwieler|Circus|Zadel|Jongleren
Vrachtwagen|Chauffeur|Dode hoek|Snelweg
Caravan|Trekhaak|Frankrijk|File
Camper|Rondreizen|Bed|Vrijheid
Limousine|Beroemdheid|Lang|Loper
Taxi|Meter|Achterin|Kletsen
Racewagen|Circuit|Pitstop|Vlag
Botsauto|Kermis|Rubber|Vonken
Graafmachine|Kuil|Bouwplaats|Arm
Heftruck|Pallets|Magazijn|Piepen
Hijskraan|Haak|Bouwplaats|Hoogtevrees
Slee|Sneeuw|Heuvel|Husky's
Skelter|Trappen|Boerderij|Trekker
Koets|Paarden|Koning|Pompoen
Gondel|Venetië|Zingen|Skilift
Kano|Peddelen|Rivier|Omslaan
Waterfiets|Trappen|Zwaan|Verhuur
Tuktuk|Drie wielen|Thailand|Afdingen
Ufo|Buitenaards|Schotel|Graancirkel
Sneeuwschuiver|Winter|Wegen|Strooizout`,
  'cat-fantasy': `
Draak|Vuurspuwen|Schat|China
Eenhoorn|Sprookjespaard|Regenboog|Zeldzaam
Heks|Bezem|Wrat|Kookpot
Tovenaar|Staf|Baard|Leerling
Fee|Toverstafje|Vleugeltjes|Tanden
Kabouter|Puntmuts|Tuin|Klompen
Reus|Enorm|Bonenstaak|Voetstappen
Dwerg|Baard|Mijn|Zeven
Elf|Puntoren|Boogschutter|Onsterfelijk
Trol|Brug|Noorwegen|Zonlicht
Spook|Laken|Kettingen|Onzichtbaar
Vampier|Hoektanden|Doodskist|Spiegel
Weerwolf|Volle maan|Haar|Zilver
Zombie|Ondood|Hersenen|Traag
Mummie|Verband|Piramide|Vloek
Zeemeermin|Vissenstaart|Zingen|Schuim
Assepoester|Muiltje|Middernacht|Linzen
Sneeuwwitje|Spiegel|Appel|Jager
Doornroosje|Slapen|Spinnewiel|Eeuw
Roodkapje|Grootmoeder|Mandje|Vermomming
Rapunzel|Haar|Toren|Vlechten
Hans en Grietje|Snoephuisje|Oven|Broodkruimels
Klein Duimpje|Steentjes|Reuzenlaarzen|Jongste
De Gelaarsde Kat|Laarzen|Markies|List
Repelsteeltje|Naam|Stro|Kampvuur
De Kikkerkoning|Kus|Gouden bal|Belofte
Goudlokje|Beren|Pap|Precies goed
De Wolf en de Zeven Geitjes|Meel|Klok|Keitjes
Het Lelijke Eendje|Zwaan|Buitenbeentje|Denemarken
De Kleine Zeemeermin|Prins|Stem|Kopenhagen
Aladdin|Lamp|Tapijt|Wensen
Geest uit de fles|Drie wensen|Wrijven|Gevangen
Vliegend tapijt|Zweven|Perzisch|Franje
Toverdrank|Ketel|Brouwen|Gallië
Toverstaf|Spreuk|Zwaaien|Goochelaar
Kristallen bol|Toekomst|Waarzegster|Kermis
Schatkaart|Kruis|Piraat|Stappen
Piraat|Ooglapje|Papegaai|Rum
Ridder|Harnas|Toernooi|Jonkvrouw
Prinses|Kroontje|Kasteel|Erwt
Feniks|Vuur|Vogel|Wedergeboorte
Medusa|Slangenhaar|Versteend|Spiegelschild
Yeti|Himalaya|Voetafdruk|Harig
Monster van Loch Ness|Schotland|Meer|Wazig
Tijdmachine|Verleden|Uitvinder|Paradox
Robot|Mechanisch|Programmeren|Stofzuigen
Buitenaards wezen|Ruimteschip|Groen|Contact
Atlantis|Gezonken|Beschaving|Plato`,
  'cat-party': `
Verjaardag|Taart|Slingers|Ouder
Kerstmis|Boom|Cadeaus|Stal
Pasen|Eieren|Haas|Opstanding
Carnaval|Verkleden|Optocht|Prins
Koningsdag|Oranje|Vrijmarkt|Tompouce
Pakjesavond|Gedichten|Surprise|Bonzen
Oud en Nieuw|Vuurwerk|Aftellen|Voornemens
Halloween|Pompoen|Griezelen|Aanbellen
Valentijnsdag|Hartjes|Rozen|Anoniem
Moederdag|Ontbijt op bed|Mei|Knutselen
Sint-Maarten|Lampion|Zingen|Mantel
Bruiloft|Trouwjurk|Ringen|Rijst
Babyshower|Zwanger|Luiertaart|Raden
Slaapfeestje|Logeren|Kussengevecht|Doorwaken
Kinderfeestje|Ranja|Spelletjes|Zakje
Barbecue|Vlees|Houtskool|Schort
Picknick|Kleed|Gras|Mieren
Vuurwerk|Knallen|Lont|Hond
Slingers|Versiering|Plafond|Papier
Confetti|Snippers|Gooien|Stofzuiger
Cadeau|Uitpakken|Strik|Bonnetje
Piñata|Snoep|Stok|Blinddoek
Kerstboom|Ballen|Naalden|Piek
Adventskalender|Vakjes|December|Ongeduld
Surprise|Knutselen|Lootje|Verstoppen
Gourmetten|Pannetjes|Kerst|Geurtje
Vakantie|Vrij|Reizen|Heimwee
Zonnebrand|Smeren|Factor|Kokosgeur
Zandkasteel|Emmertje|Gracht|Vergaan
Strandstoel|Zonnen|Inklappen|Windscherm
Zwemband|Drijven|Opblazen|Reddingsboei
Snorkel|Duikbril|Vissen|Pijp
Souvenir|Herinnering|Winkeltje|Koelkastmagneet
Ansichtkaart|Postzegel|Groeten|Vroeger
Jetlag|Tijdverschil|Vermoeid|Oosten
Wintersport|Skipas|Alpen|Gipsbeen
Speurtocht|Aanwijzingen|Bos|Kompas
Spooktocht|Schrikken|Donker|Zaklamp
Polonaise|Achter elkaar|Schouders|Bruiloft
Schoolreisje|Bus|Lunchpakket|Begeleiders
Musical groep acht|Afscheid|Toneel|Tranen
Stoelendans|Muziek stopt|Kring|Tekort
Toost|Glazen|Proost|Toespraak`,
  'cat-toys': `
Lego|Blokjes|Bouwen|Blote voet
Playmobil|Poppetjes|Klikhaar|Duitsland
Monopoly|Straten|Hotels|Ruzie
Mens erger je niet|Pionnen|Zes|Terug
Ganzenbord|Vogel|Put|Drieënzestig
Scrabble|Letters|Woorden|Zuidoost
Stratego|Leger|Vlag|Bom
Memory|Plaatjes|Omdraaien|Geheugen
Kwartet|Vier|Kaarten|Heb jij
Pesten|Kaartspel|Pakken|Joker
Uno|Kleuren|Laatste kaart|Omdraaien
Rummikub|Cijfers|Rijtjes|Rekje
Dammen|Schijven|Slaan|Zwart-wit
Vier op een rij|Muntjes|Diagonaal|Laten vallen
Boter-kaas-en-eieren|Kruisje|Drie|Gelijkspel
Galgje|Raden|Poppetje|Klinkers
Kolonisten van Catan|Dorpen|Grondstoffen|Rover
Risk|Wereldkaart|Legers|Verovering
Twister|Stippen|Verstrengeld|Lenig
Jenga|Toren|Blokjes|Zenuwachtig
Domino|Stenen|Omvallen|Kettingreactie
Verstoppertje|Zoeken|Tellen|Buut
Tikkertje|Rennen|Schoolplein|Besmet
Hinkelen|Stoepkrijt|Eén been|Vakken
Touwtjespringen|Zwaaien|Rijmpje|Bokser
Knikkers|Glas|Rollen|Potje
Trefbal|Gooien|Gymzaal|Af
Blikspuit|Blikje|Buiten|Bevrijden
Sjoelen|Schijven|Houten bak|Poortjes
Tafelvoetbal|Stangen|Café|Tollen
Jojo|Touwtje|Op en neer|Vinger
Vlieger|Wind|Touw|Staart
Diabolo|Stokken|Gooien|Zandloper
Tol|Draaien|Duizelig|Zwaartepunt
Rubiks kubus|Kleurvlakken|Draaien|Algoritme
Knuffelbeer|Zacht|Slapen|Roosevelt
Poppenhuis|Mini|Meubeltjes|Gluren
Houten treinbaan|Rails|Magneetjes|Tapijt
Waterpistool|Nat|Zomer|Overgave
Bellenblaas|Zeep|Zweven|Knappen
Springkasteel|Lucht|Schoenen uit|Feestje
Glijbaan|Omlaag|Trapje|Broekzitvlak
Schommel|Heen en weer|Kettingen|Boom
Wip|Samen|Balans|Balk
Zandbak|Vormpjes|Schepje|Kattenbak
Klei|Boetseren|Vormen|Uitgedroogd
Strijkkralen|Gaatjes|Strijkijzer|Patroon
Bordspel|Pionnen|Regels|Regenachtig
Minecraft|Blokken|Creeper|Overleven
Fortnite|Dansjes|Storm|Laatste
Roblox|Online|Zelf maken|Blokkerig
Mario Kart|Racen|Bananenschil|Schildpad
Pac-Man|Spookjes|Bolletjes|Taartpunt
Tetris|Vallende blokken|Rijen|Rusland`,
  'cat-body': `
Neus|Ruiken|Snot|Verkouden
Oor|Horen|Bel|Schelp
Oog|Kijken|Wimpers|Appel
Mond|Praten|Lippen|Brievenbus
Tong|Proeven|Likken|Spier
Tand|Poetsen|Wortel|Kussen
Haar|Kam|Krullen|Soep
Wenkbrauw|Gezicht|Fronsen|Verbazing
Kin|Baardje|Onderste|Opgeheven
Nek|Hoofd|Kussen|Uitsteken
Schouder|Tas dragen|Ophalen|Epaulet
Elleboog|Buigen|Mouw|Kriebelbot
Hand|Vingers|Zwaaien|Waarzegster
Duim|Omhoog|Zuigen|Liften
Pink|Kleinste|Vinger|Theekopje
Navel|Buik|Pluisjes|Sinaasappel
Knie|Schaafwond|Been|Aanzoek
Enkel|Verzwikken|Sok|Sieraad
Teen|Voet|Stoten|Onder water
Hiel|Achterkant|Blaar|Achilles
Hart|Kloppen|Liefde|Pomp
Hersenen|Denken|Schedel|Walnoot
Longen|Ademen|Ribben|Blaasbalg
Maag|Eten|Knorren|Zuur
Skelet|Botten|Biologielokaal|Kast
Bloed|Wondje|Aderen|Blauw
Spier|Sterk|Sportschool|Verzuurd
Snor|Bovenlip|November|Melk
Baard|Scheren|Hipster|Grijs
Sproeten|Stipjes|Zomer|Neus
T-shirt|Korte mouwen|Katoen|Opdruk
Spijkerbroek|Denim|Gaten|Goudzoekers
Rok|Zwieren|Schotland|Plooien
Jurk|Feest|Rits|Prinses
Trui|Wol|Breien|Foute kerst
Capuchon|Hoofd|Trui|Vermomd
Regenjas|Druppels|Geel|Plastic
Winterjas|Dik|Kapstok|Dons
Sjaal|Omwikkelen|Winter|Supporter
Muts|Oren|Bolletje|Statisch
Pet|Klep|Honkbal|Achterstevoren
Wanten|Vingers|Sneeuwpop|Koordje
Sokken|Voeten|Wasmachine|Kwijt
Panty|Benen|Ladder|Bankrover
Pyjama|Slapen|Zondag|Streepjes
Badjas|Douche|Zacht|Miljonair
Zwembroek|Zwembad|Koordje|Binnenzak
Bikini|Twee delen|Strand|Atol
Sneakers|Veters|Verzamelen|Sluipen
Klompen|Hout|Boer|Toeristen
Regenlaarzen|Plassen|Stampen|Kikkers
Pantoffels|Thuis|Warm|Opa
Slippers|Zomer|Klapperen|Teenbandje
Hoge hakken|Dames|Wiebelen|Klikklak
Stropdas|Knoop|Kantoor|Vaderdag
Strik|Lussen|Ober|Cadeau
Bretels|Broek ophouden|Schouders|Clown
Ketting|Hals|Parels|Schakels
Oorbellen|Gaatjes|Sieraad|Piraat
Ring|Vinger|Verloving|Saturnus
Tatoeage|Naald|Inkt|Spijt`,
  'cat-animals': `
Lieveheersbeestje|Stippen|Geluk|Bladluis
Slak|Slijm|Huisje|Voelsprieten
Regenworm|Grond|Kronkelen|Vogelontbijt
Mug|Jeuk|Zoemen|Slaapkamer
Wesp|Angel|Terras|Limonade
Vlo|Hondenvacht|Jeuk|Circus
Goudvis|Kom|Oranje|Geheugen
Cavia|Knaagdier|Hooi|Proefpersoon
Pony|Manege|Kleintje|Kapsel
Teckel|Worst|Hondenras|Korte pootjes
Poedel|Krullen|Hond|Kapper
Dalmatiër|Honderdeen|Zwart-wit|Brandweer
Puppy|Schattig|Kauwen|Training
Kuiken|Pluizig|Ei|Pasen
Lammetje|Lente|Dartelen|Onschuld
Kalf|Koe|Stal|Kniekuil
Luiaard|Hangen|Traag|Zondag
Miereneter|Tong|Insecten|Stofzuiger
Vogelbekdier|Snavel|Eieren|Raadselachtig
Axolotl|Glimlach|Mexico|Aangroeien
Orka|Killer|Zwart-wit|Dolfijnenfamilie
Kogelvis|Opblazen|Stekels|Giftig
Zee-egel|Prikken|Bodem|Sashimi
Tyrannosaurus rex|Dinosaurus|Korte armpjes|Uitgestorven
Mammoet|Slagtanden|IJstijd|Bevroren`,
  'cat-food': `
Kroket|Automaat|Ragout|Muur
Frikandel|Snackbar|Speciaal|Geheimzinnig
Kaassoufflé|Gesmolten|Frituur|Vegetarisch
Kapsalon|Friet|Shoarma|Haren
Tosti|Ham|Ijzer|Kantine
Pannenkoekenstroop|Plakkerig|Schenken|Suikerbiet
Tompouce|Roze glazuur|Koningsdag|Onhandig
Bossche bol|Slagroom|Brabant|Mond open
Appelmoes|Kinderen|Potje|Gestampt
Frikandelbroodje|Bladerdeeg|Supermarkt|Schoolpauze
Saucijzenbroodje|Bladerdeeg|Kruimels|Bakker
Krentenbol|Rozijnen|Broodtrommel|Rond
Beschuit|Muisjes|Geboorte|Rol
Ontbijtkoek|Plak|Kruiden|Happen
Muesli|Schaaltje|Ontbijt|Zwitserland
Pap|Havermout|Ontbijt|Beren
Omelet|Koekenpan|Kloppen|Vouwen
Spinazie|Popeye|IJzer|Slinken
Spruitjes|Bolletjes|Kinderen|Kerstdiner
Bloemkool|Witte groente|Roosjes|Hersenen
Wortel|Oranje|Konijn|Sneeuwpop
Asperges|Stengels|Limburg|Goud
Maïs|Kolf|Korrels|Doolhof
Champignon|Paddenstoel|Bakken|Bescheiden
Radijs|Roze bolletje|Moestuin|Pittig
Augurk|Potje|Hamburger|Zwanger
Olijf|Pit|Tapas|Vredestak
Dropveter|Snoep|Schoen|Zwart
Winegum|Snoepje|Kauwen|Alcoholvrij
Lolly|Stokje|Likken|Dokter
Zuurstok|Kermis|Strepen|Kerstboom
Suikerspin|Kermis|Wolk|Verdwijnt
Marshmallow|Kampvuur|Sponzig|Geduldtest
Waterijsje|Raket|Zomer|Vlekken
Slagroom|Spuitbus|Taart|Snor
Jam|Boterham|Potje|File
Fondue|Kaas|Prikkers|Gezellig
Raclette|Smelten|Aardappels|Zwitserland`,
  'cat-objects': `
Stofzuiger|Slurf|Slang|Huisdierenschrik
Wasmachine|Trommel|Centrifuge|Sokkendief
Vaatwasser|Borden|Tablet|Discussie
Strijkijzer|Kreukels|Stoom|Plank
Koekenpan|Bakken|Steel|Rapunzel
Theepot|Tuit|Schenken|Porselein
Rietje|Slurpen|Glas|Verbod
Flesopener|Dop|Bier|Sleutelhanger
Blikopener|Conserven|Draaien|Lade
Keukenrol|Knoeien|Velletjes|Karton
Toiletpapier|Wc|Hamsteren|Rol
Wc-borstel|Schrobben|Hoekje|Vies
Zeep|Handen wassen|Glibberig|Opera
Shampoo|Schuim|Prikken|Fles
Badeend|Kwek|Drijven|Programmeur
Handdoek|Afdrogen|Strand|Ligbed
Pincet|Splinter|Wenkbrauw|Precisie
Nagelknipper|Tenen|Klik|Halvemaantjes
Wasknijper|Lijn|Klemmen|Neus
Kapstok|Jassen|Gang|Smoes
Deurbel|Ding-dong|Bezoek|Belletje trekken
Brievenbus|Post|Klep|Rood
Verkeerslicht|Oranje|Kruispunt|Wachten
Verkeersbord|Driehoek|Regels|Rijexamen
Fietspomp|Banden|Lucht|Lenen
Fietsbel|Rinkelen|Stuur|Aan de kant
Naald en draad|Knoop|Borduren|Hooiberg
Plakband|Rol|Inpakken|Beginnetje
Punaise|Prikbord|Scherp|Stoel
Rekenmachine|Sommen|Wiskunde|Ondersteboven
Agenda|Afspraken|Schooltas|Druk
Envelop|Brief|Likken|Venster
Postzegel|Hoekje|Verzamelen|Koningshoofd
Drone|Vliegen|Propellers|Buren
Vogelverschrikker|Akker|Stro|Kraaien
Tuinkabouter|Beeldje|Gazon|Gestolen
Tuinslang|Sproeien|Rol|Knik
Grasmaaier|Gazon|Zaterdag|Robot
Barbecuetang|Vlees|Grijpen|Klikken
Parachute|Springen|Touwtje|Vertrouwen`,
  'cat-jobs': `
Juf|Klas|Krijtje|Appel
Conducteur|Trein|Kaartjes|Fluitje
Koning|Kroon|Troon|Schaakbord
Paus|Vaticaan|Wit|Rook
Spion|Geheim|Vermomming|Krant
Inbreker|Stelen|Koevoet|Bivakmuts
Badmeester|Zwembad|Fluitje|Badslippers
Pizzabezorger|Scooter|Doos|Dertig minuten
Pakketbezorger|Aanbellen|Busje|Buren
Schoorsteenveger|Roet|Borstel|Geluk
Schaapherder|Kudde|Hei|Staf
Stratenmaker|Stenen|Knielen|Patroon
Dakdekker|Pannen|Hoogte|Uitzicht
Poppenspeler|Handen|Theater|Touwtjes
Waarzegger|Toekomst|Kaarten|Vaag
Vlogger|Camera|Kanaal|Zelfpraat
Stuntman|Vallen|Film|Dubbelganger
Buikspreker|Pop|Lippen|Tweestemmig
Verloskundige|Baby|Persen|Nachtdienst
Tolwachter|Slagboom|Betalen|Hokje
IJscoman|Hoorntje|Belletje|Zomerwerk`,
  'cat-sports': `
Penalty|Elf meter|Keeper|Zenuwen
Doelman|Handschoenen|Vangen|Eenzaam
Rode kaart|Scheidsrechter|Wegsturen|Borstzak
Buitenspel|Vlag|Voetbal|Uitleggen
Avondvierdaagse|Wandelen|Medaille|Liedjes
Elfstedentocht|Friesland|Bevroren|Stempelkaart
Tour de France|Gele trui|Juli|Bergetappe
Olympische Spelen|Ringen|Vuur|Vier jaar
Minigolf|Hindernissen|Balletje|Camping
Yoga|Matje|Houdingen|Boom
Sit-ups|Buikspieren|Oprichten|Goede voornemens
Opdrukken|Armen|Leger|Trillen
Salto|Omkeren|Lucht|Misselijk
Handstand|Ondersteboven|Muur|Bloed
Koprol|Duikelen|Mat|Kleuter
Zwemdiploma|A B C|Kleren aan|Doorzwemgat
Schaatsbaan|Rondjes|Koek-en-zopie|Rekje`,
  'cat-nature': `
Paardenbloem|Pluisjes|Blazen|Onkruid
Zonnebloem|Pitten|Hoog|Schilderij
Tulp|Bollenveld|Holland|Speculatie
Roos|Doornen|Liefde|Songfestival
Madeliefje|Kransje|Grasveld|Bescheiden
Cactus|Prikken|Vensterbank|Knuffelverbod
Brandnetel|Jeuk|Soep|Korte broek
Klavertje vier|Geluk|Zoeken|Mutatie
Paddenstoel|Stippen|Herfst|Kabouter
Eikel|Boom|Varken|Scheldwoord
Kastanje|Herfst|Poppetjes|Vuurtje
Dennenappel|Naaldboom|Schubben|Kerststukje
Palmboom|Kokosnoot|Strand|Hangmat
Wilg|Treuren|Waterkant|Kikkerconcert
Bonsai|Miniatuur|Snoeien|Geduld
Schelp|Rapen|Oor|Parelhuis
Modder|Vies|Laarzen|Varkensgeluk
Regenplas|Stampen|Spiegelen|Verdampt
Sneeuwpop|Wortel|Bezem|Dooi
Schaduw|Zon|Volgen|Donkere kant
Echo|Herhalen|Bergen|Laatste woord
Wolk|Lucht|Schaap|Dromen
Drijfzand|Wegzakken|Paniek|Film
Oase|Palmen|Kamelen|Britpop`,
  'cat-music': `
Triangel|Driehoek|Ting|Achterin
Blokfluit|Basisschool|Gaatjes|Oordoppen
Ukelele|Hawaii|Vier snaren|Klein broertje
Orgel|Pijpen|Kerk|Pedalen
Mondharmonica|Blazen|Broekzak|Gevangenis
Draaiorgel|Straat|Centenbakje|Boek
Panfluit|Peru|Rietjes|Winkelstraat
Slaapliedje|Wiegje|Zachtjes|Schaapjes
Volkslied|Wilhelmus|Voetbalinterland|Hand op hart
Kerstliedje|Jingle Bells|December|Sneeuwklokjes
Lang zal ze leven|Jarig|Gloria|Stoel
Oorwurm|Hoofd|Irritant|Herhaling
Kinderen voor Kinderen|Koor|Omroep|Gympen
ABBA|Zweden|Waterloo|Vier
The Beatles|Liverpool|Zebrapad|Kevers
Michael Jackson|Moonwalk|Handschoen|Neverland
Elvis Presley|Rock-'n-roll|Heupen|Vetkuif
Taylor Swift|Vriendschapsbandjes|Tijdperken|Exen
André Hazes|Bloed zweet tranen|Bier|Hoed
Mozart|Wonderkind|Oostenrijk|Pruik
Beethoven|Doof|Symfonie|Sint-bernard`,
}

export const words202612 = Object.entries(lists).flatMap(([categoryId, text]) =>
  text.trim().split('\n').map((line) => {
    const [word, hintEasy, hintMedium, hintHard] = line.split('|')
    return { categoryId, word, hintEasy, hintMedium, hintHard }
  })
)

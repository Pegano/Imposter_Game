// Nieuwe makkelijke hints voor bestaande woorden waarvan de oude hint te vaak voorkwam
// ("Klein", "Rood", "Water"...). Per regel: Woord|nieuwe makkelijke hint
const lists: Record<string, string> = {
  'cat-animals': `
Dolfijn|Flipper
Konijn|Hok
Vos|Pluimstaart
Krokodil|Handtas
Luipaard|Roofkat
Otter|Drijven
Nijlpaard|Dikhuid
Arend|Roofvogel
Baviaan|Billen
Capibara|Reuzencavia
Condor|Aasgier
Fennek|Woestijnvos
Garnaal|Pellen
Grizzlybeer|Klauwen
Jaguar|Automerk
Kraai|Krassen
Krekel|Tsjirpen
Leguaan|Reptiel
Mangoest|Slangendoder
Merel|Zwarte vogel
Mier|Hoop
Orang-oetan|Mensaap
Panter|Roze
Poema|Bergleeuw
Raaf|Onheil
Rat|Riool
Salamander|Vijver
Schorpioen|Sterrenbeeld
Sprinkhaan|Insect
Vleermuis|Ondersteboven
Wombat|Buideldier
Zilverreiger|Lange poten
Vuurvlieg|Lampje
IJsbeer|Noordpool
Kalkoen|Thanksgiving
Nachtegaal|Gezang
Sneeuwpanter|Bergkat
Kameleon|Verkleuren
Mantarog|Platte vis
Mandril|Bonte aap
Sneeuwuil|Hedwig
Snoek|Roofvis
Zwaan|Lange hals
Ara|Papegaai
Damhert|Hertenkamp
Haas|Pasen
Poolvos|Sneeuwvacht
Ocelot|Wilde kat
Hermelijn|Koningsmantel
Springbok|Antilope
Koningspython|Wurgslang
Ratelslang|Rammelen
Mamba|Gifslang
IJsvogel|Duikvogel
Eland|IKEA-bord
Kolibri|Nectar
Schildluis|Kamerplant`,
  'cat-jobs': `
Bakker|Deeg
Tandarts|Gaatje
Musicus|Orkest
Accountant|Boekhouding
Dj|Draaitafel
Taxichauffeur|Klanten
Zwemleraar|Diploma
Muzikant|Band
Gitarist|Solo
Zanger|Hits
Grafisch ontwerper|Logo
Marinier|Korps
Econoom|Inflatie
Bankier|Lening
Vrachtwagenchauffeur|Truck
Buschauffeur|Haltes
Kapitein|Roer
Matroos|Dek
Belastingadviseur|Aangifte
Barista|Cappuccino
Archeoloog|Opgraving
Acrobaat|Circus
Oceanograaf|Zeebodem
Slager|Gehakt
Bankbediende|Loket`,
  'cat-music': `
Gitaar|Kampvuur
Harp|Engeltjes
Xylofoon|Stokjes
Tuba|Blaasinstrument
Rock|Drums
Opera|Dikke dame
Lied|Radio
Album|Cd
Microfoon|Podium
Speaker|Box
Ritme|Maat
Melodie|Deuntje
Festival|Modder
Zanger|Artiest
Partituur|Muziekblad
Karaoke|Meezingen
Disco|Glitterbol
Drum and bass|Rave
Metal|Lang haar
Country|Cowboyhoed
Latin|Zuid-Amerika
Salsa|Dansles
Bachata|Danspaar
Riff|Loopje
Acapella|Zonder instrumenten
Metronoom|Heen en weer
Toonladder|Do-re-mi
Eurodance|Jaren negentig
Muziekbox|Jukebox
iPod|Apple`,
  'cat-nature': `
Waterval|Niagara
Regenboog|Pot goud
Woestijn|Kameel
Jungle|Lianen
Gletsjers|Alpen
Sneeuw|Vlokken
Tsunami|Vloedgolf
Maan|Krater
Zon|Zomer
Sterren|Fonkelen
Oceaan|Atlantisch
Meer|Zwemplas
Weiland|Schapen
Strand|Schelpen
Rots|Klimmen
Grot|Vleermuizen
Savanne|Leeuwen
Regenwoud|Tropen
Eiland|Texel
Aurora|Noorderlicht
Meteoriet|Inslag
Stormbui|Paraplu
Hitte|Zweten
Hagel|Balletjes
Vloed|Overstroming
Luchtspiegeling|Fata morgana
Mars|Planeet
Jupiter|Grootste planeet
Zwart gat|Opslokken
Ster|Hemel
Getijden|Eb
Moesson|Stortregen
Sneeuwstorm|Code rood
IJspegel|Dakgoot
Rijp|Bevroren gras
Vorst|Krabben
Zomer|Zwembad
Winter|Schaatsen
Zandstorm|Sahara
IJsberg|Titanic
Noordpool|IJsbeer
Zuidpool|Pinguïns
Prairie|Bizons
Veen|Turf
Heide|Schaapskudde
Duinen|Helmgras
Warmwaterbron|Badderen
Kalksteen|Krijt
Obsidiaan|Vulkaanglas
Zeewier|Sushi
Plankton|Walvisvoer
Koraal|Rif
Zwavel|Rotte eieren
Aardolie|Benzine
Kool|Barbecue
Toendra|Rendieren
Poolster|Kompas
Zonsverduistering|Eclipsbrilletje
Bron|Mineraalwater
Waterput|Emmer
Beek|Stroompje
Waterrad|Molen
Lawine|Skiërs
Bosbranden|Blusvliegtuig`,
  'cat-sports': `
Zwemmen|Badpak
Schaatsen|Bevroren
Wielrennen|Racefiets
Skiën|Latten
Roeien|Acht
Surfen|Hawaii
Snowboarden|Berg
Kanoën|Bootje
Freerunning|Daken
BMX|Crossen
Hordenlopen|Hekjes
Verspringen|Aanloop
Rafting|Rubberboot
Kunstschaatsen|Pirouette
Shorttrack|Inhalen
Curling|Bezempjes
Karten|Racebaan
Jetskiën|Waterscooter
Pickleball|Racket
Baanwielrennen|Rondjes
Beachsoccer|Blote voeten
Beachvolleybal|Bikini
Kajakken|Peddelen
Aquajoggen|Zwembad`,
  'cat-countries': `
Zwitserland|Zakmes
Indonesië|Bali
Colombia|Shakira
Kroatië|Kustvakantie
Mongolië|Ruiters
Madagaskar|Lemuren
Angola|Luanda
Saoedi-Arabië|Oliesjeik
Jordanië|Rotsstad
Costa Rica|Luiaards
Venezuela|Caracas
Suriname|Roti
Tunesië|All-inclusive
Papua-Nieuw-Guinea|Oerwoud
Luxemburg|Tanken
Andorra|Pyreneeën
Monaco|Jachten
Malta|Valletta
Cyprus|Nicosia
Mauritius|Huwelijksreis
Seychellen|Bountystrand`,
  'cat-objects': `
Paraplu|Openklappen
Tandenborstel|Poetsen
Lamp|Schakelaar
Koelkast|Melk
Gitaar|Tokkelen
Zaklamp|Kamperen
Emmer|Sop
Kurk|Champagne
Portemonnaie|Kleingeld
Kurketrekker|Spiraal
Koptelefoon|Muziek
Oortjes|Bluetooth
Magnetron|Opwarmen
Broodrooster|Omhoogspringen
Koffiezetapparaat|Filter
Lippenstift|Make-up
Viltstift|Dopje
Markeerstift|Fluorescerend
Gieter|Tuin
Schep|Kuil
Schroef|Moer
Schroevendraaier|Gereedschap
Kruiwagen|Duwen
Lucifers|Afstrijken
Brandblussers|Blussen
Rolstoel|Zitten
Kettingslot|Fietsendief
Slaapzak|Tent
Kampvuur|Marshmallows
Palet|Verf
Zandloper|Omkeren
Microfoon|Zanger
Luidspreker|Speaker
Deken|Bed
Skateboard|Halfpipe
Surfplank|Golven
Hoelahoep|Heupen`,
  'cat-food': `
Chocolade|Reep
IJs|Hoorntje
Banaan|Schil
Tomaat|Pizza
Sushi|Zeewier
Soep|Kom
Aardbei|Slagroom
Druif|Rozijn
Citroen|Zuur gezicht
Koekje|Theepauze
Yoghurt|Toetje
Worst|Unox
Meloen|Ham
Komkommer|Plakjes
Broccoli|Boompjes
Paprika|Snijden
Knoflook|Teentje
Appel|Klokhuis
Peer|Fruitschaal
Mango|Lassi
Ananas|Kroontje
Kiwi|Uitlepelen
Watermeloen|Partjes
Baguette|Stokbrood
Nasi|Indonesisch
Döner|Spies
Shawarma|Knoflooksaus
Paella|Zeevruchten
Baklava|Turks
Tofu|Vleesvervanger
Naan|Curry
Muffin|Bakvormpje
Cupcake|Glazuur
Macaron|Amandelkoekje
Poffertjes|Poedersuiker
Erwtensoep|Rookworst
Boerenkool|Stamppot
Pepernoten|Strooien
Hagelslag|Boterham
Vla|Vanille
Chocolademelk|Marshmallow
Bouillon|Aftreksel
Avocado|Guacamole
Blauwe bes|Smurfenkleur
Framboos|Struikje
Braam|Wilde vrucht
Pruim|Pitvrucht
Kers|Taart
Granaatappel|Pitjes
Vijg|Mediterraan
Pistache|Ijssmaak
Gember|Thee
Kurkuma|Specerij
Kaneel|Appeltaart
Vanille|Stokje
Peper|Niezen
Azijn|Schoonmaken
Mosterd|Bitterbal
Ketchup|Knijpfles
Mayonaise|Friet
Sojasaus|Sushi
Sriracha|Pepersaus
Pesto|Pasta
Limonade|Siroop
Matcha|Theesoort
Chili con carne|Kidneybonen`,
}

export const hintUpdates = Object.entries(lists).flatMap(([categoryId, text]) =>
  text.trim().split('\n').map((line) => {
    const [word, hintEasy] = line.split('|')
    return { categoryId, word, hintEasy }
  })
)

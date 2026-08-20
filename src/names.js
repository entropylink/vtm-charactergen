/*
 * names.js -- culturally grouped name pools for the generator. Each region
 * carries female/male first names + family names so the generator can pair
 * them coherently (with an occasional deliberate cross-cultural mix).
 * 1000+ names per flat list overall; ASCII-romanized for clean PDF encoding.
 * Browser global VTMNames + CommonJS export. Flat lists are deduped at load.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VTMNames = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function uniq(arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) { if (!seen[arr[i]]) { seen[arr[i]] = 1; out.push(arr[i]); } }
    return out;
  }

  var REGIONS = {
    anglo: {
      f: [
        "Olivia","Emma","Ava","Charlotte","Sophia","Amelia","Isabella","Mia","Evelyn","Harper","Abigail","Luna",
        "Ella","Elizabeth","Emily","Avery","Scarlett","Eleanor","Madison","Layla","Penelope","Aria","Chloe","Grace",
        "Ellie","Nora","Hazel","Zoey","Riley","Victoria","Lily","Aurora","Violet","Nova","Hannah","Zoe","Stella",
        "Everly","Isla","Leah","Lillian","Addison","Willow","Lucy","Paisley","Natalie","Naomi","Brooklyn","Aubrey",
        "Claire","Ivy","Kinsley","Audrey","Maya","Genesis","Skylar","Bella","Madelyn","Savannah","Anna","Delilah",
        "Serenity","Caroline","Kennedy","Ruby","Sophie","Alice","Sadie","Allison","Hailey","Autumn","Nevaeh",
        "Quinn","Josephine","Sarah","Cora","Emery","Samantha","Piper","Leilani","Eva","Everleigh","Madeline",
        "Lydia","Jade","Peyton","Brielle","Adeline","Jessica","Charity","Faith","Hope","Harmony","Melody","Trinity",
        "Summer","Winter","Raven","Daisy","Rose","Poppy","Holly","Heather","Pearl","Opal","Clara","Clarissa",
        "Beatrice","Bernadette","Molly","Megan","Morgan","Paige","Brooke","Shelby","Sierra","Dakota","Cheyenne",
        "Aspen","Juniper","Meadow","Wren","Lark","Vivian","Tiffany","Ashley","Brittany","Courtney","Whitney",
        "Lindsay","Kelsey","Mackenzie","Kayla","Kaylee","Hayley","Jenna","Amber","Crystal","Diamond","Destiny",
        "Felicity","Gracie","Georgia","Virginia","Montana","Sydney","Eden","Ember","Sage","Blair","Saoirse","Niamh",
        "Aoife","Siobhan","Maeve","Orla","Ciara","Sinead","Aisling","Grainne","Roisin","Clodagh","Eimear","Fiona",
        "Moira","Deirdre","Brigid","Una","Caitriona","Eilis","Isobel","Mairead","Shona","Ailsa","Iona","Skye",
        "Elspeth","Morag","Kirsty","Erin","Rhiannon","Seren","Carys","Eira","Ffion","Nia","Angharad","Bronwen",
        "Cerys","Gwen","Gwyneth","Bethan","Lowri","Catrin","Enid",
      ],
      m: [
        "Liam","Noah","Oliver","Elijah","William","James","Benjamin","Lucas","Henry","Alexander","Mason","Michael",
        "Ethan","Daniel","Jacob","Logan","Jackson","Levi","Sebastian","Mateo","Jack","Owen","Theodore","Aiden",
        "Samuel","Joseph","John","David","Wyatt","Matthew","Luke","Asher","Carter","Julian","Grayson","Leo",
        "Jayden","Gabriel","Isaac","Lincoln","Anthony","Hudson","Dylan","Ezra","Thomas","Charles","Christopher",
        "Jaxon","Maverick","Josiah","Isaiah","Andrew","Elias","Joshua","Nathan","Caleb","Ryan","Adrian","Miles",
        "Eli","Nolan","Christian","Aaron","Cameron","Ezekiel","Colton","Luca","Landon","Hunter","Jonathan",
        "Santiago","Axel","Easton","Cooper","Jeremiah","Angel","Roman","Connor","Jameson","Robert","Greyson",
        "Jordan","Ian","Carson","Jaxson","Leonardo","Nicholas","Dominic","Austin","Everett","Brooks","Xavier","Kai",
        "Jose","Parker","Adam","Jace","Wesley","Kayden","Silas","Arthur","Edward","George","Harold","Walter",
        "Albert","Frederick","Ernest","Eugene","Ralph","Roy","Louis","Philip","Stanley","Vernon","Wallace","Warren",
        "Chester","Clifford","Clyde","Dale","Darrell","Dean","Dennis","Donald","Earl","Floyd","Francis","Frank",
        "Franklin","Gary","Gene","Gerald","Gilbert","Glenn","Gordon","Harry","Herbert","Herman","Howard","Hugh",
        "Jerome","Jerry","Keith","Kenneth","Kirk","Larry","Lawrence","Leon","Leonard","Leroy","Lester","Lloyd",
        "Marshall","Marvin","Melvin","Milton","Morris","Neil","Norman","Oscar","Otis","Perry","Ray","Raymond","Rex",
        "Richard","Rodney","Roger","Ronald","Ross","Russell","Sam","Scott","Sidney","Stephen","Steven","Ted",
        "Terry","Timothy","Todd","Tony","Tyler","Vincent","Victor","Wade","Wayne","Willis","Zachary","Blake",
        "Brandon","Brett","Bruce","Bryan","Chad","Chase","Cody","Craig","Derek","Devin","Drew","Dustin","Evan",
        "Garrett","Grant","Jared","Jesse","Joel","Kevin","Kyle","Lance","Mark","Nathaniel","Patrick","Paul","Peter",
        "Seth","Shane","Spencer","Travis","Trent","Trevor","Troy","Vance","Wendell","Aidan","Cormac","Declan",
        "Eamon","Fergus","Fionn","Lorcan","Niall","Oisin","Padraig","Ronan","Seamus","Sean","Tadhg","Cian",
        "Cillian","Colm","Conor","Darragh","Donal","Eoin","Fiachra","Malachy","Odhran","Ruairi","Alasdair","Angus",
        "Callum","Duncan","Ewan","Fraser","Gregor","Hamish","Lachlan","Murdo","Ramsay","Struan","Bryn","Gareth",
        "Geraint","Gethin","Idris","Owain","Rhys","Emrys",
      ],
      l: [
        "Elsher","Solace","Levine","Thatcher","Raven","Bardot","St. James","Hansley","Cromwell","Ashley","Monroe",
        "West","Langley","Daughtler","Madison","Marley","Ellis","Hope","Cassidy","Lopez","Jenkins","Poverly",
        "McKenna","Gonzales","Keller","Collymore","Stoll","Verlice","Adler","Huxley","Ledger","Hayes","Ford",
        "Finnegan","Beckett","Gatlin","Pierce","Zimmerman","Dawson","Wilson","Adair","Gray","Curran","Crassus",
        "Anderson","Adams","Carter","Hendrix","Lennon","Gasper","Barlowe","Caddel","Hart","Katz","Laurier","Madden",
        "Elrod","Whitlock","Ashford","Amos","Fleet","Moses","Singh","Remington","Sharpe","Beam","Spade","Driscoll",
        "Undergrove","Finch","Crawford","Cyprus","Dagon","Lightfoot","Mintz","Ashbluff","Marblemaw","Bozzelli",
        "Fellowes","Windward","Yarrow","Yearwood","Wixx","Humblecut","Dustfinger","Biddercombe","Kicklighter",
        "Vespertine","October","Gannon","Truthbelly","Woodgrip","Gorestriker","Caskcut","Oatrun","Sagespark",
        "Strongblossom","Hydrafist","Snakeleaf","Reid","Smith","Johnson","Williams","Brown","Jones","Miller",
        "Davis","Taylor","Moore","White","Hall","Allen","Young","King","Wright","Hill","Green","Baker","Nelson",
        "Mitchell","Roberts","Campbell","Phillips","Evans","Turner","Collins","Edwards","Stewart","Morris","Murphy",
        "Cook","Rogers","Morgan","Bell","Bailey","Cooper","Richardson","Cox","Howard","Ward","James","Watson",
        "Russell","Mason","Hughes","Price","Myers","Long","Foster","Sanders","Barnes","Ross","Henderson","Coleman",
        "Perry","Powell","Patterson","Simmons","Butler","Fisher","Reynolds","Fleming","Graham","Sutherland",
        "Wallace","Boyd","Burns","Cameron","Douglas","Ferguson","Fraser","Grant","Kennedy","MacDonald","MacGregor",
        "MacKenzie","MacLeod","McAllister","McBride","McCarthy","McConnell","McDermott","McDonnell","McGill",
        "McGrath","McGuire","McIntyre","McKay","McKinnon","McLain","McNamara","McPherson","Sinclair","Sterling",
        "Abernathy","Ainsworth","Appleton","Ashworth","Atwater","Bancroft","Barrington","Blackwood","Bradshaw",
        "Brantley","Briggs","Carlisle","Chadwick","Chamberlain","Colby","Crenshaw","Davenport","Ellsworth",
        "Fairbanks","Farnsworth","Gable","Goddard","Hargrove","Harrington","Hawthorne","Holloway","Kensington",
        "Kingsley","Lockhart","Lockwood","Merriweather","Nightingale","Pemberton","Prescott","Ravenscroft",
        "Redgrave","Stanton","Thorne","Wakefield","Whitmore","Winslow","Wolcott","O'Brien","O'Connor","O'Donnell",
        "O'Malley","O'Neill","O'Sullivan","Byrne","Callahan","Donovan","Flanagan","Gallagher","Kavanagh","Keegan",
        "Lynch","Rafferty","Regan","Sheehan","Sweeney","Griffiths","Vaughan","Pritchard","Bevan","Cadwallader",
        "Blackburn",
      ],
    },
    french: {
      f: [
        "Camille","Amelie","Margaux","Manon","Elodie","Oceane","Lea","Ines","Jeanne","Margot","Juliette","Celeste",
        "Celine","Colette","Cosette","Delphine","Elise","Estelle","Fleur","Genevieve","Isabelle","Josette",
        "Lucille","Madeleine","Marguerite","Mireille","Monique","Nadine","Noelle","Odette","Renee","Simone",
        "Solange","Sylvie","Therese","Veronique","Vivienne","Yvette","Yvonne","Anouk","Axelle","Capucine",
        "Clemence","Eloise","Emmanuelle","Gabrielle","Henriette","Lisette","Maelys","Romane","Salome","Sandrine",
        "Severine","Aurelie","Brigitte",
      ],
      m: [
        "Alain","Andre","Antoine","Armand","Baptiste","Bastien","Benoit","Bernard","Blaise","Bruno","Cedric",
        "Clement","Damien","Denis","Didier","Edouard","Emile","Etienne","Fabien","Florent","Francois","Gaston",
        "Gilles","Guillaume","Gustave","Henri","Jacques","Jean","Jules","Julien","Laurent","Lionel","Loic","Luc",
        "Lucien","Marcel","Mathieu","Maurice","Maxime","Michel","Olivier","Pascal","Philippe","Pierre","Quentin",
        "Raoul","Remy","Romain","Sylvain","Thierry","Yves","Gaspard",
      ],
      l: [
        "Dubois","Durand","Lefebvre","Moreau","Simon","Petit","Roux","Fournier","Girard","Bonnet","Dupont",
        "Lambert","Fontaine","Rousseau","Faure","Mercier","Blanc","Guerin","Boyer","Garnier","Chevalier","Legrand",
        "Gauthier","Perrin","Robin","Morin","Henry","Roussel","Gautier","Masson","Marchand","Duval","Dumont",
        "Lemaire","Noel","Dufour","Meunier","Brun","Blanchard","Giraud","Joly","Riviere","Brunet","Gaillard",
        "Barbier","Arnaud","Martineau","Gerard","Roche","Renard","Leroux","Colin","Vidal","Caron","Picard","Fabre",
        "Aubert","Lemoine","Renaud","Dumas","Lacroix","Bourgeois","Rey","Leclerc","Payet","Rolland","Leclercq",
        "Lecomte","Carpentier","Jourdan","Delacroix","Beaumont","Chastain","Fontenot","Toussaint","Beauregard",
      ],
    },
    latin: {
      f: [
        "Maria","Carmen","Josefa","Isabel","Dolores","Pilar","Teresa","Rosa","Francisca","Antonia","Mercedes",
        "Julia","Lucia","Elena","Concepcion","Manuela","Cristina","Paula","Marta","Andrea","Beatriz","Silvia",
        "Irene","Patricia","Rocio","Alba","Claudia","Eugenia","Esperanza","Guadalupe","Fernanda","Valeria","Ximena",
        "Renata","Regina","Daniela","Mariana","Gabriela","Alejandra","Adriana","Catalina","Constanza","Florencia",
        "Agustina","Milagros","Soledad","Rosario","Amparo","Consuelo","Remedios","Inmaculada","Montserrat","Nieves",
        "Paloma","Arantxa","Estrella","Luz","Marisol","Maricela","Xiomara","Yolanda","Zulema","Belen","Blanca",
        "Candela","Carlota","Casilda","Dulce","Encarnacion","Fabiola","Graciela","Herminia","Imelda","Jacinta",
        "Leticia","Lourdes","Magdalena","Marcela","Matilde","Nerea","Noelia","Olalla","Perla","Ramona","Susana",
        "Violeta","Yesenia","Camila","Valentina","Natalia",
      ],
      m: [
        "Alejandro","Andres","Arturo","Bernardo","Carlos","Cesar","Diego","Eduardo","Emilio","Enrique","Ernesto",
        "Esteban","Fabian","Federico","Felipe","Fernando","Francisco","Gerardo","Gonzalo","Guillermo","Gustavo",
        "Hector","Hernan","Horacio","Ignacio","Jaime","Javier","Jesus","Joaquin","Jorge","Juan","Julio","Luis",
        "Manuel","Marcos","Mario","Mauricio","Miguel","Nestor","Nicolas","Octavio","Pablo","Pedro","Rafael",
        "Ramiro","Ramon","Raul","Ricardo","Roberto","Rodrigo","Rogelio","Ruben","Salvador","Sancho","Sergio",
        "Tomas","Ulises","Valentin","Vicente","Alfonso","Alvaro","Amado","Anibal","Aurelio","Baltasar","Benito",
        "Blas","Camilo","Cristobal","Cruz","Dario","Efrain","Eliseo","Ezequiel","Fausto","Fidel","Gaspar",
        "Gregorio","Heriberto","Isidro","Lazaro","Leandro","Marcelo","Maximiliano","Modesto","Norberto","Osvaldo",
        "Porfirio","Reynaldo","Rodolfo","Rolando","Roque","Rosendo","Santos","Saul","Teodoro","Timoteo","Wilfredo",
        "Ivan","Martin",
      ],
      l: [
        "Garcia","Rodriguez","Martinez","Hernandez","Gonzalez","Perez","Sanchez","Ramirez","Torres","Flores",
        "Rivera","Gomez","Diaz","Reyes","Morales","Cruz","Ortiz","Gutierrez","Chavez","Ramos","Ruiz","Alvarez",
        "Mendoza","Vasquez","Castillo","Jimenez","Moreno","Romero","Herrera","Medina","Aguilar","Vargas","Guzman",
        "Mendez","Munoz","Salazar","Garza","Soto","Alvarado","Contreras","Delgado","Espinoza","Estrada","Figueroa",
        "Fuentes","Guerrero","Ibarra","Juarez","Lara","Leon","Lozano","Maldonado","Marquez","Meza","Miranda",
        "Molina","Montoya","Navarro","Ochoa","Orozco","Ortega","Pacheco","Padilla","Palacios","Pena","Ponce",
        "Quintero","Rangel","Rios","Robles","Rojas","Rosales","Salas","Salinas","Sandoval","Santana","Serrano",
        "Solis","Tapia","Trejo","Trujillo","Valdez","Valencia","Vega","Velasquez","Velez","Villanueva","Zamora",
        "Zavala","Zuniga","Acosta","Arellano","Avila","Barrera","Bautista","Beltran","Benitez","Bermudez","Bonilla",
        "Bravo","Bustamante","Caballero","Cabrera","Calderon","Camacho","Campos","Cardenas","Carrillo","Casillas",
        "Castaneda","Cervantes","Cisneros","Cordova","Corona","Cortez","Escobar","Esparza","Galindo","Gallegos",
        "Godoy","Guevara","Huerta","Lugo","Macias","Magana","Mejia","Montes","Mora","Nava","Olivares","Osorio",
        "Paredes","Quiroz","Renteria","Reyna","Saldana","Segura","Sepulveda","Solano","Urbina","Urena","Valdivia",
        "Ventura","Villalobos","Yanez","Zepeda",
      ],
    },
    portuguese: {
      f: [
        "Fatima","Graca","Ilda","Leonor","Madalena","Margarida","Rosalinda","Rute","Tatiana","Vera","Vitoria",
        "Zilda","Iara","Janaina","Jurema","Luana","Maiara","Marilia","Nubia","Raissa","Sabrina","Thais","Vanessa",
        "Yasmin","Clarice","Dandara","Elza","Neusa","Nilza","Joana",
      ],
      m: [
        "Afonso","Bento","Caio","Cristiano","Duarte","Estevao","Gilberto","Heitor","Henrique","Joao","Luiz",
        "Marcio","Mauro","Nelson","Nuno","Paulo","Renato","Rui","Thiago","Vasco","Vinicius","Wagner","Adriano",
        "Everaldo","Ronaldo",
      ],
      l: [
        "Silva","Santos","Ferreira","Pereira","Oliveira","Rodrigues","Martins","Sousa","Fernandes","Goncalves",
        "Gomes","Lopes","Marques","Alves","Almeida","Ribeiro","Pinto","Carvalho","Teixeira","Moreira","Correia",
        "Mendes","Nunes","Soares","Vieira","Monteiro","Cardoso","Rocha","Neves","Coelho","Cunha","Pires","Barbosa",
        "Fonseca","Machado","Azevedo","Freitas","Barros",
      ],
    },
    italian: {
      f: [
        "Giulia","Chiara","Francesca","Federica","Elisa","Alessia","Martina","Alessandra","Eleonora","Ilaria",
        "Serena","Simona","Monica","Paola","Roberta","Barbara","Stefania","Bianca","Aurelia","Carlotta","Costanza",
        "Donatella","Emanuela","Fiorella","Gaia","Ginevra","Giorgia","Giovanna","Graziella","Immacolata","Lucrezia",
        "Ludovica","Marcella","Margherita","Marinella","Nicoletta","Ornella","Palmira","Pierina","Raffaella",
        "Rosanna","Rosaria","Santina","Tiziana","Vincenza","Vittoria","Annunziata","Assunta","Benedetta","Camilla",
        "Concetta","Filomena","Gianna","Ottavia","Speranza",
      ],
      m: [
        "Alessandro","Alberto","Angelo","Antonio","Carlo","Claudio","Cosimo","Dante","Davide","Domenico","Edoardo",
        "Emanuele","Enzo","Ettore","Fabio","Fabrizio","Filippo","Flavio","Franco","Gaetano","Giacomo","Gianni",
        "Giancarlo","Gino","Giorgio","Giovanni","Giulio","Giuseppe","Guido","Lorenzo","Luciano","Luigi","Marcello",
        "Marco","Massimo","Matteo","Maurizio","Michele","Nino","Orlando","Paolo","Pasquale","Pietro","Renzo",
        "Riccardo","Rocco","Romeo","Salvatore","Sandro","Silvio","Stefano","Tommaso","Umberto","Valerio","Vincenzo",
        "Vito",
      ],
      l: [
        "Rossi","Russo","Ferrari","Esposito","Bianchi","Romano","Colombo","Ricci","Marino","Greco","Bruno","Gallo",
        "Conti","De Luca","Mancini","Costa","Giordano","Rizzo","Lombardi","Moretti","Barbieri","Fontana","Santoro",
        "Mariani","Rinaldi","Caruso","Ferrara","Galli","Martini","Leone","Longo","Gentile","Martinelli","Vitale",
        "Lombardo","Serra","Coppola","De Santis","D'Angelo","Marchetti","Parisi","Villa","Conte","Ferraro","Ferri",
        "Fabbri","Bianco","Marini","Grasso","Valentini","Messina","Sala","De Angelis","Gatti","Pellegrini",
        "Palumbo","Sanna","Farina","Rizzi","Monti","Cattaneo","Morelli","Amato","Silvestri","Mazza","Testa",
        "Grassi","Pellegrino","Carbone","Giuliani","Benedetti","Barone","Rossetti","Caputo","Montanari","Guerra",
        "Palmieri","Bernardi","Fiore","De Rosa","Ferretti","Bellini","Basile","Riva","Donati","Piras","Vitali",
        "Battaglia","Sartori","Neri","Costantini","Milani","Pagano","Ruggiero","Sorrentino","D'Amico",
      ],
    },
    german: {
      f: [
        "Anke","Annelie","Antje","Birgit","Christa","Dagmar","Elke","Frauke","Frieda","Gertrud","Gisela","Greta",
        "Gudrun","Hannelore","Heidi","Helga","Hilde","Ilse","Ingrid","Irmgard","Jutta","Karin","Katrin","Leonie",
        "Liesel","Lieselotte","Margarete","Marlene","Mathilde","Renate","Sabine","Sigrid","Silke","Susanne",
        "Ursula","Ute","Waltraud","Wilhelmina","Annika","Femke","Fenna","Lotte","Maartje","Sanne","Tessa",
      ],
      m: [
        "Achim","Bernd","Bernhard","Dieter","Dietrich","Eberhard","Egon","Emil","Erich","Ernst","Friedrich","Fritz",
        "Gerhard","Gottfried","Gunther","Hans","Hartmut","Heinrich","Heinz","Helmut","Horst","Ingo","Joachim",
        "Jurgen","Karl","Klaus","Konrad","Kurt","Lothar","Ludwig","Manfred","Matthias","Norbert","Otto","Rainer",
        "Reinhard","Rolf","Rudolf","Siegfried","Torsten","Udo","Ulrich","Uwe","Werner","Wolfgang","Bram","Daan",
        "Gijs","Jeroen","Joost","Koen","Maarten","Pim","Ruud","Sander","Thijs","Wim",
      ],
      l: [
        "Muller","Schmidt","Schneider","Fischer","Weber","Meyer","Wagner","Becker","Schulz","Hoffmann","Schafer",
        "Koch","Bauer","Richter","Klein","Wolf","Schroder","Neumann","Schwarz","Braun","Kruger","Hofmann",
        "Hartmann","Lange","Schmitt","Schmitz","Krause","Meier","Lehmann","Schmid","Schulze","Maier","Kohler",
        "Herrmann","Konig","Mayer","Huber","Kaiser","Fuchs","Peters","Lang","Scholz","Moller","Weiss","Jung","Hahn",
        "Schubert","Vogel","Gunther","Berger","Winkler","Roth","Beck","Lorenz","Baumann","Franke","Albrecht",
        "Schuster","Bohm","Winter","Kraus","Schumacher","Kramer","Vogt","Stein","Jager","Sommer","Gross","Seidel",
        "Brandt","Haas","Schreiber","Graf","Schulte","Ziegler","Kuhn","Pohl","Engel","Horn","Busch","Bergmann",
        "Thiel","Sauer","Arnold","Wolff","Pfeiffer","Van der Berg","Van Dijk","De Jong","De Vries","Van den Broek",
        "Bakker","Janssen","Visser","Smit","Mulder","De Boer","Dekker","Vermeulen","Van Leeuwen","Brouwer","De Wit",
        "Dijkstra","Van der Meer","Van der Linden","Kok","Jacobs","De Graaf","Van der Heijden","Verhoeven",
        "Hendriks",
      ],
    },
    nordic: {
      f: [
        "Astrid","Freya","Solveig","Liv","Maja","Saga","Signe","Thea","Tuva","Vilde","Amalie","Anniken","Aslaug",
        "Bodil","Brynhild","Dagny","Eir","Embla","Gunhild","Hedda","Helle","Idun","Ingeborg","Jorunn","Kaisa",
        "Karoline","Kirsten","Lena","Linnea","Lovisa","Maren","Marit","Mette","Oda","Pernille","Ragnhild","Runa",
        "Sanna","Sofie","Synnove","Tove","Ylva","Alva","Ebba","Elin","Hulda","Inger",
      ],
      m: [
        "Anders","Arne","Bjorn","Bo","Einar","Erik","Finn","Gunnar","Gustav","Haakon","Halvor","Harald","Henrik",
        "Hjalmar","Ingvar","Ivar","Jens","Johan","Jonas","Kjell","Knut","Lars","Leif","Magnus","Mikkel","Nils",
        "Olaf","Ole","Oskar","Per","Ragnar","Rasmus","Rune","Sigurd","Soren","Stellan","Sten","Stig","Sven","Thor",
        "Torben","Tore","Ulf","Vidar","Viggo",
      ],
      l: [
        "Andersen","Hansen","Johansen","Larsen","Nielsen","Olsen","Pedersen","Kristiansen","Jensen","Karlsson",
        "Andersson","Johansson","Nilsson","Eriksson","Lindqvist","Lindgren","Bergstrom","Lundgren","Sandberg",
        "Forsberg","Dahl","Berg","Haugen","Solberg","Bakken","Moen","Strand","Vik","Aas","Holm","Lund","Nygaard",
        "Ostergaard","Soderberg","Nystrom","Wikstrom","Blomqvist","Eklund","Engstrom","Hedlund","Sjoberg",
        "Lindholm",
      ],
    },
    slavic: {
      f: [
        "Anastasia","Svetlana","Tatyana","Olga","Irina","Yekaterina","Natasha","Oksana","Galina","Larisa",
        "Lyudmila","Marina","Nadezhda","Polina","Raisa","Sofiya","Varvara","Veronika","Yelena","Zinaida","Zoya",
        "Alina","Alyona","Darya","Dinara","Elvira","Inessa","Kira","Ksenia","Lada","Lidia","Lilia","Margarita",
        "Milena","Nika","Nina","Oxana","Rimma","Snezhana","Taisiya","Ulyana","Yulia","Zlata","Agnieszka",
        "Aleksandra","Bozena","Danuta","Dorota","Elzbieta","Ewa","Grazyna","Halina","Iwona","Jadwiga","Joanna",
        "Jolanta","Justyna","Kasia","Katarzyna","Magda","Malgorzata","Marzena","Roksana","Urszula","Wanda",
        "Wioletta","Zofia","Zuzanna","Bohdana","Daryna","Kalyna","Lesya","Mariya","Solomiya","Yaryna","Ivana",
        "Jelena","Ljubica","Milica","Slavica","Tijana","Vesna","Zorana","Bilyana","Desislava","Gergana","Radka",
        "Tsvetana","Yordanka","Tamara",
      ],
      m: [
        "Aleksandr","Alexei","Anatoly","Andrei","Arkady","Artem","Boris","Dmitri","Fyodor","Gennady","Georgy",
        "Grigory","Igor","Ilya","Kirill","Konstantin","Leonid","Maxim","Mikhail","Nikita","Nikolai","Oleg","Pavel",
        "Pyotr","Ruslan","Semyon","Sergei","Stanislav","Stepan","Timur","Vadim","Valery","Vasily","Viktor","Vitaly",
        "Vladimir","Vladislav","Vsevolod","Vyacheslav","Yaroslav","Yegor","Yevgeny","Yuri","Zakhar","Bartosz",
        "Bogdan","Czeslaw","Dariusz","Grzegorz","Henryk","Jacek","Janusz","Jaroslaw","Jerzy","Kazimierz",
        "Krzysztof","Lech","Leszek","Lukasz","Maciej","Marek","Mariusz","Mieczyslaw","Miroslaw","Piotr",
        "Przemyslaw","Radoslaw","Ryszard","Slawomir","Stanislaw","Tadeusz","Tomasz","Waldemar","Wieslaw","Witold",
        "Wladyslaw","Wojciech","Zbigniew","Zdzislaw","Zygmunt","Dragan","Dusan","Goran","Milan","Milos","Nenad",
        "Predrag","Slobodan","Vuk","Zoran","Bohdan","Danylo","Ostap","Taras","Vasyl",
      ],
      l: [
        "Ivanov","Petrov","Sidorov","Smirnov","Kuznetsov","Popov","Volkov","Sokolov","Lebedev","Kozlov","Novikov",
        "Morozov","Pavlov","Fedorov","Mikhailov","Orlov","Nikitin","Zakharov","Belov","Gusev","Romanov","Vorobyov",
        "Bogdanov","Medvedev","Sorokin","Zhukov","Baranov","Filatov","Vinogradov","Kotov","Nowak","Kowalski",
        "Wisniewski","Wojcik","Kowalczyk","Kaminski","Lewandowski","Zielinski","Szymanski","Wozniak","Dabrowski",
        "Kozlowski","Jankowski","Mazur","Krawczyk","Piotrowski","Grabowski","Zajac","Krol","Wieczorek","Jaworski",
        "Malinowski","Pawlowski","Witkowski","Walczak","Stepien","Sikora","Ostrowski","Baran","Duda","Szewczyk",
        "Tomaszewski","Pietrzak","Marciniak","Wrobel","Novak","Horvat","Kovacevic","Babic","Jovanovic","Petrovic",
        "Nikolic","Markovic","Djordjevic","Stojanovic","Ilic","Stankovic","Pavlovic","Milosevic","Lukic","Kovac",
        "Dvorak","Novotny","Svoboda","Prochazka","Kucera","Vesely","Horak","Nemec","Pospisil","Hajek","Kral",
        "Benes","Fiala","Sedlacek","Shevchenko","Kovalenko","Bondarenko","Tkachenko","Melnyk","Kravchenko","Boyko",
        "Moroz","Lysenko","Rudenko",
      ],
    },
    greek: {
      f: [
        "Eleni","Aikaterini","Despina","Dimitra","Efthymia","Eirini","Evangelia","Fotini","Ioanna","Kalliopi",
        "Konstantina","Kyriaki","Magdalini","Panagiota","Paraskevi","Stavroula","Theodora","Vasiliki","Xanthi",
        "Anthoula","Argyro","Chrysanthi","Danae","Efrosyni","Eleftheria","Evgenia","Kassiani","Melina","Myrto",
        "Olympia","Ourania","Polyxeni","Roxani","Styliani","Thalia","Zoi",
      ],
      m: [
        "Achilleas","Alexandros","Anastasios","Andreas","Apostolos","Aristotelis","Charalampos","Christos",
        "Dimitrios","Dimosthenis","Efstathios","Eleftherios","Emmanouil","Evangelos","Fotis","Georgios","Grigoris",
        "Ilias","Ioannis","Konstantinos","Kostas","Kyriakos","Lambros","Leonidas","Nikos","Panagiotis","Pantelis",
        "Petros","Sotirios","Spyros","Stavros","Stelios","Thanasis","Theodoros","Vasilis","Yannis",
      ],
      l: [
        "Papadopoulos","Papadakis","Karagiannis","Vlahos","Angelopoulos","Georgiou","Dimitriou","Nikolaou","Papas",
        "Economou","Antoniou","Christodoulou","Makris","Alexiou","Giannopoulos","Katsaros","Kefalas","Kontos",
        "Mavros","Michailidis","Panagos","Petridis","Samaras","Sideris","Stavrou","Theodorou","Tsakiris","Vasiliou",
        "Xanthopoulos","Zervas",
      ],
    },
    easteuro: {
      f: [
        "Agota","Boglarka","Csilla","Eniko","Erzsebet","Etelka","Gizella","Ildiko","Katalin","Orsolya","Piroska",
        "Reka","Timea","Tunde","Zsofia","Zsuzsanna","Andreea","Corina","Doina","Ecaterina","Ileana","Ioana",
        "Mirela","Ruxandra","Sorina","Aiste","Egle","Ruta","Vaida","Daina","Zane",
      ],
      m: [
        "Attila","Balazs","Bela","Csaba","Ferenc","Gabor","Geza","Gyula","Imre","Istvan","Janos","Jozsef","Karoly",
        "Laszlo","Levente","Marton","Miklos","Sandor","Tamas","Tibor","Zoltan","Zsolt","Cristian","Dorin","Dragos",
        "Florin","Ilie","Mircea","Nicu","Radu","Sorin","Vlad","Arunas","Gediminas","Kestutis","Mindaugas",
      ],
      l: [
        "Nagy","Kovacs","Toth","Szabo","Horvath","Varga","Kiss","Molnar","Nemeth","Farkas","Balogh","Papp",
        "Lakatos","Juhasz","Szilagyi","Fekete","Popescu","Ionescu","Popa","Dumitrescu","Stancu","Stoica",
        "Gheorghiu","Constantin","Marin","Tudor","Vasile","Albu",
      ],
    },
    arabic: {
      f: [
        "Aisha","Amina","Leila","Mariam","Zainab","Khadija","Noor","Yasmina","Salma","Huda","Rania","Dalia","Farah",
        "Hana","Iman","Jamila","Karima","Lina","Maha","Malak","Nadia","Najwa","Nawal","Rasha","Reem","Ruqayya",
        "Sabah","Safiya","Sahar","Samira","Sana","Shaimaa","Souad","Thurayya","Wafa","Widad","Zahra","Zubaida",
        "Abla","Afaf","Asma","Bushra","Dunya","Ghada","Hafsa","Halima","Hanan","Hind","Ibtisam","Ikram","Ilham",
        "Inas","Intisar","Jumana","Kawthar","Lamis","Lubna","Madiha","Maisa","Manal","Marwa","Mona","Muna","Nabila",
        "Naima","Nashwa","Nesrine","Nihal","Rabab","Rawda",
      ],
      m: [
        "Ahmed","Ali","Amir","Anwar","Ayman","Aziz","Bashir","Bilal","Fadi","Faisal","Farid","Faruq","Fawzi",
        "Ghassan","Habib","Hakim","Halim","Hamid","Hamza","Hani","Harun","Hassan","Hisham","Hussein","Ibrahim",
        "Imad","Ismail","Issa","Jabir","Jalal","Jamal","Jawad","Kamal","Karim","Khalid","Khalil","Mahdi","Mahmoud",
        "Majid","Malik","Mansour","Marwan","Mohammed","Mounir","Mustafa","Nabil","Nadir","Naji","Nasser","Nizar",
        "Omar","Osman","Qasim","Rachid","Rafiq","Raheem","Ramzi","Rashad","Riyad","Saad","Sabri","Said","Salim",
        "Sami","Samir","Sharif","Suleiman","Tahir","Talal","Tariq","Walid","Yahya","Yasir","Youssef","Zaid",
        "Zakaria","Ziyad",
      ],
      l: [
        "Abadi","Al-Amin","Al-Bakri","Al-Farouk","Al-Hashimi","Al-Jabri","Al-Khalili","Al-Mansouri","Al-Masri",
        "Al-Najjar","Al-Rashid","Al-Sayed","Al-Zahrani","Amin","Antoun","Attia","Awad","Ayoub","Aswad","Baghdadi",
        "Bahar","Barakat","Bishara","Boulos","Chahine","Dagher","Daoud","Darwish","Deeb","El-Amin","Elbaz",
        "El-Sayed","Fakhoury","Ganem","Gerges","Ghanem","Haddad","Hajjar","Halabi","Hamdi","Hammoud","Hanania",
        "Harb","Hijazi","Hourani","Jaber","Kanaan","Karam","Kattan","Khalaf","Khalidi","Khoury","Maalouf","Maroun",
        "Masih","Matar","Mubarak","Mughrabi","Musa","Nader","Nahas","Najem","Naser","Nassar","Nazari","Qureshi",
        "Rahal","Rahman","Ramadan","Saab","Saadeh","Safar","Saleh","Salem","Samaha","Sarkis","Sayegh","Shadid",
        "Shaheen","Shahid","Shalhoub","Shammas","Shehadeh","Sultan","Tahan","Tannous","Yacoub","Yamin","Yousef",
        "Zaidan","Zaki","Zaman","Zayat","Hakimi","Amari","Hamdan","Kassem","Sleiman","Sabbagh","Zidane",
      ],
    },
    turkish: {
      f: [
        "Ayse","Elif","Zeynep","Hatice","Emine","Merve","Esra","Busra","Seda","Derya","Gul","Gonul","Hulya","Nazan",
        "Nilufer","Ozlem","Pinar","Sevgi","Sibel","Songul","Tulay","Yildiz","Asli","Aylin","Basak","Burcu","Cansu",
        "Damla","Ebru","Filiz",
      ],
      m: [
        "Ahmet","Baris","Burak","Bulent","Cem","Cemal","Deniz","Emre","Engin","Erdem","Erol","Ferhat","Gokhan",
        "Hakan","Halil","Huseyin","Ilker","Kaan","Kemal","Kerem","Levent","Mehmet","Mert","Murat","Onur","Orhan",
        "Ozan","Serkan","Tolga","Umut","Volkan","Yusuf",
      ],
      l: [
        "Aslan","Demir","Kaya","Yilmaz","Celik","Sahin","Yildirim","Ozturk","Aydin","Ozdemir","Arslan","Dogan",
        "Kilic","Aksoy","Koc","Kurt","Ozkan","Polat","Tekin","Yalcin",
      ],
    },
    persian: {
      f: [
        "Fatemeh","Shirin","Roya","Parisa","Niloufar","Mahsa","Laleh","Golnaz","Yasaman","Nasrin","Simin","Forough",
        "Azadeh","Bahar","Elaheh","Fereshteh","Ghazal","Katayoun","Mahnaz","Mandana","Mehrnaz","Mitra","Mojgan",
        "Nahid","Parvaneh","Sepideh","Setareh","Soraya","Taraneh","Ziba",
      ],
      m: [
        "Abbas","Arash","Ardeshir","Babak","Bahram","Behrouz","Bijan","Cyrus","Dariush","Esfandiar","Farhad",
        "Farzad","Fereydoun","Hooman","Iraj","Jamshid","Kamran","Kaveh","Khosrow","Kian","Mehdi","Mehran","Milad",
        "Navid","Omid","Parviz","Payam","Ramin","Reza","Rostam","Shahin","Shahram","Sohrab",
      ],
      l: [
        "Farahani","Karimi","Ahmadi","Hosseini","Jafari","Moradi","Rezaei","Tehrani","Shirazi","Kashani","Esfahani",
        "Rahimi","Bakhtiari","Namdar","Sattari","Zand",
      ],
    },
    hebrew: {
      f: [
        "Noa","Tamar","Shira","Yael","Michal","Rivka","Miriam","Esther","Adina","Aviva","Batya","Bracha","Chana",
        "Devorah","Efrat","Gila","Hadassah","Ilana","Liora","Malka","Nurit","Orly","Penina","Rachel","Ronit",
        "Shoshana","Tzipora","Vered","Zehava","Naava",
      ],
      m: [
        "Amit","Ari","Asaf","Avi","Avraham","Boaz","Chaim","Doron","Eitan","Elad","Eliezer","Ephraim","Gideon",
        "Gilad","Ilan","Itzhak","Lior","Menachem","Moshe","Nadav","Noam","Oren","Ronen","Shai","Shimon","Shlomo",
        "Tal","Uri","Yaakov","Yair","Yonatan","Yossi","Zev",
      ],
      l: [
        "Cohen","Levi","Mizrahi","Peretz","Biton","Dahan","Friedman","Goldberg","Rosenberg","Shapiro","Kaplan",
        "Weinstein","Bergman","Rubin","Segal","Spector","Blum","Horowitz","Margolis","Perlman","Levine","Katz",
        "Adler","Mintz",
      ],
    },
    southasian: {
      f: [
        "Priya","Ananya","Aishwarya","Deepika","Kavya","Lakshmi","Meera","Nandini","Pooja","Radha","Saanvi",
        "Shreya","Sneha","Swati","Tanvi","Vaishnavi","Aditi","Amrita","Anjali","Archana","Bhavana","Chandni",
        "Damini","Divya","Gauri","Geeta","Indira","Ishita","Jaya","Juhi","Kalpana","Kamala","Kiran","Lalita",
        "Madhuri","Malini","Mohini","Neha","Nisha","Padma","Parvati","Pallavi","Rani","Rekha","Rukmini","Sarala",
        "Savitri","Shanti","Sita","Sunita","Usha","Vandana","Vidya","Zara","Ayesha","Farzana","Mehak","Nusrat",
        "Rabia","Saima","Shabnam","Yasmeen","Zeba","Anika","Ishani","Mira","Tara","Uma","Veena","Meenakshi",
      ],
      m: [
        "Aarav","Abhishek","Aditya","Ajay","Akash","Amar","Anand","Anil","Anirudh","Ankit","Arjun","Arun","Ashok",
        "Bharat","Chetan","Deepak","Dev","Devraj","Dinesh","Ganesh","Gaurav","Girish","Gopal","Harish","Hemant",
        "Jagdish","Jitendra","Kailash","Karan","Kartik","Kishore","Krishna","Kunal","Lakshman","Mahesh","Manish",
        "Manoj","Mohan","Mukesh","Naveen","Nikhil","Nitin","Pankaj","Prakash","Pranav","Prem","Rahul","Raj",
        "Rajesh","Rajiv","Rakesh","Ramesh","Ranjit","Ravi","Rohan","Rohit","Sachin","Sanjay","Santosh","Shankar",
        "Shiv","Siddharth","Sunil","Suraj","Suresh","Tarun","Uday","Varun","Vijay","Vikram","Vinay","Vinod",
        "Vishal","Yash","Zubair",
      ],
      l: [
        "Sharma","Verma","Gupta","Mehta","Patel","Shah","Desai","Joshi","Kumar","Das","Chatterjee","Banerjee",
        "Mukherjee","Bose","Dutta","Ghosh","Sen","Kapoor","Khanna","Malhotra","Chopra","Bhatia","Arora","Sethi",
        "Bedi","Chawla","Dhillon","Gill","Grewal","Sandhu","Sidhu","Bajwa","Brar","Reddy","Rao","Naidu","Iyer",
        "Iyengar","Menon","Nair","Pillai","Krishnan","Subramaniam","Venkatesan","Agarwal","Bansal","Goyal","Jain",
        "Mittal","Saxena","Srivastava","Tiwari","Tripathi","Trivedi","Chauhan","Rathore","Chowdhury","Hossain",
      ],
    },
    chinese: {
      f: [
        "Mei","Ling","Xiu","Hua","Fang","Na","Jing","Min","Qian","Yan","Wei","Hong","Ying","Xia","Lan","Zhen",
        "Juan","Rui","Shan","Yun","Xiaoyan","Xiaomei","Lihua","Meiling","Qiuyue","Ruolan","Shufen","Wenjing",
        "Xinyi","Yating","Yifei","Yuting","Zhilan","Baozhai","Chunhua","Daiyu","Jiaying","Lifen","Ningxin","Peizhi",
      ],
      m: [
        "Wei","Jun","Ming","Hao","Lei","Feng","Gang","Hui","Jian","Jie","Kang","Liang","Long","Peng","Qiang","Tao",
        "Xin","Yong","Yu","Zhi","Bolin","Chao","Cheng","Dong","Guo","Heng","Jianyu","Junjie","Longwei","Mingyu",
        "Renshu","Shen","Weimin","Xiang","Yaozu","Yingjie","Zemin","Zihao","Zixin","Anguo",
      ],
      l: [
        "Wang","Li","Zhang","Liu","Chen","Yang","Huang","Zhao","Wu","Zhou","Xu","Sun","Ma","Zhu","Hu","Guo","He",
        "Lin","Gao","Luo","Zheng","Xie","Tang","Cao","Deng","Zeng","Xiao","Tian","Pan","Yuan","Cai","Jiang","Du",
        "Ye","Lu","Ding","Fan","Jin","Qiu","Bai","Cui","Kong","Meng","Qin","Ren","Shi","Song","Tan","Wan","Yao",
        "Yin","Zou",
      ],
    },
    japanese: {
      f: [
        "Yuki","Sakura","Aiko","Akari","Ayaka","Chiyo","Emi","Fumiko","Haruka","Hikari","Hinata","Hiroko","Kaede",
        "Kanna","Kaori","Kazuko","Keiko","Kiyomi","Kumiko","Mai","Maki","Mariko","Masako","Mayumi","Megumi",
        "Michiko","Midori","Miho","Mika","Misaki","Mitsuko","Miyuki","Nanami","Naoko","Natsuki","Noriko","Reiko",
        "Rin","Rina","Sachiko","Sayuri","Setsuko","Shiori","Sumiko","Takara","Tomoko","Toshiko","Yoko","Yoshiko",
        "Yui","Yumi","Yuriko","Airi","Asuka","Hotaru",
      ],
      m: [
        "Haruto","Yuto","Sota","Ren","Hiroshi","Takeshi","Kenji","Kazuki","Daiki","Ryota","Akira","Daisuke","Goro",
        "Hideo","Hikaru","Isamu","Itsuki","Jiro","Katsuo","Kenta","Kiyoshi","Koji","Makoto","Masaru","Minoru",
        "Naoki","Noboru","Osamu","Riku","Ryo","Saburo","Satoshi","Shigeru","Shinji","Sho","Shota","Susumu",
        "Tadashi","Takumi","Taro","Tatsuya","Tetsuya","Tomoya","Toshio","Tsubasa","Yamato","Yasuo","Yoshio","Yuji",
        "Yukio","Yusuke","Yuma","Kaito","Haruki","Kenshin",
      ],
      l: [
        "Sato","Suzuki","Takahashi","Tanaka","Watanabe","Ito","Yamamoto","Nakamura","Kobayashi","Kato","Yoshida",
        "Yamada","Sasaki","Yamaguchi","Saito","Matsumoto","Inoue","Kimura","Hayashi","Shimizu","Yamazaki","Mori",
        "Abe","Ikeda","Hashimoto","Yamashita","Ishikawa","Nakajima","Maeda","Fujita","Ogawa","Goto","Okada",
        "Hasegawa","Murakami","Kondo","Ishii","Sakamoto","Endo","Aoki","Fujii","Nishimura","Fukuda","Ota","Miura",
        "Takeuchi","Nakagawa","Okamoto","Matsuda","Nakano","Harada","Fujiwara","Ono","Tamura","Takeda",
      ],
    },
    korean: {
      f: [
        "Jiwoo","Seoyeon","Minji","Haeun","Yuna","Chaewon","Dasom","Eunji","Hyejin","Jihye","Jisoo","Mijin",
        "Minseo","Nari","Seulgi","Soyeon","Sunhee","Yebin","Yejin","Youngmi","Boyoung","Hyuna","Kyungmi","Sooah",
        "Wonhee",
      ],
      m: [
        "Minjun","Seojun","Dohyun","Jihoon","Joon","Junseo","Hajoon","Siwoo","Jiho","Eunwoo","Hyunwoo","Jaehyun",
        "Kyungsoo","Minho","Sangwoo","Seungmin","Sungjin","Taeyang","Woojin","Yejun","Youngho","Byungho","Changmin",
        "Dongwoo","Insoo",
      ],
      l: [
        "Kim","Lee","Park","Choi","Jung","Kang","Cho","Yoon","Jang","Lim","Shin","Seo","Kwon","Ahn","Hwang","Yoo",
        "Jeon","Bae","Baek","Moon","Oh","Chung",
      ],
    },
    seasian: {
      f: [
        "Linh","Thao","Huong","Ngoc","Phuong","Trang","Tuyet","Hanh","Anong","Kanya","Malee","Pim","Ratana",
        "Siriporn","Suda","Achara","Duangkamol","Kulap","Dewi","Intan","Putri","Sari","Wulan","Ayu","Citra","Fitri",
        "Lestari","Ratna","Amihan","Ligaya","Luzviminda","Malaya","Marikit","Tala","Diwata",
      ],
      m: [
        "Anh","Binh","Duc","Hieu","Hung","Khoa","Minh","Nam","Phong","Quan","Thanh","Trung","Tuan","Vinh","Somchai",
        "Somsak","Kittisak","Niran","Prasert","Sombat","Chatchai","Agus","Bambang","Budi","Eko","Hadi","Joko",
        "Slamet","Wawan","Bayani","Crisanto","Dakila","Isagani","Lakan","Datu",
      ],
      l: [
        "Nguyen","Tran","Le","Pham","Hoang","Phan","Vu","Dang","Bui","Do","Ho","Ngo","Duong","Ly","dela Cruz",
        "Aquino","Ocampo","Mercado","Katigbak","Wijaya","Santoso","Setiawan","Kusuma","Hartono","Susanto",
        "Srisawat","Thongchai",
      ],
    },
    african: {
      f: [
        "Amara","Chiamaka","Chidinma","Ngozi","Nneka","Adaeze","Chioma","Ifeoma","Obioma","Uche","Adanna","Amaka",
        "Ebele","Ijeoma","Nkechi","Nkiruka","Oluchi","Onyeka","Uju","Zikora","Abebi","Adesola","Ayodele","Bolanle",
        "Folake","Funmilayo","Kehinde","Modupe","Omolara","Ronke","Simisola","Temitope","Titilayo","Yejide",
        "Yemisi","Zainabu","Amani","Asha","Dalila","Imani","Kesi","Makena","Nuru","Pendo","Rehema","Subira",
        "Zawadi","Zuri","Abeba","Desta","Genet","Hiwot","Meseret","Selamawit","Tigist","Worknesh","Ayana","Kidist",
        "Nomvula","Thandiwe","Zanele","Nokuthula","Sibongile","Akosua","Ama","Efua","Esi","Abena","Hodan","Waris",
      ],
      m: [
        "Chinedu","Emeka","Ikechukwu","Nnamdi","Obinna","Chukwuemeka","Ifeanyi","Kelechi","Nonso","Uchenna",
        "Adewale","Adeyemi","Ayodeji","Babatunde","Bamidele","Femi","Kayode","Olamide","Olusegun","Oluwaseun",
        "Rotimi","Segun","Tunde","Yemi","Baraka","Juma","Jelani","Jabari","Bakari","Hamisi","Rashidi","Sefu","Kito",
        "Mosi","Zuberi","Abebe","Alemu","Bekele","Dawit","Girma","Haile","Kebede","Mulugeta","Tadesse","Tesfaye",
        "Yohannes","Sipho","Thabo","Mandla","Bongani","Jabulani","Lwazi","Sizwe","Themba","Vusi","Xolani","Kwame",
        "Kofi","Kwabena","Kwaku","Yaw","Kojo","Liban","Warsame","Farhan","Guled",
      ],
      l: [
        "Okafor","Okonkwo","Eze","Nwachukwu","Nwosu","Obi","Ogbonna","Okeke","Okoli","Okoro","Udo","Uzoma","Chukwu",
        "Anyanwu","Adebayo","Afolabi","Akinyemi","Ayoola","Balogun","Ogunleye","Ogundipe","Olawale","Olumide",
        "Oyelowo","Soyinka","Abiodun","Adeleke","Adesanya","Bankole","Mensah","Boateng","Owusu","Asante","Appiah",
        "Agyeman","Osei","Amoah","Antwi","Bediako","Danso","Frimpong","Gyasi","Opoku","Quaye","Sarpong","Yeboah",
        "Abdi","Kamau","Mwangi","Njoroge","Ochieng","Odhiambo","Okello","Otieno","Kariuki","Kimani","Maina","Mutua",
        "Ndungu","Wafula","Abera","Alemayehu","Assefa","Demissie","Gebre","Gebremariam","Kassa","Lemma","Negash",
        "Tesfa","Wolde","Zewde","Dlamini","Khumalo","Mabaso","Madonsela","Mahlangu","Maseko","Mkhize","Mokoena",
        "Moyo","Mthembu","Ncube","Ndlovu","Ngcobo","Ngwenya","Nkosi","Sithole","Tshabalala","Zulu","Chirwa","Banda",
        "Phiri","Mwale","Tembo","Zimba","Diallo","Toure","Traore","Keita","Cisse","Diop","Ndiaye","Sow","Fall",
        "Gueye","Mbaye","Sarr","Ba","Camara","Conde","Fofana","Kone","Kouyate","Sangare","Sissoko",
      ],
    },
  };

  var keys = Object.keys(REGIONS);
  function flat(field) {
    var all = [];
    for (var i = 0; i < keys.length; i++) all = all.concat(REGIONS[keys[i]][field]);
    return uniq(all);
  }
  var FEMALE = flat("f"), MALE = flat("m"), LAST = flat("l");

  return { FEMALE: FEMALE, MALE: MALE, LAST: LAST, REGIONS: REGIONS };
});

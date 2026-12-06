/* Izvorni nastavni sadržaj; trajne ID-e ne mijenjati. */
const lessons=[
  {
    "title": "Izazovi i nade",
    "pages": "6–8",
    "questions": [
      {
        "q": "Kako se zovu bliznakinje iz priče?",
        "opts": [
          "Ajla i Lejla",
          "Ajla i Zejna",
          "Lejla i Amina",
          "Zejna i Amina"
        ],
        "correct": 0,
        "ex": "Priča „Dvije sestre” govori o Ajli i Lejli.",
        "page": 6,
        "id": "lekcija-001-q001"
      },
      {
        "q": "Koja je sestra rođena prva?",
        "opts": [
          "U priči nije navedeno",
          "Ajla",
          "Lejla",
          "Rođene su u istom trenutku"
        ],
        "correct": 1,
        "ex": "Ajla je rođena petnaest minuta prije Lejle.",
        "page": 6,
        "id": "lekcija-001-q002"
      },
      {
        "q": "Čemu je Lejla posvećivala mnogo pažnje?",
        "opts": [
          "Pomaganju u domaćoj zadaći",
          "Posjećivanju usamljene komšinice",
          "Vanjskom izgledu i odjeći",
          "Njegovanju napuštenih životinja"
        ],
        "correct": 2,
        "ex": "Lejla je pratila modu i mnogo vremena provodila pred ogledalom.",
        "page": 6,
        "id": "lekcija-001-q003"
      },
      {
        "q": "O čemu je Ajla mnogo razmišljala?",
        "opts": [
          "Samo o tome šta će obući",
          "O tome kako izbjeći sve obaveze",
          "Samo o slavi i bogatstvu",
          "O svojim postupcima i potrebama drugih"
        ],
        "correct": 3,
        "ex": "Ajla je preispitivala svoje osobine i postupke te razmišljala o drugima.",
        "page": 6,
        "id": "lekcija-001-q004"
      },
      {
        "q": "Zašto su nane u zgradi voljele Ajlu?",
        "opts": [
          "Pomagala im je kada je trebalo",
          "Poklanjala im je modne časopise",
          "Učila ih je svirati klavir",
          "Pjevala je u pop-grupi"
        ],
        "correct": 0,
        "ex": "Naklonost je stekla svojom spremnošću da pomogne.",
        "page": 6,
        "id": "lekcija-001-q005"
      },
      {
        "q": "Kako je Ajla pomagala djeci u školi?",
        "opts": [
          "Organizirala je nastupe pop-grupe",
          "U izradi domaće zadaće",
          "Birala im je odjeću",
          "Vodila ih je na balet"
        ],
        "correct": 1,
        "ex": "Djeci je rado pomagala s domaćom zadaćom.",
        "page": 6,
        "id": "lekcija-001-q006"
      },
      {
        "q": "Šta je Ajla pokazivala prema ljudima koji stradaju?",
        "opts": [
          "Ravnodušnost",
          "Želju za slavom",
          "Saosjećanje i samilost",
          "Zavist i ljutnju"
        ],
        "correct": 2,
        "ex": "Tuđa stradanja u njoj su budila saosjećanje i samilost.",
        "page": 6,
        "id": "lekcija-001-q007"
      },
      {
        "q": "Na koje je časove Lejla išla poslije nastave?",
        "opts": [
          "Slikanja i plivanja",
          "Glume i fudbala",
          "Stranih jezika i šaha",
          "Baleta i klavira"
        ],
        "correct": 3,
        "ex": "U priči se navode časovi baleta i klavira.",
        "page": 6,
        "id": "lekcija-001-q008"
      },
      {
        "q": "Koga je Ajla posjećivala u komšiluku?",
        "opts": [
          "Usamljenu staricu Zejnu",
          "Svoju nastavnicu baleta",
          "Voditeljicu pop-grupe",
          "Prodavačicu modnih časopisa"
        ],
        "correct": 0,
        "ex": "Zejna je bila usamljena komšinica koju je Ajla posjećivala.",
        "page": 6,
        "id": "lekcija-001-q009"
      },
      {
        "q": "Šta je Lejla postala kada je odrasla?",
        "opts": [
          "Odgojiteljica u domu",
          "Pjevačica u pop-grupi",
          "Veterinarka",
          "Učiteljica u osnovnoj školi"
        ],
        "correct": 1,
        "ex": "Lejla je nastupala kao pjevačica u pop-grupi.",
        "page": 6,
        "id": "lekcija-001-q010"
      },
      {
        "q": "S kim je Ajla radila kada je odrasla?",
        "opts": [
          "S članovima pop-grupe",
          "S polaznicima baleta",
          "S djecom bez roditelja",
          "S modnim dizajnerima"
        ],
        "correct": 2,
        "ex": "Ajla je radila s djecom bez roditelja i tješila ih kada su bila tužna.",
        "page": 6,
        "id": "lekcija-001-q011"
      },
      {
        "q": "Koja je bila Ajlina želja?",
        "opts": [
          "Svjetska slava i velika zarada",
          "Najljepša odjeća u razredu",
          "Otvaranje škole baleta",
          "Svijet u kojem nema nesretne djece"
        ],
        "correct": 3,
        "ex": "Ajla je željela promijeniti svijet kako u njemu ne bi bilo nesretne djece.",
        "page": 6,
        "id": "lekcija-001-q012"
      },
      {
        "q": "O čemu je sanjala Lejla?",
        "opts": [
          "Da postane poznata i zarađuje mnogo novca",
          "Da radi u domu za djecu",
          "Da njeguje sve napuštene životinje",
          "Da pomaže nanama u zgradi"
        ],
        "correct": 0,
        "ex": "Lejlin san bio je povezan sa slavom i zaradom.",
        "page": 6,
        "id": "lekcija-001-q013"
      },
      {
        "q": "Šta priča pokazuje primjerom dviju sestara?",
        "opts": [
          "Djeca istih roditelja imaju isti posao",
          "Isti odgoj ne znači da ćemo praviti iste životne izbore",
          "Bliznakinje uvijek imaju iste interese",
          "Izgled potpuno određuje životni put"
        ],
        "correct": 1,
        "ex": "Sestre su imale iste roditelje i školu, ali su izabrale različite životne puteve.",
        "page": 6,
        "id": "lekcija-001-q014"
      },
      {
        "q": "Šta, prema odjeljku „Pamti i primjenjuj”, često zanemarujemo?",
        "opts": [
          "Svaku priliku za razonodu",
          "Isključivo svoj vanjski izgled",
          "Ostale obaveze dok radimo samo ono što nam ide od ruke",
          "Sve ono u čemu smo uspješni"
        ],
        "correct": 2,
        "ex": "Tekst upozorava da ne trebamo zanemariti obaveze zbog aktivnosti koje nam lako idu.",
        "page": 7,
        "id": "lekcija-001-q015"
      },
      {
        "q": "Kako se, prema lekciji, razvijaju interesovanja?",
        "opts": [
          "Isključivo nasljeđivanjem",
          "Bez učenja i pokušavanja",
          "Samo tuđim odlukama",
          "Upoznavanjem, informiranjem i iskustvom"
        ],
        "correct": 3,
        "ex": "Da bi nas nešto zainteresiralo, trebamo to upoznati i o tome nešto saznati.",
        "page": 7,
        "id": "lekcija-001-q016"
      },
      {
        "q": "Šta treba učiniti kada se suočimo s izazovom?",
        "opts": [
          "Razmisliti kamo nas taj izbor može odvesti",
          "Prihvatiti ga bez razmišljanja",
          "Prepustiti drugima svaku odluku",
          "Odabrati ono što privlači najviše pažnje"
        ],
        "correct": 0,
        "ex": "Važno je procijeniti izazov i posljedice puta na koji nas vodi.",
        "page": 7,
        "id": "lekcija-001-q017"
      },
      {
        "q": "Koji postupak najbolje prati poruku o razvijanju interesovanja?",
        "opts": [
          "Zanemariti učenje jer nam ne ide odmah",
          "Pokušati čitati knjigu prije zaključka da nas knjige ne zanimaju",
          "Odbiti svaku novu aktivnost",
          "Očekivati uspjeh bez pokušaja"
        ],
        "correct": 1,
        "ex": "Tekst nas podstiče da upoznamo aktivnost prije nego što je odbacimo.",
        "page": 7,
        "id": "lekcija-001-q018"
      },
      {
        "q": "Od čega, prema lekciji, zavisi naš uspjeh?",
        "opts": [
          "Samo od popularnosti",
          "Isključivo od tuđe pohvale",
          "Od izbora, ciljeva i istrajnosti",
          "Samo od izgleda"
        ],
        "correct": 2,
        "ex": "Na uspjeh utiču izbori, način zadovoljavanja potreba, ciljevi i istrajnost.",
        "page": 7,
        "id": "lekcija-001-q019"
      },
      {
        "q": "Koji je način ostvarivanja cilja prihvatljiv?",
        "opts": [
          "Grubo nametati svoju volju",
          "Potcjenjivati druge",
          "Koristiti druge samo kao sredstvo",
          "Truditi se uz poštovanje drugih"
        ],
        "correct": 3,
        "ex": "Svoje ciljeve trebamo ostvarivati bez nametanja, ponižavanja i iskorištavanja drugih.",
        "page": 7,
        "id": "lekcija-001-q020"
      },
      {
        "q": "Kako lekcija ocjenjuje pravdanje pogrešnih izbora sudbinom?",
        "opts": [
          "Kao pogrešno izbjegavanje odgovornosti",
          "Kao najbolji način rješavanja problema",
          "Kao opravdanje za svaki postupak",
          "Kao razlog da prestanemo birati"
        ],
        "correct": 0,
        "ex": "Ne trebamo se skrivati iza Božije odredbe da bismo opravdali pogrešne postupke.",
        "page": 7,
        "id": "lekcija-001-q021"
      },
      {
        "q": "Koja je poruka navedenog ajeta iz sure El-A’raf?",
        "opts": [
          "Ružna djela se opravdavaju navikom",
          "Allah ne zapovijeda ružna djela",
          "Svaki običaj predaka mora se slijediti",
          "Čovjek nema odgovornost za postupke"
        ],
        "correct": 1,
        "ex": "Ajet odbacuje pripisivanje ružnih postupaka Allahovoj naredbi.",
        "page": 8,
        "id": "lekcija-001-q022"
      },
      {
        "q": "Šta će svaki čovjek vidjeti, prema lekciji?",
        "opts": [
          "Samo posljedice tuđih djela",
          "Samo posljedice svojih želja",
          "Posljedice svojih dobrih i loših djela",
          "Samo posljedice dobrih djela"
        ],
        "correct": 2,
        "ex": "Tekst naglašava posljedice i dobra i zla koje čovjek učini.",
        "page": 8,
        "id": "lekcija-001-q023"
      },
      {
        "q": "Šta se u lekciji naziva slobodnom voljom?",
        "opts": [
          "Odsustvo svake odgovornosti",
          "Obaveza da slijedimo tuđe izbore",
          "Nemogućnost da promijenimo postupke",
          "Mogućnost izbora između pokornosti Bogu i griješenja"
        ],
        "correct": 3,
        "ex": "Slobodna volja znači da se čovjek može opredijeliti i izabrati svoj put.",
        "page": 8,
        "id": "lekcija-001-q024"
      },
      {
        "q": "Šta je povezano sa slobodom volje?",
        "opts": [
          "Čovjekova odgovornost",
          "Opravdanje za svako ponašanje",
          "Potpuna nezavisnost od posljedica",
          "Prebacivanje krivice na druge"
        ],
        "correct": 0,
        "ex": "U slobodi volje leži i odgovornost za vlastite izbore.",
        "page": 8,
        "id": "lekcija-001-q025"
      },
      {
        "q": "Šta donosi vjerovanje u Božije određenje, prema tekstu?",
        "opts": [
          "Izbjegavanje svakog truda",
          "Sigurnost i smirenost",
          "Potrebu za odustajanjem",
          "Gubitak samopouzdanja"
        ],
        "correct": 1,
        "ex": "Vjerovanje u Božije određenje donosi smirenost i čuva od izgubljenosti.",
        "page": 8,
        "id": "lekcija-001-q026"
      },
      {
        "q": "Šta je Poslanik, a.s., odgovorio ashabima na pitanje o liječenju?",
        "opts": [
          "Savjetovao je da samo čekaju",
          "Rekao je da bolest nema lijek",
          "Podstakao ih je da se liječe",
          "Rekao je da odbace svaki lijek"
        ],
        "correct": 2,
        "ex": "U navedenom primjeru Poslanik, a.s., poziva na liječenje.",
        "page": 8,
        "id": "lekcija-001-q027"
      },
      {
        "q": "Zašto je hazreti Omer bio začuđen putnicima iz Jemena?",
        "opts": [
          "Nisu željeli putovati na hadž",
          "Nosili su previše sjemena",
          "Vratili su se prije početka puta",
          "Krenuli su na hadž bez hrane i sredstava za put"
        ],
        "correct": 3,
        "ex": "Putnici su krenuli nepripremljeni, govoreći da se oslanjaju na Allaha.",
        "page": 8,
        "id": "lekcija-001-q028"
      },
      {
        "q": "Šta prikazuje Omerov primjer sijanja sjemena?",
        "opts": [
          "Treba uložiti trud i osloniti se na Allaha",
          "Treba čekati da drugi urade sav posao",
          "Oslanjanje na Allaha isključuje pripremu",
          "Trud i odgovornost nisu potrebni"
        ],
        "correct": 0,
        "ex": "Sijanje sjemena predstavlja vlastiti rad koji prati oslanjanje na Allaha.",
        "page": 8,
        "id": "lekcija-001-q029"
      },
      {
        "q": "Koji primjer najbolje primjenjuje poruke lekcije u pripremi za takmičenje?",
        "opts": [
          "Omalovažavati druge takmičare",
          "Učiti, vježbati i osloniti se na Allaha",
          "Ne učiti i očekivati rezultat bez truda",
          "Kriviti sudbinu za svaku grešku"
        ],
        "correct": 1,
        "ex": "Primjena poruke znači raditi, istrajati, preuzeti odgovornost i osloniti se na Allaha.",
        "page": 8,
        "id": "lekcija-001-q030"
      }
    ],
    "exercises": [
      {
        "title": "Ajet o odgovornosti za ružna djela",
        "source": "El-A’raf, 28 · udžbenik, str. 8",
        "kind": "Ajet",
        "parts": [
          "A",
          "kada",
          "urade",
          "neko",
          "ružno",
          "djelo,",
          "govore:",
          "Zatekli",
          "smo",
          "pretke",
          "naše",
          "da",
          "to",
          "rade,",
          "a",
          "i",
          "Allah",
          "nam",
          "je",
          "to",
          "naredio.",
          "Reci:",
          "Allah",
          "ne",
          "zapovijeda",
          "da",
          "se",
          "rade",
          "ružna",
          "djela.",
          "Zašto",
          "o",
          "Allahu",
          "govorite",
          "ono",
          "što",
          "ne",
          "znate?"
        ],
        "id": "lekcija-001-s001",
        "clozeId": "lekcija-001-d001"
      },
      {
        "title": "Ajet o slobodi izbora",
        "source": "El-Kehf · odlomak naveden u udžbeniku, str. 8",
        "kind": "Ajet",
        "parts": [
          "Istina",
          "dolazi",
          "od",
          "Gospodara",
          "vašega,",
          "pa",
          "ko",
          "hoće",
          "neka",
          "vjeruje,",
          "a",
          "ko",
          "neće",
          "neka",
          "ne",
          "vjeruje..."
        ],
        "id": "lekcija-001-s002",
        "clozeId": "lekcija-001-d002"
      },
      {
        "title": "Hadis o liječenju",
        "source": "Odgovor Poslanika, a.s., ashabima · udžbenik, str. 8",
        "kind": "Hadis",
        "parts": [
          "Liječite",
          "se,",
          "jer",
          "Allah",
          "nije",
          "dao",
          "nikakvu",
          "bolest",
          "a",
          "da",
          "za",
          "nju",
          "nije",
          "odredio",
          "lijek."
        ],
        "id": "lekcija-001-s003",
        "clozeId": "lekcija-001-d003"
      },
      {
        "title": "Trud i oslanjanje na Allaha",
        "source": "Riječi hazreti Omera putnicima iz Jemena · udžbenik, str. 8",
        "kind": "Pouka hazreti Omera",
        "parts": [
          "Vi",
          "ste",
          "oni",
          "koji",
          "čekaju",
          "da",
          "ih",
          "drugi",
          "nahrane.",
          "Oni",
          "koji",
          "se",
          "oslanjaju",
          "na",
          "Allaha",
          "posiju",
          "sjeme",
          "pa",
          "se",
          "onda",
          "oslanjaju",
          "na",
          "Allaha."
        ],
        "id": "lekcija-001-s004",
        "clozeId": "lekcija-001-d004"
      },
      {
        "title": "Dova za uputu i blagoslov",
        "source": "Uvod · udžbenik, str. 5 (prva stranica PDF-a)",
        "kind": "Dova",
        "parts": [
          "Allahu",
          "moj,",
          "podari",
          "mi",
          "Tvoju",
          "uputu,",
          "obaspi",
          "me",
          "Tvojim",
          "dobrima",
          "i",
          "Tvojom",
          "milošću,",
          "spusti",
          "na",
          "mene",
          "Tvoje",
          "blagoslove."
        ],
        "id": "lekcija-001-s005",
        "clozeId": "lekcija-001-d005"
      }
    ],
    "focus": "30 pitanja o izborima, slobodnoj volji i odgovornosti. Slaganje tekstova uključuje i uvodnu dovu sa stranice 5.",
    "notes": [
      [
        "Izbori i odgovornost",
        "Ajla i Lejla biraju različite životne puteve. Sloboda izbora podrazumijeva odgovornost za vlastite postupke."
      ],
      [
        "Razvijanje interesovanja",
        "Upoznaj aktivnost i pokušaj prije nego što je odbaciš. Uspjeh traži dobre izbore, ciljeve i istrajnost."
      ],
      [
        "Trud i oslanjanje na Allaha",
        "Hadis o liječenju i pouka hazreti Omera podstiču na djelovanje i pripremu uz oslanjanje na Allaha."
      ]
    ],
    "competencies": [],
    "note": "Na stranici 5 tekst je naveden kao uvodna dova, bez oznake hadisa. Riječi hazreti Omera izdvojene su kao pouka.",
    "id": "lekcija-001"
  },
  {
    "title": "Poželjne kompetencije mladih",
    "pages": "9–11",
    "questions": [
      {
        "q": "Na čemu, prema uvodu lekcije, trebamo graditi uspjeh?",
        "opts": [
          "Na poređenju izgleda",
          "Na svojim jakim stranama",
          "Samo na tuđim pohvalama",
          "Na izbjegavanju poteškoća"
        ],
        "correct": 1,
        "ex": "Treba otkriti svoje jake strane i razvijati ih.",
        "page": 9,
        "section": "Uvod",
        "id": "lekcija-002-q001"
      },
      {
        "q": "Koja je poruka navedenog ajeta El-Bekare, 216?",
        "opts": [
          "Naše želje nisu uvijek mjerilo dobra; Allah zna ono što mi ne znamo",
          "Sve što volimo nužno je dobro za nas",
          "Sve što ne volimo nužno je loše",
          "Čovjek unaprijed poznaje sve posljedice"
        ],
        "correct": 0,
        "ex": "Nešto što ne volimo može biti dobro za nas, a ono što volimo može nam štetiti.",
        "page": 9,
        "section": "Uvod",
        "id": "lekcija-002-q002"
      },
      {
        "q": "Koje osobine Muhammeda, a.s., uvod ističe kao primjer za uspjeh?",
        "opts": [
          "Slavu i lagodan život",
          "Odgađanje i čekanje",
          "Takmičenje u bogatstvu",
          "Upornost i predan rad"
        ],
        "correct": 3,
        "ex": "Lekcija naglašava upornost i predan rad tokom njegove misije.",
        "page": 9,
        "section": "Uvod",
        "id": "lekcija-002-q003"
      },
      {
        "q": "Koji put do uspjeha navodi lekcija?",
        "opts": [
          "Prilagođavanje svakom lošem utjecaju",
          "Zanemarivanje odgovornosti",
          "Pravi put, moralnost, rad i oslanjanje na Allaha",
          "Želju za uspjehom bez truda"
        ],
        "correct": 2,
        "ex": "Uspjeh se povezuje s moralnim izborima, radom i oslanjanjem na Allaha.",
        "page": 9,
        "section": "Uvod",
        "id": "lekcija-002-q004"
      },
      {
        "q": "Na koju vrijednost lekcija upućuje spominjanjem sure Asr?",
        "opts": [
          "Potrebu za odustajanjem",
          "Vrijednost vremena i njegovog pravilnog korištenja",
          "Važnost vanjskog izgleda",
          "Prednost dokolice nad učenjem"
        ],
        "correct": 1,
        "ex": "Uvod podsjeća na odgovornost za provedeno vrijeme.",
        "page": 10,
        "section": "Uvod",
        "id": "lekcija-002-q005"
      },
      {
        "q": "Šta trebamo iskoristiti prema hadiskoj poruci navedenoj u uvodu?",
        "opts": [
          "Mladost prije starosti i slobodno vrijeme prije zauzetosti",
          "Starost prije mladosti i zauzetost prije slobodnog vremena",
          "Samo vrijeme kada nas neko nadzire",
          "Slobodno vrijeme samo za odgađanje"
        ],
        "correct": 0,
        "ex": "Udžbenik prenosi savjet da se korisno iskoriste mladost i slobodno vrijeme.",
        "page": 10,
        "section": "Uvod",
        "id": "lekcija-002-q006"
      },
      {
        "q": "Koji je primjer „kradljivca vremena” tokom pripreme za takmičenje?",
        "opts": [
          "Planirana kratka pauza",
          "Pravljenje rasporeda ponavljanja",
          "Dovoljno sna za odmor",
          "Beskrajno pregledanje sadržaja zbog kojeg odgađamo učenje"
        ],
        "correct": 3,
        "ex": "Primjena pitanja za razgovor: prepoznaj navike koje ti troše vrijeme i udaljavaju te od cilja.",
        "page": 10,
        "section": "Pitanja za razgovor",
        "id": "lekcija-002-q007"
      },
      {
        "q": "Koji odgovor najbolje pokazuje kako djelovati na ostvarenje cilja?",
        "opts": [
          "Čekati da cilj ostvare drugi",
          "Odustati pri prvoj poteškoći",
          "Odrediti šta treba naučiti i redovno vježbati",
          "Samo poželjeti dobar rezultat"
        ],
        "correct": 2,
        "ex": "Primjena: cilj treba povezati s konkretnim vlastitim postupcima.",
        "page": 10,
        "section": "Pitanja za razgovor",
        "id": "lekcija-002-q008"
      },
      {
        "q": "Šta, prema riječima Muhammeda, a.s., navedenim u „Pamti i primjenjuj”, može promijeniti sudbinu?",
        "opts": [
          "Lijenost",
          "Dova",
          "Zavist",
          "Hvalisanje"
        ],
        "correct": 1,
        "ex": "U tom odjeljku istaknuta je važnost dove.",
        "page": 10,
        "section": "Pamti i primjenjuj",
        "id": "lekcija-002-q009"
      },
      {
        "q": "Šta se na početku dove naziva našom osnovom?",
        "opts": [
          "Vjera",
          "Ugled",
          "Imovina",
          "Vanjski izgled"
        ],
        "correct": 0,
        "ex": "Dova počinje molbom za popravljanje vjere, koja je čovjekova osnova.",
        "page": 10,
        "section": "Pamti i primjenjuj",
        "id": "lekcija-002-q010"
      },
      {
        "q": "Za koja se dva svijeta, uz vjeru, moli u dovi?",
        "opts": [
          "Samo za ovaj svijet",
          "Samo za budući svijet",
          "Samo za svijet drugih ljudi",
          "Za ovaj i budući svijet"
        ],
        "correct": 3,
        "ex": "Dova obuhvata ovaj svijet na kojem živimo i budući prema kojem idemo.",
        "page": 10,
        "section": "Pamti i primjenjuj",
        "id": "lekcija-002-q011"
      },
      {
        "q": "Kako je u dovi izražena molba za život i smrt?",
        "opts": [
          "Da život bude bez ikakvih obaveza",
          "Da čovjek sam zna sve što mu budućnost donosi",
          "Da život traje dok je dobar, a smrt dođe kada bude dobra",
          "Da čovjek nikada ne umre"
        ],
        "correct": 2,
        "ex": "U dovi se moli za ono što je dobro za čovjeka u životu i smrti.",
        "page": 10,
        "section": "Pamti i primjenjuj",
        "id": "lekcija-002-q012"
      },
      {
        "q": "Šta se traži u završnom dijelu dove?",
        "opts": [
          "Da čovjek bude bolji od drugih samo po izgledu",
          "Da život povećava dobro, a smrt bude mir i spas od zla",
          "Da život donese samo slavu",
          "Da se sve dobije bez truda"
        ],
        "correct": 1,
        "ex": "Dova završava molbom za povećanje dobra i spas od svakog zla.",
        "page": 10,
        "section": "Pamti i primjenjuj",
        "id": "lekcija-002-q013"
      },
      {
        "q": "Koja je prva stavka na popisu „Kao muslimani trebamo”?",
        "opts": [
          "Imati iskrenu vjeru u Jednoga Boga",
          "Biti poznat u društvu",
          "Imati lijep glas",
          "Izbjegavati svaku odgovornost"
        ],
        "correct": 0,
        "ex": "Popis počinje iskrenom vjerom u Jednoga Boga.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q014"
      },
      {
        "q": "Koje su dvije stavke popisa povezane s Muhammedom, a.s.?",
        "opts": [
          "Samo znati njegovo ime i nikada ne učiti o njemu",
          "Pamtiti ime bez primjene njegovih savjeta",
          "Zanemarivati njegov primjer i savjete",
          "Slijediti ga i lijepo se odnositi prema njemu"
        ],
        "correct": 3,
        "ex": "Popis navodi slijeđenje Muhammeda, a.s., i lijep odnos prema njemu.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q015"
      },
      {
        "q": "Šta znači nijjet u izrazu „Imati dobru namjeru – nijjet”?",
        "opts": [
          "Zanimanje",
          "Nagrada",
          "Namjera",
          "Izgled"
        ],
        "correct": 2,
        "ex": "U udžbeniku je nijjet naveden uz riječ namjera.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q016"
      },
      {
        "q": "Prema čemu se, uz ostalo, trebamo lijepo odnositi prema navedenom popisu?",
        "opts": [
          "Samo prema vlastitom ugledu",
          "Prema Božijem govoru i prema duši",
          "Samo prema vlastitoj odjeći",
          "Samo prema stvarima koje posjedujemo"
        ],
        "correct": 1,
        "ex": "Popis izričito navodi lijep odnos prema Božijem govoru i prema duši.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q017"
      },
      {
        "q": "Kakvo prijateljstvo trebamo razvijati?",
        "opts": [
          "Prijateljstvo u ime Allaha, dž.š.",
          "Prijateljstvo samo radi koristi",
          "Prijateljstvo zasnovano na ponižavanju drugih",
          "Prijateljstvo samo s popularnim osobama"
        ],
        "correct": 0,
        "ex": "Među kompetencijama je razvijanje prijateljstva u ime Allaha, dž.š.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q018"
      },
      {
        "q": "U kojim se prilikama trebamo lijepo ponašati?",
        "opts": [
          "Samo kada nas nastavnik vidi",
          "Samo kada očekujemo nagradu",
          "Samo pred prijateljima",
          "U svim prilikama"
        ],
        "correct": 3,
        "ex": "Popis traži lijepo ponašanje u svim prilikama, kao i lijep odnos prema drugima.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q019"
      },
      {
        "q": "Koja je preporuka o odijevanju navedena u popisu?",
        "opts": [
          "Pratiti svaki modni trend",
          "Odjećom omalovažavati druge",
          "Pristojno se odijevati",
          "Uvijek nositi najskuplju odjeću"
        ],
        "correct": 2,
        "ex": "Naglasak je na pristojnom odijevanju.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q020"
      },
      {
        "q": "Kako trebamo postupati s lijepim i ružnim osobinama?",
        "opts": [
          "Raditi na izgledu umjesto na osobinama",
          "Lijepe razvijati, a ružne suzbijati i kontrolirati",
          "Lijepe skrivati, a ružne isticati",
          "Sve osobine smatrati nepromjenjivim"
        ],
        "correct": 1,
        "ex": "Popis završava razvijanjem lijepih te suzbijanjem i kontroliranjem ružnih osobina.",
        "page": 10,
        "section": "Kao muslimani trebamo",
        "id": "lekcija-002-q021"
      },
      {
        "q": "Koji postupak primjenjuje preporuku o lijepom odnosu prema drugima?",
        "opts": [
          "Saslušati druga i pomoći mu bez ponižavanja",
          "Ismijati druga zbog greške",
          "Pomoći samo ako nas svi gledaju",
          "Prekinuti druge čim se ne slažemo"
        ],
        "correct": 0,
        "ex": "Primjena: lijep odnos se pokazuje poštovanjem i obzirnim postupcima.",
        "page": 10,
        "section": "Kao muslimani trebamo · primjena",
        "id": "lekcija-002-q022"
      },
      {
        "q": "Na kojoj skali zadatak „Uradi, pokaži” traži procjenu vlastitih kompetencija?",
        "opts": [
          "Od 1 do 2",
          "Od 0 do 100",
          "Samo odgovorom da ili ne",
          "Od 1 do 5"
        ],
        "correct": 3,
        "ex": "Samoprocjena u udžbeniku koristi skalu od 1 do 5.",
        "page": 11,
        "section": "Uradi, pokaži",
        "id": "lekcija-002-q023"
      },
      {
        "q": "Šta treba učiniti nakon procjene vlastitih kompetencija?",
        "opts": [
          "Proglasiti procjenu nepromjenjivom",
          "Porediti samo vanjski izgled",
          "Razgovarati s drugom ili drugaricom gdje se i kako možemo popraviti",
          "Sakriti svaku slabost i odbiti razgovor"
        ],
        "correct": 2,
        "ex": "Zadatak usmjerava na razgovor i mogućnosti napredovanja.",
        "page": 11,
        "section": "Uradi, pokaži",
        "id": "lekcija-002-q024"
      },
      {
        "q": "Koja se grupa sastoji od osobina navedenih u tabeli koje se razvijaju trudom i ponašanjem?",
        "opts": [
          "Samo vanjski izgled i popularnost",
          "Marljivost, ustrajnost, dosljednost i požrtvovanost",
          "Crna kosa, plave oči i lijep glas",
          "Boja kose, visina i oblik lica"
        ],
        "correct": 1,
        "ex": "Tabela navodi marljivost, ustrajnost, dosljednost i požrtvovanost uz osobine izgleda i glasa.",
        "page": 11,
        "section": "Uradi, pokaži",
        "id": "lekcija-002-q025"
      },
      {
        "q": "Koji primjer najbolje pokazuje ustrajnost iz tabele osobina?",
        "opts": [
          "Nastaviti vježbati i nakon prve greške",
          "Odustati čim zadatak postane težak",
          "Očekivati uspjeh bez vježbanja",
          "Mijenjati cilj svaki put kada treba raditi"
        ],
        "correct": 0,
        "ex": "Primjena: ustrajnost se pokazuje nastavljanjem korisnog rada uprkos poteškoćama.",
        "page": 11,
        "section": "Uradi, pokaži · primjena",
        "id": "lekcija-002-q026"
      },
      {
        "q": "Koji primjer najbolje pokazuje dosljednost?",
        "opts": [
          "Poštovati odluku samo kada je lako",
          "Svaki dan zanemariti dogovor",
          "Obećavati jedno, a raditi suprotno",
          "Redovno postupati u skladu s dobrim odlukama"
        ],
        "correct": 3,
        "ex": "Primjena: dosljednost povezuje odluke, riječi i postupke.",
        "page": 11,
        "section": "Uradi, pokaži · primjena",
        "id": "lekcija-002-q027"
      },
      {
        "q": "Koji primjer najbolje odgovara planiranju?",
        "opts": [
          "Čekati da drugi sve urade",
          "Prisjetiti se nečega bez određivanja koraka",
          "Razmisliti o koracima kako nešto najbolje uraditi",
          "Birati samo prema boji odjeće"
        ],
        "correct": 2,
        "ex": "Vježba na stranici 11 povezuje razmišljanje o načinu rada s planiranjem.",
        "page": 11,
        "section": "Uradi, pokaži",
        "id": "lekcija-002-q028"
      },
      {
        "q": "Koje tri stvari povezujemo dopunjavanjem rečenica na stranici 11?",
        "opts": [
          "Samo ono što ne možemo promijeniti",
          "U čemu smo dobri, u čemu želimo napredovati i ko nam može pomoći",
          "Samo omiljene boje, hranu i odjeću",
          "Tuđe ocjene, izgled i zaradu"
        ],
        "correct": 1,
        "ex": "Rečenice podstiču prepoznavanje jakih strana, ciljeva i podrške.",
        "page": 11,
        "section": "Uradi, pokaži",
        "id": "lekcija-002-q029"
      },
      {
        "q": "Na šta treba staviti naglasak u intervjuu s uspješnom osobom?",
        "opts": [
          "Na ono što je bilo korisno za njen uspjeh",
          "Samo na njenu odjeću",
          "Samo na broj poznanika",
          "Na poređenje boje očiju"
        ],
        "correct": 0,
        "ex": "Zadaća traži istraživanje elemenata koji su doprinijeli uspjehu.",
        "page": 11,
        "section": "Izaberi zadaću",
        "id": "lekcija-002-q030"
      }
    ],
    "exercises": [
      {
        "title": "Ajet o onome što je dobro za nas",
        "kind": "Ajet",
        "source": "El-Bekare, 216 · odlomak iz udžbenika, str. 9",
        "parts": [
          "Ne",
          "volite",
          "nešto,",
          "a",
          "ono",
          "može",
          "biti",
          "dobro",
          "za",
          "vas;",
          "nešto",
          "volite,",
          "a",
          "ono",
          "ispadne",
          "zlo",
          "po",
          "vas",
          "Allah",
          "zna,",
          "a",
          "vi",
          "ne",
          "znate."
        ],
        "id": "lekcija-002-s001",
        "clozeId": "lekcija-002-d001"
      },
      {
        "title": "Mladost i slobodno vrijeme",
        "kind": "Hadiska poruka",
        "source": "Poruka hadisa prepričana u udžbeniku, str. 10",
        "parts": [
          "Iskoristimo",
          "mladost",
          "prije",
          "starosti",
          "i",
          "slobodno",
          "vrijeme",
          "prije",
          "zauzetosti."
        ],
        "id": "lekcija-002-s002",
        "clozeId": "lekcija-002-d002"
      },
      {
        "title": "Dova i sudbina",
        "kind": "Hadiska poruka",
        "source": "Riječi Muhammeda, a.s., prenesene u odjeljku „Pamti i primjenjuj”, str. 10",
        "parts": [
          "Sudbinu",
          "ne",
          "može",
          "promijeniti",
          "ništa",
          "doli",
          "dova."
        ],
        "id": "lekcija-002-s003",
        "clozeId": "lekcija-002-d003"
      },
      {
        "title": "Dova: vjera i oba svijeta",
        "kind": "Dova · dio 1",
        "source": "Dio dove iz „Pamti i primjenjuj” · str. 10",
        "parts": [
          "Bože,",
          "popravi",
          "mi",
          "vjeru",
          "moju,",
          "koja",
          "je",
          "osnova",
          "moja,",
          "popravi",
          "mi",
          "i",
          "ovaj",
          "svijet",
          "jer",
          "na",
          "njemu",
          "živim,",
          "popravi",
          "mi",
          "i",
          "budući",
          "svijet",
          "jer",
          "ja",
          "njemu",
          "idem."
        ],
        "id": "lekcija-002-s004",
        "clozeId": "lekcija-002-d004"
      },
      {
        "title": "Dova: život i smrt",
        "kind": "Dova · dio 2",
        "source": "Dio dove iz „Pamti i primjenjuj” · str. 10",
        "parts": [
          "Poživi",
          "me",
          "dok",
          "mi",
          "je",
          "život",
          "dobar",
          "a",
          "daj",
          "mi",
          "smrt",
          "kada",
          "mi",
          "smrt",
          "bude",
          "dobra."
        ],
        "id": "lekcija-002-s005",
        "clozeId": "lekcija-002-d005"
      },
      {
        "title": "Dova: dobro i spas od zla",
        "kind": "Dova · dio 3",
        "source": "Dio dove iz „Pamti i primjenjuj” · str. 10",
        "parts": [
          "Daj",
          "mi",
          "da",
          "život",
          "bude",
          "povećanje",
          "u",
          "svakom",
          "dobru,",
          "a",
          "moja",
          "smrt",
          "mir",
          "i",
          "spas",
          "od",
          "svakog",
          "zla."
        ],
        "id": "lekcija-002-s006",
        "clozeId": "lekcija-002-d006"
      },
      {
        "title": "Dova za lijepu sudbinu – cijeli tekst",
        "kind": "Cijela dova",
        "source": "„Pamti i primjenjuj” · str. 10",
        "parts": [
          "Bože,",
          "popravi",
          "mi",
          "vjeru",
          "moju,",
          "koja",
          "je",
          "osnova",
          "moja,",
          "popravi",
          "mi",
          "i",
          "ovaj",
          "svijet",
          "jer",
          "na",
          "njemu",
          "živim,",
          "popravi",
          "mi",
          "i",
          "budući",
          "svijet",
          "jer",
          "ja",
          "njemu",
          "idem.",
          "Poživi",
          "me",
          "dok",
          "mi",
          "je",
          "život",
          "dobar",
          "a",
          "daj",
          "mi",
          "smrt",
          "kada",
          "mi",
          "smrt",
          "bude",
          "dobra.",
          "Daj",
          "mi",
          "da",
          "život",
          "bude",
          "povećanje",
          "u",
          "svakom",
          "dobru,",
          "a",
          "moja",
          "smrt",
          "mir",
          "i",
          "spas",
          "od",
          "svakog",
          "zla."
        ],
        "id": "lekcija-002-s007",
        "clozeId": "lekcija-002-d007"
      }
    ],
    "focus": "30 pitanja: 6 iz uvoda i 24 iz dijelova nakon uvoda. Naglasak je na „Pamti i primjenjuj”, poželjnim osobinama, samoprocjeni i primjeni.",
    "notes": [
      [
        "Dova obuhvata cijeli život · str. 10",
        "Zapamti molbe za popravljanje vjere, ovog i budućeg svijeta, za život dok je dobar i smrt kada bude dobra, za povećanje dobra i spas od zla."
      ],
      [
        "Namjera i ponašanje · str. 10",
        "Nijjet znači namjera. Lijepo ponašanje treba pokazivati u svim prilikama. Razvijamo lijepe osobine, a ružne suzbijamo i kontroliramo."
      ],
      [
        "Samoprocjena i napredovanje · str. 11",
        "Procijeni kompetencije na skali 1–5. Prepoznaj jake strane, odredi u čemu želiš biti bolji/a i ko ti može pomoći. Razgovaraj o konkretnim koracima napredovanja."
      ],
      [
        "Osobine koje vježbamo · str. 11",
        "Marljivost, ustrajnost, dosljednost i požrtvovanost povezujemo s vlastitim postupcima. Zadaća podstiče istraživanje onoga što doprinosi uspjehu."
      ],
      [
        "Osnova iz uvoda · str. 9–10",
        "Gradi uspjeh na jakim stranama, moralnosti, radu i oslanjanju na Allaha. Čuvaj vrijeme od lijenosti. Hadiska poruka ističe mladost prije starosti i slobodno vrijeme prije zauzetosti. Ajet El-Bekare, 216 podsjeća da Allah zna ono što mi ne znamo."
      ]
    ],
    "competencies": [
      "Imati iskrenu vjeru u Jednoga Boga",
      "Slijediti Muhammeda, a.s.",
      "Imati dobru namjeru – nijjet",
      "Lijepo se odnositi prema Božijem govoru",
      "Lijepo se odnositi prema Muhammedu, a.s.",
      "Lijepo se odnositi prema duši",
      "Razvijati prijateljstvo u ime Allaha, dž.š.",
      "Lijepo se ponašati u svim prilikama",
      "Lijepo se odnositi prema drugima",
      "Pristojno se odijevati",
      "Razvijati lijepe osobine",
      "Suzbijati i kontrolirati ružne osobine"
    ],
    "note": "Hadiske poruke slijede način na koji ih udžbenik prenosi; nisu predstavljene kao potpuni doslovni hadisi. Dova se vježba u tri dijela i u cijelosti. Očita štamparska greška „jar” ispravljena je u „jer”.",
    "id": "lekcija-002"
  },
  {
    "title": "Čistota u duhovnosti",
    "pages": "12–16",
    "questions": [
      {
        "q": "Koje dvije vrste čistoće lekcija povezuje?",
        "opts": [
          "Samo čistoću prostora i hrane",
          "Samo vanjski izgled i urednost",
          "Čistoću tijela i čistotu duše",
          "Samo čistoću odjeće i obuće"
        ],
        "correct": 2,
        "ex": "Abdest i gusul imaju tjelesnu i duhovnu dimenziju; lekcija povezuje čistoću tijela s čuvanjem duše od grijeha.",
        "page": 12,
        "section": "Uvod",
        "ayat": false,
        "afterIntro": false,
        "id": "lekcija-003-q001"
      },
      {
        "q": "Šta znači Allahovo ime Et-Tevvab navedeno u lekciji?",
        "opts": [
          "Naziv za jednu vrstu namaza",
          "Onaj Koji prima pokajanje",
          "Onaj koji čovjeku ukida odgovornost",
          "Naziv za tjelesnu čistoću"
        ],
        "correct": 1,
        "ex": "Et-Tevvab znači Onaj Koji prima pokajanje. Čišćenje duše počinje prepoznavanjem grijeha i iskrenim pokajanjem.",
        "page": 12,
        "section": "Uvod",
        "ayat": false,
        "afterIntro": false,
        "id": "lekcija-003-q002"
      },
      {
        "q": "Ko će uspjeti prema navedenim ajetima Eš-Šems, 7–10?",
        "opts": [
          "Onaj ko očisti svoju dušu",
          "Onaj ko se samo brine o izgledu",
          "Onaj ko opravdava svaku svoju grešku",
          "Onaj ko potcjenjuje druge"
        ],
        "correct": 0,
        "ex": "Uspjeh se u navedenom odlomku veže za čišćenje duše.",
        "page": 12,
        "section": "Uvod · ajeti",
        "ayat": true,
        "afterIntro": false,
        "id": "lekcija-003-q003"
      },
      {
        "q": "Koja je suprotna posljedica navedena u odlomku Eš-Šems, 7–10?",
        "opts": [
          "Svaki put vodi istom ishodu",
          "Vanjska urednost opravdava grijehe",
          "Čovjek ne može razlikovati dobro i zlo",
          "Izgubljen je onaj ko dušu odvodi na stranputicu"
        ],
        "correct": 3,
        "ex": "Odlomak suprotstavlja čišćenje duše njenom odvođenju na stranputicu.",
        "page": 12,
        "section": "Uvod · ajeti",
        "ayat": true,
        "afterIntro": false,
        "id": "lekcija-003-q004"
      },
      {
        "q": "Koja poruka odgovara ajetu El-Bekare, 152?",
        "opts": [
          "Spominjanje Allaha nema veze s dušom",
          "Samo vanjska čistoća je važna",
          "Sjećajte se Allaha i On će se vas sjetiti",
          "Zaboravite dobra djela čim ih učinite"
        ],
        "correct": 2,
        "ex": "Ajet podstiče zikr – spominjanje i sjećanje na Allaha.",
        "page": 13,
        "section": "Uvod · ajeti",
        "ayat": true,
        "afterIntro": false,
        "id": "lekcija-003-q005"
      },
      {
        "q": "Od čega molitva odvraća prema ajetu El-‘Ankabut, 45?",
        "opts": [
          "Od odgovornosti za vlastite postupke",
          "Od razvrata i svega što je ružno",
          "Od svakog rada i učenja",
          "Od pomaganja drugima"
        ],
        "correct": 1,
        "ex": "Lekcija tumači da namaz povezuje čovjeka s Bogom, čuva od grijeha i podstiče na dobro.",
        "page": 13,
        "section": "Uvod · ajeti",
        "ayat": true,
        "afterIntro": false,
        "id": "lekcija-003-q006"
      },
      {
        "q": "Koja grupa osobina odgovara smirenoj duši?",
        "opts": [
          "Znanje, iskrenost, poniznost i skromnost",
          "Neznanje, laž, oholost i nadmenost",
          "Samo promjenjivo raspoloženje",
          "Žurba da se počini zlo"
        ],
        "correct": 0,
        "ex": "U odjeljku „Proširi znanje” smirena duša povezuje se sa znanjem, sjećanjem na Allaha i lijepim osobinama.",
        "page": 13,
        "section": "Proširi znanje",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q007"
      },
      {
        "q": "Kako je opisana duša koja kori?",
        "opts": [
          "Nikada ne prepoznaje vlastite propuste",
          "Uvijek opravdava svako zlo",
          "Brine isključivo o vanjskom izgledu",
          "Preispituje i kori sebe zbog propusta, a stanje joj se mijenja"
        ],
        "correct": 3,
        "ex": "Opis uključuje promjenjiva stanja i vjernikovo korenje vlastite duše zbog učinjenih propusta.",
        "page": 13,
        "section": "Proširi znanje",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q008"
      },
      {
        "q": "Kako šejtan djeluje na dušu sklonu zlu prema tekstu?",
        "opts": [
          "Čuva je od svakog lošeg izbora",
          "Navodi je da uvijek prizna istinu",
          "Zavarava je lažnim obećanjima i uljepšava joj zlo",
          "Podstiče je na iskrenost i skromnost"
        ],
        "correct": 2,
        "ex": "Tekst opisuje zavaravanje, lažna obećanja i prikazivanje zla i neistine kao nečega lijepog.",
        "page": 13,
        "section": "Proširi znanje",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q009"
      },
      {
        "q": "Koja zamjena osobina vodi smirenju duše prema odjeljku „Proširi znanje”?",
        "opts": [
          "Umjesto iskrenosti prikrivanje istine",
          "Umjesto oholosti poniznost, umjesto laži iskrenost",
          "Umjesto znanja neznanje, umjesto skromnosti nadmenost",
          "Umjesto pokajanja zanemarivanje propusta"
        ],
        "correct": 1,
        "ex": "Smirenje se povezuje s napuštanjem ružnih i prihvatanjem lijepih osobina.",
        "page": 13,
        "section": "Proširi znanje",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q010"
      },
      {
        "q": "Na šta ajet Ez-Zumer, 53 poziva one koji su se ogriješili?",
        "opts": [
          "Da ne gube nadu u Allahovu milost",
          "Da odustanu od traženja oprosta",
          "Da skrivaju grijehe iza tuđe krivice",
          "Da misle kako povratak dobru nije moguć"
        ],
        "correct": 0,
        "ex": "Ajet vraća nadu u Allahovu milost i oprost; lekcija ga povezuje s pokajanjem.",
        "page": 14,
        "section": "Lijepo je znati i ovo · ajeti",
        "ayat": true,
        "afterIntro": true,
        "id": "lekcija-003-q011"
      },
      {
        "q": "Kako je Allah opisan na kraju navedenog ajeta Ez-Zumer, 53?",
        "opts": [
          "Ne prima ničije pokajanje",
          "Ne zna ljudske postupke",
          "Zabranjuje traženje oprosta",
          "Mnogo prašta i milostiv je"
        ],
        "correct": 3,
        "ex": "Završetak odlomka naglašava oprost i milost.",
        "page": 14,
        "section": "Lijepo je znati i ovo · ajeti",
        "ayat": true,
        "afterIntro": true,
        "id": "lekcija-003-q012"
      },
      {
        "q": "Koja je nagrada opisana u ajetu Ta-Ha, 76?",
        "opts": [
          "Život bez ikakve odgovornosti",
          "Prednost nad drugima zbog izgleda",
          "Edenski vrtovi kroz koje teku rijeke i vječni boravak u njima",
          "Samo pohvala ljudi na ovom svijetu"
        ],
        "correct": 2,
        "ex": "Ajet opisuje Edenske vrtove i trajnost boravka u njima.",
        "page": 14,
        "section": "Lijepo je znati i ovo · ajeti",
        "ayat": true,
        "afterIntro": true,
        "id": "lekcija-003-q013"
      },
      {
        "q": "Kome je namijenjena nagrada iz ajeta Ta-Ha, 76?",
        "opts": [
          "Onima koji drugima uskraćuju nadu",
          "Onima koji se budu od grijeha očistili",
          "Onima koji se hvale svojim porijeklom",
          "Onima koji opravdavaju svaku nepravdu"
        ],
        "correct": 1,
        "ex": "Odlomak izričito povezuje nagradu s čišćenjem od grijeha.",
        "page": 14,
        "section": "Lijepo je znati i ovo · ajeti",
        "ayat": true,
        "afterIntro": true,
        "id": "lekcija-003-q014"
      },
      {
        "q": "Šta hadis u odjeljku „Lijepo je znati i ovo” ističe nasuprot šejtanovom zavođenju?",
        "opts": [
          "Allahovo opraštanje onima koji od Njega traže oprost",
          "Da je traženje oprosta beskorisno",
          "Da čovjek treba izgubiti nadu",
          "Da su propusti razlog za trajno odustajanje"
        ],
        "correct": 0,
        "ex": "U hadisu navedenom u udžbeniku naglašeno je opraštanje dok ljudi traže oprost.",
        "page": 14,
        "section": "Lijepo je znati i ovo · hadis",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q015"
      },
      {
        "q": "Koje grijehe obuhvata prva dova iz odjeljka „Učimo od Poslanika, a.s.”?",
        "opts": [
          "Samo javne grijehe",
          "Samo velike grijehe",
          "Samo grijehe učinjene davno",
          "Male i velike, ranije i kasnije, javne i tajne"
        ],
        "correct": 3,
        "ex": "Dova moli za oprost svih grijeha i izričito navodi sva tri para.",
        "page": 14,
        "section": "Učimo od Poslanika, a.s. · dove",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q016"
      },
      {
        "q": "Šta se moli za dušu u drugoj dovi iz istog odjeljka?",
        "opts": [
          "Izbjegavanje svake odgovornosti",
          "Samo tjelesna snaga",
          "Bogobojaznost i očišćenje duše",
          "Popularnost i nadmoć nad drugima"
        ],
        "correct": 2,
        "ex": "U dovi se moli za bogobojaznost i čišćenje duše, a Allah se naziva njenim Zaštitnikom i Gospodarom.",
        "page": 14,
        "section": "Učimo od Poslanika, a.s. · dove",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q017"
      },
      {
        "q": "Koji primjer povezuje ispiranje usta pri abdestu s duhovnom čistotom?",
        "opts": [
          "Voditi računa samo o tome kako nas drugi vide",
          "Čuvati govor od laži i vrijeđanja",
          "Smatrati da nakon abdesta riječi nisu važne",
          "Koristiti uvrede kada smo ljuti"
        ],
        "correct": 1,
        "ex": "Primjena zadatka „Razmisli i uradi”: tjelesnu čistoću povezujemo s odgovornošću za ono što govorimo i činimo.",
        "page": 14,
        "section": "Razmisli i uradi · primjena",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q018"
      },
      {
        "q": "Koji odgovor pokazuje poželjan cilj uz tvrdnju „Kada se naljutim, koristim uvredljive riječi”?",
        "opts": [
          "Nikad – nastojim kontrolirati govor i kada sam ljut/a",
          "Uvijek – ljutnja opravdava uvrede",
          "Ponekad – vrijeđanje je cilj vježbe",
          "Uvijek – tako pokazujem snagu"
        ],
        "correct": 0,
        "ex": "Ova stavka samoprocjene opisuje ponašanje koje treba suzbijati, za razliku od pozitivnih stavki u tabeli.",
        "page": 15,
        "section": "Razmišljaj o sebi",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q019"
      },
      {
        "q": "Šta znači emanet i kako se prema njemu treba odnositi?",
        "opts": [
          "Poklon koji uvijek moramo dobiti nazad",
          "Izgovor da odgodimo svaku obavezu",
          "Naziv za mjernu jedinicu",
          "Ukazano povjerenje koje treba ispuniti"
        ],
        "correct": 3,
        "ex": "Emanet je ukazano povjerenje (str. 16). Tabela traži da izvršavamo emanet prema onome ko nam ga povjeri.",
        "page": 16,
        "section": "Nauči nove pojmove · primjena na str. 15",
        "ayat": false,
        "afterIntro": true,
        "vocabulary": [
          "emanet"
        ],
        "id": "lekcija-003-q020"
      },
      {
        "q": "Koji postupci odgovaraju pozitivnim stavkama samoprocjene?",
        "opts": [
          "Čuvati ljutnju i izbjegavati pomirenje",
          "Uzvraćati svaku uvredu još većom uvredom",
          "Opraštati, darivati i obnavljati dobre odnose",
          "Darivati samo one koji su nas već darovali"
        ],
        "correct": 2,
        "ex": "Tabela navodi opraštanje, darivanje i onih koji nas nisu darovali te uspostavljanje narušenih odnosa.",
        "page": 15,
        "section": "Razmišljaj o sebi",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q021"
      },
      {
        "q": "Kada tabela samoprocjene posebno provjerava našu iskrenost?",
        "opts": [
          "Samo kada neko drugi odgovara za nas",
          "Kada smo u teškoj situaciji",
          "Samo kada je istinu lako reći",
          "Samo kada dobijamo pohvalu"
        ],
        "correct": 1,
        "ex": "Jedna stavka glasi da i u teškoj situaciji govorimo istinu.",
        "page": 15,
        "section": "Razmišljaj o sebi",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q022"
      },
      {
        "q": "Šta znači rahmet?",
        "opts": [
          "Božija milost",
          "Prijatelj",
          "Lijek",
          "Ukazano povjerenje"
        ],
        "correct": 0,
        "ex": "Rahmet u pojmovniku znači milost Božija.",
        "page": 16,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "rahmet"
        ],
        "id": "lekcija-003-q023"
      },
      {
        "q": "Šta znači derman?",
        "opts": [
          "Mjera za dužinu",
          "Prijatelj",
          "Lijek",
          "Odgovor"
        ],
        "correct": 2,
        "ex": "Derman u pojmovniku znači lijek.",
        "page": 16,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "derman"
        ],
        "id": "lekcija-003-q024"
      },
      {
        "q": "Šta znači akran?",
        "opts": [
          "Prijatelj",
          "Lijek",
          "Božija milost",
          "Odgovor na pitanje"
        ],
        "correct": 0,
        "ex": "Akran u pojmovniku znači prijatelj.",
        "page": 16,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "akran"
        ],
        "id": "lekcija-003-q025"
      },
      {
        "q": "Šta znači dževap?",
        "opts": [
          "Lijek",
          "Odgovor na postavljena pitanja",
          "Ukazano povjerenje",
          "Mjera za dužinu"
        ],
        "correct": 1,
        "ex": "Dževap znači odgovor na postavljena pitanja.",
        "page": 16,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "dževap"
        ],
        "id": "lekcija-003-q026"
      },
      {
        "q": "Koliko iznosi aršin prema pojmovniku u ovoj lekciji?",
        "opts": [
          "50 centimetara",
          "10 centimetara",
          "68 centimetara",
          "100 centimetara"
        ],
        "correct": 2,
        "ex": "Udžbenik na stranici 16 aršin objašnjava kao mjeru za dužinu od 68 centimetara.",
        "page": 16,
        "section": "Nauči nove pojmove",
        "ayat": false,
        "afterIntro": true,
        "vocabulary": [
          "aršin"
        ],
        "id": "lekcija-003-q027"
      },
      {
        "q": "Na šta ilahija „Uzmi abdest, klanjaj namaz” podstiče onoga ko tuguje?",
        "opts": [
          "Na vrijeđanje drugih zbog svoje tuge",
          "Na abdest, namaz, zikr i pridruživanje vjernicima",
          "Na gubljenje nade u Božiju milost",
          "Na povlačenje od svakog dobrog djela"
        ],
        "correct": 1,
        "ex": "Ilahija i pitanja za razgovor naglašavaju nadu u Božiju milost, ibadet i zajednicu vjernika.",
        "page": 16,
        "section": "Razgovor o ilahiji · tekst na str. 15",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q028"
      },
      {
        "q": "Kako počinje hadis zadat za pamćenje na stranici 16?",
        "opts": [
          "Čistoća je pola vjerovanja",
          "Vanjski izgled je cijelo vjerovanje",
          "Čistoća nije povezana s vjerovanjem",
          "Zikr je važan samo u teškoj situaciji"
        ],
        "correct": 0,
        "ex": "Prva poruka hadisa povezuje čistoću i vjerovanje.",
        "page": 16,
        "section": "Izaberi zadaću · hadis",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q029"
      },
      {
        "q": "Šta prema istom hadisu puni vagu, a šta ispunjava prostor između nebesa i Zemlje?",
        "opts": [
          "Samo vanjska urednost puni vagu i prostor",
          "Lažna obećanja pune vagu, a pohvale prostor",
          "U hadisu se ne spominju zahvala i slavljenje Allaha",
          "Elhamdulillah puni vagu, a subhanallahi velhamdulillahi ono između nebesa i Zemlje"
        ],
        "correct": 3,
        "ex": "Završni hadis ističe vrijednost zahvale Allahu i Njegovog slavljenja.",
        "page": 16,
        "section": "Izaberi zadaću · hadis",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q030"
      },
      {
        "q": "Šta voda simbolizira u kršćanstvu prema odjeljku „Saznajmo o drugima”?",
        "opts": [
          "Mjeru za vrijeme",
          "Odustajanje od duhovnosti",
          "Čišćenje grijeha",
          "Samo materijalno bogatstvo"
        ],
        "correct": 2,
        "ex": "Odjeljak opisuje vodu kao simbol čišćenja grijeha i krštenje kao duhovno pranje.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q031"
      },
      {
        "q": "Kako odjeljak „Saznajmo o drugima” opisuje Kippur?",
        "opts": [
          "Kao naziv za ilahiju",
          "Kao dan svečanog okajanja grijeha u jevrejskoj religiji",
          "Kao naziv za kršćansko krštenje",
          "Kao mjeru za dužinu"
        ],
        "correct": 1,
        "ex": "U udžbeniku je Kippur naveden kao dan okajanja grijeha.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "ayat": false,
        "afterIntro": true,
        "id": "lekcija-003-q032"
      },
      {
        "q": "S čime odjeljak na stranici 14 povezuje kršćanske molitve?",
        "opts": [
          "S ljudskim grijesima i molbom za njihov oprost",
          "Isključivo s vremenskim prilikama",
          "Samo s izborom odjeće",
          "Samo s određivanjem datuma blagdana"
        ],
        "correct": 0,
        "ex": "Odjeljak molitvu povezuje s ljudskim grijesima i traženjem oprosta.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q033"
      },
      {
        "q": "Kako se u ovom odjeljku opisuje krštenje?",
        "opts": [
          "Kao dan posta u judaizmu",
          "Kao naziv za ispovjednika",
          "Kao godišnje brojanje propisa",
          "Kao duhovno pranje, odbacivanje grijeha i ulazak u Kristovu zajednicu"
        ],
        "correct": 3,
        "ex": "Opis krštenja naglašava duhovno očišćenje i ulazak u Kristovu zajednicu.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q034"
      },
      {
        "q": "Kakav oblik ispovijedanja grijeha opisuje udžbenik?",
        "opts": [
          "Zajedničko čitanje imena blagdana",
          "Razgovor samo o tjelesnoj urednosti",
          "Tajno, individualno ispovijedanje pred službenicima Crkve",
          "Javno nabrajanje tuđih pogrešaka"
        ],
        "correct": 2,
        "ex": "Tekst opisuje pojedinačnu ispovijed pred službenicima Crkve.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q035"
      },
      {
        "q": "Koji dan je u tekstu naveden za Kippur?",
        "opts": [
          "Dvadeset sedmi dan ramazana",
          "Deseti dan jevrejske nove godine",
          "Prvi dan svake sedmice",
          "Posljednji dan svakog mjeseca"
        ],
        "correct": 1,
        "ex": "Udžbenik smješta Kippur na deseti dan jevrejske nove godine i povezuje ga s okajanjem grijeha.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q036"
      },
      {
        "q": "U kojem periodu, prema tekstu, jevrejska religija posebno naglašava čišćenje od grijeha?",
        "opts": [
          "U vrijeme posta",
          "Samo tokom putovanja",
          "Samo tokom kupovine",
          "Isključivo u vrijeme odmora"
        ],
        "correct": 0,
        "ex": "Odjeljak posebno povezuje čišćenje od grijeha s vremenom posta.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q037"
      },
      {
        "q": "Koliko propisa Tore spominje odjeljak „Saznajmo o drugima”?",
        "opts": [
          "365",
          "40",
          "27",
          "613"
        ],
        "correct": 3,
        "ex": "U tekstu na stranici 14 naveden je broj 613.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q038"
      },
      {
        "q": "Koja se knjiga spominje uz propise u dijelu o jevrejskoj religiji?",
        "opts": [
          "Evanđelje",
          "Zebur",
          "Tora",
          "Kur’an"
        ],
        "correct": 2,
        "ex": "Odjeljak govori o propisima Tore.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q039"
      },
      {
        "q": "Koja tema povezuje opis krštenja i opis Kippura u ovom odjeljku?",
        "opts": [
          "Jednak način obavljanja svih molitvi",
          "Odnos prema grijesima i duhovnom očišćenju",
          "Jednak naziv za sve obrede",
          "Isti datum održavanja"
        ],
        "correct": 1,
        "ex": "Opisani obredi se razlikuju, ali ih tekst povezuje s odnosom prema grijesima i duhovnim očišćenjem.",
        "page": 14,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-003-q040"
      }
    ],
    "exercises": [
      {
        "title": "Čišćenje duše i uspjeh",
        "kind": "Ajeti · Eš-Šems",
        "source": "Eš-Šems, 7–10 · odlomak naveden u udžbeniku, str. 12",
        "parts": [
          "Tako",
          "Mi...",
          "duše",
          "i",
          "Onoga",
          "Koji",
          "je",
          "stvori",
          "pa",
          "joj",
          "put",
          "dobra",
          "i",
          "put",
          "zla",
          "shvatljivim",
          "učini,",
          "uspjet",
          "će",
          "samo",
          "onaj",
          "ko",
          "je",
          "očisti,",
          "a",
          "bit",
          "će",
          "izgubljen",
          "onaj",
          "ko",
          "je",
          "na",
          "stranputicu",
          "odvodi!"
        ],
        "id": "lekcija-003-s001",
        "clozeId": "lekcija-003-d001"
      },
      {
        "title": "Sjećanje na Allaha",
        "kind": "Ajet · El-Bekare",
        "source": "El-Bekare, 152 · odlomak naveden u udžbeniku, str. 13",
        "parts": [
          "Sjećajte",
          "se",
          "vi",
          "Mene",
          "i",
          "Ja",
          "ću",
          "se",
          "vas",
          "sjetiti!"
        ],
        "id": "lekcija-003-s002",
        "clozeId": "lekcija-003-d002"
      },
      {
        "title": "Namaz čuva od ružnih djela",
        "kind": "Ajet · El-‘Ankabut",
        "source": "El-‘Ankabut, 45 · odlomak naveden u udžbeniku, str. 13",
        "parts": [
          "Kazuj",
          "Knjigu",
          "koja",
          "ti",
          "se",
          "objavljuje",
          "i",
          "obavljaj",
          "molitvu,",
          "molitva,",
          "zaista,",
          "odvraća",
          "od",
          "razvrata",
          "i",
          "od",
          "svega",
          "što",
          "je",
          "ružno;",
          "obavljanje",
          "molitve",
          "je",
          "najveća",
          "poslušnost!",
          "A",
          "Allah",
          "zna",
          "šta",
          "radite."
        ],
        "id": "lekcija-003-s003",
        "clozeId": "lekcija-003-d003"
      },
      {
        "title": "Nada u Allahovu milost",
        "kind": "Ajet · Ez-Zumer",
        "source": "Ez-Zumer, 53 · odlomak naveden u udžbeniku, str. 14",
        "parts": [
          "Reci:",
          "O",
          "robovi",
          "moji",
          "koji",
          "ste",
          "se",
          "prema",
          "sebi",
          "ogriješili,",
          "ne",
          "gubite",
          "nadu",
          "u",
          "Allahovu",
          "milost!",
          "Allah",
          "će,",
          "sigurno,",
          "sve",
          "grijehe",
          "oprostiti;",
          "On,",
          "doista,",
          "mnogo",
          "prašta",
          "i",
          "On",
          "je",
          "milostiv."
        ],
        "id": "lekcija-003-s004",
        "clozeId": "lekcija-003-d004"
      },
      {
        "title": "Nagrada za očišćenje od grijeha",
        "kind": "Ajet · Ta-Ha",
        "source": "Ta-Ha, 76 · odlomak naveden u udžbeniku, str. 14",
        "parts": [
          "Edenski",
          "vrtovi",
          "kroz",
          "koje",
          "će",
          "rijeke",
          "teći,",
          "u",
          "njima",
          "će",
          "oni",
          "vječno",
          "ostati",
          "i",
          "to",
          "će",
          "biti",
          "nagrada",
          "za",
          "one",
          "koji",
          "se",
          "budu",
          "od",
          "grijeha",
          "očistili."
        ],
        "id": "lekcija-003-s005",
        "clozeId": "lekcija-003-d005"
      },
      {
        "title": "Traženje oprosta",
        "kind": "Hadis · oprost",
        "source": "Hadis naveden u „Lijepo je znati i ovo” · str. 14",
        "parts": [
          "Šejtan",
          "je",
          "rekao:",
          "Tako",
          "mi",
          "Tvoje",
          "veličine,",
          "Gospodaru,",
          "neću",
          "prestati",
          "zavoditi",
          "Tvoje",
          "robove,",
          "sve",
          "dok",
          "su",
          "im",
          "duše",
          "u",
          "njihovim",
          "tijelima.",
          "A",
          "Allah,",
          "dž.š.,",
          "je",
          "na",
          "to",
          "rekao:",
          "Tako",
          "mi",
          "Moje",
          "moći",
          "i",
          "veličine,",
          "neću",
          "im",
          "prestati",
          "opraštati,",
          "sve",
          "dok",
          "budu",
          "tražili",
          "oprosta",
          "od",
          "Mene."
        ],
        "id": "lekcija-003-s006",
        "clozeId": "lekcija-003-d006"
      },
      {
        "title": "Čistoća i vrijednost zikra",
        "kind": "Hadis · čistoća",
        "source": "Hadis za pamćenje iz „Izaberi zadaću” · str. 16",
        "parts": [
          "Čistoća",
          "je",
          "pola",
          "vjerovanja,",
          "elhamdulillah",
          "neka",
          "je",
          "hvala",
          "Allahu",
          "puni",
          "vagu,",
          "a",
          "subhanallahi",
          "velhamdulillahi",
          "neka",
          "je",
          "slavljen",
          "Allah",
          "i",
          "neka",
          "je",
          "svaka",
          "hvala",
          "Allahu",
          "pune",
          "što",
          "je",
          "između",
          "nebesa",
          "i",
          "Zemlje."
        ],
        "id": "lekcija-003-s007",
        "clozeId": "lekcija-003-d007"
      },
      {
        "title": "Dova za oprost svih grijeha",
        "kind": "Dova · oprost",
        "source": "„Učimo od Poslanika, a.s.” · str. 14",
        "parts": [
          "Allahu",
          "moj,",
          "oprosti",
          "mi",
          "sve",
          "grijehe,",
          "male",
          "i",
          "velike,",
          "ranije",
          "i",
          "kasnije,",
          "javne",
          "i",
          "tajne."
        ],
        "id": "lekcija-003-s008",
        "clozeId": "lekcija-003-d008"
      },
      {
        "title": "Dova za bogobojaznost i čistu dušu",
        "kind": "Dova · duša",
        "source": "„Učimo od Poslanika, a.s.” · str. 14",
        "parts": [
          "Gospodaru",
          "moj",
          "podari",
          "duši",
          "mojoj",
          "bogobojaznost,",
          "očisti",
          "je,",
          "jer",
          "si",
          "Ti",
          "Onaj",
          "Koji",
          "je",
          "najbolje",
          "može",
          "očistiti,",
          "Ti",
          "si",
          "njen",
          "Zaštitnik",
          "i",
          "Gospodar."
        ],
        "id": "lekcija-003-s009",
        "clozeId": "lekcija-003-d009"
      },
      {
        "title": "Približavanje Allahu",
        "kind": "Predaja · blizina",
        "source": "Predaja navedena u uvodnom tekstu · str. 13",
        "parts": [
          "Kada",
          "se",
          "moj",
          "rob",
          "Meni",
          "približi",
          "za",
          "jedan",
          "pedalj,",
          "Ja",
          "se",
          "njemu",
          "približim",
          "za",
          "jedan",
          "aršin",
          "(podlakticu),",
          "a",
          "ako",
          "se",
          "on",
          "Meni",
          "približi",
          "za",
          "jedan",
          "aršin,",
          "Ja",
          "se",
          "njemu",
          "približim",
          "za",
          "jedan",
          "ručni",
          "hvat",
          "(raširenih",
          "ruku),",
          "a",
          "kad",
          "on",
          "Meni",
          "ide",
          "hodom,",
          "Ja",
          "njemu",
          "idem",
          "trčeći."
        ],
        "id": "lekcija-003-s010",
        "clozeId": "lekcija-003-d010"
      },
      {
        "title": "Povratak i pokajanje",
        "kind": "Predaja · pokajanje",
        "source": "Predaja upućena Davudu, a.s., kako je navedena u udžbeniku · str. 12",
        "parts": [
          "O",
          "Davude,",
          "kada",
          "bi",
          "oni",
          "koji",
          "su",
          "se",
          "okrenuli",
          "od",
          "Mene",
          "znali",
          "kolika",
          "je",
          "moja",
          "žudnja",
          "za",
          "njihovim",
          "povratkom",
          "i",
          "Moja",
          "želja",
          "za",
          "njihovim",
          "pokajanjem,",
          "istopili",
          "bi",
          "se",
          "od",
          "žudnje",
          "za",
          "Mnom.",
          "Ako",
          "je,",
          "Davude,",
          "ovakva",
          "Moja",
          "želja",
          "prema",
          "onima",
          "koji",
          "su",
          "se",
          "okrenuli",
          "od",
          "Mene,",
          "kakva",
          "je",
          "tek",
          "ljubav",
          "prema",
          "onima",
          "koji",
          "su",
          "mi",
          "pokorni!"
        ],
        "id": "lekcija-003-s011",
        "clozeId": "lekcija-003-d011"
      }
    ],
    "focus": "40 pitanja: 34 iz drugog dijela lekcije, ukupno 8 o značenju ajeta, 10 iz „Saznajmo o drugima” i 6 posebnih pitanja za sve nove pojmove.",
    "notes": [
      [
        "Poruke ajeta · str. 12–14",
        "Eš-Šems, 7–10: uspjeh je povezan s čišćenjem duše. El-Bekare, 152: sjećanje na Allaha. El-‘Ankabut, 45: namaz odvraća od ružnih djela. Ez-Zumer, 53: ne gubiti nadu u Allahovu milost. Ta-Ha, 76: nagrada onima koji se očiste od grijeha."
      ],
      [
        "Tri opisa duše · str. 13–14",
        "Smirena duša prihvata znanje, iskrenost, poniznost i skromnost. Duša koja kori preispituje sebe zbog propusta. Duša sklona zlu podliježe lažnim obećanjima i uljepšavanju zla."
      ],
      [
        "Oprost i dove · str. 14",
        "Hadis ističe traženje oprosta. Prva dova obuhvata male i velike, ranije i kasnije, javne i tajne grijehe. Druga moli za bogobojaznost i očišćenje duše."
      ],
      [
        "Samoprocjena ponašanja · str. 15",
        "Vježbaj suzdržavanje, opraštanje, darivanje, obnavljanje odnosa, ispunjavanje emaneta i istinu u teškim situacijama. Na tvrdnju o korištenju uvredljivih riječi kada se naljutimo poželjan cilj je „nikad”."
      ],
      [
        "Pojmovi za pamćenje · str. 16",
        "Rahmet – Božija milost; akran – prijatelj; derman – lijek; dževap – odgovor na postavljena pitanja; emanet – ukazano povjerenje. Aršin je u ovom udžbeniku opisan kao mjera od 68 centimetara."
      ],
      [
        "Ilahija i završni hadis · str. 15–16",
        "Ilahija podstiče na nadu, abdest, namaz, zikr i zajednicu vjernika. Hadis za pamćenje ističe da je čistoća pola vjerovanja te vrijednost riječi elhamdulillah i subhanallahi velhamdulillahi."
      ],
      [
        "Saznajmo o drugima: kršćanstvo · str. 14",
        "Odjeljak povezuje molitve s traženjem oprosta. Krštenje opisuje kao duhovno pranje i ulazak u Kristovu zajednicu; voda simbolizira čišćenje grijeha. Opisuje se i tajna, pojedinačna ispovijed pred službenicima Crkve."
      ],
      [
        "Saznajmo o drugima: judaizam · str. 14",
        "Čišćenje od grijeha posebno se naglašava u vrijeme posta. Kippur je opisan kao dan okajanja grijeha, desetog dana jevrejske nove godine. U tekstu se spominju Tora i 613 propisa."
      ],
      [
        "Poveži gradivo · str. 12–16",
        "Grijeh prepoznajemo, tevba je iskreno pokajanje i povratak Allahu, zikr je spominjanje i sjećanje na Njega, a namaz čuva od ružnih djela. Et-Tevvab znači Onaj Koji prima pokajanje."
      ]
    ],
    "competencies": [],
    "note": "Vježbaju se prijevodi i odlomci kako su navedeni u udžbeniku. Svaka riječ je zasebna kartica. Navodnici i izdvojene crtice izostavljeni su radi slaganja; očita štamparska greška „obavaljaj” ispravljena je u „obavljaj”. Predaje iz uvoda označene su zasebno.",
    "vocabulary": [
      "aršin",
      "rahmet",
      "akran",
      "derman",
      "dževap",
      "emanet"
    ],
    "id": "lekcija-003"
  },
  {
    "title": "Kako da završim dan",
    "pages": "17–21",
    "questions": [
      {
        "q": "Između kojih aktivnosti musliman treba uspostavljati ravnotežu prema uvodu?",
        "opts": [
          "Samo odmora i zabave",
          "Samo školskih obaveza i sporta",
          "Samo aktivnosti koje donose pohvalu",
          "Aktivnosti usmjerenih prema dunjaluku i ahiretu"
        ],
        "correct": 3,
        "ex": "Uvod traži težnju blagodatima budućeg života uz ispunjavanje misije na ovom svijetu.",
        "page": 17,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-004-q001"
      },
      {
        "q": "Koju poruku prenosi navedeni odlomak ajeta El-Hadž, 78?",
        "opts": [
          "Treba zanemariti obaveze na ovom svijetu",
          "Čovjek se ne treba truditi ni u čemu",
          "Allah u vjeri nije ništa teško propisao",
          "Vjerske obaveze nemaju nikakvu svrhu"
        ],
        "correct": 2,
        "ex": "Navod ističe da vjerski propisi čovjeku olakšavaju njegov zadatak.",
        "page": 17,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-004-q002"
      },
      {
        "q": "Kako lekcija povezuje san i namaz s odmorom?",
        "opts": [
          "Samo tijelu je potreban odmor",
          "San oporavlja tijelo, a namaz odmara dušu i srce",
          "San zamjenjuje sve namaze",
          "Namaz uklanja potrebu za snom"
        ],
        "correct": 1,
        "ex": "Uvod povezuje tjelesni oporavak sa snom i duhovno rasterećenje s namazom.",
        "page": 17,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-004-q003"
      },
      {
        "q": "Šta ističu Poslanikove riječi Bilalu „…i odmori nas njime”?",
        "opts": [
          "Namaz kao izvor odmora i duševnog rasterećenja",
          "Namaz kao zamjenu za sve dnevne poslove",
          "Potrebu da se odustane od molitve zbog umora",
          "Važnost odmora samo za tijelo"
        ],
        "correct": 0,
        "ex": "Navod „Ikameti za namaz, Bilale, i odmori nas njime!” podstiče razumijevanje namaza kao duhovnog odmora.",
        "page": 18,
        "section": "Uvod · hadis",
        "afterIntro": false,
        "id": "lekcija-004-q004"
      },
      {
        "q": "Kako udžbenik određuje vrijeme jacija-namaza?",
        "opts": [
          "Od izlaska sunca do podneva",
          "Samo u trenutku zalaska sunca",
          "Od podneva do ikindije",
          "Od nestanka večernjeg crvenila nakon akšama do pred zoru"
        ],
        "correct": 3,
        "ex": "Lekcija navodi početak nakon isteka akšamskog vremena i trajanje do pred zoru.",
        "page": 18,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-004-q005"
      },
      {
        "q": "Šta vjernik preispituje i za šta moli završavajući dan jacijom?",
        "opts": [
          "Samo planove za stjecanje ugleda",
          "Kako izbjeći sve obaveze sutradan",
          "Svoje postupke, uz zahvalnost i molbu za oprost",
          "Samo tuđe greške"
        ],
        "correct": 2,
        "ex": "Jacija je prilika za preispitivanje postupaka, zahvalnost na blagodatima i molbu za oprost.",
        "page": 18,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-004-q006"
      },
      {
        "q": "Koliko rekata ima jacija prema prikazu u udžbeniku, prije vitr-namaza?",
        "opts": [
          "13 rekata",
          "10 rekata",
          "3 rekata",
          "7 rekata"
        ],
        "correct": 1,
        "ex": "Jacija ima 4 sunneta, 4 farza i 2 sun-sunneta. Tri rekata vitra klanjaju se poslije nje.",
        "page": 18,
        "section": "Jacija-namaz",
        "afterIntro": true,
        "id": "lekcija-004-q007"
      },
      {
        "q": "Koji je tačan raspored jacijskih rekata u lekciji?",
        "opts": [
          "4 sunneta, 4 farza, 2 sun-sunneta",
          "2 sunneta, 4 farza, 4 sun-sunneta",
          "4 sunneta, 2 farza, 4 sun-sunneta",
          "3 sunneta, 3 farza, 4 sun-sunneta"
        ],
        "correct": 0,
        "ex": "Raspored 4 + 4 + 2 čini ukupno 10 rekata jacija-namaza.",
        "page": 18,
        "section": "Jacija-namaz",
        "afterIntro": true,
        "id": "lekcija-004-q008"
      },
      {
        "q": "Šta se klanja poslije jacija-namaza prema lekciji?",
        "opts": [
          "Četiri rekata sabaha",
          "Dva rekata podnevskog farza",
          "Pet rekata akšama",
          "Tri rekata vitr-namaza"
        ],
        "correct": 3,
        "ex": "Poslije jacije udžbenik navodi tri rekata vitra.",
        "page": 18,
        "section": "Jacija-namaz",
        "afterIntro": true,
        "id": "lekcija-004-q009"
      },
      {
        "q": "Šta se uči na prvom rekatu jacijskog sunneta prema tabeli?",
        "opts": [
          "Et-Tehijjatu i salavati",
          "Fatiha, sura i Kunut-dova",
          "Subhaneke, E‘uzubilla, Bismilla, Fatiha i sura",
          "Samo Bismilla i Fatiha"
        ],
        "correct": 2,
        "ex": "Tabela za prvi rekat sunneta navodi ovih pet elemenata tim redom.",
        "page": 18,
        "section": "Sunnet · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q010"
      },
      {
        "q": "Šta se uči na prvom sjedenju jacijskog sunneta?",
        "opts": [
          "Fatiha i sura",
          "Et-Tehijjatu i salavati",
          "Samo Et-Tehijjatu",
          "Samo Kunut-dova"
        ],
        "correct": 1,
        "ex": "Prvo sjedenje jacijskog sunneta u tabeli obuhvata Et-Tehijjatu i salavate.",
        "page": 18,
        "section": "Sunnet · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q011"
      },
      {
        "q": "Koje učenje razlikuje treći rekat jacijskog sunneta od trećeg rekata farza u tabelama?",
        "opts": [
          "Na trećem rekatu sunneta ponavljaju se Subhaneke i E‘uzubilla te se uz Fatihu uči i sura",
          "Na trećem rekatu farza uči se Kunut-dova",
          "Na trećem rekatu sunneta uči se samo Et-Tehijjatu",
          "Na oba treća rekata navodi se samo Bismilla"
        ],
        "correct": 0,
        "ex": "Treći rekat sunneta sadrži Subhaneke, E‘uzubillu, Bismillu, Fatihu i suru; treći rekat farza Bismillu i Fatihu.",
        "page": 18,
        "section": "Sunnet · poređenje sa str. 19",
        "afterIntro": true,
        "id": "lekcija-004-q012"
      },
      {
        "q": "Šta se uči na drugom i četvrtom rekatu jacijskog sunneta?",
        "opts": [
          "Subhaneke i Et-Tehijjatu",
          "Samo salavati",
          "Bismilla, Fatiha, sura i Kunut-dova",
          "Bismilla, Fatiha i sura"
        ],
        "correct": 3,
        "ex": "Na drugom i četvrtom rekatu sunneta tabela navodi Bismillu, Fatihu i suru.",
        "page": 18,
        "section": "Sunnet · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q013"
      },
      {
        "q": "Šta se uči na prvom sjedenju jacijskog farza?",
        "opts": [
          "Fatiha i sura",
          "Kunut-dova",
          "Et-Tehijjatu",
          "Et-Tehijjatu, salavati, dova i selam"
        ],
        "correct": 2,
        "ex": "Na prvom sjedenju farza u tabeli je navedeno Et-Tehijjatu.",
        "page": 19,
        "section": "Farz · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q014"
      },
      {
        "q": "Šta se uči na trećem i četvrtom rekatu jacijskog farza prema tabeli?",
        "opts": [
          "Fatiha i Kunut-dova",
          "Bismilla i Fatiha",
          "Bismilla, Fatiha i sura",
          "Subhaneke, E‘uzubilla i sura"
        ],
        "correct": 1,
        "ex": "Učenje na trećem i četvrtom rekatu farza u prikazu je Bismilla i Fatiha.",
        "page": 19,
        "section": "Farz · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q015"
      },
      {
        "q": "Koji je zajednički završetak na posljednjem sjedenju sunneta, farza, sun-sunneta i vitra u tabelama?",
        "opts": [
          "Et-Tehijjatu, salavati, dova i selam",
          "Samo Et-Tehijjatu",
          "Bismilla, Fatiha i sura",
          "Samo Kunut-dova i selam"
        ],
        "correct": 0,
        "ex": "Sve četiri tabele navode ovaj završetak posljednjeg sjedenja.",
        "page": 19,
        "section": "Tabele namaza · poređenje sa str. 18",
        "afterIntro": true,
        "id": "lekcija-004-q016"
      },
      {
        "q": "Koliko rekata i sjedenja ima jacija-sun-sunnet prema tabeli?",
        "opts": [
          "Četiri rekata i dva sjedenja",
          "Tri rekata i dva sjedenja",
          "Jedan rekat i jedno sjedenje",
          "Dva rekata i jedno sjedenje"
        ],
        "correct": 3,
        "ex": "Prikaz sun-sunneta sadrži prvi i drugi rekat, a zatim završno sjedenje.",
        "page": 19,
        "section": "Sun-sunnet · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q017"
      },
      {
        "q": "Na kojem se rekatu vitra uči Kunut-dova prema tabeli?",
        "opts": [
          "Na drugom, umjesto Fatihe",
          "Na završnom sjedenju, umjesto selama",
          "Na trećem, nakon Bismille, Fatihe i sure",
          "Na prvom, prije Subhaneke"
        ],
        "correct": 2,
        "ex": "Tabela trećeg rekata vitra navodi Bismillu, Fatihu, suru i Kunut-dovu.",
        "page": 19,
        "section": "Vitr · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q018"
      },
      {
        "q": "Šta se uči na prvom sjedenju vitr-namaza?",
        "opts": [
          "Samo salavati i dova",
          "Et-Tehijjatu",
          "Et-Tehijjatu i završni selam",
          "Fatiha i sura"
        ],
        "correct": 1,
        "ex": "Na prvom sjedenju vitra u tabeli se navodi Et-Tehijjatu.",
        "page": 19,
        "section": "Vitr · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q019"
      },
      {
        "q": "Koji izraz u prikazanom nijjetu označava jacija-farz?",
        "opts": [
          "salāte fardi-l-‘išāi",
          "salāte sunneti-l-‘išāi",
          "salāte sunsunneti-l-‘išāi",
          "salāte-l-vitri"
        ],
        "correct": 0,
        "ex": "Riječ fardi razlikuje ovaj nijjet od nijjeta za sunnet, sun-sunnet i vitr.",
        "page": 19,
        "section": "Nijjeti",
        "afterIntro": true,
        "id": "lekcija-004-q020"
      },
      {
        "q": "Od koga u početku prijevoda Kunut-dove tražimo pomoć i uputu?",
        "opts": [
          "Od svog ugleda",
          "Od vlastitog bogatstva",
          "Od pohvale drugih",
          "Od Allaha"
        ],
        "correct": 3,
        "ex": "Prijevod počinje obraćanjem Bogu i traženjem pomoći i upute od Njega.",
        "page": 19,
        "section": "Kunut-dova · značenje",
        "afterIntro": true,
        "id": "lekcija-004-q021"
      },
      {
        "q": "Koji odnos prema Allahu izražava prvi dio Kunut-dove?",
        "opts": [
          "Samo očekivanje koristi bez zahvalnosti",
          "Izbjegavanje svake odgovornosti",
          "Vjerovanje, pokajanje, pouzdanje i zahvalnost",
          "Nezahvalnost i odbijanje upute"
        ],
        "correct": 2,
        "ex": "U prijevodu se navode vjerovanje, pokajanje, pouzdanje, pohvala i zahvalnost Allahu.",
        "page": 19,
        "section": "Kunut-dova · značenje",
        "afterIntro": true,
        "id": "lekcija-004-q022"
      },
      {
        "q": "Kome se u drugom dijelu Kunut-dove upućuju obožavanje, namaz i sedžda?",
        "opts": [
          "Vlastitim željama",
          "Samo Allahu",
          "Svakome od koga tražimo pohvalu",
          "Samo zajednici ljudi"
        ],
        "correct": 1,
        "ex": "Drugi dio prijevoda počinje molitvenom izjavom da samo Boga obožavamo, Njemu klanjamo i Njemu padamo na sedždu.",
        "page": 20,
        "section": "Kunut-dova · značenje",
        "afterIntro": true,
        "id": "lekcija-004-q023"
      },
      {
        "q": "Koje dvije poruke stoje zajedno pri kraju Kunut-dove?",
        "opts": [
          "Nada u Allahovu milost i strah od Njegove kazne",
          "Gubitak svake nade i odustajanje od dove",
          "Oslanjanje na ugled i zanemarivanje obaveza",
          "Zahvala ljudima i odbijanje pokajanja"
        ],
        "correct": 0,
        "ex": "Dova povezuje nadu u milost i svijest o odgovornosti pred Allahom.",
        "page": 20,
        "section": "Kunut-dova · značenje",
        "afterIntro": true,
        "id": "lekcija-004-q024"
      },
      {
        "q": "S čime hadis na stranici 20 poredi klanjanje jacije u džematu?",
        "opts": [
          "S cijelom godinom provedenom u ibadetu",
          "S jednom minutom odmora",
          "S cijelim danom sna",
          "S pola noći provedene u ibadetu"
        ],
        "correct": 3,
        "ex": "U navedenom hadisu za jaciju u džematu spominje se pola noći u ibadetu.",
        "page": 20,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-004-q025"
      },
      {
        "q": "S čime isti hadis poredi klanjanje sabaha u džematu?",
        "opts": [
          "S preskakanjem ostalih obaveza",
          "S cijelim danom odmora",
          "S cijelom noći provedenom u ibadetu",
          "S četvrtinom noći u ibadetu"
        ],
        "correct": 2,
        "ex": "Drugi dio hadisa navodi cijelu noć provedenu u ibadetu.",
        "page": 20,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-004-q026"
      },
      {
        "q": "Koliko bodova tabela vježbe dodjeljuje pojedinačnom namazu, a koliko namazu u džematu?",
        "opts": [
          "Po 5 bodova za oba načina",
          "1 bod pojedinačno, 27 bodova u džematu",
          "27 bodova pojedinačno, 1 bod u džematu",
          "Po 10 bodova za oba načina"
        ],
        "correct": 1,
        "ex": "Ovo su bodovi iz učeničke tabele za praćenje namaza na stranici 20.",
        "page": 20,
        "section": "Uradi, pokaži · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q027"
      },
      {
        "q": "Koji dani su prikazani u tabeli za praćenje namaza?",
        "opts": [
          "Od ponedjeljka do petka",
          "Samo subota i nedjelja",
          "Od petka do nedjelje",
          "Samo ponedjeljak i utorak"
        ],
        "correct": 0,
        "ex": "Tabela ima pet dnevnih kolona, od ponedjeljka do petka, i kolonu za ukupan broj bodova.",
        "page": 20,
        "section": "Uradi, pokaži · tabela",
        "afterIntro": true,
        "id": "lekcija-004-q028"
      },
      {
        "q": "Čime hadis za pamćenje na stranici 21 obveseljava one koji po mraku idu u džamije?",
        "opts": [
          "Oslobađanjem od svih dnevnih poslova",
          "Materijalnim bogatstvom na ovom svijetu",
          "Pohvalom svih ljudi",
          "Potpunim svjetlom na Sudnjem danu"
        ],
        "correct": 3,
        "ex": "Hadis povezuje odlazak u džamije po tami s potpunim svjetlom na Sudnjem danu.",
        "page": 21,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-004-q029"
      },
      {
        "q": "Koji postupak neposredno odgovara poruci hadisa za pamćenje na stranici 21?",
        "opts": [
          "Namaz zamijeniti samo razgovorom o njemu",
          "Tražiti pohvalu zato što drugi nisu došli",
          "Ustrajati u odlasku u džamiju i kada je mrak",
          "Izbjegavati džamiju čim padne mrak"
        ],
        "correct": 2,
        "ex": "Primjena poruke hadisa jeste ustrajnost u odlasku na namaz, uključujući vrijeme tame.",
        "page": 21,
        "section": "Odaberi zadaću · primjena hadisa",
        "afterIntro": true,
        "id": "lekcija-004-q030"
      }
    ],
    "exercises": [
      {
        "title": "Olakšanje u vjeri",
        "kind": "Ajet · El-Hadž",
        "source": "El-Hadž, 78 · odlomak naveden u udžbeniku, str. 17",
        "parts": [
          "On",
          "vas",
          "je",
          "izabrao",
          "i",
          "u",
          "vjeri",
          "vam",
          "nije",
          "ništa",
          "teško",
          "propisao,",
          "u",
          "vjeri",
          "pretka",
          "vašeg",
          "Ibrahima."
        ],
        "id": "lekcija-004-s001",
        "clozeId": "lekcija-004-d001"
      },
      {
        "title": "Namaz kao odmor",
        "kind": "Hadis · odmor",
        "source": "Poslanikove riječi Bilalu, kako su navedene u udžbeniku · str. 18",
        "parts": [
          "Ikameti",
          "za",
          "namaz,",
          "Bilale,",
          "i",
          "odmori",
          "nas",
          "njime!"
        ],
        "id": "lekcija-004-s002",
        "clozeId": "lekcija-004-d002"
      },
      {
        "title": "Jacija i sabah u džematu",
        "kind": "Hadis · džemat",
        "source": "„Lijepo je znati i ovo” · str. 20",
        "parts": [
          "Ko",
          "klanja",
          "jaciju",
          "u",
          "džematu,",
          "kao",
          "da",
          "je",
          "pola",
          "noći",
          "proveo",
          "u",
          "ibadetu,",
          "a",
          "ko",
          "klanja",
          "sabah",
          "u",
          "džematu,",
          "kao",
          "da",
          "je",
          "cijelu",
          "noć",
          "proveo",
          "u",
          "ibadetu."
        ],
        "id": "lekcija-004-s003",
        "clozeId": "lekcija-004-d003"
      },
      {
        "title": "Potpuno svjetlo na Sudnjem danu",
        "kind": "Hadis · svjetlo",
        "source": "Hadis za pamćenje iz „Odaberi zadaću” · str. 21",
        "parts": [
          "Obraduj",
          "one",
          "koji",
          "po",
          "tami",
          "i",
          "mraku",
          "idu",
          "u",
          "džamije",
          "potpunim",
          "svjetlom",
          "na",
          "Sudnjem",
          "danu."
        ],
        "id": "lekcija-004-s004",
        "clozeId": "lekcija-004-d004"
      },
      {
        "title": "Zahvala prije spavanja",
        "kind": "Dova · spavanje",
        "source": "Dova navedena u uvodu · str. 18",
        "parts": [
          "Hvala",
          "Allahu,",
          "Koji",
          "nas",
          "nahrani",
          "i",
          "napoji,",
          "Koji",
          "Sebe",
          "učini",
          "nama",
          "dovoljnim",
          "i",
          "Koji",
          "nam",
          "se",
          "smilova.",
          "Ta,",
          "koliko",
          "je",
          "onih",
          "koji",
          "za",
          "sebe",
          "nemaju",
          "zaštitnika",
          "i",
          "skrbnika!"
        ],
        "id": "lekcija-004-s005",
        "clozeId": "lekcija-004-d005"
      },
      {
        "title": "Kunut-dova: transkripcija, dio 1",
        "kind": "Transkripcija · dio 1",
        "source": "Kunut-dova prema udžbeniku · str. 19",
        "parts": [
          "Allāhumme",
          "innā",
          "neste‘īnuke",
          "ve",
          "nestagfiruke,",
          "ve",
          "nestehdīke",
          "ve",
          "nu’minu",
          "bike,",
          "ve",
          "netūbu",
          "ilejke",
          "ve",
          "netevekkelu",
          "‘alejke,",
          "ve",
          "nusnī",
          "‘alejke-l-hajre",
          "kullehū.",
          "Neškuruke",
          "va",
          "lā",
          "nekfuruke.",
          "Ve",
          "nahle‘u",
          "ve",
          "netruku",
          "men",
          "jefdžuruke."
        ],
        "id": "lekcija-004-s006",
        "clozeId": "lekcija-004-d006"
      },
      {
        "title": "Kunut-dova: transkripcija, dio 2",
        "kind": "Transkripcija · dio 2",
        "source": "Kunut-dova prema udžbeniku · str. 19",
        "parts": [
          "Allāhumme",
          "ijjāke",
          "na‘budu",
          "ve",
          "leke",
          "nusallī",
          "ve",
          "nesdžudu,",
          "ve",
          "ilejke",
          "nes‘ā",
          "ve",
          "nahfidu.",
          "Nerdžū",
          "rahmeteke",
          "ve",
          "nahšā",
          "‘azābeke.",
          "Inne",
          "‘azābeke",
          "bi-l-kuffāri",
          "mulhik."
        ],
        "id": "lekcija-004-s007",
        "clozeId": "lekcija-004-d007"
      },
      {
        "title": "Kunut-dova: cijela transkripcija",
        "kind": "Transkripcija · cijela dova",
        "source": "Kunut-dova prema udžbeniku · str. 19",
        "parts": [
          "Allāhumme",
          "innā",
          "neste‘īnuke",
          "ve",
          "nestagfiruke,",
          "ve",
          "nestehdīke",
          "ve",
          "nu’minu",
          "bike,",
          "ve",
          "netūbu",
          "ilejke",
          "ve",
          "netevekkelu",
          "‘alejke,",
          "ve",
          "nusnī",
          "‘alejke-l-hajre",
          "kullehū.",
          "Neškuruke",
          "va",
          "lā",
          "nekfuruke.",
          "Ve",
          "nahle‘u",
          "ve",
          "netruku",
          "men",
          "jefdžuruke.",
          "Allāhumme",
          "ijjāke",
          "na‘budu",
          "ve",
          "leke",
          "nusallī",
          "ve",
          "nesdžudu,",
          "ve",
          "ilejke",
          "nes‘ā",
          "ve",
          "nahfidu.",
          "Nerdžū",
          "rahmeteke",
          "ve",
          "nahšā",
          "‘azābeke.",
          "Inne",
          "‘azābeke",
          "bi-l-kuffāri",
          "mulhik."
        ],
        "id": "lekcija-004-s008",
        "clozeId": "lekcija-004-d008"
      },
      {
        "title": "Kunut-dova: prijevod, dio 1",
        "kind": "Prijevod · dio 1",
        "source": "Kunut-dova prema udžbeniku · str. 19–20",
        "parts": [
          "Bože",
          "mi",
          "samo",
          "od",
          "Tebe",
          "pomoći",
          "tražimo",
          "i",
          "od",
          "tebe",
          "uputu",
          "tražimo.",
          "Mi",
          "Tebe",
          "vjerujemo,",
          "Tebi",
          "se",
          "s",
          "pokajanjem",
          "obraćamo,",
          "u",
          "Tebe",
          "se",
          "pouzdajemo.",
          "Tebe",
          "hvalimo",
          "svakim",
          "dobrom,",
          "zahvaljujemo",
          "Ti",
          "na",
          "Tvojim",
          "blagodatima,",
          "a",
          "nismo",
          "prema",
          "Tebi",
          "nezahvalni",
          "i",
          "nevjerni.",
          "Mi",
          "odbacujemo",
          "i",
          "ostavljamo",
          "onoga",
          "ko",
          "griješi",
          "prema",
          "Tebi."
        ],
        "id": "lekcija-004-s009",
        "clozeId": "lekcija-004-d009"
      },
      {
        "title": "Kunut-dova: prijevod, dio 2",
        "kind": "Prijevod · dio 2",
        "source": "Kunut-dova prema udžbeniku · str. 19–20",
        "parts": [
          "Bože,",
          "mi",
          "samo",
          "Tebe",
          "obožavamo,",
          "Tebi",
          "namaz",
          "klanjamo",
          "i",
          "Tebi",
          "na",
          "sedždu",
          "padamo.",
          "Tebi",
          "žurimo,",
          "za",
          "Tobom",
          "žudimo",
          "i",
          "Tebi",
          "služimo.",
          "Nadamo",
          "se",
          "Tvojoj",
          "milosti,",
          "a",
          "bojimo",
          "se",
          "Tvoje",
          "kazne.",
          "Tvoja",
          "će",
          "kazna,",
          "zaista,",
          "stići",
          "nevjernike."
        ],
        "id": "lekcija-004-s010",
        "clozeId": "lekcija-004-d010"
      },
      {
        "title": "Kunut-dova: cijeli prijevod",
        "kind": "Prijevod · cijela dova",
        "source": "Kunut-dova prema udžbeniku · str. 19–20",
        "parts": [
          "Bože",
          "mi",
          "samo",
          "od",
          "Tebe",
          "pomoći",
          "tražimo",
          "i",
          "od",
          "tebe",
          "uputu",
          "tražimo.",
          "Mi",
          "Tebe",
          "vjerujemo,",
          "Tebi",
          "se",
          "s",
          "pokajanjem",
          "obraćamo,",
          "u",
          "Tebe",
          "se",
          "pouzdajemo.",
          "Tebe",
          "hvalimo",
          "svakim",
          "dobrom,",
          "zahvaljujemo",
          "Ti",
          "na",
          "Tvojim",
          "blagodatima,",
          "a",
          "nismo",
          "prema",
          "Tebi",
          "nezahvalni",
          "i",
          "nevjerni.",
          "Mi",
          "odbacujemo",
          "i",
          "ostavljamo",
          "onoga",
          "ko",
          "griješi",
          "prema",
          "Tebi.",
          "Bože,",
          "mi",
          "samo",
          "Tebe",
          "obožavamo,",
          "Tebi",
          "namaz",
          "klanjamo",
          "i",
          "Tebi",
          "na",
          "sedždu",
          "padamo.",
          "Tebi",
          "žurimo,",
          "za",
          "Tobom",
          "žudimo",
          "i",
          "Tebi",
          "služimo.",
          "Nadamo",
          "se",
          "Tvojoj",
          "milosti,",
          "a",
          "bojimo",
          "se",
          "Tvoje",
          "kazne.",
          "Tvoja",
          "će",
          "kazna,",
          "zaista,",
          "stići",
          "nevjernike."
        ],
        "id": "lekcija-004-s011",
        "clozeId": "lekcija-004-d011"
      },
      {
        "title": "Nijjet za sunnet",
        "kind": "Nijjet · sunnet",
        "source": "Transkripcija nijjeta iz udžbenika · str. 18",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "sunneti-l-‘išāi",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-004-s012",
        "clozeId": "lekcija-004-d012"
      },
      {
        "title": "Nijjet za farz",
        "kind": "Nijjet · farz",
        "source": "Transkripcija nijjeta iz udžbenika · str. 19",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "fardi-l-‘išāi",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-004-s013",
        "clozeId": "lekcija-004-d013"
      },
      {
        "title": "Nijjet za sun-sunnet",
        "kind": "Nijjet · sun-sunnet",
        "source": "Transkripcija nijjeta iz udžbenika · str. 19",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "sunsunneti-l-‘išāi",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-004-s014",
        "clozeId": "lekcija-004-d014"
      },
      {
        "title": "Nijjet za vitr",
        "kind": "Nijjet · vitr",
        "source": "Transkripcija nijjeta iz udžbenika · str. 19",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte-l-vitri",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-004-s015",
        "clozeId": "lekcija-004-d015"
      }
    ],
    "focus": "30 pitanja: 6 iz uvoda i 24 iz dijela o jaciji, tabelama namaza, Kunut-dovi i završnim hadisima. Slaganje uključuje ajet, 3 hadisa, dovu prije spavanja, Kunut-dovu i 4 nijjeta.",
    "notes": [
      [
        "Ravnoteža i odmor · str. 17–18",
        "Brinemo o dunjaluku i ahiretu. San odmara tijelo, a namaz dušu i srce. Ajet El-Hadž, 78 govori o olakšanju u vjeri. Jacija je prilika da preispitamo postupke, zahvalimo na blagodatima i zamolimo za oprost."
      ],
      [
        "Vrijeme i broj rekata · str. 18",
        "Prema ovoj lekciji, vrijeme jacije nastupa kada nestane večernjeg crvenila i traje do pred zoru. Jacija ima 10 rekata: 4 sunneta + 4 farza + 2 sun-sunneta. Poslije nje klanjaju se 3 rekata vitra; to je ukupno 13 rekata s vitrom."
      ],
      [
        "Sunnet: zapamti razliku · str. 18",
        "Na prvom i trećem rekatu sunneta u tabeli se navode Subhaneke, E‘uzubilla, Bismilla, Fatiha i sura. Na drugom i četvrtom: Bismilla, Fatiha i sura. Na prvom sjedenju: Et-Tehijjatu i salavati."
      ],
      [
        "Farz i sun-sunnet · str. 19",
        "Na trećem i četvrtom rekatu farza tabela navodi Bismillu i Fatihu, a na prvom sjedenju samo Et-Tehijjatu. Sun-sunnet ima dva rekata i završno sjedenje."
      ],
      [
        "Vitr i završno sjedenje · str. 18–19",
        "Vitr ima tri rekata. Na trećem se navode Bismilla, Fatiha, sura i Kunut-dova. Na prvom sjedenju vitra uči se Et-Tehijjatu. Sve četiri tabele završno sjedenje prikazuju kao Et-Tehijjatu, salavati, dova i selam."
      ],
      [
        "Šta poručuje Kunut-dova · str. 19–20",
        "Od Allaha tražimo pomoć i uputu, Njemu vjerujemo, kajemo se, zahvaljujemo i u Njega se pouzdajemo. Samo Njega obožavamo, Njemu klanjamo i padamo na sedždu. Nadamo se Njegovoj milosti i bojimo se Njegove kazne."
      ],
      [
        "Hadisi za pamćenje · str. 18, 20–21",
        "Poslanikove riječi Bilalu govore o odmoru u namazu. Hadis na stranici 20 jaciju u džematu poredi s pola noći ibadeta, a sabah u džematu s cijelom noći. Hadis na stranici 21 obećava potpuno svjetlo na Sudnjem danu onima koji po mraku idu u džamije."
      ],
      [
        "Praktična vježba i dova pred san · str. 18, 20",
        "Tabela prati pet dnevnih namaza od ponedjeljka do petka: 1 bod za pojedinačno obavljanje i 27 za džemat. Dova prije spavanja izražava zahvalnost Allahu za hranu, piće, zaštitu i milost."
      ]
    ],
    "competencies": [],
    "note": "Učenje na rekatima, nijjeti i transkripcija slijede prikaz u ovom udžbeniku. Kunut-dova se slaže u dva dijela i u cijelosti, posebno transkripcija i prijevod. Svaka razmakom odvojena riječ je kartica; spojeni transkripcijski izrazi ostaju zajedno. U prijevodu je „spokajanjem” razdvojeno u „s pokajanjem”.",
    "id": "lekcija-004"
  },
  {
    "title": "Namazi u posebnim prilikama",
    "pages": "22–25",
    "questions": [
      {
        "q": "Koju zajedničku ulogu džume i bajram-namaza ističe uvod?",
        "opts": [
          "Takmičenje u vanjskom izgledu",
          "Jačanje jedinstva i zajednice muslimana",
          "Zamjenu svih individualnih obaveza",
          "Izbjegavanje druženja s drugima"
        ],
        "correct": 1,
        "ex": "Uvod ih izdvaja kao namaze koji jačaju zajednicu, jedinstvo i povezanost vjernika.",
        "page": 22,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-005-q001"
      },
      {
        "q": "Šta je hutba prema uvodu lekcije?",
        "opts": [
          "Prigodno predavanje sa savjetima, važnim pitanjima i obavijestima",
          "Naziv za završni selam",
          "Poseban naziv za abdest",
          "Naziv za mjesečni post"
        ],
        "correct": 0,
        "ex": "Hutba je važna odlika džume i bajram-namaza: njome se upućuju savjeti i obrađuju pitanja zajednice.",
        "page": 22,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-005-q002"
      },
      {
        "q": "Kada se obavlja džuma-namaz?",
        "opts": [
          "Svakog dana prije zore",
          "Subotom nakon akšama",
          "Jednom godišnje nakon ramazana",
          "Petkom u podnevsko vrijeme"
        ],
        "correct": 3,
        "ex": "Džuma je sedmični namaz koji se obavlja petkom u podnevsko vrijeme.",
        "page": 22,
        "section": "Džuma-namaz",
        "afterIntro": false,
        "id": "lekcija-005-q003"
      },
      {
        "q": "Za koga udžbenik navodi da je džuma farz?",
        "opts": [
          "Samo za imama koji drži hutbu",
          "Samo za putnike",
          "Za punoljetnu, razumnu, zdravu i slobodnu mušku osobu koja je kod kuće i može prisustvovati",
          "Za svaku osobu bez obzira na mogućnost dolaska"
        ],
        "correct": 2,
        "ex": "Udžbenik navodi ove uvjete, a za žene džumu opisuje kao dobrovoljni namaz.",
        "page": 22,
        "section": "Džuma-namaz",
        "afterIntro": false,
        "id": "lekcija-005-q004"
      },
      {
        "q": "Šta je obaveza osobe koja nije u mogućnosti klanjati džumu prema lekciji?",
        "opts": [
          "Čekati džumu naredne sedmice",
          "Obaviti podne-namaz",
          "Izostaviti sve namaze toga dana",
          "Umjesto podneva klanjati bajram"
        ],
        "correct": 1,
        "ex": "Ako osoba nije u mogućnosti klanjati džumu, lekcija navodi obavljanje podne-namaza.",
        "page": 22,
        "section": "Džuma-namaz",
        "afterIntro": false,
        "id": "lekcija-005-q005"
      },
      {
        "q": "Koji je tačan prikaz džume u lekciji?",
        "opts": [
          "4 rekata sunneta, hutba, 2 rekata farza, 4 rekata sunneta",
          "2 rekata sunneta, 4 farza, pa hutba",
          "4 farza prije hutbe i bez sunneta",
          "Samo hutba bez namaza"
        ],
        "correct": 0,
        "ex": "Farzu od dva rekata prethodi hutba, a prije i poslije farza navode se po četiri rekata sunneta.",
        "page": 22,
        "section": "Džuma-namaz",
        "afterIntro": false,
        "id": "lekcija-005-q006"
      },
      {
        "q": "S kojim namazima lekcija poredi džumanski sunnet i farz?",
        "opts": [
          "Sunnet sa sabahskim farzom, a farz s vitr-namazom",
          "Oba s bajram-namazom",
          "Oba s akšamskim farzom",
          "Sunnet s podnevskim sunnetom, a farz sa sabahskim farzom"
        ],
        "correct": 3,
        "ex": "Na stranici 23 stoji da se sunnet klanja kao podnevski sunnet, a farz kao sabahski farz.",
        "page": 23,
        "section": "Džuma · način klanjanja",
        "afterIntro": true,
        "id": "lekcija-005-q007"
      },
      {
        "q": "Koja dva dodatna namaza udžbenik opisuje kao uobičajena na našim prostorima nakon džumanskog sunneta?",
        "opts": [
          "2 rekata Ahiri-zuhri i 4 rekata Sunneti-l-vakti",
          "Samo jedan rekat nafile",
          "4 rekata Ahiri-zuhri i 2 rekata Sunneti-l-vakti",
          "3 rekata vitra i 2 rekata bajrama"
        ],
        "correct": 2,
        "ex": "Udžbenik zasebno navodi ovu uobičajenu praksu: četiri rekata Ahiri-zuhri i dva Sunneti-l-vakti.",
        "page": 23,
        "section": "Džuma · dodatna praksa",
        "afterIntro": true,
        "id": "lekcija-005-q008"
      },
      {
        "q": "Koji je tačan raspored dana obilježavanja dvaju Bajrama prema lekciji?",
        "opts": [
          "Ramazanski: prva tri dana ševvala; Kurban-bajram: 10–13. zul-hidždžeta",
          "Ramazanski: 10–13. zul-hidždžeta; Kurban-bajram: prva tri dana ševvala",
          "Oba Bajrama: prva tri dana ramazana",
          "Ramazanski: samo 9. zul-hidždžeta; Kurban-bajram: svakog petka"
        ],
        "correct": 0,
        "ex": "Ramazanski bajram traje prva tri dana ševvala, a Kurban-bajram 10., 11., 12. i 13. zul-hidždžeta.",
        "page": 23,
        "section": "Bajram-namaz",
        "afterIntro": true,
        "id": "lekcija-005-q009"
      },
      {
        "q": "Koju društvenu vrijednost ima dijeljenje kurbanskog mesa?",
        "opts": [
          "Samo isticanje nečijeg bogatstva",
          "Izbjegavanje kontakta sa zajednicom",
          "Zamjenu svih drugih obaveza",
          "Pomoć siromašnima i jačanje rodbinskih i komšijskih odnosa"
        ],
        "correct": 3,
        "ex": "Prinošenje kurbana izražava zahvalnost Allahu, a dijeljenje mesa ima i socijalnu dimenziju.",
        "page": 23,
        "section": "Bajram-namaz",
        "afterIntro": true,
        "id": "lekcija-005-q010"
      },
      {
        "q": "Kako lekcija opisuje bajram-namaz?",
        "opts": [
          "Nafilu od tri rekata nakon akšama",
          "Sedmični namaz u podnevsko vrijeme",
          "Vadžib namaz od dva rekata uz hutbu, obično oko 45 minuta nakon izlaska sunca",
          "Farz od četiri rekata prije zore"
        ],
        "correct": 2,
        "ex": "Ovo je opis bajram-namaza i njegovog uobičajenog vremena iz udžbenika.",
        "page": 23,
        "section": "Bajram-namaz",
        "afterIntro": true,
        "id": "lekcija-005-q011"
      },
      {
        "q": "Gdje se uče tri dodatna tekbira na prvom, a gdje na drugom rekatu bajram-namaza prema tabeli?",
        "opts": [
          "Na oba rekata tek poslije završnog selama",
          "Na prvom poslije Subhaneke; na drugom nakon Bismille, Fatihe i sure",
          "Na prvom umjesto Fatihe; na drugom prije nijjeta",
          "Na oba rekata samo na sjedenju"
        ],
        "correct": 1,
        "ex": "Prvi rekat: Subhaneke, tri tekbira, E‘uzubilla, Bismilla, Fatiha i sura. Drugi rekat: Bismilla, Fatiha, sura i tri tekbira.",
        "page": 24,
        "section": "Bajram · tabela",
        "afterIntro": true,
        "id": "lekcija-005-q012"
      },
      {
        "q": "Koja je vrijednost nafila-namaza prema tekstu?",
        "opts": [
          "Ukidanje potrebe za propisanim namazima",
          "Samo stjecanje pohvale drugih",
          "Zamjena svih drugih dobrih djela",
          "Jačanje veze s Allahom, oprost, više dobrih djela i duhovnih stepena"
        ],
        "correct": 3,
        "ex": "Nafile su dobrovoljni namazi kojima vjernik upotpunjuje ibadet i jača vezu s Gospodarom.",
        "page": 24,
        "section": "Nafile-namazi",
        "afterIntro": true,
        "id": "lekcija-005-q013"
      },
      {
        "q": "Koja grupa sadrži samo nafile navedene u lekciji?",
        "opts": [
          "Sabahski, podnevski i ikindijski farz",
          "Samo džuma i vitr",
          "Duha, teravih, istihara, hadže, tehijjetu-l-mesdžid i noćni namaz",
          "Džuma, bajram i podnevski farz"
        ],
        "correct": 2,
        "ex": "Udžbenik nabraja ovih šest nafila-namaza.",
        "page": 24,
        "section": "Nafile-namazi",
        "afterIntro": true,
        "id": "lekcija-005-q014"
      },
      {
        "q": "S čime udžbenik poredi način klanjanja nafila-namaza?",
        "opts": [
          "S bajramskim dodatnim tekbirima",
          "Sa sabahskim sunnetima",
          "S džumanskom hutbom",
          "S četiri rekata jacijskog farza"
        ],
        "correct": 1,
        "ex": "U prikazu ove lekcije stoji da se nafila-namazi klanjaju kao sabahski sunneti.",
        "page": 24,
        "section": "Nafile-namazi",
        "afterIntro": true,
        "id": "lekcija-005-q015"
      },
      {
        "q": "Šta izražava Poslanikov odgovor „Zar da ne budem zahvalan rob?”?",
        "opts": [
          "Zahvalnost Allahu kroz dobrovoljni ibadet",
          "Potrebu da drugi hvale njegov trud",
          "Odustajanje od ibadeta nakon oprosta",
          "Zamjenu zahvalnosti samo riječima"
        ],
        "correct": 0,
        "ex": "Odgovor objašnjava dobrovoljni ibadet kao izraz zahvalnosti.",
        "page": 24,
        "section": "Nafile-namazi · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q016"
      },
      {
        "q": "Kako povezati ajet Ibrahim, 7 s nafila-namazima?",
        "opts": [
          "Nafile znače da ne trebamo biti zahvalni",
          "Ajet poziva na zanemarivanje propisanih namaza",
          "Zahvalnost se ne može pokazati djelima",
          "Nafile mogu biti izraz zahvalnosti, a ajet zahvalnima najavljuje još više darova"
        ],
        "correct": 3,
        "ex": "Ajet „Ako budete zahvalni, Ja ću vam, zacijelo, još više dati” zadatak povezuje s koristima nafila-namaza.",
        "page": 25,
        "section": "Odaberi zadaću · ajet",
        "afterIntro": true,
        "id": "lekcija-005-q017"
      },
      {
        "q": "Šta se prema hadisu u „Lijepo je znati i ovo” posebno ističe za petak?",
        "opts": [
          "Dan bez namaza i odgovornosti",
          "Obaveza da se ne razgovara cijeli dan",
          "Kratko vrijeme u kojem se uslišava traženje dobra od Allaha",
          "Vrijeme kada treba prestati učiti dovu"
        ],
        "correct": 2,
        "ex": "Hadis govori o kratkom trenutku u petak u kojem Allah daje dobro koje musliman traži.",
        "page": 24,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q018"
      },
      {
        "q": "Kako hadis objašnjava davanje džamijama njihovog prava?",
        "opts": [
          "Klanjati samo kada nema drugih ljudi",
          "Klanjati dva rekata prije nego što se sjedne",
          "Odmah sjesti i izostaviti svaki namaz",
          "Doći samo radi razgovora"
        ],
        "correct": 1,
        "ex": "U navedenom hadisu Poslanikov odgovor je klanjanje dva rekata prije sjedanja.",
        "page": 24,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q019"
      },
      {
        "q": "Koju nadu u nagradu hadis veže za post na Dan Arefata?",
        "opts": [
          "Oprost grijeha za prošlu i iduću godinu",
          "Oprost samo za jedan trenutak",
          "Zamjenu svih budućih namaza",
          "Oslobađanje od zahvalnosti"
        ],
        "correct": 0,
        "ex": "Tako je vrijednost posta na Dan Arefata izražena u navedenom hadisu.",
        "page": 24,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q020"
      },
      {
        "q": "Koje noći navedena predaja izdvaja kao noći primanja dove?",
        "opts": [
          "Samo noć poslije ponedjeljka",
          "Samo posljednju noć svake godine",
          "Isključivo noći nakon svih putovanja",
          "Noći uoči petka i oba Bajrama"
        ],
        "correct": 3,
        "ex": "U odjeljku su izdvojene noći uoči petka i oba Bajrama.",
        "page": 24,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q021"
      },
      {
        "q": "Kada i poslije kojih namaza se uči tekbiri-tešrik prema „Pamti i primjenjuj”?",
        "opts": [
          "Samo prije bajram-namaza, prvog dana ševvala",
          "Nakon nafila, tokom cijelog ramazana",
          "Nakon svakog farz-namaza, od sabaha 9. do ikindije 13. zul-hidždžeta",
          "Samo poslije jacije, posljednjeg dana ramazana"
        ],
        "correct": 2,
        "ex": "Tekbiri-tešrik uči se poslije svakog farz-namaza od sabaha na Dan Arefata (9. zul-hidždžeta) do ikindije 13. zul-hidždžeta.",
        "page": 25,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-005-q022"
      },
      {
        "q": "Šta je misvak prema pojmovniku?",
        "opts": [
          "Štapić za čišćenje zuba od korijena drveta arak",
          "Naziv za prostor za zajednički namaz",
          "Isprava o zavještanju",
          "Naziv za geografsko mjesto"
        ],
        "correct": 0,
        "ex": "Misvak se koristi za čišćenje zuba, a u pojmovniku se navodi drvo arak.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "vocabulary": [
          "misvak"
        ],
        "id": "lekcija-005-q023"
      },
      {
        "q": "Šta znači arapska riječ salat?",
        "opts": [
          "Post",
          "Zavještanje",
          "Namaz",
          "Hutba"
        ],
        "correct": 2,
        "ex": "Salat je arapska riječ za namaz.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "salat"
        ],
        "id": "lekcija-005-q024"
      },
      {
        "q": "Ko je hatib?",
        "opts": [
          "Imam koji drži hutbu",
          "Svaki posjetilac musalle",
          "Osoba koja sastavlja geografske nazive",
          "Naziv za prostor za namaz"
        ],
        "correct": 0,
        "ex": "Hatib je imam koji drži hutbu, govor za vrijeme džuma-namaza.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "hatib"
        ],
        "id": "lekcija-005-q025"
      },
      {
        "q": "Šta je musalla prema pojmovniku?",
        "opts": [
          "Naziv za geografsko mjesto",
          "Štapić za čišćenje zuba",
          "Otvoreni prostor za zajednički namaz velikog broja klanjača",
          "Isprava o zavještanju dobra"
        ],
        "correct": 2,
        "ex": "Musalla je otvoreni prostor koji se koristi za namaz u džematu kada ima mnogo klanjača.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "vocabulary": [
          "musalla"
        ],
        "id": "lekcija-005-q026"
      },
      {
        "q": "Šta je vakufnama?",
        "opts": [
          "Štapić za čišćenje zuba",
          "Isprava o zavještanju nekog dobra za vjerske i društveno korisne svrhe",
          "Naziv za otvoreni prostor za namaz",
          "Naziv nekog geografskog mjesta"
        ],
        "correct": 1,
        "ex": "Vakufnama je isprava o zavještanju dobra u vjerske, prosvjetne, zdravstvene, socijalne, saobraćajne i dobrotvorne svrhe.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "vakufnama"
        ],
        "id": "lekcija-005-q027"
      },
      {
        "q": "Šta je toponim?",
        "opts": [
          "Arapska riječ za namaz",
          "Naziv nekog geografskog mjesta",
          "Isprava o zavještanju dobra",
          "Imam koji drži hutbu"
        ],
        "correct": 1,
        "ex": "Toponim je naziv nekog geografskog mjesta.",
        "page": 25,
        "section": "Novi pojmovi",
        "afterIntro": true,
        "ayat": false,
        "vocabulary": [
          "toponim"
        ],
        "id": "lekcija-005-q028"
      },
      {
        "q": "Koje koristi noćnog namaza ističe hadis za pamćenje na kraju lekcije?",
        "opts": [
          "Zamjenu svih oblika pomoći drugima",
          "Približavanje Gospodaru, brisanje grijeha i sprečavanje griješenja",
          "Ukidanje obaveze dnevnih namaza",
          "Isključivo stjecanje tjelesne snage"
        ],
        "correct": 1,
        "ex": "Noćni namaz je opisan kao običaj dobrih ljudi i način približavanja Gospodaru i čuvanja od grijeha.",
        "page": 25,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-005-q029"
      },
      {
        "q": "Koji par mjesta zajedničke molitve odgovara odjeljku „Saznajmo o drugima”?",
        "opts": [
          "Crkva u kršćanstvu i sinagoga u judaizmu",
          "Sinagoga u kršćanstvu i crkva u judaizmu",
          "Musalla u obje religije kao jedino mjesto molitve",
          "Vakufnama u kršćanstvu i misvak u judaizmu"
        ],
        "correct": 0,
        "ex": "Odjeljak spominje okupljanje kršćana u crkvama i vjerske obrede u sinagogama u judaizmu.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-005-q030"
      },
      {
        "q": "Koji dan odjeljak navodi kao sveti i svečani dan za kršćane?",
        "opts": [
          "Nedjelju",
          "Subotu",
          "Petak",
          "Utorak"
        ],
        "correct": 0,
        "ex": "Odjeljak na stranici 25 izdvaja nedjelju kod kršćana.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q031"
      },
      {
        "q": "Kako se u tekstu još naziva euharistijsko slavlje?",
        "opts": [
          "Šabat",
          "Minjan",
          "Hutba",
          "Sveta misa"
        ],
        "correct": 3,
        "ex": "Euharistijsko slavlje u odjeljku je nazvano i svetom misom.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q032"
      },
      {
        "q": "Čemu služi molitva prošnje prema podjeli u udžbeniku?",
        "opts": [
          "Isključivo traženju oprosta",
          "Određivanju vremena bogoslužja",
          "Iskazivanju potreba",
          "Samo zahvaljivanju na darovima"
        ],
        "correct": 2,
        "ex": "Molitvom prošnje vjernik iskazuje svoje potrebe.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q033"
      },
      {
        "q": "Koji oblik molitve u tekstu odgovara zahvaljivanju na darovima?",
        "opts": [
          "Naziv minjan",
          "Molitva zahvalnosti",
          "Molitva prošnje",
          "Molitva zadovoljštine"
        ],
        "correct": 1,
        "ex": "Molitva zahvalnosti izražava zahvalnost za primljene darove.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q034"
      },
      {
        "q": "Šta izražava molitva klanjanja prema tekstu?",
        "opts": [
          "Priznavanje ovisnosti o Bogu",
          "Samo nabrajanje vlastitih potreba",
          "Isključivo molbu za oprost grijeha",
          "Određivanje naziva blagdana"
        ],
        "correct": 0,
        "ex": "U navedenoj podjeli molitva klanjanja znači priznavanje ovisnosti o Bogu.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q035"
      },
      {
        "q": "Koja je svrha molitve zadovoljštine u navedenoj podjeli?",
        "opts": [
          "Samo zahvalnost za darove",
          "Odabir dana zajedničke molitve",
          "Nabrajanje članova zajednice",
          "Traženje oprosta za počinjene grijehe"
        ],
        "correct": 3,
        "ex": "Udžbenik zadovoljštinu objašnjava kao traženje oprosta za grijehe.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q036"
      },
      {
        "q": "Šta je šabat i s kojim je danom povezan u tekstu?",
        "opts": [
          "Sedmična muslimanska molitva, petak",
          "Naziv za večernju molitvu svakog dana",
          "Sveti dan sljedbenika judaizma, subota",
          "Kršćansko euharistijsko slavlje, nedjelja"
        ],
        "correct": 2,
        "ex": "Šabat je u tekstu povezan sa subotom i okupljanjem jevrejskih vjernika u sinagogama.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q037"
      },
      {
        "q": "Koliko puta dnevno se jevrejski vjernici mole prema odjeljku?",
        "opts": [
          "Pet puta",
          "Tri puta",
          "Jednom",
          "Dva puta"
        ],
        "correct": 1,
        "ex": "Tekst navodi tri dnevne molitve: jutarnju, poslijepodnevnu i večernju.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q038"
      },
      {
        "q": "Koji je tačan raspored utemeljitelja dnevnih molitava prema predaji navedenoj u udžbeniku?",
        "opts": [
          "Jutarnja – Abraham; poslijepodnevna – Izak; večernja – Jakov",
          "Jutarnja – Jakov; poslijepodnevna – Abraham; večernja – Izak",
          "Jutarnja – Izak; poslijepodnevna – Jakov; večernja – Abraham",
          "Sve tri se u tekstu povezuju samo s Abrahamom"
        ],
        "correct": 0,
        "ex": "Tekst povezuje jutarnju molitvu s Abrahamom (Ibrahimom), poslijepodnevnu s Izakom (Ishakom), a večernju s Jakovom (Jakubom).",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q039"
      },
      {
        "q": "Koji se pojam u odjeljku povezuje sa zajedničkom molitvom u judaizmu?",
        "opts": [
          "Hutba",
          "Euharistija",
          "Vakufnama",
          "Minjan"
        ],
        "correct": 3,
        "ex": "U odjeljku na stranici 25 pojam minjan povezuje se sa zajedničkom molitvom u judaizmu.",
        "page": 25,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "ayat": false,
        "id": "lekcija-005-q040"
      }
    ],
    "exercises": [
      {
        "title": "Zahvalnost i povećanje blagodati",
        "kind": "Ajet · Ibrahim",
        "source": "Ibrahim, 7 · odlomak naveden u „Odaberi zadaću”, str. 25",
        "parts": [
          "Ako",
          "budete",
          "zahvalni,",
          "Ja",
          "ću",
          "vam,",
          "zacijelo,",
          "još",
          "više",
          "dati."
        ],
        "id": "lekcija-005-s001",
        "clozeId": "lekcija-005-d001"
      },
      {
        "title": "Priprema i ponašanje na džumi",
        "kind": "Hadis · džuma",
        "source": "Hadis naveden u odjeljku „Džuma-namaz” · str. 22",
        "parts": [
          "Ko",
          "se",
          "petkom",
          "okupa,",
          "upotrijebi",
          "misvak,",
          "namiriše",
          "se,",
          "ako",
          "ima",
          "miris",
          "i",
          "obuče",
          "najljepše",
          "odijelo,",
          "a",
          "zatim",
          "dođe",
          "na",
          "džumu",
          "i,",
          "ne",
          "prekoračivši",
          "preko",
          "ljudi",
          "klanja",
          "ono",
          "što",
          "je",
          "Allah",
          "naredio,",
          "šuti",
          "kad",
          "imam",
          "izađe",
          "na",
          "minber",
          "pa",
          "sve",
          "dok",
          "ne",
          "završi",
          "namaz,",
          "to",
          "će",
          "mu",
          "biti",
          "otkup",
          "za",
          "ono",
          "što",
          "je",
          "pogriješio",
          "između",
          "te",
          "i",
          "prošle",
          "džume."
        ],
        "id": "lekcija-005-s002",
        "clozeId": "lekcija-005-d002"
      },
      {
        "title": "Zadovoljstvo i oprost nakon posta",
        "kind": "Hadisi-kudsij · Bajram",
        "source": "Navod označen kao hadisi-kudsij u udžbeniku · str. 23",
        "parts": [
          "O",
          "meleki",
          "moji,",
          "svjedočite",
          "da",
          "sam",
          "im",
          "zbog",
          "sevaba",
          "za",
          "njihov",
          "post",
          "darovao",
          "Moje",
          "zadovoljstvo",
          "i",
          "oprost."
        ],
        "id": "lekcija-005-s003",
        "clozeId": "lekcija-005-d003"
      },
      {
        "title": "Zahvalan rob",
        "kind": "Hadis · zahvalnost",
        "source": "Poslanikov odgovor naveden u „Nafile-namazi” · str. 24",
        "parts": [
          "Zar",
          "da",
          "ne",
          "budem",
          "zahvalan",
          "rob?"
        ],
        "id": "lekcija-005-s004",
        "clozeId": "lekcija-005-d004"
      },
      {
        "title": "Trenutak u petak",
        "kind": "Hadis · petak",
        "source": "„Lijepo je znati i ovo” · str. 24",
        "parts": [
          "U",
          "petak",
          "ima",
          "trenutak,",
          "musliman",
          "ga",
          "neće",
          "pogoditi",
          "tražeći",
          "u",
          "njemu",
          "dobro",
          "od",
          "Allaha,",
          "a",
          "da",
          "mu",
          "to",
          "ne",
          "dadne.",
          "To",
          "je",
          "kratko",
          "vrijeme."
        ],
        "id": "lekcija-005-s005",
        "clozeId": "lekcija-005-d005"
      },
      {
        "title": "Pravo džamije",
        "kind": "Hadis · dva rekata",
        "source": "Navod s razgovorom iz „Lijepo je znati i ovo” · str. 24",
        "parts": [
          "Džamijama",
          "dajte",
          "njihovo",
          "pravo!",
          "Prisutni",
          "upitaše:",
          "A",
          "šta",
          "je",
          "njihovo",
          "pravo,",
          "Allahov",
          "Poslaniče?",
          "Poslanik",
          "odgovori:",
          "Da",
          "se",
          "klanjaju",
          "dva",
          "rekata",
          "prije",
          "nego",
          "što",
          "se",
          "sjedne."
        ],
        "id": "lekcija-005-s006",
        "clozeId": "lekcija-005-d006"
      },
      {
        "title": "Post na Dan Arefata",
        "kind": "Hadis · Arefat",
        "source": "„Lijepo je znati i ovo” · str. 24",
        "parts": [
          "Post",
          "na",
          "Dan",
          "Arefata,",
          "vjerujem",
          "i",
          "nadam",
          "se,",
          "da",
          "će",
          "Allah",
          "za",
          "njega",
          "oprostiti",
          "grijehe",
          "za",
          "prošlu",
          "i",
          "iduću",
          "godinu."
        ],
        "id": "lekcija-005-s007",
        "clozeId": "lekcija-005-d007"
      },
      {
        "title": "Noći primanja dove",
        "kind": "Hadis · noći dove",
        "source": "Navod iz „Lijepo je znati i ovo” · str. 24",
        "parts": [
          "Noći",
          "u",
          "kojima",
          "se",
          "dova",
          "prima",
          "su",
          "noći",
          "uoči",
          "petka",
          "i",
          "oba",
          "Bajrama."
        ],
        "id": "lekcija-005-s008",
        "clozeId": "lekcija-005-d008"
      },
      {
        "title": "Vrijednost noćnog namaza",
        "kind": "Hadis · noćni namaz",
        "source": "Hadis za pamćenje iz „Odaberi zadaću” · str. 25",
        "parts": [
          "Nastojte",
          "klanjati",
          "noćni",
          "namaz,",
          "jer",
          "je",
          "to",
          "običaj",
          "dobrih",
          "ljudi",
          "koji",
          "su",
          "bili",
          "prije",
          "vas,",
          "a",
          "i",
          "način",
          "približavanja",
          "vašem",
          "Gospodaru.",
          "Time",
          "se",
          "brišu",
          "i",
          "dokidaju",
          "grijesi",
          "i",
          "sprečava",
          "griješenje."
        ],
        "id": "lekcija-005-s009",
        "clozeId": "lekcija-005-d009"
      },
      {
        "title": "Nafile u kući",
        "kind": "Hadiska poruka · bereket",
        "source": "Poruka prepričana u odjeljku „Nafile-namazi” · str. 24",
        "parts": [
          "Nafile",
          "koje",
          "obavljamo",
          "u",
          "kući",
          "priskrbljuju",
          "bereket."
        ],
        "id": "lekcija-005-s010",
        "clozeId": "lekcija-005-d010"
      },
      {
        "title": "Tekbiri-tešrik",
        "kind": "Tekbiri-tešrik",
        "source": "Transkripcija iz „Pamti i primjenjuj” · str. 25",
        "parts": [
          "Allāhu",
          "ekber,",
          "Allāhu",
          "ekber,",
          "lā",
          "ilāhe",
          "illallāhu,",
          "vallāhu",
          "ekber,",
          "Allāhu",
          "ekber",
          "ve",
          "lillāhi-l-hamd."
        ],
        "id": "lekcija-005-s011",
        "clozeId": "lekcija-005-d011"
      },
      {
        "title": "Nijjet za džumanski sunnet prije farza",
        "kind": "Nijjet · Džuma · sunnet",
        "source": "Transkripcija nijjeta iz udžbenika · str. 23",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "sunneti-l-džumu‘ati",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s012",
        "clozeId": "lekcija-005-d012"
      },
      {
        "title": "Nijjet za džumanski farz",
        "kind": "Nijjet · Džuma · farz",
        "source": "Transkripcija nijjeta iz udžbenika · str. 23",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "fardi-l-džumu‘ati",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s013",
        "clozeId": "lekcija-005-d013"
      },
      {
        "title": "Nijjet za džumanski sunnet poslije farza",
        "kind": "Nijjet · Džuma · sun-sunnet",
        "source": "Transkripcija nijjeta iz udžbenika · str. 23",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "sunsunneti-l-džumu‘ati",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s014",
        "clozeId": "lekcija-005-d014"
      },
      {
        "title": "Nijjet za Ahiri-zuhri",
        "kind": "Nijjet · Ahiri-zuhri",
        "source": "Transkripcija nijjeta iz udžbenika · str. 23",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "ahiri",
          "zuhri",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s015",
        "clozeId": "lekcija-005-d015"
      },
      {
        "title": "Nijjet za Sunneti-l-vakti",
        "kind": "Nijjet · Sunneti-l-vakti",
        "source": "Transkripcija nijjeta iz udžbenika · str. 23",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "sunneti-l-vakti",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s016",
        "clozeId": "lekcija-005-d016"
      },
      {
        "title": "Nijjet za Ramazanski bajram",
        "kind": "Nijjet · Ramazanski bajram",
        "source": "Transkripcija nijjeta iz udžbenika · str. 24",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "‘idi-l-fitri",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s017",
        "clozeId": "lekcija-005-d017"
      },
      {
        "title": "Nijjet za Kurban-bajram",
        "kind": "Nijjet · Kurban-bajram",
        "source": "Transkripcija nijjeta iz udžbenika · str. 24",
        "parts": [
          "Nevejtu",
          "en",
          "usallije",
          "lillāhi",
          "te‘ālā",
          "salāte",
          "‘idi-l-adhā",
          "edāen",
          "mustakbile-l-kibleti,",
          "Allāhu",
          "ekber!"
        ],
        "id": "lekcija-005-s018",
        "clozeId": "lekcija-005-d018"
      }
    ],
    "focus": "40 pitanja: 6 iz uvoda i osnovnog dijela o džumi, a 34 iz ostatka lekcije. Uključeno je 11 pitanja iz „Saznajmo o drugima” i 6 posebnih pitanja za sve nove pojmove.",
    "notes": [
      [
        "Džuma i hutba · str. 22–23",
        "Džuma se obavlja petkom u podnevsko vrijeme. Hutba prethodi farzu od dva rekata. Prije i poslije farza klanjaju se po četiri rekata sunneta. Sunnet se poredi s podnevskim sunnetom, a farz sa sabahskim farzom. Ko ne može klanjati džumu obavlja podne."
      ],
      [
        "Uvjeti i dodatna praksa · str. 22–23",
        "Udžbenik džumu navodi kao farz za punoljetnu, razumnu, zdravu i slobodnu mušku osobu koja je kod kuće i može prisustvovati; za žene kao dobrovoljni namaz. Zasebno opisuje uobičajenu praksu na našim prostorima: četiri rekata Ahiri-zuhri i dva Sunneti-l-vakti."
      ],
      [
        "Dva Bajrama · str. 23",
        "Ramazanski bajram: prva tri dana ševvala, nakon ramazana. Kurban-bajram: 10–13. zul-hidždžeta. Kurbansko meso dijeli se radi pomoći siromašnima te jačanja rodbinskih i komšijskih odnosa. Bajramski sunneti u tekstu uključuju kupanje, miris, lijepu odjeću, tekbire te odlazak jednim, a povratak drugim putem."
      ],
      [
        "Kako se klanja bajram · str. 23–24",
        "Prema lekciji, bajram-namaz je vadžib, ima dva rekata uz hutbu i obično se klanja oko 45 minuta nakon izlaska sunca. Na prvom rekatu tri dodatna tekbira dolaze poslije Subhaneke; na drugom nakon Bismille, Fatihe i sure. Na sjedenju: Et-Tehijjatu, salavati, dova i selam."
      ],
      [
        "Nafile i zahvalnost · str. 24–25",
        "Nafile su dobrovoljni namazi koji jačaju vezu s Allahom, povećavaju dobra djela i duhovne stepene. Popis obuhvata duha, teravih, istihara, hadže, tehijjetu-l-mesdžid i noćni namaz. U ovoj lekciji način klanjanja poredi se sa sabahskim sunnetima. Ajet Ibrahim, 7 povezuje zahvalnost s još većim darovima."
      ],
      [
        "Hadisi za pamćenje · str. 24–25",
        "Zapamti poruke o zahvalnom robu, posebnom trenutku petkom, dva rekata prije sjedanja u džamiji, postu na Dan Arefata i noćima uoči petka i Bajrama. Završni hadis ističe noćni namaz kao približavanje Gospodaru i čuvanje od grijeha."
      ],
      [
        "Tekbiri-tešrik · str. 25",
        "Uči se nakon svakog farz-namaza od sabaha na Dan Arefata, 9. zul-hidždžeta, do ikindije 13. zul-hidždžeta. Tekst za pamćenje nalazi se među vježbama slaganja."
      ],
      [
        "Novi pojmovi · str. 25",
        "Misvak: štapić za čišćenje zuba od korijena araka. Salat: namaz. Hatib: imam koji drži hutbu. Musalla: otvoreni prostor za zajednički namaz. Vakufnama: isprava o zavještanju dobra za vjerske i različite društveno korisne svrhe. Toponim: naziv geografskog mjesta."
      ],
      [
        "Saznajmo o drugima: kršćanstvo · str. 25",
        "Nedjelja je u odjeljku izdvojena kao sveti i svečani dan. Zajedničko bogoslužje održava se u crkvama; euharistijsko slavlje naziva se i svetom misom."
      ],
      [
        "Četiri oblika molitve · str. 25",
        "Prošnja: iskazivanje potreba. Zahvalnost: zahvaljivanje na darovima. Klanjanje: priznavanje ovisnosti o Bogu. Zadovoljština: traženje oprosta za grijehe."
      ],
      [
        "Saznajmo o drugima: judaizam · str. 25",
        "Sinagoga je mjesto zajedničkih obreda. Šabat je subota. Tekst sa zajedničkom molitvom povezuje pojam minjan. Navodi tri dnevne molitve: jutarnju uz Abrahama (Ibrahima), poslijepodnevnu uz Izaka (Ishaka), a večernju uz Jakova (Jakuba)."
      ]
    ],
    "competencies": [],
    "note": "Prikaz namaza, nijjeti i transkripcija slijede ovaj udžbenik. Navodi hadisa preneseni su iz lekcije; rečenica o nafilama u kući označena je kao prepričana hadiska poruka. Svaka razmakom odvojena riječ je kartica, a spojeni transkripcijski izrazi ostaju zajedno.",
    "vocabulary": [
      "misvak",
      "salat",
      "hatib",
      "musalla",
      "vakufnama",
      "toponim"
    ],
    "id": "lekcija-005"
  },
  {
    "title": "Upoznajmo zakon Božiji",
    "pages": "26–28",
    "questions": [
      {
        "q": "Šta je čovjekov zadatak kao Allahovog namjesnika na Zemlji prema uvodu?",
        "opts": [
          "Prepustiti brigu o Zemlji samo drugima",
          "Čuvati red i ravnotežu",
          "Mijenjati red prema svakom svom hiru",
          "Zanemariti posljedice svojih postupaka"
        ],
        "correct": 1,
        "ex": "Allah je ustanovio harmoniju, a čovjeka zadužio da čuva red i ravnotežu.",
        "page": 26,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-006-q001"
      },
      {
        "q": "Šta ajet Er-Rum, 41 povezuje s metežom na kopnu i moru?",
        "opts": [
          "Ljudska djela, čije posljedice ljudi trebaju iskusiti da bi se popravili",
          "Samo prirodne pojave bez ljudske odgovornosti",
          "Isključivo postupke ranijih naroda",
          "Uspješno čuvanje reda i ravnoteže"
        ],
        "correct": 0,
        "ex": "Ajet upozorava na posljedice onoga što ljudi rade i poziva na popravljanje.",
        "page": 26,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-006-q002"
      },
      {
        "q": "Šta se u ajetu El-Ma’ida, 3 kaže o vjeri?",
        "opts": [
          "Da tek treba dobiti osnovne upute",
          "Da se odnosi samo na jedan narod",
          "Da čovjek više nema odgovornosti",
          "Da je usavršena, blagodat upotpunjena i islam odabran kao vjera"
        ],
        "correct": 3,
        "ex": "Navod ističe savršenstvo vjere i upotpunjenje Allahove blagodati.",
        "page": 26,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-006-q003"
      },
      {
        "q": "Kako ajet El-En’am, 115 opisuje riječi Gospodara?",
        "opts": [
          "Kao pravila samo za ranije narode",
          "Kao savjete bez veze s pravdom",
          "Kao vrhunac istine i pravde",
          "Kao mišljenje jedne skupine ljudi"
        ],
        "correct": 2,
        "ex": "Navod glasi: „Riječi Gospodara tvoga su vrhunac istine i pravde...”",
        "page": 26,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-006-q004"
      },
      {
        "q": "Šta lekcija zaključuje iz ajeta El-Ma’ida, 48 o ranijim narodima?",
        "opts": [
          "Među vjerozakonima nema nikakvih sličnosti",
          "I njima je propisan vjerozakon, pa postoje sličnosti i razlike među vjerozakonima islama, judaizma i kršćanstva",
          "Samo je jedan narod ikada dobio vjerozakon",
          "Svi vjerozakoni su potpuno jednaki u svim pojedinostima"
        ],
        "correct": 1,
        "ex": "Uvod navodi da je Allah i ranijim narodima propisivao zakon i pravac.",
        "page": 26,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-006-q005"
      },
      {
        "q": "Šta je Šerijat prema lekciji i kakav učinak ima njegova primjena?",
        "opts": [
          "Božiji zakon koji uređuje sve oblasti djelovanja, približava pojedinca Bogu i doprinosi pravednom društvu",
          "Samo zbir običaja o odijevanju",
          "Samo pravilo izbora vladara",
          "Zakon namijenjen isključivo trgovini"
        ],
        "correct": 0,
        "ex": "Šerijat je opisan kao savršen sistem propisa koji obuhvata sve oblasti ljudskog djelovanja.",
        "page": 26,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-006-q006"
      },
      {
        "q": "Koji opis Kur’ana odgovara odjeljku „Pamti i primjenjuj”?",
        "opts": [
          "Zbir mišljenja pravnika zapisan tokom jedne godine",
          "Poslanikovi postupci i prešutna odobrenja",
          "Zbir analognih rješenja nastao nakon Poslanika",
          "Allahov govor zapisan u Mushafu, objavljen Muhammedu, a.s., na arapskom jeziku tokom 23 godine"
        ],
        "correct": 3,
        "ex": "Kur’an je nadnaravan Allahov govor, objavljen posljednjem Božijem poslaniku u periodu od 23 godine.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kur’an",
        "afterIntro": true,
        "id": "lekcija-006-q007"
      },
      {
        "q": "Koje mjesto Kur’an zauzima u islamskom zakonodavstvu?",
        "opts": [
          "Ima samo historijski značaj",
          "Važi samo kada nema mišljenja pravnika",
          "Osnovni je izvor i temelj s najvišom pravnom snagom",
          "Dolazi nakon kijasa"
        ],
        "correct": 2,
        "ex": "Lekcija izričito navodi najvišu pravnu snagu Kur’ana.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kur’an",
        "afterIntro": true,
        "id": "lekcija-006-q008"
      },
      {
        "q": "Kako Kur’an, prema lekciji, najčešće iznosi pravne propise?",
        "opts": [
          "Uvijek navodi samo analogije",
          "Kroz osnovne upute, propise i savjete, a detaljno u ograničenom broju pitanja",
          "Svako pitanje razrađuje do najsitnijeg detalja",
          "Sadrži samo historijske priče bez uputa"
        ],
        "correct": 1,
        "ex": "Opći i načelni način iznošenja propisa najbrojniji je u Kur’anu.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kur’an",
        "afterIntro": true,
        "id": "lekcija-006-q009"
      },
      {
        "q": "Šta omogućava opći i načelni način predstavljanja kur’anskih propisa?",
        "opts": [
          "Njihovu upotrebu u svim vremenima i na svim prostorima",
          "Primjenu samo u vremenu objavljivanja",
          "Primjenu samo na jednom području",
          "Zanemarivanje svih načela pri tumačenju"
        ],
        "correct": 0,
        "ex": "Udžbenik povezuje ovaj način izlaganja s primjenjivošću u različitim vremenima i prostorima.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kur’an",
        "afterIntro": true,
        "id": "lekcija-006-q010"
      },
      {
        "q": "Šta obuhvata sunnet kao izvor Božijeg zakona?",
        "opts": [
          "Isključivo tekst zapisan u Mushafu",
          "Samo saglasnost kasnijih pravnika",
          "Samo običaje pojedinog naroda",
          "Muhammedov, a.s., govor, postupke i prešutna odobrenja, a nije Kur’an"
        ],
        "correct": 3,
        "ex": "Sunnet obuhvata ono što je preneseno od Poslanika, a.s., a nije Kur’an.",
        "page": 27,
        "section": "Pamti i primjenjuj · Sunnet",
        "afterIntro": true,
        "id": "lekcija-006-q011"
      },
      {
        "q": "Koje mjesto i ulogu ima sunnet kao pravni izvor?",
        "opts": [
          "Treće mjesto, zasnovano samo na kijasima",
          "Nema ulogu u tumačenju propisa",
          "Drugo mjesto: pojašnjava Kur’an i obrađuje i neka pitanja o kojima Kur’an ne govori",
          "Prvo mjesto, iznad Kur’ana"
        ],
        "correct": 2,
        "ex": "Sunnet je drugi izvor, tumačenje i praktična primjena Kur’ana, u okviru njegovih principa.",
        "page": 27,
        "section": "Pamti i primjenjuj · Sunnet",
        "afterIntro": true,
        "id": "lekcija-006-q012"
      },
      {
        "q": "Gdje se nalaze pojašnjenja broja rekata, načina klanjanja te vrsta i visine zekata?",
        "opts": [
          "Isključivo u načinu izbora halife",
          "U sunnetu, koji razrađuje općenite kur’anske naredbe",
          "Samo u definiciji analogije",
          "U pojmovniku riječi ummet"
        ],
        "correct": 1,
        "ex": "Kur’an daje općenite naredbe o namazu i zekatu, a sunnet donosi detaljna pojašnjenja.",
        "page": 27,
        "section": "Pamti i primjenjuj · Sunnet",
        "afterIntro": true,
        "id": "lekcija-006-q013"
      },
      {
        "q": "Šta poručuju ajeti En-Nedžm, 3–4 navedeni uz sunnet?",
        "opts": [
          "Poslanik ne govori po svom hiru, nego je to Objava koja mu se obznanjuje",
          "Poslanikov govor zasniva se samo na ličnoj želji",
          "Objava nije povezana s Poslanikovim učenjem",
          "Svi ljudi imaju jednaku ulogu u prenošenju Objave"
        ],
        "correct": 0,
        "ex": "Navod podupire zakonodavnu važnost sunneta.",
        "page": 27,
        "section": "Pamti i primjenjuj · ajet",
        "afterIntro": true,
        "id": "lekcija-006-q014"
      },
      {
        "q": "Na kakav odnos prema Poslanikovim uputama poziva ajet El-Hašr, 7?",
        "opts": [
          "Prihvatiti samo ono što nam je lako",
          "Zanemariti njegove zabrane",
          "Slijediti samo vlastite pretpostavke",
          "Uzeti ono što Poslanik daje i kloniti se onoga što zabranjuje"
        ],
        "correct": 3,
        "ex": "Ajet poziva na prihvatanje Poslanikovih uputa i poštivanje zabrana.",
        "page": 27,
        "section": "Pamti i primjenjuj · ajet",
        "afterIntro": true,
        "id": "lekcija-006-q015"
      },
      {
        "q": "Šta je idžma’?",
        "opts": [
          "Analogno rješenje prema sličnom slučaju",
          "Samo naziv za arapski jezik",
          "Saglasnost mišljenja islamskih pravnika u određenom vremenu o nekom pravnom pitanju",
          "Svako pojedinačno mišljenje bez obrazloženja"
        ],
        "correct": 2,
        "ex": "Za idžma’ su važni saglasnost, islamski pravnici, određeno vrijeme i pravno pitanje.",
        "page": 27,
        "section": "Pamti i primjenjuj · Idžma’",
        "afterIntro": true,
        "id": "lekcija-006-q016"
      },
      {
        "q": "Na kojim se izvorima temelji idžma’?",
        "opts": [
          "Samo na ličnim željama pojedinca",
          "Na Kur’anu i sunnetu",
          "Samo na običajima bez veze s Objavom",
          "Isključivo na rimskom pravu"
        ],
        "correct": 1,
        "ex": "Idžma’ slijedi prva dva izvora, temelji se na njima i iz njih proističe.",
        "page": 27,
        "section": "Pamti i primjenjuj · Idžma’",
        "afterIntro": true,
        "id": "lekcija-006-q017"
      },
      {
        "q": "Koju ulogu hadis „Moj Ummet se neće složiti oko greške...” ima u lekciji?",
        "opts": [
          "Naveden je kao potpora utemeljenju idžma’a i važnosti Zajednice",
          "Ukida potrebu za Kur’anom",
          "Definira broj rekata namaza",
          "Govori o vremenu učenja dove"
        ],
        "correct": 0,
        "ex": "Tekstovi koji upućuju na držanje Zajednice poslužili su za utemeljenje idžma’a kao izvora.",
        "page": 27,
        "section": "Pamti i primjenjuj · hadis",
        "afterIntro": true,
        "id": "lekcija-006-q018"
      },
      {
        "q": "Šta je kijas?",
        "opts": [
          "Saglasnost svih učenika u razredu",
          "Naziv za zapis Kur’ana",
          "Svaki novi propis bez oslonca na postojeće rješenje",
          "Analogno ili logičko rješenje šerijatskog pitanja koje nije riješeno tekstom Kur’ana i sunneta"
        ],
        "correct": 3,
        "ex": "Kijas prenosi rješenje sa sličnog, već uređenog slučaja na pitanje koje nije neposredno riješeno tekstom.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kijas",
        "afterIntro": true,
        "id": "lekcija-006-q019"
      },
      {
        "q": "Koja sličnost omogućava primjenu kijasa?",
        "opts": [
          "Samo ista boja predmeta",
          "Samo to što su se pojave desile istog dana",
          "Zajedničke bitne osobine pojava, iako im se sporedne osobine razlikuju",
          "Bilo kakva slučajna sličnost u nazivu"
        ],
        "correct": 2,
        "ex": "Analogija zahtijeva značajnu sličnost, odnosno zajedničke bitne osobine.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kijas",
        "afterIntro": true,
        "id": "lekcija-006-q020"
      },
      {
        "q": "Zašto kijas ne znači uvođenje novog šerijatskog propisa?",
        "opts": [
          "Zato što se primjenjuje samo na riječi istog značenja",
          "Zato što otkriva i ukazuje na već postojeće pravno rješenje",
          "Zato što se zasniva na pogađanju",
          "Zato što zanemaruje svaki raniji propis"
        ],
        "correct": 1,
        "ex": "Udžbenik razlikuje otkrivanje postojećeg pravnog rješenja od uvođenja novog propisa.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kijas",
        "afterIntro": true,
        "id": "lekcija-006-q021"
      },
      {
        "q": "Koju mogućnost pravnog sistema omogućava kijas prema lekciji?",
        "opts": [
          "Prilagođavanje, dopunjavanje i proširivanje primjene pravnih normi",
          "Uklanjanje svih osnovnih izvora",
          "Zabranu razmatranja novih pitanja",
          "Primjenu samo na prošle događaje"
        ],
        "correct": 0,
        "ex": "Analogija je navedena kao jedan od najčešćih načina proširivanja pravnih normi.",
        "page": 27,
        "section": "Pamti i primjenjuj · Kijas",
        "afterIntro": true,
        "id": "lekcija-006-q022"
      },
      {
        "q": "Uz koja dva prava udžbenik ubraja Šerijat među tri najutjecajnija pravna sistema?",
        "opts": [
          "Samo porodično i nasljedno pravo",
          "Isključivo trgovačko i pomorsko pravo",
          "Samo običajno pravo jednog mjesta",
          "Rimsko i anglosaksonsko pravo"
        ],
        "correct": 3,
        "ex": "Odjeljak „Lijepo je znati i ovo” izdvaja rimsko, anglosaksonsko pravo i Šerijat.",
        "page": 27,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "lekcija-006-q023"
      },
      {
        "q": "Kako odjeljak „Lijepo je znati i ovo” opisuje značaj Šerijata za muslimane Bosne i Hercegovine?",
        "opts": [
          "Nema veze s vjerskim životom",
          "Njegovo izučavanje potpuno je prestalo u savremenom dobu",
          "Ima historijski i praktični značaj; vjerska obaveza primjene vezuje se za objektivne mogućnosti",
          "Ima samo historijski značaj"
        ],
        "correct": 2,
        "ex": "Tekst navodi i trajni interes za izučavanje Šerijata u savremenom dobu.",
        "page": 27,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "lekcija-006-q024"
      },
      {
        "q": "S kojim izvorom povezujemo način izbora Ebu Bekra, r.a., za halifu u zadatku povezivanja?",
        "opts": [
          "Definicija logike",
          "Idžma’",
          "Kijas",
          "Kur’anski opis broja rekata"
        ],
        "correct": 1,
        "ex": "Primjena definicija iz lekcije na tabelu: izbor se povezuje sa saglasnošću zajednice, odnosno idžma’om.",
        "page": 28,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-006-q025"
      },
      {
        "q": "Kojem izvoru pripada zabrana nošenja zlata muškarcima u zadatku povezivanja?",
        "opts": [
          "Sunnetu",
          "Kijasu",
          "Idžma’u kao jedinom izvoru",
          "Pojmovniku analogije"
        ],
        "correct": 0,
        "ex": "Rješenje zadatka: zabrana se povezuje s Poslanikovim uputama, odnosno sunnetom.",
        "page": 28,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-006-q026"
      },
      {
        "q": "S kojim izvorom povezujemo naredbu o poslušnosti roditeljima iz tabele?",
        "opts": [
          "Samo kijasom",
          "Samo idžma’om",
          "Isključivo lokalnim običajem",
          "Kur’anom"
        ],
        "correct": 3,
        "ex": "Rješenje zadatka: naredba o odnosu prema roditeljima povezuje se s Kur’anom.",
        "page": 28,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-006-q027"
      },
      {
        "q": "Koji primjer iz tabele pokazuje kijas na osnovu zajedničkog opojnog djelovanja?",
        "opts": [
          "Povezivanje dove s njenim prijevodom",
          "Povezivanje naziva ummet s riječju zajednica",
          "Povezivanje zabrane upotrebe droga sa zabranom alkohola",
          "Povezivanje Mushafa s arapskim jezikom"
        ],
        "correct": 2,
        "ex": "Primjena kijasa: zajednička bitna osobina je opojno djelovanje, pa se postojeće rješenje primjenjuje i na droge.",
        "page": 28,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-006-q028"
      },
      {
        "q": "Kojem izvoru pripada zabrana alkohola kao polazište povezivanja iz tabele?",
        "opts": [
          "Definiciji idžtihada",
          "Kur’anu",
          "Samo kijasima savremenog doba",
          "Isključivo idžma’u"
        ],
        "correct": 1,
        "ex": "Rješenje zadatka: zabrana alkohola povezuje se s Kur’anom, a analogija služi za povezani slučaj droga.",
        "page": 28,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-006-q029"
      },
      {
        "q": "Iz koje sure i ajeta je dova „Rabbena la tuzig kulubena...” u lekciji?",
        "opts": [
          "Alu ‘Imran, 8",
          "Er-Rum, 41",
          "El-Hašr, 7",
          "El-En’am, 115"
        ],
        "correct": 0,
        "ex": "Uz dovu je naveden izvor Alu ‘Imran, 8.",
        "page": 28,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-006-q030"
      },
      {
        "q": "Za šta se moli u prvom dijelu dove sa stranice 28?",
        "opts": [
          "Da nam više nikada ne treba uputa",
          "Da zaboravimo odgovornost za postupke",
          "Da slijedimo svaki svoj hir",
          "Da srca ne skrenu nakon što nam je ukazan Pravi put"
        ],
        "correct": 3,
        "ex": "Dova počinje molbom za postojanost srca na Pravom putu.",
        "page": 28,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-006-q031"
      },
      {
        "q": "Koji se dar traži riječima „ve heb lena min ledunke rahmeten”?",
        "opts": [
          "Ugled među ljudima",
          "Vlast nad drugima",
          "Allahova milost",
          "Samo materijalno bogatstvo"
        ],
        "correct": 2,
        "ex": "Prijevod ovog dijela dove glasi: „i daruj nam Svoju milost”.",
        "page": 28,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-006-q032"
      },
      {
        "q": "Kako prijevod dove opisuje Allaha na njenom kraju?",
        "opts": [
          "Kao onoga čiji darovi zavise od ljudske pohvale",
          "Kao Onoga koji mnogo daruje",
          "Kao onoga kome treba pomoć",
          "Kao onoga ko ne daje milost"
        ],
        "correct": 1,
        "ex": "Završetak glasi: „Ti si, uistinu, Onaj koji mnogo daruje.”",
        "page": 28,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-006-q033"
      },
      {
        "q": "Šta znači idžtihad prema pojmovniku?",
        "opts": [
          "Samostalan intelektualni napor islamskog učenjaka da na osnovu izvora islama dođe do ispravnog mišljenja i rješenja",
          "Zajednica svih muslimana",
          "Sličnost između dvije stvari",
          "Puko ponavljanje mišljenja bez rasuđivanja"
        ],
        "correct": 0,
        "ex": "Idžtihad je rasuđivanje o pitanju na osnovu izvora islama radi ispravnog mišljenja i rješenja.",
        "page": 28,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "idžtihad"
        ],
        "id": "lekcija-006-q034"
      },
      {
        "q": "Šta znači ummet prema pojmovniku?",
        "opts": [
          "Samo stanovnici jednog grada",
          "Samo skupina islamskih pravnika",
          "Naziv jednog pravnog propisa",
          "Zajednica svih muslimana"
        ],
        "correct": 3,
        "ex": "Ummet označava zajednicu svih muslimana.",
        "page": 28,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "ummet"
        ],
        "id": "lekcija-006-q035"
      },
      {
        "q": "Šta znači analogija prema pojmovniku?",
        "opts": [
          "Zajednica svih muslimana",
          "Zapis Objave u Mushafu",
          "Podudarnost, jednakost odnosa ili sličnost između dvije stvari",
          "Potpuna nepovezanost dvije pojave"
        ],
        "correct": 2,
        "ex": "Analogija se u pojmovniku objašnjava podudarnošću, jednakošću odnosa i sličnošću.",
        "page": 28,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "analogija"
        ],
        "id": "lekcija-006-q036"
      },
      {
        "q": "Šta je logika i šta znači postupati logički prema pojmovniku?",
        "opts": [
          "Logika je slučajnost, a logički znači bez razmišljanja",
          "Logika je nauka o principima mišljenja, a logički znači u skladu sa zakonima ispravnog mišljenja, razumski",
          "Logika je zajednica muslimana, a logički znači jednoglasno",
          "Logika je naziv dove, a logički znači napamet"
        ],
        "correct": 1,
        "ex": "Pojmovnik povezuje logiku s principima mišljenja, a logičko s ispravnim i razumskim mišljenjem.",
        "page": 28,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "logika"
        ],
        "id": "lekcija-006-q037"
      },
      {
        "q": "Kako hadis iz „Odaberi zadaću” opisuje put koji je Poslanik ostavio?",
        "opts": [
          "Kao jasan put čije su noći bijele kao i dani",
          "Kao put čija uputa zavisi samo od pojedinca",
          "Kao put bez prepoznatljivih smjernica",
          "Kao put namijenjen samo jednoj generaciji"
        ],
        "correct": 0,
        "ex": "Poređenje noći s danima naglašava jasnoću ostavljene upute.",
        "page": 28,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-006-q038"
      },
      {
        "q": "Koja je poruka završetka hadisa „S njega može skrenuti samo onaj koji je propao”?",
        "opts": [
          "Poziv da se jasna uputa zanemari",
          "Tvrdnja da nijedna uputa nije jasna",
          "Savjet da se izbori donose bez razmišljanja",
          "Upozorenje na skretanje s jasnog puta upute"
        ],
        "correct": 3,
        "ex": "Hadis poziva na držanje jasnog puta i upozorava na posljedice skretanja.",
        "page": 28,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-006-q039"
      },
      {
        "q": "Koji niz pravilno navodi četiri izvora obrađena u lekciji?",
        "opts": [
          "Idžtihad, ummet, analogija i milost",
          "Rimsko pravo, sunnet, logika i ummet",
          "Kur’an, sunnet, idžma’ i kijas",
          "Kijas, logika, ummet i Mushaf"
        ],
        "correct": 2,
        "ex": "Kur’an je prvi, sunnet drugi izvor; idžma’ se temelji na njima, a kijas primjenjuje analogno rješenje.",
        "page": 27,
        "section": "Pamti i primjenjuj · ponavljanje",
        "afterIntro": true,
        "id": "lekcija-006-q040"
      }
    ],
    "exercises": [
      {
        "title": "Odgovornost za nered na Zemlji",
        "kind": "Ajet · Er-Rum",
        "source": "Er-Rum, 41 · str. 26",
        "parts": [
          "Zbog",
          "onoga",
          "što",
          "ljudi",
          "rade,",
          "pojavio",
          "se",
          "metež",
          "i",
          "na",
          "kopnu",
          "i",
          "na",
          "moru,",
          "da",
          "im",
          "On",
          "dadne",
          "da",
          "iskuse",
          "kaznu",
          "zbog",
          "onoga",
          "što",
          "rade",
          "ne",
          "bi",
          "li",
          "se",
          "popravili."
        ],
        "id": "lekcija-006-s001",
        "clozeId": "lekcija-006-d001"
      },
      {
        "title": "Usavršena vjera",
        "kind": "Ajet · El-Ma’ida, 3",
        "source": "El-Ma’ida, 3 · odlomak iz udžbenika, str. 26",
        "parts": [
          "Sada",
          "sam",
          "vam",
          "vjeru",
          "vašu",
          "usavršio",
          "i",
          "blagodat",
          "Svoju",
          "prema",
          "vama",
          "upotpunio",
          "i",
          "zadovoljan",
          "sam",
          "da",
          "vam",
          "islam",
          "bude",
          "vjera..."
        ],
        "id": "lekcija-006-s002",
        "clozeId": "lekcija-006-d002"
      },
      {
        "title": "Istina i pravda",
        "kind": "Ajet · El-En’am",
        "source": "El-En’am, 115 · odlomak iz udžbenika, str. 26",
        "parts": [
          "Riječi",
          "Gospodara",
          "tvoga",
          "su",
          "vrhunac",
          "istine",
          "i",
          "pravde..."
        ],
        "id": "lekcija-006-s003",
        "clozeId": "lekcija-006-d003"
      },
      {
        "title": "Objava, zakon i pravac",
        "kind": "Ajet · El-Ma’ida, 48",
        "source": "El-Ma’ida, 48 · dijelovi ajeta spojeni trotačkom kao u udžbeniku, str. 26",
        "parts": [
          "A",
          "tebi",
          "objavljujemo",
          "Knjigu,",
          "samu",
          "istinu,",
          "da",
          "potvrdi",
          "knjige",
          "prije",
          "nje",
          "objavljene",
          "i",
          "da",
          "nad",
          "njima",
          "bdi...",
          "svima",
          "vama",
          "smo",
          "zakon",
          "i",
          "pravac",
          "propisali..."
        ],
        "id": "lekcija-006-s004",
        "clozeId": "lekcija-006-d004"
      },
      {
        "title": "Objava, a ne hir",
        "kind": "Ajeti · En-Nedžm",
        "source": "En-Nedžm, 3–4 · str. 27",
        "parts": [
          "On",
          "ne",
          "govori",
          "po",
          "hiru",
          "svome",
          "to",
          "je",
          "samo",
          "Objava",
          "koja",
          "mu",
          "se",
          "obznanjuje."
        ],
        "id": "lekcija-006-s005",
        "clozeId": "lekcija-006-d005"
      },
      {
        "title": "Prihvatanje Poslanikovih uputa",
        "kind": "Ajet · El-Hašr",
        "source": "El-Hašr, 7 · odlomak iz udžbenika, str. 27",
        "parts": [
          "Ono",
          "što",
          "vam",
          "Poslanik",
          "da",
          "to",
          "uzmite,",
          "a",
          "ono",
          "što",
          "vam",
          "zabrani",
          "toga",
          "se",
          "klonite..."
        ],
        "id": "lekcija-006-s006",
        "clozeId": "lekcija-006-d006"
      },
      {
        "title": "Ummet i saglasnost",
        "kind": "Hadis · idžma’",
        "source": "Hadiski navod u „Pamti i primjenjuj” · str. 27",
        "parts": [
          "Moj",
          "Ummet",
          "se",
          "neće",
          "složiti",
          "oko",
          "greške.",
          "Allah",
          "neće",
          "ujediniti",
          "moj",
          "Ummet",
          "na",
          "zabludi."
        ],
        "id": "lekcija-006-s007",
        "clozeId": "lekcija-006-d007"
      },
      {
        "title": "Dova za postojanost i milost",
        "kind": "Dova · transkripcija",
        "source": "Alu ‘Imran, 8 · „Učimo dovu”, str. 28",
        "parts": [
          "Rabbena",
          "la",
          "tuzig",
          "kulubena",
          "ba‘de",
          "iz",
          "hedejtena",
          "ve",
          "heb",
          "lena",
          "min",
          "ledunke",
          "rahmeten",
          "inneke",
          "ente-l-vehhab."
        ],
        "id": "lekcija-006-s008",
        "clozeId": "lekcija-006-d008"
      },
      {
        "title": "Dova za postojanost i milost – značenje",
        "kind": "Dova · prijevod",
        "source": "Alu ‘Imran, 8 · prijevod iz „Učimo dovu”, str. 28",
        "parts": [
          "Gospodaru",
          "naš,",
          "ne",
          "dopusti",
          "srcima",
          "našim",
          "da",
          "skrenu,",
          "kada",
          "si",
          "nam",
          "već",
          "na",
          "Pravi",
          "put",
          "ukazao,",
          "i",
          "daruj",
          "nam",
          "Svoju",
          "milost;",
          "Ti",
          "si,",
          "uistinu,",
          "Onaj",
          "koji",
          "mnogo",
          "daruje."
        ],
        "id": "lekcija-006-s009",
        "clozeId": "lekcija-006-d009"
      },
      {
        "title": "Jasan put",
        "kind": "Hadis · za pamćenje",
        "source": "Hadis iz „Odaberi zadaću” · str. 28",
        "parts": [
          "Ostavio",
          "sam",
          "vas",
          "na",
          "jasnome",
          "putu",
          "čije",
          "su",
          "noći",
          "bijele",
          "kao",
          "i",
          "dani.",
          "S",
          "njega",
          "može",
          "skrenuti",
          "samo",
          "onaj",
          "koji",
          "je",
          "propao."
        ],
        "id": "lekcija-006-s010",
        "clozeId": "lekcija-006-d010"
      }
    ],
    "focus": "40 pitanja: 6 iz uvoda i 34 iz dijelova nakon uvoda. Naglasak je na izvorima islamskog zakonodavstva, primjeni, značenju ajeta, hadisa i dove te na sva četiri nova pojma.",
    "notes": [
      [
        "Četiri izvora · str. 27",
        "Kur’an je osnovni izvor s najvišom pravnom snagom. Sunnet je drugi izvor i praktično tumačenje Kur’ana. Idžma’ je saglasnost islamskih pravnika u određenom vremenu o pravnom pitanju. Kijas je analogno ili logičko rješenje pitanja koje nije riješeno tekstom Kur’ana i sunneta."
      ],
      [
        "Kur’an i sunnet · str. 27",
        "Kur’an je Allahov govor zapisan u Mushafu, objavljen Muhammedu, a.s., na arapskom jeziku tokom 23 godine. Pretežno daje opće upute i propise. Sunnet obuhvata Poslanikov govor, postupke i prešutna odobrenja; pojašnjava, naprimjer, broj rekata, način klanjanja te vrste i visinu zekata. Ostaje u okviru kur’anskih principa."
      ],
      [
        "Idžma’ i kijas · str. 27",
        "Idžma’ se temelji na Kur’anu i sunnetu; hadis o Ummetu naveden je kao potpora važnosti Zajednice. Kijas zahtijeva zajedničke bitne osobine slučajeva, a ne bilo kakvu sličnost. Njime se otkriva postojeće pravno rješenje i proširuje njegova primjena."
      ],
      [
        "Lijepo je znati i ovo · str. 27",
        "Udžbenik ubraja Šerijat uz rimsko i anglosaksonsko pravo među najutjecajnije pravne sisteme. Navodi da je nadživio brojne državne i političke okvire. Za muslimane u Bosni i Hercegovini ima historijski i praktični značaj, uz primjenu u okviru objektivnih mogućnosti."
      ],
      [
        "Povezivanje iz tabele · str. 28",
        "Rješenja prema objašnjenjima izvora: način izbora Ebu Bekra, r.a., za halifu – idžma’; zabrana nošenja zlata muškarcima – sunnet; naredba o poslušnosti roditeljima – Kur’an; zabrana upotrebe droga – kijas prema zabrani alkohola; zabrana alkohola – Kur’an. Tabela u udžbeniku ostavljena je za rad uz nastavnika."
      ],
      [
        "Dova i završni hadis · str. 28",
        "Dova Alu ‘Imran, 8 traži da srca ne skrenu nakon upute i da nam Allah daruje Svoju milost. Završava riječima da On mnogo daruje. Hadis za pamćenje opisuje jasni put čije su noći bijele kao dani i upozorava na skretanje s njega. Vježbaj cijelu dovu, njen prijevod i hadis riječ po riječ."
      ],
      [
        "Sva četiri nova pojma · str. 28",
        "Idžtihad: samostalan intelektualni napor islamskog učenjaka radi ispravnog mišljenja i rješenja na osnovu izvora islama. Ummet: zajednica svih muslimana. Analogija: podudarnost, jednakost odnosa, sličnost između dvije stvari. Logika: nauka o principima mišljenja; logički znači razumski, u skladu sa zakonima ispravnog mišljenja."
      ],
      [
        "Poruke uvodnih ajeta · str. 26",
        "Er-Rum, 41: ljudska odgovornost za nered i potreba popravljanja. El-Ma’ida, 3: usavršenost vjere i upotpunjena blagodat. El-En’am, 115: istina i pravda. El-Ma’ida, 48: i ranijim narodima propisan je zakon i pravac; lekcija spominje sličnosti i razlike vjerozakona islama, judaizma i kršćanstva."
      ]
    ],
    "competencies": [],
    "vocabulary": [
      "idžtihad",
      "ummet",
      "analogija",
      "logika"
    ],
    "note": "Tekstovi i transkripcija slijede udžbenik. Skraćeni ajeti označeni su kao odlomci. Dova se vježba u transkripciji i prijevodu. Svaka razmakom odvojena riječ je kartica; spojeni transkripcijski izrazi ostaju zajedno. Pogrešne riječi nakon provjere su crvene; klikni dvije složene riječi da zamijene mjesta.",
    "id": "lekcija-006"
  },
  {
    "title": "Vrednovanje djela u zakonu Božijem",
    "pages": "29–32",
    "questions": [
      {
        "q": "Čime se bavi fikh prema lekciji?",
        "opts": [
          "Samo proučavanjem prirodnih pojava",
          "Vrednovanjem ljudskih djela prema vjerskim propisima: šta se mora, smije, preporučuje ili zabranjuje činiti",
          "Isključivo pravilnim izgovorom arapskih glasova",
          "Samo historijom ranijih naroda"
        ],
        "correct": 1,
        "ex": "Fikh razmatra ljudska djela u domenu Zakona Božijeg i utvrđuje njihov pravni status.",
        "page": 29,
        "section": "Osnovni pojmovi",
        "afterIntro": false,
        "id": "lekcija-007-q001"
      },
      {
        "q": "Koji niz sadrži svih osam pravnih kategorija navedenih u lekciji?",
        "opts": [
          "Farz, vadžib, sunnet, mustehab, mubah, haram, mekruh i mufsid",
          "Farz, vadžib, sunnet, ummet, logika, hadis, dova i Mushaf",
          "Kur’an, sunnet, idžma’, kijas, fikh, Tora, Biblija i Mišna",
          "Halal, haram, imperativ, micva, Dekalog, fikh, idžtihad i šefaat"
        ],
        "correct": 0,
        "ex": "Udžbenik nabraja osam kategorija kojima se vrednuju djela.",
        "page": 29,
        "section": "Osnovni pojmovi",
        "afterIntro": false,
        "id": "lekcija-007-q002"
      },
      {
        "q": "Kako lekcija opisuje farz i odnos prema njegovom izvršavanju?",
        "opts": [
          "Djelo ostavljeno slobodnom izboru bez nagrade i kazne",
          "Djelo koje kvari obred",
          "Djelo koje je samo pokuđeno",
          "Stroga vjerska dužnost: za izvršenje slijedi nagrada, a za izostavljanje kazna"
        ],
        "correct": 3,
        "ex": "Farz je stroga naredba utemeljena na kur’anskim dokazima ili vjerodostojnim hadisima.",
        "page": 29,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q003"
      },
      {
        "q": "Koji opis i primjeri odgovaraju vadžibu?",
        "opts": [
          "Slobodan izbor; šetnja i izlet",
          "Kvarenje obreda; san i prekid posta",
          "Naredba u blažoj formi od farza; sadekatu-l-fitr i vitr-namaz",
          "Stroga zabrana; krađa i kockanje"
        ],
        "correct": 2,
        "ex": "Kao primjere vadžiba lekcija navodi sadekatu-l-fitr i klanjanje vitr-namaza.",
        "page": 29,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q004"
      },
      {
        "q": "Šta je sunnet kao kategorija djela i šta se vezuje za njegovo izvršavanje?",
        "opts": [
          "Samo ono što kvari vjerski obred",
          "Djela koja je Muhammed, a.s., radio i preporučio; nagrada i njegov šefaat",
          "Samo djela koja su strogo zabranjena",
          "Svaki postupak bez nagrade i kazne"
        ],
        "correct": 1,
        "ex": "Primjeri su sunneti i sunsunneti dnevnih namaza; izvršavanjem se može zaslužiti nagrada i Poslanikov šefaat.",
        "page": 29,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q005"
      },
      {
        "q": "Kakav je odnos prema izvršavanju i izostavljanju mustehaba?",
        "opts": [
          "Izvršavanje je preporučeno i nagrađuje se, a izostavljanje se ne kažnjava",
          "I izvršavanje i izostavljanje strogo su zabranjeni",
          "Za izvršavanje slijedi kazna",
          "Izostavljanje uvijek ima isti status kao izostavljanje farza"
        ],
        "correct": 0,
        "ex": "Mustehab je ono što je lijepo i preporučeno činiti; za neizvršavanje se ne kudi.",
        "page": 30,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q006"
      },
      {
        "q": "Šta je mubah prema lekciji?",
        "opts": [
          "Stroga vjerska dužnost",
          "Djelo blisko haramu",
          "Radnja koja nužno kvari namaz",
          "Djelo ostavljeno slobodnom izboru, bez nagrade ili kazne za samo izvršenje ili neizvršenje"
        ],
        "correct": 3,
        "ex": "Udžbenik kao primjere navodi izbor da jedemo, spavamo ili šetamo.",
        "page": 30,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q007"
      },
      {
        "q": "Koja skupina sadrži primjere harama iz lekcije?",
        "opts": [
          "Vitr-namaz i sadekatu-l-fitr",
          "Sunneti i sunsunneti dnevnih namaza",
          "Pijenje alkohola, kockanje, krađa i zinaluk",
          "Šetnja, spavanje i odlazak na izlet"
        ],
        "correct": 2,
        "ex": "Haram je ono što Allah strogo zabranjuje i što se mora izbjegavati.",
        "page": 30,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q008"
      },
      {
        "q": "Koja je razlika između mekruh-i tahrimena i mekruh-i tenzihena?",
        "opts": [
          "Tahrimen označava kvarenje posta, a tenzihen broj rekata",
          "Tahrimen označava djela bliska haramu, a tenzihen djela koja nije lijepo činiti",
          "Tahrimen je stroga dužnost, a tenzihen slobodan izbor",
          "Oba znače potpuno isto što i farz"
        ],
        "correct": 1,
        "ex": "Mekruh je pokuđeno djelo, a lekcija razlikuje ova dva njegova stepena.",
        "page": 30,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q009"
      },
      {
        "q": "Šta označava mufsid i koji primjer odgovara toj kategoriji?",
        "opts": [
          "Djelo, radnju ili stanje koje kvari vjerski obred, naprimjer san koji kvari abdest",
          "Preporučeno djelo, naprimjer sunnet namaza",
          "Slobodan izbor, naprimjer odlazak na izlet",
          "Naredbu u blažoj formi, naprimjer vitr-namaz"
        ],
        "correct": 0,
        "ex": "Mufsid se odnosi na kvarenje obreda. San je jedan od primjera navedenih u lekciji.",
        "page": 30,
        "section": "Pravne kategorije",
        "afterIntro": false,
        "id": "lekcija-007-q010"
      },
      {
        "q": "Šta znači halal u odjeljku „Lijepo je znati i ovo”?",
        "opts": [
          "Samo ono što je stroga obaveza",
          "Ono što kvari vjerski obred",
          "Ono što je kategorično zabranjeno",
          "Ono što je vjerom dozvoljeno činiti"
        ],
        "correct": 3,
        "ex": "Halal označava dozvoljeno, a haram strogo zabranjeno.",
        "page": 30,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "lekcija-007-q011"
      },
      {
        "q": "Koja je osnovna poruka ajeta El-Ma’ida, 100?",
        "opts": [
          "O dozvoljenom odlučuje samo broj ljudi koji nešto radi",
          "Zabranjeno uvijek vrijedi više od dozvoljenog",
          "Zabranjeno i dozvoljeno nisu isto",
          "Sve postaje dozvoljeno ako je rašireno"
        ],
        "correct": 2,
        "ex": "Ajet počinje riječima da nije isto ono što je zabranjeno i ono što je dozvoljeno.",
        "page": 30,
        "section": "Lijepo je znati i ovo · ajet",
        "afterIntro": true,
        "id": "lekcija-007-q012"
      },
      {
        "q": "Šta, prema ajetu El-Ma’ida, 100, ne mijenja vrijednost zabrane?",
        "opts": [
          "Pažljivo učenje o dozvoljenom",
          "Mnoštvo onoga što je zabranjeno, čak i kada nas iznenađuje",
          "Naša obaveza da razlikujemo dobro od zla",
          "Razmišljanje o posljedicama postupaka"
        ],
        "correct": 1,
        "ex": "Raširenost zabranjenog nije razlog da ga izjednačimo s dozvoljenim.",
        "page": 30,
        "section": "Lijepo je znati i ovo · ajet",
        "afterIntro": true,
        "id": "lekcija-007-q013"
      },
      {
        "q": "Na šta završetak ajeta El-Ma’ida, 100 poziva razumom obdarene?",
        "opts": [
          "Da se Allaha boje kako bi postigli ono što žele",
          "Da slijede većinu bez razmišljanja",
          "Da biraju zabranjeno ako ga ima mnogo",
          "Da zanemare razliku između halala i harama"
        ],
        "correct": 0,
        "ex": "Ajet povezuje bogobojaznost i ispravan izbor s postizanjem željenog.",
        "page": 30,
        "section": "Lijepo je znati i ovo · ajet",
        "afterIntro": true,
        "id": "lekcija-007-q014"
      },
      {
        "q": "Kako hadis u „Lijepo je znati i ovo” razlikuje zabrane i naredbe?",
        "opts": [
          "Zabranjeno činiti povremeno, a naredbe zanemariti",
          "Oboje ostaviti isključivo ličnom ukusu",
          "Zabrane poštovati samo kada ih i drugi poštuju",
          "Zabranjeno ostaviti u potpunosti, a naređeno izvršiti koliko možemo"
        ],
        "correct": 3,
        "ex": "Hadis naglašava potpuno ostavljanje zabrana i izvršavanje naredbi prema mogućnostima.",
        "page": 30,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-007-q015"
      },
      {
        "q": "Za šta se moli u prvom dijelu dove „Allahummekfini bi halalike ‘an haramike…”?",
        "opts": [
          "Da više ne razlikujemo dozvoljeno od zabranjenog",
          "Da postupamo samo prema trenutnim željama",
          "Da nas Allah Svojim halalom zaštiti od Svoga harama",
          "Da nam haram postane privlačniji"
        ],
        "correct": 2,
        "ex": "Prijevod počinje: „Allahu moj, zaštiti me Tvojim halalom od Tvoga harama”.",
        "page": 30,
        "section": "Učimo od Poslanika · dova",
        "afterIntro": true,
        "id": "lekcija-007-q016"
      },
      {
        "q": "Šta se traži u drugom dijelu dove „ve agnini bi fadlike ‘ammen sivake”?",
        "opts": [
          "Da vrednujemo ljude samo prema njihovom imetku",
          "Da nas Allah Svojom dobrotom učini neovisnim od svakog drugog osim Njega",
          "Da postanemo ovisni o tuđim pohvalama",
          "Da zanemarimo Allahovu dobrotu"
        ],
        "correct": 1,
        "ex": "Završetak dove moli za neovisnost od drugih zahvaljujući Allahovoj dobroti.",
        "page": 30,
        "section": "Učimo od Poslanika · dova",
        "afterIntro": true,
        "id": "lekcija-007-q017"
      },
      {
        "q": "Kojoj kategoriji pripadaju ruku’ u namazu i ramazanski post iz tabele?",
        "opts": [
          "Farzu",
          "Mubahu",
          "Mekruh-i tenzihenu",
          "Mufsidu"
        ],
        "correct": 0,
        "ex": "Primjena na tabelu: ruku’ je obavezni dio namaza, a ramazanski post stroga vjerska dužnost.",
        "page": 31,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-007-q018"
      },
      {
        "q": "Kojoj kategoriji u prikazu ove lekcije pridružujemo bajram-namaz i klanje kurbana?",
        "opts": [
          "Mubahu",
          "Mufsidu",
          "Mekruh-i tenzihenu",
          "Vadžibu"
        ],
        "correct": 3,
        "ex": "U razvrstavanju iz tabele bajram-namaz i klanje kurbana povezuju se s vadžibom.",
        "page": 31,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-007-q019"
      },
      {
        "q": "Kojoj kategoriji iz tabele pripadaju šetnja u slobodno vrijeme i odlazak na izlet?",
        "opts": [
          "Haramu",
          "Mufsidu",
          "Mubahu",
          "Farzu"
        ],
        "correct": 2,
        "ex": "Ovi primjeri predstavljaju djela ostavljena slobodnom izboru.",
        "page": 31,
        "section": "Uradi, pokaži · primjena",
        "afterIntro": true,
        "id": "lekcija-007-q020"
      },
      {
        "q": "Koje primjere lekcija navodi za mekruh-i tahrimen?",
        "opts": [
          "Vitr-namaz i sadekatu-l-fitr",
          "Rasipništvo i prenošenje tuđih riječi",
          "Šetnju i izlet",
          "Ramazanski post i ruku’"
        ],
        "correct": 1,
        "ex": "Udžbenik ova djela navodi kao primjere mekruha bliskog haramu.",
        "page": 30,
        "section": "Pravne kategorije · primjeri",
        "afterIntro": false,
        "id": "lekcija-007-q021"
      },
      {
        "q": "Koji je primjer mekruh-i tenzihena naveden u lekciji?",
        "opts": [
          "Pričanje u vrijeme učenja Kur’ana ili ezana",
          "Ramazanski post",
          "Klanjanje vitr-namaza",
          "Slobodna šetnja"
        ],
        "correct": 0,
        "ex": "Ovo je primjer djela koje nije lijepo činiti, naveden uz mekruh-i tenzihen.",
        "page": 30,
        "section": "Pravne kategorije · primjeri",
        "afterIntro": false,
        "id": "lekcija-007-q022"
      },
      {
        "q": "Koje svete knjige „Saznajmo o drugima” povezuje s pravnim propisima u kršćanstvu i judaizmu?",
        "opts": [
          "Toru s kršćanstvom, a Mushaf s judaizmom",
          "Mišnu s islamom, a Kur’an s kršćanstvom",
          "Samo jednu zajedničku knjigu bez razlika",
          "Bibliju s kršćanstvom, a Toru s judaizmom"
        ],
        "correct": 3,
        "ex": "Odjeljak navodi Bibliju i Toru kao izvore pravnih propisa u tim religijama.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q023"
      },
      {
        "q": "Šta je Dekalog?",
        "opts": [
          "Naziv za 365 zabrana",
          "Naziv za pravnu kategoriju mubah",
          "Deset Božijih zapovijedi koje obuhvataju temeljne naredbe i zabrane",
          "Šest dijelova Mišne"
        ],
        "correct": 2,
        "ex": "Dekalogu, odnosno Deset Božijih zapovijedi, u odjeljku je data posebna važnost.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q024"
      },
      {
        "q": "Koje biblijske knjige odjeljak izdvaja kao mjesta drugih normi i zapovijedi?",
        "opts": [
          "Samo Dekalog kao naziv tri knjige",
          "Levitski zakonik, Brojevi i Ponovljeni zakon",
          "Mushaf, Mišna i Halaha",
          "Er-Rum, El-Ma’ida i El-Hašr"
        ],
        "correct": 1,
        "ex": "Navedene su tri biblijske knjige: Levitski zakonik, Brojevi i Ponovljeni zakon.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q025"
      },
      {
        "q": "Kako su u kršćanstvu, prema ovom odjeljku, vrednovani rad, krađa i preljub?",
        "opts": [
          "Rad je obaveza, a krađa i preljub strogo su zabranjeni",
          "Rad je zabranjen, a krađa slobodan izbor",
          "Sva tri postupka imaju isti status",
          "Rad se smatra kvarenjem obreda"
        ],
        "correct": 0,
        "ex": "Tekst koristi ove primjere da pokaže naredbe i zabrane u kršćanstvu.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q026"
      },
      {
        "q": "Šta je Halaha i koji njen izvor udžbenik posebno ističe?",
        "opts": [
          "Islamsko pravo, čiji je izvor Dekalog",
          "Kršćanski naziv za post, čiji je izvor fikh",
          "Naziv za jednu od osam kategorija djela",
          "Jevrejsko pravo, čiji je najveći i najvažniji izvor u ovom odjeljku Mišna"
        ],
        "correct": 3,
        "ex": "Odjeljak Mišnu opisuje kao najveći i najvažniji izvor Halahe, jevrejskog prava.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q027"
      },
      {
        "q": "S kojim pojmom odjeljak povezuje Mišnu kao osnovnu jevrejsku literaturu?",
        "opts": [
          "S prijevodom dove o halalu",
          "S podjelom mekruha",
          "S usmenom Torom",
          "S brojem rekata namaza"
        ],
        "correct": 2,
        "ex": "Mišna je u udžbeniku opisana kao osnovna jevrejska literatura u usmenoj Tori.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q028"
      },
      {
        "q": "Na koliko dijelova ili redova je, prema udžbeniku, rabin Jehuda Havasi podijelio Mišnu?",
        "opts": [
          "Na 365",
          "Na šest",
          "Na deset",
          "Na 248"
        ],
        "correct": 1,
        "ex": "Udžbenik navodi rabina Jehudu Havasija i podjelu Mišne na šest dijelova ili redova.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q029"
      },
      {
        "q": "Koji su propisi u judaizmu posebno naglašeni u odjeljku?",
        "opts": [
          "Strogi propisi o čistoći i hrani",
          "Isključivo propisi o putovanju",
          "Samo propisi o gradnji puteva",
          "Isključivo propisi o odabiru zanimanja"
        ],
        "correct": 0,
        "ex": "Odjeljak ističe posebnu važnost propisa o čistoći i hrani.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q030"
      },
      {
        "q": "Kako se naziva pravna norma u sistemu jevrejskog prava?",
        "opts": [
          "Mufsid",
          "Šefaat",
          "Imperativ kao poseban naziv knjige",
          "Micva"
        ],
        "correct": 3,
        "ex": "Micva je naziv pravne norme u jevrejskom pravu.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q031"
      },
      {
        "q": "Koliko micvi Tora sadrži prema udžbeniku i kako su podijeljene?",
        "opts": [
          "365: 248 zapovijedi i 117 zabrana",
          "248: 10 zapovijedi i 238 zabrana",
          "613: 248 zapovijedi i 365 zabrana",
          "613: 365 zapovijedi i 248 zabrana"
        ],
        "correct": 2,
        "ex": "Zapamti cjelinu i raspored: 248 zapovijedi + 365 zabrana = 613 micvi.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q032"
      },
      {
        "q": "Na čemu se temelji jevrejski moralni zakon prema završetku odjeljka?",
        "opts": [
          "Na vrstama mekruha",
          "Na Deset Božijih zapovijedi",
          "Na pet islamskih dužnosti",
          "Na osam kategorija fikha"
        ],
        "correct": 1,
        "ex": "Odjeljak završava isticanjem Deset Božijih zapovijedi kao temelja moralnog zakona.",
        "page": 31,
        "section": "Saznajmo o drugima",
        "afterIntro": true,
        "id": "lekcija-007-q033"
      },
      {
        "q": "Šta znači kategorično prema pojmovniku?",
        "opts": [
          "O čemu nema sumnje: sigurno, bezuvjetno i tačno određeno",
          "Neodređeno i nesigurno",
          "Samo povremeno preporučeno",
          "Ostavljeno slučajnom izboru"
        ],
        "correct": 0,
        "ex": "Pojmovnik kategorično objašnjava sigurnošću, bezuvjetnošću i tačnom određenošću.",
        "page": 32,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "kategorično"
        ],
        "id": "lekcija-007-q034"
      },
      {
        "q": "Šta znači imperativ?",
        "opts": [
          "Slobodan izbor",
          "Pokuđeno djelo",
          "Posredovanje ili zagovor",
          "Zapovijed ili naredba"
        ],
        "correct": 3,
        "ex": "Imperativ je zapovijed, odnosno naredba.",
        "page": 32,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "imperativ"
        ],
        "id": "lekcija-007-q035"
      },
      {
        "q": "Šta je mutevatir hadis prema pojmovniku?",
        "opts": [
          "Svaka lična izreka bez lanca prenošenja",
          "Naziv za bilo koji prijevod kur’anskog ajeta",
          "Hadis koji iz generacije u generaciju prenosi veliki broj prenosilaca, tako da je isključena sumnja u njegovu vjerodostojnost",
          "Hadis čiji je tekst poznat samo iz jedne nepotvrđene priče"
        ],
        "correct": 2,
        "ex": "Ključno je prenošenje velikog broja prenosilaca kroz generacije i vjerodostojnost takvog hadisa.",
        "page": 32,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "mutevatir hadis"
        ],
        "id": "lekcija-007-q036"
      },
      {
        "q": "Šta znači zinaluk prema pojmovniku?",
        "opts": [
          "Šetnja u slobodno vrijeme",
          "Blud",
          "Rasipništvo",
          "Zapisivanje duga"
        ],
        "correct": 1,
        "ex": "Pojmovnik daje značenje: zinaluk – blud.",
        "page": 32,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "zinaluk"
        ],
        "id": "lekcija-007-q037"
      },
      {
        "q": "Koje je djelo Allahu najdraže prema hadisu za pamćenje na kraju lekcije?",
        "opts": [
          "Ono koje je trajno, pa makar bilo i malo",
          "Samo ono koje svi vide",
          "Samo ono koje je veliko, iako se odmah napusti",
          "Ono za koje očekujemo najviše pohvala"
        ],
        "correct": 0,
        "ex": "Hadis ističe trajnost i ustrajnost u dobrim djelima.",
        "page": 32,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-007-q038"
      },
      {
        "q": "Koji primjer najbolje primjenjuje poruku „Allahu je najdraže djelo koje je trajno pa makar bilo i malo”?",
        "opts": [
          "Uraditi nešto dobro jednom radi pohvale pa prestati",
          "Odustati jer dobro djelo nije veliko",
          "Odgoditi svako dobro dok ne budemo imali mnogo vremena",
          "Redovno činiti dobro djelo, makar bilo skromno"
        ],
        "correct": 3,
        "ex": "Primjena hadisa: važna je ustrajnost, a ne samo veličina jednokratnog djela.",
        "page": 32,
        "section": "Odaberi zadaću · hadis · primjena",
        "afterIntro": true,
        "id": "lekcija-007-q039"
      },
      {
        "q": "Koji par primjera odgovara podjeli farza na pojedinačnu i zajedničku dužnost?",
        "opts": [
          "Krađa kao fardi ‘ajn i kockanje kao fardi kifaje",
          "Vitr-namaz kao mubah i dženaza-namaz kao mekruh",
          "Pet dnevnih namaza kao fardi ‘ajn i dženaza-namaz kao fardi kifaje",
          "Šetnja kao fardi ‘ajn i izlet kao fardi kifaje"
        ],
        "correct": 2,
        "ex": "Zadaća traži primjere fardi ‘ajna i fardi kifaje; uvod razlikuje dužnosti pojedinca i zajednice i navodi dženaza-namaz kao zajedničku dužnost.",
        "page": 32,
        "section": "Odaberi zadaću · primjena",
        "afterIntro": true,
        "id": "lekcija-007-q040"
      }
    ],
    "exercises": [
      {
        "title": "Dozvoljeno i zabranjeno",
        "kind": "Ajet · El-Ma’ida",
        "source": "El-Ma’ida, 100 · „Lijepo je znati i ovo”, str. 30",
        "parts": [
          "Reci:",
          "„Nije",
          "isto",
          "ono",
          "što",
          "je",
          "zabranjeno",
          "i",
          "ono",
          "što",
          "je",
          "dozvoljeno,",
          "makar",
          "što",
          "te",
          "iznenađuje",
          "mnoštvo",
          "onoga",
          "što",
          "je",
          "zabranjeno.",
          "Zato",
          "se",
          "Allaha",
          "bojte,",
          "o",
          "vi",
          "koji",
          "ste",
          "razumom",
          "obdareni,",
          "da",
          "biste",
          "ono",
          "što",
          "želite",
          "postigli.”"
        ],
        "id": "lekcija-007-s001",
        "clozeId": "lekcija-007-d001"
      },
      {
        "title": "Zabrane i naredbe",
        "kind": "Hadis · postupanje",
        "source": "„Lijepo je znati i ovo” · str. 30; uklonjena ponovljena riječ „ono”",
        "parts": [
          "Ono",
          "što",
          "sam",
          "vam",
          "zabranio,",
          "ostavite",
          "u",
          "potpunosti,",
          "a",
          "od",
          "onoga",
          "što",
          "sam",
          "vam",
          "naredio,",
          "uradite",
          "koliko",
          "možete."
        ],
        "id": "lekcija-007-s002",
        "clozeId": "lekcija-007-d002"
      },
      {
        "title": "Zaštita halalom od harama",
        "kind": "Dova · transkripcija",
        "source": "„Učimo od Poslanika, a.s.” · str. 30",
        "parts": [
          "Allahummekfini",
          "bi",
          "halalike",
          "‘an",
          "haramike,",
          "ve",
          "agnini",
          "bi",
          "fadlike",
          "‘ammen",
          "sivake."
        ],
        "id": "lekcija-007-s003",
        "clozeId": "lekcija-007-d003"
      },
      {
        "title": "Zaštita halalom od harama – značenje",
        "kind": "Dova · prijevod",
        "source": "Prijevod iz „Učimo od Poslanika, a.s.” · str. 30",
        "parts": [
          "Allahu",
          "moj,",
          "zaštiti",
          "me",
          "Tvojim",
          "halalom",
          "od",
          "Tvoga",
          "harama",
          "i",
          "učini",
          "me",
          "neovisnim",
          "Tvojom",
          "dobrotom",
          "od",
          "svakog",
          "drugog",
          "osim",
          "Tebe."
        ],
        "id": "lekcija-007-s004",
        "clozeId": "lekcija-007-d004"
      },
      {
        "title": "Trajnost dobrih djela",
        "kind": "Hadis · za pamćenje",
        "source": "„Odaberi zadaću” · str. 32",
        "parts": [
          "Allahu",
          "je",
          "najdraže",
          "djelo",
          "koje",
          "je",
          "trajno",
          "pa",
          "makar",
          "bilo",
          "i",
          "malo."
        ],
        "id": "lekcija-007-s005",
        "clozeId": "lekcija-007-d005"
      }
    ],
    "focus": "40 pitanja: naglasak na primjeni, značenju ajeta, hadisa i dove, uz 11 pitanja iz „Saznajmo o drugima” i posebna pitanja za sva četiri nova pojma.",
    "notes": [
      [
        "Fikh i kategorije djela · str. 29–30",
        "Fikh vrednuje ljudska djela prema Zakonu Božijem. Osam kategorija iz lekcije: farz, vadžib, sunnet, mustehab, mubah, haram, mekruh i mufsid. Važno je razlikovati naredbu, preporuku, slobodan izbor, zabranu, pokuđenost i kvarenje obreda."
      ],
      [
        "Naređeno i preporučeno · str. 29–30",
        "Farz je stroga dužnost: za izvršenje slijedi nagrada, a za izostavljanje kazna. Odnosi se na pojedinca ili zajednicu. Vadžib je naredba u blažoj formi: vitr-namaz i sadekatu-l-fitr. Sunnet su djela koja je Muhammed, a.s., radio i preporučio; za njih se vežu nagrada i šefaat. Mustehab je lijepo i preporučeno djelo: izvršenje se nagrađuje, a izostavljanje ne kažnjava."
      ],
      [
        "Slobodan izbor, zabrana i kvarenje obreda · str. 30",
        "Mubah je slobodan izbor, poput šetnje, bez nagrade ili kazne za samo izvršenje ili neizvršenje. Haram je stroga zabrana: alkohol, kockanje, krađa i zinaluk. Mekruh-i tahrimen: djela bliska haramu, poput rasipništva i prenošenja tuđih riječi. Mekruh-i tenzihen: djela koja nije lijepo činiti, poput pričanja tokom učenja Kur’ana ili ezana. Mufsid kvari vjerski obred; primjer je san koji kvari abdest."
      ],
      [
        "Ajet, hadis i dova · str. 30",
        "El-Ma’ida, 100: dozvoljeno i zabranjeno nisu isto, bez obzira na mnoštvo zabranjenog. Razumom obdareni pozvani su na bogobojaznost. Hadis traži potpuno ostavljanje zabranjenog i izvršavanje naređenog prema mogućnostima. Dova moli za zaštitu halalom od harama i neovisnost od drugih zahvaljujući Allahovoj dobroti."
      ],
      [
        "Primjena kroz primjere · str. 31–32",
        "Primjeri iz tabele: ruku’ i ramazanski post – farz; bajram-namaz i klanje kurbana – vadžib; šetnja i izlet – mubah. Za zadaću razlikuj pojedinačnu dužnost (fardi ‘ajn, naprimjer dnevni namazi) i zajedničku dužnost (fardi kifaje, naprimjer dženaza-namaz)."
      ],
      [
        "Saznajmo o drugima: kršćanstvo · str. 31",
        "Biblija sadrži zakone i pravila za život. Dekalog znači Deset Božijih zapovijedi i obuhvata temeljne naredbe i zabrane. Druge norme nalaze se u knjigama Levitski zakonik, Brojevi i Ponovljeni zakon. Rad je u odjeljku naveden kao obaveza, a krađa i preljub kao strogo zabranjeni."
      ],
      [
        "Saznajmo o drugima: judaizam · str. 31",
        "Tora je sveta knjiga i izvor propisa. Halaha je jevrejsko pravo, a Mišna je u odjeljku navedena kao njegov najveći i najvažniji izvor i osnovna literatura usmene Tore. Udžbenik navodi da ju je rabin Jehuda Havasi podijelio na šest dijelova ili redova. Posebno se ističu čistoća i hrana."
      ],
      [
        "Micve i moralni zakon · str. 31",
        "Micva je pravna norma u jevrejskom pravu. Tora prema udžbeniku ima 613 micvi: 248 zapovijedi i 365 zabrana. Jevrejski moralni zakon temelji se na Deset Božijih zapovijedi."
      ],
      [
        "Sva četiri nova pojma · str. 32",
        "Kategorično: o čemu nema sumnje, sigurno, bezuvjetno, tačno određeno. Imperativ: zapovijed, naredba. Mutevatir hadis: hadis koji kroz generacije prenosi veliki broj prenosilaca tako da je isključena sumnja u njegovu vjerodostojnost. Zinaluk: blud."
      ],
      [
        "Hadis za pamćenje · str. 32",
        "„Allahu je najdraže djelo koje je trajno pa makar bilo i malo.” Zapamti tekst i poveži ga s ustrajnim činjenjem dobra u svakodnevnom životu."
      ]
    ],
    "competencies": [],
    "vocabulary": [
      "kategorično",
      "imperativ",
      "mutevatir hadis",
      "zinaluk"
    ],
    "note": "Tekstovi slijede udžbenik. U hadisu sa stranice 30 uklonjeno je očito ponavljanje „a od onoga ono što” u „a od onoga što”. Svaka riječ je posebna kartica. Klikni riječ u odgovoru pa je pomjeri lijevo/desno ili na odabrani broj mjesta, bez brisanja ostalih. Nakon provjere pogrešne riječi su crvene.",
    "id": "lekcija-007"
  },
  {
    "title": "Prijevod Kur’ana na bosanskom jeziku",
    "pages": "33–37",
    "questions": [
      {
        "q": "Zašto je osobi koja ne razumije arapski jezik potreban prijevod značenja Kur’ana?",
        "opts": [
          "Da se bavi samo izgledom knjige",
          "Da razumije kur’anske poruke i upute",
          "Da arapski tekst proglasi nepotrebnim",
          "Da izbjegne razmišljanje o pročitanom"
        ],
        "correct": 1,
        "ex": "Uvod razlikuje vrijednost učenja na arapskom od potrebe da se razumiju značenja putem prijevoda.",
        "page": 33,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-008-q001"
      },
      {
        "q": "Koja je svrha čitanja Kur’ana na bosanskom jeziku prema uvodu?",
        "opts": [
          "Razumjeti poruke, svoju životnu ulogu i primijeniti kur’anske upute",
          "Samo zapamtiti imena prevodilaca",
          "Čitati bez povezivanja sa svakodnevnim životom",
          "Pronaći opravdanje da ne razmišljamo o postupcima"
        ],
        "correct": 0,
        "ex": "Prijevod omogućava razumijevanje pouka, doživljaj Božije milosti i primjenu uputa.",
        "page": 33,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-008-q002"
      },
      {
        "q": "Kako se čitalac treba odnositi prema kur’anskim porukama?",
        "opts": [
          "Kao da vrijede samo za davne narode",
          "Kao prema tekstu bez veze s vlastitim životom",
          "Kao prema sadržaju čije značenje nije važno",
          "Kao da su upućene njemu, u njegovom vremenu i okolnostima"
        ],
        "correct": 3,
        "ex": "Uvod poziva na lični doživljaj poruka, koji pokreće promjenu i preporod duše.",
        "page": 33,
        "section": "Uvod",
        "afterIntro": false,
        "id": "lekcija-008-q003"
      },
      {
        "q": "Šta poručuje navod Ta-Ha, 2–3?",
        "opts": [
          "Čitanje treba izbjegavati ako nešto odmah ne razumijemo",
          "Kur’anske poruke ne daju životne smjernice",
          "Kur’an nije objavljen da se čovjek muči, nego da bude pouka",
          "Kur’an je namijenjen samo učenjacima"
        ],
        "correct": 2,
        "ex": "U lekciji je navedeno: „Ne objavljujemo ti Kur’an da se mučiš, već da bude pouka...”",
        "page": 34,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-008-q004"
      },
      {
        "q": "Kako je Kur’an opisan u navedenom ajetu El-Isra’, 82?",
        "opts": [
          "Kao tekst koji ne dotiče ljudsku dušu",
          "Kao lijek i milost vjernicima",
          "Samo kao zbir historijskih podataka",
          "Kao zamjena za svaki ljudski trud"
        ],
        "correct": 1,
        "ex": "Lekcija povezuje ovaj navod s utjehom i smirenjem u brigama, strahu i nemiru.",
        "page": 34,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-008-q005"
      },
      {
        "q": "Kojim nazivom je Objava označena u navodu Eš-Šura, 52 i kako ga lekcija objašnjava?",
        "opts": [
          "Ruh, odnosno duša",
          "Leksika, odnosno sve riječi jezika",
          "Tefsir, odnosno tumačenje",
          "Džuz, odnosno dvadeset stranica"
        ],
        "correct": 0,
        "ex": "U navodu stoji „ruh (dušu)”, a lekcija naglašava povezanost Kur’ana s potrebama ljudske duše.",
        "page": 34,
        "section": "Uvod · ajet",
        "afterIntro": false,
        "id": "lekcija-008-q006"
      },
      {
        "q": "Šta se u lekciji uzima kao dozvola za prevođenje Kur’ana?",
        "opts": [
          "Odluka da se prestane učiti na arapskom",
          "Samo pojava štamparija",
          "Samo razvoj radija i televizije",
          "Poslanikova naredba da se ajeti iz pisama susjednim vladarima prevedu na njihove jezike"
        ],
        "correct": 3,
        "ex": "Odjeljak „Uči o prijevođenju Kur’ana” izdvaja prevođenje ajeta u Poslanikovim pismima.",
        "page": 34,
        "section": "Uči o prijevođenju Kur’ana",
        "afterIntro": true,
        "id": "lekcija-008-q007"
      },
      {
        "q": "Zašto bogatstvo arapskog jezika može otežati doslovno prevođenje Kur’ana?",
        "opts": [
          "Sve riječi u arapskom imaju samo jedno isto značenje",
          "Prevodilac ne treba razumjeti jezičke konstrukcije",
          "Izrazi i konstrukcije nose bogata značenja koja je teško doslovno prenijeti",
          "Arapski jezik nema dovoljno izraza"
        ],
        "correct": 2,
        "ex": "Lekcija povezuje leksičko bogatstvo s ljepotom i preciznošću kazivanja, ali i zahtjevnošću prijevoda.",
        "page": 34,
        "section": "Uči o prijevođenju Kur’ana",
        "afterIntro": true,
        "id": "lekcija-008-q008"
      },
      {
        "q": "Koja znanja prevodilac Kur’ana treba dobro poznavati prema lekciji?",
        "opts": [
          "Samo korištenje računara",
          "Arapski jezik, historijski kontekst objave i životopis Poslanika, a.s.",
          "Samo pravopis bosanskog jezika",
          "Samo datume izdanja drugih prijevoda"
        ],
        "correct": 1,
        "ex": "Sva tri navedena područja istaknuta su kao važna za odgovorno prevođenje.",
        "page": 34,
        "section": "Uči o prijevođenju Kur’ana",
        "afterIntro": true,
        "id": "lekcija-008-q009"
      },
      {
        "q": "Šta, prema lekciji, utječe na svaki prijevod?",
        "opts": [
          "Sposobnosti, usmjerenje i sklonosti prevodioca te društveno-civilizacijski trenutak",
          "Isključivo boja korica knjige",
          "Samo broj odštampanih primjeraka",
          "Samo mjesto čuvanja knjige"
        ],
        "correct": 0,
        "ex": "Prijevod je pokušaj razumijevanja značenja poruka za određeno civilizacijsko doba.",
        "page": 35,
        "section": "Uči o prijevođenju Kur’ana",
        "afterIntro": true,
        "id": "lekcija-008-q010"
      },
      {
        "q": "Koji su prevodioci u udžbeniku zajedno navedeni uz Sarajevo, prijevod 1936. i štampanje 1969. godine?",
        "opts": [
          "Besim Korkut i Mustafa Mlivo",
          "Enes Karić i Ramo Atajić",
          "Ali Riza Karabeg i Esad Duraković",
          "Hafiz Muhammed Pandža i Džemaluddin Čaušević"
        ],
        "correct": 3,
        "ex": "Datumi i mjesto slijede popis u ovom udžbeniku: Pandža i Čaušević, Sarajevo, preveden 1936, štampan 1969.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q011"
      },
      {
        "q": "Koji je prevodilac u udžbeniku naveden uz Mostar, prijevod 1937. i štampanje 1991. godine?",
        "opts": [
          "Mustafa Mlivo",
          "Ramo Atajić",
          "Ali Riza Karabeg",
          "Besim Korkut"
        ],
        "correct": 2,
        "ex": "Popis uz Ali Rizu Karabega navodi Mostar i ove dvije godine.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q012"
      },
      {
        "q": "Čiji je prijevod prema udžbeniku najzastupljeniji u kućama Bošnjaka i naveden kao štampan u Sarajevu 1977. godine?",
        "opts": [
          "Esada Durakovića",
          "Besima Korkuta",
          "Mustafe Mlive",
          "Rame Atajića"
        ],
        "correct": 1,
        "ex": "Udžbenik prijevod Besima Korkuta izdvaja i kao prijevod s najviše izdanja.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q013"
      },
      {
        "q": "Koji par prevodioca i mjesta odgovara izdanju iz 1994. godine u popisu?",
        "opts": [
          "Mustafa Mlivo – Bugojno",
          "Enes Karić – Sarajevo",
          "Ramo Atajić – München",
          "Ali Riza Karabeg – Mostar"
        ],
        "correct": 0,
        "ex": "Za Mustafu Mlivu navedeni su Bugojno i štampanje 1994. godine.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q014"
      },
      {
        "q": "Koji je prijevod naveden kao štampan u Sarajevu 1995. godine?",
        "opts": [
          "Prijevod Rame Atajića",
          "Prijevod Mustafe Mlive",
          "Prijevod Ali Rize Karabega",
          "Prijevod Enesa Karića"
        ],
        "correct": 3,
        "ex": "Popis povezuje Enesa Karića sa Sarajevom i 1995. godinom.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q015"
      },
      {
        "q": "Koji je prevodilac naveden uz München i 2001. godinu?",
        "opts": [
          "Besim Korkut",
          "Hafiz Muhammed Pandža",
          "Ramo Atajić",
          "Esad Duraković"
        ],
        "correct": 2,
        "ex": "Za Ramu Atajića udžbenik navodi München i štampanje 2001. godine.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q016"
      },
      {
        "q": "Koji je prijevod naveden kao štampan u Sarajevu 2004. godine?",
        "opts": [
          "Prijevod Džemaluddina Čauševića i Muhammeda Pandže",
          "Prijevod Esada Durakovića",
          "Prijevod Enesa Karića",
          "Prijevod Mustafe Mlive"
        ],
        "correct": 1,
        "ex": "Za Esada Durakovića navedeni su Sarajevo i 2004. godina.",
        "page": 35,
        "section": "Prevodioci · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q017"
      },
      {
        "q": "Kako hadis objašnjava nagradu za harf i primjer ELIF LAM MIM?",
        "opts": [
          "Za harf je dobro djelo s desetorostrukom nagradom; ELIF, LAM i MIM su tri zasebna harfa",
          "ELIF LAM MIM zajedno su samo jedan harf",
          "Nagrada se spominje samo za cijelu suru",
          "Broj harfova nije povezan s primjerom u hadisu"
        ],
        "correct": 0,
        "ex": "Hadis izričito razlikuje tri harfa i navodi desetorostruku nagradu za dobro djelo.",
        "page": 36,
        "section": "Razmisli i uradi · hadis",
        "afterIntro": true,
        "id": "lekcija-008-q018"
      },
      {
        "q": "Ako Bismilla prema lekciji ima 19 harfova, koji račun primjenjuje navedenu desetorostruku nagradu?",
        "opts": [
          "19 + 10 = 29",
          "19 × 1 = 19",
          "19 − 10 = 9",
          "19 × 10 = 190"
        ],
        "correct": 3,
        "ex": "Primjena navedenog primjera: 19 harfova predstavlja 19 dobrih djela, uz desetorostruku nagradu opisanu u hadisu.",
        "page": 36,
        "section": "Razmisli i uradi · primjena",
        "afterIntro": true,
        "id": "lekcija-008-q019"
      },
      {
        "q": "Koje podatke traži tabela praćenja učenja Kur’ana?",
        "opts": [
          "Samo broj stranica bez drugih podataka",
          "Samo mjesto i godinu štampanja",
          "Suru i broj ajeta, broj harfova, broj sevapa i provedeno vrijeme",
          "Samo ime prevodioca i boju korica"
        ],
        "correct": 2,
        "ex": "Tabela prati ove podatke za jedan ajet, pola stranice, jednu, tri i pet stranica.",
        "page": 36,
        "section": "Razmisli i uradi",
        "afterIntro": true,
        "id": "lekcija-008-q020"
      },
      {
        "q": "Kako se prema „Nauči i primjenjuj” treba pripremiti za čitanje prijevoda?",
        "opts": [
          "Odložiti čitanje dok ne naučimo sve napamet",
          "Uzeti abdest i pristojno se obući",
          "Birati samo najskuplju odjeću",
          "Čitati isključivo kada nas neko gleda"
        ],
        "correct": 1,
        "ex": "Ove dvije preporuke stoje na početku popisa u udžbeniku.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q021"
      },
      {
        "q": "Kakvo mjesto i odnos prema Kur’anu preporučuje lekcija?",
        "opts": [
          "Tiho i mirno mjesto te odnos s poštovanjem",
          "Bučno mjesto i žurbu",
          "Mjesto s mnogo ometanja i usputno čitanje",
          "Čitanje bez obraćanja pažnje na knjigu"
        ],
        "correct": 0,
        "ex": "Popis povezuje mirno okruženje s poštovanjem prema Kur’anu.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q022"
      },
      {
        "q": "Kako treba čitati i prihvatati ajete prema preporukama u lekciji?",
        "opts": [
          "Samo brzo, bez razmišljanja",
          "Kao poruke namijenjene isključivo drugima",
          "Samo radi broja pročitanih redova",
          "Pažljivo i s razumijevanjem, kao lično upućene poruke koje prihvatamo kao istinu"
        ],
        "correct": 3,
        "ex": "Popis traži pažnju, razumijevanje, lični odnos prema poruci i prihvatanje pročitanih ajeta kao istine.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q023"
      },
      {
        "q": "Zašto se prema lekciji trebamo često vraćati pročitanim ajetima?",
        "opts": [
          "Da ih više nikada ne povezujemo sa životom",
          "Samo da zapamtimo broj stranice",
          "Da ih počnemo primjenjivati",
          "Da bismo izbjegli njihovo značenje"
        ],
        "correct": 2,
        "ex": "Čitanje i proučavanje povezani su s obavezom primjene kur’anskih propisa.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q024"
      },
      {
        "q": "Koliko vremena svakog dana lekcija preporučuje odvojiti za druženje s Kur’anom?",
        "opts": [
          "Isključivo cijeli slobodan dan",
          "Bar 15 minuta",
          "Samo jednu minutu sedmično",
          "Jedan dan godišnje"
        ],
        "correct": 1,
        "ex": "U popisu je navedeno: svaki dan bar 15 minuta.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q025"
      },
      {
        "q": "Šta treba raditi s pročitanim i onim što ne razumijemo?",
        "opts": [
          "Razmišljati o pročitanom i razgovarati s drugima o nejasnom",
          "Preskočiti svaku nejasnoću bez pokušaja razumijevanja",
          "Nikada ne postavljati pitanja",
          "Pamtiti samo zvuk riječi"
        ],
        "correct": 0,
        "ex": "Posljednje dvije preporuke traže razmišljanje i razgovor o onome što ne razumijemo.",
        "page": 36,
        "section": "Nauči i primjenjuj",
        "afterIntro": true,
        "id": "lekcija-008-q026"
      },
      {
        "q": "Kako hadis iz „Lijepo je znati i ovo” opisuje Kur’an i odnos prema njemu?",
        "opts": [
          "Kao tekst koji se ne treba učiti",
          "Kao sadržaj rezerviran samo za prevodioce",
          "Kao knjigu bez utjecaja na srce",
          "Kao Allahovu gozbu; poziva na učenje, sigurnost onoga ko joj prisustvuje i radost onoga ko voli Kur’an"
        ],
        "correct": 3,
        "ex": "Navod kaže da Allah neće kazniti srce u kojem je Kur’an i zatim koristi sliku Allahove gozbe.",
        "page": 36,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-008-q027"
      },
      {
        "q": "Koju počast hadis navodi roditeljima onoga ko uči Kur’an i radi po njemu?",
        "opts": [
          "Nagradu vezanu isključivo za brzo čitanje bez primjene",
          "Obećanje da njihovo dijete više nema obaveza",
          "Krunu na Sudnjem danu, svjetliju od svjetlosti Sunca u dunjalučkim kućama",
          "Samo pohvalu za lijep izgled knjige"
        ],
        "correct": 2,
        "ex": "Hadis povezuje učenje s radom po Kur’anu, spominje krunu roditeljima i još veće počasti samom učaču.",
        "page": 36,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-008-q028"
      },
      {
        "q": "Kako „Uradi-pokaži” opisuje trajanje i oblike kur’anske mudžize?",
        "opts": [
          "Odnosi se samo na broj stranica knjige",
          "Traje do Sudnjeg dana; navode se stilističke, zakonodavne, reformatorske, brojčane i naučne nadnaravnosti",
          "Trajala je samo za života Muhammeda, a.s.",
          "Ograničena je samo na jedan prijevod"
        ],
        "correct": 1,
        "ex": "Kur’an je u lekciji opisan kao trajna mudžiza, za razliku od vremenski ograničenih mudžiza ranijih poslanika.",
        "page": 37,
        "section": "Uradi-pokaži",
        "afterIntro": true,
        "id": "lekcija-008-q029"
      },
      {
        "q": "Koji raspored brojeva odgovara primjerima parova riječi navedenim u udžbeniku?",
        "opts": [
          "Čovjek i žena: po 24; dunjaluk i ahiret: po 115; melek i šejtan: po 88",
          "Čovjek i žena: po 115; dunjaluk i ahiret: po 88; melek i šejtan: po 24",
          "Čovjek i žena: po 88; dunjaluk i ahiret: po 24; melek i šejtan: po 115",
          "Svi navedeni parovi: po 12"
        ],
        "correct": 0,
        "ex": "Ovo su brojevi koje udžbenik navodi u odjeljku o brojčanoj nadnaravnosti.",
        "page": 37,
        "section": "Uradi-pokaži · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q030"
      },
      {
        "q": "Koliko puta su, prema primjerima u udžbeniku, navedene riječi dan i mjesec?",
        "opts": [
          "Dan 12 puta, a mjesec 365 puta",
          "Obje po 24 puta",
          "Obje po 88 puta",
          "Dan 365 puta, a mjesec 12 puta"
        ],
        "correct": 3,
        "ex": "Udžbenik ove brojeve povezuje s brojem dana i mjeseci u godini.",
        "page": 37,
        "section": "Uradi-pokaži · podaci iz udžbenika",
        "afterIntro": true,
        "id": "lekcija-008-q031"
      },
      {
        "q": "Koje povezivanje oblasti i ajeta odgovara tabeli na stranici 37?",
        "opts": [
          "Medicina – Jusuf, 43; geografija – Ez-Zarijat, 38; historija – El-‘Alek, 15–16; fizika – El-Furkan, 53",
          "Sve četiri oblasti povezane su samo s Ta-Ha, 2–3",
          "Medicina – El-‘Alek, 15–16; geografija – El-Furkan, 53; historija – Jusuf, 43 i Ez-Zarijat, 38; fizika – El-Enbija’, 30",
          "Medicina – El-Furkan, 53; geografija – El-‘Alek, 15–16; historija – El-Enbija’, 30; fizika – Jusuf, 43"
        ],
        "correct": 2,
        "ex": "Tabela daje ove reference, a zadatak traži da učenik pronađe prijevod i tumačenje navedenih ajeta.",
        "page": 37,
        "section": "Uradi-pokaži · tabela",
        "afterIntro": true,
        "id": "lekcija-008-q032"
      },
      {
        "q": "Šta znači sevab prema pojmovniku ove lekcije?",
        "opts": [
          "Naučna disciplina tumačenja Kur’ana",
          "Dobro djelo",
          "Sve riječi nekog jezika",
          "Dio Kur’ana od 20 stranica"
        ],
        "correct": 1,
        "ex": "U pojmovniku na stranici 37 sevab je objašnjen kao dobro djelo.",
        "page": 37,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "sevab"
        ],
        "id": "lekcija-008-q033"
      },
      {
        "q": "Šta je leksika?",
        "opts": [
          "Sve riječi nekog jezika",
          "Samo pravila pisanja velikog slova",
          "Samo prijevod jednog ajeta",
          "Naziv jedne sure"
        ],
        "correct": 0,
        "ex": "Leksika označava cjelokupan fond riječi nekog jezika.",
        "page": 37,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "leksika"
        ],
        "id": "lekcija-008-q034"
      },
      {
        "q": "Šta je džuz Kur’ana prema pojmovniku?",
        "opts": [
          "Svaka pojedinačna riječ",
          "Prijevod cijelog Kur’ana",
          "Naziv za tumača Kur’ana",
          "Dio Kur’ana od 20 stranica"
        ],
        "correct": 3,
        "ex": "Pojmovnik džuz određuje kao dio Kur’ana od 20 stranica.",
        "page": 37,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "džuz Kur’ana"
        ],
        "id": "lekcija-008-q035"
      },
      {
        "q": "Šta znači mudžiza?",
        "opts": [
          "Zbir svih riječi jednog jezika",
          "Svako izdanje prijevoda",
          "Nadnaravno, natprirodno djelo koje ljudi nisu u stanju učiniti",
          "Svaki svakodnevni ljudski postupak"
        ],
        "correct": 2,
        "ex": "Ovo je definicija mudžize iz pojmovnika.",
        "page": 37,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "mudžiza"
        ],
        "id": "lekcija-008-q036"
      },
      {
        "q": "Čime se bavi tefsir?",
        "opts": [
          "Isključivo pisanjem životopisa prevodilaca",
          "Tumačenjem Kur’ana",
          "Samo brojanjem stranica",
          "Samo štampanjem prijevoda"
        ],
        "correct": 1,
        "ex": "Tefsir je naučna disciplina koja se bavi tumačenjem Kur’ana.",
        "page": 37,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "tefsir"
        ],
        "id": "lekcija-008-q037"
      },
      {
        "q": "Koje vrijednosti Kur’ana ističe početak i sredina završnog hadisa?",
        "opts": [
          "Vijesti o prošlosti i budućnosti, sud među ljudima, jasan govor, Allahovo čvrsto uže, mudru opomenu i Pravi put",
          "Samo podatke o mjestima štampanja",
          "Samo pravila ukrašavanja knjige",
          "Samo popis imena naroda bez upute"
        ],
        "correct": 0,
        "ex": "Zadaća traži izdvajanje ovih vrijednosti iz navedenog hadisa; u njemu se upozorava i na traženje upute drugdje.",
        "page": 37,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-008-q038"
      },
      {
        "q": "Šta završni hadis kaže o ponavljanju i neiscrpnosti Kur’ana?",
        "opts": [
          "Njegova vrijednost nestaje nakon prvog čitanja",
          "Učeni se njime trebaju baviti samo jednom",
          "Njegove poruke mijenjaju se prema ljudskim strastima",
          "Ne može se istrošiti stalnim ponavljanjem, učeni ga se ne mogu zasititi i nema kraja njegovim divotama"
        ],
        "correct": 3,
        "ex": "Hadis navodi i da ga strasti ne mogu iskriviti niti jezici izmijeniti.",
        "page": 37,
        "section": "Odaberi zadaću · hadis",
        "afterIntro": true,
        "id": "lekcija-008-q039"
      },
      {
        "q": "Koja tri načina izučavanja Kur’ana navodi zadaća i kako se prijevodi mogu dalje istraživati?",
        "opts": [
          "Samo slušanje bez pokušaja razumijevanja",
          "Samo gledanje korica i brojanje knjiga",
          "Učenje na arapskom, čitanje prijevoda i korištenje tefsira; zatim poređenje različitih prijevoda istih ajeta",
          "Samo pamćenje datuma štampanja bez čitanja"
        ],
        "correct": 2,
        "ex": "Zadaća povezuje tri načina izučavanja te traži poređenje prijevoda istih ajeta i obrazloženje zaključka.",
        "page": 37,
        "section": "Odaberi zadaću",
        "afterIntro": true,
        "id": "lekcija-008-q040"
      }
    ],
    "exercises": [
      {
        "title": "Bismilla – značenje",
        "kind": "Bismilla",
        "source": "Prijevod naveden u uvodnom kazivanju · str. 34",
        "parts": [
          "U",
          "ime",
          "Allaha",
          "Milostivog,",
          "Samilosnog."
        ],
        "id": "lekcija-008-s001",
        "clozeId": "lekcija-008-d001"
      },
      {
        "title": "Hvala Gospodaru svih svjetova",
        "kind": "Ajet · El-Fatiha",
        "source": "Riječi iz El-Fatihe izdvojene u kazivanju · str. 34",
        "parts": [
          "Hvala",
          "Allahu,",
          "Gospodaru",
          "svih",
          "svjetova."
        ],
        "id": "lekcija-008-s002",
        "clozeId": "lekcija-008-d002"
      },
      {
        "title": "Kur’an kao pouka",
        "kind": "Ajeti · Ta-Ha",
        "source": "Ta-Ha, 2–3 · odlomak iz udžbenika, str. 34",
        "parts": [
          "Ne",
          "objavljujemo",
          "ti",
          "Kur’an",
          "da",
          "se",
          "mučiš,",
          "već",
          "da",
          "bude",
          "pouka..."
        ],
        "id": "lekcija-008-s003",
        "clozeId": "lekcija-008-d003"
      },
      {
        "title": "Lijek i milost",
        "kind": "Ajet · El-Isra’",
        "source": "El-Isra’, 82 · odlomak iz udžbenika, str. 34",
        "parts": [
          "Mi",
          "objavljujemo",
          "u",
          "Kur’anu",
          "ono",
          "što",
          "je",
          "lijek",
          "i",
          "milost",
          "vjernicima..."
        ],
        "id": "lekcija-008-s004",
        "clozeId": "lekcija-008-d004"
      },
      {
        "title": "Objava kao ruh",
        "kind": "Ajet · Eš-Šura",
        "source": "Eš-Šura, 52 · odlomak iz udžbenika, str. 34",
        "parts": [
          "I",
          "na",
          "takav",
          "način",
          "Mi",
          "tebi",
          "objavljujemo",
          "ruh",
          "(dušu)",
          "po",
          "našoj",
          "naredbi..."
        ],
        "id": "lekcija-008-s005",
        "clozeId": "lekcija-008-d005"
      },
      {
        "title": "Nagrada za svaki harf",
        "kind": "Hadis · harf",
        "source": "„Razmisli i uradi” · str. 36",
        "parts": [
          "Ko",
          "prouči",
          "samo",
          "jedan",
          "harf",
          "(slovo)",
          "iz",
          "Kur’ana",
          "učinio",
          "je",
          "dobro",
          "djelo,",
          "a",
          "za",
          "dobro",
          "djelo",
          "nagrada",
          "je",
          "desetorostruka.",
          "Ja",
          "ne",
          "kažem",
          "da",
          "je",
          "ELIF",
          "LAM",
          "MIM",
          "jedan",
          "harf,",
          "nego",
          "ELIF",
          "je",
          "harf,",
          "LAM",
          "je",
          "harf",
          "i",
          "MIM",
          "je",
          "harf."
        ],
        "id": "lekcija-008-s006",
        "clozeId": "lekcija-008-d006"
      },
      {
        "title": "Kur’an je Allahova gozba",
        "kind": "Hadis · učenje Kur’ana",
        "source": "Prvi navod iz „Lijepo je znati i ovo” · str. 36",
        "parts": [
          "Učite",
          "Kur’an",
          "jer",
          "Uzvišeni",
          "Allah",
          "neće",
          "kazniti",
          "srce",
          "u",
          "kojem",
          "je",
          "Kur’an.",
          "Kur’an",
          "je",
          "Allahova",
          "gozba,",
          "siguran",
          "je",
          "onaj",
          "ko",
          "joj",
          "prisustvuje",
          "i",
          "neka",
          "se",
          "raduje",
          "onaj",
          "ko",
          "voli",
          "Kur’an."
        ],
        "id": "lekcija-008-s007",
        "clozeId": "lekcija-008-d007"
      },
      {
        "title": "Počast roditeljima",
        "kind": "Hadis · učenje i primjena",
        "source": "Drugi navod iz „Lijepo je znati i ovo” · str. 36",
        "parts": [
          "Ko",
          "bude",
          "učio",
          "Kur’an",
          "i",
          "radio",
          "po",
          "njemu,",
          "Allah",
          "će",
          "njegove",
          "roditelje",
          "na",
          "Sudnjem",
          "danu",
          "odlikovati",
          "krunom",
          "čija",
          "će",
          "svjetlost",
          "biti",
          "ljepša",
          "i",
          "blistavija",
          "od",
          "svjetlosti",
          "Sunca",
          "u",
          "dunjalučkim",
          "kućama.",
          "Šta",
          "tek",
          "mislite",
          "kakve",
          "će",
          "počasti",
          "imati",
          "on",
          "sam!"
        ],
        "id": "lekcija-008-s008",
        "clozeId": "lekcija-008-d008"
      },
      {
        "title": "Vijesti i jasan govor",
        "kind": "Završni hadis · dio 1",
        "source": "Dio hadiskog odlomka iz „Odaberi zadaću” · str. 37",
        "parts": [
          "U",
          "Kur’anu",
          "su",
          "vijesti",
          "o",
          "onome",
          "što",
          "je",
          "bilo",
          "prije",
          "vas",
          "i",
          "naviješća",
          "o",
          "onome",
          "što",
          "će",
          "biti",
          "poslije",
          "vas,",
          "kao",
          "i",
          "sud",
          "o",
          "onome",
          "što",
          "je",
          "među",
          "vama.",
          "On",
          "je",
          "jasni",
          "govor",
          "i",
          "nije",
          "lakrdija..."
        ],
        "id": "lekcija-008-s009",
        "clozeId": "lekcija-008-d009"
      },
      {
        "title": "Čvrsto uže i Pravi put",
        "kind": "Završni hadis · dio 2",
        "source": "Dio hadiskog odlomka iz „Odaberi zadaću” · str. 37",
        "parts": [
          "Onoga",
          "ko",
          "traži",
          "uputu",
          "u",
          "nečemu",
          "drugom,",
          "Allah",
          "će",
          "u",
          "zabludi",
          "ostaviti!",
          "Kur’an",
          "je",
          "Allahovo",
          "čvrsto",
          "uže,",
          "on",
          "je",
          "mudra",
          "opomena",
          "i",
          "Pravi",
          "put."
        ],
        "id": "lekcija-008-s010",
        "clozeId": "lekcija-008-d010"
      },
      {
        "title": "Neiscrpnost kur’anskih poruka",
        "kind": "Završni hadis · dio 3",
        "source": "Dio hadiskog odlomka iz „Odaberi zadaću” · str. 37",
        "parts": [
          "Strasti",
          "ga",
          "ne",
          "mogu",
          "iskriviti,",
          "niti",
          "ga",
          "jezici",
          "mogu",
          "izmijeniti.",
          "Njega",
          "se",
          "učeni",
          "ne",
          "mogu",
          "zasititi",
          "niti",
          "se",
          "on",
          "stalnim",
          "ponavljanjem",
          "može",
          "istrošiti.",
          "Nema",
          "kraja",
          "njegovim",
          "divotama..."
        ],
        "id": "lekcija-008-s011",
        "clozeId": "lekcija-008-d011"
      },
      {
        "title": "Vrijednosti Kur’ana – cijeli odlomak",
        "kind": "Završni hadis · cijeli odlomak",
        "source": "Cijeli odlomak naveden u udžbeniku, ne potpuni hadis · str. 37",
        "parts": [
          "U",
          "Kur’anu",
          "su",
          "vijesti",
          "o",
          "onome",
          "što",
          "je",
          "bilo",
          "prije",
          "vas",
          "i",
          "naviješća",
          "o",
          "onome",
          "što",
          "će",
          "biti",
          "poslije",
          "vas,",
          "kao",
          "i",
          "sud",
          "o",
          "onome",
          "što",
          "je",
          "među",
          "vama.",
          "On",
          "je",
          "jasni",
          "govor",
          "i",
          "nije",
          "lakrdija...",
          "Onoga",
          "ko",
          "traži",
          "uputu",
          "u",
          "nečemu",
          "drugom,",
          "Allah",
          "će",
          "u",
          "zabludi",
          "ostaviti!",
          "Kur’an",
          "je",
          "Allahovo",
          "čvrsto",
          "uže,",
          "on",
          "je",
          "mudra",
          "opomena",
          "i",
          "Pravi",
          "put.",
          "Strasti",
          "ga",
          "ne",
          "mogu",
          "iskriviti,",
          "niti",
          "ga",
          "jezici",
          "mogu",
          "izmijeniti.",
          "Njega",
          "se",
          "učeni",
          "ne",
          "mogu",
          "zasititi",
          "niti",
          "se",
          "on",
          "stalnim",
          "ponavljanjem",
          "može",
          "istrošiti.",
          "Nema",
          "kraja",
          "njegovim",
          "divotama..."
        ],
        "id": "lekcija-008-s012",
        "clozeId": "lekcija-008-d012"
      }
    ],
    "focus": "40 pitanja: 6 iz uvoda i 34 iz nastavka lekcije. Obuhvaćeni su svi navedeni prevodioci, preporuke za čitanje, poruke ajeta i hadisa te svih pet novih pojmova.",
    "notes": [
      [
        "Razumijevanje i primjena · str. 33–34",
        "Prijevod značenja pomaže onima koji ne razumiju arapski da shvate poruke i primijene upute. Čitalac se prema njima odnosi kao da su upućene upravo njemu. Ta-Ha, 2–3 ističe pouku; El-Isra’, 82 lijek i milost; Eš-Šura, 52 koristi naziv ruh, objašnjen u lekciji kao duša."
      ],
      [
        "Prevođenje je zahtjevan posao · str. 34–35",
        "Lekcija kao dozvolu za prevođenje navodi Poslanikovu naredbu da se ajeti u pismima susjednim vladarima prevedu na njihove jezike. Širenje islama povećalo je potrebu za prijevodima. Jezičko bogatstvo otežava doslovno prevođenje. Važni su arapski jezik, historijski kontekst objave i Poslanikov životopis. Prijevod odražava i prevodioca i vrijeme u kojem nastaje."
      ],
      [
        "Prevodioci: prvi dio popisa · str. 35",
        "Podaci kako su navedeni u ovom udžbeniku: Hafiz Muhammed Pandža i Džemaluddin Čaušević – Sarajevo, preveden 1936, štampan 1969; Ali Riza Karabeg – Mostar, preveden 1937, štampan 1991; Besim Korkut – Sarajevo, štampan 1977. Korkutov prijevod udžbenik izdvaja kao najzastupljeniji u kućama Bošnjaka i s najviše izdanja."
      ],
      [
        "Prevodioci: nastavak popisa · str. 35",
        "Mustafa Mlivo – Bugojno, 1994; Enes Karić – Sarajevo, 1995; Ramo Atajić – München, 2001; Esad Duraković – Sarajevo, 2004. Godine u ovom nastavku označavaju štampanje prema popisu iz udžbenika. Razvoj tehnologije omogućio je prisustvo prijevoda na CD-u, DVD-u, mobitelu, radiju i televiziji."
      ],
      [
        "Kako čitati prijevod · str. 36",
        "Prema preporukama lekcije: uzmi abdest, pristojno se obuci, odaberi tiho i mirno mjesto, odnosi se prema Kur’anu s poštovanjem. Čitaj pažljivo i s razumijevanjem, kao da je svaki ajet upućen tebi, i prihvataj ga kao istinu. Vraćaj se ajetima do njihove primjene. Odvoji bar 15 minuta dnevno, razmišljaj i razgovaraj o onome što ne razumiješ."
      ],
      [
        "Hadisi o učenju i djelovanju · str. 36",
        "Za svaki proučeni harf navodi se dobro djelo s desetorostrukom nagradom. ELIF, LAM i MIM su zasebni harfovi. Bismilla u primjeru ima 19 harfova. Drugi navodi opisuju Kur’an kao Allahovu gozbu i počast roditeljima onoga ko uči Kur’an i radi po njemu. Tabela prati suru i ajet, harfove, sevape i vrijeme učenja."
      ],
      [
        "Mudžiza i brojevi u udžbeniku · str. 37",
        "Kur’an je opisan kao mudžiza do Sudnjeg dana, sa stilističkim, zakonodavnim, reformatorskim, brojčanim i naučnim nadnaravnostima. Udžbenik navodi ove primjere brojanja: čovjek/žena po 24, dunjaluk/ahiret po 115, melek/šejtan po 88, dan 365, mjesec 12. Pitanja provjeravaju navedene podatke iz lekcije."
      ],
      [
        "Tabela za istraživanje ajeta · str. 37",
        "Medicina: El-‘Alek, 15–16. Geografija: El-Furkan, 53. Historija: Jusuf, 43 i Ez-Zarijat, 38. Fizika: El-Enbija’, 30. Udžbenik daje reference, a od učenika traži pronalaženje prijevoda i tefsira; sam tekst tih ajeta nije odštampan u ovoj tabeli."
      ],
      [
        "Svih pet novih pojmova · str. 37",
        "Sevab: dobro djelo. Leksika: sve riječi nekog jezika. Džuz Kur’ana: dio Kur’ana od 20 stranica, prema pojmovniku. Mudžiza: nadnaravno, natprirodno djelo koje ljudi nisu u stanju učiniti. Tefsir: naučna disciplina tumačenja Kur’ana."
      ],
      [
        "Završni hadis i zadaća · str. 37",
        "Iz hadiskog odlomka izdvoji: vijesti o prošlosti i budućnosti, sud među ljudima, jasan govor, Allahovo čvrsto uže, mudru opomenu i Pravi put. Navod ističe neiscrpnost poruka i otpornost na iskrivljavanje. Kur’an se izučava učenjem na arapskom, čitanjem prijevoda i korištenjem tefsira. Poredi prijevode istih ajeta i obrazloži zaključke."
      ]
    ],
    "competencies": [],
    "vocabulary": [
      "sevab",
      "leksika",
      "džuz Kur’ana",
      "mudžiza",
      "tefsir"
    ],
    "note": "Vježbe sadrže tekstove koji su ispisani u lekciji. Skraćeni ajeti i završni hadis označeni su kao odlomci. Završni hadis vježba se u tri dijela i kao cijeli navedeni odlomak. Ajeti navedeni samo referencama u tabeli obrađeni su kroz pitanje i sažetak. Svaku riječ možeš pomjerati lijevo/desno ili na odabrano mjesto; pogrešne riječi nakon provjere su crvene.",
    "id": "lekcija-008"
  },
  {
    "title": "Čuvanje tradicije",
    "pages": "38–41",
    "questions": [
      {
        "q": "Šta obuhvata Tradicija Poslanika, a.s., odnosno njegov sunnet?",
        "opts": [
          "Samo pisane prijevode Kur’ana",
          "Njegove postupke, riječi i način vladanja",
          "Samo običaje naroda među kojima je živio",
          "Samo datume važnih događaja"
        ],
        "correct": 1,
        "ex": "Sunnet pojašnjava Kur’an i pokazuje njegovu praktičnu provedbu.",
        "page": 38,
        "section": "Osnova lekcije",
        "afterIntro": false,
        "vocabulary": [
          "sunnet"
        ],
        "id": "lekcija-009-q001"
      },
      {
        "q": "Koju ulogu Poslanika ističe ajet En-Nahl, 44?",
        "opts": [
          "Objašnjava ljudima ono što im se objavljuje da bi razmislili",
          "Određuje da se o Objavi ne razmišlja",
          "Prenosi samo historijske podatke",
          "Zamjenjuje Kur’an vlastitim riječima"
        ],
        "correct": 0,
        "ex": "Ajet povezuje objavu Kur’ana s Poslanikovim objašnjenjem i ljudskim razmišljanjem.",
        "page": 38,
        "section": "Ajet · En-Nahl",
        "afterIntro": false,
        "id": "lekcija-009-q002"
      },
      {
        "q": "Koja tvrdnja odgovara ajetu En-Nisa’, 80?",
        "opts": [
          "Pokornost Poslaniku isključuje pokornost Allahu",
          "Slijeđenje sunneta nema veze s vjerovanjem",
          "Ajet govori samo o zapisivanju hadisa",
          "Pokornost Poslaniku povezana je s pokornošću Allahu"
        ],
        "correct": 3,
        "ex": "U ajetu stoji: „Onaj ko se pokorava Poslaniku pokorava se i Allahu.”",
        "page": 38,
        "section": "Ajet · En-Nisa’",
        "afterIntro": false,
        "id": "lekcija-009-q003"
      },
      {
        "q": "Šta znači Aišino svjedočenje da je Muhammed, a.s., bio „živi Kur’an”?",
        "opts": [
          "Kur’an je sadržavao samo njegov životopis",
          "Njegova praksa bila je odvojena od Objave",
          "Svojim životom praktično je provodio kur’anske upute",
          "Nije bilo potrebno pamtiti Kur’an"
        ],
        "correct": 2,
        "ex": "Opis ističe vezu njegovog ponašanja i kur’anskih uputa.",
        "page": 38,
        "section": "Osnova lekcije",
        "afterIntro": false,
        "id": "lekcija-009-q004"
      },
      {
        "q": "Zašto su učenjaci 2. i 3. stoljeća po Hidžri pokrenuli sakupljanje hadisa u zbirke?",
        "opts": [
          "Da bi sve narodne izreke proglasili hadisima",
          "Zbog važnosti sunneta i straha od njegovog gubljenja i izmjene",
          "Da bi prestali provjeravati prenosioce",
          "Da bi uklonili usmeno pamćenje iz historije"
        ],
        "correct": 1,
        "ex": "Pamćenju i usmenom prenošenju pridavan je veliki značaj, a bilježenje je služilo očuvanju Tradicije.",
        "page": 38,
        "section": "Sakupljanje hadisa",
        "afterIntro": false,
        "id": "lekcija-009-q005"
      },
      {
        "q": "Šta označava naziv El-Kutubu-s-sitte?",
        "opts": [
          "Šest knjiga prvaka hadiske nauke",
          "Šest dijelova svakog hadisa",
          "Šest načina prevođenja Kur’ana",
          "Šest prenosilaca u svakom senedu"
        ],
        "correct": 0,
        "ex": "Lekcija ovim nazivom označava šest poznatih hadiskih zbirki.",
        "page": 39,
        "section": "Zbirke · pojam",
        "afterIntro": false,
        "vocabulary": [
          "El-Kutubu-s-sitte"
        ],
        "id": "lekcija-009-q006"
      },
      {
        "q": "Koji par zbirke i autora je tačan?",
        "opts": [
          "Sahihu-l-Buhari — Muslim ibn el-Hadždžadž",
          "Sahihu-l-Buhari — Ebu Isa Et-Tirmizi",
          "Sahihu-l-Buhari — Ahmed ibn Šuajb En-Nesa’i",
          "Sahihu-l-Buhari — Muhammed ibn Ismail el-Buhari"
        ],
        "correct": 3,
        "ex": "Puni naslov naveden u lekciji je El-Džami’ el-Musned es-Sahih, poznatiji kao Sahihu-l-Buhari.",
        "page": 39,
        "section": "Zbirke hadisa",
        "afterIntro": false,
        "id": "lekcija-009-q007"
      },
      {
        "q": "Ko je autor El-Musnedu-s-Sahiha, poznatog kao Sahihu-l-Muslim?",
        "opts": [
          "Muhamed ibn Jezid",
          "Mehmed ef. Handžić",
          "Muslim ibn el-Hadždžadž",
          "Muhammed ibn Ismail el-Buhari"
        ],
        "correct": 2,
        "ex": "Udžbenik navodi oba naziva Muslimove zbirke.",
        "page": 39,
        "section": "Zbirke hadisa",
        "afterIntro": false,
        "id": "lekcija-009-q008"
      },
      {
        "q": "Koje povezivanje autora i zbirki odgovara udžbeniku?",
        "opts": [
          "Et-Tirmizi — Rijadu-s-salihin; Es-Sidžistani — Sahihu-l-Buhari",
          "Et-Tirmizi — Džami’-Sunen; Es-Sidžistani — Sunenu ebu Davud",
          "Et-Tirmizi — Muvetta’; Es-Sidžistani — Sahihu-l-Muslim",
          "Et-Tirmizi — Sunenu ebu Davud; Es-Sidžistani — Džami’-Sunen"
        ],
        "correct": 1,
        "ex": "Autori su Ebu Isa Et-Tirmizi i Ebu Davud Es-Sidžistani.",
        "page": 39,
        "section": "Zbirke hadisa",
        "afterIntro": false,
        "id": "lekcija-009-q009"
      },
      {
        "q": "Koji parovi imena i poznatijih naziva učenjaka su tačni?",
        "opts": [
          "Muhamed ibn Jezid — Ibn Madždže; Ahmed ibn Šuajb — En-Nesa’i",
          "Muhamed ibn Jezid — En-Nesa’i; Ahmed ibn Šuajb — Ibn Madždže",
          "Muhamed ibn Jezid — El-Buhari; Ahmed ibn Šuajb — Muslim",
          "Muhamed ibn Jezid — Et-Tirmizi; Ahmed ibn Šuajb — Es-Sidžistani"
        ],
        "correct": 0,
        "ex": "Oni su autori zbirki Sunenu ibn Madždže i Sunenu-n-Nesa’i.",
        "page": 39,
        "section": "Zbirke hadisa",
        "afterIntro": false,
        "id": "lekcija-009-q010"
      },
      {
        "q": "Kako lekcija razlikuje prve dvije zbirke od ostalih iz El-Kutubu-s-sitte?",
        "opts": [
          "Sve zbirke sadrže isključivo slabe hadise",
          "Samo preostale četiri imaju stroge kriterije, a prve dvije nemaju",
          "Razlikuju se samo po jeziku na kojem su napisane",
          "Buharija i Muslim uvrstili su najpouzdanije predaje; ostale sadrže i manje vjerodostojne i slabe hadise"
        ],
        "correct": 3,
        "ex": "Vrlo strogi kriteriji posebno su istaknuti za Sahihu-l-Buhari i Sahihu-l-Muslim.",
        "page": 39,
        "section": "Zbirke · vjerodostojnost",
        "afterIntro": false,
        "id": "lekcija-009-q011"
      },
      {
        "q": "Koji niz pravilno povezuje druga klasična djela s autorima?",
        "opts": [
          "Musned — Malik; Muvetta’ — Ebu Hanife; El-Edebu-l-mufred — Nevevi; Rijadu-s-salihin — Buhari",
          "Musned — Buhari; Muvetta’ — Nevevi; El-Edebu-l-mufred — Ebu Hanife; Rijadu-s-salihin — Malik",
          "Musned — Ebu Hanife; Muvetta’ — Malik; El-Edebu-l-mufred — Buhari; Rijadu-s-salihin — Nevevi",
          "Musned — Nevevi; Muvetta’ — Buhari; El-Edebu-l-mufred — Malik; Rijadu-s-salihin — Ebu Hanife"
        ],
        "correct": 2,
        "ex": "Sva četiri djela i njihovi autori navedeni su među klasičnim djelima prisutnim na našem jeziku.",
        "page": 39,
        "section": "Druga klasična djela",
        "afterIntro": false,
        "id": "lekcija-009-q012"
      },
      {
        "q": "Koga lekcija izdvaja kao najpoznatijeg bosanskohercegovačkog predstavnika novijeg doba u hadiskoj nauci?",
        "opts": [
          "Ali Rizu Karabega",
          "Mehmeda ef. Handžića",
          "Besima Korkuta",
          "Mustafu Mlivu"
        ],
        "correct": 1,
        "ex": "Mehmed ef. Handžić istaknut je u dijelu o hadiskoj nauci u Bosni i Hercegovini.",
        "page": 39,
        "section": "Hadiska nauka u BiH",
        "afterIntro": false,
        "id": "lekcija-009-q013"
      },
      {
        "q": "Zašto je Poslanik u početku zabranjivao zapisivanje hadisa, a kasnije ga poticao?",
        "opts": [
          "Radi sprečavanja miješanja s Božijim govorom; poticao ga je kada je Objava bila gotovo kompletirana",
          "Zato što hadis nije imao vrijednost; kasnije je zamijenio Kur’an",
          "Radi zabrane svakog pamćenja; kasnije je zabranio usmeno prenošenje",
          "Zato što nije bilo prenosilaca; kasnije su svi zapisi prihvatani bez provjere"
        ],
        "correct": 0,
        "ex": "Rubrika „Proširi znanje” povezuje promjenu s očuvanjem razlike između Objave i Poslanikovih riječi.",
        "page": 39,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q014"
      },
      {
        "q": "Čiju zbirku udžbenik navodi kao najpoznatiju iz vremena ranog zapisivanja hadisa?",
        "opts": [
          "Mehmeda ef. Handžića",
          "Imama Nevevija",
          "Abdullaha ibn Mubareka",
          "Enesa ibn Malika"
        ],
        "correct": 3,
        "ex": "Ovo pitanje provjerava podatak kako je naveden u rubrici „Proširi znanje”.",
        "page": 39,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q015"
      },
      {
        "q": "Na koji su problem učenjaci odgovorili posebno pažljivim propitivanjem prenosilaca?",
        "opts": [
          "Na zabranu proučavanja života prenosilaca",
          "Na zahtjev da se prihvati svaka popularna izreka",
          "Na pokušaje izmišljanja hadisa i pripisivanja tuđih riječi Poslaniku",
          "Na potrebu da se svi hadisi skrate na isti broj riječi"
        ],
        "correct": 2,
        "ex": "Poslije Poslanikove smrti pojavili su se pokušaji lažnog pripisivanja riječi, pa je provjera bila presudna.",
        "page": 39,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q016"
      },
      {
        "q": "Šta je sened?",
        "opts": [
          "Zbirka biografija prevodilaca Kur’ana",
          "Lanac prenosilaca hadisa",
          "Sam tekst hadisa",
          "Naziv za prijevod hadisa"
        ],
        "correct": 1,
        "ex": "Udžbenik sened izričito objašnjava kao lanac prenosilaca hadisa.",
        "page": 39,
        "section": "Proširi znanje · pojam",
        "afterIntro": true,
        "vocabulary": [
          "sened"
        ],
        "id": "lekcija-009-q017"
      },
      {
        "q": "Koji je postupak učenjaka opisan u lekciji?",
        "opts": [
          "Nisu prihvatali hadis bez seneda niti sened bez ispitivanja svakog prenosioca",
          "Prihvatali su sened čim prepoznaju jedno ime",
          "Prihvatali su svaki tekst ako je lijepo zvučao",
          "Provjeravali su samo posljednjeg prenosioca"
        ],
        "correct": 0,
        "ex": "Potrebno je provjeriti svakog prenosioca, a ne samo postojanje popisa imena.",
        "page": 39,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q018"
      },
      {
        "q": "Koji podaci su bili važni pri ispitivanju prenosioca hadisa?",
        "opts": [
          "Isključivo dužina njegovog imena",
          "Samo broj njegovih putovanja bez svrhe i izvora učenja",
          "Samo ugled grada u kojem je živio",
          "Učitelji i učenici, povjerljivost, bogobojaznost, pamćenje i preciznost"
        ],
        "correct": 3,
        "ex": "Provjeravalo se gdje je učio, s kim je bio povezan i koliko je pouzdano pamtio i prenosio.",
        "page": 40,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q019"
      },
      {
        "q": "Šta označava metn?",
        "opts": [
          "Ime autora zbirke",
          "Vrijeme štampanja zbirke",
          "Sam tekst hadisa",
          "Lanac prenosilaca hadisa"
        ],
        "correct": 2,
        "ex": "Pored seneda, učenjaci su provjeravali metn, odnosno sadržaj samog hadisa.",
        "page": 40,
        "section": "Proširi znanje · pojam",
        "afterIntro": true,
        "vocabulary": [
          "metn"
        ],
        "id": "lekcija-009-q020"
      },
      {
        "q": "Kada se tekst hadisa, prema lekciji, odbacivao kao nepouzdan?",
        "opts": [
          "Kad god je poticao na lijepo ponašanje",
          "Kada je protivrječio Kur’anu ili praksi i ličnosti Poslanika",
          "Kad god je sadržavao više od jedne rečenice",
          "Kada je prenosilac bio poznat po preciznosti"
        ],
        "correct": 1,
        "ex": "Provjera sadržaja dopunjavala je provjeru lanca prenosilaca.",
        "page": 40,
        "section": "Proširi znanje",
        "afterIntro": true,
        "id": "lekcija-009-q021"
      },
      {
        "q": "Šta poručuju riječi: „Da nije seneda govorio bi ko bi htio šta htio”?",
        "opts": [
          "Provjera porijekla predaje štiti od proizvoljnog pripisivanja riječi vjeri",
          "Svaka usmeno izgovorena rečenica je hadis",
          "Biografije prenosilaca nisu potrebne",
          "Dovoljno je da se izreka često ponavlja"
        ],
        "correct": 0,
        "ex": "Sened traži odgovornost za izvor prenesenih riječi.",
        "page": 40,
        "section": "Proširi znanje · pouka",
        "afterIntro": true,
        "id": "lekcija-009-q022"
      },
      {
        "q": "Šta je imam Buharija, prema svom navodu, činio uz kritičko proučavanje hadisa?",
        "opts": [
          "Izostavljao naučnu provjeru i oslanjao se samo na osjećaj",
          "Prihvatao svaki tekst bez seneda",
          "Tražio da se iz zbirke uklone svi kratki hadisi",
          "Okupao se, klanjao dva rekata dobrovoljnog namaza i molio Allaha za nadahnuće o vjerodostojnosti"
        ],
        "correct": 3,
        "ex": "Navod povezuje pravila hadiske nauke s traženjem duhovne potvrde, a ne s napuštanjem provjere.",
        "page": 40,
        "section": "Proširi znanje · Buhari",
        "afterIntro": true,
        "id": "lekcija-009-q023"
      },
      {
        "q": "Kako je imam Muslim postupio nakon završetka Sahiha?",
        "opts": [
          "Uvrstio je svaki poznati tekst bez kriterija",
          "Uvažio je samo pohvale, a zanemario primjedbe",
          "Dao ga je hadiskom kritičaru na pregled, uvažio primjedbe i argumentirao uvrštavanje i izostavljanje predaja",
          "Zabranio je da ga drugi učenjak pregleda"
        ],
        "correct": 2,
        "ex": "Njegov primjer pokazuje skromnost i opreznost; naglasio je kriterije vjerodostojnosti.",
        "page": 40,
        "section": "Proširi znanje · Muslim",
        "afterIntro": true,
        "id": "lekcija-009-q024"
      },
      {
        "q": "Zašto se imam Malik kupao, mirisao i lijepo odijevao prije citiranja hadisa?",
        "opts": [
          "Da bi odijevanje zamijenilo razumijevanje hadisa",
          "Iz posebnog poštovanja prema riječima Muhammeda, a.s.",
          "Zato što nije odgovarao na obična vjerska pitanja",
          "Da bi izbjegao provjeru hadisa"
        ],
        "correct": 1,
        "ex": "Na obična pitanja odgovarao je odmah, a pred citiranje hadisa posebno se pripremao.",
        "page": 40,
        "section": "Proširi znanje · Malik",
        "afterIntro": true,
        "id": "lekcija-009-q025"
      },
      {
        "q": "Kako se prema ajetu Alu ‘Imran, 31 iskazuje ljubav prema Allahu?",
        "opts": [
          "Slijeđenjem Poslanika",
          "Samo izgovaranjem tvrdnje bez slijeđenja",
          "Odvajanjem ponašanja od vjere",
          "Odbacivanjem sunneta"
        ],
        "correct": 0,
        "ex": "Ajet povezuje ljubav prema Allahu sa slijeđenjem Poslanika i Allahovom ljubavlju i oprostom.",
        "page": 40,
        "section": "Lijepo je znati i ovo · ajet",
        "afterIntro": true,
        "id": "lekcija-009-q026"
      },
      {
        "q": "Koji slijed najbolje povezuje ajet Alu ‘Imran, 31 i objašnjenje u lekciji?",
        "opts": [
          "Zapamtiti naziv zbirke i odustati od primjene",
          "Čitati hadise samo radi raspravljanja o drugima",
          "Slijediti običaje bez upoznavanja sunneta",
          "Upoznati sunnet, slijediti Poslanika, nadati se Allahovoj ljubavi i oprostu"
        ],
        "correct": 3,
        "ex": "Da bismo vjerno slijedili Poslanika, potrebno je upoznati njegov sunnet čitanjem hadiske literature.",
        "page": 40,
        "section": "Lijepo je znati i ovo · primjena",
        "afterIntro": true,
        "id": "lekcija-009-q027"
      },
      {
        "q": "Za koga Poslanik moli udoban život u navedenom hadisu?",
        "opts": [
          "Samo za onoga ko zadrži znanje za sebe",
          "Za onoga ko prenosi bez slušanja i razumijevanja",
          "Za onoga ko čuje njegove riječi, shvati ih i prenese ono što je čuo",
          "Samo za onoga ko čuje, a namjerno promijeni smisao"
        ],
        "correct": 2,
        "ex": "Hadis povezuje slušanje, razumijevanje i prenošenje Poslanikovih riječi.",
        "page": 40,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-009-q028"
      },
      {
        "q": "Šta znači završetak hadisa: „Možda obaviješteni bude svjesniji od onog koji prenese”?",
        "opts": [
          "Razumijevanje nije važno za prenošenje",
          "Osoba kojoj je poruka prenesena može je dublje razumjeti od prenosioca",
          "Prenosilac uvijek mora biti učeniji od svakog slušaoca",
          "Poruka se smije mijenjati prema želji slušaoca"
        ],
        "correct": 1,
        "ex": "Ova poruka podstiče prenošenje znanja jer ono može stići do nekoga ko će ga još bolje razumjeti.",
        "page": 40,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-009-q029"
      },
      {
        "q": "Čega se, prema hadisu „Ostavio sam vam dvoje”, treba pridržavati da se ne zaluta?",
        "opts": [
          "Allahove Knjige i sunneta Njegovog Vjerovjesnika",
          "Samo običaja sredine i ličnog mišljenja",
          "Samo historijskih datuma i naziva zbirki",
          "Svake izreke koja se pripisuje učenjacima bez provjere"
        ],
        "correct": 0,
        "ex": "Hadis izdvaja dva povezana izvora upute: Allahovu Knjigu i sunnet Njegovog Vjerovjesnika.",
        "page": 40,
        "section": "Lijepo je znati i ovo · hadis",
        "afterIntro": true,
        "id": "lekcija-009-q030"
      },
      {
        "q": "Koji postupak najbolje pokazuje očuvanje Tradicije prema završetku rubrike?",
        "opts": [
          "Čuvati zbirku bez upoznavanja i primjene njenih poruka",
          "Pamtiti samo naslove bez razumijevanja",
          "Prepričavati predaje bez provjere izvora",
          "Primjenjivati hadiske preporuke u svakodnevnom životu"
        ],
        "correct": 3,
        "ex": "Primjena uputa Kur’ana i Tradicije istaknuta je kao način očuvanja Tradicije.",
        "page": 40,
        "section": "Lijepo je znati i ovo · primjena",
        "afterIntro": true,
        "id": "lekcija-009-q031"
      },
      {
        "q": "Šta je Abdullah ibn Mubarek prvo provjeravao u kazivanju sa stranice 41?",
        "opts": [
          "Na kojem je jeziku štampana zbirka",
          "Koliko je tekst bio dug",
          "Od koga je čovjek čuo hadis i od koga su ga čuli prethodni prenosioci",
          "Koliko je knjiga čovjek posjedovao"
        ],
        "correct": 2,
        "ex": "Pitanjima o izvoru prenošenja provjeravao je sened.",
        "page": 41,
        "section": "Primjer provjere hadisa",
        "afterIntro": true,
        "id": "lekcija-009-q032"
      },
      {
        "q": "Zašto pouzdanost Šihaba ibn Hiraša i Hadždžadža ibn Dinara nije bila dovoljna u tom primjeru?",
        "opts": [
          "Zato što pouzdanost prenosioca nikada nije važna",
          "Nije navedeno od koga je Hadždžadž čuo hadis do Poslanika",
          "Zato što su njihova imena bila preduga",
          "Zato što se nijedan hadis ne smije prenositi usmeno"
        ],
        "correct": 1,
        "ex": "Između navedenog prenosioca i Poslanika ostala je neobjašnjena veza u lancu.",
        "page": 41,
        "section": "Primjer provjere hadisa",
        "afterIntro": true,
        "id": "lekcija-009-q033"
      },
      {
        "q": "Na šta se odnosi slika pustinja koje ni najbolje deve ne mogu prebroditi?",
        "opts": [
          "Na veliki jaz u neobjašnjenom lancu prenošenja do Poslanika",
          "Na zabranu putovanja radi znanja",
          "Na obavezu da svaki prenosilac posjeduje devu",
          "Na dužinu teksta hadisa"
        ],
        "correct": 0,
        "ex": "Abdullah ibn Mubarek slikovito upozorava na nedostajuću vezu u senedu.",
        "page": 41,
        "section": "Primjer provjere hadisa · pouka",
        "afterIntro": true,
        "id": "lekcija-009-q034"
      },
      {
        "q": "Šta se upoređuje na kraju igrokaza sa šest dobrovoljaca?",
        "opts": [
          "Samo brzina čitanja prvog i drugog učenika",
          "Samo rukopis svih šest učenika",
          "Samo broj prisutnih učenika",
          "Originalni tekst i verzija koju je šesti učenik usmeno prenio razredu"
        ],
        "correct": 3,
        "ex": "Poređenje pokazuje važnost pamćenja i tačnog prenošenja, što se povezuje s prenošenjem hadisa.",
        "page": 41,
        "section": "Uradi-pokaži",
        "afterIntro": true,
        "id": "lekcija-009-q035"
      },
      {
        "q": "Koji odgovor ispunjava zadatak iz „Razmisli i uradi”?",
        "opts": [
          "Prepisati izreku nepoznatog izvora i nazvati je hadisom",
          "Zapamtiti broj stranice bez razmišljanja o tekstu",
          "Pronaći hadis koji nas je obradovao, zabrinuo ili koji primjenjujemo i razmisliti o njegovoj poruci",
          "Navesti samo ime zbirke bez čitanja hadisa"
        ],
        "correct": 2,
        "ex": "Zadatak povezuje hadise s ličnim doživljajem i praksom.",
        "page": 41,
        "section": "Razmisli i uradi",
        "afterIntro": true,
        "id": "lekcija-009-q036"
      },
      {
        "q": "Za šta se moli u početku dove: „Allahumme-dž’al fi kalbi nuren, ve fi lisani nuren”?",
        "opts": [
          "Za svjetlo samo u sluhu i vidu",
          "Za svjetlo u srcu i jeziku",
          "Za svjetlo samo iza nas",
          "Za svjetlo samo iznad i ispod nas"
        ],
        "correct": 1,
        "ex": "Prijevod počinje molbom za svjetlo u srcu i jeziku.",
        "page": 41,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-009-q037"
      },
      {
        "q": "Koje sposobnosti obuhvata dio dove „fi sem’i” i „fi besari”?",
        "opts": [
          "Sluh i vid",
          "Pamćenje i računanje",
          "Govor i hodanje",
          "Čitanje i pisanje"
        ],
        "correct": 0,
        "ex": "U prijevodu stoji: „osvijetli mi sluh moj i vid moj”.",
        "page": 41,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-009-q038"
      },
      {
        "q": "Koje prostorne odnose obuhvata nastavak dove za svjetlo?",
        "opts": [
          "Samo lijevo i desno od mene",
          "Samo blizu i daleko od mene",
          "Samo iza mene i desno od mene",
          "Iza mene, ispred mene, iznad mene i ispod mene"
        ],
        "correct": 3,
        "ex": "Ove četiri molbe odgovaraju izrazima min halfi, min emami, min fevki i min tahti.",
        "page": 41,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-009-q039"
      },
      {
        "q": "Kako glasi značenje završne molbe „Allahumme ‘atini nuren”?",
        "opts": [
          "Allahu moj, podari mi dug put!",
          "Allahu moj, daj mi lijepu odjeću!",
          "Allahu moj, svjetlo mi daruj!",
          "Allahu moj, povećaj mi imetak!"
        ],
        "correct": 2,
        "ex": "Završetak sažima dovu molbom Allahu za svjetlo.",
        "page": 41,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "lekcija-009-q040"
      }
    ],
    "exercises": [
      {
        "title": "Objašnjenje Objave",
        "kind": "Ajet · En-Nahl",
        "source": "En-Nahl, 44 · odlomak iz udžbenika, str. 38",
        "parts": [
          "A",
          "tebi",
          "objavljujemo",
          "Kur’an",
          "da",
          "bi",
          "objasnio",
          "ljudima",
          "ono",
          "što",
          "im",
          "se",
          "objavljuje,",
          "i",
          "da",
          "bi",
          "oni",
          "razmislili."
        ],
        "id": "lekcija-009-s001",
        "clozeId": "lekcija-009-d001"
      },
      {
        "title": "Pokornost Poslaniku",
        "kind": "Ajet · En-Nisa’",
        "source": "En-Nisa’, 80 · odlomak iz udžbenika, str. 38",
        "parts": [
          "Onaj",
          "ko",
          "se",
          "pokorava",
          "Poslaniku",
          "pokorava",
          "se",
          "i",
          "Allahu."
        ],
        "id": "lekcija-009-s002",
        "clozeId": "lekcija-009-d002"
      },
      {
        "title": "Sened je dio vjere",
        "kind": "Pouka o senedu",
        "source": "Izreka navedena u „Proširi znanje” · str. 40",
        "parts": [
          "Sened",
          "je",
          "dio",
          "vjere.",
          "Da",
          "nije",
          "seneda",
          "govorio",
          "bi",
          "ko",
          "bi",
          "htio",
          "šta",
          "htio."
        ],
        "id": "lekcija-009-s003",
        "clozeId": "lekcija-009-d003"
      },
      {
        "title": "Buharija o provjeri hadisa",
        "kind": "Riječi imama Buharije",
        "source": "Navod iz „Proširi znanje” · str. 40",
        "parts": [
          "Nakon",
          "kritičkog",
          "proučavanja",
          "u",
          "skladu",
          "s",
          "pravilima",
          "hadiske",
          "nauke,",
          "nisam",
          "stavio",
          "nijednog",
          "hadisa,",
          "a",
          "da",
          "se",
          "prethodno",
          "nisam",
          "okupao,",
          "klanjao",
          "dva",
          "rekata",
          "dobrovoljnog",
          "namaza",
          "i",
          "zamolio",
          "Allaha,",
          "dž.š.,",
          "da",
          "me",
          "nadahne",
          "o",
          "njegovoj",
          "vjerodostojnosti."
        ],
        "id": "lekcija-009-s004",
        "clozeId": "lekcija-009-d004"
      },
      {
        "title": "Muslim o kriterijima vjerodostojnosti",
        "kind": "Riječi imama Muslima",
        "source": "Navod iz „Proširi znanje” · str. 40",
        "parts": [
          "Sve",
          "što",
          "sam",
          "uvrstio",
          "u",
          "svoj",
          "Sahih",
          "bilo",
          "je",
          "argumentirano,",
          "a",
          "i",
          "sve",
          "što",
          "sam",
          "izbacio",
          "iz",
          "njega",
          "učinjeno",
          "je",
          "argumentirano!",
          "Zabilježio",
          "sam",
          "u",
          "njemu",
          "samo",
          "one",
          "koji",
          "ispunjavaju",
          "kriterije",
          "vjerodostojnosti",
          "po",
          "svim",
          "hadiskim",
          "učenjacima."
        ],
        "id": "lekcija-009-s005",
        "clozeId": "lekcija-009-d005"
      },
      {
        "title": "Ljubav prema Allahu i slijeđenje Poslanika",
        "kind": "Ajet · Alu ‘Imran",
        "source": "Alu ‘Imran, 31 · str. 40",
        "parts": [
          "Reci:",
          "„Ako",
          "Allaha",
          "volite,",
          "mene",
          "slijedite,",
          "i",
          "vas",
          "će",
          "Allah",
          "voljeti",
          "i",
          "grijehe",
          "vam",
          "oprostiti!”",
          "a",
          "Allah",
          "prašta",
          "i",
          "samilostan",
          "je."
        ],
        "id": "lekcija-009-s006",
        "clozeId": "lekcija-009-d006"
      },
      {
        "title": "Čuti, razumjeti i prenijeti",
        "kind": "Hadis",
        "source": "„Lijepo je znati i ovo” · str. 40",
        "parts": [
          "Neka",
          "Allah",
          "da",
          "udoban",
          "život",
          "onome",
          "koji",
          "čuje",
          "moje",
          "riječi",
          "i",
          "koji",
          "ih",
          "shvati",
          "i",
          "prenese",
          "to",
          "što",
          "je",
          "čuo.",
          "Možda",
          "obaviješteni",
          "bude",
          "svjesniji",
          "od",
          "onog",
          "koji",
          "prenese."
        ],
        "id": "lekcija-009-s007",
        "clozeId": "lekcija-009-d007"
      },
      {
        "title": "Allahova Knjiga i sunnet",
        "kind": "Hadis",
        "source": "„Lijepo je znati i ovo” · str. 40",
        "parts": [
          "Ostavio",
          "sam",
          "vam",
          "dvoje,",
          "ako",
          "ih",
          "se",
          "budete",
          "pridržavali,",
          "nećete",
          "nikada",
          "zalutati:",
          "Allahovu",
          "Knjigu",
          "i",
          "sunnet",
          "Njegovog",
          "Vjerovjesnika."
        ],
        "id": "lekcija-009-s008",
        "clozeId": "lekcija-009-d008"
      },
      {
        "title": "Nedostajuća veza u senedu",
        "kind": "Riječi Abdullaha ibn Mubareka",
        "source": "„Primjer provjere hadisa” · str. 41",
        "parts": [
          "E,",
          "Ebu",
          "Ishak,",
          "među",
          "Hadždžadž",
          "ibn",
          "Dinarom",
          "i",
          "Poslanikom,",
          "a.s.,",
          "su",
          "brojne",
          "pustinje,",
          "koje",
          "ni",
          "najbolje",
          "deve",
          "ne",
          "mogu",
          "prebroditi!"
        ],
        "id": "lekcija-009-s009",
        "clozeId": "lekcija-009-d009"
      },
      {
        "title": "Dova za svjetlo – transkripcija",
        "kind": "Dova · transkripcija",
        "source": "„Učimo dovu” · str. 41",
        "parts": [
          "Allahumme-dž’al",
          "fi",
          "kalbi",
          "nuren,",
          "ve",
          "fi",
          "lisani",
          "nuren,",
          "ve-dž’al",
          "fi",
          "sem’i",
          "nuren,",
          "ve-dž’al",
          "fi",
          "besari",
          "nuren,",
          "ve-dž’al",
          "min",
          "halfi",
          "nuren",
          "ve",
          "min",
          "emami",
          "nuren,",
          "ve-dž’al",
          "min",
          "fevki",
          "nuren",
          "ve",
          "min",
          "tahti",
          "nuren.",
          "Allahumme",
          "‘atini",
          "nuren."
        ],
        "id": "lekcija-009-s010",
        "clozeId": "lekcija-009-d010"
      },
      {
        "title": "Dova za svjetlo – značenje",
        "kind": "Dova · prijevod",
        "source": "„Učimo dovu” · str. 41",
        "parts": [
          "Allahu",
          "moj,",
          "podari",
          "mi",
          "u",
          "srce",
          "moje",
          "svjetlo",
          "i",
          "u",
          "jezik",
          "moj",
          "svjetlo,",
          "osvijetli",
          "mi",
          "sluh",
          "moj",
          "i",
          "vid",
          "moj,",
          "daruj",
          "mi",
          "svjetlo",
          "iza",
          "mene",
          "i",
          "ispred",
          "mene,",
          "podari",
          "mi",
          "iznad",
          "mene",
          "i",
          "ispod",
          "mene",
          "svjetlo.",
          "Allahu",
          "moj,",
          "svjetlo",
          "mi",
          "daruj!"
        ],
        "id": "lekcija-009-s011",
        "clozeId": "lekcija-009-d011"
      }
    ],
    "focus": "40 pitanja, od kojih je 27 iz drugog dijela: „Proširi znanje” i naredne rubrike. Naglasak je na provjeri hadisa, značenju ajeta i hadisa te dovi za svjetlo. Posebno su ispitani sunnet, El-Kutubu-s-sitte, sened i metn.",
    "notes": [
      [
        "Kur’an i sunnet · str. 38",
        "Kur’an je osnovni izvor islama. Sunnet obuhvata Poslanikove postupke, riječi i način vladanja te pojašnjava i praktično provodi kur’anske upute. Aiša ga opisuje kao „živi Kur’an”. En-Nahl, 44 ističe objašnjenje Objave i razmišljanje, a En-Nisa’, 80 povezanost pokornosti Poslaniku i Allahu."
      ],
      [
        "Šest zbirki · str. 38–39",
        "El-Kutubu-s-sitte znači šest knjiga prvaka hadiske nauke. Sahihu-l-Buhari: Muhammed ibn Ismail el-Buhari. Sahihu-l-Muslim: Muslim ibn el-Hadždžadž. Džami’-Sunen: Ebu Isa Et-Tirmizi. Sunenu ebu Davud: Ebu Davud Es-Sidžistani. Sunenu ibn Madždže: Muhamed ibn Jezid, poznat kao Ibn Madždže. Sunenu-n-Nesa’i: Ahmed ibn Šuajb En-Nesa’i. Sakupljanje u 2. i 3. stoljeću po Hidžri povezano je sa strahom od gubljenja i izmjene sunneta."
      ],
      [
        "Kriteriji i djela na bosanskom jeziku · str. 39",
        "Buharija i Muslim izdvojili su najpouzdanije predaje po strogim kriterijima; ostale četiri zbirke imaju i manje vjerodostojne i slabe hadise. Udžbenik kao prevedene i objavljene navodi Buharijevu, Muslimovu, Nesa’ijevu i Tirmizijevu zbirku. Druga djela: Musned Ebu Hanife, Muvetta’ imama Malika, El-Edebu-l-mufred imama Buharija, Rijadu-s-salihin imama Nevevija. U BiH se izdvaja Mehmed ef. Handžić."
      ],
      [
        "Zapisivanje i zaštita predaja · str. 39",
        "Početna zabrana zapisivanja štitila je od miješanja Božijeg govora i Poslanikovih riječi. Pri kraju Objave zapisivanje se poticalo. Udžbenik izdvaja zbirku Enesa ibn Malika iz tog vremena. Pokušaji izmišljanja hadisa zahtijevali su pažljivu provjeru izvora i prenosilaca."
      ],
      [
        "Sened i metn · str. 39–40",
        "Sened je lanac prenosilaca hadisa. Ispituje se svaki prenosilac: učenje, učitelji, drugovi, učenici, povjerljivost, bogobojaznost, pamćenje i preciznost. Metn je sam tekst hadisa. Tekst se odbacivao kao nepouzdan ako je protivrječio Kur’anu ili Poslanikovoj praksi i ličnosti. Biografije prenosilaca omogućavaju provjeru."
      ],
      [
        "Primjeri velikih učenjaka · str. 40",
        "Buharija povezuje kritičko proučavanje s kupanjem, dva rekata dobrovoljnog namaza i molbom Allahu za nadahnuće o vjerodostojnosti. Muslim daje Sahih kritičaru na pregled, uvažava primjedbe i naglašava argumente i kriterije. Malik se posebno priprema prije citiranja hadisa iz poštovanja prema Poslanikovim riječima."
      ],
      [
        "Poruke ajeta i hadisa · str. 40",
        "Alu ‘Imran, 31 povezuje ljubav prema Allahu sa slijeđenjem Poslanika, Allahovom ljubavlju i oprostom. Sunnet upoznajemo da bismo ga slijedili. Hadis poziva da čujemo, shvatimo i prenesemo riječi; primalac može razumjeti više od prenosioca. Drugi hadis ističe pridržavanje Allahove Knjige i sunneta Njegovog Vjerovjesnika kao zaštitu od zablude. Primjena čuva Tradiciju."
      ],
      [
        "Provjeri cijeli lanac · str. 41",
        "Abdullah ibn Mubarek prihvata da su imenovani prenosioci pouzdani, ali traži nedostajuću vezu od Hadždžadža ibn Dinara do Poslanika. Slika neprebrodivih pustinja ukazuje na jaz u senedu. Igrokaz sa šest učenika poredi početni tekst sa završnim prepričavanjem i pokazuje važnost pamćenja i preciznosti. Zadaća traži hadis koji nas je obradovao, zabrinuo ili koji primjenjujemo."
      ],
      [
        "Dova za svjetlo · str. 41",
        "Moli se za svjetlo u srcu i jeziku, za sluh i vid te iza, ispred, iznad i ispod nas. Završetak „Allahumme ‘atini nuren” znači „Allahu moj, svjetlo mi daruj!” Vježbaj i transkripciju i cijeli prijevod."
      ]
    ],
    "competencies": [],
    "vocabulary": [
      "sunnet",
      "El-Kutubu-s-sitte",
      "sened",
      "metn"
    ],
    "note": "Tekstovi slijede navode iz lekcije. Riječi učenjaka označene su odvojeno od hadisa. Ispravljene su očite štamparske greške „zamolio Allah” u „zamolio Allaha” i „najboje” u „najbolje”; znak apostrofa u transkripciji dove ujednačen je. Na ovim stranicama nema zasebne rubrike „Saznajmo o drugima” niti pojmovnika; ključni pojmovi iz teksta uključeni su u pitanja. Slaganje i dopunjavanje omogućavaju pojedinačne ispravke, a pogrešne riječi nakon provjere označavaju crveno.",
    "id": "lekcija-009"
  },
  {
    "title": "Moja duša kurban",
    "pages": "42–43",
    "questions": [
      {
        "q": "Koja poruka povezuje ponavljanje stiha „Ime lijepo i sam lijep je Muhammed” s ostatkom ilahije?",
        "opts": [
          "Poređenje prijevoda Kur’ana",
          "Ljubav i poštovanje prema Muhammedu, a.s.",
          "Opis načina sastavljanja hadiskih zbirki",
          "Nabrajanje propisa o kurbanskom mesu"
        ],
        "correct": 1,
        "ex": "Ponavljani stih ističe ljubav prema Poslaniku i njegovo lijepo ime i osobine.",
        "page": 42,
        "section": "Razgovor o ilahiji",
        "afterIntro": false,
        "id": "lekcija-010-q001"
      },
      {
        "q": "Kako se izraz „Moja duša kurban” može razumjeti kao pjesnička poruka?",
        "opts": [
          "Kao spremnost na predanost i odricanje radi dobra",
          "Kao doslovan poziv na povređivanje sebe",
          "Kao poziv da se napusti svaka odgovornost",
          "Kao uputstvo o podjeli kurbanskog mesa"
        ],
        "correct": 0,
        "ex": "U razgovoru o ilahiji ovaj pjesnički izraz tumačimo kao predanost i spremnost na odricanje, a ne doslovno povređivanje.",
        "page": 42,
        "section": "Razgovor o ilahiji · tumačenje",
        "afterIntro": false,
        "id": "lekcija-010-q002"
      },
      {
        "q": "Šta druga strofa suprotstavlja velikim patnjama mumina?",
        "opts": [
          "Zaboravljanje svih obaveza na dunjaluku",
          "Obavezno bogatstvo na ovom svijetu",
          "Prestanak potrebe za dobrim djelima",
          "Sreću na ahiretu"
        ],
        "correct": 3,
        "ex": "U stihovima se nakon patnji spominje da će mumin na ahiretu blistati od sreće.",
        "page": 42,
        "section": "Ilahija · druga strofa",
        "afterIntro": false,
        "id": "lekcija-010-q003"
      },
      {
        "q": "Na koga se u ovoj ilahiji odnosi ime Mustafa?",
        "opts": [
          "Na učenika iz igrokaza o hadisu",
          "Na autora pojmovnika",
          "Na Muhammeda, a.s.",
          "Na prenosioca koji sastavlja sened"
        ],
        "correct": 2,
        "ex": "Stih o Mustafi dio je ilahije koja govori o Muhammedu, a.s.; razgovor traži prepoznavanje te osobe.",
        "page": 42,
        "section": "Razgovor o ilahiji",
        "afterIntro": false,
        "id": "lekcija-010-q004"
      },
      {
        "q": "Za koga Poslanik moli na miradžu prema trećoj strofi?",
        "opts": [
          "Samo za autora stihova",
          "Za ummet",
          "Samo za prenosioce jedne zbirke",
          "Samo za one koji izvode ilahiju"
        ],
        "correct": 1,
        "ex": "U ilahiji stoji: „što no na miradžu za ummet moli”.",
        "page": 42,
        "section": "Ilahija · treća strofa",
        "afterIntro": false,
        "id": "lekcija-010-q005"
      },
      {
        "q": "Koji tekst se ponavlja između strofa kao salavat?",
        "opts": [
          "Sallallahu ‘ala Muhammed, Sallallahu ‘alejhi ve sellem.",
          "Allahumme ‘atini nuren.",
          "Hvala Allahu, Gospodaru svih svjetova.",
          "Čovjek će biti s onim koga je volio."
        ],
        "correct": 0,
        "ex": "Ova dva retka salavata ponavljaju se nakon svake od četiri strofe.",
        "page": 42,
        "section": "Ilahija · salavat",
        "afterIntro": false,
        "id": "lekcija-010-q006"
      },
      {
        "q": "Šta je glavna poruka hadisa „Čovjek će biti s onim koga je volio”?",
        "opts": [
          "Važna je samo pripadnost istom mjestu",
          "Ljubav prema uzoru isključuje razmišljanje o njegovim djelima",
          "Jedino je važno znati ime osobe",
          "Važno je koga volimo i koga biramo za svoj uzor"
        ],
        "correct": 3,
        "ex": "Razgovor o ilahiji ovim hadisom podstiče razmišljanje o ljubavi i uzorima.",
        "page": 42,
        "section": "Razgovor o ilahiji · hadis",
        "afterIntro": false,
        "id": "lekcija-010-q007"
      },
      {
        "q": "Koji postupak povezuje ljubav prema Poslaniku iz ilahije s primjenom lekcije?",
        "opts": [
          "Smatrati da poštovanje ne treba pokazati djelima",
          "Spominjati ga samo kada se rješava provjera znanja",
          "Učiti o njegovim porukama, slijediti ih i donositi salavat",
          "Pamtiti samo rimu bez razmišljanja o poruci"
        ],
        "correct": 2,
        "ex": "Razgovor pita kako iskazujemo poštovanje, a nastavak obrađuje salavat i pokornost Poslaniku.",
        "page": 42,
        "section": "Razgovor o ilahiji · primjena",
        "afterIntro": false,
        "id": "lekcija-010-q008"
      },
      {
        "q": "Šta je salavat prema rubrici „Zanimljivost o salavatu”?",
        "opts": [
          "Nauka o metodama istraživanja",
          "Dova vjernika za Muhammeda, a.s.",
          "Lanac osoba koje prenose hadis",
          "Naziv za putovanje u više nebeske sfere"
        ],
        "correct": 1,
        "ex": "Udžbenik salavat određuje kao dovu vjernika za Muhammeda, a.s.",
        "page": 43,
        "section": "Zanimljivost o salavatu",
        "afterIntro": true,
        "id": "lekcija-010-q009"
      },
      {
        "q": "Od koga vjernici u salavatu mole posebnu milost i počast za Poslanika?",
        "opts": [
          "Od Uzvišenog Allaha",
          "Od prenosilaca hadisa",
          "Od izvođača ilahije",
          "Od autora hadiske zbirke"
        ],
        "correct": 0,
        "ex": "Dova se upućuje Allahu, a milost i počast mole se za Njegova miljenika.",
        "page": 43,
        "section": "Zanimljivost o salavatu",
        "afterIntro": true,
        "id": "lekcija-010-q010"
      },
      {
        "q": "Koji niz potpuno odgovara onome što se za Poslanika moli u definiciji salavata?",
        "opts": [
          "Sened, metn, metodologija i interpretacija",
          "Putovanje, trgovina, odmor i druženje",
          "Prijevod, bilježenje, štampanje i čuvanje",
          "Posebna milost, počast, uzdizanje i poštivanje"
        ],
        "correct": 3,
        "ex": "Sve četiri riječi iz prvog niza navedene su u objašnjenju salavata.",
        "page": 43,
        "section": "Zanimljivost o salavatu",
        "afterIntro": true,
        "id": "lekcija-010-q011"
      },
      {
        "q": "Koji odnos navodi hadis o jednom donesenom salavatu?",
        "opts": [
          "Broj je uvijek isti: jedan za jedan",
          "Hadis ne navodi nikakav broj",
          "Za jedan salavat na Poslanika Allah donese na vjernika deset",
          "Za deset salavata na Poslanika Allah donese jedan"
        ],
        "correct": 2,
        "ex": "U navodu stoji: „Ko na mene donese jedan salavat Allah donese na njega deset.”",
        "page": 43,
        "section": "Zanimljivost o salavatu · prvi hadis",
        "afterIntro": true,
        "id": "lekcija-010-q012"
      },
      {
        "q": "Kako drugi hadis opisuje poželjnu učestalost donošenja salavata?",
        "opts": [
          "Samo kada završimo čitanje cijele zbirke",
          "Mnogo i često",
          "Samo jednom u životu",
          "Samo pri učenju nove ilahije"
        ],
        "correct": 1,
        "ex": "Drugi hadis počinje pozivom: „Mnogo i često donosite salavat na mene”.",
        "page": 43,
        "section": "Zanimljivost o salavatu · drugi hadis",
        "afterIntro": true,
        "id": "lekcija-010-q013"
      },
      {
        "q": "S čim drugi hadis povezuje salavat na Poslanika?",
        "opts": [
          "S oprostom grijeha",
          "S brojem prenosilaca u senedu",
          "S obavezom da se svaki hadis prevede",
          "S ukidanjem potrebe za razumijevanjem vjere"
        ],
        "correct": 0,
        "ex": "U drugom navodu salavat je povezan s oprostom grijeha.",
        "page": 43,
        "section": "Zanimljivost o salavatu · drugi hadis",
        "afterIntro": true,
        "id": "lekcija-010-q014"
      },
      {
        "q": "Tokom razgovora čuješ da neko spominje Muhammeda, a.s. Koja preporuka iz lekcije se odnosi na taj trenutak?",
        "opts": [
          "Salavat je lijepo donijeti samo na kraju sedmice",
          "Treba pričekati da se završi cijela knjiga",
          "Salavat se odnosi samo na izvođenje ilahije",
          "Lijepo je donijeti salavat svaki put kada čuješ da ga neko spominje"
        ],
        "correct": 3,
        "ex": "Prva preporuka u popisu odnosi se na svako slušanje spominjanja Poslanika.",
        "page": 43,
        "section": "Zanimljivost o salavatu · primjena",
        "afterIntro": true,
        "id": "lekcija-010-q015"
      },
      {
        "q": "Koji trenutak vezan za džamiju popis iz lekcije posebno navodi za salavat?",
        "opts": [
          "Samo dok gledaš fotografiju džamije",
          "Samo tokom izgradnje džamije",
          "Kada ulaziš u džamiju",
          "Samo nakon povratka kući iz džamije"
        ],
        "correct": 2,
        "ex": "U popisu stoji „kada ulaziš u džamiju”.",
        "page": 43,
        "section": "Zanimljivost o salavatu · primjena",
        "afterIntro": true,
        "id": "lekcija-010-q016"
      },
      {
        "q": "Koji lični doživljaj je u popisu naveden kao prilika za salavat?",
        "opts": [
          "Isključivo kada završiš školovanje",
          "Kada nešto zaboraviš",
          "Samo kada nešto prvi put napišeš",
          "Samo kada uspiješ sve zapamtiti"
        ],
        "correct": 1,
        "ex": "Lekcija među preporukama navodi i trenutak kada nešto zaboravimo.",
        "page": 43,
        "section": "Zanimljivost o salavatu · primjena",
        "afterIntro": true,
        "id": "lekcija-010-q017"
      },
      {
        "q": "Koji trenutak druženja se izričito navodi u preporukama?",
        "opts": [
          "Kada napuštaš neko druženje",
          "Samo kada dobiješ poziv za druženje",
          "Samo pri dogovaranju mjesta druženja",
          "Isključivo kada druženje traje cijeli dan"
        ],
        "correct": 0,
        "ex": "Udžbenik preporučuje salavat i pri napuštanju druženja.",
        "page": 43,
        "section": "Zanimljivost o salavatu · primjena",
        "afterIntro": true,
        "id": "lekcija-010-q018"
      },
      {
        "q": "Koje vrijeme u sedmici popis posebno spominje za donošenje salavata?",
        "opts": [
          "Isključivo u ponedjeljak ujutro",
          "Samo posljednjeg dana mjeseca",
          "Isključivo nedjeljom u podne",
          "Uoči petka"
        ],
        "correct": 3,
        "ex": "Navedeno je „uoči petka”, uz naznaku da postoje i druge prilike.",
        "page": 43,
        "section": "Zanimljivost o salavatu",
        "afterIntro": true,
        "id": "lekcija-010-q019"
      },
      {
        "q": "Šta znači interpretacija prema pojmovniku?",
        "opts": [
          "Nauka o metodama naučnog istraživanja",
          "Lanac svih prenosilaca jednog hadisa",
          "Predstavljanje, objašnjenje, tumačenje, izvođenje",
          "Vješto procjenjivanje, strogo prosuđivanje"
        ],
        "correct": 2,
        "ex": "Pojmovnik navodi sva četiri značenja: predstavljanje, objašnjenje, tumačenje i izvođenje.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "interpretacija"
        ],
        "id": "lekcija-010-q020"
      },
      {
        "q": "Šta je sened prema pojmovniku ove lekcije?",
        "opts": [
          "Način izvođenja jedne ilahije",
          "Lanac prenosilaca hadisa, sve osobe koje prenose neki hadis",
          "Sam tekst hadisa bez podataka o prenosiocima",
          "Zagovor za vjernike na Sudnjem danu"
        ],
        "correct": 1,
        "ex": "Sened obuhvata osobe u lancu prenošenja hadisa.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "sened"
        ],
        "id": "lekcija-010-q021"
      },
      {
        "q": "Šta je metodologija?",
        "opts": [
          "Nauka o metodama naučnog istraživanja",
          "Svako pojedinačno tumačenje stiha",
          "Samo procjena ljepote izvođenja ilahije",
          "Popis osoba koje prenose jedan hadis"
        ],
        "correct": 0,
        "ex": "Ovo je značenje metodologije navedeno u pojmovniku.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "metodologija"
        ],
        "id": "lekcija-010-q022"
      },
      {
        "q": "Šta znači kritičko proučavanje prema pojmovniku?",
        "opts": [
          "Predstavljanje i izvođenje bez procjene",
          "Prihvatanje tvrdnje samo zato što se često ponavlja",
          "Odbacivanje svega prije provjere",
          "Vješto procjenjivanje, strogo prosuđivanje"
        ],
        "correct": 3,
        "ex": "Kritičko proučavanje traži vješto procjenjivanje i strogo prosuđivanje, a ne neprovjereno prihvatanje ili odbacivanje.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "kritičko proučavanje"
        ],
        "id": "lekcija-010-q023"
      },
      {
        "q": "Koja definicija šefa’ata pravilno povezuje osobu, vrijeme i one za koje se zagovara?",
        "opts": [
          "Dova vjernika za Muhammeda, a.s., pri ulasku u džamiju",
          "Provjera svakog prenosioca hadisa prije zapisivanja",
          "Zagovor Muhammeda, a.s., na Sudnjem danu za vjernike",
          "Putovanje Muhammeda, a.s., u više nebeske sfere"
        ],
        "correct": 2,
        "ex": "Pojmovnik određuje šefa’at kao zagovor Muhammeda, a.s., na Sudnjem danu za vjernike. Time odgovara i na pitanja iz razgovora o ilahiji.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "šefa’at"
        ],
        "id": "lekcija-010-q024"
      },
      {
        "q": "Šta je miradž prema pojmovniku ove lekcije?",
        "opts": [
          "Predstavljanje i izvođenje ilahije",
          "Putovanje Muhammeda, a.s., u više nebeske sfere",
          "Lanac prenosilaca hadisa",
          "Zagovor Muhammeda, a.s., na Sudnjem danu"
        ],
        "correct": 1,
        "ex": "Pojmovnik miradž objašnjava kao putovanje u više nebeske sfere.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "miradž"
        ],
        "id": "lekcija-010-q025"
      },
      {
        "q": "Šta znači izraz Hak Pejgamber iz ilahije?",
        "opts": [
          "Istinski, pravi Poslanik",
          "Lanac prenosilaca hadisa",
          "Nauka o istraživačkim metodama",
          "Zagovor za vjernike"
        ],
        "correct": 0,
        "ex": "Pojmovnik izričito navodi značenje „istinski, pravi Poslanik”.",
        "page": 43,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "vocabulary": [
          "Hak Pejgamber"
        ],
        "id": "lekcija-010-q026"
      },
      {
        "q": "Kako možeš ispuniti zadatak da crtežom predstaviš hadis kojem pridaješ pažnju?",
        "opts": [
          "Nacrtati bilo koji predmet bez veze s odabranim hadisom",
          "Napisati samo naziv zbirke bez predstavljanja poruke",
          "Zamijeniti hadis vlastitom izrekom bez oznake",
          "Izabrati hadis i crtežom prikazati njegovu poruku ili primjer njene primjene"
        ],
        "correct": 3,
        "ex": "Zadatak traži predstavljanje odabranog hadisa; smisao se može pokazati kroz njegovu pouku i primjenu.",
        "page": 43,
        "section": "Odaberi zadaću · primjena",
        "afterIntro": true,
        "id": "lekcija-010-q027"
      },
      {
        "q": "Čime rubrika „Odaberi zadaću” traži da objasniš tvrdnju „Pokornost Poslaniku je pokornost Allahu”?",
        "opts": [
          "Isključivo brojem strofa ilahije",
          "Samo nazivima novih pojmova",
          "Odgovarajućim ajetima i hadisima",
          "Samo vlastitim mišljenjem bez primjera"
        ],
        "correct": 2,
        "ex": "Zadaća izričito traži oslonac na odgovarajuće ajete i hadise.",
        "page": 43,
        "section": "Odaberi zadaću",
        "afterIntro": true,
        "id": "lekcija-010-q028"
      },
      {
        "q": "Šta se od jutarnjeg vjetra traži u završnim stihovima?",
        "opts": [
          "Da zamijeni riječi salavata drugim stihovima",
          "Da kroz grad Božijeg Poslanika prenese selam Revdi",
          "Da nabroji prenosioce jednog hadisa",
          "Da objasni metode naučnog istraživanja"
        ],
        "correct": 1,
        "ex": "Stihovi govore o jutarnjem vjetru koji, prolazeći kroz grad Božijeg Poslanika, prenosi selam Revdi.",
        "page": 43,
        "section": "Odaberi zadaću · stihovi",
        "afterIntro": true,
        "id": "lekcija-010-q029"
      },
      {
        "q": "Šta, osim zapisivanja jednog hadisa, traži posljednji zadatak?",
        "opts": [
          "Izdvojiti njegovu pouku",
          "Samo izbrojati njegove riječi",
          "Prepisati cijeli pojmovnik umjesto objašnjenja",
          "Navesti samo broj stranice"
        ],
        "correct": 0,
        "ex": "Posljednja uputa glasi: „Zapiši jedan hadis i izdvoji njegovu pouku.”",
        "page": 43,
        "section": "Odaberi zadaću",
        "afterIntro": true,
        "id": "lekcija-010-q030"
      }
    ],
    "exercises": [
      {
        "title": "Moja duša kurban – strofa 1",
        "kind": "Ilahija · strofa",
        "source": "Ilahija „Moja duša kurban”, strofa 1 · str. 42",
        "parts": [
          "Moja",
          "duša",
          "kurban",
          "za",
          "Tvoj",
          "put",
          "nek’",
          "je.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Šefaat",
          "učini",
          "robove",
          "jadne!",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed."
        ],
        "id": "lekcija-010-s001",
        "clozeId": "lekcija-010-d001"
      },
      {
        "title": "Moja duša kurban – strofa 2",
        "kind": "Ilahija · strofa",
        "source": "Ilahija „Moja duša kurban”, strofa 2 · str. 42",
        "parts": [
          "Koje",
          "mumin",
          "ima",
          "patnje",
          "goleme,",
          "na",
          "ahiretu",
          "će",
          "blistat",
          "od",
          "sreće.",
          "Duša",
          "svih",
          "svjetova",
          "biće",
          "Mustafa.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed."
        ],
        "id": "lekcija-010-s002",
        "clozeId": "lekcija-010-d002"
      },
      {
        "title": "Moja duša kurban – strofa 3",
        "kind": "Ilahija · strofa",
        "source": "Ilahija „Moja duša kurban”, strofa 3 · str. 42",
        "parts": [
          "Što",
          "sedam",
          "nebesa",
          "sejran",
          "učini,",
          "što",
          "nad",
          "prijestoljem",
          "dževlan",
          "učini,",
          "što",
          "no",
          "na",
          "miradžu",
          "za",
          "ummet",
          "moli,",
          "ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed."
        ],
        "id": "lekcija-010-s003",
        "clozeId": "lekcija-010-d003"
      },
      {
        "title": "Moja duša kurban – strofa 4",
        "kind": "Ilahija · strofa",
        "source": "Ilahija „Moja duša kurban”, strofa 4 · str. 42",
        "parts": [
          "Šta",
          "bi",
          "Junus",
          "s",
          "oba",
          "svijeta",
          "bez",
          "tebe.",
          "Hak",
          "Pejgamber",
          "ti",
          "si",
          "bez",
          "premca,",
          "mane.",
          "Ko",
          "te",
          "ne",
          "poštuje",
          "bez",
          "imana",
          "je.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed."
        ],
        "id": "lekcija-010-s004",
        "clozeId": "lekcija-010-d004"
      },
      {
        "title": "Salavat iz ilahije",
        "kind": "Salavat",
        "source": "Refren nakon svake strofe · str. 42",
        "parts": [
          "Sallallahu",
          "‘ala",
          "Muhammed,",
          "Sallallahu",
          "‘alejhi",
          "ve",
          "sellem."
        ],
        "id": "lekcija-010-s005",
        "clozeId": "lekcija-010-d005"
      },
      {
        "title": "Moja duša kurban – cijela ilahija",
        "kind": "Ilahija · cijeli tekst",
        "source": "Četiri strofe sa salavatom nakon svake · str. 42",
        "parts": [
          "Moja",
          "duša",
          "kurban",
          "za",
          "Tvoj",
          "put",
          "nek’",
          "je.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Šefaat",
          "učini",
          "robove",
          "jadne!",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Sallallahu",
          "‘ala",
          "Muhammed,",
          "Sallallahu",
          "‘alejhi",
          "ve",
          "sellem.",
          "Koje",
          "mumin",
          "ima",
          "patnje",
          "goleme,",
          "na",
          "ahiretu",
          "će",
          "blistat",
          "od",
          "sreće.",
          "Duša",
          "svih",
          "svjetova",
          "biće",
          "Mustafa.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Sallallahu",
          "‘ala",
          "Muhammed,",
          "Sallallahu",
          "‘alejhi",
          "ve",
          "sellem.",
          "Što",
          "sedam",
          "nebesa",
          "sejran",
          "učini,",
          "što",
          "nad",
          "prijestoljem",
          "dževlan",
          "učini,",
          "što",
          "no",
          "na",
          "miradžu",
          "za",
          "ummet",
          "moli,",
          "ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Sallallahu",
          "‘ala",
          "Muhammed,",
          "Sallallahu",
          "‘alejhi",
          "ve",
          "sellem.",
          "Šta",
          "bi",
          "Junus",
          "s",
          "oba",
          "svijeta",
          "bez",
          "tebe.",
          "Hak",
          "Pejgamber",
          "ti",
          "si",
          "bez",
          "premca,",
          "mane.",
          "Ko",
          "te",
          "ne",
          "poštuje",
          "bez",
          "imana",
          "je.",
          "Ime",
          "lijepo",
          "i",
          "sam",
          "lijep",
          "je",
          "Muhammed.",
          "Sallallahu",
          "‘ala",
          "Muhammed,",
          "Sallallahu",
          "‘alejhi",
          "ve",
          "sellem."
        ],
        "id": "lekcija-010-s006",
        "clozeId": "lekcija-010-d006"
      },
      {
        "title": "Čovjek i oni koje voli",
        "kind": "Hadis",
        "source": "„Razgovor o ilahiji” · str. 42",
        "parts": [
          "Čovjek",
          "će",
          "biti",
          "s",
          "onim",
          "koga",
          "je",
          "volio."
        ],
        "id": "lekcija-010-s007",
        "clozeId": "lekcija-010-d007"
      },
      {
        "title": "Jedan salavat i deset",
        "kind": "Hadis",
        "source": "Prvi hadis iz „Zanimljivost o salavatu” · str. 43",
        "parts": [
          "Ko",
          "na",
          "mene",
          "donese",
          "jedan",
          "salavat",
          "Allah",
          "donese",
          "na",
          "njega",
          "deset."
        ],
        "id": "lekcija-010-s008",
        "clozeId": "lekcija-010-d008"
      },
      {
        "title": "Mnogo i često donosite salavat",
        "kind": "Hadis",
        "source": "Drugi hadis iz „Zanimljivost o salavatu” · str. 43",
        "parts": [
          "Mnogo",
          "i",
          "često",
          "donosite",
          "salavat",
          "na",
          "mene,",
          "jer",
          "je",
          "vaš",
          "salavat",
          "na",
          "mene",
          "oprost",
          "za",
          "vaše",
          "grijehe."
        ],
        "id": "lekcija-010-s009",
        "clozeId": "lekcija-010-d009"
      },
      {
        "title": "Pokornost Poslaniku i Allahu",
        "kind": "Poruka za objašnjenje",
        "source": "Tvrdnja iz zadatka, ne zasebno označen citat ajeta · str. 43",
        "parts": [
          "Pokornost",
          "Poslaniku,",
          "a.s.,",
          "je",
          "pokornost",
          "Allahu,",
          "dž.š."
        ],
        "id": "lekcija-010-s010",
        "clozeId": "lekcija-010-d010"
      },
      {
        "title": "Selam Revdi",
        "kind": "Stihovi",
        "source": "Stihovi iz „Odaberi zadaću” · str. 43",
        "parts": [
          "Kada",
          "god",
          "te",
          "put",
          "nanese",
          "O",
          "jutarnji",
          "vjetre",
          "svježi",
          "Kroz",
          "grad",
          "Božijeg",
          "Poslanika",
          "Prenesi",
          "moj",
          "selam",
          "Revdi",
          "Jer",
          "u",
          "njenim",
          "njedrim’",
          "leži",
          "Svih",
          "svjetova",
          "čast",
          "i",
          "dika."
        ],
        "id": "lekcija-010-s011",
        "clozeId": "lekcija-010-d011"
      }
    ],
    "focus": "30 pitanja: 8 o ilahiji i razgovoru, a 22 iz drugog dijela o salavatu, svih sedam novih pojmova i zadaći. Slaganje i dopunjavanje obuhvataju stihove, salavat i sva tri navedena hadisa.",
    "notes": [
      [
        "Ilahija i razgovor · str. 42",
        "Ilahija izražava ljubav i poštovanje prema Muhammedu, a.s., koji se u stihovima naziva i Mustafa. Ponavljaju se stih o njegovom lijepom imenu i salavat. Pjesnički izraz „duša kurban” možemo razumjeti kao predanost i spremnost na odricanje radi dobra. Stihovi spominju patnje mumina, sreću na ahiretu i molbu za ummet na miradžu."
      ],
      [
        "Ljubav i uzori · str. 42",
        "Hadis „Čovjek će biti s onim koga je volio” poziva na razmišljanje o ljubavi i uzorima. Razgovor podstiče iskazivanje poštovanja prema Poslaniku i donošenje salavata. Pitanja o tome kada i za koga se čini šefa’at pojašnjava pojmovnik na sljedećoj stranici."
      ],
      [
        "Šta je salavat · str. 43",
        "Salavat je dova vjernika za Muhammeda, a.s. Od Uzvišenog Allaha mole posebnu milost, počast, uzdizanje i poštivanje za Njegova miljenika. Refren glasi: Sallallahu ‘ala Muhammed, Sallallahu ‘alejhi ve sellem."
      ],
      [
        "Dva hadisa o salavatu · str. 43",
        "Prvi navodi da Allah donese deset na onoga ko na Poslanika donese jedan salavat. Drugi poziva da se salavat donosi mnogo i često te ga povezuje s oprostom grijeha. Nauči oba teksta i razlikuj njihove poruke."
      ],
      [
        "Prilike za salavat · str. 43",
        "Lijepo je donijeti salavat svaki put kada čujemo spominjanje Muhammeda, a.s.; kada ulazimo u džamiju; kada nešto zaboravimo; kada napuštamo druženje; uoči petka. Udžbenik ovim primjerima ne zatvara popis svih prilika."
      ],
      [
        "Novi pojmovi: proučavanje i prenošenje · str. 43",
        "Interpretacija: predstavljanje, objašnjenje, tumačenje, izvođenje. Sened: lanac prenosilaca hadisa, sve osobe koje prenose neki hadis. Metodologija: nauka o metodama naučnog istraživanja. Kritičko proučavanje: vješto procjenjivanje, strogo prosuđivanje."
      ],
      [
        "Novi pojmovi iz ilahije · str. 43",
        "Šefa’at: zagovor Muhammeda, a.s., na Sudnjem danu za vjernike. Miradž: putovanje Muhammeda, a.s., u više nebeske sfere. Hak Pejgamber: istinski, pravi Poslanik. Svih sedam pojmova iz pojmovnika posebno je ispitano."
      ],
      [
        "Zadaća i završni stihovi · str. 43",
        "Crtežom predstavi poruku odabranog hadisa. Odgovarajućim ajetima i hadisima objasni da je pokornost Poslaniku pokornost Allahu. Završni stihovi obraćaju se jutarnjem vjetru da kroz grad Božijeg Poslanika prenese selam Revdi. Posljednji zadatak traži da zapišeš hadis i izdvojiš njegovu pouku."
      ]
    ],
    "competencies": [],
    "vocabulary": [
      "interpretacija",
      "sened",
      "metodologija",
      "kritičko proučavanje",
      "šefa’at",
      "miradž",
      "Hak Pejgamber"
    ],
    "note": "Ilahija se vježba po strofama, salavat zasebno i cijeli tekst sa svim ponavljanjima. Stihovi su jasno odvojeni od hadisa. Očita štamparska greška „slavat” u dva hadisa ispravljena je u „salavat”. Velika slova izvornog teksta su sačuvana. Na stranicama 42–43 nema rubrike „Saznajmo o drugima” niti posebno ispisanog ajeta; zadana poruka o pokornosti označena je kao poruka za objašnjenje. Pogrešne riječi su nakon provjere crvene, a svaku je moguće pojedinačno zamijeniti ili premjestiti.",
    "id": "lekcija-010"
  },
  {
    "title": "Božiji poslanici – naši učitelji",
    "pages": "44–46",
    "questions": [
      {
        "q": "Koji opis odgovara ulozi poslanika u uvodu lekcije?",
        "opts": [
          "Njihova uloga prestaje imati poučnu vrijednost nakon njihovog života",
          "Allah ih odabire da prenose Njegove riječi i budu učitelji i vođe na Pravome putu",
          "Ljudi ih biraju samo da čuvaju stare nazive i običaje",
          "Njihov zadatak je prenositi znanje bez pokazivanja ličnog primjera"
        ],
        "ex": "Kazivanja o poslanicima ostaju izvor pouka i nakon završetka poslaničke misije.",
        "page": 44,
        "section": "Uvod",
        "correct": 1,
        "afterIntro": false,
        "id": "lekcija-011-q001"
      },
      {
        "q": "Kako treba upotrebljavati znanje prema odlomku „Uzmimo od svakog po nešto”?",
        "opts": [
          "Pokazivati ga korisnim riječima i djelima na odgovarajućim mjestima",
          "Sakupljati ga prvenstveno radi isticanja pred drugima",
          "Čuvati ga samo za sebe jer dijeljenjem gubi vrijednost",
          "Pamtiti ga bez povezivanja s ponašanjem"
        ],
        "ex": "Poređenje s nakitom upozorava da svrha znanja nije hvalisanje nego dobra primjena.",
        "page": 44,
        "section": "Uzmimo od svakog po nešto",
        "correct": 0,
        "afterIntro": false,
        "id": "lekcija-011-q002"
      },
      {
        "q": "Koji par ispravno povezuje pouke o Ademu i Jusufu, a.s.?",
        "opts": [
          "Adem: opraštanje braći; Jusuf: pokajanje nakon izgnanstva iz Dženneta",
          "Adem: gradnja broda; Jusuf: molba za mudrost",
          "Adem: oslobođenje naroda; Jusuf: gradnja Kabe",
          "Adem: pokajanje; Jusuf: opraštanje braći"
        ],
        "ex": "Adem moli za oprost nakon izgnanstva iz Dženneta, a Jusuf oprašta braći koja su ga ostavila u jami.",
        "page": 44,
        "section": "Uzmimo od svakog po nešto",
        "correct": 3,
        "afterIntro": false,
        "id": "lekcija-011-q003"
      },
      {
        "q": "Koji niz prati pouke o Nuhu, Ibrahimu i Musau, a.s., tim redom?",
        "opts": [
          "Dobrota; oslobađanje iz ropstva; pokajanje nakon izgnanstva",
          "Molba za mudrost; opraštanje braći; gradnja broda",
          "Upornost i trud; bezgranična vjera i odanost Allahu; odanost Allahu i privrženost narodu",
          "Opraštanje braći; upornost pri gradnji broda; molba za mudrost"
        ],
        "ex": "Nuh je primjer upornosti, Ibrahim vjere i odanosti, a Musa odanosti Allahu i privrženosti svome narodu.",
        "page": 44,
        "section": "Uzmimo od svakog po nešto",
        "correct": 2,
        "afterIntro": false,
        "id": "lekcija-011-q004"
      },
      {
        "q": "Koja su tri povezivanja potpuno tačna prema tekstu?",
        "opts": [
          "Davud: pokajanje nakon izgnanstva; Sulejman: opraštanje braći; Ejjub: potop",
          "Davud: hrabrost i pouzdanje; Sulejman: molba za mudrost; Ejjub: strpljivost, nada i pouzdanje",
          "Davud: molba za mudrost; Sulejman: strpljivost u iskušenju; Ejjub: opraštanje braći",
          "Davud: gradnja broda; Sulejman: oslobađanje iz ropstva; Ejjub: gradnja Kabe"
        ],
        "ex": "Sulejman moli Allaha za mudrost; tekst kaže da mu je mudrost pomogla da postane imućan.",
        "page": 44,
        "section": "Uzmimo od svakog po nešto",
        "correct": 1,
        "afterIntro": false,
        "id": "lekcija-011-q005"
      },
      {
        "q": "Šta završetak popisa kaže o Isau i Muhammedu, a.s.?",
        "opts": [
          "Od Isaa uzimamo dobrotu; Muhammed je pečat poslanika i najljepši uzor, okićen njihovim osobinama",
          "Od Isaa uzimamo gradnju broda; Muhammed je prvi čovjek",
          "Od Isaa uzimamo molbu za mudrost; poslanička misija traje i nakon Muhammeda",
          "Od Isaa uzimamo opraštanje braći; Muhammed je naveden samo kao trgovac"
        ],
        "ex": "Poslanička misija završena je s Muhammedom, a.s. Slijeđenje lijepih osobina vodi na put prema Džennetu.",
        "page": 44,
        "section": "Uzmimo od svakog po nešto",
        "correct": 0,
        "afterIntro": false,
        "id": "lekcija-011-q006"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „otac svih ljudi”?",
        "opts": [
          "Ismail, a.s.",
          "Nuh, a.s.",
          "Ejjub, a.s.",
          "Adem, a.s."
        ],
        "ex": "Rješenje ovog reda je: Otac svih ljudi — Adem, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Otac svih ljudi"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q007"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „Allahov prijatelj”?",
        "opts": [
          "Jusuf, a.s.",
          "Musa, a.s.",
          "Ibrahim, a.s.",
          "Muhammed, a.s."
        ],
        "ex": "Rješenje ovog reda je: Allahov prijatelj — Ibrahim, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Allahov prijatelj"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q008"
      },
      {
        "q": "Koji je poslanik učestvovao s Ibrahimom, a.s., u gradnji Kabe?",
        "opts": [
          "Zul Kifl, a.s.",
          "Ismail, a.s.",
          "Jusuf, a.s.",
          "Musa, a.s."
        ],
        "ex": "Uz asocijaciju „graditelj Kabe” povezujemo Ismaila i Ibrahima, a.s. Ibrahim je u istoj tabeli i Allahov prijatelj; gradnja se ne pripisuje samo jednom od njih.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Graditelj Kabe"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q009"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „posljednji poslanik”?",
        "opts": [
          "Muhammed, a.s.",
          "Jusuf, a.s.",
          "Musa, a.s.",
          "Šuajb, a.s."
        ],
        "ex": "Rješenje ovog reda je: Posljednji poslanik — Muhammed, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Posljednji poslanik"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q010"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „potop”?",
        "opts": [
          "Ejjub, a.s.",
          "Zul Kifl, a.s.",
          "Adem, a.s.",
          "Nuh, a.s."
        ],
        "ex": "Rješenje ovog reda je: Potop — Nuh, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Potop"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q011"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „sačuvao moral”?",
        "opts": [
          "Šuajb, a.s.",
          "Ibrahim, a.s.",
          "Jusuf, a.s.",
          "Musa, a.s."
        ],
        "ex": "Rješenje ovog reda je: Sačuvao moral — Jusuf, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Sačuvao moral"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q012"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „strpljiv”?",
        "opts": [
          "Ismail, a.s.",
          "Ejjub, a.s.",
          "Zul Kifl, a.s.",
          "Adem, a.s."
        ],
        "ex": "Rješenje ovog reda je: Strpljiv — Ejjub, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Strpljiv"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q013"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „osloboditelj iz ropstva”?",
        "opts": [
          "Musa, a.s.",
          "Šuajb, a.s.",
          "Ibrahim, a.s.",
          "Muhammed, a.s."
        ],
        "ex": "Rješenje ovog reda je: Osloboditelj iz ropstva — Musa, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Osloboditelj iz ropstva"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q014"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „izvršio preuzetu obavezu”?",
        "opts": [
          "Adem, a.s.",
          "Ismail, a.s.",
          "Nuh, a.s.",
          "Zul Kifl, a.s."
        ],
        "ex": "Rješenje ovog reda je: Izvršio preuzetu obavezu — Zul Kifl, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Izvršio preuzetu obavezu"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q015"
      },
      {
        "q": "Koga u tabeli povezuješ s asocijacijom „pozivao na pravičnost u trgovini”?",
        "opts": [
          "Muhammed, a.s.",
          "Jusuf, a.s.",
          "Šuajb, a.s.",
          "Ibrahim, a.s."
        ],
        "ex": "Rješenje ovog reda je: Pozivao na pravičnost u trgovini — Šuajb, a.s. Ostale osobine poslanika ne treba svoditi samo na ovu jednu asocijaciju.",
        "page": 45,
        "section": "Tabela: poslanici i asocijacije",
        "table": "asocijacije",
        "coverage": [
          "Pozivao na pravičnost u trgovini"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q016"
      },
      {
        "q": "Odbijaš prevariti na provjeri iako bi ti to donijelo bolju ocjenu. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Strpljivost",
          "Moralnost",
          "Mudrost",
          "Učenje"
        ],
        "ex": "Moralnost: Čuvanje ispravnog postupanja i kada postoji korist od prevare. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Moralnost"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q017"
      },
      {
        "q": "Usprkos strahu odlučiš se mirno suprotstaviti nepravdi. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Hrabrost",
          "Trud",
          "Pomaganje zajednici",
          "Iskreno prijateljstvo"
        ],
        "ex": "Hrabrost: Odlučnost da se učini dobro i kada osjećamo strah. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Hrabrost"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q018"
      },
      {
        "q": "Prije odluke razmotriš posljedice i izabereš najrazumnije rješenje. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Korisne vještine",
          "Strpljivost",
          "Poslušnost i dogovaranje s roditeljima",
          "Mudrost"
        ],
        "ex": "Mudrost: Promišljeno korištenje znanja pri donošenju odluka. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Mudrost"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q019"
      },
      {
        "q": "Svakog dana ulažeš napor da dovršiš zahtjevan zadatak. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Iskreno prijateljstvo",
          "Moralnost",
          "Trud",
          "Učenje"
        ],
        "ex": "Trud: Ulaganje napora radi ostvarenja cilja. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Trud"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q020"
      },
      {
        "q": "Naučio si popraviti oštećeni predmet i tu sposobnost upotrijebiš u praksi. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Hrabrost",
          "Korisne vještine",
          "Pomaganje zajednici",
          "Poslušnost i dogovaranje s roditeljima"
        ],
        "ex": "Korisne vještine: Praktične sposobnosti koje koristimo za dobro. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Korisne vještine"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q021"
      },
      {
        "q": "Postavljaš pitanja i istražuješ temu da stekneš novo znanje. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Učenje",
          "Strpljivost",
          "Moralnost",
          "Mudrost"
        ],
        "ex": "Učenje: Stjecanje i razumijevanje znanja. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Učenje"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q022"
      },
      {
        "q": "Uključuješ se u zajedničku akciju uređenja školskog dvorišta. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Iskreno prijateljstvo",
          "Hrabrost",
          "Trud",
          "Pomaganje zajednici"
        ],
        "ex": "Pomaganje zajednici: Rad kojim doprinosimo zajedničkom dobru. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Pomaganje zajednici"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q023"
      },
      {
        "q": "Mirno podnosiš čekanje i teškoću, bez naglog odustajanja. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Mudrost",
          "Korisne vještine",
          "Strpljivost",
          "Poslušnost i dogovaranje s roditeljima"
        ],
        "ex": "Strpljivost: Ustrajnost i samokontrola u teškoći. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Strpljivost"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q024"
      },
      {
        "q": "Čuvaš povjerenje prijatelja i iskreno mu želiš dobro i kada nemaš korist. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Učenje",
          "Iskreno prijateljstvo",
          "Moralnost",
          "Trud"
        ],
        "ex": "Iskreno prijateljstvo: Odnos zasnovan na povjerenju i iskrenoj brizi. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Iskreno prijateljstvo"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q025"
      },
      {
        "q": "S roditeljima razgovaraš o obavezama i poštuješ postignuti dogovor. Koju stavku iz tabele ovaj primjer najdirektnije prikazuje?",
        "opts": [
          "Poslušnost i dogovaranje s roditeljima",
          "Hrabrost",
          "Korisne vještine",
          "Pomaganje zajednici"
        ],
        "ex": "Poslušnost i dogovaranje s roditeljima: Poštovanje roditelja uz razgovor i dogovor. Ovo je primjer primjene stavke iz tabele, a ne definicija iz posebnog pojmovnika.",
        "page": 45,
        "section": "Tabela: osobine i primjena",
        "table": "osobine",
        "coverage": [
          "Poslušnost i dogovaranje s roditeljima"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q026"
      },
      {
        "q": "Koji parovi iz rubrike „Povežimo!” su oba pravilno spojeni?",
        "opts": [
          "Isa — Mojsije; Merjema — Marija",
          "Isa — Isus; Merjema — Tora",
          "Isa — David; Merjema — Evanđelje",
          "Isa — Isus; Merjema — Marija"
        ],
        "ex": "Rubrika izričito povezuje Isaa s Isusom i Merjemu s Marijom.",
        "page": 46,
        "section": "Povežimo: kur’anski i biblijski nazivi",
        "table": "nazivi",
        "coverage": [
          "Isa",
          "Merjema"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q027"
      },
      {
        "q": "Koji kur’anski naziv odgovara biblijskom imenu Mojsije?",
        "opts": [
          "Jusuf",
          "Ibrahim",
          "Musa",
          "Isa"
        ],
        "ex": "Musa — Mojsije jedan je od izričito navedenih parova.",
        "page": 46,
        "section": "Povežimo: kur’anski i biblijski nazivi",
        "table": "nazivi",
        "coverage": [
          "Musa"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q028"
      },
      {
        "q": "Kako rubrika „Povežimo!” povezuje nazive objava?",
        "opts": [
          "Indžil — Marija; Tevrat — Tora",
          "Indžil — Evanđelje; Tevrat — Tora",
          "Indžil — Tora; Tevrat — Evanđelje",
          "Indžil — Evanđelje; Tevrat — Mojsije"
        ],
        "ex": "To su parovi naziva koje navodi udžbenik. Povezivanje naziva ne znači da su sve predaje i tumačenja jednaki.",
        "page": 46,
        "section": "Povežimo: kur’anski i biblijski nazivi",
        "table": "nazivi",
        "coverage": [
          "Indžil",
          "Tevrat"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q029"
      },
      {
        "q": "Koji biblijski naziv upisuješ uz „Jusuf” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Josip",
          "Jakov",
          "Abraham",
          "Noa"
        ],
        "ex": "Rješenje para: Jusuf — Josip. U nekim prijevodima pojavljuje se i oblik Josif; ovdje koristimo Josip.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Jusuf"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q030"
      },
      {
        "q": "Koji kur’anski naziv upisuješ uz „Jakov” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Jusuf",
          "Ibrahim",
          "Nuh",
          "Jakub"
        ],
        "ex": "Rješenje para: Jakub — Jakov.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Jakub"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q031"
      },
      {
        "q": "Koji kur’anski naziv upisuješ uz „Abraham” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Jakub",
          "Nuh",
          "Ibrahim",
          "Jusuf"
        ],
        "ex": "Rješenje para: Ibrahim — Abraham.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Ibrahim"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q032"
      },
      {
        "q": "Koji biblijski naziv upisuješ uz „Nuh” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Abraham",
          "Noa",
          "Josip",
          "Jakov"
        ],
        "ex": "Rješenje para: Nuh — Noa.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Nuh"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q033"
      },
      {
        "q": "Koji biblijski naziv upisuješ uz „Ejjub” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Job",
          "Josip",
          "Jakov",
          "Abraham"
        ],
        "ex": "Rješenje para: Ejjub — Job.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Ejjub"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q034"
      },
      {
        "q": "Koji kur’anski naziv upisuješ uz „David” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Jusuf",
          "Jakub",
          "Ibrahim",
          "Davud"
        ],
        "ex": "Rješenje para: Davud — David.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Davud"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q035"
      },
      {
        "q": "Koji biblijski naziv upisuješ uz „Sulejman” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Jakov",
          "Abraham",
          "Solomon (Salomon)",
          "Josip"
        ],
        "ex": "Rješenje para: Sulejman — Solomon (Salomon).",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Sulejman"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q036"
      },
      {
        "q": "Koji biblijski naziv upisuješ uz „Ismail” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Abraham",
          "Jišmael (Išmael)",
          "Josip",
          "Jakov"
        ],
        "ex": "Rješenje para: Ismail — Jišmael (Išmael).",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Ismail"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-011-q037"
      },
      {
        "q": "Koji kur’anski naziv upisuješ uz „Anđeli” u tabeli „Poveži samostalno!”?",
        "opts": [
          "Meleki",
          "Jusuf",
          "Jakub",
          "Ibrahim"
        ],
        "ex": "Rješenje para: Meleki — Anđeli. Ovo je par naziva za bića, a ne ime poslanika.",
        "page": 46,
        "section": "Poveži samostalno: rješenja tabele",
        "table": "nazivi",
        "coverage": [
          "Meleki"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-011-q038"
      },
      {
        "q": "Šta znači „monoteističke religije” prema objašnjenju zajedničke niti u rubrici „Povežimo!”?",
        "opts": [
          "Religije čije sve knjige imaju potpuno isti tekst",
          "Religije u kojima su sva imena izgovorena na isti način",
          "Religije bez poslanika i objava",
          "Religije koje vjeruju u jednog Boga"
        ],
        "ex": "Udžbenik kao zajedničku nit navodi vjerovanje u jednog Boga i dio sličnih sadržaja prethodnih objava.",
        "page": 46,
        "section": "Povežimo: značenje pojma",
        "vocabulary": [
          "monoteističke religije"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-011-q039"
      },
      {
        "q": "Kako pravilno rješavaš lične zadatke u tabelama na stranicama 45–46?",
        "opts": [
          "U obje kolone prepisujem samo imena poslanika, a pouke zamjenjujem biblijskim imenima",
          "Učim samo raspored redova jer lična primjena nije dio zadatka",
          "Razlikujem osobine koje primjećujem kod sebe od onih koje želim izgraditi, pa iz kazivanja o Nuhu, Junusu, Jakubu i Muhammedu izdvajam pouke",
          "Svaku osobinu označavam kao potpuno razvijenu, bez razmišljanja o primjerima"
        ],
        "ex": "Samoprocjena nema jedan unaprijed tačan lični odgovor. Kviz ispituje razumijevanje zadatka, a za lično razmišljanje navedi konkretan postupak i pouku.",
        "page": 46,
        "section": "Tabele: samoprocjena i pouke",
        "table": "samoprocjena",
        "coverage": [
          "Nuh",
          "Junus",
          "Jakub",
          "Muhammed"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-011-q040"
      }
    ],
    "exercises": [
      {
        "title": "Ademovo pokajanje",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Adema,",
          "a.s.,",
          "uzmimo",
          "njegovo",
          "pokajanje,",
          "kada",
          "je",
          "poslije",
          "izgnanstva",
          "iz",
          "Dženneta",
          "plačući",
          "molio",
          "za",
          "oprost."
        ],
        "clozeWords": [
          "Adema",
          "pokajanje",
          "Dženneta",
          "oprost"
        ],
        "id": "lekcija-011-s001",
        "clozeId": "lekcija-011-d001"
      },
      {
        "title": "Nuhova upornost",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Nuha,",
          "a.s.,",
          "uzmimo",
          "njegovu",
          "upornost",
          "i",
          "trud",
          "pri",
          "pozivanju",
          "svog",
          "naroda",
          "u",
          "islam",
          "i",
          "gradnji",
          "broda",
          "onim",
          "oruđem",
          "koje",
          "je",
          "tada",
          "imao."
        ],
        "clozeWords": [
          "Nuha",
          "upornost",
          "trud",
          "islam",
          "broda",
          "oruđem"
        ],
        "id": "lekcija-011-s002",
        "clozeId": "lekcija-011-d002"
      },
      {
        "title": "Ibrahimova odanost",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Ibrahima,",
          "a.s.,",
          "uzmimo",
          "njegovu",
          "bezgraničnu",
          "vjeru",
          "i",
          "odanost",
          "Allahu,",
          "dž.š."
        ],
        "clozeWords": [
          "Ibrahima",
          "vjeru",
          "odanost"
        ],
        "id": "lekcija-011-s003",
        "clozeId": "lekcija-011-d003"
      },
      {
        "title": "Musa i njegov narod",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Musaa,",
          "a.s.,",
          "odanost",
          "Allahu",
          "i",
          "privrženost",
          "svome",
          "narodu."
        ],
        "clozeWords": [
          "Musaa",
          "odanost",
          "privrženost"
        ],
        "id": "lekcija-011-s004",
        "clozeId": "lekcija-011-d004"
      },
      {
        "title": "Jusufovo opraštanje",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Jusufa,",
          "a.s.,",
          "uzmimo",
          "njegovo",
          "opraštanje",
          "braći",
          "koji",
          "su",
          "ga",
          "bili",
          "ostavili",
          "u",
          "dubokoj",
          "jami."
        ],
        "clozeWords": [
          "Jusufa",
          "opraštanje",
          "braći",
          "jami"
        ],
        "id": "lekcija-011-s005",
        "clozeId": "lekcija-011-d005"
      },
      {
        "title": "Davudova hrabrost",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Davuda,",
          "a.s.,",
          "uzmimo",
          "hrabrost",
          "i",
          "pouzdanje",
          "u",
          "Allaha,",
          "dž.š."
        ],
        "clozeWords": [
          "Davuda",
          "hrabrost",
          "pouzdanje"
        ],
        "id": "lekcija-011-s006",
        "clozeId": "lekcija-011-d006"
      },
      {
        "title": "Sulejmanova molba za mudrost",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Sulejmana,",
          "a.s.,",
          "uzmimo",
          "njegovu",
          "ispravnu",
          "molitvu",
          "i",
          "dovu",
          "–",
          "on",
          "je",
          "molio",
          "Allaha",
          "za",
          "mudrost",
          "i",
          "dobio",
          "je.",
          "Mudrost",
          "mu",
          "je",
          "pomogla",
          "da",
          "postane",
          "imućan."
        ],
        "clozeWords": [
          "Sulejmana",
          "molitvu",
          "dovu",
          "mudrost",
          "imućan"
        ],
        "id": "lekcija-011-s007",
        "clozeId": "lekcija-011-d007"
      },
      {
        "title": "Ejjubova strpljivost",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Ejjuba,",
          "a.s.,",
          "uzmimo",
          "njegovu",
          "strpljivost,",
          "nadu",
          "i",
          "pouzdanje",
          "u",
          "Allaha,",
          "dž.š."
        ],
        "clozeWords": [
          "Ejjuba",
          "strpljivost",
          "nadu"
        ],
        "id": "lekcija-011-s008",
        "clozeId": "lekcija-011-d008"
      },
      {
        "title": "Isaova dobrota",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Od",
          "Isaa,",
          "a.s.,",
          "uzmimo",
          "njegovu",
          "dobrotu."
        ],
        "clozeWords": [
          "Isaa",
          "dobrotu"
        ],
        "id": "lekcija-011-s009",
        "clozeId": "lekcija-011-d009"
      },
      {
        "title": "Muhammed kao uzor",
        "kind": "Pouka iz udžbenika",
        "source": "„Uzmimo od svakog po nešto” · str. 44 · nije citat ajeta ni hadisa",
        "parts": [
          "Shvatimo",
          "da",
          "je",
          "Muhammed,",
          "a.s.,",
          "zaista",
          "pečat",
          "svih",
          "poslanika,",
          "on",
          "je",
          "bio",
          "okićen",
          "svim",
          "njihovim",
          "osobinama!",
          "On",
          "je",
          "naš",
          "najljepši",
          "uzor."
        ],
        "clozeWords": [
          "Muhammed",
          "pečat",
          "poslanika",
          "osobinama",
          "uzor"
        ],
        "id": "lekcija-011-s010",
        "clozeId": "lekcija-011-d010"
      },
      {
        "title": "Poslanici i asocijacije – prvi dio",
        "kind": "Povezivanje · vježbovna rečenica",
        "source": "Tabela · str. 45 · sastavljeno za vježbu prema parovima; nije ajet ni hadis",
        "parts": [
          "Adem",
          "je",
          "otac",
          "svih",
          "ljudi.",
          "Ibrahim",
          "je",
          "Allahov",
          "prijatelj.",
          "Ismail",
          "je",
          "s",
          "Ibrahimom",
          "gradio",
          "Kabu.",
          "Muhammed",
          "je",
          "posljednji",
          "poslanik.",
          "Nuha",
          "povezujemo",
          "s",
          "potopom."
        ],
        "clozeWords": [
          "Adem",
          "Ibrahim",
          "Ismail",
          "Kabu",
          "Muhammed",
          "Nuha",
          "potopom"
        ],
        "id": "lekcija-011-s011",
        "clozeId": "lekcija-011-d011"
      },
      {
        "title": "Poslanici i asocijacije – drugi dio",
        "kind": "Povezivanje · vježbovna rečenica",
        "source": "Tabela · str. 45 · sastavljeno za vježbu prema parovima; nije ajet ni hadis",
        "parts": [
          "Jusuf",
          "je",
          "sačuvao",
          "moral.",
          "Ejjub",
          "je",
          "strpljiv.",
          "Musa",
          "je",
          "osloboditelj",
          "iz",
          "ropstva.",
          "Zul",
          "Kifl",
          "je",
          "izvršio",
          "preuzetu",
          "obavezu.",
          "Šuajb",
          "je",
          "pozivao",
          "na",
          "pravičnost",
          "u",
          "trgovini."
        ],
        "clozeWords": [
          "moral",
          "strpljiv",
          "ropstva",
          "preuzetu",
          "obavezu",
          "pravičnost",
          "trgovini"
        ],
        "id": "lekcija-011-s012",
        "clozeId": "lekcija-011-d012"
      },
      {
        "title": "Nazivi iz rubrike Povežimo",
        "kind": "Povezivanje · vježbovna rečenica",
        "source": "Tabela · str. 46 · sastavljeno za vježbu prema parovima; nije ajet ni hadis",
        "parts": [
          "Isaa",
          "povezujemo",
          "s",
          "Isusom,",
          "Merjemu",
          "s",
          "Marijom,",
          "a",
          "Musaa",
          "s",
          "Mojsijem.",
          "Indžil",
          "povezujemo",
          "s",
          "Evanđeljem,",
          "a",
          "Tevrat",
          "s",
          "Torom."
        ],
        "clozeWords": [
          "Isusom",
          "Marijom",
          "Mojsijem",
          "Evanđeljem",
          "Torom"
        ],
        "id": "lekcija-011-s013",
        "clozeId": "lekcija-011-d013"
      },
      {
        "title": "Poveži samostalno – prvi dio",
        "kind": "Povezivanje · vježbovna rečenica",
        "source": "Tabela · str. 46 · sastavljeno za vježbu prema parovima; nije ajet ni hadis",
        "parts": [
          "Kur’anskom",
          "imenu",
          "Jusuf",
          "odgovara",
          "biblijsko",
          "ime",
          "Josip,",
          "imenu",
          "Jakub",
          "odgovara",
          "Jakov,",
          "imenu",
          "Ibrahim",
          "odgovara",
          "Abraham,",
          "imenu",
          "Nuh",
          "odgovara",
          "Noa,",
          "a",
          "imenu",
          "Ejjub",
          "odgovara",
          "Job."
        ],
        "clozeWords": [
          "Josip",
          "Jakov",
          "Abraham",
          "Noa",
          "Job"
        ],
        "id": "lekcija-011-s014",
        "clozeId": "lekcija-011-d014"
      },
      {
        "title": "Poveži samostalno – drugi dio",
        "kind": "Povezivanje · vježbovna rečenica",
        "source": "Tabela · str. 46 · sastavljeno za vježbu prema parovima; nije ajet ni hadis",
        "parts": [
          "Davudu",
          "odgovara",
          "biblijsko",
          "ime",
          "David,",
          "Sulejmanu",
          "ime",
          "Solomon,",
          "a",
          "Ismailu",
          "ime",
          "Jišmael.",
          "Meleke",
          "povezujemo",
          "s",
          "nazivom",
          "anđeli."
        ],
        "clozeWords": [
          "David",
          "Solomon",
          "Jišmael",
          "anđeli"
        ],
        "id": "lekcija-011-s015",
        "clozeId": "lekcija-011-d015"
      }
    ],
    "focus": "40 pitanja: 34 iz drugog dijela, od kojih 33 obrađuju tabele, povezivanje i njihovu primjenu. Obuhvaćene su sve asocijacije, svih deset osobina i svih četrnaest kur’anskih/biblijskih parova.",
    "notes": [
      [
        "Poslanici kao učitelji · str. 44",
        "Allah je odabrao poslanike da prenose Njegove riječi i budu učitelji i vođe na Pravome putu. Poslanička misija završena je s Muhammedom, a.s., a pouke iz kazivanja ostaju. Znanje pokazujemo riječima i djelima, umjesto da se njime hvalimo."
      ],
      [
        "Šta uzimamo od poslanika · str. 44",
        "Adem: pokajanje. Nuh: upornost i trud. Ibrahim: bezgranična vjera i odanost Allahu. Musa: odanost Allahu i privrženost narodu. Jusuf: opraštanje braći. Davud: hrabrost i pouzdanje u Allaha. Sulejman: molba za mudrost. Ejjub: strpljivost, nada i pouzdanje u Allaha. Isa: dobrota. Muhammed: pečat poslanika i najljepši uzor."
      ],
      [
        "Samoprocjena i pouke · str. 45–46",
        "U tabeli osobina odvoji ono što primjećuješ kod sebe od onoga što želiš izgraditi. Navedi primjer i sljedeći korak. Zatim se prisjeti pouka iz kazivanja o Nuhu, Junusu, Jakubu i Muhammedu, a.s. Lični odgovori nisu isti za svakog učenika i ne ocjenjuju se kao unaprijed zadana činjenica."
      ],
      [
        "Povežimo religije i nazive · str. 46",
        "Monoteističke religije povezuje vjerovanje u jednog Boga. Udžbenik pokazuje sličnosti imenima i nazivima u Kur’anu i prethodnim objavama. Parovi naziva služe prepoznavanju; sami po sebi ne znače da su svi tekstovi i tumačenja jednaki. U ovoj lekciji nema zasebnog pojmovnika; značenje izraza „monoteističke religije” posebno je ispitano."
      ]
    ],
    "tables": [
      {
        "title": "Poslanici i asocijacije · str. 45",
        "headers": [
          "Asocijacija",
          "Poslanik"
        ],
        "rows": [
          [
            "Otac svih ljudi",
            "Adem, a.s."
          ],
          [
            "Allahov prijatelj",
            "Ibrahim, a.s."
          ],
          [
            "Graditelj Kabe",
            "Ismail, a.s., zajedno s Ibrahimom, a.s."
          ],
          [
            "Posljednji poslanik",
            "Muhammed, a.s."
          ],
          [
            "Potop",
            "Nuh, a.s."
          ],
          [
            "Sačuvao moral",
            "Jusuf, a.s."
          ],
          [
            "Strpljiv",
            "Ejjub, a.s."
          ],
          [
            "Osloboditelj iz ropstva",
            "Musa, a.s."
          ],
          [
            "Izvršio preuzetu obavezu",
            "Zul Kifl, a.s."
          ],
          [
            "Pozivao na pravičnost u trgovini",
            "Šuajb, a.s."
          ]
        ],
        "note": "Gradnju Kabe povezujemo s Ibrahimom i Ismailom, a.s.; u pitanju o Ismailu jasno je navedeno da je gradio s Ibrahimom. Ispravljena je štamparska greška „prezetu” u „preuzetu”."
      },
      {
        "title": "Svih deset osobina · str. 45",
        "headers": [
          "Osobina iz tabele",
          "Primjer za razumijevanje"
        ],
        "rows": [
          [
            "Moralnost",
            "Odbijaš prevariti na provjeri iako bi ti to donijelo bolju ocjenu."
          ],
          [
            "Hrabrost",
            "Usprkos strahu odlučiš se mirno suprotstaviti nepravdi."
          ],
          [
            "Mudrost",
            "Prije odluke razmotriš posljedice i izabereš najrazumnije rješenje."
          ],
          [
            "Trud",
            "Svakog dana ulažeš napor da dovršiš zahtjevan zadatak."
          ],
          [
            "Korisne vještine",
            "Naučio si popraviti oštećeni predmet i tu sposobnost upotrijebiš u praksi."
          ],
          [
            "Učenje",
            "Postavljaš pitanja i istražuješ temu da stekneš novo znanje."
          ],
          [
            "Pomaganje zajednici",
            "Uključuješ se u zajedničku akciju uređenja školskog dvorišta."
          ],
          [
            "Strpljivost",
            "Mirno podnosiš čekanje i teškoću, bez naglog odustajanja."
          ],
          [
            "Iskreno prijateljstvo",
            "Čuvaš povjerenje prijatelja i iskreno mu želiš dobro i kada nemaš korist."
          ],
          [
            "Poslušnost i dogovaranje s roditeljima",
            "S roditeljima razgovaraš o obavezama i poštuješ postignuti dogovor."
          ]
        ],
        "note": "Primjeri su sastavljeni za vježbu. U udžbeniku uz svaku osobinu procjenjuješ: primjećujem je kod sebe / želim je izgraditi."
      },
      {
        "title": "Kur’anski i biblijski nazivi · str. 46",
        "headers": [
          "Kur’anski naziv",
          "Biblijski naziv"
        ],
        "rows": [
          [
            "Isa",
            "Isus"
          ],
          [
            "Merjema",
            "Marija"
          ],
          [
            "Musa",
            "Mojsije"
          ],
          [
            "Indžil",
            "Evanđelje"
          ],
          [
            "Tevrat",
            "Tora"
          ],
          [
            "Jusuf",
            "Josip"
          ],
          [
            "Jakub",
            "Jakov"
          ],
          [
            "Ibrahim",
            "Abraham"
          ],
          [
            "Nuh",
            "Noa"
          ],
          [
            "Ejjub",
            "Job"
          ],
          [
            "Davud",
            "David"
          ],
          [
            "Sulejman",
            "Solomon (Salomon)"
          ],
          [
            "Ismail",
            "Jišmael (Išmael)"
          ],
          [
            "Meleki",
            "Anđeli"
          ]
        ],
        "note": "Prvih pet parova navedeno je u rubrici „Povežimo!”, a preostalih devet popunjava zadanu tabelu „Poveži samostalno!”. U prijevodima se javljaju varijante Josip/Josif, Solomon/Salomon i Jišmael/Išmael; one se ne koriste kao međusobno pogrešni odgovori."
      }
    ],
    "competencies": [],
    "vocabulary": [
      "monoteističke religije"
    ],
    "references": [
      [
        "Provjera imena u otvorenoj tabeli · Islam.ba",
        "https://www.islam.ba/teme/islamske-nauke/kur-anski-idzaz-o-poslaniku-iljasu"
      ],
      [
        "Meleki i anđeli · Islam.ba",
        "https://www.islam.ba/ilmihal/u-allahove-meleke"
      ],
      [
        "Poslanici i gradnja Kabe · Islam.ba",
        "https://www.islam.ba/ilmihal/i-allahove-poslanike"
      ]
    ],
    "note": "Na stranicama 44–46 nema zasebno navedenih ajeta, hadisa ni dova. Prvih deset tekstova su pouke iz udžbenika uz ispravke očitih padežnih grešaka. Preostalih pet rečenica sastavljeno je za vježbu povezivanja tabela. Sve se vježba riječ po riječ, uz pomjeranje, crvene greške i pojedinačne ispravke. U vježbovnim rečenicama nauči navedeni oblik biblijskog imena; varijante su prikazane u tabeli za ponavljanje.",
    "id": "lekcija-011"
  },
  {
    "title": "Mudrost u prosuđivanju",
    "pages": "47–50",
    "questions": [
      {
        "q": "Koji niz tačno povezuje Davudovo porijeklo, područje života i razlog izbora za vladara?",
        "opts": [
          "Potomak Nuha; područje Mekke; izgradnja Kabe",
          "Potomak Ibrahima; područje Jerusalema; pobjeda nad Džalutom",
          "Potomak Ibrahima; područje Jerusalema; gradnja broda",
          "Potomak Musaa; područje Medjena; pobjeda nad Džalutom"
        ],
        "ex": "Davud je u lekciji predstavljen kao Ibrahimov potomak na području Jerusalema. Izraelićani su ga izabrali za vladara nakon pobjede nad Džalutom.",
        "page": 47,
        "section": "Kazivanje o Davudu",
        "correct": 1,
        "afterIntro": false,
        "id": "lekcija-012-q001"
      },
      {
        "q": "Kako je Davud, a.s., dobivao mudrost i gdje se pokazivala njegova sposobnost rasuđivanja?",
        "opts": [
          "Putem objave; u pravednom presuđivanju sporova među ljudima",
          "Isključivo putem ratnih pobjeda; u prihvatanju mišljenja većine",
          "Isključivo od trgovaca; u prikupljanju poreza",
          "Putem naslijeđene vlasti; u davanju prednosti prijateljima"
        ],
        "ex": "Allah mu je dao mudrost i sposobnost rasuđivanja. Kao poslanik primao je objavu, a kao vladar bio je i sudija.",
        "page": 47,
        "section": "Kazivanje o Davudu",
        "correct": 0,
        "afterIntro": false,
        "id": "lekcija-012-q002"
      },
      {
        "q": "Koji opis Davudovog posta i ibadeta odgovara tekstu?",
        "opts": [
          "Postio je dva dana pa jedan dan odmarao, a ibadet je izostavljao noću",
          "Postio je samo jednom mjesečno i ibadet ograničavao na vladarske svečanosti",
          "Postio je isključivo na putovanju i smatrao da rad zamjenjuje svaki ibadet",
          "Postio je svaki drugi dan i posebno se posvećivao ibadetu noću"
        ],
        "ex": "Udžbenik ističe njegovu ustrajnost u postu, noćnom ibadetu i činjenju dobra.",
        "page": 47,
        "section": "Kazivanje o Davudu",
        "correct": 3,
        "afterIntro": false,
        "id": "lekcija-012-q003"
      },
      {
        "q": "Koji opis povezuje Zebur i Davudov glas prema kazivanju?",
        "opts": [
          "Zebur je učio samo kao vladarski propis, bez veze s ibadetom",
          "Zebur je učio na sedam načina, a njegov glas spominje se samo u ratovanju",
          "Zebur je brzo učio, znao ga učiti na 70 načina, a lijepim glasom ublažavao bol i brige",
          "Tevrat je učio na 70 načina, a Zebur nije poznavao"
        ],
        "ex": "Uz broj 70 tekst navodi okupljanje ptica pri učenju Zebura te olakšavanje boli bolesnima i briga zabrinutima.",
        "page": 47,
        "section": "Kazivanje o Davudu",
        "correct": 2,
        "afterIntro": false,
        "id": "lekcija-012-q004"
      },
      {
        "q": "Zašto je vještina izrade pancira važna u opisu Davudovog života?",
        "opts": [
          "Njihova izrada pokazuje da je potpuno napustio ibadet",
          "Štitili su živote vojnika, a njemu omogućavali vlastitu zaradu iako je bio poslanik i vladar",
          "Služili su samo kao nakit kojim je pokazivao bogatstvo",
          "Izrađivao ih je jer nije imao nikakvu drugu odgovornost u zajednici"
        ],
        "ex": "Allah ga je poučio korisnoj vještini. Udžbenik naglašava da je živio isključivo od sopstvene zarade.",
        "page": 47,
        "section": "Kazivanje o Davudu",
        "correct": 1,
        "afterIntro": false,
        "id": "lekcija-012-q005"
      },
      {
        "q": "Kako je prvi parničar opisao spor nakon što su njih dvojica preskočila zid hrama?",
        "opts": [
          "Brat je imao 99 ovaca, on jednu, a brat mu je i nju uzeo pobijedivši ga u prepirci",
          "Obojica su imala po 99 ovaca i sporili su se samo o pašnjaku",
          "On je imao 99 ovaca, brat jednu, a tražio je da mu brat preda stado",
          "Obojica su imala po jednu ovcu i sporili se o izradi pancira"
        ],
        "ex": "To je iskaz prvog parničara. Tražili su pravednu, nepristrasnu presudu i uputu na Pravi put; trebalo je saslušati i drugog.",
        "page": 48,
        "section": "Kazivanje o parničarima",
        "correct": 0,
        "afterIntro": false,
        "id": "lekcija-012-q006"
      },
      {
        "q": "U čemu je bila greška pri prvom iznošenju mišljenja o sporu?",
        "opts": [
          "Saslušao je obje strane i tražio njihove razloge",
          "Odbio je da prednost da bogatijoj strani",
          "Tražio je da se problem sagleda iz više uglova",
          "Davud nije saslušao drugog parničara prije nego je postupak ocijenio nepravednim"
        ],
        "ex": "Jednostrani prikaz nije dovoljan za pravedno prosuđivanje. Tekst upozorava da i ortaci mogu činiti nepravdu jedni drugima.",
        "page": 48,
        "section": "Kazivanje o parničarima",
        "correct": 3,
        "afterIntro": false,
        "id": "lekcija-012-q007"
      },
      {
        "q": "Šta je Davud uradio kada je shvatio da je iskušan i da nije čuo drugu stranu?",
        "opts": [
          "Odgovornost je prebacio samo na prvog parničara",
          "Zaključio je da vladar nema potrebu preispitivati svoje postupke",
          "Pao je na sedždu, iskreno se pokajao i zamolio Allaha za oprost",
          "Ostao je pri prvom mišljenju da bi sačuvao ugled pred ljudima"
        ],
        "ex": "Allah mu je oprostio. Pouka je problem sagledati iz raznih uglova i mudro prosuditi, a ne osuditi.",
        "page": 48,
        "section": "Kazivanje o parničarima",
        "correct": 2,
        "afterIntro": false,
        "id": "lekcija-012-q008"
      },
      {
        "q": "Koje tri dužnosti navodi prvi Davudov mudri savjet?",
        "opts": [
          "Čuvati samo imetak, odgađati odluke i prepustiti drugima svako prosuđivanje",
          "Biti svjestan svoga vremena, čuvati jezik i uhvatiti se u koštac sa sobom",
          "Uvijek prihvatati većinu, čuvati ugled prijatelja i izbjegavati samoprocjenu",
          "Suditi brzo, iznositi svako mišljenje i zanemarivati vrijeme u kojem živimo"
        ],
        "ex": "Savjet povezuje razumijevanje vremena, odgovoran govor i rad na sebi.",
        "page": 48,
        "section": "Davudovi mudri savjeti",
        "coverage": [
          "svijest o vremenu",
          "čuvanje jezika",
          "rad na sebi"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q009"
      },
      {
        "q": "Koji niz sadrži sva četiri časa koja pametan čovjek ne smije zanemariti?",
        "opts": [
          "Obraćanje Gospodaru, obračun sa sobom, iskreni prijatelji i uživanje u ljepoti dozvoljenog",
          "Obraćanje Gospodaru, tuđe greške, javna pohvala i skupljanje imetka",
          "Samo rad, samo učenje, samo presuđivanje i samo razgovor",
          "Prijatelji, odmor, zabava i izbjegavanje svih obaveza"
        ],
        "ex": "Drugi savjet daje mjesto duhovnom životu, samoprocjeni, prijateljstvu i dozvoljenom odmoru.",
        "page": 48,
        "section": "Davudovi mudri savjeti",
        "coverage": [
          "četiri časa"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q010"
      },
      {
        "q": "Koja primjena savjeta o četiri časa je najpotpunija?",
        "opts": [
          "Posvetiti sve vrijeme druženju i zbog toga zanemariti ostale obaveze",
          "Odbaciti svaki odmor jer savjet priznaje samo rad i ibadet",
          "Samoprocjenu zamijeniti isključivo procjenjivanjem tuđih grešaka",
          "Planirati ibadet, preispitivanje postupaka, vrijeme s iskrenim prijateljima i dozvoljen odmor"
        ],
        "ex": "Četiri časa se dopunjuju; uživanje u dozvoljenom ne briše odgovornost za ostale dijelove života.",
        "page": 48,
        "section": "Davudovi mudri savjeti · primjena",
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q011"
      },
      {
        "q": "Kako razumjeti savjet da ne činimo nasamo ono što ne volimo da se o nama priča pred svijetom?",
        "opts": [
          "Važno je kontrolirati samo tuđe riječi, a ne vlastita djela",
          "Svaku kritiku treba odbaciti bez razmišljanja o svom ponašanju",
          "Čuvati dosljednost postupanja i kada nas drugi ne vide",
          "Loš postupak je prihvatljiv ako sigurno ostane tajna"
        ],
        "ex": "Savjet poziva na odgovornost u privatnom i javnom ponašanju.",
        "page": 48,
        "section": "Davudovi mudri savjeti",
        "coverage": [
          "privatno i javno ponašanje"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q012"
      },
      {
        "q": "Šta označava riječ „kitabi” u rubrici „Proširi znanje” i koji niz sadrži četiri navedene knjige?",
        "opts": [
          "Četiri savjeta: Tevrat, Zebur, Tora i Talmud",
          "Objavljene knjige: Tevrat, Zebur, Indžil i Kur’an",
          "Zbirke tumačenja: Tevrat, Talmud, Indžil i Kur’an",
          "Nazive naroda: Benu Israil, Zebur, Indžil i Kur’an"
        ],
        "ex": "Vjerovanje da je Allah Svojim poslanicima objavljivao knjige jedan je od temelja vjerovanja muslimana.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "kitabi"
        ],
        "coverage": [
          "četiri knjige"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q013"
      },
      {
        "q": "Šta je Allah, prema rubrici „Proširi znanje”, objavljivao osim kitaba?",
        "opts": [
          "Suhufe",
          "Talmud",
          "Knjige dnevnika",
          "Tumačenja Starog zavjeta koja su sastavljali ljudi"
        ],
        "ex": "Uz kitabe tekst izričito spominje suhufe. Na ovim stranicama ne daje njihovu zasebnu definiciju.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "suhufi"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q014"
      },
      {
        "q": "Koga Kur’an, prema objašnjenju u lekciji, naziva Ehlu-l-kitab?",
        "opts": [
          "Isključivo izrađivače pancira",
          "Samo prenosioce mudrih savjeta",
          "Sudije koje ne saslušaju obje strane",
          "Sljedbenike spomenutih objava"
        ],
        "ex": "Značenje je preuzeto iz rečenice „Sljedbenike ovih objava Kur’an naziva Ehlu-l-kitab.”",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "Ehlu-l-kitab"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q015"
      },
      {
        "q": "Koja veza između poslanika, objave, naroda i vjere odgovara lekciji?",
        "opts": [
          "Musa — Zebur — Jevreji (Benu Israil) — judaizam",
          "Musa — Tevrat — narod Medjena — judaizam",
          "Musa — Tevrat — Jevreji (Benu Israil) — judaizam",
          "Davud — Tevrat — Jevreji (Benu Israil) — judaizam"
        ],
        "ex": "Musau je objavljen Tevrat; lekcija njegov narod naziva Jevrejima odnosno Benu Israilom, a njihovu vjeru judaizmom.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "Tevrat",
          "Benu Israil",
          "judaizam"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q016"
      },
      {
        "q": "Kako lekcija opisuje judaističko vjerovanje i odnos prema Božijem imenu?",
        "opts": [
          "Vjera bez objavljenog zakona; svetost imena nije spomenuta",
          "Vjera u jednog Boga; ime Jahve ili Jehova navodi se uz zabranu izgovaranja zbog svetosti",
          "Vjera u više bogova; izgovaranje svih imena uslov je svake presude",
          "Vjera u jednog Boga; ime se ne izgovara zato što je jezik potpuno zaboravljen"
        ],
        "ex": "Pitanje prati način na koji udžbenik prikazuje judaizam i poštovanje svetosti Božijeg imena.",
        "page": 49,
        "section": "Proširi znanje",
        "coverage": [
          "monoteizam i Božije ime"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q017"
      },
      {
        "q": "Koji opis Starog zavjeta odgovara prikazu jevrejske tradicije na stranici 49?",
        "opts": [
          "24 knjige; hebrejski i djelimično aramejski; u njemu se nalazi božanski zakon",
          "24 knjige; arapski i djelimično hebrejski; sadrži samo životopise vladara",
          "Pet knjiga ukupno; samo aramejski; nema pravnih propisa",
          "70 knjiga; samo hebrejski; nema veze s jevrejskim vjerskim životom"
        ],
        "ex": "Broj 24 odnosi se na prikaz u ovom odlomku o jevrejskoj tradiciji. Tekst poslušnost božanskom zakonu povezuje s jevrejskom religioznošću; navodi historiju, društvene i idejne borbe te vjerske i pravne propise.",
        "page": 49,
        "section": "Proširi znanje",
        "coverage": [
          "Stari zavjet",
          "24 knjige",
          "hebrejski i aramejski",
          "božanski zakon"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q018"
      },
      {
        "q": "Šta je Tora odnosno Petoknjižje prema popisu u lekciji?",
        "opts": [
          "Spisi: Psalmi, Knjiga o Jobu, Knjiga o Ruti, Pjesma nad pjesmama i Plač Jeremijin",
          "Proroci: Prvi proroci, Posljednji proroci i tri knjige tumačenja",
          "Talmud: pet tumačenja Davudovih savjeta",
          "Zakon: Knjiga nastanka, Knjiga izlaska, Levitski zakonik, Knjiga brojeva i Ponovljeni zakon"
        ],
        "ex": "Tora je u popisu označena kao Zakon, odnosno pet knjiga Mojsijevih. Sve navedene knjige treba razlikovati od Proroka i Spisa.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "Tora",
          "Petoknjižje"
        ],
        "coverage": [
          "pet knjiga Mojsijevih"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q019"
      },
      {
        "q": "Na koje dvije skupine odlomak dijeli Proroke?",
        "opts": [
          "Psalmi i Talmud",
          "Kitabi i suhufi",
          "Prvi proroci i Posljednji proroci",
          "Zakon i Petoknjižje"
        ],
        "ex": "Tri glavna dijela u popisu su Zakon (Tora), Proroci i Spisi. Unutar Proroka navedene su ove dvije skupine.",
        "page": 49,
        "section": "Proširi znanje",
        "coverage": [
          "Proroci",
          "tri dijela"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q020"
      },
      {
        "q": "Koji niz naslova lekcija svrstava među Spise?",
        "opts": [
          "Tevrat, Indžil i Kur’an",
          "Psalmi, Knjiga o Jobu i Priče Solomonove",
          "Knjiga nastanka, Knjiga izlaska i Knjiga brojeva",
          "Levitski zakonik, Ponovljeni zakon i Knjiga nastanka"
        ],
        "ex": "Psalmi, Job i Priče Solomonove nalaze se u popisu Spisa, a pet knjiga Mojsijevih pod Zakonom.",
        "page": 49,
        "section": "Proširi znanje",
        "coverage": [
          "Spisi: Psalmi, Job, Solomon"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q021"
      },
      {
        "q": "Gdje su u popisu svrstane Prva i druga knjiga dnevnika, Jezdrijina i Nemijina knjiga, Knjiga o Ruti, Pjesma nad pjesmama, Knjiga propovjednika, Plač Jeremijin i Knjiga proroka Danila?",
        "opts": [
          "Među Spise",
          "U Petoknjižje",
          "Isključivo među Prve proroke",
          "U popis četiri kitaba"
        ],
        "ex": "Sve ove naslove udžbenik navodi pod Spisima. Njihovo prepoznavanje dopunjuje prethodno pitanje o Psalmima, Jobu i Pričama Solomonovim.",
        "page": 49,
        "section": "Proširi znanje",
        "coverage": [
          "Spisi: preostali naslovi"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q022"
      },
      {
        "q": "Šta je Talmud prema lekciji?",
        "opts": [
          "Objava data Davudu koja se naziva i Psalmi",
          "Drugi naziv isključivo za pet knjiga Mojsijevih",
          "Zbirka samo historijskih podataka bez važnosti za vjerski život",
          "Jevrejska zbirka tumačenja Starog zavjeta, obrednih pravila, pravnih propisa, priča i izreka"
        ],
        "ex": "Tekst posebno ističe važnost Talmuda za vjerski život Jevreja. Ne treba ga zamijeniti s Torom ili Zeburom.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "Talmud"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q023"
      },
      {
        "q": "Koji niz ispravno opisuje Zebur u rubrici „Proširi znanje”?",
        "opts": [
          "Objavljen Davudu; Evanđelje; zbirka samo obrednih tumačenja",
          "Objavljen Musau; Psalmi; nije povezan sa Starim zavjetom",
          "Objavljen Davudu; Psalmi; danas sastavni dio Starog zavjeta",
          "Objavljen Musau; Petoknjižje; danas isto što i Talmud"
        ],
        "ex": "Lekcija Davuda opisuje kao poslanog Izraelićanina kojem je Allah objavio Zebur, uz naziv Psalmi.",
        "page": 49,
        "section": "Proširi znanje",
        "vocabulary": [
          "Zebur",
          "Psalmi"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q024"
      },
      {
        "q": "Kako „Pamti i primjenjuj” povezuje pravdu, slobodnu volju i Allahovo prosuđivanje?",
        "opts": [
          "Pravednost se traži samo od vladara, dok ostali mogu slijediti pritisak sredine",
          "Pravda prožima život i Božanski zakon; čovjek treba slobodnu volju koristiti pravedno, a Allah prosuđuje prema pravičnosti",
          "Pravda je samo lični osjećaj koji nema veze s postupcima prema drugima",
          "Slobodna volja znači da pravednost nije čovjekova odgovornost"
        ],
        "ex": "Tekst pravdu stavlja uz mir, ljubav i samilost te navodi da Allah na tri mjesta u Kur’anu ističe da voli pravdu.",
        "page": 49,
        "section": "Pamti i primjenjuj",
        "coverage": [
          "pravda i slobodna volja"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q025"
      },
      {
        "q": "Šta je središnja poruka navoda „Carstvo može preživjeti u nevjerovanju, ali ne može preživjeti u nepravdi i nepravednosti”?",
        "opts": [
          "Nepravda razara opstanak zajednice i vlasti",
          "Vlast može opstati bez ikakve odgovornosti prema ljudima",
          "Pravednost vrijedi samo ako je većina odobrava",
          "Materijalna snaga automatski uklanja posljedice nepravde"
        ],
        "ex": "Navod iz udžbenika naglašava vrijednost pravde za opstanak zajednice.",
        "page": 49,
        "section": "Pamti i primjenjuj · navod o pravdi",
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q026"
      },
      {
        "q": "Koja primjena obuhvata prve tri stavke samostalnosti iz „Pamti i primjenjuj”?",
        "opts": [
          "Preuzimam prvu informaciju, a odluku prepuštam najglasnijem sagovorniku",
          "Provjeravam samo podatke koji potvrđuju moj stav i odbacujem svako drugo mišljenje",
          "Samostalnost znači da tuđe informacije i stavove uopće ne trebam razmotriti",
          "Donosim odluku nakon procjene informacija iz različitih izvora i procjene tuđih stavova i mišljenja"
        ],
        "ex": "Samostalnost uključuje donošenje odluka, procjenu informacija iz više izvora i procjenu stavova drugih; ne znači odbijanje da ih saslušamo.",
        "page": 49,
        "section": "Pamti i primjenjuj · sedam stavki",
        "coverage": [
          "donošenje odluka",
          "procjena informacija",
          "procjena tuđih stavova"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q027"
      },
      {
        "q": "Koji postupak spaja razborito rasuđivanje i traganje za argumentima?",
        "opts": [
          "Ponoviti tvrdnju više puta umjesto da se provjere razlozi",
          "Smatrati da jača emocija uvijek znači i jači argument",
          "Uporediti dostupne činjenice i obrazložiti zašto one podržavaju zaključak",
          "Izabrati zaključak koji najbrže završava razgovor, bez objašnjenja"
        ],
        "ex": "Četvrta i peta stavka traže razborito rasuđivanje i traganje za argumentima prosuđivanja.",
        "page": 49,
        "section": "Pamti i primjenjuj · sedam stavki",
        "coverage": [
          "razborito rasuđivanje",
          "traganje za argumentima"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q028"
      },
      {
        "q": "Svi u društvu osuđuju učenika kojeg još niko nije saslušao. Koja stavka iz lekcije ti posebno pomaže?",
        "opts": [
          "Zadržavanje prvog utiska bez obzira na nove činjenice",
          "Odupiranje pritisku sredine u prosuđivanju",
          "Podržavanje većine da bismo sačuvali pripadnost društvu",
          "Donošenje mišljenja samo prema broju onih koji ga zastupaju"
        ],
        "ex": "Treba se oduprijeti pritisku sredine i omogućiti da se čuju relevantne strane i razlozi.",
        "page": 49,
        "section": "Pamti i primjenjuj · sedam stavki",
        "coverage": [
          "otpor pritisku sredine"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q029"
      },
      {
        "q": "Šta u praktičnom rješavanju spora znači „otkrivanje najboljih puteva u rješavanju problema”?",
        "opts": [
          "Razmotriti više mogućnosti i izabrati pravedno rješenje potkrijepljeno razlozima",
          "Izabrati samo ono rješenje koje najviše odgovara našem prijatelju",
          "Odbiti sve nove prijedloge jer je prvi uvijek najbolji",
          "Zaobići problem bez saslušavanja i smatrati ga riješenim"
        ],
        "ex": "Sedma stavka usmjerava samostalno prosuđivanje prema pronalaženju dobrog rješenja.",
        "page": 49,
        "section": "Pamti i primjenjuj · sedam stavki",
        "coverage": [
          "najbolji putevi rješavanja problema"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q030"
      },
      {
        "q": "Koji odgovor potpuno navodi prema kome i čime završetak rubrike traži da pokazujemo pravednost?",
        "opts": [
          "Samo prema porodici i prijateljima; isključivo riječima",
          "Samo prema ljudima koji se slažu s nama; samo javnim nastupom",
          "Prema drugima, ali ne i prema sebi; samo osjećajem bez djela",
          "Prema Bogu, ljudima, sebi, porodici i svim Božijim stvorenjima; jezikom, srcem i djelima"
        ],
        "ex": "Poziv obuhvata sve navedene odnose i tri načina iskazivanja pravednosti, uz poruku o Božijoj pomoći.",
        "page": 49,
        "section": "Pamti i primjenjuj",
        "coverage": [
          "prema kome pravda",
          "jezik srce djela"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q031"
      },
      {
        "q": "Koji način iznošenja vlastite odbrane najbolje odgovara pitanjima za razgovor na stranici 50?",
        "opts": [
          "Prešutjeti dio događaja koji nam ne ide u prilog i odmah optužiti drugoga",
          "Smatrati da priznanje greške ukida svaku mogućnost da objasnimo svoj postupak",
          "Opisati činjenice, razlikovati ih od osjećaja, omogućiti drugoj strani odgovor i priznati vlastitu grešku",
          "Emocijama zamijeniti sve činjenice i ne dopustiti nikakvo dodatno pitanje"
        ],
        "ex": "Razgovor povezuje objektivnost, mogućnost odbrane i kajanje. Lični osjećaji se mogu izraziti, ali ne zamjenjuju činjenice.",
        "page": 50,
        "section": "Pitanja za razgovor",
        "coverage": [
          "objektivnost",
          "odbrana",
          "kajanje"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q032"
      },
      {
        "q": "Koje dvije tvrdnje iz tabele posebno ukazuju na potrebu preispitivanja nepristrasnosti?",
        "opts": [
          "Razgovaram o rezultatima; prepoznajem mogućnost vlastite greške",
          "Uvijek sam na strani prijatelja, čak i kada griješe; smatram da sam uvijek u pravu",
          "Saslušam objašnjenje prije prosuđivanja; spreman sam razmotriti nove razloge",
          "Tražim argumente; dopuštam da druga strana objasni događaj"
        ],
        "ex": "Vjernost prijatelju ne traži podršku nepravdi, a uvjerenje da smo uvijek u pravu zatvara prostor za ispravku.",
        "page": 50,
        "section": "Uradi, pokaži · tabela samoprocjene",
        "coverage": [
          "tabela: prijatelji",
          "tabela: uvijek u pravu"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q033"
      },
      {
        "q": "Kako mudro pristupiti preostalim tvrdnjama o saslušavanju, iznošenju mišljenja i prihvatanju savjeta?",
        "opts": [
          "Saslušati objašnjenje, procijeniti kada je mišljenje korisno iznijeti i razmotriti dobar savjet i kada ga nismo tražili",
          "Presuditi prije objašnjenja, uvijek prvi iznijeti mišljenje i odbiti svaki neželjeni savjet",
          "Čuti objašnjenje samo ako dolazi od prijatelja i savjete procjenjivati isključivo prema tome jesmo li ih tražili",
          "Nikada ne iznositi mišljenje i nikada ne mijenjati početni stav"
        ],
        "ex": "Ovo je primjena pouke o mudrom prosuđivanju. Tabela služi razmišljanju o vlastitim navikama, a ne mehaničkom označavanju svih tvrdnji sa „Da”.",
        "page": 50,
        "section": "Uradi, pokaži · tabela samoprocjene",
        "coverage": [
          "tabela: objašnjenje",
          "tabela: mišljenje",
          "tabela: savjeti"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q034"
      },
      {
        "q": "Kako se ispunjava tabela sposobnosti prosuđivanja i šta slijedi nakon toga?",
        "opts": [
          "Uz svaku tvrdnju obavezno označiti Da jer se tako dobija najveći broj bodova",
          "Odgovore prepisati od drugara i zadržati ih bez razgovora",
          "Odabrati samo tačne historijske datume, pa ih povezati s nazivima knjiga",
          "Iskreno odabrati Da, Ne ili Ponekad, pa o rezultatima razgovarati s drugarima, nastavnikom ili roditeljima"
        ],
        "ex": "Lična samoprocjena nema jedinstven ključ tačnih odgovora. Kviz provjerava razumijevanje upute i smisla tabele.",
        "page": 50,
        "section": "Uradi, pokaži · tabela samoprocjene",
        "coverage": [
          "Da Ne Ponekad",
          "razgovor o rezultatima"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q035"
      },
      {
        "q": "Koje kur’anske ajete zadaća traži da pročitaš radi izdvajanja pouka iz kazivanja o Davudu?",
        "opts": [
          "Sura El-Bekare, 21–25. ajet",
          "Sura Jusuf, 47–50. ajet",
          "Sura Sad, 21–25. ajet",
          "Sura Sad, 1–5. ajet"
        ],
        "ex": "Zadaća izričito upućuje na suru Sad, 21–25. Pored čitanja kazivanja, nudi i kreativni zadatak da se mudrost predstavi bojom.",
        "page": 50,
        "section": "Izaberi zadaću",
        "coverage": [
          "Sad 21–25",
          "mudrost bojom"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q036"
      },
      {
        "q": "Čemu služi zadatak da Crvenkapicu ispričaš iz perspektive vuka?",
        "opts": [
          "Odbacivanju prve strane bez slušanja njenih razloga",
          "Vježbanju sagledavanja događaja iz druge perspektive, bez automatskog opravdavanja lošeg postupka",
          "Dokazivanju da je svaka druga verzija priče nužno potpuno tačna",
          "Prihvatanju tvrdnje da odgovornost nestaje čim postoji objašnjenje"
        ],
        "ex": "Zadatak podsjeća da i druga strana ima svoju priču. Saslušavanje i provjera nisu isto što i opravdavanje nepravde.",
        "page": 50,
        "section": "Izaberi zadaću",
        "coverage": [
          "druga perspektiva"
        ],
        "correct": 1,
        "afterIntro": true,
        "id": "lekcija-012-q037"
      },
      {
        "q": "Kako prema zadaći pomoći posvađanim prijateljima?",
        "opts": [
          "Organizirati otvoren razgovor u kojem svako iznese svoje viđenje i sasluša drugoga, pa mudro prosuditi",
          "Saslušati samo bližeg prijatelja i njegov iskaz proglasiti konačnim",
          "Dati više vremena glasnijem jer je njegova verzija uvjerljivija",
          "Prije razgovora objaviti ko je kriv kako bi se spor što prije završio"
        ],
        "ex": "Zadaća traži uslove u kojima obje strane mogu govoriti i slušati. To neposredno primjenjuje pouku iz kazivanja.",
        "page": 50,
        "section": "Izaberi zadaću",
        "coverage": [
          "razgovor obje strane"
        ],
        "correct": 0,
        "afterIntro": true,
        "id": "lekcija-012-q038"
      },
      {
        "q": "Na koga se odnosi poziv „Pomozite svoga brata” u završnom hadisu?",
        "opts": [
          "Samo na onoga ko je jači u raspravi",
          "Samo na onoga ko nikada nije pogriješio",
          "Isključivo na onoga čije mišljenje dijelimo",
          "I na onoga kome je učinjena nepravda i na onoga koji je nepravedan"
        ],
        "ex": "Hadis obuhvata oba slučaja, ali se način pomoći razlikuje. Pomoć nepravednom ne znači podršku njegovoj nepravdi.",
        "page": 50,
        "section": "Lijepo je znati i ovo · hadis",
        "coverage": [
          "pomoć objema stranama"
        ],
        "correct": 3,
        "afterIntro": true,
        "id": "lekcija-012-q039"
      },
      {
        "q": "Prijatelj namjerava nekome učiniti nepravdu. Koji postupak slijedi završni odgovor Poslanika?",
        "opts": [
          "Opravdati njegov postupak samo zato što ga poznajemo",
          "Pomoći mu da prikrije posljedice bez promjene ponašanja",
          "Spriječiti ga u nepravdi, jer je upravo to pomoć njemu",
          "Podržati ga bez obzira na postupak da bismo pokazali prijateljstvo"
        ],
        "ex": "Završne riječi glase: „Spriječi ga u tome, to mu je zaista pomoć.” To povezuje prijateljstvo s odgovornošću i pravdom.",
        "page": 50,
        "section": "Lijepo je znati i ovo · hadis",
        "coverage": [
          "sprječavanje nepravde"
        ],
        "correct": 2,
        "afterIntro": true,
        "id": "lekcija-012-q040"
      }
    ],
    "exercises": [
      {
        "title": "Prosuditi, a ne osuditi",
        "kind": "Pouka iz udžbenika",
        "source": "Zaključak kazivanja · str. 48",
        "parts": [
          "Problem",
          "treba",
          "sagledati",
          "iz",
          "raznih",
          "uglova,",
          "mudro",
          "prosuditi,",
          "a",
          "ne",
          "osuditi!"
        ],
        "clozeWords": [
          "prosuditi",
          "osuditi"
        ],
        "id": "lekcija-012-s001",
        "clozeId": "lekcija-012-d001"
      },
      {
        "title": "Svijest o vremenu, jezik i rad na sebi",
        "kind": "Davudov savjet",
        "source": "Davudovi, a.s., mudri savjeti · str. 48",
        "parts": [
          "Pametnom",
          "je",
          "dužnost",
          "da",
          "bude",
          "svjestan",
          "vremena",
          "u",
          "kojem",
          "živi,",
          "da",
          "čuva",
          "jezik",
          "i",
          "da",
          "se",
          "uhvati",
          "u",
          "koštac",
          "sam",
          "sa",
          "sobom!"
        ],
        "clozeWords": [
          "svjestan",
          "vremena",
          "čuva",
          "jezik",
          "koštac"
        ],
        "id": "lekcija-012-s002",
        "clozeId": "lekcija-012-d002"
      },
      {
        "title": "Četiri časa mudrog čovjeka",
        "kind": "Davudov savjet",
        "source": "Davudovi, a.s., mudri savjeti · str. 48",
        "parts": [
          "Pametan",
          "ne",
          "smije",
          "zanemariti",
          "četiri",
          "momenta:",
          "čas",
          "u",
          "kome",
          "se",
          "obraća",
          "svom",
          "Gospodaru,",
          "čas",
          "u",
          "kome",
          "se",
          "obračunava",
          "sam",
          "sa",
          "sobom,",
          "čas",
          "koji",
          "posvećuje",
          "iskrenim",
          "prijateljima",
          "i",
          "čas",
          "u",
          "kome",
          "će",
          "dati",
          "oduška",
          "svojoj",
          "duši",
          "uživajući",
          "u",
          "ljepoti",
          "dozvoljenog."
        ],
        "clozeWords": [
          "četiri",
          "Gospodaru",
          "obračunava",
          "iskrenim",
          "prijateljima",
          "oduška",
          "duši",
          "ljepoti",
          "dozvoljenog"
        ],
        "id": "lekcija-012-s003",
        "clozeId": "lekcija-012-d003"
      },
      {
        "title": "Dosljednost nasamo i pred ljudima",
        "kind": "Davudov savjet",
        "source": "Davudovi, a.s., mudri savjeti · str. 48",
        "parts": [
          "Pogledaj",
          "šta",
          "ne",
          "voliš",
          "od",
          "onog",
          "što",
          "se",
          "o",
          "tebi",
          "priča",
          "pred",
          "svijetom",
          "pa",
          "to",
          "nemoj",
          "raditi",
          "kad",
          "si",
          "sam!"
        ],
        "clozeWords": [
          "voliš",
          "priča",
          "svijetom",
          "raditi"
        ],
        "id": "lekcija-012-s004",
        "clozeId": "lekcija-012-d004"
      },
      {
        "title": "Davudovi mudri savjeti – cijeli tekst",
        "kind": "Davudovi savjeti · cijeli tekst",
        "source": "Sva tri savjeta redom · str. 48",
        "parts": [
          "Pametnom",
          "je",
          "dužnost",
          "da",
          "bude",
          "svjestan",
          "vremena",
          "u",
          "kojem",
          "živi,",
          "da",
          "čuva",
          "jezik",
          "i",
          "da",
          "se",
          "uhvati",
          "u",
          "koštac",
          "sam",
          "sa",
          "sobom!",
          "Pametan",
          "ne",
          "smije",
          "zanemariti",
          "četiri",
          "momenta:",
          "čas",
          "u",
          "kome",
          "se",
          "obraća",
          "svom",
          "Gospodaru,",
          "čas",
          "u",
          "kome",
          "se",
          "obračunava",
          "sam",
          "sa",
          "sobom,",
          "čas",
          "koji",
          "posvećuje",
          "iskrenim",
          "prijateljima",
          "i",
          "čas",
          "u",
          "kome",
          "će",
          "dati",
          "oduška",
          "svojoj",
          "duši",
          "uživajući",
          "u",
          "ljepoti",
          "dozvoljenog.",
          "Pogledaj",
          "šta",
          "ne",
          "voliš",
          "od",
          "onog",
          "što",
          "se",
          "o",
          "tebi",
          "priča",
          "pred",
          "svijetom",
          "pa",
          "to",
          "nemoj",
          "raditi",
          "kad",
          "si",
          "sam!"
        ],
        "clozeWords": [
          "svjestan",
          "vremena",
          "jezik",
          "koštac",
          "četiri",
          "Gospodaru",
          "obračunava",
          "iskrenim",
          "prijateljima",
          "oduška",
          "duši",
          "ljepoti",
          "dozvoljenog",
          "svijetom",
          "raditi"
        ],
        "id": "lekcija-012-s005",
        "clozeId": "lekcija-012-d005"
      },
      {
        "title": "Carstvo i pravednost",
        "kind": "Navod o pravdi",
        "source": "Navod iz rubrike „Pamti i primjenjuj” · str. 49",
        "parts": [
          "Carstvo",
          "može",
          "preživjeti",
          "u",
          "nevjerovanju,",
          "ali",
          "ne",
          "može",
          "preživjeti",
          "u",
          "nepravdi",
          "i",
          "nepravednosti."
        ],
        "clozeWords": [
          "Carstvo",
          "nevjerovanju",
          "nepravdi",
          "nepravednosti"
        ],
        "id": "lekcija-012-s006",
        "clozeId": "lekcija-012-d006"
      },
      {
        "title": "Sedam područja samostalnog prosuđivanja",
        "kind": "Pouka · popis",
        "source": "„Pamti i primjenjuj” · str. 49 · stavke povezane tačkom-zarezom",
        "parts": [
          "Čovjek",
          "treba",
          "biti",
          "samostalan",
          "u:",
          "donošenju",
          "odluka;",
          "procjenjivanju",
          "i",
          "ocjenjivanju",
          "informacija",
          "koje",
          "stižu",
          "iz",
          "različitih",
          "izvora;",
          "procjenjivanju",
          "i",
          "ocjenjivanju",
          "stavova",
          "i",
          "mišljenja",
          "drugih;",
          "razboritom",
          "rasuđivanju",
          "i",
          "prosuđivanju;",
          "traganju",
          "za",
          "argumentima",
          "prosuđivanja;",
          "odupiranju",
          "pritisku",
          "sredine",
          "u",
          "prosuđivanju;",
          "otkrivanju",
          "najboljih",
          "puteva",
          "u",
          "rješavanju",
          "problema."
        ],
        "clozeWords": [
          "samostalan",
          "odluka",
          "informacija",
          "izvora",
          "stavova",
          "mišljenja",
          "razboritom",
          "rasuđivanju",
          "argumentima",
          "odupiranju",
          "pritisku",
          "sredine",
          "najboljih",
          "puteva",
          "problema"
        ],
        "id": "lekcija-012-s007",
        "clozeId": "lekcija-012-d007"
      },
      {
        "title": "Pravednost prema svima",
        "kind": "Pouka iz udžbenika",
        "source": "Završni poziv iz „Pamti i primjenjuj” · str. 49",
        "parts": [
          "Budite",
          "pravedni",
          "prema",
          "Bogu,",
          "ljudima,",
          "sebi,",
          "svojoj",
          "porodici",
          "i",
          "svim",
          "Božijim",
          "stvorenjima.",
          "Svoju",
          "pravednost",
          "iskazujte",
          "jezikom,",
          "srcem,",
          "djelima",
          "pa",
          "ćete",
          "biti",
          "počašćeni",
          "Božijom",
          "pomoći."
        ],
        "clozeWords": [
          "Bogu",
          "ljudima",
          "porodici",
          "stvorenjima",
          "jezikom",
          "srcem",
          "djelima"
        ],
        "id": "lekcija-012-s008",
        "clozeId": "lekcija-012-d008"
      },
      {
        "title": "Pomozite svoga brata",
        "kind": "Hadis · početni poziv",
        "source": "„Lijepo je znati i ovo” · str. 50",
        "parts": [
          "Pomozite",
          "svoga",
          "brata",
          "–",
          "bio",
          "on",
          "nepravedan",
          "ili",
          "je",
          "nepravda",
          "učinjena",
          "njemu."
        ],
        "clozeWords": [
          "nepravedan",
          "nepravda"
        ],
        "id": "lekcija-012-s009",
        "clozeId": "lekcija-012-d009"
      },
      {
        "title": "Spriječi ga u nepravdi",
        "kind": "Hadis · završni odgovor",
        "source": "„Lijepo je znati i ovo” · str. 50",
        "parts": [
          "Spriječi",
          "ga",
          "u",
          "tome,",
          "to",
          "mu",
          "je",
          "zaista",
          "pomoć."
        ],
        "clozeWords": [
          "Spriječi",
          "pomoć"
        ],
        "id": "lekcija-012-s010",
        "clozeId": "lekcija-012-d010"
      },
      {
        "title": "Pomoć bratu – cijeli razgovor",
        "kind": "Hadis · cijelo kazivanje",
        "source": "„Lijepo je znati i ovo” · str. 50 · uvod, pitanje ashaba i Poslanikov odgovor",
        "parts": [
          "Poslanik,",
          "a.s.,",
          "je",
          "jednom",
          "prilikom",
          "rekao",
          "ashabima:",
          "Pomozite",
          "svoga",
          "brata",
          "–",
          "bio",
          "on",
          "nepravedan",
          "ili",
          "je",
          "nepravda",
          "učinjena",
          "njemu.",
          "Jedan",
          "od",
          "ashaba",
          "je",
          "iznenađen",
          "rekao:",
          "„Božiji",
          "poslaniče,",
          "pomoći",
          "ću",
          "ga",
          "ako",
          "mu",
          "je",
          "učinjena",
          "nepravda,",
          "ali",
          "kako",
          "da",
          "mu",
          "pomognem",
          "kad",
          "je",
          "on",
          "sam",
          "nepravedan?”",
          "Poslanik",
          "mu",
          "odgovori:",
          "Spriječi",
          "ga",
          "u",
          "tome,",
          "to",
          "mu",
          "je",
          "zaista",
          "pomoć."
        ],
        "clozeWords": [
          "Pomozite",
          "brata",
          "nepravedan",
          "nepravda",
          "učinjena",
          "pomoći",
          "pomognem",
          "Spriječi",
          "pomoć",
          "iznenađen",
          "odgovori"
        ],
        "id": "lekcija-012-s011",
        "clozeId": "lekcija-012-d011"
      }
    ],
    "focus": "40 pitanja: 8 iz kazivanja i 32 iz nastavka. Među njima je 12 pitanja iz „Proširi znanje”. Obrađeni su Davudovi savjeti, sedam područja samostalnog prosuđivanja, tabela samoprocjene i završni hadis.",
    "notes": [
      [
        "Davud: mudrost, ibadet i rad · str. 47",
        "Davud, a.s., potomak je Ibrahima i živio je na području Jerusalema. Izraelićani su ga izabrali za vladara nakon pobjede nad Džalutom. Mudrost je primao putem objave, a sposobnost rasuđivanja pokazivao u presuđivanju sporova. Postio je svaki drugi dan, ibadetio posebno noću i činio dobro. Zebur je znao učiti na 70 načina. Lijepim glasom olakšavao je bol i brige. Izrađivao je pancire koji štite vojnike i živio od sopstvene zarade."
      ],
      [
        "Saslušaj obje strane · str. 47–48",
        "Dvojica parničara dolaze preskočivši zid hrama i traže nepristrasnu presudu. Prvi kaže da njegov brat ima 99 ovaca i da mu je uzeo njegovu jedinu. Davud iznosi mišljenje prije saslušavanja drugoga, zatim shvata da je iskušan, pada na sedždu i moli Allaha za oprost. Allah mu oprašta. Problem treba sagledati iz više uglova: mudro prosuditi, a ne osuditi."
      ],
      [
        "Tri mudra savjeta · str. 48",
        "Budi svjestan vremena, čuvaj jezik i radi na sebi. Odvoji vrijeme za obraćanje Gospodaru, obračun sa sobom, iskrene prijatelje i uživanje u dozvoljenom. Ono što ne voliš da se o tebi priča pred ljudima nemoj činiti ni nasamo."
      ],
      [
        "Proširi znanje: objave i judaizam · str. 49",
        "Kitabi su objavljene knjige; navedeni su Tevrat, Zebur, Indžil i Kur’an, a osim njih spominju se suhufi. Sljedbenike ovih objava tekst naziva Ehlu-l-kitab. Musau je objavljen Tevrat. Jevreji se nazivaju i Benu Israil, a njihova vjera judaizam. Odlomak opisuje vjerovanje u jednog Boga i neizgovaranje Božijeg imena zbog svetosti. Jevrejsku religioznost povezuje s poslušnošću božanskom zakonu."
      ],
      [
        "Stari zavjet i Talmud · str. 49",
        "U prikazu jevrejske tradicije udžbenik navodi 24 knjige, pisane na hebrejskom i djelimično aramejskom jeziku. Opisuje historiju, idejne i društvene borbe Jevreja te vjerske i pravne propise. Popis dijeli na Zakon (Toru), Proroke i Spise. Talmud je zbirka tumačenja Starog zavjeta, obrednih pravila, pravnih propisa, priča i izreka. Davudu je objavljen Zebur (Psalmi), koji tekst povezuje sa Starim zavjetom."
      ],
      [
        "Pravednost i samostalno prosuđivanje · str. 49",
        "Pravda prožima život i Božanski zakon. Čovjek ima slobodnu volju i odgovornost da postupa pravedno. Ne prihvataj mišljenje samo zbog većine ili prijateljstva: provjeri informacije i razloge. Pravednost prema Bogu, ljudima, sebi, porodici i svim Božijim stvorenjima pokazujemo jezikom, srcem i djelima."
      ],
      [
        "Odbrana, samoprocjena i zadaća · str. 50",
        "Odvoji činjenice od emocija, omogući odbranu i prepoznaj vlastitu grešku. Tabelu ispunjavaš iskreno odgovorima Da, Ne ili Ponekad i o njoj razgovaraš s drugarima, nastavnikom ili roditeljima. Pročitaj suru Sad, 21–25, i izdvoji pouke; predstavi mudrost bojom. Crvenkapicu ispričaj iz perspektive vuka kao vježbu drugog ugla gledanja. U razgovoru posvađanih prijatelja osiguraj da se obje strane saslušaju."
      ],
      [
        "Kako pomoći nepravednom · str. 50",
        "Hadis poziva da pomognemo bratu i kada trpi nepravdu i kada je nepravedan. Na pitanje kako pomoći nepravednom, Poslanik odgovara da ga treba spriječiti u tome. Podrška prijatelju podrazumijeva pomoć da ispravi loš postupak."
      ]
    ],
    "tables": [
      {
        "title": "Razlikuj knjige i nazive · str. 49",
        "headers": [
          "Pojam",
          "Značenje u lekciji"
        ],
        "rows": [
          [
            "Kitabi",
            "Objavljene knjige; ovdje su navedeni Tevrat, Zebur, Indžil i Kur’an."
          ],
          [
            "Suhufi",
            "Spominju se kao objava pored kitaba; zasebna definicija nije data na ovim stranicama."
          ],
          [
            "Ehlu-l-kitab",
            "Sljedbenici spomenutih objava."
          ],
          [
            "Tevrat",
            "Objavljen Musau, a.s."
          ],
          [
            "Benu Israil / judaizam",
            "Naziv za Jevreje / naziv njihove vjere."
          ],
          [
            "Zakon, Tora, Petoknjižje",
            "Knjiga nastanka, Knjiga izlaska, Levitski zakonik, Knjiga brojeva i Ponovljeni zakon."
          ],
          [
            "Proroci",
            "Prvi proroci i Posljednji proroci."
          ],
          [
            "Spisi",
            "Psalmi, Knjiga o Jobu, Priče Solomonove, Prva i druga knjiga dnevnika, Jezdrijina i Nemijina knjiga, Knjiga o Ruti, Pjesma nad pjesmama, Knjiga propovjednika, Plač Jeremijin, Knjiga proroka Danila."
          ],
          [
            "Talmud",
            "Zbirka tumačenja Starog zavjeta, obrednih pravila, pravnih propisa, priča i izreka."
          ],
          [
            "Zebur / Psalmi",
            "Objava Davudu, a.s.; u tekstu se povezuje sa Starim zavjetom."
          ]
        ],
        "note": "Nazivi i podjela prate udžbenik. Broj od 24 knjige naveden je u njegovom prikazu jevrejske tradicije."
      },
      {
        "title": "Sedam područja samostalnosti · str. 49",
        "headers": [
          "Područje",
          "Kako ga vježbati"
        ],
        "rows": [
          [
            "donošenju odluka",
            "Preuzmi odgovornost za odluku nakon razmatranja razloga."
          ],
          [
            "procjenjivanju i ocjenjivanju informacija koje stižu iz različitih izvora",
            "Provjeri više izvora i njihovu pouzdanost."
          ],
          [
            "procjenjivanju i ocjenjivanju stavova i mišljenja drugih",
            "Saslušaj tuđe mišljenje i procijeni njegove razloge."
          ],
          [
            "razboritom rasuđivanju i prosuđivanju",
            "Odvoji činjenice od pretpostavki i emocija."
          ],
          [
            "traganju za argumentima prosuđivanja",
            "Traži i objasni dokaze za zaključak."
          ],
          [
            "odupiranju pritisku sredine u prosuđivanju",
            "Ne presuđuj samo prema mišljenju većine."
          ],
          [
            "otkrivanju najboljih puteva u rješavanju problema",
            "Uporedi moguća rješenja i traži pravedan put."
          ]
        ],
        "note": "Lijeva kolona slijedi svih sedam stavki iz lekcije; desna daje primjere njihove primjene."
      },
      {
        "title": "Razumij tabelu samoprocjene · str. 50",
        "headers": [
          "Tvrdnja iz tabele",
          "Smjernica za razmišljanje"
        ],
        "rows": [
          [
            "Prosuđujem postupke drugih tek kada mi ih objasne",
            "Saslušavanje prije zaključka; pitaj jesu li obje strane dobile priliku."
          ],
          [
            "Uvijek sam na strani svojih prijatelja, čak i kada griješe",
            "Preispitaj pristrasnost; prijatelju pomažemo i sprečavanjem nepravde."
          ],
          [
            "Podijelim mišljenje s drugima kad god mi se pruži prilika",
            "Razmotri svrhu, trenutak i utemeljenost onoga što govoriš."
          ],
          [
            "Smatram da sam uvijek u pravu",
            "Ostavi prostor za nove činjenice i ispravku vlastite greške."
          ],
          [
            "Uvažavam savjete koje zatražim, ostali me ne interesiraju",
            "Procijeni sadržaj savjeta, a ne samo jesi li ga tražio."
          ]
        ],
        "note": "U udžbeniku se uz svaku tvrdnju bira Da, Ne ili Ponekad. Lične odgovore ne ocjenjujemo bodovima; ove smjernice pomažu razgovoru o njima."
      }
    ],
    "competencies": [],
    "vocabulary": [
      "kitabi",
      "suhufi",
      "Ehlu-l-kitab",
      "Tevrat",
      "Benu Israil",
      "judaizam",
      "Tora",
      "Petoknjižje",
      "Talmud",
      "Zebur",
      "Psalmi"
    ],
    "note": "Savjeti i pouke jasno su odvojeni od završnog hadisa, koji se vježba u dva dijela i kao cijelo kazivanje. Sura Sad, 21–25, navedena je kao zadaća za čitanje; njen prijevod nije ispisan na ovim stranicama i nije dodan kao citat. Popis sedam područja povezan je tačkom-zarezom uz očuvanje riječi. Dopunjavanje koristi sadržajne riječi, a svaka pogrešna riječ može se posebno ispraviti.",
    "id": "lekcija-012"
  },
  {
    "id": "blagodati-bozije",
    "title": "Blagodati Božije nas približavaju Bogu",
    "pages": "51–54",
    "questions": [
      {
        "q": "Koga je Sulejman, a.s., naslijedio i koju blagodat posebno spominje u ajetu En-Neml, 16?",
        "opts": [
          "Musaa, a.s., i razumijevanje ptičijih glasova.",
          "Davuda, a.s., i dar izrade pancira.",
          "Davuda, a.s., i razumijevanje ptičijih glasova.",
          "Ibrahima, a.s., i gradnju Kabe."
        ],
        "correct": 2,
        "ex": "Sulejman se obraća ljudima i razumijevanje ptica prepoznaje kao dar.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q001"
      },
      {
        "q": "Koje dvije molbe sadrži Sulejmanova dova u ajetu Sad, 35?",
        "opts": [
          "Da bude uveden među dobre robove i da mu se vrati prijesto.",
          "Da mu Allah oprosti i podari mu vlast kakvu poslije njega niko neće imati.",
          "Da može razumjeti mrava i da mu roditelji dobiju vlast.",
          "Da ovlada Sabom i da mu kraljica pošalje dar."
        ],
        "correct": 1,
        "ex": "Dova počinje molbom za oprost, a završava priznanjem da Allah bogato daruje.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q002"
      },
      {
        "q": "Kako udžbenik opisuje putovanje pomoću vjetra?",
        "opts": [
          "Ujutro je prelazio udaljenost od mjesec dana, a navečer istu udaljenost u povratku.",
          "Za mjesec dana prelazio je udaljenost od jednog jutra.",
          "Za jutro i večer zajedno prelazio je samo polovinu te udaljenosti.",
          "Vjetar mu je služio za putovanje jedino pri povratku."
        ],
        "correct": 0,
        "ex": "Opis izdvaja posebno jutarnje putovanje i večernji povratak.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q003"
      },
      {
        "q": "Koji niz pripada opisu Sulejmanove vlasti?",
        "opts": [
          "Izvor zlata, izrada pancira i gradnja broda.",
          "Rastopljeni bakar, pisanje Zebura i izrada pancira.",
          "Gradnja broda, velike zdjele i oslobođenje iz ropstva.",
          "Izvor rastopljenog bakra, građevine koje su za njega pravili džinni i razumijevanje životinja."
        ],
        "correct": 3,
        "ex": "Među izrađenim predmetima udžbenik spominje zdjele velike kao čatrnje i nepokretne kotlove.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q004"
      },
      {
        "q": "Šta je pupavac doznao u Sabi?",
        "opts": [
          "Ženom iz Sabe vlada Ifrit i čuva joj prijesto.",
          "Saba nema vladara, a velikaši čekaju Sulejmanovu odluku.",
          "Zemljom vlada žena s veličanstvenim prijestoljem, a ona i njen narod klanjaju se Suncu.",
          "Narod je već prihvatio vjeru, ali mu nedostaje prijesto."
        ],
        "correct": 2,
        "ex": "Izvještaj pupavca govori i o vlasti kraljice i o vjerovanju njenog naroda.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q005"
      },
      {
        "q": "Kako je Sulejman odlučio provjeriti pupavčevu vijest?",
        "opts": [
          "Poslao ga je po prijesto prije nego dostavi pismo.",
          "Dao mu je pismo i uputio ga da se izmakne i posluša razgovor nakon predaje.",
          "Tražio je da se odmah vrati čim ispusti pismo.",
          "Uputio ga je da umjesto kraljice donese odluku pred velikašima."
        ],
        "correct": 1,
        "ex": "Njegove riječi „Vidjet ćemo” i zadatak s pismom povezuju vijest s provjerom.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q006"
      },
      {
        "q": "Zašto je Sulejman vratio skupocjene poklone koje su poslali iz Sabe?",
        "opts": [
          "Blagodati kojima ga je Allah obdario smatrao je većim od ponuđenog dara.",
          "Pupavac je donio dar pogrešnom vladaru.",
          "Darovi su bili namijenjeni samo njegovoj vojsci.",
          "Kraljica je već donijela svoj prijesto umjesto dara."
        ],
        "correct": 0,
        "ex": "Poklon je bio rezultat kraljičinog savjetovanja s velikašima.",
        "page": 51,
        "section": "Sulejman i njegovi darovi",
        "afterIntro": false,
        "id": "blagodati-bozije-q007"
      },
      {
        "q": "U čemu se razlikuju ponude Ifrita i onoga koji je imao znanje iz Knjige?",
        "opts": [
          "Ifrit obećava prije treptaja oka, a drugi prije ustajanja.",
          "Obojica traže da se prvo sačeka dolazak kraljice.",
          "Ifrit nudi prenijeti pismo, a drugi izgraditi dvoranu.",
          "Ifrit obećava donijeti prijesto prije nego Sulejman ustane, a drugi prije nego okom trepne."
        ],
        "correct": 3,
        "ex": "Ifrit je za sebe rekao da je snažan i pouzdan. Brža ponuda pripada onome koji je imao znanje iz Knjige.",
        "page": 52,
        "section": "Prijesto i susret s kraljicom",
        "afterIntro": true,
        "id": "blagodati-bozije-q008"
      },
      {
        "q": "Šta je Sulejman prepoznao kada je pred sobom ugledao prijesto?",
        "opts": [
          "Dokaz da mu drugi više nisu potrebni.",
          "Znak da kraljica više neće moći prepoznati prijesto.",
          "Gospodarovu blagodat i iskušenje hoće li Mu biti zahvalan.",
          "Nagradu koju je unaprijed odredio sam sebi."
        ],
        "correct": 2,
        "ex": "Ajet povezuje izvanredan događaj s pitanjem kako će se primalac dara ponijeti.",
        "page": 52,
        "section": "Prijesto i susret s kraljicom",
        "afterIntro": true,
        "id": "blagodati-bozije-q009"
      },
      {
        "q": "Zašto je promijenjen izgled prijestolja i šta je kraljica odgovorila?",
        "opts": [
          "Da bi se sakrilo od Ifrita. Rekla je da pripada pupavcu.",
          "Da bi se vidjelo hoće li ga prepoznati. Rekla je „Kao da je on.”",
          "Da bi odgovaralo dvorani. Rekla je da nikada nije vidjela prijesto.",
          "Da bi ga kraljica ponijela kao dar. Rekla je „To je drugi prijesto.”"
        ],
        "correct": 1,
        "ex": "Njen odgovor izražava prepoznavanje uz oprez zbog izmijenjenog izgleda.",
        "page": 52,
        "section": "Prijesto i susret s kraljicom",
        "afterIntro": true,
        "id": "blagodati-bozije-q010"
      },
      {
        "q": "Šta objašnjava kraljičin pokret pri ulasku u dvoranu?",
        "opts": [
          "Uglačani stakleni pod učinio joj se dubokom vodom pa je podigla haljinu.",
          "Pupavac ju je upozorio na vodu koja nadolazi.",
          "Voda je bila prekrila stepenice prijestolja.",
          "Ifrit joj je rekao da će iz izvora poteći bakar."
        ],
        "correct": 0,
        "ex": "Sulejman joj objašnjava od čega je pod. Isti prizor kasida priziva stihom o skutima haljine.",
        "page": 52,
        "section": "Prijesto i susret s kraljicom",
        "afterIntro": true,
        "id": "blagodati-bozije-q011"
      },
      {
        "q": "Šta kraljica priznaje na kraju odlomka En-Neml, 38–44?",
        "opts": [
          "Da predaje samo upravu nad prijestoljem, a zadržava obožavanje Sunca.",
          "Da će poslati veći poklon kada se vrati u Sabu.",
          "Da je njen narod već oduvijek vjerovao jednako kao Sulejman.",
          "Da se prema sebi ogriješila i da se sa Sulejmanom predaje Allahu, Gospodaru svjetova."
        ],
        "correct": 3,
        "ex": "Kraj susreta opisuje promjenu njenog vjerovanja.",
        "page": 52,
        "section": "Prijesto i susret s kraljicom",
        "afterIntro": true,
        "id": "blagodati-bozije-q012"
      },
      {
        "q": "Šta rubrika predlaže učeniku nakon što razmisli o darovanim blagodatima i svojim željama?",
        "opts": [
          "Zapisati samo želje koje ima cijeli razred.",
          "Naučiti samo imena Sulejmanovih građevina.",
          "Svojim riječima uputiti dovu i redovno je izgovarati.",
          "Sačekati ispunjenje želje prije prvog obraćanja Allahu."
        ],
        "correct": 2,
        "ex": "Zadatak povezuje lično razmišljanje i redovno obraćanje Allahu.",
        "page": 52,
        "section": "Zamisli, uradi, istraži",
        "afterIntro": true,
        "id": "blagodati-bozije-q013"
      },
      {
        "q": "Koje dvije stavke iz tabele predstavljaju pojave izvan učenikove kontrole?",
        "opts": [
          "Izbor društva i godišnja doba.",
          "Vremenske prilike i godišnja doba.",
          "Ponašanje i školski uspjeh.",
          "Vremenske prilike i izbor društva."
        ],
        "correct": 1,
        "ex": "U tabeli se ti prirodni procesi razmatraju uz odluke na koje učenik može utjecati.",
        "page": 52,
        "section": "Zamisli, uradi, istraži",
        "afterIntro": true,
        "id": "blagodati-bozije-q014"
      },
      {
        "q": "Koji primjer obuhvata preostale tri stavke tabele?",
        "opts": [
          "Planiram učenje radi boljeg uspjeha, biram s kim se družim i pazim kako postupam.",
          "Planiram ocjenu drugog učenika, vrijeme i dužinu ljeta.",
          "Biram godišnje doba, svoje društvo i tuđe ponašanje.",
          "Biram vrijeme ispita, vremenske prilike i školski kalendar."
        ],
        "correct": 0,
        "ex": "Trudom utičemo na školski uspjeh. Izbor društva i vlastito ponašanje također traže odgovornost.",
        "page": 52,
        "section": "Zamisli, uradi, istraži",
        "afterIntro": true,
        "id": "blagodati-bozije-q015"
      },
      {
        "q": "Kada je divljenje konjima postalo iskušenje za Sulejmana prema kazivanju iz udžbenika?",
        "opts": [
          "Kada je trebao prepoznati promijenjeni prijesto.",
          "Kada je mrav naredio vojsci da se zaustavi.",
          "Kada je izabrao glasnika za narod Sabe.",
          "Kada je zbog zauzetosti njihovom ljepotom propustio klanjati na vrijeme."
        ],
        "correct": 3,
        "ex": "Pitanje za razgovor na stranicama 52–53 traži da uočimo kada draga blagodat počne odvraćati od obaveze.",
        "page": 52,
        "section": "Zamisli, uradi, istraži",
        "afterIntro": true,
        "id": "blagodati-bozije-q016"
      },
      {
        "q": "Kako se u udžbeniku završava kazivanje o konjima?",
        "opts": [
          "Poslao je konje kraljici da vrati prijesto.",
          "Zadržao je konje, a zamolio je da više nema obaveza.",
          "Sulejman se odrekao drage blagodati i zamolio Allaha za oprost. Allah mu je učinio pokornim vjetar.",
          "Otkazao je smotru jer se pupavac nije vratio."
        ],
        "correct": 2,
        "ex": "Poruka zadatka dotiče i svakodnevni raspored. Omiljenoj aktivnosti možeš odrediti vrijeme tako da ispuniš obavezu.",
        "page": 53,
        "section": "Zamisli, uradi, istraži",
        "afterIntro": true,
        "id": "blagodati-bozije-q017"
      },
      {
        "q": "Koje su tri skupine postrojene u Sulejmanovoj vojsci prema En-Neml, 17–19?",
        "opts": [
          "Ljudi, konji i mravi.",
          "Džinni, ljudi i ptice.",
          "Ptice, mravi i velikaši Sabe.",
          "Džinni, konji i velikaši Sabe."
        ],
        "correct": 1,
        "ex": "Navod opisuje vojsku postrojenu četu do čete pri dolasku do mravlje doline.",
        "page": 53,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "blagodati-bozije-q018"
      },
      {
        "q": "Zašto mrav poziva ostale mrave da uđu u svoje stanove?",
        "opts": [
          "Vojska bi ih mogla izgaziti a da ih i ne primijeti.",
          "Sulejman je naredio da se mravlja dolina uništi.",
          "Mravi treba da sakriju kraljičin prijesto.",
          "Pupavac je donio naredbu da napuste Sabu."
        ],
        "correct": 0,
        "ex": "Mrav upozorava na nenamjernu opasnost i brine o zajednici.",
        "page": 53,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "blagodati-bozije-q019"
      },
      {
        "q": "Kako je Sulejman odgovorio kada je razumio mravlje riječi?",
        "opts": [
          "Dovom je zatražio da mu se daruje vlast nakon Davuda.",
          "Poslao je mrava s pismom kraljici.",
          "Zatražio je da se promijeni izgled doline.",
          "Nasmijao se i dovom zatražio pomoć da bude zahvalan."
        ],
        "correct": 3,
        "ex": "Sposobnost razumijevanja životinja potakla ga je da se obrati Onome Koji mu ju je darovao.",
        "page": 53,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "blagodati-bozije-q020"
      },
      {
        "q": "Čije blagodati Sulejman spominje u svojoj dovi zahvalnosti?",
        "opts": [
          "Samo ono što je dobila kraljica.",
          "Samo dar vlasti koji je lično dobio.",
          "One koje je Allah ukazao njemu i njegovim roditeljima.",
          "Samo darove koje su donijeli velikaši."
        ],
        "correct": 2,
        "ex": "Sulejman u zahvalnost uključuje i dobro koje je primila njegova porodica.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q021"
      },
      {
        "q": "Koje dvije molbe u En-Neml, 19 slijede poslije molbe za zahvalnost?",
        "opts": [
          "Da dobije veću vojsku i naslijedi prijesto kraljice.",
          "Da čini dobra djela na Allahovo zadovoljstvo i da ga Allah Svojom milošću uvede među dobre robove.",
          "Da mu pripadne znanje iz Knjige i da dobije još poklona.",
          "Da upravlja godišnjim dobima i dobije vojsci novu dolinu."
        ],
        "correct": 1,
        "ex": "Dova povezuje zahvalnost, djelo i društvo dobrih robova.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q022"
      },
      {
        "q": "Koja tri postupka Muhammed, a.s., obuhvata dovom poslije namaza?",
        "opts": [
          "Sjećati se Allaha, biti Mu zahvalan i robovati Mu na najljepši način.",
          "Sjećati se roditelja, upravljati vjetrom i primiti poklon.",
          "Zahvaliti ljudima, tražiti prijesto i provjeriti vijest.",
          "Dobiti znanje, predvoditi vojsku i izgraditi dvoranu."
        ],
        "correct": 0,
        "ex": "U sva tri postupka Poslanik dovom traži pomoć od Gospodara.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q023"
      },
      {
        "q": "Koju vezu ističe pouka upućena Musau, a.s.?",
        "opts": [
          "Trajanje zahvalnosti zavisi od vrijednosti poklona.",
          "Čovjek se treba sjećati samo onih darova za koje je učio posebnu dovu.",
          "Blagodat se najbolje čuva ako se o njoj nikada ne razmišlja.",
          "Sjećanjem na Allaha čovjek Mu iskazuje zahvalnost."
        ],
        "correct": 3,
        "ex": "Tekst podstiče vjernika da se sjeća Allaha kroz svoj svakodnevni život.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q024"
      },
      {
        "q": "Koje obećanje donosi navod „Ako budete zahvalni…” iz sure Ibrahim?",
        "opts": [
          "Čovjek više neće imati nijednu obavezu.",
          "Svako će dobiti dar potpuno jednak Sulejmanovoj vlasti.",
          "Allah će zahvalnima još više dati.",
          "Svi će ljudi postati sposobni razumjeti životinje."
        ],
        "correct": 2,
        "ex": "Ibrahim, 7 povezuje zahvalnost s povećanjem blagodati.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q025"
      },
      {
        "q": "U čiju korist čovjek pokazuje zahvalnost prema ajetu iz sure Lukman?",
        "opts": [
          "Samo u korist onih koji vide njegovo djelo.",
          "U svoju korist, jer je Allah Neovisan i hvale Dostojan.",
          "U korist vladara njegove zajednice.",
          "Isključivo u korist osobe koja mu je prenijela vijest."
        ],
        "correct": 1,
        "ex": "Istu pouku nalazimo i u Sulejmanovim riječima kada ugleda prijesto pred sobom.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q026"
      },
      {
        "q": "Kako se prema lekciji iskazuje zahvalnost srcem?",
        "opts": [
          "Prepoznati blagodat i osjećati naklonost prema Bogu.",
          "Samo izgovoriti riječi zahvale pred drugima.",
          "Izbrojati darove i uporediti ih s tuđima.",
          "Ispuniti zadatak bez razmišljanja o tome odakle dolazi blagodat."
        ],
        "correct": 0,
        "ex": "Zahvalnost srcem počinje unutrašnjim prepoznavanjem dara i njegovog Darovaoca.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q027"
      },
      {
        "q": "Koji postupak lekcija izdvaja kao zahvalnost jezikom?",
        "opts": [
          "Razmišljati u sebi o tome koliko vrijedi jedan dar.",
          "Porediti svoj dar s onim što drugi posjeduju.",
          "Preuzeti zadatak i odgoditi njegovo izvršenje.",
          "Slaviti i veličati Allaha te lijepe poslove počinjati ili završavati zahvalom."
        ],
        "correct": 3,
        "ex": "Lekcija upućuje na primjer poslanika koji su izgovarali zahvalu.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q028"
      },
      {
        "q": "Koji primjer najbolje pokazuje zahvalnost tijelom?",
        "opts": [
          "Opisuješ drugima koliko su tvoje sposobnosti rijetke.",
          "Razmišljaš kako ćeš na kraju dana izraziti osjećaj zahvalnosti.",
          "Darovanu sposobnost koristiš da ispuniš obavezu i kloniš se zabranjenoga.",
          "Nabrajaš riječi kojima se blagodat može opisati."
        ],
        "correct": 2,
        "ex": "Zahvalnost tijelom prepoznaje se u onome što čovjek uradi i čega se svjesno kloni.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q029"
      },
      {
        "q": "Učenica je dobila knjigu koja joj olakšava učenje. Koji odgovor objedinjuje sva tri oblika zahvalnosti?",
        "opts": [
          "Zna cijenu knjige, poredi izdanja i bira skuplje.",
          "Prepoznaje blagodat znanja, zahvaljuje Allahu i knjigu koristi da uči i pomogne drugima.",
          "Zahvali riječima, odloži knjigu i čeka da drugi urade njen zadatak.",
          "Zapamti naslov, prebroji stranice i fotografira korice."
        ],
        "correct": 1,
        "ex": "Tri oblika su povezana kada učenica doživljaj i izgovorenu zahvalu potvrdi postupkom.",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q030"
      },
      {
        "q": "Šta se prema završetku rubrike događa s ljudskom dušom kroz zahvalnost?",
        "opts": [
          "Osnažuje se, vezuje za svoga Gospodara i oslanja se na Njega.",
          "Mjeri vlastitu vrijednost količinom darova.",
          "Uči da je autoritet dovoljan za svaku odluku.",
          "Gubi potrebu za dovom nakon što primi ono što je tražila."
        ],
        "correct": 0,
        "ex": "Rubrika završava kratkom zahvalom „Hvala Allahu Gospodaru svjetova.”",
        "page": 53,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "blagodati-bozije-q031"
      },
      {
        "q": "Koju blagodat uvod u dva hadisa posebno izdvaja?",
        "opts": [
          "Razumijevanje ptičijih glasova.",
          "Dovođenje prijestolja.",
          "Izvor rastopljenog bakra.",
          "Allahovo prikrivanje naših grijeha."
        ],
        "correct": 3,
        "ex": "Uvod priprema učenika za razmišljanje o oprostu i zahvalnosti.",
        "page": 54,
        "section": "Učimo od Muhammeda, a.s.",
        "afterIntro": true,
        "id": "blagodati-bozije-q032"
      },
      {
        "q": "Koji izraz i koju učestalost navodi prvi hadis?",
        "opts": [
          "„Subhanallahi ve bi hamdihi” sedam puta sedmično.",
          "„Hvala Allahu Gospodaru svjetova” stotinu puta mjesečno.",
          "„Subhanallahi ve bi hamdihi” stotinu puta dnevno.",
          "„Gospodaru moj, oprosti mi” jedanput poslije putovanja."
        ],
        "correct": 2,
        "ex": "Hadis povezuje ovaj svakodnevni zikr s oprostom grijeha.",
        "page": 54,
        "section": "Učimo od Muhammeda, a.s.",
        "afterIntro": true,
        "id": "blagodati-bozije-q033"
      },
      {
        "q": "Šta u prvom hadisu slikovito predstavlja pjena na moru?",
        "opts": [
          "Broj ptica u Sulejmanovoj vojsci.",
          "Mnoštvo grijeha koji mogu biti oprošteni.",
          "Površinu dvorane u Sabi.",
          "Trajanje putovanja pomoću vjetra."
        ],
        "correct": 1,
        "ex": "Poređenje dolazi nakon obećanja oprosta onome ko uči navedeni zikr.",
        "page": 54,
        "section": "Učimo od Muhammeda, a.s.",
        "afterIntro": true,
        "id": "blagodati-bozije-q034"
      },
      {
        "q": "Koji primjer primjenjuje drugi hadis o tragovima blagodati?",
        "opts": [
          "Učenik dar znanja pokazuje tako što strpljivo objasni zadatak drugu.",
          "Učenik računa koliko bi njegova pomoć vrijedila kao poklon.",
          "Učenik se poziva na svoj uspjeh da izbjegne sljedeću obavezu.",
          "Učenik uspoređuje svoj dar s drugima kako bi dokazao prvenstvo."
        ],
        "correct": 0,
        "ex": "Ispravno korištenje dara ostavlja vidljiv trag u ponašanju čovjeka.",
        "page": 54,
        "section": "Učimo od Muhammeda, a.s.",
        "afterIntro": true,
        "id": "blagodati-bozije-q035"
      },
      {
        "q": "Koja promjena u Belkisinom životu dolazi do izražaja kroz stihove „Jučer si suncu okretala se, / A danas Jednom u svemu što je”?",
        "opts": [
          "Od vladanja Sabom prelazi na upravljanje vjetrom.",
          "Od slanja pisma prelazi na slanje pupavca.",
          "Od odbijanja poklona prelazi na traženje zlata.",
          "Od klanjanja Suncu okreće se vjeri u Jednog Boga."
        ],
        "correct": 3,
        "ex": "Kasida pjesnički izražava završnu poruku kazivanja o kraljici.",
        "page": 54,
        "section": "Kasida i pitanja za razgovor",
        "afterIntro": true,
        "id": "blagodati-bozije-q036"
      },
      {
        "q": "Koje dvije slike iz kaside možeš povezati s događajima iz sure En-Neml?",
        "opts": [
          "Polazak u mravlju dolinu i izrada nepokretnih kotlova.",
          "Izrada pancira i gradnja broda.",
          "Podizanje skuta haljine pri ulasku u odaje i donošenje kraljičinog prijestolja u trenu.",
          "Žetva i berba na dvoru kraljice."
        ],
        "correct": 2,
        "ex": "Susret u dvorani i prijesto povezuju stihove s kazivanjem na stranici 52.",
        "page": 54,
        "section": "Kasida i pitanja za razgovor",
        "afterIntro": true,
        "id": "blagodati-bozije-q037"
      },
      {
        "q": "Šta znači tema „Dunjaluk u ruci, a ne u srcu” kada je primijeniš na Sulejmanov primjer?",
        "opts": [
          "Prestati koristiti svaki dar čim nam postane drag.",
          "Koristiti ono što posjedujemo za dobro i čuvati privrženost Allahu.",
          "Vrijednost zahvalnosti odrediti prema veličini imetka.",
          "Pri svakom dobitku odgoditi obaveze dok traje radost."
        ],
        "correct": 1,
        "ex": "Uporedi postupak s poklonima iz Sabe i odgovor na iskušenje kada je vidio prijesto.",
        "page": 54,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "blagodati-bozije-q038"
      },
      {
        "q": "Pod kojim imenom zadaća upućuje na biblijsko kazivanje o Sulejmanu i šta treba uraditi?",
        "opts": [
          "Solomon. Pročitati biblijsko kazivanje i uporediti ga s naučenim.",
          "David. Prepisati kazivanje o smotri ptica.",
          "Mojsije. Uporediti njegovu dovu s kasidom.",
          "Abraham. Izdvojiti opise mravlje doline."
        ],
        "correct": 0,
        "ex": "Pri poređenju možeš odabrati jednu temu, poput mudrosti ili vladanja, i za svaki tekst navesti šta o njoj kaže.",
        "page": 54,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "blagodati-bozije-q039"
      },
      {
        "q": "Koji rad odgovara dvama kreativnim zadacima na kraju lekcije?",
        "opts": [
          "Prepisati samo naslov kaside i navesti broj strofa.",
          "Nacrtati granice Sabe i popisati datume vladavine.",
          "Sastaviti listu poklona koje su poslali velikaši i izračunati njihovu cijenu.",
          "Napisati pjesmu o vlastitim blagodatima i predstaviti ih bojom."
        ],
        "correct": 3,
        "ex": "Zadaća povezuje pjesničko i likovno izražavanje s prepoznavanjem darova u vlastitom životu.",
        "page": 54,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "blagodati-bozije-q040"
      }
    ],
    "exercises": [
      {
        "title": "Nasljednik Davuda i glasovi ptica",
        "kind": "Ajet",
        "source": "En-Neml, 16 · str. 51",
        "parts": [
          "I",
          "Sulejman",
          "naslijedi",
          "Davuda",
          "i",
          "reče:",
          "„O",
          "ljudi,",
          "dato",
          "nam",
          "je",
          "da",
          "razumijemo",
          "ptičije",
          "glasove",
          "i",
          "svašta",
          "nam",
          "je",
          "dato.",
          "Ovo",
          "je",
          "zaista",
          "prava",
          "blagodat!”"
        ],
        "clozeWords": [
          "naslijedi",
          "Davuda",
          "razumijemo",
          "ptičije",
          "glasove",
          "blagodat"
        ],
        "id": "blagodati-bozije-s001",
        "clozeId": "blagodati-bozije-d001"
      },
      {
        "title": "Dova za oprost i vlast",
        "kind": "Dova iz Kur’ana",
        "source": "Sad, 35 · str. 51",
        "parts": [
          "Gospodaru",
          "moj,",
          "oprosti",
          "mi",
          "i",
          "pokloni",
          "mi",
          "vlast",
          "kakvu",
          "niko",
          "nakon",
          "mene",
          "neće",
          "imati!",
          "Ti,",
          "uistinu,",
          "bogato",
          "daruješ."
        ],
        "clozeWords": [
          "oprosti",
          "pokloni",
          "vlast",
          "bogato",
          "daruješ"
        ],
        "id": "blagodati-bozije-s002",
        "clozeId": "blagodati-bozije-d002"
      },
      {
        "title": "Smotra ptica i vijest iz Sabe",
        "kind": "Kur’anski navod · dio",
        "source": "En-Neml, 20–28 · odlomci navedeni na str. 51",
        "parts": [
          "I",
          "on",
          "izvrši",
          "smotru",
          "ptica,",
          "pa",
          "reče:",
          "„Zašto",
          "ne",
          "vidim",
          "pupavca,",
          "da",
          "nije",
          "odsutan?”",
          "...I",
          "ne",
          "potraja",
          "dugo",
          "a",
          "on",
          "dođe",
          "pa",
          "reče:",
          "„Doznao",
          "sam",
          "ono",
          "što",
          "ti",
          "ne",
          "znaš,",
          "iz",
          "Sabe",
          "ti",
          "donosim",
          "pouzdanu",
          "vijest!",
          "Vidio",
          "sam",
          "da",
          "jedna",
          "žena",
          "njima",
          "vlada",
          "i",
          "da",
          "joj",
          "je",
          "svega",
          "i",
          "svačega",
          "dato,",
          "a",
          "ima",
          "i",
          "prijesto",
          "veličanstveni."
        ],
        "id": "blagodati-bozije-s003",
        "clozeId": "blagodati-bozije-d003"
      },
      {
        "title": "Pupavac opisuje vjerovanje naroda",
        "kind": "Kur’anski navod · dio",
        "source": "En-Neml, 20–28 · odlomci navedeni na str. 51",
        "parts": [
          "Vidio",
          "sam",
          "da",
          "se",
          "ona",
          "i",
          "narod",
          "njezin",
          "Suncu",
          "klanjaju,",
          "a",
          "ne",
          "Allahu –",
          "šejtan",
          "im",
          "je",
          "prikazao",
          "lijepim",
          "postupke",
          "njihove",
          "i",
          "od",
          "Pravog",
          "puta",
          "ih",
          "odvratio,",
          "te",
          "oni",
          "ne",
          "umiju",
          "naći",
          "Pravi",
          "put,",
          "pa",
          "da",
          "se",
          "klanjaju",
          "Allahu,",
          "Koji",
          "izvodi",
          "ono",
          "što",
          "je",
          "skriveno",
          "na",
          "nebesima",
          "i",
          "Zemlji",
          "i",
          "Koji",
          "zna",
          "ono",
          "što",
          "krijete",
          "i",
          "ono",
          "što",
          "na",
          "javu",
          "iznosite.",
          "Allah",
          "je –",
          "nema",
          "Boga",
          "osim",
          "Njega –",
          "Gospodar",
          "Arša",
          "veličanstvenog.”"
        ],
        "id": "blagodati-bozije-s004",
        "clozeId": "blagodati-bozije-d004"
      },
      {
        "title": "Zadatak s pismom",
        "kind": "Kur’anski navod · dio",
        "source": "En-Neml, 20–28 · odlomci navedeni na str. 51",
        "parts": [
          "„Vidjet",
          "ćemo”,",
          "reče",
          "Sulejman,",
          "„da",
          "li",
          "govoriš",
          "istinu",
          "ili",
          "ne.",
          "Odnesi",
          "ovo",
          "moje",
          "pismo",
          "pa",
          "im",
          "ga",
          "baci,",
          "a",
          "onda",
          "se",
          "od",
          "njih",
          "malo",
          "izmakni",
          "i",
          "pogledaj",
          "šta",
          "će",
          "jedni",
          "drugima",
          "reći.”"
        ],
        "id": "blagodati-bozije-s005",
        "clozeId": "blagodati-bozije-d005"
      },
      {
        "title": "Vijest iz Sabe i Sulejmanovo pismo",
        "kind": "Kur’anski navod · cijeli navod",
        "source": "En-Neml, 20–28 · odlomci navedeni na str. 51",
        "parts": [
          "I",
          "on",
          "izvrši",
          "smotru",
          "ptica,",
          "pa",
          "reče:",
          "„Zašto",
          "ne",
          "vidim",
          "pupavca,",
          "da",
          "nije",
          "odsutan?”",
          "...I",
          "ne",
          "potraja",
          "dugo",
          "a",
          "on",
          "dođe",
          "pa",
          "reče:",
          "„Doznao",
          "sam",
          "ono",
          "što",
          "ti",
          "ne",
          "znaš,",
          "iz",
          "Sabe",
          "ti",
          "donosim",
          "pouzdanu",
          "vijest!",
          "Vidio",
          "sam",
          "da",
          "jedna",
          "žena",
          "njima",
          "vlada",
          "i",
          "da",
          "joj",
          "je",
          "svega",
          "i",
          "svačega",
          "dato,",
          "a",
          "ima",
          "i",
          "prijesto",
          "veličanstveni.",
          "Vidio",
          "sam",
          "da",
          "se",
          "ona",
          "i",
          "narod",
          "njezin",
          "Suncu",
          "klanjaju,",
          "a",
          "ne",
          "Allahu –",
          "šejtan",
          "im",
          "je",
          "prikazao",
          "lijepim",
          "postupke",
          "njihove",
          "i",
          "od",
          "Pravog",
          "puta",
          "ih",
          "odvratio,",
          "te",
          "oni",
          "ne",
          "umiju",
          "naći",
          "Pravi",
          "put,",
          "pa",
          "da",
          "se",
          "klanjaju",
          "Allahu,",
          "Koji",
          "izvodi",
          "ono",
          "što",
          "je",
          "skriveno",
          "na",
          "nebesima",
          "i",
          "Zemlji",
          "i",
          "Koji",
          "zna",
          "ono",
          "što",
          "krijete",
          "i",
          "ono",
          "što",
          "na",
          "javu",
          "iznosite.",
          "Allah",
          "je –",
          "nema",
          "Boga",
          "osim",
          "Njega –",
          "Gospodar",
          "Arša",
          "veličanstvenog.”",
          "„Vidjet",
          "ćemo”,",
          "reče",
          "Sulejman,",
          "„da",
          "li",
          "govoriš",
          "istinu",
          "ili",
          "ne.",
          "Odnesi",
          "ovo",
          "moje",
          "pismo",
          "pa",
          "im",
          "ga",
          "baci,",
          "a",
          "onda",
          "se",
          "od",
          "njih",
          "malo",
          "izmakni",
          "i",
          "pogledaj",
          "šta",
          "će",
          "jedni",
          "drugima",
          "reći.”"
        ],
        "clozeWords": [
          "smotru",
          "pupavca",
          "odsutan",
          "Sabe",
          "pouzdanu",
          "prijesto",
          "Suncu",
          "šejtan",
          "odvratio",
          "skriveno",
          "nebesima",
          "Arša",
          "istinu",
          "pismo",
          "izmakni"
        ],
        "id": "blagodati-bozije-s006",
        "clozeId": "blagodati-bozije-d006"
      },
      {
        "title": "Dvije ponude da se donese prijesto",
        "kind": "Kur’ansko kazivanje · dio",
        "source": "En-Neml, 38–44 · str. 52",
        "parts": [
          "Čuvši",
          "za",
          "to",
          "Sulejman,",
          "a.s.,",
          "reče:",
          "„O",
          "dostojanstvenici,",
          "koji",
          "će",
          "mi",
          "od",
          "vas",
          "donijeti",
          "njen",
          "prijesto,",
          "prije",
          "nego",
          "što",
          "oni",
          "dođu",
          "da",
          "mi",
          "se",
          "pokore?”",
          "„Ja",
          "ću",
          "ti",
          "ga",
          "donijeti”,",
          "reče",
          "Ifrit –",
          "jedan",
          "od",
          "džinna,",
          "„prije",
          "nego",
          "što",
          "ustaneš",
          "sa",
          "svog",
          "mjesta!",
          "Ja",
          "sam",
          "za",
          "to",
          "snažan",
          "i",
          "pouzdan.”",
          "„Ja",
          "ću",
          "ti",
          "ga",
          "donijeti”,",
          "reče",
          "onaj",
          "koji",
          "je",
          "imao",
          "znanje",
          "iz",
          "Knjige,",
          "„prije",
          "nego",
          "okom",
          "trepneš!”"
        ],
        "id": "blagodati-bozije-s007",
        "clozeId": "blagodati-bozije-d007"
      },
      {
        "title": "Blagodat kao iskušenje zahvalnosti",
        "kind": "Kur’ansko kazivanje · dio",
        "source": "En-Neml, 38–44 · str. 52",
        "parts": [
          "I",
          "kad",
          "Sulejman",
          "vidje",
          "da",
          "je",
          "prijesto",
          "već",
          "pred",
          "njega",
          "postavljen,",
          "uzviknu:",
          "„Ovo",
          "je",
          "blagodat",
          "Gospodara",
          "moga,",
          "Koji",
          "me",
          "iskušava",
          "da",
          "li",
          "ću",
          "Mu",
          "zahvalan",
          "ili",
          "nezahvalan",
          "biti.",
          "A",
          "ko",
          "je",
          "zahvalan –",
          "u",
          "svoju",
          "je",
          "korist",
          "zahvalan,",
          "a",
          "onaj",
          "ko",
          "je",
          "nezahvalan –",
          "pa,",
          "Gospodar",
          "moj",
          "je",
          "Neovisan",
          "i",
          "Plemenit!”"
        ],
        "id": "blagodati-bozije-s008",
        "clozeId": "blagodati-bozije-d008"
      },
      {
        "title": "Prepoznavanje prijestolja",
        "kind": "Kur’ansko kazivanje · dio",
        "source": "En-Neml, 38–44 · str. 52",
        "parts": [
          "„Promijenite",
          "izgled",
          "njezina",
          "prijestolja,",
          "da",
          "vidimo",
          "hoće",
          "li",
          "ga",
          "ili",
          "neće",
          "prepoznati!”",
          "I",
          "kad",
          "ona",
          "dođe,",
          "bi",
          "joj",
          "rečeno:",
          "„Je",
          "li",
          "ovakav",
          "tvoj",
          "prijesto?”",
          "„Kao",
          "da",
          "je",
          "on.”",
          "A",
          "nama",
          "je",
          "prije",
          "nje",
          "dato",
          "znanje",
          "i",
          "mi",
          "smo",
          "muslimani.",
          "A",
          "da",
          "nije",
          "ispravno",
          "vjerovala,",
          "nju",
          "su",
          "omeli",
          "oni,",
          "kojima",
          "se",
          "ona,",
          "mimo",
          "Allaha",
          "klanjala,",
          "jer",
          "je",
          "ona",
          "narodu",
          "nevjerničkom",
          "pripadala."
        ],
        "id": "blagodati-bozije-s009",
        "clozeId": "blagodati-bozije-d009"
      },
      {
        "title": "Staklena dvorana i kraljičine riječi",
        "kind": "Kur’ansko kazivanje · dio",
        "source": "En-Neml, 38–44 · str. 52",
        "parts": [
          "„Uđi",
          "u",
          "dvoranu!”,",
          "bi",
          "joj",
          "rečeno.",
          "I",
          "kada",
          "je",
          "ona",
          "pogledala,",
          "pomisli",
          "da",
          "je",
          "duboka",
          "voda,",
          "pa",
          "zadiže",
          "haljinu",
          "uz",
          "noge",
          "svoje.",
          "„Ova",
          "je",
          "dvorana",
          "uglačanim",
          "staklom",
          "popločana”",
          "reče",
          "on.",
          "„Gospodaru",
          "moj!”",
          "uzviknu",
          "ona,",
          "„ja",
          "sam",
          "se",
          "prema",
          "sebi",
          "ogriješila",
          "i",
          "u",
          "društvu",
          "sa",
          "Sulejmanom",
          "predajem",
          "se",
          "Allahu,",
          "Gospodaru",
          "svjetova!”"
        ],
        "id": "blagodati-bozije-s010",
        "clozeId": "blagodati-bozije-d010"
      },
      {
        "title": "Prijesto i Belkisin dolazak",
        "kind": "Kur’ansko kazivanje · cijeli navod",
        "source": "En-Neml, 38–44 · str. 52",
        "parts": [
          "Čuvši",
          "za",
          "to",
          "Sulejman,",
          "a.s.,",
          "reče:",
          "„O",
          "dostojanstvenici,",
          "koji",
          "će",
          "mi",
          "od",
          "vas",
          "donijeti",
          "njen",
          "prijesto,",
          "prije",
          "nego",
          "što",
          "oni",
          "dođu",
          "da",
          "mi",
          "se",
          "pokore?”",
          "„Ja",
          "ću",
          "ti",
          "ga",
          "donijeti”,",
          "reče",
          "Ifrit –",
          "jedan",
          "od",
          "džinna,",
          "„prije",
          "nego",
          "što",
          "ustaneš",
          "sa",
          "svog",
          "mjesta!",
          "Ja",
          "sam",
          "za",
          "to",
          "snažan",
          "i",
          "pouzdan.”",
          "„Ja",
          "ću",
          "ti",
          "ga",
          "donijeti”,",
          "reče",
          "onaj",
          "koji",
          "je",
          "imao",
          "znanje",
          "iz",
          "Knjige,",
          "„prije",
          "nego",
          "okom",
          "trepneš!”",
          "I",
          "kad",
          "Sulejman",
          "vidje",
          "da",
          "je",
          "prijesto",
          "već",
          "pred",
          "njega",
          "postavljen,",
          "uzviknu:",
          "„Ovo",
          "je",
          "blagodat",
          "Gospodara",
          "moga,",
          "Koji",
          "me",
          "iskušava",
          "da",
          "li",
          "ću",
          "Mu",
          "zahvalan",
          "ili",
          "nezahvalan",
          "biti.",
          "A",
          "ko",
          "je",
          "zahvalan –",
          "u",
          "svoju",
          "je",
          "korist",
          "zahvalan,",
          "a",
          "onaj",
          "ko",
          "je",
          "nezahvalan –",
          "pa,",
          "Gospodar",
          "moj",
          "je",
          "Neovisan",
          "i",
          "Plemenit!”",
          "„Promijenite",
          "izgled",
          "njezina",
          "prijestolja,",
          "da",
          "vidimo",
          "hoće",
          "li",
          "ga",
          "ili",
          "neće",
          "prepoznati!”",
          "I",
          "kad",
          "ona",
          "dođe,",
          "bi",
          "joj",
          "rečeno:",
          "„Je",
          "li",
          "ovakav",
          "tvoj",
          "prijesto?”",
          "„Kao",
          "da",
          "je",
          "on.”",
          "A",
          "nama",
          "je",
          "prije",
          "nje",
          "dato",
          "znanje",
          "i",
          "mi",
          "smo",
          "muslimani.",
          "A",
          "da",
          "nije",
          "ispravno",
          "vjerovala,",
          "nju",
          "su",
          "omeli",
          "oni,",
          "kojima",
          "se",
          "ona,",
          "mimo",
          "Allaha",
          "klanjala,",
          "jer",
          "je",
          "ona",
          "narodu",
          "nevjerničkom",
          "pripadala.",
          "„Uđi",
          "u",
          "dvoranu!”,",
          "bi",
          "joj",
          "rečeno.",
          "I",
          "kada",
          "je",
          "ona",
          "pogledala,",
          "pomisli",
          "da",
          "je",
          "duboka",
          "voda,",
          "pa",
          "zadiže",
          "haljinu",
          "uz",
          "noge",
          "svoje.",
          "„Ova",
          "je",
          "dvorana",
          "uglačanim",
          "staklom",
          "popločana”",
          "reče",
          "on.",
          "„Gospodaru",
          "moj!”",
          "uzviknu",
          "ona,",
          "„ja",
          "sam",
          "se",
          "prema",
          "sebi",
          "ogriješila",
          "i",
          "u",
          "društvu",
          "sa",
          "Sulejmanom",
          "predajem",
          "se",
          "Allahu,",
          "Gospodaru",
          "svjetova!”"
        ],
        "clozeWords": [
          "dostojanstvenici",
          "Ifrit",
          "pouzdan",
          "Knjige",
          "trepneš",
          "iskušava",
          "korist",
          "Plemenit",
          "prijestolja",
          "prepoznati",
          "muslimani",
          "staklom",
          "ogriješila",
          "predajem",
          "svjetova"
        ],
        "id": "blagodati-bozije-s011",
        "clozeId": "blagodati-bozije-d011"
      },
      {
        "title": "Upozorenje mrava",
        "kind": "Kur’anski navod",
        "source": "En-Neml, 17–18 · str. 53",
        "parts": [
          "I",
          "Sulejmanu",
          "se",
          "skupiše",
          "njegove",
          "vojske:",
          "džinni,",
          "ljudi",
          "i",
          "ptice,",
          "sve",
          "četa",
          "do",
          "čete",
          "postrojeni,",
          "i",
          "kada",
          "stigoše",
          "do",
          "mravlje",
          "doline,",
          "jedan",
          "mrav",
          "reče:",
          "„O",
          "mravi,",
          "ulazite",
          "u",
          "stanove",
          "svoje",
          "da",
          "vas",
          "ne",
          "izgazi",
          "Sulejman",
          "i",
          "njegova",
          "vojska,",
          "a",
          "da",
          "to",
          "i",
          "ne",
          "primijete!”"
        ],
        "id": "blagodati-bozije-s012",
        "clozeId": "blagodati-bozije-d012"
      },
      {
        "title": "U mravljoj dolini",
        "kind": "Kur’anski navod · cjelina",
        "source": "En-Neml, 17–19 · Lijepo je znati i ovo, str. 53",
        "parts": [
          "I",
          "Sulejmanu",
          "se",
          "skupiše",
          "njegove",
          "vojske:",
          "džinni,",
          "ljudi",
          "i",
          "ptice,",
          "sve",
          "četa",
          "do",
          "čete",
          "postrojeni,",
          "i",
          "kada",
          "stigoše",
          "do",
          "mravlje",
          "doline,",
          "jedan",
          "mrav",
          "reče:",
          "„O",
          "mravi,",
          "ulazite",
          "u",
          "stanove",
          "svoje",
          "da",
          "vas",
          "ne",
          "izgazi",
          "Sulejman",
          "i",
          "njegova",
          "vojska,",
          "a",
          "da",
          "to",
          "i",
          "ne",
          "primijete!”",
          "I",
          "on",
          "se",
          "nasmija",
          "glasno",
          "riječima",
          "njegovim",
          "i",
          "reče:",
          "„Gospodaru",
          "moj,",
          "omogući",
          "mi",
          "da",
          "budem",
          "zahvalan",
          "na",
          "blagodati",
          "Tvojoj",
          "koju",
          "si",
          "ukazao",
          "meni",
          "i",
          "mojim",
          "roditeljima",
          "i",
          "da",
          "činim",
          "dobra",
          "djela",
          "na",
          "zadovoljstvo",
          "Tvoje,",
          "i",
          "uvedi",
          "me,",
          "Milošću",
          "Svojom,",
          "među",
          "dobre",
          "robove",
          "Svoje.”"
        ],
        "clozeWords": [
          "džinni",
          "ljudi",
          "ptice",
          "četa",
          "mravlje",
          "stanove",
          "izgazi",
          "primijete",
          "nasmija",
          "zahvalan",
          "roditeljima",
          "djela",
          "zadovoljstvo",
          "Milošću",
          "robove"
        ],
        "id": "blagodati-bozije-s013",
        "clozeId": "blagodati-bozije-d013"
      },
      {
        "title": "Dova zahvalnosti u mravljoj dolini",
        "kind": "Dova iz Kur’ana",
        "source": "En-Neml, 19 · Lijepo je znati i ovo, str. 53",
        "parts": [
          "Gospodaru",
          "moj,",
          "omogući",
          "mi",
          "da",
          "budem",
          "zahvalan",
          "na",
          "blagodati",
          "Tvojoj",
          "koju",
          "si",
          "ukazao",
          "meni",
          "i",
          "mojim",
          "roditeljima",
          "i",
          "da",
          "činim",
          "dobra",
          "djela",
          "na",
          "zadovoljstvo",
          "Tvoje,",
          "i",
          "uvedi",
          "me,",
          "Milošću",
          "Svojom,",
          "među",
          "dobre",
          "robove",
          "Svoje."
        ],
        "id": "blagodati-bozije-s014",
        "clozeId": "blagodati-bozije-d014"
      },
      {
        "title": "Dova zahvalnosti za ponavljanje",
        "kind": "Dova iz Kur’ana",
        "source": "En-Neml, 19 · Pamti i primjenjuj, str. 53",
        "parts": [
          "Gospodaru",
          "moj,",
          "omogući",
          "mi",
          "da",
          "budem",
          "zahvalan",
          "na",
          "blagodati",
          "Tvojoj",
          "koju",
          "si",
          "ukazao",
          "meni",
          "i",
          "roditeljima",
          "mojim",
          "i",
          "da",
          "činim",
          "dobra",
          "djela",
          "na",
          "zadovoljstvo",
          "Tvoje,",
          "i",
          "uvedi",
          "me,",
          "milošću",
          "Svojom,",
          "među",
          "dobre",
          "robove",
          "Svoje."
        ],
        "id": "blagodati-bozije-s015",
        "clozeId": "blagodati-bozije-d015"
      },
      {
        "title": "Poslije svakog namaza",
        "kind": "Poslanikova dova",
        "source": "Pamti i primjenjuj · str. 53",
        "parts": [
          "Gospodaru",
          "moj,",
          "pomozi",
          "mi",
          "da",
          "Te",
          "se",
          "sjećam,",
          "da",
          "Ti",
          "zahvalan",
          "budem",
          "i,",
          "kako",
          "najljepše",
          "može",
          "biti,",
          "robujem."
        ],
        "clozeWords": [
          "pomozi",
          "sjećam",
          "zahvalan",
          "najljepše",
          "robujem"
        ],
        "id": "blagodati-bozije-s016",
        "clozeId": "blagodati-bozije-d016"
      },
      {
        "title": "Pouka Musau o sjećanju",
        "kind": "Pouka prenesena u udžbeniku",
        "source": "Pamti i primjenjuj · str. 53",
        "parts": [
          "Sjećat",
          "ćeš",
          "Me",
          "se",
          "i",
          "nećeš",
          "Me",
          "zaboravljati.",
          "Kada",
          "Me",
          "se",
          "sjećaš,",
          "tada",
          "Mi",
          "i",
          "zahvaljuješ,",
          "a",
          "kada",
          "Me",
          "zaboraviš,",
          "tada",
          "Me",
          "i",
          "ne",
          "vjeruješ."
        ],
        "clozeWords": [
          "Sjećat",
          "zaboravljati",
          "sjećaš",
          "zahvaljuješ",
          "zaboraviš",
          "vjeruješ"
        ],
        "id": "blagodati-bozije-s017",
        "clozeId": "blagodati-bozije-d017"
      },
      {
        "title": "Obećanje zahvalnima",
        "kind": "Ajet · odlomak",
        "source": "Ibrahim, 7 · str. 53",
        "parts": [
          "Ako",
          "budete",
          "zahvalni,",
          "Ja",
          "ću",
          "vam",
          "zacijelo,",
          "još",
          "više",
          "dati..."
        ],
        "clozeWords": [
          "zahvalni",
          "dati"
        ],
        "id": "blagodati-bozije-s018",
        "clozeId": "blagodati-bozije-d018"
      },
      {
        "title": "Zahvalnost koristi zahvalnom",
        "kind": "Ajet · odlomak",
        "source": "Lukman, 12 · u udžbeniku na str. 53 označeno brojem 13",
        "parts": [
          "Ko",
          "je",
          "zahvalan",
          "čini",
          "to",
          "u",
          "svoju",
          "korist,",
          "a",
          "ko",
          "je",
          "nezahvalan –",
          "pa",
          "Allah",
          "je,",
          "zaista,",
          "Neovisan",
          "i",
          "hvale",
          "Dostojan."
        ],
        "clozeWords": [
          "zahvalan",
          "korist",
          "nezahvalan",
          "Neovisan",
          "Dostojan"
        ],
        "id": "blagodati-bozije-s019",
        "clozeId": "blagodati-bozije-d019"
      },
      {
        "title": "Završna zahvala",
        "kind": "Zahvala",
        "source": "Pamti i primjenjuj · str. 53",
        "parts": [
          "Hvala",
          "Allahu",
          "Gospodaru",
          "svjetova."
        ],
        "clozeWords": [
          "Hvala",
          "svjetova"
        ],
        "id": "blagodati-bozije-s020",
        "clozeId": "blagodati-bozije-d020"
      },
      {
        "title": "Zikr i oprost",
        "kind": "Hadis",
        "source": "Učimo od Muhammeda, a.s. · str. 54",
        "parts": [
          "Ko",
          "dnevno",
          "izgovori",
          "stotinu",
          "puta",
          "subhanallahi",
          "ve",
          "bi",
          "hamdihi,",
          "bit",
          "će",
          "mu",
          "oprošteni",
          "grijesi,",
          "makar",
          "ih",
          "imao",
          "koliko",
          "pjene",
          "na",
          "moru."
        ],
        "clozeWords": [
          "stotinu",
          "subhanallahi",
          "hamdihi",
          "oprošteni",
          "pjene",
          "moru"
        ],
        "id": "blagodati-bozije-s021",
        "clozeId": "blagodati-bozije-d021"
      },
      {
        "title": "Tragovi blagodati",
        "kind": "Hadis",
        "source": "Učimo od Muhammeda, a.s. · str. 54",
        "parts": [
          "Kada",
          "Allah",
          "nekome",
          "daruje",
          "neku",
          "od",
          "Svojih",
          "blagodati,",
          "On",
          "voli",
          "da",
          "vidi",
          "tragove",
          "te",
          "blagodati",
          "na",
          "Svome",
          "robu."
        ],
        "clozeWords": [
          "daruje",
          "tragove",
          "robu"
        ],
        "id": "blagodati-bozije-s022",
        "clozeId": "blagodati-bozije-d022"
      },
      {
        "title": "Srce zna put svoj",
        "kind": "Kasida · dio",
        "source": "Kasida „Sulejman i Belkisa” · str. 54",
        "parts": [
          "Ja",
          "sam",
          "kralj,",
          "al’",
          "ne",
          "sudim.",
          "Pun",
          "ljubavi",
          "i",
          "čekanja.",
          "Srce",
          "zna",
          "put",
          "svoj",
          "Belkisa",
          "Do",
          "Boga",
          "Jednoga."
        ],
        "id": "blagodati-bozije-s023",
        "clozeId": "blagodati-bozije-d023"
      },
      {
        "title": "Ulazak u odaje",
        "kind": "Kasida · dio",
        "source": "Kasida „Sulejman i Belkisa” · str. 54",
        "parts": [
          "Podigni",
          "skute",
          "haljine",
          "svoje,",
          "Zagazi",
          "u",
          "odaje",
          "Sulejmanove.",
          "Jučer",
          "si",
          "suncu",
          "okretala",
          "se,",
          "A",
          "danas",
          "Jednom",
          "u",
          "svemu",
          "što",
          "je."
        ],
        "id": "blagodati-bozije-s024",
        "clozeId": "blagodati-bozije-d024"
      },
      {
        "title": "Svila i zlato",
        "kind": "Kasida · dio",
        "source": "Kasida „Sulejman i Belkisa” · str. 54",
        "parts": [
          "Nek’",
          "ti",
          "svila,",
          "ni",
          "zlato",
          "ne",
          "šušte,",
          "Dođi",
          "mi",
          "lijepa",
          "u",
          "bijelome.",
          "Više",
          "neg’",
          "što",
          "si",
          "ostavila,",
          "Naći",
          "ćeš",
          "u",
          "carstvu",
          "mome."
        ],
        "id": "blagodati-bozije-s025",
        "clozeId": "blagodati-bozije-d025"
      },
      {
        "title": "Prijesto kraljice",
        "kind": "Kasida · dio",
        "source": "Kasida „Sulejman i Belkisa” · str. 54",
        "parts": [
          "Neću",
          "se",
          "smirit’",
          "dok",
          "mi",
          "u",
          "trenu,",
          "Prijesto",
          "njen",
          "ne",
          "bude",
          "ovdje.",
          "Grijeh",
          "je",
          "tamo",
          "gdje",
          "Boga",
          "nema,",
          "Kraljici",
          "do",
          "kralja",
          "mjesto",
          "je."
        ],
        "id": "blagodati-bozije-s026",
        "clozeId": "blagodati-bozije-d026"
      },
      {
        "title": "Sulejman i Belkisa",
        "kind": "Kasida · cijeli navod",
        "source": "Kasida „Sulejman i Belkisa” · str. 54",
        "parts": [
          "Ja",
          "sam",
          "kralj,",
          "al’",
          "ne",
          "sudim.",
          "Pun",
          "ljubavi",
          "i",
          "čekanja.",
          "Srce",
          "zna",
          "put",
          "svoj",
          "Belkisa",
          "Do",
          "Boga",
          "Jednoga.",
          "Podigni",
          "skute",
          "haljine",
          "svoje,",
          "Zagazi",
          "u",
          "odaje",
          "Sulejmanove.",
          "Jučer",
          "si",
          "suncu",
          "okretala",
          "se,",
          "A",
          "danas",
          "Jednom",
          "u",
          "svemu",
          "što",
          "je.",
          "Nek’",
          "ti",
          "svila,",
          "ni",
          "zlato",
          "ne",
          "šušte,",
          "Dođi",
          "mi",
          "lijepa",
          "u",
          "bijelome.",
          "Više",
          "neg’",
          "što",
          "si",
          "ostavila,",
          "Naći",
          "ćeš",
          "u",
          "carstvu",
          "mome.",
          "Neću",
          "se",
          "smirit’",
          "dok",
          "mi",
          "u",
          "trenu,",
          "Prijesto",
          "njen",
          "ne",
          "bude",
          "ovdje.",
          "Grijeh",
          "je",
          "tamo",
          "gdje",
          "Boga",
          "nema,",
          "Kraljici",
          "do",
          "kralja",
          "mjesto",
          "je."
        ],
        "clozeWords": [
          "kralj",
          "čekanja",
          "Srce",
          "Belkisa",
          "Jednoga",
          "skute",
          "odaje",
          "suncu",
          "Jednom",
          "svila",
          "zlato",
          "bijelome",
          "carstvu",
          "Prijesto",
          "Kraljici"
        ],
        "id": "blagodati-bozije-s027",
        "clozeId": "blagodati-bozije-d027"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja o Sulejmanovim blagodatima i zahvalnosti. Od toga su 33 pitanja sa stranica 52–54, uključujući dovu u mravljoj dolini, dva hadisa i kasidu o Belkisi.",
    "notes": [
      [
        "Darovi i odgovornost · str. 51",
        "Sulejman, a.s., naslijedio je Davuda. Molio je Allaha za oprost i posebnu vlast. Među darovima prepoznaje razumijevanje životinja, vlast nad vjetrom, rad džinna i izvor rastopljenog bakra."
      ],
      [
        "Od vijesti do susreta · str. 51–52",
        "Pupavac iz Sabe donosi vijest o kraljici i narodu koji se klanja Suncu. Sulejman provjerava vijest pismom. Vraća skupocjene poklone jer Allahove darove smatra većim. Kada pred sobom ugleda prijesto, prepoznaje iskušenje vlastite zahvalnosti. Belkisa uglačano staklo zamijeni za vodu i na kraju izražava predanost Allahu."
      ],
      [
        "Odgovornost za vlastite izbore · str. 52–53",
        "Trudom i navikama utičeš na školski uspjeh. Možeš birati društvo i odgovarati za ponašanje. Vremenske prilike i smjena godišnjih doba odvijaju se izvan tvoje kontrole. Kazivanje o konjima poziva te da za ono što voliš odvojiš vrijeme uz ispunjavanje svojih obaveza."
      ],
      [
        "Dova u mravljoj dolini · str. 53",
        "Mrav upozorava zajednicu da se skloni pred vojskom. Sulejman razumije njegove riječi i zahvaljuje Gospodaru. Moli za zahvalnost na darovima njemu i njegovim roditeljima, za dobra djela i za Allahovu milost. Odaberi rubriku prema kojoj učiš dovu: u prvom navodu piše „mojim roditeljima”, a u drugom „roditeljima mojim”."
      ],
      [
        "Zahvalnost koja se vidi · str. 53–54",
        "Poslanik poslije namaza traži pomoć da se sjeća Allaha, zahvaljuje Mu i lijepo Mu robuje. Pouka Musau povezuje sjećanje i zahvalu. U suri Ibrahim zahvalnima je obećano povećanje blagodati. Dva hadisa na kraju lekcije govore o svakodnevnom zikru i oprostu te o tragovima Allahove blagodati na čovjeku."
      ],
      [
        "Kasida i zadaća · str. 54",
        "Pronađi stihove koji podsjećaju na prijesto, staklenu dvoranu i Belkisin put do vjere u Jednog Boga. Za zadaću možeš uporediti biblijsko kazivanje o Solomonu s naučenim, napisati pjesmu o svojim blagodatima ili ih predstaviti bojom. Za temu „Dunjaluk u ruci, a ne u srcu” poveži jedan svoj dar s dobrom koje njime možeš učiniti."
      ]
    ],
    "tables": [
      {
        "title": "Tri načina zahvaljivanja · str. 53",
        "headers": [
          "Način",
          "Primjer kada ti neko pomogne da učiš"
        ],
        "rows": [
          [
            "Srcem",
            "Prepoznaš pruženu priliku kao blagodat i osjetiš naklonost prema Allahu."
          ],
          [
            "Jezikom",
            "Zahvališ Allahu i lijepim riječima započneš ili završiš posao."
          ],
          [
            "Tijelom",
            "Ispuniš preuzetu obavezu i svojim znanjem pomogneš drugome."
          ]
        ]
      }
    ],
    "note": "Dulji navodi iz sure En-Neml i kasida dostupni su po dijelovima i u cijelosti. Dvije formulacije dove En-Neml, 19 označene su prema rubrikama na stranici 53. U navodu o koristi zahvalnosti ispravljena je oznaka ajeta na Lukman, 12."
  },
  {
    "id": "greske-grijesi-posljedice",
    "title": "Greške, grijesi i posljedice",
    "pages": "55–59",
    "questions": [
      {
        "q": "Zašto krojač zaplače kada mu mušterija nabroji nedostatke odijela?",
        "opts": [
          "Zato što mu mušterija nije platila odijelo.",
          "Sjeti se mogućih nedostataka u svom ibadetu, iako se trudio da bude iskren i ispravan.",
          "Zato što smatra da majstor nikada ne može pogriješiti.",
          "Zato što mu je zabranjeno popravljati odijelo."
        ],
        "correct": 1,
        "ex": "Kritika rada potiče krojača na preispitivanje vlastitih postupaka pred Allahom.",
        "page": 55,
        "section": "Bogobojazni krojač i pojašnjenje pojmova",
        "afterIntro": false,
        "id": "greske-grijesi-posljedice-q001"
      },
      {
        "q": "Šta znači „greška” prema pojmovniku?",
        "opts": [
          "Pogrešna akcija ili tvrdnja nastala zbog loše procjene, nedovoljnog znanja ili nepažnje.",
          "Svaka posljedica postupka, bez obzira na njen uzrok.",
          "Isključivo namjerno kršenje vjerske obaveze.",
          "Svako neslaganje s mišljenjem druge osobe."
        ],
        "correct": 0,
        "ex": "Definicija navodi tri moguća uzroka greške.",
        "page": 55,
        "section": "Bogobojazni krojač i pojašnjenje pojmova",
        "afterIntro": false,
        "id": "greske-grijesi-posljedice-q002"
      },
      {
        "q": "Kako pojmovnik određuje grijeh?",
        "opts": [
          "Kao svaku tvrdnju koju treba dodatno provjeriti.",
          "Kao svaku teškoću koju čovjek doživi.",
          "Kao svaku razliku među ljudskim željama.",
          "Kao kršenje moralnih ili religijskih normi i zakona."
        ],
        "correct": 3,
        "ex": "Pri procjeni postupka razmotri koje je pravilo prekršeno i okolnosti postupka.",
        "page": 55,
        "section": "Bogobojazni krojač i pojašnjenje pojmova",
        "afterIntro": false,
        "id": "greske-grijesi-posljedice-q003"
      },
      {
        "q": "Kako Poslanikov opis grijeha povezuje savjest i odnos prema drugim ljudima?",
        "opts": [
          "Grijeh je samo ono zbog čega čovjeka neko javno ukori.",
          "Grijeh nestaje čim ga drugi ljudi ne vide.",
          "Grijeh peče čovjeka, ne da mu mira u duši i želi ga sakriti od svijeta.",
          "Grijeh se prepoznaje isključivo po materijalnoj šteti."
        ],
        "correct": 2,
        "ex": "Hadiski opis upućuje na unutrašnji nemir i želju za prikrivanjem postupka.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q004"
      },
      {
        "q": "Kako lekcija razlikuje male i velike grijehe u pogledu iskupljenja dobrim djelima?",
        "opts": [
          "Svaki veliki grijeh automatski nestaje jednim dobrim djelom.",
          "Male grijese povezuje s iskupljenjem dobrim djelima, a za velike naglašava da se time ne mogu iskupiti.",
          "Mali grijesi postaju beznačajni ako ih niko ne primijeti.",
          "Veliki i mali grijesi razlikuju se samo po broju svjedoka."
        ],
        "correct": 1,
        "ex": "Među dobrim djelima lekcija navodi namaz, post, hadž, umru, abdest i sadaku.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q005"
      },
      {
        "q": "Koju poruku prenosi navod „Nema velikog grijeha uz traženje oprosta niti malog uz njegovo ponavljanje”?",
        "opts": [
          "Tražiti oprost i prekidati griješenje, uz ozbiljno shvatanje ponavljanja i malog grijeha.",
          "Ponavljati mali grijeh jer nikada nema posljedica.",
          "Prestati tražiti oprost ako je grijeh velik.",
          "Smatrati da izgovorene riječi zamjenjuju svaki trud da se postupak promijeni."
        ],
        "correct": 0,
        "ex": "Navod istovremeno potiče traženje oprosta i upozorava na upornost u grijehu.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q006"
      },
      {
        "q": "Koja tri velika grijeha Poslanik izdvaja u predaji koju prenosi Ebu Bekr, r.a.?",
        "opts": [
          "Sihr, korištenje kamate i bježanje s bojnog polja.",
          "Zavist, lijenost i neumjerenost u jelu.",
          "Krađu, nesvetkovanje subote i uzaludno izgovaranje Božijeg imena.",
          "Pripisivanje Allahu druga, neposlušnost roditeljima i lažno svjedočenje."
        ],
        "correct": 3,
        "ex": "Predaja navodi da je Poslanik pitanje o najvećim velikim grijesima ponovio tri puta.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q007"
      },
      {
        "q": "Koji niz odgovara sedam opasnih grijeha navedenih u drugom hadisu?",
        "opts": [
          "Širk, sihr, bespravno ubijanje, sadaka, kamata, bježanje s bojnog polja i potvora.",
          "Širk, sihr, bespravno ubijanje, trošenje imetka siročeta, kamata, post i potvora.",
          "Širk, sihr, bespravno ubijanje, bespravno trošenje imetka siročeta, kamata, bježanje s bojnog polja i potvora čestitih nedužnih udatih vjernica.",
          "Širk, sihr, bespravno ubijanje, trošenje imetka siročeta, poštena trgovina, bježanje s bojnog polja i potvora."
        ],
        "correct": 2,
        "ex": "Pri prepoznavanju liste obrati pažnju na zaštitu života, imetka i časti.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q008"
      },
      {
        "q": "Koji postupak neposredno krši zabranu iz hadisa o imetku siročeta?",
        "opts": [
          "Sačuvati povjereni imetak i postupati odgovorno prema njemu.",
          "Potrošiti povjereni imetak siročeta za vlastite potrebe bez prava na to.",
          "Dati vlastitu sadaku djetetu kojem je potrebna pomoć.",
          "Spriječiti da neko bespravno prisvoji djetetov imetak."
        ],
        "correct": 1,
        "ex": "Među sedam opasnih grijeha navodi se bespravno trošenje imetka siročeta.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q009"
      },
      {
        "q": "Šta je širk i kako se u lekciji opisuje njegova težina?",
        "opts": [
          "Pripisivanje druga Allahu, navedeno kao najteži grijeh.",
          "Svaka nenamjerna pogrešna procjena.",
          "Svako davanje imetka drugim ljudima.",
          "Svako traženje oprosta nakon pogreške."
        ],
        "correct": 0,
        "ex": "Kur’anski navod u ovoj rubrici izdvaja pripisivanje druga Allahu.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q010"
      },
      {
        "q": "Koja je poruka poređenja širka s presijecanjem pupčane vrpce?",
        "opts": [
          "Svaki odnos s drugim ljudima treba prekinuti.",
          "Čovjek je neovisan o Allahu čim stekne znanje.",
          "Materijalno bogatstvo zamjenjuje duhovnu povezanost.",
          "Širk prekida vezu između čovjeka i Allaha."
        ],
        "correct": 3,
        "ex": "Poređenje u tekstu naglašava važnost veze s izvorom života.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q011"
      },
      {
        "q": "Šta se, prema hadisu koji prenosi Ebu Hurejre, događa sa srcem kada čovjek pogriješi?",
        "opts": [
          "Svaki grijeh odmah postaje nevažan.",
          "Srce automatski postaje čišće bez pokajanja.",
          "Na srce se stavlja tamna mrlja.",
          "Posljedice postoje samo ako drugi saznaju za grijeh."
        ],
        "correct": 2,
        "ex": "Hadis koristi sliku srca da objasni duhovni trag postupaka.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q012"
      },
      {
        "q": "Koja tri postupka hadis povezuje s čišćenjem srca?",
        "opts": [
          "Sakriti grijeh, nastaviti ga i izbjegavati razgovor.",
          "Pokajati se, odustati od grijeha i zamoliti za oprost.",
          "Okriviti drugoga, umanjiti postupak i zaboraviti ga.",
          "Prepričavati grijeh, opravdavati ga i tražiti pohvalu."
        ],
        "correct": 1,
        "ex": "Pokajanje se povezuje s napuštanjem postupka i molbom za oprost.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q013"
      },
      {
        "q": "Šta se prema istom hadisu događa kada se čovjek vraća griješenju?",
        "opts": [
          "Crnilo se povećava dok srce u potpunosti ne potamni.",
          "Ponavljanje uklanja svaku posljedicu.",
          "Srce ostaje čisto samim tim što je grijeh poznat.",
          "Grijeh postaje dobro djelo kada prijeđe u naviku."
        ],
        "correct": 0,
        "ex": "Hadis završava kur’anskim riječima o postupcima koji prekrivaju srca.",
        "page": 56,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q014"
      },
      {
        "q": "Šta imam Malik savjetuje mladom imamu Šafiji kada prepozna njegovu oštroumnost?",
        "opts": [
          "Da znanje upotrijebi kako bi se uzdigao iznad svih ljudi.",
          "Da se osloni samo na pamćenje, bez razmišljanja o ponašanju.",
          "Da zanemari svaki savjet jer već pokazuje darovitost.",
          "Da nur, svjetlost u svom srcu, ne utrne tminom grijeha."
        ],
        "correct": 3,
        "ex": "Nur je u tekstu objašnjen kao svjetlost. Savjet povezuje znanje s moralnim ponašanjem.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q015"
      },
      {
        "q": "Koju posljedicu grijeha navodi hadis o nafaki?",
        "opts": [
          "Svaki grijeh nužno povećava nafaku.",
          "Nafaka zavisi isključivo od mišljenja drugih ljudi.",
          "Čovjek može biti lišen nafake zbog grijeha koje čini.",
          "Dobro ponašanje nema nikakve veze s duševnim mirom."
        ],
        "correct": 2,
        "ex": "Lekcija uz ovaj hadis povezuje bogobojazan život sa zadovoljstvom i duševnim mirom.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q016"
      },
      {
        "q": "Šta je bogobojaznom obećano u navodu Et-Talak, 2–3?",
        "opts": [
          "Oslobađanje od svake buduće obaveze.",
          "Izlaz iz tegobe i nafaka odakle se i ne nada.",
          "Pravo da uzme tuđi imetak kada mu zatreba.",
          "Sigurnost da nikada neće morati uložiti trud."
        ],
        "correct": 1,
        "ex": "Ajet potiče bogobojaznost i oslanjanje na Allaha.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q017"
      },
      {
        "q": "Koja posljedica trajnog griješenja objašnjava hvalisanje vlastitim grijesima?",
        "opts": [
          "Gubitak osjećaja da je grijeh ružan.",
          "Jačanje osjećaja odgovornosti prema drugima.",
          "Automatsko popravljanje učinjene štete.",
          "Sigurno sticanje poštovanja kroz svako javno priznanje."
        ],
        "correct": 0,
        "ex": "Tekst opisuje kako ponavljanje vodi navici i naslađivanju u pričanju o grijesima.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q018"
      },
      {
        "q": "Na koga upozorava hadis „Svi moji sljedbenici su sačuvani osim...” ?",
        "opts": [
          "Na one koji iskreno traže oprost.",
          "Na one koji prepoznaju i napuste grijeh.",
          "Na one koji savjetuju dobro i sami ga čine.",
          "Na one koji otvoreno čine grijehe."
        ],
        "correct": 3,
        "ex": "U rubrici je hadis povezan s gubitkom stida prema grijehu i njegovim javnim isticanjem.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q019"
      },
      {
        "q": "Kako hadis poredi vjernikovo i velikog grješnikovo doživljavanje grijeha?",
        "opts": [
          "Vjerniku su kao mušica, a grješniku kao brdo.",
          "Obojici su beznačajni čim ih drugi ne vide.",
          "Vjerniku su grijesi kao brdo koje se može srušiti na njega, a velikom grješniku kao mušica koju otjera.",
          "Obojici su dokaz da se ne može popraviti."
        ],
        "correct": 2,
        "ex": "Poređenje upozorava na potcjenjivanje grijeha i njegovih posljedica.",
        "page": 56,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q020"
      },
      {
        "q": "Šta poruka Hasana el-Basrija povezuje s griješenjem?",
        "opts": [
          "Sigurno sticanje časti kroz štetu drugima.",
          "Gubitak vrijednosti kod Boga.",
          "Oslobađanje čovjeka od potrebe da se preispita.",
          "Rast dostojanstva svakim ponavljanjem grijeha."
        ],
        "correct": 1,
        "ex": "Ovaj navod učenjaka pripada odlomku o poniženju zbog grijeha.",
        "page": 57,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q021"
      },
      {
        "q": "Koje dvije poruke sadrži navod Šura, 30?",
        "opts": [
          "Upozorenje na posljedice počinjenih grijeha i podsjećanje da Allah mnogo prašta.",
          "Samo osudu drugih ljudi i odustajanje od vlastitog popravljanja.",
          "Obećanje da svaki postupak ima jednaku posljedicu.",
          "Poziv da se zanemari svaka posljedica jer oprost nije potreban."
        ],
        "correct": 0,
        "ex": "Ajet u lekciji potiče ličnu odgovornost i podsjeća na Allahovo praštanje.",
        "page": 57,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q022"
      },
      {
        "q": "Zašto Allah, prema navodu o neredu na kopnu i moru, daje ljudima da iskuse posljedice svojih postupaka?",
        "opts": [
          "Da bi nastavili isto ponašanje bez razmišljanja.",
          "Da bi potpuno odustali od svakog dobrog djela.",
          "Da bi odgovornost za postupke uvijek prenijeli na druge.",
          "Ne bi li se popravili."
        ],
        "correct": 3,
        "ex": "Završetak navoda daje smjer promjeni ponašanja.",
        "page": 57,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q023"
      },
      {
        "q": "Šta pouka Ebu Hurejre o ptici u gnijezdu govori o nasilju?",
        "opts": [
          "Posljedice nasilja uvijek ostaju samo kod nasilnika.",
          "Životinje nikada nisu pogođene ljudskim postupcima.",
          "Posljedice ljudskog nasilja mogu pogoditi i životinje.",
          "Nasilje postaje prihvatljivo ako se događa daleko od ljudi."
        ],
        "correct": 2,
        "ex": "Rubrika ističe širinu posljedica ljudskih postupaka.",
        "page": 57,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q024"
      },
      {
        "q": "Šta se traži dovom „Bože podigni našu čast...” ?",
        "opts": [
          "Čast kroz ponižavanje drugih i hvalisanje.",
          "Čast kroz pokornost Allahu i zaštita od poniženja kroz griješenje.",
          "Sloboda od svake obaveze prema ljudima.",
          "Materijalna prednost bez odgovornosti za postupke."
        ],
        "correct": 1,
        "ex": "Dova povezuje dostojanstvo s našim odnosom prema Allahu.",
        "page": 57,
        "section": "Pamti i primijeni",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q025"
      },
      {
        "q": "Prijatelj te pozove da lažno svjedočiš protiv drugoga. Koji odgovor primjenjuje poruku lekcije?",
        "opts": [
          "Odbiti laž, reći istinu i razmisliti o šteti koju optužba može izazvati.",
          "Pristati jer prijateljstvo opravdava svaku tvrdnju.",
          "Pristati ako niko ne može dokazati da je tvrdnja lažna.",
          "Ponoviti optužbu i prepustiti drugima sve posljedice."
        ],
        "correct": 0,
        "ex": "Lažno svjedočenje je među velikim grijesima. Može ugroziti čast i prava nedužne osobe.",
        "page": 57,
        "section": "Pitanja za razgovor",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q026"
      },
      {
        "q": "Kako lekcija opisuje grijeh u kršćanstvu?",
        "opts": [
          "Samo kršenje trgovačkog dogovora.",
          "Samo pogrešno pamćenje neke činjenice.",
          "Isključivo povredu propisa o odmoru subotom.",
          "Kršenje Božjih zapovijedi vrijeđanjem Boga i činjenjem zla drugima ili sebi."
        ],
        "correct": 3,
        "ex": "Širi opis u rubrici uključuje djela i nepromišljene misli koje narušavaju moralna načela.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q027"
      },
      {
        "q": "Šta tekst izdvaja kao najveći grijeh za kršćane?",
        "opts": [
          "S ljubavlju pomagati drugima.",
          "Prepoznati vlastitu grešku i tražiti oprost.",
          "Bez ljubavi raditi ono što Bog zapovijedima zahtijeva.",
          "Promisliti o posljedicama prije postupka."
        ],
        "correct": 2,
        "ex": "Rubrika naglašava ljubav u izvršavanju Božijih zahtjeva.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q028"
      },
      {
        "q": "Koji niz sadrži sedam glavnih grijeha u katoličkoj praksi prema lekciji?",
        "opts": [
          "Oholost, škrtost, bludnost, zavist, umjerenost, srditost i lijenost.",
          "Oholost, škrtost, bludnost, zavist, neumjerenost u jelu i piću, srditost i lijenost.",
          "Oholost, darežljivost, bludnost, zavist, neumjerenost, srditost i lijenost.",
          "Oholost, škrtost, bludnost, zavist, neumjerenost, blagost i marljivost."
        ],
        "correct": 1,
        "ex": "Tekst navodi da glavni grijesi stvaraju druge grijehe.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q029"
      },
      {
        "q": "S kojim događajem lekcija povezuje razumijevanje grijeha u judaizmu?",
        "opts": [
          "Sa savezom s Bogom u Sinajskoj pustinji i zapovijedima datim preko Mojsija.",
          "S govorom na Oproštajnom hadžu.",
          "S krojačevom reklamacijom odijela.",
          "S usvajanjem Evropske konvencije."
        ],
        "correct": 0,
        "ex": "Savez uključuje obavezu pridržavanja zapovijedi, uz obećanja Obećane zemlje, zaštite i drugih dobara.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q030"
      },
      {
        "q": "Šta znači Dekalog i kako judaizam u ovoj lekciji opisuje grijeh?",
        "opts": [
          "Sedam glavnih grijeha; grijeh se odnosi isključivo na pojedinca.",
          "Pet dnevnih namaza; grijeh je samo pogrešna procjena.",
          "Zbirka poslovica; grijeh postoji samo kada se javno prizna.",
          "Deset zapovijedi; grijeh je i povreda saveza s Bogom, s osobnom i društvenom dimenzijom."
        ],
        "correct": 3,
        "ex": "Dekalog je osnova Božijih zapovijedi iz opisanog saveza.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q031"
      },
      {
        "q": "Koji niz navodi zabranjene postupke iz prikaza Deset zapovijedi u udžbeniku?",
        "opts": [
          "Idolopoklonstvo, ubistvo, preljuba, krađa, istinito svjedočenje, poslušnost roditeljima, uzaludno izgovaranje Božijeg imena, nesvetkovanje subote, zavidnost i želja za tuđom ženom.",
          "Idolopoklonstvo, ubistvo, preljuba, krađa, lažno svjedočenje, neposlušnost roditeljima, poštovanje Božijeg imena, svetkovanje subote, zavidnost i želja za tuđom ženom.",
          "Idolopoklonstvo, ubistvo, preljuba, krađa, lažno svjedočenje, neposlušnost roditeljima, uzaludno izgovaranje Božijeg imena, nesvetkovanje subote, zavidnost i želja za tuđom ženom.",
          "Idolopoklonstvo, ubistvo, preljuba, krađa, lažno svjedočenje, neposlušnost roditeljima, uzaludno izgovaranje Božijeg imena, nesvetkovanje subote, zahvalnost i pomaganje komšiji."
        ],
        "correct": 2,
        "ex": "Pitanje provjerava prikaz zapovijedi u lekciji na stranici 57.",
        "page": 57,
        "section": "Grijeh i griješenje u drugim religijama",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q032"
      },
      {
        "q": "Na šta usmjerava savjet „Ne gledaj u beznačajnost grijeha...” ?",
        "opts": [
          "Na zanemarivanje postupka koji drugi smatraju sitnim.",
          "Na svijest o tome prema kome griješimo.",
          "Na traženje težeg grijeha kod druge osobe.",
          "Na procjenu grijeha samo prema njegovoj novčanoj vrijednosti."
        ],
        "correct": 1,
        "ex": "Savjet poziva na odgovornost prema Allahu umjesto potcjenjivanja vlastitog postupka.",
        "page": 58,
        "section": "Savjeti učenjaka",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q033"
      },
      {
        "q": "Koju praktičnu odluku potiče savjet da je klonjenje od grijeha lakše nego traženje oprosta?",
        "opts": [
          "Prepoznati iskušenje i odustati od lošeg postupka prije nego ga učinimo.",
          "Namjerno griješiti uz plan da kasnije izgovorimo molbu.",
          "Prestati tražiti oprost za već učinjeni grijeh.",
          "Sačekati da posljedice pogode drugoga pa tek onda odlučiti."
        ],
        "correct": 0,
        "ex": "Savjet naglašava sprečavanje lošeg postupka.",
        "page": 58,
        "section": "Savjeti učenjaka",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q034"
      },
      {
        "q": "Učenik bježi s časova i zanemaruje učenje, pa dobije loše ocjene. Šta su loše ocjene u ovom primjeru?",
        "opts": [
          "Naziv za lažno svjedočenje.",
          "Dokaz da svaka greška mora biti širk.",
          "Dobro djelo kojim se uklanja odgovornost.",
          "Posljedica navedenih postupaka."
        ],
        "correct": 3,
        "ex": "Tabela traži razlikovanje ponašanja i posljedica uz obrazloženje konkretnog primjera.",
        "page": 58,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q035"
      },
      {
        "q": "Kako postupiti kada se tvoja procjena primjera iz tabele razlikuje od procjene druga?",
        "opts": [
          "Prepisati isti odgovor bez razgovora o razlozima.",
          "Odbaciti svako tuđe objašnjenje prije nego ga čuješ.",
          "Objasniti razloge, saslušati druga, predstaviti njegove rezultate i donijeti zajednički zaključak.",
          "Svaki problem s novcem automatski označiti kao grijeh."
        ],
        "correct": 2,
        "ex": "Uputa podstiče argumentiran razgovor. Za procjenu su važne okolnosti postupka.",
        "page": 58,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q036"
      },
      {
        "q": "Šta treba prikazati Vennovim dijagramom iz zadatka?",
        "opts": [
          "Isključivo redoslijed stihova ilahije.",
          "Sličnosti i razlike u doživljavanju grijeha u islamu, kršćanstvu i judaizmu.",
          "Samo broj gradova spomenutih u priči.",
          "Samo jednu listu bez poređenja religija."
        ],
        "correct": 1,
        "ex": "Zajedničke i posebne osobine raspoređuju se u odgovarajuće dijelove dijagrama.",
        "page": 58,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q037"
      },
      {
        "q": "Kome se obraća ilahija i kakvu poruku povezuje sa svijetom koji posmatramo?",
        "opts": [
          "Milostivom Gospodaru; u svijetu prepoznaje dokaze Njegove moći i traži Njegovu milost.",
          "Krojaču; traži samo popravku pogrešnog kroja.",
          "Ljudima; tvrdi da duša ne treba milost.",
          "Imamu Maliku; govori samo o vrijednosti zanata."
        ],
        "correct": 0,
        "ex": "Stihovi povezuju priznanje grijeha s obraćanjem Allahu.",
        "page": 59,
        "section": "Ilahija Milostivi Gospodaru",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q038"
      },
      {
        "q": "Koje se riječi ponavljaju u refrenu i povezuju s prolaznošću života?",
        "opts": [
          "Tri puta mjeri, jednom reži.",
          "Klonjenje od grijeha je lakše.",
          "Ne gledaj u beznačajnost grijeha.",
          "La ilahe illallah."
        ],
        "correct": 3,
        "ex": "Razgovor uz ilahiju upućuje na riječi vjernika kojima se završava život na ovom svijetu.",
        "page": 59,
        "section": "Ilahija Milostivi Gospodaru",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q039"
      },
      {
        "q": "Koji pristup najbolje odgovara analizi omiljenog filma ili vijesti iz novina?",
        "opts": [
          "Prepisati naslov i izostaviti postupke likova.",
          "Svaku teškoću lika proglasiti dokazom njegovog grijeha.",
          "Prepoznati greške i grijehe, opisati posljedice i povezati pouku s vlastitim životom.",
          "Procijeniti samo koliko je priča zabavna."
        ],
        "correct": 2,
        "ex": "Zadaća traži razmišljanje o konkretnim postupcima i posljedicama, a nudi i igrokaz, crtež i pjesmu.",
        "page": 59,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "greske-grijesi-posljedice-q040"
      }
    ],
    "exercises": [
      {
        "title": "Mjera i oprez",
        "kind": "Poslovica",
        "source": "Bogobojazni krojač · str. 55",
        "parts": [
          "Tri",
          "puta",
          "mjeri,",
          "jednom",
          "reži."
        ],
        "clozeWords": [
          "mjeri",
          "reži"
        ],
        "id": "greske-grijesi-posljedice-s001",
        "clozeId": "greske-grijesi-posljedice-d001"
      },
      {
        "title": "Grijeh i nemir duše",
        "kind": "Hadis",
        "source": "Lijepo je znati i ovo · str. 56",
        "parts": [
          "Grijeh",
          "je",
          "ono",
          "što",
          "te",
          "peče,",
          "i",
          "ne",
          "da",
          "ti",
          "mira",
          "u",
          "duši",
          "a",
          "što",
          "bi",
          "ti",
          "želio",
          "sakriti",
          "od",
          "svijeta."
        ],
        "clozeWords": [
          "peče",
          "mira",
          "duši",
          "sakriti",
          "svijeta"
        ],
        "id": "greske-grijesi-posljedice-s002",
        "clozeId": "greske-grijesi-posljedice-d002"
      },
      {
        "title": "Oprost i ponavljanje grijeha",
        "kind": "Hadiska poruka",
        "source": "Lijepo je znati i ovo · str. 56",
        "parts": [
          "Nema",
          "velikog",
          "grijeha",
          "uz",
          "traženje",
          "oprosta",
          "niti",
          "malog",
          "uz",
          "njegovo",
          "ponavljanje."
        ],
        "clozeWords": [
          "velikog",
          "oprosta",
          "malog",
          "ponavljanje"
        ],
        "id": "greske-grijesi-posljedice-s003",
        "clozeId": "greske-grijesi-posljedice-d003"
      },
      {
        "title": "Najveći veliki grijesi",
        "kind": "Hadis · odlomak",
        "source": "Predaja Ebu Bekra, r.a. · str. 56",
        "parts": [
          "Da",
          "vam",
          "kažem",
          "najveće",
          "velike",
          "grijehe?",
          "Pripisati",
          "Allahu",
          "druga,",
          "neposlušnost",
          "roditeljima",
          "i",
          "lažno",
          "svjedočenje."
        ],
        "clozeWords": [
          "druga",
          "neposlušnost",
          "roditeljima",
          "lažno",
          "svjedočenje"
        ],
        "id": "greske-grijesi-posljedice-s004",
        "clozeId": "greske-grijesi-posljedice-d004"
      },
      {
        "title": "Sedam opasnih grijeha",
        "kind": "Sadržaj hadisa prepričan u udžbeniku",
        "source": "Lijepo je znati i ovo · str. 56",
        "parts": [
          "širk,",
          "sihr,",
          "bespravno",
          "ubijanje,",
          "bespravno",
          "trošenje",
          "imetka",
          "siročeta,",
          "korištenje",
          "kamate,",
          "bježanje",
          "s",
          "bojnog",
          "polja",
          "i",
          "potvora",
          "čestitih",
          "nedužnih,",
          "udatih",
          "vjernica."
        ],
        "clozeWords": [
          "širk",
          "sihr",
          "ubijanje",
          "trošenje",
          "siročeta",
          "kamate",
          "bježanje",
          "bojnog",
          "potvora",
          "čestitih",
          "nedužnih"
        ],
        "id": "greske-grijesi-posljedice-s005",
        "clozeId": "greske-grijesi-posljedice-d005"
      },
      {
        "title": "Pripisivanje druga Allahu",
        "kind": "Kur’anski navod",
        "source": "Lijepo je znati i ovo · str. 56",
        "parts": [
          "Allah",
          "neće",
          "oprostiti",
          "da",
          "se",
          "Njemu",
          "pripisuje",
          "drug,",
          "a",
          "oprostit",
          "će",
          "kome",
          "hoće",
          "druge",
          "grijehe",
          "osim",
          "toga."
        ],
        "clozeWords": [
          "oprostiti",
          "pripisuje",
          "drug",
          "oprostit",
          "grijehe"
        ],
        "id": "greske-grijesi-posljedice-s006",
        "clozeId": "greske-grijesi-posljedice-d006"
      },
      {
        "title": "Grijeh, pokajanje i srce",
        "kind": "Hadis · dio",
        "source": "Predaja Ebu Hurejre, r.a. · str. 56",
        "parts": [
          "Kada",
          "čovjek",
          "pogriješi,",
          "na",
          "njegovo",
          "srce",
          "stavi",
          "se",
          "tamna",
          "mrlja",
          "pa",
          "ako",
          "se",
          "pokaje,",
          "odustane",
          "od",
          "tog",
          "grijeha",
          "i",
          "zamoli",
          "za",
          "oprost,",
          "oslobodi",
          "se",
          "njegovo",
          "srce",
          "i",
          "ono",
          "postane",
          "čisto.",
          "Ako",
          "se,",
          "pak,",
          "vrati",
          "griješenju,",
          "crnilo",
          "na",
          "srcu",
          "se",
          "povećava",
          "dok",
          "srce",
          "u",
          "potpunosti",
          "ne",
          "potamni."
        ],
        "clozeWords": [
          "pogriješi",
          "tamna",
          "mrlja",
          "pokaje",
          "odustane",
          "zamoli",
          "oprost",
          "čisto",
          "crnilo",
          "povećava",
          "potamni"
        ],
        "id": "greske-grijesi-posljedice-s007",
        "clozeId": "greske-grijesi-posljedice-d007"
      },
      {
        "title": "Postupci prekrivaju srca",
        "kind": "Kur’anski navod u hadisu",
        "source": "Lijepo je znati i ovo · str. 56",
        "parts": [
          "A",
          "nije",
          "tako!",
          "Ono",
          "što",
          "su",
          "radili",
          "prekrilo",
          "je",
          "srca",
          "njihova."
        ],
        "clozeWords": [
          "radili",
          "prekrilo",
          "srca"
        ],
        "id": "greske-grijesi-posljedice-s008",
        "clozeId": "greske-grijesi-posljedice-d008"
      },
      {
        "title": "Hadis o srcu s kur’anskim navodom",
        "kind": "Hadis · cijeli navod",
        "source": "Predaja Ebu Hurejre, r.a. · str. 56",
        "parts": [
          "Kada",
          "čovjek",
          "pogriješi,",
          "na",
          "njegovo",
          "srce",
          "stavi",
          "se",
          "tamna",
          "mrlja",
          "pa",
          "ako",
          "se",
          "pokaje,",
          "odustane",
          "od",
          "tog",
          "grijeha",
          "i",
          "zamoli",
          "za",
          "oprost,",
          "oslobodi",
          "se",
          "njegovo",
          "srce",
          "i",
          "ono",
          "postane",
          "čisto.",
          "Ako",
          "se,",
          "pak,",
          "vrati",
          "griješenju,",
          "crnilo",
          "na",
          "srcu",
          "se",
          "povećava",
          "dok",
          "srce",
          "u",
          "potpunosti",
          "ne",
          "potamni.",
          "To",
          "je",
          "nečistoća",
          "srca",
          "koju",
          "je",
          "Uzvišeni",
          "Allah",
          "spomenuo",
          "u",
          "Kur’anu",
          "riječima:",
          "A",
          "nije",
          "tako!",
          "Ono",
          "što",
          "su",
          "radili",
          "prekrilo",
          "je",
          "srca",
          "njihova."
        ],
        "clozeWords": [
          "pogriješi",
          "tamna",
          "mrlja",
          "pokaje",
          "odustane",
          "zamoli",
          "oprost",
          "čisto",
          "crnilo",
          "povećava",
          "potamni",
          "nečistoća",
          "radili",
          "prekrilo"
        ],
        "id": "greske-grijesi-posljedice-s009",
        "clozeId": "greske-grijesi-posljedice-d009"
      },
      {
        "title": "Svjetlost znanja",
        "kind": "Savjet imama Malika",
        "source": "Pamti i primijeni · str. 56",
        "parts": [
          "Ja",
          "vidim",
          "da",
          "je",
          "Uzvišeni",
          "Allah,",
          "dž.š.,",
          "ubacio",
          "u",
          "tvoje",
          "srce",
          "nur,",
          "svjetlost",
          "pa",
          "nemoj",
          "ga",
          "utrnuti",
          "tminom",
          "grijeha."
        ],
        "clozeWords": [
          "nur",
          "svjetlost",
          "utrnuti",
          "tminom",
          "grijeha"
        ],
        "id": "greske-grijesi-posljedice-s010",
        "clozeId": "greske-grijesi-posljedice-d010"
      },
      {
        "title": "Grijesi i nafaka",
        "kind": "Hadis",
        "source": "Pamti i primijeni · str. 56",
        "parts": [
          "Čovjek",
          "može",
          "biti",
          "lišen",
          "nafake",
          "zbog",
          "grijeha",
          "koje",
          "čini."
        ],
        "clozeWords": [
          "lišen",
          "nafake",
          "grijeha"
        ],
        "id": "greske-grijesi-posljedice-s011",
        "clozeId": "greske-grijesi-posljedice-d011"
      },
      {
        "title": "Bogobojaznost i izlaz iz tegobe",
        "kind": "Ajet · odlomak",
        "source": "Et-Talak, 2–3 · str. 56",
        "parts": [
          "Ko",
          "bude",
          "bogobojazan,",
          "Allah,",
          "dž.š.,",
          "će",
          "mu",
          "dati",
          "izlaz,",
          "iz",
          "tegobe,",
          "i",
          "dat",
          "će",
          "mu",
          "nafaku",
          "odakle",
          "se",
          "i",
          "ne",
          "nada."
        ],
        "clozeWords": [
          "bogobojazan",
          "izlaz",
          "tegobe",
          "nafaku",
          "nada"
        ],
        "id": "greske-grijesi-posljedice-s012",
        "clozeId": "greske-grijesi-posljedice-d012"
      },
      {
        "title": "Otvoreno griješenje",
        "kind": "Hadis",
        "source": "Pamti i primijeni · str. 56",
        "parts": [
          "Svi",
          "moji",
          "sljedbenici",
          "su",
          "sačuvani",
          "osim",
          "onih",
          "što",
          "otvoreno",
          "grijehe",
          "čine."
        ],
        "clozeWords": [
          "sljedbenici",
          "sačuvani",
          "otvoreno",
          "grijehe"
        ],
        "id": "greske-grijesi-posljedice-s013",
        "clozeId": "greske-grijesi-posljedice-d013"
      },
      {
        "title": "Brdo i mušica",
        "kind": "Hadis",
        "source": "Pamti i primijeni · str. 56–57",
        "parts": [
          "Vjernik",
          "i",
          "pravi",
          "musliman",
          "smatra",
          "svoje",
          "grijehe",
          "kao",
          "brdo",
          "za",
          "koje",
          "se",
          "boji",
          "da",
          "se",
          "na",
          "njega",
          "ne",
          "svali,",
          "a",
          "veliki",
          "grješnik",
          "smatra",
          "svoje",
          "grijehe",
          "kao",
          "mušicu,",
          "koja",
          "mu",
          "padne",
          "na",
          "nos,",
          "mahne",
          "rukom",
          "i",
          "ona",
          "odleti."
        ],
        "clozeWords": [
          "Vjernik",
          "brdo",
          "boji",
          "svali",
          "grješnik",
          "mušicu",
          "nos",
          "rukom",
          "odleti"
        ],
        "id": "greske-grijesi-posljedice-s014",
        "clozeId": "greske-grijesi-posljedice-d014"
      },
      {
        "title": "Vrijednost kod Boga",
        "kind": "Pouka Hasana el-Basrija",
        "source": "Pamti i primijeni · str. 57",
        "parts": [
          "Grješnici",
          "su",
          "kod",
          "Boga",
          "vrijednost",
          "izgubili,",
          "jer",
          "da",
          "imaju",
          "kod",
          "Boga",
          "vrijednost,",
          "On",
          "bi",
          "ih",
          "zaštitio",
          "od",
          "grijeha."
        ],
        "clozeWords": [
          "Grješnici",
          "izgubili",
          "zaštitio",
          "grijeha"
        ],
        "id": "greske-grijesi-posljedice-s015",
        "clozeId": "greske-grijesi-posljedice-d015"
      },
      {
        "title": "Posljedice i praštanje",
        "kind": "Ajet",
        "source": "Šura, 30 · str. 57",
        "parts": [
          "Kakva",
          "god",
          "vas",
          "nesreća",
          "zadesi,",
          "to",
          "je",
          "zbog",
          "grijehova",
          "koje",
          "ste",
          "zaradili,",
          "a",
          "Allah,",
          "dž.š.,",
          "mnogo",
          "prašta."
        ],
        "clozeWords": [
          "nesreća",
          "grijehova",
          "zaradili",
          "prašta"
        ],
        "id": "greske-grijesi-posljedice-s016",
        "clozeId": "greske-grijesi-posljedice-d016"
      },
      {
        "title": "Nered na kopnu i moru",
        "kind": "Kur’anski navod",
        "source": "Pamti i primijeni · str. 57",
        "parts": [
          "Nered",
          "se",
          "pojavio",
          "na",
          "kopnu",
          "i",
          "moru,",
          "jer",
          "je",
          "svijet",
          "to",
          "ružnim",
          "postupkom",
          "zaradio,",
          "Allah,",
          "dž.š.,",
          "hoće",
          "da",
          "iskuse",
          "posljedice",
          "zbog",
          "onoga",
          "što",
          "rade,",
          "ne",
          "bi",
          "li",
          "se",
          "popravili."
        ],
        "clozeWords": [
          "Nered",
          "kopnu",
          "moru",
          "postupkom",
          "iskuse",
          "posljedice",
          "popravili"
        ],
        "id": "greske-grijesi-posljedice-s017",
        "clozeId": "greske-grijesi-posljedice-d017"
      },
      {
        "title": "Ptica i nasilje",
        "kind": "Pouka Ebu Hurejre",
        "source": "Pamti i primijeni · str. 57",
        "parts": [
          "I",
          "ptica",
          "u",
          "svome",
          "gnijezdu",
          "strada",
          "od",
          "nasilja",
          "nasilnika."
        ],
        "clozeWords": [
          "ptica",
          "gnijezdu",
          "nasilja"
        ],
        "id": "greske-grijesi-posljedice-s018",
        "clozeId": "greske-grijesi-posljedice-d018"
      },
      {
        "title": "Dova za čast i pokornost",
        "kind": "Dova",
        "source": "Pamti i primijeni · str. 57",
        "parts": [
          "Bože",
          "podigni",
          "našu",
          "čast",
          "tako",
          "što",
          "ćemo",
          "Tebi",
          "pokorni",
          "biti",
          "i",
          "nemoj",
          "nas",
          "poniziti",
          "tako",
          "što",
          "ćemo",
          "Tebi",
          "griješiti."
        ],
        "clozeWords": [
          "podigni",
          "čast",
          "pokorni",
          "poniziti",
          "griješiti"
        ],
        "id": "greske-grijesi-posljedice-s019",
        "clozeId": "greske-grijesi-posljedice-d019"
      },
      {
        "title": "Prema kome griješiš",
        "kind": "Savjet učenjaka",
        "source": "Savjeti učenjaka · str. 58",
        "parts": [
          "Ne",
          "gledaj",
          "u",
          "beznačajnost",
          "grijeha,",
          "nego",
          "gledaj",
          "prema",
          "kome",
          "griješiš!"
        ],
        "clozeWords": [
          "beznačajnost",
          "griješiš"
        ],
        "id": "greske-grijesi-posljedice-s020",
        "clozeId": "greske-grijesi-posljedice-d020"
      },
      {
        "title": "Klonjenje od grijeha",
        "kind": "Savjet učenjaka",
        "source": "Savjeti učenjaka · str. 58",
        "parts": [
          "Klonjenje",
          "od",
          "grijeha",
          "je",
          "lakše",
          "nego",
          "traženje",
          "oprosta!"
        ],
        "clozeWords": [
          "Klonjenje",
          "lakše",
          "oprosta"
        ],
        "id": "greske-grijesi-posljedice-s021",
        "clozeId": "greske-grijesi-posljedice-d021"
      },
      {
        "title": "Milostivi Gospodaru · strofa 1",
        "kind": "Ilahija · strofa s refrenom",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "Milostivi",
          "Gospodaru,",
          "rizničaru",
          "duše",
          "moje,",
          "Teški",
          "grijesi",
          "kad",
          "se",
          "zbroje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "id": "greske-grijesi-posljedice-s022",
        "clozeId": "greske-grijesi-posljedice-d022"
      },
      {
        "title": "Milostivi Gospodaru · strofa 2",
        "kind": "Ilahija · strofa s refrenom",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "Ovaj",
          "dunja",
          "kad",
          "pogledam,",
          "dokazi",
          "su",
          "moći",
          "Tvoje,",
          "Gr’ješno",
          "gazim",
          "pute",
          "svoje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "id": "greske-grijesi-posljedice-s023",
        "clozeId": "greske-grijesi-posljedice-d023"
      },
      {
        "title": "Milostivi Gospodaru · strofa 3",
        "kind": "Ilahija · strofa s refrenom",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "U",
          "obzorja",
          "i",
          "sutone,",
          "kada",
          "šapću",
          "usne",
          "moje,",
          "I",
          "milosti",
          "traže",
          "Tvoje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "id": "greske-grijesi-posljedice-s024",
        "clozeId": "greske-grijesi-posljedice-d024"
      },
      {
        "title": "Milostivi Gospodaru · strofa 4",
        "kind": "Ilahija · strofa s refrenom",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "U",
          "srce",
          "ga",
          "moje",
          "smjesti,",
          "k’o",
          "dunjaluk",
          "veliko",
          "je,",
          "Jer",
          "sve",
          "tako",
          "prolazno",
          "je,",
          "meni",
          "samo",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "id": "greske-grijesi-posljedice-s025",
        "clozeId": "greske-grijesi-posljedice-d025"
      },
      {
        "title": "Milostivi Gospodaru · strofa 5",
        "kind": "Ilahija · strofa s refrenom",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "Kad",
          "osjeti",
          "duša",
          "kraj",
          "i",
          "shvati",
          "sve",
          "prolazno",
          "je,",
          "Valja",
          "mrijet’",
          "gotovo",
          "je,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "id": "greske-grijesi-posljedice-s026",
        "clozeId": "greske-grijesi-posljedice-d026"
      },
      {
        "title": "Milostivi Gospodaru · cijela ilahija",
        "kind": "Ilahija",
        "source": "Milostivi Gospodaru · str. 59",
        "parts": [
          "Milostivi",
          "Gospodaru,",
          "rizničaru",
          "duše",
          "moje,",
          "Teški",
          "grijesi",
          "kad",
          "se",
          "zbroje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah.",
          "Ovaj",
          "dunja",
          "kad",
          "pogledam,",
          "dokazi",
          "su",
          "moći",
          "Tvoje,",
          "Gr’ješno",
          "gazim",
          "pute",
          "svoje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah.",
          "U",
          "obzorja",
          "i",
          "sutone,",
          "kada",
          "šapću",
          "usne",
          "moje,",
          "I",
          "milosti",
          "traže",
          "Tvoje,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah.",
          "U",
          "srce",
          "ga",
          "moje",
          "smjesti,",
          "k’o",
          "dunjaluk",
          "veliko",
          "je,",
          "Jer",
          "sve",
          "tako",
          "prolazno",
          "je,",
          "meni",
          "samo",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah.",
          "Kad",
          "osjeti",
          "duša",
          "kraj",
          "i",
          "shvati",
          "sve",
          "prolazno",
          "je,",
          "Valja",
          "mrijet’",
          "gotovo",
          "je,",
          "jedino",
          "što",
          "ostalo",
          "je",
          "La",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah,",
          "Allah,",
          "Allah,",
          "hu",
          "Allah,",
          "la",
          "ilahe",
          "illallah,",
          "la",
          "ilahe",
          "illallah."
        ],
        "clozeWords": [
          "rizničaru",
          "duše",
          "Teški",
          "grijesi",
          "dokazi",
          "moći",
          "obzorja",
          "sutone",
          "usne",
          "milosti",
          "smjesti",
          "dunjaluk",
          "osjeti",
          "shvati",
          "mrijet"
        ],
        "id": "greske-grijesi-posljedice-s027",
        "clozeId": "greske-grijesi-posljedice-d027"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja s naglaskom na ajete, hadise, pokajanje i posljedice postupaka. Dva pitanja o ilahiji, šest o kršćanstvu i judaizmu te izričita provjera pojmova greška i grijeh.",
    "notes": [
      [
        "Greška i grijeh · str. 55",
        "Greška je pogrešna akcija ili tvrdnja nastala zbog loše procjene, nedovoljnog znanja ili nepažnje. Grijeh je kršenje moralnih ili religijskih normi i zakona. Krojačev primjer potiče preispitivanje vlastitog rada i ibadeta."
      ],
      [
        "Pokajanje i srce · str. 56",
        "Hadiske poruke upozoravaju na nemir savjesti, ponavljanje grijeha i tamnu mrlju na srcu. Za čišćenje srca navode pokajanje, odustajanje od grijeha i molbu za oprost. Širk je pripisivanje druga Allahu. Posebno su istaknuti neposlušnost roditeljima i lažno svjedočenje."
      ],
      [
        "Sedam opasnih grijeha · str. 56",
        "Širk, sihr, bespravno ubijanje, bespravno trošenje imetka siročeta, korištenje kamate, bježanje s bojnog polja i potvora čestitih nedužnih udatih vjernica. Razmisli kako ove zabrane štite život, imetak, čast i odnos prema Allahu."
      ],
      [
        "Poruke o posljedicama · str. 56–57",
        "Lekcija povezuje griješenje s gubitkom svjetlosti znanja, umanjenjem nafake, navikavanjem na grijeh, potcjenjivanjem opasnosti, gubitkom časti i neredom. Ajet Et-Talak, 2–3 donosi poruku o izlazu iz tegobe i nafaki. Navod o neredu poziva ljude da se poprave. Dova traži čast kroz pokornost Allahu."
      ],
      [
        "Kršćanstvo i judaizam · str. 57",
        "Kršćanski opis grijeha uključuje kršenje Božijih zapovijedi i činjenje zla drugima ili sebi, uz važnost ljubavi. Sedam glavnih grijeha su oholost, škrtost, bludnost, zavist, neumjerenost u jelu i piću, srditost i lijenost. U judaizmu je grijeh i povreda saveza s Bogom, s osobnom i društvenom dimenzijom. Dekalog znači Deset zapovijedi."
      ],
      [
        "Primjena i poruka ilahije · str. 58–59",
        "U tabeli razlikuj postupak i posljedicu uz objašnjenje okolnosti. S drugom uporedi razloge odluke, a Vennovim dijagramom prikaži religijske sličnosti i razlike. Savjeti učenjaka potiču čuvanje od grijeha. Ilahija se obraća Milostivom Gospodaru, traži Njegovu milost i podsjeća na prolaznost života."
      ]
    ],
    "note": "Hadiske poruke, pouke učenjaka i prepričani sadržaj hadisa označeni su prema udžbeniku. Ilahija je dostupna po strofama i u cijelosti. Očita štamparska greška „mušic” ispravljena je u „mušicu”; Allahovo ime i zamjenice koje se odnose na Njega prikazuju se velikim slovom."
  },
  {
    "id": "priznanje-vlastita-odgovornost",
    "title": "Priznanje i vlastita odgovornost",
    "pages": "60–63",
    "questions": [
      {
        "q": "Ko su „najbolji od grješnika” prema uvodnom hadisu?",
        "opts": [
          "Oni koji uvijek pronađu opravdanje.",
          "Oni čije greške niko nije otkrio.",
          "Oni koji se kaju.",
          "Oni koji odgovornost prenose na druge."
        ],
        "correct": 2,
        "ex": "Hadis ohrabruje čovjeka da prepozna grijeh i pokaje se.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": false,
        "id": "priznanje-vlastita-odgovornost-q001"
      },
      {
        "q": "Kako tevba pomaže prihvatanju vlastite odgovornosti?",
        "opts": [
          "Omogućava da zanemarimo posljedice postupaka.",
          "Potiče priznanje učinjenog, svijest o nedostacima i traženje oprosta ili halala.",
          "Prebacuje našu odgovornost na ljude koji su nas savjetovali.",
          "Oslobađa nas potrebe da išta promijenimo."
        ],
        "correct": 1,
        "ex": "Pokajanje u lekciji uključuje suočavanje sa sobom i namjeru popravljanja.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": false,
        "id": "priznanje-vlastita-odgovornost-q002"
      },
      {
        "q": "Koja tri uvjeta tevbe navodi lekcija?",
        "opts": [
          "Odmah prestati s grijehom, srcem se kajati i čvrsto odlučiti da mu se ne vratimo.",
          "Sakriti grijeh, zaboraviti ga i promijeniti društvo.",
          "Priznati grijeh, nastaviti ga i čekati bolju priliku za promjenu.",
          "Osjećati stid, tražiti pohvalu i prepustiti drugima odluku."
        ],
        "correct": 0,
        "ex": "Svaki od tri uvjeta odnosi se na stvarnu promjenu čovjekovog odnosa prema grijehu.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q003"
      },
      {
        "q": "Koji dodatni uvjet vrijedi kada smo grijehom nanijeli štetu drugom čovjeku?",
        "opts": [
          "Samo drugima ispričati šta se dogodilo.",
          "Sačekati da oštećeni zaboravi događaj.",
          "Umjesto nadoknade tražiti da nas odmah pohvali.",
          "Nadoknaditi nanesenu štetu tom čovjeku."
        ],
        "correct": 3,
        "ex": "Uz tri uvjeta tevbe, lekcija posebno navodi popravljanje štete učinjene drugoj osobi.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q004"
      },
      {
        "q": "Čovjek se kaje, ali namjerava nastaviti isti grijeh. Koji uvjet time izostaje?",
        "opts": [
          "Obaveza da o grijehu obavijesti cijelu zajednicu.",
          "Obaveza da broji tuđe greške.",
          "Čvrsta odluka da se više ne vrati grijehu.",
          "Uvjet da nikada ranije nije pogriješio."
        ],
        "correct": 2,
        "ex": "Prema lekciji, izostanak jednog od uvjeta čini tevbu neispravnom.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q005"
      },
      {
        "q": "Šta navod o ljudima koji se „ubrzo pokaju” poručuje o vremenu pokajanja?",
        "opts": [
          "Pokajanje treba ostaviti za posljednji trenutak.",
          "Pokajanju treba pristupiti bez odgađanja do približavanja smrti.",
          "Dovoljno je planirati pokajanje i nastaviti loša djela.",
          "Vrijeme pokajanja uopće nije povezano s našom odlukom."
        ],
        "correct": 1,
        "ex": "Navod upozorava na nastavljanje loših djela uz odgađanje priznanja i promjene.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q006"
      },
      {
        "q": "Kakvu praksu Poslanika u vezi s tevbom i istigfarom ističe uvodni tekst?",
        "opts": [
          "Svakodnevno ih je činio više od stotinu puta.",
          "Činio ih je samo pred putovanje.",
          "Učio ih je samo kada to drugi zatraže.",
          "Smatrao je da ih treba odgađati do starosti."
        ],
        "correct": 0,
        "ex": "Njegov primjer u lekciji potiče redovno obraćanje Allahu.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q007"
      },
      {
        "q": "Koju nadu pruža navod En-Nisa’, 110 onome ko je učinio zlo pa zamoli oprost?",
        "opts": [
          "Ne mora priznati nijedan svoj postupak.",
          "Svako drugo djelo postaje nepotrebno.",
          "Može zahtijevati da drugi nose njegove posljedice.",
          "Naći će da Allah prašta i da je milostiv."
        ],
        "correct": 3,
        "ex": "Ajet povezuje traženje oprosta s Allahovim praštanjem i milošću.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q008"
      },
      {
        "q": "S kojim ciljem En-Nur, 31 poziva vjernike da se svi pokaju Allahu?",
        "opts": [
          "Da se uzdignu iznad svih drugih ljudi.",
          "Da više ne moraju razmišljati o obavezama.",
          "Da postignu ono što žele, odnosno uspjeh.",
          "Da izbjegnu svaki razgovor o svojim djelima."
        ],
        "correct": 2,
        "ex": "Lekcija tevbu povezuje s uspjehom na ovom i budućem svijetu.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q009"
      },
      {
        "q": "Koje ljude Allah voli prema El-Bekare, 222?",
        "opts": [
          "One koji samo drugima nabrajaju greške.",
          "One koji se mnogo kaju i one koji se mnogo čiste.",
          "One koji obećavaju bez namjere da ispune.",
          "One koji prikrivaju odgovornost novim lažima."
        ],
        "correct": 1,
        "ex": "Navod zajedno ističe pokajanje i čistoću.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q010"
      },
      {
        "q": "Koje blagodati navod iz sure Hud povezuje s traženjem oprosta i pokajanjem?",
        "opts": [
          "Obilnu kišu i povećanje snage.",
          "Pravo da zanemarimo tuđi imetak.",
          "Oslobađanje od svih obećanja.",
          "Sigurnost da nam trud više neće trebati."
        ],
        "correct": 0,
        "ex": "Lekcija ovaj navod povezuje s bereketom. Ispravna oznaka navedenog odlomka je Hud, 52.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q011"
      },
      {
        "q": "Šta El-Furkan, 70 poručuje onima koji se pokaju i dobra djela čine?",
        "opts": [
          "Treba da zauvijek odustanu od nade.",
          "Samo riječi zamjenjuju sva buduća dobra djela.",
          "Treba da uporno razmišljaju o tuđim grijesima.",
          "Allah će njihova loša djela u dobra promijeniti."
        ],
        "correct": 3,
        "ex": "U navodu su pokajanje i činjenje dobrih djela povezani s Allahovim praštanjem.",
        "page": 60,
        "section": "Priznanje, tevba i vlastita odgovornost",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q012"
      },
      {
        "q": "Kako lekcija opisuje naš odnos prema pitanju je li tevba primljena?",
        "opts": [
          "Osjećaj olakšanja daje nam potpuno znanje o Allahovoj odluci.",
          "Tuđe pohvale jedini su dokaz primljene tevbe.",
          "Iskreno se nadamo njenom primanju i možemo primijetiti promjene nabolje u sebi.",
          "Nema smisla nadati se niti popravljati ponašanje."
        ],
        "correct": 2,
        "ex": "Tekst razlikuje iskrenu nadu i primjetne promjene od sigurnog znanja o primanju tevbe.",
        "page": 61,
        "section": "Promjena nakon tevbe",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q013"
      },
      {
        "q": "Koja promjena odgovara opisu osobe poslije iskrenog pokajanja?",
        "opts": [
          "Povećava oholost jer se smatra boljom od svih.",
          "Poniznija je, smirenija, spominje Allaha i pomaže drugima da napuste grijehe.",
          "Zavidi drugima i više ih ponižava.",
          "Prestaje se preispitivati jer misli da više ne može pogriješiti."
        ],
        "correct": 1,
        "ex": "Promjene uključuju i oslobađanje od oholosti i zavisti.",
        "page": 61,
        "section": "Promjena nakon tevbe",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q014"
      },
      {
        "q": "Šta znači tevba?",
        "opts": [
          "Pokajanje.",
          "Blagoslov i izobilje.",
          "Licemjerstvo i dvoličnost.",
          "Obaveza povjerena drugome."
        ],
        "correct": 0,
        "ex": "Značenje je preuzeto iz pojmovnika na stranici 61.",
        "page": 61,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q015"
      },
      {
        "q": "Šta znači istigfar?",
        "opts": [
          "Prepričavanje tuđih grešaka.",
          "Povećanje imetka.",
          "Odgoda obećanja.",
          "Traženje oprosta."
        ],
        "correct": 3,
        "ex": "Pojmovnik razlikuje tevbu, pokajanje, i istigfar, traženje oprosta.",
        "page": 61,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q016"
      },
      {
        "q": "Šta znači bereket prema pojmovniku?",
        "opts": [
          "Licemjer, dvoličnjak.",
          "Traženje oprosta.",
          "Blagoslov, izobilje.",
          "Čvrsta odluka o povratku grijehu."
        ],
        "correct": 2,
        "ex": "U lekciji se bereket navodi među dobrima povezanim s tevbom.",
        "page": 61,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q017"
      },
      {
        "q": "Šta znači munafik?",
        "opts": [
          "Onaj koji nadoknađuje štetu.",
          "Licemjer, dvoličnjak.",
          "Osoba koja iskreno priznaje grešku.",
          "Čovjek koji ispunjava povjerenje."
        ],
        "correct": 1,
        "ex": "Pojam se zatim povezuje s hadisom o laži, iznevjerenom obećanju i povjerenju.",
        "page": 61,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q018"
      },
      {
        "q": "Na šta poziva En-Nahl, 91?",
        "opts": [
          "Da ispunjavamo obaveze na koje smo se Allahovim imenom obavezali.",
          "Da obećavamo i ono što ne namjeravamo ispuniti.",
          "Da odgovornost za obećanje prepustimo drugome.",
          "Da se obaveze sjetimo samo ako nas neko pohvali."
        ],
        "correct": 0,
        "ex": "Ajet povezuje izgovorenu obavezu s njenim izvršenjem.",
        "page": 61,
        "section": "Savjet iz Kur’ana i hadisa",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q019"
      },
      {
        "q": "Koji nesklad osuđuje navod Es-Saff, 2–3?",
        "opts": [
          "Da priznamo grešku i pokušamo je popraviti.",
          "Da tražimo savjet prije odluke.",
          "Da iskreno kažemo kako ne znamo odgovor.",
          "Da jedno govorimo, a drugo radimo."
        ],
        "correct": 3,
        "ex": "Navod ističe odgovornost da riječi prate djela.",
        "page": 61,
        "section": "Savjet iz Kur’ana i hadisa",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q020"
      },
      {
        "q": "Šta Ez-Zumer, 53 poručuje onima koji su se prema sebi ogriješili?",
        "opts": [
          "Da je nada beskorisna poslije greške.",
          "Da drugima moraju pripisati vlastitu krivicu.",
          "Da ne gube nadu u Allahovu milost.",
          "Da samo prikrivanje grijeha donosi olakšanje."
        ],
        "correct": 2,
        "ex": "Ajet naglašava Allahovo praštanje i milost, ohrabrujući obraćanje Njemu.",
        "page": 61,
        "section": "Savjet iz Kur’ana i hadisa",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q021"
      },
      {
        "q": "Koji postupak primjenjuje hadis „Obećanje je dug”?",
        "opts": [
          "Obećati bilo šta radi trenutne pohvale.",
          "Ozbiljno prihvatiti obećanu obavezu i potruditi se da je ispunimo.",
          "Smatrati obećanje završenim čim ga izgovorimo.",
          "Ispuniti obećanje samo ako druga osoba stalno podsjeća."
        ],
        "correct": 1,
        "ex": "Kratki navod naglašava odgovornost za datu riječ.",
        "page": 61,
        "section": "Savjet iz Kur’ana i hadisa",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q022"
      },
      {
        "q": "Koje tri osobine munafika navodi hadis?",
        "opts": [
          "Kad priča, laže; kad obeća, iznevjeri; kad mu se nešto povjeri, izda i prevari.",
          "Kad priča, govori istinu; kad obeća, ispuni; kada mu se povjeri, čuva.",
          "Kad pogriješi, prizna; kad se pokaje, promijeni se; kad ošteti, nadoknadi.",
          "Kad ne zna, pita; kad primi savjet, razmisli; kad odluči, djeluje odgovorno."
        ],
        "correct": 0,
        "ex": "Hadis povezuje istinitost, ispunjavanje obećanja i čuvanje povjerenja.",
        "page": 61,
        "section": "Savjet iz Kur’ana i hadisa",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q023"
      },
      {
        "q": "Šta govornik priznaje u dovi sejjidu-l-istigfar navedenoj u lekciji?",
        "opts": [
          "Samo tuđe pogreške.",
          "Da je neovisan o Allahovoj milosti.",
          "Da njegova obećanja nemaju nikakvu važnost.",
          "Allahove blagodati i vlastite grijehe."
        ],
        "correct": 3,
        "ex": "Dova spaja zahvalnost na blagodatima s iskrenim priznanjem grijeha.",
        "page": 61,
        "section": "Učimo od Poslanika, a.s.",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q024"
      },
      {
        "q": "Na čemu govornik nastoji biti istrajan prema istoj dovi?",
        "opts": [
          "Na prikrivanju odgovornosti.",
          "Na traženju tuđih slabosti.",
          "Na riječi i obećanju koje je dao Allahu.",
          "Na ponavljanju postupaka zbog kojih se kaje."
        ],
        "correct": 2,
        "ex": "U nastavku traži zaštitu od zla svojih djela.",
        "page": 61,
        "section": "Učimo od Poslanika, a.s.",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q025"
      },
      {
        "q": "Kako završni dio navedene dove povezuje oprost i nadu?",
        "opts": [
          "Traži pohvalu umjesto oprosta.",
          "Moli Allaha da oprosti grijehe i uzda se u Njegovu bezgraničnu milost.",
          "Tvrdi da više nema potrebe za priznanjem.",
          "Oslanja se samo na to da drugi ne znaju za grijeh."
        ],
        "correct": 1,
        "ex": "Priznanje prati obraćanje Najmilostivijem i nada u Njegovu milost.",
        "page": 61,
        "section": "Učimo od Poslanika, a.s.",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q026"
      },
      {
        "q": "Kako se izvodi zadatak s osobinama na dvjema stranama papira?",
        "opts": [
          "Na jednu stranu pišemo osobine na koje smo ponosni, na drugu one koje želimo promijeniti, uz mogućnost da ih zadržimo za sebe.",
          "Svoje nedostatke moramo naglas pročitati cijelom razredu.",
          "Pišemo samo tuđe negativne osobine.",
          "Zapisujemo osobine koje se nikada ne mogu mijenjati."
        ],
        "correct": 0,
        "ex": "Uputa naglašava da učenici napisano neće morati dijeliti s grupom.",
        "page": 62,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q027"
      },
      {
        "q": "Kako je Isus prema kršćanskom vjerovanju opisanom u lekciji započeo svoju misiju?",
        "opts": [
          "Pozivajući da svako zanemari vlastite postupke.",
          "Učeći da se šteta nikada ne treba popravljati.",
          "Proglašavajući priznanje odgovornosti nepotrebnim.",
          "Pozivajući narod na pokajanje."
        ],
        "correct": 3,
        "ex": "Rubrika ovim pozivom uvodi kršćansko razumijevanje pokajanja.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q028"
      },
      {
        "q": "Koje tri skupine postupaka lekcija povezuje s kršćanskom ispovijedi?",
        "opts": [
          "Prikrivanje krivice, ponavljanje greške i traženje pohvale.",
          "Samo izgovaranje riječi bez želje da se ponašanje mijenja.",
          "Priznanje krivice predstavniku zajednice, iskrenu želju popravka i pomirenja te prihvatanje dobrih djela i molitve pokore.",
          "Prebacivanje odgovornosti na zajednicu i izbjegavanje pokore."
        ],
        "correct": 2,
        "ex": "Opis naglašava ozbiljno suočavanje s odgovornošću i želju pomirenja sa sobom, zajednicom i Bogom.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q029"
      },
      {
        "q": "Zašto se ispovijed u rubrici opisuje kao samoanaliza i novi početak?",
        "opts": [
          "Zato što sama forma zamjenjuje svaku promjenu ponašanja.",
          "Zato što traži unutrašnju promjenu, obraćenje, pomirenje i posvećenje.",
          "Zato što nakon nje više ne postoje obaveze prema drugima.",
          "Zato što se bavi isključivo tuđim postupcima."
        ],
        "correct": 1,
        "ex": "Tekst naglašava ozbiljnost ispovijedi i promjenu čovjeka iznutra.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q030"
      },
      {
        "q": "Šta prikaz Rimokatoličke crkve i nekih drugih crkava povezuje s oproštenjem i čišćenjem grijeha?",
        "opts": [
          "Sakrament ispovijedi, uz trud čovjeka da ispravi štetu koju je počinio.",
          "Samo izbjegavanje razgovora o šteti.",
          "Automatsko uklanjanje obaveze prema oštećenome.",
          "Potrebu da se krivica uvijek pripiše drugoj osobi."
        ],
        "correct": 0,
        "ex": "U rubrici su navedeni i crkveni čin i čovjekova obaveza da nastoji popraviti štetu.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q031"
      },
      {
        "q": "Na šta prikaz pokajanja u judaizmu stavlja poseban naglasak?",
        "opts": [
          "Na promjenu odjeće kao jedini uvjet.",
          "Na pamćenje tuđih prijestupa.",
          "Na izbjegavanje svake promjene u svakodnevnom životu.",
          "Na potpunu promjenu načina života i pozitivnu promjenu postupaka."
        ],
        "correct": 3,
        "ex": "Lekcija uz ovaj opis navodi da kršćanstvo obuhvata promjenu razmišljanja i postupaka.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q032"
      },
      {
        "q": "Koju zajedničku poruku pokajanja možemo izdvojiti iz prikaza islama, kršćanstva i judaizma?",
        "opts": [
          "Izgovoriti riječi pa nastaviti isto ponašanje.",
          "Svu odgovornost prepustiti drugim ljudima.",
          "Priznati odgovornost, iskreno se okrenuti dobru i mijenjati loše postupke.",
          "Trajno odustati od nade u oprost."
        ],
        "correct": 2,
        "ex": "Zadatak traži prepoznavanje zajedničkih karakteristika uz uvažavanje posebnosti svake religije.",
        "page": 62,
        "section": "Upoznajmo druge",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q033"
      },
      {
        "q": "Šta je sakrament prema pojmovniku u lekciji?",
        "opts": [
          "Naziv za skladištara.",
          "Sveta tajna, vidljivi znak po kojem se daje nevidljiva milost Božija.",
          "Naziv za licemjera i dvoličnjaka.",
          "Popis ličnih osobina bez vjerskog značenja."
        ],
        "correct": 1,
        "ex": "Pojmovnik izraz objašnjava u okviru kršćanske nauke.",
        "page": 62,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q034"
      },
      {
        "q": "Kako pripremiti tabelu o pokajanju u tri religije?",
        "opts": [
          "Izdvojiti zajedničke karakteristike i jasno prikazati posebnosti svakog učenja iz lekcije.",
          "Sva učenja predstaviti istim rečenicama bez poređenja.",
          "Navesti samo nazive religija i izostaviti postupke.",
          "Razlike izmišljati prema tome koja nam se riječ više sviđa."
        ],
        "correct": 0,
        "ex": "Uputa traži poređenje zasnovano na pročitanom sadržaju.",
        "page": 62,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q035"
      },
      {
        "q": "Koja je glavna poruka pitanja iz kaside?",
        "opts": [
          "Baviti se samo greškama drugih.",
          "Sakrivati postupke bez namjere da ih promijenimo.",
          "Vrijednost života mjeriti samo imetkom.",
          "Preispitati vlastiti život, uskladiti vjeru i djela te tražiti Božiju milost."
        ],
        "correct": 3,
        "ex": "Pjesnik od pitanja bratu dolazi do molbe da mu se Bog smiluje.",
        "page": 63,
        "section": "Kasida Zašto suza u mom oku",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q036"
      },
      {
        "q": "Koji niz tema odgovara pitanjima iz kaside?",
        "opts": [
          "Putovanja karavana, skladištenje hrane i vladarevi snovi.",
          "Izrada odijela, mjerenje platna i cijena zanata.",
          "Slijeđenje Kur’ana, odnos prema ljudima, nauka i rad, odgoj djece, pomoć komšiji i odaziv na mujezinov glas.",
          "Redoslijed godišnjih doba i položaj mora."
        ],
        "correct": 2,
        "ex": "Pitanja usmjeravaju učenika na konkretna područja vlastite odgovornosti.",
        "page": 63,
        "section": "Kasida Zašto suza u mom oku",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q037"
      },
      {
        "q": "Koji rad najpotpunije odgovara zadatku o bilježenju tevbe i istigfara?",
        "opts": [
          "Brojati samo koliko drugi griješe.",
          "Pratiti vlastitu praksu i napisati kratak sastav o tom iskustvu.",
          "Prepisati broj stotinu bez razmišljanja o svom iskustvu.",
          "Ocijeniti tuđu vjeru na osnovu jednog razgovora."
        ],
        "correct": 1,
        "ex": "Zadaća povezuje Poslanikov primjer s vlastitim iskustvom i razmišljanjem.",
        "page": 63,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q038"
      },
      {
        "q": "Šta znači da je neko „došao tobe” u kontekstu ove lekcije?",
        "opts": [
          "Uvidio je grešku, pokajao se i okrenuo popravljanju svog ponašanja.",
          "Pronašao je način da odgovornost prebaci na drugoga.",
          "Odlučio je odgađati promjenu unedogled.",
          "Zaključio je da priznanje više nema smisla."
        ],
        "correct": 0,
        "ex": "Izraz povezuje razgovor o tevbi s prepoznatljivim promjenama u životu.",
        "page": 63,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q039"
      },
      {
        "q": "Oštetio si tuđu stvar i želiš primijeniti uvjete tevbe. Koji postupak je najpotpuniji?",
        "opts": [
          "Samo izgovoriti da žališ i zadržati odluku da ponoviš postupak.",
          "Sačekati da se vlasnik prestane ljutiti i zanemariti štetu.",
          "Pokloniti nešto trećoj osobi i odbiti razgovor s oštećenim.",
          "Priznati odgovornost, prestati s lošim postupkom, iskreno se kajati, odlučiti ga ne ponoviti i nadoknaditi štetu."
        ],
        "correct": 3,
        "ex": "Primjer objedinjuje tri uvjeta i dodatni uvjet kada je povrijeđeno pravo drugog čovjeka.",
        "page": 63,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "priznanje-vlastita-odgovornost-q040"
      }
    ],
    "exercises": [
      {
        "title": "Najbolji od grješnika",
        "kind": "Hadis",
        "source": "str. 60",
        "parts": [
          "Svaki",
          "čovjek,",
          "sin",
          "Ademov,",
          "je",
          "grješnik,",
          "a",
          "najbolji",
          "od",
          "grješnika",
          "su",
          "oni",
          "koji",
          "se",
          "kaju."
        ],
        "clozeWords": [
          "Ademov",
          "grješnik",
          "najbolji",
          "kaju"
        ],
        "id": "priznanje-vlastita-odgovornost-s001",
        "clozeId": "priznanje-vlastita-odgovornost-d001"
      },
      {
        "title": "Oprost poslije učinjenog zla",
        "kind": "Ajet",
        "source": "En-Nisa’, 110 · str. 60",
        "parts": [
          "Onaj",
          "ko",
          "kakvo",
          "zlo",
          "učini",
          "ili",
          "se",
          "prema",
          "sebi",
          "ogriješi",
          "pa",
          "poslije",
          "zamoli",
          "Allaha",
          "da",
          "mu",
          "oprosti,",
          "naći",
          "će",
          "da",
          "Allah,",
          "dž.š.,",
          "prašta",
          "i",
          "da",
          "je",
          "Milostiv."
        ],
        "clozeWords": [
          "zlo",
          "ogriješi",
          "zamoli",
          "oprosti",
          "prašta",
          "Milostiv"
        ],
        "id": "priznanje-vlastita-odgovornost-s002",
        "clozeId": "priznanje-vlastita-odgovornost-d002"
      },
      {
        "title": "Pravovremeno pokajanje",
        "kind": "Kur’anski navod",
        "source": "Navod o pokajanju · str. 60",
        "parts": [
          "Allah",
          "prima",
          "pokajanje",
          "samo",
          "od",
          "onih",
          "koji",
          "učine",
          "kakvo",
          "loše",
          "djelo",
          "iz",
          "lahkomislenosti",
          "i",
          "koji",
          "se",
          "ubrzo",
          "pokaju;",
          "njima",
          "će",
          "Allah",
          "oprostiti.",
          "A",
          "Allah",
          "sve",
          "zna",
          "i",
          "Mudar",
          "je.",
          "Uzaludno",
          "je",
          "kajanje",
          "onih",
          "koji",
          "čine",
          "loša",
          "djela,",
          "a",
          "koji,",
          "kad",
          "se",
          "nekom",
          "od",
          "njih",
          "približi",
          "smrt,",
          "govore:",
          "„Ja",
          "se",
          "zaista",
          "kajem!”"
        ],
        "clozeWords": [
          "prima",
          "lahkomislenosti",
          "ubrzo",
          "pokaju",
          "oprostiti",
          "Mudar",
          "Uzaludno",
          "približi",
          "smrt",
          "kajem"
        ],
        "id": "priznanje-vlastita-odgovornost-s003",
        "clozeId": "priznanje-vlastita-odgovornost-d003"
      },
      {
        "title": "Pokajanje i uspjeh",
        "kind": "Ajet · odlomak",
        "source": "En-Nur, 31 · str. 60",
        "parts": [
          "I",
          "svi",
          "se",
          "Allahu",
          "pokajte,",
          "o",
          "vjernici,",
          "da",
          "biste",
          "postigli",
          "ono",
          "što",
          "želite!"
        ],
        "clozeWords": [
          "pokajte",
          "vjernici",
          "postigli",
          "želite"
        ],
        "id": "priznanje-vlastita-odgovornost-s004",
        "clozeId": "priznanje-vlastita-odgovornost-d004"
      },
      {
        "title": "Pokajanje i čistoća",
        "kind": "Ajet · odlomak",
        "source": "El-Bekare, 222 · str. 60",
        "parts": [
          "Doista,",
          "Allah",
          "voli",
          "one",
          "koji",
          "se",
          "mnogo",
          "kaju",
          "i",
          "one",
          "koji",
          "se",
          "mnogo",
          "čiste."
        ],
        "clozeWords": [
          "voli",
          "kaju",
          "čiste"
        ],
        "id": "priznanje-vlastita-odgovornost-s005",
        "clozeId": "priznanje-vlastita-odgovornost-d005"
      },
      {
        "title": "Oprost, kiša i snaga",
        "kind": "Ajet · odlomak",
        "source": "Hud, 52 · str. 60; u udžbeniku označeno 11",
        "parts": [
          "O",
          "narode",
          "moj,",
          "molite",
          "Gospodara",
          "svoga",
          "da",
          "vam",
          "oprosti",
          "i",
          "pokajte",
          "Mu",
          "se,",
          "On",
          "će",
          "vam",
          "slati",
          "kišu",
          "obilnu",
          "i",
          "dat",
          "će",
          "vam",
          "još",
          "veću",
          "snagu",
          "uz",
          "onu",
          "koju",
          "imate..."
        ],
        "clozeWords": [
          "molite",
          "oprosti",
          "pokajte",
          "kišu",
          "obilnu",
          "snagu"
        ],
        "id": "priznanje-vlastita-odgovornost-s006",
        "clozeId": "priznanje-vlastita-odgovornost-d006"
      },
      {
        "title": "Promjena loših djela u dobra",
        "kind": "Ajet · odlomak",
        "source": "El-Furkan, 70 · str. 60–61",
        "parts": [
          "Ali",
          "onima",
          "koji",
          "se",
          "pokaju",
          "i",
          "dobra",
          "djela",
          "čine,",
          "Allah",
          "će",
          "njihova",
          "loša",
          "djela",
          "u",
          "dobra",
          "promijeniti,",
          "a",
          "Allah",
          "prašta",
          "i",
          "Samilostan",
          "je."
        ],
        "clozeWords": [
          "pokaju",
          "loša",
          "promijeniti",
          "prašta",
          "Samilostan"
        ],
        "id": "priznanje-vlastita-odgovornost-s007",
        "clozeId": "priznanje-vlastita-odgovornost-d007"
      },
      {
        "title": "Ispunjavanje obaveza",
        "kind": "Ajet · odlomak",
        "source": "En-Nahl, 91 · str. 61",
        "parts": [
          "I",
          "ispunjavajte",
          "obaveze",
          "na",
          "koje",
          "ste",
          "se",
          "Allahovim",
          "imenom",
          "obavezali!"
        ],
        "clozeWords": [
          "ispunjavajte",
          "obaveze",
          "obavezali"
        ],
        "id": "priznanje-vlastita-odgovornost-s008",
        "clozeId": "priznanje-vlastita-odgovornost-d008"
      },
      {
        "title": "Riječi i djela",
        "kind": "Ajeti",
        "source": "Es-Saff, 2–3 · str. 61",
        "parts": [
          "O",
          "vjernici,",
          "zašto",
          "jedno",
          "govorite,",
          "drugo",
          "radite?",
          "O",
          "kako",
          "je",
          "Allahu",
          "mrsko",
          "kada",
          "govorite",
          "riječi",
          "koje",
          "djela",
          "ne",
          "prate!"
        ],
        "clozeWords": [
          "govorite",
          "radite",
          "mrsko",
          "djela",
          "prate"
        ],
        "id": "priznanje-vlastita-odgovornost-s009",
        "clozeId": "priznanje-vlastita-odgovornost-d009"
      },
      {
        "title": "Nada u Allahovu milost",
        "kind": "Ajet",
        "source": "Ez-Zumer, 53 · str. 61",
        "parts": [
          "Reci:",
          "„O",
          "robovi",
          "Moji,",
          "koji",
          "ste",
          "se",
          "prema",
          "sebi",
          "ogriješili,",
          "ne",
          "gubite",
          "nadu",
          "u",
          "Allahovu",
          "milost!",
          "Allah",
          "će",
          "sigurno",
          "sve",
          "grijehe",
          "oprostiti.",
          "On",
          "doista,",
          "mnogo",
          "prašta",
          "i",
          "On",
          "je",
          "Milostiv!”"
        ],
        "clozeWords": [
          "ogriješili",
          "gubite",
          "nadu",
          "milost",
          "oprostiti",
          "prašta",
          "Milostiv"
        ],
        "id": "priznanje-vlastita-odgovornost-s010",
        "clozeId": "priznanje-vlastita-odgovornost-d010"
      },
      {
        "title": "Obećanje i odgovornost",
        "kind": "Hadiska poruka",
        "source": "str. 61",
        "parts": [
          "Obećanje",
          "je",
          "dug."
        ],
        "clozeWords": [
          "Obećanje",
          "dug"
        ],
        "id": "priznanje-vlastita-odgovornost-s011",
        "clozeId": "priznanje-vlastita-odgovornost-d011"
      },
      {
        "title": "Tri osobine munafika",
        "kind": "Hadis",
        "source": "str. 61",
        "parts": [
          "Osobine",
          "munafika",
          "su",
          "tri:",
          "kad",
          "priča,",
          "laže,",
          "kad",
          "obeća,",
          "iznevjeri,",
          "a",
          "kad",
          "mu",
          "se",
          "nešto",
          "povjeri,",
          "izda",
          "i",
          "prevari."
        ],
        "clozeWords": [
          "munafika",
          "laže",
          "obeća",
          "iznevjeri",
          "povjeri",
          "izda",
          "prevari"
        ],
        "id": "priznanje-vlastita-odgovornost-s012",
        "clozeId": "priznanje-vlastita-odgovornost-d012"
      },
      {
        "title": "Sejjidu-l-istigfar · Gospodar i obećanje",
        "kind": "Dova · dio",
        "source": "Učimo od Poslanika, a.s. · str. 61",
        "parts": [
          "Bože,",
          "Ti",
          "si",
          "moj",
          "Gospodar.",
          "Nema",
          "drugog",
          "Boga",
          "osim",
          "Tebe.",
          "Ti",
          "si",
          "mene",
          "stvorio",
          "i",
          "ja",
          "sam",
          "Tvoj",
          "rob.",
          "Nastojim",
          "biti",
          "istrajan",
          "na",
          "onoj",
          "riječi",
          "i",
          "obećanju",
          "koje",
          "sam",
          "Ti",
          "dao.",
          "Utječem",
          "se",
          "Tebi",
          "od",
          "zla",
          "svojih",
          "djela."
        ],
        "id": "priznanje-vlastita-odgovornost-s013",
        "clozeId": "priznanje-vlastita-odgovornost-d013"
      },
      {
        "title": "Sejjidu-l-istigfar · Blagodati i priznanje",
        "kind": "Dova · dio",
        "source": "Učimo od Poslanika, a.s. · str. 61",
        "parts": [
          "Priznajem",
          "Tvoje",
          "blagodati",
          "i",
          "nimete",
          "koje",
          "si",
          "mi",
          "dao",
          "i",
          "zahvaljujem",
          "Ti",
          "na",
          "njima.",
          "Isto",
          "tako",
          "ja",
          "priznajem",
          "pred",
          "Tobom",
          "i",
          "svoje",
          "grijehe",
          "i",
          "stidim",
          "se",
          "njih."
        ],
        "id": "priznanje-vlastita-odgovornost-s014",
        "clozeId": "priznanje-vlastita-odgovornost-d014"
      },
      {
        "title": "Sejjidu-l-istigfar · Molba i nada u milost",
        "kind": "Dova · dio",
        "source": "Učimo od Poslanika, a.s. · str. 61",
        "parts": [
          "Ja",
          "Rabbi,",
          "Ti",
          "meni",
          "moje",
          "grijehe",
          "oprosti,",
          "jer",
          "grijehe",
          "niko",
          "ne",
          "može",
          "oprostiti",
          "osim",
          "Ti.",
          "Neka",
          "si",
          "Uzvišen",
          "dragi",
          "Allahu.",
          "Ja",
          "sam",
          "bio",
          "obijestan",
          "i",
          "nepokoran,",
          "pa",
          "sam",
          "Ti",
          "griješio.",
          "Znam",
          "da",
          "si",
          "Ti",
          "Najmilostiviji",
          "i",
          "uzdam",
          "se",
          "u",
          "Tvoju",
          "bezgraničnu",
          "milost."
        ],
        "id": "priznanje-vlastita-odgovornost-s015",
        "clozeId": "priznanje-vlastita-odgovornost-d015"
      },
      {
        "title": "Sejjidu-l-istigfar · cijeli tekst iz udžbenika",
        "kind": "Dova · cjelina",
        "source": "Učimo od Poslanika, a.s. · str. 61",
        "parts": [
          "Bože,",
          "Ti",
          "si",
          "moj",
          "Gospodar.",
          "Nema",
          "drugog",
          "Boga",
          "osim",
          "Tebe.",
          "Ti",
          "si",
          "mene",
          "stvorio",
          "i",
          "ja",
          "sam",
          "Tvoj",
          "rob.",
          "Nastojim",
          "biti",
          "istrajan",
          "na",
          "onoj",
          "riječi",
          "i",
          "obećanju",
          "koje",
          "sam",
          "Ti",
          "dao.",
          "Utječem",
          "se",
          "Tebi",
          "od",
          "zla",
          "svojih",
          "djela.",
          "Priznajem",
          "Tvoje",
          "blagodati",
          "i",
          "nimete",
          "koje",
          "si",
          "mi",
          "dao",
          "i",
          "zahvaljujem",
          "Ti",
          "na",
          "njima.",
          "Isto",
          "tako",
          "ja",
          "priznajem",
          "pred",
          "Tobom",
          "i",
          "svoje",
          "grijehe",
          "i",
          "stidim",
          "se",
          "njih.",
          "Ja",
          "Rabbi,",
          "Ti",
          "meni",
          "moje",
          "grijehe",
          "oprosti,",
          "jer",
          "grijehe",
          "niko",
          "ne",
          "može",
          "oprostiti",
          "osim",
          "Ti.",
          "Neka",
          "si",
          "Uzvišen",
          "dragi",
          "Allahu.",
          "Ja",
          "sam",
          "bio",
          "obijestan",
          "i",
          "nepokoran,",
          "pa",
          "sam",
          "Ti",
          "griješio.",
          "Znam",
          "da",
          "si",
          "Ti",
          "Najmilostiviji",
          "i",
          "uzdam",
          "se",
          "u",
          "Tvoju",
          "bezgraničnu",
          "milost."
        ],
        "clozeWords": [
          "Gospodar",
          "stvorio",
          "rob",
          "istrajan",
          "obećanju",
          "Utječem",
          "blagodati",
          "nimete",
          "zahvaljujem",
          "stidim",
          "oprosti",
          "obijestan",
          "nepokoran",
          "Najmilostiviji",
          "bezgraničnu"
        ],
        "id": "priznanje-vlastita-odgovornost-s016",
        "clozeId": "priznanje-vlastita-odgovornost-d016"
      },
      {
        "title": "Zašto suza u mom oku · dio 1",
        "kind": "Kasida · dio",
        "source": "str. 63",
        "parts": [
          "Zašto",
          "suza",
          "u",
          "mom",
          "oku,",
          "pitaš",
          "brate",
          "moj,",
          "Poslušaj",
          "me,",
          "pa",
          "ispitaj",
          "i",
          "ti",
          "život",
          "svoj.",
          "Jesmo",
          "l’",
          "brate,",
          "baš",
          "onakvi",
          "k’o",
          "što",
          "treba",
          "bit’,",
          "Allah",
          "nam",
          "je",
          "Višnji",
          "Sudac,",
          "džaba",
          "nam",
          "je",
          "krit’?"
        ],
        "id": "priznanje-vlastita-odgovornost-s017",
        "clozeId": "priznanje-vlastita-odgovornost-d017"
      },
      {
        "title": "Zašto suza u mom oku · dio 2",
        "kind": "Kasida · dio",
        "source": "str. 63",
        "parts": [
          "Slijedimo",
          "li",
          "Kur’an",
          "Časni",
          "u",
          "životu",
          "svom,",
          "Il’",
          "je",
          "samo",
          "na",
          "jeziku,",
          "i",
          "mome",
          "i",
          "tvom?",
          "Jesmo",
          "l’",
          "ljudi",
          "jesmo",
          "l’",
          "braća",
          "sa",
          "ljudima",
          "svim,",
          "Il’",
          "nas",
          "ružne",
          "misli",
          "vode",
          "putevima",
          "zlim?"
        ],
        "id": "priznanje-vlastita-odgovornost-s018",
        "clozeId": "priznanje-vlastita-odgovornost-d018"
      },
      {
        "title": "Zašto suza u mom oku · dio 3",
        "kind": "Kasida · dio",
        "source": "str. 63",
        "parts": [
          "Volimo",
          "li",
          "dragi",
          "brate",
          "nauku",
          "i",
          "rad,",
          "Jer",
          "bez",
          "toga",
          "život",
          "biće",
          "gorčina",
          "i",
          "jad?",
          "Jesmo",
          "l’",
          "djeci",
          "svojoj",
          "dali",
          "islamski",
          "ahlak,",
          "Jer",
          "će",
          "za",
          "to",
          "biti",
          "pitan",
          "dragi",
          "brate",
          "svak’?"
        ],
        "id": "priznanje-vlastita-odgovornost-s019",
        "clozeId": "priznanje-vlastita-odgovornost-d019"
      },
      {
        "title": "Zašto suza u mom oku · dio 4",
        "kind": "Kasida · dio",
        "source": "str. 63",
        "parts": [
          "Je",
          "l’",
          "nam",
          "srce",
          "od",
          "kamena,",
          "ko",
          "šejtanski",
          "dom,",
          "Il’",
          "smo",
          "spremni",
          "pomoć",
          "drugom",
          "i",
          "komšiji",
          "svom?",
          "Kad",
          "čujemo",
          "s",
          "minareta",
          "mujezinov",
          "glas,",
          "Šapnel’",
          "srce",
          "Allahu",
          "ekber,",
          "u",
          "njemu",
          "je",
          "spas?"
        ],
        "id": "priznanje-vlastita-odgovornost-s020",
        "clozeId": "priznanje-vlastita-odgovornost-d020"
      },
      {
        "title": "Zašto suza u mom oku · dio 5",
        "kind": "Kasida · dio",
        "source": "str. 63",
        "parts": [
          "Dunjaluk",
          "je",
          "kratka",
          "vijeka",
          "sve",
          "će",
          "bit’",
          "i",
          "proć’,",
          "Azrail",
          "će",
          "dragi",
          "brate",
          "jedne",
          "zore",
          "doć.",
          "Zato",
          "suza",
          "mili",
          "brate",
          "u",
          "oku",
          "je",
          "mom,",
          "Neka",
          "mi",
          "se",
          "Bog",
          "smiluje,",
          "meni",
          "robu",
          "Svom."
        ],
        "id": "priznanje-vlastita-odgovornost-s021",
        "clozeId": "priznanje-vlastita-odgovornost-d021"
      },
      {
        "title": "Zašto suza u mom oku · cijela kasida",
        "kind": "Kasida",
        "source": "str. 63",
        "parts": [
          "Zašto",
          "suza",
          "u",
          "mom",
          "oku,",
          "pitaš",
          "brate",
          "moj,",
          "Poslušaj",
          "me,",
          "pa",
          "ispitaj",
          "i",
          "ti",
          "život",
          "svoj.",
          "Jesmo",
          "l’",
          "brate,",
          "baš",
          "onakvi",
          "k’o",
          "što",
          "treba",
          "bit’,",
          "Allah",
          "nam",
          "je",
          "Višnji",
          "Sudac,",
          "džaba",
          "nam",
          "je",
          "krit’?",
          "Slijedimo",
          "li",
          "Kur’an",
          "Časni",
          "u",
          "životu",
          "svom,",
          "Il’",
          "je",
          "samo",
          "na",
          "jeziku,",
          "i",
          "mome",
          "i",
          "tvom?",
          "Jesmo",
          "l’",
          "ljudi",
          "jesmo",
          "l’",
          "braća",
          "sa",
          "ljudima",
          "svim,",
          "Il’",
          "nas",
          "ružne",
          "misli",
          "vode",
          "putevima",
          "zlim?",
          "Volimo",
          "li",
          "dragi",
          "brate",
          "nauku",
          "i",
          "rad,",
          "Jer",
          "bez",
          "toga",
          "život",
          "biće",
          "gorčina",
          "i",
          "jad?",
          "Jesmo",
          "l’",
          "djeci",
          "svojoj",
          "dali",
          "islamski",
          "ahlak,",
          "Jer",
          "će",
          "za",
          "to",
          "biti",
          "pitan",
          "dragi",
          "brate",
          "svak’?",
          "Je",
          "l’",
          "nam",
          "srce",
          "od",
          "kamena,",
          "ko",
          "šejtanski",
          "dom,",
          "Il’",
          "smo",
          "spremni",
          "pomoć",
          "drugom",
          "i",
          "komšiji",
          "svom?",
          "Kad",
          "čujemo",
          "s",
          "minareta",
          "mujezinov",
          "glas,",
          "Šapnel’",
          "srce",
          "Allahu",
          "ekber,",
          "u",
          "njemu",
          "je",
          "spas?",
          "Dunjaluk",
          "je",
          "kratka",
          "vijeka",
          "sve",
          "će",
          "bit’",
          "i",
          "proć’,",
          "Azrail",
          "će",
          "dragi",
          "brate",
          "jedne",
          "zore",
          "doć.",
          "Zato",
          "suza",
          "mili",
          "brate",
          "u",
          "oku",
          "je",
          "mom,",
          "Neka",
          "mi",
          "se",
          "Bog",
          "smiluje,",
          "meni",
          "robu",
          "Svom."
        ],
        "clozeWords": [
          "ispitaj",
          "Sudac",
          "Kur’an",
          "jeziku",
          "ljudima",
          "nauku",
          "rad",
          "ahlak",
          "kamena",
          "komšiji",
          "minareta",
          "mujezinov",
          "Azrail",
          "smiluje",
          "spas"
        ],
        "id": "priznanje-vlastita-odgovornost-s022",
        "clozeId": "priznanje-vlastita-odgovornost-d022"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja o uvjetima tevbe, ajetima, hadisima i primjeni odgovornosti. Obuhvaćeno je svih pet novih pojmova, pokajanje u drugim religijama i dva pitanja o kasidi.",
    "notes": [
      [
        "Priznanje i uvjeti tevbe · str. 60",
        "Tevba traži da prestanemo s grijehom, srcem se kajemo i čvrsto odlučimo da mu se ne vratimo. Ako smo oštetili drugog čovjeka, trebamo nadoknaditi štetu. Priznanje pomaže prihvatanju vlastite odgovornosti."
      ],
      [
        "Pokajanje, nada i djela · str. 60–61",
        "Ajeti povezuju pokajanje s Allahovim praštanjem, milošću, ljubavlju, uspjehom i bereketom. Obećavaju promjenu loših djela u dobra onima koji se pokaju i dobro čine. Poslije tevbe čovjek može osjetiti olakšanje i postati smireniji, ponizniji i spremniji pomoći drugima."
      ],
      [
        "Novi pojmovi · str. 61–62",
        "Tevba znači pokajanje. Istigfar je traženje oprosta. Bereket znači blagoslov, izobilje. Munafik je licemjer, dvoličnjak. Sakrament u kršćanskoj nauci znači svetu tajnu, vidljivi znak po kojem se daje nevidljiva milost Božija."
      ],
      [
        "Riječi, obećanje i povjerenje · str. 61",
        "En-Nahl, 91 poziva ispunjavanju obaveza. Es-Saff, 2–3 upozorava na riječi koje djela ne prate. Hadisi „Obećanje je dug” i o osobinama munafika ističu istinu, datu riječ i čuvanje povjerenja. Ez-Zumer, 53 poziva da ne gubimo nadu u Allahovu milost."
      ],
      [
        "Dova i vlastita promjena · str. 61–62",
        "U navedenom tekstu sejjidu-l-istigfara priznaju se Allahove blagodati i vlastiti grijesi, potvrđuje nastojanje da se ispuni obećanje i moli za oprost. Zadatak s osobinama traži iskren pogled na sebe i na promjene koje želimo ostvariti."
      ],
      [
        "Upoznajmo druge · str. 62",
        "Kršćanski prikaz ispovijedi ističe priznanje, kajanje, želju popravka i pomirenja te dobra djela i molitvu pokore. Rimokatolička crkva i neke druge crkve opraštanje povezuju sa sakramentom ispovijedi. Judaizam naglašava potpunu promjenu načina života i postupaka."
      ],
      [
        "Kasida i zadaća · str. 63",
        "Kasida poziva da ispitamo svoj život i odnos prema Kur’anu, ljudima, radu, odgoju i pomaganju. Završava molbom za milost. Zadaća povezuje bilježenje tevbe i istigfara s razmišljanjem o iskustvu, analizom ilahije, likovnim izrazom i razgovorom s osobom druge vjeroispovijesti."
      ]
    ],
    "note": "Dova i kasida dostupne su po dijelovima i u cijelosti, prema tekstu udžbenika. Ispravljena je oznaka navoda Hud, 52 i očite štamparske greške „dargi”, „om oku” i „Allah mrsko”."
  },
  {
    "id": "savjest-ogledalo-duse",
    "title": "Savjest kao ogledalo moje duše",
    "pages": "64–67",
    "questions": [
      {
        "q": "Zašto je čovjek došao Ibrahimu ibn Edhemu?",
        "opts": [
          "Tražio je opravdanje za tuđe loše postupke.",
          "Tražio je savjet kako da se oslobodi grijeha na koje ga navodi njegova duša.",
          "Želio je dokazati da mu savjet nije potreban.",
          "Došao je da učenjaku preda knjigu svojih djela."
        ],
        "correct": 1,
        "ex": "Njegovo obraćanje pokazuje nezadovoljstvo vlastitim postupcima i želju za promjenom.",
        "page": 64,
        "section": "Tako mi Allaha, od danas neću griješiti!",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q001"
      },
      {
        "q": "Šta čovjek shvata iz uvjeta da grijeh učini tamo gdje ga Allah ne vidi?",
        "opts": [
          "Da ga Allah svugdje vidi.",
          "Da postoje mjesta izvan Allahovog znanja.",
          "Da je skriveni postupak uvijek ispravan.",
          "Da odgovornost postoji samo pred drugim ljudima."
        ],
        "correct": 0,
        "ex": "Učenjak ga pitanjima vodi do preispitivanja vlastitog ponašanja.",
        "page": 64,
        "section": "Tako mi Allaha, od danas neću griješiti!",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q002"
      },
      {
        "q": "Šta povezuju uvjeti o Allahovoj zemlji i opskrbi?",
        "opts": [
          "Tvrdnju da su zemlja i opskrba bez veze s Allahom.",
          "Pravo da zanemarimo sve darove koje koristimo.",
          "Mogućnost da se odgovornost ukloni odlaskom na put.",
          "Svijest da živimo na Allahovoj zemlji i koristimo opskrbu koju On daje."
        ],
        "correct": 3,
        "ex": "Podsjećanje na darove u priči budi zahvalnost i stid pred činjenjem grijeha.",
        "page": 64,
        "section": "Tako mi Allaha, od danas neću griješiti!",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q003"
      },
      {
        "q": "Zašto čovjek spominje Kiramun-katibin i druge svjedoke kada se govori o poricanju grijeha?",
        "opts": [
          "Zato što svjedoci mogu promijeniti ono što je učinjeno.",
          "Zato što se zapisuju samo djela drugih ljudi.",
          "Zato što su djela zabilježena i postoje svjedoci čovjekovih postupaka.",
          "Zato što poricanje automatski briše svaku odgovornost."
        ],
        "correct": 2,
        "ex": "Kazivanje povezuje savjest s odgovornošću na Sudnjem danu.",
        "page": 64,
        "section": "Tako mi Allaha, od danas neću griješiti!",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q004"
      },
      {
        "q": "Koji zaključak najbolje odgovara završetku razgovora s učenjakom?",
        "opts": [
          "Čovjek pronalazi mjesto na kojem može sigurno griješiti.",
          "Čovjek prepoznaje Allahove darove, zaplače i odlučuje prestati griješiti.",
          "Učenjak mu daje bezuvjetno odobrenje da nastavi.",
          "Čovjek zaključuje da mu promjena nije potrebna."
        ],
        "correct": 1,
        "ex": "Njegove završne riječi izražavaju čvrstu odluku o promjeni.",
        "page": 64,
        "section": "Tako mi Allaha, od danas neću griješiti!",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q005"
      },
      {
        "q": "Kako u kontekstu lekcije razumijemo hadis „Ako se ne stidiš radi šta hoćeš”?",
        "opts": [
          "Kao upozorenje na gubitak stida koji čovjeka čuva od loših postupaka.",
          "Kao pohvalu svakoj radnji koju poželimo.",
          "Kao ukidanje odgovornosti za skrivene postupke.",
          "Kao dokaz da savjest nema ulogu u izboru."
        ],
        "correct": 0,
        "ex": "Hadis slijedi kazivanje u kojem stid potiče čovjeka da prestane griješiti.",
        "page": 64,
        "section": "Uči od Poslanika, a.s.",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q006"
      },
      {
        "q": "S čim drugi hadis izričito povezuje stid?",
        "opts": [
          "S veličinom imetka.",
          "S izbjegavanjem svakog savjeta.",
          "S pravom na osvetu.",
          "S imanom."
        ],
        "correct": 3,
        "ex": "U lekciji stoji „Stid je dio imana!”",
        "page": 64,
        "section": "Uči od Poslanika, a.s.",
        "afterIntro": false,
        "id": "savjest-ogledalo-duse-q007"
      },
      {
        "q": "Kako je opisana duša kojoj se obraća El-Fedžr, 27–30?",
        "opts": [
          "Ohola i zadovoljna vlastitom nepravdom.",
          "Ravnodušna prema svakom svom postupku.",
          "Smirena, zadovoljna povratkom Gospodaru, uz Njegovo zadovoljstvo njome.",
          "Uvjerenja da joj Gospodar nije potreban."
        ],
        "correct": 2,
        "ex": "Navod spaja smirenost duše i uzajamno zadovoljstvo.",
        "page": 65,
        "section": "Kur’an o smirenim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q008"
      },
      {
        "q": "Koja dva poziva završavaju navod o smirenoj duši?",
        "opts": [
          "Vrati se skrivanju postupaka i zaboravi učinjeno.",
          "Uđi među robove Moje i uđi u džennet Moj.",
          "Odustani od odgovornosti i prekini sva dobra djela.",
          "Potraži novu opskrbu i izbjegavaj preispitivanje."
        ],
        "correct": 1,
        "ex": "Završetak ajeta prikazuje nagradu smirenoj duši.",
        "page": 65,
        "section": "Kur’an o smirenim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q009"
      },
      {
        "q": "Koji niz prati početak navoda Eš-Šems, 1–10?",
        "opts": [
          "Sunce i njegova svjetlost, Mjesec, dan, noć, nebo, Zemlja i duša.",
          "Vjetar, more, planine, trgovina i imetak.",
          "Oblaci, rijeke, ptice, godišnja doba i gradovi.",
          "Zvijezde, knjige, kuće, putevi i bunari."
        ],
        "correct": 0,
        "ex": "Niz zakletvi vodi do poruke o stvaranju i čišćenju duše.",
        "page": 65,
        "section": "Kur’an o čistim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q010"
      },
      {
        "q": "Koja dva puta su duši učinjena shvatljivim prema Eš-Šems?",
        "opts": [
          "Samo put materijalne koristi.",
          "Samo postupci koje drugi mogu vidjeti.",
          "Dva puta bez ikakve moralne razlike.",
          "Put dobra i put zla."
        ],
        "correct": 3,
        "ex": "Razlikovanje dobra i zla povezano je s odgovornošću za postupanje.",
        "page": 65,
        "section": "Kur’an o čistim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q011"
      },
      {
        "q": "Ko će uspjeti prema završetku navoda Eš-Šems, 1–10?",
        "opts": [
          "Onaj ko je odvodi na stranputicu.",
          "Onaj ko zanemari svaku opomenu savjesti.",
          "Onaj ko očisti dušu.",
          "Onaj ko svoju odgovornost pripisuje drugima."
        ],
        "correct": 2,
        "ex": "Nasuprot uspjehu čišćenja duše, navod opisuje gubitak onoga ko je odvodi na stranputicu.",
        "page": 65,
        "section": "Kur’an o čistim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q012"
      },
      {
        "q": "Koje su sure u lekciji povezane sa smirenom i čistom dušom?",
        "opts": [
          "En-Nahl, 91 i Es-Saff, 2–3.",
          "El-Fedžr, 27–30 i Eš-Šems, 1–10.",
          "Et-Talak, 2–3 i El-Furkan, 70.",
          "En-Nur, 31 i El-Bekare, 222."
        ],
        "correct": 1,
        "ex": "Zadaća traži da se nauči ajet ili prijevod ajeta o smirenoj i čistoj duši.",
        "page": 65,
        "section": "Kur’an o čistim dušama",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q013"
      },
      {
        "q": "Koju strategiju iz tabele primjenjuje misao „Moj postupak je poznat i kada ga ljudi ne vide”?",
        "opts": [
          "Sjetim se da me Allah gleda.",
          "Vrijednost postupka određuje samo tuđa pohvala.",
          "Mogu zanemariti sve što niko ne otkrije.",
          "Krivicu mogu izbrisati promjenom mjesta."
        ],
        "correct": 0,
        "ex": "Prva strategija podstiče svijest o Allahovom nadzoru.",
        "page": 65,
        "section": "Uradi, pokaži · strategije savjesti",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q014"
      },
      {
        "q": "Na šta podsjeća druga strategija iz tabele?",
        "opts": [
          "Da tuđi postupci brišu naše.",
          "Da se zapisuje samo ono što javno kažemo.",
          "Da odgovornost postoji samo u školi.",
          "Da meleci zapisuju ono što uradimo."
        ],
        "correct": 3,
        "ex": "Ova strategija povezuje savjest s trajnim zapisom djela.",
        "page": 65,
        "section": "Uradi, pokaži · strategije savjesti",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q015"
      },
      {
        "q": "Kako tabela predlaže odgovor na šejtansko nagovaranje?",
        "opts": [
          "Prihvatiti ga čim zvuči privlačno.",
          "Smatrati nagovor opravdanjem za svaki postupak.",
          "Prepoznati ga i odlučiti da mu se ne prepustimo.",
          "Odustati od razmišljanja o vlastitoj odluci."
        ],
        "correct": 2,
        "ex": "Strategija naglašava vlastitu odluku da se lošem nagovoru odupremo.",
        "page": 65,
        "section": "Uradi, pokaži · strategije savjesti",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q016"
      },
      {
        "q": "Koja je četvrta ponuđena strategija savjesti u tabeli?",
        "opts": [
          "Želim da za moju grešku uvijek odgovara porodica.",
          "Ne želim osramotiti svoju porodicu.",
          "Želim da tuđe greške budu što vidljivije.",
          "Ne zanima me kako moj postupak utječe na druge."
        ],
        "correct": 1,
        "ex": "Tabela uključuje i svijest o odnosu naših postupaka prema porodici.",
        "page": 65,
        "section": "Uradi, pokaži · strategije savjesti",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q017"
      },
      {
        "q": "Kako se popunjava tabela strategija savjesti?",
        "opts": [
          "Za svaku strategiju odabiremo da, ne ili ponekad i dodajemo svoje primjere.",
          "Svuda treba označiti da bez obzira na iskustvo.",
          "Procjenjujemo samo koliko drugi griješe.",
          "Upisujemo ocjene drugih učenika."
        ],
        "correct": 0,
        "ex": "Svoje rezultate učenik može razmotriti s nastavnikom, roditeljima i vršnjacima.",
        "page": 65,
        "section": "Uradi, pokaži · strategije savjesti",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q018"
      },
      {
        "q": "Šta učenici pišu na papirima s konturama ogledala?",
        "opts": [
          "Popis tuđih nedostataka radi javnog čitanja.",
          "Ocjenu tuđe vjere na osnovu izgleda.",
          "Uputu da se dobre poruke sakriju od vlasnika papira.",
          "Pozitivnu poruku osobi čije ime piše na papiru, bez potpisivanja."
        ],
        "correct": 3,
        "ex": "Papiri kruže dok svaki učesnik ne dobije svoj papir s porukama.",
        "page": 65,
        "section": "Uradi, pokaži · ogledalo odjeljenja",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q019"
      },
      {
        "q": "Kako se završava vježba s porukama?",
        "opts": [
          "Svaki učenik mora naglas otkriti sve osjećaje.",
          "Učenici biraju čije će poruke ismijati.",
          "Učenik sebi napiše lijepu poruku, u sebi pročita primljene poruke i po želji podijeli osjećanja.",
          "Poruke se prepravljaju u optužbe."
        ],
        "correct": 2,
        "ex": "Papiri se mogu sačuvati ili povezati u zajednički pano.",
        "page": 65,
        "section": "Uradi, pokaži · ogledalo odjeljenja",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q020"
      },
      {
        "q": "Koja je pouka kazivanja o čovjeku koji vrijeđa i Ebu Bekru koji se lijepo obraća?",
        "opts": [
          "Svaka uvreda postaje tačna čim je izgovorimo.",
          "Način na koji govorimo o drugome može odražavati naše vlastite osobine.",
          "Lijepe riječi nemaju nikakvu vrijednost.",
          "Tuđi dojam potpuno određuje našu odgovornost."
        ],
        "correct": 1,
        "ex": "Udžbenik kazivanje povezuje s porukom da je vjernik vjerniku ogledalo.",
        "page": 66,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q021"
      },
      {
        "q": "Koji navod zaključuje kazivanje o odrazu osobina?",
        "opts": [
          "Vjernik je vjerniku ogledalo.",
          "Obećanje je dug.",
          "Tri puta mjeri, jednom reži.",
          "Klonjenje od grijeha je lakše nego traženje oprosta."
        ],
        "correct": 0,
        "ex": "Ogledalo je u ovoj pouci slika odnosa među ljudima i prepoznavanja osobina.",
        "page": 66,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q022"
      },
      {
        "q": "Ko su Kiramun-katibin prema ovoj lekciji?",
        "opts": [
          "Ljudi koji tumače snove.",
          "Naziv za učeničke bilježnice.",
          "Osobe koje preuzimaju odgovornost za tuđe grijehe.",
          "Meleci čuvari i cijenjeni pisari koji znaju i zapisuju čovjekova djela."
        ],
        "correct": 3,
        "ex": "Navod El-Infitar, 10–12 govori o čuvarima i cijenjenim pisarima.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q023"
      },
      {
        "q": "Kako lekcija raspoređuje zapisivanje dobrih i loših djela?",
        "opts": [
          "Melek na desnoj zapisuje loša, a na lijevoj dobra djela.",
          "Oba zapisuju samo riječi koje drugi čuju.",
          "Melek na desnoj strani zapisuje dobra, a na lijevoj loša djela.",
          "Zapisivanje zavisi od toga ko je čovjeku prijatelj."
        ],
        "correct": 2,
        "ex": "Tekst navodi i meleke ispred i iza čovjeka koji ga štite i brane.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q024"
      },
      {
        "q": "Koja su dva pratioca spomenuta u prepričanoj Poslanikovoj predaji?",
        "opts": [
          "Jedan rizničar i jedan tumač snova.",
          "Pratilac od džina i pratilac od meleka.",
          "Samo dva ljudska savjetnika.",
          "Jedan trgovac i jedan učenjak."
        ],
        "correct": 1,
        "ex": "U lekciji je svaki čovjek povezan s ovim pratiocima.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q025"
      },
      {
        "q": "Na šta prema lekciji nagovaraju pratilac od džina i pratilac od meleka?",
        "opts": [
          "Pratilac od džina na loša djela, a pratilac od meleka na dobra.",
          "Obojica samo na odustajanje od djelovanja.",
          "Obojica uvijek na ista djela bez razlike.",
          "Pratilac od meleka na prevaru, a od džina na iskrenost."
        ],
        "correct": 0,
        "ex": "Tekst potom izdvaja Poslanikov primjer i Allahovu pomoć protiv pratioca od džina.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q026"
      },
      {
        "q": "Kako Poslanik u predaji odgovara na pitanje ima li i on pratioca od džina?",
        "opts": [
          "Nema nikakvog pratioca.",
          "Pratilac ga oslobađa svake odgovornosti.",
          "Njegov pratilac uvijek opravdava loše postupke.",
          "Ima, ali mu je Allah pomogao protiv njega pa ga samo na dobro nagovara."
        ],
        "correct": 3,
        "ex": "Lekcija ovaj primjer povezuje s mogućnošću uspješne borbe protiv negativnih misli.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q027"
      },
      {
        "q": "Šta, prema tekstu, postižemo slijeđenjem i prakticiranjem dobra?",
        "opts": [
          "Prestajemo imati potrebu za preispitivanjem.",
          "Dobivamo pravo da ponižavamo druge.",
          "Postajemo jači i zreliji.",
          "Možemo zanemariti svaku posljedicu svojih postupaka."
        ],
        "correct": 2,
        "ex": "Vježbanje dobra jača čovjeka u odupiranju negativnim mislima i postupcima.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q028"
      },
      {
        "q": "Zašto je važno nastaviti preispitivati svoje postupke?",
        "opts": [
          "Da bismo uvijek našli tuđu krivicu.",
          "Preispitivanje pod utjecajem savjesti pomaže borbi protiv loših misli i djela.",
          "Da bismo se uvjerili da nikada ne možemo pogriješiti.",
          "Da bismo svaku odluku prepustili nagovoru."
        ],
        "correct": 1,
        "ex": "Lekcija odustajanje od preispitivanja opisuje kao predaju u toj borbi.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q029"
      },
      {
        "q": "S kojih strana šejtan prema kazivanju u rubrici nastoji zavoditi čovjeka?",
        "opts": [
          "Sprijeda, straga, zdesna i slijeva.",
          "Samo u društvu i nikada kada je čovjek sam.",
          "Samo onda kada čovjek nema nikakvih obaveza.",
          "Samo kroz jednu unaprijed poznatu situaciju."
        ],
        "correct": 0,
        "ex": "Nabrajanje naglašava potrebu trajne budnosti savjesti.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q030"
      },
      {
        "q": "Kako šejtan u navodu Ibrahim, 22 opisuje svoje obećanje u odnosu na Allahovo?",
        "opts": [
          "Oba obećanja jednako su pouzdana.",
          "Njegovo obećanje zamjenjuje Allahovo.",
          "On garantira da neće biti posljedica postupaka.",
          "Allah je dao pravo obećanje, a on je svoja obećanja iznevjerio."
        ],
        "correct": 3,
        "ex": "Ajet razotkriva nepouzdanost šejtanovih obećanja.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q031"
      },
      {
        "q": "Šta Ibrahim, 22 kaže o šejtanovoj vlasti nad onima koji su ga slijedili?",
        "opts": [
          "Oduzeo im je svaku mogućnost izbora.",
          "Preuzeo je njihovu odgovornost i oslobodio ih posljedica.",
          "Nije imao vlast nad njima, nego ih je pozivao, a oni su se odazivali.",
          "Prisiljavao ih je da čine dobro protiv njihove volje."
        ],
        "correct": 2,
        "ex": "Navod završava riječima da kore sami sebe, čime naglašava odgovornost za odazivanje.",
        "page": 66,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q032"
      },
      {
        "q": "Kako odgovoriti na tvrdnju „Za moj loš postupak kriv je samo šejtan”?",
        "opts": [
          "Prihvatiti tvrdnju i odustati od popravljanja.",
          "Prepoznati nagovaranje, ali prihvatiti odgovornost za vlastiti odabir i popraviti postupak.",
          "Zaključiti da savjest nema nikakvu ulogu.",
          "Prebaciti istu odgovornost na druga iz razreda."
        ],
        "correct": 1,
        "ex": "Odgovor primjenjuje poruku ajeta Ibrahim, 22.",
        "page": 66,
        "section": "Razmišljaj o ljudima",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q033"
      },
      {
        "q": "Koju odluku u razgovoru nakon vježbe lekcija izričito razmatra?",
        "opts": [
          "Možemo li odbiti sudjelovanje ili ono s čime se ne slažemo.",
          "Moramo li slijediti svaki nagovor bez razmišljanja.",
          "Treba li potpuno ukinuti vlastite odluke.",
          "Može li pohvala zamijeniti procjenu postupka."
        ],
        "correct": 0,
        "ex": "Razgovor povezuje izbor u vježbi s izborom postupaka u svakodnevnom životu.",
        "page": 66,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q034"
      },
      {
        "q": "Koja dva primjera iz vježbe prikazuju radnje koje možemo svjesno odabrati?",
        "opts": [
          "Odrediti tuđe misli i preuzeti njegov izbor.",
          "Promijeniti prošlost i izbrisati svaki zapis djela.",
          "Narediti drugome šta mora osjećati.",
          "Podignuti ruku i zamisliti nešto zelene boje."
        ],
        "correct": 3,
        "ex": "Pouka vježbe usmjerena je na promišljanje vlastitog izbora i postupanja.",
        "page": 66,
        "section": "Uradi, pokaži",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q035"
      },
      {
        "q": "Kako navod Jusuf, 53 započinje govor o duši?",
        "opts": [
          "Tvrdnjom da čovjek nikada nije odgovoran.",
          "Obećanjem da je svaka želja ispravna.",
          "Riječima „Ja ne pravdam sebe” i priznanjem da je duša sklona zlu, osim one kojoj se Gospodar smiluje.",
          "Pozivom da uvijek tražimo tuđe opravdanje."
        ],
        "correct": 2,
        "ex": "Navod spaja iskreno preispitivanje s potrebom Allahove milosti.",
        "page": 67,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q036"
      },
      {
        "q": "Koje dvije osobine Gospodara ističe završetak navoda Jusuf, 53?",
        "opts": [
          "Nepoznavanje postupaka i zaborav.",
          "Praštanje i samilost.",
          "Ovisnost i nemoć.",
          "Nesigurnost i kolebanje."
        ],
        "correct": 1,
        "ex": "Te osobine daju nadu uz poziv na odgovornost.",
        "page": 67,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q037"
      },
      {
        "q": "Šta je Omer ibn Abdulaziz molio u dovi navedenoj uz ovaj ajet?",
        "opts": [
          "Zaštitu od zla svoje duše.",
          "Pravo da zanemari vlastitu savjest.",
          "Moć da sve greške pripiše drugima.",
          "Oslobađanje od svakog dobrog postupka."
        ],
        "correct": 0,
        "ex": "Dova glasi „Gospodaru moj, od Tebe tražim zaštitu od zla moje duše”.",
        "page": 67,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q038"
      },
      {
        "q": "Kako razlikovati savjet i savjest u zadatku za poređenje?",
        "opts": [
          "Savjet i savjest označavaju isključivo tuđe naredbe.",
          "Savjest je zapisnik ocjena, a savjet naziv za kaznu.",
          "Savjet zamjenjuje svaku vlastitu procjenu i odluku.",
          "Savjet je preporuka kako postupiti, a savjest nas potiče da procjenjujemo ispravnost svojih postupaka."
        ],
        "correct": 3,
        "ex": "Zadaća traži poređenje bliskih riječi i njihovu vezu s odlučivanjem.",
        "page": 67,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q039"
      },
      {
        "q": "Šta treba posebno prikazati u igrokazu o pratiocima od džina i meleka?",
        "opts": [
          "Da čovjek nema mogućnost razmišljanja.",
          "Da su svi nagovori jednako dobri.",
          "Strategije savjesti i izbor između lošeg nagovora i dobrog savjeta.",
          "Da odgovornost uvijek pripada nekome izvan nas."
        ],
        "correct": 2,
        "ex": "Zadaće uključuju i sastav o prijatelju, prikaz savjesti bojom te poređenje čišćenja duše s čišćenjem kuće.",
        "page": 67,
        "section": "Izaberi zadaću",
        "afterIntro": true,
        "id": "savjest-ogledalo-duse-q040"
      }
    ],
    "exercises": [
      {
        "title": "Stid pred Allahovim darovima",
        "kind": "Pouka Ibrahima ibn Edhema",
        "source": "Kazivanje · str. 64",
        "parts": [
          "Pa",
          "kako",
          "se",
          "onda",
          "ne",
          "stidiš",
          "da",
          "činiš",
          "grijehe",
          "prema",
          "Allahu,",
          "a",
          "On",
          "te",
          "vidi,",
          "podario",
          "ti",
          "je",
          "život,",
          "opskrbu,",
          "dao",
          "ti",
          "zdravlje",
          "i",
          "snagu?!"
        ],
        "clozeWords": [
          "stidiš",
          "grijehe",
          "vidi",
          "život",
          "opskrbu",
          "zdravlje",
          "snagu"
        ],
        "id": "savjest-ogledalo-duse-s001",
        "clozeId": "savjest-ogledalo-duse-d001"
      },
      {
        "title": "Odluka o promjeni",
        "kind": "Riječi čovjeka iz kazivanja",
        "source": "str. 64",
        "parts": [
          "Tako",
          "mi",
          "Allaha,",
          "od",
          "danas",
          "neću",
          "griješiti!"
        ],
        "clozeWords": [
          "danas",
          "griješiti"
        ],
        "id": "savjest-ogledalo-duse-s002",
        "clozeId": "savjest-ogledalo-duse-d002"
      },
      {
        "title": "Upozorenje o gubitku stida",
        "kind": "Hadis",
        "source": "Uči od Poslanika, a.s. · str. 64",
        "parts": [
          "Ako",
          "se",
          "ne",
          "stidiš",
          "radi",
          "šta",
          "hoćeš!"
        ],
        "clozeWords": [
          "stidiš",
          "radi"
        ],
        "id": "savjest-ogledalo-duse-s003",
        "clozeId": "savjest-ogledalo-duse-d003"
      },
      {
        "title": "Stid i iman",
        "kind": "Hadis",
        "source": "str. 64",
        "parts": [
          "Stid",
          "je",
          "dio",
          "imana!"
        ],
        "clozeWords": [
          "Stid",
          "imana"
        ],
        "id": "savjest-ogledalo-duse-s004",
        "clozeId": "savjest-ogledalo-duse-d004"
      },
      {
        "title": "Smirena duša",
        "kind": "Ajeti",
        "source": "El-Fedžr, 27–30 · str. 65",
        "parts": [
          "A",
          "ti,",
          "o",
          "dušo",
          "smirena,",
          "vrati",
          "se",
          "Gospodaru",
          "svome",
          "zadovoljna,",
          "a",
          "i",
          "On",
          "tobom",
          "zadovoljan,",
          "uđi",
          "među",
          "robove",
          "Moje",
          "i",
          "uđi",
          "u",
          "džennet",
          "Moj!"
        ],
        "clozeWords": [
          "dušo",
          "smirena",
          "vrati",
          "zadovoljna",
          "zadovoljan",
          "robove",
          "džennet"
        ],
        "id": "savjest-ogledalo-duse-s005",
        "clozeId": "savjest-ogledalo-duse-d005"
      },
      {
        "title": "Zakletve u suri Eš-Šems",
        "kind": "Ajeti · prvi dio",
        "source": "Eš-Šems, 1–10 · str. 65",
        "parts": [
          "Tako",
          "mi",
          "Sunca",
          "i",
          "svjetla",
          "njegova,",
          "i",
          "Mjeseca",
          "kad",
          "ga",
          "prati,",
          "i",
          "dana",
          "kad",
          "ga",
          "vidljivim",
          "učini,",
          "i",
          "noći",
          "kad",
          "ga",
          "zakloni,",
          "i",
          "neba",
          "i",
          "Onog",
          "Koji",
          "ga",
          "sazda,",
          "i",
          "Zemlje",
          "i",
          "Onog",
          "Koji",
          "je",
          "ravnom",
          "učini,"
        ],
        "clozeWords": [
          "Sunca",
          "svjetla",
          "Mjeseca",
          "dana",
          "noći",
          "neba",
          "sazda",
          "Zemlje",
          "ravnom"
        ],
        "id": "savjest-ogledalo-duse-s006",
        "clozeId": "savjest-ogledalo-duse-d006"
      },
      {
        "title": "Čišćenje i stranputica duše",
        "kind": "Ajeti · završni dio",
        "source": "Eš-Šems, 1–10 · str. 65",
        "parts": [
          "i",
          "duše",
          "i",
          "Onog",
          "Koji",
          "je",
          "stvori",
          "pa",
          "joj",
          "put",
          "dobra",
          "i",
          "put",
          "zla",
          "shvatljivim",
          "učini,",
          "uspjet",
          "će",
          "samo",
          "onaj",
          "ko",
          "je",
          "očisti,",
          "a",
          "bit",
          "će",
          "izgubljen",
          "onaj",
          "koji",
          "je",
          "na",
          "stranputicu",
          "odvodi!"
        ],
        "clozeWords": [
          "duše",
          "stvori",
          "dobra",
          "zla",
          "shvatljivim",
          "očisti",
          "izgubljen",
          "stranputicu"
        ],
        "id": "savjest-ogledalo-duse-s007",
        "clozeId": "savjest-ogledalo-duse-d007"
      },
      {
        "title": "Čista duša · cijeli navod",
        "kind": "Ajeti",
        "source": "Eš-Šems, 1–10 · str. 65",
        "parts": [
          "Tako",
          "mi",
          "Sunca",
          "i",
          "svjetla",
          "njegova,",
          "i",
          "Mjeseca",
          "kad",
          "ga",
          "prati,",
          "i",
          "dana",
          "kad",
          "ga",
          "vidljivim",
          "učini,",
          "i",
          "noći",
          "kad",
          "ga",
          "zakloni,",
          "i",
          "neba",
          "i",
          "Onog",
          "Koji",
          "ga",
          "sazda,",
          "i",
          "Zemlje",
          "i",
          "Onog",
          "Koji",
          "je",
          "ravnom",
          "učini,",
          "i",
          "duše",
          "i",
          "Onog",
          "Koji",
          "je",
          "stvori",
          "pa",
          "joj",
          "put",
          "dobra",
          "i",
          "put",
          "zla",
          "shvatljivim",
          "učini,",
          "uspjet",
          "će",
          "samo",
          "onaj",
          "ko",
          "je",
          "očisti,",
          "a",
          "bit",
          "će",
          "izgubljen",
          "onaj",
          "koji",
          "je",
          "na",
          "stranputicu",
          "odvodi!"
        ],
        "clozeWords": [
          "Sunca",
          "svjetla",
          "Mjeseca",
          "dana",
          "noći",
          "neba",
          "Zemlje",
          "duše",
          "stvori",
          "dobra",
          "zla",
          "očisti",
          "izgubljen",
          "stranputicu",
          "odvodi"
        ],
        "id": "savjest-ogledalo-duse-s008",
        "clozeId": "savjest-ogledalo-duse-d008"
      },
      {
        "title": "Ogledalo vjernika",
        "kind": "Hadiska poruka",
        "source": "Lijepo je znati i ovo · str. 66",
        "parts": [
          "Vjernik",
          "je",
          "vjerniku",
          "ogledalo."
        ],
        "clozeWords": [
          "Vjernik",
          "ogledalo"
        ],
        "id": "savjest-ogledalo-duse-s009",
        "clozeId": "savjest-ogledalo-duse-d009"
      },
      {
        "title": "Cijenjeni pisari",
        "kind": "Ajeti",
        "source": "El-Infitar, 10–12 · str. 66",
        "parts": [
          "A",
          "nad",
          "vama",
          "bdiju",
          "čuvari,",
          "kod",
          "Nas",
          "cijenjeni",
          "pisari,",
          "koji",
          "znaju",
          "ono",
          "što",
          "radite."
        ],
        "clozeWords": [
          "čuvari",
          "cijenjeni",
          "pisari",
          "znaju",
          "radite"
        ],
        "id": "savjest-ogledalo-duse-s010",
        "clozeId": "savjest-ogledalo-duse-d010"
      },
      {
        "title": "Pratioci i nagovaranje",
        "kind": "Sadržaj predaje prepričan u udžbeniku",
        "source": "Pamti i primjenjuj · str. 66",
        "parts": [
          "Pratilac",
          "od",
          "džina",
          "nas",
          "nagovara",
          "na",
          "loša",
          "djela,",
          "dok",
          "nas",
          "pratilac",
          "od",
          "meleka",
          "nagovara",
          "na",
          "dobra",
          "djela."
        ],
        "clozeWords": [
          "džina",
          "loša",
          "meleka",
          "dobra"
        ],
        "id": "savjest-ogledalo-duse-s011",
        "clozeId": "savjest-ogledalo-duse-d011"
      },
      {
        "title": "Obećanja, nagovor i odgovornost",
        "kind": "Ajet · odlomak",
        "source": "Ibrahim, 22 · str. 66",
        "parts": [
          "Allah",
          "vam",
          "je",
          "pravo",
          "obećanje",
          "dao,",
          "a",
          "ja",
          "sam",
          "svoja",
          "obećanja",
          "iznevjerio;",
          "ali",
          "ja",
          "nisam",
          "nikakve",
          "vlasti",
          "nad",
          "vama",
          "imao,",
          "samo",
          "sam",
          "vas",
          "pozivao",
          "i",
          "vi",
          "ste",
          "mi",
          "se",
          "odazivali;",
          "zato",
          "ne",
          "korite",
          "mene,",
          "već",
          "sami",
          "sebe..."
        ],
        "clozeWords": [
          "pravo",
          "obećanje",
          "iznevjerio",
          "vlasti",
          "pozivao",
          "odazivali",
          "korite",
          "sebe"
        ],
        "id": "savjest-ogledalo-duse-s012",
        "clozeId": "savjest-ogledalo-duse-d012"
      },
      {
        "title": "Duša i Gospodarova milost",
        "kind": "Ajet",
        "source": "Jusuf, 53 · str. 67",
        "parts": [
          "Ja",
          "ne",
          "pravdam",
          "sebe,",
          "ta",
          "duša",
          "je",
          "sklona",
          "zlu,",
          "osim",
          "one",
          "kojoj",
          "se",
          "Gospodar",
          "moj",
          "smiluje.",
          "Gospodar",
          "moj",
          "zaista",
          "prašta",
          "i",
          "Samilostan",
          "je."
        ],
        "clozeWords": [
          "pravdam",
          "duša",
          "sklona",
          "zlu",
          "smiluje",
          "prašta",
          "Samilostan"
        ],
        "id": "savjest-ogledalo-duse-s013",
        "clozeId": "savjest-ogledalo-duse-d013"
      },
      {
        "title": "Zaštita od zla duše",
        "kind": "Dova Omera ibn Abdulaziza",
        "source": "Lijepo je znati i ovo · str. 67",
        "parts": [
          "Gospodaru",
          "moj,",
          "od",
          "Tebe",
          "tražim",
          "zaštitu",
          "od",
          "zla",
          "moje",
          "duše."
        ],
        "clozeWords": [
          "zaštitu",
          "zla",
          "duše"
        ],
        "id": "savjest-ogledalo-duse-s014",
        "clozeId": "savjest-ogledalo-duse-d014"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja, od kojih su 33 sa stranica 65–67. Naglasak je na ajetima o duši, hadisima, melecima, strategijama savjesti i odgovornosti za vlastiti izbor.",
    "notes": [
      [
        "Savjet koji budi savjest · str. 64",
        "Ibrahim ibn Edhem podsjeća čovjeka da ga Allah vidi, da živi na Njegovoj zemlji i koristi Njegovu opskrbu. Podsjeća ga i na smrt, zapis djela i svjedoke. Čovjek prepoznaje odgovornost i odlučuje prestati griješiti. Hadisi povezuju stid s imanom i čuvanjem od loših postupaka."
      ],
      [
        "Smirena i čista duša · str. 65",
        "El-Fedžr, 27–30 obraća se smirenoj duši i poziva je među Allahove robove i u Njegov džennet. Eš-Šems, 1–10 govori o putu dobra i zla te uspjehu onoga ko očisti dušu."
      ],
      [
        "Strategije savjesti · str. 65",
        "Procijeni koliko te od lošeg postupka zaustavljaju svijest da te Allah gleda, misao o zapisivanju djela, odbijanje šejtanskog nagovora i briga da ne osramotiš porodicu. Dodaj svoje primjere i razmotri ih s nastavnikom, roditeljima ili vršnjacima."
      ],
      [
        "Ogledalo i lijepe poruke · str. 65–66",
        "Pouka „Vjernik je vjerniku ogledalo” potiče prepoznavanje vlastitih osobina u odnosu prema drugima. Razredna aktivnost s ogledalima koristi pozitivne poruke i dobrovoljno dijeljenje osjećanja."
      ],
      [
        "Pisari, pratioci i izbor · str. 66",
        "Kiramun-katibin zapisuju djela. Desni pisar zapisuje dobra, lijevi loša. Pratilac od džina nagovara na loše, a od meleka na dobro. U Poslanikovom primjeru istaknuta je Allahova pomoć. Ibrahim, 22 govori o nepouzdanom šejtanovom obećanju i odgovornosti onih koji su se odazvali."
      ],
      [
        "Preispitivanje i dova · str. 67",
        "Jusuf, 53 povezuje preispitivanje duše s Allahovim praštanjem i samilošću. Omer ibn Abdulaziz moli zaštitu od zla svoje duše. Zadaće podstiču učenje ajeta, igrokaz o izboru, razgovor o prijateljstvu te poređenje savjeta i savjesti."
      ]
    ],
    "tables": [
      {
        "title": "Samoprocjena strategija savjesti · str. 65",
        "headers": [
          "Od ružnih postupaka me sprečava",
          "Mogući odgovori"
        ],
        "rows": [
          [
            "Sjetim se da me Allah, dž.š., gleda.",
            "Da / ne / ponekad"
          ],
          [
            "Pomislim kako će sve što uradim zapisati meleci.",
            "Da / ne / ponekad"
          ],
          [
            "Prepoznam šejtansko nagovaranje i ne dam da me nagovaraju.",
            "Da / ne / ponekad"
          ],
          [
            "Ne želim osramotiti svoju porodicu.",
            "Da / ne / ponekad"
          ],
          [
            "Moja dodatna strategija savjesti.",
            "Napiši primjer i procijeni ga."
          ]
        ]
      }
    ],
    "note": "Ajeti, hadisi, pouke iz kazivanja i prepričani sadržaj predaje označeni su zasebno. Navod Eš-Šems dostupan je po dijelovima i u cijelosti. U navodu El-Infitar ispravljena je očita štamparska greška „ono to radite” u „ono što radite”."
  },
  {
    "id": "zivot-vjera-ljubav-nada",
    "title": "Život u vjeri, ljubavi i nadi",
    "pages": "68–70",
    "questions": [
      {
        "q": "Šta u uvodnoj izreci Bediuzzamana Saida Nursija stoji naspram prolaznih nepogoda?",
        "opts": [
          "Materijalna dobra koja je uspio prikupiti.",
          "Vječne istine koje je musliman izabrao za cilj.",
          "Pohvale koje dobiva od drugih ljudi.",
          "Izbjegavanje svakog životnog zadatka."
        ],
        "correct": 1,
        "ex": "Izreka usmjerava pogled na trajni cilj, a prolazne teškoće posmatra u odnosu na njega.",
        "page": 68,
        "section": "Vjera i smisao · uvodna pouka",
        "afterIntro": false,
        "id": "zivot-vjera-ljubav-nada-q001"
      },
      {
        "q": "Koji slijed povezuje Nursijeva uvodna poruka?",
        "opts": [
          "Lijepo gledanje, lijepo razmišljanje i osjećanje ukusa života.",
          "Stjecanje imetka, izbjegavanje rada i spokojstvo.",
          "Strah od ljudi, povlačenje i uspjeh.",
          "Zaboravljanje cilja, odustajanje i nada."
        ],
        "correct": 0,
        "ex": "Način na koji gledamo utiče na razmišljanje i doživljaj života.",
        "page": 68,
        "section": "Vjera i smisao · uvodna pouka",
        "afterIntro": false,
        "id": "zivot-vjera-ljubav-nada-q002"
      },
      {
        "q": "Šta prema uvodu čovjek često zanemari u trci za materijalnim dobrima?",
        "opts": [
          "Potrebu za novim posjedima.",
          "Želju za ovosvjetskim uživanjima.",
          "Poređenje vlastitog imetka s tuđim.",
          "Svoje duhovne potrebe."
        ],
        "correct": 3,
        "ex": "Uvod upozorava na zaboravljanje duhovnih potreba uslijed zaokupljenosti materijalnim.",
        "page": 68,
        "section": "Vjera i smisao · uvodna pouka",
        "afterIntro": false,
        "id": "zivot-vjera-ljubav-nada-q003"
      },
      {
        "q": "Zašto je vjera u uvodu opisana kao snažan pokretač?",
        "opts": [
          "Obećava da vjernik nikada neće imati problema.",
          "Čini trud nepotrebnim u teškim prilikama.",
          "Daje snagu da čovjek istrajava uprkos životnim problemima.",
          "Usmjerava čovjeka samo na materijalnu dobit."
        ],
        "correct": 2,
        "ex": "Pouka povezuje vjeru s istrajnošću, a ne s odsustvom iskušenja.",
        "page": 68,
        "section": "Vjera i smisao · uvodna pouka",
        "afterIntro": false,
        "id": "zivot-vjera-ljubav-nada-q004"
      },
      {
        "q": "Kojim razlogom lekcija objašnjava ljubav prema Allahu?",
        "opts": [
          "Ljubav vrijedi samo kada odmah donese imetak.",
          "On je naš Stvoritelj, Stvoritelj znanog i neznanog.",
          "Čovjek je potpuno neovisan o svome Stvoritelju.",
          "Ljubav se pokazuje jedino riječima pred ljudima."
        ],
        "correct": 1,
        "ex": "Tekst podsjeća da bez Njega ne bi bilo nas niti bilo čega drugog.",
        "page": 68,
        "section": "Ljubav prema Allahu",
        "afterIntro": false,
        "id": "zivot-vjera-ljubav-nada-q005"
      },
      {
        "q": "Šta znači iman, kako je objašnjeno u hadisu?",
        "opts": [
          "Vjerovanje.",
          "Rodbinska veza.",
          "Materijalno bogatstvo.",
          "Životno iskušenje."
        ],
        "correct": 0,
        "ex": "Udžbenik uz riječ iman u zagradi navodi značenje vjerovanje.",
        "page": 69,
        "section": "Hadis o slasti imana · početak na str. 68",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q006"
      },
      {
        "q": "Šta znači kufr, kako je objašnjeno u istom hadisu?",
        "opts": [
          "Nada.",
          "Samilost.",
          "Zahvalnost.",
          "Nevjerovanje."
        ],
        "correct": 3,
        "ex": "U tekstu hadisa uz kufr stoji objašnjenje nevjerovanje.",
        "page": 69,
        "section": "Hadis o slasti imana · početak na str. 68",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q007"
      },
      {
        "q": "Koja je prva od tri osobine povezane sa slašću imana?",
        "opts": [
          "Da čovjek sve ljude voli samo zbog njihove koristi.",
          "Da mu tuđa pohvala bude važnija od svega.",
          "Da Allah i Njegov poslanik budu draži od svega ostalog.",
          "Da ljubav prema imetku određuje svaki izbor."
        ],
        "correct": 2,
        "ex": "Prvi uvjet odnosi se na prvenstvo ljubavi prema Allahu i Njegovom poslaniku.",
        "page": 69,
        "section": "Hadis o slasti imana · početak na str. 68",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q008"
      },
      {
        "q": "Koji razlog ljubavi prema čovjeku navodi drugi uvjet iz hadisa?",
        "opts": [
          "Da nam mora uzvratiti darom.",
          "Da ga volimo samo radi Allaha.",
          "Da je nužno naš rođak.",
          "Da od njega očekujemo položaj."
        ],
        "correct": 1,
        "ex": "Hadis ističe ljubav radi Allaha, bez uslovljavanja ličnom koristi.",
        "page": 69,
        "section": "Hadis o slasti imana · početak na str. 68",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q009"
      },
      {
        "q": "S čim hadis poredi odbojnost prema povratku u kufr?",
        "opts": [
          "S odbojnošću prema tome da čovjek bude bačen u vatru.",
          "S nevoljkošću da se odrekne pohvale.",
          "Sa strahom od gubitka trgovine.",
          "S izbjegavanjem susreta s nepoznatim ljudima."
        ],
        "correct": 0,
        "ex": "Treći uvjet govori o čuvanju vjere nakon što je Allah čovjeka izbavio iz nevjerovanja.",
        "page": 69,
        "section": "Hadis o slasti imana · početak na str. 68",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q010"
      },
      {
        "q": "Zašto lekcija posebno izdvaja ljubav prema Muhammedu, a.s.?",
        "opts": [
          "Uputa se odnosi samo na stjecanje zemaljskog bogatstva.",
          "Njegov primjer ukida potrebu za vlastitim trudom.",
          "Ljubav prema njemu zamjenjuje svako dobro djelo.",
          "Allah je preko njega poslao uputu za sreću na oba svijeta."
        ],
        "correct": 3,
        "ex": "Tekst povezuje ljubav prema Poslaniku s uputom koju je prenio.",
        "page": 69,
        "section": "Ljubav prema Muhammedu, a.s. · Alu Imran, 31",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q011"
      },
      {
        "q": "Kako se prema ajetu Alu Imran, 31 pokazuje ljubav prema Allahu?",
        "opts": [
          "Samo izgovaranjem tvrdnje da volimo.",
          "Izbjegavanjem svake životne obaveze.",
          "Slijeđenjem Poslanika.",
          "Mjerenjem vrijednosti ljudi prema imetku."
        ],
        "correct": 2,
        "ex": "Poziv „Ako Allaha volite, mene slijedite” povezuje ljubav i postupanje.",
        "page": 69,
        "section": "Ljubav prema Muhammedu, a.s. · Alu Imran, 31",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q012"
      },
      {
        "q": "Koja su dva obećanja povezana sa slijeđenjem Poslanika u ovom ajetu?",
        "opts": [
          "Veliki imetak i odsustvo svih iskušenja.",
          "Allahova ljubav i oprost grijeha.",
          "Ugled među ljudima i pravo na oholost.",
          "Sloboda od obaveza i trajna bezbrižnost."
        ],
        "correct": 1,
        "ex": "Ajet kaže da će Allah voljeti one koji slijede Poslanika i oprostiti im grijehe.",
        "page": 69,
        "section": "Ljubav prema Muhammedu, a.s. · Alu Imran, 31",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q013"
      },
      {
        "q": "Koje Allahove osobine ističe završetak navoda Alu Imran, 31?",
        "opts": [
          "Praštanje i samilost.",
          "Zaborav i kolebanje.",
          "Potrebu za pomoći i slabost.",
          "Ovisnost o stvorenjima i neznanje."
        ],
        "correct": 0,
        "ex": "Završne riječi glase da Allah prašta i Samilostan je.",
        "page": 69,
        "section": "Ljubav prema Muhammedu, a.s. · Alu Imran, 31",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q014"
      },
      {
        "q": "Koji odnos prema životu opisuje ova lekcija?",
        "opts": [
          "Uvjerenje da teškoće dokazuju da trud nema smisla.",
          "Očekivanje da život nikada ne donosi iskušenja.",
          "Zanemarivanje svega što šteti životu.",
          "Realističan i optimističan pogled, uz nadu u Allahovu pomoć."
        ],
        "correct": 3,
        "ex": "Ljubav prema životu povezana je s nadom da Allah daje izlaz iz problema.",
        "page": 69,
        "section": "Ljubav prema životu · hadis i dova",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q015"
      },
      {
        "q": "Koji postupak najbolje primjenjuje pouku o ljubavi prema životu?",
        "opts": [
          "Smatrati zdravlje nevažnim čim naiđe problem.",
          "Izlagati život šteti da bismo dokazali hrabrost.",
          "Čuvati život i kloniti se onoga što mu šteti.",
          "Odustati od svakog nastojanja da se teškoća riješi."
        ],
        "correct": 2,
        "ex": "Tekst posebno upozorava na štetnost droge, alkohola i svega što ugrožava život.",
        "page": 69,
        "section": "Ljubav prema životu · hadis i dova",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q016"
      },
      {
        "q": "Šta hadis savjetuje osobi koju je zadesila nesreća?",
        "opts": [
          "Da zaključi da nijedan izlaz nije moguć.",
          "Da ne priželjkuje smrt zbog nesreće, nego da se obrati Allahu dovom.",
          "Da prestane čuvati svoj život.",
          "Da svako iskušenje smatra trajnim porazom."
        ],
        "correct": 1,
        "ex": "Hadis usmjerava čovjeka na dovu i povjerenje u Allahovo znanje.",
        "page": 69,
        "section": "Ljubav prema životu · hadis i dova",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q017"
      },
      {
        "q": "Koje dvije molbe sadrži dova iz hadisa o životu?",
        "opts": [
          "Za život dok je život bolji za nas i za smrt ako je ona bolja za nas.",
          "Za život bez obaveza i za imetak bez truda.",
          "Za uspjeh po svaku cijenu i za tuđi neuspjeh.",
          "Za nestanak svih drugih ljudi i njihovih problema."
        ],
        "correct": 0,
        "ex": "Dova prepušta Allahu ono što je za čovjeka bolje.",
        "page": 69,
        "section": "Ljubav prema životu · hadis i dova",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q018"
      },
      {
        "q": "Šta prvenstveno znači ljubav u ime Allaha prema ovoj lekciji?",
        "opts": [
          "Ljubav samo prema imućnim ljudima.",
          "Ljubav samo uz obećanu protuuslugu.",
          "Ljubav koja zavisi isključivo od srodstva.",
          "Ljubav bez ličnog interesa."
        ],
        "correct": 3,
        "ex": "Ovaj odlomak suprotstavlja iskrenu ljubav stavljanju interesa u prvi plan.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q019"
      },
      {
        "q": "Koga hadis opisuje kao ljude čijem položaju zavide i poslanici i šehidi?",
        "opts": [
          "One koji svaki odnos zasnivaju na poklonima.",
          "One koji svoju vrijednost mjere samo imetkom.",
          "One koji su se zavoljeli u ime Allaha, bez rodbinske ili imovinske koristi.",
          "One koji prijateljuju samo s rođacima radi nasljedstva."
        ],
        "correct": 2,
        "ex": "U uvodu hadisa naglašeno je da ti ljudi sami nisu ni poslanici ni šehidi.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q020"
      },
      {
        "q": "Koje dvije veze hadis izričito isključuje kao osnov te ljubavi?",
        "opts": [
          "Zajednički jezik i mjesto stanovanja.",
          "Rodbinsku vezu i ljubav radi imetka.",
          "Dobročinstvo i iskrenost.",
          "Međusobno poštovanje i pomoć."
        ],
        "correct": 1,
        "ex": "Poruka ne zabranjuje ljubav prema rodbini, nego ističe ljubav koja nije uslovljena srodstvom ili imetkom.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q021"
      },
      {
        "q": "Kako hadis opisuje lica i položaj tih ljudi?",
        "opts": [
          "Lica su im ispunjena nurom, a nalaze se na uzvišenjima od svjetlosti.",
          "Lica su im skrivena, a položaj određen bogatstvom.",
          "Lica su im prepoznatljiva samo rođacima.",
          "Njihov položaj zavisi od broja primljenih darova."
        ],
        "correct": 0,
        "ex": "Opis svjetlosti prati govor o posebnom položaju kod Allaha.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q022"
      },
      {
        "q": "Po čemu se njihov položaj na Sudnjem danu razlikuje od opisanog straha drugih?",
        "opts": [
          "Moći će proizvoljno mijenjati tuđa djela.",
          "Njihova sigurnost potjecat će iz imetka.",
          "Njihova rodbina će sama određivati ishod suda.",
          "Neće strahovati niti se jako prepasti kada drugi budu strahovali."
        ],
        "correct": 3,
        "ex": "Hadis povezuje njihovu sigurnost s ljubavlju u ime Allaha.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q023"
      },
      {
        "q": "Kako hadis naziva ove ljude u završnoj poruci?",
        "opts": [
          "Trgovcima kojima je svaka dobit zagarantirana.",
          "Ljudima koji nikada nisu imali životnih obaveza.",
          "Allahovim prijateljima, koji se neće imati čega bojati niti za čim tugovati.",
          "Rođacima svih poslanika i šehida."
        ],
        "correct": 2,
        "ex": "Završetak hadisa ističe prijateljstvo, sigurnost i odsustvo tuge.",
        "page": 69,
        "section": "Ljubav u ime Allaha · hadis",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q024"
      },
      {
        "q": "Kako lekcija određuje nadu s islamskog gledišta?",
        "opts": [
          "Kao očekivanje uspjeha bez ikakvog djelovanja.",
          "Kao oslanjanje na Božiju milost i pouzdanje u nju.",
          "Kao uvjerenje da su nam poznati svi budući događaji.",
          "Kao odustajanje od odgovornosti za postupke."
        ],
        "correct": 1,
        "ex": "Nada je povezana s Allahovom milošću, ali i s čovjekovim trudom.",
        "page": 69,
        "section": "Nada nasuprot očaju",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q025"
      },
      {
        "q": "Šta znači živjeti između nade i straha prema ovoj lekciji?",
        "opts": [
          "Nadati se Allahovoj milosti, izvršavati obaveze i kloniti se zabranjenog.",
          "Samo se nadati i zanemariti sve obaveze.",
          "Samo strahovati i izgubiti svaku nadu.",
          "Smjenjivati dobra i loša djela bez preispitivanja."
        ],
        "correct": 0,
        "ex": "Pouka traži ravnotežu nade i odgovornosti, bez odustajanja ili neodgovornog oslanjanja samo na nadu.",
        "page": 69,
        "section": "Nada nasuprot očaju",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q026"
      },
      {
        "q": "Koji primjer pokazuje pogrešno oslanjanje samo na nadu?",
        "opts": [
          "Nakon greške truditi se da se ona ispravi.",
          "U teškoći nastaviti raditi i učiti dovu.",
          "Nadati se dobru uz izvršavanje obaveza.",
          "Očekivati milost, a svjesno zanemarivati naredbe i zabrane."
        ],
        "correct": 3,
        "ex": "Nada prema lekciji ne služi kao opravdanje za zanemarivanje odgovornosti.",
        "page": 69,
        "section": "Nada nasuprot očaju",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q027"
      },
      {
        "q": "Koji stav najbolje odgovara poruci o nadi u najtežim iskušenjima?",
        "opts": [
          "Čekati da svi problemi nestanu prije bilo kojeg pokušaja.",
          "Proglasiti svaki neuspjeh konačnim ishodom.",
          "Truditi se i pouzdati se u Allaha i kada je teško.",
          "Odustati od obaveza čim se pojavi prepreka."
        ],
        "correct": 2,
        "ex": "Tekst izričito povezuje nadu, trud i pouzdanje u Allaha.",
        "page": 69,
        "section": "Nada nasuprot očaju",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q028"
      },
      {
        "q": "Koju zajedničku poruku nose primjeri sunca poslije kiše i proljeća poslije zime?",
        "opts": [
          "Svaki težak period zauvijek ostaje isti.",
          "Promjena teških prilika hrani nadu i istrajnost.",
          "Prirodne promjene ukidaju potrebu za trudom.",
          "Čovjek unaprijed zna tačno vrijeme svakog olakšanja."
        ],
        "correct": 1,
        "ex": "Slikoviti primjeri podstiču izdržljivost i povjerenje da teškoća nije jedina moguća slika života.",
        "page": 69,
        "section": "Nada nasuprot očaju",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q029"
      },
      {
        "q": "Ko se kome obraća u navodu Jusuf, 87?",
        "opts": [
          "Jakub, a.s., svojim sinovima.",
          "Jusuf, a.s., egipatskom vladaru.",
          "Musa, a.s., faraonu.",
          "Ibrahim, a.s., svome ocu."
        ],
        "correct": 0,
        "ex": "Udžbenik najavljuje ajet kao savjet Jakuba, a.s., njegovim sinovima.",
        "page": 69,
        "section": "Jakubov savjet · Jusuf, 87",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q030"
      },
      {
        "q": "Koji konkretan zadatak Jakub daje sinovima uz poruku nade?",
        "opts": [
          "Da prekinu potragu i čekaju bez djelovanja.",
          "Da traže samo izgubljeni imetak.",
          "Da vijest zadrže za sebe i nikoga ništa ne pitaju.",
          "Da odu i raspitaju se za Jusufa i njegova brata."
        ],
        "correct": 3,
        "ex": "Ajet povezuje nadu s konkretnim nastojanjem i traženjem.",
        "page": 69,
        "section": "Jakubov savjet · Jusuf, 87",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q031"
      },
      {
        "q": "Šta se u ajetu ponavlja kao ono u šta ne treba gubiti nadu?",
        "opts": [
          "Vlastita nepogrešivost.",
          "Trajnost zemaljskog bogatstva.",
          "Allahova milost.",
          "Obećanje da neće biti iskušenja."
        ],
        "correct": 2,
        "ex": "Središnji poziv glasi „i ne gubite nadu u Allahovu milost”.",
        "page": 69,
        "section": "Jakubov savjet · Jusuf, 87",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q032"
      },
      {
        "q": "Šta Nursi suprotstavlja čovjekovoj slabosti i siromaštvu u završnoj pouci?",
        "opts": [
          "Potpuno odsustvo potreba i obaveza.",
          "Mnogobrojne teškoće, rastuće potrebe i teške životne obaveze.",
          "Čovjekovu moć da sam kontroliše sve događaje.",
          "Sigurnost da niko nikada ne treba pomoć."
        ],
        "correct": 1,
        "ex": "Pouka polazi od ograničenosti čovjeka i veličine tereta s kojima se susreće.",
        "page": 69,
        "section": "Pouka Bediuzzamana Saida Nursija",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q033"
      },
      {
        "q": "Gdje Nursijeva pouka upućuje čovjeka da traži oslonac i smirenje?",
        "opts": [
          "U pouzdanju u Visokog i Moćnog i prepuštanju komande Njemu.",
          "U uvjerenju da sam mora kontrolisati sve.",
          "U poricanju svih vlastitih potreba.",
          "U procjeni vlastite vrijednosti samo prema imetku."
        ],
        "correct": 0,
        "ex": "Pouka ističe oslonac na Allaha i smirenje uz Njega.",
        "page": 69,
        "section": "Pouka Bediuzzamana Saida Nursija",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q034"
      },
      {
        "q": "Koju ulogu ljubavi ističe rubrika „Lijepo je znati i ovo”?",
        "opts": [
          "Ljubav služi samo stvaranju korisnih poznanstava.",
          "Ljubav je važna samo u odnosima s rođacima.",
          "Ljubav vrijedi jedino kada donosi materijalnu nagradu.",
          "Ljubav je u prirodi islama i vodi sreći na ovom i budućem svijetu."
        ],
        "correct": 3,
        "ex": "Rubrika ljubav naziva garancijom života i povezuje je sa srećom na oba svijeta.",
        "page": 69,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q035"
      },
      {
        "q": "Čime su upoređene ljubav i mržnja i u šta se neprijateljstvo može pretvoriti?",
        "opts": [
          "Kišom i morem; u zavist i oholost.",
          "Vjetrom i oblakom; u ravnodušnost i osvetu.",
          "Svjetlom i mrakom; u sažaljenje i nježnost kada se ljubav nađe u srcu.",
          "Zemljom i kamenom; u želju za imetkom."
        ],
        "correct": 2,
        "ex": "Ova rubrika naglašava suprotnost ljubavi i mržnje te preobražaj neprijateljstva.",
        "page": 69,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q036"
      },
      {
        "q": "Koja primjena najbolje odgovara Ikbalovoj poruci da je ljubav lijek, život i snaga?",
        "opts": [
          "Na svaki nesporazum odgovoriti ponižavanjem.",
          "Na napetost odgovoriti postupkom brige koji popravlja odnos.",
          "Pokazivati ljubav samo kada očekujemo dar.",
          "Namjerno produbljivati sukob da bismo pokazali moć."
        ],
        "correct": 1,
        "ex": "Zadaća traži primjenu izreke Muhammeda Ikbala u vlastitom životu.",
        "page": 70,
        "section": "Odaberi zadaću · primjena izreka",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q037"
      },
      {
        "q": "Koju vezu naglašava izreka o imanu i napredovanju, potpisana u udžbeniku imenom dr. Alexis Correl?",
        "opts": [
          "Vjerovanje pokreće čovjeka putem uspjeha prema cilju.",
          "Vjerovanje znači trajno stajanje u mjestu.",
          "Napredovanje se postiže isključivo tuđim trudom.",
          "Za ostvarenje cilja nije potrebno nikakvo djelovanje."
        ],
        "correct": 0,
        "ex": "Izreka potiče preispitivanje vlastitog napredovanja i djelovanja.",
        "page": 70,
        "section": "Odaberi zadaću · primjena izreka",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q038"
      },
      {
        "q": "Šta Bekir Berk povezuje s nadom i gledanjem ljepše strane događaja?",
        "opts": [
          "Sigurnost da drugi nikada neće pogriješiti.",
          "Pravo da zanemarimo svaku teškoću drugih.",
          "Uvjerenje da su nam svi ishodi unaprijed poznati.",
          "Spokojstvo i radost života."
        ],
        "correct": 3,
        "ex": "Njegova izreka govori o pozitivnom pogledu koji čovjeka veže za život nadom.",
        "page": 70,
        "section": "Odaberi zadaću · primjena izreka",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q039"
      },
      {
        "q": "Koji rad najpotpunije ispunjava završne praktične zadatke lekcije?",
        "opts": [
          "Samo prepisati naslov i pobrojati imovinu prijatelja.",
          "Opisati problem bez razmišljanja o mogućem rješenju.",
          "Razmotriti s drugom rješenje jednog iskušenja i navesti prema kome pokazujemo ljubav u ime Allaha.",
          "Napisati imena ljudi od kojih očekujemo protuuslugu."
        ],
        "correct": 2,
        "ex": "Prvi zadatak traži prijedlog postupanja u teškoći, a grozd primjere ljubavi u ime Allaha.",
        "page": 70,
        "section": "Uradi i pokaži · Nacrtaj i dopuni grozd",
        "afterIntro": true,
        "id": "zivot-vjera-ljubav-nada-q040"
      }
    ],
    "exercises": [
      {
        "title": "Trajni cilj i prolazne teškoće",
        "kind": "Izreka Bediuzzamana Saida Nursija",
        "source": "str. 68",
        "parts": [
          "Za",
          "jednog",
          "muslimana,",
          "naspram",
          "vječnih",
          "istina",
          "koje",
          "je",
          "sebi",
          "izabrao",
          "za",
          "cilj,",
          "prolazne",
          "nepogode",
          "i",
          "problemi",
          "nemaju",
          "nikakve",
          "vrijednosti."
        ],
        "clozeWords": [
          "muslimana",
          "vječnih",
          "istina",
          "cilj",
          "prolazne",
          "nepogode"
        ],
        "id": "zivot-vjera-ljubav-nada-s001",
        "clozeId": "zivot-vjera-ljubav-nada-d001"
      },
      {
        "title": "Lijep pogled i ukus života",
        "kind": "Izreka Bediuzzamana Saida Nursija",
        "source": "str. 68",
        "parts": [
          "Da,",
          "tako",
          "je:",
          "Ko",
          "lijepo",
          "gleda",
          "lijepo",
          "razmišlja.",
          "Ko",
          "lijepo",
          "razmišlja",
          "osjeća",
          "ukus",
          "života."
        ],
        "clozeWords": [
          "gleda",
          "razmišlja",
          "osjeća",
          "ukus",
          "života"
        ],
        "id": "zivot-vjera-ljubav-nada-s002",
        "clozeId": "zivot-vjera-ljubav-nada-d002"
      },
      {
        "title": "Tri osobine za slast imana",
        "kind": "Hadis",
        "source": "str. 68–69",
        "parts": [
          "Ko",
          "bude",
          "imao",
          "troje",
          "osjetit",
          "će",
          "slast",
          "imana",
          "(vjerovanja):",
          "Da",
          "mu",
          "Allah",
          "i",
          "Njegov",
          "poslanik",
          "budu",
          "draži",
          "od",
          "svega",
          "ostalog,",
          "da",
          "voli",
          "čovjeka",
          "samo",
          "radi",
          "Allaha,",
          "da",
          "mrzi",
          "povratak",
          "u",
          "kufr",
          "(nevjerovanje)",
          "nakon",
          "što",
          "ga",
          "je",
          "Allah",
          "iz",
          "njega",
          "izbavio",
          "kao",
          "što",
          "mrzi",
          "da",
          "bude",
          "bačen",
          "u",
          "vatru."
        ],
        "clozeWords": [
          "troje",
          "slast",
          "imana",
          "vjerovanja",
          "poslanik",
          "draži",
          "čovjeka",
          "povratak",
          "kufr",
          "nevjerovanje",
          "izbavio",
          "bačen",
          "vatru"
        ],
        "id": "zivot-vjera-ljubav-nada-s003",
        "clozeId": "zivot-vjera-ljubav-nada-d003"
      },
      {
        "title": "Ljubav i slijeđenje Poslanika",
        "kind": "Ajet",
        "source": "Alu Imran, 31 · str. 69",
        "parts": [
          "Reci:",
          "Ako",
          "Allaha",
          "volite,",
          "mene",
          "slijedite,",
          "i",
          "vas",
          "će",
          "Allah",
          "voljeti",
          "i",
          "grijehe",
          "vam",
          "oprostiti,",
          "a",
          "Allah",
          "prašta",
          "i",
          "Samilostan",
          "je."
        ],
        "clozeWords": [
          "volite",
          "slijedite",
          "voljeti",
          "grijehe",
          "oprostiti",
          "prašta",
          "Samilostan"
        ],
        "id": "zivot-vjera-ljubav-nada-s004",
        "clozeId": "zivot-vjera-ljubav-nada-d004"
      },
      {
        "title": "Dova u životnom iskušenju",
        "kind": "Dova iz hadisa",
        "source": "str. 69",
        "parts": [
          "Allahu,",
          "Ti",
          "mi",
          "daj",
          "da",
          "živim",
          "sve",
          "dok",
          "je",
          "život",
          "bolji",
          "za",
          "mene,",
          "a",
          "usmrti",
          "me",
          "ako",
          "je",
          "smrt",
          "za",
          "mene",
          "bolja."
        ],
        "clozeWords": [
          "živim",
          "život",
          "bolji",
          "usmrti",
          "smrt",
          "bolja"
        ],
        "id": "zivot-vjera-ljubav-nada-s005",
        "clozeId": "zivot-vjera-ljubav-nada-d005"
      },
      {
        "title": "Čuvanje života i obraćanje Allahu",
        "kind": "Hadis · cijeli navod",
        "source": "str. 69",
        "parts": [
          "Neka",
          "niko",
          "od",
          "vas",
          "ne",
          "priželjkuje",
          "smrt",
          "zbog",
          "nesreće",
          "koja",
          "ga",
          "je",
          "snašla,",
          "već",
          "neka",
          "kaže:",
          "Allahu,",
          "Ti",
          "mi",
          "daj",
          "da",
          "živim",
          "sve",
          "dok",
          "je",
          "život",
          "bolji",
          "za",
          "mene,",
          "a",
          "usmrti",
          "me",
          "ako",
          "je",
          "smrt",
          "za",
          "mene",
          "bolja."
        ],
        "clozeWords": [
          "priželjkuje",
          "smrt",
          "nesreće",
          "snašla",
          "živim",
          "život",
          "bolji",
          "usmrti",
          "bolja"
        ],
        "id": "zivot-vjera-ljubav-nada-s006",
        "clozeId": "zivot-vjera-ljubav-nada-d006"
      },
      {
        "title": "Ljubav bez srodstva i imovinskog interesa",
        "kind": "Hadis · prvi dio",
        "source": "str. 69",
        "parts": [
          "Među",
          "Allahovim",
          "robovima",
          "ima",
          "ljudi",
          "koji",
          "nisu",
          "ni",
          "poslanici",
          "ni",
          "šehidi,",
          "a",
          "kojima",
          "će",
          "i",
          "jedni",
          "i",
          "drugi",
          "zavidjeti",
          "radi",
          "njihovog",
          "položaja",
          "kod",
          "Allaha...",
          "To",
          "su",
          "oni",
          "koji",
          "su",
          "se",
          "zavoljeli",
          "u",
          "ime",
          "Allaha",
          "a",
          "nisu",
          "vezani",
          "rodbinskom",
          "vezom",
          "niti",
          "je",
          "ta",
          "ljubav",
          "radi",
          "imetka."
        ],
        "clozeWords": [
          "robovima",
          "poslanici",
          "šehidi",
          "zavidjeti",
          "položaja",
          "zavoljeli",
          "rodbinskom",
          "ljubav",
          "imetka"
        ],
        "id": "zivot-vjera-ljubav-nada-s007",
        "clozeId": "zivot-vjera-ljubav-nada-d007"
      },
      {
        "title": "Svjetlost i sigurnost na Sudnjem danu",
        "kind": "Hadis · drugi dio",
        "source": "str. 69",
        "parts": [
          "Tako",
          "mi",
          "Allaha,",
          "njihova",
          "lica",
          "su",
          "ispunjena",
          "nurom,",
          "oni",
          "su",
          "na",
          "uzvišenjima",
          "od",
          "svjetlosti,",
          "ljudi",
          "će",
          "strahovati",
          "na",
          "danu",
          "Sudnjem,",
          "a",
          "oni",
          "neće",
          "strahovati,",
          "ljudi",
          "će",
          "se",
          "jako",
          "prepasti",
          "tada,",
          "a",
          "oni",
          "neće."
        ],
        "clozeWords": [
          "lica",
          "nurom",
          "uzvišenjima",
          "svjetlosti",
          "strahovati",
          "Sudnjem",
          "prepasti"
        ],
        "id": "zivot-vjera-ljubav-nada-s008",
        "clozeId": "zivot-vjera-ljubav-nada-d008"
      },
      {
        "title": "Allahovi prijatelji",
        "kind": "Hadis · završni dio",
        "source": "str. 69",
        "parts": [
          "Oni",
          "su",
          "Allahovi",
          "prijatelji,",
          "neće",
          "se",
          "imati",
          "čega",
          "bojati,",
          "niti",
          "za",
          "čim",
          "tugovati."
        ],
        "clozeWords": [
          "prijatelji",
          "bojati",
          "tugovati"
        ],
        "id": "zivot-vjera-ljubav-nada-s009",
        "clozeId": "zivot-vjera-ljubav-nada-d009"
      },
      {
        "title": "Oni koji se vole u ime Allaha · cijeli navod",
        "kind": "Hadis",
        "source": "str. 69",
        "parts": [
          "Među",
          "Allahovim",
          "robovima",
          "ima",
          "ljudi",
          "koji",
          "nisu",
          "ni",
          "poslanici",
          "ni",
          "šehidi,",
          "a",
          "kojima",
          "će",
          "i",
          "jedni",
          "i",
          "drugi",
          "zavidjeti",
          "radi",
          "njihovog",
          "položaja",
          "kod",
          "Allaha...",
          "To",
          "su",
          "oni",
          "koji",
          "su",
          "se",
          "zavoljeli",
          "u",
          "ime",
          "Allaha",
          "a",
          "nisu",
          "vezani",
          "rodbinskom",
          "vezom",
          "niti",
          "je",
          "ta",
          "ljubav",
          "radi",
          "imetka.",
          "Tako",
          "mi",
          "Allaha,",
          "njihova",
          "lica",
          "su",
          "ispunjena",
          "nurom,",
          "oni",
          "su",
          "na",
          "uzvišenjima",
          "od",
          "svjetlosti,",
          "ljudi",
          "će",
          "strahovati",
          "na",
          "danu",
          "Sudnjem,",
          "a",
          "oni",
          "neće",
          "strahovati,",
          "ljudi",
          "će",
          "se",
          "jako",
          "prepasti",
          "tada,",
          "a",
          "oni",
          "neće.",
          "Oni",
          "su",
          "Allahovi",
          "prijatelji,",
          "neće",
          "se",
          "imati",
          "čega",
          "bojati,",
          "niti",
          "za",
          "čim",
          "tugovati."
        ],
        "clozeWords": [
          "robovima",
          "poslanici",
          "šehidi",
          "zavidjeti",
          "položaja",
          "zavoljeli",
          "rodbinskom",
          "imetka",
          "nurom",
          "uzvišenjima",
          "svjetlosti",
          "Sudnjem",
          "prijatelji",
          "bojati",
          "tugovati"
        ],
        "id": "zivot-vjera-ljubav-nada-s010",
        "clozeId": "zivot-vjera-ljubav-nada-d010"
      },
      {
        "title": "Ne gubite nadu",
        "kind": "Ajet · kratki odlomak",
        "source": "Jusuf, 87 · str. 69",
        "parts": [
          "i",
          "ne",
          "gubite",
          "nadu",
          "u",
          "Allahovu",
          "milost."
        ],
        "clozeWords": [
          "nadu",
          "milost"
        ],
        "id": "zivot-vjera-ljubav-nada-s011",
        "clozeId": "zivot-vjera-ljubav-nada-d011"
      },
      {
        "title": "Jakubov savjet sinovima",
        "kind": "Ajet",
        "source": "Jusuf, 87 · str. 69",
        "parts": [
          "O",
          "sinovi",
          "moji,",
          "idite",
          "i",
          "raspitajte",
          "se",
          "za",
          "Jusufa",
          "i",
          "brata",
          "njegova,",
          "i",
          "ne",
          "gubite",
          "nadu",
          "u",
          "Allahovu",
          "milost:",
          "Samo",
          "nevjernici",
          "gube",
          "nadu",
          "u",
          "Allahovu",
          "milost."
        ],
        "clozeWords": [
          "sinovi",
          "raspitajte",
          "Jusufa",
          "brata",
          "gubite",
          "nadu",
          "milost",
          "nevjernici",
          "gube"
        ],
        "id": "zivot-vjera-ljubav-nada-s012",
        "clozeId": "zivot-vjera-ljubav-nada-d012"
      },
      {
        "title": "Čovjekove potrebe i teškoće",
        "kind": "Izreka Bediuzzamana Saida Nursija · prvi dio",
        "source": "str. 69",
        "parts": [
          "Čovjek",
          "je",
          "slab",
          "a",
          "njegove",
          "teškoće",
          "i",
          "nedaće",
          "su",
          "mnogobrojne;",
          "i",
          "siromah",
          "je,",
          "a",
          "njegove",
          "potrebe",
          "su",
          "u",
          "stalnom",
          "porastu",
          "i",
          "životne",
          "obaveze",
          "su",
          "mu",
          "preteške."
        ],
        "clozeWords": [
          "slab",
          "teškoće",
          "nedaće",
          "siromah",
          "potrebe",
          "porastu",
          "obaveze",
          "preteške"
        ],
        "id": "zivot-vjera-ljubav-nada-s013",
        "clozeId": "zivot-vjera-ljubav-nada-d013"
      },
      {
        "title": "Oslonac na Visokog i Moćnog",
        "kind": "Izreka Bediuzzamana Saida Nursija · drugi dio",
        "source": "str. 69",
        "parts": [
          "Pa",
          "ako",
          "se",
          "čovjek",
          "ne",
          "pouzda",
          "i",
          "ne",
          "osloni",
          "na",
          "Visokog",
          "i",
          "Moćnog,",
          "ako",
          "Njemu",
          "ne",
          "prepusti",
          "komandu",
          "i",
          "uz",
          "Njega",
          "se",
          "ne",
          "smiri,",
          "u",
          "svojoj",
          "duši",
          "podnosit",
          "će",
          "trajnu",
          "bol",
          "i",
          "daviti",
          "se",
          "u",
          "patnji",
          "i",
          "uzaludnim",
          "mukama."
        ],
        "clozeWords": [
          "pouzda",
          "osloni",
          "Visokog",
          "Moćnog",
          "prepusti",
          "komandu",
          "smiri",
          "duši",
          "patnji",
          "mukama"
        ],
        "id": "zivot-vjera-ljubav-nada-s014",
        "clozeId": "zivot-vjera-ljubav-nada-d014"
      },
      {
        "title": "Pouzdanje i smirenje · cijela izreka",
        "kind": "Izreka Bediuzzamana Saida Nursija",
        "source": "str. 69",
        "parts": [
          "Čovjek",
          "je",
          "slab",
          "a",
          "njegove",
          "teškoće",
          "i",
          "nedaće",
          "su",
          "mnogobrojne;",
          "i",
          "siromah",
          "je,",
          "a",
          "njegove",
          "potrebe",
          "su",
          "u",
          "stalnom",
          "porastu",
          "i",
          "životne",
          "obaveze",
          "su",
          "mu",
          "preteške.",
          "Pa",
          "ako",
          "se",
          "čovjek",
          "ne",
          "pouzda",
          "i",
          "ne",
          "osloni",
          "na",
          "Visokog",
          "i",
          "Moćnog,",
          "ako",
          "Njemu",
          "ne",
          "prepusti",
          "komandu",
          "i",
          "uz",
          "Njega",
          "se",
          "ne",
          "smiri,",
          "u",
          "svojoj",
          "duši",
          "podnosit",
          "će",
          "trajnu",
          "bol",
          "i",
          "daviti",
          "se",
          "u",
          "patnji",
          "i",
          "uzaludnim",
          "mukama."
        ],
        "clozeWords": [
          "slab",
          "teškoće",
          "nedaće",
          "siromah",
          "potrebe",
          "porastu",
          "obaveze",
          "preteške",
          "pouzda",
          "osloni",
          "Visokog",
          "Moćnog",
          "komandu",
          "smiri",
          "patnji"
        ],
        "id": "zivot-vjera-ljubav-nada-s015",
        "clozeId": "zivot-vjera-ljubav-nada-d015"
      },
      {
        "title": "Ljubav kao lijek, život i snaga",
        "kind": "Izreka Muhammeda Ikbala",
        "source": "Odaberi zadaću · str. 70",
        "parts": [
          "Za",
          "ozdravljenje",
          "poludjele",
          "pameti",
          "našeg",
          "vijeka",
          "potreban",
          "je",
          "skalpel",
          "i",
          "lijek",
          "ljubavi.",
          "Jer",
          "ljubav",
          "je",
          "i",
          "lijek,",
          "i",
          "život,",
          "i",
          "snaga."
        ],
        "clozeWords": [
          "ozdravljenje",
          "pameti",
          "skalpel",
          "ljubavi",
          "život",
          "snaga"
        ],
        "id": "zivot-vjera-ljubav-nada-s016",
        "clozeId": "zivot-vjera-ljubav-nada-d016"
      },
      {
        "title": "Iman i napredovanje prema cilju",
        "kind": "Izreka · dr. Alexis Correl, kako je navedeno u udžbeniku",
        "source": "Odaberi zadaću · str. 70",
        "parts": [
          "Vjerovanje",
          "(iman)",
          "vodi",
          "čovjeka",
          "putem",
          "do",
          "uspjeha",
          "i",
          "dovodi",
          "ga",
          "do",
          "cilja.",
          "Ako",
          "stojite",
          "u",
          "mjestu",
          "(ne",
          "napredujete)",
          "to",
          "znači",
          "da",
          "vam",
          "je",
          "vjerovanje",
          "slabo."
        ],
        "clozeWords": [
          "iman",
          "vodi",
          "uspjeha",
          "cilja",
          "stojite",
          "napredujete",
          "slabo"
        ],
        "id": "zivot-vjera-ljubav-nada-s017",
        "clozeId": "zivot-vjera-ljubav-nada-d017"
      },
      {
        "title": "Nada, spokojstvo i radost",
        "kind": "Izreka Bekira Berka",
        "source": "Odaberi zadaću · str. 70",
        "parts": [
          "Čovjek",
          "koji",
          "na",
          "događaje",
          "gleda",
          "s",
          "pozitivne",
          "strane,",
          "koji",
          "želi",
          "vidjeti",
          "ljepšu",
          "stranu",
          "svega",
          "i",
          "koji",
          "je",
          "za",
          "život",
          "vezan",
          "nadom,",
          "postići",
          "će",
          "spokojstvo",
          "i",
          "uživati",
          "u",
          "radosnom",
          "životu."
        ],
        "clozeWords": [
          "događaje",
          "pozitivne",
          "ljepšu",
          "nadom",
          "spokojstvo",
          "radosnom"
        ],
        "id": "zivot-vjera-ljubav-nada-s018",
        "clozeId": "zivot-vjera-ljubav-nada-d018"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja, od kojih je 35 sa stranica 69–70. Poseban naglasak na značenju ajeta, hadisa i dove, ljubavi u ime Allaha, nadi i odgovornosti te završnim izrekama i praktičnim zadacima.",
    "notes": [
      [
        "Vjera kao oslonac · str. 68",
        "Vjera daje snagu za istrajnost u teškoćama. Zaokupljenost materijalnim dobrima može potisnuti duhovne potrebe. Nursijeva uvodna pouka povezuje lijepo gledanje, razmišljanje i doživljaj života."
      ],
      [
        "Iman i kufr · str. 68–69",
        "Iman znači vjerovanje, a kufr nevjerovanje. Hadis o slasti imana izdvaja prvenstvo ljubavi prema Allahu i Njegovom poslaniku, ljubav prema čovjeku radi Allaha i odbojnost prema povratku u nevjerovanje."
      ],
      [
        "Ajet, hadis i dova · str. 69",
        "Alu Imran, 31 povezuje ljubav prema Allahu sa slijeđenjem Poslanika, Allahovom ljubavlju i oprostom. Ljubav prema životu podstiče čuvanje života. Dova u teškoći prepušta Allahu ono što je za nas bolje."
      ],
      [
        "Ljubav bez interesa · str. 69",
        "Hadis ističe položaj onih koji se vole u ime Allaha bez uslovljavanja rodbinskom vezom ili imetkom: svjetlost, sigurnost na Sudnjem danu i Allahovo prijateljstvo. Rubrika „Lijepo je znati i ovo” suprotstavlja ljubav mržnji kao svjetlo mraku i govori o sažaljenju i nježnosti."
      ],
      [
        "Nada i odgovornost · str. 69",
        "Nada je oslonac na Božiju milost. Život između nade i straha povezuje nadu s izvršavanjem obaveza i klonjenjem zabranjenog. Jusuf, 87 prikazuje Jakubov poziv sinovima da se raspitaju za Jusufa i brata i ne izgube nadu u Allahovu milost. Nursi podsjeća na čovjekovu slabost i smirenje uz Visokog i Moćnog."
      ],
      [
        "Primijeni naučeno · str. 70",
        "Ikbal ističe ljubav kao lijek, život i snagu; izreka potpisana imenom dr. Alexis Correl vjerovanje povezuje s napretkom; Bekir Berk nadu i pozitivan pogled povezuje sa spokojstvom. Završni zadaci traže razmišljanje o rješenju iskušenja i primjerima ljubavi u ime Allaha."
      ]
    ],
    "tables": [
      {
        "title": "Četiri vrste ljubavi · pregled prema tekstu sa str. 68–69",
        "headers": [
          "Vrsta ljubavi",
          "Poruka lekcije"
        ],
        "rows": [
          [
            "Prema Allahu",
            "On je Stvoritelj znanog i neznanog."
          ],
          [
            "Prema Muhammedu, a.s.",
            "Preko njega je Allah poslao uputu za sreću na oba svijeta."
          ],
          [
            "Prema životu",
            "Čuvanje života, realističan i optimističan pogled, nada u Allahovu pomoć."
          ],
          [
            "U ime Allaha",
            "Ljubav bez ličnog interesa, nezavisna od srodstva i imetka."
          ]
        ]
      }
    ],
    "note": "Ajeti, hadisi, dova i izreke imaju odvojene oznake. Duži navodi dostupni su po dijelovima i u cijelosti. U prikazu su sačuvana velika slova za Allahovo ime i zamjenice koje se odnose na Njega. Na ovim stranicama nema zasebnih rubrika „Saznajmo o drugima” ni pojmovnika; iman i kufr, objašnjeni u hadisu, izričito su ispitani."
  },
  {
    "id": "prolaznost-vjecnost",
    "title": "Prolaznost i vječnost",
    "pages": "71–73",
    "questions": [
      {
        "q": "Ko razgovara u uvodnom kazivanju na mezarju i o mostu?",
        "opts": [
          "Lukman i njegov sin.",
          "Behlul i halifa Harun er-Rešid.",
          "Hasan el-Basri i Abdullah ibn Mes’ud.",
          "Isa, a.s., i njegovi učenici."
        ],
        "correct": 1,
        "ex": "Behlul svojim naizgled neobičnim postupcima upućuje vladaru pouku o prolaznosti.",
        "page": 71,
        "section": "Behlul i halifa · uvodno kazivanje",
        "afterIntro": false,
        "id": "prolaznost-vjecnost-q001"
      },
      {
        "q": "Šta Behlul poručuje tvrdnjom da ne razlikuje lobanje kraljeva od prosjačkih?",
        "opts": [
          "Bogatstvo i položaj ne izdvajaju čovjeka od drugih pred smrću.",
          "Vladari imaju duži kaburski život od siromaha.",
          "Materijalna dobra određuju izgled ljudskih ostataka.",
          "Samo siromašni ljudi trebaju razmišljati o prolaznosti."
        ],
        "correct": 0,
        "ex": "Izjava „Sve su mi iste” vodi ka pouci da ovozemaljski položaj ne uklanja smrtnost.",
        "page": 71,
        "section": "Behlul i halifa · uvodno kazivanje",
        "afterIntro": false,
        "id": "prolaznost-vjecnost-q002"
      },
      {
        "q": "Na šta upućuju Behlulova „tri pedlja” za njega i za halifu?",
        "opts": [
          "Na pravo vladara da izbjegne smrt.",
          "Na obavezu siromaha da halifi ustupi svoj dio.",
          "Na to da raskoš produžava zemaljski život.",
          "Na jednaku mjeru zemlje uprkos razlici u siromaštvu i bogatstvu."
        ],
        "correct": 3,
        "ex": "Behlul suprotstavlja jednaku zemlju različitim životnim položajima.",
        "page": 71,
        "section": "Behlul i halifa · uvodno kazivanje",
        "afterIntro": false,
        "id": "prolaznost-vjecnost-q003"
      },
      {
        "q": "Kako Behlul koristi halifinu opomenu da most služi za prelazak?",
        "opts": [
          "Dokazuje da putovanje oslobađa od svih obaveza.",
          "Traži da se svi mostovi pretvore u stalna boravišta.",
          "Podsjeća halifu da je i ovaj svijet prolazan i da se za njega ne treba grčevito vezivati.",
          "Tvrdi da vladar treba zanemariti ljude o kojima brine."
        ],
        "correct": 2,
        "ex": "Slika mosta povezuje prelazak s čovjekovim prolaskom kroz dunjaluk.",
        "page": 71,
        "section": "Behlul i halifa · uvodno kazivanje",
        "afterIntro": false,
        "id": "prolaznost-vjecnost-q004"
      },
      {
        "q": "Koji odnos prema savjetu podstiču uvodna priča i pitanja za razgovor?",
        "opts": [
          "Prihvatati savjet samo od bogatijih od sebe.",
          "Razmotriti vrijednost savjeta i kada dolazi od osobe koju drugi ne shvataju ozbiljno.",
          "Procjenjivati savjet isključivo prema položaju govornika.",
          "Odbaciti svaki savjet koji podsjeća na vlastitu odgovornost."
        ],
        "correct": 1,
        "ex": "Behlul, kojem se drugi podsmjehuju, halifi prenosi važnu pouku.",
        "page": 72,
        "section": "Pitanja za razgovor",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q005"
      },
      {
        "q": "Šta je ezel u objašnjenju ove lekcije?",
        "opts": [
          "Faza prije dolaska na dunjaluk u kojoj je Allah okupio duše svih ljudi.",
          "Život u kaburu nakon smrti.",
          "Čovjekov boravak na Zemlji poslije rođenja.",
          "Naziv za obračun na Sudnjem danu."
        ],
        "correct": 0,
        "ex": "Udžbenik događaj svjedočenja duša smješta u ezel, prije ovozemaljskog života.",
        "page": 72,
        "section": "Proširi znanje · ezel i El-A’raf, 172",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q006"
      },
      {
        "q": "Koje pitanje Allah postavlja potomstvu Ademovih sinova u navodu El-A’raf, 172?",
        "opts": [
          "Koliko ste bogatstva prikupili?",
          "Ko će od vas najduže živjeti?",
          "Ko je među vama najmoćniji vladar?",
          "Zar Ja nisam Gospodar vaš?"
        ],
        "correct": 3,
        "ex": "Ajet opisuje svjedočenje o Allahu kao Gospodaru.",
        "page": 72,
        "section": "Proširi znanje · ezel i El-A’raf, 172",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q007"
      },
      {
        "q": "Kako potomstvo odgovara na pitanje o Gospodaru?",
        "opts": [
          "Mi o ovome nismo ništa znali.",
          "Mi ćemo odgovoriti tek na dunjaluku.",
          "Jesi, mi svjedočimo.",
          "Naš odgovor zavisi od našeg imetka."
        ],
        "correct": 2,
        "ex": "Potvrdni odgovor u ajetu prethodi objašnjenju zašto je svjedočenje zatraženo.",
        "page": 72,
        "section": "Proširi znanje · ezel i El-A’raf, 172",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q008"
      },
      {
        "q": "Koje opravdanje na Sudnjem danu navod El-A’raf, 172 isključuje?",
        "opts": [
          "Priznanje da je Allah Gospodar.",
          "Tvrdnju: Mi o ovome nismo ništa znali.",
          "Potvrdu da je zemaljski život prolazan.",
          "Svjedočenje da čovjek ima odgovornost."
        ],
        "correct": 1,
        "ex": "Završetak ajeta izričito navodi ovo moguće pozivanje na neznanje.",
        "page": 72,
        "section": "Proširi znanje · ezel i El-A’raf, 172",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q009"
      },
      {
        "q": "Koji redoslijed životnih faza odgovara prikazu u lekciji?",
        "opts": [
          "Ezel, dunjaluk, kaburski život, vječni ahiretski život.",
          "Dunjaluk, ezel, ahiret, kaburski život.",
          "Ezel, kaburski život, dunjaluk, ahiret.",
          "Kaburski život, dunjaluk, ezel, ahiret."
        ],
        "correct": 0,
        "ex": "Udžbenik opisuje put od postojanja prije rođenja do vječnog života.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q010"
      },
      {
        "q": "Šta označava dunjaluk u ovoj lekciji?",
        "opts": [
          "Isključivo boravak duša prije rođenja.",
          "Vječni svijet nakon završetka putovanja.",
          "Samo fazu boravka u kaburu.",
          "Ovaj svijet na kojem čovjek boravi određeno vrijeme."
        ],
        "correct": 3,
        "ex": "Dunjaluk je privremena faza, a ne čovjekovo trajno boravište.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q011"
      },
      {
        "q": "Kako lekcija opisuje kaburski život?",
        "opts": [
          "Kao postojanje prije dolaska na ovaj svijet.",
          "Kao drugi naziv za čovjekovu mladost.",
          "Kao prolaznu fazu nakon dunjaluka na putu do vječnog života.",
          "Kao kraj nakon kojeg nema daljeg života."
        ],
        "correct": 2,
        "ex": "Kaburski život dolazi nakon zemaljskog boravka i prethodi vječnom ahiretskom životu.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q012"
      },
      {
        "q": "Šta u ovom prikazu označava ahiret?",
        "opts": [
          "Privremeno zemaljsko boravište.",
          "Onaj svijet, vječni život kojem vodi čovjekovo putovanje.",
          "Dio mladosti namijenjen učenju.",
          "Materijalna dobra koja ostavljamo iza sebe."
        ],
        "correct": 1,
        "ex": "Tekst suprotstavlja prolazni dunjaluk vječnom ahiretskom životu.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q013"
      },
      {
        "q": "Čime se završava čovjekovo putovanje prema odjeljku „Proširi znanje”?",
        "opts": [
          "Susretom s Allahom i stajanjem pred Njim radi obračuna.",
          "Potpunim nestankom svake odgovornosti.",
          "Procjenom samo materijalnog nasljedstva.",
          "Dobivanjem položaja koji je imao na dunjaluku."
        ],
        "correct": 0,
        "ex": "Susret i obračun objašnjavaju zašto zemaljski život uključuje dužnosti i odgovornost.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q014"
      },
      {
        "q": "Koju svrhu čovjekovog stvaranja i ulogu na Zemlji navodi lekcija?",
        "opts": [
          "Prikupiti što više dobara bez obzira na postupke.",
          "Osloboditi se svake dužnosti prema drugima.",
          "Smatrati zemaljski položaj konačnim ciljem.",
          "Spoznati Allaha, biti Mu pokoran i biti Njegov namjesnik na Zemlji."
        ],
        "correct": 3,
        "ex": "Čovjek preuzima dužnosti i odgovornosti kako bi se pripremio za vječni život.",
        "page": 72,
        "section": "Proširi znanje · životne faze i odgovornost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q015"
      },
      {
        "q": "S kim hadis poredi čovjekov boravak na dunjaluku?",
        "opts": [
          "S vlasnikom trajnog i nepromjenjivog boravišta.",
          "S vladarom koji nikome ne polaže račun.",
          "Sa strancem ili putnikom prolaznikom.",
          "S gostom koji može zadržati svaku pozajmicu."
        ],
        "correct": 2,
        "ex": "Slika putnika podsjeća na privremenost boravka i važnost cilja putovanja.",
        "page": 72,
        "section": "Proširi znanje · hadis o putniku",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q016"
      },
      {
        "q": "Šta znači slika dunjaluka kao „ahiretske njive”?",
        "opts": [
          "Dobra djela treba odgoditi do ahireta.",
          "Ovaj život i ono što posjedujemo koristimo kao sredstvo pripreme za ahiret.",
          "Zemaljske obaveze nemaju nikakvu vrijednost.",
          "Za uspjeh je dovoljan imetak bez odgovornog postupanja."
        ],
        "correct": 1,
        "ex": "Na dunjaluku se djeluje i priprema ono čiji se plod očekuje u vječnom životu.",
        "page": 72,
        "section": "Proširi znanje · hadis o putniku",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q017"
      },
      {
        "q": "Kako ajet El-Kasas, 77 uspostavlja odnos prema oba svijeta?",
        "opts": [
          "Allahovim darovima nastoj steći onaj svijet, ali ne zaboravi svoj udio na ovom.",
          "Zanemari ovaj svijet i sve obaveze prema ljudima.",
          "Posveti se samo onome što donosi trenutnu korist.",
          "Odvoji imetak od svake mogućnosti činjenja dobra."
        ],
        "correct": 0,
        "ex": "Ajet podstiče uravnotežen odnos prema dunjaluku i ahiretu.",
        "page": 72,
        "section": "Proširi znanje · El-Kasas, 77 i dužnosti",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q018"
      },
      {
        "q": "Koji poziv i zabrana prate ovu poruku u ajetu El-Kasas, 77?",
        "opts": [
          "Zadržavaj svako dobro za sebe i izbjegavaj odgovornost.",
          "Pomaži samo kada dobivaš veću protuuslugu.",
          "Traži prednost za sebe bez obzira na štetu drugima.",
          "Čini drugima dobro kao što je Allah tebi učinio i ne čini nered po Zemlji."
        ],
        "correct": 3,
        "ex": "Završetak ajeta naglašava da Allah ne voli one koji čine nered.",
        "page": 72,
        "section": "Proširi znanje · El-Kasas, 77 i dužnosti",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q019"
      },
      {
        "q": "Prema kome hadis na kraju stranice 72 navodi dužnosti i šta nalaže?",
        "opts": [
          "Samo prema sebi; sve ostale dužnosti mogu se zanemariti.",
          "Samo prema ukućanima; vlastite potrebe nikada nisu važne.",
          "Prema Allahu, sebi i ukućanima; svakome treba dati njegovo pravo.",
          "Samo prema ljudima od kojih očekujemo korist."
        ],
        "correct": 2,
        "ex": "Hadis objašnjava ravnotežu kroz istovremeno poštovanje različitih dužnosti.",
        "page": 72,
        "section": "Proširi znanje · El-Kasas, 77 i dužnosti",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q020"
      },
      {
        "q": "Šta predstavlja slika dva tasa vage u srcu vjernika?",
        "opts": [
          "Mjerenje količine zemaljskog imetka drugih ljudi.",
          "Odnos prema ovom i onom svijetu: prevaga jednog biva na račun drugoga.",
          "Dokaz da dunjaluk i ahiret jednako dugo traju.",
          "Pravo da se sve dužnosti zamijene samo jednom."
        ],
        "correct": 1,
        "ex": "Rubrika poziva na pažljiv odnos prema prolaznom i trajnom.",
        "page": 73,
        "section": "Lijepo je znati i ovo · ravnoteža i trajnost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q021"
      },
      {
        "q": "Kako su dunjaluk i ahiret predstavljeni slikom leda i dragulja?",
        "opts": [
          "Dunjaluk kao led koji nestaje, a ahiret kao skupocjeni dragulj koji ostaje.",
          "Dunjaluk kao trajni dragulj, a ahiret kao led.",
          "Oba kao led koji se jednako brzo topi.",
          "Oba kao imetak koji se može pozajmiti."
        ],
        "correct": 0,
        "ex": "Poređenje ističe trajnost i veću vrijednost onoga što je kod Allaha.",
        "page": 73,
        "section": "Lijepo je znati i ovo · ravnoteža i trajnost",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q022"
      },
      {
        "q": "Šta ajet En-Nahl, 96 kaže o onome što je u nas i onome što je u Allaha?",
        "opts": [
          "Oboje nestaje završetkom zemaljskog života.",
          "Samo je ono što posjedujemo na Zemlji trajno.",
          "Trajnost zavisi isključivo od količine imetka.",
          "Ono što je u nas prolazno je, a ono što je u Allaha vječno."
        ],
        "correct": 3,
        "ex": "Ovo razlikovanje čini osnovu poruke o prolaznosti i vječnosti.",
        "page": 73,
        "section": "Lijepo je znati i ovo · En-Nahl, 96",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q023"
      },
      {
        "q": "Kakva se nagrada u nastavku ajeta En-Nahl, 96 obećava onima koji su trpjeli?",
        "opts": [
          "Nagrada samo ako su bili bogati.",
          "Isključivo pohvala od drugih ljudi.",
          "Mnogostruka nagrada za ono što su činili.",
          "Povratak na isti zemaljski položaj."
        ],
        "correct": 2,
        "ex": "Rubrika iz ajeta izvodi pouku o obilnoj nagradi strpljivima u iskušenju.",
        "page": 73,
        "section": "Lijepo je znati i ovo · En-Nahl, 96",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q024"
      },
      {
        "q": "Šta se iskušenjem bogatstvom i drugim blagodatima provjerava prema lekciji?",
        "opts": [
          "Može li se osloboditi svih obaveza.",
          "Hoće li čovjek biti zahvalan Allahu.",
          "Može li spriječiti prolaznost života.",
          "Ima li pravo zanemariti potrebe drugih."
        ],
        "correct": 1,
        "ex": "Iskušenja nisu samo teškoće: i blagodati ispituju čovjekov odnos prema Allahu.",
        "page": 73,
        "section": "Lijepo je znati i ovo · iskušenja i El-Mulk, 2",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q025"
      },
      {
        "q": "Šta se iskušenjem siromaštvom i drugim teškoćama provjerava?",
        "opts": [
          "Hoće li čovjek u ime Allaha biti strpljiv.",
          "Je li zemaljski život prestao biti prolazan.",
          "Može li svaku odgovornost prenijeti na druge.",
          "Smije li prestati poštovati prava ukućana."
        ],
        "correct": 0,
        "ex": "Tekst povezuje teškoće sa strpljenjem, a ne s odustajanjem od odgovornosti.",
        "page": 73,
        "section": "Lijepo je znati i ovo · iskušenja i El-Mulk, 2",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q026"
      },
      {
        "q": "Zašto su dati smrt i život prema ajetu El-Mulk, 2?",
        "opts": [
          "Da bi se utvrdilo ko ima najviše imetka.",
          "Da bi zemaljski položaj ostao vječan.",
          "Da čovjek ne bi morao odgovarati za djela.",
          "Da bi se iskušalo ko će bolje postupati."
        ],
        "correct": 3,
        "ex": "Mjerilo u navodu je kvalitet postupanja.",
        "page": 73,
        "section": "Lijepo je znati i ovo · iskušenja i El-Mulk, 2",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q027"
      },
      {
        "q": "Koja dva Allahova svojstva navodi završetak ajeta El-Mulk, 2?",
        "opts": [
          "Onaj koji zaboravlja i onaj koji se koleba.",
          "Onaj kojem treba pomoć i onaj koji je ovisan.",
          "Silni i Onaj Koji prašta.",
          "Onaj koji ne zna i onaj koji ne vidi."
        ],
        "correct": 2,
        "ex": "Ajet završava riječima „On je Silni, Onaj Koji prašta”.",
        "page": 73,
        "section": "Lijepo je znati i ovo · iskušenja i El-Mulk, 2",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q028"
      },
      {
        "q": "Koje tri molbe sadrži dova „Rabbena atina…”?",
        "opts": [
          "Samo imetak, položaj i dug zemaljski život.",
          "Dobro na ovom svijetu, dobro na onom svijetu i zaštitu od patnje u ognju.",
          "Samo dobro na ovom svijetu bez spominjanja ahireta.",
          "Samo odsustvo obaveza, iskušenja i odgovornosti."
        ],
        "correct": 1,
        "ex": "Dova povezuje oba svijeta i molbu za spas od kazne.",
        "page": 73,
        "section": "Učimo dovu · El-Bekare, 201",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q029"
      },
      {
        "q": "Koji kur’anski navod je izvor dove „Rabbena atina fi-d-dunja haseneten…”?",
        "opts": [
          "El-Bekare, 201.",
          "El-A’raf, 172.",
          "El-Kasas, 77.",
          "El-Mulk, 2."
        ],
        "correct": 0,
        "ex": "Uz dovu i njen prijevod na stranici 73 stoji oznaka El-Bekare, 201.",
        "page": 73,
        "section": "Učimo dovu · El-Bekare, 201",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q030"
      },
      {
        "q": "Koja tri odnosa Poslanikova pouka povezuje s pripremom za budućnost?",
        "opts": [
          "Ahiret za dunjaluk, starost za mladost i smrt za život.",
          "Imetak za ugled, ugled za vlast i vlast za raskoš.",
          "Mladost za imetak, starost za odgađanje i život za nerad.",
          "Dunjaluk za ahiret, mladost za starost i život za smrt."
        ],
        "correct": 3,
        "ex": "Pouka poziva da se sadašnje mogućnosti iskoriste za ono što dolazi.",
        "page": 73,
        "section": "Čitaj i pouku primi · Poslanikove riječi",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q031"
      },
      {
        "q": "Kako počinje Poslanikova pouka iz ove rubrike?",
        "opts": [
          "Pozivom da cilj odgodimo dok ne steknemo bogatstvo.",
          "Tvrdnjom da svaki put vodi istom ishodu.",
          "Pozivom da slijedimo putokaze i idemo svome cilju.",
          "Savjetom da prestanemo razmišljati o budućnosti."
        ],
        "correct": 2,
        "ex": "Početak pouke povezuje smjer, cilj i djelovanje.",
        "page": 73,
        "section": "Čitaj i pouku primi · Poslanikove riječi",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q032"
      },
      {
        "q": "Koju prednost ističe pouka prenesena od Isaa, a.s.?",
        "opts": [
          "Minimum vjere radi mnoštva dunjalučkih blagodati.",
          "Cjelovitu i ispravnu vjeru uz minimum dunjaluka, umjesto obratnog.",
          "Bogatstvo kao zamjenu za ispravnu vjeru.",
          "Odgađanje svake pokornosti do stjecanja imetka."
        ],
        "correct": 1,
        "ex": "Isaova poruka suprotstavlja prioritete vjere i gomilanja dunjalučkih dobara.",
        "page": 73,
        "section": "Čitaj i pouku primi · Isa, Alija i Ibn Mes’ud",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q033"
      },
      {
        "q": "Kako razumjeti Alijine riječi „Danas je vrijeme za rad bez plaće, a sutra za plaću bez rada”?",
        "opts": [
          "Dunjaluk je prilika za djelovanje, a ahiret za nagradu za učinjeno.",
          "Rad treba odgoditi do ahireta.",
          "Zemaljski postupci nemaju veze s budućom nagradom.",
          "Dovoljno je očekivati nagradu bez ikakvog djelovanja."
        ],
        "correct": 0,
        "ex": "Alija, četvrti halifa, poziva da budemo usmjereni ahiretu dok još možemo djelovati.",
        "page": 73,
        "section": "Čitaj i pouku primi · Isa, Alija i Ibn Mes’ud",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q034"
      },
      {
        "q": "S kim Abdullah ibn Mes’ud poredi čovjeka i šta njegova imovina predstavlja?",
        "opts": [
          "Sa stalnim vlasnikom svega što nikada ne napušta.",
          "S putnikom koji može svaku pozajmicu zadržati.",
          "S vladarom kojem pripada i ovaj i onaj svijet.",
          "S gostom koji odlazi, a sve što ima s pozajmicom koju treba vratiti."
        ],
        "correct": 3,
        "ex": "Poređenje ističe privremenost boravka i posjedovanja.",
        "page": 73,
        "section": "Čitaj i pouku primi · Isa, Alija i Ibn Mes’ud",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q035"
      },
      {
        "q": "Kako Lukman povezuje more, lađu, kormilo i obalu?",
        "opts": [
          "Dunjaluk je obala, vjera more, pokornost lađa, a ahiret kormilo.",
          "Dunjaluk je kormilo, vjera obala, pokornost more, a ahiret lađa.",
          "Dunjaluk je more, vjera lađa, pokornost kormilo, a ahiret obala.",
          "Dunjaluk je lađa, vjera kormilo, pokornost obala, a ahiret more."
        ],
        "correct": 2,
        "ex": "Slika putovanja morem pokazuje potrebu za vjerom, usmjerenjem i jasnim ciljem.",
        "page": 73,
        "section": "Čitaj i pouku primi · Lukmanov savjet sinu",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q036"
      },
      {
        "q": "Zašto Lukman sinu savjetuje da ne odgađa tevbu, odnosno pokajanje?",
        "opts": [
          "Zato što je vrijeme smrti svakome unaprijed poznato.",
          "Zato što smrt dolazi iznenada.",
          "Zato što se pokajanje odnosi samo na starost.",
          "Zato što pokajanje treba zamijeniti gomilanjem imetka."
        ],
        "correct": 1,
        "ex": "Savjet glasi „O sinko moj, ne odgađaj tevbu jer smrt dolazi iznenada”.",
        "page": 73,
        "section": "Čitaj i pouku primi · Lukmanov savjet sinu",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q037"
      },
      {
        "q": "Šta u nastavku Lukmanove slike čini lađu, njene daske i jedra?",
        "opts": [
          "Bogobojaznost, čvrst iman i pouzdanje u Allaha.",
          "Bogatstvo, ugled i oslanjanje samo na sebe.",
          "Raskoš, vlast i tuđa pohvala.",
          "Odgađanje, ravnodušnost i gomilanje imetka."
        ],
        "correct": 0,
        "ex": "Bogobojaznost je lađa, čvrst iman njene daske, a pouzdanje u Allaha njena jedra.",
        "page": 73,
        "section": "Čitaj i pouku primi · Lukmanov savjet sinu",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q038"
      },
      {
        "q": "Zašto Jahja ibn Mu’az kaže da voli ovaj svijet?",
        "opts": [
          "Zato što ga smatra trajnim boravištem.",
          "Zato što na njemu nema dužnosti prema drugima.",
          "Zato što imetak može zamijeniti svaku pokornost.",
          "Na njemu prima opskrbu, privređuje i dokazuje pokornost kojom zaslužuje Džennet."
        ],
        "correct": 3,
        "ex": "Njegova pouka vrednuje dunjaluk kao priliku za rad i dobro, u skladu s ciljem ahireta.",
        "page": 73,
        "section": "Čitaj i pouku primi · Jahja ibn Mu’az i Hasan el-Basri",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q039"
      },
      {
        "q": "Šta Hasan el-Basri poručuje slikom čovjeka kao određenog broja dana i putnika na jahalicama?",
        "opts": [
          "Da je vrijeme neograničeno i svaki dan moguće vratiti.",
          "Da dnevna djela vrijede, a noćna nemaju značaj.",
          "Prolaskom svakog dana prolazi dio života, a smjena dana i noći vodi onome svijetu.",
          "Da putovanje uklanja potrebu za odgovornošću."
        ],
        "correct": 2,
        "ex": "Pouka poziva na svijest o vremenu koje prolazi i usmjerenosti životnog putovanja.",
        "page": 73,
        "section": "Čitaj i pouku primi · Jahja ibn Mu’az i Hasan el-Basri",
        "afterIntro": true,
        "id": "prolaznost-vjecnost-q040"
      }
    ],
    "exercises": [
      {
        "title": "Behlul o prijateljima na mezarju",
        "kind": "Riječi iz uvodnog kazivanja",
        "source": "str. 71",
        "parts": [
          "Ovi",
          "ljudi",
          "(mrtvi)",
          "su",
          "dobri",
          "prijatelji!",
          "Oni",
          "ne",
          "zabadaju",
          "jedni",
          "drugima",
          "nož",
          "u",
          "leđa."
        ],
        "clozeWords": [
          "prijatelji",
          "zabadaju",
          "nož",
          "leđa"
        ],
        "id": "prolaznost-vjecnost-s001",
        "clozeId": "prolaznost-vjecnost-d001"
      },
      {
        "title": "Kraljevi i prosjaci pred prolaznošću",
        "kind": "Behlulove riječi iz kazivanja",
        "source": "str. 71",
        "parts": [
          "Ma,",
          "ništa",
          "posebno.",
          "Pokušavam",
          "otkriti,",
          "pripadaju",
          "li",
          "ove",
          "lobanje",
          "kraljevima",
          "ili",
          "prosjacima.",
          "Sve",
          "su",
          "mi",
          "iste."
        ],
        "clozeWords": [
          "otkriti",
          "lobanje",
          "kraljevima",
          "prosjacima",
          "iste"
        ],
        "id": "prolaznost-vjecnost-s002",
        "clozeId": "prolaznost-vjecnost-d002"
      },
      {
        "title": "Ista mjera zemlje",
        "kind": "Behlulova pouka halifi",
        "source": "str. 71",
        "parts": [
          "Ista",
          "je",
          "i",
          "jednaka,",
          "vladaru.",
          "Tri",
          "pedlja",
          "za",
          "mene,",
          "unatoč",
          "mome",
          "siromaštvu",
          "i",
          "tri",
          "pedlja",
          "za",
          "tebe,",
          "unatoč",
          "tvojoj",
          "raskoši",
          "i",
          "bogatstvu!"
        ],
        "clozeWords": [
          "jednaka",
          "vladaru",
          "siromaštvu",
          "raskoši",
          "bogatstvu"
        ],
        "id": "prolaznost-vjecnost-s003",
        "clozeId": "prolaznost-vjecnost-d003"
      },
      {
        "title": "Most i vezanost za ovaj svijet",
        "kind": "Razgovor halife i Behlula",
        "source": "Prvo govori halifa, zatim Behlul · str. 71",
        "parts": [
          "Most",
          "služi",
          "za",
          "prelazak,",
          "a",
          "ne",
          "za",
          "zadržavanje!",
          "Ma,",
          "vidi",
          "ti",
          "sebe!",
          "Pogledaj",
          "kako",
          "si",
          "ščepao",
          "ovaj",
          "svijet,",
          "nikako",
          "da",
          "ga",
          "se",
          "prođeš!"
        ],
        "clozeWords": [
          "Most",
          "prelazak",
          "zadržavanje",
          "ščepao",
          "svijet",
          "prođeš"
        ],
        "id": "prolaznost-vjecnost-s004",
        "clozeId": "prolaznost-vjecnost-d004"
      },
      {
        "title": "Svjedočenje u ezelu",
        "kind": "Ajet · cijeli navod",
        "source": "El-A’raf, 172 · str. 72",
        "parts": [
          "I",
          "kad",
          "je",
          "Gospodar",
          "tvoj",
          "iz",
          "kičmi",
          "Ademovih",
          "sinova",
          "izveo",
          "potomstvo",
          "njihovo",
          "i",
          "zatražio",
          "od",
          "njih",
          "da",
          "posvjedoče",
          "protiv",
          "sebe:",
          "Zar",
          "Ja",
          "nisam",
          "Gospodar",
          "vaš?",
          "oni",
          "su",
          "odgovarali:",
          "Jesi,",
          "mi",
          "svjedočimo",
          "i",
          "to",
          "zato",
          "da",
          "na",
          "Sudnjem",
          "danu",
          "ne",
          "reknete:",
          "Mi",
          "o",
          "ovome",
          "nismo",
          "ništa",
          "znali."
        ],
        "clozeWords": [
          "kičmi",
          "Ademovih",
          "sinova",
          "potomstvo",
          "posvjedoče",
          "odgovarali",
          "svjedočimo",
          "Sudnjem",
          "reknete",
          "znali"
        ],
        "id": "prolaznost-vjecnost-s005",
        "clozeId": "prolaznost-vjecnost-d005"
      },
      {
        "title": "Pitanje Gospodara i svjedočenje",
        "kind": "Ajet · odlomak",
        "source": "El-A’raf, 172 · str. 72",
        "parts": [
          "Zar",
          "Ja",
          "nisam",
          "Gospodar",
          "vaš?",
          "oni",
          "su",
          "odgovarali:",
          "Jesi,",
          "mi",
          "svjedočimo"
        ],
        "clozeWords": [
          "Gospodar",
          "svjedočimo"
        ],
        "id": "prolaznost-vjecnost-s006",
        "clozeId": "prolaznost-vjecnost-d006"
      },
      {
        "title": "Stranac ili putnik prolaznik",
        "kind": "Hadis",
        "source": "Proširi znanje · str. 72",
        "parts": [
          "Budi",
          "na",
          "dunjaluku",
          "kao",
          "da",
          "si",
          "stranac",
          "ili",
          "putnik",
          "prolaznik."
        ],
        "clozeWords": [
          "stranac",
          "prolaznik"
        ],
        "id": "prolaznost-vjecnost-s007",
        "clozeId": "prolaznost-vjecnost-d007"
      },
      {
        "title": "Ravnoteža oba svijeta i dobročinstvo",
        "kind": "Ajet",
        "source": "El-Kasas, 77 · str. 72",
        "parts": [
          "I",
          "nastoj",
          "da",
          "time",
          "što",
          "ti",
          "je",
          "Allah",
          "dao",
          "stekneš",
          "onaj",
          "svijet,",
          "a",
          "ne",
          "zaboravi",
          "ni",
          "svoj",
          "udio",
          "na",
          "ovom",
          "svijetu",
          "i",
          "čini",
          "drugima",
          "dobro,",
          "kao",
          "što",
          "je",
          "Allah",
          "tebi",
          "dobro",
          "učinio,",
          "i",
          "ne",
          "čini",
          "nered",
          "po",
          "Zemlji,",
          "jer",
          "Allah",
          "ne",
          "voli",
          "one",
          "koji",
          "nered",
          "čine."
        ],
        "clozeWords": [
          "nastoj",
          "stekneš",
          "zaboravi",
          "udio",
          "drugima",
          "dobro",
          "učinio",
          "nered",
          "Zemlji",
          "voli"
        ],
        "id": "prolaznost-vjecnost-s008",
        "clozeId": "prolaznost-vjecnost-d008"
      },
      {
        "title": "Dužnosti i prava",
        "kind": "Hadis naveden u udžbeniku",
        "source": "Proširi znanje · str. 72",
        "parts": [
          "Ti",
          "imaš",
          "dužnosti",
          "prema",
          "Allahu,",
          "dž.š.,",
          "imaš",
          "dužnost",
          "prema",
          "sebi,",
          "a",
          "imaš",
          "i",
          "dužnost",
          "prema",
          "svojim",
          "ukućanima.",
          "I",
          "svakom",
          "od",
          "njih",
          "podaj",
          "njegovo",
          "pravo!"
        ],
        "clozeWords": [
          "dužnosti",
          "Allahu",
          "sebi",
          "ukućanima",
          "podaj",
          "pravo"
        ],
        "id": "prolaznost-vjecnost-s009",
        "clozeId": "prolaznost-vjecnost-d009"
      },
      {
        "title": "Prolazno i vječno · nagrada strpljivima",
        "kind": "Ajet",
        "source": "En-Nahl, 96 · str. 73",
        "parts": [
          "Ono",
          "što",
          "je",
          "u",
          "vas",
          "prolazno",
          "je,",
          "a",
          "ono",
          "što",
          "je",
          "u",
          "Allaha",
          "vječno",
          "je.",
          "One",
          "koji",
          "su",
          "trpjeli",
          "Mi",
          "ćemo",
          "sigurno",
          "nagraditi",
          "mnogostrukom",
          "nagradom",
          "za",
          "ono",
          "što",
          "su",
          "činili."
        ],
        "clozeWords": [
          "prolazno",
          "vječno",
          "trpjeli",
          "nagraditi",
          "mnogostrukom",
          "činili"
        ],
        "id": "prolaznost-vjecnost-s010",
        "clozeId": "prolaznost-vjecnost-d010"
      },
      {
        "title": "Život i smrt kao iskušenje",
        "kind": "Ajet",
        "source": "El-Mulk, 2 · str. 73",
        "parts": [
          "Onaj",
          "Koji",
          "je",
          "dao",
          "smrt",
          "i",
          "život",
          "da",
          "bi",
          "iskušao",
          "koji",
          "od",
          "vas",
          "će",
          "bolje",
          "postupati",
          "On",
          "je",
          "Silni,",
          "Onaj",
          "Koji",
          "prašta."
        ],
        "clozeWords": [
          "smrt",
          "život",
          "iskušao",
          "bolje",
          "postupati",
          "Silni",
          "prašta"
        ],
        "id": "prolaznost-vjecnost-s011",
        "clozeId": "prolaznost-vjecnost-d011"
      },
      {
        "title": "Rabbena atina · dova",
        "kind": "Dova · transliteracija",
        "source": "El-Bekare, 201 · Učimo dovu, str. 73",
        "parts": [
          "Rabbena",
          "atina",
          "fi-d-dunja",
          "haseneten",
          "ve",
          "fi-l-ahireti",
          "haseneten",
          "ve",
          "kina",
          "‘azabe-n-nar."
        ],
        "clozeWords": [
          "fi-d-dunja",
          "fi-l-ahireti",
          "kina",
          "‘azabe-n-nar"
        ],
        "id": "prolaznost-vjecnost-s012",
        "clozeId": "prolaznost-vjecnost-d012"
      },
      {
        "title": "Dobro na oba svijeta · prijevod dove",
        "kind": "Dova · prijevod",
        "source": "El-Bekare, 201 · Učimo dovu, str. 73",
        "parts": [
          "Gospodaru",
          "naš,",
          "podaj",
          "nam",
          "dobro",
          "i",
          "na",
          "ovom",
          "i",
          "na",
          "onom",
          "svijetu,",
          "i",
          "sačuvaj",
          "nas",
          "patnje",
          "u",
          "ognju!"
        ],
        "clozeWords": [
          "Gospodaru",
          "dobro",
          "svijetu",
          "sačuvaj",
          "patnje",
          "ognju"
        ],
        "id": "prolaznost-vjecnost-s013",
        "clozeId": "prolaznost-vjecnost-d013"
      },
      {
        "title": "Putokazi i priprema za ono što dolazi",
        "kind": "Poslanikova pouka navedena u udžbeniku",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "ljudi,",
          "vi",
          "imate",
          "putokaze",
          "pa",
          "ih",
          "slijedite.",
          "Vi",
          "imate",
          "svoj",
          "cilj",
          "pa",
          "stoga",
          "idite",
          "tom",
          "cilju...",
          "Zato",
          "neka",
          "svako",
          "od",
          "vas",
          "od",
          "sebe",
          "uzme",
          "za",
          "sebe.",
          "Od",
          "dunjaluka",
          "svog",
          "za",
          "ahiret",
          "svoj.",
          "Od",
          "svoje",
          "mladosti",
          "za",
          "svoju",
          "starost.",
          "Od",
          "svoga",
          "života",
          "za",
          "svoju",
          "smrt..."
        ],
        "clozeWords": [
          "putokaze",
          "slijedite",
          "cilj",
          "idite",
          "cilju",
          "uzme",
          "dunjaluka",
          "ahiret",
          "mladosti",
          "starost",
          "života",
          "smrt"
        ],
        "id": "prolaznost-vjecnost-s014",
        "clozeId": "prolaznost-vjecnost-d014"
      },
      {
        "title": "Ispravna vjera i dunjalučke blagodati",
        "kind": "Pouka prenesena od Isaa, a.s.",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "Budite",
          "zadovoljni",
          "s",
          "minimumom",
          "dunjaluka",
          "i",
          "s",
          "cjelovitom",
          "i",
          "ispravnom",
          "vjerom,",
          "kao",
          "što",
          "su",
          "grješnici",
          "zadovoljni",
          "s",
          "minimumom",
          "vjere",
          "i",
          "mnoštvom",
          "dunjalučkih",
          "blagodati."
        ],
        "clozeWords": [
          "dunjaluka",
          "cjelovitom",
          "ispravnom",
          "vjerom",
          "grješnici",
          "mnoštvom",
          "blagodati"
        ],
        "id": "prolaznost-vjecnost-s015",
        "clozeId": "prolaznost-vjecnost-d015"
      },
      {
        "title": "Vrijeme rada i vrijeme nagrade",
        "kind": "Pouka Alije, r.a.",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "Dunjaluk",
          "brzo",
          "ide,",
          "ahiret",
          "nam",
          "brzo",
          "dolazi,",
          "a",
          "i",
          "dunjaluk",
          "i",
          "ahiret",
          "imaju",
          "svoju",
          "djecu,",
          "pa",
          "zato",
          "vi",
          "budite",
          "ahiretska",
          "a",
          "nemojte",
          "biti",
          "dunjalučka",
          "djeca.",
          "Danas",
          "je",
          "vrijeme",
          "za",
          "rad",
          "bez",
          "plaće,",
          "a",
          "sutra",
          "je",
          "vrijeme",
          "za",
          "plaću",
          "bez",
          "rada!"
        ],
        "clozeWords": [
          "ide",
          "dolazi",
          "djecu",
          "ahiretska",
          "dunjalučka",
          "Danas",
          "rad",
          "plaće",
          "sutra",
          "plaću",
          "rada"
        ],
        "id": "prolaznost-vjecnost-s016",
        "clozeId": "prolaznost-vjecnost-d016"
      },
      {
        "title": "Gost i pozajmica",
        "kind": "Pouka Abdullaha ibn Mes’uda, r.a.",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "Niko",
          "na",
          "ovome",
          "svijetu",
          "nije",
          "osvanuo,",
          "a",
          "da",
          "nije",
          "kao",
          "gost",
          "koji",
          "je",
          "sve",
          "što",
          "ima",
          "pozajmio.",
          "Gost",
          "će",
          "uskoro",
          "otići,",
          "a",
          "pozajmica",
          "se",
          "mora",
          "vratiti."
        ],
        "clozeWords": [
          "osvanuo",
          "gost",
          "pozajmio",
          "otići",
          "pozajmica",
          "vratiti"
        ],
        "id": "prolaznost-vjecnost-s017",
        "clozeId": "prolaznost-vjecnost-d017"
      },
      {
        "title": "More, lađa, kormilo i obala",
        "kind": "Lukmanov savjet sinu · prvi dio",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sinko",
          "moj,",
          "dunjaluk",
          "je",
          "more,",
          "vjera",
          "je",
          "lađa,",
          "pokornost",
          "je",
          "kormilo,",
          "a",
          "ahiret",
          "je",
          "obala."
        ],
        "clozeWords": [
          "dunjaluk",
          "more",
          "vjera",
          "lađa",
          "pokornost",
          "kormilo",
          "ahiret",
          "obala"
        ],
        "id": "prolaznost-vjecnost-s018",
        "clozeId": "prolaznost-vjecnost-d018"
      },
      {
        "title": "Ne odgađaj tevbu",
        "kind": "Lukmanov savjet sinu · drugi dio",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sinko",
          "moj,",
          "ne",
          "odgađaj",
          "tevbu",
          "jer",
          "smrt",
          "dolazi",
          "iznenada."
        ],
        "clozeWords": [
          "tevbu",
          "iznenada"
        ],
        "id": "prolaznost-vjecnost-s019",
        "clozeId": "prolaznost-vjecnost-d019"
      },
      {
        "title": "Bogobojaznost, iman i pouzdanje",
        "kind": "Lukmanov savjet sinu · treći dio",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sinko",
          "moj,",
          "zaista",
          "je",
          "dunjaluk",
          "duboko",
          "more",
          "u",
          "kojem",
          "su",
          "se",
          "mnogi",
          "utopili,",
          "zato",
          "neka",
          "tvoja",
          "lađa",
          "bude",
          "bogobojaznost,",
          "njene",
          "daske",
          "čvrst",
          "iman,",
          "a",
          "njena",
          "jedra",
          "pouzdanje",
          "u",
          "Allaha.",
          "Ako",
          "tako",
          "postupiš,",
          "možeš",
          "se",
          "spasiti,",
          "u",
          "suprotnom",
          "spasa",
          "ti",
          "nema."
        ],
        "clozeWords": [
          "duboko",
          "utopili",
          "lađa",
          "bogobojaznost",
          "daske",
          "čvrst",
          "iman",
          "jedra",
          "pouzdanje",
          "spasiti"
        ],
        "id": "prolaznost-vjecnost-s020",
        "clozeId": "prolaznost-vjecnost-d020"
      },
      {
        "title": "Lukmanova pouka o putovanju · cijeli navod",
        "kind": "Lukmanov savjet sinu",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sinko",
          "moj,",
          "dunjaluk",
          "je",
          "more,",
          "vjera",
          "je",
          "lađa,",
          "pokornost",
          "je",
          "kormilo,",
          "a",
          "ahiret",
          "je",
          "obala.",
          "O",
          "sinko",
          "moj,",
          "ne",
          "odgađaj",
          "tevbu",
          "jer",
          "smrt",
          "dolazi",
          "iznenada.",
          "O",
          "sinko",
          "moj,",
          "zaista",
          "je",
          "dunjaluk",
          "duboko",
          "more",
          "u",
          "kojem",
          "su",
          "se",
          "mnogi",
          "utopili,",
          "zato",
          "neka",
          "tvoja",
          "lađa",
          "bude",
          "bogobojaznost,",
          "njene",
          "daske",
          "čvrst",
          "iman,",
          "a",
          "njena",
          "jedra",
          "pouzdanje",
          "u",
          "Allaha.",
          "Ako",
          "tako",
          "postupiš,",
          "možeš",
          "se",
          "spasiti,",
          "u",
          "suprotnom",
          "spasa",
          "ti",
          "nema."
        ],
        "clozeWords": [
          "vjera",
          "pokornost",
          "kormilo",
          "ahiret",
          "obala",
          "tevbu",
          "iznenada",
          "utopili",
          "bogobojaznost",
          "daske",
          "čvrst",
          "iman",
          "jedra",
          "pouzdanje",
          "spasiti"
        ],
        "id": "prolaznost-vjecnost-s021",
        "clozeId": "prolaznost-vjecnost-d021"
      },
      {
        "title": "Dunjaluk kao prilika za pokornost",
        "kind": "Pouka Jahjaa ibn Mu’aza",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "Kako",
          "da",
          "ne",
          "volim",
          "ovaj",
          "svijet",
          "na",
          "kojem",
          "mi",
          "je",
          "određena",
          "opskrba,",
          "na",
          "kojem",
          "privređujem",
          "za",
          "život",
          "i",
          "dokazujem",
          "pokornost",
          "s",
          "kojom",
          "ću",
          "zaslužiti",
          "Džennet."
        ],
        "clozeWords": [
          "opskrba",
          "privređujem",
          "život",
          "dokazujem",
          "pokornost",
          "zaslužiti",
          "Džennet"
        ],
        "id": "prolaznost-vjecnost-s022",
        "clozeId": "prolaznost-vjecnost-d022"
      },
      {
        "title": "Svaki dan je dio života",
        "kind": "Pouka Hasana el-Basrija · prvi dio",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sine",
          "Ademov,",
          "ti",
          "nisi",
          "ništa",
          "drugo",
          "do",
          "određen",
          "broj",
          "dana.",
          "Kada",
          "god",
          "prođe",
          "jedan",
          "dan,",
          "prošao",
          "je",
          "i",
          "dio",
          "tebe."
        ],
        "clozeWords": [
          "Ademov",
          "određen",
          "broj",
          "dana",
          "prođe",
          "dio"
        ],
        "id": "prolaznost-vjecnost-s023",
        "clozeId": "prolaznost-vjecnost-d023"
      },
      {
        "title": "Jahalice dana i noći",
        "kind": "Pouka Hasana el-Basrija · drugi dio",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "Zato,",
          "budi",
          "svjestan",
          "da",
          "si",
          "samo",
          "putnik",
          "koji",
          "svaki",
          "dan",
          "presjeda",
          "s",
          "jedne",
          "na",
          "drugu",
          "jahalicu;",
          "s",
          "jahalice",
          "noći",
          "na",
          "jahalicu",
          "dana",
          "i",
          "s",
          "jahalice",
          "dana",
          "na",
          "jahalicu",
          "noći",
          "dok",
          "te",
          "ne",
          "donesu",
          "i",
          "ne",
          "predaju",
          "onome",
          "svijetu."
        ],
        "clozeWords": [
          "svjestan",
          "putnik",
          "presjeda",
          "noći",
          "dana",
          "donesu",
          "predaju",
          "svijetu"
        ],
        "id": "prolaznost-vjecnost-s024",
        "clozeId": "prolaznost-vjecnost-d024"
      },
      {
        "title": "Vrijeme i životno putovanje · cijela pouka",
        "kind": "Pouka Hasana el-Basrija",
        "source": "Čitaj i pouku primi · str. 73",
        "parts": [
          "O",
          "sine",
          "Ademov,",
          "ti",
          "nisi",
          "ništa",
          "drugo",
          "do",
          "određen",
          "broj",
          "dana.",
          "Kada",
          "god",
          "prođe",
          "jedan",
          "dan,",
          "prošao",
          "je",
          "i",
          "dio",
          "tebe.",
          "Zato,",
          "budi",
          "svjestan",
          "da",
          "si",
          "samo",
          "putnik",
          "koji",
          "svaki",
          "dan",
          "presjeda",
          "s",
          "jedne",
          "na",
          "drugu",
          "jahalicu;",
          "s",
          "jahalice",
          "noći",
          "na",
          "jahalicu",
          "dana",
          "i",
          "s",
          "jahalice",
          "dana",
          "na",
          "jahalicu",
          "noći",
          "dok",
          "te",
          "ne",
          "donesu",
          "i",
          "ne",
          "predaju",
          "onome",
          "svijetu."
        ],
        "clozeWords": [
          "Ademov",
          "određen",
          "broj",
          "prođe",
          "prošao",
          "dio",
          "svjestan",
          "putnik",
          "presjeda",
          "noći",
          "donesu",
          "predaju",
          "svijetu"
        ],
        "id": "prolaznost-vjecnost-s025",
        "clozeId": "prolaznost-vjecnost-d025"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja, od kojih je 36 iz dijelova nakon uvodne priče. Naglasak je na životnim fazama, značenju ajeta i hadisa, dovi, ravnoteži oba svijeta i poukama sa stranice 73.",
    "notes": [
      [
        "Behlulova opomena · str. 71–72",
        "Razgovori s Harunom er-Rešidom podsjećaju da bogatstvo i položaj ne uklanjaju smrtnost. Most je slika prolaska kroz ovaj svijet. Savjet treba vrednovati prema poruci, a ne samo prema položaju onoga ko ga daje."
      ],
      [
        "Životne faze i svjedočenje · str. 72",
        "U ezelu je Allah okupio duše ljudi. El-A’raf, 172 prenosi pitanje „Zar Ja nisam Gospodar vaš?” i odgovor „Jesi, mi svjedočimo”. Slijede privremeni dunjaluk, kaburski život i vječni ahiret. Čovjek ide prema susretu s Allahom i obračunu."
      ],
      [
        "Svrha i ravnoteža · str. 72",
        "Čovjek treba spoznati Allaha, biti Mu pokoran i biti Njegov namjesnik na Zemlji. Hadis o strancu ili putniku i slika ahiretske njive podsjećaju na pripremu za vječnost. El-Kasas, 77 povezuje težnju ahiretu s udjelom na dunjaluku, dobročinstvom i izbjegavanjem nereda. Hadis nalaže poštovanje dužnosti prema Allahu, sebi i ukućanima."
      ],
      [
        "Prolaznost, trajnost i iskušenje · str. 73",
        "Dva tasa vage prikazuju odnos oba svijeta u srcu, a led i dragulj njihovu različitu trajnost. En-Nahl, 96 obećava mnogostruku nagradu strpljivima. Blagodati ispituju zahvalnost, a teškoće strpljenje. El-Mulk, 2 ističe da su život i smrt dati radi iskušenja ko će bolje postupati."
      ],
      [
        "Dova za dobro na oba svijeta · str. 73",
        "Dova El-Bekare, 201 moli dobro na dunjaluku i ahiretu te zaštitu od patnje u ognju. U vježbama su odvojeni transliteracija i prijevod."
      ],
      [
        "Čitaj i pouku primi · str. 73",
        "Poslanikove riječi pozivaju da dunjaluk iskoristimo za ahiret, mladost za starost i život za smrt. Isa ističe cjelovitu vjeru, Alija rad prije nagrade, a Ibn Mes’ud privremenost boravka i imetka. Lukman povezuje more, lađu, kormilo i obalu te savjetuje da ne odgađamo tevbu. Jahja ibn Mu’az cijeni ovaj svijet kao priliku za pokornost. Hasan el-Basri podsjeća da svaki protekli dan odnosi dio života."
      ]
    ],
    "tables": [
      {
        "title": "Životne faze · pregled prema str. 72",
        "headers": [
          "Faza",
          "Značenje u lekciji"
        ],
        "rows": [
          [
            "Ezel",
            "Postojanje prije dolaska na dunjaluk; okupljanje duša i svjedočenje."
          ],
          [
            "Dunjaluk",
            "Privremeni boravak na ovom svijetu, dužnosti i priprema za ahiret."
          ],
          [
            "Kaburski život",
            "Prolazna faza nakon zemaljskog života."
          ],
          [
            "Ahiret",
            "Vječni život; susret s Allahom i obračun."
          ]
        ]
      },
      {
        "title": "Lukmanove slike · pregled prema str. 73",
        "headers": [
          "Slika",
          "Značenje"
        ],
        "rows": [
          [
            "More",
            "Dunjaluk."
          ],
          [
            "Lađa",
            "Vjera; u nastavku pouke bogobojaznost."
          ],
          [
            "Kormilo",
            "Pokornost."
          ],
          [
            "Obala",
            "Ahiret."
          ],
          [
            "Daske lađe",
            "Čvrst iman."
          ],
          [
            "Jedra",
            "Pouzdanje u Allaha."
          ]
        ]
      }
    ],
    "note": "Ajeti, hadisi, dova, riječi iz uvodnog kazivanja i pouke označeni su prema udžbeniku. Duže pouke vježbaju se po dijelovima i u cijelosti. Na ovim stranicama nema zasebnih rubrika „Saznajmo o drugima” ni pojmovnika; pojmovi ezel, dunjaluk, kaburski život i ahiret izričito su ispitani prema tekstu lekcije."
  },
  {
    "id": "sura-el-lejl",
    "title": "Prolaznost i vječnost · sura El-Lejl",
    "pages": "74–75",
    "questions": [
      {
        "q": "Koji postupci prema bolesnima i umrlima se spominju u ilahiji?",
        "opts": [
          "Samo raspitivanje o imetku i nasljedstvu.",
          "Raspitivanje za bolesne, dova, pripremanje ćefina, gasuljenje i klanjanje dženaze.",
          "Samo opraštanje riječima, bez brige za ljude.",
          "Odgađanje svake pomoći do završetka dženaze."
        ],
        "correct": 1,
        "ex": "Ilahija zahvalnim selamom povezuje brigu za bolesne, umrle i one koji ostaju.",
        "page": 74,
        "section": "Ilahija i razgovor",
        "afterIntro": false,
        "id": "sura-el-lejl-q001"
      },
      {
        "q": "Koga Derviš Junus na završetku ilahije selami?",
        "opts": [
          "Sve znane i neznane koji ostaju.",
          "Samo one koji imaju mnogo imetka.",
          "Samo članove svoje porodice.",
          "Isključivo one koji su ga lično poznavali."
        ],
        "correct": 0,
        "ex": "Završni stih širi pozdrav i na znane i na neznane.",
        "page": 74,
        "section": "Ilahija i razgovor",
        "afterIntro": false,
        "id": "sura-el-lejl-q002"
      },
      {
        "q": "Koja Allahova svojstva navodi bismilla ispred prijevoda sure?",
        "opts": [
          "Silni i Onaj Koji prašta.",
          "Prvi i Posljednji.",
          "Sveznajući i Mudri.",
          "Milostivi i Samilosni."
        ],
        "correct": 3,
        "ex": "Prijevod počinje riječima „U ime Allaha, Milostivog, Samilosnog!”",
        "page": 74,
        "section": "Sura El-Lejl · početak i različit trud",
        "afterIntro": true,
        "id": "sura-el-lejl-q003"
      },
      {
        "q": "Koji niz odgovara početnim zakletvama sure El-Lejl?",
        "opts": [
          "Sunce, Mjesec i duša koja se čisti.",
          "Zemlja, more i lađa na pučini.",
          "Noć koja razastire tmine, dan koji svane i Onaj Koji stvara muško i žensko.",
          "Zora, deset noći i vrijeme odmora."
        ],
        "correct": 2,
        "ex": "Prva tri ajeta prethode poruci o različitosti ljudskog truda.",
        "page": 74,
        "section": "Sura El-Lejl · početak i različit trud",
        "afterIntro": true,
        "id": "sura-el-lejl-q004"
      },
      {
        "q": "Šta četvrti ajet govori o ljudskom trudu?",
        "opts": [
          "Da svi ljudi teže istom cilju na isti način.",
          "Da je trud ljudi različit.",
          "Da se trud vrednuje samo prema količini imetka.",
          "Da ljudski postupci nemaju različite posljedice."
        ],
        "correct": 1,
        "ex": "Nakon ovog ajeta sura opisuje dva različita odnosa prema vjeri i imetku.",
        "page": 74,
        "section": "Sura El-Lejl · početak i različit trud",
        "afterIntro": true,
        "id": "sura-el-lejl-q005"
      },
      {
        "q": "Kako nastavak sure objašnjava različitost ljudskog truda?",
        "opts": [
          "Poredi vjerovanje, odnos prema imetku i postupke koji vode različitim ishodima.",
          "Ljude razvrstava samo prema tome koliko dugo rade.",
          "Vrijednost truda određuje samo prema veličini zarade.",
          "Svim postupcima pripisuje isti ishod bez obzira na namjeru."
        ],
        "correct": 0,
        "ex": "Poruka o različitom trudu uvodi poređenje udjeljivanja i tvrdičenja, prihvatanja istine i poricanja.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q006"
      },
      {
        "q": "Koje tri odlike povezuju ajeti 5–6?",
        "opts": [
          "Udjeljivanje, očekivanje zahvalnosti i osjećaj neovisnosti.",
          "Tvrdičenje, izbjegavanje grijeha i poricanje najljepšeg.",
          "Čuvanje imetka, traženje pohvale i okretanje glave.",
          "Udjeljivanje, izbjegavanje grijeha i prihvatanje najljepšeg kao istinitog."
        ],
        "correct": 3,
        "ex": "Ovaj niz u prijevodu udžbenika vodi obećanju Dženneta.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q007"
      },
      {
        "q": "Šta je, prema prijevodu sedmog ajeta u udžbeniku, pripremljeno osobi opisanoj u ajetima 5–6?",
        "opts": [
          "Novi zemaljski položaj.",
          "Imetak koji nikada neće nestati.",
          "Džennet.",
          "Život bez ikakvih dužnosti."
        ],
        "correct": 2,
        "ex": "Navod glasi „njemu ćemo Džennet pripremiti”.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q008"
      },
      {
        "q": "Koje odlike sura povezuje s tvrdičenjem?",
        "opts": [
          "Bogobojaznost i traženje Allahove naklonosti.",
          "Osjećaj neovisnosti i smatranje najljepšeg lažnim.",
          "Udjeljivanje radi čišćenja i iskrena vjera.",
          "Prihvatanje istine i pomaganje bez protuusluge."
        ],
        "correct": 1,
        "ex": "Ajeti 8–9 opisuju suprotan put od udjeljivanja i prihvatanja istine.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q009"
      },
      {
        "q": "Kakav ishod navodi prijevod desetog ajeta za taj put?",
        "opts": [
          "Pripremanje Džehennema.",
          "Zagarantiranu sigurnost zahvaljujući imetku.",
          "Oslobođenje od odgovornosti zbog neovisnosti.",
          "Nagradu koja zavisi od pohvale drugih."
        ],
        "correct": 0,
        "ex": "Sura razlikuje ishode dva opisana načina postupanja.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q010"
      },
      {
        "q": "Šta jedanaesti ajet kaže o bogatstvu onoga koji se strovali?",
        "opts": [
          "Bogatstvo će samo po sebi ukloniti sve posljedice.",
          "Njegov imetak zamijenit će prihvatanje istine.",
          "Veća količina imetka garantuje ispravan ishod.",
          "Njegovo bogatstvo tada mu neće koristiti."
        ],
        "correct": 3,
        "ex": "Ajet osporava oslanjanje na bogatstvo kao zaštitu od posljedica lošeg postupanja.",
        "page": 74,
        "section": "Sura El-Lejl · udjeljivanje i tvrdičenje",
        "afterIntro": true,
        "id": "sura-el-lejl-q011"
      },
      {
        "q": "Koju poruku sadrži dvanaesti ajet?",
        "opts": [
          "Imetak određuje šta je Pravi put.",
          "Svaki put ima potpuno jednak ishod.",
          "Mi smo dužni ukazati na Pravi put.",
          "Uputa je nepotrebna onome ko ima bogatstvo."
        ],
        "correct": 2,
        "ex": "Uputa je u suri povezana s Allahom, a ne s čovjekovim osjećajem samodovoljnosti.",
        "page": 74,
        "section": "Sura El-Lejl · uputa i opomena",
        "afterIntro": true,
        "id": "sura-el-lejl-q012"
      },
      {
        "q": "Kome prema trinaestom ajetu pripadaju ovaj i onaj svijet?",
        "opts": [
          "Ovaj imućnima, a onaj njihovim nasljednicima.",
          "Jedino Allahu.",
          "Svaki svijet onome ko na njemu ima najviše moći.",
          "Oba svijeta pripadaju ljudima neovisno o Allahu."
        ],
        "correct": 1,
        "ex": "Riječi „jedino Nama” naglašavaju Allahovu vlast nad oba svijeta.",
        "page": 74,
        "section": "Sura El-Lejl · uputa i opomena",
        "afterIntro": true,
        "id": "sura-el-lejl-q013"
      },
      {
        "q": "Čime se upućuje opomena u četrnaestom ajetu?",
        "opts": [
          "Razbuktalom vatrom.",
          "Gubitkom ugleda među poznanicima.",
          "Privremenim umanjenjem zarade.",
          "Samo odvajanjem od zemaljskog zavičaja."
        ],
        "correct": 0,
        "ex": "Opomena uvodi opis onoga koji poriče i onoga koji će biti udaljen od vatre.",
        "page": 74,
        "section": "Sura El-Lejl · uputa i opomena",
        "afterIntro": true,
        "id": "sura-el-lejl-q014"
      },
      {
        "q": "Kako je u ajetima 15–16 opisan nesretnik koji ulazi u vatru?",
        "opts": [
          "Kao onaj koji udjeljuje da bi se očistio.",
          "Kao onaj koji traži naklonost Gospodara.",
          "Kao onaj koji prihvata najljepše kao istinu.",
          "Kao onaj koji poriče i glavu okreće."
        ],
        "correct": 3,
        "ex": "Opis se odnosi na poricanje i odbijanje, a ne na nedostatak zemaljskog bogatstva.",
        "page": 74,
        "section": "Sura El-Lejl · uputa i opomena",
        "afterIntro": true,
        "id": "sura-el-lejl-q015"
      },
      {
        "q": "Ko će prema sedamnaestom ajetu biti daleko od vatre?",
        "opts": [
          "Onaj koji se osjeća potpuno neovisnim.",
          "Onaj koji svoju sigurnost zasniva samo na imetku.",
          "Onaj koji se bude Allaha bojao.",
          "Onaj koji okreće glavu od istine."
        ],
        "correct": 2,
        "ex": "Sura zatim objašnjava kako se bogobojaznost pokazuje udjeljivanjem i namjerom.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q016"
      },
      {
        "q": "Radi čega takva osoba udjeljuje dio svog imetka prema osamnaestom ajetu?",
        "opts": [
          "Da bi kupila tuđu zahvalnost.",
          "Da bi se očistila.",
          "Da bi opravdala osjećaj neovisnosti.",
          "Da bi dokazala da joj uputa nije potrebna."
        ],
        "correct": 1,
        "ex": "Udjeljivanje u ovom ajetu ima svrhu čišćenja.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q017"
      },
      {
        "q": "Šta iskreni davalac ne očekuje prema devetnaestom ajetu?",
        "opts": [
          "Da mu se zahvalnošću uzvrati.",
          "Naklonost Gospodara Svevišnjeg.",
          "Čišćenje kroz dobro djelo.",
          "Ispravno usmjerenje vlastitog truda."
        ],
        "correct": 0,
        "ex": "Sura razlikuje traženje ljudskog uzvrata od iskrene namjere.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q018"
      },
      {
        "q": "Koji je jedini cilj udjeljivanja istaknut u dvadesetom ajetu?",
        "opts": [
          "Osigurati da svi javno hvale davaoca.",
          "Dobiti veću materijalnu protuuslugu.",
          "Steći pravo da se zanemare drugi ljudi.",
          "Steći naklonost svoga Gospodara Svevišnjeg."
        ],
        "correct": 3,
        "ex": "Ovaj ajet objašnjava namjeru koja slijedi nakon odbacivanja očekivanja zahvalnosti.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q019"
      },
      {
        "q": "Kojim obećanjem završava sura El-Lejl?",
        "opts": [
          "Da više neće imati nikakvih zemaljskih obaveza.",
          "Da će njeno bogatstvo nužno premašiti tuđe.",
          "Da će takva osoba zbilja biti zadovoljna.",
          "Da će joj svi ljudi uvijek uzvraćati zahvalnošću."
        ],
        "correct": 2,
        "ex": "Zadovoljstvo na kraju sure slijedi opis iskrenog udjeljivanja radi Gospodara.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q020"
      },
      {
        "q": "Koji postupak najbolje odgovara poruci završnih ajeta sure?",
        "opts": [
          "Pomoći samo ako se unaprijed obeća javna pohvala.",
          "Pomoći potrebnome radi Allahove naklonosti i kada izostane javna zahvala.",
          "Usloviti pomoć poklonom veće vrijednosti.",
          "Odustati od dobra čim ga drugi ne primijete."
        ],
        "correct": 1,
        "ex": "Primjena povezuje udjeljivanje, čišćenje i namjeru bez očekivanja ljudskog uzvrata.",
        "page": 74,
        "section": "Sura El-Lejl · iskrena namjera i zadovoljstvo",
        "afterIntro": true,
        "id": "sura-el-lejl-q021"
      },
      {
        "q": "U šta kršćani vjeruju prema početku rubrike „Saznajmo o drugima”?",
        "opts": [
          "U uskrsnuće i vječni život.",
          "Da se život potpuno završava smrću.",
          "Da budući život zavisi samo od naslijeđenog bogatstva.",
          "Da je zemaljski život jedina moguća faza postojanja."
        ],
        "correct": 0,
        "ex": "Odgovor slijedi prikaz kršćanskog vjerovanja u udžbeniku.",
        "page": 75,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "sura-el-lejl-q022"
      },
      {
        "q": "Šta prema udžbeniku uključuje kršćansko bogosluženje?",
        "opts": [
          "Službu Bogu uz potpuno zanemarivanje ljudi.",
          "Samo brigu za materijalni napredak.",
          "Samo povlačenje iz svih ljudskih odnosa.",
          "Službu ljudima isto kao i Bogu."
        ],
        "correct": 3,
        "ex": "Rubrika povezuje vjerski život s odnosom prema ljudima.",
        "page": 75,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "sura-el-lejl-q023"
      },
      {
        "q": "Kako udžbenik opisuje kršćanski odnos prema svijetu i njegovom stvaranju?",
        "opts": [
          "Kršćanstvo zahtijeva odbacivanje svijeta kao bezvrijednog.",
          "Svijet se prihvata samo ako donosi ličnu korist.",
          "Kršćanstvo prihvata svijet, a Bog je stvorio dobar svijet.",
          "Stvoreni svijet nema veze s čovjekovim djelovanjem."
        ],
        "correct": 2,
        "ex": "Tekst izričito kaže da se kršćanstvo ne odriče svijeta.",
        "page": 75,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "sura-el-lejl-q024"
      },
      {
        "q": "Kako se prema ovoj rubrici u kršćanstvu postiže spasenje?",
        "opts": [
          "Isključivo čovjekovim odricanjem od svijeta.",
          "Božijim iskupljenjem svijeta.",
          "Samo količinom zemaljskog bogatstva.",
          "Samo napuštanjem brige za druge ljude."
        ],
        "correct": 1,
        "ex": "Udžbenik razlikuje Božije iskupljenje od čovjekovog odricanja od svijeta.",
        "page": 75,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "sura-el-lejl-q025"
      },
      {
        "q": "Kako kršćani trebaju koristiti život prema završetku ovog odlomka?",
        "opts": [
          "Raditi za tjelesno i duhovno blagostanje ljudi te unapređivati svijet.",
          "Brinuti samo za tijelo i zanemariti duhovne potrebe.",
          "Brinuti samo za sebe i izbjegavati svaku službu ljudima.",
          "Smatrati ovaj život nevažnim za svako dobro djelovanje."
        ],
        "correct": 0,
        "ex": "Život je u prikazu udžbenika neprocjenjivo blago koje treba dobro iskoristiti.",
        "page": 75,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "sura-el-lejl-q026"
      },
      {
        "q": "Šta regulira židovsko vjersko pravo prema udžbeniku?",
        "opts": [
          "Samo privatne postupke bez odnosa prema zajednici.",
          "Samo budući život, bez veze sa zemaljskim.",
          "Isključivo raspodjelu imetka među vladarima.",
          "Vjerski život pojedinca i zajednice na ovom svijetu."
        ],
        "correct": 3,
        "ex": "Rubrika obuhvata i pojedinca i zajednicu.",
        "page": 75,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "sura-el-lejl-q027"
      },
      {
        "q": "Kako je opisan odnos dobrih i loših djela prema njihovim posljedicama u jevrejskom vjerovanju?",
        "opts": [
          "Samo bogatstvo određuje posljedice djela.",
          "Dobra i loša djela imaju potpuno jednake posljedice.",
          "Dobro se vraća dobrim, a zlo kažnjava.",
          "Postupci nemaju nikakvu vezu s odgovornošću."
        ],
        "correct": 2,
        "ex": "Odgovor prenosi formulaciju iz rubrike na stranici 75.",
        "page": 75,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "sura-el-lejl-q028"
      },
      {
        "q": "Šta udžbenik povezuje s krajem vremena u jevrejskom vjerovanju?",
        "opts": [
          "Trajno mnogoboštvo, rast boli i odsustvo savršenstva.",
          "Potpuno jednoboštvo, prestanak boli i savršenstvo svega u svemiru.",
          "Samo povećanje imetka bez duhovne promjene.",
          "Prestanak svake odgovornosti za dobra i loša djela."
        ],
        "correct": 1,
        "ex": "Ova tri obilježja navedena su zajedno u opisu kraja vremena.",
        "page": 75,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "sura-el-lejl-q029"
      },
      {
        "q": "Koje vjerovanje o mrtvima izričito navodi odlomak o jevrejima?",
        "opts": [
          "Vjerovanje u proživljenje mrtvih.",
          "Uvjerenje da poslije smrti nikakav život nije moguć.",
          "Vjerovanje da proživljenje zavisi od količine nasljedstva.",
          "Uvjerenje da se budući život ne spominje u vjeri."
        ],
        "correct": 0,
        "ex": "Rubrika povezuje jevrejsko vjerovanje i s budućim životom.",
        "page": 75,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "sura-el-lejl-q030"
      },
      {
        "q": "Koju posljedicu nevjerovanja u proživljenje udžbenik navodi prema jevrejskom vjerozakonu?",
        "opts": [
          "Samo gubitak zemaljskog nasljedstva.",
          "Automatski povratak u isti zemaljski život.",
          "Nikakvu posljedicu u vezi s budućim svijetom.",
          "Odsijecanje od života u budućem svijetu."
        ],
        "correct": 3,
        "ex": "Pitanje provjerava ono što navodi udžbenik, bez proširivanja na različita tumačenja unutar religije.",
        "page": 75,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "sura-el-lejl-q031"
      },
      {
        "q": "Šta znači ezel prema pojmovniku na stranici 75?",
        "opts": [
          "Smrtni čas, sudbina.",
          "Platno u koje se umotava umrla osoba.",
          "Svijet u kojem borave duše prije utjelovljenja.",
          "Život na ovom svijetu nakon rođenja."
        ],
        "correct": 2,
        "ex": "Ezel i edžel su različiti pojmovi: ezel se odnosi na boravak duša prije utjelovljenja.",
        "page": 75,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "sura-el-lejl-q032"
      },
      {
        "q": "Šta znači edžel prema istom pojmovniku?",
        "opts": [
          "Svijet duša prije utjelovljenja.",
          "Smrtni čas, sudbina.",
          "Prijatelj koji nas posjećuje.",
          "Platno za umotavanje umrle osobe."
        ],
        "correct": 1,
        "ex": "Pojmovnik uz edžel navodi upravo ova dva izraza.",
        "page": 75,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "sura-el-lejl-q033"
      },
      {
        "q": "Šta su ćefini?",
        "opts": [
          "Platno u koje se umotava umrla osoba kod muslimana.",
          "Naziv za pozdrav onima koji ostaju.",
          "Naziv za svijet prije utjelovljenja.",
          "Dova koja se uči radi zahvalnosti."
        ],
        "correct": 0,
        "ex": "Značenje je preuzeto iz pojmovnika; ćefini se spominju i u ilahiji.",
        "page": 75,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "sura-el-lejl-q034"
      },
      {
        "q": "Šta znači riječ dost?",
        "opts": [
          "Smrtni čas.",
          "Platno.",
          "Proživljenje.",
          "Prijatelj."
        ],
        "correct": 3,
        "ex": "Pojmovnik daje značenje prijatelj. Riječ se u ilahiji javlja u obliku „dostu”.",
        "page": 75,
        "section": "Nauči nove pojmove",
        "afterIntro": true,
        "id": "sura-el-lejl-q035"
      },
      {
        "q": "Ko je prema početku navedenog hadisa došao Muhammedu, a.s., i prenio mu poruku?",
        "opts": [
          "Derviš Junus.",
          "Harun er-Rešid.",
          "Džibril, a.s.",
          "Abdullah ibn Mes’ud."
        ],
        "correct": 2,
        "ex": "Navod počinje riječima „Došao mi je Džibril, a.s., i rekao”.",
        "page": 75,
        "section": "Odaberi zadaću · hadis o prolaznosti i djelima",
        "afterIntro": true,
        "id": "sura-el-lejl-q036"
      },
      {
        "q": "Koja poruka slijedi nakon riječi „živi koliko hoćeš”?",
        "opts": [
          "I nikada nećeš odgovarati za svoja djela.",
          "Ali ipak ćeš umrijeti.",
          "I tvoj imetak postat će vječan.",
          "I nijedan rastanak te neće zadesiti."
        ],
        "correct": 1,
        "ex": "Prvi dio hadisa podsjeća na neizbježnost smrti.",
        "page": 75,
        "section": "Odaberi zadaću · hadis o prolaznosti i djelima",
        "afterIntro": true,
        "id": "sura-el-lejl-q037"
      },
      {
        "q": "Koja poruka prati riječi „voli koga hoćeš”?",
        "opts": [
          "Zaista ćeš se s njim rastati.",
          "Svaka ljubav ukida prolaznost života.",
          "Voljena osoba može odgovarati umjesto tebe.",
          "Zbog ljubavi prestaju sve druge dužnosti."
        ],
        "correct": 0,
        "ex": "Drugi dio podsjeća na rastanak, bez poruke da ljubav treba odbaciti.",
        "page": 75,
        "section": "Odaberi zadaću · hadis o prolaznosti i djelima",
        "afterIntro": true,
        "id": "sura-el-lejl-q038"
      },
      {
        "q": "Kako se završava poruka „radi šta hoćeš”?",
        "opts": [
          "Nijedan postupak neće imati posljedice.",
          "Odgovornost zavisi samo od toga ko te pohvali.",
          "Nagrada pripada svakome bez obzira na postupanje.",
          "Prema radu bit ćeš nagrađen ili kažnjen."
        ],
        "correct": 3,
        "ex": "Ove riječi upozoravaju na odgovornost; ne predstavljaju dopuštenje za svaki postupak.",
        "page": 75,
        "section": "Odaberi zadaću · hadis o prolaznosti i djelima",
        "afterIntro": true,
        "id": "sura-el-lejl-q039"
      },
      {
        "q": "Koja mapa najbolje ispunjava zadaću i povezuje hadis s porukom sure El-Lejl?",
        "opts": [
          "Navesti samo imetak koji želimo steći bez pitanja kako ga koristimo.",
          "Opisati samo tuđe postupke bez razmišljanja o vlastitim.",
          "Prikazati dobra dunjalučka djela, njihove iskrene namjere i vezu s uspješnim ahiretskim životom.",
          "Prikazati život kao niz djela bez ikakvih posljedica."
        ],
        "correct": 2,
        "ex": "Zadaća traži mapu dunjalučkih aktivnosti koje vode uspješnom ahiretskom životu; ponuđeni su i sastav i crtež.",
        "page": 75,
        "section": "Odaberi zadaću · hadis o prolaznosti i djelima",
        "afterIntro": true,
        "id": "sura-el-lejl-q040"
      }
    ],
    "exercises": [
      {
        "title": "Bismilla ispred sure El-Lejl",
        "kind": "Bismilla · prijevod",
        "source": "str. 74",
        "parts": [
          "U",
          "ime",
          "Allaha,",
          "Milostivog,",
          "Samilosnog!"
        ],
        "clozeWords": [
          "Milostivog",
          "Samilosnog"
        ],
        "id": "sura-el-lejl-s001",
        "clozeId": "sura-el-lejl-d001"
      },
      {
        "title": "El-Lejl: Zakletve i različit trud",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 1–4 · str. 74",
        "parts": [
          "Tako",
          "mi",
          "noći",
          "kada",
          "tmine",
          "razastre,",
          "i",
          "dana",
          "kad",
          "svane,",
          "i",
          "Onoga",
          "Koji",
          "muško",
          "i",
          "žensko",
          "stvara",
          "vaš",
          "trud",
          "je,",
          "zaista,",
          "različit:"
        ],
        "clozeWords": [
          "noći",
          "tmine",
          "dana",
          "svane",
          "muško",
          "žensko",
          "trud",
          "različit"
        ],
        "id": "sura-el-lejl-s002",
        "clozeId": "sura-el-lejl-d002"
      },
      {
        "title": "El-Lejl: Udjeljivanje i prihvatanje istine",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 5–7 · str. 74",
        "parts": [
          "onome",
          "koji",
          "udjeljuje",
          "i",
          "ne",
          "griješi",
          "i",
          "ono",
          "najljepše",
          "smatra",
          "istinitim",
          "njemu",
          "ćemo",
          "Džennet",
          "pripremiti;"
        ],
        "clozeWords": [
          "udjeljuje",
          "griješi",
          "istinitim",
          "Džennet"
        ],
        "id": "sura-el-lejl-s003",
        "clozeId": "sura-el-lejl-d003"
      },
      {
        "title": "El-Lejl: Tvrdičenje i nekorisno bogatstvo",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 8–11 · str. 74",
        "parts": [
          "a",
          "onome",
          "koji",
          "tvrdiči",
          "i",
          "osjeća",
          "se",
          "neovisnim",
          "i",
          "ono",
          "najljepše",
          "smatra",
          "lažnim",
          "njemu",
          "ćemo",
          "Džehennem",
          "pripremiti,",
          "i",
          "bogatstvo",
          "njegovo",
          "mu,",
          "kad",
          "se",
          "strovali,",
          "neće",
          "koristiti."
        ],
        "clozeWords": [
          "tvrdiči",
          "neovisnim",
          "lažnim",
          "Džehennem",
          "bogatstvo",
          "strovali",
          "koristiti"
        ],
        "id": "sura-el-lejl-s004",
        "clozeId": "sura-el-lejl-d004"
      },
      {
        "title": "El-Lejl: Pravi put i oba svijeta",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 12–13 · str. 74",
        "parts": [
          "Mi",
          "smo",
          "dužni",
          "ukazati",
          "na",
          "Pravi",
          "put,",
          "i",
          "jedino",
          "Nama",
          "pripada",
          "i",
          "onaj",
          "i",
          "ovaj",
          "svijet!"
        ],
        "clozeWords": [
          "ukazati",
          "Pravi",
          "put",
          "pripada",
          "svijet"
        ],
        "id": "sura-el-lejl-s005",
        "clozeId": "sura-el-lejl-d005"
      },
      {
        "title": "El-Lejl: Opomena onome koji poriče",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 14–16 · str. 74",
        "parts": [
          "Zato",
          "vas",
          "opominjem",
          "razbuktalom",
          "vatrom,",
          "u",
          "koju",
          "će",
          "ući",
          "samo",
          "nesretnik,",
          "onaj",
          "koji",
          "bude",
          "poricao",
          "i",
          "glavu",
          "okretao,"
        ],
        "clozeWords": [
          "opominjem",
          "razbuktalom",
          "vatrom",
          "nesretnik",
          "poricao",
          "okretao"
        ],
        "id": "sura-el-lejl-s006",
        "clozeId": "sura-el-lejl-d006"
      },
      {
        "title": "El-Lejl: Iskreno udjeljivanje i zadovoljstvo",
        "kind": "Ajeti · prijevod",
        "source": "El-Lejl, 17–21 · str. 74",
        "parts": [
          "a",
          "od",
          "nje",
          "će",
          "daleko",
          "biti",
          "onaj",
          "koji",
          "se",
          "bude",
          "Allaha",
          "bojao,",
          "onaj",
          "koji",
          "bude",
          "dio",
          "imetka",
          "svoga",
          "udjeljivao,",
          "da",
          "bi",
          "se",
          "očistio,",
          "ne",
          "očekujući",
          "da",
          "mu",
          "se",
          "zahvalnošću",
          "uzvrati,",
          "već",
          "jedino",
          "da",
          "bi",
          "naklonost",
          "Gospodara",
          "svoga",
          "Svevišnjeg",
          "stekao,",
          "i",
          "on",
          "će,",
          "zbilja,",
          "zadovoljan",
          "biti!"
        ],
        "clozeWords": [
          "bojao",
          "imetka",
          "udjeljivao",
          "očistio",
          "zahvalnošću",
          "uzvrati",
          "naklonost",
          "Svevišnjeg",
          "zadovoljan"
        ],
        "id": "sura-el-lejl-s007",
        "clozeId": "sura-el-lejl-d007"
      },
      {
        "title": "El-Lejl · cijeli prijevod sure s bismillom",
        "kind": "Sura · prijevod",
        "source": "El-Lejl, 1–21 · str. 74",
        "parts": [
          "U",
          "ime",
          "Allaha,",
          "Milostivog,",
          "Samilosnog!",
          "Tako",
          "mi",
          "noći",
          "kada",
          "tmine",
          "razastre,",
          "i",
          "dana",
          "kad",
          "svane,",
          "i",
          "Onoga",
          "Koji",
          "muško",
          "i",
          "žensko",
          "stvara",
          "vaš",
          "trud",
          "je,",
          "zaista,",
          "različit:",
          "onome",
          "koji",
          "udjeljuje",
          "i",
          "ne",
          "griješi",
          "i",
          "ono",
          "najljepše",
          "smatra",
          "istinitim",
          "njemu",
          "ćemo",
          "Džennet",
          "pripremiti;",
          "a",
          "onome",
          "koji",
          "tvrdiči",
          "i",
          "osjeća",
          "se",
          "neovisnim",
          "i",
          "ono",
          "najljepše",
          "smatra",
          "lažnim",
          "njemu",
          "ćemo",
          "Džehennem",
          "pripremiti,",
          "i",
          "bogatstvo",
          "njegovo",
          "mu,",
          "kad",
          "se",
          "strovali,",
          "neće",
          "koristiti.",
          "Mi",
          "smo",
          "dužni",
          "ukazati",
          "na",
          "Pravi",
          "put,",
          "i",
          "jedino",
          "Nama",
          "pripada",
          "i",
          "onaj",
          "i",
          "ovaj",
          "svijet!",
          "Zato",
          "vas",
          "opominjem",
          "razbuktalom",
          "vatrom,",
          "u",
          "koju",
          "će",
          "ući",
          "samo",
          "nesretnik,",
          "onaj",
          "koji",
          "bude",
          "poricao",
          "i",
          "glavu",
          "okretao,",
          "a",
          "od",
          "nje",
          "će",
          "daleko",
          "biti",
          "onaj",
          "koji",
          "se",
          "bude",
          "Allaha",
          "bojao,",
          "onaj",
          "koji",
          "bude",
          "dio",
          "imetka",
          "svoga",
          "udjeljivao,",
          "da",
          "bi",
          "se",
          "očistio,",
          "ne",
          "očekujući",
          "da",
          "mu",
          "se",
          "zahvalnošću",
          "uzvrati,",
          "već",
          "jedino",
          "da",
          "bi",
          "naklonost",
          "Gospodara",
          "svoga",
          "Svevišnjeg",
          "stekao,",
          "i",
          "on",
          "će,",
          "zbilja,",
          "zadovoljan",
          "biti!"
        ],
        "clozeWords": [
          "tmine",
          "različit",
          "udjeljuje",
          "griješi",
          "istinitim",
          "Džennet",
          "tvrdiči",
          "neovisnim",
          "lažnim",
          "Džehennem",
          "bogatstvo",
          "put",
          "očistio",
          "naklonost",
          "zadovoljan"
        ],
        "id": "sura-el-lejl-s008",
        "clozeId": "sura-el-lejl-d008"
      },
      {
        "title": "Džibrilova poruka: život i smrt",
        "kind": "Hadis · prvi dio poruke",
        "source": "Odaberi zadaću · str. 75",
        "parts": [
          "O,",
          "Muhammede,",
          "živi",
          "koliko",
          "hoćeš,",
          "ali",
          "ipak",
          "ćeš",
          "umrijeti,"
        ],
        "clozeWords": [
          "živi",
          "umrijeti"
        ],
        "id": "sura-el-lejl-s009",
        "clozeId": "sura-el-lejl-d009"
      },
      {
        "title": "Džibrilova poruka: ljubav i rastanak",
        "kind": "Hadis · drugi dio poruke",
        "source": "Odaberi zadaću · str. 75",
        "parts": [
          "voli",
          "koga",
          "hoćeš,",
          "zaista",
          "ćeš",
          "se",
          "s",
          "njim",
          "rastati"
        ],
        "clozeWords": [
          "voli",
          "rastati"
        ],
        "id": "sura-el-lejl-s010",
        "clozeId": "sura-el-lejl-d010"
      },
      {
        "title": "Džibrilova poruka: djela i odgovornost",
        "kind": "Hadis · treći dio poruke",
        "source": "Odaberi zadaću · str. 75",
        "parts": [
          "i",
          "radi",
          "šta",
          "hoćeš,",
          "zaista",
          "ćeš",
          "prema",
          "radu",
          "biti",
          "i",
          "nagrađen",
          "ili",
          "kažnjen."
        ],
        "clozeWords": [
          "radu",
          "nagrađen",
          "kažnjen"
        ],
        "id": "sura-el-lejl-s011",
        "clozeId": "sura-el-lejl-d011"
      },
      {
        "title": "Džibrilov savjet · cijeli navod iz udžbenika",
        "kind": "Hadis · navedeni odlomak",
        "source": "Odaberi zadaću · str. 75",
        "parts": [
          "Došao",
          "mi",
          "je",
          "Džibril,",
          "a.s.,",
          "i",
          "rekao:",
          "O,",
          "Muhammede,",
          "živi",
          "koliko",
          "hoćeš,",
          "ali",
          "ipak",
          "ćeš",
          "umrijeti,",
          "voli",
          "koga",
          "hoćeš,",
          "zaista",
          "ćeš",
          "se",
          "s",
          "njim",
          "rastati",
          "i",
          "radi",
          "šta",
          "hoćeš,",
          "zaista",
          "ćeš",
          "prema",
          "radu",
          "biti",
          "i",
          "nagrađen",
          "ili",
          "kažnjen."
        ],
        "clozeWords": [
          "Džibril",
          "Muhammede",
          "živi",
          "umrijeti",
          "voli",
          "rastati",
          "radi",
          "radu",
          "nagrađen",
          "kažnjen"
        ],
        "id": "sura-el-lejl-s012",
        "clozeId": "sura-el-lejl-d012"
      },
      {
        "title": "S dunjaluka ić’ počesmo · dio 1",
        "kind": "Ilahija · dva stiha",
        "source": "str. 74",
        "parts": [
          "S",
          "dunjaluka",
          "ić’",
          "počesmo,",
          "ko",
          "ostaje",
          "selamimo.",
          "Ko",
          "nam",
          "hajir-dovu",
          "čini",
          "od",
          "srca",
          "ga",
          "selamimo."
        ],
        "clozeWords": [
          "dunjaluka",
          "počesmo",
          "ostaje",
          "hajir-dovu",
          "srca"
        ],
        "id": "sura-el-lejl-s013",
        "clozeId": "sura-el-lejl-d013"
      },
      {
        "title": "S dunjaluka ić’ počesmo · dio 2",
        "kind": "Ilahija · dva stiha",
        "source": "str. 74",
        "parts": [
          "Edžel",
          "nas",
          "je",
          "oslabio,",
          "usta",
          "nam",
          "je",
          "otvorio.",
          "Za",
          "nas",
          "bolne,",
          "dok",
          "ležimo,",
          "ko",
          "upita",
          "selamimo."
        ],
        "clozeWords": [
          "Edžel",
          "oslabio",
          "otvorio",
          "bolne",
          "upita"
        ],
        "id": "sura-el-lejl-s014",
        "clozeId": "sura-el-lejl-d014"
      },
      {
        "title": "S dunjaluka ić’ počesmo · dio 3",
        "kind": "Ilahija · dva stiha",
        "source": "str. 74",
        "parts": [
          "Ko",
          "nas",
          "bude",
          "otkrio,",
          "ćefine",
          "nam",
          "sašio,",
          "ko",
          "nas",
          "bude",
          "gasulio",
          "od",
          "srca",
          "ga",
          "selamimo."
        ],
        "clozeWords": [
          "otkrio",
          "ćefine",
          "sašio",
          "gasulio"
        ],
        "id": "sura-el-lejl-s015",
        "clozeId": "sura-el-lejl-d015"
      },
      {
        "title": "S dunjaluka ić’ počesmo · dio 4",
        "kind": "Ilahija · dva stiha",
        "source": "str. 74",
        "parts": [
          "Grješnim",
          "sallu",
          "mi",
          "učimo,",
          "našem",
          "dostu",
          "polazimo.",
          "A",
          "dženaze",
          "klanjačima",
          "selam-miraz",
          "ostavimo."
        ],
        "clozeWords": [
          "sallu",
          "dostu",
          "dženaze",
          "klanjačima",
          "selam-miraz"
        ],
        "id": "sura-el-lejl-s016",
        "clozeId": "sura-el-lejl-d016"
      },
      {
        "title": "S dunjaluka ić’ počesmo · dio 5",
        "kind": "Ilahija · dva stiha",
        "source": "str. 74",
        "parts": [
          "Derviš",
          "Junus",
          "govorio,",
          "potokom",
          "je",
          "suze",
          "lio.",
          "A",
          "sve",
          "znane",
          "i",
          "neznane",
          "što",
          "ostaju",
          "selamio."
        ],
        "clozeWords": [
          "Junus",
          "potokom",
          "suze",
          "znane",
          "neznane"
        ],
        "id": "sura-el-lejl-s017",
        "clozeId": "sura-el-lejl-d017"
      },
      {
        "title": "S dunjaluka ić’ počesmo · cijela ilahija",
        "kind": "Ilahija",
        "source": "str. 74",
        "parts": [
          "S",
          "dunjaluka",
          "ić’",
          "počesmo,",
          "ko",
          "ostaje",
          "selamimo.",
          "Ko",
          "nam",
          "hajir-dovu",
          "čini",
          "od",
          "srca",
          "ga",
          "selamimo.",
          "Edžel",
          "nas",
          "je",
          "oslabio,",
          "usta",
          "nam",
          "je",
          "otvorio.",
          "Za",
          "nas",
          "bolne,",
          "dok",
          "ležimo,",
          "ko",
          "upita",
          "selamimo.",
          "Ko",
          "nas",
          "bude",
          "otkrio,",
          "ćefine",
          "nam",
          "sašio,",
          "ko",
          "nas",
          "bude",
          "gasulio",
          "od",
          "srca",
          "ga",
          "selamimo.",
          "Grješnim",
          "sallu",
          "mi",
          "učimo,",
          "našem",
          "dostu",
          "polazimo.",
          "A",
          "dženaze",
          "klanjačima",
          "selam-miraz",
          "ostavimo.",
          "Derviš",
          "Junus",
          "govorio,",
          "potokom",
          "je",
          "suze",
          "lio.",
          "A",
          "sve",
          "znane",
          "i",
          "neznane",
          "što",
          "ostaju",
          "selamio."
        ],
        "clozeWords": [
          "dunjaluka",
          "hajir-dovu",
          "Edžel",
          "bolne",
          "ćefine",
          "sašio",
          "gasulio",
          "sallu",
          "dostu",
          "dženaze",
          "klanjačima",
          "Junus",
          "suze",
          "znane",
          "neznane"
        ],
        "id": "sura-el-lejl-s018",
        "clozeId": "sura-el-lejl-d018"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja: 19 o suri El-Lejl, 10 iz rubrike „Saznajmo o drugima”, 4 o novim pojmovima, 5 o završnom hadisu i primjeni te samo 2 o ilahiji. Sura i hadis su prvi u vježbama slaganja i dopunjavanja.",
    "notes": [
      [
        "Dva puta i dva ishoda · El-Lejl, 1–11",
        "Poslije zakletvi noći, danom i Onim Koji stvara muško i žensko slijedi poruka da je ljudski trud različit. Udjeljivanje, izbjegavanje grijeha i prihvatanje najljepšeg kao istine povezani su s Džennetom. Tvrdičenje, osjećaj neovisnosti i poricanje povezani su s Džehennemom. Bogatstvo neće pomoći onome koji se strovali."
      ],
      [
        "Uputa i opomena · El-Lejl, 12–16",
        "Allah ukazuje na Pravi put i Njemu pripadaju oba svijeta. Sura opominje razbuktalom vatrom i opisuje nesretnika kao onoga koji poriče i okreće glavu."
      ],
      [
        "Iskrenost i zadovoljstvo · El-Lejl, 17–21",
        "Daleko od vatre bit će bogobojazni koji udjeljuje dio imetka da bi se očistio. Ne očekuje uzvrat zahvalnošću, već traži naklonost Gospodara Svevišnjeg. Sura završava obećanjem zadovoljstva."
      ],
      [
        "Saznajmo o drugima: kršćani · str. 75",
        "Prema udžbeniku, kršćani vjeruju u uskrsnuće i vječni život. Bogosluženje uključuje službu ljudima i Bogu. Prihvataju svijet koji je Bog stvorio dobrim; spasenje se povezuje s Božijim iskupljenjem svijeta. Život treba koristiti za tjelesno i duhovno blagostanje ljudi i unapređenje svijeta."
      ],
      [
        "Saznajmo o drugima: jevreji · str. 75",
        "Prema prikazu u udžbeniku, vjersko pravo uređuje život pojedinca i zajednice. Dobro se vraća dobrim, a zlo kažnjava. Kraj vremena povezuje se s potpunim jednoboštvom, prestankom boli i savršenstvom svega u svemiru. Navodi se vjerovanje u proživljenje mrtvih i odsijecanje od budućeg života za nevjerovanje u proživljenje."
      ],
      [
        "Hadis i primjena · str. 75",
        "Džibrilova poruka Muhammedu, a.s., podsjeća na smrt uprkos dužini života, rastanak s voljenima i nagradu ili kaznu prema djelima. Zadaće nude učenje hadisa, sastav „Život na dunjaluku”, mapu djela koja vode uspješnom ahiretu i crtež osjećaja prema životu."
      ],
      [
        "Ilahija · str. 74",
        "Ilahija govori o odlasku s dunjaluka, dovi i brizi za bolesne i umrle. Spominje ćefine, gasuljenje i dženazu. Završava selamom znanima i neznanima koji ostaju."
      ]
    ],
    "tables": [
      {
        "title": "Nauči nove pojmove · doslovna značenja iz pojmovnika, str. 75",
        "headers": [
          "Pojam",
          "Značenje"
        ],
        "rows": [
          [
            "Ezel",
            "Svijet u kojem borave duše prije utjelovljenja."
          ],
          [
            "Edžel",
            "Smrtni čas, sudbina."
          ],
          [
            "Ćefini",
            "Platno u koje se umotava umrla osoba kod muslimana."
          ],
          [
            "Dost",
            "Prijatelj."
          ]
        ]
      },
      {
        "title": "Prati poruke sure El-Lejl · str. 74",
        "headers": [
          "Ajeti",
          "Poruka"
        ],
        "rows": [
          [
            "1–4",
            "Zakletve i različit ljudski trud."
          ],
          [
            "5–7",
            "Udjeljivanje, čuvanje od grijeha, prihvatanje istine i Džennet."
          ],
          [
            "8–11",
            "Tvrdičenje, osjećaj neovisnosti, poricanje i nemoć bogatstva da spasi."
          ],
          [
            "12–13",
            "Pravi put i Allahova vlast nad oba svijeta."
          ],
          [
            "14–16",
            "Opomena vatrom, poricanje i okretanje glave."
          ],
          [
            "17–21",
            "Bogobojaznost, udjeljivanje radi čišćenja i Allahove naklonosti te zadovoljstvo."
          ]
        ]
      }
    ],
    "note": "Ovo je nastavak gradiva o prolaznosti i vječnosti sa str. 74–75. Prijevod sure slijedi udžbenik i vježba se u šest cjelina i u cijelosti, uz zasebnu bismillu. Hadis je označen kao odlomak naveden u udžbeniku, koji završava oznakom izostavljenog nastavka. Ta oznaka i samostalne crtice nisu riječi za slaganje. Ilahija dolazi poslije sure i hadisa u izboru tekstova. Sva četiri pojma iz pojmovnika imaju zasebno pitanje."
  },
  {
    "id": "radosti-vjecnog-zivota",
    "title": "Radosti vječnog života",
    "pages": "76–79",
    "questions": [
      {
        "q": "Šta uvodni govor povezuje sa zajedničkim porijeklom ljudi od Adema?",
        "opts": [
          "Vrijednost čovjeka određuje isključivo njegova porodica.",
          "Vrijednost čovjeka mjeri se pobožnošću i lijepom ćudi, a ne porijeklom ili imetkom.",
          "Ljepota ponašanja važna je samo pred drugim ljudima.",
          "Bogatstvo samo po sebi određuje najboljeg vjernika."
        ],
        "correct": 1,
        "ex": "Govor podsjeća na jednog Gospodara i pretka, zatim ističe pobožnost, plemenitost i lijepu ćud.",
        "page": 76,
        "section": "Uvodni govor · odlike vjernika",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q001"
      },
      {
        "q": "Koji niz ispravno povezuje pomoć ljudima s nagradom u uvodnom govoru?",
        "opts": [
          "Olakšavanje brige s olakšanjem na Sudnjem danu, pomoć siromahu s olakšanjem na oba svijeta, pokrivanje sramote s pokrivanjem vlastitih sramota.",
          "Olakšavanje brige samo s ljudskom pohvalom, pomoć siromahu samo s imetkom, pokrivanje sramote s pravom na ogovaranje.",
          "Pomoć siromahu s oslobađanjem od svih dužnosti, a olakšavanje brige s pravom na protuuslugu.",
          "Sva dobra djela samo s nagradom na ovom svijetu, bez veze s ahiretom."
        ],
        "correct": 0,
        "ex": "Navod povezuje različite oblike pomoći s Allahovom pomoći i zaštitom; spominje i posjetu bolesniku.",
        "page": 76,
        "section": "Uvodni govor · odlike vjernika",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q002"
      },
      {
        "q": "Kako su stjecanje nauke i istinoljubivost povezani s Džennetom?",
        "opts": [
          "Učenje zamjenjuje potrebu za istinoljubivošću.",
          "Istina vrijedi samo ako donosi materijalnu korist.",
          "Nauka i pobožnost odnose se samo na zemaljski uspjeh.",
          "Učenje olakšava put do Dženneta, a istina zajedno s pobožnošću vodi u Džennet."
        ],
        "correct": 3,
        "ex": "Uvodni govor posebno ističe i stjecanje znanja i obavezu govorenja istine.",
        "page": 76,
        "section": "Uvodni govor · odlike vjernika",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q003"
      },
      {
        "q": "Koja tvrdnja tačno spaja dužinu života i nagradu za dobro djelo iz uvoda?",
        "opts": [
          "Dužina života je dovoljna bez obzira na djela, a nagrada je uvijek ista.",
          "Kratak život nužno znači bolja djela, a nagrada je najviše deset puta veća.",
          "Najbolji je dug život s lijepim djelima, a nagrada za dobro djelo je od deset do sedam stotina puta veća.",
          "Vrijednost života zavisi samo od bogatstva, a nagrada samo od tuđe pohvale."
        ],
        "correct": 2,
        "ex": "Rečenica o uvećanju nagrade počinje na stranici 76 i završava na stranici 77.",
        "page": 76,
        "section": "Uvodni govor · odlike vjernika",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q004"
      },
      {
        "q": "Koji niz tačno navodi pet prilika koje treba iskoristiti?",
        "opts": [
          "Mladost prije bolesti, zdravlje prije starosti, bogatstvo prije zauzetosti, vrijeme prije smrti i život prije siromaštva.",
          "Mladost prije starosti, zdravlje prije bolesti, bogatstvo prije siromaštva, slobodno vrijeme prije zauzetosti i život prije smrti.",
          "Starost prije mladosti, bolest prije zdravlja, siromaštvo prije bogatstva, zauzetost prije slobode i smrt prije života.",
          "Samo bogatstvo prije siromaštva i slobodno vrijeme prije zauzetosti."
        ],
        "correct": 1,
        "ex": "Poruka poziva na pravovremeno korištenje pet vrsta životnih mogućnosti.",
        "page": 77,
        "section": "Uvodni govor · iskoristi prilike i čini dobro",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q005"
      },
      {
        "q": "Šta govor naziva najboljom sadakom i kojim djelima povezuje čuvanje od škrtosti?",
        "opts": [
          "Naučiti nauku i prenijeti je drugome; davati zekat, počastiti gosta i pomoći u nevolji.",
          "Zadržati znanje za sebe; izbjegavati gosta i pomoć u nevolji.",
          "Tražiti pohvalu za dar; pomagati samo kada se dobije protuusluga.",
          "Gomilati imetak; odgađati svaki oblik dijeljenja s drugima."
        ],
        "correct": 0,
        "ex": "Darežljivost je opisana i kao stablo Dženneta čija grana vodi prema njemu.",
        "page": 77,
        "section": "Uvodni govor · iskoristi prilike i čini dobro",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q006"
      },
      {
        "q": "Koja primjena odgovara završetku uvodnog govora?",
        "opts": [
          "Zamijeniti lijep odnos prema majci samo vanjskim izgledom.",
          "Pozdravljati samo one od kojih očekujemo korist.",
          "Smatrati da čistoća nema veze s vjerskim životom.",
          "Širiti selam, brinuti o čistoći i pokazivati dobročinstvo majci."
        ],
        "correct": 3,
        "ex": "Navod povezuje selam s ljubavlju, pranje zuba s čistoćom i vjerovanjem te Džennet s majčinim nogama.",
        "page": 77,
        "section": "Uvodni govor · iskoristi prilike i čini dobro",
        "afterIntro": false,
        "id": "radosti-vjecnog-zivota-q007"
      },
      {
        "q": "Šta dova iz opisanog hadisa ne smije sadržavati?",
        "opts": [
          "Molbu za dobro na budućem svijetu.",
          "Molbu za otklanjanje nesreće.",
          "Molbu za grijeh ili prekid rodbinskih veza.",
          "Molbu koja se odnosi na vlastite potrebe."
        ],
        "correct": 2,
        "ex": "Hadis navodi ovaj uvjet prije tri načina uslišavanja dove.",
        "page": 77,
        "section": "Proširi znanje · hadis o dovi",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q008"
      },
      {
        "q": "Koja tri odgovora na dovu navodi hadis?",
        "opts": [
          "Uvijek odmah dobiti traženo, dobiti ljudsku pohvalu ili biti oslobođen rada.",
          "Dobiti traženo na ovom svijetu, odgodu dove za budući svijet ili otklanjanje srazmjerne nesreće.",
          "Dobiti imetak, položaj ili dug život bez obzira na sadržaj dove.",
          "Samo dobiti traženo odmah, jer druga mogućnost nije navedena."
        ],
        "correct": 1,
        "ex": "Izostanak trenutnog ispunjenja traženog ne znači da je dova ostala bez vrijednosti.",
        "page": 77,
        "section": "Proširi znanje · hadis o dovi",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q009"
      },
      {
        "q": "Kome Allah prema navodu Alu Imran, 195 neće poništiti trud?",
        "opts": [
          "Nijednom trudbeniku, ni muškarcu ni ženi.",
          "Samo onima koji su stekli visok položaj.",
          "Samo muškarcima koji javno čine dobra djela.",
          "Samo ženama čiji trud drugi ljudi pohvale."
        ],
        "correct": 0,
        "ex": "Ajet izričito uključuje vjernike i vjernice: „vi ste jedni od drugih”.",
        "page": 77,
        "section": "Proširi znanje · Alu Imran, 195",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q010"
      },
      {
        "q": "Koja obećanja slijede u istom navodu?",
        "opts": [
          "Samo zemaljsko bogatstvo i javni ugled.",
          "Zaboravljanje svih dužnosti i prava drugih ljudi.",
          "Nagrada koju određuje broj ljudskih pohvala.",
          "Prelazak preko hrđavih djela i ulazak u džennetske bašče kroz koje teku rijeke."
        ],
        "correct": 3,
        "ex": "Završetak ističe da je u Allaha nagrada najljepša.",
        "page": 77,
        "section": "Proširi znanje · Alu Imran, 195",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q011"
      },
      {
        "q": "Koji opis odgovara džennetskom životu prikazanom u lekciji?",
        "opts": [
          "Stalni strah od nestašice i prolaska mladosti.",
          "Uživanje pomiješano sa zlobom i tugom.",
          "Vedrina lica, čisto piće, sigurnost bez straha i žalosti te odsustvo žege, studeni i tegobe.",
          "Blagodati koje se troše i odjeća koja se pohaba."
        ],
        "correct": 2,
        "ex": "Opis uključuje i gledanje lica Vladara Plemenitog te posluživanje čistim pićem.",
        "page": 77,
        "section": "Proširi znanje · džennetske blagodati",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q012"
      },
      {
        "q": "Šta se u opisu Dženneta događa s mladošću i odnosima stanovnika?",
        "opts": [
          "Mladost prolazi kao na Zemlji, a zloba ostaje.",
          "Mladost ne prolazi, zloba se uklanja, a srca postaju složna kao jedno srce.",
          "Složnost zavisi od ranijeg imetka i položaja.",
          "Nestašica određuje odnose među stanovnicima."
        ],
        "correct": 1,
        "ex": "Vječno uživanje obuhvata i trajnost blagodati i čistoću međusobnih odnosa.",
        "page": 77,
        "section": "Proširi znanje · džennetske blagodati",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q013"
      },
      {
        "q": "Koju poruku prenosi Es-Sadžda, 17?",
        "opts": [
          "Niko ne zna kakve skrivene radosti čekaju ljude kao nagrada za ono što su činili.",
          "Sve džennetske radosti mogu se potpuno opisati zemaljskim iskustvom.",
          "Nagrada zavisi samo od očekivanja ljudi.",
          "Skrivene radosti nemaju veze s dobrim djelima."
        ],
        "correct": 0,
        "ex": "Ajet slijedi opis onoga što oko nije vidjelo niti ljudskom umu može naumpasti.",
        "page": 78,
        "section": "Proširi znanje · Es-Sadžda, 17 i En-Nahl, 97",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q014"
      },
      {
        "q": "Koje uvjete i obećanje povezuje En-Nahl, 97?",
        "opts": [
          "Samo dug život, bez obzira na vjeru i postupke.",
          "Samo imetak, bez obzira na odnos prema drugima.",
          "Samo pohvalu ljudi, bez obzira na vlastita djela.",
          "Vjerovanje i činjenje dobra, za muškarca ili ženu, s lijepim životom i boljom nagradom."
        ],
        "correct": 3,
        "ex": "Ajet potiče istrajnost u ibadetu i dobrim djelima s radošću.",
        "page": 78,
        "section": "Proširi znanje · Es-Sadžda, 17 i En-Nahl, 97",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q015"
      },
      {
        "q": "Koje molbe povezuje dova En-Neml, 19?",
        "opts": [
          "Samo povećanje imetka i položaja među ljudima.",
          "Znanje bez dobrih djela i pohvalu bez zahvalnosti.",
          "Zahvalnost za blagodati nama i roditeljima, dobra djela na Allahovo zadovoljstvo i ulazak među dobre robove Njegovom milošću.",
          "Oslobađanje od svih obaveza prema roditeljima."
        ],
        "correct": 2,
        "ex": "Dova spaja zahvalnost, djelovanje i Allahovu milost.",
        "page": 78,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q016"
      },
      {
        "q": "Koje molbe sadrži dova Eš-Šu’ara’, 83–85?",
        "opts": [
          "Samo trenutnu korist i zaborav budućih generacija.",
          "Znanje, pripadnost dobrima, lijep spomen kod onih koji dolaze i džennetske blagodati.",
          "Bogatstvo kao zamjenu za znanje i dobročinstvo.",
          "Nagradu bez ikakve veze s dobrim životom."
        ],
        "correct": 1,
        "ex": "U dovi se zajednički traže znanje, dobro društvo, lijep spomen i ahiretsko dobro.",
        "page": 78,
        "section": "Učimo dovu",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q017"
      },
      {
        "q": "Koji znak Allahovog zadovoljstva navodi kazivanje o Musau, a.s.?",
        "opts": [
          "Omiljen i olakšan put pokornosti i bogobojaznosti, a omražen i otežan put grijeha.",
          "Odsustvo svake obaveze i odgovornosti.",
          "Mogućnost da se svaki grijeh smatra nevažnim.",
          "Bogatstvo bez obzira na postupke čovjeka."
        ],
        "correct": 0,
        "ex": "Musa pita za znakove zadovoljstva, a odgovor govori o odnosu prema pokornosti i grijehu.",
        "page": 78,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q018"
      },
      {
        "q": "S čim je upoređeno djelovanje sadake na loše djelo?",
        "opts": [
          "S ledom koji se polako topi.",
          "S mostom preko kojeg se prolazi.",
          "S vagom koja mjeri imetak.",
          "S vodom koja gasi vatru."
        ],
        "correct": 3,
        "ex": "Navod glasi „Sadaka briše loše djelo kao što voda gasi vatru”.",
        "page": 78,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q019"
      },
      {
        "q": "Koja poruka ispravno povezuje umru i primljen hadž?",
        "opts": [
          "Umra se odnosi samo na imetak, a hadž samo na zemaljski ugled.",
          "Za primljen hadž navodi se samo veća zarada.",
          "Umra do umre iskupljuje grijehe između njih, a nagrada za primljen hadž je Džennet.",
          "Umra i hadž u tekstu nisu povezani s oprostom ni nagradom."
        ],
        "correct": 2,
        "ex": "Važna je formulacija „primljen hadž” iz navoda.",
        "page": 78,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q020"
      },
      {
        "q": "Kojim je postupkom povezan ulazak u Džennet u završetku ove rubrike?",
        "opts": [
          "Čestim isticanjem tuđih sramota.",
          "Spominjanjem Allaha, opisanim kao jezici vlažni od Njegovog spominjanja.",
          "Traženjem pohvale za svaki postupak.",
          "Odgađanjem dobra do duboke starosti."
        ],
        "correct": 1,
        "ex": "Izraz slikovito ističe ustrajno spominjanje Allaha.",
        "page": 78,
        "section": "Lijepo je znati i ovo",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q021"
      },
      {
        "q": "Kako hadis povezuje zahvalnost ljudima i Allahu?",
        "opts": [
          "Ko ne zahvaljuje ljudima, ne zahvaljuje ni Allahu.",
          "Zahvalnost ljudima uvijek umanjuje zahvalnost Allahu.",
          "Dovoljno je zahvaliti samo kada očekujemo novu korist.",
          "Zahvalnost ljudima nije povezana s vjerskim ponašanjem."
        ],
        "correct": 0,
        "ex": "Pouka potiče prepoznavanje dobra koje nam drugi učine.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q022"
      },
      {
        "q": "Koji postupak hadis zabranjuje onome ko vjeruje u Allaha i Sudnji dan?",
        "opts": [
          "Pomoć čovjeku koji se boji.",
          "Zahvalnost za tuđu pomoć.",
          "Upozoravanje na vlastitu odgovornost.",
          "Zastrašivanje drugog muslimana."
        ],
        "correct": 3,
        "ex": "Vjerovanje je povezano sa sigurnošću drugih ljudi.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q023"
      },
      {
        "q": "Koji konkretan primjer pomoći slijepoj osobi navodi hadis?",
        "opts": [
          "Samo ga pohvaliti bez ponuđene pomoći.",
          "Sačekati da se izgubi pa mu se obratiti.",
          "Povesti slijepog čovjeka četrdeset koraka.",
          "Tražiti protuuslugu prije pomoći."
        ],
        "correct": 2,
        "ex": "U navodu je taj čin pomoći povezan sa zasluživanjem Dženneta.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q024"
      },
      {
        "q": "Koji par posljedica odgovara hadisima o brizi za kuću i hranjenju brata?",
        "opts": [
          "Oba postupka donose samo zemaljsku pohvalu.",
          "Briga danju i noću povezana je s oprostom grijeha, a hranjenje onim što brat voli sa zaštitom od Džehennema.",
          "Briga za kuću ukida sve druge obaveze, a hranjenje daje pravo na povrat dara.",
          "Nagrada zavisi samo od skupocjenosti hrane."
        ],
        "correct": 1,
        "ex": "Dva navoda prikazuju svakodnevnu brigu i gostoprimstvo kao vrijedna dobra djela.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q025"
      },
      {
        "q": "Dokle traje uzdržavanje siročeta opisano u hadisu?",
        "opts": [
          "Dok ga Allah ne učini sposobnim.",
          "Samo dok drugi ljudi posmatraju pomagača.",
          "Samo jedan dan, bez obzira na potrebe.",
          "Samo do prve primljene zahvale."
        ],
        "correct": 0,
        "ex": "Navod obuhvata siroče koje je palo na teret nama ili nekom drugom i povezuje brigu s Džennetom.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q026"
      },
      {
        "q": "Šta hadis o samilosti prema vrapcu poručuje?",
        "opts": [
          "Samilost vrijedi samo prema ljudima visokog položaja.",
          "Sitna djela milosti nemaju vrijednost.",
          "Samilost prema slabome opravdava grubost prema drugima.",
          "I samilost prema životinji povezana je s Allahovom milošću na Sudnjem danu."
        ],
        "correct": 3,
        "ex": "Vrabac u primjeru pokazuje širinu poziva na milost i samilost.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q027"
      },
      {
        "q": "Kako hadis povezuje suzbijanje srdžbe i čuvanje jezika s posljedicama?",
        "opts": [
          "Srdžbu s pravom na osvetu, a govor s pravom na ogovaranje.",
          "Oboje samo s pohvalom okoline.",
          "Suzbijanje srdžbe s odbijanjem Allahove kazne, a čuvanje jezika s pokrivanjem sramote.",
          "Čuvanje jezika s izbjegavanjem svake istine i odgovornosti."
        ],
        "correct": 2,
        "ex": "Dvije pouke podstiču samokontrolu u ponašanju i govoru.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q028"
      },
      {
        "q": "Šta je obećano onome ko je ponizan i skroman radi Allaha?",
        "opts": [
          "Nikada neće morati činiti dobra djela.",
          "Allah će ga uzdignuti.",
          "Dobit će pravo da ponižava druge.",
          "Njegova vrijednost zavisit će samo od imetka."
        ],
        "correct": 1,
        "ex": "Hadis uz skromnost izričito navodi namjeru „radi Allaha”.",
        "page": 78,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q029"
      },
      {
        "q": "Koje dobro je u hadisu povezano s dužim životom?",
        "opts": [
          "Dobročinstvo prema vlastitim roditeljima.",
          "Očekivanje dara za svaku pomoć.",
          "Zanemarivanje ukućana radi ugleda.",
          "Gomilanje imetka bez obzira na potrebe drugih."
        ],
        "correct": 0,
        "ex": "Navod blagoslovljenom opisuje osobu koja čini dobro svojim roditeljima.",
        "page": 79,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q030"
      },
      {
        "q": "Kakav rad hadis povezuje s oprostom grijeha pri odlasku na počinak?",
        "opts": [
          "Svaku zaradu bez obzira na način stjecanja.",
          "Samo posao koji donosi javnu slavu.",
          "Rad kojim se namjerno oštećuju drugi.",
          "Umor od dozvoljenog i halalnog traženja zarade."
        ],
        "correct": 3,
        "ex": "U navodu je bitna dozvoljenost načina traženja zarade.",
        "page": 79,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q031"
      },
      {
        "q": "S kim će prema završnom hadisu Allah proživiti čovjeka na onom svijetu?",
        "opts": [
          "Isključivo među onima s kojima je trgovao.",
          "Samo među ljudima istog imetka.",
          "Među ljudima koje je zavolio.",
          "Isključivo među osobama istog zemaljskog položaja."
        ],
        "correct": 2,
        "ex": "Pouka usmjerava pažnju na to koga volimo i čijim osobinama težimo.",
        "page": 79,
        "section": "Pamti i primjenjuj",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q032"
      },
      {
        "q": "Kako udžbenik opisuje kršćansko značenje raja i njegov drugi naziv?",
        "opts": [
          "Samo zemaljski grad bez veze s budućim životom.",
          "Stanje blaženstva u životu poslije smrti, koje se ponekad naziva Kraljevstvo Božije.",
          "Isključivo stanje materijalnog bogatstva.",
          "Drugi naziv za kaznu nakon smrti."
        ],
        "correct": 1,
        "ex": "Odgovor slijedi prikaz kršćanskog vjerovanja u rubrici.",
        "page": 79,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q033"
      },
      {
        "q": "S kojim je vrtom raj povezan u biblijskom opisu navedenom u lekciji i čemu je obično suprotnost?",
        "opts": [
          "S Edenskim vrtom iz kojeg su protjerani Adam i Eva; suprotnost je paklu.",
          "S vrtom bez veze s Adamom i Evom; suprotnost je svakoj radosti.",
          "S mjestom samo zemaljskog rada; suprotnost je učenju.",
          "S gradom u kojem se stječe bogatstvo; suprotnost je siromaštvu."
        ],
        "correct": 0,
        "ex": "Rubrika izdvaja i biblijsku sliku vrta i poređenje raja s paklom.",
        "page": 79,
        "section": "Saznajmo o drugima · kršćani",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q034"
      },
      {
        "q": "Šta je, prema prikazu židovstva u udžbeniku, središnja životna tema i put prema budućem životu?",
        "opts": [
          "Prikupljanje što više zemaljskih dobara.",
          "Zanemarivanje postupaka u sadašnjem životu.",
          "Isključivo razmišljanje o tuđim greškama.",
          "Ispunjavanje Božijih zapovijedi."
        ],
        "correct": 3,
        "ex": "Tekst naglašava da ispunjavanje zapovijedi samo sobom donosi budući život.",
        "page": 79,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q035"
      },
      {
        "q": "S kojim razdobljem udžbenik povezuje ulazak ideje o zagrobnom životu, suđenju dušama i konačnom spasenju u židovstvo?",
        "opts": [
          "S razdobljem srednjovjekovne osmanske vlasti.",
          "S dobom novovjekovne industrijske revolucije.",
          "S dobom grčko-rimske vladavine nad Jevrejima.",
          "S razdobljem evropske renesanse."
        ],
        "correct": 2,
        "ex": "Pitanje provjerava historijski prikaz naveden u udžbeniku, a ne sve teološke i historijske pristupe ovoj temi.",
        "page": 79,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q036"
      },
      {
        "q": "Šta znači Gan Eden u odlomku i kako je pojam opisan?",
        "opts": [
          "Naziv za zemaljsko vjersko pravo bez veze s rajem.",
          "Biblijski raj u kojem su obitavali Adam i Eva, koji prema udžbeniku nije duboko razvijen pojam u židovskoj teologiji.",
          "Naziv za posljednji dio ljudskog života na Zemlji.",
          "Naziv za kaznu koja zamjenjuje svako suđenje."
        ],
        "correct": 1,
        "ex": "Odgovor prenosi opis iz rubrike „Saznajmo o drugima”.",
        "page": 79,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q037"
      },
      {
        "q": "Čemu se vjernici, prema prikazu Gan Edena u lekciji, nadaju i za šta mole?",
        "opts": [
          "Da njihovi umrli preci i drugi bližnji tamo očekuju suđenje dušama.",
          "Da njihovi bližnji nikada ne budu povezani s budućim životom.",
          "Da zemaljski imetak zamijeni svako suđenje.",
          "Da se svi postupci smatraju jednakim bez odgovornosti."
        ],
        "correct": 0,
        "ex": "Gan Eden je u tom prikazu dobro mjesto čekanja suđenja kada dođe njegovo vrijeme.",
        "page": 79,
        "section": "Saznajmo o drugima · jevreji",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q038"
      },
      {
        "q": "Koju zajedničku temu svih monoteističkih religija izdvaja početak rubrike?",
        "opts": [
          "Jednak naziv i potpuno jednak opis svih obreda.",
          "Isti historijski nastanak svih vjerovanja.",
          "Jednak odnos prema svakom pojedinom teološkom pojmu.",
          "Vječni život."
        ],
        "correct": 3,
        "ex": "Zajednička tema ne znači da su svi opisi i naglasci pojedinih religija isti.",
        "page": 79,
        "section": "Saznajmo o drugima · zajednička tema",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q039"
      },
      {
        "q": "Koji rad najpotpunije odgovara ponuđenim zadaćama?",
        "opts": [
          "Sastaviti popis željenog imetka bez veze s dobrim djelima.",
          "Naučiti samo naslove bez razumijevanja poruka.",
          "Izabrati i naučiti ajet ili hadis, osmisliti pripremu za susret s Allahom te prikazati džennetske blagodati oslanjajući se na izvore.",
          "Prikazati samo tuđe postupke bez vlastitog promišljanja."
        ],
        "correct": 2,
        "ex": "Zadaće nude učenje, sastav, fotopriču, bilježenje kur’anskih kazivanja i izdvajanje hadisa.",
        "page": 79,
        "section": "Odaberi zadaću",
        "afterIntro": true,
        "id": "radosti-vjecnog-zivota-q040"
      }
    ],
    "exercises": [
      {
        "title": "Tri odgovora na dovu",
        "kind": "Hadis",
        "source": "Proširi znanje · str. 77",
        "parts": [
          "Neće",
          "niko",
          "od",
          "vas",
          "uputiti",
          "dovu",
          "ne",
          "moleći",
          "u",
          "njoj",
          "za",
          "grijeh",
          "ili",
          "prekid",
          "rodbinskih",
          "veza,",
          "a",
          "da",
          "mu",
          "Allah",
          "neće",
          "dati",
          "jedno",
          "od",
          "troje:",
          "ili",
          "će",
          "mu",
          "dati",
          "na",
          "ovome",
          "svijetu",
          "što",
          "je",
          "tražio",
          "ili",
          "će",
          "mu",
          "dovu",
          "odgoditi",
          "za",
          "budući",
          "svijet",
          "ili",
          "će",
          "mu",
          "otkloniti",
          "nesreću",
          "srazmjerno",
          "onome",
          "što",
          "je",
          "u",
          "dovi",
          "molio."
        ],
        "clozeWords": [
          "uputiti",
          "grijeh",
          "prekid",
          "rodbinskih",
          "veza",
          "troje",
          "svijetu",
          "tražio",
          "odgoditi",
          "budući",
          "svijet",
          "otkloniti",
          "nesreću",
          "srazmjerno",
          "molio"
        ],
        "id": "radosti-vjecnog-zivota-s001",
        "clozeId": "radosti-vjecnog-zivota-d001"
      },
      {
        "title": "Nijedan trud neće biti poništen",
        "kind": "Ajet · odlomak naveden u udžbeniku",
        "source": "Alu Imran, 195 · str. 77",
        "parts": [
          "Nijednom",
          "trudbeniku",
          "između",
          "vas",
          "trud",
          "njegov",
          "neću",
          "poništiti,",
          "ni",
          "muškarcu",
          "ni",
          "ženi",
          "vi",
          "ste",
          "jedni",
          "od",
          "drugih...",
          "sigurno",
          "ću",
          "preko",
          "hrđavih",
          "djela",
          "njihovih",
          "preći",
          "i",
          "sigurno",
          "ću",
          "ih",
          "u",
          "džennetske",
          "bašče,",
          "kroz",
          "koje",
          "će",
          "rijeke",
          "teći,",
          "uvesti;",
          "nagrada",
          "će",
          "to",
          "od",
          "Allaha",
          "biti.",
          "A",
          "u",
          "Allaha",
          "je",
          "nagrada",
          "najljepša."
        ],
        "clozeWords": [
          "trudbeniku",
          "trud",
          "poništiti",
          "muškarcu",
          "ženi",
          "hrđavih",
          "djela",
          "preći",
          "džennetske",
          "bašče",
          "rijeke",
          "uvesti",
          "najljepša"
        ],
        "id": "radosti-vjecnog-zivota-s002",
        "clozeId": "radosti-vjecnog-zivota-d002"
      },
      {
        "title": "Skrivene radosti kao nagrada",
        "kind": "Ajet",
        "source": "Es-Sadžda, 17 · str. 78",
        "parts": [
          "I",
          "niko",
          "ne",
          "zna",
          "kakve",
          "ih,",
          "kao",
          "nagrada",
          "za",
          "ono",
          "što",
          "su",
          "činili,",
          "skrivene",
          "radosti",
          "čekaju."
        ],
        "clozeWords": [
          "nagrada",
          "činili",
          "skrivene",
          "radosti"
        ],
        "id": "radosti-vjecnog-zivota-s003",
        "clozeId": "radosti-vjecnog-zivota-d003"
      },
      {
        "title": "Vjera, dobro djelo i lijep život",
        "kind": "Ajet",
        "source": "En-Nahl, 97 · str. 78",
        "parts": [
          "Onome",
          "ko",
          "čini",
          "dobro,",
          "bio",
          "muškarac",
          "ili",
          "žena,",
          "a",
          "vjernik",
          "je,",
          "Mi",
          "ćemo",
          "dati",
          "da",
          "proživi",
          "lijep",
          "život",
          "i,",
          "doista,",
          "ćemo",
          "ih",
          "nagraditi",
          "boljom",
          "nagradom",
          "nego",
          "što",
          "su",
          "zaslužili."
        ],
        "clozeWords": [
          "dobro",
          "muškarac",
          "žena",
          "vjernik",
          "proživi",
          "lijep",
          "život",
          "nagraditi",
          "boljom",
          "zaslužili"
        ],
        "id": "radosti-vjecnog-zivota-s004",
        "clozeId": "radosti-vjecnog-zivota-d004"
      },
      {
        "title": "Dova: zahvalnost za blagodati",
        "kind": "Dova · prvi dio",
        "source": "En-Neml, 19 · str. 78",
        "parts": [
          "Gospodaru",
          "moj,",
          "omogući",
          "mi",
          "da",
          "budem",
          "zahvalan",
          "na",
          "blagodati",
          "Tvojoj,",
          "koju",
          "si",
          "ukazao",
          "meni",
          "i",
          "roditeljima",
          "mojim,"
        ],
        "clozeWords": [
          "omogući",
          "zahvalan",
          "blagodati",
          "ukazao",
          "roditeljima"
        ],
        "id": "radosti-vjecnog-zivota-s005",
        "clozeId": "radosti-vjecnog-zivota-d005"
      },
      {
        "title": "Dova: djela i dobri robovi",
        "kind": "Dova · drugi dio",
        "source": "En-Neml, 19 · str. 78",
        "parts": [
          "i",
          "da",
          "činim",
          "dobra",
          "djela",
          "na",
          "zadovoljstvo",
          "Tvoje,",
          "i",
          "uvedi",
          "me,",
          "milošću",
          "Svojom,",
          "među",
          "dobre",
          "robove",
          "Svoje!"
        ],
        "clozeWords": [
          "činim",
          "djela",
          "zadovoljstvo",
          "uvedi",
          "milošću",
          "robove"
        ],
        "id": "radosti-vjecnog-zivota-s006",
        "clozeId": "radosti-vjecnog-zivota-d006"
      },
      {
        "title": "Zahvalnost, dobročinstvo i milost · cijela dova",
        "kind": "Dova",
        "source": "En-Neml, 19 · str. 78",
        "parts": [
          "Gospodaru",
          "moj,",
          "omogući",
          "mi",
          "da",
          "budem",
          "zahvalan",
          "na",
          "blagodati",
          "Tvojoj,",
          "koju",
          "si",
          "ukazao",
          "meni",
          "i",
          "roditeljima",
          "mojim,",
          "i",
          "da",
          "činim",
          "dobra",
          "djela",
          "na",
          "zadovoljstvo",
          "Tvoje,",
          "i",
          "uvedi",
          "me,",
          "milošću",
          "Svojom,",
          "među",
          "dobre",
          "robove",
          "Svoje!"
        ],
        "clozeWords": [
          "omogući",
          "zahvalan",
          "blagodati",
          "roditeljima",
          "činim",
          "djela",
          "zadovoljstvo",
          "uvedi",
          "milošću",
          "robove"
        ],
        "id": "radosti-vjecnog-zivota-s007",
        "clozeId": "radosti-vjecnog-zivota-d007"
      },
      {
        "title": "Dova: znanje i dobro društvo",
        "kind": "Dova · prvi dio",
        "source": "Eš-Šu’ara’, 83–85 · str. 78",
        "parts": [
          "Gospodaru",
          "moj,",
          "podari",
          "mi",
          "znanje",
          "i",
          "uvrsti",
          "me",
          "među",
          "one",
          "koji",
          "su",
          "dobri"
        ],
        "clozeWords": [
          "znanje",
          "uvrsti",
          "dobri"
        ],
        "id": "radosti-vjecnog-zivota-s008",
        "clozeId": "radosti-vjecnog-zivota-d008"
      },
      {
        "title": "Dova: lijep spomen i džennetske blagodati",
        "kind": "Dova · drugi dio",
        "source": "Eš-Šu’ara’, 83–85 · str. 78",
        "parts": [
          "i",
          "učini",
          "da",
          "me",
          "po",
          "lijepom",
          "spominju",
          "oni",
          "što",
          "će",
          "poslije",
          "mene",
          "doći,",
          "i",
          "učini",
          "me",
          "jednim",
          "od",
          "onih",
          "kojima",
          "ćeš",
          "džennetske",
          "blagodati",
          "darovati."
        ],
        "clozeWords": [
          "lijepom",
          "spominju",
          "poslije",
          "džennetske",
          "blagodati",
          "darovati"
        ],
        "id": "radosti-vjecnog-zivota-s009",
        "clozeId": "radosti-vjecnog-zivota-d009"
      },
      {
        "title": "Znanje, lijep spomen i Džennet · cijela dova",
        "kind": "Dova",
        "source": "Eš-Šu’ara’, 83–85 · str. 78",
        "parts": [
          "Gospodaru",
          "moj,",
          "podari",
          "mi",
          "znanje",
          "i",
          "uvrsti",
          "me",
          "među",
          "one",
          "koji",
          "su",
          "dobri",
          "i",
          "učini",
          "da",
          "me",
          "po",
          "lijepom",
          "spominju",
          "oni",
          "što",
          "će",
          "poslije",
          "mene",
          "doći,",
          "i",
          "učini",
          "me",
          "jednim",
          "od",
          "onih",
          "kojima",
          "ćeš",
          "džennetske",
          "blagodati",
          "darovati."
        ],
        "clozeWords": [
          "znanje",
          "uvrsti",
          "dobri",
          "lijepom",
          "spominju",
          "poslije",
          "džennetske",
          "blagodati",
          "darovati"
        ],
        "id": "radosti-vjecnog-zivota-s010",
        "clozeId": "radosti-vjecnog-zivota-d010"
      },
      {
        "title": "Znakovi Allahovog zadovoljstva",
        "kind": "Odgovor u kazivanju o Musau, a.s.",
        "source": "Lijepo je znati i ovo · str. 78",
        "parts": [
          "Onaj",
          "kome",
          "Ja",
          "omilim",
          "i",
          "olakšam",
          "put",
          "pokornosti",
          "i",
          "bogobojaznosti,",
          "a",
          "omrznem",
          "i",
          "otežam",
          "put",
          "nepokornosti",
          "i",
          "grijeha,",
          "znaj",
          "da",
          "je",
          "to",
          "čovjek",
          "s",
          "kojim",
          "sam",
          "zadovoljan."
        ],
        "clozeWords": [
          "omilim",
          "olakšam",
          "pokornosti",
          "bogobojaznosti",
          "omrznem",
          "otežam",
          "nepokornosti",
          "grijeha",
          "zadovoljan"
        ],
        "id": "radosti-vjecnog-zivota-s011",
        "clozeId": "radosti-vjecnog-zivota-d011"
      },
      {
        "title": "Sadaka i gašenje vatre",
        "kind": "Hadis",
        "source": "Lijepo je znati i ovo · str. 78",
        "parts": [
          "Sadaka",
          "briše",
          "loše",
          "djelo",
          "kao",
          "što",
          "voda",
          "gasi",
          "vatru."
        ],
        "clozeWords": [
          "Sadaka",
          "vatru"
        ],
        "id": "radosti-vjecnog-zivota-s012",
        "clozeId": "radosti-vjecnog-zivota-d012"
      },
      {
        "title": "Umra i primljen hadž",
        "kind": "Hadis",
        "source": "Lijepo je znati i ovo · str. 78",
        "parts": [
          "Umra",
          "do",
          "umre",
          "iskupljuje",
          "počinjene",
          "grijehe",
          "između",
          "njih,",
          "a",
          "za",
          "primljen",
          "hadž",
          "nema",
          "druge",
          "nagrade",
          "do",
          "Dženneta."
        ],
        "clozeWords": [
          "iskupljuje",
          "grijehe",
          "primljen",
          "hadž",
          "nagrade",
          "Dženneta"
        ],
        "id": "radosti-vjecnog-zivota-s013",
        "clozeId": "radosti-vjecnog-zivota-d013"
      },
      {
        "title": "Spominjanje Allaha i Džennet",
        "kind": "Hadis",
        "source": "Lijepo je znati i ovo · str. 78",
        "parts": [
          "Oni",
          "čiji",
          "su",
          "jezici",
          "vlažni",
          "od",
          "spominjanja",
          "Allaha",
          "ući",
          "će",
          "u",
          "Džennet."
        ],
        "clozeWords": [
          "jezici",
          "spominjanja",
          "Džennet"
        ],
        "id": "radosti-vjecnog-zivota-s014",
        "clozeId": "radosti-vjecnog-zivota-d014"
      },
      {
        "title": "Zahvalnost ljudima",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "ne",
          "zahvaljuje",
          "ljudima,",
          "ne",
          "zahvaljuje",
          "ni",
          "Allahu,",
          "dž.š."
        ],
        "clozeWords": [
          "ljudima",
          "Allahu"
        ],
        "id": "radosti-vjecnog-zivota-s015",
        "clozeId": "radosti-vjecnog-zivota-d015"
      },
      {
        "title": "Vjerovanje i sigurnost drugih",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "vjeruje",
          "u",
          "Allaha",
          "i",
          "Sudnji",
          "dan",
          "neka",
          "nipošto",
          "ne",
          "zastrašuje",
          "drugog",
          "muslimana."
        ],
        "clozeWords": [
          "vjeruje",
          "Sudnji",
          "zastrašuje",
          "muslimana"
        ],
        "id": "radosti-vjecnog-zivota-s016",
        "clozeId": "radosti-vjecnog-zivota-d016"
      },
      {
        "title": "Pomoć slijepoj osobi",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "povede",
          "slijepog",
          "čovjeka",
          "četrdeset",
          "koraka",
          "zaslužio",
          "je",
          "Džennet."
        ],
        "clozeWords": [
          "slijepog",
          "četrdeset"
        ],
        "id": "radosti-vjecnog-zivota-s017",
        "clozeId": "radosti-vjecnog-zivota-d017"
      },
      {
        "title": "Briga za ukućane",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "izdržava",
          "i",
          "brine",
          "se",
          "za",
          "stanovnike",
          "jedne",
          "muslimanske",
          "kuće,",
          "i",
          "to",
          "danju",
          "i",
          "noću,",
          "oprostit",
          "će",
          "mu",
          "Allah",
          "njegove",
          "grijehe."
        ],
        "clozeWords": [
          "izdržava",
          "brine",
          "kuće",
          "danju",
          "noću",
          "oprostit",
          "grijehe"
        ],
        "id": "radosti-vjecnog-zivota-s018",
        "clozeId": "radosti-vjecnog-zivota-d018"
      },
      {
        "title": "Nahraniti brata onim što voli",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "nahrani",
          "svoga",
          "brata",
          "muslimana",
          "s",
          "onim",
          "što",
          "on",
          "voli,",
          "Allah",
          "ga",
          "je",
          "zabranio",
          "Džehennemu."
        ],
        "clozeWords": [
          "nahrani",
          "voli",
          "zabranio",
          "Džehennemu"
        ],
        "id": "radosti-vjecnog-zivota-s019",
        "clozeId": "radosti-vjecnog-zivota-d019"
      },
      {
        "title": "Prihvatiti i uzdržavati siroče",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "prihvati",
          "siroče,",
          "koje",
          "je",
          "palo",
          "na",
          "teret",
          "njemu",
          "ili",
          "nekom",
          "drugom",
          "pa",
          "ga",
          "uzdržava",
          "dok",
          "ga",
          "Allah",
          "ne",
          "učini",
          "sposobnim,",
          "taj",
          "je",
          "zaslužio",
          "Džennet."
        ],
        "clozeWords": [
          "prihvati",
          "siroče",
          "teret",
          "uzdržava",
          "sposobnim",
          "zaslužio",
          "Džennet"
        ],
        "id": "radosti-vjecnog-zivota-s020",
        "clozeId": "radosti-vjecnog-zivota-d020"
      },
      {
        "title": "Samilost i prema vrapcu",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "je",
          "milostiv",
          "i",
          "ima",
          "samilosti,",
          "pa",
          "makar",
          "se",
          "to",
          "radilo",
          "o",
          "žrtvi",
          "vrapca,",
          "i",
          "njemu",
          "će",
          "se",
          "Allah",
          "smilovati",
          "na",
          "Sudnjem",
          "danu."
        ],
        "clozeWords": [
          "milostiv",
          "samilosti",
          "vrapca",
          "smilovati",
          "Sudnjem"
        ],
        "id": "radosti-vjecnog-zivota-s021",
        "clozeId": "radosti-vjecnog-zivota-d021"
      },
      {
        "title": "Srdžba i čuvanje jezika",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "odbije",
          "svoju",
          "srdžbu",
          "odbit",
          "će",
          "Allah",
          "od",
          "njega",
          "Svoju",
          "kaznu,",
          "a",
          "ko",
          "čuva",
          "jezik,",
          "pokrit",
          "će",
          "Allah",
          "njegovu",
          "sramotu."
        ],
        "clozeWords": [
          "srdžbu",
          "kaznu",
          "čuva",
          "jezik",
          "pokrit",
          "sramotu"
        ],
        "id": "radosti-vjecnog-zivota-s022",
        "clozeId": "radosti-vjecnog-zivota-d022"
      },
      {
        "title": "Poniznost i skromnost",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 78",
        "parts": [
          "Ko",
          "je",
          "ponizan",
          "i",
          "skroman",
          "radi",
          "Allaha",
          "uzdignut",
          "će",
          "ga",
          "Allah."
        ],
        "clozeWords": [
          "ponizan",
          "uzdignut"
        ],
        "id": "radosti-vjecnog-zivota-s023",
        "clozeId": "radosti-vjecnog-zivota-d023"
      },
      {
        "title": "Dobročinstvo roditeljima",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 79",
        "parts": [
          "Ko",
          "čini",
          "dobro",
          "svojim",
          "roditeljima",
          "blago",
          "njemu!",
          "Allah",
          "će",
          "mu",
          "dati",
          "duži",
          "život."
        ],
        "clozeWords": [
          "dobro",
          "roditeljima",
          "duži",
          "život"
        ],
        "id": "radosti-vjecnog-zivota-s024",
        "clozeId": "radosti-vjecnog-zivota-d024"
      },
      {
        "title": "Umor od halalnog rada",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 79",
        "parts": [
          "Ko",
          "zanoći",
          "umoran",
          "od",
          "dozvoljenog",
          "i",
          "halalnog",
          "traženja",
          "zarade,",
          "zanoćio",
          "je,",
          "a",
          "grijesi",
          "su",
          "mu",
          "oprošteni."
        ],
        "clozeWords": [
          "umoran",
          "dozvoljenog",
          "halalnog",
          "zarade",
          "grijesi",
          "oprošteni"
        ],
        "id": "radosti-vjecnog-zivota-s025",
        "clozeId": "radosti-vjecnog-zivota-d025"
      },
      {
        "title": "Ljubav i proživljenje",
        "kind": "Hadis",
        "source": "Pamti i primjenjuj · str. 79",
        "parts": [
          "Ko",
          "zavoli",
          "neke",
          "ljude",
          "Allah",
          "će",
          "ga",
          "na",
          "onom",
          "svijetu",
          "proživiti",
          "među",
          "njima."
        ],
        "clozeWords": [
          "zavoli",
          "ljude",
          "proživiti"
        ],
        "id": "radosti-vjecnog-zivota-s026",
        "clozeId": "radosti-vjecnog-zivota-d026"
      },
      {
        "title": "Zajedničko porijeklo i pobožnost",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "O",
          "ljudi,",
          "vi",
          "imate",
          "samo",
          "jednog",
          "Gospodara",
          "i",
          "jednog",
          "pretka.",
          "Svi",
          "ste",
          "vi",
          "od",
          "Adema,",
          "a",
          "Adem",
          "je",
          "od",
          "zemlje.",
          "Najbolji",
          "kod",
          "Allaha",
          "je",
          "onaj",
          "koji",
          "je",
          "najpobožniji."
        ],
        "id": "radosti-vjecnog-zivota-s027",
        "clozeId": "radosti-vjecnog-zivota-d027"
      },
      {
        "title": "Ljepota, plemenitost i lijepa ćud",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "Zaista",
          "je",
          "Allah",
          "Lijep",
          "i",
          "voli",
          "ljepotu,",
          "Plemenit",
          "i",
          "voli",
          "plemenitost,",
          "voli",
          "visokomoralne,",
          "a",
          "prezire",
          "niske",
          "ćudi.",
          "Najbolji",
          "vjernik",
          "je",
          "onaj",
          "koji",
          "je",
          "najljepše",
          "ćudi.",
          "Budi",
          "istrajan",
          "u",
          "ispravnosti",
          "i",
          "lijepe",
          "ćudi",
          "prema",
          "drugim",
          "ljudima."
        ],
        "id": "radosti-vjecnog-zivota-s028",
        "clozeId": "radosti-vjecnog-zivota-d028"
      },
      {
        "title": "Posjeta bolesniku",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "Posjetilac",
          "bolesniku",
          "ide",
          "u",
          "džennetsku",
          "bašču."
        ],
        "id": "radosti-vjecnog-zivota-s029",
        "clozeId": "radosti-vjecnog-zivota-d029"
      },
      {
        "title": "Olakšavanje briga i Allahova pomoć",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "Onome",
          "ko",
          "vjerniku",
          "olakša",
          "kakvu",
          "ovodunjalučku",
          "brigu,",
          "Allah",
          "će",
          "otkloniti",
          "jednu",
          "od",
          "briga",
          "na",
          "Sudnjem",
          "danu.",
          "Onome",
          "ko",
          "siromahu",
          "olakša",
          "stanje,",
          "Allah",
          "će",
          "olakšati",
          "i",
          "na",
          "ovom",
          "i",
          "na",
          "drugom",
          "svijetu.",
          "Onome",
          "ko",
          "pokrije",
          "sramotu",
          "jednog",
          "muslimana,",
          "Allah",
          "će",
          "pokriti",
          "njegove",
          "sramote",
          "na",
          "oba",
          "svijeta.",
          "Allah",
          "će",
          "pomagati",
          "čovjeku",
          "sve",
          "dok",
          "taj",
          "čovjek",
          "pomaže",
          "svome",
          "bratu."
        ],
        "clozeWords": [
          "vjerniku",
          "ovodunjalučku",
          "brigu",
          "otkloniti",
          "briga",
          "Sudnjem",
          "siromahu",
          "stanje",
          "olakšati",
          "pokrije",
          "sramotu",
          "pokriti",
          "sramote",
          "pomagati",
          "pomaže"
        ],
        "id": "radosti-vjecnog-zivota-s030",
        "clozeId": "radosti-vjecnog-zivota-d030"
      },
      {
        "title": "Stjecanje nauke i istina",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "Ko",
          "krene",
          "putem",
          "stjecanja",
          "nauke,",
          "Allah",
          "će",
          "mu",
          "zbog",
          "toga",
          "olakšati",
          "put",
          "do",
          "Dženneta.",
          "Dužnost",
          "vam",
          "je",
          "da",
          "govorite",
          "istinu,",
          "pa",
          "zaista",
          "je",
          "ona",
          "sa",
          "pobožnošću,",
          "a",
          "oba",
          "ta",
          "svojstva",
          "vode",
          "u",
          "Džennet."
        ],
        "id": "radosti-vjecnog-zivota-s031",
        "clozeId": "radosti-vjecnog-zivota-d031"
      },
      {
        "title": "Nahraniti gladnog i napojiti žednog",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76",
        "parts": [
          "Muslimana",
          "koji",
          "nahrani",
          "gladna",
          "muslimana,",
          "Allah",
          "će",
          "na",
          "Sudnjem",
          "danu",
          "nahraniti",
          "džennetskim",
          "plodovima.",
          "Muslimana",
          "koji",
          "napoji",
          "žedna",
          "muslimana,",
          "Allah",
          "će",
          "na",
          "Sudnjem",
          "danu",
          "napojiti",
          "zapečaćenim",
          "džennetskim",
          "napitkom."
        ],
        "id": "radosti-vjecnog-zivota-s032",
        "clozeId": "radosti-vjecnog-zivota-d032"
      },
      {
        "title": "Dug život s lijepim djelima i uvećana nagrada",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 76–77",
        "parts": [
          "Što",
          "god",
          "je",
          "duži",
          "život",
          "muslimana,",
          "to",
          "je",
          "za",
          "njega",
          "bolje.",
          "Najbolji",
          "od",
          "vas",
          "je",
          "onaj",
          "koji",
          "najduže",
          "živi,",
          "a",
          "čija",
          "su",
          "djela",
          "najljepša.",
          "Nagrada",
          "za",
          "svako",
          "dobro",
          "djelo",
          "je",
          "od",
          "deset",
          "do",
          "sedam",
          "stotina",
          "puta",
          "veća",
          "od",
          "učinjenog",
          "djela."
        ],
        "id": "radosti-vjecnog-zivota-s033",
        "clozeId": "radosti-vjecnog-zivota-d033"
      },
      {
        "title": "Pet prilika prije nego prođu",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 77",
        "parts": [
          "Iskoristi",
          "mladost",
          "prije",
          "starosti,",
          "zdravlje",
          "prije",
          "bolesti,",
          "bogatstvo",
          "prije",
          "siromaštva,",
          "slobodno",
          "vrijeme",
          "prije",
          "zauzetosti",
          "i",
          "život",
          "prije",
          "smrti."
        ],
        "id": "radosti-vjecnog-zivota-s034",
        "clozeId": "radosti-vjecnog-zivota-d034"
      },
      {
        "title": "Dobra djela, sadaka i prenošenje nauke",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 77",
        "parts": [
          "Činjenje",
          "dobrih",
          "djela",
          "čuva",
          "čovjeka",
          "od",
          "zlih",
          "stvari,",
          "a",
          "sadaka",
          "sprečava",
          "ružnu",
          "i",
          "zlu",
          "smrt.",
          "Najbolja",
          "sadaka",
          "je",
          "da",
          "čovjek",
          "musliman",
          "nauči",
          "neku",
          "nauku",
          "a",
          "zatim",
          "je",
          "prenese",
          "na",
          "svoga",
          "brata",
          "muslimana."
        ],
        "id": "radosti-vjecnog-zivota-s035",
        "clozeId": "radosti-vjecnog-zivota-d035"
      },
      {
        "title": "Darežljivost i čuvanje od škrtosti",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 77",
        "parts": [
          "Darežljivost",
          "je",
          "jedno",
          "od",
          "stabala",
          "Dženneta,",
          "čije",
          "grane",
          "su",
          "spuštene",
          "na",
          "Zemlju,",
          "pa",
          "ko",
          "uzme",
          "jednu",
          "granu",
          "od",
          "njih,",
          "ta",
          "će",
          "ga",
          "grana",
          "odvesti",
          "u",
          "Džennet.",
          "Sačuvat",
          "će",
          "se",
          "škrtosti",
          "onaj",
          "ko",
          "bude",
          "davao",
          "zekat,",
          "počastio",
          "gosta",
          "i",
          "drugom",
          "pomogao",
          "u",
          "nevolji."
        ],
        "id": "radosti-vjecnog-zivota-s036",
        "clozeId": "radosti-vjecnog-zivota-d036"
      },
      {
        "title": "Pomoć tužnom i ljudima u nuždi",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 77",
        "parts": [
          "Allah",
          "zaista",
          "voli",
          "da",
          "se",
          "pomogne",
          "tužan",
          "i",
          "razočaran",
          "čovjek.",
          "Uzvišeni",
          "Allah",
          "ima",
          "stvorenja",
          "koje",
          "je",
          "naročito",
          "odredio",
          "za",
          "potrebe",
          "ljudi.",
          "Ljudi",
          "traže",
          "od",
          "njih",
          "pomoć",
          "u",
          "svojim",
          "potrebama.",
          "Takvi",
          "(kojima",
          "se",
          "ljudi",
          "obraćaju",
          "u",
          "nuždi)",
          "su",
          "sigurni",
          "od",
          "Allahove",
          "kazne."
        ],
        "id": "radosti-vjecnog-zivota-s037",
        "clozeId": "radosti-vjecnog-zivota-d037"
      },
      {
        "title": "Selam, čistoća i majka",
        "kind": "Odlomak uvodnog govora iz udžbenika",
        "source": "str. 77",
        "parts": [
          "Širite",
          "selam",
          "među",
          "sobom,",
          "voljećete",
          "se.",
          "Redovno",
          "perite",
          "zube,",
          "pa",
          "zaista",
          "je",
          "to",
          "čistoća,",
          "a",
          "čistoća",
          "vodi",
          "vjerovanju,",
          "a",
          "vjerovanje",
          "će",
          "biti",
          "sa",
          "svojim",
          "pristalicama",
          "u",
          "Džennetu,",
          "a",
          "Džennet",
          "je",
          "pod",
          "majčinim",
          "nogama."
        ],
        "id": "radosti-vjecnog-zivota-s038",
        "clozeId": "radosti-vjecnog-zivota-d038"
      }
    ],
    "competencies": [],
    "focus": "40 pitanja: 7 iz uvodnog govora i 33 iz kasnijih rubrika. Naglasak je na ajetima, dovi i njenom uslišavanju, džennetskim blagodatima, primjeni hadisa i rubrici „Saznajmo o drugima”, koja ima 7 pitanja.",
    "notes": [
      [
        "Uvodni govor · str. 76–77",
        "Pobožnost i lijepa ćud određuju vrijednost vjernika. Pomoć, posjeta bolesniku, olakšavanje nevolje, čuvanje tuđe sramote, nauka i istina povezani su s nagradom. Gladnoga i žednoga treba nahraniti i napojiti. Dug život vrijedi uz lijepa djela; nagrada za dobro djelo uvećava se od deset do sedam stotina puta."
      ],
      [
        "Iskoristi prilike · str. 77",
        "Iskoristi mladost, zdravlje, bogatstvo, slobodno vrijeme i život prije njihovog prestanka. Prenosi znanje, budi darežljiv, daji zekat, počasti gosta i pomogni u nevolji. Govor ističe i pomoć tužnima, širenje selama, čistoću i odnos prema majci."
      ],
      [
        "Dova i trud · str. 77",
        "Dova ne treba tražiti grijeh ni prekid rodbinskih veza. Allah može dati traženo na ovom svijetu, odgoditi dovu za budući svijet ili otkloniti srazmjernu nesreću. Alu Imran, 195 obećava da trud muškarca ni žene neće biti poništen, spominje oprost i bašče kroz koje teku rijeke."
      ],
      [
        "Radosti Dženneta · str. 77–78",
        "Džennetski život opisan je vedrinom, čistim pićem, sigurnošću, gledanjem lica Vladara Plemenitog i odsustvom tegobe. Mladost ne prolazi, odjeća se ne haba i nema nestašice. Zloba je uklonjena, a srca složna. Es-Sadžda, 17 govori o skrivenim radostima. En-Nahl, 97 povezuje vjerovanje i dobro s lijepim životom i boljom nagradom."
      ],
      [
        "Dvije dove · str. 78",
        "En-Neml, 19: zahvalnost za blagodati nama i roditeljima, djela na Allahovo zadovoljstvo i ulazak među dobre robove Njegovom milošću. Eš-Šu’ara’, 83–85: znanje, pripadnost dobrima, lijep spomen kod budućih generacija i džennetske blagodati."
      ],
      [
        "Lijepo je znati i ovo · str. 78",
        "Kazivanje o Musau znak zadovoljstva povezuje s olakšanim putem pokornosti i omraženim grijehom. Sadaka briše loše djelo kao voda vatru; umra iskupljuje grijehe između dvije umre, primljen hadž vodi Džennetu, a spominjanje Allaha istaknuto je kao put dobra."
      ],
      [
        "Pamti i primjenjuj · str. 78–79",
        "Zahvaljuj ljudima, ne zastrašuj, pomozi slijepoj osobi, brini za ukućane, nahrani brata i uzdržavaj siroče. Budi milostiv i prema životinjama, obuzdaj srdžbu, čuvaj jezik i budi skroman radi Allaha. Čini dobro roditeljima, traži halalnu zaradu i pazi koga voliš i čijim osobinama težiš."
      ],
      [
        "Saznajmo o drugima · str. 79",
        "Udžbenik kršćanski raj opisuje kao blaženstvo poslije smrti, naziva ga i Kraljevstvom Božijim te povezuje s Edenskim vrtom i suprotnošću paklu. U prikazu židovstva naglašava Božije zapovijedi, povezuje razvoj ideja zagrobnog života s grčko-rimskim razdobljem i Gan Eden opisuje kao dobro mjesto očekivanja suđenja za umrle. Ovi sažeci slijede prikaz udžbenika."
      ],
      [
        "Primijeni i istraži · str. 79",
        "Izaberi ajet ili hadis za učenje, napiši rad o pripremi za susret s Allahom, napravi fotopriču o džennetskim ljepotama ili zabilježi kur’anska kazivanja i hadise o Džennetu."
      ]
    ],
    "tables": [
      {
        "title": "Tri odgovora na dovu · str. 77",
        "headers": [
          "Mogućnost",
          "Poruka hadisa"
        ],
        "rows": [
          [
            "Ovaj svijet",
            "Allah daje ono što je čovjek tražio."
          ],
          [
            "Budući svijet",
            "Dova se odgađa za budući svijet."
          ],
          [
            "Otklanjanje nesreće",
            "Otklanja se nesreća srazmjerna onome što je moljeno."
          ]
        ]
      },
      {
        "title": "Razlikuj dove · str. 78",
        "headers": [
          "Izvor",
          "Sadržaj molbe"
        ],
        "rows": [
          [
            "En-Neml, 19",
            "Zahvalnost, roditelji, dobra djela, Allahovo zadovoljstvo i milost, dobri robovi."
          ],
          [
            "Eš-Šu’ara’, 83–85",
            "Znanje, dobri ljudi, lijep spomen i džennetske blagodati."
          ]
        ]
      }
    ],
    "note": "Ajeti, dove, hadisi, odgovor iz kazivanja o Musau i odlomci uvodnog govora označeni su prema načinu na koji ih donosi udžbenik. Uvodni govor je podijeljen u manje cjeline; nije označen kao jedan cjelovit hadis. Obje dove dostupne su po dijelovima i u cijelosti. Na stranicama 76–79 nema zasebnog pojmovnika; značenja Kraljevstva Božijeg i Gan Edena obuhvaćena su pitanjima o drugim religijama. Zamjenice koje se odnose na Allaha prikazane su velikim slovom."
  }
];
const clozeSpecs=[[[2,6,7,9,20,24,28,32,33,37],[0,1,3,4],[0,7,13,14],[4,7,8,15,16],[0,5,9,12,17]],[[5,7,14,15,18,23],[1,8],[0,3],[0,3,7,17,21,26],[0,5,6,15],[3,5,8,11,17],[0,3,7,17,21,26,27,33,42,48,51,55,57,60]],[[2,7,11,15,17,23,27,32,33],[0,9],[1,5,7,9,13,20,24,29],[2,9,14,15,20,21,25,29],[0,1,5,11,17,24,25],[0,7,10,12,17,20,22,31,37,41,42],[0,3,4,12,13,16,28,30],[2,5,12,14],[0,5,14,16,20,22],[3,8,16,32,33,34,35,40,41,44,45],[11,15,18,24,25,29,48,49,55]],[[3,10,11,14,16],[0,5],[2,8,9,16,22,23],[0,10,11,13],[1,4,6,11,16,25,27],[0,2,4,6,14,18,23,29],[0,5,7,12,14,20],[2,4,6,14,18,20,23,27,29,35,37,44,50],[5,10,14,18,23,28,32,37,39,41,43,46],[4,6,7,12,17,20,24,26,35],[10,14,18,23,28,32,37,41,43,53,55,61,69,75,84],[6,8],[6,8],[6,8],[5,7]],[[2,9],[2,4,6,10,13,14,22,25,30,36,42,47,52,56],[3,8,11,12,14],[4,5],[3,4,7,8,13,23],[0,4,12,14,17,24],[0,4,13,14,19],[4,5,9,12],[0,1,3,8,18,20,25,29],[5,6],[5,6,7,12],[6,8],[6,8],[6,8],[6,7],[6,8],[6,8],[6,8]],[[3,5,7,10,13,17,19,29],[5,7,11,13,19],[5,7],[2,5,7,11,20,23],[2,4,9,13],[3,6,11,14],[4,6,9,13],[0,3,6,14],[0,3,7,15,20,23,27],[0,4,9,12,16,21]],[[0,11,15,16,23,29,30,35,36],[4,5,7,14,15],[2,4],[2,5,8,12,14],[6,11]],[[3,4],[2,4],[1,10],[7,9],[7,11],[1,5,7,8,16,18,21],[0,3,6,14,16,21,25,28],[3,11,13,15,19,23,25,28,32,35],[1,3,12,22,31,32,35],[3,6,10,11,14,20],[0,4,9,15,20,22,26],[3,12,22,35,39,47,50,56,60,64,69,75,80,82,86]],[[2,6,7,12,17],[4,8],[0,3,6,7],[1,2,6,11,16,19,22,23,33],[3,15,18,21,28,29,30,33,34],[2,5,10,12,14,19],[1,3,4,9,13,21,23],[0,8,11,12,17],[4,8,12,15,19],[0,2,6,10,14,18,22,26,32],[5,10,13,15,18,23,26,30,33]],[[1,2,5,15,16,17,18],[6,8,13,15,17,22],[2,3,7,8,13,15],[2,5,8,9,13,18,20],[2,6],[2,15,34,39,41,46,48,65,70,71,76,99,103,107,112],[0,7],[5,10],[0,2,3,13,16],[1,5],[6,7,11,12,15,16,26]],[[1,5,11,15],[1,5,7,13,16,18],[1,6,8],[1,3,6],[1,5,6,14],[1,4,6],[1,6,8,15,19,25],[1,5,6],[1,5],[3,6,8,15,20],[0,5,9,14,15,19,22],[3,6,11,16,17,22,24],[3,6,10,14,18],[6,10,14,18,23],[4,7,11,16]],[[7,10],[5,6,11,12,18],[4,12,17,24,25,32,34,37,38],[3,10,12,16],[5,6,12,18,26,34,39,46,47,54,56,59,60,73,77],[0,4,10,12],[3,6,10,15,19,21,23,24,29,31,32,33,37,38,41],[3,4,7,11,15,16,17],[6,9],[0,8],[7,9,13,16,17,23,27,33,34,39,44,47,48,56]],[[2,3,12,13,14,24],[2,5,7,16,17],[2,3,7,10,13,16,23,33,34,39,42,49,54,55],[0,7,13,16,18,22,25,31,39,43,45,53,59,66,68],[0,3,6,10,17,24,26,30],[3,10,13,31,34,54,64,69,81,99,101,123,132,138,149],[0,3,7,15,20,24,31,34,38,41,46,48,59,61,65],[2,3,6,10,11,14,15,19,35,43,46,48],[0,2,3,5,11,18,21,23,34,38,42,43,53,58,59],[2,10,14,18,25,27,32,39,42,44,45,49],[7,31,48,61,65,85,101,114,118,126,153,201,214,220,224],[1,3,6,14,17,19,26,28,34,36,43],[6,7,9,11,19,28,33,43,47,59,69,74,76,81,85],[0,2,6,8,12,16,23,28,32],[0,2,6,8,12,15,23,28,32],[2,7,10,14,17],[0,7,11,15,19,24],[2,9],[2,7,11,16,19],[0,3],[3,5,8,12,18,20],[3,12,17],[2,7,9,14,17],[0,2,7,11,15],[2,6,9,11,16,20],[2,7,12,18,20,21],[2,9,10,14,17,19,24,28,33,40,42,49,58,67,78]],[[2,4],[5,10,12,18,20],[1,5,7,10],[8,9,10,12,13],[0,1,3,5,7,9,10,12,15,16,17],[2,6,7,9,14],[2,8,9,13,14,19,21,29,35,39,45],[6,7,9],[2,8,9,13,14,19,21,29,35,39,45,48,64,65],[11,12,16,17,18],[3,4,6],[2,8,10,15,20],[2,4,8,9],[0,8,12,18,21,26,31,33,36],[0,5,15,17],[3,8,11,16],[0,4,6,12,18,19,28],[1,4,7],[1,3,8,13,18],[3,9],[0,4,7],[0,1,2,5,6,9,10,12],[1,3,4,6,8,9,12,14],[1,3,5,6,9,10,12,14],[1,4,6,7,12,16],[1,5,7,9,10,11,13,15],[2,3,5,6,34,36,63,65,68,71,98,100,129,133,138]],[[3,5,7,14],[3,9,12,16,22,26],[1,12,16,17,21,27,29,44,45,50],[4,6,9,12],[2,7,13],[3,8,10,17,18,25],[4,12,16,19,21],[1,2,9],[4,6,11,13,16,18],[9,11,12,15,21,25,29],[0,2],[1,6,8,9,15,16,18],[4,6,13,18,19,21,24,26,31,36],[2,4,10,14,19,22,24],[1,6,12,17,19,23,25,29,34,40,41],[4,13,18,21,26,31,40,42,48,62,71,88,90,99,105],[0,5,8,11,14,20,23,28,33],[0,2,5,11,18,23,27,30],[0,4,10,12,15,17,20,27],[5,7,11,15,20,21,25,30],[0,2,3,9,13,17,24,28],[11,29,36,45,57,70,72,87,102,112,117,118,127,137,156]],[[5,8,14,18,19,22,24],[4,6],[3,4],[0,3],[3,4,5,9,14,17,22],[2,4,7,12,18,23,28,30,35],[1,6,10,13,14,22,26,31],[2,4,7,12,18,23,30,38,43,47,50,59,63,68,69],[0,3],[4,7,8,10,13],[2,6,12,15],[3,4,11,16,23,29,32,36],[2,5,7,8,15,19,21],[5,7,9]],[[2,4,5,11,12,13],[5,7,10,11,12,13],[3,6,7,8,14,16,22,28,30,31,39,45,47],[3,5,10,12,14,17,19],[5,9,10,14,18,21],[5,6,8,12,21,25,26,30,34,37],[2,8,10,18,21,30,37,42,44],[4,7,11,13,16,19,23,28],[3,8,12],[2,8,10,18,21,30,37,44,52,56,58,64,81,86,90],[3,6],[1,5,8,10,14,15,18,20,21,22,25],[2,5,7,11,15,19,22,25],[5,8,10,12,16,17,23,26,35,38],[2,5,7,11,15,19,22,25,31,34,36,38,43,49,61],[1,3,8,11,18,20],[1,2,6,11,13,17,24],[3,6,11,20,23,27]],[[5,8,11,13],[4,8,9,11,15],[3,4,11,19,21],[0,3,7,15,17,22],[6,7,8,10,17,27,30,36,39,45],[3,10],[6,9],[1,9,14,17,23,24,30,31,35,37,41,44],[2,4,9,16,21,23],[5,13,18,22,23,29],[4,6,9,14,15,18,21],[2,5,8,9],[0,4,11,13,15,17],[4,7,11,14,16,24,28,31,35,38,41,44],[4,7,9,10,14,20,22],[2,6,14,19,23,25,29,31,33,37,39],[5,10,16,17,20,22,25],[3,5,6,8,9,11,13,15],[5,9],[6,13,17,19,21,22,23,26,27,35],[6,9,11,13,15,21,25,39,45,47,48,49,52,53,61],[11,14,16,18,19,23,24],[2,8,9,10,13,19],[2,6,10,18,21,25,28,32,35,37],[2,8,9,13,16,19,23,27,31,39,49,53,56,58]],[[3,4],[2,4,7,9,13,15,18,21],[2,5,10,13],[3,7,12,15,18,23,25],[3,5,6,10,15],[2,3,4,10,14,17],[11,16,18,22,28,29,34,37,43],[9,26,29,32,37,40,45,49,54,57,60,74,124,136,145],[2,8],[0,8],[7,10,12],[3,8,9,15,16,24,26,32,35,37],[1,3,5,9,12],[0,3,7,10,14],[3,4,6,10],[1,5,8,9,10],[1,3,5,9,11],[1,9,15,25,35,37,41,47,51,54,55,59,63,67,69]],[[4,11,13,14,15,24,31,34,39,41,42,46,47,48,54],[1,4,7,9,11,20,21,23,29,30,34,36,48],[7,12,13,14],[3,5,7,9,15,16,17,22,23,28],[2,6,8,12,15],[2,4,6,9,11,15],[2,6,8,15,19,21,23,26,28,32],[4,6,12],[5,6,10,21,22,23],[4,6,12,18,19,23,34,35,36],[3,5,7,9,11,13,15,17,26],[0,8],[3,5,10,11,14,16],[3,6,11],[3,7],[1,5,10,12],[2,4],[1,3,9,12,14,15,20],[1,9,13,14],[1,2,7,14,20,23,24],[2,5,13,19,21],[3,10,13,14,15,19],[2,7],[2,4,11,12],[2,4,6,8,12,15],[1,3,10],[1,6,9,14,20,22,27],[0,7,10,12,17,23,26,28,34],[0,4],[2,5,6,9,12,14,18,20,23,33,34,39,41,47,53],[3,10,13,18,21,25,29,32],[2,10,12,15,23,24,26],[4,5,11,17,23,24,28,31,34,38],[0,4,9,13,15],[0,4,10,14,15,20,27,31],[0,4,5,9,16,23,26,29,35,39,41],[1,5,8,10,13,16,17,28,33,39],[0,4,10,17,19,24,26,31]]];
const clozeExtras=[[["Allah","djela.","djelo,"],["vjeruje,","hoće"],["Allah","dao"],["Allaha","oslanjaju"],["obaspi","podari"]],[["zna,","volite"],["vrijeme","Iskoristimo"],["doli","dova."],["svijet","popravi"],["smrt","daj"],["spas","Daj"],["svijet","život","smrt","daj"]],[["učini,","bit","put"],[],["molitve","molitvu,"],["sigurno,","doista,"],["ostati","teći,"],["prestati","veličine,","rekao:"],["Allahu","Allah"],["kasnije,","Allahu"],["očisti","podari"],["približim","aršin","jedan"],["okrenuli","Davude,","onima"]],[["vašeg","vjeri"],["Bilale,","namaz,"],["klanja","proveo"],["džamije","mraku"],["nemaju","Hvala"],["Neškuruke","kullehū."],["‘azābeke.","ijjāke"],["Allāhumme","‘azābeke.","kullehū.","nahfidu."],["obraćamo,","hvalimo","tražimo","dobrom,"],["Nadamo","sedždu","Tvojoj"],["griješi","hvalimo","milosti,","tražimo","dobrom,"],["usallije","lillāhi"],["usallije","lillāhi"],["usallije","lillāhi"],["usallije","lillāhi"]],[["zacijelo,","više"],["misvak,","završi","Allah","džume."],["meleki","oprost."],["Zar","budem"],["kratko","dadne."],["Poslanik","rekata"],["Arefata,","prošlu"],["Noći","uoči"],["sprečava","običaj"],["Nafile","obavljamo"],["ekber,","Allāhu"],["usallije","lillāhi"],["usallije","lillāhi"],["usallije","lillāhi"],["edāen","ekber!"],["usallije","lillāhi"],["usallije","lillāhi"],["usallije","lillāhi"]],[["kaznu","rade,"],["islam","vjeru"],["Riječi","vrhunac"],["knjige","Knjigu,"],[],["toga","vam"],["Allah","Ummet"],["rahmeten","ledunke"],["srcima","daruj"],["može","noći"]],[["zabranjeno","isto","biste"],["možete.","vam"],["fadlike","agnini"],["Allahu","drugog"],["Allahu","djelo"]],[["Allaha","ime"],["Allahu,","Hvala"],["Kur’an","mučiš,"],["Kur’anu","vjernicima..."],["(dušu)","način"],["djelo,","dobro"],["Allah","gozba,"],["Allah","imati","kakve"],[],["čvrsto","nečemu"],["stalnim","jezici"],["stalnim","zabludi","Allah","govor","jasni"]],[["Kur’an"],["pokorava"],["htio","dio"],["njegovoj","hadiske","nadahne"],["argumentirano,","Sahih","svim"],["prašta","volite,"],["Možda","prenese"],["Njegovog","budete"],["Dinarom","brojne"],["ve-dž’al","‘atini","nuren,"],["Allahu","podari","daruj"]],[["lijepo","lijep"],["goleme,","patnje"],["lijepo","lijep"],["lijepo","lijep"],["‘alejhi","Sallallahu"],["Muhammed.","‘alejhi","goleme,","lijepo","patnje"],["koga","onim"],["Allah","jedan"],["salavat","vaše"],["Pokornost"],["svjetova","njedrim’"]],[["uzmimo","molio"],["naroda","uzmimo"],["Allahu,","uzmimo"],["Allahu","narodu."],["uzmimo","dubokoj"],["Allaha,","uzmimo"],["pomogla","postane"],["Allaha,","uzmimo"],["uzmimo"],["najljepši","Shvatimo"],["poslanik.","Allahov"],["izvršio","pozivao"],["povezujemo","Merjemu"],["Ibrahim","Ejjub"],["Ismailu","nazivom"]],[["sagledati","Problem"],["Pametnom","dužnost"],["zanemariti","posvećuje","uživajući"],["Pogledaj","onog"],["zanemariti","posvećuje","uživajući","Pametnom","Pogledaj"],["preživjeti","može"],["otkrivanju","različitih","rješavanju","donošenju","traganju"],["pravedni","Božijim"],["Pomozite","učinjena"],["zaista","tome,"],["poslaniče,","ashabima:","Poslanik,","prilikom"]],[["Sulejman","svašta"],["uistinu,","imati!"],["vijest!","ptica,","svega","vidim"],["klanjaju,","lijepim","Allahu –","Zemlji","Allah"],["istinu","malo"],["Gospodar","iznosite.","klanjaju,","pogledaj","postupke"],["donijeti","jedan","imao","okom","reče:"],["nezahvalan","zahvalan","moga,","pred"],["Allaha","izgled","narodu","omeli","dato"],["„Gospodaru","dvorana","pomisli","staklom"],["„Promijenite","nezahvalan","postavljen,","Sulejmanom","Gospodara"],["doline,","izgazi","vojska,"],["blagodati","„Gospodaru","Sulejmanu","riječima","Sulejman"],["Svojom,","Tvojoj","budem"],["Svojom,","Tvojoj","budem"],["Gospodaru","budem"],["nećeš","tada"],["zacijelo,","više"],["zaista,","Allah"],["Gospodaru","Allahu"],["grijesi,","makar"],["nekome","Svojih"],["sudim.","Boga"],["Zagazi","danas"],["zlato","Dođi"],["ovdje.","trenu,"],["okretala","ostavila,","haljine","ljubavi","Podigni"]],[["puta","jednom"],["Grijeh","želio"],["grijeha","njegovo"],["kažem","Allahu"],["vjernica.","imetka","udatih"],["hoće","kome"],["oslobodi","grijeha","njegovo"],["njihova."],["oslobodi","riječima:","spomenuo","Uzvišeni"],["ubacio","Uzvišeni"],["Čovjek","čini."],["odakle","Allah,"],["čine."],["musliman","grijehe","smatra"],["vrijednost","imaju"],["zadesi,","Allah,"],["ružnim","svijet"],["nasilnika.","strada"],["Bože","našu"],["grijeha,","gledaj"],["grijeha","traženje"],["Allah,","ilahe"],["illallah,","Allah,"],["Allah,","ilahe"],["illallah,","Allah,"],["illallah,","Allah,"],["Gospodaru,","Milostivi","illallah,","pogledam,","prolazno"]],[["čovjek,","grješnika"],["Allaha","Allah,"],["pokajanje","govore:","zaista"],["Allahu","biste"],["Allah","mnogo"],["narode","imate..."],["čine,","njihova"],["Allahovim","imenom"],["vjernici,","Allahu"],["Allahovu","doista,"],[],["Osobine","priča,"],["dao.","zla","djela."],["Priznajem","pred"],["grijehe","dragi","uzdam"],["oprostiti","Priznajem","griješio.","Nastojim","grijehe"],["Allah","brate","džaba"],["braća","Časni"],["ahlak,","brate"],["čujemo","drugom"],["brate","dragi"],["šejtanski","Slijedimo","Dunjaluk","islamski","Poslušaj"]],[["podario","Allahu,"],["Allaha,","neću"],["hoćeš!"],["dio"],["tobom","Gospodaru"],["njegova,","zakloni,","prati,"],["odvodi!","uspjet"],["shvatljivim","vidljivim","njegova,","zakloni,","ravnom"],["vjerniku"],["bdiju","kod"],["djela,","nagovara"],["obećanja","nikakve"],["zaista","sebe,"],["tražim","Gospodaru"]],[["problemi","izabrao"],["lijepo"],["osjetit","ostalog,","Allah","nakon"],["Allaha","Allah"],["Allahu,","daj"],["Allahu,","kaže:","Neka"],["Allahovim","njihovog","Allaha..."],["njihova","ljudi"],["Allahovi","imati"],["strahovati","Allahovim","ispunjena","Allahovi","njihovog"],["gubite","Allahovu"],["idite","njegova,","Allahovu"],["stalnom","životne"],["podnosit","čovjek","daviti"],["podnosit","prepusti","stalnom","životne","Čovjek"],["ljubav","vijeka"],["čovjeka","znači"],["Čovjek","strane,"]],[["Ovi","drugima"],["posebno.","Pokušavam"],["pedlja","tvojoj"],["Pogledaj","nikako"],["Gospodar","zatražio","protiv"],["odgovarali:","Jesi,"],["dunjaluku","putnik"],["svijetu","svijet,","Allah","čine."],["svojim","imaš"],["nagradom","sigurno"],["dao"],["haseneten","Rabbena"],["podaj","onom"],["imate","ljudi,","stoga","svako"],["zadovoljni","minimumom"],["ahiret","budite","djeca."],["svijetu","ovome"],["sinko"],["sinko","odgađaj"],["suprotnom","Allaha.","zaista"],["suprotnom","dunjaluk","postupiš,","odgađaj","Allaha."],["kojom","volim"],["prošao","drugo"],["jahalice","jahalicu;","budi"],["jahalice","jahalicu;","drugo","drugu"]],[["Allaha,","ime"],["razastre,","stvara"],["najljepše","pripremiti;"],["najljepše","njegovo"],["jedino","dužni"],["glavu","ući"],["Gospodara","očekujući","Allaha"],["Milostivog,","pripremiti;","Samilosnog!","Svevišnjeg","udjeljivao,"],["ipak","Muhammede,"],["koga","njim"],["radi","zaista"],["ipak","koga","njim"],["čini","selamimo."],["selamimo.","ležimo,"],["selamimo.","srca"],["našem","učimo,"],["govorio,","selamio."],["selam-miraz","govorio,","oslabio,","otvorio.","počesmo,"]],[["moleći","Allah","jedno","ovome","dati"],["Nijednom","njihovih","nagrada","sigurno"],["čekaju.","kakve"],["nagradom","doista,","čini"],["Gospodaru","Tvojoj,"],["Svojom,","dobra"],["Gospodaru","Svojom,","Tvojoj,"],["podari","Gospodaru"],["jednim","učini"],["Gospodaru","jednim","podari"],["čovjek","kojim","kome"],["briše","djelo"],["nema","Umra"],["Allaha","vlažni"],["zahvaljuje"],["nipošto","Allaha"],["zaslužio","čovjeka"],["Allah","jedne"],["onim","muslimana"],["drugom","Allah"],["radilo","Allah"],["odbije","Allah"],["skroman","Allaha"],["Allah","blago"],["traženja","zanoćio"],["Allah","svijetu"],["jednog","zemlje."],["ljepotu,","prezire","vjernik"],["bolesniku","bašču."],["muslimana,","čovjeku","svijeta.","svijetu.","čovjek"],["Dužnost","istinu,"],["džennetskim","Muslimana"],["bolje.","djela","dobro"],["bogatstvo","slobodno"],["čuva","neku"],["Džennet.","davao","gosta"],["potrebe","sigurni","čovjek."],["nogama.","perite"]]];

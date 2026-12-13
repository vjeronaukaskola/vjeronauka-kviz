> **Cloudflare 2.1.1 aktivna od 13.12.2026.** [Nastavnička prijava](https://vjeronauka-kviz.vjeronaukaosmuhsinrizvic.workers.dev/nastavnik/prijava) je odvojena od učeničke. Svih 70 učeničkih šifri i postojeći napredak sačuvani su i provjereni prema kopiji baze. Vidi [izvještaj i upute](docs/RELEASE-2.1.1.md). Ne pokretati ponovni uvoz naloga. GitHub Pages ostaje bez nastavničkog panela.

# Vjeronauka – kviz 2.1

### Cloudflare: predaja i ocjenjivanje zadataka

„Zadaci nastavnika” nalaze se na početku učeničke stranice. Učenik otvori dodijeljeni zadatak, radi lekciju i klikne **Predaj zadatak**. Predaje se snimka trenutnih odgovora te lekcije, uključujući ranije sačuvani rad; ovo nije zaseban nadzirani ispit. Server računa bodove, a nastavnik u **Predani zadaci → Pregledaj rad** upisuje ocjenu 1–5 i komentar ili vraća rad na doradu. Učenik vidi rezultat i komentar nakon osvježavanja. Ranije predaje ostaju sačuvane; daljnje vježbanje ne mijenja predani rad. Vidi [upute i tehničke provjere](docs/PREDAJA-ZADATAKA.md).

## Cloudflare · prijava za 70 učenika

Nakon nastavnikove potvrde da je u D1 bazu uvezeno 70 naloga, konfiguracija aktivira `server/auth-worker.mjs` i `assets.run_worker_first: true`. GitHub objava automatski pokreće Cloudflare deployment. Zaštićeni ulaz je https://vjeronauka-kviz.vjeronaukaosmuhsinrizvic.workers.dev/ . Prije dijeljenja učenicima provjeriti stvarnu prijavu, odjavu i izolaciju dva naloga.

Nalozi su `ucenik01`–`ucenik70`, bez javne registracije, imena učenika, e-mailova ili pohrane IP adresa. `scripts/provision-students.mjs` jednokratno generira nasumične lozinke sa 128 bita entropije, zasebne soli i PBKDF2-SHA256 otiske (100.000 iteracija). Privatni CSV i SQL ostaju izvan repozitorija u `../output/privatni-nalozi`; ne objavljivati ih. Generator odbija prepisati postojeće datoteke, a SQL koristi `INSERT OR IGNORE`.

Sesija koristi Secure/HttpOnly/SameSite=Strict cookie i nasumični token čiji se samo SHA-256 otisak pohranjuje, traje 8 sati i dopušta jednu aktivnu sesiju po nalogu. Nova prijava opoziva staru; odjava opoziva token na serveru. POST/PUT zahtijeva isti Origin i poseban zaglavni ključ. Ograničenja prijava: 5 pokušaja u 15 minuta po nalogu i 100 u minuti globalno. Lozinke se ne zapisuju u logove.

Od 12.12.2026. Cloudflare čuva napredak u D1 uz identifikator prijavljenog naloga i automatski ga učitava na drugom uređaju. Lokalna kopija ostaje kao zaštita pri prekidu veze. Raniji anonimni napredak se ne briše niti automatski pripisuje učeniku. Cloudflare prijava zahtijeva internet i povlači stari service-worker keš na toj domeni.

**Ograničenje vrijedi za Cloudflare link.** Postojeći GitHub Pages i javni izvorni kod ostaju dostupni; GitHub Pages zadržava offline rad i ranije lokalne profile. Zatvaranje javne kopije zasebna je odluka nastavnika. Već preuzeti sadržaj nije moguće opozvati. Opisi starih faza ispod odnose se na GitHub Pages aplikaciju.

`npx wrangler deploy` pokreće `node scripts/build-cloudflare.cjs`, koji u `.cloudflare-public` kopira samo `index.html`, `sw.js`, `css`, `data` i `js`. Server, testovi, generatori i snimci ekrana nisu javni statički resursi. D1 baza `vjeronauka-korisnici` vezana je kao `DB`. `/api/health` provjerava vezu bez otkrivanja korisničkih podataka. Zaštićeni resursi bez sesije vraćaju 401; početna stranica prikazuje prijavu.

Provjere: `node --test tests/*.test.js` i `npx playwright test`. Test prijave koristi privremeni HTTPS certifikat u memoriji, bez privatnih ključeva u repozitoriju. Browser test potvrđuje odjavu, HTTP-only cookie i zaseban napredak. Stvarni telefon i pametna tabla ostaju zasebna ručna provjera.

## Lekcija 34 · Ibadet u odabranim danima i noćima · str. 134–137

Završna lekcija ima **40 pitanja, 16 slaganja i 16 dopunjavanja**. Obuhvaćeni su Kur’an, namaz i sedžda, dobrovoljni post, sadaka, zikr, lijepo ponašanje, dosljednost u obavezama, dova, bošnjački običaji, rubrika „Lijepo je znati” i završni zadaci. Od 40 pitanja, 37 je izvan uvoda. Na ovim stranicama nema zasebnog pojmovnika, tabele ni rubrike o drugim religijama.

Tri ajeta, deset hadiskih navoda, jedno predanje, navod o noćnom namazu i dova za Noć kadr preneseni su riječ po riječ. Zamjenice koje se odnose na Allaha pišu se velikim slovom prema zahtjevu korisnika. Urednička napomena iza dove „??? – navesti dovu na arapskom” nije dio dove; nedostajući arapski tekst nije izmišljen niti dodan. Navodi, uključujući 27. redžeb, ispituju se kao sadržaj knjige bez dodatne ocjene vjerodostojnosti. Izvori ajeta označeni su prema stranici udžbenika. Lični osjećaji i iskustva iz završnih zadataka nisu unaprijed određeni odgovori za bodovanje.

Generator: `python scripts/build_lesson34.py`. Ukupno **34 lekcije, 1433 pitanja, 520 slaganja, 520 dopunjavanja i 2507 trajnih ID-eva**. Otisci prethodnih 33 lekcija čuvaju sav raniji sadržaj; nema promjene formata napretka. Provjere obuhvataju sadržaj, velike početne znakove, bodovanje, izbor pitanja, raspon dopunjavanja, mobilni viewport i nastavak bez interneta. Fizički telefon i pametna tabla zahtijevaju zasebnu ručnu provjeru.

## Lekcija 33 · Mubarek dani i noći · str. 126–133

Dodano je **101 pitanje**, **27 tekstova za slaganje** i **27 dopunjavanja**. Obrađeni su uvod, svi navedeni dani i četiri noći, deset događaja Ašure, mevludski običaji, ramazan, bajrami, Bedr, Arefat, kalendar, značenja ajeta i hadiskih navoda te kršćanski i jevrejski praznici. Obje tabele imaju svih devet odnosno četiri reda. Nema zasebnog pojmovnika ni pune formule dove na ovim stranicama; pitanja obrađuju pojmove i poruke o dovi.

Tekstovi uključuju pet cjelovitih kur’anskih navoda, jedanaest hadiskih navoda, deset dijelova ajeta i kratki navod o namazu. Prijevodi, velika slova i izvorne formulacije su sačuvani. Hadisi su označeni kao navodi udžbenika, bez dodatne tvrdnje o vjerodostojnosti. Neprecizni opisi Uskrsa i Pashe nisu postavljeni kao tačni odgovori: bilješke ih izričito označavaju i upućuju na [Katekizam](https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_6.html) i [jevrejski opis Pashe](https://www.chabad.org/holidays/passover/pesach_cdo/aid/1846/jewish/How-to-Celebrate-Passover.htm). Raniji nastavni sadržaj nije mijenjan.

Generator: `python scripts/build_lesson33.py`. Ukupno **33 lekcije, 1393 pitanja, 504 slaganja, 504 dopunjavanja i 2434 trajna identifikatora**. Otisci svih prethodnih 32 lekcija čuvaju sadržaj; format napretka nije mijenjan. Testovi provjeravaju izvore, raspon dopuna, bodovanje neodgovorenih pitanja, izbor zadataka, tabele, mobilni viewport i offline nastavak. Fizički telefon i pametna tabla i dalje zahtijevaju zasebnu ručnu provjeru.

## Odjava i odvojeni učenici

Napredak se ne šalje na server i nije vezan za IP adresu. Svaki preglednik ima svoju lokalnu pohranu. Dugme „Odjavi se” čuva napredak i otvara izbor lokalnog profila; „Novi učenik” pravi prazan profil bez brisanja prethodnog. Odabirom ranijeg profila nastavlja se njegov napredak. Postojeći napredak iz verzije 2.0.1 pripada profilu „Učenik 1”. Odjava ostaje aktivna nakon osvježavanja i obavještava druge otvorene kartice istog preglednika.

Ovo nisu sigurni računi: osobe na istom pregledniku mogu izabrati bilo koji lokalni profil. Ne unose se imena, lozinke ni IP adrese. Za prijenos na drugi uređaj služi izvoz/uvoz; novi uređaj ili preglednik počinje od nule. Brisanje napretka odnosi se samo na trenutno odabrani profil. IP adrese nisu identitet učenika: više uređaja može dijeliti istu javnu adresu.

## Izdanje 2.1

Razvojna grana je `development/v2.1`, izvedena iz objavljenog `main` commita `fa5a576`. Verzija 2.1 je naknadno spojena i objavljena uz odobrenje korisnika.

- Ispravljen ponovni upis identičnog napretka nakon privremenog kvara dnevnika ili glavne pohrane. Neuspjeli pokušaj više ne vraća status prethodnog uspješnog upisa. Upozorenje za noviji neuspjeli upis ostaje vidljivo i kada se raniji upis završi naknadno.
- Najbolji puni rezultat sada zahtijeva i puni broj pitanja lekcije; uvezeni rezultat manjeg podskupa ne može podići najbolji puni rezultat.
- Pregled prikazuje broj tačnih odgovora, a svaka lekcija tačne, netačne i još neprovjerene odgovore. Rezultat pokušaja izričito navodi neodgovorena pitanja; ona se ne računaju kao pogrešna.
- Format napretka ostaje `version: 2`, ključ `vjeronauka-kviz-v2`. Fixture `tests/fixtures/progress-2.0.1.json` napravljen je prije izmjena logike iz verzije 2.0.1; testira očuvanost redoslijeda, odgovora, slaganja, dopunjavanja, historije i najboljeg rezultata.
- GitHub Actions provjerava `main` i sve `development/**` grane. Offline keš je `vjeronauka-v2-1-lesson34-1`.
- Nastavni sadržaji, trajni identifikatori i stari samostalni HTML nisu mijenjani.

## Plan razvoja po fazama

| Verzija | Sadržaj | Stanje |
| --- | --- | --- |
| 2.0 | Reorganizacija, lokalni napredak, početna stranica | Završeno i objavljeno kao 2.0.1. |
| 2.1 | Ponavljanje grešaka, statistika, nasumični kvizovi | Završeno i objavljeno uz odobrenje korisnika. |
| 2.2 | Takmičarski režim, nove vrste pitanja, kartice | Planirano; nije dio ovog izdanja. |
| 2.3 | Odgojni zadaci, audio, ishodi učenja | Planirano. |
| 2.4 | Nastavnički panel, štampanje i izvoz testova | Planirano; postojeći izvoz napretka nije izvoz testova. |
| 2.5 | Instaliranje na telefon i offline rad | Djelimično: offline postoji; instalacija aplikacije je planirana. |
| 3.0 | Razredi 1–9, sigurni računi i odjeljenja | Planirano; trenutna aplikacija obrađuje 8. razred bez računa. |
| 4.0 | AI mentor, individualizirano učenje, pomoć nastavniku | Planirano. |

Prije objave 2.1 ručno provjeriti dodir, orijentaciju i nastavak nakon zatvaranja na stvarnom telefonu (posebno Safari), te čitljivost, odabir i pomjeranje riječi na fizičkoj pametnoj tabli. Automatizirana provjera širine ekrana ne zamjenjuje ove provjere.

VIII razred osnovne škole. 22 lekcije, 850 pitanja s objašnjenjima, 369 tekstova za slaganje i 369 dopunjavanja. Prvih 20 lekcija ostaje nepromijenjeno. Nastavni sadržaj preuzet bez preformulisanja iz commita 49ea98a99208a40d961975a70c04c54586d222a7.

## Pokretanje

Preuzmite cijeli repozitorij (Code → Download ZIP) s grane development/v2.1, raspakujte i otvorite index.html. Sve datoteke moraju ostati u pripadajućim mapama. Nije potreban internet niti server. Relativne putanje rade na GitHub Pagesu; service worker kešira aplikaciju za offline rad nakon prvog uspješnog učitavanja i keširanja. Pri file:// otvaranju čuvanje napretka zavisi od preglednika; aplikacija upozorava ako pohrana nije dostupna. Za lokalni HTTP server: python -m http.server 8000.

## Novosti

- Početna stranica: provjerena pitanja, tačnost, greške, samostalno riješeni tekstovi.
- Lokalno čuvanje pokušaja, redoslijeda, odgovora, zadataka i posljednjeg ekrana. Nema računa, imena ni slanja rezultata. Stara klijentska prijava zamijenjena početnom stranicom jer nije bila zaštita.
- Redovni kviz zadržava redoslijed. Nasumični mijenja pitanja i opcije uz originalne indekse za bodovanje. Ponavljanje grešaka obuhvata pitanja odabrane lekcije s posljednjim netačnim provjerenim odgovorom; početna prečica prolazi kroz sve lekcije s greškama.
- Novi pokušaj zamjenjuje trenutni pokušaj, a posljednja provjerena tačnost po pitanju ostaje. Statistika pamti završene pokušaje od 2.0.1 nadalje i najbolji puni kviz po lekciji. Zajednički uređaj dijeli napredak; postoji dugme za brisanje.
- Bilješke, izvori, tabele, objašnjenja, slaganje, dopunjavanje i prikaz rješenja sačuvani. Prikaz rješenja se ne računa kao samostalno riješen zadatak.
- Stari kviz kviz_vjeronauka_6-8.html je neizmijenjen radi kompatibilnosti; njegova stara prijava nije sigurnosna zaštita i ne dijeli napredak 2.0.

## Struktura

- index.html — prikaz
- css/styles.css — stilovi
- data/lesson-01.js do lesson-20.js — pojedinačne lekcije; data/init.js i data/lessons.js — učitavanje; postojeći ID-evi zadržani, ostali dodijeljeni jednom. Ne mijenjati ID-e pri preuređivanju.
- js/core.js — bodovanje, validacija, pohrana, statistika
- js/progress.js — zaštita lokalne pohrane, rezervne kopije i historija
- js/app.js — interakcije
- sw.js — HTTPS offline keš; promijeniti CACHE pri novom izdanju
- tests/core.test.js — automatski testovi

## Prije spajanja

Node.js 20+: `node --test tests/*.test.js`. Sintaksa: `node --check js/app.js` i `node --check sw.js`. Ručno provjeriti Chrome/Edge/Firefox, Safari na telefonu i pametnu tablu: svaku vrstu vježbe, osvježenje, nastavak, nasumični kviz, ponavljanje grešaka, blokiranu pohranu, lokalni ZIP i offline režim. Odobriti spajanje u main tek nakon pregleda. Grana nije produkcijska objava.

## Novosti 2.0.1

- Napredak iz 2.0 koristi se bez promjene identifikatora. Za zaštitu pri radu u više kartica koriste se revizije i Web Locks gdje je dostupan, a konflikt se sprema kao zasebna lokalna kopija. Bez Web Locks provjera revizije je najbolji pokušaj, ne atomska transakcija. U slučaju konflikta izvezi napredak ili preuzmi rezervnu kopiju pa je uvezi nakon osvježenja. Rezervne kopije su lokalne, ne štite od brisanja podataka preglednika ili kvara uređaja.
- Uvoz zamjenjuje lokalni napredak nakon potvrde i preuzimanja trenutne kopije. Historija sadrži završene pokušaje, a najbolji rezultat računa se samo iz punih kvizova. Ponovno vježbanje ne briše ranije samostalno riješene tekstove iz statistike. Ponavljanje svih grešaka prolazi lekciju po lekciju; na kraju svake klikni sljedeću lekciju.
- Način pametne table povećava elemente i font. Ne uvodi račune niti prikuplja lične podatke.
- Offline keš uključuje sve zasebne lekcije; nova verzija nudi dugme za ažuriranje nakon spremnog service workera. Pri svakom izdanju promijeniti CACHE u sw.js.
- Automatizirane provjere: node --test tests/*.test.js; npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium; npx playwright test. Browser testovi koriste lokalni HTTP server i Chromium. Ručna provjera na telefonu i fizičkoj pametnoj tabli i dalje je potrebna.

## Pregled 11 zahtjeva — 6. decembar 2026.

| # | Zahtjev | Zatečeno stanje i provjera |
| --- | --- | --- |
| 1 | Odvojeni kod, stilovi i podaci | Implementirano: `js/`, `css/`, `data/`; svaka lekcija ima zasebnu datoteku. |
| 2 | Trajni jedinstveni identifikatori | Implementirano: 1.420 ID-eva za 20 lekcija, 760 pitanja i po 320 vježbi obje vrste. Testovi provjeravaju jedinstvenost i očuvanost ID-eva iz 2.0. |
| 3 | Automatsko lokalno čuvanje | Implementirano: odgovori i izmjene vježbi spremaju se u `localStorage`; testirani nastavak, konflikt dvije kartice, rezervna kopija i nedostupna pohrana. |
| 4 | Početni pregled napretka | Implementirano: provjerena pitanja, tačnost, greške, riješeni tekstovi, napredak po lekciji, historija i najbolji puni rezultat. |
| 5 | Nastavak posljednjeg zadatka | Implementirano: čuvaju se lekcija, ekran, pozicija i odgovori; testiran nastavak nakon ponovnog učitavanja. |
| 6 | Ponavljanje pogrešnih odgovora | Implementirano: po lekciji i kroz sve lekcije; koristi posljednje provjerene netačne odgovore. |
| 7 | Nasumična pitanja i odgovori | Implementirano: redoslijed se miješa, a bodovanje koristi izvorni indeks odgovora. Automatski test pokriva bodovanje. |
| 8 | Automatski testovi | Implementirano: 20 Node testova za podatke, ID-eve, bodovanje i pohranu; 13 testova preglednika za tok učenja, prikaz, izvoz, neispravan uvoz i offline rad. Pokreću se i kroz GitHub Actions. |
| 9 | Bez ličnih podataka i nesigurnih računa | Nova aplikacija nema prijavu, lozinke ni slanje rezultata. Napredak je lokalni i može se obrisati. Naslijeđeni samostalni HTML zadržan je neizmijenjen; njegova stara prijava nije sigurnosna zaštita. |
| 10 | Pages, mobilni uređaji, table i offline | Implementirani relativne putanje, prilagodljivi stilovi, povećani prikaz i service worker. Automatizirano provjereni offline rad i dugme Početna na 320, 390, 768 i 1280 px u oba prikaza. Fizički telefon, Safari i pametna tabla još zahtijevaju ručnu provjeru; razvojna verzija nije objavljena umjesto javnog kviza. |
| 11 | Dokumentacija | README sadrži strukturu, pokretanje, ograničenja, testove i ovaj pregled. |

### Ispravka prikaza dugmeta Početna

Zaglavlje sada prelama elemente u novi red kada nema dovoljno mjesta. Dugmad se ne sabijaju niti sakrivaju; povećani prikaz pametne table ostaje dostupan. Testovi otvaraju kviz, bilješke, slaganje i dopunjavanje te provjeravaju položaj i klik na dugme Početna na svakoj navedenoj širini. Offline keš je promijenjen u `vjeronauka-v2-0-1-dev-2` kako bi postojeći korisnici dobili nove stilove putem dugmeta za ažuriranje.

### Zaštita nastavnog sadržaja

Sačuvano je 20 lekcija, 760 pitanja, 320 tekstova za slaganje i 320 dopunjavanja s 2–15 praznih mjesta. Usporedbom s `main` commitom `49ea98a99208a40d961975a70c04c54586d222a7` potvrđeno je da sadržaj nije preformulisan: uključeni su odgovori, objašnjenja, izvori, bilješke, tabele i prijedlozi riječi. Dodani regresijski test provjerava SHA-256 otisak cjelokupnog sadržaja; drugi čuva ID-eve iz verzije 2.0 (`0d56eb3`). Otiske mijenjati samo uz odobrenu izmjenu gradiva ili dokumentiranu migraciju ID-eva.

Izmjene ostaju na `development/v2.1`. Nema spajanja s `main` prije pregleda i testiranja.

## Posljedice griješenja · str. 80–84

Dodana 21. lekcija: 50 pitanja i 33 teksta za svaku vrstu vježbe. Obuhvaćeni su sura El-Kari‘a, Fatir 5–6, pouka Ibn Abbasa, cijela dova i pet njenih dijelova, svih pet ajeta i pet hadisa iz tabele, osam hadiskih odlomaka sa str. 83, druge religije i tri nova pojma. Polja posljedica iz izvorne tabele bila su prazna; dopunjene pouke u kvizu jasno su označene kao sažeci, a ne citati. Opisi drugih religija pripisani su rubrici udžbenika.

Generator nove lekcije: `python scripts/build_lesson21.py`. On mijenja samo `data/lesson-21.js`. Prvih 20 lekcija, njihovi ID-evi, lokalni profili i format napretka nisu mijenjani. Otisci originalnih 20 lekcija ostaju u testovima, dok se nova lekcija provjerava zasebno. Stari napredak učitava se uz praznu novu lekciju.

## Moralnost u životu · str. 85–87

Lekcija 22 ima 40 pitanja, od kojih 34 obrađuju gradivo poslije uvodne priče, te 16 tekstova za slaganje i isto toliko dopunjavanja. Obuhvaćeni su pojmovi moral, ahlak, sira i serbez, tabela samoprocjene, El-Ahzab 21, svi navedeni hadiski savjeti, riječi Aiše, r.a., četiri kratka hadisa i dova. Ova lekcija nema rubriku o drugim religijama. Tabela je preuređena u redove radi čitljivosti na telefonu; ne prikuplja lične odgovore. Zamjenica Ti u dovi piše se velikim slovom. Generator: `python scripts/build_lesson22.py`. Prethodne lekcije i napredak ostaju nepromijenjeni.

## Lekcija 23: Kako biti moralan (88–89)

Dodano 30 pitanja, od kojih 22 iz završnog dijela, te po 9 vježbi slaganja i dopunjavanja. Uključeni su Poslanikove najave, odvojeno označene riječi domaćina i Abdullaha, Et-Tevbe 71 (cijeli ajet i dva dijela), dova i hadis Vjera je savjet. Rubrike razgovora, primjene i zadaće su obuhvaćene; nema zasebnog pojmovnika ni rubrike o drugim religijama. Allahova svojstva Silan i Mudar pišu se velikim slovom. Izvor: vizuelno pregledane štampane stranice 88–89, PDF indeksi 83–84.

Generator: `python scripts/build_lesson23.py`. Ukupno: 23 lekcije, 880 pitanja, 378 slaganja i 378 dopunjavanja, 1659 trajnih identifikatora. Prethodne 22 datoteke nastavnih podataka nisu izmijenjene; format lokalnog napretka ostaje isti. Offline keš uključuje novu datoteku. Dodani su sadržajni i browser testovi za novu lekciju, bodovanje, dopunu i offline nastavak.

## Lekcija 24: Šta čovjeka čini čovjekom: odjeća, moral i osjećanja (90–92)

40 pitanja (32 sa stranica 91–92, uključujući 19 iz rubrike Saznajmo o drugima), po 18 vježbi slaganja i dopunjavanja. Uključeni su El-A’raf 26, oba hadisa, dova za novu odjeću, deset izdvojenih zapovijedi Dekaloga i njihova zbirna vježba, dva navoda o Talmudu i tekst o Tori. Vjerski izvori su jasno razlikovani. Nema zasebnog pojmovnika; pojmovi iz teksta izričito su ispitani. Obje tabele su sačuvane: sedam iskaza samoprocjene sa skalom i pet praznih redova za poređenje triju religija. Lični odgovori nisu predstavljeni kao činjenice za bodovanje.

Izvor: vizuelno pregledane štampane stranice 90–92 (PDF indeksi 85–87). Generator: `python scripts/build_lesson24.py`. Ukupno 24 lekcije, 920 pitanja, 396 slaganja, 396 dopunjavanja i 1736 trajnih identifikatora. Svih 23 ranijih datoteka nastavnih podataka i format napretka ostaju nepromijenjeni. Dodani testovi pokrivenosti rubrika, tabela, dopune, mobilnog prikaza i offline nastavka.

## Lekcija 25: Razvoj zajednice muslimana — Medinska zajednica (93–96)

40 pitanja (33 nakon uvodne cjeline Medinska zajednica), po 6 slaganja i dopunjavanja za četiri hadisa i dva dijela hadisa o organizmu. Obje tabele su sačuvane: deset događaja i svih 15 postupaka koji grade ili ruše zajednicu. Pojmovi džemat, muhadžiri, ensarije, Medinska povelja i nasihat izričito su ispitani. Nema zasebnog pojmovnika, rubrike o drugim religijama, ajeta ni dove.

Izvor: vizuelno pregledane štampane stranice 93–96 (PDF indeksi 88–91). Neusaglašeni rasponi za Osmanlije, naziv osvajanja Beča nasuprot neuspjelom pokušaju u tekstu, izostavljene godine te sažimanje kraja hilafeta i republike izričito su označeni; sporni podaci nisu korišteni za jednoznačno bodovanje. Nisu dopisivane historijske godine kojih nema u tekstu.

Generator: `python scripts/build_lesson25.py`. Ukupno 25 lekcija, 960 pitanja, 402 slaganja, 402 dopunjavanja i 1789 ID-eva. Svih 24 prethodne datoteke podataka ostaju identične. Dodani testovi tabela, pokrivenosti pojmova i osobina, bodovanja, mobilnog prikaza i offline nastavka.


## Lekcije 26–28 · štampane stranice 97–106

- „Moj ummete — radionica i kasida” (97–98): 20 pitanja, svih pet novih pojmova, radionica i poruke kaside; 5 tekstova za slaganje i dopunjavanje.
- „Oblici muslimanskog zajedništva” (99–102): 40 pitanja, porodica/džemat/ummet, četiri hadisa, dva ajeta i dvije dove u transkripciji i prijevodu; 10 tekstova.
- „Nastanak i razvoj Islamske zajednice u Bosni i Hercegovini” (103–106): 40 pitanja, svih osam pojmova, svih pet etapa tabele i završne rubrike; 8 definicija za slaganje i dopunjavanje. Ove stranice nemaju ajete, hadise ili dove; definicije nisu tako označene.

Generatori: `python scripts/build_lesson26.py`, `python scripts/build_lesson27.py`, `python scripts/build_lesson28.py`; zajednički pomoćni generator `scripts/lesson_builder.py`. Ukupno: **28 lekcija, 1060 pitanja, 425 slaganja i 425 dopunjavanja**, 1938 trajnih ID-eva. Prvih 25 datoteka podataka ostaje identično. Format lokalnog napretka i logika prijave nisu mijenjani. Lokalni samostalni HTML obnavlja se kroz `tmp/build_quiz.py` u radnom prostoru.

Sačuvane su formulacije tekstova udžbenika. Nejasan izraz o aneksiji 1878. označen je napomenom i nije osnova bodovanog pitanja. Tabela ne dopunjava historiju neprovjerenim podacima. Svaka nova vježba koristi postojeću provjeru, pomjeranje riječi i pojedinačne ispravke. Testovi pokrivaju sadržaj, broj pitanja i vježbi, pojmovnike, bodovanje, mobilni prikaz i offline nastavak. Fizički telefon i pametna tabla nisu testirani; lokalno se provjerava mobilni viewport u pregledniku.


## Lekcija 29 · Islamska zajednica danas · str. 107–113

Proširena na **80 pitanja** zbog obima gradiva. Organizacija zajednice, njeni organi, glasila i obrazovanje nisu jedina tema: zasebno su obuhvaćeni međureligijski dijalog i suživot, opis čaršije, kasaba i šeher, urbanizam, vakuf, kultura stanovanja, voda i baština. Sva četiri pojma iz pojmovnika imaju izričito pitanje i vlastitu vježbu. Uključeni su svi dijelovi od 107. do 113. štampane stranice.

**15 slaganja i 15 dopunjavanja**: dva cijela hadisa i jedan cijeli ajet, šest vježbi njihovih dijelova, četiri definicije i dva teksta o vakufu. Definicije i autorski tekstovi jasno se razlikuju od ajeta i hadisa. Nema zasebne dove na ovim stranicama. Dopune biraju 2–15 važnih riječi; najveći hadis ima 15 mjesta. Brojčani izbor svih 80 pitanja i zajednička logika pomjeranja/ispravljanja riječi ostaju dostupni.

Dvije dodatne pregledne tabele sažimaju uloge organa i obrazovne ustanove. Jasno su označene kao sažeci, a ne izvorne tabele udžbenika. Organizacione brojke, uvjeti i nadležnosti ispituju se prema izdanju udžbenika; nisu predstavljeni kao provjereni važeći propisi ili ažurirani imenik.

Generator: `python scripts/build_lesson29.py`. Ukupno: **29 lekcija, 1140 pitanja, 440 slaganja, 440 dopunjavanja i 2049 trajnih ID-eva**. Prvih 28 lekcija i format napretka ostaju neizmijenjeni, uz regresijski otisak svih 28 datoteka. Testovi provjeravaju pokrivenost svih stranica i pojmova, tekstove ajeta/hadisa, raspone dopuna, bodovanje nepotpunog kviza, prikaz na mobilnoj širini, tabele, offline čuvanje i odvojene lokalne učenike. Pravi telefon i pametna tabla zahtijevaju zasebnu fizičku provjeru.


## Lekcija 30 · Šeheri u Bosni i Hercegovini · str. 114–117

**60 pitanja** obuhvata odlomak o Travniku, nastanak i položaj šehera, tabije i jezgro, ulice, vodovode, česme, šadrvane, mostove i graditelje, sahat-kule, muvekithanu i muvekita, mahale, suživot i stambenu kulturu, Poslanikov primjer te telale i završne zadatke. Naglasak je na gradivu poslije uvodnog odlomka. Sadržaj o pravoslavcima, katolicima i Jevrejima obuhvaćen je u rubrici suživota. Nema posebnog pojmovnika; pojmovi objašnjeni u tekstu izričito su ispitani i sažeti u tabeli.

**10 slaganja i 10 dopunjavanja** uključuju jedan hadis u cjelini i dva dijela te sedam autorskih tekstova iz udžbenika. Nema ajeta ni zasebne dove. Dvije pregledne tabele sažimaju pojmove i veze građevina s osobama, uz jasno označavanje da su dodatak za ponavljanje. Redni broj uz Sulejmana i nejasan odnos brojeva mahala u Čelebijinom navodu nisu osnova jednoznačnog bodovanja; napomene čuvaju podatke izvora.

Generator: `python scripts/build_lesson30.py`. Ukupno **30 lekcija, 1200 pitanja, 450 slaganja, 450 dopunjavanja i 2130 trajnih ID-eva**. Prvih 29 datoteka podataka i napredak ostaju sačuvani. Regresijske provjere uključuju otiske svih ranijih lekcija, pokrivenost stranica i rubrika, hadis, pojmove, mobilni prikaz, tabele, bodovanje djelimičnog kviza i offline nastavak. Stvarni telefon i pametna tabla nisu fizički provjereni.


## Lekcije 31–32 · str. 118–125

- **Pjesma o Bosni (118)** je zasebna oblast s 12 pitanja o prirodnim motivima, ljubavi, čežnji, daljini i refrenu. Sedam tekstova za slaganje i dopunjavanje: šest različitih četverostiha i cijela pjesma s ponovljenim refrenom. Autor nije naveden na stranici i ne ispituje se.
- **Objekti nastali iz duhovnosti (119–125)** ima 80 pitanja: mahalske i potkupolne džamije, medrese, vakifi, tekije, turbeta, svih pet pojmova, četiri dove, ajet, hadiski navodi, Nizamije i završni zadaci. Dvadeset tekstova obuhvata ajet i njegove dijelove, navod o namazu u džematu, hadis o gradnji džamije i dijelove, osam tekstova četiriju dova (transkripcije i prijevodi) te pet definicija.

Dodane su pregledne tabele objekata i dova. Broj godina rada medrese i riječ „danas” prate vrijeme izdanja, a ne aktuelno stanje. Ne provjerava se promjenjivi broj godina niti redoslijed građevinskih dijelova za koji nije vidljiv potreban predložak. Transkripcije dova i prijevodi ostaju prema udžbeniku, uz izvorna velika slova.

Generatori: `python scripts/build_lesson31.py` i `python scripts/build_lesson32.py`. Ukupno **32 lekcije, 1292 pitanja, 477 slaganja, 477 dopunjavanja, 2278 trajnih ID-eva**. Prethodnih 30 lekcija ostaje identično, provjereno otiscima datoteka. Format napretka i postojeće funkcije nisu mijenjani. Provjere pokrivaju sadržaj, izvore, dopune od 2–15 riječi, brojčani izbor zadataka, bodovanje, mobilni viewport, offline nastavak i odvojene učenike. Fizički telefon i pametna tabla nisu zasebno testirani.


## Cloudflare: napredak uz nalog · 12.12.2026.

- `server/progress.mjs`: autentificirani GET/PUT `/api/progress`, identitet isključivo iz sesije, revizije i atomski compare-and-swap uz ponovnu provjeru sesije. Konflikt vraća 409; starija sesija ne može prepisati noviji rad. JSON ima ograničenje 1.500.000 bajtova. Nema IP identifikacije, novih naloga niti promjene lozinki.
- `quiz_progress` se stvara automatski i bez brisanja postojeće baze. Ne treba ponovo uvoziti 70 naloga. Čuva se cijeli format 2: odgovori, provjere, redoslijed nasumičnog pokušaja, vježbe, historija, posljednji zadatak i postavke table.
- `server/cloud-progress.mjs`: učitavanje prije pokretanja kviza, lokalna sigurnosna kopija, red slanja, ponovni pokušaj nakon prekida veze i izgubljenog odgovora, zaštita više kartica i obavijest prije zatvaranja nesinhroniziranog rada. Odjava čeka potvrdu slanja. Nema obećanja prijenosa bez interneta: pri grešci se jasno prikazuje da je kopija samo lokalna.
- Raniji lokalni rad: jednom otvoriti svaki nalog na izvornom uređaju i pregledniku na Cloudflare adresi te sačekati poruku **Napredak je sačuvan na nalogu**. Zatim isti nalog nastavlja na drugom uređaju. Podaci iz drugog preglednika, privatne sesije ili GitHub domene nisu automatski dostupni Cloudflareu.
- Ako postoje različite nesinhronizirane kopije, korisnik bira koju nastavlja. Obje se prethodno čuvaju među lokalnim rezervnim kopijama; rezultat se ne spaja naslijepo. Prazan novi uređaj prvo učitava server. Brisanje napretka sada se na Cloudflareu izričito odnosi na nalog, a ne samo preglednik.
- GitHub Pages zadržava postojeće lokalne profile, offline rad i ne šalje odgovore. Izmjene su u Worker sloju, bez promjene `index.html`, nastavnih podataka, ID-eva ili zajedničke logike kviza.
- Automatske provjere: izolacija naloga, CAS konflikt, opozvana sesija, CSRF, veličina i format zahtjeva; migracija lokalnog rada; dva nezavisna preglednika, nasumičan pokušaj, prekid interneta, ponovna prijava, izgubljena potvrda i izbor kopije. Mobilni prikaz provjerava se emulacijom; stvarni telefon/Safari i pametna tabla još zahtijevaju ručnu provjeru.

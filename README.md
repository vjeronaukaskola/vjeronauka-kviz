# Vjeronauka – kviz 2.0.1 (razvojna verzija)

VIII razred osnovne škole. 20 lekcija, 760 pitanja s objašnjenjima, 320 tekstova za slaganje i 320 dopunjavanja. Nastavni sadržaj preuzet bez preformulisanja iz commita 49ea98a99208a40d961975a70c04c54586d222a7.

## Pokretanje

Preuzmite cijeli repozitorij (Code → Download ZIP) s grane development/v2.0, raspakujte i otvorite index.html. Sve datoteke moraju ostati u pripadajućim mapama. Nije potreban internet niti server. Relativne putanje rade na GitHub Pagesu; service worker kešira aplikaciju za offline rad nakon prvog uspješnog učitavanja i keširanja. Pri file:// otvaranju čuvanje napretka zavisi od preglednika; aplikacija upozorava ako pohrana nije dostupna. Za lokalni HTTP server: python -m http.server 8000.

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
| 8 | Automatski testovi | Implementirano: 11 Node testova za podatke, ID-eve, bodovanje i pohranu; 8 testova preglednika za tok učenja, prikaz, izvoz, neispravan uvoz i offline rad. Pokreću se i kroz GitHub Actions. |
| 9 | Bez ličnih podataka i nesigurnih računa | Nova aplikacija nema prijavu, lozinke ni slanje rezultata. Napredak je lokalni i može se obrisati. Naslijeđeni samostalni HTML zadržan je neizmijenjen; njegova stara prijava nije sigurnosna zaštita. |
| 10 | Pages, mobilni uređaji, table i offline | Implementirani relativne putanje, prilagodljivi stilovi, povećani prikaz i service worker. Automatizirano provjereni offline rad i dugme Početna na 320, 390, 768 i 1280 px u oba prikaza. Fizički telefon, Safari i pametna tabla još zahtijevaju ručnu provjeru; razvojna verzija nije objavljena umjesto javnog kviza. |
| 11 | Dokumentacija | README sadrži strukturu, pokretanje, ograničenja, testove i ovaj pregled. |

### Ispravka prikaza dugmeta Početna

Zaglavlje sada prelama elemente u novi red kada nema dovoljno mjesta. Dugmad se ne sabijaju niti sakrivaju; povećani prikaz pametne table ostaje dostupan. Testovi otvaraju kviz, bilješke, slaganje i dopunjavanje te provjeravaju položaj i klik na dugme Početna na svakoj navedenoj širini. Offline keš je promijenjen u `vjeronauka-v2-0-1-dev-2` kako bi postojeći korisnici dobili nove stilove putem dugmeta za ažuriranje.

### Zaštita nastavnog sadržaja

Sačuvano je 20 lekcija, 760 pitanja, 320 tekstova za slaganje i 320 dopunjavanja s 2–15 praznih mjesta. Usporedbom s `main` commitom `49ea98a99208a40d961975a70c04c54586d222a7` potvrđeno je da sadržaj nije preformulisan: uključeni su odgovori, objašnjenja, izvori, bilješke, tabele i prijedlozi riječi. Dodani regresijski test provjerava SHA-256 otisak cjelokupnog sadržaja; drugi čuva ID-eve iz verzije 2.0 (`0d56eb3`). Otiske mijenjati samo uz odobrenu izmjenu gradiva ili dokumentiranu migraciju ID-eva.

Izmjene ostaju na `development/v2.0`. Nema spajanja s `main` prije pregleda i testiranja.

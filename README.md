# Vjeronauka – kviz 2.0 (razvojna verzija)

VIII razred osnovne škole. 20 lekcija, 760 pitanja s objašnjenjima, 320 tekstova za slaganje i 320 dopunjavanja. Nastavni sadržaj preuzet bez preformulisanja iz commita 49ea98a99208a40d961975a70c04c54586d222a7.

## Pokretanje

Preuzmite cijeli repozitorij (Code → Download ZIP) s grane development/v2.0, raspakujte i otvorite index.html. Sve datoteke moraju ostati u pripadajućim mapama. Nije potreban internet niti server. Relativne putanje rade na GitHub Pagesu; service worker kešira aplikaciju za offline rad nakon prvog uspješnog učitavanja i keširanja. Pri file:// otvaranju čuvanje napretka zavisi od preglednika; aplikacija upozorava ako pohrana nije dostupna. Za lokalni HTTP server: python -m http.server 8000.

## Novosti

- Početna stranica: provjerena pitanja, tačnost, greške, samostalno riješeni tekstovi.
- Lokalno čuvanje pokušaja, redoslijeda, odgovora, zadataka i posljednjeg ekrana. Nema računa, imena ni slanja rezultata. Stara klijentska prijava zamijenjena početnom stranicom jer nije bila zaštita.
- Redovni kviz zadržava redoslijed. Nasumični mijenja pitanja i opcije uz originalne indekse za bodovanje. Ponavljanje grešaka obuhvata pitanja odabrane lekcije s posljednjim netačnim provjerenim odgovorom; početna prečica bira prvu lekciju s greškama.
- Novi pokušaj zamjenjuje trenutni pokušaj, a posljednja provjerena tačnost po pitanju ostaje. Statistika nije arhiva svih pokušaja. Zajednički uređaj dijeli napredak; postoji dugme za brisanje.
- Bilješke, izvori, tabele, objašnjenja, slaganje, dopunjavanje i prikaz rješenja sačuvani. Prikaz rješenja se ne računa kao samostalno riješen zadatak.
- Stari kviz kviz_vjeronauka_6-8.html je neizmijenjen radi kompatibilnosti; njegova stara prijava nije sigurnosna zaštita i ne dijeli napredak 2.0.

## Struktura

- index.html — prikaz
- css/styles.css — stilovi
- data/lessons.js — nastavni podaci; postojeći ID-evi zadržani, ostali dodijeljeni jednom. Ne mijenjati ID-e pri preuređivanju.
- js/core.js — bodovanje, validacija, pohrana, statistika
- js/app.js — interakcije
- sw.js — HTTPS offline keš; promijeniti CACHE pri novom izdanju
- tests/core.test.js — automatski testovi

## Prije spajanja

Node.js 20+: `node --test tests/core.test.js`. Sintaksa: `node --check js/app.js` i `node --check sw.js`. Ručno provjeriti Chrome/Edge/Firefox, Safari na telefonu i pametnu tablu: svaku vrstu vježbe, osvježenje, nastavak, nasumični kviz, ponavljanje grešaka, blokiranu pohranu, lokalni ZIP i offline režim. Odobriti spajanje u main tek nakon pregleda. Grana nije produkcijska objava.

# Vjeronauka 2.1.1 — nastavnički panel

## Stanje isporuke

Verzija **2.1.1 je aktivirana na glavnoj Cloudflare adresi 13.12.2026.**, nakon provjerene kopije D1 baze i postavljanja privatnog secreta. Objavljen je testirani commit 15b5a1efa953ed15e7e35202d7ffeb31de78f0b4. Nastavnička prijava: https://vjeronauka-kviz.vjeronaukaosmuhsinrizvic.workers.dev/nastavnik/prijava . Korisničko ime je nastavnik; ista ranije generirana privatna šifra ostaje važeća.

Potvrđeni su stvarna prijava, odjava, zaštićeni panel, prikaz 70 učenika i 34 lekcije, filtrirani rezultati i mobilni prikaz. Direktna provjera baze potvrdila je da su svih 70 identiteta, soli, otisaka šifri i aktivnih stanja, kao i obje postojeće serverske snimke napretka, identični kopiji prije aktivacije. Nastavnički test nije mijenjao učeničke šifre ni rezultate.

Produkcijski Cloudflare build 150969744299 je uspješan. Ranije neuspjele razvojne objave nisu bile aktivacija produkcije.

## Arhitektura i očuvanje podataka

Postojeći Worker poslužuje zaštićene statičke datoteke i API-je. D1 sadrži 70 naloga u quiz_users, odvojene sesije i cijele snimke napretka u quiz_progress. Lozinke učenika su posoljeni PBKDF2-SHA256 otisci; identifikatori 1–70 i format napretka 2 ostaju isti. GitHub Pages i dalje koristi postojeće lokalne profile, bez nastavničkog panela.

Nadogradnja dodaje zasebne tabele za nastavničke sesije, ograničenje prijava, odjeljenja, članstvo, zadatke, administrativni dnevnik, kontrolu resetovanja, kopije prije resetovanja i datume čuvanja lekcija. Migracija je aditivna i ponovljiva. Ne prepisuje tabelu učenika, šifre, postojeće sesije niti napredak. Server/catalog.mjs je generirani indeks postojećih lekcija; ne mijenja sadržaj. Sačuvano je 34 lekcije, 1433 pitanja, 520 slaganja i 520 dopunjavanja.

## Funkcije

- Nastavnički ulaz /nastavnik i zasebna prijava /nastavnik/prijava, uloga teacher; postojeća učenička prijava ima ulogu student.
- Pregled svih učenika, stanja naloga, posljednje prijave i čuvanja. Nastavnik vidi tačne, netačne i neodgovorene zadatke, vježbe, historiju i najbolji puni rezultat.
- Filteri učenika, trenutnog odjeljenja, lekcije i datuma. Datum pregleda napretka označava posljednje čuvanje lekcije, uz datum snimke naloga za starije podatke; historija koristi datum završenog pokušaja. Vrijeme ranijih pojedinačnih odgovora ne može se retroaktivno utvrditi. Napredak je podatak o vježbanju, ne nadzirani ispit.
- Odjeljenja i članstvo (jedno trenutno odjeljenje po učeniku), zadaci učeniku ili odjeljenju, naslov, lekcija, vrsta i rok. Učenik vidi samo dodijeljene zadatke i otvara odgovarajuću vrstu vježbe. Posebno predavanje/ocjenjivanje zadatka nije implementirano.
- Promjena šifre, aktiviranje/deaktiviranje, reset uz upis RESET ucenikNN. Sve tri radnje prekidaju učeničku sesiju. Reset prvo čuva prethodni payload u quiz_reset_backups i povećava reset_epoch; stari uređaj ne može automatski vratiti raniji rad. Lokalna kopija se sačuva za ručni oporavak.
- CSV trenutnog filtriranog pregleda: UTF-8 BOM, tačka-zarez, navodnici i zaštita od formula. CSV ne sadrži šifre ni njihove otiske.
- Administrativni dnevnik bilježi nastavnika, vrijeme, radnju, cilj i detalje bez šifre. Dostupan je nastavniku; nema API-ja za njegovo brisanje.

## Autentifikacija i ovlaštenja

Nastavnik nije dodatni učenik 71 i ne mijenja ograničenje 70 naloga. Korisničko ime je nastavnik. Cloudflare secret TEACHER_CREDENTIAL sadrži JSON sa slučajnom soli i otiskom šifre, nikad šifru u izvornom kodu. Početna šifra generiše se kriptografski (24 slučajna bajta / 48 heksadecimalnih znakova) privatnim lokalnim alatom. Otisak koristi postojeći PBKDF2-SHA256 format sa 100000 iteracija, bez promjene starih šifri.

Nastavnička sesija traje dva sata, koristi zaseban __Host-vq-teacher Secure/HttpOnly/SameSite=Strict cookie. U bazi je samo SHA-256 otisak tokena; promjena secreta opoziva ranije nastavničke sesije. Učenička sesija ostaje osam sati. Prijava druge uloge u istom pregledniku opoziva raniju sesiju i briše njen cookie, tako da sljedeći učenik ne naslijedi nastavnički pristup. Nastavnik ima pet neuspjelih pokušaja u 15 minuta; postojeća učenička ograničenja ostaju. POST/PUT zahtijevaju isti Origin, X-VQ-Request i ograničeni JSON. Svaki nastavnički API provjerava serversku sesiju prije čitanja ili izmjene. Korisnik ne može poslati svoj role/id da bi dobio ovlaštenja. Nastavnički ekran i skripta također su zaštićeni. Odjava opoziva sesiju; panel provjerava istek pri povratku i periodično.

## Sigurnosna kopija i aktivacija

1. Lokalna ZIP kopija koda prije izmjena nalazi se izvan repozitorija, u output/privatne-kopije, uz SHA-256 manifest. Ona nije kopija baze.
2. Pokrenuti scripts/connect-cloudflare-2.1.1.ps1. Skripta otvara Cloudflare OAuth prijavu, izvodi d1 export --remote i čuva SQL izvan repozitorija. verify-d1-backup.py učitava kopiju u privremenu SQLite memoriju, provjerava integritet, svih 70 imenovanih naloga i broj snimki napretka, te zapisuje manifest. Ako provjera ne uspije, prekida se prije postavljanja secreta.
3. Skripta provision-teacher.mjs pravi privatne datoteke izvan repozitorija, uz zabranu prepisivanja postojećih podataka. nastavnik-pristup.txt sadrži šifru za nastavnika; cloudflare-teacher-secret.json služi isključivo komandi wrangler secret bulk. Ne slati nijednu datoteku na GitHub, u razgovor ili učenicima. U Cloudflare sučelju isti secret može se postaviti kao Secret, ne kao javna varijabla.
4. Tek poslije provjerenog izvoza baze i postavljenog secreta objaviti testiranu granu na main. Automatska Cloudflare objava pokreće aditivnu migraciju. Nije potreban ponovni uvoz 70 naloga.
5. Potvrditi /api/health verziju 2.1.1, nastavničku prijavu, broj 70 i odbijanje pristupa učenika. Produkcijske provjere ne smiju resetovati učenike ili mijenjati njihove šifre radi testa. Te radnje testirati u izolovanoj bazi.

Backup sadrži privatne otiske šifri i učenički napredak: čuvati ga privatno, van javnih datoteka. Za vraćanje prvo pregledati i testirati izvoz u zasebnoj bazi. Ne uvoziti stari SQL preko novog napretka bez plana oporavka. Aditivna migracija dopušta vraćanje prethodnog Worker koda, ali poslije korištenja resetovanja treba zadržati provjeru reset_epoch; stari klijent ne treba puštati da vraća stare kopije.

## Testiranje

Automatski testovi obuhvataju očuvanje 70 identiteta i otisaka, nedostajući secret, rate limit, različite uloge, CSRF, opoziv sesije, izolaciju učenika, odjeljenja i zadatke, rezultate/datume, CSV formule, audit bez šifri, reset sa backupom i odbijanje starog reset_epoch. Browser test pokriva nastavnički tok, učenički zadatak, preuzimanje CSV-a, promjenu šifre, deaktiviranje, reset i nastavak iz starog preglednika, odjavu i mobilnu širinu. Postojeći testovi sadržaja i cloud sinhronizacije ostaju.

Stvarni telefon, Safari i pametna tabla traže ručnu provjeru. Produkcijski testovi i konačni brojevi provjera navode se u završnom izvještaju nakon aktivacije; razvojna provjera nije dokaz produkcijske objave.

## Daljnje faze

| Verzija | Stanje poslije ove nadogradnje |
|---|---|
| 2.0 | Postojeća reorganizacija, lokalni napredak i početna stranica sačuvani. |
| 2.1 | Postojeće greške, statistika, nasumični kvizovi i cloud nastavak sačuvani. |
| 2.1.1 | Ova nadogradnja: nastavnički panel, uloge i administracija; aktivirana nakon backupa i postavljanja secreta. |
| 2.2 | Planirano: takmičarski režim, nove vrste pitanja, kartice. Nisu uvedeni. |
| 2.3 | Planirano: odgojni zadaci, audio, ishodi učenja. |
| 2.4 | Djelimično pripremljeno unaprijed: panel i CSV; štampanje i izvoz testova ostaju planirani. |
| 2.5 | GitHub offline već postoji; instalabilna autentificirana Cloudflare aplikacija ostaje planirana. |
| 3.0 | Osnova uloga i odjeljenja postoji za ovu aplikaciju; svi razredi 1–9 i šira administracija nisu završeni. |
| 4.0 | Planirano: AI mentor i individualizacija, bez AI obrade podataka učenika u ovoj verziji. |


## Zabilježene provjere — 12.12.2026.

- Razvojni commit: 488ed3f5f25b25fc210e02618267a0c00ca941e5 na development/v2.1.1.
- GitHub Actions test job 150768700392: **48 Node testova i 29 browser testova prošlo**.
- Lokalni Cloudflare `wrangler deploy --dry-run`: uspješan; paket 134,39 KiB, gzip 28,30 KiB. Ova komanda nije objavila aplikaciju.
- 43 nastavne i zajedničke datoteke (data/js/css/index/sw) bajt-po-bajt odgovaraju ZIP kopiji prije izmjena.
- Provjera SQL izvoza testirana je na izolovanoj bazi sa 70 probnih naloga. To nije kopija produkcijskih podataka.
- Produkcijski health endpoint vraća HTTP 200 i postojeći account-sync-v1; verzija 2.1.1 nije aktivirana.
- Cloudflare provjera razvojne objave (build 28f26411-6ab6-4548-a3df-4f7ca0390af7) nije prošla. Detaljan zapis nije dostupan bez Cloudflare prijave; uzrok nije potvrđen. To se ne prikazuje kao uspješan produkcijski test.
- Prvo korisničko pokretanje PowerShell skripte zatvorilo je prozor prije završene prijave. Dodan je **scripts/POKRENI-POVEZIVANJE-2.1.1.cmd** koji koristi -NoExit, a PowerShell datoteka ima UTF-8 BOM za Windows PowerShell 5.1. Korisnik treba javiti vidljivu poruku ili dovršiti prijavu.

Službene upute: [Cloudflare secrets](https://developers.cloudflare.com/workers/configuration/secrets/) i [D1 CLI / izvoz](https://developers.cloudflare.com/d1/cli-commands/).


## Aktivacija 13.12.2026.

- Kopija prije aktivacije: `output/privatne-kopije/baza-prije-aktivacije-2.1.1-20261213.sql`, sa zasebnim SHA-256 manifestom i potvrđenih 70 naloga. Kopija je privatna, izvan repozitorija.
- Potvrđen Cloudflare Secret `TEACHER_CREDENTIAL`; vrijednost nije ispisivana niti stavljena u GitHub.
- Prijava nastavnika ne koristi obrazac „Prijava učenika”. Direktni nastavnički ulaz je `/nastavnik/prijava`, uz vezu s učeničke prijavne stranice.
- Health endpoint vraća `version: 2.1.1`; stvarna nastavnički prijava i odjava prolaze, a odjavljeni zahtjev za panel podatke dobija 403. Browser nije prijavio JavaScript greške.
- Provjera baze poslije nadogradnje: `studentCredentialsUnchanged: true`, `progressUnchanged: true`, 70 naloga. Produkcijski testovi su bili samo čitanje podataka, osim normalne nastavničke prijave/odjave i njenog audit zapisa.
- Testirani kod ima 48 uspješnih Node i 29 uspješnih browser provjera; Cloudflare produkcijska objava je potvrđena. Fizički telefon/Safari i pametna tabla i dalje traže ručnu provjeru.

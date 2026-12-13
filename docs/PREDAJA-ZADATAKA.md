# Predaja zadataka — dopuna Cloudflare 2.1.1

## Učenik

1. Na početku stranice otvori zadatak u dijelu **Zadaci nastavnika**.
2. Nastavi rješavanje odabrane lekcije. Dugme **Predaj zadatak** nalazi se na vrhu, uz naslov zadatka.
3. Potvrdi predaju. Predaje se trenutni rad dodijeljene lekcije, uključujući odgovore iz ranijeg vježbanja. Nepopunjena mjesta ostaju bez bodova.
4. Nakon nastavnikovog pregleda osvježi stranicu da vidiš ocjenu i komentar. Ako je rad vraćen na doradu, ispravi odgovore i ponovo ga predaj.

## Nastavnik

U **Predani zadaci** odaberi zadatak i klikni **Pregledaj rad**. Prikazani su odgovori, očekivana rješenja i bodovi. Odaberi ocjenu 1–5, dodaj komentar i klikni **Sačuvaj ocjenu**, ili **Vrati na doradu**. Automatski bodovi ne pretvaraju se automatski u školsku ocjenu. Ocjena i komentar dostupni su samo nastavniku i vlasniku rada. Stari pokušaji ostaju vidljivi, ali ocjenjuje se posljednji.

Zatvoreni zadatak ne prihvata predaje. Rok označava zakašnjelu predaju, ali je ne blokira dok je zadatak aktivan. Za doradu ostavi zadatak otvoren. Brisanje/reset općeg napretka ne briše arhivu predanih zadataka.

## Bodovanje i zaštita

- Kviz: jedan bod po tačnom odgovoru, ukupno sva pitanja dodijeljene lekcije. Djelimični kviz ili ponavljanje grešaka ne umanjuju nazivnik.
- Slaganje i dopunjavanje: boduje se svaka ispravna riječ na svom mjestu, kroz sve tekstove lekcije. Označeno prikazivanje rješenja ne daje samostalne bodove.
- Server računa rezultat iz kanonskih nastavnih podataka; podatak o prikazivanju rješenja dolazi iz aplikacije. Kao i dosadašnje vježbe, ovo nije sistem za nadzirani ispit ili sprečavanje varanja.
- Snimka predaje je nepromjenjiva. Ponovljeni zahtjev ne stvara duplikat; dorada pravi novu numerisanu predaju. Verzija pregleda sprječava prepisivanje ocjene iz stare kartice.
- Server provjerava sesiju, aktivan nalog, pripadnost zadatku i nastavničku ulogu. Administrativni pregledi zapisuju se u dnevnik. Lozinke i opći napredak se ne mijenjaju.
- Nova tabela `quiz_assignment_submissions` dodaje se bez zamjene postojećih tabela. `server/submission-data.mjs` generira se iz neizmijenjenih podataka kroz `node scripts/build-catalog.cjs`; nije ručno uređivana niti se pohranjuje u Git. Cloudflare build i CI je automatski generiraju. Prije lokalnih testova pokrenuti generator.
- GitHub Pages ostaje javna verzija bez serverskih zadataka.

## Provjere

49 programskih testova prolazi, uključujući bodovanje svih vrsta, izolaciju naloga, CSRF, nepromjenjivost predaje, sukob ocjena, doradu i očuvanje napretka. Pet lokalnih HTTPS testova preglednika prolazi, uključujući predaju → ocjenu/komentar → doradu → novu predaju i mobilnu širinu. Prije objave napravljena je provjerena privatna kopija 70 naloga i postojeće baze. Fizički telefon i pametna tabla zahtijevaju zasebnu provjeru na tim uređajima.

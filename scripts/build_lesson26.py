"""Radionica i kasida Moj ummete, štampane stranice 97–98."""
from lesson_builder import build
ROWS='''97|Radionica|Šta se prikazuje sociogramom u radionici?|Međusobni odnosi i izbori učenika u odjeljenju.|Raspored država na karti.|Redoslijed vladara.|Broj stranica udžbenika.
97|Radionica|Kako se u uputi razlikuju pozitivni i negativni izbori?|Zelene strelice označavaju pozitivne, a crvene negativne izbore.|Obje vrste označavaju se zeleno.|Crvene su pozitivne, a zelene negativne.|Boje označavaju samo uzrast učenika.
97|Radionica|Kako se označava kada dva učenika biraju jedan drugoga?|Strelicama u oba smjera.|Brisanjem njihovih oznaka.|Samo jednom crvenom tačkom.|Prekidom svih veza.
97|Radionica|Na šta, prema radionici, upućuje mnogo međusobnih izbora?|Na složnu zajednicu sa saradnjom i rijetkim nesporazumima.|Na obavezno odsustvo svakog prijateljstva.|Na zabranu druženja.|Samo na uspjeh iz matematike.
97|Radionica|Šta odjeljenje treba učiniti ako neki član nije prihvaćen?|Razmotriti problem i zajednički tražiti način da se uključi i osjeti prihvaćenim.|Trajno ga izostaviti iz svih aktivnosti.|Objaviti njegovo ime radi ismijavanja.|Zaključiti da se odnosi ne mogu poboljšati.
97|Radionica|Koje situacije radionica koristi za razmišljanje o druženju?|Igru, ekskurziju i odlazak na teraviju.|Samo izbor zanimanja.|Isključivo ocjene iz svih predmeta.|Samo kupovinu odjeće.
97|Izaberi zadaću|Koji zadatak povezuje ovu radionicu s prethodnim gradivom?|Objasniti Poslanikov opis jedinstva i snage zajednice te napraviti historijski dijagram.|Napisati samo spisak sportskih rezultata.|Naučiti napamet sve nazive gradova.|Izraditi raspored školskih odmora.
98|Nauči nove pojmove|Šta znači gaflet?|Nemar.|Hrabrost.|Zastava.|Slovo.
98|Nauči nove pojmove|Šta znači bajrak?|Zastava.|Nemar.|Nebeska kugla.|Uragan.
98|Nauči nove pojmove|Šta znači tufan?|Uragan, snažni vjetar.|Slovo.|Zastava.|Savjet.
98|Nauči nove pojmove|Šta znači sfera u pojmovniku ove lekcije?|Nebeska kugla.|Snažni vjetar.|Nemar.|Zastava.
98|Nauči nove pojmove|Šta znači harf?|Slovo.|Uragan.|Nemar.|Nebeska kugla.
98|Razgovor o kasidi|Kako pjesnik oslovljava zajednicu kojoj se obraća?|Moj ummete.|Moj bajrače.|Moja sfero.|Moj tufane.
97|Kasida Moj ummete|Koji poziv otvara kasidu?|Prekinuti gaflet, odnosno nemar.|Sačuvati nemar kao vrlinu.|Odustati od svake odgovornosti.|Potisnuti svaku nadu.
97|Kasida Moj ummete|Kako je ummet opisan u prvoj strofi?|Kao ummet časnog Kur’ana.|Kao zajednica bez ikakve upute.|Kao zajednica zasnovana samo na jeziku.|Kao grupa bez zajedničkih vrijednosti.
97|Kasida Moj ummete|Zbog čega se, u pjesničkoj slici, stidi čista nebeska sfera?|Zbog našeg grijeha.|Zbog slova u knjizi.|Zbog podignutog čela.|Zbog međusobnog pomaganja.
98|Razgovor o kasidi|Na koga se ummet oslanja u pozivu da se okani straha?|Na Allaha.|Samo na broj pripadnika.|Na nemar.|Samo na tuđe pohvale.
97|Kasida Moj ummete|Čime su ispunjena prsa u trećoj strofi?|Imanom.|Gafletom.|Zavišću.|Nemarom.
97|Kasida Moj ummete|Gdje pjesnik poziva ummet da otkopa vrelo?|U svom srcu.|U tuđem imetku.|U svojoj slavi.|U nemaru.
98|Razgovor o kasidi|Koja poruka povezuje prestanak nemara, iman i podignuto čelo?|Budnost, vjera i odgovorno djelovanje zajednice.|Odustajanje od svakog dobra.|Oslanjanje na strah i neznanje.|Ravnodušnost prema zajednici.'''
stanzas=[
('Moj ummete, prekini gaflet! Na tvoju riječ čeka sav svijet! Allah, Allah! Ummet časnog Kur’ana Podići mora bajrak islama.','ummete prekini gaflet riječ svijet časnog Kur’ana bajrak islama'),
('Moj ummete, tufan se sprema Grom puca zar spasa nam nema!? Allah, Allah! Znade od našeg grijeha Stidi se čista nebeska sfera','tufan sprema Grom spasa grijeha Stidi čista nebeska sfera'),
('Moj ummete, okan’ se straha Ti imaš silnog svog Allaha Allah, Allah! Slama silu dušmana Prsima našim punim imana','okan straha Allaha Slama silu dušmana Prsima punim imana'),
('Moj ummete, podigni čelo U srcu svom otkopaj vrelo Allah, Allah! Iz Tvog harfa čistoga Buknuće u izvora bistroga.','podigni čelo srcu otkopaj vrelo harfa čistoga izvora bistroga')]
texts=[(f'Moj ummete · {i+1}. strofa','Kasida','Udžbenik, str. 97',t,w) for i,(t,w) in enumerate(stanzas)]
texts.append(('Moj ummete · cijela kasida','Kasida','Udžbenik, str. 97',' '.join(t for t,w in stanzas),'gaflet riječ Kur’ana bajrak tufan Grom grijeha sfera straha Allaha dušmana imana čelo harfa bistroga'))
build(26,'moj-ummete-radionica','Moj ummete — radionica i kasida','97–98',ROWS,texts,[
 ['Radionica · str. 97','Sociogram prikazuje odnose u odjeljenju. Pozitivni izbori označavaju se zeleno, negativni crveno, a uzajamni strelicama u oba smjera. Cilj je razumjeti odnose i pomoći da svaki član bude prihvaćen. Kviz ne prikuplja imena ni izbore učenika.'],
 ['Poruke kaside · str. 97–98','Kasida poziva ummet da prekine nemar, osloni se na Allaha, ojača iman i obnovi dobro u svom srcu. Pjesničke slike povezuju odgovornost, grijeh, nadu i zajedništvo.'],
 ['Nauči nove pojmove · str. 98','Gaflet – nemar; bajrak – zastava; tufan – uragan, snažni vjetar; sfera – nebeska kugla; harf – slovo. Svaki pojam ispitan je posebnim pitanjem.']],note='Stranice 97–98 nastavljaju prethodnu lekciju. Nema novih ajeta, hadisa, dova ni rubrike „Saznajmo o drugima”. Pet vježbi koristi četiri strofe i cijelu kasidu. Sačuvana je izvorna formulacija završnog stiha „Buknuće u izvora bistroga.”; kasida nije označena kao ajet ili hadis.')

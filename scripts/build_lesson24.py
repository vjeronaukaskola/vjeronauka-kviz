"""Šta čovjeka čini čovjekom: odjeća, moral i osjećanja, str. 90–92."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
ID='odjeca-moral-i-osjecanja'
ROWS='''90|Razmišljajmo zajedno|Kako lekcija vrednuje razlike među ljudima?|Kao bogatstvo čovječanstva i Ummeta.|Kao dokaz da ne možemo sarađivati.|Kao razlog za omalovažavanje drugih.|Kao prepreku svakom prijateljstvu.
90|Razmišljajmo zajedno|Od čega prema tekstu zavisi kako vidimo istu stvar?|Od iskustva, motivacije i kulture iz koje dolazimo.|Samo od cijene odjeće.|Samo od boje glasa.|Isključivo od fizičkog izgleda.
90|Hadis o ljepoti|Koju poruku sadrži hadis o ljepoti?|Allah je lijep i voli ljepotu.|Samo bogata odjeća pokazuje moralnost.|Uredan izgled zamjenjuje dobra djela.|Ljepota opravdava nepravdu.
90|Odjeća i moral|Kako tekst povezuje lijepu odjeću s čovjekovom vrijednošću?|Čini ga ljepšim i pristojnijim, ali sama ne određuje njegovu ljudsku vrijednost.|Skupa odjeća uvijek dokazuje dobro srce.|Odjeća je jedino mjerilo čovjekova karaktera.|Moralnost se potpuno prepoznaje po modnoj marki.
90|Odjeća i moral|Koje vrijednosti Kur’an daje odjeći prema lekciji?|Praktičnu i estetsku vrijednost.|Isključivo vrijednost pokazivanja bogatstva.|Samo vrijednost razlikovanja društvenih slojeva.|Samo vrijednost privlačenja tuđe zavisti.
90|El-A’raf, 26|Koje smjernice o odijevanju tekst navodi uz kur’ansku poruku?|Pristojno odijevanje, pokrivanje stidnih mjesta i najljepša odjeća za namaz.|Odijevanje samo radi nadmetanja s drugima.|Zanemarivanje pristojnosti kada je odjeća skupa.|Odijevanje bez ikakve veze s namazom i ponašanjem.
90|El-A’raf, 26|Koja je odjeća prema ajetu najbolja?|Odjeća čestitosti, duhovna odjeća morala.|Najskuplje raskošno odijelo.|Odjeća koja izaziva najviše zavisti.|Odjeća samo jedne boje.
90|Hadis o srcima i djelima|Šta Allah gleda prema navedenom hadisu?|Naša srca i naša djela.|Samo oblike i tijela.|Samo odjeću i imetak.|Samo pohvale koje nam ljudi daju.
91|Naučimo dovu|Kada je Poslanik učio navedenu dovu?|Kada bi obukao novu odjeću.|Samo kada bi kretao na dugo putovanje.|Samo poslije završene trgovine.|Kada bi upoređivao tuđu odjeću.
91|Naučimo dovu|Čime započinje dova pri oblačenju nove odjeće?|Zahvalom Gospodaru koji nas je odjenuo.|Pohvalom vlastitog ukusa.|Zahtjevom da drugi zavide našoj odjeći.|Isticanjem cijene odjeće.
91|Naučimo dovu|Za koje dobro molimo u dovi?|Za dobro odjeće i dobro za koje je proizvedena.|Samo za divljenje drugih ljudi.|Za veću vrijednost naše odjeće od tuđe.|Za pravo da zanemarimo potrebe drugih.
91|Naučimo dovu|Od čega tražimo zaštitu u istoj dovi?|Od zla odjeće i zla za koje je proizvedena.|Od svakog razgovora s ljudima drukčije odjeće.|Od mogućnosti da nekome pomognemo.|Od svake obaveze prema zajednici.
91|Tabela samoprocjene|Čemu služi tabela „Primjećujem kod sebe da…”?|Iskrenoj procjeni vlastitih navika, osjećanja i izbora.|Dodjeljivanju unaprijed istih odgovora svim učenicima.|Procjenjivanju isključivo tuđeg izgleda.|Dokazivanju da se ponašanje ne može mijenjati.
91|Tabela samoprocjene|Koja je skala odgovora navedena u tabeli?|Uvijek, često, ponekad, rijetko, nikada.|Odlično, vrlo dobro, dobro, dovoljno, loše.|Da, ne i ne znam, bez drugih mogućnosti.|Jučer, danas i sutra.
91|Tabela samoprocjene|Koju razliku ispituju redovi o fizičkom izgledu i dobroti u duši?|Biramo li prijatelje prema vanjštini ili cijenimo njihovu unutrašnju dobrotu.|Ko ima najviše odjeće.|Ko najviše prati reklame.|Da li svi prijatelji moraju izgledati isto.
91|Tabela samoprocjene|Koja dva reda posebno povezuju osjećanja i moralno ponašanje?|Prijatno mi je s moralnim vršnjacima i lijepo se osjećam kada pomognem prijateljima.|Odabirem prijatelje samo po izgledu i cijeni odjeće.|Želim biti najpopularniji i uvijek pobijediti.|Ne primjećujem kako se osjećam među ljudima.
91|Tabela samoprocjene|Šta treba preispitati uz red „Ponašam se onako kako se ponaša moje društvo”?|Koliko društvo utječe na naše ponašanje i usklađujemo li ga s moralnim normama.|Samo broj prijatelja u društvu.|Samo njihove modne izbore.|Samo mjesto na kojem se sastajemo.
91|Tabela samoprocjene|Kako povezati želju za lijepim i urednim izgledom s posljednjim redom tabele?|Njegovati urednost i usklađivati ponašanje s islamskim moralnim normama.|Zamijeniti moralnost urednom odjećom.|Urednost koristiti kao opravdanje za loše postupke.|Misliti da se ponašanje ne tiče morala.
91|Saznajmo o drugima|U kojim religijama rubrika naglašava značajno mjesto moralnosti?|U islamu, kršćanstvu i judaizmu.|Samo u islamu.|Samo u kršćanstvu i nijednoj drugoj religiji.|Samo u kulturama bez vjerskih tekstova.
91|Saznajmo o drugima|Na čemu monoteističke religije prema udžbeniku zasnivaju razlikovanje dobra i zla?|Na vjerskim tekstovima.|Isključivo na trenutnim željama pojedinca.|Samo na promjeni mode.|Samo na popularnosti nekog postupka.
91|Saznajmo o drugima|Šta tekst ističe o moralnim normama zasnovanim na vjerskim tekstovima?|Ne mijenjaju se prema našim hirovima, željama ili kulturnoj prihvatljivosti.|Mijenjaju se svaki put kada nam nešto odgovara.|Ovise samo o broju ljudi koji prekrše pravilo.|Nemaju veze s odgovornošću pojedinca.
91|Saznajmo o drugima|Kako tekst opisuje određivanje dobra i zla gdje nedostaje od Boga propisano ponašanje po nekom pitanju?|Određuje se kulturnim normama, a njihovo kršenje smatra se nemoralnim.|Svaki postupak automatski postaje moralan.|Ne postoji nikakva društvena norma.|Pravila određuje samo izgled odjeće.
91|Saznajmo o drugima · Dekalog|Šta je Dekalog?|Deset Božijih zapovijedi.|Naziv dove pri oblačenju.|Skala za procjenu odijevanja.|Naziv za boju glasa.
91|Saznajmo o drugima|Koja načela rubrika navodi uz Dekalog?|Ličnu odgovornost i novozavjetno načelo ljubavi prema Bogu i bližnjemu.|Odsustvo odgovornosti i nadmetanje u imetku.|Samo pravila odijevanja bez odnosa prema ljudima.|Pravo da se ljubav odvoji od svake odgovornosti.
91|Saznajmo o drugima|Kako je opisana novozavjetna etika?|Kao etika praštanja, ljubavi i mirenja.|Kao etika osvete, mržnje i svađe.|Kao procjena ljudi samo prema imetku.|Kao zanemarivanje svih međuljudskih odnosa.
91|Saznajmo o drugima · Dekalog|Gdje se prema lekciji nalaze navedene zapovijedi?|U Knjizi izlaska.|U tabeli lične samoprocjene.|U dovi za novu odjeću.|U kazivanju o Abdullahu ibn Amru.
91|Saznajmo o drugima · Dekalog|Šta se zabranjuje zapoviješću da se nema drugih bogova osim Boga?|Mnogoboštvo.|Dobročinstvo.|Lična odgovornost.|Poštovanje roditelja.
91|Saznajmo o drugima · Dekalog|Šta objašnjava zabrana pravljenja lika ili obličja radi klanjanja i služenja?|Zabranu idolopoklonstva.|Zabranu svake ljubavi prema bližnjemu.|Zabranu čuvanja povjerene stvari.|Zabranu pomaganja drugima.
91|Saznajmo o drugima · Dekalog|Koji niz pravilno prenosi zapovijedi o Božijem imenu i svetkovanju dana?|Ne uzimati ime Jahve uzalud i svetkovati dan Gospodnji.|Koristiti Božije ime uzalud i zanemariti dan počinka.|Poštovati ime samo pred drugim ljudima.|Svetkovanje zamijeniti hvalisanjem vlastitom odjećom.
92|Saznajmo o drugima · Dekalog|Koji se dan u citiranom tekstu opisuje kao počinak posvećen Jahvi?|Subota, sedmi dan.|Ponedjeljak, prvi radni dan.|Srijeda, sredina sedmice.|Svaki dan osim sedmog.
92|Saznajmo o drugima · Dekalog|Koje zapovijedi štite roditelje i ljudski život?|Poštuj oca i majku; ne ubij.|Zanemari roditelje; osveti se bližnjemu.|Poštuj samo bogate; uzmi tuđe.|Govori neistinu; poželi tuđu imovinu.
92|Saznajmo o drugima · Dekalog|Koji par zapovijedi zabranjuje preljub i uzimanje tuđeg?|Ne učini preljuba; ne ukradi.|Ne svjedoči lažno; svetkuj dan Gospodnji.|Poštuj roditelje; ne uzimaj ime uzalud.|Pravi sebi idole; zanemari obaveze.
92|Saznajmo o drugima · Dekalog|Šta zabranjuju završni navedeni dijelovi Dekaloga?|Lažno svjedočenje na bližnjega i želju za njegovom ženom i onim što mu pripada.|Iskreno svjedočenje i poštovanje tuđeg.|Dobročinstvo i čuvanje imetka.|Ljubav prema bližnjemu i pošten odnos.
92|Saznajmo o drugima · Talmud i Tora|Iz kojih izvora, pored Dekaloga, jevreji prema lekciji crpe moralnost?|Iz Talmuda i Tore.|Samo iz modnih običaja.|Isključivo iz ličnih hirova.|Iz tabele o učestalosti navika.
92|Saznajmo o drugima · Talmud|Koju osobinu naglašava poziv „Budi vrlo, vrlo skroman!”?|Skromnost.|Oholost.|Zavist.|Hvalisanje.
92|Saznajmo o drugima · Talmud|Zašto prema navodu treba činiti ono što je pravo i dobro?|Jer dobrostiv čovjek sam sebi dobro čini.|Jer je dobro djelo vrijedno samo uz javnu pohvalu.|Jer tuđa prava nisu važna.|Jer se dobrota mjeri cijenom odjeće.
92|Saznajmo o drugima · Tora|Koju vezu Tora naglašava prema tekstu?|Ljubav se ne može odvojiti od pravde, niti poštovanje Boga od društvene pravde.|Ljubav isključuje pravdu.|Poštovanje Boga opravdava nepravdu prema ljudima.|Pravda vrijedi samo prema najbližim prijateljima.
92|Uradi, pokaži · tabela|Šta je zadatak u tabeli sa kolonama Islam, Kršćanstvo i Judaizam?|Uporediti sličnosti u pogledu na moralnost i razgovarati o rezultatima.|Rangirati učenike prema vjeri.|Popisati samo razlike u odijevanju.|Odrediti čiji je izgled najljepši.
92|Odaberi zadaću|Kako se istražuju javno narušavanje morala i osjećanja prema žrtvama zemljotresa?|Intervjuom sa 10 osoba o moralnim vrijednostima te ispitivanjem 10 osoba o osjećanjima i mogućoj pomoći stradalima.|Samo pregledanjem fotografije bez pitanja ili razgovora.|Poređenjem cijene odjeće ispitanika.|Traženjem jednog unaprijed zadatog odgovora od svih.
92|Odaberi zadaću|Koje dvije dodatne aktivnosti zaključuju lekciju?|Razgovor s osobama različitih vjeroispovijesti uz kratak izvještaj i prikaz veze odjeće, morala i osjećanja bojom.|Samo popis najskuplje odjeće i omiljenih marki.|Samo procjena izgleda osoba bez razgovora.|Skrivanje vlastitih zapažanja i izbjegavanje razmjene iskustava.'''
questions=[]
for line in ROWS.splitlines():
    page,section,q,a,*wrong=line.split('|');i=len(questions);correct=(i*3+2)%4
    opts=wrong[:];opts.insert(correct,a)
    questions.append(dict(id=f'{ID}-q{i+1:03}',q=q,opts=opts,correct=correct,
        ex=f'Prema rubrici „{section}” (str. {page}): {a}',page=int(page),section=section,afterIntro=int(page)>=91))
assert len(questions)==40
exercises=[]
def add(title,kind,page,text,words):
    n=len(exercises)+1
    exercises.append(dict(id=f'{ID}-s{n:03}',clozeId=f'{ID}-d{n:03}',title=title,kind=kind,source=f'Udžbenik, str. {page}',parts=text.split(),clozeWords=words.split()))
add('Ljepota','Hadis',90,'Allah je lijep i voli ljepotu.','Allah lijep voli ljepotu')
add('El-A’raf, 26 · odjeća čestitosti','Ajet',90,'O sinovi Ademovi, dali smo vam odjeću koja će prekrivati stidna mjesta vaša, i raskošna odjela, ali odjeća čestitosti, to je ono najbolje.','sinovi Ademovi odjeću prekrivati stidna mjesta raskošna odjela odjeća čestitosti najbolje')
add('Srca i djela','Hadis',90,'Allah ne gleda u vaša oblike i vaša tijela, Allah gleda u vaša srca i vaša djela.','Allah gleda oblike tijela srca djela')
add('Dova pri oblačenju nove odjeće','Dova',91,'Gospodaru moj, neka je Tebi hvala, Ti si me odjenuo ovom odjećom, pa Te molim za njeno dobro i dobro za koje je proizvedena, a utječem Ti se od njenog zla i zla za koje je proizvedena.','Gospodaru Tebi hvala Ti odjenuo odjećom Te dobro proizvedena utječem zla')
commands=[
 ('Jedan Bog',91,'Ja sam Jahve, Bog tvoj, koji sam te izveo iz zemlje egipatske, iz kuće ropstva. Nemoj imati drugih bogova osim Mene','Jahve Bog izveo egipatske ropstva Nemoj drugih bogova Mene'),
 ('Zabrana idolopoklonstva',91,'Ne pravi sebi lika ni obličja bilo čega što je gore na nebu ili dolje na Zemlji ili u vodama pod zemljom. Ne klanjaj niti im služi...','pravi lika obličja nebu Zemlji vodama zemljom klanjaj služi'),
 ('Božije ime',91,'Ne uzimaj imena Jahve uzalud...','uzimaj imena Jahve uzalud'),
 ('Svetkovanje dana',91,'Sjeti se da svetkuješ dan Gospodnji. Šest dana radi… A sedmoga dana je subota, počinak posvećen Jahvi, Bogu tvojemu…','svetkuješ dan Gospodnji Šest radi sedmoga subota počinak Jahvi Bogu'),
 ('Poštovanje roditelja',92,'Poštuj oca i majku, da imadeš dug život na zemlji koju ti da Jahve, Bog tvoj.','Poštuj oca majku dug život Jahve Bog'),
 ('Ljudski život',92,'Ne ubij.','Ne ubij'),
 ('Zabrana preljuba',92,'Ne učini preljuba.','učini preljuba'),
 ('Tuđi imetak',92,'Ne ukradi.','Ne ukradi'),
 ('Istinito svjedočenje',92,'Ne svjedoči lažno na bližnjega svoga.','svjedoči lažno bližnjega'),
 ('Tuđe pravo',92,'Ne poželi žene bližnjega svoga, ni sluge njegove, ni sluškinje njegove, ni vola njegova...','poželi žene bližnjega sluge sluškinje vola'),
]
for title,page,text,words in commands:add('Dekalog · '+title,'Navod iz Dekaloga',page,text,words)
add('Talmud · skromnost','Navod iz rubrike Saznajmo o drugima',92,'Budi vrlo, vrlo skroman!','Budi skroman')
add('Talmud · činiti pravo i dobro','Navod iz rubrike Saznajmo o drugima',92,'Treba činiti ono što je pravo i dobro, jer dobrostiv čovjek sam sebi dobro čini.','činiti pravo dobro dobrostiv čovjek čini')
add('Tora · ljubav i pravda','Tekst udžbenika o Tori',92,'Tora proučava ljubav koja se ne može odvojiti od pravde, ni poštovanje Boga od društvene pravde.','Tora ljubav odvojiti pravde poštovanje Boga društvene')
add('Dekalog · izdvojene zapovijedi zajedno','Izbor navoda iz Dekaloga', '91–92',' '.join(c[2] for c in commands),'bogova Mene lika obličja Jahve svetkuješ Gospodnji Poštuj majku ubij preljuba ukradi lažno poželi vola')
assert len(exercises)==18
def clean(w):return re.sub(r'^[^\w]+|[^\w]+$','',w)
spec=[];extra=[]
for e in exercises:
    remaining=list(range(len(e['parts'])));indices=[]
    for w in e['clozeWords']:
        i=next((i for i in remaining if clean(e['parts'][i])==w),None);assert i is not None,(e['title'],w)
        indices.append(i);remaining.remove(i)
    assert 2<=len(indices)<=15
    spec.append(sorted(indices));extra.append(list(dict.fromkeys(e['parts'][i] for i in remaining if len(clean(e['parts'][i]))>=4))[:3])
selfrows=['Odabirem prijatelje prema fizičkom izgledu','Volim provoditi vrijeme s osobama koje su dobre u duši','Prijatno se osjećam s vršnjacima koji su moralni','Želim izgledati lijepo i uredno','Lijepo se osjećam kada pomognem prijateljima','Ponašam se onako kako se ponaša moje društvo (S kim si takav si)','Želim uskladiti svoje ponašanje sa islamskim moralnim normama']
lesson=dict(id=ID,title='Šta čovjeka čini čovjekom: odjeća, moral i osjećanja',pages='90–92',questions=questions,exercises=exercises,competencies=[],
 focus='40 pitanja · odjeća čestitosti, srca i djela, dova, obje tabele, Dekalog, Talmud i Tora.',notes=[
 ['Različitost i odjeća · str. 90','Različitosti su bogatstvo čovječanstva i Ummeta. Odjeća ima praktičnu i estetsku vrijednost. Lijepo i pristojno odijevanje je važno, ali ne zamjenjuje moralnost. Odjeća čestitosti je najbolja.'],
 ['Moral i osjećanja · str. 90–91','Moral izražavamo odijevanjem, govorom, ponašanjem i djelovanjem. Hadis ističe srca i djela. Preispitaj izbor prijatelja, utjecaj društva, osjećanja pri pomaganju i usklađenost vlastitog ponašanja s moralnim normama.'],
 ['Naučimo dovu · str. 91',' '.join(exercises[3]['parts'])],
 ['Saznajmo o drugima · str. 91–92','Moralnost je važna u islamu, kršćanstvu i judaizmu. Prema udžbeniku, vjerski tekstovi određuju dobro i zlo, dok u drugim opisanim slučajevima društvo primjenjuje kulturne norme. Dekalog znači Deset Božijih zapovijedi. Navode se lična odgovornost i novozavjetno načelo ljubavi prema Bogu i bližnjemu; novozavjetna etika je etika praštanja, ljubavi i mirenja.'],
 ['Dekalog · Knjiga izlaska','Zapovijedi uključuju zabranu mnogoboštva i idolopoklonstva, poštovanje Božijeg imena i svetkovanje dana, poštovanje roditelja te zabrane ubijanja, preljuba, krađe, lažnog svjedočenja i želje za tuđim. U citiranom odlomku subota je sedmi dan počinka.'],
 ['Talmud i Tora · str. 92','Pored Dekaloga, jevreji moralnost crpe iz Talmuda i Tore. Talmud ističe skromnost i činjenje onoga što je pravo i dobro. Tekst o Tori povezuje ljubav s pravdom, a poštovanje Boga s društvenom pravdom.'],
 ['Primjena i zadaće · str. 92','Uporedi sličnosti moralnosti u tri religije. Intervjuiraj 10 osoba o javnom narušavanju moralnih vrijednosti, a uz fotografiju zemljotresa ispitaj 10 osoba o osjećanjima i pomoći stradalima. Razgovaraj s osobama različitih vjeroispovijesti, napiši izvještaj i bojom predstavi vezu odjeće, morala i osjećanja.'],
 ],tables=[
 dict(title='Primjećujem kod sebe da… · str. 91',headers=['Iskaz za ličnu procjenu','Odaberi učestalost'],rows=[[row,'Uvijek · često · ponekad · rijetko · nikada'] for row in selfrows],note='Izvorna tabela ima sedam iskaza i pet kolona učestalosti. Prikaz je prilagođen uskom ekranu. Lični odgovori nisu unaprijed određeni niti se boduju kao činjenice.'),
 dict(title='Sličnosti u moralnosti · str. 92',headers=['Islam','Kršćanstvo','Judaizam'],rows=[['','',''] for _ in range(5)],note='Izvorna tabela za učenikovo popunjavanje. Prema tekstu pronađi sličnosti u moralnim vrijednostima; o rezultatima razgovaraj s nastavnikom i vršnjacima. Prazna mjesta nisu unaprijed dati odgovori.')
 ],note='Izvor: štampane stranice 90–92. Nema zasebnog pojmovnika; Dekalog i zabrane mnogoboštva i idolopoklonstva izričito su ispitani. Dova čuva velika slova Tebi, Ti i Te; u navodima o Bogu veliko slovo imaju Mene i Gospodnji. Hadis o srcima zadržava formulaciju „vaša oblike” iz udžbenika. Navodi iz Dekaloga, Talmuda i tekst o Tori jasno su odvojeni od ajeta i hadisa. Zajednička vježba Dekaloga je izbor izdvojenih zapovijedi, a ne cjelovit odlomak Knjige izlaska.')
(ROOT/'data/lesson-24.js').write_text('/* Odjeća, moral i osjećanja · str. 90–92. */\nVQ_LESSON_DATA.push('+json.dumps(dict(lesson=lesson,spec=spec,extra=extra),ensure_ascii=False,indent=2)+');\n',encoding='utf-8')
print('Lekcija 24: 40 pitanja i po 18 vježbi slaganja i dopunjavanja.')
